import React, { useState, useRef } from 'react';
import { YarnInput } from './components/YarnInput';
import { ProjectList } from './components/ProjectList';
import { PatternDisplay } from './components/PatternDisplay';
import { YarnItem, ProjectSuggestion, AppState, Language } from './types';
import { generateProjectSuggestions } from './services/geminiService';
import { Sparkles, Languages } from 'lucide-react';
import { translations } from './translations';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INVENTORY);
  const [inventory, setInventory] = useState<YarnItem[]>([]);
  const [userPreferences, setUserPreferences] = useState<string>('');
  const [suggestions, setSuggestions] = useState<ProjectSuggestion[]>([]);
  const [selectedProject, setSelectedProject] = useState<ProjectSuggestion | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState<Language>('zh'); 
  
  // Track the current request ID to handle cancellation
  const requestIdRef = useRef<number>(0);

  const t = translations[language];

  const handleGenerateSuggestions = async () => {
    const currentRequestId = Date.now();
    requestIdRef.current = currentRequestId;
    setIsLoading(true);

    try {
      const results = await generateProjectSuggestions(inventory, userPreferences, language);
      
      // If the request ID has changed (cancelled), ignore the result
      if (requestIdRef.current !== currentRequestId) {
        return;
      }

      setSuggestions(results);
      setAppState(AppState.SUGGESTIONS);
    } catch (error) {
       // If cancelled, don't show error
       if (requestIdRef.current !== currentRequestId) {
         return;
       }
       alert(language === 'zh' ? "生成建议时出错了，请重试。" : "Something went wrong while thinking of ideas. Please try again.");
    } finally {
      // Only turn off loading if this is still the active request
      if (requestIdRef.current === currentRequestId) {
        setIsLoading(false);
      }
    }
  };

  const handleCancelGeneration = () => {
    // Invalidate the current request
    requestIdRef.current = 0;
    setIsLoading(false);
  };

  const handleSelectProject = (project: ProjectSuggestion) => {
    setSelectedProject(project);
    setAppState(AppState.PATTERN);
  };

  const reset = () => {
    setAppState(AppState.INVENTORY);
    setSuggestions([]);
    setSelectedProject(null);
    // We optionally keep inventory and preferences
  }

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'zh' : 'en');
  }

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={reset}>
            <div className="bg-amber-100 p-2 rounded-lg">
                <Sparkles className="w-6 h-6 text-amber-600" />
            </div>
            <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">
              {t.appTitle}
            </h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-sm text-slate-500 font-medium hidden sm:block">
              {appState === AppState.INVENTORY && t.step1}
              {appState === AppState.SUGGESTIONS && t.step2}
              {appState === AppState.PATTERN && t.step3}
            </div>

            <button 
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-semibold transition"
                title="Switch Language / 切换语言"
            >
                <Languages className="w-4 h-4" />
                <span>{language === 'en' ? 'CN' : 'EN'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mt-8">
        {appState === AppState.INVENTORY && (
          <YarnInput 
            inventory={inventory} 
            setInventory={setInventory} 
            userPreferences={userPreferences}
            setUserPreferences={setUserPreferences}
            onNext={handleGenerateSuggestions}
            onCancel={handleCancelGeneration}
            isLoading={isLoading}
            language={language}
          />
        )}

        {appState === AppState.SUGGESTIONS && (
          <ProjectList 
            suggestions={suggestions} 
            inventory={inventory}
            onSelectProject={handleSelectProject}
            onBack={() => setAppState(AppState.INVENTORY)}
            language={language}
          />
        )}

        {appState === AppState.PATTERN && selectedProject && (
          <PatternDisplay 
            project={selectedProject} 
            inventory={inventory}
            onBack={() => setAppState(AppState.SUGGESTIONS)}
            language={language}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 mt-20 text-center text-slate-400 text-sm">
        <p>{t.footerDisclaimer}</p>
        <p className="mt-2">{t.footerPoweredBy}</p>
      </footer>
    </div>
  );
};

export default App;