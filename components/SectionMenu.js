import { useEffect, useState } from 'react'
import Link from '@/components/Link'

const itemClassName = (isCurrent) =>
  isCurrent
    ? 'block font-semibold text-primary-600 dark:text-primary-400 border-l-4 border-primary-500 pl-3 -ml-4 md:ml-0'
    : 'block dark:text-primary-400 dark:hover:text-primary-300'

/**
 * Menu of the other pages in a section, such as Races, Competitions or About.
 * On small screens it shows as a closed dropdown with the current page name.
 * On medium screens and up it shows as a full list. The current page is highlighted.
 */
export default function SectionMenu({ menu, currentSlug }) {
  const [isOpen, setIsOpen] = useState(false)
  const currentItem = menu.find((item) => item.slug === currentSlug)

  // Close the mobile dropdown after the reader goes to another page.
  useEffect(() => {
    setIsOpen(false)
  }, [currentSlug])

  return (
    <nav aria-label="Section menu">
      <button
        type="button"
        className="md:hidden flex items-center justify-between w-full px-4 py-3 rounded-md border border-gray-200 dark:border-gray-700 text-left"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
      >
        <span>
          <span className="block text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Section Menu
          </span>
          <span className="font-semibold">{currentItem ? currentItem.title : 'Choose a page'}</span>
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`w-5 h-5 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      <h3 className="hidden md:block text-sm pb-3 uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
        Section Menu
      </h3>

      <ul
        className={`${
          isOpen ? 'block' : 'hidden'
        } md:block mt-2 md:mt-0 max-h-80 md:max-h-none overflow-y-auto md:overflow-visible px-4 md:px-0 border md:border-0 rounded-md border-gray-200 dark:border-gray-700`}
      >
        {menu.map((item) => {
          const isCurrent = item.slug === currentSlug
          return (
            <li
              key={item.slug}
              className="py-2 border-b last:border-b-0 md:last:border-b border-gray-200 dark:border-gray-700"
            >
              <Link
                href={'/' + item.slug}
                className={itemClassName(isCurrent)}
                aria-current={isCurrent ? 'page' : undefined}
              >
                {item.title}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
