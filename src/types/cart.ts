export interface ProductPackage {
  id: string;
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  iconKey: string;
  accentBg: string;
  accentText: string;
  packages: ProductPackage[];
  sortOrder?: number;
}

export interface CartItem {
  key: string; // productId + "::" + packageId
  productId: string;
  productName: string;
  packageId: string;
  packageLabel: string;
  price: number;
  iconKey: string;
  quantity: number;
}
