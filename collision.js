const collision = (circle, semiCircle) =>
    circle.y - circle.radius >= semiCircle.y &&
    circle.x - circle.radius >= semiCircle.x - semiCircle.radius &&
    circle.x + circle.radius <= semiCircle.x + semiCircle.radius;

module.exports = { collision };
