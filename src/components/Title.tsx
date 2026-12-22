import { PixelImage } from './PixelImage';

export const Title = ({ title, iconUrl, children }: { title: string; iconUrl: string; children?: React.ReactNode }) => {
  return (
    <div className="mb-12 grid grid-cols-1 items-end gap-6 border-b border-white/20 sm:grid-cols-[auto_1fr] sm:gap-8 lg:gap-10">
      {/* 64 real pixels: only multiples of 64 stay sharp. */}
      <PixelImage
        alt={`${title} icon`}
        src={iconUrl}
        width={256}
        height={256}
        className="order-last size-48 pixelated sm:order-first lg:size-64"
      />
      <div className="sm:pb-6 lg:pb-8">
        <h1 className="mb-2">{title}</h1>
        {children}
      </div>
    </div>
  );
};
