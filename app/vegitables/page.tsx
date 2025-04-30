
import { products } from "@/components/ux/product";
import { ProductModal } from "@/components/ux/productModel";

export default function DocsPage() {
  return (
    <div>
      
        <ProductModal products={products} />
    </div>
  );
}