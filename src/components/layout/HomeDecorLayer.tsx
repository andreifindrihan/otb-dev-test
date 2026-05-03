import decoreLeft from '~/assets/decore_left.svg'
import decoreRight from '~/assets/decore_right.svg'

/** Full-bleed hero decor (not constrained by PageLayout); sits under nav + hero. */
export function HomeDecorLayer() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-[1] min-h-0"
      aria-hidden
    >
      <img
        src={decoreLeft}
        alt=""
        width={209}
        height={588}
        className="absolute left-0 top-0 hidden h-auto max-w-none lg:block"
        draggable={false}
      />
      <img
        src={decoreRight}
        alt=""
        width={704}
        height={724}
        className="absolute top-0 left-0 right-0 block h-auto w-full max-w-none max-lg:object-right max-lg:object-top lg:left-auto lg:right-0 lg:w-auto"
        draggable={false}
      />
    </div>
  )
}
