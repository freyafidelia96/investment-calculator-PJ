export default function UserInput({ userInput, onChangeInput }) {
  // presentational: delegate input changes to parent via onChangeInput
  function handleInputChange(event) {
    if (typeof onChangeInput === "function") onChangeInput(event);
  }

  return (
    <section id="user-input">
      <div className="input-group">
        <div>
          <label htmlFor="initial-investment">Initial Investment:</label>
          <input
            type="number"
            name="initialInvestment"
            value={userInput.initialInvestment}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <label htmlFor="annual-investment">Annual Investment:</label>
          <input
            type="number"
            name="annualInvestment"
            value={userInput.annualInvestment}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>
      <div className="input-group">
        <div>
          <label htmlFor="expected-return">Expected Return:</label>
          <input
            type="number"
            name="expectedReturn"
            value={userInput.expectedReturn}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <label htmlFor="duration">Duration (years):</label>
          <input
            type="number"
            name="duration"
            value={userInput.duration}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>
    </section>
  );
}
