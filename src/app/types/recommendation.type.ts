export type RecommendationItem = {
  productId: number;
  productName: string;
  brandName: string | null;
  price: number;
  imageUrl: string | null;
  score: number;
};

export type RecommendationResponse = {
  status: string;
  userId: number;
  type: string;
  recommendations: RecommendationItem[];
};