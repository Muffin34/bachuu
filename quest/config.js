/* ===== The Golden Quest: everything you'll want to change lives here ===== */
window.QUEST = {
  // The 3-digit lock code, in order: [sister's digit, Mumma's digit, Papa's digit]
  code: ['8', '7', '3'],            // the real lock code

  // Background song for the Birthday Wrap (YouTube video ID)
  songId: 'CnEqrgMlWLQ',            // main song (chosen by Muffi)

  // Puzzle music during the hunt: alternates between these, kept subtle (-12 dB ≈ 25% volume)
  puzzleSongs: ['X9y5ka70Qto', 'fvUW0Po9Fcc'],
  puzzleVolume: 25,

  // Timer per task, in seconds, and the Timelord's secret code for +3:00
  taskSeconds: 180,
  timelordCode: '585',

  // The video wish shown after she enters all three digits (put the file in img/)
  video: null,                      // PLACEHOLDER: e.g. 'img/wish.mp4'

  // Photos of the hiding spots (put the files in img/)
  spotA: 'img/spotA.jpg',           // where QR card 1 is hidden (shown by the picture puzzle)
  spotB: 'img/spotB.jpg',           // where QR card 2 is hidden
  spotC: 'img/spotC.jpg',           // where QR card 3 is hidden
  gift:  'img/hiding.jpg'           // exact hiding spot of the gift, upstairs
};
