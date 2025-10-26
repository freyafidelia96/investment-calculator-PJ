// This function expects a JS object as an argument
// The object should contain the following properties
// - initialInvestment: The initial investment amount
// - annualInvestment: The amount invested every year
// - expectedReturn: The expected (annual) rate of return
// - duration: The investment duration (time frame)
export function calculateInvestmentResults({
  initialInvestment,
  annualInvestment,
  expectedReturn,
  duration,
}) {
  const annualData = [];
  let investmentValue = initialInvestment;
  let totalInterest = 0;
  // keep the original yearly contribution in a separate variable
  const yearlyContribution = annualInvestment;
  // track total capital invested (initial plus contributions)
  let investedCapital = initialInvestment;

  for (let i = 0; i < duration; i++) {
    const interestEarnedInYear = investmentValue * (expectedReturn / 100);
    // accumulate totals
    totalInterest += interestEarnedInYear;

    // apply interest and contribution to the investment value
    investmentValue += interestEarnedInYear + yearlyContribution;

    // update invested capital (initial + cumulative contributions)
    investedCapital += yearlyContribution;

    annualData.push({
      year: i + 1, // year identifier
      interest: interestEarnedInYear, // the amount of interest earned in this year
      totalInterest: totalInterest, // cumulative interest earned up to this year
      valueEndOfYear: investmentValue, // investment value at end of year
      // store the cumulative invested capital in the `annualInvestment` field as requested
      annualInvestment: investedCapital,
    });
  }

  return annualData;
}

// The browser-provided Intl API is used to prepare a formatter object
// This object offers a "format()" method that can be used to format numbers as currency
// Example Usage: formatter.format(1000) => yields "$1,000"
export const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
