import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { CareerPrediction, SkillGap, RoadmapStage, ProjectRecommendation } from '../types';
import { motion } from 'motion/react';
import { 
  Boxes, 
  Eye, 
  RotateCcw, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  MapPin, 
  FolderGit2, 
  Layers, 
  Info,
  Sliders,
  Compass,
  Monitor,
  Activity
} from 'lucide-react';

interface ThreeDIntelligenceViewProps {
  careerPredictions: CareerPrediction[];
  userSkills: string[];
  skillGaps: SkillGap[];
  roadmapStages: RoadmapStage[];
  projects: ProjectRecommendation[];
}

interface NodeData {
  id: string;
  name: string;
  type: 'user' | 'skill' | 'career' | 'gap' | 'roadmap' | 'project';
  color: string;
  size: number;
  position: THREE.Vector3;
  details?: any;
}

export const ThreeDIntelligenceView: React.FC<ThreeDIntelligenceViewProps> = ({
  careerPredictions,
  userSkills,
  skillGaps,
  roadmapStages,
  projects,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);
  const [use2DFallback, setUse2DFallback] = useState<boolean>(false);
  const [selectedCareerTitle, setSelectedCareerTitle] = useState<string>(
    careerPredictions[0]?.title || 'Data Scientist'
  );

  const activeCareer = careerPredictions.find((c) => c.title === selectedCareerTitle) || careerPredictions[0];

  useEffect(() => {
    if (use2DFallback || !mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 520;

    // 1. Three.js Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0f1d); // deep space dark slate
    scene.fog = new THREE.FogExp2(0x0a0f1d, 0.012);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 14, 48);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 2. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x6366f1, 2.5, 120);
    pointLight.position.set(15, 25, 25);
    scene.add(pointLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 1.8, 100);
    blueLight.position.set(-20, -10, 15);
    scene.add(blueLight);

    // 3. Background Starfield particles
    const starCount = 300;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 160;
      starPos[i + 1] = (Math.random() - 0.5) * 160;
      starPos[i + 2] = (Math.random() - 0.5) * 160;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.8,
      transparent: true,
      opacity: 0.6,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 4. Build Node Graph Data
    const nodes: NodeData[] = [];
    const meshes: THREE.Mesh[] = [];

    // Central Candidate Node
    const userNode: NodeData = {
      id: 'user-core',
      name: 'Candidate Core',
      type: 'user',
      color: '#4f46e5',
      size: 2.6,
      position: new THREE.Vector3(0, 0, 0),
    };
    nodes.push(userNode);

    // Orbiting Skill Nodes
    const skillsToShow = userSkills.slice(0, 10);
    skillsToShow.forEach((skillName, idx) => {
      const angle = (idx / (skillsToShow.length || 1)) * Math.PI * 2;
      const radius = 13;
      nodes.push({
        id: `skill-${idx}`,
        name: skillName,
        type: 'skill',
        color: '#10b981', // emerald
        size: 1.3,
        position: new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.7,
          (Math.sin(angle * 2)) * 4
        ),
      });
    });

    // Career Nodes
    careerPredictions.slice(0, 4).forEach((pred, idx) => {
      const angle = (idx / 4) * Math.PI * 2 + 0.4;
      const radius = 24;
      nodes.push({
        id: `career-${idx}`,
        name: `${pred.title} (${pred.matchPercentage}%)`,
        type: 'career',
        color: '#8b5cf6', // purple
        size: 2.1,
        position: new THREE.Vector3(
          Math.cos(angle) * radius,
          (idx - 1.5) * 7,
          Math.sin(angle) * radius * 0.7
        ),
        details: pred,
      });
    });

    // Skill Gap Nodes
    skillGaps.slice(0, 3).forEach((gap, idx) => {
      nodes.push({
        id: `gap-${idx}`,
        name: `Gap: ${gap.requiredSkill}`,
        type: 'gap',
        color: '#f59e0b', // amber
        size: 1.2,
        position: new THREE.Vector3(-18 + idx * 7, -13, (Math.sin(idx)) * 6),
        details: gap,
      });
    });

    // Roadmap Milestone Nodes
    roadmapStages.slice(0, 4).forEach((stage, idx) => {
      nodes.push({
        id: `roadmap-${idx}`,
        name: stage.title,
        type: 'roadmap',
        color: '#06b6d4', // cyan
        size: 1.1,
        position: new THREE.Vector3(18 - idx * 6, -14, (Math.cos(idx)) * 5),
        details: stage,
      });
    });

    // 5. Create 3D Meshes & Orbital Rings
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    // Inner skill orbital circle
    const innerRingGeo = new THREE.RingGeometry(12.8, 13.1, 64);
    const innerRingMat = new THREE.MeshBasicMaterial({ color: 0x4f46e5, side: THREE.DoubleSide, transparent: true, opacity: 0.18 });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = Math.PI / 2.5;
    orbitGroup.add(innerRing);

    // Outer career orbital circle
    const outerRingGeo = new THREE.RingGeometry(23.8, 24.1, 64);
    const outerRingMat = new THREE.MeshBasicMaterial({ color: 0x8b5cf6, side: THREE.DoubleSide, transparent: true, opacity: 0.15 });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI / 2.5;
    orbitGroup.add(outerRing);

    nodes.forEach((node) => {
      const geo = new THREE.SphereGeometry(node.size, 24, 24);
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(node.color),
        roughness: 0.25,
        metalness: 0.3,
        emissive: new THREE.Color(node.color),
        emissiveIntensity: node.type === 'user' ? 0.4 : 0.2,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(node.position);
      mesh.userData = node;
      orbitGroup.add(mesh);
      meshes.push(mesh);
    });

    // 6. Raycasting Interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerDown = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(meshes);

      if (intersects.length > 0) {
        const clickedMesh = intersects[0].object as THREE.Mesh;
        const clickedNode = clickedMesh.userData as NodeData;
        setSelectedNode(clickedNode);
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);

    // 7. Mouse drag to rotate
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      orbitGroup.rotation.y += deltaX * 0.006;
      orbitGroup.rotation.x += deltaY * 0.004;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    renderer.domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // 8. Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      // Slow gentle auto-rotation when not dragging
      if (!isDragging) {
        orbitGroup.rotation.y += 0.0018;
      }
      starField.rotation.y += 0.0004;

      renderer.render(scene, camera);
    };
    animate();

    // 9. Resize handler
    const handleResize = () => {
      if (!mountRef.current) return;
      const newWidth = mountRef.current.clientWidth;
      const newHeight = mountRef.current.clientHeight || 520;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    // Default select first career node
    setSelectedNode(nodes.find((n) => n.type === 'career') || nodes[0]);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);

      starGeo.dispose();
      starMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      meshes.forEach((m) => {
        m.geometry.dispose();
        if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
        else m.material.dispose();
      });
      renderer.dispose();
      if (container) container.innerHTML = '';
    };
  }, [use2DFallback, careerPredictions, userSkills, skillGaps, roadmapStages]);

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16">
      
      {/* Header & 2D/3D Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">3D Career Intelligence Universe</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Interactive multi-body visual graph modeling candidate competencies, career gravity wells, and prioritized gap trajectories.
          </p>
        </div>

        {/* Toggle between 3D Universe and 2D Vector Radar */}
        <div className="flex items-center gap-2 p-1.5 bg-white rounded-2xl border border-slate-200 shadow-2xs self-start">
          <button
            onClick={() => setUse2DFallback(false)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              !use2DFallback
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Boxes className="w-3.5 h-3.5" />
            <span>3D Universe</span>
          </button>

          <button
            onClick={() => setUse2DFallback(true)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              use2DFallback
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>2D High-Performance</span>
          </button>
        </div>
      </div>

      {/* Main View Area: 3D Canvas OR 2D Fallback + Node HUD Inspector */}
      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left 8 Cols: Canvas Area */}
        <div className="lg:col-span-8 space-y-4">
          
          <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-800 bg-[#0a0f1d]">
            
            {/* 3D Viewport */}
            {!use2DFallback ? (
              <div 
                ref={mountRef} 
                className="w-full h-[520px] cursor-grab active:cursor-grabbing"
              />
            ) : (
              /* 2D Vector Radar & Orbital Map Fallback */
              <div className="w-full h-[520px] p-6 flex flex-col justify-between text-white space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
                    <Activity className="w-4 h-4" />
                    <span>2D High-Performance Vector Topology</span>
                  </div>
                  <span className="text-[10px] font-mono bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded border border-indigo-800">
                    Low-Power Optimized
                  </span>
                </div>

                {/* Central 2D Map */}
                <div className="flex-1 grid sm:grid-cols-2 gap-4 items-center">
                  
                  {/* Left: Target Careers */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">
                      Target Career Gravity Wells
                    </span>
                    <div className="space-y-2">
                      {careerPredictions.map((pred, i) => (
                        <div
                          key={pred.id}
                          onClick={() => setSelectedNode({
                            id: pred.id,
                            name: pred.title,
                            type: 'career',
                            color: '#8b5cf6',
                            size: 2,
                            position: new THREE.Vector3(0, 0, 0),
                            details: pred,
                          })}
                          className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-purple-500 transition-all cursor-pointer flex items-center justify-between text-xs"
                        >
                          <span className="font-bold text-white">{pred.title}</span>
                          <span className="text-purple-400 font-mono font-bold">{pred.matchPercentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Orbiting Skills */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                      Orbiting Profile Skills ({userSkills.length})
                    </span>
                    <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                      {userSkills.map((skill, i) => (
                        <span
                          key={i}
                          onClick={() => setSelectedNode({
                            id: `skill-${i}`,
                            name: skill,
                            type: 'skill',
                            color: '#10b981',
                            size: 1.2,
                            position: new THREE.Vector3(0, 0, 0),
                          })}
                          className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500 text-emerald-300 text-xs font-semibold cursor-pointer transition-all"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                <div className="text-[11px] text-slate-400 border-t border-slate-800 pt-2 flex items-center justify-between">
                  <span>Click any node to inspect feature importances in HUD</span>
                  <span className="text-indigo-400 font-bold">100% Accessible 2D</span>
                </div>
              </div>
            )}

            {/* Overlay Navigation Hint */}
            <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 text-slate-300 text-[11px] font-medium flex items-center gap-2 pointer-events-none">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Drag to rotate universe • Click nodes to inspect in HUD</span>
            </div>

            {/* Legend Overlay */}
            <div className="absolute bottom-4 left-4 z-10 hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 text-[10px] font-bold text-slate-300">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500" /> Candidate</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Skills</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500" /> Careers</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500" /> Gaps</span>
            </div>

          </div>
        </div>

        {/* Right 4 Cols: Real-Time Node Inspector HUD */}
        <div className="lg:col-span-4 space-y-5">
          
          <div className="p-6 rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/80 shadow-xs space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-indigo-600" />
                <h3 className="font-extrabold text-sm text-slate-900">Node Inspector HUD</h3>
              </div>
              <span className="text-[10px] font-mono uppercase font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                {selectedNode?.type || 'Live HUD'}
              </span>
            </div>

            {selectedNode ? (
              <div className="space-y-4">
                
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Selected Node</span>
                  <div className="text-xl font-black text-slate-900 mt-0.5">{selectedNode.name}</div>
                  <div className="text-xs text-indigo-600 font-bold capitalize mt-0.5">
                    Category: {selectedNode.type} Node
                  </div>
                </div>

                {/* If Career Node */}
                {selectedNode.details?.matchPercentage !== undefined && (
                  <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 space-y-2 text-xs">
                    <div className="flex items-center justify-between font-bold text-indigo-950">
                      <span>Model Match Score:</span>
                      <span className="font-mono text-base font-black text-indigo-700">{selectedNode.details.matchPercentage}%</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-[11px]">
                      {selectedNode.details.description}
                    </p>
                    <div className="text-[11px] font-bold text-slate-700 pt-1">
                      Avg Salary: {selectedNode.details.avgSalary}
                    </div>
                  </div>
                )}

                {/* If Skill Gap Node */}
                {selectedNode.details?.priority !== undefined && (
                  <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-100 space-y-2 text-xs">
                    <span className="font-bold text-amber-900 block">Priority: {selectedNode.details.priority}</span>
                    <p className="text-slate-600 leading-relaxed text-[11px]">
                      {selectedNode.details.gapDescription}
                    </p>
                    <div className="text-[11px] font-bold text-indigo-700 pt-1">
                      Action: {selectedNode.details.recommendedAction}
                    </div>
                  </div>
                )}

                {/* If Roadmap Stage Node */}
                {selectedNode.details?.stepNumber !== undefined && (
                  <div className="p-4 rounded-2xl bg-cyan-50/70 border border-cyan-100 space-y-2 text-xs">
                    <span className="font-bold text-cyan-900 block">Stage {selectedNode.details.stepNumber}: {selectedNode.details.title}</span>
                    <p className="text-slate-600 leading-relaxed text-[11px]">
                      {selectedNode.details.description}
                    </p>
                    <div className="text-[11px] font-bold text-slate-700">
                      Est. Time: {selectedNode.details.estimatedTime}
                    </div>
                  </div>
                )}

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-[11px] text-slate-500">
                  Click on surrounding nodes in the 3D canvas or 2D vector topology to inspect other telemetry.
                </div>

              </div>
            ) : (
              <div className="p-8 text-center text-slate-400 text-xs">
                Select any orbital node in the 3D canvas to inspect its telemetry.
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};
