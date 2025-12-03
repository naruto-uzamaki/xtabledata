import "./App.css";
export default function Table({ data, handleDelete }) {
  if (data.length == 0) {
    return <p>No entries yet</p>;
  }

  const renderedItems = data.map((item) => {
    return (
      <tr key={item.id}>
        <td>{item.place}</td>
        <td>{item.name}</td>
        <td>{item.age}</td>
        <td>
          <button onClick={() => handleDelete(item.id)}>Remove</button>
        </td>
      </tr>
    );
  });

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>Place</th>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>{renderedItems}</tbody>
      </table>
    </>
  );
}
