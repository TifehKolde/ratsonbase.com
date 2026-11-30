"use client";

import { useState } from "react";

const countries = [
  { name: "Nigeria", code: "+234", flag: "🇳🇬" },
  { name: "United States", code: "+1", flag: "🇺🇸" },
  { name: "United Kingdom", code: "+44", flag: "🇬🇧" },
  { name: "Canada", code: "+1", flag: "🇨🇦" },
  { name: "Ghana", code: "+233", flag: "🇬🇭" },
  { name: "South Africa", code: "+27", flag: "🇿🇦" },
  { name: "Kenya", code: "+254", flag: "🇰🇪" },
  { name: "United Arab Emirates", code: "+971", flag: "🇦🇪" },
  { name: "India", code: "+91", flag: "🇮🇳" },
  { name: "Australia", code: "+61", flag: "🇦🇺" },
  { name: "Germany", code: "+49", flag: "🇩🇪" },
  { name: "France", code: "+33", flag: "🇫🇷" },
];

export function InternationalPhoneInput({ required = false }: { required?: boolean }) {
  const [countryCode, setCountryCode] = useState("+234");
  const [number, setNumber] = useState("");
  const digits = number.replace(/\D/g, "");
  const fullNumber = digits ? countryCode + digits.replace(/^0+/, "") : "";

  return (
    <div>
      <div className="flex overflow-hidden rounded-xl border border-slate-200 bg-white transition focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/10">
        <label className="flex shrink-0 items-center gap-1.5 border-r border-slate-200 bg-slate-50 px-3">
          <span aria-hidden="true">{countries.find((country) => country.code === countryCode)?.flag || "🌐"}</span>
          <select aria-label="Country calling code" value={countryCode} onChange={(event) => setCountryCode(event.target.value)} className="max-w-[94px] bg-transparent py-3 text-sm font-medium text-slate-700 outline-none">
            {countries.map((country, index) => <option key={country.name} value={country.code}>{country.name} ({country.code})</option>)}
          </select>
        </label>
        <input type="tel" inputMode="tel" autoComplete="tel-national" required={required} value={number} onChange={(event) => setNumber(event.target.value)} placeholder="Phone number" aria-label="Phone number" className="min-w-0 flex-1 px-4 py-3 text-sm font-normal text-slate-800 outline-none placeholder:text-slate-400"/>
      </div>
      <input type="hidden" name="phone" value={fullNumber}/>
      <p className="mt-1.5 text-xs font-normal text-slate-400">Select your country and enter your number.</p>
    </div>
  );
}
