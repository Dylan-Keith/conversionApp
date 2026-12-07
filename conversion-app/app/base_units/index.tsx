import { units, prefix } from "../full.unit";


export default function Base() {
return(
    <div>
        <main>
            <h1>Basic unit conversion</h1>

            <nav>
                <ul>
                    <li>Time
                        <ul>
                            <li>
                                <button onClick={() => alert}>Seconds</button>
                            </li>
                        </ul>
                    </li>
                </ul>
            </nav>

        </main>
    </div>
);
}