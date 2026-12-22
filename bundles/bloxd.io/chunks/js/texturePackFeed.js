export const id = 77;
export const ids = [77];
export const modules = {
  55416: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      startPageTexturePackFeed: () => ZF
    });
    var EF = yF(1484),
      VF = yF(36),
      UF = yF(55408);

    function ZF(FF, LF) {
      const yF = new UF.d({
        store: VF.f,
        warn: FF,
        oneShot: LF,
        fetchLatest: async FF => {
          const LF = await fetch(`${EF.clientSideServerUrls.texturePackUrl}/${FF}.json`, {
            cache: "reload"
          });
          if (!LF.ok) throw new Error(`fetching texture pack ${FF} answered HTTP ${LF.status}`);
          return await LF.json()
        }
      });
      return (0, UF.f)(yF), yF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);