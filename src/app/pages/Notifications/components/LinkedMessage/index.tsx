import * as S from "./styles";
import { MouseEvent } from "react";

const HTTPS_LINK = /https:\/\/[^\s]+/g;

function splitHttpsLinks(message: string) {
  const parts: Array<{ type: "text" | "link"; value: string }> = [];
  let lastIndex = 0;

  for (const match of message.matchAll(HTTPS_LINK)) {
    const index = match.index ?? 0;
    const raw = match[0];
    const href = raw.replace(/[.,;:!?)]+$/, "");

    if (index > lastIndex) {
      parts.push({ type: "text", value: message.slice(lastIndex, index) });
    }

    parts.push({ type: "link", value: href });

    const trailing = raw.slice(href.length);
    if (trailing) parts.push({ type: "text", value: trailing });

    lastIndex = index + raw.length;
  }

  if (lastIndex < message.length) {
    parts.push({ type: "text", value: message.slice(lastIndex) });
  }

  return parts;
}

interface LinkedMessageProps {
  message: string;
}

export function LinkedMessage({ message }: LinkedMessageProps) {
  return splitHttpsLinks(message).map((part, index) => {
    if (part.type === "text") return <span key={`${part.type}-${index}`}>{part.value}</span>;

    return (
      <S.Link
        key={`${part.type}-${index}`}
        href={part.value}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event: MouseEvent<HTMLAnchorElement>) => event.stopPropagation()}
      >
        {part.value}
      </S.Link>
    );
  });
}
