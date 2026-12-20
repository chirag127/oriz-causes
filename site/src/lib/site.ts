// The site is served at https://oriz.in/causes/ (built with `astro build --base /causes`).
// Links are written with the full path because Astro does not prefix hrefs with the base.
export const SITE = {
  name: 'Oriz Causes',
  section: 'Causes',
  home: '/causes/',
  origin: 'https://oriz.in/causes',
  description: 'Ways to give time and money wisely. Guides for causes on Oriz are coming soon.',
  repo: 'https://github.com/chirag127/oriz-causes',
}

/** Header nav: the section home, then section pages. */
export const NAV = [{ label: 'Causes home', href: SITE.home }]

/** Header "More tools" dropdown: everything outside this section. */
export const MORE = [
  { label: 'All tools', href: '/tools/' },
  { label: 'Help and support', href: '/help/' },
  { label: 'Contact', href: '/contact/' },
]

/** Left sidebar (also the phone menu). */
export const SIDEBAR = {
  groups: [
    { label: 'Causes', items: NAV },
    { label: 'Oriz', items: [...MORE, { label: 'About Oriz', href: '/about/' }] },
  ],
}

/** Home page link cards. Every card has a one-line description. */
export const CARDS = [
  { title: 'Help and support', href: '/help/', description: 'Answers to common questions and how to get help.', arrow: true },
  { title: 'All tools', href: '/tools/', description: 'Free tools on Oriz that run in your browser.', arrow: true },
  { title: 'Contact', href: '/contact/', description: 'Send a question, a bug report or an idea for a cause.', arrow: true },
  { title: 'About Oriz', href: '/about/', description: 'Who builds Oriz and how the sites work.', arrow: true },
]
