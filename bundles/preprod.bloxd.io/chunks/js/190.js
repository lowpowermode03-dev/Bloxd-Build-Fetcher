export const id = 190;
export const ids = [190];
export const modules = {
  10738: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Ih,
      B: () => dh,
      D: () => Jh,
      F: () => mh,
      H: () => Ch,
      K: () => ih,
      L: () => Sh,
      O: () => Yh,
      c: () => Kh,
      f: () => Hh,
      j: () => Qh,
      l: () => th,
      m: () => lh,
      o: () => Xh,
      p: () => fh,
      t: () => ph,
      u: () => wh,
      w: () => Lh
    });
    var xh = Bh(133),
      Vh = Bh(119),
      kh = Bh(395),
      Oh = Bh(10690),
      vh = Bh(101),
      Zh = Bh(104),
      Rh = Bh(10686),
      nh = Bh(10657),
      oh = Bh(10673);
    const Wh = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      Th = {
        finalKills: {
          icon: "skull",
          labelKey: "postMatch:finalKills",
          shortLabelKey: "matchHistory:finalsShort"
        },
        bedKills: {
          icon: "bed",
          labelKey: "postMatch:bedsBroken",
          shortLabelKey: "matchHistory:bedsShort"
        }
      };

    function Hh(hh) {
      const bh = null === hh.team ? void 0 : (0, xh.db)(hh.team),
        Bh = void 0 === bh ? null : (0, oh.e)(bh);
      return {
        result: hh.result,
        resultKey: null === hh.result ? null : Wh[hh.result],
        teamColour: Bh,
        teamName: null === Bh ? null : hh.team,
        place: hh.left ? null : hh.place,
        kd: (kh = hh.kills, Oh = hh.deaths, null === kh || null === Oh ? null : {
          kills: kh,
          deaths: Oh,
          ratio: 0 === Oh ? 0 === kh ? "0.00" : null : (kh / Oh).toFixed(2)
        }),
        stats: hh.stats.flatMap((hh => {
          const bh = (0, Vh.c)(Th, hh.key);
          return void 0 === bh ? [] : [{
            key: hh.key,
            value: hh.value,
            ...bh
          }]
        })),
        award: hh.award,
        potg: null !== hh.potgEntityId,
        saved: hh.saved,
        left: hh.left
      };
      var kh, Oh
    }

    function th(hh) {
      return Array.isArray(null === hh || void 0 === hh ? void 0 : hh.entries)
    }

    function fh(hh) {
      const bh = hh,
        Bh = null === bh || void 0 === bh ? void 0 : bh.report;
      return void 0 !== (null === bh || void 0 === bh ? void 0 : bh.potg) && [null === Bh || void 0 === Bh ? void 0 : Bh.players, null === Bh || void 0 === Bh ? void 0 : Bh.winnerIndices, null === Bh || void 0 === Bh ? void 0 : Bh.svpIndices, null === Bh || void 0 === Bh ? void 0 : Bh.columns, null === Bh || void 0 === Bh ? void 0 : Bh.advanced].every((hh => Array.isArray(hh)))
    }

    function Xh(hh) {
      return hh instanceof kh.d && 435 === hh.httpCode && (0, Oh.j)(hh.responseBody)
    }

    function Kh(hh) {
      const bh = Math.max(0, Math.round(hh / 1e3)),
        Bh = Math.floor(bh / 3600),
        xh = Math.floor(bh % 3600 / 60),
        Vh = String(bh % 60).padStart(2, "0");
      return Bh > 0 ? `${Bh}:${String(xh).padStart(2,"0")}:${Vh}` : `${xh}:${Vh}`
    }

    function mh(hh, bh, Bh) {
      return (0, xh.R)(hh, bh, Bh)
    }

    function wh(hh) {
      var bh, Bh;
      const xh = Zh.e,
        kh = null !== (bh = (0, Vh.c)(xh, hh)) && void 0 !== bh ? bh : (0, Vh.c)(xh, hh.split("_")[0]);
      return null !== (Bh = null === kh || void 0 === kh ? void 0 : kh.title) && void 0 !== Bh ? Bh : null
    }

    function lh(hh, bh, Bh) {
      return !bh && hh + Oh.g < Bh
    }

    function Ch(hh, bh) {
      return null !== bh && void 0 !== bh ? bh : hh
    }

    function ih(hh, bh, Bh) {
      var xh;
      const Vh = null !== (xh = Bh.saved.get(hh)) && void 0 !== xh ? xh : bh;
      return null !== Vh && Bh.removed.has(Vh) ? null : Vh
    }

    function Yh(hh, bh) {
      const Bh = ih(hh.key, hh.savedKey, bh),
        xh = null !== Bh;
      return xh === hh.saved && Bh === hh.savedKey ? hh : {
        ...hh,
        saved: xh,
        savedKey: Bh
      }
    }

    function Qh(hh) {
      var bh;
      const Bh = null === hh.viewerIndex || hh.viewerIndex === hh.ownerIndex ? void 0 : hh.report.players[hh.viewerIndex];
      return (0, nh.i)(hh.report, Lh(hh), null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.id) && void 0 !== bh ? bh : null)
    }

    function Lh(hh) {
      var bh, Bh;
      return null === hh.ownerIndex ? null : null !== (bh = null === (Bh = hh.report.players[hh.ownerIndex]) || void 0 === Bh ? void 0 : Bh.id) && void 0 !== bh ? bh : null
    }

    function ph(hh) {
      return null !== hh.potg && null !== hh.potg.playerIndex && hh.potg.playerIndex === hh.viewerIndex
    }

    function dh(hh) {
      var bh, Bh, xh, Vh;
      const kh = null !== (bh = null === (Bh = hh.potg) || void 0 === Bh ? void 0 : Bh.playerIndex) && void 0 !== bh ? bh : null;
      return null === kh ? null : null !== (xh = null === (Vh = hh.report.players[kh]) || void 0 === Vh ? void 0 : Vh.name) && void 0 !== xh ? xh : null
    }

    function Ih(hh) {
      var bh;
      return null === hh.potg ? null : null !== (bh = Reflect.get(hh.potg, "entityId")) && void 0 !== bh ? bh : null
    }

    function Jh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
        from: "start",
        followEntityId: null
      };
      return (0, Rh.e)((0, vh.d)(bh), (0, Rh.l)(hh, Bh))
    }

    function Sh(hh) {
      return void 0 === hh.highlights || !0 === hh.savedMatchesHidden ? null : hh.highlights
    }
  },
  10773: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => th,
      e: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(3800),
      kh = Bh(10744),
      Oh = Bh(1965),
      vh = Bh(10738),
      Zh = Bh(10750);
    const Rh = {
      save: kh.j,
      remove: kh.g
    };

    function nh(hh) {
      const bh = new Error(`Social answered with no ${hh}`);
      return console.error(bh), bh
    }

    function oh() {
      return Promise.reject(new Error("No sample data in player builds"))
    }
    const Wh = [];

    function Th(hh) {
      return "ok" in hh && hh.ok && Wh.unshift(hh.clip), hh
    }
    const Hh = {
      save: hh => oh().then((bh => bh.labMatchSaver().save(hh))).then(Th),
      remove: hh => oh().then((bh => bh.labMatchSaver().remove(hh))).then((bh => {
        const Bh = Wh.findIndex((bh => bh.clipId === hh));
        return bh && Bh >= 0 && Wh.splice(Bh, 1), bh
      }))
    };

    function th(hh, bh, Bh, xh) {
      return Bh && xh ? function() {
        const hh = Date.now();
        let bh = null;
        const Bh = () => (bh ??= oh().then((bh => bh.labMatchHistorySource("matches", hh))), bh);
        return {
          getPage: (hh, bh) => Bh().then((Bh => Bh.getPage(hh, bh))),
          getReport: hh => Bh().then((bh => bh.getReport(hh))),
          saver: Hh
        }
      }() : function(hh, bh, Bh) {
        return {
          async getPage(Bh, xh) {
            const Vh = await Oh.c.getMatchHistory(hh, bh, Bh, xh);
            if (!(0, vh.l)(Vh)) throw nh("match history page");
            return Vh
          },
          async getReport(xh) {
            const Vh = await Oh.c.getMatchReport(hh, xh, Bh ? null : bh);
            if (!(0, vh.p)(Vh)) throw nh("match report");
            return Vh
          },
          saver: Bh && (0, Zh.e)(hh.type) ? Rh : null
        }
      }(hh, bh, Bh)
    }

    function fh(hh, bh) {
      const Bh = (0, Vh.d)("matchHistory") && hh,
        [Oh, vh] = (0, xh.useState)(null),
        Zh = (0, kh.n)().version;
      return (0, xh.useEffect)((() => {
        if (!Bh) return;
        let hh = !1;
        return oh().then((bh => {
          hh || vh([...Wh, ...bh.labSavedClips(Date.now())])
        }), (hh => {
          console.warn("Failed to load sample saved matches", hh)
        })), () => {
          hh = !0
        }
      }), [Bh, Zh]), Bh ? {
        clips: Oh,
        saver: Hh,
        sample: Bh
      } : {
        clips: bh,
        saver: hh ? Rh : null,
        sample: Bh
      }
    }
  },
  10750: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      g: () => kh
    });
    var xh = Bh(1167);

    function Vh(hh) {
      return null !== hh && hh !== xh.c.ANONYMOUS
    }

    function kh(hh) {
      switch (hh) {
        case "saved":
          return {
            saved: !0, disabled: !0, loading: !1, note: null
          };
        case "saving":
          return {
            saved: !1, disabled: !1, loading: !0, note: null
          };
        case "full":
          return {
            saved: !1, disabled: !1, loading: !1, note: {
              key: "matchHistory:savedFull"
            }
          };
        case "notKept":
          return {
            saved: !1, disabled: !0, loading: !1, note: {
              key: "matchHistory:saveNotKept"
            }
          };
        case "dailyLimit":
          return {
            saved: !1, disabled: !0, loading: !1, note: {
              key: "matchHistory:saveDailyLimit"
            }
          };
        case "failed":
          return {
            saved: !1, disabled: !1, loading: !1, note: {
              key: "matchHistory:saveFailed"
            }
          };
        case "idle":
          return {
            saved: !1, disabled: !1, loading: !1, note: null
          }
      }
    }
  },
  10744: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => nh,
      e: () => oh,
      g: () => Zh,
      j: () => vh,
      n: () => Wh
    });
    var xh = Bh(1965),
      Vh = Bh(1391),
      kh = Bh(52),
      Oh = Bh(1587);
    async function vh(hh) {
      try {
        return await xh.c.saveMatchHighlight(await Vh.userContextManager.getCurrentUserContext(), hh)
      } catch (bh) {
        return console.warn("Couldn't save the match", bh), {
          error: "failed"
        }
      }
    }
    async function Zh(hh) {
      try {
        return await xh.c.removeMatchHighlight(await Vh.userContextManager.getCurrentUserContext(), hh), !0
      } catch (bh) {
        return console.warn("Couldn't remove the saved match", bh), !1
      }
    }
    const Rh = new class {
      constructor(hh) {
        this.value = hh, this.listeners = new Oh.b
      }
      get() {
        return this.value
      }
      set(hh) {
        this.value = hh, this.listeners.forEach((hh => {
          hh()
        }))
      }
      subscribe(hh) {
        return this.listeners.add(hh)
      }
    }({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function nh(hh, bh) {
      const {
        saved: Bh,
        removed: xh,
        version: Vh
      } = Rh.get(), kh = new Set(xh);
      kh.delete(bh), Rh.set({
        saved: new Map(Bh).set(hh, bh),
        removed: kh,
        version: Vh + 1
      })
    }

    function oh(hh) {
      const {
        saved: bh,
        removed: Bh,
        version: xh
      } = Rh.get();
      Rh.set({
        saved: bh,
        removed: new Set(Bh).add(hh),
        version: xh + 1
      })
    }

    function Wh() {
      return function(hh) {
        const [bh, Bh] = (0, kh.useState)((() => hh.get()));
        return (0, kh.useEffect)((() => {
          const bh = () => {
            Bh((() => hh.get()))
          };
          return bh(), hh.subscribe(bh)
        }), [hh]), bh
      }(Rh)
    }
  },
  10764: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      e: () => xh
    });
    const xh = 3,
      Vh = 20
  },
  10645: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);