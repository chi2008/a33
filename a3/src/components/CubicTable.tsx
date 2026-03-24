import { p, q, discriminant, y } from "../sovle/SolveCubic";

type Props = {
  a: number;
  b: number;
  c: number;
  d: number;
  roots: number[];
};
export default function CubicTable({ a, b, c, d, roots }: Props) {
  return (
    <div className="result-box">
      
      <div className="row">
        <span>p</span>
        <span>{p(a, b, c)}</span>
      </div>

      <div className="row">
        <span>q</span>
        <span>{q(a, b, c, d)}</span>
      </div>

      <div className="row">
        <span>Discriminant</span>
        <span>{discriminant(a, b, c, d)}</span>
      </div>

      <hr />

      <div className="row header">
        <span>root</span>
        <span>x</span>
        <span>y</span>
      </div>

      {roots.map((r, i) => (
        <div className="row" key={i}>
          <span>{i + 1}</span>
          <span>{r}</span>
          <span>{y(a, b, c, d, r)}</span>
        </div>
      ))}
    </div>
  );
}