import Button from "@/app/components/ui/Button";
import WhyCard from "@/app/components/ui/WhyCard";

export default function Why() {
    return (
        <section className="section" id="benefits">
            <div className="wrapper">
                <h2 className="text-center text-[36px] sm:text-[44px] md:text-[56px] font-bold text-[#0202A3]">
                    Почему стоит попробовать?
                </h2>

                <div
                    className="
            mt-10 grid gap-4
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
          "
                >
                    {/* Фото: моб/десктоп — первая; планшет — вторая */}
                    <WhyCard
                        span={2}
                        image="/why_center.png"
                        className="order-1 md:order-1 lg:order-2"
                    />

                    {/* Первая инфо-карточка: наоборот — планшет первая */}
                    <WhyCard
                        number="01"
                        title="Мини-портфолио"
                        text="Соберёшь первые готовые дизайнерские работы."
                        className="order-2 md:order-2 lg:order-1"
                    />

                    <WhyCard
                        number="02"
                        title="Полезные навыки"
                        text="То, что реально пригодится в будущем."
                        className="order-3"
                    />

                    <WhyCard image="/lightbulb.png" className="order-4" />

                    <WhyCard
                        number="03"
                        title="Практика вместо теории"
                        text="Каждое занятие — реальный проект, а не лекция."
                        className="order-5"
                    />

                    <WhyCard
                        number="04"
                        title="Преподаватели — практики"
                        text="С тобой работают настоящие дизайнеры."
                        className="order-6"
                    />

                    <WhyCard
                        number="05"
                        title="Маленькие группы"
                        text="Внимание к каждому участнику."
                        className="order-7"
                    />

                    <WhyCard
                        number="06"
                        title="Результат с первого дня"
                        text="Уже на первом занятии у тебя будет готовая работа."
                        className="order-8"
                    />

                    <WhyCard image="/computer.png" className="order-9" />

                    <WhyCard
                        number="07"
                        title="Уверенность"
                        text="Ты почувствуешь, что можешь больше, чем думал."
                        className="order-10"
                    />

                    <WhyCard image="/shaps.png" className="order-11" />

                    {/* кнопка — всегда на всю ширину сетки */}
                    <div className="order-[999] col-span-1 sm:col-span-2 lg:col-span-4">
                        <Button href="#signup" className="w-full md:w-full md:py-4">
                            ЗАПИСАТЬСЯ
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
