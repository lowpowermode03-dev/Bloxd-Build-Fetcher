export const id = 269;
export const ids = [268, 269];
export const modules = {
  54524: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      CharacterPreview: () => qk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(5760),
      Hk = Gk(767),
      Jk = Gk(4606),
      dk = Gk(4504),
      Zk = Gk(39215),
      jk = Gk(5712),
      Mk = Gk(4513),
      nk = Gk(1561),
      ek = Gk(4500),
      Xk = Gk(4506),
      Uk = Gk(38783),
      gk = Gk(1322);

    function lk(kk, mk, Gk, Qk) {
      let {
        framing: hk,
        owner: ck
      } = Gk;
      try {
        (0, nk.logClientErrorFromEveryPage)(mk, {
          site: "characterPreview",
          step: kk,
          framing: hk,
          owner: ck,
          client: Zk.g.client(),
          ...null === Qk || void 0 === Qk ? void 0 : Qk()
        })
      } catch (xk) {
        console.warn("Failed to log the character preview's failure", xk)
      }
    }
    const pk = new Set;
    const qk = (0, ck.memo)((0, ck.forwardRef)((function(kk, mk) {
      let {
        onReady: Gk,
        onDrawn: Qk,
        onLateDrawn: nk,
        onSetupFailed: qk,
        owner: Ck = "other",
        framing: Rk = "player",
        forcedCosmetics: Pk,
        ij: Lk,
        emotePlaySeq: ik,
        turntableFromYaw: Ik = null,
        nametag: Tk,
        loadingCover: vk = !0,
        loadingOutfit: Sk,
        zoom: uk,
        still: Dk = !1,
        xx: ak = !1
      } = kk;
      const wk = (0, ck.useRef)(null),
        {
          width: Ek,
          height: Yk
        } = (0, xk.b)(wk),
        Ok = (0, ck.useRef)(null),
        Kk = (0, ck.useRef)({}),
        bk = (0, ck.useRef)({}),
        [tk, Bk] = (0, ck.useState)(0),
        Nk = (0, ck.useRef)(0),
        Wk = tk > 0,
        Vk = (0, ck.useRef)(Gk);
      Vk.current = Gk;
      const zk = (0, ck.useRef)(Qk);
      zk.current = Qk;
      const Ak = (0, ck.useRef)(nk);
      Ak.current = nk;
      const yk = (0, ck.useRef)(qk);
      yk.current = qk;
      const Fk = (0, ck.useRef)(null),
        fk = (0, ck.useRef)(!1),
        rk = (0, ck.useRef)(Tk);
      rk.current = Tk;
      const sk = (0, ck.useRef)(uk);
      sk.current = uk;
      const km = (0, ck.useRef)(uk),
        mm = (0, ck.useRef)(0),
        Gm = (0, ck.useRef)(!1),
        [Qm, hm] = (0, ck.useState)(!0),
        cm = (0, ck.useRef)(!0),
        xm = (0, ck.useCallback)((kk => {
          cm.current = kk, hm(kk)
        }), []),
        Hm = vk && Qm,
        [Jm, dm] = (0, ck.useState)(Hm),
        [Zm, jm] = (0, ck.useState)(!1);
      Jm !== Hm && (dm(Hm), jm(!Hm && vk));
      const Mm = (0, ck.useCallback)((() => {
          jm(!1)
        }), []),
        [nm, em] = (0, ck.useState)(),
        Xm = Object.keys(Kk.current).length > 0 ? Kk.current : null !== Sk && void 0 !== Sk ? Sk : {},
        Um = null !== nm && void 0 !== nm ? nm : (0, Xk.v)(Xm, Pk),
        gm = (0, ck.useRef)({
          framing: Rk,
          owner: Ck
        }),
        lm = (0, ck.useCallback)((() => {
          const kk = Ok.current,
            mk = Boolean(zk.current) && !fk.current,
            Gk = cm.current;
          if (!kk || !mk && !Gk || !Gm.current) return;
          const Qk = {};
          Fk.current = Qk, queueMicrotask((() => {
            if (Fk.current !== Qk) return;
            Gk && Ok.current === kk && em((0, Xk.v)(Kk.current, bk.current));
            const hk = Promise.all(Hk.s.map((mk => kk.untilDrawn(mk)))),
              ck = hk.then((() => function(kk) {
                var mk;
                const Gk = null === (mk = kk.untilShown) || void 0 === mk ? void 0 : mk.call(kk);
                return Gk ? new Promise((kk => {
                  const mk = setTimeout(kk, 1e4);
                  Gk.finally((() => {
                    clearTimeout(mk), kk()
                  }))
                })) : Promise.resolve()
              }(kk))).then((() => {
                var mk;
                return !(null !== (mk = kk.cantDraw) && void 0 !== mk && mk.call(kk))
              }), (mk => (console.error("Failed to draw the character preview", mk), Ok.current === kk && Fk.current === Qk && kk.isReady() && lk("draw", mk, gm.current), !1))),
              xk = new Promise((kk => {
                setTimeout((() => {
                  kk("capped")
                }), 1e4)
              })),
              Jk = hk.then((() => "ended"), (() => "ended"));
            Promise.race([Jk, xk]).then((kk => "capped" === kk ? kk : ck)).then((hk => {
              if (Ok.current !== kk || Fk.current !== Qk) return;
              Gk && cm.current && xm(!1);
              const xk = zk.current;
              mk && !fk.current && xk && (fk.current = !0, "capped" === hk ? function(kk, mk, Gk, Qk, hk) {
                pk.has(Gk.owner) || (pk.add(Gk.owner), lk("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), Gk, (() => {
                  var mk;
                  return {
                    ...null === (mk = kk.drawWaitState) || void 0 === mk ? void 0 : mk.call(kk),
                    ...(0, Uk.deviceLogFields)()
                  }
                }))), Qk(!1), mk.then((kk => {
                  kk && hk()
                }))
              }(kk, ck, gm.current, xk, (() => {
                var mk;
                Ok.current === kk && Fk.current === Qk && kk.isReady() && (null === (mk = Ak.current) || void 0 === mk || mk.call(Ak))
              })) : xk(hk))
            }))
          }))
        }), [xm]);
      return (0, ck.useImperativeHandle)(mk, (() => {
        const kk = (kk, mk) => {
          var Gk;
          (Kk.current[kk] = mk, null !== Pk && void 0 !== Pk && Pk[kk]) || (null === (Gk = Ok.current) || void 0 === Gk || Gk.setCosmetic(kk, mk), lm())
        };
        return {
          updateCosmetic: kk,
          setAllCosmetics(mk) {
            for (const Qk of Hk.s) {
              var Gk;
              kk(Qk, null !== (Gk = mk[Qk]) && void 0 !== Gk ? Gk : (0, Jk.c)(Qk))
            }
          },
          isReady() {
            var kk, mk;
            return null !== (kk = null === (mk = Ok.current) || void 0 === mk ? void 0 : mk.isReady()) && void 0 !== kk && kk
          },
          resetCamera() {
            var kk;
            null === (kk = Ok.current) || void 0 === kk || kk.resetCamera()
          },
          setOrbit(kk) {
            var mk;
            null === (mk = Ok.current) || void 0 === mk || mk.setOrbit(kk)
          },
          turnCamera(kk) {
            var mk;
            const Gk = dk.e[Rk];
            null === (mk = Ok.current) || void 0 === mk || mk.setOrbit({
              ...Gk,
              yaw: Gk.yaw + kk
            })
          },
          async ensureReadyForCapture(kk) {
            var mk;
            await (null === (mk = Ok.current) || void 0 === mk ? void 0 : mk.untilDrawn(kk))
          },
          getDevTools() {
            var kk;
            return null !== (kk = Ok.current) && void 0 !== kk && kk.isReady() ? Ok.current.dev : null
          },
          hideNametag() {
            var kk;
            return mm.current++, null === (kk = Ok.current) || void 0 === kk || kk.setNametag(null), () => {
              var kk, mk;
              (mm.current--, 0 === mm.current) && (null === (kk = Ok.current) || void 0 === kk || kk.setNametag(null !== (mk = rk.current) && void 0 !== mk ? mk : null))
            }
          }
        }
      }), [Pk, Rk, lm]), (0, ck.useEffect)((() => {
        const kk = jk.e.register(Ck);
        let mk = !0;
        return (() => {
          const kk = Zk.g.openCharacter(wk.current, Rk);
          Ok.current = kk, bk.current = {}, Bk(0), kk.ready.then((() => {
            mk && Ok.current === kk && (Nk.current++, Bk(Nk.current), km.current = sk.current, void 0 !== sk.current && kk.setZoom(sk.current), Vk.current())
          })).catch((Gk => {
            var Qk;
            (console.error("Failed to set up the character preview", Gk), mk && Ok.current === kk) && (xm(!1), lk("setup", Gk, gm.current), null === (Qk = yk.current) || void 0 === Qk || Qk.call(yk))
          }))
        })(), () => {
          mk = !1, kk();
          Ok.current.close(), Ok.current = null
        }
      }), []), (0, ck.useEffect)((() => {
        Ok.current.setStill(Dk)
      }), [Dk]), (0, ck.useEffect)((() => {
        Ek <= 0 || Yk <= 0 || Ok.current.resize(Ek, Yk)
      }), [Ek, Yk]), (0, ck.useEffect)((() => {
        if (!Wk || km.current === uk) return;
        km.current = uk;
        const kk = Ok.current;
        void 0 === uk ? (kk.resetCamera(), kk.setOrbit(dk.e[Rk])) : kk.setZoom(uk)
      }), [uk, Wk, Rk]), (0, ck.useEffect)((() => {
        if (0 === tk) return;
        const kk = bk.current;
        for (const mk of Hk.s) {
          const Gk = null === Pk || void 0 === Pk ? void 0 : Pk[mk],
            Qk = kk[mk];
          Gk && Gk !== Qk ? Ok.current.setCosmetic(mk, Gk) : !Gk && Qk && Kk.current[mk] && Ok.current.setCosmetic(mk, Kk.current[mk])
        }
        bk.current = {
          ...Pk
        }, Gm.current = !0, lm()
      }), [Pk, tk, lm]), (0, ck.useEffect)((() => {
        Wk && Ok.current.playEmote(null !== Lk && void 0 !== Lk ? Lk : null)
      }), [Lk, ik, Wk]), (0, ck.useEffect)((() => {
        Wk && Ok.current.showScene(ak)
      }), [ak, Wk]), (0, ck.useEffect)((() => {
        Wk && 0 === mm.current && Ok.current.setNametag(null !== Tk && void 0 !== Tk ? Tk : null)
      }), [Tk, Wk]), (0, ck.useEffect)((() => {
        if (!Zm) return;
        const kk = window.setTimeout(Mm, 500);
        return () => {
          window.clearTimeout(kk)
        }
      }), [Zm, Mm]), (0, ck.useEffect)((() => {
        if (!Wk || null === Ik || Hm) return;
        const kk = Ok.current,
          {
            pitch: mk,
            radius: Gk
          } = dk.e[Rk];
        if (kk.setOrbit({
            yaw: (0, Xk.s)(Ik),
            pitch: mk,
            radius: Gk
          }), (0, Mk.c)()) return () => {
          Ok.current === kk && kk.resetCamera()
        };
        const Qk = performance.now();
        let hk = 0;
        const ck = xk => {
          Ok.current === kk && (kk.setOrbit({
            yaw: Ik + (xk - Qk) / 6e3 * 2 * Math.PI,
            pitch: mk,
            radius: Gk
          }), hk = requestAnimationFrame(ck))
        };
        return hk = requestAnimationFrame(ck), () => {
          cancelAnimationFrame(hk), Ok.current === kk && kk.resetCamera()
        }
      }), [Wk, Ik, Hm]), (0, gk.jsx)("div", {
        className: hk()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: Hm
        }),
        ref: wk,
        children: (Hm || Zm) && (0, gk.jsx)(ek.f, {
          framing: Rk,
          turntableFromYaw: Ik,
          zoom: uk,
          outfit: Um,
          leaving: !Hm,
          onGone: Mm
        })
      })
    })))
  },
  38783: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      deviceLogFields: () => xk
    });
    var Qk = Gk(3117),
      hk = Gk(948);

    function ck(kk) {
      return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? String(kk) : "unknown"
    }

    function xk() {
      var kk;
      return {
        gpu: null !== (kk = (0, hk.A)()) && void 0 !== kk ? kk : "unknown",
        deviceMemory: ck((0, Qk.v)()),
        cores: ck(navigator.hardwareConcurrency)
      }
    }
  },
  39223: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      d: () => dk
    });
    var Qk = Gk(2024),
      hk = Gk(4504);

    function ck(kk) {
      var mk;
      return {
        ...hk.e.store,
        yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
      }
    }

    function xk(kk, mk) {
      kk instanceof Promise ? kk.then(mk).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : mk(kk)
    }
    class Hk {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var mk;
        this.view = kk, null === (mk = this.opened) || void 0 === mk || mk.show(kk)
      }
      resize(kk, mk) {
        var Gk;
        this.size = {
          width: kk,
          height: mk
        }, null === (Gk = this.opened) || void 0 === Gk || Gk.resize(kk, mk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class Jk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), xk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [mk, Gk] of this.cosmetics) kk.setCosmetic(mk, Gk);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, mk;
        return null !== (kk = null === (mk = this.opened) || void 0 === mk ? void 0 : mk.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, mk) {
        var Gk;
        this.cosmetics.set(kk, mk), null === (Gk = this.opened) || void 0 === Gk || Gk.setCosmetic(kk, mk)
      }
      setNametag(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setNametag(kk)
      }
      playEmote(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.playEmote(kk)
      }
      setArmour(kk) {
        var mk;
        this.armour = kk, null === (mk = this.opened) || void 0 === mk || mk.setArmour(kk)
      }
      showScene(kk) {
        var mk;
        this.sceneShown = kk, null === (mk = this.opened) || void 0 === mk || mk.showScene(kk)
      }
      setParked(kk) {
        var mk;
        this.parked = kk, null === (mk = this.opened) || void 0 === mk || mk.setParked(kk)
      }
      setStill(kk) {
        var mk;
        this.still = kk, null === (mk = this.opened) || void 0 === mk || mk.setStill(kk)
      }
      setOrbit(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setZoom(kk)
      }
      async untilDrawn(kk) {
        var mk;
        await this.ready, await (null === (mk = this.opened) || void 0 === mk ? void 0 : mk.untilDrawn(kk))
      }
      async untilShown() {
        var kk, mk;
        await this.ready, await (null === (kk = this.opened) || void 0 === kk || null === (mk = kk.untilShown) || void 0 === mk ? void 0 : mk.call(kk))
      }
      drawWaitState() {
        var kk, mk, Gk;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (mk = (Gk = this.opened).drawWaitState) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, mk, Gk;
        return null !== (kk = null === (mk = this.opened) || void 0 === mk || null === (Gk = mk.cantDraw) || void 0 === Gk ? void 0 : Gk.call(mk)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        this.size = Gk, null === (kk = this.opened) || void 0 === kk || kk.resize(...Gk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const dk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(kk) {
        return new Hk(this.current().openMob(kk))
      }
      openPet(kk) {
        return new Hk(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new Hk(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      openCharacter(kk, mk) {
        return new Jk(this.current().openCharacter(kk, mk))
      }
    }
  },
  39215: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk.c,
      f: () => ck,
      g: () => Qk.d
    });
    var Qk = Gk(39223);
    class hk {
      constructor() {
        this.client = "wasm"
      }
      open(kk) {
        return Gk.e(228).then((() => Gk(13108))).then((kk => kk.loadWasmPreviews())).then((() => {
          const mk = Qk.d.hostNow();
          if (mk === this) throw new Error("the wasm client's previews set no host");
          return kk(mk)
        }))
      }
      openMob(kk) {
        return this.open((mk => mk.openMob(kk)))
      }
      openPet(kk) {
        return this.open((mk => mk.openPet(kk)))
      }
      openMobLineup(kk) {
        return this.open((mk => mk.openMobLineup(kk)))
      }
      openCharacter(kk, mk) {
        return this.open((Gk => Gk.openCharacter(kk, mk)))
      }
    }

    function ck(kk) {
      return Qk.d.openMobLineup(kk)
    }
    Qk.d.setDefaultHost((() => new hk))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);