export const id = 278;
export const ids = [277, 278];
export const modules = {
  40310: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD
    });
    var cD = aD(5024),
      mD = aD(1522),
      kD = aD(5020),
      TD = aD(2012),
      vD = aD(1435);

    function nD(DD) {
      let {
        text: ED,
        shareLabel: aD
      } = DD;
      const {
        t: nD
      } = (0, mD.H)(), [sD, ID] = (0, kD.l)(), uD = void 0 !== aD && (0, kD.f)();
      return (0, vD.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, vD.jsx)("div", {
          className: "CopyTextRowText",
          children: ED
        }), (0, vD.jsx)(TD.h, {
          className: "CopyTextRowButton",
          onClick: () => {
            uD ? (0, kD.i)(ED, {
              useShareSheet: !0,
              onOutcome: DD => {
                "copied" === DD && ID()
              }
            }) : (0, cD.j)(ED).then(ID, (DD => {
              console.error("Failed to copy text:", DD)
            }))
          },
          disabled: sD,
          children: sD ? nD("general:copied") : uD ? aD : nD("general:copy")
        })]
      })
    }
  },
  40308: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      DevPhoneTestOverlay: () => jD
    });
    var cD = aD(70),
      mD = aD(39729),
      kD = aD(747),
      TD = aD(707),
      vD = aD(40310),
      nD = aD(6767),
      sD = aD(1645),
      ID = aD(6806),
      uD = aD(6813),
      yD = aD(1435);
    const SD = "DevPhoneTest";

    function CD() {
      const [DD, ED] = (0, cD.useState)((() => {
        if ((0, uD.j)(window.location.hostname, (0, ID.n)())) return window.location.href;
        const DD = (0, ID.s)();
        return null !== DD ? (0, uD.u)(window.location.href, DD) : void 0
      }));
      return (0, cD.useEffect)((() => {
        if (void 0 !== DD) return;
        let aD = !0;
        return async function() {
          if ((0, kD.n)(TD.d.localDomain)) return TD.d.localDomain;
          try {
            const DD = await fetch(kD.d, {
                cache: "no-store"
              }),
              {
                addresses: ED
              } = await DD.json();
            return Array.isArray(ED) && "string" === typeof ED[0] ? ED[0] : null
          } catch (DD) {
            return console.warn("The dev server gave no LAN address for the phone link", DD), null
          }
        }().then((DD => {
          aD && ED((0, uD.n)(window.location.href, DD, (0, ID.n)()))
        })), () => {
          aD = !1
        }
      }), [DD]), DD
    }

    function FD(DD) {
      let {
        text: ED
      } = DD;
      const {
        data: aD,
        size: kD
      } = (0, cD.useMemo)((() => (0, mD.encode)(ED, {
        ecc: "M",
        border: 4
      })), [ED]), TD = aD.flatMap(((DD, ED) => DD.map(((DD, aD) => DD ? `M${aD} ${ED}h1v1h-1z` : "")))).join("");
      return (0, yD.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${kD} ${kD}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": ED,
        children: [(0, yD.jsx)("rect", {
          width: kD,
          height: kD,
          fill: "white"
        }), (0, yD.jsx)("path", {
          d: TD,
          fill: "black"
        })]
      })
    }

    function jD(DD) {
      let {
        onDismiss: ED
      } = DD;
      const aD = CD(),
        mD = (0, cD.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, nD.d)("skipped"), (0, cD.useEffect)((() => ((0, sD.v)(SD, {
        overridesPause: !0
      }), () => {
        (0, sD.s)(SD)
      })), []);
      return (0, yD.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, yD.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your", " ", (0, yD.jsx)("span", {
            "data-click-sound": "off",
            onClick: () => {
              const DD = performance.now();
              mD.current = {
                run: (0, uD.i)(mD.current.run, mD.current.at, DD),
                at: DD
              }, mD.current.run >= uD.e && ((0, ID.e)(), ED())
            },
            children: "p"
          }), "hone"]
        }), null === aD && (0, yD.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== aD && void 0 !== aD && (0, yD.jsxs)(yD.Fragment, {
          children: [(0, yD.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, yD.jsx)(FD, {
            text: aD
          }), (0, yD.jsx)(vD.d, {
            text: aD,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  39729: (DD, ED, aD) => {
    aD.d(ED, {
      encode: () => JD
    });
    var cD = (DD => (DD[DD.Border = -1] = "Border", DD[DD.Data = 0] = "Data", DD[DD.Function = 1] = "Function", DD[DD.Position = 2] = "Position", DD[DD.Timing = 3] = "Timing", DD[DD.Alignment = 4] = "Alignment", DD))(cD || {});
    const mD = [1, 0],
      kD = [2, 3],
      TD = [3, 2],
      vD = {
        L: [0, 1],
        M: mD,
        Q: kD,
        H: TD
      },
      nD = /^\d*$/,
      sD = /^[A-Z0-9 $%*+./:-]*$/,
      ID = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      uD = 1,
      yD = 40,
      SD = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      CD = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class FD {
      constructor(DD, ED, aD, cD) {
        if (this.version = DD, this.ecc = ED, DD < uD || DD > yD) throw new RangeError("Version value out of range");
        if (cD < -1 || cD > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * DD + 17;
        const mD = Array.from({
          length: this.size
        }).fill(!1);
        for (let TD = 0; TD < this.size; TD++) this.modules.push(mD.slice()), this.types.push(mD.map((() => 0)));
        this.drawFunctionPatterns();
        const kD = this.addEccAndInterleave(aD);
        if (this.drawCodewords(kD), -1 === cD) {
          let DD = 1e9;
          for (let ED = 0; ED < 8; ED++) {
            this.applyMask(ED), this.drawFormatBits(ED);
            const aD = this.getPenaltyScore();
            aD < DD && (cD = ED, DD = aD), this.applyMask(ED)
          }
        }
        this.mask = cD, this.applyMask(cD), this.drawFormatBits(cD)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(DD, ED) {
        return DD >= 0 && DD < this.size && ED >= 0 && ED < this.size && this.modules[ED][DD]
      }
      drawFunctionPatterns() {
        for (let aD = 0; aD < this.size; aD++) this.setFunctionModule(6, aD, aD % 2 === 0, cD.Timing), this.setFunctionModule(aD, 6, aD % 2 === 0, cD.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const DD = this.getAlignmentPatternPositions(),
          ED = DD.length;
        for (let aD = 0; aD < ED; aD++)
          for (let cD = 0; cD < ED; cD++) 0 === aD && 0 === cD || 0 === aD && cD === ED - 1 || aD === ED - 1 && 0 === cD || this.drawAlignmentPattern(DD[aD], DD[cD]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(DD) {
        const ED = this.ecc[1] << 3 | DD;
        let aD = ED;
        for (let mD = 0; mD < 10; mD++) aD = aD << 1 ^ 1335 * (aD >>> 9);
        const cD = 21522 ^ (ED << 10 | aD);
        for (let mD = 0; mD <= 5; mD++) this.setFunctionModule(8, mD, VD(cD, mD));
        this.setFunctionModule(8, 7, VD(cD, 6)), this.setFunctionModule(8, 8, VD(cD, 7)), this.setFunctionModule(7, 8, VD(cD, 8));
        for (let mD = 9; mD < 15; mD++) this.setFunctionModule(14 - mD, 8, VD(cD, mD));
        for (let mD = 0; mD < 8; mD++) this.setFunctionModule(this.size - 1 - mD, 8, VD(cD, mD));
        for (let mD = 8; mD < 15; mD++) this.setFunctionModule(8, this.size - 15 + mD, VD(cD, mD));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let DD = this.version;
        for (let aD = 0; aD < 12; aD++) DD = DD << 1 ^ 7973 * (DD >>> 11);
        const ED = this.version << 12 | DD;
        for (let aD = 0; aD < 18; aD++) {
          const DD = VD(ED, aD),
            cD = this.size - 11 + aD % 3,
            mD = Math.floor(aD / 3);
          this.setFunctionModule(cD, mD, DD), this.setFunctionModule(mD, cD, DD)
        }
      }
      drawFinderPattern(DD, ED) {
        for (let aD = -4; aD <= 4; aD++)
          for (let mD = -4; mD <= 4; mD++) {
            const kD = Math.max(Math.abs(mD), Math.abs(aD)),
              TD = DD + mD,
              vD = ED + aD;
            TD >= 0 && TD < this.size && vD >= 0 && vD < this.size && this.setFunctionModule(TD, vD, 2 !== kD && 4 !== kD, cD.Position)
          }
      }
      drawAlignmentPattern(DD, ED) {
        for (let aD = -2; aD <= 2; aD++)
          for (let mD = -2; mD <= 2; mD++) this.setFunctionModule(DD + mD, ED + aD, 1 !== Math.max(Math.abs(mD), Math.abs(aD)), cD.Alignment)
      }
      setFunctionModule(DD, ED, aD) {
        let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cD.Function;
        this.modules[ED][DD] = aD, this.types[ED][DD] = mD
      }
      addEccAndInterleave(DD) {
        const ED = this.version,
          aD = this.ecc;
        if (DD.length !== rD(ED, aD)) throw new RangeError("Invalid argument");
        const cD = CD[aD[0]][ED],
          mD = SD[aD[0]][ED],
          kD = Math.floor(QD(ED) / 8),
          TD = cD - kD % cD,
          vD = Math.floor(kD / cD),
          nD = [],
          sD = function(DD) {
            if (DD < 1 || DD > 255) throw new RangeError("Degree out of range");
            const ED = [];
            for (let cD = 0; cD < DD - 1; cD++) ED.push(0);
            ED.push(1);
            let aD = 1;
            for (let cD = 0; cD < DD; cD++) {
              for (let DD = 0; DD < ED.length; DD++) ED[DD] = BD(ED[DD], aD), DD + 1 < ED.length && (ED[DD] ^= ED[DD + 1]);
              aD = BD(aD, 2)
            }
            return ED
          }(mD);
        for (let uD = 0, yD = 0; uD < cD; uD++) {
          const ED = DD.slice(yD, yD + vD - mD + (uD < TD ? 0 : 1));
          yD += ED.length;
          const aD = qD(ED, sD);
          uD < TD && ED.push(0), nD.push(ED.concat(aD))
        }
        const ID = [];
        for (let uD = 0; uD < nD[0].length; uD++) nD.forEach(((DD, ED) => {
          (uD !== vD - mD || ED >= TD) && ID.push(DD[uD])
        }));
        return ID
      }
      drawCodewords(DD) {
        if (DD.length !== Math.floor(QD(this.version) / 8)) throw new RangeError("Invalid argument");
        let ED = 0;
        for (let aD = this.size - 1; aD >= 1; aD -= 2) {
          6 === aD && (aD = 5);
          for (let cD = 0; cD < this.size; cD++)
            for (let mD = 0; mD < 2; mD++) {
              const kD = aD - mD,
                TD = 0 === (aD + 1 & 2) ? this.size - 1 - cD : cD;
              !this.types[TD][kD] && ED < 8 * DD.length && (this.modules[TD][kD] = VD(DD[ED >>> 3], 7 - (7 & ED)), ED++)
            }
        }
      }
      applyMask(DD) {
        if (DD < 0 || DD > 7) throw new RangeError("Mask value out of range");
        for (let ED = 0; ED < this.size; ED++)
          for (let aD = 0; aD < this.size; aD++) {
            let cD;
            switch (DD) {
              case 0:
                cD = (aD + ED) % 2 === 0;
                break;
              case 1:
                cD = ED % 2 === 0;
                break;
              case 2:
                cD = aD % 3 === 0;
                break;
              case 3:
                cD = (aD + ED) % 3 === 0;
                break;
              case 4:
                cD = (Math.floor(aD / 3) + Math.floor(ED / 2)) % 2 === 0;
                break;
              case 5:
                cD = aD * ED % 2 + aD * ED % 3 === 0;
                break;
              case 6:
                cD = (aD * ED % 2 + aD * ED % 3) % 2 === 0;
                break;
              case 7:
                cD = ((aD + ED) % 2 + aD * ED % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[ED][aD] && cD && (this.modules[ED][aD] = !this.modules[ED][aD])
          }
      }
      getPenaltyScore() {
        let DD = 0;
        for (let cD = 0; cD < this.size; cD++) {
          let ED = !1,
            aD = 0;
          const mD = [0, 0, 0, 0, 0, 0, 0];
          for (let kD = 0; kD < this.size; kD++) this.modules[cD][kD] === ED ? (aD++, 5 === aD ? DD += 3 : aD > 5 && DD++) : (this.finderPenaltyAddHistory(aD, mD), ED || (DD += 40 * this.finderPenaltyCountPatterns(mD)), ED = this.modules[cD][kD], aD = 1);
          DD += 40 * this.finderPenaltyTerminateAndCount(ED, aD, mD)
        }
        for (let cD = 0; cD < this.size; cD++) {
          let ED = !1,
            aD = 0;
          const mD = [0, 0, 0, 0, 0, 0, 0];
          for (let kD = 0; kD < this.size; kD++) this.modules[kD][cD] === ED ? (aD++, 5 === aD ? DD += 3 : aD > 5 && DD++) : (this.finderPenaltyAddHistory(aD, mD), ED || (DD += 40 * this.finderPenaltyCountPatterns(mD)), ED = this.modules[kD][cD], aD = 1);
          DD += 40 * this.finderPenaltyTerminateAndCount(ED, aD, mD)
        }
        for (let cD = 0; cD < this.size - 1; cD++)
          for (let ED = 0; ED < this.size - 1; ED++) {
            const aD = this.modules[cD][ED];
            aD === this.modules[cD][ED + 1] && aD === this.modules[cD + 1][ED] && aD === this.modules[cD + 1][ED + 1] && (DD += 3)
          }
        let ED = 0;
        for (const cD of this.modules) ED = cD.reduce(((DD, ED) => DD + (ED ? 1 : 0)), ED);
        const aD = this.size * this.size;
        return DD += 10 * (Math.ceil(Math.abs(20 * ED - 10 * aD) / aD) - 1), DD
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const DD = Math.floor(this.version / 7) + 2,
            ED = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * DD - 2)),
            aD = [6];
          for (let cD = this.size - 7; aD.length < DD; cD -= ED) aD.splice(1, 0, cD);
          return aD
        }
      }
      finderPenaltyCountPatterns(DD) {
        const ED = DD[1],
          aD = ED > 0 && DD[2] === ED && DD[3] === 3 * ED && DD[4] === ED && DD[5] === ED;
        return (aD && DD[0] >= 4 * ED && DD[6] >= ED ? 1 : 0) + (aD && DD[6] >= 4 * ED && DD[0] >= ED ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(DD, ED, aD) {
        return DD && (this.finderPenaltyAddHistory(ED, aD), ED = 0), ED += this.size, this.finderPenaltyAddHistory(ED, aD), this.finderPenaltyCountPatterns(aD)
      }
      finderPenaltyAddHistory(DD, ED) {
        0 === ED[0] && (DD += this.size), ED.pop(), ED.unshift(DD)
      }
    }

    function jD(DD, ED, aD) {
      if (ED < 0 || ED > 31 || DD >>> ED !== 0) throw new RangeError("Value out of range");
      for (let cD = ED - 1; cD >= 0; cD--) aD.push(DD >>> cD & 1)
    }

    function VD(DD, ED) {
      return 0 !== (DD >>> ED & 1)
    }
    class eD {
      constructor(DD, ED, aD) {
        if (this.mode = DD, this.numChars = ED, this.bitData = aD, ED < 0) throw new RangeError("Invalid argument");
        this.bitData = aD.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const bD = [1, 10, 12, 14],
      WD = [2, 9, 11, 13],
      wD = [4, 8, 16, 16];

    function MD(DD, ED) {
      return DD[Math.floor((ED + 7) / 17) + 1]
    }

    function AD(DD) {
      const ED = [];
      for (const aD of DD) jD(aD, 8, ED);
      return new eD(wD, DD.length, ED)
    }

    function PD(DD) {
      if (!GD(DD)) throw new RangeError("String contains non-numeric characters");
      const ED = [];
      for (let aD = 0; aD < DD.length;) {
        const cD = Math.min(DD.length - aD, 3);
        jD(Number.parseInt(DD.substring(aD, aD + cD), 10), 3 * cD + 1, ED), aD += cD
      }
      return new eD(bD, DD.length, ED)
    }

    function ND(DD) {
      if (!tD(DD)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const ED = [];
      let aD;
      for (aD = 0; aD + 2 <= DD.length; aD += 2) {
        let cD = 45 * ID.indexOf(DD.charAt(aD));
        cD += ID.indexOf(DD.charAt(aD + 1)), jD(cD, 11, ED)
      }
      return aD < DD.length && jD(ID.indexOf(DD.charAt(aD)), 6, ED), new eD(WD, DD.length, ED)
    }

    function GD(DD) {
      return nD.test(DD)
    }

    function tD(DD) {
      return sD.test(DD)
    }

    function KD(DD, ED) {
      let aD = 0;
      for (const cD of DD) {
        const DD = MD(cD.mode, ED);
        if (cD.numChars >= 1 << DD) return Number.POSITIVE_INFINITY;
        aD += 4 + DD + cD.bitData.length
      }
      return aD
    }

    function HD(DD) {
      DD = encodeURI(DD);
      const ED = [];
      for (let aD = 0; aD < DD.length; aD++) "%" !== DD.charAt(aD) ? ED.push(DD.charCodeAt(aD)) : (ED.push(Number.parseInt(DD.substring(aD + 1, aD + 3), 16)), aD += 2);
      return ED
    }

    function QD(DD) {
      if (DD < uD || DD > yD) throw new RangeError("Version number out of range");
      let ED = (16 * DD + 128) * DD + 64;
      if (DD >= 2) {
        const aD = Math.floor(DD / 7) + 2;
        ED -= (25 * aD - 10) * aD - 55, DD >= 7 && (ED -= 36)
      }
      return ED
    }

    function rD(DD, ED) {
      return Math.floor(QD(DD) / 8) - SD[ED[0]][DD] * CD[ED[0]][DD]
    }

    function qD(DD, ED) {
      const aD = ED.map((DD => 0));
      for (const cD of DD) {
        const DD = cD ^ aD.shift();
        aD.push(0), ED.forEach(((ED, cD) => aD[cD] ^= BD(ED, DD)))
      }
      return aD
    }

    function BD(DD, ED) {
      if (DD >>> 8 !== 0 || ED >>> 8 !== 0) throw new RangeError("Byte out of range");
      let aD = 0;
      for (let cD = 7; cD >= 0; cD--) aD = aD << 1 ^ 285 * (aD >>> 7), aD ^= (ED >>> cD & 1) * DD;
      return aD
    }

    function JD(DD, ED) {
      const {
        ecc: aD = "L",
        boostEcc: nD = !1,
        minVersion: sD = 1,
        maxVersion: ID = 40,
        maskPattern: SD = -1,
        border: CD = 1
      } = ED || {}, VD = "string" === typeof DD ? "" === (eD = DD) ? [] : GD(eD) ? [PD(eD)] : tD(eD) ? [ND(eD)] : [AD(HD(eD))] : Array.isArray(DD) ? [AD(DD)] : void 0;
      var eD;
      if (!VD) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof DD);
      const bD = function(DD, ED) {
          let aD, cD, vD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            nD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            ID = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(uD <= vD && vD <= nD && nD <= yD) || sD < -1 || sD > 7) throw new RangeError("Invalid value");
          for (aD = vD;; aD++) {
            const mD = 8 * rD(aD, ED),
              kD = KD(DD, aD);
            if (kD <= mD) {
              cD = kD;
              break
            }
            if (aD >= nD) throw new RangeError("Data too long")
          }
          for (const uD of [mD, kD, TD]) ID && cD <= 8 * rD(aD, uD) && (ED = uD);
          const SD = [];
          for (const mD of DD) {
            jD(mD.mode[0], 4, SD), jD(mD.numChars, MD(mD.mode, aD), SD);
            for (const DD of mD.getData()) SD.push(DD)
          }
          const CD = 8 * rD(aD, ED);
          jD(0, Math.min(4, CD - SD.length), SD), jD(0, (8 - SD.length % 8) % 8, SD);
          for (let mD = 236; SD.length < CD; mD ^= 253) jD(mD, 8, SD);
          const VD = Array.from({
            length: Math.ceil(SD.length / 8)
          }, (() => 0));
          return SD.forEach(((DD, ED) => VD[ED >>> 3] |= DD << 7 - (7 & ED))), new FD(aD, ED, VD, sD)
        }(VD, vD[aD], sD, ID, SD, nD),
        WD = function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!ED) return DD;
          const {
            size: aD
          } = DD, mD = aD + 2 * ED;
          DD.size = mD, DD.data.forEach((DD => {
            for (let aD = 0; aD < ED; aD++) DD.unshift(!1), DD.push(!1)
          }));
          for (let cD = 0; cD < ED; cD++) DD.data.unshift(Array.from({
            length: mD
          }, (DD => !1))), DD.data.push(Array.from({
            length: mD
          }, (DD => !1)));
          const kD = cD.Border;
          DD.types.forEach((DD => {
            for (let aD = 0; aD < ED; aD++) DD.unshift(kD), DD.push(kD)
          }));
          for (let cD = 0; cD < ED; cD++) DD.types.unshift(Array.from({
            length: mD
          }, (DD => kD))), DD.types.push(Array.from({
            length: mD
          }, (DD => kD)));
          return DD
        }({
          version: bD.version,
          maskPattern: bD.mask,
          size: bD.size,
          data: bD.modules,
          types: bD.types
        }, CD);
      return ED?.invert && (WD.data = WD.data.map((DD => DD.map((DD => !DD))))), ED?.onEncoded?.(WD), WD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);