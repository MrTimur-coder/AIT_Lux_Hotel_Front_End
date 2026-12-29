import GlobalStyles from "./styles/GlobalStyles";

import Button from "./components/common/Button/Button";
import Input from "./components/common/Input/Input";

function App() {
  return (
    <>
      <GlobalStyles />

      <Button name="Get"/>
      <Input
        id="alskdjf"
        name="Input_Example"
        placeholder="Forom"
        label="Lable_Exmple"
      />
    </>
  );
}

export default App;
