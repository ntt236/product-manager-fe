import { useState, useEffect } from 'react';
import { Search, X, ChevronDown, RotateCcw, SlidersHorizontal } from 'lucide-react';

const CLOTHING_SIZES = ['XS', 'S', 'M', 'L', 'XL'];
const SHOE_SIZES = ['35', '36', '37', '38', '39', '40', '41', '42', '43'];
const OTHER_SIZES = ['Free Size'];

const GENDER_OPTIONS = [
  { value: '', label: 'Tất cả' },
  { value: 'men', label: 'Nam' },
  { value: 'women', label: 'Nữ' },
  { value: 'unisex', label: 'Unisex' },
];

export const PRICE_RANGES = [
  { id: 'all', label: 'Tất cả mức giá', min: '', max: '' },
  { id: 'under-500k', label: 'Dưới 500.000 ₫', min: '', max: '500000' },
  { id: '500k-1500k', label: '500.000 ₫ – 1.500.000 ₫', min: '500000', max: '1500000' },
  { id: '1500k-5000k', label: '1.500.000 ₫ – 5.000.000 ₫', min: '1500000', max: '5000000' },
  { id: 'over-5000k', label: 'Trên 5.000.000 ₫', min: '5000000', max: '' },
];

function FilterSection({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-hairline py-4 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
          {title}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-subtle transition-transform duration-200 group-hover:text-ink ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && <div className="mt-3.5">{children}</div>}
    </div>
  );
}

export default function ProductFilter({
  search,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  lockedCategoryName = '',
  selectedGender,
  onGenderChange,
  selectedSize,
  onSizeChange,
  minPrice,
  maxPrice,
  onPriceRangeChange,
  inStock,
  onInStockChange,
  onReset,
  activeFilterCount = 0,
  isMobileDrawer = false,
  onCloseDrawer,
}) {
  const [localSearch, setLocalSearch] = useState(search || '');

  useEffect(() => {
    setLocalSearch(search || '');
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== (search || '')) {
        onSearchChange(localSearch.trim());
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [localSearch, search, onSearchChange]);

  const fashionCategories = categories.filter((c) => {
    const name = c.name.toLowerCase();
    return !['electronics', 'home & kitchen', 'books'].includes(name);
  });
  const displayCategories = fashionCategories.length > 0 ? fashionCategories : categories;

  const locked = (lockedCategoryName || '').toLowerCase().trim();
  const showCategorySection = !locked && displayCategories.length > 0;
  const showGenderSection = locked !== 'men' && locked !== 'women';
  const showSizeSection = locked !== 'accessories';

  const activePriceId =
    PRICE_RANGES.find(
      (r) => String(r.min) === String(minPrice || '') && String(r.max) === String(maxPrice || '')
    )?.id || 'all';

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-hairline">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-accent" />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink">
            Bộ lọc
          </span>
          {activeFilterCount > 0 && (
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-cta text-cta-ink text-[10px] font-mono font-bold">
              {activeFilterCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="text-[11px] text-muted hover:text-ink inline-flex items-center gap-1 transition"
            >
              <RotateCcw className="w-3 h-3" />
              Đặt lại
            </button>
          )}
          {isMobileDrawer && onCloseDrawer && (
            <button
              type="button"
              onClick={onCloseDrawer}
              className="p-1.5 rounded-full text-muted hover:text-ink hover:bg-elevated transition"
              aria-label="Đóng bộ lọc"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Body */}
      <div className="flex-1 overflow-y-auto pr-1">
        {/* Search */}
        <div className="py-4 border-b border-hairline">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Tìm tên sản phẩm..."
              className="input-minimal !rounded-full !py-2.5 pl-9 pr-8 text-xs"
            />
            {localSearch && (
              <button
                type="button"
                onClick={() => {
                  setLocalSearch('');
                  onSearchChange('');
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-subtle hover:text-ink transition"
                aria-label="Xóa từ khóa"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category (Only shown on /products, hidden on dedicated /men, /women, /shoes, /accessories) */}
        {showCategorySection && (
          <FilterSection title="Danh mục" defaultOpen={true}>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => onCategoryChange('')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition ${
                  !selectedCategory
                    ? 'bg-cta text-cta-ink font-semibold'
                    : 'text-muted hover:text-ink hover:bg-elevated'
                }`}
              >
                <span>Tất cả danh mục</span>
              </button>
              {displayCategories.map((cat) => {
                const active = String(selectedCategory) === String(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onCategoryChange(active ? '' : String(cat.id))}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition ${
                      active
                        ? 'bg-cta text-cta-ink font-semibold'
                        : 'text-muted hover:text-ink hover:bg-elevated'
                    }`}
                  >
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </FilterSection>
        )}

        {/* Gender (Hidden on /men and /women) */}
        {showGenderSection && (
          <FilterSection title="Giới tính" defaultOpen={true}>
            <div className="grid grid-cols-2 gap-1.5">
              {GENDER_OPTIONS.map((opt) => {
                const active = (selectedGender || '') === opt.value;
                return (
                  <button
                    key={opt.value || 'all'}
                    type="button"
                    onClick={() => onGenderChange(opt.value)}
                    className={`px-3 py-2 rounded-xl border text-xs transition ${
                      active
                        ? 'border-cta bg-cta text-cta-ink font-semibold'
                        : 'border-hairline bg-surface text-muted hover:border-ink/40 hover:text-ink'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </FilterSection>
        )}

        {/* Price Range */}
        <FilterSection title="Khoảng giá" defaultOpen={true}>
          <div className="space-y-1.5">
            {PRICE_RANGES.map((range) => {
              const active = activePriceId === range.id;
              return (
                <button
                  key={range.id}
                  type="button"
                  onClick={() => onPriceRangeChange(range.min, range.max)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition flex items-center gap-2.5 ${
                    active
                      ? 'bg-elevated text-ink font-semibold border border-ink/30'
                      : 'text-muted hover:text-ink hover:bg-elevated/60 border border-transparent'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      active ? 'bg-accent' : 'bg-hairline'
                    }`}
                  />
                  <span>{range.label}</span>
                </button>
              );
            })}
          </div>
        </FilterSection>

        {/* Context-Aware Size Section */}
        {showSizeSection && (
          <FilterSection
            title={locked === 'shoes' ? 'Cỡ giày (EU)' : 'Kích cỡ (Size)'}
            defaultOpen={Boolean(locked)}
          >
            <div className="space-y-3.5">
              {(!locked || locked === 'men' || locked === 'women') && (
                <div>
                  {!locked && (
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-subtle block mb-2">
                      Quần áo
                    </span>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {CLOTHING_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => onSizeChange(selectedSize === sz ? '' : sz)}
                        className={`min-w-[38px] px-2.5 py-1.5 rounded-lg border text-[11px] font-mono transition ${
                          selectedSize === sz
                            ? 'border-cta bg-cta text-cta-ink font-semibold'
                            : 'border-hairline bg-surface text-muted hover:border-ink/40 hover:text-ink'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {(!locked || locked === 'shoes') && (
                <div>
                  {!locked && (
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-subtle block mb-2">
                      Giày dép
                    </span>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {SHOE_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => onSizeChange(selectedSize === sz ? '' : sz)}
                        className={`min-w-[38px] px-2.5 py-1.5 rounded-lg border text-[11px] font-mono transition ${
                          selectedSize === sz
                            ? 'border-cta bg-cta text-cta-ink font-semibold'
                            : 'border-hairline bg-surface text-muted hover:border-ink/40 hover:text-ink'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {!locked && (
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-subtle block mb-2">
                    Phụ kiện
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {OTHER_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => onSizeChange(selectedSize === sz ? '' : sz)}
                        className={`px-3 py-1.5 rounded-lg border text-[11px] font-mono transition ${
                          selectedSize === sz
                            ? 'border-cta bg-cta text-cta-ink font-semibold'
                            : 'border-hairline bg-surface text-muted hover:border-ink/40 hover:text-ink'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </FilterSection>
        )}

        {/* Availability Toggle */}
        <div className="py-4">
          <label className="flex items-center justify-between cursor-pointer select-none">
            <span className="text-xs text-ink font-medium">Chỉ hiện sản phẩm còn hàng</span>
            <button
              type="button"
              role="switch"
              aria-checked={inStock}
              onClick={() => onInStockChange(!inStock)}
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                inStock ? 'bg-cta' : 'bg-hairline'
              }`}
            >
              <span
                className="inline-block h-3.5 w-3.5 rounded-full bg-surface transition-transform"
                style={{ transform: inStock ? 'translateX(18px)' : 'translateX(3px)' }}
              />
            </button>
          </label>
        </div>
      </div>

      {isMobileDrawer && onCloseDrawer && (
        <div className="pt-4 border-t border-hairline">
          <button type="button" onClick={onCloseDrawer} className="btn-primary w-full !py-3">
            Xem kết quả
          </button>
        </div>
      )}
    </div>
  );
}
