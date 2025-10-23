import { supabase } from "../config/supabaseClient.js";

export const ItemModel = {
  async create(payload) {
    payload.updated_at = new Date().toISOString();
    const { data, error } = await supabase
      .from("items")
      .insert([payload])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async getAll(filter = {}) {
    let qb = supabase.from("items").select("*");
    if (filter.status) qb = qb.eq("status", filter.status);
    if (filter.q) qb = qb.ilike("customer_name", `%${filter.q}%`);
    const { data, error } = await qb.order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from("items")
      .select("*")
      .eq("id", id)
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, payload) {
    payload.updated_at = new Date().toISOString();
    // if status set to Selesai, set finished_at if not present
    if (payload.status === "Selesai") {
      payload.finished_at = payload.finished_at || new Date().toISOString();
    } else if (payload.status && payload.status !== "Selesai") {
      payload.finished_at = null;
    }

    const { data, error } = await supabase
      .from("items")
      .update(payload)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async remove(id) {
    const { error } = await supabase.from("items").delete().eq("id", id);
    if (error) throw error;
    return { success: true };
  }
};
