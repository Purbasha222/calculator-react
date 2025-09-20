const Display = ({ displayValue }) => {
  return (
    <input
      className="border-1 rounded-md bg-white p-5 text-3xl w-full text-right"
      type="text"
      value={displayValue}
      readOnly
    />
  );
};

export default Display;
