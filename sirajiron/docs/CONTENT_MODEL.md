## Content Model Overview

### Core Entities

- **Page**: high-level container (landing, service, sister concern). Versioned per language in `PageVersion`. Sections stored as JSON for the page builder.
- **Service / SisterConcern**: structured collections with translations, media galleries, downloadable documents.
- **Media**: canonical entries for images/video/audio. Tags, galleries, and modules reference media IDs.
- **Gallery**: curated collections of media (homepage gallery, service detail, etc.).
- **Language & Translations**: `TranslationKey` + `TranslationValue` for string-based translations; `PageVersion` + `ServiceTranslation` + `SisterConcernTranslation` for rich content.
- **FormSubmission**: persisted Contact + Quote submissions with audit trail, status, and assignment.
- **Settings**: JSON blobs for site-wide configuration (contact info, social profiles, brand assets).

### Page Builder JSON Shape (v1)

```json
{
  "hero": {
    "headline": "string",
    "subheadline": "string",
    "ctaPrimary": { "label": "string", "href": "string" },
    "ctaSecondary": { "label": "string", "href": "string" },
    "mediaId": "media-id"
  },
  "about": {
    "title": "string",
    "body": "string",
    "stats": [{ "label": "string", "value": "string" }]
  },
  "excellence": {
    "title": "string",
    "items": [{ "title": "string", "description": "string", "icon": "shield-check" }]
  }
  // future sections: services, sisterConcerns, gallery overrides, CTA blocks
}
```

The admin page builder should map section components to this schema and support drag-and-drop ordering.

### Permissions & Roles

- `manage_pages`, `manage_media`, `manage_settings`, `manage_translations`, `manage_forms`, etc.
- Roles: Admin (all), Editor (content & media), Contributor (draft-only).

### Versioning & Scheduling

- `PageVersion` stores `versionNumber`, `isPublished`, `scheduledAt`, `publishedAt`, `createdById`.
- `ScheduledPublish` acts as queue for release/unpublish tasks; integrate with cron/queue worker.

### Forms Workflow

- `FormSubmission` statuses: `NEW`, `IN_REVIEW`, `COMPLETED`, `ARCHIVED`
- `FormAssignment` and `FormNote` allow collaboration inside admin.
- Extend API routes with authentication to surface inside admin UI.

### Future Enhancements

- Content diffing and history restore.
- Section library (hero, timeline, stats, CTA, testimonials) with schema validation via Zod.
- Media transformations (WebP, breakpoints) stored in `Media.metadata`.
- Translation memory state machine: `DRAFT` → `REVIEW` → `APPROVED` with lock/unlock.
