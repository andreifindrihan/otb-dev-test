import type { ReactNode } from 'react'

type PageLayoutProps = {
  children: ReactNode
}

/** Max content width 1440px; horizontal padding 20px mobile, 30px desktop. */
export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 md:px-[30px]">
      {children}
    </div>
  )
}
