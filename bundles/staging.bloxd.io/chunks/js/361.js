export const id = 361;
export const ids = [361];
export const modules = {
  55226: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      fetchAndDecode: () => VK,
      gunzipped: () => XK,
      moduleBuild: () => AK,
      reportDataLoadFailureLater: () => rK
    });
    var pK = iK(432);
    const aK = "[bloxd-wasm-client]";

    function AK(KK) {
      const wK = {
        wasm: "unknown",
        client: String(pK.b)
      };
      try {
        var iK;
        wK.wasm = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.Tv()) && void 0 !== iK ? iK : wK.wasm
      } catch {}
      return wK
    }
    async function XK(KK) {
      if (KK.length < 2 || 31 !== KK[0] || 139 !== KK[1]) return KK;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: wK
        } = await iK.e(332).then((() => iK(43104)));
        return wK(KK)
      }
      const wK = new Blob([KK]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(wK).arrayBuffer())
    }
    async function VK(KK, wK) {
      let iK;
      try {
        iK = await KK()
      } catch (pK) {
        return {
          stage: "fetch",
          error: pK
        }
      }
      try {
        return wK(iK) ? null : {
          stage: "decode",
          error: null
        }
      } catch (pK) {
        return {
          stage: "decode",
          error: pK
        }
      }
    }

    function rK(KK, wK, pK, AK) {
      Promise.all([iK.e(106), iK.e(308), iK.e(152), iK.e(172)]).then((() => iK(42292))).then((iK => {
        let {
          reportDataLoadFailure: aK
        } = iK;
        aK(KK, wK, pK, AK)
      }), (wK => {
        console.warn(`${aK} ${KK} didn't load, and the report couldn't be sent`, pK.error, wK)
      }))
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);