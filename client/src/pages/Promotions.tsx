import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift, Zap, TrendingDown } from "lucide-react";
import { Link } from "wouter";

export default function Promotions() {
  const promotions = [
    {
      id: 1,
      code: "WELCOME20",
      description: "Get 20% off on your first purchase",
      discount: "20%",
      icon: Gift,
      color: "bg-blue-50",
    },
    {
      id: 2,
      code: "SUMMER30",
      description: "Summer sale - 30% off all items",
      discount: "30%",
      icon: Zap,
      color: "bg-yellow-50",
    },
    {
      id: 3,
      code: "FLASH15",
      description: "Flash sale - Limited time offer",
      discount: "15%",
      icon: TrendingDown,
      color: "bg-red-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Special Promotions</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {promotions.map((promo) => {
            const Icon = promo.icon;
            return (
              <Card key={promo.id} className={promo.color}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{promo.description}</CardTitle>
                    <Icon size={24} className="text-gray-600" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border-2 border-dashed border-gray-300">
                    <p className="text-sm text-gray-600 mb-1">Promo Code</p>
                    <p className="text-2xl font-bold text-gray-900">{promo.code}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-600 mb-2">
                      {promo.discount} OFF
                    </p>
                    <Button className="w-full">Copy Code</Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* How to Use */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle>How to Use Promo Codes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ol className="space-y-3">
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </span>
                <span>Browse and add items to your cart</span>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </span>
                <span>Go to checkout page</span>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </span>
                <span>Enter the promo code in the discount field</span>
              </li>
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </span>
                <span>Your discount will be applied automatically</span>
              </li>
            </ol>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Shop?</h2>
          <Link href="/shop">
            <Button size="lg">Start Shopping Now</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
