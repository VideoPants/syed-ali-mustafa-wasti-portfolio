import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useMotionEnabled } from "./MotionPreference";
import { ArrowUpRight, ChevronDown, Code2, GitPullRequest, Github, Search, X } from "lucide-react";
import { contributions, githubRepos } from "./githubData";

const kinds = ["All repositories", "Original", "Team project", "Contribution fork"] as const;
const states = ["All activity", "Open", "Merged", "Closed, unmerged", "Committed"] as const;
export default function GitHubWork() {
  const [view, setView] = useState<"Repositories" | "Contributions">("Repositories");
  const [kind, setKind] = useState<typeof kinds[number]>("All repositories");
  const [state, setState] = useState<typeof states[number]>("All activity");
  const [query, setQuery] = useState("");
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const reduced = !useMotionEnabled();
  const terms = query.trim().toLowerCase().split(/\s+/);
  const match = (text: string) => terms.every(t => text.toLowerCase().includes(t));
  const repos = githubRepos.filter(r => (kind === "All repositories" || r.kind === kind) &&
    match(`${r.title} ${r.repo} ${r.category} ${r.kind} ${r.summary} ${r.tags.join(" ")}`));
  const visibleRepos = all || query || kind !== "All repositories" ? repos : repos.slice(0, 6);
  const activity = contributions.filter(c => (state === "All activity" || c.state === state) &&
    match(`${c.title} ${c.original || ""} ${c.repo} ${c.kind} ${c.state} ${c.summary} ${c.tags.join(" ")}`));
  const reset = () => {setKind("All repositories");setState("All activity");setQuery("");setAll(true);};
  return <section id="github-work" className="github-section wrap" aria-labelledby="github-title">
    <div className="section-heading">
      <div><span className="section-label">01B / CODE & CONTRIBUTIONS</span><h2 id="github-title">Beyond the<br/>finished interface.</h2></div>
      <div className="github-intro"><p>Linux integrations, full-stack systems, and the smaller experiments that built the foundations.</p>
        <a href="https://github.com/VideoPants" target="_blank" rel="noopener noreferrer"><Github size={16}/> @VideoPants <ArrowUpRight size={15}/></a>
      </div>
    </div>
    <div className="github-stats">
      <div><strong>{githubRepos.length}</strong><span>code-backed repositories</span></div>
      <div><strong>9</strong><span>public authored PRs</span></div>
      <div><strong>6</strong><span>authored PRs merged</span></div>
      <div><strong>2</strong><span>authored PRs open</span></div>
    </div>
    <div className="github-toolbar">
      <div className="github-view-tabs" aria-label="GitHub collection">
        {(["Repositories","Contributions"] as const).map(v=><button key={v} onClick={()=>{setView(v);setQuery("");setOpen(null);}}
          aria-pressed={view===v} className={view===v?"active":""} data-testid={`github-view-${v}`}>
          {v==="Repositories"?<Code2 size={16}/>:<GitPullRequest size={16}/>}
          {v}<span>{v==="Repositories"?githubRepos.length:contributions.length}</span>
        </button>)}
      </div>
      <div className="github-search-row">
        <div className="course-search"><Search size={17} aria-hidden="true"/><label htmlFor="github-search" className="sr-only">Search GitHub work by name, language, or contribution</label>
          <input id="github-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search code, language, or contribution..." data-testid="github-search"/>
          {query&&<button onClick={()=>setQuery("")} aria-label="Clear GitHub search"><X size={16}/></button>}
        </div>
        <select aria-label={view==="Repositories"?"Filter repository type":"Filter contribution status"} data-testid="github-kind"
          value={view==="Repositories"?kind:state} onChange={e=>view==="Repositories"?setKind(e.target.value as typeof kinds[number]):setState(e.target.value as typeof states[number])}>
          {(view==="Repositories"?kinds:states).map(k=><option key={k} value={k}>{k==="Original"?"Own repositories":k}</option>)}
        </select>
      </div>
    </div>
    <div className="github-results"><p role="status" aria-live="polite" data-testid="github-results">
      {view==="Repositories"?`${visibleRepos.length} of ${repos.length} repositories shown`:`${activity.length} contributions shown`}</p>
      <span>Reviewed 09 Oct 2026 · Status snapshot, not a live feed</span>
    </div>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={view} initial={{opacity:0,y:reduced?0:8}} animate={{opacity:1,y:0}} exit={{opacity:0}}
        transition={{duration:reduced?0:.2}}>
        {view==="Repositories"?<div className="github-repo-grid">
          {visibleRepos.map(r=><article className="github-repo-card" key={r.id} data-testid={`github-repo-${r.id}`}>
            <div className="github-card-meta"><span>{r.category}</span><span className="github-kind-badge">{r.kind==="Original"?"Own repository":r.kind}</span></div>
            <h3>{r.title}</h3><span className="github-repo-name">{r.repo}</span>
            <p>{r.summary} <a href={r.evidence} target="_blank" rel="noopener noreferrer" className="github-evidence">Inspect code <ArrowUpRight size={12}/></a></p>
            <div className="tags">{r.tags.map(t=><span key={t}>{t}</span>)}</div>
            <div className="github-card-footer">
              <a href={`https://github.com/${r.repo}`} target="_blank" rel="noopener noreferrer"><Github size={15}/> Repository <ArrowUpRight size={14}/></a>
              {r.kind!=="Contribution fork"&&<a href={`https://github.com/${r.repo}/commits/?author=VideoPants`} target="_blank" rel="noopener noreferrer">My commits <ArrowUpRight size={14}/></a>}
              {r.note&&<button onClick={()=>setOpen(open===r.id?null:r.id)} aria-expanded={open===r.id} aria-controls={`github-note-${r.id}`} data-testid={`github-note-${r.id}`}>Context <ChevronDown size={15}/></button>}
            </div>
            <AnimatePresence initial={false}>{r.note&&open===r.id&&<motion.div id={`github-note-${r.id}`} className="github-context"
              initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:reduced?0:.2}}>
              <p>{r.note} <a href={r.evidence} target="_blank" rel="noopener noreferrer">View evidence <ArrowUpRight size={12}/></a></p>
            </motion.div>}</AnimatePresence>
          </article>)}
        </div>:<div className="github-activity-list">
          {activity.map(c=><article key={c.id} className="github-activity" data-testid={`github-activity-${c.id}`}>
            <GitPullRequest size={20} className="github-activity-icon" aria-hidden="true"/>
            <div className="github-activity-main">
              <div className="github-activity-meta"><span>{c.repo}</span><span>{c.date}</span><span className={`github-state state-${c.state==="Merged"?"merged":c.state==="Open"?"open":c.state==="Committed"?"committed":"closed"}`}>{c.state}</span></div>
              <h3><a href={c.url} target="_blank" rel="noopener noreferrer">{c.title}<ArrowUpRight size={16}/></a></h3>
              <span className="github-authorship">{c.kind}{c.original?` · Original title: “${c.original}”`:""}</span>
              <p>{c.summary} <a href={c.url} target="_blank" rel="noopener noreferrer" className="github-evidence">View {c.kind==="Authored PR"||c.kind==="Merged teammate PR"?"pull request":"commit"} <ArrowUpRight size={12}/></a></p>
              <div className="tags">{c.tags.map(t=><span key={t}>{t}</span>)}</div>
            </div>
          </article>)}
        </div>}
        {(view==="Repositories"?!visibleRepos.length:!activity.length)&&<div className="course-empty"><h3>No matches in this collection.</h3><p>Try another language, project name, or filter.</p><button onClick={reset} data-testid="github-reset">Reset filters <X size={15}/></button></div>}
      </motion.div>
    </AnimatePresence>
    {view==="Repositories"&&!all&&!query&&kind==="All repositories"&&<button className="github-show-all" onClick={()=>setAll(true)} data-testid="github-show-all">Explore all {githubRepos.length} repositories <ChevronDown size={16}/></button>}
    {view==="Repositories"&&all&&!query&&kind==="All repositories"&&<button className="github-show-all" onClick={()=>setAll(false)} data-testid="github-show-less">Show highlighted repositories <ChevronDown size={16}/></button>}
    <div className="github-scope-note"><p>Public code only. Private repositories and an empty repository are excluded. Forks, team projects, ports, and learning exercises are identified explicitly; a closed PR is not counted as merged.</p>
      <p>The contribution collection includes all nine public authored PRs found, two grouped direct-commit highlights, and one teammate PR I merged. Repository history links cover additional commits.</p>
      <a href="https://github.com/VideoPants?tab=overview" target="_blank" rel="noopener noreferrer">Explore public contribution history <ArrowUpRight size={14}/></a>
    </div>
  </section>;
}
