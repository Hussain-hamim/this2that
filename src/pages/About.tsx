import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, Cpu } from 'lucide-react'
import { TOOLS } from '@/tools/registry'
import { setPageMeta } from '@/lib/seo'

export default function About() {
  useEffect(() => {
    setPageMeta('About | This2That', `This2That converts files in your browser. ${TOOLS.length}+ tools, nothing uploaded.`)
  }, [])

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-bold">About This2That</h1>
      <p className="mt-4 leading-relaxed text-muted">
        This2That is a free file converter. Drop a file, pick a tool, download the result. Conversion runs in your browser. Files are not uploaded.
      </p>
      <ul className="mt-8 space-y-4 text-muted">
        <li className="flex gap-3">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-accent" />
          <span>No account. No login. No watermark.</span>
        </li>
        <li className="flex gap-3">
          <Cpu className="mt-0.5 size-5 shrink-0 text-accent" />
          <span>{TOOLS.length}+ tools for PDF, images, audio, video, archives, and more.</span>
        </li>
      </ul>
      <p className="mt-8 text-sm text-muted">
        See <Link className="text-accent hover:underline" to="/privacy">Privacy</Link>
        {' · '}
        <Link className="text-accent hover:underline" to="/contact">Contact</Link>
        {' · '}
        <Link className="text-accent hover:underline" to="/legal">Legal</Link>
      </p>
    </div>
  )
}
