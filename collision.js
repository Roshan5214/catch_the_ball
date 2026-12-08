const didBallFallInBucket = (ball, bucket) =>
    ball.y - ball.radius >= bucket.y &&
    ball.x - ball.radius >= bucket.x - bucket.radius &&
    ball.x + ball.radius <= bucket.x + bucket.radius &&
    ball.y + ball.radius <= bucket.y + bucket.radius;

module.exports = { didBallFallInBucket };
