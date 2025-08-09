import { type User, type InsertUser, type Game, type InsertGame, type SaveState, type InsertSaveState, type GameSettings, type InsertGameSettings } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Game operations
  getGame(id: string): Promise<Game | undefined>;
  getGamesByUser(userId: string): Promise<Game[]>;
  createGame(game: InsertGame & { userId: string }): Promise<Game>;
  deleteGame(id: string): Promise<boolean>;
  
  // Save state operations
  getSaveStates(gameId: string, userId: string): Promise<SaveState[]>;
  createSaveState(saveState: InsertSaveState & { userId: string }): Promise<SaveState>;
  deleteSaveState(id: string): Promise<boolean>;
  
  // Settings operations
  getGameSettings(userId: string): Promise<GameSettings | undefined>;
  updateGameSettings(userId: string, settings: InsertGameSettings): Promise<GameSettings>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private games: Map<string, Game>;
  private saveStates: Map<string, SaveState>;
  private gameSettings: Map<string, GameSettings>;

  constructor() {
    this.users = new Map();
    this.games = new Map();
    this.saveStates = new Map();
    this.gameSettings = new Map();
    
    // Initialize with some sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Create a default user
    const defaultUser: User = {
      id: "default-user",
      username: "pspgamer",
      password: "hashedpassword"
    };
    this.users.set(defaultUser.id, defaultUser);
    
    // Create sample games
    const sampleGames: Game[] = [
      {
        id: randomUUID(),
        title: "God of War: Chains of Olympus",
        genre: "Action/Adventure",
        coverUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
        romPath: null,
        userId: defaultUser.id,
        addedAt: new Date()
      },
      {
        id: randomUUID(),
        title: "Gran Turismo PSP",
        genre: "Racing/Sports",
        coverUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
        romPath: null,
        userId: defaultUser.id,
        addedAt: new Date()
      },
      {
        id: randomUUID(),
        title: "Final Fantasy VII: Crisis Core",
        genre: "RPG/Fantasy",
        coverUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
        romPath: null,
        userId: defaultUser.id,
        addedAt: new Date()
      },
      {
        id: randomUUID(),
        title: "Tekken 6",
        genre: "Fighting",
        coverUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
        romPath: null,
        userId: defaultUser.id,
        addedAt: new Date()
      }
    ];
    
    sampleGames.forEach(game => this.games.set(game.id, game));
    
    // Create default settings
    const defaultSettings: GameSettings = {
      id: randomUUID(),
      userId: defaultUser.id,
      graphicsFilter: "none",
      frameSkip: "auto",
      emulationSpeed: 100,
      updatedAt: new Date()
    };
    this.gameSettings.set(defaultUser.id, defaultSettings);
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

  async getGame(id: string): Promise<Game | undefined> {
    return this.games.get(id);
  }

  async getGamesByUser(userId: string): Promise<Game[]> {
    return Array.from(this.games.values()).filter(game => game.userId === userId);
  }

  async createGame(game: InsertGame & { userId: string }): Promise<Game> {
    const id = randomUUID();
    const newGame: Game = { 
      ...game, 
      id,
      addedAt: new Date()
    };
    this.games.set(id, newGame);
    return newGame;
  }

  async deleteGame(id: string): Promise<boolean> {
    return this.games.delete(id);
  }

  async getSaveStates(gameId: string, userId: string): Promise<SaveState[]> {
    return Array.from(this.saveStates.values()).filter(
      state => state.gameId === gameId && state.userId === userId
    );
  }

  async createSaveState(saveState: InsertSaveState & { userId: string }): Promise<SaveState> {
    const id = randomUUID();
    const newSaveState: SaveState = {
      ...saveState,
      id,
      createdAt: new Date()
    };
    this.saveStates.set(id, newSaveState);
    return newSaveState;
  }

  async deleteSaveState(id: string): Promise<boolean> {
    return this.saveStates.delete(id);
  }

  async getGameSettings(userId: string): Promise<GameSettings | undefined> {
    return this.gameSettings.get(userId);
  }

  async updateGameSettings(userId: string, settings: InsertGameSettings): Promise<GameSettings> {
    const existing = this.gameSettings.get(userId);
    const updated: GameSettings = {
      id: existing?.id || randomUUID(),
      userId,
      ...settings,
      updatedAt: new Date()
    };
    this.gameSettings.set(userId, updated);
    return updated;
  }
}

export const storage = new MemStorage();
