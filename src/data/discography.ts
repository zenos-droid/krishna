export type Release = { title: string; year?: number; artists: string[]; video?: string; image: string; credit?: string; source: string };

export const releases: Release[] = [
  { title: 'Boom Shaka', year: 2026, artists: ['KR$NA', 'Dhanda Nyoliwala'], video: 'cL0KKSPjZf8', image: '/assets/videos/boom-shaka.jpg', credit: 'Produced by Phenom and Hisab · Mixed and mastered by Ryan Summer', source: 'https://www.youtube.com/watch?v=cL0KKSPjZf8' },
  { title: 'I Guess', year: 2022, artists: ['KR$NA'], video: 'Qg9LxRHLbAk', image: '/assets/videos/i-guess.jpg', credit: 'Produced by Kabu Beats · Mixed and mastered by Ryan Summer', source: 'https://www.youtube.com/watch?v=Qg9LxRHLbAk' },
  { title: 'Prarthana', year: 2023, artists: ['KR$NA'], video: 'OKPAPX_fGVw', image: '/assets/videos/prarthana.jpg', credit: 'Music by Bharg · Co-produced by Umair and Deep Kalsi · Mixed and mastered by Ryan Summer', source: 'https://www.youtube.com/watch?v=OKPAPX_fGVw' },
  { title: 'Kaha Tak', year: 2023, artists: ['KR$NA'], video: 'lt8ZIrNEUL8', image: '/assets/videos/kaha-tak.jpg', credit: 'Produced by Jokhay and Umair', source: 'https://www.youtube.com/watch?v=lt8ZIrNEUL8' },
  { title: 'Hola Amigo', year: 2023, artists: ['KR$NA', 'Seedhe Maut'], video: 'De9VIp37CjY', image: '/assets/videos/hola-amigo.jpg', credit: 'Produced by Umair', source: 'https://www.youtube.com/watch?v=De9VIp37CjY' },
  { title: 'Saza-E-Maut', year: 2021, artists: ['KR$NA', 'Raftaar'], video: 'o907r6NsK9s', image: '/assets/videos/saza-e-maut.jpg', credit: 'Produced by Rill Beats and Young Grape Beatz · Mixed and mastered by Ryan Summer', source: 'https://www.youtube.com/watch?v=o907r6NsK9s' },
  { title: 'Khatta Flow', year: 2023, artists: ['Seedhe Maut', 'KR$NA'], video: 'qVcHlaFZf6A', image: '/assets/videos/khatta-flow.jpg', credit: 'Produced by Calm · Mixed and mastered by Sez on the Beat', source: 'https://www.youtube.com/watch?v=qVcHlaFZf6A' },
  ...[
    { title: 'No Cap', year: 2021, artists: ['KR$NA'] },
    { title: 'Ykwim', artists: ['Karan Aujla', 'KR$NA'] },
    { title: 'Joota Japani', year: 2024, artists: ['KR$NA', 'Umair', 'Mukesh'] },
    { title: 'Role Model', year: 2024, artists: ['KR$NA', 'Faris Shafi', 'Karma', 'Deep Kalsi'] },
    { title: 'Shut Up', year: 2024, artists: ['KR$NA', 'Subspace'] },
    { title: 'Still Standing', year: 2023, artists: ['KR$NA'] },
    { title: 'Wanna Know', year: 2023, artists: ['KR$NA'] },
    { title: 'Untitled', year: 2020, artists: ['KR$NA'] },
    { title: 'Villain', year: 2021, artists: ['KR$NA'] },
    { title: 'Dream', year: 2021, artists: ['KR$NA'] },
    { title: 'Living Legend', year: 2021, artists: ['KR$NA'] },
  ].map(track => ({ ...track, image: '/assets/art/record.svg', source: 'https://open.spotify.com/search/'+encodeURIComponent('KR$NA '+track.title) })),
];
