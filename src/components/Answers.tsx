'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';
import { useApp } from '@/lib/app-context';
import {
  DIRECTIONS, LINUX_LABS, NETWORK_LABS, PROJECTS, SITE, SKILLS, WORKFLOWS,
  type AnswerKey, type Lab,
} from '@/lib/content';
import Shot from './Shot';
import Words from './Words';

const fd = (s: number) => ({ '--fd': `${s}s` }) as CSSProperties;

function Tags({ items, cls = '' }: { items: ReactNode[]; cls?: string }) {
  return (
    <div className="tags">
      {items.map((x, i) => <span key={i} className={`tg ${cls}`}>{x}</span>)}
    </div>
  );
}

function Status({ cls, children }: { cls: string; children: ReactNode }) {
  return <span className={`st ${cls}`}>{children}</span>;
}

function Gallery({ shots, alt }: { shots: string[]; alt: string }) {
  if (!shots.length) return null;
  return (
    <div className="gal">
      {shots.map((s) => <img key={s} src={s} alt={alt} loading="lazy" />)}
    </div>
  );
}

function Accordion({ title, i, children }: { title: string; i: number; children: ReactNode }) {
  return (
    <details className="lab fade" style={fd(0.5 + i * 0.1)}>
      <summary><span className="lt">{title}</span></summary>
      <div className="lb">{children}</div>
    </details>
  );
}

function LabCard({ i, lab, status, objective, tagLabel, note, links }: {
  i: number; lab: Lab; status: ReactNode; objective: string; tagLabel: string; note: string;
  links?: ReactNode[];
}) {
  return (
    <details className="lab fade" style={fd(0.4 + i * 0.07)}>
      <summary>
        <span className="ln">{String(i + 1).padStart(2, '0')}</span>
        <span className="lt">{lab.title}{lab.meta && <small>{lab.meta}</small>}</span>
        {status}
      </summary>
      <div className="lb">
        <p>{objective}</p>
        <p className="lh">{tagLabel}</p>
        <Tags items={links ?? lab.tags} />
        <Gallery shots={lab.shots} alt={lab.title} />
        <p className="note">{note}</p>
      </div>
    </details>
  );
}

function AboutAnswer() {
  const { m } = useApp();
  const a = m.about;
  return (
    <>
      <p className="a"><Words text={a.h} /></p>
      {a.p.map((p, i) => <p key={i} className="pp fade" style={fd(0.4 + i * 0.12)}>{p}</p>)}
      <Tags items={a.pr} />
      <div className="labs">
        <Accordion title={a.itH} i={0}><p>{a.itD}</p><Tags items={a.it} /></Accordion>
        <Accordion title={a.eduH} i={1}>
          {a.edu.map((x, i) => <p key={i} style={i === 0 ? { color: 'var(--hi)', fontWeight: 600 } : undefined}>{x}</p>)}
        </Accordion>
        <Accordion title={a.carH} i={2}><p>{a.car}</p></Accordion>
      </div>
    </>
  );
}

function ExpertiseAnswer() {
  const { m } = useApp();
  const cls = ['primary', 'practical', 'learning'];
  return (
    <>
      <p className="a"><Words text={m.exp.h} /></p>
      {DIRECTIONS.map((d, i) => {
        const x = m.exp.d[i];
        return (
          <article key={d.n} className="dir fade" style={fd(0.5 + i * 0.15)}>
            <div className="dh"><span className="ln">{d.n}</span><h3>{x.t}</h3><Status cls={cls[i]}>{x.st}</Status></div>
            <p className="pp">{x.d}</p>
            <Tags items={d.tags} />
          </article>
        );
      })}
    </>
  );
}

function SkillsAnswer() {
  const { m } = useApp();
  const legend: [string, string][] = [['p', m.ui.primary], ['k', m.ui.practical], ['l', m.ui.learning]];
  return (
    <>
      <p className="a"><Words text={m.skills.h} /></p>
      <div className="legend fade">{legend.map(([l, t]) => <span key={l} className={`tg lv-${l}`}>{t}</span>)}</div>
      {SKILLS.map((cat, i) => (
        <section key={i} className="dir fade" style={fd(0.5 + i * 0.15)}>
          <div className="dh"><h3>{m.skills.cat[i]}</h3></div>
          <div className="tags">{cat.map(([n, l]) => <span key={n} className={`tg lv-${l}`}>{n}</span>)}</div>
        </section>
      ))}
    </>
  );
}

function ProjectsAnswer() {
  const { m } = useApp();
  return (
    <>
      <p className="a"><Words text={m.proj.h} /></p>
      <div className="pjs">
        {PROJECTS.map((p, i) => {
          const x = m.proj.p[i];
          return (
            <article key={p.name} className="pj fade" style={fd(0.5 + i * 0.18)}>
              <Shot src={p.image} name={p.name} />
              <h3><a href={p.live} target="_blank" rel="noopener noreferrer">{p.name}</a></h3>
              <p className="c1">{x.cat}</p>
              <p>{x.ov}</p>
              <p className="lh">{m.ui.features}</p>
              <Tags items={x.f} />
              <p className="lh">{m.ui.tech}</p>
              <Tags items={p.tech} />
              <div className="meta">
                <a href={p.live} target="_blank" rel="noopener noreferrer">{m.ui.live}</a>
                <a href={p.repo} target="_blank" rel="noopener noreferrer">{m.ui.code}</a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

function NetworkAnswer() {
  const { m } = useApp();
  return (
    <>
      <p className="a"><Words text={m.net.h} /></p>
      <p className="sub2">{m.net.s}</p>
      <p className="pp">{m.net.i}</p>
      <div className="labs">
        {NETWORK_LABS.map((lab, i) => (
          <LabCard key={lab.title} i={i} lab={lab} status={<Status cls="inprog">{m.ui.inprog}</Status>}
            objective={m.net.o[i]} tagLabel={i === 5 ? m.ui.tools : m.ui.topics} note={m.ui.docs} />
        ))}
      </div>
    </>
  );
}

function LinuxAnswer() {
  const { m } = useApp();
  const deployed = PROJECTS.map((p) => (
    <a key={p.name} href={p.live} target="_blank" rel="noopener noreferrer">{p.name}</a>
  ));
  return (
    <>
      <p className="a"><Words text={m.lin.h} /></p>
      <p className="sub2">{m.lin.s}</p>
      <p className="pp">{m.lin.i}</p>
      <div className="labs">
        {LINUX_LABS.map((lab, i) => (
          <LabCard key={lab.title} i={i} lab={lab} status={<Status cls="inprog">{m.ui.inprog}</Status>}
            objective={m.lin.o[i]} tagLabel={m.ui.tools} note={m.ui.docs} />
        ))}
      </div>
      <h3 className="sh"><Words text={m.lin.dh} /></h3>
      <p className="sub2">{m.lin.ds}</p>
      <p className="pp">{m.lin.di}</p>
      <div className="labs">
        {WORKFLOWS.map((w, i) => (
          <LabCard key={w.title} i={i} lab={w} status={<Status cls={w.kind}>{m.lin.ws[i]}</Status>}
            objective={m.lin.w[i]} tagLabel={w.deployed ? m.ui.live : m.ui.tools}
            note={w.deployed ? m.lin.wn : m.ui.docsw} links={w.deployed ? deployed : undefined} />
        ))}
      </div>
    </>
  );
}

function ContactAnswer() {
  const { m } = useApp();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      location.href = `mailto:${SITE.email}`;
    }
  };
  return (
    <>
      <p className="a"><Words text={m.contact.h} /></p>
      <p className="pp fade" style={fd(0.8)}>{m.contact.d}</p>
      <a className="mail fade" style={fd(0.9)} href={`mailto:${SITE.email}`}>{SITE.email}</a>
      <div className="row fade" style={fd(1.1)}>
        <a className="chip p" href={`mailto:${SITE.email}`}>{m.contact.cta}</a>
        <button className="chip" onClick={copy}>{copied ? m.ui.copied : m.ui.copy}</button>
        <a className="chip" href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        {SITE.linkedin && <a className="chip" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
        {SITE.telegram && <a className="chip" href={SITE.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>}
      </div>
      <p className="pp fade" style={fd(1.2)}>{m.contact.loc}</p>
      <p className="foot fade" style={fd(1.3)}>
        {m.contact.f}<br />© 2026 Ahmadjon Karimov. {m.contact.r}
      </p>
    </>
  );
}

export default function Answer({ k }: { k: AnswerKey }) {
  switch (k) {
    case 'about': return <AboutAnswer />;
    case 'exp': return <ExpertiseAnswer />;
    case 'proj': return <ProjectsAnswer />;
    case 'skills': return <SkillsAnswer />;
    case 'net': return <NetworkAnswer />;
    case 'lin': return <LinuxAnswer />;
    case 'contact': return <ContactAnswer />;
  }
}
