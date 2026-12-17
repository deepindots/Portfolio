import fs from 'fs'
import path from 'path'

type Metadata = {
  title: string
  publishedAt: string
  summary: string
  image?: string
  tags?: string // comma separated, e.g. 'react, nextjs'
}

// Frontmatter for work entries (app/work/entries/*.mdx)
export type WorkMetadata = {
  title: string
  company: string
  role: string
  startDate: string // YYYY-MM-DD, used for sorting
  endDate?: string // YYYY-MM-DD, leave empty for current roles
  location?: string
  summary: string
  tags?: string // comma separated
  image?: string
}

function parseFrontmatter<T = Metadata>(fileContent: string) {
  let frontmatterRegex = /---\s*([\s\S]*?)\s*---/
  let match = frontmatterRegex.exec(fileContent)
  let frontMatterBlock = match![1]
  let content = fileContent.replace(frontmatterRegex, '').trim()
  let frontMatterLines = frontMatterBlock.trim().split('\n')
  let metadata: Record<string, string> = {}

  frontMatterLines.forEach((line) => {
    let [key, ...valueArr] = line.split(': ')
    let value = valueArr.join(': ').trim()
    value = value.replace(/^['"](.*)['"]$/, '$1') // Remove quotes
    metadata[key.trim()] = value
  })

  return { metadata: metadata as T, content }
}

function getMDXFiles(dir: string) {
  // Git doesn't track empty folders, so this one may not exist once deployed
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir).filter((file) => path.extname(file) === '.mdx')
}

function readMDXFile<T>(filePath: string) {
  let rawContent = fs.readFileSync(filePath, 'utf-8')
  return parseFrontmatter<T>(rawContent)
}

function getMDXData<T>(dir: string) {
  let mdxFiles = getMDXFiles(dir)
  return mdxFiles.map((file) => {
    let { metadata, content } = readMDXFile<T>(path.join(dir, file))
    let slug = path.basename(file, path.extname(file))

    return {
      metadata,
      slug,
      content,
    }
  })
}

export function getBlogPosts() {
  return getMDXData<Metadata>(path.join(process.cwd(), 'app', 'blog', 'posts'))
}

// Newest start date first.
export function getWorkEntries() {
  return getMDXData<WorkMetadata>(
    path.join(process.cwd(), 'app', 'work', 'entries')
  ).sort((a, b) => b.metadata.startDate.localeCompare(a.metadata.startDate))
}

export function formatWorkDates(startDate: string, endDate?: string) {
  let end =
    !endDate || endDate.toLowerCase() === 'present'
      ? 'present'
      : formatDate(endDate, false, false)
  return `${formatDate(startDate, false, false)} – ${end}`
}

export function formatDate(date: string, includeRelative = false, includeDay = true) {
  let currentDate = new Date()
  if (!date.includes('T')) {
    date = `${date}T00:00:00.000Z`
  }
  let targetDate = new Date(date)

  let yearsAgo = currentDate.getFullYear() - targetDate.getFullYear()
  let monthsAgo = currentDate.getMonth() - targetDate.getMonth()
  let daysAgo = currentDate.getDate() - targetDate.getDate()

  let formattedDate = ''

  if (yearsAgo > 0) {
    formattedDate = `${yearsAgo}y ago`
  } else if (monthsAgo > 0) {
    formattedDate = `${monthsAgo}mo ago`
  } else if (daysAgo > 0) {
    formattedDate = `${daysAgo}d ago`
  } else {
    formattedDate = 'Today'
  }

  let fullDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    ...(includeDay && { day: 'numeric' }),
    year: 'numeric',
    timeZone: 'UTC',
  }).format(targetDate)

  if (!includeRelative) {
    return fullDate.toLocaleLowerCase()
  }

  return `${fullDate.toLocaleLowerCase()} (${formattedDate.toLocaleLowerCase()})`
}
