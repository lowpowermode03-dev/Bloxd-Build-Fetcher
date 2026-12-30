export const id = 1;
export const ids = [1];
export const modules = {
  45319: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      drawBlockIcon: () => PD,
      drawBlockIconUrl: () => ND,
      getDrawnBlockIcon: () => AD,
      resetBlockIconDrawingForTests: () => WD
    });
    var cD = aD(45325);
    const mD = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      kD = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      TD = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      vD = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: {
          corner: 1 / 8
        }
      },
      nD = {
        ...vD,
        frameEdges: {
          corner: 0
        }
      },
      sD = 1 / 32;
    const ID = 1e-6;

    function uD(DD, ED, aD) {
      const cD = (Math.min(ED - 1, Math.floor(DD * ED)) + .5) / ED;
      return Math.floor((cD < aD ? cD + aD : cD > 1 - aD ? cD - aD : cD) * ED)
    }

    function yD(DD, ED, aD, cD) {
      let {
        origin: mD,
        across: kD,
        down: TD,
        texture: vD,
        rect: [nD, sD, yD, SD],
        shade: CD,
        corners: FD
      } = cD;
      const jD = kD.x * TD.y - kD.y * TD.x;
      if (Math.abs(jD) < 1e-9) return;
      const VD = [mD.x, mD.x + kD.x, mD.x + TD.x, mD.x + kD.x + TD.x],
        eD = [mD.y, mD.y + kD.y, mD.y + TD.y, mD.y + kD.y + TD.y],
        bD = Math.max(0, Math.floor(Math.min(...VD))),
        WD = Math.min(aD - 1, Math.ceil(Math.max(...VD))),
        wD = Math.max(0, Math.floor(Math.min(...eD))),
        MD = Math.min(aD - 1, Math.ceil(Math.max(...eD)));
      for (let AD = wD; AD <= MD; AD++)
        for (let cD = bD; cD <= WD; cD++) {
          const VD = cD + .5 - mD.x,
            eD = AD + .5 - mD.y,
            bD = (VD * TD.y - eD * TD.x) / jD,
            WD = (kD.x * eD - kD.y * VD) / jD;
          if (bD < -ID || bD > 1 + ID || WD < -ID || WD > 1 + ID) continue;
          const wD = AD * aD + cD;
          ED[wD] = 1;
          const MD = nD + Math.min(Math.max(bD, 0), 1) * (yD - nD),
            PD = sD + Math.min(Math.max(WD, 0), 1) * (SD - sD),
            ND = uD(MD, vD.width, FD.u),
            GD = 4 * (uD(PD, vD.height, FD.v) * vD.width + ND),
            tD = vD.pixels[GD + 3] / 255;
          if (0 === tD) continue;
          const KD = 4 * wD,
            HD = DD[KD + 3] / 255 * (1 - tD),
            QD = tD + HD;
          for (let ED = 0; ED < 3; ED++) DD[KD + ED] = (vD.pixels[GD + ED] * CD * tD + DD[KD + ED] * HD) / QD;
          DD[KD + 3] = 255 * QD
        }
    }
    var SD = aD(45089),
      CD = aD(45077),
      FD = aD(45091);
    const jD = new Map,
      VD = new Map,
      eD = new Map,
      bD = new Map;

    function WD() {
      jD.clear(), VD.clear(), eD.clear(), bD.clear()
    }

    function wD(DD, ED, aD) {
      return `${ED}|${aD}|${DD}`
    }

    function MD(DD, ED, aD) {
      let cD = DD.get(ED);
      return void 0 === cD && (cD = aD().catch((aD => {
        throw DD.delete(ED), aD
      })), DD.set(ED, cD)), cD
    }

    function AD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return VD.get(wD(DD, ED, aD))
    }

    function PD(DD, ED, aD, cD) {
      const mD = wD(DD, ED, aD);
      return MD(jD, mD, (async () => {
        const kD = await GD(cD(DD), ED, aD);
        return VD.set(mD, kD), kD
      }))
    }

    function ND(DD, ED, aD, cD) {
      return MD(eD, wD(DD, ED, aD), (async () => {
        const mD = cD(DD),
          kD = await (0, CD.c)(mD, ED, aD);
        if (null !== kD) return kD;
        const TD = await GD(mD, ED, aD);
        return (0, FD.m)("encodeMs", (() => TD.toDataURL()))
      }))
    }
    async function GD(DD, ED, aD) {
      let {
        top: ID,
        left: uD,
        right: SD,
        itemType: CD
      } = DD;
      const [jD, VD, eD] = await Promise.all([tD(ID), tD(uD), tD(SD)]);
      return (0, FD.i)(!1), (0, FD.m)("rasterMs", (() => {
        const DD = function(DD, ED, aD, mD) {
            var kD, TD;
            const vD = (0, cD.j)(aD, mD),
              nD = vD * cD.e.across,
              ID = vD * cD.e.down,
              uD = vD * cD.e.up,
              SD = Math.max(...ED.boxes.map((DD => DD[4]))),
              CD = aD / 2,
              FD = ID + (aD - ID - ID - SD * uD) / 2,
              jD = (DD, ED, aD) => ({
                x: CD + (DD - aD) * nD,
                y: FD - ID + (DD + aD) * ID + (SD - ED) * uD
              }),
              VD = function(DD, aD, cD, mD, kD, TD) {
                let vD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
                  u: 0,
                  v: 0
                };
                return {
                  origin: DD,
                  across: {
                    x: aD.x - DD.x,
                    y: aD.y - DD.y
                  },
                  down: {
                    x: cD.x - DD.x,
                    y: cD.y - DD.y
                  },
                  texture: mD,
                  rect: ED.cropFaces ? kD : [0, 0, 1, 1],
                  shade: TD,
                  corners: vD
                }
              },
              eD = new Uint8ClampedArray(aD * aD * 4),
              bD = new Uint8Array(aD * aD),
              WD = cD.i,
              wD = null !== (kD = null === (TD = ED.frameEdges) || void 0 === TD ? void 0 : TD.corner) && void 0 !== kD ? kD : 0;
            for (const [cD, MD, AD, PD, ND, GD] of ED.boxes) {
              const mD = VD(jD(PD, ND, GD), jD(PD, ND, AD), jD(PD, MD, GD), DD.right, ED.frameEdges ? [0, 1 - ND, sD, 1 - MD] : [1 - GD, 1 - ND, 1 - AD, 1 - MD], WD.right, {
                  u: 0,
                  v: wD
                }),
                kD = VD(jD(cD, ND, GD), jD(PD, ND, GD), jD(cD, MD, GD), DD.left, [cD, 1 - ND, PD, 1 - MD], WD.left),
                TD = VD(jD(cD, ND, AD), jD(PD, ND, AD), jD(cD, ND, GD), DD.top, ED.frameEdges ? [cD, 1 - sD, PD, 1] : [cD, AD, PD, GD], WD.top, {
                  u: wD,
                  v: 0
                });
              for (const DD of [mD, kD, TD]) yD(eD, bD, aD, DD)
            }
            return (0, cD.m)(eD, aD, mD, (DD => 1 === bD[DD])), eD
          }({
            top: jD,
            left: VD,
            right: eD
          }, function(DD) {
            switch (DD) {
              case "CubeBlock":
                return mD;
              case "SlabBlock":
                return kD;
              case "StairsBlock":
                return TD;
              case "PaneBlock":
                return vD;
              case "PatternedPaneBlock":
                return nD
            }
          }(CD), ED, aD),
          ID = document.createElement("canvas");
        ID.width = ED, ID.height = ED;
        const uD = ID.getContext("2d", {
          willReadFrequently: !0
        });
        if (!uD) throw new Error("Failed to get 2D context");
        return uD.putImageData(new ImageData(DD, ED, ED), 0, 0), ID
      }))
    }

    function tD(DD) {
      return MD(bD, (0, SD.c)(DD), (async () => {
        if ("string" === typeof DD) return KD(DD);
        const {
          sheetUrl: ED,
          top: aD,
          size: cD,
          fileUrl: mD
        } = DD;
        try {
          return HD(await (0, CD.l)(ED), aD, cD, cD)
        } catch {
          return KD(mD)
        }
      }))
    }
    async function KD(DD) {
      const ED = await (0, CD.j)(DD);
      return HD(ED, 0, ED.width, ED.height)
    }

    function HD(DD, ED, aD, cD) {
      return (0, FD.m)("textureMs", (() => {
        const mD = document.createElement("canvas");
        mD.width = aD, mD.height = cD;
        const kD = mD.getContext("2d", {
          willReadFrequently: !0
        });
        if (!kD) throw new Error("Failed to get 2D context");
        return kD.drawImage(DD, 0, ED, aD, cD, 0, 0, aD, cD), {
          width: aD,
          height: cD,
          pixels: kD.getImageData(0, 0, aD, cD).data
        }
      }))
    }
  },
  45089: (DD, ED, aD) => {
    function cD(DD) {
      return "string" === typeof DD ? DD : DD.key
    }
    aD.d(ED, {
      b: () => mD,
      c: () => cD
    });
    class mD {
      constructor(DD, ED) {
        this.layout = ED, this.layers = new Map;
        const aD = DD.split("\n"),
          cD = ED.imagesPerAtlas.reduce(((DD, ED) => DD + ED), 0);
        aD.length === cD && ED.blockAtlasUrls.length === ED.imagesPerAtlas.length ? aD.forEach(((DD, ED) => {
          this.layers.set(DD, ED)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${aD.length} texture names for the built atlas's ${cD} layers`)
      }
      cell(DD, ED) {
        const aD = this.layers.get(DD);
        if (void 0 === aD) return null;
        const {
          blockAtlasUrls: cD,
          imagesPerAtlas: mD,
          blockAtlasWidth: kD
        } = this.layout;
        let TD = 0,
          vD = aD;
        for (; vD >= mD[TD];) vD -= mD[TD], TD++;
        return {
          key: `atlas:${aD}`,
          sheetUrl: cD[TD],
          top: vD * kD,
          size: kD,
          fileUrl: ED
        }
      }
    }
  },
  45325: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      i: () => nD,
      j: () => TD,
      m: () => yD,
      p: () => sD
    });
    const cD = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      mD = .6,
      kD = {
        width: 2 * cD.across,
        height: 2 * cD.down + cD.up
      };

    function TD(DD, ED) {
      const aD = ED > 0 ? ED + 1 : 0,
        TD = DD * mD - ED / cD.across;
      return Math.max(0, Math.min(TD, (DD - 2 * aD) / kD.height))
    }
    const vD = [15, 15, 15],
      nD = {
        top: 1,
        left: .85,
        right: .7
      };

    function sD(DD, ED, aD, cD) {
      const {
        vertices: mD,
        uvs: vD,
        indices: nD,
        shades: sD
      } = DD, ID = function(DD, ED) {
        const aD = TD(DD, ED),
          cD = kD.width * aD,
          mD = kD.height * aD;
        return {
          left: (DD - cD) / 2,
          top: (DD - mD) / 2,
          width: cD,
          height: mD
        }
      }(aD, cD), uD = new Float32Array(mD.length);
      for (let kD = 0; kD < mD.length; kD += 3) uD[kD] = ID.left + mD[kD] * ID.width, uD[kD + 1] = ID.top + mD[kD + 1] * ID.height, uD[kD + 2] = mD[kD + 2];
      const SD = new Float32Array(aD * aD).fill(-1 / 0),
        CD = new Uint8ClampedArray(aD * aD * 4),
        FD = 255 * DD.alphaCutoff;
      for (let kD = 0; kD < nD.length; kD += 3) {
        const [DD, cD, mD] = [nD[kD], nD[kD + 1], nD[kD + 2]], [TD, ID, yD] = [3 * DD, 3 * cD, 3 * mD], [jD, VD, eD, bD, WD, wD] = [uD[TD], uD[TD + 1], uD[ID], uD[ID + 1], uD[yD], uD[yD + 1]], MD = (eD - jD) * (wD - VD) - (WD - jD) * (bD - VD);
        if (Math.abs(MD) < 1e-9) continue;
        const AD = sD[kD / 3],
          [PD, ND, GD, tD, KD, HD] = [vD[2 * DD], vD[2 * DD + 1], vD[2 * cD], vD[2 * cD + 1], vD[2 * mD], vD[2 * mD + 1]],
          QD = Math.max(0, Math.floor(Math.min(jD, eD, WD))),
          rD = Math.min(aD - 1, Math.ceil(Math.max(jD, eD, WD))),
          qD = Math.max(0, Math.floor(Math.min(VD, bD, wD))),
          BD = Math.min(aD - 1, Math.ceil(Math.max(VD, bD, wD)));
        for (let kD = qD; kD <= BD; kD++)
          for (let DD = QD; DD <= rD; DD++) {
            const [cD, mD] = [DD + .5, kD + .5], vD = ((cD - jD) * (wD - VD) - (WD - jD) * (mD - VD)) / MD, nD = ((eD - jD) * (mD - VD) - (cD - jD) * (bD - VD)) / MD, sD = 1 - vD - nD;
            if (sD < 0 || vD < 0 || nD < 0) continue;
            const QD = sD * uD[TD + 2] + vD * uD[ID + 2] + nD * uD[yD + 2],
              rD = kD * aD + DD;
            if (QD <= SD[rD]) continue;
            const qD = Math.max(0, Math.min(ED.width - 1, Math.floor((sD * PD + vD * GD + nD * KD) * ED.width))),
              BD = 4 * (Math.max(0, Math.min(ED.height - 1, Math.floor((sD * ND + vD * tD + nD * HD) * ED.height))) * ED.width + qD);
            ED.pixels[BD + 3] < FD || (SD[rD] = QD, CD[4 * rD] = ED.pixels[BD] * AD, CD[4 * rD + 1] = ED.pixels[BD + 1] * AD, CD[4 * rD + 2] = ED.pixels[BD + 2] * AD, CD[4 * rD + 3] = 255)
          }
      }
      return yD(CD, aD, cD), CD
    }
    let ID = NaN,
      uD = new Int32Array(0);

    function yD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ED => 0 !== DD[4 * ED + 3];
      const mD = new Uint8Array(ED * ED);
      for (let vD = 0; vD < ED * ED; vD++) mD[vD] = cD(vD) ? 1 : 0;
      const kD = (DD, aD) => DD >= 0 && aD >= 0 && DD < ED && aD < ED && 0 === mD[aD * ED + DD],
        TD = new Float32Array(ED * ED).fill(1 / 0),
        nD = function(DD) {
          if (DD !== ID) {
            const ED = Math.ceil(DD + 1),
              aD = [];
            for (let cD = -ED; cD <= ED; cD++)
              for (let mD = -ED; mD <= ED; mD++) {
                const ED = mD * mD + cD * cD;
                ED > 0 && ED < (DD + 1) ** 2 && aD.push(mD, cD, ED)
              }
            ID = DD, uD = Int32Array.from(aD)
          }
          return uD
        }(aD);
      for (let vD = 0; vD < ED; vD++)
        for (let DD = 0; DD < ED; DD++) {
          if (1 === mD[vD * ED + DD] && (kD(DD - 1, vD) || kD(DD + 1, vD) || kD(DD, vD - 1) || kD(DD, vD + 1)))
            for (let aD = 0; aD < nD.length; aD += 3) {
              const cD = DD + nD[aD],
                mD = vD + nD[aD + 1];
              if (cD >= 0 && mD >= 0 && cD < ED && mD < ED) {
                const DD = mD * ED + cD;
                TD[DD] = Math.min(TD[DD], nD[aD + 2])
              }
            }
        }
      for (let sD = 0; sD < ED * ED; sD++) 1 !== mD[sD] && TD[sD] !== 1 / 0 && (DD.set(vD, 4 * sD), DD[4 * sD + 3] = Math.round(255 * Math.min(1, aD + 1 - Math.sqrt(TD[sD]))))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);