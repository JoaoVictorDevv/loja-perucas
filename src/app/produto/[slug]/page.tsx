import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import ProductDetailView from "@/components/product/ProductDetailView";
import { getProductBySlug, getRelatedProducts, getAllActiveProducts } from "@/lib/dataService";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const products = await getAllActiveProducts();
  return products.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return {
      title: "Produto Não Encontrado | VLR Cabelos",
    };
  }

  const primaryImg = product.images.find((img) => img.isPrimary) || product.images[0];

  return {
    title: `${product.name} | VLR Cabelos`,
    description: product.description.slice(0, 160),
    openGraph: {
      title: `${product.name} | VLR Cabelos`,
      description: product.description.slice(0, 160),
      images: primaryImg ? [{ url: primaryImg.url, alt: primaryImg.alt }] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product || product.status !== "active") {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product.id, product.category, 3);

  return (
    <div className="bg-surface-primary min-h-screen py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ProductDetailView product={product} relatedProducts={relatedProducts} />
      </div>
    </div>
  );
}
