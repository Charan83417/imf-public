import Link from 'next/link';
import { ArrowRightIcon } from './icons';

type CtaBandProps = {
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaBand({
  title,
  description,
  primaryLabel = 'Start a private enquiry',
  primaryHref = '/enquiry',
  secondaryLabel,
  secondaryHref,
}: CtaBandProps) {
  return (
    <div className="cta-band">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      <div className="cta-band-actions">
        <Link href={primaryHref} className="btn btn-primary">
          {primaryLabel}
          <ArrowRightIcon />
        </Link>
        {secondaryLabel && secondaryHref && (
          <Link href={secondaryHref} className="btn btn-ghost">
            {secondaryLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
