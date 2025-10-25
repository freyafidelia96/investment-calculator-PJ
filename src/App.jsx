import UserInput from "./components/UserInput.jsx";
import InvestmentTable from "./components/InvestmentTable.jsx";
import { calculateInvestmentResults } from "./util/investment.js";
import { useState } from "react";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 0,
    annualInvestment: 0,
    expectedReturn: 0,
    duration: 0,
  });

  const annualData = calculateInvestmentResults({
    initialInvestment: Number(userInput.initialInvestment),
    annualInvestment: Number(userInput.annualInvestment),
    expectedReturn: Number(userInput.expectedReturn),
    duration: Number(userInput.duration),
  });

  return (
    <>
      <UserInput userInput={userInput} onUpdateInput={setUserInput} />
      <InvestmentTable annualData={annualData} />
    </>
  );
}

export default App;
