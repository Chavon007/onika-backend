export const requireAdmin = async (req, res, next) => {
  if (!["admin", "super_admin"].includes(req.user?.role)) {
    return res.status(403).jsob({ message: "Access denied" });
  }
  next();
};
