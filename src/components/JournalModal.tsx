import React, { useState } from 'react';
import { Artifact, Chapter, EraId } from '../types/game';
import { audioService } from '../services/audioService';
import { NPCPortrait } from './NPCPortrait';
import { ArtifactIllustration } from './ArtifactIllustration';
import { BookOpen, Users, MapPin, Sparkles, Search, X, FileText } from 'lucide-react';

interface JournalModalProps {
  chapters: Chapter[];
  collectedArtifactIds: string[];
  currentChapterId: EraId;
  onInspectArtifact: (artifact: Artifact) => void;
  onClose: () => void;
}

export const JournalModal: React.FC<JournalModalProps> = ({
  chapters,
  collectedArtifactIds,
  onInspectArtifact,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'artefak' | 'tokoh' | 'peristiwa' | 'tempat'>('artefak');
  const [searchQuery, setSearchQuery] = useState('');

  // Collect all artifacts
  const allArtifacts = chapters.flatMap(c => c.artifacts);
  const collectedArtifacts = allArtifacts.filter(a => collectedArtifactIds.includes(a.id));

  // Collect all NPCs as historical figures
  const allFigures = chapters.flatMap(c =>
    c.npcs.map(npc => ({
      id: npc.id,
      name: npc.name,
      title: npc.title,
      role: npc.role,
      bio: npc.historicalBio,
      eraId: c.id,
      eraName: c.title,
      year: c.yearRange,
      color: npc.colorTheme
    }))
  );

  // Key historical events
  const historicalEvents = [
    {
      id: 'ev_1',
      title: 'Pengucapan Sumpah Palapa',
      year: '1336 M',
      eraName: 'Nusantara Kuno',
      eraId: 'ch1_nusantara_kuno',
      desc: 'Mahapatih Gajah Mada mengikrarkan tekad persatuan wilayah kepulauan Nusantara di hadapan Ratu Tribhuwana Tunggadewi.',
      significance: 'Gagasan kesatuan geopolitik wilayah Nusantara pertama yang terdokumentasi rapi dalam sejarah.'
    },
    {
      id: 'ev_2',
      title: 'Penerbitan Kakawin Negarakertagama',
      year: '1365 M',
      eraName: 'Nusantara Kuno',
      eraId: 'ch1_nusantara_kuno',
      desc: 'Mpu Prapanca menyelesaikan pupuh puisi sejarah Desawarnana yang mencatat wilayah pengaruh Majapahit dan hukum keadilan.',
      significance: 'Sumber primer terlengkap mengenai peradaban Hindu-Buddha Nusantara dan asal muasal semboyan Bhinneka Tunggal Ika.'
    },
    {
      id: 'ev_3',
      title: 'Pelayaran Samudra Cornelis de Houtman ke Banten',
      year: '1596 M',
      eraName: 'Kedatangan Bangsa Eropa',
      eraId: 'ch2_kedatangan_eropa',
      desc: 'Armada kapal Belanda pertama mendarat di pelabuhan Banten, membuka jalan bagi berdirinya kongsi dagang VOC pada tahun 1602.',
      significance: 'Awal perubahan sistem perdagangan rempah bebas menjadi sistem monopoli komersial Eropa.'
    },
    {
      id: 'ev_4',
      title: 'Pecahnya Perang Jawa & Penerapan Tanam Paksa',
      year: '1825 – 1830 M',
      eraName: 'Masa Penjajahan',
      eraId: 'ch3_masa_penjajahan',
      desc: 'Pangeran Diponegoro memimpin perlawanan gerilya terbesar di Jawa. Krisis keuangan kolonial berujung pada sistem Cultuurstelsel (1830).',
      significance: 'Perlawanan sengit yang membuktikan keteguhan martabat rakyat melawan eksploitasi tanah air.'
    },
    {
      id: 'ev_5',
      title: 'Kongres Pemuda II & Ikrar Sumpah Pemuda',
      year: '28 Oktober 1928',
      eraName: 'Kebangkitan Nasional',
      eraId: 'ch4_kebangkitan_nasional',
      desc: 'Para delegasi pemuda Nusantara mengikrarkan Satu Tanah Air, Satu Bangsa, dan Satu Bahasa Persatuan Indonesia.',
      significance: 'Peleburan identitas kedaerahan menjadi identitas persatuan bangsa modern.'
    },
    {
      id: 'ev_6',
      title: 'Proklamasi Kemerdekaan Indonesia',
      year: '17 Agustus 1945',
      eraName: 'Proklamasi 1945',
      eraId: 'ch5_proklamasi_1945',
      desc: 'Ir. Soekarno didampingi Drs. Mohammad Hatta membacakan naskah proklamasi di Jl. Pegangsaan Timur 56 Jakarta.',
      significance: 'Lahirnya Negara Kesatuan Republik Indonesia yang berdaulat, merdeka, dan mandiri.'
    },
    {
      id: 'ev_7',
      title: 'Pertempuran Surabaya 10 November 1945',
      year: '10 November 1945',
      eraName: 'Mempertahankan Kemerdekaan',
      eraId: 'ch6_mempertahankan_kemerdekaan',
      desc: 'Arek-arek Suroboyo yang dipimpin Bung Tomo dan para ulama santri bertempur mempertahankan kemerdekaan dari agresi Sekutu.',
      significance: 'Bukti heroisme tanpa pamrih yang diabadikan sebagai Hari Pahlawan Nasional.'
    }
  ];

  // Historical Sites
  const historicalSites = chapters.map(c => ({
    id: c.id,
    name: c.locationName,
    eraName: c.title,
    year: c.yearRange,
    desc: c.description
  }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl bg-slate-900 border-2 border-amber-500/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[90dvh]">
        {/* HEADER */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-amber-950/80 via-slate-900 to-slate-950 border-b border-amber-500/30 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="p-2 sm:p-2.5 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30 shrink-0">
              <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg sm:text-2xl font-black text-white font-serif tracking-wide truncate">
                Jurnal Sejarah Nusantara
              </h2>
              <p className="text-[11px] sm:text-xs text-amber-200/80 truncate">
                Arsip catatan tokoh, artefak, peristiwa, dan peradaban
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              audioService.playInteractSound();
              onClose();
            }}
            className="w-10 h-10 flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-all cursor-pointer shrink-0"
            aria-label="Tutup Jurnal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* CONTROLS: TABS & SEARCH */}
        <div className="p-3 sm:p-4 bg-slate-950 border-b border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* TAB BUTTONS */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <button
              onClick={() => {
                audioService.playInteractSound();
                setActiveTab('artefak');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'artefak'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Artefak ({collectedArtifacts.length}/{allArtifacts.length})</span>
            </button>
            <button
              onClick={() => {
                audioService.playInteractSound();
                setActiveTab('tokoh');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'tokoh'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Tokoh Bangsa ({allFigures.length})</span>
            </button>
            <button
              onClick={() => {
                audioService.playInteractSound();
                setActiveTab('peristiwa');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'peristiwa'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Peristiwa ({historicalEvents.length})</span>
            </button>
            <button
              onClick={() => {
                audioService.playInteractSound();
                setActiveTab('tempat');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'tempat'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Situs Sejarah ({historicalSites.length})</span>
            </button>
          </div>

          {/* SEARCH INPUT */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari catatan sejarah..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* TAB CONTENTS */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-900/60">
          {/* TAB 1: ARTIFACTS */}
          {activeTab === 'artefak' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allArtifacts
                .filter(
                  a =>
                    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    a.shortDesc.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map(art => {
                  const isCollected = collectedArtifactIds.includes(art.id);
                  return (
                    <div
                      key={art.id}
                      onClick={() => {
                        if (isCollected) {
                          audioService.playInteractSound();
                          onInspectArtifact(art);
                        }
                      }}
                      className={`p-4 rounded-xl border transition-all flex items-start gap-3.5 ${
                        isCollected
                          ? 'bg-slate-800/80 border-slate-700 hover:border-amber-400/80 cursor-pointer shadow-md'
                          : 'bg-slate-950/40 border-slate-800/60 opacity-60'
                      }`}
                    >
                      <div className="relative shrink-0 p-1 rounded-xl bg-slate-950 border border-slate-700/80 shadow-inner">
                        <ArtifactIllustration
                          artifactId={art.id}
                          shape={art.visualDetail.shape}
                          size="sm"
                          isLocked={!isCollected}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h4 className="text-sm font-bold text-white truncate">
                            {isCollected ? art.name : 'Artefak Belum Ditemukan'}
                          </h4>
                          <span className="text-[10px] font-semibold px-2 py-0.5 bg-slate-900 text-amber-300 rounded border border-slate-700 shrink-0">
                            {art.year}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 line-clamp-2">
                          {isCollected
                            ? art.shortDesc
                            : 'Jelajahi area map dan selesaikan misi untuk menemukan artefak ini.'}
                        </p>
                        {isCollected && (
                          <span className="inline-block mt-2 text-[11px] font-bold text-amber-400 hover:underline">
                            Klik untuk memeriksa detail →
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          )}

          {/* TAB 2: TOKOH BANGSA */}
          {activeTab === 'tokoh' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allFigures
                .filter(
                  f =>
                    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    f.title.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map(figure => (
                  <div
                    key={figure.id}
                    className="p-4 bg-slate-800/80 border border-slate-700 hover:border-amber-400/60 transition-all rounded-xl flex items-start gap-3.5 shadow-md"
                  >
                    <div
                      className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl flex items-center justify-center border-2 shrink-0 p-0.5 shadow-lg ring-1 ring-amber-400/30 overflow-hidden"
                      style={{ backgroundColor: `${figure.color}25`, borderColor: figure.color }}
                    >
                      <NPCPortrait npcId={figure.id} size="lg" className="w-full h-full rounded-xl" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <h4 className="text-sm font-bold text-white truncate">{figure.name}</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-900 text-slate-300 rounded border border-slate-700 shrink-0">
                          {figure.year}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-amber-400 mb-1.5">{figure.title}</p>
                      <p className="text-xs text-slate-300 leading-relaxed">{figure.bio || figure.role}</p>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* TAB 3: PERISTIWA SEJARAH */}
          {activeTab === 'peristiwa' && (
            <div className="space-y-3">
              {historicalEvents
                .filter(
                  e =>
                    e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    e.desc.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map(event => (
                  <div
                    key={event.id}
                    className="p-4 bg-slate-800/80 border border-slate-700 rounded-xl space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm sm:text-base font-bold text-white font-serif">
                        {event.title}
                      </h4>
                      <span className="text-xs font-bold px-2.5 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-md">
                        {event.year}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{event.desc}</p>
                    <div className="bg-slate-950/80 p-2.5 rounded-lg text-xs text-amber-200/90 border border-slate-800 flex items-start gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>Dampak & Makna:</strong> {event.significance}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* TAB 4: SITUS SEJARAH */}
          {activeTab === 'tempat' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {historicalSites
                .filter(
                  s =>
                    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    s.desc.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map(site => (
                  <div
                    key={site.id}
                    className="p-4 bg-slate-800/80 border border-slate-700 rounded-xl flex items-start gap-3.5"
                  >
                    <div className="p-3 bg-sky-950 text-sky-400 rounded-xl border border-sky-800 shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h4 className="text-sm font-bold text-white truncate">{site.name}</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-900 text-slate-300 rounded border border-slate-700 shrink-0">
                          {site.year}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-amber-400 mb-1">{site.eraName}</p>
                      <p className="text-xs text-slate-300 leading-relaxed">{site.desc}</p>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
