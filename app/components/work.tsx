import Link from 'next/link'
import { formatWorkDates, getWorkEntries } from 'app/blog/utils'

export function WorkEntries() {
  let entries = getWorkEntries()

  return (
    <div>
      {entries.map((entry) => (
        <Link
          key={entry.slug}
          className="flex flex-col space-y-1 mb-4"
          href={`/work/${entry.slug}`}
        >
          <div className="w-full flex flex-col md:flex-row space-x-0 md:space-x-2">
            <p className="text-neutral-600 dark:text-neutral-400 w-[200px] shrink-0 tabular-nums">
              {formatWorkDates(entry.metadata.startDate, entry.metadata.endDate)}
            </p>
            <p className="text-neutral-900 dark:text-neutral-100 tracking-tight">
              {entry.metadata.role} @ {entry.metadata.company}
            </p>
          </div>
        </Link>
      ))}
    </div>
  )
}
