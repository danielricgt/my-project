export const BasicFunctions = () => {
  
  
const addTwoNumbers = (a: number, b: number): string =>{ 

  // return (a + b).toString();
   
  return `${a+ b}`;


}
  
  return <>
  
<h3>Basic Functions</h3>
<span>The result of sum : { addTwoNumbers(3,5)}</span>

  </>;
}