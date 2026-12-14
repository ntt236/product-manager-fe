import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

export default function UserFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3500);
  };

  return (
    <footer className="border-t border-hairline bg-surface text-muted transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top Row: Brand & Editorial Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-hairline">
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-cta text-cta-ink flex items-center justify-center font-serif font-semibold text-base">
                M
              </div>
              <span className="font-serif text-2xl font-semibold tracking-[0.22em] text-ink uppercase">
                Monokro
              </span>
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-sm font-light">
              Thiết kế tối giản đương đại với chất liệu tuyển chọn. Tôn vinh phom dáng vượt thời gian và sự chuẩn mực trong từng chi tiết.
            </p>
            <div className="pt-2">
              <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhận tin bộ sưu tập mới..."
                  className="input-minimal !py-2.5 !rounded-full text-xs flex-1"
                  required
                />
                <button
                  type="submit"
                  className="btn-primary !py-2.5 !px-4 shrink-0"
                  aria-label="Đăng ký nhận bản tin"
                >
                  {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </form>
              {subscribed && (
                <p className="text-[11px] text-accent mt-2 font-medium">
                  Cảm ơn bạn đã đăng ký nhận tin từ Monokro Atelier.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Collection */}
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink mb-4">
                Bộ sưu tập
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <Link to="/products" className="hover:text-ink transition">
                    Tất cả sản phẩm
                  </Link>
                </li>
                <li>
                  <Link to="/men" className="hover:text-ink transition">
                    Thời trang Nam
                  </Link>
                </li>
                <li>
                  <Link to="/women" className="hover:text-ink transition">
                    Thời trang Nữ
                  </Link>
                </li>
                <li>
                  <Link to="/shoes" className="hover:text-ink transition">
                    Giày dép
                  </Link>
                </li>
                <li>
                  <Link to="/accessories" className="hover:text-ink transition">
                    Phụ kiện tối giản
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Care */}
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink mb-4">
                Khách hàng
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <Link to="/orders" className="hover:text-ink transition">
                    Theo dõi đơn hàng
                  </Link>
                </li>
                <li>
                  <Link to="/addresses" className="hover:text-ink transition">
                    Sổ địa chỉ nhận hàng
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="hover:text-ink transition">
                    Giỏ hàng của tôi
                  </Link>
                </li>
                <li className="text-subtle">Đổi trả miễn phí 30 ngày</li>
                <li className="text-subtle">Hướng dẫn chọn kích cỡ</li>
              </ul>
            </div>

            {/* Atelier */}
            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink mb-4">
                Atelier
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li className="text-muted">TP. Hồ Chí Minh &amp; Hà Nội</li>
                <li className="text-muted">09:00 — 21:00 mỗi ngày</li>
                <li className="text-subtle font-mono text-[11px]">concierge@monokro.studio</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-subtle">
          <p>© {new Date().getFullYear()} MONOKRO STUDIO. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em] font-mono text-[10px]">
            Minimalist • Timeless • Crafted
          </p>
        </div>
      </div>
    </footer>
  );
}
