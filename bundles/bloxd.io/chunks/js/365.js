export const id = 365;
export const ids = [365];
export const modules = {
  55657: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      fetchAndDecode: () => HU,
      gunzipped: () => dU,
      moduleBuild: () => XU,
      reportDataLoadFailureLater: () => sU
    });
    var EU = aU(463);
    const cU = "[bloxd-wasm-client]";

    function XU(UU) {
      const pU = {
        wasm: "unknown",
        client: String(EU.b)
      };
      try {
        var aU;
        pU.wasm = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.cn()) && void 0 !== aU ? aU : pU.wasm
      } catch {}
      return pU
    }
    async function dU(UU) {
      if (UU.length < 2 || 31 !== UU[0] || 139 !== UU[1]) return UU;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: pU
        } = await aU.e(336).then((() => aU(43656)));
        return pU(UU)
      }
      const pU = new Blob([UU]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(pU).arrayBuffer())
    }
    async function HU(UU, pU) {
      let aU;
      try {
        aU = await UU()
      } catch (EU) {
        return {
          stage: "fetch",
          error: EU
        }
      }
      try {
        return pU(aU) ? null : {
          stage: "decode",
          error: null
        }
      } catch (EU) {
        return {
          stage: "decode",
          error: EU
        }
      }
    }

    function sU(UU, pU, EU, XU) {
      Promise.all([aU.e(107), aU.e(311), aU.e(153), aU.e(173)]).then((() => aU(42826))).then((aU => {
        let {
          reportDataLoadFailure: cU
        } = aU;
        cU(UU, pU, EU, XU)
      }), (pU => {
        console.warn(`${cU} ${UU} didn't load, and the report couldn't be sent`, EU.error, pU)
      }))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);