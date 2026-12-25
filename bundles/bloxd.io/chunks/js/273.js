export const id = 273;
export const ids = [272, 273];
export const modules = {
  39236: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt
    });
    var kt = Bt(5585),
      St = Bt(1452),
      Nt = Bt(5620),
      gt = Bt(1902),
      Lt = Bt(1338);

    function Yt(tt) {
      let {
        text: rt,
        shareLabel: Bt
      } = tt;
      const {
        t: Yt
      } = (0, St.B)(), [Dt, dt] = (0, Nt.l)(), xt = void 0 !== Bt && (0, Nt.f)();
      return (0, Lt.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Lt.jsx)("div", {
          className: "CopyTextRowText",
          children: rt
        }), (0, Lt.jsx)(gt.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            xt ? (0, Nt.h)(rt, {
              useShareSheet: !0,
              onOutcome: tt => {
                "copied" === tt && dt()
              }
            }) : ((0, kt.l)(rt).catch((tt => {
              console.error("Failed to copy text:", tt)
            })), dt())
          },
          disabled: Dt,
          children: Dt ? Yt("general:copied") : xt ? Bt : Yt("general:copy")
        })]
      })
    }
  },
  39577: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      DevPhoneTestOverlay: () => Wt
    });
    var kt = Bt(69),
      St = Bt(39008),
      Nt = Bt(899),
      gt = Bt(758),
      Lt = Bt(39236),
      Yt = Bt(6239),
      Dt = Bt(1582),
      dt = Bt(6282),
      xt = Bt(6287),
      nt = Bt(1338);
    const Ut = "DevPhoneTest";

    function Mt() {
      const [tt, rt] = (0, kt.useState)((() => {
        if ((0, xt.h)(window.location.hostname, (0, dt.k)())) return window.location.href;
        const tt = (0, dt.r)();
        return null !== tt ? (0, xt.s)(window.location.href, tt) : void 0
      }));
      return (0, kt.useEffect)((() => {
        if (void 0 !== tt) return;
        let Bt = !0;
        return async function() {
          if ((0, Nt.p)(gt.c.localDomain)) return gt.c.localDomain;
          try {
            const tt = await fetch(Nt.e, {
                cache: "no-store"
              }),
              {
                addresses: rt
              } = await tt.json();
            return Array.isArray(rt) && "string" === typeof rt[0] ? rt[0] : null
          } catch (tt) {
            return console.warn("The dev server gave no LAN address for the phone link", tt), null
          }
        }().then((tt => {
          Bt && rt((0, xt.l)(window.location.href, tt, (0, dt.k)()))
        })), () => {
          Bt = !1
        }
      }), [tt]), tt
    }

    function it(tt) {
      let {
        text: rt
      } = tt;
      const {
        data: Bt,
        size: Nt
      } = (0, kt.useMemo)((() => (0, St.encode)(rt, {
        ecc: "M",
        border: 4
      })), [rt]), gt = Bt.flatMap(((tt, rt) => tt.map(((tt, Bt) => tt ? `M${Bt} ${rt}h1v1h-1z` : "")))).join("");
      return (0, nt.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${Nt} ${Nt}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": rt,
        children: [(0, nt.jsx)("rect", {
          width: Nt,
          height: Nt,
          fill: "white"
        }), (0, nt.jsx)("path", {
          d: gt,
          fill: "black"
        })]
      })
    }

    function Wt(tt) {
      let {
        onDismiss: rt
      } = tt;
      const Bt = Mt(),
        St = (0, kt.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, Yt.e)("skipped"), (0, kt.useEffect)((() => ((0, Dt.A)(Ut, {
        overridesPause: !0
      }), () => {
        (0, Dt.z)(Ut)
      })), []);
      return (0, nt.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, nt.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, nt.jsx)("span", {
            onClick: () => {
              const tt = performance.now();
              St.current = {
                run: (0, xt.g)(St.current.run, St.current.at, tt),
                at: tt
              }, St.current.run >= xt.b && ((0, dt.c)(), rt())
            },
            children: "p"
          }), "hone"]
        }), null === Bt && (0, nt.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== Bt && void 0 !== Bt && (0, nt.jsxs)(nt.Fragment, {
          children: [(0, nt.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, nt.jsx)(it, {
            text: Bt
          }), (0, nt.jsx)(Lt.c, {
            text: Bt,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  39008: (tt, rt, Bt) => {
    Bt.d(rt, {
      encode: () => Ct
    });
    var kt = (tt => (tt[tt.Border = -1] = "Border", tt[tt.Data = 0] = "Data", tt[tt.Function = 1] = "Function", tt[tt.Position = 2] = "Position", tt[tt.Timing = 3] = "Timing", tt[tt.Alignment = 4] = "Alignment", tt))(kt || {});
    const St = [1, 0],
      Nt = [2, 3],
      gt = [3, 2],
      Lt = {
        L: [0, 1],
        M: St,
        Q: Nt,
        H: gt
      },
      Yt = /^\d*$/,
      Dt = /^[A-Z0-9 $%*+./:-]*$/,
      dt = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      xt = 1,
      nt = 40,
      Ut = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      Mt = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class it {
      constructor(tt, rt, Bt, kt) {
        if (this.version = tt, this.ecc = rt, tt < xt || tt > nt) throw new RangeError("Version value out of range");
        if (kt < -1 || kt > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * tt + 17;
        const St = Array.from({
          length: this.size
        }).fill(!1);
        for (let gt = 0; gt < this.size; gt++) this.modules.push(St.slice()), this.types.push(St.map((() => 0)));
        this.drawFunctionPatterns();
        const Nt = this.addEccAndInterleave(Bt);
        if (this.drawCodewords(Nt), -1 === kt) {
          let tt = 1e9;
          for (let rt = 0; rt < 8; rt++) {
            this.applyMask(rt), this.drawFormatBits(rt);
            const Bt = this.getPenaltyScore();
            Bt < tt && (kt = rt, tt = Bt), this.applyMask(rt)
          }
        }
        this.mask = kt, this.applyMask(kt), this.drawFormatBits(kt)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(tt, rt) {
        return tt >= 0 && tt < this.size && rt >= 0 && rt < this.size && this.modules[rt][tt]
      }
      drawFunctionPatterns() {
        for (let Bt = 0; Bt < this.size; Bt++) this.setFunctionModule(6, Bt, Bt % 2 === 0, kt.Timing), this.setFunctionModule(Bt, 6, Bt % 2 === 0, kt.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const tt = this.getAlignmentPatternPositions(),
          rt = tt.length;
        for (let Bt = 0; Bt < rt; Bt++)
          for (let kt = 0; kt < rt; kt++) 0 === Bt && 0 === kt || 0 === Bt && kt === rt - 1 || Bt === rt - 1 && 0 === kt || this.drawAlignmentPattern(tt[Bt], tt[kt]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(tt) {
        const rt = this.ecc[1] << 3 | tt;
        let Bt = rt;
        for (let St = 0; St < 10; St++) Bt = Bt << 1 ^ 1335 * (Bt >>> 9);
        const kt = 21522 ^ (rt << 10 | Bt);
        for (let St = 0; St <= 5; St++) this.setFunctionModule(8, St, ft(kt, St));
        this.setFunctionModule(8, 7, ft(kt, 6)), this.setFunctionModule(8, 8, ft(kt, 7)), this.setFunctionModule(7, 8, ft(kt, 8));
        for (let St = 9; St < 15; St++) this.setFunctionModule(14 - St, 8, ft(kt, St));
        for (let St = 0; St < 8; St++) this.setFunctionModule(this.size - 1 - St, 8, ft(kt, St));
        for (let St = 8; St < 15; St++) this.setFunctionModule(8, this.size - 15 + St, ft(kt, St));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let tt = this.version;
        for (let Bt = 0; Bt < 12; Bt++) tt = tt << 1 ^ 7973 * (tt >>> 11);
        const rt = this.version << 12 | tt;
        for (let Bt = 0; Bt < 18; Bt++) {
          const tt = ft(rt, Bt),
            kt = this.size - 11 + Bt % 3,
            St = Math.floor(Bt / 3);
          this.setFunctionModule(kt, St, tt), this.setFunctionModule(St, kt, tt)
        }
      }
      drawFinderPattern(tt, rt) {
        for (let Bt = -4; Bt <= 4; Bt++)
          for (let St = -4; St <= 4; St++) {
            const Nt = Math.max(Math.abs(St), Math.abs(Bt)),
              gt = tt + St,
              Lt = rt + Bt;
            gt >= 0 && gt < this.size && Lt >= 0 && Lt < this.size && this.setFunctionModule(gt, Lt, 2 !== Nt && 4 !== Nt, kt.Position)
          }
      }
      drawAlignmentPattern(tt, rt) {
        for (let Bt = -2; Bt <= 2; Bt++)
          for (let St = -2; St <= 2; St++) this.setFunctionModule(tt + St, rt + Bt, 1 !== Math.max(Math.abs(St), Math.abs(Bt)), kt.Alignment)
      }
      setFunctionModule(tt, rt, Bt) {
        let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kt.Function;
        this.modules[rt][tt] = Bt, this.types[rt][tt] = St
      }
      addEccAndInterleave(tt) {
        const rt = this.version,
          Bt = this.ecc;
        if (tt.length !== Ft(rt, Bt)) throw new RangeError("Invalid argument");
        const kt = Mt[Bt[0]][rt],
          St = Ut[Bt[0]][rt],
          Nt = Math.floor(yt(rt) / 8),
          gt = kt - Nt % kt,
          Lt = Math.floor(Nt / kt),
          Yt = [],
          Dt = function(tt) {
            if (tt < 1 || tt > 255) throw new RangeError("Degree out of range");
            const rt = [];
            for (let kt = 0; kt < tt - 1; kt++) rt.push(0);
            rt.push(1);
            let Bt = 1;
            for (let kt = 0; kt < tt; kt++) {
              for (let tt = 0; tt < rt.length; tt++) rt[tt] = st(rt[tt], Bt), tt + 1 < rt.length && (rt[tt] ^= rt[tt + 1]);
              Bt = st(Bt, 2)
            }
            return rt
          }(St);
        for (let xt = 0, nt = 0; xt < kt; xt++) {
          const rt = tt.slice(nt, nt + Lt - St + (xt < gt ? 0 : 1));
          nt += rt.length;
          const Bt = pt(rt, Dt);
          xt < gt && rt.push(0), Yt.push(rt.concat(Bt))
        }
        const dt = [];
        for (let xt = 0; xt < Yt[0].length; xt++) Yt.forEach(((tt, rt) => {
          (xt !== Lt - St || rt >= gt) && dt.push(tt[xt])
        }));
        return dt
      }
      drawCodewords(tt) {
        if (tt.length !== Math.floor(yt(this.version) / 8)) throw new RangeError("Invalid argument");
        let rt = 0;
        for (let Bt = this.size - 1; Bt >= 1; Bt -= 2) {
          6 === Bt && (Bt = 5);
          for (let kt = 0; kt < this.size; kt++)
            for (let St = 0; St < 2; St++) {
              const Nt = Bt - St,
                gt = 0 === (Bt + 1 & 2) ? this.size - 1 - kt : kt;
              !this.types[gt][Nt] && rt < 8 * tt.length && (this.modules[gt][Nt] = ft(tt[rt >>> 3], 7 - (7 & rt)), rt++)
            }
        }
      }
      applyMask(tt) {
        if (tt < 0 || tt > 7) throw new RangeError("Mask value out of range");
        for (let rt = 0; rt < this.size; rt++)
          for (let Bt = 0; Bt < this.size; Bt++) {
            let kt;
            switch (tt) {
              case 0:
                kt = (Bt + rt) % 2 === 0;
                break;
              case 1:
                kt = rt % 2 === 0;
                break;
              case 2:
                kt = Bt % 3 === 0;
                break;
              case 3:
                kt = (Bt + rt) % 3 === 0;
                break;
              case 4:
                kt = (Math.floor(Bt / 3) + Math.floor(rt / 2)) % 2 === 0;
                break;
              case 5:
                kt = Bt * rt % 2 + Bt * rt % 3 === 0;
                break;
              case 6:
                kt = (Bt * rt % 2 + Bt * rt % 3) % 2 === 0;
                break;
              case 7:
                kt = ((Bt + rt) % 2 + Bt * rt % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[rt][Bt] && kt && (this.modules[rt][Bt] = !this.modules[rt][Bt])
          }
      }
      getPenaltyScore() {
        let tt = 0;
        for (let kt = 0; kt < this.size; kt++) {
          let rt = !1,
            Bt = 0;
          const St = [0, 0, 0, 0, 0, 0, 0];
          for (let Nt = 0; Nt < this.size; Nt++) this.modules[kt][Nt] === rt ? (Bt++, 5 === Bt ? tt += 3 : Bt > 5 && tt++) : (this.finderPenaltyAddHistory(Bt, St), rt || (tt += 40 * this.finderPenaltyCountPatterns(St)), rt = this.modules[kt][Nt], Bt = 1);
          tt += 40 * this.finderPenaltyTerminateAndCount(rt, Bt, St)
        }
        for (let kt = 0; kt < this.size; kt++) {
          let rt = !1,
            Bt = 0;
          const St = [0, 0, 0, 0, 0, 0, 0];
          for (let Nt = 0; Nt < this.size; Nt++) this.modules[Nt][kt] === rt ? (Bt++, 5 === Bt ? tt += 3 : Bt > 5 && tt++) : (this.finderPenaltyAddHistory(Bt, St), rt || (tt += 40 * this.finderPenaltyCountPatterns(St)), rt = this.modules[Nt][kt], Bt = 1);
          tt += 40 * this.finderPenaltyTerminateAndCount(rt, Bt, St)
        }
        for (let kt = 0; kt < this.size - 1; kt++)
          for (let rt = 0; rt < this.size - 1; rt++) {
            const Bt = this.modules[kt][rt];
            Bt === this.modules[kt][rt + 1] && Bt === this.modules[kt + 1][rt] && Bt === this.modules[kt + 1][rt + 1] && (tt += 3)
          }
        let rt = 0;
        for (const kt of this.modules) rt = kt.reduce(((tt, rt) => tt + (rt ? 1 : 0)), rt);
        const Bt = this.size * this.size;
        return tt += 10 * (Math.ceil(Math.abs(20 * rt - 10 * Bt) / Bt) - 1), tt
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const tt = Math.floor(this.version / 7) + 2,
            rt = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * tt - 2)),
            Bt = [6];
          for (let kt = this.size - 7; Bt.length < tt; kt -= rt) Bt.splice(1, 0, kt);
          return Bt
        }
      }
      finderPenaltyCountPatterns(tt) {
        const rt = tt[1],
          Bt = rt > 0 && tt[2] === rt && tt[3] === 3 * rt && tt[4] === rt && tt[5] === rt;
        return (Bt && tt[0] >= 4 * rt && tt[6] >= rt ? 1 : 0) + (Bt && tt[6] >= 4 * rt && tt[0] >= rt ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(tt, rt, Bt) {
        return tt && (this.finderPenaltyAddHistory(rt, Bt), rt = 0), rt += this.size, this.finderPenaltyAddHistory(rt, Bt), this.finderPenaltyCountPatterns(Bt)
      }
      finderPenaltyAddHistory(tt, rt) {
        0 === rt[0] && (tt += this.size), rt.pop(), rt.unshift(tt)
      }
    }

    function Wt(tt, rt, Bt) {
      if (rt < 0 || rt > 31 || tt >>> rt !== 0) throw new RangeError("Value out of range");
      for (let kt = rt - 1; kt >= 0; kt--) Bt.push(tt >>> kt & 1)
    }

    function ft(tt, rt) {
      return 0 !== (tt >>> rt & 1)
    }
    class Kt {
      constructor(tt, rt, Bt) {
        if (this.mode = tt, this.numChars = rt, this.bitData = Bt, rt < 0) throw new RangeError("Invalid argument");
        this.bitData = Bt.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const Zt = [1, 10, 12, 14],
      Xt = [2, 9, 11, 13],
      Qt = [4, 8, 16, 16];

    function wt(tt, rt) {
      return tt[Math.floor((rt + 7) / 17) + 1]
    }

    function ht(tt) {
      const rt = [];
      for (const Bt of tt) Wt(Bt, 8, rt);
      return new Kt(Qt, tt.length, rt)
    }

    function Ot(tt) {
      if (!Pt(tt)) throw new RangeError("String contains non-numeric characters");
      const rt = [];
      for (let Bt = 0; Bt < tt.length;) {
        const kt = Math.min(tt.length - Bt, 3);
        Wt(Number.parseInt(tt.substring(Bt, Bt + kt), 10), 3 * kt + 1, rt), Bt += kt
      }
      return new Kt(Zt, tt.length, rt)
    }

    function jt(tt) {
      if (!ct(tt)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const rt = [];
      let Bt;
      for (Bt = 0; Bt + 2 <= tt.length; Bt += 2) {
        let kt = 45 * dt.indexOf(tt.charAt(Bt));
        kt += dt.indexOf(tt.charAt(Bt + 1)), Wt(kt, 11, rt)
      }
      return Bt < tt.length && Wt(dt.indexOf(tt.charAt(Bt)), 6, rt), new Kt(Xt, tt.length, rt)
    }

    function Pt(tt) {
      return Yt.test(tt)
    }

    function ct(tt) {
      return Dt.test(tt)
    }

    function bt(tt, rt) {
      let Bt = 0;
      for (const kt of tt) {
        const tt = wt(kt.mode, rt);
        if (kt.numChars >= 1 << tt) return Number.POSITIVE_INFINITY;
        Bt += 4 + tt + kt.bitData.length
      }
      return Bt
    }

    function mt(tt) {
      tt = encodeURI(tt);
      const rt = [];
      for (let Bt = 0; Bt < tt.length; Bt++) "%" !== tt.charAt(Bt) ? rt.push(tt.charCodeAt(Bt)) : (rt.push(Number.parseInt(tt.substring(Bt + 1, Bt + 3), 16)), Bt += 2);
      return rt
    }

    function yt(tt) {
      if (tt < xt || tt > nt) throw new RangeError("Version number out of range");
      let rt = (16 * tt + 128) * tt + 64;
      if (tt >= 2) {
        const Bt = Math.floor(tt / 7) + 2;
        rt -= (25 * Bt - 10) * Bt - 55, tt >= 7 && (rt -= 36)
      }
      return rt
    }

    function Ft(tt, rt) {
      return Math.floor(yt(tt) / 8) - Ut[rt[0]][tt] * Mt[rt[0]][tt]
    }

    function pt(tt, rt) {
      const Bt = rt.map((tt => 0));
      for (const kt of tt) {
        const tt = kt ^ Bt.shift();
        Bt.push(0), rt.forEach(((rt, kt) => Bt[kt] ^= st(rt, tt)))
      }
      return Bt
    }

    function st(tt, rt) {
      if (tt >>> 8 !== 0 || rt >>> 8 !== 0) throw new RangeError("Byte out of range");
      let Bt = 0;
      for (let kt = 7; kt >= 0; kt--) Bt = Bt << 1 ^ 285 * (Bt >>> 7), Bt ^= (rt >>> kt & 1) * tt;
      return Bt
    }

    function Ct(tt, rt) {
      const {
        ecc: Bt = "L",
        boostEcc: Yt = !1,
        minVersion: Dt = 1,
        maxVersion: dt = 40,
        maskPattern: Ut = -1,
        border: Mt = 1
      } = rt || {}, ft = "string" === typeof tt ? "" === (Kt = tt) ? [] : Pt(Kt) ? [Ot(Kt)] : ct(Kt) ? [jt(Kt)] : [ht(mt(Kt))] : Array.isArray(tt) ? [ht(tt)] : void 0;
      var Kt;
      if (!ft) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof tt);
      const Zt = function(tt, rt) {
          let Bt, kt, Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Yt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            Dt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            dt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(xt <= Lt && Lt <= Yt && Yt <= nt) || Dt < -1 || Dt > 7) throw new RangeError("Invalid value");
          for (Bt = Lt;; Bt++) {
            const St = 8 * Ft(Bt, rt),
              Nt = bt(tt, Bt);
            if (Nt <= St) {
              kt = Nt;
              break
            }
            if (Bt >= Yt) throw new RangeError("Data too long")
          }
          for (const xt of [St, Nt, gt]) dt && kt <= 8 * Ft(Bt, xt) && (rt = xt);
          const Ut = [];
          for (const St of tt) {
            Wt(St.mode[0], 4, Ut), Wt(St.numChars, wt(St.mode, Bt), Ut);
            for (const tt of St.getData()) Ut.push(tt)
          }
          const Mt = 8 * Ft(Bt, rt);
          Wt(0, Math.min(4, Mt - Ut.length), Ut), Wt(0, (8 - Ut.length % 8) % 8, Ut);
          for (let St = 236; Ut.length < Mt; St ^= 253) Wt(St, 8, Ut);
          const ft = Array.from({
            length: Math.ceil(Ut.length / 8)
          }, (() => 0));
          return Ut.forEach(((tt, rt) => ft[rt >>> 3] |= tt << 7 - (7 & rt))), new it(Bt, rt, ft, Dt)
        }(ft, Lt[Bt], Dt, dt, Ut, Yt),
        Xt = function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!rt) return tt;
          const {
            size: Bt
          } = tt, St = Bt + 2 * rt;
          tt.size = St, tt.data.forEach((tt => {
            for (let Bt = 0; Bt < rt; Bt++) tt.unshift(!1), tt.push(!1)
          }));
          for (let kt = 0; kt < rt; kt++) tt.data.unshift(Array.from({
            length: St
          }, (tt => !1))), tt.data.push(Array.from({
            length: St
          }, (tt => !1)));
          const Nt = kt.Border;
          tt.types.forEach((tt => {
            for (let Bt = 0; Bt < rt; Bt++) tt.unshift(Nt), tt.push(Nt)
          }));
          for (let kt = 0; kt < rt; kt++) tt.types.unshift(Array.from({
            length: St
          }, (tt => Nt))), tt.types.push(Array.from({
            length: St
          }, (tt => Nt)));
          return tt
        }({
          version: Zt.version,
          maskPattern: Zt.mask,
          size: Zt.size,
          data: Zt.modules,
          types: Zt.types
        }, Mt);
      return rt?.invert && (Xt.data = Xt.data.map((tt => tt.map((tt => !tt))))), rt?.onEncoded?.(Xt), Xt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);