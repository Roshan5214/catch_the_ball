const r = require("raylib");

const create = (x, y, radius, startAngle, endAngle, segments, color) => {
    return { x, y, radius, startAngle, endAngle, segments, color };
};

const draw = ({ bucket }) => {
    const { radius, startAngle, endAngle, segments, color } = bucket;

    r.DrawCircleSector(bucket, radius, startAngle, endAngle, segments, color);
};

const moveLeft = ({ x }) => (x - 3 <= 50 ? x : x - 3);

const moveRight = ({ x }) => (x + 3 >= 350 ? x : x + 3);

const update = ({ bucket }, action) => {
    bucket.x = action(bucket);
};

module.exports = { create, draw, update, moveLeft, moveRight };
