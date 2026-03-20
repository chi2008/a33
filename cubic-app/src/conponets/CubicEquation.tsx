export default function CubicEquation({a,b,c,d}:{a:number,b:number,c:number,d:number}) {
  return (
    <div className="text-lg font-semibold mb-2">
      {a}x³ + {b}x² + {c}x + {d} = 0
    </div>
  );
}