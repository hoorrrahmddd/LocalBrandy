// ProductDetailsRecommendation.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProductRecommendations } from "@/app/api/recommendation.api";
import RecommendationCard from "../cards/RecommendationCard/RecommendationCard";
import { RecommendationItem } from "@/app/types/recommendation.type";

interface ProductDetailsRecommendationProps {
  productId: string;
}

const ProductDetailsRecommendation = ({ productId }: ProductDetailsRecommendationProps) => {
  const [products, setProducts] = useState<RecommendationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        console.log("Fetching recommendations for productId:", productId);
        const data = await getProductRecommendations(Number(productId), 5);
        console.log("Recommendations data received:", data);
        setProducts(data);
      } catch (err) {
        console.error("Error fetching recommendations:", err);
        setError("Failed to load recommendations");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [productId]);

  if (loading) return <p className="text-center py-10">Loading recommendations...</p>;
  if (error) return <p className="text-center py-10 text-red-500">{error}</p>;

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-10 text-stone-500">
        <p>No recommendations found for this product.</p>
      </div>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Header - نفس الستايل */}
        <div className="flex items-center justify-between mb-12">
          <div className="space-y-2">
            <h2 className="text-4xl text-[#2D3A30]">
              You May Also{" "}
              <span className="text-[#1F5C80]">Like</span>
            </h2>
            <div className="h-0.5 w-16 bg-[#1F5C80]" />
          </div>

          <Link
            href="/recommendations"
            className="text-sm font-bold tracking-widest uppercase text-[#1F5C80] hover:opacity-70 transition-opacity"
          >
            View All
          </Link>
        </div>

     
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <RecommendationCard key={product.productId} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductDetailsRecommendation;