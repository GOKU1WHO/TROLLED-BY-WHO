// Game constants and troll messages

export const LEVELS = [
  { id: 1, name: "The Obvious Button", description: "Just click the button. Easy, right?" },
  { id: 2, name: "The Moving Button", description: "Catch me if you can!" },
  { id: 3, name: "Reverse Controls", description: "Navigate through the maze" },
  { id: 4, name: "The Fake Loading", description: "Please wait..." },
  { id: 5, name: "The Invisible Button", description: "Click the button to continue" },
  { id: 6, name: "Wrong is Right", description: "Answer the question correctly" },
  { id: 7, name: "Trust Issues", description: "You've almost won!" },
  { id: 8, name: "The Patience Test", description: "Do NOT click for 10 seconds" },
  { id: 9, name: "Chaos Decoys", description: "Find the REAL button among the fakes" },
  { id: 10, name: "The Final Troll", description: "Claim your prize!" },
  { id: 11, name: "Spinning Text", description: "Read what I say" },
  { id: 12, name: "Double-Click Only", description: "One click isn't enough" },
  { id: 13, name: "Chase the Button", description: "The button follows your cursor" },
  { id: 14, name: "Parallax Trap", description: "What you see isn't where it is" },
  { id: 15, name: "Shrinking Button", description: "The button is getting smaller" },
  { id: 16, name: "Gravity Flip", description: "Gravity is weird here" },
  { id: 17, name: "Pong Button", description: "Bounce the button into the goal" },
  { id: 18, name: "Accelerating Button", description: "It speeds up over time" },
  { id: 19, name: "Friction Slide", description: "Slide to the finish" },
  { id: 20, name: "Swapped Coordinates", description: "X and Y are confused" },
  { id: 21, name: "Right-Click Only", description: "Your left click is disabled" },
  { id: 22, name: "Scrambled Keyboard", description: "Keys don't do what you think" },
  { id: 23, name: "Arrow Key Click", description: "Use arrow keys to click" },
  { id: 24, name: "System Crash", description: "Your PC is broken!" },
  { id: 25, name: "Ultimate Chaos", description: "Everything at once" },
  { id: 26, name: "Mirage Button", description: "Which one is real?" },
  { id: 27, name: "Shadow Click", description: "Click the shadow, not the button" },
  { id: 28, name: "Perspective Shift", description: "3D illusion nightmare" },
  { id: 29, name: "Double Vision", description: "Everything looks the same" },
  { id: 30, name: "Depth Trap", description: "Nothing is where it seems" },
  { id: 31, name: "Flipped Reality", description: "Left is right, up is down" },
  { id: 32, name: "Portal Maze", description: "Buttons teleport around" },
  { id: 33, name: "Click Confusion", description: "Clicks do random things" },
  { id: 34, name: "Inverted Logic", description: "Everything is backwards" },
  { id: 35, name: "Ghost Clicks", description: "Your clicks pass through" },
  { id: 36, name: "Phantom Button", description: "Exists but doesn't exist" },
  { id: 37, name: "Cosmic Chaos", description: "Reality is broken here" },
  { id: 38, name: "The Glitch", description: "Nothing works as intended" },
  { id: 39, name: "Troll Supreme", description: "Pure concentrated trolling" },
  { id: 40, name: "Infinity Troll", description: "The final boss of trolling" },
] as const;

export const ANSWER_REVEAL_THRESHOLD = 50;

export const ANSWER_REVEALED_MESSAGES = [
  "OK you know what? Here's the answer...",
  "Fine. I'll tell you. Because I'm cruel.",
  "You've suffered enough. Here's your answer:",
  "50 tries? That's actually impressive. Here's the answer:",
  "I have to admire your persistence. The answer is:",
  "Even I feel bad for you. Try this:",
  "50 strikes and you're out... just kidding. The answer is:",
  "That's... a lot of failures. Do this:",
  "The game is tired of watching you suffer. Answer:",
];

export const EXTREME_TROLL_ANSWERS: Record<number, string> = {
  26: "Click the button that LOOKS the most fake",
  27: "Click the button SHADOW on the ground",
  28: "Click the button as if you're looking at it from behind",
  29: "Click BOTH buttons simultaneously (impossible lmao)",
  30: "Click where the button SHOULD be if it were real",
  31: "Click in the opposite direction of where the button is",
  32: "Let the button click itself",
  33: "Right-click instead of left-click",
  34: "Don't click at all. Just wait.",
  35: "Click anywhere and hope for the best",
  36: "The button exists in your mind. Click it there.",
  37: "Follow the button through space-time",
  38: "Accept the glitch as your answer",
  39: "The troll becomes the trolled",
  40: "You've reached the end. You've won. Or lost. Yes.",
};

export const FAIL_MESSAGES = [
  "Nice try, but no.",
  "Were you even trying?",
  "WRONG!",
  "Nope.",
  "That's not it.",
  "Try again, genius.",
  "So close! (not really)",
  "Bruh.",
  "Really?",
  "Have you considered reading?",
  "Your confidence is inspiring.",
  "Bold move. Wrong move.",
  "Error 404: Skill not found",
  "Task failed successfully.",
];

export const FAKE_WIN_MESSAGES = [
  "CONGRATULATIONS!",
  "YOU WIN!",
  "AMAZING!",
  "INCREDIBLE!",
  "FANTASTIC!",
];

export const NOOB_PHRASES = [
  "I AM A NOOB",
  "i am a noob",
  "I AM A NOOB AND I GIVE UP",
  "I aM a NoOb",
  "I AM A TOTAL NOOB",
  "please help me I AM A NOOB",
];

export const MOCK_MESSAGES = [
  "Giving up already?",
  "Your shame has been recorded.",
  "The game is disappointed in you.",
  "Even the button feels sorry for you.",
  "Pathetic... but acceptable.",
];

export const ENCOURAGEMENT_MESSAGES = [
  "You're getting worse!",
  "Have you tried... thinking?",
  "The button is laughing at you.",
  "Keep trying! (please don't)",
  "Almost! (not even close)",
  "You're doing great! (lying)",
];

export const STORAGE_KEY = "troll-game-state";

export const FAILS_BEFORE_SKIP = 4;

// Hints system - ONE hint per level, 3 TOTAL for the whole game
export const LEVEL_HINTS: Record<number, string> = {
  1: "Look for the tiny text hiding under the big shiny thing...",
  2: "Your keyboard has more power than your mouse here.",
  3: "If up doesn't work, try what feels wrong.",
  4: "What if the loading bar itself wants attention?",
  5: "The center hides what you seek. Hover and feel.",
  6: "Math is overrated. Try something fishy.",
  7: "Real winners read the small print.",
  8: "The timer lies. Just... wait longer than you think.",
  9: "Click the moving button that WON'T fake you out!",
  10: "Type your victory declaration. Literally.",
  11: "Rotate your brain sideways...",
  12: "One click won't do. You know what will?",
  13: "It hunts where you point.",
  14: "Look where the shadow falls, not where the button is.",
  15: "Patience shrinks rewards. Keep clicking anyway.",
  16: "What goes up must... stay up here.",
  17: "Guide the button to the goal. Gently.",
  18: "It gets faster. Eventually you can't catch it.",
  19: "Mouse wheel goes brrrr.",
  20: "Try clicking where it looks like the button isn't.",
  21: "You have another mouse button for a reason.",
  22: "WASD might not mean what you think.",
  23: "Maybe the arrow keys are the answer.",
  24: "Is this Windows? Mac? Just a blue screen of sadness?",
  25: "Every troll you've faced combined. Good luck.",
  26: "Not everything that looks like a button is a button.",
  27: "The real button casts no shadow... or does it?",
  28: "What if... you're looking at it from the wrong angle?",
  29: "When you see double, one is lying.",
  30: "Depth perception is a lie.",
  31: "What if directions don't matter?",
  32: "Some buttons go places. Follow them.",
  33: "Your clicks have a mind of their own.",
  34: "Try the opposite of what makes sense.",
  35: "Your clicks are invisible. Use the void.",
  36: "Click something that isn't there.",
  37: "The universe is confused. So are you.",
  38: "Glitches contain hidden truths.",
  39: "This troll has trolled the trolls.",
  40: "There is no button. The button is the troll.",
};

export const TOTAL_HINTS_ALLOWED = 3;

// Taunts shown while waiting for hints - EXPANDED POOL
export const TAUNT_MESSAGES = [
  "Still stuck? Interesting...",
  "The button is judging you right now.",
  "You know there's a hint system, right?",
  "Your hesitation is noted.",
  "The solution is obvious... to everyone but you.",
  "Even my grandma beat this level.",
  "Are you even trying?",
  "The hint is coming... just like your eventual victory.",
  "Maybe gaming isn't your thing?",
  "Plot twist: the button was inside you all along. JK.",
  "LMAO you're still here?",
  "I'm genuinely impressed by your determination to fail.",
  "Your mouse is broken. Blame it on the mouse.",
  "Have you tried turning it off and on again?",
  "This is painful to watch.",
  "I could do this with my eyes closed.",
  "Why are you like this?",
  "Congratulations on the fail!",
  "The game has won.",
  "I'm not mad, just disappointed.",
  "Your screen is laughing at you.",
  "SKILL NOT FOUND: Error 404",
  "Insert more determination.",
  "Loading patience... FAILED.",
  "Reality check: You're not good at this.",
  "But can you do it?",
  "Narrator: They could not.",
  "Press F to doubt yourself.",
  "This is your life now.",
  "At least you're persistent. Misguided, but persistent.",
  "The odds are NOT in your favor.",
  "I genuinely don't know how you did that.",
  "That was spectacularly wrong.",
  "Your mom could beat this.",
  "Try harder next time. And the time after that.",
  "LEVEL UP? More like LEVEL DOWN.",
  "Siri, how do I help someone who's hopeless?",
  "This is why AI is taking over.",
  "Even a chatbot could beat you.",
  "You're not having fun, are you?",
  "The button feels bad for you.",
  "I'm running out of things to mock.",
  "Want to know a secret? You stink.",
  "But here's the thing... you do.",
  "Not even close. Not even on the map.",
  "PWNED by a website.",
];

export const HINT_DELAYS = {
  tauntStart: 8000,      // First taunt after 8 seconds
  tauntInterval: 12000,  // New taunt every 12 seconds
  hintUnlock: 2,         // Unlock hints after 2 fails on current level
};
