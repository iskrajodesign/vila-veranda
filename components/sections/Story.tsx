import { Photo } from "@/components/Photo";
import { Sentences } from "@/components/Sentences";
import type { SectionProps } from "./types";

export const Story = ({ t }: SectionProps) => (
  <section id="story" className="story sand">
    <div className="story-head">
      <div>
        <p className="label">{t.story.label}</p>
        <h2>{t.story.title}</h2>
      </div>
      <p>{t.story.text}</p>
    </div>
    <div className="story-photos">
      <Photo t={t} name="loft" sizes="(max-width: 860px) 100vw, 50vw" />
      <Photo t={t} name="window" sizes="(max-width: 860px) 100vw, 50vw" />
    </div>
    <p className="caption"><Sentences text={t.story.caption} /></p>
  </section>
);
