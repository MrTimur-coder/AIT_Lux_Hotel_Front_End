import { type SelectProps } from "./types";

import { SelectWrapper, SelectComponent, Label } from "./styles";

function Select({ id, name, label, value, options, onChange }: SelectProps) {
  return (
    <SelectWrapper>
      <Label htmlFor={id}>{label}</Label>
      <SelectComponent id={id} name={name} value={value} onChange={onChange}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </SelectComponent>
    </SelectWrapper>
  );
}

export default Select;
