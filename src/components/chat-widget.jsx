import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "./ui/button";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="mb-4 bg-white rounded-lg shadow-lg border border-gray-200 p-4 w-80">
          <div className="flex items-center justify-between mb-3">
            <span className="font-medium text-gray-900">
              Hi. Need any help?
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm text-gray-600">
            We're here to help! Ask us anything about our services.
          </p>
        </div>
      )}

      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="h-14 w-14 rounded-full bg-orange-500 hover:bg-orange-600 shadow-lg"
      >
        <MessageCircle className="h-6 w-6 text-white" />
      </Button>
    </div>
  );
}
