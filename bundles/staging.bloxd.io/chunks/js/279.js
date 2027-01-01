export const id = 279;
export const ids = [278, 279];
export const modules = {
  40272: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC
    });
    var IC = zC(5159),
      wC = zC(1598),
      cC = zC(5155),
      gC = zC(1992),
      yC = zC(1449);

    function kC(CC) {
      let {
        text: FC,
        shareLabel: zC
      } = CC;
      const {
        t: kC
      } = (0, wC.D)(), [GC, vC] = (0, cC.h)(), pC = void 0 !== zC && (0, cC.e)();
      return (0, yC.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, yC.jsx)("div", {
          className: "CopyTextRowText",
          children: FC
        }), (0, yC.jsx)(gC.h, {
          className: "CopyTextRowButton",
          onClick: () => {
            pC ? (0, cC.g)(FC, {
              useShareSheet: !0,
              onOutcome: CC => {
                "copied" === CC && vC()
              }
            }) : (0, IC.k)(FC).then(vC, (CC => {
              console.error("Failed to copy text:", CC)
            }))
          },
          disabled: GC,
          children: GC ? kC("general:copied") : pC ? zC : kC("general:copy")
        })]
      })
    }
  },
  40269: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      DevPhoneTestOverlay: () => JC
    });
    var IC = zC(81),
      wC = zC(39677),
      cC = zC(850),
      gC = zC(788),
      yC = zC(40272),
      kC = zC(4870),
      GC = zC(1694),
      vC = zC(6936),
      pC = zC(6945),
      nC = zC(1449);
    const MC = "DevPhoneTest";
    async function NC() {
      if ((0, cC.j)(gC.b.localDomain)) return gC.b.localDomain;
      try {
        const CC = await fetch(cC.c, {
            cache: "no-store"
          }),
          {
            addresses: FC
          } = await CC.json();
        return Array.isArray(FC) && "string" === typeof FC[0] ? FC[0] : null
      } catch (CC) {
        return console.warn("The dev server gave no LAN address for the phone link", CC), null
      }
    }

    function iC() {
      const [CC, FC] = (0, IC.useState)((() => {
        if ((0, pC.j)(window.location.hostname, (0, vC.o)())) return window.location.href;
        const CC = (0, vC.u)();
        return null !== CC ? (0, pC.q)(window.location.href, CC) : void 0
      }));
      return (0, IC.useEffect)((() => {
        if (void 0 !== CC) return;
        let zC = !0;
        return NC().then((CC => {
          zC && FC((0, pC.n)(window.location.href, CC, (0, vC.o)()))
        })), () => {
          zC = !1
        }
      }), [CC]), CC
    }

    function tC(CC) {
      let {
        text: FC
      } = CC;
      const {
        data: zC,
        size: cC
      } = (0, IC.useMemo)((() => (0, wC.encode)(FC, {
        ecc: "M",
        border: 4
      })), [FC]), gC = zC.flatMap(((CC, FC) => CC.map(((CC, zC) => CC ? `M${zC} ${FC}h1v1h-1z` : "")))).join("");
      return (0, nC.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${cC} ${cC}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": FC,
        children: [(0, nC.jsx)("rect", {
          width: cC,
          height: cC,
          fill: "white"
        }), (0, nC.jsx)("path", {
          d: gC,
          fill: "black"
        })]
      })
    }

    function JC(CC) {
      let {
        onDismiss: FC
      } = CC;
      const zC = iC(),
        wC = (0, IC.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, kC.l)("skipped"), (0, IC.useEffect)((() => ((0, GC.v)(MC, {
        overridesPause: !0
      }), () => {
        (0, GC.t)(MC)
      })), []);
      return (0, nC.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, nC.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your", " ", (0, nC.jsx)("span", {
            "data-click-sound": "off",
            onClick: () => {
              const CC = performance.now();
              wC.current = {
                run: (0, pC.g)(wC.current.run, wC.current.at, CC),
                at: CC
              }, wC.current.run >= pC.b && ((0, vC.b)(), FC())
            },
            children: "p"
          }), "hone"]
        }), null === zC && (0, nC.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== zC && void 0 !== zC && (0, nC.jsxs)(nC.Fragment, {
          children: [(0, nC.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, nC.jsx)(tC, {
            text: zC
          }), (0, nC.jsx)(yC.c, {
            text: zC,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  39677: (CC, FC, zC) => {
    zC.d(FC, {
      encode: () => dC
    });
    var IC = (CC => (CC[CC.Border = -1] = "Border", CC[CC.Data = 0] = "Data", CC[CC.Function = 1] = "Function", CC[CC.Position = 2] = "Position", CC[CC.Timing = 3] = "Timing", CC[CC.Alignment = 4] = "Alignment", CC))(IC || {});
    const wC = [1, 0],
      cC = [2, 3],
      gC = [3, 2],
      yC = {
        L: [0, 1],
        M: wC,
        Q: cC,
        H: gC
      },
      kC = /^\d*$/,
      GC = /^[A-Z0-9 $%*+./:-]*$/,
      vC = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      pC = 1,
      nC = 40,
      MC = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      NC = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class iC {
      constructor(CC, FC, zC, IC) {
        if (this.version = CC, this.ecc = FC, CC < pC || CC > nC) throw new RangeError("Version value out of range");
        if (IC < -1 || IC > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * CC + 17;
        const wC = Array.from({
          length: this.size
        }).fill(!1);
        for (let gC = 0; gC < this.size; gC++) this.modules.push(wC.slice()), this.types.push(wC.map((() => 0)));
        this.drawFunctionPatterns();
        const cC = this.addEccAndInterleave(zC);
        if (this.drawCodewords(cC), -1 === IC) {
          let CC = 1e9;
          for (let FC = 0; FC < 8; FC++) {
            this.applyMask(FC), this.drawFormatBits(FC);
            const zC = this.getPenaltyScore();
            zC < CC && (IC = FC, CC = zC), this.applyMask(FC)
          }
        }
        this.mask = IC, this.applyMask(IC), this.drawFormatBits(IC)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(CC, FC) {
        return CC >= 0 && CC < this.size && FC >= 0 && FC < this.size && this.modules[FC][CC]
      }
      drawFunctionPatterns() {
        for (let zC = 0; zC < this.size; zC++) this.setFunctionModule(6, zC, zC % 2 === 0, IC.Timing), this.setFunctionModule(zC, 6, zC % 2 === 0, IC.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const CC = this.getAlignmentPatternPositions(),
          FC = CC.length;
        for (let zC = 0; zC < FC; zC++)
          for (let IC = 0; IC < FC; IC++) 0 === zC && 0 === IC || 0 === zC && IC === FC - 1 || zC === FC - 1 && 0 === IC || this.drawAlignmentPattern(CC[zC], CC[IC]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(CC) {
        const FC = this.ecc[1] << 3 | CC;
        let zC = FC;
        for (let wC = 0; wC < 10; wC++) zC = zC << 1 ^ 1335 * (zC >>> 9);
        const IC = 21522 ^ (FC << 10 | zC);
        for (let wC = 0; wC <= 5; wC++) this.setFunctionModule(8, wC, JC(IC, wC));
        this.setFunctionModule(8, 7, JC(IC, 6)), this.setFunctionModule(8, 8, JC(IC, 7)), this.setFunctionModule(7, 8, JC(IC, 8));
        for (let wC = 9; wC < 15; wC++) this.setFunctionModule(14 - wC, 8, JC(IC, wC));
        for (let wC = 0; wC < 8; wC++) this.setFunctionModule(this.size - 1 - wC, 8, JC(IC, wC));
        for (let wC = 8; wC < 15; wC++) this.setFunctionModule(8, this.size - 15 + wC, JC(IC, wC));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let CC = this.version;
        for (let zC = 0; zC < 12; zC++) CC = CC << 1 ^ 7973 * (CC >>> 11);
        const FC = this.version << 12 | CC;
        for (let zC = 0; zC < 18; zC++) {
          const CC = JC(FC, zC),
            IC = this.size - 11 + zC % 3,
            wC = Math.floor(zC / 3);
          this.setFunctionModule(IC, wC, CC), this.setFunctionModule(wC, IC, CC)
        }
      }
      drawFinderPattern(CC, FC) {
        for (let zC = -4; zC <= 4; zC++)
          for (let wC = -4; wC <= 4; wC++) {
            const cC = Math.max(Math.abs(wC), Math.abs(zC)),
              gC = CC + wC,
              yC = FC + zC;
            gC >= 0 && gC < this.size && yC >= 0 && yC < this.size && this.setFunctionModule(gC, yC, 2 !== cC && 4 !== cC, IC.Position)
          }
      }
      drawAlignmentPattern(CC, FC) {
        for (let zC = -2; zC <= 2; zC++)
          for (let wC = -2; wC <= 2; wC++) this.setFunctionModule(CC + wC, FC + zC, 1 !== Math.max(Math.abs(wC), Math.abs(zC)), IC.Alignment)
      }
      setFunctionModule(CC, FC, zC) {
        let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : IC.Function;
        this.modules[FC][CC] = zC, this.types[FC][CC] = wC
      }
      addEccAndInterleave(CC) {
        const FC = this.version,
          zC = this.ecc;
        if (CC.length !== EC(FC, zC)) throw new RangeError("Invalid argument");
        const IC = NC[zC[0]][FC],
          wC = MC[zC[0]][FC],
          cC = Math.floor(ZC(FC) / 8),
          gC = IC - cC % IC,
          yC = Math.floor(cC / IC),
          kC = [],
          GC = QC(wC);
        for (let pC = 0, nC = 0; pC < IC; pC++) {
          const FC = CC.slice(nC, nC + yC - wC + (pC < gC ? 0 : 1));
          nC += FC.length;
          const zC = DC(FC, GC);
          pC < gC && FC.push(0), kC.push(FC.concat(zC))
        }
        const vC = [];
        for (let pC = 0; pC < kC[0].length; pC++) kC.forEach(((CC, FC) => {
          (pC !== yC - wC || FC >= gC) && vC.push(CC[pC])
        }));
        return vC
      }
      drawCodewords(CC) {
        if (CC.length !== Math.floor(ZC(this.version) / 8)) throw new RangeError("Invalid argument");
        let FC = 0;
        for (let zC = this.size - 1; zC >= 1; zC -= 2) {
          6 === zC && (zC = 5);
          for (let IC = 0; IC < this.size; IC++)
            for (let wC = 0; wC < 2; wC++) {
              const cC = zC - wC,
                gC = 0 === (zC + 1 & 2) ? this.size - 1 - IC : IC;
              !this.types[gC][cC] && FC < 8 * CC.length && (this.modules[gC][cC] = JC(CC[FC >>> 3], 7 - (7 & FC)), FC++)
            }
        }
      }
      applyMask(CC) {
        if (CC < 0 || CC > 7) throw new RangeError("Mask value out of range");
        for (let FC = 0; FC < this.size; FC++)
          for (let zC = 0; zC < this.size; zC++) {
            let IC;
            switch (CC) {
              case 0:
                IC = (zC + FC) % 2 === 0;
                break;
              case 1:
                IC = FC % 2 === 0;
                break;
              case 2:
                IC = zC % 3 === 0;
                break;
              case 3:
                IC = (zC + FC) % 3 === 0;
                break;
              case 4:
                IC = (Math.floor(zC / 3) + Math.floor(FC / 2)) % 2 === 0;
                break;
              case 5:
                IC = zC * FC % 2 + zC * FC % 3 === 0;
                break;
              case 6:
                IC = (zC * FC % 2 + zC * FC % 3) % 2 === 0;
                break;
              case 7:
                IC = ((zC + FC) % 2 + zC * FC % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[FC][zC] && IC && (this.modules[FC][zC] = !this.modules[FC][zC])
          }
      }
      getPenaltyScore() {
        let CC = 0;
        for (let IC = 0; IC < this.size; IC++) {
          let FC = !1,
            zC = 0;
          const wC = [0, 0, 0, 0, 0, 0, 0];
          for (let cC = 0; cC < this.size; cC++) this.modules[IC][cC] === FC ? (zC++, 5 === zC ? CC += 3 : zC > 5 && CC++) : (this.finderPenaltyAddHistory(zC, wC), FC || (CC += 40 * this.finderPenaltyCountPatterns(wC)), FC = this.modules[IC][cC], zC = 1);
          CC += 40 * this.finderPenaltyTerminateAndCount(FC, zC, wC)
        }
        for (let IC = 0; IC < this.size; IC++) {
          let FC = !1,
            zC = 0;
          const wC = [0, 0, 0, 0, 0, 0, 0];
          for (let cC = 0; cC < this.size; cC++) this.modules[cC][IC] === FC ? (zC++, 5 === zC ? CC += 3 : zC > 5 && CC++) : (this.finderPenaltyAddHistory(zC, wC), FC || (CC += 40 * this.finderPenaltyCountPatterns(wC)), FC = this.modules[cC][IC], zC = 1);
          CC += 40 * this.finderPenaltyTerminateAndCount(FC, zC, wC)
        }
        for (let IC = 0; IC < this.size - 1; IC++)
          for (let FC = 0; FC < this.size - 1; FC++) {
            const zC = this.modules[IC][FC];
            zC === this.modules[IC][FC + 1] && zC === this.modules[IC + 1][FC] && zC === this.modules[IC + 1][FC + 1] && (CC += 3)
          }
        let FC = 0;
        for (const IC of this.modules) FC = IC.reduce(((CC, FC) => CC + (FC ? 1 : 0)), FC);
        const zC = this.size * this.size;
        return CC += 10 * (Math.ceil(Math.abs(20 * FC - 10 * zC) / zC) - 1), CC
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const CC = Math.floor(this.version / 7) + 2,
            FC = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * CC - 2)),
            zC = [6];
          for (let IC = this.size - 7; zC.length < CC; IC -= FC) zC.splice(1, 0, IC);
          return zC
        }
      }
      finderPenaltyCountPatterns(CC) {
        const FC = CC[1],
          zC = FC > 0 && CC[2] === FC && CC[3] === 3 * FC && CC[4] === FC && CC[5] === FC;
        return (zC && CC[0] >= 4 * FC && CC[6] >= FC ? 1 : 0) + (zC && CC[6] >= 4 * FC && CC[0] >= FC ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(CC, FC, zC) {
        return CC && (this.finderPenaltyAddHistory(FC, zC), FC = 0), FC += this.size, this.finderPenaltyAddHistory(FC, zC), this.finderPenaltyCountPatterns(zC)
      }
      finderPenaltyAddHistory(CC, FC) {
        0 === FC[0] && (CC += this.size), FC.pop(), FC.unshift(CC)
      }
    }

    function tC(CC, FC, zC) {
      if (FC < 0 || FC > 31 || CC >>> FC !== 0) throw new RangeError("Value out of range");
      for (let IC = FC - 1; IC >= 0; IC--) zC.push(CC >>> IC & 1)
    }

    function JC(CC, FC) {
      return 0 !== (CC >>> FC & 1)
    }
    class fC {
      constructor(CC, FC, zC) {
        if (this.mode = CC, this.numChars = FC, this.bitData = zC, FC < 0) throw new RangeError("Invalid argument");
        this.bitData = zC.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const UC = [1, 10, 12, 14],
      SC = [2, 9, 11, 13],
      PC = [4, 8, 16, 16];

    function WC(CC, FC) {
      return CC[Math.floor((FC + 7) / 17) + 1]
    }

    function VC(CC) {
      const FC = [];
      for (const zC of CC) tC(zC, 8, FC);
      return new fC(PC, CC.length, FC)
    }

    function aC(CC) {
      if (!RC(CC)) throw new RangeError("String contains non-numeric characters");
      const FC = [];
      for (let zC = 0; zC < CC.length;) {
        const IC = Math.min(CC.length - zC, 3);
        tC(Number.parseInt(CC.substring(zC, zC + IC), 10), 3 * IC + 1, FC), zC += IC
      }
      return new fC(UC, CC.length, FC)
    }

    function HC(CC) {
      if (!OC(CC)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const FC = [];
      let zC;
      for (zC = 0; zC + 2 <= CC.length; zC += 2) {
        let IC = 45 * vC.indexOf(CC.charAt(zC));
        IC += vC.indexOf(CC.charAt(zC + 1)), tC(IC, 11, FC)
      }
      return zC < CC.length && tC(vC.indexOf(CC.charAt(zC)), 6, FC), new fC(SC, CC.length, FC)
    }

    function RC(CC) {
      return kC.test(CC)
    }

    function OC(CC) {
      return GC.test(CC)
    }

    function bC(CC, FC) {
      let zC = 0;
      for (const IC of CC) {
        const CC = WC(IC.mode, FC);
        if (IC.numChars >= 1 << CC) return Number.POSITIVE_INFINITY;
        zC += 4 + CC + IC.bitData.length
      }
      return zC
    }

    function xC(CC) {
      CC = encodeURI(CC);
      const FC = [];
      for (let zC = 0; zC < CC.length; zC++) "%" !== CC.charAt(zC) ? FC.push(CC.charCodeAt(zC)) : (FC.push(Number.parseInt(CC.substring(zC + 1, zC + 3), 16)), zC += 2);
      return FC
    }

    function ZC(CC) {
      if (CC < pC || CC > nC) throw new RangeError("Version number out of range");
      let FC = (16 * CC + 128) * CC + 64;
      if (CC >= 2) {
        const zC = Math.floor(CC / 7) + 2;
        FC -= (25 * zC - 10) * zC - 55, CC >= 7 && (FC -= 36)
      }
      return FC
    }

    function EC(CC, FC) {
      return Math.floor(ZC(CC) / 8) - MC[FC[0]][CC] * NC[FC[0]][CC]
    }

    function QC(CC) {
      if (CC < 1 || CC > 255) throw new RangeError("Degree out of range");
      const FC = [];
      for (let IC = 0; IC < CC - 1; IC++) FC.push(0);
      FC.push(1);
      let zC = 1;
      for (let IC = 0; IC < CC; IC++) {
        for (let CC = 0; CC < FC.length; CC++) FC[CC] = uC(FC[CC], zC), CC + 1 < FC.length && (FC[CC] ^= FC[CC + 1]);
        zC = uC(zC, 2)
      }
      return FC
    }

    function DC(CC, FC) {
      const zC = FC.map((CC => 0));
      for (const IC of CC) {
        const CC = IC ^ zC.shift();
        zC.push(0), FC.forEach(((FC, IC) => zC[IC] ^= uC(FC, CC)))
      }
      return zC
    }

    function uC(CC, FC) {
      if (CC >>> 8 !== 0 || FC >>> 8 !== 0) throw new RangeError("Byte out of range");
      let zC = 0;
      for (let IC = 7; IC >= 0; IC--) zC = zC << 1 ^ 285 * (zC >>> 7), zC ^= (FC >>> IC & 1) * CC;
      return zC
    }

    function qC(CC, FC) {
      let zC, IC, yC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
        kC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
        GC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
        vC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      if (!(pC <= yC && yC <= kC && kC <= nC) || GC < -1 || GC > 7) throw new RangeError("Invalid value");
      for (zC = yC;; zC++) {
        const wC = 8 * EC(zC, FC),
          cC = bC(CC, zC);
        if (cC <= wC) {
          IC = cC;
          break
        }
        if (zC >= kC) throw new RangeError("Data too long")
      }
      for (const pC of [wC, cC, gC]) vC && IC <= 8 * EC(zC, pC) && (FC = pC);
      const MC = [];
      for (const wC of CC) {
        tC(wC.mode[0], 4, MC), tC(wC.numChars, WC(wC.mode, zC), MC);
        for (const CC of wC.getData()) MC.push(CC)
      }
      const NC = 8 * EC(zC, FC);
      tC(0, Math.min(4, NC - MC.length), MC), tC(0, (8 - MC.length % 8) % 8, MC);
      for (let wC = 236; MC.length < NC; wC ^= 253) tC(wC, 8, MC);
      const JC = Array.from({
        length: Math.ceil(MC.length / 8)
      }, (() => 0));
      return MC.forEach(((CC, FC) => JC[FC >>> 3] |= CC << 7 - (7 & FC))), new iC(zC, FC, JC, GC)
    }

    function dC(CC, FC) {
      const {
        ecc: zC = "L",
        boostEcc: IC = !1,
        minVersion: wC = 1,
        maxVersion: cC = 40,
        maskPattern: gC = -1,
        border: kC = 1
      } = FC || {}, GC = "string" === typeof CC ? "" === (vC = CC) ? [] : RC(vC) ? [aC(vC)] : OC(vC) ? [HC(vC)] : [VC(xC(vC))] : Array.isArray(CC) ? [VC(CC)] : void 0;
      var vC;
      if (!GC) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof CC);
      const pC = qC(GC, yC[zC], wC, cC, gC, IC),
        nC = hC({
          version: pC.version,
          maskPattern: pC.mask,
          size: pC.size,
          data: pC.modules,
          types: pC.types
        }, kC);
      return FC?.invert && (nC.data = nC.data.map((CC => CC.map((CC => !CC))))), FC?.onEncoded?.(nC), nC
    }

    function hC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!FC) return CC;
      const {
        size: zC
      } = CC, wC = zC + 2 * FC;
      CC.size = wC, CC.data.forEach((CC => {
        for (let zC = 0; zC < FC; zC++) CC.unshift(!1), CC.push(!1)
      }));
      for (let IC = 0; IC < FC; IC++) CC.data.unshift(Array.from({
        length: wC
      }, (CC => !1))), CC.data.push(Array.from({
        length: wC
      }, (CC => !1)));
      const cC = IC.Border;
      CC.types.forEach((CC => {
        for (let zC = 0; zC < FC; zC++) CC.unshift(cC), CC.push(cC)
      }));
      for (let IC = 0; IC < FC; IC++) CC.types.unshift(Array.from({
        length: wC
      }, (CC => cC))), CC.types.push(Array.from({
        length: wC
      }, (CC => cC)));
      return CC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);