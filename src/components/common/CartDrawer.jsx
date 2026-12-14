import { useCart } from '../../contexts/CartContext';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CartDrawer() {
  const { cart, isOpen, setIsOpen, updateQuantity, removeItem, totalItems, subtotal } = useCart();

  if (!isOpen) return null;

  const items = cart?.items || [];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-8">
        <div className="w-screen max-w-md border-l border-hairline bg-surface shadow-2xl flex flex-col transition-colors duration-300">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-hairline">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-4 h-4 text-ink" />
              <h2 className="font-serif text-xl font-semibold tracking-wide text-ink">
                Giỏ hàng <span className="font-mono text-xs text-muted ml-1">({totalItems})</span>
              </h2>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full text-muted hover:text-ink hover:bg-elevated transition"
              aria-label="Đóng giỏ hàng"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5 divide-y divide-hairline">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-14 h-14 rounded-full bg-elevated flex items-center justify-center mb-4">
                  <ShoppingBag className="w-6 h-6 text-subtle stroke-[1.4]" />
                </div>
                <p className="font-serif text-lg text-ink">Giỏ hàng đang trống</p>
                <p className="text-xs text-muted mt-1 max-w-[220px]">
                  Khám phá những thiết kế mới nhất từ bộ sưu tập mùa này.
                </p>
                <Link
                  to="/products"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary mt-6 !py-2.5 !px-5"
                >
                  Khám phá ngay
                </Link>
              </div>
            ) : (
              items.map((item) => {
                const itemName = item.product_name || item.name || 'Sản phẩm';
                const unitPrice = parseFloat(item.unit_price ?? item.product_price ?? item.price ?? 0);
                const quantity = parseInt(item.quantity, 10) || 1;
                const itemImage = item.product_image || item.image_url;

                return (
                  <div key={item.id} className="pt-5 first:pt-0 flex gap-4">
                    <div className="w-20 h-24 rounded-xl bg-elevated border border-hairline overflow-hidden flex-shrink-0 flex items-center justify-center">
                      {itemImage ? (
                        <img
                          src={itemImage}
                          alt={itemName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-[10px] text-subtle uppercase">No img</span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <Link
                          to={`/products/${item.product_id}`}
                          onClick={() => setIsOpen(false)}
                          className="text-sm font-medium text-ink hover:text-accent truncate block transition"
                        >
                          {itemName}
                        </Link>

                        {(item.size || item.color) && (
                          <div className="flex items-center gap-1.5 text-[11px] text-muted mt-1">
                            {item.color && <span>{item.color}</span>}
                            {item.size && item.color && <span>•</span>}
                            {item.size && <span>Size {item.size}</span>}
                          </div>
                        )}

                        <p className="text-xs font-mono font-medium text-ink mt-1.5">
                          {Number(unitPrice).toLocaleString('vi-VN')} ₫
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-hairline rounded-full bg-canvas">
                          <button
                            onClick={() => updateQuantity(item.id, quantity - 1)}
                            className="p-1.5 text-muted hover:text-ink transition"
                            aria-label="Giảm số lượng"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-mono font-medium text-ink">
                            {quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, quantity + 1)}
                            className="p-1.5 text-muted hover:text-ink transition"
                            aria-label="Tăng số lượng"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-subtle hover:text-rose-500 p-1.5 transition"
                          title="Xóa sản phẩm"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Summary */}
          {items.length > 0 && (
            <div className="p-6 border-t border-hairline bg-canvas/80 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.14em] text-muted">Tạm tính</span>
                <span className="text-lg font-mono font-semibold text-ink">
                  {Number(subtotal).toLocaleString('vi-VN')} ₫
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to="/cart"
                  onClick={() => setIsOpen(false)}
                  className="btn-secondary w-full !py-3 text-center"
                >
                  Xem giỏ hàng
                </Link>
                <Link
                  to="/checkout"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary w-full !py-3 text-center"
                >
                  Thanh toán <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
