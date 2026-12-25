import { siWhatsapp } from 'simple-icons';

// The official WhatsApp mark (Simple Icons, CC0), drawn in the current text colour.
// Accepts the same size prop as the lucide icons it sits beside; strokeWidth is ignored.
export default function WhatsAppIcon({ size = 24, strokeWidth, ...rest }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" focusable="false" {...rest}>
      <path d={siWhatsapp.path} />
    </svg>
  );
}
