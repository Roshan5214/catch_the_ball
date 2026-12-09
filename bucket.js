const r = require("raylib");

const create = () => {
    return {
        x: r.GetRandomValue(50, 350),
        y: 350,
        radius: 50,
        startAngle: 270,
        endAngle: 450,
        segments: 20,
        color: { r: 52, g: 58, b: 101, a: 255 },
        velocity: 3,
    };
};

const draw = (bucket) => {
    const { radius, startAngle, endAngle, segments, color } = bucket;

    r.DrawCircleSector(bucket, radius, startAngle, endAngle, segments, color);
};

const moveLeft = ({ x, radius, velocity }) =>
    x - velocity <= 0 + radius ? x : x - velocity;

const moveRight = ({ x, radius, velocity }, { width: screenWidth }) =>
    x + velocity >= screenWidth - radius ? x : x + velocity;

const update = ({ bucket, screen }, action) => {
    bucket.x = action(bucket, screen);
};

module.exports = { create, draw, update, moveLeft, moveRight };
