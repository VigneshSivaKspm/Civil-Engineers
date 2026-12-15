export default function CategoryTabs({ categories, activeCategory, onSelect, label }) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="flex flex-wrap items-center gap-2"
    >
      {categories.map((cat) => {
        const active = cat === activeCategory;
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(cat)}
            className={`min-h-[42px] px-4 py-2 rounded-[6px] text-[14px] font-medium transition-colors cursor-pointer border ${
              active
                ? 'bg-[#2457F5] text-white border-[#2457F5]'
                : 'bg-white text-[#202C39] border-[#D4DEE8] hover:border-[#2457F5] hover:text-[#2457F5]'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
