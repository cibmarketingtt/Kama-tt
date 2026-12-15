import { ButtonLink, PageHero } from "@/components/ui";

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="Wrong turn." lead="That page isn't here — but the full KAMA range is.">
      <div className="mt-9 flex flex-wrap gap-3">
        <ButtonLink href="/models" variant="light">See the models</ButtonLink>
        <ButtonLink href="/" variant="outline-light">Home</ButtonLink>
      </div>
    </PageHero>
  );
}
