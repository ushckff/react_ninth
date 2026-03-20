import "./App.css";
import CustomButton from "./CustomButton";

function App() {
  return (
    <>
      <CustomButton
        label="Сохранить"
        onPress={() => console.log("Сохраняем...")}
      />
    </>
  );
}

export default App;
