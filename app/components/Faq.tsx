'use client';

import { useState } from 'react';

type QA = { q: string; a: string };

const ITEMS: QA[] = [
  {
    q: 'Нужно ли уметь рисовать или иметь опыт?',
    a: 'Нет. Интенсив рассчитан на новичков. Всё начинаем с самых простых шагов.',
  },
  {
    q: 'Нужен ли свой ноутбук или программы?',
    a: 'Нет. Всё оборудование и программы предоставляются на месте.',
  },
  {
    q: 'Что будет делать ребёнок за 3 дня?',
    a: 'Каждый день — новый практический проект: мемы и соцсети, фото и постеры, работа с AI. Итог — собственные дизайнерские работы.',
  },
  {
    q: 'Кто ведёт занятия?',
    a: 'Преподаватели — практикующие дизайнеры с коммерческим опытом. Они помогают на каждом шаге.',
  },
  {
    q: 'Если ребёнку трудно — помогут?',
    a: 'Конечно. Все задания объясняются простым языком, а преподаватели помогают и подсказывают.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className="wrapper">
        <h2 className="text-center text-[#0202A3] font-bold leading-[1.05] text-[36px] sm:text-[44px] md:text-[56px]">
          Часто задаваемые вопросы
        </h2>

        <ul className="mt-8 md:mt-10 space-y-4">
          {ITEMS.map((item, i) => (
            <li key={i}>
              <FaqItem index={i} q={item.q} a={item.a} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const id = `faq-${index}`;

  return (
    <div className="rounded-2xl bg-white ring-1 ring-black/0 ">
      {/* Шапка */}
      <div className="flex items-center justify-between gap-4 p-4 md:p-6">
        <p className="text-[16px] md:text-[18px] font-semibold">{q}</p>

        {/* Кнопка-стрелка — именно она управляет раскрытием */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="shrink-0 grid place-items-center size-9 md:size-10 rounded-full bg-[#0202A3] text-white transition-transform"
        >
          {/* Иконка-стрелка */}
          <svg
            className={`size-4 md:size-5 transition-transform duration-300 ${
              open ? 'rotate-0' : 'rotate-180'
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* chevron-up */}
            <path d="M5 15l7-7 7 7" />
          </svg>
        </button>
      </div>

      {/* Контент: плавное раскрытие (grid-trick + opacity) */}
      <div
        id={id}
        className={`px-4 md:px-6 overflow-hidden transition-all duration-300 ${
          open ? 'grid grid-rows-[1fr] opacity-100 pb-4 md:pb-6' : 'grid grid-rows-[0fr] opacity-0 pb-0'
        }`}
      >
        <div className="min-h-0">
          <p className="text-[15px] md:text-[16px] text-black/70">
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}
