"use client";

import "./base.css";
import { useState } from "react";
import type { FormEvent } from "react";
import { units, prefix, calculate } from "../fullUnit";

function convertTime(seconds: number, targetUnit: string): number {

    switch(targetUnit) {
        case "seconds":
            return seconds;
        case "minutes":
            return seconds / 60;
        case "hours":
            return seconds / 3600;
        case "days":
            return seconds / 86400;
        default:
            return seconds;
    }
}

export default function Base() {

    const [category, setCategory] = useState("");
    const [value, setValue] = useState("");
    const [timeUnit, setTimeUnit] = useState("seconds")
    const [distanceUnit, setDistanceUnit] = useState("meters");
    const [originalUnit, setOriginalUnit] = useState("Base");
    const [targetUnit, setTargetUnit] = useState("c");
    const [result, setResult] = useState<number | null>(null);

    function handleCalculate(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        let answer: number;

        if (category === "Time") {
            answer = convertTime(Number(value), targetUnit);
        } else{
            answer = calculate(value, originalUnit, targetUnit);
        }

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
                    <label>Which value do you need:</label>
                    <select
                        id="mainUnit"
                        value={timeUnit}
                        onChange={(e) => setTimeUnit(e.target.value)}
                    >
                        <option value="second" id="s">Seconds</option>
                        <option value="hour" id="hr">Hours</option>
                        <option value="minutes" id="min">Minutes</option>
                        <option value="day" id="day">Days</option>
                    </select>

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
                <form onSubmit={handleCalculate}>
                    <h2>Distance Conversion Options</h2>

                    <label>Which value do you need:</label>
                    <select
                        id="mainUnit"
                        value={distanceUnit}
                        onChange={(e) => setDistanceUnit(e.target.value)}
                    >

                        <option value="meter">Meters</option>
                        <option value="second" id="s">Imperial</option>
                        <option value="hour" id="hr">Nautical Units</option>

                    </select>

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
                            <option value="Base">Base (meters)</option>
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

            {category === "ROC" && (
                <>
                    <h2>ROC Conversion Options</h2>

                    <p>Distance: {distanceUnit}</p>

                    <p>Time: {timeUnit}</p>
                    
                    <p>
                        Your Rate: {distanceUnit} / {timeUnit}
                    </p>
                </>
            )}

            {category === "Temperature" && (
                <h2>Temperature Conversion Options</h2>
            )}

            {category === "Weight" && (
                <h2>Temperature Conversion Options</h2>
            )}

            {category === "Equations" && (
                <h2>Temperature Conversion Options</h2>
            )}
        </div>
        </main>
    </div>
);
}