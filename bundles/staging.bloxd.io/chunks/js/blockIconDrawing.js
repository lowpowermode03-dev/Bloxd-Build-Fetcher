export const id = 1;
export const ids = [1];
export const modules = {
  44898: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      drawBlockIcon: () => om,
      drawBlockIconUrl: () => Sm,
      getDrawnBlockIcon: () => km,
      resetBlockIconDrawingForTests: () => Jm
    });
    var am = Qm(44905);
    const Xm = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Om = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      nm = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      gm = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: {
          corner: 1 / 8
        }
      },
      Ym = {
        ...gm,
        frameEdges: {
          corner: 0
        }
      },
      cm = 1 / 32;
    const Km = 1e-6;

    function ym(mm, xm, Qm) {
      const am = (Math.min(xm - 1, Math.floor(mm * xm)) + .5) / xm;
      return Math.floor((am < Qm ? am + Qm : am > 1 - Qm ? am - Qm : am) * xm)
    }

    function em(mm, xm, Qm, am) {
      let {
        origin: Xm,
        across: Om,
        down: nm,
        texture: gm,
        rect: [Ym, cm, em, Fm],
        shade: bm,
        corners: Vm
      } = am;
      const Dm = Om.x * nm.y - Om.y * nm.x;
      if (Math.abs(Dm) < 1e-9) return;
      const um = [Xm.x, Xm.x + Om.x, Xm.x + nm.x, Xm.x + Om.x + nm.x],
        Pm = [Xm.y, Xm.y + Om.y, Xm.y + nm.y, Xm.y + Om.y + nm.y],
        tm = Math.max(0, Math.floor(Math.min(...um))),
        Jm = Math.min(Qm - 1, Math.ceil(Math.max(...um))),
        Am = Math.max(0, Math.floor(Math.min(...Pm))),
        Zm = Math.min(Qm - 1, Math.ceil(Math.max(...Pm)));
      for (let km = Am; km <= Zm; km++)
        for (let am = tm; am <= Jm; am++) {
          const um = am + .5 - Xm.x,
            Pm = km + .5 - Xm.y,
            tm = (um * nm.y - Pm * nm.x) / Dm,
            Jm = (Om.x * Pm - Om.y * um) / Dm;
          if (tm < -Km || tm > 1 + Km || Jm < -Km || Jm > 1 + Km) continue;
          const Am = km * Qm + am;
          xm[Am] = 1;
          const Zm = Ym + Math.min(Math.max(tm, 0), 1) * (em - Ym),
            om = cm + Math.min(Math.max(Jm, 0), 1) * (Fm - cm),
            Sm = ym(Zm, gm.width, Vm.u),
            Tm = 4 * (ym(om, gm.height, Vm.v) * gm.width + Sm),
            rm = gm.pixels[Tm + 3] / 255;
          if (0 === rm) continue;
          const dm = 4 * Am,
            sm = mm[dm + 3] / 255 * (1 - rm),
            Gm = rm + sm;
          for (let xm = 0; xm < 3; xm++) mm[dm + xm] = (gm.pixels[Tm + xm] * bm * rm + mm[dm + xm] * sm) / Gm;
          mm[dm + 3] = 255 * Gm
        }
    }
    var Fm = Qm(44659),
      bm = Qm(44642),
      Vm = Qm(44661);
    const Dm = new Map,
      um = new Map,
      Pm = new Map,
      tm = new Map;

    function Jm() {
      Dm.clear(), um.clear(), Pm.clear(), tm.clear()
    }

    function Am(mm, xm, Qm) {
      return `${xm}|${Qm}|${mm}`
    }

    function Zm(mm, xm, Qm) {
      let am = mm.get(xm);
      return void 0 === am && (am = Qm().catch((Qm => {
        throw mm.delete(xm), Qm
      })), mm.set(xm, am)), am
    }

    function km(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return um.get(Am(mm, xm, Qm))
    }

    function om(mm, xm, Qm, am) {
      const Xm = Am(mm, xm, Qm);
      return Zm(Dm, Xm, (async () => {
        const Om = await Tm(am(mm), xm, Qm);
        return um.set(Xm, Om), Om
      }))
    }

    function Sm(mm, xm, Qm, am) {
      return Zm(Pm, Am(mm, xm, Qm), (async () => {
        const Xm = am(mm),
          Om = await (0, bm.e)(Xm, xm, Qm);
        if (null !== Om) return Om;
        const nm = await Tm(Xm, xm, Qm);
        return (0, Vm.s)("encodeMs", (() => nm.toDataURL()))
      }))
    }
    async function Tm(mm, xm, Qm) {
      let {
        top: Km,
        left: ym,
        right: Fm,
        itemType: bm
      } = mm;
      const [Dm, um, Pm] = await Promise.all([rm(Km), rm(ym), rm(Fm)]);
      return (0, Vm.m)(!1), (0, Vm.s)("rasterMs", (() => {
        const mm = function(mm, xm, Qm, Xm) {
            var Om, nm;
            const gm = (0, am.j)(Qm, Xm),
              Ym = gm * am.d.across,
              Km = gm * am.d.down,
              ym = gm * am.d.up,
              Fm = Math.max(...xm.boxes.map((mm => mm[4]))),
              bm = Qm / 2,
              Vm = Km + (Qm - Km - Km - Fm * ym) / 2,
              Dm = (mm, xm, Qm) => ({
                x: bm + (mm - Qm) * Ym,
                y: Vm - Km + (mm + Qm) * Km + (Fm - xm) * ym
              }),
              um = function(mm, Qm, am, Xm, Om, nm) {
                let gm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
                  u: 0,
                  v: 0
                };
                return {
                  origin: mm,
                  across: {
                    x: Qm.x - mm.x,
                    y: Qm.y - mm.y
                  },
                  down: {
                    x: am.x - mm.x,
                    y: am.y - mm.y
                  },
                  texture: Xm,
                  rect: xm.cropFaces ? Om : [0, 0, 1, 1],
                  shade: nm,
                  corners: gm
                }
              },
              Pm = new Uint8ClampedArray(Qm * Qm * 4),
              tm = new Uint8Array(Qm * Qm),
              Jm = am.f,
              Am = null !== (Om = null === (nm = xm.frameEdges) || void 0 === nm ? void 0 : nm.corner) && void 0 !== Om ? Om : 0;
            for (const [am, Zm, km, om, Sm, Tm] of xm.boxes) {
              const Xm = um(Dm(om, Sm, Tm), Dm(om, Sm, km), Dm(om, Zm, Tm), mm.right, xm.frameEdges ? [0, 1 - Sm, cm, 1 - Zm] : [1 - Tm, 1 - Sm, 1 - km, 1 - Zm], Jm.right, {
                  u: 0,
                  v: Am
                }),
                Om = um(Dm(am, Sm, Tm), Dm(om, Sm, Tm), Dm(am, Zm, Tm), mm.left, [am, 1 - Sm, om, 1 - Zm], Jm.left),
                nm = um(Dm(am, Sm, km), Dm(om, Sm, km), Dm(am, Sm, Tm), mm.top, xm.frameEdges ? [am, 1 - cm, om, 1] : [am, km, om, Tm], Jm.top, {
                  u: Am,
                  v: 0
                });
              for (const mm of [Xm, Om, nm]) em(Pm, tm, Qm, mm)
            }
            return (0, am.k)(Pm, Qm, Xm, (mm => 1 === tm[mm])), Pm
          }({
            top: Dm,
            left: um,
            right: Pm
          }, function(mm) {
            switch (mm) {
              case "CubeBlock":
                return Xm;
              case "SlabBlock":
                return Om;
              case "StairsBlock":
                return nm;
              case "PaneBlock":
                return gm;
              case "PatternedPaneBlock":
                return Ym
            }
          }(bm), xm, Qm),
          Km = document.createElement("canvas");
        Km.width = xm, Km.height = xm;
        const ym = Km.getContext("2d", {
          willReadFrequently: !0
        });
        if (!ym) throw new Error("Failed to get 2D context");
        return ym.putImageData(new ImageData(mm, xm, xm), 0, 0), Km
      }))
    }

    function rm(mm) {
      return Zm(tm, (0, Fm.e)(mm), (async () => {
        if ("string" === typeof mm) return dm(mm);
        const {
          sheetUrl: xm,
          top: Qm,
          size: am,
          fileUrl: Xm
        } = mm;
        try {
          return sm(await (0, bm.w)(xm), Qm, am, am)
        } catch {
          return dm(Xm)
        }
      }))
    }
    async function dm(mm) {
      const xm = await (0, bm.u)(mm);
      return sm(xm, 0, xm.width, xm.height)
    }

    function sm(mm, xm, Qm, am) {
      return (0, Vm.s)("textureMs", (() => {
        const Xm = document.createElement("canvas");
        Xm.width = Qm, Xm.height = am;
        const Om = Xm.getContext("2d", {
          willReadFrequently: !0
        });
        if (!Om) throw new Error("Failed to get 2D context");
        return Om.drawImage(mm, 0, xm, Qm, am, 0, 0, Qm, am), {
          width: Qm,
          height: am,
          pixels: Om.getImageData(0, 0, Qm, am).data
        }
      }))
    }
  },
  44659: (mm, xm, Qm) => {
    function am(mm) {
      return "string" === typeof mm ? mm : mm.key
    }
    Qm.d(xm, {
      c: () => Xm,
      e: () => am
    });
    class Xm {
      constructor(mm, xm) {
        this.layout = xm, this.layers = new Map;
        const Qm = mm.split("\n"),
          am = xm.imagesPerAtlas.reduce(((mm, xm) => mm + xm), 0);
        Qm.length === am && xm.blockAtlasUrls.length === xm.imagesPerAtlas.length ? Qm.forEach(((mm, xm) => {
          this.layers.set(mm, xm)
        })) : console.warn(`[blockIcon] icons draw from texture files: ${Qm.length} texture names for the built atlas's ${am} layers`)
      }
      cell(mm, xm) {
        const Qm = this.layers.get(mm);
        if (void 0 === Qm) return null;
        const {
          blockAtlasUrls: am,
          imagesPerAtlas: Xm,
          blockAtlasWidth: Om
        } = this.layout;
        let nm = 0,
          gm = Qm;
        for (; gm >= Xm[nm];) gm -= Xm[nm], nm++;
        return {
          key: `atlas:${Qm}`,
          sheetUrl: am[nm],
          top: gm * Om,
          size: Om,
          fileUrl: xm
        }
      }
    }
  },
  44905: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      f: () => Ym,
      j: () => nm,
      k: () => em,
      m: () => cm
    });
    const am = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Xm = .6,
      Om = {
        width: 2 * am.across,
        height: 2 * am.down + am.up
      };

    function nm(mm, xm) {
      const Qm = xm > 0 ? xm + 1 : 0,
        nm = mm * Xm - xm / am.across;
      return Math.max(0, Math.min(nm, (mm - 2 * Qm) / Om.height))
    }
    const gm = [15, 15, 15],
      Ym = {
        top: 1,
        left: .85,
        right: .7
      };

    function cm(mm, xm, Qm, am) {
      const {
        vertices: Xm,
        uvs: gm,
        indices: Ym,
        shades: cm
      } = mm, Km = function(mm, xm) {
        const Qm = nm(mm, xm),
          am = Om.width * Qm,
          Xm = Om.height * Qm;
        return {
          left: (mm - am) / 2,
          top: (mm - Xm) / 2,
          width: am,
          height: Xm
        }
      }(Qm, am), ym = new Float32Array(Xm.length);
      for (let Om = 0; Om < Xm.length; Om += 3) ym[Om] = Km.left + Xm[Om] * Km.width, ym[Om + 1] = Km.top + Xm[Om + 1] * Km.height, ym[Om + 2] = Xm[Om + 2];
      const Fm = new Float32Array(Qm * Qm).fill(-1 / 0),
        bm = new Uint8ClampedArray(Qm * Qm * 4),
        Vm = 255 * mm.alphaCutoff;
      for (let Om = 0; Om < Ym.length; Om += 3) {
        const [mm, am, Xm] = [Ym[Om], Ym[Om + 1], Ym[Om + 2]], [nm, Km, em] = [3 * mm, 3 * am, 3 * Xm], [Dm, um, Pm, tm, Jm, Am] = [ym[nm], ym[nm + 1], ym[Km], ym[Km + 1], ym[em], ym[em + 1]], Zm = (Pm - Dm) * (Am - um) - (Jm - Dm) * (tm - um);
        if (Math.abs(Zm) < 1e-9) continue;
        const km = cm[Om / 3],
          [om, Sm, Tm, rm, dm, sm] = [gm[2 * mm], gm[2 * mm + 1], gm[2 * am], gm[2 * am + 1], gm[2 * Xm], gm[2 * Xm + 1]],
          Gm = Math.max(0, Math.floor(Math.min(Dm, Pm, Jm))),
          fm = Math.min(Qm - 1, Math.ceil(Math.max(Dm, Pm, Jm))),
          hm = Math.max(0, Math.floor(Math.min(um, tm, Am))),
          Um = Math.min(Qm - 1, Math.ceil(Math.max(um, tm, Am)));
        for (let Om = hm; Om <= Um; Om++)
          for (let mm = Gm; mm <= fm; mm++) {
            const [am, Xm] = [mm + .5, Om + .5], gm = ((am - Dm) * (Am - um) - (Jm - Dm) * (Xm - um)) / Zm, Ym = ((Pm - Dm) * (Xm - um) - (am - Dm) * (tm - um)) / Zm, cm = 1 - gm - Ym;
            if (cm < 0 || gm < 0 || Ym < 0) continue;
            const Gm = cm * ym[nm + 2] + gm * ym[Km + 2] + Ym * ym[em + 2],
              fm = Om * Qm + mm;
            if (Gm <= Fm[fm]) continue;
            const hm = Math.max(0, Math.min(xm.width - 1, Math.floor((cm * om + gm * Tm + Ym * dm) * xm.width))),
              Um = 4 * (Math.max(0, Math.min(xm.height - 1, Math.floor((cm * Sm + gm * rm + Ym * sm) * xm.height))) * xm.width + hm);
            xm.pixels[Um + 3] < Vm || (Fm[fm] = Gm, bm[4 * fm] = xm.pixels[Um] * km, bm[4 * fm + 1] = xm.pixels[Um + 1] * km, bm[4 * fm + 2] = xm.pixels[Um + 2] * km, bm[4 * fm + 3] = 255)
          }
      }
      return em(bm, Qm, am), bm
    }
    let Km = NaN,
      ym = new Int32Array(0);

    function em(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xm => 0 !== mm[4 * xm + 3];
      const Xm = new Uint8Array(xm * xm);
      for (let gm = 0; gm < xm * xm; gm++) Xm[gm] = am(gm) ? 1 : 0;
      const Om = (mm, Qm) => mm >= 0 && Qm >= 0 && mm < xm && Qm < xm && 0 === Xm[Qm * xm + mm],
        nm = new Float32Array(xm * xm).fill(1 / 0),
        Ym = function(mm) {
          if (mm !== Km) {
            const xm = Math.ceil(mm + 1),
              Qm = [];
            for (let am = -xm; am <= xm; am++)
              for (let Xm = -xm; Xm <= xm; Xm++) {
                const xm = Xm * Xm + am * am;
                xm > 0 && xm < (mm + 1) ** 2 && Qm.push(Xm, am, xm)
              }
            Km = mm, ym = Int32Array.from(Qm)
          }
          return ym
        }(Qm);
      for (let gm = 0; gm < xm; gm++)
        for (let mm = 0; mm < xm; mm++) {
          if (1 === Xm[gm * xm + mm] && (Om(mm - 1, gm) || Om(mm + 1, gm) || Om(mm, gm - 1) || Om(mm, gm + 1)))
            for (let Qm = 0; Qm < Ym.length; Qm += 3) {
              const am = mm + Ym[Qm],
                Xm = gm + Ym[Qm + 1];
              if (am >= 0 && Xm >= 0 && am < xm && Xm < xm) {
                const mm = Xm * xm + am;
                nm[mm] = Math.min(nm[mm], Ym[Qm + 2])
              }
            }
        }
      for (let cm = 0; cm < xm * xm; cm++) 1 !== Xm[cm] && nm[cm] !== 1 / 0 && (mm.set(gm, 4 * cm), mm[4 * cm + 3] = Math.round(255 * Math.min(1, Qm + 1 - Math.sqrt(nm[cm]))))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);