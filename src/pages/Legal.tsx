import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { setPageMeta } from '@/lib/seo'

export default function Legal() {
  useEffect(() => {
    setPageMeta('Legal | This2That', 'Licence and third-party notices for This2That.')
  }, [])
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-bold">Legal</h1>
      <ul className="mt-6 space-y-3 text-muted">
        <li>This2That is free to use. Conversion happens in your browser.</li>
        <li>Third-party libraries and the FFmpeg WebAssembly core are listed in <code className="text-fg">THIRD_PARTY_NOTICES.md</code> and <code className="text-fg">LICENSES.md</code> in the repository.</li>
        <li>Audio and video tools may load an FFmpeg core under GPL-2.0-or-later. That core is separate from the site UI.</li>
        <li>
          <Link className="text-accent hover:underline" to="/privacy">Privacy</Link>: files stay in the browser. Ads, if enabled, must not receive file contents.
        </li>
      </ul>
    </div>
  )
}
