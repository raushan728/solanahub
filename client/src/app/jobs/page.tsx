"use client";

import { useState, useEffect } from "react";
import { CreateProjectModal } from "../../components/CreateProjectModal";
import { getProjects } from "../../services/api";
import { IProject } from "../../types";
import { ProjectCard } from "../../components/ProjectCard";

export default function JobBoard() {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ... (fetchProjects logic remains)

  const handleProjectCreated = () => {
    // Refresh projects or mock addition
    window.location.reload(); 
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 flex justify-between items-center flex-col md:flex-row gap-4">
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold mb-2">Find Your Next Project</h1>
            <p className="text-xl text-gray-400">
              Browse open projects and start building with SolanaHub
            </p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold transition-colors shadow-lg"
          >
            + Post a Job
          </button>
        </header>

        <CreateProjectModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            onSuccess={handleProjectCreated}
        />

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : error ? (
          <div className="text-center text-red-500 p-8 bg-gray-800 rounded-lg">
            {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.length > 0 ? (
              projects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-400">
                No projects found. Be the first to create one!
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
