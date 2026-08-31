import Link from 'next/link';
import { ArrowRight, BookOpen, MapPinned, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-20 sm:py-28">
      <div className="max-w-3xl">
        <p className="mb-5 text-sm font-medium tracking-wide text-fd-muted-foreground">YONDA DOCUMENTATION</p>
        <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">Make every journey more connected to place.</h1>
        <p className="mt-7 max-w-2xl text-balance text-lg leading-8 text-fd-muted-foreground">Yonda is a place-aware audio platform for meaningful local journeys. It brings together verified stories, practical wayfinding and careful cultural governance—without asking travellers to keep looking at a screen.</p>
        <div className="mt-9 flex flex-wrap gap-3"><Link href="/docs" className="inline-flex items-center gap-2 rounded-md bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground">Explore the documentation <ArrowRight className="size-4" /></Link><Link href="/docs/overview/vision" className="inline-flex items-center gap-2 rounded-md border border-fd-border px-4 py-2.5 text-sm font-medium">Read the vision</Link></div>
      </div>
      <section className="mt-20 grid gap-4 sm:grid-cols-3">
        <Link href="/docs/how-it-works" className="rounded-lg border border-fd-border p-5 transition-colors hover:bg-fd-accent"><MapPinned className="mb-4 size-5" /><h2 className="font-medium">How it works</h2><p className="mt-2 text-sm leading-6 text-fd-muted-foreground">Spatial context, narrative layers and audio designed for the road.</p></Link>
        <Link href="/docs/for-curators" className="rounded-lg border border-fd-border p-5 transition-colors hover:bg-fd-accent"><ShieldCheck className="mb-4 size-5" /><h2 className="font-medium">For curators</h2><p className="mt-2 text-sm leading-6 text-fd-muted-foreground">Governed publishing, provenance and responsible contribution.</p></Link>
        <Link href="/docs/developers" className="rounded-lg border border-fd-border p-5 transition-colors hover:bg-fd-accent"><BookOpen className="mb-4 size-5" /><h2 className="font-medium">For developers</h2><p className="mt-2 text-sm leading-6 text-fd-muted-foreground">Architecture principles, APIs and the platform reference.</p></Link>
      </section>
    </main>
  );
}
