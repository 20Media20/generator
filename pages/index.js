import { useMemo, useState } from 'react';
import { buildPrompt, buildNegativePrompt, VIBES } from '../lib/prompt';

const PRESETS = ['Vintage','Modern','Classic','Futuristic','Colourful'];
const ORIENTS = [
  {label:'Square', value:'square'},
  {label:'Landscape', value:'landscape'},
  {label:'Portrait', value:'portrait'}
];

export default function Home(){
  const [showName, setShowName] = useState('Showtime 2025');
  const [themeDesc, setThemeDesc] = useState('Broadway theatre with a modern twist');
  const [keywords, setKeywords] = useState('tap, jazz, contemporary, ensemble, spotlight');
  const [palette, setPalette] = useState('deep purple, magenta, electric blue, gold accents');

  const [orientation, setOrientation] = useState('square');
  const [stylePreset, setStylePreset] = useState('Modern');

  const [simplicity, setSimplicity] = useState(50);
  const [modernity, setModernity] = useState(60);
  const [realism, setRealism] = useState(40);
  const [multicolour, setMulticolour] = useState(70);
  const [energy, setEnergy] = useState(75);
  const [motion, setMotion] = useState(70);
  const [lighting, setLighting] = useState(85);

  const [includeLights, setIncludeLights] = useState(true);
  const [includeSmoke, setIncludeSmoke] = useState(true);
  const [includeFlares, setIncludeFlares] = useState(false);

  const prompt = useMemo(()=>buildPrompt({
    showName, themeDesc, keywords, palette,
    orientation, simplicity, modernity, realism, multicolour, energy, motion, lighting,
    includeLights, includeSmoke, includeFlares, stylePreset
  }), [showName, themeDesc, keywords, palette, orientation, simplicity, modernity, realism, multicolour, energy, motion, lighting, includeLights, includeSmoke, includeFlares, stylePreset]);

  const negative = useMemo(()=>buildNegativePrompt(), []);

  const fullPrompt = useMemo(()=> prompt + "\n\nNegative prompt: " + negative, [prompt, negative]);

  async function copy(text){
    await navigator.clipboard.writeText(text);
    alert('Copied to clipboard');
  }

  function applyVibe(key){
    const v = VIBES[key];
    if(!v) return;
    setThemeDesc(v.theme);
    setPalette(v.palette);
    setStylePreset(v.preset);
    setSimplicity(v.sliders.simplicity);
    setModernity(v.sliders.modernity);
    setRealism(v.sliders.realism);
    setMulticolour(v.sliders.multicolour);
    setEnergy(v.sliders.energy);
    setMotion(v.sliders.motion);
    setLighting(v.sliders.lighting);
    setIncludeLights(v.toggles.includeLights);
    setIncludeSmoke(v.toggles.includeSmoke);
    setIncludeFlares(v.toggles.includeFlares);
  }

  return (
    <div className="container">
      <h1>Dance Show Prompt Studio</h1>
      <p className="sub">Answer a few fun questions, try a vibe, tune the sliders, then copy a pro level prompt for your favourite image generator.</p>

      <div className="grid">
        <div className="card">
          <label>Show name</label>
          <input value={showName} onChange={e=>setShowName(e.target.value)} placeholder="e.g. Stardust Spectacular" />

          <label>Pick a vibe</label>
          <div className="vibes">
            {Object.keys(VIBES).map(name => (
              <button type="button" key={name} className="vibe-btn" onClick={()=>applyVibe(name)}>{name}</button>
            ))}
          </div>

          <label style={{marginTop:10}}>Theme description</label>
          <input value={themeDesc} onChange={e=>setThemeDesc(e.target.value)} placeholder="Describe the vibe" />

          <div className="row">
            <div style={{flex:1}}>
              <label>Keywords</label>
              <input value={keywords} onChange={e=>setKeywords(e.target.value)} placeholder="tap, jazz, spotlight, sequins" />
            </div>
            <div style={{flex:1}}>
              <label>Colours to feature</label>
              <input value={palette} onChange={e=>setPalette(e.target.value)} placeholder="deep purple, neon pink, gold" />
            </div>
          </div>

          <div className="row" style={{marginTop:6}}>
            <div className="badge">Show title must be inside the image creatively: neon letters, light reflections, or marquee bulbs</div>
          </div>

          <div className="row" style={{marginTop:10}}>
            <div style={{flex:1}}>
              <label>Orientation</label>
              <select value={orientation} onChange={e=>setOrientation(e.target.value)}>
                {ORIENTS.map(o=>(<option key={o.value} value={o.value}>{o.label}</option>))}
              </select>
            </div>
            <div style={{flex:1}}>
              <label>Style preset</label>
              <select value={stylePreset} onChange={e=>setStylePreset(e.target.value)}>
                {PRESETS.map(p=>(<option key={p} value={p}>{p}</option>))}
              </select>
            </div>
          </div>

          <div className="card" style={{marginTop:12}}>
            <div className="row">
              <div style={{flex:1}}>
                <label>Simplicity to complex</label>
                <input className="slider" type="range" min="0" max="100" value={simplicity} onChange={e=>setSimplicity(Number(e.target.value))} />
                <div className="small">{simplicity < 33 ? 'Simple' : simplicity > 66 ? 'Ornate' : 'Simple to ornate'}</div>
              </div>
              <div style={{flex:1}}>
                <label>Classic to modern</label>
                <input className="slider" type="range" min="0" max="100" value={modernity} onChange={e=>setModernity(Number(e.target.value))} />
                <div className="small">{modernity < 33 ? 'Classic' : modernity > 66 ? 'Modern' : 'Classic to modern'}</div>
              </div>
            </div>
            <div className="row">
              <div style={{flex:1}}>
                <label>Illustration to photo realistic</label>
                <input className="slider" type="range" min="0" max="100" value={realism} onChange={e=>setRealism(Number(e.target.value))} />
                <div className="small">{realism < 33 ? 'Illustration' : realism > 66 ? 'Photo realistic' : 'Illustration to photo realistic'}</div>
              </div>
              <div style={{flex:1}}>
                <label>Simple colours to multi colour</label>
                <input className="slider" type="range" min="0" max="100" value={multicolour} onChange={e=>setMulticolour(Number(e.target.value))} />
                <div className="small">{multicolour < 33 ? 'Limited palette' : multicolour > 66 ? 'Multi colour' : 'Limited to multi colour'}</div>
              </div>
            </div>
            <div className="row">
              <div style={{flex:1}}>
                <label>Energy</label>
                <input className="slider" type="range" min="0" max="100" value={energy} onChange={e=>setEnergy(Number(e.target.value))} />
              </div>
              <div style={{flex:1}}>
                <label>Motion</label>
                <input className="slider" type="range" min="0" max="100" value={motion} onChange={e=>setMotion(Number(e.target.value))} />
              </div>
              <div style={{flex:1}}>
                <label>Lighting</label>
                <input className="slider" type="range" min="0" max="100" value={lighting} onChange={e=>setLighting(Number(e.target.value))} />
              </div>
            </div>
          </div>

          <div className="row" style={{marginTop:10}}>
            <div className="row" style={{gap:8}}>
              <input id="lights" type="checkbox" checked={includeLights} onChange={e=>setIncludeLights(e.target.checked)} />
              <label htmlFor="lights">Include stage lights</label>
            </div>
            <div className="row" style={{gap:8}}>
              <input id="smoke" type="checkbox" checked={includeSmoke} onChange={e=>setIncludeSmoke(e.target.checked)} />
              <label htmlFor="smoke">Include smoke or haze</label>
            </div>
            <div className="row" style={{gap:8}}>
              <input id="flares" type="checkbox" checked={includeFlares} onChange={e=>setIncludeFlares(e.target.checked)} />
              <label htmlFor="flares">Lens flares if it helps</label>
            </div>
          </div>
        </div>

        <div className="card">
          <label>Your prompt</label>
          <div className="preview" aria-live="polite">{fullPrompt}</div>
          <div className="row" style={{marginTop:10}}>
            <button onClick={()=>copy(fullPrompt)}>Copy full prompt</button>
            <button className="secondary" onClick={()=>copy(prompt)}>Copy without negative</button>
          </div>

          <div style={{marginTop:16}}>
            <label>How to use</label>
            <div className="grid-3">
              <div className="tip">
                <strong>Midjourney</strong><br/>
                Paste the prompt then add <span className="kbd">--ar 1:1</span>, <span className="kbd">--ar 3:2</span>, or <span className="kbd">--ar 2:3</span> to match orientation. Try <span className="kbd">--stylize 250</span>.
              </div>
              <div className="tip">
                <strong>Stable Diffusion</strong><br/>
                Put the negative prompt in the Negative box. Guidance 6 to 9, steps 30 to 40. Use a poster or photoreal model as needed.
              </div>
              <div className="tip">
                <strong>DALL·E, Firefly, Leonardo</strong><br/>
                Paste as is. Pick a quality boost. If it adds plain text, regenerate and keep the title integration line.
              </div>
            </div>
          </div>

          <div className="footer">
            Made for DanceShowFilming.uk. The title should live inside the picture: neon, bulbs, reflections, or projector light in haze.
          </div>
        </div>
      </div>
    </div>
  );
}
