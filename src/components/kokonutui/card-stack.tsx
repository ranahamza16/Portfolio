"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface DeckSpec {
  label: string;
  value: string;
}

export interface DeckCard {
  id: string;
  title: string;
  subtitle: string;
  art?: ReactNode;
  description: string;
  specs: readonly DeckSpec[];
}

export interface CardStackProps {
  cards?: readonly DeckCard[];
  label: string;
  previousLabel: string;
  nextLabel: string;
  positionLabel: string;
  onChange?: (card: DeckCard) => void;
  className?: string;
}

export function CardStack({ cards = [], label, previousLabel, nextLabel, positionLabel, onChange, className }: CardStackProps) {
  const [index, setIndex] = useState(0);
  const pointerStart = useRef<number | null>(null);
  if (!cards.length) return null;
  const card = cards[Math.min(index, cards.length - 1)];
  if (!card) return null;

  function select(nextIndex: number) {
    const bounded = Math.max(0, Math.min(cards.length - 1, nextIndex));
    if (bounded === index) return;
    setIndex(bounded);
    const nextCard = cards[bounded];
    if (nextCard) onChange?.(nextCard);
  }

  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      select(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      select(index + 1);
    }
  }

  function pointerDown(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0 || (event.target instanceof Element && event.target.closest("button"))) return;
    pointerStart.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function pointerUp(event: PointerEvent<HTMLElement>) {
    if (pointerStart.current === null) return;
    const distance = pointerStart.current - event.clientX;
    pointerStart.current = null;
    if (Math.abs(distance) < 40) return;
    select(index + (distance > 0 ? 1 : -1));
  }

  return (
    <section aria-label={label} aria-roledescription="carousel" tabIndex={0}
      onKeyDown={keyDown} onPointerDown={pointerDown} onPointerUp={pointerUp} onPointerCancel={() => { pointerStart.current = null; }}
      className={cn("touch-pan-y outline-none", className)}>
      <div className="relative mx-auto max-w-2xl pb-3">
        <div aria-hidden="true" className="absolute inset-x-3 bottom-0 top-4 translate-y-2 rounded-md border border-hairline bg-surface" />
        <article aria-label={`${card.title}, ${index + 1} ${positionLabel} ${cards.length}`} aria-roledescription="slide"
          className="relative min-h-64 rounded-md border border-hairline bg-bg p-6 transition-[border-color,transform] duration-180 hover:border-hairline-strong active:translate-y-px motion-reduce:transition-none">
          {card.art && <div className="mb-5 overflow-hidden rounded-sm">{card.art}</div>}
          <p className="font-mono text-label-md text-muted-strong">{card.subtitle}</p>
          <h3 className="mt-2 font-display text-headline-md">{card.title}</h3>
          <p className="mt-3 max-w-prose text-body-sm text-muted-strong">{card.description}</p>
          {!!card.specs.length && (
            <dl className="mt-5 grid gap-2 sm:grid-cols-2">
              {card.specs.map(spec => (
                <div key={spec.label} className="flex gap-2 text-body-sm">
                  <dt className="text-muted-strong">{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </article>
      </div>
      <div className="mt-5 flex items-center justify-between gap-4">
        <p aria-live="polite" className="font-mono text-label-md text-muted-strong">{String(index + 1).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}</p>
        <div className="flex gap-2">
          <button type="button" aria-label={previousLabel} disabled={index === 0} onClick={() => select(index - 1)}
            className="min-h-11 min-w-11 rounded-sm border border-hairline-strong px-3 hover:bg-surface active:underline disabled:cursor-not-allowed disabled:opacity-50">
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" aria-label={nextLabel} disabled={index === cards.length - 1} onClick={() => select(index + 1)}
            className="min-h-11 min-w-11 rounded-sm border border-hairline-strong px-3 hover:bg-surface active:underline disabled:cursor-not-allowed disabled:opacity-50">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
