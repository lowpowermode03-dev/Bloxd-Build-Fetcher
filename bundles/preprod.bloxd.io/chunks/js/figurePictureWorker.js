(() => {
  function UU(UU) {
    for (let pU = 3; pU < UU.length; pU += 4)
      if (0 !== UU[pU]) return !0;
    return !1
  }(() => {
    if ("undefined" !== typeof __webpack_require__) {
      var UU = __webpack_require__.u,
        pU = __webpack_require__.e,
        aU = {},
        EU = {},
        cU = function(UU) {
          return 500 * Math.pow(2, UU) * (.75 + .5 * Math.random())
        },
        XU = function(UU) {
          return (403 === UU.status || 429 === UU.status || UU.status >= 500) && UU.headers.has("cf-ray")
        },
        dU = __webpack_require__.miniCssF;
      dU && (__webpack_require__.miniCssF = function(UU) {
        return dU(UU) + (aU.hasOwnProperty(UU) ? "?" + aU[UU] : "")
      });
      var HU = {},
        sU = [],
        hU = null,
        DU = 0;

      function AU() {
        return "cache-bust=" + (DU = Math.max(Date.now(), DU + 1))
      }
      var vU = {};

      function nU(UU) {
        var pU = "cache-bust=" + Math.floor(Date.now() / 3e4);
        return vU[UU] === pU ? AU() : (vU[UU] = pU, pU)
      }

      function MU(UU) {
        return new Promise((function(pU) {
          setTimeout(pU, UU)
        }))
      }

      function KU(UU) {
        var pU = fetch(__webpack_require__.p + UU + "?" + AU(), {
          method: "HEAD",
          cache: "no-store"
        }).then((function(UU) {
          return XU(UU) ? "refused" : UU.ok ? "served" : 404 === UU.status ? "gone" : "answered " + UU.status
        }), (function() {
          return "unanswered"
        }));
        return Promise.race([pU, MU(1e4).then((function() {
          return "unanswered"
        }))])
      }

      function VU(UU) {
        if (sU.push(UU), !hU) {
          var pU = Date.now(),
            aU = 0,
            EU = 0,
            cU = function() {
              var UU = Date.now() - pU;
              return MU(Math.min(Math.max(UU / 2, 5e3), 3e4) * (.75 + .5 * Math.random())).then((function() {
                return KU(sU[aU++ % sU.length])
              })).then((function(UU) {
                return EU = "unanswered" === UU ? EU + 1 : 0, ("refused" === UU || 1 === EU) && Date.now() - pU < 3e5 ? cU() : (sU = [], hU = null, UU)
              }))
            };
          hU = cU()
        }
        return hU
      }

      function bU(UU, pU) {
        var aU = [];
        return __webpack_require__.f[UU] && __webpack_require__.f[UU](pU, aU), Promise.all(aU)
      }

      function CU(pU, EU, cU) {
        var XU = pU + EU;
        if (HU[XU]) return HU[XU];
        var sU = "miniCss" === pU,
          hU = Date.now(),
          DU = 0,
          vU = !1,
          CU = function(cU) {
            var HU = sU ? dU(EU) : UU(EU);
            return KU(HU).then((function(UU) {
              var dU = ("refused" === UU || vU && "unanswered" === UU) && Date.now() - hU < 3e5;
              if (!dU && !("served" === UU && DU++ < 2)) throw cU.message = "Loading " + (sU ? "CSS " : "") + "chunk " + EU + " failed after 4 retries.\n(" + HU + ") " + UU, cU.request = HU, aU[EU] = AU(), cU;
              dU && (DU = 0, self.refusedChunks = (self.refusedChunks || 0) + (sU ? 0 : 1));
              var KU = hU + 3e5 - Date.now();
              return (dU ? Promise.race([VU(HU), MU(KU)]) : Promise.resolve()).then((function(UU) {
                return dU && (vU = "unanswered" !== UU), MU(1e3 + 2e3 * Math.random())
              })).then((function() {
                return dU && !sU && self.refusedChunks--, aU[EU] = nU(XU), bU(pU, EU).catch(CU)
              }))
            }))
          },
          rU = function() {
            delete HU[XU]
          };
        return HU[XU] = (cU ? Promise.reject(cU) : bU(pU, EU)).catch(CU), HU[XU].then(rU, rU), HU[XU]
      }

      function rU(UU, pU) {
        aU[UU] = AU(), setTimeout((function() {
          delete EU[UU]
        }), 0);
        var cU = "CSS_CHUNK_LOAD_FAILED" === pU.code,
          XU = CU("j", UU, cU ? void 0 : pU);
        return CU("miniCss", UU, cU ? pU : void 0).catch((function(UU) {
          XU.then((function() {
            "function" === typeof reportError ? reportError(UU) : console.error(UU)
          }), (function() {}))
        })), XU
      }
      __webpack_require__.u = function(pU) {
        return UU(pU) + (aU.hasOwnProperty(pU) ? "?" + aU[pU] : "")
      }, __webpack_require__.e = function(XU) {
        return pU(XU).catch((function(pU) {
          var dU = EU.hasOwnProperty(XU) ? EU[XU] : 4;
          if (dU < 1) {
            var HU = UU(XU);
            return pU.message = "Loading chunk " + XU + " failed after 4 retries.\n(" + HU + ")", pU.request = HU, rU(XU, pU)
          }
          return new Promise((function(UU) {
            var pU = 4 - dU + 1;
            setTimeout((function() {
              var pU = AU();
              aU[XU] = pU, EU[XU] = dU - 1, UU(__webpack_require__.e(XU))
            }), cU(pU))
          }))
        }))
      }
    }
  })();
  const pU = {
      draw(UU, pU, aU, EU) {
        const cU = new OffscreenCanvas(aU, EU),
          XU = cU.getContext("2d", {
            willReadFrequently: !0
          });
        return XU ? (XU.drawImage(UU, pU.x, 0, pU.width, UU.height, 0, 0, aU, EU), {
          pixels: XU.getImageData(0, 0, aU, EU).data,
          encode: async () => {
            const UU = await cU.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((pU, aU) => {
              const EU = new FileReader;
              EU.onload = () => {
                pU(EU.result)
              }, EU.onerror = () => {
                var UU;
                aU(null !== (UU = EU.error) && void 0 !== UU ? UU : new Error("the picture did not encode"))
              }, EU.readAsDataURL(UU)
            }))
          }
        }) : null
      }
    },
    aU = globalThis.WorkerGlobalScope;
  void 0 !== aU && globalThis instanceof aU && function(pU, aU) {
    let EU = Promise.resolve();
    pU.onmessage = cU => {
      let {
        data: XU
      } = cU;
      EU = EU.then((async () => {
        const {
          id: EU,
          bitmap: cU,
          crop: dU,
          width: HU,
          height: sU
        } = XU;
        try {
          const XU = aU.draw(cU, dU, HU, sU),
            hU = null !== XU && UU(XU.pixels) ? await XU.encode() : null;
          pU.postMessage({
            type: "pictured",
            id: EU,
            url: hU
          })
        } catch (hU) {
          pU.postMessage({
            type: "failed",
            message: String(hU)
          })
        } finally {
          cU.close()
        }
      }))
    }, pU.postMessage({
      type: "started"
    })
  }(globalThis, pU)
})();