import {calculateInvestmentResults, formatter} from "../util/investment.js";

export default function ComputedTable({results}){
    console.log(results);
    let initialInvestment = results.initialInvestment;
    let computedResults = calculateInvestmentResults(results);
    return(
    <table id="result">
        <thead>
            <th>Year</th>
            <th>Invested Value</th>
            <th>Interest (Year)</th>
            <th>Total Interest</th>
            <th>Invested Capital</th>
        </thead>
        <tbody>
            {computedResults.map((yearData) => { 
                let totalInterest = yearData.valueEndOfYear - initialInvestment - yearData.annualInvestment* yearData.year;
                let investedCapital = yearData.valueEndOfYear - totalInterest ;
                return (
                    <tr key={yearData.year}>
                    <td>{yearData.year}</td>
                    <td>{formatter.format(yearData.valueEndOfYear)}</td>
                    <td>{formatter.format(yearData.interest)}</td>
                    <td>{formatter.format(totalInterest)}</td>
                    <td>{formatter.format(investedCapital)}</td>
                    </tr>   
            );}
            )}
        </tbody>
    </table>);
}