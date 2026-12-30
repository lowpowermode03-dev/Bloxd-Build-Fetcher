export const id = 1;
export const ids = [1];
export const modules = {
  45021: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      drawBlockIcon: () => Pw,
      drawBlockIconUrl: () => yw,
      getDrawnBlockIcon: () => Nw,
      resetBlockIconDrawingForTests: () => nw
    });
    var sw = xw(45023);
    const Kw = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      ow = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      vw = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      Ow = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: !0
      },
      Ww = 1 / 32;
    const Sw = 1e-6;

    function Cw(ww, dw, xw, sw) {
      let {
        origin: Kw,
        across: ow,
        down: vw,
        texture: Ow,
        rect: [Ww, Cw, Hw, bw],
        shade: mw
      } = sw;
      const Dw = ow.x * vw.y - ow.y * vw.x;
      if (Math.abs(Dw) < 1e-9) return;
      const Yw = [Kw.x, Kw.x + ow.x, Kw.x + vw.x, Kw.x + ow.x + vw.x],
        tw = [Kw.y, Kw.y + ow.y, Kw.y + vw.y, Kw.y + ow.y + vw.y],
        Mw = Math.max(0, Math.floor(Math.min(...Yw))),
        nw = Math.min(xw - 1, Math.ceil(Math.max(...Yw))),
        Vw = Math.max(0, Math.floor(Math.min(...tw))),
        Iw = Math.min(xw - 1, Math.ceil(Math.max(...tw)));
      for (let Nw = Vw; Nw <= Iw; Nw++)
        for (let sw = Mw; sw <= nw; sw++) {
          const Yw = sw + .5 - Kw.x,
            tw = Nw + .5 - Kw.y,
            Mw = (Yw * vw.y - tw * vw.x) / Dw,
            nw = (ow.x * tw - ow.y * Yw) / Dw;
          if (Mw < -Sw || Mw > 1 + Sw || nw < -Sw || nw > 1 + Sw) continue;
          const Vw = Nw * xw + sw;
          dw[Vw] = 1;
          const Iw = Ww + Math.min(Math.max(Mw, 0), 1) * (Hw - Ww),
            Pw = Cw + Math.min(Math.max(nw, 0), 1) * (bw - Cw),
            yw = Math.min(Ow.width - 1, Math.floor(Iw * Ow.width)),
            Ew = 4 * (Math.min(Ow.height - 1, Math.floor(Pw * Ow.height)) * Ow.width + yw),
            fw = Ow.pixels[Ew + 3] / 255;
          if (0 === fw) continue;
          const Jw = 4 * Vw,
            pw = ww[Jw + 3] / 255 * (1 - fw),
            Tw = fw + pw;
          for (let dw = 0; dw < 3; dw++) ww[Jw + dw] = (Ow.pixels[Ew + dw] * mw * fw + ww[Jw + dw] * pw) / Tw;
          ww[Jw + 3] = 255 * Tw
        }
    }
    var Hw = xw(44749),
      bw = xw(44728),
      mw = xw(44752);
    const Dw = new Map,
      Yw = new Map,
      tw = new Map,
      Mw = new Map;

    function nw() {
      Dw.clear(), Yw.clear(), tw.clear(), Mw.clear()
    }

    function Vw(ww, dw, xw) {
      return `${dw}|${xw}|${ww}`
    }

    function Iw(ww, dw, xw) {
      let sw = ww.get(dw);
      return void 0 === sw && (sw = xw().catch((xw => {
        throw ww.delete(dw), xw
      })), ww.set(dw, sw)), sw
    }

    function Nw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Yw.get(Vw(ww, dw, xw))
    }

    function Pw(ww, dw, xw, sw) {
      const Kw = Vw(ww, dw, xw);
      return Iw(Dw, Kw, (async () => {
        const ow = await Ew(sw(ww), dw, xw);
        return Yw.set(Kw, ow), ow
      }))
    }

    function yw(ww, dw, xw, sw) {
      return Iw(tw, Vw(ww, dw, xw), (async () => {
        const Kw = sw(ww),
          ow = await (0, bw.b)(Kw, dw, xw);
        if (null !== ow) return ow;
        const vw = await Ew(Kw, dw, xw);
        return (0, mw.t)("encodeMs", (() => vw.toDataURL()))
      }))
    }
    async function Ew(ww, dw, xw) {
      let {
        top: Sw,
        left: Hw,
        right: bw,
        itemType: Dw
      } = ww;
      const [Yw, tw, Mw] = await Promise.all([fw(Sw), fw(Hw), fw(bw)]);
      return (0, mw.q)(!1), (0, mw.t)("rasterMs", (() => {
        const ww = function(ww, dw, xw, Kw) {
            const ow = (0, sw.i)(xw, Kw),
              vw = ow * sw.d.across,
              Ow = ow * sw.d.down,
              Sw = ow * sw.d.up,
              Hw = Math.max(...dw.boxes.map((ww => ww[4]))),
              bw = xw / 2,
              mw = Ow + (xw - Ow - Ow - Hw * Sw) / 2,
              Dw = (ww, dw, xw) => ({
                x: bw + (ww - xw) * vw,
                y: mw - Ow + (ww + xw) * Ow + (Hw - dw) * Sw
              }),
              Yw = (ww, xw, sw, Kw, ow, vw) => ({
                origin: ww,
                across: {
                  x: xw.x - ww.x,
                  y: xw.y - ww.y
                },
                down: {
                  x: sw.x - ww.x,
                  y: sw.y - ww.y
                },
                texture: Kw,
                rect: dw.cropFaces ? ow : [0, 0, 1, 1],
                shade: vw
              }),
              tw = new Uint8ClampedArray(xw * xw * 4),
              Mw = new Uint8Array(xw * xw),
              nw = sw.f;
            for (const [sw, Vw, Iw, Nw, Pw, yw] of dw.boxes) {
              const Kw = Yw(Dw(Nw, Pw, yw), Dw(Nw, Pw, Iw), Dw(Nw, Vw, yw), ww.right, dw.frameEdges ? [0, 1 - Pw, Ww, 1 - Vw] : [1 - yw, 1 - Pw, 1 - Iw, 1 - Vw], nw.right),
                ow = Yw(Dw(sw, Pw, yw), Dw(Nw, Pw, yw), Dw(sw, Vw, yw), ww.left, [sw, 1 - Pw, Nw, 1 - Vw], nw.left),
                vw = Yw(Dw(sw, Pw, Iw), Dw(Nw, Pw, Iw), Dw(sw, Pw, yw), ww.top, dw.frameEdges ? [sw, 1 - Ww, Nw, 1] : [sw, Iw, Nw, yw], nw.top);
              for (const ww of [Kw, ow, vw]) Cw(tw, Mw, xw, ww)
            }
            return (0, sw.m)(tw, xw, Kw, (ww => 1 === Mw[ww])), tw
          }({
            top: Yw,
            left: tw,
            right: Mw
          }, function(ww) {
            return "SlabBlock" === ww ? ow : "PaneBlock" === ww ? Ow : "StairsBlock" === ww ? vw : Kw
          }(Dw), dw, xw),
          Sw = document.createElement("canvas");
        Sw.width = dw, Sw.height = dw;
        const Hw = Sw.getContext("2d", {
          willReadFrequently: !0
        });
        if (!Hw) throw new Error("Failed to get 2D context");
        return Hw.putImageData(new ImageData(ww, dw, dw), 0, 0), Sw
      }))
    }

    function fw(ww) {
      return Iw(Mw, (0, Hw.g)(ww), (async () => {
        if ("string" === typeof ww) return Jw(ww);
        const {
          sheetUrl: dw,
          top: xw,
          size: sw,
          fileUrl: Kw
        } = ww;
        try {
          return pw(await (0, bw.l)(dw), xw, sw, sw)
        } catch {
          return Jw(Kw)
        }
      }))
    }
    async function Jw(ww) {
      const dw = await (0, bw.j)(ww);
      return pw(dw, 0, dw.width, dw.height)
    }

    function pw(ww, dw, xw, sw) {
      return (0, mw.t)("textureMs", (() => {
        const Kw = document.createElement("canvas");
        Kw.width = xw, Kw.height = sw;
        const ow = Kw.getContext("2d", {
          willReadFrequently: !0
        });
        if (!ow) throw new Error("Failed to get 2D context");
        return ow.drawImage(ww, 0, dw, xw, sw, 0, 0, xw, sw), {
          width: xw,
          height: sw,
          pixels: ow.getImageData(0, 0, xw, sw).data
        }
      }))
    }
  },
  45023: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw,
      f: () => Ww,
      i: () => vw,
      m: () => bw,
      p: () => Sw
    });
    const sw = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Kw = .6,
      ow = {
        width: 2 * sw.across,
        height: 2 * sw.down + sw.up
      };

    function vw(ww, dw) {
      const xw = dw > 0 ? dw + 1 : 0,
        vw = ww * Kw - dw / sw.across;
      return Math.max(0, Math.min(vw, (ww - 2 * xw) / ow.height))
    }
    const Ow = [15, 15, 15],
      Ww = {
        top: 1,
        left: .85,
        right: .7
      };

    function Sw(ww, dw, xw, sw) {
      const {
        vertices: Kw,
        uvs: Ow,
        indices: Ww,
        shades: Sw
      } = ww, Cw = function(ww, dw) {
        const xw = vw(ww, dw),
          sw = ow.width * xw,
          Kw = ow.height * xw;
        return {
          left: (ww - sw) / 2,
          top: (ww - Kw) / 2,
          width: sw,
          height: Kw
        }
      }(xw, sw), Hw = new Float32Array(Kw.length);
      for (let ow = 0; ow < Kw.length; ow += 3) Hw[ow] = Cw.left + Kw[ow] * Cw.width, Hw[ow + 1] = Cw.top + Kw[ow + 1] * Cw.height, Hw[ow + 2] = Kw[ow + 2];
      const mw = new Float32Array(xw * xw).fill(-1 / 0),
        Dw = new Uint8ClampedArray(xw * xw * 4),
        Yw = 255 * ww.alphaCutoff;
      for (let ow = 0; ow < Ww.length; ow += 3) {
        const [ww, sw, Kw] = [Ww[ow], Ww[ow + 1], Ww[ow + 2]], [vw, Cw, bw] = [3 * ww, 3 * sw, 3 * Kw], [tw, Mw, nw, Vw, Iw, Nw] = [Hw[vw], Hw[vw + 1], Hw[Cw], Hw[Cw + 1], Hw[bw], Hw[bw + 1]], Pw = (nw - tw) * (Nw - Mw) - (Iw - tw) * (Vw - Mw);
        if (Math.abs(Pw) < 1e-9) continue;
        const yw = Sw[ow / 3],
          [Ew, fw, Jw, pw, Tw, Uw] = [Ow[2 * ww], Ow[2 * ww + 1], Ow[2 * sw], Ow[2 * sw + 1], Ow[2 * Kw], Ow[2 * Kw + 1]],
          iw = Math.max(0, Math.floor(Math.min(tw, nw, Iw))),
          aw = Math.min(xw - 1, Math.ceil(Math.max(tw, nw, Iw))),
          Aw = Math.max(0, Math.floor(Math.min(Mw, Vw, Nw))),
          jw = Math.min(xw - 1, Math.ceil(Math.max(Mw, Vw, Nw)));
        for (let ow = Aw; ow <= jw; ow++)
          for (let ww = iw; ww <= aw; ww++) {
            const [sw, Kw] = [ww + .5, ow + .5], Ow = ((sw - tw) * (Nw - Mw) - (Iw - tw) * (Kw - Mw)) / Pw, Ww = ((nw - tw) * (Kw - Mw) - (sw - tw) * (Vw - Mw)) / Pw, Sw = 1 - Ow - Ww;
            if (Sw < 0 || Ow < 0 || Ww < 0) continue;
            const iw = Sw * Hw[vw + 2] + Ow * Hw[Cw + 2] + Ww * Hw[bw + 2],
              aw = ow * xw + ww;
            if (iw <= mw[aw]) continue;
            const Aw = Math.max(0, Math.min(dw.width - 1, Math.floor((Sw * Ew + Ow * Jw + Ww * Tw) * dw.width))),
              jw = 4 * (Math.max(0, Math.min(dw.height - 1, Math.floor((Sw * fw + Ow * pw + Ww * Uw) * dw.height))) * dw.width + Aw);
            dw.pixels[jw + 3] < Yw || (mw[aw] = iw, Dw[4 * aw] = dw.pixels[jw] * yw, Dw[4 * aw + 1] = dw.pixels[jw + 1] * yw, Dw[4 * aw + 2] = dw.pixels[jw + 2] * yw, Dw[4 * aw + 3] = 255)
          }
      }
      return bw(Dw, xw, sw), Dw
    }
    let Cw = NaN,
      Hw = new Int32Array(0);

    function bw(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dw => 0 !== ww[4 * dw + 3];
      const Kw = new Uint8Array(dw * dw);
      for (let Ow = 0; Ow < dw * dw; Ow++) Kw[Ow] = sw(Ow) ? 1 : 0;
      const ow = (ww, xw) => ww >= 0 && xw >= 0 && ww < dw && xw < dw && 0 === Kw[xw * dw + ww],
        vw = new Float32Array(dw * dw).fill(1 / 0),
        Ww = function(ww) {
          if (ww !== Cw) {
            const dw = Math.ceil(ww + 1),
              xw = [];
            for (let sw = -dw; sw <= dw; sw++)
              for (let Kw = -dw; Kw <= dw; Kw++) {
                const dw = Kw * Kw + sw * sw;
                dw > 0 && dw < (ww + 1) ** 2 && xw.push(Kw, sw, dw)
              }
            Cw = ww, Hw = Int32Array.from(xw)
          }
          return Hw
        }(xw);
      for (let Ow = 0; Ow < dw; Ow++)
        for (let ww = 0; ww < dw; ww++) {
          if (1 === Kw[Ow * dw + ww] && (ow(ww - 1, Ow) || ow(ww + 1, Ow) || ow(ww, Ow - 1) || ow(ww, Ow + 1)))
            for (let xw = 0; xw < Ww.length; xw += 3) {
              const sw = ww + Ww[xw],
                Kw = Ow + Ww[xw + 1];
              if (sw >= 0 && Kw >= 0 && sw < dw && Kw < dw) {
                const ww = Kw * dw + sw;
                vw[ww] = Math.min(vw[ww], Ww[xw + 2])
              }
            }
        }
      for (let Sw = 0; Sw < dw * dw; Sw++) 1 !== Kw[Sw] && vw[Sw] !== 1 / 0 && (ww.set(Ow, 4 * Sw), ww[4 * Sw + 3] = Math.round(255 * Math.min(1, xw + 1 - Math.sqrt(vw[Sw]))))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);