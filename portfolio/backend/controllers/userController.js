const User = require("../models/user");
const argon2 = require("argon2");
const createError = require("http-errors");

async function userFields(body, isNew = false) {
    const fields = {};
    for (const field of ["firstname", "lastname", "email"]) {
        if (isNew || Object.hasOwn(body, field)) {
            if (typeof body[field] !== "string" || !body[field].trim()) {
                throw createError(400, "First name, last name, and email are required.");
            }
            fields[field] = body[field].trim();
        }
    }

    if (fields.email) {
        fields.email = fields.email.toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
            throw createError(400, "Enter a valid email address.");
        }
    }

    if (isNew || (Object.hasOwn(body, "password") && body.password !== "")) {
        if (typeof body.password !== "string" || !body.password.trim()) {
            throw createError(400, "Enter a password.");
        }
        fields.passwordHash = await argon2.hash(body.password);
    }

    return fields;
}

function userWriteError(err) {
    return err.code === 11000 ? createError(409, "That email address is already in use.") : err;
}

exports.add = async (req, res, next) => {
    try {
        const fields = await userFields(req.body ?? {}, true);
        const user = await User.create({ ...fields, created: new Date() });

        res.status(201).json({
            success: true,
            message: "user added successfully.",
            data: {
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                created: user.created,
                updated: user.updated,
                id: user._id.toString()
            }
        });
    } catch (err) {
        next(userWriteError(err));
    }
};

exports.getAll = async (req, res, next) => {
    try {
        const users = await User.find();

        res.status(200).json({
            success: true,
            message: "users list retrieved successfully.",
            data: users.map((user) => ({
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                created: user.created,
                updated: user.updated,
                id: user._id.toString()
            }))
        });
    } catch (err) {
        next(err);
    }
};

exports.getByID = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "user not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "user retrieved successfully.",
            data: {
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                created: user.created,
                updated: user.updated,
                id: user._id.toString()
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.update = async (req, res, next) => {
    try {
        const fields = await userFields(req.body ?? {});
        const update = { $set: { ...fields, updated: new Date() } };

        if (fields.passwordHash) {
            update.$unset = { password: "" };
        }

        const user = await User.findByIdAndUpdate(req.params.id, update, {
            runValidators: true,
            // The old password field is intentionally removed from legacy records.
            strict: false
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "user not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "user updated successfully."
        });
    } catch (err) {
        next(userWriteError(err));
    }
};

exports.remove = async (req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "user not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "user deleted successfully."
        });
    } catch (err) {
        next(err);
    }
};