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
    ];
  }
}
