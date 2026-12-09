const r = require("raylib");
const {
    create: createBall,
    update: updateBalls,
    draw: drawBalls,
    removeBall,
} = require("./ball");
const {
    create: createBucket,
    draw: drawBucket,
    update: updateBucket,
    moveLeft,
    moveRight,
} = require("./bucket");
const { didBallFallInBucket } = require("./collision");

const running = () => !r.WindowShouldClose();

const setup = () => {
    const screen = {
        width: 400,
        height: 400,
        title: "CATCH THE BALL",
        fps: 60,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.fps);

    const balls = [createBall()];

    const bucket = createBucket();

    const lives = [
        { x: 275, y: 15, radius: 5, color: r.RED },
        { x: 295, y: 15, radius: 5, color: r.RED },
        { x: 315, y: 15, radius: 5, color: r.RED },
    ];

    return {
        screen,
        balls,
        bucket,
        gameState: { isGameOver: false, score: 0, lives },
        ballSpacing: { min: 150, max: 200, current: 160 },
        bgColor: { r: 23, g: 26, b: 53, a: 255 },
    };
};

const update = (world) => {
    const { gameState } = world;

    if (gameState.isGameOver) return;

    updateBalls(world);

    if (gameState.lives.length === 0) gameState.isGameOver = true;

    if (r.IsKeyDown(r.KEY_LEFT)) updateBucket(world, moveLeft);
    if (r.IsKeyDown(r.KEY_RIGHT)) updateBucket(world, moveRight);

    if (didBallFallInBucket(world.balls[0], world.bucket)) {
        gameState.score += 1;
        removeBall(world.balls);
    }
};

const drawScore = (score) => {
    const scoreColor = { r: 255, g: 255, b: 255, a: 255 };
    r.DrawText(`SCORE: ${score}`, 270, 30, 20, scoreColor);
};

const drawGameOver = () => {
    const gameOverColor = { r: 255, g: 77, b: 109, a: 255 };
    r.DrawText("GAME OVER!!!", 50, 100, 40, gameOverColor);
};

const drawLives = (lives) =>
    lives.forEach((life) => r.DrawCircleV(life, life.radius, life.color));

const draw = (world) => {
    const { gameState } = world;

    r.BeginDrawing();
    r.ClearBackground(world.bgColor);

    drawBalls(world.balls);
    drawBucket(world.bucket);
    drawScore(gameState.score);
    drawLives(gameState.lives);

    if (gameState.isGameOver) drawGameOver();

    r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
