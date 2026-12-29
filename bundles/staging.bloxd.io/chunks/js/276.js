export const id = 276;
export const ids = [275, 276];
export const modules = {
  39618: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh
    });
    var xh = Bh(5993),
      Vh = Bh(1467),
      kh = Bh(6017),
      Oh = Bh(1924),
      vh = Bh(1364);

    function Zh(hh) {
      let {
        text: bh,
        shareLabel: Bh
      } = hh;
      const {
        t: Zh
      } = (0, Vh.D)(), [Rh, nh] = (0, kh.k)(), oh = void 0 !== Bh && (0, kh.d)();
      return (0, vh.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, vh.jsx)("div", {
          className: "CopyTextRowText",
          children: bh
        }), (0, vh.jsx)(Oh.c, {
          className: "CopyTextRowButton",
          onClick: () => {
            oh ? (0, kh.g)(bh, {
              useShareSheet: !0,
              onOutcome: hh => {
                "copied" === hh && nh()
              }
            }) : (0, xh.j)(bh).then(nh, (hh => {
              console.error("Failed to copy text:", hh)
            }))
          },
          disabled: Rh,
          children: Rh ? Zh("general:copied") : oh ? Bh : Zh("general:copy")
        })]
      })
    }
  },
  40001: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      DevPhoneTestOverlay: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(39435),
      kh = Bh(850),
      Oh = Bh(712),
      vh = Bh(39618),
      Zh = Bh(6593),
      Rh = Bh(1578),
      nh = Bh(6636),
      oh = Bh(6638),
      Wh = Bh(1364);
    const Th = "DevPhoneTest";

    function Hh() {
      const [hh, bh] = (0, xh.useState)((() => {
        if ((0, oh.m)(window.location.hostname, (0, nh.r)())) return window.location.href;
        const hh = (0, nh.y)();
        return null !== hh ? (0, oh.v)(window.location.href, hh) : void 0
      }));
      return (0, xh.useEffect)((() => {
        if (void 0 !== hh) return;
        let Bh = !0;
        return async function() {
          if ((0, kh.q)(Oh.b.localDomain)) return Oh.b.localDomain;
          try {
            const hh = await fetch(kh.d, {
                cache: "no-store"
              }),
              {
                addresses: bh
              } = await hh.json();
            return Array.isArray(bh) && "string" === typeof bh[0] ? bh[0] : null
          } catch (hh) {
            return console.warn("The dev server gave no LAN address for the phone link", hh), null
          }
        }().then((hh => {
          Bh && bh((0, oh.o)(window.location.href, hh, (0, nh.r)()))
        })), () => {
          Bh = !1
        }
      }), [hh]), hh
    }

    function th(hh) {
      let {
        text: bh
      } = hh;
      const {
        data: Bh,
        size: kh
      } = (0, xh.useMemo)((() => (0, Vh.encode)(bh, {
        ecc: "M",
        border: 4
      })), [bh]), Oh = Bh.flatMap(((hh, bh) => hh.map(((hh, Bh) => hh ? `M${Bh} ${bh}h1v1h-1z` : "")))).join("");
      return (0, Wh.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${kh} ${kh}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": bh,
        children: [(0, Wh.jsx)("rect", {
          width: kh,
          height: kh,
          fill: "white"
        }), (0, Wh.jsx)("path", {
          d: Oh,
          fill: "black"
        })]
      })
    }

    function fh(hh) {
      let {
        onDismiss: bh
      } = hh;
      const Bh = Hh(),
        Vh = (0, xh.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, Zh.d)("skipped"), (0, xh.useEffect)((() => ((0, Rh.C)(Th, {
        overridesPause: !0
      }), () => {
        (0, Rh.y)(Th)
      })), []);
      return (0, Wh.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, Wh.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your", " ", (0, Wh.jsx)("span", {
            "data-click-sound": "off",
            onClick: () => {
              const hh = performance.now();
              Vh.current = {
                run: (0, oh.k)(Vh.current.run, Vh.current.at, hh),
                at: hh
              }, Vh.current.run >= oh.c && ((0, nh.e)(), bh())
            },
            children: "p"
          }), "hone"]
        }), null === Bh && (0, Wh.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== Bh && void 0 !== Bh && (0, Wh.jsxs)(Wh.Fragment, {
          children: [(0, Wh.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, Wh.jsx)(th, {
            text: Bh
          }), (0, Wh.jsx)(vh.e, {
            text: Bh,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  39435: (hh, bh, Bh) => {
    Bh.d(bh, {
      encode: () => gh
    });
    var xh = (hh => (hh[hh.Border = -1] = "Border", hh[hh.Data = 0] = "Data", hh[hh.Function = 1] = "Function", hh[hh.Position = 2] = "Position", hh[hh.Timing = 3] = "Timing", hh[hh.Alignment = 4] = "Alignment", hh))(xh || {});
    const Vh = [1, 0],
      kh = [2, 3],
      Oh = [3, 2],
      vh = {
        L: [0, 1],
        M: Vh,
        Q: kh,
        H: Oh
      },
      Zh = /^\d*$/,
      Rh = /^[A-Z0-9 $%*+./:-]*$/,
      nh = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      oh = 1,
      Wh = 40,
      Th = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      Hh = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class th {
      constructor(hh, bh, Bh, xh) {
        if (this.version = hh, this.ecc = bh, hh < oh || hh > Wh) throw new RangeError("Version value out of range");
        if (xh < -1 || xh > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * hh + 17;
        const Vh = Array.from({
          length: this.size
        }).fill(!1);
        for (let Oh = 0; Oh < this.size; Oh++) this.modules.push(Vh.slice()), this.types.push(Vh.map((() => 0)));
        this.drawFunctionPatterns();
        const kh = this.addEccAndInterleave(Bh);
        if (this.drawCodewords(kh), -1 === xh) {
          let hh = 1e9;
          for (let bh = 0; bh < 8; bh++) {
            this.applyMask(bh), this.drawFormatBits(bh);
            const Bh = this.getPenaltyScore();
            Bh < hh && (xh = bh, hh = Bh), this.applyMask(bh)
          }
        }
        this.mask = xh, this.applyMask(xh), this.drawFormatBits(xh)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(hh, bh) {
        return hh >= 0 && hh < this.size && bh >= 0 && bh < this.size && this.modules[bh][hh]
      }
      drawFunctionPatterns() {
        for (let Bh = 0; Bh < this.size; Bh++) this.setFunctionModule(6, Bh, Bh % 2 === 0, xh.Timing), this.setFunctionModule(Bh, 6, Bh % 2 === 0, xh.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const hh = this.getAlignmentPatternPositions(),
          bh = hh.length;
        for (let Bh = 0; Bh < bh; Bh++)
          for (let xh = 0; xh < bh; xh++) 0 === Bh && 0 === xh || 0 === Bh && xh === bh - 1 || Bh === bh - 1 && 0 === xh || this.drawAlignmentPattern(hh[Bh], hh[xh]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(hh) {
        const bh = this.ecc[1] << 3 | hh;
        let Bh = bh;
        for (let Vh = 0; Vh < 10; Vh++) Bh = Bh << 1 ^ 1335 * (Bh >>> 9);
        const xh = 21522 ^ (bh << 10 | Bh);
        for (let Vh = 0; Vh <= 5; Vh++) this.setFunctionModule(8, Vh, Xh(xh, Vh));
        this.setFunctionModule(8, 7, Xh(xh, 6)), this.setFunctionModule(8, 8, Xh(xh, 7)), this.setFunctionModule(7, 8, Xh(xh, 8));
        for (let Vh = 9; Vh < 15; Vh++) this.setFunctionModule(14 - Vh, 8, Xh(xh, Vh));
        for (let Vh = 0; Vh < 8; Vh++) this.setFunctionModule(this.size - 1 - Vh, 8, Xh(xh, Vh));
        for (let Vh = 8; Vh < 15; Vh++) this.setFunctionModule(8, this.size - 15 + Vh, Xh(xh, Vh));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let hh = this.version;
        for (let Bh = 0; Bh < 12; Bh++) hh = hh << 1 ^ 7973 * (hh >>> 11);
        const bh = this.version << 12 | hh;
        for (let Bh = 0; Bh < 18; Bh++) {
          const hh = Xh(bh, Bh),
            xh = this.size - 11 + Bh % 3,
            Vh = Math.floor(Bh / 3);
          this.setFunctionModule(xh, Vh, hh), this.setFunctionModule(Vh, xh, hh)
        }
      }
      drawFinderPattern(hh, bh) {
        for (let Bh = -4; Bh <= 4; Bh++)
          for (let Vh = -4; Vh <= 4; Vh++) {
            const kh = Math.max(Math.abs(Vh), Math.abs(Bh)),
              Oh = hh + Vh,
              vh = bh + Bh;
            Oh >= 0 && Oh < this.size && vh >= 0 && vh < this.size && this.setFunctionModule(Oh, vh, 2 !== kh && 4 !== kh, xh.Position)
          }
      }
      drawAlignmentPattern(hh, bh) {
        for (let Bh = -2; Bh <= 2; Bh++)
          for (let Vh = -2; Vh <= 2; Vh++) this.setFunctionModule(hh + Vh, bh + Bh, 1 !== Math.max(Math.abs(Vh), Math.abs(Bh)), xh.Alignment)
      }
      setFunctionModule(hh, bh, Bh) {
        let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xh.Function;
        this.modules[bh][hh] = Bh, this.types[bh][hh] = Vh
      }
      addEccAndInterleave(hh) {
        const bh = this.version,
          Bh = this.ecc;
        if (hh.length !== Sh(bh, Bh)) throw new RangeError("Invalid argument");
        const xh = Hh[Bh[0]][bh],
          Vh = Th[Bh[0]][bh],
          kh = Math.floor(Jh(bh) / 8),
          Oh = xh - kh % xh,
          vh = Math.floor(kh / xh),
          Zh = [],
          Rh = function(hh) {
            if (hh < 1 || hh > 255) throw new RangeError("Degree out of range");
            const bh = [];
            for (let xh = 0; xh < hh - 1; xh++) bh.push(0);
            bh.push(1);
            let Bh = 1;
            for (let xh = 0; xh < hh; xh++) {
              for (let hh = 0; hh < bh.length; hh++) bh[hh] = Nh(bh[hh], Bh), hh + 1 < bh.length && (bh[hh] ^= bh[hh + 1]);
              Bh = Nh(Bh, 2)
            }
            return bh
          }(Vh);
        for (let oh = 0, Wh = 0; oh < xh; oh++) {
          const bh = hh.slice(Wh, Wh + vh - Vh + (oh < Oh ? 0 : 1));
          Wh += bh.length;
          const Bh = ah(bh, Rh);
          oh < Oh && bh.push(0), Zh.push(bh.concat(Bh))
        }
        const nh = [];
        for (let oh = 0; oh < Zh[0].length; oh++) Zh.forEach(((hh, bh) => {
          (oh !== vh - Vh || bh >= Oh) && nh.push(hh[oh])
        }));
        return nh
      }
      drawCodewords(hh) {
        if (hh.length !== Math.floor(Jh(this.version) / 8)) throw new RangeError("Invalid argument");
        let bh = 0;
        for (let Bh = this.size - 1; Bh >= 1; Bh -= 2) {
          6 === Bh && (Bh = 5);
          for (let xh = 0; xh < this.size; xh++)
            for (let Vh = 0; Vh < 2; Vh++) {
              const kh = Bh - Vh,
                Oh = 0 === (Bh + 1 & 2) ? this.size - 1 - xh : xh;
              !this.types[Oh][kh] && bh < 8 * hh.length && (this.modules[Oh][kh] = Xh(hh[bh >>> 3], 7 - (7 & bh)), bh++)
            }
        }
      }
      applyMask(hh) {
        if (hh < 0 || hh > 7) throw new RangeError("Mask value out of range");
        for (let bh = 0; bh < this.size; bh++)
          for (let Bh = 0; Bh < this.size; Bh++) {
            let xh;
            switch (hh) {
              case 0:
                xh = (Bh + bh) % 2 === 0;
                break;
              case 1:
                xh = bh % 2 === 0;
                break;
              case 2:
                xh = Bh % 3 === 0;
                break;
              case 3:
                xh = (Bh + bh) % 3 === 0;
                break;
              case 4:
                xh = (Math.floor(Bh / 3) + Math.floor(bh / 2)) % 2 === 0;
                break;
              case 5:
                xh = Bh * bh % 2 + Bh * bh % 3 === 0;
                break;
              case 6:
                xh = (Bh * bh % 2 + Bh * bh % 3) % 2 === 0;
                break;
              case 7:
                xh = ((Bh + bh) % 2 + Bh * bh % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[bh][Bh] && xh && (this.modules[bh][Bh] = !this.modules[bh][Bh])
          }
      }
      getPenaltyScore() {
        let hh = 0;
        for (let xh = 0; xh < this.size; xh++) {
          let bh = !1,
            Bh = 0;
          const Vh = [0, 0, 0, 0, 0, 0, 0];
          for (let kh = 0; kh < this.size; kh++) this.modules[xh][kh] === bh ? (Bh++, 5 === Bh ? hh += 3 : Bh > 5 && hh++) : (this.finderPenaltyAddHistory(Bh, Vh), bh || (hh += 40 * this.finderPenaltyCountPatterns(Vh)), bh = this.modules[xh][kh], Bh = 1);
          hh += 40 * this.finderPenaltyTerminateAndCount(bh, Bh, Vh)
        }
        for (let xh = 0; xh < this.size; xh++) {
          let bh = !1,
            Bh = 0;
          const Vh = [0, 0, 0, 0, 0, 0, 0];
          for (let kh = 0; kh < this.size; kh++) this.modules[kh][xh] === bh ? (Bh++, 5 === Bh ? hh += 3 : Bh > 5 && hh++) : (this.finderPenaltyAddHistory(Bh, Vh), bh || (hh += 40 * this.finderPenaltyCountPatterns(Vh)), bh = this.modules[kh][xh], Bh = 1);
          hh += 40 * this.finderPenaltyTerminateAndCount(bh, Bh, Vh)
        }
        for (let xh = 0; xh < this.size - 1; xh++)
          for (let bh = 0; bh < this.size - 1; bh++) {
            const Bh = this.modules[xh][bh];
            Bh === this.modules[xh][bh + 1] && Bh === this.modules[xh + 1][bh] && Bh === this.modules[xh + 1][bh + 1] && (hh += 3)
          }
        let bh = 0;
        for (const xh of this.modules) bh = xh.reduce(((hh, bh) => hh + (bh ? 1 : 0)), bh);
        const Bh = this.size * this.size;
        return hh += 10 * (Math.ceil(Math.abs(20 * bh - 10 * Bh) / Bh) - 1), hh
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const hh = Math.floor(this.version / 7) + 2,
            bh = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * hh - 2)),
            Bh = [6];
          for (let xh = this.size - 7; Bh.length < hh; xh -= bh) Bh.splice(1, 0, xh);
          return Bh
        }
      }
      finderPenaltyCountPatterns(hh) {
        const bh = hh[1],
          Bh = bh > 0 && hh[2] === bh && hh[3] === 3 * bh && hh[4] === bh && hh[5] === bh;
        return (Bh && hh[0] >= 4 * bh && hh[6] >= bh ? 1 : 0) + (Bh && hh[6] >= 4 * bh && hh[0] >= bh ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(hh, bh, Bh) {
        return hh && (this.finderPenaltyAddHistory(bh, Bh), bh = 0), bh += this.size, this.finderPenaltyAddHistory(bh, Bh), this.finderPenaltyCountPatterns(Bh)
      }
      finderPenaltyAddHistory(hh, bh) {
        0 === bh[0] && (hh += this.size), bh.pop(), bh.unshift(hh)
      }
    }

    function fh(hh, bh, Bh) {
      if (bh < 0 || bh > 31 || hh >>> bh !== 0) throw new RangeError("Value out of range");
      for (let xh = bh - 1; xh >= 0; xh--) Bh.push(hh >>> xh & 1)
    }

    function Xh(hh, bh) {
      return 0 !== (hh >>> bh & 1)
    }
    class Kh {
      constructor(hh, bh, Bh) {
        if (this.mode = hh, this.numChars = bh, this.bitData = Bh, bh < 0) throw new RangeError("Invalid argument");
        this.bitData = Bh.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const mh = [1, 10, 12, 14],
      wh = [2, 9, 11, 13],
      lh = [4, 8, 16, 16];

    function Ch(hh, bh) {
      return hh[Math.floor((bh + 7) / 17) + 1]
    }

    function ih(hh) {
      const bh = [];
      for (const Bh of hh) fh(Bh, 8, bh);
      return new Kh(lh, hh.length, bh)
    }

    function Yh(hh) {
      if (!Lh(hh)) throw new RangeError("String contains non-numeric characters");
      const bh = [];
      for (let Bh = 0; Bh < hh.length;) {
        const xh = Math.min(hh.length - Bh, 3);
        fh(Number.parseInt(hh.substring(Bh, Bh + xh), 10), 3 * xh + 1, bh), Bh += xh
      }
      return new Kh(mh, hh.length, bh)
    }

    function Qh(hh) {
      if (!ph(hh)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const bh = [];
      let Bh;
      for (Bh = 0; Bh + 2 <= hh.length; Bh += 2) {
        let xh = 45 * nh.indexOf(hh.charAt(Bh));
        xh += nh.indexOf(hh.charAt(Bh + 1)), fh(xh, 11, bh)
      }
      return Bh < hh.length && fh(nh.indexOf(hh.charAt(Bh)), 6, bh), new Kh(wh, hh.length, bh)
    }

    function Lh(hh) {
      return Zh.test(hh)
    }

    function ph(hh) {
      return Rh.test(hh)
    }

    function dh(hh, bh) {
      let Bh = 0;
      for (const xh of hh) {
        const hh = Ch(xh.mode, bh);
        if (xh.numChars >= 1 << hh) return Number.POSITIVE_INFINITY;
        Bh += 4 + hh + xh.bitData.length
      }
      return Bh
    }

    function Ih(hh) {
      hh = encodeURI(hh);
      const bh = [];
      for (let Bh = 0; Bh < hh.length; Bh++) "%" !== hh.charAt(Bh) ? bh.push(hh.charCodeAt(Bh)) : (bh.push(Number.parseInt(hh.substring(Bh + 1, Bh + 3), 16)), Bh += 2);
      return bh
    }

    function Jh(hh) {
      if (hh < oh || hh > Wh) throw new RangeError("Version number out of range");
      let bh = (16 * hh + 128) * hh + 64;
      if (hh >= 2) {
        const Bh = Math.floor(hh / 7) + 2;
        bh -= (25 * Bh - 10) * Bh - 55, hh >= 7 && (bh -= 36)
      }
      return bh
    }

    function Sh(hh, bh) {
      return Math.floor(Jh(hh) / 8) - Th[bh[0]][hh] * Hh[bh[0]][hh]
    }

    function ah(hh, bh) {
      const Bh = bh.map((hh => 0));
      for (const xh of hh) {
        const hh = xh ^ Bh.shift();
        Bh.push(0), bh.forEach(((bh, xh) => Bh[xh] ^= Nh(bh, hh)))
      }
      return Bh
    }

    function Nh(hh, bh) {
      if (hh >>> 8 !== 0 || bh >>> 8 !== 0) throw new RangeError("Byte out of range");
      let Bh = 0;
      for (let xh = 7; xh >= 0; xh--) Bh = Bh << 1 ^ 285 * (Bh >>> 7), Bh ^= (bh >>> xh & 1) * hh;
      return Bh
    }

    function gh(hh, bh) {
      const {
        ecc: Bh = "L",
        boostEcc: Zh = !1,
        minVersion: Rh = 1,
        maxVersion: nh = 40,
        maskPattern: Th = -1,
        border: Hh = 1
      } = bh || {}, Xh = "string" === typeof hh ? "" === (Kh = hh) ? [] : Lh(Kh) ? [Yh(Kh)] : ph(Kh) ? [Qh(Kh)] : [ih(Ih(Kh))] : Array.isArray(hh) ? [ih(hh)] : void 0;
      var Kh;
      if (!Xh) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof hh);
      const mh = function(hh, bh) {
          let Bh, xh, vh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Zh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            Rh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            nh = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(oh <= vh && vh <= Zh && Zh <= Wh) || Rh < -1 || Rh > 7) throw new RangeError("Invalid value");
          for (Bh = vh;; Bh++) {
            const Vh = 8 * Sh(Bh, bh),
              kh = dh(hh, Bh);
            if (kh <= Vh) {
              xh = kh;
              break
            }
            if (Bh >= Zh) throw new RangeError("Data too long")
          }
          for (const oh of [Vh, kh, Oh]) nh && xh <= 8 * Sh(Bh, oh) && (bh = oh);
          const Th = [];
          for (const Vh of hh) {
            fh(Vh.mode[0], 4, Th), fh(Vh.numChars, Ch(Vh.mode, Bh), Th);
            for (const hh of Vh.getData()) Th.push(hh)
          }
          const Hh = 8 * Sh(Bh, bh);
          fh(0, Math.min(4, Hh - Th.length), Th), fh(0, (8 - Th.length % 8) % 8, Th);
          for (let Vh = 236; Th.length < Hh; Vh ^= 253) fh(Vh, 8, Th);
          const Xh = Array.from({
            length: Math.ceil(Th.length / 8)
          }, (() => 0));
          return Th.forEach(((hh, bh) => Xh[bh >>> 3] |= hh << 7 - (7 & bh))), new th(Bh, bh, Xh, Rh)
        }(Xh, vh[Bh], Rh, nh, Th, Zh),
        wh = function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!bh) return hh;
          const {
            size: Bh
          } = hh, Vh = Bh + 2 * bh;
          hh.size = Vh, hh.data.forEach((hh => {
            for (let Bh = 0; Bh < bh; Bh++) hh.unshift(!1), hh.push(!1)
          }));
          for (let xh = 0; xh < bh; xh++) hh.data.unshift(Array.from({
            length: Vh
          }, (hh => !1))), hh.data.push(Array.from({
            length: Vh
          }, (hh => !1)));
          const kh = xh.Border;
          hh.types.forEach((hh => {
            for (let Bh = 0; Bh < bh; Bh++) hh.unshift(kh), hh.push(kh)
          }));
          for (let xh = 0; xh < bh; xh++) hh.types.unshift(Array.from({
            length: Vh
          }, (hh => kh))), hh.types.push(Array.from({
            length: Vh
          }, (hh => kh)));
          return hh
        }({
          version: mh.version,
          maskPattern: mh.mask,
          size: mh.size,
          data: mh.modules,
          types: mh.types
        }, Hh);
      return bh?.invert && (wh.data = wh.data.map((hh => hh.map((hh => !hh))))), bh?.onEncoded?.(wh), wh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);