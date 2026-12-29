import assert from 'node:assert/strict';
import test from 'node:test';
import {
  linkCheckIssues,
  galleryClaimIssues,
  type LinkCheck,
  type GalleryClaims,
} from '../../src/utils/source-verification.ts';

const known: LinkCheck = {
  status: 'verified',
  availability: 'accessible',
  identity: 'confirmed',
  lastChecked: '2026-10-28',
  lastVerified: '2026-10-28',
  evidence: 'Read the sample captions under the named product.',
  resolvedUrl: 'https://example.org/lens/',
};
test('a failed recheck keeps the old date in the review queue, never as a published verification', () => {
  const blocked: LinkCheck = {
    ...known,
    status: 'needs-review',
    availability: 'blocked',
    identity: 'unchecked',
    lastChecked: '2026-12-26',
    evidence: 'HTTP 403',
  };
  assert.deepEqual(linkCheckIssues(blocked, false), []);
  assert.ok(linkCheckIssues(blocked, true).length);
  assert.ok(
    linkCheckIssues({ ...blocked, lastChecked: '2026-10-01' }, false).length
  );
  assert.ok(
    linkCheckIssues({ ...blocked, resolvedUrl: undefined }, false).length
  );
  assert.ok(
    linkCheckIssues({ ...blocked, status: 'unreviewed' }, false).length
  );
});

test('a fresh date or successful response alone never qualifies a link', () => {
  assert.deepEqual(linkCheckIssues(known, true), []);
  for (const patch of [
    { availability: 'blocked' },
    { identity: 'mismatch' },
    { lastChecked: '2026-12-26' },
    { lastVerified: undefined },
    { resolvedUrl: undefined },
    { evidence: undefined },
  ] as const)
    assert.ok(linkCheckIssues({ ...known, ...patch }, true).length);
});

test('sample captions, embedded metadata, and original files have separate evidence', () => {
  const sample: GalleryClaims = {
    exposureCaption: 'yes',
    hasExif: 'unknown',
    hasOriginalFiles: 'unknown',
    verification: {
      status: 'verified',
      scopeEvidence: 'Model and settings in caption',
    },
  };
  assert.deepEqual(galleryClaimIssues(sample), []);
  for (const choice of ['yes', 'no'] as const) {
    assert.ok(galleryClaimIssues({ ...sample, hasExif: choice }).length);
    assert.ok(
      galleryClaimIssues({ ...sample, hasOriginalFiles: choice }).length
    );
  }
  assert.ok(
    galleryClaimIssues({ ...sample, verification: { status: 'verified' } })
      .length
  );
  assert.deepEqual(
    galleryClaimIssues({
      ...sample,
      hasExif: 'yes',
      verification: {
        ...sample.verification,
        exifEvidence: 'Inspected metadata for the identified file.',
      },
    }),
    []
  );
});
