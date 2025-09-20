import Display from "./components/Display";
import ButtonsContainer from "./components/ButtonsContainer";
import { useState } from "react";

function App() {
  const [displayValue, setDisplayValue] = useState("");

  const handleClick = (buttonText) => {
    console.log(`${buttonText} clicked`);
    if (buttonText === "C") {
      setDisplayValue("");
    } else if (buttonText === "=") {
      const result = eval(displayValue);
      setDisplayValue(result);
    } else {
      const newDisplayValue = displayValue + buttonText;
      setDisplayValue(newDisplayValue);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr  from-lime-500 to-pink-500">
      <h1 className=" text-3xl text-center font-bold text-white">
        Calculator App
      </h1>
      <div className="mx-auto p-5 w-100 border-1 rounded-md m-10 bg-gray-200 shadow-lg shadow-white">
        <Display displayValue={displayValue} />
        <ButtonsContainer handleClick={handleClick} />
      </div>
    </div>
  );
}

export default App;
