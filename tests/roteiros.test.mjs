import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';
import { ROTEIROS } from '../lib/content/roteiros.ts';
import { stat } from 'node:fs/promises';
import { fotoSlugs, photosOf, dayPhoto } from '../lib/content/fotos.ts';
import { QUESTIONS, quizResult } from '../lib/content/quiz.ts';
import { CONTINENTS, encodePassport, parsePassport, passportStats } from '../lib/content/passaporte.ts';
import { roteiroToTrip } from '../lib/content/roteiro-trip.ts';
import { persistTripImport } from '../lib/trip-import.ts';
import { COUNTRY_CODES } from '../lib/countries.ts';
import { safeNext, jsonLd } from '../lib/site.ts';

test('every itinerary is complete, references real places and has credited photos',()=>{
 assert.equal(new Set(ROTEIROS.map(r=>r.slug)).size,ROTEIROS.length);
 assert.deepEqual([...fotoSlugs].sort(),ROTEIROS.map(r=>r.slug).sort());
 for(const r of ROTEIROS){
  assert.match(r.title,new RegExp(`${r.days.length} dias`),r.slug);
  assert.ok(r.summary.length<=240&&r.tips.length>=3&&r.faq.length>=2,r.slug);
  const used=new Set(r.days.flatMap(d=>d.stops.map(s=>s[3])).filter(i=>i!==undefined));
  assert.deepEqual([...used].sort(),r.places.map((_,i)=>i),r.slug+' places');
 }
});
test('every photo exists, is light and carries author, free licence and source',async()=>{
 const all=ROTEIROS.flatMap(r=>photosOf(r.slug));
 assert.equal(new Set(all.map(f=>f.source)).size,all.length,'repeated photo');
 for(const f of all){
  assert.ok(f.alt&&f.author&&f.width&&f.height,f.file);
  assert.match(f.license,/^(CC0|CC BY(-SA)? \d\.\d|Domínio público)/,f.file);
  assert.match(f.source,/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,f.file);
  if(f.license.startsWith('CC BY'))assert.match(f.licenseUrl,/^https:\/\/creativecommons\.org\/licenses\//,f.file);
  const {size}=await stat(new URL('../public/fotos/'+f.file,import.meta.url));assert.ok(size>15000&&size<450000,f.file+' '+size);
 }
 for(const r of ROTEIROS)assert.equal(dayPhoto(r.slug,r.days.length),null,r.slug);
});
test('quiz honours the chosen region and can reach every destination',()=>{
 const seen=new Set();
 const walk=a=>{if(a.length<QUESTIONS.length)return QUESTIONS[a.length].options.forEach((_,i)=>walk([...a,i]));
  const slug=quizResult(a);seen.add(slug);assert.equal(ROTEIROS.find(r=>r.slug===slug).zone,QUESTIONS[2].options[a[2]].zone);};
 walk([]);assert.deepEqual(ROTEIROS.map(r=>r.slug).filter(s=>!seen.has(s)),[]);
});
test('passport covers the 195 countries once and ignores tampered input',()=>{
 assert.deepEqual(CONTINENTS.flatMap(([,c])=>c).sort(),[...COUNTRY_CODES].sort());
 assert.deepEqual(parsePassport('ptBRbr<script>XX'),['BR','PT']);
 assert.deepEqual(parsePassport(['BR']),[]);
 const all=encodePassport(COUNTRY_CODES);assert.equal(parsePassport(all).length,195);
 assert.equal(passportStats(parsePassport(all)).percent,'100');assert.equal(passportStats(['BR']).percent,'menos de 1');assert.equal(passportStats([]).percent,'0');
});
test('login return path stays inside the site and JSON-LD cannot close its script tag',()=>{
 assert.equal(safeNext('/roteiros/roma#usar'),'/roteiros/roma#usar');
 for(const bad of ['https://evil.test','//evil.test','/\\evil.test','/%09/evil test','javascript:alert(1)',['/a'],undefined])assert.equal(safeNext(bad),'',String(bad));
 assert.ok(!jsonLd({x:'</script>'}).__html.includes('</script'));
});
test('every itinerary saves into a real schema under RLS with dates, links and packing list',async()=>{
 const db=new PGlite();
 try{
  await db.exec(`create schema neon_auth;create table neon_auth."user"(id text primary key,name text,email text,"emailVerified" boolean);insert into neon_auth."user" values('traveler','T','t@example.invalid',true)`);
  for(const f of (await readdir('db/migrations')).sort())await db.exec(await readFile('db/migrations/'+f,'utf8'));
  for(const r of ROTEIROS){
   await db.exec("begin;set local role nabagagem_app;select set_config('app.user_id','traveler',true)");
   const trip=await persistTripImport(db,'traveler',roteiroToTrip(r,'2027-02-27'));await db.exec('commit');
   const {rows:[n]}=await db.query('select (select count(*)::int from trip_events where trip_id=$1) e,(select count(*)::int from trip_events where trip_id=$1 and location_id is not null) linked,(select count(*)::int from trip_checklist_items where trip_id=$1) c,(select (end_date-start_date)+1 from trips where id=$1) d,(select is_public from trips where id=$1) pub',[trip.id]);
   const stops=r.days.flatMap(d=>d.stops);
   assert.deepEqual(n,{e:stops.length,linked:stops.filter(s=>s[3]!==undefined).length,c:r.packing.length,d:r.days.length,pub:false},r.slug);
  }
 }finally{await db.close();}
});
