/**
 * GET /api/discord-avatar?id=<discord user id>
 * Looks up a member's current Discord avatar and redirects to it on Discord's CDN.
 * Needs DISCORD_BOT_TOKEN set in the Vercel project's environment variables.
 * Responds 404 when there is no token, no custom avatar or no such user,
 * so the site falls back to initials.
 */
export async function GET(request) {
  const id = new URL(request.url).searchParams.get('id') ?? ''
  if (!/^\d{17,20}$/.test(id)) return new Response('Bad id', { status: 400 })

  const token = process.env.DISCORD_BOT_TOKEN
  if (!token) return new Response('Not configured', { status: 404 })

  const res = await fetch(`https://discord.com/api/v10/users/${id}`, {
    headers: { Authorization: `Bot ${token}` },
  })
  if (!res.ok) {
    return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'public, s-maxage=300' } })
  }
  const user = await res.json()
  if (!user.avatar) {
    return new Response('No avatar', { status: 404, headers: { 'Cache-Control': 'public, s-maxage=3600' } })
  }
  // Static image only: animated avatars would loop, which the site avoids.
  const url = `https://cdn.discordapp.com/avatars/${id}/${user.avatar}.png?size=512`
  return new Response(null, {
    status: 302,
    headers: {
      Location: url,
      // Cache at Vercel's edge for a day, then refresh in the background.
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  })
}
