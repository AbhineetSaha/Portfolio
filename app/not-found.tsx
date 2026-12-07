import Link from "next/link";
import { Container } from "./section";

export default function NotFound() {
  return (
    <main id="main" className="flex-1">
      <Container className="pt-20 sm:pt-28">
        <p className="font-mono text-sm text-muted">404</p>
        <h1 className="mt-3 text-(length:--step-3) font-medium tracking-[-0.025em]">
          There&rsquo;s no page at this address.
        </h1>
        <p className="mt-4 max-w-[50ch] leading-relaxed text-ink/80">
          It may have moved when the site was reorganised. Everything I&rsquo;ve built is
          listed on the work page.
        </p>
        <p className="mt-8 flex gap-6 text-sm">
          <Link href="/work" className="link">See all work</Link>
          <Link href="/" className="link text-muted">Go to the homepage</Link>
        </p>
      </Container>
    </main>
  );
}
