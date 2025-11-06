import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { trpc } from "@/lib/trpc";

export default function Home() {
  const { data: products, isLoading } = trpc.products.getAll.useQuery();
  const { data: categories } = trpc.products.getCategories.useQuery();

  // Get featured products (first 4)
  const featuredProducts = products?.slice(0, 4) || [];

  // Create a map of category colors
  const categoryColorMap: Record<number, string> = {};
  categories?.forEach((cat) => {
    categoryColorMap[cat.id] = cat.colorCode || "#000000";
  });

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-96 md:h-[500px] bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1556821552-5f63f4b37a9f?w=1200&h=500&fit=crop"
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">SWEATSUITS RESTOCKED</h1>
            <Link href="/shop">
              <Button className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg font-semibold">
                SHOP NOW
              </Button>
            </Link>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-gray-50 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto text-center">
              <h2 className="text-2xl font-bold mb-4">Be The First To Know When We Restock!</h2>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button className="px-6">Subscribe</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8">Featured Products</h2>

            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Loading products...</p>
              </div>
            ) : featuredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No products available yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product) => (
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

            <div className="text-center mt-12">
              <Link href="/shop">
                <Button variant="outline" className="px-8 py-3 text-lg">
                  View All Products
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
