const { HttpStatus } = require("../config/constants");

module.exports = (...roles) => {
    return async (request, response, next) => {
        try {
            if (!request.user) {
                return response.status(HttpStatus.UNAUTHORIZED).json({
                message: "Authentication required.",
                });
            }

            if (!roles.includes(request.user.role)) {
                return response.status(HttpStatus.FORBIDDEN).json({
                message: "Access denied. You are not authorized to perform this action.",
                });
            }
            next();
        } catch (error) {
            response.status(HttpStatus.FORBIDDEN).json({
                error: new Error("Access denied"),
            });
        }
    };
};
