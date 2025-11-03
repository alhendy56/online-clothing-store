import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import {
  categories,
  products,
} from "./drizzle/schema";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}

async function seed() {
  try {
    // Parse the connection string
    const url = new URL(DATABASE_URL);
    const connection = await mysql.createConnection({
      host: url.hostname,
      port: url.port ? parseInt(url.port) : 3306,
      user: url.username,
      password: url.password,
      database: url.pathname.slice(1),
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      ssl: {},
    });

    const db = drizzle(connection);

    console.log("Seeding categories...");
    
    // Insert categories
    const categoryData = [
      { name: "Hoodies", slug: "hoodies", colorCode: "#6366F1" },
      { name: "Sweatpants", slug: "sweatpants", colorCode: "#EC4899" },
      { name: "T-Shirts", slug: "tshirts", colorCode: "#F59E0B" },
      { name: "Jackets", slug: "jackets", colorCode: "#10B981" },
    ];

    await db.insert(categories).values(categoryData);
    console.log("Categories inserted");

    console.log("Seeding products...");

    // Insert products
    const productData = [
      {
        name: "Black Hoodie",
        description: "Comfortable black hoodie for everyday wear",
        price: 7499, // $74.99
        categoryId: 1,
        imageUrl:
          "https://images.unsplash.com/photo-1556821552-5f63f4b37a9f?w=300&h=300&fit=crop",
        color: "Black",
        size: "M",
        stock: 10,
      },
      {
        name: "Gray Hoodie",
        description: "Soft gray hoodie perfect for any season",
        price: 7499,
        categoryId: 1,
        imageUrl:
          "https://images.unsplash.com/photo-1556821552-5f63f4b37a9f?w=300&h=300&fit=crop",
        color: "Gray",
        size: "M",
        stock: 8,
      },
      {
        name: "Black Baggy Sweatpants",
        description: "Stylish baggy sweatpants in black",
        price: 6999, // $69.99
        categoryId: 2,
        imageUrl:
          "https://images.unsplash.com/photo-1506629082632-2d716eb3c4d3?w=300&h=300&fit=crop",
        color: "Black",
        size: "M",
        stock: 12,
      },
      {
        name: "Gray Baggy Sweatpants",
        description: "Comfortable gray baggy sweatpants",
        price: 6999,
        categoryId: 2,
        imageUrl:
          "https://images.unsplash.com/photo-1506629082632-2d716eb3c4d3?w=300&h=300&fit=crop",
        color: "Gray",
        size: "M",
        stock: 15,
      },
      {
        name: "White T-Shirt",
        description: "Classic white t-shirt for any occasion",
        price: 2999, // $29.99
        categoryId: 3,
        imageUrl:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
        color: "White",
        size: "M",
        stock: 20,
      },
      {
        name: "Navy T-Shirt",
        description: "Versatile navy blue t-shirt",
        price: 2999,
        categoryId: 3,
        imageUrl:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
        color: "Navy",
        size: "M",
        stock: 18,
      },
      {
        name: "Black Bomber Jacket",
        description: "Sleek black bomber jacket",
        price: 9999, // $99.99
        categoryId: 4,
        imageUrl:
          "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=300&h=300&fit=crop",
        color: "Black",
        size: "M",
        stock: 5,
      },
      {
        name: "Navy Windbreaker",
        description: "Lightweight navy windbreaker jacket",
        price: 7999, // $79.99
        categoryId: 4,
        imageUrl:
          "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=300&h=300&fit=crop",
        color: "Navy",
        size: "M",
        stock: 7,
      },
    ];

    await db.insert(products).values(productData);
    console.log("Products inserted");

    console.log("✅ Database seeded successfully!");
    await connection.end();
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();
