import { useState } from "react";

export const Counter = () => {
  const [count, setCounter] = useState<number>(10);

  const increaseCounter = (value: number) => {
    setCounter(count + value);
  };

  const decreaseCounter = (value: number) => {
    if (count > 0) {
      setCounter(count - value);
    }
  };

  return (
    <>
      <h3>
        Contador:
        <small>{count}</small>
      </h3>

      <div>
        <button onClick={() => increaseCounter(2)}>+1</button>
        &nbsp;
        <button onClick={() => decreaseCounter(1)}>-1</button>
      </div>
    </>
  );
};
