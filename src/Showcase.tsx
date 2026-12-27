import { useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { github, hosted, projects, type Project } from "./projects";
import "./projects.css";

const asset = (file: string) => import.meta.env.BASE_URL + "projects/" + file;

function Tags({ project }: { project: Project }) {
  return <div className="tags">{project.tags.map(tag => <small key={tag}>{tag}</small>)}</div>;
}

function Gallery({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const [file, alt] = project.images[index];
  const count = project.images.length;
  const step = (n: number) => setIndex(i => (i + n + count) % count);
  const controls = count > 1 && (
    <div className="gallery-controls">
      <button onClick={() => step(-1)} aria-label="Previous image"><ChevronLeft /></button>
      <small aria-live="polite">{index + 1} / {count}</small>
      <button onClick={() => step(1)} aria-label="Next image"><ChevronRight /></button>
    </div>
  );
  return (
    <>
      <div className="preview">
        <button className="expand" onClick={() => modal.current?.showModal()} aria-label={"Enlarge " + project.name}>
          <img src={asset(file)} alt={alt} loading="lazy" />
          <i><Maximize2 /></i>
        </button>
        {controls}
      </div>
      <dialog className="lightbox" ref={modal} aria-label={project.name}
        onClick={e => { if (e.target === modal.current) modal.current.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}>
        <div className="lightbar">
          <strong>{project.name}</strong>
          {controls}
          <button onClick={() => modal.current?.close()} aria-label="Close preview"><X /></button>
        </div>
        <img src={asset(file)} alt={alt} />
      </dialog>
    </>
  );
}

function Details({ project }: { project: Project }) {
  return (
    <div className="details">
      <Gallery project={project} />
      <div className="story">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <Tags project={project} />
        <a className="visit" href={project.url} target="_blank" rel="noopener noreferrer">
          {project.category === "Live" ? "Visit site" : "View on GitHub"} <ArrowUpRight />
        </a>
      </div>
    </div>
  );
}

const categories = ["All", "Web", "Games", "Systems"] as const;
export function Projects() {
  const [filter, setFilter] = useState<typeof categories[number]>("All");
  const [selected, setSelected] = useState(projects[0]);
  const list = projects.filter(p => filter === "All" || p.category === filter);
  return (
    <>
      <section id="projects">
        <h2>Live projects<span>.</span></h2>
        {hosted.map(p => <Details key={p.url} project={p} />)}
      </section>
      <section id="github-projects">
        <div className="heading">
          <h2>GitHub projects<span>.</span></h2>
          <a href={github}>GitHub <ArrowUpRight /></a>
        </div>
        <div className="categories" role="group" aria-label="Filter projects">
          {categories.map(cat =>
            <button key={cat} aria-pressed={filter === cat} onClick={() => {
              setFilter(cat);
              if (cat !== "All" && selected.category !== cat) setSelected(projects.find(p => p.category === cat)!);
            }}>{cat}<small>{cat === "All" ? projects.length : projects.filter(p => p.category === cat).length}</small></button>
          )}
        </div>
        <div className="directory" style={{ "--rows": list.length } as React.CSSProperties}>
          {list.map(p => (
            <div className="entry" key={p.url}>
              <button className="choose" aria-pressed={selected === p}
                onClick={event => {
                  const row = event.currentTarget;
                  setSelected(p);
                  if (window.matchMedia("(max-width: 800px)").matches)
                    requestAnimationFrame(() => row.scrollIntoView({ block: "start" }));
                }}>
                <img src={asset(p.images[0][0])} alt="" loading="lazy" />
                {p.name}
                <ArrowRight />
              </button>
              {selected === p && <Details project={p} />}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
