"use client";

import { useState } from "react";
import { constants } from "../constants"
import { equations } from "../equations"
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

export default function Equation() {

    const [selectedConstants, setSelectedConstants] = useState<string[]>([]);
    const [selectedEquation, setSelectedEquation] = useState("");

    return (
        <div id="constants">
            <h1>List of typical constants:</h1>

            <label>Choose any number of constants you need:</label>

            <select
                multiple
                value={selectedConstants}
                onChange={(e) => {
                    setSelectedConstants(
                        Array.from(e.target.selectedOptions, option => option.value)
                    );
                }}
            >
                <option value="planck">
                    {constants.planck.name}: {constants.planck.symbol} =
                    {constants.planck.value} {constants.planck.unit}
                </option>

                <option value="speedOfLight">
                    {constants.speedOfLight.name}: {constants.speedOfLight.symbol} =
                    {constants.speedOfLight.value} {constants.speedOfLight.unit}
                </option>
            </select>

            <label>Which equation would you like to use?</label>

            <select
                value={selectedEquation}
                onChange={(e) => setSelectedEquation(e.target.value)}
            >
                <option value="">Choose an equation</option>

                <option value="acceleration">
                    {equations.acceleration.name}
                </option>
            </select>

            {selectedEquation === "acceleration" && (
                <div>
                    <h2>{equations.acceleration.name}</h2>

                    <p>
                        <BlockMath math={equations.acceleration.equation} />
                    </p>
                </div>
            )}

        <button >Unit Conversions</button>
        </div>
    );
}