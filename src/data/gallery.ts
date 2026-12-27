import { videos } from './videos';
export const gallery = videos.map(r => ({ title: `${r.title} video thumbnail`, src: r.image }));
