export const id = 1;
export const ids = [1];
export const modules = {
  45243: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      drawBlockIcon: () => RC,
      drawBlockIconUrl: () => OC,
      getDrawnBlockIcon: () => HC,
      resetBlockIconDrawingForTests: () => WC
    });
    var IC = zC(45251);
    const wC = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      cC = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      gC = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      yC = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: {
          corner: 1 / 8
        }
      },
      kC = {
        ...yC,
        frameEdges: {
          corner: 0
        }
      },
      GC = 1 / 32;

    function vC(CC) {
      switch (CC) {
        case "CubeBlock":
          return wC;
        case "SlabBlock":
          return cC;
        case "StairsBlock":
          return gC;
        case "PaneBlock":
          return yC;
        case "PatternedPaneBlock":
          return kC
      }
    }

    function pC(CC, FC, zC, wC) {
      var cC, gC;
      const yC = (0, IC.g)(zC, wC),
        kC = yC * IC.c.across,
        vC = yC * IC.c.down,
        pC = yC * IC.c.up,
        nC = Math.max(...FC.boxes.map((CC => CC[4]))),
        MC = zC / 2,
        iC = vC + (zC - vC - vC - nC * pC) / 2,
        tC = (CC, FC, zC) => ({
          x: MC + (CC - zC) * kC,
          y: iC - vC + (CC + zC) * vC + (nC - FC) * pC
        }),
        JC = function(CC, zC, IC, wC, cC, gC) {
          let yC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            u: 0,
            v: 0
          };
          return {
            origin: CC,
            across: {
              x: zC.x - CC.x,
              y: zC.y - CC.y
            },
            down: {
              x: IC.x - CC.x,
              y: IC.y - CC.y
            },
            texture: wC,
            rect: FC.cropFaces ? cC : [0, 0, 1, 1],
            shade: gC,
            corners: yC
          }
        },
        fC = new Uint8ClampedArray(zC * zC * 4),
        UC = new Uint8Array(zC * zC),
        SC = IC.f,
        PC = null !== (cC = null === (gC = FC.frameEdges) || void 0 === gC ? void 0 : gC.corner) && void 0 !== cC ? cC : 0;
      for (const [IC, WC, VC, aC, HC, RC] of FC.boxes) {
        const wC = JC(tC(aC, HC, RC), tC(aC, HC, VC), tC(aC, WC, RC), CC.right, FC.frameEdges ? [0, 1 - HC, GC, 1 - WC] : [1 - RC, 1 - HC, 1 - VC, 1 - WC], SC.right, {
            u: 0,
            v: PC
          }),
          cC = JC(tC(IC, HC, RC), tC(aC, HC, RC), tC(IC, WC, RC), CC.left, [IC, 1 - HC, aC, 1 - WC], SC.left),
          gC = JC(tC(IC, HC, VC), tC(aC, HC, VC), tC(IC, HC, RC), CC.top, FC.frameEdges ? [IC, 1 - GC, aC, 1] : [IC, VC, aC, RC], SC.top, {
            u: PC,
            v: 0
          });
        for (const CC of [wC, cC, gC]) NC(fC, UC, zC, CC)
      }
      return (0, IC.k)(fC, zC, wC, (CC => 1 === UC[CC])), fC
    }
    const nC = 1e-6;

    function MC(CC, FC, zC) {
      const IC = (Math.min(FC - 1, Math.floor(CC * FC)) + .5) / FC;
      return Math.floor((IC < zC ? IC + zC : IC > 1 - zC ? IC - zC : IC) * FC)
    }

    function NC(CC, FC, zC, IC) {
      let {
        origin: wC,
        across: cC,
        down: gC,
        texture: yC,
        rect: [kC, GC, vC, pC],
        shade: NC,
        corners: iC
      } = IC;
      const tC = cC.x * gC.y - cC.y * gC.x;
      if (Math.abs(tC) < 1e-9) return;
      const JC = [wC.x, wC.x + cC.x, wC.x + gC.x, wC.x + cC.x + gC.x],
        fC = [wC.y, wC.y + cC.y, wC.y + gC.y, wC.y + cC.y + gC.y],
        UC = Math.max(0, Math.floor(Math.min(...JC))),
        SC = Math.min(zC - 1, Math.ceil(Math.max(...JC))),
        PC = Math.max(0, Math.floor(Math.min(...fC))),
        WC = Math.min(zC - 1, Math.ceil(Math.max(...fC)));
      for (let VC = PC; VC <= WC; VC++)
        for (let IC = UC; IC <= SC; IC++) {
          const JC = IC + .5 - wC.x,
            fC = VC + .5 - wC.y,
            UC = (JC * gC.y - fC * gC.x) / tC,
            SC = (cC.x * fC - cC.y * JC) / tC;
          if (UC < -nC || UC > 1 + nC || SC < -nC || SC > 1 + nC) continue;
          const PC = VC * zC + IC;
          FC[PC] = 1;
          const WC = kC + Math.min(Math.max(UC, 0), 1) * (vC - kC),
            aC = GC + Math.min(Math.max(SC, 0), 1) * (pC - GC),
            HC = MC(WC, yC.width, iC.u),
            RC = 4 * (MC(aC, yC.height, iC.v) * yC.width + HC),
            OC = yC.pixels[RC + 3] / 255;
          if (0 === OC) continue;
          const bC = 4 * PC,
            xC = CC[bC + 3] / 255 * (1 - OC),
            ZC = OC + xC;
          for (let FC = 0; FC < 3; FC++) CC[bC + FC] = (yC.pixels[RC + FC] * NC * OC + CC[bC + FC] * xC) / ZC;
          CC[bC + 3] = 255 * ZC
        }
    }
    var iC = zC(44986),
      tC = zC(44978),
      JC = zC(44992);
    const fC = new Map,
      UC = new Map,
      SC = new Map,
      PC = new Map;

    function WC() {
      fC.clear(), UC.clear(), SC.clear(), PC.clear()
    }

    function VC(CC, FC, zC) {
      return `${FC}|${zC}|${CC}`
    }

    function aC(CC, FC, zC) {
      let IC = CC.get(FC);
      return void 0 === IC && (IC = zC().catch((zC => {
        throw CC.delete(FC), zC
      })), CC.set(FC, IC)), IC
    }

    function HC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return UC.get(VC(CC, FC, zC))
    }

    function RC(CC, FC, zC, IC) {
      const wC = VC(CC, FC, zC);
      return aC(fC, wC, (async () => {
        const cC = await bC(IC(CC), FC, zC);
        return UC.set(wC, cC), cC
      }))
    }

    function OC(CC, FC, zC, IC) {
      return aC(SC, VC(CC, FC, zC), (async () => {
        const wC = IC(CC),
          cC = await (0, tC.d)(wC, FC, zC);
        if (null !== cC) return cC;
        const gC = await bC(wC, FC, zC);
        return (0, JC.r)("encodeMs", (() => gC.toDataURL()))
      }))
    }
    async function bC(CC, FC, zC) {
      let {
        top: IC,
        left: wC,
        right: cC,
        itemType: gC
      } = CC;
      const [yC, kC, GC] = await Promise.all([xC(IC), xC(wC), xC(cC)]);
      return (0, JC.m)(!1), (0, JC.r)("rasterMs", (() => {
        const CC = pC({
            top: yC,
            left: kC,
            right: GC
          }, vC(gC), FC, zC),
          IC = document.createElement("canvas");
        IC.width = FC, IC.height = FC;
        const wC = IC.getContext("2d", {
          willReadFrequently: !0
        });
        if (!wC) throw new Error("Failed to get 2D context");
        return wC.putImageData(new ImageData(CC, FC, FC), 0, 0), IC
      }))
    }

    function xC(CC) {
      return aC(PC, (0, iC.c)(CC), (async () => {
        if ("string" === typeof CC) return ZC(CC);
        const {
          sheetUrl: FC,
          top: zC,
          size: IC,
          fileUrl: wC
        } = CC;
        try {
          return EC(await (0, tC.r)(FC), zC, IC, IC)
        } catch {
          return ZC(wC)
        }
      }))
    }
    async function ZC(CC) {
      const FC = await (0, tC.q)(CC);
      return EC(FC, 0, FC.width, FC.height)
    }

    function EC(CC, FC, zC, IC) {
      return (0, JC.r)("textureMs", (() => {
        const wC = document.createElement("canvas");
        wC.width = zC, wC.height = IC;
        const cC = wC.getContext("2d", {
          willReadFrequently: !0
        });
        if (!cC) throw new Error("Failed to get 2D context");
        return cC.drawImage(CC, 0, FC, zC, IC, 0, 0, zC, IC), {
          width: zC,
          height: IC,
          pixels: cC.getImageData(0, 0, zC, IC).data
        }
      }))
    }
  },
  44986: (CC, FC, zC) => {
    function IC(CC) {
      return "string" === typeof CC ? CC : CC.key
    }
    zC.d(FC, {
      b: () => wC,
      c: () => IC
    });
    class wC {
      constructor(CC, FC) {
        this.layout = FC, this.layers = new Map;
        const zC = CC.split("\n"),
          IC = FC.imagesPerAtlas.reduce(((CC, FC) => CC + FC), 0);
        zC.length === IC && FC.blockAtlasUrls.length === FC.imagesPerAtlas.length ? zC.forEach(((CC, FC) => {
          this.layers.set(CC, FC)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${zC.length} texture names for the built atlas's ${IC} layers`)
      }
      cell(CC, FC) {
        const zC = this.layers.get(CC);
        if (void 0 === zC) return null;
        const {
          blockAtlasUrls: IC,
          imagesPerAtlas: wC,
          blockAtlasWidth: cC
        } = this.layout;
        let gC = 0,
          yC = zC;
        for (; yC >= wC[gC];) yC -= wC[gC], gC++;
        return {
          key: `atlas:${zC}`,
          sheetUrl: IC[gC],
          top: yC * cC,
          size: cC,
          fileUrl: FC
        }
      }
    }
  },
  45251: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC,
      f: () => GC,
      g: () => gC,
      k: () => NC,
      n: () => vC
    });
    const IC = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      wC = .6,
      cC = {
        width: 2 * IC.across,
        height: 2 * IC.down + IC.up
      };

    function gC(CC, FC) {
      const zC = FC > 0 ? FC + 1 : 0,
        gC = CC * wC - FC / IC.across;
      return Math.max(0, Math.min(gC, (CC - 2 * zC) / cC.height))
    }

    function yC(CC, FC) {
      const zC = gC(CC, FC),
        IC = cC.width * zC,
        wC = cC.height * zC;
      return {
        left: (CC - IC) / 2,
        top: (CC - wC) / 2,
        width: IC,
        height: wC
      }
    }
    const kC = [15, 15, 15],
      GC = {
        top: 1,
        left: .85,
        right: .7
      };

    function vC(CC, FC, zC, IC) {
      const {
        vertices: wC,
        uvs: cC,
        indices: gC,
        shades: kC
      } = CC, GC = yC(zC, IC), vC = new Float32Array(wC.length);
      for (let yC = 0; yC < wC.length; yC += 3) vC[yC] = GC.left + wC[yC] * GC.width, vC[yC + 1] = GC.top + wC[yC + 1] * GC.height, vC[yC + 2] = wC[yC + 2];
      const pC = new Float32Array(zC * zC).fill(-1 / 0),
        nC = new Uint8ClampedArray(zC * zC * 4),
        MC = 255 * CC.alphaCutoff;
      for (let yC = 0; yC < gC.length; yC += 3) {
        const [CC, IC, wC] = [gC[yC], gC[yC + 1], gC[yC + 2]], [GC, NC, iC] = [3 * CC, 3 * IC, 3 * wC], [tC, JC, fC, UC, SC, PC] = [vC[GC], vC[GC + 1], vC[NC], vC[NC + 1], vC[iC], vC[iC + 1]], WC = (fC - tC) * (PC - JC) - (SC - tC) * (UC - JC);
        if (Math.abs(WC) < 1e-9) continue;
        const VC = kC[yC / 3],
          [aC, HC, RC, OC, bC, xC] = [cC[2 * CC], cC[2 * CC + 1], cC[2 * IC], cC[2 * IC + 1], cC[2 * wC], cC[2 * wC + 1]],
          ZC = Math.max(0, Math.floor(Math.min(tC, fC, SC))),
          EC = Math.min(zC - 1, Math.ceil(Math.max(tC, fC, SC))),
          QC = Math.max(0, Math.floor(Math.min(JC, UC, PC))),
          DC = Math.min(zC - 1, Math.ceil(Math.max(JC, UC, PC)));
        for (let cC = QC; cC <= DC; cC++)
          for (let CC = ZC; CC <= EC; CC++) {
            const [IC, wC] = [CC + .5, cC + .5], gC = ((IC - tC) * (PC - JC) - (SC - tC) * (wC - JC)) / WC, yC = ((fC - tC) * (wC - JC) - (IC - tC) * (UC - JC)) / WC, kC = 1 - gC - yC;
            if (kC < 0 || gC < 0 || yC < 0) continue;
            const ZC = kC * vC[GC + 2] + gC * vC[NC + 2] + yC * vC[iC + 2],
              EC = cC * zC + CC;
            if (ZC <= pC[EC]) continue;
            const QC = Math.max(0, Math.min(FC.width - 1, Math.floor((kC * aC + gC * RC + yC * bC) * FC.width))),
              DC = 4 * (Math.max(0, Math.min(FC.height - 1, Math.floor((kC * HC + gC * OC + yC * xC) * FC.height))) * FC.width + QC);
            FC.pixels[DC + 3] < MC || (pC[EC] = ZC, nC[4 * EC] = FC.pixels[DC] * VC, nC[4 * EC + 1] = FC.pixels[DC + 1] * VC, nC[4 * EC + 2] = FC.pixels[DC + 2] * VC, nC[4 * EC + 3] = 255)
          }
      }
      return NC(nC, zC, IC), nC
    }
    let pC = NaN,
      nC = new Int32Array(0);

    function MC(CC) {
      if (CC !== pC) {
        const FC = Math.ceil(CC + 1),
          zC = [];
        for (let IC = -FC; IC <= FC; IC++)
          for (let wC = -FC; wC <= FC; wC++) {
            const FC = wC * wC + IC * IC;
            FC > 0 && FC < (CC + 1) ** 2 && zC.push(wC, IC, FC)
          }
        pC = CC, nC = Int32Array.from(zC)
      }
      return nC
    }

    function NC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FC => 0 !== CC[4 * FC + 3];
      const wC = new Uint8Array(FC * FC);
      for (let kC = 0; kC < FC * FC; kC++) wC[kC] = IC(kC) ? 1 : 0;
      const cC = (CC, zC) => CC >= 0 && zC >= 0 && CC < FC && zC < FC && 0 === wC[zC * FC + CC],
        gC = new Float32Array(FC * FC).fill(1 / 0),
        yC = MC(zC);
      for (let kC = 0; kC < FC; kC++)
        for (let CC = 0; CC < FC; CC++) {
          if (1 === wC[kC * FC + CC] && (cC(CC - 1, kC) || cC(CC + 1, kC) || cC(CC, kC - 1) || cC(CC, kC + 1)))
            for (let zC = 0; zC < yC.length; zC += 3) {
              const IC = CC + yC[zC],
                wC = kC + yC[zC + 1];
              if (IC >= 0 && wC >= 0 && IC < FC && wC < FC) {
                const CC = wC * FC + IC;
                gC[CC] = Math.min(gC[CC], yC[zC + 2])
              }
            }
        }
      for (let GC = 0; GC < FC * FC; GC++) 1 !== wC[GC] && gC[GC] !== 1 / 0 && (CC.set(kC, 4 * GC), CC[4 * GC + 3] = Math.round(255 * Math.min(1, zC + 1 - Math.sqrt(gC[GC]))))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);