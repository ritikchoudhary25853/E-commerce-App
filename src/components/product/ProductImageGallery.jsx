import { useState } from 'react';

export default function ProductImageGallery({ product }) {
  const images = product.images?.length ? product.images : [product.thumbnail];
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="grid gap-4 md:grid-cols-[5rem_1fr]">
      <div className="order-2 flex gap-3 overflow-x-auto md:order-1 md:flex-col md:overflow-visible">
        {images.map((image) => (
          <button
            aria-label={`View ${product.title} image`}
            className={`focus-ring h-20 w-20 shrink-0 rounded-lg border bg-white p-2 transition dark:bg-zinc-900 ${
              activeImage === image
                ? 'border-brand-600 ring-2 ring-brand-500/30'
                : 'border-slate-200 hover:border-brand-500 dark:border-zinc-800'
            }`}
            key={image}
            onClick={() => setActiveImage(image)}
            type="button"
          >
            <img alt="" className="h-full w-full object-contain" src={image} />
          </button>
        ))}
      </div>
      <div className="order-1 aspect-square rounded-lg bg-white p-6 shadow-sm dark:bg-zinc-900 md:order-2">
        <img alt={product.title} className="h-full w-full object-contain" src={activeImage} />
      </div>
    </div>
  );
}
