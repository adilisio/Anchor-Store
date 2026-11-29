import type { RevealContent } from './types';

/**
 * Isolated Management Office reveal, final boss dialogue, and campaign ending module.
 * This is the ONLY module in src/ permitted to contain the antagonist's true name.
 */
export const REVEAL_CONTENT: RevealContent = {
  villainName: 'Brad Sterling',
  villainTitle: "The Peaked-in-'97 King",
  villainDisplayName: "Brad Sterling — The Peaked-in-'97 King",
  crtBeatTitle: 'LOCKED MANAGEMENT OFFICE — SECURITY CAMERA WALL',
  crtBeatLines: [
    'The mahogany door swings open into a dark office cooled to 54 degrees and smelling faintly of Surge and salon gel.',
    'Sixteen stacked Sony Trinitron CRT monitors flicker on all at once—every screen playing grainy black-and-white security footage of YOUR exact climb through the mall.',
    'You see yourself unclogging the Wishing Fountain, dodging Sbarro grease, rewinding tapes, breaking A.S.S.’s cabinet streak, and prying open all five Escalator Tower shutters.',
    'A squeaky executive leather swivel chair sits in front of the glowing wall, surrounded by leaning skyscrapers of unopened neon-green Surge cases.',
  ],
  chairTurnBeatTitle: 'THE CHAIR TURNS AROUND',
  backstoryLines: [
    'A 22-year-old in immaculate spiky frosted tips, a triple-strand white puka shell necklace, and an untucked plaid flannel shirt spins the leather chair around, flipping a glowing cursed silver dollar across his knuckles.',
    '"Took you long enough. Welcome to Upper Management. Name’s Brad Sterling—yes, THE Brad Sterling, undefeated Mortal Kombat II champion of the Tri-County Food Court."',
    '"On Friday, October 17, 1997, I stood over that central Wishing Fountain at 8:47 PM with the greatest win streak of my life, flipped this cursed silver dollar into the grate, and wished that this night would never end."',
    '"And the fountain came through! Think about what’s waiting on the other side of midnight: 1998. Adulthood. Rent. Dial-up obsolescence. My hairline already retreating half an inch every fiscal quarter! Why would ANYBODY trade Friday night in 1997 for taxes?"',
  ],
  clueCallbacks: {
    clue_frosted_hair_gel:
      '"So YOU fished my frosted-tip gel out of the fountain drain. Do you have any idea how much waterproof LA Looks costs per ounce?"',
    clue_cracked_puka_shell:
      '"And you kept my cracked puka shell from the Food Court? One over-caffeinated Sample Cartel toothpick and my triple-strand neckpiece snapped."',
    clue_lost_jacket:
      '"Hey, that neon windbreaker was peak ’96! Customer Service swore that cologne spill dissolved the age-22 receipt inside the liner."',
    clue_security_monitor_still:
      '"Snapping a Polaroid off Tape #17? Cute. Watching the whole concourse on these Trinitrons has been better than TGIF."',
    clue_scratched_mk2_rubbing:
      '"Don’t you dare touch my 9,999,999 Mortal Kombat II cabinet! I keyed my initials off that CRT glass myself—still undefeated, baby!"',
    clue_frosty_surge_can:
      '"I set ONE frost-rimmed Surge down on the Basement thermostat lockbox and suddenly you’re Mulder and Scully. Fifty-four degrees keeps the cans crispy!"',
    clue_blacklight_receipt:
      '"Twelve purple lava lamps and a velvet chair cushion was a necessary business expense. A king needs blacklight ambiance."',
    clue_freight_manifest:
      '"You cut my Bay 3 midnight Surge freight line! Forty-eight cases on an endless loop—cutting a man’s citrus supply is basically a war crime in 1997."',
    clue_engraved_coin_case:
      '"...And you popped the fifth shutter relay and took my velvet coin case. ‘TO B.S. — OCT 17, 1997.’ Yeah, fine. The initials fit."',
  },
  clueFallbackLine:
    '"You kicked open every shutter in my mall just to crash the greatest Friday night in history."',
  marleneBeatTitle: 'MARLENE STEPS INTO THE DOORWAY',
  marleneBeatLines: [
    {
      speaker: 'Marlene Novak',
      text: 'Brad Sterling. I knew those initials looked familiar the second Ray pulled that velvet box out of the relay.',
    },
    {
      speaker: 'Brad Sterling',
      text: 'Whoa—Marlene? From the Info Desk? Look, I told you in ’94, Suncoast didn’t appreciate my creative scheduling—',
    },
    {
      speaker: 'Marlene Novak',
      text: 'You were fired after eleven days for skipping shifts to play Mortal Kombat II, you never turned in your stockroom lanyard, and you STILL owe this mall four dollars and fifty cents for a lost locker key. Shopper—break that silver dollar and let’s go home.',
    },
  ],
  phaseNames: {
    1: "Phase 1: Peaked in '97",
    2: 'Phase 2: MK II Combo',
    3: 'Phase 3: This Night Never Ends',
  },
  phase2StartLine:
    'PHASE 2 — MK II COMBO! Brad Sterling cracks his knuckles over the security desk and kicks the mahogany door shut—Run Away is LOCKED!',
  phase2TelegraphLine:
    'TELEGRAPH: Brad Sterling crouches into a glowing MK II Uppercut Combo stance for next round! (Stun cancels it; Cited or high Resistance blunts it!)',
  phase2UnleashLine:
    'TOASTY! Brad Sterling unleashes a devastating MK II 4-Hit Uppercut Combo!',
  phase2CancelledLine:
    'COMBO BROKEN! Your Stun interrupts Brad Sterling mid-uppercut and cancels his MK II Combo!',
  phase3HealLine:
    'PHASE 3 — THIS NIGHT NEVER ENDS! Brad Sterling cracks open an ice-cold Surge tallboy and chugs it straight down, roaring back to life!',
  defeatTaunts: [
    {
      taunt:
        'Brad Sterling flips the silver dollar and smirks: "FLAWLESS VICTORY—well, close enough. Try again when your 1997 build is ready, kid."',
      hint:
        'Strategy Hint: Stock up on Trauma Kits & elemental counter-items at the Kiosk Shop, use your Level 10 finisher, and Stun or Cite Brad during Phase 2 when he telegraphs his MK II Combo!',
    },
    {
      taunt:
        'Brad Sterling adjusts his frosted tips in a CRT reflection: "Still undefeated since October ’97! The escalator goes down too, pal."',
      hint:
        'Strategy Hint: In Phase 1 Brad shifts elements every round—check his element badge before swinging! Save burst skills or healing for Phase 3 after he drinks his Surge tallboy.',
    },
    {
      taunt:
        'Brad Sterling takes a smug sip of Surge: "1998 stays cancelled. Come back with better resistances and a real combo breaker."',
      hint:
        'Strategy Hint: Equip high-armor/multi-resistance Tower & Dock gear, cast your Level 8 buff or eat buff Food before entering the Office, and keep your HP topped above 60% in Phase 2.',
    },
  ],
  ending: {
    silverDollarText:
      'The cursed silver dollar flies out of Brad Sterling’s hand, hits the tiled ceiling vent, and shatters into a shower of ordinary, slightly sticky 1997 pocket change. Every CRT monitor pops to snow. Somewhere down in the concourse, the big digital atrium clock finally clicks from 8:47 PM to 8:48 PM—and then rolls straight toward closing time.',
    paAnnouncement: 'Attention shoppers, the mall is now closing.',
    epilogueIntro:
      'Across the concourse, every welded security gate rolls smoothly upward into the crisp October night. Before heading out to the parking lot, you check on everyone you helped along the way:',
    epilogueLines: [
      {
        npcName: 'Toby Alvarez (Age 9)',
        role: 'Wishing Fountain',
        line: 'His mom’s forest-green Windstar pulls right up to the Sears doors. Toby hops in with both light-up sneakers still blinking on the heels.',
      },
      {
        npcName: 'Denise Kowalski',
        role: 'Food Court',
        line: 'Punches out of her 4,000-hour Friday closing shift, unties her apron, and swears she will never look at a bourbon-chicken toothpick again.',
      },
      {
        npcName: 'Arthur Pendelton',
        role: 'Department Store',
        line: 'Emerges from his folded-sweater fortress into gloriously unscented autumn air and finally takes off his cough-drop lanyard.',
      },
      {
        npcName: 'Devon Morales',
        role: 'Video Rental & Electronics',
        line: 'Unplugs the screaming dot-matrix late-fee printer, waives every overdue balance in the county, and flips the drop-box sign to CLOSED.',
      },
      {
        npcName: 'Keiko Tanaka',
        role: 'The Arcade',
        line: 'Steps out of the plexiglass prize cage with a giant neon plush alien under her arm and happily yanks the plug on the Mortal Kombat II cabinet.',
      },
      {
        npcName: 'Carlotta Reyes',
        role: 'Clearance Basement',
        line: 'Locks the master thermostat at a civilized 72°F and tosses all three clearance wool ponchos straight into the charity bin.',
      },
      {
        npcName: 'Mitch Callahan',
        role: 'Back-Corner Novelty Wing',
        line: 'Sweeps up the cooled magenta lava-lamp wax and hangs a real cardboard "CLOSED — SEE YOU SATURDAY" sign behind the beaded curtain.',
      },
      {
        npcName: 'Gloria Vance',
        role: 'Service Corridors & Loading Dock',
        line: 'Stamps the final Bay 3 receiving manifest COMPLETE and pockets the ignition keys to every last Rogue Forklift.',
      },
      {
        npcName: 'Ray Kowalczyk',
        role: 'The Escalator Tower',
        line: 'Flips the brass key-switch at the mezzanine landing; the grand Otis escalator purrs to life and glides upward for the first time since October 17th.',
      },
      {
        npcName: 'Marlene Novak',
        role: 'Information Desk (Est. 1991)',
        line: 'Stamps Brad Sterling’s 1994 locker-key invoice "PAID IN FULL (IN QUARTERS)," clicks her pen shut, and leads you out into 1998.',
      },
    ],
    rewindBoothTeaser:
      'Back near the Video Rental concourse, an unplugged metal booth labeled "THE REWIND BOOTH — ASCENSION & SKILL PERMING (COMING SOON)" hums softly for one second before going dark...',
  },
};
