import { lazy } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import RootLayout from './components/layout/RootLayout'
import Home from './pages/Home/Home'
import RouteError from './components/layout/RouteError'

const About = lazy(() => import('./pages/About/About'))
const Challenges = lazy(() => import('./pages/Challenges/Challenges'))
const Archive = lazy(() => import('./pages/Archive/Archive'))
const HallOfFame = lazy(() => import('./pages/HallOfFame/HallOfFame'))
const CTF = lazy(() => import('./pages/CTF/CTF'))
const Cryptic = lazy(() => import('./pages/Cryptic/Cryptic'))
const Members = lazy(() => import('./pages/Members/Members'))
const Community = lazy(() => import('./pages/Community/Community'))
const HQ = lazy(() => import('./pages/HQ/HQ'))
const FAQ = lazy(() => import('./pages/FAQ/FAQ'))
const NotFound = lazy(() => import('./pages/NotFound/NotFound'))

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'challenges', element: <Challenges /> },
      { path: 'challenges/ctf', element: <CTF /> },
      { path: 'challenges/cryptic', element: <Cryptic /> },
      { path: 'members', element: <Members /> },
      { path: 'community', element: <Community /> },
      { path: 'hq', element: <HQ /> },
      { path: 'archive', element: <Archive /> },
      { path: 'hall-of-fame', element: <HallOfFame /> },
      { path: 'faq', element: <FAQ /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
