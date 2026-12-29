import { z } from 'astro/zod';

/** A real calendar day, not merely a date-shaped string. */
export const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD.')
  .refine(value => {
    const date = new Date(`${value}T00:00:00Z`);
    return (
      !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
    );
  }, 'Enter a real calendar date.');

const nonEmpty = z.string().trim().min(1);
const url = z.url().refine(value => /^https?:\/\//.test(value), {
  message: 'Only HTTP(S) source URLs are allowed.',
});

export const sourceReferenceSchema = z.object({
  url,
  title: nonEmpty,
  locator: nonEmpty.optional(),
  accessedOn: isoDateSchema,
  supports: nonEmpty,
});

export const reviewStatusSchema = z.enum(['draft', 'in-review', 'published']);
export const localizedTextSchema = z.object({
  en: nonEmpty,
  'zh-cn': nonEmpty,
});
export const localizedListSchema = z.object({
  en: z.array(nonEmpty),
  'zh-cn': z.array(nonEmpty),
});
export const entityIdSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const verificationSchema = z.object({
  availability: z
    .enum(['unchecked', 'accessible', 'blocked', 'broken'])
    .default('unchecked'),
  identity: z.enum(['unchecked', 'confirmed', 'mismatch']).default('unchecked'),
  scopeEvidence: nonEmpty.optional(),
  exifEvidence: nonEmpty.optional(),
  originalFileEvidence: nonEmpty.optional(),
  rights: z
    .object({
      use: z.enum(['link-only', 'licensed', 'unknown']),
      evidence: nonEmpty.optional(),
    })
    .optional(),
  status: z.enum(['unreviewed', 'verified', 'unavailable', 'needs-review']),
  lastChecked: isoDateSchema.optional(),
  lastVerified: isoDateSchema.optional(),
  resolvedUrl: url.optional(),
  evidence: nonEmpty.optional(),
});

export const articleMetadataSchema = z.object({
  translationKey: entityIdSchema,
  category: z.enum([
    'getting-started',
    'sensor-lens',
    'exposure',
    'image-quality',
    'composition',
    'field-practice',
    'workflow',
  ]),
  difficulty: z.enum(['beginner', 'intermediate', 'technical']),
  reviewStatus: reviewStatusSchema,
  prerequisites: z.array(entityIdSchema).default([]),
  relatedConcepts: z.array(entityIdSchema).default([]),
  relatedTools: z.array(entityIdSchema).default([]),
  sources: z.array(sourceReferenceSchema).default([]),
  lastReviewed: isoDateSchema.optional(),
});

const sourceFields = {
  sources: z.array(sourceReferenceSchema).default([]),
  reviewStatus: reviewStatusSchema,
};

export const glossarySchema = z.object({
  id: entityIdSchema,
  term: localizedTextSchema,
  aliases: localizedListSchema,
  shortDefinition: localizedTextSchema,
  misconceptions: localizedListSchema,
  example: localizedTextSchema,
  articleKey: entityIdSchema.optional(),
  dimensionIds: z.array(entityIdSchema).default([]),
  explanation: localizedListSchema.optional(),
  lastReviewed: isoDateSchema.optional(),
  exampleCameraIds: z.array(entityIdSchema).default([]),
  relatedTerms: z.array(entityIdSchema).default([]),
  ...sourceFields,
});

const focalLengthRangeSchema = z.object({
  min: z.number().positive(),
  max: z.number().positive(),
});
const apertureRangeSchema = z.object({
  wide: z.number().positive(),
  tele: z.number().positive(),
});

const cameraAreaSchema = z.object({
  formatId: entityIdSchema,
  widthMm: z.number().positive(),
  heightMm: z.number().positive(),
});

const cameraBaseSchema = z.object({
  id: entityIdSchema,
  brand: nonEmpty,
  model: nonEmpty,
  lensSystem: z.discriminatedUnion('type', [
    z.strictObject({
      type: z.literal('interchangeable'),
      mountId: entityIdSchema,
      mountName: localizedTextSchema,
    }),
    z.strictObject({
      type: z.literal('fixed'),
      focalLengthMm: focalLengthRangeSchema.refine(
        range => range.min <= range.max
      ),
      maximumAperture: apertureRangeSchema,
    }),
  ]),
  lessonNotes: localizedListSchema.optional(),
  classifications: z
    .array(
      z.object({
        dimensionId: entityIdSchema,
        conceptId: entityIdSchema.optional(),
        value: localizedTextSchema,
      })
    )
    .default([]),
  description: localizedTextSchema,
  manufacturerUrl: url,
  documentationUrl: url,
  articleKeys: z.array(entityIdSchema).default([]),
  ...sourceFields,
});

export const cameraSchema = z.union([
  cameraBaseSchema.extend({
    medium: z.literal('digital').default('digital'),
    sensor: cameraAreaSchema,
    specifications: z.object({
      effectiveMegapixels: z.number().positive().optional(),
      hasIBIS: z.boolean().optional(),
      fileFormats: z.array(nonEmpty),
      conversionOnlyFormats: z.array(nonEmpty).optional(),
    }),
    filmFrame: z.never().optional(),
  }),
  cameraBaseSchema.extend({
    medium: z.literal('film'),
    filmFrame: cameraAreaSchema.extend({ stock: localizedTextSchema }),
    sensor: z.never().optional(),
    specifications: z.never().optional(),
  }),
]);

export const lensSchema = z.object({
  id: entityIdSchema,
  brand: nonEmpty,
  model: nonEmpty,
  mountId: entityIdSchema,
  imageCircleFormatId: entityIdSchema,
  focalLengthMm: focalLengthRangeSchema,
  maximumAperture: apertureRangeSchema,
  minimumAperture: apertureRangeSchema.optional(),
  hasOIS: z.boolean().optional(),
  description: localizedTextSchema,
  manufacturerUrl: url,
  articleKeys: z.array(entityIdSchema).default([]),
  ...sourceFields,
});

export const resourceSchema = z.object({
  articleKey: entityIdSchema.optional(),
  id: entityIdSchema,
  title: localizedTextSchema,
  provider: nonEmpty,
  providerType: z.enum(['official', 'independent', 'community']),
  category: z.enum([
    'manual',
    'specification',
    'tutorial',
    'software',
    'community',
    'gallery',
  ]),
  url,
  languages: z.array(nonEmpty).min(1),
  audience: z.array(z.enum(['beginner', 'intermediate', 'technical'])),
  purpose: localizedTextSchema,
  editorialNote: localizedTextSchema,
  tags: z.array(nonEmpty).default([]),
  verification: verificationSchema,
  reviewStatus: reviewStatusSchema,
});

export const gallerySchema = z.object({
  id: entityIdSchema,
  resourceId: entityIdSchema,
  scope: z.discriminatedUnion('type', [
    z.object({ type: z.literal('general') }),
    z.object({ type: z.literal('camera'), cameraId: entityIdSchema }),
    z.object({ type: z.literal('lens'), lensId: entityIdSchema }),
    z.object({
      type: z.literal('combination'),
      cameraId: entityIdSchema,
      lensId: entityIdSchema,
    }),
  ]),
  subjectTags: z.array(nonEmpty).default([]),
  scopeNote: localizedTextSchema,
  exposureCaption: z.enum(['yes', 'no', 'unknown']),
  hasExif: z.enum(['yes', 'no', 'unknown']),
  hasOriginalFiles: z.enum(['yes', 'no', 'unknown']),
  imageRightsNote: localizedTextSchema,
  verification: verificationSchema,
  reviewStatus: reviewStatusSchema,
});

/** Dimensions are questions; terms and model attributes refer to them by stable ID. */
export const taxonomyDimensionSchema = z.object({
  id: entityIdSchema,
  order: z.number().int().positive(),
  title: localizedTextSchema,
  question: localizedTextSchema,
  summary: localizedTextSchema,
  boundary: localizedTextSchema,
  detailed: z.boolean().default(false),
  explanation: localizedListSchema,
  relatedDimensionIds: z.array(entityIdSchema).default([]),
  termIds: z.array(entityIdSchema).default([]),
  articleKeys: z.array(entityIdSchema).default([]),
  toolIds: z.array(entityIdSchema).default([]),
  lastReviewed: isoDateSchema,
  ...sourceFields,
});
