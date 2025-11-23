
import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as d3 from 'd3';
import { MOCK_GRAPH_NODES, MOCK_GRAPH_LINKS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';
import { Network, BarChart3, Grid3X3, Activity, Pill, Stethoscope, Dna } from 'lucide-react';

type ViewMode = 'network' | 'histogram' | 'pictograph';

const KnowledgeGraph: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('network');

  // --- Data Preparation for Alternate Views ---
  const statsData = useMemo(() => {
    const counts = {
      Diseases: MOCK_GRAPH_NODES.filter(n => n.group === 1).length,
      Remedies: MOCK_GRAPH_NODES.filter(n => n.group === 2).length,
      Systems: MOCK_GRAPH_NODES.filter(n => n.group === 3).length,
    };
    return [
      { name: 'Diseases', count: counts.Diseases, color: '#ef4444', icon: Activity },
      { name: 'Remedies', count: counts.Remedies, color: '#10b981', icon: Pill },
      { name: 'Systems', count: counts.Systems, color: '#3b82f6', icon: Stethoscope },
    ];
  }, []);

  // --- D3 Network Logic ---
  useEffect(() => {
    if (viewMode !== 'network' || !svgRef.current) return;

    const width = 800;
    const height = 600;

    // Clear previous
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr("viewBox", [0, 0, width, height])
      .style("max-width", "100%")
      .style("height", "auto");

    // Simulation
    const simulation = d3.forceSimulation(MOCK_GRAPH_NODES.map(d => ({...d})) as d3.SimulationNodeDatum[])
      .force("link", d3.forceLink(MOCK_GRAPH_LINKS.map(d => ({...d}))).id((d: any) => d.id).distance(100))
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius((d: any) => (d.radius || 5) + 5));

    // Links
    const link = svg.append("g")
      .attr("stroke", "#999")
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(MOCK_GRAPH_LINKS.map(d => ({...d}))) // Clone to avoid mutation issues on re-render
      .join("line")
      .attr("stroke-width", (d) => Math.sqrt(d.value));

    // Nodes
    const node = svg.append("g")
      .attr("stroke", "#fff")
      .attr("stroke-width", 1.5)
      .selectAll("circle")
      .data(MOCK_GRAPH_NODES.map(d => ({...d})))
      .join("circle")
      .attr("r", (d) => d.radius || 5)
      .attr("fill", (d) => {
        if (d.group === 1) return "#ef4444"; // Disease (Red)
        if (d.group === 2) return "#10b981"; // Remedy (Emerald)
        return "#3b82f6"; // System (Blue)
      })
      .attr("cursor", "pointer")
      // @ts-ignore
      .call(drag(simulation));

    node.append("title")
      .text(d => d.id);

    // Labels
    const labels = svg.append("g")
      .attr("class", "labels")
      .selectAll("text")
      .data(MOCK_GRAPH_NODES.map(d => ({...d})))
      .enter()
      .append("text")
      .attr("dx", 12)
      .attr("dy", ".35em")
      .text(d => d.label)
      .style("font-size", "10px")
      .style("font-weight", "bold")
      .style("fill", "#334155")
      .style("pointer-events", "none")
      .style("text-shadow", "1px 1px 0px white");


    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node
        .attr("cx", (d: any) => d.x)
        .attr("cy", (d: any) => d.y);

      labels
        .attr("x", (d: any) => d.x)
        .attr("y", (d: any) => d.y);
    });

    function drag(simulation: any) {
      function dragstarted(event: any) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }

      function dragged(event: any) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }

      function dragended(event: any) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }

      return d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended);
    }

    return () => {
      simulation.stop();
    };
  }, [viewMode]);

  // --- Render Functions ---

  const renderHistogram = () => (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 animate-in fade-in zoom-in-95 duration-300">
      <h3 className="text-xl font-bold text-slate-700 mb-6">Entity Frequency Distribution</h3>
      <div className="w-full h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={statsData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tick={{fill: '#475569'}} axisLine={false} tickLine={false} />
            <YAxis tick={{fill: '#475569'}} axisLine={false} tickLine={false} />
            <RechartsTooltip 
              cursor={{fill: '#f1f5f9'}}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="count" radius={[8, 8, 0, 0]} barSize={60}>
              {statsData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-slate-500 text-sm mt-4">
        Comparative analysis of Diseases tracked vs. Remedies available vs. Medical Systems integrated.
      </p>
    </div>
  );

  const renderPictograph = () => (
    <div className="w-full h-full p-8 overflow-y-auto animate-in fade-in zoom-in-95 duration-300">
      <h3 className="text-xl font-bold text-slate-700 mb-8 text-center">Data Density Pictograph</h3>
      <div className="space-y-12">
        {statsData.map((group) => (
          <div key={group.name} className="bg-slate-50 rounded-xl p-6 border border-slate-100">
            <div className="flex items-center gap-3 mb-4 border-b border-slate-200 pb-2">
              <div className={`p-2 rounded-lg text-white`} style={{backgroundColor: group.color}}>
                <group.icon size={20} />
              </div>
              <h4 className="font-bold text-lg text-slate-800">{group.name}</h4>
              <span className="ml-auto font-mono text-sm bg-white border border-slate-200 px-2 py-1 rounded text-slate-500">
                Count: {group.count}
              </span>
            </div>
            <div className="flex flex-wrap gap-4">
              {Array.from({ length: group.count }).map((_, i) => (
                <div 
                  key={i} 
                  className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm border border-slate-200 bg-white transition-transform hover:scale-110 hover:shadow-md"
                  title={`Entity ${i+1} of ${group.name}`}
                >
                  <group.icon size={20} color={group.color} />
                </div>
              ))}
              {/* Add placeholders to show scale potential */}
              {Array.from({ length: Math.max(0, 10 - group.count) }).map((_, i) => (
                <div key={`ph-${i}`} className="w-10 h-10 rounded-full border-2 border-dashed border-slate-200 flex items-center justify-center opacity-30">
                  <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-8 h-full flex flex-col">
       <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Interactive Knowledge Graph</h1>
          <p className="text-slate-500 mt-2">Visualize relationships between diseases, traditional remedies, and outcomes.</p>
        </div>
        
        {/* View Switcher Toolbar */}
        <div className="bg-white p-1 rounded-lg border border-slate-200 shadow-sm flex items-center gap-1">
          <button 
            onClick={() => setViewMode('network')}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
              viewMode === 'network' 
                ? 'bg-[var(--accent-primary)] text-white shadow-sm' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Network size={16} />
            <span className="hidden sm:inline">Dynamic</span>
          </button>
          <button 
            onClick={() => setViewMode('histogram')}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
              viewMode === 'histogram' 
                ? 'bg-[var(--accent-primary)] text-white shadow-sm' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <BarChart3 size={16} />
            <span className="hidden sm:inline">Histogram</span>
          </button>
          <button 
            onClick={() => setViewMode('pictograph')}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
              viewMode === 'pictograph' 
                ? 'bg-[var(--accent-primary)] text-white shadow-sm' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Grid3X3 size={16} />
            <span className="hidden sm:inline">Pictograph</span>
          </button>
          <div className="w-px h-6 bg-slate-200 mx-1"></div>
          <button disabled className="px-3 py-2 text-slate-300 cursor-not-allowed" title="Coming Soon: 3D Voxel View">
             <Dna size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-xl shadow-inner border border-slate-200 overflow-hidden relative">
        
        {viewMode === 'network' && (
          <>
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 bg-white/90 p-3 rounded-lg border border-slate-100 shadow-sm text-xs backdrop-blur-sm">
               <span className="flex items-center gap-2 font-medium text-slate-700"><span className="w-3 h-3 rounded-full bg-red-500 shadow-sm"></span> Disease</span>
               <span className="flex items-center gap-2 font-medium text-slate-700"><span className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm"></span> Remedy/Treatment</span>
               <span className="flex items-center gap-2 font-medium text-slate-700"><span className="w-3 h-3 rounded-full bg-blue-500 shadow-sm"></span> Medical System</span>
            </div>
            <svg ref={svgRef} className="w-full h-full cursor-move bg-slate-50/30"></svg>
            <div className="absolute bottom-4 right-4 text-[10px] text-slate-400">
              Force-directed layout powered by D3.js
            </div>
          </>
        )}

        {viewMode === 'histogram' && renderHistogram()}
        
        {viewMode === 'pictograph' && renderPictograph()}

      </div>
    </div>
  );
};

export default KnowledgeGraph;
