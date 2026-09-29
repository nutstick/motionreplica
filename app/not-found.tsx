import Link from 'next/link';
import { SiteHeader } from './_components/site-header';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="no-results">
          <h1>Blueprint not found.</h1>
          <p>Browse the library to find another motion reference.</p>
          <Link href="/#library">Back to the library</Link>
        </section>
      </main>
    </>
  );
}
