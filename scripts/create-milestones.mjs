#!/usr/bin/env node
// Use only with an authorized GitHub CLI session. No secrets are stored in this script.
import { execFileSync } from "node:child_process";
const repo = "BytesCrafter/akbai-model";
const phases = [
  {
    "title": "M1 — Model charter, governance & baseline",
    "issue_numbers": [
      1,
      2,
      3,
      4,
      5,
      6,
      30
    ]
  },
  {
    "title": "M2 — Dataset and authoritative knowledge",
    "issue_numbers": [
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      31
    ]
  },
  {
    "title": "M3 — Training, evaluation & model packaging",
    "issue_numbers": [
      14,
      15,
      16,
      17,
      18,
      19
    ]
  },
  {
    "title": "M4 — ERPat secure integration and operations",
    "issue_numbers": [
      20,
      21,
      22,
      23,
      24
    ]
  },
  {
    "title": "M5 — Public release and maintenance",
    "issue_numbers": [
      25,
      26,
      27,
      28
    ]
  }
];
const args = process.argv.slice(2);
const apply = args.includes("--apply");
if (args.some(x => x !== "--apply" && !/^--pr=[1-9]\d*$/.test(x))) throw new Error("Usage: node scripts/create-milestones.mjs [--apply] [--pr=NUMBER]");
const pr = args.find(x => x.startsWith("--pr="));
const prNum = pr ? Number(pr.split("=")[1]) : null;
if (prNum !== null && prNum !== 29) throw new Error("Unexpected documentation pull request #"+prNum);
if (!apply) {
  console.log(JSON.stringify({repo,mode:"dry-run (no network or writes)",phases,documentationPR:prNum},null,2));
  process.exit(0);
}
function gh(...argv) { return JSON.parse(execFileSync("gh",["api",...argv],{encoding:"utf8"})); }
const meta = gh("repos/"+repo);
if (meta.full_name.toLowerCase() !== repo.toLowerCase() || !meta.permissions?.push) throw new Error("Not authorized for the exact repository");
const milestones = gh("--paginate","--slurp","repos/"+repo+"/milestones?state=all&per_page=100").flat();
const endpoints = new Map();
for (const p of phases) {
 const matches = milestones.filter(m => m.title === p.title);
 if (matches.length>1 || matches.some(m=>m.state!=="open")) throw new Error("Ambiguous or closed milestone: "+p.title);
 endpoints.set(p.title,matches[0]??null);
}
// Validate the exact target issues and reject conflicting assignments before any writes.
const tasks=[];
for (const p of phases) {
 for (const n of p.issue_numbers) {
  const issue=gh("repos/"+repo+"/issues/"+n);
  const phase=p.title.slice(0,2);
  const title = issue.title;
  const legacyTitles = {30:"Establish repository agent instructions and GitHub workflow standards",31:"Refine compact-model charter and Phase 1 Philippine ERP compliance dataset"};
  const matchesTitle = n===1 ? title.startsWith("AkbAI Model — master implementation roadmap") : n===30 || n===31 ? title.startsWith("["+phase+"] ") || title === legacyTitles[n] || new RegExp("^AKBAI(?: MODEL)? #"+n+":").test(title) : title.startsWith("["+phase+"] ");
  if (issue.number!==n || issue.pull_request || !matchesTitle) throw new Error("Unexpected issue #"+n);
  if (issue.milestone && issue.milestone.number !== endpoints.get(p.title)?.number) throw new Error("Conflicting milestone on #"+n);
  tasks.push({n,p,issue});
 }
}
if(prNum) {
 const issue=gh("repos/"+repo+"/issues/"+prNum);
 if(issue.number!==29 || !issue.pull_request || !(issue.title.startsWith("Initialize AkbAI Model") || /^AKBAI(?: MODEL)? #31:/.test(issue.title))) throw new Error("Unexpected documentation pull request #"+prNum);
 const p=phases[0]; if(issue.milestone && issue.milestone.number!==endpoints.get(p.title)?.number) throw new Error("Conflicting milestone on PR");
 tasks.push({n:prNum,p,issue});
}
for (const p of phases) {
 if (!endpoints.get(p.title)) endpoints.set(p.title,gh("repos/"+repo+"/milestones","-X","POST","-f","title="+p.title,"-f","description=AkbAI Model implementation roadmap phase"));
}
for (const {n,p} of tasks) {
 const now=gh("repos/"+repo+"/issues/"+n);
 const milestone=endpoints.get(p.title).number;
 if(now.milestone?.number===milestone) continue;
 if(now.milestone) throw new Error("Concurrent change to milestone on #"+n);
 const assigned=gh("repos/"+repo+"/issues/"+n,"-X","PATCH","-F","milestone="+milestone);
 if(assigned.milestone?.number!==milestone) throw new Error("Assignment not verified on #"+n);
}
console.log("Verified "+tasks.length+" assignments across "+phases.length+" milestones.");
