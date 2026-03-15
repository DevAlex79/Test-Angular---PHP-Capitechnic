export interface Item {
  title: string;
  description: string;
  date: string;
  titleHistory: string[];
}

export type ItemsResponse = Record<number, Item>;
