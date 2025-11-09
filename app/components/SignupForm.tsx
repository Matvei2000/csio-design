'use client';

import { useMemo, useState } from 'react';

type Values = {
  name: string;
  phone: string;
  email: string;
};

const onlyDigits = (s: string) => s.replace(/\D+/g, '');
const toPhoneMask = (raw: string) => {
  let d = onlyDigits(raw);
  if (!d) return '';
  if (d[0] === '8') d = '7' + d.slice(1);
  if (d[0] === '9') d = '7' + d;
  d = d.slice(0, 11);

  const p = ['+7 '];
  const rest = d[0] === '7' ? d.slice(1) : d;

  if (rest.length > 0) p.push('(' + rest.slice(0, 3));
  if (rest.length >= 3) p.push(') ');
  if (rest.length > 3) p.push(rest.slice(3, 6));
  if (rest.length >= 6) p.push('-');
  if (rest.length > 6) p.push(rest.slice(6, 8));
  if (rest.length >= 8) p.push('-');
  if (rest.length > 8) p.push(rest.slice(8, 10));

  return p.join('');
};
const isFullPhone = (masked: string) => onlyDigits(masked).length === 11;

const validateName = (v: string) => {
  if (!v.trim()) return 'Введите имя';
  const ok = /^[\p{L}][\p{L}\p{M}\s'’-]{1,60}$/u.test(v.trim());
  return ok ? '' : 'Только буквы, без цифр';
};
const validateEmail = (v: string) => {
  if (!v.trim()) return 'Введите email';
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  return ok ? '' : 'Некорректный email';
};
const validatePhone = (v: string) => {
  if (!v.trim()) return 'Введите телефон';
  return isFullPhone(v) ? '' : 'Неполный номер';
};

export default function SignupForm() {
  const [values, setValues] = useState<Values>({ name: '', phone: '', email: '' });
  const [touched, setTouched] = useState<Record<keyof Values, boolean>>({
    name: false,
    phone: false,
    email: false,
  });
  const [sent, setSent] = useState<'idle' | 'ok' | 'error'>('idle');

  // ✅ чекбокс согласия
  const [agree, setAgree] = useState(false);
  const [agreeError, setAgreeError] = useState<string>('');

  const errors = useMemo(
    () => ({
      name: validateName(values.name),
      phone: validatePhone(values.phone),
      email: validateEmail(values.email),
    }),
    [values]
  );

  const isValid =
    !errors.name && !errors.phone && !errors.email &&
    values.name && values.phone && values.email;

  const handleChange =
    (field: keyof Values) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      let v = e.target.value;
      if (field === 'phone') v = toPhoneMask(v);
      if (field === 'name') v = v.replace(/[0-9]/g, '');
      setValues((s) => ({ ...s, [field]: v }));
    };

  const handleBlur = (field: keyof Values) => () =>
    setTouched((t) => ({ ...t, [field]: true }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, phone: true, email: true });

    // ✅ проверка чекбокса; форма не отправляется без согласия
    if (!agree) {
      setAgreeError('Чтобы отправить форму — подтвердите согласие');
      return;
    } else {
      setAgreeError('');
    }

    if (!isValid) return;

    try {
      console.log('FORM SUBMIT', values);
      setSent('ok');
      setValues({ name: '', phone: '', email: '' });
      setTouched({ name: false, phone: false, email: false });

      // ✅ сбрасываем чекбокс после успешной отправки
      setAgree(false);
      setAgreeError('');
    } catch {
      setSent('error');
    }
  };

  return (
    <section id="signup" className="section">
      <div className="wrapper">
        <div className="relative overflow-hidden rounded-[28px] bg-white ring-1 ring-black/5 shadow-sm">
          {/* === SVG-фон === */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <svg
              className="absolute -top-0 -left-2 w-[180%] md:w-[100%] opacity-90"
              viewBox="0 0 1400 556"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M-194 371.741C-180.816 315.168 -33.1434 185.998 120.869 207.554C313.385 234.499 359.366 376.297 283.405 396.241C207.444 416.185 -87.8925 263.732 -37.3464 110.897C51.1541 -156.701 1431.08 -68.1376 1610.5 236"
                stroke="#FE4203"
                strokeWidth="26"
              />
            </svg>
          </div>

          {/* === Контент === */}
          <div className="relative grid gap-8 p-6 md:p-8 lg:grid-cols-2 lg:gap-10">
            <div>
              <h2 className="text-[#0202A3] font-bold leading-[1.05] text-[36px] sm:text-[44px] md:text-[56px]">
                Запишись<br />на интенсив
              </h2>

              <div className="mt-5 flex flex-wrap gap-3">
                <span className="inline-flex items-center rounded-full bg-[#A0E901] px-5 py-2 text-[16px] md:text-[18px] font-semibold text-black shadow-sm">
                  Стоимость: 3 000 ₽
                </span>
                <span className="inline-flex items-center rounded-full bg-[#A0E901] px-5 py-2 text-[16px] md:text-[18px] font-semibold text-black shadow-sm">
                  3 дня обучения
                </span>
                <span className="inline-flex items-center rounded-full bg-[#A0E901] px-5 py-2 text-[16px] md:text-[18px] font-semibold text-black shadow-sm">
                  9 практических занятий
                </span>
              </div>
            </div>

            {/* Форма */}
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6 relative z-10">
              <Field
                label="Полное имя"
                placeholder="Иван Иванов"
                value={values.name}
                onChange={handleChange('name')}
                onBlur={handleBlur('name')}
                error={touched.name ? errors.name : ''}
              />

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Field
                  label="Телефон"
                  placeholder="+7 (___) ___-__-__"
                  value={values.phone}
                  onChange={handleChange('phone')}
                  onBlur={handleBlur('phone')}
                  inputMode="tel"
                  error={touched.phone ? errors.phone : ''}
                />
                <Field
                  label="Email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={handleChange('email')}
                  onBlur={handleBlur('email')}
                  inputMode="email"
                  error={touched.email ? errors.email : ''}
                />
              </div>

              {/* ✅ чекбокс согласия */}
              <label className="flex items-start gap-2 mt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => {
                    setAgree(e.target.checked);
                    if (e.target.checked) setAgreeError('');
                  }}
                  className="mt-[3px] w-[18px] h-[18px] border border-black rounded-[4px]"
                  aria-invalid={Boolean(agreeError) || undefined}
                />
                <span className="text-[14px] md:text-[15px] text-black/70 leading-[1.3]">
                  Я согласен на обработку и хранение моих персональных данных
                </span>
              </label>
              {agreeError && (
                <p className="text-red-700 bg-red-50 rounded-full inline-block px-3 py-1 text-[13px] md:text-[14px]">
                  {agreeError}
                </p>
              )}

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#0202A3] px-8 py-4 text-white text-[16px] md:text-[18px] font-semibold transition hover:bg-[#1e1ec0]"
              >
                Записаться
              </button>

              {sent === 'ok' && (
                <p className="text-green-700 bg-green-50 rounded-xl px-4 py-3">
                  Заявка отправлена! Мы свяжемся с вами в ближайшее время.
                </p>
              )}
              {sent === 'error' && (
                <p className="text-red-700 bg-red-50 rounded-xl px-4 py-3">
                  Не удалось отправить форму. Попробуйте ещё раз.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field(props: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  placeholder?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  error?: string;
}) {
  const { label, value, onChange, onBlur, placeholder, inputMode, error } = props;
  const hasError = Boolean(error);

  return (
    <label className="block">
      <div className="mb-2 text-[14px] md:text-[15px] text-black/70">{label}</div>
      <input
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        inputMode={inputMode}
        className={[
          'w-full bg-transparent outline-none border-b',
          'text-[16px] md:text-[18px] pb-2',
          hasError ? 'border-red-500' : 'border-black/30 focus:border-black',
          'transition-colors'
        ].join(' ')}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError ? `${label}-error` : undefined}
      />
      {hasError && (
        <span
          id={`${label}-error`}
          className="mt-2 inline-block rounded-full bg-red-50 text-red-700 text-[13px] md:text-[14px] px-3 py-1"
        >
          {error}
        </span>
      )}
    </label>
  );
}
