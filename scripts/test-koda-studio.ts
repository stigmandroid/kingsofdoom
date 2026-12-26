/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * scripts/test-koda-studio.ts
 *
 * Responsabilidade:
 * Validar a projeção de dados e a renderização dos cards do Studio da KODA.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import assert from "node:assert/strict";
import { createStudioLookup, normalizeStudioTag, projectStudioData } from "../lib/koda/studio-data";
import { renderLiveCard } from "../components/koda/landing/live-card";

async function main() {
  const tag = "#P2G8V9LQ";
  const profile = { tag, name: "<script>alert(1)</script>", townHallLevel: 19, trophies: 5012, leagueTier: {name: "Titan I"},
    currentLeagueGroupTag: "#9Y9JCQU", currentLeagueSeasonId: 123, troops: [{name:"Unicorn", level:9,maxLevel:10,village:"home"}],
    heroes:[{name:"Hero",level:90,maxLevel:100,village:"home"}], internalSecret:"never-return" };
  const arsenal = projectStudioData("arsenal", tag, profile);
  assert.equal(arsenal.units?.troops[0].level,9);
  assert(!JSON.stringify(arsenal).includes("never-return"));
  assert(!("spells" in arsenal.units!));
  const clan = projectStudioData("clan", tag, {tag,name:"Clan test",members:1,memberList:[{tag:"#Q8J2P9VL", name:"Player",townHallLevel:18,trophies:122}]});
  assert.equal(clan.members?.[0].townHall,18);
  assert.equal(clan.stats.warLosses,null);
  const rank = projectStudioData("rank",tag,profile,{attackLogs:[{stars:3,destructionPercentage:100,trophies:40}],defenseLogs:[]});
  assert.equal(rank.battles?.attacks?.[0].points,40);
  assert.deepEqual(rank.battles?.defenses,[]);
  assert.equal(projectStudioData("rank",tag,profile).battles?.attacks,null);
  const legend = projectStudioData("rank",tag,{...profile,currentLeagueGroupTag:"#0"},{items:[{battleType:"legend",attack:true,stars:2},{battleType:"normal",attack:true,stars:3},{battleType:"legend",attack:false,stars:1}]});
  assert.equal(legend.battles?.source,"legendRecent");
  assert.equal(legend.battles?.attacks?.length,1);
  assert.equal(legend.battles?.attacks?.[0].points,null);
  assert.equal(legend.battles?.defenses?.length,1);
  for(const locale of ["pt-BR","en","es"] as const) {
    for(const card of [arsenal,clan,rank,legend]) {
      const html=renderLiveCard(card,locale,"");
      assert(html.includes(tag));
      assert(!html.includes("<script>"));
      assert(!html.includes("Ragnarok"));
      assert(html.includes("Kings of Doom Assistant"));
    }
  }
  assert.equal(normalizeStudioTag("p2g8v9lq"),tag);
  assert.equal(normalizeStudioTag("#AA0"),null);
  let calls=0;
  const fetcher: typeof fetch = async (url, init) => {
    calls++;
    assert(String(url).startsWith("https://api.clashofclans.com/v1/"));
    assert.equal(new Headers(init?.headers).get("Authorization"),"Bearer test-secret");
    return Response.json(String(url).includes("leaguegroup") ? {attackLogs:[{stars:3,trophies:40}]} : profile);
  };
  const lookup=createStudioLookup(fetcher);
  const [a,b]=await Promise.all([lookup("rank",tag,"test-secret"),lookup("rank",tag,"test-secret")]);
  assert.equal(a,b); assert.equal(calls,2);
  await lookup("rank",tag,"test-secret"); assert.equal(calls,2);
  await assert.rejects(lookup("rank","#INVALID","test-secret"),/invalid/);
  await assert.rejects(lookup("rank",tag,""),/unavailable/);
  const fail=createStudioLookup(async()=>new Response("",{status:404}));
  await assert.rejects(fail("clan",tag,"x"),/not_found/);
  const secondaryFail=createStudioLookup(async(url)=>String(url).includes("leaguegroup")?new Response("",{status:503}):Response.json(profile));
  assert.equal((await secondaryFail("rank",tag,"x")).battles?.attacks,null);
  const budget=createStudioLookup(async(url)=>Response.json({...profile,tag:decodeURIComponent(String(url).split("/").pop()!)}));
  for(let i=0;i<25;i++) await budget("arsenal","#P"+i.toString(2).replace(/1/g,"2").padStart(5,"0"),"x");
  await assert.rejects(budget("arsenal","#PYYYY","x"),/busy/);
  console.log("KODA_STUDIO_DATA_OK (public fixtures, null semantics, escaping, cache, budget)");
}
main().catch(error=>{console.error(error);process.exitCode=1;});
