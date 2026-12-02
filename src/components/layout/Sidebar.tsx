import { Brand } from './Brand'
import { LevelFooter } from './LevelFooter'
import { NavList } from './NavList'

/** The page's one sidebar: navigation only. Everything else on a page gets the full width. */
export function Sidebar() {
  return (
    <aside className="print:hidden fixed inset-y-0 start-0 hidden w-72 flex-col bg-primary-container text-on-primary-container md:flex">
      <div className="flex h-20 shrink-0 items-center px-6">
        <Brand tone="panel" />
      </div>
      <NavList />
      <LevelFooter />
    </aside>
  )
}
