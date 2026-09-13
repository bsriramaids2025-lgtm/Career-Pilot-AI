import React, { useState } from 'react';
import { Priority, ProjectItem } from '../types';
import { Check, Plus, Trash2, Sparkles, FolderPlus, ShieldCheck, ArrowRight } from 'lucide-react';

interface CreateProjectWizardProps {
  onAddProject: (newProj: ProjectItem) => void;
  onCancel: () => void;
}

export const CreateProjectWizard: React.FC<CreateProjectWizardProps> = ({
  onAddProject,
  onCancel,
}) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Project Details
  const [projectName, setProjectName] = useState('');
  const [category, setCategory] = useState('Marketing');
  const [priority, setPriority] = useState<Priority>('medium');
  const [description, setDescription] = useState('');
  const [techStackInput, setTechStackInput] = useState('React, TypeScript, Tailwind CSS');
  const [createSlackChannel, setCreateSlackChannel] = useState(true);

  // Step 2: Team Members
  const [teamMembers, setTeamMembers] = useState<{ name: string; role: string; avatar: string }[]>([
    { name: 'Alex Johnson', role: 'Project Lead', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80' },
    { name: 'Sarah Chen', role: 'Frontend Engineer', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80' },
  ]);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('');

  // Step 3: Budget & Timeline
  const [budget, setBudget] = useState('$5,000');
  const [timelineDeadline, setTimelineDeadline] = useState('Q4 2026');

  const addTeamMember = () => {
    if (!newMemberName.trim()) return;
    setTeamMembers([
      ...teamMembers,
      {
        name: newMemberName.trim(),
        role: newMemberRole.trim() || 'Contributor',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop&q=80',
      },
    ]);
    setNewMemberName('');
    setNewMemberRole('');
  };

  const removeTeamMember = (idx: number) => {
    setTeamMembers(teamMembers.filter((_, i) => i !== idx));
  };

  const handleSubmit = () => {
    if (!projectName.trim()) return;

    const newProject: ProjectItem = {
      id: `proj_${Date.now()}`,
      name: projectName.trim(),
      category,
      priority,
      description: description.trim() || 'No description provided.',
      techStack: techStackInput.split(',').map((s) => s.trim()).filter(Boolean),
      progress: 10,
      teamMembers,
      budget,
      timelineDeadline,
      createdAt: new Date().toISOString().split('T')[0],
    };

    onAddProject(newProject);
  };

  return (
    <div className="bg-slate-50 flex flex-col font-sans text-slate-900 overflow-hidden min-h-[680px] rounded-xl border border-slate-200 shadow-md">
      {/* Top Navigation Bar */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white shadow-xs">
            <FolderPlus className="w-4 h-4" />
          </div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-800">Create New Project</h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
              AJ
            </div>
            <span className="text-sm font-medium text-slate-600">Alex Johnson</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-1 overflow-hidden">
        {/* Sidebar Stepper */}
        <aside className="w-72 bg-white border-r border-slate-200 p-8 flex flex-col justify-between flex-shrink-0">
          <div className="flex flex-col gap-6">
            {/* Step 1 */}
            <div
              onClick={() => setCurrentStep(1)}
              className="flex items-start gap-4 cursor-pointer group"
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  currentStep === 1
                    ? 'bg-blue-600 text-white ring-4 ring-blue-50'
                    : currentStep > 1
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                {currentStep > 1 ? <Check className="w-3.5 h-3.5" /> : '1'}
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-sm font-semibold ${
                    currentStep === 1 ? 'text-slate-900' : 'text-slate-600'
                  }`}
                >
                  Project Details
                </span>
                <span className="text-xs text-slate-500">Name, goals, and description</span>
              </div>
            </div>

            {/* Step 2 */}
            <div
              onClick={() => setCurrentStep(2)}
              className="flex items-start gap-4 cursor-pointer group"
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  currentStep === 2
                    ? 'bg-blue-600 text-white ring-4 ring-blue-50'
                    : currentStep > 2
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                {currentStep > 2 ? <Check className="w-3.5 h-3.5" /> : '2'}
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-sm font-semibold ${
                    currentStep === 2 ? 'text-slate-900' : 'text-slate-500'
                  }`}
                >
                  Team Members
                </span>
                <span className="text-xs text-slate-400">Assign roles and permissions</span>
              </div>
            </div>

            {/* Step 3 */}
            <div
              onClick={() => setCurrentStep(3)}
              className="flex items-start gap-4 cursor-pointer group"
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  currentStep === 3
                    ? 'bg-blue-600 text-white ring-4 ring-blue-50'
                    : currentStep > 3
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                {currentStep > 3 ? <Check className="w-3.5 h-3.5" /> : '3'}
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-sm font-semibold ${
                    currentStep === 3 ? 'text-slate-900' : 'text-slate-500'
                  }`}
                >
                  Budget & Timeline
                </span>
                <span className="text-xs text-slate-400">Resources and deadlines</span>
              </div>
            </div>

            {/* Step 4 */}
            <div
              onClick={() => setCurrentStep(4)}
              className="flex items-start gap-4 cursor-pointer group"
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  currentStep === 4
                    ? 'bg-blue-600 text-white ring-4 ring-blue-50'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                4
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-sm font-semibold ${
                    currentStep === 4 ? 'text-slate-900' : 'text-slate-500'
                  }`}
                >
                  Review
                </span>
                <span className="text-xs text-slate-400">Confirm information</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 mt-8">
            <p className="text-xs text-blue-700 leading-relaxed">
              <strong>Pro Tip:</strong> You can invite external stakeholders later in the settings menu after the project is created.
            </p>
          </div>
        </aside>

        {/* Form Section */}
        <section className="flex-1 p-12 bg-white overflow-y-auto">
          <div className="max-w-2xl mx-auto space-y-8">
            {/* STEP 1 */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Project Fundamentals</h2>
                  <p className="text-slate-500 text-xs">Start by providing a clear name and objective for your team to rally behind.</p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-700">Project Name</label>
                    <input
                      type="text"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-xs text-slate-800 transition-all"
                      placeholder="e.g. CareerPilot AI Autonomous Core Engine"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-700">Category</label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-md border border-slate-300 bg-white text-xs text-slate-800 outline-none"
                      >
                        <option>Marketing</option>
                        <option>Development</option>
                        <option>Research</option>
                        <option>AI & Machine Learning</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-700">Priority</label>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setPriority('low')}
                          className={`flex-1 py-2 px-3 text-xs font-bold border rounded cursor-pointer ${
                            priority === 'low'
                              ? 'border-blue-600 text-blue-600 bg-blue-50'
                              : 'border-slate-200 text-slate-600 bg-slate-50'
                          }`}
                        >
                          Low
                        </button>
                        <button
                          type="button"
                          onClick={() => setPriority('medium')}
                          className={`flex-1 py-2 px-3 text-xs font-bold border rounded cursor-pointer ${
                            priority === 'medium'
                              ? 'border-blue-600 text-blue-600 bg-blue-50'
                              : 'border-slate-200 text-slate-600 bg-slate-50'
                          }`}
                        >
                          Medium
                        </button>
                        <button
                          type="button"
                          onClick={() => setPriority('high')}
                          className={`flex-1 py-2 px-3 text-xs font-bold border rounded cursor-pointer ${
                            priority === 'high'
                              ? 'border-blue-600 text-blue-600 bg-blue-50'
                              : 'border-slate-200 text-slate-600 bg-slate-50'
                          }`}
                        >
                          High
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-700">Description</label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full h-28 px-4 py-3 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none text-xs text-slate-800 resize-none"
                      placeholder="Describe the project objectives and expected outcomes..."
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-700">Tech Stack (comma separated)</label>
                    <input
                      type="text"
                      value={techStackInput}
                      onChange={(e) => setTechStackInput(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-md border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none text-xs text-slate-800"
                    />
                  </div>

                  <div className="flex items-center gap-2 p-3 bg-slate-50 rounded border border-slate-200">
                    <input
                      type="checkbox"
                      id="slackCheck"
                      checked={createSlackChannel}
                      onChange={(e) => setCreateSlackChannel(e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded border-slate-300 cursor-pointer"
                    />
                    <label htmlFor="slackCheck" className="text-xs text-slate-600 cursor-pointer">
                      Create dedicated Slack channel for this project
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Team Members & Roles</h2>
                  <p className="text-slate-500 text-xs">Assign team contributors and specify responsibilities for this initiative.</p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-3">
                    <span className="text-xs font-bold text-slate-700 uppercase">Add Contributor</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Member Name (e.g. Sarah Chen)"
                        value={newMemberName}
                        onChange={(e) => setNewMemberName(e.target.value)}
                        className="px-3 py-2 bg-white rounded border border-slate-300 text-xs outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Role (e.g. Full Stack Developer)"
                        value={newMemberRole}
                        onChange={(e) => setNewMemberRole(e.target.value)}
                        className="px-3 py-2 bg-white rounded border border-slate-300 text-xs outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={addTeamMember}
                      className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded hover:bg-blue-700 transition-colors cursor-pointer"
                    >
                      + Add Member
                    </button>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-700">Assigned Team ({teamMembers.length})</span>
                    <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
                      {teamMembers.map((m, idx) => (
                        <div key={idx} className="p-3 flex items-center justify-between bg-white">
                          <div className="flex items-center gap-3">
                            <img src={m.avatar} alt={m.name} className="w-8 h-8 rounded-full object-cover" />
                            <div>
                              <p className="text-xs font-bold text-slate-900">{m.name}</p>
                              <p className="text-[11px] text-slate-500">{m.role}</p>
                            </div>
                          </div>
                          {idx > 0 && (
                            <button
                              type="button"
                              onClick={() => removeTeamMember(idx)}
                              className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Budget & Timeline</h2>
                  <p className="text-slate-500 text-xs">Set resource allocation limits and expected target delivery dates.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-700">Estimated Budget</label>
                    <input
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-md border border-slate-300 text-xs outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-700">Target Delivery Deadline</label>
                    <input
                      type="text"
                      value={timelineDeadline}
                      onChange={(e) => setTimelineDeadline(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-md border border-slate-300 text-xs outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4 */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Review & Confirm</h2>
                  <p className="text-slate-500 text-xs">Verify your project configuration before provisioning into CareerPilot AI portfolio.</p>
                </div>

                <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-4 text-xs">
                  <div className="flex justify-between pb-3 border-b border-slate-200">
                    <span className="font-semibold text-slate-500">Project Name</span>
                    <span className="font-bold text-slate-900">{projectName || 'Untitled Project'}</span>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-slate-200">
                    <span className="font-semibold text-slate-500">Category & Priority</span>
                    <span className="font-bold text-blue-600">{category} • {priority.toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-slate-200">
                    <span className="font-semibold text-slate-500">Team Size</span>
                    <span className="font-bold text-slate-900">{teamMembers.length} Members</span>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-slate-200">
                    <span className="font-semibold text-slate-500">Budget & Deadline</span>
                    <span className="font-bold text-emerald-600">{budget} • {timelineDeadline}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer Actions */}
      <footer className="h-20 bg-white border-t border-slate-200 px-8 flex items-center justify-between flex-shrink-0">
        <button
          onClick={onCancel}
          className="px-6 py-2 text-xs font-bold text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
        >
          Cancel and Exit
        </button>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1) as any)}
            disabled={currentStep === 1}
            className={`px-6 py-2 text-xs font-bold rounded transition-colors ${
              currentStep === 1
                ? 'text-slate-300 cursor-not-allowed'
                : 'text-slate-600 hover:text-slate-900 cursor-pointer'
            }`}
          >
            Back
          </button>

          {currentStep < 4 ? (
            <button
              onClick={() => setCurrentStep((prev) => Math.min(4, prev + 1) as any)}
              className="px-8 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-md shadow-xs hover:bg-blue-700 transition-all cursor-pointer"
            >
              Continue to {currentStep === 1 ? 'Team Members' : currentStep === 2 ? 'Budget & Timeline' : 'Review'}
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-8 py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-md shadow-xs hover:bg-emerald-700 transition-all flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Create Project</span>
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};
