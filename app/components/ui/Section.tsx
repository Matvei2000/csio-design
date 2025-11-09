import React, { PropsWithChildren } from "react";

type Props = PropsWithChildren<{
  id?: string;           // якорь, по которому будет скролл
  className?: string;
  container?: boolean;   // нужен ли .wrapper
}>;

export default function Section({ id, className = "", container = true, children }: Props) {
  return (
    <section id={id} className={`anchor section ${container ? "wrapper" : ""} ${className}`}>
      {children}
    </section>
  );
}