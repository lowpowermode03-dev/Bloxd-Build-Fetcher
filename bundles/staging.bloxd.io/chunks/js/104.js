export const id = 104;
export const ids = [104];
export const modules = {
  10402: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      d: () => sZ,
      e: () => aZ,
      g: () => NZ,
      j: () => gZ,
      n: () => GZ,
      r: () => pZ
    });
    const aZ = 55 == QZ.j ? [0, -.55, .15] : null,
      sZ = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function GZ(ZZ) {
      return `Car Dash ${ZZ} Silhouette`
    }

    function pZ(ZZ) {
      return yZ(GZ(ZZ))
    }

    function yZ(ZZ) {
      return `INTERNAL_MESH_Dash ${ZZ.replace(/^Car Dash /,"")}`
    }
    const rZ = 5;

    function NZ(ZZ) {
      return `Car Dash Driver ${ZZ}`
    }

    function gZ(ZZ) {
      return yZ(NZ(ZZ))
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);