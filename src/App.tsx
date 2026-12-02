import { createBrowserRouter, createMemoryRouter, RouterProvider, type RouteObject } from 'react-router-dom'
import { Layout } from './components/Layout'
import About from './pages/About'
import CaseStudy from './pages/CaseStudy'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/work/:slug', element: <CaseStudy /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]

// The claude.ai preview cannot change its own URL path, so it keeps the route in memory.
const router = import.meta.env.VITE_ARTIFACT ? createMemoryRouter(routes) : createBrowserRouter(routes)

export default function App() {
  return <RouterProvider router={router} />
}
