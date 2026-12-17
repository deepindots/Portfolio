import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CustomMDX } from 'app/components/mdx'
import { formatWorkDates, getWorkEntries } from 'app/blog/utils'
import { baseUrl } from 'app/sitemap'

export async function generateStaticParams() {
  let entries = getWorkEntries()

  return entries.map((entry) => ({
    slug: entry.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  let { slug } = await params
  let entry = getWorkEntries().find((entry) => entry.slug === slug)
  if (!entry) {
    return {}
  }

  let { title, summary: description, image } = entry.metadata
  let ogImage = image
    ? image
    : `${baseUrl}/og?title=${encodeURIComponent(title)}`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${baseUrl}/work/${entry.slug}`,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export default async function Work({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  let { slug } = await params
  let entry = getWorkEntries().find((entry) => entry.slug === slug)

  if (!entry) {
    notFound()
  }

  let { role, company, startDate, endDate, location, tags } = entry.metadata

  return (
    <section>
      <h1 className="title font-semibold text-2xl tracking-tighter">
        {role} @ {company}
      </h1>
      <div className="mt-2 mb-8 text-sm text-neutral-600 dark:text-neutral-400">
        <p>
          {formatWorkDates(startDate, endDate)}
          {location ? ` · ${location}` : ''}
        </p>
        {tags && <p className="mt-1">{tags}</p>}
      </div>
      <article className="prose">
        <CustomMDX source={entry.content} />
      </article>
    </section>
  )
}
