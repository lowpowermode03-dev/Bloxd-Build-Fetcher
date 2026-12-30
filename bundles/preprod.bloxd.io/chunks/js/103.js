export const id = 103;
export const ids = [103];
export const modules = {
  10542: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => am,
      h: () => Xm,
      i: () => em,
      k: () => ym,
      l: () => nm,
      o: () => cm,
      s: () => Ym
    });
    const am = ["nx", "px", "ny", "py", "nz", "pz"],
      Xm = 56 == Qm.j ? [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ] : null,
      Om = 63;

    function nm(mm) {
      return 1 ^ mm
    }

    function gm(mm) {
      return `${mm}|meta|single`
    }

    function Ym(mm, xm) {
      return !0 === xm[mm].connectedTexture && gm(mm) in xm
    }

    function cm(mm, xm) {
      if (xm === Om) return mm;
      if (0 === xm) return gm(mm);
      return `${mm}|meta|conn|${am.filter(((mm,Qm)=>xm>>Qm&1)).join("_")}`
    }

    function Km(mm) {
      const xm = {
        ...mm
      };
      return delete xm.connectedTexture, xm
    }

    function ym(mm) {
      const xm = {};
      for (const [Qm, am] of Object.entries(mm)) xm[gm(Qm)] = Km(am);
      return xm
    }

    function em(mm) {
      const xm = {};
      for (const [Qm, am] of Object.entries(mm))
        for (let mm = 1; mm < Om; mm++) xm[cm(Qm, mm)] = Km(am);
      return xm
    }
  },
  10546: (mm, xm, Qm) => {
    Qm.d(xm, {
      $: () => um,
      B: () => Mm,
      F: () => Bm,
      J: () => Fm,
      L: () => bm,
      N: () => Am,
      Q: () => Dm,
      T: () => Sm,
      U: () => Zm,
      X: () => Jm,
      Y: () => dm,
      _: () => tm,
      b: () => cm,
      bb: () => km,
      eb: () => om,
      f: () => Om,
      hb: () => gm,
      i: () => nm,
      kb: () => sm,
      l: () => ym,
      n: () => Ym,
      o: () => Km,
      r: () => Um,
      u: () => lm,
      y: () => Em
    });
    var am = Qm(135),
      Xm = Qm(10542);
    const Om = 1,
      nm = 2;

    function gm(mm) {
      return mm === Om ? nm : Om
    }
    const Ym = 3,
      cm = 51,
      Km = 12,
      ym = [17, 33, 18, 34, 19, 35, 49, 50, 51];

    function em(mm) {
      return mm === nm ? 3 : 48
    }

    function Fm(mm, xm) {
      return mm === Ym ? xm & cm : em(mm)
    }

    function bm(mm) {
      const xm = 3 === (3 & mm);
      return xm === (48 === (48 & mm)) ? void 0 : xm ? nm : Om
    }

    function Vm(mm, xm) {
      const Qm = 1 === xm || 16 === xm;
      return mm === Om ? Qm ? 32 : 16 : Qm ? 1 : 2
    }

    function Dm(mm) {
      return 1 === (3 & mm) === (16 === (48 & mm)) ? nm : Om
    }

    function um(mm) {
      const xm = 3 & mm,
        Qm = 48 & mm;
      return (1 === xm || 2 === xm) && (16 === Qm || 32 === Qm)
    }
    const Pm = ym.filter(um);

    function tm(mm, xm) {
      return um(mm) && xm !== Dm(mm)
    }

    function Jm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Xm = xm & cm,
        gm = um(Qm),
        Km = mm => ({
          kind: mm,
          arms: em(mm)
        }),
        ym = xm => um(xm) ? {
          kind: Ym,
          arms: xm,
          sheet: null !== mm && void 0 !== mm ? mm : Dm(xm)
        } : {
          kind: Ym,
          arms: xm
        };
      if (0 === Xm) return Km(null !== mm && void 0 !== mm ? mm : nm);
      if (gm && 0 === (Xm & ~Qm) && 0 === (Qm & ~Xm & am)) return ym(Qm);
      if (0 !== (3 & Xm) && 0 !== (48 & Xm)) return ym(Xm);
      const Fm = 0 === (48 & Xm) ? nm : Om;
      return gm || void 0 === mm || mm === Fm || Xm === em(Fm) || 0 !== (Vm(mm, Xm) & am) ? Km(Fm) : ym(Vm(mm, Xm) | Xm)
    }

    function Am(mm) {
      return mm === nm ? 15 : mm === Om ? 60 : 12
    }

    function Zm(mm) {
      return `${mm} Pane`
    }

    function km(mm) {
      return /^Patterned .+ Glass$/.test(mm)
    }

    function om(mm) {
      return /^Patterned .+ Glass Pane(\||$)/.test(mm)
    }

    function Sm(mm) {
      const xm = mm === nm ? 0 : 2;
      return Array.from({
        length: 16
      }, ((mm, Qm) => Qm << xm))
    }

    function Tm(mm) {
      const xm = Xm.d.filter(((xm, Qm) => mm >> Qm & 1));
      return 0 === xm.length ? "none" : xm.join("_")
    }

    function rm(mm) {
      return mm === nm ? "z" : "x"
    }

    function dm(mm, xm, Qm, am) {
      if (xm === Ym) {
        if (! function(mm) {
            return 0 === (-64 & mm) && ym.includes(mm & cm)
          }(Qm)) throw new Error(`Glass pane joins ${Qm} are no corner`);
        return function(mm, xm, Qm) {
          const am = `${mm}|meta|arms|${Tm(xm)}`;
          return void 0 !== Qm && tm(xm, Qm) ? `${am}|${rm(Qm)}` : am
        }(mm, Qm, am)
      }
      const Xm = Am(xm);
      if (0 !== (Qm & ~Xm)) throw new Error(`Glass pane joins ${Qm} leave its plane`);
      return xm === nm && Qm === Xm ? mm : `${mm}|meta|${rm(xm)}|${Tm(Qm)}`
    }

    function sm(mm, xm) {
      return xm === nm ? mm : `${mm}|meta|x`
    }
    const Gm = {
      [nm]: [0, 0, 7 / 16, 1, 1, 9 / 16],
      [Om]: [7 / 16, 0, 0, 9 / 16, 1, 1]
    };

    function fm(mm) {
      const xm = (mm, xm) => [mm ? 0 : 7 / 16, xm ? 1 : 9 / 16],
        [Qm, am] = xm(0 !== (1 & mm), 0 !== (2 & mm)),
        [Xm, Om] = xm(0 !== (16 & mm), 0 !== (32 & mm));
      return [Qm, 0, 7 / 16, am, 1, 9 / 16, 7 / 16, 0, Xm, 9 / 16, 1, Om]
    }
    const hm = new Map(ym.map((mm => [mm, fm(mm)]))),
      Um = [0, 4, 8, 12];

    function Nm(mm) {
      if ("string" !== typeof mm.textureInfo) throw new Error("A glass pane's glass needs one texture");
      return `${mm.textureInfo}_pane`
    }
    const wm = new WeakMap;

    function Im(mm, xm) {
      const Qm = wm.get(xm);
      if (void 0 !== Qm) return Qm;
      const Xm = {
        displayName: {
          translationKey: `item:${(0,am.jd)(mm)}`
        },
        ttb: xm.ttb,
        textureInfo: xm.textureInfo,
        itemTexture: Nm(xm),
        transTex: !0,
        harvestType: xm.harvestType,
        soundType: xm.soundType,
        twoDBlockItem: !0,
        heldItemScale: .5
      };
      return wm.set(xm, Xm), Xm
    }

    function Em(mm) {
      const xm = {};
      for (const [Qm, am] of Object.entries(mm)) {
        const mm = Zm(Qm),
          Xm = Im(mm, am);
        xm[mm] = {
          ...Xm,
          pE: Gm[nm]
        };
        for (const Qm of [nm, Om])
          for (const am of Sm(Qm)) {
            const Om = dm(mm, Qm, am);
            Om !== mm && (xm[Om] = {
              ...Xm,
              pE: Gm[Qm]
            })
          }
      }
      return xm
    }

    function Bm(mm) {
      const xm = {};
      for (const [Qm, am] of Object.entries(mm)) {
        const mm = Zm(Qm),
          Xm = Im(mm, am);
        xm[mm] = {
          ...Xm,
          pE: Gm[nm]
        }, xm[sm(mm, Om)] = {
          ...Xm,
          pE: Gm[Om]
        }
      }
      return xm
    }

    function pm(mm, xm, Qm) {
      const am = {};
      for (const [Xm, Om] of Object.entries(mm)) {
        const mm = Zm(Xm),
          nm = Im(mm, Om);
        for (const Om of xm)
          for (const xm of km(Xm) ? [0] : Um) {
            am[dm(mm, Ym, Om | xm, null === Qm || void 0 === Qm ? void 0 : Qm(Om))] = {
              ...nm,
              pE: hm.get(Om)
            }
          }
      }
      return am
    }

    function lm(mm, xm) {
      return {
        ...pm(mm, ym),
        ...pm(xm, ym)
      }
    }

    function Mm(mm, xm) {
      const Qm = mm => gm(Dm(mm));
      return {
        ...pm(mm, Pm, Qm),
        ...pm(xm, Pm, Qm)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);