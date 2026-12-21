export const id = 268;
export const ids = [267, 268];
export const modules = {
  38681: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE
    });
    var uE = XE(5388),
      OE = XE(1530),
      pE = XE(5421),
      lE = XE(1991),
      UE = XE(1412);

    function DE(EE) {
      let {
        text: mE,
        shareLabel: XE
      } = EE;
      const {
        t: DE
      } = (0, OE.F)(), [qE, CE] = (0, pE.k)(), IE = void 0 !== XE && (0, pE.e)();
      return (0, UE.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, UE.jsx)("div", {
          className: "CopyTextRowText",
          children: mE
        }), (0, UE.jsx)(lE.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            IE ? (0, pE.g)(mE, {
              useShareSheet: !0,
              onOutcome: EE => {
                "copied" === EE && CE()
              }
            }) : ((0, uE.e)(mE).catch((EE => {
              console.error("Failed to copy text:", EE)
            })), CE())
          },
          disabled: qE,
          children: qE ? DE("general:copied") : IE ? XE : DE("general:copy")
        })]
      })
    }
  },
  39082: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      DevPhoneTestOverlay: () => AE
    });
    var uE = XE(86),
      OE = XE(38459),
      pE = XE(902),
      lE = XE(426),
      UE = XE(38681),
      DE = XE(6131),
      qE = XE(1649),
      CE = XE(6169),
      IE = XE(6177),
      cE = XE(1412);
    const LE = "DevPhoneTest";

    function ME() {
      const [EE, mE] = (0, uE.useState)((() => {
        if ((0, IE.g)(window.location.hostname, (0, CE.r)())) return window.location.href;
        const EE = (0, CE.v)();
        return null !== EE ? (0, IE.n)(window.location.href, EE) : void 0
      }));
      return (0, uE.useEffect)((() => {
        if (void 0 !== EE) return;
        let XE = !0;
        return async function() {
          if ((0, pE.m)(lE.b.localDomain)) return lE.b.localDomain;
          try {
            const EE = await fetch(pE.e, {
                cache: "no-store"
              }),
              {
                addresses: mE
              } = await EE.json();
            return Array.isArray(mE) && "string" === typeof mE[0] ? mE[0] : null
          } catch (EE) {
            return console.warn("The dev server gave no LAN address for the phone link", EE), null
          }
        }().then((EE => {
          XE && mE((0, IE.h)(window.location.href, EE, (0, CE.r)()))
        })), () => {
          XE = !1
        }
      }), [EE]), EE
    }

    function eE(EE) {
      let {
        text: mE
      } = EE;
      const {
        data: XE,
        size: pE
      } = (0, uE.useMemo)((() => (0, OE.encode)(mE, {
        ecc: "M",
        border: 4
      })), [mE]), lE = XE.flatMap(((EE, mE) => EE.map(((EE, XE) => EE ? `M${XE} ${mE}h1v1h-1z` : "")))).join("");
      return (0, cE.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${pE} ${pE}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": mE,
        children: [(0, cE.jsx)("rect", {
          width: pE,
          height: pE,
          fill: "white"
        }), (0, cE.jsx)("path", {
          d: lE,
          fill: "black"
        })]
      })
    }

    function AE(EE) {
      let {
        onDismiss: mE
      } = EE;
      const XE = ME(),
        OE = (0, uE.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, DE.g)("skipped"), (0, uE.useEffect)((() => ((0, qE.t)(LE, {
        overridesPause: !0
      }), () => {
        (0, qE.p)(LE)
      })), []);
      return (0, cE.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, cE.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, cE.jsx)("span", {
            onClick: () => {
              const EE = performance.now();
              OE.current = {
                run: (0, IE.f)(OE.current.run, OE.current.at, EE),
                at: EE
              }, OE.current.run >= IE.b && ((0, CE.d)(), mE())
            },
            children: "p"
          }), "hone"]
        }), null === XE && (0, cE.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== XE && void 0 !== XE && (0, cE.jsxs)(cE.Fragment, {
          children: [(0, cE.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, cE.jsx)(eE, {
            text: XE
          }), (0, cE.jsx)(UE.c, {
            text: XE,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  38459: (EE, mE, XE) => {
    XE.d(mE, {
      encode: () => KE
    });
    var uE = (EE => (EE[EE.Border = -1] = "Border", EE[EE.Data = 0] = "Data", EE[EE.Function = 1] = "Function", EE[EE.Position = 2] = "Position", EE[EE.Timing = 3] = "Timing", EE[EE.Alignment = 4] = "Alignment", EE))(uE || {});
    const OE = [1, 0],
      pE = [2, 3],
      lE = [3, 2],
      UE = {
        L: [0, 1],
        M: OE,
        Q: pE,
        H: lE
      },
      DE = /^\d*$/,
      qE = /^[A-Z0-9 $%*+./:-]*$/,
      CE = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      IE = 1,
      cE = 40,
      LE = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      ME = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class eE {
      constructor(EE, mE, XE, uE) {
        if (this.version = EE, this.ecc = mE, EE < IE || EE > cE) throw new RangeError("Version value out of range");
        if (uE < -1 || uE > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * EE + 17;
        const OE = Array.from({
          length: this.size
        }).fill(!1);
        for (let lE = 0; lE < this.size; lE++) this.modules.push(OE.slice()), this.types.push(OE.map((() => 0)));
        this.drawFunctionPatterns();
        const pE = this.addEccAndInterleave(XE);
        if (this.drawCodewords(pE), -1 === uE) {
          let EE = 1e9;
          for (let mE = 0; mE < 8; mE++) {
            this.applyMask(mE), this.drawFormatBits(mE);
            const XE = this.getPenaltyScore();
            XE < EE && (uE = mE, EE = XE), this.applyMask(mE)
          }
        }
        this.mask = uE, this.applyMask(uE), this.drawFormatBits(uE)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(EE, mE) {
        return EE >= 0 && EE < this.size && mE >= 0 && mE < this.size && this.modules[mE][EE]
      }
      drawFunctionPatterns() {
        for (let XE = 0; XE < this.size; XE++) this.setFunctionModule(6, XE, XE % 2 === 0, uE.Timing), this.setFunctionModule(XE, 6, XE % 2 === 0, uE.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const EE = this.getAlignmentPatternPositions(),
          mE = EE.length;
        for (let XE = 0; XE < mE; XE++)
          for (let uE = 0; uE < mE; uE++) 0 === XE && 0 === uE || 0 === XE && uE === mE - 1 || XE === mE - 1 && 0 === uE || this.drawAlignmentPattern(EE[XE], EE[uE]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(EE) {
        const mE = this.ecc[1] << 3 | EE;
        let XE = mE;
        for (let OE = 0; OE < 10; OE++) XE = XE << 1 ^ 1335 * (XE >>> 9);
        const uE = 21522 ^ (mE << 10 | XE);
        for (let OE = 0; OE <= 5; OE++) this.setFunctionModule(8, OE, PE(uE, OE));
        this.setFunctionModule(8, 7, PE(uE, 6)), this.setFunctionModule(8, 8, PE(uE, 7)), this.setFunctionModule(7, 8, PE(uE, 8));
        for (let OE = 9; OE < 15; OE++) this.setFunctionModule(14 - OE, 8, PE(uE, OE));
        for (let OE = 0; OE < 8; OE++) this.setFunctionModule(this.size - 1 - OE, 8, PE(uE, OE));
        for (let OE = 8; OE < 15; OE++) this.setFunctionModule(8, this.size - 15 + OE, PE(uE, OE));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let EE = this.version;
        for (let XE = 0; XE < 12; XE++) EE = EE << 1 ^ 7973 * (EE >>> 11);
        const mE = this.version << 12 | EE;
        for (let XE = 0; XE < 18; XE++) {
          const EE = PE(mE, XE),
            uE = this.size - 11 + XE % 3,
            OE = Math.floor(XE / 3);
          this.setFunctionModule(uE, OE, EE), this.setFunctionModule(OE, uE, EE)
        }
      }
      drawFinderPattern(EE, mE) {
        for (let XE = -4; XE <= 4; XE++)
          for (let OE = -4; OE <= 4; OE++) {
            const pE = Math.max(Math.abs(OE), Math.abs(XE)),
              lE = EE + OE,
              UE = mE + XE;
            lE >= 0 && lE < this.size && UE >= 0 && UE < this.size && this.setFunctionModule(lE, UE, 2 !== pE && 4 !== pE, uE.Position)
          }
      }
      drawAlignmentPattern(EE, mE) {
        for (let XE = -2; XE <= 2; XE++)
          for (let OE = -2; OE <= 2; OE++) this.setFunctionModule(EE + OE, mE + XE, 1 !== Math.max(Math.abs(OE), Math.abs(XE)), uE.Alignment)
      }
      setFunctionModule(EE, mE, XE) {
        let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uE.Function;
        this.modules[mE][EE] = XE, this.types[mE][EE] = OE
      }
      addEccAndInterleave(EE) {
        const mE = this.version,
          XE = this.ecc;
        if (EE.length !== RE(mE, XE)) throw new RangeError("Invalid argument");
        const uE = ME[XE[0]][mE],
          OE = LE[XE[0]][mE],
          pE = Math.floor(sE(mE) / 8),
          lE = uE - pE % uE,
          UE = Math.floor(pE / uE),
          DE = [],
          qE = function(EE) {
            if (EE < 1 || EE > 255) throw new RangeError("Degree out of range");
            const mE = [];
            for (let uE = 0; uE < EE - 1; uE++) mE.push(0);
            mE.push(1);
            let XE = 1;
            for (let uE = 0; uE < EE; uE++) {
              for (let EE = 0; EE < mE.length; EE++) mE[EE] = fE(mE[EE], XE), EE + 1 < mE.length && (mE[EE] ^= mE[EE + 1]);
              XE = fE(XE, 2)
            }
            return mE
          }(OE);
        for (let IE = 0, cE = 0; IE < uE; IE++) {
          const mE = EE.slice(cE, cE + UE - OE + (IE < lE ? 0 : 1));
          cE += mE.length;
          const XE = BE(mE, qE);
          IE < lE && mE.push(0), DE.push(mE.concat(XE))
        }
        const CE = [];
        for (let IE = 0; IE < DE[0].length; IE++) DE.forEach(((EE, mE) => {
          (IE !== UE - OE || mE >= lE) && CE.push(EE[IE])
        }));
        return CE
      }
      drawCodewords(EE) {
        if (EE.length !== Math.floor(sE(this.version) / 8)) throw new RangeError("Invalid argument");
        let mE = 0;
        for (let XE = this.size - 1; XE >= 1; XE -= 2) {
          6 === XE && (XE = 5);
          for (let uE = 0; uE < this.size; uE++)
            for (let OE = 0; OE < 2; OE++) {
              const pE = XE - OE,
                lE = 0 === (XE + 1 & 2) ? this.size - 1 - uE : uE;
              !this.types[lE][pE] && mE < 8 * EE.length && (this.modules[lE][pE] = PE(EE[mE >>> 3], 7 - (7 & mE)), mE++)
            }
        }
      }
      applyMask(EE) {
        if (EE < 0 || EE > 7) throw new RangeError("Mask value out of range");
        for (let mE = 0; mE < this.size; mE++)
          for (let XE = 0; XE < this.size; XE++) {
            let uE;
            switch (EE) {
              case 0:
                uE = (XE + mE) % 2 === 0;
                break;
              case 1:
                uE = mE % 2 === 0;
                break;
              case 2:
                uE = XE % 3 === 0;
                break;
              case 3:
                uE = (XE + mE) % 3 === 0;
                break;
              case 4:
                uE = (Math.floor(XE / 3) + Math.floor(mE / 2)) % 2 === 0;
                break;
              case 5:
                uE = XE * mE % 2 + XE * mE % 3 === 0;
                break;
              case 6:
                uE = (XE * mE % 2 + XE * mE % 3) % 2 === 0;
                break;
              case 7:
                uE = ((XE + mE) % 2 + XE * mE % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[mE][XE] && uE && (this.modules[mE][XE] = !this.modules[mE][XE])
          }
      }
      getPenaltyScore() {
        let EE = 0;
        for (let uE = 0; uE < this.size; uE++) {
          let mE = !1,
            XE = 0;
          const OE = [0, 0, 0, 0, 0, 0, 0];
          for (let pE = 0; pE < this.size; pE++) this.modules[uE][pE] === mE ? (XE++, 5 === XE ? EE += 3 : XE > 5 && EE++) : (this.finderPenaltyAddHistory(XE, OE), mE || (EE += 40 * this.finderPenaltyCountPatterns(OE)), mE = this.modules[uE][pE], XE = 1);
          EE += 40 * this.finderPenaltyTerminateAndCount(mE, XE, OE)
        }
        for (let uE = 0; uE < this.size; uE++) {
          let mE = !1,
            XE = 0;
          const OE = [0, 0, 0, 0, 0, 0, 0];
          for (let pE = 0; pE < this.size; pE++) this.modules[pE][uE] === mE ? (XE++, 5 === XE ? EE += 3 : XE > 5 && EE++) : (this.finderPenaltyAddHistory(XE, OE), mE || (EE += 40 * this.finderPenaltyCountPatterns(OE)), mE = this.modules[pE][uE], XE = 1);
          EE += 40 * this.finderPenaltyTerminateAndCount(mE, XE, OE)
        }
        for (let uE = 0; uE < this.size - 1; uE++)
          for (let mE = 0; mE < this.size - 1; mE++) {
            const XE = this.modules[uE][mE];
            XE === this.modules[uE][mE + 1] && XE === this.modules[uE + 1][mE] && XE === this.modules[uE + 1][mE + 1] && (EE += 3)
          }
        let mE = 0;
        for (const uE of this.modules) mE = uE.reduce(((EE, mE) => EE + (mE ? 1 : 0)), mE);
        const XE = this.size * this.size;
        return EE += 10 * (Math.ceil(Math.abs(20 * mE - 10 * XE) / XE) - 1), EE
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const EE = Math.floor(this.version / 7) + 2,
            mE = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * EE - 2)),
            XE = [6];
          for (let uE = this.size - 7; XE.length < EE; uE -= mE) XE.splice(1, 0, uE);
          return XE
        }
      }
      finderPenaltyCountPatterns(EE) {
        const mE = EE[1],
          XE = mE > 0 && EE[2] === mE && EE[3] === 3 * mE && EE[4] === mE && EE[5] === mE;
        return (XE && EE[0] >= 4 * mE && EE[6] >= mE ? 1 : 0) + (XE && EE[6] >= 4 * mE && EE[0] >= mE ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(EE, mE, XE) {
        return EE && (this.finderPenaltyAddHistory(mE, XE), mE = 0), mE += this.size, this.finderPenaltyAddHistory(mE, XE), this.finderPenaltyCountPatterns(XE)
      }
      finderPenaltyAddHistory(EE, mE) {
        0 === mE[0] && (EE += this.size), mE.pop(), mE.unshift(EE)
      }
    }

    function AE(EE, mE, XE) {
      if (mE < 0 || mE > 31 || EE >>> mE !== 0) throw new RangeError("Value out of range");
      for (let uE = mE - 1; uE >= 0; uE--) XE.push(EE >>> uE & 1)
    }

    function PE(EE, mE) {
      return 0 !== (EE >>> mE & 1)
    }
    class oE {
      constructor(EE, mE, XE) {
        if (this.mode = EE, this.numChars = mE, this.bitData = XE, mE < 0) throw new RangeError("Invalid argument");
        this.bitData = XE.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const JE = [1, 10, 12, 14],
      TE = [2, 9, 11, 13],
      yE = [4, 8, 16, 16];

    function bE(EE, mE) {
      return EE[Math.floor((mE + 7) / 17) + 1]
    }

    function HE(EE) {
      const mE = [];
      for (const XE of EE) AE(XE, 8, mE);
      return new oE(yE, EE.length, mE)
    }

    function hE(EE) {
      if (!zE(EE)) throw new RangeError("String contains non-numeric characters");
      const mE = [];
      for (let XE = 0; XE < EE.length;) {
        const uE = Math.min(EE.length - XE, 3);
        AE(Number.parseInt(EE.substring(XE, XE + uE), 10), 3 * uE + 1, mE), XE += uE
      }
      return new oE(JE, EE.length, mE)
    }

    function jE(EE) {
      if (!QE(EE)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const mE = [];
      let XE;
      for (XE = 0; XE + 2 <= EE.length; XE += 2) {
        let uE = 45 * CE.indexOf(EE.charAt(XE));
        uE += CE.indexOf(EE.charAt(XE + 1)), AE(uE, 11, mE)
      }
      return XE < EE.length && AE(CE.indexOf(EE.charAt(XE)), 6, mE), new oE(TE, EE.length, mE)
    }

    function zE(EE) {
      return DE.test(EE)
    }

    function QE(EE) {
      return qE.test(EE)
    }

    function SE(EE, mE) {
      let XE = 0;
      for (const uE of EE) {
        const EE = bE(uE.mode, mE);
        if (uE.numChars >= 1 << EE) return Number.POSITIVE_INFINITY;
        XE += 4 + EE + uE.bitData.length
      }
      return XE
    }

    function iE(EE) {
      EE = encodeURI(EE);
      const mE = [];
      for (let XE = 0; XE < EE.length; XE++) "%" !== EE.charAt(XE) ? mE.push(EE.charCodeAt(XE)) : (mE.push(Number.parseInt(EE.substring(XE + 1, XE + 3), 16)), XE += 2);
      return mE
    }

    function sE(EE) {
      if (EE < IE || EE > cE) throw new RangeError("Version number out of range");
      let mE = (16 * EE + 128) * EE + 64;
      if (EE >= 2) {
        const XE = Math.floor(EE / 7) + 2;
        mE -= (25 * XE - 10) * XE - 55, EE >= 7 && (mE -= 36)
      }
      return mE
    }

    function RE(EE, mE) {
      return Math.floor(sE(EE) / 8) - LE[mE[0]][EE] * ME[mE[0]][EE]
    }

    function BE(EE, mE) {
      const XE = mE.map((EE => 0));
      for (const uE of EE) {
        const EE = uE ^ XE.shift();
        XE.push(0), mE.forEach(((mE, uE) => XE[uE] ^= fE(mE, EE)))
      }
      return XE
    }

    function fE(EE, mE) {
      if (EE >>> 8 !== 0 || mE >>> 8 !== 0) throw new RangeError("Byte out of range");
      let XE = 0;
      for (let uE = 7; uE >= 0; uE--) XE = XE << 1 ^ 285 * (XE >>> 7), XE ^= (mE >>> uE & 1) * EE;
      return XE
    }

    function KE(EE, mE) {
      const {
        ecc: XE = "L",
        boostEcc: DE = !1,
        minVersion: qE = 1,
        maxVersion: CE = 40,
        maskPattern: LE = -1,
        border: ME = 1
      } = mE || {}, PE = "string" === typeof EE ? "" === (oE = EE) ? [] : zE(oE) ? [hE(oE)] : QE(oE) ? [jE(oE)] : [HE(iE(oE))] : Array.isArray(EE) ? [HE(EE)] : void 0;
      var oE;
      if (!PE) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof EE);
      const JE = function(EE, mE) {
          let XE, uE, UE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            DE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            qE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            CE = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(IE <= UE && UE <= DE && DE <= cE) || qE < -1 || qE > 7) throw new RangeError("Invalid value");
          for (XE = UE;; XE++) {
            const OE = 8 * RE(XE, mE),
              pE = SE(EE, XE);
            if (pE <= OE) {
              uE = pE;
              break
            }
            if (XE >= DE) throw new RangeError("Data too long")
          }
          for (const IE of [OE, pE, lE]) CE && uE <= 8 * RE(XE, IE) && (mE = IE);
          const LE = [];
          for (const OE of EE) {
            AE(OE.mode[0], 4, LE), AE(OE.numChars, bE(OE.mode, XE), LE);
            for (const EE of OE.getData()) LE.push(EE)
          }
          const ME = 8 * RE(XE, mE);
          AE(0, Math.min(4, ME - LE.length), LE), AE(0, (8 - LE.length % 8) % 8, LE);
          for (let OE = 236; LE.length < ME; OE ^= 253) AE(OE, 8, LE);
          const PE = Array.from({
            length: Math.ceil(LE.length / 8)
          }, (() => 0));
          return LE.forEach(((EE, mE) => PE[mE >>> 3] |= EE << 7 - (7 & mE))), new eE(XE, mE, PE, qE)
        }(PE, UE[XE], qE, CE, LE, DE),
        TE = function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!mE) return EE;
          const {
            size: XE
          } = EE, OE = XE + 2 * mE;
          EE.size = OE, EE.data.forEach((EE => {
            for (let XE = 0; XE < mE; XE++) EE.unshift(!1), EE.push(!1)
          }));
          for (let uE = 0; uE < mE; uE++) EE.data.unshift(Array.from({
            length: OE
          }, (EE => !1))), EE.data.push(Array.from({
            length: OE
          }, (EE => !1)));
          const pE = uE.Border;
          EE.types.forEach((EE => {
            for (let XE = 0; XE < mE; XE++) EE.unshift(pE), EE.push(pE)
          }));
          for (let uE = 0; uE < mE; uE++) EE.types.unshift(Array.from({
            length: OE
          }, (EE => pE))), EE.types.push(Array.from({
            length: OE
          }, (EE => pE)));
          return EE
        }({
          version: JE.version,
          maskPattern: JE.mask,
          size: JE.size,
          data: JE.modules,
          types: JE.types
        }, ME);
      return mE?.invert && (TE.data = TE.data.map((EE => EE.map((EE => !EE))))), mE?.onEncoded?.(TE), TE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);