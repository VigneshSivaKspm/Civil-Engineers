import { useState, useMemo } from 'react';
import { Expand } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GALLERY_DISCLAIMER,
} from '../data/gallery';
import SectionHeading from '../components/SectionHeading';
import CategoryTabs from '../components/CategoryTabs';
import GalleryLightbox from '../components/GalleryLightbox';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export default function TechnicalGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="technical-gallery"
      className="leo-section bg-[#F8FAFC] border-b border-[#D4DEE8]"
    >
      <div className="leo-container space-y-10">
        <div data-aos="fade-up" className="space-y-7">
          <SectionHeading
            label="14 / ENGINEERING IN VISUALS"
            title={'Explore the Language\nof Engineering.'}
            description="A curated visual index of conceptual structural diagrams, surveying setups, site investigations and digital coordination workflows."
          />

          <CategoryTabs
            categories={GALLERY_CATEGORIES}
            activeCategory={activeCategory}
            onSelect={(cat) => {
              setActiveCategory(cat);
              setLightboxIndex(-1);
            }}
            label="Filter technical gallery resources"
          />
        </div>

        {/* Varied Landscape / Portrait Technical Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 65}
              className={`engineering-dossier-sheet rounded-[8px] overflow-hidden flex flex-col justify-between group ${
                item.aspect === 'portrait' ? 'sm:row-span-1' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title} in lightbox`}
                className="relative block w-full text-left overflow-hidden bg-[#E9EEF3] cursor-pointer"
              >
                <div
                  className={
                    item.aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]'
                  }
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="absolute top-3 left-3 font-mono-tech text-[11px] px-2.5 py-1 rounded bg-[#10243A]/90 text-white">
                  {item.ref}
                </span>
                <span className="absolute bottom-3 right-3 w-9 h-9 rounded-[6px] bg-white/95 text-[#10243A] flex items-center justify-center shadow border border-[#D4DEE8] group-hover:bg-[#2457F5] group-hover:text-white transition-colors">
                  <Expand className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                </span>
              </button>

              <div className="p-5 bg-white">
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#2457F5]">
                  {item.category} // {item.kind}
                </span>
                <h3 className="font-heading font-semibold text-[18px] text-[#10243A] mt-1">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[#586779]">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>

        <DemoNotice text={GALLERY_DISCLAIMER} />
      </div>

      <GalleryLightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(-1)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
