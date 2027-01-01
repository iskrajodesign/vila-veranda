import type { StaticImageData } from "next/image";
import bread from "@/images/bread.jpg";
import cheese from "@/images/cheese.jpg";
import grill from "@/images/grill.jpg";
import hall from "@/images/hall.jpg";
import meat from "@/images/meat.jpg";
import night from "@/images/night.jpg";
import pot from "@/images/pot.jpg";
import room from "@/images/room.jpg";
import salad from "@/images/salad.jpg";
import spread from "@/images/spread.jpg";
import table from "@/images/table.jpg";
import toast from "@/images/toast.jpg";
import type { Dictionary } from "@/content";

export type PhotoKey = keyof Dictionary["photos"];
export const photos: Record<PhotoKey, StaticImageData> = { bread, cheese, grill, hall, meat, night, pot, room, salad, spread, table, toast };
