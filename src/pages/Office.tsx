import { useState, useCallback } from "react";

import Page from "../components/custom/Page";

export default function Office() {
  const [modal, setModal] = useState<boolean>(false);
  const [show, setShow] = useState<boolean>(false);
  const [step, setStep] = useState<number>(1);

  const handleCloseModal = useCallback(() => setModal(false), []);
  const handleShowLink = useCallback(() => setShow(true), []);
  const handleNextStep = useCallback((value: number) => setStep(value), []);
  const handleModal = useCallback(() => setModal(true), []);

  const riddle = (
    <p>
      It isn't the morning's full brightness,
      <br /> Nor the contrast of dark and of light;
      <br /> It grades every tone in between them,
      <br /> And edges a blade to bite.
      <br /> It severs and slices and carves things, <br /> Yet it’s felt when
      your wits are on cue-
      <br /> So tell me this quality hidden,
      <br /> Which cuts through the logic of you?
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
      nextPage="gym"
      caller="office"
      handleModal={handleModal}
      riddle={riddle}
    />
  );
}
