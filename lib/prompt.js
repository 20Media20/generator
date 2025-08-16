export function buildPrompt(opts){
  const {
    showName, themeDesc, keywords, palette,
    orientation, simplicity=50, modernity=50, realism=50, multicolour=50, energy=70, motion=70, lighting=80,
    includeLights=true, includeSmoke=true, includeFlares=false, stylePreset
  } = opts;

  const parts = [];
  parts.push(`Design cinematic poster artwork for a dance show titled "${showName}".`);
  parts.push(`The show title must be integrated creatively inside the artwork, not as a flat overlay: options include marquee lights, neon tubes, reflections on a polished stage floor, projection through haze.`);
  if(themeDesc) parts.push(`Theme: ${themeDesc}.`);
  if(keywords) parts.push(`Concept keywords: ${keywords}.`);
  if(palette) parts.push(`Colour palette to feature: ${palette}.`);

  const orientMap = { square:"square poster 1:1", landscape:"landscape poster 3:2", portrait:"portrait poster 2:3" };
  parts.push(`Layout: ${orientMap[orientation] || 'square poster 1:1'}.`);

  const scaleWord = (v,a,b)=> v<33? a : v>66? b : `${a} to ${b}`;
  parts.push(`Complexity: ${scaleWord(100 - simplicity,'simple','ornate')}.`);
  parts.push(`Style era: ${scaleWord(modernity,'classic','modern')}.`);
  parts.push(`Rendering: ${scaleWord(realism,'illustrative','photo realistic')}.`);
  parts.push(`Colourfulness: ${scaleWord(multicolour,'limited palette','multi colour')}.`);
  parts.push(`Energy: ${scaleWord(energy,'subtle','high energy')}. Motion: ${scaleWord(motion,'still','dynamic')}. Lighting: ${scaleWord(lighting,'soft','dramatic')}.`);

  const fx = [];
  if(includeLights) fx.push('stage spotlights');
  if(includeSmoke) fx.push('haze or smoke for depth');
  if(includeFlares) fx.push('lens flares if it enhances drama');
  if(fx.length) parts.push(`Effects to consider: ${fx.join(', ')}.`);

  if(stylePreset){
    const presetMap = {
      Vintage: 'vintage theatre playbill, subtle paper grain, warm muted inks',
      Modern: 'sleek minimal layout, bold geometric shapes, clean negative space',
      Classic: 'timeless theatre poster, elegant composition, refined typography feel',
      Futuristic: 'neon accents, holographic textures, sci fi energy',
      Colourful: 'vibrant confetti palette, playful shapes, celebratory mood'
    };
    parts.push(`Overall art direction: ${stylePreset} (${presetMap[stylePreset]}).`);
  }

  parts.push('No brand logos. No flat caption boxes. Avoid readable body copy.');
  parts.push('High quality, sharp details, rich contrast, professional poster lighting, cinematic composition.');

  return parts.join(' ');
}

export function buildNegativePrompt(){
  return [
    'low resolution','blurry','dull colors','boring composition','crooked horizon',
    'watermarks','extra limbs','text artifacts','harsh on camera flash',
  ].join(', ');
}

export const VIBES = {
  'Broadway Glam': {
    theme: 'grand theatre curtains, spotlight beams, gold foil accents, red velvet, marquee bulbs',
    palette: 'deep red, gold, black, ivory',
    preset: 'Classic',
    sliders: { simplicity: 45, modernity: 40, realism: 50, multicolour: 45, energy: 70, motion: 60, lighting: 85 },
    toggles: { includeLights: true, includeSmoke: true, includeFlares: false }
  },
  'Fairytale': {
    theme: 'storybook sparkle, gentle bokeh, flowing gowns, enchanted forest stage',
    palette: 'lavender, blush pink, silver, moonlight blue',
    preset: 'Vintage',
    sliders: { simplicity: 55, modernity: 35, realism: 35, multicolour: 60, energy: 55, motion: 50, lighting: 70 },
    toggles: { includeLights: true, includeSmoke: true, includeFlares: true }
  },
  '80s Neon': {
    theme: 'retro synthwave grid, neon tubes, chrome type vibes, disco energy',
    palette: 'electric blue, magenta, cyan, sunset orange',
    preset: 'Futuristic',
    sliders: { simplicity: 40, modernity: 80, realism: 40, multicolour: 85, energy: 85, motion: 75, lighting: 90 },
    toggles: { includeLights: true, includeSmoke: true, includeFlares: true }
  },
  'Hip Hop Urban': {
    theme: 'bold street dance energy, graffiti textures, concrete stage, dynamic movement',
    palette: 'black, white, bold primaries, acid green accents',
    preset: 'Modern',
    sliders: { simplicity: 45, modernity: 75, realism: 55, multicolour: 70, energy: 90, motion: 90, lighting: 80 },
    toggles: { includeLights: true, includeSmoke: false, includeFlares: false }
  },
  'Space Galaxy': {
    theme: 'cosmic backdrop, star fields, nebula haze, light trails, stellar stage',
    palette: 'indigo, violet, cyan, starlight white',
    preset: 'Futuristic',
    sliders: { simplicity: 50, modernity: 70, realism: 50, multicolour: 80, energy: 80, motion: 70, lighting: 85 },
    toggles: { includeLights: true, includeSmoke: true, includeFlares: true }
  },
  'Winter Wonderland': {
    theme: 'frosted stage, snow sparkle, soft spotlights through haze, crystal accents',
    palette: 'icy blue, silver, white, pale lavender',
    preset: 'Classic',
    sliders: { simplicity: 60, modernity: 45, realism: 45, multicolour: 35, energy: 50, motion: 45, lighting: 75 },
    toggles: { includeLights: true, includeSmoke: true, includeFlares: false }
  }
};
