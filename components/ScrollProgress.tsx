/** Reading progress along the top edge. Driven by CSS; browsers without support show no bar. */
export default function ScrollProgress() {
  return (
    <div
      aria-hidden
      className="scroll-progress bg-primary-600 fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
    />
  )
}
