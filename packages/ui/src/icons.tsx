import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function Icon({ size = 16, children, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      {children}
    </svg>
  )
}

export const CheckIcon = (props: IconProps) => <Icon {...props}><path d="M5 12.5l4.5 4.5L19 7" /></Icon>
export const CloseIcon = (props: IconProps) => <Icon {...props}><path d="M6 6l12 12M18 6L6 18" /></Icon>
export const InfoIcon = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></Icon>
export const WarningIcon = (props: IconProps) => <Icon {...props}><path d="M12 4l9 16H3z" /><path d="M12 10v4M12 17h.01" /></Icon>
export const ErrorIcon = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M15 9l-6 6M9 9l6 6" /></Icon>
export const SuccessIcon = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.7 2.7L16 10" /></Icon>
export const RefreshIcon = (props: IconProps) => <Icon {...props}><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></Icon>
export const QuestionIcon = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M9.8 9.8a2.3 2.3 0 1 1 3.2 2.1c-.6.3-1 .8-1 1.5v.3M12 16.8h.01" /></Icon>

/** Filled status glyphs used inside chips: a disc or shape with a knocked-out mark. */
export function StatusGlyph({ status, size = 16 }: { status: 'success' | 'info' | 'danger' | 'warning' | 'unknown'; size?: number }) {
  const mark = {
    success: <path d="M8.6 12.2l2.3 2.3 4.6-4.7" />,
    info: <><path d="M15.6 10.4a4 4 0 1 0-.9 4.4" /><path d="M15.9 7.4v3.2h-3.2" /></>,
    danger: <path d="M9.4 9.4l5.2 5.2M14.6 9.4l-5.2 5.2" />,
    warning: <path d="M12 9v4.6M12 17h.01" />,
    unknown: <path d="M9.8 9.8a2.3 2.3 0 1 1 3.2 2.1c-.6.3-1 .8-1 1.5v.3M12 16.8h.01" />,
  }[status]
  const shape = status === 'success'
    ? <path className="li-glyph-shape" d="M12 2.2l2.4 1.7 2.9-.1 1 2.8 2.4 1.7-.8 2.8.8 2.8-2.4 1.7-1 2.8-2.9-.1L12 21.8l-2.4-1.7-2.9.1-1-2.8-2.4-1.7.8-2.8-.8-2.8 2.4-1.7 1-2.8 2.9.1z" />
    : status === 'warning'
      ? <path className="li-glyph-shape" d="M12 3c.7 0 1.3.4 1.7 1l8 13.9c.7 1.3-.2 2.9-1.7 2.9H4c-1.5 0-2.4-1.6-1.7-2.9l8-13.9c.4-.6 1-1 1.7-1z" />
      : <circle className="li-glyph-shape" cx="12" cy="12" r="10" />
  return (
    <svg className="li-glyph" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {shape}
      <g className="li-glyph-mark" fill="none" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">{mark}</g>
    </svg>
  )
}

export function SpinnerGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg className="li-spinner-glyph" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity={0.25} strokeWidth={2.5} />
      <path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  )
}
