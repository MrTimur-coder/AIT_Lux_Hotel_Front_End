import { ButtonComponent } from "./styles";
import { type ButtonProps } from "./types";

function Button({
  name,
  type = "button",
  onClick = () => {},
  isRed = false,
  disabled = false,
}: ButtonProps) {
  return (
    <ButtonComponent
      onClick={onClick}
      type={type}
      $isRed={isRed}
      disabled={disabled}
    >
      {name}
    </ButtonComponent>
  );
}

export default Button;
