import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://bzinvoedelgaonhtpbcz.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_2Tza2Eu1qLqZdqmyg1oqKg_K2meId8-'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// Load a section by key
export async function loadSection(key) {
  const { data, error } = await supabase
    .from('crm_data')
    .select('data')
    .eq('key', key)
    .single()

  if (error && error.code !== 'PGRST116') {
    console.error('Load error:', error)
    return []
  }
  return data?.data ?? []
}

// Save a section by key (upsert)
export async function saveSection(key, items) {
  const { error } = await supabase
    .from('crm_data')
    .upsert({ key, data: items }, { onConflict: 'key' })

  if (error) {
    console.error('Save error:', error)
    return false
  }
  return true
}
