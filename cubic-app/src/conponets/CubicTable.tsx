import { p,q,discriminant,y } from "./util/cubic.ts";

export default function CubicTable({a,b,c,d,roots}:{a:number,b:number,c:number,d:number,roots:number[]}) {
  return (
    <div className="border p-3">
      <div>p: {p(a,b,c)}</div>
      <div>q: {q(a,b,c,d)}</div>
      <div>Δ: {discriminant(a,b,c,d)}</div>

      <table className="mt-2 w-full border">
        <thead>
          <tr>
            <th>#</th><th>x</th><th>y</th>
          </tr>
        </thead>
        <tbody>
          {roots.map((r,i)=>(
            <tr key={i}>
              <td>{i+1}</td>
              <td>{r}</td>
              <td>{y(a,b,c,d,r)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}