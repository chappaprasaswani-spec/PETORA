import heroImage from "../assets/hero-pets.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="hero"
      style={{
        backgroundImage: `url(${heroImage})`
      }}
    >
      <div className="hero-overlay">
        <h1>Discover Amazing Pet Breeds</h1>

        <p>
          Learn about dogs, cats, birds,
          rabbits and more.
        </p>

        <button>Explore Now</button>
      </div>
    </section>
  );
}

export default Hero;