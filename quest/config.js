/* ===== The Golden Quest: everything you'll want to change lives here ===== */
window.QUEST = {
  // The ending is always: chest returns → she enters all 3 digits → it bursts open → photo of the gift's hiding spot.
  // 'A' = the gift upstairs is also in a real lock box (the last screen reminds her of the code)
  // 'B' = no real lock box upstairs (the last screen says "No lock needed")
  plan: 'B',

  // The 3-digit code, in order: [sister's digit, Mumma's digit, Papa's digit]
  code: ['8', '7', '3'],

  // Music (YouTube video IDs)
  songId: 'CnEqrgMlWLQ',                        // main song: intro, story, finale
  puzzleSongs: ['X9y5ka70Qto', 'fvUW0Po9Fcc'],  // hunt music, alternating
  songVolume: 100,                              // 0-100 (full strength)
  puzzleVolume: 25,                             // about -12 dB
  sfxBoost: 1.6,                                // sound effects louder (1 = original, capped at 100%)

  // Timer per task (seconds) and the Timelord's secret code for +3:00
  taskSeconds: 180,
  timelordCode: '585',

  // Puzzle hint: a faint ghost of the finished picture over the pieces (0 = off, 0.30 = 30%, softly blurred)
  puzzleHint: 0.30,

  // Clue cards: the word printed under each QR (also typed if the camera is blocked)
  cards: ['MOON', 'STAR', 'ROSE'],

  // Photos of the hiding spots (put the real photos in img/ with these names)
  spotA: 'img/spotA.jpg',   // where clue card 1 (MOON) is hidden
  spotB: 'img/spotB.jpg',   // where clue card 2 (STAR) is hidden
  spotC: 'img/spotC.jpg',   // where clue card 3 (ROSE) is hidden
  gift:  'img/hiding.jpg',  // exact hiding spot of the gift, upstairs

  // Remote soundboard (quest/remote.html): your phone sends, her phone plays.
  // Relayed through ntfy.sh on this secret channel. Change the name to cut off any old remote.
  remote: { server: 'https://ntfy.sh', topic: 'gq-ffc97b2cc69672e3e4718dca' },

  // The video wish shown at the end (put the file in img/), or null for a placeholder
  video: null               // e.g. 'img/wish.mp4'
};
