import { useState }  from 'react'

function App() {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [result, setResult] = useState(0);
  const [history, setHistory] = useState([]);

  console.log(history)

function handleChange(e) {
setFirst(e.target.value)
}

function handleChange2(e) {
setSecond(e.target.value)
}

function Add(){
  let newResult = Number(first) + Number(second)
  setResult(newResult);
  let calculation = `${first} + ${second} = ${newResult}`;
  setHistory([...history, calculation]);
} 

function Subtract(){
  let newResult = Number(first) - Number(second)
  setResult(newResult);
  let calculation = `${first} - ${second} = ${newResult}`;
  setHistory([...history, calculation]);
} 

function Multiply(){
  let newResult = Number(first) * Number(second)
  setResult(newResult);
  let calculation = `${first} * ${second} = ${newResult}`;
  setHistory([...history, calculation]);
} 

function Divide(){
  let newResult = Number(first) / Number(second)
  setResult(newResult);
  let calculation = `${first} / ${second} = ${newResult}`;
  setHistory([...history, calculation]);
} 

function Clear(){
    let newResult = 0;
    setResult(newResult);
    setFirst("");
    setSecond("");
    setHistory([]);
  }

  

  return (
    <>
      Simple Calculator 
      <br />
      <br />
      <input type="number" placeholder="Enter first number" onChange={handleChange} value = {first} />
      <br />
      <br />
      <input type="number" placeholder="Enter second number" onChange={handleChange2} value = {second} />
      <br />
      <br />
      Result: {result}
      <br />
      <br />
      <button onClick={Add}>Add (+)</button>
      <br />
      <br />
      <button onClick={Subtract}>Subtract (-)</button>
      <br />
      <br />
      <button onClick={Multiply}>Multiply (*)</button>
      <br />
      <br />
      <button onClick={Divide}>Divide (/)</button>
      <br />
      <br />
      <button onClick={Clear}>Clear</button>
      <br />
      <br />
      Calculation History: {history.map((e, index) => 
        <p key={index}>{e}</p>
      )}
    </>
  )
}

export default App