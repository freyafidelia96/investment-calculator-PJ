import UserInput from "./components/UserInput.jsx";
import InvestmentTable from "./components/InvestmentTable.jsx";
import { calculateInvestmentResults } from "./util/investment.js";
import { useState, useCallback } from "react";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 0,
    annualInvestment: 0,
    expectedReturn: 0,
    duration: 0,
  });

  const annualData = calculateInvestmentResults(userInput);

  // Move input handling to the parent so App owns all update logic
  const handleInputChange = useCallback((event) => {
    const { name, value } = event.target;
    setUserInput((prev) => ({
      ...prev,
      [name]: +value,
    }));
  }, []);

  return (
    <>
      <UserInput userInput={userInput} onChangeInput={handleInputChange} />
      <InvestmentTable annualData={annualData} />
    </>
  );
}

export default App;
