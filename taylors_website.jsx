import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ClearPathWebCo() {
  const [showModal, setShowModal] = useState(false);

  const handleStartProject = () => {
    const pricingSection = document.querySelector('section#pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBuildWebsite = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <div className="font-sans text-gray-900 bg-gray-50">
      {/* Hero */}
      <section className="py-24 px-4 text-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight"
          >
            Professional Websites That Help Businesses Thrive
          </motion.h1>
          <p className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Intuitive websites designed to convert visitors into loyal customers.
          </p>
          <Button onClick={handleStartProject} size="lg" className="bg-blue-700 text-white hover:bg-blue-800">Start Your Project</Button>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <Card className="rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4">Website Strategy & Consulting</h3>
                <p>
                  Collaborative consulting to understand your business, goals, and vision so we can design a website that works for your business.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4">Custom Website Design</h3>
                <p>
                  Crafting sleek, responsive websites that align with your brand and business objectives, creating a memorable experience that sets you apart from the competition.
                </p>
              </CardContent>
            </Card>
            <Card className="rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4">Ongoing Support</h3>
                <p>
                  Updates, fixes, and improvements so your site stays fast, secure, and always up-to-date.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">Pricing</h2>
          <Card className="rounded-3xl shadow-xl">
            <CardContent className="p-10">
              <h3 className="text-2xl sm:text-3xl font-semibold mb-4">Business Website + Care Plan</h3>
              <p className="text-3xl sm:text-4xl font-bold mb-2">$1,000</p>
              <p className="text-sm mb-6">then $150 / month ongoing</p>
              <ul className="space-y-3 text-left max-w-md mx-auto text-gray-700">
                <li>• Custom-designed website (up to 5 pages)</li>
                <li>• Optimized for desktop and mobile devices</li>
                <li>• Responsive layout that works on any screen size</li>
              </ul>
              <Button onClick={handleBuildWebsite} size="lg" className="mt-6 w-full max-w-sm bg-blue-700 text-white hover:bg-blue-800">Build My Website</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Modal for Contact Form */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="bg-white border-4 border-black rounded-2xl p-8 w-full max-w-lg relative pointer-events-auto">
            <Button onClick={handleCloseModal} className="absolute top-4 right-4">X</Button>
            <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
            <form className="space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="block text-gray-700">Name *</label>
                <input type="text" required className="w-full border rounded-md p-2" />
              </div>
              <div>
                <label className="block text-gray-700">Email Address *</label>
                <input type="email" required className="w-full border rounded-md p-2" />
              </div>
              <div>
                <label className="block text-gray-700">Phone Number *</label>
                <input type="tel" required className="w-full border rounded-md p-2" />
              </div>
              <div>
                <label className="block text-gray-700">Business Name *</label>
                <input type="text" required className="w-full border rounded-md p-2" />
              </div>
              <div>
                <label className="block text-gray-700">What do you need help with? *</label>
                <select defaultValue="" required className="w-full border rounded-md p-2">
                  <option value="" disabled hidden></option>
                  <option>New website</option>
                  <option>Redesign</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700">Current Website (if any)</label>
                <input type="text" className="w-full border rounded-md p-2" />
              </div>
              <div>
                <label className="block text-gray-700">Additional Info</label>
                <textarea className="w-full border rounded-md p-2" rows={3}></textarea>
              </div>
              <Button type="submit" className="bg-blue-700 text-white hover:bg-blue-800 w-full">Send</Button>
            </form>
          </div>
        </div>
      )}

      {/* Website Examples */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">Website Examples</h2>
          <p className="text-gray-700 mb-8">Select a website to see more details:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            <Card className="rounded-3xl shadow-lg p-8 h-48 flex items-center justify-center">
              <p className="text-gray-400">Example 1</p>
            </Card>
            <Card className="rounded-3xl shadow-lg p-8 h-48 flex items-center justify-center">
              <p className="text-gray-400">Example 2</p>
            </Card>
            <Card className="rounded-3xl shadow-lg p-8 h-48 flex items-center justify-center">
              <p className="text-gray-400">Example 3</p>
            </Card>
          </div>
        </div>
      </section>

      {/* About (Moved to bottom) */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center">About Us</h2>
          <p className="mb-4 text-gray-700 text-center">
            We have been building professional websites for government customers for over 10 years, helping agencies deliver reliable and secure websites.
          </p>
          <p className="text-gray-700 text-center">
            After a decade working in the public sector, we now help businesses establish a strong online presence with the same level of care and professionalism.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center text-sm">
        © 2025 ClearPath Web Co. All rights reserved.
      </footer>
    </div>
  );
}
