import type { NextFunction, Request, Response } from "express";

export function logging(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();

  console.log(`Incoming Request: ${req.method} ${req.url} from ${req.ip}`);

  // Log details after the response is finished
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `Completed Response: ${req.method} ${req.url} - Status: ${res.statusCode} - Duration: ${duration}ms`
    );
  });

  next();
}
