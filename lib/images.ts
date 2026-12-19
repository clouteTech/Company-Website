// The pictures used by each page. Which file goes where is set in content/images.json (editable in the online
// editor, see docs/IMAGES.md); this turns those paths into images with their size and blur preview.
import type { StaticImageData } from "next/image";
import list from "@/content/images.json";
import { imageLibrary } from "./image-library";

type Images = { [Page in keyof typeof list]: Record<keyof (typeof list)[Page], StaticImageData> };

export const siteImages = Object.fromEntries(
  Object.entries(list).map(([page, slots]) => [
    page,
    Object.fromEntries(Object.entries(slots).map(([slot, src]) => [slot, imageLibrary[src]])),
  ]),
) as Images;
