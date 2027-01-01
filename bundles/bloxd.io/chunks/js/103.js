export const id = 103;
export const ids = [103];
export const modules = {
  10798: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      c: () => IC,
      d: () => wC,
      h: () => nC,
      i: () => pC,
      m: () => gC,
      p: () => GC,
      t: () => kC
    });
    const IC = ["nx", "px", "ny", "py", "nz", "pz"],
      wC = 56 == zC.j ? [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ] : null,
      cC = 63;

    function gC(CC) {
      return 1 ^ CC
    }

    function yC(CC) {
      return `${CC}|meta|single`
    }

    function kC(CC, FC) {
      return !0 === FC[CC].connectedTexture && yC(CC) in FC
    }

    function GC(CC, FC) {
      if (FC === cC) return CC;
      if (0 === FC) return yC(CC);
      return `${CC}|meta|conn|${IC.filter(((CC,zC)=>FC>>zC&1)).join("_")}`
    }

    function vC(CC) {
      const FC = {
        ...CC
      };
      return delete FC.connectedTexture, FC
    }

    function pC(CC) {
      const FC = {};
      for (const [zC, IC] of Object.entries(CC)) FC[yC(zC)] = vC(IC);
      return FC
    }

    function nC(CC) {
      const FC = {};
      for (const [zC, IC] of Object.entries(CC))
        for (let CC = 1; CC < cC; CC++) FC[GC(zC, CC)] = vC(IC);
      return FC
    }
  },
  10805: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => XC,
      B: () => MC,
      F: () => NC,
      H: () => PC,
      I: () => tC,
      M: () => HC,
      P: () => WC,
      T: () => SC,
      U: () => ZC,
      V: () => UC,
      X: () => JC,
      _: () => VC,
      ab: () => aC,
      cb: () => yC,
      d: () => GC,
      e: () => cC,
      gb: () => EC,
      h: () => gC,
      i: () => pC,
      m: () => kC,
      o: () => vC,
      s: () => qC,
      t: () => LC,
      u: () => BC,
      x: () => lC
    });
    var IC = zC(169),
      wC = zC(10798);
    const cC = 1,
      gC = 2;

    function yC(CC) {
      return CC === cC ? gC : cC
    }
    const kC = 3,
      GC = 51,
      vC = 12,
      pC = [17, 33, 18, 34, 19, 35, 49, 50, 51];

    function nC(CC) {
      return CC === gC ? 3 : 48
    }

    function MC(CC, FC) {
      return CC === kC ? FC & GC : nC(CC)
    }

    function NC(CC) {
      const FC = 3 === (3 & CC);
      return FC === (48 === (48 & CC)) ? void 0 : FC ? gC : cC
    }

    function iC(CC, FC) {
      const zC = 1 === FC || 16 === FC;
      return CC === cC ? zC ? 32 : 16 : zC ? 1 : 2
    }

    function tC(CC) {
      return 1 === (3 & CC) === (16 === (48 & CC)) ? gC : cC
    }

    function JC(CC) {
      const FC = 3 & CC,
        zC = 48 & CC;
      return (1 === FC || 2 === FC) && (16 === zC || 32 === zC)
    }
    const fC = pC.filter(JC);

    function UC(CC, FC) {
      return JC(CC) && FC !== tC(CC)
    }

    function SC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const wC = FC & GC,
        yC = JC(zC),
        vC = CC => ({
          kind: CC,
          arms: nC(CC)
        }),
        pC = FC => JC(FC) ? {
          kind: kC,
          arms: FC,
          sheet: null !== CC && void 0 !== CC ? CC : tC(FC)
        } : {
          kind: kC,
          arms: FC
        };
      if (0 === wC) return vC(null !== CC && void 0 !== CC ? CC : gC);
      if (yC && 0 === (wC & ~zC) && 0 === (zC & ~wC & IC)) return pC(zC);
      if (0 !== (3 & wC) && 0 !== (48 & wC)) return pC(wC);
      const MC = 0 === (48 & wC) ? gC : cC;
      return yC || void 0 === CC || CC === MC || wC === nC(MC) || 0 !== (iC(CC, wC) & IC) ? vC(MC) : pC(iC(CC, wC) | wC)
    }

    function PC(CC) {
      return CC === gC ? 15 : CC === cC ? 60 : 12
    }

    function WC(CC) {
      return `${CC} Pane`
    }

    function VC(CC) {
      return /^Patterned .+ Glass$/.test(CC)
    }

    function aC(CC) {
      return /^Patterned .+ Glass Pane(\||$)/.test(CC)
    }

    function HC(CC) {
      const FC = CC === gC ? 0 : 2;
      return Array.from({
        length: 16
      }, ((CC, zC) => zC << FC))
    }

    function RC(CC) {
      const FC = wC.c.filter(((FC, zC) => CC >> zC & 1));
      return 0 === FC.length ? "none" : FC.join("_")
    }

    function OC(CC) {
      return CC === gC ? "z" : "x"
    }

    function bC(CC, FC, zC) {
      const IC = `${CC}|meta|arms|${RC(FC)}`;
      return void 0 !== zC && UC(FC, zC) ? `${IC}|${OC(zC)}` : IC
    }

    function xC(CC) {
      return 0 === (-64 & CC) && pC.includes(CC & GC)
    }

    function ZC(CC, FC, zC, IC) {
      if (FC === kC) {
        if (!xC(zC)) throw new Error(`Glass pane joins ${zC} are no corner`);
        return bC(CC, zC, IC)
      }
      const wC = PC(FC);
      if (0 !== (zC & ~wC)) throw new Error(`Glass pane joins ${zC} leave its plane`);
      return FC === gC && zC === wC ? CC : `${CC}|meta|${OC(FC)}|${RC(zC)}`
    }

    function EC(CC, FC) {
      return FC === gC ? CC : `${CC}|meta|x`
    }
    const QC = {
      [gC]: [0, 0, 7 / 16, 1, 1, 9 / 16],
      [cC]: [7 / 16, 0, 0, 9 / 16, 1, 1]
    };

    function DC(CC) {
      const FC = (CC, FC) => [CC ? 0 : 7 / 16, FC ? 1 : 9 / 16],
        [zC, IC] = FC(0 !== (1 & CC), 0 !== (2 & CC)),
        [wC, cC] = FC(0 !== (16 & CC), 0 !== (32 & CC));
      return [zC, 0, 7 / 16, IC, 1, 9 / 16, 7 / 16, 0, wC, 9 / 16, 1, cC]
    }
    const uC = new Map(pC.map((CC => [CC, DC(CC)]))),
      qC = [0, 4, 8, 12];

    function dC(CC) {
      if ("string" !== typeof CC.textureInfo) throw new Error("A glass pane's glass needs one texture");
      return `${CC.textureInfo}_pane`
    }
    const hC = new WeakMap;

    function TC(CC, FC) {
      const zC = hC.get(FC);
      if (void 0 !== zC) return zC;
      const wC = {
        displayName: {
          translationKey: `item:${(0,IC.jd)(CC)}`
        },
        ttb: FC.ttb,
        textureInfo: FC.textureInfo,
        itemTexture: dC(FC),
        transTex: !0,
        harvestType: FC.harvestType,
        soundType: FC.soundType,
        twoDBlockItem: !0,
        heldItemScale: .5
      };
      return hC.set(FC, wC), wC
    }

    function BC(CC) {
      const FC = {};
      for (const [zC, IC] of Object.entries(CC)) {
        const CC = WC(zC),
          wC = TC(CC, IC);
        FC[CC] = {
          ...wC,
          CB: QC[gC]
        };
        for (const zC of [gC, cC])
          for (const IC of HC(zC)) {
            const cC = ZC(CC, zC, IC);
            cC !== CC && (FC[cC] = {
              ...wC,
              CB: QC[zC]
            })
          }
      }
      return FC
    }

    function XC(CC) {
      const FC = {};
      for (const [zC, IC] of Object.entries(CC)) {
        const CC = WC(zC),
          wC = TC(CC, IC);
        FC[CC] = {
          ...wC,
          CB: QC[gC]
        }, FC[EC(CC, cC)] = {
          ...wC,
          CB: QC[cC]
        }
      }
      return FC
    }

    function mC(CC, FC, zC) {
      const IC = {};
      for (const [wC, cC] of Object.entries(CC)) {
        const CC = WC(wC),
          gC = TC(CC, cC);
        for (const cC of FC)
          for (const FC of VC(wC) ? [0] : qC) {
            IC[ZC(CC, kC, cC | FC, null === zC || void 0 === zC ? void 0 : zC(cC))] = {
              ...gC,
              CB: uC.get(cC)
            }
          }
      }
      return IC
    }

    function LC(CC, FC) {
      return {
        ...mC(CC, pC),
        ...mC(FC, pC)
      }
    }

    function lC(CC, FC) {
      const zC = CC => yC(tC(CC));
      return {
        ...mC(CC, fC, zC),
        ...mC(FC, fC, zC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);