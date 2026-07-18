import React from 'react';

export default function ProjectCard({ project }) {
    return (
        <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-700 hover:border-accent transition-all duration-300 hover:-translate-y-2 flex flex-col">
            <div className="p-6 flex-grow">
                <h3 className="text-2xl font-bold text-accent mb-3">
                    {project.title}
                </h3>

                <p className="text-gray-300 text-sm mb-4 line-clamp-4 leading-relaxed">
                    {project.description}
                </p>

                <div className="mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Built With:</span>
                    <p className="text-sm font-mono bg-slate-900 text-gray-300 px-3 py-2 rounded-md border border-slate-700">
                        {project.technologies}
                    </p>
                </div>
            </div>

            <div className="p-6 pt-0 mt-auto">
                {project.project_link && (
                    <a
                        href={project.project_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block w-full text-center bg-accent text-dark font-bold py-2 px-4 rounded-lg hover:bg-sky-400 transition-colors duration-200"
                    >
                        View Live Project
                    </a>
                )}
            </div>
        </div>
    );
}