'use client';

import { Button } from '@/components/ui/button';
import { useEffect, useMemo, useRef, useState } from 'react';

type Card = {
  uid: number;
  pairId: number;
  name: string;
  img: string;
};

const CARD_BACK = 'https://balatrowiki.org/images/thumb/Joker.png/80px-Joker.png?7edba';

const PAIRS: Array<{ name: string; img: string }> = [
  {
    name: 'Egg',
    img: 'https://balatrowiki.org/images/thumb/Egg.png/80px-Egg.png?a944d',
  },
  {
    name: 'Blueprint',
    img: 'https://balatrowiki.org/images/thumb/Blueprint.png/80px-Blueprint.png?1314d',
  },
  {
    name: 'To the Moon',
    img: 'https://balatrowiki.org/images/thumb/To_the_Moon.png/75px-To_the_Moon.png?8a903',
  },
  {
    name: 'Smiley Face',
    img: 'https://balatrowiki.org/images/thumb/Smiley_Face.png/80px-Smiley_Face.png?78ae0',
  },
  {
    name: 'Burnt Joker',
    img: 'https://balatrowiki.org/images/thumb/Burnt_Joker.png/80px-Burnt_Joker.png?445f6',
  },
  { name: 'Canio', img: 'https://balatrowiki.org/images/thumb/Canio.png/80px-Canio.png?afd92' },
];

function shuffle<T>(arr: T[]) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Page() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<Record<number, boolean>>({});
  const [attempts, setAttempts] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120); // seconds
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState<null | { won: boolean; message: string }>(null);
  const disableRef = useRef(false);

  // create deck once
  useEffect(() => {
    resetGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function buildDeck() {
    const deck: Card[] = [];
    PAIRS.forEach((p, idx) => {
      deck.push({ uid: idx * 2, pairId: idx, name: p.name, img: p.img });
      deck.push({ uid: idx * 2 + 1, pairId: idx, name: p.name, img: p.img });
    });
    return shuffle(deck);
  }

  function resetGame() {
    setCards(buildDeck());
    setFlipped([]);
    setMatched({});
    setAttempts(0);
    setTimeLeft(120);
    setRunning(false);
    setGameOver(null);
    disableRef.current = false;
  }

  // timer
  useEffect(() => {
    if (!running) return;
    if (gameOver) return;
    const t = setInterval(() => {
      setTimeLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          finishGame(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, gameOver]);

  function finishGame(won: boolean, matchedPairsOverride?: number) {
    const matchedPairs =
      typeof matchedPairsOverride === 'number'
        ? matchedPairsOverride
        : Math.floor(Object.values(matched).filter(Boolean).length / 2);
    if (won) {
      setGameOver({
        won: true,
        message: `¡Emparejaste ${matchedPairs} de 6 pares en ${formatTime(
          120 - timeLeft
        )} y ${attempts} intentos!`,
      });
    } else {
      setGameOver({ won: false, message: `Se emparejaron ${matchedPairs} de 6 pares.` });
    }
    setRunning(false);
    disableRef.current = true;
  }

  function formatTime(sec: number) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  const firstFlippedName = useMemo(() => {
    if (flipped.length === 0) return '';
    const c = cards.find((x) => x.uid === flipped[0]);
    return c ? c.name : '';
  }, [flipped, cards]);

  const secondFlippedName = useMemo(() => {
    if (flipped.length < 2) return '';
    const c = cards.find((x) => x.uid === flipped[1]);
    return c ? c.name : '';
  }, [flipped, cards]);

  function onCardClick(uid: number) {
    if (disableRef.current) return;
    if (flipped.includes(uid)) return;
    if (matched[uid]) return;

    // start timer on first move
    if (!running) setRunning(true);

    const next = [...flipped, uid];
    setFlipped(next);

    if (next.length === 2) {
      setAttempts((a) => a + 1);
      disableRef.current = true;
      const c1 = cards.find((c) => c.uid === next[0])!;
      const c2 = cards.find((c) => c.uid === next[1])!;
      if (c1.pairId === c2.pairId) {
        // match
        setTimeout(() => {
          setMatched((m) => {
            const next = { ...m, [c1.uid]: true, [c2.uid]: true };
            // compute matched pairs from the new state
            const matchedPairs = Math.floor(Object.values(next).filter(Boolean).length / 2);
            // clear flipped and re-enable
            setFlipped([]);
            disableRef.current = false;
            if (matchedPairs === PAIRS.length) {
              finishGame(true, matchedPairs);
            }
            return next;
          });
        }, 500);
      } else {
        // not match
        setTimeout(() => {
          setFlipped([]);
          disableRef.current = false;
        }, 800);
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 ">
      <div className="w-full max-w-4xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm">Tiempo</div>
            <div className="text-2xl font-semibold">{formatTime(timeLeft)}</div>
          </div>

          <div className="text-center">
            <div className="text-sm">Intentos</div>
            <div className="text-2xl font-semibold">{attempts}</div>
          </div>

          <div className="text-right">
            <div className="text-sm">Emparejados</div>
            <div className="text-2xl font-semibold">
              {Object.values(matched).filter(Boolean).length / 2}/6
            </div>
          </div>
        </div>

        <div className="mb-4">
          {/* Name display */}
          <div className="text-center text-lg">
            {flipped.length === 0 && <span className="font-bold">Voltea una carta</span>}
            {flipped.length === 1 && <span className="font-medium">{firstFlippedName} x ...</span>}
            {flipped.length === 2 && (
              <span
                className={`font-medium ${
                  firstFlippedName === secondFlippedName ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {firstFlippedName} x {secondFlippedName}
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 justify-center">
          {cards.map((card) => {
            const isFlipped = flipped.includes(card.uid) || !!matched[card.uid];
            return (
              <button
                key={card.uid}
                onClick={() => onCardClick(card.uid)}
                className="w-full h-36 flex items-center justify-center bg-transparent p-0"
                aria-label={`Card ${card.name}`}
              >
                <div className="relative w-28 h-28" style={{ perspective: 1000 }}>
                  <div
                    className="absolute inset-0 w-full h-full"
                    style={{
                      transformStyle: 'preserve-3d',
                      transition: 'transform 600ms',
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                    }}
                  >
                    {/* Back face (visible when not flipped) */}
                    <img
                      src={CARD_BACK}
                      alt="back"
                      draggable={false}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(0deg)'
                      }}
                    />

                    {/* Front face (visible when flipped) */}
                    <img
                      src={card.img}
                      alt={card.name}
                      draggable={false}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)'
                      }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center gap-4">
          <Button className="px-4 py-2 rounded-md" onClick={resetGame}>
            Reiniciar
          </Button>
          <div className="text-sm font-extrabold">Tip: U I O U I U O</div>
        </div>

        {gameOver && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-white text-black rounded-lg p-6 max-w-md text-center">
              <div className="text-xl font-semibold mb-2">
                {gameOver.won ? '¡Ganaste!' : "¡Se acabó el tiempo!"}
              </div>
              <div className="mb-4 text-slate-700">{gameOver.message}</div>
              <div className="flex justify-center gap-3">
                <Button className="px-4 py-2 bg-slate-700 text-white rounded" onClick={resetGame}>
                  De nuevo.
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
