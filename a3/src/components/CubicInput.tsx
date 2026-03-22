type Props = {
  a: number;
  b: number;
  c: number;
  d: number;
  setCoefficients: (vals: { a: number; b: number; c: number; d: number }) => void;
  onSave: () => void;
};

export default function CubicInput({ a, b, c, d, setCoefficients, onSave }: Props) {
  function handleChange(key: "a" | "b" | "c" | "d", value: string) {
    const num = parseFloat(value);
    setCoefficients({ a, b, c, d, [key]: num || 0 });
  }

  return (
    <div className="input-section">
      <div className="inputs-row">
        <div className="input-group">
          <label>a-value:</label>
          <input type="number" value={a} onChange={(e) => handleChange("a", e.target.value)} />
        </div>
        <div className="input-group">
          <label>b-value:</label>
          <input type="number" value={b} onChange={(e) => handleChange("b", e.target.value)} />
        </div>
        <div className="input-group">
          <label>c-value:</label>
          <input type="number" value={c} onChange={(e) => handleChange("c", e.target.value)} />
        </div>
        <div className="input-group">
          <label>d-value:</label>
          <input type="number" value={d} onChange={(e) => handleChange("d", e.target.value)} />
        </div>
        <button onClick={onSave} className="button">Save</button>
      </div>
    </div>
  );
}