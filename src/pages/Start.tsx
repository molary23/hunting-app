import { Link } from "react-router-dom";
import { useState } from "react";
import { FIRST_RIDDLE_ANSWER } from "../utils/constants";
import Modal from "../components/Modal";

export default function Start() {
  const [answer, setAnswer] = useState<string>("");
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (answer.trim().toLowerCase() === FIRST_RIDDLE_ANSWER) {
      setIsCorrect(true);
    } else {
      setError("Incorrect answer. Please try again.");
    }
  };

  return (
    <>
      <section className="content-box">
        <div className="center-box">
          <div>
            <h1>Start the Hunt!</h1>
            <h2>Solve this Riddle:</h2>
            <div className="riddle__start">
              <p>
                Subtract the hours of slumber deep, <br />
                When mortal eyes are closed in sleep,
                <br />
                Tell me now, where doth he stand,
                <br />
                With the greater part of the day's command?
                <br />
                To what four walls is his labor tied,
                <br />
                Where most of his waking hours abide?
              </p>
            </div>
          </div>

          {isCorrect || (
            <form onSubmit={handleSubmit}>
              <div className="riddle__answer">
                <input
                  type="text"
                  placeholder="Enter your answer here"
                  onChange={(e) => {
                    setError(null);
                    setAnswer(e.target.value);
                  }}
                  value={answer}
                />
                <input type="submit" value="Submit" disabled={!answer.trim()} />
              </div>
            </form>
          )}

          {isCorrect && (
            <div className="start-box__links">
              <Link to="/office">Proceed</Link>
            </div>
          )}
          {error && <p className="error">{error}</p>}
        </div>
      </section>
      <Modal />
    </>
  );
}
