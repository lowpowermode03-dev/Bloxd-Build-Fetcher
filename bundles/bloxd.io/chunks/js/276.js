export const id = 276;
export const ids = [275, 276];
export const modules = {
  39662: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK
    });
    var pK = iK(6135),
      aK = iK(1496),
      AK = iK(6171),
      XK = iK(1974),
      VK = iK(1368);

    function rK(KK) {
      let {
        text: wK,
        shareLabel: iK
      } = KK;
      const {
        t: rK
      } = (0, aK.C)(), [QK, WK] = (0, AK.n)(), UK = void 0 !== iK && (0, AK.f)();
      return (0, VK.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, VK.jsx)("div", {
          className: "CopyTextRowText",
          children: wK
        }), (0, VK.jsx)(XK.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            UK ? (0, AK.j)(wK, {
              useShareSheet: !0,
              onOutcome: KK => {
                "copied" === KK && WK()
              }
            }) : (0, pK.h)(wK).then(WK, (KK => {
              console.error("Failed to copy text:", KK)
            }))
          },
          disabled: QK,
          children: QK ? rK("general:copied") : UK ? iK : rK("general:copy")
        })]
      })
    }
  },
  40040: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      DevPhoneTestOverlay: () => RK
    });
    var pK = iK(59),
      aK = iK(39472),
      AK = iK(817),
      XK = iK(693),
      VK = iK(39662),
      rK = iK(6716),
      QK = iK(1610),
      WK = iK(6762),
      UK = iK(6768),
      vK = iK(1368);
    const sK = "DevPhoneTest";

    function jK() {
      const [KK, wK] = (0, pK.useState)((() => {
        if ((0, UK.h)(window.location.hostname, (0, WK.l)())) return window.location.href;
        const KK = (0, WK.s)();
        return null !== KK ? (0, UK.p)(window.location.href, KK) : void 0
      }));
      return (0, pK.useEffect)((() => {
        if (void 0 !== KK) return;
        let iK = !0;
        return async function() {
          if ((0, AK.k)(XK.e.localDomain)) return XK.e.localDomain;
          try {
            const KK = await fetch(AK.c, {
                cache: "no-store"
              }),
              {
                addresses: wK
              } = await KK.json();
            return Array.isArray(wK) && "string" === typeof wK[0] ? wK[0] : null
          } catch (KK) {
            return console.warn("The dev server gave no LAN address for the phone link", KK), null
          }
        }().then((KK => {
          iK && wK((0, UK.j)(window.location.href, KK, (0, WK.l)()))
        })), () => {
          iK = !1
        }
      }), [KK]), KK
    }

    function tK(KK) {
      let {
        text: wK
      } = KK;
      const {
        data: iK,
        size: AK
      } = (0, pK.useMemo)((() => (0, aK.encode)(wK, {
        ecc: "M",
        border: 4
      })), [wK]), XK = iK.flatMap(((KK, wK) => KK.map(((KK, iK) => KK ? `M${iK} ${wK}h1v1h-1z` : "")))).join("");
      return (0, vK.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${AK} ${AK}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": wK,
        children: [(0, vK.jsx)("rect", {
          width: AK,
          height: AK,
          fill: "white"
        }), (0, vK.jsx)("path", {
          d: XK,
          fill: "black"
        })]
      })
    }

    function RK(KK) {
      let {
        onDismiss: wK
      } = KK;
      const iK = jK(),
        aK = (0, pK.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, rK.d)("skipped"), (0, pK.useEffect)((() => ((0, QK.w)(sK, {
        overridesPause: !0
      }), () => {
        (0, QK.s)(sK)
      })), []);
      return (0, vK.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, vK.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your", " ", (0, vK.jsx)("span", {
            "data-click-sound": "off",
            onClick: () => {
              const KK = performance.now();
              aK.current = {
                run: (0, UK.g)(aK.current.run, aK.current.at, KK),
                at: KK
              }, aK.current.run >= UK.d && ((0, WK.b)(), wK())
            },
            children: "p"
          }), "hone"]
        }), null === iK && (0, vK.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== iK && void 0 !== iK && (0, vK.jsxs)(vK.Fragment, {
          children: [(0, vK.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, vK.jsx)(tK, {
            text: iK
          }), (0, vK.jsx)(VK.d, {
            text: iK,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  39472: (KK, wK, iK) => {
    iK.d(wK, {
      encode: () => dK
    });
    var pK = (KK => (KK[KK.Border = -1] = "Border", KK[KK.Data = 0] = "Data", KK[KK.Function = 1] = "Function", KK[KK.Position = 2] = "Position", KK[KK.Timing = 3] = "Timing", KK[KK.Alignment = 4] = "Alignment", KK))(pK || {});
    const aK = [1, 0],
      AK = [2, 3],
      XK = [3, 2],
      VK = {
        L: [0, 1],
        M: aK,
        Q: AK,
        H: XK
      },
      rK = /^\d*$/,
      QK = /^[A-Z0-9 $%*+./:-]*$/,
      WK = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      UK = 1,
      vK = 40,
      sK = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      jK = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class tK {
      constructor(KK, wK, iK, pK) {
        if (this.version = KK, this.ecc = wK, KK < UK || KK > vK) throw new RangeError("Version value out of range");
        if (pK < -1 || pK > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * KK + 17;
        const aK = Array.from({
          length: this.size
        }).fill(!1);
        for (let XK = 0; XK < this.size; XK++) this.modules.push(aK.slice()), this.types.push(aK.map((() => 0)));
        this.drawFunctionPatterns();
        const AK = this.addEccAndInterleave(iK);
        if (this.drawCodewords(AK), -1 === pK) {
          let KK = 1e9;
          for (let wK = 0; wK < 8; wK++) {
            this.applyMask(wK), this.drawFormatBits(wK);
            const iK = this.getPenaltyScore();
            iK < KK && (pK = wK, KK = iK), this.applyMask(wK)
          }
        }
        this.mask = pK, this.applyMask(pK), this.drawFormatBits(pK)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(KK, wK) {
        return KK >= 0 && KK < this.size && wK >= 0 && wK < this.size && this.modules[wK][KK]
      }
      drawFunctionPatterns() {
        for (let iK = 0; iK < this.size; iK++) this.setFunctionModule(6, iK, iK % 2 === 0, pK.Timing), this.setFunctionModule(iK, 6, iK % 2 === 0, pK.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const KK = this.getAlignmentPatternPositions(),
          wK = KK.length;
        for (let iK = 0; iK < wK; iK++)
          for (let pK = 0; pK < wK; pK++) 0 === iK && 0 === pK || 0 === iK && pK === wK - 1 || iK === wK - 1 && 0 === pK || this.drawAlignmentPattern(KK[iK], KK[pK]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(KK) {
        const wK = this.ecc[1] << 3 | KK;
        let iK = wK;
        for (let aK = 0; aK < 10; aK++) iK = iK << 1 ^ 1335 * (iK >>> 9);
        const pK = 21522 ^ (wK << 10 | iK);
        for (let aK = 0; aK <= 5; aK++) this.setFunctionModule(8, aK, cK(pK, aK));
        this.setFunctionModule(8, 7, cK(pK, 6)), this.setFunctionModule(8, 8, cK(pK, 7)), this.setFunctionModule(7, 8, cK(pK, 8));
        for (let aK = 9; aK < 15; aK++) this.setFunctionModule(14 - aK, 8, cK(pK, aK));
        for (let aK = 0; aK < 8; aK++) this.setFunctionModule(this.size - 1 - aK, 8, cK(pK, aK));
        for (let aK = 8; aK < 15; aK++) this.setFunctionModule(8, this.size - 15 + aK, cK(pK, aK));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let KK = this.version;
        for (let iK = 0; iK < 12; iK++) KK = KK << 1 ^ 7973 * (KK >>> 11);
        const wK = this.version << 12 | KK;
        for (let iK = 0; iK < 18; iK++) {
          const KK = cK(wK, iK),
            pK = this.size - 11 + iK % 3,
            aK = Math.floor(iK / 3);
          this.setFunctionModule(pK, aK, KK), this.setFunctionModule(aK, pK, KK)
        }
      }
      drawFinderPattern(KK, wK) {
        for (let iK = -4; iK <= 4; iK++)
          for (let aK = -4; aK <= 4; aK++) {
            const AK = Math.max(Math.abs(aK), Math.abs(iK)),
              XK = KK + aK,
              VK = wK + iK;
            XK >= 0 && XK < this.size && VK >= 0 && VK < this.size && this.setFunctionModule(XK, VK, 2 !== AK && 4 !== AK, pK.Position)
          }
      }
      drawAlignmentPattern(KK, wK) {
        for (let iK = -2; iK <= 2; iK++)
          for (let aK = -2; aK <= 2; aK++) this.setFunctionModule(KK + aK, wK + iK, 1 !== Math.max(Math.abs(aK), Math.abs(iK)), pK.Alignment)
      }
      setFunctionModule(KK, wK, iK) {
        let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pK.Function;
        this.modules[wK][KK] = iK, this.types[wK][KK] = aK
      }
      addEccAndInterleave(KK) {
        const wK = this.version,
          iK = this.ecc;
        if (KK.length !== JK(wK, iK)) throw new RangeError("Invalid argument");
        const pK = jK[iK[0]][wK],
          aK = sK[iK[0]][wK],
          AK = Math.floor(DK(wK) / 8),
          XK = pK - AK % pK,
          VK = Math.floor(AK / pK),
          rK = [],
          QK = function(KK) {
            if (KK < 1 || KK > 255) throw new RangeError("Degree out of range");
            const wK = [];
            for (let pK = 0; pK < KK - 1; pK++) wK.push(0);
            wK.push(1);
            let iK = 1;
            for (let pK = 0; pK < KK; pK++) {
              for (let KK = 0; KK < wK.length; KK++) wK[KK] = OK(wK[KK], iK), KK + 1 < wK.length && (wK[KK] ^= wK[KK + 1]);
              iK = OK(iK, 2)
            }
            return wK
          }(aK);
        for (let UK = 0, vK = 0; UK < pK; UK++) {
          const wK = KK.slice(vK, vK + VK - aK + (UK < XK ? 0 : 1));
          vK += wK.length;
          const iK = MK(wK, QK);
          UK < XK && wK.push(0), rK.push(wK.concat(iK))
        }
        const WK = [];
        for (let UK = 0; UK < rK[0].length; UK++) rK.forEach(((KK, wK) => {
          (UK !== VK - aK || wK >= XK) && WK.push(KK[UK])
        }));
        return WK
      }
      drawCodewords(KK) {
        if (KK.length !== Math.floor(DK(this.version) / 8)) throw new RangeError("Invalid argument");
        let wK = 0;
        for (let iK = this.size - 1; iK >= 1; iK -= 2) {
          6 === iK && (iK = 5);
          for (let pK = 0; pK < this.size; pK++)
            for (let aK = 0; aK < 2; aK++) {
              const AK = iK - aK,
                XK = 0 === (iK + 1 & 2) ? this.size - 1 - pK : pK;
              !this.types[XK][AK] && wK < 8 * KK.length && (this.modules[XK][AK] = cK(KK[wK >>> 3], 7 - (7 & wK)), wK++)
            }
        }
      }
      applyMask(KK) {
        if (KK < 0 || KK > 7) throw new RangeError("Mask value out of range");
        for (let wK = 0; wK < this.size; wK++)
          for (let iK = 0; iK < this.size; iK++) {
            let pK;
            switch (KK) {
              case 0:
                pK = (iK + wK) % 2 === 0;
                break;
              case 1:
                pK = wK % 2 === 0;
                break;
              case 2:
                pK = iK % 3 === 0;
                break;
              case 3:
                pK = (iK + wK) % 3 === 0;
                break;
              case 4:
                pK = (Math.floor(iK / 3) + Math.floor(wK / 2)) % 2 === 0;
                break;
              case 5:
                pK = iK * wK % 2 + iK * wK % 3 === 0;
                break;
              case 6:
                pK = (iK * wK % 2 + iK * wK % 3) % 2 === 0;
                break;
              case 7:
                pK = ((iK + wK) % 2 + iK * wK % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[wK][iK] && pK && (this.modules[wK][iK] = !this.modules[wK][iK])
          }
      }
      getPenaltyScore() {
        let KK = 0;
        for (let pK = 0; pK < this.size; pK++) {
          let wK = !1,
            iK = 0;
          const aK = [0, 0, 0, 0, 0, 0, 0];
          for (let AK = 0; AK < this.size; AK++) this.modules[pK][AK] === wK ? (iK++, 5 === iK ? KK += 3 : iK > 5 && KK++) : (this.finderPenaltyAddHistory(iK, aK), wK || (KK += 40 * this.finderPenaltyCountPatterns(aK)), wK = this.modules[pK][AK], iK = 1);
          KK += 40 * this.finderPenaltyTerminateAndCount(wK, iK, aK)
        }
        for (let pK = 0; pK < this.size; pK++) {
          let wK = !1,
            iK = 0;
          const aK = [0, 0, 0, 0, 0, 0, 0];
          for (let AK = 0; AK < this.size; AK++) this.modules[AK][pK] === wK ? (iK++, 5 === iK ? KK += 3 : iK > 5 && KK++) : (this.finderPenaltyAddHistory(iK, aK), wK || (KK += 40 * this.finderPenaltyCountPatterns(aK)), wK = this.modules[AK][pK], iK = 1);
          KK += 40 * this.finderPenaltyTerminateAndCount(wK, iK, aK)
        }
        for (let pK = 0; pK < this.size - 1; pK++)
          for (let wK = 0; wK < this.size - 1; wK++) {
            const iK = this.modules[pK][wK];
            iK === this.modules[pK][wK + 1] && iK === this.modules[pK + 1][wK] && iK === this.modules[pK + 1][wK + 1] && (KK += 3)
          }
        let wK = 0;
        for (const pK of this.modules) wK = pK.reduce(((KK, wK) => KK + (wK ? 1 : 0)), wK);
        const iK = this.size * this.size;
        return KK += 10 * (Math.ceil(Math.abs(20 * wK - 10 * iK) / iK) - 1), KK
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const KK = Math.floor(this.version / 7) + 2,
            wK = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * KK - 2)),
            iK = [6];
          for (let pK = this.size - 7; iK.length < KK; pK -= wK) iK.splice(1, 0, pK);
          return iK
        }
      }
      finderPenaltyCountPatterns(KK) {
        const wK = KK[1],
          iK = wK > 0 && KK[2] === wK && KK[3] === 3 * wK && KK[4] === wK && KK[5] === wK;
        return (iK && KK[0] >= 4 * wK && KK[6] >= wK ? 1 : 0) + (iK && KK[6] >= 4 * wK && KK[0] >= wK ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(KK, wK, iK) {
        return KK && (this.finderPenaltyAddHistory(wK, iK), wK = 0), wK += this.size, this.finderPenaltyAddHistory(wK, iK), this.finderPenaltyCountPatterns(iK)
      }
      finderPenaltyAddHistory(KK, wK) {
        0 === wK[0] && (KK += this.size), wK.pop(), wK.unshift(KK)
      }
    }

    function RK(KK, wK, iK) {
      if (wK < 0 || wK > 31 || KK >>> wK !== 0) throw new RangeError("Value out of range");
      for (let pK = wK - 1; pK >= 0; pK--) iK.push(KK >>> pK & 1)
    }

    function cK(KK, wK) {
      return 0 !== (KK >>> wK & 1)
    }
    class PK {
      constructor(KK, wK, iK) {
        if (this.mode = KK, this.numChars = wK, this.bitData = iK, wK < 0) throw new RangeError("Invalid argument");
        this.bitData = iK.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const uK = [1, 10, 12, 14],
      YK = [2, 9, 11, 13],
      qK = [4, 8, 16, 16];

    function gK(KK, wK) {
      return KK[Math.floor((wK + 7) / 17) + 1]
    }

    function IK(KK) {
      const wK = [];
      for (const iK of KK) RK(iK, 8, wK);
      return new PK(qK, KK.length, wK)
    }

    function LK(KK) {
      if (!hK(KK)) throw new RangeError("String contains non-numeric characters");
      const wK = [];
      for (let iK = 0; iK < KK.length;) {
        const pK = Math.min(KK.length - iK, 3);
        RK(Number.parseInt(KK.substring(iK, iK + pK), 10), 3 * pK + 1, wK), iK += pK
      }
      return new PK(uK, KK.length, wK)
    }

    function HK(KK) {
      if (!NK(KK)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const wK = [];
      let iK;
      for (iK = 0; iK + 2 <= KK.length; iK += 2) {
        let pK = 45 * WK.indexOf(KK.charAt(iK));
        pK += WK.indexOf(KK.charAt(iK + 1)), RK(pK, 11, wK)
      }
      return iK < KK.length && RK(WK.indexOf(KK.charAt(iK)), 6, wK), new PK(YK, KK.length, wK)
    }

    function hK(KK) {
      return rK.test(KK)
    }

    function NK(KK) {
      return QK.test(KK)
    }

    function bK(KK, wK) {
      let iK = 0;
      for (const pK of KK) {
        const KK = gK(pK.mode, wK);
        if (pK.numChars >= 1 << KK) return Number.POSITIVE_INFINITY;
        iK += 4 + KK + pK.bitData.length
      }
      return iK
    }

    function CK(KK) {
      KK = encodeURI(KK);
      const wK = [];
      for (let iK = 0; iK < KK.length; iK++) "%" !== KK.charAt(iK) ? wK.push(KK.charCodeAt(iK)) : (wK.push(Number.parseInt(KK.substring(iK + 1, iK + 3), 16)), iK += 2);
      return wK
    }

    function DK(KK) {
      if (KK < UK || KK > vK) throw new RangeError("Version number out of range");
      let wK = (16 * KK + 128) * KK + 64;
      if (KK >= 2) {
        const iK = Math.floor(KK / 7) + 2;
        wK -= (25 * iK - 10) * iK - 55, KK >= 7 && (wK -= 36)
      }
      return wK
    }

    function JK(KK, wK) {
      return Math.floor(DK(KK) / 8) - sK[wK[0]][KK] * jK[wK[0]][KK]
    }

    function MK(KK, wK) {
      const iK = wK.map((KK => 0));
      for (const pK of KK) {
        const KK = pK ^ iK.shift();
        iK.push(0), wK.forEach(((wK, pK) => iK[pK] ^= OK(wK, KK)))
      }
      return iK
    }

    function OK(KK, wK) {
      if (KK >>> 8 !== 0 || wK >>> 8 !== 0) throw new RangeError("Byte out of range");
      let iK = 0;
      for (let pK = 7; pK >= 0; pK--) iK = iK << 1 ^ 285 * (iK >>> 7), iK ^= (wK >>> pK & 1) * KK;
      return iK
    }

    function dK(KK, wK) {
      const {
        ecc: iK = "L",
        boostEcc: rK = !1,
        minVersion: QK = 1,
        maxVersion: WK = 40,
        maskPattern: sK = -1,
        border: jK = 1
      } = wK || {}, cK = "string" === typeof KK ? "" === (PK = KK) ? [] : hK(PK) ? [LK(PK)] : NK(PK) ? [HK(PK)] : [IK(CK(PK))] : Array.isArray(KK) ? [IK(KK)] : void 0;
      var PK;
      if (!cK) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof KK);
      const uK = function(KK, wK) {
          let iK, pK, VK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            rK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            QK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            WK = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(UK <= VK && VK <= rK && rK <= vK) || QK < -1 || QK > 7) throw new RangeError("Invalid value");
          for (iK = VK;; iK++) {
            const aK = 8 * JK(iK, wK),
              AK = bK(KK, iK);
            if (AK <= aK) {
              pK = AK;
              break
            }
            if (iK >= rK) throw new RangeError("Data too long")
          }
          for (const UK of [aK, AK, XK]) WK && pK <= 8 * JK(iK, UK) && (wK = UK);
          const sK = [];
          for (const aK of KK) {
            RK(aK.mode[0], 4, sK), RK(aK.numChars, gK(aK.mode, iK), sK);
            for (const KK of aK.getData()) sK.push(KK)
          }
          const jK = 8 * JK(iK, wK);
          RK(0, Math.min(4, jK - sK.length), sK), RK(0, (8 - sK.length % 8) % 8, sK);
          for (let aK = 236; sK.length < jK; aK ^= 253) RK(aK, 8, sK);
          const cK = Array.from({
            length: Math.ceil(sK.length / 8)
          }, (() => 0));
          return sK.forEach(((KK, wK) => cK[wK >>> 3] |= KK << 7 - (7 & wK))), new tK(iK, wK, cK, QK)
        }(cK, VK[iK], QK, WK, sK, rK),
        YK = function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!wK) return KK;
          const {
            size: iK
          } = KK, aK = iK + 2 * wK;
          KK.size = aK, KK.data.forEach((KK => {
            for (let iK = 0; iK < wK; iK++) KK.unshift(!1), KK.push(!1)
          }));
          for (let pK = 0; pK < wK; pK++) KK.data.unshift(Array.from({
            length: aK
          }, (KK => !1))), KK.data.push(Array.from({
            length: aK
          }, (KK => !1)));
          const AK = pK.Border;
          KK.types.forEach((KK => {
            for (let iK = 0; iK < wK; iK++) KK.unshift(AK), KK.push(AK)
          }));
          for (let pK = 0; pK < wK; pK++) KK.types.unshift(Array.from({
            length: aK
          }, (KK => AK))), KK.types.push(Array.from({
            length: aK
          }, (KK => AK)));
          return KK
        }({
          version: uK.version,
          maskPattern: uK.mask,
          size: uK.size,
          data: uK.modules,
          types: uK.types
        }, jK);
      return wK?.invert && (YK.data = YK.data.map((KK => KK.map((KK => !KK))))), wK?.onEncoded?.(YK), YK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);