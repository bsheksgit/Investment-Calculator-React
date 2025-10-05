function App() {
  return (
    <>
    <header id="header">
      <img src="investment-calculator-logo.png"/>
      <h1>React Investment Calculator</h1>
    </header>
    <section id="user-input">
      <div className="input-group">
      <p>
      <label>Initial Investment</label>
      <input type="number" required defaultValue="0"/>
      </p>
      <p>
      <label>Annual Investment</label>
      <input type="number" required defaultValue="0"/>
      </p>
      <p>
      <label>Expected Return</label>
      <input type="number" required defaultValue="0"/>
      </p>
      <p>
      <label>Duration</label>
      <input type="number" required defaultValue="0"/>
      </p>
    </div>
    </section>
    </>
  );

}

export default App
