export const id = 134;
export const ids = [134];
export const modules = {
  7758: (II, LI, eI) => {
    eI.d(LI, {
      A: () => TI,
      c: () => hI,
      g: () => vI,
      h: () => cI,
      k: () => uI,
      o: () => BI,
      s: () => HI,
      w: () => JI,
      x: () => yI
    });
    var AI = eI(73),
      XI = eI(7766),
      aI = eI(1905),
      KI = eI(4686),
      SI = eI(1367);
    const fI = {
        kind: "loading"
      },
      GI = "own";
    const uI = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      load(II, LI, eI) {
        II !== this.userContext && (this.userContext = II, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const AI = this.states.get(LI);
        if (this.fetching.has(LI) || "loaded" === (null === AI || void 0 === AI ? void 0 : AI.kind) && !eI) return;
        this.fetching.add(LI), "loaded" !== (null === AI || void 0 === AI ? void 0 : AI.kind) && this.set(LI, fI);
        const XI = LI === GI ? {} : {
            dbId: LI
          },
          KI = this.generations.get(LI),
          SI = eI => {
            var AI;
            II === this.userContext && (this.fetching.delete(LI), KI === this.generations.get(LI) && ("loaded" !== eI.kind && "loaded" === (null === (AI = this.states.get(LI)) || void 0 === AI ? void 0 : AI.kind) || this.set(LI, eI)))
          };
        aI.b.makeSocialApiRequest("/social/creator-monetisation/status", II, XI, {
          retries: 2
        }).then((II => {
          SI("ok" === II.outcome ? {
            kind: "loaded",
            status: II.status
          } : {
            kind: "error"
          })
        })).catch((II => {
          console.error("Failed to load creator monetisation status", II), SI({
            kind: "error"
          })
        }))
      }
      answered(II, LI) {
        II === this.userContext && (this.setAnswer(LI.dbId, LI), this.setAnswer(GI, LI))
      }
      setAnswer(II, LI) {
        var eI;
        this.generations.set(II, (null !== (eI = this.generations.get(II)) && void 0 !== eI ? eI : 0) + 1), this.set(II, {
          kind: "loaded",
          status: LI
        })
      }
      set(II, LI) {
        this.states = new Map(this.states).set(II, LI);
        for (const eI of this.listeners) eI()
      }
    };

    function yI(II) {
      var LI;
      let {
        refresh: eI = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: XI,
        isUserContextUpdating: aI
      } = (0, SI.d)(), yI = null !== II && void 0 !== II ? II : GI, TI = (0, KI.d)(uI);
      return (0, AI.useEffect)((() => {
        aI || uI.load(XI, yI, eI)
      }), [XI, aI, yI, eI]), null !== (LI = TI.get(yI)) && void 0 !== LI ? LI : fI
    }

    function TI(II, LI) {
      const eI = yI();
      return LI || !II ? LI : "loaded" === eI.kind ? null !== eI.status.tab : null
    }
    const HI = XI.b ? {
      icon: "file-lines",
      labelKey: "creatorMonetise:accept",
      lineKey: "creatorMonetise:acceptLine"
    } : {
      icon: "sparkle",
      labelKey: "creatorMonetise:enableButton",
      lineKey: "creatorMonetise:enableLine"
    };
    const vI = new class {
        constructor() {
          this.prefetched = null
        }
        prefetch(II) {
          const LI = {
            userContext: II,
            response: this.fetch(II)
          };
          this.prefetched = LI;
          const eI = () => {
            this.prefetched === LI && (this.prefetched = null)
          };
          return LI.response.then((II => {
            "ok" !== II.outcome && eI()
          }), eI), eI
        }
        load(II) {
          const LI = this.prefetched;
          return this.prefetched = null, (null === LI || void 0 === LI ? void 0 : LI.userContext) === II ? LI.response : this.fetch(II)
        }
        fetch(II) {
          const LI = aI.b.makeSocialApiRequest("/social/creator-monetisation/agreement", II, {}, {
            retries: 2
          });
          return LI.catch((II => {
            console.error("Failed to load the creator agreement", II)
          })), LI
        }
      },
      cI = ["accountLogin", "creatorRank"];

    function JI(II, LI) {
      const {
        userContext: eI
      } = (0, SI.d)(), aI = null !== II.agreement ? 0 : cI.filter((LI => !II.requirements[LI])).length, KI = LI && 0 === aI;
      return (0, AI.useEffect)((() => {
        if (KI && XI.b) return vI.prefetch(eI)
      }), [KI, eI]), {
        unmetCount: aI,
        canAccept: KI
      }
    }

    function BI(II, LI) {
      var eI;
      return II("creatorMonetise:creatorTitle", {
        name: null !== (eI = LI.name) && void 0 !== eI ? eI : LI.dbId
      })
    }
    async function hI(II, LI) {
      return await aI.b.makeSocialApiRequest("/social/creator-monetisation/accept", II, {
        agreementVersion: LI
      }, {
        retries: 1
      })
    }
  },
  9307: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      f: () => aI,
      j: () => XI
    });
    var AI = eI(73);

    function XI(II, LI, eI, XI) {
      let {
        keepOnReload: aI
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [KI, SI] = (0, AI.useState)({
        status: "loading"
      });
      (0, AI.useEffect)((() => {
        if (!eI) return;
        let LI = !1;
        return SI((II => "loaded" === II.status && !0 === (null === aI || void 0 === aI ? void 0 : aI(II.data)) ? II : {
          status: "loading"
        })), II().then((II => {
          LI || SI({
            status: "loaded",
            data: II
          })
        })).catch((II => {
          console.error(XI, II), LI || SI({
            status: "error"
          })
        })), () => {
          LI = !0
        }
      }), [eI, ...LI]);
      return [KI, (0, AI.useCallback)((II => {
        SI((LI => "loaded" === LI.status ? {
          status: "loaded",
          data: II(LI.data)
        } : LI))
      }), [])]
    }

    function aI(II, LI, eI, AI) {
      return XI(II, LI, eI, AI)[0]
    }

    function KI() {
      for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
      return LI.some((II => "error" === II.status)) ? "error" : LI.some((II => "loading" === II.status)) ? "loading" : "ready"
    }
  },
  7766: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI
    });
    const AI = !0
  },
  7742: (II, LI, eI) => {
    function AI(II) {
      return {
        notAfter: II
      }
    }
    eI.d(LI, {
      b: () => fI,
      e: () => GI,
      f: () => SI,
      i: () => AI,
      k: () => XI,
      o: () => aI,
      r: () => KI,
      v: () => uI,
      y: () => yI
    });
    const XI = AI("\\w$."),
      aI = AI("\\w.,");

    function KI(II) {
      return LI => fI(LI, II)
    }

    function SI(II) {
      return LI => !II.test(LI.input.slice(0, LI.index))
    }

    function fI(II, LI) {
      return II.index > 0 && new RegExp(`[${LI}]`).test(II.input[II.index - 1])
    }

    function GI(II, LI, eI) {
      return function(II) {
        return void 0 !== II && "function" !== typeof II
      }(eI) ? function(II, LI, eI) {
        const AI = LI.flags.replace(/[gy]/g, ""),
          XI = new RegExp(`[^${eI}](?:${LI.source})`, `${AI}g`),
          aI = [],
          KI = eI => {
            const AI = eI.index + eI[0].length;
            return ("" === eI[0] ? TI(II, LI, AI) : AI) - 1
          },
          SI = new RegExp(`(?:${LI.source})`, `${AI}y`).exec(II);
        if (SI) {
          if (aI.push(SI), !LI.global) return aI;
          XI.lastIndex = KI(SI)
        }
        for (let fI = XI.exec(II); fI; fI = XI.exec(II)) {
          const eI = TI(II, LI, fI.index) - fI.index;
          if (fI[0] = fI[0].slice(eI), fI.index += eI, aI.push(fI), !LI.global) break;
          XI.lastIndex = KI(fI)
        }
        return aI
      }(II, LI, eI.notAfter) : function(II, LI, eI) {
        const AI = new RegExp(LI.source, `${LI.flags.replace(/[gy]/g,"")}g`),
          XI = [];
        for (let aI = AI.exec(II); aI; aI = AI.exec(II))
          if (!eI || eI(aI)) {
            if (XI.push(aI), !LI.global) break;
            "" === aI[0] && (AI.lastIndex = TI(II, LI, AI.lastIndex))
          } else AI.lastIndex = TI(II, LI, aI.index);
        return XI
      }(II, LI, eI)
    }

    function uI(II, LI, eI, AI) {
      let XI = "",
        aI = 0;
      for (const KI of GI(II, LI, eI)) XI += II.slice(aI, KI.index) + AI(KI), aI = KI.index + KI[0].length;
      return XI + II.slice(aI)
    }

    function yI(II, LI, eI) {
      const AI = [];
      let XI = 0;
      for (const aI of GI(II, LI, eI)) AI.push(II.slice(XI, aI.index)), XI = aI.index + aI[0].length;
      return [...AI, II.slice(XI)]
    }

    function TI(II, LI, eI) {
      var AI;
      return eI + (LI.unicode && (null !== (AI = II.codePointAt(eI)) && void 0 !== AI ? AI : 0) > 65535 ? 2 : 1)
    }
  },
  9381: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      f: () => SI,
      g: () => aI,
      i: () => XI
    });
    var AI = eI(9326);

    function XI(II) {
      return II.split(" / ").pop()
    }

    function aI(II, LI) {
      return /^-?\d+$/.test(LI) ? `${II} ${LI}` : LI
    }

    function KI(II, LI) {
      for (const [eI, XI] of Object.entries(II))
        if (eI !== AI.b)
          for (const [II, AI] of Object.entries(XI)) LI(eI, II, AI)
    }

    function SI(II, LI) {
      KI(II, ((II, eI, AI) => {
        for (const [XI, aI] of Object.entries(AI)) LI(II, eI, XI, aI)
      }))
    }
  },
  9386: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI,
      c: () => GI,
      d: () => fI,
      g: () => SI,
      i: () => yI
    });
    var AI = eI(9331),
      XI = eI(9381);
    const aI = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      KI = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function SI(II) {
      return (0, AI.A)(II).some((II => aI.test(II)))
    }

    function fI(II, LI, eI) {
      const AI = new Map(II.map((II => [II.name, II]))),
        aI = AI.get((0, XI.i)(LI)),
        KI = AI.get((0, XI.i)(eI)),
        fI = new Map,
        GI = II.filter((II => {
          const LI = fI.get(II.type),
            eI = null !== LI && void 0 !== LI ? LI : SI(II.type);
          return fI.set(II.type, eI), eI
        })).sort(((II, LI) => {
          var eI, AI;
          return (null !== (eI = LI.players) && void 0 !== eI ? eI : -1) - (null !== (AI = II.players) && void 0 !== AI ? AI : -1) || II.timeMs - LI.timeMs || II.name.localeCompare(LI.name)
        }));
      if (void 0 === aI || void 0 === KI || aI.timeMs > KI.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const uI = II => {
          var LI;
          return (null !== (LI = II.categories) && void 0 !== LI ? LI : [{
            ...II,
            name: null
          }]).some((II => {
            let {
              name: LI,
              timeMs: eI
            } = II;
            const [AI, XI] = (II => {
              var LI, eI;
              const AI = null === (LI = aI.categories) || void 0 === LI ? void 0 : LI.find((LI => {
                  let {
                    name: eI
                  } = LI;
                  return eI === II
                })),
                XI = null === (eI = KI.categories) || void 0 === eI ? void 0 : eI.find((LI => {
                  let {
                    name: eI
                  } = LI;
                  return eI === II
                }));
              return void 0 !== AI && void 0 !== XI && AI.timeMs <= XI.timeMs ? [AI.timeMs, XI.timeMs] : [aI.timeMs, KI.timeMs]
            })(LI);
            return eI >= AI && eI <= XI
          }))
        },
        yI = GI.filter((II => !uI(II)));
      return {
        window: {
          from: aI,
          to: KI
        },
        atStep: GI.filter(uI),
        elsewhere: yI
      }
    }

    function GI(II) {
      var LI, eI;
      const [AI] = II.atStep, [XI] = II.elsewhere;
      return void 0 === AI ? null : void 0 === XI || (null !== (LI = AI.players) && void 0 !== LI ? LI : -1) >= (null !== (eI = XI.players) && void 0 !== eI ? eI : -1) ? AI : null
    }

    function uI(II) {
      const LI = II => {
          const LI = II.name.length > II.type.length ? (0, AI.A)(II.name.slice(II.type.length)).slice(0, 1) : [];
          return (LI.length > 0 ? LI : (0, AI.A)(II.type)).filter((II => !aI.test(II) && !KI.test(II) && !/^\d+$/.test(II))).map(yI)
        },
        eI = new Set(II.atStep.flatMap(LI));
      return new Set(II.elsewhere.flatMap(LI).filter((II => !eI.has(II))))
    }

    function yI(II) {
      return II.length > 3 && II.endsWith("s") && !II.endsWith("ss") ? II.slice(0, -1) : II
    }
  },
  9326: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI,
      f: () => aI,
      i: () => KI,
      l: () => XI,
      p: () => SI,
      r: () => uI,
      t: () => fI
    });
    const AI = "All Game Categories",
      XI = 120,
      aI = 200,
      KI = 500;

    function SI(II) {
      return JSON.stringify([II.game_category_id, II.event_type, II.event_value])
    }

    function fI(II, LI) {
      const eI = new Map,
        AI = new Map;
      II.forEach((II => {
        eI.set(II, 0), AI.set(II, [])
      })), LI.forEach((II => {
        var LI, XI;
        eI.set(II.toKey, (null !== (LI = eI.get(II.toKey)) && void 0 !== LI ? LI : 0) + 1), null === (XI = AI.get(II.fromKey)) || void 0 === XI || XI.push(II.toKey)
      }));
      const XI = II.filter((II => 0 === eI.get(II))),
        aI = [];
      for (let SI = 0; SI < XI.length; SI++) {
        var KI;
        const II = XI[SI];
        aI.push(II), null === (KI = AI.get(II)) || void 0 === KI || KI.forEach((II => {
          const LI = eI.get(II) - 1;
          eI.set(II, LI), 0 === LI && XI.push(II)
        }))
      }
      return aI.length === eI.size ? aI : null
    }

    function GI(II) {
      let LI = 3735928559,
        eI = 1103547991;
      for (let AI = 0; AI < II.length; AI++) {
        const XI = II.charCodeAt(AI);
        LI = Math.imul(LI ^ XI, 2654435761), eI = Math.imul(eI ^ XI, 1597334677)
      }
      return LI = Math.imul(LI ^ LI >>> 16, 2246822507) ^ Math.imul(eI ^ eI >>> 13, 3266489909), eI = Math.imul(eI ^ eI >>> 16, 2246822507) ^ Math.imul(LI ^ LI >>> 13, 3266489909), (4294967296 * (2097151 & eI) + (LI >>> 0)).toString(36)
    }

    function uI(II, LI) {
      const eI = new Map;
      II.forEach((II => {
        eI.set(II, [])
      })), LI.forEach((II => {
        var LI;
        null === (LI = eI.get(II.toKey)) || void 0 === LI || LI.push(II.fromKey)
      }));
      const AI = new Map;
      for (const KI of null !== (XI = fI(II, LI)) && void 0 !== XI ? XI : []) {
        var XI, aI;
        const II = (null !== (aI = eI.get(KI)) && void 0 !== aI ? aI : []).map((II => AI.get(II))).sort();
        AI.set(KI, GI(JSON.stringify([KI, II])))
      }
      return AI
    }
  },
  7778: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);