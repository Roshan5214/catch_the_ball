const r = require("raylib");

const create = (x, y) => ({
    x,
    y,
    radius: 10,
    color: { r: 6, g: 214, b: 160, a: 255 },
});

const draw = ({ balls }) => {
    balls.forEach((ball) => r.DrawCircleV(ball, ball.radius, ball.color));
};

const dropBall = (balls) => {
    const x = r.GetRandomValue(100, 300);
    const y = -5;
    const newBall = create(x, y);

    return [...balls, newBall];
};

const shouldABallBeDropped = (gap, { y = 0 }) => gap - y <= 0;

const hasBallLeftScreen = ([{ y, radius }], { HEIGHT: screenHeight }) =>
    y - radius > screenHeight;

const update = (world) => {
    const { balls, screen, gap, ballVelocity } = world;

    balls.forEach((ball) => (ball.y += ballVelocity));

    if (shouldABallBeDropped(gap.next, balls.at(-1))) {
        world.balls = dropBall(balls);
        gap.next = r.GetRandomValue(gap.min, gap.max);
    }

    if (hasBallLeftScreen(balls, screen)) {
        balls.shift();
        world.ballsFallDown--;
    }

    return world;
};

module.exports = { create, draw, update };
