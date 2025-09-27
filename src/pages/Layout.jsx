import React from 'react'

import Home from './Home'
import Navmenu from './navigationbar/Navmenu'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
     <div className="flex">
      {/* Fixed Sidebar */}
      <aside className="fixed top-0 left-0 h-screen w-[90px]">
        <Navmenu />
      </aside>

      {/* Scrollable Main Content */}
      <main className="ml-[100px] flex-1 h-screen overflow-y-auto">
        <Outlet/>
      </main>
    </div>
  )
}

export default Layout
