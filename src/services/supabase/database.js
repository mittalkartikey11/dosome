import { supabase } from './client';

export async function createSession(userId, title = 'Untitled Session') {
  const { data, error } = await supabase
    .from('sessions')
    .insert([{ user_id: userId, title }])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getSessions(userId) {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getSessionById(sessionId) {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .eq('id', sessionId)
    .single();
  if (error) throw error;
  return data;
}

export async function createTranscript(sessionId, role, content) {
  const { data, error } = await supabase
    .from('transcripts')
    .insert([{ session_id: sessionId, role, content }])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getTranscripts(sessionId) {
  const { data, error } = await supabase
    .from('transcripts')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: true });
  if (error) throw error;
  return data;
}

export async function createAiAnswer(sessionId, transcriptId, answer) {
  const { data, error } = await supabase
    .from('ai_answers')
    .insert([{ session_id: sessionId, transcript_id: transcriptId, answer }])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getAiAnswers(sessionId) {
  const { data, error } = await supabase
    .from('ai_answers')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: true });
  if (error) throw error;
  return data;
}

export async function getUserSettings(userId) {
  const { data, error } = await supabase
    .from('user_settings')
    .select('*')
    .eq('user_id', userId)
    .single();
  if (error && error.code !== 'PGRST116') throw error;
  return data;
}

export async function upsertUserSettings(userId, settings) {
  const { data, error } = await supabase
    .from('user_settings')
    .upsert({ user_id: userId, ...settings })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getProviderConfigs(userId) {
  const { data, error } = await supabase
    .from('provider_configs')
    .select('*')
    .eq('user_id', userId);
  if (error) throw error;
  return data;
}

export async function upsertProviderConfig(userId, provider, config) {
  const { data, error } = await supabase
    .from('provider_configs')
    .upsert({ user_id: userId, provider, config })
    .select()
    .single();
  if (error) throw error;
  return data;
}
