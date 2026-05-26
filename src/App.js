
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";

export default function App() {

  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  const [value, setValue] = useState("");

  const handleIncrease = () => {
    dispatch({ type: "BYVALUE", payload: Number(value) });
    setValue("");
  };

  const handleDecrease = () => {
    dispatch({ type: "BYVALUE", payload: -Number(value) });
    setValue("");
  };

  return (
    <div className="App">

      <button onClick={() => dispatch({ type: "BOTH", payload: 1 })}> + </button>
      <button onClick={() => dispatch({ type: "BOTH", payload: -1 })}> - </button>
      <button onClick={() => dispatch({ type: "RESET" })}> Reset </button>
      <h1>Count: {count}</h1>

      <input type="number" value={value} onChange={(e) => setValue(e.target.value)}/>
      <button onClick={handleIncrease}>Increase By Value</button>
      <button onClick={handleDecrease}> Decrease By Value</button>

    </div>
  );
}
