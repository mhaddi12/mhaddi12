import type { Metadata } from 'next';
import Link from 'next/link';
import { Frame } from '@/components/redesign/PortfolioUI';
export const metadata: Metadata = {title:'Page not found',robots:{index:false,follow:false}};
export default function NotFound() { return <Frame><main id="main" tabIndex={-1} className="container section page-section empty-page"><span className="section-note">404</span><h1>A small detour.</h1><p>That page isn’t here. Let’s get you back to the work.</p><Link className="button primary" href="/">Back to portfolio</Link><Link className="text-link" href="/projects">Explore projects</Link></main></Frame>; }
