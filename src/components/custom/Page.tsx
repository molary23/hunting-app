import Modal from "../Modal";
import { Link } from "react-router-dom";

export default function Page(props: PageProps) {
  const {
    h1,
    h2 = "Solve this Riddle:",
    riddle,
    handleModal,
    show,
    modal,
    step,
    caller,
    handleCloseModal,
    handleShowLink,
    handleNextStep,
    nextPage,
  } = props;

  return (
    <>
      <section className="content-box">
        <div className="center-box">
          <div className="center-box__shadow">
            <div className="center-box__content">
              <div className="riddle-body">
                <h1>{h1}</h1>
                <h2>{h2}</h2>
                <div
                  className="riddle__start"
                  dangerouslySetInnerHTML={{
                    __html: ("<p>" + riddle + "</p>") as string,
                  }}
                />
              </div>

              <div className="answer-btn">
                <button className="info-btn" onClick={handleModal}>
                  Answer
                </button>
              </div>
              <div className="proceed-box__links">
                {show && (
                  <div className="start-box__proceed">
                    <Link to={"/" + nextPage}>
                      <img
                        src="./arrow.png"
                        alt="Proceed"
                        className="proceed-arrow"
                      />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      {modal && (
        <Modal
          handleClose={handleCloseModal}
          caller={caller}
          handleShowLink={handleShowLink}
          handleNextStep={handleNextStep}
          stage={step}
        />
      )}
    </>
  );
}
