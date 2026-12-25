import './Button.css';

// One button component for links and form buttons.
// variant: primary (brand blue) | outline-light (on dark surfaces) | outline-dark (on light surfaces)
// With `iconEnd` the button becomes a split control: label, then the icon in its own cell.
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  icon: IconComponent,
  iconEnd: IconEnd,
  className = '',
  children,
  ...rest
}) {
  const classes = `btn btn--${variant} btn--${size}${IconEnd ? ' btn--split' : ''} ${className}`.trim();
  const content = (
    <>
      {IconComponent && <IconComponent size={18} strokeWidth={1.8} aria-hidden="true" />}
      <span>{children}</span>
      {IconEnd && (
        <span className="btn__end" aria-hidden="true">
          <IconEnd size={18} strokeWidth={2} />
        </span>
      )}
    </>
  );
  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button className={classes} type="button" {...rest}>
      {content}
    </button>
  );
}
