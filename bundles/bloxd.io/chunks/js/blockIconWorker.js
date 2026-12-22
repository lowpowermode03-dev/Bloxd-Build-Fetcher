(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var kk = __webpack_require__.u,
        mk = __webpack_require__.e,
        Gk = {},
        Qk = {};
      __webpack_require__.u = function(mk) {
        return kk(mk) + (Gk.hasOwnProperty(mk) ? "?" + Gk[mk] : "")
      }, __webpack_require__.e = function(hk) {
        return mk(hk).catch((function(mk) {
          var ck = Qk.hasOwnProperty(hk) ? Qk[hk] : 4;
          if (ck < 1) {
            var xk = kk(hk);
            if (mk.message = "Loading chunk " + hk + " failed after 4 retries.\n(" + xk + ")", mk.request = xk, Gk[hk] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete Qk[hk]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === mk.code) {
              var Hk = __webpack_require__.miniCssF(hk);
              mk.message = mk.message.replace("Loading chunk", "Loading CSS chunk").replace(xk, Hk), mk.request = Hk, "function" === typeof reportError ? reportError(mk) : console.error(mk);
              var Jk = [];
              return __webpack_require__.f.j(hk, Jk), Promise.all(Jk)
            }
            throw mk
          }
          return new Promise((function(kk) {
            var mk = 4 - ck + 1;
            setTimeout((function() {
              var mk = "cache-bust=" + Date.now();
              Gk[hk] = mk, Qk[hk] = ck - 1, kk(__webpack_require__.e(hk))
            }), function(kk) {
              return 500 * Math.pow(2, kk)
            }(mk))
          }))
        }))
      }
    }
  })();
  const kk = Math.SQRT1_2,
    mk = Math.SQRT1_2 / 2,
    Gk = Math.sqrt(3) / 2,
    Qk = 2 * kk,
    hk = 2 * mk + Gk;

  function ck(mk, Gk) {
    const Qk = Gk > 0 ? Gk + 1 : 0,
      ck = .6 * mk - Gk / kk;
    return Math.max(0, Math.min(ck, (mk - 2 * Qk) / hk))
  }
  const xk = [15, 15, 15],
    Hk = {
      top: 1,
      left: .85,
      right: .7
    };

  function Jk(kk, mk, Gk, xk) {
    const {
      vertices: Hk,
      uvs: Jk,
      indices: dk,
      shades: Zk
    } = kk, Mk = function(kk, mk) {
      const Gk = ck(kk, mk),
        xk = Qk * Gk,
        Hk = hk * Gk;
      return {
        left: (kk - xk) / 2,
        top: (kk - Hk) / 2,
        width: xk,
        height: Hk
      }
    }(Gk, xk), nk = new Float32Array(Hk.length);
    for (let Qk = 0; Qk < Hk.length; Qk += 3) nk[Qk] = Mk.left + Hk[Qk] * Mk.width, nk[Qk + 1] = Mk.top + Hk[Qk + 1] * Mk.height, nk[Qk + 2] = Hk[Qk + 2];
    const ek = new Float32Array(Gk * Gk).fill(-1 / 0),
      Xk = new Uint8ClampedArray(Gk * Gk * 4),
      Uk = 255 * kk.alphaCutoff;
    for (let Qk = 0; Qk < dk.length; Qk += 3) {
      const [kk, hk, ck] = [dk[Qk], dk[Qk + 1], dk[Qk + 2]], [xk, Hk, jk] = [3 * kk, 3 * hk, 3 * ck], [Mk, gk, lk, pk, qk, Ck] = [nk[xk], nk[xk + 1], nk[Hk], nk[Hk + 1], nk[jk], nk[jk + 1]], Rk = (lk - Mk) * (Ck - gk) - (qk - Mk) * (pk - gk);
      if (Math.abs(Rk) < 1e-9) continue;
      const Pk = Zk[Qk / 3],
        [Lk, ik, Ik, Tk, vk, Sk] = [Jk[2 * kk], Jk[2 * kk + 1], Jk[2 * hk], Jk[2 * hk + 1], Jk[2 * ck], Jk[2 * ck + 1]],
        uk = Math.max(0, Math.floor(Math.min(Mk, lk, qk))),
        Dk = Math.min(Gk - 1, Math.ceil(Math.max(Mk, lk, qk))),
        ak = Math.max(0, Math.floor(Math.min(gk, pk, Ck))),
        wk = Math.min(Gk - 1, Math.ceil(Math.max(gk, pk, Ck)));
      for (let Qk = ak; Qk <= wk; Qk++)
        for (let kk = uk; kk <= Dk; kk++) {
          const [hk, ck] = [kk + .5, Qk + .5], Jk = ((hk - Mk) * (Ck - gk) - (qk - Mk) * (ck - gk)) / Rk, dk = ((lk - Mk) * (ck - gk) - (hk - Mk) * (pk - gk)) / Rk, Zk = 1 - Jk - dk;
          if (Zk < 0 || Jk < 0 || dk < 0) continue;
          const uk = Zk * nk[xk + 2] + Jk * nk[Hk + 2] + dk * nk[jk + 2],
            Dk = Qk * Gk + kk;
          if (uk <= ek[Dk]) continue;
          const ak = Math.max(0, Math.min(mk.width - 1, Math.floor((Zk * Lk + Jk * Ik + dk * vk) * mk.width))),
            wk = 4 * (Math.max(0, Math.min(mk.height - 1, Math.floor((Zk * ik + Jk * Tk + dk * Sk) * mk.height))) * mk.width + ak);
          mk.pixels[wk + 3] < Uk || (ek[Dk] = uk, Xk[4 * Dk] = mk.pixels[wk] * Pk, Xk[4 * Dk + 1] = mk.pixels[wk + 1] * Pk, Xk[4 * Dk + 2] = mk.pixels[wk + 2] * Pk, Xk[4 * Dk + 3] = 255)
        }
    }
    return jk(Xk, Gk, xk), Xk
  }
  let dk = NaN,
    Zk = new Int32Array(0);

  function jk(kk, mk, Gk) {
    let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mk => 0 !== kk[4 * mk + 3];
    const hk = new Uint8Array(mk * mk);
    for (let xk = 0; xk < mk * mk; xk++) hk[xk] = Qk(xk) ? 1 : 0;
    const ck = (kk, Gk) => kk >= 0 && Gk >= 0 && kk < mk && Gk < mk && 0 === hk[Gk * mk + kk],
      Hk = new Float32Array(mk * mk).fill(1 / 0),
      Jk = function(kk) {
        if (kk !== dk) {
          const mk = Math.ceil(kk + 1),
            Gk = [];
          for (let Qk = -mk; Qk <= mk; Qk++)
            for (let hk = -mk; hk <= mk; hk++) {
              const mk = hk * hk + Qk * Qk;
              mk > 0 && mk < (kk + 1) ** 2 && Gk.push(hk, Qk, mk)
            }
          dk = kk, Zk = Int32Array.from(Gk)
        }
        return Zk
      }(Gk);
    for (let xk = 0; xk < mk; xk++)
      for (let kk = 0; kk < mk; kk++) {
        if (1 === hk[xk * mk + kk] && (ck(kk - 1, xk) || ck(kk + 1, xk) || ck(kk, xk - 1) || ck(kk, xk + 1)))
          for (let Gk = 0; Gk < Jk.length; Gk += 3) {
            const Qk = kk + Jk[Gk],
              hk = xk + Jk[Gk + 1];
            if (Qk >= 0 && hk >= 0 && Qk < mk && hk < mk) {
              const kk = hk * mk + Qk;
              Hk[kk] = Math.min(Hk[kk], Jk[Gk + 2])
            }
          }
      }
    for (let dk = 0; dk < mk * mk; dk++) 1 !== hk[dk] && Hk[dk] !== 1 / 0 && (kk.set(xk, 4 * dk), kk[4 * dk + 3] = Math.round(255 * Math.min(1, Gk + 1 - Math.sqrt(Hk[dk]))))
  }
  const Mk = {
      boxes: [
        [0, 0, 0, 1, 1, 1]
      ],
      cropFaces: !1
    },
    nk = {
      boxes: [
        [0, 0, 0, 1, .5, 1]
      ],
      cropFaces: !1
    },
    ek = {
      boxes: [
        [0, 0, 0, 1, .5, 1],
        [0, .5, 0, .5, 1, 1]
      ],
      cropFaces: !0
    },
    Xk = {
      boxes: [
        [0, 0, 7 / 16, 1, 1, 9 / 16]
      ],
      cropFaces: !0,
      frameEdges: !0
    },
    Uk = 1 / 32;
  const gk = 1e-6;

  function lk(kk, mk, Gk, Qk) {
    let {
      origin: hk,
      across: ck,
      down: xk,
      texture: Hk,
      rect: [Jk, dk, Zk, jk],
      shade: Mk
    } = Qk;
    const nk = ck.x * xk.y - ck.y * xk.x;
    if (Math.abs(nk) < 1e-9) return;
    const ek = [hk.x, hk.x + ck.x, hk.x + xk.x, hk.x + ck.x + xk.x],
      Xk = [hk.y, hk.y + ck.y, hk.y + xk.y, hk.y + ck.y + xk.y],
      Uk = Math.max(0, Math.floor(Math.min(...ek))),
      lk = Math.min(Gk - 1, Math.ceil(Math.max(...ek))),
      pk = Math.max(0, Math.floor(Math.min(...Xk))),
      qk = Math.min(Gk - 1, Math.ceil(Math.max(...Xk)));
    for (let Ck = pk; Ck <= qk; Ck++)
      for (let Qk = Uk; Qk <= lk; Qk++) {
        const ek = Qk + .5 - hk.x,
          Xk = Ck + .5 - hk.y,
          Uk = (ek * xk.y - Xk * xk.x) / nk,
          lk = (ck.x * Xk - ck.y * ek) / nk;
        if (Uk < -gk || Uk > 1 + gk || lk < -gk || lk > 1 + gk) continue;
        const pk = Ck * Gk + Qk;
        mk[pk] = 1;
        const qk = Jk + Math.min(Math.max(Uk, 0), 1) * (Zk - Jk),
          Rk = dk + Math.min(Math.max(lk, 0), 1) * (jk - dk),
          Pk = Math.min(Hk.width - 1, Math.floor(qk * Hk.width)),
          Lk = 4 * (Math.min(Hk.height - 1, Math.floor(Rk * Hk.height)) * Hk.width + Pk),
          ik = Hk.pixels[Lk + 3] / 255;
        if (0 === ik) continue;
        const Ik = 4 * pk,
          Tk = kk[Ik + 3] / 255 * (1 - ik),
          vk = ik + Tk;
        for (let mk = 0; mk < 3; mk++) kk[Ik + mk] = (Hk.pixels[Lk + mk] * Mk * ik + kk[Ik + mk] * Tk) / vk;
        kk[Ik + 3] = 255 * vk
      }
  }

  function pk(kk, mk, Gk) {
    const Qk = kk.get(mk);
    if (void 0 === Qk) throw new Error(`no ${Gk} was sent for ${mk.slice(0,100)}`);
    return Qk
  }
  const qk = {
      pixelsOf(kk) {
        const mk = new OffscreenCanvas(kk.width, kk.height),
          Gk = mk.getContext("2d");
        if (!Gk) throw new Error("no 2D context");
        return Gk.drawImage(kk, 0, 0), kk.close(), {
          width: mk.width,
          height: mk.height,
          pixels: Gk.getImageData(0, 0, mk.width, mk.height).data
        }
      },
      async encode(kk, mk) {
        const Gk = new OffscreenCanvas(mk, mk),
          Qk = Gk.getContext("2d");
        if (!Qk) throw new Error("no 2D context");
        Qk.putImageData(new ImageData(kk, mk, mk), 0, 0);
        const hk = await Gk.convertToBlob();
        return new Promise(((kk, mk) => {
          const Gk = new FileReader;
          Gk.onload = () => {
            kk(Gk.result)
          }, Gk.onerror = () => {
            var kk;
            mk(null !== (kk = Gk.error) && void 0 !== kk ? kk : new Error("the icon did not encode"))
          }, Gk.readAsDataURL(hk)
        }))
      }
    },
    Ck = globalThis.WorkerGlobalScope;
  void 0 !== Ck && globalThis instanceof Ck && function(Qk, hk) {
    const xk = new Map,
      dk = new Map,
      Zk = (kk, mk, Gk) => {
        (async () => {
          try {
            Qk.postMessage({
              type: "drawn",
              id: kk,
              url: await hk.encode(Gk(), mk)
            })
          } catch (ck) {
            Qk.postMessage({
              type: "failed",
              message: String(ck)
            })
          }
        })()
      };
    Qk.onmessage = Qk => {
      let {
        data: gk
      } = Qk;
      if ("texture" === gk.type) xk.set(gk.url, hk.pixelsOf(gk.bitmap));
      else if ("model" === gk.type) dk.set(gk.name, {
        geometry: gk.geometry,
        texture: hk.pixelsOf(gk.bitmap)
      });
      else if ("draw" === gk.type) {
        const {
          id: Qk,
          top: hk,
          left: Jk,
          right: dk,
          itemType: qk,
          size: Ck,
          outlineWidth: Rk
        } = gk;
        Zk(Qk, Ck, (() => function(Qk, hk, xk, Jk) {
          const dk = ck(xk, Jk),
            Zk = dk * kk,
            Mk = dk * mk,
            nk = dk * Gk,
            ek = Math.max(...hk.boxes.map((kk => kk[4]))),
            Xk = xk / 2,
            gk = Mk + (xk - Mk - Mk - ek * nk) / 2,
            pk = (kk, mk, Gk) => ({
              x: Xk + (kk - Gk) * Zk,
              y: gk - Mk + (kk + Gk) * Mk + (ek - mk) * nk
            }),
            qk = (kk, mk, Gk, Qk, ck, xk) => ({
              origin: kk,
              across: {
                x: mk.x - kk.x,
                y: mk.y - kk.y
              },
              down: {
                x: Gk.x - kk.x,
                y: Gk.y - kk.y
              },
              texture: Qk,
              rect: hk.cropFaces ? ck : [0, 0, 1, 1],
              shade: xk
            }),
            Ck = new Uint8ClampedArray(xk * xk * 4),
            Rk = new Uint8Array(xk * xk),
            Pk = Hk;
          for (const [kk, mk, Gk, ck, Hk, jk] of hk.boxes) {
            const Jk = qk(pk(ck, Hk, jk), pk(ck, Hk, Gk), pk(ck, mk, jk), Qk.right, hk.frameEdges ? [0, 1 - Hk, Uk, 1 - mk] : [1 - jk, 1 - Hk, 1 - Gk, 1 - mk], Pk.right),
              dk = qk(pk(kk, Hk, jk), pk(ck, Hk, jk), pk(kk, mk, jk), Qk.left, [kk, 1 - Hk, ck, 1 - mk], Pk.left),
              Zk = qk(pk(kk, Hk, Gk), pk(ck, Hk, Gk), pk(kk, Hk, jk), Qk.top, hk.frameEdges ? [kk, .96875, ck, 1] : [kk, Gk, ck, jk], Pk.top);
            for (const kk of [Jk, dk, Zk]) lk(Ck, Rk, xk, kk)
          }
          return jk(Ck, xk, Jk, (kk => 1 === Rk[kk])), Ck
        }({
          top: pk(xk, hk, "texture"),
          left: pk(xk, Jk, "texture"),
          right: pk(xk, dk, "texture")
        }, function(kk) {
          return "SlabBlock" === kk ? nk : "PaneBlock" === kk ? Xk : "StairsBlock" === kk ? ek : Mk
        }(qk), Ck, Rk)))
      } else {
        const {
          id: kk,
          name: mk,
          size: Gk,
          outlineWidth: Qk
        } = gk;
        Zk(kk, Gk, (() => {
          const {
            geometry: kk,
            texture: hk
          } = pk(dk, mk, "model");
          return Jk(kk, hk, Gk, Qk)
        }))
      }
    }, Qk.postMessage({
      type: "started"
    })
  }(globalThis, qk)
})();