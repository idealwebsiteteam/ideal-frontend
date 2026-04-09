"use client";

import { useState, useEffect } from 'react';
import { Building2, Wrench, BadgeIndianRupee, Headset, Gauge, CheckCircle2 } from "lucide-react";


export default function CoffeePageClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Schema Objects
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Commercial Coffee Machines for Cafes & Restaurants | Ideal Coffee Machines",
    "url": "https://idealcoffeemachines.com/lp/commercial-coffee-machine",
    "description": "Explore commercial coffee machines for cafes, restaurants, hotels, and offices. Models include Barista Perfetto, D24 Pro, La Bella Black, La Bella White, E61 Elegante, and Tech Brew Automatic.",
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://idealcoffeemachines.com" },
        { "@type": "ListItem", "position": 2, "name": "Coffee Machines", "item": "https://idealcoffeemachines.com/lp/commercial-coffee-machine" }
      ]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Which machine is best for a small café?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The D24 Pro Espresso Machine is a compact multi-boiler model built for efficiency and consistency, ideal for small cafés."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer installation and training?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Ideal provides professional installation and barista training for commercial buyers across India."
        }
      }
    ]
  };

  // Modal handlers
  const openQuoteModal = () => {
    setIsModalOpen(true);
    setSubmitted(false);
  };
  const closeQuoteModal = () => setIsModalOpen(false);

  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyiNtHeOl1xiByL81J65GwUY4LFDkMAFxQVsZWtU3WFG_nL0Qo5FRn4SRykFjGRszte/exec";

  const handleQuoteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    formData.append("page_url", window.location.href);
    formData.append("type", "machines_listing_quote");

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        body: formData,
        mode: "no-cors",
      });

      window.location.href = "#thank-you?utm_source=website&utm_medium=quote_submit&utm_campaign=commercial_coffee_machines_landing_page";

      setSubmitted(true);
      
      await new Promise((res) => setTimeout(res, 800));
      setSubmitted(true);
      setTimeout(() => {
        closeQuoteModal();
      }, 2000);
    } catch (err) {
      console.error("Error submitting form", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const products = [
    { name: "Barista Perfetto", img: "https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1744283146_8887.webp", link: "https://idealcoffeemachines.com/flagship/barista-perfetto" },
    { name: "Ideal D24 Pro", img: "https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1762756703_1183.webp", link: "https://idealcoffeemachines.com/flagship/ideal-d24-pro" },
    { name: "Ideal La Bella Black", img: "https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1746002715_5151.webp", link: "https://idealcoffeemachines.com/flagship/ideal-la-bella-black" },
    { name: "Ideal La Bella White", img: "https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1762315854_4973.webp", link: "https://idealcoffeemachines.com/flagship/ideal-la-bella-white" },
    { name: "Ideal E61 Elegante", img: "https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1744633589_4384.webp", link: "https://idealcoffeemachines.com/flagship/ideal-e61-elegante" },
    { name: "Ideal Tech Brew Automatic", img: "https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1744878750_8422.webp", link: "https://idealcoffeemachines.com/flagship/ideal-tech-brew-automatic" }
  ];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .fade-in { opacity: 0; transform: translateY(12px); animation: fadeUp .6s ease forwards; }
        @keyframes fadeUp { to { opacity: 1; transform: translateY(0); } }
        .scale-in { animation: scaleIn 0.3s ease-out forwards; }
        @keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      `}} />

      <main className="min-h-screen bg-neutral-50 text-neutral-900 pb-20">
        
        {/* --- MODAL --- */}
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
             <div className="bg-white p-8 rounded-3xl max-w-md w-full relative shadow-2xl scale-in">
                <button onClick={closeQuoteModal} className="absolute right-5 top-5 text-gray-400 hover:text-black text-xl">✕</button>
                
                {!submitted ? (
                  <>
                    <h2 className="text-2xl font-bold mb-1">Get a Custom Quote</h2>
                    <p className="text-sm text-gray-500 mb-6">Share your details and we’ll get back to you with the best recommendation.</p>
                    <form className="space-y-4" onSubmit={handleQuoteSubmit}>
                      <input name="name" type="text" placeholder="Enter your name " className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black" required />
                      <input name="email" pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$" type="email" placeholder="you@exmaple.com" className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black" required />
                      <input name="phone" type="number" placeholder="Phone Number" className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black" required />
                      <textarea
                        name="message"
                        rows={3}
                        placeholder="Tell us about your requirement"
                        className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:ring-2 focus:ring-black"
                        required
                      />
                      
                      <button disabled={isSubmitting} type="submit" className="w-full bg-black text-white p-4 rounded-xl font-bold shadow-lg flex justify-center items-center gap-2 disabled:opacity-70">
                        {isSubmitting ? "Submitting..." : "Submit Request"}
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold">Thank You!</h2>
                    <p className="text-gray-600 mt-2">Our team will contact you shortly.</p>
                  </div>
                )}
             </div>
          </div>
        )}

        {/* <!-- Get Quote Modal --> */}
    <div
  id="quoteModal"
  className="fixed inset-0 z-50 hidden items-center justify-center bg-black/50 px-4"
  aria-hidden="true"
>
  <div
    className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl relative"
    role="dialog"
    aria-modal="true"
    aria-labelledby="quoteModalTitle"
>
    {/* */}
    <div id="quoteProgress" className="absolute left-0 top-0 h-1 w-0 bg-black transition-all duration-500"></div>

    {/* */}
    <button
      type="button"
      className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 focus:outline-none cursor-pointer"
      aria-label="Close"
      onClick={closeQuoteModal}
    >
      ✕
    </button>

    <h2 id="quoteModalTitle" className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">
      Get a Custom Quote
    </h2>
    <p className="text-sm text-gray-500 mb-5">
      Share your details and we’ll get back to you with the best recommendation.
    </p>

    <form id="quoteForm" className="space-y-4" onSubmit={handleQuoteSubmit}>
      {/* Name */}
      <div>
        <label htmlFor="quoteName" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
        <input
          type="text" id="quoteName" name="name" required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-black/70 focus:border-black/70 cursor-text"
          placeholder="Enter your name"
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="quoteEmail" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input
          type="email" id="quoteEmail" name="email" required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-black/70 focus:border-black/70 cursor-text"
          placeholder="you@example.com"
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="quotePhone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
        <input
          type="tel" id="quotePhone" name="phone" required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-black/70 focus:border-black/70 cursor-text"
          placeholder="+91 98765 43210"
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="quoteMessage" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
        <textarea
          id="quoteMessage"
          name="message"
          rows={3}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-black/70 focus:border-black/70 cursor-text resize-none"
          placeholder="Your Message / Requirements"
        ></textarea>
      </div>

      {/* Submit button */}
      <button
        id="quoteSubmitBtn"
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-black text-white px-4 py-2.5 text-sm font-medium hover:bg-black/90 transition cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed group"
      >
        <span id="quoteBtnText" className="cursor-pointer group-disabled:cursor-not-allowed">
          Submit Request
        </span>
      </button>


      <p id="quoteSuccess" className="hidden text-sm text-green-600 mt-2 font-medium text-center">
        Thank you! Your request has been submitted.
      </p>
    </form>
</div>
</div>

        {/* <!-- WhatsApp FAB --> */}
        <a id="wa-fab" href="https://wa.link/j5189c?utm_source=website&utm_medium=whatsapp&utm_campaign=commercial_coffee_machines_landing_page" target="_blank" rel="noreferrer"
          className="fixed left-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-white shadow-xl hover:bg-green-600 focus:ring-4 focus:ring-green-300"
          aria-label="Chat on WhatsApp">
          <i data-lucide="message-circle" className="w-5 h-5"></i> WhatsApp
        </a>

        {/* --- HERO SECTION --- */}
        {/* <section className="relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 grid md:grid-cols-2 items-center gap-12">
            <div className="fade-in">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-amber-800 text-xs font-medium">Coffee Machine for Cafe and Restaurant</span>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">Commercial Coffee Machines for Cafes</h1>
              <p className="text-neutral-600 text-lg leading-relaxed mb-8">Advanced technology with expert-grade performance to deliver smooth operations and caffeine-driven efficiency.</p>
              <div className="flex flex-wrap gap-4">
                <button onClick={openQuoteModal} className="bg-black text-white px-10 py-4 rounded-xl font-bold shadow-xl hover:scale-105 transition-all">🛒 Get Quote</button>
                <a href="https://wa.me/918955649723" target="_blank" className="border border-neutral-200 bg-white text-black px-10 py-4 rounded-xl font-bold hover:bg-neutral-50 transition-all">WhatsApp</a>
              </div>
            </div>
            <div className="fade-in">
              <img src="https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1746002722_2470.webp" className="rounded-[2.5rem] shadow-2xl w-full" alt="Hero Machine" />
            </div>
          </div>
        </section> */}

        {/* <!-- WhatsApp FAB --> */}
          <a id="wa-fab" href="https://wa.link/j5189c?utm_source=website&utm_medium=whatsapp&utm_campaign=commercial_coffee_machines_landing_page" target="_blank" rel="noreferrer"
            className="fixed left-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-white shadow-xl hover:bg-green-600 focus:ring-4 focus:ring-green-300"
            aria-label="Chat on WhatsApp">
            <i data-lucide="message-circle" className="w-5 h-5"></i> WhatsApp
          </a>

    <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-neutral-100"></div>
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="fade-in">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-amber-800 text-xs font-medium">
                <i data-lucide="coffee" className="w-4 h-4"></i> Coffee Machine for Cafe and Restaurant
              </span>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">Commercial Coffee Machines for Cafes & Restaurants</h1>
              <p className="mt-4 text-base text-neutral-600 md:text-lg">At Ideal, we understand the pace of commercial spaces. Our coffee machines blend advanced technology with expert-grade performance to deliver smooth operations, high functionality, and refined aesthetics. Experience optimized productivity powered by precision engineering and caffeine-driven efficiency.</p>
              {/* <!-- <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-white px-3 py-1 text-xs text-neutral-700 shadow">coffee machine for cafe and restaurant</span>
                <span className="rounded-full bg-white px-3 py-1 text-xs text-neutral-700 shadow">commercial espresso</span>
                <span className="rounded-full bg-white px-3 py-1 text-xs text-neutral-700 shadow">fully automatic</span>
                <span className="rounded-full bg-white px-3 py-1 text-xs text-neutral-700 shadow">with grinder</span>
                <span className="rounded-full bg-white px-3 py-1 text-xs text-neutral-700 shadow">filter / drip</span>
                <span className="rounded-full bg-white px-3 py-1 text-xs text-neutral-700 shadow">small cafe solutions</span>
              </div> --> */}
              <div className="mt-8 flex gap-2 sm:flex-row">
                <button
                  type="button"
                  className="
                    btn w-full sm:w-auto inline-flex items-center justify-center gap-2 
                    bg-[#3b2d1f] text-white px-4 py-1.5 rounded-sm 
                    cursor-pointer 
                    hover:bg-[#4d3b2a] 
                  "
                  onClick={openQuoteModal}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="lucide lucide-shopping-cart"
                  >
                    <circle cx="8" cy="21" r="1"></circle>
                    <circle cx="19" cy="21" r="1"></circle>
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
                  </svg>
                  Get Quote
                </button>
                
                <a 
                  id="wa-hero" 
                  href="https://wa.link/j5189c?utm_source=website&utm_medium=whatsapp&utm_campaign=commercial_coffee_machines_landing_page" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#25D366] text-white font-medium rounded-lg hover:bg-[#128C7E] transition-all shadow-md hover:shadow-lg active:scale-95"
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="lucide lucide-message-circle"
                  >
                    <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path>
                  </svg>
                  WhatsApp
                </a>
              </div>
              <div className="mt-6 flex items-center gap-1 text-amber-600">
                <span className="text-amber-500 text-lg">★★★★★</span>
                <span className="ml-2 text-sm text-neutral-600">Trusted by cafes & restaurants across India</span>
              </div>
            </div>

            <div className="relative fade-in delay-1">
              <img src="https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1746002722_2470.webp" alt="Commercial espresso machine in a cafe" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl" />
              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl bg-white p-4 shadow-xl md:block">
                <p className="text-sm font-medium">Pan‑India Delivery • Installation • On‑site Training</p>
              </div>
            </div>
          </div>

          {/* Trust badges (static markup, no JS needed) */}
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            <div className="card border-none shadow-sm"><div className="card-content flex items-center gap-4"><i data-lucide="truck" className="w-8 h-8 text-amber-600"></i><div><p className="font-semibold">Pan‑India Delivery & Installation</p><p className="text-sm text-neutral-600">Fast shipping and professional installation for commercial orders.</p></div></div></div>
            <div className="card border-none shadow-sm"><div className="card-content flex items-center gap-4"><i data-lucide="shield-check" className="w-8 h-8 text-amber-600"></i><div><p className="font-semibold">Warranty & On‑Site Support</p><p className="text-sm text-neutral-600">Authorized products with dedicated after‑sales support and servicing.</p></div></div></div>
            <div className="card border-none shadow-sm"><div className="card-content flex items-center gap-4"><i data-lucide="refresh-cw" className="w-8 h-8 text-amber-600"></i><div><p className="font-semibold">Service & Maintenance Plans</p><p className="text-sm text-neutral-600">Flexible maintenance and support options for businesses.  </p></div></div></div>
          </div>
        </div>
    </section>
        

        {/* --- PRODUCTS --- */}
        {/* <section className="py-20 max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-10">Commercial Coffee Machines for Cafe & Restaurant</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <div key={i} className="bg-white rounded-3xl border border-neutral-100 p-5 hover:shadow-xl transition-all group">
                <img src={p.img} alt={p.name} className="w-full aspect-square object-contain mb-4 group-hover:scale-105 transition-transform" />
                <h3 className="text-xl font-bold mb-4">{p.name}</h3>
                <div className="flex justify-between items-center">
                  <button onClick={openQuoteModal} className="bg-neutral-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold">Get Quote</button>
                  <a href={`https://wa.me/918955649723?text=Interested in ${p.name}`} target="_blank" className="text-green-600 font-bold text-sm">WhatsApp</a>
                </div>
              </div>
            ))}
          </div>
        </section> */}

        <section id="products" className="bg-white py-16">
    <div className="mx-auto max-w-7xl px-6">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-3xl font-bold md:text-4xl">Coffee Machines for Your Business</h2>
          <p className="mt-2 max-w-2xl text-neutral-600">Explore commercial espresso, fully automatic, and compact solutions.</p>
        </div>
        {/* <!-- <div className="w-full max-w-sm md:w-auto">
          <input id="search" type="search" placeholder="Search: espresso, automatic, grinder…" className="rounded-xl w-full border border-neutral-300 px-3 py-2" />
        </div> --> */}
      </div>

      {/* <!-- Category blocks --> */}
      <div id="category-wrap">
        {/* <!-- Espresso --> */}
        <div className="mb-12 category-block" data-keywords="commercial espresso machines high-performance cafes restaurants espresso machine for coffee shop espresso coffee machine for cafe commercial espresso machine for small coffee shop">

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* 1 */}
                <div className="max-w-[400px] overflow-hidden rounded-xl bg-[#F8F8F8] border-none shadow-sm transition hover:shadow-md product-card group" data-keywords="Barista Perfetto machine for coffee shop commercial">
        {/* Image Section */}
        <a href="https://idealcoffeemachines.com/flagship/barista-perfetto" className="block relative overflow-hidden">
          <div className="w-full aspect-[4/3] overflow-hidden relative">
            <img 
              src="https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1744283146_8887.webp" 
              alt="Barista Perfetto" 
              className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />
          </div>
        </a>

        {/* Content Section */}
        <div className="card-content p-6">
          <h3 className="text-xl font-medium text-gray-900 mb-6">Barista Perfetto</h3>
          
          <div className="flex items-center justify-between gap-4">
            {/* Get Quote Button - Dark Brown styling */}
            <button
  type="button"
  className="inline-flex items-center justify-center gap-2 bg-[#3b2d1f] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#2a1f15] transition-all active:scale-95 shadow-sm cursor-pointer"
  onClick={openQuoteModal}
>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="lucide lucide-shopping-cart"
  >
    <circle cx="8" cy="21" r="1"></circle>
    <circle cx="19" cy="21" r="1"></circle>
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
  </svg>
  <span className="leading-none">Get Quote</span>
</button>

            {/* WhatsApp Button - Bordered styling as per image */}
            <a 
              href="https://wa.link/j5189c?utm_source=website&utm_medium=whatsapp&utm_campaign=commercial_coffee_machines_landing_page" 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center border border-gray-400 text-gray-800 px-8 py-2.5 rounded-lg font-medium hover:bg-gray-100 transition-all text-sm"
            >
              WhatsApp
            </a>
          </div>
        </div>
                </div>

            {/* 2 */}
            <div className="max-w-[400px] overflow-hidden rounded-xl bg-[#F8F8F8] border-none shadow-sm transition hover:shadow-md product-card group" data-keywords="Ideal D24 Pro 3-Group espresso commercial">
              <a href="https://idealcoffeemachines.com/flagship/ideal-d24-pro" className='block relative overflow-hidden'>
                <div className='w-full aspect-[4/3] overflow-hidden relative'>
                  <img 
                    src="https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1762756703_1183.webp" 
                    alt="Ideal D24 Pro 3-Group" 
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
              />
                </div>
              </a>
              <div className="card-content p-6">
                <h3 className="text-xl font-medium text-gray-900 mb-6">Ideal D24 Pro</h3>
                <div className="flex items-center justify-between gap-4">
                  <button
  type="button"
  className="inline-flex items-center justify-center gap-2 bg-[#3b2d1f] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#2a1f15] transition-all active:scale-95 shadow-sm cursor-pointer"
  onClick={openQuoteModal}
>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="lucide lucide-shopping-cart"
  >
    <circle cx="8" cy="21" r="1"></circle>
    <circle cx="19" cy="21" r="1"></circle>
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
  </svg>
  <span className="leading-none">Get Quote</span>
</button>
                  <a 
              href="https://wa.link/j5189c?utm_source=website&utm_medium=whatsapp&utm_campaign=commercial_coffee_machines_landing_page" 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center border border-gray-400 text-gray-800 px-8 py-2.5 rounded-lg font-medium hover:bg-gray-100 transition-all text-sm"
            >
              WhatsApp
            </a>

                </div>
              </div>
            </div>
            
            {/* 3 */}
             <div className="max-w-[400px] overflow-hidden rounded-xl bg-[#F8F8F8] border-none shadow-sm transition hover:shadow-md product-card group" data-keywords="Ideal La Bella Black espresso small shop overflow:hidden" >
               <a href="https://idealcoffeemachines.com/flagship/ideal-la-bella-black" className='block relative overflow-hidden'>
                 <div className='w-full aspect-[4/3] overflow-hidden relative'>
                   <img 
                     src="https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1746002715_5151.webp" 
                     alt="Ideal La Bella Black" 
                     className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"/>
                 </div>
               </a>
               <div className="card-content p-6">
                 <h3 className="text-xl font-medium text-gray-900 mb-6">Ideal La Bella Black</h3>
                 <div className="flex items-center justify-between gap-4">
                   <button
  type="button"
  className="inline-flex items-center justify-center gap-2 bg-[#3b2d1f] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#2a1f15] transition-all active:scale-95 shadow-sm cursor-pointer"
  onClick={openQuoteModal}
>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="lucide lucide-shopping-cart"
  >
    <circle cx="8" cy="21" r="1"></circle>
    <circle cx="19" cy="21" r="1"></circle>
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
  </svg>
  <span className="leading-none">Get Quote</span>
</button>
                   <a href="https://wa.link/j5189c?utm_source=website&utm_medium=whatsapp&utm_campaign=commercial_coffee_machines_landing_page" className="inline-flex items-center justify-center border border-gray-400 text-gray-800 px-8 py-2.5 rounded-lg font-medium hover:bg-gray-100 transition-all text-sm">WhatsApp</a>
                 </div>
               </div>
             </div>
             
             {/* 4 */}
             <div className="max-w-[400px] overflow-hidden rounded-xl bg-[#F8F8F8] border-none shadow-sm transition hover:shadow-md product-card group" data-keywords="Ideal La Bella White 2-Group espresso machine for coffee shop commercial overflow:hidden">
               <a href="https://idealcoffeemachines.com/flagship/ideal-la-bella-white" className="block relative overflow-hidden">
                 <div className='w-full aspect-[4/3] overflow-hidden relative' >
                   <img 
                     src="https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1762315854_4973.webp" 
                     alt="Ideal La Bella White 2-Group" 
                     className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"/>
                 </div>
               </a>
               <div className="card-content p-6">
                 <h3 className="text-xl font-medium text-gray-900 mb-6">Ideal La Bella White</h3>
                 <div className="flex items-center justify-between gap-4">
                    <button
  type="button"
  className="inline-flex items-center justify-center gap-2 bg-[#3b2d1f] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#2a1f15] transition-all active:scale-95 shadow-sm cursor-pointer"
  onClick={openQuoteModal}
>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="lucide lucide-shopping-cart"
  >
    <circle cx="8" cy="21" r="1"></circle>
    <circle cx="19" cy="21" r="1"></circle>
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
  </svg>
  <span className="leading-none">Get Quote</span>
</button>
                   <a href="https://wa.link/j5189c?utm_source=website&utm_medium=whatsapp&utm_campaign=commercial_coffee_machines_landing_page" className="inline-flex items-center justify-center border border-gray-400 text-gray-800 px-8 py-2.5 rounded-lg font-medium hover:bg-gray-100 transition-all text-sm">WhatsApp</a>
                 </div>
               </div>
             </div>
             
             {/* 5 */}
             <div className="max-w-[400px] overflow-hidden rounded-xl bg-[#F8F8F8] border-none shadow-sm transition hover:shadow-md product-card group" data-keywords="Ideal E61 3-Group espresso commercial" >
               <a href="https://idealcoffeemachines.com/flagship/ideal-e61-elegante" className='block relative overflow-hidden' >
                 <div className='w-full aspect-[4/3] overflow-hidden relative'>
                   <img 
                    src="https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1744633589_4384.webp" 
                    alt="Ideal E61 Elegante 3-Group" 
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                  />
                 </div>
               </a>
               <div className="card-content p-6">
                 <h3 className="text-xl font-medium text-gray-900 mb-6">Ideal E61 Elegante</h3>
                 <div className="flex items-center justify-between gap-4">
                   <button
  type="button"
  className="inline-flex items-center justify-center gap-2 bg-[#3b2d1f] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#2a1f15] transition-all active:scale-95 shadow-sm cursor-pointer"
  onClick={openQuoteModal}
>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="lucide lucide-shopping-cart"
  >
    <circle cx="8" cy="21" r="1"></circle>
    <circle cx="19" cy="21" r="1"></circle>
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
  </svg>
  <span className="leading-none">Get Quote</span>
</button>
                   <a href="https://wa.link/j5189c?utm_source=website&utm_medium=whatsapp&utm_campaign=commercial_coffee_machines_landing_page" className="inline-flex items-center justify-center border border-gray-400 text-gray-800 px-8 py-2.5 rounded-lg font-medium hover:bg-gray-100 transition-all text-sm">WhatsApp</a>
                 </div>
               </div>
             </div>
             
             {/* 6 */}
             <div className="max-w-[400px] overflow-hidden rounded-xl bg-[#F8F8F8] border-none shadow-sm transition hover:shadow-md product-card group" data-keywords="Ideal Tech Brew Automatic 1-Group espresso small shop" >
               <a href="https://idealcoffeemachines.com/flagship/ideal-tech-brew-automatic" className='block relative overflow-hidden' >
                 <div className='w-full aspect-[4/3] overflow-hidden relative' >
                   <img 
                      src="https://img.idealcoffeemachines.com/uploads/products/1200x1200_prod_1744878750_8422.webp" 
                      alt="Ideal Tech Brew Automatic 1-Group" 
                      className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                    />
                 </div>
               </a>
               <div className="card-content p-6">
                 <h3 className="text-xl font-medium text-gray-900 mb-6">Ideal Tech Brew Automatic</h3>
                 <div className="flex items-center justify-between gap-4">
                    <button
  type="button"
  className="inline-flex items-center justify-center gap-2 bg-[#3b2d1f] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#2a1f15] transition-all active:scale-95 shadow-sm cursor-pointer"
  onClick={openQuoteModal}
>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className="lucide lucide-shopping-cart"
  >
    <circle cx="8" cy="21" r="1"></circle>
    <circle cx="19" cy="21" r="1"></circle>
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
  </svg>
  <span className="leading-none">Get Quote</span>
</button>
                   <a href="https://wa.link/j5189c?utm_source=website&utm_medium=whatsapp&utm_campaign=commercial_coffee_machines_landing_page" className="inline-flex items-center justify-center border border-gray-400 text-gray-800 px-8 py-2.5 rounded-lg font-medium hover:bg-gray-100 transition-all text-sm">WhatsApp</a>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
      {/* <!-- /#category-wrap --> */}
    </div>
  </section>
  
        {/* <!-- COMPARISON (static) --> */}
  <section className="bg-neutral-50 py-14">
    <div className="mx-auto max-w-7xl px-6">
      <h2 className="text-3xl font-bold md:text-4xl">Which Coffee Machine is Best for Your Cafe?</h2>
      <p className="mt-2 max-w-3xl text-neutral-600">Compare types to choose the right machine for your service style and volume.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <div className="card border-none shadow-sm"><div className="card-content"><p className="text-sm uppercase tracking-wide text-neutral-500">Espresso</p><p className="mt-1 font-medium">Best For: speciality café</p><p className="mt-2 text-sm text-neutral-600">High throughput & consistency</p></div></div>
        <div className="card border-none shadow-sm"><div className="card-content"><p className="text-sm uppercase tracking-wide text-neutral-500">Fully Automatic</p><p className="mt-1 font-medium">Best For: offices , kiosks , hotels</p><p className="mt-2 text-sm text-neutral-600">One‑touch operation</p></div></div>
        <div className="card border-none shadow-sm">
          <div className="card-content">
            <p className="text-sm uppercase tracking-wide text-neutral-500">Bulk Brew / Drip</p>
            <p className="mt-1 font-medium">Best For: Bulk coffee service</p>
            <p className="mt-2 text-sm text-neutral-600">Efficient brewing for offices, hotels & café.</p>
          </div>
        </div>
        <div className="card border-none shadow-sm">
        <div className="card-content">
            <p className="text-sm uppercase tracking-wide text-neutral-500">Commercial Spaces</p>
            <p className="mt-1 font-medium">Best For: Cafés, Offices & Lounges</p>
            <p className="mt-2 text-sm text-neutral-600">Designed for high performance and consistent output</p>
          </div>
        </div>
        <div className="card border-none shadow-sm"><div className="card-content"><p className="text-sm uppercase tracking-wide text-neutral-500">With Grinder</p><p className="mt-1 font-medium">Best For: small kiosks, home salons, home baristas</p><p className="mt-2 text-sm text-neutral-600">Best flavour</p></div></div>
      </div>
    </div>
  </section>

        {/* --- BENEFITS --- */}
        {/* <section className="bg-white py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-12">Why Ideal for Your Business</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <BenefitCard icon={<Building2 className="text-amber-600 w-8 h-8" />} title="Direct Brand Service" desc="Official brand presence across India." />
              <BenefitCard icon={<Wrench className="text-amber-600 w-8 h-8" />} title="Genuine Spare Parts" desc="Original spares for faster, lasting fixes." />
              <BenefitCard icon={<BadgeIndianRupee className="text-amber-600 w-8 h-8" />} title="Direct Pricing" desc="Better value straight from the brand." />
              <BenefitCard icon={<Headset className="text-amber-600 w-8 h-8" />} title="1-Hour Response" desc="Service call logged within 1 hour." />
              <BenefitCard icon={<Gauge className="text-amber-600 w-8 h-8" />} title="Multi-Boiler Tech" desc="Consistent output during peak hours." />
            </div>
          </div>
        </section> */}

        <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-6">
      <h2 className="text-3xl font-bold md:text-4xl">Why Ideal for Your Business</h2>
    
      <div className="mt-6 grid gap-6 md:grid-cols-3 lg:grid-cols-3">
        {/* <!-- 1: Direct Brand Service --> */}
        <div className="card border-none shadow-sm">
          <div className="card-content flex items-center gap-4">
            <i data-lucide="building-2" className="w-8 h-8 text-amber-600"></i>
            <div>
              <p className="font-semibold">Direct Brand Service, Pan-India</p>
              <p className="text-sm text-neutral-600">No reseller/importer interference—official brand presence across India.</p>
            </div>
          </div>
        </div>
    
        {/* <!-- 2: Spare Parts Availability --> */}
        <div className="card border-none shadow-sm">
          <div className="card-content flex items-center gap-4">
            <i data-lucide="wrench" className="w-8 h-8 text-amber-600"></i>
            <div>
              <p className="font-semibold">Genuine Spare Parts</p>
              {/* <p className="text-sm text-neutral-600">Reliable availability of original spares for faster, lasting fixes.</p> */}
            </div>
          </div>
        </div>
    
        {/* <!-- 3: Better Pricing --> */}
        <div className="card border-none shadow-sm">
          <div className="card-content flex items-center gap-4">
            <i data-lucide="badge-indian-rupee" className="w-8 h-8 text-amber-600"></i>
            <div>
              <p className="font-semibold">Direct-to-Customer Pricing</p>
              <p className="text-sm text-neutral-600">Better value because you buy straight from the brand.</p>
            </div>
          </div>
        </div>
    
        {/* <!-- 4: 1-Hour Service Response --> */}
        <div className="card border-none shadow-sm">
          <div className="card-content flex items-center gap-4">
            <i data-lucide="headset" className="w-8 h-8 text-amber-600"></i>
            <div>
              <p className="font-semibold">1-Hour Service Response</p>
              <p className="text-sm text-neutral-600">Service call logged within 1 hour of complaint for swift support.</p>
            </div>
          </div>
        </div>
    
        {/* <!-- 5: Multi-Boiler Reliability --> */}
        <div className="card border-none shadow-sm">
          <div className="card-content flex items-center gap-4">
            <i data-lucide="gauge" className="w-8 h-8 text-amber-600"></i>
            <div>
              <p className="font-semibold">Multi-Boiler Machines</p>
              <p className="text-sm text-neutral-600">Fewer breakdowns and consistent output during peak hours.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    
  </section>

        {/* --- FAQs --- */}
<section className="bg-neutral-50 py-14">
  <div className="mx-auto max-w-7xl px-6">
    <h2 className="text-3xl font-bold md:text-4xl">FAQs – Coffee Machine for Cafe and Restaurant</h2>

    <div className="mt-6 grid gap-6 md:grid-cols-3">
      {/* <!-- Existing FAQs --> */}
      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">Which machine is best for a small café?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            The D24 Pro Espresso Machine — a compact multi-boiler model built for high efficiency and consistent performance, making it ideal for small cafés.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">Do you offer installation and training?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            Yes — professional installation and barista training are available for commercial orders.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">Can I experience the machines before buying?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            Yes! Visit our Experience Centers  in Delhi, Gurgaon, Mumbai, Jaipur, Pune, Bengaluru, Hyderabad, Chennai, Ahmedabad, and Kolkata to explore our machines in person.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">What support do you provide?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            On-site servicing, maintenance plans, and spare parts sourcing are available across major cities.
          </p>
        </div>
      </div>

      {/* <!-- New Labella FAQs --> */}
      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">Is Labella a multi-boiler machine?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            Yes, Labella features an advanced triple boiler system, ensuring separate temperature control for brewing, steaming, and pre-heating — delivering maximum efficiency and consistency.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">Is the Labella Espresso Machine suitable for high-volume cafés?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            Absolutely. With its multi-boiler system and PID temperature control, Labella maintains stable performance during peak hours. Its stainless steel and copper components ensure durability and long-term reliability.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">What type of coffee can I make with Labella?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            Labella is designed for all espresso-based beverages — from espressos and cappuccinos to lattes, macchiatos, and more.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">Where can the Labella Espresso Machine be used?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            Labella is ideal for specialty cafés, high-end restaurants, and luxury coffee establishments that value precision and excellence in every cup.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">Does Labella support tall cups and takeaway coffee?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            Yes, Labella features an extended workspace to accommodate tall glasses and takeaway cups — preserving crema and flavor without transferring shots.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">How does the PID temperature control benefit espresso extraction?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            PID control ensures precise water temperature, crucial for balanced espresso extraction — resulting in perfect flavor, body, and aroma in every shot.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">What materials are used in Labella machines?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            Labella machines are built with premium stainless steel, copper piping, and high-density shower screens for enhanced durability and consistent coffee quality.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">What after-sales support does Labella provide?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            We offer full after-sales support — including on-site training, video call assistance, and readily available spare parts to ensure your machine’s peak performance for years.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">Do you provide recipes or help setting up a coffee menu?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            Yes, we create customized coffee menus tailored to your audience and business goals — from classic espresso drinks to signature beverages.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">Is a stabilizer necessary?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            Yes, we highly recommend using a stabilizer to protect the machine from power fluctuations, ensuring long-term reliability and consistent performance.
          </p>
        </div>
      </div>

      <div className="card border-none shadow-sm">
        <div className="p-5">
          <h3 className="text-lg font-semibold">Can I take a live demo in my city?</h3>
        </div>
        <div className="px-5 pb-5">
          <p className="text-neutral-700">
            Absolutely! Schedule a <strong>live video call demo</strong> from your city and experience our coffee machines in real time. 
            Sit back, relax, and explore every feature — no need to step out or face traffic. Convenience, delivered to your screen.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

    {/* <!-- BOTTOM CTA --> */}
  <section className="sticky bottom-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
    <div className="mx-auto max-w-7xl px-6 py-3">
      <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-sm text-neutral-700">Ready to equip your cafe or restaurant? Get a tailored quote from Ideal.</p>
        <div className="flex items-center gap-3">
                    <button
                  type="button"
                  className=" sticky-btn
                    btn w-full sm:w-auto inline-flex items-center justify-center gap-2 
                    bg-[#3b2d1f] text-white px-4 py-1.5 rounded-sm 
                    cursor-pointer 
                    hover:bg-[#4d3b2a] 
                  "
                  onClick={openQuoteModal}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="lucide lucide-shopping-cart"
                  >
                    <circle cx="8" cy="21" r="1"></circle>
                    <circle cx="19" cy="21" r="1"></circle>
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
                  </svg>
                  Get Quote
                </button>
          <a id="wa-bottom" href="https://wa.link/j5189c?utm_source=website&utm_medium=whatsapp&utm_campaign=commercial_coffee_machines_landing_page" target="_blank" rel="noreferrer" className="btn btn-secondary">WhatsApp</a>    
        </div>
      </div>
    </div>
  </section>
  
  <section className="coffee-section">
    <h2>Coffee Machines for Cafes, Shops and Restaurants</h2>
    <p>
      <strong>At Ideal Coffee Machines</strong>, we offer a complete range of premium coffee machines for cafes, restaurants, bakeries, offices, and more. 
      The right coffee machine defines the taste, consistency, and speed that keeps your customers coming back. Whether you’re setting up a new café or upgrading your commercial setup, 
      we bring the latest technology and reliability to every brew.
    </p>
  
    <h3>Coffee Machines for Cafes</h3>
    <p>
      Choosing the <strong>best coffee machine for cafes</strong> means combining performance with quality. 
      Our range includes compact to large-scale commercial models, ensuring your café delivers perfect espresso shots and consistent flavor — cup after cup.
    </p>
  
    <h3>Coffee Machines for Specialty Cafes</h3>
    <p>
      For <strong>specialty coffee cafés</strong> focused on precision and craft, our <strong>multi-boiler coffee machines</strong> offer advanced temperature stability, 
      allowing baristas to experiment with unique profiles and serve coffee at its finest expression.
    </p>
  
    <h3>Coffee Machines for Bakeries</h3>
    <p>
      Elevate your <strong>bakery menu</strong> with a professional espresso machine that complements your pastries and desserts. 
      Compact and efficient, these machines fit seamlessly into small counters while maintaining café-grade output.
    </p>
  
    <h3>Coffee Machines for Coffee Vans</h3>
    <p>
      Looking to go mobile? Our <strong>coffee machines for coffee vans</strong> are designed for portability, energy efficiency, and quick brewing — perfect for on-the-go service without compromise on quality.
    </p>
  
    <h3>Best Coffee Machines to Buy</h3>
    <p>
      Explore the <strong>best coffee machines to buy in India</strong> — from entry-level barista models to high-end commercial units. 
      Each machine is crafted for durability, easy maintenance, and superior extraction performance.
    </p>
  
    <h3>Multi-Boiler Coffee Machines</h3>
    <p>
      Our <strong>multi-boiler espresso machines</strong> ensure independent temperature control for brewing and steaming, minimizing downtime and delivering unmatched consistency — even during rush hours.
    </p>
  
    <h3>IoT-Enabled Coffee Machines</h3>
    <p>
      Step into the future with <strong>IoT-enabled coffee machines</strong> that offer smart monitoring, performance tracking, and real-time diagnostics for seamless operation and maximum uptime.
    </p>
  
    <h3>Latest Technology Coffee Machines</h3>
    <p>
      Stay ahead of trends with our <strong>latest technology coffee machines</strong> — featuring energy-efficient boilers, touch-screen interfaces, programmable dosing, and AI-assisted brewing precision.
    </p>
  
    <h3>Coffee Machines for Restaurants</h3>
    <p>
      <strong>Restaurants</strong> need reliability during peak hours. Our <strong>commercial coffee machines for restaurants</strong> are built for heavy use, fast steaming, and consistent output throughout service.
    </p>
  
    <h3>Coffee Machines for Offices, Salons & Co-Working Spaces</h3>
    <p>
      Add convenience to your workspace with <strong>automatic coffee machines</strong> designed for <strong>offices, salons, and co-working spaces</strong>. 
      Easy to operate and low-maintenance, they keep your teams and clients energized all day.
    </p>
  
    <h3>What Makes Ideal Different?</h3>
    <p>
      At <strong>Ideal Coffee Machines</strong>, innovation meets craftsmanship. Each model blends advanced brewing technology with durable design — delivering consistency, speed, and a flawless coffee experience for every business.
    </p>
    
    <h4 className="mt-6 text-xl font-semibold">Standout Features of Ideal Coffee Machines</h4>
    
    <ul className="mt-4 space-y-3 text-neutral-700">
      <li>
        <strong>Multi-Boiler Coffee Machines:</strong> Precision brewing with simultaneous steaming ensures perfect consistency, even during peak hours.
      </li>
      <li>
        <strong>Stainless Steel Boilers:</strong> Premium, corrosion-resistant boilers maintain heat efficiently and preserve the authentic coffee flavor.
      </li>
      <li>
        <strong>Premium Metal Body Design:</strong> Robust metal construction with a sleek, modern finish — built to last and enhance any café or hotel setup.
      </li>
      <li>
        <strong>Spacious Cup Area for Takeaways:</strong> Extended working area accommodates tall takeaway cups effortlessly.
      </li>
      <li>
        <strong>Real-Time Temperature Monitoring:</strong> Smart sensors maintain precise temperature control for optimal extraction.
      </li>
      <li>
        <strong>PID-Controlled Espresso Machines:</strong> Advanced PID technology ensures perfect temperature stability for balanced espresso flavor.
      </li>
      <li>
        <strong>E61 Group Heads:</strong> Renowned for superior thermal stability and water flow, delivering consistent quality for specialty coffee.
      </li>
      <li>
        <strong>IoT Connectivity:</strong> Control, monitor, and customize brew settings via smartphone — complete with cleaning and maintenance reminders for peak performance.
      </li>
    </ul>
    
  </section>      

        {/* --- STICKY BOTTOM BAR --- */}
        {/* <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-t border-neutral-200 py-3 px-6 shadow-lg">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-sm font-medium text-neutral-700">Ready to equip your cafe or restaurant?</p>
            <div className="flex gap-3 w-full md:w-auto">
              <button onClick={openQuoteModal} className="flex-1 md:flex-none bg-black text-white px-6 py-2.5 rounded-lg text-sm font-bold">Get Quote</button>
              <a href="https://wa.me/918955649723" target="_blank" className="flex-1 md:flex-none border border-neutral-300 bg-white text-center px-6 py-2.5 rounded-lg text-sm font-bold">WhatsApp</a>
            </div>
          </div>
        </div> */}

      </main>
    </>
  );
}


function BenefitCard({ icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="flex items-start gap-4 p-4 border border-neutral-50 rounded-2xl hover:bg-white hover:shadow-sm transition-all">
      <div className="shrink-0">{icon}</div>
      <div>
        <h4 className="font-bold text-neutral-900">{title}</h4>
        <p className="text-sm text-neutral-600">{desc}</p>
      </div>
    </div>
  );
  
}