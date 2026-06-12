import api from "@/lib/service";
import { RecommendationItem, RecommendationResponse } from "@/app/types/recommendation.type";
import { ProductRecommendationResponse } from "../types/recommendationDetails.type";

export const getHomeRecommendations = async (limit = 4): Promise<RecommendationItem[]> => {
  try {
    const res = await api.get<RecommendationResponse>(`/api/Recommendations/home?limit=${limit}`);
    return res.data.recommendations || [];
  } catch (error) {
    console.error("Home recommendations error:", error);
    throw new Error("Failed to fetch home recommendations");
  }
};

export const getProductRecommendations = async (
  productId: number,
  limit = 5
): Promise<RecommendationItem[]> => {
  try {
    const res = await api.get<ProductRecommendationResponse>(
      `/api/Recommendations/product?product_id=${productId}&limit=${limit}`
    );

    return res.data.similarProducts || [];
  } catch (error) {
    console.error("Product recommendations error:", error);
    throw new Error("Failed to fetch product recommendations");
  }
};


