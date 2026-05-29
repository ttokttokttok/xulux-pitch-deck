import { useState, useEffect, useRef, useCallback } from 'react';
import './deck.css';
import CoverSlide from './slides/CoverSlide';
import ProblemSlide from './slides/ProblemSlide';
import SolutionSlide from './slides/SolutionSlide';
import EvalSlide from './slides/EvalSlide';
import TractionSlide from './slides/TractionSlide';
import MarketSlide from './slides/MarketSlide';
import TeamSlide from './slides/TeamSlide';

const DESIGN_W = 1920;
const DESIGN_H = 1080;
const SLIDES = [CoverSlide, ProblemSlide, SolutionSlide, EvalSlide, TractionSlide, MarketSlide, TeamSlide];

export default function App() {
  const [index, setIndex] = useState(0);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const canvasRef = useRef(null);
  const hideRef = useRef(null);
  const total = SLIDES.length;

  const flash = useCallback(() => {
    setOverlayVisible(true);
    clearTimeout(hideRef.current);
    hideRef.current = setTimeout(() => setOverlayVisible(false), 1800);
  }, []);

  const go = useCallback((i) => { setIndex(Math.max(0, Math.min(total - 1, i))); flash(); }, [total, flash]);
  const advance = useCallback((d) => { setIndex(p => Math.max(0, Math.min(total - 1, p + d))); flash(); }, [total, flash]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      let h = true;
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') advance(1);
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') advance(-1);
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(total - 1);
      else if (e.key === 'r' || e.key === 'R') go(0);
      else if (/^[0-9]$/.test(e.key)) go(e.key === '0' ? 9 : parseInt(e.key, 10) - 1);
      else h = false;
      if (h) e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [advance, go, total]);

  useEffect(() => {
    const fit = () => {
      if (!canvasRef.current) return;
      const s = Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H);
      canvasRef.current.style.transform = `scale(${s})`;
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', flash, { passive: true });
    return () => window.removeEventListener('mousemove', flash);
  }, [flash]);

  const Slide = SLIDES[index];

  return (
    <div style={{ position:'fixed', inset:0, background:'#000', overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div ref={canvasRef} style={{ width: DESIGN_W, height: DESIGN_H, flexShrink: 0, transformOrigin: 'center center' }}>
        <Slide />
      </div>
      {overlayVisible && <Overlay index={index} total={total} onPrev={() => advance(-1)} onNext={() => advance(1)} onReset={() => go(0)} />}
    </div>
  );
}

function Overlay({ index, total, onPrev, onNext, onReset }) {
  const base = { appearance:'none', background:'transparent', border:0, color:'rgba(255,255,255,0.72)', cursor:'default', display:'inline-flex', alignItems:'center', justifyContent:'center', height:28, minWidth:28, borderRadius:999, font:'inherit' };
  return (
    <nav style={{ position:'fixed', left:'50%', bottom:22, transform:'translateX(-50%)', display:'flex', alignItems:'center', gap:4, padding:4, background:'#000', color:'#fff', borderRadius:999, fontSize:12, fontFamily:'-apple-system,sans-serif', letterSpacing:'0.01em', zIndex:9999, userSelect:'none' }}>
      <button style={base} onClick={onPrev}><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3L5 8l5 5"/></svg></button>
      <span style={{ fontVariantNumeric:'tabular-nums', fontWeight:500, padding:'0 8px', minWidth:42, textAlign:'center' }}>{index+1}<span style={{color:'rgba(255,255,255,0.45)',margin:'0 3px'}}>/</span><span style={{color:'rgba(255,255,255,0.55)'}}>{total}</span></span>
      <button style={base} onClick={onNext}><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3l5 5-5 5"/></svg></button>
      <span style={{ width:1, height:14, background:'rgba(255,255,255,0.18)', margin:'0 2px' }} />
      <button style={{...base, padding:'0 10px 0 12px', gap:6, fontSize:11, fontWeight:500}} onClick={onReset}>Reset <kbd style={{display:'inline-flex',alignItems:'center',justifyContent:'center',minWidth:16,height:16,padding:'0 4px',fontFamily:'ui-monospace,monospace',fontSize:10,lineHeight:1,color:'rgba(255,255,255,0.88)',background:'rgba(255,255,255,0.12)',borderRadius:4}}>R</kbd></button>
    </nav>
  );
}
