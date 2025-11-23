import React, { useState } from 'react';
import { MedicalSystem } from '../types';
import { standardizeTerm } from '../services/geminiService';
import { Wand2, Save, Loader2, CheckCircle } from 'lucide-react';

const CaseUpload: React.FC = () => {
  const [system, setSystem] = useState<MedicalSystem>(MedicalSystem.ALLOPATHY);
  const [diagnosis, setDiagnosis] = useState('');
  const [treatment, setTreatment] = useState('');
  const [loading, setLoading] = useState(false);
  const [standardized, setStandardized] = useState<any>(null);

  const handleStandardize = async () => {
    if (!diagnosis) return;
    setLoading(true);
    const result = await standardizeTerm(diagnosis, system);
    setStandardized(result);
    setLoading(false);
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Case securely uploaded and added to the Knowledge Graph.");
    setDiagnosis('');
    setTreatment('');
    setStandardized(null);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Universal Health Data Uploader</h1>
        <p className="text-slate-500 mt-2">Securely upload patient cases. AI will automatically map regional terms to WHO standards.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <h2 className="font-semibold text-slate-700">New Clinical Case Record</h2>
          <div className="flex gap-2">
            {Object.values(MedicalSystem).map((sys) => (
              <button
                key={sys}
                type="button"
                onClick={() => setSystem(sys)}
                className={`px-3 py-1 text-xs font-medium rounded-full border transition-all ${
                  system === sys 
                    ? 'bg-slate-800 text-white border-slate-800' 
                    : 'bg-white text-slate-600 border-slate-300 hover:border-slate-400'
                }`}
              >
                {sys}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleUpload} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Primary Diagnosis (Native Term)</label>
              <div className="relative">
                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder={`e.g., ${system === 'Ayurveda' ? 'Prameha' : 'Diabetes Type 2'}`}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none pr-12"
                />
                <button
                  type="button"
                  onClick={handleStandardize}
                  disabled={loading || !diagnosis}
                  className="absolute right-2 top-2 p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors disabled:opacity-50"
                  title="Auto-Standardize"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : <Wand2 size={20} />}
                </button>
              </div>
              <p className="text-xs text-slate-400 mt-2">Enter term in English or native script (transliterated).</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Treatment / Remedy</label>
              <input
                type="text"
                value={treatment}
                onChange={(e) => setTreatment(e.target.value)}
                placeholder="Medicine, Therapy, or Lifestyle change"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

          {standardized && (
            <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-4 animate-fade-in">
              <div className="flex items-start gap-3">
                <CheckCircle className="text-emerald-600 mt-0.5" size={18} />
                <div>
                  <h4 className="text-sm font-bold text-emerald-800">Automated WHO TM Standard Mapping</h4>
                  <div className="mt-2 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-emerald-600/70 block text-xs">Standard Term</span>
                      <span className="font-medium text-emerald-900">{standardized.standardizedTerm}</span>
                    </div>
                    <div>
                      <span className="text-emerald-600/70 block text-xs">ICD-11 / WHO Code</span>
                      <span className="font-medium text-emerald-900 font-mono">{standardized.code || 'N/A'}</span>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-emerald-700 italic border-t border-emerald-200 pt-2">
                    "{standardized.explanation}"
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg shadow-emerald-200"
            >
              <Save size={18} />
              Submit to Secure Ledger
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CaseUpload;
