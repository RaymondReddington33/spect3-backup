import { createClient } from '@supabase/supabase-js'

// Validar que las variables de entorno estén definidas
if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable')
}

if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable')
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Crear cliente de Supabase con configuración optimizada
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  },
  db: {
    schema: 'public'
  }
})

// Tipos para TypeScript
export interface Database {
  public: {
    Tables: {
      analysis_results: {
        Row: {
          id: string
          user_id: string
          file_name: string
          file_size: number
          file_type: string
          mime_type: string
          risk_level: 'low' | 'medium' | 'high'
          analysis_data: any
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          file_name: string
          file_size: number
          file_type: string
          mime_type: string
          risk_level: 'low' | 'medium' | 'high'
          analysis_data: any
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          file_name?: string
          file_size?: number
          file_type?: string
          mime_type?: string
          risk_level?: 'low' | 'medium' | 'high'
          analysis_data?: any
          created_at?: string
          updated_at?: string
        }
      }
      user_profiles: {
        Row: {
          id: string
          email: string
          company: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          company: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          company?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
} 