import { Book } from "./book";
import { Category } from "./category";
export interface Library {
    libraryId?: number;      // optional because new libraries may not have an ID yet
    name: string;
    address: string;
    maximumCapacity: number;
    books: Book[];
    categories: Category[];
  }