"use client";

import React, { useEffect, useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { Briefcase, Star, Clock, AlertCircle } from "lucide-react";
import { getMyProjects, getReputationStats, type IReputationStats } from "../../services/api";
import { IProject } from "../../types";
import { ProjectCard } from "../../components/ProjectCard";
import { StatsCard } from "../../components/StatsCard";

export default function Dashboard() {
  const { publicKey } = useWallet();
  const [projects, setProjects] = useState<IProject[]>([]);
  const [stats, setStats] = useState<IReputationStats | null>(null);
  const [loading, setLoading] = useState(false); // Init false to handle wallet wait

  useEffect(() => {
    if (!publicKey) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const userPubkey = publicKey.toBase58();
        const [projectsData, statsData] = await Promise.all([
          getMyProjects(userPubkey),
          getReputationStats(userPubkey),
        ]);

        setProjects(projectsData);
        setStats(statsData);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [publicKey]);

  if (!publicKey) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center p-8 bg-gray-800 rounded-lg">
          <AlertCircle size={48} className="mx-auto mb-4 text-yellow-500" />
          <h2 className="text-2xl font-bold mb-2">Wallet Not Connected</h2>
          <p className="text-gray-400">Please connect your wallet to view your dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome back, {publicKey.toBase58().slice(0, 4)}...{publicKey.toBase58().slice(-4)}</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatsCard 
            title="Total Projects" 
            value={projects.length} 
            icon={Briefcase} 
            color="blue" 
          />
          <StatsCard 
            title="Reputation Rating" 
            value={stats?.averageRating ? `${stats.averageRating}/5` : "N/A"} 
            icon={Star} 
            color="yellow" 
          />
          <StatsCard 
            title="Total Reviews" 
            value={stats?.totalReviews || 0} 
            icon={Star} 
            color="purple" 
          />
          <StatsCard 
            title="Active Milestones" 
            value="Coming Soon" 
            icon={Clock} 
            color="green" 
          />
        </div>

        {/* Active Projects */}
        <section>
          <h2 className="text-2xl font-bold mb-6">My Projects</h2>
          {loading ? (
             <div className="flex justify-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
             </div>
          ) : projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center p-12 bg-gray-800 rounded-lg border border-gray-700 border-dashed">
              <p className="text-gray-400">No active projects found.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
