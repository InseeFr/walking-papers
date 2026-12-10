import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

/** Application footer featuring documentation, contact information and accessibility declaration pages */
export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer
      id="page-footer"
      className="flex flex-col gap-3 bg-negative px-6 py-4 text-negative sm:flex-row sm:items-center sm:justify-between sm:px-12"
      role="contentinfo"
    >
      <p className="text-sm">© {new Date().getFullYear()} Insee</p>
      <nav aria-label={t('common.navigation')}>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li>
            <Link
              className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
              to="/visualize"
            >
              {t('common.home')}
            </Link>
          </li>
          <li>
            <Link
              className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
              to="/accessibility"
            >
              {t('common.accessibility')}
            </Link>
          </li>
          <span className="text-white italic text-sm">
            {t('common.version', {
              appVersion: import.meta.env.APP_VERSION,
              lunaticVersion: import.meta.env.LUNATIC_VERSION.replace('^', ''),
            })}
          </span>
        </ul>
      </nav>
    </footer>
  )
}
