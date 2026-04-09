import React from "react";
// Option A – with alias:
//import ProductPage from "@/app/(product)/product[slug]/ProductPage";
// or Option B – relative path:
 import ProductPage from './ProductPage';
import { notFound } from "next/navigation";

const SPECIAL_SLUGS = [
  "ideal-d24-pro",
  "ideal-la-bella-black",
  "ideal-la-bella-white",
  "ideal-e61-elegante",
  "ideal-tech-brew-automatic",
  "barista-perfetto",
];

export default function FlagshipProductPage({ params }) {
  const { slug } = params;

  if (!SPECIAL_SLUGS.includes(slug)) {
    return notFound();
  }

  return <ProductPage slug={slug} />;
}