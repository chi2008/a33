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
    setCoefficients({
      a,
      b,
      c,
      d,
      [key]: num,
    });
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Cubic Solver</h1>

      <div className="flex flex-col gap-4 mb-4">
        <div className="flex flex-col">
          <label htmlFor="a">Value of a</label>
          <input
            id="a"
            type="number"
            value={a}
            onChange={(e) => handleChange("a", e.target.value)}
            className="border p-2 w-40"
            placeholder="any number"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="b">Value of b</label>
          <input
            id="b"
            type="number"
            value={b}
            onChange={(e) => handleChange("b", e.target.value)}
            className="border p-2 w-40"
            placeholder="any number"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="c">Value of c</label>
          <input
            id="c"
            type="number"
            value={c}
            onChange={(e) => handleChange("c", e.target.value)}
            className="border p-2 w-40"
            placeholder="any number"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="d">Value of d</label>
          <input
            id="d"
            type="number"
            value={d}
            onChange={(e) => handleChange("d", e.target.value)}
            className="border p-2 w-40"
            placeholder="any number"
          />
        </div>
      </div>

      <button
        onClick={onSave}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Solve Cubic
      </button>

      <div id="result" className="mt-4"></div>
    </div>
  );
}