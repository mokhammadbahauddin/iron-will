import { Shield, Crosshair, Trophy, Zap, User, Database } from 'lucide-react-native';

export const SYSTEM_CONFIG = {
  version: '2.4.0-RC',
  codename: 'IRON_FORTRESS',
  bootTime: 2500,
};

export const RANKS = [
  { id: 'recruit', name: 'Recruit', minXp: 0, color: 'text-slate-400', border: 'border-slate-500', icon: User },
  { id: 'soldier', name: 'Soldier', minXp: 100, color: 'text-blue-400', border: 'border-blue-500', icon: Shield },
  { id: 'operator', name: 'Operator', minXp: 500, color: 'text-emerald-400', border: 'border-emerald-500', icon: Crosshair },
  { id: 'titan', name: 'Titan', minXp: 1000, color: 'text-amber-400', border: 'border-amber-500', icon: Trophy },
  { id: 'legend', name: 'Legend', minXp: 5000, color: 'text-purple-400', border: 'border-purple-500', icon: Zap }
];

export const SQUAD_DATA = [
  { id: 'u1', name: 'Titan-7 (You)', rank: 'Recruit', status: 'online', role: 'Commander', streak: 14, xp: 120 },
  { id: 'u2', name: 'Rogue-1', rank: 'Soldier', status: 'offline', role: 'Support', streak: 32, xp: 450 },
  { id: 'u3', name: 'Viper-X', rank: 'Titan', status: 'online', role: 'Assault', streak: 95, xp: 1250 },
  { id: 'u4', name: 'Echo-9', rank: 'Recruit', status: 'away', role: 'Scout', streak: 2, xp: 40 },
  { id: 'u5', name: 'Ghost', rank: 'Operator', status: 'offline', role: 'Sniper', streak: 45, xp: 600 },
];

export const INTEL_DATABASE = [
  {
    category: 'EMERGENCY PROTOCOLS',
    icon: Zap,
    color: 'text-red-400',
    items: [
      {
        id: 'proto-01',
        title: 'Box Breathing', 
        desc: 'Cortisol regulation technique.',
        content: '1. Inhale (4s)\n2. Hold (4s)\n3. Exhale (4s)\n4. Hold (4s)\n\nExecute 4 cycles to force parasympathetic nervous system activation.',
        tags: ['PHYSIO', 'CALM']
      },
      {
        id: 'proto-02',
        title: 'The Cold Shock', 
        desc: 'Mammalian Dive Reflex activation.',
        content: 'Submerge face in ice water or enter cold shower. Shock induces immediate blood flow redirection to vital organs, killing the urge instantly.',
        tags: ['KINETIC', 'RESET']
      }
    ]
  },
  {
    category: 'TACTICAL SCIENCE',
    icon: Database,
    color: 'text-blue-400',
    items: [
      {
        id: 'sci-01',
        title: 'The Chaser Effect', 
        desc: 'Post-relapse vulnerability window.',
        content: 'Dopamine receptors are hypersensitive for 24-72 hours after relapse. The brain will scream for a second hit. This is not you; it is chemistry. Hold the line.',
        tags: ['WARNING', 'NEURO']
      },
      {
        id: 'sci-02',
        title: 'Flatline Protocol', 
        desc: 'Dopamine withdrawal symptoms.',
        content: 'Around Days 14-30, libido may vanish. You will feel numb. This is known as "The Flatline". It is a sign of healing. Do not "test" your function.',
        tags: ['TIMELINE', 'RECOVERY']
      }
    ]
  }
];
