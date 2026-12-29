export const id = 1;
export const ids = [1];
export const modules = {
  44935: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      drawBlockIcon: () => Ch,
      drawBlockIconUrl: () => ih,
      getDrawnBlockIcon: () => lh,
      resetBlockIconDrawingForTests: () => Kh
    });
    var xh = Bh(44937);
    const Vh = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      kh = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      Oh = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      vh = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: !0
      },
      Zh = 1 / 32;
    const Rh = 1e-6;

    function nh(hh, bh, Bh, xh) {
      let {
        origin: Vh,
        across: kh,
        down: Oh,
        texture: vh,
        rect: [Zh, nh, oh, Wh],
        shade: Th
      } = xh;
      const Hh = kh.x * Oh.y - kh.y * Oh.x;
      if (Math.abs(Hh) < 1e-9) return;
      const th = [Vh.x, Vh.x + kh.x, Vh.x + Oh.x, Vh.x + kh.x + Oh.x],
        fh = [Vh.y, Vh.y + kh.y, Vh.y + Oh.y, Vh.y + kh.y + Oh.y],
        Xh = Math.max(0, Math.floor(Math.min(...th))),
        Kh = Math.min(Bh - 1, Math.ceil(Math.max(...th))),
        mh = Math.max(0, Math.floor(Math.min(...fh))),
        wh = Math.min(Bh - 1, Math.ceil(Math.max(...fh)));
      for (let lh = mh; lh <= wh; lh++)
        for (let xh = Xh; xh <= Kh; xh++) {
          const th = xh + .5 - Vh.x,
            fh = lh + .5 - Vh.y,
            Xh = (th * Oh.y - fh * Oh.x) / Hh,
            Kh = (kh.x * fh - kh.y * th) / Hh;
          if (Xh < -Rh || Xh > 1 + Rh || Kh < -Rh || Kh > 1 + Rh) continue;
          const mh = lh * Bh + xh;
          bh[mh] = 1;
          const wh = Zh + Math.min(Math.max(Xh, 0), 1) * (oh - Zh),
            Ch = nh + Math.min(Math.max(Kh, 0), 1) * (Wh - nh),
            ih = Math.min(vh.width - 1, Math.floor(wh * vh.width)),
            Yh = 4 * (Math.min(vh.height - 1, Math.floor(Ch * vh.height)) * vh.width + ih),
            Qh = vh.pixels[Yh + 3] / 255;
          if (0 === Qh) continue;
          const Lh = 4 * mh,
            ph = hh[Lh + 3] / 255 * (1 - Qh),
            dh = Qh + ph;
          for (let bh = 0; bh < 3; bh++) hh[Lh + bh] = (vh.pixels[Yh + bh] * Th * Qh + hh[Lh + bh] * ph) / dh;
          hh[Lh + 3] = 255 * dh
        }
    }
    var oh = Bh(44698),
      Wh = Bh(44691),
      Th = Bh(44703);
    const Hh = new Map,
      th = new Map,
      fh = new Map,
      Xh = new Map;

    function Kh() {
      Hh.clear(), th.clear(), fh.clear(), Xh.clear()
    }

    function mh(hh, bh, Bh) {
      return `${bh}|${Bh}|${hh}`
    }

    function wh(hh, bh, Bh) {
      let xh = hh.get(bh);
      return void 0 === xh && (xh = Bh().catch((Bh => {
        throw hh.delete(bh), Bh
      })), hh.set(bh, xh)), xh
    }

    function lh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return th.get(mh(hh, bh, Bh))
    }

    function Ch(hh, bh, Bh, xh) {
      const Vh = mh(hh, bh, Bh);
      return wh(Hh, Vh, (async () => {
        const kh = await Yh(xh(hh), bh, Bh);
        return th.set(Vh, kh), kh
      }))
    }

    function ih(hh, bh, Bh, xh) {
      return wh(fh, mh(hh, bh, Bh), (async () => {
        const Vh = xh(hh),
          kh = await (0, Wh.c)(Vh, bh, Bh);
        if (null !== kh) return kh;
        const Oh = await Yh(Vh, bh, Bh);
        return (0, Th.r)("encodeMs", (() => Oh.toDataURL()))
      }))
    }
    async function Yh(hh, bh, Bh) {
      let {
        top: Rh,
        left: oh,
        right: Wh,
        itemType: Hh
      } = hh;
      const [th, fh, Xh] = await Promise.all([Qh(Rh), Qh(oh), Qh(Wh)]);
      return (0, Th.k)(!1), (0, Th.r)("rasterMs", (() => {
        const hh = function(hh, bh, Bh, Vh) {
            const kh = (0, xh.f)(Bh, Vh),
              Oh = kh * xh.d.across,
              vh = kh * xh.d.down,
              Rh = kh * xh.d.up,
              oh = Math.max(...bh.boxes.map((hh => hh[4]))),
              Wh = Bh / 2,
              Th = vh + (Bh - vh - vh - oh * Rh) / 2,
              Hh = (hh, bh, Bh) => ({
                x: Wh + (hh - Bh) * Oh,
                y: Th - vh + (hh + Bh) * vh + (oh - bh) * Rh
              }),
              th = (hh, Bh, xh, Vh, kh, Oh) => ({
                origin: hh,
                across: {
                  x: Bh.x - hh.x,
                  y: Bh.y - hh.y
                },
                down: {
                  x: xh.x - hh.x,
                  y: xh.y - hh.y
                },
                texture: Vh,
                rect: bh.cropFaces ? kh : [0, 0, 1, 1],
                shade: Oh
              }),
              fh = new Uint8ClampedArray(Bh * Bh * 4),
              Xh = new Uint8Array(Bh * Bh),
              Kh = xh.e;
            for (const [xh, mh, wh, lh, Ch, ih] of bh.boxes) {
              const Vh = th(Hh(lh, Ch, ih), Hh(lh, Ch, wh), Hh(lh, mh, ih), hh.right, bh.frameEdges ? [0, 1 - Ch, Zh, 1 - mh] : [1 - ih, 1 - Ch, 1 - wh, 1 - mh], Kh.right),
                kh = th(Hh(xh, Ch, ih), Hh(lh, Ch, ih), Hh(xh, mh, ih), hh.left, [xh, 1 - Ch, lh, 1 - mh], Kh.left),
                Oh = th(Hh(xh, Ch, wh), Hh(lh, Ch, wh), Hh(xh, Ch, ih), hh.top, bh.frameEdges ? [xh, 1 - Zh, lh, 1] : [xh, wh, lh, ih], Kh.top);
              for (const hh of [Vh, kh, Oh]) nh(fh, Xh, Bh, hh)
            }
            return (0, xh.j)(fh, Bh, Vh, (hh => 1 === Xh[hh])), fh
          }({
            top: th,
            left: fh,
            right: Xh
          }, function(hh) {
            return "SlabBlock" === hh ? kh : "PaneBlock" === hh ? vh : "StairsBlock" === hh ? Oh : Vh
          }(Hh), bh, Bh),
          Rh = document.createElement("canvas");
        Rh.width = bh, Rh.height = bh;
        const oh = Rh.getContext("2d", {
          willReadFrequently: !0
        });
        if (!oh) throw new Error("Failed to get 2D context");
        return oh.putImageData(new ImageData(hh, bh, bh), 0, 0), Rh
      }))
    }

    function Qh(hh) {
      return wh(Xh, (0, oh.g)(hh), (async () => {
        if ("string" === typeof hh) return Lh(hh);
        const {
          sheetUrl: bh,
          top: Bh,
          size: xh,
          fileUrl: Vh
        } = hh;
        try {
          return ph(await (0, Wh.t)(bh), Bh, xh, xh)
        } catch {
          return Lh(Vh)
        }
      }))
    }
    async function Lh(hh) {
      const bh = await (0, Wh.p)(hh);
      return ph(bh, 0, bh.width, bh.height)
    }

    function ph(hh, bh, Bh, xh) {
      return (0, Th.r)("textureMs", (() => {
        const Vh = document.createElement("canvas");
        Vh.width = Bh, Vh.height = xh;
        const kh = Vh.getContext("2d", {
          willReadFrequently: !0
        });
        if (!kh) throw new Error("Failed to get 2D context");
        return kh.drawImage(hh, 0, bh, Bh, xh, 0, 0, Bh, xh), {
          width: Bh,
          height: xh,
          pixels: kh.getImageData(0, 0, Bh, xh).data
        }
      }))
    }
  },
  44937: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => xh,
      e: () => Zh,
      f: () => Oh,
      j: () => Wh,
      l: () => Rh
    });
    const xh = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Vh = .6,
      kh = {
        width: 2 * xh.across,
        height: 2 * xh.down + xh.up
      };

    function Oh(hh, bh) {
      const Bh = bh > 0 ? bh + 1 : 0,
        Oh = hh * Vh - bh / xh.across;
      return Math.max(0, Math.min(Oh, (hh - 2 * Bh) / kh.height))
    }
    const vh = [15, 15, 15],
      Zh = {
        top: 1,
        left: .85,
        right: .7
      };

    function Rh(hh, bh, Bh, xh) {
      const {
        vertices: Vh,
        uvs: vh,
        indices: Zh,
        shades: Rh
      } = hh, nh = function(hh, bh) {
        const Bh = Oh(hh, bh),
          xh = kh.width * Bh,
          Vh = kh.height * Bh;
        return {
          left: (hh - xh) / 2,
          top: (hh - Vh) / 2,
          width: xh,
          height: Vh
        }
      }(Bh, xh), oh = new Float32Array(Vh.length);
      for (let kh = 0; kh < Vh.length; kh += 3) oh[kh] = nh.left + Vh[kh] * nh.width, oh[kh + 1] = nh.top + Vh[kh + 1] * nh.height, oh[kh + 2] = Vh[kh + 2];
      const Th = new Float32Array(Bh * Bh).fill(-1 / 0),
        Hh = new Uint8ClampedArray(Bh * Bh * 4),
        th = 255 * hh.alphaCutoff;
      for (let kh = 0; kh < Zh.length; kh += 3) {
        const [hh, xh, Vh] = [Zh[kh], Zh[kh + 1], Zh[kh + 2]], [Oh, nh, Wh] = [3 * hh, 3 * xh, 3 * Vh], [fh, Xh, Kh, mh, wh, lh] = [oh[Oh], oh[Oh + 1], oh[nh], oh[nh + 1], oh[Wh], oh[Wh + 1]], Ch = (Kh - fh) * (lh - Xh) - (wh - fh) * (mh - Xh);
        if (Math.abs(Ch) < 1e-9) continue;
        const ih = Rh[kh / 3],
          [Yh, Qh, Lh, ph, dh, Ih] = [vh[2 * hh], vh[2 * hh + 1], vh[2 * xh], vh[2 * xh + 1], vh[2 * Vh], vh[2 * Vh + 1]],
          Jh = Math.max(0, Math.floor(Math.min(fh, Kh, wh))),
          Sh = Math.min(Bh - 1, Math.ceil(Math.max(fh, Kh, wh))),
          ah = Math.max(0, Math.floor(Math.min(Xh, mh, lh))),
          Nh = Math.min(Bh - 1, Math.ceil(Math.max(Xh, mh, lh)));
        for (let kh = ah; kh <= Nh; kh++)
          for (let hh = Jh; hh <= Sh; hh++) {
            const [xh, Vh] = [hh + .5, kh + .5], vh = ((xh - fh) * (lh - Xh) - (wh - fh) * (Vh - Xh)) / Ch, Zh = ((Kh - fh) * (Vh - Xh) - (xh - fh) * (mh - Xh)) / Ch, Rh = 1 - vh - Zh;
            if (Rh < 0 || vh < 0 || Zh < 0) continue;
            const Jh = Rh * oh[Oh + 2] + vh * oh[nh + 2] + Zh * oh[Wh + 2],
              Sh = kh * Bh + hh;
            if (Jh <= Th[Sh]) continue;
            const ah = Math.max(0, Math.min(bh.width - 1, Math.floor((Rh * Yh + vh * Lh + Zh * dh) * bh.width))),
              Nh = 4 * (Math.max(0, Math.min(bh.height - 1, Math.floor((Rh * Qh + vh * ph + Zh * Ih) * bh.height))) * bh.width + ah);
            bh.pixels[Nh + 3] < th || (Th[Sh] = Jh, Hh[4 * Sh] = bh.pixels[Nh] * ih, Hh[4 * Sh + 1] = bh.pixels[Nh + 1] * ih, Hh[4 * Sh + 2] = bh.pixels[Nh + 2] * ih, Hh[4 * Sh + 3] = 255)
          }
      }
      return Wh(Hh, Bh, xh), Hh
    }
    let nh = NaN,
      oh = new Int32Array(0);

    function Wh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bh => 0 !== hh[4 * bh + 3];
      const Vh = new Uint8Array(bh * bh);
      for (let vh = 0; vh < bh * bh; vh++) Vh[vh] = xh(vh) ? 1 : 0;
      const kh = (hh, Bh) => hh >= 0 && Bh >= 0 && hh < bh && Bh < bh && 0 === Vh[Bh * bh + hh],
        Oh = new Float32Array(bh * bh).fill(1 / 0),
        Zh = function(hh) {
          if (hh !== nh) {
            const bh = Math.ceil(hh + 1),
              Bh = [];
            for (let xh = -bh; xh <= bh; xh++)
              for (let Vh = -bh; Vh <= bh; Vh++) {
                const bh = Vh * Vh + xh * xh;
                bh > 0 && bh < (hh + 1) ** 2 && Bh.push(Vh, xh, bh)
              }
            nh = hh, oh = Int32Array.from(Bh)
          }
          return oh
        }(Bh);
      for (let vh = 0; vh < bh; vh++)
        for (let hh = 0; hh < bh; hh++) {
          if (1 === Vh[vh * bh + hh] && (kh(hh - 1, vh) || kh(hh + 1, vh) || kh(hh, vh - 1) || kh(hh, vh + 1)))
            for (let Bh = 0; Bh < Zh.length; Bh += 3) {
              const xh = hh + Zh[Bh],
                Vh = vh + Zh[Bh + 1];
              if (xh >= 0 && Vh >= 0 && xh < bh && Vh < bh) {
                const hh = Vh * bh + xh;
                Oh[hh] = Math.min(Oh[hh], Zh[Bh + 2])
              }
            }
        }
      for (let Rh = 0; Rh < bh * bh; Rh++) 1 !== Vh[Rh] && Oh[Rh] !== 1 / 0 && (hh.set(vh, 4 * Rh), hh[4 * Rh + 3] = Math.round(255 * Math.min(1, Bh + 1 - Math.sqrt(Oh[Rh]))))
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);