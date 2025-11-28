import React, { useEffect, useState } from 'react';
import { ArrowLeft, Image as ImageIcon, Globe, Search } from 'lucide-react';
import { ProjectSuggestion, YarnItem, Language } from '../types';
import { generateProjectImage } from '../services/geminiService';
import { translations } from '../translations';

interface PatternDisplayProps {
  project: ProjectSuggestion;
  inventory: YarnItem[];
  onBack: () => void;
  language: Language;
}

export const PatternDisplay: React.FC<PatternDisplayProps> = ({ project, inventory, onBack, language }) => {
  const t = translations[language];
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchImage = async () => {
      try {
        const url = await generateProjectImage(project, inventory);
        if (isMounted) {
          setImageUrl(url);
          setLoading(false);
        }
      } catch (e) {
        if (isMounted) {
            setLoading(false);
        }
      }
    };

    fetchImage();

    return () => { isMounted = false; };
  }, [project, inventory]);

  const handleGoogleSearch = () => {
    const query = encodeURIComponent(project.searchKeywords);
    window.open(`https://www.google.com/search?q=${query}&tbm=isch`, '_blank'); // tbm=isch for Image Search
  };

  const handleXiaohongshuSearch = () => {
    const query = encodeURIComponent(project.searchKeywords);
    window.open(`https://www.xiaohongshu.com/search_result?keyword=${query}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 animate-in fade-in zoom-in-95 duration-500">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-slate-500 hover:text-slate-800 transition font-medium"
      >
        <ArrowLeft className="w-5 h-5" /> {t.backToSuggestions}
      </button>

      {/* Header Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
        <h1 className="text-3xl font-extrabold text-slate-800 mb-2">{project.title}</h1>
        <p className="text-slate-600 mb-4">{project.description}</p>
        
        <div className="bg-amber-50 border border-amber-100 rounded-lg p-4 flex flex-col gap-4">
            <div>
                <p className="text-xs font-bold text-amber-800 uppercase mb-1">{t.searchQuery}</p>
                <code className="text-sm text-amber-900 font-mono break-all select-all block">{project.searchKeywords}</code>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-amber-100/50">
                <button 
                    onClick={handleXiaohongshuSearch}
                    className="flex-shrink-0 bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 transition shadow-sm"
                >
                    <Search className="w-4 h-4" />
                    {t.openInXiaohongshu}
                </button>
                <button 
                    onClick={handleGoogleSearch}
                    className="flex-shrink-0 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 transition shadow-sm"
                >
                    <Globe className="w-4 h-4" />
                    {t.openInGoogle}
                </button>
            </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-amber-600" />
            <h3 className="text-lg font-bold text-slate-800">{t.visualPreview}</h3>
        </div>

        <div className="min-h-[400px] flex items-center justify-center bg-slate-50 p-8">
            {loading ? (
                <div className="flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-slate-600 font-medium animate-pulse">{t.generatingImage}</p>
                </div>
            ) : imageUrl ? (
                <div className="flex flex-col items-center">
                    <img 
                        src={imageUrl} 
                        alt={project.title} 
                        className="rounded-xl shadow-lg max-h-[500px] object-cover border border-slate-200"
                    />
                    <p className="mt-4 text-sm text-slate-400 italic">
                        * {language === 'zh' ? 'AI生成的示意图，仅供参考，并非真实图解照片。' : 'AI generated visualization for inspiration. Not a photo of an existing pattern.'}
                    </p>
                </div>
            ) : (
                <div className="text-slate-400 flex flex-col items-center">
                    <p>{language === 'zh' ? '无法生成预览图。' : 'Could not generate preview image.'}</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};