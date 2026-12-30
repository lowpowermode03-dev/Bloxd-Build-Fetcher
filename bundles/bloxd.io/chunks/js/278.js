export const id = 278;
export const ids = [277, 278];
export const modules = {
  39980: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym
    });
    var am = Qm(5129),
      Xm = Qm(1469),
      Om = Qm(5124),
      nm = Qm(1934),
      gm = Qm(1375);

    function Ym(mm) {
      let {
        text: xm,
        shareLabel: Qm
      } = mm;
      const {
        t: Ym
      } = (0, Xm.A)(), [cm, Km] = (0, Om.m)(), ym = void 0 !== Qm && (0, Om.i)();
      return (0, gm.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, gm.jsx)("div", {
          className: "CopyTextRowText",
          children: xm
        }), (0, gm.jsx)(nm.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            ym ? (0, Om.l)(xm, {
              useShareSheet: !0,
              onOutcome: mm => {
                "copied" === mm && Km()
              }
            }) : (0, am.i)(xm).then(Km, (mm => {
              console.error("Failed to copy text:", mm)
            }))
          },
          disabled: cm,
          children: cm ? Ym("general:copied") : ym ? Qm : Ym("general:copy")
        })]
      })
    }
  },
  39974: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      DevPhoneTestOverlay: () => Dm
    });
    var am = Qm(54),
      Xm = Qm(39414),
      Om = Qm(758),
      nm = Qm(701),
      gm = Qm(39980),
      Ym = Qm(6747),
      cm = Qm(1582),
      Km = Qm(6783),
      ym = Qm(6790),
      em = Qm(1375);
    const Fm = "DevPhoneTest";

    function bm() {
      const [mm, xm] = (0, am.useState)((() => {
        if ((0, ym.l)(window.location.hostname, (0, Km.o)())) return window.location.href;
        const mm = (0, Km.v)();
        return null !== mm ? (0, ym.t)(window.location.href, mm) : void 0
      }));
      return (0, am.useEffect)((() => {
        if (void 0 !== mm) return;
        let Qm = !0;
        return async function() {
          if ((0, Om.j)(nm.d.localDomain)) return nm.d.localDomain;
          try {
            const mm = await fetch(Om.b, {
                cache: "no-store"
              }),
              {
                addresses: xm
              } = await mm.json();
            return Array.isArray(xm) && "string" === typeof xm[0] ? xm[0] : null
          } catch (mm) {
            return console.warn("The dev server gave no LAN address for the phone link", mm), null
          }
        }().then((mm => {
          Qm && xm((0, ym.o)(window.location.href, mm, (0, Km.o)()))
        })), () => {
          Qm = !1
        }
      }), [mm]), mm
    }

    function Vm(mm) {
      let {
        text: xm
      } = mm;
      const {
        data: Qm,
        size: Om
      } = (0, am.useMemo)((() => (0, Xm.encode)(xm, {
        ecc: "M",
        border: 4
      })), [xm]), nm = Qm.flatMap(((mm, xm) => mm.map(((mm, Qm) => mm ? `M${Qm} ${xm}h1v1h-1z` : "")))).join("");
      return (0, em.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${Om} ${Om}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": xm,
        children: [(0, em.jsx)("rect", {
          width: Om,
          height: Om,
          fill: "white"
        }), (0, em.jsx)("path", {
          d: nm,
          fill: "black"
        })]
      })
    }

    function Dm(mm) {
      let {
        onDismiss: xm
      } = mm;
      const Qm = bm(),
        Xm = (0, am.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, Ym.e)("skipped"), (0, am.useEffect)((() => ((0, cm.D)(Fm, {
        overridesPause: !0
      }), () => {
        (0, cm.B)(Fm)
      })), []);
      return (0, em.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, em.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your", " ", (0, em.jsx)("span", {
            "data-click-sound": "off",
            onClick: () => {
              const mm = performance.now();
              Xm.current = {
                run: (0, ym.k)(Xm.current.run, Xm.current.at, mm),
                at: mm
              }, Xm.current.run >= ym.e && ((0, Km.e)(), xm())
            },
            children: "p"
          }), "hone"]
        }), null === Qm && (0, em.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== Qm && void 0 !== Qm && (0, em.jsxs)(em.Fragment, {
          children: [(0, em.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, em.jsx)(Vm, {
            text: Qm
          }), (0, em.jsx)(gm.e, {
            text: Qm,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  39414: (mm, xm, Qm) => {
    Qm.d(xm, {
      encode: () => Nm
    });
    var am = (mm => (mm[mm.Border = -1] = "Border", mm[mm.Data = 0] = "Data", mm[mm.Function = 1] = "Function", mm[mm.Position = 2] = "Position", mm[mm.Timing = 3] = "Timing", mm[mm.Alignment = 4] = "Alignment", mm))(am || {});
    const Xm = [1, 0],
      Om = [2, 3],
      nm = [3, 2],
      gm = {
        L: [0, 1],
        M: Xm,
        Q: Om,
        H: nm
      },
      Ym = /^\d*$/,
      cm = /^[A-Z0-9 $%*+./:-]*$/,
      Km = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      ym = 1,
      em = 40,
      Fm = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      bm = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class Vm {
      constructor(mm, xm, Qm, am) {
        if (this.version = mm, this.ecc = xm, mm < ym || mm > em) throw new RangeError("Version value out of range");
        if (am < -1 || am > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * mm + 17;
        const Xm = Array.from({
          length: this.size
        }).fill(!1);
        for (let nm = 0; nm < this.size; nm++) this.modules.push(Xm.slice()), this.types.push(Xm.map((() => 0)));
        this.drawFunctionPatterns();
        const Om = this.addEccAndInterleave(Qm);
        if (this.drawCodewords(Om), -1 === am) {
          let mm = 1e9;
          for (let xm = 0; xm < 8; xm++) {
            this.applyMask(xm), this.drawFormatBits(xm);
            const Qm = this.getPenaltyScore();
            Qm < mm && (am = xm, mm = Qm), this.applyMask(xm)
          }
        }
        this.mask = am, this.applyMask(am), this.drawFormatBits(am)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(mm, xm) {
        return mm >= 0 && mm < this.size && xm >= 0 && xm < this.size && this.modules[xm][mm]
      }
      drawFunctionPatterns() {
        for (let Qm = 0; Qm < this.size; Qm++) this.setFunctionModule(6, Qm, Qm % 2 === 0, am.Timing), this.setFunctionModule(Qm, 6, Qm % 2 === 0, am.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const mm = this.getAlignmentPatternPositions(),
          xm = mm.length;
        for (let Qm = 0; Qm < xm; Qm++)
          for (let am = 0; am < xm; am++) 0 === Qm && 0 === am || 0 === Qm && am === xm - 1 || Qm === xm - 1 && 0 === am || this.drawAlignmentPattern(mm[Qm], mm[am]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(mm) {
        const xm = this.ecc[1] << 3 | mm;
        let Qm = xm;
        for (let Xm = 0; Xm < 10; Xm++) Qm = Qm << 1 ^ 1335 * (Qm >>> 9);
        const am = 21522 ^ (xm << 10 | Qm);
        for (let Xm = 0; Xm <= 5; Xm++) this.setFunctionModule(8, Xm, um(am, Xm));
        this.setFunctionModule(8, 7, um(am, 6)), this.setFunctionModule(8, 8, um(am, 7)), this.setFunctionModule(7, 8, um(am, 8));
        for (let Xm = 9; Xm < 15; Xm++) this.setFunctionModule(14 - Xm, 8, um(am, Xm));
        for (let Xm = 0; Xm < 8; Xm++) this.setFunctionModule(this.size - 1 - Xm, 8, um(am, Xm));
        for (let Xm = 8; Xm < 15; Xm++) this.setFunctionModule(8, this.size - 15 + Xm, um(am, Xm));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let mm = this.version;
        for (let Qm = 0; Qm < 12; Qm++) mm = mm << 1 ^ 7973 * (mm >>> 11);
        const xm = this.version << 12 | mm;
        for (let Qm = 0; Qm < 18; Qm++) {
          const mm = um(xm, Qm),
            am = this.size - 11 + Qm % 3,
            Xm = Math.floor(Qm / 3);
          this.setFunctionModule(am, Xm, mm), this.setFunctionModule(Xm, am, mm)
        }
      }
      drawFinderPattern(mm, xm) {
        for (let Qm = -4; Qm <= 4; Qm++)
          for (let Xm = -4; Xm <= 4; Xm++) {
            const Om = Math.max(Math.abs(Xm), Math.abs(Qm)),
              nm = mm + Xm,
              gm = xm + Qm;
            nm >= 0 && nm < this.size && gm >= 0 && gm < this.size && this.setFunctionModule(nm, gm, 2 !== Om && 4 !== Om, am.Position)
          }
      }
      drawAlignmentPattern(mm, xm) {
        for (let Qm = -2; Qm <= 2; Qm++)
          for (let Xm = -2; Xm <= 2; Xm++) this.setFunctionModule(mm + Xm, xm + Qm, 1 !== Math.max(Math.abs(Xm), Math.abs(Qm)), am.Alignment)
      }
      setFunctionModule(mm, xm, Qm) {
        let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : am.Function;
        this.modules[xm][mm] = Qm, this.types[xm][mm] = Xm
      }
      addEccAndInterleave(mm) {
        const xm = this.version,
          Qm = this.ecc;
        if (mm.length !== fm(xm, Qm)) throw new RangeError("Invalid argument");
        const am = bm[Qm[0]][xm],
          Xm = Fm[Qm[0]][xm],
          Om = Math.floor(Gm(xm) / 8),
          nm = am - Om % am,
          gm = Math.floor(Om / am),
          Ym = [],
          cm = function(mm) {
            if (mm < 1 || mm > 255) throw new RangeError("Degree out of range");
            const xm = [];
            for (let am = 0; am < mm - 1; am++) xm.push(0);
            xm.push(1);
            let Qm = 1;
            for (let am = 0; am < mm; am++) {
              for (let mm = 0; mm < xm.length; mm++) xm[mm] = Um(xm[mm], Qm), mm + 1 < xm.length && (xm[mm] ^= xm[mm + 1]);
              Qm = Um(Qm, 2)
            }
            return xm
          }(Xm);
        for (let ym = 0, em = 0; ym < am; ym++) {
          const xm = mm.slice(em, em + gm - Xm + (ym < nm ? 0 : 1));
          em += xm.length;
          const Qm = hm(xm, cm);
          ym < nm && xm.push(0), Ym.push(xm.concat(Qm))
        }
        const Km = [];
        for (let ym = 0; ym < Ym[0].length; ym++) Ym.forEach(((mm, xm) => {
          (ym !== gm - Xm || xm >= nm) && Km.push(mm[ym])
        }));
        return Km
      }
      drawCodewords(mm) {
        if (mm.length !== Math.floor(Gm(this.version) / 8)) throw new RangeError("Invalid argument");
        let xm = 0;
        for (let Qm = this.size - 1; Qm >= 1; Qm -= 2) {
          6 === Qm && (Qm = 5);
          for (let am = 0; am < this.size; am++)
            for (let Xm = 0; Xm < 2; Xm++) {
              const Om = Qm - Xm,
                nm = 0 === (Qm + 1 & 2) ? this.size - 1 - am : am;
              !this.types[nm][Om] && xm < 8 * mm.length && (this.modules[nm][Om] = um(mm[xm >>> 3], 7 - (7 & xm)), xm++)
            }
        }
      }
      applyMask(mm) {
        if (mm < 0 || mm > 7) throw new RangeError("Mask value out of range");
        for (let xm = 0; xm < this.size; xm++)
          for (let Qm = 0; Qm < this.size; Qm++) {
            let am;
            switch (mm) {
              case 0:
                am = (Qm + xm) % 2 === 0;
                break;
              case 1:
                am = xm % 2 === 0;
                break;
              case 2:
                am = Qm % 3 === 0;
                break;
              case 3:
                am = (Qm + xm) % 3 === 0;
                break;
              case 4:
                am = (Math.floor(Qm / 3) + Math.floor(xm / 2)) % 2 === 0;
                break;
              case 5:
                am = Qm * xm % 2 + Qm * xm % 3 === 0;
                break;
              case 6:
                am = (Qm * xm % 2 + Qm * xm % 3) % 2 === 0;
                break;
              case 7:
                am = ((Qm + xm) % 2 + Qm * xm % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[xm][Qm] && am && (this.modules[xm][Qm] = !this.modules[xm][Qm])
          }
      }
      getPenaltyScore() {
        let mm = 0;
        for (let am = 0; am < this.size; am++) {
          let xm = !1,
            Qm = 0;
          const Xm = [0, 0, 0, 0, 0, 0, 0];
          for (let Om = 0; Om < this.size; Om++) this.modules[am][Om] === xm ? (Qm++, 5 === Qm ? mm += 3 : Qm > 5 && mm++) : (this.finderPenaltyAddHistory(Qm, Xm), xm || (mm += 40 * this.finderPenaltyCountPatterns(Xm)), xm = this.modules[am][Om], Qm = 1);
          mm += 40 * this.finderPenaltyTerminateAndCount(xm, Qm, Xm)
        }
        for (let am = 0; am < this.size; am++) {
          let xm = !1,
            Qm = 0;
          const Xm = [0, 0, 0, 0, 0, 0, 0];
          for (let Om = 0; Om < this.size; Om++) this.modules[Om][am] === xm ? (Qm++, 5 === Qm ? mm += 3 : Qm > 5 && mm++) : (this.finderPenaltyAddHistory(Qm, Xm), xm || (mm += 40 * this.finderPenaltyCountPatterns(Xm)), xm = this.modules[Om][am], Qm = 1);
          mm += 40 * this.finderPenaltyTerminateAndCount(xm, Qm, Xm)
        }
        for (let am = 0; am < this.size - 1; am++)
          for (let xm = 0; xm < this.size - 1; xm++) {
            const Qm = this.modules[am][xm];
            Qm === this.modules[am][xm + 1] && Qm === this.modules[am + 1][xm] && Qm === this.modules[am + 1][xm + 1] && (mm += 3)
          }
        let xm = 0;
        for (const am of this.modules) xm = am.reduce(((mm, xm) => mm + (xm ? 1 : 0)), xm);
        const Qm = this.size * this.size;
        return mm += 10 * (Math.ceil(Math.abs(20 * xm - 10 * Qm) / Qm) - 1), mm
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const mm = Math.floor(this.version / 7) + 2,
            xm = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * mm - 2)),
            Qm = [6];
          for (let am = this.size - 7; Qm.length < mm; am -= xm) Qm.splice(1, 0, am);
          return Qm
        }
      }
      finderPenaltyCountPatterns(mm) {
        const xm = mm[1],
          Qm = xm > 0 && mm[2] === xm && mm[3] === 3 * xm && mm[4] === xm && mm[5] === xm;
        return (Qm && mm[0] >= 4 * xm && mm[6] >= xm ? 1 : 0) + (Qm && mm[6] >= 4 * xm && mm[0] >= xm ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(mm, xm, Qm) {
        return mm && (this.finderPenaltyAddHistory(xm, Qm), xm = 0), xm += this.size, this.finderPenaltyAddHistory(xm, Qm), this.finderPenaltyCountPatterns(Qm)
      }
      finderPenaltyAddHistory(mm, xm) {
        0 === xm[0] && (mm += this.size), xm.pop(), xm.unshift(mm)
      }
    }

    function Dm(mm, xm, Qm) {
      if (xm < 0 || xm > 31 || mm >>> xm !== 0) throw new RangeError("Value out of range");
      for (let am = xm - 1; am >= 0; am--) Qm.push(mm >>> am & 1)
    }

    function um(mm, xm) {
      return 0 !== (mm >>> xm & 1)
    }
    class Pm {
      constructor(mm, xm, Qm) {
        if (this.mode = mm, this.numChars = xm, this.bitData = Qm, xm < 0) throw new RangeError("Invalid argument");
        this.bitData = Qm.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const tm = [1, 10, 12, 14],
      Jm = [2, 9, 11, 13],
      Am = [4, 8, 16, 16];

    function Zm(mm, xm) {
      return mm[Math.floor((xm + 7) / 17) + 1]
    }

    function km(mm) {
      const xm = [];
      for (const Qm of mm) Dm(Qm, 8, xm);
      return new Pm(Am, mm.length, xm)
    }

    function om(mm) {
      if (!Tm(mm)) throw new RangeError("String contains non-numeric characters");
      const xm = [];
      for (let Qm = 0; Qm < mm.length;) {
        const am = Math.min(mm.length - Qm, 3);
        Dm(Number.parseInt(mm.substring(Qm, Qm + am), 10), 3 * am + 1, xm), Qm += am
      }
      return new Pm(tm, mm.length, xm)
    }

    function Sm(mm) {
      if (!rm(mm)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const xm = [];
      let Qm;
      for (Qm = 0; Qm + 2 <= mm.length; Qm += 2) {
        let am = 45 * Km.indexOf(mm.charAt(Qm));
        am += Km.indexOf(mm.charAt(Qm + 1)), Dm(am, 11, xm)
      }
      return Qm < mm.length && Dm(Km.indexOf(mm.charAt(Qm)), 6, xm), new Pm(Jm, mm.length, xm)
    }

    function Tm(mm) {
      return Ym.test(mm)
    }

    function rm(mm) {
      return cm.test(mm)
    }

    function dm(mm, xm) {
      let Qm = 0;
      for (const am of mm) {
        const mm = Zm(am.mode, xm);
        if (am.numChars >= 1 << mm) return Number.POSITIVE_INFINITY;
        Qm += 4 + mm + am.bitData.length
      }
      return Qm
    }

    function sm(mm) {
      mm = encodeURI(mm);
      const xm = [];
      for (let Qm = 0; Qm < mm.length; Qm++) "%" !== mm.charAt(Qm) ? xm.push(mm.charCodeAt(Qm)) : (xm.push(Number.parseInt(mm.substring(Qm + 1, Qm + 3), 16)), Qm += 2);
      return xm
    }

    function Gm(mm) {
      if (mm < ym || mm > em) throw new RangeError("Version number out of range");
      let xm = (16 * mm + 128) * mm + 64;
      if (mm >= 2) {
        const Qm = Math.floor(mm / 7) + 2;
        xm -= (25 * Qm - 10) * Qm - 55, mm >= 7 && (xm -= 36)
      }
      return xm
    }

    function fm(mm, xm) {
      return Math.floor(Gm(mm) / 8) - Fm[xm[0]][mm] * bm[xm[0]][mm]
    }

    function hm(mm, xm) {
      const Qm = xm.map((mm => 0));
      for (const am of mm) {
        const mm = am ^ Qm.shift();
        Qm.push(0), xm.forEach(((xm, am) => Qm[am] ^= Um(xm, mm)))
      }
      return Qm
    }

    function Um(mm, xm) {
      if (mm >>> 8 !== 0 || xm >>> 8 !== 0) throw new RangeError("Byte out of range");
      let Qm = 0;
      for (let am = 7; am >= 0; am--) Qm = Qm << 1 ^ 285 * (Qm >>> 7), Qm ^= (xm >>> am & 1) * mm;
      return Qm
    }

    function Nm(mm, xm) {
      const {
        ecc: Qm = "L",
        boostEcc: Ym = !1,
        minVersion: cm = 1,
        maxVersion: Km = 40,
        maskPattern: Fm = -1,
        border: bm = 1
      } = xm || {}, um = "string" === typeof mm ? "" === (Pm = mm) ? [] : Tm(Pm) ? [om(Pm)] : rm(Pm) ? [Sm(Pm)] : [km(sm(Pm))] : Array.isArray(mm) ? [km(mm)] : void 0;
      var Pm;
      if (!um) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof mm);
      const tm = function(mm, xm) {
          let Qm, am, gm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Ym = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            cm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Km = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(ym <= gm && gm <= Ym && Ym <= em) || cm < -1 || cm > 7) throw new RangeError("Invalid value");
          for (Qm = gm;; Qm++) {
            const Xm = 8 * fm(Qm, xm),
              Om = dm(mm, Qm);
            if (Om <= Xm) {
              am = Om;
              break
            }
            if (Qm >= Ym) throw new RangeError("Data too long")
          }
          for (const ym of [Xm, Om, nm]) Km && am <= 8 * fm(Qm, ym) && (xm = ym);
          const Fm = [];
          for (const Xm of mm) {
            Dm(Xm.mode[0], 4, Fm), Dm(Xm.numChars, Zm(Xm.mode, Qm), Fm);
            for (const mm of Xm.getData()) Fm.push(mm)
          }
          const bm = 8 * fm(Qm, xm);
          Dm(0, Math.min(4, bm - Fm.length), Fm), Dm(0, (8 - Fm.length % 8) % 8, Fm);
          for (let Xm = 236; Fm.length < bm; Xm ^= 253) Dm(Xm, 8, Fm);
          const um = Array.from({
            length: Math.ceil(Fm.length / 8)
          }, (() => 0));
          return Fm.forEach(((mm, xm) => um[xm >>> 3] |= mm << 7 - (7 & xm))), new Vm(Qm, xm, um, cm)
        }(um, gm[Qm], cm, Km, Fm, Ym),
        Jm = function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!xm) return mm;
          const {
            size: Qm
          } = mm, Xm = Qm + 2 * xm;
          mm.size = Xm, mm.data.forEach((mm => {
            for (let Qm = 0; Qm < xm; Qm++) mm.unshift(!1), mm.push(!1)
          }));
          for (let am = 0; am < xm; am++) mm.data.unshift(Array.from({
            length: Xm
          }, (mm => !1))), mm.data.push(Array.from({
            length: Xm
          }, (mm => !1)));
          const Om = am.Border;
          mm.types.forEach((mm => {
            for (let Qm = 0; Qm < xm; Qm++) mm.unshift(Om), mm.push(Om)
          }));
          for (let am = 0; am < xm; am++) mm.types.unshift(Array.from({
            length: Xm
          }, (mm => Om))), mm.types.push(Array.from({
            length: Xm
          }, (mm => Om)));
          return mm
        }({
          version: tm.version,
          maskPattern: tm.mask,
          size: tm.size,
          data: tm.modules,
          types: tm.types
        }, bm);
      return xm?.invert && (Jm.data = Jm.data.map((mm => mm.map((mm => !mm))))), xm?.onEncoded?.(Jm), Jm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);