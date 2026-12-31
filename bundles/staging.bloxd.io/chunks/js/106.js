export const id = 106;
export const ids = [106];
export const modules = {
  10782: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU,
      d: () => cU,
      f: () => EU,
      h: () => hU,
      j: () => DU,
      k: () => XU,
      m: () => dU
    });
    const EU = 56 == aU.j ? [0, -.55, .15] : null,
      cU = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function XU(UU) {
      return `Car Dash ${UU} Silhouette`
    }

    function dU(UU) {
      return HU(XU(UU))
    }

    function HU(UU) {
      return `INTERNAL_MESH_Dash ${UU.replace(/^Car Dash /,"")}`
    }
    const sU = 5;

    function hU(UU) {
      return `Car Dash Driver ${UU}`
    }

    function DU(UU) {
      return HU(hU(UU))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);