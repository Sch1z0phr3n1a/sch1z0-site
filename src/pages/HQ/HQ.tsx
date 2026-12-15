import { forwardRef, type AnchorHTMLAttributes } from 'react'
import { Link as RouterLink, useSearchParams } from 'react-router-dom'
import { BookOpen, Flag, LayoutGrid, Megaphone, Puzzle, Radio, Users, Mail, ArrowUpRight } from 'lucide-react'
import { Drawer as DrawerFigure, Lockers, Terminal, Vault } from '@lucasmarkes/hairline/react'
import '@astryxdesign/core/astryx.css'
import { Theme } from '@astryxdesign/core/theme'
import { LinkProvider, Link } from '@astryxdesign/core/Link'
import { SideNav, SideNavItem, SideNavSection } from '@astryxdesign/core/SideNav'
import { TabList, Tab } from '@astryxdesign/core/TabList'
import { Stack, HStack } from '@astryxdesign/core/Stack'
import { Grid } from '@astryxdesign/core/Grid'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Button } from '@astryxdesign/core/Button'
import { List, ListItem } from '@astryxdesign/core/List'
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { Divider } from '@astryxdesign/core/Divider'
import { sch1z0Theme } from '../../themes/sch1z0/sch1z0Theme'
import { CONTACT, MAILTO, SITE, SOCIALS } from '../../data/site'
import { CTF_CATEGORIES, TRACKS } from '../../data/challenges'
import { ANNOUNCEMENTS } from '../../data/announcements'
import { RESOURCES, HQ_ROADMAP } from '../../data/resources'
import { MEMBER_CATEGORIES, hasVerifiedMembers, visibleMembers } from '../../data/members'
import { DiscordIcon, InstagramIcon } from '../../components/ui/Icons'
import { useMediaQuery } from '../../hooks/useMediaQuery'

const SECTIONS = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'ctf', label: 'CTF challenges', icon: Flag },
  { id: 'cryptic', label: 'Cryptic hunts', icon: Puzzle },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'community', label: 'Community', icon: Radio },
  { id: 'resources', label: 'Resources', icon: BookOpen },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
] as const
type SectionId = (typeof SECTIONS)[number]['id']

/** Astryx links route through react-router for internal paths. */
const AppLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(function AppLink({ href = '', ...rest }, ref) {
  if (/^(https?:|mailto:|#)/.test(href)) return <a ref={ref} href={href} {...rest} />
  return <RouterLink ref={ref} to={href} {...rest} />
})

const icon = (I: typeof Flag) => <I className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />

function Announcements({ limit }: { limit?: number }) {
  if (!ANNOUNCEMENTS.length) {
    return (
      <EmptyState
        title="No announcements yet"
        description="News from the team will appear here once it is published."
        icon={<DrawerFigure className="w-48" label="A cabinet of three drawers with nothing inside" />}
        actions={<Button label="Follow on Instagram" href={SOCIALS.instagram.href} target="_blank" variant="secondary" />}
      />
    )
  }
  return (
    <List hasDividers>
      {ANNOUNCEMENTS.slice(0, limit).map((a) => (
        <ListItem
          key={a.id}
          label={a.title}
          description={<Text type="supporting">{a.date}: {a.body}</Text>}
          href={a.href}
          target={a.href ? '_blank' : undefined}
        />
      ))}
    </List>
  )
}

function QuickLinks({ go }: { go?: (s: SectionId) => void }) {
  return (
    <List hasDividers edge="flush">
      <ListItem label="Discord" description={SOCIALS.discord.handle} startContent={<DiscordIcon size={18} />} endContent={icon(ArrowUpRight)} href={SOCIALS.discord.href} target="_blank" />
      <ListItem label="Instagram" description={SOCIALS.instagram.handle} startContent={<InstagramIcon size={18} />} endContent={icon(ArrowUpRight)} href={SOCIALS.instagram.href} target="_blank" />
      <ListItem label={CONTACT.label} description={CONTACT.email} startContent={icon(Mail)} href={MAILTO} />
      {go && <ListItem label="Resources" description="Practice platforms and tools" startContent={icon(BookOpen)} onClick={() => go('resources')} />}
    </List>
  )
}

function Overview({ go }: { go: (s: SectionId) => void }) {
  return (
    <Stack gap={10}>
      <Grid columns={{ minWidth: 300, max: 2 }} gap={8}>
        {(['ctf', 'cryptic'] as const).map((id) => {
          const t = TRACKS[id]
          const Figure = id === 'ctf' ? Terminal : Vault
          return (
            <Stack key={id} gap={3}>
              <Figure className="w-full max-w-sm" label={id === 'ctf' ? 'A terminal window that scrolls back through its history' : 'A vault door whose dial turns toward the pointer'} />
              <Text type="code" color="accent">{t.code}</Text>
              <Heading level={2}>{t.name}</Heading>
              <Text color="secondary">{t.headline}</Text>
              <HStack gap={2} wrap="wrap">
                <Button label="Open track" variant="primary" href={t.route} />
                <Button label="Daily levels on Discord" variant="ghost" href={t.cta.href} target="_blank" />
              </HStack>
            </Stack>
          )
        })}
      </Grid>
      <Divider />
      <Grid columns={{ minWidth: 300, max: 2 }} gap={8}>
        <Stack gap={3}>
          <Heading level={2}>Quick access</Heading>
          <QuickLinks go={go} />
        </Stack>
        <Stack gap={3}>
          <Heading level={2}>Roadmap</Heading>
          <Text color="secondary">Planned, not live.</Text>
          <List hasDividers edge="flush">
            {HQ_ROADMAP.map((r) => (
              <ListItem key={r.title} label={r.title} description={<Text type="supporting">{r.body}</Text>} />
            ))}
          </List>
        </Stack>
      </Grid>
      <Divider />
      <Stack gap={3}>
        <Heading level={2}>Announcements</Heading>
        <Announcements limit={3} />
      </Stack>
    </Stack>
  )
}

function TrackSection({ id }: { id: 'ctf' | 'cryptic' }) {
  const t = TRACKS[id]
  const Figure = id === 'ctf' ? Terminal : Vault
  return (
    <Stack gap={10}>
      <Grid columns={{ minWidth: 320, max: 2 }} gap={8} align="center">
        <Stack gap={4}>
          <Text type="code" color="accent">{t.code}</Text>
          <Heading level={2} type="display-3">{t.name}</Heading>
          <Text type="large" color="secondary">{t.summary}</Text>
          <HStack gap={2} wrap="wrap">
            <Button label={t.cta.label} variant="primary" icon={<DiscordIcon size={16} />} href={t.cta.href} target="_blank" />
            <Button label="Track page" variant="secondary" href={t.route} />
            {id === 'cryptic' && <Button label="Play the demo hunt" variant="ghost" href="/challenges/cryptic#demo" />}
          </HStack>
        </Stack>
        <Figure className="w-full" label={id === 'ctf' ? 'A terminal window that scrolls back through its history' : 'A vault door whose dial turns toward the pointer'} />
      </Grid>
      <Stack gap={3}>
        <Heading level={3}>{id === 'ctf' ? 'Categories' : 'What the hunt trains'}</Heading>
        <List hasDividers edge="flush">
          {id === 'ctf'
            ? CTF_CATEGORIES.map((c) => (
                <ListItem key={c.id} label={c.label} description={<Text type="supporting">{c.blurb}</Text>} endContent={<Text type="code" color="secondary">{c.code}</Text>} />
              ))
            : t.pillars.map((p) => <ListItem key={p.title} label={p.title} description={<Text type="supporting">{p.body}</Text>} />)}
        </List>
        {id === 'ctf' && <Text type="supporting" color="secondary">Categories are illustrative and configurable.</Text>}
      </Stack>
    </Stack>
  )
}

function MembersSection() {
  const members = visibleMembers()
  const verified = hasVerifiedMembers()
  return (
    <Grid columns={{ minWidth: 320, max: 2 }} gap={8}>
      <Stack gap={4}>
        <Heading level={2}>The minds behind Sch1z0</Heading>
        <Text color="secondary">{verified ? 'Browse the full members directory.' : 'Verified profiles haven’t been published yet. The directory shows labelled placeholder slots.'}</Text>
        <HStack gap={2}>
          <Button label="Open directory" variant="primary" href="/members" />
        </HStack>
        <MetadataList title={<Heading level={3}>Structure</Heading>}>
          <MetadataListItem label="Community members">
            <Text hasTabularNumbers>{SITE.memberCount}</Text>
          </MetadataListItem>
          {MEMBER_CATEGORIES.filter((c) => c.id !== 'all').map((c) => {
            const n = members.filter((m) => m.categories.includes(c.id as never) && !m.placeholder).length
            return (
              <MetadataListItem key={c.id} label={c.label}>
                <Text hasTabularNumbers color={n ? 'primary' : 'secondary'}>{n ? String(n) : 'None published'}</Text>
              </MetadataListItem>
            )
          })}
        </MetadataList>
        <Text type="supporting" color="secondary">Team counts include published profiles only.</Text>
      </Stack>
      <Lockers className="w-full" label="A bank of twelve lockers, one ajar" />
    </Grid>
  )
}

function CommunitySection() {
  return (
    <Stack gap={4}>
      <Heading level={2}>Community</Heading>
      <Text color="secondary">Daily levels, discussions and collaborative solving happen on Discord. Updates are shared on Instagram.</Text>
      <QuickLinks />
      <Link href="/community" hasUnderline>Visit the community page</Link>
    </Stack>
  )
}

function ResourcesSection() {
  return (
    <Stack gap={4}>
      <Heading level={2}>Resources</Heading>
      <Text color="secondary">Free, external practice platforms and tools. Not affiliated with Sch1z0.</Text>
      <List hasDividers edge="flush">
        {RESOURCES.map((r) => (
          <ListItem
            key={r.name}
            label={r.name}
            description={<Text type="supporting">{r.note}</Text>}
            startContent={<Text type="supporting" color="secondary">{r.kind}</Text>}
            endContent={icon(ArrowUpRight)}
            href={r.href}
            target="_blank"
          />
        ))}
      </List>
    </Stack>
  )
}

export default function HQ() {
  const [params, setParams] = useSearchParams()
  const wide = useMediaQuery('(min-width: 1024px)')
  const raw = params.get('section') as SectionId | null
  const section: SectionId = SECTIONS.some((s) => s.id === raw) ? raw! : 'overview'
  const go = (s: SectionId) => setParams(s === 'overview' ? {} : { section: s }, { preventScrollReset: true })

  return (
    <>
      <title>HQ | Sch1z0</title>
      <meta name="description" content="Sch1z0 HQ: the digital headquarters. Quick access to daily CTF levels, cryptic hunts, members, community and resources." />
      <Theme theme={sch1z0Theme} mode="dark">
        <LinkProvider component={AppLink}>
          <section className="relative min-h-dvh bg-ink pb-24 pt-[calc(var(--nav-h)+2.5rem)]">
            <div className="container-x">
              <Stack gap={2} className="mb-10">
                <Heading level={1} type="display-2">Sch1z0 HQ</Heading>
                <Text color="secondary">Public access, no login required. Member accounts and progress are planned for later.</Text>
              </Stack>

              {wide ? (
                <div className="grid grid-cols-[248px_minmax(0,1fr)] gap-12">
                  <div className="sticky top-[calc(var(--nav-h)+1.5rem)] self-start">
                    <SideNav>
                      <SideNavSection title="HQ sections" isHeaderHidden>
                        {SECTIONS.map(({ id, label, icon: I }) => (
                          <SideNavItem key={id} label={label} icon={icon(I)} isSelected={section === id} onClick={() => go(id)} />
                        ))}
                      </SideNavSection>
                    </SideNav>
                  </div>
                  <div role="region" aria-label={SECTIONS.find((s) => s.id === section)!.label} className="min-w-0">
                    <Body section={section} go={go} />
                  </div>
                </div>
              ) : (
                <Stack gap={8}>
                  <TabList value={section} onChange={(v) => go(v as SectionId)} hasDivider>
                    {SECTIONS.map(({ id, label }) => (
                      <Tab key={id} value={id} label={label} />
                    ))}
                  </TabList>
                  <Body section={section} go={go} />
                </Stack>
              )}
            </div>
          </section>
        </LinkProvider>
      </Theme>
    </>
  )
}

function Body({ section, go }: { section: SectionId; go: (s: SectionId) => void }) {
  return (
    <>
      {section === 'overview' && <Overview go={go} />}
      {section === 'ctf' && <TrackSection id="ctf" />}
      {section === 'cryptic' && <TrackSection id="cryptic" />}
      {section === 'members' && <MembersSection />}
      {section === 'community' && <CommunitySection />}
      {section === 'resources' && <ResourcesSection />}
      {section === 'announcements' && (
        <Stack gap={3}>
          <Heading level={2}>Announcements</Heading>
          <Announcements />
        </Stack>
      )}
    </>
  )
}

