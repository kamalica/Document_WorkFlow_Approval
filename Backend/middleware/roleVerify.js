// middleware/verifyRole.js
const verifyRole = (...allowedRoles) => {
  return (req, res, next) => {
    console.log(req.user.role)
    const userRole = req.user?.role;
    if (!userRole || !allowedRoles.includes(userRole)) {
      return res.status(403).json({ message: "Forbidden: Admin access only" });
    }
    next();
  };
};

module.exports = verifyRole;
