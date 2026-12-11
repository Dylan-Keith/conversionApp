"use client";

import { useState } from "react";
import { constants } from "../constants"
import { equations } from "../equations"
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';
import "./equations.css";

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
                <option value="acceleration">{equations.acceleration.name}</option>
                <option value="force">{equations.force.name}</option>
                <option value="velocity">{equations.velocity.name}</option>
                <option value="centripitalAcceleration">{equations.centripetalAcceleration.name}</option>
            </select>

            {selectedEquation === "acceleration" && (
                <div>
                    <h2>{equations.acceleration.name}</h2>
                        <BlockMath math={equations.acceleration.equation} />
                </div>
            )}

            {selectedEquation === "force" && (
                <div>
                    <h2>{equations.force.name}</h2>
                    <BlockMath math={equations.force.equation} />
                </div>
            )}

            {selectedEquation === "velocity" && (
                <div>
                    <h2>{equations.velocity.name}</h2>
                    <BlockMath math={equations.velocity.equation(
                        equations.velocity.variables
                    )} />
                </div>
            )}

            {selectedEquation === "centripitalAcceleration" && (
                <div>
                    <h2>{equations.centripetalAcceleration.name}</h2>
                    <BlockMath math={equations.centripetalAcceleration.equation(
                        equations.centripetalAcceleration.variables
                    )} />
                </div>
            )}

        <button
            onClick={() => window.open(
                "/base",
                "BaseWindow",
                "width=600,height=500"
            )}
        >
            Unit Conversions</button>
        </div>
    );
}