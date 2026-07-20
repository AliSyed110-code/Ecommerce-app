export type Get_Product_type = {
  _id: string;
  name: string;
  description: string;
  price: number;
  category?: string;
  imageUrl?: string;
  inStock?: number;
};

export type Update_Product_type = {
  name?: string;
  description?: string;
  price?: number;
  category?: string;
  imageUrl?: string;
  inStock?: number;
};
