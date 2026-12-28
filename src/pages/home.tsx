import { FaEnvelope, FaGithub, FaLinkedin, FaPhone, FaWhatsapp } from "react-icons/fa6";
import { SiHuggingface } from "react-icons/si";
import { StrictMode, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import { Nav, Pill } from "@/components/site";
import "@/index.css";

const sombra = "shadow-[0_18px_40px_-18px_rgb(20_20_20/0.28)]";

/** Cartão que flutua em volta da foto e leva ao projeto. */
function Float({ href, title, text, className, delay }: { href: string; title: string; text: string; className: string; delay: number }) {
  return (
    <a href={href} style={{ animationDelay: `-${delay}s` }} className={`flutua absolute z-10 rounded-2xl border bg-card/95 px-4 py-3 ${sombra} ${className}`}>
      <span className="block text-sm font-semibold">{title}</span>
      <span className="block text-xs text-muted-foreground">{text}</span>
    </a>
  );
}

type Projeto = {
  id: string;
  title: string;
  text: string;
  image: [src: string, alt: string, fit?: "contain"];
  links: [href: string, label: string][];
};

const projetos: Projeto[] = [
  {
    id: "only-english",
    title: "Only English!",
    text: "Inglês por voz com LLM especializado por prompt. Correções descartadas: de 33% para 1% em 80 frases.",
    image: ["/img/only-english.webp", "Logo do Only English!", "contain"],
    links: [["/only-english/", "Estudo de caso"], ["https://only-english-mu.vercel.app", "Testar"], ["https://github.com/ArthurBenedett/only-english", "Código"]],
  },
  {
    id: "bemplantado",
    title: "BemPlantado",
    text: "Avisa quando regar cada planta. Liderei a equipe de 5. Os sensores ainda não estão ligados ao vivo.",
    image: ["/img/bemplantado.png", "Capa do pitch do BemPlantado"],
    links: [["https://bemplantado.vercel.app", "Site"], ["https://github.com/Guilhermerocco/bemPlantado", "Código"]],
  },
  {
    id: "dashboard",
    title: "Dashboard de Vendas",
    text: "Power BI com dados simulados. A receita subiu 25,3% e a margem ficou parada (21,6% → 21,8%).",
    image: ["/img/dashboard-vendas.png", "Relatório no Power BI"],
    links: [["https://dashboard-vendas-topaz.vercel.app", "Estudo de caso"], ["https://github.com/ArthurBenedett/Dashboard_Vendas", "Código"]],
  },
  {
    id: "remama",
    title: "Remama",
    text: "Extensão do SENAI para uma ONG. Fiz parte da especificação: 15 requisitos funcionais e 86 telas auditadas com o QA.",
    image: ["/img/remama.png", "Ilustração de mulheres remando juntas num bote rosa"],
    links: [],
  },
  {
    id: "tricolor",
    title: "Tricolor em Números",
    text: "Pipeline em Python com os dados do São Paulo FC: 12 tabelas e 29 verificações de qualidade.",
    image: ["/img/tricolor.webp", "Gráfico de gols contra gols esperados", "contain"],
    links: [["https://github.com/ArthurBenedett/tricolor-em-numeros", "Código e dados"]],
  },
  {
    id: "olist",
    title: "Olist",
    text: "99.441 pedidos reais com SQL: nota média 2,27 nos atrasados e 4,29 no prazo.",
    image: ["/img/olist.png", "Gráfico de atraso e nota", "contain"],
    links: [["https://github.com/ArthurBenedett/olist-analise", "Código"]],
  },
  {
    id: "modelo",
    title: "Modelo do zero",
    text: "RoBERTa em português, 4,5 milhões de parâmetros. Perplexidade 722 contra 870 da referência.",
    image: ["/img/curva-loss.webp", "Curvas de loss de treino e validação", "contain"],
    links: [["https://huggingface.co/ArthurBenedett/roberta-nietzsche-pt", "Modelo"], ["https://github.com/ArthurBenedett/minha-primeira-llm", "Notebook"]],
  },
  {
    id: "zelos",
    title: "Zelos",
    text: "Chamados de manutenção para o SENAI, equipe de 5. Fiz o back-end: Node.js, JWT e MySQL.",
    image: ["/img/zelos.png", "Painel do Zelos com a lista de chamados recentes"],
    links: [["https://github.com/ArthurBenedett/Zelos", "Código"]],
  },
];

function Project({ id, title, text, image, links }: Projeto) {
  return (
    <article id={id} className="flex scroll-mt-6 flex-col overflow-hidden rounded-2xl border bg-card">
      <img src={image[0]} alt={image[1]} loading="lazy" className={`aspect-video w-full border-b bg-white ${image[2] ? "object-contain p-3" : "object-cover object-left-top"}`} />
      <div className="flex grow flex-col gap-2 p-4">
        <h3 className="text-2xl">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
        {links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-x-4 pt-1">
            {links.map(([href, label]) => (
              <a
                key={href}
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                className="inline-flex min-h-9 items-center text-sm font-medium underline decoration-input hover:decoration-foreground"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function App() {
  return (
    <>
      <Nav links={[["#projetos", "Projetos"], ["#sobre", "Sobre"], ["#contato", "Contato"]]} />

      <main>
        <section className="relative mx-auto flex h-svh min-h-[40rem] max-w-6xl flex-col items-center px-5 pt-32 text-center sm:pt-24">
          <h1 className="text-[clamp(3.25rem,min(7vw,10.5svh),6rem)]">
            Construo com IA
            <br />
            <em>e meço se funciona.</em>
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">Sou estudante de Ciência de Dados no SENAI. Busco estágio em dados, IA ou BI.</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Pill href="#projetos" solid>Ver projetos</Pill>
            <Pill href="https://github.com/ArthurBenedett">GitHub</Pill>
          </div>

          <div className="relative mt-4 min-h-0 w-full flex-1">
            {/* Fundo branco da foto some com o multiply. */}
            <div className="absolute inset-0 mx-auto w-full max-w-md overflow-hidden mix-blend-multiply [mask-image:linear-gradient(to_right,transparent,#000_14%,#000_86%,transparent)]">
              <img
                src="/img/arthur-retrato.jpg"
                alt="Arthur Benedetti de braços cruzados"
                width={738}
                height={1106}
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_10%] brightness-[1.04] contrast-[1.08] grayscale"
              />
            </div>
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-background to-transparent" />

            <Float href="#only-english" title="Only English!" text="Inglês por voz com LLM" delay={0} className="bottom-[34%] left-0 text-left sm:left-[14%] lg:left-[22%]" />
            <Float href="#dashboard" title="Dashboard de Vendas" text="Power BI, dados simulados" delay={2.5} className="right-0 bottom-[24%] text-left sm:right-[14%] lg:right-[21%]" />
            <Float href="#bemplantado" title="BemPlantado" text="Avisa quando regar" delay={4.5} className="bottom-[8%] left-[10%] text-left sm:left-[24%] lg:left-[29%]" />

            {/* Cartões laterais, só em telas largas */}
            <svg aria-hidden="true" viewBox="0 0 1100 500" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full lg:block" fill="none" stroke="var(--input)">
              <path d="M120 140 C 90 330, 240 250, 330 300" />
              <path d="M980 170 C 1030 340, 860 300, 780 350" />
            </svg>
            <div className={`flutua absolute top-6 left-0 hidden w-48 -rotate-3 rounded-2xl border bg-card p-4 text-left lg:block ${sombra}`}>
              <p className="font-serif text-4xl">33% → 1%</p>
              <p className="mt-1 text-xs text-muted-foreground">Correções descartadas no Only English, do prompt genérico para o meu.</p>
            </div>
            <div style={{ animationDelay: "-3s" }} className={`flutua absolute top-14 right-0 hidden w-44 rotate-3 rounded-2xl border bg-card p-4 text-left lg:block ${sombra}`}>
              <p className="font-serif text-4xl">C2</p>
              <p className="mt-1 text-xs text-muted-foreground">Inglês avançado, EF SET 81/100. Conversação C1.</p>
            </div>
          </div>

          <svg aria-hidden="true" viewBox="0 0 120 120" className="gira absolute top-44 right-6 hidden size-28 xl:block">
            <path id="circulo" d="M60 60 m-45 0 a45 45 0 1 1 90 0 a45 45 0 1 1 -90 0" fill="none" />
            <text className="fill-muted-foreground text-[10px] tracking-[0.18em] uppercase">
              <textPath href="#circulo" textLength="280">Dados · IA · BI · Busco estágio ·</textPath>
            </text>
          </svg>
        </section>

        <section id="projetos" aria-labelledby="t-projetos" className="mx-auto max-w-[112rem] px-4 py-10 sm:px-8">
          <h2 id="t-projetos" className="text-center text-5xl sm:text-6xl">Projetos <em>medidos.</em></h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projetos.map((p) => (
              <Project key={p.id} {...p} />
            ))}
          </div>
        </section>

        <section id="sobre" aria-labelledby="t-sobre" className="mx-auto max-w-6xl px-5 py-10">
          <h2 id="t-sobre" className="text-center text-5xl sm:text-6xl">Sobre <em>mim.</em></h2>
          <p className="mx-auto mt-6 max-w-3xl text-center font-serif text-3xl leading-snug text-balance sm:text-4xl">
            Construo, meço e mostro o resultado, <em>inclusive quando ele não sai como eu esperava.</em>
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-12">
            <div className="flex min-h-72 flex-col justify-between gap-10 rounded-3xl bg-primary p-8 text-primary-foreground sm:p-10 md:col-span-7">
              <div>
                <h3 className="text-4xl sm:text-5xl">Tecnólogo em <em>Ciência de Dados</em></h3>
                <p className="mt-3 text-primary-foreground/70">SENAI Paulo Antonio Skaf, noturno.</p>
              </div>
              <div aria-label="Cursando, de 2026 a dezembro de 2027">
                <div className="h-px bg-primary-foreground/30">
                  <div className="h-px w-1/2 bg-primary-foreground" />
                </div>
                <div className="mt-3 flex justify-between text-sm text-primary-foreground/70">
                  <span>2026</span>
                  <span>Conclusão em dez/2027</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-3xl border bg-card p-8 text-center md:col-span-5">
              <p className="font-serif text-[9rem] leading-none">C2</p>
              <h3 className="mt-2 text-3xl">Inglês avançado</h3>
              <p className="mt-2 text-sm text-muted-foreground">EF SET 81/100. Conversação C1.</p>
            </div>

            <div className="rounded-3xl border bg-card p-8 md:col-span-5">
              <h3 className="text-3xl">Técnico em <em>Desenvolvimento de Sistemas</em></h3>
              <p className="mt-3 text-muted-foreground">SENAI Armando de Arruda Pereira, 2024 a 2025.</p>
            </div>

            <div className="rounded-3xl border bg-card p-8 md:col-span-7">
              <h3 className="text-3xl">Trilhas preparatórias <em>Microsoft</em></h3>
              <p className="mt-3 text-muted-foreground">Cursos feitos pelo SENAI.</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {["AZ-900 · Azure", "AI-900 · Azure AI", "PL-900 · Power Platform"].map((c) => (
                  <li key={c} className="rounded-full border px-4 py-2 text-sm">{c}</li>
                ))}
              </ul>
            </div>

            <div className="grid gap-8 rounded-3xl border bg-card p-8 sm:p-10 md:col-span-12 md:grid-cols-3">
              {[
                ["Dados", ["Python", "pandas", "NumPy", "SQL", "DuckDB", "Power BI", "DAX", "Excel"]],
                ["Inteligência artificial", ["PyTorch", "Hugging Face", "APIs de LLM", "Engenharia de prompt", "Avaliação de modelos"]],
                ["Desenvolvimento", ["JavaScript", "React", "Next.js", "Node.js", "Express", "MySQL", "PostgreSQL"]],
              ].map(([grupo, itens]) => (
                <div key={grupo as string}>
                  <h3 className="text-3xl italic">{grupo}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {(itens as string[]).map((item) => (
                      <li key={item} className="rounded-full bg-secondary px-3.5 py-1.5 text-sm">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" aria-labelledby="t-contato" className="mx-auto max-w-4xl px-5 py-14 text-center">
          <h2 id="t-contato" className="text-6xl sm:text-8xl">Vamos <em>conversar?</em></h2>
          <p className="mt-4 text-muted-foreground">São Bernardo do Campo, SP.</p>
          <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2">
            {([
              ["E-mail", "arthurbuscarinobenedetti8@gmail.com", "mailto:arthurbuscarinobenedetti8@gmail.com", FaEnvelope, "#c5221f", "#fff"],
              ["WhatsApp", "(11) 99715-5263", "https://wa.me/5511997155263", FaWhatsapp, "#25d366", "#062b16"],
              ["LinkedIn", "linkedin.com/in/arthurbenedetti", "https://linkedin.com/in/arthurbenedetti", FaLinkedin, "#0a66c2", "#fff"],
              ["GitHub", "github.com/ArthurBenedett", "https://github.com/ArthurBenedett", FaGithub, "#0d1117", "#fff"],
              ["Hugging Face", "huggingface.co/ArthurBenedett", "https://huggingface.co/ArthurBenedett", SiHuggingface, "#ffd21e", "#141414"],
              ["Telefone", "Ligar para (11) 99715-5263", "tel:+5511997155263", FaPhone, "#5b43d6", "#fff"],
            ] as const).map(([canal, valor, href, Logo, cor, tinta]) => (
              <li key={canal}>
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                  style={{ "--marca": cor, "--tinta": tinta } as CSSProperties}
                  className="group relative block h-full overflow-hidden rounded-2xl border bg-card p-5 transition duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1.5 hover:border-(--marca) hover:bg-(--marca) hover:text-(--tinta) hover:shadow-[0_18px_40px_-12px_var(--marca)] focus-visible:bg-(--marca) focus-visible:text-(--tinta) active:translate-y-0 motion-reduce:transform-none"
                >
                  <Logo
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 -bottom-6 size-32 translate-y-6 rotate-6 scale-75 text-(--marca) opacity-0 transition duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-0 group-hover:-rotate-12 group-hover:scale-110 group-hover:text-(--tinta) group-hover:opacity-30 group-focus-visible:translate-y-0 group-focus-visible:scale-110 group-focus-visible:text-(--tinta) group-focus-visible:opacity-30 motion-reduce:transform-none [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-10"
                  />
                  <span className="relative block font-serif text-3xl">{canal}</span>
                  <span className="relative mt-1 block text-sm break-all text-muted-foreground group-hover:text-(--tinta) group-focus-visible:text-(--tinta)">{valor}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">© 2026 Arthur Benedetti</footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
