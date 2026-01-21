
import React, { useState } from 'react';
import { CloudUpload, ChevronRight, CheckCircle2, AlertTriangle, XCircle, FileSpreadsheet, Loader2, Sparkles } from 'lucide-react';
import { ViewState } from '../types';

interface UploadPageProps {
  onCompleteNavigation: (view: ViewState) => void;
}

export const UploadPage: React.FC<UploadPageProps> = ({ onCompleteNavigation }) => {
  const [step, setStep] = useState(1);
  const [isUploading, setIsUploading] = useState(false);

  const nextStep = () => {
    if (step < 4) {
      if (step === 1) {
        setIsUploading(true);
        setTimeout(() => {
          setIsUploading(false);
          setStep(2);
        }, 1500);
      } else {
        setStep(step + 1);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in zoom-in duration-300">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-gray-900">Importa Dati Proprietari</h1>
        <p className="text-gray-500">Sincronizza i tuoi contatti in blocco caricando un file CSV o Excel 🚀</p>
      </div>

      <div className="flex items-center justify-between px-12 relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0" />
        <div className="absolute top-1/2 left-0 h-0.5 bg-blue-600 -translate-y-1/2 z-0 transition-all duration-500" style={{ width: `${(step - 1) * 33.33}%` }} />
        
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
              step >= s ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white border-2 border-gray-200 text-gray-400'
            }`}>
              {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest ${step >= s ? 'text-blue-600' : 'text-gray-400'}`}>
              {s === 1 && 'Upload'}
              {s === 2 && 'Mapping'}
              {s === 3 && 'Validazione'}
              {s === 4 && 'Completato'}
            </span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 p-8 min-h-[400px] flex flex-col">
        {step === 1 && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-6 text-center">
            {isUploading ? (
              <div className="space-y-4">
                <Loader2 className="w-16 h-16 text-blue-600 animate-spin mx-auto" />
                <p className="text-lg font-bold text-gray-700">Analisi del file in corso...</p>
              </div>
            ) : (
              <>
                <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center border-4 border-dashed border-blue-200 relative group cursor-pointer hover:bg-blue-100 transition-all">
                  <CloudUpload className="w-12 h-12 text-blue-600 group-hover:scale-110 transition-transform" />
                  <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={nextStep} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">Trascina il file qui</h4>
                  <p className="text-gray-500 mt-1">O clicca per selezionare dal tuo computer</p>
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold text-gray-500 border">.CSV</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold text-gray-500 border">.XLSX</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold text-gray-500 border">.XLS</span>
                </div>
              </>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xl font-bold text-gray-900">Mappa le colonne</h4>
              <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> AUTO-MAPPING 95%
              </div>
            </div>
            <div className="overflow-hidden border border-gray-100 rounded-2xl">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Colonna File</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Campo Database</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Preview</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { file: 'nome_proprietario', db: 'Nome', preview: 'Marco' },
                    { file: 'cognome', db: 'Cognome', preview: 'Rossi' },
                    { file: 'codice_fisc', db: 'Codice Fiscale', preview: 'RSSMRC...' },
                    { file: 'cellulare_1', db: 'Telefono', preview: '+39 340...' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-bold text-gray-700 italic">"{row.file}"</td>
                      <td className="px-6 py-4">
                        <select className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm w-full outline-none focus:ring-2 focus:ring-blue-500/20">
                          <option>{row.db}</option>
                          <option>Indirizzo</option>
                          <option>Email</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">{row.preview}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 space-y-8 flex flex-col justify-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-green-50 border border-green-100 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto" />
                <h5 className="text-2xl font-black text-green-600">842</h5>
                <p className="text-xs font-bold text-green-700 uppercase">Validi</p>
              </div>
              <div className="p-6 bg-yellow-50 border border-yellow-100 rounded-2xl text-center space-y-2">
                <AlertTriangle className="w-8 h-8 text-yellow-600 mx-auto" />
                <h5 className="text-2xl font-black text-yellow-600">12</h5>
                <p className="text-xs font-bold text-yellow-700 uppercase">Warning</p>
              </div>
              <div className="p-6 bg-red-50 border border-red-100 rounded-2xl text-center space-y-2">
                <XCircle className="w-8 h-8 text-red-600 mx-auto" />
                <h5 className="text-2xl font-black text-red-600">3</h5>
                <p className="text-xs font-bold text-red-700 uppercase">Errori</p>
              </div>
            </div>
            <div className="space-y-4">
               <div className="flex justify-between items-center px-2 text-xs font-bold text-gray-500 uppercase">
                 <span>Pronto per l'importazione finale</span>
                 <span>100%</span>
               </div>
               <div className="h-4 bg-gray-100 rounded-full overflow-hidden p-1">
                 <div className="h-full bg-blue-600 rounded-full animate-pulse" style={{ width: '100%' }} />
               </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-8 text-center py-10">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-5xl animate-bounce">
              🎉
            </div>
            <div className="space-y-2">
              <h4 className="text-3xl font-black text-gray-900">Importazione Completata!</h4>
              <p className="text-gray-500 max-w-sm mx-auto">842 nuovi proprietari sono stati aggiunti al tuo database e sono pronti per essere contattati.</p>
            </div>
            <button 
              onClick={() => onCompleteNavigation('OWNERS_LIST')}
              className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-lg shadow-xl shadow-blue-200 hover:scale-105 active:scale-95 transition-all"
            >
              Vedi Nuovi Lead
            </button>
          </div>
        )}

        {step < 4 && (
          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
            <button 
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
              className="text-gray-500 font-bold hover:text-gray-800 disabled:opacity-30"
            >
              Annulla
            </button>
            <button 
              onClick={nextStep}
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
            >
              Prosegui
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
