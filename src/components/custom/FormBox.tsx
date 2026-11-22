import styles from "../../styles/modal.module.css";
import InputBox from "./InputBox";
import SubmitBox from "./SubmitBox";
export default function FormBox(props: FormBoxProps) {
  const { handleSubmit, handleChange, value, placeholder, label } = props;
  return (
    <form onSubmit={handleSubmit}>
      <div className={styles.riddleAnswer}>
        <label htmlFor="answer">{label}</label>
        <InputBox
          type="text"
          placeholder={placeholder}
          handleChange={handleChange}
          value={value}
        />
        <SubmitBox type="submit" value="Submit" disabled={!value.trim()} />
      </div>
    </form>
  );
}
