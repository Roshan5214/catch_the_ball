const { collision } = require("./collision");

const test = (message, expected, input) => {
    const [circle, semiCircle] = input;
    const actual = collision(circle, semiCircle);
    const isPassed = actual === expected ? "✅" : "❌";
    console.log(`${isPassed} | ${message}`);
};

test("Simple circle far from semi circle", false, [
    { x: 50, radius: 10 },
    { x: 300 },
]);
test("Circle intersected with semi circle", true, [
    { x: 300, radius: 10 },
    { x: 300 },
]);
test("Circle just above the semi circle", false, [
    { x: 289, radius: 10 },
    { x: 300 },
]);
test("Circle immersed into semi circle", true, [
    { x: 310, radius: 10 },
    { x: 300 },
]);
