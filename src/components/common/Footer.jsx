import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Send,
  Facebook,
  Twitter,
  Instagram,
  MessageCircle,
  Youtube,
  TextIcon as Telegram,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* Top Contact Section */}
      <div className="py-16 mb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start justify-between mb-12">
            {/* Connect With Us */}
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold tracking-wide mb-2">
                CONNECT
              </h2>
              <h2 className="text-4xl lg:text-5xl font-bold tracking-wide">
                WITH US
              </h2>
            </div>

            {/* Company Logo */}
            <div className="w-24 h-24 flex items-center justify-center">
              <img src={"/images/logoWhite.svg"} alt={"Full Logo"} />
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Address */}
            <div>
              <h3 className="text-[#f4c430] font-bold text-lg mb-4 tracking-wide">
                ADDRESS:
              </h3>
              <div className="text-white space-y-1">
                <p>P.O. BOX 12345</p>
                <p>LAS VEGAS, NEVADA, USA</p>
                <p>89120</p>
              </div>
            </div>

            {/* Phone */}
            <div>
              <h3 className="text-[#f4c430] font-bold text-lg mb-4 tracking-wide">
                PHONE:
              </h3>
              <p className="text-white">702-123-4567</p>
            </div>

            {/* Email */}
            <div>
              <h3 className="text-[#f4c430] font-bold text-lg mb-4 tracking-wide">
                EMAIL:
              </h3>
              <p className="text-white">info@theceoinfluencers.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-12 bg-white"></div>

      {/* Bottom Section */}
      <div className="py-16 mt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className=" mb-12">
            <img src={"/images/fullLogo.svg"} alt={"Full Logo"} />
            <p className="text-lg font-bold tracking-wide mt-2">
              JOIN THE #1 LEADERSHIP COACHING IN THE WORLD
            </p>
          </div>

          {/* Footer Links */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Company */}
            <div>
              <h4 className="text-[#f4c430] font-bold text-lg mb-6 tracking-wide">
                COMPANY
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    Our Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    Returns and Exchange Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    Company Profile
                  </a>
                </li>
              </ul>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-[#f4c430] font-bold text-lg mb-6 tracking-wide">
                LINKS
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    Book a Discovery Call
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter & Community Combined */}
            <div>
              {/* Newsletter */}
              <div className="mb-8">
                <h4 className="text-[#f4c430] font-bold text-lg mb-6 tracking-wide">
                  NEWSLETTER
                </h4>
                <div className="flex gap-2">
                  <Input
                    type="email"
                    placeholder="Email Address"
                    className="bg-white text-black border-none rounded-md flex-1 rounded"
                  />
                  <Button className="bg-[#f4c430] hover:bg-[#e6b82a] text-black px-4 py-2 rounded">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Community */}
              <div>
                <h4 className="text-[#f4c430] font-bold text-lg mb-6 tracking-wide">
                  COMMUNITY
                </h4>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    <Facebook className="h-6 w-6" />
                  </a>
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    <Twitter className="h-6 w-6" />
                  </a>
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    <MessageCircle className="h-6 w-6" />
                  </a>
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    <Youtube className="h-6 w-6" />
                  </a>
                  <a
                    href="#"
                    className="text-white hover:text-[#f4c430] transition-colors"
                  >
                    <Telegram className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center pt-8 border-t border-gray-800">
            <p className="text-gray-400">
              Copyright © 2025 THE CEO INFLUENCERS. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
