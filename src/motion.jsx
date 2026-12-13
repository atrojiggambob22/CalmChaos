import { motion, MotionConfig } from "motion/react";
import { Fragment } from "react";

export const ease = [0.22, 1, 0.36, 1];
export const view = { once: true, amount: 0.25, margin: "-10% 0px" };
const splitView = { once: true, amount: 0.3, margin: "-10% 0px" };

export const Motion = ({ children }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export function SplitText({ text, mode = "calm", delay = 0, className, style }) {
  const letterVariants = mode === "chaos"
    ? {
        hidden: { opacity: 0, y: "70%", rotate: -12, scale: 0.9 },
        show: {
          opacity: 1,
          y: 0,
          rotate: 0,
          scale: 1,
          transition: { type: "spring", stiffness: 140, damping: 11 },
        },
      }
    : {
        hidden: { opacity: 0, y: "40%" },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 1.1, ease },
        },
      };
  const words = text.split(" ");

  return (
    <motion.span
      aria-label={text}
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={splitView}
      variants={{
        hidden: {},
        show: {
          transition: {
            delayChildren: delay,
            staggerChildren: mode === "chaos" ? 0.06 : 0.05,
          },
        },
      }}
    >
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          {wordIndex > 0 ? " " : null}
          <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>
            {Array.from(word).map((letter, letterIndex) => (
              <motion.span
                key={`${letter}-${letterIndex}`}
                aria-hidden="true"
                style={{ display: "inline-block" }}
                variants={letterVariants}
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </Fragment>
      ))}
    </motion.span>
  );
}

export function WordReveal({ text, delay = 0, className, style }) {
  return (
    <motion.span
      aria-label={text}
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={view}
      variants={{
        hidden: {},
        show: { transition: { delayChildren: delay, staggerChildren: 0.14 } },
      }}
    >
      {text.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? " " : null}
          <motion.span
            aria-hidden="true"
            style={{ display: "inline-block", whiteSpace: "nowrap" }}
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0, transition: { duration: 1.1, ease } },
            }}
          >
            {word}
          </motion.span>
        </Fragment>
      ))}
    </motion.span>
  );
}

export function Reveal({ as = "div", delay = 0, y = 40, ...props }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={view}
      transition={{
        opacity: { duration: 0.9, ease, delay },
        y: { duration: 1.1, ease, delay },
      }}
      {...props}
    />
  );
}

export function Stagger({ as = "div", gap = 0.14, ...props }) {
  const Tag = motion[as];
  return (
    <Tag
      initial="hidden"
      whileInView="show"
      viewport={view}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
      {...props}
    />
  );
}

export const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      opacity: { duration: 0.9, ease },
      y: { duration: 1.1, ease },
    },
  },
};

export function Line({ delay = 0 }) {
  return (
    <motion.hr
      initial={{ scaleX: 0, originX: 0 }}
      whileInView={{ scaleX: 1, originX: 0 }}
      viewport={view}
      transition={{ duration: 1.2, ease, delay }}
    />
  );
}