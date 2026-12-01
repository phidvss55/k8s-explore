import { sleep } from "@/core/utils.js";
import { type Request, type Response } from "express";

interface PokemonType {
  id: number;
  name: string;
  type: string;
}

export class Pokemon {
  pokemons: PokemonType[] = [
    { id: 1, name: "Pikachu", type: "Electric" },
    { id: 2, name: "Charmander", type: "Fire" },
    { id: 3, name: "Bulbasaur", type: "Grass/Poison" },
  ];

  getRoutes() {
    return [
      {
        method: "get" as const,
        route: "/pokemons",
        handler: (req: Request, res: Response<PokemonType[]>) => {
          res.status(200).json(this.pokemons);
        },
      },
      {
        method: "get" as const,
        route: "/threads",
        handler: async (req: Request, res: Response<any>) => {
          // sleep 10 seconds
          await sleep(10000);

          res.status(200).json({
            success: true,
            message: "hello from threads",
          });
        },
      },
    ];
  }
}
