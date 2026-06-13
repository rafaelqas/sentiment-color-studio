import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Github, Heart, Moon, Palette, Search, Sparkles, Sun } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VibePalette — Paletas por sentimentos" },
      { name: "description", content: "Transforme sentimentos e conceitos em paletas de cores únicas e compartilháveis." },
      { property: "og:title", content: "VibePalette — Paletas por sentimentos" },
      { property: "og:description", content: "Transforme sentimentos e conceitos em paletas de cores únicas e compartilháveis." },
    ],
  }),
  component: Index,
});

type PaletteData = { title: string; mood: string; colors: string[] };

const generated: PaletteData[] = [
  { title: "Tokyo Night", mood: "neon • urbano • noturno", colors: ["#0F172A", "#312E81", "#4F46E5", "#22D3EE", "#F472B6"] },
  { title: "Café no Outono", mood: "quente • nostálgico • calmo", colors: ["#3F2922", "#8B5E3C", "#C7864E", "#E9C891", "#F6E7CB"] },
  { title: "Minimalista", mood: "leve • preciso • silencioso", colors: ["#1F2937", "#6B7280", "#D1D5DB", "#F3F4F6", "#FFFFFF"] },
];

const popular: PaletteData[] = [
  { title: "Sunset", mood: "quente", colors: ["#FF6B6B", "#F59E0B", "#FDE68A", "#7C3AED"] },
  { title: "Nordic", mood: "sereno", colors: ["#264653", "#2A9D8F", "#E9C46A", "#F4F1DE"] },
  { title: "Vintage", mood: "retrô", colors: ["#6B4226", "#B08968", "#DDB892", "#EDE0D4"] },
  { title: "Ocean", mood: "fresco", colors: ["#023E8A", "#0077B6", "#00B4D8", "#CAF0F8"] },
  { title: "Botanical", mood: "orgânico", colors: ["#283618", "#606C38", "#DDA15E", "#FEFAE0"] },
  { title: "Candy Pop", mood: "divertido", colors: ["#FF70A6", "#FF9770", "#FFD670", "#70D6FF"] },
];

const suggestions = ["Tokyo Night", "Café no Outono", "Minimalista"];

function Index() {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  const copyHex = async (hex: string) => {
    await navigator.clipboard.writeText(hex);
    setCopied(hex);
    toast.success(`Hex ${hex} copiado!`);
    window.setTimeout(() => setCopied((current) => (current === hex ? null : current)), 2000);
  };

  const toggleTheme = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
  };

  const generatePalettes = () => {
    setShowResults(true);
    setShowSuggestions(false);
    window.setTimeout(() => document.getElementById("resultados")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b-2 border-foreground bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#top" className="flex items-center gap-2 text-xl font-bold tracking-tight text-primary md:text-2xl" aria-label="VibePalette, início">
            <span className="flex size-9 rotate-[-4deg] items-center justify-center rounded-lg border-2 border-foreground bg-primary text-primary-foreground shadow-brutal"><Palette size={19} /></span>
            VibePalette
          </a>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={toggleTheme} aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"} aria-pressed={isDark}>
              {isDark ? <Sun /> : <Moon />}
            </Button>
            <Button variant="donate" size="default"><Heart fill="currentColor" /> <span className="hidden sm:inline">Apoie o Projeto</span><span className="sm:hidden">Apoie</span> ❤️</Button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="dot-grid px-5 py-16 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex rotate-[-1deg] items-center gap-2 rounded-full border-2 border-foreground bg-secondary px-4 py-2 text-sm font-semibold shadow-brutal">
              <Sparkles size={16} /> Cores que sentem com você
            </div>
            <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">Transforme uma <span className="text-primary">vibe</span> em cores.</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">Descreva um sentimento, lugar ou momento. Nós criamos a paleta perfeita para dar vida à sua ideia.</p>

            <div className="relative mx-auto mt-9 max-w-3xl text-left">
              <div className="flex flex-col gap-3 rounded-2xl border-2 border-foreground bg-card p-3 shadow-brutal-lg sm:flex-row">
                <label className="flex min-h-12 flex-1 items-center gap-3 rounded-xl border-2 border-input bg-background px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
                  <Search className="shrink-0 text-muted-foreground" size={20} />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onFocus={() => setShowSuggestions(true)}
                    onKeyDown={(event) => event.key === "Enter" && generatePalettes()}
                    placeholder="Digite um sentimento, ex: Café no Outono"
                    className="w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
                  />
                </label>
                <Button variant="hero" size="lg" onClick={generatePalettes}><Palette /> Gerar Paleta</Button>
              </div>
              {showSuggestions && (
                <div className="absolute top-full z-20 mt-2 w-full rounded-xl border-2 border-foreground bg-card p-2 shadow-brutal">
                  <p className="px-3 py-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Experimente uma ideia</p>
                  <div className="flex flex-wrap gap-2 px-2 pb-2">
                    {suggestions.map((suggestion) => (
                      <button key={suggestion} onMouseDown={() => { setQuery(suggestion); setShowSuggestions(false); }} className="rounded-lg border border-border bg-secondary px-3 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary">{suggestion}</button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {showResults && (
          <section id="resultados" className="scroll-mt-6 border-y-2 border-foreground bg-secondary px-5 py-14 md:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mb-8 flex items-end justify-between gap-4"><div><p className="mb-1 text-sm font-bold uppercase tracking-widest text-primary">Resultado fresco</p><h2 className="text-3xl font-bold tracking-tight">Paletas para “{query || "sua vibe"}”</h2></div><span className="hidden text-sm text-muted-foreground sm:block">Clique em qualquer HEX para copiar</span></div>
              <div className="grid gap-6 lg:grid-cols-3">{generated.map((palette) => <PaletteCard key={palette.title} palette={palette} copied={copied} onCopy={copyHex} />)}</div>
            </div>
          </section>
        )}

        <section className="px-5 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8"><p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">Inspiração da comunidade</p><h2 className="text-3xl font-bold tracking-tight md:text-4xl">🔥 Paletas Populares</h2></div>
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">{popular.map((palette) => <PopularCard key={palette.title} palette={palette} />)}</div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-foreground bg-card px-5 py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm sm:flex-row">
          <div className="flex flex-col items-center gap-3 sm:flex-row"><p className="font-medium">Feito com <span className="text-donation">❤️</span></p><Button variant="donate" size="sm"><Heart fill="currentColor" /> Apoie o Projeto ❤️</Button><span className="text-muted-foreground">Open Source | 100% Grátis</span></div>
          <nav className="flex gap-5" aria-label="Redes sociais"><a href="https://github.com" className="flex items-center gap-1.5 font-semibold hover:text-primary"><Github size={17} /> GitHub</a><a href="https://x.com" className="font-semibold hover:text-primary">Twitter/X</a></nav>
        </div>
      </footer>
    </div>
  );
}

function PaletteCard({ palette, copied, onCopy }: { palette: PaletteData; copied: string | null; onCopy: (hex: string) => void }) {
  return <article className="palette-card overflow-hidden p-5"><div className="mb-5 flex items-start justify-between"><div><h3 className="text-xl font-bold text-primary">{palette.title}</h3><p className="mt-1 text-sm text-muted-foreground">{palette.mood}</p></div><Sparkles className="text-primary" size={20} /></div><div className="mb-5 flex justify-center gap-1.5">{palette.colors.map((color) => <div key={color} className="size-[60px] shrink-0 rounded-xl border-2 border-foreground" style={{ backgroundColor: color }} aria-label={`Cor ${color}`} />)}</div><div className="space-y-2">{palette.colors.map((color) => { const isCopied = copied === color; return <div key={color} className="flex items-center gap-3"><span className="size-8 shrink-0 rounded-lg border border-foreground" style={{ backgroundColor: color }} /><code className="flex-1 text-sm font-semibold">{color}</code><Button variant="copy" size="sm" data-copied={isCopied} onClick={() => onCopy(color)} aria-label={`Copiar ${color}`}>{isCopied ? <><Check /> Copiado!</> : <><Copy /> Copiar HEX</>}</Button></div>; })}</div></article>;
}

function PopularCard({ palette }: { palette: PaletteData }) {
  const gradient = `linear-gradient(135deg, ${palette.colors.join(", ")})`;
  return <article className="group rounded-xl border-2 border-foreground bg-card p-3 shadow-soft transition-transform hover:-translate-y-1 hover:shadow-brutal sm:p-4"><div className="mb-4 flex h-24 overflow-hidden rounded-lg border-2 border-foreground sm:h-28">{palette.colors.map((color) => <div key={color} className="flex-1 transition-[flex] group-hover:flex-[1.25]" style={{ backgroundColor: color }} />)}</div><div className="flex items-center gap-3"><div className="size-[50px] shrink-0 rounded-lg border-2 border-foreground" style={{ background: gradient }} aria-label={`Mockup em gradiente da paleta ${palette.title}`} /><div className="min-w-0 flex-1"><h3 className="truncate font-bold text-primary">{palette.title}</h3><p className="truncate text-sm text-muted-foreground">{palette.mood}</p></div><span className="hidden rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold sm:block">{palette.colors.length} cores</span></div></article>;
}
