/**
 * Announcements shown in /hq. Intentionally EMPTY until the team supplies real ones.
 * Example: { id: '2026-01-01-launch', date: '2026-01-01', title: 'New site live', body: '…', tag: 'News', href: 'https://…' }
 */
export type Announcement = { id: string; date: string; title: string; body: string; tag?: string; href?: string }

export const ANNOUNCEMENTS: Announcement[] = []
