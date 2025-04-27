import { title } from "@/components/primitives";
import { products } from "@/components/ux/product";
import { ProductModal } from "@/components/ux/productModel";

export default function DocsPage() {
  return (
    <div>
      <h1 className={`${title()} py-4`}>Jaivik</h1>
        <ProductModal products={products} />
    </div>
  );
}
