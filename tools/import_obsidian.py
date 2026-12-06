#!/usr/bin/env python3
"""Local Learning Hub -> Obsidian importer. No network access."""
import argparse, hashlib, json, os, re, tempfile, time
from pathlib import Path
from urllib.parse import urlsplit
from datetime import datetime
from import_learning_events import validate_event, digest as event_digest, note_path as learning_note_path, note_title, property_value

PREFIX = "05-knowledge/learning"
PATTERN = re.compile(r"ai-learning-obsidian(?: \(\d+\)|-\d+)?\.json$")
ID = re.compile(r"[a-z0-9][a-z0-9-]{0,63}")
COURSE = re.compile(r"[CIAMB]\d{2}")
MAX = 10_000_000
LEVELS = ["未評估","已接觸","能辨識","能解釋","能應用","能遷移"]

def check(ok, msg):
    if not ok: raise ValueError(msg)

def txt(v, limit=20000):
    check(isinstance(v,str) and len(v)<=limit and not re.search(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]",v),"Invalid text")
    return v

def url(v, lesson=False):
    v=txt(v,2000); p=urlsplit(v)
    check(p.scheme in ("http","https") and p.hostname and not p.username and not p.password and not any(c.isspace() or c in '<>"\\' for c in v),"Invalid URL")
    if lesson: check(p.scheme=="https" and p.hostname=="evavesun.github.io" and p.path.startswith("/ipas-ai-learning/"),"Invalid lesson origin")
    return v

def fm(d):
    return "---\n"+"".join(f"{k}: {json.dumps(v,ensure_ascii=False)}\n" for k,v in d.items())+"---\n\n"

def md(v):
    return re.sub(r"([\\\x60*_{}\[\]<>#|])",r"\\\1",txt(v))

def canonical(v):
    return json.dumps(v,ensure_ascii=False,sort_keys=True,separators=(",",":")).encode()

def sha(v): return hashlib.sha256(v).hexdigest()

def note_link(rel,label=None):
    return "[["+PREFIX+"/"+rel.removesuffix(".md")+("|"+md(label) if label else "")+"]]"

def plan(payload):
    check(isinstance(payload,dict) and payload.get("format")=="ai-learning-obsidian" and payload.get("schema_version")==1,"Unsupported export")
    topics=payload.get("topics"); edges=payload.get("edges")
    check(isinstance(topics,list) and len(topics)<=1000 and isinstance(edges,list) and len(edges)<=10000,"Invalid catalog")
    by={}; courses={}; refs={}; notes={}
    def ref(u):
        u=url(u); rid=sha(u.encode())[:24]; rel=f"reference/source-{rid}.md"
        refs[rel]=fm({"type":"reference","url":u,"tags":["ai-learning","reference"]})+"# 參考來源\n\n[開啟來源](<"+u+">)\n"
        return rel
    for t in topics:
        check(isinstance(t,dict),"Invalid topic")
        i=txt(t.get("id"),64); c=txt(t.get("course"),3)
        check(ID.fullmatch(i) and i not in by and COURSE.fullmatch(c),"Invalid or duplicate ID")
        for k in ("title","tags","question","summary","formula","date","course_title"): txt(t.get(k))
        check(re.fullmatch(r"\d{4}-\d{2}-\d{2}",t["date"]),"Invalid date"); datetime.fromisoformat(t["date"])
        url(t.get("lesson"),True)
        check(isinstance(t.get("history"),list) and len(t["history"])<=1000,"Invalid history")
        for h in t["history"]:
            check(isinstance(h,dict),"Invalid history entry"); txt(h.get("question")); txt(h.get("date"),50); txt(h.get("kind","研究問題"),100)
        check(isinstance(t.get("references"),list) and len(t["references"])<=100,"Invalid references")
        for u in t["references"]: ref(u)
        if "mastery" in t: check(type(t["mastery"]) is int and 0<=t["mastery"]<=5,"Invalid mastery")
        by[i]=t; courses.setdefault(c,[]).append(t)
    for e in edges:
        check(isinstance(e,list) and len(e)==3 and e[0] in by and e[1] in by,"Invalid edge"); txt(e[2],100)
    for i,t in by.items():
        c=t["course"]; rel=f"concepts/{c}/{i}.md"
        related=[]
        for a,b,k in edges:
            if i in (a,b):
                o=by[b if a==i else a]; related.append("- "+note_link(f'concepts/{o["course"]}/{o["id"]}.md',o["title"])+" — "+md(k))
        props={"type":"ai-learning-concept","topic_id":i,"course_id":c,"date":t["date"],"tags":["ai-learning","concept"],"lesson":t["lesson"]}
        if "mastery" in t: props["mastery"]=LEVELS[t["mastery"]]
        body="# "+md(t["title"])+"\n\n課程："+note_link(f"courses/{c}.md",t["course_title"])+"\n\n## 研究問題\n\n"+md(t["question"])+"\n\n## 核心原理\n\n"+md(t["summary"])+"\n\n## 公式\n\n"+md(t["formula"] or "—")+"\n\n## 關鍵字\n\n"+md(t["tags"])+"\n\n## 研究歷程\n\n"+"\n".join("- "+md(h["date"])+ "："+md(h["question"]) for h in t["history"])+"\n\n## 關聯理論\n\n"+"\n".join(related)+"\n\n## 參考來源\n\n"+"\n".join("- "+note_link(ref(u)) for u in t["references"])+"\n\n## 互動教材\n\n[開啟完整圖表、模擬器與教學](<"+t["lesson"]+">)\n"
        notes[rel]=fm(props)+body
    for c,ts in courses.items():
        notes[f"courses/{c}.md"]=fm({"type":"ai-learning-course","course_id":c,"tags":["ai-learning","course"]})+"# "+md(c+" "+ts[0]["course_title"])+"\n\n"+"\n".join("- "+note_link(f'concepts/{c}/{t["id"]}.md',t["title"]) for t in ts)+"\n"
    if "research" in payload:
        r=payload["research"]; check(isinstance(r,dict) and r.get("schema_version")==1 and isinstance(r.get("events"),list) and len(r["events"])<=1000,"Invalid private events")
        seen={}
        for e in r["events"]:
            e=validate_event(e)
            check(isinstance(e,dict),"Invalid event"); i=txt(e.get("event_id"),84); c=txt(e.get("course_id"),3)
            check(re.fullmatch(r"lr-[A-Za-z0-9_-]{8,80}",i) and COURSE.fullmatch(c),"Invalid event ID")
            check(i not in seen or seen[i]==e,"Conflicting event"); seen[i]=e
            q=txt(e.get("research_question")); ts=txt(e.get("searched_at"),50); datetime.fromisoformat(ts.replace("Z","+00:00"))
            keys=e.get("search_keywords"); urls=e.get("reference_urls")
            check(isinstance(keys,list) and len(keys)<=20 and isinstance(urls,list) and len(urls)<=20,"Invalid event lists")
            for x in keys: txt(x,200)
            src=url(e.get("source_course_url")); source=txt(e.get("source_course"),200)
            if c not in courses and f"courses/{c}.md" not in notes: notes[f"courses/{c}.md"]=fm({"type":"ai-learning-course","course_id":c})+"# "+md(source)+"\n\n[課程來源](<"+src+">)\n"
            rel=learning_note_path(e).removeprefix(PREFIX+"/") if e['schema_version']==2 else f"research-events/{c}/{i}/{note_title(q)}.md"
            notes[rel]=fm({"type":"learning-search-event","title":q,**e,"source_event_sha256":event_digest(e),"tags":["ai-learning","research"]})+"# "+md(q)+"\n\n課程："+note_link(f"courses/{c}.md",source)+"\n\n關鍵字："+md("、".join(keys))+"\n\n## 原始筆記\n\n"+md(txt(e.get("notes","")))+"\n\n## 參考來源\n\n"+"\n".join("- "+note_link(ref(u)) for u in urls)+"\n"
    notes.update(refs)
    return notes

def safe(root,rel):
    p=root/rel
    for x in [p,*p.parents]:
        if x==root: break
        check(not x.is_symlink(),"Symbolic link refused")
    return p

def import_one(path,root,dry=False):
    check(path.stat().st_size<=MAX,"File too large")
    notes=plan(json.loads(path.read_text(encoding="utf-8-sig")))
    # A generated digest lets us replace only unchanged generated notes.
    # Manually edited files are never overwritten; a separate conflict copy is created.
    counts={"new":0,"updated":0,"unchanged":0,"conflicts":0}
    for rel,body in notes.items():
        p=safe(root,rel); content=body+"\n<!-- ai-learning-generated-sha256: "+sha(body.encode())+" -->\n"
        if p.exists():
            prev=p.read_text(encoding="utf-8")
            identity=re.search(r'^source_event_sha256: "([0-9a-f]{64})"$',body,re.M)
            if identity and property_value(p,'source_event_sha256')==identity[1]: counts['unchanged']+=1; continue
            if prev==content: counts["unchanged"]+=1; continue
            rest,sep,marker=prev.rpartition("\n<!-- ai-learning-generated-sha256: ")
            m=re.fullmatch(r"([0-9a-f]{64}) -->\n",marker)
            if not sep or not m or m[1]!=sha(rest.encode()):
                counts["conflicts"]+=1; p=safe(root,"_review/"+rel.removesuffix(".md")+"-"+sha(body.encode())[:12]+".md")
                if p.exists(): continue
            else: counts["updated"]+=1
        else: counts["new"]+=1
        if not dry:
            p.parent.mkdir(parents=True,exist_ok=True)
            fd,tmp=tempfile.mkstemp(dir=p.parent,prefix=".learning-")
            try:
                with os.fdopen(fd,"w",encoding="utf-8") as f: f.write(content)
                os.replace(tmp,p)
            finally:
                if os.path.exists(tmp): os.unlink(tmp)
    return counts

def main():
    ap=argparse.ArgumentParser(); ap.add_argument("--target",type=Path,required=True); ap.add_argument("--downloads",type=Path,default=Path.home()/"Downloads"); ap.add_argument("--state",type=Path,required=True); ap.add_argument("--dry-run",action="store_true"); ap.add_argument("--file",type=Path); a=ap.parse_args()
    root=a.target.resolve(strict=True)
    check(root.is_dir() and root.name=="learning" and root.parent.name=="05-knowledge" and (root.parent.parent/".obsidian").is_dir(),"Target must be existing Vault/05-knowledge/learning")
    a.state.mkdir(parents=True,exist_ok=True)
    ledger=a.state/"processed.json"
    done=json.loads(ledger.read_text()) if ledger.exists() else {}
    paths=[a.file] if a.file else sorted(p for p in a.downloads.iterdir() if PATTERN.fullmatch(p.name) and p.is_file() and not p.is_symlink())
    for p in paths:
        try:
            if not a.file and time.time()-p.stat().st_mtime<3: continue
            check(p.stat().st_size<=MAX,"File too large")
            digest=sha(p.read_bytes())
            if not a.dry_run and not a.file and digest in done: continue
            result=import_one(p,root,a.dry_run)
            print(datetime.now().isoformat(timespec="seconds"),p.name,result,flush=True)
            if not a.dry_run:
                done[digest]=datetime.now().isoformat()
                tmp=ledger.with_suffix(".tmp"); tmp.write_text(json.dumps(done),encoding="utf-8"); os.replace(tmp,ledger)
        except Exception as e:
            print("IMPORT ERROR",p.name,str(e),flush=True)
            if a.file: raise
if __name__=="__main__": main()
