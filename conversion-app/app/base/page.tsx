
"use client";

import "./base.css";
import { useState } from "react";
import type { FormEvent } from "react";
import { units, prefix, calculate, timeUnits, distanceUnits } from "../fullUnit";

export default function Base() {

    const [category, setCategory] = useState("");

    // Time
    const [timeUnit, setTimeUnit] = useState("Base");
    const [timeValue, setTimeValue] = useState("");
    const [convertedTime, setConvertedTime] = useState<number | null>(null);

    // Distance
    const [distanceValue, setDistanceValue] = useState("");
    const [distanceUnit, setDistanceUnit] = useState("Base");
    const [distanceCategory, setDistanceCategory] = useState("meter");
    const [targetUnit, setTargetUnit] = useState("c");
    const [convertedDistance, setConvertedDistance] = useState<number | null>(null);

    // ROC
    const [rocResult, setRocResult] = useState<number | null>(null);

    function calculateRoc() {
        if (
            convertedDistance === null ||
            convertedTime === null ||
            convertedTime === 0
        ) {
            return;
        }

        setRocResult(convertedDistance / convertedTime);
    }

    function handleCalculate(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (category === "Time") {

            if (timeValue === "") return;

            const answer = calculate(
                timeValue,
                "Base",
                timeUnit,
                timeUnits
            );

            setConvertedTime(answer);
        }

        else if (category === "Distance") {

            if (distanceValue === "") return;

            const answer = calculate(
                distanceValue,
                "Base",
                targetUnit,
                distanceUnits
            );

            setConvertedDistance(answer);
        }
    }

    return (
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

                    {/* TIME */}

                    {category === "Time" && (
                        <form onSubmit={handleCalculate}>
                            <h2>Time Conversion</h2>

                            <label>Enter your value:</label>

                            <input
                                type="number"
                                value={timeValue}
                                onChange={(e) => setTimeValue(e.target.value)}
                            />

                            <label>Convert from:</label>

                            <select value="seconds" disabled>
                                <option value="seconds">Seconds (Base)</option>
                            </select>

                            <label>Convert to:</label>

                            <select
                                value={timeUnit}
                                onChange={(e) => setTimeUnit(e.target.value)}
                            >
                                {Object.keys(timeUnits).map((unit) => (
                                    <option key={unit} value={unit}>
                                        {unit}
                                    </option>
                                ))}
                            </select>

                            <button type="submit">Calculate</button>

                            {convertedTime !== null && (
                                <p>Converted Time: {convertedTime}</p>
                            )}

                        </form>
                    )}

                    {/* DISTANCE */}

                    {category === "Distance" && (
                        <form onSubmit={handleCalculate}>
                            <h2>Distance Conversion Options</h2>

                            <label>Which value do you need:</label>

                            <select
                                id="mainUnit"
                                value={distanceCategory}
                                onChange={(e) => setDistanceCategory(e.target.value)}
                            >
                                <option value="meter">Meters</option>
                                <option value="imperial">Imperial</option>
                                <option value="nautical">Nautical Units</option>
                            </select>

                            <label>Enter your value:</label>

                            <input
                                type="number"
                                value={distanceValue}
                                onChange={(e) => setDistanceValue(e.target.value)}
                            />

                            <label>Convert from:</label>

                            <select
                                value={distanceUnit}
                                onChange={(e) => setDistanceUnit(e.target.value)}
                            >
                                <option value="Base">Base (meters)</option>
                            </select>

                            <label>Convert to:</label>

                            <select
                                value={targetUnit}
                                onChange={(e) => setTargetUnit(e.target.value)}
                            >
                                {(Object.keys(distanceUnits) as Array<keyof typeof distanceUnits>).map((unit) => (
                                    <option key={unit} value={unit}>
                                        {prefix[unit] || "Base"}
                                    </option>
                                ))}
                            </select>

                            <button type="submit">Calculate</button>

                            {convertedDistance !== null && (
                                <p>Converted Distance: {convertedDistance}</p>
                            )}

                        </form>
                    )}

                    {/* RATE OF CHANGE */}

                    {category === "ROC" && (
                        <>
                            <h2>ROC Conversion Options</h2>

                            <p>Converted Distance: {convertedDistance}</p>

                            <p>Converted Time: {convertedTime}</p>

                            <button onClick={calculateRoc}>
                                Calculate ROC
                            </button>

                            {rocResult !== null && (
                                <p>
                                    Your Rate: {rocResult}
                                </p>
                            )}
                        </>
                    )}

                    {/* TEMPERATURE */}

                    {category === "Temperature" && (
                        <h2>Temperature Conversion Options</h2>
                    )}

                    {category === "Weight" && (
                        <h2>Weight Conversion Options</h2>
                    )}

                    {category === "Equations" && (
                        <h2>Equations</h2>
                    )}

                </div>
            </main>
        </div>
    );
}
