export const id = 380;
export const ids = [380];
export const modules = {
  56193: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      _IESTextureLoader: () => sU
    });
    var EU = aU(44477);

    function cU(UU) {
      return UU.split(" ").filter((UU => "" !== UU)).map((UU => parseFloat(UU)))
    }

    function XU(UU, pU, aU) {
      for (; aU.length !== pU;) {
        const pU = cU(UU.lines[UU.index++]);
        aU.push(...pU)
      }
    }

    function dU(UU, pU, aU) {
      let cU = 0,
        XU = 0,
        dU = 0,
        HU = 0,
        sU = 0,
        hU = 0;
      for (let EU = 0; EU < UU.numberOfHorizontalAngles - 1; EU++)
        if (aU < UU.horizontalAngles[EU + 1] || EU === UU.numberOfHorizontalAngles - 2) {
          XU = EU, dU = UU.horizontalAngles[EU], HU = UU.horizontalAngles[EU + 1];
          break
        } for (let EU = 0; EU < UU.numberOfVerticalAngles - 1; EU++)
        if (pU < UU.verticalAngles[EU + 1] || EU === UU.numberOfVerticalAngles - 2) {
          cU = EU, sU = UU.verticalAngles[EU], hU = UU.verticalAngles[EU + 1];
          break
        } const DU = HU - dU,
        vU = hU - sU;
      if (0 === vU) return 0;
      const AU = 0 === DU ? 0 : (aU - dU) / DU,
        nU = (pU - sU) / vU,
        MU = 0 === DU ? XU : XU + 1,
        KU = (0, EU.l)(UU.candelaValues[XU][cU], UU.candelaValues[MU][cU], AU),
        VU = (0, EU.l)(UU.candelaValues[XU][cU + 1], UU.candelaValues[MU][cU + 1], AU);
      return (0, EU.l)(KU, VU, nU)
    }

    function HU(UU) {
      const pU = {
          lines: new TextDecoder("utf-8").decode(UU).split("\n"),
          index: 0
        },
        aU = {
          version: pU.lines[0],
          candelaValues: [],
          horizontalAngles: [],
          verticalAngles: [],
          numberOfHorizontalAngles: 0,
          numberOfVerticalAngles: 0
        };
      for (pU.index = 1; pU.lines.length > 0 && !pU.lines[pU.index].includes("TILT=");) pU.index++;
      pU.lines[pU.index].includes("INCLUDE"), pU.index++;
      const EU = cU(pU.lines[pU.index++]);
      aU.numberOfLights = EU[0], aU.lumensPerLamp = EU[1], aU.numberOfVerticalAngles = EU[3], aU.numberOfHorizontalAngles = EU[4], aU.photometricType = EU[5], aU.unitsType = EU[6], aU.width = EU[7], aU.length = EU[8], aU.height = EU[9], pU.index++;
      for (let cU = 0; cU < aU.numberOfHorizontalAngles; cU++) aU.candelaValues[cU] = [];
      XU(pU, aU.numberOfVerticalAngles, aU.verticalAngles), XU(pU, aU.numberOfHorizontalAngles, aU.horizontalAngles);
      for (let cU = 0; cU < aU.numberOfHorizontalAngles; cU++) XU(pU, aU.numberOfVerticalAngles, aU.candelaValues[cU]);
      let HU = -1;
      for (let cU = 0; cU < aU.numberOfHorizontalAngles; cU++)
        for (let UU = 0; UU < aU.numberOfVerticalAngles; UU++) HU = Math.max(HU, aU.candelaValues[cU][UU]);
      if (HU > 0)
        for (let cU = 0; cU < aU.numberOfHorizontalAngles; cU++)
          for (let UU = 0; UU < aU.numberOfVerticalAngles; UU++) aU.candelaValues[cU][UU] /= HU;
      const sU = 180,
        hU = 360,
        DU = new Float32Array(64800),
        vU = aU.horizontalAngles[0],
        AU = aU.horizontalAngles[aU.numberOfHorizontalAngles - 1];
      for (let cU = 0; cU < 64800; cU++) {
        let UU = cU % hU;
        const pU = Math.floor(cU / hU);
        AU - vU !== 0 && (UU < vU || UU >= AU) && (UU %= 2 * AU, UU > AU && (UU = 2 * AU - UU)), DU[pU + UU * sU] = dU(aU, pU, UU)
      }
      return {
        width: 180,
        height: 1,
        data: DU
      }
    }
    class sU {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(UU, pU, aU) {
        const EU = HU(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength));
        aU(EU.width, EU.height, !!pU.useMipMaps, !1, (() => {
          const UU = pU.KV();
          pU.type = 1, pU.format = 6, pU._gammaSpace = !1, UU._uploadDataToTextureDirectly(pU, EU.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);