import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://outhjcdpjteasexsjaft.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_ZUTW6MuULWA25RDu0lQSqQ_NiA1qPaq';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('[Healcode] Supabase URL or Publishable key is missing. Check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});

/**
 * Creates a new appointment booking in Supabase.
 * @param {Object} booking
 * @param {string} booking.fullName
 * @param {string} booking.phone
 * @param {string} booking.service
 * @param {string} booking.areaCity
 * @param {string} booking.preferredTime
 * @param {string} [booking.message]
 * @param {string} [booking.userId]
 */
export async function createAppointment(booking) {
  const payload = {
    full_name: booking.fullName.trim(),
    phone: booking.phone.trim(),
    service: booking.service,
    area_city: booking.areaCity.trim(),
    preferred_time: booking.preferredTime,
    message: booking.message ? booking.message.trim() : null,
    status: 'pending'
  };

  if (booking.userId) {
    payload.user_id = booking.userId;
  }

  const { data, error } = await supabase
    .from('appointments')
    .insert([payload])
    .select()
    .single();

  if (error) {
    console.error('[Healcode Supabase] createAppointment error:', error);
    throw error;
  }

  return data;
}

/**
 * Fetches appointments for the authenticated user.
 * @param {string} userId
 */
export async function getUserAppointments(userId) {
  if (!userId) return [];
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[Healcode Supabase] getUserAppointments error:', error);
    throw error;
  }

  return data || [];
}

/**
 * Fetches active services from Supabase.
 */
export async function getServices() {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: true });

  if (error) {
    console.warn('[Healcode Supabase] getServices error, falling back to local list:', error.message);
    return null;
  }

  return data;
}

/**
 * Fetches user profile from profiles table.
 * @param {string} userId
 */
export async function getUserProfile(userId) {
  if (!userId) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    console.error('[Healcode Supabase] getUserProfile error:', error);
    return null;
  }

  return data;
}

/**
 * Updates user profile.
 * @param {string} userId
 * @param {Object} updates
 */
export async function updateUserProfile(userId, updates) {
  if (!userId) return null;
  const { data, error } = await supabase
    .from('profiles')
    .update({
      ...updates,
      updated_at: new Date().toISOString()
    })
    .eq('id', userId)
    .select()
    .single();

  if (error) {
    console.error('[Healcode Supabase] updateUserProfile error:', error);
    throw error;
  }

  return data;
}

/**
 * Submits a contact inquiry / lead to healcode_leads table.
 * @param {Object} lead
 * @param {string} lead.name
 * @param {string} [lead.email]
 * @param {string} [lead.phone]
 * @param {string} lead.message
 * @param {string} [lead.source]
 */
export async function createLead(lead) {
  const payload = {
    name: lead.name.trim(),
    email: lead.email ? lead.email.trim() : null,
    phone: lead.phone ? lead.phone.trim() : null,
    message: lead.message.trim(),
    source: lead.source || 'website_contact'
  };

  const { data, error } = await supabase
    .from('healcode_leads')
    .insert([payload])
    .select()
    .single();

  if (error) {
    console.error('[Healcode Supabase] createLead error:', error);
    throw error;
  }

  return data;
}
