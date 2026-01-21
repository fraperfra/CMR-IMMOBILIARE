
import React, { useState } from 'react';
import { 
  Search, Filter, Phone, MoreVertical, LayoutGrid, List, Flame, 
  CloudSun, Snowflake, Star, ChevronLeft, ChevronRight, 
  Building2, Calendar, Mail, User, Eye, Edit
} from 'lucide-react';
import { MOCK_OWNERS, COLORS } from '../constants';
import { LeadTemperature, ModalType, Owner } from '../types';

interface OwnersListProps {
  onSelectOwner: (id: string) => void;
  onOpenModal: (type: ModalType, owner?: Owner) => void;
}

export const OwnersList: React.FC<OwnersListProps> = ({ onSelectOwner, onOpenModal }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [filterTemp, setFilterTemp] = useState<LeadTemperature | 'ALL'>('ALL');

  const getTempBadge = (temp: LeadTemperature, compact: boolean = false) => {
    switch (temp) {
      case 'HOT': 
        return (
          <span className={`bg-red-500 text-white rounded-full font-black flex items-center gap-1 shadow-sm shadow-red-200 animate-pulse ${compact ? 'px-2 py-0.5 text-[8px]' : 'px-3 py-1 text-[10px]'}`}>
            <Flame className={`${compact ? 'w-2 h-2' : 'w-3 h-3'} fill-current`} /> HOT
          </span>
        );
      case 'WARM': 
        return (
          <span className={`bg-orange-400 text-white rounded-full font-black flex items-center gap-1 shadow-sm shadow-orange-100 ${compact ? 'px-2 py-0.5 text-[8px]' : 'px-3 py-1 text-[10px]'}`}>
            <CloudSun className={`${compact ? 'w-2 h-2' : 'w-3 h-3'} fill-current`} /> WARM
          </span>
        );
      case 'COLD': 
        return (
          <span className={`bg-blue-400 text-white rounded-full font-black flex items-center gap-1 shadow-sm shadow-blue-100 ${compact ? 'px-2 py-0.5 text-[8px]' : 'px-3 py-1 text-[10px]'}`}>
            <Snowflake className={`${compact ? 'w-2 h-2' : 'w-3 h-3'}`} /> COLD
          </span>
        );
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'from-red-500 to-orange-500';
    if (score >= 50) return 'from-yellow-400 to-orange-400';
    return 'from-blue-400 to-indigo-500';
  };

  const filteredOwners = MOCK_OWNERS.filter(o => filterTemp === 'ALL' || o.temperature === filterTemp);

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Proprietari</h1>
          <p className="text-gray-500 font-medium">Gestisci i tuoi lead strategici con precisione 💎</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-gray-200">
          <button 
            onClick={() => setViewMode('grid')}
            className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-400 hover:text-gray-600'}`}
            title="Vista Grid"
          >
            <LayoutGrid className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setViewMode('table')}
            className={`p-2.5 rounded-xl transition-all ${viewMode === 'table' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-400 hover:text-gray-600'}`}
            title="Vista Tabella"
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 space-y-5">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Cerca per nome, email o telefono..." 
              className="w-full bg-gray-50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 bg-gray-50 border border-gray-100 px-6 py-3.5 rounded-2xl font-bold text-gray-600 hover:bg-gray-100 transition-all">
            <Filter className="w-4 h-4" />
            Filtri
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button 
            onClick={() => setFilterTemp('ALL')}
            className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all border ${filterTemp === 'ALL' ? 'bg-gray-900 text-white border-gray-900 shadow-md' : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300'}`}
          >
            Tutti
          </button>
          <button 
            onClick={() => setFilterTemp('HOT')}
            className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-all border ${filterTemp === 'HOT' ? 'bg-red-500 text-white border-red-500 shadow-lg shadow-red-100' : 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100'}`}
          >
            <Flame className="w-3 h-3 fill-current" /> Caldi
          </button>
          <button 
            onClick={() => setFilterTemp('WARM')}
            className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-all border ${filterTemp === 'WARM' ? 'bg-orange-400 text-white border-orange-400 shadow-lg shadow-orange-100' : 'bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100'}`}
          >
            <CloudSun className="w-3 h-3 fill-current" /> Tiepidi
          </button>
          <button 
            onClick={() => setFilterTemp('COLD')}
            className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-all border ${filterTemp === 'COLD' ? 'bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-100' : 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100'}`}
          >
            <Snowflake className="w-3 h-3" /> Freddi
          </button>
          <div className="hidden md:block w-px h-6 bg-gray-200 mx-2" />
          <button className="px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 bg-purple-50 text-purple-600 border border-purple-100 hover:bg-purple-100 transition-all">
            <Star className="w-3 h-3 fill-current" /> Priority
          </button>
        </div>
      </div>

      {/* Main Content View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in zoom-in-95 duration-500">
          {filteredOwners.map((owner) => (
            <div 
              key={owner.id}
              className="group relative bg-white rounded-[2rem] p-7 shadow-sm border border-gray-100 hover:shadow-2xl hover:shadow-blue-900/10 hover:scale-[1.02] hover:-translate-y-2 transition-all duration-500 cursor-pointer overflow-hidden"
              onClick={() => onSelectOwner(owner.id)}
            >
              <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-[0.03] transition-transform duration-700 group-hover:scale-150 ${owner.temperature === 'HOT' ? 'bg-red-500' : 'bg-blue-500'}`} />

              <div className="relative z-10 flex justify-between items-start mb-6">
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${owner.temperature === 'HOT' ? 'from-red-500 to-rose-600' : 'from-blue-500 to-indigo-600'} flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-blue-900/10 ring-4 ring-white`}>
                    {owner.firstName.charAt(0)}{owner.lastName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">
                      {owner.firstName} {owner.lastName}
                    </h3>
                    <div className="flex items-center gap-3 mt-1 text-gray-500">
                      <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide">
                        <Building2 className="w-3 h-3" /> {owner.propertiesCount} Immobili
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  {getTempBadge(owner.temperature)}
                  <div className="flex items-center gap-1 text-[9px] font-black text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md uppercase tracking-tighter">
                    <Calendar className="w-2.5 h-2.5" /> {owner.lastContact}
                  </div>
                </div>
              </div>

              <div className="mb-6 bg-gray-50/80 p-5 rounded-3xl border border-gray-100/50">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.1em]">Lead Scoring</span>
                  <span className={`text-sm font-black ${owner.score >= 80 ? 'text-red-500' : 'text-blue-600'}`}>
                    {owner.score}<span className="text-[10px] text-gray-400">/100</span>
                  </span>
                </div>
                <div className="h-2.5 bg-white rounded-full overflow-hidden shadow-inner border border-gray-100">
                  <div 
                    className={`h-full bg-gradient-to-r ${getScoreColor(owner.score)} rounded-full transition-all duration-1000 group-hover:brightness-110`} 
                    style={{ width: `${owner.score}%` }} 
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4">
                 <div className="bg-blue-50/40 p-4 rounded-2xl border border-blue-100/30">
                    <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                      <Star className="w-3 h-3 fill-current" /> Next Action
                    </p>
                    <p className="text-sm text-gray-800 font-bold italic leading-snug">
                      "{owner.suggestedAction}"
                    </p>
                 </div>

                 <div className="flex items-center gap-3">
                    <button 
                      onClick={(e) => { e.stopPropagation(); onOpenModal('CALL_OWNER', owner); }}
                      className="flex-[2] bg-blue-600 text-white py-3.5 rounded-2xl text-sm font-black flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95 group/btn"
                    >
                      <Phone className="w-4 h-4 fill-current group-hover/btn:rotate-12 transition-transform" />
                      Chiama Ora
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); onOpenModal('EDIT_OWNER', owner); }}
                      className="flex-1 bg-white border border-gray-200 text-gray-700 py-3.5 rounded-2xl text-xs font-black hover:bg-gray-50 hover:border-gray-300 transition-all active:scale-95"
                    >
                      Edit
                    </button>
                 </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Proprietario</th>
                  <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Temperatura</th>
                  <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Lead Score</th>
                  <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Immobili</th>
                  <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Ultimo Contatto</th>
                  <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Azioni</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredOwners.map((owner) => (
                  <tr 
                    key={owner.id} 
                    className="hover:bg-blue-50/30 transition-all cursor-pointer group"
                    onClick={() => onSelectOwner(owner.id)}
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${owner.temperature === 'HOT' ? 'from-red-50 to-red-100 text-red-600' : 'from-blue-50 to-blue-100 text-blue-600'} flex items-center justify-center font-black text-xs shadow-sm`}>
                          {owner.firstName.charAt(0)}{owner.lastName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{owner.firstName} {owner.lastName}</p>
                          <p className="text-[10px] text-gray-400 font-medium truncate max-w-[150px]">{owner.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex justify-center">
                        {getTempBadge(owner.temperature, true)}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col gap-1 w-24">
                        <div className="flex justify-between items-center text-[10px] font-black">
                          <span className={owner.score >= 80 ? 'text-red-500' : 'text-blue-600'}>{owner.score}</span>
                          <span className="text-gray-300">/ 100</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full bg-gradient-to-r ${getScoreColor(owner.score)}`} style={{ width: `${owner.score}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-50 text-gray-700 rounded-lg text-xs font-black border border-gray-100">
                        <Building2 className="w-3 h-3 text-blue-500" /> {owner.propertiesCount}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-gray-700">{owner.lastContact}</span>
                        <span className="text-[10px] text-gray-400 font-medium italic truncate max-w-[120px]">"{owner.suggestedAction}"</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={(e) => { e.stopPropagation(); onOpenModal('CALL_OWNER', owner); }}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all active:scale-90"
                          title="Chiama"
                        >
                          <Phone className="w-4 h-4 fill-current" />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); onOpenModal('EDIT_OWNER', owner); }}
                          className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all active:scale-90"
                          title="Modifica"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all active:scale-90"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination Section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-gray-100">
        <p className="text-sm font-bold text-gray-400">
          Showing <span className="text-gray-900">1-10</span> of <span className="text-gray-900">1,248</span> owners
        </p>
        <div className="flex items-center gap-2">
          <button className="p-3 border border-gray-100 rounded-xl text-gray-400 hover:bg-white hover:shadow-md disabled:opacity-30 transition-all" disabled>
            <ChevronLeft className="w-5 h-5" />
          </button>
          {[1, 2, 3, '...', 125].map((p, i) => (
            <button key={i} className={`w-11 h-11 rounded-xl text-sm font-black transition-all ${p === 1 ? 'bg-blue-600 text-white shadow-xl shadow-blue-200 scale-110' : 'text-gray-400 hover:bg-white hover:shadow-md'}`}>
              {p}
            </button>
          ))}
          <button className="p-3 border border-gray-100 rounded-xl text-gray-400 hover:bg-white hover:shadow-md transition-all">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
