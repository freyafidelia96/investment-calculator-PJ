export default function UserInput({ userInput, onUpdateInput }) {
  function handleInputChange(event) {
    const { name, value } = event.target;

    onUpdateInput((prev) => ({
      ...prev,
      [name]: value,
    }));
    console.log({ ...userInput, [name]: value });
  }

  return (
    <div id="user-input">
      <div className="input-group">
        <div>
          <label htmlFor="initial-investment">Initial Investment:</label>
          <input
            type="number"
            name="initialInvestment"
            value={userInput.initialInvestment}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="annual-investment">Annual Investment:</label>
          <input
            type="number"
            name="annualInvestment"
            value={userInput.annualInvestment}
            onChange={handleInputChange}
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
          />
        </div>
        <div>
          <label htmlFor="duration">Duration (years):</label>
          <input
            type="number"
            name="duration"
            value={userInput.duration}
            onChange={handleInputChange}
          />
        </div>
      </div>
    </div>
  );
}
