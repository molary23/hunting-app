import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="content-box">
      <div className="center-box">
        <div className="start-box">
          <h1>Welcome to the Treasure Hunt!</h1>
          <p>Embark on an exciting adventure to find hidden treasures!</p>
          <p>
            Navigate through different locations and solve puzzles to uncover
            the secrets of the hunt.
          </p>
          <p>Click on the links below to start your journey!</p>
          <div className="start-box__links">
            <Link to="/start">Start</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
