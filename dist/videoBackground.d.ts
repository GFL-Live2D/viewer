export declare function isVideoBackground(url: string): boolean;
export declare function loadVideo(url: string): Promise<HTMLVideoElement>;
/**
 * Resume a video that the browser paused or refused to autoplay and return a cleanup function
 */
export declare function keepPlaying(video: HTMLVideoElement): () => void;
export declare function releaseVideo(video: HTMLVideoElement): void;
