"use client";

import React, { useState, useRef } from "react";
import { toPng } from "html-to-image";

type ThemeKey = "dark" | "light" | "vibrant";

const THEMES: Record<
  ThemeKey,
  { name: string; bg: string; text: string; badge: string; border: string }
> = {
  dark: {
    name: "Oscuro Elegante",
    bg: "bg-zinc-950",
    text: "text-white",
    badge: "bg-zinc-800 text-zinc-300",
    border: "border-zinc-800",
  },
  light: {
    name: "Claro Minimalista",
    bg: "bg-stone-50",
    text: "text-zinc-900",
    badge: "bg-stone-200 text-zinc-700",
    border: "border-stone-200",
  },
  vibrant: {
    name: "Degradado Vibrante",
    bg: "bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500",
    text: "text-white",
    badge: "bg-white/20 text-white",
    border: "border-white/20",
  },
};

const DEFAULT_TEXT = `5 secretos para vender más en TikTok este año 🚀

1. Engancha en los primeros 2 segundos. Haz una pregunta directa o muestra el resultado final desde el principio.

2. No vendas el producto, vende la transformación. Explica cómo mejora la vida del cliente.

3. Usa llamadas a la acción claras. Dile exactamente qué hacer: "Guarda este post" o "Comenta INFO".

¿Quieres más consejos diarios? Sígueme para no perderte nada 👇`;

export default function CarouselGenerator() {
  const [rawText, setRawText] = useState(DEFAULT_TEXT);
  const [username, setUsername] = useState("@tuusuario");
  const [theme, setTheme] = useState<ThemeKey>("dark");
  const [downloading, setDownloading] = useState(false);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Divide el texto por líneas en blanco para crear cada diapositiva
  const slides = rawText
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const currentTheme = THEMES[theme];

  const downloadSingleSlide = async (index: number) => {
    const node = cardRefs.current[index];
    if (!node) return;
    try {
      const dataUrl = await toPng(node, { pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `carrusel-diapositiva-${index + 1}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Error al generar imagen:", err);
    }
  };

  const downloadAllSlides = async () => {
    setDownloading(true);
    for (let i = 0; i < slides.length; i++) {
      await downloadSingleSlide(i);
      await new Promise((res) => setTimeout(res, 300));
    }
    setDownloading(false);
  };

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 font-sans">
      {/* Barra superior */}
      <header className="bg-white border-b border-neutral-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            CarouselStudio ⚡
          </h1>
          <p className="text-xs text-neutral-500">
            Convierte tus ideas en carruseles listos para TikTok e Instagram
          </p>
        </div>
        <button
          onClick={downloadAllSlides}
          disabled={downloading || slides.length === 0}
          className="bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-neutral-800 disabled:opacity-50 transition cursor-pointer"
        >
          {downloading
            ? "Descargando..."
            : `Descargar todo (${slides.length} PNG)`}
        </button>
      </header>

      {/* Contenido principal en 2 columnas */}
      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Columna Izquierda: Controles */}
        <section className="lg:col-span-5 space-y-6 bg-white p-6 rounded-2xl border border-neutral-200 h-fit">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Tu @usuario o marca
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="@tuusuario"
              className="w-full px-3.5 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Estilo visual
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(THEMES) as ThemeKey[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setTheme(key)}
                  className={`py-2 px-3 rounded-lg text-xs font-medium border transition cursor-pointer ${
                    theme === key
                      ? "border-black bg-black text-white"
                      : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {THEMES[key].name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold">
                Contenido del carrusel
              </label>
              <span className="text-xs text-neutral-500">
                Deja una línea vacía para separar diapositivas
              </span>
            </div>
            <textarea
              rows={12}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              className="w-full p-3.5 border border-neutral-300 rounded-lg text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Escribe aquí tu texto..."
            />
          </div>
        </section>

        {/* Columna Derecha: Vista previa */}
        <section className="lg:col-span-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {slides.map((slideText, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                {/* Tarjeta exportable 4:5 */}
                <div
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`w-full aspect-[4/5] p-8 rounded-2xl border flex flex-col justify-between shadow-sm ${currentTheme.bg} ${currentTheme.text} ${currentTheme.border}`}
                >
                  <div className="flex justify-between items-center">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${currentTheme.badge}`}
                    >
                      {index + 1} / {slides.length}
                    </span>
                  </div>

                  <div className="my-auto py-4">
                    <p
                      className={`leading-snug whitespace-pre-line ${
                        index === 0
                          ? "text-2xl font-extrabold tracking-tight"
                          : "text-lg font-medium"
                      }`}
                    >
                      {slideText}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-current/10 text-xs opacity-80 font-medium">
                    <span>{username || "@tuusuario"}</span>
                    <span>Desliza →</span>
                  </div>
                </div>

                <button
                  onClick={() => downloadSingleSlide(index)}
                  className="text-xs text-neutral-600 hover:text-black font-medium py-1 cursor-pointer"
                >
                  ↓ Descargar diapositiva {index + 1}
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
