import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import policyPdf from "../assets/Ruzawi Child Protection & Safeguarding Policy - Website PDF 2026.pdf";

const policyPages = Array.from({ length: 14 }, (_, index) => index + 1);

export default function SafeguardingPage() {
  return (
    <div className="bg-[#f6f1e7] text-[#10251c]">
      <SEO
        title="Safeguarding"
        description="Read Ruzawi School’s Child Protection and Safeguarding Policy, October 2026. View the original policy pages or download the PDF."
        path="/safeguarding"
        image="/images/seo-cover.webp"
      />
      <TopBar />
      <main>
        <section className="bg-[#00582C] px-6 pb-12 pt-36 text-white lg:px-8">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#B6D7E7]">Discover Ruzawi</p>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">Safeguarding</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85">Child Protection and Safeguarding Policy · October 2026</p>
            <a
              href={policyPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-bold text-[#00582C] transition hover:bg-[#B6D7E7] focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Open / download PDF
            </a>
          </div>
        </section>

        <section aria-label="Original safeguarding policy pages" className="mx-auto max-w-5xl px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
          <p className="mb-6 text-center text-sm leading-7 text-[#35443a]">The original policy is shown below, page by page. Select a page to open its full-size image.</p>
          <div className="space-y-6 sm:space-y-10">
            {policyPages.map((page) => {
              const imageUrl = `/documents/safeguarding/page-${String(page).padStart(2, "0")}.webp`;
              return (
                <figure key={page}>
                  <a
                    href={imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open safeguarding policy page ${page} at full size`}
                    className="block bg-white shadow-md ring-1 ring-black/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00582C]"
                  >
                    <img
                      src={imageUrl}
                      alt={`Child Protection and Safeguarding Policy, October 2026 — page ${page} of 14. Use the PDF link above for selectable text.`}
                      width="1191"
                      height="1684"
                      loading={page === 1 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-auto w-full"
                    />
                  </a>
                  <figcaption className="mt-3 text-center text-sm text-[#35443a]">Page {page} of 14</figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
      <div className="px-6 pb-5 pt-2 text-center">
        <a
          href="/anon-report.html"
          className="inline-flex min-h-11 items-center rounded px-3 text-xs text-[#626b64] underline-offset-4 transition hover:text-[#00582C] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00582C]"
        >
          Report abuse
        </a>
      </div>
    </div>
  );
}
