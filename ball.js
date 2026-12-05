const r = require("raylib");

const create = (x, y, radius, color) => ({ x, y, radius, color });

const draw = (world) => {
    const { balls } = world;

    balls.forEach((ball) => r.DrawCircleV(ball, ball.radius, ball.color));
};

const dropBall = ({ balls }, gap) => {
    const x = r.GetRandomValue(100, 300);
    const y = r.GetRandomValue(-10, 10);
    const radius = 10;

    balls.push(create(x, y, radius, r.RED));
};

const shouldABallBeDropped = (gap, [{ y }]) => gap - y < 0 && gap - y > -15;

const hasBallLeftScreen = ([{ y, radius }], { HEIGHT: screenHeight }) =>
    y - radius > screenHeight;

const update = (world) => {
    const { balls, screen } = world;
    const gap = r.GetRandomValue(100, 150);

    balls.forEach((ball) => (ball.y += 3));

    if (shouldABallBeDropped(gap, world.balls.toReversed())) {
        dropBall(world, gap);
    }

    if (hasBallLeftScreen(balls, screen)) {
        balls.shift();
    }
};

module.exports = { create, draw, update };
