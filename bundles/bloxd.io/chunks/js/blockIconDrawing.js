export const id = 1;
export const ids = [1];
export const modules = {
  45298: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      drawBlockIcon: () => Km,
      drawBlockIconUrl: () => Qm,
      getDrawnBlockIcon: () => Mm,
      resetBlockIconDrawingForTests: () => Nm
    });
    var dm = Um(45305);
    const xm = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Am = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Dm = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      Bm = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: !0
      },
      Pm = 1 / 32;
    const Lm = 1e-6;

    function Fm(mm, Hm, Um, dm) {
      let {
        origin: xm,
        across: Am,
        down: Dm,
        texture: Bm,
        rect: [Pm, Fm, hm, bm],
        shade: am
      } = dm;
      const km = Am.x * Dm.y - Am.y * Dm.x;
      if (Math.abs(km) < 1e-9) return;
      const Rm = [xm.x, xm.x + Am.x, xm.x + Dm.x, xm.x + Am.x + Dm.x],
        lm = [xm.y, xm.y + Am.y, xm.y + Dm.y, xm.y + Am.y + Dm.y],
        Im = Math.max(0, Math.floor(Math.min(...Rm))),
        Nm = Math.min(Um - 1, Math.ceil(Math.max(...Rm))),
        sm = Math.max(0, Math.floor(Math.min(...lm))),
        pm = Math.min(Um - 1, Math.ceil(Math.max(...lm)));
      for (let Mm = sm; Mm <= pm; Mm++)
        for (let dm = Im; dm <= Nm; dm++) {
          const Rm = dm + .5 - xm.x,
            lm = Mm + .5 - xm.y,
            Im = (Rm * Dm.y - lm * Dm.x) / km,
            Nm = (Am.x * lm - Am.y * Rm) / km;
          if (Im < -Lm || Im > 1 + Lm || Nm < -Lm || Nm > 1 + Lm) continue;
          const sm = Mm * Um + dm;
          Hm[sm] = 1;
          const pm = Pm + Math.min(Math.max(Im, 0), 1) * (hm - Pm),
            Km = Fm + Math.min(Math.max(Nm, 0), 1) * (bm - Fm),
            Qm = Math.min(Bm.width - 1, Math.floor(pm * Bm.width)),
            qm = 4 * (Math.min(Bm.height - 1, Math.floor(Km * Bm.height)) * Bm.width + Qm),
            cm = Bm.pixels[qm + 3] / 255;
          if (0 === cm) continue;
          const Xm = 4 * sm,
            tm = mm[Xm + 3] / 255 * (1 - cm),
            jm = cm + tm;
          for (let Hm = 0; Hm < 3; Hm++) mm[Xm + Hm] = (Bm.pixels[qm + Hm] * am * cm + mm[Xm + Hm] * tm) / jm;
          mm[Xm + 3] = 255 * jm
        }
    }
    var hm = Um(45036),
      bm = Um(45022),
      am = Um(45042);
    const km = new Map,
      Rm = new Map,
      lm = new Map,
      Im = new Map;

    function Nm() {
      km.clear(), Rm.clear(), lm.clear(), Im.clear()
    }

    function sm(mm, Hm, Um) {
      return `${Hm}|${Um}|${mm}`
    }

    function pm(mm, Hm, Um) {
      let dm = mm.get(Hm);
      return void 0 === dm && (dm = Um().catch((Um => {
        throw mm.delete(Hm), Um
      })), mm.set(Hm, dm)), dm
    }

    function Mm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Rm.get(sm(mm, Hm, Um))
    }

    function Km(mm, Hm, Um, dm) {
      const xm = sm(mm, Hm, Um);
      return pm(km, xm, (async () => {
        const Am = await qm(dm(mm), Hm, Um);
        return Rm.set(xm, Am), Am
      }))
    }

    function Qm(mm, Hm, Um, dm) {
      return pm(lm, sm(mm, Hm, Um), (async () => {
        const xm = dm(mm),
          Am = await (0, bm.c)(xm, Hm, Um);
        if (null !== Am) return Am;
        const Dm = await qm(xm, Hm, Um);
        return (0, am.n)("encodeMs", (() => Dm.toDataURL()))
      }))
    }
    async function qm(mm, Hm, Um) {
      let {
        top: Lm,
        left: hm,
        right: bm,
        itemType: km
      } = mm;
      const [Rm, lm, Im] = await Promise.all([cm(Lm), cm(hm), cm(bm)]);
      return (0, am.l)(!1), (0, am.n)("rasterMs", (() => {
        const mm = function(mm, Hm, Um, xm) {
            const Am = (0, dm.h)(Um, xm),
              Dm = Am * dm.c.across,
              Bm = Am * dm.c.down,
              Lm = Am * dm.c.up,
              hm = Math.max(...Hm.boxes.map((mm => mm[4]))),
              bm = Um / 2,
              am = Bm + (Um - Bm - Bm - hm * Lm) / 2,
              km = (mm, Hm, Um) => ({
                x: bm + (mm - Um) * Dm,
                y: am - Bm + (mm + Um) * Bm + (hm - Hm) * Lm
              }),
              Rm = (mm, Um, dm, xm, Am, Dm) => ({
                origin: mm,
                across: {
                  x: Um.x - mm.x,
                  y: Um.y - mm.y
                },
                down: {
                  x: dm.x - mm.x,
                  y: dm.y - mm.y
                },
                texture: xm,
                rect: Hm.cropFaces ? Am : [0, 0, 1, 1],
                shade: Dm
              }),
              lm = new Uint8ClampedArray(Um * Um * 4),
              Im = new Uint8Array(Um * Um),
              Nm = dm.f;
            for (const [dm, sm, pm, Mm, Km, Qm] of Hm.boxes) {
              const xm = Rm(km(Mm, Km, Qm), km(Mm, Km, pm), km(Mm, sm, Qm), mm.right, Hm.frameEdges ? [0, 1 - Km, Pm, 1 - sm] : [1 - Qm, 1 - Km, 1 - pm, 1 - sm], Nm.right),
                Am = Rm(km(dm, Km, Qm), km(Mm, Km, Qm), km(dm, sm, Qm), mm.left, [dm, 1 - Km, Mm, 1 - sm], Nm.left),
                Dm = Rm(km(dm, Km, pm), km(Mm, Km, pm), km(dm, Km, Qm), mm.top, Hm.frameEdges ? [dm, 1 - Pm, Mm, 1] : [dm, pm, Mm, Qm], Nm.top);
              for (const mm of [xm, Am, Dm]) Fm(lm, Im, Um, mm)
            }
            return (0, dm.k)(lm, Um, xm, (mm => 1 === Im[mm])), lm
          }({
            top: Rm,
            left: lm,
            right: Im
          }, function(mm) {
            return "SlabBlock" === mm ? Am : "PaneBlock" === mm ? Bm : "StairsBlock" === mm ? Dm : xm
          }(km), Hm, Um),
          Lm = document.createElement("canvas");
        Lm.width = Hm, Lm.height = Hm;
        const hm = Lm.getContext("2d", {
          willReadFrequently: !0
        });
        if (!hm) throw new Error("Failed to get 2D context");
        return hm.putImageData(new ImageData(mm, Hm, Hm), 0, 0), Lm
      }))
    }

    function cm(mm) {
      return pm(Im, (0, hm.e)(mm), (async () => {
        if ("string" === typeof mm) return Xm(mm);
        const {
          sheetUrl: Hm,
          top: Um,
          size: dm,
          fileUrl: xm
        } = mm;
        try {
          return tm(await (0, bm.r)(Hm), Um, dm, dm)
        } catch {
          return Xm(xm)
        }
      }))
    }
    async function Xm(mm) {
      const Hm = await (0, bm.p)(mm);
      return tm(Hm, 0, Hm.width, Hm.height)
    }

    function tm(mm, Hm, Um, dm) {
      return (0, am.n)("textureMs", (() => {
        const xm = document.createElement("canvas");
        xm.width = Um, xm.height = dm;
        const Am = xm.getContext("2d", {
          willReadFrequently: !0
        });
        if (!Am) throw new Error("Failed to get 2D context");
        return Am.drawImage(mm, 0, Hm, Um, dm, 0, 0, Um, dm), {
          width: Um,
          height: dm,
          pixels: Am.getImageData(0, 0, Um, dm).data
        }
      }))
    }
  },
  45305: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm,
      f: () => Pm,
      h: () => Dm,
      k: () => bm,
      l: () => Lm
    });
    const dm = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      xm = .6,
      Am = {
        width: 2 * dm.across,
        height: 2 * dm.down + dm.up
      };

    function Dm(mm, Hm) {
      const Um = Hm > 0 ? Hm + 1 : 0,
        Dm = mm * xm - Hm / dm.across;
      return Math.max(0, Math.min(Dm, (mm - 2 * Um) / Am.height))
    }
    const Bm = [15, 15, 15],
      Pm = {
        top: 1,
        left: .85,
        right: .7
      };

    function Lm(mm, Hm, Um, dm) {
      const {
        vertices: xm,
        uvs: Bm,
        indices: Pm,
        shades: Lm
      } = mm, Fm = function(mm, Hm) {
        const Um = Dm(mm, Hm),
          dm = Am.width * Um,
          xm = Am.height * Um;
        return {
          left: (mm - dm) / 2,
          top: (mm - xm) / 2,
          width: dm,
          height: xm
        }
      }(Um, dm), hm = new Float32Array(xm.length);
      for (let Am = 0; Am < xm.length; Am += 3) hm[Am] = Fm.left + xm[Am] * Fm.width, hm[Am + 1] = Fm.top + xm[Am + 1] * Fm.height, hm[Am + 2] = xm[Am + 2];
      const am = new Float32Array(Um * Um).fill(-1 / 0),
        km = new Uint8ClampedArray(Um * Um * 4),
        Rm = 255 * mm.alphaCutoff;
      for (let Am = 0; Am < Pm.length; Am += 3) {
        const [mm, dm, xm] = [Pm[Am], Pm[Am + 1], Pm[Am + 2]], [Dm, Fm, bm] = [3 * mm, 3 * dm, 3 * xm], [lm, Im, Nm, sm, pm, Mm] = [hm[Dm], hm[Dm + 1], hm[Fm], hm[Fm + 1], hm[bm], hm[bm + 1]], Km = (Nm - lm) * (Mm - Im) - (pm - lm) * (sm - Im);
        if (Math.abs(Km) < 1e-9) continue;
        const Qm = Lm[Am / 3],
          [qm, cm, Xm, tm, jm, Zm] = [Bm[2 * mm], Bm[2 * mm + 1], Bm[2 * dm], Bm[2 * dm + 1], Bm[2 * xm], Bm[2 * xm + 1]],
          Cm = Math.max(0, Math.floor(Math.min(lm, Nm, pm))),
          nm = Math.min(Um - 1, Math.ceil(Math.max(lm, Nm, pm))),
          om = Math.max(0, Math.floor(Math.min(Im, sm, Mm))),
          zm = Math.min(Um - 1, Math.ceil(Math.max(Im, sm, Mm)));
        for (let Am = om; Am <= zm; Am++)
          for (let mm = Cm; mm <= nm; mm++) {
            const [dm, xm] = [mm + .5, Am + .5], Bm = ((dm - lm) * (Mm - Im) - (pm - lm) * (xm - Im)) / Km, Pm = ((Nm - lm) * (xm - Im) - (dm - lm) * (sm - Im)) / Km, Lm = 1 - Bm - Pm;
            if (Lm < 0 || Bm < 0 || Pm < 0) continue;
            const Cm = Lm * hm[Dm + 2] + Bm * hm[Fm + 2] + Pm * hm[bm + 2],
              nm = Am * Um + mm;
            if (Cm <= am[nm]) continue;
            const om = Math.max(0, Math.min(Hm.width - 1, Math.floor((Lm * qm + Bm * Xm + Pm * jm) * Hm.width))),
              zm = 4 * (Math.max(0, Math.min(Hm.height - 1, Math.floor((Lm * cm + Bm * tm + Pm * Zm) * Hm.height))) * Hm.width + om);
            Hm.pixels[zm + 3] < Rm || (am[nm] = Cm, km[4 * nm] = Hm.pixels[zm] * Qm, km[4 * nm + 1] = Hm.pixels[zm + 1] * Qm, km[4 * nm + 2] = Hm.pixels[zm + 2] * Qm, km[4 * nm + 3] = 255)
          }
      }
      return bm(km, Um, dm), km
    }
    let Fm = NaN,
      hm = new Int32Array(0);

    function bm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hm => 0 !== mm[4 * Hm + 3];
      const xm = new Uint8Array(Hm * Hm);
      for (let Bm = 0; Bm < Hm * Hm; Bm++) xm[Bm] = dm(Bm) ? 1 : 0;
      const Am = (mm, Um) => mm >= 0 && Um >= 0 && mm < Hm && Um < Hm && 0 === xm[Um * Hm + mm],
        Dm = new Float32Array(Hm * Hm).fill(1 / 0),
        Pm = function(mm) {
          if (mm !== Fm) {
            const Hm = Math.ceil(mm + 1),
              Um = [];
            for (let dm = -Hm; dm <= Hm; dm++)
              for (let xm = -Hm; xm <= Hm; xm++) {
                const Hm = xm * xm + dm * dm;
                Hm > 0 && Hm < (mm + 1) ** 2 && Um.push(xm, dm, Hm)
              }
            Fm = mm, hm = Int32Array.from(Um)
          }
          return hm
        }(Um);
      for (let Bm = 0; Bm < Hm; Bm++)
        for (let mm = 0; mm < Hm; mm++) {
          if (1 === xm[Bm * Hm + mm] && (Am(mm - 1, Bm) || Am(mm + 1, Bm) || Am(mm, Bm - 1) || Am(mm, Bm + 1)))
            for (let Um = 0; Um < Pm.length; Um += 3) {
              const dm = mm + Pm[Um],
                xm = Bm + Pm[Um + 1];
              if (dm >= 0 && xm >= 0 && dm < Hm && xm < Hm) {
                const mm = xm * Hm + dm;
                Dm[mm] = Math.min(Dm[mm], Pm[Um + 2])
              }
            }
        }
      for (let Lm = 0; Lm < Hm * Hm; Lm++) 1 !== xm[Lm] && Dm[Lm] !== 1 / 0 && (mm.set(Bm, 4 * Lm), mm[4 * Lm + 3] = Math.round(255 * Math.min(1, Um + 1 - Math.sqrt(Dm[Lm]))))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);