import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy notice" };

// NOTE: placeholder wording — have Southern Sales review before launch.
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy notice" />
      <section className="py-16">
        <div className="container-x max-w-3xl space-y-6 text-lg leading-relaxed text-muted [&_h2]:font-headline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:text-navy-950">
          <p>
            This website is operated by {site.distributor}, the authorised distributor of KAMA commercial vehicles in Trinidad &
            Tobago.
          </p>
          <h2>What we collect</h2>
          <p>
            When you book a test drive, request a quote or book a service, we collect the details you enter — your name, phone,
            email, company, preferred showroom, the model you are interested in and any comments.
          </p>
          <h2>How we use it</h2>
          <p>
            We use your details only to respond to your request and to follow up about it. Your request is passed to our
            dealership management system (CDK) and to the showroom you select. We do not sell your information.
          </p>
          <h2>Your choices</h2>
          <p>
            You can ask us to update or delete your information at any time by calling any of our showrooms.
          </p>
        </div>
      </section>
    </>
  );
}
