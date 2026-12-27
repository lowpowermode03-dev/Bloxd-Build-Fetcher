export const id = 372;
export const ids = [372];
export const modules = {
  55523: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      _IESTextureLoader: () => yZ
    });
    var aZ = QZ(43990);

    function sZ(ZZ) {
      return ZZ.split(" ").filter((ZZ => "" !== ZZ)).map((ZZ => parseFloat(ZZ)))
    }

    function GZ(ZZ, fZ, QZ) {
      for (; QZ.length !== fZ;) {
        const fZ = sZ(ZZ.lines[ZZ.index++]);
        QZ.push(...fZ)
      }
    }

    function pZ(ZZ, fZ, QZ) {
      let sZ = 0,
        GZ = 0,
        pZ = 0,
        yZ = 0,
        rZ = 0,
        NZ = 0;
      for (let aZ = 0; aZ < ZZ.numberOfHorizontalAngles - 1; aZ++)
        if (QZ < ZZ.horizontalAngles[aZ + 1] || aZ === ZZ.numberOfHorizontalAngles - 2) {
          GZ = aZ, pZ = ZZ.horizontalAngles[aZ], yZ = ZZ.horizontalAngles[aZ + 1];
          break
        } for (let aZ = 0; aZ < ZZ.numberOfVerticalAngles - 1; aZ++)
        if (fZ < ZZ.verticalAngles[aZ + 1] || aZ === ZZ.numberOfVerticalAngles - 2) {
          sZ = aZ, rZ = ZZ.verticalAngles[aZ], NZ = ZZ.verticalAngles[aZ + 1];
          break
        } const gZ = yZ - pZ,
        IZ = NZ - rZ;
      if (0 === IZ) return 0;
      const CZ = 0 === gZ ? 0 : (QZ - pZ) / gZ,
        KZ = (fZ - rZ) / IZ,
        vZ = 0 === gZ ? GZ : GZ + 1,
        uZ = (0, aZ.g)(ZZ.candelaValues[GZ][sZ], ZZ.candelaValues[vZ][sZ], CZ),
        qZ = (0, aZ.g)(ZZ.candelaValues[GZ][sZ + 1], ZZ.candelaValues[vZ][sZ + 1], CZ);
      return (0, aZ.g)(uZ, qZ, KZ)
    }
    class yZ {
      constructor() {
        this.supportCascades = !1
      }
      loadCubeData() {
        throw ".ies not supported in Cube."
      }
      loadData(ZZ, fZ, QZ) {
        const aZ = function(ZZ) {
          const fZ = {
              lines: new TextDecoder("utf-8").decode(ZZ).split("\n"),
              index: 0
            },
            QZ = {
              version: fZ.lines[0],
              candelaValues: [],
              horizontalAngles: [],
              verticalAngles: [],
              numberOfHorizontalAngles: 0,
              numberOfVerticalAngles: 0
            };
          for (fZ.index = 1; fZ.lines.length > 0 && !fZ.lines[fZ.index].includes("TILT=");) fZ.index++;
          fZ.lines[fZ.index].includes("INCLUDE"), fZ.index++;
          const aZ = sZ(fZ.lines[fZ.index++]);
          QZ.numberOfLights = aZ[0], QZ.lumensPerLamp = aZ[1], QZ.numberOfVerticalAngles = aZ[3], QZ.numberOfHorizontalAngles = aZ[4], QZ.photometricType = aZ[5], QZ.unitsType = aZ[6], QZ.width = aZ[7], QZ.length = aZ[8], QZ.height = aZ[9], fZ.index++;
          for (let sZ = 0; sZ < QZ.numberOfHorizontalAngles; sZ++) QZ.candelaValues[sZ] = [];
          GZ(fZ, QZ.numberOfVerticalAngles, QZ.verticalAngles), GZ(fZ, QZ.numberOfHorizontalAngles, QZ.horizontalAngles);
          for (let sZ = 0; sZ < QZ.numberOfHorizontalAngles; sZ++) GZ(fZ, QZ.numberOfVerticalAngles, QZ.candelaValues[sZ]);
          let yZ = -1;
          for (let sZ = 0; sZ < QZ.numberOfHorizontalAngles; sZ++)
            for (let ZZ = 0; ZZ < QZ.numberOfVerticalAngles; ZZ++) yZ = Math.max(yZ, QZ.candelaValues[sZ][ZZ]);
          if (yZ > 0)
            for (let sZ = 0; sZ < QZ.numberOfHorizontalAngles; sZ++)
              for (let ZZ = 0; ZZ < QZ.numberOfVerticalAngles; ZZ++) QZ.candelaValues[sZ][ZZ] /= yZ;
          const rZ = 180,
            NZ = 360,
            gZ = new Float32Array(64800),
            IZ = QZ.horizontalAngles[0],
            CZ = QZ.horizontalAngles[QZ.numberOfHorizontalAngles - 1];
          for (let sZ = 0; sZ < 64800; sZ++) {
            let ZZ = sZ % NZ;
            const fZ = Math.floor(sZ / NZ);
            CZ - IZ !== 0 && (ZZ < IZ || ZZ >= CZ) && (ZZ %= 2 * CZ, ZZ > CZ && (ZZ = 2 * CZ - ZZ)), gZ[fZ + ZZ * rZ] = pZ(QZ, fZ, ZZ)
          }
          return {
            width: 180,
            height: 1,
            data: gZ
          }
        }(new Uint8Array(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength));
        QZ(aZ.width, aZ.height, !!fZ.useMipMaps, !1, (() => {
          const ZZ = fZ.qJ();
          fZ.type = 1, fZ.format = 6, fZ._gammaSpace = !1, ZZ._uploadDataToTextureDirectly(fZ, aZ.data)
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);