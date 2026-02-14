interface Persona {
  name: string;
  age: number;
  address: Address;
  isAlive?: boolean;
}

interface Address {
  country: string;
  houseNo: number;
}

export const ObjectLiterals = () => {
  const person: Persona = {
    name: "Daniel",
    age: 34,
    address: {
      country: "colombia",
      houseNo: 77,
    },
    isAlive: undefined,
  };

  // destructuring the object
  const { address, name } = person;
  address;
  name;

  return (
    <>
      <h3>Literal Objects</h3>
      <pre>Info: {JSON.stringify(person, null, 2)} </pre>
    </>
  );
};
