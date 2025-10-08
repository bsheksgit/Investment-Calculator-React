import {useState} from 'react';
export default function UserInput(){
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
                [inputIdentifier]: newValue
            };
        });
    }
    return(
    <section id="user-input">
      <div className="input-group">
      <p>
      <label>Initial Investment</label>
      <input type="number" value={userInput.initialInvestment} onChange={(event) => handleChange('initialInvestment', event.target.value)} required/>
      </p>
      <p>
      <label>Annual Investment</label>
      <input type="number" value={userInput.annualInvestment} onChange={(event) => handleChange('annualInvestment', event.target.value)} required/>
      </p>
      <p>
      <label>Expected Return</label>
      <input type="number" value={userInput.expectedReturn} onChange={(event) => handleChange('expectedReturn', event.target.value)} required/>
      </p>
      <p>
      <label>Duration</label>
      <input type="number" value={userInput.duration} onChange={(event) => handleChange('duration', event.target.value)} required/>
      </p>
    </div>
    </section>
    );
}