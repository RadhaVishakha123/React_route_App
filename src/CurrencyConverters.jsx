import { useState } from "react";
import UseCurrency from "./UseCurrency";

function CurrencyConverter() {
  const [amount, setAmount] = useState(10);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");

  const currency = UseCurrency(from);
  const rate = currency[to];
  const changeCurrency = rate ? (rate * amount).toFixed(2) : "";

  return (
    <>
      <h1>Currency Converter</h1>

      <input
      className=" w-full border-2 border-red-200 p-1.5 rounded-lg bg-blue-50 mb-2 mt-1.5"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)
    
         }
      />

      <select className=" w-20 border-2 border-red-200 p-1.5 rounded-lg bg-blue-50 mr-2 mb-2" value={from} onChange={(e) => setFrom(e.target.value)}>
        {Object.keys(currency).map((cur) => (
          <option value={cur} key={cur}>
            {cur}
          </option>
        ))}
      </select>

      <select className=" w-20 border-2 border-red-200 p-1.5 rounded-lg bg-blue-50" value={to} onChange={(e) => setTo(e.target.value)}>
        {Object.keys(currency).map((cur) => (
          <option value={cur} key={cur}>
            {cur}
          </option>
        ))}
      </select>

      <br />
      <p>
        {amount} {from} : {changeCurrency} {to}
      </p>
    </>
  );
}

export default CurrencyConverter;
