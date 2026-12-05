const createError = require("http-errors");
const { expressjwt } = require("express-jwt");

function getJwtSecret() {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw createError(500, "Authentication is missing JWT_SECRET.");
    }

    return secret;
}

const requireSignin = expressjwt({
    secret: getJwtSecret,
    algorithms: ["HS256"]
});

module.exports = requireSignin;
module.exports.getJwtSecret = getJwtSecret;
