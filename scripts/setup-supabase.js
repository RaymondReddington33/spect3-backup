#!/usr/bin/env node

/**
 * Script para configurar y verificar Supabase
 * Uso: node scripts/setup-supabase.js
 */

const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

async function setupSupabase() {
  console.log('🔧 Configurando Supabase...\n')

  // Verificar variables de entorno
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Error: Variables de entorno faltantes')
    console.log('Asegúrate de tener un archivo .env.local con:')
    console.log('NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase')
    console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima')
    process.exit(1)
  }

  console.log('✅ Variables de entorno encontradas')

  // Crear cliente de Supabase
  const supabase = createClient(supabaseUrl, supabaseKey)

  try {
    // Verificar conexión
    console.log('\n🔍 Verificando conexión...')
    const { data, error } = await supabase.from('user_profiles').select('count').limit(1)
    
    if (error) {
      console.error('❌ Error de conexión:', error.message)
      console.log('\n💡 Posibles soluciones:')
      console.log('1. Verifica que tu URL y clave de Supabase sean correctas')
      console.log('2. Asegúrate de que tu proyecto de Supabase esté activo')
      console.log('3. Ejecuta el script SQL en tu dashboard de Supabase')
      process.exit(1)
    }

    console.log('✅ Conexión exitosa a Supabase')

    // Verificar tablas
    console.log('\n📋 Verificando tablas...')
    
    const { data: profiles, error: profilesError } = await supabase
      .from('user_profiles')
      .select('*')
      .limit(1)
    
    if (profilesError) {
      console.error('❌ Error con tabla user_profiles:', profilesError.message)
    } else {
      console.log('✅ Tabla user_profiles disponible')
    }

    const { data: analyses, error: analysesError } = await supabase
      .from('analysis_results')
      .select('*')
      .limit(1)
    
    if (analysesError) {
      console.error('❌ Error con tabla analysis_results:', analysesError.message)
    } else {
      console.log('✅ Tabla analysis_results disponible')
    }

    console.log('\n🎉 Configuración completada exitosamente!')
    console.log('\n📝 Próximos pasos:')
    console.log('1. Ejecuta "npm run dev" para iniciar el servidor de desarrollo')
    console.log('2. Ve a http://localhost:3000 para probar la aplicación')
    console.log('3. Registra un usuario para probar la autenticación')

  } catch (error) {
    console.error('❌ Error inesperado:', error.message)
    process.exit(1)
  }
}

setupSupabase() 