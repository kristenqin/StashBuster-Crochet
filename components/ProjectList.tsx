import React from 'react';
import { Clock, ArrowLeft, Search, Image as ImageIcon } from 'lucide-react';
import { ProjectSuggestion, YarnItem, Language } from '../types';
import { translations } from '../translations';

interface ProjectListProps {
  suggestions: ProjectSuggestion[];
  inventory: YarnItem[];
  onSelectProject: (project: ProjectSuggestion) => void;
  onBack: () => void;
  language: Language;
}

export const ProjectList: React.FC<ProjectListProps> = ({ suggestions, inventory, onSelectProject, onBack, language }) => {
  const t = translations[language];

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Easy': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getTranslatedDifficulty = (diff: 'Easy' | 'Intermediate' | 'Advanced') => {
    return t.difficulty[diff] || diff;
  };

  const getYarnDetails = (yarnIds: string[]) => {
    return inventory.filter(y => yarnIds.includes(y.id));
  };

  return (
    <div className="max-w-6xl mx-auto p-4 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition font-medium"
        >
          <ArrowLeft className="w-5 h-5" /> {t.backToStash}
        </button>
        <h2 className="text-2xl font-bold text-slate-800">{t.recommended}</h2>
        <div className="w-24"></div> 
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {suggestions.map((project) => (
          <div 
            key={project.id} 
            className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden hover:shadow-xl hover:border-amber-200 transition-all cursor-pointer group flex flex-col"
            onClick={() => onSelectProject(project)}
          >
            <div className="p-6 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${getDifficultyColor(project.difficulty)}`}>
                  {getTranslatedDifficulty(project.difficulty)}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-500 font-medium bg-slate-50 px-2 py-1 rounded-md">
                  <Clock className="w-3 h-3" /> {project.estimatedTime}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-amber-600 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                {project.description}
              </p>

              <div className="mt-auto">
                <div className="bg-slate-50 rounded-lg p-3 mb-4">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-2">{t.whyItWorks}</p>
                  <p className="text-xs text-slate-700 italic">"{project.reason}"</p>
                </div>
                
                {/* Search Keywords Preview */}
                <div className="mb-4 px-3 py-2 bg-amber-50 rounded border border-amber-100 text-xs text-amber-800 font-mono truncate">
                    <Search className="w-3 h-3 inline mr-1" />
                    {project.searchKeywords}
                </div>

                <div className="flex -space-x-2 overflow-hidden mb-4">
                  {getYarnDetails(project.yarnsUsed).map((yarn) => (
                     <div 
                        key={yarn.id} 
                        className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-slate-300 flex items-center justify-center text-[10px] text-slate-600 font-bold bg-gradient-to-br from-slate-100 to-slate-200"
                        title={`${yarn.color} ${yarn.material}`}
                      >
                        {yarn.color.charAt(0)}
                      </div>
                  ))}
                  <span className="text-xs text-slate-400 pl-4 self-center">
                    {t.usesYarn(project.yarnsUsed.length)}
                  </span>
                </div>

                <button className="w-full py-3 bg-slate-800 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 group-hover:bg-amber-600 transition">
                  <ImageIcon className="w-4 h-4" /> {t.getPattern}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};