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
  const kk = {
      draw(kk, mk, Gk, Qk) {
        const hk = new OffscreenCanvas(Gk, Qk),
          ck = hk.getContext("2d", {
            willReadFrequently: !0
          });
        return ck ? (ck.drawImage(kk, mk.x, 0, mk.width, kk.height, 0, 0, Gk, Qk), {
          pixels: ck.getImageData(0, 0, Gk, Qk).data,
          encode: async () => {
            const kk = await hk.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((mk, Gk) => {
              const Qk = new FileReader;
              Qk.onload = () => {
                mk(Qk.result)
              }, Qk.onerror = () => {
                var kk;
                Gk(null !== (kk = Qk.error) && void 0 !== kk ? kk : new Error("the picture did not encode"))
              }, Qk.readAsDataURL(kk)
            }))
          }
        }) : null
      }
    },
    mk = globalThis.WorkerGlobalScope;
  void 0 !== mk && globalThis instanceof mk && function(kk, mk) {
    let Gk = Promise.resolve();
    kk.onmessage = Qk => {
      let {
        data: hk
      } = Qk;
      Gk = Gk.then((async () => {
        const {
          id: Gk,
          bitmap: Qk,
          crop: ck,
          width: xk,
          height: Hk
        } = hk;
        try {
          const hk = mk.draw(Qk, ck, xk, Hk),
            Jk = null !== hk && function(kk) {
              for (let mk = 3; mk < kk.length; mk += 4)
                if (0 !== kk[mk]) return !0;
              return !1
            }(hk.pixels) ? await hk.encode() : null;
          kk.postMessage({
            type: "pictured",
            id: Gk,
            url: Jk
          })
        } catch (Jk) {
          kk.postMessage({
            type: "failed",
            message: String(Jk)
          })
        } finally {
          Qk.close()
        }
      }))
    }, kk.postMessage({
      type: "started"
    })
  }(globalThis, kk)
})();