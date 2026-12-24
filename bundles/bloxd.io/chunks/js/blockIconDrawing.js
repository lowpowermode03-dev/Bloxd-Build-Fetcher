export const id = 1;
export const ids = [1];
export const modules = {
  44436: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      drawBlockIcon: () => ti,
      drawBlockIconUrl: () => Ti,
      getDrawnBlockIcon: () => Oi,
      resetBlockIconDrawingForTests: () => Yi
    });
    var ei = Ui(44438);
    const Ri = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      Wi = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      mi = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      li = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: !0
      },
      Gi = 1 / 32;
    const Ii = 1e-6;

    function vi(ii, ui, Ui, ei) {
      let {
        origin: Ri,
        across: Wi,
        down: mi,
        texture: li,
        rect: [Gi, vi, Si, Pi],
        shade: Di
      } = ei;
      const Zi = Wi.x * mi.y - Wi.y * mi.x;
      if (Math.abs(Zi) < 1e-9) return;
      const Xi = [Ri.x, Ri.x + Wi.x, Ri.x + mi.x, Ri.x + Wi.x + mi.x],
        Qi = [Ri.y, Ri.y + Wi.y, Ri.y + mi.y, Ri.y + Wi.y + mi.y],
        zi = Math.max(0, Math.floor(Math.min(...Xi))),
        Yi = Math.min(Ui - 1, Math.ceil(Math.max(...Xi))),
        di = Math.max(0, Math.floor(Math.min(...Qi))),
        si = Math.min(Ui - 1, Math.ceil(Math.max(...Qi)));
      for (let Oi = di; Oi <= si; Oi++)
        for (let ei = zi; ei <= Yi; ei++) {
          const Xi = ei + .5 - Ri.x,
            Qi = Oi + .5 - Ri.y,
            zi = (Xi * mi.y - Qi * mi.x) / Zi,
            Yi = (Wi.x * Qi - Wi.y * Xi) / Zi;
          if (zi < -Ii || zi > 1 + Ii || Yi < -Ii || Yi > 1 + Ii) continue;
          const di = Oi * Ui + ei;
          ui[di] = 1;
          const si = Gi + Math.min(Math.max(zi, 0), 1) * (Si - Gi),
            ti = vi + Math.min(Math.max(Yi, 0), 1) * (Pi - vi),
            Ti = Math.min(li.width - 1, Math.floor(si * li.width)),
            qi = 4 * (Math.min(li.height - 1, Math.floor(ti * li.height)) * li.width + Ti),
            gi = li.pixels[qi + 3] / 255;
          if (0 === gi) continue;
          const ri = 4 * di,
            ki = ii[ri + 3] / 255 * (1 - gi),
            ji = gi + ki;
          for (let ui = 0; ui < 3; ui++) ii[ri + ui] = (li.pixels[qi + ui] * Di * gi + ii[ri + ui] * ki) / ji;
          ii[ri + 3] = 255 * ji
        }
    }
    var Si = Ui(44195),
      Pi = Ui(44188),
      Di = Ui(44204);
    const Zi = new Map,
      Xi = new Map,
      Qi = new Map,
      zi = new Map;

    function Yi() {
      Zi.clear(), Xi.clear(), Qi.clear(), zi.clear()
    }

    function di(ii, ui, Ui) {
      return `${ui}|${Ui}|${ii}`
    }

    function si(ii, ui, Ui) {
      let ei = ii.get(ui);
      return void 0 === ei && (ei = Ui().catch((Ui => {
        throw ii.delete(ui), Ui
      })), ii.set(ui, ei)), ei
    }

    function Oi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Xi.get(di(ii, ui, Ui))
    }

    function ti(ii, ui, Ui, ei) {
      const Ri = di(ii, ui, Ui);
      return si(Zi, Ri, (async () => {
        const Wi = await qi(ei(ii), ui, Ui);
        return Xi.set(Ri, Wi), Wi
      }))
    }

    function Ti(ii, ui, Ui, ei) {
      return si(Qi, di(ii, ui, Ui), (async () => {
        const Ri = ei(ii),
          Wi = await (0, Pi.d)(Ri, ui, Ui);
        if (null !== Wi) return Wi;
        const mi = await qi(Ri, ui, Ui);
        return (0, Di.s)("encodeMs", (() => mi.toDataURL()))
      }))
    }
    async function qi(ii, ui, Ui) {
      let {
        top: Ii,
        left: Si,
        right: Pi,
        itemType: Zi
      } = ii;
      const [Xi, Qi, zi] = await Promise.all([gi(Ii), gi(Si), gi(Pi)]);
      return (0, Di.o)(!1), (0, Di.s)("rasterMs", (() => {
        const ii = function(ii, ui, Ui, Ri) {
            const Wi = (0, ei.j)(Ui, Ri),
              mi = Wi * ei.c.across,
              li = Wi * ei.c.down,
              Ii = Wi * ei.c.up,
              Si = Math.max(...ui.boxes.map((ii => ii[4]))),
              Pi = Ui / 2,
              Di = li + (Ui - li - li - Si * Ii) / 2,
              Zi = (ii, ui, Ui) => ({
                x: Pi + (ii - Ui) * mi,
                y: Di - li + (ii + Ui) * li + (Si - ui) * Ii
              }),
              Xi = (ii, Ui, ei, Ri, Wi, mi) => ({
                origin: ii,
                across: {
                  x: Ui.x - ii.x,
                  y: Ui.y - ii.y
                },
                down: {
                  x: ei.x - ii.x,
                  y: ei.y - ii.y
                },
                texture: Ri,
                rect: ui.cropFaces ? Wi : [0, 0, 1, 1],
                shade: mi
              }),
              Qi = new Uint8ClampedArray(Ui * Ui * 4),
              zi = new Uint8Array(Ui * Ui),
              Yi = ei.f;
            for (const [ei, di, si, Oi, ti, Ti] of ui.boxes) {
              const Ri = Xi(Zi(Oi, ti, Ti), Zi(Oi, ti, si), Zi(Oi, di, Ti), ii.right, ui.frameEdges ? [0, 1 - ti, Gi, 1 - di] : [1 - Ti, 1 - ti, 1 - si, 1 - di], Yi.right),
                Wi = Xi(Zi(ei, ti, Ti), Zi(Oi, ti, Ti), Zi(ei, di, Ti), ii.left, [ei, 1 - ti, Oi, 1 - di], Yi.left),
                mi = Xi(Zi(ei, ti, si), Zi(Oi, ti, si), Zi(ei, ti, Ti), ii.top, ui.frameEdges ? [ei, 1 - Gi, Oi, 1] : [ei, si, Oi, Ti], Yi.top);
              for (const ii of [Ri, Wi, mi]) vi(Qi, zi, Ui, ii)
            }
            return (0, ei.m)(Qi, Ui, Ri, (ii => 1 === zi[ii])), Qi
          }({
            top: Xi,
            left: Qi,
            right: zi
          }, function(ii) {
            return "SlabBlock" === ii ? Wi : "PaneBlock" === ii ? li : "StairsBlock" === ii ? mi : Ri
          }(Zi), ui, Ui),
          Ii = document.createElement("canvas");
        Ii.width = ui, Ii.height = ui;
        const Si = Ii.getContext("2d", {
          willReadFrequently: !0
        });
        if (!Si) throw new Error("Failed to get 2D context");
        return Si.putImageData(new ImageData(ii, ui, ui), 0, 0), Ii
      }))
    }

    function gi(ii) {
      return si(zi, (0, Si.e)(ii), (async () => {
        if ("string" === typeof ii) return ri(ii);
        const {
          sheetUrl: ui,
          top: Ui,
          size: ei,
          fileUrl: Ri
        } = ii;
        try {
          return ki(await (0, Pi.p)(ui), Ui, ei, ei)
        } catch {
          return ri(Ri)
        }
      }))
    }
    async function ri(ii) {
      const ui = await (0, Pi.m)(ii);
      return ki(ui, 0, ui.width, ui.height)
    }

    function ki(ii, ui, Ui, ei) {
      return (0, Di.s)("textureMs", (() => {
        const Ri = document.createElement("canvas");
        Ri.width = Ui, Ri.height = ei;
        const Wi = Ri.getContext("2d", {
          willReadFrequently: !0
        });
        if (!Wi) throw new Error("Failed to get 2D context");
        return Wi.drawImage(ii, 0, ui, Ui, ei, 0, 0, Ui, ei), {
          width: Ui,
          height: ei,
          pixels: Wi.getImageData(0, 0, Ui, ei).data
        }
      }))
    }
  },
  44438: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei,
      f: () => Gi,
      j: () => mi,
      m: () => Pi,
      n: () => Ii
    });
    const ei = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Ri = .6,
      Wi = {
        width: 2 * ei.across,
        height: 2 * ei.down + ei.up
      };

    function mi(ii, ui) {
      const Ui = ui > 0 ? ui + 1 : 0,
        mi = ii * Ri - ui / ei.across;
      return Math.max(0, Math.min(mi, (ii - 2 * Ui) / Wi.height))
    }
    const li = [15, 15, 15],
      Gi = {
        top: 1,
        left: .85,
        right: .7
      };

    function Ii(ii, ui, Ui, ei) {
      const {
        vertices: Ri,
        uvs: li,
        indices: Gi,
        shades: Ii
      } = ii, vi = function(ii, ui) {
        const Ui = mi(ii, ui),
          ei = Wi.width * Ui,
          Ri = Wi.height * Ui;
        return {
          left: (ii - ei) / 2,
          top: (ii - Ri) / 2,
          width: ei,
          height: Ri
        }
      }(Ui, ei), Si = new Float32Array(Ri.length);
      for (let Wi = 0; Wi < Ri.length; Wi += 3) Si[Wi] = vi.left + Ri[Wi] * vi.width, Si[Wi + 1] = vi.top + Ri[Wi + 1] * vi.height, Si[Wi + 2] = Ri[Wi + 2];
      const Di = new Float32Array(Ui * Ui).fill(-1 / 0),
        Zi = new Uint8ClampedArray(Ui * Ui * 4),
        Xi = 255 * ii.alphaCutoff;
      for (let Wi = 0; Wi < Gi.length; Wi += 3) {
        const [ii, ei, Ri] = [Gi[Wi], Gi[Wi + 1], Gi[Wi + 2]], [mi, vi, Pi] = [3 * ii, 3 * ei, 3 * Ri], [Qi, zi, Yi, di, si, Oi] = [Si[mi], Si[mi + 1], Si[vi], Si[vi + 1], Si[Pi], Si[Pi + 1]], ti = (Yi - Qi) * (Oi - zi) - (si - Qi) * (di - zi);
        if (Math.abs(ti) < 1e-9) continue;
        const Ti = Ii[Wi / 3],
          [qi, gi, ri, ki, ji, ni] = [li[2 * ii], li[2 * ii + 1], li[2 * ei], li[2 * ei + 1], li[2 * Ri], li[2 * Ri + 1]],
          Vi = Math.max(0, Math.floor(Math.min(Qi, Yi, si))),
          Hi = Math.min(Ui - 1, Math.ceil(Math.max(Qi, Yi, si))),
          Ei = Math.max(0, Math.floor(Math.min(zi, di, Oi))),
          fi = Math.min(Ui - 1, Math.ceil(Math.max(zi, di, Oi)));
        for (let Wi = Ei; Wi <= fi; Wi++)
          for (let ii = Vi; ii <= Hi; ii++) {
            const [ei, Ri] = [ii + .5, Wi + .5], li = ((ei - Qi) * (Oi - zi) - (si - Qi) * (Ri - zi)) / ti, Gi = ((Yi - Qi) * (Ri - zi) - (ei - Qi) * (di - zi)) / ti, Ii = 1 - li - Gi;
            if (Ii < 0 || li < 0 || Gi < 0) continue;
            const Vi = Ii * Si[mi + 2] + li * Si[vi + 2] + Gi * Si[Pi + 2],
              Hi = Wi * Ui + ii;
            if (Vi <= Di[Hi]) continue;
            const Ei = Math.max(0, Math.min(ui.width - 1, Math.floor((Ii * qi + li * ri + Gi * ji) * ui.width))),
              fi = 4 * (Math.max(0, Math.min(ui.height - 1, Math.floor((Ii * gi + li * ki + Gi * ni) * ui.height))) * ui.width + Ei);
            ui.pixels[fi + 3] < Xi || (Di[Hi] = Vi, Zi[4 * Hi] = ui.pixels[fi] * Ti, Zi[4 * Hi + 1] = ui.pixels[fi + 1] * Ti, Zi[4 * Hi + 2] = ui.pixels[fi + 2] * Ti, Zi[4 * Hi + 3] = 255)
          }
      }
      return Pi(Zi, Ui, ei), Zi
    }
    let vi = NaN,
      Si = new Int32Array(0);

    function Pi(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ui => 0 !== ii[4 * ui + 3];
      const Ri = new Uint8Array(ui * ui);
      for (let li = 0; li < ui * ui; li++) Ri[li] = ei(li) ? 1 : 0;
      const Wi = (ii, Ui) => ii >= 0 && Ui >= 0 && ii < ui && Ui < ui && 0 === Ri[Ui * ui + ii],
        mi = new Float32Array(ui * ui).fill(1 / 0),
        Gi = function(ii) {
          if (ii !== vi) {
            const ui = Math.ceil(ii + 1),
              Ui = [];
            for (let ei = -ui; ei <= ui; ei++)
              for (let Ri = -ui; Ri <= ui; Ri++) {
                const ui = Ri * Ri + ei * ei;
                ui > 0 && ui < (ii + 1) ** 2 && Ui.push(Ri, ei, ui)
              }
            vi = ii, Si = Int32Array.from(Ui)
          }
          return Si
        }(Ui);
      for (let li = 0; li < ui; li++)
        for (let ii = 0; ii < ui; ii++) {
          if (1 === Ri[li * ui + ii] && (Wi(ii - 1, li) || Wi(ii + 1, li) || Wi(ii, li - 1) || Wi(ii, li + 1)))
            for (let Ui = 0; Ui < Gi.length; Ui += 3) {
              const ei = ii + Gi[Ui],
                Ri = li + Gi[Ui + 1];
              if (ei >= 0 && Ri >= 0 && ei < ui && Ri < ui) {
                const ii = Ri * ui + ei;
                mi[ii] = Math.min(mi[ii], Gi[Ui + 2])
              }
            }
        }
      for (let Ii = 0; Ii < ui * ui; Ii++) 1 !== Ri[Ii] && mi[Ii] !== 1 / 0 && (ii.set(li, 4 * Ii), ii[4 * Ii + 3] = Math.round(255 * Math.min(1, Ui + 1 - Math.sqrt(mi[Ii]))))
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);