import Link from "next/link";
import { FadeInSection } from "@/components/animation";

export default function NotFound() {
  return (
    <main id="main" className="wrap flex min-h-[80svh] flex-col items-start justify-center py-24">
      <FadeInSection variant="scale">
        <h1 className="h2">Page not found</h1>
        <p className="lead mt-4">The address may be wrong or the page has moved.</p>
        <Link href="/" className="btn btn-primary mt-8">
          Go to the home page
        </Link>
      </FadeInSection>
    </main>
  );
}
