function BreedCard({ breed }) {
  return (
    <div className="card">
      <img
        src={breed.image}
        alt={breed.name}
      />

      <div className="card-content">
        <h3>{breed.name}</h3>

        <h4>{breed.type}</h4>

        <p>{breed.description}</p>

        <button>Read More</button>
      </div>
    </div>
  );
}

export default BreedCard;