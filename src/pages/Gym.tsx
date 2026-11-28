import Confetti from "react-confetti";

export default function Gym() {
  return (
    <>
      <Confetti />
      <section className="gym-content">
        <div>
          <div className="thumbsUp">💃🪎</div>
          <h1>Congratulations</h1>
          <p>You have completed the hunt</p>
          <p>All you have to do is to search the Gym for the Treasure</p>
        </div>
      </section>
    </>
  );
}
