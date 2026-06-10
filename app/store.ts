'use client';
import { useState, useEffect, useCallback } from 'react';
import { Project, TeamMember } from './types';

const PROJECTS_KEY = 'pm_projects';
const TEAM_KEY = 'pm_team';

export function useStore() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const p = localStorage.getItem(PROJECTS_KEY);
      const t = localStorage.getItem(TEAM_KEY);
      if (p) setProjects(JSON.parse(p));
      if (t) setTeam(JSON.parse(t));
    } catch {}
    setLoaded(true);
  }, []);

  const saveProjects = useCallback((data: Project[]) => {
    setProjects(data);
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(data));
  }, []);

  const saveTeam = useCallback((data: TeamMember[]) => {
    setTeam(data);
    localStorage.setItem(TEAM_KEY, JSON.stringify(data));
  }, []);

  const addProject = useCallback((p: Project) => saveProjects([...projects, p]), [projects, saveProjects]);
  const updateProject = useCallback((p: Project) => saveProjects(projects.map(x => x.id === p.id ? p : x)), [projects, saveProjects]);
  const deleteProject = useCallback((id: string) => saveProjects(projects.filter(x => x.id !== id)), [projects, saveProjects]);

  const addTeamMember = useCallback((m: TeamMember) => saveTeam([...team, m]), [team, saveTeam]);
  const updateTeamMember = useCallback((m: TeamMember) => saveTeam(team.map(x => x.id === m.id ? m : x)), [team, saveTeam]);
  const deleteTeamMember = useCallback((id: string) => saveTeam(team.filter(x => x.id !== id)), [team, saveTeam]);

  return { projects, team, loaded, addProject, updateProject, deleteProject, addTeamMember, updateTeamMember, deleteTeamMember };
}

export function calcTotal(project: Project): number {
  if (project.pricingType === 'fixed') return project.fixedPrice;
  return project.tasks.reduce((s, t) => s + t.price, 0);
}

export const STATUS_LABELS: Record<string, string> = {
  not_started: 'لم يبدأ',
  in_progress: 'قيد التنفيذ',
  completed: 'مكتمل',
  cancelled: 'ملغى',
};

export const STATUS_COLORS: Record<string, string> = {
  not_started: '#6B7280',
  in_progress: '#3B6FFF',
  completed: '#10B981',
  cancelled: '#EF4444',
};

export const STATUS_BG: Record<string, string> = {
  not_started: '#F3F4F6',
  in_progress: '#EEF2FF',
  completed: '#ECFDF5',
  cancelled: '#FEF2F2',
};

export function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
