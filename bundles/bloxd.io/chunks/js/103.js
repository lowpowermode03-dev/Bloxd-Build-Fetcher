export const id = 103;
export const ids = [103];
export const modules = {
  9844: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      d: () => OE,
      f: () => uE,
      j: () => qE,
      n: () => CE,
      o: () => pE,
      r: () => lE
    });
    const uE = 54 == XE.j ? [0, -.55, .15] : null,
      OE = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function pE(EE) {
      return `Car Dash ${EE} Silhouette`
    }

    function lE(EE) {
      return UE(pE(EE))
    }

    function UE(EE) {
      return `INTERNAL_MESH_Dash ${EE.replace(/^Car Dash /,"")}`
    }
    const DE = 5;

    function qE(EE) {
      return `Car Dash Driver ${EE}`
    }

    function CE(EE) {
      return UE(qE(EE))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);