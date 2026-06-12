"use client";

import { RecommendationItem } from "@/app/types/recommendation.type";
import { getImageUrl } from "@/app/utils/imageUrl";
import Link from "next/link";

type Props = {
  product: RecommendationItem;
};

const RecommendationCard = ({ product }: Props) => {
  return (
    <Link
      href={`/products/${product.productId}`}
      className="group relative block w-[190px] overflow-hidden rounded-2xl border border-neutral-100 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.04)]"
    >
      <div className="relative h-[140px] w-full overflow-hidden rounded-xl bg-neutral-50">
        <img
          src={getImageUrl(product.imageUrl || "")}
          alt={product.productName}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="mt-3 flex flex-col gap-1">
        <h4 className="line-clamp-1 text-sm font-medium text-neutral-800 transition-colors group-hover:text-neutral-900">
          {product.productName}
        </h4>

        <div className="flex items-center justify-between mt-0.5">
          <p className="text-sm font-semibold text-emerald-600">
            {product.price.toLocaleString()} <span className="text-[10px] font-normal text-neutral-400">EGP</span>
          </p>
        </div>
      </div>
    </Link>
  );
};

export default RecommendationCard;