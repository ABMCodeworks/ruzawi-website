import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { getApplicationPortalUrl } from "../utils/applicationPortal.js";

const portalUrl = getApplicationPortalUrl(import.meta.env.VITE_APPLICATION_PORTAL_URL);

const APPLICATION_PARENT_MESSAGE =
  "After submitting your application, Grade 1 and Grade 3 applicants, being the intake years, will be contacted by the school prior to their assessment. Applications for other grades will be automatically entered into our database and placed on our waitlist. You will be contacted if an assessment opportunity arises.";

function ApplicationProcessNotice() {
  return (
    <div className="rounded-[2rem] bg-[#B6D7E7]/45 p-6 text-[#00582C] ring-1 ring-[#47778D]/20">
      <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#47778D]">
        What happens after you submit
      </p>

      <p className="mt-3 text-lg leading-8">{APPLICATION_PARENT_MESSAGE}</p>
    </div>
  );
}

function ApplicationPortalLink() {
  if (!portalUrl) {
    return (
      <div role="status" className="rounded-2xl bg-[#B6D7E7]/35 p-6 text-[#00582C]">
        <p className="font-bold">Online applications are temporarily unavailable.</p>
        <p className="mt-2 leading-7">
          Please contact <a href="mailto:registrar@ruzawi.com" className="font-bold underline underline-offset-4">registrar@ruzawi.com</a> for assistance.
        </p>
      </div>
    );
  }

  return (
    <a
      href={portalUrl}
      rel="noreferrer"
      referrerPolicy="no-referrer"
      className="inline-flex rounded-full bg-[#00582C] px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-white shadow-xl transition hover:bg-[#47778D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00582C]"
    >
      Continue to application portal
    </a>
  );
}

export default function OnlineApplicationPage() {
  return (
    <div className="bg-[#f6f1e7] text-[#10251c]">
      <SEO
        title="Online Application"
        description="Prepare your documents and continue to Ruzawi School’s application portal to verify your email and apply for your child."
        path="/online-applications"
        image="/images/seo-cover.webp"
      />
      <TopBar />
      <main className="pt-28">
        <section className="mx-auto max-w-[1400px] px-6 pb-12 pt-14 lg:px-8">
          <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-12">
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#47778D]">Admissions</p>
            <h1 className="mt-5 max-w-5xl font-serif text-5xl font-semibold leading-tight text-[#00582C] md:text-6xl lg:text-7xl">Online Application</h1>
            <p className="mt-7 max-w-4xl text-lg leading-9 text-[#35443a] md:text-xl">
              Applications are completed in our dedicated application portal.
              Prepare your documents below, then verify Guardian 1’s email address
              to begin your child’s application.
            </p>
            <div className="mt-8"><ApplicationPortalLink /></div>
          </div>
        </section>

        <section className="w-full bg-[#47778D] px-6 py-8 text-center text-white lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-serif text-xl leading-relaxed md:text-2xl lg:text-3xl">How to apply</h2>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.24em] text-[#B6D7E7]">Prepare your documents · Verify your email · Submit for review</p>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-6 py-16 lg:px-8">
          <section className="mb-10 rounded-[2rem] bg-white p-8 shadow-xl ring-1 ring-black/5 md:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.26em] text-[#47778D]">
                  Before you apply
                </p>

                <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#00582C] md:text-5xl">
                  Required documents and important information
                </h2>

                <p className="mt-6 text-lg leading-8 text-[#35443a]">
                  Please prepare the following documents before completing the
                  form. You will need to upload them as part of the online
                  application.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#00582C]">
                    Required documents
                  </h3>

                  <ul className="mt-5 list-disc space-y-3 pl-6 leading-7 text-[#35443a]">
                    <li>A copy of your child’s birth certificate</li>
                    <li>
                      Your child’s two most recent school reports, if available
                      (optional)
                    </li>
                    <li>Any educational assessment reports</li>
                    <li>
                      Recent portrait photograph of your child and a family
                      photo
                    </li>
                    <li>
                      Proof of payment for the US$50 registration fee per family
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#00582C]">
                    Important notes
                  </h3>

                  <ul className="mt-5 list-disc space-y-3 pl-6 leading-7 text-[#35443a]">
                    <li>
                      Medical aid is mandatory for pupils attending Ruzawi.
                    </li>
                    <li>Our current all-inclusive fee is US$5450-00.</li>
                    <li>
                      Please use a payment reference such as Surname/Year of
                      enrolment, for example Hale26.
                    </li>
                    <li>
                      Changes to your contact details should be communicated to
                      the Registrar.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <ApplicationProcessNotice />
            </div>

            <div className="mt-10 overflow-x-auto rounded-2xl border border-black/10">
              <table className="w-full min-w-[800px] text-left text-sm">
                <thead className="bg-[#47778D] text-white">
                  <tr>
                    <th className="p-4"></th>
                    <th className="p-4">Ruzawi School</th>
                    <th className="p-4">Ruzawi School</th>
                    <th className="p-4">Ruzawi School</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-black/10 bg-white">
                  <tr>
                    <th className="p-4 text-[#00582C]">Bank Name</th>
                    <td className="p-4 text-[#35443a]">Stanbic Bank</td>
                    <td className="p-4 text-[#35443a]">CABS Platinum</td>
                    <td className="p-4 text-[#35443a]">BancABC</td>
                  </tr>

                  <tr>
                    <th className="p-4 text-[#00582C]">Branch</th>
                    <td className="p-4 text-[#35443a]">Borrowdale</td>
                    <td className="p-4 text-[#35443a]">Marondera</td>
                    <td className="p-4 text-[#35443a]">Msasa</td>
                  </tr>

                  <tr>
                    <th className="p-4 text-[#00582C]">A/c No. (ZWG)</th>
                    <td className="p-4 text-[#35443a]">9140000817286</td>
                    <td className="p-4 text-[#35443a]">1003065872</td>
                    <td className="p-4 text-[#35443a]">56101045502015</td>
                  </tr>

                  <tr>
                    <th className="p-4 text-[#00582C]">A/c No. (Nostro)</th>
                    <td className="p-4 text-[#35443a]">9140000900515</td>
                    <td className="p-4 text-[#35443a]">1125278315</td>
                    <td className="p-4 text-[#35443a]">56101046633019</td>
                  </tr>

                  <tr>
                    <th className="p-4 text-[#00582C]">Branch Code</th>
                    <td className="p-4 text-[#35443a]">1019</td>
                    <td className="p-4 text-[#35443a]"></td>
                    <td className="p-4 text-[#35443a]"></td>
                  </tr>

                  <tr>
                    <th className="p-4 text-[#00582C]">Swift Code</th>
                    <td className="p-4 text-[#35443a]">SBICZWHX</td>
                    <td className="p-4 text-[#35443a]"></td>
                    <td className="p-4 text-[#35443a]"></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>


          <section aria-labelledby="portal-heading" className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-10">
            <h2 id="portal-heading" className="font-serif text-3xl font-semibold text-[#00582C]">Ready to begin?</h2>
            <ol className="mt-6 list-decimal space-y-4 pl-6 leading-8 text-[#35443a]">
              <li>Open the application portal and enter Guardian 1’s email address.</li>
              <li>Use the private link sent to that address. It expires after two hours and can submit one child’s application.</li>
              <li>Complete your application, upload your documents, review the declarations and submit. Keep the application reference shown on completion.</li>
            </ol>
            <p className="mt-6 leading-8 text-[#35443a]">
              Complete the form in one sitting. Have your documents ready before requesting your link;
              your answers are not saved between visits. For another child, request another link.
              Upload documents only through the application portal.
            </p>
            <p className="mt-4 leading-8 text-[#35443a]">
              Accepted files: JPG, PNG, WEBP, HEIC and PDF. Maximum 10 MB per file and 40 MB in total.
            </p>
            <p className="mt-4 leading-8 text-[#35443a]">
              Please read our <a href="/privacy-policy" className="font-bold text-[#00582C] underline underline-offset-4">Privacy Policy</a> and <a href="/terms-of-use" className="font-bold text-[#00582C] underline underline-offset-4">Terms of Use</a> before providing personal information.
              For help, contact <a href="mailto:registrar@ruzawi.com" className="font-bold text-[#00582C] underline underline-offset-4">registrar@ruzawi.com</a>.
            </p>
            <div className="mt-8"><ApplicationPortalLink /></div>
          </section>
        </section>
        <Footer />
      </main>
    </div>
  );
}
