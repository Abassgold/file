import React from 'react';
import { Product } from '../data/mockData';
import { ProductRow } from './ProductRow';
import { ChevronRightIcon } from 'lucide-react';
interface ProductSectionProps {
  title: string;
  products: Product[];
  accentLabel?: string;
}
export function ProductSection({
  title,
  products,
  accentLabel
}: ProductSectionProps) {
  return (
    <section className="mb-8">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h2 className="font-heading font-bold text-lg text-txt-primary tracking-tight">
            {title}
          </h2>
          {accentLabel &&
          <span className="bg-accent/10 text-accent border border-accent/20 text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
              {accentLabel}
            </span>
          }
        </div>
      </div>

      {/* Table Container */}
      <div className="border border-border-subtle rounded-sm bg-surface-primary overflow-hidden">
        {/* Table Header (Desktop only) */}
        <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_auto] gap-6 p-4 bg-surface-tertiary border-b border-border-subtle">
          <div className="text-xs font-heading font-semibold text-txt-muted uppercase tracking-wider">
            Product
          </div>
          <div className="text-xs font-heading font-semibold text-txt-muted uppercase tracking-wider">
            Stock
          </div>
          <div className="text-xs font-heading font-semibold text-txt-muted uppercase tracking-wider">
            Price
          </div>
          <div className="text-xs font-heading font-semibold text-txt-muted uppercase tracking-wider text-right">
            Action
          </div>
        </div>

        {/* Product Rows */}
        <div className="flex flex-col">
          {products.map((product, idx) =>
          <ProductRow key={product.id} product={product} index={idx} />
          )}
        </div>

        {/* View More Footer */}
        <div className="bg-surface-tertiary border-t border-border-subtle p-3 flex justify-center">
          <a
            href="#"
            className="flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover transition-colors">

            View All {title} <ChevronRightIcon size={14} />
          </a>
        </div>
      </div>
    </section>);

}