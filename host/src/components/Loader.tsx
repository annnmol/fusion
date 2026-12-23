type LoaderProps = {
  inline?: boolean
  label?: string
}

export default function Loader({ inline = false, label = 'Loading…' }: LoaderProps) {
  return (
    <span className={inline ? 'loader loader-inline' : 'loader'} role={inline ? undefined : 'status'}>
      <span className="loader-spinner" aria-hidden="true" />
      <span>{label}</span>
    </span>
  )
}
