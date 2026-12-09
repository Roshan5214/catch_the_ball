const r = require("raylib");

const create = () => ({
    x: r.GetRandomValue(100, 300),
    y: -5,
    radius: 10,
    color: { r: 6, g: 214, b: 160, a: 255 },
    velocity: 3,
});

const draw = (balls) => {
    balls.forEach((ball) => r.DrawCircleV(ball, ball.radius, ball.color));
};

const dropBall = (balls) => {
    const newBall = create();

    return [...balls, newBall];
};

const shouldABallBeDropped = (gap, { y = 0 }) => gap - y <= 0;

const hasBallLeftScreen = ([ball], { height: screenHeight }) =>
    ball.y - ball.radius > screenHeight;

const update = (world) => {
    const { balls, screen, gap, gameState } = world;

    balls.forEach((ball) => (ball.y += ball.velocity));

    if (shouldABallBeDropped(gap.current, balls.at(-1))) {
        world.balls = dropBall(balls);
        gap.current = r.GetRandomValue(gap.min, gap.max);
    }

    if (hasBallLeftScreen(balls, screen)) {
        balls.shift();
        gameState.lives--;
    }

    return world;
};

module.exports = { create, draw, update };
