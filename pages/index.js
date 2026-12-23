import Link from '@/components/Link'
import { PageSEO } from '@/components/SEO'
import Image from '@/components/Image'
import siteMetadata from '@/data/siteMetadata'
import { getAllFilesFrontMatter } from '@/lib/mdx'
import { POSTS_FOLDER } from './news'
import homepageSections from '../data/homepageSections'
import featuredRaces from '../data/featuredRaces'
import formatDate from '@/lib/utils/formatDate'
import sortRacesByNextMonth from '@/lib/utils/sortRacesByNextMonth'
import PageTitle from '@/components/PageTitle'
// import PageTitle from '@/components/PageTitle'

export const PAGES_FOLDER = '_pages'

const MAX_POSTS = 6

const MAX_POSTS_ON_MOBILE = 3

export async function getStaticProps() {
  const posts = await getAllFilesFrontMatter(POSTS_FOLDER)

  const sortedRaces = sortRacesByNextMonth(featuredRaces, new Date())

  return { props: { posts, sortedRaces } }
}

export default function Homepage({ posts, sortedRaces }) {
  return (
    <>
      <PageSEO title={siteMetadata.title} description={siteMetadata.description} />

      <header className="sm:pb-6">
        <PageTitle>Penistone Footpath Runners &amp; AC</PageTitle>

        <Image
          src="/static/images/headers/home.jpg"
          width="1024"
          height="210"
          alt="Penistone Footpath Runners (PFRAC)"
        />
      </header>

      <section className="my-6 sm:mt-0 p-5 rounded-md bg-gray-100 dark:bg-gray-800">
        <h2 className="text-xl font-semibold pb-2">Run with us</h2>
        <p className="dark:text-gray-300">
          We train at 6:30pm on Tuesdays at Penistone Church Football Club, for all abilities and
          juniors aged 12 and over. There is also a smaller seniors session at 6:30pm on Thursdays.
          You are welcome to try the club out before you join.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 font-medium">
          <Link
            href="/about/training"
            className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
          >
            Training &rarr;
          </Link>
          <Link
            href="/about/juniors"
            className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
          >
            Juniors &rarr;
          </Link>
          <Link
            href="/about/membership"
            className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
          >
            Membership &rarr;
          </Link>
        </div>
      </section>

      <div className="sm:grid sm:grid-cols-2 sm:gap-x-10">
        <div className="sm:col-span-1 ">
          <h3 className="text-2xl my-4">Latest News</h3>

          {posts.slice(0, MAX_POSTS).map((frontMatter, index) => {
            const { slug, date, title } = frontMatter
            const visibilityClassName = index >= MAX_POSTS_ON_MOBILE ? 'hidden sm:block' : ''
            return (
              <div
                key={slug}
                className={`py-3 border-b border-gray-200 dark:border-gray-700 ${visibilityClassName}`}
              >
                <Link
                  href={`/news/${slug}`}
                  className="text-md dark:text-primary-400 dark:hover:text-primary-300"
                >
                  {title}
                </Link>
                <dl>
                  <dd className="pt-0.5 text-sm dark:text-gray-400">
                    <time dateTime={date}>{formatDate(date)}</time>
                  </dd>
                </dl>
              </div>
            )
          })}

          <div className="pt-3">
            <Link
              href="/news"
              className="font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
            >
              More news &rarr;
            </Link>
          </div>
        </div>

        <div className="sm:col-span-1 border-t pt-8 sm:pt-0 mt-4 sm:border-t-0 dark:border-gray-400">
          <h3 className="text-2xl mb-4">Featured Races</h3>

          <div className="sm:grid sm:grid-cols-2">
            {sortedRaces.map((race) => {
              const { href, title, distance, category, month } = race
              return (
                <div
                  key={href}
                  className="py-3 sm:pt-0 sm:pb-6 border-b sm:border-b-0 border-gray-200 dark:border-gray-700"
                >
                  <Link
                    href={href}
                    className="text-lg dark:text-primary-400 dark:hover:text-primary-300"
                  >
                    {title}
                  </Link>

                  <div className="sm:hidden text-sm text-gray-600 dark:text-gray-400">
                    {month} &middot; {category} &middot; {distance}
                  </div>

                  <div className="hidden sm:block pt-2 text-sm dark:text-gray-400">
                    Month: {month}
                    <br />
                    Category: {category}
                    <br />
                    Distance: {distance}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-2 sm:mt-14 py-4 border-t border-b dark:border-gray-400">
        <div className="sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-10">
          {homepageSections.map((section) => {
            const { title, description, href } = section
            return (
              <div key={href} className="py-4 sm:p-2">
                <Link href={href} className="dark:text-primary-400 dark:hover:text-primary-300">
                  <div className="text-lg pb-2">{title}</div>
                </Link>
                <div className="dark:text-gray-400">{description}</div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
