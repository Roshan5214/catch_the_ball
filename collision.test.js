const { didBallFallInBucket } = require("./collision");

const test = (message, expected, input) => {
    const [ball, bucket] = input;
    const actual = didBallFallInBucket(ball, bucket);
    const isPassed = actual === expected ? "✅" : "❌";
    console.log(`${isPassed} | ${message}`);
};

test("Ball fell in the bucket", true, [
    { x: 350, y: 360, radius: 10 },
    { x: 350, y: 350, radius: 50 },
]);
test("Ball fell out of the bucket", false, [
    { x: 300, y: 360, radius: 10 },
    { x: 350, y: 350, radius: 50 },
]);
test("Ball is about to fall in the bucket", false, [
    { x: 350, y: 350, radius: 10 },
    { x: 350, y: 350, radius: 50 },
]);
test("Ball is in air", false, [
    { x: 350, y: 200, radius: 10 },
    { x: 350, y: 350, radius: 50 },
]);
test("Ball is under the bucket", false, [
    { x: 350, y: 450, radius: 10 },
    { x: 350, y: 350, radius: 50 },
]);
