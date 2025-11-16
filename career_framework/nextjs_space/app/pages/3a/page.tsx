
import { Database, BarChart3, Cpu, Sparkles, GraduationCap, Settings, ArrowRightLeft } from 'lucide-react';

export default function Slide3A() {
  const roles = [
    {
      icon: Database,
      name: "Data Engineer",
      color: "blue-500",
      focus: "Data infrastructure, pipelines, and warehousing",
      responsibilities: [
        "Build and maintain ETL/ELT pipelines",
        "Design data architectures and warehouses",
        "Ensure data quality and availability",
        "Optimize data storage and retrieval",
        "Enable data access for analysts and scientists"
      ],
      outputs: "Data pipelines, data lakes, warehouses, real-time streaming systems",
      background: "CS degree, strong software engineering, databases, distributed systems",
      ratio: "80% implementation / 20% design",
      progression: "Data Engineer I → Senior → Staff → Principal Data Architect"
    },
    {
      icon: BarChart3,
      name: "Data Scientist",
      color: "emerald-500",
      focus: "Analytics, insights, and statistical modeling",
      responsibilities: [
        "Analyze data to derive business insights",
        "Build predictive and statistical models",
        "Design and analyze experiments (A/B tests)",
        "Create visualizations and reports",
        "Communicate findings to stakeholders"
      ],
      outputs: "Business insights, reports, dashboards, predictive models, recommendations",
      background: "Stats/Math/Economics degree or MS in Data Science, strong analytics skills",
      ratio: "50% coding / 50% analysis & communication",
      progression: "Data Scientist I → Senior → Staff → Principal Data Scientist"
    },
    {
      icon: Cpu,
      name: "ML Engineer",
      color: "purple-500",
      focus: "Traditional ML model deployment and production systems",
      responsibilities: [
        "Deploy ML models to production",
        "Build model training pipelines",
        "Implement feature engineering systems",
        "Monitor model performance and drift",
        "Optimize model inference and latency"
      ],
      outputs: "Production ML models, training pipelines, feature stores, monitoring systems",
      background: "CS/ML degree, strong software engineering + ML fundamentals",
      ratio: "70% engineering / 30% ML experimentation",
      progression: "ML Engineer I → Senior → Staff → Principal ML Engineer"
    },
    {
      icon: Sparkles,
      name: "Gen AI Engineer",
      color: "amber-500",
      focus: "LLM applications, RAG systems, and prompt engineering",
      responsibilities: [
        "Build LLM-powered applications",
        "Design and implement RAG systems",
        "Optimize prompts and LLM workflows",
        "Fine-tune models for specific tasks",
        "Create AI agents and multi-step systems"
      ],
      outputs: "Chatbots, AI agents, RAG applications, LLM-powered tools, prompt libraries",
      background: "CS/AI degree, NLP experience, understanding of transformers and LLMs",
      ratio: "60% implementation / 40% experimentation",
      progression: "Gen AI Engineer I → Senior → Staff → Principal Gen AI Architect"
    },
    {
      icon: GraduationCap,
      name: "AI Researcher",
      color: "rose-500",
      focus: "Novel algorithms, academic research, and publications",
      responsibilities: [
        "Conduct original ML/AI research",
        "Develop novel algorithms and techniques",
        "Publish in top-tier conferences/journals",
        "Prototype new approaches and methods",
        "Collaborate with academia and research labs"
      ],
      outputs: "Research papers, novel algorithms, prototypes, patents, conference presentations",
      background: "PhD in CS/ML/AI, strong mathematical foundations, publication record",
      ratio: "20% implementation / 80% research & writing",
      progression: "Research Scientist → Senior → Staff → Principal → Distinguished Researcher"
    },
    {
      icon: Settings,
      name: "MLOps Engineer",
      color: "cyan-500",
      focus: "ML production infrastructure, CI/CD, and operations",
      responsibilities: [
        "Build ML deployment infrastructure",
        "Create CI/CD pipelines for ML models",
        "Implement model monitoring and observability",
        "Manage ML platform and tooling",
        "Enable model versioning and reproducibility"
      ],
      outputs: "ML platforms, CI/CD systems, monitoring dashboards, deployment tools",
      background: "CS degree with DevOps background, understanding of ML lifecycle",
      ratio: "75% infrastructure / 25% ML integration",
      progression: "MLOps Engineer I → Senior → Staff → Principal ML Platform Engineer"
    }
  ];

  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex-none text-center py-8 border-b border-blue-500/30">
          <h1 className="text-5xl font-bold text-white">Six AI/ML Role Categories - Detailed Distinctions</h1>
          <p className="text-2xl opacity-80 mt-2">Understanding focus areas, typical outputs, and ideal backgrounds for each role</p>
        </div>

        {/* Main Content Grid */}
        <div className="flex-1 grid grid-cols-3 grid-rows-2 gap-6 p-8 overflow-hidden">
          {roles.map((role, index) => {
            const Icon = role.icon;
            return (
              <div key={index} className={`bg-slate-800/80 rounded-xl p-4 border-l-4 border-${role.color} flex flex-col`}>
                <div className="flex items-center gap-3 mb-3">
                  <Icon size={32} className={`text-${role.color}`} />
                  <h2 className="text-2xl font-bold">{role.name}</h2>
                </div>

                <div className="space-y-2 flex-1 overflow-auto text-sm">
                  <div>
                    <p className="text-xs opacity-70 uppercase font-semibold">Focus</p>
                    <p className="text-sm">{role.focus}</p>
                  </div>

                  <div>
                    <p className="text-xs opacity-70 uppercase font-semibold">Key Responsibilities</p>
                    <ul className="space-y-1">
                      {role.responsibilities.slice(0, 3).map((resp, i) => (
                        <li key={i} className="text-xs flex items-start gap-1">
                          <span className={`text-${role.color} mt-0.5`}>•</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs opacity-70 uppercase font-semibold">Typical Outputs</p>
                    <p className="text-xs">{role.outputs}</p>
                  </div>

                  <div>
                    <p className="text-xs opacity-70 uppercase font-semibold">Ideal Background</p>
                    <p className="text-xs">{role.background}</p>
                  </div>

                  <div>
                    <p className="text-xs opacity-70 uppercase font-semibold">Work Mix</p>
                    <p className="text-xs font-mono">{role.ratio}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <div className="flex-none mx-8 mb-4">
          <div className="bg-purple-900/40 border border-purple-500/50 rounded-lg p-4 flex items-center gap-4">
            <ArrowRightLeft size={32} className="text-purple-400 flex-shrink-0" />
            <p className="text-lg">
              <strong>Role Transitions:</strong> Professionals commonly move between adjacent roles (e.g., Data Scientist ↔ ML Engineer ↔ Gen AI Engineer, or ML Engineer ↔ MLOps Engineer). Your career path should align with your interests in analysis vs. engineering vs. research.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex-none text-right px-16 py-2">
          <p className="text-base opacity-50">3A</p>
        </div>
      </div>
    </div>
  );
}
