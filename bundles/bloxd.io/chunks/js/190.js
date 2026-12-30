export const id = 190;
export const ids = [190];
export const modules = {
  10845: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => Uw,
      D: () => Tw,
      H: () => iw,
      L: () => Vw,
      P: () => Pw,
      T: () => yw,
      X: () => aw,
      Y: () => Ew,
      c: () => nw,
      e: () => Dw,
      g: () => fw,
      i: () => Yw,
      l: () => Nw,
      o: () => Mw,
      r: () => tw,
      t: () => pw,
      u: () => Iw,
      w: () => Jw
    });
    var sw = xw(161),
      Kw = xw(149),
      ow = xw(456),
      vw = xw(10802),
      Ow = xw(122),
      Ww = xw(125),
      Sw = xw(10790),
      Cw = xw(10769),
      Hw = xw(10784);
    const bw = {
        win: "matchHistory:win",
        loss: "matchHistory:loss",
        draw: "matchHistory:draw"
      },
      mw = {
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

    function Dw(ww) {
      const dw = null === ww.team ? void 0 : (0, sw.gb)(ww.team),
        xw = void 0 === dw ? null : (0, Hw.d)(dw);
      return {
        result: ww.result,
        resultKey: null === ww.result ? null : bw[ww.result],
        teamColour: xw,
        teamName: null === xw ? null : ww.team,
        place: ww.left ? null : ww.place,
        kd: (ow = ww.kills, vw = ww.deaths, null === ow || null === vw ? null : {
          kills: ow,
          deaths: vw,
          ratio: 0 === vw ? 0 === ow ? "0.00" : null : (ow / vw).toFixed(2)
        }),
        stats: ww.stats.flatMap((ww => {
          const dw = (0, Kw.e)(mw, ww.key);
          return void 0 === dw ? [] : [{
            key: ww.key,
            value: ww.value,
            ...dw
          }]
        })),
        award: ww.award,
        potg: null !== ww.potgEntityId,
        saved: ww.saved,
        left: ww.left
      };
      var ow, vw
    }

    function Yw(ww) {
      return Array.isArray(null === ww || void 0 === ww ? void 0 : ww.entries)
    }

    function tw(ww) {
      const dw = ww,
        xw = null === dw || void 0 === dw ? void 0 : dw.report;
      return void 0 !== (null === dw || void 0 === dw ? void 0 : dw.potg) && [null === xw || void 0 === xw ? void 0 : xw.players, null === xw || void 0 === xw ? void 0 : xw.winnerIndices, null === xw || void 0 === xw ? void 0 : xw.svpIndices, null === xw || void 0 === xw ? void 0 : xw.columns, null === xw || void 0 === xw ? void 0 : xw.advanced].every((ww => Array.isArray(ww)))
    }

    function Mw(ww) {
      return ww instanceof ow.d && 435 === ww.httpCode && (0, vw.i)(ww.responseBody)
    }

    function nw(ww) {
      const dw = Math.max(0, Math.round(ww / 1e3)),
        xw = Math.floor(dw / 3600),
        sw = Math.floor(dw % 3600 / 60),
        Kw = String(dw % 60).padStart(2, "0");
      return xw > 0 ? `${xw}:${String(sw).padStart(2,"0")}:${Kw}` : `${sw}:${Kw}`
    }

    function Vw(ww, dw, xw) {
      return (0, sw.X)(ww, dw, xw)
    }

    function Iw(ww) {
      var dw, xw;
      const sw = Ww.c,
        ow = null !== (dw = (0, Kw.e)(sw, ww)) && void 0 !== dw ? dw : (0, Kw.e)(sw, ww.split("_")[0]);
      return null !== (xw = null === ow || void 0 === ow ? void 0 : ow.title) && void 0 !== xw ? xw : null
    }

    function Nw(ww, dw, xw) {
      return !dw && ww + vw.f < xw
    }

    function Pw(ww, dw) {
      return null !== dw && void 0 !== dw ? dw : ww
    }

    function yw(ww, dw, xw) {
      var sw;
      const Kw = null !== (sw = xw.saved.get(ww)) && void 0 !== sw ? sw : dw;
      return null !== Kw && xw.removed.has(Kw) ? null : Kw
    }

    function Ew(ww, dw) {
      const xw = yw(ww.key, ww.savedKey, dw),
        sw = null !== xw;
      return sw === ww.saved && xw === ww.savedKey ? ww : {
        ...ww,
        saved: sw,
        savedKey: xw
      }
    }

    function fw(ww) {
      var dw;
      const xw = null === ww.viewerIndex || ww.viewerIndex === ww.ownerIndex ? void 0 : ww.report.players[ww.viewerIndex];
      return (0, Cw.g)(ww.report, Jw(ww), null !== (dw = null === xw || void 0 === xw ? void 0 : xw.id) && void 0 !== dw ? dw : null)
    }

    function Jw(ww) {
      var dw, xw;
      return null === ww.ownerIndex ? null : null !== (dw = null === (xw = ww.report.players[ww.ownerIndex]) || void 0 === xw ? void 0 : xw.id) && void 0 !== dw ? dw : null
    }

    function pw(ww) {
      return null !== ww.potg && null !== ww.potg.playerIndex && ww.potg.playerIndex === ww.viewerIndex
    }

    function Tw(ww) {
      var dw, xw, sw, Kw;
      const ow = null !== (dw = null === (xw = ww.potg) || void 0 === xw ? void 0 : xw.playerIndex) && void 0 !== dw ? dw : null;
      return null === ow ? null : null !== (sw = null === (Kw = ww.report.players[ow]) || void 0 === Kw ? void 0 : Kw.name) && void 0 !== sw ? sw : null
    }

    function Uw(ww) {
      var dw;
      return null === ww.potg ? null : null !== (dw = Reflect.get(ww.potg, "entityId")) && void 0 !== dw ? dw : null
    }

    function iw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
        from: "start",
        followEntityId: null
      };
      return (0, Sw.c)((0, Ow.c)(dw), (0, Sw.i)(ww, xw))
    }

    function aw(ww) {
      return void 0 === ww.highlights || !0 === ww.savedMatchesHidden ? null : ww.highlights
    }
  },
  10877: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Yw,
      g: () => tw
    });
    var sw = xw(66),
      Kw = xw(3943),
      ow = xw(10853),
      vw = xw(2100),
      Ow = xw(10845),
      Ww = xw(10856);
    const Sw = {
      save: ow.l,
      remove: ow.i
    };

    function Cw(ww) {
      const dw = new Error(`Social answered with no ${ww}`);
      return console.error(dw), dw
    }

    function Hw() {
      return Promise.reject(new Error("No sample data in player builds"))
    }
    const bw = [];

    function mw(ww) {
      return "ok" in ww && ww.ok && bw.unshift(ww.clip), ww
    }
    const Dw = {
      save: ww => Hw().then((dw => dw.labMatchSaver().save(ww))).then(mw),
      remove: ww => Hw().then((dw => dw.labMatchSaver().remove(ww))).then((dw => {
        const xw = bw.findIndex((dw => dw.clipId === ww));
        return dw && xw >= 0 && bw.splice(xw, 1), dw
      }))
    };

    function Yw(ww, dw, xw, sw) {
      return xw && sw ? function() {
        const ww = Date.now();
        let dw = null;
        const xw = () => (dw ??= Hw().then((dw => dw.labMatchHistorySource("matches", ww))), dw);
        return {
          getPage: (ww, dw) => xw().then((xw => xw.getPage(ww, dw))),
          getReport: ww => xw().then((dw => dw.getReport(ww))),
          saver: Dw
        }
      }() : function(ww, dw, xw) {
        return {
          async getPage(xw, sw) {
            const Kw = await vw.d.getMatchHistory(ww, dw, xw, sw);
            if (!(0, Ow.i)(Kw)) throw Cw("match history page");
            return Kw
          },
          async getReport(sw) {
            const Kw = await vw.d.getMatchReport(ww, sw, xw ? null : dw);
            if (!(0, Ow.r)(Kw)) throw Cw("match report");
            return Kw
          },
          saver: xw && (0, Ww.b)(ww.type) ? Sw : null
        }
      }(ww, dw, xw)
    }

    function tw(ww, dw) {
      const xw = (0, Kw.d)("matchHistory") && ww,
        [vw, Ow] = (0, sw.useState)(null),
        Ww = (0, ow.o)().version;
      return (0, sw.useEffect)((() => {
        if (!xw) return;
        let ww = !1;
        return Hw().then((dw => {
          ww || Ow([...bw, ...dw.labSavedClips(Date.now())])
        }), (ww => {
          console.warn("Failed to load sample saved matches", ww)
        })), () => {
          ww = !0
        }
      }), [xw, Ww]), xw ? {
        clips: vw,
        saver: Dw,
        sample: xw
      } : {
        clips: dw,
        saver: ww ? Sw : null,
        sample: xw
      }
    }
  },
  10856: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      c: () => ow
    });
    var sw = xw(1232);

    function Kw(ww) {
      return null !== ww && ww !== sw.d.ANONYMOUS
    }

    function ow(ww) {
      switch (ww) {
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
  10853: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      e: () => Hw,
      i: () => Ww,
      l: () => Ow,
      o: () => bw
    });
    var sw = xw(2100),
      Kw = xw(1481),
      ow = xw(66),
      vw = xw(1691);
    async function Ow(ww) {
      try {
        return await sw.d.saveMatchHighlight(await Kw.userContextManager.getCurrentUserContext(), ww)
      } catch (dw) {
        return console.warn("Couldn't save the match", dw), {
          error: "failed"
        }
      }
    }
    async function Ww(ww) {
      try {
        return await sw.d.removeMatchHighlight(await Kw.userContextManager.getCurrentUserContext(), ww), !0
      } catch (dw) {
        return console.warn("Couldn't remove the saved match", dw), !1
      }
    }
    const Sw = new class {
      constructor(ww) {
        this.value = ww, this.listeners = new vw.e
      }
      get() {
        return this.value
      }
      set(ww) {
        this.value = ww, this.listeners.forEach((ww => {
          ww()
        }))
      }
      subscribe(ww) {
        return this.listeners.add(ww)
      }
    }({
      saved: new Map,
      removed: new Set,
      version: 0
    });

    function Cw(ww, dw) {
      const {
        saved: xw,
        removed: sw,
        version: Kw
      } = Sw.get(), ow = new Set(sw);
      ow.delete(dw), Sw.set({
        saved: new Map(xw).set(ww, dw),
        removed: ow,
        version: Kw + 1
      })
    }

    function Hw(ww) {
      const {
        saved: dw,
        removed: xw,
        version: sw
      } = Sw.get();
      Sw.set({
        saved: dw,
        removed: new Set(xw).add(ww),
        version: sw + 1
      })
    }

    function bw() {
      return function(ww) {
        const [dw, xw] = (0, ow.useState)((() => ww.get()));
        return (0, ow.useEffect)((() => {
          const dw = () => {
            xw((() => ww.get()))
          };
          return dw(), ww.subscribe(dw)
        }), [ww]), dw
      }(Sw)
    }
  },
  10865: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw,
      h: () => sw
    });
    const sw = 3,
      Kw = 20
  },
  10751: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);