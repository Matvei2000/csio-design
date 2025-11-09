'use client';

import EasyCard from '@/app/components/ui/EasyCard';
import type { ReactNode } from 'react';

/* === твои SVG как React-узлы === */
const Svg1 = (
    <svg viewBox="-30 -30 743 303" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M3.10656 -4C1.69011 18.5729 13.7617 84.6051 75.5103 94.144C152.696 106.068 186.661 58.5032 159.714 42.4116C132.766 26.3199 31.553 48.3274 33.4723 111.012C36.8329 220.765 599.845 289.185 703.794 196.382" stroke="#A0E901" strokeWidth="6" />
    </svg>
);

const Svg2 = (
    <svg viewBox="-70 -20 743 653" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M120.043 -76.5269C182.162 36.5527 98.4135 47.6093 -4.9771 24.7993C-67.1377 11.0839 -82.3622 80.5343 -32.3305 112.952C27.9055 157.685 104.35 127.855 171.674 125.86C217.918 130.756 233.178 176.5 195.244 200.846C164.921 219.01 135.321 248.057 149.866 284.338C169.538 337.221 242.771 334.532 279.466 299.348C312.607 277.649 340.633 199.824 383.946 215.851C404.989 223.647 400.147 244.027 404.877 260.304C415.359 300.634 475.214 315.854 505.26 285.817" stroke="#A0E901" strokeWidth="6" />
    </svg>
);

const Svg3 = (
    <svg viewBox="-10 20 743 253" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M-38.6962 43.522C29.6783 45.5124 97.6544 65.1164 154.198 104.803C183.844 124.627 208.019 150.179 220.996 184.061C225.479 195.35 229.09 208.744 228.492 220.474C227.873 240.554 214.265 254.682 194.302 251.623C175.038 248.811 158.548 234.016 146.172 219.098C137.49 208.565 130.303 197.123 123.916 185.14C87.892 117.896 76.3153 39.8927 85.4709 -35.2431" stroke="#A0E901" strokeWidth="6" />
    </svg>
);

const Svg4 = (
    <svg viewBox="40 60 743 253" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M32.5938 -4.10069C35.3923 5.64143 38.2877 15.4144 43.1007 24.3344C56.5396 50.3275 86.8628 66.0045 115.184 58.0695C132.246 54.0708 148.353 44.7293 166.19 44.2722C181.747 43.3739 198.302 52.2019 203.021 67.0519C216.802 105.716 139.71 133.625 163.323 165.745C179.662 186.887 209.739 187.814 233.133 195.065C242.333 198.057 251.144 202.727 257.653 210.015C269.316 222.407 272.728 244.035 264.998 260.203C257.61 276.442 242.118 289.303 224.354 290.172C190.743 290.674 198.372 236.713 166.754 232.85C140.079 232.189 141.724 264.318 132.261 283.683C129.777 289.165 126.445 294.407 122.075 298.498C102.815 316.475 76.4601 303.987 68.9511 280.803C53.758 235.249 96.3046 194.196 89.4362 148.53C82.7928 104.372 38.0173 79.7911 0.784616 107.151C-20.503 122.666 -24.1282 154.04 -13.8406 176.612C-7.13281 192.798 4.97379 206.563 10.5486 223.294C20.5536 250.5 -0.422968 280.523 -30.0704 270.516C-50.7217 262.452 -59.0699 236.943 -75.2898 221.88C-83.8585 213.412 -94.5373 207.463 -105.173 201.998" stroke="#A0E901" strokeWidth="6" />
    </svg>
);

type CardItem = {
    title: string;
    text: string;
    imgSrc: string;
    decorSvg?: ReactNode;
    decorUrl?: string;
    decorClassName?: string;
};

const CARDS: CardItem[] = [
    {
        title: 'Уютные аудитории',
        text: 'Современные классы рядом с метро. Пространство создано для комфорта и вдохновения.',
        imgSrc: '/easy_1.png',
        decorSvg: Svg1,
        decorClassName: 'absolute left-[-30px] bottom-[100px] md:bottom-[-10px] w-[1000px] md:w-[1000px]',
    },
    {
        title: 'Удобный формат',
        text: 'Три дня по три занятия. Чёткий ритм и максимум практики без перегрузки.',
        imgSrc: '/easy_2.png',
        decorSvg: Svg2,
        decorClassName: 'absolute left-[-16px] top-[0px] w-[1000px] md:w-[1000px]',
    },
    {
        title: 'Поддержка преподавателей',
        text: 'Наставники помогают на каждом шаге и дают понятную обратную связь.',
        imgSrc: '/easy_3.png',
        decorSvg: Svg3,
        decorClassName: 'absolute left-[-30px] bottom-[100px] md:bottom-[-10px] w-[1000px] md:w-[1000px]',
    },
    {
        title: 'Практика с нуля',
        text: 'Сразу работаешь с реальными инструментами и создаёшь свои первые проекты.',
        imgSrc: '/easy_4.png',
        decorSvg: Svg4,
        decorClassName: 'left-[-30px] top-[100px] md:top-[-10px] w-[1000px] md:w-[1000px]',
    },
];

export default function EasyBlock() {
    return (
        <section id="easy" className="section">
            <div className="wrapper">
                {/* Заголовок СВЕРХУ для mobile/tablet */}
                <div className="mb-6 lg:hidden">
                    <h2 className="text-[#0202A3] font-bold leading-[1.05] text-[36px] sm:text-[44px] md:text-[56px]">
                        Учиться дизайну<br />— просто
                    </h2>
                    <p className="mt-4 text-black/60 text-[16px] md:text-[18px] max-w-[44ch]">
                        Обучение проходит в формате интенсивов в небольших группах.
                    </p>
                </div>

                {/* Сетка: на lg — 50/50, на <lg — одна колонка */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
                    {/* Левая колонка с карточками (на lg — слева; на <lg идёт после заголовка) */}
                    <div className="order-2 lg:order-1 space-y-4 md:space-y-5">
                        {CARDS.map((c, i) => (
                            <EasyCard
                                key={i}
                                title={c.title}
                                text={c.text}
                                imgSrc={c.imgSrc}
                                decorSvg={c.decorSvg}
                                decorUrl={c.decorUrl}
                                decorClassName={c.decorClassName}
                            />
                        ))}
                    </div>

                    {/* Sticky-текст только на desktop справа */}
                    <aside className="hidden lg:block lg:order-2">
                        <div className="lg:sticky lg:top-[96px]">
                            <h2 className="text-[#0202A3] font-bold leading-[1.05] text-[36px] sm:text-[44px] md:text-[56px]">
                                Учиться дизайну<br />— просто
                            </h2>
                            <p className="mt-4 text-black/60 text-[16px] md:text-[18px] max-w-[44ch]">
                                Обучение проходит в формате интенсивов в небольших группах.
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}
