import { Request, Response, NextFunction } from "express";
import { ApiError } from "../errors/ApiError";

export const errorMiddleware = (
  err: ApiError,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  const statusCode = err.statusCode || 500;
  const response = {
    success: false,
    message: err.message,
  };
  
  if (err.rawErrors && err.rawErrors.length > 0) {
    (response as any).errors = err.rawErrors;
  }

  if (process.env.NODE_ENV !== "production") {
    (response as any).stack = err.stack;
  }

  res.status(statusCode).json(response);
};
