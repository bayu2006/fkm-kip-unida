export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ')
}

export function formatDate(dateStr: string, opts?: Intl.DateTimeFormatOptions) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    year: 'numeric', month: 'long', day: 'numeric', ...opts
  })
}

export function truncate(str: string, n: number) {
  return str.length > n ? str.slice(0, n) + '…' : str
}

// Sample avatar from initials
export function getInitials(name: string) {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()
}

// Navy/gold placeholder image for events/news
export function placeholderImg(seed: string) {
  const colors = ['1a2e5a', '243d75', 'c9a84c', '111e3a', '2d4a8a']
  const idx = seed.charCodeAt(0) % colors.length
  return `https://placehold.co/600x400/${colors[idx]}/ffffff?text=${encodeURIComponent(seed.slice(0,8))}`
}
