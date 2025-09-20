const ButtonsContainer = ({ handleClick }) => {
  const buttonNames = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];

  return (
    <div className="flex justify-center align-center flex-wrap border-1 m-5 bg-white rounded-md">
      {buttonNames.map((buttonName) => (
        <button
          className={"bg-yellow-500 rounded-md  text-2xl w-15 h-10 m-5"}
          key={buttonName}
          onClick={(e) => {
            console.log(e);
            handleClick(buttonName);
          }}
        >
          {buttonName}
        </button>
      ))}
    </div>
  );
};

export default ButtonsContainer;
