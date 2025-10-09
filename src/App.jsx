import {useState} from 'react'
import Header from "./components/Header.jsx"
import UserInput from "./components/UserInput.jsx"
import ComputedTable from "./components/ComputedTable.jsx"

function App() {

    const [userInput, setuserInput] = useState({
        initialInvestment: 10000,
        annualInvestment: 1000,
        expectedReturn: 12,
        duration: 10
    });

    function handleChange(inputIdentifier, newValue){
        setuserInput( prevValue => { 
            return {
                ...prevValue,
                [inputIdentifier]: +newValue
            };
        });
    }

    let isInputValid = userInput.duration >= 1;

  return (
    <>
    <Header />
    <UserInput userInput={userInput} handleChange={handleChange}/>
    {isInputValid?<ComputedTable results={userInput}/>:<p id='result'>Please Enter a Valid Number for Duration.</p>}
    </>
  );

}

export default App
