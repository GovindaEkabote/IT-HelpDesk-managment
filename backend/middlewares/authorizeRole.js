// Named export
export const authorizeRole = (allowedRoles = []) => {
  return (req, res, next) => {
    try {
      const user = req.user;

      if (!user || !allowedRoles.includes(user.role)) {
        return res.status(403).json({
          status: "Failed",
          message: "You do not have permission to perform this action",
        });
      }

      next();
    } catch (error) {
      console.error("Authorization error:", error);
      return res.status(500).json({
        status: "Failed",
        message: "Internal Server Error",
        error: error.message,
      });
    }
  };
};
