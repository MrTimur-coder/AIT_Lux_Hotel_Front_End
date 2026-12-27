import Button from "./components/common/Button/Button";
import Input from "./components/common/Input/Input";
import GlobalStyles from "./styles/GlobalStyles";

function App() {
  return (
    <>
      <GlobalStyles />
      <Button name="Send" isRed/>
      <Input id="get" name="Email" label="Email" placeholder="youremail@test.com"/>
    </>
  );
}

export default App;
