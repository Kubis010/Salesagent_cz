import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getTranslations, type Locale, type Translations } from '@/lib/i18n'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const cs = locale === 'cs'
  return {
    title: cs
      ? 'Externí obchodník pro firmy — outsourcing obchodu'
      : 'Czech Market Entry Services & Sales Representation',
    description: cs
      ? 'Potřebujete externího obchodníka? SalesAgent zajistí vyhledávání firem, personalizované oslovení a předání zájemců — bez náboru, bez fixních nákladů.'
      : 'Local B2B sales representation in the Czech Republic and Slovakia: research, outreach and meetings in your name. Scope and pricing by agreement.',
    alternates: {
      canonical: `https://salesagent.cz/${locale}/sales-representation-czech-republic`,
      languages: {
        en: 'https://salesagent.cz/en/sales-representation-czech-republic',
        'x-default': 'https://salesagent.cz/en/sales-representation-czech-republic',
      },
    },
    keywords: cs
      ? ['externí obchodník', 'outsourcing obchodu', 'externí obchodní zástupce', 'outsourcing prodeje', 'B2B oslovení firem', 'externí sales']
      : ['czech market entry services', 'sales representation czech republic', 'external sales representation Czech Republic', 'sales agent Czech Republic', 'czech agent', 'sales agency Czech Republic', 'outsourced sales agent Europe', 'European sales expansion', 'enter Czech market', 'B2B sales Czech Republic', 'outsourced sales Czech Republic', 'market testing Czech Republic'],
    openGraph: {
      type: 'website',
      locale: cs ? 'cs_CZ' : 'en_US',
      url: `https://salesagent.cz/${locale}/sales-representation-czech-republic`,
      siteName: 'SalesAgent.cz',
      title: cs
        ? 'Externí obchodník pro firmy — outsourcing obchodu | SalesAgent.cz'
        : 'Czech Market Entry Services & Sales Representation | SalesAgent.cz',
      description: cs
        ? 'Potřebujete externího obchodníka? SalesAgent zajistí vyhledávání firem, oslovení a předání zájemců.'
        : 'Czech market entry services: we act as your external sales representation in the Czech Republic and Slovakia and book first meetings.',
    },
  }
}

const jsonLdEn = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Czech Market Entry Services: External Sales Representation',
  description:
    'Local B2B sales representation for international companies in the Czech Republic: market research, outreach, first meetings and, by agreement, support at local negotiations.',
  provider: {
    '@type': 'Person',
    name: 'Ing. Petr Kubíček',
    url: 'https://salesagent.cz',
  },
  areaServed: {
    '@type': 'Country',
    name: 'Czech Republic',
  },
  serviceType: 'B2B Sales Representation',
  url: 'https://salesagent.cz/en/sales-representation-czech-republic',
}

const jsonLdCs = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Externí obchodník pro firmy — outsourcing B2B obchodu',
  description:
    'Outsourcovaný externí obchodník jako služba. AI vyhledá firmy, prostuduje jejich weby a osloví je personalizovanými zprávami. Vy se věnujete jednání a uzavírání — my dodáme zájemce.',
  provider: {
    '@type': 'Person',
    name: 'Ing. Petr Kubíček',
    url: 'https://salesagent.cz',
  },
  areaServed: {
    '@type': 'Country',
    name: 'Czech Republic',
  },
  serviceType: 'Outsourcing B2B obchodu',
  url: 'https://salesagent.cz/cs/sales-representation-czech-republic',
}

export default async function SalesRepCzPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t: Translations = getTranslations(locale as Locale)
  const base = `/${locale}`
  const isCs = locale === 'cs'
  const jsonLd = isCs ? jsonLdCs : jsonLdEn

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {!isCs && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': 'https://salesagent.cz/en/sales-representation-czech-republic#webpage',
          url: 'https://salesagent.cz/en/sales-representation-czech-republic',
          name: 'Sales Representation & Market Entry Services in the Czech Republic',
          inLanguage: 'en',
          author: { '@type': 'Person', name: 'Ing. Petr Kubíček' },
        }) }} />
      )}
      {/* Full-width hero */}
      <div style={{ paddingTop: '64px', marginBottom: '0' }}>
        <div style={{ position: 'relative', width: '100%', height: '420px', overflow: 'hidden' }}>
          <Image
            src={isCs ? '/blog/external-sales.jpg' : '/blog/czech-flag.jpg'}
            alt={isCs ? 'Externí obchodník pro firmy' : 'Czech Republic — external sales representation'}
            fill
            style={{ objectFit: 'cover', objectPosition: 'center 35%' }}
            priority
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(11,19,32,0.3) 0%, rgba(11,19,32,0.7) 100%)' }} />
        </div>
      </div>

      <div style={{ paddingBottom: '80px', paddingLeft: '24px', paddingRight: '24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>

          {/* Hero */}
          <div style={{ textAlign: 'center', marginBottom: '80px', paddingTop: '60px' }}>
            <p style={{ fontSize: '13px', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '20px' }}>
              {isCs ? 'Externí obchod · Outsourcing prodeje' : 'Czech Market Entry · Sales Representation'}
            </p>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '24px' }}>
              {isCs
                ? 'Externí obchodník,\nkterý prodává za vás'
                : 'Sales Representation & Market Entry Services in the Czech Republic'}
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '640px', margin: '0 auto 40px', lineHeight: 1.7 }}>
              {isCs
                ? 'Nechcete najímat obchodníka na plný úvazek? SalesAgent funguje jako váš externí obchodní tým — vyhledá firmy, osloví je personalizovaným e-mailem i na LinkedIn a předá vám ty, kteří mají zájem o schůzku.'
                : 'Your local sales partner in the Czech Republic and Slovakia: we research your market, find the right companies and open conversations in your name. We can generate qualified leads for your team or, by agreement, represent you at meetings, lead commercial negotiations and take opportunities through to contract signing. Scope and pricing are agreed individually; a paid 2–3 month market test can be arranged.'}
            </p>
            {!isCs && (
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', margin: '-20px auto 32px', maxWidth: '640px' }}>
                New to the market? <Link href="/en/guides/czech-market-entry-for-b2b-companies" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>How to enter the Czech market (guide)</Link> first.
                {' '}<a href="/de/markteintritt-tschechien" hrefLang="de" lang="de" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Deutsch</a>
                {' · '}<a href="/pl/wejscie-na-rynek-czeski" hrefLang="pl" lang="pl" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Polski</a>
              </p>
            )}
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a
                href="https://bookings.cloud.microsoft/bookwithme/user/480895b1333541dc94be634dd588fada@salesagent.cz?anonymous&ismsaljsauthenabled&ep=plink"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  backgroundColor: 'var(--accent)',
                  color: '#0B1320',
                  fontWeight: 700,
                  fontSize: '15px',
                  padding: '14px 32px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                }}
              >
                {isCs ? 'Domluvit nezávazný hovor' : 'Discuss your Czech market entry'}
              </a>
              <Link
                href={isCs ? base : '#how-the-engagement-works'}
                style={{
                  display: 'inline-block',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                  fontWeight: 600,
                  fontSize: '15px',
                  padding: '14px 32px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                }}
              >
                {isCs ? 'Jak to funguje' : 'How it works'}
              </Link>
            </div>
          </div>

          {/* What we do */}
          <section style={{ marginBottom: '80px' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px' }}>
              {isCs ? 'Jak externí obchod funguje v praxi' : 'How we represent you in Czech Republic'}
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '40px', maxWidth: '680px' }}>
              {isCs
                ? 'Nepotřebujete najímat obchodníka, zaučovat ho a doufat, že začne prodávat. Převezmeme celý outbound proces — od hledání firem po předání připravených příležitostí.'
                : 'Representing a foreign company in Czech Republic is more than translating a website. It is an active commercial presence — a localised offer, targeted outreach, and representation at real business meetings.'}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
              {[
                {
                  step: '01',
                  title: isCs ? 'Vyhledáme firmy podle vašeho zadání' : 'Localisation of your offer',
                  body: isCs
                    ? 'Definujeme vašeho ideálního zákazníka — obor, velikost, region. AI pak prohledá rejstříky, Google Maps a další veřejné zdroje a sestaví seznam relevantních firem. Žádné nakoupené databáze, jen čerstvé kontakty.'
                    : 'We help adapt your offer to the Czech market — how to communicate it, what to emphasise, and how to frame it in a context Czech companies understand and appreciate. This goes beyond translation into genuine value-proposition tuning.',
                },
                {
                  step: '02',
                  title: isCs ? 'Personalizovaně oslovíme' : 'Reaching the right companies',
                  body: isCs
                    ? 'AI prostuduje web každé firmy a napíše unikátní e-mail, který přímo reaguje na to, čím se firma zabývá. Paralelně pošle žádost o spojení na LinkedIn s osobní zprávou. Žádné šablony — skutečná personalizace.'
                    : 'We identify companies that match your ideal customer profile, study their websites, and reach out with personalised messages. No bulk blasting — every outreach makes sense to its specific recipient.',
                },
                {
                  step: '03',
                  title: isCs ? 'Předáme vám zájemce' : 'Representation at negotiations',
                  body: isCs
                    ? 'Vy vstupujete do procesu až ve chvíli, kdy firma odpoví, že má zájem o schůzku. Dostanete přehled o firmě, jejich reakci a doporučení na další kroky. Vy se soustředíte na uzavírání — my dodáváme příležitosti.'
                    : 'When a company shows interest, we can hand the qualified opportunity to your team. By agreement, we can also represent you at meetings, lead commercial negotiations and follow the opportunity through to contract signing.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  style={{
                    border: '1px solid var(--border)',
                    borderRadius: '16px',
                    padding: '28px',
                  }}
                >
                  <p style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 700, letterSpacing: '0.1em', marginBottom: '12px' }}>
                    {item.step}
                  </p>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '10px' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {!isCs && (
            <section style={{ marginBottom: '80px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px' }}>What we can handle for you</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '24px' }}>We agree the scope and responsibilities before starting. The initial engagement can include:</p>
              <ul style={{ color: 'var(--text-muted)', lineHeight: 1.9, paddingLeft: '22px' }}>
                <li>Research of your target market, relevant companies and competitors.</li>
                <li>Target lists, personalised phone and LinkedIn outreach in your name, and follow-ups through appropriate channels.</li>
                <li>Handling replies, qualifying interest and arranging first meetings.</li>
                <li>Ongoing communication with existing Czech customers, including retail chains and other business partners.</li>
                <li>Reporting on outreach, responses, qualified prospects, meetings and market feedback.</li>
              </ul>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginTop: '16px' }}>You can choose the level of support: we can deliver qualified leads and meetings to your team, or represent your company at meetings, lead commercial negotiations and work towards closing the contract. We agree responsibilities and authority before starting.</p>
            </section>
          )}

          {!isCs && (
            <section style={{ marginBottom: '80px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px' }}>A long-term local partner for your Czech customers</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '720px' }}>
                We prefer long-term partnerships that allow us to build a consistent presence for your business in the Czech Republic. Beyond finding new customers, we can maintain communication with your existing accounts, including retail chains and other business partners, represent you at meetings and support ongoing commercial discussions. We agree the scope of representation and decision-making authority with you in advance.
              </p>
            </section>
          )}

          {!isCs && (
            <section style={{ marginBottom: '80px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px' }}>Local sales supported by our own tools and data</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '24px' }}>Our people run your sales activity with support from Salesbot and our own software. We use relevant company data to build a target list for your market, then keep the work organised in CRM.</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
                <div style={{ border: '1px solid var(--border)', borderRadius: '16px', padding: '24px' }}><h3>Company research and data</h3><p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>We combine public company registers, websites and other relevant sources to identify Czech and Slovak companies that fit your target market.</p></div>
                <div style={{ border: '1px solid var(--border)', borderRadius: '16px', padding: '24px' }}><h3>Salesbot and CRM</h3><p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>Our tools help us research prospects, prepare outreach and keep companies, conversations and next steps together. Reporting and access are agreed with you.</p></div>
                <div style={{ border: '1px solid var(--border)', borderRadius: '16px', padding: '24px' }}><h3>Custom sales tools</h3><p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>When your process needs more, we can discuss a tailored CRM, integrations or an interactive product presentation as a separate agreed scope.</p></div>
              </div>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginTop: '20px' }}>
                We use public sources to research potential Czech customers and verify company details. Our{' '}
                <Link href="/en/resources/czech-business-companies-register" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Czech business register guide and company lookup</Link>{' '}
                can help you check a company&apos;s registration information.
              </p>
            </section>
          )}

          {!isCs && (
            <section style={{ marginBottom: '80px' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '20px' }}>Experience working with international clients</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                <div style={{ border: '1px solid var(--border)', borderRadius: '16px', padding: '24px' }}><h3>Whistlelink</h3><p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>Whistleblowing SaaS · Sweden<br />37 qualified leads over a 2-month trial.</p></div>
                <div style={{ border: '1px solid var(--border)', borderRadius: '16px', padding: '24px' }}><h3>Bierbauer &amp; Söhne</h3><p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>Agricultural machinery · Germany<br />Ongoing lead generation across the Czech and Slovak markets.</p></div>
                <div style={{ border: '1px solid var(--border)', borderRadius: '16px', padding: '24px' }}><h3>SavvyLockers</h3><p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>Smart lockers · B2B<br />5+ enquiries in one month.</p></div>
              </div>
              <p style={{ color: 'var(--text-muted)', marginTop: '16px' }}>These examples describe lead generation results, not signed contracts. Specific references and recommendations are available on request.</p>
            </section>
          )}

          {/* Market testing section */}
          <section style={{ marginBottom: '80px', background: 'var(--surface)', borderRadius: '20px', padding: '48px' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px' }}>
              {isCs ? 'Proč outsourcing obchodu dává smysl' : 'Start with a paid market test'}
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '32px', maxWidth: '640px' }}>
              {isCs
                ? 'Vlastní obchodník stojí kolem 100 000 Kč měsíčně, potřebuje měsíce na zaučení a nemusí vydržet. S externím obchodníkem platíte za proces a výsledky — bez náboru, bez dovolených, bez výpovědních lhůt.'
                : 'Entering a new market is an investment. Before going all-in, it makes sense to first test whether there\'s genuine demand for your product or service in the Czech Republic — and how local companies respond to your outreach.'}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
              {[
                {
                  label: isCs ? 'Oslovených firem měsíčně' : 'Market testing phase',
                  value: isCs ? 'až 500' : '2–3 months',
                },
                {
                  label: isCs ? 'Úspora oproti vlastnímu obchodníkovi' : 'Scope and pricing',
                  value: isCs ? '17×' : 'By agreement',
                },
                {
                  label: isCs ? 'Bez závazku' : 'Review before continuing',
                  value: isCs ? 'Měsíc po měsíci' : 'After the test',
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    padding: '20px 24px',
                  }}
                >
                  <p style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent)', marginBottom: '4px' }}>{stat.value}</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{stat.label}</p>
                </div>
              ))}
            </div>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.95rem' }}>
              {isCs
                ? 'AI obchodník pracuje 24/7, nechodí na oběd a nevyhoří. Vy průběžně vidíte výsledky a platíte měsíční paušál od 3 600 Kč — zlomek nákladů na vlastního zaměstnance.'
                : 'After the testing phase, you know exactly: how many Czech companies responded positively to your pitch, how they react to your value proposition, and whether it makes sense to scale or adjust the approach. You decide based on data — not assumptions.'}
            </p>
            {!isCs && (
              <div style={{ marginTop: '28px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>What you receive after the market test</h3>
                <ul style={{ color: 'var(--text-muted)', lineHeight: 1.9, paddingLeft: '22px' }}>
                  <li>A target account list for the agreed Czech market segment.</li>
                  <li>A summary of companies approached and responses received.</li>
                  <li>Qualified opportunities and feedback from meetings.</li>
                  <li>Recurring objections and insights about your offer.</li>
                  <li>A recommendation on whether to continue, adjust the approach or investigate another segment.</li>
                </ul>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginTop: '12px' }}>The scope, activity level and reporting are agreed before the paid test starts.</p>
              </div>
            )}
          </section>

          {/* Why CZ */}
          <section style={{ marginBottom: '80px' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px' }}>
              {isCs ? 'Komu se externí obchodník hodí' : 'Why Czech Republic is worth entering'}
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '32px', maxWidth: '680px' }}>
              {isCs
                ? 'Outsourcing obchodu není jen pro velké firmy. Využívají ho všichni, kdo potřebují pravidelně oslovovat nové zákazníky, ale nechtějí nebo nemůžou najímat vlastního obchodníka.'
                : 'Czech Republic is a stable economy with high B2B technology adoption. For companies planning market entry into Czech Republic, it offers a local sales agent infrastructure without the overhead of a permanent office.'}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              {[
                {
                  title: isCs ? 'Firmy bez vlastního obchodníka' : 'Find relevant Czech companies',
                  body: isCs
                    ? 'Potřebujete pravidelně oslovovat nové firmy, ale nenajímáte obchodníka na plný úvazek. Externí obchodník rozjede oslovování bez náboru — do 48 hodin od nastavení.'
                    : 'We use public company information and other relevant sources to identify businesses that match your agreed target segment.',
                },
                {
                  title: isCs ? 'Obchodní týmy, které chtějí čas na uzavírání' : 'Start conversations by phone',
                  body: isCs
                    ? 'Vaši obchodníci se mají věnovat jednání a domluvě. Vyhledávání firem, první oslovení a follow-upy necháte na nás — předáváme jen zájemce připravené na schůzku.'
                    : 'We prioritise personal calls to relevant companies where the source and purpose of the number permit marketing contact. We agree appropriate channels and follow-up with you before outreach.',
                },
                {
                  title: isCs ? 'Firmy testující nový segment nebo službu' : 'Gateway to Central Eastern Europe',
                  body: isCs
                    ? 'Než investujete do vlastního obchodníka, otestujte poptávku s externím obchodem. Za 2–3 měsíce víte, jestli trh reaguje — a rozhodujete se na základě dat, ne odhadů.'
                    : 'Czech Republic is your gateway to European sales expansion. As your outsourced sales agent in Europe, we run the full outreach cycle — then scale the same system into Slovakia, Poland and other CEE markets.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    border: '1px solid var(--border)',
                    borderLeft: '3px solid var(--accent)',
                    borderRadius: '12px',
                    padding: '24px',
                  }}
                >
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '10px' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Pricing teaser */}
          <section id="how-the-engagement-works" style={{ marginBottom: '80px' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px' }}>
              {isCs ? 'Jak spolupráce probíhá' : 'How the engagement works'}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
              {[
                {
                  phase: isCs ? 'Fáze 1' : 'Phase 1',
                  title: isCs ? 'Nastavení kampaně' : 'Onboarding & setup',
                  duration: isCs ? '2–3 dny' : '1–2 weeks',
                  body: isCs
                    ? 'Společně definujeme, koho chcete oslovovat. Připravíme zprávy, nastavíme nástroje a spustíme první várku oslovení.'
                    : 'We define your ICP, prepare messaging, and configure the system. We launch a first batch of outreach and monitor initial response.',
                },
                {
                  phase: isCs ? 'Fáze 2' : 'Phase 2',
                  title: isCs ? 'Aktivní oslovování' : 'Market testing (2–3 months)',
                  duration: isCs ? 'průběžně' : '2–3 months',
                  body: isCs
                    ? 'Systém oslovuje stovky firem měsíčně e-mailem i na LinkedIn. Průběžně vyhodnocujeme výsledky, ladíme zprávy a předáváme zájemce přímo do vašeho kalendáře nebo CRM.'
                    : 'We reach relevant companies in your name, evaluate responses and adjust targeting and messaging. We agree the scope and activity levels with you in advance.',
                },
                {
                  phase: isCs ? 'Fáze 3' : 'Phase 3',
                  title: isCs ? 'Optimalizace a škálování' : 'Scale or pivot',
                  duration: isCs ? 'od 3. měsíce' : 'from month 4',
                  body: isCs
                    ? 'Na základě dat rozhodneme, jak pokračovat — zvýšit objem, oslovit jiný segment nebo rozšířit kanály. Rozhodujete se na základě čísel, ne pocitů.'
                    : 'We review the results and decide together whether to continue, change the target segment or expand into long-term representation and communication with your existing Czech customers.',
                },
              ].map((item) => (
                <div
                  key={item.phase}
                  style={{
                    border: '1px solid var(--border)',
                    borderRadius: '16px',
                    padding: '28px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <p style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 700, letterSpacing: '0.1em' }}>{item.phase}</p>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', background: 'var(--surface)', padding: '3px 8px', borderRadius: '6px' }}>{item.duration}</span>
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '10px' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{item.body}</p>
                </div>
              ))}
            </div>
            <p style={{ marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              {isCs ? (
                <>{isCs ? 'Bez ročního závazku. Podívejte se na ' : 'No annual lock-in. See '}
                  <Link href={`${base}/pricing`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>
                    {isCs ? 'ceník' : 'pricing'}
                  </Link>{isCs ? ' pro detaily.' : ' for details.'}</>
              ) : (
                <>Scope, pricing and continuation are agreed individually. See{' '}
                  <Link href={`${base}/pricing`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>
                    pricing
                  </Link>{' '}for details.</>
              )}
            </p>
          </section>

          {/* Already setting up */}
          {!isCs && (
            <section style={{ marginBottom: '80px', border: '1px solid var(--border)', borderRadius: '16px', padding: '40px 36px' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '14px' }}>
                Already setting up in the Czech Republic?
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '20px', maxWidth: '620px' }}>
                If you&apos;re using corporate or secretarial services to establish your Czech entity, the next step is local sales. We help you research the market, reach relevant companies and arrange first meetings without hiring a local representative.
              </p>
              <a
                href="https://bookings.cloud.microsoft/bookwithme/user/480895b1333541dc94be634dd588fada@salesagent.cz?anonymous&ismsaljsauthenabled&ep=plink"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '15px', textDecoration: 'none' }}
              >
                Talk to us about European sales expansion →
              </a>
            </section>
          )}

          {/* CTA */}
          <section style={{ textAlign: 'center', border: '1px solid var(--border)', borderRadius: '20px', padding: '60px 40px', background: 'var(--surface)' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '16px' }}>
              {isCs ? 'Pojďme rozjet váš obchod' : 'Let\'s test the Czech market together'}
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto 32px', lineHeight: 1.7 }}>
              {isCs
                ? 'Na třicetiminutovém hovoru probereme váš trh a ukážeme, jak by oslovování vypadalo konkrétně ve vašem oboru.'
                : 'In a first call we\'ll discuss your product, your ideal Czech customer, and what realistic results look like in the first months.'}
            </p>
            <a
              href="https://bookings.cloud.microsoft/bookwithme/user/480895b1333541dc94be634dd588fada@salesagent.cz?anonymous&ismsaljsauthenabled&ep=plink"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                backgroundColor: 'var(--accent)',
                color: '#0B1320',
                fontWeight: 700,
                fontSize: '16px',
                padding: '16px 40px',
                borderRadius: '12px',
                textDecoration: 'none',
              }}
            >
              {isCs ? 'Domluvit nezávazný hovor' : 'Discuss your Czech market entry'}
            </a>
            <p style={{ marginTop: '16px', fontSize: '13px', color: 'var(--text-muted)' }}>
              {isCs ? 'Bez závazku · Odpovídáme do 24 hodin' : 'A free conversation about your product, target customers, local representation and next steps.'}
            </p>
          </section>

          {!isCs && (
            <section aria-labelledby="your-local-contact" style={{ marginTop: '56px', padding: '28px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '14px' }}>
              <h2 id="your-local-contact" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '24px', marginBottom: '18px' }}>Who you will work with</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center' }}>
                <Image src="/petr-kubicek.jpg" alt="Ing. Petr Kubíček" width={96} height={96} style={{ width: '96px', height: '96px', objectFit: 'cover', borderRadius: '50%' }} />
                <div style={{ flex: '1 1 260px', lineHeight: 1.7 }}>
                  <p style={{ margin: '0 0 8px', color: 'var(--text)' }}><strong>Ing. Petr Kubíček</strong> · Sales representation and market entry</p>
                  <p style={{ margin: '0 0 8px', color: 'var(--text-muted)' }}>Petr has more than 20 years of B2B sales experience in the Czech market. SalesAgent supports outreach in Czech, Slovak and English.</p>
                  <p style={{ margin: 0 }}><a href="mailto:info@salesagent.cz" style={{ color: 'var(--accent)' }}>info@salesagent.cz</a> · <a href="tel:+420777591503" style={{ color: 'var(--accent)' }}>+420 777 591 503</a></p>
                </div>
              </div>
            </section>
          )}

          {/* Blog links */}
          <div style={{ marginTop: '60px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {isCs && (
              <Link href="/blog/co-je-externi-obchod" style={{ fontSize: '14px', color: 'var(--text-muted)', textDecoration: 'none' }}>
                → Přečtěte si, co dělá externí obchodník a kdy se vyplatí
              </Link>
            )}
            {!isCs && (
              <Link
                href="/blog/european-sales-expansion"
                style={{ fontSize: '14px', color: 'var(--text-muted)', textDecoration: 'none' }}
              >
                → European sales expansion: how we run it for you across CZ, SK, PL and DACH
              </Link>
            )}
          </div>

        </div>
      </div>
    </>
  )
}
