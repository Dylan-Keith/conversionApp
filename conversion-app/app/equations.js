export const equations = {
    acceleration: {
        name: "Acceleration",
        symbol: "a",

        variables: {
            initialVelocity: "Vi",
            finalVelocity: "Vf",
            time: "t"
        },

        equation: "a = \\frac{V_f - V_i}{t}"
    }
};

export function calculateAcceleration(initialVelocity, finalVelocity, time) {
    return (finalVelocity - initialVelocity) / time;
}