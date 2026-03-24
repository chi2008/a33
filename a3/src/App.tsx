import { useState, useMemo } from "react";
import CubicInput from "./components/CubicInput";
import CubicEquation from "./components/CubicEquation";
import CubicTable from "./components/CubicTable";
import CubicGraph from "./components/CubicGraph";
import CubicHistory from "./components/CubicHistory";
import { solveCubic } from "./sovle/SolveCubic";

export default function App() {
  const [coeffs, setCoeffs] = useState({a:1, b:0, c:0, d:0});
  const [history, setHistory] = useState<typeof coeffs[]>([]);

  const roots = useMemo(
    () => solveCubic(coeffs.a, coeffs.b, coeffs.c, coeffs.d),
    [coeffs]
  );

  return (
    <div className="app-container">
      <h1 style={{color: '#ff7a18'}}>Cubic Solver</h1>
      <CubicInput
        {...coeffs}
        setCoefficients={setCoeffs}
        onSave={() => setHistory([...history, coeffs])}
      />
      <CubicEquation {...coeffs} />
      <div className="main-content">
        <div className="card">
           <CubicTable {...coeffs} roots={roots}/>
        </div>
        <div className="card">
           <CubicGraph {...coeffs} roots={roots}/>
        </div>
        <div className="card">
           <h3>History</h3>
           <CubicHistory history={history} onSelect={(h) => setCoeffs(h)} />
        </div>
      </div>
    </div>
  );
}