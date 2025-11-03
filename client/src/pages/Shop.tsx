import { useLocation } from "wouter";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { trpc } from "@/lib/trpc";
import { useMemo } from "react";

export default function Shop() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split("?")[1] || "");
  const categorySlug = params.get("category");

  const { data: products, isLoading } = trpc.products.getAll.useQuery();
  const { data: categories } = trpc.products.getCategories.useQuery();

  // Create a map of category colors and find selected category
  const categoryColorMap: Record<number, string> = {};
  let selectedCategoryId: number | null = null;

  categories?.forEach((cat) => {
    categoryColorMap[cat.id] = cat.colorCode || "#000000";
    if (cat.slug === categorySlug) {
      selectedCategoryId = cat.id;
    }
  });

  // Filter products by category if selected
  const filteredProducts = useMemo(() => {
    if (!products) return [];
    if (!selectedCategoryId) return products;
    return products.filter((p) => p.categoryId === selectedCategoryId);
  }, [products, selectedCategoryId]);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="container mx-auto px-4 py-12">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {selectedCategoryId
              ? categories?.find((c) => c.id === selectedCategoryId)?.name || "Shop"
              : "Shop All"}
          </h1>
          <p className="text-gray-600">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} available
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex gap-3 flex-wrap">
          <a
            href="/shop"
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              !selectedCategoryId
                ? "bg-black text-white"
                : "bg-gray-100 text-black hover:bg-gray-200"
            }`}
          >
            All
          </a>
          {categories?.map((cat) => (
            <a
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategoryId === cat.id
                  ? "text-white"
                  : "bg-gray-100 text-black hover:bg-gray-200"
              }`}
              style={
                selectedCategoryId === cat.id
                  ? { backgroundColor: cat.colorCode || "#000000" }
                  : {}
              }
            >
              {cat.name}
            </a>
          ))}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No products found in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                imageUrl={product.imageUrl || undefined}
                color={product.color || undefined}
                stock={product.stock || 0}
                categoryColor={categoryColorMap[product.categoryId] || "#000000"}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
