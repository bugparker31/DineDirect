import { type User, type InsertUser, type Restaurant, type InsertRestaurant } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getRestaurants(): Promise<Restaurant[]>;
  getRestaurant(id: string): Promise<Restaurant | undefined>;
  searchRestaurants(query: string): Promise<Restaurant[]>;
  filterRestaurantsByCuisine(cuisine: string): Promise<Restaurant[]>;
  createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant>;
  updateRestaurant(id: string, restaurant: Partial<InsertRestaurant>): Promise<Restaurant | undefined>;
  deleteRestaurant(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private restaurants: Map<string, Restaurant>;

  constructor() {
    this.users = new Map();
    this.restaurants = new Map();
    this.seedRestaurants();
  }

  private seedRestaurants() {
    const sampleRestaurants: Array<Omit<Restaurant, 'id'>> = [
      {
        name: "Bella Vista Ristorante",
        address: "123 Pine St, Seattle, WA",
        cuisine: "Italian",
        priceRange: "$$",
        seatingStyle: "hostess",
        paymentMethod: "table",
        bathroomLocation: "back",
        rating: 4.5,
        imageUrl: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        notes: null,
      },
      {
        name: "Pike Place Diner",
        address: "456 Pike St, Seattle, WA",
        cuisine: "American",
        priceRange: "$",
        seatingStyle: "self",
        paymentMethod: "register",
        bathroomLocation: "upstairs",
        rating: 4.2,
        imageUrl: "https://pixabay.com/get/ge8dbb610eee76e62bed3f5b05547b2772db7bf3dff882c0d47d7ce31ff562be32b0ffbe5ca12e11cd05fe2f148328e53_1280.jpg",
        notes: null,
      },
      {
        name: "Casa Mariachi",
        address: "789 Capitol Hill, Seattle, WA",
        cuisine: "Mexican",
        priceRange: "$$",
        seatingStyle: "hostess",
        paymentMethod: "table",
        bathroomLocation: "downstairs",
        rating: 4.7,
        imageUrl: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        notes: null,
      },
      {
        name: "Saltwater Grille",
        address: "321 Waterfront, Seattle, WA",
        cuisine: "Seafood",
        priceRange: "$$$",
        seatingStyle: "hostess",
        paymentMethod: "table",
        bathroomLocation: "back",
        rating: 4.8,
        imageUrl: "https://pixabay.com/get/g381c5b6200c8e4227a71026d351fb02c1c714b95f20a37e863f0e1cd5e64d8f15dd71cfee88c6e124c4cbf023f0fd9e805099ab0f548c0eaa4ed91269273bdcc_1280.jpg",
        notes: null,
      },
      {
        name: "Zen Garden",
        address: "555 Fremont Ave, Seattle, WA",
        cuisine: "Asian Fusion",
        priceRange: "$$",
        seatingStyle: "self",
        paymentMethod: "table",
        bathroomLocation: "side",
        rating: 4.6,
        imageUrl: "https://pixabay.com/get/g8806976d9c754217b8213c98974741839d78be2ce84b672c7b189bd7c7e32bb1bb8c4a62958408cf0c7305d4f1fc2a2b7dd6b08e31ebf469f96dac59c1017078_1280.jpg",
        notes: null,
      },
      {
        name: "Corner Café",
        address: "888 Broadway, Seattle, WA",
        cuisine: "Café",
        priceRange: "$",
        seatingStyle: "self",
        paymentMethod: "register",
        bathroomLocation: "back",
        rating: 4.3,
        imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        notes: null,
      },
    ];

    sampleRestaurants.forEach(restaurant => {
      const id = randomUUID();
      this.restaurants.set(id, { ...restaurant, id });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getRestaurants(): Promise<Restaurant[]> {
    return Array.from(this.restaurants.values());
  }

  async getRestaurant(id: string): Promise<Restaurant | undefined> {
    return this.restaurants.get(id);
  }

  async searchRestaurants(query: string): Promise<Restaurant[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.restaurants.values()).filter(restaurant =>
      restaurant.name.toLowerCase().includes(lowercaseQuery) ||
      restaurant.address.toLowerCase().includes(lowercaseQuery) ||
      restaurant.cuisine.toLowerCase().includes(lowercaseQuery)
    );
  }

  async filterRestaurantsByCuisine(cuisine: string): Promise<Restaurant[]> {
    return Array.from(this.restaurants.values()).filter(restaurant =>
      restaurant.cuisine.toLowerCase() === cuisine.toLowerCase()
    );
  }

  async createRestaurant(insertRestaurant: InsertRestaurant): Promise<Restaurant> {
    const id = randomUUID();
    const restaurant: Restaurant = {
      ...insertRestaurant,
      id,
      rating: 0,
      imageUrl: null,
    };
    this.restaurants.set(id, restaurant);
    return restaurant;
  }

  async updateRestaurant(id: string, updates: Partial<InsertRestaurant>): Promise<Restaurant | undefined> {
    const restaurant = this.restaurants.get(id);
    if (!restaurant) return undefined;

    const updatedRestaurant = { ...restaurant, ...updates };
    this.restaurants.set(id, updatedRestaurant);
    return updatedRestaurant;
  }

  async deleteRestaurant(id: string): Promise<boolean> {
    return this.restaurants.delete(id);
  }
}

export const storage = new MemStorage();
