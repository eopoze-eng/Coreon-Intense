import { useEffect, useRef, useState } from "react";
import CountdownTimer from "@/components/CountdownTimer";
import VideoCarousel from "@/components/VideoCarousel";
import AutoVideoPlayer from "@/components/AutoVideoPlayer";

function CTAButton({ label = "COMPRAR COM 50% DE DESCONTO" }: { label?: string }) {
  return (
    <a
      href="#comprar"
      className="cta-pulse block w-full max-w-sm mx-auto bg-red-600 hover:bg-red-700 text-white font-extrabold text-lg py-5 px-6 rounded-full text-center transition-all shadow-2xl"
    >
      {label} →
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

function CheckItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-red-600 font-bold text-lg mt-0.5">✓</span>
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
      <div className="flex justify-center gap-6 py-3 bg-white border-b border-gray-100">
        <div className="flex items-center gap-1.5">
          <span className="text-lg">🚚</span>
          <span className="text-xs font-bold text-gray-700">PAGUE NA ENTREGA</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-lg">🎁</span>
          <span className="text-xs font-bold text-gray-700">FRETE GRÁTIS</span>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="bg-white px-4 pt-6 pb-4 max-w-lg mx-auto">

        {/* Stars + Social proof */}
        <div className="flex items-center gap-2 mb-3">
          <StarRating />
          <span className="text-sm font-semibold text-gray-600">Mais de 147.000+ clientes satisfeitos</span>
        </div>

        {/* Headline */}
        <h1 className="text-2xl font-extrabold text-gray-900 leading-tight mb-2">
          Acenda o FOGO e desejo delas com duas borrifadas do único perfume que possui o feromônio{" "}
          <span className="text-red-600">"Você fica irresistível"</span>
        </h1>

        <p className="text-lg font-bold text-gray-700 mb-3">
          Coreon Mil Intense Pheromones
        </p>

        {/* Aroma badge */}
        <div className="bg-red-600 text-white font-bold text-center py-2 px-4 rounded mb-4 text-sm tracking-wide">
          - AROMA APROVADO POR MAIS DE 16 MIL MULHERES -
        </div>

        {/* Benefits */}
        <div className="flex flex-col gap-2 mb-5">
          <CheckItem text="6 a 12h de fixação" />
          <CheckItem text="Feromônios para seduzir o sexo oposto" />
          <CheckItem text="Simples e fácil de usar" />
          <CheckItem text="Aumente seu poder de atração e sua confiança" />
        </div>

        {/* CTA */}
        <CTAButton />

        {/* Trust row */}
        <div className="flex justify-center gap-6 mt-4">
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
            alt="Coreon Mil Intense Pheromones - Perfume"
            className="w-full max-w-sm mx-auto block rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* VISTO EM */}
      <section className="bg-white py-6 px-4 border-t border-b border-gray-100">
        <div className="max-w-lg mx-auto">
          <p className="text-center text-gray-500 font-semibold text-sm tracking-widest uppercase mb-4">
            VISTO EM
          </p>
          <div className="grid grid-cols-2 gap-4 items-center justify-items-center">
            <img src="/logo-terra.png" alt="Terra" className="h-8 object-contain" />
            <img src="/logo-folha.png" alt="Folha de S.Paulo" className="h-8 object-contain" />
            <img src="/logo-metropoles.png" alt="Metrópoles" className="h-8 object-contain" />
            <img src="/logo-sbt.png" alt="SBT News" className="h-8 object-contain" />
          </div>
        </div>
      </section>

      {/* VIDEO CAROUSEL SECTION */}
      <section className="bg-white py-8 px-4">
        <div className="max-w-lg mx-auto">
          <h2 className="text-2xl font-extrabold text-center text-gray-900 mb-6">
            COMO FUNCIONAM NOSSOS FEROMÔNIOS?
          </h2>
          <VideoCarousel videos={carouselVideos} />
        </div>
      </section>

      {/* SEDUÇÃO EM 3 ETAPAS VIDEO */}
      <section className="bg-gray-50 py-8 px-4">
        <div className="max-w-lg mx-auto">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-4">
            SEDUÇÃO EM 3 ETAPAS
          </h2>
          <div className="flex justify-center">
            <div style={{ width: "min(320px, 85vw)" }}>
              <AutoVideoPlayer
                youtubeId="dWsU_7iYNUg"
                muted={false}
                title="Sedução em 3 etapas"
              />
            </div>
          </div>
        </div>
      </section>

      {/* LAST VIDEO - uploaded mp4 */}
      <section className="bg-white py-8 px-4">
        <div className="max-w-lg mx-auto">
          <div className="flex justify-center mb-4">
            <div style={{ width: "min(320px, 85vw)" }}>
              <video
                src="/video-sedução.mp4"
                controls
                playsInline
                className="w-full rounded-xl shadow-lg"
                style={{ aspectRatio: "9/16", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA - 3 STEPS SCIENCE */}
      <section className="bg-white py-8 px-6">
        <div className="max-w-lg mx-auto space-y-6">

          <div className="flex items-start gap-4">
            <div className="text-4xl flex-shrink-0">👃</div>
            <div>
              <h3 className="text-xl font-extrabold text-red-600 mb-1">1. Sentir o cheiro:</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Quando uma mulher sente o cheiro do <strong>COREON INTENSE</strong>, receptores especializados na cavidade nasal podem detectar as moléculas de feromônio presentes no perfume.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="text-4xl flex-shrink-0">🧠</div>
            <div>
              <h3 className="text-xl font-extrabold text-red-600 mb-1">2. Sinal no cérebro:</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Essas moléculas de feromônio detectadas podem então disparar um sinal para o sistema límbico do cérebro, que é responsável pelas emoções e comportamentos.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="text-4xl flex-shrink-0">❤️</div>
            <div>
              <h3 className="text-xl font-extrabold text-red-600 mb-1">3. Efeito Sedução:</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                O sistema límbico do cérebro pode então ativar instintos primitivos de sedução e excitação. Essa resposta pode levar ao aumento da libido e a um desejo maior por encontros íntimos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="comprar" className="bg-gray-50 py-8 px-4">
        <div className="max-w-lg mx-auto text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
            Garanta o seu agora com desconto!
          </h2>
          <CTAButton label="COMPRE HOJE COM DESCONTO DE 50%" />
          <div className="flex justify-center gap-8 mt-5">
            <div className="flex items-center gap-1.5">
              <span className="text-xl">🛡️</span>
              <span className="text-xs font-bold text-gray-600">30 Dias de Garantia</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl">🚚</span>
              <span className="text-xs font-bold text-gray-600">Pague na Entrega</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 text-xs text-center py-4 px-4">
        <p>© 2024 Coreon Mil Intense. Todos os direitos reservados.</p>
        <p className="mt-1">Resultados podem variar. Produto para uso adulto.</p>
      </footer>
    </div>
  );
}
