'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

export default function Header() {
    const [open, setOpen] = useState(false);
    const shellRef = useRef(null);

    // плавный скролл
    const go = (hash) => (e) => {
        e.preventDefault();
        const el = document.getElementById(hash.replace('#', ''));
        if (!el) return;
        const h = shellRef.current?.offsetHeight || 0;
        const top = el.getBoundingClientRect().top + window.scrollY - h - 12;
        window.scrollTo({ top, behavior: 'smooth' });
        setOpen(false);
    };

    return (
        <>
          <header className="fixed top-0 left-0 w-full z-[1000] mt-[20px] lg:px-[2%] xl:px-[2%]">
            <div
              ref={shellRef}
              className="relative h-16 rounded-[50px] bg-white/90 backdrop-blur-md shadow-sm
                         flex items-center justify-between px-5 lg:px-[2%]"
            >
              {/* ====== МОБИЛЬНАЯ ШАПКА (до lg) ====== */}
              <div className="lg:hidden flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <Image src="/CSIO.svg" alt="ЦСИО" width={64} height={24} priority />
                  <Image src="/digitum.svg" alt="Digitum" width={100} height={16} priority />
                </div>
    
                {/* БУРГЕР → КРЕСТ */}
                <button
                  type="button"
                  onClick={() => setOpen(!open)}
                  aria-label="Меню"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/5"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24">
                    <g className={`transition-all duration-300 ${open ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}>
                      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </g>
                    <g className={`transition-all duration-300 ${open ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}>
                      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </g>
                  </svg>
                </button>
              </div>
    
              {/* ====== ДЕСКТОП (с lg и выше) ====== */}
              <div className="hidden lg:flex w-full items-center justify-between">
                <div>
                  <Image src="/CSIO.svg" alt="ЦСИО" width={70} height={27} />
                </div>
    
                <div className="flex pl-[65px] items-center gap-[40px]">
                  <nav className="hidden lg:flex gap-8 text-sm">
                    <a href="#about" onClick={go('#about')} className="hover:text-blue-600 transition">О курсе</a>
                    <a href="#program" onClick={go('#program')} className="hover:text-blue-600 transition">Программа</a>
                  </nav>
    
                  <a
                    href="#signup"
                    onClick={go('#signup')}
                    className="hidden lg:inline-block bg-[#0202A3] hover:bg-[#5959C2] text-white px-4 py-2 rounded-full text-sm transition"
                  >
                    Свяжитесь с нами
                  </a>
    
                  <nav className="hidden lg:flex gap-8 text-sm">
                    <a href="#benefits" onClick={go('#benefits')} className="hover:text-blue-600 transition">Преимущества</a>
                    <a href="#faq" onClick={go('#faq')} className="hover:text-blue-600 transition">Вопросы</a>
                  </nav>
                </div>
    
                <div>
                  <Image src="/digitum.svg" alt="Digitum" width={125} height={20} />
                </div>
              </div>
    
              {/* ====== МОБИЛЬНОЕ МЕНЮ (выпадает из-под хедера) ====== */}
              <div
                className={`
                  lg:hidden absolute left-0 right-0 top-full
                  bg-white shadow-lg rounded-[30px] overflow-hidden backdrop-blur-md
                  transition-[max-height,opacity,transform] duration-500 ease-in
                  ${open ? 'max-h-[80vh] opacity-100 translate-y-0 pointer-events-auto'
                         : 'max-h-0 opacity-0 -translate-y-3 pointer-events-none'}
                `}
              >
                <nav className="flex flex-col gap-1 p-6 pb-8">
                  <a href="#about" onClick={go('#about')} className="text-lg py-3">О курсе</a>
                  <a href="#program" onClick={go('#program')} className="text-lg py-3">Программа</a>
                  <a href="#benefits" onClick={go('#benefits')} className="text-lg py-3">Преимущества</a>
                  <a href="#faq" onClick={go('#faq')} className="text-lg py-3">Вопросы</a>
    
                  <a
                    href="#signup"
                    onClick={go('#signup')}
                    className="mt-5 inline-flex items-center justify-center rounded-full
                               bg-[#0202A3] hover:bg-[#4A4ACB]
                               text-white px-6 py-3 text-base transition"
                  >
                    Свяжитесь с нами
                  </a>
                </nav>
              </div>
            </div>
          </header>
    
          {/* затемнение заднего фона */}
          <div
            className={`lg:hidden fixed inset-0 z-[900] bg-black/40 transition-opacity duration-300
                        ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setOpen(false)}
          />
        </>
      );
    }