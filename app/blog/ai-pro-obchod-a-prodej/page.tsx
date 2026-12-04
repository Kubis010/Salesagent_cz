import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'AI v oslovování firem: B2B prospecting a outreach | SalesAgent.cz',
  description:
    'Jak AI mění B2B prospecting a cold outreach — od vyhledávání firem po personalizované oslovení. Praktický pohled na oslovování firem, ne obecná automatizace.',
  keywords: [
    'B2B prospecting',
    'oslovování firem',
    'cold outreach',
    'AI v outreachu',
    'B2B outreach',
    'vyhledávání firem',
  ],
  alternates: {
    canonical: 'https://salesagent.cz/blog/ai-pro-obchod-a-prodej',
    languages: { cs: 'https://salesagent.cz/blog/ai-pro-obchod-a-prodej', 'x-default': 'https://salesagent.cz/blog/ai-pro-obchod-a-prodej' },
  },
  openGraph: {
    title: 'AI v oslovování firem: jak mění B2B prospecting a outreach',
    description:
      'Jak AI mění B2B prospecting, cold outreach a správu leadů — prakticky, se zaměřením na oslovování firem.',
    url: 'https://salesagent.cz/blog/ai-pro-obchod-a-prodej',
    siteName: 'SalesAgent.cz',
    type: 'article',
    publishedTime: '2026-07-26',
    images: [{ url: 'https://salesagent.cz/blog/ai-pro-obchod.jpg', width: 640, height: 427, alt: 'AI pro obchod a prodej' }],
  },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'AI v oslovování firem: jak mění B2B prospecting a outreach',
  description: 'Jak AI mění B2B prospecting a cold outreach — se zaměřením na oslovování firem.',
  image: 'https://salesagent.cz/blog/ai-pro-obchod.jpg',
  datePublished: '2026-07-26',
  dateModified: '2026-07-26',
  inLanguage: 'cs',
  author: { '@type': 'Person', name: 'Peter Kubiš' },
  publisher: { '@type': 'Organization', name: 'Sales Robots s.r.o.', url: 'https://salesagent.cz' },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://salesagent.cz/blog/ai-pro-obchod-a-prodej' },
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Jak konkrétně AI pomáhá v B2B obchodu?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "AI automatizuje vyhledávání potenciálních zákazníků, analýzu jejich webu a psaní personalizovaných zpráv. Obchodník dostává kvalifikované konverzace místo toho, aby trávil čas prospektingem."
      }
    },
    {
      "@type": "Question",
      "name": "Nahradí AI obchodníky úplně?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ne. AI zvládá top-of-funnel — vyhledávání, oslovení, follow-up. Vyjednávání podmínek, budování důvěry a uzavírání obchodů stále vyžadují člověka."
      }
    },
    {
      "@type": "Question",
      "name": "Které prodejní procesy lze automatizovat jako první?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Nejdříve prospekting (vyhledávání firem), pak oslovení (cold e-mail, LinkedIn), follow-up sekvence a třídění odpovědí. Tyto fáze zabírají 60–80 % času běžného obchodníka."
      }
    }
  ]
}

export default function AiProObchodPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-3xl mx-auto px-6 py-20">
          <Link href="/blog" className="text-sm text-gray-400 hover:text-white transition-colors mb-10 inline-block">← Zpět na blog</Link>

          <header className="mb-12">
            <p className="text-sm text-purple-400 uppercase tracking-widest mb-4">B2B outreach · 26. července 2026</p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              AI v oslovování firem: jak mění B2B prospecting a outreach
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '12px', marginBottom: '20px' }}>Autor: Peter Kubiš</p>
            <p className="text-xl text-gray-300 leading-relaxed">
              AI pro obchod a prodej přestala být tématem konferencí a stala se každodenní realitou. Firmy, které ji využívají, oslovují víc firem, personalizují rychleji a uzavírají obchody s nižšími náklady. Co přesně AI v prodeji dělá — a kde skutečně přidává hodnotu?
            </p>
          </header>

          <div className="mb-14 rounded-xl overflow-hidden border border-white/10">
            <Image src="/blog/ai-pro-obchod.jpg" alt="AI pro obchod a prodej — analytické dashboardy" width={640} height={427} className="w-full object-cover" priority />
          </div>

          <article className="prose prose-invert prose-lg max-w-none">

            <h2 className="text-2xl font-bold text-white mt-12 mb-4">Co AI pro obchod vlastně znamená</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Pojmem AI pro obchod a prodej se dnes označuje celá skupina nástrojů a systémů, které přebírají části prodejního procesu, jež dříve vyžadovaly čas a lidský úsudek. Nejde o roboty, kteří zavolají za vás. Jde o systémy, které zpracují data, identifikují příležitosti a připraví podklady — tak, aby obchodník strávil svůj čas tam, kde je skutečně nenahraditelný: v rozhovoru se zákazníkem.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              V B2B prodeji to konkrétně znamená: automatizované vyhledávání firem podle ideálního zákaznického profilu, AI analýza webu každého prospektu před oslovením, generování personalizovaných zpráv a automatické follow-upy. Obchodník přichází na scénu ve chvíli, kdy je zájem potvrzen.
            </p>

            <h2 className="text-2xl font-bold text-white mt-12 mb-4">Kde AI v obchodu skutečně přidává hodnotu</h2>
            <div className="space-y-6 mb-8">
              {[
                {
                  title: 'Prospekting bez manuální práce',
                  body: 'Vyhledávání relevantních firem bylo vždy časově náročné — procházení registrů, LinkedIn, oborových databází. AI systémy tuto práci zvládnou za zlomek času a s vyšší přesností. Výsledkem je seznam firem, které skutečně odpovídají vašemu ideálnímu zákazníkovi.',
                },
                {
                  title: 'Personalizace ve velkém měřítku',
                  body: 'Klasický dilemma obchodu: buď personalizujete zprávy ručně (pomalu) nebo posíláte šablony (nefungují). AI řeší toto dilema tím, že přečte web každé cílové firmy a napíše zprávu, která odpovídá jejich konkrétní situaci — automaticky, pro stovky firem měsíčně.',
                },
                {
                  title: 'Predikce a prioritizace leadů',
                  body: 'AI dokáže na základě chování, signálů z webu a historických dat identifikovat, které leady mají nejvyšší pravděpodobnost konverze. Obchodní tým se pak soustředí na ty správné příležitosti ve správný čas.',
                },
                {
                  title: 'Follow-up bez zapomínání',
                  body: 'Většina obchodů se neztrácí při prvním kontaktu, ale při chybějícím follow-upu. AI automatizuje celou sekvenci follow-upů — načasování, obsah, kanál — tak, aby žádný lead nevychladl bez odezvy.',
                },
              ].map((item, i) => (
                <div key={i} className="border-l-2 border-purple-500 pl-6">
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-white mt-12 mb-4">Co AI v prodeji nenahradí</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              AI pro prodej je výkonný nástroj, ale není to obchodník. Nedokáže vybudovat vztah, pochopit emocionální rozměr rozhodnutí nebo improvizovat v komplexním jednání. Nejlepší výsledky přicházejí tam, kde AI přebírá opakující se, datově orientované části procesu — a uvolňuje tím čas a kapacitu lidem, kteří se věnují tomu, co AI neumí.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              V praxi to znamená: AI najde a osloví stovky firem, identifikuje ty se zájmem a předá je obchodníkovi. Obchodník pak jedná s lidmi, kteří už o vás vědí a projevili zájem — ne se studenými kontakty.
            </p>

            <h2 className="text-2xl font-bold text-white mt-12 mb-4">Jak začít s AI pro obchod</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Nemusíte začínat velkou implementací. Nejjednodušší vstup je přes outsourcovaného AI obchodního zástupce — systém, který za vás hledá firmy, analyzuje je a oslovuje. Výsledky z prvních měsíců vám ukážou, kde AI přidává největší hodnotu ve vašem konkrétním obchodním procesu.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              Firmy, které s tímto přístupem začínají, typicky zjistí, že největší přínos není v počtu oslovených firem, ale v kvalitě každého oslovení — a tím pádem ve vyšší míře odpovědí od lidí, kteří mají skutečný zájem.
            </p>

          </article>

          <div className="mt-16 p-8 border border-purple-500/30 rounded-2xl bg-purple-900/10 text-center">
            <h2 className="text-2xl font-bold mb-3">Chcete vyzkoušet AI pro váš obchod?</h2>
            <p className="text-gray-300 mb-6">Ukážeme vám, jak AI obchodní zástupce funguje v praxi — na vaší cílové skupině, v češtině nebo angličtině.</p>
            <a href="https://outlook.office.com/bookwithme/user/480895b1333541dc94be634dd588fada@salesagent.cz/meetingtype/jwdxCRPBn0CvHccZ7eLwAg2?anonymous&ismsaljsauthenabled&ep=mLinkFromTile" target="_blank" rel="noopener noreferrer" className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-4 rounded-xl transition-colors">
              Domluvit bezplatnou ukázku
            </a>
            <p className="mt-4 text-sm text-gray-500">
              Zjistěte víc o{' '}
              <Link href="/cs" className="text-purple-400 hover:text-purple-300 underline">automatizaci B2B prodeje a generování leadů pomocí AI</Link>.
            </p>
          </div>

          <style>{`
            .faq-item { margin-bottom: 0; border-bottom: 1px solid rgba(255,255,255,0.08); }
            .faq-item:last-child { border-bottom: none; }
            .faq-item summary { padding: 18px 0; cursor: pointer; font-weight: 600; font-size: 15px; color: #e5e7eb; list-style: none; display: flex; justify-content: space-between; align-items: center; }
            .faq-item summary::after { content: '+'; font-size: 20px; color: #9ca3af; transition: transform 0.2s; }
            .faq-item[open] summary::after { content: '−'; }
            .faq-item .faq-answer { padding: 0 0 18px; font-size: 14px; line-height: 1.7; color: #9ca3af; }
          `}</style>
          <section className="mt-16 pt-10 border-t border-white/10">
            <h2 className="text-lg font-bold mb-6">Časté otázky</h2>
            <details className="faq-item">
              <summary>Jak konkrétně AI pomáhá v B2B obchodu?</summary>
              <div className="faq-answer">AI automatizuje vyhledávání potenciálních zákazníků, analýzu jejich webu a psaní personalizovaných zpráv. Obchodník pak dostává kvalifikované konverzace místo toho, aby trávil hodiny prospektingem a manuálním oslovováním.</div>
            </details>
            <details className="faq-item">
              <summary>Nahradí AI obchodníky úplně?</summary>
              <div className="faq-answer">Ne. AI zvládá top-of-funnel aktivity jako vyhledávání firem, oslovení a follow-up. Vyjednávání podmínek, budování důvěry a uzavírání obchodů stále vyžadují lidský přístup a zkušenosti.</div>
            </details>
            <details className="faq-item">
              <summary>Které prodejní procesy lze automatizovat jako první?</summary>
              <div className="faq-answer">Nejdříve prospekting (vyhledávání firem), pak cold outreach (e-mail, LinkedIn), follow-up sekvence a třídění odpovědí. Tyto fáze zabírají 60-80 % času běžného obchodníka a AI je zvládne rychleji a konzistentněji.</div>
            </details>
          </section>

          <nav className="mt-16 pt-10 border-t border-white/10">
            <p className="text-sm text-gray-500 uppercase tracking-widest mb-6">Související články</p>
            <div className="grid gap-4">
              <Link href="/blog/jak-vyuzit-ai-v-prodeji" className="group flex items-center justify-between p-4 border border-white/10 rounded-xl hover:border-purple-500/50 transition-colors">
                <span className="text-gray-200 group-hover:text-white transition-colors">Jak využít AI v prodeji: praktický průvodce</span>
                <span className="text-gray-500 group-hover:text-purple-400 transition-colors">→</span>
              </Link>
              <Link href="/blog/ai-agent-pro-generovani-leadu" className="group flex items-center justify-between p-4 border border-white/10 rounded-xl hover:border-purple-500/50 transition-colors">
                <span className="text-gray-200 group-hover:text-white transition-colors">AI agent pro generování leadů</span>
                <span className="text-gray-500 group-hover:text-purple-400 transition-colors">→</span>
              </Link>
              <Link href="/blog/automatizace-prodeje-jak-ai-meni-b2b-osloveni" className="group flex items-center justify-between p-4 border border-white/10 rounded-xl hover:border-purple-500/50 transition-colors">
                <span className="text-gray-200 group-hover:text-white transition-colors">Automatizace prodeje: Jak AI mění B2B oslovení</span>
                <span className="text-gray-500 group-hover:text-purple-400 transition-colors">→</span>
              </Link>
            </div>
          </nav>
        </div>
      </main>
    </>
  )
}
