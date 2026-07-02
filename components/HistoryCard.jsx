import Image from 'next/image';

export default function HistoryCard({ item, isFirst }) {
  return (
    <button
      className={`relative flex-shrink-0 rounded-2xl overflow-hidden group cursor-pointer transition-smooth shadow-sm ${
        isFirst ? 'w-24 sm:w-28 md:w-32 lg:w-36 aspect-square' : 'w-24 sm:w-28 md:w-32 lg:w-36 aspect-square'
      }`}
      aria-label={`Load ${item.title} from history`}
    >
      {/* Image */}
      <div className="relative w-full h-full bg-sidebar">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 96px, (max-width: 768px) 112px, (max-width: 1024px) 128px, 144px"
          className="object-cover group-hover:scale-110 transition-transform duration-300"
          priority={isFirst}
        />
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
      </div>

      {/* Overlay Info (Shown on hover) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2 md:p-3">
        <p className="text-white text-xs sm:text-sm font-semibold truncate">{item.title}</p>
        <p className="text-white text-[10px] sm:text-xs opacity-75">{item.timestamp}</p>
      </div>

      {/* Badge for first item */}
      {isFirst && (
        <div className="absolute top-2 left-2 px-2 py-1 bg-primary text-white text-[10px] sm:text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Recent
        </div>
      )}
    </button>
  );
}
