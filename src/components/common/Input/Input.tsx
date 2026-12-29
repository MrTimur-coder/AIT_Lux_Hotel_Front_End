import { type InputProps } from "./types";
import {
  InputComponent,
  InputWrapper,
  Label,
  ErrorText,
  RequiredAsterisk,
} from "./styles";

function Input({
  id,
  name,
  type,
  placeholder,
  label,
  error = undefined,
  disabled = false,
  onChange,
  value,
  asterisk,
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
        type={type}
        placeholder={placeholder}
        onChange={onChange}
        value={value}
      />

      {!!error && <ErrorText>{error}</ErrorText>}
    </InputWrapper>
  );
}

export default Input; 
