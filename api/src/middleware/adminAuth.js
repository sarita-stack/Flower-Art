import { AppError } from "../utils/appError.js";

export const adminAuth = (req, _res, next) => {
  const key = req.header("x-admin-key");

  if (!process.env.ADMIN_API_KEY) {
    return next(new AppError("ADMIN_API_KEY is not configured", 500));
  }

  if (!key || key !== process.env.ADMIN_API_KEY) {
    return next(new AppError("Unauthorized admin access", 401));
  }

  return next();
};