import type { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { rabbiId } = req.query

    if (!rabbiId) {
      return res.status(400).json({ error: 'Rabbi ID is required' })
    }

    // Get rabbi stats
    const { data: rabbi, error: rabbiError } = await supabase
      .from('rabbis')
      .select('rating_avg, reviews_count, verified_status')
      .eq('id', rabbiId)
      .single()

    if (rabbiError) throw rabbiError

    // Get bookings count
    const { count: totalBookings, error: bookingsError } = await supabase
      .from('events')
      .select('*', { count: 'exact', head: true })
      .eq('rabbi_id', rabbiId)

    if (bookingsError) throw bookingsError

    // Get pending requests
    const { count: pendingRequests, error: pendingError } = await supabase
      .from('events')
      .select('*', { count: 'exact', head: true })
      .eq('rabbi_id', rabbiId)
      .eq('status', 'requested')

    if (pendingError) throw pendingError

    // Get completed events
    const { count: completedEvents, error: completedError } = await supabase
      .from('events')
      .select('*', { count: 'exact', head: true })
      .eq('rabbi_id', rabbiId)
      .eq('status', 'completed')

    if (completedError) throw completedError

    // Calculate revenue
    const { data: revenueData, error: revenueError } = await supabase
      .from('events')
      .select('agreed_price')
      .eq('rabbi_id', rabbiId)
      .eq('status', 'completed')

    if (revenueError) throw revenueError

    const totalRevenue = revenueData?.reduce(
      (sum: number, event: any) => sum + (parseFloat(event.agreed_price) || 0),
      0
    ) || 0

    return res.status(200).json({
      stats: {
        totalBookings: totalBookings || 0,
        pendingRequests: pendingRequests || 0,
        completedEvents: completedEvents || 0,
        totalRevenue,
        averageRating: rabbi.rating_avg || 0,
        reviewCount: rabbi.reviews_count || 0,
        isVerified: rabbi.verified_status === 'verified'
      }
    })
  } catch (error: any) {
    console.error('Error fetching stats:', error)
    return res.status(500).json({ error: error.message })
  }
}

