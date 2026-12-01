import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { logging } from "./core/middleware.js";

export type Route = {
  method: "get" | "post" | "put" | "delete" | "patch";
  route: string;
  handler: (req: Request, res: Response) => void;
};

export class AppExpress {
  private static instance: AppExpress;
  public app: Application;

  constructor() {
    this.app = express();
  }

  public static getInstance(): AppExpress {
    if (!AppExpress.instance) {
      AppExpress.instance = new AppExpress();
    }
    return AppExpress.instance;
  }

  applyMiddleware() {
    this.app.use(express.json());
    this.app.use(logging);
  }

  applyRoutes(routes: Route[]) {
    routes.forEach((route: Route) => {
      this.app[route.method](route.route, route.handler);
    });
  }

  listen() {
    this.app.listen(3000, () => {
      console.log("Server running on port 3000");
    });
  }
}
