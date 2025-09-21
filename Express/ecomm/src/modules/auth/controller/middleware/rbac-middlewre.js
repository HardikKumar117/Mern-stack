import { user } from "../../../../db/schemas/user.js";

export const checkRole = (...allowedRoles) => {
  return async (req, res, next) => {
    console.log("rbac");
    const userId = req.user.userId;
    const userOne = await user.findOne({ user_id: userId });
    if (!allowedRoles.includes(userOne.role)) {
      return res.status(501).json({ message: "Access Denied" });
    }
    next();
  };
};