import { useState, useMemo } from "react";
import CubicInput from "./components/CubicInput";
import CubicEquation from "./components/CubicEquation";
import CubicTable from "./components/CubicTable";
import CubicGraph from "./components/CubicGraph";
import CubicHistory from "./components/CubicHistory";
import { solveCubic } from "./utils/cubic";

export default function App() {
  const [coeffs, setCoeffs] = useState({a:1,b:0,c:0,d:0});
  const [history, setHistory] = useState<typeof coeffs[]>([]);

  const roots = useMemo(
    () => solveCubic(coeffs.a, coeffs.b, coeffs.c, coeffs.d),
    [coeffs]
  );

  return (
    <div className="p-4">
      <CubicInput
        {...coeffs}
        setCoefficients={setCoeffs}
        onSave={()=>setHistory([...history, coeffs])}
      />

      <CubicEquation {...coeffs} />

      <div className="flex gap-4">
        <CubicTable {...coeffs} roots={roots}/>
        <CubicGraph {...coeffs} roots={roots}/>
      </div>

      <CubicHistory
        history={history}
        onSelect={(h)=>setCoeffs(h)}
      />
    </div>
  );
}