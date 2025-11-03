import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
  color?: string;
  stock: number;
  categoryColor?: string;
}

export default function ProductCard({
  id,
  name,
  price,
  imageUrl,
  color,
  stock,
  categoryColor = "#000000",
}: ProductCardProps) {
  const priceInDollars = (price / 100).toFixed(2);
  const isOutOfStock = stock === 0;

  return (
    <div className="group relative">
      {/* Category Badge */}
      <div
        className="absolute top-3 right-3 w-6 h-6 rounded-full z-10"
        style={{ backgroundColor: categoryColor }}
      />

      {/* Image Container */}
      <Link href={`/product/${id}`}>
        <div
          className="aspect-square overflow-hidden rounded-lg cursor-pointer"
          style={{ backgroundColor: categoryColor + "20" }}
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200">
              <span className="text-gray-400">No Image</span>
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="mt-3">
        <Link href={`/product/${id}`}>
          <h3 className="font-semibold text-sm hover:underline cursor-pointer">{name}</h3>
        </Link>

        {color && <p className="text-xs text-gray-500 mt-1">{color}</p>}

        <div className="flex items-center justify-between mt-2">
          <span className="font-bold text-sm">${priceInDollars} USD</span>
        </div>

        {/* Add to Cart Button */}
        <Button
          className="w-full mt-3"
          disabled={isOutOfStock}
          variant={isOutOfStock ? "outline" : "default"}
        >
          {isOutOfStock ? "Sold Out" : (
            <>
              <ShoppingCart size={16} className="mr-2" />
              Add to Cart
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
