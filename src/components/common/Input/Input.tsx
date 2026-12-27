import {
  InputComponent,
  InputWrapper,
  Label,
  ErrorText,
  RequiredAsterisk,
} from "./styles";
import type { InputProps } from "./types";

function Input({
  id,
  label,
  name,
  placeholder,
  asterisk,
  disabled = undefined,
  error = undefined,
  onChange,
  type,
  value,
}: InputProps) {
  return (
    <InputWrapper>
      <Label htmlFor={id} title={asterisk ? "This field is required" : ""}>
        {label}
        <RequiredAsterisk>{asterisk}</RequiredAsterisk>
      </Label>
      <InputComponent
        disabled={disabled}
        $error={error}
        id={id}
        name={name}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        value={value}
      />
      {!!error && <ErrorText>{error}</ErrorText>}
    </InputWrapper>
  );
}

export default Input;
