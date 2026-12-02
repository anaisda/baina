interface Props {
  white?: boolean
  className?: string
  height?: number
}

export default function LogoFull({ white = true, className = '', height = 36 }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.svg"
      alt="Baina"
      height={height}
      style={{
        height,
        width: 'auto',
        filter: white ? 'brightness(0) invert(1)' : 'none',
      }}
      className={className}
    />
  )
}
