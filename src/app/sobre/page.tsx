import WordReveal from "@/components/WordReveal";
import Reveal from "@/components/Reveal";
import YouTubePlayer from "@/components/YouTubePlayer";

export const metadata = { title: "Mais sobre mim | Kauê Victor" };

const interests = ["Esportes", "Livros", "Games", "Música"];

export default function Sobre() {
  return (
    <main className="min-h-screen bg-[#07070b] text-white">
      <section className="px-6 pb-10 pt-40 md:px-14">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <p className="font-mono text-sm uppercase tracking-widest text-neutral-500">Mais sobre mim</p>
            <h1 className="mt-3 text-6xl font-black tracking-tight md:text-9xl">
              Além do <span className="font-script font-normal italic text-violet">código</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <WordReveal
        text="Acredito que ser desenvolvedor vai muito além de escrever código. Sou uma pessoa curiosa, comunicativa e que gosta de aprender, explorar novas ideias e conhecer diferentes perspectivas. Valorizo boas conversas, trabalho em equipe e experiências que me tiram da zona de conforto. Gosto de descobrir coisas novas, seja através de uma boa leitura, de novos desafios ou de momentos de lazer. Acredito que tudo o que vivemos contribui para quem somos e para a forma como enxergamos o mundo."
      />

      <section className="px-6 py-20 md:px-14">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
          {interests.map((t, i) => (
            <Reveal key={t} from={i % 2 ? "right" : "left"} delay={i * 0.05}>
              <div className="rounded-2xl border border-white/10 bg-[#14141c] p-8 text-xl font-semibold">{t}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 pb-32 md:px-14">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-4xl font-black tracking-tight md:text-6xl">
              Minha <span className="font-script font-normal italic text-violet">música</span> favorita
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            {/* Música: troque o videoId (o código depois de "v=" no link do YouTube) e o title */}
            <div
              className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/20 bg-black"
              style={{ boxShadow: "10px 10px 0 #6d28d9" }}
            >
              <YouTubePlayer
                videoId="aGCdLKXNF3w"
                title="Tears for Fears - Everybody Wants to Rule the World"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
