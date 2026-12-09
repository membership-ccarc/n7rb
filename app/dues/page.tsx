import { ButtonLink } from "@/components/ui";
import { pageMetadata } from "@/lib/metadata";
import { duesPaymentsVisible, LINKS, SITE } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Pay Dues or Donate",
  description: "Pay your 2027 Capital City Amateur Radio Club dues online or by check, or make a tax-deductible donation to support ham radio education in Helena, Montana.",
  path: "/dues",
});

// Re-check hourly so the online dues buttons turn off on DUES_PAYMENTS.hideOn without a redeploy.
// The donation button and the check instructions stay up all year.
export const revalidate = 3600;

export default function DuesPage() {
  const showOnlineDues = duesPaymentsVisible();

  return (
    <section className="bg-stonewarm-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-wide text-pine-700">{SITE.name}</p>
        <h1 className="mt-3 text-4xl font-black text-mountain-900 sm:text-5xl">Pay Dues or Donate</h1>

        <div className="mt-8 rounded-lg bg-white p-6 shadow-sm">
          {showOnlineDues ? (
            <>
              <h2 className="text-2xl font-black text-mountain-900">You can now pay your 2027 dues online.</h2>
              <p className="mt-2 leading-7 text-stonewarm-700">
                Renew your membership or support the club with a secure online payment. Annual dues are $25 for a single member or $31.25 for a family. Paying online adds the card processing fee, so the totals are $26.06 for a single member and $32.50 for a family.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-black text-mountain-900">Support the club</h2>
              <p className="mt-2 leading-7 text-stonewarm-700">
                Online dues payments are closed for now. You can still pay your dues by check, and online donations are always welcome.
              </p>
            </>
          )}
          <div className="mx-auto mt-5 flex max-w-xs flex-col gap-3">
            {showOnlineDues && (
              <>
                <ButtonLink href={LINKS.DUES_SINGLE_URL}>Single Member Dues</ButtonLink>
                <ButtonLink href={LINKS.DUES_FAMILY_URL}>Family Dues</ButtonLink>
              </>
            )}
            <ButtonLink href={LINKS.DONATION_URL} variant="outline">Make a Donation</ButtonLink>
          </div>
          <p className="mt-4 text-sm leading-6 text-stonewarm-700">
            {SITE.name} is a {SITE.nonprofitStatus}. Donations are tax-deductible to the extent allowed by law.
          </p>

          <div id="check" className="mt-6 scroll-mt-24 border-t border-stonewarm-100 pt-5">
            <h3 className="text-lg font-black text-mountain-900">Prefer to pay by check?</h3>
            <p className="mt-2 leading-7 text-stonewarm-700">You can still pay by check. There is no processing fee.</p>
            <ol className="mt-3 list-decimal space-y-2 pl-6 leading-7 text-stonewarm-700">
              <li>Make the check out to <strong className="text-mountain-900">CCARC</strong>: $25 for a single member or $31.25 for a family, or any amount for a donation.</li>
              <li>Write your name or call sign and &ldquo;2027 dues&rdquo; (or &ldquo;donation&rdquo;) on the memo line.</li>
              <li>
                Mail it to:
                <address className="mt-1 not-italic text-mountain-900">
                  Al Simons WA1TYB, CCARC Treasurer<br />
                  4321 Berkshire Rd.<br />
                  East Helena, MT 59635
                </address>
              </li>
            </ol>
          </div>
        </div>

        <p className="mt-6 leading-7 text-stonewarm-700">
          Not a member yet?{" "}
          <a className="font-bold text-pine-700 underline-offset-4 hover:underline" href={LINKS.MEMBERSHIP_FORM_URL}>Apply for membership</a>{" "}
          first. Dues for new members may be pro-rated for the first year.
        </p>
      </div>
    </section>
  );
}
