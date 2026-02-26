import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sun, Building2, Layers, Phone, Mail } from "lucide-react";

export default function SolarEnterprisesWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="flex justify-between items-center p-6 shadow-md bg-white sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-green-600">GreenFuture Enterprises</h1>
        <nav className="space-x-6 hidden md:block">
          <a href="#home" className="hover:text-green-600">Home</a>
          <a href="#services" className="hover:text-green-600">Services</a>
          <a href="#about" className="hover:text-green-600">About</a>
          <a href="#contact" className="hover:text-green-600">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="text-center py-20 px-6 bg-gradient-to-r from-green-100 to-green-50">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Powering Sustainable & Modern Infrastructure
        </motion.h2>
        <p className="max-w-2xl mx-auto text-lg mb-8">
          We specialize in Solar Panel Solutions and diversified partnership businesses including PVC Windows, Plywood Supply, and Building Materials.
        </p>
        <Button className="rounded-2xl px-6 py-3 text-lg">Get a Free Consultation</Button>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12">Our Businesses</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <Sun className="mx-auto mb-4 h-12 w-12 text-green-600" />
              <h4 className="text-xl font-semibold mb-2">Solar Panel Solutions</h4>
              <p>
                Residential, Commercial & Industrial solar installations with high-efficiency panels and maintenance support.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <Building2 className="mx-auto mb-4 h-12 w-12 text-green-600" />
              <h4 className="text-xl font-semibold mb-2">PVC Windows & Doors</h4>
              <p>
                Durable, weather-resistant PVC window and door solutions for homes, apartments, and commercial buildings.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <Layers className="mx-auto mb-4 h-12 w-12 text-green-600" />
              <h4 className="text-xl font-semibold mb-2">Plywood & Building Materials</h4>
              <p>
                Premium quality plywood and interior construction materials supplied through trusted partnerships.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">About Us</h3>
          <p className="text-lg leading-relaxed">
            GreenFuture Enterprises is committed to delivering sustainable energy solutions and high-quality building products. Our mission is to provide eco-friendly and durable infrastructure solutions for modern living. With strong partnerships and technical expertise, we ensure customer satisfaction and long-term value.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 bg-green-50">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Contact Us</h3>
          <p className="mb-6">Let’s discuss your project today.</p>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <div className="flex items-center gap-2 justify-center">
              <Phone /> <span>+91 XXXXX XXXXX</span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <Mail /> <span>info@greenfuture.com</span>
            </div>
          </div>
          <Button className="mt-8 rounded-2xl px-6 py-3">Request Callback</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-6 bg-gray-800 text-white">
        © {new Date().getFullYear()} GreenFuture Enterprises. All rights reserved.
      </footer>
    </div>
  );
}
