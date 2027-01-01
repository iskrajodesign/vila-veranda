import Image from "next/image";
import type { Dictionary } from "@/content";
import { photos, type PhotoKey } from "@/content/photos";
import { temporaryPhotos } from "@/content/temporary";

type Props = { t: Dictionary; name: PhotoKey; sizes: string; className?: string; priority?: boolean };

/** Фотографија што ја полни рамката. Привремените се означени. */
export const Photo = ({ t, name, sizes, className = "", priority = false }: Props) => (
  <div className={`photo ${className}`}>
    <Image src={photos[name]} alt={t.photos[name]} fill sizes={sizes} placeholder="blur" preload={priority} />
    {temporaryPhotos.includes(name) && <span className="tag">{t.temporary}</span>}
  </div>
);
