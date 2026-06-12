export type ProductRecommendationResponse = {
  status: string;
  productId: number;
  totalResults: number;
  similarProducts: RecommendationItem[];
};
export type RecommendationItem = {
  productId: number;
  productName: string;
  brandName: string | null;
  price: number;
  imageUrl: string | null;
  score: number;
};