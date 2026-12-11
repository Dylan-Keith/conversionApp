import { Average } from "next/font/google";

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
    },

    force: {
            name: "Force",
            symbol: "\\vec{F}_{net}",
            variables: {
                acceleration: "\\vec{a}",
                mass: "m",
                force: "\\vec{F_net}"
        },
        equation: "\\overrightarrow{F}_{net} = m\\overrightarrow{a}"
    },

    velocity: {
        name: "Velocity",
        symbol: "\\overrightarrow{v}_{avg}",
        variables:{
            averageVelocity: "\\overrightarrow{v}_{avg}",
            displacement: "\\Delta \\overrightarrow{r}",
            timeInterval: "\\Delta t"
        },
        equation: (variables) =>
            `${variables.averageVelocity} =
                \\frac{${variables.displacement}}{${variables.timeInterval}}`
    },

    centripetalAcceleration: {
        name: "Centripetal Acceleration",
        symbol: "a_c",

        variables: {
            centAcc: "a_c",
            centVel: "v^2",
            centDisp: "r"
        },

        equation: (variables) =>
            `${variables.centAcc} =
                \\frac{${variables.centVel}}{${variables.centDisp}}`
    }
};

export function calculateAcceleration(initialVelocity, finalVelocity, time) {
    return (finalVelocity - initialVelocity) / time;
}