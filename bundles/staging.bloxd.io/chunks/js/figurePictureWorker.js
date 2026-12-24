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
  const ii = {
      draw(ii, ui, Ui, ei) {
        const Ri = new OffscreenCanvas(Ui, ei),
          Wi = Ri.getContext("2d", {
            willReadFrequently: !0
          });
        return Wi ? (Wi.drawImage(ii, ui.x, 0, ui.width, ii.height, 0, 0, Ui, ei), {
          pixels: Wi.getImageData(0, 0, Ui, ei).data,
          encode: async () => {
            const ii = await Ri.convertToBlob({
              type: "image/webp",
              quality: .85
            });
            return new Promise(((ui, Ui) => {
              const ei = new FileReader;
              ei.onload = () => {
                ui(ei.result)
              }, ei.onerror = () => {
                var ii;
                Ui(null !== (ii = ei.error) && void 0 !== ii ? ii : new Error("the picture did not encode"))
              }, ei.readAsDataURL(ii)
            }))
          }
        }) : null
      }
    },
    ui = globalThis.WorkerGlobalScope;
  void 0 !== ui && globalThis instanceof ui && function(ii, ui) {
    let Ui = Promise.resolve();
    ii.onmessage = ei => {
      let {
        data: Ri
      } = ei;
      Ui = Ui.then((async () => {
        const {
          id: Ui,
          bitmap: ei,
          crop: Wi,
          width: mi,
          height: li
        } = Ri;
        try {
          const Ri = ui.draw(ei, Wi, mi, li),
            Gi = null !== Ri && function(ii) {
              for (let ui = 3; ui < ii.length; ui += 4)
                if (0 !== ii[ui]) return !0;
              return !1
            }(Ri.pixels) ? await Ri.encode() : null;
          ii.postMessage({
            type: "pictured",
            id: Ui,
            url: Gi
          })
        } catch (Gi) {
          ii.postMessage({
            type: "failed",
            message: String(Gi)
          })
        } finally {
          ei.close()
        }
      }))
    }, ii.postMessage({
      type: "started"
    })
  }(globalThis, ii)
})();