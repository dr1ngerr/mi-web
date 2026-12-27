import { readFile } from "node:fs/promises";
import path from "node:path";

/** Tipografías de la marca para las imágenes generadas (icono y tarjeta al compartir). */
export async function ogFonts() {
  const load = (file: string) => readFile(path.join(process.cwd(), "src/assets/fonts", file));
  const [display, italic, sans] = await Promise.all([
    load("fraunces-500.woff"),
    load("fraunces-400-italic.woff"),
    load("inter-500.woff"),
  ]);
  return [
    { name: "Fraunces", data: display, weight: 400 as const, style: "normal" as const },
    { name: "Fraunces Italic", data: italic, weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: sans, weight: 400 as const, style: "normal" as const },
  ];
}
