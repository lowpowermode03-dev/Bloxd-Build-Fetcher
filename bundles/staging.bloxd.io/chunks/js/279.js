export const id = 279;
export const ids = [278, 279];
export const modules = {
  39160: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF
    });
    var EF = yF(5405),
      VF = yF(1469),
      UF = yF(5446),
      ZF = yF(1936),
      pF = yF(1343);

    function uF(FF) {
      let {
        text: LF,
        shareLabel: yF
      } = FF;
      const {
        t: uF
      } = (0, VF.H)(), [HF, NF] = (0, UF.n)(), rF = void 0 !== yF && (0, UF.f)();
      return (0, pF.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, pF.jsx)("div", {
          className: "CopyTextRowText",
          children: LF
        }), (0, pF.jsx)(ZF.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            rF ? (0, UF.j)(LF, {
              useShareSheet: !0,
              onOutcome: FF => {
                "copied" === FF && NF()
              }
            }) : ((0, EF.f)(LF).catch((FF => {
              console.error("Failed to copy text:", FF)
            })), NF())
          },
          disabled: HF,
          children: HF ? uF("general:copied") : rF ? yF : uF("general:copy")
        })]
      })
    }
  },
  39531: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      DevPhoneTestOverlay: () => eF
    });
    var EF = yF(70),
      VF = yF(39025),
      UF = yF(828),
      ZF = yF(406),
      pF = yF(39160),
      uF = yF(6086),
      HF = yF(1591),
      NF = yF(6126),
      rF = yF(6133),
      AF = yF(1343);
    const CF = "DevPhoneTest";

    function JF() {
      const [FF, LF] = (0, EF.useState)((() => {
        if ((0, rF.o)(window.location.hostname, (0, NF.l)())) return window.location.href;
        const FF = (0, NF.q)();
        return null !== FF ? (0, rF.u)(window.location.href, FF) : void 0
      }));
      return (0, EF.useEffect)((() => {
        if (void 0 !== FF) return;
        let yF = !0;
        return async function() {
          if ((0, UF.n)(ZF.e.localDomain)) return ZF.e.localDomain;
          try {
            const FF = await fetch(UF.b, {
                cache: "no-store"
              }),
              {
                addresses: LF
              } = await FF.json();
            return Array.isArray(LF) && "string" === typeof LF[0] ? LF[0] : null
          } catch (FF) {
            return console.warn("The dev server gave no LAN address for the phone link", FF), null
          }
        }().then((FF => {
          yF && LF((0, rF.q)(window.location.href, FF, (0, NF.l)()))
        })), () => {
          yF = !1
        }
      }), [FF]), FF
    }

    function GF(FF) {
      let {
        text: LF
      } = FF;
      const {
        data: yF,
        size: UF
      } = (0, EF.useMemo)((() => (0, VF.encode)(LF, {
        ecc: "M",
        border: 4
      })), [LF]), ZF = yF.flatMap(((FF, LF) => FF.map(((FF, yF) => FF ? `M${yF} ${LF}h1v1h-1z` : "")))).join("");
      return (0, AF.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${UF} ${UF}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": LF,
        children: [(0, AF.jsx)("rect", {
          width: UF,
          height: UF,
          fill: "white"
        }), (0, AF.jsx)("path", {
          d: ZF,
          fill: "black"
        })]
      })
    }

    function eF(FF) {
      let {
        onDismiss: LF
      } = FF;
      const yF = JF(),
        VF = (0, EF.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, uF.d)("skipped"), (0, EF.useEffect)((() => ((0, HF.x)(CF, {
        overridesPause: !0
      }), () => {
        (0, HF.v)(CF)
      })), []);
      return (0, AF.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, AF.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, AF.jsx)("span", {
            onClick: () => {
              const FF = performance.now();
              VF.current = {
                run: (0, rF.k)(VF.current.run, VF.current.at, FF),
                at: FF
              }, VF.current.run >= rF.e && ((0, NF.b)(), LF())
            },
            children: "p"
          }), "hone"]
        }), null === yF && (0, AF.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== yF && void 0 !== yF && (0, AF.jsxs)(AF.Fragment, {
          children: [(0, AF.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, AF.jsx)(GF, {
            text: yF
          }), (0, AF.jsx)(pF.c, {
            text: yF,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  39025: (FF, LF, yF) => {
    yF.d(LF, {
      encode: () => WF
    });
    var EF = (FF => (FF[FF.Border = -1] = "Border", FF[FF.Data = 0] = "Data", FF[FF.Function = 1] = "Function", FF[FF.Position = 2] = "Position", FF[FF.Timing = 3] = "Timing", FF[FF.Alignment = 4] = "Alignment", FF))(EF || {});
    const VF = [1, 0],
      UF = [2, 3],
      ZF = [3, 2],
      pF = {
        L: [0, 1],
        M: VF,
        Q: UF,
        H: ZF
      },
      uF = /^\d*$/,
      HF = /^[A-Z0-9 $%*+./:-]*$/,
      NF = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      rF = 1,
      AF = 40,
      CF = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      JF = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class GF {
      constructor(FF, LF, yF, EF) {
        if (this.version = FF, this.ecc = LF, FF < rF || FF > AF) throw new RangeError("Version value out of range");
        if (EF < -1 || EF > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * FF + 17;
        const VF = Array.from({
          length: this.size
        }).fill(!1);
        for (let ZF = 0; ZF < this.size; ZF++) this.modules.push(VF.slice()), this.types.push(VF.map((() => 0)));
        this.drawFunctionPatterns();
        const UF = this.addEccAndInterleave(yF);
        if (this.drawCodewords(UF), -1 === EF) {
          let FF = 1e9;
          for (let LF = 0; LF < 8; LF++) {
            this.applyMask(LF), this.drawFormatBits(LF);
            const yF = this.getPenaltyScore();
            yF < FF && (EF = LF, FF = yF), this.applyMask(LF)
          }
        }
        this.mask = EF, this.applyMask(EF), this.drawFormatBits(EF)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(FF, LF) {
        return FF >= 0 && FF < this.size && LF >= 0 && LF < this.size && this.modules[LF][FF]
      }
      drawFunctionPatterns() {
        for (let yF = 0; yF < this.size; yF++) this.setFunctionModule(6, yF, yF % 2 === 0, EF.Timing), this.setFunctionModule(yF, 6, yF % 2 === 0, EF.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const FF = this.getAlignmentPatternPositions(),
          LF = FF.length;
        for (let yF = 0; yF < LF; yF++)
          for (let EF = 0; EF < LF; EF++) 0 === yF && 0 === EF || 0 === yF && EF === LF - 1 || yF === LF - 1 && 0 === EF || this.drawAlignmentPattern(FF[yF], FF[EF]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(FF) {
        const LF = this.ecc[1] << 3 | FF;
        let yF = LF;
        for (let VF = 0; VF < 10; VF++) yF = yF << 1 ^ 1335 * (yF >>> 9);
        const EF = 21522 ^ (LF << 10 | yF);
        for (let VF = 0; VF <= 5; VF++) this.setFunctionModule(8, VF, bF(EF, VF));
        this.setFunctionModule(8, 7, bF(EF, 6)), this.setFunctionModule(8, 8, bF(EF, 7)), this.setFunctionModule(7, 8, bF(EF, 8));
        for (let VF = 9; VF < 15; VF++) this.setFunctionModule(14 - VF, 8, bF(EF, VF));
        for (let VF = 0; VF < 8; VF++) this.setFunctionModule(this.size - 1 - VF, 8, bF(EF, VF));
        for (let VF = 8; VF < 15; VF++) this.setFunctionModule(8, this.size - 15 + VF, bF(EF, VF));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let FF = this.version;
        for (let yF = 0; yF < 12; yF++) FF = FF << 1 ^ 7973 * (FF >>> 11);
        const LF = this.version << 12 | FF;
        for (let yF = 0; yF < 18; yF++) {
          const FF = bF(LF, yF),
            EF = this.size - 11 + yF % 3,
            VF = Math.floor(yF / 3);
          this.setFunctionModule(EF, VF, FF), this.setFunctionModule(VF, EF, FF)
        }
      }
      drawFinderPattern(FF, LF) {
        for (let yF = -4; yF <= 4; yF++)
          for (let VF = -4; VF <= 4; VF++) {
            const UF = Math.max(Math.abs(VF), Math.abs(yF)),
              ZF = FF + VF,
              pF = LF + yF;
            ZF >= 0 && ZF < this.size && pF >= 0 && pF < this.size && this.setFunctionModule(ZF, pF, 2 !== UF && 4 !== UF, EF.Position)
          }
      }
      drawAlignmentPattern(FF, LF) {
        for (let yF = -2; yF <= 2; yF++)
          for (let VF = -2; VF <= 2; VF++) this.setFunctionModule(FF + VF, LF + yF, 1 !== Math.max(Math.abs(VF), Math.abs(yF)), EF.Alignment)
      }
      setFunctionModule(FF, LF, yF) {
        let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EF.Function;
        this.modules[LF][FF] = yF, this.types[LF][FF] = VF
      }
      addEccAndInterleave(FF) {
        const LF = this.version,
          yF = this.ecc;
        if (FF.length !== nF(LF, yF)) throw new RangeError("Invalid argument");
        const EF = JF[yF[0]][LF],
          VF = CF[yF[0]][LF],
          UF = Math.floor(PF(LF) / 8),
          ZF = EF - UF % EF,
          pF = Math.floor(UF / EF),
          uF = [],
          HF = function(FF) {
            if (FF < 1 || FF > 255) throw new RangeError("Degree out of range");
            const LF = [];
            for (let EF = 0; EF < FF - 1; EF++) LF.push(0);
            LF.push(1);
            let yF = 1;
            for (let EF = 0; EF < FF; EF++) {
              for (let FF = 0; FF < LF.length; FF++) LF[FF] = DF(LF[FF], yF), FF + 1 < LF.length && (LF[FF] ^= LF[FF + 1]);
              yF = DF(yF, 2)
            }
            return LF
          }(VF);
        for (let rF = 0, AF = 0; rF < EF; rF++) {
          const LF = FF.slice(AF, AF + pF - VF + (rF < ZF ? 0 : 1));
          AF += LF.length;
          const yF = IF(LF, HF);
          rF < ZF && LF.push(0), uF.push(LF.concat(yF))
        }
        const NF = [];
        for (let rF = 0; rF < uF[0].length; rF++) uF.forEach(((FF, LF) => {
          (rF !== pF - VF || LF >= ZF) && NF.push(FF[rF])
        }));
        return NF
      }
      drawCodewords(FF) {
        if (FF.length !== Math.floor(PF(this.version) / 8)) throw new RangeError("Invalid argument");
        let LF = 0;
        for (let yF = this.size - 1; yF >= 1; yF -= 2) {
          6 === yF && (yF = 5);
          for (let EF = 0; EF < this.size; EF++)
            for (let VF = 0; VF < 2; VF++) {
              const UF = yF - VF,
                ZF = 0 === (yF + 1 & 2) ? this.size - 1 - EF : EF;
              !this.types[ZF][UF] && LF < 8 * FF.length && (this.modules[ZF][UF] = bF(FF[LF >>> 3], 7 - (7 & LF)), LF++)
            }
        }
      }
      applyMask(FF) {
        if (FF < 0 || FF > 7) throw new RangeError("Mask value out of range");
        for (let LF = 0; LF < this.size; LF++)
          for (let yF = 0; yF < this.size; yF++) {
            let EF;
            switch (FF) {
              case 0:
                EF = (yF + LF) % 2 === 0;
                break;
              case 1:
                EF = LF % 2 === 0;
                break;
              case 2:
                EF = yF % 3 === 0;
                break;
              case 3:
                EF = (yF + LF) % 3 === 0;
                break;
              case 4:
                EF = (Math.floor(yF / 3) + Math.floor(LF / 2)) % 2 === 0;
                break;
              case 5:
                EF = yF * LF % 2 + yF * LF % 3 === 0;
                break;
              case 6:
                EF = (yF * LF % 2 + yF * LF % 3) % 2 === 0;
                break;
              case 7:
                EF = ((yF + LF) % 2 + yF * LF % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[LF][yF] && EF && (this.modules[LF][yF] = !this.modules[LF][yF])
          }
      }
      getPenaltyScore() {
        let FF = 0;
        for (let EF = 0; EF < this.size; EF++) {
          let LF = !1,
            yF = 0;
          const VF = [0, 0, 0, 0, 0, 0, 0];
          for (let UF = 0; UF < this.size; UF++) this.modules[EF][UF] === LF ? (yF++, 5 === yF ? FF += 3 : yF > 5 && FF++) : (this.finderPenaltyAddHistory(yF, VF), LF || (FF += 40 * this.finderPenaltyCountPatterns(VF)), LF = this.modules[EF][UF], yF = 1);
          FF += 40 * this.finderPenaltyTerminateAndCount(LF, yF, VF)
        }
        for (let EF = 0; EF < this.size; EF++) {
          let LF = !1,
            yF = 0;
          const VF = [0, 0, 0, 0, 0, 0, 0];
          for (let UF = 0; UF < this.size; UF++) this.modules[UF][EF] === LF ? (yF++, 5 === yF ? FF += 3 : yF > 5 && FF++) : (this.finderPenaltyAddHistory(yF, VF), LF || (FF += 40 * this.finderPenaltyCountPatterns(VF)), LF = this.modules[UF][EF], yF = 1);
          FF += 40 * this.finderPenaltyTerminateAndCount(LF, yF, VF)
        }
        for (let EF = 0; EF < this.size - 1; EF++)
          for (let LF = 0; LF < this.size - 1; LF++) {
            const yF = this.modules[EF][LF];
            yF === this.modules[EF][LF + 1] && yF === this.modules[EF + 1][LF] && yF === this.modules[EF + 1][LF + 1] && (FF += 3)
          }
        let LF = 0;
        for (const EF of this.modules) LF = EF.reduce(((FF, LF) => FF + (LF ? 1 : 0)), LF);
        const yF = this.size * this.size;
        return FF += 10 * (Math.ceil(Math.abs(20 * LF - 10 * yF) / yF) - 1), FF
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const FF = Math.floor(this.version / 7) + 2,
            LF = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * FF - 2)),
            yF = [6];
          for (let EF = this.size - 7; yF.length < FF; EF -= LF) yF.splice(1, 0, EF);
          return yF
        }
      }
      finderPenaltyCountPatterns(FF) {
        const LF = FF[1],
          yF = LF > 0 && FF[2] === LF && FF[3] === 3 * LF && FF[4] === LF && FF[5] === LF;
        return (yF && FF[0] >= 4 * LF && FF[6] >= LF ? 1 : 0) + (yF && FF[6] >= 4 * LF && FF[0] >= LF ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(FF, LF, yF) {
        return FF && (this.finderPenaltyAddHistory(LF, yF), LF = 0), LF += this.size, this.finderPenaltyAddHistory(LF, yF), this.finderPenaltyCountPatterns(yF)
      }
      finderPenaltyAddHistory(FF, LF) {
        0 === LF[0] && (FF += this.size), LF.pop(), LF.unshift(FF)
      }
    }

    function eF(FF, LF, yF) {
      if (LF < 0 || LF > 31 || FF >>> LF !== 0) throw new RangeError("Value out of range");
      for (let EF = LF - 1; EF >= 0; EF--) yF.push(FF >>> EF & 1)
    }

    function bF(FF, LF) {
      return 0 !== (FF >>> LF & 1)
    }
    class vF {
      constructor(FF, LF, yF) {
        if (this.mode = FF, this.numChars = LF, this.bitData = yF, LF < 0) throw new RangeError("Invalid argument");
        this.bitData = yF.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const QF = [1, 10, 12, 14],
      MF = [2, 9, 11, 13],
      wF = [4, 8, 16, 16];

    function aF(FF, LF) {
      return FF[Math.floor((LF + 7) / 17) + 1]
    }

    function RF(FF) {
      const LF = [];
      for (const yF of FF) eF(yF, 8, LF);
      return new vF(wF, FF.length, LF)
    }

    function qF(FF) {
      if (!fF(FF)) throw new RangeError("String contains non-numeric characters");
      const LF = [];
      for (let yF = 0; yF < FF.length;) {
        const EF = Math.min(FF.length - yF, 3);
        eF(Number.parseInt(FF.substring(yF, yF + EF), 10), 3 * EF + 1, LF), yF += EF
      }
      return new vF(QF, FF.length, LF)
    }

    function gF(FF) {
      if (!tF(FF)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const LF = [];
      let yF;
      for (yF = 0; yF + 2 <= FF.length; yF += 2) {
        let EF = 45 * NF.indexOf(FF.charAt(yF));
        EF += NF.indexOf(FF.charAt(yF + 1)), eF(EF, 11, LF)
      }
      return yF < FF.length && eF(NF.indexOf(FF.charAt(yF)), 6, LF), new vF(MF, FF.length, LF)
    }

    function fF(FF) {
      return uF.test(FF)
    }

    function tF(FF) {
      return HF.test(FF)
    }

    function XF(FF, LF) {
      let yF = 0;
      for (const EF of FF) {
        const FF = aF(EF.mode, LF);
        if (EF.numChars >= 1 << FF) return Number.POSITIVE_INFINITY;
        yF += 4 + FF + EF.bitData.length
      }
      return yF
    }

    function kF(FF) {
      FF = encodeURI(FF);
      const LF = [];
      for (let yF = 0; yF < FF.length; yF++) "%" !== FF.charAt(yF) ? LF.push(FF.charCodeAt(yF)) : (LF.push(Number.parseInt(FF.substring(yF + 1, yF + 3), 16)), yF += 2);
      return LF
    }

    function PF(FF) {
      if (FF < rF || FF > AF) throw new RangeError("Version number out of range");
      let LF = (16 * FF + 128) * FF + 64;
      if (FF >= 2) {
        const yF = Math.floor(FF / 7) + 2;
        LF -= (25 * yF - 10) * yF - 55, FF >= 7 && (LF -= 36)
      }
      return LF
    }

    function nF(FF, LF) {
      return Math.floor(PF(FF) / 8) - CF[LF[0]][FF] * JF[LF[0]][FF]
    }

    function IF(FF, LF) {
      const yF = LF.map((FF => 0));
      for (const EF of FF) {
        const FF = EF ^ yF.shift();
        yF.push(0), LF.forEach(((LF, EF) => yF[EF] ^= DF(LF, FF)))
      }
      return yF
    }

    function DF(FF, LF) {
      if (FF >>> 8 !== 0 || LF >>> 8 !== 0) throw new RangeError("Byte out of range");
      let yF = 0;
      for (let EF = 7; EF >= 0; EF--) yF = yF << 1 ^ 285 * (yF >>> 7), yF ^= (LF >>> EF & 1) * FF;
      return yF
    }

    function WF(FF, LF) {
      const {
        ecc: yF = "L",
        boostEcc: uF = !1,
        minVersion: HF = 1,
        maxVersion: NF = 40,
        maskPattern: CF = -1,
        border: JF = 1
      } = LF || {}, bF = "string" === typeof FF ? "" === (vF = FF) ? [] : fF(vF) ? [qF(vF)] : tF(vF) ? [gF(vF)] : [RF(kF(vF))] : Array.isArray(FF) ? [RF(FF)] : void 0;
      var vF;
      if (!bF) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof FF);
      const QF = function(FF, LF) {
          let yF, EF, pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            uF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            HF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            NF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(rF <= pF && pF <= uF && uF <= AF) || HF < -1 || HF > 7) throw new RangeError("Invalid value");
          for (yF = pF;; yF++) {
            const VF = 8 * nF(yF, LF),
              UF = XF(FF, yF);
            if (UF <= VF) {
              EF = UF;
              break
            }
            if (yF >= uF) throw new RangeError("Data too long")
          }
          for (const rF of [VF, UF, ZF]) NF && EF <= 8 * nF(yF, rF) && (LF = rF);
          const CF = [];
          for (const VF of FF) {
            eF(VF.mode[0], 4, CF), eF(VF.numChars, aF(VF.mode, yF), CF);
            for (const FF of VF.getData()) CF.push(FF)
          }
          const JF = 8 * nF(yF, LF);
          eF(0, Math.min(4, JF - CF.length), CF), eF(0, (8 - CF.length % 8) % 8, CF);
          for (let VF = 236; CF.length < JF; VF ^= 253) eF(VF, 8, CF);
          const bF = Array.from({
            length: Math.ceil(CF.length / 8)
          }, (() => 0));
          return CF.forEach(((FF, LF) => bF[LF >>> 3] |= FF << 7 - (7 & LF))), new GF(yF, LF, bF, HF)
        }(bF, pF[yF], HF, NF, CF, uF),
        MF = function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!LF) return FF;
          const {
            size: yF
          } = FF, VF = yF + 2 * LF;
          FF.size = VF, FF.data.forEach((FF => {
            for (let yF = 0; yF < LF; yF++) FF.unshift(!1), FF.push(!1)
          }));
          for (let EF = 0; EF < LF; EF++) FF.data.unshift(Array.from({
            length: VF
          }, (FF => !1))), FF.data.push(Array.from({
            length: VF
          }, (FF => !1)));
          const UF = EF.Border;
          FF.types.forEach((FF => {
            for (let yF = 0; yF < LF; yF++) FF.unshift(UF), FF.push(UF)
          }));
          for (let EF = 0; EF < LF; EF++) FF.types.unshift(Array.from({
            length: VF
          }, (FF => UF))), FF.types.push(Array.from({
            length: VF
          }, (FF => UF)));
          return FF
        }({
          version: QF.version,
          maskPattern: QF.mask,
          size: QF.size,
          data: QF.modules,
          types: QF.types
        }, JF);
      return LF?.invert && (MF.data = MF.data.map((FF => FF.map((FF => !FF))))), LF?.onEncoded?.(MF), MF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);