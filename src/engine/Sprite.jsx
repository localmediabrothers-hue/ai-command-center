// Renders an agent's pixel sprite, kept crisp via image-rendering:pixelated.
// `mode` swaps the idle/talk/walk animation. Optional colored ground shadow.
export default function Sprite({ src, size = 64, mode = 'idle', shadow = true, glow }) {
  return (
    <div className="sprite" style={{ width: size }}>
      <img
        className={`sprite-img anim-${mode}`}
        src={src}
        width={size}
        alt=""
        style={glow ? { filter: `drop-shadow(0 0 8px ${glow})` } : undefined}
      />
      {shadow && <div className="shadow" />}
    </div>
  )
}
