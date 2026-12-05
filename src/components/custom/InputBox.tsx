export default function InputBox(props: InputBoxProps) {
  const { type = "text", placeholder, handleChange, value, id } = props;
  return (
    <input
      type={type}
      placeholder={placeholder}
      onChange={handleChange}
      value={value}
      id={id}
    />
  );
}
