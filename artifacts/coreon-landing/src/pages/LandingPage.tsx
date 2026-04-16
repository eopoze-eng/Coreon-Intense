import { useState } from "react";
import CountdownTimer from "@/components/CountdownTimer";
import VideoCarousel from "@/components/VideoCarousel";
import AutoVideoPlayer from "@/components/AutoVideoPlayer";
import LocalVideoPlayer from "@/components/LocalVideoPlayer";
import WhatsAppButton from "@/components/WhatsAppButton";

const LINK_1 = "https://entrega.logzz.com.br/pay/1---unidade-coreon";
const LINK_2 = "https://entrega.logzz.com.br/pay/2---unidades-coreon";
const LINK_3 = "https://entrega.logzz.com.br/pay/3-unidades-coreon-327";
const WHATSAPP_LINK = "https://api.whatsapp.com/send?phone=5562981394730&text=Ol%C3%A1%21%20Quero%20comprar%20o%20Coreon%20Intense%21";

function RedCTA({ label = "COMPRAR COM 50% DE DESCONTO", href }: { label?: string; href?: string }) {
  return (
    <a
      href={href || LINK_1}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between w-full text-white font-extrabold py-4 px-6 rounded-full transition-all"
      style={{
        background: "#8B1A1A",
        border: "3px solid #000",
        fontSize: 15,
        letterSpacing: "0.03em",
        boxShadow: "0 3px 0 #000, 0 4px 12px rgba(0,0,0,0.35)",
      }}
    >
      <span className="flex-1 text-center uppercase">{label}</span>
      <span className="ml-3 text-lg font-bold">→</span>
    </a>
  );
}

function DarkCTA({ label = "COMPRE HOJE COM DESCONTO DE 50%", href }: { label?: string; href?: string }) {
  return (
    <a
      href={href || LINK_1}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between w-full text-white font-extrabold py-4 px-6 rounded-full transition-all hover:opacity-90"
      style={{
        background: "#8B1A1A",
        border: "3px solid #000",
        fontSize: 15,
        letterSpacing: "0.03em",
        boxShadow: "0 3px 0 #000, 0 4px 12px rgba(0,0,0,0.35)",
      }}
    >
      <span className="flex-1 text-center uppercase">{label}</span>
      <span className="ml-3 text-lg">→</span>
    </a>
  );
}

function GreenCTA({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-full text-white font-extrabold text-sm py-3.5 px-4 rounded-xl shadow-md transition-all hover:opacity-90"
      style={{ background: "#16a34a" }}
    >
      {label}
    </a>
  );
}

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#f59e0b">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

function RedCheck({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-600 flex items-center justify-center mt-0.5">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
      <span className="text-gray-700 text-sm leading-relaxed">{text}</span>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-600">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-4 text-left text-white text-sm font-medium"
      >
        <span className="pr-3">{q}</span>
        <span className="flex-shrink-0 w-7 h-7 rounded-full border border-gray-500 flex items-center justify-center text-gray-300 text-lg">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && <p className="text-gray-300 text-sm pb-4 leading-relaxed">{a}</p>}
    </div>
  );
}

const faqItems = [
  { q: "O que é o Feromônio Magnético?", a: "Feromônio Magnético é nossa mistura exclusiva de feromônios, desenvolvida por especialistas com mais de 20 anos de pesquisa. Esse mix foi projetado para tornar qualquer homem um gatilho na líbido de qualquer mulher." },
  { q: "Qual é a ciência por trás dos feromônios em humanos?", a: "Feromônios são mensageiros químicos secretados por organismos para provocar comportamentos específicos. Nos humanos, são detectados pela cavidade nasal e potencializam a atração e receptividade do desejo sexual." },
  { q: "É seguro para uso diário?", a: "Absolutamente! Nossos corpos produzem feromônios naturalmente e nossas essências simplesmente amplificam essa produção. Coreon Intense foi feito com ingredientes de alta qualidade, sendo seguro para uso diário." },
  { q: "Existem efeitos colaterais no uso de colônias com infusão de feromônios?", a: "Não! Coreon Intense é formulado para ser seguro para todos os usuários." },
  { q: "E se eu não gostar? Possui alguma garantia?", a: "Estamos tão confiantes que nosso perfume ajudará a aumentar sua confiança e atração que damos 30 dias para testá-lo. Se não corresponder às suas expectativas, devolva e receba seu reembolso." },
  { q: "Como posso usá-los de forma eficaz?", a: "Aplique nos pontos de pulsação: pulsos, pescoço e atrás das orelhas. O calor dessas áreas amplifica a fragrância e os feromônios." },
  { q: "Quanto tempo dura na pele o cheiro do COREON?", a: "Uma aplicação nos pontos de pulso dura cerca de 6 a 12 horas, dependendo do tipo de pele, atividades e condições ambientais." },
  { q: "O que torna o COREON Intense™ diferente de outros perfumes de feromônio?", a: "COREON Intense se destaca pela elaboração por especialistas com mais de duas décadas de pesquisa em feromônios. É uma mistura especial para amplificar o fascínio ao sexo oposto." },
  { q: "Características do perfume INTENSE?", a: "Aromas de couro e âmbar como assinatura. Combina tangerina e hortelã com canela e rosas. Fecha com notas amadeiradas e patchouli. Pirâmide: Topo: Pomelo, Menta, Mandarina. Corpo: Rosa, Canela. Fundo: Couro, Madeira, Âmbar, Patchouli. Fixação: 6-12h." },
  { q: "Qual cheiro do Perfume Coreon Intense?", a: "Família Olfativa Amadeirada e Aromática. Notas de Topo: Toranja, Hortelã e Tangerina. Notas de Coração: Rosa, Canela e Especiarias. Notas de Fundo: Couro, Madeiras, Âmbar e Patchouli indiano. Intensidade: Alta. Ocasião: Sofisticada." },
];

function TruckIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#e91e8c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" rx="1"/>
      <path d="M16 8h4l3 3v5h-7V8z"/>
      <circle cx="5.5" cy="18.5" r="2.5"/>
      <circle cx="18.5" cy="18.5" r="2.5"/>
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#e91e8c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
      <line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>
  );
}

export default function LandingPage() {
  const carouselVideos = [
    { youtubeId: "L20pTNcgeys", muted: false, title: "Como funciona o feromônio" },
    { youtubeId: "dWsU_7iYNUg", muted: false, title: "Resultado real" },
    { youtubeId: "bkeyDbwm9vM", muted: false, title: "Depoimento" },
  ];

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter','Segoe UI',sans-serif" }}>

      {/* ── COUNTDOWN ── */}
      <CountdownTimer />

      {/* ── DELIVERY CARDS ── */}
      <div className="bg-gray-50 px-4 py-4">
        <div className="max-w-md mx-auto grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center py-5 px-2 gap-2">
            <TruckIcon />
            <span className="text-xs font-extrabold text-gray-900 tracking-wide leading-tight text-center">PAGUE NA</span>
            <span className="text-xs font-extrabold text-gray-900 tracking-wide leading-tight text-center -mt-1">ENTREGA!</span>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center py-5 px-2 gap-2">
            <BoxIcon />
            <span className="text-xs font-extrabold text-gray-900 tracking-wide leading-tight text-center">FRETE</span>
            <span className="text-xs font-extrabold text-gray-900 tracking-wide leading-tight text-center -mt-1">GRÁTIS!</span>
          </div>
        </div>
      </div>

      {/* ── HERO ── */}
      <section className="bg-white px-4 pt-5 pb-0 max-w-md mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <Stars />
          <span className="text-xs font-semibold text-gray-600">Mais de 147.000+ clientes satisfeitos</span>
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900 leading-snug mb-4">
          Acenda o <span className="text-red-600">FOGO</span> e desejo delas com duas borrifadas do único perfume que possui o feromônio{" "}
          <em className="not-italic">"Você fica irresistível"</em>
        </h1>
      </section>

      {/* ── PRODUCT IMAGE ── */}
      <div className="max-w-md mx-auto px-4 pb-0">
        <img src="/product-bottle.png" alt="Coreon Mil Intense" className="w-full rounded-2xl shadow-xl" />
      </div>

      {/* ── AROMA BADGE + BENEFITS + CTA ── */}
      <section className="bg-white px-4 pt-4 pb-6 max-w-md mx-auto">
        <div className="bg-red-600 text-white font-bold text-center py-2 px-4 rounded-lg mb-4 text-sm tracking-wide">
          - AROMA APROVADO POR MAIS DE 16 MIL MULHERES -
        </div>
        <div className="flex flex-col gap-3 mb-5">
          <RedCheck text="6 a 12h de fixação" />
          <RedCheck text="Feromônios para seduzir o sexo oposto" />
          <RedCheck text="Simples e fácil de usar" />
          <RedCheck text="Aumente seu poder de atração e sua confiança" />
        </div>
        <RedCTA label="COMPRAR COM 50% DE DESCONTO" href={LINK_1} />

        {/* Trust badges */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          {[
            { icon: "🛡️", text: "30 Dias de Satisfação Garantida" },
            { icon: "🚚", text: "Frete Grátis para Todo o Brasil" },
            { icon: "🔬", text: "Apoiado Cientificamente e Testado pela ANVISA" },
          ].map((b) => (
            <div key={b.text} className="bg-white border border-gray-100 rounded-xl shadow-sm flex flex-col items-center text-center p-2 gap-1">
              <span className="text-2xl">{b.icon}</span>
              <span className="text-[10px] font-semibold text-gray-600 leading-tight">{b.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── VISTO EM ── */}
      <section className="bg-white py-6 px-4 border-t border-b border-gray-100">
        <div className="max-w-md mx-auto">
          <p className="text-center text-gray-500 text-xs font-bold tracking-widest uppercase mb-4">VISTO EM:</p>
          <div className="grid grid-cols-2 gap-4 items-center justify-items-center">
            <img src="/logo-terra.png" alt="Terra" className="h-7 object-contain" />
            <img src="/logo-folha.png" alt="Folha de S.Paulo" className="h-7 object-contain" />
            <img src="/logo-metropoles.png" alt="Metrópoles" className="h-7 object-contain" />
            <img src="/logo-sbt.png" alt="SBT News" className="h-7 object-contain" />
          </div>
        </div>
      </section>

      {/* ── COMO FUNCIONAM ── */}
      <section className="bg-white py-8 px-4">
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-extrabold text-center text-gray-900 mb-6">COMO FUNCIONAM NOSSOS FEROMÔNIOS?</h2>
          <VideoCarousel videos={carouselVideos} />
        </div>
      </section>

      {/* ── SEDUÇÃO EM 3 ETAPAS ── */}
      <section className="bg-gray-50 py-6 px-4">
        <div className="max-w-md mx-auto">
          <h2 className="text-lg font-extrabold text-gray-900 mb-4">SEDUÇÃO EM 3 ETAPAS</h2>
          <div className="flex justify-center">
            <div className="w-full" style={{ maxWidth: 340 }}>
              <LocalVideoPlayer src="/video-sedução.mp4" className="w-full rounded-2xl shadow-lg" />
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-5">
            {[
              { num: "1", icon: "❤️", title: "Sentir o cheiro:", text: "Quando uma mulher sente o cheiro do COREON INTENSE, receptores especializados na cavidade nasal podem detectar as moléculas de feromônio presentes no perfume." },
              { num: "2", icon: "💡", title: "Sinal no cérebro:", text: "Essas moléculas de feromônio detectadas podem então disparar um sinal para o sistema límbico do cérebro, que é responsável pelas emoções e comportamentos." },
              { num: "3", icon: "❤️", title: "Efeito Sedução:", text: "O sistema límbico do cérebro pode então ativar instintos primitivos de sedução e excitação. Essa resposta pode levar ao aumento da libido e a um desejo maior por encontros íntimos." },
            ].map((s) => (
              <div key={s.num} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-red-200 bg-red-50 flex items-center justify-center text-lg">
                  {s.icon}
                </div>
                <div>
                  <p className="font-extrabold text-red-600 text-sm mb-1">{s.num}. {s.title}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DARK CTA ── */}
      <section className="bg-white px-4 py-6">
        <div className="max-w-md mx-auto">
          <DarkCTA label="COMPRE HOJE COM DESCONTO DE 50%" href={LINK_1} />
        </div>
      </section>

      {/* ── PUROPHEROMONIO ── */}
      <section className="bg-white py-6 px-4 border-t border-gray-100">
        <div className="max-w-md mx-auto">
          {[
            { icon: "📦", title: "PERFUME COM INFUSÃO DE PuroPheromonio™", sub: "O mais poderoso perfume que você vai ter!" },
            { icon: "💲", title: "MAIS ACESSÍVEL DO QUE AS GRANDES MARCAS", sub: "Evite gastar muito por um perfume que não te entrega NADA!" },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3 mb-5">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{ background: "#f0fdfa", border: "2px solid #0d9488" }}>
                {item.icon}
              </div>
              <div>
                <p className="font-extrabold text-gray-900 text-sm leading-snug">{item.title}</p>
                <p className="text-gray-500 text-sm mt-0.5">{item.sub}</p>
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-3 mt-2">
            {["Aprovado e testado pela ANVISA", "Livre de Parabenos", "Fórmula Patenteada"].map((item) => (
              <RedCheck key={item} text={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TUDO QUE PRECISA SABER ── */}
      <section className="bg-white py-6 px-4">
        <div className="max-w-md mx-auto">
          <h2 className="text-base font-extrabold text-gray-900 mb-5">Tudo que você precisa saber:</h2>
          <div className="flex flex-col gap-6">
            {[
              { title: "O que são feromônios?", text: "Feromônios humanos são substâncias químicas que enviam sinais olfativos subconscientes para o sexo oposto e podem evocar reações emocionais profundas e instintivas." },
              { title: "Como os feromônios funcionam?", text: "Os sinais são detectados por meio de um órgão 3 polegadas dentro do nariz chamado Órgão Vemeronasal (VNO). Quando o VNO detecta os feromônios, ele envia um sinal de resposta para a região límbica do cérebro, que controla nossas emoções e instintos profundamente arraigados, incluindo atração e desejo." },
              { title: "O que os feromônios fazem?", text: "Quando esses sentimentos emocionais profundos o sobrecarregam, seu cérebro libera uma substância química chamada fenetilamina, que por sua vez ativa a produção de dopamina. O resultado pode ser bem poderoso e pessoas que produzem maiores quantidades de feromônios humanos geralmente têm mais sucesso em atrair o sexo oposto." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  <svg width="32" height="32" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="50" r="48" stroke="#d1d5db" strokeWidth="4" fill="none"/>
                    <text x="50" y="58" textAnchor="middle" fontSize="28" fill="#9ca3af">⚗</text>
                  </svg>
                </div>
                <div>
                  <p className="font-extrabold text-gray-900 text-sm mb-1">{item.title}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RED CTA ── */}
      <section className="bg-white px-4 pb-6">
        <div className="max-w-md mx-auto">
          <RedCTA label="COMPRAR COM 50% DE DESCONTO" href={LINK_1} />
        </div>
      </section>

      {/* ── PRICING CARDS ── */}
      <section className="bg-gray-50 py-6 px-4 border-t border-gray-100">
        <div className="max-w-md mx-auto flex flex-col gap-4">

          {/* 1 Frasco */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <img src="/prod-1.png" alt="1 Frasco Coreon Mil Intense" className="w-full object-cover" style={{ height: 200 }} />
            <div className="p-4">
              <div className="flex items-start justify-between mb-1">
                <div>
                  <span className="text-gray-500 text-sm font-semibold block">1 FRASCO</span>
                  <span className="text-gray-400 text-xs">Frete: Grátis</span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-gray-900">R$ 147,00</span>
                  <p className="text-gray-400 text-xs">12x no cartão</p>
                </div>
              </div>
              <div className="mt-3">
                <GreenCTA label="QUERO APROVEITAR 1 UNIDADE" href={LINK_1} />
              </div>
            </div>
          </div>

          {/* 2 Frascos - MAIS VENDIDO */}
          <div className="bg-white rounded-2xl border-2 border-red-500 shadow-md overflow-hidden relative">
            <div className="absolute top-3 right-3 z-10 bg-red-600 text-white text-xs font-extrabold px-3 py-1 rounded-full tracking-wide shadow">
              MAIS VENDIDO
            </div>
            <img src="/prod-4.png" alt="2 Frascos Coreon Mil Intense" className="w-full object-cover" style={{ height: 200 }} />
            <div className="p-4">
              <div className="flex items-start justify-between mb-1">
                <div>
                  <span className="text-red-600 text-sm font-extrabold block">2 FRASCOS</span>
                  <span className="text-gray-400 text-xs">Frete: Grátis</span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-gray-900">R$ 237,00</span>
                  <p className="text-gray-400 text-xs">12x no cartão</p>
                </div>
              </div>
              <div className="mt-3">
                <GreenCTA label="QUERO APROVEITAR 2 UNIDADES" href={LINK_2} />
              </div>
            </div>
          </div>

          {/* 3 Frascos */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <img src="/prod-3.png" alt="3 Frascos Coreon Mil Intense" className="w-full object-cover" style={{ height: 200 }} />
            <div className="p-4">
              <div className="flex items-start justify-between mb-1">
                <div>
                  <span className="text-gray-500 text-sm font-semibold block">3 FRASCOS</span>
                  <span className="text-gray-400 text-xs">Frete: Grátis</span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-gray-900">R$ 327,00</span>
                  <p className="text-gray-400 text-xs">12x no cartão</p>
                </div>
              </div>
              <div className="mt-3">
                <GreenCTA label="QUERO APROVEITAR 3 UNIDADES" href={LINK_3} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── A MELHOR ESCOLHA ── */}
      <section className="bg-white py-8 px-4">
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-extrabold text-center text-gray-900 mb-1 leading-tight">
            A MELHOR ESCOLHA PARA SUA NOVA VIDA COMO HOMEM
          </h2>
          <p className="text-center text-gray-500 text-sm mb-5">
            Veja porque mais de 5 mil clientes confiam no Coreon Intense
          </p>
          <div className="flex justify-center mb-5">
            <div className="w-full" style={{ maxWidth: 340 }}>
              <AutoVideoPlayer youtubeId="Hs09wuPBLa8" muted={false} title="A melhor escolha" />
            </div>
          </div>

          {/* Testimonial */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
            <Stars />
            <p className="font-extrabold text-gray-900 text-base mt-3 mb-1">"Nossa, que delícia"</p>
            <p className="text-gray-600 text-sm italic leading-relaxed mb-3">
              "Se eu estivesse em um barzinho e alguém chegasse em mim com esse perfume, eu levaria ele pra casa"
            </p>
            <p className="text-gray-400 text-xs font-semibold">Marcela L. | 26 anos</p>
          </div>
        </div>
      </section>

      {/* ── BENEFÍCIOS ── */}
      <section className="bg-white py-6 px-4">
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-extrabold text-center text-gray-900 mb-6 uppercase">
            Veja os benefícios do Coreon Intense:
          </h2>
          <div className="flex flex-col gap-4">
            <RedCheck text="3 borrifadas do Coreon Intense é mais do que suficiente para você se tornar marcante, sensual e deixar qualquer mulher rastejando aos seus pés;" />
            <RedCheck text="Ideal para quem deseja reacender o fogo de qualquer relação sem precisar dizer uma palavra" />
            <RedCheck text="Potencializa o estímulo sexual feminino de forma incontrolável (Lei Nº11.106/05: Não aconselhamos o uso na intenção de seduzir mulheres comprometidas);" />
            <RedCheck text="Possui um fixador 2x mais potente do que os perfumes tradicionais, fixando o efeito na pele em até 12 horas após a borrifada" />
            <RedCheck text="Ideal para aumentar a líbido nas situações em que sua companheira está com baixa vontade por qualquer motivo" />
            <RedCheck text="Você se torna o centro das atenções femininas e garante um gatilho de desejo para qualquer mulher que sentir o seu cheiro" />
          </div>
        </div>
      </section>

      {/* ── PRODUCT + DISCOUNT ── */}
      <section className="bg-white py-4 px-4">
        <div className="max-w-md mx-auto">
          <img src="/product-bottle.png" alt="Coreon Mil Intense" className="w-full rounded-2xl shadow-xl mb-5" />
          <p className="text-center font-extrabold text-lg text-gray-900 mb-1">
            GANHE <span className="text-red-600">50% DE DESCONTO</span>
          </p>
          <p className="text-center font-extrabold text-gray-800 text-base mb-2">POR TEMPO LIMITADO!</p>
          <p className="text-center text-gray-500 text-sm mb-5">
            Esta oferta por tempo limitado está com alta demanda e o estoque continua esgotando.
          </p>
          <RedCTA label="COMPRAR COM 50% DE DESCONTO" href={LINK_1} />
          <p className="text-center text-gray-400 text-xs mt-3 font-semibold tracking-wide">OFERTA TERMINANDO EM BREVE</p>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="bg-white py-8 px-4 border-t border-gray-100">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-extrabold text-gray-900">Avaliações</h2>
            <span className="text-xs text-gray-400 font-semibold">+20.231 avaliações</span>
          </div>
          <div className="flex items-center gap-1 mb-6">
            {[1,2,3,4,5].map(i => (
              <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#f59e0b">
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
              </svg>
            ))}
            <span className="text-sm font-bold text-gray-700 ml-1">5.0</span>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { avatar: "/avatar-jose.png", name: "José Cláudio", age: "63 anos", quote: "\"Minha esposa perguntou o que eu tinha passado e a noite foi intensa\"" },
              { avatar: "/avatar-edimilson.png", name: "Edimilson C.", age: "46 anos", quote: "\"Usei esse perfume ontem e duas mulheres me pararam na rua\"" },
              { avatar: "/avatar-juliana.png", name: "Juliana R.", age: "26 anos", quote: "\"Funciona como mágica. É impossível não notar a presença dele na sala!\"" },
              { avatar: null, name: "Ricardo M.", age: "38 anos", quote: "\"Comprei com ceticismo, mas depois de usar pela primeira vez minha namorada ficou grudada em mim a noite toda. Vale cada centavo!\"" },
              { avatar: null, name: "Fernanda S.", age: "31 anos", quote: "\"Comprei de presente pro meu marido e o resultado foi surpreendente. Ele cheira muito bem e algo mudou na forma como as pessoas se aproximam dele.\"" },
            ].map((r) => (
              <div key={r.name} className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  {r.avatar ? (
                    <img src={r.avatar} alt={r.name} className="w-11 h-11 rounded-full object-cover flex-shrink-0" />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="#9ca3af">
                        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                      </svg>
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{r.name}</p>
                    <p className="text-gray-400 text-xs">{r.age}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5">
                    {[1,2,3,4,5].map(i => (
                      <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#f59e0b">
                        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 text-sm italic leading-relaxed">{r.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ DARK ── */}
      <section className="py-8 px-4" style={{ background: "#0f172a" }}>
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-extrabold text-center text-white mb-6">DÚVIDAS FREQUENTES</h2>
          <div>
            {faqItems.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-6 px-4 text-center" style={{ background: "#0f172a" }}>
        <p className="text-gray-400 text-xs mb-1 font-semibold">© 2026 Coreon Intense — Todos os direitos reservados.</p>
        <p className="text-gray-500 text-xs">Desde 2014 no Mercado, sempre inovando e trazendo o melhor para os nossos clientes.</p>
      </footer>

      {/* ── WHATSAPP ── */}
      <WhatsAppButton />
    </div>
  );
}
