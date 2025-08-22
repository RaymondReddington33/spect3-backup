import { supabase } from './supabase'
import { Database } from './supabase'

// Tipos de la base de datos
type AnalysisResult = Database['public']['Tables']['analysis_results']['Row']
type AnalysisInsert = Database['public']['Tables']['analysis_results']['Insert']
type UserProfile = Database['public']['Tables']['user_profiles']['Row']

// Funciones para análisis de archivos
export const analysisService = {
  // Crear un nuevo análisis
  async createAnalysis(analysis: AnalysisInsert): Promise<{ data: AnalysisResult | null; error: any }> {
    const { data, error } = await supabase
      .from('analysis_results')
      .insert(analysis)
      .select()
      .single()
    
    return { data, error }
  },

  // Obtener análisis de un usuario
  async getUserAnalyses(userId: string): Promise<{ data: AnalysisResult[] | null; error: any }> {
    const { data, error } = await supabase
      .from('analysis_results')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    
    return { data, error }
  },

  // Obtener un análisis específico
  async getAnalysis(id: string): Promise<{ data: AnalysisResult | null; error: any }> {
    const { data, error } = await supabase
      .from('analysis_results')
      .select('*')
      .eq('id', id)
      .single()
    
    return { data, error }
  },

  // Actualizar un análisis
  async updateAnalysis(id: string, updates: Partial<AnalysisResult>): Promise<{ data: AnalysisResult | null; error: any }> {
    const { data, error } = await supabase
      .from('analysis_results')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    return { data, error }
  },

  // Eliminar un análisis
  async deleteAnalysis(id: string): Promise<{ error: any }> {
    const { error } = await supabase
      .from('analysis_results')
      .delete()
      .eq('id', id)
    
    return { error }
  },

  // Obtener estadísticas de análisis
  async getAnalysisStats(userId: string): Promise<{ data: any; error: any }> {
    const { data, error } = await supabase
      .from('analysis_results')
      .select('risk_level, created_at')
      .eq('user_id', userId)
    
    if (error) return { data: null, error }
    
    const stats = {
      total: data.length,
      low: data.filter(a => a.risk_level === 'low').length,
      medium: data.filter(a => a.risk_level === 'medium').length,
      high: data.filter(a => a.risk_level === 'high').length,
      recent: data.filter(a => {
        const weekAgo = new Date()
        weekAgo.setDate(weekAgo.getDate() - 7)
        return new Date(a.created_at) > weekAgo
      }).length
    }
    
    return { data: stats, error: null }
  }
}

// Funciones para perfiles de usuario
export const profileService = {
  // Obtener perfil de usuario
  async getUserProfile(userId: string): Promise<{ data: UserProfile | null; error: any }> {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single()
    
    return { data, error }
  },

  // Actualizar perfil de usuario
  async updateUserProfile(userId: string, updates: Partial<UserProfile>): Promise<{ data: UserProfile | null; error: any }> {
    const { data, error } = await supabase
      .from('user_profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()
    
    return { data, error }
  }
}

// Función para verificar conexión a Supabase
export const checkSupabaseConnection = async (): Promise<boolean> => {
  try {
    const { data, error } = await supabase.from('user_profiles').select('count').limit(1)
    return !error
  } catch {
    return false
  }
} 