export const id = 103;
export const ids = [103];
export const modules = {
  9905: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      e: () => hk,
      f: () => Qk,
      i: () => dk,
      k: () => Zk,
      m: () => ck,
      o: () => xk
    });
    const Qk = 54 == Gk.j ? [0, -.55, .15] : null,
      hk = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function ck(kk) {
      return `Car Dash ${kk} Silhouette`
    }

    function xk(kk) {
      return Hk(ck(kk))
    }

    function Hk(kk) {
      return `INTERNAL_MESH_Dash ${kk.replace(/^Car Dash /,"")}`
    }
    const Jk = 5;

    function dk(kk) {
      return `Car Dash Driver ${kk}`
    }

    function Zk(kk) {
      return Hk(dk(kk))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);