import React from 'react';
import {
    SiJavascript, SiTypescript, SiPython, SiPhp, SiRust, SiKotlin, SiSwift, SiRuby,
    SiReact, SiNextdotjs, SiVuedotjs, SiAngular, SiSvelte,
    SiTailwindcss, SiBootstrap, SiSass, SiVite, SiWebpack,
    SiDjango, SiFastapi, SiFlask, SiNodedotjs, SiExpress, SiGraphql,
    SiMysql, SiPostgresql, SiMongodb, SiSqlite, SiRedis, SiFirebase, SiSupabase,
    SiDocker, SiKubernetes, SiVercel, SiNetlify, SiNginx, SiLinux,
    SiGit, SiGithub, SiGitlab, SiPostman, SiFigma,
    SiTensorflow, SiPytorch,
    SiNumpy, SiPandas
} from 'react-icons/si';

import {
    FaJava, FaCode, FaAws, FaHtml5, FaCss3Alt, FaCloud, FaMicrosoft
} from 'react-icons/fa';

import { TbBrandCpp, TbApi, TbBrandFramerMotion } from 'react-icons/tb';
import { GrOracle } from 'react-icons/gr';

// 1. Direct object to map exact strings from your database (e.g., "FaCss3Alt" -> FaCss3Alt component)
const allIcons = {
    SiJavascript, SiTypescript, SiPython, SiPhp, SiRust, SiKotlin, SiSwift, SiRuby,
    SiReact, SiNextdotjs, SiVuedotjs, SiAngular, SiSvelte,
    SiTailwindcss, SiBootstrap, SiSass, SiVite, SiWebpack,
    SiDjango, SiFastapi, SiFlask, SiNodedotjs, SiExpress, SiGraphql,
    SiMysql, SiPostgresql, SiMongodb, SiSqlite, SiRedis, SiFirebase, SiSupabase,
    SiDocker, SiKubernetes, SiVercel, SiNetlify, SiNginx, SiLinux,
    SiGit, SiGithub, SiGitlab, SiPostman, SiFigma,
    SiTensorflow, SiPytorch,
    SiNumpy, SiPandas,
    FaJava, FaCode, FaAws, FaHtml5, FaCss3Alt, FaCloud, FaMicrosoft,
    TbBrandCpp, TbApi, TbBrandFramerMotion,
    GrOracle
};

// 2. Fallback map based on normalized skill names
const iconMap = {
    'javascript': SiJavascript, 'js': SiJavascript, 'typescript': SiTypescript, 'ts': SiTypescript,
    'python': SiPython, 'java': FaJava, 'php': SiPhp, 'rust': SiRust, 'kotlin': SiKotlin, 'swift': SiSwift,
    'c++': TbBrandCpp, 'cpp': TbBrandCpp, 'c': FaCode, 'ruby': SiRuby,
    'html': FaHtml5, 'css': FaCss3Alt, 'sass': SiSass, 'scss': SiSass,
    'react': SiReact, 'reactjs': SiReact, 'react.js': SiReact, 'next.js': SiNextdotjs, 'nextjs': SiNextdotjs,
    'vue': SiVuedotjs, 'vuejs': SiVuedotjs, 'angular': SiAngular, 'svelte': SiSvelte,
    'tailwind': SiTailwindcss, 'tailwindcss': SiTailwindcss, 'tailwind css': SiTailwindcss, 'bootstrap': SiBootstrap,
    'vite': SiVite, 'webpack': SiWebpack, 'framer motion': TbBrandFramerMotion,
    'django': SiDjango, 'fastapi': SiFastapi, 'flask': SiFlask,
    'node.js': SiNodedotjs, 'nodejs': SiNodedotjs, 'express': SiExpress, 'graphql': SiGraphql, 'rest api': TbApi,
    'mysql': SiMysql, 'postgresql': SiPostgresql, 'postgres': SiPostgresql,
    'mongodb': SiMongodb, 'sqlite': SiSqlite, 'redis': SiRedis, 'oracle': GrOracle,
    'firebase': SiFirebase, 'supabase': SiSupabase,
    'docker': SiDocker, 'kubernetes': SiKubernetes, 'aws': FaAws, 'amazon aws': FaAws,
    'azure': FaMicrosoft, 'microsoft azure': FaMicrosoft, 'google cloud': FaCloud, 'gcp': FaCloud,
    'vercel': SiVercel, 'netlify': SiNetlify, 'nginx': SiNginx, 'linux': SiLinux,
    'git': SiGit, 'github': SiGithub, 'gitlab': SiGitlab, 'postman': SiPostman, 'figma': SiFigma,
    'tensorflow': SiTensorflow, 'pytorch': SiPytorch, 'numpy': SiNumpy, 'pandas': SiPandas,
};

// 3. Added 'iconKey' to props so we can check the exact database icon name first
const SkillIcon = ({ name, iconKey, className = "w-full h-full" }) => {

    // Pehle database ke exact string (jaise "FaHtml5") se component find karne ki koshish karega
    let IconComponent = allIcons[iconKey];

    if (!IconComponent) {
        const normalizedKey = (name || '').toLowerCase().trim();
        IconComponent = iconMap[normalizedKey];
    }

    if (!IconComponent) {
        return <FaCode className={className} aria-hidden="true" />;
    }

    return <IconComponent className={className} aria-hidden="true" />;
};

export default SkillIcon;