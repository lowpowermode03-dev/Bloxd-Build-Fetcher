export const id = 135;
export const ids = [135];
export const modules = {
  7969: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => YV,
      d: () => jV,
      f: () => RV,
      h: () => dV,
      l: () => gV,
      o: () => LV,
      r: () => eV,
      v: () => XV,
      y: () => MV
    });
    var kV = FV(76),
      iV = FV(7972),
      lV = FV(2019),
      fV = FV(4854),
      KV = FV(1472);
    const yV = {
        kind: "loading"
      },
      IV = "own";
    const dV = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      load(VV, GV, FV) {
        VV !== this.userContext && (this.userContext = VV, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const kV = this.states.get(GV);
        if (this.fetching.has(GV) || "loaded" === (null === kV || void 0 === kV ? void 0 : kV.kind) && !FV) return;
        this.fetching.add(GV), "loaded" !== (null === kV || void 0 === kV ? void 0 : kV.kind) && this.set(GV, yV);
        const iV = GV === IV ? {} : {
            dbId: GV
          },
          fV = this.generations.get(GV),
          KV = FV => {
            var kV;
            VV === this.userContext && (this.fetching.delete(GV), fV === this.generations.get(GV) && ("loaded" !== FV.kind && "loaded" === (null === (kV = this.states.get(GV)) || void 0 === kV ? void 0 : kV.kind) || this.set(GV, FV)))
          };
        lV.e.makeSocialApiRequest("/social/creator-monetisation/status", VV, iV, {
          retries: 2
        }).then((VV => {
          KV("ok" === VV.outcome ? {
            kind: "loaded",
            status: VV.status
          } : {
            kind: "error"
          })
        })).catch((VV => {
          console.error("Failed to load creator monetisation status", VV), KV({
            kind: "error"
          })
        }))
      }
      answered(VV, GV) {
        VV === this.userContext && (this.setAnswer(GV.dbId, GV), this.setAnswer(IV, GV))
      }
      setAnswer(VV, GV) {
        var FV;
        this.generations.set(VV, (null !== (FV = this.generations.get(VV)) && void 0 !== FV ? FV : 0) + 1), this.set(VV, {
          kind: "loaded",
          status: GV
        })
      }
      set(VV, GV) {
        this.states = new Map(this.states).set(VV, GV);
        for (const FV of this.listeners) FV()
      }
    };

    function XV(VV) {
      var GV;
      let {
        refresh: FV = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: iV,
        isUserContextUpdating: lV
      } = (0, KV.e)(), XV = null !== VV && void 0 !== VV ? VV : IV, MV = (0, fV.d)(dV);
      return (0, kV.useEffect)((() => {
        lV || dV.load(iV, XV, FV)
      }), [iV, lV, XV, FV]), null !== (GV = MV.get(XV)) && void 0 !== GV ? GV : yV
    }

    function MV(VV, GV) {
      const FV = XV();
      return GV || !VV ? GV : "loaded" === FV.kind ? null !== FV.status.tab : null
    }
    const LV = iV.e ? {
      icon: "file-lines",
      labelKey: "creatorMonetise:accept",
      lineKey: "creatorMonetise:acceptLine"
    } : {
      icon: "sparkle",
      labelKey: "creatorMonetise:enableButton",
      lineKey: "creatorMonetise:enableLine"
    };
    const jV = new class {
        constructor() {
          this.prefetched = null
        }
        prefetch(VV) {
          const GV = {
            userContext: VV,
            response: this.fetch(VV)
          };
          this.prefetched = GV;
          const FV = () => {
            this.prefetched === GV && (this.prefetched = null)
          };
          return GV.response.then((VV => {
            "ok" !== VV.outcome && FV()
          }), FV), FV
        }
        load(VV) {
          const GV = this.prefetched;
          return this.prefetched = null, (null === GV || void 0 === GV ? void 0 : GV.userContext) === VV ? GV.response : this.fetch(VV)
        }
        fetch(VV) {
          const GV = lV.e.makeSocialApiRequest("/social/creator-monetisation/agreement", VV, {}, {
            retries: 2
          });
          return GV.catch((VV => {
            console.error("Failed to load the creator agreement", VV)
          })), GV
        }
      },
      RV = ["accountLogin", "creatorRank"];

    function eV(VV, GV) {
      const {
        userContext: FV
      } = (0, KV.e)(), lV = null !== VV.agreement ? 0 : RV.filter((GV => !VV.requirements[GV])).length, fV = GV && 0 === lV;
      return (0, kV.useEffect)((() => {
        if (fV && iV.e) return jV.prefetch(FV)
      }), [fV, FV]), {
        unmetCount: lV,
        canAccept: fV
      }
    }

    function gV(VV, GV) {
      var FV;
      return VV("creatorMonetise:creatorTitle", {
        name: null !== (FV = GV.name) && void 0 !== FV ? FV : GV.dbId
      })
    }
    async function YV(VV, GV) {
      return await lV.e.makeSocialApiRequest("/social/creator-monetisation/accept", VV, {
        agreementVersion: GV
      }, {
        retries: 1
      })
    }
  },
  9556: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      e: () => lV,
      i: () => iV
    });
    var kV = FV(76);

    function iV(VV, GV, FV, iV) {
      let {
        keepOnReload: lV
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [fV, KV] = (0, kV.useState)({
        status: "loading"
      });
      (0, kV.useEffect)((() => {
        if (!FV) return;
        let GV = !1;
        return KV((VV => "loaded" === VV.status && !0 === (null === lV || void 0 === lV ? void 0 : lV(VV.data)) ? VV : {
          status: "loading"
        })), VV().then((VV => {
          GV || KV({
            status: "loaded",
            data: VV
          })
        })).catch((VV => {
          console.error(iV, VV), GV || KV({
            status: "error"
          })
        })), () => {
          GV = !0
        }
      }), [FV, ...GV]);
      return [fV, (0, kV.useCallback)((VV => {
        KV((GV => "loaded" === GV.status ? {
          status: "loaded",
          data: VV(GV.data)
        } : GV))
      }), [])]
    }

    function lV(VV, GV, FV, kV) {
      return iV(VV, GV, FV, kV)[0]
    }

    function fV() {
      for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
      return GV.some((VV => "error" === VV.status)) ? "error" : GV.some((VV => "loading" === VV.status)) ? "loading" : "ready"
    }
  },
  7972: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = !0
  },
  7954: (VV, GV, FV) => {
    function kV(VV) {
      return {
        notAfter: VV
      }
    }
    FV.d(GV, {
      c: () => yV,
      d: () => IV,
      g: () => KV,
      i: () => kV,
      k: () => iV,
      m: () => lV,
      q: () => fV,
      r: () => dV,
      s: () => XV
    });
    const iV = kV("\\w$."),
      lV = kV("\\w.,");

    function fV(VV) {
      return GV => yV(GV, VV)
    }

    function KV(VV) {
      return GV => !VV.test(GV.input.slice(0, GV.index))
    }

    function yV(VV, GV) {
      return VV.index > 0 && new RegExp(`[${GV}]`).test(VV.input[VV.index - 1])
    }

    function IV(VV, GV, FV) {
      return function(VV) {
        return void 0 !== VV && "function" !== typeof VV
      }(FV) ? function(VV, GV, FV) {
        const kV = GV.flags.replace(/[gy]/g, ""),
          iV = new RegExp(`[^${FV}](?:${GV.source})`, `${kV}g`),
          lV = [],
          fV = FV => {
            const kV = FV.index + FV[0].length;
            return ("" === FV[0] ? MV(VV, GV, kV) : kV) - 1
          },
          KV = new RegExp(`(?:${GV.source})`, `${kV}y`).exec(VV);
        if (KV) {
          if (lV.push(KV), !GV.global) return lV;
          iV.lastIndex = fV(KV)
        }
        for (let yV = iV.exec(VV); yV; yV = iV.exec(VV)) {
          const FV = MV(VV, GV, yV.index) - yV.index;
          if (yV[0] = yV[0].slice(FV), yV.index += FV, lV.push(yV), !GV.global) break;
          iV.lastIndex = fV(yV)
        }
        return lV
      }(VV, GV, FV.notAfter) : function(VV, GV, FV) {
        const kV = new RegExp(GV.source, `${GV.flags.replace(/[gy]/g,"")}g`),
          iV = [];
        for (let lV = kV.exec(VV); lV; lV = kV.exec(VV))
          if (!FV || FV(lV)) {
            if (iV.push(lV), !GV.global) break;
            "" === lV[0] && (kV.lastIndex = MV(VV, GV, kV.lastIndex))
          } else kV.lastIndex = MV(VV, GV, lV.index);
        return iV
      }(VV, GV, FV)
    }

    function dV(VV, GV, FV, kV) {
      let iV = "",
        lV = 0;
      for (const fV of IV(VV, GV, FV)) iV += VV.slice(lV, fV.index) + kV(fV), lV = fV.index + fV[0].length;
      return iV + VV.slice(lV)
    }

    function XV(VV, GV, FV) {
      const kV = [];
      let iV = 0;
      for (const lV of IV(VV, GV, FV)) kV.push(VV.slice(iV, lV.index)), iV = lV.index + lV[0].length;
      return [...kV, VV.slice(iV)]
    }

    function MV(VV, GV, FV) {
      var kV;
      return FV + (GV.unicode && (null !== (kV = VV.codePointAt(FV)) && void 0 !== kV ? kV : 0) > 65535 ? 2 : 1)
    }
  },
  9633: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      e: () => KV,
      i: () => lV,
      k: () => iV
    });
    var kV = FV(9575);

    function iV(VV) {
      return VV.split(" / ").pop()
    }

    function lV(VV, GV) {
      return /^-?\d+$/.test(GV) ? `${VV} ${GV}` : GV
    }

    function fV(VV, GV) {
      for (const [FV, iV] of Object.entries(VV))
        if (FV !== kV.b)
          for (const [VV, kV] of Object.entries(iV)) GV(FV, VV, kV)
    }

    function KV(VV, GV) {
      fV(VV, ((VV, FV, kV) => {
        for (const [iV, lV] of Object.entries(kV)) GV(VV, FV, iV, lV)
      }))
    }
  },
  9640: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      f: () => IV,
      g: () => yV,
      j: () => KV,
      l: () => XV
    });
    var kV = FV(9577),
      iV = FV(9633);
    const lV = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      fV = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function KV(VV) {
      return (0, kV.z)(VV).some((VV => lV.test(VV)))
    }

    function yV(VV, GV, FV) {
      const kV = new Map(VV.map((VV => [VV.name, VV]))),
        lV = kV.get((0, iV.k)(GV)),
        fV = kV.get((0, iV.k)(FV)),
        yV = new Map,
        IV = VV.filter((VV => {
          const GV = yV.get(VV.type),
            FV = null !== GV && void 0 !== GV ? GV : KV(VV.type);
          return yV.set(VV.type, FV), FV
        })).sort(((VV, GV) => {
          var FV, kV;
          return (null !== (FV = GV.players) && void 0 !== FV ? FV : -1) - (null !== (kV = VV.players) && void 0 !== kV ? kV : -1) || VV.timeMs - GV.timeMs || VV.name.localeCompare(GV.name)
        }));
      if (void 0 === lV || void 0 === fV || lV.timeMs > fV.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const dV = VV => {
          var GV;
          return (null !== (GV = VV.categories) && void 0 !== GV ? GV : [{
            ...VV,
            name: null
          }]).some((VV => {
            let {
              name: GV,
              timeMs: FV
            } = VV;
            const [kV, iV] = (VV => {
              var GV, FV;
              const kV = null === (GV = lV.categories) || void 0 === GV ? void 0 : GV.find((GV => {
                  let {
                    name: FV
                  } = GV;
                  return FV === VV
                })),
                iV = null === (FV = fV.categories) || void 0 === FV ? void 0 : FV.find((GV => {
                  let {
                    name: FV
                  } = GV;
                  return FV === VV
                }));
              return void 0 !== kV && void 0 !== iV && kV.timeMs <= iV.timeMs ? [kV.timeMs, iV.timeMs] : [lV.timeMs, fV.timeMs]
            })(GV);
            return FV >= kV && FV <= iV
          }))
        },
        XV = IV.filter((VV => !dV(VV)));
      return {
        window: {
          from: lV,
          to: fV
        },
        atStep: IV.filter(dV),
        elsewhere: XV
      }
    }

    function IV(VV) {
      var GV, FV;
      const [kV] = VV.atStep, [iV] = VV.elsewhere;
      return void 0 === kV ? null : void 0 === iV || (null !== (GV = kV.players) && void 0 !== GV ? GV : -1) >= (null !== (FV = iV.players) && void 0 !== FV ? FV : -1) ? kV : null
    }

    function dV(VV) {
      const GV = VV => {
          const GV = VV.name.length > VV.type.length ? (0, kV.z)(VV.name.slice(VV.type.length)).slice(0, 1) : [];
          return (GV.length > 0 ? GV : (0, kV.z)(VV.type)).filter((VV => !lV.test(VV) && !fV.test(VV) && !/^\d+$/.test(VV))).map(XV)
        },
        FV = new Set(VV.atStep.flatMap(GV));
      return new Set(VV.elsewhere.flatMap(GV).filter((VV => !FV.has(VV))))
    }

    function XV(VV) {
      return VV.length > 3 && VV.endsWith("s") && !VV.endsWith("ss") ? VV.slice(0, -1) : VV
    }
  },
  9575: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      d: () => lV,
      g: () => fV,
      h: () => iV,
      i: () => KV,
      m: () => dV,
      p: () => yV
    });
    const kV = "All Game Categories",
      iV = 120,
      lV = 200,
      fV = 500;

    function KV(VV) {
      return JSON.stringify([VV.game_category_id, VV.event_type, VV.event_value])
    }

    function yV(VV, GV) {
      const FV = new Map,
        kV = new Map;
      VV.forEach((VV => {
        FV.set(VV, 0), kV.set(VV, [])
      })), GV.forEach((VV => {
        var GV, iV;
        FV.set(VV.toKey, (null !== (GV = FV.get(VV.toKey)) && void 0 !== GV ? GV : 0) + 1), null === (iV = kV.get(VV.fromKey)) || void 0 === iV || iV.push(VV.toKey)
      }));
      const iV = VV.filter((VV => 0 === FV.get(VV))),
        lV = [];
      for (let KV = 0; KV < iV.length; KV++) {
        var fV;
        const VV = iV[KV];
        lV.push(VV), null === (fV = kV.get(VV)) || void 0 === fV || fV.forEach((VV => {
          const GV = FV.get(VV) - 1;
          FV.set(VV, GV), 0 === GV && iV.push(VV)
        }))
      }
      return lV.length === FV.size ? lV : null
    }

    function IV(VV) {
      let GV = 3735928559,
        FV = 1103547991;
      for (let kV = 0; kV < VV.length; kV++) {
        const iV = VV.charCodeAt(kV);
        GV = Math.imul(GV ^ iV, 2654435761), FV = Math.imul(FV ^ iV, 1597334677)
      }
      return GV = Math.imul(GV ^ GV >>> 16, 2246822507) ^ Math.imul(FV ^ FV >>> 13, 3266489909), FV = Math.imul(FV ^ FV >>> 16, 2246822507) ^ Math.imul(GV ^ GV >>> 13, 3266489909), (4294967296 * (2097151 & FV) + (GV >>> 0)).toString(36)
    }

    function dV(VV, GV) {
      const FV = new Map;
      VV.forEach((VV => {
        FV.set(VV, [])
      })), GV.forEach((VV => {
        var GV;
        null === (GV = FV.get(VV.toKey)) || void 0 === GV || GV.push(VV.fromKey)
      }));
      const kV = new Map;
      for (const fV of null !== (iV = yV(VV, GV)) && void 0 !== iV ? iV : []) {
        var iV, lV;
        const VV = (null !== (lV = FV.get(fV)) && void 0 !== lV ? lV : []).map((VV => kV.get(VV))).sort();
        kV.set(fV, IV(JSON.stringify([fV, VV])))
      }
      return kV
    }
  },
  7981: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);