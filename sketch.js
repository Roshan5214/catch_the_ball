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
    const [WIDTH, HEIGHT, TITLE, FPS] = [400, 400, "CATCH THE BALL", 60];

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    const ballX = r.GetRandomValue(100, 300);
    const ballY = -5;
    const balls = [createBall(ballX, ballY)];

    const bucket = createBucket(50, 350);

    return {
        screen: { WIDTH, HEIGHT, TITLE, FPS },
        balls,
        bucket,
        isGameOver: false,
        score: 0,
        ballsFallDown: 3,
        gap: { min: 150, max: 200, next: 160 },
        ballVelocity: 3,
    };
};

const update = (world) => {
    if (world.isGameOver) return;

    updateBalls(world);

    if (world.ballsFallDown === 0) world.isGameOver = true;

    if (r.IsKeyDown(r.KEY_LEFT)) updateBucket(world, moveLeft);
    if (r.IsKeyDown(r.KEY_RIGHT)) updateBucket(world, moveRight);

    if (didBallFallInBucket(world.balls[0], world.bucket)) {
        world.score += 1;
        world.balls.shift();
    }
};

const drawScore = (score) => {
    r.DrawText(`SCORE: ${score}`, 250, 30, 20, r.RED);
};

const drawGameOver = () => {
    r.DrawText("GAME OVER!!!", 50, 100, 40, r.YELLOW);
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawBalls(world);
    drawBucket(world);

    drawScore(world.score);
    if (world.isGameOver) drawGameOver();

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
