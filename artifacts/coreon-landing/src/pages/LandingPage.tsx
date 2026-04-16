import { useState } from "react";
import CountdownTimer from "@/components/CountdownTimer";
import VideoCarousel from "@/components/VideoCarousel";
import AutoVideoPlayer from "@/components/AutoVideoPlayer";
import LocalVideoPlayer from "@/components/LocalVideoPlayer";
import WhatsAppButton from "@/components/WhatsAppButton";

function CTAButton({ label = "COMPRAR COM 50% DE DESCONTO", id }: { label?: string; id?: string }) {
  return (
    <a
      href="https://pay.hotmart.com/seu-link"
      id={id}
      target="_blank"
      rel="noopener noreferrer"
      className="cta-pulse flex items-center justify-between w-full max-w-sm mx-auto text-white font-extrabold text-base py-4 px-6 text-center transition-all shadow-2xl"
      style={{
        background: "#9b0000",
        borderRadius: 999,
        border: "3px solid #6b0000",
        letterSpacing: "0.02em",
      }}
    >
      <span className="flex-1 text-center">{label}</span>
      <span className="ml-2 text-lg">→</span>
    </a>
  );
}

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="#f59e0b">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

function CheckItem({ text, red }: { text: string; red?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      {red ? (
        <span className="flex-shrink-0 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center mt-0.5">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      ) : (
        <span className="text-red-600 font-bold text-lg mt-0.5 flex-shrink-0">✓</span>
      )}
      <span className="text-gray-800 font-medium text-base">{text}</span>
    </div>
  );
}

function TrustBadge({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <span className="text-3xl">{icon}</span>
      <span className="text-xs font-semibold text-gray-700 leading-tight max-w-[80px]">{text}</span>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-extrabold text-center text-gray-900 mb-6 leading-tight">
      {children}
    </h2>
  );
}

const faqData = [
  {
    q: "O que é o Feromônio Magnético?",
    a: "Feromônio Magnético é nossa mistura exclusiva de feromônios, desenvolvida por especialistas com mais de 20 anos de pesquisa em ciência de feromônios. Esse mix foi projetado para tornar qualquer homem um gatilho na líbido de qualquer mulher.",
  },
  {
    q: "Qual é a ciência por trás dos feromônios em humanos?",
    a: "Feromônios são mensageiros químicos secretados por organismos para provocar comportamentos específicos em membros da mesma espécie. Nos humanos, esses produtos químicos são detectados pela cavidade nasal. Ao incorporar feromônios em nossa essência, estamos potencializando a atração e a receptividade do desejo sexual.",
  },
  {
    q: "É seguro para uso diário?",
    a: "Absolutamente! Nossos corpos produzem feromônios naturalmente e nossas essências simplesmente amplificam sua produção natural. Coreon Intense foi feito com ingredientes de alta qualidade, portanto, é seguro para uso diário.",
  },
  {
    q: "Existem efeitos colaterais no uso de colônias com infusão de feromônios?",
    a: "Não! Coreon Intense é formulado para ser seguro para todos os usuários.",
  },
  {
    q: "E se eu não gostar? Possui alguma garantia?",
    a: "Estamos tão confiantes que nossa perfume ajudará a aumentar sua confiança e atração que estamos lhe dando 30 dias para testá-lo. Se não corresponder às suas expectativas, envie-o de volta para receber seu reembolso. É assim que trabalhamos!",
  },
  {
    q: "Como posso usá-los de forma eficaz?",
    a: "Para obter os melhores resultados, aplique nossa colônia nos pontos de pulsação, como pulsos, pescoço e atrás das orelhas. O calor dessas áreas ajuda a amplificar a fragrância e os feromônios, permitindo que você exale um fascínio irresistível.",
  },
  {
    q: "Quanto tempo dura na pele o cheiro do COREON?",
    a: "Uma aplicação nos pontos de pulso dura cerca de 6 a 12 horas, dependendo de fatores como tipo de pele, atividades e condições ambientais.",
  },
  {
    q: "O que torna o COREON Intense diferente de outros perfumes de feromônio?",
    a: "COREON Intense se destaca devido à sua meticulosa elaboração por especialistas com mais de duas décadas de pesquisa em feromônios. É uma mistura especial projetada para amplificar o fascínio e cheirar irresistivelmente ao sexo oposto.",
  },
  {
    q: "Características do perfume INTENSE?",
    a: "O perfume apresenta os aromas genuínos do couro e âmbar, refrescante e picante. Combina toques de tangerina e hortelã com canela e rosas. O aroma quente e sedutor fecha com notas amadeiradas e patchouli. Pirâmide: Topo: Pomelo, Menta e Mandarina. Corpo: Rosa, Canela e Condimentos. Fundo: Couro, Madeira Branca, Âmbar e Patchouli. Fixação: Longa (6-12h).",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button
        className="w-full flex items-center justify-between py-4 text-left font-semibold text-gray-900 text-sm"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="pr-2">{q}</span>
        <span className="flex-shrink-0 ml-2 text-red-600 text-lg font-bold">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <p className="text-gray-600 text-sm pb-4 leading-relaxed">{a}</p>
      )}
    </div>
  );
}

export default function LandingPage() {
  const carouselVideos = [
    { youtubeId: "L20pTNcgeys", muted: false, title: "Como funciona o feromônio" },
    { youtubeId: "dWsU_7iYNUg", muted: true, title: "Resultado real" },
    { youtubeId: "bkeyDbwm9vM", muted: true, title: "Depoimento" },
  ];

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* COUNTDOWN BAR */}
      <CountdownTimer />

      {/* TOP TRUST BADGES */}
      <div className="flex justify-center gap-8 py-3 bg-white border-b border-gray-100">
        <div className="flex items-center gap-1.5">
          <span className="text-lg">🚚</span>
          <span className="text-xs font-bold text-gray-700">PAGUE NA ENTREGA</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-lg">🎁</span>
          <span className="text-xs font-bold text-gray-700">FRETE GRÁTIS</span>
        </div>
      </div>

      {/* ── HERO ── */}
      <section className="bg-white px-4 pt-6 pb-6 max-w-lg mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <StarRating />
          <span className="text-sm font-semibold text-gray-600">Mais de 147.000+ clientes satisfeitos</span>
        </div>

        <h1 className="text-2xl font-extrabold text-gray-900 leading-tight mb-2">
          Acenda o FOGO e desejo delas com duas borrifadas do único perfume que possui o feromônio{" "}
          <span className="text-red-600">"Você fica irresistível"</span>
        </h1>

        <p className="text-lg font-bold text-gray-700 mb-3">Coreon Mil Intense Pheromones</p>

        <div className="bg-red-600 text-white font-bold text-center py-2 px-4 rounded mb-4 text-sm tracking-wide">
          - AROMA APROVADO POR MAIS DE 16 MIL MULHERES -
        </div>

        <div className="flex flex-col gap-2.5 mb-6">
          <CheckItem text="6 a 12h de fixação" />
          <CheckItem text="Feromônios para seduzir o sexo oposto" />
          <CheckItem text="Simples e fácil de usar" />
          <CheckItem text="Aumente seu poder de atração e sua confiança" />
        </div>

        <CTAButton id="hero-cta" />

        <div className="flex justify-center gap-8 mt-5">
          <TrustBadge icon="🛡️" text="30 Dias de Garantia" />
          <TrustBadge icon="🚚" text="Frete Grátis Brasil" />
          <TrustBadge icon="🔬" text="Apoiado pela ANVISA" />
        </div>
      </section>

      {/* PRODUCT IMAGE */}
      <section className="bg-gray-50 py-4 px-4">
        <div className="max-w-lg mx-auto">
          <img
            src="/product-bottle.png"
            alt="Coreon Mil Intense Pheromones"
            className="w-full max-w-xs mx-auto block rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* VISTO EM */}
      <section className="bg-white py-6 px-4 border-t border-b border-gray-100">
        <div className="max-w-lg mx-auto">
          <p className="text-center text-gray-500 font-semibold text-sm tracking-widest uppercase mb-4">VISTO EM</p>
          <div className="grid grid-cols-2 gap-4 items-center justify-items-center">
            <img src="/logo-terra.png" alt="Terra" className="h-8 object-contain" />
            <img src="/logo-folha.png" alt="Folha de S.Paulo" className="h-8 object-contain" />
            <img src="/logo-metropoles.png" alt="Metrópoles" className="h-8 object-contain" />
            <img src="/logo-sbt.png" alt="SBT News" className="h-8 object-contain" />
          </div>
        </div>
      </section>

      {/* VIDEO CAROUSEL */}
      <section className="bg-white py-8 px-4">
        <div className="max-w-lg mx-auto">
          <SectionTitle>COMO FUNCIONAM NOSSOS FEROMÔNIOS?</SectionTitle>
          <VideoCarousel videos={carouselVideos} />
        </div>
      </section>

      {/* SEDUÇÃO EM 3 ETAPAS VIDEO */}
      <section className="bg-gray-50 py-8 px-4">
        <div className="max-w-lg mx-auto">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-4">SEDUÇÃO EM 3 ETAPAS</h2>
          <div className="flex justify-center">
            <div style={{ width: "min(300px, 82vw)" }}>
              <AutoVideoPlayer youtubeId="dWsU_7iYNUg" muted={false} title="Sedução em 3 etapas" />
            </div>
          </div>
        </div>
      </section>

      {/* LOCAL VIDEO */}
      <section className="bg-white py-8 px-4">
        <div className="max-w-lg mx-auto flex justify-center">
          <div style={{ width: "min(300px, 82vw)" }}>
            <LocalVideoPlayer src="/video-sedução.mp4" className="w-full rounded-xl shadow-lg" />
          </div>
        </div>
      </section>

      {/* 3 ETAPAS CIÊNCIA */}
      <section className="bg-white py-6 px-6">
        <div className="max-w-lg mx-auto space-y-6">
          <div className="flex items-start gap-4">
            <div className="text-4xl flex-shrink-0">👃</div>
            <div>
              <h3 className="text-xl font-extrabold text-red-600 mb-1">1. Sentir o cheiro:</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Quando uma mulher sente o cheiro do <strong>COREON INTENSE</strong>, receptores especializados na cavidade nasal detectam as moléculas de feromônio presentes no perfume.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="text-4xl flex-shrink-0">🧠</div>
            <div>
              <h3 className="text-xl font-extrabold text-red-600 mb-1">2. Sinal no cérebro:</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Essas moléculas disparam um sinal para o sistema límbico do cérebro, responsável pelas emoções e comportamentos.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="text-4xl flex-shrink-0">❤️</div>
            <div>
              <h3 className="text-xl font-extrabold text-red-600 mb-1">3. Efeito Sedução:</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                O sistema límbico ativa instintos primitivos de sedução e excitação, levando ao aumento da libido e desejo por encontros íntimos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA após 3 etapas */}
      <section className="bg-white py-6 px-4">
        <div className="max-w-lg mx-auto">
          <CTAButton label="COMPRE HOJE COM DESCONTO DE 50%" />
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-1"><span>🛡️</span><span className="text-xs font-bold text-gray-600">30 Dias de Garantia</span></div>
            <div className="flex items-center gap-1"><span>🚚</span><span className="text-xs font-bold text-gray-600">Pague na Entrega</span></div>
          </div>
        </div>
      </section>

      {/* PUROPHEROMÔNIO SECTION */}
      <section className="bg-gray-50 py-8 px-4 border-t border-gray-100">
        <div className="max-w-lg mx-auto">
          <h2 className="text-xl font-extrabold text-center text-gray-900 mb-1">
            PERFUME COM INFUSÃO DE <span className="text-red-600">PuroPheromonio™</span>
          </h2>
          <p className="text-center font-bold text-gray-800 text-base mb-1">O mais poderoso perfume que você vai ter!</p>
          <p className="text-center text-red-600 font-semibold text-sm mb-4">MAIS ACESSÍVEL DO QUE AS GRANDES MARCAS</p>
          <p className="text-center text-gray-700 text-sm mb-5">
            Evite gastar muito por um perfume que não te entrega <strong>NADA!</strong>
          </p>
          <div className="bg-white rounded-2xl shadow p-5 flex flex-col gap-3">
            {[
              "Aprovado e testado pela ANVISA",
              "Livre de Parabenos",
              "Fórmula Patenteada",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <span className="font-semibold text-gray-800 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TUDO QUE VOCÊ PRECISA SABER */}
      <section className="bg-white py-8 px-4">
        <div className="max-w-lg mx-auto">
          <h2 className="text-xl font-extrabold text-gray-900 mb-6">Tudo que você precisa saber:</h2>
          <div className="flex flex-col gap-6">
            {[
              {
                icon: "🧬",
                title: "O que são feromônios?",
                text: "Feromônios humanos são substâncias químicas que enviam sinais olfativos subconscientes para o sexo oposto e podem evocar reações emocionais profundas e instintivas.",
              },
              {
                icon: "🔬",
                title: "Como os feromônios funcionam?",
                text: "Os sinais são detectados por meio de um órgão 3 polegadas dentro do nariz chamado Órgão Vemeronasal (VNO). Quando o VNO detecta os feromônios, ele envia um sinal de resposta para a região límbica do cérebro, que controla nossas emoções e instintos profundamente arraigados, incluindo atração e desejo.",
              },
              {
                icon: "💡",
                title: "O que os feromônios fazem?",
                text: "Quando esses sentimentos emocionais profundos sobrecarregam, seu cérebro libera fenetilamina, que ativa a produção de dopamina. O resultado pode ser bem poderoso — pessoas que produzem maiores quantidades de feromônios geralmente têm mais sucesso em atrair o sexo oposto.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="font-extrabold text-gray-900 text-base mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 py-6 px-4">
        <div className="max-w-lg mx-auto">
          <CTAButton label="COMPRAR COM 50% DE DESCONTO" />
        </div>
      </section>

      {/* A MELHOR ESCOLHA */}
      <section className="bg-white py-8 px-4 border-t border-gray-100">
        <div className="max-w-lg mx-auto">
          <SectionTitle>
            A MELHOR ESCOLHA PARA SUA NOVA VIDA COMO HOMEM
          </SectionTitle>
          <p className="text-center text-gray-600 text-sm mb-6">
            Veja porque mais de 5 mil clientes confiam no Coreon Intense
          </p>
          <div className="flex justify-center mb-6">
            <div style={{ width: "min(300px, 82vw)" }}>
              <AutoVideoPlayer youtubeId="Hs09wuPBLa8" muted={false} title="A melhor escolha" />
            </div>
          </div>

          {/* Woman testimonial */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 mt-4">
            <StarRating />
            <div className="mt-3 space-y-2">
              <p className="text-gray-900 font-bold text-base">"Nossa, que delícia"</p>
              <p className="text-gray-700 text-sm italic leading-relaxed">
                "Se eu estivesse em um barzinho e alguém chegasse em mim com esse perfume, eu levaria ele pra casa"
              </p>
            </div>
            <p className="text-gray-500 text-xs mt-3 font-semibold">Marcela L. | 26 anos</p>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="bg-gray-50 py-8 px-4">
        <div className="max-w-lg mx-auto">
          <h2 className="text-xl font-extrabold text-center text-gray-900 mb-6 uppercase leading-tight">
            Veja os benefícios do Coreon Intense:
          </h2>
          <div className="flex flex-col gap-4">
            <CheckItem red text="3 borrifadas do Coreon Intense é mais do que suficiente para você se tornar marcante, sensual e deixar qualquer mulher rastejando aos seus pés;" />
            <CheckItem red text="Ideal para quem deseja reacender o fogo de qualquer relação sem precisar dizer uma palavra" />
            <CheckItem red text="Potencializa o estímulo sexual feminino de forma incontrolável (Lei Nº11.106/05: Não aconselhamos o uso na intenção de seduzir mulheres comprometidas);" />
            <CheckItem red text="Possui um fixador 2x mais potente do que os perfumes tradicionais, fixando o efeito na pele em até 12 horas após a borrifada" />
            <CheckItem red text="Ideal para aumentar a líbido nas situações em que sua companheira está com baixa vontade por qualquer motivo" />
            <CheckItem red text="Você se torna o centro das atenções femininas e garante um gatilho de desejo para qualquer mulher que sentir o seu cheiro" />
          </div>
        </div>
      </section>

      {/* PRODUCT IMAGE 2 + BIG CTA */}
      <section id="comprar" className="bg-white py-8 px-4">
        <div className="max-w-lg mx-auto text-center">
          <img
            src="/product-bottle.png"
            alt="Coreon Mil Intense"
            className="w-full max-w-xs mx-auto block rounded-2xl shadow-lg mb-6"
          />

          <div className="bg-red-50 border border-red-100 rounded-2xl p-6">
            <p className="text-red-600 font-extrabold text-2xl mb-1">GANHE 50% DE DESCONTO</p>
            <p className="text-gray-800 font-bold text-lg mb-2">POR TEMPO LIMITADO!</p>
            <p className="text-gray-600 text-sm mb-5">
              Esta oferta por tempo limitado está com alta demanda e o estoque continua esgotando.
            </p>
            <CTAButton label="COMPRAR COM 50% DE DESCONTO" />
            <p className="mt-3 text-xs font-bold text-red-500 tracking-wide">⏳ OFERTA TERMINANDO EM BREVE</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-8 px-4 border-t border-gray-100">
        <div className="max-w-lg mx-auto">
          <SectionTitle>DÚVIDAS FREQUENTES</SectionTitle>
          <div>
            {faqData.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white py-8 px-4">
        <div className="max-w-lg mx-auto">
          <CTAButton label="COMPRAR COM 50% DE DESCONTO" />
          <div className="flex justify-center gap-6 mt-4">
            <TrustBadge icon="🛡️" text="30 Dias de Garantia" />
            <TrustBadge icon="🚚" text="Frete Grátis Brasil" />
            <TrustBadge icon="🔬" text="ANVISA" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 text-xs text-center py-6 px-4">
        <p className="font-semibold text-gray-300 mb-1">© 2026 Coreon Intense™ — Todos os direitos reservados.</p>
        <p className="mb-1">CNPJ: em processo de registro | contato@coreonintense.com.br</p>
        <p>Resultados podem variar de pessoa para pessoa. Produto para uso adulto.</p>
        <p className="mt-1">Este site não é afiliado ao Facebook, Instagram ou Google.</p>
      </footer>

      {/* WHATSAPP FLOATING BUTTON */}
      <WhatsAppButton />
    </div>
  );
}
