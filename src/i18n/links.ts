import { issuesUrl, moreAppsUrl } from '../site.mjs';
import { messages } from './messages';
import { pagePath, type Locale } from './routing';

export function navigation(locale: Locale) {
  const { ui } = messages[locale];
  const help = [
    { href: pagePath(locale, 'faq'), label: ui.faq },
    { href: pagePath(locale, 'support'), label: ui.support },
  ];
  const footer = [
    { href: moreAppsUrl, label: ui.more },
    { href: pagePath(locale, 'privacy-policy'), label: ui.privacy },
    { href: pagePath(locale, 'terms-of-service'), label: ui.terms },
  ];
  return { help, footer };
}

export function textLinks(locale: Locale): Record<string, string> {
  const faq = pagePath(locale, 'faq');
  const privacy = pagePath(locale, 'privacy-policy');
  return {
    home: pagePath(locale), faq, privacy, support: pagePath(locale, 'support'),
    setup: faq + '#setup', permissions: faq + '#permissions',
    compatibility: faq + '#macos-compatibility',
    privacySupport: privacy + '#support', menu: pagePath(locale) + '#menu-status',
    issues: issuesUrl, newIssue: issuesUrl + '/new',
    purchase: 'https://reportaproblem.apple.com/',
    plausible: 'https://plausible.io/data-policy',
    cloudflare: 'https://www.cloudflare.com/privacypolicy/',
    githubPrivacy: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
    license: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
    docklock: 'https://docklockpro.com' + pagePath(locale) + '?utm_source=coldcorners.app',
    ai: 'https://reverseeverything.com/blog/how-to-use-ai-without-losing-control-of-your-code/?utm_source=coldcorners.app',
  };
}
