export const id = 273;
export const ids = [272, 273];
export const modules = {
  39175: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi
    });
    var ei = Ui(5711),
      Ri = Ui(1470),
      Wi = Ui(5753),
      mi = Ui(1939),
      li = Ui(1366);

    function Gi(ii) {
      let {
        text: ui,
        shareLabel: Ui
      } = ii;
      const {
        t: Gi
      } = (0, Ri.H)(), [Ii, vi] = (0, Wi.k)(), Si = void 0 !== Ui && (0, Wi.f)();
      return (0, li.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, li.jsx)("div", {
          className: "CopyTextRowText",
          children: ui
        }), (0, li.jsx)(mi.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            Si ? (0, Wi.j)(ui, {
              useShareSheet: !0,
              onOutcome: ii => {
                "copied" === ii && vi()
              }
            }) : ((0, ei.j)(ui).catch((ii => {
              console.error("Failed to copy text:", ii)
            })), vi())
          },
          disabled: Ii,
          children: Ii ? Gi("general:copied") : Si ? Ui : Gi("general:copy")
        })]
      })
    }
  },
  39529: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      DevPhoneTestOverlay: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(38946),
      Wi = Ui(871),
      mi = Ui(752),
      li = Ui(39175),
      Gi = Ui(6420),
      Ii = Ui(1598),
      vi = Ui(6453),
      Si = Ui(6457),
      Pi = Ui(1366);
    const Di = "DevPhoneTest";

    function Zi() {
      const [ii, ui] = (0, ei.useState)((() => {
        if ((0, Si.j)(window.location.hostname, (0, vi.m)())) return window.location.href;
        const ii = (0, vi.s)();
        return null !== ii ? (0, Si.r)(window.location.href, ii) : void 0
      }));
      return (0, ei.useEffect)((() => {
        if (void 0 !== ii) return;
        let Ui = !0;
        return async function() {
          if ((0, Wi.n)(mi.d.localDomain)) return mi.d.localDomain;
          try {
            const ii = await fetch(Wi.c, {
                cache: "no-store"
              }),
              {
                addresses: ui
              } = await ii.json();
            return Array.isArray(ui) && "string" === typeof ui[0] ? ui[0] : null
          } catch (ii) {
            return console.warn("The dev server gave no LAN address for the phone link", ii), null
          }
        }().then((ii => {
          Ui && ui((0, Si.m)(window.location.href, ii, (0, vi.m)()))
        })), () => {
          Ui = !1
        }
      }), [ii]), ii
    }

    function Xi(ii) {
      let {
        text: ui
      } = ii;
      const {
        data: Ui,
        size: Wi
      } = (0, ei.useMemo)((() => (0, Ri.encode)(ui, {
        ecc: "M",
        border: 4
      })), [ui]), mi = Ui.flatMap(((ii, ui) => ii.map(((ii, Ui) => ii ? `M${Ui} ${ui}h1v1h-1z` : "")))).join("");
      return (0, Pi.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${Wi} ${Wi}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": ui,
        children: [(0, Pi.jsx)("rect", {
          width: Wi,
          height: Wi,
          fill: "white"
        }), (0, Pi.jsx)("path", {
          d: mi,
          fill: "black"
        })]
      })
    }

    function Qi(ii) {
      let {
        onDismiss: ui
      } = ii;
      const Ui = Zi(),
        Ri = (0, ei.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, Gi.g)("skipped"), (0, ei.useEffect)((() => ((0, Ii.C)(Di, {
        overridesPause: !0
      }), () => {
        (0, Ii.y)(Di)
      })), []);
      return (0, Pi.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, Pi.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, Pi.jsx)("span", {
            onClick: () => {
              const ii = performance.now();
              Ri.current = {
                run: (0, Si.h)(Ri.current.run, Ri.current.at, ii),
                at: ii
              }, Ri.current.run >= Si.b && ((0, vi.e)(), ui())
            },
            children: "p"
          }), "hone"]
        }), null === Ui && (0, Pi.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== Ui && void 0 !== Ui && (0, Pi.jsxs)(Pi.Fragment, {
          children: [(0, Pi.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, Pi.jsx)(Xi, {
            text: Ui
          }), (0, Pi.jsx)(li.c, {
            text: Ui,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  38946: (ii, ui, Ui) => {
    Ui.d(ui, {
      encode: () => Ni
    });
    var ei = (ii => (ii[ii.Border = -1] = "Border", ii[ii.Data = 0] = "Data", ii[ii.Function = 1] = "Function", ii[ii.Position = 2] = "Position", ii[ii.Timing = 3] = "Timing", ii[ii.Alignment = 4] = "Alignment", ii))(ei || {});
    const Ri = [1, 0],
      Wi = [2, 3],
      mi = [3, 2],
      li = {
        L: [0, 1],
        M: Ri,
        Q: Wi,
        H: mi
      },
      Gi = /^\d*$/,
      Ii = /^[A-Z0-9 $%*+./:-]*$/,
      vi = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      Si = 1,
      Pi = 40,
      Di = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      Zi = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class Xi {
      constructor(ii, ui, Ui, ei) {
        if (this.version = ii, this.ecc = ui, ii < Si || ii > Pi) throw new RangeError("Version value out of range");
        if (ei < -1 || ei > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * ii + 17;
        const Ri = Array.from({
          length: this.size
        }).fill(!1);
        for (let mi = 0; mi < this.size; mi++) this.modules.push(Ri.slice()), this.types.push(Ri.map((() => 0)));
        this.drawFunctionPatterns();
        const Wi = this.addEccAndInterleave(Ui);
        if (this.drawCodewords(Wi), -1 === ei) {
          let ii = 1e9;
          for (let ui = 0; ui < 8; ui++) {
            this.applyMask(ui), this.drawFormatBits(ui);
            const Ui = this.getPenaltyScore();
            Ui < ii && (ei = ui, ii = Ui), this.applyMask(ui)
          }
        }
        this.mask = ei, this.applyMask(ei), this.drawFormatBits(ei)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(ii, ui) {
        return ii >= 0 && ii < this.size && ui >= 0 && ui < this.size && this.modules[ui][ii]
      }
      drawFunctionPatterns() {
        for (let Ui = 0; Ui < this.size; Ui++) this.setFunctionModule(6, Ui, Ui % 2 === 0, ei.Timing), this.setFunctionModule(Ui, 6, Ui % 2 === 0, ei.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const ii = this.getAlignmentPatternPositions(),
          ui = ii.length;
        for (let Ui = 0; Ui < ui; Ui++)
          for (let ei = 0; ei < ui; ei++) 0 === Ui && 0 === ei || 0 === Ui && ei === ui - 1 || Ui === ui - 1 && 0 === ei || this.drawAlignmentPattern(ii[Ui], ii[ei]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(ii) {
        const ui = this.ecc[1] << 3 | ii;
        let Ui = ui;
        for (let Ri = 0; Ri < 10; Ri++) Ui = Ui << 1 ^ 1335 * (Ui >>> 9);
        const ei = 21522 ^ (ui << 10 | Ui);
        for (let Ri = 0; Ri <= 5; Ri++) this.setFunctionModule(8, Ri, zi(ei, Ri));
        this.setFunctionModule(8, 7, zi(ei, 6)), this.setFunctionModule(8, 8, zi(ei, 7)), this.setFunctionModule(7, 8, zi(ei, 8));
        for (let Ri = 9; Ri < 15; Ri++) this.setFunctionModule(14 - Ri, 8, zi(ei, Ri));
        for (let Ri = 0; Ri < 8; Ri++) this.setFunctionModule(this.size - 1 - Ri, 8, zi(ei, Ri));
        for (let Ri = 8; Ri < 15; Ri++) this.setFunctionModule(8, this.size - 15 + Ri, zi(ei, Ri));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let ii = this.version;
        for (let Ui = 0; Ui < 12; Ui++) ii = ii << 1 ^ 7973 * (ii >>> 11);
        const ui = this.version << 12 | ii;
        for (let Ui = 0; Ui < 18; Ui++) {
          const ii = zi(ui, Ui),
            ei = this.size - 11 + Ui % 3,
            Ri = Math.floor(Ui / 3);
          this.setFunctionModule(ei, Ri, ii), this.setFunctionModule(Ri, ei, ii)
        }
      }
      drawFinderPattern(ii, ui) {
        for (let Ui = -4; Ui <= 4; Ui++)
          for (let Ri = -4; Ri <= 4; Ri++) {
            const Wi = Math.max(Math.abs(Ri), Math.abs(Ui)),
              mi = ii + Ri,
              li = ui + Ui;
            mi >= 0 && mi < this.size && li >= 0 && li < this.size && this.setFunctionModule(mi, li, 2 !== Wi && 4 !== Wi, ei.Position)
          }
      }
      drawAlignmentPattern(ii, ui) {
        for (let Ui = -2; Ui <= 2; Ui++)
          for (let Ri = -2; Ri <= 2; Ri++) this.setFunctionModule(ii + Ri, ui + Ui, 1 !== Math.max(Math.abs(Ri), Math.abs(Ui)), ei.Alignment)
      }
      setFunctionModule(ii, ui, Ui) {
        let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ei.Function;
        this.modules[ui][ii] = Ui, this.types[ui][ii] = Ri
      }
      addEccAndInterleave(ii) {
        const ui = this.version,
          Ui = this.ecc;
        if (ii.length !== Hi(ui, Ui)) throw new RangeError("Invalid argument");
        const ei = Zi[Ui[0]][ui],
          Ri = Di[Ui[0]][ui],
          Wi = Math.floor(Vi(ui) / 8),
          mi = ei - Wi % ei,
          li = Math.floor(Wi / ei),
          Gi = [],
          Ii = function(ii) {
            if (ii < 1 || ii > 255) throw new RangeError("Degree out of range");
            const ui = [];
            for (let ei = 0; ei < ii - 1; ei++) ui.push(0);
            ui.push(1);
            let Ui = 1;
            for (let ei = 0; ei < ii; ei++) {
              for (let ii = 0; ii < ui.length; ii++) ui[ii] = fi(ui[ii], Ui), ii + 1 < ui.length && (ui[ii] ^= ui[ii + 1]);
              Ui = fi(Ui, 2)
            }
            return ui
          }(Ri);
        for (let Si = 0, Pi = 0; Si < ei; Si++) {
          const ui = ii.slice(Pi, Pi + li - Ri + (Si < mi ? 0 : 1));
          Pi += ui.length;
          const Ui = Ei(ui, Ii);
          Si < mi && ui.push(0), Gi.push(ui.concat(Ui))
        }
        const vi = [];
        for (let Si = 0; Si < Gi[0].length; Si++) Gi.forEach(((ii, ui) => {
          (Si !== li - Ri || ui >= mi) && vi.push(ii[Si])
        }));
        return vi
      }
      drawCodewords(ii) {
        if (ii.length !== Math.floor(Vi(this.version) / 8)) throw new RangeError("Invalid argument");
        let ui = 0;
        for (let Ui = this.size - 1; Ui >= 1; Ui -= 2) {
          6 === Ui && (Ui = 5);
          for (let ei = 0; ei < this.size; ei++)
            for (let Ri = 0; Ri < 2; Ri++) {
              const Wi = Ui - Ri,
                mi = 0 === (Ui + 1 & 2) ? this.size - 1 - ei : ei;
              !this.types[mi][Wi] && ui < 8 * ii.length && (this.modules[mi][Wi] = zi(ii[ui >>> 3], 7 - (7 & ui)), ui++)
            }
        }
      }
      applyMask(ii) {
        if (ii < 0 || ii > 7) throw new RangeError("Mask value out of range");
        for (let ui = 0; ui < this.size; ui++)
          for (let Ui = 0; Ui < this.size; Ui++) {
            let ei;
            switch (ii) {
              case 0:
                ei = (Ui + ui) % 2 === 0;
                break;
              case 1:
                ei = ui % 2 === 0;
                break;
              case 2:
                ei = Ui % 3 === 0;
                break;
              case 3:
                ei = (Ui + ui) % 3 === 0;
                break;
              case 4:
                ei = (Math.floor(Ui / 3) + Math.floor(ui / 2)) % 2 === 0;
                break;
              case 5:
                ei = Ui * ui % 2 + Ui * ui % 3 === 0;
                break;
              case 6:
                ei = (Ui * ui % 2 + Ui * ui % 3) % 2 === 0;
                break;
              case 7:
                ei = ((Ui + ui) % 2 + Ui * ui % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[ui][Ui] && ei && (this.modules[ui][Ui] = !this.modules[ui][Ui])
          }
      }
      getPenaltyScore() {
        let ii = 0;
        for (let ei = 0; ei < this.size; ei++) {
          let ui = !1,
            Ui = 0;
          const Ri = [0, 0, 0, 0, 0, 0, 0];
          for (let Wi = 0; Wi < this.size; Wi++) this.modules[ei][Wi] === ui ? (Ui++, 5 === Ui ? ii += 3 : Ui > 5 && ii++) : (this.finderPenaltyAddHistory(Ui, Ri), ui || (ii += 40 * this.finderPenaltyCountPatterns(Ri)), ui = this.modules[ei][Wi], Ui = 1);
          ii += 40 * this.finderPenaltyTerminateAndCount(ui, Ui, Ri)
        }
        for (let ei = 0; ei < this.size; ei++) {
          let ui = !1,
            Ui = 0;
          const Ri = [0, 0, 0, 0, 0, 0, 0];
          for (let Wi = 0; Wi < this.size; Wi++) this.modules[Wi][ei] === ui ? (Ui++, 5 === Ui ? ii += 3 : Ui > 5 && ii++) : (this.finderPenaltyAddHistory(Ui, Ri), ui || (ii += 40 * this.finderPenaltyCountPatterns(Ri)), ui = this.modules[Wi][ei], Ui = 1);
          ii += 40 * this.finderPenaltyTerminateAndCount(ui, Ui, Ri)
        }
        for (let ei = 0; ei < this.size - 1; ei++)
          for (let ui = 0; ui < this.size - 1; ui++) {
            const Ui = this.modules[ei][ui];
            Ui === this.modules[ei][ui + 1] && Ui === this.modules[ei + 1][ui] && Ui === this.modules[ei + 1][ui + 1] && (ii += 3)
          }
        let ui = 0;
        for (const ei of this.modules) ui = ei.reduce(((ii, ui) => ii + (ui ? 1 : 0)), ui);
        const Ui = this.size * this.size;
        return ii += 10 * (Math.ceil(Math.abs(20 * ui - 10 * Ui) / Ui) - 1), ii
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const ii = Math.floor(this.version / 7) + 2,
            ui = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * ii - 2)),
            Ui = [6];
          for (let ei = this.size - 7; Ui.length < ii; ei -= ui) Ui.splice(1, 0, ei);
          return Ui
        }
      }
      finderPenaltyCountPatterns(ii) {
        const ui = ii[1],
          Ui = ui > 0 && ii[2] === ui && ii[3] === 3 * ui && ii[4] === ui && ii[5] === ui;
        return (Ui && ii[0] >= 4 * ui && ii[6] >= ui ? 1 : 0) + (Ui && ii[6] >= 4 * ui && ii[0] >= ui ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(ii, ui, Ui) {
        return ii && (this.finderPenaltyAddHistory(ui, Ui), ui = 0), ui += this.size, this.finderPenaltyAddHistory(ui, Ui), this.finderPenaltyCountPatterns(Ui)
      }
      finderPenaltyAddHistory(ii, ui) {
        0 === ui[0] && (ii += this.size), ui.pop(), ui.unshift(ii)
      }
    }

    function Qi(ii, ui, Ui) {
      if (ui < 0 || ui > 31 || ii >>> ui !== 0) throw new RangeError("Value out of range");
      for (let ei = ui - 1; ei >= 0; ei--) Ui.push(ii >>> ei & 1)
    }

    function zi(ii, ui) {
      return 0 !== (ii >>> ui & 1)
    }
    class Yi {
      constructor(ii, ui, Ui) {
        if (this.mode = ii, this.numChars = ui, this.bitData = Ui, ui < 0) throw new RangeError("Invalid argument");
        this.bitData = Ui.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const di = [1, 10, 12, 14],
      si = [2, 9, 11, 13],
      Oi = [4, 8, 16, 16];

    function ti(ii, ui) {
      return ii[Math.floor((ui + 7) / 17) + 1]
    }

    function Ti(ii) {
      const ui = [];
      for (const Ui of ii) Qi(Ui, 8, ui);
      return new Yi(Oi, ii.length, ui)
    }

    function qi(ii) {
      if (!ri(ii)) throw new RangeError("String contains non-numeric characters");
      const ui = [];
      for (let Ui = 0; Ui < ii.length;) {
        const ei = Math.min(ii.length - Ui, 3);
        Qi(Number.parseInt(ii.substring(Ui, Ui + ei), 10), 3 * ei + 1, ui), Ui += ei
      }
      return new Yi(di, ii.length, ui)
    }

    function gi(ii) {
      if (!ki(ii)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const ui = [];
      let Ui;
      for (Ui = 0; Ui + 2 <= ii.length; Ui += 2) {
        let ei = 45 * vi.indexOf(ii.charAt(Ui));
        ei += vi.indexOf(ii.charAt(Ui + 1)), Qi(ei, 11, ui)
      }
      return Ui < ii.length && Qi(vi.indexOf(ii.charAt(Ui)), 6, ui), new Yi(si, ii.length, ui)
    }

    function ri(ii) {
      return Gi.test(ii)
    }

    function ki(ii) {
      return Ii.test(ii)
    }

    function ji(ii, ui) {
      let Ui = 0;
      for (const ei of ii) {
        const ii = ti(ei.mode, ui);
        if (ei.numChars >= 1 << ii) return Number.POSITIVE_INFINITY;
        Ui += 4 + ii + ei.bitData.length
      }
      return Ui
    }

    function ni(ii) {
      ii = encodeURI(ii);
      const ui = [];
      for (let Ui = 0; Ui < ii.length; Ui++) "%" !== ii.charAt(Ui) ? ui.push(ii.charCodeAt(Ui)) : (ui.push(Number.parseInt(ii.substring(Ui + 1, Ui + 3), 16)), Ui += 2);
      return ui
    }

    function Vi(ii) {
      if (ii < Si || ii > Pi) throw new RangeError("Version number out of range");
      let ui = (16 * ii + 128) * ii + 64;
      if (ii >= 2) {
        const Ui = Math.floor(ii / 7) + 2;
        ui -= (25 * Ui - 10) * Ui - 55, ii >= 7 && (ui -= 36)
      }
      return ui
    }

    function Hi(ii, ui) {
      return Math.floor(Vi(ii) / 8) - Di[ui[0]][ii] * Zi[ui[0]][ii]
    }

    function Ei(ii, ui) {
      const Ui = ui.map((ii => 0));
      for (const ei of ii) {
        const ii = ei ^ Ui.shift();
        Ui.push(0), ui.forEach(((ui, ei) => Ui[ei] ^= fi(ui, ii)))
      }
      return Ui
    }

    function fi(ii, ui) {
      if (ii >>> 8 !== 0 || ui >>> 8 !== 0) throw new RangeError("Byte out of range");
      let Ui = 0;
      for (let ei = 7; ei >= 0; ei--) Ui = Ui << 1 ^ 285 * (Ui >>> 7), Ui ^= (ui >>> ei & 1) * ii;
      return Ui
    }

    function Ni(ii, ui) {
      const {
        ecc: Ui = "L",
        boostEcc: Gi = !1,
        minVersion: Ii = 1,
        maxVersion: vi = 40,
        maskPattern: Di = -1,
        border: Zi = 1
      } = ui || {}, zi = "string" === typeof ii ? "" === (Yi = ii) ? [] : ri(Yi) ? [qi(Yi)] : ki(Yi) ? [gi(Yi)] : [Ti(ni(Yi))] : Array.isArray(ii) ? [Ti(ii)] : void 0;
      var Yi;
      if (!zi) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof ii);
      const di = function(ii, ui) {
          let Ui, ei, li = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Gi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            Ii = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            vi = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(Si <= li && li <= Gi && Gi <= Pi) || Ii < -1 || Ii > 7) throw new RangeError("Invalid value");
          for (Ui = li;; Ui++) {
            const Ri = 8 * Hi(Ui, ui),
              Wi = ji(ii, Ui);
            if (Wi <= Ri) {
              ei = Wi;
              break
            }
            if (Ui >= Gi) throw new RangeError("Data too long")
          }
          for (const Si of [Ri, Wi, mi]) vi && ei <= 8 * Hi(Ui, Si) && (ui = Si);
          const Di = [];
          for (const Ri of ii) {
            Qi(Ri.mode[0], 4, Di), Qi(Ri.numChars, ti(Ri.mode, Ui), Di);
            for (const ii of Ri.getData()) Di.push(ii)
          }
          const Zi = 8 * Hi(Ui, ui);
          Qi(0, Math.min(4, Zi - Di.length), Di), Qi(0, (8 - Di.length % 8) % 8, Di);
          for (let Ri = 236; Di.length < Zi; Ri ^= 253) Qi(Ri, 8, Di);
          const zi = Array.from({
            length: Math.ceil(Di.length / 8)
          }, (() => 0));
          return Di.forEach(((ii, ui) => zi[ui >>> 3] |= ii << 7 - (7 & ui))), new Xi(Ui, ui, zi, Ii)
        }(zi, li[Ui], Ii, vi, Di, Gi),
        si = function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!ui) return ii;
          const {
            size: Ui
          } = ii, Ri = Ui + 2 * ui;
          ii.size = Ri, ii.data.forEach((ii => {
            for (let Ui = 0; Ui < ui; Ui++) ii.unshift(!1), ii.push(!1)
          }));
          for (let ei = 0; ei < ui; ei++) ii.data.unshift(Array.from({
            length: Ri
          }, (ii => !1))), ii.data.push(Array.from({
            length: Ri
          }, (ii => !1)));
          const Wi = ei.Border;
          ii.types.forEach((ii => {
            for (let Ui = 0; Ui < ui; Ui++) ii.unshift(Wi), ii.push(Wi)
          }));
          for (let ei = 0; ei < ui; ei++) ii.types.unshift(Array.from({
            length: Ri
          }, (ii => Wi))), ii.types.push(Array.from({
            length: Ri
          }, (ii => Wi)));
          return ii
        }({
          version: di.version,
          maskPattern: di.mask,
          size: di.size,
          data: di.modules,
          types: di.types
        }, Zi);
      return ui?.invert && (si.data = si.data.map((ii => ii.map((ii => !ii))))), ui?.onEncoded?.(si), si
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);