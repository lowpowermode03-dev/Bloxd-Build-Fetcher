export const id = 274;
export const ids = [273, 274];
export const modules = {
  39697: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ
    });
    var aZ = QZ(5822),
      sZ = QZ(1509),
      GZ = QZ(5876),
      pZ = QZ(1909),
      yZ = QZ(1395);

    function rZ(ZZ) {
      let {
        text: fZ,
        shareLabel: QZ
      } = ZZ;
      const {
        t: rZ
      } = (0, sZ.J)(), [NZ, gZ] = (0, GZ.l)(), IZ = void 0 !== QZ && (0, GZ.e)();
      return (0, yZ.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, yZ.jsx)("div", {
          className: "CopyTextRowText",
          children: fZ
        }), (0, yZ.jsx)(pZ.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            IZ ? (0, GZ.h)(fZ, {
              useShareSheet: !0,
              onOutcome: ZZ => {
                "copied" === ZZ && gZ()
              }
            }) : (0, aZ.h)(fZ).then(gZ, (ZZ => {
              console.error("Failed to copy text:", ZZ)
            }))
          },
          disabled: NZ,
          children: NZ ? rZ("general:copied") : IZ ? QZ : rZ("general:copy")
        })]
      })
    }
  },
  40054: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      DevPhoneTestOverlay: () => qZ
    });
    var aZ = QZ(74),
      sZ = QZ(39488),
      GZ = QZ(867),
      pZ = QZ(736),
      yZ = QZ(39697),
      rZ = QZ(6494),
      NZ = QZ(1608),
      gZ = QZ(6542),
      IZ = QZ(6546),
      CZ = QZ(1395);
    const KZ = "DevPhoneTest";

    function vZ() {
      const [ZZ, fZ] = (0, aZ.useState)((() => {
        if ((0, IZ.k)(window.location.hostname, (0, gZ.j)())) return window.location.href;
        const ZZ = (0, gZ.p)();
        return null !== ZZ ? (0, IZ.q)(window.location.href, ZZ) : void 0
      }));
      return (0, aZ.useEffect)((() => {
        if (void 0 !== ZZ) return;
        let QZ = !0;
        return async function() {
          if ((0, GZ.h)(pZ.c.localDomain)) return pZ.c.localDomain;
          try {
            const ZZ = await fetch(GZ.b, {
                cache: "no-store"
              }),
              {
                addresses: fZ
              } = await ZZ.json();
            return Array.isArray(fZ) && "string" === typeof fZ[0] ? fZ[0] : null
          } catch (ZZ) {
            return console.warn("The dev server gave no LAN address for the phone link", ZZ), null
          }
        }().then((ZZ => {
          QZ && fZ((0, IZ.l)(window.location.href, ZZ, (0, gZ.j)()))
        })), () => {
          QZ = !1
        }
      }), [ZZ]), ZZ
    }

    function uZ(ZZ) {
      let {
        text: fZ
      } = ZZ;
      const {
        data: QZ,
        size: GZ
      } = (0, aZ.useMemo)((() => (0, sZ.encode)(fZ, {
        ecc: "M",
        border: 4
      })), [fZ]), pZ = QZ.flatMap(((ZZ, fZ) => ZZ.map(((ZZ, QZ) => ZZ ? `M${QZ} ${fZ}h1v1h-1z` : "")))).join("");
      return (0, CZ.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${GZ} ${GZ}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": fZ,
        children: [(0, CZ.jsx)("rect", {
          width: GZ,
          height: GZ,
          fill: "white"
        }), (0, CZ.jsx)("path", {
          d: pZ,
          fill: "black"
        })]
      })
    }

    function qZ(ZZ) {
      let {
        onDismiss: fZ
      } = ZZ;
      const QZ = vZ(),
        sZ = (0, aZ.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, rZ.e)("skipped"), (0, aZ.useEffect)((() => ((0, NZ.u)(KZ, {
        overridesPause: !0
      }), () => {
        (0, NZ.r)(KZ)
      })), []);
      return (0, CZ.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, CZ.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, CZ.jsx)("span", {
            onClick: () => {
              const ZZ = performance.now();
              sZ.current = {
                run: (0, IZ.i)(sZ.current.run, sZ.current.at, ZZ),
                at: ZZ
              }, sZ.current.run >= IZ.b && ((0, gZ.d)(), fZ())
            },
            children: "p"
          }), "hone"]
        }), null === QZ && (0, CZ.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== QZ && void 0 !== QZ && (0, CZ.jsxs)(CZ.Fragment, {
          children: [(0, CZ.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, CZ.jsx)(uZ, {
            text: QZ
          }), (0, CZ.jsx)(yZ.d, {
            text: QZ,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  39488: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      encode: () => iZ
    });
    var aZ = (ZZ => (ZZ[ZZ.Border = -1] = "Border", ZZ[ZZ.Data = 0] = "Data", ZZ[ZZ.Function = 1] = "Function", ZZ[ZZ.Position = 2] = "Position", ZZ[ZZ.Timing = 3] = "Timing", ZZ[ZZ.Alignment = 4] = "Alignment", ZZ))(aZ || {});
    const sZ = [1, 0],
      GZ = [2, 3],
      pZ = [3, 2],
      yZ = {
        L: [0, 1],
        M: sZ,
        Q: GZ,
        H: pZ
      },
      rZ = /^\d*$/,
      NZ = /^[A-Z0-9 $%*+./:-]*$/,
      gZ = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      IZ = 1,
      CZ = 40,
      KZ = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      vZ = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class uZ {
      constructor(ZZ, fZ, QZ, aZ) {
        if (this.version = ZZ, this.ecc = fZ, ZZ < IZ || ZZ > CZ) throw new RangeError("Version value out of range");
        if (aZ < -1 || aZ > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * ZZ + 17;
        const sZ = Array.from({
          length: this.size
        }).fill(!1);
        for (let pZ = 0; pZ < this.size; pZ++) this.modules.push(sZ.slice()), this.types.push(sZ.map((() => 0)));
        this.drawFunctionPatterns();
        const GZ = this.addEccAndInterleave(QZ);
        if (this.drawCodewords(GZ), -1 === aZ) {
          let ZZ = 1e9;
          for (let fZ = 0; fZ < 8; fZ++) {
            this.applyMask(fZ), this.drawFormatBits(fZ);
            const QZ = this.getPenaltyScore();
            QZ < ZZ && (aZ = fZ, ZZ = QZ), this.applyMask(fZ)
          }
        }
        this.mask = aZ, this.applyMask(aZ), this.drawFormatBits(aZ)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(ZZ, fZ) {
        return ZZ >= 0 && ZZ < this.size && fZ >= 0 && fZ < this.size && this.modules[fZ][ZZ]
      }
      drawFunctionPatterns() {
        for (let QZ = 0; QZ < this.size; QZ++) this.setFunctionModule(6, QZ, QZ % 2 === 0, aZ.Timing), this.setFunctionModule(QZ, 6, QZ % 2 === 0, aZ.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const ZZ = this.getAlignmentPatternPositions(),
          fZ = ZZ.length;
        for (let QZ = 0; QZ < fZ; QZ++)
          for (let aZ = 0; aZ < fZ; aZ++) 0 === QZ && 0 === aZ || 0 === QZ && aZ === fZ - 1 || QZ === fZ - 1 && 0 === aZ || this.drawAlignmentPattern(ZZ[QZ], ZZ[aZ]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(ZZ) {
        const fZ = this.ecc[1] << 3 | ZZ;
        let QZ = fZ;
        for (let sZ = 0; sZ < 10; sZ++) QZ = QZ << 1 ^ 1335 * (QZ >>> 9);
        const aZ = 21522 ^ (fZ << 10 | QZ);
        for (let sZ = 0; sZ <= 5; sZ++) this.setFunctionModule(8, sZ, zZ(aZ, sZ));
        this.setFunctionModule(8, 7, zZ(aZ, 6)), this.setFunctionModule(8, 8, zZ(aZ, 7)), this.setFunctionModule(7, 8, zZ(aZ, 8));
        for (let sZ = 9; sZ < 15; sZ++) this.setFunctionModule(14 - sZ, 8, zZ(aZ, sZ));
        for (let sZ = 0; sZ < 8; sZ++) this.setFunctionModule(this.size - 1 - sZ, 8, zZ(aZ, sZ));
        for (let sZ = 8; sZ < 15; sZ++) this.setFunctionModule(8, this.size - 15 + sZ, zZ(aZ, sZ));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let ZZ = this.version;
        for (let QZ = 0; QZ < 12; QZ++) ZZ = ZZ << 1 ^ 7973 * (ZZ >>> 11);
        const fZ = this.version << 12 | ZZ;
        for (let QZ = 0; QZ < 18; QZ++) {
          const ZZ = zZ(fZ, QZ),
            aZ = this.size - 11 + QZ % 3,
            sZ = Math.floor(QZ / 3);
          this.setFunctionModule(aZ, sZ, ZZ), this.setFunctionModule(sZ, aZ, ZZ)
        }
      }
      drawFinderPattern(ZZ, fZ) {
        for (let QZ = -4; QZ <= 4; QZ++)
          for (let sZ = -4; sZ <= 4; sZ++) {
            const GZ = Math.max(Math.abs(sZ), Math.abs(QZ)),
              pZ = ZZ + sZ,
              yZ = fZ + QZ;
            pZ >= 0 && pZ < this.size && yZ >= 0 && yZ < this.size && this.setFunctionModule(pZ, yZ, 2 !== GZ && 4 !== GZ, aZ.Position)
          }
      }
      drawAlignmentPattern(ZZ, fZ) {
        for (let QZ = -2; QZ <= 2; QZ++)
          for (let sZ = -2; sZ <= 2; sZ++) this.setFunctionModule(ZZ + sZ, fZ + QZ, 1 !== Math.max(Math.abs(sZ), Math.abs(QZ)), aZ.Alignment)
      }
      setFunctionModule(ZZ, fZ, QZ) {
        let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aZ.Function;
        this.modules[fZ][ZZ] = QZ, this.types[fZ][ZZ] = sZ
      }
      addEccAndInterleave(ZZ) {
        const fZ = this.version,
          QZ = this.ecc;
        if (ZZ.length !== dZ(fZ, QZ)) throw new RangeError("Invalid argument");
        const aZ = vZ[QZ[0]][fZ],
          sZ = KZ[QZ[0]][fZ],
          GZ = Math.floor(XZ(fZ) / 8),
          pZ = aZ - GZ % aZ,
          yZ = Math.floor(GZ / aZ),
          rZ = [],
          NZ = function(ZZ) {
            if (ZZ < 1 || ZZ > 255) throw new RangeError("Degree out of range");
            const fZ = [];
            for (let aZ = 0; aZ < ZZ - 1; aZ++) fZ.push(0);
            fZ.push(1);
            let QZ = 1;
            for (let aZ = 0; aZ < ZZ; aZ++) {
              for (let ZZ = 0; ZZ < fZ.length; ZZ++) fZ[ZZ] = tZ(fZ[ZZ], QZ), ZZ + 1 < fZ.length && (fZ[ZZ] ^= fZ[ZZ + 1]);
              QZ = tZ(QZ, 2)
            }
            return fZ
          }(sZ);
        for (let IZ = 0, CZ = 0; IZ < aZ; IZ++) {
          const fZ = ZZ.slice(CZ, CZ + yZ - sZ + (IZ < pZ ? 0 : 1));
          CZ += fZ.length;
          const QZ = EZ(fZ, NZ);
          IZ < pZ && fZ.push(0), rZ.push(fZ.concat(QZ))
        }
        const gZ = [];
        for (let IZ = 0; IZ < rZ[0].length; IZ++) rZ.forEach(((ZZ, fZ) => {
          (IZ !== yZ - sZ || fZ >= pZ) && gZ.push(ZZ[IZ])
        }));
        return gZ
      }
      drawCodewords(ZZ) {
        if (ZZ.length !== Math.floor(XZ(this.version) / 8)) throw new RangeError("Invalid argument");
        let fZ = 0;
        for (let QZ = this.size - 1; QZ >= 1; QZ -= 2) {
          6 === QZ && (QZ = 5);
          for (let aZ = 0; aZ < this.size; aZ++)
            for (let sZ = 0; sZ < 2; sZ++) {
              const GZ = QZ - sZ,
                pZ = 0 === (QZ + 1 & 2) ? this.size - 1 - aZ : aZ;
              !this.types[pZ][GZ] && fZ < 8 * ZZ.length && (this.modules[pZ][GZ] = zZ(ZZ[fZ >>> 3], 7 - (7 & fZ)), fZ++)
            }
        }
      }
      applyMask(ZZ) {
        if (ZZ < 0 || ZZ > 7) throw new RangeError("Mask value out of range");
        for (let fZ = 0; fZ < this.size; fZ++)
          for (let QZ = 0; QZ < this.size; QZ++) {
            let aZ;
            switch (ZZ) {
              case 0:
                aZ = (QZ + fZ) % 2 === 0;
                break;
              case 1:
                aZ = fZ % 2 === 0;
                break;
              case 2:
                aZ = QZ % 3 === 0;
                break;
              case 3:
                aZ = (QZ + fZ) % 3 === 0;
                break;
              case 4:
                aZ = (Math.floor(QZ / 3) + Math.floor(fZ / 2)) % 2 === 0;
                break;
              case 5:
                aZ = QZ * fZ % 2 + QZ * fZ % 3 === 0;
                break;
              case 6:
                aZ = (QZ * fZ % 2 + QZ * fZ % 3) % 2 === 0;
                break;
              case 7:
                aZ = ((QZ + fZ) % 2 + QZ * fZ % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[fZ][QZ] && aZ && (this.modules[fZ][QZ] = !this.modules[fZ][QZ])
          }
      }
      getPenaltyScore() {
        let ZZ = 0;
        for (let aZ = 0; aZ < this.size; aZ++) {
          let fZ = !1,
            QZ = 0;
          const sZ = [0, 0, 0, 0, 0, 0, 0];
          for (let GZ = 0; GZ < this.size; GZ++) this.modules[aZ][GZ] === fZ ? (QZ++, 5 === QZ ? ZZ += 3 : QZ > 5 && ZZ++) : (this.finderPenaltyAddHistory(QZ, sZ), fZ || (ZZ += 40 * this.finderPenaltyCountPatterns(sZ)), fZ = this.modules[aZ][GZ], QZ = 1);
          ZZ += 40 * this.finderPenaltyTerminateAndCount(fZ, QZ, sZ)
        }
        for (let aZ = 0; aZ < this.size; aZ++) {
          let fZ = !1,
            QZ = 0;
          const sZ = [0, 0, 0, 0, 0, 0, 0];
          for (let GZ = 0; GZ < this.size; GZ++) this.modules[GZ][aZ] === fZ ? (QZ++, 5 === QZ ? ZZ += 3 : QZ > 5 && ZZ++) : (this.finderPenaltyAddHistory(QZ, sZ), fZ || (ZZ += 40 * this.finderPenaltyCountPatterns(sZ)), fZ = this.modules[GZ][aZ], QZ = 1);
          ZZ += 40 * this.finderPenaltyTerminateAndCount(fZ, QZ, sZ)
        }
        for (let aZ = 0; aZ < this.size - 1; aZ++)
          for (let fZ = 0; fZ < this.size - 1; fZ++) {
            const QZ = this.modules[aZ][fZ];
            QZ === this.modules[aZ][fZ + 1] && QZ === this.modules[aZ + 1][fZ] && QZ === this.modules[aZ + 1][fZ + 1] && (ZZ += 3)
          }
        let fZ = 0;
        for (const aZ of this.modules) fZ = aZ.reduce(((ZZ, fZ) => ZZ + (fZ ? 1 : 0)), fZ);
        const QZ = this.size * this.size;
        return ZZ += 10 * (Math.ceil(Math.abs(20 * fZ - 10 * QZ) / QZ) - 1), ZZ
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const ZZ = Math.floor(this.version / 7) + 2,
            fZ = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * ZZ - 2)),
            QZ = [6];
          for (let aZ = this.size - 7; QZ.length < ZZ; aZ -= fZ) QZ.splice(1, 0, aZ);
          return QZ
        }
      }
      finderPenaltyCountPatterns(ZZ) {
        const fZ = ZZ[1],
          QZ = fZ > 0 && ZZ[2] === fZ && ZZ[3] === 3 * fZ && ZZ[4] === fZ && ZZ[5] === fZ;
        return (QZ && ZZ[0] >= 4 * fZ && ZZ[6] >= fZ ? 1 : 0) + (QZ && ZZ[6] >= 4 * fZ && ZZ[0] >= fZ ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(ZZ, fZ, QZ) {
        return ZZ && (this.finderPenaltyAddHistory(fZ, QZ), fZ = 0), fZ += this.size, this.finderPenaltyAddHistory(fZ, QZ), this.finderPenaltyCountPatterns(QZ)
      }
      finderPenaltyAddHistory(ZZ, fZ) {
        0 === fZ[0] && (ZZ += this.size), fZ.pop(), fZ.unshift(ZZ)
      }
    }

    function qZ(ZZ, fZ, QZ) {
      if (fZ < 0 || fZ > 31 || ZZ >>> fZ !== 0) throw new RangeError("Value out of range");
      for (let aZ = fZ - 1; aZ >= 0; aZ--) QZ.push(ZZ >>> aZ & 1)
    }

    function zZ(ZZ, fZ) {
      return 0 !== (ZZ >>> fZ & 1)
    }
    class hZ {
      constructor(ZZ, fZ, QZ) {
        if (this.mode = ZZ, this.numChars = fZ, this.bitData = QZ, fZ < 0) throw new RangeError("Invalid argument");
        this.bitData = QZ.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const oZ = [1, 10, 12, 14],
      nZ = [2, 9, 11, 13],
      JZ = [4, 8, 16, 16];

    function cZ(ZZ, fZ) {
      return ZZ[Math.floor((fZ + 7) / 17) + 1]
    }

    function bZ(ZZ) {
      const fZ = [];
      for (const QZ of ZZ) qZ(QZ, 8, fZ);
      return new hZ(JZ, ZZ.length, fZ)
    }

    function AZ(ZZ) {
      if (!SZ(ZZ)) throw new RangeError("String contains non-numeric characters");
      const fZ = [];
      for (let QZ = 0; QZ < ZZ.length;) {
        const aZ = Math.min(ZZ.length - QZ, 3);
        qZ(Number.parseInt(ZZ.substring(QZ, QZ + aZ), 10), 3 * aZ + 1, fZ), QZ += aZ
      }
      return new hZ(oZ, ZZ.length, fZ)
    }

    function WZ(ZZ) {
      if (!LZ(ZZ)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const fZ = [];
      let QZ;
      for (QZ = 0; QZ + 2 <= ZZ.length; QZ += 2) {
        let aZ = 45 * gZ.indexOf(ZZ.charAt(QZ));
        aZ += gZ.indexOf(ZZ.charAt(QZ + 1)), qZ(aZ, 11, fZ)
      }
      return QZ < ZZ.length && qZ(gZ.indexOf(ZZ.charAt(QZ)), 6, fZ), new hZ(nZ, ZZ.length, fZ)
    }

    function SZ(ZZ) {
      return rZ.test(ZZ)
    }

    function LZ(ZZ) {
      return NZ.test(ZZ)
    }

    function eZ(ZZ, fZ) {
      let QZ = 0;
      for (const aZ of ZZ) {
        const ZZ = cZ(aZ.mode, fZ);
        if (aZ.numChars >= 1 << ZZ) return Number.POSITIVE_INFINITY;
        QZ += 4 + ZZ + aZ.bitData.length
      }
      return QZ
    }

    function MZ(ZZ) {
      ZZ = encodeURI(ZZ);
      const fZ = [];
      for (let QZ = 0; QZ < ZZ.length; QZ++) "%" !== ZZ.charAt(QZ) ? fZ.push(ZZ.charCodeAt(QZ)) : (fZ.push(Number.parseInt(ZZ.substring(QZ + 1, QZ + 3), 16)), QZ += 2);
      return fZ
    }

    function XZ(ZZ) {
      if (ZZ < IZ || ZZ > CZ) throw new RangeError("Version number out of range");
      let fZ = (16 * ZZ + 128) * ZZ + 64;
      if (ZZ >= 2) {
        const QZ = Math.floor(ZZ / 7) + 2;
        fZ -= (25 * QZ - 10) * QZ - 55, ZZ >= 7 && (fZ -= 36)
      }
      return fZ
    }

    function dZ(ZZ, fZ) {
      return Math.floor(XZ(ZZ) / 8) - KZ[fZ[0]][ZZ] * vZ[fZ[0]][ZZ]
    }

    function EZ(ZZ, fZ) {
      const QZ = fZ.map((ZZ => 0));
      for (const aZ of ZZ) {
        const ZZ = aZ ^ QZ.shift();
        QZ.push(0), fZ.forEach(((fZ, aZ) => QZ[aZ] ^= tZ(fZ, ZZ)))
      }
      return QZ
    }

    function tZ(ZZ, fZ) {
      if (ZZ >>> 8 !== 0 || fZ >>> 8 !== 0) throw new RangeError("Byte out of range");
      let QZ = 0;
      for (let aZ = 7; aZ >= 0; aZ--) QZ = QZ << 1 ^ 285 * (QZ >>> 7), QZ ^= (fZ >>> aZ & 1) * ZZ;
      return QZ
    }

    function iZ(ZZ, fZ) {
      const {
        ecc: QZ = "L",
        boostEcc: rZ = !1,
        minVersion: NZ = 1,
        maxVersion: gZ = 40,
        maskPattern: KZ = -1,
        border: vZ = 1
      } = fZ || {}, zZ = "string" === typeof ZZ ? "" === (hZ = ZZ) ? [] : SZ(hZ) ? [AZ(hZ)] : LZ(hZ) ? [WZ(hZ)] : [bZ(MZ(hZ))] : Array.isArray(ZZ) ? [bZ(ZZ)] : void 0;
      var hZ;
      if (!zZ) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof ZZ);
      const oZ = function(ZZ, fZ) {
          let QZ, aZ, yZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            rZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            NZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            gZ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(IZ <= yZ && yZ <= rZ && rZ <= CZ) || NZ < -1 || NZ > 7) throw new RangeError("Invalid value");
          for (QZ = yZ;; QZ++) {
            const sZ = 8 * dZ(QZ, fZ),
              GZ = eZ(ZZ, QZ);
            if (GZ <= sZ) {
              aZ = GZ;
              break
            }
            if (QZ >= rZ) throw new RangeError("Data too long")
          }
          for (const IZ of [sZ, GZ, pZ]) gZ && aZ <= 8 * dZ(QZ, IZ) && (fZ = IZ);
          const KZ = [];
          for (const sZ of ZZ) {
            qZ(sZ.mode[0], 4, KZ), qZ(sZ.numChars, cZ(sZ.mode, QZ), KZ);
            for (const ZZ of sZ.getData()) KZ.push(ZZ)
          }
          const vZ = 8 * dZ(QZ, fZ);
          qZ(0, Math.min(4, vZ - KZ.length), KZ), qZ(0, (8 - KZ.length % 8) % 8, KZ);
          for (let sZ = 236; KZ.length < vZ; sZ ^= 253) qZ(sZ, 8, KZ);
          const zZ = Array.from({
            length: Math.ceil(KZ.length / 8)
          }, (() => 0));
          return KZ.forEach(((ZZ, fZ) => zZ[fZ >>> 3] |= ZZ << 7 - (7 & fZ))), new uZ(QZ, fZ, zZ, NZ)
        }(zZ, yZ[QZ], NZ, gZ, KZ, rZ),
        nZ = function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!fZ) return ZZ;
          const {
            size: QZ
          } = ZZ, sZ = QZ + 2 * fZ;
          ZZ.size = sZ, ZZ.data.forEach((ZZ => {
            for (let QZ = 0; QZ < fZ; QZ++) ZZ.unshift(!1), ZZ.push(!1)
          }));
          for (let aZ = 0; aZ < fZ; aZ++) ZZ.data.unshift(Array.from({
            length: sZ
          }, (ZZ => !1))), ZZ.data.push(Array.from({
            length: sZ
          }, (ZZ => !1)));
          const GZ = aZ.Border;
          ZZ.types.forEach((ZZ => {
            for (let QZ = 0; QZ < fZ; QZ++) ZZ.unshift(GZ), ZZ.push(GZ)
          }));
          for (let aZ = 0; aZ < fZ; aZ++) ZZ.types.unshift(Array.from({
            length: sZ
          }, (ZZ => GZ))), ZZ.types.push(Array.from({
            length: sZ
          }, (ZZ => GZ)));
          return ZZ
        }({
          version: oZ.version,
          maskPattern: oZ.mask,
          size: oZ.size,
          data: oZ.modules,
          types: oZ.types
        }, vZ);
      return fZ?.invert && (nZ.data = nZ.data.map((ZZ => ZZ.map((ZZ => !ZZ))))), fZ?.onEncoded?.(nZ), nZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);