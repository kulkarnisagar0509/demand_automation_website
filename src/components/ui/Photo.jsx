import './Photo.css';

// Responsive photo. Temporary stock photos carry a small "Representative photo" label so
// they are never mistaken for Demand Automation's own work.
export default function Photo({ image, sizes = '100vw', priority = false, className = '', position, showStockLabel = true }) {
  if (!image) return null;
  return (
    <figure className={`photo ${className}`.trim()}>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        // React 18 passes this through only in lowercase.
        fetchpriority={priority ? 'high' : undefined}
        style={position ? { objectPosition: position } : undefined}
      />
      {image.stock && showStockLabel && <figcaption className="photo__stock">Representative photo</figcaption>}
    </figure>
  );
}
