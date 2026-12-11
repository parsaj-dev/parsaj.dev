// The chunky wood-and-paper button used by the fixed controls. Styling lives
// in styles/controls.css so hover, focus and pressed states stay in CSS.

export default function PixelButton({ children, className = '', ...props }) {
  return (
    <button type="button" className={`pixel-button ${className}`} {...props}>
      {children}
    </button>
  );
}
