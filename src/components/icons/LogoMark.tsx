'use client'
interface Props {
  white?: boolean
  className?: string
  size?: number
}

export default function LogoMark({ white = true, className = '', size = 40 }: Props) {
  const blue = white ? '#ffffff' : '#265cc0'
  const sky = white ? 'rgba(255,255,255,0.65)' : '#a1ddfb'

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="96 71 183 233"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <path
        fill={blue}
        d="M187.508 121.883h-41.797v48.902h41.797c23.047 0 41.797 18.75 41.797 41.797 0 23.047-18.75 41.797-41.797 41.797-23.047 0-41.797-18.75-41.797-41.797v-41.797H96.809v41.797c0 50.012 40.687 90.699 90.699 90.699 50.012 0 90.699-40.687 90.699-90.699 0-50.011-40.687-90.699-90.699-90.699zM145.711 71.711v50.172H96.809V71.711h48.902"
        fillRule="nonzero"
      />
      <path
        fill={sky}
        d="M96.809 121.68h48.89v48.89H96.809z"
        fillRule="nonzero"
      />
    </svg>
  )
}
