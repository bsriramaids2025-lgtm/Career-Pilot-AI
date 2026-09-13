import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { Skill, SkillGapItem } from '../types';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Layers,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

interface SkillTreeVisualizationProps {
  skills: Skill[];
  skillGaps: SkillGapItem[];
  targetRole: string;
  onUpdateSkillLevel: (skillId: string, level: number) => void;
}

interface TreeNode {
  name: string;
  category?: string;
  currentLevel?: number;
  requiredLevel?: number;
  gapScore?: number;
  skillId?: string;
  children?: TreeNode[];
  _children?: TreeNode[]; // For collapse toggle
  status?: 'met' | 'minor' | 'critical' | 'root' | 'category';
}

export const SkillTreeVisualization: React.FC<SkillTreeVisualizationProps> = ({
  skills,
  skillGaps,
  targetRole,
  onUpdateSkillLevel,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const zoomBehaviorRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  // Group skills by category for the tree hierarchy
  const buildTreeData = (): TreeNode => {
    const categories: Record<string, { label: string; skills: Skill[] }> = {
      frontend: { label: 'Frontend Architecture', skills: [] },
      backend: { label: 'Backend & APIs', skills: [] },
      database: { label: 'Database & Caching', skills: [] },
      ml_ai: { label: 'Machine Learning & AI', skills: [] },
      cloud_devops: { label: 'Cloud & DevOps', skills: [] },
      soft_skills: { label: 'Leadership & Soft Skills', skills: [] },
    };

    skills.forEach((skill) => {
      if (categories[skill.category]) {
        categories[skill.category].skills.push(skill);
      }
    });

    const categoryNodes: TreeNode[] = Object.entries(categories)
      .filter(([_, cat]) => cat.skills.length > 0)
      .map(([catKey, cat]) => {
        const childrenSkillNodes: TreeNode[] = cat.skills.map((s) => {
          const gap = skillGaps.find(
            (g) => g.skillName.toLowerCase() === s.name.toLowerCase()
          );
          const levelDiff = s.requiredForTargetRole - s.level;
          let status: 'met' | 'minor' | 'critical' = 'met';

          if (levelDiff >= 3) {
            status = 'critical';
          } else if (levelDiff > 0) {
            status = 'minor';
          }

          return {
            name: s.name,
            category: cat.label,
            currentLevel: s.level,
            requiredLevel: s.requiredForTargetRole,
            gapScore: gap ? gap.gapScore : Math.max(0, levelDiff * 12.5),
            skillId: s.id,
            status,
          };
        });

        return {
          name: cat.label,
          category: catKey,
          status: 'category',
          children: childrenSkillNodes,
        };
      });

    return {
      name: targetRole || 'Full Stack AI Engineer',
      status: 'root',
      children: categoryNodes,
    };
  };

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth || 800;
    const height = 520;

    // Clear previous SVG contents
    d3.select(svgRef.current).selectAll('*').remove();

    const svg = d3
      .select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [0, 0, width, height]);

    const g = svg.append('g').attr('class', 'main-group');

    // Zoom setup
    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.4, 2.5])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
        setZoomLevel(Math.round(event.transform.k * 100) / 100);
      });

    svg.call(zoom as any);
    zoomBehaviorRef.current = zoom;

    // Initial center transform
    const initialTransform = d3.zoomIdentity.translate(80, height / 2 - 20).scale(0.85);
    svg.call(zoom.transform as any, initialTransform);

    // Tree Layout setup
    const data = buildTreeData();
    const root = d3.hierarchy<TreeNode>(data);

    const treeLayout = d3.tree<TreeNode>().size([height - 80, width - 260]);
    treeLayout(root);

    // Links
    const linkGenerator = d3
      .linkHorizontal<any, d3.HierarchyPointNode<TreeNode>>()
      .x((d) => d.y)
      .y((d) => d.x);

    g.append('g')
      .selectAll('path')
      .data(root.links())
      .enter()
      .append('path')
      .attr('d', linkGenerator as any)
      .attr('fill', 'none')
      .attr('stroke', (d) => {
        const targetStatus = d.target.data.status;
        if (targetStatus === 'critical') return '#ef4444';
        if (targetStatus === 'minor') return '#f59e0b';
        if (targetStatus === 'met') return '#10b981';
        return '#cbd5e1';
      })
      .attr('stroke-width', (d) => (d.target.data.status === 'root' ? 3 : 2))
      .attr('stroke-dasharray', (d) => (d.target.data.status === 'critical' ? '4,4' : 'none'))
      .attr('opacity', 0.85);

    // Nodes
    const node = g
      .append('g')
      .selectAll('g')
      .data(root.descendants())
      .enter()
      .append('g')
      .attr('transform', (d) => `translate(${d.y},${d.x})`)
      .style('cursor', 'pointer')
      .on('click', (_, d) => {
        setSelectedNode(d.data);
      });

    // Node Circles / Rectangles
    node
      .append('rect')
      .attr('x', (d) => (d.depth === 0 ? -12 : -8))
      .attr('y', (d) => (d.depth === 0 ? -18 : -12))
      .attr('width', (d) => (d.depth === 0 ? 160 : d.depth === 1 ? 140 : 130))
      .attr('height', (d) => (d.depth === 0 ? 36 : d.depth === 1 ? 26 : 24))
      .attr('rx', 8)
      .attr('ry', 8)
      .attr('fill', (d) => {
        if (d.data.status === 'root') return '#1e293b'; // dark slate
        if (d.data.status === 'category') return '#f8fafc';
        if (d.data.status === 'met') return '#ecfdf5'; // emerald soft
        if (d.data.status === 'minor') return '#fffbeb'; // amber soft
        return '#fef2f2'; // red soft
      })
      .attr('stroke', (d) => {
        if (d.data.status === 'root') return '#3b82f6';
        if (d.data.status === 'category') return '#cbd5e1';
        if (d.data.status === 'met') return '#10b981';
        if (d.data.status === 'minor') return '#f59e0b';
        return '#ef4444';
      })
      .attr('stroke-width', 1.5)
      .attr('class', 'transition-all duration-200 hover:scale-105');

    // Node Status Dot / Icon Indicator
    node
      .append('circle')
      .attr('cx', -2)
      .attr('cy', 0)
      .attr('r', 4)
      .attr('fill', (d) => {
        if (d.data.status === 'root') return '#60a5fa';
        if (d.data.status === 'category') return '#64748b';
        if (d.data.status === 'met') return '#059669';
        if (d.data.status === 'minor') return '#d97706';
        return '#dc2626';
      });

    // Text Labels inside nodes
    node
      .append('text')
      .attr('x', 8)
      .attr('y', 4)
      .attr('fill', (d) => (d.data.status === 'root' ? '#ffffff' : '#0f172a'))
      .attr('font-size', (d) => (d.depth === 0 ? '11px' : '10px'))
      .attr('font-weight', (d) => (d.depth <= 1 ? '700' : '600'))
      .text((d) => {
        const text = d.data.name;
        return text.length > 20 ? text.substring(0, 18) + '...' : text;
      });

    // Skill level badges for leaf nodes
    node
      .filter((d) => d.depth === 2 && d.data.currentLevel !== undefined)
      .append('text')
      .attr('x', 122)
      .attr('y', 4)
      .attr('fill', (d) => (d.data.status === 'met' ? '#047857' : '#b45309'))
      .attr('font-size', '9px')
      .attr('font-weight', 'bold')
      .text((d) => `L${d.data.currentLevel}/${d.data.requiredLevel}`);
  }, [skills, skillGaps, targetRole]);

  const handleZoom = (direction: 'in' | 'out' | 'reset') => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    const svg = d3.select(svgRef.current);

    if (direction === 'in') {
      svg.transition().duration(300).call(zoomBehaviorRef.current.scaleBy as any, 1.25);
    } else if (direction === 'out') {
      svg.transition().duration(300).call(zoomBehaviorRef.current.scaleBy as any, 0.8);
    } else {
      const height = 520;
      const initialTransform = d3.zoomIdentity.translate(80, height / 2 - 20).scale(0.85);
      svg.transition().duration(400).call(zoomBehaviorRef.current.transform as any, initialTransform);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
      {/* Visual Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-600" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Interactive D3 Skill Relationship Tree
            </h3>
            <p className="text-xs text-slate-500">
              Visual hierarchy mapping target role competencies to category clusters and skill nodes.
            </p>
          </div>
        </div>

        {/* Legend & Zoom Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-[11px] font-semibold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              Target Met
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
              Minor Gap
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
              Critical Gap
            </span>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-slate-700">
            <button
              onClick={() => handleZoom('in')}
              className="p-1.5 hover:bg-slate-200 rounded transition-colors cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleZoom('out')}
              className="p-1.5 hover:bg-slate-200 rounded transition-colors cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleZoom('reset')}
              className="p-1.5 hover:bg-slate-200 rounded transition-colors cursor-pointer"
              title="Reset View"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <span className="text-[10px] font-mono px-2 text-slate-500">{zoomLevel}x</span>
          </div>
        </div>
      </div>

      {/* SVG Canvas Container */}
      <div
        ref={containerRef}
        className="w-full h-[520px] bg-slate-900/5 rounded-xl border border-slate-200 relative overflow-hidden flex items-center justify-center"
      >
        <svg ref={svgRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Selected Skill Inspector Popover */}
        {selectedNode && (
          <div className="absolute top-4 right-4 max-w-xs w-full bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-200 shadow-xl space-y-3 animate-fade-in text-xs z-10">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">
                  {selectedNode.category || 'Node Inspector'}
                </span>
                <h4 className="font-bold text-slate-900 text-sm">{selectedNode.name}</h4>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-slate-400 hover:text-slate-700 font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {selectedNode.currentLevel !== undefined ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <span>Current Level: <strong className="text-slate-900">{selectedNode.currentLevel}/10</strong></span>
                  <span>Target: <strong className="text-blue-600">{selectedNode.requiredLevel}/10</strong></span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold">
                    <span>Alignment Score</span>
                    <span
                      className={
                        selectedNode.status === 'met'
                          ? 'text-emerald-600'
                          : selectedNode.status === 'minor'
                          ? 'text-amber-600'
                          : 'text-red-600'
                      }
                    >
                      {selectedNode.status === 'met' ? 'Target Met (100%)' : `${100 - (selectedNode.gapScore || 0)}% Match`}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-2 rounded-full ${
                        selectedNode.status === 'met'
                          ? 'bg-emerald-500'
                          : selectedNode.status === 'minor'
                          ? 'bg-amber-500'
                          : 'bg-red-500'
                      }`}
                      style={{
                        width: `${Math.min(
                          100,
                          ((selectedNode.currentLevel || 0) / (selectedNode.requiredLevel || 1)) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                {selectedNode.skillId && (
                  <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                    <button
                      onClick={() => {
                        if (selectedNode.skillId && selectedNode.currentLevel !== undefined) {
                          onUpdateSkillLevel(
                            selectedNode.skillId,
                            Math.min(10, selectedNode.currentLevel + 1)
                          );
                          setSelectedNode({
                            ...selectedNode,
                            currentLevel: Math.min(10, selectedNode.currentLevel + 1),
                            status:
                              selectedNode.currentLevel + 1 >= (selectedNode.requiredLevel || 1)
                                ? 'met'
                                : 'minor',
                          });
                        }
                      }}
                      className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Level Up (+1 Skill)</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-slate-500 text-[11px]">
                Category branch node. Click individual skill leaves to inspect or level up technical proficiencies.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
