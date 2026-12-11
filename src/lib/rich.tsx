/** **bold** and *italic*, nothing else. Content stays plain strings in src/data. */
export function rich(s: string) {
  return s.split(/\*\*(.+?)\*\*/g).map((p, i) =>
    i % 2 ? <b key={i}>{p}</b> : p.split(/\*(.+?)\*/g).map((q, j) => (j % 2 ? <i key={j}>{q}</i> : q)),
  )
}
