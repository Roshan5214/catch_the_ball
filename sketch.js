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
const { collision } = require("./collision");

const running = () => !r.WindowShouldClose();

const setup = () => {
    const [WIDTH, HEIGHT, TITLE, FPS] = [400, 400, "CATCH THE BALL", 60];

    const ballX = r.GetRandomValue(100, 300);
    const ballY = r.GetRandomValue(-10, 10);
    const ballRadius = 10;

    const balls = [createBall(ballX, ballY, ballRadius, r.RED)];

    const bucket = createBucket(50, 350, 50, 270, 450, 20, r.BLUE);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    return {
        screen: { WIDTH, HEIGHT, TITLE, FPS },
        balls,
        bucket,
        isGameOver: false,
        score: 0,
        ballsFallDown: 0,
    };
};

const update = (world) => {
    if (world.isGameOver) return;

    updateBalls(world);

    if (world.ballsFallDown >= 3) world.isGameOver = true;

    if (r.IsKeyPressed(r.KEY_LEFT) || r.IsKeyDown(r.KEY_LEFT))
        updateBucket(world, moveLeft);
    if (r.IsKeyPressed(r.KEY_RIGHT) || r.IsKeyDown(r.KEY_RIGHT))
        updateBucket(world, moveRight);

    if (collision(world.balls[0], world.bucket)) {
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
