import Image from "next/image";

type WhyCardProps = {
  number?: string;
  title?: string;
  text?: string;
  image?: string;          // если передан image — это «фото-карточка»
  span?: 1 | 2;            // 2 = на планшете/десктопе растягиваем на 2 колонки
  className?: string;
};

export default function WhyCard({
  number,
  title,
  text,
  image,
  span = 1,
  className = "",
}: WhyCardProps) {
  const isImage = Boolean(image);

  // ✅ важное: на мобилке ВСЕ карточки — квадратные и 1 колонка.
  // Растягиваем и делаем прямоугольник только с sm (планшет) и выше.
  const spanCls =
    span === 2
      ? "col-span-1 sm:col-span-2 lg:col-span-2"
      : "col-span-1";

  const aspectCls =
    span === 2
      ? "aspect-square sm:aspect-[2/1] lg:aspect-[2/1]" // мобилка — квадрат, sm+ — прямоугольник
      : "aspect-square";

  // у фото нет внутренних отступов
  const paddingCls = isImage ? "p-0" : "p-5 md:p-6";

  return (
    <div
      className={[
        "relative overflow-hidden rounded-[20px] bg-white",
        spanCls,
        aspectCls,
        paddingCls,
        className,
      ].join(" ")}
    >
      {isImage ? (
        <Image
          src={image as string}
          alt=""
          fill
          priority={span === 2}
          className="object-cover"
          sizes={span === 2 ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw" : "100vw"}
        />
      ) : (
        <>
          {/* дуга (декор) */}
          <div className="absolute inset-0 pointer-events-none">
            <CornerArc />
          </div>

          {/* номер */}
          {number && (
            <span className="absolute right-4 top-2 md:right-5 md:top-3 font-bold text-[150px] md:text-[108px] text-[#C9CBF2] leading-none">
              {number}
            </span>
          )}

          {/* контент — внизу, внутри пэддингов */}
          <div className="absolute left-5 right-5 bottom-5 md:left-6 md:right-6 md:bottom-6">
            {title && (
              <h3 className="text-[18px] md:text-[20px] font-semibold text-black">
                {title}
              </h3>
            )}
            {text && (
              <p className="mt-2 text-[15px] md:text-[16px] text-black/70">
                {text}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function CornerArc() {
  return (
    <svg
      className="absolute -left-0 -top-2 w-[360px] md:w-[310px]"
      viewBox="0 0 332 183"
      fill="none"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M-763.725 -375.033C-472.576 -307.6 -563.168 -148.54 -742.333 -7.91514C-850.054 76.6294 -741.989 208.647 -615.81 173.282C-453.365 139.423 -407.12 -35.9394 -321.565 -153.265C-251.229 -224.276 -146.532 -180.246 -151.857 -78.6367C-158.508 0.603641 -144.106 95.2539 -57.8308 126.031C65.8967 173.487 158.001 45.0676 141.671 -71.0074C145.53 -160.433 38.9701 -326.983 125.976 -376.002C168.265 -399.802 199.48 -360.427 235.805 -343.572C324.172 -299.709 431.615 -378.038 415.975 -474.959"
        stroke="#A0E901"
        strokeWidth="6"
      />
    </svg>
  );
}
