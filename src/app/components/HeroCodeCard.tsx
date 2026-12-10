import { useEffect, useState, type ReactNode } from "react";
import { PROFILE } from "../data/profile";
import { SKILL_GROUPS } from "../data/skills";

type TokenKind =
  | "keyword"
  | "variable"
  | "property"
  | "string"
  | "boolean"
  | "punct"
  | "plain";
type Token = { text: string; kind: TokenKind };
type Line = Token[];

const TOKEN_CLASS: Record<TokenKind, string> = {
  keyword: "text-violet-400",
  variable: "text-sky-300",
  property: "text-fg",
  string: "text-accent",
  boolean: "text-amber-300",
  punct: "text-fg-subtle",
  plain: "",
};

const t = (kind: TokenKind, text: string): Token => ({ kind, text });
const INDENT = (depth: number) => t("plain", "  ".repeat(depth));

const stringProp = (key: string, value: string, depth = 1): Line => [
  INDENT(depth),
  t("property", key),
  t("punct", ": "),
  t("string", `"${value}"`),
  t("punct", ","),
];

const arrayProp = (key: string, values: string[], depth: number): Line => [
  INDENT(depth),
  t("property", key),
  t("punct", ": ["),
  ...values.flatMap((value, i) => [
    ...(i > 0 ? [t("punct", ", ")] : []),
    t("string", `"${value}"`),
  ]),
  t("punct", "],"),
];

const CODE_LINES: Line[] = [
  [
    t("keyword", "const"),
    t("plain", " "),
    t("variable", "developer"),
    t("punct", " = {"),
  ],
  stringProp("name", PROFILE.name),
  stringProp("role", PROFILE.role),
  [INDENT(1), t("property", "stack"), t("punct", ": {")],
  ...SKILL_GROUPS.slice(0, 3).map((group) =>
    arrayProp(group.category.toLowerCase(), group.skills.slice(0, 2), 2),
  ),
  [INDENT(1), t("punct", "},")],
  [
    INDENT(1),
    t("property", "openToWork"),
    t("punct", ": "),
    t("boolean", "true"),
    t("punct", ","),
  ],
  [t("punct", "};")],
];

const LINE_LENGTHS = CODE_LINES.map((line) =>
  line.reduce((sum, token) => sum + token.text.length, 0),
);
// 줄바꿈도 한 글자로 취급해 줄 사이에 잠깐 멈추는 효과를 낸다.
const LINE_STARTS = LINE_LENGTHS.reduce<number[]>(
  (starts, _, i) => [
    ...starts,
    i === 0 ? 0 : starts[i - 1] + LINE_LENGTHS[i - 1] + 1,
  ],
  [],
);
const TOTAL_CHARS =
  LINE_STARTS[LINE_STARTS.length - 1] + LINE_LENGTHS[LINE_LENGTHS.length - 1];
const LINE_BREAKS = new Set(LINE_STARTS.slice(1).map((start) => start - 1));

const START_DELAY_MS = 800;
const CHAR_DELAY_MS = 24;
const LINE_BREAK_DELAY_MS = 120;

function useTypewriter(total: number) {
  const [reducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [count, setCount] = useState(reducedMotion ? total : 0);

  useEffect(() => {
    if (count >= total) return;
    const delay =
      count === 0
        ? START_DELAY_MS
        : LINE_BREAKS.has(count)
          ? LINE_BREAK_DELAY_MS
          : CHAR_DELAY_MS;

    const timer = window.setTimeout(() => setCount((c) => c + 1), delay);

    return () => window.clearTimeout(timer);
  }, [count, total]);

  return { count, done: count >= total };
}

function Caret({ blink }: { blink: boolean }) {
  return (
    <span
      className={`-mr-0.5 inline-block h-[1.15em] w-0.5 bg-accent align-[-0.2em] ${
        blink ? "animate-caret-blink" : ""
      }`}
    />
  );
}

/** 보이는 글자 수만큼만 노출하고 나머지는 invisible 처리해 레이아웃이 흔들리지 않게 한다. */
function renderLine(line: Line, visible: number, caret: ReactNode) {
  const nodes: ReactNode[] = [];
  let offset = 0;
  let caretPlaced = caret === null;

  line.forEach((token, i) => {
    const shown = Math.min(Math.max(visible - offset, 0), token.text.length);

    if (shown > 0) {
      nodes.push(
        <span key={`v${i}`} className={TOKEN_CLASS[token.kind]}>
          {token.text.slice(0, shown)}
        </span>,
      );
    }

    if (shown < token.text.length) {
      if (!caretPlaced) {
        nodes.push(<span key="caret">{caret}</span>);
        caretPlaced = true;
      }
      nodes.push(
        <span key={`h${i}`} className="invisible">
          {token.text.slice(shown)}
        </span>,
      );
    }

    offset += token.text.length;
  });

  if (!caretPlaced) nodes.push(<span key="caret">{caret}</span>);
  return nodes;
}

export default function HeroCodeCard() {
  const { count, done } = useTypewriter(TOTAL_CHARS);

  // 커서가 위치할 줄: 아직 다 타이핑되지 않은 첫 줄 (완료 시 마지막 줄)
  const caretLine = done
    ? CODE_LINES.length - 1
    : LINE_STARTS.findLastIndex((start) => start <= count);

  return (
    <div aria-hidden className="relative motion-safe:animate-fade-up">
      <div className="absolute -inset-6 -z-10 rounded-4xl bg-accent-soft blur-3xl" />

      <div className="overflow-hidden rounded-xl border border-border bg-surface/80 shadow-2xl shadow-black/40 backdrop-blur">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="size-3 rounded-full bg-rose-400/80" />
          <span className="size-3 rounded-full bg-amber-400/80" />
          <span className="size-3 rounded-full bg-emerald-400/80" />
          <span className="ml-3 font-mono text-xs text-fg-subtle">
            developer.ts
          </span>
        </div>

        <pre className="overflow-x-auto px-4 py-5 font-mono text-[13px] leading-6">
          <code>
            {CODE_LINES.map((line, i) => (
              <div key={i} className="flex">
                <span className="mr-5 w-4 shrink-0 select-none text-right text-fg-subtle/50">
                  {i + 1}
                </span>
                <span className="whitespace-pre">
                  {renderLine(
                    line,
                    count - LINE_STARTS[i],
                    i === caretLine ? <Caret blink={done} /> : null,
                  )}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
