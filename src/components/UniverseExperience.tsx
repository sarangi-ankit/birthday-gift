"use client";
import { useMemo, useState,useRef,useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Camera, ChevronRight, Heart, LockKeyhole, Mail, Play, Sparkles, Star, Video, Volume2, VolumeX, X, Puzzle, RefreshCw, Lightbulb, Trophy, Cake } from "lucide-react";

type Page = "home" | "memories" | "stars" | "reasons" | "letter" | "future"  | "envelopes" | "video" | "gallery" | "puzzle";
const memories = [
  { date: "THE BEGINNING",
    title: "Our first conversation",
    text: `I think this part of our story is actually one of the funniest memories. Our first conversation wasn't very long, mainly because neither of us had any idea what to ask or how to keep the conversation going. 😂

          After a little awkwardness and a few moments of silence, I finally came up with a question, and guess what? It was something as silly as, "Have you had your lunch?" 😂 Not even a simple "Hi" or "How are you?"... I directly jumped to asking about your lunch!

          And the funniest part? You asked me the exact same thing too. So, I guess we were both equally confused about how to start a conversation.

          But apparently, talking about lunch wasn't enough for us. We quickly moved on to the serious stuff, like where we worked, what we did, which position we were in, and all those career-related questions. Looking back, I sometimes wonder who starts getting into career discussions during their very first conversation with someone? Definitely not the most romantic way to start, right? 😂

          But that's what makes it so special to me. We weren't trying to impress each other with perfect words or interesting questions. We were just two people, a little nervous, a little awkward, trying to get to know each other in our own funny way.

          And honestly, I wouldn't want to change a thing about that first conversation. Because even the silliest little questions became part of a story that means so much to me today. ❤️`,
    image: "/image/img9.png" 
  },
  
  {
    date: "A SPECIAL DAY",
    title: "Our First Meeting ❤️",
    text: `I still remember that day so clearly. The funny thing is, our first meeting wasn't even in person. It was just a video call, but somehow, it became one of those little moments I'll always remember.

            It all started with a sudden video call from my brother. I had no clue what was going on until he told me that I had to talk to a girl. And that's when I saw you for the very first time.

            There I was, with my sleepy eyes, feeling a little nervous and having absolutely no idea what to expect. And you... you seemed just as confused as I was, probably wondering what to say and how to even start the conversation. 😂

            I guess we were both in panic mode, trying to figure out what to talk about. Somehow, we managed to get past those awkward first few moments and started talking.

            The call wasn't very long, and honestly, nothing extraordinary happened. But there's something about that little moment that has stayed with me ever since.

            Who would have thought that one random video call, two nervous people, and a slightly awkward conversation would become the beginning of our beautiful story?

            Looking back now, I just smile. Because that little call was where our story quietly began. ❤️`,


      image: "/image/img10.png", 
      emoji: "🥰" 
  },
  
{
  date: "MY FAVOURITE",
  title: "Our Little Moments ❤️",
  text: `I still remember the day I came to Pune to meet you. We met at your favourite mall, and after spending some time together, I suggested that we go to the play zone and try some games.

        We ended up playing bowling, and honestly, that was so much fun. 😂 Your bowling skills weren't really helping you that day. Every time you threw the ball, it somehow missed the target, and I could see you getting more and more frustrated.

        But the funniest part was that you were so determined to win against me. At one point, you even gave me your balls and asked me to throw them from your side, thinking that maybe I could help you win. 😂

        And guess what? Even after all that, you still lost!

        I can still remember your reaction. You were so annoyed, and I was just standing there, trying not to laugh. 🙈 Honestly, I don't know why, but your little angry face looked so cute to me. I think I enjoyed watching you get frustrated more than I enjoyed playing the game itself. ❤️

        And honestly, I'd love to go bowling with you again, even if it means listening to you complain about losing one more time. 😂❤️`,
  image: "/image/img11.jpg",
  emoji: "💕"
}

];
const reasons = ["Your smile makes everything better.", "You make ordinary days feel special.", "You are my favourite notification.", "Even distance cannot change how I feel.", "You make my world a happier place.", "I would choose you in every universe."];
const personalReasons = [
  { title: "Your Smile", text: "Even on my hardest days, your smile has a way of making everything feel lighter. I hope I get to see it a thousand times more.", emoji: "😊" },
  { title: "Your Heart", text: "I love how caring and thoughtful you are. The way you make the people around you feel special says so much about the person you are.", emoji: "❤️" },
  { title: "My Safe Place", text: "With you, I can be completely myself. I can talk about anything, be silly, and feel understood. That feeling means more than I can explain.", emoji: "🏡" },
  { title: "The Little Things", text: "Your random messages, our long calls, our silly jokes and the smallest moments with you are the things I treasure most.", emoji: "💬" },
  { title: "Your Strength", text: "I admire the way you handle life, keep going and stay true to yourself. I hope you never forget how wonderful you are.", emoji: "🌷" },
  { title: "My Choice", text: "I don't just love you for the beautiful days. I want to stand beside you through ordinary days, difficult days and every new beginning.", emoji: "💍" },
];
const futurePlans = [
  { title: "A Home of Our Own", subtitle: "The little everyday things", text: "I imagine a home filled with laughter, shared meals, music, tiny disagreements about silly things and the comfort of knowing we're right there for each other.", emoji: "🏡" },
  { title: "Little Adventures", subtitle: "Places and memories waiting for us", text: "I want us to explore new places, try new food, take too many pictures, get lost sometimes and come back with stories that we'll laugh about for years.", emoji: "✈️" },
  { title: "Ordinary Days", subtitle: "The moments that mean everything", text: "Morning tea or coffee, checking how your day went, random hugs, grocery runs and falling asleep after talking. I look forward to the ordinary days with you.", emoji: "☕" },
  { title: "Growing Together", subtitle: "One day at a time, always", text: "I want to celebrate your wins, support you through challenges and keep learning how to love you better. Whatever life brings, I want us to keep choosing each other.", emoji: "🤝" },
];
const envelopes = [
  { title: "Open when you miss me", sub: "A little hug from far away", emoji: "💌", message: "Close your eyes and imagine I'm holding your hand. No matter how far away I am, my heart is always right beside you. I cannot wait until distance becomes just a story we tell." },
  { title: "Open when you need a smile", sub: "A reminder of how special you are", emoji: "🌷", message: "You are amazing, beautiful, and loved more than you know. Here's a virtual hug and one reminder: you make my world brighter just by being in it." },
  { title: "Your birthday surprise", sub: "Made only for you", emoji: "🎂", message: "Happy Birthday, my love! I wish I could be there to celebrate with you. Until then, this little universe belongs to you. May your year be full of laughter and beautiful surprises." }
];

const nav: { id: Page; title: string; sub: string; icon: React.ReactNode }[] = [
  { id: "memories", title: "Our Memories", sub: "Relive our moments", icon: <Camera /> },
  { id: "reasons", title: "Reasons I Choose You", sub: "Little things I adore about you", icon: <Heart /> },
  { id: "envelopes", title: "Three Mystery Envelopes", sub: "Choose a special message", icon: <Mail /> },
  { id: "gallery", title: "photo gallery", sub: "Choose a your fav photo", icon: <Camera /> },
  { id: "video", title: "A Message From Me", sub: "Your birthday video", icon: <Video /> },
  {
  id: "puzzle",
  title: "Our Little Puzzle",
  sub: "A little game made with love",
  icon: <Puzzle />
}
];

const galleryPhotos = [
  {
    image: "/image/img1.jpeg",
    // caption: "That beautiful smile ❤️",
    caption: "What a style !!",
    size: "tall",
  },
  {
    image: "/image/img2.jpeg",
    caption: "Nyc Click",
  },
  {
    image: "/image/img3.jpeg",
    caption: "Simply Beautiful",
  },
  {
    image: "/image/img4.jpeg",
    caption: "Effortless",
    size: "tall",
  },
  {
    image: "/image/img5.jpeg",
    caption: "Nyc Click",
  },
  {
    image: "/image/img6.jpeg",
    caption: "Sanskari",
  },
  {
    image: "/image/img7.jpeg",
    caption: "That beautiful smile ❤️",
  },
  {
    image: "/image/img8.jpeg",
    caption: "Best One",
    size: "tall",
  },
];

type GalleryPhoto = {
  image: string;
  caption: string;
  size?: string;
};


const SOLVED_BOARD = [0, 1, 2, 3, 4, 5, 6, 7, 8];

function shufflePuzzle() {
  let board = [...SOLVED_BOARD];
  let empty = 8;
  let previousEmpty = -1;

  // Shuffle through valid moves so the puzzle is always solvable.
  for (let i = 0; i < 150; i++) {
    const neighbors = [
      empty - 3,
      empty + 3,
      ...(empty % 3 !== 0 ? [empty - 1] : []),
      ...(empty % 3 !== 2 ? [empty + 1] : []),
    ].filter(
      (position) =>
        position >= 0 &&
        position < 9 &&
        position !== previousEmpty
    );

    const next = neighbors[Math.floor(Math.random() * neighbors.length)];

    [board[empty], board[next]] = [board[next], board[empty]];

    previousEmpty = empty;
    empty = next;
  }

  return board;
}

function isSolved(board: number[]) {
  return board.every((tile, index) => tile === index);
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

export default function UniverseExperience() {
  // Change this before sharing. This client-side password is a playful gate, not secure authentication.
  const unlockPassword = "forever";
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState<Page>("home");
  const [memory, setMemory] = useState(0);
  const [star, setStar] = useState<number | null>(null);
  const [selectedReason, setSelectedReason] = useState<number | null>(null);
  const [selectedFuture, setSelectedFuture] = useState<number | null>(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [envelope, setEnvelope] = useState<number | null>(null);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [music, setMusic] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [selectedGift, setSelectedGift] = useState<number | null>(null);
  const [selectedPhoto, setSelectedPhoto] =useState<GalleryPhoto | null>(null);
  const stars = useMemo(() => Array.from({ length: 42 }, (_, i) => ({ left: `${(i * 37 + 11) % 97}%`, top: `${(i * 23 + 7) % 95}%`, delay: `${(i % 7) * 0.35}s`, size: i % 5 === 0 ? 5 : 3 })), []);
  function unlock() { if (password.trim().toLowerCase() === unlockPassword) { setUnlocked(true); setError(""); } else setError("That isn't the secret password. Try again, love. 💗"); }
  function home() { setPage("home"); setEnvelope(null); setEnvelopeOpen(false); }


const [puzzleBoard, setPuzzleBoard] = useState<number[]>(SOLVED_BOARD);
const [puzzleStarted, setPuzzleStarted] = useState(false);
const [puzzleMoves, setPuzzleMoves] = useState(0);
const [puzzleTime, setPuzzleTime] = useState(0);
const [puzzleWon, setPuzzleWon] = useState(false);
const [showHint, setShowHint] = useState(false);

const puzzleImage = "/image/image12.png";

useEffect(() => {
  if (!puzzleStarted || puzzleWon) return;

  const timer = window.setInterval(() => {
    setPuzzleTime((time) => time + 1);
  }, 1000);

  return () => window.clearInterval(timer);
}, [puzzleStarted, puzzleWon]);

const startPuzzle = () => {
  setPuzzleBoard(shufflePuzzle());
  setPuzzleMoves(0);
  setPuzzleTime(0);
  setPuzzleWon(false);
  setShowHint(false);
  setPuzzleStarted(true);
};

const moveTile = (index: number) => {
  if (!puzzleStarted || puzzleWon) return;

  const emptyIndex = puzzleBoard.indexOf(8);

  const isAdjacent =
    Math.abs(Math.floor(index / 3) - Math.floor(emptyIndex / 3)) +
      Math.abs((index % 3) - (emptyIndex % 3)) ===
    1;

  if (!isAdjacent) return;

  const updatedBoard = [...puzzleBoard];

  [updatedBoard[index], updatedBoard[emptyIndex]] = [
    updatedBoard[emptyIndex],
    updatedBoard[index],
  ];

  setPuzzleBoard(updatedBoard);
  setPuzzleMoves((moves) => moves + 1);

  if (isSolved(updatedBoard)) {
    setPuzzleWon(true);
  }
};


  const audioRef = useRef<HTMLAudioElement | null>(null);

const toggleMusic = async () => {
  const audio = audioRef.current;

  if (!audio) return;

  if (music) {
    audio.pause();
    setMusic(false);
  } else {
    try {
      await audio.play();
      setMusic(true);
    } catch (error) {
      console.log("Unable to play music:", error);
    }
  }
};

  return <main className="shell">

    {/* Magical birthday atmosphere */}
<div className="aurora aurora-one" />
<div className="aurora aurora-two" />
<div className="aurora aurora-three" />

<div className="floating-love" aria-hidden="true">
  <span>♡</span>
  <span>✧</span>
  <span>♡</span>
  <span>✦</span>
  <span>♡</span>
  <span>✧</span>
</div>
    <audio
      ref={audioRef}
      src="/audio/birthdaysongcust.mp3"
      loop
      preload="none"
    />
    <div className="glow glowA" /><div className="glow glowB" />
    <div className="stars" aria-hidden="true">{stars.map((s, i) => <i key={i} style={{ left: s.left, top: s.top, animationDelay: s.delay, width: s.size, height: s.size }} />)}</div>
    {!unlocked ? 
  <motion.section
    className="unlock panel"
    initial={{ opacity: 0, y: 20, scale: 0.96 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.8 }}
  >
    <div className="heart-orbit cake-orbit">
      <Cake size={46} strokeWidth={1.6} />
      <span className="cake-sparkle sparkle-one">✦</span>
      <span className="cake-sparkle sparkle-two">✧</span>
      <span className="cake-sparkle sparkle-three">✦</span>
    </div>

    <h1>Happy Birthday <em>Sushree</em></h1>

    <p className="intro">
      A little surprise, made with love.
      Just for you, my favourite person. ❤️
    </p>

    <div className="unlock-form">

      <label>✨ A Little Birthday Mystery</label>

      <p className="mystery-intro">
        Before entering our little world,
        you need to solve a tiny mystery!
      </p>

      <div className="clue-box">
        <span className="clue-icon">💌</span>

        <span className="clue-heading">
          YOUR SECRET CLUE
        </span>

        <h3>
          I have no ending.
          I have no limits.
          It's not just a word,
          it's a promise I want to make to you.
          What am I?
        </h3>
      </div>

      <input
        type="password"
        value={password}
        onChange={e => {
          setPassword(e.target.value);
          setError("");
        }}
        onKeyDown={e => e.key === "Enter" && unlock()}
        placeholder="Guess the magic word..."
      />

      {error && (
        <motion.small
          className="error"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.small>
      )}

      <button className="primary" onClick={unlock}>
        <LockKeyhole size={16} />
        Unlock Your Secrets ✨
      </button>

      <small className="clue-footer">
        Some promises are meant to last forever. ♡
      </small>

    </div>

    <p className="signature">
      Made with endless love, just for you ♡
    </p>
  </motion.section>
     : <div className="app panel">
      <header className="topbar"><button className="brand" onClick={home}><Sparkles size={17} /> Happy Birthday Love</button>
        <button className="music" onClick={toggleMusic}>
          {music ? (
            <Volume2 size={15} />
          ) : (
            <VolumeX size={15} />
          )}

          {music ? "Music on" : "Music off"}
        </button>
      </header>
      <AnimatePresence mode="wait">
        {page === "home" ? <motion.div key="home" className="content" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <section className="welcome"><p className="eyebrow">YOUR VERY OWN GALAXY</p><h2>Happy Birthday, <em>Sushree.</em></h2><p>This little universe was created with all my love. Explore every corner of it.</p><div className="moon-art">☾ <span>✧</span> ♡</div></section>
          <div className="section-title"><div><p className="eyebrow">A LITTLE GIFT FOR YOU</p><h3>Explore your Cards</h3></div><span>✧</span></div>
          <div className="grid">{nav.map((n, i) => <motion.button key={n.id} className={`tile tile${i}`} whileHover={{ y: -4 }} whileTap={{ scale: .98 }} onClick={() => setPage(n.id)}><span className="tile-icon">{n.icon}</span><b>{n.title}</b><small>{n.sub}</small><ChevronRight className="chev" size={16} /></motion.button>)}</div>
          <div className="quote"><b>∞</b><p>No matter the distance, it's always us.</p></div>
        </motion.div> : <motion.div key={page} className="content inner" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <button className="back" onClick={home}><ArrowLeft size={15} /> </button>
          {page === "memories" && (
            <>
              <Heading
                eyebrow="THE STORY OF US"
                title="Our Memory Lane"
                sub="Every memory has a little piece of my heart."
              />

              <div className="memory-card">
                <div
                  className="memory-photo"
                  style={{
                    backgroundImage: `linear-gradient(180deg, transparent, rgba(20,12,28,.5)), url('${memories[memory].image}')`,
                  }}
                >
                  <span>
                    {memories[memory].emoji}
                  </span>

                  <label>MEMORY {memory + 1} / {memories.length}</label>
                </div>

                <div className="memory-copy">
                  <p className="eyebrow">{memories[memory].date}</p>
                  <h3>{memories[memory].title}</h3>
                  <p>{memories[memory].text}</p>
                </div>

                <div className="controls">
                  <button
                    className="secondary"
                    disabled={memory === 0}
                    onClick={() => setMemory(v => v - 1)}
                  >
                    Previous
                  </button>

                  <div className="dots">
                    {memories.map((_, i) => (
                      <button
                        key={i}
                        className={i === memory ? "active" : ""}
                        onClick={() => setMemory(i)}
                        aria-label={`Memory ${i + 1}`}
                      />
                    ))}
                  </div>

                  <button
                    className="primary small"
                    disabled={memory === memories.length - 1}
                    onClick={() => setMemory(v => v + 1)}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </>
          )}
          
{page === "reasons" && (
  <section className="love-reasons">

    {/* Floating background hearts */}
    <div className="reasons-floating-hearts" aria-hidden="true">
      {["♡", "✦", "♥", "♡", "✧", "♥", "♡"].map((heart, i) => (
        <motion.span
          key={i}
          style={{
            left: `${8 + i * 14}%`,
            top: `${15 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -25, 0],
            opacity: [0.15, 0.7, 0.15],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: 4 + i % 3,
            repeat: Infinity,
            delay: i * 0.4,
          }}
        >
          {heart}
        </motion.span>
      ))}
    </div>

    <Heading
      eyebrow="A FEW THINGS I LOVE ABOUT YOU"
      title="Reasons I Choose You"
      sub="Not just for today. These are the little things I hope you always remember."
    />

    {selectedReason === null ? (
      <>
        <motion.div
          className="reasons-intro"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="reasons-big-heart"
            animate={{
              scale: [1, 1.12, 1],
              rotate: [0, -5, 5, 0],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Heart size={30} fill="currentColor" />
          </motion.div>

          <p>I've got a few little secrets to tell you...</p>
          <span>Open a heart and read what's inside ♡</span>
        </motion.div>

        <motion.div
          className="personal-card-grid"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
        >
          {personalReasons.map((reason, index) => (
            <motion.button
              type="button"
              key={reason.title}
              className={`personal-note-card note-style-${index % 4}`}
              initial={{
                opacity: 0,
                y: 40,
                rotate: index % 2 === 0 ? -7 : 7,
                scale: 0.85,
              }}
              animate={{
                opacity: 1,
                y: 0,
                rotate: 0,
                scale: 1,
              }}
              transition={{
                duration: 0.65,
                delay: index * 0.1,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{
                y: -12,
                rotate: index % 2 === 0 ? -3 : 3,
                scale: 1.04,
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedReason(index)}
            >
              <div className="note-top">
                <span className="note-number">
                  LOVE NOTE 0{index + 1}
                </span>
                <motion.span
                  className="note-heart"
                  whileHover={{ scale: 1.3, rotate: 15 }}
                >
                  <Heart size={19} fill="currentColor" />
                </motion.span>
              </div>

              <motion.div
                className="note-emoji"
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 2.5 + index % 3,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
              >
                {reason.emoji}
              </motion.div>

              <h3>{reason.title}</h3>

              <p className="note-hint">
                A little something from my heart
              </p>

              <div className="note-bottom">
                <span>Open my heart</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight size={16} />
                </motion.span>
              </div>

              <div className="note-decoration">♡</div>
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="reasons-footer"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Heart size={16} fill="currentColor" />
          <p>And honestly, this list could go on forever...</p>
          <Heart size={16} fill="currentColor" />
        </motion.div>
      </>
    ) : (
      <AnimatePresence mode="wait">
        <motion.div
          className="personal-note-reveal"
          key={selectedReason}
          initial={{
            opacity: 0,
            scale: 0.8,
            y: 45,
            rotateX: 15,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            rotateX: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.85,
            y: 30,
          }}
          transition={{
            duration: 0.65,
            type: "spring",
            stiffness: 100,
          }}
        >
          <motion.div
            className="reveal-heart"
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 180,
            }}
          >
            <span>{personalReasons[selectedReason].emoji}</span>
          </motion.div>

          <p className="reveal-eyebrow">
            ✦ A NOTE STRAIGHT FROM MY HEART ✦
          </p>

          <h3>{personalReasons[selectedReason].title}</h3>

          <div className="reveal-divider">
            <span />
            <Heart size={14} fill="currentColor" />
            <span />
          </div>

          <motion.p
            className="reveal-message"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            {personalReasons[selectedReason].text}
          </motion.p>

          <motion.div
            className="reveal-signature"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <span>With all my heart, always</span>
            <Heart size={18} fill="currentColor" />
          </motion.div>

          <div className="reveal-actions">
            <button
              className="secondary"
              onClick={() => setSelectedReason(null)}
            >
              <ArrowLeft size={15} />
              All my reasons
            </button>

            {selectedReason < personalReasons.length - 1 && (
              <button
                className="primary"
                onClick={() => setSelectedReason(v => v! + 1)}
              >
                Next love note
                <ArrowRight size={15} />
              </button>
            )}
          </div>

          <div className="reveal-progress">
            {personalReasons.map((_, i) => (
              <span
                key={i}
                className={i === selectedReason ? "active" : ""}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    )}
  </section>
)}

          {page === "letter" && <><Heading eyebrow="A LETTER FROM MY HEART" title="Words I Wish I Could Say" sub="A little something, written just for you." /><div className="paper"><div className="decoration">✧　♡　✧</div><h3>My Dearest Love,</h3><p>I wish I could be next to you today, see your beautiful smile, and make this birthday unforgettable.</p><p>Until we can celebrate together, I wanted to create something that reminds you that you're always in my thoughts.</p>{letterOpen ? <><p>Thank you for being my happiness, my favourite person, and my little piece of magic. I cannot wait for all the memories still waiting for us.</p><p className="sign">Forever yours, ❤️</p></> : <button className="paper-button" onClick={() => setLetterOpen(true)}>Read the rest of my letter <ArrowRight size={14} /></button>}</div></>}
          {page === "future" && <>
            <Heading eyebrow="THE LIFE I LOOK FORWARD TO" title="Our Future, Together" sub="A few simple moments I dream of sharing with you." />
            {selectedFuture === null ? (
              <div className="future-card-grid">
                {futurePlans.map((plan, index) => (
                  <motion.button key={plan.title} className="future-plan-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ y: -5 }} whileTap={{ scale: 0.98 }} onClick={() => setSelectedFuture(index)}>
                    <span className="future-plan-emoji">{plan.emoji}</span>
                    <strong>{plan.title}</strong>
                    <small>{plan.subtitle}</small>
                    <span className="personal-note-open">A little dream of ours <ArrowRight size={13} /></span>
                  </motion.button>
                ))}
              </div>
            ) : (
              <motion.div className="future-plan-reveal" key={selectedFuture} initial={{ opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
                <span className="future-plan-emoji">{futurePlans[selectedFuture].emoji}</span>
                <p className="eyebrow">SOMETHING I LOOK FORWARD TO</p>
                <h3>{futurePlans[selectedFuture].title}</h3>
                <p className="future-plan-subtitle">{futurePlans[selectedFuture].subtitle}</p>
                <p>{futurePlans[selectedFuture].text}</p>
                <button className="primary" onClick={() => setSelectedFuture(null)}><ArrowLeft size={15} /> Back to our dreams</button>
              </motion.div>
            )}
          </>}
          
          {page === "envelopes" && <><Heading eyebrow="THREE LITTLE SECRETS" title="Choose Your Letter" sub="Each envelope holds a different kind of love." />{envelope === null ? <div className="envelopes">{envelopes.map((e, i) => <button key={e.title} onClick={() => { setEnvelope(i); setEnvelopeOpen(false); }}><span>✉</span><div><b>{e.title}</b><small>{e.sub}</small></div><ChevronRight /></button>)}</div> : <div className="paper envelope-paper"><div className="decoration">{envelopes[envelope].emoji}</div><h3>{envelopes[envelope].title}</h3>{envelopeOpen ? <p>{envelopes[envelope].message}</p> : <><p>There's a little message inside, waiting just for you.</p><button className="paper-button" onClick={() => setEnvelopeOpen(true)}>Open your letter <Heart size={14} /></button></>}<button className="text-button" onClick={() => setEnvelope(null)}>← Choose another envelope</button></div>}</>}
          

{page === "gallery" && (
  <>
    <Heading
      eyebrow="MY FAVOURITE COLLECTION"
      title="A Gallery of You ❤️"
      sub="A thousand pictures, a million feelings, and one person who means everything."
    />

    <motion.div
      className="gallery-grid"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.12,
          },
        },
      }}
    >
      {galleryPhotos.map((photo, i) => (
        <motion.div
          key={i}
          className={`gallery-card ${photo.size || ""}`}
          variants={{
            hidden: { opacity: 0, y: 35, scale: 0.94 },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.6 },
            },
          }}
          whileHover={{
            y: -8,
            rotate: i % 2 === 0 ? -1 : 1,
            scale: 1.02,
          }}
          onClick={() => setSelectedPhoto(photo)}
        >
          <div className="gallery-image-wrap">
            <img src={photo.image} alt={photo.caption} />

            <div className="gallery-overlay">
              <Heart size={25} fill="white" />
            </div>
          </div>

          <div className="gallery-caption">
            <span>♡</span>
            {photo.caption}
          </div>
        </motion.div>
      ))}
    </motion.div>

    <motion.div
      className="gallery-footer"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3, repeat: Infinity }}
    >
      <Heart size={16} fill="currentColor" />
      <p>Every picture reminds me how lucky I am to have you.</p>
      <Heart size={16} fill="currentColor" />
    </motion.div>

    <AnimatePresence>
      {selectedPhoto && (
        <motion.div
          className="gallery-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="gallery-close"
            onClick={() => setSelectedPhoto(null)}
          >
            <X size={22} />
          </button>

          <motion.div
            className="gallery-preview"
            initial={{ scale: 0.8, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.caption}
            />
            <p>
              <Heart size={15} fill="currentColor" />
              {selectedPhoto.caption}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  </>
)}


{page === "puzzle" && (
  <section className="love-puzzle">
    <div className="puzzle-glow puzzle-glow-one" />
    <div className="puzzle-glow puzzle-glow-two" />

    <Heading
      eyebrow="A LITTLE CHALLENGE FOR YOU"
      title="Can You Solve Our Love Story? ❤️"
      sub="Put the pieces together to reveal a little memory of us."
    />

    <div className="puzzle-intro">
      <motion.div
        className="puzzle-heart"
        animate={{ scale: [1, 1.12, 1], rotate: [0, 8, -8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        <Heart fill="currentColor" size={30} />
      </motion.div>

      <h3>A little game, made with lots of love</h3>
      <p>
        Every piece has its place, just like you have yours in my heart.
        Put our picture back together!
      </p>
    </div>

    <div className="puzzle-game-card">
      <div className="puzzle-game-header">
        <div>
          <span className="puzzle-label">OUR LITTLE GAME</span>
          <h3>Piece by Piece ❤️</h3>
        </div>

        <div className="puzzle-status-icon">
          <Puzzle size={23} />
        </div>
      </div>

      <div className="puzzle-stats">
        <div className="puzzle-stat">
          <span>MOVES</span>
          <strong>{puzzleMoves}</strong>
        </div>

        <div className="puzzle-stat">
          <span>TIME</span>
          <strong>{formatTime(puzzleTime)}</strong>
        </div>

        <div className="puzzle-stat">
          <span>PIECES</span>
          <strong>{puzzleWon ? "9/9" : `${puzzleBoard.filter((tile) => tile !== 8).length}/8`}</strong>
        </div>
      </div>

      {!puzzleStarted ? (
        <div className="puzzle-start-screen">
          <img src={puzzleImage} alt="Our special memory" />

          <p>
            Ready to put our special memory back together?
          </p>

          <motion.button
            className="puzzle-primary-btn"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={startPuzzle}
          >
            <Puzzle size={17} />
            Start the puzzle
          </motion.button>
        </div>
      ) : (
        <>
          <div className="puzzle-instruction">
            <span>✨</span>
            Tap a tile next to the empty space to move it.
          </div>

          <div className="puzzle-board">
            {puzzleBoard.map((tile, index) => (
              <motion.button
                key={tile}
                layout
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 27,
                }}
                className={`puzzle-tile ${tile === 8 ? "empty-tile" : ""}`}
                onClick={() => moveTile(index)}
                disabled={tile === 8 || puzzleWon}
                style={
                  tile !== 8
                    ? {
                        backgroundImage: `url(${puzzleImage})`,
                        backgroundPosition: `${(tile % 3) * 50}% ${Math.floor(tile / 3) * 50}%`,
                      }
                    : undefined
                }
                aria-label={
                  tile === 8 ? "Empty space" : `Move puzzle piece ${tile + 1}`
                }
                whileTap={tile !== 8 ? { scale: 0.94 } : undefined}
              >
                {tile === 8 && <Heart size={23} />}
              </motion.button>
            ))}
          </div>

          <div className="puzzle-actions">
            <button
              className="puzzle-secondary-btn"
              onClick={() => setShowHint((value) => !value)}
            >
              <Lightbulb size={16} />
              {showHint ? "Hide hint" : "Show hint"}
            </button>

            <button
              className="puzzle-secondary-btn"
              onClick={startPuzzle}
            >
              <RefreshCw size={16} />
              Restart
            </button>
          </div>

          <AnimatePresence>
            {showHint && (
              <motion.div
                className="puzzle-hint"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <span>💗 Your little hint</span>
                <img src={puzzleImage} alt="Puzzle solution preview" />
                <small>This is the picture you're trying to reveal.</small>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {puzzleWon && (
              <motion.div
                className="puzzle-success"
                initial={{ opacity: 0, y: 25, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 150 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Trophy size={38} />
                </motion.div>

                <h3>You did it, my love! ❤️</h3>

                <p>
                  You put all the pieces together, just like you complete
                  my little world. Every piece of my heart belongs to you.
                </p>

                <div className="puzzle-win-stats">
                  <span>{puzzleMoves} moves</span>
                  <span>{formatTime(puzzleTime)}</span>
                </div>

                <p className="puzzle-final-message">
                  The best part of my life isn't a puzzle...
                  <br />
                  It's having you in it. 💕
                </p>

                <button
                  className="puzzle-primary-btn"
                  onClick={startPuzzle}
                >
                  <RefreshCw size={16} />
                  Play again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>

    <p className="puzzle-footer">
      Made with every little piece of my heart <Heart size={13} fill="currentColor" />
    </p>
  </section>
)}


          
          
{page === "video" && (
  <>
    <Heading
      eyebrow="A LITTLE PIECE OF ME"
      title="A Message From Me"
      sub="A birthday wish, recorded with all my love."
    />

    <div className="video-panel">
      <div className="birthday-video">
        <video
          controls
          playsInline
          preload="metadata"
          poster="/image/video-cover.jpg"
        >
          <source
            src="/video/bdaywish.mp4"
            type="video/mp4"
          />
          Your browser does not support video playback.
        </video>
      </div>
    </div>

    <p className="video-caption">
      Just a little message for my favourite person. ❤️
    </p>
  </>
)}

        </motion.div>}
      </AnimatePresence>
      <footer>MADE WITH LOVE · JUST FOR YOU<p>Somewhere between the stars, it's always us. ✨</p></footer>
    </div>}
  </main>;
}
function Heading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) { return <div className="heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><p>{sub}</p></div>; }