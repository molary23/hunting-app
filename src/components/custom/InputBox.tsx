export default function InputBox(props: InputBoxProps) {
  const { type = "text", placeholder, handleChange, value } = props;
  return (
    <input
      type={type}
      placeholder={placeholder}
      onChange={handleChange}
      value={value}
    />
  );
}
