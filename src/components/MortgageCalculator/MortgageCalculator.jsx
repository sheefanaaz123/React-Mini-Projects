import { useState } from 'react';

export default function MortgageCalculator() {
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [loanTerm, setLoanTerm] = useState('');
  const [results, setResults] = useState(null);

  const calculateMortgage = (e) => {
    e.preventDefault();
    setResults(null);

    const P = Number(loanAmount);
    const annualRate = Number(interestRate);
    const years = Number(loanTerm);

    const i = annualRate / 100 / 12;
    const n = years * 12;

    const M = (P * i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
    const totalPayment = M * n;
    const totalInterest = totalPayment - P;

    const monthly = Number(M.toFixed(2)).toLocaleString();
    const total = Number(totalPayment.toFixed(2)).toLocaleString();
    const interest = Number(totalInterest.toFixed(2)).toLocaleString();

    setResults({
      monthlyPayment: monthly,
      totalPayment: total,
      totalInterest: interest,
    });
  };

  return (
    <div>
      <h2>Mortgage Calculator</h2>

      <form onSubmit={calculateMortgage}>
        <div>
          <label>Loan Amount ($)</label>
          <input
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
          />
        </div>

        <div>
          <label>Annual Interest Rate (%)</label>
          <input
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
          />
        </div>

        <div>
          <label>Loan Term (Years)</label>
          <input
            type="number"
            value={loanTerm}
            onChange={(e) => setLoanTerm(e.target.value)}
          />
        </div>

        <button type="submit">Calculate</button>
      </form>
      {results && (
        <div style={{ marginTop: '10px' }}>
          <p>Monthly Payment Amount: ${results.monthlyPayment}</p>
          <p>Total Payment Amount: ${results.totalPayment}</p>
          <p>Total Interest Paid: ${results.totalInterest}</p>
        </div>
      )}
    </div>
  );
}
