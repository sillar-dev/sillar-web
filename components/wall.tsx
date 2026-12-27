import data from "../content/stones.json";
import type { Copy } from "../content/copy";

type Stone = [name: string, lines: number];
const stones = data.stones as Stone[];
export const total = stones.reduce((n, [, lines]) => n + lines, 0);
export const crates = stones.length;
export const { commit, date } = data;

// Courses from the ground up: how many stones each one has and how much of the width it covers. The upper ones are
// shorter because the wall is not finished. Every stone keeps an area proportional to its lines of code.
const courses: [count: number, width: number][] = [[4, 1], [6, 1], [8, 1], [11, 1], [14, 0.86], [18, 0.66], [24, 0.46], [Infinity, 0.28]];

const tone = (name: string) => [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

function build() {
  let from = 0;
  return courses.map(([count, width]) => {
    const row = stones.slice(from, from + count).sort((a, b) => (tone(a[0]) % 97) - (tone(b[0]) % 97));
    from += count;
    return { row, width, share: row.reduce((n, [, lines]) => n + lines, 0) / total / width };
  });
}

export function Wall({ copy }: { copy: Copy }) {
  const number = new Intl.NumberFormat(copy.lang);
  return (
    <div className="wall" role="img" aria-label={copy.wallLabel(number.format(crates), number.format(total))}>
      {build().reverse().map(({ row, width, share }) => (
        <div className="course" key={row[0][0]} style={{ width: `${width * 100}%`, height: `calc(var(--wall) * ${share.toFixed(5)})` }}>
          {row.map(([name, lines]) => (
            <div className={`stone t${tone(name) % 5}`} key={name} style={{ flexGrow: lines }} title={`${name}: ${number.format(lines)} ${copy.lines}`}>
              <span className={name.length > 8 ? "long" : undefined}>{name}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
