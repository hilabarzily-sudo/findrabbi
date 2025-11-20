# 📡 API Documentation - Find My Rabbi

## Overview

This document describes the API endpoints available in the Find My Rabbi application.

---

## 🔐 Authentication

All API routes use Supabase authentication. The user must be authenticated to access most endpoints.

### **Authentication Flow:**

1. **Sign Up:**
```typescript
const { user, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123',
  options: {
    data: {
      full_name: 'John Doe',
      user_type: 'customer'
    }
  }
})
```

2. **Sign In:**
```typescript
const { user, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123'
})
```

3. **Sign Out:**
```typescript
await supabase.auth.signOut()
```

4. **Get Current User:**
```typescript
const { data: { user } } = await supabase.auth.getUser()
```

---

## 📚 Database API (Supabase)

### **Users**

#### Get User Profile
```typescript
const { data, error } = await supabase
  .from('users')
  .select('*')
  .eq('id', userId)
  .single()
```

#### Update User Profile
```typescript
const { data, error } = await supabase
  .from('users')
  .update({
    full_name: 'New Name',
    phone: '050-1234567'
  })
  .eq('id', userId)
```

---

### **Rabbis**

#### Get All Rabbis (with filters)
```typescript
const { data, error } = await supabase
  .from('rabbis')
  .select(`
    *,
    users!inner(full_name, email)
  `)
  .eq('verified_status', 'verified')
  .gte('rating_avg', 4.5)
  .order('rating_avg', { ascending: false })
  .limit(20)
```

#### Get Single Rabbi
```typescript
const { data, error } = await supabase
  .from('rabbis')
  .select(`
    *,
    users!inner(full_name, email, phone)
  `)
  .eq('id', rabbiId)
  .single()
```

#### Filter by Denomination
```typescript
const { data, error } = await supabase
  .from('rabbis')
  .select('*')
  .eq('denomination', 'orthodox')
```

#### Filter by Location (within radius)
```typescript
// Using PostGIS geography
const { data, error } = await supabase
  .rpc('get_rabbis_near_location', {
    lat: 32.0853,
    lng: 34.7818,
    radius_km: 20
  })
```

#### Search Rabbis
```typescript
const { data, error } = await supabase
  .from('rabbis')
  .select(`
    *,
    users!inner(full_name)
  `)
  .or('users.full_name.ilike.%search%,about.ilike.%search%')
```

---

### **Events (Bookings)**

#### Create New Booking
```typescript
const { data, error } = await supabase
  .from('events')
  .insert([
    {
      customer_id: user.id,
      rabbi_id: rabbiId,
      event_type: 'wedding',
      event_datetime: '2024-12-25T18:00:00',
      venue_address: 'Tel Aviv, Israel',
      requirements: 'Traditional ceremony',
      status: 'requested'
    }
  ])
  .select()
```

#### Get User's Bookings
```typescript
const { data, error } = await supabase
  .from('events')
  .select(`
    *,
    rabbis(
      id,
      users!inner(full_name, phone)
    )
  `)
  .eq('customer_id', user.id)
  .order('event_datetime', { ascending: false })
```

#### Get Rabbi's Bookings
```typescript
const { data, error } = await supabase
  .from('events')
  .select(`
    *,
    users!inner(full_name, email, phone)
  `)
  .eq('rabbi_id', rabbiId)
  .order('event_datetime', { ascending: true })
```

#### Update Booking Status
```typescript
const { data, error } = await supabase
  .from('events')
  .update({
    status: 'confirmed',
    agreed_price: 3500
  })
  .eq('id', eventId)
  .eq('rabbi_id', user.rabbi_profile_id) // RLS ensures rabbi can only update their events
```

#### Cancel Booking
```typescript
const { data, error } = await supabase
  .from('events')
  .update({
    status: 'cancelled',
    rejection_reason: 'Schedule conflict'
  })
  .eq('id', eventId)
```

---

### **Availability**

#### Get Rabbi Availability
```typescript
const { data, error } = await supabase
  .from('availability')
  .select('*')
  .eq('rabbi_id', rabbiId)
  .gte('date', '2024-01-01')
  .lte('date', '2024-12-31')
  .order('date', { ascending: true })
```

#### Check Specific Date Availability
```typescript
const { data, error } = await supabase
  .from('availability')
  .select('*')
  .eq('rabbi_id', rabbiId)
  .eq('date', '2024-12-25')
  .eq('status', 'available')
```

#### Update Availability
```typescript
const { data, error } = await supabase
  .from('availability')
  .upsert([
    {
      rabbi_id: user.rabbi_profile_id,
      date: '2024-12-25',
      start_time: '09:00',
      end_time: '17:00',
      status: 'available'
    }
  ])
```

---

### **Reviews**

#### Get Rabbi Reviews
```typescript
const { data, error } = await supabase
  .from('reviews')
  .select(`
    *,
    users!inner(full_name)
  `)
  .eq('rabbi_id', rabbiId)
  .eq('status', 'approved')
  .order('created_at', { ascending: false })
```

#### Create Review
```typescript
const { data, error } = await supabase
  .from('reviews')
  .insert([
    {
      event_id: eventId,
      rabbi_id: rabbiId,
      customer_id: user.id,
      rating: 5,
      comment: 'Excellent service!',
      event_type: 'wedding'
    }
  ])
```

---

### **Messages**

#### Get Conversation
```typescript
const { data, error } = await supabase
  .from('messages')
  .select('*')
  .or(`sender_id.eq.${user.id},recipient_id.eq.${user.id}`)
  .or(`sender_id.eq.${otherUserId},recipient_id.eq.${otherUserId}`)
  .order('created_at', { ascending: true })
```

#### Send Message
```typescript
const { data, error } = await supabase
  .from('messages')
  .insert([
    {
      sender_id: user.id,
      recipient_id: recipientId,
      content: 'Hello!',
      event_id: eventId // optional
    }
  ])
```

---

### **Notifications**

#### Get User Notifications
```typescript
const { data, error } = await supabase
  .from('notifications')
  .select('*')
  .eq('user_id', user.id)
  .eq('read', false)
  .order('created_at', { ascending: false })
```

#### Mark as Read
```typescript
const { data, error } = await supabase
  .from('notifications')
  .update({ read: true })
  .eq('id', notificationId)
```

---

## 🔄 Real-time Subscriptions

### **Listen to New Messages**
```typescript
const messageSubscription = supabase
  .channel('messages')
  .on(
    'postgres_changes',
    {
      event: 'INSERT',
      schema: 'public',
      table: 'messages',
      filter: `recipient_id=eq.${user.id}`
    },
    (payload) => {
      console.log('New message:', payload.new)
      // Handle new message
    }
  )
  .subscribe()

// Cleanup
messageSubscription.unsubscribe()
```

### **Listen to Booking Updates**
```typescript
const bookingSubscription = supabase
  .channel('bookings')
  .on(
    'postgres_changes',
    {
      event: 'UPDATE',
      schema: 'public',
      table: 'events',
      filter: `customer_id=eq.${user.id}`
    },
    (payload) => {
      console.log('Booking updated:', payload.new)
      // Handle booking update
    }
  )
  .subscribe()
```

---

## 🛡️ Row Level Security (RLS)

All tables have RLS policies to ensure users can only access their own data.

### **Example Policies:**

#### Users can read their own profile:
```sql
CREATE POLICY "Users can view own profile"
ON users FOR SELECT
USING (auth.uid() = id);
```

#### Users can update their own profile:
```sql
CREATE POLICY "Users can update own profile"
ON users FOR UPDATE
USING (auth.uid() = id);
```

#### Customers can view their bookings:
```sql
CREATE POLICY "Customers can view own bookings"
ON events FOR SELECT
USING (auth.uid() = customer_id);
```

#### Rabbis can view their bookings:
```sql
CREATE POLICY "Rabbis can view assigned bookings"
ON events FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM rabbis
    WHERE rabbis.user_id = auth.uid()
    AND rabbis.id = events.rabbi_id
  )
);
```

---

## 📊 Analytics & Statistics

### **Get Rabbi Statistics**
```typescript
const { data, error } = await supabase
  .rpc('get_rabbi_stats', { rabbi_id: rabbiId })
```

Returns:
```typescript
{
  total_bookings: number
  completed_bookings: number
  avg_rating: number
  total_revenue: number
  completion_rate: number
}
```

### **Get Platform Statistics (Admin)**
```typescript
const { data, error } = await supabase
  .rpc('get_platform_stats')
```

Returns:
```typescript
{
  total_users: number
  total_rabbis: number
  total_bookings: number
  total_revenue: number
  avg_booking_value: number
}
```

---

## 🔍 Search & Filters

### **Advanced Search**
```typescript
const { data, error } = await supabase
  .rpc('search_rabbis', {
    search_query: 'wedding',
    min_rating: 4.0,
    max_price: 5000,
    denomination: 'orthodox',
    languages: ['hebrew', 'english'],
    lat: 32.0853,
    lng: 34.7818,
    radius_km: 20
  })
```

---

## ⚠️ Error Handling

### **Common Error Codes:**

```typescript
// Authentication errors
error.message === 'Invalid login credentials'
error.message === 'Email already registered'
error.message === 'Password too short'

// Database errors
error.code === 'PGRST116' // No rows found
error.code === '23505'   // Unique constraint violation
error.code === '23503'   // Foreign key violation

// RLS errors
error.message === 'new row violates row-level security policy'
```

### **Error Handling Example:**
```typescript
try {
  const { data, error } = await supabase
    .from('events')
    .insert([booking])
    
  if (error) throw error
  
  return { success: true, data }
} catch (error: any) {
  console.error('Error creating booking:', error)
  
  if (error.code === '23505') {
    return { success: false, message: 'Booking already exists' }
  }
  
  if (error.message?.includes('row-level security')) {
    return { success: false, message: 'Unauthorized' }
  }
  
  return { success: false, message: 'Failed to create booking' }
}
```

---

## 🧪 Testing

### **Test with Supabase Client:**
```typescript
// Create test user
const testUser = await supabase.auth.signUp({
  email: 'test@example.com',
  password: 'test123456'
})

// Test queries
const rabbis = await supabase
  .from('rabbis')
  .select('*')
  .limit(5)

console.log('Test rabbis:', rabbis)
```

---

## 📝 Notes

1. **Rate Limiting:** Supabase has built-in rate limiting (configurable in dashboard)
2. **Batch Operations:** Use `.insert([...])` for multiple rows
3. **Transactions:** Use Supabase RPC functions for complex operations
4. **File Upload:** Use `supabase.storage` for images/documents
5. **Pagination:** Use `.range(start, end)` for pagination

---

## 🔗 Resources

- [Supabase Documentation](https://supabase.com/docs)
- [PostgREST API](https://postgrest.org/en/stable/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

---

## 📞 Support

For API questions:
- Check Supabase logs in dashboard
- Review RLS policies
- Test queries in SQL Editor
- Contact: support@findmyrabbi.com

---

**Happy Coding! 🚀**


