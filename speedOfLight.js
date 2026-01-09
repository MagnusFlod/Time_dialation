let help_string = process.argv[2];
console.log(process.argv[1]);
console.log(process.argv[2]);
console.log(process.argv[3]);
if (help_string === "-help")
    {
        console.log(" program to calculate time dislation. First arg: <percentage of light speed> Second arg: <reference speed FIXME: ad better comment>");
        return;
    }

const percentOfLightSpeed = Number(process.argv[2]);
if (isNaN(percentOfLightSpeed)) {
  console.error("Please provide a number, e.g: node speedoflight.js 98");
  process.exit(1);
}

let spaceShipTime = Number(process.argv[3]);
if (isNaN(percentOfLightSpeed)) {
  console.error("Please provide a number, e.g: node speedoflight.js 98");
  process.exit(1);
}



const speedOfLight = 299792458;


let velocity = (percentOfLightSpeed / 100) * speedOfLight;


let timeDilationOnEarth = spaceShipTime / Math.sqrt(1 - (velocity ** 2) / (speedOfLight ** 2));


console.log("Timedialation:", timeDilationOnEarth, "Total time including time-dialation");

// This program calculates how much time passes on Earth while a given amount of time passes onboard a spacecraft moving at a chosen percentage of the speed of light

// This represents 1 year of proper time as experienced by the pilot onboard the spacecraft

// If the pilot experiences 1 year onboard while traveling at e.g. 98% of the speed of light, several years will pass on Earth due to time dilation

// A stationary observer on Earth will measure that the spacecraft has been traveling for many years
// Even though the pilot only experiences 1 year onboard at 98% of the speed of light
// From Earth's frame, the spacecraft's clock runs much slower
let timeDialationInSpaceCraft = timeDilationOnEarth * Math.sqrt(1 - (velocity ** 2) / (speedOfLight ** 2));

console.log("Timedialation in spacecraft: ", timeDialationInSpaceCraft, "Time passed inside spacecraft in relation to one year on earth");
