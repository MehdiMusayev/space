import jwt, { Secret, SignOptions } from "jsonwebtoken";

export const generateToken = (id: number): string => {
  const secret: Secret = process.env.JWT_SECRET || "offscape_fallback_secret";
  const expiresIn = (process.env.JWT_EXPIRES_IN || "7d") as SignOptions["expiresIn"];

  return jwt.sign({ id }, secret, { expiresIn });
};