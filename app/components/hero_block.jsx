// app/components/hero_block.tsx
import Image from "next/image";
import Button from "@/app/components/ui/Button";

const TILES = [
    { src: "/hero_1.jpg", alt: "work 1" },
    { src: "/hero_2.jpg", alt: "work 2" },
    { src: "/hero_3.jpg", alt: "work 3" },
    { src: "/hero_4.jpg", alt: "work 4" },
    { src: "/hero_5.jpg", alt: "work 5" },
    { src: "/hero_6.jpg", alt: "work 6" },
];

export default function Hero() {
    return (
        // isolate — чтобы фон с -z-10 не проваливался под body
        <section className="section relative isolate overflow-hidden">
            {/* Фон с линией */}
            <div className="absolute inset-0 -z-10 pointer-events-none">
                <Image
                    src="/hero_bg.svg"
                    alt=""
                    fill
                    priority
                    aria-hidden
                    className="object-contain md:object-cover"
                />
            </div>

            {/* Адаптивные отступы сверху: меньше на мобилке, больше на десктопе */}
            <div className="wrapper pt-40 sm:pt-54 md:pt-24 lg:pt-32 xl:pt-40 pb-20">
                {/* Заголовок + лид + CTA */}
                <div className="relative text-center">
                    <h1 className="title-hero">
                        Сделай свой первый дизайн
                    </h1>

                    {/* Плашка: на мобилке — обычный блок под заголовком; на md+ — absolute в угол */}
                    <span
                        className="
              inline-block mt-3
              bg-[#A0E901] text-[#0202A3] px-12 py-2 rounded-full font-semibold shadow-sm
              md:mt-0 absolute md:top-[-10px] md:right-[8%] md:rotate-[6deg] top-[-60px] rotate-[6deg]
              lg:top-[-30px] lg:right-[12%]
            "
                    >
                        ЗА 3 ДНЯ
                    </span>

                    <p className="lead mx-auto mt-4 md:mt-6 max-w-[980px]">
                        Простой и&nbsp;понятный интенсив по&nbsp;дизайну для&nbsp;школьников.
                        Ты&nbsp;научишься работать с&nbsp;контентом, фото и&nbsp;ИИ&nbsp;—
                        и&nbsp;соберёшь свои первые проекты.
                    </p>

                    <Button href="#signup" className="mt-6 md:mt-8">
                        ЗАПИСАТЬСЯ
                    </Button>
                </div>

                {/* Грид с работами */}
                <div className="mt-20 sm:mt-25 md:mt-42 lg:mt-42">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:gap-3 lg:gap-4">
                        {TILES.map((t, i) => (
                            <div
                                key={t.src}
                                className="relative aspect-square overflow-hidden rounded-[10px]"
                            >
                                <Image
                                    src={t.src}
                                    alt={t.alt}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 33vw"
                                    priority={i < 3}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}