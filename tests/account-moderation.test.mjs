import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';
import { deleteAccount } from '../lib/account-deletion.ts';
import { isModerator, moderatorEmails, reportedMediaPath, reportedPosts, resolveReports } from '../lib/moderation.ts';
import { publicVisitUrl } from '../lib/visit-url.ts';

for (const type of ['text', 'uuid']) test(`account deletion and moderation with ${type} Auth IDs`, async () => {
 const db = new PGlite();
 const [alice, bob, mod] = type === 'text' ? ['alice', 'bob', 'mod'] : [1, 2, 3].map(n => '00000000-0000-0000-0000-00000000000' + n);
 await db.exec(`create schema neon_auth; create table neon_auth."user"(id ${type} primary key,name text,email text,"emailVerified" boolean default true);`);
 for (const id of [alice, bob, mod]) await db.query('insert into neon_auth."user"(id,name,email) values($1,$2,$3)', [id, id, id + '@Example.test']);
 for (const f of (await readdir('db/migrations')).sort()) await db.exec(await readFile('db/migrations/' + f, 'utf8'));
 for (const id of [alice, bob, mod]) await db.query('insert into profiles(id,display_name) values($1,$2) on conflict(id) do nothing', [id, id]);
 const run = async (id, role, fn) => {
  await db.exec('begin'); if (role) await db.exec('set local role ' + role);
  try { await db.query("select set_config('app.user_id',$1,true)", [id]); const r = await fn(); await db.exec('commit'); return r; } catch (e) { await db.exec('rollback'); throw e; }
 };
 const as = (id, sql, params) => run(id, 'nabagagem_app', async () => (await db.query(sql, params)).rows);
 const count = async (sql, params) => (await db.query(sql, params)).rows.length;

 const [trip] = await as(alice, "insert into trips(user_id,title) values($1,'Roma') returning id", [alice]);
 await as(alice, "insert into trip_members(trip_id,user_id,role) values($1,$2,'editor')", [trip.id, bob]);
 await as(alice, "insert into trip_events(trip_id,title) values($1,'Coliseu')", [trip.id]);
 await as(alice, "insert into trip_documents(trip_id,user_id,storage_path,name,mime_type,size_bytes) values($1,$2,$3,'a.pdf','application/pdf',1)", [trip.id, alice, alice + '/a.pdf']);
 await as(bob, "insert into trips(user_id,title) values($1,'Paris')", [bob]);
 const posts = [];
 for (const visibility of ['public', 'public', 'followers']) posts.push((await as(alice, "insert into feed_posts(user_id,body,visibility) values($1,'Oi',$2) returning id", [alice, visibility]))[0].id);
 const [media] = await as(alice, 'insert into feed_post_media(post_id,user_id,storage_path) values($1,$2,$3) returning id', [posts[0], alice, alice + '/b.jpg']);

 // Same statement shape the report endpoint generates; repeating it must not fail.
 const report = 'insert into feed_reports(post_id,user_id,reason) values($1,$2,$3) on conflict (post_id,user_id) do nothing returning *';
 await as(bob, report, [posts[0], bob, 'spam']); await as(bob, report, [posts[0], bob, 'spam']);
 await as(bob, report, [posts[1], bob, 'golpe']);
 const allowed = moderatorEmails(` ${mod}@example.test , `);
 assert.equal(await isModerator(db, mod, allowed), true);
 assert.equal(await isModerator(db, bob, allowed), false);
 assert.equal(await isModerator(db, mod, []), false);
 await db.query('update neon_auth."user" set "emailVerified"=false where id=$1', [mod]);
 assert.equal(await isModerator(db, mod, allowed), false);
 const open = await reportedPosts(db);
 assert.equal(open.length, 2);
 assert.deepEqual(open.find(p => p.id === posts[0]).media_ids, [media.id]);
 assert.equal(await reportedMediaPath(db, media.id), alice + '/b.jpg');
 assert.equal(await run(mod, null, () => resolveReports(db, posts[1], 'dismiss')), true);
 assert.equal(await count('select 1 from feed_posts where id=$1', [posts[1]]), 1);
 assert.equal(await run(mod, null, () => resolveReports(db, posts[0], 'remove')), true);
 assert.equal(await count('select 1 from feed_posts where id=$1', [posts[0]]), 0);
 assert.equal(await run(mod, null, () => resolveReports(db, posts[0], 'remove')), false);
 assert.equal((await reportedPosts(db)).length, 0);
 assert.equal(await reportedMediaPath(db, media.id), null);

 await as(alice, 'select app_private.reserve_upload($1)', [alice + '/pending.jpg']);
 await run(alice, null, () => deleteAccount(db, alice));
 for (const table of ['trips', 'feed_posts', 'trip_documents']) assert.equal(await count(`select 1 from ${table} where user_id=$1`, [alice]), 0, table);
 assert.equal(await count('select 1 from profiles where id=$1', [alice]), 0);
 assert.equal(await count('select 1 from trip_events'), 0);
 assert.equal(await count('select 1 from trips where user_id=$1', [bob]), 1);
 const queued = (await db.query('select storage_path from app_private.storage_deletions where actor_id=$1 and not_before<=now() order by 1', [alice])).rows.map(r => r.storage_path);
 assert.deepEqual(queued, [alice + '/a.pdf', alice + '/pending.jpg']);
 await assert.rejects(run(alice, null, () => deleteAccount(db, alice)));
});

test('visit measurement never receives private links or parameters', () => {
 const base = 'https://site.test';
 for (const path of ['/compartilhar/segredo', '/convite?token=x', '/redefinir-senha?token=x', '/dashboard', '/dashboard/trips/1']) assert.equal(publicVisitUrl(base + path), null, path);
 assert.equal(publicVisitUrl(base + '/roteiros/roma?utm_source=ig&email=a@b.c#x'), base + '/roteiros/roma?utm_source=ig');
 assert.equal(publicVisitUrl(base + '/passaporte?p=BRJP'), base + '/passaporte');
});
