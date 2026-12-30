import Link from 'next/link';
import { ArrowRightIcon } from '@/components/icons';

export default function NotFound() {
  return (
    <main id="main-content">
      <div className="container">
        <div className="not-found">
          <div>
            <div className="not-found-code">404</div>
            <h1>That page is not part of this journey.</h1>
            <p>
              The page you are looking for may have moved. You can return to the homepage
              or start a private enquiry.
            </p>
            <div
              style={{
                display: 'flex',
                gap: 12,
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Link href="/" className="btn btn-primary">
                Return home
                <ArrowRightIcon />
              </Link>
              <Link href="/enquiry" className="btn btn-ghost">
                Start an enquiry
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
