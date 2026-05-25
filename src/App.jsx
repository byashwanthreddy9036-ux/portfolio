import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { RootLayout } from './components/layout/RootLayout'

// Route-level code splitting
const Home             = lazy(() => import('./pages/Home'))
const About            = lazy(() => import('./pages/About'))
const Experience       = lazy(() => import('./pages/Experience'))
const Projects         = lazy(() => import('./pages/Projects'))
const EngineeringNotes = lazy(() => import('./pages/EngineeringNotes'))
const NoteDetail       = lazy(() => import('./pages/NoteDetail'))
const Resume           = lazy(() => import('./pages/Resume'))
const Contact          = lazy(() => import('./pages/Contact'))
const NotFound         = lazy(() => import('./pages/NotFound'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]" role="status" aria-label="Loading page">
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
        <span className="font-mono text-xs text-text-muted sr-only">Loading...</span>
      </div>
    </div>
  )
}

const router = createBrowserRouter([
  {
    path:    '/',
    element: <RootLayout />,
    children: [
      { index: true,                    element: <Suspense fallback={<PageLoader />}><Home /></Suspense> },
      { path: 'about',                  element: <Suspense fallback={<PageLoader />}><About /></Suspense> },
      { path: 'experience',             element: <Suspense fallback={<PageLoader />}><Experience /></Suspense> },
      { path: 'projects',               element: <Suspense fallback={<PageLoader />}><Projects /></Suspense> },
      { path: 'engineering-notes',      element: <Suspense fallback={<PageLoader />}><EngineeringNotes /></Suspense> },
      { path: 'engineering-notes/:slug',element: <Suspense fallback={<PageLoader />}><NoteDetail /></Suspense> },
      { path: 'resume',                 element: <Suspense fallback={<PageLoader />}><Resume /></Suspense> },
      { path: 'contact',                element: <Suspense fallback={<PageLoader />}><Contact /></Suspense> },
      { path: '*',                      element: <Suspense fallback={<PageLoader />}><NotFound /></Suspense> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
