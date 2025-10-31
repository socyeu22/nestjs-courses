export interface Product {
  id: number;
  name: string;
  price: number;
  description?: string; // Dấu ? nghĩa là thuộc tính không bắt buộc
}
