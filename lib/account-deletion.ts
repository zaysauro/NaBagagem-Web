import type { PoolClient } from "pg";
type Client = Pick<PoolClient, "query">;

/** Apaga o usuário; perfil, viagens, publicações e arquivos saem em cascata, e os arquivos entram na fila de limpeza. */
export async function deleteAccount(client: Client, userId: string) {
  // Reservas de upload não concluídas também precisam ser apagadas do armazenamento.
  await client.query("update app_private.storage_deletions set not_before=now() where actor_id=$1 and lease_token is null", [userId]);
  const removed = await client.query('delete from neon_auth."user" where id::text=$1 returning id', [userId]);
  if (!removed.rows.length) throw new Error("Account not found");
  await client.query("delete from app_private.write_limits where user_id=$1", [userId]);
}
