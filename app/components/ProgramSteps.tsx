'use client';

import { useEffect, useState } from 'react';

type Day = {
  title: string;
  subtitle?: string;
  items: string[];
};

const DAYS: Day[] = [
  {
    title: 'День 1',
    subtitle: 'Вводный блок и базовые принципы',
    items: [
      'Как работает современный дизайн-процесс',
      'Композиция и визуальная иерархия',
      'Типографика: шрифты, кегль, интервалы',
      'Практика: собираем первый экран',
    ],
  },
  {
    title: 'День 2',
    subtitle: 'Инструменты и контент',
    items: [
      'Работа с изображениями и иконками',
      'Цвет и контраст: быстрый чек-лист',
      'Мобильные и десктопные сетки',
      'Практика: делаем пост/постер',
    ],
  },
  {
    title: 'День 3',
    subtitle: 'AI + финализация проекта',
    items: [
      'Подсказки для ИИ-генерации изображений',
      'Экспорт, форматы и проверка макета',
      'Мини-презентация проекта',
      'Практика: полируем и сдаём работу',
    ],
  },
];

export default function ProgramSteps() {
  const [active, setActive] = useState(0);
  const [cardVisible, setCardVisible] = useState(true);

  // лёгкий fade при смене дня
  useEffect(() => {
    setCardVisible(false);
    const t = setTimeout(() => setCardVisible(true), 10); // следующий кадр
    return () => clearTimeout(t);
  }, [active]);

  return (
    <section id="program" className="section">
      <div className="wrapper">
        {/* Заголовок */}
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-[36px] sm:text-[44px] md:text-[56px] font-bold text-[#0202A3] leading-[1.05]">
            Пошаговое обучение за&nbsp;3&nbsp;дня
          </h2>
          <p className="mt-3 text-[16px] md:text-[18px] text-black/70">
            Каждый день — чёткая цель, короткая теория и практическое задание.
          </p>
        </div>

        {/* Переключатель дней */}
        <div className="mx-auto max-w-[820px]">
          {/* Линия прогресса */}
          <div className="relative h-[6px] bg-black/[0.06] rounded-full">
            <div
              className="
                absolute left-0 top-0 h-[6px] bg-[#A0E901] rounded-full
                transition-[width] duration-700
                ease-[cubic-bezier(0.22,1,0.36,1)]
              "
              style={{ width: `${(active / (DAYS.length - 1)) * 100}%` }}
            />

            {/* Точки */}
            <div className="absolute inset-0 flex justify-between items-center px-[2px]">
              {DAYS.map((_, i) => {
                const on = i <= active;
                return (
                  <button
                    key={i}
                    aria-label={`Перейти к ${DAYS[i].title}`}
                    onClick={() => setActive(i)}
                    className={[
                      'relative z-[1] size-6 rounded-full border-2 transition-all',
                      'duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      on
                        ? 'bg-[#A0E901] border-[#A0E901] shadow-[0_0_0_6px_rgba(160,233,1,0.15)] scale-100'
                        : 'bg-white border-black/10 hover:border-black/30 hover:scale-105',
                    ].join(' ')}
                  />
                );
              })}
            </div>
          </div>

          {/* Подписи под точками */}
          <div className="mt-4 grid grid-cols-3 text-center text-[15px] md:text-[16px]">
            {DAYS.map((d, i) => (
              <button
                key={d.title}
                onClick={() => setActive(i)}
                className={[
                  'px-2 py-1 rounded-full transition-colors duration-300',
                  i === active ? 'text-[#0202A3] font-semibold' : 'text-black/60 hover:text-black',
                ].join(' ')}
              >
                {d.title}
              </button>
            ))}
          </div>
        </div>

        {/* Карточка выбранного дня */}
        <div className="mt-8 md:mt-10">
          <article
            key={active}
            className={[
              'mx-auto max-w-[980px] rounded-2xl bg-white ring-1 ring-black/0 p-6 md:p-8 text-center',
              'transition-all duration-400 ease-out',
              cardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2',
            ].join(' ')}
          >
            {/* бейдж */}
            <div className="inline-flex items-center justify-center rounded-full bg-[#0202A3] text-white px-5 py-2 text-[15px] md:text-[16px] font-medium mb-4 mx-auto">
              {DAYS[active].title}
            </div>

            {/* подзаголовок */}
            {DAYS[active].subtitle && (
              <h3 className="text-[18px] md:text-[20px] font-semibold text-black mb-4 mx-auto">
                {DAYS[active].subtitle}
              </h3>
            )}

            {/* список БЕЗ зелёных точек */}
            <ul className="space-y-3 mx-auto max-w-[720px] text-[16px] md:text-[18px] text-black/80">
              {DAYS[active].items.map((t, idx) => (
                <li key={idx} className="leading-relaxed">
                  {t}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
