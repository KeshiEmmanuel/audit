"use client";
import { FormEvent } from "react";
import { useRef } from "react";

const ScanPage = () => {
  const userWebsiteURLRef = useRef<HTMLInputElement>(null);
  const userEmailRef = useRef<HTMLInputElement>(null);
  async function handleScan(e: FormEvent) {
    e.preventDefault();
    const userWebsiteValue = userWebsiteURLRef.current?.value;
    const userEmail = userEmailRef.current?.value;

    try {
      const response = await fetch("/api/payment/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website_url: userWebsiteValue,
          user_email: userEmail,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create checkout");
      }

      const { checkoutUrl } = await response.json();

      // Redirect to Lemon Squeezy checkout
      window.location.href = checkoutUrl;
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to start checkout. Please try again.");
    }
  }
  return (
    <main className="max-w-[1200px] mx-auto">
      <div className="py-30">
        <h1 className="text-center text-5xl font-bold font-slab">
          Check Your Website <br /> Accessiblity
        </h1>
        <p className="text-center font-sans py-4">
          Get an accessibility scan and detailed report to ensure your website
          is ADA & WCAG compliant and accessible to everyone.
        </p>
        <form
          onSubmit={(e) => handleScan(e)}
          className="py-10 flex flex-col bg-white/40 backdrop-blur shadow rounded-lg max-w-[600px] mx-auto px-12 font-sans"
        >
          <div className="py-2">
            <label className="block font-semibold">Website URL</label>
            <input
              ref={userWebsiteURLRef}
              placeholder="example.com"
              className="bg-gray-100  border rounded-xl my-2 block px-6 py-2 border-gray-200 w-full"
            />
            <p className="text-sm text-gray-700">Your website link</p>
          </div>
          <div className="py-2">
            <label className="block font-semibold">Email Address</label>
            <input
              ref={userEmailRef}
              placeholder="johndoe@example.com"
              className="bg-gray-100  border rounded-xl my-2 block px-6 py-2 border-gray-200 w-full"
            />
            <p className="text-sm text-gray-700">
              Your accessiblity report will be sent here
            </p>
          </div>
          <button className="mt-3 button-component--dark py-3 rounded-full">
            Scan My Website
          </button>
        </form>
      </div>
    </main>
  );
};
export default ScanPage;
