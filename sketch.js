const r = require("raylib");
const {
    create: createBall,
    update: updateBalls,
    draw: drawBalls,
} = require("./ball");

const running = () => !r.WindowShouldClose();

const setup = () => {
    const [WIDTH, HEIGHT, TITLE, FPS] = [400, 400, "CATCH THE BALL", 60];

    const ballX = r.GetRandomValue(100, 300);
    const ballY = r.GetRandomValue(-10, 10);
    const ballRadius = 10;

    const balls = [createBall(ballX, ballY, ballRadius, r.RED)];

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    return { screen: { WIDTH, HEIGHT, TITLE, FPS }, balls };
};

const update = (world) => {
    updateBalls(world);
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawBalls(world);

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
