/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * app/[locale]/koda/KodaRedesign.tsx
 *
 * Responsabilidade:
 * Apresentar a versão alternativa da página institucional da KODA.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import Image from "next/image";
import { WhatsAppContactLink } from "@/components/WhatsAppContactLink";

const whatsappUrl = "https://wa.me/5511954953778";
const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";
const outlineLink = "inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 px-6 py-3 text-sm font-bold text-white hover:border-amber-400 hover:text-amber-400";

const plans = [
  {
    name: "KODA Free",
    price: "Grátis",
    audience: "Para começar com suas contas e seu clã.",
    benefits: [
      "Consultas livres no WhatsApp.",
      "Vinculação de múltiplas contas e clãs.",
      "Notificações de eventos no grupo.",
      "Lembretes no grupo com a lista de contas que ainda precisam participar, sem menções individuais.",
    ],
  },
  {
    name: "Jogador Premium",
    price: "R$ 7,90",
    audience: "Para organizar uma ou várias contas na mesma conversa.",
    benefits: [
      "Agenda personalizada enviada no privado para organizar suas contas e acompanhar pendências.",
      "Lembretes privados de inscrição na Ranqueada para ajudar a evitar rebaixamento por inatividade.",
      "Lembretes privados de ataques durante a temporada ativa da Ranqueada.",
    ],
  },
  {
    name: "Clã Premium",
    price: "R$ 12,90",
    audience: "Para lideranças que acompanham a participação do clã.",
    benefits: [
      "Notificações e lembretes de eventos no grupo.",
      "Menções automáticas aos jogadores com WhatsApp vinculado quando ainda tiverem pendências.",
      "Vinculação administrativa de jogadores em lote pelo /config.",
    ],
  },
];

const features = [
  {
    title: "Guerras e CWL",
    description: "Receba avisos da guerra no grupo. Na CWL, consulte a chave, os confrontos por rodada e o ranking com /grupoliga, /rodadaliga e /rankingliga.",
  },
  {
    title: "Fim de Semana de Raides",
    description: "Acompanhe ataques restantes, participação, Ouro da Capital saqueado e distritos destruídos. Consulte a edição com /raide.",
  },
  {
    title: "Arsenal e Ranqueada",
    description: "Veja heróis, equipamentos, tropas, feitiços e pets no Arsenal HD. Consulte os ataques e as defesas da Ranqueada pelo WhatsApp.",
  },
  {
    title: "Layouts da comunidade",
    description: "Busque layouts com /layout e veja o crédito do criador e o link para abrir a base no jogo.",
  },
  {
    title: "Jogos do Clã",
    description: "No Command Center, acompanhe a rotina mensal dos Jogos do Clã de K.O.D. e K.O.D.rec e consulte o histórico individual registrado.",
  },
  {
    title: "Configuração do grupo",
    description: "A liderança usa o /config para ajustar o idioma e os avisos do grupo. Jogadores podem vincular as próprias contas.",
  },
];

const examples = [
  {
    title: "Lembrete de guerra",
    caption: "Exemplo de aviso de ataques pendentes com menções. No Free, o lembrete lista as contas sem marcá-las.",
    src: "/alerta-guerra.png",
  },
  {
    title: "Da preparação ao resultado",
    caption: "Exemplo de aviso de guerra encontrada e de resumo do resultado final no grupo.",
    src: "/guerra-eventos.png",
  },
];

export default function KodaRedesign() {
  return (
    <main className="overflow-hidden bg-[#020617] text-slate-100">
      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_75%_40%,#30131c,transparent_65%)]">
        <div className={`${container} grid items-center gap-8 pb-10 pt-14 md:grid-cols-[1.15fr_1fr] lg:min-h-[650px]`}>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-400">KODA · Kings of Doom Assistant</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Seu Clash de Clans, <span className="text-amber-400">organizado no WhatsApp.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Consulte suas contas, acompanhe eventos do clã e veja quais ataques ainda faltam. Com o Premium, jogadores recebem uma agenda no privado e lideranças podem marcar quem tem pendências no grupo.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#planos" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-amber-400 px-6 py-3 text-sm font-black text-slate-950 hover:bg-amber-300">Comparar planos</a>
              <a href="#recursos" className={outlineLink}>Explorar recursos</a>
            </div>
          </div>
          <div className="relative mx-auto h-[320px] w-full max-w-lg sm:h-[470px] lg:h-[590px]">
            <Image src="/koda-full.png" alt="KODA, a assistente dos Kings of Doom" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-contain object-bottom" />
          </div>
        </div>
      </section>

      <section id="planos" className={`${container} scroll-mt-28 py-16 sm:py-24`}>
        <h2 className="text-3xl font-black text-white sm:text-5xl">Encontre seu plano</h2>
        <p className="mt-4 max-w-2xl leading-7 text-slate-300">Comece com o Free ou conheça os benefícios dos planos Premium, em preparação para o lançamento.</p>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`rounded-2xl border p-6 sm:p-7 ${plan.price === "Grátis" ? "border-white/10 bg-slate-900/70" : "border-amber-400/30 bg-gradient-to-b from-amber-400/10 to-slate-900/70"}`}>
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <p className="mt-4 text-3xl font-black tracking-tight text-amber-400">
                {plan.price}
                {plan.price !== "Grátis" && <span className="ml-2 text-sm font-medium text-slate-300">/ mês</span>}
              </p>
              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-300">{plan.audience}</p>
              <ul className="mt-5 list-disc space-y-3 border-t border-white/10 pt-5 pl-5 text-sm leading-6 marker:text-amber-400">
                {plan.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm leading-6 text-slate-300">No lançamento, a assinatura será feita pelo menu de opções no privado da KODA no WhatsApp.</p>
      </section>

      <section id="recursos" className="scroll-mt-28 border-y border-white/10 bg-slate-900/35">
        <div className={`${container} py-16 sm:py-24`}>
          <h2 className="text-3xl font-black text-white sm:text-5xl">O que você pode acompanhar</h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} data-kod-spotlight className="rounded-2xl border border-white/10 bg-[#020617] p-6">
                <h3 className="text-lg font-bold text-amber-400">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${container} py-16 sm:py-24`}>
        <h2 className="text-3xl font-black text-white sm:text-5xl">Veja a KODA em ação</h2>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {examples.map((example) => (
            <figure key={example.src} className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 sm:p-7">
              <figcaption>
                <h3 className="text-xl font-bold text-white">{example.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{example.caption}</p>
              </figcaption>
              <div className="relative mt-5 h-[340px] sm:h-[480px]">
                <Image src={example.src} alt={example.title + " no WhatsApp"} fill sizes="(min-width: 768px) 45vw, 85vw" className="object-contain object-top" />
              </div>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-t border-amber-400/20 bg-[radial-gradient(ellipse_at_top,#301b16,transparent_70%)]">
        <div className={`${container} py-16 text-center sm:py-24`}>
          <h2 className="text-3xl font-black text-white sm:text-5xl">Converse com a KODA</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
            Abra a conversa no WhatsApp para conhecer as opções da KODA. Quando os planos forem lançados, você poderá escolher e assinar pelo próprio menu.
          </p>
          <WhatsAppContactLink href={whatsappUrl} label="Abrir WhatsApp da KODA" variant="primary" className="mt-7" />
        </div>
      </section>
    </main>
  );
}
