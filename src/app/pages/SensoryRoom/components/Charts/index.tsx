import { useTranslation } from "react-i18next";
import { formatIsoDate } from "../../logic";
import * as S from "../../styles";

interface BarPoint {
  startIso: string;
  value: number;
}

interface LinePoint {
  startIso: string;
  value: number | null;
}

function axisLabel(iso: string, locale: string) {
  return formatIsoDate(iso, locale).slice(0, 5);
}

export function BarChart({ points, locale, label }: { points: BarPoint[]; locale: string; label: string }) {
  const max = Math.max(...points.map((point) => point.value), 1);

  return (
    <svg viewBox="0 0 520 190" width="100%" role="img" aria-label={label}>
      {points.map((point, index) => {
        const height = (point.value / max) * 130;
        const x = 20 + index * 62;
        return (
          <g key={point.startIso}>
            <rect x={x} y={150 - height} width="40" height={height} rx="6" fill="#EC5691" />
            <text x={x + 20} y={144 - height} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1D2433">{point.value}</text>
            <text x={x + 20} y="170" textAnchor="middle" fontSize="11" fill="#5B6478">{axisLabel(point.startIso, locale)}</text>
          </g>
        );
      })}
      <line x1="10" y1="150" x2="510" y2="150" stroke="#CCD2DD" />
    </svg>
  );
}

interface LineChartProps {
  points: LinePoint[];
  locale: string;
  label: string;
  min: number;
  max: number;
  format: (value: number) => string;
  empty: string;
}

export function LineChart({ points, locale, label, min, max, format, empty }: LineChartProps) {
  const { t } = useTranslation("sensoryRoom");
  const width = 520;
  const px = (index: number) => 40 + index * ((width - 70) / Math.max(1, points.length - 1));
  const py = (value: number) => 150 - ((value - min) / (max - min)) * 120;
  const segments: string[][] = [];
  let current: string[] = [];
  points.forEach((point, index) => {
    if (point.value === null) {
      if (current.length) segments.push(current);
      current = [];
      return;
    }
    current.push(`${px(index)},${py(point.value)}`);
  });
  if (current.length) segments.push(current);
  const allEmpty = points.every((point) => point.value === null);
  const ticks = [min, (min + max) / 2, max];

  return (
    <div>
      <svg viewBox={`0 0 ${width} 180`} width="100%" role="img" aria-label={label}>
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1="34" x2={width - 20} y1={py(tick)} y2={py(tick)} stroke="#EEF0F5" />
            <text x="28" y={py(tick) + 4} textAnchor="end" fontSize="11" fill="#5B6478">{format(tick)}</text>
          </g>
        ))}
        {segments.map((segment) => (
          <polyline key={segment.join("-")} fill="none" stroke="#EC5691" strokeWidth="3" points={segment.join(" ")} />
        ))}
        {points.map((point, index) => (
          <g key={point.startIso}>
            {point.value !== null ? (
              <>
                <circle cx={px(index)} cy={py(point.value)} r="5" fill="#EC5691" />
                <text x={px(index)} y={py(point.value) - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D2433">{format(point.value)}</text>
              </>
            ) : null}
            <text x={px(index)} y="172" textAnchor="middle" fontSize="11" fill="#5B6478">{axisLabel(point.startIso, locale)}</text>
          </g>
        ))}
        {allEmpty ? <text x={width / 2} y="90" textAnchor="middle" fontSize="13" fill="#5B6478">{empty}</text> : null}
      </svg>
      <S.ChartNote>{t("chart_gap_note")}</S.ChartNote>
    </div>
  );
}
