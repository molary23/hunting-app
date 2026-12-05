import { useState, useCallback } from "react";

import Page from "../components/custom/Page";
import { getRiddle } from "../utils/functions";

const riddle = getRiddle(import.meta.env.VITE_GYM_RIDDLE);

export default function Laundry() {
  const [modal, setModal] = useState<boolean>(false);
  const [show, setShow] = useState<boolean>(false);
  const [step, setStep] = useState<number>(1);

  const handleCloseModal = useCallback(() => setModal(false), []);
  const handleShowLink = useCallback(() => setShow(true), []);
  const handleNextStep = useCallback((value: number) => setStep(value), []);
  const handleModal = useCallback(() => setModal(true), []);

  return (
    <Page
      h1="You are almost there!"
      show={show}
      modal={modal}
      step={step}
      handleCloseModal={handleCloseModal}
      handleShowLink={handleShowLink}
      handleNextStep={handleNextStep}
      nextPage="gym"
      caller="laundry"
      handleModal={handleModal}
      riddle={riddle}
    />
  );
}
