import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Edit2, Trash2 } from "lucide-react";
import ProductForm from "./ProductForm";

export default function AdminProducts() {
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<number | null>(null);

  const { data: products, isLoading } = trpc.products.getAll.useQuery();
  const { data: categories } = trpc.products.getCategories.useQuery();

  if (isLoading) {
    return <div className="text-center py-8">Loading products...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Products Management</h2>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2">
          <Plus size={18} />
          Add Product
        </Button>
      </div>

      {showForm && (
        <ProductForm
          onClose={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
          editingProductId={editingProduct}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products?.map((product) => {
          const category = categories?.find((c) => c.id === product.categoryId);
          const price = (product.price / 100).toFixed(2);

          return (
            <Card key={product.id}>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">{product.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  {product.imageUrl && (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-40 object-cover rounded mb-3"
                    />
                  )}
                </div>
                <div className="text-sm space-y-1">
                  <p>
                    <span className="font-semibold">Category:</span>{" "}
                    {category?.name}
                  </p>
                  <p>
                    <span className="font-semibold">Price:</span> ${price}
                  </p>
                  <p>
                    <span className="font-semibold">Stock:</span> {product.stock}
                  </p>
                  <p>
                    <span className="font-semibold">Color:</span>{" "}
                    {product.color || "N/A"}
                  </p>
                </div>
                <div className="flex gap-2 pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setEditingProduct(product.id);
                      setShowForm(true);
                    }}
                    className="flex-1 gap-2"
                  >
                    <Edit2 size={16} />
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="flex-1 gap-2"
                  >
                    <Trash2 size={16} />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
