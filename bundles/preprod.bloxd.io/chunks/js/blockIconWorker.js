(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var ii = __webpack_require__.u,
        ui = __webpack_require__.e,
        Ui = {},
        ei = {};
      __webpack_require__.u = function(ui) {
        return ii(ui) + (Ui.hasOwnProperty(ui) ? "?" + Ui[ui] : "")
      }, __webpack_require__.e = function(Ri) {
        return ui(Ri).catch((function(ui) {
          var Wi = ei.hasOwnProperty(Ri) ? ei[Ri] : 4;
          if (Wi < 1) {
            var mi = ii(Ri);
            if (ui.message = "Loading chunk " + Ri + " failed after 4 retries.\n(" + mi + ")", ui.request = mi, Ui[Ri] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete ei[Ri]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ui.code) {
              var li = __webpack_require__.miniCssF(Ri);
              ui.message = ui.message.replace("Loading chunk", "Loading CSS chunk").replace(mi, li), ui.request = li, "function" === typeof reportError ? reportError(ui) : console.error(ui);
              var Gi = [];
              return __webpack_require__.f.j(Ri, Gi), Promise.all(Gi)
            }
            throw ui
          }
          return new Promise((function(ii) {
            var ui = 4 - Wi + 1;
            setTimeout((function() {
              var ui = "cache-bust=" + Date.now();
              Ui[Ri] = ui, ei[Ri] = Wi - 1, ii(__webpack_require__.e(Ri))
            }), function(ii) {
              return 500 * Math.pow(2, ii)
            }(ui))
          }))
        }))
      }
    }
  })();
  const ii = Math.SQRT1_2,
    ui = Math.SQRT1_2 / 2,
    Ui = Math.sqrt(3) / 2,
    ei = 2 * ii,
    Ri = 2 * ui + Ui;

  function Wi(ui, Ui) {
    const ei = Ui > 0 ? Ui + 1 : 0,
      Wi = .6 * ui - Ui / ii;
    return Math.max(0, Math.min(Wi, (ui - 2 * ei) / Ri))
  }
  const mi = [15, 15, 15],
    li = {
      top: 1,
      left: .85,
      right: .7
    };

  function Gi(ii, ui, Ui, mi) {
    const {
      vertices: li,
      uvs: Gi,
      indices: Ii,
      shades: vi
    } = ii, Pi = function(ii, ui) {
      const Ui = Wi(ii, ui),
        mi = ei * Ui,
        li = Ri * Ui;
      return {
        left: (ii - mi) / 2,
        top: (ii - li) / 2,
        width: mi,
        height: li
      }
    }(Ui, mi), Di = new Float32Array(li.length);
    for (let ei = 0; ei < li.length; ei += 3) Di[ei] = Pi.left + li[ei] * Pi.width, Di[ei + 1] = Pi.top + li[ei + 1] * Pi.height, Di[ei + 2] = li[ei + 2];
    const Zi = new Float32Array(Ui * Ui).fill(-1 / 0),
      Xi = new Uint8ClampedArray(Ui * Ui * 4),
      Qi = 255 * ii.alphaCutoff;
    for (let ei = 0; ei < Ii.length; ei += 3) {
      const [ii, Ri, Wi] = [Ii[ei], Ii[ei + 1], Ii[ei + 2]], [mi, li, Si] = [3 * ii, 3 * Ri, 3 * Wi], [Pi, zi, Yi, di, si, Oi] = [Di[mi], Di[mi + 1], Di[li], Di[li + 1], Di[Si], Di[Si + 1]], ti = (Yi - Pi) * (Oi - zi) - (si - Pi) * (di - zi);
      if (Math.abs(ti) < 1e-9) continue;
      const Ti = vi[ei / 3],
        [qi, gi, ri, ki, ji, ni] = [Gi[2 * ii], Gi[2 * ii + 1], Gi[2 * Ri], Gi[2 * Ri + 1], Gi[2 * Wi], Gi[2 * Wi + 1]],
        Vi = Math.max(0, Math.floor(Math.min(Pi, Yi, si))),
        Hi = Math.min(Ui - 1, Math.ceil(Math.max(Pi, Yi, si))),
        Ei = Math.max(0, Math.floor(Math.min(zi, di, Oi))),
        fi = Math.min(Ui - 1, Math.ceil(Math.max(zi, di, Oi)));
      for (let ei = Ei; ei <= fi; ei++)
        for (let ii = Vi; ii <= Hi; ii++) {
          const [Ri, Wi] = [ii + .5, ei + .5], Gi = ((Ri - Pi) * (Oi - zi) - (si - Pi) * (Wi - zi)) / ti, Ii = ((Yi - Pi) * (Wi - zi) - (Ri - Pi) * (di - zi)) / ti, vi = 1 - Gi - Ii;
          if (vi < 0 || Gi < 0 || Ii < 0) continue;
          const Vi = vi * Di[mi + 2] + Gi * Di[li + 2] + Ii * Di[Si + 2],
            Hi = ei * Ui + ii;
          if (Vi <= Zi[Hi]) continue;
          const Ei = Math.max(0, Math.min(ui.width - 1, Math.floor((vi * qi + Gi * ri + Ii * ji) * ui.width))),
            fi = 4 * (Math.max(0, Math.min(ui.height - 1, Math.floor((vi * gi + Gi * ki + Ii * ni) * ui.height))) * ui.width + Ei);
          ui.pixels[fi + 3] < Qi || (Zi[Hi] = Vi, Xi[4 * Hi] = ui.pixels[fi] * Ti, Xi[4 * Hi + 1] = ui.pixels[fi + 1] * Ti, Xi[4 * Hi + 2] = ui.pixels[fi + 2] * Ti, Xi[4 * Hi + 3] = 255)
        }
    }
    return Si(Xi, Ui, mi), Xi
  }
  let Ii = NaN,
    vi = new Int32Array(0);

  function Si(ii, ui, Ui) {
    let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ui => 0 !== ii[4 * ui + 3];
    const Ri = new Uint8Array(ui * ui);
    for (let mi = 0; mi < ui * ui; mi++) Ri[mi] = ei(mi) ? 1 : 0;
    const Wi = (ii, Ui) => ii >= 0 && Ui >= 0 && ii < ui && Ui < ui && 0 === Ri[Ui * ui + ii],
      li = new Float32Array(ui * ui).fill(1 / 0),
      Gi = function(ii) {
        if (ii !== Ii) {
          const ui = Math.ceil(ii + 1),
            Ui = [];
          for (let ei = -ui; ei <= ui; ei++)
            for (let Ri = -ui; Ri <= ui; Ri++) {
              const ui = Ri * Ri + ei * ei;
              ui > 0 && ui < (ii + 1) ** 2 && Ui.push(Ri, ei, ui)
            }
          Ii = ii, vi = Int32Array.from(Ui)
        }
        return vi
      }(Ui);
    for (let mi = 0; mi < ui; mi++)
      for (let ii = 0; ii < ui; ii++) {
        if (1 === Ri[mi * ui + ii] && (Wi(ii - 1, mi) || Wi(ii + 1, mi) || Wi(ii, mi - 1) || Wi(ii, mi + 1)))
          for (let Ui = 0; Ui < Gi.length; Ui += 3) {
            const ei = ii + Gi[Ui],
              Ri = mi + Gi[Ui + 1];
            if (ei >= 0 && Ri >= 0 && ei < ui && Ri < ui) {
              const ii = Ri * ui + ei;
              li[ii] = Math.min(li[ii], Gi[Ui + 2])
            }
          }
      }
    for (let Ii = 0; Ii < ui * ui; Ii++) 1 !== Ri[Ii] && li[Ii] !== 1 / 0 && (ii.set(mi, 4 * Ii), ii[4 * Ii + 3] = Math.round(255 * Math.min(1, Ui + 1 - Math.sqrt(li[Ii]))))
  }
  const Pi = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Di = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    Zi = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    Xi = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: !0
    },
    Qi = 1 / 32;
  const zi = 1e-6;

  function Yi(ii, ui, Ui, ei) {
    let {
      origin: Ri,
      across: Wi,
      down: mi,
      texture: li,
      rect: [Gi, Ii, vi, Si],
      shade: Pi
    } = ei;
    const Di = Wi.x * mi.y - Wi.y * mi.x;
    if (Math.abs(Di) < 1e-9) return;
    const Zi = [Ri.x, Ri.x + Wi.x, Ri.x + mi.x, Ri.x + Wi.x + mi.x],
      Xi = [Ri.y, Ri.y + Wi.y, Ri.y + mi.y, Ri.y + Wi.y + mi.y],
      Qi = Math.max(0, Math.floor(Math.min(...Zi))),
      Yi = Math.min(Ui - 1, Math.ceil(Math.max(...Zi))),
      di = Math.max(0, Math.floor(Math.min(...Xi))),
      si = Math.min(Ui - 1, Math.ceil(Math.max(...Xi)));
    for (let Oi = di; Oi <= si; Oi++)
      for (let ei = Qi; ei <= Yi; ei++) {
        const Zi = ei + .5 - Ri.x,
          Xi = Oi + .5 - Ri.y,
          Qi = (Zi * mi.y - Xi * mi.x) / Di,
          Yi = (Wi.x * Xi - Wi.y * Zi) / Di;
        if (Qi < -zi || Qi > 1 + zi || Yi < -zi || Yi > 1 + zi) continue;
        const di = Oi * Ui + ei;
        ui[di] = 1;
        const si = Gi + Math.min(Math.max(Qi, 0), 1) * (vi - Gi),
          ti = Ii + Math.min(Math.max(Yi, 0), 1) * (Si - Ii),
          Ti = Math.min(li.width - 1, Math.floor(si * li.width)),
          qi = 4 * (Math.min(li.height - 1, Math.floor(ti * li.height)) * li.width + Ti),
          gi = li.pixels[qi + 3] / 255;
        if (0 === gi) continue;
        const ri = 4 * di,
          ki = ii[ri + 3] / 255 * (1 - gi),
          ji = gi + ki;
        for (let ui = 0; ui < 3; ui++) ii[ri + ui] = (li.pixels[qi + ui] * Pi * gi + ii[ri + ui] * ki) / ji;
        ii[ri + 3] = 255 * ji
      }
  }
  const di = {
    0: 1,
    2: 3,
    3: 1,
    4: 2,
    6: 4
  };
  async function si(ii) {
    const ui = new DataView(ii.buffer, ii.byteOffset, ii.byteLength);
    if (ii.length < 33 || 2303741511 !== ui.getUint32(0) || 218765834 !== ui.getUint32(4)) throw new Error("not a PNG");
    const Ui = ui.getUint32(16),
      ei = ui.getUint32(20),
      [Ri, Wi, , , mi] = ii.subarray(24, 29),
      li = di[Wi],
      Gi = 3 === Wi;
    if (void 0 === li || 0 !== mi || !(8 === Ri || 1 === li && [1, 2, 4].includes(Ri))) throw new Error(`a PNG of colour type ${Wi}, ${Ri} bits, interlace ${mi}`);
    if (Ui < 1 || ei < 1 || Ui * ei > 1048576) throw new Error(`a PNG of ${Ui}x${ei}`);
    let Ii = new Uint8Array(0);
    const vi = [];
    for (let Qi = 33; Qi + 12 <= ii.length;) {
      const Ui = ui.getUint32(Qi),
        ei = String.fromCharCode(...ii.subarray(Qi + 4, Qi + 8)),
        Ri = ii.slice(Qi + 8, Qi + 8 + Ui);
      if ("PLTE" === ei) {
        Ii = new Uint8Array(Ui / 3 * 4).fill(255);
        for (let ii = 0; ii < Ui; ii++) Ii[4 * Math.floor(ii / 3) + ii % 3] = Ri[ii]
      } else if ("tRNS" === ei) {
        if (!Gi) throw new Error("a PNG with a transparent colour key");
        for (let ii = 0; ii < Ui; ii++) Ii[4 * ii + 3] = Ri[ii]
      } else "IDAT" === ei && vi.push(Ri);
      Qi += 12 + Ui
    }
    const Si = new Uint8Array(await new Response(new Blob(vi).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),
      Pi = Math.ceil(Ui * li * Ri / 8);
    if (Si.length !== (Pi + 1) * ei) throw new Error(`a PNG's image data is ${Si.length} bytes, not ${(Pi+1)*ei}`);
    ! function(ii, ui, Ui, ei) {
      for (let Ri = 0; Ri < Ui; Ri++) {
        const Ui = Ri * (ui + 1) + 1,
          Wi = ii[Ui - 1];
        if (Wi > 4) throw new Error(`a PNG row filter ${Wi}`);
        for (let mi = 0; 0 !== Wi && mi < ui; mi++) {
          const li = mi >= ei ? ii[Ui + mi - ei] : 0,
            Gi = Ri > 0 ? ii[Ui + mi - ui - 1] : 0;
          let Ii = li;
          if (2 === Wi) Ii = Gi;
          else if (3 === Wi) Ii = li + Gi >> 1;
          else if (4 === Wi) {
            const Wi = mi >= ei && Ri > 0 ? ii[Ui + mi - ui - 1 - ei] : 0,
              vi = Math.abs(Gi - Wi),
              Si = Math.abs(li - Wi),
              Pi = Math.abs(li + Gi - 2 * Wi);
            Ii = vi <= Si && vi <= Pi ? li : Si <= Pi ? Gi : Wi
          }
          ii[Ui + mi] += Ii
        }
      }
    }(Si, Pi, ei, Math.ceil(li * Ri / 8));
    const Di = new Uint8Array(Ui * ei * 4),
      Zi = (1 << Ri) - 1,
      Xi = 255 / Zi;
    for (let Qi = 0, zi = 0; Qi < ei; Qi++) {
      const ii = Qi * (Pi + 1) + 1;
      for (let ui = 0; ui < Ui; ui++, zi += 4) {
        if (1 === li) {
          const Ui = ui * Ri,
            ei = Si[ii + (Ui >> 3)] >> 8 - Ri - (7 & Ui) & Zi;
          if (Gi) {
            if (4 * ei >= Ii.length) throw new Error("a PNG palette index past its palette");
            Di.set(Ii.subarray(4 * ei, 4 * ei + 4), zi)
          } else Di.fill(ei * Xi, zi, zi + 3), Di[zi + 3] = 255;
          continue
        }
        const Ui = ii + ui * li,
          ei = li > 2;
        Di[zi] = Si[Ui], Di[zi + 1] = Si[ei ? Ui + 1 : Ui], Di[zi + 2] = Si[ei ? Ui + 2 : Ui], Di[zi + 3] = li % 2 === 0 ? Si[Ui + li - 1] : 255
      }
    }
    return {
      width: Ui,
      height: ei,
      pixels: Di
    }
  }

  function Oi(ii, ui, Ui, ei, Ri) {
    let [Wi, mi] = ui, [li, Gi] = ei;
    const Ii = new Float64Array(7),
      vi = (ui, Ui, ei, Ri) => {
        Ii.fill(0);
        for (let mi = Ui; mi < Ri; mi++)
          for (let Ui = ui; Ui < ei; Ui++) {
            const ui = 4 * (mi * Wi + Ui),
              ei = ii[ui + 3];
            Ii[3] += ei;
            for (let Ui = 0; Ui < 3; Ui++) Ii[Ui] += ii[ui + Ui] * ei, Ii[4 + Ui] += ii[ui + Ui]
          }
      },
      Si = (ii, ui, Ui) => Math.floor(Math.max(ii, 0) * Ui / ui),
      Pi = (ii, ui, Ui) => Math.min(Math.ceil((Math.min(ii, ui - 1) + 1) * Ui / ui), Ui);
    for (let Di = 0, Zi = 0; Di < Gi; Di++) {
      const [ii, ui] = [Si(Di, Gi, mi), Pi(Di, Gi, mi)];
      for (let ei = 0; ei < li; ei++, Zi += 4) {
        const [Xi, Qi] = [Si(ei, li, Wi), Pi(ei, li, Wi)], zi = (Qi - Xi) * (ui - ii);
        vi(Xi, ii, Qi, ui);
        let [Yi, di] = [Ii[3], 0];
        if (Ui[Zi + 3] = Math.round(Yi / zi), 0 === Yi) {
          const [ii, ui, Ui] = Ii.subarray(4);
          Ri && (vi(Si(ei - 2, li, Wi), Si(Di - 2, Gi, mi), Pi(ei + 2, li, Wi), Pi(Di + 2, Gi, mi)), Yi = Ii[3]), 0 === Yi && (Ii.set([ii, ui, Ui], 4), [Yi, di] = [zi, 4])
        }
        for (let ii = 0; ii < 3; ii++) Ui[Zi + ii] = Math.round(Ii[di + ii] / Yi)
      }
    }
  }
  async function ti(ii, ui, Ui) {
    const ei = await si(ii);
    if (ui) {
      const ii = 4 * ei.width,
        ui = new Uint8Array(ei.pixels.length);
      for (let Ui = 0; Ui < ei.height; Ui++) ui.set(ei.pixels.subarray(Ui * ii, (Ui + 1) * ii), (ei.height - 1 - Ui) * ii);
      ei.pixels = ui
    }
    return function(ii, ui) {
      const {
        width: Ui,
        height: ei
      } = ii, Ri = 32 - Math.clz32(Math.max(Ui, ei)), Wi = Array.from({
        length: Ri
      }, ((ii, ui) => [Math.max(Ui >> ui, 1), Math.max(ei >> ui, 1)])), mi = new Uint8Array(Wi.reduce(((ii, ui) => {
        let [Ui, ei] = ui;
        return ii + Ui * ei * 4
      }), 0));
      let li = ii.pixels,
        Gi = Wi[0],
        Ii = 0;
      for (const [vi, Si] of Wi.entries()) {
        const ii = mi.subarray(Ii, Ii + Si[0] * Si[1] * 4);
        0 !== vi || ui ? Oi(li, Gi, ii, Si, ui) : ii.set(li), li = ii, Gi = Si, Ii += ii.length
      }
      return {
        width: Ui,
        height: ei,
        texels: mi
      }
    }(ei, Ui)
  }

  function Ti(ii, ui, Ui) {
    const ei = ii.get(ui);
    if (void 0 === ei) throw new Error(`no ${Ui} was sent for ${ui.slice(0,100)}`);
    return ei
  }
  const qi = {
      pixelsOf(ii) {
        const ui = new OffscreenCanvas(ii.width, ii.height),
          Ui = ui.getContext("2d", {
            willReadFrequently: !0
          });
        if (!Ui) throw new Error("no 2D context");
        return Ui.drawImage(ii, 0, 0), ii.close(), {
          width: ui.width,
          height: ui.height,
          pixels: Ui.getImageData(0, 0, ui.width, ui.height).data
        }
      },
      async encode(ii, ui) {
        const Ui = new OffscreenCanvas(ui, ui),
          ei = Ui.getContext("2d", {
            willReadFrequently: !0
          });
        if (!ei) throw new Error("no 2D context");
        ei.putImageData(new ImageData(ii, ui, ui), 0, 0);
        const Ri = await Ui.convertToBlob();
        return new Promise(((ii, ui) => {
          const Ui = new FileReader;
          Ui.onload = () => {
            ii(Ui.result)
          }, Ui.onerror = () => {
            var ii;
            ui(null !== (ii = Ui.error) && void 0 !== ii ? ii : new Error("the icon did not encode"))
          }, Ui.readAsDataURL(Ri)
        }))
      }
    },
    gi = globalThis.WorkerGlobalScope;
  void 0 !== gi && globalThis instanceof gi && function(ei, Ri) {
    const mi = new Map,
      Ii = new Map,
      vi = (ii, ui, Ui) => {
        (async () => {
          try {
            ei.postMessage({
              type: "drawn",
              id: ii,
              url: await Ri.encode(Ui(), ui)
            })
          } catch (Wi) {
            ei.postMessage({
              type: "failed",
              message: String(Wi)
            })
          }
        })()
      };
    ei.onmessage = zi => {
      let {
        data: di
      } = zi;
      if ("texture" === di.type) mi.set(di.key, Ri.pixelsOf(di.bitmap));
      else if ("sheet" === di.type) {
        const {
          width: ii,
          pixels: ui
        } = Ri.pixelsOf(di.bitmap);
        for (const {
            key: Ui,
            top: ei,
            size: Ri
          }
          of di.cells) mi.set(Ui, {
          width: Ri,
          height: Ri,
          pixels: ui.slice(ei * ii * 4, (ei + Ri) * ii * 4)
        })
      } else if ("model" === di.type) Ii.set(di.name, {
        geometry: di.geometry,
        texture: Ri.pixelsOf(di.bitmap)
      });
      else if ("draw" === di.type) {
        const {
          id: ei,
          top: Ri,
          left: Gi,
          right: Ii,
          itemType: zi,
          size: si,
          outlineWidth: Oi
        } = di;
        vi(ei, si, (() => function(ei, Ri, mi, Gi) {
          const Ii = Wi(mi, Gi),
            vi = Ii * ii,
            Pi = Ii * ui,
            Di = Ii * Ui,
            Zi = Math.max(...Ri.boxes.map((ii => ii[4]))),
            Xi = mi / 2,
            zi = Pi + (mi - Pi - Pi - Zi * Di) / 2,
            di = (ii, ui, Ui) => ({
              x: Xi + (ii - Ui) * vi,
              y: zi - Pi + (ii + Ui) * Pi + (Zi - ui) * Di
            }),
            si = (ii, ui, Ui, ei, Wi, mi) => ({
              origin: ii,
              across: {
                x: ui.x - ii.x,
                y: ui.y - ii.y
              },
              down: {
                x: Ui.x - ii.x,
                y: Ui.y - ii.y
              },
              texture: ei,
              rect: Ri.cropFaces ? Wi : [0, 0, 1, 1],
              shade: mi
            }),
            Oi = new Uint8ClampedArray(mi * mi * 4),
            ti = new Uint8Array(mi * mi),
            Ti = li;
          for (const [ii, ui, Ui, Wi, li, Si] of Ri.boxes) {
            const Gi = si(di(Wi, li, Si), di(Wi, li, Ui), di(Wi, ui, Si), ei.right, Ri.frameEdges ? [0, 1 - li, Qi, 1 - ui] : [1 - Si, 1 - li, 1 - Ui, 1 - ui], Ti.right),
              Ii = si(di(ii, li, Si), di(Wi, li, Si), di(ii, ui, Si), ei.left, [ii, 1 - li, Wi, 1 - ui], Ti.left),
              vi = si(di(ii, li, Ui), di(Wi, li, Ui), di(ii, li, Si), ei.top, Ri.frameEdges ? [ii, .96875, Wi, 1] : [ii, Ui, Wi, Si], Ti.top);
            for (const ii of [Gi, Ii, vi]) Yi(Oi, ti, mi, ii)
          }
          return Si(Oi, mi, Gi, (ii => 1 === ti[ii])), Oi
        }({
          top: Ti(mi, Ri, "texture"),
          left: Ti(mi, Gi, "texture"),
          right: Ti(mi, Ii, "texture")
        }, function(ii) {
          return "SlabBlock" === ii ? Di : "PaneBlock" === ii ? Xi : "StairsBlock" === ii ? Zi : Pi
        }(zi), si, Oi)))
      } else if ("levels" === di.type) {
        const {
          id: ii,
          png: ui,
          flipY: Ui,
          bleed: Ri
        } = di;
        ti(ui, Ui, Ri).then((ui => {
          ei.postMessage({
            type: "levels",
            id: ii,
            image: ui
          }, [ui.texels.buffer])
        }), (ui => {
          console.warn("[blockIconWorker] the GPU makes an image's levels", ui), ei.postMessage({
            type: "levels",
            id: ii,
            image: null
          })
        }))
      } else {
        const {
          id: ii,
          name: ui,
          size: Ui,
          outlineWidth: ei
        } = di;
        vi(ii, Ui, (() => {
          const {
            geometry: ii,
            texture: Ri
          } = Ti(Ii, ui, "model");
          return Gi(ii, Ri, Ui, ei)
        }))
      }
    }, ei.postMessage({
      type: "started"
    })
  }(globalThis, qi)
})();