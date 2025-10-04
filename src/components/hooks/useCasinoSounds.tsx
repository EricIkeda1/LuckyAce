import { useCallback, useRef } from "react";

export function useCasinoSounds() {
  // Create audio context and oscillators for procedural sound generation
  const audioContextRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  // Som ambiente de cassino típico de Los Angeles (contínuo)
  const playAmbientSound = useCallback(() => {
    const audioContext = getAudioContext();
    
    // Atmospheric casino background with subtle chimes
    const baseOscillator = audioContext.createOscillator();
    const baseGain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    
    baseOscillator.connect(filter);
    filter.connect(baseGain);
    baseGain.connect(audioContext.destination);
    
    baseOscillator.frequency.setValueAtTime(55, audioContext.currentTime);
    baseOscillator.type = 'sine';
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(150, audioContext.currentTime);
    
    baseGain.gain.setValueAtTime(0, audioContext.currentTime);
    baseGain.gain.linearRampToValueAtTime(0.03, audioContext.currentTime + 1);
    
    baseOscillator.start();
    
    // Add subtle Las Vegas style chimes
    setTimeout(() => {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          const chimeOsc = audioContext.createOscillator();
          const chimeGain = audioContext.createGain();
          
          chimeOsc.connect(chimeGain);
          chimeGain.connect(audioContext.destination);
          
          const freq = 1320 + (i * 220); // High pitched chimes
          chimeOsc.frequency.setValueAtTime(freq, audioContext.currentTime);
          chimeOsc.type = 'sine';
          
          chimeGain.gain.setValueAtTime(0, audioContext.currentTime);
          chimeGain.gain.linearRampToValueAtTime(0.08, audioContext.currentTime + 0.05);
          chimeGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.8);
          
          chimeOsc.start();
          setTimeout(() => chimeOsc.stop(), 800);
        }, i * 600);
      }
    }, 500);
    
    setTimeout(() => {
      baseGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 1);
      setTimeout(() => baseOscillator.stop(), 1000);
    }, 4000);
  }, [getAudioContext]);

  // Som de rolo girando estilo Las Vegas
  const playSpinSound = useCallback(() => {
    const audioContext = getAudioContext();
    
    // Classic Vegas slot machine spinning sound
    const duration = 2.5;
    
    // Main spinning whir
    const mainOsc = audioContext.createOscillator();
    const mainGain = audioContext.createGain();
    const mainFilter = audioContext.createBiquadFilter();
    
    mainOsc.connect(mainFilter);
    mainFilter.connect(mainGain);
    mainGain.connect(audioContext.destination);
    
    mainOsc.frequency.setValueAtTime(180, audioContext.currentTime);
    mainOsc.frequency.exponentialRampToValueAtTime(60, audioContext.currentTime + duration);
    mainOsc.type = 'sawtooth';
    
    mainFilter.type = 'bandpass';
    mainFilter.frequency.setValueAtTime(350, audioContext.currentTime);
    mainFilter.Q.setValueAtTime(5, audioContext.currentTime);
    
    mainGain.gain.setValueAtTime(0, audioContext.currentTime);
    mainGain.gain.linearRampToValueAtTime(0.12, audioContext.currentTime + 0.15);
    mainGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    
    // Add mechanical clicking rhythm
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        const clickOsc = audioContext.createOscillator();
        const clickGain = audioContext.createGain();
        
        clickOsc.connect(clickGain);
        clickGain.connect(audioContext.destination);
        
        clickOsc.frequency.setValueAtTime(1200, audioContext.currentTime);
        clickOsc.type = 'square';
        
        clickGain.gain.setValueAtTime(0.05, audioContext.currentTime);
        clickGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.05);
        
        clickOsc.start();
        setTimeout(() => clickOsc.stop(), 50);
      }, i * 160);
    }
    
    mainOsc.start();
    setTimeout(() => mainOsc.stop(), duration * 1000);
  }, [getAudioContext]);

  // Som de parada do rolo
  const playReelStopSound = useCallback(() => {
    const audioContext = getAudioContext();
    
    // Click sound when reel stops
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1);
    oscillator.type = 'square';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
    
    oscillator.start();
    setTimeout(() => oscillator.stop(), 100);
  }, [getAudioContext]);

  // Som de vitória estilo Vegas clássico
  const playWinSound = useCallback(() => {
    const audioContext = getAudioContext();
    
    // Classic Vegas win chime sequence
    const winSequence = [
      { freq: 523.25, time: 0 },    // C5
      { freq: 659.25, time: 0.12 },  // E5
      { freq: 783.99, time: 0.24 },  // G5
      { freq: 1046.50, time: 0.36 }, // C6
      { freq: 783.99, time: 0.48 },  // G5 (echo)
      { freq: 1046.50, time: 0.6 }, // C6 (final)
    ];
    
    winSequence.forEach(note => {
      setTimeout(() => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        const filter = audioContext.createBiquadFilter();
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(note.freq, audioContext.currentTime);
        oscillator.type = 'triangle';
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(note.freq * 2, audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.25, audioContext.currentTime + 0.03);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.6);
        
        oscillator.start();
        setTimeout(() => oscillator.stop(), 600);
      }, note.time * 1000);
    });
    
    // Add sparkle effect
    setTimeout(() => {
      for (let i = 0; i < 8; i++) {
        setTimeout(() => {
          const sparkleOsc = audioContext.createOscillator();
          const sparkleGain = audioContext.createGain();
          
          sparkleOsc.connect(sparkleGain);
          sparkleGain.connect(audioContext.destination);
          
          const freq = 2000 + Math.random() * 1000;
          sparkleOsc.frequency.setValueAtTime(freq, audioContext.currentTime);
          sparkleOsc.type = 'sine';
          
          sparkleGain.gain.setValueAtTime(0.08, audioContext.currentTime);
          sparkleGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.15);
          
          sparkleOsc.start();
          setTimeout(() => sparkleOsc.stop(), 150);
        }, i * 40);
      }
    }, 200);
  }, [getAudioContext]);

  // Som de jackpot épico estilo Las Vegas
  const playJackpotSound = useCallback(() => {
    const audioContext = getAudioContext();
    
    // Epic Las Vegas jackpot fanfare
    const triumphantFanfare = [
      { freq: 261.63, time: 0 },     // C4
      { freq: 329.63, time: 0.15 },  // E4
      { freq: 392.00, time: 0.3 },   // G4
      { freq: 523.25, time: 0.45 },  // C5
      { freq: 659.25, time: 0.6 },   // E5
      { freq: 783.99, time: 0.75 },  // G5
      { freq: 1046.50, time: 0.9 },  // C6
      { freq: 1318.51, time: 1.05 }, // E6
      { freq: 1567.98, time: 1.2 },  // G6
    ];
    
    // Main fanfare melody
    triumphantFanfare.forEach(note => {
      setTimeout(() => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        const filter = audioContext.createBiquadFilter();
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(note.freq, audioContext.currentTime);
        oscillator.type = 'triangle';
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(note.freq * 3, audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.35, audioContext.currentTime + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.9);
        
        oscillator.start();
        setTimeout(() => oscillator.stop(), 900);
      }, note.time * 1000);
    });

    // Harmonic layer for richness
    setTimeout(() => {
      const harmonicFreqs = [523.25, 659.25, 783.99]; // C5, E5, G5 chord
      harmonicFreqs.forEach((freq, i) => {
        setTimeout(() => {
          const osc = audioContext.createOscillator();
          const gain = audioContext.createGain();
          
          osc.connect(gain);
          gain.connect(audioContext.destination);
          
          osc.frequency.setValueAtTime(freq, audioContext.currentTime);
          osc.type = 'sine';
          
          gain.gain.setValueAtTime(0, audioContext.currentTime);
          gain.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + 0.1);
          gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 2);
          
          osc.start();
          setTimeout(() => osc.stop(), 2000);
        }, i * 50);
      });
    }, 500);

    // Cascading coins sound
    setTimeout(() => {
      for (let i = 0; i < 35; i++) {
        setTimeout(() => {
          const coinOsc = audioContext.createOscillator();
          const coinGain = audioContext.createGain();
          const coinFilter = audioContext.createBiquadFilter();
          
          coinOsc.connect(coinFilter);
          coinFilter.connect(coinGain);
          coinGain.connect(audioContext.destination);
          
          const freq = 800 + Math.random() * 400; // Higher pitched metallic coins
          coinOsc.frequency.setValueAtTime(freq, audioContext.currentTime);
          coinOsc.type = 'triangle';
          
          coinFilter.type = 'highpass';
          coinFilter.frequency.setValueAtTime(600, audioContext.currentTime);
          
          coinGain.gain.setValueAtTime(0.12, audioContext.currentTime);
          coinGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.3);
          
          coinOsc.start();
          setTimeout(() => coinOsc.stop(), 300);
        }, i * 40 + Math.random() * 30); // Random timing for realistic cascade
      }
    }, 1200);

    // Victory bells
    setTimeout(() => {
      const bellFreqs = [1760, 2093.00, 2637.02]; // A6, C7, E7
      bellFreqs.forEach((freq, i) => {
        setTimeout(() => {
          const bellOsc = audioContext.createOscillator();
          const bellGain = audioContext.createGain();
          
          bellOsc.connect(bellGain);
          bellGain.connect(audioContext.destination);
          
          bellOsc.frequency.setValueAtTime(freq, audioContext.currentTime);
          bellOsc.type = 'sine';
          
          bellGain.gain.setValueAtTime(0, audioContext.currentTime);
          bellGain.gain.linearRampToValueAtTime(0.15, audioContext.currentTime + 0.05);
          bellGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 1.5);
          
          bellOsc.start();
          setTimeout(() => bellOsc.stop(), 1500);
        }, i * 200);
      });
    }, 2000);
  }, [getAudioContext]);

  // Som de botão
  const playButtonSound = useCallback(() => {
    const audioContext = getAudioContext();
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.linearRampToValueAtTime(600, audioContext.currentTime + 0.1);
    oscillator.type = 'square';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
    
    oscillator.start();
    setTimeout(() => oscillator.stop(), 100);
  }, [getAudioContext]);

  return {
    playAmbientSound,
    playSpinSound,
    playReelStopSound,
    playWinSound,
    playJackpotSound,
    playButtonSound,
  };
}