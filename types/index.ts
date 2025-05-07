import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};
export interface Product {
  _id: string;
  name: string;
  image: string;
  price: number;
  farmerName: string;
  category: string;
  subCategory?: string;
  farmerDetails: string;
  productDetails: string;
  unit: string;
}

export interface CartItem {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  unit: string;
}