import { StrictMode, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { Nav, Pill, Views } from "@/components/site";
import "@/index.css";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t py-16">
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      <div className="mt-5 space-y-4 text-muted-foreground [&_b]:text-foreground">{children}</div>
    </section>
  );
}

function Bars({ title, note, rows }: { title: string; note: string; rows: [number, string, number, string] }) {
  const [meu, meuTexto, gen, genTexto] = rows;
  return (
    <figure className="py-4">
      <figcaption>
        <h3 className="text-2xl text-foreground">{title}</h3>
        <p className="text-sm">{note}</p>
      </figcaption>
      {([["Meu prompt", meu, meuTexto, "bg-primary"], ["Genérico", gen, genTexto, "bg-muted-foreground"]] as const).map(([q, w, v, c]) => (
        <div key={q} className="num mt-3 grid grid-cols-[6rem_1fr_6.5rem] items-center gap-3 text-sm">
          <span>{q}</span>
          <span className="h-2 rounded-full bg-muted"><span className={`block h-full rounded-full ${c}`} style={{ width: `${w}%` }} /></span>
          <span className="text-right text-foreground">{v}</span>
        </div>
      ))}
    </figure>
  );
}

function App() {
  const [prompt, setPrompt] = useState("meu");
  const descartadas = prompt === "meu" ? 1 : 26;
  return (
    <>
      <Nav links={[["/#projetos", "Voltar ao portfólio"]]} />
      <main className="mx-auto max-w-2xl px-5 pt-32">
        <header className="pb-16">
          <h1 className="text-5xl sm:text-6xl">Meu prompt não detectava mais erros. Mesmo assim, ele era muito melhor.</h1>
          <p className="mt-6 text-xl">Como construí o Only English, um coach de inglês por voz com LLM, e por que medir mudou o que eu achava dele.</p>
          <p className="mt-4 text-sm text-muted-foreground">Ideia, código, avaliação e publicação. Cerca de um mês. Com Groq, Vercel e Web Speech API.</p>

          <figure className="mt-12 rounded-lg border bg-card p-6">
            <p className="text-2xl">
              I <del className="text-muted-foreground">have 20 years</del> <ins className="font-semibold text-primary no-underline">am 20 years old</ins>.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">O erro mais clássico de quem pensa em português. O coach corrige, e o servidor confere a correção antes de ela chegar na tela.</p>
            <div className="mt-4"><Views label="Qual prompt mostrar" value={prompt} onChange={setPrompt} options={[["meu", "Meu prompt"], ["generico", "Prompt genérico"]]} /></div>
            <div className="mt-6 grid grid-cols-10 gap-2.5" role="img" aria-label={`${descartadas} de 80 respostas com correção descartada`}>
              {Array.from({ length: 80 }, (_, i) => (
                <span key={i} className={`aspect-square rounded-full ${(i * 37 + 11) % 80 < descartadas ? "bg-primary" : "bg-input"}`} />
              ))}
            </div>
            <figcaption className="num mt-4 text-sm text-muted-foreground" aria-live="polite">
              <b className="text-foreground">{prompt === "meu" ? "1%" : "33%"}</b> das respostas com correção descartada, nas mesmas 80 frases.
            </figcaption>
          </figure>
        </header>

        <Section title="Quem aprende inglês no Brasil quase nunca tem com quem conversar e ser corrigido na hora.">
          <p>O inglês virou quase obrigatório para estudar e trabalhar. Mas praticar a fala é a parte mais difícil: aula particular é cara, e conversar com amigos não corrige nada.</p>
          <p>Eu queria mexer com LLM de verdade, não só ler sobre. E queria, ao mesmo tempo, resolver um problema real. A IA podia ajudar nisso.</p>
        </Section>

        <Section title="Os erros dos brasileiros são previsíveis. Os do modelo, não.">
          <p>A maior parte dos erros vem do português: "I have 20 years", "people is", "depend of". Um bom coach precisa reconhecer esses padrões e explicar no nível de cada aluno.</p>
          <p>Só que um LLM, sozinho, às vezes corrige o que estava certo. Para quem está aprendendo, uma correção errada é pior do que nenhuma, porque ensina errado com confiança.</p>
          <p className="text-xl text-foreground">Eu precisava de um transcritor perfeito e imperfeito ao mesmo tempo.</p>
          <p>Teve ainda um problema que eu não esperava: quando eu falava com erro, o reconhecimento de voz às vezes já transcrevia a frase corrigida. Se o erro some antes de chegar no coach, não tem o que corrigir.</p>
        </Section>

        <Section title="Nenhuma correção chega à tela sem passar pelo servidor.">
          <p>Você fala em inglês, e o modelo responde como numa conversa, corrige até dois erros e traduz. O prompt muda conforme o nível do aluno e foca nos erros típicos de brasileiros.</p>
          <ol className="list-decimal space-y-1 pl-5">
            <li><b>Você fala</b> em inglês, no navegador.</li>
            <li><b>Transcrição</b> pela Web Speech API.</li>
            <li><b>Função serverless</b> na Vercel, que guarda a chave da API.</li>
            <li><b>LLM gpt-oss-120b</b> via Groq, respondendo em JSON.</li>
            <li><b className="!text-primary">Servidor confere</b> cada correção, uma a uma.</li>
            <li><b>Tela</b> com resposta, correções e tradução.</li>
          </ol>
          <p>Uma correção só passa se o trecho que ela aponta estiver mesmo na fala do aluno, se mudar mais do que maiúscula ou pontuação e se não passar de duas por resposta. A fala pontuada que a IA devolve só é aceita se tiver exatamente as mesmas palavras que o aluno disse, então nenhum erro some "por baixo dos panos".</p>
          <p>Usei o Claude Code para programar. O que construir, o que medir e o que mudar depois do teste foram decisões minhas.</p>
        </Section>

        <Section title="Eu achava que o meu prompt detectava mais erros. Em vez de achar, medi.">
          <ul className="list-disc space-y-2 pl-5">
            <li><b>80 frases de teste:</b> 60 com erros típicos de brasileiros, cada uma com a correção esperada, e 20 frases corretas, para ver se ele inventa erro.</li>
            <li><b>Erros dentro e fora do prompt:</b> 36 frases usam padrões que estão no prompt e 24 usam padrões que não estão. Assim não medi só se ele decorou a lista.</li>
            <li><b>Sem "ensinar a prova":</b> um script compara cada frase de teste com os exemplos do prompt e para tudo se achar 5 palavras seguidas iguais, 60% das palavras em comum ou um exemplo inteiro dentro da frase.</li>
            <li><b>4 configurações:</b> o meu prompt e um genérico, cada um em dois modelos, com temperatura 0. Rodei a avaliação três vezes, ajustando o prompt entre uma e outra.</li>
          </ul>
        </Section>

        <Section title="A detecção empatou. A confiabilidade, não.">
          <Bars title="Erros detectados" note="Nas 60 frases com erro. Os intervalos de confiança se sobrepõem: é empate." rows={[93.3, "56/60 · 93%", 95, "57/60 · 95%"]} />
          <Bars title="Alarmes falsos" note="Nas 20 frases que já estavam corretas." rows={[0, "0/20", 5, "1/20"]} />
          <Bars title="Respostas com correção descartada pelo servidor" note="Correções que apontavam palavras que o aluno não disse, só mexiam em pontuação ou passavam do limite." rows={[1.3, "1/80 · 1%", 32.5, "26/80 · 33%"]} />
          <Bars title="O resultado contra mim: no modelo menor (20B)" note="Erros detectados. Com cerca de 2 mil tokens de instruções, contra 228 do genérico, o modelo pequeno se perdia." rows={[75, "45/60 · 75%", 96.7, "58/60 · 97%"]} />
          <p>Por isso o site usa o modelo maior, de 120B, com tempo de resposta mediano de 0,84 s.</p>
          <p className="text-sm">Todos os números saem do script de avaliação, rodada 3, e estão em <a className="underline" href="https://github.com/ArthurBenedett/only-english/blob/main/eval/resultados.md" target="_blank" rel="noopener">eval/resultados.md</a>.</p>
        </Section>

        <Section title="O valor estava onde eu não estava olhando.">
          <p><b>Medir mudou a minha conclusão.</b> Sem o teste, eu diria que o meu prompt "detecta mais erros", e isso não é verdade.</p>
          <p><b>Confiabilidade também é resultado.</b> Para quem está aprendendo, errar menos ao corrigir vale mais do que detectar um pouco mais.</p>
          <p><b>Prompt não é universal.</b> O mesmo texto ajudou o modelo grande e atrapalhou o pequeno.</p>
        </Section>

        <Section title="O projeto não está pronto, e eu sei onde ele pode melhorar.">
          <ul className="list-disc space-y-2 pl-5">
            <li>80 frases é pouco, e os intervalos de confiança ficam largos.</li>
            <li>Avaliei só o texto, não o áudio. Com a transcrição "consertando" erros, isso importa.</li>
            <li>O reconhecimento de voz do navegador ainda está fora do meu controle.</li>
            <li>O próximo passo é fazer fine-tuning de um modelo pequeno, para ver se ele chega perto do grande sem um prompt tão longo, gastando menos e respondendo mais rápido.</li>
          </ul>
          <p>Uso o Only English no dia a dia, e cada uso me mostra mais uma coisa para ajustar.</p>
        </Section>

        <Section title="Teste o coach e confira cada número.">
          <div className="flex flex-wrap gap-3">
            <Pill href="https://only-english-mu.vercel.app" solid>Testar o Only English</Pill>
            <Pill href="https://github.com/ArthurBenedett/only-english">Código e avaliação</Pill>
            <Pill href="https://linkedin.com/in/arthurbenedetti">Falar comigo no LinkedIn</Pill>
          </div>
        </Section>
        <footer className="border-t py-8 text-sm text-muted-foreground">© 2026 Arthur Benedetti</footer>
      </main>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
