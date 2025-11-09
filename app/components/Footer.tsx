// app/components/Footer.tsx
import Link from "next/link";

const ADDRESS_TEXT =
    "Семеновская пл., д7 БЦ «ВЭРОНД»\nТашкентская ул., д. 26, корп. 2, стр. 2";

const GOOGLE_EMBED_SRC =
    "https://www.google.com/maps?q=" +
    encodeURIComponent("Семеновская площадь, 7, Москва; Ташкентская улица, 26, корп. 2, стр. 2") +
    "&hl=ru&z=15&output=embed";

/**
 * Если предпочтёшь Яндекс.Карты без ключа — замени iframe src на Yandex Constructor:
 * 1) Открой maps.yandex.ru → поставь метку → «Поделиться» → «HTML-код» → «Конструктор карт»
 * 2) Скопируй ссылку вида https://yandex.ru/map-widget/v1/?um=constructor%3A...&source=constructor
 */
// const YANDEX_EMBED_SRC = "https://yandex.ru/map-widget/v1/?um=constructor%3A...&source=constructor";

export default function Footer() {
    return (
        <footer id="contacts" className="section">
            <div className="wrapper">
                <div className="rounded-[36px] bg-[#0202A3] text-white p-6 sm:p-8 lg:p-10">
                    {/* Верх: заголовок */}
                    <div className="mb-8">
                        <h2 className="font-bold leading-[1.05]  text-white text-[36px] sm:text-[44px] md:text-[56px]">
                            Учебный центр ЦСИО
                        </h2>
                        <p className="mt-2 text-white/70">
                            Курс по дизайну для школьников
                        </p>
                    </div>

                    {/* Контент: левый сайд-меню + центр контакты + правая карта */}
                    <div className="grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)_minmax(420px,520px)] items-start">
                        {/* ЛЕВАЯ КОЛОНКА: якоря */}
                        <nav className="space-y-4  text-lg">
                            <a href="#about" className="block  text-white hover:opacity-50">О курсе</a>
                            <a href="#program" className="block  text-white hover:opacity-50">Программа</a>
                            <a href="#benefits" className="block  text-white hover:opacity-50">Преимущества</a>
                            <a href="#faq" className="block  text-white hover:opacity-50">Вопросы</a>
                            <a href="#signup" className="block  text-white hover:opacity-50">Записаться</a>
                        </nav>

                        {/* ЦЕНТР: данные */}
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-2xl text-white font-semibold">Режим работы</h3>
                                <p className="mt-2 text-white/80">
                                    Понедельник–Пятница:<br />с 09:00 до 21:00
                                </p>
                            </div>

                            <div>
                                <h3 className="text-2xl text-white font-semibold">Адрес</h3>
                                <p className="mt-2 whitespace-pre-line text-white/80">
                                    {ADDRESS_TEXT}
                                </p>
                            </div>

                            <div>
                                <h3 className="text-2xl text-white font-semibold">Телефон</h3>
                                <p className="mt-2 text-white/80">+7 499 390-64-64</p>
                            </div>

                            <div>
                                <h3 className="text-2xl text-white font-semibold">Email</h3>
                                <p className="mt-2 text-white/80">info@csio-dpo.ru</p>
                            </div>
                        </div>

                        {/* ПРАВО: карта */}
                        <div className="rounded-[30px] overflow-hidden">
                            <iframe
                                title="Карта — адрес ЦСИО"
                                src="https://yandex.ru/map-widget/v1/?ll=37.728315%2C55.783452&mode=search&oid=2388515858&ol=biz&sctx=ZAAAAAgBEAAaKAoSCZ5eKcsQz0JAEdOgaB7A4EtAEhIJa5xNRwA39D8RNe84RUdy4T8iBgABAgMEBSgKOABA1QFIAWoCcnWdAc3MzD2gAQCoAQC9AZGoC9DCAQWSuPfyCIICddCh0LXQvNC10L3QvtCy0YHQutCw0Y8g0L%2FQuy4sINC0NyDQkdCmIMKr0JLQrdCg0J7QndCUwrssINCi0LDRiNC60LXQvdGC0YHQutCw0Y8g0YPQuy4sINC0LiAyNiwg0LrQvtGA0L8uIDIsINGB0YLRgC4gMooCAJICAzIxM5oCDGRlc2t0b3AtbWFwcw%3D%3D&sll=37.720075%2C55.783452&sspn=0.039482%2C0.017025&text=%D0%A1%D0%B5%D0%BC%D0%B5%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F%20%D0%BF%D0%BB.%2C%20%D0%B47%20%D0%91%D0%A6%20%C2%AB%D0%92%D0%AD%D0%A0%D0%9E%D0%9D%D0%94%C2%BB%2C%20%D0%A2%D0%B0%D1%88%D0%BA%D0%B5%D0%BD%D1%82%D1%81%D0%BA%D0%B0%D1%8F%20%D1%83%D0%BB.%2C%20%D0%B4.%2026%2C%20%D0%BA%D0%BE%D1%80%D0%BF.%202%2C%20%D1%81%D1%82%D1%80.%202&z=15"
                                className="w-full aspect-[4/3] md:aspect-[16/10] lg:aspect-[4/3] border-0"
                                loading="lazy"
                                frameBorder="0"
                                allowFullScreen
                            />
                        </div>
                    </div>

                    {/* Низ: копирайт и ссылка на студию */}
                    <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <p className="text-white/60 text-sm">
                            © {new Date().getFullYear()} ЦСИО
                        </p>
                        <Link
                            href="https://digitumteam.ru/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:opacity-90 underline underline-offset-4"
                        >
                            Сделано в DIGITUM
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
