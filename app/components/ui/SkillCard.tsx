import React from "react";

type Props = {
    title: string;
    text: string;
    icon?: React.ReactNode;
    // на всякий: можно переопределить размер бейджа
    badgeClassName?: string;
};

export default function SkillCard({ title, text, icon, badgeClassName }: Props) {
    return (
        <article className="flex flex-col overflow-hidden rounded-[10px] bg-white ring-1 ring-black/0 ">
            {/* Верхняя квадратная плашка: управляемый размер, а НЕ w-full */}
            <div className="p-6 md:p-7">
                {/* квадрат: от 120 до 180 px, адаптивно (и всегда 1:1) */}
                <div className="relative h-[clamp(120px,18vw,180px)] w-[clamp(120px,18vw,180px)]">
                    {/* Синий круг в левом верхнем углу квадрата */}
                    <div className="absolute left-0 top-0">
                        <div
                            className={
                                "flex items-center justify-center rounded-full bg-[#0202A3] text-white " +
                                (badgeClassName ?? "h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24")
                            }
                        >
                            {icon}
                        </div>
                    </div>
                </div>
            </div>

            {/* Текст */}
            <div className="mt-auto p-6 pt-0 md:px-7 md:pb-7">
                <h3 className="text-[18px] md:text-[20px] font-semibold text-black">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-black/70">{text}</p>
            </div>
        </article>
    );
}