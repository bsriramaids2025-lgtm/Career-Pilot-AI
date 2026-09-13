/**
 * CareerPilot AI - Project Repository (Phase 11)
 * 
 * Manages operations on projects and project_skills tables.
 */

import { dbEngine } from '../database/dbEngine';

export interface ProjectDTO {
  id: string;
  name: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  progress: number;
  teamMembers: { name: string; role: string; avatar: string }[];
  budget: string;
  timelineDeadline: string;
  createdAt: string;
}

export class ProjectRepository {
  public getProjects(): ProjectDTO[] {
    const store = dbEngine.getStore();
    return (store.projects || []).map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category || 'AI & Full Stack',
      priority: (p.priority || 'medium') as any,
      description: p.description,
      techStack: Array.isArray(p.techStack) ? p.techStack : [],
      githubUrl: p.githubUrl,
      liveUrl: p.liveUrl,
      progress: p.progress || 0,
      teamMembers: [
        { name: 'Alex Johnson', role: 'Lead Architect & ML', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80' },
      ],
      budget: p.budget || '$5,000',
      timelineDeadline: p.timelineDeadline || 'Q4 2026',
      createdAt: p.createdAt ? p.createdAt.split('T')[0] : new Date().toISOString().split('T')[0],
    }));
  }

  public addProject(proj: Omit<ProjectDTO, 'id' | 'createdAt'>): ProjectDTO {
    const store = dbEngine.getStore();
    const newProj = {
      id: `proj_${Date.now()}`,
      userId: 'usr_101',
      name: proj.name,
      category: proj.category || 'AI & Full Stack',
      priority: proj.priority || 'medium',
      description: proj.description,
      techStack: proj.techStack || [],
      githubUrl: proj.githubUrl,
      liveUrl: proj.liveUrl,
      progress: proj.progress || 0,
      budget: proj.budget || '$2,500',
      timelineDeadline: proj.timelineDeadline || 'Q4 2026',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.projects.unshift(newProj);
    dbEngine.saveStore();

    return {
      id: newProj.id,
      name: newProj.name,
      category: newProj.category,
      priority: newProj.priority as any,
      description: newProj.description,
      techStack: newProj.techStack,
      githubUrl: newProj.githubUrl,
      liveUrl: newProj.liveUrl,
      progress: newProj.progress,
      teamMembers: proj.teamMembers || [
        { name: 'Alex Johnson', role: 'Lead Architect', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80' },
      ],
      budget: newProj.budget,
      timelineDeadline: newProj.timelineDeadline,
      createdAt: newProj.createdAt.split('T')[0],
    };
  }
}

export const projectRepository = new ProjectRepository();
