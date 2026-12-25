(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var tt = __webpack_require__.u,
        rt = __webpack_require__.e,
        Bt = {},
        kt = {};
      __webpack_require__.u = function(rt) {
        return tt(rt) + (Bt.hasOwnProperty(rt) ? "?" + Bt[rt] : "")
      }, __webpack_require__.e = function(St) {
        return rt(St).catch((function(rt) {
          var Nt = kt.hasOwnProperty(St) ? kt[St] : 4;
          if (Nt < 1) {
            var gt = tt(St);
            if (rt.message = "Loading chunk " + St + " failed after 4 retries.\n(" + gt + ")", rt.request = gt, Bt[St] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete kt[St]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === rt.code) {
              var Lt = __webpack_require__.miniCssF(St);
              rt.message = rt.message.replace("Loading chunk", "Loading CSS chunk").replace(gt, Lt), rt.request = Lt, "function" === typeof reportError ? reportError(rt) : console.error(rt);
              var Yt = [];
              return __webpack_require__.f.j(St, Yt), Promise.all(Yt)
            }
            throw rt
          }
          return new Promise((function(tt) {
            var rt = 4 - Nt + 1;
            setTimeout((function() {
              var rt = "cache-bust=" + Date.now();
              Bt[St] = rt, kt[St] = Nt - 1, tt(__webpack_require__.e(St))
            }), function(tt) {
              return 500 * Math.pow(2, tt)
            }(rt))
          }))
        }))
      }
    }
  })();
  const tt = {
      draw(tt, rt, Bt, kt) {
        const St = new OffscreenCanvas(Bt, kt),
          Nt = St.getContext("2d", {
            willReadFrequently: !0
          });
        return Nt ? (Nt.drawImage(tt, rt.x, 0, rt.width, tt.height, 0, 0, Bt, kt), {
          pixels: Nt.getImageData(0, 0, Bt, kt).data,
          encode: async () => {
            const tt = await St.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((rt, Bt) => {
              const kt = new FileReader;
              kt.onload = () => {
                rt(kt.result)
              }, kt.onerror = () => {
                var tt;
                Bt(null !== (tt = kt.error) && void 0 !== tt ? tt : new Error("the picture did not encode"))
              }, kt.readAsDataURL(tt)
            }))
          }
        }) : null
      }
    },
    rt = globalThis.WorkerGlobalScope;
  void 0 !== rt && globalThis instanceof rt && function(tt, rt) {
    let Bt = Promise.resolve();
    tt.onmessage = kt => {
      let {
        data: St
      } = kt;
      Bt = Bt.then((async () => {
        const {
          id: Bt,
          bitmap: kt,
          crop: Nt,
          width: gt,
          height: Lt
        } = St;
        try {
          const St = rt.draw(kt, Nt, gt, Lt),
            Yt = null !== St && function(tt) {
              for (let rt = 3; rt < tt.length; rt += 4)
                if (0 !== tt[rt]) return !0;
              return !1
            }(St.pixels) ? await St.encode() : null;
          tt.postMessage({
            type: "pictured",
            id: Bt,
            url: Yt
          })
        } catch (Yt) {
          tt.postMessage({
            type: "failed",
            message: String(Yt)
          })
        } finally {
          kt.close()
        }
      }))
    }, tt.postMessage({
      type: "started"
    })
  }(globalThis, tt)
})();