import { Photo } from "@/components/Photo";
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
    <Photo t={t} name="hall" sizes="100vw" className="opening" />
    <p className="caption">{t.story.caption}</p>
  </section>
);
