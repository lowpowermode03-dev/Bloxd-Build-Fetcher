export const id = 365;
export const ids = [365];
export const modules = {
  55298: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      fetchAndDecode: () => yC,
      gunzipped: () => gC,
      moduleBuild: () => cC,
      reportDataLoadFailureLater: () => kC
    });
    var IC = zC(474);
    const wC = "[bloxd-wasm-client]";

    function cC(CC) {
      const FC = {
        wasm: "unknown",
        client: String(IC.e)
      };
      try {
        var zC;
        FC.wasm = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.pM()) && void 0 !== zC ? zC : FC.wasm
      } catch {}
      return FC
    }
    async function gC(CC) {
      if (CC.length < 2 || 31 !== CC[0] || 139 !== CC[1]) return CC;
      if ("undefined" === typeof DecompressionStream) {
        const {
          ungzip: FC
        } = await zC.e(336).then((() => zC(43410)));
        return FC(CC)
      }
      const FC = new Blob([CC]).stream().pipeThrough(new DecompressionStream("gzip"));
      return new Uint8Array(await new Response(FC).arrayBuffer())
    }
    async function yC(CC, FC) {
      let zC;
      try {
        zC = await CC()
      } catch (IC) {
        return {
          stage: "fetch",
          error: IC
        }
      }
      try {
        return FC(zC) ? null : {
          stage: "decode",
          error: null
        }
      } catch (IC) {
        return {
          stage: "decode",
          error: IC
        }
      }
    }

    function kC(CC, FC, IC, cC) {
      Promise.all([zC.e(107), zC.e(311), zC.e(153), zC.e(173)]).then((() => zC(42568))).then((zC => {
        let {
          reportDataLoadFailure: wC
        } = zC;
        wC(CC, FC, IC, cC)
      }), (FC => {
        console.warn(`${wC} ${CC} didn't load, and the report couldn't be sent`, IC.error, FC)
      }))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);