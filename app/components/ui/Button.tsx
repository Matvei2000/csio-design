interface ButtonProps {
    children: React.ReactNode;     // что внутри кнопки: "Записаться", "Связаться" и т.д.
    href?: string;                 // если передаём — будет <a>
    onClick?: () => void;          // используется для модалок
    className?: string;            // можно дописать кастомные стили
  }
  
  export default function Button({ children, href, onClick, className }: ButtonProps) {
    const baseStyles =
      "inline-block px-20 py-4 bg-[#0202A3] text-white text-center rounded-full font-semibold transition-colors hover:bg-[#0010b8]";
  
    // Если есть href → возвращаем ссылку
    if (href) {
      return (
        <a href={href} className={`${baseStyles} ${className || ""}`}>
          {children}
        </a>
      );
    }
  
    // Иначе — кнопка
    return (
      <button onClick={onClick} className={`${baseStyles} ${className || ""}`}>
        {children}
      </button>
    );
  }