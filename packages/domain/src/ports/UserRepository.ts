import type { CursorPage, Page, PrimaryMode, User } from '../types';

export interface UserRepository {
  getById(id: string): Promise<User | null>;
  setPrimaryMode(id: string, mode: PrimaryMode): Promise<void>;
  search?(query: string, page: CursorPage): Promise<Page<User>>;
}
