export default function SubmitBox(props: ButtonBoxProps) {
  const { type = "submit", value = "Submit", disabled } = props;
  return <input type={type} value={value} disabled={disabled} />;
}
