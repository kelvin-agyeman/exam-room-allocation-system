import { StatusCodes } from "http-status-codes";
import { verifyJWT } from "../utils/tokenUtils.js";

export const authenticateUser = (req, res, next) => {
  const token = req.signedCookies?.token;
  if (typeof token !== "string" || token.length === 0) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: "authentication invalid" });
  }

  let decodedUser;
  try {
    decodedUser = verifyJWT(token);
  } catch {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ msg: "authentication invalid" });
  }

  const user = { ...decodedUser };
  delete user.iat;
  delete user.exp;
  req.user = user;
  return next();
};

export const authorizeRoles =
  (...allowedRoles) =>
  (req, res, next) => {
    if (allowedRoles.includes(req.user?.role)) {
      return next();
    }

    const roleNames = allowedRoles.map(
      (role) => `${role[0].toUpperCase()}${role.slice(1)}`,
    );
    return res
      .status(StatusCodes.FORBIDDEN)
      .json({ msg: `${roleNames.join(" or ")} access only` });
  };
