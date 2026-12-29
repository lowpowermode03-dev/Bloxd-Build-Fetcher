(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var hh = __webpack_require__.u,
        bh = __webpack_require__.e,
        Bh = {},
        xh = {};
      __webpack_require__.u = function(bh) {
        return hh(bh) + (Bh.hasOwnProperty(bh) ? "?" + Bh[bh] : "")
      }, __webpack_require__.e = function(Vh) {
        return bh(Vh).catch((function(bh) {
          var kh = xh.hasOwnProperty(Vh) ? xh[Vh] : 4;
          if (kh < 1) {
            var Oh = hh(Vh);
            if (bh.message = "Loading chunk " + Vh + " failed after 4 retries.\n(" + Oh + ")", bh.request = Oh, Bh[Vh] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete xh[Vh]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === bh.code) {
              var vh = __webpack_require__.miniCssF(Vh);
              bh.message = bh.message.replace("Loading chunk", "Loading CSS chunk").replace(Oh, vh), bh.request = vh, "function" === typeof reportError ? reportError(bh) : console.error(bh);
              var Zh = [];
              return __webpack_require__.f.j(Vh, Zh), Promise.all(Zh)
            }
            throw bh
          }
          return new Promise((function(hh) {
            var bh = 4 - kh + 1;
            setTimeout((function() {
              var bh = "cache-bust=" + Date.now();
              Bh[Vh] = bh, xh[Vh] = kh - 1, hh(__webpack_require__.e(Vh))
            }), function(hh) {
              return 500 * Math.pow(2, hh)
            }(bh))
          }))
        }))
      }
    }
  })();
  const hh = Math.SQRT1_2,
    bh = Math.SQRT1_2 / 2,
    Bh = Math.sqrt(3) / 2,
    xh = 2 * hh,
    Vh = 2 * bh + Bh;

  function kh(bh, Bh) {
    const xh = Bh > 0 ? Bh + 1 : 0,
      kh = .6 * bh - Bh / hh;
    return Math.max(0, Math.min(kh, (bh - 2 * xh) / Vh))
  }
  const Oh = [15, 15, 15],
    vh = {
      top: 1,
      left: .85,
      right: .7
    };

  function Zh(hh, bh, Bh, Oh) {
    const {
      vertices: vh,
      uvs: Zh,
      indices: Rh,
      shades: nh
    } = hh, Wh = function(hh, bh) {
      const Bh = kh(hh, bh),
        Oh = xh * Bh,
        vh = Vh * Bh;
      return {
        left: (hh - Oh) / 2,
        top: (hh - vh) / 2,
        width: Oh,
        height: vh
      }
    }(Bh, Oh), Th = new Float32Array(vh.length);
    for (let xh = 0; xh < vh.length; xh += 3) Th[xh] = Wh.left + vh[xh] * Wh.width, Th[xh + 1] = Wh.top + vh[xh + 1] * Wh.height, Th[xh + 2] = vh[xh + 2];
    const Hh = new Float32Array(Bh * Bh).fill(-1 / 0),
      th = new Uint8ClampedArray(Bh * Bh * 4),
      fh = 255 * hh.alphaCutoff;
    for (let xh = 0; xh < Rh.length; xh += 3) {
      const [hh, Vh, kh] = [Rh[xh], Rh[xh + 1], Rh[xh + 2]], [Oh, vh, oh] = [3 * hh, 3 * Vh, 3 * kh], [Wh, Xh, Kh, mh, wh, lh] = [Th[Oh], Th[Oh + 1], Th[vh], Th[vh + 1], Th[oh], Th[oh + 1]], Ch = (Kh - Wh) * (lh - Xh) - (wh - Wh) * (mh - Xh);
      if (Math.abs(Ch) < 1e-9) continue;
      const ih = nh[xh / 3],
        [Yh, Qh, Lh, ph, dh, Ih] = [Zh[2 * hh], Zh[2 * hh + 1], Zh[2 * Vh], Zh[2 * Vh + 1], Zh[2 * kh], Zh[2 * kh + 1]],
        Jh = Math.max(0, Math.floor(Math.min(Wh, Kh, wh))),
        Sh = Math.min(Bh - 1, Math.ceil(Math.max(Wh, Kh, wh))),
        ah = Math.max(0, Math.floor(Math.min(Xh, mh, lh))),
        Nh = Math.min(Bh - 1, Math.ceil(Math.max(Xh, mh, lh)));
      for (let xh = ah; xh <= Nh; xh++)
        for (let hh = Jh; hh <= Sh; hh++) {
          const [Vh, kh] = [hh + .5, xh + .5], Zh = ((Vh - Wh) * (lh - Xh) - (wh - Wh) * (kh - Xh)) / Ch, Rh = ((Kh - Wh) * (kh - Xh) - (Vh - Wh) * (mh - Xh)) / Ch, nh = 1 - Zh - Rh;
          if (nh < 0 || Zh < 0 || Rh < 0) continue;
          const Jh = nh * Th[Oh + 2] + Zh * Th[vh + 2] + Rh * Th[oh + 2],
            Sh = xh * Bh + hh;
          if (Jh <= Hh[Sh]) continue;
          const ah = Math.max(0, Math.min(bh.width - 1, Math.floor((nh * Yh + Zh * Lh + Rh * dh) * bh.width))),
            Nh = 4 * (Math.max(0, Math.min(bh.height - 1, Math.floor((nh * Qh + Zh * ph + Rh * Ih) * bh.height))) * bh.width + ah);
          bh.pixels[Nh + 3] < fh || (Hh[Sh] = Jh, th[4 * Sh] = bh.pixels[Nh] * ih, th[4 * Sh + 1] = bh.pixels[Nh + 1] * ih, th[4 * Sh + 2] = bh.pixels[Nh + 2] * ih, th[4 * Sh + 3] = 255)
        }
    }
    return oh(th, Bh, Oh), th
  }
  let Rh = NaN,
    nh = new Int32Array(0);

  function oh(hh, bh, Bh) {
    let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bh => 0 !== hh[4 * bh + 3];
    const Vh = new Uint8Array(bh * bh);
    for (let Oh = 0; Oh < bh * bh; Oh++) Vh[Oh] = xh(Oh) ? 1 : 0;
    const kh = (hh, Bh) => hh >= 0 && Bh >= 0 && hh < bh && Bh < bh && 0 === Vh[Bh * bh + hh],
      vh = new Float32Array(bh * bh).fill(1 / 0),
      Zh = function(hh) {
        if (hh !== Rh) {
          const bh = Math.ceil(hh + 1),
            Bh = [];
          for (let xh = -bh; xh <= bh; xh++)
            for (let Vh = -bh; Vh <= bh; Vh++) {
              const bh = Vh * Vh + xh * xh;
              bh > 0 && bh < (hh + 1) ** 2 && Bh.push(Vh, xh, bh)
            }
          Rh = hh, nh = Int32Array.from(Bh)
        }
        return nh
      }(Bh);
    for (let Oh = 0; Oh < bh; Oh++)
      for (let hh = 0; hh < bh; hh++) {
        if (1 === Vh[Oh * bh + hh] && (kh(hh - 1, Oh) || kh(hh + 1, Oh) || kh(hh, Oh - 1) || kh(hh, Oh + 1)))
          for (let Bh = 0; Bh < Zh.length; Bh += 3) {
            const xh = hh + Zh[Bh],
              Vh = Oh + Zh[Bh + 1];
            if (xh >= 0 && Vh >= 0 && xh < bh && Vh < bh) {
              const hh = Vh * bh + xh;
              vh[hh] = Math.min(vh[hh], Zh[Bh + 2])
            }
          }
      }
    for (let Rh = 0; Rh < bh * bh; Rh++) 1 !== Vh[Rh] && vh[Rh] !== 1 / 0 && (hh.set(Oh, 4 * Rh), hh[4 * Rh + 3] = Math.round(255 * Math.min(1, Bh + 1 - Math.sqrt(vh[Rh]))))
  }
  const Wh = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Th = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Hh = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    th = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: !0
    },
    fh = 1 / 32;
  const Xh = 1e-6;

  function Kh(hh, bh, Bh, xh) {
    let {
      origin: Vh,
      across: kh,
      down: Oh,
      texture: vh,
      rect: [Zh, Rh, nh, oh],
      shade: Wh
    } = xh;
    const Th = kh.x * Oh.y - kh.y * Oh.x;
    if (Math.abs(Th) < 1e-9) return;
    const Hh = [Vh.x, Vh.x + kh.x, Vh.x + Oh.x, Vh.x + kh.x + Oh.x],
      th = [Vh.y, Vh.y + kh.y, Vh.y + Oh.y, Vh.y + kh.y + Oh.y],
      fh = Math.max(0, Math.floor(Math.min(...Hh))),
      Kh = Math.min(Bh - 1, Math.ceil(Math.max(...Hh))),
      mh = Math.max(0, Math.floor(Math.min(...th))),
      wh = Math.min(Bh - 1, Math.ceil(Math.max(...th)));
    for (let lh = mh; lh <= wh; lh++)
      for (let xh = fh; xh <= Kh; xh++) {
        const Hh = xh + .5 - Vh.x,
          th = lh + .5 - Vh.y,
          fh = (Hh * Oh.y - th * Oh.x) / Th,
          Kh = (kh.x * th - kh.y * Hh) / Th;
        if (fh < -Xh || fh > 1 + Xh || Kh < -Xh || Kh > 1 + Xh) continue;
        const mh = lh * Bh + xh;
        bh[mh] = 1;
        const wh = Zh + Math.min(Math.max(fh, 0), 1) * (nh - Zh),
          Ch = Rh + Math.min(Math.max(Kh, 0), 1) * (oh - Rh),
          ih = Math.min(vh.width - 1, Math.floor(wh * vh.width)),
          Yh = 4 * (Math.min(vh.height - 1, Math.floor(Ch * vh.height)) * vh.width + ih),
          Qh = vh.pixels[Yh + 3] / 255;
        if (0 === Qh) continue;
        const Lh = 4 * mh,
          ph = hh[Lh + 3] / 255 * (1 - Qh),
          dh = Qh + ph;
        for (let bh = 0; bh < 3; bh++) hh[Lh + bh] = (vh.pixels[Yh + bh] * Wh * Qh + hh[Lh + bh] * ph) / dh;
        hh[Lh + 3] = 255 * dh
      }
  }
  const mh = {
    0: 1,
    2: 3,
    3: 1,
    4: 2,
    6: 4
  };
  async function wh(hh) {
    const bh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength);
    if (hh.length < 33 || 2303741511 !== bh.getUint32(0) || 218765834 !== bh.getUint32(4)) throw new Error("not a PNG");
    const Bh = bh.getUint32(16),
      xh = bh.getUint32(20),
      [Vh, kh, , , Oh] = hh.subarray(24, 29),
      vh = mh[kh],
      Zh = 3 === kh;
    if (void 0 === vh || 0 !== Oh || !(8 === Vh || 1 === vh && [1, 2, 4].includes(Vh))) throw new Error(`a PNG of colour type ${kh}, ${Vh} bits, interlace ${Oh}`);
    if (Bh < 1 || xh < 1 || Bh * xh > 1048576) throw new Error(`a PNG of ${Bh}x${xh}`);
    let Rh = new Uint8Array(0);
    const nh = [];
    for (let fh = 33; fh + 12 <= hh.length;) {
      const Bh = bh.getUint32(fh),
        xh = String.fromCharCode(...hh.subarray(fh + 4, fh + 8)),
        Vh = hh.slice(fh + 8, fh + 8 + Bh);
      if ("PLTE" === xh) {
        Rh = new Uint8Array(Bh / 3 * 4).fill(255);
        for (let hh = 0; hh < Bh; hh++) Rh[4 * Math.floor(hh / 3) + hh % 3] = Vh[hh]
      } else if ("tRNS" === xh) {
        if (!Zh) throw new Error("a PNG with a transparent colour key");
        for (let hh = 0; hh < Bh; hh++) Rh[4 * hh + 3] = Vh[hh]
      } else "IDAT" === xh && nh.push(Vh);
      fh += 12 + Bh
    }
    const oh = new Uint8Array(await new Response(new Blob(nh).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),
      Wh = Math.ceil(Bh * vh * Vh / 8);
    if (oh.length !== (Wh + 1) * xh) throw new Error(`a PNG's image data is ${oh.length} bytes, not ${(Wh+1)*xh}`);
    ! function(hh, bh, Bh, xh) {
      for (let Vh = 0; Vh < Bh; Vh++) {
        const Bh = Vh * (bh + 1) + 1,
          kh = hh[Bh - 1];
        if (kh > 4) throw new Error(`a PNG row filter ${kh}`);
        for (let Oh = 0; 0 !== kh && Oh < bh; Oh++) {
          const vh = Oh >= xh ? hh[Bh + Oh - xh] : 0,
            Zh = Vh > 0 ? hh[Bh + Oh - bh - 1] : 0;
          let Rh = vh;
          if (2 === kh) Rh = Zh;
          else if (3 === kh) Rh = vh + Zh >> 1;
          else if (4 === kh) {
            const kh = Oh >= xh && Vh > 0 ? hh[Bh + Oh - bh - 1 - xh] : 0,
              nh = Math.abs(Zh - kh),
              oh = Math.abs(vh - kh),
              Wh = Math.abs(vh + Zh - 2 * kh);
            Rh = nh <= oh && nh <= Wh ? vh : oh <= Wh ? Zh : kh
          }
          hh[Bh + Oh] += Rh
        }
      }
    }(oh, Wh, xh, Math.ceil(vh * Vh / 8));
    const Th = new Uint8Array(Bh * xh * 4),
      Hh = (1 << Vh) - 1,
      th = 255 / Hh;
    for (let fh = 0, Xh = 0; fh < xh; fh++) {
      const hh = fh * (Wh + 1) + 1;
      for (let bh = 0; bh < Bh; bh++, Xh += 4) {
        if (1 === vh) {
          const Bh = bh * Vh,
            xh = oh[hh + (Bh >> 3)] >> 8 - Vh - (7 & Bh) & Hh;
          if (Zh) {
            if (4 * xh >= Rh.length) throw new Error("a PNG palette index past its palette");
            Th.set(Rh.subarray(4 * xh, 4 * xh + 4), Xh)
          } else Th.fill(xh * th, Xh, Xh + 3), Th[Xh + 3] = 255;
          continue
        }
        const Bh = hh + bh * vh,
          xh = vh > 2;
        Th[Xh] = oh[Bh], Th[Xh + 1] = oh[xh ? Bh + 1 : Bh], Th[Xh + 2] = oh[xh ? Bh + 2 : Bh], Th[Xh + 3] = vh % 2 === 0 ? oh[Bh + vh - 1] : 255
      }
    }
    return {
      width: Bh,
      height: xh,
      pixels: Th
    }
  }

  function lh(hh, bh, Bh, xh, Vh) {
    let [kh, Oh] = bh, [vh, Zh] = xh;
    const Rh = new Float64Array(7),
      nh = (bh, Bh, xh, Vh) => {
        Rh.fill(0);
        for (let Oh = Bh; Oh < Vh; Oh++)
          for (let Bh = bh; Bh < xh; Bh++) {
            const bh = 4 * (Oh * kh + Bh),
              xh = hh[bh + 3];
            Rh[3] += xh;
            for (let Bh = 0; Bh < 3; Bh++) Rh[Bh] += hh[bh + Bh] * xh, Rh[4 + Bh] += hh[bh + Bh]
          }
      },
      oh = (hh, bh, Bh) => Math.floor(Math.max(hh, 0) * Bh / bh),
      Wh = (hh, bh, Bh) => Math.min(Math.ceil((Math.min(hh, bh - 1) + 1) * Bh / bh), Bh);
    for (let Th = 0, Hh = 0; Th < Zh; Th++) {
      const [hh, bh] = [oh(Th, Zh, Oh), Wh(Th, Zh, Oh)];
      for (let xh = 0; xh < vh; xh++, Hh += 4) {
        const [th, fh] = [oh(xh, vh, kh), Wh(xh, vh, kh)], Xh = (fh - th) * (bh - hh);
        nh(th, hh, fh, bh);
        let [Kh, mh] = [Rh[3], 0];
        if (Bh[Hh + 3] = Math.round(Kh / Xh), 0 === Kh) {
          const [hh, bh, Bh] = Rh.subarray(4);
          Vh && (nh(oh(xh - 2, vh, kh), oh(Th - 2, Zh, Oh), Wh(xh + 2, vh, kh), Wh(Th + 2, Zh, Oh)), Kh = Rh[3]), 0 === Kh && (Rh.set([hh, bh, Bh], 4), [Kh, mh] = [Xh, 4])
        }
        for (let hh = 0; hh < 3; hh++) Bh[Hh + hh] = Math.round(Rh[mh + hh] / Kh)
      }
    }
  }
  async function Ch(hh, bh, Bh) {
    const xh = await wh(hh);
    if (bh) {
      const hh = 4 * xh.width,
        bh = new Uint8Array(xh.pixels.length);
      for (let Bh = 0; Bh < xh.height; Bh++) bh.set(xh.pixels.subarray(Bh * hh, (Bh + 1) * hh), (xh.height - 1 - Bh) * hh);
      xh.pixels = bh
    }
    return function(hh, bh) {
      const {
        width: Bh,
        height: xh
      } = hh, Vh = 32 - Math.clz32(Math.max(Bh, xh)), kh = Array.from({
        length: Vh
      }, ((hh, bh) => [Math.max(Bh >> bh, 1), Math.max(xh >> bh, 1)])), Oh = new Uint8Array(kh.reduce(((hh, bh) => {
        let [Bh, xh] = bh;
        return hh + Bh * xh * 4
      }), 0));
      let vh = hh.pixels,
        Zh = kh[0],
        Rh = 0;
      for (const [nh, oh] of kh.entries()) {
        const hh = Oh.subarray(Rh, Rh + oh[0] * oh[1] * 4);
        0 !== nh || bh ? lh(vh, Zh, hh, oh, bh) : hh.set(vh), vh = hh, Zh = oh, Rh += hh.length
      }
      return {
        width: Bh,
        height: xh,
        texels: Oh
      }
    }(xh, Bh)
  }

  function ih(hh, bh, Bh) {
    const xh = hh.get(bh);
    if (void 0 === xh) throw new Error(`no ${Bh} was sent for ${bh.slice(0,100)}`);
    return xh
  }
  const Yh = {
      pixelsOf(hh) {
        const bh = new OffscreenCanvas(hh.width, hh.height),
          Bh = bh.getContext("2d", {
            willReadFrequently: !0
          });
        if (!Bh) throw new Error("no 2D context");
        return Bh.drawImage(hh, 0, 0), hh.close(), {
          width: bh.width,
          height: bh.height,
          pixels: Bh.getImageData(0, 0, bh.width, bh.height).data
        }
      },
      async encode(hh, bh) {
        const Bh = new OffscreenCanvas(bh, bh),
          xh = Bh.getContext("2d", {
            willReadFrequently: !0
          });
        if (!xh) throw new Error("no 2D context");
        xh.putImageData(new ImageData(hh, bh, bh), 0, 0);
        const Vh = await Bh.convertToBlob();
        return new Promise(((hh, bh) => {
          const Bh = new FileReader;
          Bh.onload = () => {
            hh(Bh.result)
          }, Bh.onerror = () => {
            var hh;
            bh(null !== (hh = Bh.error) && void 0 !== hh ? hh : new Error("the icon did not encode"))
          }, Bh.readAsDataURL(Vh)
        }))
      }
    },
    Qh = globalThis.WorkerGlobalScope;
  void 0 !== Qh && globalThis instanceof Qh && function(xh, Vh) {
    const Oh = new Map,
      Rh = new Map,
      nh = (hh, bh, Bh) => {
        (async () => {
          try {
            xh.postMessage({
              type: "drawn",
              id: hh,
              url: await Vh.encode(Bh(), bh)
            })
          } catch (kh) {
            xh.postMessage({
              type: "failed",
              message: String(kh)
            })
          }
        })()
      };
    xh.onmessage = Xh => {
      let {
        data: mh
      } = Xh;
      if ("texture" === mh.type) Oh.set(mh.key, Vh.pixelsOf(mh.bitmap));
      else if ("sheet" === mh.type) {
        const {
          width: hh,
          pixels: bh
        } = Vh.pixelsOf(mh.bitmap);
        for (const {
            key: Bh,
            top: xh,
            size: Vh
          }
          of mh.cells) Oh.set(Bh, {
          width: Vh,
          height: Vh,
          pixels: bh.slice(xh * hh * 4, (xh + Vh) * hh * 4)
        })
      } else if ("model" === mh.type) Rh.set(mh.name, {
        geometry: mh.geometry,
        texture: Vh.pixelsOf(mh.bitmap)
      });
      else if ("draw" === mh.type) {
        const {
          id: xh,
          top: Vh,
          left: Zh,
          right: Rh,
          itemType: Xh,
          size: wh,
          outlineWidth: lh
        } = mh;
        nh(xh, wh, (() => function(xh, Vh, Oh, Zh) {
          const Rh = kh(Oh, Zh),
            nh = Rh * hh,
            Wh = Rh * bh,
            Th = Rh * Bh,
            Hh = Math.max(...Vh.boxes.map((hh => hh[4]))),
            th = Oh / 2,
            Xh = Wh + (Oh - Wh - Wh - Hh * Th) / 2,
            mh = (hh, bh, Bh) => ({
              x: th + (hh - Bh) * nh,
              y: Xh - Wh + (hh + Bh) * Wh + (Hh - bh) * Th
            }),
            wh = (hh, bh, Bh, xh, kh, Oh) => ({
              origin: hh,
              across: {
                x: bh.x - hh.x,
                y: bh.y - hh.y
              },
              down: {
                x: Bh.x - hh.x,
                y: Bh.y - hh.y
              },
              texture: xh,
              rect: Vh.cropFaces ? kh : [0, 0, 1, 1],
              shade: Oh
            }),
            lh = new Uint8ClampedArray(Oh * Oh * 4),
            Ch = new Uint8Array(Oh * Oh),
            ih = vh;
          for (const [hh, bh, Bh, kh, vh, oh] of Vh.boxes) {
            const Zh = wh(mh(kh, vh, oh), mh(kh, vh, Bh), mh(kh, bh, oh), xh.right, Vh.frameEdges ? [0, 1 - vh, fh, 1 - bh] : [1 - oh, 1 - vh, 1 - Bh, 1 - bh], ih.right),
              Rh = wh(mh(hh, vh, oh), mh(kh, vh, oh), mh(hh, bh, oh), xh.left, [hh, 1 - vh, kh, 1 - bh], ih.left),
              nh = wh(mh(hh, vh, Bh), mh(kh, vh, Bh), mh(hh, vh, oh), xh.top, Vh.frameEdges ? [hh, .96875, kh, 1] : [hh, Bh, kh, oh], ih.top);
            for (const hh of [Zh, Rh, nh]) Kh(lh, Ch, Oh, hh)
          }
          return oh(lh, Oh, Zh, (hh => 1 === Ch[hh])), lh
        }({
          top: ih(Oh, Vh, "texture"),
          left: ih(Oh, Zh, "texture"),
          right: ih(Oh, Rh, "texture")
        }, function(hh) {
          return "SlabBlock" === hh ? Th : "PaneBlock" === hh ? th : "StairsBlock" === hh ? Hh : Wh
        }(Xh), wh, lh)))
      } else if ("levels" === mh.type) {
        const {
          id: hh,
          png: bh,
          flipY: Bh,
          bleed: Vh
        } = mh;
        Ch(bh, Bh, Vh).then((bh => {
          xh.postMessage({
            type: "levels",
            id: hh,
            image: bh
          }, [bh.texels.buffer])
        }), (bh => {
          console.warn("[blockIconWorker] the GPU makes an image's levels", bh), xh.postMessage({
            type: "levels",
            id: hh,
            image: null
          })
        }))
      } else {
        const {
          id: hh,
          name: bh,
          size: Bh,
          outlineWidth: xh
        } = mh;
        nh(hh, Bh, (() => {
          const {
            geometry: hh,
            texture: Vh
          } = ih(Rh, bh, "model");
          return Zh(hh, Vh, Bh, xh)
        }))
      }
    }, xh.postMessage({
      type: "started"
    })
  }(globalThis, Yh)
})();