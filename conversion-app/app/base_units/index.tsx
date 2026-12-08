import { fullUnit } from "react";


export default function Base() {
    const [units, prefix] = fullUnit("");


function calculate(e) {
    e.preventDefault();
    alert("You entered: " + value);
}

function option(){

}

return(
    <div>
        <main>
            <h1>Basic unit conversion</h1>

            <nav>
                <ul>
                    <li>Time
                        <ul>
                            <li>
                                Seconds
                            </li>
                        </ul>
                    </li>
                </ul>
            </nav>

        <form onSubmit={calculate}>
            <label htmlFor=""></label>
            <input type="number"/> 
        </form>

        </main>
    </div>
);
}