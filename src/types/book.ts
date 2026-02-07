export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  category: string;
  description: string;
  coverUrl: string;
}

export interface CartItem extends Book {
  quantity: number;
}
