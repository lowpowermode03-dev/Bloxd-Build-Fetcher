export const id = 370;
export const ids = [370];
export const modules = {
  54845: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      _IESTextureLoader: () => KV
    });
    var kV = FV(43487);

    function iV(VV) {
      return VV.split(" ").filter((VV => "" !== VV)).map((VV => parseFloat(VV)))
    }

    function lV(VV, GV, FV) {
      for (; FV.length !== GV;) {
        const GV = iV(VV.lines[VV.index++]);
        FV.push(...GV)
      }
    }

    function fV(VV, GV, FV) {
      let iV = 0,
        lV = 0,
        fV = 0,
        KV = 0,
        yV = 0,
        IV = 0;
      for (let kV = 0; kV < VV.numberOfHorizontalAngles - 1; kV++)
        if (FV < VV.horizontalAngles[kV + 1] || kV === VV.numberOfHorizontalAngles - 2) {
          lV = kV, fV = VV.horizontalAngles[kV], KV = VV.horizontalAngles[kV + 1];
          break
        } for (let kV = 0; kV < VV.numberOfVerticalAngles - 1; kV++)
        if (GV < VV.verticalAngles[kV + 1] || kV === VV.numberOfVerticalAngles - 2) {
          iV = kV, yV = VV.verticalAngles[kV], IV = VV.verticalAngles[kV + 1];
          break
        } const dV = KV - fV,
        XV = IV - yV;
      if (0 === XV) return 0;
      const MV = 0 === dV ? 0 : (FV - fV) / dV,
        LV = (GV - yV) / XV,
        jV = 0 === dV ? lV : lV + 1,
        RV = (0, kV.i)(VV.candelaValues[lV][iV], VV.candelaValues[jV][iV], MV),
        eV = (0, kV.i)(VV.candelaValues[lV][iV + 1], VV.candelaValues[jV][iV + 1], MV);
      return (0, kV.i)(RV, eV, LV)
    }
    class KV {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(VV, GV, FV) {
        const kV = function(VV) {
          const GV = {
              lines: new TextDecoder("utf-8").decode(VV).split("\n"),
              index: 0
            },
            FV = {
              version: GV.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (GV.index = 1; GV.lines.length > 0 && !GV.lines[GV.index].includes("TILT=");) GV.index++;
          GV.lines[GV.index].includes("INCLUDE"), GV.index++;
          const kV = iV(GV.lines[GV.index++]);
          FV.numberOfLights = kV[0], FV.lumensPerLamp = kV[1], FV.numberOfVerticalAngles = kV[3], FV.numberOfHorizontalAngles = kV[4], FV.photometricType = kV[5], FV.unitsType = kV[6], FV.width = kV[7], FV.length = kV[8], FV.height = kV[9], GV.index++;
          for (let iV = 0; iV < FV.numberOfHorizontalAngles; iV++) FV.candelaValues[iV] = [];
          lV(GV, FV.numberOfVerticalAngles, FV.verticalAngles), lV(GV, FV.numberOfHorizontalAngles, FV.horizontalAngles);
          for (let iV = 0; iV < FV.numberOfHorizontalAngles; iV++) lV(GV, FV.numberOfVerticalAngles, FV.candelaValues[iV]);
          let KV = -1;
          for (let iV = 0; iV < FV.numberOfHorizontalAngles; iV++)
            for (let VV = 0; VV < FV.numberOfVerticalAngles; VV++) KV = Math.max(KV, FV.candelaValues[iV][VV]);
          if (KV > 0)
            for (let iV = 0; iV < FV.numberOfHorizontalAngles; iV++)
              for (let VV = 0; VV < FV.numberOfVerticalAngles; VV++) FV.candelaValues[iV][VV] /= KV;
          const yV = 180,
            IV = 360,
            dV = new Float32Array(64800),
            XV = FV.horizontalAngles[0],
            MV = FV.horizontalAngles[FV.numberOfHorizontalAngles - 1];
          for (let iV = 0; iV < 64800; iV++) {
            let VV = iV % IV;
            const GV = Math.floor(iV / IV);
            MV - XV !== 0 && (VV < XV || VV >= MV) && (VV %= 2 * MV, VV > MV && (VV = 2 * MV - VV)), dV[GV + VV * yV] = fV(FV, GV, VV)
          }
          return {
            width: 180,
            height: 1,
            data: dV
          }
        }(new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength));
        FV(kV.width, kV.height, !!GV.useMipMaps, !1, (() => {
          const VV = GV.JR();
          GV.type = 1, GV.format = 6, GV._gammaSpace = !1, VV._uploadDataToTextureDirectly(GV, kV.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);