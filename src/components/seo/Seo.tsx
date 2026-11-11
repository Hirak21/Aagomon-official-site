import { useEffect } from 'react'
import { siteConfig } from '../../lib/site'

interface SeoProps {
  title: string
  description?: string
  path?: string
  image?: string
  type?: string
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
  noindex?: boolean
}

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(
    selector,
  )
  if (!el) {
    const match = selector.match(/^(\w+)\[([\w-:]+)="([^"]*)"\]$/)
    if (!match) return
    const [, tag, attrName, attrValue] = match
    el = document.createElement(tag) as HTMLMetaElement | HTMLLinkElement
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

export function Seo({
  title,
  description = siteConfig.description,
  path = '/',
  image = '/og-image.svg',
  type = 'website',
  jsonLd,
  noindex = false,
}: SeoProps) {
  const url = siteConfig.url + path

  useEffect(() => {
    document.title = title

    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[property="og:type"]', 'content', type)
    setMeta('meta[property="og:image"]', 'content', siteConfig.url + image)
    setMeta('link[rel="canonical"]', 'href', url)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
    setMeta('meta[name="twitter:image"]', 'content', siteConfig.url + image)

    let robots = document.head.querySelector<HTMLMetaElement>(
      'meta[name="robots"]',
    )
    if (!robots) {
      robots = document.createElement('meta')
      robots.setAttribute('name', 'robots')
      document.head.appendChild(robots)
    }
    robots.setAttribute(
      'content',
      noindex ? 'noindex, nofollow' : 'index, follow',
    )

    const existing = document.head.querySelectorAll('script[type="application/ld+json"]')
    existing.forEach((n) => n.remove())

    if (jsonLd) {
      const blocks = Array.isArray(jsonLd) ? jsonLd : [jsonLd]
      blocks.forEach((block) => {
        const script = document.createElement('script')
        script.type = 'application/ld+json'
        script.textContent = JSON.stringify(block)
        document.head.appendChild(script)
      })
    }
  }, [title, description, url, image, type, jsonLd, noindex])

  return null
}
