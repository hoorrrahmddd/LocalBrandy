import ProductInteractive from "@/app/_components/ProductInteractive/ProductInteractive";
import { ContactSellerButton } from "@/app/_components/ContactSellerButton/ContactSellerButton";
import ProductViewTracker from "@/app/_components/ProductViewTracker/ProductViewTracker";
import ProductDetailsRecommendation from "@/app/_components/ProductDetailsRecommendation/ProductDetailsRecommendation";
import { getImageUrl } from "@/app/utils/imageUrl";
import { getSingleProduct } from "@/app/api/product.api";
import Image from "next/image";
import Link from "next/link";

export default async function page({
  params,
}: {
  params: Promise<{ productsid: string }>;
}) {
  const { productsid } = await params;
  const product = await getSingleProduct(productsid);

  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center space-y-4">

          <h2 className="text-2xl font-light text-stone-700">Product not found</h2>
          <Link href="/products" className="inline-block mt-2 text-sm text-stone-500 underline-offset-4 hover:underline">
            Browse collection
          </Link>
        </div>
      </div>
    );

  return (
    <div className="bg-white min-h-screen">
      {/* tracking */}
      <ProductViewTracker
        productId={product.productId}
        categoryId={product.categoryId}
        brandId={product.brandId}
      />

      {/* main container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* breadcrumb */}
        <nav className="mb-8 text-sm" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-stone-500">
            <li>
              <Link href="/" className="hover:text-stone-900 transition-colors">Home</Link>
            </li>
            <li className="mx-1 select-none">/</li>
            <li>
              <Link href="/products" className="hover:text-stone-900 transition-colors">Products</Link>
            </li>
            <li className="mx-1 select-none">/</li>
            <li className="text-stone-800 font-medium truncate max-w-[200px]">
              {product.productName}
            </li>
          </ol>
        </nav>

        {/* product section - clean card */}
        <div className="bg-white rounded-2xl border border-stone-100 p-5 md:p-8 shadow-sm">
          <div className="lg:flex lg:gap-12 xl:gap-16">
            {/* image column */}
            <div className="lg:w-5/12 xl:w-2/5 mb-8 lg:mb-0">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-stone-100 group">
                <Image
                  src={getImageUrl(product.imageUrls)}
                  alt={product.productName}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  priority
                />
              </div>
            </div>

            {/* details column */}
            <div className="lg:w-7/12 xl:w-3/5 space-y-6">
              <div>
                <Link
                  href={`/brands/${product.brandId}`}
                  className="inline-block text-sm font-medium text-[#1f5c80] tracking-wide hover:underline mb-3"
                >
                  {product.brandName}
                </Link>
                <h1 className="text-3xl sm:text-4xl font-medium text-stone-800 leading-tight tracking-tight">
                  {product.productName}
                </h1>
                <div className="h-px w-12 bg-stone-200 my-5" />
                <p className="text-stone-600 leading-relaxed text-base">
                  {product.description}
                </p>
              </div>

              {/* interactive section (price, variants, customization) */}
              <div className="pt-2">
                <ProductInteractive
                  productId={Number(productsid)}
                  basePrice={product.basePrice}
                  variants={product.variants || []}
                  allowsCustomization={product.allowsCustomization}
                  customizationOptions={product.customizationOptions}
                  product={product}
                />
              </div>

              {/* contact seller button with custom color #1f5c80 */}
              <div className="pt-4 border-t border-stone-100">
                <ContactSellerButton ownerId={product.ownerId} />
              </div>
            </div>
          </div>
          <ProductDetailsRecommendation productId={product.productId.toString()} />
        </div>

        {/* bottom spacing only (removed journey section entirely) */}
        <div className="mt-10 text-center text-stone-400 text-xs tracking-wide">
          <span>timeless design · crafted with intent</span>
        </div>
      </div>
    </div>
  );
}