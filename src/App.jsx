import React, { useEffect, useRef, useState } from "react";
import {
  agency,
  founder,
  projects,
  skills,
  techDomains,
  latestTech,
  processSteps,
  testimonials,
  faq,
} from "./data/demoData";

/* Hero background clip — place files in /public (e.g. public/hero.mp4, optional hero-poster.jpg) */
const HERO_VIDEO_SRC = "/hero.mp4";
const HERO_VIDEO_POSTER = "/hero-poster.jpg";

/* buildwithasad — Tech Solutions Agency. All data is demo; replace with your own. */

function IconTheme({ dark }) {
  return (
    <svg className="w-5 h-5 transition-all duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      {dark ? (
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth="1.5" 
          d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
          className="animate-pulse"
        />
      ) : (
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth="1.5" 
          d="M12 3v1M12 20v1M4.2 4.2l.7.7M18.1 18.1l.7.7M1 12h1M22 12h1M4.2 19.8l.7-.7M18.1 5.9l.7-.7M12 7a5 5 0 100 10 5 5 0 000-10z"
          className="animate-spin"
          style={{ animationDuration: '3s' }}
        />
      )}
    </svg>
  );
}

function SkillIcon({ iconName, className = "w-8 h-8" }) {
  const iconProps = { className, viewBox: "0 0 24 24" };
  
  const icons = {
    react: (
      <svg {...iconProps} fill="currentColor">
        <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 3.91.704 3.113.39 5.588-.988 6.38-.32.187-.69.275-1.102.275-1.345 0-3.107-.96-4.888-2.624l.002.002.002.002c.08-.093.16-.189.24-.283.318-.379.612-.758.865-1.137 1.63-1.94 2.457-3.742 2.457-5.56 0-1.82-.827-3.62-2.457-5.56-.253-.38-.547-.758-.865-1.137l-.002-.002-.002-.002c1.78-1.662 3.542-2.602 4.887-2.602.41 0 .783.09 1.106.278 1.374.792 1.683 3.263.973 6.365C1.99 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 3.91.704 3.113.39 5.588-.988 6.38-.32.187-.69.275-1.102.275-1.345 0-3.107-.96-4.888-2.624.08.093.16.189.24.283.318.379.612.758.865 1.137 1.63 1.94 2.457 3.742 2.457 5.56 0 1.82-.827 3.62-2.457 5.56-.253.38-.547.758-.865 1.137l.002.002.002.002c1.78 1.662 3.542 2.602 4.887 2.602.41 0 .783-.093 1.106-.278 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-3.91-.704-3.113-.39-5.588.988-6.38.32-.187.69-.278 1.102-.278 1.345 0 3.107.96 4.888 2.624l-.002-.002-.002-.002c-.08.093-.16.189-.24.283-.318.379-.612.758-.865 1.137-1.63 1.94-2.457 3.742-2.457 5.56 0 1.82.827 3.62 2.457 5.56.253.38.547.758.865 1.137l.002-.002.002-.002c-1.78 1.662-3.542 2.602-4.887 2.602-.41 0-.783-.093-1.106-.278-1.374-.792-1.683-3.263-.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-3.91-.704-3.113-.39-5.588.988-6.38.32-.187.69-.278 1.102-.278z"/>
      </svg>
    ),
    nextjs: (
      <svg {...iconProps} fill="currentColor">
        <path d="M11.572 0c-.176 0-.31.000-.358.002L.358.002C.16.002 0 .16 0 .358v11.214c0 .198.16.358.358.358h11.214c.198 0 .358-.16.358-.358V.358C11.93.16 11.77.002 11.572.002zM8.5 8.5h-1v-1h1v1zm0-2h-1v-1h1v1zm0-2h-1v-1h1v1zm2 4h-1v-1h1v1zm0-2h-1v-1h1v1zm0-2h-1v-1h1v1z"/>
      </svg>
    ),
    vue: (
      <svg {...iconProps} fill="currentColor">
        <path d="M24,1.61H14.06L12,5.16,9.94,1.61H0L12,22.39ZM12,14.08,5.16,2.23H9.59L12,6.41l2.41-4.18H18.84Z"/>
      </svg>
    ),
    angular: (
      <svg {...iconProps} fill="currentColor">
        <path d="M9.93 12.645h4.134L12 8.4zM12 1L2 4.652l1.525 13.127L12 23l8.475-5.221L22 4.652 12 1zm6.236 15.159h-2.162l-1.258-3.359h-5.633L7.925 16.16H5.764L12 3.828l6.236 12.331z"/>
      </svg>
    ),
    typescript: (
      <svg {...iconProps} fill="currentColor">
        <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.15.104-.26.229-.328.374a.888.888 0 0 0-.103.466c0 .215.073.398.218.548.144.15.346.263.604.339.26.075.549.112.875.112.3 0 .573-.028.819-.086.246-.057.46-.142.644-.254.183-.112.324-.247.423-.406.098-.158.147-.334.147-.529h2.476c0 .215-.024.42-.074.614a3.318 3.318 0 0 1-.242.58 4.33 4.33 0 0 1-.423.548 4.12 4.12 0 0 1-.644.529 3.92 3.92 0 0 1-.875.361 4.617 4.617 0 0 1-1.103.127 5.79 5.79 0 0 1-1.573-.214 3.298 3.298 0 0 1-1.18-.629 2.763 2.763 0 0 1-.78-1.034 3.39 3.39 0 0 1-.278-1.413c0-.529.09-.988.27-1.378.18-.389.435-.708.766-.957.33-.248.722-.435 1.175-.561.453-.126.95-.189 1.492-.189zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/>
      </svg>
    ),
    javascript: (
      <svg {...iconProps} fill="currentColor">
        <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
      </svg>
    ),
    tailwind: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z"/>
      </svg>
    ),
    sass: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642z"/>
      </svg>
    ),
    webpack: (
      <svg {...iconProps} fill="currentColor">
        <path d="M20.45 17.39l-8.09 4.58v-9.2l5.58-3.16v6.16l2.51-1.42zm-9.04-12.7L3.33 9.13l8.09 4.58 5.58-3.16-8.09-4.58zm.54 1.16l5.58 3.16v6.32l-5.58 3.16V5.85zm-1.08 9.2l-5.58-3.16V9.13l5.58-3.16v9.2zm.54-10.36L3.33 9.13l8.09 4.58 5.58-3.16-8.09-4.58z"/>
      </svg>
    ),
    vite: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    nodejs: (
      <svg {...iconProps} fill="currentColor">
        <path d="M11.998,24c-0.321,0-0.641-0.083-0.922-0.247l-5.508-3.18c-0.561-0.324-0.922-0.908-0.922-1.553V5.98 c0-0.645,0.361-1.229,0.922-1.553l5.508-3.18c0.56-0.324,1.283-0.324,1.844,0l5.508,3.18c0.561,0.324,0.922,0.908,0.922,1.553v13.04 c0,0.645-0.361,1.229-0.922,1.553l-5.508,3.18C12.639,23.917,12.319,24,11.998,24z M7.508,18.82l4.49,2.592l4.49-2.592V5.18 l-4.49-2.592L7.508,5.18V18.82z M10.998,6.72c0.414,0,0.75,0.336,0.75,0.75v6.75c0,0.414-0.336,0.75-0.75,0.75s-0.75-0.336-0.75-0.75 V7.47C10.248,7.056,10.584,6.72,10.998,6.72z M10.998,15.72c0.414,0,0.75,0.336,0.75,0.75s-0.336,0.75-0.75,0.75 s-0.75-0.336-0.75-0.75S10.584,15.72,10.998,15.72z"/>
      </svg>
    ),
    python: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.348-1.051-2.348-2.348s1.051-2.348 2.348-2.348 2.348 1.051 2.348 2.348S9.746 16.988 8.449 16.988zM15.551 7.012c1.297 0 2.348 1.051 2.348 2.348s-1.051 2.348-2.348 2.348-2.348-1.051-2.348-2.348S14.254 7.012 15.551 7.012z"/>
      </svg>
    ),
    express: (
      <svg {...iconProps} fill="currentColor">
        <path d="M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116a.95.95 0 00-.944.944v.481h14.32a6.33 6.33 0 01-1.886 5.355c-3.429 3.433-9.443 2.45-11.392-1.924a1.843 1.843 0 01-.222-1.532l.42-2.075z"/>
      </svg>
    ),
    fastapi: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    django: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    flask: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    graphql: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12.001 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.629 0 12.001 0zm0 22C6.477 22 2 17.523 2 12S6.477 2 12.001 2 22 6.477 22 12s-4.477 10-9.999 10zM8.5 7.5h7v2h-7v-2zm0 3h7v2h-7v-2zm0 3h7v2h-7v-2z"/>
      </svg>
    ),
    rest: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    microservices: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    serverless: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    mongodb: (
      <svg {...iconProps} fill="currentColor">
        <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-7.614a.896.896 0 00-.72-.1c-.303.05-.486.3-.486.6v13.1a.9.9 0 00.9.9.9.9 0 00.9-.9v-5.1c1.418-1.372 2.341-3.27 2.341-5.386zm-5.18 5.386c0 .414-.336.75-.75.75s-.75-.336-.75-.75.336-.75.75-.75.75.336.75.75z"/>
      </svg>
    ),
    postgresql: (
      <svg {...iconProps} fill="currentColor">
        <path d="M23.894 8.568a.818.818 0 00-.06-.135c-.01-.02-.02-.04-.03-.06a.814.814 0 00-.09-.12l-.09-.08a.817.817 0 00-.1-.08L12.404.184a.818.818 0 00-.808 0L.476 8.093a.817.817 0 00-.1.08l-.09.08a.814.814 0 00-.09.12c-.01.02-.02.04-.03.06a.818.818 0 00-.06.135c-.01.02-.02.05-.03.08v.01a.818.818 0 00-.02.1v9.44a.818.818 0 00.818.818h.818v-8.19L12 1.745l10.476 6.01v8.19h.818a.818.818 0 00.818-.818V8.748v-.01a.818.818 0 00-.03-.08c-.01-.03-.02-.06-.03-.08z"/>
      </svg>
    ),
    mysql: (
      <svg {...iconProps} fill="currentColor">
        <path d="M16.405 5.501c-.115 0-.199.014-.27.043v-.032h.014c.054.104.14.18.256.18.115 0 .2-.076.256-.18h.014v.032c-.07-.029-.155-.043-.27-.043zM5.596 5.501c-.115 0-.2.014-.27.043v-.032h.013c.054.104.14.18.256.18.115 0 .2-.076.256-.18h.013v.032c-.07-.029-.155-.043-.27-.043z"/>
      </svg>
    ),
    redis: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    firebase: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    supabase: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    docker: (
      <svg {...iconProps} fill="currentColor">
        <path d="M13.983 11.078h2.119a.64.64 0 00.635-.635V8.635a.64.64 0 00-.635-.635h-2.119a.64.64 0 00-.635.635v1.808c0 .35.285.635.635.635zm-4.238 0h2.119a.64.64 0 00.635-.635V8.635a.64.64 0 00-.635-.635H9.745a.64.64 0 00-.635.635v1.808c0 .35.285.635.635.635zm-4.238 0h2.119a.64.64 0 00.635-.635V8.635a.64.64 0 00-.635-.635H5.507a.64.64 0 00-.635.635v1.808c0 .35.285.635.635.635zm8.476-4.238h2.119a.64.64 0 00.635-.635V4.4a.64.64 0 00-.635-.635h-2.119a.64.64 0 00-.635.635v1.808c0 .35.285.635.635.635zm-4.238 0h2.119a.64.64 0 00.635-.635V4.4a.64.64 0 00-.635-.635H9.745a.64.64 0 00-.635.635v1.808c0 .35.285.635.635.635zm-4.238 0h2.119a.64.64 0 00.635-.635V4.4a.64.64 0 00-.635-.635H5.507a.64.64 0 00-.635.635v1.808c0 .35.285.635.635.635z"/>
      </svg>
    ),
    kubernetes: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    aws: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    azure: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    gcp: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    git: (
      <svg {...iconProps} fill="currentColor">
        <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L9.35 8.953c-.313.038-.618.143-.89.313v6.354c.272.17.577.275.89.313l2.658-2.66c.27.659.135 1.455-.404 1.996-.719.719-1.881.719-2.6 0-.721-.72-.721-1.884 0-2.604.513-.513 1.255-.658 1.9-.435l2.658-2.66c-.22-.642-.078-1.385.438-1.9.51-.511 1.244-.656 1.889-.441l2.76-2.76-2.171-2.175c-.606-.603-1.584-.603-2.188 0L.454 10.93c-.603.604-.603 1.582 0 2.188l10.479 10.478c.604.604 1.582.604 2.188 0l10.425-10.478c.603-.606.603-1.584 0-2.188"/>
      </svg>
    ),
    github: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    jenkins: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    terraform: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    nginx: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    flutter: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    electron: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    webrtc: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    ),
    socketio: (
      <svg {...iconProps} fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553-1.858 0-3.305-.896-4.34-2.189C5.896 10.621 5.378 8.822 5.378 6.535c0-1.858.896-3.305 2.189-4.34C8.86 1.16 10.659.642 12.946.642c1.858 0 3.305.896 4.34 2.189 1.035 1.293 1.553 3.092 1.553 5.379 0 1.858-.896 3.305-2.189 4.34-1.293 1.035-3.092 1.553-5.379 1.553z"/>
      </svg>
    )
  };
  
  return icons[iconName] || <div className="w-8 h-8 bg-gray-300 rounded"></div>;
}

export default function App() {
  // Initialize theme from localStorage or default to light
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [logoError, setLogoError] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroVideoError, setHeroVideoError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const heroVideoRef = useRef(null);

  const heroVideoBackground = !prefersReducedMotion && !heroVideoError;

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Scroll spy: highlight nav item for section in view
  useEffect(() => {
    const sectionIds = ["hero", "services", "about", "process", "stack", "projects", "testimonials", "faq", "contact"];
    const observers = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(id);
          });
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = heroVideoRef.current;
    if (!el || prefersReducedMotion || heroVideoError) return;
    const play = () => {
      const p = el.play();
      if (p !== undefined) p.catch(() => {});
    };
    play();
    el.addEventListener("loadeddata", play);
    return () => el.removeEventListener("loadeddata", play);
  }, [prefersReducedMotion, heroVideoError]);

  function sendContact(e) {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    }, 1200);
  }

  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  }

  const navLinks = [
    { id: "hero", label: "Home" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Work" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  const offeredServices = [
    {
      id: "website-development",
      title: "Website Development",
      desc: "Modern, responsive websites that help your business look professional and win more clients.",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="4" width="18" height="14" rx="2.5" />
          <path d="M3 9h18" />
        </svg>
      ),
    },
    {
      id: "frontend-ui-development",
      title: "Frontend UI Development",
      desc: "Clean, user-friendly interfaces that make your product easier to use and trust.",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="4" y="4" width="7" height="7" rx="1.5" />
          <rect x="13" y="4" width="7" height="4" rx="1.5" />
          <rect x="13" y="10" width="7" height="10" rx="1.5" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" />
        </svg>
      ),
    },
    {
      id: "website-optimization-fixes",
      title: "Website Optimization & Fixes",
      desc: "Faster load times, bug fixes, and better responsiveness so visitors stay and convert.",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M13 2L4 14h7l-1 8 10-14h-7l0-6z" />
        </svg>
      ),
    },
    {
      id: "ecommerce-development",
      title: "E-commerce Development",
      desc: "Online stores with secure payments and a smooth checkout experience built to drive sales.",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="9" cy="20" r="1.5" />
          <circle cx="17" cy="20" r="1.5" />
          <path d="M3 4h2l2.2 10.5a2 2 0 0 0 2 1.6H18a2 2 0 0 0 2-1.6L21 8H7" />
        </svg>
      ),
    },
    {
      id: "landing-page-design",
      title: "Landing Page Design",
      desc: "High-converting landing pages designed to capture leads and move visitors to action.",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M3 5h18v14H3z" />
          <path d="M7 9h10M7 13h6" />
          <path d="M15 16l2 2 4-4" />
        </svg>
      ),
    },
    {
      id: "website-maintenance",
      title: "Website Maintenance",
      desc: "Ongoing updates, security checks, and reliable support to keep your site running smoothly.",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 3v3M12 18v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M3 12h3M18 12h3M4.9 19.1L7 17M17 7l2.1-2.1" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      ),
    },
  ];

  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${theme === 'dark' ? 'bg-[#080a0c]' : 'bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50'}`}>
      {/* Skip to main content — visible on focus for keyboard users */}
      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to main content
      </a>
      {theme === 'dark' && (
        <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)', backgroundSize: '48px 48px' }} aria-hidden />
      )}
      <header className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-500 pt-[env(safe-area-inset-top)] ${theme === 'dark' ? 'bg-[#080a0c]/95 border-cyan-500/20 shadow-lg shadow-black/30' : 'bg-white/90 border-slate-200/50 shadow-md shadow-slate-200/30'}`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex justify-between items-center gap-4">
          {/* Left: logo + text */}
          <a href="#hero" className="flex items-center gap-2 sm:gap-3 min-w-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080a0c] shrink-0">
            <div className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0 ${logoError ? 'bg-cyan-500' : 'bg-white/10'}`}>
              {!logoError ? (
                <img src="/BwA.png" alt="buildwithasad" className="w-full h-full object-contain p-0.5" width="40" height="40" loading="lazy" onError={() => setLogoError(true)} />
              ) : (
                <span className="text-white font-bold text-sm">bwa</span>
              )}
            </div>
            <span className={`text-base sm:text-lg font-semibold truncate ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>buildwithasad</span>
          </a>

          {/* Center: nav (desktop only) */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6 xl:gap-8 flex-1 justify-center" aria-label="Main">
            {navLinks.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`font-medium transition-all duration-300 py-2 border-b-2 whitespace-nowrap ${isActive ? 'border-cyan-400' : 'border-transparent hover:border-cyan-400'} ${theme === 'dark' ? 'text-white' : 'text-slate-700 hover:text-cyan-600'}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          {/* Right: theme + hamburger (and desktop CTAs) */}
          <div className="flex items-center justify-end gap-2 sm:gap-4 shrink-0">
            <button
              onClick={() => scrollToSection("projects")}
              className={`hidden sm:inline-flex items-center px-4 py-2.5 rounded-lg font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${theme === 'dark' ? 'text-white/90 hover:bg-white/10' : 'text-slate-700 hover:bg-slate-100'}`}
            >
              Case Studies
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold bg-cyan-500 hover:bg-cyan-400 text-[#080a0c] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2`}
            >
              Get in Touch
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </button>
            {/* Mobile: theme + menu with clear spacing and touch targets */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setTheme(t => (t === "light" ? "dark" : "light"))}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                className={`flex items-center justify-center min-w-[44px] min-h-[44px] p-2.5 rounded-lg transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${theme === 'dark' ? 'focus-visible:ring-offset-[#080a0c] text-white hover:bg-white/10' : 'focus-visible:ring-offset-white text-slate-600 hover:bg-slate-100'}`}
              >
                <IconTheme dark={theme === "dark"} />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((o) => !o)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                className={`md:hidden flex items-center justify-center min-w-[44px] min-h-[44px] p-2.5 rounded-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${theme === 'dark' ? 'focus-visible:ring-offset-[#080a0c] text-white hover:bg-white/10' : 'focus-visible:ring-offset-white text-slate-700 hover:bg-slate-100'}`}
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                ) : (
                  <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav — slide-out panel */}
        <div
          id="mobile-nav"
          className={`md:hidden absolute left-0 right-0 top-full border-b transition-all duration-300 ease-out ${theme === 'dark' ? 'border-cyan-500/20 bg-[#080a0c]/98' : 'border-slate-200 bg-white/98'} ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
          style={{ boxShadow: mobileMenuOpen ? '0 20px 40px -10px rgba(0,0,0,0.2)' : 'none' }}
        >
          <nav className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`text-left px-4 py-3 rounded-xl font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-inset ${theme === 'dark' ? 'text-white hover:bg-white/10' : 'text-slate-700 hover:bg-slate-100'} ${activeSection === id ? (theme === 'dark' ? 'bg-white/10 text-cyan-300' : 'bg-cyan-50 text-cyan-600') : ''}`}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection("contact")}
              className={`mt-4 text-left px-4 py-3 rounded-xl font-semibold bg-cyan-500 text-[#080a0c] hover:bg-cyan-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-inset`}
            >
              Get in Touch
            </button>
          </nav>
        </div>
      </header>

      <main id="main-content" className="max-w-7xl mx-auto px-3 sm:px-6 relative" tabIndex={-1}>
        {/* HERO — full-bleed background video + foreground copy */}
        <section
          id="hero"
          className="relative left-1/2 -ml-[50vw] w-screen max-w-[100vw] overflow-hidden min-h-[min(90vh,920px)] flex flex-col justify-center"
        >
          {/* Background video + scrim */}
          <div className="absolute inset-0 z-0" aria-hidden>
            {heroVideoBackground && (
              <video
                ref={heroVideoRef}
                className="absolute inset-0 h-full w-full object-cover pointer-events-none scale-105"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={HERO_VIDEO_POSTER}
                onError={() => setHeroVideoError(true)}
              >
                <source src={HERO_VIDEO_SRC} type="video/mp4" />
              </video>
            )}
            {heroVideoBackground && (
              <>
                <div className="absolute inset-0 bg-[#080a0c]/55" />
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/40 via-transparent to-[#080a0c]/70" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080a0c]/90 via-[#080a0c]/35 to-transparent" />
              </>
            )}
            {!heroVideoBackground && (
              <div
                className={`absolute inset-0 ${theme === "dark" ? "bg-[#080a0c]" : "bg-gradient-to-br from-slate-100 to-blue-50"}`}
              >
                <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(34,211,238,.15) 0%, transparent 60%)" }} />
              </div>
            )}
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-3 sm:px-6 pt-20 pb-16 lg:pt-28 lg:pb-24">
            <div
              className={`grid gap-12 lg:gap-20 items-center ${heroVideoBackground ? "lg:grid-cols-1" : "lg:grid-cols-2"}`}
            >
              <div className={`space-y-8 ${heroVideoBackground ? "max-w-2xl" : ""}`}>
                <p
                  className={`text-sm font-medium uppercase tracking-widest animate-fade-in-up ${
                    heroVideoBackground ? "text-cyan-300" : theme === "dark" ? "text-cyan-400" : "text-cyan-600"
                  }`}
                >
                  Small engineering studio
                </p>
                <div className="relative">
                  {theme === "dark" && !heroVideoBackground && (
                    <div className="absolute -inset-4 bg-cyan-500/10 blur-3xl rounded-full hero-glow pointer-events-none" aria-hidden />
                  )}
                  <h1
                    className={`relative text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.08] tracking-tight animate-fade-in-up ${
                      heroVideoBackground ? "text-white" : theme === "dark" ? "text-white" : "text-slate-800"
                    }`}
                    style={{ letterSpacing: "-0.03em" }}
                  >
                    We build fast, scalable web applications.
                  </h1>
                </div>
                <p
                  className={`text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl animate-fade-in-up animate-stagger-1 ${
                    heroVideoBackground ? "text-white/85" : theme === "dark" ? "text-white/80" : "text-slate-600"
                  }`}
                >
                  We help startups and businesses design, build, and launch reliable web products using modern technologies like React, Next.js, and cloud infrastructure.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 animate-fade-in-up animate-stagger-2">
                  <button
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 sm:px-8 py-3.5 sm:py-4 bg-cyan-500 hover:bg-cyan-400 text-[#080a0c] font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/35 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080a0c]"
                  >
                    Start a Project
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                  <button
                    onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                    className={`inline-flex items-center justify-center min-h-[48px] px-6 sm:px-8 py-3.5 sm:py-4 font-semibold rounded-xl border-2 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${
                      heroVideoBackground
                        ? "bg-white/10 border-white/25 text-white hover:bg-white/15 hover:border-white/40 focus-visible:ring-offset-[#080a0c]"
                        : theme === "dark"
                          ? "bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-white/30 focus-visible:ring-offset-[#080a0c]"
                          : "bg-transparent border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 focus-visible:ring-offset-white"
                    }`}
                  >
                    View Our Work
                  </button>
                </div>
                <div
                  className={`grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t animate-fade-in-up animate-stagger-3 ${
                    heroVideoBackground ? "border-white/15" : "border-white/10"
                  }`}
                >
                  {founder.stats.map((s, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-2 ${
                        heroVideoBackground ? "text-white/90" : theme === "dark" ? "text-white/90" : "text-slate-700"
                      }`}
                    >
                      <span className="text-cyan-400 shrink-0" aria-hidden>
                        ✓
                      </span>
                      <span className="text-sm sm:text-base font-medium">{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {!heroVideoBackground && (
                <div className="relative animate-fade-in-right min-h-[220px] sm:min-h-[280px] lg:min-h-[400px] w-full">
                  <div
                    className={`absolute inset-0 rounded-3xl overflow-hidden ${
                      theme === "dark"
                        ? "bg-white/[0.04] border border-cyan-500/25 shadow-2xl shadow-black/20"
                        : "bg-gradient-to-br from-slate-100 to-blue-50 border border-slate-200 shadow-xl"
                    }`}
                  >
                    <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(34,211,238,.15) 0%, transparent 60%)" }} />
                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-cyan-500/15 to-transparent" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full border-2 border-cyan-400/30 flex items-center justify-center hero-glow">
                      <div className="w-36 h-36 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-400/15 shadow-inner" />
                    </div>
                    <div className="absolute top-1/4 right-1/4 w-16 h-16 rounded-xl border border-cyan-400/25 bg-cyan-500/10 shadow-lg" />
                    <div className="absolute bottom-1/3 left-1/4 w-12 h-12 rounded-lg border border-cyan-400/25 bg-cyan-500/10 shadow-lg" />
                    <div className="absolute top-1/3 left-1/3 w-8 h-8 rounded-full bg-cyan-400/25 shadow-md" />
                    <div className="absolute bottom-1/4 right-1/3 w-10 h-10 rounded-lg border border-cyan-400/20 bg-cyan-500/5" />
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* Scroll cue */}
          <div className="relative z-10 flex justify-center pt-2 pb-4 lg:pt-4 lg:pb-6">
            <button
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              aria-label="Scroll to next section"
              className={`flex flex-col items-center gap-1 text-sm font-medium transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 rounded-lg ${heroVideoBackground ? "text-white/70" : theme === "dark" ? "text-white/60" : "text-slate-500"}`}
            >
              <span>Scroll to explore</span>
              <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </button>
          </div>
        </section>

        {/* SELECTED WORK — preview near top */}
        <section id="selected-work" className="py-10 sm:py-14 lg:py-16">
          <div className={`mb-6 sm:mb-10 rounded-2xl sm:rounded-none p-5 sm:p-0 border-l-4 sm:border-l-0 border-cyan-500 ${theme === 'dark' ? 'bg-white/[0.04] sm:bg-transparent border-cyan-500/40' : 'bg-cyan-50/80 sm:bg-transparent border-cyan-500'}`}>
            <span className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 sm:hidden" aria-hidden />
              Selected Work
            </span>
            <h2 className={`text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Selected Work</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {projects.slice(0, 3).map((p) => (
              <article key={p.id} className={`group rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${theme === 'dark' ? 'bg-white/[0.04] border border-cyan-500/15' : 'bg-white border border-slate-200/80 shadow-md'}`}>
                <div className="relative w-full h-[140px] sm:h-[160px] overflow-hidden">
                  {p.image ? (
                    <img src={p.image} alt="" className="w-full h-full object-cover rounded-t-xl sm:rounded-t-2xl shadow-[0_2px_8px_rgba(0,0,0,0.15)]" loading="lazy" />
                  ) : (
                    <div className={`w-full h-full flex items-center justify-center ${theme === 'dark' ? 'bg-white/[0.06]' : 'bg-slate-100'}`}>
                      <span className="text-2xl opacity-50">📄</span>
                    </div>
                  )}
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className={`text-base sm:text-lg font-bold mb-1.5 line-clamp-2 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{p.title}</h3>
                  <p className={`text-xs sm:text-sm leading-relaxed line-clamp-2 mb-3 ${theme === 'dark' ? 'text-white/65' : 'text-slate-600'}`}>{p.solution}</p>
                  <button
                    onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                    className={`text-sm font-semibold rounded-lg px-3 py-2 transition-all ${theme === 'dark' ? 'text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10' : 'text-cyan-600 hover:text-cyan-700 hover:bg-cyan-50'}`}
                  >
                    View Project
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SERVICES — client-focused SaaS cards */}
        <section id="services" className="py-14 sm:py-20 lg:py-28">
          <div className="text-center mb-10 sm:mb-14 animate-fade-in-up">
            <h2 className={`text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
              What I Offer
            </h2>
            <p className={`mt-3 text-[15px] sm:text-lg max-w-2xl mx-auto leading-relaxed ${theme === 'dark' ? 'text-white/70' : 'text-slate-600'}`}>
              I help businesses build fast, modern, and scalable websites.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7">
            {offeredServices.map((service, index) => (
              <article
                key={service.id}
                className={`group relative rounded-2xl p-6 sm:p-7 overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 animate-fade-in-up ${
                  theme === "dark"
                    ? "bg-[#0f1319]/80 border border-cyan-400/20 shadow-[0_10px_35px_rgba(0,0,0,0.35)] hover:border-cyan-300/45 hover:shadow-[0_0_28px_rgba(34,211,238,0.22)]"
                    : "bg-white border border-slate-200/80 shadow-lg hover:border-cyan-300/60 hover:shadow-xl"
                }`}
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className={`absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 ${theme === "dark" ? "bg-gradient-to-br from-cyan-500/10 via-transparent to-cyan-400/5" : "bg-gradient-to-br from-cyan-50/70 to-transparent"}`} />
                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105 ${theme === "dark" ? "bg-cyan-500/15 text-cyan-300 border border-cyan-300/25" : "bg-cyan-100 text-cyan-700 border border-cyan-200"}`}>
                    {service.icon}
                  </div>
                  <h3 className={`text-lg sm:text-xl font-semibold mb-2 ${theme === "dark" ? "text-white" : "text-slate-800"}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm leading-relaxed max-w-[34ch] ${theme === "dark" ? "text-white/70" : "text-slate-600"}`}>
                    {service.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 sm:mt-10 text-center">
            <button
              type="button"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#080a0c] font-semibold transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080a0c]"
            >
              Get Started
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </section>

        {/* ABOUT — Modern mobile: accent block + bio card + checklist pills */}
        <section id="about" className="py-14 sm:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-start">
            <div className="animate-fade-in-left space-y-6 sm:space-y-0">
              {/* Section header — mobile card with accent */}
              <div className={`sm:mb-8 rounded-2xl sm:rounded-none sm:bg-transparent p-5 sm:p-0 border-l-4 sm:border-l-0 border-cyan-500 ${theme === 'dark' ? 'bg-white/[0.04] border-cyan-500/40' : 'bg-cyan-50/80 border-cyan-500'}`}>
                <span className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2 sm:mb-3 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 sm:hidden" aria-hidden />
                  About Us
                </span>
                <h2 className={`text-xl sm:text-3xl lg:text-5xl font-bold mb-3 sm:mb-4 tracking-tight leading-tight ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
                  A team of engineers who care deeply about craft.
                </h2>
                <p className={`text-[15px] sm:text-lg leading-relaxed ${theme === 'dark' ? 'text-white/75' : 'text-slate-600'}`}>
                  {founder.bio}
                </p>
                {founder.bioExtra && (
                  <p className={`text-[15px] sm:text-lg leading-relaxed mt-3 ${theme === 'dark' ? 'text-white/75' : 'text-slate-600'}`}>
                    {founder.bioExtra}
                  </p>
                )}
              </div>
              {/* Checklist — mobile: pill cards; desktop: list */}
              <ul className={`space-y-2 sm:space-y-4 flex flex-col gap-2 sm:gap-0 ${theme === 'dark' ? 'text-white/85' : 'text-slate-600'}`}>
                {['Ship early, iterate fast — with production-grade quality', 'Deep technical ownership from architecture to deployment', 'Transparent communication and async-first culture', 'Security and performance are non-negotiable defaults'].map((text, i) => (
                  <li key={i} className={`flex items-start gap-3 rounded-xl sm:rounded-none p-3 sm:p-0 sm:bg-transparent ${theme === 'dark' ? 'bg-white/[0.04] sm:bg-transparent' : 'bg-white/80 sm:bg-transparent border border-slate-200/60 sm:border-0'}`}>
                    <span className="text-cyan-400 mt-0.5 shrink-0 w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs font-bold sm:bg-transparent sm:w-auto sm:h-auto" aria-hidden>✓</span>
                    <span className="text-sm sm:text-base">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4 sm:space-y-6 animate-fade-in-right">
              <div className={`relative rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 card-lift font-mono text-xs sm:text-sm overflow-x-auto -mx-1 sm:mx-0 ${theme === 'dark' ? 'bg-white/[0.06] border border-white/[0.1]' : 'bg-slate-900 text-slate-100 border border-slate-700'}`}>
                <pre className="text-left leading-relaxed whitespace-pre m-0 min-w-0">
                  <code className={theme === 'dark' ? 'text-cyan-300/95' : 'text-slate-200'}>
{`const team = await buildwithasad.assemble({
  engineers: 1,
  stack: ["React", "Node", "AWS"],
  obsession: "quality",
});
console.log(team.deliver()); // 🚀`}
                  </code>
                </pre>
              </div>
              <div className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 ${theme === 'dark' ? 'bg-white/[0.04] border border-cyan-500/20' : 'bg-white border border-slate-200 shadow-lg'}`}>
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-400 flex items-center justify-center text-xl sm:text-2xl font-bold text-white shadow-lg shrink-0">
                    {founder.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className={`font-bold text-lg ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{founder.name}</h3>
                    <p className={`text-sm font-medium ${theme === 'dark' ? 'text-cyan-300' : 'text-cyan-600'}`}>{founder.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS — Modern mobile: accent header + timeline-style steps */}
        <section id="process" className={`relative left-1/2 -ml-[50vw] w-screen py-14 sm:py-20 lg:py-28 ${theme === 'dark' ? 'bg-white/[0.02]' : 'bg-slate-50/80'}`}>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          {/* Section header — mobile card with accent */}
          <div className={`mb-8 sm:mb-16 rounded-2xl sm:rounded-none sm:bg-transparent p-5 sm:p-0 sm:border-0 border-l-4 sm:border-l-0 border-cyan-500 text-center sm:text-left ${theme === 'dark' ? 'bg-white/[0.04] sm:bg-transparent border-cyan-500/40' : 'bg-white/90 sm:bg-transparent border-cyan-500 shadow-sm sm:shadow-none'}`}>
            <span className={`inline-flex items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2 sm:mb-3 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 sm:hidden" aria-hidden />
              How we work
            </span>
            <h2 className={`text-xl sm:text-3xl lg:text-5xl font-bold mb-2 sm:mb-4 tracking-tight max-w-2xl mx-auto sm:mx-0 leading-tight ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>From idea to launch</h2>
            <p className={`text-[15px] sm:text-lg max-w-2xl leading-relaxed mx-auto sm:mx-0 ${theme === 'dark' ? 'text-white/70' : 'text-slate-600'}`}>
              Clear phases, no surprises. We scope, build, and ship with one point of contact.
            </p>
          </div>
          {/* Steps — mobile: stacked cards with step badge; desktop: grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {processSteps.map((step, index) => (
              <div key={step.step} className="relative">
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent z-0" />
                )}
                <div className={`relative rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 card-lift h-full ${theme === 'dark' ? 'bg-white/[0.05] border border-cyan-500/15 backdrop-blur-sm shadow-lg shadow-black/10' : 'bg-white border border-slate-200/80 shadow-lg'}`}>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-400 flex items-center justify-center text-white font-bold text-lg mb-4 sm:mb-6 shadow-lg shadow-cyan-500/25 ring-2 ring-cyan-400/20">
                    {step.step}
                  </div>
                  <h3 className={`text-lg sm:text-xl font-bold mb-2 sm:mb-3 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{step.title}</h3>
                  <p className={`text-[13px] sm:text-sm leading-relaxed ${theme === 'dark' ? 'text-white/65' : 'text-slate-600'}`}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* ── TECHNOLOGY EXPERTISE — full-bleed background ── */}
        <section id="stack" className={`relative left-1/2 -ml-[50vw] w-screen py-14 sm:py-20 lg:py-32 overflow-hidden ${theme === 'dark' ? 'bg-[#080a0c]' : 'bg-gradient-to-br from-slate-50 to-blue-50'}`}>
          {/* Ambient glow behind section */}
          {theme === 'dark' && (
            <div className="absolute inset-0 pointer-events-none" aria-hidden>
              <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/[0.07] rounded-full blur-[120px]" />
              <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/[0.06] rounded-full blur-[100px]" />
            </div>
          )}

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
            {/* Section header — mobile: accent card */}
            <div className={`text-center mb-10 sm:mb-16 lg:mb-20 rounded-2xl sm:rounded-none p-5 sm:p-0 border-l-4 sm:border-l-0 border-cyan-500 ${theme === 'dark' ? 'bg-white/[0.04] sm:bg-transparent border-cyan-500/40' : 'bg-cyan-50/60 sm:bg-transparent border-cyan-500'}`}>
              <span className={`inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] mb-2 sm:mb-4 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 sm:hidden" aria-hidden />
                Technology Expertise
              </span>
              <h2 className={`text-xl sm:text-4xl lg:text-6xl font-bold tracking-tight mb-3 sm:mb-6 leading-tight ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
                Advanced Solutions,{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Latest Stack</span>
              </h2>
              <p className={`text-[15px] sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed ${theme === 'dark' ? 'text-white/65' : 'text-slate-600'}`}>
                We don't just use tools — we architect solutions. Every layer of your product is built with the tech that gives you a competitive edge.
              </p>
            </div>

            {/* ── Domain Cards — bento grid ── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-10 sm:mb-16">
              {techDomains.map((domain) => {
                const domainIconMap = {
                  layout: (
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>
                  ),
                  server: (
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="6" rx="2"/><rect x="2" y="15" width="20" height="6" rx="2"/><line x1="12" y1="9" x2="12" y2="15"/><circle cx="6" cy="6" r="1" fill="currentColor"/><circle cx="6" cy="18" r="1" fill="currentColor"/></svg>
                  ),
                  brain: (
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 1 7 7c0 2.5-1.3 4.7-3.2 6l-.8.5V18a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2.5l-.8-.5A7 7 0 0 1 12 2z"/><line x1="10" y1="22" x2="14" y2="22"/><line x1="9" y1="10" x2="15" y2="10"/><line x1="12" y1="10" x2="12" y2="16"/></svg>
                  ),
                  cloud: (
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M6.5 19a4.5 4.5 0 0 1-.42-8.98A7 7 0 0 1 19.5 11a4.5 4.5 0 0 1-.09 8.96"/><path d="M12 13v6m-3-3 3 3 3-3"/></svg>
                  ),
                };
                return (
                  <div
                    key={domain.id}
                    className={`group relative rounded-3xl p-8 lg:p-10 overflow-hidden card-lift ${
                      theme === 'dark'
                        ? 'bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl'
                        : 'bg-white/90 border border-slate-200/80 shadow-lg'
                    }`}
                  >
                    {/* Hover gradient overlay */}
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${domain.gradient} ${theme === 'dark' ? 'mix-blend-soft-light' : 'mix-blend-multiply opacity-[0.04]'}`} />
                    {/* Top glow line — fixed gradient (Tailwind can't use dynamic via-*) */}
                    <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    <div className="relative z-10 flex flex-col h-full">
                      {/* Header row */}
                      <div className="flex items-start justify-between mb-6">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${domain.gradient} flex items-center justify-center text-white shadow-lg shadow-black/20 group-hover:scale-110 transition-transform duration-500`}>
                          {domainIconMap[domain.icon]}
                        </div>
                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold tracking-wide border ${
                          theme === 'dark'
                            ? 'bg-white/[0.06] border-white/[0.1] text-white/80'
                            : 'bg-slate-100 border-slate-200 text-slate-600'
                        }`}>
                          {domain.highlight}
                        </span>
                      </div>

                      {/* Title & description */}
                      <h3 className={`text-xl sm:text-2xl font-bold mb-2 sm:mb-3 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{domain.title}</h3>
                      <p className={`text-sm leading-relaxed mb-6 flex-grow ${theme === 'dark' ? 'text-white/55' : 'text-slate-500'}`}>{domain.desc}</p>

                      {/* Stack chips */}
                      <div className="flex flex-wrap gap-2">
                        {domain.stack.map((tech) => (
                          <span
                            key={tech}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-300 ${
                              theme === 'dark'
                                ? 'bg-white/[0.06] text-white/85 border border-white/[0.08] group-hover:border-white/[0.15] group-hover:bg-white/[0.1]'
                                : 'bg-slate-100 text-slate-700 border border-slate-200 group-hover:bg-slate-200'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ── "What's new in our stack" — latest tech ribbon ── */}
            <div className={`relative rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-10 overflow-hidden ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-cyan-950/40 via-cyan-900/30 to-cyan-950/40 border border-white/[0.06]'
                : 'bg-gradient-to-r from-cyan-50/80 via-slate-50 to-cyan-50/80 border border-slate-200/80'
            }`}>
              <div className="flex flex-col lg:flex-row lg:items-center gap-6 sm:gap-8">
                {/* Left label */}
                <div className="lg:w-72 flex-shrink-0">
                  <div className="flex items-center gap-3 mb-2 sm:mb-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`}>Now adopting</span>
                  </div>
                  <h3 className={`text-xl sm:text-2xl font-bold tracking-tight ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Latest in our stack</h3>
                  <p className={`text-xs sm:text-sm mt-1 sm:mt-2 ${theme === 'dark' ? 'text-white/50' : 'text-slate-500'}`}>Cutting-edge tech we're shipping in production right now.</p>
                </div>

                {/* Cards */}
                <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {latestTech.map((item) => (
                    <div
                      key={item.name}
                      className={`group/card rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 ${
                        theme === 'dark'
                          ? 'bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.12]'
                          : 'bg-white border border-slate-200 hover:shadow-md hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded ${
                          theme === 'dark'
                            ? 'bg-cyan-500/20 text-cyan-300'
                            : 'bg-cyan-100 text-cyan-600'
                        }`}>
                          {item.tag}
                        </span>
                      </div>
                      <h4 className={`text-sm font-bold mb-1 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{item.name}</h4>
                      <p className={`text-xs leading-relaxed ${theme === 'dark' ? 'text-white/45' : 'text-slate-500'}`}>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Scrolling tech logos ── */}
            <div className="mt-10 sm:mt-16 relative overflow-hidden py-4 sm:py-6">
              <div className={`absolute left-0 top-0 bottom-0 w-8 sm:w-20 z-10 pointer-events-none bg-gradient-to-r ${theme === 'dark' ? 'from-[#080a0c] to-transparent' : 'from-slate-50 to-transparent'}`} />
              <div className={`absolute right-0 top-0 bottom-0 w-8 sm:w-20 z-10 pointer-events-none bg-gradient-to-l ${theme === 'dark' ? 'from-[#080a0c] to-transparent' : 'from-slate-50 to-transparent'}`} />
              <div className="flex animate-scroll">
                {[...skills, ...skills].map((skill, index) => (
                  <div key={index} className="flex-shrink-0 mx-3 sm:mx-5">
                    <div className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-2.5 sm:py-3 rounded-full transition-all ${
                      theme === 'dark'
                        ? 'bg-white/[0.04] border border-white/[0.06] text-white/70 hover:text-white hover:bg-white/[0.08]'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-800 hover:shadow-sm'
                    }`}>
                      <SkillIcon iconName={skill.icon} className="w-5 h-5" />
                      <span className="text-sm font-medium whitespace-nowrap">{skill.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS — Agency portfolio: client results, case study cards, CTA */}
        <section id="projects" className="py-14 sm:py-20 lg:py-28">
          <div className={`mb-8 sm:mb-16 animate-fade-in-up rounded-2xl sm:rounded-none p-5 sm:p-0 text-center border-l-4 sm:border-l-0 border-cyan-500 ${theme === 'dark' ? 'bg-white/[0.04] sm:bg-transparent border-cyan-500/40' : 'bg-cyan-50/80 sm:bg-transparent border-cyan-500'}`}>
            <span className={`inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2 sm:mb-3 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 sm:hidden" aria-hidden />
              Portfolio Work
            </span>
            <h2 className={`text-xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 tracking-tight leading-tight ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Selected Projects</h2>
            <p className={`text-[15px] sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed ${theme === 'dark' ? 'text-white/70' : 'text-slate-600'}`}>
              Example projects we've built for startups and small businesses. Each includes the problem, solution, and outcome.
            </p>
          </div>

          <p className={`text-center text-xs sm:text-sm font-medium mb-4 sm:mb-6 lg:mb-8 px-2 ${theme === 'dark' ? 'text-white/60' : 'text-slate-500'}`}>
            Portfolio work and example projects.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {projects.map((p, index) => (
              <article key={p.id} className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden animate-fade-in-up min-w-0 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl ${theme === 'dark' ? 'bg-white/[0.04] border border-cyan-500/15 backdrop-blur-sm shadow-lg' : 'bg-white/90 border border-slate-200/80 shadow-lg hover:shadow-xl'}`} style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-cyan-400/0 group-hover:from-cyan-500/5 group-hover:to-cyan-400/5 transition-all duration-500" />
                <div className="relative z-10 flex flex-col h-full min-w-0">
                  {/* Project screenshot — fixed height, rounded, cover, shadow */}
                  <div className="relative w-full h-[180px] overflow-hidden rounded-t-2xl sm:rounded-t-3xl flex-shrink-0">
                    {p.image ? (
                      <img src={p.image} alt="" className="w-full h-full object-cover rounded-t-2xl sm:rounded-t-3xl shadow-[0_4px_14px_rgba(0,0,0,0.2)]" loading="lazy" />
                    ) : (
                      <div className={`w-full h-full flex items-center justify-center ${theme === 'dark' ? 'bg-gradient-to-br from-white/[0.06] to-white/[0.02]' : 'bg-gradient-to-br from-slate-100 to-slate-50'}`}>
                        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center ${theme === 'dark' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-cyan-100 text-cyan-600'}`}>
                          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" /></svg>
                        </div>
                      </div>
                    )}
                    <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
                      <span className={`inline-block px-3 py-1.5 text-[10px] sm:text-xs font-semibold rounded-lg whitespace-nowrap overflow-hidden text-ellipsis max-w-[120px] sm:max-w-none sm:overflow-visible sm:text-clip tracking-wide shadow-[0_0_14px_rgba(34,211,238,0.4)] ${theme === 'dark' ? 'bg-cyan-400 text-[#080a0c]' : 'bg-cyan-400 text-white'}`} title={p.resultBadge}>
                        {p.resultBadge}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-6 lg:p-8 flex flex-col flex-grow min-w-0">
                    <span className={`text-[11px] sm:text-xs font-semibold uppercase tracking-wide mb-0.5 sm:mb-1 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>{p.clientIndustry}</span>
                    <h3 className={`text-base sm:text-lg lg:text-xl font-bold mb-2 sm:mb-3 leading-snug ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{p.title}</h3>

                    <div className="space-y-2 sm:space-y-3 flex-grow">
                      <div>
                        <span className={`font-semibold tracking-wide block mb-0.5 text-xs sm:text-sm ${theme === 'dark' ? 'text-white/90' : 'text-slate-700'}`}>Problem</span>
                        <p className={`text-[13px] sm:text-sm leading-relaxed ${theme === 'dark' ? 'text-white/65' : 'text-slate-600'}`}>{p.problem}</p>
                      </div>
                      <div>
                        <span className={`font-semibold tracking-wide block mb-0.5 text-xs sm:text-sm ${theme === 'dark' ? 'text-white/90' : 'text-slate-700'}`}>Solution</span>
                        <p className={`text-[13px] sm:text-sm leading-relaxed ${theme === 'dark' ? 'text-white/65' : 'text-slate-600'}`}>{p.solution}</p>
                      </div>
                      <div className={`rounded-lg sm:rounded-xl p-2.5 sm:p-3 ${theme === 'dark' ? 'bg-cyan-500/10 border border-cyan-500/20' : 'bg-cyan-50 border border-cyan-200/80'}`}>
                        <span className={`font-semibold tracking-wide block mb-0.5 text-xs sm:text-sm ${theme === 'dark' ? 'text-cyan-300' : 'text-cyan-700'}`}>Result</span>
                        <p className={`text-[13px] sm:text-sm leading-relaxed ${theme === 'dark' ? 'text-white/90' : 'text-slate-700'}`}>
                          🚀 {p.result}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                      {p.tech.slice(0, 3).map((t) => (
                        <span key={t} className={`px-2 sm:px-2.5 py-0.5 sm:py-1 text-[11px] sm:text-xs font-medium rounded-full ${theme === 'dark' ? 'bg-white/10 text-white/90' : 'bg-slate-100 text-slate-700'}`}>
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-white/10 dark:border-cyan-500/10">
                      <a href={p.link} className="flex-1 text-center min-h-[44px] flex items-center justify-center px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-[#080a0c] font-medium rounded-xl transition-all duration-300 shadow-md hover:shadow-lg text-sm sm:text-base">
                        View Website
                      </a>
                      <button type="button" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="min-h-[44px] px-4 py-2.5 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-400 font-medium rounded-xl transition-all duration-300 text-sm sm:text-base">
                        View Case Study
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA below case studies — responsive padding and button */}
          <div className={`mt-10 sm:mt-14 lg:mt-20 rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 text-center ${theme === 'dark' ? 'bg-white/[0.03] border border-cyan-500/20' : 'bg-slate-100/80 border border-slate-200'}`}>
            <h3 className={`text-lg sm:text-xl lg:text-3xl font-bold mb-1.5 sm:mb-2 px-1 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Ready to build your next project?</h3>
            <p className={`text-[13px] sm:text-base max-w-xl mx-auto mb-4 sm:mb-6 px-2 ${theme === 'dark' ? 'text-white/70' : 'text-slate-600'}`}>
              We help startups and businesses build fast, scalable, and high-converting digital products.
            </p>
            <button
              type="button"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 sm:px-8 py-3.5 bg-cyan-500 hover:bg-cyan-400 text-[#080a0c] font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 text-sm sm:text-base"
            >
              Start Your Project
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </button>
          </div>
        </section>

        {/* TESTIMONIALS — full-bleed background */}
        <section id="testimonials" className={`relative left-1/2 -ml-[50vw] w-screen py-14 sm:py-20 lg:py-28 ${theme === 'dark' ? 'bg-white/[0.02]' : 'bg-slate-50/80'}`}>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className={`text-center mb-8 sm:mb-16 rounded-2xl sm:rounded-none p-5 sm:p-0 border-l-4 sm:border-l-0 border-cyan-500 ${theme === 'dark' ? 'bg-white/[0.04] sm:bg-transparent border-cyan-500/40' : 'bg-white/90 sm:bg-transparent border-cyan-500 shadow-sm sm:shadow-none'}`}>
            <span className={`inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2 sm:mb-3 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 sm:hidden" aria-hidden />
              Early Client Feedback
            </span>
            <h2 className={`text-xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 tracking-tight leading-tight ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Early Client Feedback</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className={`rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 card-lift ${theme === 'dark' ? 'bg-white/[0.04] border border-cyan-500/15 backdrop-blur-sm' : 'bg-white border border-slate-200/80 shadow-lg'}`}>
                <p className={`text-lg leading-relaxed mb-6 ${theme === 'dark' ? 'text-white/80' : 'text-slate-600'}`}>"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-400 flex items-center justify-center text-white font-bold shadow-md">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <div className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{t.author}</div>
                    <div className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-14 sm:py-20 lg:py-28">
          <div className={`text-center mb-8 sm:mb-16 rounded-2xl sm:rounded-none p-5 sm:p-0 border-l-4 sm:border-l-0 border-cyan-500 ${theme === 'dark' ? 'bg-white/[0.04] sm:bg-transparent border-cyan-500/40' : 'bg-cyan-50/80 sm:bg-transparent border-cyan-500'}`}>
            <span className={`inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2 sm:mb-3 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 sm:hidden" aria-hidden />
              FAQ
            </span>
            <h2 className={`text-xl sm:text-4xl lg:text-5xl font-bold mb-0 sm:mb-4 tracking-tight leading-tight ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Common questions</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
            {faq.map((item) => (
              <details key={item.id} className={`group rounded-xl sm:rounded-2xl overflow-hidden transition-all ${theme === 'dark' ? 'bg-white/[0.04] border border-cyan-500/15 backdrop-blur-sm' : 'bg-white border border-slate-200/80 shadow-md'}`}>
                <summary className={`list-none px-4 sm:px-6 py-4 sm:py-5 cursor-pointer font-semibold flex items-center justify-between gap-2 text-left text-sm sm:text-base rounded-t-xl sm:rounded-t-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-inset ${theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>
                  {item.q}
                  <span className="ml-2 transition-transform group-open:rotate-180">▼</span>
                </summary>
                <div className={`px-4 sm:px-6 pb-4 sm:pb-5 pt-0 text-sm sm:text-base ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        {/* CTA — Ready to build your next project? */}
        <section id="cta" className="py-14 sm:py-20 lg:py-28">
          <div className={`rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-16 text-center ${theme === 'dark' ? 'bg-white/[0.03] border border-cyan-500/20' : 'bg-slate-100 border border-slate-200'}`}>
            <h2 className={`text-2xl sm:text-3xl lg:text-5xl font-bold mb-3 sm:mb-4 tracking-tight px-2 sm:px-0 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
              Ready to build your next project?
            </h2>
            <p className={`text-base sm:text-lg max-w-2xl mx-auto mb-8 sm:mb-10 px-2 sm:px-0 ${theme === 'dark' ? 'text-white/70' : 'text-slate-600'}`}>
              Tell us about your idea and we'll help you plan, build, and launch it.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 sm:px-8 py-3.5 sm:py-4 bg-cyan-500 hover:bg-cyan-400 text-[#080a0c] font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2"
              >
                Start Your Project
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className={`inline-flex items-center justify-center min-h-[48px] px-6 sm:px-8 py-3.5 sm:py-4 font-semibold rounded-xl border-2 transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${theme === 'dark' ? 'border-white/20 text-white hover:bg-white/10' : 'border-slate-300 text-slate-700 hover:bg-white'}`}
              >
                Schedule a Call
              </button>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-14 sm:py-20 lg:py-28">
          <div className={`mb-8 sm:mb-16 animate-fade-in-up rounded-2xl sm:rounded-none p-5 sm:p-0 text-center border-l-4 sm:border-l-0 border-cyan-500 ${theme === 'dark' ? 'bg-white/[0.04] sm:bg-transparent border-cyan-500/40' : 'bg-cyan-50/80 sm:bg-transparent border-cyan-500'}`}>
            <span className={`inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2 sm:mb-3 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 sm:hidden" aria-hidden />
              Work With Us
            </span>
            <h2 className={`text-xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 tracking-tight leading-tight ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Start a Project</h2>
            <p className={`text-[15px] sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed ${theme === 'dark' ? 'text-white/70' : 'text-slate-600'}`}>
              Have an idea? We'll scope it, quote it, and build it. Request a proposal and we'll respond within 24 hours.
            </p>
            <p className={`text-sm sm:text-base mt-3 max-w-xl mx-auto ${theme === 'dark' ? 'text-white/55' : 'text-slate-500'}`}>
              Available worldwide • Typical response time: within 24 hours.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            <div className="space-y-8 animate-fade-in-left">
              <div>
                <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${theme === 'dark' ? 'from-white to-slate-300' : 'from-slate-800 to-slate-600'} bg-clip-text text-transparent`}>Request a Quote</h3>
                <form onSubmit={sendContact} className="space-y-6">
                  <div className="animate-fade-in-up animate-stagger-1">
                    <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>Name</label>
                    <input 
                      value={form.name} 
                      onChange={e => setForm({ ...form, name: e.target.value })} 
                      required 
                      className={`w-full px-5 py-3.5 rounded-xl border-2 transition-all duration-300 focus:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 ${theme === 'dark' ? 'border-slate-600 bg-slate-800/50 text-white placeholder-slate-500' : 'border-slate-300 bg-white/80 text-slate-900 placeholder-slate-400 shadow-sm'}`}
                      placeholder="Your name or company"
                    />
                  </div>
                  <div className="animate-fade-in-up animate-stagger-2">
                    <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>Email</label>
                    <input 
                      type="email" 
                      value={form.email} 
                      onChange={e => setForm({ ...form, email: e.target.value })} 
                      required 
                      className={`w-full px-5 py-3.5 rounded-xl border-2 transition-all duration-300 focus:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 ${theme === 'dark' ? 'border-slate-600 bg-slate-800/50 text-white placeholder-slate-500' : 'border-slate-300 bg-white/80 text-slate-900 placeholder-slate-400 shadow-sm'}`}
                      placeholder="work@company.com"
                    />
                  </div>
                  <div className="animate-fade-in-up animate-stagger-3">
                    <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>Project details</label>
                    <textarea 
                      value={form.message} 
                      onChange={e => setForm({ ...form, message: e.target.value })} 
                      required 
                      rows={6} 
                      className={`w-full px-5 py-3.5 rounded-xl border-2 transition-all duration-300 focus:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 resize-none ${theme === 'dark' ? 'border-slate-600 bg-slate-800/50 text-white placeholder-slate-500' : 'border-slate-300 bg-white/80 text-slate-900 placeholder-slate-400 shadow-sm'}`}
                      placeholder="Tell us about your project goals, timeline, and budget..."
                    />
                  </div>
                    <p className={`text-sm ${theme === 'dark' ? 'text-white/50' : 'text-slate-500'}`}>
                      We typically reply within 24 hours.
                    </p>
                    <button type="submit" 
                    className="group relative w-full min-h-[48px] px-6 sm:px-8 py-3.5 sm:py-4 bg-cyan-500 hover:bg-cyan-400 text-[#080a0c] font-medium font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden animate-fade-in-up animate-stagger-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {status === "sending" ? "Sending..." : "Get a Quote"}
                      {status !== "sending" && (
                        <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      )}
                    </span>
                  </button>
                  
                  {status === "sent" && (
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg animate-bounce-in">
                      <p className="text-green-700 dark:text-green-400 font-medium">Thanks! We'll get back to you soon with a quote.</p>
                    </div>
                  )}
                  {status === "error" && (
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg animate-bounce-in">
                      <p className="text-red-700 dark:text-red-400 font-medium">Sorry, there was an error. Please try again later.</p>
                    </div>
                  )}
                  <p className={`text-xs ${theme === 'dark' ? 'text-white/40' : 'text-slate-400'}`}>
                    No spam. We'll only use your email to respond about this project.
                  </p>
                </form>
              </div>
            </div>

            <div className="space-y-8 animate-fade-in-right">
              <div>
                <h3 className={`text-2xl font-bold mb-6 bg-gradient-to-r ${theme === 'dark' ? 'from-white to-slate-300' : 'from-slate-800 to-slate-600'} bg-clip-text text-transparent`}>Get in Touch</h3>
                <p className={`text-sm mb-6 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>We typically respond within 24 hours.</p>
                <div className="space-y-6">
                  <div className="group flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-cyan-500/10 hover:scale-105 animate-fade-in-up animate-stagger-1">
                    <div className="relative w-14 h-14 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                      <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Email</div>
                      <a href={`mailto:${agency.email}`} className="text-blue-600 dark:text-blue-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors font-medium">{agency.email}</a>
                    </div>
                  </div>

                  <div className="group flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-cyan-600/10 hover:scale-105 animate-fade-in-up animate-stagger-2">
                    <div className="relative w-14 h-14 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                      <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </div>
                    <div>
                      <div className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>GitHub</div>
                      <a href={`https://${agency.github}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors font-medium">{agency.github}</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`relative rounded-3xl p-8 backdrop-blur-sm border shadow-xl ${theme === 'dark' ? 'bg-slate-800/80 border-slate-700/50' : 'bg-white/80 border-slate-200/80'}`}>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-cyan-500/5 to-cyan-600/5 rounded-3xl"></div>
                <div className="relative z-10">
                  <h4 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent mb-4">Let's Build Together</h4>
                  <p className={`mb-6 text-sm ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                    We're taking on new client projects. Request a proposal above and we'll send a plan, timeline, and quote.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="flex-1 text-center px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-[#080a0c] font-medium font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl">
                      Request Proposal
                    </button>
                    <button type="button" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} className="flex-1 text-center px-6 py-3 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-400 font-semibold rounded-xl transition-all duration-300">
                      Our Work
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={`border-t animate-fade-in-up ${theme === 'dark' ? 'border-white/[0.08] bg-[#080a0c]' : 'border-slate-200 bg-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
            <a href="#hero" className="flex items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0 ${logoError ? 'bg-cyan-500' : 'bg-white/10'}`}>
                {!logoError ? (
                  <img src="/BwA.png" alt="buildwithasad" className="w-full h-full object-contain p-0.5" onError={() => setLogoError(true)} />
                ) : (
                  <span className="text-[#080a0c] font-bold text-sm">bwa</span>
                )}
              </div>
              <span className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>buildwithasad</span>
            </a>
            <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8" aria-label="Footer">
              <button onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })} className={`text-sm font-medium transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>Services</button>
              <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} className={`text-sm font-medium transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>Work</button>
              <button onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })} className={`text-sm font-medium transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>About</button>
              <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className={`text-sm font-medium transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 ${theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>Contact</button>
            </nav>
          </div>
          <p className={`text-center text-xs sm:text-sm mt-4 px-2 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-500'}`}>
            Available worldwide • Typically respond within 24 hours
          </p>
          <p className={`text-center text-xs sm:text-sm mt-2 sm:mt-3 px-2 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-500'}`}>
            © {agency.year} buildwithasad. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
