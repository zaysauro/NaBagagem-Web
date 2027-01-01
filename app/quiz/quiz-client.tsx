"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS, quizResult } from "@/lib/content/quiz";
import s from "@/app/components/public/public.module.css";

export default function QuizClient() {
  const router = useRouter(), heading = useRef<HTMLHeadingElement>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const step = Math.min(answers.length, QUESTIONS.length - 1), question = QUESTIONS[step], done = answers.length === QUESTIONS.length;
  useEffect(() => { if (answers.length) heading.current?.focus(); }, [answers.length]);
  function answer(i: number) {
    if (done) return;
    const next = [...answers, i]; setAnswers(next);
    if (next.length === QUESTIONS.length) router.push("/quiz/" + quizResult(next));
  }
  return <div className={s.quiz}>
    <div className={s.progress} role="img" aria-label={`Pergunta ${step + 1} de ${QUESTIONS.length}`}>{QUESTIONS.map((q, i) => <i key={q.title} data-on={i <= step} />)}</div>
    <h1 ref={heading} tabIndex={-1} style={{ outline: "none" }}>{question.title}</h1>
    <div className={s.options}>{question.options.map((o, i) => <button key={o.label} type="button" disabled={done} onClick={() => answer(i)}>{o.label}</button>)}</div>
    {answers.length > 0 && !done && <button type="button" className={s.link} onClick={() => setAnswers(answers.slice(0, -1))}>Voltar uma pergunta</button>}
  </div>;
}
