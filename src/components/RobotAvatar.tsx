import React, { useState, useEffect } from 'react';
import { Bot, Zap, Heart, Music, Move, Battery } from 'lucide-react';

interface RobotAvatarProps {
  mood: 'sleeping' | 'neutral' | 'happy' | 'thinking' | 'speaking' | 'dancing' | 'moving';
  isListening?: boolean;
  isSpeaking?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isTyping?: boolean;
  isMoving?: boolean;
  isDancing?: boolean;
  battery?: number;
  position?: { x: number; y: number; rotation: number };
}

export const RobotAvatar: React.FC<RobotAvatarProps> = ({ 
  mood, 
  isListening = false, 
  isSpeaking = false,
  size = 'lg',
  isTyping = false,
  isMoving = false,
  isDancing = false,
  battery = 100,
  position = { x: 0, y: 0, rotation: 0 }
}) => {
  const [eyeBlink, setEyeBlink] = useState(0);
  const [mouthAnimation, setMouthAnimation] = useState(0);
  const [danceStep, setDanceStep] = useState(0);
  const [walkCycle, setWalkCycle] = useState(0);

  useEffect(() => {
    // Animation de clignement des yeux
    const blinkInterval = setInterval(() => {
      setEyeBlink(1);
      setTimeout(() => setEyeBlink(0), 150);
    }, 3000 + Math.random() * 2000);

    // Animation de la bouche quand il parle
    let mouthInterval: NodeJS.Timeout;
    if (isSpeaking) {
      mouthInterval = setInterval(() => {
        setMouthAnimation(prev => (prev + 1) % 4);
      }, 200);
    } else {
      setMouthAnimation(0);
    }

    // Animation de danse
    let danceInterval: NodeJS.Timeout;
    if (isDancing) {
      danceInterval = setInterval(() => {
        setDanceStep(prev => (prev + 1) % 8);
      }, 300);
    }

    // Animation de marche
    let walkInterval: NodeJS.Timeout;
    if (isMoving) {
      walkInterval = setInterval(() => {
        setWalkCycle(prev => (prev + 1) % 4);
      }, 200);
    }

    return () => {
      clearInterval(blinkInterval);
      if (mouthInterval) clearInterval(mouthInterval);
      if (danceInterval) clearInterval(danceInterval);
      if (walkInterval) clearInterval(walkInterval);
    };
  }, [isSpeaking, isDancing, isMoving]);

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16', 
    lg: 'w-20 h-20',
    xl: 'w-24 h-24'
  };

  const getGlowEffect = () => {
    if (isDancing) return 'shadow-pink-500/50 animate-pulse';
    if (isMoving) return 'shadow-blue-500/50 animate-pulse';
    if (isSpeaking) return 'shadow-green-500/50 animate-pulse';
    if (isListening) return 'shadow-red-500/50 animate-pulse';
    if (mood === 'thinking') return 'shadow-yellow-500/50';
    return 'shadow-cyan-500/50';
  };

  const getRobotTransform = () => {
    let transform = `rotate(${position.rotation}deg)`;
    
    if (isDancing) {
      const danceX = Math.sin(danceStep * 0.5) * 5;
      const danceY = Math.cos(danceStep * 0.7) * 3;
      const danceRotation = Math.sin(danceStep * 0.3) * 10;
      transform += ` translate(${danceX}px, ${danceY}px) rotate(${danceRotation}deg)`;
    }
    
    if (isMoving) {
      const walkX = Math.sin(walkCycle * 1.5) * 2;
      const walkY = Math.abs(Math.sin(walkCycle * 3)) * 1;
      transform += ` translate(${walkX}px, ${-walkY}px)`;
    }
    
    return transform;
  };

  return (
    <div className="relative">
      {/* Robot Body */}
      <div 
        className={`${sizeClasses[size]} relative transition-all duration-300`}
        style={{ transform: getRobotTransform() }}
      >
        {/* Base du robot - Style réaliste comme sur l'image */}
        <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl border-4 border-gray-300 shadow-2xl relative overflow-hidden">
          
          {/* Tête du robot réaliste */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-5/6 h-3/5 bg-gradient-to-br from-gray-300 to-gray-400 rounded-2xl border-3 border-gray-400 shadow-inner relative">
            
            {/* Écran principal du robot - comme sur l'image */}
            <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-4/5 h-2/3 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl border-2 border-gray-500 shadow-lg flex items-center justify-center">
              <div className="text-white font-bold text-xs flex items-center gap-1">
                OmnIA
                {/* Sourire dans l'écran */}
                <div className="w-3 h-1.5 border-b-2 border-white rounded-full"></div>
              </div>
              
              {/* Effet d'écran actif */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Yeux du robot sur l'écran */}
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse shadow-white/50" style={{ boxShadow: '0 0 4px currentColor' }}></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse shadow-white/50" style={{ animationDelay: '0.5s', boxShadow: '0 0 4px currentColor' }}></div>
                </div>
              </div>
              
              {/* Reflet d'écran */}
              <div className="absolute top-1 left-1 right-1 h-1/3 bg-gradient-to-b from-white/40 to-transparent rounded-t-lg"></div>
            </div>

            {/* Bouche souriante sous l'écran */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2">
              <div className="w-6 h-3 bg-white rounded-full border border-gray-500 flex items-center justify-center">
                {/* Sourire */}
                <div className="w-4 h-2 border-b-2 border-gray-800 rounded-full"></div>
              </div>
            </div>

            {/* Yeux LED réalistes */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
              <div 
                className={`w-2 h-2 rounded-full border border-gray-500 transition-all duration-150 ${
                  mood === 'sleeping' ? 'bg-gray-400' :
                  mood === 'thinking' ? 'bg-yellow-400 animate-pulse shadow-yellow-400/50' :
                  mood === 'speaking' ? 'bg-green-400 animate-bounce shadow-green-400/50' :
                  mood === 'dancing' ? 'bg-pink-400 animate-spin shadow-pink-400/50' :
                  mood === 'moving' ? 'bg-blue-400 animate-pulse shadow-blue-400/50' :
                  'bg-cyan-400 animate-pulse shadow-cyan-400/50'
                }`}
                style={{ 
                  transform: eyeBlink > 0 ? 'scaleY(0.1)' : 'scaleY(1)',
                  opacity: mood === 'sleeping' ? 0.3 : 1,
                  boxShadow: `0 0 8px currentColor`
                }}
              />
              <div 
                className={`w-2 h-2 rounded-full border border-gray-500 transition-all duration-150 ${
                  mood === 'sleeping' ? 'bg-gray-400' :
                  mood === 'thinking' ? 'bg-yellow-400 animate-pulse shadow-yellow-400/50' :
                  mood === 'speaking' ? 'bg-green-400 animate-bounce shadow-green-400/50' :
                  mood === 'dancing' ? 'bg-pink-400 animate-spin shadow-pink-400/50' :
                  mood === 'moving' ? 'bg-blue-400 animate-pulse shadow-blue-400/50' :
                  'bg-cyan-400 animate-pulse shadow-cyan-400/50'
                }`}
                style={{ 
                  transform: eyeBlink > 0 ? 'scaleY(0.1)' : 'scaleY(1)',
                  opacity: mood === 'sleeping' ? 0.3 : 1,
                  animationDelay: '0.5s',
                  boxShadow: `0 0 8px currentColor`
                }}
              />
            </div>

            {/* Grille de ventilation */}
            <div className="absolute left-1 top-1/2 transform -translate-y-1/2 flex flex-col gap-0.5">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-1 h-0.5 bg-gray-500 rounded-full"></div>
              ))}
            </div>
            <div className="absolute right-1 top-1/2 transform -translate-y-1/2 flex flex-col gap-0.5">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-1 h-0.5 bg-gray-500 rounded-full"></div>
              ))}
            </div>
          </div>

          {/* Corps du robot - Base solide */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-4/5 h-2/5 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl border-2 border-gray-400 shadow-inner">
            
            {/* Panel de contrôle avec LEDs */}
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 flex gap-1">
              <div className={`w-1.5 h-1.5 rounded-full border border-gray-500 ${mood === 'happy' ? 'bg-green-400 shadow-green-400/50' : 'bg-gray-400'}`} style={{ boxShadow: mood === 'happy' ? '0 0 4px currentColor' : 'none' }}></div>
              <div className={`w-1.5 h-1.5 rounded-full border border-gray-500 ${isSpeaking ? 'bg-blue-400 animate-pulse shadow-blue-400/50' : 'bg-gray-400'}`} style={{ boxShadow: isSpeaking ? '0 0 4px currentColor' : 'none' }}></div>
              <div className={`w-1.5 h-1.5 rounded-full border border-gray-500 ${isListening ? 'bg-red-400 animate-pulse shadow-red-400/50' : 'bg-gray-400'}`} style={{ boxShadow: isListening ? '0 0 4px currentColor' : 'none' }}></div>
            </div>

            {/* Barre de batterie réaliste */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-3/4 h-1 bg-gray-600 rounded-full border border-gray-500">
              <div 
                className={`h-full rounded-full transition-all duration-1000 border-r border-gray-500 ${
                  battery > 50 ? 'bg-gradient-to-r from-green-400 to-green-500' : 
                  battery > 20 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' : 
                  'bg-gradient-to-r from-red-400 to-red-500'
                }`}
                style={{ width: `${battery}%` }}
              />
            </div>

            {/* Grille de haut-parleur */}
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 grid grid-cols-4 gap-0.5">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-0.5 h-0.5 bg-gray-500 rounded-full"></div>
              ))}
            </div>
          </div>

          {/* Antennes du robot */}
          <div className="absolute -top-1 left-1/4 w-0.5 h-3 bg-gray-400 rounded-full">
            <div className="absolute -top-1 -left-0.5 w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse"></div>
          </div>
          <div className="absolute -top-1 right-1/4 w-0.5 h-3 bg-gray-400 rounded-full">
            <div className="absolute -top-1 -left-0.5 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>

          {/* Bras articulés du robot */}
          {isDancing && (
            <>
              <div 
                className="absolute left-0 top-2/3 w-1 h-4 bg-gray-400 rounded-full shadow-lg"
                style={{
                  transform: `rotate(${Math.sin(danceStep * 0.5) * 30}deg)`,
                  transformOrigin: 'top center'
                }}
              />
              <div 
                className="absolute right-0 top-2/3 w-1 h-4 bg-gray-400 rounded-full shadow-lg"
                style={{
                  transform: `rotate(${Math.sin(danceStep * 0.5 + Math.PI) * 30}deg)`,
                  transformOrigin: 'top center'
                }}
              />
            </>
          )}

          {/* Jambes articulées du robot */}
          {isMoving && (
            <>
              <div 
                className="absolute left-1/3 bottom-0 w-1 h-3 bg-gray-500 rounded-full shadow-lg"
                style={{
                  transform: `rotate(${Math.sin(walkCycle * 2) * 15}deg)`,
                  transformOrigin: 'top center'
                }}
              />
              <div 
                className="absolute right-1/3 bottom-0 w-1 h-3 bg-gray-500 rounded-full shadow-lg"
                style={{
                  transform: `rotate(${Math.sin(walkCycle * 2 + Math.PI) * 15}deg)`,
                  transformOrigin: 'top center'
                }}
              />
            </>
          )}

          {/* Effets visuels selon l'état */}
          {isListening && (
            <div className="absolute top-0 right-0 w-3 h-3 bg-red-500/80 rounded-full animate-pulse border-2 border-red-300">
              <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-75"></div>
            </div>
          )}

          {isSpeaking && (
            <div className="absolute top-0 left-0 flex gap-0.5">
              {[...Array(4)].map((_, i) => (
                <div 
                  key={i}
                  className="w-0.5 bg-green-400 rounded-full animate-pulse shadow-green-400/50"
                  style={{
                    height: `${6 + Math.sin(Date.now() * 0.01 + i) * 3}px`,
                    animationDelay: `${i * 100}ms`,
                    boxShadow: '0 0 4px currentColor'
                  }}
                />
              ))}
            </div>
          )}

          {mood === 'thinking' && (
            <div className="absolute top-0 right-0 w-3 h-3 bg-yellow-400/80 rounded-full animate-bounce border-2 border-yellow-300 shadow-yellow-400/50" style={{ boxShadow: '0 0 8px currentColor' }}></div>
          )}

          {isDancing && (
            <>
              <div className="absolute inset-0 border-3 border-pink-400/60 rounded-3xl animate-ping"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Music className="w-4 h-4 text-pink-400 animate-spin shadow-pink-400/50" style={{ filter: 'drop-shadow(0 0 4px currentColor)' }} />
              </div>
            </>
          )}

          {isMoving && (
            <>
              <div className="absolute inset-0 border-3 border-blue-400/60 rounded-3xl animate-pulse"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Move className="w-4 h-4 text-blue-400 animate-bounce shadow-blue-400/50" style={{ filter: 'drop-shadow(0 0 4px currentColor)' }} />
              </div>
            </>
          )}

          {/* Effet de brillance métallique */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-gray-400/20 pointer-events-none rounded-3xl"></div>
          
          {/* Reflets métalliques */}
          <div className="absolute top-2 left-2 w-4 h-4 bg-white/40 rounded-full blur-sm"></div>
          <div className="absolute bottom-3 right-3 w-2 h-2 bg-white/30 rounded-full blur-sm"></div>
        </div>

        {/* Effet de lueur externe réaliste */}
        <div className={`absolute inset-0 ${sizeClasses[size]} rounded-3xl blur-xl opacity-40 ${getGlowEffect()}`}></div>
      </div>

      {/* Indicateurs de statut */}
      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex gap-1">
        {/* Batterie */}
        <div className={`w-1.5 h-1.5 rounded-full border border-gray-400 ${battery > 20 ? 'bg-green-400 shadow-green-400/50' : 'bg-red-400 shadow-red-400/50'}`} style={{ boxShadow: '0 0 4px currentColor' }}></div>
        
        {/* Connexion */}
        <div className="w-1.5 h-1.5 rounded-full border border-gray-400 bg-cyan-400 animate-pulse shadow-cyan-400/50" style={{ boxShadow: '0 0 4px currentColor' }}></div>
        
        {/* État */}
        <div className={`w-1.5 h-1.5 rounded-full border border-gray-400 ${
          mood === 'happy' ? 'bg-green-400' :
          mood === 'thinking' ? 'bg-yellow-400' :
          mood === 'speaking' ? 'bg-blue-400' :
          mood === 'dancing' ? 'bg-pink-400' :
          mood === 'moving' ? 'bg-blue-400' :
          'bg-gray-400'
        } animate-pulse shadow-current/50`} style={{ boxShadow: '0 0 4px currentColor' }}></div>
      </div>

      {/* Particules d'émotion */}
      {mood === 'happy' && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Heart className="w-4 h-4 text-pink-400 animate-bounce" style={{ filter: 'drop-shadow(0 0 4px currentColor)' }} />
        </div>
      )}

      {mood === 'dancing' && (
        <div className="absolute -top-3 -right-3">
          <Music className="w-4 h-4 text-pink-400 animate-spin" style={{ filter: 'drop-shadow(0 0 4px currentColor)' }} />
        </div>
      )}

      {mood === 'thinking' && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce shadow-yellow-400/50" style={{ boxShadow: '0 0 4px currentColor' }}></div>
            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce shadow-yellow-400/50" style={{ animationDelay: '0.2s', boxShadow: '0 0 4px currentColor' }}></div>
            <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-bounce shadow-yellow-400/50" style={{ animationDelay: '0.4s', boxShadow: '0 0 4px currentColor' }}></div>
          </div>
        </div>
      )}
    </div>
  );
};