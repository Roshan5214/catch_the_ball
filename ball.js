const r = require("raylib");

const create = () => ({
    x: r.GetRandomValue(100, 300),
    y: -5,
    radius: 10,
    color: { r: 6, g: 214, b: 160, a: 255 },
    velocity: 3,
});

const drawBall = (ball) => r.DrawCircleV(ball, ball.radius, ball.color);

const draw = (balls) => balls.forEach(drawBall);

const addNewBall = (balls) => {
    const newBall = create();

    return [...balls, newBall];
};

const shouldCreateABall = (ballSpacing, { y = 0 }) => ballSpacing - y <= 0;

const hasBallLeftScreen = ([ball], { height: screenHeight }) =>
    ball.y - ball.radius > screenHeight;

const createNextBallPosition = (ballSpacing) =>
    (ballSpacing.current = r.GetRandomValue(ballSpacing.min, ballSpacing.max));

const updateBall = (ball) => (ball.y += ball.velocity);

const update = (world) => {
    const { balls, screen, ballSpacing, gameState } = world;

    balls.forEach(updateBall);

    if (shouldCreateABall(ballSpacing.current, balls.at(-1))) {
        world.balls = addNewBall(balls);
        createNextBallPosition(ballSpacing);
    }

    if (hasBallLeftScreen(balls, screen)) {
        balls.shift();
        gameState.lives.pop();
    }

    return world;
};

const removeBall = (balls) => balls.shift();

module.exports = { create, draw, update, removeBall };
