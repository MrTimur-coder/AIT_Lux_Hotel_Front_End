import { type ModalProps } from "./types";
import { Overlay, ModalWindow } from "./styles";
import Button from "../Button/Button";

function Modal({ title, children, onClose }: ModalProps) {
  return (
    <Overlay>
      <ModalWindow role="dialog" aria-modal="true" aria-label={title}>
        <h2>{title}</h2>
        {children}
        <Button name="Close" onClick={onClose} />
      </ModalWindow>
    </Overlay>
  );
}

export default Modal;
