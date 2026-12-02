const r = require("raylib");

const running = () => {
    return !r.WindowShouldClose();
};

const setup = () => {
    const [WIDTH, HEIGHT, TITLE, FPS] = [400, 400, "CATCH THE BALL", 60];

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    return { screen: { WIDTH, HEIGHT, TITLE, FPS } };
};

const update = (world) => {};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    r.DrawRectangle(10, 10, 100, 100, r.YELLOW);

    r.EndDrawing();
};

const teardown = () => {
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
