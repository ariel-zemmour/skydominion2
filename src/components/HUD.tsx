import React, { useState } from 'react';
import { useGameStore } from '../store';
import { Crosshair, Target, AlertTriangle, Pause, Keyboard, X } from 'lucide-react';
import { getTranslation } from '../i18n';
import { Radar } from './Radar';

export function HUD() {
  const gameState = useGameStore(state => state.gameState);
  const togglePause = useGameStore(state => state.togglePause);
  const health = useGameStore(state => state.health);
  const speed = useGameStore(state => state.speed);
  const altitude = useGameStore(state => state.altitude);
  const bullets = useGameStore(state => state.bullets);
  const homingMissiles = useGameStore(state => state.homingMissiles);
  const groundMissiles = useGameStore(state => state.groundMissiles);
  const score = useGameStore(state => state.score);
  const trophies = useGameStore(state => state.trophies);
  const lockedTargetId = useGameStore(state => state.lockedTargetId);
  const language = useGameStore(state => state.language);
  const projectiles = useGameStore(state => state.projectiles);
  const playerPos = useGameStore(state => state.playerPos);

  const gearDown = useGameStore(state => state.gearDown);
  const toggleGear = useGameStore(state => state.toggleGear);
  const cameraMode = useGameStore(state => state.cameraMode);
  const toggleCameraMode = useGameStore(state => state.toggleCameraMode);

  const [showControlsOverlay, setShowControlsOverlay] = useState(false);

  const isMissileIncoming = projectiles.some(p => p.type === 'missile' && p.owner === 'enemy' && p.position.distanceTo(playerPos) < 2000);

  if (gameState !== 'playing' && gameState !== 'paused') return null;

  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);
  const isRTL = language === 'he';

  return (
    <div className={`absolute inset-0 pointer-events-none select-none overflow-hidden font-mono text-green-500 ${isRTL ? 'dir-rtl' : 'dir-ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Missile Warning */}
      {isMissileIncoming && (
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 text-red-500 text-4xl font-bold animate-pulse">
          MISSILE INCOMING!
        </div>
      )}

      {/* Dynamic Tactical Radar */}
      <Radar isRTL={isRTL} />

      {/* Top Controls Bar (Pause & Controls List Button) */}
      <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} flex items-center gap-2 pointer-events-auto`}>
        <button 
          onClick={() => setShowControlsOverlay(!showControlsOverlay)}
          className="bg-black/60 px-3 py-2 rounded-full border border-green-500/50 hover:bg-green-500/20 text-xs flex items-center gap-1.5 backdrop-blur-sm transition-all"
          title={isRTL ? 'רשימת בקרים ומקשים' : 'Flight Controls List'}
        >
          <Keyboard size={16} />
          <span>{t('controls')}</span>
        </button>

        <button 
          onClick={togglePause}
          className="bg-black/60 p-2 rounded-full border border-green-500/50 hover:bg-green-500/20 backdrop-blur-sm transition-all"
          title={isRTL ? 'השהה' : 'Pause Game'}
        >
          <Pause size={20} />
        </button>
      </div>

      {/* Crosshair */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-70">
        <Crosshair size={48} strokeWidth={1} />
        {lockedTargetId && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-red-500 animate-pulse">
            <Target size={64} strokeWidth={1.5} />
          </div>
        )}
      </div>

      {/* Top Right: Score & Status */}
      <div className={`absolute top-16 ${isRTL ? 'left-4 text-left' : 'right-4 text-right'} bg-black/30 p-4 rounded-lg backdrop-blur-sm border border-green-500/30`}>
        <div className="text-2xl font-bold mb-1">{t('hudScore')}: {score.toString().padStart(6, '0')}</div>
        <div className="text-xl font-bold mb-2 text-yellow-500">{t('trophies')}: {trophies}</div>
        <div className={`flex items-center ${isRTL ? 'justify-start' : 'justify-end'} gap-2 text-red-500 animate-pulse`}>
          {health < 30 && <><AlertTriangle size={20} /> {t('warningLowHull')}</>}
        </div>
      </div>

      {/* Interactive On-Screen Flight Controls Bar */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex items-center gap-3 pointer-events-auto z-20">
        <button
          onClick={toggleGear}
          className={`px-4 py-2.5 rounded-xl border backdrop-blur-md transition-all flex items-center gap-2.5 font-mono text-sm tracking-wider shadow-lg active:scale-95 cursor-pointer ${
            gearDown
              ? 'bg-emerald-950/80 border-emerald-500 text-emerald-400 hover:bg-emerald-900/90 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
              : 'bg-amber-950/80 border-amber-500 text-amber-400 hover:bg-amber-900/90 shadow-[0_0_15px_rgba(245,158,11,0.3)]'
          }`}
          title={isRTL ? 'שנה מצב גלגלי נחיתה (G)' : 'Toggle Landing Gear (G)'}
        >
          <span className={`w-3 h-3 rounded-full ${gearDown ? 'bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]' : 'bg-amber-400 shadow-[0_0_8px_#fbbf24]'}`} />
          <span className="font-bold">{gearDown ? (isRTL ? 'גלגלים: למטה' : 'GEAR: DOWN') : (isRTL ? 'גלגלים: למעלה' : 'GEAR: UP')}</span>
          <span className="px-1.5 py-0.5 rounded bg-black/60 border border-white/20 text-xs text-white/90 font-bold">[G]</span>
        </button>

        <button
          onClick={toggleCameraMode}
          className="px-3.5 py-2.5 rounded-xl border border-green-500/40 bg-black/70 hover:bg-green-500/20 text-green-400 text-xs font-mono transition-all flex items-center gap-2 active:scale-95 cursor-pointer backdrop-blur-md shadow-lg"
          title={isRTL ? 'החלף מבט מצלמה (C)' : 'Toggle Camera View (C)'}
        >
          <span className="font-semibold">{cameraMode === 'cockpit' ? (isRTL ? 'מבט: תא טייס' : 'VIEW: COCKPIT') : (isRTL ? 'מבט: חיצוני' : 'VIEW: CHASE')}</span>
          <span className="px-1.5 py-0.5 rounded bg-black/60 border border-white/20 text-[10px] text-white/80 font-bold">[C]</span>
        </button>
      </div>

      {/* On-Screen Controls List Overlay */}
      {showControlsOverlay && (
        <div className="absolute top-20 right-4 w-80 bg-gray-950/95 border border-green-500/40 rounded-xl p-4 shadow-2xl backdrop-blur-md pointer-events-auto z-30">
          <div className="flex justify-between items-center pb-3 border-b border-green-500/30 mb-3">
            <h3 className="text-base font-bold text-green-400 flex items-center gap-2">
              <Keyboard size={18} />
              <span>{isRTL ? 'בקרים ומקשים' : 'CONTROLS & SHORTCUTS'}</span>
            </h3>
            <button
              onClick={() => setShowControlsOverlay(false)}
              className="p-1 hover:bg-green-500/20 rounded-md text-green-400"
            >
              <X size={18} />
            </button>
          </div>

          <div className="space-y-2 text-xs">
            {/* Interactive Landing Gear Button in Controls List */}
            <div className="p-2.5 rounded-lg bg-green-500/10 border border-green-500/30 flex justify-between items-center">
              <div>
                <div className="font-bold text-white flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${gearDown ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                  {isRTL ? 'גלגלי נחיתה' : 'Landing Gear'}
                </div>
                <div className="text-[11px] opacity-70">
                  {gearDown ? (isRTL ? 'מצב: פרוס' : 'Status: Deployed') : (isRTL ? 'מצב: מקופל' : 'Status: Retracted')}
                </div>
              </div>
              <button
                onClick={toggleGear}
                className={`px-3 py-1.5 rounded-md font-bold transition-all text-xs border cursor-pointer active:scale-95 ${
                  gearDown
                    ? 'bg-emerald-600/30 border-emerald-500 text-emerald-300 hover:bg-emerald-600/50'
                    : 'bg-amber-600/30 border-amber-500 text-amber-300 hover:bg-amber-600/50'
                }`}
              >
                {gearDown ? 'GEAR: DOWN [G]' : 'GEAR: UP [G]'}
              </button>
            </div>

            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="opacity-80">{isRTL ? 'מקלע' : 'Machine Gun'}</span>
              <span className="font-bold text-white">Left Click</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="opacity-80">{isRTL ? 'טיל ביות' : 'Homing Missile'}</span>
              <span className="font-bold text-white">Space</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="opacity-80">{isRTL ? 'טיל קרקע' : 'Ground Missile'}</span>
              <span className="font-bold text-white">F</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="opacity-80">{isRTL ? 'מצערת / מהירות' : 'Throttle / Brakes'}</span>
              <span className="font-bold text-white">W / S</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="opacity-80">{isRTL ? 'סבסוב (היגוי קרקע)' : 'Yaw / Steering'}</span>
              <span className="font-bold text-white">A / D</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="opacity-80">{isRTL ? 'עלרוד / גלגול' : 'Pitch & Roll'}</span>
              <span className="font-bold text-white">Arrows</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span className="opacity-80">{isRTL ? 'מצלמה' : 'Camera'}</span>
              <span className="font-bold text-white">C</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="opacity-80">{isRTL ? 'הפלטה' : 'Eject'}</span>
              <span className="font-bold text-white">E</span>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Left: Speed & Altitude */}
      <div className={`absolute bottom-4 ${isRTL ? 'right-4' : 'left-4'} bg-black/30 p-4 rounded-lg backdrop-blur-sm border border-green-500/30`}>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center w-48">
            <span className="text-sm opacity-70">{t('hudSpd')}</span>
            <span className="text-2xl font-bold">{Math.round(speed)} <span className="text-sm">{t('kts')}</span></span>
          </div>
          <div className="w-full h-2 bg-gray-800 rounded overflow-hidden">
            <div className="h-full bg-green-500" style={{ width: `${(speed / 800) * 100}%` }}></div>
          </div>
          
          <div className="flex justify-between items-center w-48 mt-2">
            <span className="text-sm opacity-70">{t('hudAlt')}</span>
            <span className="text-2xl font-bold">{Math.round(altitude)} <span className="text-sm">{t('ft')}</span></span>
          </div>
          <div className="w-full h-2 bg-gray-800 rounded overflow-hidden">
            <div className="h-full bg-blue-500" style={{ width: `${Math.min((altitude / 5000) * 100, 100)}%` }}></div>
          </div>
        </div>
      </div>

      {/* Bottom Right: Weapons */}
      <div className={`absolute bottom-4 ${isRTL ? 'left-4 text-left' : 'right-4 text-right'} bg-black/30 p-4 rounded-lg backdrop-blur-sm border border-green-500/30`}>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center w-48">
            <span className="text-sm opacity-70">{t('bullets')}</span>
            <span className="text-2xl font-bold">{bullets}</span>
          </div>
          <div className="flex justify-between items-center w-48">
            <span className="text-sm opacity-70">{t('homing')}</span>
            <span className="text-2xl font-bold text-red-400">{homingMissiles}</span>
          </div>
          <div className="flex justify-between items-center w-48">
            <span className="text-sm opacity-70">{t('ground')}</span>
            <span className="text-2xl font-bold text-yellow-400">{groundMissiles}</span>
          </div>
        </div>
      </div>

      {/* Center Bottom: Health */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-64">
        <div className="text-center mb-1 text-sm opacity-70">{t('hudHull')}</div>
        <div className="w-full h-3 bg-gray-800 rounded overflow-hidden border border-green-500/30">
          <div 
            className={`h-full transition-all duration-300 ${health > 50 ? 'bg-green-500' : health > 25 ? 'bg-yellow-500' : 'bg-red-500'}`} 
            style={{ width: `${health}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
