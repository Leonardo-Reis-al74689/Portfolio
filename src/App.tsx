import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { ARTIGOS, EU, FERRAMENTAS, FORMATPT, PERCURSO, SPRINT as TSPRINT, TAREFAS, TESE, type Texto } from './conteudo';
import { AREAS, SPRINT, TAREFA, useEstado } from './estado';
import { mundo, passo } from './cena/ligacao';

/* O 3D vem num ficheiro à parte: o texto aparece primeiro. */
const Palco = lazy(() => import('./cena/Palco'));
class Sem3D extends Component<{ children: ReactNode }, { f: boolean }> {
  state = { f: false };
  static getDerivedStateFromError() { return { f: true }; }
  render() { return this.state.f ? null : this.props.children; }
}

/** O scroll diz em que andar se está: entre duas secções, desce-se. */
function useScroll() {
  useEffect(() => {
    const mede = () => {
      const H = innerHeight, s = [...document.querySelectorAll<HTMLElement>('[data-cena]')], c = document.getElementById('contacto')!;
      mundo.alvo = s.slice(1).reduce((a, e) => a + (1 - passo(.12, .92, e.getBoundingClientRect().top / H)), 0);
      mundo.ceuAlvo = mundo.alvo > 5.6 ? passo(.25, .7, c.getBoundingClientRect().top / H) : 0;
    };
    const rato = (e: PointerEvent) => { mundo.x = e.clientX / innerWidth * 2 - 1; mundo.y = e.clientY / innerHeight * 2 - 1; if (e.pointerType === 'mouse') mundo.x -= .34 * (innerWidth > 760 ? 1 : 0); };
    mede(); addEventListener('scroll', mede, { passive: true }); addEventListener('resize', mede); addEventListener('pointermove', rato, { passive: true });
    return () => { removeEventListener('scroll', mede); removeEventListener('resize', mede); removeEventListener('pointermove', rato); };
  }, []);
}

function Andar({ t, children }: { t: Texto; children?: ReactNode }) {
  return (
    <section className="andar" id={t.id} data-cena aria-labelledby={`${t.id}-t`}>
      <div className="fala">
        <h2 id={`${t.id}-t`}>{t.nome}</h2>
        <p>{t.texto}</p>
        <p className="com">{t.com}</p>
        {children}
        {t.links.length > 0 && <p className="ligacoes">{t.links.map((l, i) => <a key={l.url} className={i ? '' : 'botao'} href={l.url}>{l.texto}</a>)}</p>}
      </div>
    </section>
  );
}
function Areas() {
  const { area, setArea } = useEstado();
  return (
    <div className="mexe">
      <div role="group" aria-label="Áreas do 4ALL Care" className="opcoes">{AREAS.map(([n], i) => <button key={n} aria-pressed={i === area} onClick={() => setArea(i)}>{n}</button>)}</div>
      <p aria-live="polite" className="fixo">{AREAS[area][1]}</p>
      <small>Escolhe uma área e abre-se a porta dela.</small>
    </div>
  );
}
function Corrida() {
  const { sprint, setSprint } = useEstado();
  return (
    <div className="mexe">
      <ol className="opcoes">{SPRINT.map(([n], i) => <li key={n}><button aria-pressed={i === sprint} onClick={() => setSprint(i)}>{n}</button></li>)}</ol>
      <p aria-live="polite">{SPRINT[sprint][1]}</p>
      <small>Escolhe um estado e corro até lá.</small>
    </div>
  );
}
function Notas() {
  const { notas, cria, avanca } = useEstado(), [n, setN] = useState('');
  return (
    <div className="mexe">
      <form onSubmit={e => { e.preventDefault(); if (n.trim()) { cria(n.trim()); setN(''); } }}><input id="nova-tarefa" aria-label="Nova tarefa" placeholder="Nova tarefa" maxLength={32} value={n} onChange={e => setN(e.target.value)} /><button className="botao">Colar na parede</button></form>
      <ul className="notas">{notas.map(k => <li key={k.id}><button onClick={() => avanca(k.id)} className={`e${k.estado}`}>{k.nome}<span>{TAREFA[k.estado]}</span></button></li>)}</ul>
      <small>Carrega numa nota para a passar ao estado seguinte. A app verdadeira está na demo.</small>
    </div>
  );
}

export default function App() {
  useScroll();
  return (
    <>
      <div className="palco"><Sem3D><Suspense fallback={null}><Palco /></Suspense></Sem3D></div>
      <main>
        <header className="topo" data-cena id="inicio">
          <nav aria-label="Principal"><a href="#formatpt">Projetos</a><a href="#percurso">Percurso</a><a href="#contacto">Contacto</a></nav>
          <h1>{EU.nome}</h1>
          <div className="intro"><p>{EU.intro}</p><p className="ligacoes"><a className="botao" href="#formatpt">Descer aos projetos</a><a href={EU.github}>GitHub</a><a href={EU.linkedin}>LinkedIn</a></p></div>
        </header>
        <Andar t={FORMATPT} />
        <Andar t={TESE}><Areas /></Andar>
        <Andar t={TSPRINT}><Corrida /></Andar>
        <Andar t={TAREFAS}><Notas /></Andar>
        <Andar t={ARTIGOS} />
        <section className="percurso" data-cena aria-labelledby="percurso">
          <h2 id="percurso">Percurso</h2>
          <ol>{PERCURSO.map(p => <li key={p.onde}><h3>{p.onde}</h3><div><strong>{p.que}</strong><span>{p.quando}</span></div><p>{p.texto}</p></li>)}</ol>
          <h2>Ferramentas</h2>
          <dl>{FERRAMENTAS.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </section>
        <footer id="contacto">
          <div className="fala"><h2>Vamos falar</h2><p>{EU.contacto}</p><a className="email" href={`mailto:${EU.email}`}>{EU.email}</a><p className="ligacoes"><a href={EU.linkedin}>LinkedIn</a><a href={EU.github}>GitHub</a></p></div>
        </footer>
      </main>
    </>
  );
}
