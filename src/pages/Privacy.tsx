import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, WifiOff, Eye, Database } from 'lucide-react'
import { setPageMeta } from '@/lib/seo'

export default function Privacy() {
  useEffect(() => { setPageMeta('Privacy | This2That', 'Short version: we never see your files. Everything is processed locally in your browser.') }, [])
  const s = [
    ['Your files stay on your device', 'All file processing happens locally in your browser. This2That has no file-upload endpoint. Files you open stay in the tab until you close or reload it.'],
    ['Downloads of engines and models', 'Some tools download processing engines (for example FFmpeg, OCR language data, or AI model weights) the first time you use them. Only the engine is downloaded. Your file is not sent.'],
    ['Local storage', 'Theme, favorites, recent tools, and saved recipes stay in this browser. Clear them from Settings or the browser site data controls.'],
    ['No conversion servers', 'Remote page fetch and link preview are turned off. Loading a file from a web link is turned off.'],
    ['Advertising', 'The site may show advertising in labeled slots. Those slots are not part of Convert or Download, and they are not given your files or conversion results.'],
    ['No accounts', 'There is no registration, login, or payment.'],
  ]
  const verify = [
    'Open your browser developer tools (F12) and pick the Network tab.',
    'Open any tool and drop a file.',
    'Run the tool. You will see no request that carries your file. Engines may download once.',
    'Turn off Wi-Fi and run the tool again. It still works.',
  ]
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0">
        <h1 className="font-display text-4xl font-bold">Privacy Policy</h1>
        <p className="mt-2 text-sm text-muted">Short version: we never see your files.</p>
        <div className="mt-10 space-y-8">{s.map(([h, p]) => <section key={h}><h2 className="text-lg font-semibold">{h}</h2><p className="mt-2 leading-relaxed text-muted">{p}</p></section>)}</div>
      </div>
      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl border border-success/30 bg-success/5 p-5">
          <h2 className="flex items-center gap-2 font-semibold"><Eye className="size-4 text-success" /> Check it yourself</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted">{verify.map((v) => <li key={v}>{v}</li>)}</ol>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-5 text-sm">
          <ul className="space-y-3">
            <li className="flex gap-2"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" /><span>Zero uploads</span></li>
            <li className="flex gap-2"><WifiOff className="mt-0.5 size-4 shrink-0 text-accent" /><span>Works offline after the first load</span></li>
            <li className="flex gap-2"><Database className="mt-0.5 size-4 shrink-0 text-accent" /><span>Settings stay in this browser. <Link to="/settings#privacy" className="text-accent underline underline-offset-2 hover:decoration-2">Manage them</Link></span></li>
          </ul>
          <Link to="/legal" className="mt-4 block text-accent hover:underline">Legal</Link>
        </div>
      </aside>
    </div>
  )
}
