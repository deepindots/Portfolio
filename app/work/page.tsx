import { WorkEntries } from 'app/components/work'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'work',
  description: 'my work experience',
}

export default function Page() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">work</h1>
      <WorkEntries />
    </section>
  )
}
