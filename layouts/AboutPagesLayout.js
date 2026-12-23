import PageTitle from '@/components/PageTitle'
import SectionContainer from '@/components/SectionContainer'
import { BlogSEO } from '@/components/SEO'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import SectionMenu from '@/components/SectionMenu'
import Image from '@/components/Image'

export default function AboutPagesLayout({ frontMatter, children, menu }) {
  const { title, header } = frontMatter

  return (
    <SectionContainer>
      <BlogSEO url={`${siteMetadata.siteUrl}/${frontMatter.slug}`} {...frontMatter} />
      <ScrollTopAndComment />
      <article>
        <div>
          <header className="pb-12">
            <PageTitle>{title}</PageTitle>
            <Image
              src={'/static/images/headers/' + (header || 'default.jpg')}
              width="1024"
              height="210"
              alt="No pain, no gain"
            />
          </header>

          <div className="md:grid md:grid-cols-8 md:gap-x-6">
            <div className="md:col-span-3 pb-6 md:pb-10">
              <SectionMenu menu={menu} currentSlug={frontMatter.slug} />
            </div>
            <div className="md:col-span-5 pb-8 prose dark:prose-dark">{children}</div>
          </div>
        </div>
      </article>
    </SectionContainer>
  )
}
