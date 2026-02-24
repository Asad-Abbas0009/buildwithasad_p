import React, { useEffect, useState } from "react";

/* Polished portfolio App — light mode default, dark toggle works.
   No extra animation libs so it's easy to run.
*/

const projects = [
  { id: 1, title: "E-Commerce Platform", desc: "Full-stack e-commerce application with user authentication, product catalog, shopping cart, and payment integration. Features admin dashboard for inventory management.", tech: ["React","Node.js","Express.js","MongoDB","AWS S3"], link: "#" },
  { id: 2, title: "Task Management App", desc: "Collaborative task management system with real-time updates, user roles, file uploads, and notifications. Built with Next.js SSR for optimal performance.", tech: ["Next.js","Python","MySQL","AWS","GitHub Actions"], link: "#" },
  { id: 3, title: "Blog Platform with CMS", desc: "Content management system with markdown editor, image uploads to AWS S3, user comments, and SEO optimization. Includes automated CI/CD pipeline.", tech: ["React","Node.js","Express.js","MongoDB","AWS S3","Jenkins"], link: "#" }
];

const skills = [
  // Frontend Technologies
  { name: "React", icon: "react", color: "from-blue-400 to-blue-600" },
  { name: "Next.js", icon: "nextjs", color: "from-black to-gray-800" },
  { name: "JavaScript", icon: "javascript", color: "from-yellow-300 to-yellow-500" },
  { name: "HTML", icon: "rest", color: "from-orange-500 to-orange-700" },
  { name: "CSS", icon: "rest", color: "from-blue-500 to-blue-700" },
  { name: "Tailwind CSS", icon: "tailwind", color: "from-cyan-400 to-cyan-600" },
  
  // Backend Technologies
  { name: "Node.js", icon: "nodejs", color: "from-green-400 to-green-600" },
  { name: "Python", icon: "python", color: "from-yellow-400 to-yellow-600" },
  { name: "Express.js", icon: "express", color: "from-gray-400 to-gray-600" },
  { name: "REST API", icon: "rest", color: "from-blue-500 to-blue-700" },
  
  // Databases
  { name: "MongoDB", icon: "mongodb", color: "from-green-500 to-green-700" },
  { name: "MySQL", icon: "mysql", color: "from-orange-500 to-orange-700" },
  
  // DevOps & Cloud
  { name: "AWS", icon: "aws", color: "from-orange-400 to-orange-600" },
  { name: "AWS S3", icon: "aws", color: "from-orange-500 to-orange-700" },
  { name: "Git", icon: "git", color: "from-red-500 to-red-700" },
  { name: "GitHub Actions", icon: "github", color: "from-gray-500 to-gray-700" },
  { name: "Jenkins", icon: "jenkins", color: "from-red-400 to-red-600" }
];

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

  useEffect(() => {
    // Apply theme to document
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    
    // Save theme to localStorage
    localStorage.setItem('theme', theme);
  }, [theme]);

  async function sendContact(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (res.ok) { setStatus("sent"); setForm({ name: "", email: "", message: "" }); }
      else setStatus("error");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme === 'dark' ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50'}`}>
      <header className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-all duration-500 ${theme === 'dark' ? 'bg-slate-900/80 border-slate-700/30 shadow-lg shadow-slate-900/50' : 'bg-white/80 border-slate-200/40 shadow-lg shadow-blue-100/20'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-xl transform transition-transform duration-300 group-hover:scale-110">
                AA
              </div>
            </div>
            <div>
              <div className={`text-xl font-bold bg-gradient-to-r ${theme === 'dark' ? 'from-white to-slate-300' : 'from-slate-800 to-slate-600'} bg-clip-text text-transparent`}>Asad Abbas</div>
              <div className={`text-sm font-medium ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Full-Stack Developer</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })} className={`relative font-medium transition-all duration-300 px-3 py-2 rounded-lg ${theme === 'dark' ? 'text-slate-300 hover:text-white hover:bg-slate-800/50' : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50'}`}>
              <span className="relative z-10">Home</span>
            </button>
            <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} className={`relative font-medium transition-all duration-300 px-3 py-2 rounded-lg ${theme === 'dark' ? 'text-slate-300 hover:text-white hover:bg-slate-800/50' : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50'}`}>
              <span className="relative z-10">Projects</span>
            </button>
            <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className={`relative font-medium transition-all duration-300 px-3 py-2 rounded-lg ${theme === 'dark' ? 'text-slate-300 hover:text-white hover:bg-slate-800/50' : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50'}`}>
              <span className="relative z-10">Contact</span>
            </button>

            <button
              onClick={() => setTheme(t => (t === "light" ? "dark" : "light"))}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className={`relative p-2.5 rounded-xl transition-all duration-300 hover:scale-110 active:scale-95 ${theme === 'dark' ? 'bg-gradient-to-br from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 shadow-lg' : 'bg-gradient-to-br from-slate-100 to-slate-50 hover:from-slate-200 hover:to-slate-100 shadow-md'}`}
            >
              <IconTheme dark={theme === "dark"} />
            </button>
          </nav>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setTheme(t => (t === "light" ? "dark" : "light"))}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className={`p-2 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 ${theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200 shadow-sm'}`}
            >
              <IconTheme dark={theme === "dark"} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6">
        {/* HERO */}
        <section id="hero" className="pt-20 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className={`text-5xl lg:text-7xl font-extrabold leading-tight animate-fade-in-up ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">Full-Stack</span>
                  <span className={`block animate-typewriter ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Developer</span>
                </h1>
                <p className={`text-xl leading-relaxed max-w-2xl animate-fade-in-up animate-stagger-1 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                  Passionate full-stack developer with 1+ year of experience building modern web applications. 
                  I specialize in React, Next.js, Node.js, and cloud services, creating efficient and scalable solutions.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-stagger-2">
                <button 
                  onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  <span className="relative z-10 flex items-center gap-2">
                    View My Work
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </button>
                <button 
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className={`group relative inline-flex items-center justify-center px-8 py-4 border-2 font-semibold rounded-xl transition-all duration-300 overflow-hidden ${theme === 'dark' ? 'border-slate-600 text-slate-300 hover:border-purple-500 hover:text-white bg-slate-800/50 hover:bg-slate-800' : 'border-slate-300 text-slate-700 hover:border-purple-500 hover:text-purple-600 bg-white/80 hover:bg-white shadow-md hover:shadow-lg'}`}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  <span className="relative z-10">Get In Touch</span>
                </button>
              </div>

              <div className={`grid grid-cols-3 gap-6 pt-8 border-t animate-fade-in-up animate-stagger-3 ${theme === 'dark' ? 'border-slate-700/50' : 'border-slate-200/60'}`}>
                <div className="group text-center p-4 rounded-2xl transition-all duration-300 hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-purple-500/10 hover:scale-105">
                  <div className={`text-4xl font-extrabold animate-bounce-in bg-gradient-to-r ${theme === 'dark' ? 'from-blue-400 to-purple-400' : 'from-blue-600 to-purple-600'} bg-clip-text text-transparent`}>1+</div>
                  <div className={`text-sm font-semibold mt-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Year Experience</div>
                </div>
                <div className="group text-center p-4 rounded-2xl transition-all duration-300 hover:bg-gradient-to-br hover:from-purple-500/10 hover:to-indigo-500/10 hover:scale-105">
                  <div className={`text-4xl font-extrabold animate-bounce-in animate-stagger-1 bg-gradient-to-r ${theme === 'dark' ? 'from-purple-400 to-indigo-400' : 'from-purple-600 to-indigo-600'} bg-clip-text text-transparent`}>12+</div>
                  <div className={`text-sm font-semibold mt-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Projects Built</div>
                </div>
                <div className="group text-center p-4 rounded-2xl transition-all duration-300 hover:bg-gradient-to-br hover:from-indigo-500/10 hover:to-blue-500/10 hover:scale-105">
                  <div className={`text-4xl font-extrabold animate-bounce-in animate-stagger-2 bg-gradient-to-r ${theme === 'dark' ? 'from-indigo-400 to-blue-400' : 'from-indigo-600 to-blue-600'} bg-clip-text text-transparent`}>100%</div>
                  <div className={`text-sm font-semibold mt-2 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>Dedication</div>
                </div>
              </div>
            </div>

            <div className="relative animate-fade-in-right">
              <div className={`relative bg-gradient-to-br rounded-3xl p-8 shadow-2xl hover-lift overflow-hidden ${theme === 'dark' ? 'from-slate-800/90 to-slate-900/90 border border-slate-700/50' : 'from-white/80 to-blue-50/80 border border-white/50 shadow-xl'}`}>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-purple-600/0 to-indigo-600/0 hover:from-blue-600/10 hover:via-purple-600/10 hover:to-indigo-600/10 transition-all duration-500"></div>
                <div className="relative z-10">
                <div className="space-y-6">
                  <div className="flex items-center justify-between animate-fade-in-up">
          <div>
                      <div className={`text-sm font-medium animate-shimmer ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>Featured Project</div>
                      <h3 className={`text-xl font-bold animate-fade-in-up animate-stagger-1 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>E-Commerce Platform</h3>
                    </div>
                    <div className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold rounded-full animate-bounce-in animate-stagger-2">
                      Live
                    </div>
                  </div>

                  <div className={`rounded-2xl p-6 shadow-xl hover-lift animate-scale-in animate-stagger-3 backdrop-blur-sm ${theme === 'dark' ? 'bg-slate-800/80 border border-slate-700/50' : 'bg-white/90 border border-white/50 shadow-lg'}`}>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse animate-stagger-1"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse animate-stagger-2"></div>
                        <div className={`text-sm ml-4 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>React + Node.js + MongoDB</div>
                      </div>
                      <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center hover-scale">
                        <div className="text-white text-center">
                          <div className="text-2xl font-bold animate-fade-in-up">Full-Stack</div>
                          <div className="text-sm opacity-90 animate-fade-in-up animate-stagger-1">Application</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 animate-fade-in-up animate-stagger-4">
                    <a href="#" className="group flex-1 text-center px-4 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                      View Demo
                    </a>
                    <a href="#" className="flex-1 text-center px-4 py-2.5 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-purple-500 dark:hover:border-purple-400 hover:text-purple-600 dark:hover:text-purple-400 font-medium rounded-xl transition-all duration-300 hover:scale-105">
                      Source Code
                    </a>
                  </div>
                </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className={`py-20 ${theme === 'dark' ? 'bg-slate-800/50' : 'bg-gradient-to-br from-slate-50 to-blue-50'}`}>
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Technical Skills</h2>
            <p className={`text-xl max-w-2xl mx-auto ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
              Technologies and tools I use to build exceptional digital experiences
            </p>
          </div>
          
          {/* Moving Window Animation */}
          <div className="relative overflow-hidden py-8">
            <div className="flex animate-scroll">
              {/* First set of skills */}
              <div className="flex gap-8 mr-8">
                {skills.map((skill, index) => (
                  <div key={`first-${index}`} className="flex-shrink-0">
                    <div className="group relative skill-card">
                      <div className={`skill-glow w-24 h-24 bg-gradient-to-br ${skill.color} rounded-3xl flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-110`}>
                        <SkillIcon iconName={skill.icon} className="w-12 h-12 text-white" />
                      </div>
                      <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                        <div className={`bg-gradient-to-r px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shadow-xl border ${theme === 'dark' ? 'from-white to-slate-100 text-slate-900 border-slate-300' : 'from-slate-900 to-slate-800 text-white border-slate-700'}`}>
                          {skill.name}
                          <div className={`absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 rotate-45 ${theme === 'dark' ? 'bg-white' : 'bg-slate-900'}`}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

              {/* Duplicate set for seamless loop */}
              <div className="flex gap-8 mr-8">
                {skills.map((skill, index) => (
                  <div key={`second-${index}`} className="flex-shrink-0">
                    <div className="group relative skill-card">
                      <div className={`skill-glow w-24 h-24 bg-gradient-to-br ${skill.color} rounded-3xl flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-110`}>
                        <SkillIcon iconName={skill.icon} className="w-12 h-12 text-white" />
                      </div>
                      <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                        <div className={`bg-gradient-to-r px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shadow-xl border ${theme === 'dark' ? 'from-white to-slate-100 text-slate-900 border-slate-300' : 'from-slate-900 to-slate-800 text-white border-slate-700'}`}>
                          {skill.name}
                          <div className={`absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 rotate-45 ${theme === 'dark' ? 'bg-white' : 'bg-slate-900'}`}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Categories */}
          <div className="mt-20 grid lg:grid-cols-4 gap-8">
            <div className={`group relative text-center p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden ${theme === 'dark' ? 'bg-slate-800/80 border border-slate-700/50' : 'bg-white/80 border border-slate-200/50 shadow-lg backdrop-blur-sm'}`}>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-indigo-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-indigo-500/10 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:shadow-2xl transition-all duration-500 transform group-hover:scale-110">
                  <span className="text-3xl group-hover:animate-pulse">🎨</span>
                </div>
                <h3 className={`text-2xl font-bold mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Frontend</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['React', 'Next.js', 'HTML', 'CSS', 'JavaScript', 'Tailwind CSS'].map(tech => (
                    <span key={tech} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-full border border-blue-200 dark:border-blue-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={`group relative text-center p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden ${theme === 'dark' ? 'bg-slate-800/80 border border-slate-700/50' : 'bg-white/80 border border-slate-200/50 shadow-lg backdrop-blur-sm'}`}>
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 via-teal-500/0 to-emerald-500/0 group-hover:from-green-500/10 group-hover:via-teal-500/10 group-hover:to-emerald-500/10 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:shadow-2xl transition-all duration-500 transform group-hover:scale-110">
                  <span className="text-3xl group-hover:animate-pulse">⚙️</span>
                </div>
                <h3 className={`text-2xl font-bold mb-4 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Backend</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['Node.js', 'Python', 'Express.js', 'REST API'].map(tech => (
                    <span key={tech} className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-medium rounded-full border border-green-200 dark:border-green-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={`group relative text-center p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden ${theme === 'dark' ? 'bg-slate-800/80 border border-slate-700/50' : 'bg-white/80 border border-slate-200/50 shadow-lg backdrop-blur-sm'}`}>
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 via-red-500/0 to-amber-500/0 group-hover:from-orange-500/10 group-hover:via-red-500/10 group-hover:to-amber-500/10 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:shadow-2xl transition-all duration-500 transform group-hover:scale-110">
                  <span className="text-3xl group-hover:animate-pulse">☁️</span>
                </div>
                <h3 className={`text-2xl font-bold mb-4 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>DevOps & Cloud</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['AWS', 'AWS S3', 'Git', 'GitHub Actions', 'Jenkins'].map(tech => (
                    <span key={tech} className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs font-medium rounded-full border border-orange-200 dark:border-orange-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={`group relative text-center p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden ${theme === 'dark' ? 'bg-slate-800/80 border border-slate-700/50' : 'bg-white/80 border border-slate-200/50 shadow-lg backdrop-blur-sm'}`}>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-pink-500/0 to-fuchsia-500/0 group-hover:from-purple-500/10 group-hover:via-pink-500/10 group-hover:to-fuchsia-500/10 transition-all duration-500"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:shadow-2xl transition-all duration-500 transform group-hover:scale-110">
                  <span className="text-3xl group-hover:animate-pulse">🗄️</span>
                </div>
                <h3 className={`text-2xl font-bold mb-4 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Database</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['MongoDB', 'MySQL'].map(tech => (
                    <span key={tech} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-medium rounded-full border border-purple-200 dark:border-purple-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-20">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className={`text-4xl font-bold mb-4 animate-typewriter ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Featured Projects</h2>
            <p className={`text-xl max-w-2xl mx-auto animate-fade-in-up animate-stagger-1 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
              A showcase of my recent work, demonstrating expertise in modern web technologies and best practices.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((p, index) => (
              <article key={p.id} className={`group relative rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden hover-lift animate-fade-in-up animate-stagger-1 ${theme === 'dark' ? 'bg-slate-800/80 border border-slate-700/50 backdrop-blur-sm' : 'bg-white/80 border border-slate-200/50 shadow-lg backdrop-blur-sm'}`} style={{animationDelay: `${index * 0.2}s`}}>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-indigo-500/0 group-hover:from-blue-500/5 group-hover:via-purple-500/5 group-hover:to-indigo-500/5 transition-all duration-500"></div>
                <div className="relative z-10">
                <div className="space-y-6">
                  <div className="flex items-start justify-between animate-fade-in-up">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center hover-scale animate-bounce-in">
                      <div className="text-white font-bold text-lg">{p.id}</div>
                    </div>
                    <div className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold rounded-full animate-bounce-in animate-stagger-1">
                      Live
                    </div>
                  </div>
                  
                  <div className="animate-fade-in-up animate-stagger-2">
                    <h3 className={`text-xl font-bold mb-2 hover-scale ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>{p.title}</h3>
                    <p className={`leading-relaxed ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>{p.desc}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 animate-fade-in-up animate-stagger-3">
                    {p.tech.map((t, techIndex) => (
                      <span key={t} className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-full hover-scale animate-scale-in" style={{animationDelay: `${techIndex * 0.1}s`}}>
                        {t}
                      </span>
                    ))}
                </div>
                  
                  <div className="flex gap-4 pt-4 border-t border-slate-200/50 dark:border-slate-700/50 animate-fade-in-up animate-stagger-4">
                    <a href={p.link} className="group flex-1 text-center px-4 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                      View Project
                    </a>
                    <button className="px-4 py-2.5 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-purple-500 dark:hover:border-purple-400 hover:text-purple-600 dark:hover:text-purple-400 font-medium rounded-xl transition-all duration-300 hover:scale-105">
                      Case Study
                    </button>
                </div>
                </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className={`text-4xl font-bold mb-4 animate-typewriter ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Let's Work Together</h2>
            <p className={`text-xl max-w-2xl mx-auto animate-fade-in-up animate-stagger-1 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
              Ready to bring your ideas to life? Let's discuss your next project and how I can help you achieve your goals.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8 animate-fade-in-left">
              <div>
                <h3 className={`text-2xl font-bold mb-6 animate-fade-in-up bg-gradient-to-r ${theme === 'dark' ? 'from-white to-slate-300' : 'from-slate-800 to-slate-600'} bg-clip-text text-transparent`}>Get In Touch</h3>
                <form onSubmit={sendContact} className="space-y-6">
                  <div className="animate-fade-in-up animate-stagger-1">
                    <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>Name</label>
                    <input 
                      value={form.name} 
                      onChange={e => setForm({ ...form, name: e.target.value })} 
                      required 
                      className={`w-full px-5 py-3.5 rounded-xl border-2 transition-all duration-300 focus:scale-[1.02] focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 ${theme === 'dark' ? 'border-slate-600 bg-slate-800/50 text-white placeholder-slate-500' : 'border-slate-300 bg-white/80 text-slate-900 placeholder-slate-400 shadow-sm'}`}
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="animate-fade-in-up animate-stagger-2">
                    <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>Email</label>
                    <input 
                      type="email" 
                      value={form.email} 
                      onChange={e => setForm({ ...form, email: e.target.value })} 
                      required 
                      className={`w-full px-5 py-3.5 rounded-xl border-2 transition-all duration-300 focus:scale-[1.02] focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 ${theme === 'dark' ? 'border-slate-600 bg-slate-800/50 text-white placeholder-slate-500' : 'border-slate-300 bg-white/80 text-slate-900 placeholder-slate-400 shadow-sm'}`}
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div className="animate-fade-in-up animate-stagger-3">
                    <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>Message</label>
                    <textarea 
                      value={form.message} 
                      onChange={e => setForm({ ...form, message: e.target.value })} 
                      required 
                      rows={6} 
                      className={`w-full px-5 py-3.5 rounded-xl border-2 transition-all duration-300 focus:scale-[1.02] focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 resize-none ${theme === 'dark' ? 'border-slate-600 bg-slate-800/50 text-white placeholder-slate-500' : 'border-slate-300 bg-white/80 text-slate-900 placeholder-slate-400 shadow-sm'}`}
                      placeholder="Tell me about your project..."
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="group relative w-full px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden animate-fade-in-up animate-stagger-4"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {status === "sending" ? "Sending..." : "Send Message"}
                      {status !== "sending" && (
                        <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      )}
                    </span>
                  </button>
                  
                  {status === "sent" && (
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg animate-bounce-in">
                      <p className="text-green-700 dark:text-green-400 font-medium">Message sent successfully! I'll get back to you soon.</p>
                    </div>
                  )}
                  {status === "error" && (
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg animate-bounce-in">
                      <p className="text-red-700 dark:text-red-400 font-medium">Sorry, there was an error. Please try again later.</p>
                    </div>
                  )}
                </form>
              </div>
            </div>

            <div className="space-y-8 animate-fade-in-right">
              <div>
                <h3 className={`text-2xl font-bold mb-6 animate-fade-in-up bg-gradient-to-r ${theme === 'dark' ? 'from-white to-slate-300' : 'from-slate-800 to-slate-600'} bg-clip-text text-transparent`}>Contact Information</h3>
                <div className="space-y-6">
                  <div className="group flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 hover:scale-105 animate-fade-in-up animate-stagger-1">
                    <div className="relative w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                      <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Email</div>
                      <a href="mailto:you@domain.com" className="text-blue-600 dark:text-blue-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors font-medium">you@domain.com</a>
                    </div>
                  </div>

                  <div className="group flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-indigo-500/10 hover:scale-105 animate-fade-in-up animate-stagger-2">
                    <div className="relative w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                      <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </div>
                    <div>
                      <div className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>GitHub</div>
                      <a href="https://github.com/yourusername" className="text-blue-600 dark:text-blue-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors font-medium">@yourusername</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative bg-gradient-to-br from-blue-50/80 via-purple-50/80 to-indigo-50/80 dark:from-slate-800/80 dark:via-slate-800/80 dark:to-slate-900/80 rounded-3xl p-8 hover-lift hover-glow animate-scale-in animate-stagger-3 backdrop-blur-sm border border-white/50 dark:border-slate-700/50 shadow-xl">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-indigo-500/0 hover:from-blue-500/5 hover:via-purple-500/5 hover:to-indigo-500/5 transition-all duration-500 rounded-3xl"></div>
                <div className="relative z-10">
                  <h4 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4 animate-fade-in-up">Available for Work</h4>
                  <p className={`mb-6 animate-fade-in-up animate-stagger-1 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                    I'm currently available for freelance projects and full-time opportunities. 
                    Let's discuss how I can help bring your vision to life.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animate-stagger-2">
                    <a href="#" className="group flex-1 text-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                      Download Resume
                    </a>
                    <a href="#" className="flex-1 text-center px-6 py-3 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-purple-500 dark:hover:border-purple-400 hover:text-purple-600 dark:hover:text-purple-400 font-semibold rounded-xl transition-all duration-300 hover:scale-105">
                      View Portfolio
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={`border-t animate-fade-in-up ${theme === 'dark' ? 'border-slate-700 bg-slate-900' : 'border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50'}`}>
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="animate-fade-in-left">
              <div className="flex items-center gap-3 mb-4 hover-lift">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center hover-scale animate-bounce-in">
                  <div className="text-white font-bold text-sm">AA</div>
                </div>
                <div className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Asad Abbas</div>
              </div>
              <p className={`animate-fade-in-up animate-stagger-1 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                Full-stack developer with 1+ year of experience, passionate about building modern web applications and learning new technologies.
              </p>
            </div>
            
            <div className="animate-fade-in-up animate-stagger-1">
              <h4 className={`font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Quick Links</h4>
              <div className="space-y-2">
                <button onClick={() => document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" })} className={`block transition-colors hover-scale ${theme === 'dark' ? 'text-slate-400 hover:text-blue-400' : 'text-slate-600 hover:text-blue-600'}`}>Home</button>
                <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} className={`block transition-colors hover-scale ${theme === 'dark' ? 'text-slate-400 hover:text-blue-400' : 'text-slate-600 hover:text-blue-600'}`}>Projects</button>
                <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className={`block transition-colors hover-scale ${theme === 'dark' ? 'text-slate-400 hover:text-blue-400' : 'text-slate-600 hover:text-blue-600'}`}>Contact</button>
              </div>
            </div>
            
            <div className="animate-fade-in-right animate-stagger-2">
              <h4 className={`font-semibold mb-4 ${theme === 'dark' ? 'text-white' : 'text-slate-800'}`}>Connect</h4>
              <div className="space-y-2">
                <a href="mailto:you@domain.com" className={`block transition-colors hover-scale ${theme === 'dark' ? 'text-slate-400 hover:text-blue-400' : 'text-slate-600 hover:text-blue-600'}`}>you@domain.com</a>
                <a href="https://github.com/yourusername" className={`block transition-colors hover-scale ${theme === 'dark' ? 'text-slate-400 hover:text-blue-400' : 'text-slate-600 hover:text-blue-600'}`}>GitHub</a>
                <a href="#" className={`block transition-colors hover-scale ${theme === 'dark' ? 'text-slate-400 hover:text-blue-400' : 'text-slate-600 hover:text-blue-600'}`}>LinkedIn</a>
              </div>
            </div>
          </div>
          
          <div className={`border-t mt-8 pt-8 text-center animate-fade-in-up animate-stagger-3 ${theme === 'dark' ? 'border-slate-700' : 'border-slate-200'}`}>
            <p className={`animate-shimmer ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
              © {new Date().getFullYear()} Asad Abbas. Built with React, Tailwind CSS, and lots of ☕
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
