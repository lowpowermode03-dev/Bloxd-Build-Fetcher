export const id = 353;
export const ids = [353];
export const modules = {
  44543: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      blankPhotoCode: () => Gi,
      reportBlankPhoto: () => Ii
    });
    var ei = Ui(2396),
      Ri = Ui(1609),
      Wi = Ui(121),
      mi = Ui(978),
      li = Ui(7164);

    function Gi(ii, ui, Ui, ei, Ri) {
      return `${ii}-${ui}-${null===Ui?"noloss":Ui>=ei?"loss_photo":`loss_${(0,li.f)(ei-Ui)}`}-${Ri}`
    }

    function Ii(ii, ui, Ui, li) {
      var Ii, vi;
      const Si = (0, Wi.getOperatingSystem)(),
        Pi = "ios" === Si ? `ios_${(0,mi.e)()}` : Si,
        Di = Gi(null !== (Ii = null === (vi = (0, Ri.jb)().gameRender()) || void 0 === vi ? void 0 : vi.renderer) && void 0 !== Ii ? Ii : "unknown", Pi, li, Ui, ui);
      (0, ei.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ii} times on ${(0,Wi.getBrowserName)()}, then ${ui}`), Di)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);