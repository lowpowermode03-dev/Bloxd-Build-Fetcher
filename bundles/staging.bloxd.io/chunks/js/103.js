export const id = 103;
export const ids = [103];
export const modules = {
  9958: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      h: () => iV,
      j: () => kV,
      l: () => IV,
      p: () => dV,
      s: () => lV,
      t: () => fV
    });
    const kV = 54 == FV.j ? [0, -.55, .15] : null,
      iV = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function lV(VV) {
      return `Car Dash ${VV} Silhouette`
    }

    function fV(VV) {
      return KV(lV(VV))
    }

    function KV(VV) {
      return `INTERNAL_MESH_Dash ${VV.replace(/^Car Dash /,"")}`
    }
    const yV = 5;

    function IV(VV) {
      return `Car Dash Driver ${VV}`
    }

    function dV(VV) {
      return KV(IV(VV))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);