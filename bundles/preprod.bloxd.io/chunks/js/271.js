export const id = 271;
export const ids = [270, 271];
export const modules = {
  39138: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV
    });
    var kV = FV(5448),
      iV = FV(1565),
      lV = FV(5488),
      fV = FV(1979),
      KV = FV(1444);

    function yV(VV) {
      let {
        text: GV,
        shareLabel: FV
      } = VV;
      const {
        t: yV
      } = (0, iV.D)(), [IV, dV] = (0, lV.j)(), XV = void 0 !== FV && (0, lV.f)();
      return (0, KV.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, KV.jsx)("div", {
          className: "CopyTextRowText",
          children: GV
        }), (0, KV.jsx)(fV.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            XV ? (0, lV.g)(GV, {
              useShareSheet: !0,
              onOutcome: VV => {
                "copied" === VV && dV()
              }
            }) : ((0, kV.f)(GV).catch((VV => {
              console.error("Failed to copy text:", VV)
            })), dV())
          },
          disabled: IV,
          children: IV ? yV("general:copied") : XV ? FV : yV("general:copy")
        })]
      })
    }
  },
  39513: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      DevPhoneTestOverlay: () => eV
    });
    var kV = FV(76),
      iV = FV(38917),
      lV = FV(904),
      fV = FV(770),
      KV = FV(39138),
      yV = FV(6095),
      IV = FV(1690),
      dV = FV(6130),
      XV = FV(6137),
      MV = FV(1444);
    const LV = "DevPhoneTest";

    function jV() {
      const [VV, GV] = (0, kV.useState)((() => {
        if ((0, XV.m)(window.location.hostname, (0, dV.m)())) return window.location.href;
        const VV = (0, dV.r)();
        return null !== VV ? (0, XV.q)(window.location.href, VV) : void 0
      }));
      return (0, kV.useEffect)((() => {
        if (void 0 !== VV) return;
        let FV = !0;
        return async function() {
          if ((0, lV.n)(fV.c.localDomain)) return fV.c.localDomain;
          try {
            const VV = await fetch(lV.c, {
                cache: "no-store"
              }),
              {
                addresses: GV
              } = await VV.json();
            return Array.isArray(GV) && "string" === typeof GV[0] ? GV[0] : null
          } catch (VV) {
            return console.warn("The dev server gave no LAN address for the phone link", VV), null
          }
        }().then((VV => {
          FV && GV((0, XV.o)(window.location.href, VV, (0, dV.m)()))
        })), () => {
          FV = !1
        }
      }), [VV]), VV
    }

    function RV(VV) {
      let {
        text: GV
      } = VV;
      const {
        data: FV,
        size: lV
      } = (0, kV.useMemo)((() => (0, iV.encode)(GV, {
        ecc: "M",
        border: 4
      })), [GV]), fV = FV.flatMap(((VV, GV) => VV.map(((VV, FV) => VV ? `M${FV} ${GV}h1v1h-1z` : "")))).join("");
      return (0, MV.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${lV} ${lV}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": GV,
        children: [(0, MV.jsx)("rect", {
          width: lV,
          height: lV,
          fill: "white"
        }), (0, MV.jsx)("path", {
          d: fV,
          fill: "black"
        })]
      })
    }

    function eV(VV) {
      let {
        onDismiss: GV
      } = VV;
      const FV = jV(),
        iV = (0, kV.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, yV.e)("skipped"), (0, kV.useEffect)((() => ((0, IV.w)(LV, {
        overridesPause: !0
      }), () => {
        (0, IV.u)(LV)
      })), []);
      return (0, MV.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, MV.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, MV.jsx)("span", {
            onClick: () => {
              const VV = performance.now();
              iV.current = {
                run: (0, XV.j)(iV.current.run, iV.current.at, VV),
                at: VV
              }, iV.current.run >= XV.e && ((0, dV.b)(), GV())
            },
            children: "p"
          }), "hone"]
        }), null === FV && (0, MV.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== FV && void 0 !== FV && (0, MV.jsxs)(MV.Fragment, {
          children: [(0, MV.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, MV.jsx)(RV, {
            text: FV
          }), (0, MV.jsx)(KV.c, {
            text: FV,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  38917: (VV, GV, FV) => {
    FV.d(GV, {
      encode: () => JV
    });
    var kV = (VV => (VV[VV.Border = -1] = "Border", VV[VV.Data = 0] = "Data", VV[VV.Function = 1] = "Function", VV[VV.Position = 2] = "Position", VV[VV.Timing = 3] = "Timing", VV[VV.Alignment = 4] = "Alignment", VV))(kV || {});
    const iV = [1, 0],
      lV = [2, 3],
      fV = [3, 2],
      KV = {
        L: [0, 1],
        M: iV,
        Q: lV,
        H: fV
      },
      yV = /^\d*$/,
      IV = /^[A-Z0-9 $%*+./:-]*$/,
      dV = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      XV = 1,
      MV = 40,
      LV = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      jV = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class RV {
      constructor(VV, GV, FV, kV) {
        if (this.version = VV, this.ecc = GV, VV < XV || VV > MV) throw new RangeError("Version value out of range");
        if (kV < -1 || kV > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * VV + 17;
        const iV = Array.from({
          length: this.size
        }).fill(!1);
        for (let fV = 0; fV < this.size; fV++) this.modules.push(iV.slice()), this.types.push(iV.map((() => 0)));
        this.drawFunctionPatterns();
        const lV = this.addEccAndInterleave(FV);
        if (this.drawCodewords(lV), -1 === kV) {
          let VV = 1e9;
          for (let GV = 0; GV < 8; GV++) {
            this.applyMask(GV), this.drawFormatBits(GV);
            const FV = this.getPenaltyScore();
            FV < VV && (kV = GV, VV = FV), this.applyMask(GV)
          }
        }
        this.mask = kV, this.applyMask(kV), this.drawFormatBits(kV)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(VV, GV) {
        return VV >= 0 && VV < this.size && GV >= 0 && GV < this.size && this.modules[GV][VV]
      }
      drawFunctionPatterns() {
        for (let FV = 0; FV < this.size; FV++) this.setFunctionModule(6, FV, FV % 2 === 0, kV.Timing), this.setFunctionModule(FV, 6, FV % 2 === 0, kV.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const VV = this.getAlignmentPatternPositions(),
          GV = VV.length;
        for (let FV = 0; FV < GV; FV++)
          for (let kV = 0; kV < GV; kV++) 0 === FV && 0 === kV || 0 === FV && kV === GV - 1 || FV === GV - 1 && 0 === kV || this.drawAlignmentPattern(VV[FV], VV[kV]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(VV) {
        const GV = this.ecc[1] << 3 | VV;
        let FV = GV;
        for (let iV = 0; iV < 10; iV++) FV = FV << 1 ^ 1335 * (FV >>> 9);
        const kV = 21522 ^ (GV << 10 | FV);
        for (let iV = 0; iV <= 5; iV++) this.setFunctionModule(8, iV, gV(kV, iV));
        this.setFunctionModule(8, 7, gV(kV, 6)), this.setFunctionModule(8, 8, gV(kV, 7)), this.setFunctionModule(7, 8, gV(kV, 8));
        for (let iV = 9; iV < 15; iV++) this.setFunctionModule(14 - iV, 8, gV(kV, iV));
        for (let iV = 0; iV < 8; iV++) this.setFunctionModule(this.size - 1 - iV, 8, gV(kV, iV));
        for (let iV = 8; iV < 15; iV++) this.setFunctionModule(8, this.size - 15 + iV, gV(kV, iV));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let VV = this.version;
        for (let FV = 0; FV < 12; FV++) VV = VV << 1 ^ 7973 * (VV >>> 11);
        const GV = this.version << 12 | VV;
        for (let FV = 0; FV < 18; FV++) {
          const VV = gV(GV, FV),
            kV = this.size - 11 + FV % 3,
            iV = Math.floor(FV / 3);
          this.setFunctionModule(kV, iV, VV), this.setFunctionModule(iV, kV, VV)
        }
      }
      drawFinderPattern(VV, GV) {
        for (let FV = -4; FV <= 4; FV++)
          for (let iV = -4; iV <= 4; iV++) {
            const lV = Math.max(Math.abs(iV), Math.abs(FV)),
              fV = VV + iV,
              KV = GV + FV;
            fV >= 0 && fV < this.size && KV >= 0 && KV < this.size && this.setFunctionModule(fV, KV, 2 !== lV && 4 !== lV, kV.Position)
          }
      }
      drawAlignmentPattern(VV, GV) {
        for (let FV = -2; FV <= 2; FV++)
          for (let iV = -2; iV <= 2; iV++) this.setFunctionModule(VV + iV, GV + FV, 1 !== Math.max(Math.abs(iV), Math.abs(FV)), kV.Alignment)
      }
      setFunctionModule(VV, GV, FV) {
        let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kV.Function;
        this.modules[GV][VV] = FV, this.types[GV][VV] = iV
      }
      addEccAndInterleave(VV) {
        const GV = this.version,
          FV = this.ecc;
        if (VV.length !== DV(GV, FV)) throw new RangeError("Invalid argument");
        const kV = jV[FV[0]][GV],
          iV = LV[FV[0]][GV],
          lV = Math.floor(mV(GV) / 8),
          fV = kV - lV % kV,
          KV = Math.floor(lV / kV),
          yV = [],
          IV = function(VV) {
            if (VV < 1 || VV > 255) throw new RangeError("Degree out of range");
            const GV = [];
            for (let kV = 0; kV < VV - 1; kV++) GV.push(0);
            GV.push(1);
            let FV = 1;
            for (let kV = 0; kV < VV; kV++) {
              for (let VV = 0; VV < GV.length; VV++) GV[VV] = UV(GV[VV], FV), VV + 1 < GV.length && (GV[VV] ^= GV[VV + 1]);
              FV = UV(FV, 2)
            }
            return GV
          }(iV);
        for (let XV = 0, MV = 0; XV < kV; XV++) {
          const GV = VV.slice(MV, MV + KV - iV + (XV < fV ? 0 : 1));
          MV += GV.length;
          const FV = CV(GV, IV);
          XV < fV && GV.push(0), yV.push(GV.concat(FV))
        }
        const dV = [];
        for (let XV = 0; XV < yV[0].length; XV++) yV.forEach(((VV, GV) => {
          (XV !== KV - iV || GV >= fV) && dV.push(VV[XV])
        }));
        return dV
      }
      drawCodewords(VV) {
        if (VV.length !== Math.floor(mV(this.version) / 8)) throw new RangeError("Invalid argument");
        let GV = 0;
        for (let FV = this.size - 1; FV >= 1; FV -= 2) {
          6 === FV && (FV = 5);
          for (let kV = 0; kV < this.size; kV++)
            for (let iV = 0; iV < 2; iV++) {
              const lV = FV - iV,
                fV = 0 === (FV + 1 & 2) ? this.size - 1 - kV : kV;
              !this.types[fV][lV] && GV < 8 * VV.length && (this.modules[fV][lV] = gV(VV[GV >>> 3], 7 - (7 & GV)), GV++)
            }
        }
      }
      applyMask(VV) {
        if (VV < 0 || VV > 7) throw new RangeError("Mask value out of range");
        for (let GV = 0; GV < this.size; GV++)
          for (let FV = 0; FV < this.size; FV++) {
            let kV;
            switch (VV) {
              case 0:
                kV = (FV + GV) % 2 === 0;
                break;
              case 1:
                kV = GV % 2 === 0;
                break;
              case 2:
                kV = FV % 3 === 0;
                break;
              case 3:
                kV = (FV + GV) % 3 === 0;
                break;
              case 4:
                kV = (Math.floor(FV / 3) + Math.floor(GV / 2)) % 2 === 0;
                break;
              case 5:
                kV = FV * GV % 2 + FV * GV % 3 === 0;
                break;
              case 6:
                kV = (FV * GV % 2 + FV * GV % 3) % 2 === 0;
                break;
              case 7:
                kV = ((FV + GV) % 2 + FV * GV % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[GV][FV] && kV && (this.modules[GV][FV] = !this.modules[GV][FV])
          }
      }
      getPenaltyScore() {
        let VV = 0;
        for (let kV = 0; kV < this.size; kV++) {
          let GV = !1,
            FV = 0;
          const iV = [0, 0, 0, 0, 0, 0, 0];
          for (let lV = 0; lV < this.size; lV++) this.modules[kV][lV] === GV ? (FV++, 5 === FV ? VV += 3 : FV > 5 && VV++) : (this.finderPenaltyAddHistory(FV, iV), GV || (VV += 40 * this.finderPenaltyCountPatterns(iV)), GV = this.modules[kV][lV], FV = 1);
          VV += 40 * this.finderPenaltyTerminateAndCount(GV, FV, iV)
        }
        for (let kV = 0; kV < this.size; kV++) {
          let GV = !1,
            FV = 0;
          const iV = [0, 0, 0, 0, 0, 0, 0];
          for (let lV = 0; lV < this.size; lV++) this.modules[lV][kV] === GV ? (FV++, 5 === FV ? VV += 3 : FV > 5 && VV++) : (this.finderPenaltyAddHistory(FV, iV), GV || (VV += 40 * this.finderPenaltyCountPatterns(iV)), GV = this.modules[lV][kV], FV = 1);
          VV += 40 * this.finderPenaltyTerminateAndCount(GV, FV, iV)
        }
        for (let kV = 0; kV < this.size - 1; kV++)
          for (let GV = 0; GV < this.size - 1; GV++) {
            const FV = this.modules[kV][GV];
            FV === this.modules[kV][GV + 1] && FV === this.modules[kV + 1][GV] && FV === this.modules[kV + 1][GV + 1] && (VV += 3)
          }
        let GV = 0;
        for (const kV of this.modules) GV = kV.reduce(((VV, GV) => VV + (GV ? 1 : 0)), GV);
        const FV = this.size * this.size;
        return VV += 10 * (Math.ceil(Math.abs(20 * GV - 10 * FV) / FV) - 1), VV
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const VV = Math.floor(this.version / 7) + 2,
            GV = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * VV - 2)),
            FV = [6];
          for (let kV = this.size - 7; FV.length < VV; kV -= GV) FV.splice(1, 0, kV);
          return FV
        }
      }
      finderPenaltyCountPatterns(VV) {
        const GV = VV[1],
          FV = GV > 0 && VV[2] === GV && VV[3] === 3 * GV && VV[4] === GV && VV[5] === GV;
        return (FV && VV[0] >= 4 * GV && VV[6] >= GV ? 1 : 0) + (FV && VV[6] >= 4 * GV && VV[0] >= GV ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(VV, GV, FV) {
        return VV && (this.finderPenaltyAddHistory(GV, FV), GV = 0), GV += this.size, this.finderPenaltyAddHistory(GV, FV), this.finderPenaltyCountPatterns(FV)
      }
      finderPenaltyAddHistory(VV, GV) {
        0 === GV[0] && (VV += this.size), GV.pop(), GV.unshift(VV)
      }
    }

    function eV(VV, GV, FV) {
      if (GV < 0 || GV > 31 || VV >>> GV !== 0) throw new RangeError("Value out of range");
      for (let kV = GV - 1; kV >= 0; kV--) FV.push(VV >>> kV & 1)
    }

    function gV(VV, GV) {
      return 0 !== (VV >>> GV & 1)
    }
    class YV {
      constructor(VV, GV, FV) {
        if (this.mode = VV, this.numChars = GV, this.bitData = FV, GV < 0) throw new RangeError("Invalid argument");
        this.bitData = FV.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const wV = [1, 10, 12, 14],
      oV = [2, 9, 11, 13],
      OV = [4, 8, 16, 16];

    function tV(VV, GV) {
      return VV[Math.floor((GV + 7) / 17) + 1]
    }

    function qV(VV) {
      const GV = [];
      for (const FV of VV) eV(FV, 8, GV);
      return new YV(OV, VV.length, GV)
    }

    function AV(VV) {
      if (!cV(VV)) throw new RangeError("String contains non-numeric characters");
      const GV = [];
      for (let FV = 0; FV < VV.length;) {
        const kV = Math.min(VV.length - FV, 3);
        eV(Number.parseInt(VV.substring(FV, FV + kV), 10), 3 * kV + 1, GV), FV += kV
      }
      return new YV(wV, VV.length, GV)
    }

    function TV(VV) {
      if (!pV(VV)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const GV = [];
      let FV;
      for (FV = 0; FV + 2 <= VV.length; FV += 2) {
        let kV = 45 * dV.indexOf(VV.charAt(FV));
        kV += dV.indexOf(VV.charAt(FV + 1)), eV(kV, 11, GV)
      }
      return FV < VV.length && eV(dV.indexOf(VV.charAt(FV)), 6, GV), new YV(oV, VV.length, GV)
    }

    function cV(VV) {
      return yV.test(VV)
    }

    function pV(VV) {
      return IV.test(VV)
    }

    function aV(VV, GV) {
      let FV = 0;
      for (const kV of VV) {
        const VV = tV(kV.mode, GV);
        if (kV.numChars >= 1 << VV) return Number.POSITIVE_INFINITY;
        FV += 4 + VV + kV.bitData.length
      }
      return FV
    }

    function BV(VV) {
      VV = encodeURI(VV);
      const GV = [];
      for (let FV = 0; FV < VV.length; FV++) "%" !== VV.charAt(FV) ? GV.push(VV.charCodeAt(FV)) : (GV.push(Number.parseInt(VV.substring(FV + 1, FV + 3), 16)), FV += 2);
      return GV
    }

    function mV(VV) {
      if (VV < XV || VV > MV) throw new RangeError("Version number out of range");
      let GV = (16 * VV + 128) * VV + 64;
      if (VV >= 2) {
        const FV = Math.floor(VV / 7) + 2;
        GV -= (25 * FV - 10) * FV - 55, VV >= 7 && (GV -= 36)
      }
      return GV
    }

    function DV(VV, GV) {
      return Math.floor(mV(VV) / 8) - LV[GV[0]][VV] * jV[GV[0]][VV]
    }

    function CV(VV, GV) {
      const FV = GV.map((VV => 0));
      for (const kV of VV) {
        const VV = kV ^ FV.shift();
        FV.push(0), GV.forEach(((GV, kV) => FV[kV] ^= UV(GV, VV)))
      }
      return FV
    }

    function UV(VV, GV) {
      if (VV >>> 8 !== 0 || GV >>> 8 !== 0) throw new RangeError("Byte out of range");
      let FV = 0;
      for (let kV = 7; kV >= 0; kV--) FV = FV << 1 ^ 285 * (FV >>> 7), FV ^= (GV >>> kV & 1) * VV;
      return FV
    }

    function JV(VV, GV) {
      const {
        ecc: FV = "L",
        boostEcc: yV = !1,
        minVersion: IV = 1,
        maxVersion: dV = 40,
        maskPattern: LV = -1,
        border: jV = 1
      } = GV || {}, gV = "string" === typeof VV ? "" === (YV = VV) ? [] : cV(YV) ? [AV(YV)] : pV(YV) ? [TV(YV)] : [qV(BV(YV))] : Array.isArray(VV) ? [qV(VV)] : void 0;
      var YV;
      if (!gV) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof VV);
      const wV = function(VV, GV) {
          let FV, kV, KV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            yV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            IV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            dV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(XV <= KV && KV <= yV && yV <= MV) || IV < -1 || IV > 7) throw new RangeError("Invalid value");
          for (FV = KV;; FV++) {
            const iV = 8 * DV(FV, GV),
              lV = aV(VV, FV);
            if (lV <= iV) {
              kV = lV;
              break
            }
            if (FV >= yV) throw new RangeError("Data too long")
          }
          for (const XV of [iV, lV, fV]) dV && kV <= 8 * DV(FV, XV) && (GV = XV);
          const LV = [];
          for (const iV of VV) {
            eV(iV.mode[0], 4, LV), eV(iV.numChars, tV(iV.mode, FV), LV);
            for (const VV of iV.getData()) LV.push(VV)
          }
          const jV = 8 * DV(FV, GV);
          eV(0, Math.min(4, jV - LV.length), LV), eV(0, (8 - LV.length % 8) % 8, LV);
          for (let iV = 236; LV.length < jV; iV ^= 253) eV(iV, 8, LV);
          const gV = Array.from({
            length: Math.ceil(LV.length / 8)
          }, (() => 0));
          return LV.forEach(((VV, GV) => gV[GV >>> 3] |= VV << 7 - (7 & GV))), new RV(FV, GV, gV, IV)
        }(gV, KV[FV], IV, dV, LV, yV),
        oV = function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!GV) return VV;
          const {
            size: FV
          } = VV, iV = FV + 2 * GV;
          VV.size = iV, VV.data.forEach((VV => {
            for (let FV = 0; FV < GV; FV++) VV.unshift(!1), VV.push(!1)
          }));
          for (let kV = 0; kV < GV; kV++) VV.data.unshift(Array.from({
            length: iV
          }, (VV => !1))), VV.data.push(Array.from({
            length: iV
          }, (VV => !1)));
          const lV = kV.Border;
          VV.types.forEach((VV => {
            for (let FV = 0; FV < GV; FV++) VV.unshift(lV), VV.push(lV)
          }));
          for (let kV = 0; kV < GV; kV++) VV.types.unshift(Array.from({
            length: iV
          }, (VV => lV))), VV.types.push(Array.from({
            length: iV
          }, (VV => lV)));
          return VV
        }({
          version: wV.version,
          maskPattern: wV.mask,
          size: wV.size,
          data: wV.modules,
          types: wV.types
        }, jV);
      return GV?.invert && (oV.data = oV.data.map((VV => VV.map((VV => !VV))))), GV?.onEncoded?.(oV), oV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);