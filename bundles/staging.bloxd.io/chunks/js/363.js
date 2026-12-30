export const id = 363;
export const ids = [363];
export const modules = {
  55482: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      fetchAndDecode: () => vD,
      gunzipped: () => TD,
      moduleBuild: () => kD,
      reportDataLoadFailureLater: () => nD
    });
    var cD = aD(436);
    const mD = "[bloxd-wasm-client]";

    function kD(DD) {
      const ED = {
        wasm: "unknown",
        client: String(cD.d)
      };
      try {
        var aD;
        ED.wasm = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.sS()) && void 0 !== aD ? aD : ED.wasm
      } catch {}
      return ED
    }
    async function TD(DD) {
      if (DD.length < 2 || 31 !== DD[0] || 139 !== DD[1]) return DD;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: ED
        } = await aD.e(334).then((() => aD(43435)));
        return ED(DD)
      }
      const ED = new Blob([DD]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(ED).arrayBuffer())
    }
    async function vD(DD, ED) {
      let aD;
      try {
        aD = await DD()
      } catch (cD) {
        return {
          stage: "fetch",
          error: cD
        }
      }
      try {
        return ED(aD) ? null : {
          stage: "decode",
          error: null
        }
      } catch (cD) {
        return {
          stage: "decode",
          error: cD
        }
      }
    }

    function nD(DD, ED, cD, kD) {
      Promise.all([aD.e(107), aD.e(310), aD.e(153), aD.e(173)]).then((() => aD(42596))).then((aD => {
        let {
          reportDataLoadFailure: mD
        } = aD;
        mD(DD, ED, cD, kD)
      }), (ED => {
        console.warn(`${mD} ${DD} didn't load, and the report couldn't be sent`, cD.error, ED)
      }))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);