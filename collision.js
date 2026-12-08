const collision = (circle, semicircle) =>
    circle.x + circle.radius >= semicircle.x;

module.exports = { collision };
