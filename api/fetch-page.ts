// Disabled. This2That does not fetch remote pages for conversion.
export default function handler(_req: any, res: any) {
  res.status(410).json({ error: 'URL fetching is disabled. Paste HTML or drop a file instead. Files are not uploaded.' })
}
