export const id = 78;
export const ids = [78];
export const modules = {
  55567: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      startPageTexturePackFeed: () => mi
    });
    var ei = Ui(1478),
      Ri = Ui(45),
      Wi = Ui(55557);

    function mi(ii, ui) {
      const Ui = new Wi.e({
        store: Ri.g,
        warn: ii,
        oneShot: ui,
        fetchLatest: async ii => {
          const ui = await fetch(`${ei.clientSideServerUrls.texturePackUrl}/${ii}.json`, {
            cache: "reload"
          });
          if (!ui.ok) throw new Error(`fetching texture pack ${ii} answered HTTP ${ui.status}`);
          return await ui.json()
        }
      });
      return (0, Wi.i)(Ui), Ui
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);