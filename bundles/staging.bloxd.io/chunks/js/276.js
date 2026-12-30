export const id = 276;
export const ids = [275, 276];
export const modules = {
  39901: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm
    });
    var dm = Um(6100),
      xm = Um(1471),
      Am = Um(6127),
      Dm = Um(1946),
      Bm = Um(1361);

    function Pm(mm) {
      let {
        text: Hm,
        shareLabel: Um
      } = mm;
      const {
        t: Pm
      } = (0, xm.I)(), [Lm, Fm] = (0, Am.k)(), hm = void 0 !== Um && (0, Am.e)();
      return (0, Bm.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Bm.jsx)("div", {
          className: "CopyTextRowText",
          children: Hm
        }), (0, Bm.jsx)(Dm.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            hm ? (0, Am.g)(Hm, {
              useShareSheet: !0,
              onOutcome: mm => {
                "copied" === mm && Fm()
              }
            }) : (0, dm.g)(Hm).then(Fm, (mm => {
              console.error("Failed to copy text:", mm)
            }))
          },
          disabled: Lm,
          children: Lm ? Pm("general:copied") : hm ? Um : Pm("general:copy")
        })]
      })
    }
  },
  40269: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      DevPhoneTestOverlay: () => lm
    });
    var dm = Um(50),
      xm = Um(39717),
      Am = Um(884),
      Dm = Um(768),
      Bm = Um(39901),
      Pm = Um(6696),
      Lm = Um(1592),
      Fm = Um(6732),
      hm = Um(6736),
      bm = Um(1361);
    const am = "DevPhoneTest";

    function km() {
      const [mm, Hm] = (0, dm.useState)((() => {
        if ((0, hm.o)(window.location.hostname, (0, Fm.s)())) return window.location.href;
        const mm = (0, Fm.x)();
        return null !== mm ? (0, hm.x)(window.location.href, mm) : void 0
      }));
      return (0, dm.useEffect)((() => {
        if (void 0 !== mm) return;
        let Um = !0;
        return async function() {
          if ((0, Am.r)(Dm.c.localDomain)) return Dm.c.localDomain;
          try {
            const mm = await fetch(Am.e, {
                cache: "no-store"
              }),
              {
                addresses: Hm
              } = await mm.json();
            return Array.isArray(Hm) && "string" === typeof Hm[0] ? Hm[0] : null
          } catch (mm) {
            return console.warn("The dev server gave no LAN address for the phone link", mm), null
          }
        }().then((mm => {
          Um && Hm((0, hm.s)(window.location.href, mm, (0, Fm.s)()))
        })), () => {
          Um = !1
        }
      }), [mm]), mm
    }

    function Rm(mm) {
      let {
        text: Hm
      } = mm;
      const {
        data: Um,
        size: Am
      } = (0, dm.useMemo)((() => (0, xm.encode)(Hm, {
        ecc: "M",
        border: 4
      })), [Hm]), Dm = Um.flatMap(((mm, Hm) => mm.map(((mm, Um) => mm ? `M${Um} ${Hm}h1v1h-1z` : "")))).join("");
      return (0, bm.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${Am} ${Am}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": Hm,
        children: [(0, bm.jsx)("rect", {
          width: Am,
          height: Am,
          fill: "white"
        }), (0, bm.jsx)("path", {
          d: Dm,
          fill: "black"
        })]
      })
    }

    function lm(mm) {
      let {
        onDismiss: Hm
      } = mm;
      const Um = km(),
        xm = (0, dm.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, Pm.g)("skipped"), (0, dm.useEffect)((() => ((0, Lm.x)(am, {
        overridesPause: !0
      }), () => {
        (0, Lm.u)(am)
      })), []);
      return (0, bm.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, bm.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your", " ", (0, bm.jsx)("span", {
            "data-click-sound": "off",
            onClick: () => {
              const mm = performance.now();
              xm.current = {
                run: (0, hm.k)(xm.current.run, xm.current.at, mm),
                at: mm
              }, xm.current.run >= hm.e && ((0, Fm.e)(), Hm())
            },
            children: "p"
          }), "hone"]
        }), null === Um && (0, bm.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== Um && void 0 !== Um && (0, bm.jsxs)(bm.Fragment, {
          children: [(0, bm.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, bm.jsx)(Rm, {
            text: Um
          }), (0, bm.jsx)(Bm.d, {
            text: Um,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  39717: (mm, Hm, Um) => {
    Um.d(Hm, {
      encode: () => Jm
    });
    var dm = (mm => (mm[mm.Border = -1] = "Border", mm[mm.Data = 0] = "Data", mm[mm.Function = 1] = "Function", mm[mm.Position = 2] = "Position", mm[mm.Timing = 3] = "Timing", mm[mm.Alignment = 4] = "Alignment", mm))(dm || {});
    const xm = [1, 0],
      Am = [2, 3],
      Dm = [3, 2],
      Bm = {
        L: [0, 1],
        M: xm,
        Q: Am,
        H: Dm
      },
      Pm = /^\d*$/,
      Lm = /^[A-Z0-9 $%*+./:-]*$/,
      Fm = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      hm = 1,
      bm = 40,
      am = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      km = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class Rm {
      constructor(mm, Hm, Um, dm) {
        if (this.version = mm, this.ecc = Hm, mm < hm || mm > bm) throw new RangeError("Version value out of range");
        if (dm < -1 || dm > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * mm + 17;
        const xm = Array.from({
          length: this.size
        }).fill(!1);
        for (let Dm = 0; Dm < this.size; Dm++) this.modules.push(xm.slice()), this.types.push(xm.map((() => 0)));
        this.drawFunctionPatterns();
        const Am = this.addEccAndInterleave(Um);
        if (this.drawCodewords(Am), -1 === dm) {
          let mm = 1e9;
          for (let Hm = 0; Hm < 8; Hm++) {
            this.applyMask(Hm), this.drawFormatBits(Hm);
            const Um = this.getPenaltyScore();
            Um < mm && (dm = Hm, mm = Um), this.applyMask(Hm)
          }
        }
        this.mask = dm, this.applyMask(dm), this.drawFormatBits(dm)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(mm, Hm) {
        return mm >= 0 && mm < this.size && Hm >= 0 && Hm < this.size && this.modules[Hm][mm]
      }
      drawFunctionPatterns() {
        for (let Um = 0; Um < this.size; Um++) this.setFunctionModule(6, Um, Um % 2 === 0, dm.Timing), this.setFunctionModule(Um, 6, Um % 2 === 0, dm.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const mm = this.getAlignmentPatternPositions(),
          Hm = mm.length;
        for (let Um = 0; Um < Hm; Um++)
          for (let dm = 0; dm < Hm; dm++) 0 === Um && 0 === dm || 0 === Um && dm === Hm - 1 || Um === Hm - 1 && 0 === dm || this.drawAlignmentPattern(mm[Um], mm[dm]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(mm) {
        const Hm = this.ecc[1] << 3 | mm;
        let Um = Hm;
        for (let xm = 0; xm < 10; xm++) Um = Um << 1 ^ 1335 * (Um >>> 9);
        const dm = 21522 ^ (Hm << 10 | Um);
        for (let xm = 0; xm <= 5; xm++) this.setFunctionModule(8, xm, Im(dm, xm));
        this.setFunctionModule(8, 7, Im(dm, 6)), this.setFunctionModule(8, 8, Im(dm, 7)), this.setFunctionModule(7, 8, Im(dm, 8));
        for (let xm = 9; xm < 15; xm++) this.setFunctionModule(14 - xm, 8, Im(dm, xm));
        for (let xm = 0; xm < 8; xm++) this.setFunctionModule(this.size - 1 - xm, 8, Im(dm, xm));
        for (let xm = 8; xm < 15; xm++) this.setFunctionModule(8, this.size - 15 + xm, Im(dm, xm));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let mm = this.version;
        for (let Um = 0; Um < 12; Um++) mm = mm << 1 ^ 7973 * (mm >>> 11);
        const Hm = this.version << 12 | mm;
        for (let Um = 0; Um < 18; Um++) {
          const mm = Im(Hm, Um),
            dm = this.size - 11 + Um % 3,
            xm = Math.floor(Um / 3);
          this.setFunctionModule(dm, xm, mm), this.setFunctionModule(xm, dm, mm)
        }
      }
      drawFinderPattern(mm, Hm) {
        for (let Um = -4; Um <= 4; Um++)
          for (let xm = -4; xm <= 4; xm++) {
            const Am = Math.max(Math.abs(xm), Math.abs(Um)),
              Dm = mm + xm,
              Bm = Hm + Um;
            Dm >= 0 && Dm < this.size && Bm >= 0 && Bm < this.size && this.setFunctionModule(Dm, Bm, 2 !== Am && 4 !== Am, dm.Position)
          }
      }
      drawAlignmentPattern(mm, Hm) {
        for (let Um = -2; Um <= 2; Um++)
          for (let xm = -2; xm <= 2; xm++) this.setFunctionModule(mm + xm, Hm + Um, 1 !== Math.max(Math.abs(xm), Math.abs(Um)), dm.Alignment)
      }
      setFunctionModule(mm, Hm, Um) {
        let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dm.Function;
        this.modules[Hm][mm] = Um, this.types[Hm][mm] = xm
      }
      addEccAndInterleave(mm) {
        const Hm = this.version,
          Um = this.ecc;
        if (mm.length !== nm(Hm, Um)) throw new RangeError("Invalid argument");
        const dm = km[Um[0]][Hm],
          xm = am[Um[0]][Hm],
          Am = Math.floor(Cm(Hm) / 8),
          Dm = dm - Am % dm,
          Bm = Math.floor(Am / dm),
          Pm = [],
          Lm = function(mm) {
            if (mm < 1 || mm > 255) throw new RangeError("Degree out of range");
            const Hm = [];
            for (let dm = 0; dm < mm - 1; dm++) Hm.push(0);
            Hm.push(1);
            let Um = 1;
            for (let dm = 0; dm < mm; dm++) {
              for (let mm = 0; mm < Hm.length; mm++) Hm[mm] = zm(Hm[mm], Um), mm + 1 < Hm.length && (Hm[mm] ^= Hm[mm + 1]);
              Um = zm(Um, 2)
            }
            return Hm
          }(xm);
        for (let hm = 0, bm = 0; hm < dm; hm++) {
          const Hm = mm.slice(bm, bm + Bm - xm + (hm < Dm ? 0 : 1));
          bm += Hm.length;
          const Um = om(Hm, Lm);
          hm < Dm && Hm.push(0), Pm.push(Hm.concat(Um))
        }
        const Fm = [];
        for (let hm = 0; hm < Pm[0].length; hm++) Pm.forEach(((mm, Hm) => {
          (hm !== Bm - xm || Hm >= Dm) && Fm.push(mm[hm])
        }));
        return Fm
      }
      drawCodewords(mm) {
        if (mm.length !== Math.floor(Cm(this.version) / 8)) throw new RangeError("Invalid argument");
        let Hm = 0;
        for (let Um = this.size - 1; Um >= 1; Um -= 2) {
          6 === Um && (Um = 5);
          for (let dm = 0; dm < this.size; dm++)
            for (let xm = 0; xm < 2; xm++) {
              const Am = Um - xm,
                Dm = 0 === (Um + 1 & 2) ? this.size - 1 - dm : dm;
              !this.types[Dm][Am] && Hm < 8 * mm.length && (this.modules[Dm][Am] = Im(mm[Hm >>> 3], 7 - (7 & Hm)), Hm++)
            }
        }
      }
      applyMask(mm) {
        if (mm < 0 || mm > 7) throw new RangeError("Mask value out of range");
        for (let Hm = 0; Hm < this.size; Hm++)
          for (let Um = 0; Um < this.size; Um++) {
            let dm;
            switch (mm) {
              case 0:
                dm = (Um + Hm) % 2 === 0;
                break;
              case 1:
                dm = Hm % 2 === 0;
                break;
              case 2:
                dm = Um % 3 === 0;
                break;
              case 3:
                dm = (Um + Hm) % 3 === 0;
                break;
              case 4:
                dm = (Math.floor(Um / 3) + Math.floor(Hm / 2)) % 2 === 0;
                break;
              case 5:
                dm = Um * Hm % 2 + Um * Hm % 3 === 0;
                break;
              case 6:
                dm = (Um * Hm % 2 + Um * Hm % 3) % 2 === 0;
                break;
              case 7:
                dm = ((Um + Hm) % 2 + Um * Hm % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[Hm][Um] && dm && (this.modules[Hm][Um] = !this.modules[Hm][Um])
          }
      }
      getPenaltyScore() {
        let mm = 0;
        for (let dm = 0; dm < this.size; dm++) {
          let Hm = !1,
            Um = 0;
          const xm = [0, 0, 0, 0, 0, 0, 0];
          for (let Am = 0; Am < this.size; Am++) this.modules[dm][Am] === Hm ? (Um++, 5 === Um ? mm += 3 : Um > 5 && mm++) : (this.finderPenaltyAddHistory(Um, xm), Hm || (mm += 40 * this.finderPenaltyCountPatterns(xm)), Hm = this.modules[dm][Am], Um = 1);
          mm += 40 * this.finderPenaltyTerminateAndCount(Hm, Um, xm)
        }
        for (let dm = 0; dm < this.size; dm++) {
          let Hm = !1,
            Um = 0;
          const xm = [0, 0, 0, 0, 0, 0, 0];
          for (let Am = 0; Am < this.size; Am++) this.modules[Am][dm] === Hm ? (Um++, 5 === Um ? mm += 3 : Um > 5 && mm++) : (this.finderPenaltyAddHistory(Um, xm), Hm || (mm += 40 * this.finderPenaltyCountPatterns(xm)), Hm = this.modules[Am][dm], Um = 1);
          mm += 40 * this.finderPenaltyTerminateAndCount(Hm, Um, xm)
        }
        for (let dm = 0; dm < this.size - 1; dm++)
          for (let Hm = 0; Hm < this.size - 1; Hm++) {
            const Um = this.modules[dm][Hm];
            Um === this.modules[dm][Hm + 1] && Um === this.modules[dm + 1][Hm] && Um === this.modules[dm + 1][Hm + 1] && (mm += 3)
          }
        let Hm = 0;
        for (const dm of this.modules) Hm = dm.reduce(((mm, Hm) => mm + (Hm ? 1 : 0)), Hm);
        const Um = this.size * this.size;
        return mm += 10 * (Math.ceil(Math.abs(20 * Hm - 10 * Um) / Um) - 1), mm
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const mm = Math.floor(this.version / 7) + 2,
            Hm = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * mm - 2)),
            Um = [6];
          for (let dm = this.size - 7; Um.length < mm; dm -= Hm) Um.splice(1, 0, dm);
          return Um
        }
      }
      finderPenaltyCountPatterns(mm) {
        const Hm = mm[1],
          Um = Hm > 0 && mm[2] === Hm && mm[3] === 3 * Hm && mm[4] === Hm && mm[5] === Hm;
        return (Um && mm[0] >= 4 * Hm && mm[6] >= Hm ? 1 : 0) + (Um && mm[6] >= 4 * Hm && mm[0] >= Hm ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(mm, Hm, Um) {
        return mm && (this.finderPenaltyAddHistory(Hm, Um), Hm = 0), Hm += this.size, this.finderPenaltyAddHistory(Hm, Um), this.finderPenaltyCountPatterns(Um)
      }
      finderPenaltyAddHistory(mm, Hm) {
        0 === Hm[0] && (mm += this.size), Hm.pop(), Hm.unshift(mm)
      }
    }

    function lm(mm, Hm, Um) {
      if (Hm < 0 || Hm > 31 || mm >>> Hm !== 0) throw new RangeError("Value out of range");
      for (let dm = Hm - 1; dm >= 0; dm--) Um.push(mm >>> dm & 1)
    }

    function Im(mm, Hm) {
      return 0 !== (mm >>> Hm & 1)
    }
    class Nm {
      constructor(mm, Hm, Um) {
        if (this.mode = mm, this.numChars = Hm, this.bitData = Um, Hm < 0) throw new RangeError("Invalid argument");
        this.bitData = Um.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const sm = [1, 10, 12, 14],
      pm = [2, 9, 11, 13],
      Mm = [4, 8, 16, 16];

    function Km(mm, Hm) {
      return mm[Math.floor((Hm + 7) / 17) + 1]
    }

    function Qm(mm) {
      const Hm = [];
      for (const Um of mm) lm(Um, 8, Hm);
      return new Nm(Mm, mm.length, Hm)
    }

    function qm(mm) {
      if (!Xm(mm)) throw new RangeError("String contains non-numeric characters");
      const Hm = [];
      for (let Um = 0; Um < mm.length;) {
        const dm = Math.min(mm.length - Um, 3);
        lm(Number.parseInt(mm.substring(Um, Um + dm), 10), 3 * dm + 1, Hm), Um += dm
      }
      return new Nm(sm, mm.length, Hm)
    }

    function cm(mm) {
      if (!tm(mm)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const Hm = [];
      let Um;
      for (Um = 0; Um + 2 <= mm.length; Um += 2) {
        let dm = 45 * Fm.indexOf(mm.charAt(Um));
        dm += Fm.indexOf(mm.charAt(Um + 1)), lm(dm, 11, Hm)
      }
      return Um < mm.length && lm(Fm.indexOf(mm.charAt(Um)), 6, Hm), new Nm(pm, mm.length, Hm)
    }

    function Xm(mm) {
      return Pm.test(mm)
    }

    function tm(mm) {
      return Lm.test(mm)
    }

    function jm(mm, Hm) {
      let Um = 0;
      for (const dm of mm) {
        const mm = Km(dm.mode, Hm);
        if (dm.numChars >= 1 << mm) return Number.POSITIVE_INFINITY;
        Um += 4 + mm + dm.bitData.length
      }
      return Um
    }

    function Zm(mm) {
      mm = encodeURI(mm);
      const Hm = [];
      for (let Um = 0; Um < mm.length; Um++) "%" !== mm.charAt(Um) ? Hm.push(mm.charCodeAt(Um)) : (Hm.push(Number.parseInt(mm.substring(Um + 1, Um + 3), 16)), Um += 2);
      return Hm
    }

    function Cm(mm) {
      if (mm < hm || mm > bm) throw new RangeError("Version number out of range");
      let Hm = (16 * mm + 128) * mm + 64;
      if (mm >= 2) {
        const Um = Math.floor(mm / 7) + 2;
        Hm -= (25 * Um - 10) * Um - 55, mm >= 7 && (Hm -= 36)
      }
      return Hm
    }

    function nm(mm, Hm) {
      return Math.floor(Cm(mm) / 8) - am[Hm[0]][mm] * km[Hm[0]][mm]
    }

    function om(mm, Hm) {
      const Um = Hm.map((mm => 0));
      for (const dm of mm) {
        const mm = dm ^ Um.shift();
        Um.push(0), Hm.forEach(((Hm, dm) => Um[dm] ^= zm(Hm, mm)))
      }
      return Um
    }

    function zm(mm, Hm) {
      if (mm >>> 8 !== 0 || Hm >>> 8 !== 0) throw new RangeError("Byte out of range");
      let Um = 0;
      for (let dm = 7; dm >= 0; dm--) Um = Um << 1 ^ 285 * (Um >>> 7), Um ^= (Hm >>> dm & 1) * mm;
      return Um
    }

    function Jm(mm, Hm) {
      const {
        ecc: Um = "L",
        boostEcc: Pm = !1,
        minVersion: Lm = 1,
        maxVersion: Fm = 40,
        maskPattern: am = -1,
        border: km = 1
      } = Hm || {}, Im = "string" === typeof mm ? "" === (Nm = mm) ? [] : Xm(Nm) ? [qm(Nm)] : tm(Nm) ? [cm(Nm)] : [Qm(Zm(Nm))] : Array.isArray(mm) ? [Qm(mm)] : void 0;
      var Nm;
      if (!Im) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof mm);
      const sm = function(mm, Hm) {
          let Um, dm, Bm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Pm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            Lm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Fm = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(hm <= Bm && Bm <= Pm && Pm <= bm) || Lm < -1 || Lm > 7) throw new RangeError("Invalid value");
          for (Um = Bm;; Um++) {
            const xm = 8 * nm(Um, Hm),
              Am = jm(mm, Um);
            if (Am <= xm) {
              dm = Am;
              break
            }
            if (Um >= Pm) throw new RangeError("Data too long")
          }
          for (const hm of [xm, Am, Dm]) Fm && dm <= 8 * nm(Um, hm) && (Hm = hm);
          const am = [];
          for (const xm of mm) {
            lm(xm.mode[0], 4, am), lm(xm.numChars, Km(xm.mode, Um), am);
            for (const mm of xm.getData()) am.push(mm)
          }
          const km = 8 * nm(Um, Hm);
          lm(0, Math.min(4, km - am.length), am), lm(0, (8 - am.length % 8) % 8, am);
          for (let xm = 236; am.length < km; xm ^= 253) lm(xm, 8, am);
          const Im = Array.from({
            length: Math.ceil(am.length / 8)
          }, (() => 0));
          return am.forEach(((mm, Hm) => Im[Hm >>> 3] |= mm << 7 - (7 & Hm))), new Rm(Um, Hm, Im, Lm)
        }(Im, Bm[Um], Lm, Fm, am, Pm),
        pm = function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!Hm) return mm;
          const {
            size: Um
          } = mm, xm = Um + 2 * Hm;
          mm.size = xm, mm.data.forEach((mm => {
            for (let Um = 0; Um < Hm; Um++) mm.unshift(!1), mm.push(!1)
          }));
          for (let dm = 0; dm < Hm; dm++) mm.data.unshift(Array.from({
            length: xm
          }, (mm => !1))), mm.data.push(Array.from({
            length: xm
          }, (mm => !1)));
          const Am = dm.Border;
          mm.types.forEach((mm => {
            for (let Um = 0; Um < Hm; Um++) mm.unshift(Am), mm.push(Am)
          }));
          for (let dm = 0; dm < Hm; dm++) mm.types.unshift(Array.from({
            length: xm
          }, (mm => Am))), mm.types.push(Array.from({
            length: xm
          }, (mm => Am)));
          return mm
        }({
          version: sm.version,
          maskPattern: sm.mask,
          size: sm.size,
          data: sm.modules,
          types: sm.types
        }, km);
      return Hm?.invert && (pm.data = pm.data.map((mm => mm.map((mm => !mm))))), Hm?.onEncoded?.(pm), pm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);