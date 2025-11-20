export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          phone: string | null
          full_name: string
          user_type: 'customer' | 'rabbi' | 'admin'
          profile_photo_url: string | null
          locale: string
          two_fa_enabled: boolean
          is_verified: boolean
          status: string
          metadata: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          phone?: string | null
          full_name: string
          user_type?: 'customer' | 'rabbi' | 'admin'
          profile_photo_url?: string | null
          locale?: string
          two_fa_enabled?: boolean
          is_verified?: boolean
          status?: string
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          phone?: string | null
          full_name?: string
          user_type?: 'customer' | 'rabbi' | 'admin'
          profile_photo_url?: string | null
          locale?: string
          two_fa_enabled?: boolean
          is_verified?: boolean
          status?: string
          metadata?: Json
          created_at?: string
          updated_at?: string
        }
      }
      rabbis: {
        Row: {
          id: string
          user_id: string
          ordination_year: number | null
          denomination: string | null
          languages: string[]
          service_areas: Json | null
          location: unknown | null
          base_prices: Json
          price_rules: Json
          rating_avg: number
          reviews_count: number
          verified_status: 'pending' | 'verified' | 'rejected'
          documents: Json
          about: string | null
          experience_years: number | null
          specialties: string[] | null
          kosher_supervision: boolean
          travel_radius_km: number
          response_time_hours: number
          completion_rate: number
          cancellation_rate: number
          instant_booking: boolean
          deposit_percentage: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          ordination_year?: number | null
          denomination?: string | null
          languages?: string[]
          service_areas?: Json | null
          location?: unknown | null
          base_prices?: Json
          price_rules?: Json
          rating_avg?: number
          reviews_count?: number
          verified_status?: 'pending' | 'verified' | 'rejected'
          documents?: Json
          about?: string | null
          experience_years?: number | null
          specialties?: string[] | null
          kosher_supervision?: boolean
          travel_radius_km?: number
          response_time_hours?: number
          completion_rate?: number
          cancellation_rate?: number
          instant_booking?: boolean
          deposit_percentage?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          ordination_year?: number | null
          denomination?: string | null
          languages?: string[]
          service_areas?: Json | null
          location?: unknown | null
          base_prices?: Json
          price_rules?: Json
          rating_avg?: number
          reviews_count?: number
          verified_status?: 'pending' | 'verified' | 'rejected'
          documents?: Json
          about?: string | null
          experience_years?: number | null
          specialties?: string[] | null
          kosher_supervision?: boolean
          travel_radius_km?: number
          response_time_hours?: number
          completion_rate?: number
          cancellation_rate?: number
          instant_booking?: boolean
          deposit_percentage?: number
          created_at?: string
          updated_at?: string
        }
      }
      events: {
        Row: {
          id: string
          customer_id: string
          rabbi_id: string | null
          event_type: string
          event_datetime: string
          venue_address: string
          venue_location: unknown | null
          guest_count: number | null
          requirements: string | null
          special_requests: Json
          price_offered: number | null
          agreed_price: number | null
          deposit_amount: number | null
          currency: string
          status: string
          rejection_reason: string | null
          contract_url: string | null
          signed_at: string | null
          reminder_sent: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          customer_id: string
          rabbi_id?: string | null
          event_type: string
          event_datetime: string
          venue_address: string
          venue_location?: unknown | null
          guest_count?: number | null
          requirements?: string | null
          special_requests?: Json
          price_offered?: number | null
          agreed_price?: number | null
          deposit_amount?: number | null
          currency?: string
          status?: string
          rejection_reason?: string | null
          contract_url?: string | null
          signed_at?: string | null
          reminder_sent?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          customer_id?: string
          rabbi_id?: string | null
          event_type?: string
          event_datetime?: string
          venue_address?: string
          venue_location?: unknown | null
          guest_count?: number | null
          requirements?: string | null
          special_requests?: Json
          price_offered?: number | null
          agreed_price?: number | null
          deposit_amount?: number | null
          currency?: string
          status?: string
          rejection_reason?: string | null
          contract_url?: string | null
          signed_at?: string | null
          reminder_sent?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      availability: {
        Row: {
          id: string
          rabbi_id: string
          date: string
          start_time: string | null
          end_time: string | null
          status: string
          event_id: string | null
          notes: string | null
          recurring_pattern: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          rabbi_id: string
          date: string
          start_time?: string | null
          end_time?: string | null
          status?: string
          event_id?: string | null
          notes?: string | null
          recurring_pattern?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          rabbi_id?: string
          date?: string
          start_time?: string | null
          end_time?: string | null
          status?: string
          event_id?: string | null
          notes?: string | null
          recurring_pattern?: Json | null
          created_at?: string
          updated_at?: string
        }
      }
      reviews: {
        Row: {
          id: string
          rabbi_id: string
          event_id: string
          customer_id: string
          rating: number
          review_text: string | null
          response_text: string | null
          responded_at: string | null
          is_verified: boolean
          helpful_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          rabbi_id: string
          event_id: string
          customer_id: string
          rating: number
          review_text?: string | null
          response_text?: string | null
          responded_at?: string | null
          is_verified?: boolean
          helpful_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          rabbi_id?: string
          event_id?: string
          customer_id?: string
          rating?: number
          review_text?: string | null
          response_text?: string | null
          responded_at?: string | null
          is_verified?: boolean
          helpful_count?: number
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      user_type: 'customer' | 'rabbi' | 'admin'
      rabbi_denomination: 'orthodox' | 'conservative' | 'reform' | 'chabad' | 'sephardic' | 'modern_orthodox' | 'haredi' | 'other'
      event_type: 'wedding' | 'brit' | 'bar_mitzvah' | 'bat_mitzvah' | 'engagement' | 'memorial' | 'other'
      event_status: 'requested' | 'quoted' | 'accepted' | 'declined' | 'cancelled' | 'completed'
      availability_status: 'available' | 'booked' | 'pending' | 'blocked'
      verification_status: 'pending' | 'verified' | 'rejected'
      payment_status: 'pending' | 'succeeded' | 'failed' | 'refunded'
    }
  }
}

