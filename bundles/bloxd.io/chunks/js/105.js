export const id = 105;
export const ids = [105];
export const modules = {
  10536: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww,
      e: () => Kw,
      h: () => sw,
      j: () => Sw,
      l: () => Cw,
      n: () => ow,
      q: () => vw
    });
    const sw = 56 == xw.j ? [0, -.55, .15] : null,
      Kw = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function ow(ww) {
      return `Car Dash ${ww} Silhouette`
    }

    function vw(ww) {
      return Ow(ow(ww))
    }

    function Ow(ww) {
      return `INTERNAL_MESH_Dash ${ww.replace(/^Car Dash /,"")}`
    }
    const Ww = 5;

    function Sw(ww) {
      return `Car Dash Driver ${ww}`
    }

    function Cw(ww) {
      return Ow(Sw(ww))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);