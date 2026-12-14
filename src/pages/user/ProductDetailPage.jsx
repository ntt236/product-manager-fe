import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import productService from '../../services/productService';
import variantService from '../../services/variantService';
import reviewService from '../../services/reviewService';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Alert from '../../components/common/Alert';
import ReviewSection from '../../components/product/ReviewSection';
import { getEffectiveColorCode } from '../../utils/colorUtils';
import {
  ShoppingBag,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  Check,
  ArrowLeft,
  Minus,
  Plus,
} from 'lucide-react';

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [variants, setVariants] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [activeImage, setActiveImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [loadingReviews, setLoadingReviews] = useState(false);

  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    async function fetchDetail() {
      setLoading(true);
      setError('');
      try {
        const [prodRes, varRes] = await Promise.all([
          productService.getById(id),
          variantService.getByProductId(id).catch(() => ({ data: [] })),
        ]);

        if (prodRes && prodRes.data) {
          setProduct(prodRes.data);
          setActiveImage(prodRes.data.image_url || prodRes.data.images?.[0]?.image_url || '');
        } else {
          setError('Không tìm thấy thông tin sản phẩm.');
        }

        const fetchedVariants =
          varRes && varRes.data && varRes.data.length > 0
            ? varRes.data
            : prodRes?.data?.variants || [];

        if (fetchedVariants && fetchedVariants.length > 0) {
          setVariants(fetchedVariants);
          const first = fetchedVariants[0];
          setSelectedVariant(first);
          setSelectedSize(first.size);
          setSelectedColor(first.color);
          if (first.image_url) setActiveImage(first.image_url);
        }
      } catch (err) {
        setError(err.message || 'Lỗi khi tải chi tiết sản phẩm.');
      } finally {
        setLoading(false);
      }
    }

    async function fetchReviews() {
      try {
        setLoadingReviews(true);
        const res = await reviewService.getByProductId(id);
        if (res && res.data) {
          setReviews(res.data);
          setAvgRating(res.averageRating || 0);
          setReviewCount(res.count || 0);
        }
      } catch (err) {
        // Ignored
      } finally {
        setLoadingReviews(false);
      }
    }

    if (id) {
      fetchDetail();
      fetchReviews();
    }
  }, [id]);

  const availableSizes = Array.from(new Set(variants.map((v) => v.size))).filter(Boolean);
  const availableColors = Array.from(new Set(variants.map((v) => v.color))).filter(Boolean);

  const handleSelectSize = (sz) => {
    setSelectedSize(sz);
    const matched =
      variants.find((v) => v.size === sz && v.color === selectedColor) ||
      variants.find((v) => v.size === sz);
    if (matched) {
      setSelectedVariant(matched);
      setSelectedColor(matched.color);
      if (matched.image_url) setActiveImage(matched.image_url);
    }
  };

  const handleSelectColor = (col) => {
    setSelectedColor(col);
    const matched =
      variants.find((v) => v.color === col && v.size === selectedSize) ||
      variants.find((v) => v.color === col);
    if (matched) {
      setSelectedVariant(matched);
      setSelectedSize(matched.size);
      if (matched.image_url) setActiveImage(matched.image_url);
    }
  };

  const handleAddToCart = async () => {
    if (!product) return;
    const stock = selectedVariant ? selectedVariant.stock_quantity : product.stock_quantity;
    if (stock <= 0) return;

    try {
      setAdding(true);
      const variantId = selectedVariant ? selectedVariant.id : null;
      await addToCart(product.id, quantity, variantId);
      setAdded(true);
      setTimeout(() => setAdded(false), 2500);
    } catch (err) {
      alert(err.message || 'Không thể thêm sản phẩm');
    } finally {
      setAdding(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setSubmittingReview(true);
    try {
      await reviewService.createReview(id, {
        rating: newRating,
        comment: newComment,
      });
      setNewComment('');
      const res = await reviewService.getByProductId(id);
      if (res && res.data) {
        setReviews(res.data);
        setAvgRating(res.averageRating || 0);
        setReviewCount(res.count || 0);
      }
    } catch (err) {
      alert(err.message || 'Không thể gửi đánh giá');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="my-24">
        <LoadingSpinner text="Đang tải chi tiết sản phẩm..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto my-20 max-w-md px-4 text-center space-y-4">
        <Alert type="error" message={error || 'Sản phẩm không tồn tại'} />
        <button onClick={() => navigate('/products')} className="btn-secondary">
          <ArrowLeft className="w-4 h-4" /> Quay lại danh sách
        </button>
      </div>
    );
  }

  // Build deduplicated image gallery
  const galleryImages = Array.from(
    new Set(
      [
        product.image_url,
        ...(product.images || []).map((img) => img.image_url),
        ...(variants || []).map((v) => v.image_url),
      ].filter(Boolean)
    )
  );
  const displayImage = activeImage || galleryImages[0] || FALLBACK_IMG;

  const currentPrice = selectedVariant?.price_override ?? product.price;
  const currentStock = selectedVariant ? selectedVariant.stock_quantity : product.stock_quantity;
  const isOutOfStock = currentStock <= 0;

  const formattedPrice = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(currentPrice);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 font-sans">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-subtle font-mono">
        <Link to="/" className="hover:text-ink transition">
          Trang chủ
        </Link>
        <span>/</span>
        <Link to="/products" className="hover:text-ink transition">
          Bộ sưu tập
        </Link>
        <span>/</span>
        <span className="text-ink font-medium truncate max-w-[220px]">{product.name}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
        {/* Left: Editorial Sticky Gallery (7 cols) */}
        <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-28">
          <div className="rounded-3xl border border-hairline bg-elevated overflow-hidden relative aspect-[4/5] max-h-[680px] flex items-center justify-center">
            <img
              src={displayImage}
              alt={product.name}
              className="w-full h-full object-cover transition duration-500"
              onError={(e) => {
                e.target.src = FALLBACK_IMG;
              }}
            />
            {isOutOfStock && (
              <span className="absolute top-5 left-5 px-3.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.16em] bg-rose-600/90 text-white backdrop-blur-md">
                Hết hàng
              </span>
            )}
          </div>

          {galleryImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {galleryImages.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-20 h-24 rounded-xl overflow-hidden border-2 flex-shrink-0 transition ${
                    displayImage === imgUrl
                      ? 'border-ink opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} ${idx + 1}`}
                    className="w-full h-full object-cover bg-elevated"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Locked Editorial Purchase Column (5 cols) */}
        <div className="lg:col-span-5 space-y-7">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="badge-minimal">{product.category_name || 'Monokro'}</span>
              {product.gender && (
                <span className="badge-minimal uppercase">{product.gender}</span>
              )}
              {product.brand && (
                <span className="badge-minimal border-accent/40 text-accent bg-accent/10">
                  {product.brand}
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-ink leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 pt-1">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-3.5 h-3.5 ${
                      s <= Math.round(avgRating || 5)
                        ? 'fill-accent text-accent'
                        : 'text-hairline'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-mono font-medium text-ink">
                {avgRating > 0 ? avgRating : '5.0'}
              </span>
              <span className="text-xs text-muted">({reviewCount} nhận xét)</span>
            </div>
          </div>

          {/* Price & Stock */}
          <div className="flex items-center justify-between py-5 border-y border-hairline">
            <span className="text-3xl font-mono font-semibold text-ink">{formattedPrice}</span>
            <span
              className={`text-[11px] px-3 py-1 rounded-full border font-mono ${
                !isOutOfStock
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                  : 'bg-rose-500/10 text-rose-600 dark:text-rose-300 border-rose-500/30'
              }`}
            >
              {!isOutOfStock ? `Còn ${currentStock} sản phẩm` : 'Tạm hết hàng'}
            </span>
          </div>

          {/* Color Swatches */}
          {availableColors.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.16em] text-muted font-medium text-[11px]">
                  Màu sắc
                </span>
                <span className="text-ink font-medium">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {availableColors.map((color) => {
                  const matched = variants.find((v) => v.color === color);
                  const isSelected = selectedColor === color;
                  const swatchColor = getEffectiveColorCode(matched?.color_code, color);

                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => handleSelectColor(color)}
                      className={`px-3.5 py-2 rounded-full border text-xs font-medium flex items-center gap-2 transition ${
                        isSelected
                          ? 'border-ink bg-elevated text-ink shadow-sm'
                          : 'border-hairline bg-surface text-muted hover:border-ink/40 hover:text-ink'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-hairline inline-block shrink-0"
                        style={{ backgroundColor: swatchColor }}
                      />
                      <span>{color}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {availableSizes.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.16em] text-muted font-medium text-[11px]">
                  Kích cỡ (Size)
                </span>
                <span className="text-ink font-mono font-medium">{selectedSize}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {availableSizes.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => handleSelectSize(sz)}
                      className={`min-w-[48px] py-2.5 px-3.5 rounded-full border text-xs font-mono font-semibold transition ${
                        isSelected
                          ? 'border-cta bg-cta text-cta-ink shadow-md'
                          : 'border-hairline bg-surface text-ink hover:border-ink/50'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity & CTA */}
          <div className="space-y-4 pt-2">
            {!isOutOfStock && (
              <div className="flex items-center gap-4">
                <span className="text-[11px] uppercase tracking-[0.16em] text-muted font-medium">
                  Số lượng
                </span>
                <div className="inline-flex items-center border border-hairline rounded-full bg-surface">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-muted hover:text-ink transition"
                    aria-label="Giảm số lượng"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-sm font-mono font-semibold text-ink">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(currentStock || 99, q + 1))}
                    className="p-2.5 text-muted hover:text-ink transition"
                    aria-label="Tăng số lượng"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isOutOfStock || adding}
                className="flex-1 btn-primary !py-4"
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    Đã thêm vào giỏ hàng
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    {isOutOfStock ? 'Tạm hết hàng' : adding ? 'Đang xử lý...' : 'Thêm vào giỏ hàng'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/products')}
                className="btn-secondary !py-4"
              >
                Khám phá thêm
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2.5 pt-4 border-t border-hairline">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
              Chi tiết thiết kế
            </h3>
            <p className="text-sm text-muted leading-relaxed whitespace-pre-line font-light">
              {product.description || 'Chưa có thông tin mô tả chi tiết cho sản phẩm này.'}
            </p>
          </div>

          {/* Value Props */}
          <div className="pt-5 border-t border-hairline grid grid-cols-3 gap-3 text-center">
            <div className="flex flex-col items-center gap-1.5 p-3.5 rounded-2xl border border-hairline bg-surface">
              <Truck className="w-4 h-4 text-accent" />
              <span className="text-[11px] font-medium text-ink">Giao 24–48h</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 p-3.5 rounded-2xl border border-hairline bg-surface">
              <ShieldCheck className="w-4 h-4 text-accent" />
              <span className="text-[11px] font-medium text-ink">Chính hãng</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 p-3.5 rounded-2xl border border-hairline bg-surface">
              <RotateCcw className="w-4 h-4 text-accent" />
              <span className="text-[11px] font-medium text-ink">Đổi trả 30 ngày</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 pt-12 border-t border-hairline">
        <ReviewSection
          reviews={reviews}
          avgRating={avgRating}
          reviewCount={reviewCount}
          loadingReviews={loadingReviews}
          isAuthenticated={isAuthenticated}
          newRating={newRating}
          setNewRating={setNewRating}
          newComment={newComment}
          setNewComment={setNewComment}
          submittingReview={submittingReview}
          onSubmitReview={handleReviewSubmit}
        />
      </div>
    </div>
  );
}
