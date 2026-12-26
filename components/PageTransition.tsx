'use client'

import { usePathname } from 'next/navigation'
import { ReactNode, useState } from 'react'

/** Fades a page in after a navigation. The first page of a visit shows at once. */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [firstPath] = useState(pathname)

  return (
    <div key={pathname} className={pathname === firstPath ? undefined : 'page-enter'}>
      {children}
    </div>
  )
}
