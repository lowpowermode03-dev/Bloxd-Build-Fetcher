export const id = 25;
export const ids = [25];
export const modules = {
  66542: (mm, Hm, Um) => {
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