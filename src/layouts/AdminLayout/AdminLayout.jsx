import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import ThemeToggle from '../../components/common/ThemeToggle';
import { Package, ShoppingBag, ExternalLink, LogOut, Sparkles } from 'lucide-react';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItemClass = ({ isActive }) =>
    `flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-[0.12em] transition ${
      isActive
        ? 'bg-cta text-cta-ink shadow-sm'
        : 'text-muted hover:text-ink hover:bg-elevated'
    }`;

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col font-sans transition-colors duration-300">
      <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-xl border-b border-hairline px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/admin" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-cta text-cta-ink flex items-center justify-center font-serif font-semibold text-base">
              M
            </div>
            <span className="font-serif text-lg font-semibold tracking-[0.18em] text-ink uppercase">
              Monokro
            </span>
            <span className="badge-minimal border-accent/40 text-accent bg-accent/10">
              Admin
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Link
            to="/"
            target="_blank"
            className="btn-secondary !py-2 !px-4 text-[11px] flex items-center gap-1.5"
          >
            <span>Xem cửa hàng</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <div className="hidden sm:flex flex-col text-right pl-4 border-l border-hairline">
            <span className="text-xs font-semibold text-ink">{user?.name}</span>
            <span className="text-[10px] text-muted uppercase tracking-widest font-mono">
              {user?.role}
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="p-2 rounded-full text-muted hover:text-rose-500 hover:bg-elevated transition"
            title="Đăng xuất"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 gap-8">
        <aside className="w-60 flex-shrink-0 space-y-6 hidden md:block">
          <div className="space-y-1.5">
            <div className="px-3 pb-2 text-[10px] font-mono uppercase tracking-[0.2em] text-subtle font-semibold">
              Điều hành cửa hàng
            </div>
            <NavLink to="/admin/products" className={navItemClass}>
              <Package className="w-4 h-4" />
              <span>Sản phẩm &amp; Kho</span>
            </NavLink>
            <NavLink to="/admin/orders" className={navItemClass}>
              <ShoppingBag className="w-4 h-4" />
              <span>Đơn hàng</span>
            </NavLink>
          </div>

          <div className="card-editorial p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-ink text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              Gợi ý vận hành
            </div>
            <p className="text-xs text-muted leading-relaxed font-light">
              Theo dõi và cập nhật trạng thái đơn hàng thường xuyên để khách hàng nhận được thông báo kịp thời.
            </p>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
