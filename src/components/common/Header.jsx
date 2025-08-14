import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-[#1a2332] text-white sticky top-0 z-50 shadow-lg py-4">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-18">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img src={"/images/fullLogo.svg"} alt={"Full Logo"} />
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            {/* Login Button */}
            <Button className="bg-[#f4c430] hover:bg-[#e6b82a] text-black font-semibold px-6 py-2 rounded-md text-sm transition-all duration-300">
              LOGIN
            </Button>

            {/* Shopping Cart */}
            <button className="p-2 hover:bg-white/10 rounded-md transition-colors duration-300">
              <ShoppingCart className="h-7 w-7 text-white" />
            </button>

            <button className="p-2 hover:bg-white/10 rounded-md transition-colors duration-300">
              <img
                src={"/images/usFlag.svg"}
                alt={"Full Logo"}
                className="h-7 w-7"
              />
            </button>

            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10 p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-7 w-7" />
              ) : (
                <Menu className="h-7 w-7" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
