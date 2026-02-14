import React from 'react'
import { useCounter } from '../hooks';

export const CounterWithHook = () => {

  const {count, increaseCounter, decreaseCounter} = useCounter({}  );

  return (
    <>

    <h3>Counter {count }</h3>

    <div>

      <button onClick={() => increaseCounter(1)}>+1</button>
      <button onClick={() => decreaseCounter(1)}>-1</button>
    </div>
    </>
  )
}

