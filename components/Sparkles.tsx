type Spot = {
  top: string;
  left: string;
  size: string;
  delay: string;
  spark?: boolean;
  plus?: boolean;
};

const SPOTS: Spot[] = [
  { top: "8%", left: "4%", size: "1rem", delay: "0s" },
  { top: "18%", left: "92%", size: "1.4rem", delay: "0.7s", spark: true },
  { top: "70%", left: "8%", size: "0.8rem", delay: "1.3s", plus: true },
  { top: "85%", left: "88%", size: "1rem", delay: "0.4s" },
  { top: "40%", left: "96%", size: "0.7rem", delay: "1.8s", plus: true },
  { top: "6%", left: "55%", size: "0.9rem", delay: "2.1s", spark: true },
];

/** estrelinhas ✦ e ✚ espalhadas, como no fundo da logo */
export default function Sparkles({ count = 6 }: { count?: number }) {
  return (
    <>
      {SPOTS.slice(0, count).map((s, i) => (
        <span
          key={i}
          aria-hidden
          className={`sparkle ${s.spark ? "sparkle-spark" : ""}`}
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: s.delay,
          }}
        >
          {s.plus ? "✚" : "✦"}
        </span>
      ))}
    </>
  );
}
