export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      admin_audit_log: {
        Row: {
          action: string
          actor_email: string
          actor_id: string | null
          category: string
          created_at: string
          id: string
          ip: string
          severity: string
          target: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string
          actor_id?: string | null
          category?: string
          created_at?: string
          id?: string
          ip?: string
          severity?: string
          target?: string
        }
        Update: {
          action?: string
          actor_email?: string
          actor_id?: string | null
          category?: string
          created_at?: string
          id?: string
          ip?: string
          severity?: string
          target?: string
        }
        Relationships: []
      }
      auctions: {
        Row: {
          bid_increment: number
          category: string
          city: string
          condition: string
          created_at: string
          current_price: number
          description: string | null
          ends_at: string
          id: string
          image_url: string | null
          model: string | null
          start_price: number
          status: string
          storage: string | null
          title: string
          updated_at: string
          vendor_id: string | null
          vendor_name: string
        }
        ComputedFields: never
        Insert: {
          bid_increment?: number
          category?: string
          city?: string
          condition?: string
          created_at?: string
          current_price?: number
          description?: string | null
          ends_at: string
          id?: string
          image_url?: string | null
          model?: string | null
          start_price: number
          status?: string
          storage?: string | null
          title: string
          updated_at?: string
          vendor_id?: string | null
          vendor_name?: string
        }
        Update: {
          bid_increment?: number
          category?: string
          city?: string
          condition?: string
          created_at?: string
          current_price?: number
          description?: string | null
          ends_at?: string
          id?: string
          image_url?: string | null
          model?: string | null
          start_price?: number
          status?: string
          storage?: string | null
          title?: string
          updated_at?: string
          vendor_id?: string | null
          vendor_name?: string
        }
        Relationships: []
      }
      bids: {
        Row: {
          amount: number
          auction_id: string
          bidder_id: string
          bidder_name: string | null
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          auction_id: string
          bidder_id: string
          bidder_name?: string | null
          created_at?: string
          id?: string
        }
        Update: {
          amount?: number
          auction_id?: string
          bidder_id?: string
          bidder_name?: string | null
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bids_auction_id_fkey"
            columns: ["auction_id"]
            isOneToOne: false
            referencedRelation: "auctions"
            referencedColumns: ["id"]
          },
        ]
      }
      buyer_requests: {
        Row: {
          buyer_id: string | null
          buyer_name: string
          category: string
          city: string
          condition_pref: string | null
          created_at: string
          id: string
          max_budget: number
          model: string | null
          notes: string | null
          status: string
          storage: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          buyer_id?: string | null
          buyer_name?: string
          category?: string
          city?: string
          condition_pref?: string | null
          created_at?: string
          id?: string
          max_budget: number
          model?: string | null
          notes?: string | null
          status?: string
          storage?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          buyer_id?: string | null
          buyer_name?: string
          category?: string
          city?: string
          condition_pref?: string | null
          created_at?: string
          id?: string
          max_budget?: number
          model?: string | null
          notes?: string | null
          status?: string
          storage?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      cnic_verifications: {
        Row: {
          account_type: string
          cnic_number: string | null
          created_at: string
          document_back_path: string | null
          document_path: string
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          submitted_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_type?: string
          cnic_number?: string | null
          created_at?: string
          document_back_path?: string | null
          document_path: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          account_type?: string
          cnic_number?: string | null
          created_at?: string
          document_back_path?: string | null
          document_path?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      complaints: {
        Row: {
          against: string
          created_at: string
          detail: string
          from_name: string
          id: string
          resolution: string | null
          resolved_at: string | null
          severity: string
          status: string
          topic: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          against?: string
          created_at?: string
          detail: string
          from_name?: string
          id?: string
          resolution?: string | null
          resolved_at?: string | null
          severity?: string
          status?: string
          topic: string
          user_id: string
        }
        Update: {
          against?: string
          created_at?: string
          detail?: string
          from_name?: string
          id?: string
          resolution?: string | null
          resolved_at?: string | null
          severity?: string
          status?: string
          topic?: string
          user_id?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          buyer_id: string
          buyer_name: string
          created_at: string
          id: string
          last_message_at: string
          product_id: string | null
          product_title: string | null
          vendor_id: string
          vendor_name: string
        }
        ComputedFields: never
        Insert: {
          buyer_id: string
          buyer_name?: string
          created_at?: string
          id?: string
          last_message_at?: string
          product_id?: string | null
          product_title?: string | null
          vendor_id: string
          vendor_name?: string
        }
        Update: {
          buyer_id?: string
          buyer_name?: string
          created_at?: string
          id?: string
          last_message_at?: string
          product_id?: string | null
          product_title?: string | null
          vendor_id?: string
          vendor_name?: string
        }
        Relationships: []
      }
      exchange_requests: {
        Row: {
          battery: number
          created_at: string
          details: string | null
          difference: number
          give_condition: string
          give_model: string
          give_storage: string
          give_value: number
          id: string
          status: string
          target_name: string
          target_price: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          battery?: number
          created_at?: string
          details?: string | null
          difference: number
          give_condition: string
          give_model: string
          give_storage: string
          give_value: number
          id?: string
          status?: string
          target_name: string
          target_price: number
          updated_at?: string
          user_id: string
        }
        Update: {
          battery?: number
          created_at?: string
          details?: string | null
          difference?: number
          give_condition?: string
          give_model?: string
          give_storage?: string
          give_value?: number
          id?: string
          status?: string
          target_name?: string
          target_price?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          body: string
          conversation_id: string
          created_at: string
          id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          conversation_id: string
          created_at?: string
          id?: string
          sender_id: string
        }
        Update: {
          body?: string
          conversation_id?: string
          created_at?: string
          id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          created_at: string
          id: string
          image_url: string | null
          order_id: string
          product_id: string
          product_name: string
          qty: number
          unit_price: number
          vendor_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url?: string | null
          order_id: string
          product_id: string
          product_name: string
          qty: number
          unit_price: number
          vendor_name?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string | null
          order_id?: string
          product_id?: string
          product_name?: string
          qty?: number
          unit_price?: number
          vendor_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          buyer_email: string
          buyer_id: string
          buyer_name: string
          buyer_phone: string
          created_at: string
          currency: string
          delivery_address: string | null
          gateway: string | null
          gateway_response_code: string | null
          gateway_response_message: string | null
          gateway_retrieval_ref: string | null
          gateway_txn_ref: string | null
          id: string
          paid_at: string | null
          payment_method: string
          payment_status: string
          status: string
          stock_released: boolean
          total_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          buyer_email: string
          buyer_id: string
          buyer_name: string
          buyer_phone: string
          created_at?: string
          currency?: string
          delivery_address?: string | null
          gateway?: string | null
          gateway_response_code?: string | null
          gateway_response_message?: string | null
          gateway_retrieval_ref?: string | null
          gateway_txn_ref?: string | null
          id?: string
          paid_at?: string | null
          payment_method?: string
          payment_status?: string
          status?: string
          stock_released?: boolean
          total_amount: number
          updated_at?: string
        }
        Update: {
          buyer_email?: string
          buyer_id?: string
          buyer_name?: string
          buyer_phone?: string
          created_at?: string
          currency?: string
          delivery_address?: string | null
          gateway?: string | null
          gateway_response_code?: string | null
          gateway_response_message?: string | null
          gateway_retrieval_ref?: string | null
          gateway_txn_ref?: string | null
          id?: string
          paid_at?: string | null
          payment_method?: string
          payment_status?: string
          status?: string
          stock_released?: boolean
          total_amount?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          account_type: string
          city: string | null
          cnic_number: string | null
          created_at: string
          delivery_address: string | null
          display_name: string | null
          id: string
          owner_name: string | null
          phone: string | null
          pickup_hours: string | null
          shop_description: string | null
          shop_name: string | null
          updated_at: string
          vendor_status: string
        }
        ComputedFields: never
        Insert: {
          account_type?: string
          city?: string | null
          cnic_number?: string | null
          created_at?: string
          delivery_address?: string | null
          display_name?: string | null
          id: string
          owner_name?: string | null
          phone?: string | null
          pickup_hours?: string | null
          shop_description?: string | null
          shop_name?: string | null
          updated_at?: string
          vendor_status?: string
        }
        Update: {
          account_type?: string
          city?: string | null
          cnic_number?: string | null
          created_at?: string
          delivery_address?: string | null
          display_name?: string | null
          id?: string
          owner_name?: string | null
          phone?: string | null
          pickup_hours?: string | null
          shop_description?: string | null
          shop_name?: string | null
          updated_at?: string
          vendor_status?: string
        }
        Relationships: []
      }
      request_offers: {
        Row: {
          amount: number
          created_at: string
          id: string
          message: string | null
          request_id: string
          status: string
          updated_at: string
          vendor_id: string
          vendor_name: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          message?: string | null
          request_id: string
          status?: string
          updated_at?: string
          vendor_id: string
          vendor_name?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          message?: string | null
          request_id?: string
          status?: string
          updated_at?: string
          vendor_id?: string
          vendor_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "request_offers_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "buyer_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      sell_requests: {
        Row: {
          asking_price: number
          battery: number
          condition: string
          created_at: string
          details: string | null
          id: string
          model: string
          radius_km: number
          status: string
          storage: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asking_price: number
          battery?: number
          condition: string
          created_at?: string
          details?: string | null
          id?: string
          model: string
          radius_km?: number
          status?: string
          storage: string
          updated_at?: string
          user_id: string
        }
        Update: {
          asking_price?: number
          battery?: number
          condition?: string
          created_at?: string
          details?: string | null
          id?: string
          model?: string
          radius_km?: number
          status?: string
          storage?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vendor_products: {
        Row: {
          category: string
          city: string
          condition: string
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          image_urls: string[]
          model: string | null
          price: number
          status: string
          stock: number
          storage: string | null
          title: string
          updated_at: string
          vendor_id: string
          vendor_name: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          city?: string
          condition?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          image_urls?: string[]
          model?: string | null
          price: number
          status?: string
          stock?: number
          storage?: string | null
          title: string
          updated_at?: string
          vendor_id: string
          vendor_name?: string
        }
        Update: {
          category?: string
          city?: string
          condition?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          image_urls?: string[]
          model?: string | null
          price?: number
          status?: string
          stock?: number
          storage?: string | null
          title?: string
          updated_at?: string
          vendor_id?: string
          vendor_name?: string
        }
        Relationships: []
      }
      wishlist_items: {
        Row: {
          created_at: string
          id: string
          image_url: string | null
          price: number
          product_id: string
          product_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url?: string | null
          price?: number
          product_id: string
          product_name: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string | null
          price?: number
          product_id?: string
          product_name?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      place_order: {
        Args: { p_items: Json; p_order: Json; p_take_stock: boolean }
        Returns: string
      }
      release_order_stock: { Args: { p_order: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "vendor" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "vendor", "user"],
    },
  },
} as const
