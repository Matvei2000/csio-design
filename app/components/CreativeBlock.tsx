// app/components/ui/CreativeBlock.tsx
import Image from "next/image";

export default function CreativeBlock() {
    return (
        <section id="about" className="relative section overflow-hidden">
            {/* ДЕКОРАТИВНАЯ ЛИНИЯ — под контентом, управляем ШИРИНОЙ */}
            <img
                src="/creative:line.svg"           // <— проверь имя файла в /public
                alt=""
                aria-hidden
                className="
                pointer-events-none select-none
                absolute -z-0
                left-1/2 -translate-x-1/2

                bottom-[-4vw]     /* было -12vw → стал выше */
                sm:bottom-[-3vw]
                md:bottom-[24vw]
                lg:bottom-[11.5vw]
                xl:bottom-[5vw]

                w-[180vw]
                sm:w-[150vw]
                md:w-[130vw]
                lg:w-[110vw]
                xl:w-[100vw]
                max-w-none
                    "
            />

            <div className="wrapper grid pb-20 md:grid-cols-2 items-center gap-8 md:gap-12">
                {/* Звезда слева */}
                <div className="relative md:pr-4">
                    {/* фиксируем пропорции, чтобы не прыгало в лоаде */}
                    <div className="relative aspect-[4/3] md:aspect-[5/4]">
                        <Image
                            src="/star.png"
                            alt="Серебряная звезда"
                            fill
                            sizes="(max-width: 768px) 90vw, 45vw"
                            className="object-contain drop-shadow-2xl"
                            priority
                        />
                    </div>
                </div>

                {/* Текст справа */}
                <div className="relative md:pl-4">
                    <h2 className="text-primary font-bold leading-tight
                         text-[36px] sm:text-[44px] md:text-[56px]">
                        Креативно<br />просто и по делу
                    </h2>

                    <p className="mt-4 md:mt-6 text-black/70
                        text-[16px] md:text-[18px] max-w-[640px]">
                        Интенсив рассчитан на тех, кто только начинает знакомиться с дизайном.
                        За 3&nbsp;дня ты попробуешь себя в разных направлениях и создашь
                        собственные работы.
                    </p>
                </div>
            </div>
        </section>
    );
}