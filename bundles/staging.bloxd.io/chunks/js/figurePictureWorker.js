(() => {
  function CC(CC) {
    for (let FC = 3; FC < CC.length; FC += 4)
      if (0 !== CC[FC]) return !0;
    return !1
  }(() => {
    if ("undefined" !== typeof __webpack_require__) {
      var CC = __webpack_require__.u,
        FC = __webpack_require__.e,
        zC = {},
        IC = {},
        wC = function(CC) {
          return 500 * Math.pow(2, CC) * (.75 + .5 * Math.random())
        },
        cC = function(CC) {
          return (403 === CC.status || 429 === CC.status || CC.status >= 500) && CC.headers.has("cf-ray")
        },
        gC = __webpack_require__.miniCssF;
      gC && (__webpack_require__.miniCssF = function(CC) {
        return gC(CC) + (zC.hasOwnProperty(CC) ? "?" + zC[CC] : "")
      });
      var yC = {},
        kC = [],
        GC = null,
        vC = 0;

      function nC() {
        return "cache-bust=" + (vC = Math.max(Date.now(), vC + 1))
      }
      var pC = {};

      function MC(CC) {
        var FC = "cache-bust=" + Math.floor(Date.now() / 3e4);
        return pC[CC] === FC ? nC() : (pC[CC] = FC, FC)
      }

      function NC(CC) {
        return new Promise((function(FC) {
          setTimeout(FC, CC)
        }))
      }

      function iC(CC) {
        var FC = fetch(__webpack_require__.p + CC + "?" + nC(), {
          method: "HEAD",
          cache: "no-store"
        }).then((function(CC) {
          return cC(CC) ? "refused" : CC.ok ? "served" : 404 === CC.status ? "gone" : "answered " + CC.status
        }), (function() {
          return "unanswered"
        }));
        return Promise.race([FC, NC(1e4).then((function() {
          return "unanswered"
        }))])
      }

      function tC(CC) {
        if (kC.push(CC), !GC) {
          var FC = Date.now(),
            zC = 0,
            IC = 0,
            wC = function() {
              var CC = Date.now() - FC;
              return NC(Math.min(Math.max(CC / 2, 5e3), 3e4) * (.75 + .5 * Math.random())).then((function() {
                return iC(kC[zC++ % kC.length])
              })).then((function(CC) {
                return IC = "unanswered" === CC ? IC + 1 : 0, ("refused" === CC || 1 === IC) && Date.now() - FC < 3e5 ? wC() : (kC = [], GC = null, CC)
              }))
            };
          GC = wC()
        }
        return GC
      }

      function JC(CC, FC) {
        var zC = [];
        return __webpack_require__.f[CC] && __webpack_require__.f[CC](FC, zC), Promise.all(zC)
      }

      function fC(FC, IC, wC) {
        var cC = FC + IC;
        if (yC[cC]) return yC[cC];
        var kC = "miniCss" === FC,
          GC = Date.now(),
          vC = 0,
          pC = !1,
          fC = function(wC) {
            var yC = kC ? gC(IC) : CC(IC);
            return iC(yC).then((function(CC) {
              var gC = ("refused" === CC || pC && "unanswered" === CC) && Date.now() - GC < 3e5;
              if (!gC && !("served" === CC && vC++ < 2)) throw wC.message = "Loading " + (kC ? "CSS " : "") + "chunk " + IC + " failed after 4 retries.\n(" + yC + ") " + CC, wC.request = yC, zC[IC] = nC(), wC;
              gC && (vC = 0, self.refusedChunks = (self.refusedChunks || 0) + (kC ? 0 : 1));
              var iC = GC + 3e5 - Date.now();
              return (gC ? Promise.race([tC(yC), NC(iC)]) : Promise.resolve()).then((function(CC) {
                return gC && (pC = "unanswered" !== CC), NC(1e3 + 2e3 * Math.random())
              })).then((function() {
                return gC && !kC && self.refusedChunks--, zC[IC] = MC(cC), JC(FC, IC).catch(fC)
              }))
            }))
          },
          UC = function() {
            delete yC[cC]
          };
        return yC[cC] = (wC ? Promise.reject(wC) : JC(FC, IC)).catch(fC), yC[cC].then(UC, UC), yC[cC]
      }

      function UC(CC, FC) {
        zC[CC] = nC(), setTimeout((function() {
          delete IC[CC]
        }), 0);
        var wC = "CSS_CHUNK_LOAD_FAILED" === FC.code,
          cC = fC("j", CC, wC ? void 0 : FC);
        return fC("miniCss", CC, wC ? FC : void 0).catch((function(CC) {
          cC.then((function() {
            "function" === typeof reportError ? reportError(CC) : console.error(CC)
          }), (function() {}))
        })), cC
      }
      __webpack_require__.u = function(FC) {
        return CC(FC) + (zC.hasOwnProperty(FC) ? "?" + zC[FC] : "")
      }, __webpack_require__.e = function(cC) {
        return FC(cC).catch((function(FC) {
          var gC = IC.hasOwnProperty(cC) ? IC[cC] : 4;
          if (gC < 1) {
            var yC = CC(cC);
            return FC.message = "Loading chunk " + cC + " failed after 4 retries.\n(" + yC + ")", FC.request = yC, UC(cC, FC)
          }
          return new Promise((function(CC) {
            var FC = 4 - gC + 1;
            setTimeout((function() {
              var FC = nC();
              zC[cC] = FC, IC[cC] = gC - 1, CC(__webpack_require__.e(cC))
            }), wC(FC))
          }))
        }))
      }
    }
  })();
  const FC = {
      draw(CC, FC, zC, IC) {
        const wC = new OffscreenCanvas(zC, IC),
          cC = wC.getContext("2d", {
            willReadFrequently: !0
          });
        return cC ? (cC.drawImage(CC, FC.x, 0, FC.width, CC.height, 0, 0, zC, IC), {
          pixels: cC.getImageData(0, 0, zC, IC).data,
          encode: async () => {
            const CC = await wC.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((FC, zC) => {
              const IC = new FileReader;
              IC.onload = () => {
                FC(IC.result)
              }, IC.onerror = () => {
                var CC;
                zC(null !== (CC = IC.error) && void 0 !== CC ? CC : new Error("the picture did not encode"))
              }, IC.readAsDataURL(CC)
            }))
          }
        }) : null
      }
    },
    zC = globalThis.WorkerGlobalScope;
  void 0 !== zC && globalThis instanceof zC && function(FC, zC) {
    let IC = Promise.resolve();
    FC.onmessage = wC => {
      let {
        data: cC
      } = wC;
      IC = IC.then((async () => {
        const {
          id: IC,
          bitmap: wC,
          crop: gC,
          width: yC,
          height: kC
        } = cC;
        try {
          const cC = zC.draw(wC, gC, yC, kC),
            GC = null !== cC && CC(cC.pixels) ? await cC.encode() : null;
          FC.postMessage({
            type: "pictured",
            id: IC,
            url: GC
          })
        } catch (GC) {
          FC.postMessage({
            type: "failed",
            message: String(GC)
          })
        } finally {
          wC.close()
        }
      }))
    }, FC.postMessage({
      type: "started"
    })
  }(globalThis, FC)
})();