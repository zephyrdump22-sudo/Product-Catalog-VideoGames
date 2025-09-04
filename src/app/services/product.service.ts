import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  title: string;
  platform: string;
  price: number;
  genre: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    { id: 1, title: "The Legend of Zelda: Breath of the Wild", platform: "Nintendo Switch", price: 2800, genre: "Adventure" },
    { id: 2, title: "Super Mario Odyssey", platform: "Nintendo Switch", price: 2500, genre: "Platformer" },
    { id: 3, title: "Animal Crossing: New Horizons", platform: "Nintendo Switch", price: 2400, genre: "Simulation" },
    { id: 4, title: "Pokémon Scarlet", platform: "Nintendo Switch", price: 3000, genre: "RPG" },
    { id: 5, title: "Pokémon Violet", platform: "Nintendo Switch", price: 3000, genre: "RPG" },
    { id: 6, title: "Mario Kart 8 Deluxe", platform: "Nintendo Switch", price: 2600, genre: "Racing" },
    { id: 7, title: "Splatoon 3", platform: "Nintendo Switch", price: 2800, genre: "Shooter" },
    { id: 8, title: "Super Smash Bros. Ultimate", platform: "Nintendo Switch", price: 2900, genre: "Fighting" },
    { id: 9, title: "Metroid Dread", platform: "Nintendo Switch", price: 2700, genre: "Action" },
    { id: 10, title: "Fire Emblem Engage", platform: "Nintendo Switch", price: 3100, genre: "Strategy" },
    { id: 11, title: "Final Fantasy VII Remake", platform: "PlayStation 5", price: 3500, genre: "RPG" },
    { id: 12, title: "God of War: Ragnarok", platform: "PlayStation 5", price: 3800, genre: "Action" },
    { id: 13, title: "Spider-Man: Miles Morales", platform: "PlayStation 5", price: 3300, genre: "Action" },
    { id: 14, title: "Horizon Forbidden West", platform: "PlayStation 5", price: 3600, genre: "Adventure" },
    { id: 15, title: "Gran Turismo 7", platform: "PlayStation 5", price: 3700, genre: "Racing" },
    { id: 16, title: "Elden Ring", platform: "PlayStation 5", price: 3900, genre: "RPG" },
    { id: 17, title: "Resident Evil 4 Remake", platform: "PlayStation 5", price: 3500, genre: "Horror" },
    { id: 18, title: "Street Fighter 6", platform: "PlayStation 5", price: 3200, genre: "Fighting" },
    { id: 19, title: "Call of Duty: Modern Warfare II", platform: "PlayStation 5", price: 4000, genre: "Shooter" },
    { id: 20, title: "Cyberpunk 2077", platform: "PlayStation 5", price: 3400, genre: "RPG" },
    { id: 21, title: "Halo Infinite", platform: "Xbox Series X", price: 3100, genre: "Shooter" },
    { id: 22, title: "Forza Horizon 5", platform: "Xbox Series X", price: 3300, genre: "Racing" },
    { id: 23, title: "Gears 5", platform: "Xbox Series X", price: 3000, genre: "Shooter" },
    { id: 24, title: "Fable", platform: "Xbox Series X", price: 3500, genre: "RPG" },
    { id: 25, title: "Avowed", platform: "Xbox Series X", price: 3600, genre: "RPG" },
    { id: 26, title: "Starfield", platform: "Xbox Series X", price: 4000, genre: "RPG" },
    { id: 27, title: "Sea of Thieves", platform: "Xbox Series X", price: 2800, genre: "Adventure" },
    { id: 28, title: "The Outer Worlds", platform: "Xbox Series X", price: 3000, genre: "RPG" },
    { id: 29, title: "Minecraft", platform: "Multi-platform", price: 2000, genre: "Sandbox" },
    { id: 30, title: "Fortnite", platform: "Multi-platform", price: 0, genre: "Battle Royale" }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}
