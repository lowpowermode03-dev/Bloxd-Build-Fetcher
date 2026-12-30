export const id = 361;
export const ids = [361];
export const modules = {
  55093: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      fetchAndDecode: () => Ow,
      gunzipped: () => vw,
      moduleBuild: () => ow,
      reportDataLoadFailureLater: () => Ww
    });
    var sw = xw(483);
    const Kw = "[bloxd-wasm-client]";

    function ow(ww) {
      const dw = {
        wasm: "unknown",
        client: String(sw.e)
      };
      try {
        var xw;
        dw.wasm = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.bm()) && void 0 !== xw ? xw : dw.wasm
      } catch {}
      return dw
    }
    async function vw(ww) {
      if (ww.length < 2 || 31 !== ww[0] || 139 !== ww[1]) return ww;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: dw
        } = await xw.e(332).then((() => xw(43151)));
        return dw(ww)
      }
      const dw = new Blob([ww]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(dw).arrayBuffer())
    }
    async function Ow(ww, dw) {
      let xw;
      try {
        xw = await ww()
      } catch (sw) {
        return {
          stage: "fetch",
          error: sw
        }
      }
      try {
        return dw(xw) ? null : {
          stage: "decode",
          error: null
        }
      } catch (sw) {
        return {
          stage: "decode",
          error: sw
        }
      }
    }

    function Ww(ww, dw, sw, ow) {
      Promise.all([xw.e(106), xw.e(308), xw.e(152), xw.e(172)]).then((() => xw(42380))).then((xw => {
        let {
          reportDataLoadFailure: Kw
        } = xw;
        Kw(ww, dw, sw, ow)
      }), (dw => {
        console.warn(`${Kw} ${ww} didn't load, and the report couldn't be sent`, sw.error, dw)
      }))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);