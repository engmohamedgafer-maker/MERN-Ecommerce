import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { userModel } from "../Model/userModel";

export interface extendreq extends Request {
  user?: any;
}

const validateJWT = (req: extendreq, res: Response, next: NextFunction) => {
  const authorizationHeader = req.get("authorization");
  if (!authorizationHeader) {
    res.send("invalid auth");
    return;
  }
  const token = authorizationHeader.split(" ")[1];
  if (!token) {
    res.send("no token");
    return;
  }

  jwt.verify(token, process.env.JWT_SECRET || "", async (err, payload) => {
    if (err) {
      res.send("invalid token");
      return;
    }
    if (!payload) {
      res.send("invalid token");
      return;
    }
    const userPayload = payload as {
      firstName: string;
      lastName: string;
      email: string;
    };
    const user = await userModel.findOne({ email: userPayload.email });
    req.user = user;
    next();
  });
};

export default validateJWT;
