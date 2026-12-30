export const id = 276;
export const ids = [275, 276];
export const modules = {
  39749: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww
    });
    var sw = xw(6096),
      Kw = xw(1567),
      ow = xw(6129),
      vw = xw(2053),
      Ow = xw(1446);

    function Ww(ww) {
      let {
        text: dw,
        shareLabel: xw
      } = ww;
      const {
        t: Ww
      } = (0, Kw.I)(), [Sw, Cw] = (0, ow.k)(), Hw = void 0 !== xw && (0, ow.f)();
      return (0, Ow.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Ow.jsx)("div", {
          className: "CopyTextRowText",
          children: dw
        }), (0, Ow.jsx)(vw.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            Hw ? (0, ow.j)(dw, {
              useShareSheet: !0,
              onOutcome: ww => {
                "copied" === ww && Cw()
              }
            }) : (0, sw.g)(dw).then(Cw, (ww => {
              console.error("Failed to copy text:", ww)
            }))
          },
          disabled: Sw,
          children: Sw ? Ww("general:copied") : Hw ? xw : Ww("general:copy")
        })]
      })
    }
  },
  40129: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      DevPhoneTestOverlay: () => tw
    });
    var sw = xw(66),
      Kw = xw(39557),
      ow = xw(917),
      vw = xw(776),
      Ow = xw(39749),
      Ww = xw(6638),
      Sw = xw(1688),
      Cw = xw(6687),
      Hw = xw(6691),
      bw = xw(1446);
    const mw = "DevPhoneTest";

    function Dw() {
      const [ww, dw] = (0, sw.useState)((() => {
        if ((0, Hw.i)(window.location.hostname, (0, Cw.j)())) return window.location.href;
        const ww = (0, Cw.n)();
        return null !== ww ? (0, Hw.p)(window.location.href, ww) : void 0
      }));
      return (0, sw.useEffect)((() => {
        if (void 0 !== ww) return;
        let xw = !0;
        return async function() {
          if ((0, ow.l)(vw.c.localDomain)) return vw.c.localDomain;
          try {
            const ww = await fetch(ow.e, {
                cache: "no-store"
              }),
              {
                addresses: dw
              } = await ww.json();
            return Array.isArray(dw) && "string" === typeof dw[0] ? dw[0] : null
          } catch (ww) {
            return console.warn("The dev server gave no LAN address for the phone link", ww), null
          }
        }().then((ww => {
          xw && dw((0, Hw.j)(window.location.href, ww, (0, Cw.j)()))
        })), () => {
          xw = !1
        }
      }), [ww]), ww
    }

    function Yw(ww) {
      let {
        text: dw
      } = ww;
      const {
        data: xw,
        size: ow
      } = (0, sw.useMemo)((() => (0, Kw.encode)(dw, {
        ecc: "M",
        border: 4
      })), [dw]), vw = xw.flatMap(((ww, dw) => ww.map(((ww, xw) => ww ? `M${xw} ${dw}h1v1h-1z` : "")))).join("");
      return (0, bw.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${ow} ${ow}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": dw,
        children: [(0, bw.jsx)("rect", {
          width: ow,
          height: ow,
          fill: "white"
        }), (0, bw.jsx)("path", {
          d: vw,
          fill: "black"
        })]
      })
    }

    function tw(ww) {
      let {
        onDismiss: dw
      } = ww;
      const xw = Dw(),
        Kw = (0, sw.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, Ww.f)("skipped"), (0, sw.useEffect)((() => ((0, Sw.B)(mw, {
        overridesPause: !0
      }), () => {
        (0, Sw.z)(mw)
      })), []);
      return (0, bw.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, bw.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your", " ", (0, bw.jsx)("span", {
            "data-click-sound": "off",
            onClick: () => {
              const ww = performance.now();
              Kw.current = {
                run: (0, Hw.g)(Kw.current.run, Kw.current.at, ww),
                at: ww
              }, Kw.current.run >= Hw.e && ((0, Cw.c)(), dw())
            },
            children: "p"
          }), "hone"]
        }), null === xw && (0, bw.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== xw && void 0 !== xw && (0, bw.jsxs)(bw.Fragment, {
          children: [(0, bw.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, bw.jsx)(Yw, {
            text: xw
          }), (0, bw.jsx)(Ow.c, {
            text: xw,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  39557: (ww, dw, xw) => {
    xw.d(dw, {
      encode: () => hw
    });
    var sw = (ww => (ww[ww.Border = -1] = "Border", ww[ww.Data = 0] = "Data", ww[ww.Function = 1] = "Function", ww[ww.Position = 2] = "Position", ww[ww.Timing = 3] = "Timing", ww[ww.Alignment = 4] = "Alignment", ww))(sw || {});
    const Kw = [1, 0],
      ow = [2, 3],
      vw = [3, 2],
      Ow = {
        L: [0, 1],
        M: Kw,
        Q: ow,
        H: vw
      },
      Ww = /^\d*$/,
      Sw = /^[A-Z0-9 $%*+./:-]*$/,
      Cw = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      Hw = 1,
      bw = 40,
      mw = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      Dw = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class Yw {
      constructor(ww, dw, xw, sw) {
        if (this.version = ww, this.ecc = dw, ww < Hw || ww > bw) throw new RangeError("Version value out of range");
        if (sw < -1 || sw > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * ww + 17;
        const Kw = Array.from({
          length: this.size
        }).fill(!1);
        for (let vw = 0; vw < this.size; vw++) this.modules.push(Kw.slice()), this.types.push(Kw.map((() => 0)));
        this.drawFunctionPatterns();
        const ow = this.addEccAndInterleave(xw);
        if (this.drawCodewords(ow), -1 === sw) {
          let ww = 1e9;
          for (let dw = 0; dw < 8; dw++) {
            this.applyMask(dw), this.drawFormatBits(dw);
            const xw = this.getPenaltyScore();
            xw < ww && (sw = dw, ww = xw), this.applyMask(dw)
          }
        }
        this.mask = sw, this.applyMask(sw), this.drawFormatBits(sw)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(ww, dw) {
        return ww >= 0 && ww < this.size && dw >= 0 && dw < this.size && this.modules[dw][ww]
      }
      drawFunctionPatterns() {
        for (let xw = 0; xw < this.size; xw++) this.setFunctionModule(6, xw, xw % 2 === 0, sw.Timing), this.setFunctionModule(xw, 6, xw % 2 === 0, sw.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const ww = this.getAlignmentPatternPositions(),
          dw = ww.length;
        for (let xw = 0; xw < dw; xw++)
          for (let sw = 0; sw < dw; sw++) 0 === xw && 0 === sw || 0 === xw && sw === dw - 1 || xw === dw - 1 && 0 === sw || this.drawAlignmentPattern(ww[xw], ww[sw]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(ww) {
        const dw = this.ecc[1] << 3 | ww;
        let xw = dw;
        for (let Kw = 0; Kw < 10; Kw++) xw = xw << 1 ^ 1335 * (xw >>> 9);
        const sw = 21522 ^ (dw << 10 | xw);
        for (let Kw = 0; Kw <= 5; Kw++) this.setFunctionModule(8, Kw, Mw(sw, Kw));
        this.setFunctionModule(8, 7, Mw(sw, 6)), this.setFunctionModule(8, 8, Mw(sw, 7)), this.setFunctionModule(7, 8, Mw(sw, 8));
        for (let Kw = 9; Kw < 15; Kw++) this.setFunctionModule(14 - Kw, 8, Mw(sw, Kw));
        for (let Kw = 0; Kw < 8; Kw++) this.setFunctionModule(this.size - 1 - Kw, 8, Mw(sw, Kw));
        for (let Kw = 8; Kw < 15; Kw++) this.setFunctionModule(8, this.size - 15 + Kw, Mw(sw, Kw));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let ww = this.version;
        for (let xw = 0; xw < 12; xw++) ww = ww << 1 ^ 7973 * (ww >>> 11);
        const dw = this.version << 12 | ww;
        for (let xw = 0; xw < 18; xw++) {
          const ww = Mw(dw, xw),
            sw = this.size - 11 + xw % 3,
            Kw = Math.floor(xw / 3);
          this.setFunctionModule(sw, Kw, ww), this.setFunctionModule(Kw, sw, ww)
        }
      }
      drawFinderPattern(ww, dw) {
        for (let xw = -4; xw <= 4; xw++)
          for (let Kw = -4; Kw <= 4; Kw++) {
            const ow = Math.max(Math.abs(Kw), Math.abs(xw)),
              vw = ww + Kw,
              Ow = dw + xw;
            vw >= 0 && vw < this.size && Ow >= 0 && Ow < this.size && this.setFunctionModule(vw, Ow, 2 !== ow && 4 !== ow, sw.Position)
          }
      }
      drawAlignmentPattern(ww, dw) {
        for (let xw = -2; xw <= 2; xw++)
          for (let Kw = -2; Kw <= 2; Kw++) this.setFunctionModule(ww + Kw, dw + xw, 1 !== Math.max(Math.abs(Kw), Math.abs(xw)), sw.Alignment)
      }
      setFunctionModule(ww, dw, xw) {
        let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sw.Function;
        this.modules[dw][ww] = xw, this.types[dw][ww] = Kw
      }
      addEccAndInterleave(ww) {
        const dw = this.version,
          xw = this.ecc;
        if (ww.length !== aw(dw, xw)) throw new RangeError("Invalid argument");
        const sw = Dw[xw[0]][dw],
          Kw = mw[xw[0]][dw],
          ow = Math.floor(iw(dw) / 8),
          vw = sw - ow % sw,
          Ow = Math.floor(ow / sw),
          Ww = [],
          Sw = function(ww) {
            if (ww < 1 || ww > 255) throw new RangeError("Degree out of range");
            const dw = [];
            for (let sw = 0; sw < ww - 1; sw++) dw.push(0);
            dw.push(1);
            let xw = 1;
            for (let sw = 0; sw < ww; sw++) {
              for (let ww = 0; ww < dw.length; ww++) dw[ww] = jw(dw[ww], xw), ww + 1 < dw.length && (dw[ww] ^= dw[ww + 1]);
              xw = jw(xw, 2)
            }
            return dw
          }(Kw);
        for (let Hw = 0, bw = 0; Hw < sw; Hw++) {
          const dw = ww.slice(bw, bw + Ow - Kw + (Hw < vw ? 0 : 1));
          bw += dw.length;
          const xw = Aw(dw, Sw);
          Hw < vw && dw.push(0), Ww.push(dw.concat(xw))
        }
        const Cw = [];
        for (let Hw = 0; Hw < Ww[0].length; Hw++) Ww.forEach(((ww, dw) => {
          (Hw !== Ow - Kw || dw >= vw) && Cw.push(ww[Hw])
        }));
        return Cw
      }
      drawCodewords(ww) {
        if (ww.length !== Math.floor(iw(this.version) / 8)) throw new RangeError("Invalid argument");
        let dw = 0;
        for (let xw = this.size - 1; xw >= 1; xw -= 2) {
          6 === xw && (xw = 5);
          for (let sw = 0; sw < this.size; sw++)
            for (let Kw = 0; Kw < 2; Kw++) {
              const ow = xw - Kw,
                vw = 0 === (xw + 1 & 2) ? this.size - 1 - sw : sw;
              !this.types[vw][ow] && dw < 8 * ww.length && (this.modules[vw][ow] = Mw(ww[dw >>> 3], 7 - (7 & dw)), dw++)
            }
        }
      }
      applyMask(ww) {
        if (ww < 0 || ww > 7) throw new RangeError("Mask value out of range");
        for (let dw = 0; dw < this.size; dw++)
          for (let xw = 0; xw < this.size; xw++) {
            let sw;
            switch (ww) {
              case 0:
                sw = (xw + dw) % 2 === 0;
                break;
              case 1:
                sw = dw % 2 === 0;
                break;
              case 2:
                sw = xw % 3 === 0;
                break;
              case 3:
                sw = (xw + dw) % 3 === 0;
                break;
              case 4:
                sw = (Math.floor(xw / 3) + Math.floor(dw / 2)) % 2 === 0;
                break;
              case 5:
                sw = xw * dw % 2 + xw * dw % 3 === 0;
                break;
              case 6:
                sw = (xw * dw % 2 + xw * dw % 3) % 2 === 0;
                break;
              case 7:
                sw = ((xw + dw) % 2 + xw * dw % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[dw][xw] && sw && (this.modules[dw][xw] = !this.modules[dw][xw])
          }
      }
      getPenaltyScore() {
        let ww = 0;
        for (let sw = 0; sw < this.size; sw++) {
          let dw = !1,
            xw = 0;
          const Kw = [0, 0, 0, 0, 0, 0, 0];
          for (let ow = 0; ow < this.size; ow++) this.modules[sw][ow] === dw ? (xw++, 5 === xw ? ww += 3 : xw > 5 && ww++) : (this.finderPenaltyAddHistory(xw, Kw), dw || (ww += 40 * this.finderPenaltyCountPatterns(Kw)), dw = this.modules[sw][ow], xw = 1);
          ww += 40 * this.finderPenaltyTerminateAndCount(dw, xw, Kw)
        }
        for (let sw = 0; sw < this.size; sw++) {
          let dw = !1,
            xw = 0;
          const Kw = [0, 0, 0, 0, 0, 0, 0];
          for (let ow = 0; ow < this.size; ow++) this.modules[ow][sw] === dw ? (xw++, 5 === xw ? ww += 3 : xw > 5 && ww++) : (this.finderPenaltyAddHistory(xw, Kw), dw || (ww += 40 * this.finderPenaltyCountPatterns(Kw)), dw = this.modules[ow][sw], xw = 1);
          ww += 40 * this.finderPenaltyTerminateAndCount(dw, xw, Kw)
        }
        for (let sw = 0; sw < this.size - 1; sw++)
          for (let dw = 0; dw < this.size - 1; dw++) {
            const xw = this.modules[sw][dw];
            xw === this.modules[sw][dw + 1] && xw === this.modules[sw + 1][dw] && xw === this.modules[sw + 1][dw + 1] && (ww += 3)
          }
        let dw = 0;
        for (const sw of this.modules) dw = sw.reduce(((ww, dw) => ww + (dw ? 1 : 0)), dw);
        const xw = this.size * this.size;
        return ww += 10 * (Math.ceil(Math.abs(20 * dw - 10 * xw) / xw) - 1), ww
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const ww = Math.floor(this.version / 7) + 2,
            dw = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * ww - 2)),
            xw = [6];
          for (let sw = this.size - 7; xw.length < ww; sw -= dw) xw.splice(1, 0, sw);
          return xw
        }
      }
      finderPenaltyCountPatterns(ww) {
        const dw = ww[1],
          xw = dw > 0 && ww[2] === dw && ww[3] === 3 * dw && ww[4] === dw && ww[5] === dw;
        return (xw && ww[0] >= 4 * dw && ww[6] >= dw ? 1 : 0) + (xw && ww[6] >= 4 * dw && ww[0] >= dw ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(ww, dw, xw) {
        return ww && (this.finderPenaltyAddHistory(dw, xw), dw = 0), dw += this.size, this.finderPenaltyAddHistory(dw, xw), this.finderPenaltyCountPatterns(xw)
      }
      finderPenaltyAddHistory(ww, dw) {
        0 === dw[0] && (ww += this.size), dw.pop(), dw.unshift(ww)
      }
    }

    function tw(ww, dw, xw) {
      if (dw < 0 || dw > 31 || ww >>> dw !== 0) throw new RangeError("Value out of range");
      for (let sw = dw - 1; sw >= 0; sw--) xw.push(ww >>> sw & 1)
    }

    function Mw(ww, dw) {
      return 0 !== (ww >>> dw & 1)
    }
    class nw {
      constructor(ww, dw, xw) {
        if (this.mode = ww, this.numChars = dw, this.bitData = xw, dw < 0) throw new RangeError("Invalid argument");
        this.bitData = xw.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const Vw = [1, 10, 12, 14],
      Iw = [2, 9, 11, 13],
      Nw = [4, 8, 16, 16];

    function Pw(ww, dw) {
      return ww[Math.floor((dw + 7) / 17) + 1]
    }

    function yw(ww) {
      const dw = [];
      for (const xw of ww) tw(xw, 8, dw);
      return new nw(Nw, ww.length, dw)
    }

    function Ew(ww) {
      if (!Jw(ww)) throw new RangeError("String contains non-numeric characters");
      const dw = [];
      for (let xw = 0; xw < ww.length;) {
        const sw = Math.min(ww.length - xw, 3);
        tw(Number.parseInt(ww.substring(xw, xw + sw), 10), 3 * sw + 1, dw), xw += sw
      }
      return new nw(Vw, ww.length, dw)
    }

    function fw(ww) {
      if (!pw(ww)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const dw = [];
      let xw;
      for (xw = 0; xw + 2 <= ww.length; xw += 2) {
        let sw = 45 * Cw.indexOf(ww.charAt(xw));
        sw += Cw.indexOf(ww.charAt(xw + 1)), tw(sw, 11, dw)
      }
      return xw < ww.length && tw(Cw.indexOf(ww.charAt(xw)), 6, dw), new nw(Iw, ww.length, dw)
    }

    function Jw(ww) {
      return Ww.test(ww)
    }

    function pw(ww) {
      return Sw.test(ww)
    }

    function Tw(ww, dw) {
      let xw = 0;
      for (const sw of ww) {
        const ww = Pw(sw.mode, dw);
        if (sw.numChars >= 1 << ww) return Number.POSITIVE_INFINITY;
        xw += 4 + ww + sw.bitData.length
      }
      return xw
    }

    function Uw(ww) {
      ww = encodeURI(ww);
      const dw = [];
      for (let xw = 0; xw < ww.length; xw++) "%" !== ww.charAt(xw) ? dw.push(ww.charCodeAt(xw)) : (dw.push(Number.parseInt(ww.substring(xw + 1, xw + 3), 16)), xw += 2);
      return dw
    }

    function iw(ww) {
      if (ww < Hw || ww > bw) throw new RangeError("Version number out of range");
      let dw = (16 * ww + 128) * ww + 64;
      if (ww >= 2) {
        const xw = Math.floor(ww / 7) + 2;
        dw -= (25 * xw - 10) * xw - 55, ww >= 7 && (dw -= 36)
      }
      return dw
    }

    function aw(ww, dw) {
      return Math.floor(iw(ww) / 8) - mw[dw[0]][ww] * Dw[dw[0]][ww]
    }

    function Aw(ww, dw) {
      const xw = dw.map((ww => 0));
      for (const sw of ww) {
        const ww = sw ^ xw.shift();
        xw.push(0), dw.forEach(((dw, sw) => xw[sw] ^= jw(dw, ww)))
      }
      return xw
    }

    function jw(ww, dw) {
      if (ww >>> 8 !== 0 || dw >>> 8 !== 0) throw new RangeError("Byte out of range");
      let xw = 0;
      for (let sw = 7; sw >= 0; sw--) xw = xw << 1 ^ 285 * (xw >>> 7), xw ^= (dw >>> sw & 1) * ww;
      return xw
    }

    function hw(ww, dw) {
      const {
        ecc: xw = "L",
        boostEcc: Ww = !1,
        minVersion: Sw = 1,
        maxVersion: Cw = 40,
        maskPattern: mw = -1,
        border: Dw = 1
      } = dw || {}, Mw = "string" === typeof ww ? "" === (nw = ww) ? [] : Jw(nw) ? [Ew(nw)] : pw(nw) ? [fw(nw)] : [yw(Uw(nw))] : Array.isArray(ww) ? [yw(ww)] : void 0;
      var nw;
      if (!Mw) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof ww);
      const Vw = function(ww, dw) {
          let xw, sw, Ow = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Ww = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            Sw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Cw = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(Hw <= Ow && Ow <= Ww && Ww <= bw) || Sw < -1 || Sw > 7) throw new RangeError("Invalid value");
          for (xw = Ow;; xw++) {
            const Kw = 8 * aw(xw, dw),
              ow = Tw(ww, xw);
            if (ow <= Kw) {
              sw = ow;
              break
            }
            if (xw >= Ww) throw new RangeError("Data too long")
          }
          for (const Hw of [Kw, ow, vw]) Cw && sw <= 8 * aw(xw, Hw) && (dw = Hw);
          const mw = [];
          for (const Kw of ww) {
            tw(Kw.mode[0], 4, mw), tw(Kw.numChars, Pw(Kw.mode, xw), mw);
            for (const ww of Kw.getData()) mw.push(ww)
          }
          const Dw = 8 * aw(xw, dw);
          tw(0, Math.min(4, Dw - mw.length), mw), tw(0, (8 - mw.length % 8) % 8, mw);
          for (let Kw = 236; mw.length < Dw; Kw ^= 253) tw(Kw, 8, mw);
          const Mw = Array.from({
            length: Math.ceil(mw.length / 8)
          }, (() => 0));
          return mw.forEach(((ww, dw) => Mw[dw >>> 3] |= ww << 7 - (7 & dw))), new Yw(xw, dw, Mw, Sw)
        }(Mw, Ow[xw], Sw, Cw, mw, Ww),
        Iw = function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!dw) return ww;
          const {
            size: xw
          } = ww, Kw = xw + 2 * dw;
          ww.size = Kw, ww.data.forEach((ww => {
            for (let xw = 0; xw < dw; xw++) ww.unshift(!1), ww.push(!1)
          }));
          for (let sw = 0; sw < dw; sw++) ww.data.unshift(Array.from({
            length: Kw
          }, (ww => !1))), ww.data.push(Array.from({
            length: Kw
          }, (ww => !1)));
          const ow = sw.Border;
          ww.types.forEach((ww => {
            for (let xw = 0; xw < dw; xw++) ww.unshift(ow), ww.push(ow)
          }));
          for (let sw = 0; sw < dw; sw++) ww.types.unshift(Array.from({
            length: Kw
          }, (ww => ow))), ww.types.push(Array.from({
            length: Kw
          }, (ww => ow)));
          return ww
        }({
          version: Vw.version,
          maskPattern: Vw.mask,
          size: Vw.size,
          data: Vw.modules,
          types: Vw.types
        }, Dw);
      return dw?.invert && (Iw.data = Iw.data.map((ww => ww.map((ww => !ww))))), dw?.onEncoded?.(Iw), Iw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);