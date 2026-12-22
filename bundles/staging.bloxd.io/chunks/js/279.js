export const id = 279;
export const ids = [278, 279];
export const modules = {
  39069: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI
    });
    var AI = eI(5282),
      XI = eI(1438),
      aI = eI(5322),
      KI = eI(1853),
      SI = eI(1336);

    function fI(II) {
      let {
        text: LI,
        shareLabel: eI
      } = II;
      const {
        t: fI
      } = (0, XI.C)(), [GI, uI] = (0, aI.i)(), yI = void 0 !== eI && (0, aI.e)();
      return (0, SI.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, SI.jsx)("div", {
          className: "CopyTextRowText",
          children: LI
        }), (0, SI.jsx)(KI.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            yI ? (0, aI.g)(LI, {
              useShareSheet: !0,
              onOutcome: II => {
                "copied" === II && uI()
              }
            }) : ((0, AI.f)(LI).catch((II => {
              console.error("Failed to copy text:", II)
            })), uI())
          },
          disabled: GI,
          children: GI ? fI("general:copied") : yI ? eI : fI("general:copy")
        })]
      })
    }
  },
  39402: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      DevPhoneTestOverlay: () => JI
    });
    var AI = eI(73),
      XI = eI(38943),
      aI = eI(858),
      KI = eI(410),
      SI = eI(39069),
      fI = eI(5932),
      GI = eI(1565),
      uI = eI(5965),
      yI = eI(5970),
      TI = eI(1336);
    const HI = "DevPhoneTest";

    function vI() {
      const [II, LI] = (0, AI.useState)((() => {
        if ((0, yI.j)(window.location.hostname, (0, uI.m)())) return window.location.href;
        const II = (0, uI.q)();
        return null !== II ? (0, yI.q)(window.location.href, II) : void 0
      }));
      return (0, AI.useEffect)((() => {
        if (void 0 !== II) return;
        let eI = !0;
        return async function() {
          if ((0, aI.p)(KI.c.localDomain)) return KI.c.localDomain;
          try {
            const II = await fetch(aI.e, {
                cache: "no-store"
              }),
              {
                addresses: LI
              } = await II.json();
            return Array.isArray(LI) && "string" === typeof LI[0] ? LI[0] : null
          } catch (II) {
            return console.warn("The dev server gave no LAN address for the phone link", II), null
          }
        }().then((II => {
          eI && LI((0, yI.k)(window.location.href, II, (0, uI.m)()))
        })), () => {
          eI = !1
        }
      }), [II]), II
    }

    function cI(II) {
      let {
        text: LI
      } = II;
      const {
        data: eI,
        size: aI
      } = (0, AI.useMemo)((() => (0, XI.encode)(LI, {
        ecc: "M",
        border: 4
      })), [LI]), KI = eI.flatMap(((II, LI) => II.map(((II, eI) => II ? `M${eI} ${LI}h1v1h-1z` : "")))).join("");
      return (0, TI.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${aI} ${aI}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": LI,
        children: [(0, TI.jsx)("rect", {
          width: aI,
          height: aI,
          fill: "white"
        }), (0, TI.jsx)("path", {
          d: KI,
          fill: "black"
        })]
      })
    }

    function JI(II) {
      let {
        onDismiss: LI
      } = II;
      const eI = vI(),
        XI = (0, AI.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, fI.f)("skipped"), (0, AI.useEffect)((() => ((0, GI.x)(HI, {
        overridesPause: !0
      }), () => {
        (0, GI.v)(HI)
      })), []);
      return (0, TI.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, TI.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, TI.jsx)("span", {
            onClick: () => {
              const II = performance.now();
              XI.current = {
                run: (0, yI.h)(XI.current.run, XI.current.at, II),
                at: II
              }, XI.current.run >= yI.b && ((0, uI.c)(), LI())
            },
            children: "p"
          }), "hone"]
        }), null === eI && (0, TI.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== eI && void 0 !== eI && (0, TI.jsxs)(TI.Fragment, {
          children: [(0, TI.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, TI.jsx)(cI, {
            text: eI
          }), (0, TI.jsx)(SI.c, {
            text: eI,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  38943: (II, LI, eI) => {
    eI.d(LI, {
      encode: () => NI
    });
    var AI = (II => (II[II.Border = -1] = "Border", II[II.Data = 0] = "Data", II[II.Function = 1] = "Function", II[II.Position = 2] = "Position", II[II.Timing = 3] = "Timing", II[II.Alignment = 4] = "Alignment", II))(AI || {});
    const XI = [1, 0],
      aI = [2, 3],
      KI = [3, 2],
      SI = {
        L: [0, 1],
        M: XI,
        Q: aI,
        H: KI
      },
      fI = /^\d*$/,
      GI = /^[A-Z0-9 $%*+./:-]*$/,
      uI = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      yI = 1,
      TI = 40,
      HI = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      vI = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class cI {
      constructor(II, LI, eI, AI) {
        if (this.version = II, this.ecc = LI, II < yI || II > TI) throw new RangeError("Version value out of range");
        if (AI < -1 || AI > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * II + 17;
        const XI = Array.from({
          length: this.size
        }).fill(!1);
        for (let KI = 0; KI < this.size; KI++) this.modules.push(XI.slice()), this.types.push(XI.map((() => 0)));
        this.drawFunctionPatterns();
        const aI = this.addEccAndInterleave(eI);
        if (this.drawCodewords(aI), -1 === AI) {
          let II = 1e9;
          for (let LI = 0; LI < 8; LI++) {
            this.applyMask(LI), this.drawFormatBits(LI);
            const eI = this.getPenaltyScore();
            eI < II && (AI = LI, II = eI), this.applyMask(LI)
          }
        }
        this.mask = AI, this.applyMask(AI), this.drawFormatBits(AI)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(II, LI) {
        return II >= 0 && II < this.size && LI >= 0 && LI < this.size && this.modules[LI][II]
      }
      drawFunctionPatterns() {
        for (let eI = 0; eI < this.size; eI++) this.setFunctionModule(6, eI, eI % 2 === 0, AI.Timing), this.setFunctionModule(eI, 6, eI % 2 === 0, AI.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const II = this.getAlignmentPatternPositions(),
          LI = II.length;
        for (let eI = 0; eI < LI; eI++)
          for (let AI = 0; AI < LI; AI++) 0 === eI && 0 === AI || 0 === eI && AI === LI - 1 || eI === LI - 1 && 0 === AI || this.drawAlignmentPattern(II[eI], II[AI]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(II) {
        const LI = this.ecc[1] << 3 | II;
        let eI = LI;
        for (let XI = 0; XI < 10; XI++) eI = eI << 1 ^ 1335 * (eI >>> 9);
        const AI = 21522 ^ (LI << 10 | eI);
        for (let XI = 0; XI <= 5; XI++) this.setFunctionModule(8, XI, BI(AI, XI));
        this.setFunctionModule(8, 7, BI(AI, 6)), this.setFunctionModule(8, 8, BI(AI, 7)), this.setFunctionModule(7, 8, BI(AI, 8));
        for (let XI = 9; XI < 15; XI++) this.setFunctionModule(14 - XI, 8, BI(AI, XI));
        for (let XI = 0; XI < 8; XI++) this.setFunctionModule(this.size - 1 - XI, 8, BI(AI, XI));
        for (let XI = 8; XI < 15; XI++) this.setFunctionModule(8, this.size - 15 + XI, BI(AI, XI));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let II = this.version;
        for (let eI = 0; eI < 12; eI++) II = II << 1 ^ 7973 * (II >>> 11);
        const LI = this.version << 12 | II;
        for (let eI = 0; eI < 18; eI++) {
          const II = BI(LI, eI),
            AI = this.size - 11 + eI % 3,
            XI = Math.floor(eI / 3);
          this.setFunctionModule(AI, XI, II), this.setFunctionModule(XI, AI, II)
        }
      }
      drawFinderPattern(II, LI) {
        for (let eI = -4; eI <= 4; eI++)
          for (let XI = -4; XI <= 4; XI++) {
            const aI = Math.max(Math.abs(XI), Math.abs(eI)),
              KI = II + XI,
              SI = LI + eI;
            KI >= 0 && KI < this.size && SI >= 0 && SI < this.size && this.setFunctionModule(KI, SI, 2 !== aI && 4 !== aI, AI.Position)
          }
      }
      drawAlignmentPattern(II, LI) {
        for (let eI = -2; eI <= 2; eI++)
          for (let XI = -2; XI <= 2; XI++) this.setFunctionModule(II + XI, LI + eI, 1 !== Math.max(Math.abs(XI), Math.abs(eI)), AI.Alignment)
      }
      setFunctionModule(II, LI, eI) {
        let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AI.Function;
        this.modules[LI][II] = eI, this.types[LI][II] = XI
      }
      addEccAndInterleave(II) {
        const LI = this.version,
          eI = this.ecc;
        if (II.length !== DI(LI, eI)) throw new RangeError("Invalid argument");
        const AI = vI[eI[0]][LI],
          XI = HI[eI[0]][LI],
          aI = Math.floor(nI(LI) / 8),
          KI = AI - aI % AI,
          SI = Math.floor(aI / AI),
          fI = [],
          GI = function(II) {
            if (II < 1 || II > 255) throw new RangeError("Degree out of range");
            const LI = [];
            for (let AI = 0; AI < II - 1; AI++) LI.push(0);
            LI.push(1);
            let eI = 1;
            for (let AI = 0; AI < II; AI++) {
              for (let II = 0; II < LI.length; II++) LI[II] = MI(LI[II], eI), II + 1 < LI.length && (LI[II] ^= LI[II + 1]);
              eI = MI(eI, 2)
            }
            return LI
          }(XI);
        for (let yI = 0, TI = 0; yI < AI; yI++) {
          const LI = II.slice(TI, TI + SI - XI + (yI < KI ? 0 : 1));
          TI += LI.length;
          const eI = OI(LI, GI);
          yI < KI && LI.push(0), fI.push(LI.concat(eI))
        }
        const uI = [];
        for (let yI = 0; yI < fI[0].length; yI++) fI.forEach(((II, LI) => {
          (yI !== SI - XI || LI >= KI) && uI.push(II[yI])
        }));
        return uI
      }
      drawCodewords(II) {
        if (II.length !== Math.floor(nI(this.version) / 8)) throw new RangeError("Invalid argument");
        let LI = 0;
        for (let eI = this.size - 1; eI >= 1; eI -= 2) {
          6 === eI && (eI = 5);
          for (let AI = 0; AI < this.size; AI++)
            for (let XI = 0; XI < 2; XI++) {
              const aI = eI - XI,
                KI = 0 === (eI + 1 & 2) ? this.size - 1 - AI : AI;
              !this.types[KI][aI] && LI < 8 * II.length && (this.modules[KI][aI] = BI(II[LI >>> 3], 7 - (7 & LI)), LI++)
            }
        }
      }
      applyMask(II) {
        if (II < 0 || II > 7) throw new RangeError("Mask value out of range");
        for (let LI = 0; LI < this.size; LI++)
          for (let eI = 0; eI < this.size; eI++) {
            let AI;
            switch (II) {
              case 0:
                AI = (eI + LI) % 2 === 0;
                break;
              case 1:
                AI = LI % 2 === 0;
                break;
              case 2:
                AI = eI % 3 === 0;
                break;
              case 3:
                AI = (eI + LI) % 3 === 0;
                break;
              case 4:
                AI = (Math.floor(eI / 3) + Math.floor(LI / 2)) % 2 === 0;
                break;
              case 5:
                AI = eI * LI % 2 + eI * LI % 3 === 0;
                break;
              case 6:
                AI = (eI * LI % 2 + eI * LI % 3) % 2 === 0;
                break;
              case 7:
                AI = ((eI + LI) % 2 + eI * LI % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[LI][eI] && AI && (this.modules[LI][eI] = !this.modules[LI][eI])
          }
      }
      getPenaltyScore() {
        let II = 0;
        for (let AI = 0; AI < this.size; AI++) {
          let LI = !1,
            eI = 0;
          const XI = [0, 0, 0, 0, 0, 0, 0];
          for (let aI = 0; aI < this.size; aI++) this.modules[AI][aI] === LI ? (eI++, 5 === eI ? II += 3 : eI > 5 && II++) : (this.finderPenaltyAddHistory(eI, XI), LI || (II += 40 * this.finderPenaltyCountPatterns(XI)), LI = this.modules[AI][aI], eI = 1);
          II += 40 * this.finderPenaltyTerminateAndCount(LI, eI, XI)
        }
        for (let AI = 0; AI < this.size; AI++) {
          let LI = !1,
            eI = 0;
          const XI = [0, 0, 0, 0, 0, 0, 0];
          for (let aI = 0; aI < this.size; aI++) this.modules[aI][AI] === LI ? (eI++, 5 === eI ? II += 3 : eI > 5 && II++) : (this.finderPenaltyAddHistory(eI, XI), LI || (II += 40 * this.finderPenaltyCountPatterns(XI)), LI = this.modules[aI][AI], eI = 1);
          II += 40 * this.finderPenaltyTerminateAndCount(LI, eI, XI)
        }
        for (let AI = 0; AI < this.size - 1; AI++)
          for (let LI = 0; LI < this.size - 1; LI++) {
            const eI = this.modules[AI][LI];
            eI === this.modules[AI][LI + 1] && eI === this.modules[AI + 1][LI] && eI === this.modules[AI + 1][LI + 1] && (II += 3)
          }
        let LI = 0;
        for (const AI of this.modules) LI = AI.reduce(((II, LI) => II + (LI ? 1 : 0)), LI);
        const eI = this.size * this.size;
        return II += 10 * (Math.ceil(Math.abs(20 * LI - 10 * eI) / eI) - 1), II
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const II = Math.floor(this.version / 7) + 2,
            LI = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * II - 2)),
            eI = [6];
          for (let AI = this.size - 7; eI.length < II; AI -= LI) eI.splice(1, 0, AI);
          return eI
        }
      }
      finderPenaltyCountPatterns(II) {
        const LI = II[1],
          eI = LI > 0 && II[2] === LI && II[3] === 3 * LI && II[4] === LI && II[5] === LI;
        return (eI && II[0] >= 4 * LI && II[6] >= LI ? 1 : 0) + (eI && II[6] >= 4 * LI && II[0] >= LI ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(II, LI, eI) {
        return II && (this.finderPenaltyAddHistory(LI, eI), LI = 0), LI += this.size, this.finderPenaltyAddHistory(LI, eI), this.finderPenaltyCountPatterns(eI)
      }
      finderPenaltyAddHistory(II, LI) {
        0 === LI[0] && (II += this.size), LI.pop(), LI.unshift(II)
      }
    }

    function JI(II, LI, eI) {
      if (LI < 0 || LI > 31 || II >>> LI !== 0) throw new RangeError("Value out of range");
      for (let AI = LI - 1; AI >= 0; AI--) eI.push(II >>> AI & 1)
    }

    function BI(II, LI) {
      return 0 !== (II >>> LI & 1)
    }
    class hI {
      constructor(II, LI, eI) {
        if (this.mode = II, this.numChars = LI, this.bitData = eI, LI < 0) throw new RangeError("Invalid argument");
        this.bitData = eI.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const pI = [1, 10, 12, 14],
      zI = [2, 9, 11, 13],
      dI = [4, 8, 16, 16];

    function CI(II, LI) {
      return II[Math.floor((LI + 7) / 17) + 1]
    }

    function wI(II) {
      const LI = [];
      for (const eI of II) JI(eI, 8, LI);
      return new hI(dI, II.length, LI)
    }

    function mI(II) {
      if (!sI(II)) throw new RangeError("String contains non-numeric characters");
      const LI = [];
      for (let eI = 0; eI < II.length;) {
        const AI = Math.min(II.length - eI, 3);
        JI(Number.parseInt(II.substring(eI, eI + AI), 10), 3 * AI + 1, LI), eI += AI
      }
      return new hI(pI, II.length, LI)
    }

    function UI(II) {
      if (!WI(II)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const LI = [];
      let eI;
      for (eI = 0; eI + 2 <= II.length; eI += 2) {
        let AI = 45 * uI.indexOf(II.charAt(eI));
        AI += uI.indexOf(II.charAt(eI + 1)), JI(AI, 11, LI)
      }
      return eI < II.length && JI(uI.indexOf(II.charAt(eI)), 6, LI), new hI(zI, II.length, LI)
    }

    function sI(II) {
      return fI.test(II)
    }

    function WI(II) {
      return GI.test(II)
    }

    function FI(II, LI) {
      let eI = 0;
      for (const AI of II) {
        const II = CI(AI.mode, LI);
        if (AI.numChars >= 1 << II) return Number.POSITIVE_INFINITY;
        eI += 4 + II + AI.bitData.length
      }
      return eI
    }

    function lI(II) {
      II = encodeURI(II);
      const LI = [];
      for (let eI = 0; eI < II.length; eI++) "%" !== II.charAt(eI) ? LI.push(II.charCodeAt(eI)) : (LI.push(Number.parseInt(II.substring(eI + 1, eI + 3), 16)), eI += 2);
      return LI
    }

    function nI(II) {
      if (II < yI || II > TI) throw new RangeError("Version number out of range");
      let LI = (16 * II + 128) * II + 64;
      if (II >= 2) {
        const eI = Math.floor(II / 7) + 2;
        LI -= (25 * eI - 10) * eI - 55, II >= 7 && (LI -= 36)
      }
      return LI
    }

    function DI(II, LI) {
      return Math.floor(nI(II) / 8) - HI[LI[0]][II] * vI[LI[0]][II]
    }

    function OI(II, LI) {
      const eI = LI.map((II => 0));
      for (const AI of II) {
        const II = AI ^ eI.shift();
        eI.push(0), LI.forEach(((LI, AI) => eI[AI] ^= MI(LI, II)))
      }
      return eI
    }

    function MI(II, LI) {
      if (II >>> 8 !== 0 || LI >>> 8 !== 0) throw new RangeError("Byte out of range");
      let eI = 0;
      for (let AI = 7; AI >= 0; AI--) eI = eI << 1 ^ 285 * (eI >>> 7), eI ^= (LI >>> AI & 1) * II;
      return eI
    }

    function NI(II, LI) {
      const {
        ecc: eI = "L",
        boostEcc: fI = !1,
        minVersion: GI = 1,
        maxVersion: uI = 40,
        maskPattern: HI = -1,
        border: vI = 1
      } = LI || {}, BI = "string" === typeof II ? "" === (hI = II) ? [] : sI(hI) ? [mI(hI)] : WI(hI) ? [UI(hI)] : [wI(lI(hI))] : Array.isArray(II) ? [wI(II)] : void 0;
      var hI;
      if (!BI) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof II);
      const pI = function(II, LI) {
          let eI, AI, SI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            fI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            GI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            uI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(yI <= SI && SI <= fI && fI <= TI) || GI < -1 || GI > 7) throw new RangeError("Invalid value");
          for (eI = SI;; eI++) {
            const XI = 8 * DI(eI, LI),
              aI = FI(II, eI);
            if (aI <= XI) {
              AI = aI;
              break
            }
            if (eI >= fI) throw new RangeError("Data too long")
          }
          for (const yI of [XI, aI, KI]) uI && AI <= 8 * DI(eI, yI) && (LI = yI);
          const HI = [];
          for (const XI of II) {
            JI(XI.mode[0], 4, HI), JI(XI.numChars, CI(XI.mode, eI), HI);
            for (const II of XI.getData()) HI.push(II)
          }
          const vI = 8 * DI(eI, LI);
          JI(0, Math.min(4, vI - HI.length), HI), JI(0, (8 - HI.length % 8) % 8, HI);
          for (let XI = 236; HI.length < vI; XI ^= 253) JI(XI, 8, HI);
          const BI = Array.from({
            length: Math.ceil(HI.length / 8)
          }, (() => 0));
          return HI.forEach(((II, LI) => BI[LI >>> 3] |= II << 7 - (7 & LI))), new cI(eI, LI, BI, GI)
        }(BI, SI[eI], GI, uI, HI, fI),
        zI = function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!LI) return II;
          const {
            size: eI
          } = II, XI = eI + 2 * LI;
          II.size = XI, II.data.forEach((II => {
            for (let eI = 0; eI < LI; eI++) II.unshift(!1), II.push(!1)
          }));
          for (let AI = 0; AI < LI; AI++) II.data.unshift(Array.from({
            length: XI
          }, (II => !1))), II.data.push(Array.from({
            length: XI
          }, (II => !1)));
          const aI = AI.Border;
          II.types.forEach((II => {
            for (let eI = 0; eI < LI; eI++) II.unshift(aI), II.push(aI)
          }));
          for (let AI = 0; AI < LI; AI++) II.types.unshift(Array.from({
            length: XI
          }, (II => aI))), II.types.push(Array.from({
            length: XI
          }, (II => aI)));
          return II
        }({
          version: pI.version,
          maskPattern: pI.mask,
          size: pI.size,
          data: pI.modules,
          types: pI.types
        }, vI);
      return LI?.invert && (zI.data = zI.data.map((II => II.map((II => !II))))), LI?.onEncoded?.(zI), zI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);