export const id = 105;
export const ids = [105];
export const modules = {
  10756: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      d: () => aK,
      h: () => pK,
      j: () => QK,
      m: () => WK,
      p: () => AK,
      s: () => XK
    });
    const pK = 56 == iK.j ? [0, -.55, .15] : null,
      aK = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function AK(KK) {
      return `Car Dash ${KK} Silhouette`
    }

    function XK(KK) {
      return VK(AK(KK))
    }

    function VK(KK) {
      return `INTERNAL_MESH_Dash ${KK.replace(/^Car Dash /,"")}`
    }
    const rK = 5;

    function QK(KK) {
      return `Car Dash Driver ${KK}`
    }

    function WK(KK) {
      return VK(QK(KK))
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);