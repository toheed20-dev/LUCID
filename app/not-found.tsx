import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-6 py-24 text-center">
      <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase">404</p>
      <h1 className="font-display text-5xl text-balance">This path is unclear</h1>
      <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
        The page you asked for does not exist. Return to search and start again.
      </p>
      <Link href="/" className={buttonVariants()}>
        Back to search
      </Link>
    </Container>
  );
}
