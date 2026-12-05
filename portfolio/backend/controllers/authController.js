const argon2 = require("argon2");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const { getJwtSecret } = require("../middleware/requireSignin");

exports.signin = async (req, res, next) => {
    try {
        const { email, password } = req.body ?? {};
        if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
            return res.status(400).json({ success: false, message: "Enter your email and password." });
        }

        const user = await User.findOne({ email: email.trim() })
            .collation({ locale: "en", strength: 2 })
            .select("+passwordHash");

        if (!user?.passwordHash || !(await argon2.verify(user.passwordHash, password))) {
            return res.status(401).json({ success: false, message: "Email or password is incorrect." });
        }

        const expires = Math.floor(Date.now() / 1000) + 60 * 60;
        const token = jwt.sign(
            { sub: user.id, exp: expires },
            getJwtSecret(),
            { algorithm: "HS256" }
        );

        return res.json({ success: true, data: { token, expiresAt: expires * 1000 } });
    } catch (err) {
        next(err);
    }
};
