export const id = 104;
export const ids = [104];
export const modules = {
  10168: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      f: () => Ri,
      j: () => ei,
      k: () => Ii,
      o: () => vi,
      s: () => Wi,
      v: () => mi
    });
    const ei = 55 == Ui.j ? [0, -.55, .15] : null,
      Ri = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];

    function Wi(ii) {
      return `Car Dash ${ii} Silhouette`
    }

    function mi(ii) {
      return li(Wi(ii))
    }

    function li(ii) {
      return `INTERNAL_MESH_Dash ${ii.replace(/^Car Dash /,"")}`
    }
    const Gi = 5;

    function Ii(ii) {
      return `Car Dash Driver ${ii}`
    }

    function vi(ii) {
      return li(Ii(ii))
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);