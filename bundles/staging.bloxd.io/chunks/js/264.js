export const id = 264;
export const ids = [264];
export const modules = {
  14125: (hh, bh, Bh) => {
    async function xh(hh) {
      const bh = await fetch(hh, {
        priority: "low"
      });
      if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
      const Bh = bh.body.getReader();
      for (; !(await Bh.read()).done;);
    }
    Bh.d(bh, {
      c: () => xh
    })
  },
  14156: (hh, bh, Bh) => {
    function xh(hh, bh) {
      let {
        afterJoin: Bh,
        joining: xh,
        idle: Vh,
        fetchFile: kh,
        Zh: Oh = () => !1
      } = bh;
      const vh = bh => {
        bh >= hh.length || Oh() || Bh((() => {
          Vh((() => {
            Oh() || (xh() ? vh(bh) : kh(hh[bh]).catch((() => {})).finally((() => {
              vh(bh + 1)
            })))
          }))
        }))
      };
      vh(0)
    }
    Bh.d(bh, {
      e: () => xh
    })
  },
  14167: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Oh,
      h: () => kh,
      k: () => Vh
    });
    class xh {
      constructor(hh) {
        this.maxMs = hh, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
      }
      get settled() {
        return "settled" === this.phase
      }
      entered() {
        "out" === this.phase && this.start()
      }
      chunkArrived() {
        "settling" === this.phase && (this.lastChunkAt = performance.now())
      }
      worldReset() {
        "out" !== this.phase && this.start()
      }
      left() {
        return this.phase = "out", clearTimeout(this.timer), this.timer = void 0, this.waiters.splice(0)
      }
      whenSettled(hh) {
        this.entered(), "settled" === this.phase ? hh() : this.waiters.push(hh)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const hh = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (hh > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), hh);
        else {
          this.phase = "settled";
          for (const hh of this.waiters.splice(0)) try {
            hh()
          } catch (bh) {
            console.error("A wait for the join's chunks failed", bh)
          }
        }
      }
    }
    const Vh = new xh(8e3),
      kh = new xh(6e4);

    function Oh() {
      Vh.chunkArrived(), kh.chunkArrived()
    }

    function vh() {
      Vh.worldReset(), kh.worldReset()
    }
  },
  14162: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Wh,
      c: () => Th,
      f: () => Hh
    });
    var xh = Bh(19),
      Vh = Bh(1230),
      kh = Bh(14167),
      Oh = Bh(23),
      vh = Bh(913);

    function Zh(hh, bh, Bh) {
      const xh = Bh => {
          (0, Vh.e)(bh(), (() => {
            "inGame" === bh() ? hh.whenSettled(Bh) : Bh()
          }))
        },
        kh = Oh.i.subscribe("appManagerUpdated|gameState", (bh => {
          if ("inGame" !== bh)
            for (const Bh of hh.left()) xh(Bh);
          else hh.entered()
        }));
      return {
        wait: {
          afterJoin: xh,
          joining: () => {
            const Bh = bh();
            return (0, Vh.h)(Bh) || "inGame" === Bh && !hh.settled
          },
          idle: Bh
        },
        settledIdle: (hh, bh) => {
          let Vh = null,
            kh = !1;
          return xh((() => {
            kh || (Vh = Bh(hh, bh))
          })), () => {
            var hh;
            kh = !0, null === (hh = Vh) || void 0 === hh || hh()
          }
        },
        stop: () => {
          Oh.i.unsubscribe(kh)
        }
      }
    }
    const Rh = () => xh.d.get("gameState"),
      nh = Zh(kh.h, Rh, vh.h),
      oh = Zh(kh.k, Rh, vh.h),
      Wh = nh.wait,
      Th = oh.wait,
      Hh = oh.settledIdle
  },
  14142: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      e: () => Zh
    });
    var xh = Bh(14148),
      Vh = Bh(14125),
      kh = Bh(8465),
      Oh = Bh(14156);

    function vh(hh, bh) {
      return hh.find((hh => {
        var Bh;
        const xh = null === (Bh = /\.([^.]+)$/.exec(hh.split("?", 1)[0])) || void 0 === Bh ? void 0 : Bh[1];
        return void 0 !== xh && bh(xh.toLowerCase())
      }))
    }
    const Zh = function(hh) {
      const bh = new Set,
        Bh = new Set,
        Vh = bh => bh.flatMap((bh => {
          const Bh = vh((0, xh.r)(bh).src, hh.canPlay);
          return void 0 === Bh ? [] : [Bh]
        }));
      return kh => {
        var vh;
        const Zh = (0, xh.h)(kh),
          Rh = [];
        bh.has(Zh) || (bh.add(Zh), Rh.push(...Vh((0, xh.l)(Zh).filter((hh => hh !== kh)))));
        const [nh, oh] = null !== (vh = [...xh.b].find((hh => {
          let [, bh] = hh;
          return bh.includes(Zh)
        }))) && void 0 !== vh ? vh : [void 0, []];
        if (void 0 !== nh && !Bh.has(nh)) {
          Bh.add(nh);
          for (const hh of oh) bh.has(hh) || (bh.add(hh), Rh.push(...Vh((0, xh.l)(hh))))
        }
        Rh.length > 0 && (0, Oh.e)(Rh, hh)
      }
    }({
      ...Bh(14162).b,
      fetchFile: Vh.c,
      canPlay: hh => !!kh.Howler.codecs(hh)
    })
  },
  14119: (hh, bh, Bh) => {
    Bh.r(bh);
    var xh = Bh(1123),
      Vh = Bh(14125),
      kh = Bh(8465),
      Oh = Bh(14134),
      vh = Bh(913),
      Zh = Bh(14142),
      Rh = Bh(7675),
      nh = Bh(14148),
      oh = Bh(2234);
    let Wh = null,
      Th = null,
      Hh = null,
      th = 0;

    function fh(hh, bh, Bh) {
      if ("loaded" !== hh.state()) return void(Th = {
        volume: bh,
        inputAt: Bh
      });
      if (Th = null, (0, oh.d)(Bh)) return;
      const xh = null !== Hh && hh._playLock ? Hh : hh.play(Oh.c);
      (0, Oh.f)(hh, .5 * bh, xh), th = Bh, hh._playLock && xh !== Hh && hh.once("resume", (() => {
        (0, oh.d)(th) && (0, Oh.f)(hh, 0, xh)
      })), Hh = hh._playLock ? xh : null
    }(0, oh.j)(((hh, bh) => {
      var Bh;
      const Vh = Wh ??= function() {
        const hh = new kh.Howl({
          src: [...(0, nh.r)("uiClick").src]
        });
        return hh.once("load", (() => {
          Th && fh(hh, Th.volume, Th.inputAt)
        })), hh
      }();
      (0, Rh.g)() && "running" !== (null === (Bh = kh.howlerOutput.ctx) || void 0 === Bh ? void 0 : Bh.state) ? (0, xh.c)(performance.now(), (() => {
        fh(Vh, hh, bh)
      })) : fh(Vh, hh, bh)
    })), (0, vh.h)((() => {
      const hh = (0, Zh.c)((0, nh.r)("uiClick").src, (hh => !!kh.Howler.codecs(hh)));
      void 0 === hh || Wh || (0, Vh.c)(hh).catch((() => {}))
    }))
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);