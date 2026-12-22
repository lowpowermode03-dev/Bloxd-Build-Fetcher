export const id = 134;
export const ids = [134];
export const modules = {
  7869: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => rF,
      B: () => AF,
      e: () => vF,
      g: () => JF,
      k: () => GF,
      o: () => NF,
      r: () => bF,
      u: () => CF,
      x: () => eF
    });
    var EF = yF(70),
      VF = yF(7875),
      UF = yF(1984),
      ZF = yF(4756),
      pF = yF(1374);
    const uF = {
        kind: "loading"
      },
      HF = "own";
    const NF = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      load(FF, LF, yF) {
        FF !== this.userContext && (this.userContext = FF, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const EF = this.states.get(LF);
        if (this.fetching.has(LF) || "loaded" === (null === EF || void 0 === EF ? void 0 : EF.kind) && !yF) return;
        this.fetching.add(LF), "loaded" !== (null === EF || void 0 === EF ? void 0 : EF.kind) && this.set(LF, uF);
        const VF = LF === HF ? {} : {
            dbId: LF
          },
          ZF = this.generations.get(LF),
          pF = yF => {
            var EF;
            FF === this.userContext && (this.fetching.delete(LF), ZF === this.generations.get(LF) && ("loaded" !== yF.kind && "loaded" === (null === (EF = this.states.get(LF)) || void 0 === EF ? void 0 : EF.kind) || this.set(LF, yF)))
          };
        UF.b.makeSocialApiRequest("/social/creator-monetisation/status", FF, VF, {
          retries: 2
        }).then((FF => {
          pF("ok" === FF.outcome ? {
            kind: "loaded",
            status: FF.status
          } : {
            kind: "error"
          })
        })).catch((FF => {
          console.error("Failed to load creator monetisation status", FF), pF({
            kind: "error"
          })
        }))
      }
      answered(FF, LF) {
        FF === this.userContext && (this.setAnswer(LF.dbId, LF), this.setAnswer(HF, LF))
      }
      setAnswer(FF, LF) {
        var yF;
        this.generations.set(FF, (null !== (yF = this.generations.get(FF)) && void 0 !== yF ? yF : 0) + 1), this.set(FF, {
          kind: "loaded",
          status: LF
        })
      }
      set(FF, LF) {
        this.states = new Map(this.states).set(FF, LF);
        for (const yF of this.listeners) yF()
      }
    };

    function rF(FF) {
      var LF;
      let {
        refresh: yF = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: VF,
        isUserContextUpdating: UF
      } = (0, pF.e)(), rF = null !== FF && void 0 !== FF ? FF : HF, AF = (0, ZF.e)(NF);
      return (0, EF.useEffect)((() => {
        UF || NF.load(VF, rF, yF)
      }), [VF, UF, rF, yF]), null !== (LF = AF.get(rF)) && void 0 !== LF ? LF : uF
    }

    function AF(FF, LF) {
      const yF = rF();
      return LF || !FF ? LF : "loaded" === yF.kind ? null !== yF.status.tab : null
    }
    const CF = VF.d ? {
      icon: "file-lines",
      labelKey: "creatorMonetise:accept",
      lineKey: "creatorMonetise:acceptLine"
    } : {
      icon: "sparkle",
      labelKey: "creatorMonetise:enableButton",
      lineKey: "creatorMonetise:enableLine"
    };
    const JF = new class {
        constructor() {
          this.prefetched = null
        }
        prefetch(FF) {
          const LF = {
            userContext: FF,
            response: this.fetch(FF)
          };
          this.prefetched = LF;
          const yF = () => {
            this.prefetched === LF && (this.prefetched = null)
          };
          return LF.response.then((FF => {
            "ok" !== FF.outcome && yF()
          }), yF), yF
        }
        load(FF) {
          const LF = this.prefetched;
          return this.prefetched = null, (null === LF || void 0 === LF ? void 0 : LF.userContext) === FF ? LF.response : this.fetch(FF)
        }
        fetch(FF) {
          const LF = UF.b.makeSocialApiRequest("/social/creator-monetisation/agreement", FF, {}, {
            retries: 2
          });
          return LF.catch((FF => {
            console.error("Failed to load the creator agreement", FF)
          })), LF
        }
      },
      GF = ["accountLogin", "creatorRank"];

    function eF(FF, LF) {
      const {
        userContext: yF
      } = (0, pF.e)(), UF = null !== FF.agreement ? 0 : GF.filter((LF => !FF.requirements[LF])).length, ZF = LF && 0 === UF;
      return (0, EF.useEffect)((() => {
        if (ZF && VF.d) return JF.prefetch(yF)
      }), [ZF, yF]), {
        unmetCount: UF,
        canAccept: ZF
      }
    }

    function bF(FF, LF) {
      var yF;
      return FF("creatorMonetise:creatorTitle", {
        name: null !== (yF = LF.name) && void 0 !== yF ? yF : LF.dbId
      })
    }
    async function vF(FF, LF) {
      return await UF.b.makeSocialApiRequest("/social/creator-monetisation/accept", FF, {
        agreementVersion: LF
      }, {
        retries: 1
      })
    }
  },
  9448: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      d: () => UF,
      f: () => VF
    });
    var EF = yF(70);

    function VF(FF, LF, yF, VF) {
      let {
        keepOnReload: UF
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [ZF, pF] = (0, EF.useState)({
        status: "loading"
      });
      (0, EF.useEffect)((() => {
        if (!yF) return;
        let LF = !1;
        return pF((FF => "loaded" === FF.status && !0 === (null === UF || void 0 === UF ? void 0 : UF(FF.data)) ? FF : {
          status: "loading"
        })), FF().then((FF => {
          LF || pF({
            status: "loaded",
            data: FF
          })
        })).catch((FF => {
          console.error(VF, FF), LF || pF({
            status: "error"
          })
        })), () => {
          LF = !0
        }
      }), [yF, ...LF]);
      return [ZF, (0, EF.useCallback)((FF => {
        pF((LF => "loaded" === LF.status ? {
          status: "loaded",
          data: FF(LF.data)
        } : LF))
      }), [])]
    }

    function UF(FF, LF, yF, EF) {
      return VF(FF, LF, yF, EF)[0]
    }

    function ZF() {
      for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
      return LF.some((FF => "error" === FF.status)) ? "error" : LF.some((FF => "loading" === FF.status)) ? "loading" : "ready"
    }
  },
  7875: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF
    });
    const EF = !0
  },
  7844: (FF, LF, yF) => {
    function EF(FF) {
      return {
        notAfter: FF
      }
    }
    yF.d(LF, {
      A: () => NF,
      B: () => rF,
      b: () => uF,
      f: () => HF,
      i: () => pF,
      m: () => EF,
      q: () => VF,
      u: () => UF,
      y: () => ZF
    });
    const VF = EF("\\w$."),
      UF = EF("\\w.,");

    function ZF(FF) {
      return LF => uF(LF, FF)
    }

    function pF(FF) {
      return LF => !FF.test(LF.input.slice(0, LF.index))
    }

    function uF(FF, LF) {
      return FF.index > 0 && new RegExp(`[${LF}]`).test(FF.input[FF.index - 1])
    }

    function HF(FF, LF, yF) {
      return function(FF) {
        return void 0 !== FF && "function" !== typeof FF
      }(yF) ? function(FF, LF, yF) {
        const EF = LF.flags.replace(/[gy]/g, ""),
          VF = new RegExp(`[^${yF}](?:${LF.source})`, `${EF}g`),
          UF = [],
          ZF = yF => {
            const EF = yF.index + yF[0].length;
            return ("" === yF[0] ? AF(FF, LF, EF) : EF) - 1
          },
          pF = new RegExp(`(?:${LF.source})`, `${EF}y`).exec(FF);
        if (pF) {
          if (UF.push(pF), !LF.global) return UF;
          VF.lastIndex = ZF(pF)
        }
        for (let uF = VF.exec(FF); uF; uF = VF.exec(FF)) {
          const yF = AF(FF, LF, uF.index) - uF.index;
          if (uF[0] = uF[0].slice(yF), uF.index += yF, UF.push(uF), !LF.global) break;
          VF.lastIndex = ZF(uF)
        }
        return UF
      }(FF, LF, yF.notAfter) : function(FF, LF, yF) {
        const EF = new RegExp(LF.source, `${LF.flags.replace(/[gy]/g,"")}g`),
          VF = [];
        for (let UF = EF.exec(FF); UF; UF = EF.exec(FF))
          if (!yF || yF(UF)) {
            if (VF.push(UF), !LF.global) break;
            "" === UF[0] && (EF.lastIndex = AF(FF, LF, EF.lastIndex))
          } else EF.lastIndex = AF(FF, LF, UF.index);
        return VF
      }(FF, LF, yF)
    }

    function NF(FF, LF, yF, EF) {
      let VF = "",
        UF = 0;
      for (const ZF of HF(FF, LF, yF)) VF += FF.slice(UF, ZF.index) + EF(ZF), UF = ZF.index + ZF[0].length;
      return VF + FF.slice(UF)
    }

    function rF(FF, LF, yF) {
      const EF = [];
      let VF = 0;
      for (const UF of HF(FF, LF, yF)) EF.push(FF.slice(VF, UF.index)), VF = UF.index + UF[0].length;
      return [...EF, FF.slice(VF)]
    }

    function AF(FF, LF, yF) {
      var EF;
      return yF + (LF.unicode && (null !== (EF = FF.codePointAt(yF)) && void 0 !== EF ? EF : 0) > 65535 ? 2 : 1)
    }
  },
  9512: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      d: () => pF,
      g: () => UF,
      k: () => VF
    });
    var EF = yF(9465);

    function VF(FF) {
      return FF.split(" / ").pop()
    }

    function UF(FF, LF) {
      return /^-?\d+$/.test(LF) ? `${FF} ${LF}` : LF
    }

    function ZF(FF, LF) {
      for (const [yF, VF] of Object.entries(FF))
        if (yF !== EF.c)
          for (const [FF, EF] of Object.entries(VF)) LF(yF, FF, EF)
    }

    function pF(FF, LF) {
      ZF(FF, ((FF, yF, EF) => {
        for (const [VF, UF] of Object.entries(EF)) LF(FF, yF, VF, UF)
      }))
    }
  },
  9517: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      f: () => HF,
      h: () => uF,
      l: () => pF,
      m: () => rF
    });
    var EF = yF(9469),
      VF = yF(9512);
    const UF = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      ZF = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function pF(FF) {
      return (0, EF.E)(FF).some((FF => UF.test(FF)))
    }

    function uF(FF, LF, yF) {
      const EF = new Map(FF.map((FF => [FF.name, FF]))),
        UF = EF.get((0, VF.k)(LF)),
        ZF = EF.get((0, VF.k)(yF)),
        uF = new Map,
        HF = FF.filter((FF => {
          const LF = uF.get(FF.type),
            yF = null !== LF && void 0 !== LF ? LF : pF(FF.type);
          return uF.set(FF.type, yF), yF
        })).sort(((FF, LF) => {
          var yF, EF;
          return (null !== (yF = LF.players) && void 0 !== yF ? yF : -1) - (null !== (EF = FF.players) && void 0 !== EF ? EF : -1) || FF.timeMs - LF.timeMs || FF.name.localeCompare(LF.name)
        }));
      if (void 0 === UF || void 0 === ZF || UF.timeMs > ZF.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const NF = FF => {
          var LF;
          return (null !== (LF = FF.categories) && void 0 !== LF ? LF : [{
            ...FF,
            name: null
          }]).some((FF => {
            let {
              name: LF,
              timeMs: yF
            } = FF;
            const [EF, VF] = (FF => {
              var LF, yF;
              const EF = null === (LF = UF.categories) || void 0 === LF ? void 0 : LF.find((LF => {
                  let {
                    name: yF
                  } = LF;
                  return yF === FF
                })),
                VF = null === (yF = ZF.categories) || void 0 === yF ? void 0 : yF.find((LF => {
                  let {
                    name: yF
                  } = LF;
                  return yF === FF
                }));
              return void 0 !== EF && void 0 !== VF && EF.timeMs <= VF.timeMs ? [EF.timeMs, VF.timeMs] : [UF.timeMs, ZF.timeMs]
            })(LF);
            return yF >= EF && yF <= VF
          }))
        },
        rF = HF.filter((FF => !NF(FF)));
      return {
        window: {
          from: UF,
          to: ZF
        },
        atStep: HF.filter(NF),
        elsewhere: rF
      }
    }

    function HF(FF) {
      var LF, yF;
      const [EF] = FF.atStep, [VF] = FF.elsewhere;
      return void 0 === EF ? null : void 0 === VF || (null !== (LF = EF.players) && void 0 !== LF ? LF : -1) >= (null !== (yF = VF.players) && void 0 !== yF ? yF : -1) ? EF : null
    }

    function NF(FF) {
      const LF = FF => {
          const LF = FF.name.length > FF.type.length ? (0, EF.E)(FF.name.slice(FF.type.length)).slice(0, 1) : [];
          return (LF.length > 0 ? LF : (0, EF.E)(FF.type)).filter((FF => !UF.test(FF) && !ZF.test(FF) && !/^\d+$/.test(FF))).map(rF)
        },
        yF = new Set(FF.atStep.flatMap(LF));
      return new Set(FF.elsewhere.flatMap(LF).filter((FF => !yF.has(FF))))
    }

    function rF(FF) {
      return FF.length > 3 && FF.endsWith("s") && !FF.endsWith("ss") ? FF.slice(0, -1) : FF
    }
  },
  9465: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      d: () => UF,
      e: () => ZF,
      i: () => VF,
      j: () => pF,
      m: () => NF,
      o: () => uF
    });
    const EF = "All Game Categories",
      VF = 120,
      UF = 200,
      ZF = 500;

    function pF(FF) {
      return JSON.stringify([FF.game_category_id, FF.event_type, FF.event_value])
    }

    function uF(FF, LF) {
      const yF = new Map,
        EF = new Map;
      FF.forEach((FF => {
        yF.set(FF, 0), EF.set(FF, [])
      })), LF.forEach((FF => {
        var LF, VF;
        yF.set(FF.toKey, (null !== (LF = yF.get(FF.toKey)) && void 0 !== LF ? LF : 0) + 1), null === (VF = EF.get(FF.fromKey)) || void 0 === VF || VF.push(FF.toKey)
      }));
      const VF = FF.filter((FF => 0 === yF.get(FF))),
        UF = [];
      for (let pF = 0; pF < VF.length; pF++) {
        var ZF;
        const FF = VF[pF];
        UF.push(FF), null === (ZF = EF.get(FF)) || void 0 === ZF || ZF.forEach((FF => {
          const LF = yF.get(FF) - 1;
          yF.set(FF, LF), 0 === LF && VF.push(FF)
        }))
      }
      return UF.length === yF.size ? UF : null
    }

    function HF(FF) {
      let LF = 3735928559,
        yF = 1103547991;
      for (let EF = 0; EF < FF.length; EF++) {
        const VF = FF.charCodeAt(EF);
        LF = Math.imul(LF ^ VF, 2654435761), yF = Math.imul(yF ^ VF, 1597334677)
      }
      return LF = Math.imul(LF ^ LF >>> 16, 2246822507) ^ Math.imul(yF ^ yF >>> 13, 3266489909), yF = Math.imul(yF ^ yF >>> 16, 2246822507) ^ Math.imul(LF ^ LF >>> 13, 3266489909), (4294967296 * (2097151 & yF) + (LF >>> 0)).toString(36)
    }

    function NF(FF, LF) {
      const yF = new Map;
      FF.forEach((FF => {
        yF.set(FF, [])
      })), LF.forEach((FF => {
        var LF;
        null === (LF = yF.get(FF.toKey)) || void 0 === LF || LF.push(FF.fromKey)
      }));
      const EF = new Map;
      for (const ZF of null !== (VF = uF(FF, LF)) && void 0 !== VF ? VF : []) {
        var VF, UF;
        const FF = (null !== (UF = yF.get(ZF)) && void 0 !== UF ? UF : []).map((FF => EF.get(FF))).sort();
        EF.set(ZF, HF(JSON.stringify([ZF, FF])))
      }
      return EF
    }
  },
  7883: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);