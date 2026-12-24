export const id = 161;
export const ids = [161];
export const modules = {
  8353: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      g: () => Wi
    });
    var ei = Ui(1478),
      Ri = Ui(1996);
    async function Wi(ii, ui) {
      try {
        return await Ri.d.getGame(ii, ui, !0)
      } catch (Ui) {
        if ((0, Ri.f)(Ui)) throw Ui;
        return console.error("Failed to get game, asking again", Ui), await Ri.d.getGame(ii, ui, !0)
      }
    }
    async function mi(ii) {
      const ui = await fetch(`${ei.clientSideServerUrls.s3Url}/${ii}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ui.status || 403 === ui.status) return null;
      if (!ui.ok) throw new Error(`Failed to download the texture pack (${ui.status})`);
      return await ui.json()
    }
  },
  44338: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      gamePackSource: () => Ri
    });
    var ei = Ui(8353);

    function Ri(ii) {
      return {
        packKey: async ui => (await (0, ei.g)(ii, ui)).customTexturePackKey,
        fetchPack: ei.d
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);