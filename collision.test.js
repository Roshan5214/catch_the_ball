const assert = require("node:assert");
const { describe, it } = require("node:test");
const { didBallFallInBucket } = require("./collision");

describe("Did ball fall in bucket", () => {
    it("Ball fell in the bucket", () => {
        assert.strictEqual(
            didBallFallInBucket(
                { x: 350, y: 360, radius: 10 },
                { x: 350, y: 350, radius: 50 },
            ),
            true,
        );
    });
    it("Ball fell out of the bucket", () => {
        assert.strictEqual(
            didBallFallInBucket(
                { x: 300, y: 360, radius: 10 },
                { x: 350, y: 350, radius: 50 },
            ),
            false,
        );
    });
    it("Ball is about to fall in the bucket", () => {
        assert.strictEqual(
            didBallFallInBucket(
                { x: 350, y: 350, radius: 10 },
                { x: 350, y: 350, radius: 50 },
            ),
            false,
        );
    });
    it("Ball is in air", () => {
        assert.strictEqual(
            didBallFallInBucket(
                { x: 350, y: 200, radius: 10 },
                { x: 350, y: 350, radius: 50 },
            ),
            false,
        );
    });
    it("Ball is under the bucket", () => {
        assert.strictEqual(
            didBallFallInBucket(
                { x: 350, y: 450, radius: 10 },
                { x: 350, y: 350, radius: 50 },
            ),
            false,
        );
    });
});
