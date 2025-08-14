import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function NewsletterSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-sm font-medium text-gray-600 tracking-wider uppercase mb-4">
              STAY IN THE LOOP
            </p>
            <h2 className="text-4xl lg:text-5xl font-serif text-slate-700 mb-6">
              Join Our Newsletter
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
              Stay ahead of the pack with the latest news, web design advice,
              and digital insights, delivered straight to your inbox.
            </p>

            {/* Email Form */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto lg:mx-0">
              <Input
                type="email"
                placeholder="Please Enter Email"
                className="flex-1 h-12 px-4 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
              />
              <Button className="h-12 px-8 bg-orange-500 hover:bg-orange-600 text-white font-medium tracking-wide">
                JOIN
              </Button>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="flex-shrink-0">
            <img
              src="/images/newsletter-illustration.png"
              alt="Newsletter signup illustration"
              width={300}
              height={200}
              className="w-72 h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
