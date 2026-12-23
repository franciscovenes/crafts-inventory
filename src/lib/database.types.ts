
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "artisans": {
                  Row: {
                    "active": boolean,"created_at": string,"id": number,"name": string,"updated_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "active"?: boolean,"created_at"?: string,"id"?: never,"name": string,"updated_at"?: string | null
                  }
                  Update: {
                    "active"?: boolean,"created_at"?: string,"id"?: never,"name"?: string,"updated_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"colors": {
                  Row: {
                    "active": boolean,"created_at": string,"hex_code": string,"id": number,"name": string,"updated_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "active"?: boolean,"created_at"?: string,"hex_code": string,"id"?: never,"name": string,"updated_at"?: string | null
                  }
                  Update: {
                    "active"?: boolean,"created_at"?: string,"hex_code"?: string,"id"?: never,"name"?: string,"updated_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"conditions": {
                  Row: {
                    "active": boolean,"created_at": string,"id": number,"name": string,"updated_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "active"?: boolean,"created_at"?: string,"id"?: never,"name": string,"updated_at"?: string | null
                  }
                  Update: {
                    "active"?: boolean,"created_at"?: string,"id"?: never,"name"?: string,"updated_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"item_colors": {
                  Row: {
                    "color_id": number,"item_id": number
                  }
                  ComputedFields: never
                  Insert: {
                    "color_id": number,"item_id": number
                  }
                  Update: {
                    "color_id"?: number,"item_id"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "item_colors_color_id_fkey"
      columns: ["color_id"]
isOneToOne: false
      referencedRelation: "colors"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "item_colors_item_id_fkey"
      columns: ["item_id"]
isOneToOne: false
      referencedRelation: "items"
      referencedColumns: ["id"]
    }
                  ]
                },"items": {
                  Row: {
                    "artisan_id": number,"condition_id": number,"created_at": string,"id": number,"length_cm": number,"location": string | null,"model_id": number,"price": number,"production_hours": number,"search_vector": unknown,"state_id": number,"type_id": number,"updated_at": string | null,"width_cm": number
                  }
                  ComputedFields: never
                  Insert: {
                    "artisan_id": number,"condition_id": number,"created_at"?: string,"id"?: never,"length_cm": number,"location"?: string | null,"model_id": number,"price": number,"production_hours": number,"search_vector"?: unknown,"state_id": number,"type_id": number,"updated_at"?: string | null,"width_cm": number
                  }
                  Update: {
                    "artisan_id"?: number,"condition_id"?: number,"created_at"?: string,"id"?: never,"length_cm"?: number,"location"?: string | null,"model_id"?: number,"price"?: number,"production_hours"?: number,"search_vector"?: unknown,"state_id"?: number,"type_id"?: number,"updated_at"?: string | null,"width_cm"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "items_artisan_id_fkey"
      columns: ["artisan_id"]
isOneToOne: false
      referencedRelation: "artisans"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "items_condition_id_fkey"
      columns: ["condition_id"]
isOneToOne: false
      referencedRelation: "conditions"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "items_model_id_fkey"
      columns: ["model_id"]
isOneToOne: false
      referencedRelation: "models"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "items_state_id_fkey"
      columns: ["state_id"]
isOneToOne: false
      referencedRelation: "states"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "items_type_id_fkey"
      columns: ["type_id"]
isOneToOne: false
      referencedRelation: "types"
      referencedColumns: ["id"]
    }
                  ]
                },"models": {
                  Row: {
                    "active": boolean,"created_at": string,"id": number,"name": string,"updated_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "active"?: boolean,"created_at"?: string,"id"?: never,"name": string,"updated_at"?: string | null
                  }
                  Update: {
                    "active"?: boolean,"created_at"?: string,"id"?: never,"name"?: string,"updated_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"profiles": {
                  Row: {
                    "active": boolean,"display_name": string,"id": string,"role": string
                  }
                  ComputedFields: never
                  Insert: {
                    "active"?: boolean,"display_name": string,"id": string,"role"?: string
                  }
                  Update: {
                    "active"?: boolean,"display_name"?: string,"id"?: string,"role"?: string
                  }
                  Relationships: [
                    
                  ]
                },"states": {
                  Row: {
                    "active": boolean,"created_at": string,"id": number,"name": string,"updated_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "active"?: boolean,"created_at"?: string,"id"?: never,"name": string,"updated_at"?: string | null
                  }
                  Update: {
                    "active"?: boolean,"created_at"?: string,"id"?: never,"name"?: string,"updated_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"types": {
                  Row: {
                    "active": boolean,"created_at": string,"id": number,"name": string,"updated_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "active"?: boolean,"created_at"?: string,"id"?: never,"name": string,"updated_at"?: string | null
                  }
                  Update: {
                    "active"?: boolean,"created_at"?: string,"id"?: never,"name"?: string,"updated_at"?: string | null
                  }
                  Relationships: [
                    
                  ]
                }
          }
          Views: {
            "master_data_names": {
                  Row: {
                    "name": string | null
                  }
                  ComputedFields: never
                  Relationships: [
                    
                  ]
                }
          }
          Functions: {
            "build_item_search_document":
{ Args: { "p_item_id": number }; Returns: unknown
                           },
"create_item":
{ Args: { "p_item": Json }; Returns: number
                           },
"create_masterdata":
{ Args: { "p_category": string,"p_payload": string }; Returns: boolean
                           },
"evaluate_primitive_filter":
{ Args: { "p_field": string,"p_item_value": number,"p_primitive_filters": Json }; Returns: boolean
                           },
"search_items":
{ Args: { "p_search_payload": Json }; Returns: {
              "artisan": string,"created_at": string,"final_rank": number,"item_id": number,"model": string,"price": number,"state": string,"type": string
            }[]
                           },
"update_item":
{ Args: { "p_item": Json,"p_item_id": number }; Returns: undefined
                           },
"update_masterdata":
{ Args: { "p_category": string,"p_id": number }; Returns: undefined
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            
          }
        }
} as const
