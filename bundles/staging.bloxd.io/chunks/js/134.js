export const id = 134;
export const ids = [134];
export const modules = {
  7884: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => lk,
      e: () => ek,
      h: () => Xk,
      j: () => Zk,
      k: () => gk,
      n: () => nk,
      o: () => Uk,
      r: () => jk,
      v: () => Mk
    });
    var Qk = Gk(68),
      hk = Gk(7888),
      ck = Gk(1958),
      xk = Gk(4786),
      Hk = Gk(1355);
    const Jk = {
        kind: "loading"
      },
      dk = "own";
    const Zk = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      load(kk, mk, Gk) {
        kk !== this.userContext && (this.userContext = kk, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const Qk = this.states.get(mk);
        if (this.fetching.has(mk) || "loaded" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && !Gk) return;
        this.fetching.add(mk), "loaded" !== (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && this.set(mk, Jk);
        const hk = mk === dk ? {} : {
            dbId: mk
          },
          xk = this.generations.get(mk),
          Hk = Gk => {
            var Qk;
            kk === this.userContext && (this.fetching.delete(mk), xk === this.generations.get(mk) && ("loaded" !== Gk.kind && "loaded" === (null === (Qk = this.states.get(mk)) || void 0 === Qk ? void 0 : Qk.kind) || this.set(mk, Gk)))
          };
        ck.b.makeSocialApiRequest("/social/creator-monetisation/status", kk, hk, {
          retries: 2
        }).then((kk => {
          Hk("ok" === kk.outcome ? {
            kind: "loaded",
            status: kk.status
          } : {
            kind: "error"
          })
        })).catch((kk => {
          console.error("Failed to load creator monetisation status", kk), Hk({
            kind: "error"
          })
        }))
      }
      answered(kk, mk) {
        kk === this.userContext && (this.setAnswer(mk.dbId, mk), this.setAnswer(dk, mk))
      }
      setAnswer(kk, mk) {
        var Gk;
        this.generations.set(kk, (null !== (Gk = this.generations.get(kk)) && void 0 !== Gk ? Gk : 0) + 1), this.set(kk, {
          kind: "loaded",
          status: mk
        })
      }
      set(kk, mk) {
        this.states = new Map(this.states).set(kk, mk);
        for (const Gk of this.listeners) Gk()
      }
    };

    function jk(kk) {
      var mk;
      let {
        refresh: Gk = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: hk,
        isUserContextUpdating: ck
      } = (0, Hk.b)(), jk = null !== kk && void 0 !== kk ? kk : dk, Mk = (0, xk.e)(Zk);
      return (0, Qk.useEffect)((() => {
        ck || Zk.load(hk, jk, Gk)
      }), [hk, ck, jk, Gk]), null !== (mk = Mk.get(jk)) && void 0 !== mk ? mk : Jk
    }

    function Mk(kk, mk) {
      const Gk = jk();
      return mk || !kk ? mk : "loaded" === Gk.kind ? null !== Gk.status.tab : null
    }
    const nk = hk.e ? {
      icon: "file-lines",
      labelKey: "creatorMonetise:accept",
      lineKey: "creatorMonetise:acceptLine"
    } : {
      icon: "sparkle",
      labelKey: "creatorMonetise:enableButton",
      lineKey: "creatorMonetise:enableLine"
    };
    const ek = new class {
        constructor() {
          this.prefetched = null
        }
        prefetch(kk) {
          const mk = {
            userContext: kk,
            response: this.fetch(kk)
          };
          this.prefetched = mk;
          const Gk = () => {
            this.prefetched === mk && (this.prefetched = null)
          };
          return mk.response.then((kk => {
            "ok" !== kk.outcome && Gk()
          }), Gk), Gk
        }
        load(kk) {
          const mk = this.prefetched;
          return this.prefetched = null, (null === mk || void 0 === mk ? void 0 : mk.userContext) === kk ? mk.response : this.fetch(kk)
        }
        fetch(kk) {
          const mk = ck.b.makeSocialApiRequest("/social/creator-monetisation/agreement", kk, {}, {
            retries: 2
          });
          return mk.catch((kk => {
            console.error("Failed to load the creator agreement", kk)
          })), mk
        }
      },
      Xk = ["accountLogin", "creatorRank"];

    function Uk(kk, mk) {
      const {
        userContext: Gk
      } = (0, Hk.b)(), ck = null !== kk.agreement ? 0 : Xk.filter((mk => !kk.requirements[mk])).length, xk = mk && 0 === ck;
      return (0, Qk.useEffect)((() => {
        if (xk && hk.e) return ek.prefetch(Gk)
      }), [xk, Gk]), {
        unmetCount: ck,
        canAccept: xk
      }
    }

    function gk(kk, mk) {
      var Gk;
      return kk("creatorMonetise:creatorTitle", {
        name: null !== (Gk = mk.name) && void 0 !== Gk ? Gk : mk.dbId
      })
    }
    async function lk(kk, mk) {
      return await ck.b.makeSocialApiRequest("/social/creator-monetisation/accept", kk, {
        agreementVersion: mk
      }, {
        retries: 1
      })
    }
  },
  9507: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      g: () => ck,
      k: () => hk
    });
    var Qk = Gk(68);

    function hk(kk, mk, Gk, hk) {
      let {
        keepOnReload: ck
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [xk, Hk] = (0, Qk.useState)({
        status: "loading"
      });
      (0, Qk.useEffect)((() => {
        if (!Gk) return;
        let mk = !1;
        return Hk((kk => "loaded" === kk.status && !0 === (null === ck || void 0 === ck ? void 0 : ck(kk.data)) ? kk : {
          status: "loading"
        })), kk().then((kk => {
          mk || Hk({
            status: "loaded",
            data: kk
          })
        })).catch((kk => {
          console.error(hk, kk), mk || Hk({
            status: "error"
          })
        })), () => {
          mk = !0
        }
      }), [Gk, ...mk]);
      return [xk, (0, Qk.useCallback)((kk => {
        Hk((mk => "loaded" === mk.status ? {
          status: "loaded",
          data: kk(mk.data)
        } : mk))
      }), [])]
    }

    function ck(kk, mk, Gk, Qk) {
      return hk(kk, mk, Gk, Qk)[0]
    }

    function xk() {
      for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
      return mk.some((kk => "error" === kk.status)) ? "error" : mk.some((kk => "loading" === kk.status)) ? "loading" : "ready"
    }
  },
  7888: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk
    });
    const Qk = !0
  },
  7858: (kk, mk, Gk) => {
    function Qk(kk) {
      return {
        notAfter: kk
      }
    }
    Gk.d(mk, {
      c: () => Jk,
      g: () => dk,
      j: () => Hk,
      m: () => Qk,
      o: () => hk,
      q: () => ck,
      r: () => xk,
      s: () => Zk,
      t: () => jk
    });
    const hk = Qk("\\w$."),
      ck = Qk("\\w.,");

    function xk(kk) {
      return mk => Jk(mk, kk)
    }

    function Hk(kk) {
      return mk => !kk.test(mk.input.slice(0, mk.index))
    }

    function Jk(kk, mk) {
      return kk.index > 0 && new RegExp(`[${mk}]`).test(kk.input[kk.index - 1])
    }

    function dk(kk, mk, Gk) {
      return function(kk) {
        return void 0 !== kk && "function" !== typeof kk
      }(Gk) ? function(kk, mk, Gk) {
        const Qk = mk.flags.replace(/[gy]/g, ""),
          hk = new RegExp(`[^${Gk}](?:${mk.source})`, `${Qk}g`),
          ck = [],
          xk = Gk => {
            const Qk = Gk.index + Gk[0].length;
            return ("" === Gk[0] ? Mk(kk, mk, Qk) : Qk) - 1
          },
          Hk = new RegExp(`(?:${mk.source})`, `${Qk}y`).exec(kk);
        if (Hk) {
          if (ck.push(Hk), !mk.global) return ck;
          hk.lastIndex = xk(Hk)
        }
        for (let Jk = hk.exec(kk); Jk; Jk = hk.exec(kk)) {
          const Gk = Mk(kk, mk, Jk.index) - Jk.index;
          if (Jk[0] = Jk[0].slice(Gk), Jk.index += Gk, ck.push(Jk), !mk.global) break;
          hk.lastIndex = xk(Jk)
        }
        return ck
      }(kk, mk, Gk.notAfter) : function(kk, mk, Gk) {
        const Qk = new RegExp(mk.source, `${mk.flags.replace(/[gy]/g,"")}g`),
          hk = [];
        for (let ck = Qk.exec(kk); ck; ck = Qk.exec(kk))
          if (!Gk || Gk(ck)) {
            if (hk.push(ck), !mk.global) break;
            "" === ck[0] && (Qk.lastIndex = Mk(kk, mk, Qk.lastIndex))
          } else Qk.lastIndex = Mk(kk, mk, ck.index);
        return hk
      }(kk, mk, Gk)
    }

    function Zk(kk, mk, Gk, Qk) {
      let hk = "",
        ck = 0;
      for (const xk of dk(kk, mk, Gk)) hk += kk.slice(ck, xk.index) + Qk(xk), ck = xk.index + xk[0].length;
      return hk + kk.slice(ck)
    }

    function jk(kk, mk, Gk) {
      const Qk = [];
      let hk = 0;
      for (const ck of dk(kk, mk, Gk)) Qk.push(kk.slice(hk, ck.index)), hk = ck.index + ck[0].length;
      return [...Qk, kk.slice(hk)]
    }

    function Mk(kk, mk, Gk) {
      var Qk;
      return Gk + (mk.unicode && (null !== (Qk = kk.codePointAt(Gk)) && void 0 !== Qk ? Qk : 0) > 65535 ? 2 : 1)
    }
  },
  9578: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      f: () => Hk,
      j: () => ck,
      n: () => hk
    });
    var Qk = Gk(9517);

    function hk(kk) {
      return kk.split(" / ").pop()
    }

    function ck(kk, mk) {
      return /^-?\d+$/.test(mk) ? `${kk} ${mk}` : mk
    }

    function xk(kk, mk) {
      for (const [Gk, hk] of Object.entries(kk))
        if (Gk !== Qk.e)
          for (const [kk, Qk] of Object.entries(hk)) mk(Gk, kk, Qk)
    }

    function Hk(kk, mk) {
      xk(kk, ((kk, Gk, Qk) => {
        for (const [hk, ck] of Object.entries(Qk)) mk(kk, Gk, hk, ck)
      }))
    }
  },
  9586: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Zk,
      f: () => dk,
      j: () => Jk,
      k: () => Hk,
      n: () => jk
    });
    var Qk = Gk(9522),
      hk = Gk(9578);
    const ck = /^(deaths?|died|dies|die|dead|killed|eliminated|elimination)$/,
      xk = /^(players?|by|from|the|of|to|in|on|at|other|unknown|none|type|cause|reason)$/;

    function Hk(kk) {
      return (0, Qk.y)(kk).some((kk => ck.test(kk)))
    }

    function Jk(kk, mk, Gk) {
      const Qk = new Map(kk.map((kk => [kk.name, kk]))),
        ck = Qk.get((0, hk.n)(mk)),
        xk = Qk.get((0, hk.n)(Gk)),
        Jk = new Map,
        dk = kk.filter((kk => {
          const mk = Jk.get(kk.type),
            Gk = null !== mk && void 0 !== mk ? mk : Hk(kk.type);
          return Jk.set(kk.type, Gk), Gk
        })).sort(((kk, mk) => {
          var Gk, Qk;
          return (null !== (Gk = mk.players) && void 0 !== Gk ? Gk : -1) - (null !== (Qk = kk.players) && void 0 !== Qk ? Qk : -1) || kk.timeMs - mk.timeMs || kk.name.localeCompare(mk.name)
        }));
      if (void 0 === ck || void 0 === xk || ck.timeMs > xk.timeMs) return {
        window: null,
        atStep: [],
        elsewhere: []
      };
      const Zk = kk => {
          var mk;
          return (null !== (mk = kk.categories) && void 0 !== mk ? mk : [{
            ...kk,
            name: null
          }]).some((kk => {
            let {
              name: mk,
              timeMs: Gk
            } = kk;
            const [Qk, hk] = (kk => {
              var mk, Gk;
              const Qk = null === (mk = ck.categories) || void 0 === mk ? void 0 : mk.find((mk => {
                  let {
                    name: Gk
                  } = mk;
                  return Gk === kk
                })),
                hk = null === (Gk = xk.categories) || void 0 === Gk ? void 0 : Gk.find((mk => {
                  let {
                    name: Gk
                  } = mk;
                  return Gk === kk
                }));
              return void 0 !== Qk && void 0 !== hk && Qk.timeMs <= hk.timeMs ? [Qk.timeMs, hk.timeMs] : [ck.timeMs, xk.timeMs]
            })(mk);
            return Gk >= Qk && Gk <= hk
          }))
        },
        jk = dk.filter((kk => !Zk(kk)));
      return {
        window: {
          from: ck,
          to: xk
        },
        atStep: dk.filter(Zk),
        elsewhere: jk
      }
    }

    function dk(kk) {
      var mk, Gk;
      const [Qk] = kk.atStep, [hk] = kk.elsewhere;
      return void 0 === Qk ? null : void 0 === hk || (null !== (mk = Qk.players) && void 0 !== mk ? mk : -1) >= (null !== (Gk = hk.players) && void 0 !== Gk ? Gk : -1) ? Qk : null
    }

    function Zk(kk) {
      const mk = kk => {
          const mk = kk.name.length > kk.type.length ? (0, Qk.y)(kk.name.slice(kk.type.length)).slice(0, 1) : [];
          return (mk.length > 0 ? mk : (0, Qk.y)(kk.type)).filter((kk => !ck.test(kk) && !xk.test(kk) && !/^\d+$/.test(kk))).map(jk)
        },
        Gk = new Set(kk.atStep.flatMap(mk));
      return new Set(kk.elsewhere.flatMap(mk).filter((kk => !Gk.has(kk))))
    }

    function jk(kk) {
      return kk.length > 3 && kk.endsWith("s") && !kk.endsWith("ss") ? kk.slice(0, -1) : kk
    }
  },
  9517: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      f: () => ck,
      g: () => xk,
      i: () => hk,
      k: () => Hk,
      n: () => Zk,
      q: () => Jk
    });
    const Qk = "All Game Categories",
      hk = 120,
      ck = 200,
      xk = 500;

    function Hk(kk) {
      return JSON.stringify([kk.game_category_id, kk.event_type, kk.event_value])
    }

    function Jk(kk, mk) {
      const Gk = new Map,
        Qk = new Map;
      kk.forEach((kk => {
        Gk.set(kk, 0), Qk.set(kk, [])
      })), mk.forEach((kk => {
        var mk, hk;
        Gk.set(kk.toKey, (null !== (mk = Gk.get(kk.toKey)) && void 0 !== mk ? mk : 0) + 1), null === (hk = Qk.get(kk.fromKey)) || void 0 === hk || hk.push(kk.toKey)
      }));
      const hk = kk.filter((kk => 0 === Gk.get(kk))),
        ck = [];
      for (let Hk = 0; Hk < hk.length; Hk++) {
        var xk;
        const kk = hk[Hk];
        ck.push(kk), null === (xk = Qk.get(kk)) || void 0 === xk || xk.forEach((kk => {
          const mk = Gk.get(kk) - 1;
          Gk.set(kk, mk), 0 === mk && hk.push(kk)
        }))
      }
      return ck.length === Gk.size ? ck : null
    }

    function dk(kk) {
      let mk = 3735928559,
        Gk = 1103547991;
      for (let Qk = 0; Qk < kk.length; Qk++) {
        const hk = kk.charCodeAt(Qk);
        mk = Math.imul(mk ^ hk, 2654435761), Gk = Math.imul(Gk ^ hk, 1597334677)
      }
      return mk = Math.imul(mk ^ mk >>> 16, 2246822507) ^ Math.imul(Gk ^ Gk >>> 13, 3266489909), Gk = Math.imul(Gk ^ Gk >>> 16, 2246822507) ^ Math.imul(mk ^ mk >>> 13, 3266489909), (4294967296 * (2097151 & Gk) + (mk >>> 0)).toString(36)
    }

    function Zk(kk, mk) {
      const Gk = new Map;
      kk.forEach((kk => {
        Gk.set(kk, [])
      })), mk.forEach((kk => {
        var mk;
        null === (mk = Gk.get(kk.toKey)) || void 0 === mk || mk.push(kk.fromKey)
      }));
      const Qk = new Map;
      for (const xk of null !== (hk = Jk(kk, mk)) && void 0 !== hk ? hk : []) {
        var hk, ck;
        const kk = (null !== (ck = Gk.get(xk)) && void 0 !== ck ? ck : []).map((kk => Qk.get(kk))).sort();
        Qk.set(xk, dk(JSON.stringify([xk, kk])))
      }
      return Qk
    }
  },
  7901: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);