import * as S from "./styles";
import { Form } from "@/data/services";
import { FormService } from "@/data/models";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

interface IBoxInitialFormProps {
  idUsuario: number;
}

interface ITopicGroup {
  topic: string;
  questions: FormService.IInitialFormQuestion[];
}

function groupByTopic(questions: FormService.IInitialFormQuestion[]): ITopicGroup[] {
  const sorted = [...questions].sort((left, right) => left.ordem - right.ordem);
  const groups = new Map<string, FormService.IInitialFormQuestion[]>();
  const order: string[] = [];

  sorted.forEach((question) => {
    if (!groups.has(question.topico)) {
      groups.set(question.topico, []);
      order.push(question.topico);
    }
    groups.get(question.topico)?.push(question);
  });

  return order.map((topic) => ({
    topic,
    questions: [...(groups.get(topic) ?? [])].sort((left, right) => left.ordem - right.ordem),
  }));
}

function answerLines(question: FormService.IInitialFormQuestion): string[] {
  const optionsById = new Map(question.opcoes.map((option) => [option.id, option.descricao]));

  return question.respostas.flatMap((item) => {
    if (item.id_opcao != null) {
      const option = optionsById.get(item.id_opcao);
      return option ? [option] : [];
    }

    const text = (item.resposta_texto ?? item.resposta ?? "").trim();
    return text ? [text] : [];
  });
}

function topicElementId(index: number) {
  return `initial-form-topic-${index}`;
}

function menuBoxOf(box: HTMLElement) {
  const menu = box.parentElement?.previousElementSibling;
  return menu instanceof HTMLElement ? menu : null;
}

export function BoxInitialForm({ idUsuario }: IBoxInitialFormProps) {
  const { t } = useTranslation("reportStudent");
  const { getPerguntas } = Form();
  const getPerguntasRef = useRef(getPerguntas);
  const scrollRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const menuObserverRef = useRef<ResizeObserver | null>(null);
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<FormService.IInitialFormQuestion[]>([]);
  const [activeTopic, setActiveTopic] = useState(0);
  const [hoveredTopic, setHoveredTopic] = useState<number | null>(null);

  getPerguntasRef.current = getPerguntas;

  const topics = useMemo(() => groupByTopic(questions), [questions]);

  const bindBoxHeight = useCallback((node: HTMLDivElement | null) => {
    menuObserverRef.current?.disconnect();
    menuObserverRef.current = null;
    if (!node) return;

    const menu = menuBoxOf(node);
    if (!menu) return;

    const sync = () => {
      const height = Math.round(menu.getBoundingClientRect().height);
      if (height > 0) node.style.height = `${height}px`;
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(menu);
    menuObserverRef.current = observer;
  }, []);

  useEffect(() => {
    return () => menuObserverRef.current?.disconnect();
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setActiveTopic(0);

    void getPerguntasRef.current(idUsuario).then((response) => {
      if (!active) return;
      setQuestions(response?.data ?? []);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [idUsuario]);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller || topics.length === 0) return;

    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = scroller;
      const maxScroll = Math.max(scrollHeight - clientHeight, 0);
      const railHeight = thumbRef.current?.parentElement?.clientHeight ?? 0;
      const inset = 12;
      const inner = Math.max(railHeight - inset * 2, 0);
      const visibleFraction = scrollHeight > 0 ? clientHeight / scrollHeight : 1;
      const heightPx = Math.min(Math.max(visibleFraction * inner, 18), inner);
      const travel = Math.max(inner - heightPx, 0);
      const topPx = inset + (maxScroll > 0 ? (scrollTop / maxScroll) * travel : 0);

      if (thumbRef.current) {
        thumbRef.current.style.top = `${topPx}px`;
        thumbRef.current.style.height = `${heightPx}px`;
      }

      const marker = scrollTop + 12;
      let next = 0;
      topics.forEach((_, index) => {
        const section = scroller.querySelector<HTMLElement>(`#${topicElementId(index)}`);
        if (section && section.offsetTop <= marker) next = index;
      });
      setActiveTopic((current) => (current === next ? current : next));
    };

    update();
    scroller.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(scroller);

    return () => {
      scroller.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [topics]);

  const scrollToTopic = (index: number) => {
    const scroller = scrollRef.current;
    const section = scroller?.querySelector<HTMLElement>(`#${topicElementId(index)}`);
    if (!scroller || !section) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setActiveTopic(index);
    scroller.scrollTo({ top: section.offsetTop, behavior: reduceMotion ? "auto" : "smooth" });
  };

  if (loading) {
    return (
      <S.SkeletonCard ref={bindBoxHeight} aria-hidden="true">
        <S.SkeletonLine />
        <S.SkeletonLine />
        <S.SkeletonLine />
      </S.SkeletonCard>
    );
  }

  if (topics.length === 0) {
    return <S.StateCard ref={bindBoxHeight}>{t("form_empty")}</S.StateCard>;
  }

  return (
    <S.Box ref={bindBoxHeight}>
      <S.ScrollArea ref={scrollRef}>
        <S.Topics>
          {topics.map((group, index) => (
            <S.TopicSection key={group.topic} id={topicElementId(index)}>
              <S.TopicTitle>{group.topic}</S.TopicTitle>
              <S.QuestionList>
                {group.questions.map((question) => {
                  const lines = answerLines(question);
                  return (
                    <S.Question key={question.id}>
                      <S.QuestionLabel>{question.descricao}</S.QuestionLabel>
                      {lines.length === 0 ? (
                        <S.EmptyAnswer>{t("form_no_answer")}</S.EmptyAnswer>
                      ) : (
                        lines.map((line, lineIndex) => <S.Answer key={`${question.id}-${lineIndex}`}>{line}</S.Answer>)
                      )}
                    </S.Question>
                  );
                })}
              </S.QuestionList>
            </S.TopicSection>
          ))}
        </S.Topics>
      </S.ScrollArea>

      <S.Rail aria-label={t("form_topics_aria")}>
        <S.Track aria-hidden="true" />
        <S.Thumb ref={thumbRef} aria-hidden="true" />
        <S.Dots>
          {topics.map((group, index) => (
            <S.DotButton
              key={group.topic}
              type="button"
              $active={index === activeTopic}
              aria-current={index === activeTopic ? "true" : undefined}
              aria-label={t("form_go_to_topic", { topic: group.topic })}
              onMouseEnter={() => setHoveredTopic(index)}
              onMouseLeave={() => setHoveredTopic(null)}
              onFocus={() => setHoveredTopic(index)}
              onBlur={() => setHoveredTopic(null)}
              onClick={() => scrollToTopic(index)}
            >
              {hoveredTopic === index ? <S.DotLabel>{group.topic}</S.DotLabel> : null}
            </S.DotButton>
          ))}
        </S.Dots>
      </S.Rail>
    </S.Box>
  );
}
