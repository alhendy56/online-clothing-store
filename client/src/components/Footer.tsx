import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Shop */}
          <div>
            <h3 className="font-bold text-lg mb-4">Shop</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/shop?category=hoodies" className="hover:text-blue-400">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link href="/shop?category=sweatpants" className="hover:text-blue-400">
                  Sweatpants
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-blue-400">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/promotions" className="hover:text-blue-400">
                  Promotions
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="mailto:support@wantsneeds.com" className="hover:text-blue-400">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400">
                  Returns
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-blue-400">
                  About Us
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="font-bold text-lg mb-4">Follow Us</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-blue-400">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400">
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Wants & Needs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
