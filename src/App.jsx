import React, { useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import ImageBox from "./components/ImageBox";
import SelectionBox from "./components/SelectionBox";
import {
  clickCrispy,
  clickMouse,
  clickPerc,
  clickShutter,
  clickSoftShutter,
} from "./assets";

const INITIAL_IMAGES = {
  1: null,
  2: null,
  3: null,
  4: null,
  5: null,
  6: null,
  7: null,
  8: null,
};

export default function App() {
  const [images, setImages] = useState(INITIAL_IMAGES);

  const [A, setA] = useState(null);
  const [B, setB] = useState(null);
  const [C, setC] = useState(null);
  const [D, setD] = useState(null);
  const [E, setE] = useState(null);
  const [F, setF] = useState(null);
  const [W, setW] = useState(null);

  const allUploaded = useMemo(() => {
    return Object.values(images).every(Boolean);
  }, [images]);

  const uploadImage = (key, value) => {
    setImages((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
    });
  };

  const sounds = [
    clickCrispy,
    clickMouse,
    clickPerc,
    clickShutter,
    clickSoftShutter,
  ];
  const soundIndex = useRef(0);
  const audioRefs = useRef(sounds.map((src) => new Audio(src)));
  const lastIndexRef = useRef(-1);

  const playSound = () => {
    let randomIndex;

    do {
      randomIndex = Math.floor(Math.random() * sounds.length);
    } while (randomIndex === lastIndexRef.current && sounds.length > 1);

    lastIndexRef.current = randomIndex;

    const audio = new Audio(sounds[randomIndex]);
    audio.currentTime = 0;
    audio.play().catch((err) => console.log("Audio error:", err));
  };

  const selectWinner = (target, value) => {
    target(value);

    playSound();

    if (target === setW) {
      triggerConfetti();
    }
  };

  return (
    <div className="app">
      <svg className="connections">
        {/* 1 -> A */}
        {/* <path d="M140 110 L220 110 L220 180" /> */}
        <path d="M160 130 L380 130 L380 180" />

        {/* 2 -> A */}
        <path d="M160 320 L380 320 L380 220" />

        {/* A -> E */}
        <path d="M390 230 L480 230 L480 430" />

        {/* 3 -> B */}
        <path d="M160 580 L380 580 L380 720" />

        {/* 4 -> B */}
        <path d="M160 770 L380 770 L380 720" />

        {/* B -> E */}
        <path d="M390 670 L480 670 L480 520" />

        {/* 5 -> C */}
        <path d="M900 130 L740 130 L740 180" />

        {/* 6 -> C */}
        <path d="M900 320 740 320 740 220" />

        {/* C -> F */}
        <path d="M700 230 L650 230 L650 430" />

        {/* 7 -> D */}
        <path d="M900 580 740 580 740 720" />

        {/* 8 -> D */}
        <path d="M900 770 L740 770 L740 720" />

        {/* D -> F */}
        <path d="M700 670 L650 670 L650 430" />
      </svg>
      <div className="tournament-grid">
        <div className="column left-column">
          <article>
            <ImageBox
              label="1"
              image={images[1]}
              onUpload={(img) => uploadImage(1, img)}
              active={allUploaded && !A}
              onClick={() => selectWinner(setA, images[1])}
            />

            <ImageBox
              label="2"
              image={images[2]}
              onUpload={(img) => uploadImage(2, img)}
              active={allUploaded && !A}
              onClick={() => selectWinner(setA, images[2])}
            />
          </article>
          <article>
            <ImageBox
              label="3"
              image={images[3]}
              onUpload={(img) => uploadImage(3, img)}
              active={allUploaded && A && !B}
              onClick={() => selectWinner(setB, images[3])}
            />

            <ImageBox
              label="4"
              image={images[4]}
              onUpload={(img) => uploadImage(4, img)}
              active={allUploaded && A && !B}
              onClick={() => selectWinner(setB, images[4])}
            />
          </article>
        </div>
        <div className="left-quarter-final">
          <SelectionBox
            label="1/2"
            image={A}
            active={A && B && !E && C && D}
            onClick={() => A && selectWinner(setE, A)}
          />
          <SelectionBox
            label="B"
            image={B}
            active={A && B && !E && C && D}
            onClick={() => B && selectWinner(setE, B)}
          />
        </div>
        <div className="left-semi-final">
          <SelectionBox
            label="E"
            image={E}
            active={E && F && !W}
            onClick={() => E && selectWinner(setW, E)}
          />
        </div>
        <div className="center-column">
          <SelectionBox label="W" image={W} active={false} />
        </div>
        <div className="right-semi-final">
          <SelectionBox
            label="F"
            image={F}
            active={E && F && !W}
            onClick={() => F && selectWinner(setW, F)}
          />
        </div>
        <div className="right-quarter-final">
          <SelectionBox
            label="C"
            image={C}
            active={C && D && !F && E}
            onClick={() => C && selectWinner(setF, C)}
          />
          <SelectionBox
            label="D"
            image={D}
            active={C && D && !F && E}
            onClick={() => D && selectWinner(setF, D)}
          />
        </div>
        <div className="column right-column">
          <article>
            <ImageBox
              label="5"
              image={images[5]}
              onUpload={(img) => uploadImage(5, img)}
              active={allUploaded && B && !C}
              onClick={() => selectWinner(setC, images[5])}
            />

            <ImageBox
              label="6"
              image={images[6]}
              onUpload={(img) => uploadImage(6, img)}
              active={allUploaded && B && !C}
              onClick={() => selectWinner(setC, images[6])}
            />
          </article>
          <article>
            <ImageBox
              label="7"
              image={images[7]}
              onUpload={(img) => uploadImage(7, img)}
              active={allUploaded && C && !D}
              onClick={() => selectWinner(setD, images[7])}
            />

            <ImageBox
              label="8"
              image={images[8]}
              onUpload={(img) => uploadImage(8, img)}
              active={allUploaded && C && !D}
              onClick={() => selectWinner(setD, images[8])}
            />
          </article>
        </div>
      </div>
    </div>
  );
}
