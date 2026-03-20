type Props = {
  a: number;
  b: number;
  c: number;
  d: number;
  setCoefficients: (vals: {a:number,b:number,c:number,d:number}) => void;
  onSave: () => void;
};

export default function CubicInput({ a,b,c,d,setCoefficients,onSave }: Props) {
  return (
    <div className="flex gap-2 mb-4">
      {["a","b","c","d"].map((key, i) => {
        const val = [a,b,c,d][i];
        return (
          <input
            key={key}
            type="number"
            value={val}
            onChange={(e) =>
              setCoefficients({
                a,b,c,d,
                [key]: parseFloat(e.target.value)
              })
            }
            className="border p-2 w-20"
          />
        );
      })}
      <button onClick={onSave} className="bg-blue-500 text-white px-4">
        Save
      </button>
    </div>
  );
}