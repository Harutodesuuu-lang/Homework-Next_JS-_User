import Image from "next/image";
import { productType } from "../../types/productType";

// fetch DATA API

export default function ProductCard({
  id,
  title,
  price,
  description,
  category,
  image,
}: productType) {
  return (
    <article
      key={id}
      className="flex flex-col bg-white/95 rounded-2xl shadow-md border border-slate-100 overflow-hidden h-full"
    >
      {/* IMAGE */}
      <div className="relative w-full aspect-4/5 bg-slate-50">
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain p-4"
          sizes="(min-width: 1280px) 250px, (min-width: 768px) 33vw, 50vw"
          unoptimized
        />
        <span className="absolute top-3 right-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
          {String(category)}
        </span>
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col p-4 gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900 line-clamp-2">
            {title}
          </h3>
          <p className="mt-1 text-sm text-slate-600 line-clamp-3">
            {description}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-slate-100">
          <span className="text-lg font-bold text-slate-900">${price}</span>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700 active:scale-[0.98] transition">
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
}
