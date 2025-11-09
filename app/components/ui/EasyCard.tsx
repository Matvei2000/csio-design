'use client';

import Image from 'next/image';
import React from 'react';

type EasyCardProps = {
  title: string;
  text: string;
  imgSrc: string;
  imgAlt?: string;

  decorSvg?: React.ReactNode;   // инлайн-SVG
  decorUrl?: string;            // или путь к файлу /public
  decorClassName?: string;

  className?: string;
};

export default function EasyCard({
  title,
  text,
  imgSrc,
  imgAlt = '',
  decorSvg,
  decorUrl,
  decorClassName = 'absolute -left-8 -top-10 w-[320px] md:w-[420px]',
  className = '',
}: EasyCardProps) {
  return (
    <article
      className={[
        'relative overflow-hidden rounded-[20px] bg-white ring-1 ring-black/0',
        'p-4 sm:p-5 md:p-6',
        className,
      ].join(' ')}
    >
      {/* декоративная дуга */}
      <div className="pointer-events-none absolute inset-0 w-full">
        {decorSvg ? (
          <div className={decorClassName}>{decorSvg}</div>
        ) : decorUrl ? (
          <img src={decorUrl} alt="" aria-hidden className={decorClassName} />
        ) : null}
      </div>

      {/* контент карточки */}
      <div className="relative z-[1] flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
        {/* единый «короб» под изображение — одинаковый размер на md+ */}
        <div className="relative w-full md:w-[240px] lg:w-[260px] xl:w-[280px] shrink-0">
          <div className="relative aspect-square">
            <Image
              src={imgSrc}
              alt={imgAlt}
              fill
              sizes="(max-width: 768px) 100vw, 280px"
              className="object-contain"
            />
          </div>
        </div>

        {/* текстовый блок */}
        <div className="w-full">
          <h3 className="text-[18px] md:text-[20px] font-semibold text-black">
            {title}
          </h3>
          <p className="mt-2 text-[15px] md:text-[16px] text-black/70">
            {text}
          </p>
        </div>
      </div>
    </article>
  );
}
