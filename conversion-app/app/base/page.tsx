"use client";

import "./base.css";
import { useState } from "react";
import type { FormEvent } from "react";
import { units, prefix, calculate } from "../fullUnit";


export default function Base() {

    const [category, setCategory] = useState("");
    const [value, setValue] = useState("");
    const [originalUnit, setOriginalUnit] = useState("Base");
    const [targetUnit, setTargetUnit] = useState("c");
    const [result, setResult] = useState<number | null>(null);

    function handleCalculate(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const answer = calculate(value, originalUnit, targetUnit);
        setResult(answer);
    }

return(
    <div>
        <main>
            <h1>Basic unit conversion</h1>

            <nav>
                <ul className="nav-menu">
                    <li>
                        <button onClick={() => setCategory("Time")}>
                            Time
                        </button>
                    </li>
                    <li>
                        <button onClick={() => setCategory("Distance")}>
                            Distance
                        </button>
                    </li>
                    <li>
                        <button onClick={() => setCategory("ROC")}>
                            ROC
                        </button>
                    </li>
                    <li>
                        <button onClick={() => setCategory("Temperature")}>
                            Temperature
                        </button>
                    </li>
                </ul>
            </nav>

        {/* User Options */}

        <div id="user_options">
            {category === "" && (
            <p>Select a conversion category</p>
            )}

            {category === "Time" && (
                <form onSubmit={handleCalculate}>
                    <h2>Time Conversion</h2>
                    <label>Enter your value:</label>
                    <input
                        type="number"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                    />

                    <label>Convert from:</label>
                    <select
                        value={originalUnit}
                        onChange={(e) => setOriginalUnit(e.target.value)}>
                            <option value="Base">Base (seconds)</option>
                        </select>

                    <label>Convert to:</label>
                    <select
                        value={targetUnit}
                        onChange={(e) => setTargetUnit(e.target.value)}>
                            {(Object.keys(units) as Array<keyof typeof units>).map((unit) => (
                                <option key={unit} value={unit}>
                                    {prefix[unit] || "Base"}
                                </option>
                            ))}
                        </select>

                    <button type="submit">Calculate</button>

                    {result !== null && (
                        <p>Result: {result}</p>
                    )}

                </form>
            )}

            {category === "Distance" && (
                <h2>Distance Conversion Options</h2>
            )}

            {category === "ROC" && (
                <h2>ROC Conversion Options</h2>
            )}

            {category === "Temperature" && (
                <h2>Temperature Conversion Options</h2>
            )}
        </div>
        </main>
    </div>
);
}