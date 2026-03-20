type Props = {
  history: {a:number,b:number,c:number,d:number}[];
  onSelect: (item:any) => void;
};

export default function CubicHistory({history,onSelect}:Props){
  return (
    <table className="border mt-4 w-full">
      <thead>
        <tr><th>a</th><th>b</th><th>c</th><th>d</th></tr>
      </thead>
      <tbody>
        {history.map((h,i)=>(
          <tr key={i} onClick={()=>onSelect(h)} className="cursor-pointer hover:bg-gray-200">
            <td>{h.a}</td>
            <td>{h.b}</td>
            <td>{h.c}</td>
            <td>{h.d}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}