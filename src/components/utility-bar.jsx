import { ChevronDown, Phone, User } from "lucide-react";
import { Button } from "./ui/button";

export function UtilityBar() {
  return (
    <div className="bg-gray-50 border-b border-gray-200 py-2 px-4">
      <div className="max-w-7xl mx-auto flex justify-end items-center gap-6 text-sm">
        <Button
          variant="ghost"
          size="sm"
          className="text-gray-600 hover:text-gray-900"
        >
          <span className="text-orange-500 mr-1">📍</span>
          Resources
          <ChevronDown className="ml-1 h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className="text-gray-600 hover:text-gray-900"
        >
          <Phone className="mr-1 h-4 w-4 text-orange-500" />
          Call Now
          <ChevronDown className="ml-1 h-4 w-4" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          className="text-gray-600 hover:text-gray-900"
        >
          <User className="mr-1 h-4 w-4 text-orange-500" />
          Log In
        </Button>
      </div>
    </div>
  );
}
