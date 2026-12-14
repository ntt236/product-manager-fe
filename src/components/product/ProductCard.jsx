import { useState } from 'react';
import { ShoppingBag, Check, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const formattedPrice = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(product.price);

  const hasVariants =
    product.variant_count > 0 || (product.available_sizes && product.available_sizes.length > 0);
  const totalStock = hasVariants
    ? Math.max(parseInt(product.stock_quantity, 10) || 0, parseInt(product.total_variant_stock, 10) || 0)
    : parseInt(product.stock_quantity, 10) || 0;
  const isOutOfStock = totalStock <= 0;

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;

    try {
      setAdding(true);
      await addToCart(product.id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      alert(err.message || 'Không thể thêm sản phẩm');
    } finally {
      setAdding(false);
    }
  };

  return (
    <article className="group flex flex-col justify-between">
      {/* Editorial Portrait Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-elevated border border-hairline/70">
        <Link to={`/products/${product.id}`} className="block h-full w-full">
          <img
            src={product.image_url || FALLBACK_IMG}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
            onError={(e) => {
              e.target.src = FALLBACK_IMG;
            }}
          />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {isOutOfStock ? (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] bg-rose-600/90 text-white backdrop-blur-md">
              Hết hàng
            </span>
          ) : product.brand ? (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] bg-surface/85 text-ink border border-hairline/60 backdrop-blur-md">
              {product.brand}
            </span>
          ) : (
            <span />
          )}

          <Link
            to={`/products/${product.id}`}
            className="pointer-events-auto p-2 rounded-full bg-surface/85 text-ink border border-hairline/60 backdrop-blur-md opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-cta hover:text-cta-ink"
            title="Xem chi tiết"
            aria-label="Xem chi tiết sản phẩm"
          >
            <Eye className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Slide-up Quick Add Bar on Hover */}
        <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-300 ease-editorial group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isOutOfStock || adding}
            className="w-full rounded-full bg-surface/95 dark:bg-surface/95 text-ink border border-hairline/80 backdrop-blur-md py-2.5 px-4 text-[11px] font-semibold uppercase tracking-[0.14em] shadow-lg transition hover:bg-cta hover:text-cta-ink hover:border-cta flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Đã thêm vào giỏ</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{isOutOfStock ? 'Hết hàng' : adding ? 'Đang thêm...' : 'Thêm nhanh'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="pt-4 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-[0.18em] text-subtle font-mono">
            {product.category_name || 'Monokro'}
          </span>
          {product.variant_count > 0 && (
            <span className="text-[10px] text-subtle font-mono">
              {product.variant_count} phiên bản
            </span>
          )}
        </div>

        <Link
          to={`/products/${product.id}`}
          className="block text-sm font-medium text-ink group-hover:text-accent transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between pt-0.5">
          <span className="text-sm font-mono font-semibold text-ink">{formattedPrice}</span>
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isOutOfStock || adding}
            className="lg:hidden text-[11px] uppercase tracking-wider font-medium text-muted hover:text-ink underline underline-offset-4 disabled:opacity-40"
          >
            {added ? 'Đã thêm' : '+ Giỏ'}
          </button>
        </div>
      </div>
    </article>
  );
}
