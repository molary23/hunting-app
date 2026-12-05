import { useState, useCallback } from "react";
import Page from "../components/custom/Page";
import { getRiddle } from "../utils/functions";

const riddle = getRiddle(import.meta.env.VITE_OFFICE_RIDDLE);

export default function Start() {
  const [modal, setModal] = useState<boolean>(false);
  const [show, setShow] = useState<boolean>(false);
  const [step, setStep] = useState<number>(1);

  const handleCloseModal = useCallback(() => setModal(false), []);
  const handleShowLink = useCallback(() => setShow(true), []);
  const handleNextStep = useCallback((value: number) => setStep(value), []);
  const handleModal = useCallback(() => setModal(true), []);
  return (
    <Page
      h1="Let's Get Started!"
      show={show}
      modal={modal}
      step={step}
      handleCloseModal={handleCloseModal}
      handleShowLink={handleShowLink}
      handleNextStep={handleNextStep}
      nextPage="office"
      caller="start"
      handleModal={handleModal}
      riddle={riddle}
    />
  );
}
