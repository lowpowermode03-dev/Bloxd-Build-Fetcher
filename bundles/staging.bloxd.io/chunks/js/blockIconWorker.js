(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ww = __webpack_require__.u,
        dw = __webpack_require__.e,
        xw = {},
        sw = {};
      __webpack_require__.u = function(dw) {
        return ww(dw) + (xw.hasOwnProperty(dw) ? "?" + xw[dw] : "")
      }, __webpack_require__.e = function(Kw) {
        return dw(Kw).catch((function(dw) {
          var ow = sw.hasOwnProperty(Kw) ? sw[Kw] : 4;
          if (ow < 1) {
            var vw = ww(Kw);
            if (dw.message = "Loading chunk " + Kw + " failed after 4 retries.\n(" + vw + ")", dw.request = vw, xw[Kw] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete sw[Kw]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === dw.code) {
              var Ow = __webpack_require__.miniCssF(Kw);
              dw.message = dw.message.replace("Loading chunk", "Loading CSS chunk").replace(vw, Ow), dw.request = Ow, "function" === typeof reportError ? reportError(dw) : console.error(dw);
              var Ww = [];
              return __webpack_require__.f.j(Kw, Ww), Promise.all(Ww)
            }
            throw dw
          }
          return new Promise((function(ww) {
            var dw = 4 - ow + 1;
            setTimeout((function() {
              var dw = "cache-bust=" + Date.now();
              xw[Kw] = dw, sw[Kw] = ow - 1, ww(__webpack_require__.e(Kw))
            }), function(ww) {
              return 500 * Math.pow(2, ww)
            }(dw))
          }))
        }))
      }
    }
  })();
  const ww = Math.SQRT1_2,
    dw = Math.SQRT1_2 / 2,
    xw = Math.sqrt(3) / 2,
    sw = 2 * ww,
    Kw = 2 * dw + xw;

  function ow(dw, xw) {
    const sw = xw > 0 ? xw + 1 : 0,
      ow = .6 * dw - xw / ww;
    return Math.max(0, Math.min(ow, (dw - 2 * sw) / Kw))
  }
  const vw = [15, 15, 15],
    Ow = {
      top: 1,
      left: .85,
      right: .7
    };

  function Ww(ww, dw, xw, vw) {
    const {
      vertices: Ow,
      uvs: Ww,
      indices: Sw,
      shades: Cw
    } = ww, bw = function(ww, dw) {
      const xw = ow(ww, dw),
        vw = sw * xw,
        Ow = Kw * xw;
      return {
        left: (ww - vw) / 2,
        top: (ww - Ow) / 2,
        width: vw,
        height: Ow
      }
    }(xw, vw), mw = new Float32Array(Ow.length);
    for (let sw = 0; sw < Ow.length; sw += 3) mw[sw] = bw.left + Ow[sw] * bw.width, mw[sw + 1] = bw.top + Ow[sw + 1] * bw.height, mw[sw + 2] = Ow[sw + 2];
    const Dw = new Float32Array(xw * xw).fill(-1 / 0),
      Yw = new Uint8ClampedArray(xw * xw * 4),
      tw = 255 * ww.alphaCutoff;
    for (let sw = 0; sw < Sw.length; sw += 3) {
      const [ww, Kw, ow] = [Sw[sw], Sw[sw + 1], Sw[sw + 2]], [vw, Ow, Hw] = [3 * ww, 3 * Kw, 3 * ow], [bw, Mw, nw, Vw, Iw, Nw] = [mw[vw], mw[vw + 1], mw[Ow], mw[Ow + 1], mw[Hw], mw[Hw + 1]], Pw = (nw - bw) * (Nw - Mw) - (Iw - bw) * (Vw - Mw);
      if (Math.abs(Pw) < 1e-9) continue;
      const yw = Cw[sw / 3],
        [Ew, fw, Jw, pw, Tw, Uw] = [Ww[2 * ww], Ww[2 * ww + 1], Ww[2 * Kw], Ww[2 * Kw + 1], Ww[2 * ow], Ww[2 * ow + 1]],
        iw = Math.max(0, Math.floor(Math.min(bw, nw, Iw))),
        aw = Math.min(xw - 1, Math.ceil(Math.max(bw, nw, Iw))),
        Aw = Math.max(0, Math.floor(Math.min(Mw, Vw, Nw))),
        jw = Math.min(xw - 1, Math.ceil(Math.max(Mw, Vw, Nw)));
      for (let sw = Aw; sw <= jw; sw++)
        for (let ww = iw; ww <= aw; ww++) {
          const [Kw, ow] = [ww + .5, sw + .5], Ww = ((Kw - bw) * (Nw - Mw) - (Iw - bw) * (ow - Mw)) / Pw, Sw = ((nw - bw) * (ow - Mw) - (Kw - bw) * (Vw - Mw)) / Pw, Cw = 1 - Ww - Sw;
          if (Cw < 0 || Ww < 0 || Sw < 0) continue;
          const iw = Cw * mw[vw + 2] + Ww * mw[Ow + 2] + Sw * mw[Hw + 2],
            aw = sw * xw + ww;
          if (iw <= Dw[aw]) continue;
          const Aw = Math.max(0, Math.min(dw.width - 1, Math.floor((Cw * Ew + Ww * Jw + Sw * Tw) * dw.width))),
            jw = 4 * (Math.max(0, Math.min(dw.height - 1, Math.floor((Cw * fw + Ww * pw + Sw * Uw) * dw.height))) * dw.width + Aw);
          dw.pixels[jw + 3] < tw || (Dw[aw] = iw, Yw[4 * aw] = dw.pixels[jw] * yw, Yw[4 * aw + 1] = dw.pixels[jw + 1] * yw, Yw[4 * aw + 2] = dw.pixels[jw + 2] * yw, Yw[4 * aw + 3] = 255)
        }
    }
    return Hw(Yw, xw, vw), Yw
  }
  let Sw = NaN,
    Cw = new Int32Array(0);

  function Hw(ww, dw, xw) {
    let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dw => 0 !== ww[4 * dw + 3];
    const Kw = new Uint8Array(dw * dw);
    for (let vw = 0; vw < dw * dw; vw++) Kw[vw] = sw(vw) ? 1 : 0;
    const ow = (ww, xw) => ww >= 0 && xw >= 0 && ww < dw && xw < dw && 0 === Kw[xw * dw + ww],
      Ow = new Float32Array(dw * dw).fill(1 / 0),
      Ww = function(ww) {
        if (ww !== Sw) {
          const dw = Math.ceil(ww + 1),
            xw = [];
          for (let sw = -dw; sw <= dw; sw++)
            for (let Kw = -dw; Kw <= dw; Kw++) {
              const dw = Kw * Kw + sw * sw;
              dw > 0 && dw < (ww + 1) ** 2 && xw.push(Kw, sw, dw)
            }
          Sw = ww, Cw = Int32Array.from(xw)
        }
        return Cw
      }(xw);
    for (let vw = 0; vw < dw; vw++)
      for (let ww = 0; ww < dw; ww++) {
        if (1 === Kw[vw * dw + ww] && (ow(ww - 1, vw) || ow(ww + 1, vw) || ow(ww, vw - 1) || ow(ww, vw + 1)))
          for (let xw = 0; xw < Ww.length; xw += 3) {
            const sw = ww + Ww[xw],
              Kw = vw + Ww[xw + 1];
            if (sw >= 0 && Kw >= 0 && sw < dw && Kw < dw) {
              const ww = Kw * dw + sw;
              Ow[ww] = Math.min(Ow[ww], Ww[xw + 2])
            }
          }
      }
    for (let Sw = 0; Sw < dw * dw; Sw++) 1 !== Kw[Sw] && Ow[Sw] !== 1 / 0 && (ww.set(vw, 4 * Sw), ww[4 * Sw + 3] = Math.round(255 * Math.min(1, xw + 1 - Math.sqrt(Ow[Sw]))))
  }
  const bw = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    mw = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Dw = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    Yw = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: !0
    },
    tw = 1 / 32;
  const Mw = 1e-6;

  function nw(ww, dw, xw, sw) {
    let {
      origin: Kw,
      across: ow,
      down: vw,
      texture: Ow,
      rect: [Ww, Sw, Cw, Hw],
      shade: bw
    } = sw;
    const mw = ow.x * vw.y - ow.y * vw.x;
    if (Math.abs(mw) < 1e-9) return;
    const Dw = [Kw.x, Kw.x + ow.x, Kw.x + vw.x, Kw.x + ow.x + vw.x],
      Yw = [Kw.y, Kw.y + ow.y, Kw.y + vw.y, Kw.y + ow.y + vw.y],
      tw = Math.max(0, Math.floor(Math.min(...Dw))),
      nw = Math.min(xw - 1, Math.ceil(Math.max(...Dw))),
      Vw = Math.max(0, Math.floor(Math.min(...Yw))),
      Iw = Math.min(xw - 1, Math.ceil(Math.max(...Yw)));
    for (let Nw = Vw; Nw <= Iw; Nw++)
      for (let sw = tw; sw <= nw; sw++) {
        const Dw = sw + .5 - Kw.x,
          Yw = Nw + .5 - Kw.y,
          tw = (Dw * vw.y - Yw * vw.x) / mw,
          nw = (ow.x * Yw - ow.y * Dw) / mw;
        if (tw < -Mw || tw > 1 + Mw || nw < -Mw || nw > 1 + Mw) continue;
        const Vw = Nw * xw + sw;
        dw[Vw] = 1;
        const Iw = Ww + Math.min(Math.max(tw, 0), 1) * (Cw - Ww),
          Pw = Sw + Math.min(Math.max(nw, 0), 1) * (Hw - Sw),
          yw = Math.min(Ow.width - 1, Math.floor(Iw * Ow.width)),
          Ew = 4 * (Math.min(Ow.height - 1, Math.floor(Pw * Ow.height)) * Ow.width + yw),
          fw = Ow.pixels[Ew + 3] / 255;
        if (0 === fw) continue;
        const Jw = 4 * Vw,
          pw = ww[Jw + 3] / 255 * (1 - fw),
          Tw = fw + pw;
        for (let dw = 0; dw < 3; dw++) ww[Jw + dw] = (Ow.pixels[Ew + dw] * bw * fw + ww[Jw + dw] * pw) / Tw;
        ww[Jw + 3] = 255 * Tw
      }
  }
  const Vw = {
    0: 1,
    2: 3,
    3: 1,
    4: 2,
    6: 4
  };
  async function Iw(ww) {
    const dw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
    if (ww.length < 33 || 2303741511 !== dw.getUint32(0) || 218765834 !== dw.getUint32(4)) throw new Error("not a PNG");
    const xw = dw.getUint32(16),
      sw = dw.getUint32(20),
      [Kw, ow, , , vw] = ww.subarray(24, 29),
      Ow = Vw[ow],
      Ww = 3 === ow;
    if (void 0 === Ow || 0 !== vw || !(8 === Kw || 1 === Ow && [1, 2, 4].includes(Kw))) throw new Error(`a PNG of colour type ${ow}, ${Kw} bits, interlace ${vw}`);
    if (xw < 1 || sw < 1 || xw * sw > 1048576) throw new Error(`a PNG of ${xw}x${sw}`);
    let Sw = new Uint8Array(0);
    const Cw = [];
    for (let tw = 33; tw + 12 <= ww.length;) {
      const xw = dw.getUint32(tw),
        sw = String.fromCharCode(...ww.subarray(tw + 4, tw + 8)),
        Kw = ww.slice(tw + 8, tw + 8 + xw);
      if ("PLTE" === sw) {
        Sw = new Uint8Array(xw / 3 * 4).fill(255);
        for (let ww = 0; ww < xw; ww++) Sw[4 * Math.floor(ww / 3) + ww % 3] = Kw[ww]
      } else if ("tRNS" === sw) {
        if (!Ww) throw new Error("a PNG with a transparent colour key");
        for (let ww = 0; ww < xw; ww++) Sw[4 * ww + 3] = Kw[ww]
      } else "IDAT" === sw && Cw.push(Kw);
      tw += 12 + xw
    }
    const Hw = new Uint8Array(await new Response(new Blob(Cw).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),
      bw = Math.ceil(xw * Ow * Kw / 8);
    if (Hw.length !== (bw + 1) * sw) throw new Error(`a PNG's image data is ${Hw.length} bytes, not ${(bw+1)*sw}`);
    ! function(ww, dw, xw, sw) {
      for (let Kw = 0; Kw < xw; Kw++) {
        const xw = Kw * (dw + 1) + 1,
          ow = ww[xw - 1];
        if (ow > 4) throw new Error(`a PNG row filter ${ow}`);
        for (let vw = 0; 0 !== ow && vw < dw; vw++) {
          const Ow = vw >= sw ? ww[xw + vw - sw] : 0,
            Ww = Kw > 0 ? ww[xw + vw - dw - 1] : 0;
          let Sw = Ow;
          if (2 === ow) Sw = Ww;
          else if (3 === ow) Sw = Ow + Ww >> 1;
          else if (4 === ow) {
            const ow = vw >= sw && Kw > 0 ? ww[xw + vw - dw - 1 - sw] : 0,
              Cw = Math.abs(Ww - ow),
              Hw = Math.abs(Ow - ow),
              bw = Math.abs(Ow + Ww - 2 * ow);
            Sw = Cw <= Hw && Cw <= bw ? Ow : Hw <= bw ? Ww : ow
          }
          ww[xw + vw] += Sw
        }
      }
    }(Hw, bw, sw, Math.ceil(Ow * Kw / 8));
    const mw = new Uint8Array(xw * sw * 4),
      Dw = (1 << Kw) - 1,
      Yw = 255 / Dw;
    for (let tw = 0, Mw = 0; tw < sw; tw++) {
      const ww = tw * (bw + 1) + 1;
      for (let dw = 0; dw < xw; dw++, Mw += 4) {
        if (1 === Ow) {
          const xw = dw * Kw,
            sw = Hw[ww + (xw >> 3)] >> 8 - Kw - (7 & xw) & Dw;
          if (Ww) {
            if (4 * sw >= Sw.length) throw new Error("a PNG palette index past its palette");
            mw.set(Sw.subarray(4 * sw, 4 * sw + 4), Mw)
          } else mw.fill(sw * Yw, Mw, Mw + 3), mw[Mw + 3] = 255;
          continue
        }
        const xw = ww + dw * Ow,
          sw = Ow > 2;
        mw[Mw] = Hw[xw], mw[Mw + 1] = Hw[sw ? xw + 1 : xw], mw[Mw + 2] = Hw[sw ? xw + 2 : xw], mw[Mw + 3] = Ow % 2 === 0 ? Hw[xw + Ow - 1] : 255
      }
    }
    return {
      width: xw,
      height: sw,
      pixels: mw
    }
  }

  function Nw(ww, dw, xw, sw, Kw) {
    let [ow, vw] = dw, [Ow, Ww] = sw;
    const Sw = new Float64Array(7),
      Cw = (dw, xw, sw, Kw) => {
        Sw.fill(0);
        for (let vw = xw; vw < Kw; vw++)
          for (let xw = dw; xw < sw; xw++) {
            const dw = 4 * (vw * ow + xw),
              sw = ww[dw + 3];
            Sw[3] += sw;
            for (let xw = 0; xw < 3; xw++) Sw[xw] += ww[dw + xw] * sw, Sw[4 + xw] += ww[dw + xw]
          }
      },
      Hw = (ww, dw, xw) => Math.floor(Math.max(ww, 0) * xw / dw),
      bw = (ww, dw, xw) => Math.min(Math.ceil((Math.min(ww, dw - 1) + 1) * xw / dw), xw);
    for (let mw = 0, Dw = 0; mw < Ww; mw++) {
      const [ww, dw] = [Hw(mw, Ww, vw), bw(mw, Ww, vw)];
      for (let sw = 0; sw < Ow; sw++, Dw += 4) {
        const [Yw, tw] = [Hw(sw, Ow, ow), bw(sw, Ow, ow)], Mw = (tw - Yw) * (dw - ww);
        Cw(Yw, ww, tw, dw);
        let [nw, Vw] = [Sw[3], 0];
        if (xw[Dw + 3] = Math.round(nw / Mw), 0 === nw) {
          const [ww, dw, xw] = Sw.subarray(4);
          Kw && (Cw(Hw(sw - 2, Ow, ow), Hw(mw - 2, Ww, vw), bw(sw + 2, Ow, ow), bw(mw + 2, Ww, vw)), nw = Sw[3]), 0 === nw && (Sw.set([ww, dw, xw], 4), [nw, Vw] = [Mw, 4])
        }
        for (let ww = 0; ww < 3; ww++) xw[Dw + ww] = Math.round(Sw[Vw + ww] / nw)
      }
    }
  }
  async function Pw(ww, dw, xw) {
    const sw = await Iw(ww);
    if (dw) {
      const ww = 4 * sw.width,
        dw = new Uint8Array(sw.pixels.length);
      for (let xw = 0; xw < sw.height; xw++) dw.set(sw.pixels.subarray(xw * ww, (xw + 1) * ww), (sw.height - 1 - xw) * ww);
      sw.pixels = dw
    }
    return function(ww, dw) {
      const {
        width: xw,
        height: sw
      } = ww, Kw = 32 - Math.clz32(Math.max(xw, sw)), ow = Array.from({
        length: Kw
      }, ((ww, dw) => [Math.max(xw >> dw, 1), Math.max(sw >> dw, 1)])), vw = new Uint8Array(ow.reduce(((ww, dw) => {
        let [xw, sw] = dw;
        return ww + xw * sw * 4
      }), 0));
      let Ow = ww.pixels,
        Ww = ow[0],
        Sw = 0;
      for (const [Cw, Hw] of ow.entries()) {
        const ww = vw.subarray(Sw, Sw + Hw[0] * Hw[1] * 4);
        0 !== Cw || dw ? Nw(Ow, Ww, ww, Hw, dw) : ww.set(Ow), Ow = ww, Ww = Hw, Sw += ww.length
      }
      return {
        width: xw,
        height: sw,
        texels: vw
      }
    }(sw, xw)
  }

  function yw(ww, dw, xw) {
    const sw = ww.get(dw);
    if (void 0 === sw) throw new Error(`no ${xw} was sent for ${dw.slice(0,100)}`);
    return sw
  }
  const Ew = {
      pixelsOf(ww) {
        const dw = new OffscreenCanvas(ww.width, ww.height),
          xw = dw.getContext("2d", {
            willReadFrequently: !0
          });
        if (!xw) throw new Error("no 2D context");
        return xw.drawImage(ww, 0, 0), ww.close(), {
          width: dw.width,
          height: dw.height,
          pixels: xw.getImageData(0, 0, dw.width, dw.height).data
        }
      },
      async encode(ww, dw) {
        const xw = new OffscreenCanvas(dw, dw),
          sw = xw.getContext("2d", {
            willReadFrequently: !0
          });
        if (!sw) throw new Error("no 2D context");
        sw.putImageData(new ImageData(ww, dw, dw), 0, 0);
        const Kw = await xw.convertToBlob();
        return new Promise(((ww, dw) => {
          const xw = new FileReader;
          xw.onload = () => {
            ww(xw.result)
          }, xw.onerror = () => {
            var ww;
            dw(null !== (ww = xw.error) && void 0 !== ww ? ww : new Error("the icon did not encode"))
          }, xw.readAsDataURL(Kw)
        }))
      }
    },
    fw = globalThis.WorkerGlobalScope;
  void 0 !== fw && globalThis instanceof fw && function(sw, Kw) {
    const vw = new Map,
      Sw = new Map,
      Cw = (ww, dw, xw) => {
        (async () => {
          try {
            sw.postMessage({
              type: "drawn",
              id: ww,
              url: await Kw.encode(xw(), dw)
            })
          } catch (ow) {
            sw.postMessage({
              type: "failed",
              message: String(ow)
            })
          }
        })()
      };
    sw.onmessage = Mw => {
      let {
        data: Vw
      } = Mw;
      if ("texture" === Vw.type) vw.set(Vw.key, Kw.pixelsOf(Vw.bitmap));
      else if ("sheet" === Vw.type) {
        const {
          width: ww,
          pixels: dw
        } = Kw.pixelsOf(Vw.bitmap);
        for (const {
            key: xw,
            top: sw,
            size: Kw
          }
          of Vw.cells) vw.set(xw, {
          width: Kw,
          height: Kw,
          pixels: dw.slice(sw * ww * 4, (sw + Kw) * ww * 4)
        })
      } else if ("model" === Vw.type) Sw.set(Vw.name, {
        geometry: Vw.geometry,
        texture: Kw.pixelsOf(Vw.bitmap)
      });
      else if ("draw" === Vw.type) {
        const {
          id: sw,
          top: Kw,
          left: Ww,
          right: Sw,
          itemType: Mw,
          size: Iw,
          outlineWidth: Nw
        } = Vw;
        Cw(sw, Iw, (() => function(sw, Kw, vw, Ww) {
          const Sw = ow(vw, Ww),
            Cw = Sw * ww,
            bw = Sw * dw,
            mw = Sw * xw,
            Dw = Math.max(...Kw.boxes.map((ww => ww[4]))),
            Yw = vw / 2,
            Mw = bw + (vw - bw - bw - Dw * mw) / 2,
            Vw = (ww, dw, xw) => ({
              x: Yw + (ww - xw) * Cw,
              y: Mw - bw + (ww + xw) * bw + (Dw - dw) * mw
            }),
            Iw = (ww, dw, xw, sw, ow, vw) => ({
              origin: ww,
              across: {
                x: dw.x - ww.x,
                y: dw.y - ww.y
              },
              down: {
                x: xw.x - ww.x,
                y: xw.y - ww.y
              },
              texture: sw,
              rect: Kw.cropFaces ? ow : [0, 0, 1, 1],
              shade: vw
            }),
            Nw = new Uint8ClampedArray(vw * vw * 4),
            Pw = new Uint8Array(vw * vw),
            yw = Ow;
          for (const [ww, dw, xw, ow, Ow, Hw] of Kw.boxes) {
            const Ww = Iw(Vw(ow, Ow, Hw), Vw(ow, Ow, xw), Vw(ow, dw, Hw), sw.right, Kw.frameEdges ? [0, 1 - Ow, tw, 1 - dw] : [1 - Hw, 1 - Ow, 1 - xw, 1 - dw], yw.right),
              Sw = Iw(Vw(ww, Ow, Hw), Vw(ow, Ow, Hw), Vw(ww, dw, Hw), sw.left, [ww, 1 - Ow, ow, 1 - dw], yw.left),
              Cw = Iw(Vw(ww, Ow, xw), Vw(ow, Ow, xw), Vw(ww, Ow, Hw), sw.top, Kw.frameEdges ? [ww, .96875, ow, 1] : [ww, xw, ow, Hw], yw.top);
            for (const ww of [Ww, Sw, Cw]) nw(Nw, Pw, vw, ww)
          }
          return Hw(Nw, vw, Ww, (ww => 1 === Pw[ww])), Nw
        }({
          top: yw(vw, Kw, "texture"),
          left: yw(vw, Ww, "texture"),
          right: yw(vw, Sw, "texture")
        }, function(ww) {
          return "SlabBlock" === ww ? mw : "PaneBlock" === ww ? Yw : "StairsBlock" === ww ? Dw : bw
        }(Mw), Iw, Nw)))
      } else if ("levels" === Vw.type) {
        const {
          id: ww,
          png: dw,
          flipY: xw,
          bleed: Kw
        } = Vw;
        Pw(dw, xw, Kw).then((dw => {
          sw.postMessage({
            type: "levels",
            id: ww,
            image: dw
          }, [dw.texels.buffer])
        }), (dw => {
          console.warn("[blockIconWorker] the GPU makes an image's levels", dw), sw.postMessage({
            type: "levels",
            id: ww,
            image: null
          })
        }))
      } else {
        const {
          id: ww,
          name: dw,
          size: xw,
          outlineWidth: sw
        } = Vw;
        Cw(ww, xw, (() => {
          const {
            geometry: ww,
            texture: Kw
          } = yw(Sw, dw, "model");
          return Ww(ww, Kw, xw, sw)
        }))
      }
    }, sw.postMessage({
      type: "started"
    })
  }(globalThis, Ew)
})();