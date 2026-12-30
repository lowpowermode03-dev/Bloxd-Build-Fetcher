(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var mm = __webpack_require__.u,
        Hm = __webpack_require__.e,
        Um = {},
        dm = {};
      __webpack_require__.u = function(Hm) {
        return mm(Hm) + (Um.hasOwnProperty(Hm) ? "?" + Um[Hm] : "")
      }, __webpack_require__.e = function(xm) {
        return Hm(xm).catch((function(Hm) {
          var Am = dm.hasOwnProperty(xm) ? dm[xm] : 4;
          if (Am < 1) {
            var Dm = mm(xm);
            if (Hm.message = "Loading chunk " + xm + " failed after 4 retries.\n(" + Dm + ")", Hm.request = Dm, Um[xm] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete dm[xm]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === Hm.code) {
              var Bm = __webpack_require__.miniCssF(xm);
              Hm.message = Hm.message.replace("Loading chunk", "Loading CSS chunk").replace(Dm, Bm), Hm.request = Bm, "function" === typeof reportError ? reportError(Hm) : console.error(Hm);
              var Pm = [];
              return __webpack_require__.f.j(xm, Pm), Promise.all(Pm)
            }
            throw Hm
          }
          return new Promise((function(mm) {
            var Hm = 4 - Am + 1;
            setTimeout((function() {
              var Hm = "cache-bust=" + Date.now();
              Um[xm] = Hm, dm[xm] = Am - 1, mm(__webpack_require__.e(xm))
            }), function(mm) {
              return 500 * Math.pow(2, mm)
            }(Hm))
          }))
        }))
      }
    }
  })();
  const mm = Math.SQRT1_2,
    Hm = Math.SQRT1_2 / 2,
    Um = Math.sqrt(3) / 2,
    dm = 2 * mm,
    xm = 2 * Hm + Um;

  function Am(Hm, Um) {
    const dm = Um > 0 ? Um + 1 : 0,
      Am = .6 * Hm - Um / mm;
    return Math.max(0, Math.min(Am, (Hm - 2 * dm) / xm))
  }
  const Dm = [15, 15, 15],
    Bm = {
      top: 1,
      left: .85,
      right: .7
    };

  function Pm(mm, Hm, Um, Dm) {
    const {
      vertices: Bm,
      uvs: Pm,
      indices: Lm,
      shades: Fm
    } = mm, bm = function(mm, Hm) {
      const Um = Am(mm, Hm),
        Dm = dm * Um,
        Bm = xm * Um;
      return {
        left: (mm - Dm) / 2,
        top: (mm - Bm) / 2,
        width: Dm,
        height: Bm
      }
    }(Um, Dm), am = new Float32Array(Bm.length);
    for (let dm = 0; dm < Bm.length; dm += 3) am[dm] = bm.left + Bm[dm] * bm.width, am[dm + 1] = bm.top + Bm[dm + 1] * bm.height, am[dm + 2] = Bm[dm + 2];
    const km = new Float32Array(Um * Um).fill(-1 / 0),
      Rm = new Uint8ClampedArray(Um * Um * 4),
      lm = 255 * mm.alphaCutoff;
    for (let dm = 0; dm < Lm.length; dm += 3) {
      const [mm, xm, Am] = [Lm[dm], Lm[dm + 1], Lm[dm + 2]], [Dm, Bm, hm] = [3 * mm, 3 * xm, 3 * Am], [bm, Im, Nm, sm, pm, Mm] = [am[Dm], am[Dm + 1], am[Bm], am[Bm + 1], am[hm], am[hm + 1]], Km = (Nm - bm) * (Mm - Im) - (pm - bm) * (sm - Im);
      if (Math.abs(Km) < 1e-9) continue;
      const Qm = Fm[dm / 3],
        [qm, cm, Xm, tm, jm, Zm] = [Pm[2 * mm], Pm[2 * mm + 1], Pm[2 * xm], Pm[2 * xm + 1], Pm[2 * Am], Pm[2 * Am + 1]],
        Cm = Math.max(0, Math.floor(Math.min(bm, Nm, pm))),
        nm = Math.min(Um - 1, Math.ceil(Math.max(bm, Nm, pm))),
        om = Math.max(0, Math.floor(Math.min(Im, sm, Mm))),
        zm = Math.min(Um - 1, Math.ceil(Math.max(Im, sm, Mm)));
      for (let dm = om; dm <= zm; dm++)
        for (let mm = Cm; mm <= nm; mm++) {
          const [xm, Am] = [mm + .5, dm + .5], Pm = ((xm - bm) * (Mm - Im) - (pm - bm) * (Am - Im)) / Km, Lm = ((Nm - bm) * (Am - Im) - (xm - bm) * (sm - Im)) / Km, Fm = 1 - Pm - Lm;
          if (Fm < 0 || Pm < 0 || Lm < 0) continue;
          const Cm = Fm * am[Dm + 2] + Pm * am[Bm + 2] + Lm * am[hm + 2],
            nm = dm * Um + mm;
          if (Cm <= km[nm]) continue;
          const om = Math.max(0, Math.min(Hm.width - 1, Math.floor((Fm * qm + Pm * Xm + Lm * jm) * Hm.width))),
            zm = 4 * (Math.max(0, Math.min(Hm.height - 1, Math.floor((Fm * cm + Pm * tm + Lm * Zm) * Hm.height))) * Hm.width + om);
          Hm.pixels[zm + 3] < lm || (km[nm] = Cm, Rm[4 * nm] = Hm.pixels[zm] * Qm, Rm[4 * nm + 1] = Hm.pixels[zm + 1] * Qm, Rm[4 * nm + 2] = Hm.pixels[zm + 2] * Qm, Rm[4 * nm + 3] = 255)
        }
    }
    return hm(Rm, Um, Dm), Rm
  }
  let Lm = NaN,
    Fm = new Int32Array(0);

  function hm(mm, Hm, Um) {
    let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hm => 0 !== mm[4 * Hm + 3];
    const xm = new Uint8Array(Hm * Hm);
    for (let Dm = 0; Dm < Hm * Hm; Dm++) xm[Dm] = dm(Dm) ? 1 : 0;
    const Am = (mm, Um) => mm >= 0 && Um >= 0 && mm < Hm && Um < Hm && 0 === xm[Um * Hm + mm],
      Bm = new Float32Array(Hm * Hm).fill(1 / 0),
      Pm = function(mm) {
        if (mm !== Lm) {
          const Hm = Math.ceil(mm + 1),
            Um = [];
          for (let dm = -Hm; dm <= Hm; dm++)
            for (let xm = -Hm; xm <= Hm; xm++) {
              const Hm = xm * xm + dm * dm;
              Hm > 0 && Hm < (mm + 1) ** 2 && Um.push(xm, dm, Hm)
            }
          Lm = mm, Fm = Int32Array.from(Um)
        }
        return Fm
      }(Um);
    for (let Dm = 0; Dm < Hm; Dm++)
      for (let mm = 0; mm < Hm; mm++) {
        if (1 === xm[Dm * Hm + mm] && (Am(mm - 1, Dm) || Am(mm + 1, Dm) || Am(mm, Dm - 1) || Am(mm, Dm + 1)))
          for (let Um = 0; Um < Pm.length; Um += 3) {
            const dm = mm + Pm[Um],
              xm = Dm + Pm[Um + 1];
            if (dm >= 0 && xm >= 0 && dm < Hm && xm < Hm) {
              const mm = xm * Hm + dm;
              Bm[mm] = Math.min(Bm[mm], Pm[Um + 2])
            }
          }
      }
    for (let Lm = 0; Lm < Hm * Hm; Lm++) 1 !== xm[Lm] && Bm[Lm] !== 1 / 0 && (mm.set(Dm, 4 * Lm), mm[4 * Lm + 3] = Math.round(255 * Math.min(1, Um + 1 - Math.sqrt(Bm[Lm]))))
  }
  const bm = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    am = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    km = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    Rm = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: !0
    },
    lm = 1 / 32;
  const Im = 1e-6;

  function Nm(mm, Hm, Um, dm) {
    let {
      origin: xm,
      across: Am,
      down: Dm,
      texture: Bm,
      rect: [Pm, Lm, Fm, hm],
      shade: bm
    } = dm;
    const am = Am.x * Dm.y - Am.y * Dm.x;
    if (Math.abs(am) < 1e-9) return;
    const km = [xm.x, xm.x + Am.x, xm.x + Dm.x, xm.x + Am.x + Dm.x],
      Rm = [xm.y, xm.y + Am.y, xm.y + Dm.y, xm.y + Am.y + Dm.y],
      lm = Math.max(0, Math.floor(Math.min(...km))),
      Nm = Math.min(Um - 1, Math.ceil(Math.max(...km))),
      sm = Math.max(0, Math.floor(Math.min(...Rm))),
      pm = Math.min(Um - 1, Math.ceil(Math.max(...Rm)));
    for (let Mm = sm; Mm <= pm; Mm++)
      for (let dm = lm; dm <= Nm; dm++) {
        const km = dm + .5 - xm.x,
          Rm = Mm + .5 - xm.y,
          lm = (km * Dm.y - Rm * Dm.x) / am,
          Nm = (Am.x * Rm - Am.y * km) / am;
        if (lm < -Im || lm > 1 + Im || Nm < -Im || Nm > 1 + Im) continue;
        const sm = Mm * Um + dm;
        Hm[sm] = 1;
        const pm = Pm + Math.min(Math.max(lm, 0), 1) * (Fm - Pm),
          Km = Lm + Math.min(Math.max(Nm, 0), 1) * (hm - Lm),
          Qm = Math.min(Bm.width - 1, Math.floor(pm * Bm.width)),
          qm = 4 * (Math.min(Bm.height - 1, Math.floor(Km * Bm.height)) * Bm.width + Qm),
          cm = Bm.pixels[qm + 3] / 255;
        if (0 === cm) continue;
        const Xm = 4 * sm,
          tm = mm[Xm + 3] / 255 * (1 - cm),
          jm = cm + tm;
        for (let Hm = 0; Hm < 3; Hm++) mm[Xm + Hm] = (Bm.pixels[qm + Hm] * bm * cm + mm[Xm + Hm] * tm) / jm;
        mm[Xm + 3] = 255 * jm
      }
  }
  const sm = {
    0: 1,
    2: 3,
    3: 1,
    4: 2,
    6: 4
  };
  async function pm(mm) {
    const Hm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
    if (mm.length < 33 || 2303741511 !== Hm.getUint32(0) || 218765834 !== Hm.getUint32(4)) throw new Error("not a PNG");
    const Um = Hm.getUint32(16),
      dm = Hm.getUint32(20),
      [xm, Am, , , Dm] = mm.subarray(24, 29),
      Bm = sm[Am],
      Pm = 3 === Am;
    if (void 0 === Bm || 0 !== Dm || !(8 === xm || 1 === Bm && [1, 2, 4].includes(xm))) throw new Error(`a PNG of colour type ${Am}, ${xm} bits, interlace ${Dm}`);
    if (Um < 1 || dm < 1 || Um * dm > 1048576) throw new Error(`a PNG of ${Um}x${dm}`);
    let Lm = new Uint8Array(0);
    const Fm = [];
    for (let lm = 33; lm + 12 <= mm.length;) {
      const Um = Hm.getUint32(lm),
        dm = String.fromCharCode(...mm.subarray(lm + 4, lm + 8)),
        xm = mm.slice(lm + 8, lm + 8 + Um);
      if ("PLTE" === dm) {
        Lm = new Uint8Array(Um / 3 * 4).fill(255);
        for (let mm = 0; mm < Um; mm++) Lm[4 * Math.floor(mm / 3) + mm % 3] = xm[mm]
      } else if ("tRNS" === dm) {
        if (!Pm) throw new Error("a PNG with a transparent colour key");
        for (let mm = 0; mm < Um; mm++) Lm[4 * mm + 3] = xm[mm]
      } else "IDAT" === dm && Fm.push(xm);
      lm += 12 + Um
    }
    const hm = new Uint8Array(await new Response(new Blob(Fm).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),
      bm = Math.ceil(Um * Bm * xm / 8);
    if (hm.length !== (bm + 1) * dm) throw new Error(`a PNG's image data is ${hm.length} bytes, not ${(bm+1)*dm}`);
    ! function(mm, Hm, Um, dm) {
      for (let xm = 0; xm < Um; xm++) {
        const Um = xm * (Hm + 1) + 1,
          Am = mm[Um - 1];
        if (Am > 4) throw new Error(`a PNG row filter ${Am}`);
        for (let Dm = 0; 0 !== Am && Dm < Hm; Dm++) {
          const Bm = Dm >= dm ? mm[Um + Dm - dm] : 0,
            Pm = xm > 0 ? mm[Um + Dm - Hm - 1] : 0;
          let Lm = Bm;
          if (2 === Am) Lm = Pm;
          else if (3 === Am) Lm = Bm + Pm >> 1;
          else if (4 === Am) {
            const Am = Dm >= dm && xm > 0 ? mm[Um + Dm - Hm - 1 - dm] : 0,
              Fm = Math.abs(Pm - Am),
              hm = Math.abs(Bm - Am),
              bm = Math.abs(Bm + Pm - 2 * Am);
            Lm = Fm <= hm && Fm <= bm ? Bm : hm <= bm ? Pm : Am
          }
          mm[Um + Dm] += Lm
        }
      }
    }(hm, bm, dm, Math.ceil(Bm * xm / 8));
    const am = new Uint8Array(Um * dm * 4),
      km = (1 << xm) - 1,
      Rm = 255 / km;
    for (let lm = 0, Im = 0; lm < dm; lm++) {
      const mm = lm * (bm + 1) + 1;
      for (let Hm = 0; Hm < Um; Hm++, Im += 4) {
        if (1 === Bm) {
          const Um = Hm * xm,
            dm = hm[mm + (Um >> 3)] >> 8 - xm - (7 & Um) & km;
          if (Pm) {
            if (4 * dm >= Lm.length) throw new Error("a PNG palette index past its palette");
            am.set(Lm.subarray(4 * dm, 4 * dm + 4), Im)
          } else am.fill(dm * Rm, Im, Im + 3), am[Im + 3] = 255;
          continue
        }
        const Um = mm + Hm * Bm,
          dm = Bm > 2;
        am[Im] = hm[Um], am[Im + 1] = hm[dm ? Um + 1 : Um], am[Im + 2] = hm[dm ? Um + 2 : Um], am[Im + 3] = Bm % 2 === 0 ? hm[Um + Bm - 1] : 255
      }
    }
    return {
      width: Um,
      height: dm,
      pixels: am
    }
  }

  function Mm(mm, Hm, Um, dm, xm) {
    let [Am, Dm] = Hm, [Bm, Pm] = dm;
    const Lm = new Float64Array(7),
      Fm = (Hm, Um, dm, xm) => {
        Lm.fill(0);
        for (let Dm = Um; Dm < xm; Dm++)
          for (let Um = Hm; Um < dm; Um++) {
            const Hm = 4 * (Dm * Am + Um),
              dm = mm[Hm + 3];
            Lm[3] += dm;
            for (let Um = 0; Um < 3; Um++) Lm[Um] += mm[Hm + Um] * dm, Lm[4 + Um] += mm[Hm + Um]
          }
      },
      hm = (mm, Hm, Um) => Math.floor(Math.max(mm, 0) * Um / Hm),
      bm = (mm, Hm, Um) => Math.min(Math.ceil((Math.min(mm, Hm - 1) + 1) * Um / Hm), Um);
    for (let am = 0, km = 0; am < Pm; am++) {
      const [mm, Hm] = [hm(am, Pm, Dm), bm(am, Pm, Dm)];
      for (let dm = 0; dm < Bm; dm++, km += 4) {
        const [Rm, lm] = [hm(dm, Bm, Am), bm(dm, Bm, Am)], Im = (lm - Rm) * (Hm - mm);
        Fm(Rm, mm, lm, Hm);
        let [Nm, sm] = [Lm[3], 0];
        if (Um[km + 3] = Math.round(Nm / Im), 0 === Nm) {
          const [mm, Hm, Um] = Lm.subarray(4);
          xm && (Fm(hm(dm - 2, Bm, Am), hm(am - 2, Pm, Dm), bm(dm + 2, Bm, Am), bm(am + 2, Pm, Dm)), Nm = Lm[3]), 0 === Nm && (Lm.set([mm, Hm, Um], 4), [Nm, sm] = [Im, 4])
        }
        for (let mm = 0; mm < 3; mm++) Um[km + mm] = Math.round(Lm[sm + mm] / Nm)
      }
    }
  }
  async function Km(mm, Hm, Um) {
    const dm = await pm(mm);
    if (Hm) {
      const mm = 4 * dm.width,
        Hm = new Uint8Array(dm.pixels.length);
      for (let Um = 0; Um < dm.height; Um++) Hm.set(dm.pixels.subarray(Um * mm, (Um + 1) * mm), (dm.height - 1 - Um) * mm);
      dm.pixels = Hm
    }
    return function(mm, Hm) {
      const {
        width: Um,
        height: dm
      } = mm, xm = 32 - Math.clz32(Math.max(Um, dm)), Am = Array.from({
        length: xm
      }, ((mm, Hm) => [Math.max(Um >> Hm, 1), Math.max(dm >> Hm, 1)])), Dm = new Uint8Array(Am.reduce(((mm, Hm) => {
        let [Um, dm] = Hm;
        return mm + Um * dm * 4
      }), 0));
      let Bm = mm.pixels,
        Pm = Am[0],
        Lm = 0;
      for (const [Fm, hm] of Am.entries()) {
        const mm = Dm.subarray(Lm, Lm + hm[0] * hm[1] * 4);
        0 !== Fm || Hm ? Mm(Bm, Pm, mm, hm, Hm) : mm.set(Bm), Bm = mm, Pm = hm, Lm += mm.length
      }
      return {
        width: Um,
        height: dm,
        texels: Dm
      }
    }(dm, Um)
  }

  function Qm(mm, Hm, Um) {
    const dm = mm.get(Hm);
    if (void 0 === dm) throw new Error(`no ${Um} was sent for ${Hm.slice(0,100)}`);
    return dm
  }
  const qm = {
      pixelsOf(mm) {
        const Hm = new OffscreenCanvas(mm.width, mm.height),
          Um = Hm.getContext("2d", {
            willReadFrequently: !0
          });
        if (!Um) throw new Error("no 2D context");
        return Um.drawImage(mm, 0, 0), mm.close(), {
          width: Hm.width,
          height: Hm.height,
          pixels: Um.getImageData(0, 0, Hm.width, Hm.height).data
        }
      },
      async encode(mm, Hm) {
        const Um = new OffscreenCanvas(Hm, Hm),
          dm = Um.getContext("2d", {
            willReadFrequently: !0
          });
        if (!dm) throw new Error("no 2D context");
        dm.putImageData(new ImageData(mm, Hm, Hm), 0, 0);
        const xm = await Um.convertToBlob();
        return new Promise(((mm, Hm) => {
          const Um = new FileReader;
          Um.onload = () => {
            mm(Um.result)
          }, Um.onerror = () => {
            var mm;
            Hm(null !== (mm = Um.error) && void 0 !== mm ? mm : new Error("the icon did not encode"))
          }, Um.readAsDataURL(xm)
        }))
      }
    },
    cm = globalThis.WorkerGlobalScope;
  void 0 !== cm && globalThis instanceof cm && function(dm, xm) {
    const Dm = new Map,
      Lm = new Map,
      Fm = (mm, Hm, Um) => {
        (async () => {
          try {
            dm.postMessage({
              type: "drawn",
              id: mm,
              url: await xm.encode(Um(), Hm)
            })
          } catch (Am) {
            dm.postMessage({
              type: "failed",
              message: String(Am)
            })
          }
        })()
      };
    dm.onmessage = Im => {
      let {
        data: sm
      } = Im;
      if ("texture" === sm.type) Dm.set(sm.key, xm.pixelsOf(sm.bitmap));
      else if ("sheet" === sm.type) {
        const {
          width: mm,
          pixels: Hm
        } = xm.pixelsOf(sm.bitmap);
        for (const {
            key: Um,
            top: dm,
            size: xm
          }
          of sm.cells) Dm.set(Um, {
          width: xm,
          height: xm,
          pixels: Hm.slice(dm * mm * 4, (dm + xm) * mm * 4)
        })
      } else if ("model" === sm.type) Lm.set(sm.name, {
        geometry: sm.geometry,
        texture: xm.pixelsOf(sm.bitmap)
      });
      else if ("draw" === sm.type) {
        const {
          id: dm,
          top: xm,
          left: Pm,
          right: Lm,
          itemType: Im,
          size: pm,
          outlineWidth: Mm
        } = sm;
        Fm(dm, pm, (() => function(dm, xm, Dm, Pm) {
          const Lm = Am(Dm, Pm),
            Fm = Lm * mm,
            bm = Lm * Hm,
            am = Lm * Um,
            km = Math.max(...xm.boxes.map((mm => mm[4]))),
            Rm = Dm / 2,
            Im = bm + (Dm - bm - bm - km * am) / 2,
            sm = (mm, Hm, Um) => ({
              x: Rm + (mm - Um) * Fm,
              y: Im - bm + (mm + Um) * bm + (km - Hm) * am
            }),
            pm = (mm, Hm, Um, dm, Am, Dm) => ({
              origin: mm,
              across: {
                x: Hm.x - mm.x,
                y: Hm.y - mm.y
              },
              down: {
                x: Um.x - mm.x,
                y: Um.y - mm.y
              },
              texture: dm,
              rect: xm.cropFaces ? Am : [0, 0, 1, 1],
              shade: Dm
            }),
            Mm = new Uint8ClampedArray(Dm * Dm * 4),
            Km = new Uint8Array(Dm * Dm),
            Qm = Bm;
          for (const [mm, Hm, Um, Am, Bm, hm] of xm.boxes) {
            const Pm = pm(sm(Am, Bm, hm), sm(Am, Bm, Um), sm(Am, Hm, hm), dm.right, xm.frameEdges ? [0, 1 - Bm, lm, 1 - Hm] : [1 - hm, 1 - Bm, 1 - Um, 1 - Hm], Qm.right),
              Lm = pm(sm(mm, Bm, hm), sm(Am, Bm, hm), sm(mm, Hm, hm), dm.left, [mm, 1 - Bm, Am, 1 - Hm], Qm.left),
              Fm = pm(sm(mm, Bm, Um), sm(Am, Bm, Um), sm(mm, Bm, hm), dm.top, xm.frameEdges ? [mm, .96875, Am, 1] : [mm, Um, Am, hm], Qm.top);
            for (const mm of [Pm, Lm, Fm]) Nm(Mm, Km, Dm, mm)
          }
          return hm(Mm, Dm, Pm, (mm => 1 === Km[mm])), Mm
        }({
          top: Qm(Dm, xm, "texture"),
          left: Qm(Dm, Pm, "texture"),
          right: Qm(Dm, Lm, "texture")
        }, function(mm) {
          return "SlabBlock" === mm ? am : "PaneBlock" === mm ? Rm : "StairsBlock" === mm ? km : bm
        }(Im), pm, Mm)))
      } else if ("levels" === sm.type) {
        const {
          id: mm,
          png: Hm,
          flipY: Um,
          bleed: xm
        } = sm;
        Km(Hm, Um, xm).then((Hm => {
          dm.postMessage({
            type: "levels",
            id: mm,
            image: Hm
          }, [Hm.texels.buffer])
        }), (Hm => {
          console.warn("[blockIconWorker] the GPU makes an image's levels", Hm), dm.postMessage({
            type: "levels",
            id: mm,
            image: null
          })
        }))
      } else {
        const {
          id: mm,
          name: Hm,
          size: Um,
          outlineWidth: dm
        } = sm;
        Fm(mm, Um, (() => {
          const {
            geometry: mm,
            texture: xm
          } = Qm(Lm, Hm, "model");
          return Pm(mm, xm, Um, dm)
        }))
      }
    }, dm.postMessage({
      type: "started"
    })
  }(globalThis, qm)
})();