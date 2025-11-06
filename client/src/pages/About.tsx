import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { Users, Award, Truck, Heart } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Heart,
      title: "Quality Products",
      description: "We offer premium clothing with the best quality materials",
    },
    {
      icon: Truck,
      title: "Fast Shipping",
      description: "Free and fast shipping on all orders",
    },
    {
      icon: Award,
      title: "Best Prices",
      description: "Competitive prices and regular discounts",
    },
    {
      icon: Users,
      title: "Customer Support",
      description: "24/7 customer support to help you",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">About Wants & Needs</h1>
          <p className="text-xl">Your destination for premium clothing and fashion</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Our Story */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            Wants & Needs was founded with a simple mission: to provide high-quality,
            affordable clothing that makes people feel confident and stylish. We believe
            that everyone deserves access to fashionable clothing without breaking the bank.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            Since our launch, we've been committed to delivering exceptional products,
            outstanding customer service, and a seamless shopping experience. Our team
            works tirelessly to curate the best collection of clothing for men and women.
          </p>
        </section>

        {/* Why Choose Us */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index}>
                  <CardHeader>
                    <Icon size={32} className="text-blue-500 mb-2" />
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Values */}
        <section className="mb-16 bg-gray-50 p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-6">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-2">Quality</h3>
              <p className="text-gray-600">
                We never compromise on quality. Every product is carefully selected
                and tested before reaching our customers.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Integrity</h3>
              <p className="text-gray-600">
                We believe in honest business practices and transparent communication
                with our customers.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Innovation</h3>
              <p className="text-gray-600">
                We continuously improve our services and stay updated with the latest
                fashion trends.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Shop?</h2>
          <p className="text-gray-600 mb-6">
            Discover our amazing collection of clothing today
          </p>
          <Link href="/shop">
            <Button size="lg">Shop Now</Button>
          </Link>
        </section>
      </div>
    </div>
  );
}
