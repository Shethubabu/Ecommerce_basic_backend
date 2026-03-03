import jwt, { SignOptions } from "jsonwebtoken";
import ms from "ms";

export const generateToken = (id: string): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not defined");

  const expiresInEnv = process.env.JWT_EXPIRES || "7d";

  // Assert TypeScript that this is a valid StringValue for ms()
  const expiresInMs = ms(expiresInEnv as ms.StringValue);
  if (!expiresInMs) throw new Error("Invalid JWT_EXPIRES value");

  const expiresInSeconds = Math.floor(expiresInMs / 1000);

  const payload = { id };
  const options: SignOptions = { expiresIn: expiresInSeconds };

  return jwt.sign(payload, secret, options);
};