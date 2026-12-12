import { useState, type ReactElement } from "react";
import styles from "../styles/modal.module.css";

import FormBox from "./custom/FormBox";
const FIRST_RIDDLE_ANSWER = import.meta.env.VITE_FIRST_RIDDLE_ANSWER;
const FIRST_CODE_ANSWER = import.meta.env.VITE_FIRST_CODE_ANSWER;
const SECOND_RIDDLE_ANSWER = import.meta.env.VITE_SECOND_RIDDLE_ANSWER;
const SECOND_CODE_ANSWER = import.meta.env.VITE_SECOND_CODE_ANSWER;
const THIRD_RIDDLE_ANSWER = import.meta.env.VITE_THIRD_RIDDLE_ANSWER;
const THIRD_CODE_ANSWER = import.meta.env.VITE_THIRD_CODE_ANSWER;

export default function Modal(props: ModalProps) {
  const { caller, handleClose, handleShowLink, stage, handleNextStep } = props;
  const [answer, setAnswer] = useState<string>("");
  const [code, setCode] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<number>(stage);

  let riddleAnswer = null;
  let codeAnswer = null;
  switch (caller) {
    case "start":
      riddleAnswer = FIRST_RIDDLE_ANSWER;
      codeAnswer = FIRST_CODE_ANSWER;
      break;
    case "office":
      riddleAnswer = SECOND_RIDDLE_ANSWER;
      codeAnswer = SECOND_CODE_ANSWER;
      break;
    case "laundry":
      riddleAnswer = THIRD_RIDDLE_ANSWER;
      codeAnswer = THIRD_CODE_ANSWER;
      break;
    default:
      riddleAnswer = null;
      codeAnswer = null;
  }

  const handleSubmitFirstStep = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (answer.trim().toLowerCase() === riddleAnswer.toLowerCase()) {
      setStep(2);
      handleNextStep(2);
    } else {
      setError("Incorrect answer. Please try again.");
    }
  };

  const handleSubmitSecondStep = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (code.trim().toLowerCase() === codeAnswer.toLowerCase()) {
      setStep(4);
      handleNextStep(4);
      handleShowLink();
      handleAuth();
    } else {
      setError("Incorrect code. Please try again.");
    }
  };

  const handleAuth = () => {
    if (caller === "start") {
      window.sessionStorage.setItem("office", "true");
    } else if (caller === "office") {
      window.sessionStorage.setItem("laundry", "true");
    } else if (caller === "laundry") {
      window.sessionStorage.setItem("gym", "true");
    }
  };

  const steps: Record<number, ReactElement> = {
    1: (
      <FormBox
        handleSubmit={handleSubmitFirstStep}
        handleChange={(e) => {
          setError(null);
          setAnswer(e.target.value);
        }}
        value={answer}
        placeholder="Enter your answer here"
        label="Your Answer to the Riddle:"
        inputId="answerInput"
      />
    ),
    2: (
      <div className={styles.correctAnswer}>
        <div className={styles.thumbsUp}>🎉</div>
        <p>Correct answer!</p>
        <p>
          You have completed the first step. To proceed search for the code
          in/around the {answer} and the click the continue button.
        </p>
        <div>
          <button
            className="info-btn"
            onClick={() => {
              setStep(3);
              handleNextStep(3);
            }}
          >
            Continue
          </button>
        </div>
      </div>
    ),
    3: (
      <FormBox
        handleSubmit={handleSubmitSecondStep}
        handleChange={(e) => {
          setError(null);
          setCode(e.target.value);
        }}
        value={code}
        placeholder="Enter the code here"
        label="Enter the code here:"
        inputId="codeInput"
      />
    ),
    4: (
      <div className={styles.correctAnswer}>
        <div className={styles.thumbsUp}>👍</div>
        <p>Correct code entered!</p>
        <p>
          You have completed this stage of the hunt. Click the close button to
          proceed to the next stage.
        </p>
      </div>
    ),
  };

  return (
    <div className={styles.modalBg} role="dialog">
      <div className={styles.modalBox}></div>
      <div className={styles.modalContent}>
        <div className={styles.modalBody}>
          <div className={styles.answerBox}>
            {steps[step]}
            <div className={styles.errorBox}>
              {error && <p className={styles.error}>{error}</p>}
            </div>
          </div>
          <div className={styles.modalControl}>
            <button
              onClick={() => {
                setAnswer("");
                setCode("");
                setError(null);
                handleClose();
              }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
