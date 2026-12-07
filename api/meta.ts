// Disabled. This2That does not fetch remote pages for link previews.
export default function handler(_req: any, res: any) {
  res.status(410).json({ error: 'Remote page previews are disabled.' })
}
