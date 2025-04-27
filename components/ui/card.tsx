import { Button } from "@heroui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface ProductCardProps {
  id?:string;
  image: string;
  name: string;
  price: string;
  description?: React.FunctionComponent;
}

const ProductCard: React.FC<ProductCardProps> = ({id, image, name, price, description }) => {
  return (
    <div className="max-w-sm bg-white dark:bg-slate-900
     shadow-neutral-700 dark:shadow-neutral-500
     hover:shadow-2xl shadow-sm
     rounded-2xl overflow-hidden  
    transition-shadow duration-400">
      <Image
      height={600}
      width={600}
        src={image}
        alt={name}
        className="w-full h-48 object-fit rounded-xl"
      />
      <div className="p-4 flex-row h-1/4">
        <h3 className="text-lg font-semibold dark:text-white text-gray-800">{name}</h3>
        <p className="text-green-600 text-xl font-bold mt-2">{price}</p>
        <Button color="primary" >
            Add to Cart
        </Button>

        <Button color="secondary" className="ml-2" >
            View Details
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
