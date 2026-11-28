import { Fragment } from "react";
import { motion } from "motion/react";
import { cx } from "../lib/cx";
import { groupEnter, groupView, viewport, wordEnter, wordView } from "../lib/motion";

type Piece = { text: string; accent: boolean };
type Token = Piece[] | "br";

/** Divide un texto en palabras. Lo que va entre *asteriscos* se muestra como acento (serif itálica). */
function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let word: Piece[] = [];
  let buffer = "";
  let accent = false;

  const flushPiece = () => {
    if (buffer) word.push({ text: buffer, accent });
    buffer = "";
  };
  const flushWord = () => {
    flushPiece();
    if (word.length) tokens.push(word);
    word = [];
  };

  for (const ch of source) {
    if (ch === "*") {
      flushPiece();
      accent = !accent;
    } else if (ch === "\n") {
      flushWord();
      tokens.push("br");
    } else if (ch === " ") {
      flushWord();
    } else {
      buffer += ch;
    }
  }
  flushWord();
  return tokens;
}

const plain = (source: string) => source.replace(/\*/g, "").replace(/\n/g, " ");

const tags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
} as const;

type SplitTextProps = {
  text: string;
  as?: keyof typeof tags;
  className?: string;
  /** "enter": anima al entrar a la página. "view": anima al aparecer con el scroll. */
  mode?: "enter" | "view";
};

export function SplitText({ text, as = "h2", className, mode = "view" }: SplitTextProps) {
  const Tag = tags[as] as typeof motion.h2;
  const tokens = tokenize(text);
  const wordVariants = mode === "enter" ? wordEnter : wordView;
  const motionProps =
    mode === "enter"
      ? { variants: groupEnter }
      : { variants: groupView, initial: "hidden", whileInView: "show", viewport };

  return (
    <Tag className={cx("split", className)} {...motionProps}>
      <span className="sr-only">{plain(text)}</span>
      <span aria-hidden="true">
        {tokens.map((token, i) => {
          if (token === "br") return <br key={i} />;
          const next = tokens[i + 1];
          return (
            <Fragment key={i}>
              <span className="split__mask">
                <motion.span className="split__word" variants={wordVariants}>
                  {token.map((piece, j) =>
                    piece.accent ? (
                      <span key={j} className="accent">
                        {piece.text}
                      </span>
                    ) : (
                      <Fragment key={j}>{piece.text}</Fragment>
                    ),
                  )}
                </motion.span>
              </span>
              {next && next !== "br" ? " " : null}
            </Fragment>
          );
        })}
      </span>
    </Tag>
  );
}
