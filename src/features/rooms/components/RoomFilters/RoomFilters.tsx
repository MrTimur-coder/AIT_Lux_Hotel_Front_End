import Input from "../../../../components/common/Input/Input";
import Select from "../../../../components/common/Select/Select";
import { ROOM_TYPES, type RoomType } from "../../rooms.types";
import { type RoomFiltersProps } from "./types";
import { CheckboxLabel, FiltersWrapper } from "./styles";

const typeOptions = [
  { value: "", label: "All types" },
  ...ROOM_TYPES.map((type) => ({ value: type, label: type })),
];

function RoomFilters({ value, onChange }: RoomFiltersProps) {
  return (
    <FiltersWrapper>
      <Select
        id="filter-type"
        name="type"
        label="Type"
        value={value.type}
        options={typeOptions}
        onChange={(event) =>
          onChange({ ...value, type: event.target.value as RoomType | "" })
        }
      />
      <Input
        id="filter-price"
        name="maxPrice"
        type="number"
        label="Max price"
        placeholder="1500"
        value={value.maxPrice}
        onChange={(event) =>
          onChange({ ...value, maxPrice: event.target.value })
        }
      />
      <CheckboxLabel>
        <input
          type="checkbox"
          checked={value.onlyFree}
          onChange={(event) =>
            onChange({ ...value, onlyFree: event.target.checked })
          }
        />
        Only available
      </CheckboxLabel>
    </FiltersWrapper>
  );
}

export default RoomFilters;
