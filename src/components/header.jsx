import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 py-4 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <div className="text-2xl font-bold text-gray-900 tracking-tight">
            HOSTWAY
          </div>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
            Get A Website
            <ChevronDown className="ml-1 h-4 w-4" />
          </Button>

          <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
            Domains
          </Button>

          <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
            Hosting
            <ChevronDown className="ml-1 h-4 w-4" />
          </Button>

          <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
            Email
            <ChevronDown className="ml-1 h-4 w-4" />
          </Button>

          <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
            About
          </Button>
        </nav>
      </div>
    </header>
  );
}
