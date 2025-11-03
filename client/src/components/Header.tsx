import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ShoppingCart, LogIn, LogOut } from "lucide-react";
import { Link } from "wouter";
import { getLoginUrl } from "@/const";
import { APP_LOGO, APP_TITLE } from "@/const";
import SearchBar from "./SearchBar";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="text-2xl font-bold text-black">
              {APP_LOGO ? <img src={APP_LOGO} alt={APP_TITLE} className="h-8" /> : APP_TITLE}
            </div>
          </Link>

          {/* Navigation & Search - Desktop */}
          <div className="hidden md:flex items-center gap-6 flex-1 justify-center">
            <nav className="flex items-center gap-8">
              <Link href="/" className="text-sm font-medium hover:text-gray-600">
                Home
              </Link>
              <Link href="/shop?category=hoodies" className="text-sm font-medium hover:text-gray-600">
                Hoodies
              </Link>
              <Link href="/shop?category=sweatpants" className="text-sm font-medium hover:text-gray-600">
                Sweatpants
              </Link>
              <Link href="/shop" className="text-sm font-medium hover:text-gray-600">
                Shop All
              </Link>
            </nav>
            <SearchBar />
          </div>

          {/* Right Actions - Desktop */}
          <div className="hidden md:flex items-center gap-4 flex-shrink-0">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-600">{user?.name}</span>
                <button
                  onClick={() => logout()}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </>
            ) : (
              <a href={getLoginUrl()} className="p-2 hover:bg-gray-100 rounded-lg">
                <LogIn size={20} />
              </a>
            )}

            <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg">
              <ShoppingCart size={20} />
              <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg flex-shrink-0"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-4 pb-4">
            <SearchBar />
            <nav className="flex flex-col gap-4">
              <Link href="/" className="text-sm font-medium hover:text-gray-600">
                Home
              </Link>
              <Link href="/shop?category=hoodies" className="text-sm font-medium hover:text-gray-600">
                Hoodies
              </Link>
              <Link href="/shop?category=sweatpants" className="text-sm font-medium hover:text-gray-600">
                Sweatpants
              </Link>
              <Link href="/shop" className="text-sm font-medium hover:text-gray-600">
                Shop All
              </Link>
            </nav>
            <div className="flex items-center gap-4 pt-4 border-t">
              {isAuthenticated ? (
                <>
                  <span className="text-sm text-gray-600 flex-1">{user?.name}</span>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <LogOut size={20} />
                  </button>
                </>
              ) : (
                <a href={getLoginUrl()} className="p-2 hover:bg-gray-100 rounded-lg flex-1">
                  <LogIn size={20} />
                </a>
              )}
              <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg">
                <ShoppingCart size={20} />
                <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
