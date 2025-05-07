import { Suspense } from "react"
import ProductPageContent from "@/components/productPage"

export default function ProductPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 flex justify-center items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        </div>
      }
    >
      <ProductPageContent />
    </Suspense>
  )
}
