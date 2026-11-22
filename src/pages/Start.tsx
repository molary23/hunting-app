import { useState, useCallback } from "react";
import Page from "../components/custom/Page";

export default function Start() {
  const [modal, setModal] = useState<boolean>(false);
  const [show, setShow] = useState<boolean>(false);
  const [step, setStep] = useState<number>(1);

  const handleCloseModal = useCallback(() => setModal(false), []);
  const handleShowLink = useCallback(() => setShow(true), []);
  const handleNextStep = useCallback((value: number) => setStep(value), []);
  const handleModal = useCallback(() => setModal(true), []);

  const riddle = (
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
  );
  return (
    <Page
      h1="You are almost there!"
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
