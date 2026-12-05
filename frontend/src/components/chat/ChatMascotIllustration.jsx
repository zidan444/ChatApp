import React, { useMemo } from "react";

// 64x64 16-bit pixel-art sprite:
// Cute pastel cat wearing oversized pink headphones lounging on a fluffy cloud
// with crescent moon, heart speech bubble, floating heart & stars.
const PIXEL_ROWS = [
  "................................................................",
  "................................................................",
  ".........KKKK...................................................",
  ".......KKGGGGKK.............................KKKKKKKKKKKK........",
  "......KGGGGGGYYK...........................KCCCCCCCCCCCCK.......",
  ".....KGGGKKKYYYK..........................KCCCCCCCCCCCCCCK......",
  ".....KGGK...KYYK.......Y..................KCCKKCCCCCCKKCCK......",
  "....KGGK.....KK.......YYY.................KCPPHKCCCCKPPPHK......",
  "....KGGK...............Y..................KCPPPHKKKKPPPHPK......",
  "....KGGK..................................KCPPPPPPPPPPPDPK......",
  ".....KGGK.................................KCCPPPPPPPPPPDCK......",
  ".....KGGKK...KK............................KCCPPPPPPPPDCK.......",
  "......KGGKKKKYYK............................KCCCPPPPPDCK........",
  ".......KKYYYYYKK...........KKKKKKKKKK........KKCCPPPDCKK........",
  ".........KKKKK.........KKKKBBBBBBBBBBKKKK......KCCKCK...........",
  ".....................KKBBBBHHHHHHHHHHBBBBKK....KCK..............",
  "....................KBBHHHHHHHHHHHHHHHHHHBBK...KK...............",
  "...................KBHHKKKKKKKKKKKKKKKKKKHHBK...................",
  ".............KKK..KBHKKWWWWWWWWWWWWWWWWWWKKHBK..KKK.............",
  "............KWWWK.KBKWWLLLLLLLLLLLLLLLLLLWWKBK.KWWWK............",
  "...........KWPPPWKBBKWWLLLLWWWWWWWWWWLLLLWWKBBKWPPPWK...........",
  "..........KWPPPPWKBBKWWWWWWWWWWWWWWWWWWWWWWKBBKWPPPPWK..........",
  "..........KWPPPWWKBBKWWWWWWWWWWWWWWWWWWWWWWKBBKWPPPWWK..........",
  "........KKKWWWWWKKBBKWWWWWWWWWWWWWWWWWWWWWWKBBKKWWWWWKKK........",
  ".......KHHHHHHHHKPPPKWWWWWWWWWWWWWWWWWWWWWWKPPPKHHHHHHHHK.......",
  "......KHPPPPPPPHKPPPKWWKKKWWWWWWWWWWWWKKKWWKPPPKHPPPPPPPHK......",
  ".....KHPPBBBBBPPHKPPKWWKLLKWWWWWWWWWWKLLKWWKPPKHPBBBBBBPPHK.....",
  ".....KHPPBHHBBPPHKPPKWWWWWWWWWWWWWWWWWWWWWWKPPKHPBHHBBBPPPHK....",
  ".....KHPPBBBBBPPHKPPKWWPPWWWWWWKKWWWWWWPPWWKPPKHPBBBBBBPPHK.....",
  ".....KHPPPPPPPDPHKPPKWWPPWWWWKWWWWKWWWWPPWWKPPKHPDPPPPPPPPHK....",
  "......KHPPPPPPDPHKPPKWWWWWWKWWKWWKWWKWWWWWWKPPKHPDPPPPPPPPK.....",
  ".......KDDDDDDDDKPPPKWWWWWWWWWWWWWWWWWWWWWWKPPPKDDDDDDDDKK......",
  "........KKKKKKKKKBBBKLLLLWWWWWWWWWWWWWWLLLLKBBBKKKKKKKKK........",
  "..KK.KK............KKLLLLLLWWWWWWWWWWLLLLLLKK............Y......",
  ".KPPKPPK............KKLLLLLLLLLLLLLLLLLLLLKK............YYY.....",
  ".KPPPPPK.............KKWWWWWWWWWWWWWWWWWWKK..............Y......",
  "..KPPPK.............KWWWWWWWWWWWWWWWWWWWWWWK....................",
  "...KPK.............KWWWWWWWWWWWWWWWWWWWWWWWWK...KKK.............",
  "....K.............KWWWWWWWWWWWWWWWWWWWWWWWWWWK.KWWWK............",
  "..................KWWWWWWKKWWWWWWWWWWKKWWWWWWKKWWWWK............",
  "...........KKKKKKKWWWWWWWKKWWWWWWWWWWKKWWWWWWWWWWWK.............",
  ".........KKWWWWWWWKKKKWWWWWWWWWWWWWWWWWWWWWWWWWWKK..............",
  ".......KKWWWWWWWWWWWWWKKKKKKKKKKKKKKKKKKKKKKKKKK................",
  "......KWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWKK..............",
  ".....KWWWWWWWWWWWWLLLLLLLLWWWWWWWWWWLLLLLLLLWWWWWWKK............",
  "....KWWWWWWWWWWLLLLLLLLLLLLLLWWWWLLLLLLLLLLLLLLWWWWWK...........",
  "...KWWWWWWWWWLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLWWWWWK..........",
  "..KWWWWWWWWLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLWWWWWK.........",
  "..KWWWWWWWLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLWWWWK.........",
  "..KLLLLLLVVVVVVVVVVLLLLLLLLLLLLLLLLLLLLLLVVVVVVVVVLLLLK.........",
  "...KLLLVVVVVVVVVVVVVVVLLLLLLLLLLLLLLLLVVVVVVVVVVVVVVVK..........",
  "....KKKVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVKKK...........",
  ".......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..............",
  "................................................................",
  "................................................................",
  "..........Y.......................................KK.KK.........",
  ".........YYY.....................................KPPKPPK........",
  "..........Y......................................KPPPPPK........",
  "..................................................KPPPK.........",
  "...................................................KPK..........",
  "....................................................K...........",
  "................................................................",
  "................................................................",
  "................................................................",
];

const LIGHT_PALETTE = {
  K: "#30243D",
  W: "#FFF9FD",
  L: "#E3D6FF",
  V: "#B59DF0",
  P: "#F8A5D8",
  D: "#E06BB8",
  H: "#FFE2F3",
  Y: "#F9D58C",
  G: "#FFF0CE",
  B: "#A9C4F5",
  C: "#FFFFFF",
};

const DARK_PALETTE = {
  K: "#151026",
  W: "#D9CDFF",
  L: "#6F57A6",
  V: "#3E2D66",
  P: "#F08BCB",
  D: "#B96FCF",
  H: "#FCEBFF",
  Y: "#B9A0FF",
  G: "#F5ECFF",
  B: "#819FEF",
  C: "#2B2246",
};

const ChatMascotIllustration = ({ isDark = false, className = "" }) => {
  const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;

  // Group horizontal runs of identical pixels per row to keep SVG lightweight
  const rects = useMemo(() => {
    const out = [];
    PIXEL_ROWS.forEach((row, y) => {
      let x = 0;
      while (x < row.length) {
        const ch = row[x];
        if (ch === ".") {
          x += 1;
          continue;
        }
        let run = 1;
        while (x + run < row.length && row[x + run] === ch) {
          run += 1;
        }
        out.push({ x, y, w: run, ch });
        x += run;
      }
    });
    return out;
  }, []);

  return (
    <svg
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label="Cute pixel-art pastel cat with headphones on a cloud"
    >
      {rects.map((r, idx) => (
        <rect
          key={idx}
          x={r.x}
          y={r.y}
          width={r.w}
          height={1}
          fill={palette[r.ch] || "#FFFFFF"}
        />
      ))}
    </svg>
  );
};

export default ChatMascotIllustration;
