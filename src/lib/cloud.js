// İsteğe bağlı hesap ve eşitleme (Supabase). Ortam değişkenleri yoksa uygulama yalnızca bu cihazda çalışır.
import { parseUserData } from './userData.js';

const { VITE_SUPABASE_URL: url, VITE_SUPABASE_KEY: key, VITE_AUTH_PROVIDERS: providers } = import.meta.env;
const PROVIDER_NAMES = { github: 'GitHub', google: 'Google' };
const TABLE = 'user_data';

export const cloudEnabled = Boolean(url && key);
export const authProviders = (providers || 'github')
  .split(',')
  .map((id) => id.trim())
  .filter((id) => id in PROVIDER_NAMES)
  .map((id) => ({ id, name: PROVIDER_NAMES[id] }));

let client;
// Kütüphane yalnızca hesap özelliği açıksa yüklenir.
function getClient() {
  client ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(url, key, { auth: { flowType: 'pkce' } }),
  );
  return client;
}

function unwrap({ data, error }) {
  if (error) throw error;
  return data;
}

// Oturum değiştikçe onChange(kullanıcı ya da null) çağrılır; dinlemeyi bırakan fonksiyonu döndürür.
export async function watchUser(onChange) {
  const { auth } = await getClient();
  const { data } = auth.onAuthStateChange((_event, session) => onChange(session?.user ?? null));
  return () => data.subscription.unsubscribe();
}

export async function signIn(provider) {
  const { auth } = await getClient();
  unwrap(
    await auth.signInWithOAuth({
      provider,
      options: { redirectTo: window.location.origin + window.location.pathname },
    }),
  );
}

export async function signOut() {
  const { auth } = await getClient();
  const { error } = await auth.signOut({ scope: 'local' });
  if (error) throw error;
}

export async function loadUserData(userId) {
  const db = await getClient();
  const row = unwrap(await db.from(TABLE).select('data').eq('user_id', userId).maybeSingle());
  return row && parseUserData(row.data);
}

export async function saveUserData(userId, data) {
  const db = await getClient();
  unwrap(await db.from(TABLE).upsert({ user_id: userId, data, updated_at: new Date().toISOString() }));
}

// Hesabı ve ona bağlı bütün kayıtları siler (supabase/schema.sql içindeki fonksiyon).
export async function deleteAccount() {
  const db = await getClient();
  unwrap(await db.rpc('delete_account'));
}
