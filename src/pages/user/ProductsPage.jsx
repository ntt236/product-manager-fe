import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import productService from '../../services/productService';
import categoryService from '../../services/categoryService';
import ProductCard from '../../components/product/ProductCard';
import ProductFilter, { PRICE_RANGES } from '../../components/product/ProductFilter';
import Alert from '../../components/common/Alert';
import {
  ArrowLeft,
  ArrowRight,
  PackageX,
  SlidersHorizontal,
  X,
  LayoutGrid,
  Grid3X3,
  ArrowUpDown,
} from 'lucide-react';

const FALLBACK_CATEGORIES = [
  { id: '1', name: 'Men' },
  { id: '2', name: 'Women' },
  { id: '3', name: 'Shoes' },
  { id: '4', name: 'Accessories' },
];

export default function ProductsPage({ title = 'Tất cả sản phẩm', targetCategoryName = '' }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoriesLoaded, setCategoriesLoaded] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // UI state: Desktop sidebar collapsible, mobile drawer, grid density (3 or 4 cols)
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [gridCols, setGridCols] = useState(3);

  const search = searchParams.get('search') || '';
  const size = searchParams.get('size') || '';
  const gender = searchParams.get('gender') || '';
  const minPrice = searchParams.get('min_price') || '';
  const maxPrice = searchParams.get('max_price') || '';
  const inStock = searchParams.get('in_stock') === 'true';
  const sort = searchParams.get('sort') || 'newest';
  const limit = parseInt(searchParams.get('limit') || '12', 10);
  const page = parseInt(searchParams.get('page') || '1', 10);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await categoryService.getAll();
        if (res && res.data && res.data.length > 0) {
          setCategories(res.data);
        } else {
          setCategories(FALLBACK_CATEGORIES);
        }
      } catch (err) {
        // Fallback for guest users if /api/categories requires auth before backend redeploys
        setCategories(FALLBACK_CATEGORIES);
      } finally {
        setCategoriesLoaded(true);
      }
    }
    fetchCategories();
  }, []);

  const resolvedCategoryId = useMemo(() => {
    const fromUrl = searchParams.get('category_id');
    if (fromUrl) return fromUrl;

    if (targetCategoryName && categories.length > 0) {
      const target = targetCategoryName.toLowerCase().trim();
      const found = categories.find((c) => {
        const catName = c.name.toLowerCase().trim();
        if (catName === target) return true;
        if (target === 'men') {
          return !catName.includes('women') && (catName.includes('men') || catName.includes('nam'));
        }
        if (target === 'women') {
          return catName.includes('women') || catName.includes('nữ') || catName.includes('nu');
        }
        if (target === 'shoes') {
          return catName.includes('shoe') || catName.includes('giày') || catName.includes('dep');
        }
        if (target === 'accessories') {
          return catName.includes('access') || catName.includes('phụ kiện') || catName.includes('kien');
        }
        return catName.includes(target);
      });
      return found ? String(found.id) : '';
    }
    return '';
  }, [searchParams, targetCategoryName, categories]);

  // Fallback gender filter for /men and /women routes when categories API is unavailable
  const effectiveGender = useMemo(() => {
    if (gender) return gender;
    if (!resolvedCategoryId && targetCategoryName) {
      const t = targetCategoryName.toLowerCase();
      if (t === 'men') return 'men';
      if (t === 'women') return 'women';
    }
    return '';
  }, [gender, resolvedCategoryId, targetCategoryName]);

  const fetchProducts = useCallback(async () => {
    if (targetCategoryName && !categoriesLoaded) return;
    setLoading(true);
    setError('');
    try {
      const res = await productService.getAll({
        page,
        limit,
        search: search || undefined,
        category_id: resolvedCategoryId || undefined,
        gender: effectiveGender || undefined,
        size: size || undefined,
        min_price: minPrice || undefined,
        max_price: maxPrice || undefined,
        in_stock: inStock ? 'true' : undefined,
        sort: sort || 'newest',
      });

      if (res && res.data) {
        setProducts(res.data);
        if (res.pagination) {
          setPagination(res.pagination);
        }
      }
    } catch (err) {
      setError(
        err.status === 401
          ? 'Vui lòng đăng nhập để xem danh sách sản phẩm.'
          : err.message || 'Không thể tải danh sách sản phẩm.'
      );
    } finally {
      setLoading(false);
    }
  }, [targetCategoryName, categoriesLoaded, page, limit, search, resolvedCategoryId, effectiveGender, size, minPrice, maxPrice, inStock, sort]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const updateParams = useCallback(
    (updates, resetPage = true) => {
      const params = new URLSearchParams(searchParams);
      Object.entries(updates).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== '' && val !== false) {
          params.set(key, String(val));
        } else {
          params.delete(key);
        }
      });
      if (resetPage) params.set('page', '1');
      setSearchParams(params);
    },
    [searchParams, setSearchParams]
  );

  const handleReset = () => setSearchParams({});

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pagination.totalPages) return;
    updateParams({ page: newPage }, false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Build active filter chips for quick removal
  const activeChips = useMemo(() => {
    const chips = [];
    if (search) chips.push({ key: 'search', label: `Từ khóa: "${search}"`, clear: () => updateParams({ search: '' }) });
    if (searchParams.get('category_id')) {
      const cat = categories.find((c) => String(c.id) === String(searchParams.get('category_id')));
      chips.push({
        key: 'category',
        label: `Danh mục: ${cat ? cat.name : searchParams.get('category_id')}`,
        clear: () => updateParams({ category_id: '' }),
      });
    }
    if (gender) {
      const map = { men: 'Nam', women: 'Nữ', unisex: 'Unisex' };
      chips.push({ key: 'gender', label: `Giới tính: ${map[gender] || gender}`, clear: () => updateParams({ gender: '' }) });
    }
    if (minPrice || maxPrice) {
      const range = PRICE_RANGES.find(
        (r) => String(r.min) === String(minPrice) && String(r.max) === String(maxPrice)
      );
      chips.push({
        key: 'price',
        label: range ? range.label : `Giá: ${minPrice || '0'} – ${maxPrice || '∞'}`,
        clear: () => updateParams({ min_price: '', max_price: '' }),
      });
    }
    if (size) chips.push({ key: 'size', label: `Size: ${size}`, clear: () => updateParams({ size: '' }) });
    if (inStock) chips.push({ key: 'stock', label: 'Còn hàng', clear: () => updateParams({ in_stock: '' }) });
    return chips;
  }, [search, searchParams, categories, gender, minPrice, maxPrice, size, inStock, updateParams]);

  // Numbered page buttons with ellipsis
  const pageNumbers = useMemo(() => {
    const total = pagination.totalPages || 1;
    if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
    const pages = [1];
    if (page > 3) pages.push('...');
    for (let i = Math.max(2, page - 1); i <= Math.min(total - 1, page + 1); i++) {
      pages.push(i);
    }
    if (page < total - 2) pages.push('...');
    pages.push(total);
    return pages;
  }, [page, pagination.totalPages]);

  const startIdx = pagination.total === 0 ? 0 : (page - 1) * limit + 1;
  const endIdx = Math.min(page * limit, pagination.total);

  const gridClass =
    gridCols === 4
      ? 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4'
      : sidebarOpen
      ? 'grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

  const filterProps = {
    search,
    onSearchChange: (val) => updateParams({ search: val }),
    categories,
    selectedCategory: resolvedCategoryId,
    onCategoryChange: (val) => updateParams({ category_id: val }),
    lockedCategoryName: targetCategoryName,
    selectedGender: gender,
    onGenderChange: (val) => updateParams({ gender: val }),
    selectedSize: size,
    onSizeChange: (val) => updateParams({ size: val }),
    minPrice,
    maxPrice,
    onPriceRangeChange: (min, max) => updateParams({ min_price: min, max_price: max }),
    inStock,
    onInStockChange: (val) => updateParams({ in_stock: val ? 'true' : '' }),
    onReset: handleReset,
    activeFilterCount: activeChips.length,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 font-sans">
      {/* Editorial Header */}
      <div className="pb-6 border-b border-hairline flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-accent block">
            Monokro Catalogue
          </span>
          <h1 className="mt-1 font-serif text-4xl sm:text-5xl font-medium text-ink">
            {title}
          </h1>
        </div>
        <p className="text-xs font-mono text-muted">
          Hiển thị <strong className="text-ink">{startIdx}–{endIdx}</strong> trên{' '}
          <strong className="text-ink">{pagination.total}</strong> thiết kế
        </p>
      </div>

      {/* Sticky Utility Toolbar */}
      <div className="sticky top-20 z-30 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 py-3.5 bg-canvas/90 backdrop-blur-lg border-b border-hairline flex flex-wrap items-center justify-between gap-3">
        {/* Left: Filter Toggle + Active Chips */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Desktop Sidebar Toggle */}
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-hairline bg-surface hover:border-ink/40 text-xs font-medium text-ink transition"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-accent" />
            <span>{sidebarOpen ? 'Ẩn bộ lọc' : 'Hiện bộ lọc'}</span>
            {activeChips.length > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-cta text-cta-ink text-[10px] font-mono font-bold">
                {activeChips.length}
              </span>
            )}
          </button>

          {/* Mobile Drawer Toggle */}
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full border border-hairline bg-surface text-xs font-medium text-ink"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-accent" />
            <span>Bộ lọc</span>
            {activeChips.length > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-cta text-cta-ink text-[10px] font-mono font-bold">
                {activeChips.length}
              </span>
            )}
          </button>

          {/* Active Filter Chips */}
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-elevated border border-hairline text-[11px] text-ink hover:border-ink/40 transition"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3 text-muted" />
            </button>
          ))}

          {activeChips.length > 1 && (
            <button
              type="button"
              onClick={handleReset}
              className="text-[11px] text-muted hover:text-ink underline underline-offset-4 px-1"
            >
              Xóa tất cả
            </button>
          )}
        </div>

        {/* Right: Density, Per-Page & Sort */}
        <div className="flex items-center gap-2.5 ml-auto">
          {/* Grid Density Toggle (Desktop) */}
          <div className="hidden lg:inline-flex items-center rounded-full border border-hairline bg-surface p-0.5">
            <button
              type="button"
              onClick={() => setGridCols(3)}
              className={`p-1.5 rounded-full transition ${
                gridCols === 3 ? 'bg-cta text-cta-ink' : 'text-muted hover:text-ink'
              }`}
              title="Lưới 3 cột (Lớn)"
              aria-label="Lưới 3 cột"
            >
              <Grid3X3 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setGridCols(4)}
              className={`p-1.5 rounded-full transition ${
                gridCols === 4 ? 'bg-cta text-cta-ink' : 'text-muted hover:text-ink'
              }`}
              title="Lưới 4 cột (Gọn)"
              aria-label="Lưới 4 cột"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Per-Page Select */}
          <select
            value={limit}
            onChange={(e) => updateParams({ limit: e.target.value })}
            className="hidden sm:block rounded-full border border-hairline bg-surface px-3.5 py-2 text-[11px] font-mono text-ink cursor-pointer focus:outline-none focus:border-ink/40"
            aria-label="Số sản phẩm mỗi trang"
          >
            <option value={12}>12 / trang</option>
            <option value={24}>24 / trang</option>
          </select>

          {/* Sort Select */}
          <div className="relative flex items-center">
            <ArrowUpDown className="w-3.5 h-3.5 absolute left-3.5 text-subtle pointer-events-none" />
            <select
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value })}
              className="rounded-full border border-hairline bg-surface pl-9 pr-4 py-2 text-[11px] uppercase tracking-[0.12em] font-medium text-ink cursor-pointer focus:outline-none focus:border-ink/40"
              aria-label="Sắp xếp sản phẩm"
            >
              <option value="newest">Mới nhất</option>
              <option value="price_asc">Giá: Thấp → Cao</option>
              <option value="price_desc">Giá: Cao → Thấp</option>
            </select>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-6">
          <Alert type="error" message={error} />
        </div>
      )}

      {/* Main Content Area: Sidebar + Product Grid */}
      <div className="mt-8 flex items-start gap-8 lg:gap-10">
        {/* Sticky Left Sidebar (Desktop) */}
        {sidebarOpen && (
          <aside className="hidden lg:block w-64 shrink-0 sticky top-36 max-h-[calc(100vh-10rem)] overflow-y-auto rounded-2xl border border-hairline bg-surface p-5">
            <ProductFilter {...filterProps} />
          </aside>
        )}

        {/* Product Grid Column */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <div className={`grid ${gridClass} gap-x-5 gap-y-8 lg:gap-x-6 lg:gap-y-10`}>
              {Array.from({ length: limit > 12 ? 12 : 8 }).map((_, i) => (
                <div key={i} className="animate-pulse space-y-3">
                  <div className="aspect-[3/4] rounded-2xl bg-elevated" />
                  <div className="h-3 bg-elevated rounded w-1/3" />
                  <div className="h-4 bg-elevated rounded w-4/5" />
                  <div className="h-4 bg-elevated rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <>
              <div className={`grid ${gridClass} gap-x-5 gap-y-8 lg:gap-x-6 lg:gap-y-10`}>
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Numbered Editorial Pagination */}
              {pagination.totalPages > 1 && (
                <div className="mt-14 pt-8 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs font-mono text-muted">
                    Trang <strong className="text-ink">{page}</strong> / {pagination.totalPages}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handlePageChange(page - 1)}
                      disabled={page <= 1}
                      className="p-2.5 rounded-full border border-hairline bg-surface text-ink hover:bg-elevated disabled:opacity-35 disabled:cursor-not-allowed transition"
                      aria-label="Trang trước"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>

                    {pageNumbers.map((num, idx) =>
                      num === '...' ? (
                        <span key={`dots-${idx}`} className="px-2 text-xs text-subtle font-mono">
                          ...
                        </span>
                      ) : (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handlePageChange(num)}
                          className={`min-w-[36px] h-9 px-2.5 rounded-full text-xs font-mono transition border ${
                            num === page
                              ? 'bg-cta text-cta-ink border-cta font-bold'
                              : 'bg-surface text-muted border-hairline hover:border-ink/40 hover:text-ink'
                          }`}
                        >
                          {num}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      onClick={() => handlePageChange(page + 1)}
                      disabled={page >= pagination.totalPages}
                      className="p-2.5 rounded-full border border-hairline bg-surface text-ink hover:bg-elevated disabled:opacity-35 disabled:cursor-not-allowed transition"
                      aria-label="Trang sau"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="my-20 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-elevated flex items-center justify-center mx-auto text-subtle">
                <PackageX className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-ink">Không tìm thấy thiết kế phù hợp</h3>
              <p className="text-xs text-muted max-w-md mx-auto">
                Thử nới lỏng khoảng giá, đổi kích cỡ hoặc xóa bớt bộ lọc để xem thêm sản phẩm.
              </p>
              <button type="button" onClick={handleReset} className="btn-primary !py-2.5 !px-6">
                Đặt lại toàn bộ bộ lọc
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-surface border-r border-hairline p-5 shadow-2xl">
            <ProductFilter
              {...filterProps}
              isMobileDrawer={true}
              onCloseDrawer={() => setMobileFilterOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
