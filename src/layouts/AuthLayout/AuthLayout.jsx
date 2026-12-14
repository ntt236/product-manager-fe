import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import ThemeToggle from '../../components/common/ThemeToggle';
import heroModelImg from '../../assets/images/hero-model.jpg';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col lg:flex-row relative overflow-hidden font-sans transition-colors duration-300">
      {/* Editorial Photography Panel (Left) */}
      <div className="relative hidden lg:flex lg:w-1/2 flex-col justify-between p-12 border-r border-hairline overflow-hidden keep-dark">
        <img
          src={heroModelImg}
          alt="Monokro Studio Editorial"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/85" />

        {/* Top Header */}
        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center font-serif font-semibold text-lg transition group-hover:scale-95">
              M
            </div>
            <div>
              <span className="font-serif text-xl font-semibold tracking-[0.22em] text-white uppercase block leading-none">
                Monokro
              </span>
              <span className="text-[9px] tracking-[0.24em] text-white/70 block mt-1 uppercase font-mono">
                Atelier • 2026
              </span>
            </div>
          </Link>

          <Link
            to="/"
            className="text-[11px] uppercase tracking-[0.16em] text-white/80 hover:text-white flex items-center gap-1.5 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Trang chủ</span>
          </Link>
        </div>

        {/* Middle Editorial Statement */}
        <div className="relative z-10 max-w-lg space-y-6 text-white">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-[10px] font-mono uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            Atelier Collection 2026
          </div>

          <h2 className="font-serif text-5xl font-medium leading-[1.06]">
            Hình khối chuẩn mực.
            <br />
            <span className="italic text-white/80">Trải nghiệm thuần khiết.</span>
          </h2>

          <p className="text-white/75 text-sm leading-relaxed font-light">
            Monokro loại bỏ những chi tiết rườm rà để tập trung vào chất lượng thủ công, sự tinh tế và tính ứng dụng tối ưu trong từng sản phẩm mỗi ngày.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/15 text-xs">
            <div className="space-y-1">
              <span className="text-white font-semibold block uppercase tracking-wider text-[11px]">
                Chất liệu tuyển chọn
              </span>
              <p className="text-[11px] text-white/70 font-light">
                100% sợi tự nhiên cao cấp, bền đẹp vượt thời gian.
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-white font-semibold block uppercase tracking-wider text-[11px]">
                Đặc quyền thành viên
              </span>
              <p className="text-[11px] text-white/70 font-light">
                Miễn phí vận chuyển và đổi trả linh hoạt trong 30 ngày.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-white/60 border-t border-white/15 pt-6">
          <span>MONOKRO STUDIO</span>
          <span>MINIMALIST • TIMELESS</span>
        </div>
      </div>

      {/* Auth Form Area (Right) */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-12 lg:p-16 min-h-screen bg-canvas relative z-10">
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="lg:hidden flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-cta text-cta-ink flex items-center justify-center font-serif font-semibold text-base">
              M
            </div>
            <span className="font-serif text-lg font-semibold tracking-[0.2em] text-ink uppercase">
              Monokro
            </span>
          </Link>

          <div className="ml-auto flex items-center gap-3">
            <ThemeToggle showLabel />
            <Link
              to="/"
              className="lg:hidden text-xs uppercase tracking-wider text-muted hover:text-ink flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Trang chủ</span>
            </Link>
          </div>
        </div>

        <div className="my-auto w-full max-w-md mx-auto">
          <Outlet />
        </div>

        <div className="text-center text-[11px] text-subtle pt-8">
          Cam kết bảo mật thông tin khách hàng tuyệt đối.
        </div>
      </div>
    </div>
  );
}
