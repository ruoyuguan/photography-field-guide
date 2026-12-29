/** Rules shared by the resource directory and gallery evidence. */
export interface LinkCheck {
  status: 'unreviewed' | 'needs-review' | 'verified' | 'unavailable';
  availability: 'accessible' | 'blocked' | 'unchecked' | 'broken';
  identity: 'confirmed' | 'unchecked' | 'mismatch';
  lastChecked?: string;
  lastVerified?: string;
  resolvedUrl?: string;
  evidence?: string;
}

export function linkCheckIssues(
  check: LinkCheck,
  published: boolean
): string[] {
  const issues: string[] = [];
  const {
    status,
    availability,
    identity,
    lastChecked,
    lastVerified,
    resolvedUrl,
    evidence,
  } = check;
  if (status !== 'unreviewed' && (!lastChecked || !evidence))
    issues.push('Reviewed links need a check date and evidence.');
  if (status === 'verified') {
    if (availability !== 'accessible' || identity !== 'confirmed')
      issues.push(
        'Verified links require readable content with confirmed identity.'
      );
    if (!lastVerified || lastVerified !== lastChecked || !resolvedUrl)
      issues.push(
        'Verify the current target and record the resolved URL on the check date.'
      );
  } else {
    if (published) issues.push('Public resource links must be verified.');
    // Keep a failed recheck distinct from a successful historical review.
    if (
      lastVerified &&
      (status === 'unreviewed' ||
        !lastChecked ||
        lastVerified > lastChecked ||
        !resolvedUrl)
    )
      issues.push(
        'Historical verification needs a matching review history, URL and later or equal check date.'
      );
  }
  return issues;
}

export interface GalleryClaims {
  exposureCaption: 'yes' | 'no' | 'unknown';
  hasExif: 'yes' | 'no' | 'unknown';
  hasOriginalFiles: 'yes' | 'no' | 'unknown';
  verification: Pick<LinkCheck, 'status'> & {
    scopeEvidence?: string;
    exifEvidence?: string;
    originalFileEvidence?: string;
  };
}
export function galleryClaimIssues(entry: GalleryClaims): string[] {
  const issues: string[] = [];
  const v = entry.verification;
  if (!v.scopeEvidence || v.status !== 'verified')
    issues.push('Published galleries need verified scope evidence.');
  if (entry.hasExif !== 'unknown' && !v.exifEvidence)
    issues.push(
      'A caption does not establish embedded EXIF. Record file evidence or choose unknown.'
    );
  if (entry.hasOriginalFiles !== 'unknown' && !v.originalFileEvidence)
    issues.push('Original-file availability requires independent evidence.');
  return issues;
}
