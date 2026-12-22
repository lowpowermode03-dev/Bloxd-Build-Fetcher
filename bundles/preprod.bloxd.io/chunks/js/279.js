export const id = 279;
export const ids = [278, 279];
export const modules = {
  39004: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk
    });
    var Qk = Gk(5436),
      hk = Gk(1424),
      ck = Gk(5482),
      xk = Gk(1913),
      Hk = Gk(1322);

    function Jk(kk) {
      let {
        text: mk,
        shareLabel: Gk
      } = kk;
      const {
        t: Jk
      } = (0, hk.F)(), [dk, Zk] = (0, ck.m)(), jk = void 0 !== Gk && (0, ck.i)();
      return (0, Hk.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Hk.jsx)("div", {
          className: "CopyTextRowText",
          children: mk
        }), (0, Hk.jsx)(xk.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            jk ? (0, ck.k)(mk, {
              useShareSheet: !0,
              onOutcome: kk => {
                "copied" === kk && Zk()
              }
            }) : ((0, Qk.g)(mk).catch((kk => {
              console.error("Failed to copy text:", kk)
            })), Zk())
          },
          disabled: dk,
          children: dk ? Jk("general:copied") : jk ? Gk : Jk("general:copy")
        })]
      })
    }
  },
  39359: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      DevPhoneTestOverlay: () => Uk
    });
    var Qk = Gk(68),
      hk = Gk(38875),
      ck = Gk(871),
      xk = Gk(420),
      Hk = Gk(39004),
      Jk = Gk(6090),
      dk = Gk(1542),
      Zk = Gk(6121),
      jk = Gk(6127),
      Mk = Gk(1322);
    const nk = "DevPhoneTest";

    function ek() {
      const [kk, mk] = (0, Qk.useState)((() => {
        if ((0, jk.p)(window.location.hostname, (0, Zk.k)())) return window.location.href;
        const kk = (0, Zk.q)();
        return null !== kk ? (0, jk.w)(window.location.href, kk) : void 0
      }));
      return (0, Qk.useEffect)((() => {
        if (void 0 !== kk) return;
        let Gk = !0;
        return async function() {
          if ((0, ck.l)(xk.e.localDomain)) return xk.e.localDomain;
          try {
            const kk = await fetch(ck.e, {
                cache: "no-store"
              }),
              {
                addresses: mk
              } = await kk.json();
            return Array.isArray(mk) && "string" === typeof mk[0] ? mk[0] : null
          } catch (kk) {
            return console.warn("The dev server gave no LAN address for the phone link", kk), null
          }
        }().then((kk => {
          Gk && mk((0, jk.t)(window.location.href, kk, (0, Zk.k)()))
        })), () => {
          Gk = !1
        }
      }), [kk]), kk
    }

    function Xk(kk) {
      let {
        text: mk
      } = kk;
      const {
        data: Gk,
        size: ck
      } = (0, Qk.useMemo)((() => (0, hk.encode)(mk, {
        ecc: "M",
        border: 4
      })), [mk]), xk = Gk.flatMap(((kk, mk) => kk.map(((kk, Gk) => kk ? `M${Gk} ${mk}h1v1h-1z` : "")))).join("");
      return (0, Mk.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${ck} ${ck}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": mk,
        children: [(0, Mk.jsx)("rect", {
          width: ck,
          height: ck,
          fill: "white"
        }), (0, Mk.jsx)("path", {
          d: xk,
          fill: "black"
        })]
      })
    }

    function Uk(kk) {
      let {
        onDismiss: mk
      } = kk;
      const Gk = ek(),
        hk = (0, Qk.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, Jk.h)("skipped"), (0, Qk.useEffect)((() => ((0, dk.C)(nk, {
        overridesPause: !0
      }), () => {
        (0, dk.y)(nk)
      })), []);
      return (0, Mk.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, Mk.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, Mk.jsx)("span", {
            onClick: () => {
              const kk = performance.now();
              hk.current = {
                run: (0, jk.m)(hk.current.run, hk.current.at, kk),
                at: kk
              }, hk.current.run >= jk.e && ((0, Zk.c)(), mk())
            },
            children: "p"
          }), "hone"]
        }), null === Gk && (0, Mk.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== Gk && void 0 !== Gk && (0, Mk.jsxs)(Mk.Fragment, {
          children: [(0, Mk.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, Mk.jsx)(Xk, {
            text: Gk
          }), (0, Mk.jsx)(Hk.c, {
            text: Gk,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  38875: (kk, mk, Gk) => {
    Gk.d(mk, {
      encode: () => Ek
    });
    var Qk = (kk => (kk[kk.Border = -1] = "Border", kk[kk.Data = 0] = "Data", kk[kk.Function = 1] = "Function", kk[kk.Position = 2] = "Position", kk[kk.Timing = 3] = "Timing", kk[kk.Alignment = 4] = "Alignment", kk))(Qk || {});
    const hk = [1, 0],
      ck = [2, 3],
      xk = [3, 2],
      Hk = {
        L: [0, 1],
        M: hk,
        Q: ck,
        H: xk
      },
      Jk = /^\d*$/,
      dk = /^[A-Z0-9 $%*+./:-]*$/,
      Zk = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      jk = 1,
      Mk = 40,
      nk = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      ek = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class Xk {
      constructor(kk, mk, Gk, Qk) {
        if (this.version = kk, this.ecc = mk, kk < jk || kk > Mk) throw new RangeError("Version value out of range");
        if (Qk < -1 || Qk > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * kk + 17;
        const hk = Array.from({
          length: this.size
        }).fill(!1);
        for (let xk = 0; xk < this.size; xk++) this.modules.push(hk.slice()), this.types.push(hk.map((() => 0)));
        this.drawFunctionPatterns();
        const ck = this.addEccAndInterleave(Gk);
        if (this.drawCodewords(ck), -1 === Qk) {
          let kk = 1e9;
          for (let mk = 0; mk < 8; mk++) {
            this.applyMask(mk), this.drawFormatBits(mk);
            const Gk = this.getPenaltyScore();
            Gk < kk && (Qk = mk, kk = Gk), this.applyMask(mk)
          }
        }
        this.mask = Qk, this.applyMask(Qk), this.drawFormatBits(Qk)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(kk, mk) {
        return kk >= 0 && kk < this.size && mk >= 0 && mk < this.size && this.modules[mk][kk]
      }
      drawFunctionPatterns() {
        for (let Gk = 0; Gk < this.size; Gk++) this.setFunctionModule(6, Gk, Gk % 2 === 0, Qk.Timing), this.setFunctionModule(Gk, 6, Gk % 2 === 0, Qk.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const kk = this.getAlignmentPatternPositions(),
          mk = kk.length;
        for (let Gk = 0; Gk < mk; Gk++)
          for (let Qk = 0; Qk < mk; Qk++) 0 === Gk && 0 === Qk || 0 === Gk && Qk === mk - 1 || Gk === mk - 1 && 0 === Qk || this.drawAlignmentPattern(kk[Gk], kk[Qk]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(kk) {
        const mk = this.ecc[1] << 3 | kk;
        let Gk = mk;
        for (let hk = 0; hk < 10; hk++) Gk = Gk << 1 ^ 1335 * (Gk >>> 9);
        const Qk = 21522 ^ (mk << 10 | Gk);
        for (let hk = 0; hk <= 5; hk++) this.setFunctionModule(8, hk, gk(Qk, hk));
        this.setFunctionModule(8, 7, gk(Qk, 6)), this.setFunctionModule(8, 8, gk(Qk, 7)), this.setFunctionModule(7, 8, gk(Qk, 8));
        for (let hk = 9; hk < 15; hk++) this.setFunctionModule(14 - hk, 8, gk(Qk, hk));
        for (let hk = 0; hk < 8; hk++) this.setFunctionModule(this.size - 1 - hk, 8, gk(Qk, hk));
        for (let hk = 8; hk < 15; hk++) this.setFunctionModule(8, this.size - 15 + hk, gk(Qk, hk));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let kk = this.version;
        for (let Gk = 0; Gk < 12; Gk++) kk = kk << 1 ^ 7973 * (kk >>> 11);
        const mk = this.version << 12 | kk;
        for (let Gk = 0; Gk < 18; Gk++) {
          const kk = gk(mk, Gk),
            Qk = this.size - 11 + Gk % 3,
            hk = Math.floor(Gk / 3);
          this.setFunctionModule(Qk, hk, kk), this.setFunctionModule(hk, Qk, kk)
        }
      }
      drawFinderPattern(kk, mk) {
        for (let Gk = -4; Gk <= 4; Gk++)
          for (let hk = -4; hk <= 4; hk++) {
            const ck = Math.max(Math.abs(hk), Math.abs(Gk)),
              xk = kk + hk,
              Hk = mk + Gk;
            xk >= 0 && xk < this.size && Hk >= 0 && Hk < this.size && this.setFunctionModule(xk, Hk, 2 !== ck && 4 !== ck, Qk.Position)
          }
      }
      drawAlignmentPattern(kk, mk) {
        for (let Gk = -2; Gk <= 2; Gk++)
          for (let hk = -2; hk <= 2; hk++) this.setFunctionModule(kk + hk, mk + Gk, 1 !== Math.max(Math.abs(hk), Math.abs(Gk)), Qk.Alignment)
      }
      setFunctionModule(kk, mk, Gk) {
        let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qk.Function;
        this.modules[mk][kk] = Gk, this.types[mk][kk] = hk
      }
      addEccAndInterleave(kk) {
        const mk = this.version,
          Gk = this.ecc;
        if (kk.length !== Dk(mk, Gk)) throw new RangeError("Invalid argument");
        const Qk = ek[Gk[0]][mk],
          hk = nk[Gk[0]][mk],
          ck = Math.floor(uk(mk) / 8),
          xk = Qk - ck % Qk,
          Hk = Math.floor(ck / Qk),
          Jk = [],
          dk = function(kk) {
            if (kk < 1 || kk > 255) throw new RangeError("Degree out of range");
            const mk = [];
            for (let Qk = 0; Qk < kk - 1; Qk++) mk.push(0);
            mk.push(1);
            let Gk = 1;
            for (let Qk = 0; Qk < kk; Qk++) {
              for (let kk = 0; kk < mk.length; kk++) mk[kk] = wk(mk[kk], Gk), kk + 1 < mk.length && (mk[kk] ^= mk[kk + 1]);
              Gk = wk(Gk, 2)
            }
            return mk
          }(hk);
        for (let jk = 0, Mk = 0; jk < Qk; jk++) {
          const mk = kk.slice(Mk, Mk + Hk - hk + (jk < xk ? 0 : 1));
          Mk += mk.length;
          const Gk = ak(mk, dk);
          jk < xk && mk.push(0), Jk.push(mk.concat(Gk))
        }
        const Zk = [];
        for (let jk = 0; jk < Jk[0].length; jk++) Jk.forEach(((kk, mk) => {
          (jk !== Hk - hk || mk >= xk) && Zk.push(kk[jk])
        }));
        return Zk
      }
      drawCodewords(kk) {
        if (kk.length !== Math.floor(uk(this.version) / 8)) throw new RangeError("Invalid argument");
        let mk = 0;
        for (let Gk = this.size - 1; Gk >= 1; Gk -= 2) {
          6 === Gk && (Gk = 5);
          for (let Qk = 0; Qk < this.size; Qk++)
            for (let hk = 0; hk < 2; hk++) {
              const ck = Gk - hk,
                xk = 0 === (Gk + 1 & 2) ? this.size - 1 - Qk : Qk;
              !this.types[xk][ck] && mk < 8 * kk.length && (this.modules[xk][ck] = gk(kk[mk >>> 3], 7 - (7 & mk)), mk++)
            }
        }
      }
      applyMask(kk) {
        if (kk < 0 || kk > 7) throw new RangeError("Mask value out of range");
        for (let mk = 0; mk < this.size; mk++)
          for (let Gk = 0; Gk < this.size; Gk++) {
            let Qk;
            switch (kk) {
              case 0:
                Qk = (Gk + mk) % 2 === 0;
                break;
              case 1:
                Qk = mk % 2 === 0;
                break;
              case 2:
                Qk = Gk % 3 === 0;
                break;
              case 3:
                Qk = (Gk + mk) % 3 === 0;
                break;
              case 4:
                Qk = (Math.floor(Gk / 3) + Math.floor(mk / 2)) % 2 === 0;
                break;
              case 5:
                Qk = Gk * mk % 2 + Gk * mk % 3 === 0;
                break;
              case 6:
                Qk = (Gk * mk % 2 + Gk * mk % 3) % 2 === 0;
                break;
              case 7:
                Qk = ((Gk + mk) % 2 + Gk * mk % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[mk][Gk] && Qk && (this.modules[mk][Gk] = !this.modules[mk][Gk])
          }
      }
      getPenaltyScore() {
        let kk = 0;
        for (let Qk = 0; Qk < this.size; Qk++) {
          let mk = !1,
            Gk = 0;
          const hk = [0, 0, 0, 0, 0, 0, 0];
          for (let ck = 0; ck < this.size; ck++) this.modules[Qk][ck] === mk ? (Gk++, 5 === Gk ? kk += 3 : Gk > 5 && kk++) : (this.finderPenaltyAddHistory(Gk, hk), mk || (kk += 40 * this.finderPenaltyCountPatterns(hk)), mk = this.modules[Qk][ck], Gk = 1);
          kk += 40 * this.finderPenaltyTerminateAndCount(mk, Gk, hk)
        }
        for (let Qk = 0; Qk < this.size; Qk++) {
          let mk = !1,
            Gk = 0;
          const hk = [0, 0, 0, 0, 0, 0, 0];
          for (let ck = 0; ck < this.size; ck++) this.modules[ck][Qk] === mk ? (Gk++, 5 === Gk ? kk += 3 : Gk > 5 && kk++) : (this.finderPenaltyAddHistory(Gk, hk), mk || (kk += 40 * this.finderPenaltyCountPatterns(hk)), mk = this.modules[ck][Qk], Gk = 1);
          kk += 40 * this.finderPenaltyTerminateAndCount(mk, Gk, hk)
        }
        for (let Qk = 0; Qk < this.size - 1; Qk++)
          for (let mk = 0; mk < this.size - 1; mk++) {
            const Gk = this.modules[Qk][mk];
            Gk === this.modules[Qk][mk + 1] && Gk === this.modules[Qk + 1][mk] && Gk === this.modules[Qk + 1][mk + 1] && (kk += 3)
          }
        let mk = 0;
        for (const Qk of this.modules) mk = Qk.reduce(((kk, mk) => kk + (mk ? 1 : 0)), mk);
        const Gk = this.size * this.size;
        return kk += 10 * (Math.ceil(Math.abs(20 * mk - 10 * Gk) / Gk) - 1), kk
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const kk = Math.floor(this.version / 7) + 2,
            mk = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * kk - 2)),
            Gk = [6];
          for (let Qk = this.size - 7; Gk.length < kk; Qk -= mk) Gk.splice(1, 0, Qk);
          return Gk
        }
      }
      finderPenaltyCountPatterns(kk) {
        const mk = kk[1],
          Gk = mk > 0 && kk[2] === mk && kk[3] === 3 * mk && kk[4] === mk && kk[5] === mk;
        return (Gk && kk[0] >= 4 * mk && kk[6] >= mk ? 1 : 0) + (Gk && kk[6] >= 4 * mk && kk[0] >= mk ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(kk, mk, Gk) {
        return kk && (this.finderPenaltyAddHistory(mk, Gk), mk = 0), mk += this.size, this.finderPenaltyAddHistory(mk, Gk), this.finderPenaltyCountPatterns(Gk)
      }
      finderPenaltyAddHistory(kk, mk) {
        0 === mk[0] && (kk += this.size), mk.pop(), mk.unshift(kk)
      }
    }

    function Uk(kk, mk, Gk) {
      if (mk < 0 || mk > 31 || kk >>> mk !== 0) throw new RangeError("Value out of range");
      for (let Qk = mk - 1; Qk >= 0; Qk--) Gk.push(kk >>> Qk & 1)
    }

    function gk(kk, mk) {
      return 0 !== (kk >>> mk & 1)
    }
    class lk {
      constructor(kk, mk, Gk) {
        if (this.mode = kk, this.numChars = mk, this.bitData = Gk, mk < 0) throw new RangeError("Invalid argument");
        this.bitData = Gk.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const pk = [1, 10, 12, 14],
      qk = [2, 9, 11, 13],
      Ck = [4, 8, 16, 16];

    function Rk(kk, mk) {
      return kk[Math.floor((mk + 7) / 17) + 1]
    }

    function Pk(kk) {
      const mk = [];
      for (const Gk of kk) Uk(Gk, 8, mk);
      return new lk(Ck, kk.length, mk)
    }

    function Lk(kk) {
      if (!Ik(kk)) throw new RangeError("String contains non-numeric characters");
      const mk = [];
      for (let Gk = 0; Gk < kk.length;) {
        const Qk = Math.min(kk.length - Gk, 3);
        Uk(Number.parseInt(kk.substring(Gk, Gk + Qk), 10), 3 * Qk + 1, mk), Gk += Qk
      }
      return new lk(pk, kk.length, mk)
    }

    function ik(kk) {
      if (!Tk(kk)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const mk = [];
      let Gk;
      for (Gk = 0; Gk + 2 <= kk.length; Gk += 2) {
        let Qk = 45 * Zk.indexOf(kk.charAt(Gk));
        Qk += Zk.indexOf(kk.charAt(Gk + 1)), Uk(Qk, 11, mk)
      }
      return Gk < kk.length && Uk(Zk.indexOf(kk.charAt(Gk)), 6, mk), new lk(qk, kk.length, mk)
    }

    function Ik(kk) {
      return Jk.test(kk)
    }

    function Tk(kk) {
      return dk.test(kk)
    }

    function vk(kk, mk) {
      let Gk = 0;
      for (const Qk of kk) {
        const kk = Rk(Qk.mode, mk);
        if (Qk.numChars >= 1 << kk) return Number.POSITIVE_INFINITY;
        Gk += 4 + kk + Qk.bitData.length
      }
      return Gk
    }

    function Sk(kk) {
      kk = encodeURI(kk);
      const mk = [];
      for (let Gk = 0; Gk < kk.length; Gk++) "%" !== kk.charAt(Gk) ? mk.push(kk.charCodeAt(Gk)) : (mk.push(Number.parseInt(kk.substring(Gk + 1, Gk + 3), 16)), Gk += 2);
      return mk
    }

    function uk(kk) {
      if (kk < jk || kk > Mk) throw new RangeError("Version number out of range");
      let mk = (16 * kk + 128) * kk + 64;
      if (kk >= 2) {
        const Gk = Math.floor(kk / 7) + 2;
        mk -= (25 * Gk - 10) * Gk - 55, kk >= 7 && (mk -= 36)
      }
      return mk
    }

    function Dk(kk, mk) {
      return Math.floor(uk(kk) / 8) - nk[mk[0]][kk] * ek[mk[0]][kk]
    }

    function ak(kk, mk) {
      const Gk = mk.map((kk => 0));
      for (const Qk of kk) {
        const kk = Qk ^ Gk.shift();
        Gk.push(0), mk.forEach(((mk, Qk) => Gk[Qk] ^= wk(mk, kk)))
      }
      return Gk
    }

    function wk(kk, mk) {
      if (kk >>> 8 !== 0 || mk >>> 8 !== 0) throw new RangeError("Byte out of range");
      let Gk = 0;
      for (let Qk = 7; Qk >= 0; Qk--) Gk = Gk << 1 ^ 285 * (Gk >>> 7), Gk ^= (mk >>> Qk & 1) * kk;
      return Gk
    }

    function Ek(kk, mk) {
      const {
        ecc: Gk = "L",
        boostEcc: Jk = !1,
        minVersion: dk = 1,
        maxVersion: Zk = 40,
        maskPattern: nk = -1,
        border: ek = 1
      } = mk || {}, gk = "string" === typeof kk ? "" === (lk = kk) ? [] : Ik(lk) ? [Lk(lk)] : Tk(lk) ? [ik(lk)] : [Pk(Sk(lk))] : Array.isArray(kk) ? [Pk(kk)] : void 0;
      var lk;
      if (!gk) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof kk);
      const pk = function(kk, mk) {
          let Gk, Qk, Hk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Jk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            dk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Zk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(jk <= Hk && Hk <= Jk && Jk <= Mk) || dk < -1 || dk > 7) throw new RangeError("Invalid value");
          for (Gk = Hk;; Gk++) {
            const hk = 8 * Dk(Gk, mk),
              ck = vk(kk, Gk);
            if (ck <= hk) {
              Qk = ck;
              break
            }
            if (Gk >= Jk) throw new RangeError("Data too long")
          }
          for (const jk of [hk, ck, xk]) Zk && Qk <= 8 * Dk(Gk, jk) && (mk = jk);
          const nk = [];
          for (const hk of kk) {
            Uk(hk.mode[0], 4, nk), Uk(hk.numChars, Rk(hk.mode, Gk), nk);
            for (const kk of hk.getData()) nk.push(kk)
          }
          const ek = 8 * Dk(Gk, mk);
          Uk(0, Math.min(4, ek - nk.length), nk), Uk(0, (8 - nk.length % 8) % 8, nk);
          for (let hk = 236; nk.length < ek; hk ^= 253) Uk(hk, 8, nk);
          const gk = Array.from({
            length: Math.ceil(nk.length / 8)
          }, (() => 0));
          return nk.forEach(((kk, mk) => gk[mk >>> 3] |= kk << 7 - (7 & mk))), new Xk(Gk, mk, gk, dk)
        }(gk, Hk[Gk], dk, Zk, nk, Jk),
        qk = function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!mk) return kk;
          const {
            size: Gk
          } = kk, hk = Gk + 2 * mk;
          kk.size = hk, kk.data.forEach((kk => {
            for (let Gk = 0; Gk < mk; Gk++) kk.unshift(!1), kk.push(!1)
          }));
          for (let Qk = 0; Qk < mk; Qk++) kk.data.unshift(Array.from({
            length: hk
          }, (kk => !1))), kk.data.push(Array.from({
            length: hk
          }, (kk => !1)));
          const ck = Qk.Border;
          kk.types.forEach((kk => {
            for (let Gk = 0; Gk < mk; Gk++) kk.unshift(ck), kk.push(ck)
          }));
          for (let Qk = 0; Qk < mk; Qk++) kk.types.unshift(Array.from({
            length: hk
          }, (kk => ck))), kk.types.push(Array.from({
            length: hk
          }, (kk => ck)));
          return kk
        }({
          version: pk.version,
          maskPattern: pk.mask,
          size: pk.size,
          data: pk.modules,
          types: pk.types
        }, ek);
      return mk?.invert && (qk.data = qk.data.map((kk => kk.map((kk => !kk))))), mk?.onEncoded?.(qk), qk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);