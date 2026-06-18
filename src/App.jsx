"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";

/* ═══ PROFILE DATA ═══════════════════════════════════════════════ */
const ME = {
  name: "Abhishek Dutta",
  alias: "Inano",
  title: "Video Editor & Music Producer",
  summary: "Hey, I'm Abhishek. I create videos, music, and creative projects that bring ideas to life. This portfolio is built like an editing timeline, so feel free to explore the projects, scrub through the timeline, and see what went into each one. From video editing and music production to design and technology, I enjoy building things that blend creativity and curiosity. This timeline is a glimpse into that journey.",
  email: "duttaabhishek704@gmail.com",
  phone: "+91 9957643310",
  location: "Assam, India",
  website: "www.inano.dev",
  instagram: "@inano_official",
  instagramUrl: "https://www.instagram.com/inano_official/",
  twitter: "@inano",
  twitterUrl: "https://twitter.com/inano",
  linkedin: "abh1312",
  linkedinUrl: "https://www.linkedin.com/in/abh1312/",
  facebook: "inano.music",
  facebookUrl: "https://facebook.com/inano.music"
};

const SECTIONS = {
  "Visual Production Pipeline": [
    { name: "Premiere Pro 2025", level: 95, desc: "Advanced timeline editing, multi-cam, color grading" },
    { name: "Fast-Paced Editing", level: 90, desc: "Short-form content, transitions, pacing" },
    { name: "Advanced VFX Masking", level: 50, desc: "Rotoscoping, tracking, object removal" },
    { name: "Masked Color Grading", level: 88, desc: "Selective color correction, LUTs" },
    { name: "Cinematic Color Grading", level: 92, desc: "Film emulation, mood creation" }
  ],
  "Sonic Engineering & Background Scoring": [
    { name: "FL Studio Mastery", level: 94, desc: "Beat making, arrangement, mixing" },
    { name: "EDM Production", level: 95, desc: "Synthesizers, drops, electronic sound design" },
    { name: "Synthesizer Architecture (Serum)", level: 65, desc: "Wavetable synthesis, custom patches" },
    { name: "Various Genre Production", level: 65, desc: "Hip-hop, orchestral, ambient, lo-fi" },
    { name: "Vocal Beatboxing Elements", level: 60, desc: "Percussive mouth sounds, vocal layering" }
  ]
};

const PREMIERE_COLORS = ["#118AB2", "#8338EC", "#06D6A0", "#F77F00", "#FF006E", "#4EA8DE"];
const ALL_LANES       = ["V3", "V2", "V1", "A1", "A2"];
const SNAP_THRESHOLD  = 3;
const PIXELS_PER_PCT  = 20;

const PORTFOLIO_CLIPS = [
  { id:1, track:"V1", s:2,  w:18, title:"Haath.mp4",         role:"Short Film – Mother's Hands (Film Contest)",        detail:"A deeply personal short film submitted to a film contest, capturing the tireless hands of my mother — a tribute to her endless love and sacrifice. Shot and edited with a raw, emotional narrative style.",         color:"#118AB2", thumbnail:"🎥", src:"/assets/Haath.mp4",         instagramUrl:"" },
  { id:2, track:"V2", s:24, w:20, title:"Lahe_Lahe.mp4",     role:"Assamese Rap – Wrote, Rapped & Directed by me",    detail:"An original Assamese rap song rooted in my cultural identity. I wrote and performed the lyrics, handled all videography, music production, and editing — a complete solo creation from Assam to the world.",   color:"#8338EC", thumbnail:"🌾", src:"/assets/Lahe_Lahe.mp4",     instagramUrl:"https://www.instagram.com/reel/DThduqCjvMG/" },
  { id:3, track:"V1", s:48, w:16, title:"Songs_Trailer.mp4", role:"Upcoming Songs Trailer",                           detail:"A fast-paced trailer teasing my upcoming music releases. Snippets of beats, vocals, and visuals come together to build anticipation — everything shot, scored, and cut by me.",                                color:"#06D6A0", thumbnail:"🎬", src:"/assets/Songs_Trailer.mp4", instagramUrl:"https://www.instagram.com/reel/DXaIdZAjpC1/" },
  { id:4, track:"A1", s:2,  w:22, title:"Eiyaa_Xhomoi.mp3",  role:"Upcoming Single – Rap & Full Production",          detail:"A brand-new track currently in the works. I wrote the lyrics, performed the rap, and produced the entire beat — a glimpse of my upcoming solo work.",                                                            color:"#F77F00", thumbnail:"🎤", src:"/assets/Eiyaa_Xhomoi.mp3",  instagramUrl:"" },
  { id:5, track:"A2", s:30, w:24, title:"Instrumental.mp3",  role:"Orchestral Production – Hans Zimmer Vibe",         detail:"An epic, cinematic orchestral piece I composed and produced. Layered strings, brass, and driving percussion create a Hans Zimmer-inspired atmosphere — entirely my own arrangement and sound design.",          color:"#FF006E", thumbnail:"🎻", src:"/assets/Instrumental.mp3",  instagramUrl:"" }
];

const INITIAL_TIMELINE_W = (() => {
  const maxEnd = PORTFOLIO_CLIPS.reduce((m, c) => Math.max(m, c.s + c.w), 0);
  return Math.max(1200, Math.ceil(maxEnd * PIXELS_PER_PCT * 1.4));
})();

/* ═══ CSS (with mobile backdrop-filter optimization) ════════════ */
const css = `
  body { background: #060606; margin: 0; padding: 0; -webkit-font-smoothing: antialiased; }

  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;700&family=Space+Mono:wght@400;700&display=swap');

  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

  .hb-root {
    background: #060606;
    color: #F5F5F5;
    font-family: 'Plus Jakarta Sans', sans-serif;
    min-height: 100vh;
    margin: 0 auto;
    max-width: 1600px;
    display: flex;
    flex-direction: column;
    position: relative;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  .hb-content-wrapper { position: relative; z-index: 10; transform: translateZ(0); }

  .hb-navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 22px clamp(20px, 5vw, 60px);
    border-bottom: 1px solid #141414;
    background: rgba(6,6,6,0.92);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    position: sticky;
    top: 0;
    z-index: 50;
    flex-wrap: wrap;
    gap: 16px;
  }
  /* On mobile, reduce backdrop-filter cost */
  @media (max-width: 768px) {
    .hb-navbar {
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
    }
  }

  .hb-logo {
    font-family: 'Space Mono', monospace;
    font-weight: 800;
    font-size: clamp(28px, 4vw, 36px);
    letter-spacing: 4px;
    cursor: pointer;
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), letter-spacing 0.3s ease;
    background: linear-gradient(135deg, #FFD700, #FF8C00, #FFD700);
    -webkit-background-clip: text; background-clip: text;
    color: transparent;
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    user-select: none;
    will-change: transform;
  }
  .hb-logo:hover { transform: scale(1.15) rotate(2deg); letter-spacing: 5px; }
  .hb-logo.logo-gold    { background:linear-gradient(135deg,#FFD700,#FFA500,#FFD700); -webkit-background-clip:text; background-clip:text; }
  .hb-logo.logo-cyan    { background:linear-gradient(135deg,#00F5FF,#00D4FF,#00F5FF); -webkit-background-clip:text; background-clip:text; }
  .hb-logo.logo-magenta { background:linear-gradient(135deg,#FF006E,#FF2D5A,#FF006E); -webkit-background-clip:text; background-clip:text; }
  .hb-logo.logo-electric{ background:linear-gradient(135deg,#00FF88,#00D4FF,#00FF88); -webkit-background-clip:text; background-clip:text; }
  .hb-logo::after { content:attr(data-fullname); position:absolute; bottom:-22px; left:50%; transform:translateX(-50%); font-size:10px; background:none; color:#666; white-space:nowrap; opacity:0; transition:opacity 0.3s ease; pointer-events:none; }
  .hb-logo:hover::after { opacity:1; }

  .hb-nav-links { display:flex; gap:28px; align-items:center; }
  .hb-nav-link {
    display: flex; align-items: center; gap: 10px;
    font-size: 17px; font-weight: 600; color: #BBB;
    cursor: pointer;
    transition: color 0.3s ease, transform 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1);
    text-decoration: none;
    position: relative;
    padding: 11px 16px;
    border: 1px solid #262626; border-radius: 6px;
    will-change: transform;
    backface-visibility: hidden;
  }
  .hb-nav-link::after { content:''; position:absolute; bottom:0; left:0; width:100%; height:2px; background:#FFD200; transform:scaleX(0); transform-origin:left; transition:transform 0.4s cubic-bezier(0.2,0.9,0.4,1.1); }
  .hb-nav-link:hover { color:#FFD200; transform:translateY(-2px); }
  .hb-nav-link:hover::after { transform:scaleX(1); }
  .hb-nav-icon { font-size:20px; transition:transform 0.3s ease; }
  .hb-nav-link:hover .hb-nav-icon { transform:translateX(2px); }

  .hb-main-hero {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: clamp(20px, 5vw, 60px);
    padding: clamp(40px,6vw,80px) clamp(20px,5vw,60px) clamp(32px,5vw,64px);
    border-bottom: 1px solid #141414;
  }
  .hb-title { font-size:clamp(28px,5vw,54px); font-weight:700; color:#FFF; line-height:1.1; letter-spacing:-1.5px; margin:0 0 18px 0; }
  .hb-summary { font-size:clamp(13px,1.5vw,15px); color:#C8C8C8; line-height:1.65; max-width:520px; margin-bottom:32px; }

  .hb-minimal-stats { display:inline-flex; align-items:center; gap:8px; margin-top:20px; padding:6px 12px; background:rgba(255,210,0,0.05); border-radius:20px; }
  .hb-stat-dot { width:6px; height:6px; background:#00FF88; border-radius:50%; animation:minimalPulse 2s infinite; }
  @keyframes minimalPulse { 0%,100%{opacity:1;} 50%{opacity:0.4;} }
  .hb-stat-text { font-family:'Space Mono',monospace; font-size:11px; color:#888; letter-spacing:0.3px; }

  .hb-monitor-display { background:#0A0A0A; border:1px solid #1F1F1F; border-radius:6px; overflow:hidden; box-shadow:0 24px 60px rgba(0,0,0,0.8); }
  .hb-video-viewport  { height:clamp(160px,20vw,200px); background:#020202; border-bottom:1px solid #141414; position:relative; display:flex; align-items:center; justify-content:center; overflow:hidden; }

  .hb-video-scanline {
    position: absolute;
    width: 100%;
    height: 1px;
    background: rgba(255,210,0,0.18);
    pointer-events: none;
    z-index: 2;
    will-change: transform;
    animation: scanlineAnim 3.5s linear infinite;
  }
  @keyframes scanlineAnim { 0% { top: 0%; } 100% { top: 100%; } }

  .hb-monitor-media { width:100%; height:100%; object-fit:contain; background:#000; display:block; }
  .hb-monitor-idle  { display:flex; flex-direction:column; align-items:center; gap:10px; }
  .hb-monitor-idle-icon { font-size:28px; opacity:0.15; }
  .hb-monitor-idle-text { font-family:'Space Mono',monospace; font-size:11px; color:#333; letter-spacing:1px; }

  .hb-audio-monitor { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; width:100%; height:100%; padding:0 24px; }
  .hb-audio-monitor-icon  { font-size:38px; line-height:1; }
  .hb-audio-monitor-title { font-family:'Space Mono',monospace; font-size:11px; font-weight:700; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:200px; }
  .hb-wave-bars { display:flex; gap:3px; align-items:center; height:28px; }
  .hb-wave-bar  { width:3px; border-radius:2px; transform-origin:center; animation:waveBarAnim 0.7s ease-in-out infinite alternate; }
  @keyframes waveBarAnim { from{transform:scaleY(0.25);} to{transform:scaleY(1);} }
  .hb-wave-idle { font-family:'Space Mono',monospace; font-size:10px; color:#444; letter-spacing:0.5px; }

  .hb-inspector-section { padding:18px 22px 20px; border-top:1px solid #141414; height:160px; overflow-y:auto; -webkit-overflow-scrolling:touch; }
  .hb-inspector-label   { font-family:'Space Mono',monospace; font-size:11px; color:#FFD200; text-transform:uppercase; letter-spacing:2px; margin-bottom:10px; }
  .hb-inspector-title   { font-size:17px; font-weight:700; color:#FFF; margin:0 0 7px 0; word-break:break-word; }
  .hb-inspector-detail  { font-size:14px; color:#888; line-height:1.55; margin:0; }
  .hb-empty-inspector   { font-size:13px; color:#555; font-style:italic; }
  .hb-delete-hint       { margin-top:10px; font-size:11px; font-family:'Space Mono',monospace; color:#3A3A3A; padding-top:10px; border-top:1px solid #1A1A1A; }
  .hb-delete-hint kbd   { background:#161616; padding:2px 5px; border-radius:3px; color:#666; font-size:10px; margin:0 2px; border:1px solid #2A2A2A; }
  .hb-inspector-link-btn { display:inline-block; margin-top:12px; padding:6px 14px; background:#FFD200; color:#000; font-family:'Space Mono',monospace; font-size:11px; font-weight:700; border-radius:4px; text-decoration:none; transition:all 0.2s ease; cursor:pointer; border:none; }
  .hb-inspector-link-btn:hover { background:#FFE44D; transform:translateY(-1px); }

  .hb-timeline-section { padding:clamp(20px,4vw,40px) clamp(20px,5vw,60px) clamp(30px,5vw,60px); background:#090909; border-bottom:1px solid #141414; }
  .hb-section-hdr { display:flex; justify-content:space-between; align-items:flex-end; margin-bottom:20px; flex-wrap:wrap; gap:12px; }
  .hb-section-title {
    font-size: clamp(20px,3.5vw,28px);
    font-family: 'Space Mono', monospace;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: #FFFFFF;
    position: relative;
    display: inline-block;
    padding-bottom: 8px;
    transition: letter-spacing 0.8s cubic-bezier(0.2,0.9,0.4,1.1), text-shadow 0.6s ease;
  }
  .hb-section-title::before { content:"⏵"; font-size:22px; color:#FFD200; margin-right:14px; display:inline-block; transition:transform 0.5s ease,opacity 0.5s ease; }
  .hb-section-title::after  { content:''; position:absolute; bottom:0; left:0; width:100%; height:2px; background:linear-gradient(90deg,#FFD200,transparent); transform:scaleX(0); transform-origin:left; transition:transform 0.8s cubic-bezier(0.2,0.9,0.4,1.1); }
  .hb-section-title:hover                 { letter-spacing:5px; text-shadow:0 0 8px rgba(255,210,0,0.5); }
  .hb-section-title:hover::before         { transform:translateX(4px); }
  .hb-section-title:hover::after          { transform:scaleX(1); }

  .hb-timeline-editor-frame  { display:flex; border:1px solid #222; background:#111; border-radius:4px; overflow-x:auto; -webkit-overflow-scrolling:touch; scroll-behavior:smooth; }
  .hb-premiere-toolbar       { width:clamp(40px,5vw,48px); background:#161616; border-right:1px solid #222; display:flex; flex-direction:column; align-items:center; padding-top:24px; gap:10px; flex-shrink:0; z-index:30; }
  .hb-tool-icon              { font-size:14px; color:#666; cursor:pointer; transition:all 0.15s ease; width:clamp(28px,3.5vw,32px); height:clamp(28px,3.5vw,32px); display:flex; align-items:center; justify-content:center; border-radius:4px; position:relative; }
  .hb-tool-icon:hover        { color:#EEE; background:#202020; }
  .hb-tool-icon.active-tool  { color:#000!important; background:#FFD200!important; box-shadow:0 2px 6px rgba(255,210,0,0.3); }
  .hb-tool-icon.color-active { background:linear-gradient(135deg,#FF006E,#8338EC)!important; color:white!important; }
  .hb-tool-icon::after       { content:attr(data-tooltip); position:absolute; left:44px; background:#1A1A1A; color:#AAA; font-family:'Space Mono',monospace; font-size:10px; padding:4px 8px; border-radius:2px; white-space:nowrap; opacity:0; pointer-events:none; transition:opacity 0.2s ease; border:1px solid #222; z-index:40; }
  @media(max-width:768px){ .hb-tool-icon::after{display:none;} }
  .hb-tool-icon:hover::after { opacity:1; }

  .hb-undo-redo-bar  { display:flex; gap:8px; padding:12px 16px; background:#0D0D0D; border-bottom:1px solid #222; align-items:center; flex-wrap:wrap; }
  .hb-undo-redo-btn  { background:#1A1A1A; border:1px solid #2A2A2A; color:#CCC; padding:6px 16px; font-family:'Space Mono',monospace; font-size:clamp(10px,1.2vw,11px); font-weight:600; border-radius:4px; cursor:pointer; transition:all 0.2s ease; display:flex; align-items:center; gap:8px; }
  .hb-undo-redo-btn:hover:not(:disabled) { background:#FFD200; color:#000; border-color:#FFD200; transform:translateY(-1px); }
  .hb-undo-redo-btn:disabled { opacity:0.3; cursor:not-allowed; }
  .hb-history-status { margin-left:auto; font-family:'Space Mono',monospace; font-size:10px; color:#555; }

  .hb-timeline-workspace      { flex:1; display:flex; flex-direction:column; overflow:hidden; min-width:300px; }
  .hb-timeline-labels-column  { width:clamp(60px,10vw,110px); background:#161616; border-right:1px solid #222; flex-shrink:0; }
  .hb-labels-header-spacer    { height:26px; background:#181818; border-bottom:1px solid #222; }
  .hb-label-cell              { height:52px; border-bottom:1px solid #1A1A1A; padding:6px clamp(6px,1vw,10px); font-family:'Space Mono',monospace; font-size:clamp(9px,1vw,11px); color:#888; font-weight:700; display:flex; flex-direction:column; align-items:flex-start; justify-content:center; gap:5px; background:#161616; overflow:hidden; }
  .hb-label-name              { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:100%; line-height:1; letter-spacing:0.5px; }
  .hb-track-controls          { display:flex; align-items:center; gap:6px; }
  .hb-timeline-tracks-container { flex:1; position:relative; background:#131313; overflow-x:auto; overflow-y:hidden; -webkit-overflow-scrolling:touch; }
  .hb-timeline-header-ticks   { height:26px; background:#181818; border-bottom:1px solid #222; position:relative; cursor:ew-resize; min-width:100%; user-select:none; touch-action:none; }
  .hb-tick-mark               { position:absolute; font-family:'Space Mono',monospace; font-size:10px; color:#666; border-left:1px solid #2A2A2A; height:100%; padding-left:6px; display:flex; align-items:center; pointer-events:none; user-select:none; }
  .hb-track-content-row       { height:52px; border-bottom:1px solid #1A1A1A; position:relative; min-width:100%; }
  .hb-track-content-row.audio-content-lane { background:#0E0E0E; }

  .hb-clip-block {
    position: absolute;
    top: 4px; bottom: 4px;
    border-radius: 3px;
    display: flex; align-items: center;
    padding: 0 clamp(6px,1vw,12px);
    font-size: clamp(10px,1.1vw,11px);
    font-weight: 600;
    color: #FFF;
    border: 1px solid rgba(0,0,0,0.25);
    overflow: hidden;
    will-change: left, width;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    user-select: none; -webkit-user-select: none;
    touch-action: none;
  }
  .hb-clip-block.tool-selection        { cursor:grab; touch-action:none; }
  .hb-clip-block.tool-selection:active { cursor:grabbing; }
  .hb-clip-block.tool-razor            { cursor:cell; }
  .hb-clip-block.tool-rename           { cursor:text; }
  .hb-clip-block.tool-color            { cursor:crosshair; }
  .hb-clip-selected { border:2px solid #FFD200!important; box-shadow:0 0 12px rgba(255,210,0,0.4); }

  .hb-razor-preview { position:absolute; top:0; bottom:0; width:2px; background:#FF3333; z-index:100; pointer-events:none; }
  .hb-razor-preview::before { content:'✂️'; position:absolute; top:-20px; left:-8px; font-size:12px; }
  .hb-trim-handle       { position:absolute; top:0; bottom:0; width:6px; z-index:20; cursor:ew-resize; touch-action:none; }
  .hb-trim-handle-left  { left:0; }
  .hb-trim-handle-right { right:0; }
  .hb-trim-handle:hover { background:rgba(255,255,255,0.3); }
  .hb-waveform-bg       { position:absolute; bottom:2px; left:4px; right:4px; height:10px; opacity:0.25; background-image:linear-gradient(90deg,rgba(255,255,255,0.4) 1px,transparent 1px); background-size:4px 100%; pointer-events:none; }
  .hb-inline-rename-field { background:#000; color:#FFD200; border:1px solid #FFD200; border-radius:2px; width:100%; padding:2px 4px; font-size:11px; font-weight:600; outline:none; user-select:text; -webkit-user-select:text; }

  .hb-playhead-line { position:absolute; top:0; bottom:0; width:2px; background:#FF3333; z-index:40; pointer-events:none; will-change:left; }
  .hb-playhead-line::before { content:''; position:absolute; top:21px; left:-4px; width:10px; height:10px; background:#FF3333; transform:rotate(45deg); }

  .hb-skills-section {
    padding: clamp(44px,6vw,84px) clamp(20px,5vw,60px);
    background: #060606;
    border-top: 1px solid #141414;
  }
  .hb-skills-heading { text-align:center; max-width:760px; margin:0 auto clamp(34px,5vw,52px); }
  .hb-skills-kicker {
    display:inline-flex; align-items:center; gap:8px;
    font-family:'Space Mono',monospace; font-size:11px; letter-spacing:3px;
    text-transform:uppercase; color:#FFD200; margin-bottom:16px;
    padding:6px 14px; border:1px solid rgba(255,210,0,0.3); border-radius:999px;
    background:rgba(255,210,0,0.05);
  }
  .hb-skills-title {
    font-family:'Space Mono',monospace; font-weight:700;
    font-size:clamp(34px,6vw,58px); letter-spacing:1px; line-height:1;
    margin:0; text-transform:uppercase;
    background:linear-gradient(135deg,#FFFFFF 0%,#FFD200 55%,#FF8C00 100%);
    -webkit-background-clip:text; background-clip:text; color:transparent;
  }
  .hb-skills-sub { color:#888; font-size:clamp(13px,1.5vw,15px); line-height:1.6; margin:16px auto 0; max-width:560px; }

  .hb-skills-desktop {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(300px,1fr));
    gap: clamp(30px,5vw,60px);
  }
  .hb-skills-mobile { display:none; }

  .hb-skill-group { background:#0A0A0A; border:1px solid #1F1F1F; border-radius:16px; padding:20px; transition:transform 0.3s ease,box-shadow 0.3s ease,border-color 0.3s ease; }
  .hb-skill-group:hover { transform:translateY(-5px); box-shadow:0 20px 30px -12px rgba(0,0,0,0.5); border-color:#FFD200; }
  .hb-skill-group-header { display:flex; align-items:center; gap:12px; margin-bottom:28px; border-bottom:1px solid rgba(255,210,0,0.3); padding-bottom:12px; }
  .hb-skill-group-icon  { font-size:28px; opacity:0.8; }
  .hb-skill-group-title { font-family:'Space Mono',monospace; font-size:18px; font-weight:700; color:#FFF; letter-spacing:1px; text-transform:uppercase; flex:1; }
  .hb-skill-items       { display:flex; flex-direction:column; gap:20px; }
  .hb-skill-item        { display:flex; align-items:center; gap:16px; flex-wrap:wrap; cursor:help; transition:all 0.2s; padding:6px 8px; border-radius:8px; }
  .hb-skill-item:hover  { background:rgba(255,210,0,0.05); transform:translateX(4px); }
  .hb-skill-item-name   { font-size:14px; font-weight:500; color:#CCC; min-width:160px; flex-shrink:0; }
  .hb-skill-dots        { display:flex; gap:6px; align-items:center; }
  .hb-skill-dot         { width:10px; height:10px; border-radius:50%; background:#2A2A2A; transition:background 0.2s,box-shadow 0.2s; }
  .hb-skill-dot.filled  { background:#FFD200; box-shadow:0 0 4px rgba(255,210,0,0.5); }
  @media(max-width:768px){ .hb-skill-item{flex-direction:column;align-items:flex-start;} .hb-skill-group-title{font-size:15px;} }

  .hb-skm-tabs { display:flex; gap:8px; margin-bottom:18px; }
  .hb-skm-tab {
    flex:1; display:flex; align-items:center; justify-content:center; gap:7px;
    padding:12px 8px; border-radius:12px; cursor:pointer;
    background:#0C0C0C; border:1px solid #1F1F1F; color:#888;
    font-family:'Space Mono',monospace; font-size:11px; font-weight:700;
    letter-spacing:0.5px; text-transform:uppercase;
    transition:background 0.2s ease,color 0.2s ease,border-color 0.2s ease;
  }
  .hb-skm-tab .hb-skm-tab-icon { font-size:16px; }
  .hb-skm-tab.active { background:rgba(255,210,0,0.1); border-color:#FFD200; color:#FFD200; }
  .hb-skm-grouptitle { font-size:12px; color:#bbb; font-family:'Plus Jakarta Sans',sans-serif; margin:0 0 14px; line-height:1.4; }
  .hb-skm-list { display:flex; flex-direction:column; gap:14px; }
  .hb-skm-row { display:flex; flex-direction:column; gap:7px; }
  .hb-skm-row-top { display:flex; justify-content:space-between; align-items:baseline; gap:10px; }
  .hb-skm-name { font-size:13px; font-weight:600; color:#E8E8E8; }
  .hb-skm-pct { font-family:'Space Mono',monospace; font-size:11px; color:#FFD200; flex-shrink:0; }
  .hb-skm-bar { height:6px; background:#1A1A1A; border-radius:999px; overflow:hidden; }
  .hb-skm-fill { height:100%; border-radius:999px; background:linear-gradient(90deg,#FFD200,#FF8C00); box-shadow:0 0 8px rgba(255,210,0,0.35); transition:width 0.5s cubic-bezier(0.2,0.9,0.4,1.1); }

  @media(max-width:768px){
    .hb-skills-section { padding:36px 16px; }
    .hb-skills-heading { margin-bottom:24px; }
    .hb-skills-desktop { display:none; }
    .hb-skills-mobile  { display:block; }
  }

  .hb-interactive-btn, .hb-preview-toggle-btn {
    background:transparent; border:1px solid #262626; color:#FFF;
    padding:13px 28px; font-family:'Space Mono',monospace;
    font-size:clamp(11px,1.2vw,13px); text-transform:uppercase; letter-spacing:1px;
    border-radius:6px; cursor:pointer;
    transition:background 0.25s ease,color 0.25s ease,border-color 0.25s ease,transform 0.2s ease,box-shadow 0.2s ease;
  }
  .hb-interactive-btn { color:#FFD200; border-color:#FFD200; }
  .hb-interactive-btn:hover, .hb-preview-toggle-btn:hover { background:#FFD200; color:#000!important; border-color:#FFD200; transform:translateY(-2px); box-shadow:0 4px 15px rgba(255,210,0,0.3); }
  .hb-preview-toggle-btn.btn-active-state { background:#FF3333!important; color:#FFF!important; border-color:#FF3333!important; }

  .hb-render-overlay  { position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.85); display:flex; align-items:center; justify-content:center; z-index:100; animation:fadeIn 0.18s ease forwards; }
  @keyframes fadeIn { from{opacity:0;} to{opacity:1;} }
  .hb-render-modal    { background:#111; border:1px solid #333; border-radius:12px; width:90%; max-width:560px; max-height:85vh; overflow-y:auto; box-shadow:0 30px 80px rgba(0,0,0,0.9); will-change:transform,opacity; transform:translateZ(0); animation:modalSlideIn 0.25s cubic-bezier(0.16,1,0.3,1) forwards; }
  @keyframes modalSlideIn { from{transform:translateY(24px) translateZ(0);opacity:0;} to{transform:translateY(0) translateZ(0);opacity:1;} }
  .hb-render-header   { display:flex; justify-content:space-between; align-items:center; padding:20px 24px; border-bottom:1px solid #2A2A2A; background:#1A1A1A; border-radius:12px 12px 0 0; }
  .hb-render-title-area { display:flex; align-items:center; gap:12px; }
  .hb-render-icon     { font-size:20px; }
  .hb-render-title    { font-family:'Space Mono',monospace; font-size:clamp(12px,1.3vw,14px); font-weight:700; color:#FFD200; letter-spacing:1px; }
  .hb-render-subtitle { font-size:11px; color:#888; font-family:'Space Mono',monospace; }
  .hb-render-close    { background:none; border:none; color:#666; font-size:20px; cursor:pointer; transition:color 0.2s; padding:4px 8px; }
  .hb-render-close:hover { color:#FFF; }
  .hb-render-body     { padding:18px 20px; display:flex; flex-direction:column; gap:16px; }
  .hb-render-section  { background:#0D0D0D; border:1px solid #1F1F1F; border-radius:8px; padding:20px; }
  .hb-render-section-title { font-family:'Space Mono',monospace; font-size:11px; color:#FFD200; text-transform:uppercase; letter-spacing:2px; margin-bottom:16px; display:flex; align-items:center; gap:8px; }
  .hb-render-preset-grid  { display:grid; grid-template-columns:repeat(2,1fr); gap:12px; }
  .hb-render-preset        { background:#0A0A0A; border:1px solid #2A2A2A; border-radius:8px; padding:16px; cursor:pointer; transition:border-color 0.2s ease,transform 0.2s ease; position:relative; }
  .hb-render-preset:hover  { border-color:#555; transform:translateY(-2px); }
  .hb-render-preset.selected { border-color:#FFD200!important; background:rgba(255,210,0,0.06); box-shadow:0 0 20px rgba(255,210,0,0.1); }
  .hb-render-preset-name   { font-family:'Space Mono',monospace; font-size:14px; color:#FFF; font-weight:700; margin-bottom:5px; }
  .hb-render-preset-desc   { font-size:12.5px; color:#9A9A9A; line-height:1.5; }
  .hb-render-preset-check  { position:absolute; top:12px; right:12px; color:#FFD200; font-size:16px; opacity:0; transition:opacity 0.2s ease; }
  .hb-render-preset.selected .hb-render-preset-check { opacity:1; }
  .hb-render-options        { display:grid; grid-template-columns:repeat(2,1fr); gap:12px; }
  .hb-render-option-item    { display:flex; align-items:center; gap:10px; background:#0A0A0A; border:1px solid #2A2A2A; border-radius:6px; padding:12px; cursor:pointer; transition:border-color 0.2s ease; }
  .hb-render-option-item:hover { border-color:#555; }
  .hb-render-option-item.option-active { border-color:#FFD200; background:rgba(255,210,0,0.05); }
  .hb-render-option-icon    { font-size:18px; min-width:24px; text-align:center; }
  .hb-render-option-info    { flex:1; }
  .hb-render-option-name    { font-size:13px; color:#E2E2E2; font-weight:600; }
  .hb-render-option-detail  { font-size:11px; color:#7C7C7C; font-family:'Space Mono',monospace; }
  .hb-render-progress-bar   { height:4px; background:#1A1A1A; border-radius:2px; overflow:hidden; margin:8px 0; }
  .hb-render-progress-fill  { height:100%; background:linear-gradient(90deg,#FFD200,#FF8C00); border-radius:2px; transition:width 0.1s linear; box-shadow:0 0 10px rgba(255,210,0,0.3); }
  .hb-render-status         { font-family:'Space Mono',monospace; font-size:10px; color:#888; text-align:center; min-height:16px; }
  .hb-render-footer         { padding:16px 24px; border-top:1px solid #2A2A2A; display:flex; justify-content:flex-end; gap:12px; background:#1A1A1A; border-radius:0 0 12px 12px; }
  .hb-render-btn            { background:#1A1A1A; color:#888; border:1px solid #2A2A2A; padding:10px 20px; border-radius:6px; font-family:'Space Mono',monospace; font-size:11px; font-weight:600; cursor:pointer; transition:all 0.2s ease; text-transform:uppercase; letter-spacing:1px; }
  .hb-render-btn:hover      { background:#252525; color:#CCC; }
  .hb-render-btn-primary    { background:#FFD200!important; color:#000!important; border-color:#FFD200!important; }
  .hb-render-btn-primary:hover { background:#FFE44D!important; transform:translateY(-1px); box-shadow:0 4px 15px rgba(255,210,0,0.3); }
  .hb-render-btn-primary:disabled { opacity:0.4; cursor:not-allowed; transform:none; box-shadow:none; }

  .hb-backdrop { position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.82); z-index:105; }
  .hb-modal-contact { position:fixed; top:50%; left:50%; width:90%; max-width:560px; max-height:85vh; overflow-y:auto; background:#0A0A0A; border:1px solid #2A2A2A; border-radius:12px; padding:clamp(24px,4vw,40px); z-index:110; -webkit-overflow-scrolling:touch; will-change:transform,opacity; transform:translate(-50%,-50%) translateZ(0); animation:contactSlideIn 0.25s cubic-bezier(0.16,1,0.3,1) forwards; }
  @keyframes contactSlideIn { from{transform:translate(-50%,-48%) translateZ(0);opacity:0;} to{transform:translate(-50%,-50%) translateZ(0);opacity:1;} }
  .hb-contact-field   { margin-bottom:20px; }
  .hb-contact-label   { display:block; font-size:12px; font-family:'Space Mono',monospace; color:#FFD200; margin-bottom:8px; letter-spacing:1px; }
  .hb-contact-input, .hb-contact-textarea { width:100%; background:#111; border:1px solid #222; border-radius:6px; padding:12px 14px; color:#FFF; font-size:14px; font-family:'Plus Jakarta Sans',sans-serif; transition:border-color 0.2s ease; outline:none; }
  .hb-contact-input:focus, .hb-contact-textarea:focus { border-color:#FFD200; }
  .hb-contact-textarea  { resize:vertical; min-height:80px; }
  .hb-contact-submit    { width:100%; background:#FFD200; color:#000; border:none; padding:14px; border-radius:6px; font-family:'Space Mono',monospace; font-size:12.5px; font-weight:700; letter-spacing:1px; cursor:pointer; margin-top:8px; transition:all 0.2s ease; }
  .hb-contact-submit:hover { background:#FFE44D; transform:translateY(-1px); }
  .hb-contact-submit:disabled { opacity:0.6; cursor:not-allowed; transform:none; }
  .hb-social-links { display:flex; justify-content:center; gap:24px; margin-top:24px; padding-top:24px; border-top:1px solid #1A1A1A; }
  .hb-social-link  { color:#666; text-decoration:none; font-size:20px; transition:all 0.2s ease; }
  .hb-social-link:hover { color:#FFD200; transform:translateY(-2px); }
  .hb-close-btn         { background:none; border:none; color:#555; font-family:'Space Mono',monospace; font-size:11px; cursor:pointer; text-transform:uppercase; letter-spacing:1px; }
  .hb-close-btn:hover   { color:#FFF; }

  .hb-toast-bar { position:fixed; bottom:24px; left:50%; transform:translateX(-50%); background:#FFD200; color:#000; font-family:'Space Mono',monospace; font-size:clamp(10px,1.1vw,11px); font-weight:700; padding:8px 16px; border-radius:4px; z-index:200; white-space:nowrap; animation:toastIn 0.3s ease; }
  @keyframes toastIn { from{transform:translateX(-50%) translateY(10px);opacity:0;} to{transform:translateX(-50%) translateY(0);opacity:1;} }

  .hb-track-toggle-btn  { display:flex; align-items:center; justify-content:center; flex-shrink:0; width:24px; height:24px; padding:0; background:#1C1C1C; border:1px solid #2A2A2A; color:#6A6A6A; cursor:pointer; font-size:12px; line-height:1; border-radius:6px; transition:background 0.18s ease,border-color 0.18s ease,color 0.18s ease; }
  .hb-track-toggle-btn:hover { background:#242424; border-color:#444; color:#EEE; }
  .hb-track-toggle-btn.btn-on[title="Toggle visibility"]   { color:#FFD200; border-color:rgba(255,210,0,0.45); background:rgba(255,210,0,0.12); }
  .hb-track-toggle-btn[title="Mute track audio"], .hb-track-toggle-btn[title="Toggle mute"] { background:#FFD200; color:#000; border-color:#FFD200; }
  .hb-track-toggle-btn.btn-on[title="Mute track audio"], .hb-track-toggle-btn.btn-on[title="Toggle mute"] { background:#1C1C1C; color:#555; border-color:#2A2A2A; }
  .hb-track-toggle-btn[title="Toggle mute"] { font-size:10px; font-weight:700; }

  .hb-snap-indicator { position:absolute; width:2px; background:#FFD200; top:0; bottom:0; z-index:45; pointer-events:none; animation:flash 0.15s ease; }
  @keyframes flash { 0%{opacity:1;width:4px;} 100%{opacity:0.5;width:2px;} }

  .hb-footer { padding:clamp(20px,3vw,28px) clamp(20px,5vw,60px); border-top:1px solid #141414; display:flex; justify-content:space-between; align-items:center; font-size:clamp(10px,1.2vw,12px); color:#555; font-family:'Space Mono',monospace; flex-wrap:wrap; gap:12px; }

  .hb-ripple   { position:fixed; top:var(--y); left:var(--x); width:0; height:0; border-radius:50%; background:radial-gradient(circle,rgba(255,215,0,0.35) 0%,transparent 100%); transform:translate(-50%,-50%); pointer-events:none; z-index:9999; animation:rippleExpand 0.8s cubic-bezier(0.4,0,0.2,1) forwards; }
  @keyframes rippleExpand { 0%{width:0;height:0;opacity:0.8;} 100%{width:200vw;height:200vw;opacity:0;} }
  .hb-shockwave { animation:shockPulse 0.5s cubic-bezier(0.4,0,0.2,1); }
  @keyframes shockPulse { 0%{transform:scale(1);} 50%{transform:scale(0.98);} 100%{transform:scale(1);} }
  .hb-particle  { position:fixed; width:4px; height:4px; border-radius:50%; pointer-events:none; z-index:9998; animation:particleFloat 1s ease-out forwards; }
  @keyframes particleFloat { 0%{transform:translate(0,0) scale(1);opacity:1;} 100%{transform:translate(var(--dx),var(--dy)) scale(0);opacity:0;} }

  .hb-tour-highlight { position:fixed; border-radius:12px; box-shadow:0 0 0 9999px rgba(0,0,0,0.8); transition:all 0.2s ease; pointer-events:none; z-index:401; border:2px solid #FFD200; background:transparent; }
  .hb-tour-tooltip   { position:fixed; background:#0A0A0A; border:1px solid #FFD200; border-radius:12px; padding:20px; max-width:300px; pointer-events:auto; z-index:402; animation:slideUp 0.2s ease; box-shadow:0 10px 30px rgba(0,0,0,0.5); will-change:transform,opacity; }
  @keyframes slideUp { from{transform:translateY(20px);opacity:0;} to{transform:translateY(0);opacity:1;} }
  .hb-tour-title       { font-size:14px; font-weight:700; color:#FFD200; margin-bottom:8px; }
  .hb-tour-description { font-size:13px; color:#CCC; line-height:1.5; margin-bottom:16px; }
  .hb-tour-buttons     { display:flex; gap:12px; justify-content:flex-end; flex-wrap:wrap; }
  .hb-tour-btn         { background:#1A1A1A; border:none; padding:6px 16px; border-radius:6px; font-size:11px; font-weight:600; cursor:pointer; font-family:'Space Mono',monospace; }
  .hb-tour-btn-primary   { background:#FFD200; color:#000; }
  .hb-tour-btn-primary:hover { background:#FFE44D; }
  .hb-tour-btn-secondary { background:transparent; color:#888; border:1px solid #333; }
  .hb-tour-btn-secondary:hover { background:#1A1A1A; color:#FFF; }
  .hb-tour-progress    { margin-top:12px; font-size:10px; color:#555; text-align:center; }

  .hb-guide-icon    { position:fixed; bottom:clamp(16px,3vw,24px); right:clamp(16px,3vw,24px); width:clamp(40px,5vw,48px); height:clamp(40px,5vw,48px); background:#FFD200; border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer; z-index:200; font-size:clamp(18px,2.5vw,22px); box-shadow:0 4px 14px rgba(0,0,0,0.4); transition:transform 0.2s ease; }
  .hb-guide-icon:hover { transform:scale(1.1); }
  .hb-guide-overlay { position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.85); display:flex; align-items:center; justify-content:center; z-index:300; }
  .hb-guide-card    { background:#0A0A0A; border:1px solid #2A2A2A; border-radius:12px; padding:clamp(20px,4vw,40px); max-width:650px; width:90%; max-height:85vh; overflow-y:auto; position:relative; -webkit-overflow-scrolling:touch; will-change:transform,opacity; transform:translateZ(0); animation:modalSlideIn 0.25s cubic-bezier(0.16,1,0.3,1) forwards; }
  .hb-guide-title   { font-family:'Space Mono',monospace; font-size:11px; color:#FFD200; letter-spacing:2px; text-transform:uppercase; margin-bottom:6px; }
  .hb-guide-close   { position:absolute; top:18px; right:20px; background:none; border:none; color:#555; font-size:20px; cursor:pointer; line-height:1; }
  .hb-guide-close:hover { color:#FFF; }
  .hb-guide-grid    { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:16px; margin:24px 0; }
  .hb-guide-item    { padding:16px; background:#111; border-radius:8px; border-left:2px solid #FFD200; }
  .hb-guide-emoji   { font-size:22px; margin-bottom:8px; }
  .hb-guide-text    { font-size:13px; color:#CCC; line-height:1.4; }
  .hb-guide-shortcut { font-family:'Space Mono',monospace; font-size:11px; color:#FFD200; margin-top:6px; }
  .hb-replay-tour-btn { background:#1A1A1A; border:1px solid #2A2A2A; color:#FFD200; padding:10px 20px; border-radius:6px; font-family:'Space Mono',monospace; font-size:11px; cursor:pointer; width:100%; margin-top:20px; transition:all 0.2s ease; }
  .hb-replay-tour-btn:hover { background:#FFD200; color:#000; }

  .hb-easter-modal  { position:fixed; top:50%; left:50%; transform:translate(-50%,-50%) translateZ(0); background:#0A0A0A; border:2px solid #FFD200; border-radius:16px; padding:clamp(20px,4vw,32px); max-width:400px; width:90%; text-align:center; z-index:150; box-shadow:0 0 30px rgba(255,210,0,0.4); will-change:transform,opacity; animation:easterPop 0.3s cubic-bezier(0.34,1.56,0.64,1); }
  @keyframes easterPop { from{transform:translate(-50%,-50%) scale(0.7) translateZ(0);opacity:0;} to{transform:translate(-50%,-50%) scale(1) translateZ(0);opacity:1;} }
  .hb-easter-title  { font-family:'Space Mono',monospace; font-size:clamp(18px,3vw,24px); font-weight:700; color:#FFD200; margin-bottom:12px; }
  .hb-easter-text   { color:#ccc; font-size:14px; margin-bottom:24px; }
  .hb-easter-close  { position:absolute; top:12px; right:16px; background:none; border:none; color:#666; font-size:20px; cursor:pointer; }
  .hb-easter-close:hover { color:#fff; }

  @media(max-width:900px){ .hb-main-hero{grid-template-columns:1fr;gap:30px;} .hb-navbar{padding:16px 20px;} }
  @media(max-width:768px){ .hb-monitor-display{margin-top:16px;} .hb-video-viewport{height:160px;} .hb-timeline-labels-column{width:70px;} .hb-clip-block{padding:0 6px;} .hb-trim-handle{width:10px;} }
  @media(max-width:480px){ .hb-navbar{flex-direction:column;align-items:stretch;text-align:center;} .hb-nav-links{justify-content:center;} .hb-logo{align-self:center;} .hb-render-preset-grid,.hb-render-options{grid-template-columns:1fr;} }

  /* MOBILE — CapCut-style layout */
  @media (max-width: 768px) {
    .hb-navbar { flex-direction:row; align-items:center; text-align:left; flex-wrap:nowrap; padding:12px 16px; gap:10px; }
    .hb-logo { font-size:24px; letter-spacing:2px; align-self:auto; }
    .hb-logo::after { display:none; }
    .hb-nav-links { gap:8px; justify-content:flex-end; margin-left:auto; }
    .hb-nav-link { font-size:13px; padding:8px 10px; gap:6px; border:1px solid #1d1d1d; border-radius:10px; }
    .hb-nav-link::after { display:none; }
    .hb-interactive-btn { padding:9px 12px; font-size:9px; letter-spacing:0.5px; white-space:nowrap; flex-shrink:0; }

    .hb-main-hero { display:flex; flex-direction:column; gap:14px; padding:16px 16px 20px; }
    .hb-main-hero > div:first-child { order:1; }
    .hb-monitor-display { order:2; margin-top:0; border-radius:14px; }
    .hb-video-viewport { height:200px; }
    .hb-title { font-size:24px; margin-bottom:8px; letter-spacing:-0.5px; }
    .hb-summary { font-size:12.5px; line-height:1.55; margin-bottom:14px; }
    .hb-minimal-stats { margin-top:10px; }
    .hb-preview-toggle-btn { padding:12px 22px; font-size:11px; }
    .hb-inspector-section { height:auto; max-height:190px; padding:16px; }

    .hb-timeline-section { padding:18px 12px 28px; }
    .hb-section-hdr { margin-bottom:14px; }

    .hb-undo-redo-bar { padding:10px; gap:8px; border-radius:10px 10px 0 0; }
    .hb-undo-redo-btn { flex:1; justify-content:center; padding:11px 6px; font-size:11px; border-radius:8px; }
    .hb-history-status { display:none; }

    .hb-timeline-editor-frame { flex-direction:column; overflow-x:hidden; border-radius:0 0 10px 10px; }
    .hb-timeline-workspace { order:1; min-width:0; }
    .hb-premiere-toolbar {
      order:2; flex-direction:row; width:100%; height:auto;
      padding:10px 8px; gap:8px; justify-content:space-between;
      border-right:none; border-top:1px solid #222; background:#101010;
    }
    .hb-tool-icon {
      flex:1; width:auto; height:auto; min-height:54px;
      flex-direction:column; gap:5px; padding:8px 4px;
      font-size:20px; border-radius:12px; background:#181818; border:1px solid #232323;
    }
    .hb-tool-icon::after {
      display:block; position:static; opacity:1; content:attr(data-tooltip);
      background:none; border:none; padding:0; font-size:9px; letter-spacing:0; line-height:1; color:#8a8a8a;
    }
    .hb-tool-icon.active-tool::after  { color:#000; }
    .hb-tool-icon.color-active::after { color:#fff; }

    .hb-timeline-labels-column { width:78px; }
    .hb-label-cell { font-size:8.5px; padding:5px 6px; gap:5px; flex-wrap:nowrap; align-items:flex-start; justify-content:center; }
    .hb-label-name { font-size:8px; letter-spacing:0.3px; opacity:0.65; text-transform:uppercase; }
    .hb-track-controls { gap:6px; width:100%; }
    .hb-track-toggle-btn { width:28px; height:28px; min-width:28px; padding:0; font-size:14px; border-radius:8px; }
    .hb-trim-handle { width:16px; }
    .hb-clip-block { font-size:11px; }

    .hb-footer { flex-direction:column; text-align:center; gap:6px; padding:22px 16px; }
    .hb-guide-icon { bottom:20px; right:16px; width:48px; height:48px; }

    .hb-render-overlay { align-items:center; padding:0 16px; }
    .hb-render-modal { width:90%; max-width:420px; max-height:80vh; border-radius:14px; }
    .hb-render-header { border-radius:14px 14px 0 0; padding:16px 18px; }
    .hb-render-body { padding:16px 18px; gap:16px; }
    .hb-render-footer { padding:14px 18px; border-radius:0 0 14px 14px; }

    .hb-modal-contact { width:90%; max-width:420px; max-height:80vh; padding:24px 22px; border-radius:14px; }
  }

  @keyframes hbSheetUp { from { transform:translateY(100%); } to { transform:translateY(0); } }

  @media (max-width: 480px) {
    .hb-nav-link span:last-child { display:none; }
    .hb-nav-link { width:42px; height:42px; justify-content:center; padding:0; border-radius:50%; }
    .hb-nav-icon { font-size:18px; }
    .hb-logo { font-size:22px; }
    .hb-video-viewport { height:180px; }
    .hb-tool-icon { font-size:18px; min-height:50px; }
    .hb-tool-icon::after { font-size:8.5px; }
  }
`;

/* ═══ COMPONENT ══════════════════════════════════════════════════ */
export default function PremierePortfolio() {

  /* ── State ─────────────────────────────────────────────────── */
  const [activeClip,        setActiveClip]        = useState(null);
  const [isPlaying,         setIsPlaying]         = useState(false);
  const [playheadPct,       setPlayheadPct]       = useState(2);
  const [openExporter,      setOpenExporter]      = useState(false);
  const [openContact,       setOpenContact]       = useState(false);
  const [showGuide,         setShowGuide]         = useState(false);
  const [showTour,          setShowTour]          = useState(false);
  const [tourStep,          setTourStep]          = useState(0);
  const [currentYear]                             = useState(new Date().getFullYear());
  const [skillTab,          setSkillTab]          = useState(0);

  const [logoStyle,         setLogoStyle]         = useState("gold");
  const [ripples,           setRipples]           = useState([]);
  const [particles,         setParticles]         = useState([]);
  const [shockwave,         setShockwave]         = useState(false);

  const [resumeType,        setResumeType]        = useState("technical");
  const [renderQuality,     setRenderQuality]     = useState("high");
  const [renderProgress,    setRenderProgress]    = useState(0);
  const [isRendering,       setIsRendering]       = useState(false);
  const [renderComplete,    setRenderComplete]    = useState(false);
  const [estimatedTime,     setEstimatedTime]     = useState(3);

  const [contactName,       setContactName]       = useState("");
  const [contactEmail,      setContactEmail]      = useState("");
  const [contactPhone,      setContactPhone]      = useState("");
  const [contactMessage,    setContactMessage]    = useState("");
  const [contactCooldown,   setContactCooldown]   = useState(false);
  const [contactSubmitting, setContactSubmitting] = useState(false);

  const [activeTool,        setActiveTool]        = useState("selection");
  const [toastMessage,      setToastMessage]      = useState("");
  const [isScrubbing,       setIsScrubbing]       = useState(false);
  const [editingClipId,     setEditingClipId]     = useState(null);

  const [trackVisibility,   setTrackVisibility]   = useState({ V1:true, V2:true, V3:true, A1:false, A2:false });
  const [trackMute,         setTrackMute]         = useState({ V1:false, V2:false, V3:false });

  const [razorPreviewX,     setRazorPreviewX]     = useState(null);
  const [hoveredClipForRazor,setHoveredClipForRazor] = useState(null);
  const [snapPosition,      setSnapPosition]      = useState(null);

  const [history,           setHistory]           = useState([]);
  const [historyIndex,      setHistoryIndex]      = useState(-1);
  const [isUndoRedoAction,  setIsUndoRedoAction]  = useState(false);

  const [draggingClip,      setDraggingClip]      = useState(null);
  const [dragStartPercent,  setDragStartPercent]  = useState(0);
  const [dragStartLeftPct,  setDragStartLeftPct]  = useState(0);

  const [trimmingClip,      setTrimmingClip]      = useState(null);
  const [trimSide,          setTrimSide]          = useState(null);
  const [trimStartPercent,  setTrimStartPercent]  = useState(0);
  const [trimStartLeft,     setTrimStartLeft]     = useState(0);
  const [trimStartWidth,    setTrimStartWidth]    = useState(0);

  const [nextClipId,        setNextClipId]        = useState(6);
  const [clips,             setClips]             = useState([...PORTFOLIO_CLIPS]);
  const [showEasterModal,   setShowEasterModal]   = useState(false);
  const [timelineWidthPx,   setTimelineWidthPx]   = useState(INITIAL_TIMELINE_W);

  /* ── Refs ───────────────────────────────────────────────────── */
  const clickCountRef      = useRef(0);
  const clickTimerRef      = useRef(null);
  const renderIntervalRef  = useRef(null);
  const tracksContainerRef = useRef(null);
  const contentWrapperRef  = useRef(null);
  const videoRef           = useRef(null);
  const audioRef           = useRef(null);
  const rafRef             = useRef(null);
  const lastRafTime        = useRef(null);
  const isPlayingRef       = useRef(false);
  const frameCounter       = useRef(0);

  // Refs for pointer-move batching
  const pendingClientX     = useRef(null);
  const pendingClientY     = useRef(null);
  const rafProcessRef      = useRef(null);

  // Refs to track active drag/trim for history skipping
  const isDraggingRef      = useRef(false);
  const isTrimmingRef      = useRef(false);

  const [tourRect,         setTourRect]         = useState(null);
  const [tourTooltipPos,   setTourTooltipPos]   = useState(null);

  /* ── Helper ─────────────────────────────────────────────────── */
  const getDotStatus = (level) => {
    const filled = Math.round(level / 20);
    return Array(5).fill(null).map((_, i) => i < filled);
  };

  /* ── History init ───────────────────────────────────────────── */
  useEffect(() => {
    setHistory([JSON.parse(JSON.stringify(PORTFOLIO_CLIPS))]);
    setHistoryIndex(0);
  }, []);

  /* ── FIX: History tracking effect – skip during drag/trim ── */
  useEffect(() => {
    // Skip history tracking while actively dragging or trimming
    if (isDraggingRef.current || isTrimmingRef.current) return;

    if (!isUndoRedoAction && history.length > 0) {
      const curr = JSON.parse(JSON.stringify(clips));
      if (JSON.stringify(curr) !== JSON.stringify(history[historyIndex])) {
        const next = [...history.slice(0, historyIndex + 1), curr].slice(-50);
        setHistory(next);
        setHistoryIndex(next.length - 1);
      }
    }
    setIsUndoRedoAction(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clips, isUndoRedoAction]);

  /* ── Tour ───────────────────────────────────────────────────── */
  useEffect(() => {
    if (!localStorage.getItem('inano_timeline_visited')) {
      setShowTour(true);
      localStorage.setItem('inano_timeline_visited', 'true');
    }
  }, []);

  const tourSteps = [
    { title:"🎬 Welcome",      description:"This is my interactive portfolio timeline. Edit the clips like in Premiere Pro.", element:".hb-main-hero",          position:"bottom" },
    { title:"🎛️ Tools",       description:"Selection (V) – drag & trim. Razor (C) – slice. Rename (R). Color (G).",         element:".hb-premiere-toolbar",    position:"right"  },
    { title:"▶️ Playback",     description:"Press Play to scrub through the timeline. The monitor shows the clip from the exact position.", element:".hb-preview-toggle-btn", position:"bottom" },
    { title:"↩️ Undo / Redo",  description:"Full history – Ctrl+Z / Ctrl+Shift+Z (Cmd on Mac).",                             element:".hb-undo-redo-bar",       position:"top"    }
  ];

  const updateTourPosition = useCallback(() => {
    if (!showTour) return;
    const step = tourSteps[tourStep];
    if (!step) return;
    const el = document.querySelector(step.element);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setTourRect(rect);
    const tw = Math.min(300, window.innerWidth - 20), th = 160;
    let top, left;
    if      (step.position === "top")    { top = rect.top - th - 10;                   left = rect.left + rect.width / 2 - tw / 2; }
    else if (step.position === "bottom") { top = rect.bottom + 10;                     left = rect.left + rect.width / 2 - tw / 2; }
    else if (step.position === "left")   { top = rect.top + rect.height / 2 - th / 2; left = rect.left - tw - 10; }
    else                                 { top = rect.top + rect.height / 2 - th / 2; left = rect.right + 10; }
    top  = Math.max(10, Math.min(window.innerHeight - th - 10, top));
    left = Math.max(10, Math.min(window.innerWidth  - tw - 10, left));
    setTourTooltipPos({ top, left });
  }, [showTour, tourStep]);

  useEffect(() => {
    if (!showTour) return;
    updateTourPosition();
    const onScroll = () => requestAnimationFrame(updateTourPosition);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateTourPosition);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', updateTourPosition); };
  }, [showTour, tourStep, updateTourPosition]);

  /* ── Scroll lock ────────────────────────────────────────────── */
  const lockPageScroll   = useCallback(() => { document.body.style.overflow = 'hidden'; document.body.style.touchAction = 'none'; }, []);
  const unlockPageScroll = useCallback(() => { document.body.style.overflow = '';       document.body.style.touchAction = '';     }, []);

  /* ── Visual effects ─────────────────────────────────────────── */
  const createRipple = useCallback((x, y) => {
    const id = Date.now() + Math.random();
    setRipples(p => [...p, { id, x, y }]);
    setTimeout(() => setRipples(p => p.filter(i => i.id !== id)), 800);
  }, []);

  /* ── FIX: Particle colors stored at creation time ────────── */
  const createParticles = useCallback((x, y) => {
    const ps = Array.from({ length: 10 }, (_, i) => {
      const a = Math.random() * Math.PI * 2;
      const v = 30 + Math.random() * 60;
      const hue = Math.random() * 360;
      return {
        id: Date.now() + i,
        x, y,
        dx: Math.cos(a) * v,
        dy: Math.sin(a) * v,
        color: `hsl(${hue}, 100%, 50%)`
      };
    });
    setParticles(p => [...p, ...ps]);
    setTimeout(() => setParticles(p => p.filter(i => !ps.some(n => n.id === i.id))), 800);
  }, []);

  const triggerShockwave = useCallback(() => { setShockwave(true); setTimeout(() => setShockwave(false), 400); }, []);
  const triggerToast     = useCallback((msg) => { setToastMessage(msg); setTimeout(() => setToastMessage(""), 2600); }, []);

  /* ── Logo ───────────────────────────────────────────────────── */
  const toggleLogo = useCallback((e) => {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    createRipple(clientX, clientY); createParticles(clientX, clientY); triggerShockwave();
    const styles = ["gold","cyan","magenta","electric"];
    setLogoStyle(s => { const next = styles[(styles.indexOf(s)+1)%styles.length]; triggerToast(`✨ ${next.charAt(0).toUpperCase()+next.slice(1)} mode`); return next; });
    clickCountRef.current += 1;
    if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    if (clickCountRef.current === 3) { clickCountRef.current = 0; setShowEasterModal(true); return; }
    clickTimerRef.current = setTimeout(() => { clickCountRef.current = 0; }, 800);
  }, [createRipple, createParticles, triggerShockwave, triggerToast]);

  /* ── Render / Download ──────────────────────────────────────── */
  const handleDownload = useCallback(() => {
    const file = resumeType === 'technical' ? 'resume_technical.pdf' : 'resume_creative.pdf';
    const a = document.createElement('a');
    a.href = `/assets/${file}`;
    a.download = `Abhishek_Dutta_${resumeType === 'technical' ? 'Technical' : 'Creative'}_Resume.pdf`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setOpenExporter(false); setIsRendering(false); setRenderProgress(0); setRenderComplete(false);
    triggerToast("✅ Resume downloaded");
  }, [resumeType, triggerToast]);

  const cancelRender = useCallback(() => {
    if (renderIntervalRef.current) clearInterval(renderIntervalRef.current);
    setIsRendering(false); setRenderProgress(0); setRenderComplete(false);
  }, []);

  const startRender = useCallback(() => {
    if (isRendering) return;
    setIsRendering(true); setRenderProgress(0); setRenderComplete(false);
    const qm = renderQuality === 'high' ? 1 : renderQuality === 'medium' ? 0.6 : 0.3;
    setEstimatedTime(Math.round(3 * qm));
    let progress = 0;
    renderIntervalRef.current = setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        clearInterval(renderIntervalRef.current);
        setIsRendering(false); setRenderComplete(true); setRenderProgress(100);
        setTimeout(() => handleDownload(), 500);
      }
      setRenderProgress(Math.min(progress, 100));
    }, 200);
  }, [isRendering, renderQuality, handleDownload]);

  /* ── Contact form ───────────────────────────────────────────── */
  const handleContactSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (contactCooldown) { triggerToast("⏳ Please wait before sending another message"); return; }
    setContactSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('name', contactName); fd.append('email', contactEmail);
      fd.append('phone', contactPhone); fd.append('message', contactMessage);
      fd.append('_honey', ''); fd.append('_captcha', 'false');
      fd.append('_template', 'table');
      fd.append('_subject', `Portfolio Contact from ${contactName}`);
      const res = await fetch('https://formsubmit.co/ajax/duttaabhishek704@gmail.com', { method:'POST', body:fd });
      if (res.ok) {
        triggerToast("✨ Message sent! I'll reply soon.");
        setContactName(""); setContactEmail(""); setContactPhone(""); setContactMessage("");
        setContactCooldown(true);
        setTimeout(() => setContactCooldown(false), 10000);
        setTimeout(() => setOpenContact(false), 1500);
      } else { triggerToast("⚠️ Delivery failed. Email me at duttaabhishek704@gmail.com"); }
    } catch { triggerToast("⚠️ Network error. Email me at duttaabhishek704@gmail.com"); }
    finally { setContactSubmitting(false); }
  }, [contactName, contactEmail, contactPhone, contactMessage, contactCooldown, triggerToast]);

  /* ── Timeline helpers ───────────────────────────────────────── */
  const getPercentageFromX = useCallback((clientX) => {
    if (!tracksContainerRef.current) return 0;
    const c = tracksContainerRef.current;
    const pct = ((clientX - c.getBoundingClientRect().left + c.scrollLeft) / timelineWidthPx) * 100;
    return Math.max(0, Math.min(100, pct));
  }, [timelineWidthPx]);

  const getSnappedPosition = useCallback((val, ignore = []) => {
    const pts = [0, 100];
    clips.forEach(c => { if (!ignore.includes(c.id)) { pts.push(c.s); pts.push(c.s + c.w); } });
    let closest = null, minD = SNAP_THRESHOLD;
    pts.forEach(p => { const d = Math.abs(val - p); if (d < minD) { minD = d; closest = p; } });
    return closest;
  }, [clips]);

  const handleOverlap = useCallback((id, start, width, track) => {
    let updated = [...clips];
    const end = start + width;
    updated.filter(c => c.id !== id && c.track === track && !(c.s + c.w <= start || c.s >= end)).forEach(o => {
      if (o.s < start) { updated = updated.map(c => c.id === o.id ? { ...c, w: start - c.s } : c); }
      else {
        if (end < o.s + o.w) { updated = updated.map(c => c.id === o.id ? { ...c, s: end, w: o.s + o.w - end } : c); }
        else { updated = updated.filter(c => c.id !== o.id); if (activeClip === o.id) setActiveClip(id); }
      }
    });
    return updated;
  }, [clips, activeClip]);

  /* ── Derived: what's under the playhead ────────────────────── */
  const activeTracksAtPlayhead = clips.filter(clip => {
    if (clip.track.startsWith("V") && !trackVisibility[clip.track]) return false;
    if (clip.track.startsWith("A") &&  trackVisibility[clip.track] === true) return false;
    return playheadPct >= clip.s && playheadPct <= clip.s + clip.w;
  });
  const selectedVideo    = activeTracksAtPlayhead.find(c => c.track.startsWith("V")) ?? null;
  const selectedAudio    = activeTracksAtPlayhead.find(c => c.track.startsWith("A")) ?? null;
  const selectedClipData = selectedVideo || selectedAudio;

  /* Keep isPlayingRef in sync */
  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);

  /* ── FIX: Playback via requestAnimationFrame (throttled to ~30fps) ── */
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastRafTime.current = null;
      frameCounter.current = 0;
      return;
    }
    lastRafTime.current = null;
    frameCounter.current = 0;
    const tick = (ts) => {
      if (!isPlayingRef.current) return;
      if (lastRafTime.current === null) lastRafTime.current = ts;
      const delta = Math.min(ts - lastRafTime.current, 100);
      lastRafTime.current = ts;
      frameCounter.current++;
      // Throttle to ~30fps: update every other frame
      if (frameCounter.current % 2 === 0) {
        setPlayheadPct(p => {
          const next = p + (delta / 50) * 0.8;
          return next >= 99.5 ? 0 : next;
        });
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [isPlaying]);

  /* ── FIX: Play/pause media AND seek to correct clip position ── */
  useEffect(() => {
    const video = videoRef.current;
    const audio = audioRef.current;

    const seekAndPlay = (media, clip) => {
      if (!media || !clip) return;
      if (media.readyState >= 1 && isFinite(media.duration)) {
        const progress = Math.max(0, Math.min(1, (playheadPct - clip.s) / clip.w));
        media.currentTime = progress * media.duration;
      }
      media.play().catch(() => {});
    };

    if (isPlaying) {
      seekAndPlay(video, selectedVideo);
      seekAndPlay(audio, selectedAudio);
    } else {
      if (video && !video.paused) video.pause();
      if (audio && !audio.paused) audio.pause();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, selectedVideo?.id, selectedAudio?.id]);

  /* ── FIX: Scrub → seek video/audio frame to match playhead ─── */
  useEffect(() => {
    if (isPlayingRef.current) return;

    const video = videoRef.current;
    if (video && selectedVideo && video.readyState >= 1 && isFinite(video.duration)) {
      const progress = Math.max(0, Math.min(1, (playheadPct - selectedVideo.s) / selectedVideo.w));
      const target   = progress * video.duration;
      if (Math.abs(video.currentTime - target) > 0.05) video.currentTime = target;
    }

    const audio = audioRef.current;
    if (audio && selectedAudio && audio.readyState >= 1 && isFinite(audio.duration)) {
      const progress = Math.max(0, Math.min(1, (playheadPct - selectedAudio.s) / selectedAudio.w));
      const target   = progress * audio.duration;
      if (Math.abs(audio.currentTime - target) > 0.05) audio.currentTime = target;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playheadPct, selectedVideo?.id, selectedAudio?.id]);

  /* ── FIX: Pointer-move batching with RAF ──────────────────── */
  const processPendingMove = useCallback(() => {
    if (pendingClientX.current === null || pendingClientY.current === null) {
      rafProcessRef.current = null;
      return;
    }

    const clientX = pendingClientX.current;
    const clientY = pendingClientY.current;
    const cur = getPercentageFromX(clientX);

    if (activeTool === "razor") {
      const c = tracksContainerRef.current;
      if (c) {
        const x = ((clientX - c.getBoundingClientRect().left + c.scrollLeft) / timelineWidthPx) * 100;
        setRazorPreviewX(Math.max(0, Math.min(100, x)));
        setHoveredClipForRazor(clips.find(cl => x >= cl.s && x <= cl.s + cl.w) ?? null);
      }
    } else {
      setRazorPreviewX(null);
      setHoveredClipForRazor(null);
    }

    if (isScrubbing) {
      setPlayheadPct(cur);
      pendingClientX.current = null;
      pendingClientY.current = null;
      rafProcessRef.current = null;
      return;
    }

    if (trimmingClip) {
      isTrimmingRef.current = true;
      const delta = cur - trimStartPercent;
      if (trimSide === "right") {
        const newW = Math.max(1, trimStartWidth + delta);
        const end  = trimStartLeft + newW;
        if (end > 100) setTimelineWidthPx(p => Math.max(p, Math.ceil(end * PIXELS_PER_PCT * 1.2)));
        setClips(prev => prev.map(c => c.id === trimmingClip.id ? { ...c, w: newW } : c));
      } else {
        const newL = Math.max(0, trimStartLeft + delta);
        const newW = Math.max(1, trimStartLeft + trimStartWidth - newL);
        setClips(prev => prev.map(c => c.id === trimmingClip.id ? { ...c, s: newL, w: newW } : c));
      }
    }

    if (draggingClip) {
      isDraggingRef.current = true;
      let next = dragStartLeftPct + (cur - dragStartPercent);
      const maxEnd = next + draggingClip.w;
      if (maxEnd > 100) setTimelineWidthPx(p => Math.max(p, Math.ceil(maxEnd * PIXELS_PER_PCT * 1.2)));
      next = Math.max(0, Math.min(next, 100 - draggingClip.w));
      const snapped = getSnappedPosition(next, [draggingClip.id]);
      if (snapped !== null) { next = snapped; setSnapPosition(snapped); setTimeout(() => setSnapPosition(null), 200); }
      const rect = tracksContainerRef.current?.getBoundingClientRect();
      if (rect) {
        const lane = ALL_LANES[Math.max(0, Math.min(ALL_LANES.length-1, Math.floor((clientY - rect.top - 26) / 52)))];
        let updated = handleOverlap(draggingClip.id, next, draggingClip.w, lane);
        updated = updated.map(c => c.id === draggingClip.id ? { ...c, s: next, track: lane } : c);
        setClips(updated);
      }
    }

    pendingClientX.current = null;
    pendingClientY.current = null;
    rafProcessRef.current = null;
  }, [
    activeTool, isScrubbing, trimmingClip, draggingClip,
    trimStartPercent, trimSide, trimStartLeft, trimStartWidth,
    dragStartPercent, dragStartLeftPct,
    clips, timelineWidthPx,
    getPercentageFromX, getSnappedPosition, handleOverlap
  ]);

  /* ── FIX: Clip interactions ────────────────────────────────── */
  const handleClipMouseDown = useCallback((clip, e) => {
    e.stopPropagation();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    if (activeTool === "razor") {
      const pct = getPercentageFromX(clientX);
      if (pct > clip.s && pct < clip.s + clip.w) {
        const split = pct - clip.s;
        if (split > 2 && split < clip.w - 2) {
          const nc = { ...clip, id: nextClipId, s: pct, w: clip.w - split, title: clip.title.replace(/(\.[^.]+)?$/, '_Cut$1') };
          setClips(p => [...p.map(c => c.id === clip.id ? { ...c, w: split } : c), nc]);
          setNextClipId(n => n + 1);
          triggerToast("✂️ Clip sliced");
        } else triggerToast("⚠️ Too close to clip edge");
      }
      return;
    }
    if (activeTool !== "selection" || editingClipId) return;
    setActiveClip(clip.id); setIsPlaying(false);
    setDraggingClip(clip);
    setDragStartPercent(getPercentageFromX(clientX));
    setDragStartLeftPct(clip.s);
    isDraggingRef.current = true;
    lockPageScroll();
  }, [activeTool, editingClipId, getPercentageFromX, nextClipId, lockPageScroll, triggerToast]);

  const handleTrimStart = useCallback((clip, side, e) => {
    e.preventDefault(); e.stopPropagation();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    setIsPlaying(false); setTrimmingClip(clip); setTrimSide(side);
    setTrimStartPercent(getPercentageFromX(clientX));
    setTrimStartLeft(clip.s); setTrimStartWidth(clip.w);
    isTrimmingRef.current = true;
    lockPageScroll();
  }, [getPercentageFromX, lockPageScroll]);

  /* ── Mouse / Touch move + up (batched) ────────────────────── */
  useEffect(() => {
    const handleMove = (e) => {
      e.preventDefault();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;

      // Store the latest position
      pendingClientX.current = clientX;
      pendingClientY.current = clientY;

      // Schedule a single RAF processing pass if not already scheduled
      if (!rafProcessRef.current) {
        rafProcessRef.current = requestAnimationFrame(processPendingMove);
      }
    };

    const handleUp = () => {
      // Process any pending move one last time
      if (rafProcessRef.current) {
        cancelAnimationFrame(rafProcessRef.current);
        rafProcessRef.current = null;
      }
      if (pendingClientX.current !== null) {
        processPendingMove();
      }
      unlockPageScroll();
      if (isScrubbing)  setIsScrubbing(false);
      if (draggingClip) {
        setDraggingClip(null);
        isDraggingRef.current = false;
        triggerToast("Clip moved");
        // Commit history after drag ends
        const curr = JSON.parse(JSON.stringify(clips));
        if (history.length > 0 && JSON.stringify(curr) !== JSON.stringify(history[historyIndex])) {
          const next = [...history.slice(0, historyIndex + 1), curr].slice(-50);
          setHistory(next);
          setHistoryIndex(next.length - 1);
        }
      }
      if (trimmingClip) {
        setTrimmingClip(null);
        setTrimSide(null);
        isTrimmingRef.current = false;
        triggerToast("Clip trimmed");
        // Commit history after trim ends
        const curr = JSON.parse(JSON.stringify(clips));
        if (history.length > 0 && JSON.stringify(curr) !== JSON.stringify(history[historyIndex])) {
          const next = [...history.slice(0, historyIndex + 1), curr].slice(-50);
          setHistory(next);
          setHistoryIndex(next.length - 1);
        }
      }
      setRazorPreviewX(null);
      setHoveredClipForRazor(null);
      pendingClientX.current = null;
      pendingClientY.current = null;
    };

    const needsMove = isScrubbing || !!draggingClip || !!trimmingClip || activeTool === "razor";
    if (needsMove) {
      window.addEventListener("mousemove", handleMove);
      if (isScrubbing || draggingClip || trimmingClip) {
        window.addEventListener("touchmove", handleMove, { passive: false });
      }
    }
    if (isScrubbing || !!draggingClip || !!trimmingClip) {
      window.addEventListener("mouseup",      handleUp);
      window.addEventListener("touchend",     handleUp);
      window.addEventListener("touchcancel",  handleUp);
    }
    return () => {
      window.removeEventListener("mousemove",    handleMove);
      window.removeEventListener("touchmove",    handleMove);
      window.removeEventListener("mouseup",      handleUp);
      window.removeEventListener("touchend",     handleUp);
      window.removeEventListener("touchcancel",  handleUp);
      if (rafProcessRef.current) {
        cancelAnimationFrame(rafProcessRef.current);
        rafProcessRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isScrubbing, draggingClip, trimmingClip,
    dragStartPercent, dragStartLeftPct,
    trimStartPercent, trimSide, trimStartLeft, trimStartWidth,
    activeTool, clips, timelineWidthPx,
    lockPageScroll, unlockPageScroll, triggerToast,
    processPendingMove
  ]);

  /* ── Undo / Redo ────────────────────────────────────────────── */
  const handleUndo = useCallback(() => {
    if (historyIndex > 0) { setIsUndoRedoAction(true); const i=historyIndex-1; setHistoryIndex(i); setClips(JSON.parse(JSON.stringify(history[i]))); triggerToast("↩️ Undo"); }
    else triggerToast("Nothing to undo");
  }, [historyIndex, history, triggerToast]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length-1) { setIsUndoRedoAction(true); const i=historyIndex+1; setHistoryIndex(i); setClips(JSON.parse(JSON.stringify(history[i]))); triggerToast("↪️ Redo"); }
    else triggerToast("Nothing to redo");
  }, [historyIndex, history, triggerToast]);

  /* ── Keyboard shortcuts ─────────────────────────────────────── */
  useEffect(() => {
    const h = (e) => {
      if ((e.metaKey||e.ctrlKey)&&e.key==='z'&&!e.shiftKey) { e.preventDefault(); handleUndo(); }
      if (((e.metaKey||e.ctrlKey)&&e.key==='z'&&e.shiftKey)||(e.ctrlKey&&e.key==='y')) { e.preventDefault(); handleRedo(); }
      if (activeClip&&(e.key==="Delete"||e.key==="Backspace")&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        setClips(p => { const f = p.filter(c => c.id!==activeClip); setActiveClip(f.length?f[0].id:null); return f; });
        triggerToast("🗑️ Clip removed");
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [handleUndo, handleRedo, activeClip, triggerToast]);

  /* ── Cleanup ────────────────────────────────────────────────── */
  useEffect(() => {
    return () => {
      if (renderIntervalRef.current) clearInterval(renderIntervalRef.current);
      if (clickTimerRef.current)     clearTimeout(clickTimerRef.current);
      if (rafRef.current)            cancelAnimationFrame(rafRef.current);
      if (rafProcessRef.current)     cancelAnimationFrame(rafProcessRef.current);
    };
  }, []);

  const handleScrubStart = useCallback((e) => {
    e.preventDefault();
    setIsPlaying(false); setIsScrubbing(true);
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    setPlayheadPct(getPercentageFromX(clientX));
    lockPageScroll();
  }, [getPercentageFromX, lockPageScroll]);

  const toggleTrackMute = useCallback((lane) => {
    setTrackMute(prev => {
      const next = { ...prev, [lane]: !prev[lane] };
      if (videoRef.current && selectedVideo?.track === lane) videoRef.current.muted = next[lane];
      triggerToast(next[lane] ? `🔇 ${lane} muted` : `🔊 ${lane} unmuted`);
      return next;
    });
  }, [selectedVideo, triggerToast]);

  const WAVE_HEIGHTS = [0.4, 0.75, 1, 0.55, 0.9, 0.6, 0.35, 0.8, 0.5, 0.7];

  /* ══════════════════════════════════════════════════════════════
     RENDER
  ══════════════════════════════════════════════════════════════ */
  return (
    <div className={`hb-root${shockwave ? " hb-shockwave" : ""}`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {ripples.map(r  => <div key={r.id}  className="hb-ripple"   style={{ "--x":`${r.x}px`,"--y":`${r.y}px` }} />)}
      {particles.map(p => <div key={p.id} className="hb-particle" style={{ left:p.x, top:p.y, background:p.color, "--dx":`${p.dx}px`, "--dy":`${p.dy}px` }} />)}

      {toastMessage && <div className="hb-toast-bar">{toastMessage}</div>}
      <div className="hb-guide-icon" onClick={()=>setShowGuide(true)} title="Open guide">❔</div>

      {/* Tour */}
      {showTour && tourRect && (
        <>
          <div className="hb-tour-highlight" style={{ top:tourRect.top-8, left:tourRect.left-8, width:tourRect.width+16, height:tourRect.height+16 }} />
          {tourTooltipPos && (
            <div className="hb-tour-tooltip" style={{ top:tourTooltipPos.top, left:tourTooltipPos.left }}>
              <div className="hb-tour-title">{tourSteps[tourStep].title}</div>
              <div className="hb-tour-description">{tourSteps[tourStep].description}</div>
              <div className="hb-tour-buttons">
                {tourStep>0 && <button className="hb-tour-btn hb-tour-btn-secondary" onClick={()=>setTourStep(s=>s-1)}>← Back</button>}
                <button className="hb-tour-btn hb-tour-btn-secondary" onClick={()=>{setShowTour(false);setTourStep(0);}}>Skip</button>
                <button className="hb-tour-btn hb-tour-btn-primary" onClick={()=>{ if(tourStep<tourSteps.length-1) setTourStep(s=>s+1); else{setShowTour(false);setTourStep(0);triggerToast("🎉 You're all set!");} }}>
                  {tourStep===tourSteps.length-1?"✨ Done":"Next →"}
                </button>
              </div>
              <div className="hb-tour-progress">Step {tourStep+1} of {tourSteps.length}</div>
            </div>
          )}
        </>
      )}

      {/* Guide */}
      {showGuide && (
        <div className="hb-guide-overlay" onClick={()=>setShowGuide(false)}>
          <div className="hb-guide-card" onClick={e=>e.stopPropagation()} onTouchStart={e=>e.stopPropagation()}>
            <button className="hb-guide-close" onClick={()=>setShowGuide(false)}>✕</button>
            <div className="hb-guide-title">INTERACTIVE PORTFOLIO</div>
            <div style={{fontSize:22,fontWeight:700,marginBottom:8,color:"#FFF"}}>Edit my work. Your way.</div>
            <p style={{color:"#888",fontSize:14,lineHeight:1.6}}>Rearrange, trim, slice, or recolour clips. The timeline works just like Premiere Pro.</p>
            <div className="hb-guide-grid">
              {[["⬈","Drag & resize clips – snaps, auto-trims overlaps","Selection (V)"],["✂️","Click a clip to slice it","Razor (C)"],["✎","Click a clip to rename it","Rename (R)"],["🎨","Cycle clip colours","Color (G)"],["↩️","Full undo / redo","Ctrl+Z / Ctrl+Shift+Z"],["🗑️","Select + Delete/Backspace to remove",""]].map(([emoji,text,short])=>(
                <div key={emoji} className="hb-guide-item">
                  <div className="hb-guide-emoji">{emoji}</div>
                  <div className="hb-guide-text">{text}</div>
                  {short && <div className="hb-guide-shortcut">{short}</div>}
                </div>
              ))}
            </div>
            <button className="hb-replay-tour-btn" onClick={()=>{setShowGuide(false);setTourStep(0);setShowTour(true);}}>🔄 Replay walkthrough</button>
          </div>
        </div>
      )}

      {/* Easter egg */}
      {showEasterModal && (
        <>
          <div className="hb-render-overlay" onClick={()=>setShowEasterModal(false)} />
          <div className="hb-easter-modal">
            <button className="hb-easter-close" onClick={()=>setShowEasterModal(false)}>✕</button>
            <div className="hb-easter-title">🎉 YOU FOUND IT!</div>
            <div className="hb-easter-text"><br/><b>Thanks for exploring my portfolio! Stay Curious!</b></div>
          </div>
        </>
      )}

      <div className="hb-content-wrapper" ref={contentWrapperRef}>

        {/* Navbar */}
        <nav className="hb-navbar">
          <div className={`hb-logo logo-${logoStyle}`} data-fullname="Abhishek Dutta" onClick={toggleLogo} title="Click ME!!!!">AD</div>
          <div className="hb-nav-links">
            <div className="hb-nav-link" onClick={()=>setOpenContact(true)}><span className="hb-nav-icon">✉️</span><span>Connect</span></div>
          </div>
          <button className="hb-interactive-btn" onClick={()=>{setOpenExporter(true);cancelRender();}}>Render Resume</button>
        </nav>

        {/* Hero */}
        <main className="hb-main-hero">
          <div>
            <h1 className="hb-title">{ME.name}</h1>
            <p className="hb-summary">{ME.summary}</p>
            <div style={{display:"flex",gap:14,marginBottom:6,flexWrap:"wrap",alignItems:"center"}}>
              <button className={`hb-preview-toggle-btn${isPlaying?" btn-active-state":""}`} onClick={()=>setIsPlaying(p=>!p)}>
                {isPlaying?"⏹ Stop":"▶ Play Cut"}
              </button>
              <span style={{fontSize:11,fontFamily:"Space Mono",color:"#444"}}>
                {String(Math.floor(playheadPct/100*40)).padStart(2,"0")}:{String(Math.floor((playheadPct/100*40%1)*60)).padStart(2,"0")}
              </span>
            </div>
            <div className="hb-minimal-stats">
              <div className="hb-stat-dot"/>
              <span className="hb-stat-text">{clips.length} projects · {ME.location}</span>
            </div>
          </div>

          {/* Monitor */}
          <div className="hb-monitor-display">
            <div className="hb-video-viewport">
              <div className="hb-video-scanline" />

              {selectedAudio?.src && (
                <audio key={`a-${selectedAudio.id}`} ref={audioRef} src={selectedAudio.src} loop style={{display:"none"}} />
              )}

              {selectedVideo?.src && (
                <video
                  key={`v-${selectedVideo.id}`}
                  ref={videoRef}
                  className="hb-monitor-media"
                  src={selectedVideo.src}
                  muted={trackMute[selectedVideo.track] || false}
                  loop playsInline
                  disablePictureInPicture
                  style={{opacity: trackVisibility[selectedVideo.track] ? 1 : 0.3}}
                />
              )}

              {!selectedVideo && selectedAudio && (
                <div className="hb-audio-monitor">
                  <div className="hb-audio-monitor-icon">{selectedAudio.thumbnail}</div>
                  <div className="hb-audio-monitor-title" style={{color:selectedAudio.color}}>
                    {selectedAudio.title.replace(/_/g," ").replace(/\.[^.]+$/,"")}
                  </div>
                  <div className="hb-wave-bars">
                    {isPlaying
                      ? WAVE_HEIGHTS.map((h,i) => <div key={i} className="hb-wave-bar" style={{height:`${h*24}px`,background:selectedAudio.color,animationDuration:`${0.5+i*0.07}s`,animationDelay:`${i*0.06}s`}} />)
                      : <span className="hb-wave-idle">▶ Press Play to hear</span>
                    }
                  </div>
                </div>
              )}

              {!selectedVideo && !selectedAudio && (
                <div className="hb-monitor-idle">
                  <div className="hb-monitor-idle-icon">▶</div>
                  <div className="hb-monitor-idle-text">Scrub the timeline or press Play</div>
                </div>
              )}
            </div>

            {/* Inspector */}
            <div className="hb-inspector-section">
              <div className="hb-inspector-label">Preview Window</div>
              {selectedClipData ? (
                <>
                  <div className="hb-inspector-title">{selectedClipData.title.replace(/_/g," ")}</div>
                  <p className="hb-inspector-detail">{selectedClipData.detail}</p>
                  {selectedClipData.instagramUrl && <a href={selectedClipData.instagramUrl} target="_blank" rel="noopener noreferrer" className="hb-inspector-link-btn">View Reel →</a>}
                  <div className="hb-delete-hint"><kbd>Del</kbd> / <kbd>Backspace</kbd> removes this clip</div>
                </>
              ) : (
                <div className="hb-empty-inspector">Click any clip on the timeline to see its details</div>
              )}
            </div>
          </div>
        </main>

        {/* Timeline */}
        <section className="hb-timeline-section">
          <div className="hb-section-hdr">
            <div className="hb-section-title">Project Timeline</div>
            <div style={{fontSize:11,color:"#555",fontFamily:"Space Mono"}}>Tool: <span style={{color:"#FFD200"}}>{activeTool.toUpperCase()}</span></div>
          </div>
          <div className="hb-undo-redo-bar">
            <button className="hb-undo-redo-btn" onClick={handleUndo} disabled={historyIndex<=0}>↩️ Undo</button>
            <button className="hb-undo-redo-btn" onClick={handleRedo} disabled={historyIndex>=history.length-1}>↪️ Redo</button>
            <button className="hb-undo-redo-btn" onClick={()=>setIsPlaying(p=>!p)}
              style={{background:isPlaying?"#FF3333":"#1A1A1A",borderColor:isPlaying?"#FF3333":"#2A2A2A",color:isPlaying?"#FFF":"#CCC"}}>
              {isPlaying?"⏹ Stop":"▶ Play"}
            </button>
            <div className="hb-history-status">{historyIndex+1} / {history.length}</div>
          </div>

          <div className="hb-timeline-editor-frame">
            <div className="hb-premiere-toolbar">
              {[{tool:"selection",icon:"⬈",tip:"Selection (V)"},{tool:"razor",icon:"✂️",tip:"Razor (C)"},{tool:"rename",icon:"✎",tip:"Rename (R)"},{tool:"color",icon:"🎨",tip:"Color (G)"}].map(({tool,icon,tip})=>(
                <div key={tool} className={`hb-tool-icon ${activeTool===tool?(tool==="color"?"active-tool color-active":"active-tool"):""}`}
                  onClick={()=>{setActiveTool(tool);setEditingClipId(null);triggerToast(tip);}}
                  data-tooltip={tip}>{icon}</div>
              ))}
            </div>

            <div className="hb-timeline-workspace">
              <div style={{display:"flex",flex:1}}>
                {/* Lane labels */}
                <div className="hb-timeline-labels-column">
                  <div className="hb-labels-header-spacer"/>
                  {ALL_LANES.map(lane => {
                    const isVideo = lane.startsWith("V");
                    return (
                      <div key={lane} className="hb-label-cell">
                        <span className="hb-label-name">{isVideo?`Video ${lane[1]}`:`Audio ${lane[1]}`}</span>
                        <div className="hb-track-controls">
                          {isVideo ? (
                            <>
                              <button className={`hb-track-toggle-btn ${trackVisibility[lane]?"btn-on":""}`} onClick={()=>setTrackVisibility(p=>({...p,[lane]:!p[lane]}))} title="Toggle visibility" aria-label="Toggle track visibility">👁</button>
                              <button className={`hb-track-toggle-btn ${trackMute[lane]?"btn-on":""}`} onClick={()=>toggleTrackMute(lane)} title="Mute track audio" aria-label="Mute track audio">🎤</button>
                            </>
                          ) : (
                            <button className={`hb-track-toggle-btn ${!trackVisibility[lane]?"btn-on":""}`} onClick={()=>setTrackVisibility(p=>({...p,[lane]:!p[lane]}))} title="Toggle mute" aria-label="Toggle track mute">M</button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Scrollable tracks */}
                <div className="hb-timeline-tracks-container" ref={tracksContainerRef}>
                  <div style={{width:`${timelineWidthPx}px`,position:"relative"}}>
                    <div className="hb-playhead-line" style={{left:`${playheadPct}%`}}/>
                    {activeTool==="razor"&&razorPreviewX!==null && <div className="hb-razor-preview" style={{left:`${razorPreviewX}%`}}/>}
                    {snapPosition!==null && <div className="hb-snap-indicator" style={{left:`${snapPosition}%`}}/>}

                    <div className="hb-timeline-header-ticks" onMouseDown={handleScrubStart} onTouchStart={handleScrubStart}>
                      {[0,25,50,75,100].map(p=>(
                        <div key={p} className="hb-tick-mark" style={{left:`${p}%`}}>{p}%</div>
                      ))}
                    </div>

                    {ALL_LANES.map(laneKey => {
                      const isVideo = laneKey.startsWith("V");
                      const visible = trackVisibility[laneKey];
                      return (
                        <div key={laneKey} className={`hb-track-content-row${!isVideo?" audio-content-lane":""}`}>
                          {clips.filter(c=>c.track===laneKey).map(clip => {
                            const isSel    = activeClip===clip.id;
                            const isEd     = editingClipId===clip.id;
                            const isHov    = activeTool==="razor"&&hoveredClipForRazor?.id===clip.id;
                            const disabled = isVideo?!visible:visible;
                            return (
                              <div key={clip.id}
                                onMouseDown={e=>handleClipMouseDown(clip,e)}
                                onTouchStart={e=>handleClipMouseDown(clip,e)}
                                onClick={e=>{
                                  e.stopPropagation(); setActiveClip(clip.id);
                                  if(activeTool==="rename") setEditingClipId(clip.id);
                                  if(activeTool==="color"){
                                    const idx=PREMIERE_COLORS.indexOf(clip.color);
                                    setClips(p=>p.map(c=>c.id===clip.id?{...c,color:PREMIERE_COLORS[(idx+1)%PREMIERE_COLORS.length]}:c));
                                    triggerToast("🎨 Colour updated");
                                  }
                                }}
                                className={`hb-clip-block${isSel?" hb-clip-selected":""} tool-${activeTool}`}
                                style={{left:`${clip.s}%`,width:`${clip.w}%`,background:clip.color,borderLeft:"3px solid rgba(255,255,255,0.25)",opacity:disabled?0.3:1,border:isHov?"2px solid #FF3333":isSel?"2px solid #FFD200":"1px solid rgba(0,0,0,0.25)"}}
                              >
                                {activeTool==="selection"&&!isEd&&(
                                  <>
                                    <div className="hb-trim-handle hb-trim-handle-left"  onMouseDown={e=>handleTrimStart(clip,"left",e)}  onTouchStart={e=>handleTrimStart(clip,"left",e)}/>
                                    <div className="hb-trim-handle hb-trim-handle-right" onMouseDown={e=>handleTrimStart(clip,"right",e)} onTouchStart={e=>handleTrimStart(clip,"right",e)}/>
                                  </>
                                )}
                                {isEd ? (
                                  <input type="text" className="hb-inline-rename-field" value={clip.title} autoFocus
                                    onChange={e=>setClips(p=>p.map(c=>c.id===clip.id?{...c,title:e.target.value}:c))}
                                    onBlur={()=>setEditingClipId(null)}
                                    onKeyDown={e=>e.key==="Enter"&&setEditingClipId(null)}
                                  />
                                ) : (
                                  <span style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",pointerEvents:"none",userSelect:"none"}}>{clip.title}</span>
                                )}
                                {!isVideo&&!isEd&&<div className="hb-waveform-bg"/>}
                              </div>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="hb-skills-section">
          <div className="hb-skills-heading">
            <div className="hb-skills-kicker">⏵ Toolkit</div>
            <h2 className="hb-skills-title">The Skills</h2>
            <p className="hb-skills-sub">The craft behind every cut and every beat — from cinematic edits to original scores, built on a stack I know inside out.</p>
          </div>

          {/* Desktop — two detailed cards */}
          <div className="hb-skills-desktop">
            {Object.entries(SECTIONS).map(([group,items])=>(
              <div key={group} className="hb-skill-group">
                <div className="hb-skill-group-header">
                  <span className="hb-skill-group-icon">{group.includes("Visual")?"🎬":"🎧"}</span>
                  <div className="hb-skill-group-title">{group}</div>
                </div>
                <div className="hb-skill-items">
                  {items.map(item=>(
                    <div key={item.name} className="hb-skill-item" title={item.desc}>
                      <div className="hb-skill-item-name">{item.name}</div>
                      <div className="hb-skill-dots">
                        {getDotStatus(item.level).map((f,i)=><div key={i} className={`hb-skill-dot${f?" filled":""}`}/>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile — compact tabbed view */}
          <div className="hb-skills-mobile">
            <div className="hb-skm-tabs">
              {Object.keys(SECTIONS).map((group,i)=>(
                <button key={group} className={`hb-skm-tab${skillTab===i?" active":""}`} onClick={()=>setSkillTab(i)}>
                  <span className="hb-skm-tab-icon">{group.includes("Visual")?"🎬":"🎧"}</span>
                  <span>{group.includes("Visual")?"Visual":"Sonic"}</span>
                </button>
              ))}
            </div>
            {(()=>{
              const [group,items] = Object.entries(SECTIONS)[skillTab];
              return (
                <>
                  <p className="hb-skm-grouptitle">{group}</p>
                  <div className="hb-skm-list">
                    {items.map(item=>(
                      <div key={item.name} className="hb-skm-row" title={item.desc}>
                        <div className="hb-skm-row-top">
                          <span className="hb-skm-name">{item.name}</span>
                          <span className="hb-skm-pct">{item.level}%</span>
                        </div>
                        <div className="hb-skm-bar"><div className="hb-skm-fill" style={{width:`${item.level}%`}}/></div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>
        </section>

        <div className="hb-footer">
          <span>© {currentYear} {ME.name.toUpperCase()} · All rights reserved</span>
          <span>{ME.title} · {ME.location}</span>
        </div>
      </div>

      {/* Render modal */}
      {openExporter && (
        <div className="hb-render-overlay" onClick={()=>{if(!isRendering){cancelRender();setOpenExporter(false);}}}>
          <div className="hb-render-modal" onClick={e=>e.stopPropagation()} onTouchStart={e=>e.stopPropagation()}>
            <div className="hb-render-header">
              <div className="hb-render-title-area">
                <div className="hb-render-icon">🎬</div>
                <div><div className="hb-render-title">EXPORT SETTINGS</div><div className="hb-render-subtitle">Premiere Pro Style Render Queue</div></div>
              </div>
              <button className="hb-render-close" onClick={()=>{if(!isRendering){cancelRender();setOpenExporter(false);}}}>✕</button>
            </div>
            <div className="hb-render-body">
              <div className="hb-render-section">
                <div className="hb-render-section-title">📋 Preset</div>
                <div className="hb-render-preset-grid">
                  {[{id:"technical",name:"TECHNICAL RÉSUMÉ",desc:"Tools, workflows, skills & experience. ATS-friendly."},{id:"creative",name:"CREATIVE RÉSUMÉ",desc:"Visual design. Best for creative roles."}].map(opt=>(
                    <div key={opt.id} className={`hb-render-preset${resumeType===opt.id?" selected":""}`} onClick={()=>!isRendering&&setResumeType(opt.id)}>
                      <div className="hb-render-preset-check">✓</div>
                      <div className="hb-render-preset-name">{opt.name}</div>
                      <div className="hb-render-preset-desc">{opt.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="hb-render-section">
                <div className="hb-render-section-title">⚙️ Render Quality</div>
                <div className="hb-render-options">
                  {[{id:'high',icon:'🌟',name:'High Quality',detail:'300 DPI · Print Ready · ~3s'},{id:'medium',icon:'⭐',name:'Medium Quality',detail:'150 DPI · Web · ~2s'},{id:'draft',icon:'💨',name:'Draft',detail:'72 DPI · Fast · ~1s'}].map(opt=>(
                    <div key={opt.id} className={`hb-render-option-item${renderQuality===opt.id?" option-active":""}`} onClick={()=>!isRendering&&setRenderQuality(opt.id)}>
                      <div className="hb-render-option-icon">{opt.icon}</div>
                      <div className="hb-render-option-info"><div className="hb-render-option-name">{opt.name}</div><div className="hb-render-option-detail">{opt.detail}</div></div>
                    </div>
                  ))}
                </div>
              </div>
              {(isRendering||renderComplete) && (
                <div className="hb-render-section">
                  <div className="hb-render-section-title">{renderComplete?"✅ Render Complete":"⏳ Rendering..."}</div>
                  <div className="hb-render-progress-bar"><div className="hb-render-progress-fill" style={{width:`${renderProgress}%`}}/></div>
                  <div className="hb-render-status">{renderComplete?"Export finished! Downloading...":`~${estimatedTime}s · ${Math.round(renderProgress)}% complete`}</div>
                </div>
              )}
            </div>
            <div className="hb-render-footer">
              <button className="hb-render-btn" onClick={()=>{cancelRender();setOpenExporter(false);}} disabled={isRendering}>Cancel</button>
              {renderComplete
                ? <button className="hb-render-btn hb-render-btn-primary" onClick={handleDownload}>↓ Download Again</button>
                : <button className="hb-render-btn hb-render-btn-primary" onClick={startRender} disabled={isRendering}>{isRendering?`Rendering ${Math.round(renderProgress)}%`:"▶ Start Render"}</button>
              }
            </div>
          </div>
        </div>
      )}

      {/* Contact modal */}
      {openContact && (
        <>
          <div className="hb-backdrop" onClick={()=>setOpenContact(false)}/>
          <div className="hb-modal-contact" onClick={e=>e.stopPropagation()} onTouchStart={e=>e.stopPropagation()}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
              <div style={{fontSize:11,fontFamily:"Space Mono",color:"#FFD200",letterSpacing:1}}>✉️ CONNECT</div>
              <button className="hb-close-btn" onClick={()=>setOpenContact(false)}>✕ Close</button>
            </div>
            <h2 style={{fontSize:22,margin:"0 0 6px 0",color:"#FFF",fontWeight:700}}>Let's make something</h2>
            <p style={{fontSize:14,color:"#666",margin:"0 0 24px 0",lineHeight:1.5}}>Available for video projects, music production, and collabs.</p>
            <form onSubmit={handleContactSubmit}>
              <input type="text" name="_honey" style={{display:"none"}} tabIndex={-1} autoComplete="off"/>
              <div className="hb-contact-field"><label className="hb-contact-label">Name</label><input type="text" className="hb-contact-input" value={contactName} onChange={e=>setContactName(e.target.value)} placeholder="Your name" required/></div>
              <div className="hb-contact-field"><label className="hb-contact-label">Email</label><input type="email" className="hb-contact-input" value={contactEmail} onChange={e=>setContactEmail(e.target.value)} placeholder="your@email.com" required/></div>
              <div className="hb-contact-field"><label className="hb-contact-label">Phone (optional)</label><input type="tel" className="hb-contact-input" value={contactPhone} onChange={e=>setContactPhone(e.target.value)} placeholder="+91 98765 43210"/></div>
              <div className="hb-contact-field"><label className="hb-contact-label">Message</label><textarea className="hb-contact-textarea" value={contactMessage} onChange={e=>setContactMessage(e.target.value)} placeholder="Tell me about your project…" required/></div>
              <button type="submit" className="hb-contact-submit" disabled={contactSubmitting||contactCooldown}>
                {contactSubmitting?"Sending...":contactCooldown?"Message Sent ✓":"Send message ✨"}
              </button>
            </form>
            <div className="hb-social-links">
              <a href={ME.instagramUrl} target="_blank" rel="noopener noreferrer" className="hb-social-link" title="Instagram">📷</a>
              <a href={ME.linkedinUrl}  target="_blank" rel="noopener noreferrer" className="hb-social-link" title="LinkedIn">🔗</a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}