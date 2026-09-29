import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Motion Blueprint home">
        <span className="mark" aria-hidden="true" />
        Motion Blueprint
      </Link>
      <nav className="site-nav" aria-label="Primary">
        <Link href="/#library">Library</Link>
        <Link href="/#mcp">
          Connect your agent <span aria-hidden="true">↗</span>
        </Link>
      </nav>
      <ThemeToggle />
    </header>
  );
}
