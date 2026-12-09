const r = require("raylib");
const {
    create: createBall,
    update: updateBalls,
    draw: drawBalls,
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

    return {
        screen,
        balls,
        bucket,
        gameState: { isGameOver: false, score: 0, lives: 3 },
        gap: { min: 150, max: 200, current: 160 },
        bgColor: { r: 23, g: 26, b: 53, a: 255 },
    };
};

const update = (world) => {
    const { gameState } = world;

    if (gameState.isGameOver) return;

    updateBalls(world);

    if (gameState.lives === 0) gameState.isGameOver = true;

    if (r.IsKeyDown(r.KEY_LEFT)) updateBucket(world, moveLeft);
    if (r.IsKeyDown(r.KEY_RIGHT)) updateBucket(world, moveRight);

    if (didBallFallInBucket(world.balls[0], world.bucket)) {
        gameState.score += 1;
        world.balls.shift();
    }
};

const drawScore = (score) => {
    r.DrawText(`SCORE: ${score}`, 250, 30, 20, {
        r: 255,
        g: 255,
        b: 255,
        a: 255,
    });
};

const drawGameOver = () => {
    r.DrawText("GAME OVER!!!", 50, 100, 40, { r: 255, g: 77, b: 109, a: 255 });
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(world.bgColor);

    drawBalls(world.balls);
    drawBucket(world.bucket);

    drawScore(world.gameState.score);
    if (world.gameState.isGameOver) drawGameOver();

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
