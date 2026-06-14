import BreedCard from "../components/BreedCard";
import breeds from "../data/breeds";

function Dashboard() {
  return (
    <section
      id="breeds"
      className="dashboard"
    >
      <h2>Popular Pet Breeds</h2>

      <div className="grid">
        {breeds.map((breed) => (
          <BreedCard
            key={breed.id}
            breed={breed}
          />
        ))}
      </div>
    </section>
  );
}

export default Dashboard;