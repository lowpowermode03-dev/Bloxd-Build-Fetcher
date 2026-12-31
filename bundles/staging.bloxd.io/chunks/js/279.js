export const id = 279;
export const ids = [278, 279];
export const modules = {
  40578: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU
    });
    var EU = aU(5157),
      cU = aU(1609),
      XU = aU(5155),
      dU = aU(2018),
      HU = aU(1455);

    function sU(UU) {
      let {
        text: pU,
        shareLabel: aU
      } = UU;
      const {
        t: sU
      } = (0, cU.J)(), [hU, DU] = (0, XU.l)(), vU = void 0 !== aU && (0, XU.f)();
      return (0, HU.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, HU.jsx)("div", {
          className: "CopyTextRowText",
          children: pU
        }), (0, HU.jsx)(dU.c, {
          className: "CopyTextRowButton",
          onClick: () => {
            vU ? (0, XU.j)(pU, {
              useShareSheet: !0,
              onOutcome: UU => {
                "copied" === UU && DU()
              }
            }) : (0, EU.h)(pU).then(DU, (UU => {
              console.error("Failed to copy text:", UU)
            }))
          },
          disabled: hU,
          children: hU ? sU("general:copied") : vU ? aU : sU("general:copy")
        })]
      })
    }
  },
  40570: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      DevPhoneTestOverlay: () => bU
    });
    var EU = aU(76),
      cU = aU(39996),
      XU = aU(810),
      dU = aU(754),
      HU = aU(40578),
      sU = aU(4855),
      hU = aU(1705),
      DU = aU(6935),
      vU = aU(6942),
      AU = aU(1455);
    const nU = "DevPhoneTest";
    async function MU() {
      if ((0, XU.n)(dU.c.localDomain)) return dU.c.localDomain;
      try {
        const UU = await fetch(XU.e, {
            cache: "no-store"
          }),
          {
            addresses: pU
          } = await UU.json();
        return Array.isArray(pU) && "string" === typeof pU[0] ? pU[0] : null
      } catch (UU) {
        return console.warn("The dev server gave no LAN address for the phone link", UU), null
      }
    }

    function KU() {
      const [UU, pU] = (0, EU.useState)((() => {
        if ((0, vU.l)(window.location.hostname, (0, DU.g)())) return window.location.href;
        const UU = (0, DU.o)();
        return null !== UU ? (0, vU.t)(window.location.href, UU) : void 0
      }));
      return (0, EU.useEffect)((() => {
        if (void 0 !== UU) return;
        let aU = !0;
        return MU().then((UU => {
          aU && pU((0, vU.o)(window.location.href, UU, (0, DU.g)()))
        })), () => {
          aU = !1
        }
      }), [UU]), UU
    }

    function VU(UU) {
      let {
        text: pU
      } = UU;
      const {
        data: aU,
        size: XU
      } = (0, EU.useMemo)((() => (0, cU.encode)(pU, {
        ecc: "M",
        border: 4
      })), [pU]), dU = aU.flatMap(((UU, pU) => UU.map(((UU, aU) => UU ? `M${aU} ${pU}h1v1h-1z` : "")))).join("");
      return (0, AU.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${XU} ${XU}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": pU,
        children: [(0, AU.jsx)("rect", {
          width: XU,
          height: XU,
          fill: "white"
        }), (0, AU.jsx)("path", {
          d: dU,
          fill: "black"
        })]
      })
    }

    function bU(UU) {
      let {
        onDismiss: pU
      } = UU;
      const aU = KU(),
        cU = (0, EU.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, sU.i)("skipped"), (0, EU.useEffect)((() => ((0, hU.A)(nU, {
        overridesPause: !0
      }), () => {
        (0, hU.w)(nU)
      })), []);
      return (0, AU.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, AU.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your", " ", (0, AU.jsx)("span", {
            "data-click-sound": "off",
            onClick: () => {
              const UU = performance.now();
              cU.current = {
                run: (0, vU.k)(cU.current.run, cU.current.at, UU),
                at: UU
              }, cU.current.run >= vU.e && ((0, DU.b)(), pU())
            },
            children: "p"
          }), "hone"]
        }), null === aU && (0, AU.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== aU && void 0 !== aU && (0, AU.jsxs)(AU.Fragment, {
          children: [(0, AU.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, AU.jsx)(VU, {
            text: aU
          }), (0, AU.jsx)(HU.c, {
            text: aU,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  39996: (UU, pU, aU) => {
    aU.d(pU, {
      encode: () => LU
    });
    var EU = (UU => (UU[UU.Border = -1] = "Border", UU[UU.Data = 0] = "Data", UU[UU.Function = 1] = "Function", UU[UU.Position = 2] = "Position", UU[UU.Timing = 3] = "Timing", UU[UU.Alignment = 4] = "Alignment", UU))(EU || {});
    const cU = [1, 0],
      XU = [2, 3],
      dU = [3, 2],
      HU = {
        L: [0, 1],
        M: cU,
        Q: XU,
        H: dU
      },
      sU = /^\d*$/,
      hU = /^[A-Z0-9 $%*+./:-]*$/,
      DU = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      vU = 1,
      AU = 40,
      nU = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      MU = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class KU {
      constructor(UU, pU, aU, EU) {
        if (this.version = UU, this.ecc = pU, UU < vU || UU > AU) throw new RangeError("Version value out of range");
        if (EU < -1 || EU > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * UU + 17;
        const cU = Array.from({
          length: this.size
        }).fill(!1);
        for (let dU = 0; dU < this.size; dU++) this.modules.push(cU.slice()), this.types.push(cU.map((() => 0)));
        this.drawFunctionPatterns();
        const XU = this.addEccAndInterleave(aU);
        if (this.drawCodewords(XU), -1 === EU) {
          let UU = 1e9;
          for (let pU = 0; pU < 8; pU++) {
            this.applyMask(pU), this.drawFormatBits(pU);
            const aU = this.getPenaltyScore();
            aU < UU && (EU = pU, UU = aU), this.applyMask(pU)
          }
        }
        this.mask = EU, this.applyMask(EU), this.drawFormatBits(EU)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(UU, pU) {
        return UU >= 0 && UU < this.size && pU >= 0 && pU < this.size && this.modules[pU][UU]
      }
      drawFunctionPatterns() {
        for (let aU = 0; aU < this.size; aU++) this.setFunctionModule(6, aU, aU % 2 === 0, EU.Timing), this.setFunctionModule(aU, 6, aU % 2 === 0, EU.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const UU = this.getAlignmentPatternPositions(),
          pU = UU.length;
        for (let aU = 0; aU < pU; aU++)
          for (let EU = 0; EU < pU; EU++) 0 === aU && 0 === EU || 0 === aU && EU === pU - 1 || aU === pU - 1 && 0 === EU || this.drawAlignmentPattern(UU[aU], UU[EU]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(UU) {
        const pU = this.ecc[1] << 3 | UU;
        let aU = pU;
        for (let cU = 0; cU < 10; cU++) aU = aU << 1 ^ 1335 * (aU >>> 9);
        const EU = 21522 ^ (pU << 10 | aU);
        for (let cU = 0; cU <= 5; cU++) this.setFunctionModule(8, cU, bU(EU, cU));
        this.setFunctionModule(8, 7, bU(EU, 6)), this.setFunctionModule(8, 8, bU(EU, 7)), this.setFunctionModule(7, 8, bU(EU, 8));
        for (let cU = 9; cU < 15; cU++) this.setFunctionModule(14 - cU, 8, bU(EU, cU));
        for (let cU = 0; cU < 8; cU++) this.setFunctionModule(this.size - 1 - cU, 8, bU(EU, cU));
        for (let cU = 8; cU < 15; cU++) this.setFunctionModule(8, this.size - 15 + cU, bU(EU, cU));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let UU = this.version;
        for (let aU = 0; aU < 12; aU++) UU = UU << 1 ^ 7973 * (UU >>> 11);
        const pU = this.version << 12 | UU;
        for (let aU = 0; aU < 18; aU++) {
          const UU = bU(pU, aU),
            EU = this.size - 11 + aU % 3,
            cU = Math.floor(aU / 3);
          this.setFunctionModule(EU, cU, UU), this.setFunctionModule(cU, EU, UU)
        }
      }
      drawFinderPattern(UU, pU) {
        for (let aU = -4; aU <= 4; aU++)
          for (let cU = -4; cU <= 4; cU++) {
            const XU = Math.max(Math.abs(cU), Math.abs(aU)),
              dU = UU + cU,
              HU = pU + aU;
            dU >= 0 && dU < this.size && HU >= 0 && HU < this.size && this.setFunctionModule(dU, HU, 2 !== XU && 4 !== XU, EU.Position)
          }
      }
      drawAlignmentPattern(UU, pU) {
        for (let aU = -2; aU <= 2; aU++)
          for (let cU = -2; cU <= 2; cU++) this.setFunctionModule(UU + cU, pU + aU, 1 !== Math.max(Math.abs(cU), Math.abs(aU)), EU.Alignment)
      }
      setFunctionModule(UU, pU, aU) {
        let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EU.Function;
        this.modules[pU][UU] = aU, this.types[pU][UU] = cU
      }
      addEccAndInterleave(UU) {
        const pU = this.version,
          aU = this.ecc;
        if (UU.length !== zU(pU, aU)) throw new RangeError("Invalid argument");
        const EU = MU[aU[0]][pU],
          cU = nU[aU[0]][pU],
          XU = Math.floor(xU(pU) / 8),
          dU = EU - XU % EU,
          HU = Math.floor(XU / EU),
          sU = [],
          hU = BU(cU);
        for (let vU = 0, AU = 0; vU < EU; vU++) {
          const pU = UU.slice(AU, AU + HU - cU + (vU < dU ? 0 : 1));
          AU += pU.length;
          const aU = uU(pU, hU);
          vU < dU && pU.push(0), sU.push(pU.concat(aU))
        }
        const DU = [];
        for (let vU = 0; vU < sU[0].length; vU++) sU.forEach(((UU, pU) => {
          (vU !== HU - cU || pU >= dU) && DU.push(UU[vU])
        }));
        return DU
      }
      drawCodewords(UU) {
        if (UU.length !== Math.floor(xU(this.version) / 8)) throw new RangeError("Invalid argument");
        let pU = 0;
        for (let aU = this.size - 1; aU >= 1; aU -= 2) {
          6 === aU && (aU = 5);
          for (let EU = 0; EU < this.size; EU++)
            for (let cU = 0; cU < 2; cU++) {
              const XU = aU - cU,
                dU = 0 === (aU + 1 & 2) ? this.size - 1 - EU : EU;
              !this.types[dU][XU] && pU < 8 * UU.length && (this.modules[dU][XU] = bU(UU[pU >>> 3], 7 - (7 & pU)), pU++)
            }
        }
      }
      applyMask(UU) {
        if (UU < 0 || UU > 7) throw new RangeError("Mask value out of range");
        for (let pU = 0; pU < this.size; pU++)
          for (let aU = 0; aU < this.size; aU++) {
            let EU;
            switch (UU) {
              case 0:
                EU = (aU + pU) % 2 === 0;
                break;
              case 1:
                EU = pU % 2 === 0;
                break;
              case 2:
                EU = aU % 3 === 0;
                break;
              case 3:
                EU = (aU + pU) % 3 === 0;
                break;
              case 4:
                EU = (Math.floor(aU / 3) + Math.floor(pU / 2)) % 2 === 0;
                break;
              case 5:
                EU = aU * pU % 2 + aU * pU % 3 === 0;
                break;
              case 6:
                EU = (aU * pU % 2 + aU * pU % 3) % 2 === 0;
                break;
              case 7:
                EU = ((aU + pU) % 2 + aU * pU % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[pU][aU] && EU && (this.modules[pU][aU] = !this.modules[pU][aU])
          }
      }
      getPenaltyScore() {
        let UU = 0;
        for (let EU = 0; EU < this.size; EU++) {
          let pU = !1,
            aU = 0;
          const cU = [0, 0, 0, 0, 0, 0, 0];
          for (let XU = 0; XU < this.size; XU++) this.modules[EU][XU] === pU ? (aU++, 5 === aU ? UU += 3 : aU > 5 && UU++) : (this.finderPenaltyAddHistory(aU, cU), pU || (UU += 40 * this.finderPenaltyCountPatterns(cU)), pU = this.modules[EU][XU], aU = 1);
          UU += 40 * this.finderPenaltyTerminateAndCount(pU, aU, cU)
        }
        for (let EU = 0; EU < this.size; EU++) {
          let pU = !1,
            aU = 0;
          const cU = [0, 0, 0, 0, 0, 0, 0];
          for (let XU = 0; XU < this.size; XU++) this.modules[XU][EU] === pU ? (aU++, 5 === aU ? UU += 3 : aU > 5 && UU++) : (this.finderPenaltyAddHistory(aU, cU), pU || (UU += 40 * this.finderPenaltyCountPatterns(cU)), pU = this.modules[XU][EU], aU = 1);
          UU += 40 * this.finderPenaltyTerminateAndCount(pU, aU, cU)
        }
        for (let EU = 0; EU < this.size - 1; EU++)
          for (let pU = 0; pU < this.size - 1; pU++) {
            const aU = this.modules[EU][pU];
            aU === this.modules[EU][pU + 1] && aU === this.modules[EU + 1][pU] && aU === this.modules[EU + 1][pU + 1] && (UU += 3)
          }
        let pU = 0;
        for (const EU of this.modules) pU = EU.reduce(((UU, pU) => UU + (pU ? 1 : 0)), pU);
        const aU = this.size * this.size;
        return UU += 10 * (Math.ceil(Math.abs(20 * pU - 10 * aU) / aU) - 1), UU
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const UU = Math.floor(this.version / 7) + 2,
            pU = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * UU - 2)),
            aU = [6];
          for (let EU = this.size - 7; aU.length < UU; EU -= pU) aU.splice(1, 0, EU);
          return aU
        }
      }
      finderPenaltyCountPatterns(UU) {
        const pU = UU[1],
          aU = pU > 0 && UU[2] === pU && UU[3] === 3 * pU && UU[4] === pU && UU[5] === pU;
        return (aU && UU[0] >= 4 * pU && UU[6] >= pU ? 1 : 0) + (aU && UU[6] >= 4 * pU && UU[0] >= pU ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(UU, pU, aU) {
        return UU && (this.finderPenaltyAddHistory(pU, aU), pU = 0), pU += this.size, this.finderPenaltyAddHistory(pU, aU), this.finderPenaltyCountPatterns(aU)
      }
      finderPenaltyAddHistory(UU, pU) {
        0 === pU[0] && (UU += this.size), pU.pop(), pU.unshift(UU)
      }
    }

    function VU(UU, pU, aU) {
      if (pU < 0 || pU > 31 || UU >>> pU !== 0) throw new RangeError("Value out of range");
      for (let EU = pU - 1; EU >= 0; EU--) aU.push(UU >>> EU & 1)
    }

    function bU(UU, pU) {
      return 0 !== (UU >>> pU & 1)
    }
    class CU {
      constructor(UU, pU, aU) {
        if (this.mode = UU, this.numChars = pU, this.bitData = aU, pU < 0) throw new RangeError("Invalid argument");
        this.bitData = aU.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const rU = [1, 10, 12, 14],
      TU = [2, 9, 11, 13],
      fU = [4, 8, 16, 16];

    function WU(UU, pU) {
      return UU[Math.floor((pU + 7) / 17) + 1]
    }

    function qU(UU) {
      const pU = [];
      for (const aU of UU) VU(aU, 8, pU);
      return new CU(fU, UU.length, pU)
    }

    function lU(UU) {
      if (!FU(UU)) throw new RangeError("String contains non-numeric characters");
      const pU = [];
      for (let aU = 0; aU < UU.length;) {
        const EU = Math.min(UU.length - aU, 3);
        VU(Number.parseInt(UU.substring(aU, aU + EU), 10), 3 * EU + 1, pU), aU += EU
      }
      return new CU(rU, UU.length, pU)
    }

    function RU(UU) {
      if (!PU(UU)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const pU = [];
      let aU;
      for (aU = 0; aU + 2 <= UU.length; aU += 2) {
        let EU = 45 * DU.indexOf(UU.charAt(aU));
        EU += DU.indexOf(UU.charAt(aU + 1)), VU(EU, 11, pU)
      }
      return aU < UU.length && VU(DU.indexOf(UU.charAt(aU)), 6, pU), new CU(TU, UU.length, pU)
    }

    function FU(UU) {
      return sU.test(UU)
    }

    function PU(UU) {
      return hU.test(UU)
    }

    function IU(UU, pU) {
      let aU = 0;
      for (const EU of UU) {
        const UU = WU(EU.mode, pU);
        if (EU.numChars >= 1 << UU) return Number.POSITIVE_INFINITY;
        aU += 4 + UU + EU.bitData.length
      }
      return aU
    }

    function ZU(UU) {
      UU = encodeURI(UU);
      const pU = [];
      for (let aU = 0; aU < UU.length; aU++) "%" !== UU.charAt(aU) ? pU.push(UU.charCodeAt(aU)) : (pU.push(Number.parseInt(UU.substring(aU + 1, aU + 3), 16)), aU += 2);
      return pU
    }

    function xU(UU) {
      if (UU < vU || UU > AU) throw new RangeError("Version number out of range");
      let pU = (16 * UU + 128) * UU + 64;
      if (UU >= 2) {
        const aU = Math.floor(UU / 7) + 2;
        pU -= (25 * aU - 10) * aU - 55, UU >= 7 && (pU -= 36)
      }
      return pU
    }

    function zU(UU, pU) {
      return Math.floor(xU(UU) / 8) - nU[pU[0]][UU] * MU[pU[0]][UU]
    }

    function BU(UU) {
      if (UU < 1 || UU > 255) throw new RangeError("Degree out of range");
      const pU = [];
      for (let EU = 0; EU < UU - 1; EU++) pU.push(0);
      pU.push(1);
      let aU = 1;
      for (let EU = 0; EU < UU; EU++) {
        for (let UU = 0; UU < pU.length; UU++) pU[UU] = YU(pU[UU], aU), UU + 1 < pU.length && (pU[UU] ^= pU[UU + 1]);
        aU = YU(aU, 2)
      }
      return pU
    }

    function uU(UU, pU) {
      const aU = pU.map((UU => 0));
      for (const EU of UU) {
        const UU = EU ^ aU.shift();
        aU.push(0), pU.forEach(((pU, EU) => aU[EU] ^= YU(pU, UU)))
      }
      return aU
    }

    function YU(UU, pU) {
      if (UU >>> 8 !== 0 || pU >>> 8 !== 0) throw new RangeError("Byte out of range");
      let aU = 0;
      for (let EU = 7; EU >= 0; EU--) aU = aU << 1 ^ 285 * (aU >>> 7), aU ^= (pU >>> EU & 1) * UU;
      return aU
    }

    function NU(UU, pU) {
      let aU, EU, HU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
        sU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
        hU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
        DU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      if (!(vU <= HU && HU <= sU && sU <= AU) || hU < -1 || hU > 7) throw new RangeError("Invalid value");
      for (aU = HU;; aU++) {
        const cU = 8 * zU(aU, pU),
          XU = IU(UU, aU);
        if (XU <= cU) {
          EU = XU;
          break
        }
        if (aU >= sU) throw new RangeError("Data too long")
      }
      for (const vU of [cU, XU, dU]) DU && EU <= 8 * zU(aU, vU) && (pU = vU);
      const nU = [];
      for (const cU of UU) {
        VU(cU.mode[0], 4, nU), VU(cU.numChars, WU(cU.mode, aU), nU);
        for (const UU of cU.getData()) nU.push(UU)
      }
      const MU = 8 * zU(aU, pU);
      VU(0, Math.min(4, MU - nU.length), nU), VU(0, (8 - nU.length % 8) % 8, nU);
      for (let cU = 236; nU.length < MU; cU ^= 253) VU(cU, 8, nU);
      const bU = Array.from({
        length: Math.ceil(nU.length / 8)
      }, (() => 0));
      return nU.forEach(((UU, pU) => bU[pU >>> 3] |= UU << 7 - (7 & pU))), new KU(aU, pU, bU, hU)
    }

    function LU(UU, pU) {
      const {
        ecc: aU = "L",
        boostEcc: EU = !1,
        minVersion: cU = 1,
        maxVersion: XU = 40,
        maskPattern: dU = -1,
        border: sU = 1
      } = pU || {}, hU = "string" === typeof UU ? "" === (DU = UU) ? [] : FU(DU) ? [lU(DU)] : PU(DU) ? [RU(DU)] : [qU(ZU(DU))] : Array.isArray(UU) ? [qU(UU)] : void 0;
      var DU;
      if (!hU) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof UU);
      const vU = NU(hU, HU[aU], cU, XU, dU, EU),
        AU = GU({
          version: vU.version,
          maskPattern: vU.mask,
          size: vU.size,
          data: vU.modules,
          types: vU.types
        }, sU);
      return pU?.invert && (AU.data = AU.data.map((UU => UU.map((UU => !UU))))), pU?.onEncoded?.(AU), AU
    }

    function GU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!pU) return UU;
      const {
        size: aU
      } = UU, cU = aU + 2 * pU;
      UU.size = cU, UU.data.forEach((UU => {
        for (let aU = 0; aU < pU; aU++) UU.unshift(!1), UU.push(!1)
      }));
      for (let EU = 0; EU < pU; EU++) UU.data.unshift(Array.from({
        length: cU
      }, (UU => !1))), UU.data.push(Array.from({
        length: cU
      }, (UU => !1)));
      const XU = EU.Border;
      UU.types.forEach((UU => {
        for (let aU = 0; aU < pU; aU++) UU.unshift(XU), UU.push(XU)
      }));
      for (let EU = 0; EU < pU; EU++) UU.types.unshift(Array.from({
        length: cU
      }, (UU => XU))), UU.types.push(Array.from({
        length: cU
      }, (UU => XU)));
      return UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);