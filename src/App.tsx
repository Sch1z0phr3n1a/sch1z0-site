import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Desktop from './os/Desktop'
import RouteError from './components/layout/RouteError'

/**
 * The whole site is one desktop. Every path renders it; the path decides which window opens
 * (see ROUTES in src/os/apps.tsx), so links like /members and /challenges/ctf keep working.
 */
const router = createBrowserRouter([{ path: '*', element: <Desktop />, errorElement: <RouteError /> }])

export default function App() {
  return <RouterProvider router={router} />
}
