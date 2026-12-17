import { getDict, localize, type Lang } from '@/lib/i18n';
import { GITHUB_URL, LINKEDIN_URL, PERSON, SITE_URL } from '@/lib/site';
import { JsonLd } from '@/components/site/JsonLd';
import { Hero, Proof } from '@/components/home/Hero';
import { AskDock } from '@/components/home/AskDock';
import { AboutSection, ContactSection, ExperienceSection, StackSection, WorkSection, WritingSection } from '@/components/home/sections';

export function HomePage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <main id="main">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: `${SITE_URL}${localize(lang, '/')}`,
          inLanguage: lang,
          mainEntity: {
            '@type': 'Person',
            name: PERSON,
            jobTitle: t.meta.jobTitle,
            description: t.meta.description,
            url: SITE_URL,
            image: `${SITE_URL}/headshot.jpg`,
            sameAs: [GITHUB_URL, LINKEDIN_URL],
            address: { '@type': 'PostalAddress', addressLocality: 'Nabeul', addressCountry: 'TN' },
            knowsLanguage: ['ar', 'fr', 'en'],
            knowsAbout: t.skills.groups.flatMap((g) => g.items.slice(0, 3)),
            worksFor: { '@type': 'Organization', name: 'OVERLORD Média' },
          },
        }}
      />
      <Hero lang={lang} />
      <WorkSection lang={lang} />
      <Proof lang={lang} />
      <ExperienceSection lang={lang} />
      <WritingSection lang={lang} />
      <StackSection lang={lang} />
      <AboutSection lang={lang} />
      <ContactSection lang={lang} />
      <AskDock
        label={t.chat.dock}
        items={[
          { id: 'projects', label: t.nav.work },
          { id: 'experience', label: t.nav.experience },
          { id: 'writing', label: t.nav.writing },
          { id: 'contact', label: t.nav.contact },
        ]}
      />
    </main>
  );
}
