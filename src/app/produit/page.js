"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductClient from "./[slug]/ProductClient";

function ProductFromQuery() {
  const params = useSearchParams();
  return <ProductClient slug={params.get("slug") || ""} />;
}

export default function ProductPage() {
  return <Suspense fallback={<div className="container py-16">Chargement…</div>}><ProductFromQuery /></Suspense>;
}
