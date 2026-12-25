"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { toPng } from "html-to-image";

type Lang = "es" | "en" | "fr";
type ThemeKey = "dark" | "light" | "vibrant" | "emerald";
type AspectKey = "4/5" | "1/1" | "9/16";
type FontKey = "sans" | "serif" | "mono";

const TRANSLATIONS: Record<
  Lang,
  {
    subtitle: string;
    downloadAll: string;
    downloading: string;
    avatarLabel: string;
    uploadAvatar: string;
    removeAvatar: string;
    usernameLabel: string;
    themeLabel: string;
    themes: Record<ThemeKey, string>;
    formatLabel: string;
    formats: Record<AspectKey, string>;
    fontLabel: string;
    fonts: Record<FontKey, string>;
    contentLabel: string;
    contentHint: string;
    swipeText: string;
    downloadSingle: string;
    defaultText: string;
  }
> = {
  es: {
    subtitle: "Convierte tus ideas en carruseles virales en segundos",
    downloadAll: "Descargar todo",
    downloading: "Descargando...",
    avatarLabel: "Foto de perfil (opcional)",
    uploadAvatar: "Subir foto",
    removeAvatar: "Quitar",
    usernameLabel: "Tu @usuario o marca",
    themeLabel: "Estilo visual",
    themes: {
      dark: "Oscuro",
      light: "Claro",
      vibrant: "Vibrante",
      emerald: "Esmeralda",
    },
    formatLabel: "Formato",
    formats: {
      "4/5": "Post (4:5)",
      "1/1": "Cuadrado (1:1)",
      "9/16": "Historia / TikTok (9:16)",
    },
    fontLabel: "Tipografía",
    fonts: {
      sans: "Moderna",
      serif: "Editorial",
      mono: "Tech / Código",
    },
    contentLabel: "Contenido del carrusel",
    contentHint: "Deja una línea vacía para separar diapositivas",
    swipeText: "Desliza →",
    downloadSingle: "↓ Descargar diapositiva",
    defaultText: `5 secretos para vender más en TikTok este año 🚀

1. Engancha en los primeros 2 segundos. Haz una pregunta directa o muestra el resultado final desde el principio.

2. No vendas el producto, vende la transformación. Explica cómo mejora la vida del cliente.

3. Usa llamadas a la acción claras. Dile exactamente qué hacer: "Guarda este post" o "Comenta INFO".

¿Quieres más consejos diarios? Sígueme para no perderte nada 👇`,
  },
  en: {
    subtitle: "Turn your ideas into viral carousels in seconds",
    downloadAll: "Download all",
    downloading: "Downloading...",
    avatarLabel: "Profile picture (optional)",
    uploadAvatar: "Upload photo",
    removeAvatar: "Remove",
    usernameLabel: "Your @handle or brand",
    themeLabel: "Visual style",
    themes: {
      dark: "Dark",
      light: "Light",
      vibrant: "Vibrant",
      emerald: "Emerald",
    },
    formatLabel: "Format",
    formats: {
      "4/5": "Post (4:5)",
      "1/1": "Square (1:1)",
      "9/16": "Story / TikTok (9:16)",
    },
    fontLabel: "Typography",
    fonts: {
      sans: "Modern",
      serif: "Editorial",
      mono: "Tech / Mono",
    },
    contentLabel: "Carousel content",
    contentHint: "Leave an empty line to split slides",
    swipeText: "Swipe →",
    downloadSingle: "↓ Download slide",
    defaultText: `5 secrets to sell more on TikTok this year 🚀

1. Hook in the first 2 seconds. Ask a direct question or show the end result right away.

2. Don't sell the product, sell the transformation. Explain how it improves their life.

3. Use clear calls to action. Tell them exactly what to do: "Save this post" or "Comment INFO".

Want daily growth tips? Follow for more 👇`,
  },
  fr: {
    subtitle: "Transformez vos idées en carrousels viraux en quelques secondes",
    downloadAll: "Tout télécharger",
    downloading: "Téléchargement...",
    avatarLabel: "Photo de profil (optionnel)",
    uploadAvatar: "Choisir photo",
    removeAvatar: "Supprimer",
    usernameLabel: "Votre @pseudo ou marque",
    themeLabel: "Style visuel",
    themes: {
      dark: "Sombre",
      light: "Clair",
      vibrant: "Vibrant",
      emerald: "Émeraude",
    },
    formatLabel: "Format",
    formats: {
      "4/5": "Post (4:5)",
      "1/1": "Carré (1:1)",
      "9/16": "Story / TikTok (9:16)",
    },
    fontLabel: "Typographie",
    fonts: {
      sans: "Moderne",
      serif: "Éditorial",
      mono: "Tech / Code",
    },
    contentLabel: "Contenu du carrousel",
    contentHint: "Laissez une ligne vide pour séparer les diapositives",
    swipeText: "Glissez →",
    downloadSingle: "↓ Télécharger diapo",
    defaultText: `5 secrets pour vendre plus sur TikTok cette année 🚀

1. Accrochez dès les 2 premières secondes. Posez une question directe ou montrez le résultat final.

2. Ne vendez pas le produit, vendez la transformation. Expliquez comment il améliore la vie du client.

3. Utilisez des appels à l'action clairs. Dites exactement quoi faire : "Enregistrez ce post".

Vous voulez plus de conseils ? Abonnez-vous 👇`,
  },
};

const THEMES: Record<
  ThemeKey,
  { bg: string; text: string; badge: string; border: string }
> = {
  dark: {
    bg: "bg-zinc-950",
    text: "text-white",
    badge: "bg-zinc-800 text-zinc-300",
    border: "border-zinc-800",
  },
  light: {
    bg: "bg-stone-50",
    text: "text-zinc-900",
    badge: "bg-stone-200 text-zinc-700",
    border: "border-stone-200",
  },
  vibrant: {
    bg: "bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500",
    text: "text-white",
    badge: "bg-white/20 text-white",
    border: "border-white/20",
  },
  emerald: {
    bg: "bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-800",
    text: "text-emerald-50",
    badge: "bg-emerald-400/20 text-emerald-200",
    border: "border-emerald-700/40",
  },
};

const ASPECT_CLASSES: Record<AspectKey, string> = {
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
  "9/16": "aspect-[9/16]",
};

const FONT_CLASSES: Record<FontKey, string> = {
  sans: "font-sans",
  serif: "font-serif",
  mono: "font-mono",
};
export default function CarouselGenerator() {
  const [lang, setLang] = useState<Lang>("es");
  const [rawText, setRawText] = useState(TRANSLATIONS.es.defaultText);
  const [username, setUsername] = useState("@tuusuario");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeKey>("dark");
  const [aspect, setAspect] = useState<AspectKey>("4/5");
  const [font, setFont] = useState<FontKey>("sans");
  const [downloading, setDownloading] = useState(false);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const t = TRANSLATIONS[lang];

  const handleLanguageChange = (newLang: Lang) => {
    if (rawText.trim() === TRANSLATIONS[lang].defaultText.trim()) {
      setRawText(TRANSLATIONS[newLang].defaultText);
    }
    setLang(newLang);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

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
      link.download = `carousel-slide-${index + 1}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Error generating image:", err);
    }
  };

  const downloadAllSlides = async () => {
    setDownloading(true);
    try {
      for (let i = 0; i < slides.length; i++) {
        await downloadSingleSlide(i);
        await new Promise((res) => setTimeout(res, 300));
      }
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 font-sans">
      <header className="bg-white border-b border-neutral-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            CarouselStudio ⚡
          </h1>
          <p className="text-xs text-neutral-500">{t.subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-neutral-100 p-1 rounded-lg border border-neutral-200">
            {(["es", "en", "fr"] as Lang[]).map((code) => (
              <button
                key={code}
                onClick={() => handleLanguageChange(code)}
                className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase transition cursor-pointer ${
                  lang === code
                    ? "bg-white text-black shadow-xs"
                    : "text-neutral-500 hover:text-black"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            onClick={downloadAllSlides}
            disabled={downloading || slides.length === 0}
            className="bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-neutral-800 disabled:opacity-50 transition cursor-pointer"
          >
            {downloading
              ? t.downloading
              : `${t.downloadAll} (${slides.length} PNG)`}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-5 space-y-5 bg-white p-6 rounded-2xl border border-neutral-200 h-fit">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                {t.avatarLabel}
              </label>
              <div className="flex items-center gap-2">
                <label className="px-3 py-2 bg-neutral-100 hover:bg-neutral-200 rounded-lg text-xs font-medium cursor-pointer transition">
                  {t.uploadAvatar}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </label>
                {avatar && (
                  <button
                    onClick={() => setAvatar(null)}
                    className="text-xs text-red-600 hover:underline cursor-pointer"
                  >
                    {t.removeAvatar}
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">
                {t.usernameLabel}
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="@tuusuario"
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">
              {t.themeLabel}
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(Object.keys(THEMES) as ThemeKey[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setTheme(key)}
                  className={`py-2 px-2 rounded-lg text-xs font-medium border transition cursor-pointer ${
                    theme === key
                      ? "border-black bg-black text-white"
                      : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {t.themes[key]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="carousel-format"
                className="block text-xs font-semibold mb-1.5"
              >
                {t.formatLabel}
              </label>
              <select
                id="carousel-format"
                value={aspect}
                onChange={(e) => setAspect(e.target.value as AspectKey)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-black"
              >
                {(Object.keys(ASPECT_CLASSES) as AspectKey[]).map((key) => (
                  <option key={key} value={key}>
                    {t.formats[key]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="carousel-font"
                className="block text-xs font-semibold mb-1.5"
              >
                {t.fontLabel}
              </label>
              <select
                id="carousel-font"
                value={font}
                onChange={(e) => setFont(e.target.value as FontKey)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-black"
              >
                {(Object.keys(FONT_CLASSES) as FontKey[]).map((key) => (
                  <option key={key} value={key}>
                    {t.fonts[key]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold">{t.contentLabel}</label>
              <span className="text-[11px] text-neutral-500">
                {t.contentHint}
              </span>
            </div>
            <textarea
              rows={11}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              className="w-full p-3.5 border border-neutral-300 rounded-lg text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </section>

        <section className="lg:col-span-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {slides.map((slideText, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <div
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`w-full ${ASPECT_CLASSES[aspect]} ${FONT_CLASSES[font]} p-8 rounded-2xl border flex flex-col justify-between shadow-sm ${currentTheme.bg} ${currentTheme.text} ${currentTheme.border}`}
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
                    <div className="flex items-center gap-2">
                      {avatar && (
                        <Image
                          src={avatar}
                          alt="avatar"
                          width={24}
                          height={24}
                          unoptimized
                          className="w-6 h-6 rounded-full object-cover"
                        />
                      )}
                      <span>{username || "@tuusuario"}</span>
                    </div>
                    <span>{t.swipeText}</span>
                  </div>
                </div>

                <button
                  onClick={() => downloadSingleSlide(index)}
                  className="text-xs text-neutral-600 hover:text-black font-medium py-1 cursor-pointer"
                >
                  {t.downloadSingle} {index + 1}
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
