export default function Cards({ props }) {
  return (
    <article className="info-card">
      <img src={props.image} alt={props.name} />

      <div>
        <h3>{props.name}</h3>
        <p className="tag">{props.club}</p>
        <p>{props.opis}</p>
      </div>
    </article>
  );
}