import { useEffect } from 'react'
import { setPageMeta } from '@/lib/seo'

export default function Contact() {
  useEffect(() => {
    setPageMeta('Contact | This2That', 'Questions about This2That. We never receive your files.')
  }, [])
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-bold">Contact</h1>
      <p className="mt-4 leading-relaxed text-muted">
        This2That does not have accounts, and it does not receive the files you convert. For site questions, use the contact email or channel you publish for this deployment.
      </p>
    </div>
  )
}
