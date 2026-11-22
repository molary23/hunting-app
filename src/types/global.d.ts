import type { ReactElement } from "react";

export {};

declare global {
  type RegularObject = Record<string, unknown>;

  type ModalProps = {
    handleClose: () => void;
    caller: string;
    handleShowLink: () => void;
    handleNextStep: (value: number) => void;
    stage: number;
  };

  type InputBoxProps = {
    type?: string;
    placeholder: string;
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    value: str;
  };
  type ButtonBoxProps = {
    type?: string;
    value?: string;
    disabled?: boolean;
  };

  type FormBoxProps = {
    handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    value: string;
    placeholder: string;
    label: string;
  };

  type PageProps = {
    h1: string;
    h2?: string;
    riddle: ReactElement;
    handleModal: () => void;
    show: boolean;
    modal: boolean;
    step: number;
    caller: string;
    handleCloseModal: () => void;
    nextPage: string;
    handleShowLink: () => void;
    handleNextStep: (value: number) => void;
  };
}
