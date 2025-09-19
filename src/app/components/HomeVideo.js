'use client';
import { useRef, useState } from 'react';
import { Maximize, Play, Pause } from 'lucide-react';

const videoList = [
  {
    src: '/videos/video1.mp4',
    title: '',
    caption: '',
    audio: '/audio/music1.mp3',
  },
  {
    src: '/videos/video2.mp4',
    title: '',
    caption: '',
    audio: '/audio/music2.mp3',
  },
  {
    src: '/videos/video3.mp4',
    title: '',
    caption: '',
    audio: '/audio/music3.mp3',
  },
];

export default function VideoGrid() {
  const videoRefs = useRef([]);
  const audioRefs = useRef([]);
  const [isPlaying, setIsPlaying] = useState(videoList.map(() => false));

  const togglePlay = async (index) => {
    const video = videoRefs.current[index];
    const audio = audioRefs.current[index];
    const isNowPlaying = !isPlaying[index];

    // Pause all other videos and audios
    videoRefs.current.forEach((v, i) => {
      if (i !== index && v) v.pause();
    });
    audioRefs.current.forEach((a, i) => {
      if (i !== index && a) {
        a.pause();
        a.currentTime = 0;
      }
    });

    const updatedStates = videoList.map((_, i) => i === index ? isNowPlaying : false);
    setIsPlaying(updatedStates);

    if (isNowPlaying) {
      video.muted = false;
      await video.play();

      if (audio) {
        audio.volume = 0.1;
        audio.currentTime = 0;
        audio.muted = false;

        if (typeof AudioContext !== 'undefined') {
          const ctx = new AudioContext();
          if (ctx.state === 'suspended') await ctx.resume();
        }

        audio.play().catch((err) => {
          console.warn('Audio failed to play:', err);
        });
      }

      video.addEventListener('ended', () => {
        if (audio) {
          audio.pause();
          audio.currentTime = 0;
          setIsPlaying(videoList.map(() => false)); // Update state
        }
      });
    } else {
      video.pause();
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    }
  };

  const handleFullscreen = (index) => {
    const video = videoRefs.current[index];
    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if (video.webkitRequestFullscreen) {
      video.webkitRequestFullscreen();
    } else if (video.msRequestFullscreen) {
      video.msRequestFullscreen();
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-white">
      {videoList.map((video, index) => (
        <div
          key={index}
          className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-xl group"
        >
          {/* Background blur */}
          <video
            src={video.src}
            muted
            loop
            playsInline
            autoPlay
            className="absolute top-0 left-0 w-full h-full object-cover blur-sm scale-120 opacity-30"
          />

          {/* Main video */}
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            src={video.src}
            playsInline
            className="relative z-10 h-full w-full mx-auto object-contain cursor-pointer"
            onClick={() => togglePlay(index)}
          />

          {/* Background music */}
          <audio
            ref={(el) => (audioRefs.current[index] = el)}
            src={video.audio}
            preload="auto"
          />

          {/* Center Play Button (visible when paused) */}
          {!isPlaying[index] && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/20 transition-all duration-300">
              <button
                onClick={() => togglePlay(index)}
                className="text-white p-4 rounded-full bg-black/50 hover:bg-black/70 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Play video"
              >
                <Play size={32} className="ml-1" />
              </button>
            </div>
          )}

          {/* Controls Overlay (visible on hover) */}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="absolute bottom-0 left-0 right-0 p-3 flex items-center justify-between pointer-events-auto">
              {/* Left controls: Play/Pause */}
              <button
                onClick={() => togglePlay(index)}
                className="text-white p-2 rounded-full hover:bg-white/20 transition-colors"
                aria-label={isPlaying[index] ? 'Pause video' : 'Play video'}
              >
                {isPlaying[index] ? <Pause size={20} /> : <Play size={20} />}
              </button>

              {/* Center: Title/Caption */}
              <div className="text-center flex-grow mx-4 overflow-hidden">
                <h3 className="text-white text-base font-semibold truncate">{video.title}</h3>
                <p className="text-sm text-gray-300 truncate">{video.caption}</p>
              </div>

              {/* Right controls: Fullscreen */}
              <button
                onClick={() => handleFullscreen(index)}
                className="text-white p-2 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Enter fullscreen"
              >
                <Maximize size={20} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
