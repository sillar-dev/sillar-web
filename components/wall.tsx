import data from "../content/stones.json";
import { parts } from "../content/parts";
import { Fold } from "./fold";
import { Lift } from "./lift";
import { REPO, type Copy } from "../content/copy";

const lines = new Map(data.stones as [string, number][]);
export const total = [...lines.values()].reduce((n, l) => n + l, 0);
export const crates = lines.size;
export const { commit, date } = data;

const placed = parts.flatMap((part) => Object.keys(part.crates));
const wrong = [...[...lines.keys()].filter((name) => !placed.includes(name)), ...placed.filter((name, i) => !lines.has(name) || placed.indexOf(name) !== i)];
if (wrong.length) throw new Error(`content/parts.ts and content/stones.json disagree about: ${wrong.join(", ")}`);

const hash = (name: string) => [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const short = (name: string) => name.replace(/^webapi-/, "");

// Width in pixels each part has for its stones in a window 1280 wide; the two upper parts do not cross the whole wall.
const room: Record<string, number> = { program: 330, apis: 850 };

type Stone = { name: string; text: string; size: number; top: boolean };
const width = ({ name, size }: Stone) => Math.max(34 + short(name).length * 8, 44 + Math.sqrt(size) * 1.3);

// Splits the stones, smallest first, into courses of about the same width, so none is stretched to fill a row alone.
function courses(stones: Stone[], space: number) {
  const widths = stones.map(width);
  const count = Math.max(1, Math.round(widths.reduce((a, b) => a + b, 0) / space));
  const best: { cost: number; cuts: number[] }[][] = [[{ cost: 0, cuts: [] }]];
  for (let row = 1; row <= count; row++) {
    best[row] = [];
    for (let end = row; end <= stones.length; end++) {
      let used = 0;
      for (let start = end - 1; start >= row - 1; start--) {
        used += widths[start];
        const before = best[row - 1][start];
        const cost = before && before.cost + (used - space) ** 2;
        if (before && (!best[row][end] || cost < best[row][end].cost)) best[row][end] = { cost, cuts: [...before.cuts, start] };
      }
    }
  }
  const { cuts } = best[count][stones.length];
  return cuts.map((start, i) => stones.slice(start, cuts[i + 1]));
}

export function Wall({ copy }: { copy: Copy }) {
  const number = new Intl.NumberFormat(copy.lang, { useGrouping: "always" } as Intl.NumberFormatOptions);
  const own = copy.lang === "en" ? 0 : 1;
  return (
    <div className="wall">
      {parts.map((part) => {
        // Smallest first, so the largest stones carry the rest and no small one is stretched across the last row.
        const stones = Object.entries(part.crates).map(([name, text]) => ({ name, text: text[own], size: lines.get(name)! })).sort((a, b) => a.size - b.size).map((s, i, all): Stone => ({ ...s, top: i >= all.length - 3 }));
        return (
          <section className={`part ${part.id}`} key={part.id}>
            <div className="lintel">
              <h2>{part.title[own]}</h2>
              <p>{part.text[own]}</p>
              <p className="sum">{copy.partSum(number.format(stones.length), number.format(stones.reduce((n, s) => n + s.size, 0)))}</p>
              <label className="more"><input type="checkbox" /><span>{copy.seeAll(stones.length)}</span><span>{copy.seeFewer}</span></label>
            </div>
            <div className="stones">
              {courses(stones, room[part.id] ?? 960).map((course) => (
                <div className="course" key={course[0].name} style={{ "--tall": `${Math.round(Math.max(54, Math.sqrt(course.reduce((n, s) => n + s.size, 0) / course.length) * 0.56))}px` } as React.CSSProperties}>
                  {course.map((s) => (
                    <button className={`stone t${hash(s.name) % 5}${s.size > 7000 ? " big" : ""}${s.top ? " top" : ""}`} key={s.name} popoverTarget={`s-${s.name}`} title={`${s.text}. ${number.format(s.size)} ${copy.lines}`}
                      style={{ flex: `${Math.round(width(s))} 1 ${Math.round(width(s))}px`, backgroundPosition: `${hash(s.name) % 251}px ${(hash(s.name) >>> 3) % 241}px` }}>
                      <b>{short(s.name)}</b>
                      <span>{number.format(s.size)}</span>
                      {(s.size > 7000 || s.top) && <i aria-hidden="true">{s.text}</i>}
                    </button>
                  ))}
                </div>
              ))}
            </div>
            {stones.map(({ name, text, size }) => (
              <div popover="auto" className="card" id={`s-${name}`} key={name}>
                <h3>{name}</h3>
                <p>{text}.</p>
                <p className="sum">{number.format(size)} {copy.lines} · {(size / total).toLocaleString(copy.lang, { style: "percent", maximumFractionDigits: size > total / 100 ? 0 : 2 })} {copy.ofTotal}</p>
                <a href={`${REPO}/tree/main/crates/${name}`}>{copy.readCode}</a>
              </div>
            ))}
          </section>
        );
      })}
      <Lift />
      <Fold open={copy.wholeWall(number.format(crates))} close={copy.lessWall} />
    </div>
  );
}
