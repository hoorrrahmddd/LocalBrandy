"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppState } from "@/app/store/store";
import api from "@/lib/service";
import { InventoryGrid } from "./Inventory/InventoryGrid";
import { InventoryTable } from "./Inventory/InventoryTable";
import { Product, STATUS_FILTER_TABS } from "./Inventory/inventory.types";
import { toast } from "react-toastify";
import { deleteProductClient, getMyBrands as getMyBrandsApi } from "@/app/api/product.api";
import { EditProductModal } from "./Inventory/EditProductModal";
import { useDispatch } from "react-redux";
import { setBrandInfo } from "@/app/store/slices/brand.slice";
import { useEffect } from "react";

async function getMyProductsClient(brandId: number) {
  try {
    const { data } = await api.get(`/api/Products/brand/${brandId}`);

    // Comprehensive check for various API response structures
    if (Array.isArray(data)) return data;
    if (data && typeof data === 'object') {
      if (Array.isArray(data.data)) return data.data;
      if (Array.isArray(data.products)) return data.products;
    }

    return [];
  } catch (error) {
    console.error("Error fetching brand products:", error);
    return [];
  }
}

export default function InventoryTap() {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const { brandId } = useSelector((appState: AppState) => appState.brand);

  const [view, setView] = useState<"grid" | "table">("grid");
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Approved" | "Pending" | "Rejected"
  >("All");

  // Fetch brands if brandId is missing from Redux
  const { data: brands, isLoading: isBrandsLoading } = useQuery({
    queryKey: ["myBrands"],
    queryFn: async () => {
      const data = await getMyBrandsApi();
      return data;
    },
    enabled: !brandId,
  });

  const effectiveBrandId = brandId || brands?.[0]?.brandId;

  // Sync fetched brandId to Redux for other components
  useEffect(() => {
    if (!brandId && brands && brands.length > 0) {
      dispatch(setBrandInfo({ brandId: brands[0].brandId }));
    }
  }, [brandId, brands, dispatch]);

  const { data: products = [], isLoading: isProductsLoading, isError } = useQuery({
    queryKey: ["myProducts", effectiveBrandId],
    queryFn: () => getMyProductsClient(effectiveBrandId!),
    enabled: !!effectiveBrandId,
    staleTime: 60 * 1000,
    placeholderData: (prev) => prev,
  });

  const isLoading = isProductsLoading || (isBrandsLoading && !brandId);

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteProductClient(id),
    onSuccess: (data) => {
      toast.success(data?.message || "Product deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["myProducts", effectiveBrandId] });
    },
    onError: (error: any) => {
      const data = error.response?.data;
      const message = Array.isArray(data)
        ? data[0]
        : data?.message || "Failed to delete product";
      toast.error(message);
    },
  });

  const productsArray = Array.isArray(products) ? products : [];

  const filtered =
    statusFilter === "All"
      ? productsArray
      : productsArray.filter(
        (p: Product) =>
          p.approvalStatusText?.toLowerCase() === statusFilter.toLowerCase()
      );

  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  function handleEdit(product: Product) {
    setEditProduct(product);
    setIsEditModalOpen(true);
  }

  function handleDelete(id: number) {
    deleteMutation.mutate(id);
  }

  if (!effectiveBrandId && !isLoading) return <p className="p-8 text-stone-500">No brand found.</p>;
  if (isLoading)
    return <p className="p-8 text-stone-500">Loading products...</p>;

  if (isError)
    return (
      <div className="p-8 text-center space-y-4">
        <p className="text-red-500">Failed to load products.</p>
        <button
          onClick={() => queryClient.invalidateQueries({ queryKey: ["myProducts", effectiveBrandId] })}
          className="px-4 py-2 bg-[#1F5C80] text-white rounded-lg text-sm"
        >
          Retry
        </button>
      </div>
    );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#2D2D2D]">My Products</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setView("grid")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${view === "grid" ? "bg-[#1F5C80] text-white" : "bg-white border border-[#E8E4E0] text-gray-500"}`}
          >
            Grid
          </button>
          <button
            onClick={() => setView("table")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${view === "table" ? "bg-[#1F5C80] text-white" : "bg-white border border-[#E8E4E0] text-gray-500"}`}
          >
            Table
          </button>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {STATUS_FILTER_TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setStatusFilter(tab.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition border ${statusFilter === tab.key ? "bg-[#1F5C80] text-white border-[#1F5C80]" : "bg-white text-gray-500 border-[#E8E4E0] hover:border-[#1F5C80]"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-[#E8E4E0]">
          <p className="text-stone-400 text-sm">No products found for this category.</p>
        </div>
      ) : view === "grid" ? (
        <InventoryGrid
          products={filtered}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ) : (
        <InventoryTable
          products={filtered}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
      <EditProductModal
        product={editProduct}
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditProduct(null);
          queryClient.invalidateQueries({ queryKey: ["myProducts", effectiveBrandId] });
        }}
      />
    </div>
  );
}
