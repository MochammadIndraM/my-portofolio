import Link from 'next/link';
import { ArrowLeftIcon } from '@/components/ui/icons';

export default function NotFound() {
  return (
    <main id="main" className="case">
      <div
        className="case-wrap"
        style={{ minHeight: '60svh', display: 'grid', alignContent: 'center' }}
      >
        <p className="eyebrow">{'// 404'}</p>
        <h1 className="case-title">This page does not exist.</h1>
        <p className="case-lede">The link may be old, or the page has moved.</p>
        <p style={{ marginTop: 28 }}>
          <Link href="/" className="btn btn-dark">
            <ArrowLeftIcon width={16} height={16} />
            Back to home
          </Link>
        </p>
      </div>
    </main>
  );
}
