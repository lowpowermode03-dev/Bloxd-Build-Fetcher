(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var mm = __webpack_require__.u,
        xm = __webpack_require__.e,
        Qm = {},
        am = {};
      __webpack_require__.u = function(xm) {
        return mm(xm) + (Qm.hasOwnProperty(xm) ? "?" + Qm[xm] : "")
      }, __webpack_require__.e = function(Xm) {
        return xm(Xm).catch((function(xm) {
          var Om = am.hasOwnProperty(Xm) ? am[Xm] : 4;
          if (Om < 1) {
            var nm = mm(Xm);
            if (xm.message = "Loading chunk " + Xm + " failed after 4 retries.\n(" + nm + ")", xm.request = nm, Qm[Xm] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete am[Xm]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === xm.code) {
              var gm = __webpack_require__.miniCssF(Xm);
              xm.message = xm.message.replace("Loading chunk", "Loading CSS chunk").replace(nm, gm), xm.request = gm, "function" === typeof reportError ? reportError(xm) : console.error(xm);
              var Ym = [];
              return __webpack_require__.f.j(Xm, Ym), Promise.all(Ym)
            }
            throw xm
          }
          return new Promise((function(mm) {
            var xm = 4 - Om + 1;
            setTimeout((function() {
              var xm = "cache-bust=" + Date.now();
              Qm[Xm] = xm, am[Xm] = Om - 1, mm(__webpack_require__.e(Xm))
            }), function(mm) {
              return 500 * Math.pow(2, mm)
            }(xm))
          }))
        }))
      }
    }
  })();
  const mm = Math.SQRT1_2,
    xm = Math.SQRT1_2 / 2,
    Qm = Math.sqrt(3) / 2,
    am = 2 * mm,
    Xm = 2 * xm + Qm;

  function Om(xm, Qm) {
    const am = Qm > 0 ? Qm + 1 : 0,
      Om = .6 * xm - Qm / mm;
    return Math.max(0, Math.min(Om, (xm - 2 * am) / Xm))
  }
  const nm = [15, 15, 15],
    gm = {
      top: 1,
      left: .85,
      right: .7
    };

  function Ym(mm, xm, Qm, nm) {
    const {
      vertices: gm,
      uvs: Ym,
      indices: cm,
      shades: Km
    } = mm, em = function(mm, xm) {
      const Qm = Om(mm, xm),
        nm = am * Qm,
        gm = Xm * Qm;
      return {
        left: (mm - nm) / 2,
        top: (mm - gm) / 2,
        width: nm,
        height: gm
      }
    }(Qm, nm), Fm = new Float32Array(gm.length);
    for (let am = 0; am < gm.length; am += 3) Fm[am] = em.left + gm[am] * em.width, Fm[am + 1] = em.top + gm[am + 1] * em.height, Fm[am + 2] = gm[am + 2];
    const bm = new Float32Array(Qm * Qm).fill(-1 / 0),
      Vm = new Uint8ClampedArray(Qm * Qm * 4),
      Dm = 255 * mm.alphaCutoff;
    for (let am = 0; am < cm.length; am += 3) {
      const [mm, Xm, Om] = [cm[am], cm[am + 1], cm[am + 2]], [nm, gm, ym] = [3 * mm, 3 * Xm, 3 * Om], [em, um, Pm, tm, Jm, Am] = [Fm[nm], Fm[nm + 1], Fm[gm], Fm[gm + 1], Fm[ym], Fm[ym + 1]], Zm = (Pm - em) * (Am - um) - (Jm - em) * (tm - um);
      if (Math.abs(Zm) < 1e-9) continue;
      const km = Km[am / 3],
        [om, Sm, Tm, rm, dm, sm] = [Ym[2 * mm], Ym[2 * mm + 1], Ym[2 * Xm], Ym[2 * Xm + 1], Ym[2 * Om], Ym[2 * Om + 1]],
        Gm = Math.max(0, Math.floor(Math.min(em, Pm, Jm))),
        fm = Math.min(Qm - 1, Math.ceil(Math.max(em, Pm, Jm))),
        hm = Math.max(0, Math.floor(Math.min(um, tm, Am))),
        Um = Math.min(Qm - 1, Math.ceil(Math.max(um, tm, Am)));
      for (let am = hm; am <= Um; am++)
        for (let mm = Gm; mm <= fm; mm++) {
          const [Xm, Om] = [mm + .5, am + .5], Ym = ((Xm - em) * (Am - um) - (Jm - em) * (Om - um)) / Zm, cm = ((Pm - em) * (Om - um) - (Xm - em) * (tm - um)) / Zm, Km = 1 - Ym - cm;
          if (Km < 0 || Ym < 0 || cm < 0) continue;
          const Gm = Km * Fm[nm + 2] + Ym * Fm[gm + 2] + cm * Fm[ym + 2],
            fm = am * Qm + mm;
          if (Gm <= bm[fm]) continue;
          const hm = Math.max(0, Math.min(xm.width - 1, Math.floor((Km * om + Ym * Tm + cm * dm) * xm.width))),
            Um = 4 * (Math.max(0, Math.min(xm.height - 1, Math.floor((Km * Sm + Ym * rm + cm * sm) * xm.height))) * xm.width + hm);
          xm.pixels[Um + 3] < Dm || (bm[fm] = Gm, Vm[4 * fm] = xm.pixels[Um] * km, Vm[4 * fm + 1] = xm.pixels[Um + 1] * km, Vm[4 * fm + 2] = xm.pixels[Um + 2] * km, Vm[4 * fm + 3] = 255)
        }
    }
    return ym(Vm, Qm, nm), Vm
  }
  let cm = NaN,
    Km = new Int32Array(0);

  function ym(mm, xm, Qm) {
    let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xm => 0 !== mm[4 * xm + 3];
    const Xm = new Uint8Array(xm * xm);
    for (let nm = 0; nm < xm * xm; nm++) Xm[nm] = am(nm) ? 1 : 0;
    const Om = (mm, Qm) => mm >= 0 && Qm >= 0 && mm < xm && Qm < xm && 0 === Xm[Qm * xm + mm],
      gm = new Float32Array(xm * xm).fill(1 / 0),
      Ym = function(mm) {
        if (mm !== cm) {
          const xm = Math.ceil(mm + 1),
            Qm = [];
          for (let am = -xm; am <= xm; am++)
            for (let Xm = -xm; Xm <= xm; Xm++) {
              const xm = Xm * Xm + am * am;
              xm > 0 && xm < (mm + 1) ** 2 && Qm.push(Xm, am, xm)
            }
          cm = mm, Km = Int32Array.from(Qm)
        }
        return Km
      }(Qm);
    for (let nm = 0; nm < xm; nm++)
      for (let mm = 0; mm < xm; mm++) {
        if (1 === Xm[nm * xm + mm] && (Om(mm - 1, nm) || Om(mm + 1, nm) || Om(mm, nm - 1) || Om(mm, nm + 1)))
          for (let Qm = 0; Qm < Ym.length; Qm += 3) {
            const am = mm + Ym[Qm],
              Xm = nm + Ym[Qm + 1];
            if (am >= 0 && Xm >= 0 && am < xm && Xm < xm) {
              const mm = Xm * xm + am;
              gm[mm] = Math.min(gm[mm], Ym[Qm + 2])
            }
          }
      }
    for (let cm = 0; cm < xm * xm; cm++) 1 !== Xm[cm] && gm[cm] !== 1 / 0 && (mm.set(nm, 4 * cm), mm[4 * cm + 3] = Math.round(255 * Math.min(1, Qm + 1 - Math.sqrt(gm[cm]))))
  }
  const em = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    Fm = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    bm = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    Vm = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: {
        corner: 1 / 8
      }
    },
    Dm = {
      ...Vm,
      frameEdges: {
        corner: 0
      }
    },
    um = 1 / 32;
  const Pm = 1e-6;

  function tm(mm, xm, Qm) {
    const am = (Math.min(xm - 1, Math.floor(mm * xm)) + .5) / xm;
    return Math.floor((am < Qm ? am + Qm : am > 1 - Qm ? am - Qm : am) * xm)
  }

  function Jm(mm, xm, Qm, am) {
    let {
      origin: Xm,
      across: Om,
      down: nm,
      texture: gm,
      rect: [Ym, cm, Km, ym],
      shade: em,
      corners: Fm
    } = am;
    const bm = Om.x * nm.y - Om.y * nm.x;
    if (Math.abs(bm) < 1e-9) return;
    const Vm = [Xm.x, Xm.x + Om.x, Xm.x + nm.x, Xm.x + Om.x + nm.x],
      Dm = [Xm.y, Xm.y + Om.y, Xm.y + nm.y, Xm.y + Om.y + nm.y],
      um = Math.max(0, Math.floor(Math.min(...Vm))),
      Jm = Math.min(Qm - 1, Math.ceil(Math.max(...Vm))),
      Am = Math.max(0, Math.floor(Math.min(...Dm))),
      Zm = Math.min(Qm - 1, Math.ceil(Math.max(...Dm)));
    for (let km = Am; km <= Zm; km++)
      for (let am = um; am <= Jm; am++) {
        const Vm = am + .5 - Xm.x,
          Dm = km + .5 - Xm.y,
          um = (Vm * nm.y - Dm * nm.x) / bm,
          Jm = (Om.x * Dm - Om.y * Vm) / bm;
        if (um < -Pm || um > 1 + Pm || Jm < -Pm || Jm > 1 + Pm) continue;
        const Am = km * Qm + am;
        xm[Am] = 1;
        const Zm = Ym + Math.min(Math.max(um, 0), 1) * (Km - Ym),
          om = cm + Math.min(Math.max(Jm, 0), 1) * (ym - cm),
          Sm = tm(Zm, gm.width, Fm.u),
          Tm = 4 * (tm(om, gm.height, Fm.v) * gm.width + Sm),
          rm = gm.pixels[Tm + 3] / 255;
        if (0 === rm) continue;
        const dm = 4 * Am,
          sm = mm[dm + 3] / 255 * (1 - rm),
          Gm = rm + sm;
        for (let xm = 0; xm < 3; xm++) mm[dm + xm] = (gm.pixels[Tm + xm] * em * rm + mm[dm + xm] * sm) / Gm;
        mm[dm + 3] = 255 * Gm
      }
  }
  const Am = {
    0: 1,
    2: 3,
    3: 1,
    4: 2,
    6: 4
  };
  async function Zm(mm) {
    const xm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
    if (mm.length < 33 || 2303741511 !== xm.getUint32(0) || 218765834 !== xm.getUint32(4)) throw new Error("not a PNG");
    const Qm = xm.getUint32(16),
      am = xm.getUint32(20),
      [Xm, Om, , , nm] = mm.subarray(24, 29),
      gm = Am[Om],
      Ym = 3 === Om;
    if (void 0 === gm || 0 !== nm || !(8 === Xm || 1 === gm && [1, 2, 4].includes(Xm))) throw new Error(`a PNG of colour type ${Om}, ${Xm} bits, interlace ${nm}`);
    if (Qm < 1 || am < 1 || Qm * am > 1048576) throw new Error(`a PNG of ${Qm}x${am}`);
    let cm = new Uint8Array(0);
    const Km = [];
    for (let Dm = 33; Dm + 12 <= mm.length;) {
      const Qm = xm.getUint32(Dm),
        am = String.fromCharCode(...mm.subarray(Dm + 4, Dm + 8)),
        Xm = mm.slice(Dm + 8, Dm + 8 + Qm);
      if ("PLTE" === am) {
        cm = new Uint8Array(Qm / 3 * 4).fill(255);
        for (let mm = 0; mm < Qm; mm++) cm[4 * Math.floor(mm / 3) + mm % 3] = Xm[mm]
      } else if ("tRNS" === am) {
        if (!Ym) throw new Error("a PNG with a transparent colour key");
        for (let mm = 0; mm < Qm; mm++) cm[4 * mm + 3] = Xm[mm]
      } else "IDAT" === am && Km.push(Xm);
      Dm += 12 + Qm
    }
    const ym = new Uint8Array(await new Response(new Blob(Km).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),
      em = Math.ceil(Qm * gm * Xm / 8);
    if (ym.length !== (em + 1) * am) throw new Error(`a PNG's image data is ${ym.length} bytes, not ${(em+1)*am}`);
    ! function(mm, xm, Qm, am) {
      for (let Xm = 0; Xm < Qm; Xm++) {
        const Qm = Xm * (xm + 1) + 1,
          Om = mm[Qm - 1];
        if (Om > 4) throw new Error(`a PNG row filter ${Om}`);
        for (let nm = 0; 0 !== Om && nm < xm; nm++) {
          const gm = nm >= am ? mm[Qm + nm - am] : 0,
            Ym = Xm > 0 ? mm[Qm + nm - xm - 1] : 0;
          let cm = gm;
          if (2 === Om) cm = Ym;
          else if (3 === Om) cm = gm + Ym >> 1;
          else if (4 === Om) {
            const Om = nm >= am && Xm > 0 ? mm[Qm + nm - xm - 1 - am] : 0,
              Km = Math.abs(Ym - Om),
              ym = Math.abs(gm - Om),
              em = Math.abs(gm + Ym - 2 * Om);
            cm = Km <= ym && Km <= em ? gm : ym <= em ? Ym : Om
          }
          mm[Qm + nm] += cm
        }
      }
    }(ym, em, am, Math.ceil(gm * Xm / 8));
    const Fm = new Uint8Array(Qm * am * 4),
      bm = (1 << Xm) - 1,
      Vm = 255 / bm;
    for (let Dm = 0, um = 0; Dm < am; Dm++) {
      const mm = Dm * (em + 1) + 1;
      for (let xm = 0; xm < Qm; xm++, um += 4) {
        if (1 === gm) {
          const Qm = xm * Xm,
            am = ym[mm + (Qm >> 3)] >> 8 - Xm - (7 & Qm) & bm;
          if (Ym) {
            if (4 * am >= cm.length) throw new Error("a PNG palette index past its palette");
            Fm.set(cm.subarray(4 * am, 4 * am + 4), um)
          } else Fm.fill(am * Vm, um, um + 3), Fm[um + 3] = 255;
          continue
        }
        const Qm = mm + xm * gm,
          am = gm > 2;
        Fm[um] = ym[Qm], Fm[um + 1] = ym[am ? Qm + 1 : Qm], Fm[um + 2] = ym[am ? Qm + 2 : Qm], Fm[um + 3] = gm % 2 === 0 ? ym[Qm + gm - 1] : 255
      }
    }
    return {
      width: Qm,
      height: am,
      pixels: Fm
    }
  }

  function km(mm, xm, Qm, am, Xm) {
    let [Om, nm] = xm, [gm, Ym] = am;
    const cm = new Float64Array(7),
      Km = (xm, Qm, am, Xm) => {
        cm.fill(0);
        for (let nm = Qm; nm < Xm; nm++)
          for (let Qm = xm; Qm < am; Qm++) {
            const xm = 4 * (nm * Om + Qm),
              am = mm[xm + 3];
            cm[3] += am;
            for (let Qm = 0; Qm < 3; Qm++) cm[Qm] += mm[xm + Qm] * am, cm[4 + Qm] += mm[xm + Qm]
          }
      },
      ym = (mm, xm, Qm) => Math.floor(Math.max(mm, 0) * Qm / xm),
      em = (mm, xm, Qm) => Math.min(Math.ceil((Math.min(mm, xm - 1) + 1) * Qm / xm), Qm);
    for (let Fm = 0, bm = 0; Fm < Ym; Fm++) {
      const [mm, xm] = [ym(Fm, Ym, nm), em(Fm, Ym, nm)];
      for (let am = 0; am < gm; am++, bm += 4) {
        const [Vm, Dm] = [ym(am, gm, Om), em(am, gm, Om)], um = (Dm - Vm) * (xm - mm);
        Km(Vm, mm, Dm, xm);
        let [Pm, tm] = [cm[3], 0];
        if (Qm[bm + 3] = Math.round(Pm / um), 0 === Pm) {
          const [mm, xm, Qm] = cm.subarray(4);
          Xm && (Km(ym(am - 2, gm, Om), ym(Fm - 2, Ym, nm), em(am + 2, gm, Om), em(Fm + 2, Ym, nm)), Pm = cm[3]), 0 === Pm && (cm.set([mm, xm, Qm], 4), [Pm, tm] = [um, 4])
        }
        for (let mm = 0; mm < 3; mm++) Qm[bm + mm] = Math.round(cm[tm + mm] / Pm)
      }
    }
  }
  async function om(mm, xm, Qm) {
    const am = await Zm(mm);
    if (xm) {
      const mm = 4 * am.width,
        xm = new Uint8Array(am.pixels.length);
      for (let Qm = 0; Qm < am.height; Qm++) xm.set(am.pixels.subarray(Qm * mm, (Qm + 1) * mm), (am.height - 1 - Qm) * mm);
      am.pixels = xm
    }
    return function(mm, xm) {
      const {
        width: Qm,
        height: am
      } = mm, Xm = 32 - Math.clz32(Math.max(Qm, am)), Om = Array.from({
        length: Xm
      }, ((mm, xm) => [Math.max(Qm >> xm, 1), Math.max(am >> xm, 1)])), nm = new Uint8Array(Om.reduce(((mm, xm) => {
        let [Qm, am] = xm;
        return mm + Qm * am * 4
      }), 0));
      let gm = mm.pixels,
        Ym = Om[0],
        cm = 0;
      for (const [Km, ym] of Om.entries()) {
        const mm = nm.subarray(cm, cm + ym[0] * ym[1] * 4);
        0 !== Km || xm ? km(gm, Ym, mm, ym, xm) : mm.set(gm), gm = mm, Ym = ym, cm += mm.length
      }
      return {
        width: Qm,
        height: am,
        texels: nm
      }
    }(am, Qm)
  }

  function Sm(mm, xm, Qm) {
    const am = mm.get(xm);
    if (void 0 === am) throw new Error(`no ${Qm} was sent for ${xm.slice(0,100)}`);
    return am
  }
  const Tm = {
      pixelsOf(mm) {
        const xm = new OffscreenCanvas(mm.width, mm.height),
          Qm = xm.getContext("2d", {
            willReadFrequently: !0
          });
        if (!Qm) throw new Error("no 2D context");
        return Qm.drawImage(mm, 0, 0), mm.close(), {
          width: xm.width,
          height: xm.height,
          pixels: Qm.getImageData(0, 0, xm.width, xm.height).data
        }
      },
      async encode(mm, xm) {
        const Qm = new OffscreenCanvas(xm, xm),
          am = Qm.getContext("2d", {
            willReadFrequently: !0
          });
        if (!am) throw new Error("no 2D context");
        am.putImageData(new ImageData(mm, xm, xm), 0, 0);
        const Xm = await Qm.convertToBlob();
        return new Promise(((mm, xm) => {
          const Qm = new FileReader;
          Qm.onload = () => {
            mm(Qm.result)
          }, Qm.onerror = () => {
            var mm;
            xm(null !== (mm = Qm.error) && void 0 !== mm ? mm : new Error("the icon did not encode"))
          }, Qm.readAsDataURL(Xm)
        }))
      }
    },
    rm = globalThis.WorkerGlobalScope;
  void 0 !== rm && globalThis instanceof rm && function(am, Xm) {
    const nm = new Map,
      cm = new Map,
      Km = (mm, xm, Qm) => {
        (async () => {
          try {
            am.postMessage({
              type: "drawn",
              id: mm,
              url: await Xm.encode(Qm(), xm)
            })
          } catch (Om) {
            am.postMessage({
              type: "failed",
              message: String(Om)
            })
          }
        })()
      };
    am.onmessage = Pm => {
      let {
        data: tm
      } = Pm;
      if ("texture" === tm.type) nm.set(tm.key, Xm.pixelsOf(tm.bitmap));
      else if ("sheet" === tm.type) {
        const {
          width: mm,
          pixels: xm
        } = Xm.pixelsOf(tm.bitmap);
        for (const {
            key: Qm,
            top: am,
            size: Xm
          }
          of tm.cells) nm.set(Qm, {
          width: Xm,
          height: Xm,
          pixels: xm.slice(am * mm * 4, (am + Xm) * mm * 4)
        })
      } else if ("model" === tm.type) cm.set(tm.name, {
        geometry: tm.geometry,
        texture: Xm.pixelsOf(tm.bitmap)
      });
      else if ("draw" === tm.type) {
        const {
          id: am,
          top: Xm,
          left: Ym,
          right: cm,
          itemType: Pm,
          size: Am,
          outlineWidth: Zm
        } = tm;
        Km(am, Am, (() => function(am, Xm, nm, Ym) {
          var cm, Km;
          const em = Om(nm, Ym),
            Fm = em * mm,
            bm = em * xm,
            Vm = em * Qm,
            Dm = Math.max(...Xm.boxes.map((mm => mm[4]))),
            Pm = nm / 2,
            tm = bm + (nm - bm - bm - Dm * Vm) / 2,
            Am = (mm, xm, Qm) => ({
              x: Pm + (mm - Qm) * Fm,
              y: tm - bm + (mm + Qm) * bm + (Dm - xm) * Vm
            }),
            Zm = function(mm, xm, Qm, am, Om, nm) {
              let gm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
                u: 0,
                v: 0
              };
              return {
                origin: mm,
                across: {
                  x: xm.x - mm.x,
                  y: xm.y - mm.y
                },
                down: {
                  x: Qm.x - mm.x,
                  y: Qm.y - mm.y
                },
                texture: am,
                rect: Xm.cropFaces ? Om : [0, 0, 1, 1],
                shade: nm,
                corners: gm
              }
            },
            km = new Uint8ClampedArray(nm * nm * 4),
            om = new Uint8Array(nm * nm),
            Sm = gm,
            Tm = null !== (cm = null === (Km = Xm.frameEdges) || void 0 === Km ? void 0 : Km.corner) && void 0 !== cm ? cm : 0;
          for (const [mm, xm, Qm, Om, gm, ym] of Xm.boxes) {
            const Ym = Zm(Am(Om, gm, ym), Am(Om, gm, Qm), Am(Om, xm, ym), am.right, Xm.frameEdges ? [0, 1 - gm, um, 1 - xm] : [1 - ym, 1 - gm, 1 - Qm, 1 - xm], Sm.right, {
                u: 0,
                v: Tm
              }),
              cm = Zm(Am(mm, gm, ym), Am(Om, gm, ym), Am(mm, xm, ym), am.left, [mm, 1 - gm, Om, 1 - xm], Sm.left),
              Km = Zm(Am(mm, gm, Qm), Am(Om, gm, Qm), Am(mm, gm, ym), am.top, Xm.frameEdges ? [mm, .96875, Om, 1] : [mm, Qm, Om, ym], Sm.top, {
                u: Tm,
                v: 0
              });
            for (const mm of [Ym, cm, Km]) Jm(km, om, nm, mm)
          }
          return ym(km, nm, Ym, (mm => 1 === om[mm])), km
        }({
          top: Sm(nm, Xm, "texture"),
          left: Sm(nm, Ym, "texture"),
          right: Sm(nm, cm, "texture")
        }, function(mm) {
          switch (mm) {
            case "CubeBlock":
              return em;
            case "SlabBlock":
              return Fm;
            case "StairsBlock":
              return bm;
            case "PaneBlock":
              return Vm;
            case "PatternedPaneBlock":
              return Dm
          }
        }(Pm), Am, Zm)))
      } else if ("levels" === tm.type) {
        const {
          id: mm,
          png: xm,
          flipY: Qm,
          bleed: Xm
        } = tm;
        om(xm, Qm, Xm).then((xm => {
          am.postMessage({
            type: "levels",
            id: mm,
            image: xm
          }, [xm.texels.buffer])
        }), (xm => {
          console.warn("[blockIconWorker] the GPU makes an image's levels", xm), am.postMessage({
            type: "levels",
            id: mm,
            image: null
          })
        }))
      } else {
        const {
          id: mm,
          name: xm,
          size: Qm,
          outlineWidth: am
        } = tm;
        Km(mm, Qm, (() => {
          const {
            geometry: mm,
            texture: Xm
          } = Sm(cm, xm, "model");
          return Ym(mm, Xm, Qm, am)
        }))
      }
    }, am.postMessage({
      type: "started"
    })
  }(globalThis, Tm)
})();