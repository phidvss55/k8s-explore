import "dotenv/config";
import { AppExpress, type Route } from "./app.js";
import { Pokemon } from "./pokemons/index.js";

async function main() {
  const appInstance = AppExpress.getInstance();

  appInstance.applyMiddleware();

  const routes: Route[] = [
    {
      method: "get",
      route: "/",
      handler: (req, res) => {
        console.log("hello");
        res.send("<h1>hello from this</h1>");
      },
    },
  ];

  const pokemon = new Pokemon();
  appInstance.applyRoutes([...routes, ...pokemon.getRoutes()]);
  appInstance.listen();
}

void main()
  .catch(console.error)
  .then(() => {
    console.log("Server started");
  });
