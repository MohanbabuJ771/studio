export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: 'Electronics' | 'Accessories' | 'Home' | 'Office';
  stock: number;
  reviews: {
    rating: number;
    text: string;
    author: string;
  }[];
};

export type CartItem = {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
};
