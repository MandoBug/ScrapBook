import { motion } from "framer-motion";

// 🎂 REPLACE these lines with your real birthday letter.
// Empty strings ("") = blank lines between paragraphs.
const LETTER_LINES = [
  "Happy birthday, my love,",
  "",
  "I know I can't be there tonight to sit across from you at dinner, but I wanted to make sure a little piece of me crossed the ocean to be with you anyway.",
  "",
  "I really wish I could be there to hug you in person, but I hope you can feel it in the words I'm sending you: I love you so much, and I'm so grateful for every moment we share together, even from afar.",
  "",
  "The way you care so deeply about the people in your life and the world around you is one of the many things I adore about you. You have such a beautiful heart, it makes me smile knowing I have it all to myself (but also that you share it so generously with everyone lucky enough to know you).",
  "",
  "I hope this year brings you and us so much joy, growth, and unforgettable memories. I can't wait for all the adventures we'll have together, and soon to be graduates. Thank you for being the most wonderful, kind, brilliant, and beautiful person I know. You deserve all the happiness in the world, and I'll do everything I can to give it to you.",
  "",
  "Eat something incredible tonight. Take a picture. Smile big. I'll be thinking about you the whole time. I have been coding this for weeks and I am crying writing this because I love you so much and I wish I could be there to celebrate with you. But I hope this letter brings a little bit of me to you on your special day, and reminds you how deeply you're loved, today and always.",
  "",
  "Happy birthday, Jadyn. The world is so much better because you're in it. I miss you more than I can say, and I love you more than you know.",
];

export default function BirthdayDinnerLetter({
  onClose,
}: {
  onClose: () => void;
}) {
  const lineDelay = 0.7;

  return (
    <>
      {/* Dim starfield behind */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-40 bg-black"
      />

      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, rotateX: -6, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="
            relative w-full max-w-xl max-h-[85vh]
            overflow-hidden rounded-2xl
            shadow-[0_40px_100px_rgba(0,0,0,0.45)]
            origin-top
          "
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          {/* Candle flicker */}
          <div className="pointer-events-none absolute inset-0 animate-candleGlow rounded-2xl" />

          {/* Paper texture */}
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              backgroundColor: "#fdf8f2",
              backgroundImage: `
                radial-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
                radial-gradient(rgba(0,0,0,0.02) 1px, transparent 1px)
              `,
              backgroundSize: "4px 4px, 7px 7px",
              backgroundPosition: "0 0, 2px 2px",
            }}
          />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 text-zinc-400 hover:text-zinc-700 transition"
          >
            ✕
          </button>

          <div className="relative z-10 max-h-[85vh] overflow-y-auto px-8 py-9 sm:px-10 sm:py-11">
            {/* Birthday flourish */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 text-center text-[1.4rem] sm:text-[1.6rem] text-rose-400"
            >
              🎂 ✨ 🎂
            </motion.div>

            <div className="space-y-4 text-[1.05rem] sm:text-[1.1rem] leading-relaxed text-zinc-800">
              {LETTER_LINES.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * lineDelay,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                >
                  {line || "\u00A0"}
                </motion.p>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: LETTER_LINES.length * lineDelay + 1.2,
                duration: 1,
              }}
              className="mt-10 text-right text-[1.25rem] sm:text-[1.4rem] text-zinc-700"
            >
              All my love, from across the pond,
              <br />
              <span className="text-[1.45rem] sm:text-[1.65rem]">
                — Mando 🇬🇧💫
              </span>
            </motion.p>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes candleGlow {
          0% {
            box-shadow:
              inset 0 0 70px rgba(255,190,120,0.18),
              inset 0 0 140px rgba(255,210,150,0.12);
          }
          50% {
            box-shadow:
              inset 0 0 95px rgba(255,190,120,0.28),
              inset 0 0 180px rgba(255,220,160,0.18);
          }
          100% {
            box-shadow:
              inset 0 0 70px rgba(255,190,120,0.18),
              inset 0 0 140px rgba(255,210,150,0.12);
          }
        }
        .animate-candleGlow {
          animation: candleGlow 5.5s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}