/**
 * Composable untuk mengelola SEO meta tag secara dinamis di setiap halaman Vue.
 * Digunakan untuk mengupdate <title>, <meta description>, Open Graph, dan Twitter Card.
 */
export function useSEO({
  title,
  description,
  image = 'https://ik.imagekit.io/iqiparffsc/MyhomeAssets/carousel-hero/MAIN%20DISPLAY%20HERO%20SECTION%20(1%20of%201).jpg',
  url = 'https://myhomephotosports.com/',
  type = 'website',
}: {
  title: string
  description: string
  image?: string
  url?: string
  type?: string
}) {
  const baseUrl = url.replace(/\/$/, '')

  // Update <title>
  document.title = title

  // Helper untuk set atau ganti meta tag
  const setMeta = (name: string, content: string, attr = 'name') => {
    let el = document.querySelector(`meta[${attr}="${name}"]`)
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute(attr, name)
      document.head.appendChild(el)
    }
    el.setAttribute('content', content)
  }

  const setOg = (property: string, content: string) => {
    setMeta(property, content, 'property')
  }

  // Standard meta
  setMeta('description', description)
  setMeta('robots', 'index, follow')
  setMeta('author', 'MyHome Photosports')

  // Canonical
  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', baseUrl)

  // Open Graph
  setOg('og:type', type)
  setOg('og:url', baseUrl)
  setOg('og:title', title)
  setOg('og:description', description)
  setOg('og:image', image)
  setOg('og:site_name', 'MyHome Photosports')
  setOg('og:locale', 'id_ID')

  // Twitter Cards
  setMeta('twitter:card', 'summary_large_image')
  setMeta('twitter:url', baseUrl)
  setMeta('twitter:title', title)
  setMeta('twitter:description', description)
  setMeta('twitter:image', image)
}
