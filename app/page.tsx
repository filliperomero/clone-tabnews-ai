const names = ["Fillipe Romero", "Taynara Leticia", "Brownie"];

export default function Home() {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
