import { GetStaticProps } from "next";
import { ContactType } from "@/utils/PropTypes";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import Form from "../../components/forms/Form";
import type { ReactNode } from "react";
import { Clock, ExternalLink, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

import { RECAPTCHA_SITE_KEY as SITEKEY } from "@/utils/recaptcha";

const MAP_FALLBACK = "https://maps.google.com?q=-1.27707,36.82164";

/** Strapi stores numbers like "797982789"; show "0797 982 789", dial "+254797982789". */
function phone(raw: string) {
  const digits = raw.replace(/\D/g, "").replace(/^(254|0)/, "");
  return {
    display: digits.length === 9 ? `0${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}` : raw,
    href: `tel:+254${digits}`,
  };
}

const Contact = ({ contactInfo }: { contactInfo: ContactType }) => {
  const phones = [contactInfo.contact1, contactInfo.contact2].filter(Boolean).map(phone);
  const mapHref = contactInfo.mapUrl || MAP_FALLBACK;
  const hours = [
    { day: "Weekdays", time: contactInfo.operatingHours?.weekdays },
    { day: "Saturday", time: contactInfo.operatingHours?.saturdays },
    { day: "Sunday", time: contactInfo.operatingHours?.sundays },
  ].filter((row) => row.time);

  return (
    <main className="container flex flex-col gap-10 py-10 lg:py-14">
      <header className="flex max-w-2xl flex-col gap-2 border-b border-gray-200 pb-8">
        <p className="eyebrow">Nairobi showroom &amp; site visits</p>
        <h1 className="page-title">Contact Us</h1>
        <p className="section-lead">
          Our friendly team would love to hear from you. Visit our showroom at{" "}
          {contactInfo.location} or send us a message to schedule a consultation.
        </p>
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        <aside className="flex flex-col gap-6 lg:col-span-5">
          <section className="card flex flex-col gap-5 p-6">
            <h2 className="text-lg font-semibold text-gray-900">Direct contact</h2>
            <ul className="flex flex-col gap-4">
              <ContactRow icon={MapPin}>
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-gray-900 hover:text-brand-700"
                >
                  {contactInfo.location}
                </a>
                <span className="text-sm text-gray-600">
                  Nairobi showroom · touch and feel our samples
                </span>
              </ContactRow>
              {phones.length > 0 && (
                <ContactRow icon={Phone}>
                  {phones.map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      className="text-sm font-medium tabular-nums text-gray-900 hover:text-brand-700"
                    >
                      {p.display}
                    </a>
                  ))}
                </ContactRow>
              )}
              <ContactRow icon={Mail}>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="break-all text-sm font-medium text-gray-900 hover:text-brand-700"
                >
                  {contactInfo.email}
                </a>
              </ContactRow>
            </ul>
          </section>

          {hours.length > 0 && (
            <section className="card flex flex-col gap-4 p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                <Clock className="h-5 w-5 text-brand-700" aria-hidden />
                Hours of operation
              </h2>
              <dl className="flex flex-col gap-3 border-t border-gray-200 pt-4 text-sm">
                {hours.map(({ day, time }) => (
                  <div key={day} className="flex items-center justify-between gap-4">
                    <dt className="text-gray-600">{day}</dt>
                    <dd
                      className={
                        /closed/i.test(time) ? "text-gray-500" : "font-medium tabular-nums text-gray-900"
                      }
                    >
                      {time}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 bg-gray-50 p-5">
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-semibold text-gray-900">Visit our showroom</h2>
              <p className="text-sm text-gray-600">
                Walk-ins welcome, or book a site visit with samples.
              </p>
            </div>
            <a
              href={mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              View map
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          </section>
        </aside>

        <div className="lg:col-span-7">
          <GoogleReCaptchaProvider reCaptchaKey={SITEKEY}>
            <Form title="Send Message" />
          </GoogleReCaptchaProvider>
        </div>
      </div>
    </main>
  );
};

function ContactRow({ icon: RowIcon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-gray-50 text-brand-700">
        <RowIcon className="h-[18px] w-[18px]" aria-hidden />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">{children}</div>
    </li>
  );
}

export const getStaticProps: GetStaticProps<{
  contactInfo: ContactType;
}> = async () => {
  const apiUrl = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");
  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not set");
  }

  try {
    const res = await fetch(`${apiUrl}/api/contact?populate=*`);
    if (!res.ok) {
      throw new Error(`Strapi responded with HTTP ${res.status}`);
    }

    const data = await res.json();
    // Strapi 5 returns flat entries; Strapi 4 nested them under `attributes`.
    const contactInfo = data?.data?.attributes ?? data?.data;
    if (!contactInfo) {
      throw new Error("Contact info is missing from the response");
    }

    return {
      props: { contactInfo },
      revalidate: 600,
    };
  } catch (error) {
    console.error("[contact] failed to load contact info", error);
    return { notFound: true, revalidate: 60 };
  }
};

export default Contact;
