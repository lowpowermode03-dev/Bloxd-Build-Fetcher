export const id = 23;
export const ids = [23];
export const modules = {
  66531: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => dm
    });
    const dm = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);