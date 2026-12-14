import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Shield, Truck, RefreshCw, Sparkles } from 'lucide-react';
import productService from '../../services/productService';
import ProductCard from '../../components/product/ProductCard';
import heroModelImg from '../../assets/images/hero-model.jpg';
import bannerConcreteImg from '../../assets/images/banner-concrete.jpg';
import catMenImg from '../../assets/images/cat-men.jpg';
import catWomenImg from '../../assets/images/cat-women.jpg';
import catAccessoriesImg from '../../assets/images/cat-accessories.jpg';

const EDITORIAL_CATEGORIES = [
  {
    title: 'Thời trang Nam',
    subtitle: 'Tailored Essentials',
    link: '/men',
    img: catMenImg,
  },
  {
    title: 'Thời trang Nữ',
    subtitle: 'Modern Silhouettes',
    link: '/women',
    img: catWomenImg,
  },
  {
    title: 'Giày dép',
    subtitle: 'Crafted Footwear',
    link: '/shoes',
    img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Phụ kiện',
    subtitle: 'Refined Details',
    link: '/accessories',
    img: catAccessoriesImg,
  },
];

const ATELIER_PILLARS = [
  {
    icon: Sparkles,
    title: 'Chất liệu tuyển chọn',
    desc: 'Sợi tự nhiên cao cấp, giữ form chuẩn và thoáng khí suốt ngày dài.',
  },
  {
    icon: Truck,
    title: 'Giao hàng hỏa tốc',
    desc: 'Miễn phí vận chuyển toàn quốc cho mọi đơn hàng từ 1.000.000 ₫.',
  },
  {
    icon: RefreshCw,
    title: 'Đổi trả 30 ngày',
    desc: 'Hỗ trợ đổi kích cỡ và hoàn trả nhanh chóng tận nơi không phức tạp.',
  },
  {
    icon: Shield,
    title: 'Cam kết chính hãng',
    desc: 'Kiểm định từng đường may và bảo hành phụ kiện kim loại trọn đời.',
  },
];

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeatured() {
      try {
        const res = await productService.getAll({ limit: 8 });
        if (res && res.data) {
          setFeaturedProducts(res.data);
        }
      } catch (err) {
        console.error('Failed to load featured products:', err);
      } finally {
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  return (
    <div className="space-y-24 pb-24">
      {/* 1. Split Editorial Luxury Hero */}
      <section className="border-b border-hairline bg-surface transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-hairline bg-canvas text-[10px] font-mono uppercase tracking-[0.2em] text-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                Atelier Collection 2026 • Quiet Luxury
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-medium tracking-tight text-ink leading-[1.03]">
                Bản sắc tối giản.
                <br />
                <span className="italic font-normal text-muted">Phong thái vượt thời gian.</span>
              </h1>

              <p className="text-muted text-sm sm:text-base leading-relaxed max-w-xl font-light">
                Định hình tủ đồ đương đại qua những đường cắt chuẩn mực, bảng màu trung tính tinh tế và chất liệu cao cấp dành cho cả Nam, Nữ, Giày dép và Phụ kiện.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to="/products" className="btn-primary !py-3.5 !px-7">
                  Khám phá bộ sưu tập <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/men" className="btn-secondary !py-3.5 !px-6">
                  Nam
                </Link>
                <Link to="/women" className="btn-secondary !py-3.5 !px-6">
                  Nữ
                </Link>
                <Link to="/shoes" className="btn-secondary !py-3.5 !px-6">
                  Giày dép
                </Link>
              </div>

              {/* Subtle Editorial Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-hairline max-w-md">
                <div>
                  <span className="font-serif text-2xl font-semibold text-ink block">40+</span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-subtle">
                    Thiết kế tuyển chọn
                  </span>
                </div>
                <div>
                  <span className="font-serif text-2xl font-semibold text-ink block">200+</span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-subtle">
                    Biến thể Size &amp; Màu
                  </span>
                </div>
                <div>
                  <span className="font-serif text-2xl font-semibold text-ink block">30 ngày</span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-subtle">
                    Đổi trả miễn phí
                  </span>
                </div>
              </div>
            </div>

            {/* Right Editorial Lookbook Visual */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-hairline bg-elevated shadow-2xl keep-dark">
                <img
                  src={heroModelImg}
                  alt="Monokro 2026 Editorial Lookbook"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/75 block">
                      Look 01 / Autumn–Winter
                    </span>
                    <p className="font-serif text-2xl font-medium mt-1">
                      Monochrome Tailoring
                    </p>
                  </div>
                  <Link
                    to="/products"
                    className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-black transition"
                    aria-label="Xem bộ sưu tập"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Curated Category Lookbook */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-hairline">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-accent block">
              Curated Departments
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1.5">
              Danh mục tuyển chọn
            </h2>
          </div>
          <Link
            to="/products"
            className="text-[11px] uppercase tracking-[0.16em] text-muted hover:text-ink inline-flex items-center gap-1.5 transition font-medium"
          >
            Xem toàn bộ danh mục <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EDITORIAL_CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              to={cat.link}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-hairline bg-elevated flex flex-col justify-end p-6 keep-dark"
            >
              <img
                src={cat.img}
                alt={cat.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

              <div className="relative z-10 space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/75 block">
                  {cat.subtitle}
                </span>
                <h3 className="font-serif text-2xl font-medium text-white flex items-center justify-between">
                  <span>{cat.title}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Products Grid */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-hairline">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-accent block">
              New Arrivals
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mt-1.5">
              Thiết kế nổi bật trong mùa
            </h2>
          </div>
          <Link
            to="/products"
            className="text-[11px] uppercase tracking-[0.16em] text-muted hover:text-ink inline-flex items-center gap-1.5 transition font-medium"
          >
            Xem tất cả sản phẩm <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="animate-pulse space-y-3">
                <div className="aspect-[3/4] bg-elevated rounded-2xl" />
                <div className="h-3 bg-elevated rounded w-1/3" />
                <div className="h-4 bg-elevated rounded w-3/4" />
                <div className="h-4 bg-elevated rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* 4. Mid-Page Editorial Campaign Banner */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden border border-hairline min-h-[340px] flex items-center p-8 sm:p-14 keep-dark">
          <img
            src={bannerConcreteImg}
            alt="Monokro Philosophy"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />

          <div className="relative z-10 max-w-xl space-y-5 text-white">
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-amber-200/90 block">
              The Monokro Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-tight">
              Ít chi tiết hơn, <span className="italic">giá trị bền lâu hơn.</span>
            </h2>
            <p className="text-sm text-white/80 leading-relaxed font-light">
              Mỗi sản phẩm đều được nghiên cứu kỹ lưỡng về phom dáng và chất liệu để bạn có thể phối hợp linh hoạt trong nhiều năm mà không bao giờ lỗi mốt.
            </p>
            <div className="pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition hover:bg-neutral-200"
              >
                Trải nghiệm cửa hàng <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Brand Atelier Pillars */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ATELIER_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="card-editorial p-6 space-y-3 hover:border-accent/40"
              >
                <div className="w-10 h-10 rounded-full bg-elevated flex items-center justify-center text-accent">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                  {item.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed font-light">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
