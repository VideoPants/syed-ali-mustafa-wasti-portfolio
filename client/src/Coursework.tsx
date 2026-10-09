import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useMotionEnabled } from "./MotionPreference";
import { ChevronDown, Search, X } from "lucide-react";
import courses from "./courses.json";
import { courseTags } from "./courseTags";

const relevantCodes = new Set([
  "GCIS 124", "ISTE 230", "ISTE 240", "ISTE 340", "ISTE 430",
  "ISTE 470", "NSSA 221", "CSEC 140", "STAT 145", "ISTE 438",
  "ISTE 500", "NSSA 220"
]);
const scopes = ["Relevant", "All courses", "Completed", "In progress"] as const;
type Scope = typeof scopes[number];
const subjectNames: Record<string, string> = {
  "Computing & IT Core": "Computing & IT",
  "Math & Science": "Math & science",
  "General Education": "General education",
  "Other": "Professional development",
  "Currently taking (Fall 2026)": "Current studies"
};

function CourseEntry({ course, onTagClick }: { course: typeof courses[number]; onTagClick: (tag: string) => void }) {
  const [open, setOpen] = useState(false);
  const [allTopics, setAllTopics] = useState(false);
  const reduced = !useMotionEnabled();
  const id = course.code.replace(" ", "-").toLowerCase();
  const tags = courseTags[course.code];
  const topics = allTopics ? tags.topics : tags.topics.slice(0, 5);
  return <article className="course-entry" data-testid={`course-${id}`}>
    <div className="course-meta">
      <span className="course-code">{course.code}</span>
      <span className={`course-status ${course.status === "In progress" ? "in-progress" : ""}`}>
        <i aria-hidden="true"/>{course.status}
      </span>
    </div>
    <h3>{course.title}</h3>
    <button className="course-type-tag" onClick={() => onTagClick(tags.type)}
      aria-label={`Find ${tags.type} courses`} data-testid={`course-type-${id}`}>
      {tags.type}
    </button>
    <p className="course-summary">{course.summary}</p>
    <div className="course-tag-groups">
      {tags.technologies.length > 0 && <div className="course-tag-group">
        <span className="course-tag-label">LANGUAGES & TECHNOLOGIES</span>
        <div className="course-keywords">{tags.technologies.map(tag => <button key={tag} className="technology-tag"
          onClick={() => onTagClick(tag)} aria-label={`Find courses tagged ${tag}`}>{tag}</button>)}</div>
      </div>}
      <div className="course-tag-group">
        <span className="course-tag-label">TOPICS {course.status === "In progress" ? "IN PROGRESS" : "COVERED"}</span>
        <div className="course-keywords">{topics.map(tag => <button key={tag} onClick={() => onTagClick(tag)}
          aria-label={`Find courses tagged ${tag}`}>{tag}</button>)}
          {tags.topics.length > 5 && <button className="more-topics" onClick={() => setAllTopics(!allTopics)}
            aria-expanded={allTopics} aria-label={`${allTopics ? "Show fewer" : "Show all"} topics for ${course.code}`}
            data-testid={`course-topics-${id}`}>
            {allTopics ? "Fewer topics" : `+${tags.topics.length - 5} topics`}
          </button>}
        </div>
      </div>
    </div>
    <div className="course-entry-bottom">
      <span>{subjectNames[course.group]}</span>
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={`description-${id}`}
        aria-label={`${open ? "Hide" : "Read"} description for ${course.code}`}
        data-testid={`course-details-${id}`}>
        {open ? "Less" : "Course description"}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: reduced ? 0 : .2 }}>
          <ChevronDown size={15}/>
        </motion.span>
      </button>
    </div>
    <AnimatePresence initial={false}>
      {open && <motion.div id={`description-${id}`} className="course-description"
        initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : .25 }}>
        <div><span className="course-description-label">CATALOG DESCRIPTION</span><p>{course.description}</p>
          {course.code === "NSSA 102" && <p className="course-catalog-note">The original title and description are retained as taken. The current catalog retitles this course “Artificial Intelligence & Contemporary Computing”.</p>}
        </div>
      </motion.div>}
    </AnimatePresence>
  </article>;
}

export default function Coursework() {
  const [scope, setScope] = useState<Scope>("Relevant");
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("All subjects");
  const [tagFilter, setTagFilter] = useState("");
  const reduced = !useMotionEnabled();
  const counts: Record<Scope, number> = {
    "Relevant": courses.filter(c => relevantCodes.has(c.code)).length,
    "All courses": courses.length,
    "Completed": courses.filter(c => c.status === "Completed").length,
    "In progress": courses.filter(c => c.status === "In progress").length
  };
  const visible = courses.filter(course => {
    const inScope = scope === "All courses" || (scope === "Relevant"
      ? relevantCodes.has(course.code) : course.status === scope);
    const inSubject = subject === "All subjects" || course.group === subject;
    const tags = courseTags[course.code];
    const keywords = [tags.type, ...tags.technologies, ...tags.topics];
    const text = `${course.code} ${course.title} ${course.summary} ${course.description} ${keywords.join(" ")}`.toLowerCase();
    const inSearch = query.trim().toLowerCase().split(/\s+/).every(term => text.includes(term));
    const inTag = !tagFilter || keywords.includes(tagFilter);
    return inScope && inSubject && inSearch && inTag;
  });
  const reset = () => { setQuery(""); setSubject("All subjects"); setScope("All courses"); setTagFilter(""); };
  const selectTag = (tag: string) => {
    setTagFilter(tag); setQuery(""); setSubject("All subjects"); setScope("All courses");
  };
  return <section id="coursework" className="coursework-section wrap" aria-labelledby="coursework-title">
    <div className="section-heading">
      <div><span className="section-label">04 / COURSEWORK</span>
        <h2 id="coursework-title">The foundations<br/>behind the work.</h2>
      </div>
      <div className="coursework-intro"><p>Computing, data, systems, and a broader perspective.<br/>Explore the courses shaping my engineering practice.</p>
        <div className="coursework-stats"><span><strong>26</strong> completed courses</span><span><strong>6</strong> in progress</span><span><strong>2</strong> completed co-op terms</span></div>
      </div>
    </div>
    <div className="coursework-toolbar">
      <div className="course-scopes" aria-label="Course status filters">
        {scopes.map(s => <button key={s} aria-pressed={scope === s} onClick={() => setScope(s)}
          data-testid={`courses-filter-${s}`} className={scope === s ? "active" : ""}>
          {scope === s && <motion.span layoutId="course-scope-pill" className="filter-pill"
            transition={reduced?{duration:0}:{ type: "spring", stiffness: 260, damping: 28 }}/>}
          <span className="filter-text">{s}</span><span className="filter-count">{counts[s]}</span>
        </button>)}
      </div>
      <div className="course-search-row">
        <div className="course-search"><Search size={17} aria-hidden="true"/>
          <label htmlFor="course-search" className="sr-only">Search courses by code, title, language, or topic</label>
          <input id="course-search" type="search" value={query} placeholder="Search code, language, technology, or topic..."
            data-testid="course-search" onChange={e => {
              setQuery(e.target.value);
              if (scope === "Relevant" && e.target.value.trim()) setScope("All courses");
            }}/>
          {query && <button onClick={() => setQuery("")} aria-label="Clear course search" data-testid="course-search-clear"><X size={16}/></button>}
        </div>
        <div className="course-subject"><label htmlFor="course-subject" className="sr-only">Filter courses by subject</label>
          <select id="course-subject" value={subject} data-testid="course-subject" onChange={e => {
            setSubject(e.target.value);
            if (scope === "Relevant") setScope("All courses");
          }}>
            <option value="All subjects">All subjects</option>
            {Object.entries(subjectNames).map(([key,label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </div>
      </div>
      <div className="course-tag-help"><span>Click any course tag to explore related courses.</span>
        {tagFilter && <button className="active-topic-filter" onClick={() => setTagFilter("")}
          data-testid="course-tag-clear" aria-label={`Clear tag filter ${tagFilter}`}>
          {tagFilter}<X size={14}/>
        </button>}
      </div>
    </div>
    <div className="course-results-line"><p role="status" aria-live="polite" data-testid="course-results">
      {visible.length} {visible.length === 1 ? "course" : "courses"} shown{scope === "Relevant" ? " · selected for backend, data & systems" : ""}
    </p><span>Current studies: Fall 2026</span></div>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={`${scope}-${subject}`} initial={{opacity:.5}} animate={{opacity:1}}
        exit={{opacity:.5}} transition={{duration:reduced?0:.15}} className="course-list">
        {visible.length ? visible.map(course => <CourseEntry course={course} key={course.code} onTagClick={selectTag}/>)
          : <div className="course-empty"><h3>No courses match these filters.</h3><p>Try a broader topic or view the full course list.</p><button onClick={reset} data-testid="courses-reset">Show all 32 courses <X size={15}/></button></div>}
      </motion.div>
    </AnimatePresence>
    <div className="coursework-footer">
      <p>Catalog descriptions are reproduced from the supplied RIT course list. In-progress courses are kept separate from completed coursework.</p>
      {scope === "Relevant" && <button onClick={() => setScope("All courses")} data-testid="courses-show-all">Explore all 32 courses <ChevronDown size={16}/></button>}
    </div>
  </section>;
}
