import { useParams } from "wouter";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ShoppingCart, ChevronLeft } from "lucide-react";
import { useState } from "react";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const productId = parseInt(id || "0", 10);
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading } = trpc.products.getById.useQuery(productId);

  const { data: categories } = trpc.products.getCategories.useQuery();
  const addToCartMutation = trpc.cart.addToCart.useMutation();

  const category = categories?.find((c) => c.id === product?.categoryId);
  const priceInDollars = product ? (product.price / 100).toFixed(2) : "0.00";
  const isOutOfStock = !product || product.stock === 0;

  const handleAddToCart = async () => {
    if (!product) return;
    await addToCartMutation.mutateAsync({
      productId: product.id,
      quantity,
    });
    // Show success message
    alert("Product added to cart!");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-gray-500">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-gray-500 mb-6">Product not found</p>
          <Link href="/shop">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="container mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-sm text-gray-600">
          <Link href="/">
            <a className="hover:text-black">Home</a>
          </Link>
          <span>/</span>
          <Link href="/shop">
            <a className="hover:text-black">Shop</a>
          </Link>
          <span>/</span>
          <span className="text-black">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div>
            <div
              className="aspect-square rounded-lg overflow-hidden mb-4"
              style={{
                backgroundColor: `${(category?.colorCode || "#000000")}20`,
              }}
            >
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-200">
                  <span className="text-gray-400">No Image</span>
                </div>
              )}
            </div>
            <div className="text-sm text-gray-600">
              {category && (
                <span
                  className="inline-block px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: category.colorCode || "#000000" }}
                >
                  {category.name}
                </span>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

            {product.color && (
              <p className="text-gray-600 mb-2">
                <span className="font-semibold">Color:</span> {product.color}
              </p>
            )}

            {product.size && (
              <p className="text-gray-600 mb-4">
                <span className="font-semibold">Size:</span> {product.size}
              </p>
            )}

            <div className="mb-6">
              <p className="text-4xl font-bold text-black">
                ${priceInDollars} USD
              </p>
            </div>

            {product.description && (
              <p className="text-gray-600 mb-6 leading-relaxed">
                {product.description}
              </p>
            )}

            {/* Stock Status */}
            <div className="mb-6">
              {isOutOfStock ? (
                <p className="text-red-600 font-semibold">Out of Stock</p>
              ) : (
                <p className="text-green-600 font-semibold">
                  In Stock ({product.stock} available)
                </p>
              )}
            </div>

            {/* Quantity Selector */}
            {!isOutOfStock && (
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">
                  Quantity
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
                  >
                    −
                  </button>
                  <span className="text-xl font-semibold w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() =>
                      setQuantity(Math.min(product.stock || 1, quantity + 1))
                    }
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              disabled={isOutOfStock || addToCartMutation.isPending}
              className="w-full mb-4 py-6 text-lg"
            >
              {addToCartMutation.isPending ? (
                "Adding..."
              ) : (
                <>
                  <ShoppingCart size={20} className="mr-2" />
                  {isOutOfStock ? "Out of Stock" : "Add to Cart"}
                </>
              )}
            </Button>

            <Link href="/shop">
              <Button variant="outline" className="w-full">
                <ChevronLeft size={20} className="mr-2" />
                Continue Shopping
              </Button>
            </Link>

            {/* Additional Info */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="font-bold mb-4">Product Details</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <span className="font-semibold">SKU:</span> {product.id}
                </li>
                <li>
                  <span className="font-semibold">Category:</span>{" "}
                  {category?.name}
                </li>
                <li>
                  <span className="font-semibold">Color:</span>{" "}
                  {product.color || "N/A"}
                </li>
                <li>
                  <span className="font-semibold">Size:</span>{" "}
                  {product.size || "N/A"}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
