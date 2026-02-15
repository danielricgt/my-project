import { useState } from "react";


interface Options {
  initialValue?: number;
}

export const useCounter = ({initialValue = 0 }:Options) => {

    const [count, setCounter] = useState<number>(initialValue);

    const increaseCounter = (value: number) => {
        setCounter(count + value);
      };
    
      const decreaseCounter = (value: number) => {
        if (count <= 0 ) return;
          setCounter(count - value);
      
      };
    
  return {



    //Properties
    count,

    //Methods

    increaseCounter,
    decreaseCounter

  };
};
