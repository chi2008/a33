type Props = {
  history: { a: number; b: number; c: number; d: number }[];
  onSelect: (item: { a: number; b: number; c: number; d: number }) => void;
};

export default function CubicHistory(props: Props) {
  return (
    <table className="history-table">
      <thead>
        <tr>
          <th>a</th>
          <th>b</th>
          <th>c</th>
          <th>d</th>
        </tr>
      </thead>

      <tbody>
        {props.history.map((item, index) => {
          return (
            <tr
              key={index}
              onClick={() => props.onSelect(item)}
              className="history-row"
            >
              <td>{item.a}</td>
              <td>{item.b}</td>
              <td>{item.c}</td>
              <td>{item.d}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}