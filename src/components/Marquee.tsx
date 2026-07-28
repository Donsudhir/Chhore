export function Marquee() {
  const strip = (
    <>
      {Array.from({ length: 8 }, (_, i) => (
        <span className="marquee__item" key={i}>
          CHHORE
          <span className="marquee__sep" aria-hidden="true" />
        </span>
      ))}
    </>
  )

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__inner">
        {strip}
        {strip}
      </div>
    </div>
  )
}
