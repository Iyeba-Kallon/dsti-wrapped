const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

type Props = {
  value: string;
  delay?: number;
  step?: number;
  className?: string;
  style?: React.CSSProperties;
};

export default function RollNumber({ value, delay = 0.2, step = 0.12, className = "", style }: Props) {
  let digitIndex = 0;

  return (
    <span
      className={`display inline-block whitespace-nowrap ${className}`}
      style={{ lineHeight: 1, ...style }}
      aria-label={value}
      role="img"
    >
      {value.split("").map((char, i) => {
        if (!/[0-9]/.test(char)) {
          return (
            <span key={i} className="symbol" aria-hidden="true">
              {char}
            </span>
          );
        }
        const d = Number(char);
        const wait = delay + digitIndex * step;
        digitIndex += 1;
        return (
          <span key={i} className="digit" aria-hidden="true">
            <span style={{ transform: `translateY(-${d * 10}%)`, animationDelay: `${wait}s` }}>
              {DIGITS.map((n) => (
                <span key={n} className="block">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
