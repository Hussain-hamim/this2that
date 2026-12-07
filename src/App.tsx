import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { AppTheme } from '@/components/AppTheme'
import { Spinner } from '@/components/ui'
import Home from '@/pages/Home'

const ToolPage = lazy(() => import('@/pages/ToolPage'))
const Tools = lazy(() => import('@/pages/Tools'))
const About = lazy(() => import('@/pages/About'))
const Privacy = lazy(() => import('@/pages/Privacy'))
const Status = lazy(() => import('@/pages/Status'))
const Workspace = lazy(() => import('@/pages/Workspace'))
const NotFound = lazy(() => import('@/pages/NotFound'))
const Docs = lazy(() => import('@/pages/Docs'))
const History = lazy(() => import('@/pages/History'))
const Settings = lazy(() => import('@/pages/Settings'))
const Blog = lazy(() => import('@/pages/Blog'))
const BlogPost = lazy(() => import('@/pages/BlogPost'))
const Install = lazy(() => import('@/pages/Install'))
const Open = lazy(() => import('@/pages/Open'))
const Contact = lazy(() => import('@/pages/Contact'))
const Legal = lazy(() => import('@/pages/Legal'))

export default function App() {
  return (
    <AppTheme>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Suspense fallback={<div className="grid h-[60vh] place-items-center"><Spinner size="lg" label="Loading…" className="of-delay flex-col" /></div>}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="tools" element={<Tools />} />
            <Route path="category/:id" element={<Tools />} />
            <Route path="workspace" element={<Workspace />} />
            <Route path="about" element={<About />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="contact" element={<Contact />} />
            <Route path="legal" element={<Legal />} />
            <Route path="status" element={<Status />} />
            <Route path="docs" element={<Docs />} />
            <Route path="docs/*" element={<Docs />} />
            <Route path="changelog" element={<Docs />} />
            <Route path="history" element={<History />} />
            <Route path="settings" element={<Settings />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="install" element={<Install />} />
            <Route path="download" element={<Install />} />
            <Route path="open" element={<Open />} />
            <Route path="sketch" element={<Navigate to="/sketch-board" replace />} />
            <Route path="whiteboard" element={<Navigate to="/sketch-board" replace />} />
            <Route path=":slug" element={<ToolPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
    </AppTheme>
  )
}
