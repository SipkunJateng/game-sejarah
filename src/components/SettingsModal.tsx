import React, { useState } from 'react';
import { GameSettings } from '../types/game';
import { audioService } from '../services/audioService';
import { Settings, Volume2, VolumeX, Music, User, RotateCcw, Save, X, BookOpen, Gamepad2, Navigation, MessageSquare, Compass, Check } from 'lucide-react';
import { PlayerAvatar } from './PlayerAvatar';
import { PLAYER_OUTFITS } from '../services/playerRenderer';

interface SettingsModalProps {
  settings: GameSettings;
  characterName: string;
  characterOutfit?: string;
  onUpdateSettings: (settings: GameSettings) => void;
  onUpdateCharacterName: (name: string) => void;
  onUpdateCharacterOutfit?: (outfit: string) => void;
  onSaveGame: () => void;
  onResetGame: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  characterName,
  characterOutfit = 'explorer',
  onUpdateSettings,
  onUpdateCharacterName,
  onUpdateCharacterOutfit,
  onSaveGame,
  onResetGame,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'settings' | 'guide'>('settings');
  const [nameInput, setNameInput] = useState(characterName);
  const [saveToast, setSaveToast] = useState(false);

  const handleSaveName = () => {
    if (nameInput.trim()) {
      onUpdateCharacterName(nameInput.trim());
    }
  };

  const handleManualSave = () => {
    onSaveGame();
    audioService.playInteractSound();
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  const handleDirectReset = () => {
    audioService.playInteractSound();
    onResetGame();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-slate-900 border-2 border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90dvh]">
        {/* HEADER */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="p-2 sm:p-2.5 bg-slate-800 text-slate-200 rounded-xl border border-slate-700 shrink-0">
              <Settings className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-xl font-black text-white font-serif tracking-wide truncate">
                Pengaturan & Panduan
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-400 truncate">
                Audio, profil penjelajah, kontrol sentuh, dan cara bermain
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              audioService.playInteractSound();
              onClose();
            }}
            className="w-10 h-10 flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-all cursor-pointer shrink-0"
            aria-label="Tutup Pengaturan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TABS */}
        <div className="flex border-b border-slate-800 bg-slate-950 px-4 pt-2 gap-2">
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'settings'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Pengaturan Game
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'guide'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>Panduan Bermain</span>
          </button>
        </div>

        {/* CONTENT */}
        <div className="p-5 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'settings' ? (
            <>
              {/* CHARACTER PROFILE & OUTFIT CUSTOMIZATION */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  Profil & Kostum Penjelajah Waktu (MC)
                </h4>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <PlayerAvatar outfit={characterOutfit} size="lg" />
                  <div className="flex-1 w-full space-y-2">
                    <label className="text-xs text-slate-400 block">Nama Panggilan Penjelajah:</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={nameInput}
                        onChange={e => setNameInput(e.target.value)}
                        onBlur={handleSaveName}
                        placeholder="Nama Karakter..."
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400"
                      />
                      <button
                        onClick={() => {
                          audioService.playInteractSound();
                          handleSaveName();
                        }}
                        className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-all cursor-pointer"
                      >
                        Simpan
                      </button>
                    </div>
                  </div>
                </div>

                {/* OUTFIT SELECTOR */}
                <div className="pt-2 border-t border-slate-800/80">
                  <span className="text-xs font-semibold text-slate-300 block mb-2">
                    Pilih Busana Karakter:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {Object.values(PLAYER_OUTFITS).map(item => {
                      const isSelected = characterOutfit === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            audioService.playInteractSound();
                            if (onUpdateCharacterOutfit) onUpdateCharacterOutfit(item.id);
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                            isSelected
                              ? 'bg-amber-500/15 border-amber-400 text-white shadow-md'
                              : 'bg-slate-900/90 hover:bg-slate-800 border-slate-800 text-slate-300'
                          }`}
                        >
                          <PlayerAvatar outfit={item.id} size="sm" />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold truncate flex items-center justify-between gap-1">
                              <span className="truncate">{item.name}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                            </div>
                            <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                              {item.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* AUDIO & TOUCH CONTROLS */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4" />
                  Audio & Kontrol Layar Sentuh
                </h4>
                {/* Sound Effects */}
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <span className="text-sm font-semibold text-white block">Efek Suara (SFX)</span>
                    <span className="text-xs text-slate-400">Langkah, interaksi, peluit kereta uap, dan fanfare misi</span>
                  </div>
                  <button
                    onClick={() => {
                      const nextVal = !settings.soundEnabled;
                      onUpdateSettings({ ...settings, soundEnabled: nextVal });
                      audioService.updateSettings(nextVal, settings.musicEnabled);
                    }}
                    className={`p-2.5 rounded-xl border font-bold text-xs transition-all cursor-pointer shrink-0 ${
                      settings.soundEnabled
                        ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                        : 'bg-slate-800 text-slate-500 border-slate-700'
                    }`}
                  >
                    {settings.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                  </button>
                </div>

                {/* Ambient Era Music */}
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <span className="text-sm font-semibold text-white block">Musik Ambient Era (BGM)</span>
                    <span className="text-xs text-slate-400">Gamelan kuno, angin pelabuhan, dan orkestra perjuangan</span>
                  </div>
                  <button
                    onClick={() => {
                      const nextVal = !settings.musicEnabled;
                      onUpdateSettings({ ...settings, musicEnabled: nextVal });
                      audioService.updateSettings(settings.soundEnabled, nextVal);
                    }}
                    className={`p-2.5 rounded-xl border font-bold text-xs transition-all cursor-pointer shrink-0 ${
                      settings.musicEnabled
                        ? 'bg-purple-500/20 text-purple-400 border-purple-500/40'
                        : 'bg-slate-800 text-slate-500 border-slate-700'
                    }`}
                  >
                    {settings.musicEnabled ? <Music className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                  </button>
                </div>

                {/* Mobile Virtual Joystick Toggle */}
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
                  <div className="min-w-0 flex-1">
                    <span className="text-sm font-semibold text-white block">Joystick Virtual HP</span>
                    <span className="text-xs text-slate-400">Tampilkan joystick & tombol aksi khusus di layar HP</span>
                  </div>
                  <button
                    onClick={() => {
                      audioService.playInteractSound();
                      onUpdateSettings({ ...settings, showTouchControls: !settings.showTouchControls });
                    }}
                    className={`px-3 py-2 rounded-xl border font-bold text-xs transition-all cursor-pointer shrink-0 ${
                      settings.showTouchControls
                        ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    {settings.showTouchControls ? 'Aktif' : 'Nonaktif'}
                  </button>
                </div>
              </div>

              {/* SAVE / RESET ACTIONS */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Manajemen Penyimpanan Data
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    onClick={handleManualSave}
                    className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan Progress Game</span>
                  </button>
                  <button
                    onClick={handleDirectReset}
                    className="flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-500 active:bg-red-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
                    title="Mereset semua progres dan memulai ulang dari awal"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset Data</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">
                  Tekan <strong>Reset Data</strong> untuk menghapus catatan perjalanan dan memulai petualangan baru dari Bab 1 Nusantara Kuno.
                </p>
              </div>

              {saveToast && (
                <div className="p-3 bg-emerald-950 border border-emerald-500 text-emerald-300 rounded-xl text-xs text-center font-bold animate-bounce">
                  Progress berhasil disimpan ke LocalStorage browser!
                </div>
              )}
            </>
          ) : (
            /* GAMEPLAY GUIDE */
            <div className="space-y-4 text-xs text-slate-300 leading-relaxed font-sans">
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <h4 className="font-bold text-amber-400 text-sm flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-amber-400" />
                  Kontrol Eksplorasi Karakter
                </h4>
                <p className="text-slate-300">
                  Gunakan tombol keyboard <strong className="text-white bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">W, A, S, D</strong> atau <strong className="text-white bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">Tombol Panah</strong> untuk menggerakkan tokoh penjelajah waktu mengarungi peta sejarah.
                </p>
                <p className="text-slate-400">
                  Pada perangkat mobile atau layar sentuh, gunakan tombol virtual D-Pad di sudut kiri bawah layar atau langsung sentuh area tujuan di peta.
                </p>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <h4 className="font-bold text-sky-400 text-sm flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-sky-400" />
                  Berinteraksi dengan Tokoh Sejarah (NPC)
                </h4>
                <p className="text-slate-300">
                  Dekati tokoh penting seperti Mahapatih Gajah Mada, Ki Ageng Canggu, Pangeran Diponegoro, dr. Soetomo, dan Bung Karno. Saat berada di dekatnya, tekan tombol <strong className="text-white bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">E</strong> atau klik tombol aksi <strong>Bicara</strong>.
                </p>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <h4 className="font-bold text-amber-300 text-sm flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-amber-300" />
                  Meneliti Artefak & Catatan Sejarah
                </h4>
                <p className="text-slate-300">
                  Temukan benda peninggalan bersejarah yang memancarkan pendaran cahaya (Koin Gobog, Lontar Negarakertagama, Naskah Proklamasi). Dekati dan periksa untuk membuka catatan di <strong>Jurnal Sejarah</strong>.
                </p>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <h4 className="font-bold text-purple-400 text-sm flex items-center gap-2">
                  <Compass className="w-4 h-4 text-purple-400" />
                  Kendaraan Lintas Dimensi & Waktu
                </h4>
                <p className="text-slate-300">
                  Setelah menuntaskan seluruh objektif era, kendaraan penjelajah era (Kapal Jung, Kuda Ksatria, Kereta Uap, Mobil Klasik, Pesawat Merdeka) akan aktif. Dekati dan naik untuk meluncur menembus lorong waktu menuju zaman sejarah berikutnya.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
