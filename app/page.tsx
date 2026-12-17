import { BlogPosts } from 'app/components/posts'
import { WorkEntries } from 'app/components/work'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Deep Goyal
      </h1>
      <p className="mb-4">
        {`hi! i'm deep, a software engineer based in austin, tx. i graduated from arizona state university in may 2026 with a bachelor's in computer science. i've been building software ever since, both at work and my own projects.`}
      </p>

      <p className='mb-4'>
        {`my current project is a selfhosted webhook delivery as a service built on aws and springboot.`}
      </p>

      <h2 className="mt-8 mb-4 text-lg font-medium tracking-tight">work</h2>
      <WorkEntries />
      <h2 className="mt-8 mb-4 text-lg font-medium tracking-tight">blog</h2>
      <BlogPosts />

    </section>
  )
}
