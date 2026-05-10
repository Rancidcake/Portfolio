export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      news: {
        Row: {
          id: string
          slug: string
          title: string
          category: 'academic' | 'professional'
          body_md: string
          tags: string[]
          published: boolean
          published_at: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          title: string
          category: 'academic' | 'professional'
          body_md: string
          tags?: string[]
          published?: boolean
          published_at?: string
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['news']['Insert']>
      }
      projects: {
        Row: {
          id: string
          slug: string
          title: string
          tagline: string | null
          body_md: string
          tech_stack: string[]
          tags: string[]
          repo_url: string | null
          demo_url: string | null
          featured: boolean
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          title: string
          tagline?: string | null
          body_md: string
          tech_stack?: string[]
          tags?: string[]
          repo_url?: string | null
          demo_url?: string | null
          featured?: boolean
          display_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database['public']['Tables']['projects']['Insert']>
      }
      publications: {
        Row: {
          id: string
          title: string
          venue: string
          authors: string
          abstract: string | null
          pdf_url: string | null
          bibtex: string | null
          published_date: string
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          venue: string
          authors: string
          abstract?: string | null
          pdf_url?: string | null
          bibtex?: string | null
          published_date: string
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['publications']['Insert']>
      }
      experience: {
        Row: {
          id: string
          organization: string
          role: string
          location: string | null
          start_date: string
          end_date: string | null
          description_md: string
          display_order: number
          created_at: string
        }
        Insert: {
          id?: string
          organization: string
          role: string
          location?: string | null
          start_date: string
          end_date?: string | null
          description_md: string
          display_order?: number
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['experience']['Insert']>
      }
      chatbot_audit: {
        Row: {
          id: string
          user_email: string | null
          endpoint: string | null
          input_tokens: number | null
          output_tokens: number | null
          success: boolean | null
          error: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_email?: string | null
          endpoint?: string | null
          input_tokens?: number | null
          output_tokens?: number | null
          success?: boolean | null
          error?: string | null
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['chatbot_audit']['Insert']>
      }
    }
  }
}

export type NewsRow = Database['public']['Tables']['news']['Row']
export type ProjectRow = Database['public']['Tables']['projects']['Row']
export type PublicationRow = Database['public']['Tables']['publications']['Row']
export type ExperienceRow = Database['public']['Tables']['experience']['Row']
