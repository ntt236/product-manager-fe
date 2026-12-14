import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import ThemeToggle from '../../components/common/ThemeToggle';
import {
  ShoppingBag,
  LogOut,
  Package,
  Menu,
  X,
  MapPin,
  ShieldCheck,
  Search,
  User,
  ChevronDown,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Bộ sưu tập', to: '/products' },
  { label: 'Nam', to: '/men' },
  { label: 'Nữ', to: '/women' },
  { label: 'Giày dép', to: '/shoes' },
  { label: 'Phụ kiện', to: '/accessories' },
];

export default function UserHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const { user, isAuthenticated, isAdmin, isManager, logout } = useAuth();
  const { totalItems, setIsOpen } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    await logout();
    navigate('/login');
  };

  return (
    <>
      {/* Top Editorial Announcement Strip */}
      <div className="bg-cta text-cta-ink text-[10px] sm:text-[11px] tracking-[0.18em] uppercase py-2 px-4 text-center font-medium">
        Miễn phí vận chuyển toàn quốc đơn từ 1.000.000 ₫ &nbsp;•&nbsp; Đổi trả linh hoạt trong 30 ngày
      </div>

      {/* Staff Bar for Admin / Manager */}
      {(isAdmin || isManager) && (
        <aside className="bg-elevated border-b border-hairline text-muted px-4 py-2 text-xs">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="badge-minimal border-accent/40 text-accent bg-accent/10">
                Staff Mode
              </span>
              <span className="text-muted hidden sm:inline text-xs">
                Đang truy cập với quyền <strong className="text-ink">{isAdmin ? 'Quản trị viên' : 'Quản lý'}</strong>
              </span>
            </div>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink hover:text-accent uppercase tracking-[0.14em] transition"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-accent" />
              Bảng quản trị &rarr;
            </Link>
          </div>
        </aside>
      )}

      {/* Main Editorial Header */}
      <header className="sticky top-0 z-40 bg-surface/85 backdrop-blur-xl border-b border-hairline transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu & Brand Wordmark */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-full text-muted hover:text-ink hover:bg-elevated transition"
              aria-label="Mở menu điều hướng"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div className="w-9 h-9 rounded-full bg-cta text-cta-ink flex items-center justify-center font-serif font-semibold text-lg transition-transform duration-300 group-hover:scale-95">
                M
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.22em] text-ink uppercase leading-none">
                  Monokro
                </span>
                <span className="text-[9px] uppercase tracking-[0.24em] text-subtle mt-1 font-mono">
                  Atelier • 2026
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Editorial Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-[11px] uppercase tracking-[0.18em] font-medium transition-colors duration-200 py-1.5 relative whitespace-nowrap ${
                    isActive
                      ? 'text-ink font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-ink'
                      : 'text-muted hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Utility Controls (Search, Theme Toggle, Account, Bag) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/products"
              className="p-2.5 rounded-full text-muted hover:text-ink hover:bg-elevated transition"
              title="Tìm kiếm sản phẩm"
              aria-label="Tìm kiếm sản phẩm"
            >
              <Search className="w-4 h-4" />
            </Link>

            <ThemeToggle />

            {/* Account / Auth */}
            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen((v) => !v)}
                  className="flex items-center gap-2 px-3 py-2 rounded-full border border-hairline bg-surface hover:bg-elevated hover:border-ink/30 transition text-ink text-xs font-medium"
                >
                  <User className="w-3.5 h-3.5 text-muted" />
                  <span className="max-w-[100px] truncate hidden sm:inline-block">
                    {user?.name || 'Tài khoản'}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-muted transition-transform duration-200 ${
                      userDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2.5 w-64 rounded-2xl bg-surface border border-hairline shadow-2xl py-2 z-50 text-ink">
                    <div className="px-4 py-3 border-b border-hairline">
                      <p className="text-xs font-semibold text-ink truncate">{user?.name}</p>
                      <p className="text-[11px] text-muted truncate mt-0.5">{user?.email}</p>
                      <span className="inline-block mt-2 badge-minimal">
                        {user?.role === 'admin'
                          ? 'Quản trị viên'
                          : user?.role === 'manager'
                          ? 'Quản lý'
                          : 'Thành viên'}
                      </span>
                    </div>

                    <div className="py-1.5">
                      <Link
                        to="/orders"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-muted hover:text-ink hover:bg-elevated transition"
                      >
                        <Package className="w-4 h-4" />
                        <span>Đơn hàng của tôi</span>
                      </Link>

                      <Link
                        to="/addresses"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-muted hover:text-ink hover:bg-elevated transition"
                      >
                        <MapPin className="w-4 h-4" />
                        <span>Sổ địa chỉ</span>
                      </Link>

                      {(isAdmin || isManager) && (
                        <Link
                          to="/admin"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-accent hover:bg-elevated transition font-semibold"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>Bảng quản trị</span>
                        </Link>
                      )}
                    </div>

                    <div className="border-t border-hairline pt-1.5">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Đăng xuất</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/login"
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink px-3 py-2 rounded-full hover:bg-elevated transition whitespace-nowrap"
                >
                  Đăng nhập
                </Link>
                <Link to="/register" className="btn-primary !py-2 !px-4 whitespace-nowrap">
                  Đăng ký
                </Link>
              </div>
            )}

            {/* Shopping Bag Drawer Trigger */}
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="relative px-3 py-2 rounded-full border border-hairline bg-surface hover:bg-elevated hover:border-ink/30 text-ink transition flex items-center gap-2"
              title="Mở giỏ hàng"
              aria-label="Mở giỏ hàng"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalItems > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-cta text-cta-ink font-mono text-[10px] font-bold">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-hairline bg-surface px-6 py-6 space-y-5">
            <div className="flex flex-col space-y-3">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-xs uppercase tracking-[0.18em] py-1.5 transition ${
                      isActive ? 'text-ink font-semibold' : 'text-muted hover:text-ink'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="pt-4 border-t border-hairline flex flex-col gap-3">
              <ThemeToggle showLabel className="w-full justify-center" />
              {!isAuthenticated ? (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-secondary text-center"
                  >
                    Đăng nhập
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-primary text-center"
                  >
                    Đăng ký
                  </Link>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <Link
                    to="/orders"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs text-muted hover:text-ink"
                  >
                    Đơn hàng của tôi
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="text-xs text-rose-600 dark:text-rose-400 font-medium"
                  >
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
