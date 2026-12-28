export function isVideoBackground(url: string): boolean {
    return /\.(?:mp4|m4v|webm|ogv|mov)(?:[?#]|$)/i.test(url);
}

export function loadVideo(url: string): Promise<HTMLVideoElement> {
    return new Promise((resolve, reject) => {
        const video = document.createElement('video');
        video.crossOrigin = 'anonymous';
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.onloadedmetadata = () => {
            if (video.videoWidth && video.videoHeight) resolve(video);
            else reject(new Error('No playable video track'));
        };
        video.onerror = () => reject(new Error(video.error?.message || 'Video failed to load'));
        video.src = url;
        video.load();
    });
}

/**
 * Resume a video that the browser paused or refused to autoplay and return a cleanup function
 */
export function keepPlaying(video: HTMLVideoElement): () => void {
    const resume = () => {
        if (video.paused && document.visibilityState === 'visible') video.play().catch(() => {});
    };
    document.addEventListener('visibilitychange', resume);
    window.addEventListener('pointerdown', resume, { passive: true });
    return () => {
        document.removeEventListener('visibilitychange', resume);
        window.removeEventListener('pointerdown', resume);
    };
}

export function releaseVideo(video: HTMLVideoElement) {
    video.onerror = null;
    video.pause();
    video.removeAttribute('src');
    video.load();
}
