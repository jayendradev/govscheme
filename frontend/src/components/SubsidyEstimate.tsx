"use client";

import { useMemo, useState } from "react";

import type { SubsidyBand } from "@/lib/i18n-pack";

type Props = {
  options: SubsidyBand[];
  amountLabel: string;
  resultLabel: string;
  note: string;
};

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function SubsidyEstimate({ options, amountLabel, resultLabel, note }: Props) {
  const [amount, setAmount] = useState("");
  const [bandId, setBandId] = useState(options[0]?.id ?? "");
  const band = options.find((item) => item.id === bandId) ?? options[0];
  const estimate = useMemo(() => {
    const loan = Number(amount.replace(/,/g, ""));
    if (!band || !Number.isFinite(loan) || loan <= 0) return 0;
    return Math.min(Math.round(loan * band.rate), band.cap);
  }, [amount, band]);

  if (!band) return null;

  return (
    <form className="yb-estimate" onSubmit={(event) => event.preventDefault()}>
      <p className="yb-estimate-result">
        <span>{resultLabel}</span>
        <strong>{money.format(estimate)}</strong>
      </p>
      <label htmlFor="loan-amount">{amountLabel}</label>
      <input
        id="loan-amount"
        inputMode="numeric"
        value={amount}
        placeholder="200000"
        onChange={(event) => setAmount(event.target.value)}
      />
      <fieldset>
        <legend className="visually-hidden">{resultLabel}</legend>
        {options.map((option) => (
          <label key={option.id}>
            <input
              type="radio"
              name="subsidy-band"
              value={option.id}
              checked={option.id === band.id}
              onChange={() => setBandId(option.id)}
            />
            {option.label}
          </label>
        ))}
      </fieldset>
      <p className="yb-meta mb-0">{note}</p>
    </form>
  );
}
