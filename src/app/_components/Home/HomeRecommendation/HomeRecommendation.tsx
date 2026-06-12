"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getHomeRecommendations } from "@/app/api/recommendation.api";
import RecommendationCard from "../../cards/RecommendationCard/RecommendationCard";
import { RecommendationItem } from "@/app/types/recommendation.type";

const HomeRecommendation = () => {
  const [products, setProducts] = useState<RecommendationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getHomeRecommendations(4);
        setProducts(data);
      } catch (err) {
        setError("Failed to load recommendations");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p className="text-center py-20">Loading recommendations...</p>;
  if (error) return <p className="text-center py-20 text-red-500">{error}</p>;

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Header - same as Category */}
        <div className="flex items-center justify-between mb-12">
          <div className="space-y-2">
            <h2 className="text-4xl text-[#2D3A30]">
              Recommended for{" "}
              <span className="text-[#1F5C80]">You</span>
            </h2>
            <div className="h-0.5 w-16 bg-[#1F5C80]" />
          </div>

         
        </div>

        {/* Grid layout - matches Category card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <RecommendationCard key={product.productId} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeRecommendation;