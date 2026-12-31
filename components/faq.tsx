"use client";

import { useState } from "react";

const ITEMS = [
  {
    q: "Нужен ли опыт для прохождения?",
    a: "Для курсов по нейросетям и сборке сайтов опыт не нужен — всё показываем с нуля. Для курса по Telegram-ботам пригодится базовое понимание логики кода, но все шаблоны уже готовы.",
  },
  {
    q: "Как долго сохраняется доступ?",
    a: "Доступ остаётся у тебя навсегда, включая все будущие обновления уроков и шаблонов.",
  },
  {
    q: "Как происходит оплата?",
    a: "Все платежи проходят через защищённый шлюз Stripe. Мы не храним данные твоей карты.",
  },
  {
    q: "Можно ли вернуть деньги?",
    a: "Да, если формат тебе не подойдёт, мы вернём оплату в течение 7 дней после покупки.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
      {ITEMS.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-foreground"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <span className="text-muted">{isOpen ? "–" : "+"}</span>
            </button>
            {isOpen ? (
              <p className="px-5 pb-5 text-sm leading-6 text-muted">{item.a}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
