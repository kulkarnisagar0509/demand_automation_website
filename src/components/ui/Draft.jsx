import { SHOW_DRAFT_MARKERS } from '../../content/confirm.js';
import './Draft.css';

// Wraps content that is still waiting for client confirmation. Only rendered in review builds
// (VITE_SHOW_UNCONFIRMED=true) and only marked when VITE_SHOW_DRAFT_MARKERS=true;
// production builds never receive draft values.
export default function Draft({ draft, note, children, block = false }) {
  if (!draft || !SHOW_DRAFT_MARKERS) return children;
  const Tag = block ? 'div' : 'span';
  return (
    <Tag className={`draft${block ? ' draft--block' : ''}`} title={note ? `To confirm: ${note}` : 'To confirm'}>
      {children}
      <span className="draft__tag" aria-hidden="true">To confirm</span>
    </Tag>
  );
}
