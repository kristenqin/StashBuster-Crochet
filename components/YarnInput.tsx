import React, { useState, useRef } from 'react';
import { Plus, Trash2, Package, Camera, Loader2 } from 'lucide-react';
import { YarnItem, Language } from '../types';
import { translations } from '../translations';
import { analyzeYarnFromImage } from '../services/geminiService';

interface YarnInputProps {
  inventory: YarnItem[];
  setInventory: React.Dispatch<React.SetStateAction<YarnItem[]>>;
  onNext: () => void;
  isLoading: boolean;
  language: Language;
}

export const YarnInput: React.FC<YarnInputProps> = ({ inventory, setInventory, onNext, isLoading, language }) => {
  const t = translations[language];
  
  const [color, setColor] = useState('');
  const [material, setMaterial] = useState('');
  const [weight, setWeight] = useState(t.weights[4]); // Default to Medium
  const [quantity, setQuantity] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!color || !material || !quantity) return;

    const newItem: YarnItem = {
      id: Date.now().toString(),
      color,
      material,
      weight,
      quantity
    };

    setInventory([...inventory, newItem]);
    setColor('');
    setMaterial('');
    setQuantity('');
    // Keep weight as it might be same for batch
  };

  const removeYarn = (id: string) => {
    setInventory(inventory.filter(i => i.id !== id));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);

    try {
      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        try {
          const result = await analyzeYarnFromImage(base64String, language, t.weights);
          
          setColor(result.color);
          setMaterial(result.material);
          // Ensure the weight returned is valid, otherwise fallback
          if (t.weights.includes(result.weight)) {
            setWeight(result.weight);
          }
          setQuantity(result.quantity);
        } catch (error) {
          console.error("Analysis failed", error);
          alert(language === 'zh' ? '无法分析图片，请重试或手动输入。' : 'Could not analyze image. Please try again or enter manually.');
        } finally {
          setIsAnalyzing(false);
          // Reset file input so same file can be selected again if needed
          if (fileInputRef.current) fileInputRef.current.value = '';
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
        setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">{t.yarnInputTitle}</h2>
        <p className="text-slate-600">{t.yarnInputSubtitle}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 relative overflow-hidden">
          {/* Analysis Loading Overlay */}
          {isAnalyzing && (
            <div className="absolute inset-0 bg-white/80 z-20 flex flex-col items-center justify-center backdrop-blur-sm">
                <Loader2 className="w-8 h-8 text-amber-500 animate-spin mb-2" />
                <span className="text-slate-700 font-medium">{t.analyzing}</span>
            </div>
          )}

          <div className="flex items-center justify-between mb-4">
             <h3 className="text-lg font-semibold flex items-center gap-2 text-slate-700">
                <Plus className="w-5 h-5" /> {t.addYarn}
             </h3>
             
             {/* Hidden file input */}
             <input 
                type="file" 
                ref={fileInputRef} 
                accept="image/*" 
                className="hidden" 
                onChange={handleImageUpload}
             />
             
             <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-lg text-xs font-bold transition-colors"
                title={t.uploadTooltip}
             >
                <Camera className="w-4 h-4" />
                {t.analyzePhoto}
             </button>
          </div>

          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t.colorLabel}</label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder={t.colorPlaceholder}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t.materialLabel}</label>
              <input
                type="text"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                placeholder={t.materialPlaceholder}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t.weightLabel}</label>
              <select
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition bg-white"
              >
                {t.weights.map((w) => (
                    <option key={w} value={w}>{w}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">{t.quantityLabel}</label>
              <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder={t.quantityPlaceholder}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={!color || !material || !quantity}
              className="w-full bg-slate-800 text-white py-2 rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium"
            >
              {t.addToStash}
            </button>
          </form>
        </div>

        {/* List Display */}
        <div className="flex flex-col h-full">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex-grow">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-700">
              <Package className="w-5 h-5" /> {t.yourInventory}
            </h3>
            
            {inventory.length === 0 ? (
              <div className="h-48 flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
                <p>{t.emptyInventory}</p>
              </div>
            ) : (
              <ul className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                {inventory.map((item) => (
                  <li key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100 group">
                    <div>
                      <div className="font-semibold text-slate-800">{item.color} {item.material}</div>
                      <div className="text-sm text-slate-500">{item.weight} • {item.quantity}</div>
                    </div>
                    <button
                      onClick={() => removeYarn(item.id)}
                      className="text-slate-400 hover:text-red-500 p-2 transition"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6">
            <button
              onClick={onNext}
              disabled={inventory.length === 0 || isLoading}
              className="w-full bg-amber-600 text-white py-3 rounded-xl hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-xl transition-all font-bold text-lg flex justify-center items-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {t.thinking}
                </>
              ) : (
                t.findPatterns
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};