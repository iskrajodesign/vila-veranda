import { Missing } from "./Missing";

type Props = { draft: string; parts: readonly (readonly string[])[]; missing?: Record<number, string>; ids?: Record<number, string> };

export const LegalText = ({ draft, parts, missing = {}, ids = {} }: Props) => (
  <div className="legal">
    <p><Missing>{draft}</Missing></p>
    {parts.map(([title, text], i) => (
      <section key={title} id={ids[i]}>
        <h2>{title}</h2>
        <p>{text} {missing[i] && <Missing>{missing[i]}</Missing>}</p>
      </section>
    ))}
  </div>
);
