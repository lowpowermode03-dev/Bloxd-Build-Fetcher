export const id = 103;
export const ids = [103];
export const modules = {
  10608: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      d: () => cD,
      g: () => mD,
      h: () => yD,
      l: () => uD,
      n: () => TD,
      o: () => sD,
      q: () => nD
    });
    const cD = ["nx", "px", "ny", "py", "nz", "pz"],
      mD = 56 == aD.j ? [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ] : null,
      kD = 63;

    function TD(DD) {
      return 1 ^ DD
    }

    function vD(DD) {
      return `${DD}|meta|single`
    }

    function nD(DD, ED) {
      return !0 === ED[DD].connectedTexture && vD(DD) in ED
    }

    function sD(DD, ED) {
      if (ED === kD) return DD;
      if (0 === ED) return vD(DD);
      return `${DD}|meta|conn|${cD.filter(((DD,aD)=>ED>>aD&1)).join("_")}`
    }

    function ID(DD) {
      const ED = {
        ...DD
      };
      return delete ED.connectedTexture, ED
    }

    function uD(DD) {
      const ED = {};
      for (const [aD, cD] of Object.entries(DD)) ED[vD(aD)] = ID(cD);
      return ED
    }

    function yD(DD) {
      const ED = {};
      for (const [aD, cD] of Object.entries(DD))
        for (let DD = 1; DD < kD; DD++) ED[sD(aD, DD)] = ID(cD);
      return ED
    }
  },
  10610: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => oD,
      E: () => zD,
      G: () => LD,
      H: () => SD,
      J: () => CD,
      L: () => wD,
      O: () => jD,
      Q: () => ND,
      S: () => MD,
      T: () => WD,
      V: () => KD,
      Z: () => bD,
      ab: () => VD,
      bb: () => AD,
      d: () => sD,
      db: () => PD,
      e: () => kD,
      fb: () => vD,
      g: () => TD,
      hb: () => HD,
      k: () => uD,
      o: () => nD,
      q: () => ID,
      u: () => BD,
      y: () => iD
    });
    var cD = aD(148),
      mD = aD(10608);
    const kD = 1,
      TD = 2;

    function vD(DD) {
      return DD === kD ? TD : kD
    }
    const nD = 3,
      sD = 51,
      ID = 12,
      uD = [17, 33, 18, 34, 19, 35, 49, 50, 51];

    function yD(DD) {
      return DD === TD ? 3 : 48
    }

    function SD(DD, ED) {
      return DD === nD ? ED & sD : yD(DD)
    }

    function CD(DD) {
      const ED = 3 === (3 & DD);
      return ED === (48 === (48 & DD)) ? void 0 : ED ? TD : kD
    }

    function FD(DD, ED) {
      const aD = 1 === ED || 16 === ED;
      return DD === kD ? aD ? 32 : 16 : aD ? 1 : 2
    }

    function jD(DD) {
      return 1 === (3 & DD) === (16 === (48 & DD)) ? TD : kD
    }

    function VD(DD) {
      const ED = 3 & DD,
        aD = 48 & DD;
      return (1 === ED || 2 === ED) && (16 === aD || 32 === aD)
    }
    const eD = uD.filter(VD);

    function bD(DD, ED) {
      return VD(DD) && ED !== jD(DD)
    }

    function WD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const mD = ED & sD,
        vD = VD(aD),
        ID = DD => ({
          kind: DD,
          arms: yD(DD)
        }),
        uD = ED => VD(ED) ? {
          kind: nD,
          arms: ED,
          sheet: null !== DD && void 0 !== DD ? DD : jD(ED)
        } : {
          kind: nD,
          arms: ED
        };
      if (0 === mD) return ID(null !== DD && void 0 !== DD ? DD : TD);
      if (vD && 0 === (mD & ~aD) && 0 === (aD & ~mD & cD)) return uD(aD);
      if (0 !== (3 & mD) && 0 !== (48 & mD)) return uD(mD);
      const SD = 0 === (48 & mD) ? TD : kD;
      return vD || void 0 === DD || DD === SD || mD === yD(SD) || 0 !== (FD(DD, mD) & cD) ? ID(SD) : uD(FD(DD, mD) | mD)
    }

    function wD(DD) {
      return DD === TD ? 15 : DD === kD ? 60 : 12
    }

    function MD(DD) {
      return `${DD} Pane`
    }

    function AD(DD) {
      return /^Patterned .+ Glass$/.test(DD)
    }

    function PD(DD) {
      return /^Patterned .+ Glass Pane(\||$)/.test(DD)
    }

    function ND(DD) {
      const ED = DD === TD ? 0 : 2;
      return Array.from({
        length: 16
      }, ((DD, aD) => aD << ED))
    }

    function GD(DD) {
      const ED = mD.d.filter(((ED, aD) => DD >> aD & 1));
      return 0 === ED.length ? "none" : ED.join("_")
    }

    function tD(DD) {
      return DD === TD ? "z" : "x"
    }

    function KD(DD, ED, aD, cD) {
      if (ED === nD) {
        if (! function(DD) {
            return 0 === (-64 & DD) && uD.includes(DD & sD)
          }(aD)) throw new Error(`Glass pane joins ${aD} are no corner`);
        return function(DD, ED, aD) {
          const cD = `${DD}|meta|arms|${GD(ED)}`;
          return void 0 !== aD && bD(ED, aD) ? `${cD}|${tD(aD)}` : cD
        }(DD, aD, cD)
      }
      const mD = wD(ED);
      if (0 !== (aD & ~mD)) throw new Error(`Glass pane joins ${aD} leave its plane`);
      return ED === TD && aD === mD ? DD : `${DD}|meta|${tD(ED)}|${GD(aD)}`
    }

    function HD(DD, ED) {
      return ED === TD ? DD : `${DD}|meta|x`
    }
    const QD = {
      [TD]: [0, 0, 7 / 16, 1, 1, 9 / 16],
      [kD]: [7 / 16, 0, 0, 9 / 16, 1, 1]
    };

    function rD(DD) {
      const ED = (DD, ED) => [DD ? 0 : 7 / 16, ED ? 1 : 9 / 16],
        [aD, cD] = ED(0 !== (1 & DD), 0 !== (2 & DD)),
        [mD, kD] = ED(0 !== (16 & DD), 0 !== (32 & DD));
      return [aD, 0, 7 / 16, cD, 1, 9 / 16, 7 / 16, 0, mD, 9 / 16, 1, kD]
    }
    const qD = new Map(uD.map((DD => [DD, rD(DD)]))),
      BD = [0, 4, 8, 12];

    function JD(DD) {
      if ("string" !== typeof DD.textureInfo) throw new Error("A glass pane's glass needs one texture");
      return `${DD.textureInfo}_pane`
    }
    const RD = new WeakMap;

    function XD(DD, ED) {
      const aD = RD.get(ED);
      if (void 0 !== aD) return aD;
      const mD = {
        displayName: {
          translationKey: `item:${(0,cD.nd)(DD)}`
        },
        ttb: ED.ttb,
        textureInfo: ED.textureInfo,
        itemTexture: JD(ED),
        transTex: !0,
        harvestType: ED.harvestType,
        soundType: ED.soundType,
        twoDBlockItem: !0,
        heldItemScale: .5
      };
      return RD.set(ED, mD), mD
    }

    function oD(DD) {
      const ED = {};
      for (const [aD, cD] of Object.entries(DD)) {
        const DD = MD(aD),
          mD = XD(DD, cD);
        ED[DD] = {
          ...mD,
          oR: QD[TD]
        };
        for (const aD of [TD, kD])
          for (const cD of ND(aD)) {
            const kD = KD(DD, aD, cD);
            kD !== DD && (ED[kD] = {
              ...mD,
              oR: QD[aD]
            })
          }
      }
      return ED
    }

    function LD(DD) {
      const ED = {};
      for (const [aD, cD] of Object.entries(DD)) {
        const DD = MD(aD),
          mD = XD(DD, cD);
        ED[DD] = {
          ...mD,
          oR: QD[TD]
        }, ED[HD(DD, kD)] = {
          ...mD,
          oR: QD[kD]
        }
      }
      return ED
    }

    function xD(DD, ED, aD) {
      const cD = {};
      for (const [mD, kD] of Object.entries(DD)) {
        const DD = MD(mD),
          TD = XD(DD, kD);
        for (const kD of ED)
          for (const ED of AD(mD) ? [0] : BD) {
            cD[KD(DD, nD, kD | ED, null === aD || void 0 === aD ? void 0 : aD(kD))] = {
              ...TD,
              oR: qD.get(kD)
            }
          }
      }
      return cD
    }

    function iD(DD, ED) {
      return {
        ...xD(DD, uD),
        ...xD(ED, uD)
      }
    }

    function zD(DD, ED) {
      const aD = DD => vD(jD(DD));
      return {
        ...xD(DD, eD, aD),
        ...xD(ED, eD, aD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);