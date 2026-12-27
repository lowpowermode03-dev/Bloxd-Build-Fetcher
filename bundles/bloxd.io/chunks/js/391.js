export const id = 391;
export const ids = [391];
export const modules = {
  55866: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return Math.floor(ZZ / 8)
    }

    function sZ(ZZ) {
      return 1 << ZZ % 8
    }
    QZ.d(fZ, {
      OptimizeIndices: () => pZ
    });
    class GZ {
      constructor(ZZ) {
        this.size = ZZ, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ZZ) {
        if (ZZ >= this.size) throw new RangeError("Bit index out of range");
        const fZ = aZ(ZZ),
          QZ = sZ(ZZ);
        return 0 !== (this._byteArray[fZ] & QZ)
      }
      set(ZZ, fZ) {
        if (ZZ >= this.size) throw new RangeError("Bit index out of range");
        const QZ = aZ(ZZ),
          GZ = sZ(ZZ);
        fZ ? this._byteArray[QZ] |= GZ : this._byteArray[QZ] &= ~GZ
      }
    }

    function pZ(ZZ) {
      const fZ = [],
        QZ = ZZ.length / 3;
      for (let GZ = 0; GZ < QZ; GZ++) fZ.push([ZZ[3 * GZ], ZZ[3 * GZ + 1], ZZ[3 * GZ + 2]]);
      const aZ = new Map;
      for (let GZ = 0; GZ < fZ.length; GZ++) {
        const ZZ = fZ[GZ];
        for (const fZ of ZZ) {
          let ZZ = aZ.get(fZ);
          ZZ || aZ.set(fZ, ZZ = []), ZZ.push(GZ)
        }
      }
      const sZ = new GZ(QZ),
        pZ = [],
        yZ = ZZ => {
          const QZ = [ZZ];
          for (; QZ.length > 0;) {
            const ZZ = QZ.pop();
            if (!sZ.get(ZZ)) {
              sZ.set(ZZ, !0), pZ.push(fZ[ZZ]);
              for (const GZ of fZ[ZZ]) {
                const ZZ = aZ.get(GZ);
                if (!ZZ) return;
                for (const fZ of ZZ) sZ.get(fZ) || QZ.push(fZ)
              }
            }
          }
        };
      for (let GZ = 0; GZ < QZ; GZ++) sZ.get(GZ) || yZ(GZ);
      let rZ = 0;
      for (const GZ of pZ) ZZ[rZ++] = GZ[0], ZZ[rZ++] = GZ[1], ZZ[rZ++] = GZ[2]
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);