export const id = 22;
export const ids = [22];
export const modules = {
  42840: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      h: () => aK,
      j: () => AK
    });
    var pK = iK(59);

    function aK(KK) {
      return VK(KK, rK)
    }

    function AK(KK) {
      return VK(KK, QK)
    }

    function XK(KK) {
      return `${Math.floor(KK/60)}:${String(KK%60).padStart(2,"0")}`
    }

    function VK(KK, wK) {
      const [, iK] = (0, pK.useState)(null);
      return (0, pK.useEffect)((() => {
        if (0 === KK) return;
        const pK = window.setInterval((() => {
          const pK = wK(KK);
          iK((wK => (null === wK || void 0 === wK ? void 0 : wK.endsAt) === KK && wK.value === pK ? wK : {
            endsAt: KK,
            value: pK
          }))
        }), 250);
        return () => {
          window.clearInterval(pK)
        }
      }), [KK, wK]), wK(KK)
    }

    function rK(KK) {
      return (KK - performance.now()) / 1e3
    }

    function QK(KK) {
      return Math.max(0, Math.ceil(rK(KK)))
    }
  },
  42857: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK
    });
    const pK = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function aK(KK, wK, iK) {
      const aK = Math.abs(KK - wK),
        AK = Date.now() - iK;
      for (const XK of pK)
        if (KK < XK.maxDist) return aK >= XK.hardUpdateDist || AK > XK.timeBetweenSoftChecks && aK >= XK.softUpdateDist;
      return !1
    }
  },
  43725: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK
    });
    var pK = iK(43733);
    async function aK() {
      const {
        averageColors: KK
      } = await iK.e(9).then((() => iK(40069)));
      return new pK.b(KK)
    }
  },
  66442: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK
    });
    var pK = iK(42857),
      aK = iK(1496),
      AK = iK(1538),
      XK = iK(66215),
      VK = iK(66449);
    class rK {
      constructor(KK, wK) {
        var iK;
        this.classes = KK, this.distanceKey = wK, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Ij = !1, this.Mq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Mq), null === (iK = window.visualViewport) || void 0 === iK || iK.addEventListener("resize", this.Mq)
      }
      bindMarker(KK) {
        const wK = this.refs.get(KK);
        if (wK) return wK;
        const iK = wK => {
          var pK;
          null === (pK = this.markers.get(KK)) || void 0 === pK || pK.stopObserving(), this.markers.delete(KK), wK && !this.Ij ? (this.markers.set(KK, this.mount(wK)), this.refs.set(KK, iK)) : this.refs.delete(KK)
        };
        return this.refs.set(KK, iK), iK
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(KK) {
        this.render = KK
      }
      update(KK, wK, iK, pK, aK) {
        const AK = this.markers.get(KK);
        AK && (AK.target ??= [0, 0, 0], AK.target[0] = wK, AK.target[1] = iK, AK.target[2] = pK, this.place(AK), this.Ra(AK, aK && Math.hypot(wK - aK[0], iK - aK[1], pK - aK[2])))
      }
      toggleClass(KK, wK, iK) {
        var pK;
        null === (pK = this.markers.get(KK)) || void 0 === pK || pK.root.classList.toggle(wK, iK)
      }
      dispose() {
        var KK;
        this.Ij = !0, window.removeEventListener("resize", this.Mq), null === (KK = window.visualViewport) || void 0 === KK || KK.removeEventListener("resize", this.Mq);
        for (const wK of this.markers.values()) wK.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(KK) {
        const {
          render: wK,
          viewport: iK
        } = this;
        if (!wK || !KK.target) return;
        const pK = (50 - wK.screenBandPct.y) / 100 * iK.height,
          aK = {
            x: KK.halfSize.width + 8,
            top: KK.halfSize.height + 8,
            bottom: KK.halfSize.height + KK.labelsBelow + pK
          },
          AK = wK.projectWorldPosToViewport(KK.target),
          rK = null !== AK && void 0 !== AK ? AK : wK.projectWorldPosToScreenPos(KK.target),
          QK = (0, VK.d)({
            x: rK.x,
            y: rK.y,
            text: AK
          }, aK, iK);
        (0, XK.c)(KK.root, Math.round(100 * QK.x) / 100, Math.round(100 * QK.y) / 100)
      }
      Ra(KK, wK) {
        if (null === wK) return void(null !== KK.metres && (KK.metres = null, KK.distance.textContent = ""));
        const iK = Date.now();
        (null === KK.metres || (0, pK.e)(wK, KK.metres, KK.metresShownAt)) && (KK.metres = Math.round(wK), KK.metresShownAt = iK, KK.distance.textContent = (0, aK.z)(AK.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(KK.metres)
        }))
      }
      mount(KK) {
        const wK = {
            root: KK,
            distance: KK.querySelector(`.${this.classes.distance}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          iK = KK.querySelector(`.${this.classes.labels}`),
          pK = new ResizeObserver((() => {
            wK.halfSize = {
              width: Math.max(KK.offsetWidth, iK.offsetWidth) / 2,
              height: KK.offsetHeight / 2
            }, wK.labelsBelow = iK.offsetTop + iK.offsetHeight - KK.offsetHeight, this.place(wK)
          }));
        return pK.observe(KK, {
          box: "border-box"
        }), pK.observe(iK, {
          box: "border-box"
        }), wK.stopObserving = () => {
          pK.disconnect()
        }, wK
      }
    }
  },
  66034: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      c: () => XK,
      g: () => VK,
      h: () => QK,
      l: () => UK,
      m: () => vK,
      p: () => WK
    });
    const pK = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aK = [0, 1, 2, 0, 2, 3],
      AK = [4, 5];

    function XK(KK, wK, iK, pK, aK) {
      for (let XK = 0; XK < 6; XK++) AK.includes(XK) === aK && sK(KK, wK, iK, pK, XK)
    }

    function VK(KK, wK, iK, pK) {
      for (let aK = 0; aK < 6; aK++) sK(KK, wK, iK, pK, aK)
    }

    function rK(KK, wK, iK, pK, aK) {
      for (let AK = 0; AK < 3; AK++) {
        const [XK, rK] = [(AK + 1) % 3, (AK + 2) % 3];
        for (const QK of [-1, 1])
          for (const WK of [-1, 1]) {
            const UK = [iK[0], iK[1], iK[2]];
            UK[XK] += QK * pK[XK] / 2, UK[rK] += WK * pK[rK] / 2;
            const vK = [aK, aK, aK];
            vK[AK] = pK[AK] + aK, VK(KK, wK, UK, vK)
          }
      }
    }

    function QK(KK, wK, iK, AK, XK) {
      for (let VK = 0; VK < 6; VK++)
        for (const rK of [0, 1]) {
          const [QK, WK, UK] = [rK + 2, rK + 1, (rK + 3) % 4], vK = KK.length / 3;
          for (const [wK, aK] of [
              [rK, WK],
              [QK, WK],
              [QK, UK],
              [rK, UK]
            ])
            for (let rK = 0; rK < 3; rK++) {
              const QK = pK[3 * (4 * VK + wK) + rK],
                WK = pK[3 * (4 * VK + aK) + rK];
              KK.push((QK + (WK - QK) * XK) * AK / 2 + iK[rK])
            }
          for (const KK of aK) wK.push(vK + KK)
        }
    }

    function WK(KK, wK, iK) {
      const pK = [wK[0] - KK[0], wK[1] - KK[1], wK[2] - KK[2]],
        aK = [(KK[0] + wK[0]) / 2, (KK[1] + wK[1]) / 2, (KK[2] + wK[2]) / 2],
        AK = [];
      for (let XK = 0; XK < 3; XK++) {
        const VK = (XK + 1) % 3,
          rK = (XK + 2) % 3;
        for (const QK of [KK[VK], wK[VK]])
          for (const WK of [KK[rK], wK[rK]]) {
            const KK = [0, 0, 0],
              wK = [iK, iK, iK];
            KK[XK] = aK[XK], wK[XK] = pK[XK] + iK, KK[VK] = QK, KK[rK] = WK, AK.push([KK, wK])
          }
      }
      return AK
    }

    function UK(KK, wK, iK) {
      const pK = wK[0][0],
        aK = [],
        AK = [];
      for (const [XK, rK] of wK) VK(aK, AK, [XK[0] - pK[0], XK[1] - pK[1], XK[2] - pK[2]], rK);
      return KK.createGameMesh({
        positions: aK,
        indices: AK
      }, iK, pK)
    }

    function vK(KK, wK, iK, pK) {
      const aK = [],
        AK = [];
      for (const [XK, rK, QK, WK, UK, vK] of wK) VK(aK, AK, [WK + .5, UK + .5, vK + .5], [XK, rK, QK]);
      return KK.createGameMesh({
        positions: aK,
        indices: AK
      }, iK, pK)
    }

    function sK(KK, wK, iK, AK, XK) {
      let [VK, rK, QK] = iK, [WK, UK, vK] = AK;
      const sK = KK.length / 3;
      for (let aK = 4 * XK; aK < 4 * XK + 4; aK++) KK.push(pK[3 * aK] * WK / 2 + VK, pK[3 * aK + 1] * UK / 2 + rK, pK[3 * aK + 2] * vK / 2 + QK);
      for (const pK of aK) wK.push(sK + pK)
    }
  },
  66204: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      g: () => VK
    });
    var pK = iK(146),
      aK = iK(39822),
      AK = iK(6918);

    function XK(KK) {
      const wK = (0, AK.b)(KK);
      return (0, pK.zb)(KK, void 0 === wK ? void 0 : (0, aK.displayNameOf)(wK))
    }

    function VK(KK, wK) {
      return KK(XK(wK))
    }
  },
  66463: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => lX
    });
    const pK = ["market", "demolition", "mining", "woodcutting", "farming"];
    var aK = iK(59),
      AK = iK(29),
      XK = iK(66470),
      VK = iK(5038),
      rK = iK(5036),
      QK = iK(66442),
      WK = iK(3815);
    const UK = "greenvilleBackpackView";
    class vK {
      constructor(KK, wK) {
        this.OU = KK, this.onCentredBurst = wK, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      BU(KK) {
        if ("hide" === KK[0]) this.view = null;
        else if ("show" === KK[0]) {
          var wK, iK;
          const [, pK, aK, AK, XK] = KK;
          this.view = {
            bag: pK,
            capacity: aK,
            shardsPerItem: AK,
            pile: XK.flatMap((KK => {
              let [wK, iK] = KK;
              return Array(iK).fill(wK)
            })),
            total: XK.reduce(((KK, wK) => {
              let [, iK] = wK;
              return KK + iK
            }), 0),
            contents: XK,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (wK = null === (iK = this.view) || void 0 === iK ? void 0 : iK.unload) && void 0 !== wK ? wK : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${KK[0]} with no backpack shown`);
          if ("unload" === KK[0]) {
            const wK = this.view.total >= this.view.capacity && !(0, WK.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: KK[1],
                bursting: wK
              }
            }, wK && this.startBurst()
          } else {
            var pK, aK;
            const wK = KK[1],
              iK = this.view.contents.find((KK => {
                let [iK] = KK;
                return iK === wK
              })),
              AK = this.view.contents.filter((KK => {
                let [iK] = KK;
                return iK !== wK
              })),
              XK = null !== (pK = null === iK || void 0 === iK ? void 0 : iK[1]) && void 0 !== pK ? pK : 0,
              VK = null !== (aK = null === iK || void 0 === iK ? void 0 : iK[2]) && void 0 !== aK ? aK : 0;
            "shard" === KK[0] ? this.view = {
              ...this.view,
              contents: [...AK, [wK, XK, VK + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...AK, [wK, XK + 1, 0]],
              pile: [...this.view.pile, wK],
              arrival: {
                item: wK,
                token: ++this.arrivalToken,
                fromShards: VK > 0
              }
            }
          }
        }
        this.OU(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var KK;
          this.burstTimer = null;
          const wK = null === (KK = this.view) || void 0 === KK ? void 0 : KK.unload;
          wK && (this.view = {
            ...this.view,
            unload: {
              ...wK,
              bursting: !1
            }
          }, this.OU(this.view))
        }), 900)
      }
    }
    var sK = iK(1340),
      jK = iK.n(sK),
      tK = iK(42830),
      RK = iK(2908),
      cK = iK(6118),
      PK = iK(1966);
    const uK = iK.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const YK = iK.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var qK = iK(1368);
    const gK = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPQAAAF1CAYAAADftMc3AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAgAElEQVR42u3dCZgsV1k38Pk+c++dXqd79n1funt6uqd79qVn37e75M7dl5CEkIQsJCRAEiAJBAUUWURRfCAIRlBABP2QRUBQZBFBPhBBBZVFg5oQboCEkHuP76nu6qmuPrVX9VTVOfU8/yeQyZ1770z95j116pz3lJXt4zV0zdJAGbvYxS7nX0MXF25KnZ5BkJ9APpE+M/uq9PnZ7cT5yVr21WEXuxxyzc3NXZW+sPi2HGZiBk9nvpk6O/eOoTOzNw1fmEmxrxq72GXDK33N3DiA/aocZok8mTo9+/H02bmHIFup3UwN+2qyi137eA1fWLhFB2Rihi7M4/wjDNMfTp+be97gmblB9hVmF7tKcHXfun4I8L3DZMykXBq6OPex1JmZVw6em98cOj1Xzb767GKXmVX54vxU+vTM10qAmZyL8/8weGb27VDJb0idnE+y7wi72KXzGjo3d/vwxQUkTkkgSyR1ZvYJwP3R5MnMg4MnZjb6dycqzfr77kRDM+vdZYfYd55d7oJ8w7Y3fX7+nSTMeoCbiFkqX0+emH7b4InMc9OnMwnNkPuqG7di4Q9tRcMIZzsa/vxGpPKNG5Hw6c2eik52R7DLsVfq4sIMIP2GWsxyyM2CrICZlB/Bc/hHBk/NPJA6ObU+cGY6LPX33YqEtzej4f/gMRMTC39vKxZ632ak8q7NWDizGys7yO4UdjlgiD1/p1HI+VyzWJASQZZM+vTs1wZPZn4Xcn3i5Fwc/303Y5UPykKWz+c2o5Wvhx8Gp1b6KjrY3cMu21xT104Fhs7PP2IVZqmUCjNU64IM706gpdHWZwxgLggMzdFGNPzdzUjovfBD4oVQ0afn5squYncWu0p+JU9MzQOeb5USshrgVmGe3Eyh9YEa8yBL58pGX+grSz2hr7C7jF0luWD4ebdUdSw1ZlLMxjw714dMrcoKmekM/nykyf8edqexy1rIR+ZCqZOZ92h9ni0lZmPICyGPHB+HIXYL2gRk4liBeb2v8qmJtgBKNfoQA80ua2exT0wvAc5/MWPmuZSQ1QMvxDy1OYjW4zVEzFqBq6nKy72hHw83+znMDDS7rH1ePjXzYrNeI9kBs9QzOI95DobYaiErIVeDebY7hIYA8+CZmTfDD5fzGPRwe8WH2Z3HLlOv0aOLVbDo4r1uxSz+842dnETLEkNsPVGCvBatRJPtgSzmUxkusFecz39CPgCNIF4yeHrmPjxCiu3O+dldyS5dF6z4WoVXUv8KcXVV5jO9BbPY/dUlgYyzFKlEIy2SmInB+8Rhh9mXk6cybwHkFwdOT0TYncouZczn5u/lIMulxJj5m14YszAvLETQkf7KkmGe7QppgpwHDavoYE+4KPM/TJ+Z+xB8nntTZzOLifMrPnYHs4u7cAsgqAB/rIhZJXArMUtF0xD7xCRaH2/lMJNi+hA7JjvE1gk6G+HXIHUq83fpszO/CfMBF5IXpnvZnU3jK6nzMxsA87u6MIti5tBYC2Y54GLMma1BdDhRLYlZC3I1VXkxWqV5iK0WtPLXYfpR+OcHB89m7oEtrQtDNwx52R1f5ua12LMvMwOymZiNQi4I16tsL4vzfZohS0XVQpGuCg7y0IWFbC7qixi0ka8JbCP9Ej+rPnbNcg9T4IaqfCIzBUs4vwjDbHdiFkEeOTaG1sZaTMO8HSNnbxa7Ck20Bwsxk752OkCb9TUizaoPX7M0N7E74WFCHHZFj00cjawPIS6bw0/Ej078CPYHcwstnDrElsI8vZZEh+NVlkIWZiVWhUZbA8qYpSID2gLMxKQvLnxx+OLSb4xcWDyXvm6um4lxEmhRoutDT/cfHn0scXzyKdgfjKSquGmQRQALYhDz3GwPQKzKxXrMc7mFIrogywGHZ/9SQJbJDyB/PHTNwotHnrM8O3fNXDlT5BDQRORQxQeOjj+RODEFUGZLg1kLcPEQ+ygMsUdbBJilYg7mjXg1zGIHzcd8fj6/9j3/eXMpIeai0UIuXxg6O/umobMzZ4ZOLnQxVQ4CLUxsewQHqvgYVPGpp7lh+oUF6zGrzNRaAh0ZqFaBWRm4mqq8DAtFhpp81mGWAK0FuAWYSfl+6tTM+9PnZu+G12Yzsd1d1qXFQaCLEj88+kT82PgTyRPwPhSG6aWGzA2xZ7p1Qi4OdBbhIocZtjtyGyryeE5mzMesEjQxFxdKhVniNJSZz6fOzr4xdW729MiZad291rYilSuwPv47W9HKv1iPhh9ahzZQK11+dnySlaCLsjP2FFfFd6e5Kg7tfS2DPHJ0FK2rGmJrw0wKhoyXik60BoowS0U3ZCOgDcyqG4Us0/zxe7C0+H1wSMJd6VOzGXgvfkDpXt2MVd0r07vtH6E548MbfeEb12OhFANtJWhRIhvDKLo18kRsZ/SJgWOT8D502hTM06sD6Ei82nLIfBb7wtwQm8N8UhmzFuBy+8cNY9Ywq242Zpklwlcgn4PVba9PnZk7NXhqrp2/R9e7/TXb0cr3a9x7fmkrGvr4RrTylfD6cGu7N1DNQFsIuiibI0/FtkYf6z8y/nOYVYebXRvmhZketAMVUxgrMWc6gnuQTY5SdxfTISsA37eDEi7Mf3d6M/mZzXjVj0zpFBMNfwOG7G/fiIWft9UfSjLQVoImBap4NFfFEyeniJAnVuJoNd1UhJkUMzCvwucZb/EXYOZvQKOQVXV7UQPaimd3Awcl6G3LPLsUs7rt0483IqGPQQfWV8x3B193NBKoYqCtBF1UxYd/Ft0ceSx+dPyZxC4Ah3fjmWQDNyE11xtGCzDLvNqbhacGuBC5qiE2nsVu9hExGwWtZedafsa6xJhLdVDCyOkMWp5oL1kPt/VI6JmptsBjrEKXGvTGUFEmEg2/wKDFme0Jobm+KrTSl/2myaEu2GghM8ROw/MyXlzDR7zDzGrMYtAFsWpWXedBCXoxT+0MobVEreHeberbPoWfGMGvGZt832OgbQB6fKABkUCTUlDFIwTMhHBD7FZ/AWYpCPzHrYAsC9rKWXUT2jKr/bvNLUUN927TgnmuK/gU37+NgXYgaHEysDxzDmAvAfC13lDRjbMA/x4vElGDWQiaFDMwE0FbPategoMSRk9No6XxNsO921QPsbm2T9nVfAy0m0B3FGemNws5A00IMGQ88aYGsxJouaG6LtClmlW3uL/69OFh7vCCUnWKWY7iDTP+/Ay+eJ84vF25PX1yaty5oA+PMtCiTHdWZKtyDrTaIasqyAZbOnGgTYK83wclzMMsdqmaMXJDbH7DjOD9utI+8fTZ2demzs1fnTg71+wY0P07o0gcqkHzE2AQPKtuBmizWjqZVZ3386CEsTMwi21wiK0FMx5iT/EbZkQLZhTXvRd+T74NhzL+wdCZ2dvgf485CrQa4DSAxr9HbGv4Sfz7ww6zyyn8jT4/pwm0mZ1gzABtSjtmvUNsmMXeTtYZ7t2meogNcySjLX7JFXCKm1jkvydPD5+b/zRU8dekz8wcS51abnQMaFJoAU34YXaZ/zPB8AxBx00iaCtaOgmf6Usxq25m48cFmMU22rtNU2dVwhBbCXTRf6P9+/UvkN9Pnc7cmtzNjDoKNGy4KAhFoItHK5sjl7gqfnzqEu74Aj+1LWnpRAJt5ay6GZjHTk+jtYk2w40lVA+xoVPMVK6zqtJadcWtpTq+Z6IGjk8NnZ37FGwnfXXy1PTRoXOZBseAJoUW0BxqPGoRPJ6oHapraeukFrRZs+pGMWdgiL2TrLWs7VPR4QXwvIzbPnFAVaxVV9wnbgyzVP4J8i4Y3d2SOjU37CjQJOC0gJYaqsePTVwSDtW1tHTSAnq/D0pYWIxa3oyxoO1Tj+jwAhULaRS3jZoLWSo/g3wyeXr6V2A0dXhkd67eMaDFoQy05FA9uTt1BS+XVNPdxRTMFh6UMA5rsddhLXapMG/2V+VnsQuG0CpWxSluIbUes1QX12/BcUfvHDw78/z0mekhx4DWhtx9oIveGuyMXI4fHn984OrJJ/E3Nn1+QTPo/eyvPr2dRjuJWsO92zR1Vm0JkGeqVayK0/I1KCFmUn4Cj22fgMm2X06dm9mJn16scwxoaeAUgCZ2fBm9FD8y/hjXCOIk3viQsR3k7BA7Yrh3mxbMs7nDCyRfPalY3qr3a8H9sC0dZomGmJlvQs+234MFMDfF1tO3OAY0aYJNsNuqcOmmG0GLJhTx7wHft8vxIxOPWz2rrmqIDWux18fbTGv7pNhZFf6borZPCqClFsbompiU+T1LAlkQ3AykezH5496l9FsdDZrPZLJBEqYScieDFkY4qx4/Cr3bTJxVV5zF3k7BELvG0rZPQsx4FluuKpM2rsgtW9X82lAjOCsx92+Poo5M7OftU1HUNZ94LTWgpYC7DTRpVh1+zeNGZtVlh9gLkZI0Y+TDd1ZVe9iAmmWsakGbes6aCelbTT2NIfOhGrRSeND45nE4aOKsevzI2GNqZ9VJmTg1hVbHWg33blOLeQ0mvsbbAnnMRkEXRO1yWzNOK9HRR508xB74sRAzA60CNL9P1m2gtc6qizMDs9jbcD6Y0d5taqvyEn94AWmTigmglfaJW41ZC/J++H51TseeEWMuAN27lj7K3ywMNIWgFWbV8TCdxzw33o5m++A5FrLeF0LQWldz7zZNQ+yu7DZWyV1nJoKW2ie+H5hJ6VtNP0WCLAtaHAbal0VEG2jxfbA9+mz/9thjI5m+p4vaOsHqrHno3baKe7dFQ6pwy/Vu44fYE23ZBhPwWoa4AMZK0Fp/cFgJGTfCxLPY7VMxZBi0InJKQKvdJ+5W0HyGJ7sVXwXid8PCKr4laNCouCVS2FkVIPORWtVmBWg9IwGrMMMoCWax+5/JYrYIdAFuCkHL7RNnoCWQ94TRfKQKOmyGOORSoGf4yUgBZjnQOOL/1ghovUN7K0D3rQ//bA8yA10y0AX7w7dGuDDQCu/8ocXTbG8ld5TQKiBfhao8keusKgYqB5r038r+OgnQsuBNfNWkeoi9wA+xGWhbgLaypZMrQIuCO4pgzHjiTQ1Mqf9O1Q8C0edRrOAWvksmDrGnY78gY7Yx6L61NHWgzWrp5EbQIznQeFZdDqbw9ZkR0Fp6hpdqoUhkLf1TacgOAC0ObaD1tnRyM2j+jQJePFGAm7AARi/oov7gCttIrYYM7/9RD8xid870I1eBVoPc7aDVdntxM2jh9z+ynn5aagGMHtDEhv8a9oibjRn/vTpn489izFSAFof0Z5gC0AvwqsSNoKW2ktICWu77DgcWPpXEBxaeziiClj3BQ2PTB7lZdY1rsX/KQzYDdM/SoPNA98FNKA4PWhy3guYqd+73KcWsul1BF1TyjaEn1A7VjYBWMypQHGIfm+AWiogxGwGNf61rQE8myKCNIHca6FIdlGBX0OLwQ3V+n7jcWnW1oNVgVkLObXec6b9MwqwXNP9rqQStFrgbQFtxUIJTQMv9On6fOL9WXQm0EcjCwBD7J1KQ9YAW/1oGGi9R7CwODxqfGYzjFtBmHJTgBtDiKO0TNwo5ibc7zsUvkRDqBU36tQy0BGgcvMuHBtBaD0pwI2ilfeJGMOOvcftk9IocRK2gpX5tHjTeDy2+QRhoOkErvfsfnurW1bvNCaCl9onj5/HY9uhjambVRUPsJ6Wed/WAhtdbsr9WHrRK4DSAxr8HzaCFGZnq0dW7zZGgZX4fPKsO1fxHRbPqkMTuJOqazQ6xzQLNYTYVtARyWkCr3StOO2g54G4CTZpVh+/DY3D08C/k3hXrAZ3HbDnoLbpBk4Az0PridNB8epaTT5kFugAyA1160Nw3fzXNxeqWTm4DPQxfZ/4VIQMtgZmB3n/Qmts6MdDUg5bEbGvQQpSUgTajpZNbQUv9sKcCtBxkLaDjW8Nz0cPj98V2xj4Y2xr9fslBi0MZaD1vDdwMGl4RcaEKtBrMakGLr8TuaEf/zvhF2MXzFgD+pSh0fCwpaDngDDQ1oIUhvRt3DWi1mPWCLrruv///JrZHFwD5S+Em+FP4S/6gpKAVMsGBDuXiftDczcP/PpSC5v87R4PWAlkFaHj3/Vrdh8TPbw4M7a53/+32ZgRNbQ/CF3jUJqBJcS/oUs2q2xU0KY4ArQezBOh8gwO9oF++Urn84Frltx9crUJ87l+tRjdvtKATm71oeXsADe0M2Qi0NHC3gbZqVt1JoJWG6vsOWi9mAuiCjiV6QD+4UnWPELJc7lqrR8/Z7ETbW1E0tTNoI9B7yeAVTLhvtCTogONBm3lQgtNBEzvAmAi6dzn5tCTmWYOYRaCLWhBpAf3AXKD6/pWq971irRrhqEVdUMXXcBVvRSe2etDCRj8aXB+0DWhxsqADrgRtZC0+A62wBHQlKYPZHNCSPcXUgr5/tXINEP8bj1kqalA/tF5dkBetQxXf6ECbGxE0uTFgG9DTnUEGmhLQSvvEjYLew2wctGyTQDWgYYh9nxJktcDFmEl5cL0GPR+exXc3urNVfGOQgbYR6FEAbWbvNruClvp9tIAuhGwcdPtkRD/oexdr62CI/QG9mMV51Xo2D+nI3VDFr1nPVvGJ9cT+gFa5T5xG0GYAdwpopVl1HjQZc79+yHz0gL5/uWYDEH7PTMhS0QP8AajieEZ9dx0/i8fQVClBK+wTZ6D1IXcyaGGiK4MymPuNYdYD+s7Z8CfvWaxEL1+1HrNZyK9OhPcPtCjRzWEGWsU7fxJo/FaBgZbBrAf0LVMVn7thPIRwbpwIXbojE37sxfOVV166VFUSzOLAsN9xoHGsbOnkBtDijLcy0LKQzQAtznPHQ5dvngw9/sLZ8JP3LlVyi0msgsxjlorjQJvY0omBdi9oWcxmgyblxomKSy/IVfGXL1dZDlkqL1uuRrdPV6GLI2F0NB5CS902B22gpRMDzUBbBrqwglfgPHvrdOjxu+bCT94Hw/QH16zHTMp9MIK4LRNG1wDwXajg6xFtoDMC0DglAb3FQIv3QzPQ+w+6KM/LPYu/ZKGSw1YKzKTcNV8JI4owOpsOocOxEFrsllkpJgC9k65BV2/2oPmtATS4nXsnzUCXBLTcUcMM9D6BLk7w2Vugir9oNlvFX7ZsLWS5wGgCXRwOoWMDFWi5t6IAdKY9gG6GHwDiBTJ3rjWg87BGfWMzisZhp1keSKlAwyMA//uUYlbdrqBJlZxq0PP7BppUxSsu3TEDyOez0EqBmZR7FqvQzZNhtNNfgV66rG6N+ktXa9Dz1lvRcajiC1wVH8Z9m0sG2upZdSeALt4HzUDvK2hxbhgP/uL2TOixu+bDP7kHhupyVdwszC+Hz0WK1k0o98J7/FuW6tGp1Xa0utaHRmGNOgauBrlpoC06KMEpoOV+HQO9D6BJuXEyiO6YDaEXLVSahlgJs1bgGDMpdy9Vo+estKDDq3CUzHo/SsAadRJwy0CbdFACA20A9AwDLZubJ0Lo+VMhdPtMCMGsOsIr3KyErIRcCrNUnr9cj06vdqAVqOIjsEYdA8c4SwZ6i4EWNj2wDLSGtkNUg74JQItzy2QFN9H1wrlK9OKFcEkwkz63VtxcVmrQc9da0LGNHjS7EUeJzTQR+H6CHuFAh1wJWupRxBDoGQbaEOiiTO5V8bvnKvNV3ErMUpHDLDU/cNtqIzqz1olWYRPK6GayCPL+gdbWu83JoOUm3WRBz5gIWgYyXaAJuQF+7QsAOD+jXgrMcsC1zObfu1qLngsz6kc3etHsZhwlt4ZsBFoeuF7Qwwsx24GWAs6BNtBMXy/m9unYD3rmk8eoBH3dWEVBrofcNoOH6WGEF7+8dKXaUsh8iG2adLx/v22tEZ1d70RrG1E0tpWyEejiVXnaV4pJT97ZCXQ+CwPmglaBuWOm/2ORxUgVcS/09WNB6kCTgqv4HTN7M+qlwKwH+AOE3LMCVXytFR2DDqxz8F48uTVsG9Di7IHOrsoTAlJ6veZq0GqqMmRqou1p2ZZDGDRsm0Ti0AaaVMXx1+E2mHCDd+PcUNlqzErIH9AQropvdKG1TXgWF1Tx/QbNRwh6ZCmq6n25Ei6pobrtQauA3DvVh1aH69DpVODHukCrAe5m0Dh4cq0g02Hun3fMhhVn1M2ALFW5H9CRe1fq4Fm8DR3b6kNz2wmU3BmxDWi1C2DUnJjhONAqMA9OdqGrByvQycGAeaBJkYL3yTd60Ntu96P7doLuAi3KzQCcq+IZmFEXVXErIGsdiosj/ty3rzehs5tdaH27H43upPcPtMoFMGqOv3Eb6OnxFg4yH0tBiwG88kQAfecDh9CVLx/I50efPIC+/HA5ev/9XvRrF/zo5ox7QJNyKyDH2zhfBMBfahC2kY0rcpAlV72tQRXf4Kt4EiUPj+wP6C11oNUO1Z0Ium+qF62O1BZgLinol2wH0fc/egD9118cRE9//mABanG+Deg/8XoP+t3b/Oje7aCrQHOZ3Mstk9mh+p25lW1q14qbtbVUax91cc5O1NgStJahutNApwRD7H0DjfP377kK/f0fZvPNP7kKfe8jV6EfAPInPn1AFvjjnzyIvvT2cvS+l3vRq8/60U1T7gFNCl7ZditXxeGV2XKlJZDFmPUelHD9eNg2oLmlshtDkkfsugH09HgzEfK+gxbn6++9Cn3nz65C3/9Irop/obiKP/O3e/mn9x5Cf/4aL/rtm/3ons2gq0CTcvNUOL8+/eXL1kJWixz3b7thotI2oMdhiC13ZrbaWXyzQONZ9eGJTlNARyZ70RoMsXeTAWeAJuVbUMW/C1X8e39+AD32qULQ4vzw4wfRX7/1IHr/Ax5XghYHGkIg2E6KtO4XN/ughHu5/eJV6Fy6Eu3E9hd0Ecx9BD07046OJ+DvMNYujTmjDnR6shMdHwxymB0Nms/f/UE2+H//8wevQv/+4QPoPz96EP30b/ZAf/GRA+jdr/4ldP+xABWgiyt47p04vDLD+8VJVdxszKTgj985W4WuHa3keret9tEHenOigcMsCzqjDnQGZrF5yK4DTco/vB/++Z5f4jDjvOJ4gKtetIEmP4tnV7fxw/T9OigBd325Car42XS4oIqrAT3eUYGmJztQbD1d0G3VUtAKz95SkPGs+nYKuswO+OVBZ5RB989G0XpuiE0VaJy/ekcxaFJoA82HX+gDbZ24Kn43PIvfx7VT2p+DEnC3mTugiuMOrEcHoDljDxn0egTaPi3t9Vx/AbwXPwOr25ZhjfrIRjJ/1KvloEW/ju82I8S8MNPBQeZDBJ0hhIB5KNONdgcDRMwMtExoAy3RRx3dOZPdhPJyiWF5KQ5KwI8JN8IE2+lUCK1Ac8ZjAF3qZBR+cc6dy7Xo4moL2lrrQVNrca6KC4FbDZqfVd+cbCjATASdUQd6eqxFEjIDrTLX59ZmX08h6CLg47kqDgtfMPCH1qr37bAEOcxSuXG5Ee1C15eFdZhMWt+r4laAxrPqOzAZKMZcBDqjDDo2E0HL0B76SNzPQJsJWhzaQJPW4t8IXV/uxJNti9nXVftxUILe5o+4ip9faUWbqz1oElfx3FJQubXqakAvzHYQIYtBj050KIIemu7mIPOxFDQscNi8PRN+1a2Z0Mdvmqj4HyOgv+JA0HLIaQFd1IF1IsgtX30xPIvjybZXru3PQQl6d7Xdut6MTm12o5WtfjS8XbxxQwn0xni9LGbVoGdi3BBbiNly0EUND2bCA7dPh2+G/B6sS/66GtCnYFiyGG8C0AdcAZrPzfh10SR9oCX6qHNVHL+XfmC1yraYSXnxej26dr0d7WxF0PRWEsUFByWQQCthVgM6Nr03xDYL9G7C/6Xzw+F4mZHr1vXKIMDehp/Yvwzf1J/jb6wY9FaiBg13t7imQotBk0IbaFIVxwtf+L3iela3lbp5hDC35Kr4MlTxIajii7PtHFQzQA/DQhESZCOgT6UCbysz+zqZ9D4KgfeNPvSc4QB67lgQ3j9WoO1ENUp1NlEFWhY4BaCJfdRzVfzFuK2TzOo2Ox2UgP88141WqEKsBLorE0Mzue2O5oEOXjqT9t9QZsXFgxZnNRamHrQw/O9LG+iiYTpuzijYK46ruJ0OSsBbXDEarZhJoPun+9DGUE0eohmgTySDX9xN+WNlVl2SoKNZ0H//gavQV3NhoItDG2jSbjloSsk1hMAng75kwXrMUsE73vRAJoEenuri/rewshoFfWow8NYyqy8toEmhHbRVyJ3c5BE/ouCvAzdUx9tJl6oshYxXsV07GoSFLQFTQK8LqrIZoE8MBp44kwpcV1aKyyhoKeA0gxaGe1VGGWjiaShT2cUvd+GDEhaqTMOMt6dibBizWaClZqT1gD6ZDH7u5Gigt6xUl9mgSVEEfcLdoIkLXCgDTT4oIbz3LK4D8y1ToTxks0DLvS/WChpmsd9RVuqrFKBJwDHo97wuGxpBKwGnsa86t7oNH5SwmB2mS0F+qWCIbRZojFIOszbQfrQV9aGduK+OCtA4QtB37ZSji8N+AAevzCbwaq4wdaCLbu4JdlDCc8fwjHquiudemeGTUU4kA0TMekHzKM0AfWzABxtVPGixu5xe0Hdulxf9/ufTfnTdSAAfGs81AqARNDsooTDXjoYkIesBLUZpFPSRfh8HmQ8DrZALQ4Acqjhe7EAjaOoPSjARNAmlXtBH49khthDzPoL2OQL08URxzqT86CJUcTxUvw6eqWgDreWgBAZaHrNe0MehMq/mhtg2Au1D4vCgxyON6JpN2Nd6SwX6g9d60Wd//5BtQItzAv7c52Co/hzA/bzxEJWgi55DFUD+xg1+dOdSkArQckNmPaBxZSZBtinoSg40KduTdeiF5yrRW+4LoA+/xWMb0KScxlV8OFvFrx0JUgeaONnEbcSoQJ/5bU++3fIPPnwQffa3POhdd/u4dQFuA62EWSvonX6fLGbbgV6LSYMWZyLaiJ6zVY1++dYK9O5fhSr+yCHbgJaq4tcAbnyT4JuLNtAPnQ5AixtAnGcAACAASURBVGX5k1B+9jcH0dcfKUd/9iovetNz/egOiSruBNBqMKsFjSe/Vvs8aKmn3Hmgk+2NBVELHGdnqg7deTaM3nyPD334tw5Jgv6dew6gC6PekoEmVvFBPzo/FEDPAeR4K6nbQd+YCXKr+b76R9Bi+U+zp6H88OMH0E8+K38ayg/+H/RRz1XxB3NV3M6g1UJWC/po3MdB5iMFeSEX24MmRQ51oq0BRZpqUaK1Bp0Z9qJ7j5ej37nrIPrQrx9An/rdq9Cv3XxI1ey21aDFOSmo4vi5G28ndSNoUr7xx1ehf4Me6v/xkexBCVK4cV/1H3/mIPr/7ypHf/KgD73pWj+6a7HCNqC1YlYCvdPvLcAsBXrB6aDlgPOgB1qq0dVxLxce6Llhr2rMpQadz8BeTsPqn/PpbBXXUrGdBlocrop/EB93tFfF5U5D+fcPHUJ/+QYPeuQlXvSas4F9Aa0HsxToE/B9X+krL8JMAr3gRtBcOrIZaK9HvY01BaB3E8VxAmhxTiR86Cw34RbkNtO7FTRpFx0+0+zbf3oAfRcq+X994mAR6n/98FXoj15zFbpvu7Sg8VpsvZhJoK9O+IiQxaAXJEItaDXA7QaalPyz+DCu4hWuBS3OV96dPZkUH3f0pUeuym+6ednh0oHmd0qZBXo75pXFzINeYKD1xQmgxTkJP+G51W0wTMe7i/AqNzeCFuYvH/6lAtCmHpQgAZrHbAZovLECr8VWwoyzwEDrB300XhgngCblrGB127UjQepAGzooQQRaCNkM0HhjhRrIS93ZMNAmgibFCaCLqjieUYcqfi23ui27hJU20KoPShCAJmHWDRogqxliCzEz0CUAbTrwgdKG/7viNeq4emeb8gWpAy2JPAdaCrMe0NwQu8ejGTMDvQ+g87CFcBwAWpxTgz5uvziu3jdOVFAJmkM9UiGLWSvoqzUOsRloO4Ie0ADcJqBJOYs3oXCTbcGCKs5AK0PGK752YIi90qsfs21Bn4D90BB0IumlE7QcchuDFr/mO53ywcq2vYMSGGhyTuTWYmPMSqDnux0OWhjcaJ9a0Lkci2fjBNCknM+9MhNOttEM+uoBfx6yHGgMmQ8D7ULQpDgBtDhnclX8pkyAMtAwi93vKcJMAi3E7DLQlWgQ1mMz0OriBND5yj3i1XUaihNB47XYqwTIJNBizEZAc8tCO2wImhQG2hrk+wFa7UkoekBfXGpAh1ON6MxoLbp+srLkoPHk14oMZh40CbIR0ItOA60InIHWBdwOoJWQawF9cq4JTUc78pnrb0ObyWa0O1SPTg9Bb21Aes1IyBLQm5Fsny8l0HKY9YBedANocfDWSR50X24/NH8zHenPhkbQSsjtClrNSSgk0Ecz9WiqrwXNRNsLYBekr8lU0McT0OdLsBNKDvNyj3mgic0O3AQ6lavcUqBJmeoKoLWonyrQwugdwZQatBxyHjTuRrMzXVewP36ouwWN9bYA5FY0FWnj7o+p7mrTQB8h9PmSgszHDNCLDHRhVvu8KNIQRM3VIS4tNSHu/4+2B9FCbwAdhm8ULaBJcQJoPp9++16vODFoYQba6rjmF2aAvhqq8maU3EpXDrMZoBcZ6MLMdPlRa00FJJQHTUpXXQUabAmgyc4AWon4qQKtBJxm0LsJ+Va6cpiNgJ7vOqTYJJBK0BsRL6oLBbjUh4KoIQyVuqoCtQHyluoKSeC4iscag2i4LYjmevBPaB81oMXJru5zFuh4axb0ZFc1LHYJoOdNagedPUeqXBE0CbIR0BgzA60CNCn14QBqqAxyVbxNqorXhLl014fQYFsFmujwo+U+H2WgxXEG6NHOqvxS293cVlJuCWuuIQQZtB+2O+4tFJFDJYdZD2geMwOtE3QRcL6KQ/Vuq93DTEoLJNZcgUbaAmgeqvhOzEcRaGnkGPRDFzzo4XsOoT9/80H05ffZAzSxAyvsNNuF4NZO10PvtjPpYNFzcSlACyEz0CaCLgjAxqmvrEANMExvBeCtCsi7oIonm4NoqtOP1iI+ykAXRvh3feG2B73hlkPofa+G3tu/Zx/QxwY8iu+SrQZNwmxb0LDX1vGgSWmorNir4rVk3I1V+L8Jor6GABqFKr6Aq3g/PaBJn4v/u1+X8aJXnC9HD993CH3kzQfQl99LJ2gpzLYGjTfQC+MG0OLsVXE82RbkMEulszaIEs0BroqvwLM4TaClgPNV/E1QxR95lQd96uFDsqDf/tBBR4Ne7s3GFaBx1vqrXAVamJqQH9Vyvz6AGisD8KwdRE0ywHEVx+/FuWfxbj/Xf4oW0KTM9tZw39+VoQZ0y8kq9IYXBdEH3+SBZ/EDHOhfu8uLRiPyp6rYGTSPmYF2EGhSaiH4480AXL6Kh1AnvBfPPovjDfM+qkDP5ECTcusJdYccmgfaYypoIWbXgRZuuKABdDHwbBVvqsJVvCJXxUPE4HfmkYa9GXU9VdwNoNXGHNAe00CLIRsFzTXitzNoUtwOujgBQA7P4+FgftGLFPBsFQ+hREuuikd8rhpyGzmZ1DhoT0GMgpbCrAd0wckaTgMtBVwMGm+fPNrvDtCk4M+Jqzd+FpcDjmfcY40V3Bp1UhV3MmitwPWD9pgKWg6zVtBFR+U4HTQffOokzkBrQ34/NAaNI/6GuQG0OFwVr8wufsHBmKXei/c0wHvxlgo0jXeaRXyuAa2EnAc93F4l20e9ELTHNNDzXdmYBZp49pXbQMdb6xVB4/e+bgMtDsaN34vj9edKq9u4Kt6U3Wm2mHsv7hbQwuYX8bZa7t4QgiYlC1o+WkHzmM0ALXuYHQPtTtBS78Vx5eZ2mikg764PQhUPogw8i68TqribQe/EzAUtxGwUtOLplLSCruWGqXSBLgYuUcUJm1H4Kj7Wka3i+AQIBloetBiyUdBK1ZmBlggtoItSmZ1Nb8ztNMOR2y/eC6/M0ngraXcQbfX7GWgBaCnMekArPTcz0AqgZYG7GTQOaSspfmVWJbOVVFDF402wlbQTdidFAsQq7nbQXBPALvNAK81qM9A6QAvDQ6MFdHH4Kh4AwIVVnLTCDT+LD3ENIYLQeN7vatD5rp4mgVZ658xAmwhaHHpAkxtC1HKr27JDdblNKPjjcXgWH28PoKVeaH8bcwfogja9BkErrQazHWhY7PEoXvDhJtBKyN0Muq7o65JdvloPVby1JrvCTQ45ruI4q70+x4Em9t02ABp/3LGgxTFy+qQdQRfiDlAEmrBGPeznqngzruLV4p1lFaimwl90P9gdtGQjfZ2g+Y8z0A4BTQotoKW+Jg2QyoAPQMv3JMvYDLTsyRgaQYs/zkA7GLQycPeCxqmHyuwk0DxCs0CTPu4q0In2hqLQBFqcWgaaC94+afRkUqOghRDNAC31cT2g8ydqOAG0GuBuBl38Z6AXtJGTSY2AFg+TjYBWilbQBeddORE0MUWgqwo+t5tAq0FOE2jVJ5PmQI90qActNYGlF/RSj7mgi06idA3oXOJt9ainsboItDBH4u4DXbS6jWLQkieTAui+3H5occdZEmi510t6QOcPeTcBtOQ50Qy0W0GTQi9oHHx/SIEW5ljco7j4QwtocVU1Cnqhm4FmoNUCZ6ChSpsHmvTMawT0QjcDTQQtvpHpBE0IA20aaKkZaT2g+S2ZDLRK0KTQCLroz81Aawat9K5YK2hhswQG2gBoEnDaQBP/Lgy0bHU2E7S4+wkDbSJoUtWmETQJOAOtPNTWAlqq0SADbTFo9dsr3QuaPyBAzw86N4BWmtXWClquBbAtQR/p9zwKQXzcBFoKOW2gVf+gy4GuBtB8H3UngZZ736wHNP6cjgfNZ7HPnaCNYHMLaMkfdCLQpNgVtNICEi2ghRWfgXYYaC0A3Qya+3OqAI0z22cf0HgVmdLyTi2gxc/iRkDvxG0EeqE3jAZhiR4ObaClQDLQ9gLNr/E2A7TUTLle0It2Bk0KTaBJMKkGLdoPvR+ghbuvjIKWe4+tB/SiE0GrAc6DjrdWuw60luG420GrPZXUDNCkvdFGQCsdJq8FtHgRiqNBk4JB4y1yGDT/eYVbJ90EWg45baDVnEzKg8b7ofEppGpAS3Uu0QNaCbJW0Is0gE4ogM6fbeVS0EVrsikGLW5+gUHzDQ7ERwzzEYKW6ymmFbRazGpBLzLQlIImHudDJ+gBOE5WCTTO4X7lJoFaQGvBLAd6pdcLrY798Dm9gNfDQAtB6zn9wjWgZYAz0OaB1gpZDvQaQN6Khguy0VcBwAPwcR/8fh4GWs8JGK4EbcJGCwa6ELRezCTQ63BOmBgzKZvRENqOhv9svS/8oo1oaGa9u+wQ9aCVgNMAWlcjfQZa8f2yVtB4iL0ZqVCFWTqhL2xEKt+4EQmf3uyp6KQetFk3rtNBKwFnoI1DFoJe64MhdiRsEHNuaB4pyPc3IqH3bUTDd2/GwpkbhsoOjHVXBhloykGLQztoszDjrPcFTYFMwEzMYlfoU4a3TzLQDLRbQJsFebXPC5hDJcO81hd6cqItgEabA6+1ZD80A00vaPy1Fd4LTgBtalWO+OF5OSwZ06tyT+jSSIsfDTX7rQO9GnUvaNLpFgw0HDkLX9PKYDFocewG2kzMm5GgLGYtwNVgznRWcJD5MNAmgVYDnIHOge6zE2hzh9haMUtFCfJqbogtxGwpaO70yY7GgtAEmnxGFQNtH9BmTnz5SwaZG2J3h54cbi7GXHLQWoG7DbTuiu1C0EZPJjUG2sQhdjRYUsyZjiARsi1AKyHnQQ8AaP6sIjeBVj0spwS0lpNJ9YM2B/IaDLG3YyH4PSq5WI15rS98abwtIIvZlqCTgr3R+dMnBaCvFmU76i7QROCUgpY7mRSDxnvlRzoqC/fHS4I2cxY7kIcsFfOH2H5FzPYH3cZAE4+XpRl0/oc9GbQ4WdBmYfZws9hKmNUiN2OIzUC7ALTVwN0EGp8+acUQ22i2wYfCLDZSM8R2JWjhhgsaQZuNnIEuzEZfwFTIcsGYF7qgKrf4NWN2JWhSaARtBDgDnUufh5vFLhVmnOn2oC7IVIGWAk4TaC3IGejcEBsWRx3prxLEOsjrkRAaaw2gVKOPgdbbgkgvNreAlgJOO2i8FrsQslyMY17sruAg82GgTQCtBZ9bQRv9czoftAeeYSs0YJYHrgYznsUWYjYCGr/agipvDPRuwvuosK2uW0DL3egMtMQ7cweDXuvzoZ1Y2CDmbDa5FkJ7IQ6xYRZ7DCa+xJj1gh62ArQwK1H3gd5bk23sB4KbQYcDXlQd9CLSHnm7gtY2xNaGmZSFnhARsl7Qwwy0OaDNHMa7AXQtNDaQA80Hb5+0C2j8/LrcU4HWe3HltB7zNGGIrRf0MCGWgV6CWTt8wgFtoM2aeGOgrQc933UIzXUF0ExnMJ85eAe80FUBrXYroQ9YpWmQV3sruCF2uslnCujh/QJNCk2gzXhd5jbQ3PnQRk8mNQgaYyaBFme2MwscV3HouFlUxdVgnodRAIbMxyjoYbuBVgLudtBaF7i4GbSeU0mNguYxqwFNRJ6r4su9IdzLSxbzVHugALMR0PzHbQ9aHP7sIgw60lyLkq018M3xceFvCjeBVkJOE2jVJ5PmQVepBi2EbAQ0H/zKCQc/F2PkS91Bbg32Rl92LTY/xDYDtPDjzgQNiTXXSYLmsxHxuBJ0wQEBlIMmAY/n9kNj0PzoTRgxaBJms0AXpTNAhKwXtPjjDLQLQJMb5NMJmjtquLVWFjSf7ZhHErNloDvMAS31cQbapaCtAs5A7z9ouY9TAJrUuoc+0KRNFgy080ArhVLQysBpAG1WC2IGmoG2GWjSgej0gTbr0AAGmoG2IWgxHvpAmxoGet9BQ/N9Blo+9IEWf50YaGeAHm0JGAdN2g/tLtDFwGkDTYocaPxn5kEx0KUBjTFbBhpnJepW0H4GWgo4gOb3Q0sBY6DNBc1DZqAZaNNPyRR2LJFDNtNjH9Dz3QEOYSlAG4UsBi3GbClofPokA81A2xk0tyQ0B5oUM0GbhZkHTcLMQJcYdOHrInpBc+dDGzyZ1Ajogp1XMqCVgKsFXSrMjgGdANDHB7yuAk1+J0wvaK3A9YIu2kqpAbT6BEyHrDTUtjVoPhzopj3QWdSFcRNoKeA0glZCzoMe7dzbPqkEmtjowCLQVmF2NGhcpZVAH4l7XQt6D5jg81AMuvBk0roi0OLwoOV6itkdtNwrKgbaDaDFYaBlGxwcH3AuaLkFJO4Gzd/ENIKWQc5AOxe03PJOekCTQiNow78fA71foJWaADLQMsAZaAbaTqDVdPVkoGVx61vwwUAz0GaDVtuml4FWAVrrii73g+Y/BwNtNWitfbeVQI8ZB+17NLuKyz2glZDTA1ocBtpM0Hoa6UuBHoF/j2Mi6MKswtlWbgJtRpwPWh75Huji+4GBVn86hlbQPGYGmoE29ferD0uDFiZDMegRA+dWkUALMVsKGp8PzUAz0HYHvQD7ofGxNnysBM2jMwO0GHJJQCfbG4tCM+gaBprLZHe18ZNJDYJe6slGDJoUM0AL0RkFPSKTkoPWAtyNoPV02HQraK2nkpoFmsesFrR24AEiZDNAS31O24CWQ86DHmipzh9OB00JXQVaDXJaQGs6mVQHaCFkI6D5zHbuhQRaCp0e0FLV3hGg+W/eQHvuOFkRaGEO97sPtFldRt0AumjUJgCN98qPdakDTcJsJujCBGXRaQUtN3xnoJ0IWuef3ZWg+eYXLTWqQUthdgJouck1BtpNoFX8XRho54KWe4ftftAa9gi7FrSp+6EZ6P0ErbQohT7QaoG7HLR4DToDbX/QKRW9yBhoKeSUgSaFgbYHaA4yHwbaeJ9sWkGTgDPQpQVdgJmB9lrW+J5G0Ea+Bgy0dtBFmA2Axh8zfJzsCdgPDUF83ATabOBOBK3l65AHDWdc8X3UGWgyaCJkA6D5j5kOms9qLOw60EaRuwW01NeAAx3YAy0OA53DJ4dZB2jhxxjoElUvN4Pmw+2HlgHNJ9NrH9B4+2RpQQdMA036mIWgK9EgfANwaAIth5yBthdofj/0QleIELNBB/IxA7TUx0oCWhzaQAsPi2egsx1L9hu0sMEBGbQycPWgA6aClsu+gFZELgKNt08y0Ay0GaBJHUvUgS6OOtABOkELw2+bw6D7cvuh89sl+/fCQDPQePvk8YQ60FItiPSCzuAjZQUpBB2QDJWgU7mqLQcaZyNCAWgdB9W5FXT+ZFIMumkPtDhi0HI9xcwCzWemM8BAM9A69kNTDJrbDy0Dms8xFU0CGWi7gda5XNHxoBWQM9AMtHNB69hN5UrQ+/h3ZKAZaGtBKwCnAXQpkTPQBkGbcKY0XaAJwGkEbRVwBtoA6EYG2hTQpa3a9gRt1teBgdYJutG8TLRVGAN9atDnKtDWIncOaD1fAwZaI+hGc4M/tymgIUgcN4E2D7hzQav5OuRBwz/5lX04DDQBtMmQ+VgGeq2/ioF2Oeii/dCC42SFoMWhGbSaJoB6MTPQDPS+gJ6xEeiFniCag+WaOFaDVtvVUy9my0GLd1Ex0Ay0fSq0h4sQNClmgdbSplcP5H0BrRY4A+1+0EZOJTUO2qMatBxwNaD19N12LGgp5GLQeD/0UcB7tJ+BditorSeT6gftMQRamPzhdBKg9TbSdxVoHH6L3EBrQ77BAQ9a/A3b6Weg3QpaDjgPeri9Ch2Fz8lHGrSHGFNAi4JBGzkZw7Wg4631DDQDTWx+EW+r5e4NMWhxsqA9pQXdwUAz0Ay0JaB3Ygy040AXHOPCQDPQDLR7QBed00Qz6BIfzMdAM9CWg5ZFThPoEpy+yUAz0PsCmo/eI25cA9pk4Aw0A20L0NpPwHApaFHrIgaaQtCweutRfhWXm0DLAacFtNYfdAz0/oE2bT+0ELQwRk6ftCPowps6wIVG0HLAhfuhxfcDA20daFMbHNAMWhwaQRfsh66QBi1MhmLQZu+yMr1jiRzoRHsDVaCVkTPQdgK9nNsPLQZpFWgzt01a1oJICbQ4tIEWppaB5oL3Qxs9mdQoaIxZCrRa4GpBm91qyNKeYlpBq0HuZtDkPwe9oPWeTGoENI9ZLWgp5GpAW9E3zPagiyIA3dNYDaCLTxh0E2gl4DSBVn0yaQ403j6pFrQQslHQcuFBW9VqyHmgc4m3SYPONzyIuw900cq2cIBq0MSTSQF0X24/tLjjLAk0CbOVoK3sG8ZAuwK0OPSC5o6VhftDCrQwx+LSmO0OWrJrqNtBt1bRCFoFcgYaqrQzQcu2AXYzaD47/T402w3PLa0B1FWnDpD7QIvCQDsStBxmakCLg7+ZK31+NNYeQLFGP2qtpg808c/OQNsW9EhLIBsGWl12Ytkqnm71o+46jIU+0GqAM9ClB53HzEDrz4kEruJwYl+7H0Ub/Ki5ij7Qph4ny0DrAl2A2SBoQ6dPJurqfHBW0WWngiZlG6r4TLcPDbb4UWcdnaD1Ppow0NpAF0E2CHqiPfiGMqPXQL3n0eEmL5pu96DFHg/ainiedTJoUhVf7vWh0TYfiuAqXkkfaLUTinU50NUAml/Zx0BrxKwDdLrJ/8Op9oqTZWZcGDQECZNo8KCRdneA5lELswVVPNPlR0lYDdRZSydoEnASaHEYaAXMGkGPt/o/mWnzNpSZdZFA4yRb3AtanF04InVJUMVbqukDzf05VYDGme2zE+ggmpVZl20maH59t1mgx9sCrysz+5ICnYAbO9EUQsnWaliDWwdrsxtdC5oU/Cw+2eFDA01+1FHDQNsRNF4SyoMmxUzQwt1XRkHDEPs/JlsrjpdZcUmBJiJvCnCVOwmHzyUAq5tB4xyL7wWvK16AybbhXBVvqqQYtGg/dKlBC3deyYHWC1wMWrwv2ghoGGJ/PNPtrymz6tICWphUA/7LBlGqOQyru+Andnu9JOhUWxVa7/U+uysxo+4E0KSsR3xoCqp4Ar7JHbX0gtZzMqle0OKtlFpAi7PQHZIFLdW1RC/osbbAa8usvgyBJqUJkEMVH4TdNPhAskRTuODjo81wQ3R60Fqv9wqcPvmsk0GLcyTugxsMboRWH+qr36viNIKWAi4GjfdD8yeRKoEmNTowClocNT3FtIIebfF/f6I9dKSsFJfpoAviL/p3yXpvQdLwk3CyDSalur1oM+J9Ft6LX3Eq6Dzsfk8+q31eeL+YfRZvr6EXdPHJpHX5BgdHCMcM88AxaLmeYmaDzqbCNNATrf6PTrdWhMtKdVkL2qcImpQRrop7s1U8bryK7ydocbZjXjTXBT/IYOFLbz1e3cZAS4HGOdzvXNCjrcE3lZX6siNocVKNXq6KzwOEjT54Fk9oq+J2Ak3KikQVZ6CdCXoY/pt4nQfFa311DLREEqIMQxWf6YBVYN3eK1crVHG7g+aT79IBW0nn4BFkqDVbxRsrAwy0Q0DjybRIjQf1Vpcz0FpAizMIVXyiFfo0QxVfhyp+XFDFnQaaFO5ZHGbU47n34gy0/UAnGrwcZD4MtAHQpOBn8UwHN0y/DCiedTJocbZxFcfP4lDFI6IqzkCXGDT8u1itpwAzA20B6Hz1bshmCDahZGATynIPgIhmZ9SdCloYfiSyCavbpjuz78XxszgDbT3owSZ4RSmCvK+g4UZ/FN/sNIAmZbwVJts6s1X8mKiKOw100XlU8HdYgh9eI23+gvfiDLQ5oAdEQ2xbgRaHFtDi5Ks4TEptQRUHMFecCpqUzShU8S5cxQNFVRyDbgjD4pie4l/HQAtB+1F/nUcWs+1AKyF3K2hSxlrg3XEnnmzzXIaDAZ51Mmhx8J93AQAPQxVvqfJx/1/p1+DNGW4GPS8DGt8PkZpyyWG2o0CLQwtouSqOn8Whal1xKmg9sRPo5Z5yaMyB1yj4ASmkK2gcdBcZNL6XMGQ+rgOtB7kbQBOfxVuyz+JrUMW3oeuL20EbPZnUOOhyySzhY2a78VsAPyRoCuj+2vICzLKgq7JxBWgl4G4FLUx2jTq0dYLVbfyM+k7Uc8VtoI2cTGoMdLmmFFTxrkAeuRrQ+PsphiwLusrloKVueLeDJoWv4pu4ikeLq7jTQWs5mVQ/6HJTsgT98zIdviuwEwrmR4JE0PE6acx9CpipAq0HuBtAF+0045ozQiviXBWHm/eK20BLnUyKQeO98iMdlYVHI0mCLjczV4abs+h6csHLNfFKL7wOe6otiKI12X+vCnQVOdSCVoPCjaDF4Z/F57I7zZ7FM+quA803v5AAXXTs8IC5mBe6yp/FGyd4dD0KUQRdxUDrCi2gxcGbUKYF+8WPxIuruJtBH4ubB3qq7dBlMTpDoKsY6H1B7mTQpEy0Cqu451kGWnFS7MpIMxmdHtCRXBjofQLuNtBFbxKaPLBfHO8088ASVg9evnqFgc5mHg+xa6XRaQUdYaD3H7nbQZOW5o62eGC/OLRA6vHAJhRzq7hTQE+0lV9WQqcFdISBtkdSgtACumjtPVTxKb6KR4xVcbuDxkPs4SaMzoPMAB2RCANtA9Ck0ACalAnoTjoH+8VXe7yXr9ZQxe0MeqYDD7E9HGYzQEecBnqoMRAZavBeDyub3ga9u75KI2izgTsFtHgV3wi0z5mG3mZ4Rj33LO4o0BOt5Zd5yGaAlqvOtgUtviaayzzpFt9qqtH/Cri5PwI3zH/RBpqPXmxOBU3KJFTx+Y7sjPrxuOeyHUHjIfZQYzkSY9YLWu652XGgSVeq3h9LN3ifB3273j7Y4PsajaC14HMTaFIVH+2wD2jxENsoaLlZbdeALj4ovsw3UO9dh6VyDw3UeT8KN9V/0wZaDqSbQXNptQfo8dbyK91VhyQxawUt985ZK+j+Gs97ypx8Jev9/ckG743J+vKH4VXR12gEnU9DLi4FnYQzzZLNcNwRwE6qOLTQbNB4iJ1qPIQwZjNAy60G0wH6mVjtoReWue2K1ZT54/XeTajir4Iq/nG48f6HOtCkuAF00d/Xj5JNFQC8ClKXmNmqAQAABQJJREFU3YBhEeiZ9vJnI9V7mI2ClsOsA/TXY3WesTJarkSdPz5U770JZtPfAc/iX6cStAxwx4ImBar4YK6Kk44e7m/Jgh5uD8MadekZdSHosZbsEFscvaCVMGsBDW18Hymj/Zqqrg4km7xbsI3wValGz1/AzfkYdaAFcRVoQhVPNIXgbPFqropj0AONFfnludx+cTyjznV94VosX+ZB4yH2YEMxZL2g1UBWDbq6/GloGPiCMnaRr3SzLzHU6L051eB5J9w8/8BAuwS0aH39AHwepU01cB9wxx3115VLYtYKWgtmJdCwh/qr8QbvMFOrZeFLZ7gCFr1sQwX/lVS95xNwAz/OQDsftNrgP6ccZi2gtWKWA91f63kn02nWe/EmXzJd73/+YIPnXXCDfYN20HpR0wJaD2RJ0DWHfgYNEm5lCq1cj94eCsFE206y0fOawXrPJwHjj2gD7dbDEoyCNoJZDDpW4/kKHH0zyMTtwzXc6E0l6/y3QhX//XSD75s0glYC7nbQvQYxC0FHa73vYKpsdE00ByuHWwKH042e18JN+Sl4Ln+CNtBOPCxBD2hhJ07DoGvKfxKv9d7EBDlhwq3Bm4ZNKLfBId2PQL5FI2g9wO0MWtxa11h19nwJr51gUhx6jTYFqtLNgaNQxX8Vbty/TNZ5f0wbaLsdlqAFNKnxvV7M0Mb3bUyEG2fU4T3jUIPvdkD+7mSd759oBG3WbjKrQMudL6XjmflSrNZ7A7vzaRmmNwaq082eYxBcxT+drPNcog10KQ9LUAKtdGictudlzxfjDQej7C6n/Bpp8Y7ATPoLoIq/h6viFIJWA9xs0GpOgVQ9xK4tfyu7k9lVJrEJpTbR4Ll6oMHzumS97zPJes+TtIEmATcLtOpTINVhfiJa472O3bXsKtO2X9wzmmzw3QH//ENY/PLPtIHWe1CCGLTqUyBVgI7Wej4XrTnUw+5OdpUZ3y/uqx9s8u9CJX89VK+/Aug/GaQQtRJwIWhNx7oqgI7Vlr+F3YXssnbCrdkzlqr3vRBWt/0R5Nu0A+dXtykNm7WAhtdbj/fX+C6yu41dpQde7W1INvpPAu43wM392cFGz0/pq9rmgY7Ulv91oq68g91Z7LLNlW7yjA/W++6Cm/29AP07DLQ60NEaz5vZ3cMu21+pFm8jLF89lYYqDjvO/gb2jf+Mgd5LpNbz3/C8fI7dKexy7DXS6JlMN/ruTjV53w9V/F8pBv2ZeKOnhd0R7HLVlWz2NMHmk9PQ1umNUMU/B3nK7aChEcEb2XeeXWX07Bf3TA3U+14Er81wFf83t4Duq/b8MFrtOcW+w+yi+sJD04FGzxl4TfQbgOjzsNDlaaeB7qk+9KkovBlg3012sYtwJRrKMwN1vpfAEtYPQBX/dzuDjtQe+nX2HWMXu8q07DQrbx2s9Z2FTSi/CdtKvwCHF/58v0FDR5H/hF5fu+y7wy52lZnx2sw/A6eg3AMTbX8Cr8y+W0rQsFDkE3gjDPsusItdljWEKG+DfeLnuSre5P0iQH/GCtBw9Myvsq82u9i1H8ib/bNwvvi9uIrDs/j3DIGuKf8BnAd9lH1V2cUum1yD9eXtsAnlQqre+1uA9m/hn79QAxqaEHwsAn3f2FeQXeyy9/V/kk3+eaji90EV/xBMuH1fDDpad+jV7MvELnY59BqpO9QJm1Auwl7xD8Ua/KxpH7vYxS7nXv8L41KhtQ+H9vYAAAAASUVORK5CYII=",
          front: null
        },
        basket: {
          className: "Basket",
          back: uK,
          front: YK
        }
      },
      IK = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      LK = (0, aK.forwardRef)((function(KK, wK) {
        let {
          bag: iK,
          contents: pK,
          pile: aK,
          capacity: AK,
          full: XK,
          children: VK
        } = KK;
        const rK = gK[iK];
        return (0, qK.jsxs)("div", {
          ref: wK,
          className: jK()("GreenvilleBackpackBag", rK.className, {
            Full: XK
          }),
          children: [VK, (0, qK.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: rK.back,
            alt: "",
            draggable: !1
          }), "rucksack" === iK && (0, qK.jsx)(hK, {
            contents: pK,
            capacity: AK
          }), "basket" === iK && (0, qK.jsx)(NK, {
            pile: aK
          }), null !== rK.front && (0, qK.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: rK.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function HK() {
      for (const {
          back: KK,
          front: wK
        }
        of Object.values(gK))
        for (const iK of null === wK ? [KK] : [KK, wK]) {
          const KK = new Image;
          KK.src = iK, KK.decode().catch((KK => {
            console.error("[greenville] bag art failed to load", iK, KK)
          }))
        }
    }

    function hK(KK) {
      let {
        contents: wK,
        capacity: iK
      } = KK;
      const pK = [...wK].sort(((KK, wK) => {
        let [iK] = KK, [pK] = wK;
        return iK.localeCompare(pK)
      }));
      let aK = 0;
      return (0, qK.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: pK.map((KK => {
          let [wK, pK] = KK;
          const AK = Math.min(1 - aK, pK / iK),
            XK = (0, qK.jsx)(bK, {
              item: wK,
              below: aK,
              share: AK
            }, wK);
          return aK += AK, XK
        }))
      })
    }

    function NK(KK) {
      let {
        pile: wK
      } = KK;
      return (0, qK.jsx)(qK.Fragment, {
        children: wK.map(((KK, wK) => {
          const [iK, pK, aK] = IK[wK];
          return (0, qK.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${iK}%`,
              top: `${pK}%`,
              rotate: `${aK}deg`
            },
            children: (0, qK.jsx)(RK.e, {
              itemName: KK,
              amount: 0
            })
          }, wK)
        }))
      })
    }
    const bK = (0, aK.memo)((function(KK) {
      let {
        item: wK,
        below: iK,
        share: pK
      } = KK;
      return (0, qK.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${iK})`,
          height: `calc(var(--rise) * ${pK} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((KK, iK) => (0, qK.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, qK.jsx)(RK.e, {
            itemName: wK,
            amount: 0
          })
        }, iK)))
      })
    }));
    var CK = iK(78),
      DK = iK(26),
      JK = iK(2720),
      MK = iK(1496),
      OK = iK(1969);
    const dK = [{
      transform: "scale(1)"
    }, {
      transform: "scale(1.18, 0.78)",
      offset: .2
    }, {
      transform: "scale(0.88, 1.22) rotate(-5deg)",
      offset: .45
    }, {
      transform: "scale(1.05, 0.96) rotate(3deg)",
      offset: .7
    }, {
      transform: "scale(1)"
    }];

    function fK(KK, wK) {
      const iK = KK.getBoundingClientRect(),
        pK = wK.left + wK.width / 2 - (iK.left + iK.width / 2);
      return KK.animate([{
        transform: `translate(${pK}px, ${wK.bottom-iK.bottom}px) scale(${wK.width/iK.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function eK(KK) {
      let {
        view: wK,
        bursting: iK,
        leaving: pK,
        bagRef: AK,
        cornerBag: XK,
        leftFrom: VK
      } = KK;
      const {
        t: rK
      } = (0, MK.C)(), {
        isTouchScreen: QK
      } = (0, DK.t)(["isTouchScreen"]), UK = (0, aK.useRef)(null), vK = (0, aK.useRef)(iK).current;
      return (0, aK.useLayoutEffect)((() => {
        const KK = UK.current,
          wK = vK || (0, WK.b)() ? null : fK(KK, XK.current.getBoundingClientRect());
        return () => {
          VK.current = KK.getBoundingClientRect(), null === wK || void 0 === wK || wK.cancel()
        }
      }), [vK, XK, VK]), (0, aK.useLayoutEffect)((() => {
        if (!iK || (0, WK.b)()) return;
        const KK = AK.current.animate(dK, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          KK.cancel()
        }
      }), [iK, AK]), (0, CK.createPortal)((0, qK.jsxs)("div", {
        className: jK()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === wK.bag,
          Bursting: iK,
          Leaving: pK
        }),
        role: "status",
        children: [(0, qK.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: rK("basket" === wK.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, qK.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, qK.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, qK.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, qK.jsx)("div", {
            ref: UK,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, qK.jsx)(LK, {
              ref: AK,
              bag: wK.bag,
              contents: wK.contents,
              pile: wK.pile,
              capacity: wK.capacity,
              full: !iK
            })
          })]
        }), (0, qK.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === wK.bag && rK("greenvilleGame:basketReturnClerk"), "rucksack" === wK.bag && QK && rK("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === wK.bag && !QK && (0, qK.jsxs)(qK.Fragment, {
            children: [(0, qK.jsx)(JK.c, {
              noaAction: "SpecialAction2"
            }), rK("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), (0, OK.f)())
    }
    var oK = iK(2742),
      FK = iK(66478);
    const ZK = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let xK = 1;

    function yK(KK) {
      let {
        x: wK,
        y: iK
      } = KK;
      return {
        x: Math.min(Math.max(wK, 32), window.innerWidth - 32),
        y: Math.min(Math.max(iK, 32), window.innerHeight - 32)
      }
    }

    function zK(KK) {
      let {
        unload: wK,
        from: iK
      } = KK;
      const pK = (0, cK.c)(),
        [AK, XK] = (0, aK.useState)([]),
        [VK, rK] = (0, aK.useState)([]),
        QK = (0, aK.useRef)(null),
        UK = (0, aK.useRef)(null === wK || void 0 === wK ? void 0 : wK.token);
      (0, aK.useLayoutEffect)((() => {
        if (null !== wK && wK.token !== UK.current && (UK.current = wK.token, !pK && !(0, WK.b)())) {
          const KK = function(KK, wK) {
            const iK = Math.max(1, Math.min(4, Math.floor(14 / KK.items.length))),
              pK = [];
            for (const [AK, XK] of KK.items) {
              const KK = Math.min(XK, iK);
              for (let wK = 0; wK < KK; wK++) pK.push({
                item: AK,
                gain: wK === KK - 1 ? XK : null
              })
            }
            const aK = {
              x: wK.left + wK.width / 2,
              y: wK.top + .55 * wK.height
            };
            return pK.map(((KK, iK) => {
              let {
                item: AK,
                gain: XK
              } = KK;
              const VK = (240 * (iK + .5) / pK.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                rK = wK.height * (.6 + .35 * Math.random());
              return {
                id: xK++,
                item: AK,
                order: iK,
                from: aK,
                burstTo: yK({
                  x: aK.x + Math.cos(VK) * rK,
                  y: aK.y + Math.sin(VK) * rK
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: XK
              }
            }))
          }(wK, iK.current.getBoundingClientRect());
          XK((wK => [...wK, ...KK]))
        }
      }), [wK]), (0, aK.useEffect)((() => () => {
        var KK;
        null === (KK = QK.current) || void 0 === KK || KK.cancel()
      }), []);
      const vK = (0, aK.useCallback)(((KK, wK) => {
          var iK;
          null !== wK && void 0 !== wK && wK.slot && (null === (iK = QK.current) || void 0 === iK || iK.cancel(), QK.current = wK.element.animate(ZK, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== wK && null !== KK.gain) {
            const iK = wK.element.getBoundingClientRect(),
              pK = {
                id: KK.id,
                item: KK.item,
                count: KK.gain,
                at: {
                  x: iK.left + iK.width / 2,
                  y: iK.top
                }
              };
            rK((KK => [...KK, pK]))
          }
          XK((wK => wK.filter((wK => wK.id !== KK.id))))
        }), []),
        sK = (0, aK.useCallback)((KK => {
          rK((wK => wK.filter((wK => wK.id !== KK))))
        }), []);
      return (0, CK.createPortal)((0, qK.jsxs)(qK.Fragment, {
        children: [AK.map((KK => (0, qK.jsx)(mK, {
          flight: KK,
          onLanded: vK
        }, KK.id))), VK.map((KK => (0, qK.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: KK.at.x,
            top: KK.at.y
          },
          onAnimationEnd: () => {
            sK(KK.id)
          },
          children: ["+", KK.count, (0, qK.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, qK.jsx)(RK.e, {
              itemName: KK.item,
              amount: 0
            })
          })]
        }, KK.id)))]
      }), (0, OK.f)())
    }

    function SK(KK, wK, iK) {
      let {
        x: pK,
        y: aK
      } = KK;
      return `translate(${pK}px, ${aK}px) scale(${wK}) rotate(${iK}deg)`
    }

    function mK(KK) {
      let {
        flight: wK,
        onLanded: iK
      } = KK;
      const pK = (0, aK.useRef)(null);
      return (0, aK.useEffect)((() => {
        const {
          from: KK,
          burstTo: aK,
          spinDeg: AK,
          order: XK
        } = wK, VK = pK.current, rK = VK.animate([{
          transform: SK(KK, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: SK(aK, 1.3, AK),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * XK,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let QK = null;
        return rK.onfinish = () => {
          const KK = function(KK) {
            const wK = oK.gameBridge.latest("hotbar").items.findIndex((wK => (null === wK || void 0 === wK ? void 0 : wK.name) === KK)),
              iK = -1 === wK ? null : (0, FK.b)(wK);
            if (null !== iK) return {
              element: iK,
              slot: !0
            };
            const pK = document.querySelector(".HotBar");
            return null === pK ? null : {
              element: pK,
              slot: !1
            }
          }(wK.item);
          if (null === KK) return void iK(wK, null);
          const pK = KK.element.getBoundingClientRect();
          QK = VK.animate([{
            transform: SK(aK, 1.3, AK),
            easing: "ease-out"
          }, {
            transform: SK({
              x: aK.x,
              y: aK.y - 24
            }, 1.4, 1.1 * AK),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: SK({
              x: pK.left + pK.width / 2,
              y: pK.top + pK.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * XK,
            fill: "both"
          }), QK.onfinish = () => {
            iK(wK, KK)
          }
        }, () => {
          rK.onfinish = null, rK.cancel(), null !== QK && (QK.onfinish = null, QK.cancel())
        }
      }), [wK, iK]), (0, qK.jsx)("div", {
        ref: pK,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, qK.jsx)(RK.e, {
          itemName: wK.item,
          amount: 0
        })
      })
    }
    const TK = 1800,
      GK = [{
        transform: "scale(1)"
      }, {
        transform: "scale(1.12, 0.86)",
        offset: .3
      }, {
        transform: "scale(0.96, 1.05)",
        offset: .65
      }, {
        transform: "scale(1)"
      }],
      EK = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let kK = 1;

    function lK(KK) {
      let {
        controller: wK
      } = KK;
      (0, PK.i)(UK, null), (0, aK.useEffect)(HK, []);
      const iK = wK.getView();
      return null === iK ? null : (0, qK.jsx)(tK.g, {
        placement: "bottomLeft",
        children: (0, qK.jsx)(nK, {
          view: iK
        })
      })
    }

    function nK(KK) {
      let {
        view: wK
      } = KK;
      const iK = (0, cK.c)(),
        [pK, AK] = (0, aK.useState)([]),
        XK = (0, aK.useRef)(null),
        VK = (0, aK.useRef)(null),
        rK = (0, aK.useRef)(null),
        QK = (0, aK.useRef)(null),
        UK = (0, aK.useRef)([]),
        vK = (0, aK.useRef)({
          arrival: wK.arrival,
          showToken: wK.showToken
        }),
        {
          arrival: sK,
          showToken: tK,
          unload: PK
        } = wK,
        uK = null !== PK && PK.bursting;
      (0, aK.useLayoutEffect)((() => {
        var KK;
        if (tK !== vK.current.showToken) AK([]);
        else if (null !== sK && sK.token !== (null === (KK = vK.current.arrival) || void 0 === KK ? void 0 : KK.token) && !(0, WK.b)()) {
          const KK = {
            id: kK++,
            item: sK.item,
            fromShards: sK.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          AK((wK => wK.length < 6 ? [...wK, KK] : wK))
        }
        vK.current = {
          arrival: sK,
          showToken: tK
        }
      }), [sK, tK]), (0, aK.useEffect)((() => () => {
        for (const KK of UK.current) KK.cancel()
      }), []);
      const YK = (0, aK.useCallback)((() => {
          for (const KK of UK.current) KK.cancel();
          UK.current = [XK.current.animate(GK, {
            duration: 300,
            easing: "ease-out"
          }), QK.current.animate(EK, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        gK = (0, aK.useCallback)((KK => {
          AK((wK => wK.filter((wK => wK.id !== KK)))), YK()
        }), [YK]),
        IK = wK.total - pK.length,
        HK = IK >= wK.capacity,
        hK = function(KK) {
          const [wK, iK] = (0, aK.useState)(null);
          return (0, aK.useLayoutEffect)((() => {
            if (!KK) return void iK(null);
            iK("shown");
            const wK = window.setTimeout((() => {
                iK("leaving")
              }), TK),
              pK = window.setTimeout((() => {
                iK(null)
              }), 2050);
            return () => {
              window.clearTimeout(wK), window.clearTimeout(pK)
            }
          }), [KK]), wK
        }("basket" === wK.bag && HK),
        NK = !iK && ("basket" === wK.bag ? null !== hK : HK || uK);
      (0, aK.useLayoutEffect)((() => {
        const KK = rK.current;
        if (NK || null === KK) return;
        if (rK.current = null, (0, WK.b)()) return;
        const wK = fK(XK.current, KK);
        return () => {
          wK.cancel()
        }
      }), [NK]);
      const bK = wK.contents.map((KK => {
          let [iK, aK, AK] = KK;
          const XK = pK.filter((KK => KK.item === iK)),
            VK = XK.some((KK => KK.fromShards));
          return [iK, aK - XK.length, VK ? wK.shardsPerItem : AK]
        })),
        CK = bK.filter((KK => {
          let [, wK, iK] = KK;
          return wK > 0 || iK > 0
        })).reverse().slice(0, 4);
      return (0, qK.jsxs)("div", {
        className: jK()("GreenvilleBackpack", {
          Basket: "basket" === wK.bag,
          Away: NK
        }),
        children: [(0, qK.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, qK.jsx)("span", {
            ref: QK,
            className: jK()("GreenvilleBackpackTotal", {
              Full: HK
            }),
            children: IK
          }), (0, qK.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", wK.capacity]
          })]
        }), (0, qK.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, qK.jsx)(LK, {
            ref: XK,
            bag: wK.bag,
            contents: bK,
            pile: wK.pile.slice(0, wK.pile.length - pK.length),
            capacity: wK.capacity,
            full: HK,
            children: pK.map((KK => (0, qK.jsx)(Kw, {
              drop: KK,
              onLanded: gK
            }, KK.id)))
          }), NK && (0, qK.jsx)(eK, {
            view: wK,
            bursting: uK,
            leaving: "leaving" === hK,
            bagRef: VK,
            cornerBag: XK,
            leftFrom: rK
          }), (0, qK.jsx)(zK, {
            unload: PK,
            from: NK ? VK : XK
          }), (0, qK.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: CK.length > 0 && (0, qK.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: CK.map((KK => {
                let [iK, pK, aK] = KK;
                return (0, qK.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, qK.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, qK.jsx)(RK.e, {
                      itemName: iK,
                      amount: 0
                    })
                  }), pK > 0 && (0, qK.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", pK]
                  }), aK > 0 && (0, qK.jsx)(BK, {
                    shards: aK,
                    shardsPerItem: wK.shardsPerItem
                  })]
                }, iK)
              }))
            })
          })]
        })]
      })
    }

    function BK(KK) {
      let {
        shards: wK,
        shardsPerItem: iK
      } = KK;
      return (0, qK.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: iK
        }, ((KK, iK) => (0, qK.jsx)("span", {
          className: jK()("GreenvilleBackpackShard", {
            Filled: iK < wK
          })
        }, iK)))
      })
    }

    function Kw(KK) {
      let {
        drop: wK,
        onLanded: iK
      } = KK;
      const pK = (0, aK.useRef)(null);
      return (0, aK.useLayoutEffect)((() => {
        const {
          driftEm: KK,
          spinDeg: aK
        } = wK, AK = pK.current.animate([{
          transform: `translate(${KK}em, -3.2em) rotate(${aK}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*KK}em, -2.4em) rotate(${.7*aK}deg) scale(1.1)`,
          opacity: 1,
          offset: .25
        }, {
          transform: "translate(0, 0.3em) rotate(0deg) scale(0.7)",
          opacity: 1,
          offset: .85
        }, {
          transform: "translate(0, 1em) scale(0.5)",
          opacity: 1
        }], {
          duration: 420,
          easing: "cubic-bezier(0.55, 0, 1, 0.45)"
        });
        return AK.onfinish = () => {
          iK(wK.id)
        }, () => {
          AK.onfinish = null, AK.cancel()
        }
      }), [wK, iK]), (0, qK.jsx)("div", {
        ref: pK,
        className: "GreenvilleBackpackFalling",
        children: (0, qK.jsx)(RK.e, {
          itemName: wK.item,
          amount: 0
        })
      })
    }
    var ww = iK(10827),
      iw = iK(4996),
      pw = iK(1574),
      aw = iK(5460);
    const Aw = "gold",
      Xw = "Gold Coin";

    function Vw() {
      var KK, wK;
      return null !== (KK = null === (wK = (0, iw.h)("currencyAmounts")) || void 0 === wK ? void 0 : wK[Aw].amount) && void 0 !== KK ? KK : 0
    }
    const rw = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Qw = [{
        transform: "scale(1)",
        filter: "brightness(1)"
      }, {
        transform: "scale(1.3)",
        filter: "brightness(1.5)",
        offset: .3
      }, {
        transform: "scale(1)",
        filter: "brightness(1)"
      }];
    let Ww = 1;

    function Uw(KK) {
      var wK;
      let {
        sounds: iK
      } = KK;
      const pK = null === (wK = (0, iw.h)("currencyAmounts")) || void 0 === wK ? void 0 : wK[Aw];
      return !pK || pK.hidden ? null : (0, qK.jsx)(vw, {
        gold: pK.amount,
        sounds: iK
      })
    }

    function vw(KK) {
      let {
        gold: wK,
        sounds: iK
      } = KK;
      const pK = (0, cK.c)(),
        [AK, XK] = (0, aK.useState)([]),
        VK = (0, aK.useRef)(null),
        rK = (0, aK.useRef)(null),
        QK = (0, aK.useRef)(null),
        UK = (0, aK.useRef)(null),
        vK = (0, aK.useRef)(wK);
      (0, aK.useLayoutEffect)((() => {
        const KK = wK - vK.current;
        if (vK.current = wK, !(KK <= 0) && (iK.onGain(), !pK && !(0, WK.b)())) {
          const wK = function(KK) {
            const wK = Math.max(1, Math.min(8, Math.floor(KK))),
              iK = Math.floor(KK / wK),
              pK = [];
            for (let aK = 0; aK < wK; aK++) {
              const AK = -Math.PI / 2 + (1 === wK ? 0 : 2.4 * (aK / (wK - 1) - .5)) + .3 * (Math.random() - .5),
                XK = 40 + 35 * Math.random();
              pK.push({
                id: Ww++,
                burst: {
                  x: Math.cos(AK) * XK,
                  y: Math.sin(AK) * XK
                },
                gold: aK === wK - 1 ? KK - iK * (wK - 1) : iK,
                delayMs: 45 * aK,
                step: aK,
                steps: wK
              })
            }
            return pK
          }(KK);
          XK((KK => [...KK, ...wK.slice(0, Math.max(0, 24 - KK.length))]))
        }
      }), [wK]), (0, aK.useEffect)((() => () => {
        var KK;
        null === (KK = QK.current) || void 0 === KK || KK.cancel()
      }), []), (0, aK.useLayoutEffect)((() => () => {
        aw.f.setInFlight(Aw, 0)
      }), []);
      const sK = (0, aK.useCallback)(((KK, wK) => {
          UK.current = wK, iK.onCoinLanded(KK.step, KK.steps), XK((wK => wK.filter((wK => {
            let {
              id: iK
            } = wK;
            return iK !== KK.id
          }))))
        }), [iK]),
        jK = AK.length,
        tK = (0, aK.useRef)(jK);
      (0, aK.useEffect)((() => {
        var KK, wK;
        jK < tK.current && (null === (KK = QK.current) || void 0 === KK || KK.cancel(), QK.current = (null !== (wK = UK.current) && void 0 !== wK ? wK : VK.current).animate(0 === jK ? Qw : rw, {
          duration: 0 === jK ? 380 : 160,
          easing: "ease-out"
        }));
        tK.current = jK
      }), [jK]);
      const PK = AK.reduce(((KK, wK) => KK + wK.gold), 0);
      return (0, aK.useLayoutEffect)((() => {
        aw.f.setInFlight(Aw, PK)
      }), [PK]), (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsx)(pw.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, qK.jsxs)("div", {
            ref: VK,
            className: "GreenvilleGoldPurseBody",
            children: [(0, qK.jsx)("span", {
              ref: rK,
              className: "GreenvilleGoldPurseIcon",
              children: (0, qK.jsx)(RK.e, {
                itemName: Xw,
                amount: 0
              })
            }), (0, qK.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, ww.e)(Math.max(0, wK - PK))
            })]
          })
        }), (0, CK.createPortal)(AK.map((KK => (0, qK.jsx)(sw, {
          coin: KK,
          target: rK,
          onLanded: sK
        }, KK.id))), (0, OK.f)())]
      })
    }

    function sw(KK) {
      let {
        coin: wK,
        target: iK,
        onLanded: pK
      } = KK;
      const AK = (0, aK.useRef)(null),
        [XK] = (0, aK.useState)((() => aw.f.getLanding(Aw))),
        [VK, rK] = (0, aK.useState)(null !== XK);
      return (0, aK.useEffect)((() => {
        const KK = (null !== XK && void 0 !== XK ? XK : iK.current).getBoundingClientRect(),
          {
            burst: aK
          } = wK,
          VK = window.innerWidth / 2,
          QK = window.innerHeight / 2,
          WK = KK.left + KK.width / 2,
          UK = KK.top + KK.height / 2,
          vK = AK.current.animate([{
            transform: `translate(${VK}px, ${QK}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${VK+.7*aK.x}px, ${QK+.7*aK.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${VK+aK.x}px, ${QK+aK.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${VK+aK.x}px, ${QK+aK.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${WK}px, ${UK}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: wK.delayMs,
            fill: "both"
          });
        let sK = vK;
        sK.onfinish = () => {
          pK(wK, XK)
        };
        const jK = aw.f.subscribe((() => {
          var KK;
          if (null === XK || sK !== vK || aw.f.hasLanding(Aw, XK)) return;
          const aK = iK.current.getBoundingClientRect();
          vK.commitStyles(), sK = AK.current.animate([{
            transform: `translate(${aK.left+aK.width/2}px, ${aK.top+aK.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + wK.delayMs - Number(null !== (KK = vK.currentTime) && void 0 !== KK ? KK : 0)),
            easing: "ease-in",
            fill: "both"
          }), sK.onfinish = () => {
            pK(wK, null)
          }, vK.onfinish = null, vK.cancel(), rK(!1)
        }));
        return () => {
          jK(), sK.onfinish = null, sK.cancel()
        }
      }), [wK, iK, XK, pK]), (0, qK.jsx)("div", {
        ref: AK,
        className: jK()("GreenvilleGoldCoin", {
          IntoMenu: VK
        }),
        children: (0, qK.jsx)(RK.e, {
          itemName: Xw,
          amount: 0
        })
      })
    }
    var jw = iK(45804);
    class tw {
      constructor(KK) {
        this.onTimedOut = KK, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.c;
        this.timer ??= setTimeout(this.onTimeout, KK)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Rw {
      constructor(KK, wK) {
        this.send = KK, this.onAnswersTimedOut = wK, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const KK = performance.now();
          for (; this.unanswered.length > 0 && KK - this.unanswered[0].sentAtMs >= jw.c;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new tw(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((KK => {
          let {
            request: wK
          } = KK;
          return wK
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(KK) {
        const wK = this.nextId++;
        this.unanswered.push({
          request: KK,
          id: wK,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(KK, wK)
      }
      takeAnswer(KK) {
        const wK = this.unanswered.findIndex((wK => wK.id === KK));
        if (-1 === wK) return null;
        const {
          request: iK
        } = this.unanswered[wK];
        return this.unanswered.splice(0, wK + 1), this.waitForOldest(), iK
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + jw.c - performance.now()))
      }
    }
    class Pw {
      constructor(KK, wK, iK) {
        this.confirmed = KK, this.send = wK, this.onAnswersTimedOut = iK, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new tw(this.onAnswerTimeout)
      }
      confirm(KK) {
        this.confirmed = KK
      }
      getLastPending() {
        var KK, wK;
        return null !== (KK = this.held) && void 0 !== KK ? KK : null === (wK = this.sent) || void 0 === wK ? void 0 : wK.Lj
      }
      getLatest() {
        var KK;
        return null !== (KK = this.getLastPending()) && void 0 !== KK ? KK : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(KK) {
        void 0 === this.sent ? this.sendPick(KK) : this.held = KK
      }
      takeAnswer(KK, wK) {
        var iK;
        this.confirmed = wK, KK === (null === (iK = this.sent) || void 0 === iK ? void 0 : iK.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(KK) {
        this.sent = {
          Lj: KK,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(KK, this.sent.id)
      }
      sendHeld() {
        const KK = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== KK && KK !== this.confirmed && (this.sendPick(KK), !0)
      }
    }
    class uw {
      constructor(KK, wK, iK) {
        this.closed = KK, this.OU = wK, this.menu = iK, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = KK
      }
      getView() {
        return this.view
      }
      show(KK) {
        this.set(KK), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(KK) {
        this.view = KK, this.OU(KK)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const Yw = "greenvilleDepotView",
      qw = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class gw extends uw {
      constructor(KK, wK, iK) {
        super(qw, KK, wK), this.picks = void 0, this.select = KK => {
          this.set({
            ...this.getView(),
            selected: KK
          })
        }, this.Lj = KK => {
          const wK = this.getView();
          KK !== wK.picked && (this.picks.push(KK), this.set({
            ...wK,
            picked: KK,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const KK = this.getView();
          KK.open && this.set({
            ...KK,
            picked: this.picks.getLatest()
          })
        }, this.picks = new Pw(0, iK, this.onAnswersTimedOut)
      }
      BU(KK) {
        if ("openDepot" === KK[0]) {
          const wK = KK[4];
          null !== wK && this.picks.takeAnswer(wK, KK[2]);
          const iK = this.getView();
          if (null !== wK && !iK.open) return;
          this.picks.confirm(KK[2]);
          const pK = this.picks.getLatest(),
            aK = !iK.open;
          this.show({
            open: !0,
            explosives: KK[1],
            picked: pK,
            selected: aK ? pK : iK.selected,
            level: KK[3],
            line: aK ? "demolitionDepotIntro" : iK.line
          })
        } else "closeDepot" !== KK[0] && "hide" !== KK[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var Iw = iK(1884),
      Lw = iK(1974),
      Hw = iK(39822),
      hw = iK(6918),
      Nw = iK(2713),
      bw = iK(7700);

    function Cw(KK) {
      var wK;
      let {
        item: iK,
        className: pK
      } = KK;
      return (0, qK.jsx)(Nw.b, {
        className: pK,
        text: null !== (wK = (0, Hw.displayNameOf)((0, hw.b)(iK))) && void 0 !== wK ? wK : iK
      })
    }

    function Dw(KK) {
      let {
        item: wK
      } = KK;
      return (0, qK.jsx)(RK.e, {
        itemName: wK,
        amount: 0
      })
    }

    function Jw(KK) {
      let {
        open: wK,
        onDismiss: iK,
        title: pK,
        className: aK,
        headerExtra: AK,
        tabs: XK,
        status: VK,
        children: rK
      } = KK;
      const QK = `${aK}Title`;
      return (0, qK.jsx)(bw.b, {
        show: wK,
        close: iK,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, qK.jsxs)("section", {
          className: jK()("GreenvilleBoard", aK),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": QK,
          children: [(0, qK.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, qK.jsx)("h2", {
              id: QK,
              className: "VisuallyHidden",
              children: pK
            }), AK, (0, qK.jsx)(Lw.j, {
              onClick: iK
            })]
          }), XK, (0, qK.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: rK
          }), VK && (0, qK.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, qK.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: VK.speaker
            }), VK.line]
          })]
        })
      })
    }

    function Mw(KK) {
      let {
        tabs: wK,
        selected: iK,
        onSelect: pK
      } = KK;
      return (0, qK.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: wK.map((KK => {
          const wK = KK.id === iK;
          return (0, qK.jsxs)("button", {
            type: "button",
            className: jK()("GreenvilleBoardTab", {
              Selected: wK
            }),
            "aria-pressed": wK,
            "data-pad-tab": !0,
            "data-pad-selected": wK ? "true" : void 0,
            onClick: () => {
              pK(KK.id)
            },
            children: [KK.label, KK.badge]
          }, KK.id)
        }))
      })
    }

    function Ow(KK) {
      let {
        className: wK,
        roomy: iK = !1,
        children: pK
      } = KK;
      return (0, qK.jsx)("div", {
        className: jK()("GreenvilleBoardTiles", wK, {
          Roomy: iK
        }),
        style: iK ? {
          "--tile-columns": (AK = aK.Children.count(pK), AK <= 3 ? AK : Math.min(4, Math.ceil(AK / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: pK
      });
      var AK
    }

    function dw(KK) {
      let {
        icon: wK,
        name: iK,
        selected: pK,
        locked: aK = !1,
        className: AK,
        onSelect: XK,
        children: VK
      } = KK;
      return (0, qK.jsxs)("button", {
        type: "button",
        className: jK()("GreenvilleBoardTile", AK, {
          Selected: pK,
          Locked: aK
        }),
        "aria-pressed": pK,
        "data-pad-default-focus": pK || void 0,
        onClick: XK,
        children: [(0, qK.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: wK
        }), (0, qK.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: iK
        }), VK]
      })
    }

    function fw(KK) {
      let {
        icon: wK,
        name: iK,
        badges: pK,
        children: aK
      } = KK;
      return (0, qK.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, qK.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, qK.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, qK.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: wK
            })
          }), (0, qK.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, qK.jsx)("h3", {
              children: iK
            }), pK && (0, qK.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: pK
            })]
          })]
        }), aK]
      })
    }

    function ew(KK) {
      let {
        level: wK
      } = KK;
      const {
        t: iK
      } = (0, MK.C)();
      return (0, qK.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, qK.jsx)(Iw.b, {
          name: "lock"
        }), iK("greenvilleGame:boardLevelBadge", {
          level: wK
        })]
      })
    }

    function ow() {
      const {
        t: KK
      } = (0, MK.C)();
      return (0, qK.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: KK("greenvilleGame:demolitionDepotPicked")
      })
    }

    function Fw(KK) {
      let {
        line: wK,
        picked: iK,
        level: pK
      } = KK;
      const aK = wK[3];
      return (0, qK.jsxs)(qK.Fragment, {
        children: [iK && (0, qK.jsx)(ow, {}), aK > pK && (0, qK.jsx)(ew, {
          level: aK
        })]
      })
    }

    function Zw(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)(), aK = wK.selected, AK = wK.explosives[aK], [XK, VK, rK, QK, WK] = AK, UK = aK === wK.picked, vK = QK > wK.level;
      return (0, qK.jsxs)(fw, {
        icon: (0, qK.jsx)(Dw, {
          item: XK
        }),
        name: pK(`greenvilleGame:${VK}`),
        badges: vK && (0, qK.jsx)(ew, {
          level: QK
        }),
        children: [(0, qK.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: pK(`greenvilleGame:${rK}`)
        }), (0, qK.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: pK("greenvilleGame:demolitionDepotMaxLive", {
            count: WK
          })
        }), (0, qK.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [UK && (0, qK.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: pK("greenvilleGame:demolitionDepotPicked")
          }), !UK && (0, qK.jsx)(Lw.f, {
            disabled: vK,
            onClick: () => {
              iK.Lj(aK)
            },
            children: pK("greenvilleGame:demolitionDepotLoad")
          }), vK && (0, qK.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pK("greenvilleGame:demolitionDepotLocked", {
              level: QK
            })
          })]
        })]
      })
    }

    function xw(KK) {
      let {
        controller: wK
      } = KK;
      const iK = (0, PK.i)(Yw, wK.getView()),
        {
          t: pK
        } = (0, MK.C)();
      return 0 === iK.explosives.length ? null : (0, qK.jsxs)(Jw, {
        open: iK.open,
        onDismiss: wK.dismiss,
        title: pK("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, qK.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: pK("greenvilleGame:demolitionDepotLevel", {
            level: iK.level
          })
        }),
        status: {
          speaker: pK("greenvilleGame:demolitionGrubnikName"),
          line: pK(`greenvilleGame:${iK.line}`)
        },
        children: [(0, qK.jsx)(Ow, {
          roomy: !0,
          children: iK.explosives.map(((KK, aK) => {
            const [AK, XK, VK, rK, QK] = KK;
            return (0, qK.jsxs)(dw, {
              icon: (0, qK.jsx)(Dw, {
                item: AK
              }),
              name: pK(`greenvilleGame:${XK}`),
              selected: aK === iK.selected,
              locked: rK > iK.level,
              className: jK()("GreenvilleDepotCrate", {
                Picked: aK === iK.picked
              }),
              onSelect: () => {
                wK.select(aK)
              },
              children: [(0, qK.jsx)(Fw, {
                line: KK,
                picked: aK === iK.picked,
                level: iK.level
              }), (0, qK.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: pK("greenvilleGame:demolitionDepotMaxLive", {
                  count: QK
                })
              }), (0, qK.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: pK(`greenvilleGame:${VK}`)
              })]
            }, AK)
          }))
        }), (0, qK.jsx)(Zw, {
          view: iK,
          controller: wK
        })]
      })
    }
    const yw = "greenvilleGarageView",
      zw = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class Sw extends uw {
      constructor(KK, wK, iK) {
        super(zw, KK, wK), this.picks = void 0, this.select = KK => {
          this.set({
            ...this.getView(),
            selected: KK
          })
        }, this.Lj = KK => {
          KK !== this.picks.getLastPending() && (this.picks.push(KK), this.set({
            ...this.getView(),
            out: KK,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const KK = this.getView();
          KK.open && this.set({
            ...KK,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new Pw(null, iK, this.onAnswersTimedOut)
      }
      BU(KK) {
        if ("open" === KK[0]) {
          var wK;
          const iK = KK[3];
          null !== iK && this.picks.takeAnswer(iK, KK[2]);
          const pK = this.getView();
          if (null !== iK && !pK.open) return;
          this.picks.confirm(KK[2]);
          const aK = KK[1],
            AK = this.picks.getLatest(),
            XK = !pK.open;
          this.show({
            open: !0,
            cars: aK,
            out: AK,
            awaiting: !this.picks.isEmpty(),
            selected: XK ? null !== (wK = null !== AK && void 0 !== AK ? AK : aK[0]) && void 0 !== wK ? wK : null : pK.selected,
            line: XK ? "dealershipGarageIntro" : pK.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function mw() {
      const {
        t: KK
      } = (0, MK.C)();
      return (0, qK.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: KK("greenvilleGame:dealershipGarageOut")
      })
    }

    function Tw(KK) {
      let {
        car: wK,
        out: iK,
        awaiting: pK,
        controller: aK
      } = KK;
      const {
        t: AK
      } = (0, MK.C)();
      return (0, qK.jsx)(fw, {
        icon: (0, qK.jsx)(Dw, {
          item: wK
        }),
        name: (0, qK.jsx)(Cw, {
          item: wK
        }),
        children: (0, qK.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [iK && (0, qK.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: AK("greenvilleGame:dealershipGarageOut")
          }), (0, qK.jsx)(Lw.f, {
            disabled: iK && pK,
            onClick: () => {
              aK.Lj(wK)
            },
            children: AK(iK ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function Gw(KK) {
      let {
        controller: wK
      } = KK;
      const iK = (0, PK.i)(yw, wK.getView()),
        {
          t: pK
        } = (0, MK.C)(),
        aK = 0 === iK.cars.length;
      return (0, qK.jsxs)(Jw, {
        open: iK.open,
        onDismiss: wK.dismiss,
        title: pK("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: pK("greenvilleGame:dealershipDelName"),
          line: pK(aK ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${iK.line}`)
        },
        children: [!aK && (0, qK.jsx)(Ow, {
          roomy: !0,
          children: iK.cars.map((KK => {
            const pK = KK === iK.out;
            return (0, qK.jsx)(dw, {
              icon: (0, qK.jsx)(Dw, {
                item: KK
              }),
              name: (0, qK.jsx)(Cw, {
                item: KK
              }),
              selected: KK === iK.selected,
              className: jK()("GreenvilleGarageBay", {
                Out: pK
              }),
              onSelect: () => {
                wK.select(KK)
              },
              children: pK && (0, qK.jsx)(mw, {})
            }, KK)
          }))
        }), null !== iK.selected && (0, qK.jsx)(Tw, {
          car: iK.selected,
          out: iK.selected === iK.out,
          awaiting: iK.awaiting,
          controller: wK
        })]
      })
    }
    const Ew = {
        kind: "intro"
      },
      kw = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: Ew
      };

    function lw(KK) {
      let [wK, iK, pK, aK, AK, XK] = KK;
      return {
        slot: wK,
        titleKey: iK,
        items: pK,
        exp: aK,
        gold: AK,
        accepted: XK,
        ready: pK.every((KK => {
          let [, wK, iK] = KK;
          return iK >= wK
        }))
      }
    }

    function nw(KK, wK) {
      return "sell" === wK.action ? function(KK, wK) {
        const iK = KK.sellLines.map((KK => {
          const [iK, , pK] = KK;
          return null !== wK && wK !== iK ? KK : [iK, 0, pK]
        }));
        return {
          ...KK,
          sellLines: iK
        }
      }(KK, wK.item) : "accept" === wK.action ? function(KK, wK) {
        var iK;
        const pK = KK.orders[wK];
        return {
          ...KK,
          tracked: null !== (iK = KK.tracked) && void 0 !== iK ? iK : wK,
          orders: KK.orders.map((KK => KK === pK ? {
            ...KK,
            accepted: !0
          } : KK)),
          sellLines: KK.sellLines.map((KK => {
            const [wK, iK, aK] = KK, AK = pK.items.find((KK => {
              let [iK] = KK;
              return iK === wK
            }));
            return void 0 === AK ? KK : [wK, Math.max(0, iK - AK[1]), aK]
          }))
        }
      }(KK, wK.slot) : "track" === wK.action ? {
        ...KK,
        tracked: wK.slot
      } : {
        ...KK,
        delivering: [...KK.delivering, wK.slot]
      }
    }
    const Bw = "greenvilleLumberMillView",
      Ki = "greenvilleLumberTrackerView";
    class wi extends uw {
      constructor(KK, wK, iK, pK) {
        super(kw, KK, iK), this.publishTracker = wK, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Ew, this.selectTab = KK => {
          this.tab = KK, this.set({
            ...this.getView(),
            tab: KK
          })
        }, this.selectOrder = KK => {
          this.selectedSlot = KK, this.set({
            ...this.getView(),
            selectedSlot: KK
          })
        }, this.selectWood = KK => {
          this.selectedWood = KK, this.set({
            ...this.getView(),
            selectedWood: KK
          })
        }, this.accept = KK => {
          this.findOrder(KK).accepted || this.queue({
            action: "accept",
            slot: KK
          })
        }, this.track = KK => {
          this.getView().tracked !== KK && this.findOrder(KK).accepted && this.queue({
            action: "track",
            slot: KK
          })
        }, this.deliver = KK => {
          const wK = this.findOrder(KK);
          wK.accepted && wK.ready && !this.getView().delivering.includes(KK) && this.queue({
            action: "deliver",
            slot: KK
          })
        }, this.sell = KK => {
          this.getView().sellLines.some((wK => {
            let [iK, pK] = wK;
            return pK > 0 && (null === KK || KK === iK)
          })) && this.queue({
            action: "sell",
            item: KK
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Rw(((KK, wK) => {
          pK(function(KK, wK) {
            return "sell" === KK.action ? {
              lumberAction: "sell",
              lumberSellItem: KK.item,
              greenvilleLumberRequestId: wK
            } : {
              lumberAction: KK.action,
              lumberSlot: KK.slot,
              greenvilleLumberRequestId: wK
            }
          }(KK, wK))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      BU(KK) {
        if ("open" === KK[0]) {
          const iK = KK[5],
            pK = null === iK ? null : this.commands.takeAnswer(iK),
            aK = !this.getView().open;
          if (null !== iK && aK) return;
          if (aK) this.onReopened(KK);
          else if (null !== pK) {
            var wK;
            this.line = null !== (wK = function(KK, wK, iK) {
              if ("deliver" === KK.action) {
                const [, pK] = wK[1][KK.slot];
                return iK[1][KK.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: pK
                }
              }
              if ("sell" !== KK.action) return null;
              let pK = 0;
              return wK[3].forEach(((wK, aK) => {
                let [AK, XK] = wK;
                null !== KK.item && KK.item !== AK || (pK += Math.max(0, XK - iK[3][aK][1]))
              })), pK > 0 ? {
                kind: "bought",
                count: pK
              } : null
            }(pK, this.board, KK)) && void 0 !== wK ? wK : this.line
          }
          this.board = KK, this.show(this.getBoardView())
        } else "close" === KK[0] ? this.close() : (this.tracker = null === KK[1] ? null : lw(KK[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(KK) {
        return this.getView().orders.find((wK => wK.slot === KK))
      }
      onReopened(KK) {
        let [, wK, , iK] = KK;
        const pK = wK.map(lw).find((KK => KK.accepted && KK.ready)),
          aK = iK.findIndex((KK => {
            let [, wK] = KK;
            return wK > 0
          }));
        void 0 === pK && -1 !== aK || (this.tab = "orders"), void 0 !== pK && (this.selectedSlot = pK.slot), -1 === aK || this.selectedWood < iK.length && iK[this.selectedWood][1] > 0 || (this.selectedWood = aK), this.line = Ew
      }
      getBoardView() {
        const [, KK, wK, iK, pK] = this.board;
        let aK = {
          open: !0,
          orders: KK.map(lw),
          tracked: wK,
          sellLines: iK,
          level: pK,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const AK of this.commands.getPending()) aK = nw(aK, AK);
        return aK
      }
      queue(KK) {
        this.commands.push(KK), this.set(this.getBoardView())
      }
    }
    var ii = iK(1862),
      ai = iK(2796);

    function Ai(KK) {
      let {
        amount: wK,
        fullAmount: iK = wK,
        item: pK = Xw,
        held: aK,
        inTile: AK = !1,
        iconRef: XK
      } = KK;
      return (0, qK.jsx)(ii.d, {
        delayShow: 200,
        hoverOnly: AK,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, qK.jsx)(Xi, {
          item: pK,
          amount: wK,
          held: aK
        }),
        children: (0, qK.jsxs)("span", {
          className: jK()("GreenvilleBoardChip", {
            Short: void 0 !== aK && aK < wK
          }),
          children: [(0, qK.jsx)("span", {
            ref: XK,
            className: "GreenvilleBoardChipIcon",
            children: (0, qK.jsx)(Dw, {
              item: pK
            })
          }), iK > wK && (0, qK.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: iK.toLocaleString()
          }), wK.toLocaleString()]
        })
      })
    }

    function Xi(KK) {
      let {
        item: wK,
        amount: iK,
        held: pK
      } = KK;
      const {
        t: aK
      } = (0, MK.C)(), AK = (0, ai.h)("itemInfo", (KK => KK[wK]));
      return (0, qK.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, qK.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, qK.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, qK.jsx)(Dw, {
              item: wK
            })
          }), (0, qK.jsx)(Cw, {
            item: wK,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === AK || void 0 === AK ? void 0 : AK.description) && (0, qK.jsx)(Nw.b, {
          text: AK.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== pK && (0, qK.jsxs)("div", {
          className: jK()("GreenvilleChipTooltipHeld", {
            Short: pK < iK
          }),
          children: [(0, qK.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: aK("greenvilleGame:boardYouHave")
          }), (0, qK.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, qK.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: pK.toLocaleString()
            }), ` / ${iK.toLocaleString()}`]
          }), (0, qK.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, qK.jsx)("span", {
              style: {
                width: (iK > 0 ? 100 * Math.min(1, pK / iK) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Vi(KK) {
      let {
        children: wK
      } = KK;
      const iK = (0, aK.useRef)(null);
      (0, aw.i)(Aw, iK);
      const pK = (0, aw.m)(Aw, Vw());
      return (0, qK.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [wK, (0, qK.jsx)(Ai, {
          amount: pK,
          iconRef: iK
        })]
      })
    }

    function ri(KK, wK, iK) {
      const pK = (0, aK.useRef)({
          slot: KK,
          accepted: wK
        }),
        AK = (0, aK.useRef)(-1 / 0);
      return (0, aK.useLayoutEffect)((() => {
        pK.current.slot === KK && pK.current.accepted && !wK && (AK.current = performance.now()), pK.current = {
          slot: KK,
          accepted: wK
        }
      }), [KK, wK]), () => {
        performance.now() - AK.current >= 500 && iK(KK)
      }
    }
    const Qi = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Wi(KK, wK) {
      return KK.accepted ? KK.ready ? "Ready" : KK.slot === wK ? "Tracking" : "Accepted" : "New"
    }

    function Ui(KK) {
      let {
        state: wK
      } = KK;
      const {
        t: iK
      } = (0, MK.C)();
      return (0, qK.jsx)("span", {
        className: jK()("GreenvilleBoardBadge GreenvilleLumberState", wK, {
          Muted: "Accepted" === wK
        }),
        children: iK(`greenvilleGame:${Qi[wK]}`)
      })
    }

    function vi(KK) {
      let {
        order: wK
      } = KK;
      return (0, qK.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: wK.items.map((KK => {
          let [wK, iK, pK] = KK;
          const aK = pK >= iK;
          return (0, qK.jsxs)("span", {
            className: jK()("GreenvilleLumberNeed", {
              Met: aK
            }),
            children: [(0, qK.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, qK.jsx)(Dw, {
                item: wK
              })
            }), (0, qK.jsx)(Cw, {
              item: wK,
              className: "GreenvilleLumberNeedName"
            }), (0, qK.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(pK, iK).toLocaleString(), "/", iK.toLocaleString()]
            }), (0, qK.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: aK && "\u2713"
            })]
          }, wK)
        }))
      })
    }

    function si(KK) {
      let {
        order: wK,
        inTile: iK = !1
      } = KK;
      const {
        t: pK
      } = (0, MK.C)();
      return (0, qK.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, qK.jsx)(Ai, {
          amount: wK.gold,
          inTile: iK
        }), (0, qK.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: pK("greenvilleGame:boardExpGain", {
            exp: wK.exp
          })
        })]
      })
    }

    function ji(KK) {
      let {
        view: wK,
        order: iK,
        controller: pK
      } = KK;
      const {
        t: aK
      } = (0, MK.C)(), {
        slot: AK,
        items: XK,
        accepted: VK,
        ready: rK
      } = iK, QK = ri(AK, VK, pK.accept), WK = XK.reduce(((KK, wK) => {
        let [, iK, pK] = wK;
        return KK + Math.max(0, iK - pK)
      }), 0);
      return (0, qK.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!VK && (0, qK.jsx)(Lw.f, {
          onClick: QK,
          children: aK("greenvilleGame:lumberBoardAccept")
        }), VK && (0, qK.jsx)(Lw.k, {
          disabled: !rK,
          loading: wK.delivering.includes(AK),
          onClick: () => {
            pK.deliver(AK)
          },
          children: aK("greenvilleGame:lumberBoardDeliver")
        }), VK && !rK && (0, qK.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: aK("greenvilleGame:lumberBoardDeliverMissing", {
            count: WK
          })
        }), VK && AK !== wK.tracked && (0, qK.jsx)(Lw._, {
          onClick: () => {
            pK.track(AK)
          },
          children: aK("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function ti(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)(), aK = wK.orders[wK.selectedSlot], AK = Wi(aK, wK.tracked), XK = aK.accepted && aK.slot === wK.tracked;
      return (0, qK.jsxs)(fw, {
        icon: (0, qK.jsx)(Dw, {
          item: aK.items[0][0]
        }),
        name: pK(`greenvilleGame:${aK.titleKey}`),
        badges: (0, qK.jsxs)(qK.Fragment, {
          children: [(0, qK.jsx)(Ui, {
            state: AK
          }), XK && "Ready" === AK && (0, qK.jsx)(Ui, {
            state: "Tracking"
          })]
        }),
        children: [(0, qK.jsx)(vi, {
          order: aK
        }), (0, qK.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: pK("greenvilleGame:lumberBoardReward")
            }), (0, qK.jsx)("dd", {
              children: (0, qK.jsx)(si, {
                order: aK
              })
            })]
          })
        }), (0, qK.jsx)(ji, {
          view: wK,
          order: aK,
          controller: iK
        })]
      })
    }

    function Ri(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)();
      return (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsx)(Ow, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: wK.orders.map((KK => {
            const aK = Wi(KK, wK.tracked);
            return (0, qK.jsxs)(dw, {
              icon: (0, qK.jsx)(Dw, {
                item: KK.items[0][0]
              }),
              name: pK(`greenvilleGame:${KK.titleKey}`),
              selected: KK.slot === wK.selectedSlot,
              className: jK()("GreenvilleLumberTicket", aK),
              onSelect: () => {
                iK.selectOrder(KK.slot)
              },
              children: [(0, qK.jsx)(Ui, {
                state: aK
              }), (0, qK.jsx)(vi, {
                order: KK
              }), (0, qK.jsx)(si, {
                order: KK,
                inTile: !0
              })]
            }, KK.slot)
          }))
        }), (0, qK.jsx)(ti, {
          view: wK,
          controller: iK
        })]
      })
    }

    function ci(KK) {
      let {
        item: wK
      } = KK;
      return (0, qK.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, qK.jsx)(Dw, {
          item: wK
        })
      })
    }

    function Pi(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)(), [aK, AK, XK] = wK.sellLines[wK.selectedWood], VK = function(KK, wK) {
        let iK = 0,
          pK = 0;
        for (const aK of KK.orders)
          if (aK.accepted)
            for (const [KK, AK, XK] of aK.items) KK === wK && (iK += AK, pK = XK);
        return Math.min(iK, pK)
      }(wK, aK), rK = wK.sellLines.some((KK => {
        let [, wK] = KK;
        return wK > 0
      }));
      return (0, qK.jsxs)(fw, {
        icon: (0, qK.jsx)(ci, {
          item: aK
        }),
        name: (0, qK.jsx)(Cw, {
          item: aK
        }),
        badges: AK > 0 && (0, qK.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: pK("greenvilleGame:lumberBoardSellHeld", {
            count: AK
          })
        }),
        children: [(0, qK.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: pK("greenvilleGame:boardYouHave")
            }), (0, qK.jsx)("dd", {
              children: (VK + AK).toLocaleString()
            })]
          }), (0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: pK("greenvilleGame:lumberBoardSellKept")
            }), (0, qK.jsx)("dd", {
              children: VK.toLocaleString()
            })]
          }), (0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: pK("greenvilleGame:lumberBoardSellSpare")
            }), (0, qK.jsx)("dd", {
              className: jK()("GreenvilleLumberSpare", {
                None: 0 === AK
              }),
              children: AK.toLocaleString()
            })]
          }), (0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: pK("greenvilleGame:lumberBoardSellEach")
            }), (0, qK.jsx)("dd", {
              children: (0, qK.jsx)(Ai, {
                amount: XK
              })
            })]
          })]
        }), (0, qK.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, qK.jsxs)(Lw.k, {
            disabled: 0 === AK,
            onClick: () => {
              iK.sell(aK)
            },
            children: [AK > 0 && pK("greenvilleGame:lumberBoardSell", {
              count: AK
            }), 0 === AK && pK(VK > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, qK.jsx)(Lw.f, {
            disabled: !rK,
            onClick: () => {
              iK.sell(null)
            },
            children: pK("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function ui(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)();
      return (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsx)(Ow, {
          className: "GreenvilleLumberWoodPile",
          children: wK.sellLines.map(((KK, aK) => {
            let [AK, XK, VK] = KK;
            return (0, qK.jsxs)(dw, {
              icon: (0, qK.jsx)(ci, {
                item: AK
              }),
              name: (0, qK.jsx)(Cw, {
                item: AK
              }),
              selected: aK === wK.selectedWood,
              className: jK()("GreenvilleLumberWood", {
                Spare: XK > 0
              }),
              onSelect: () => {
                iK.selectWood(aK)
              },
              children: [XK > 0 && (0, qK.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: pK("greenvilleGame:lumberBoardSellHeld", {
                  count: XK
                })
              }), (0, qK.jsx)(Ai, {
                amount: VK,
                inTile: !0
              })]
            }, AK)
          }))
        }), (0, qK.jsx)(Pi, {
          view: wK,
          controller: iK
        })]
      })
    }

    function Yi(KK) {
      let {
        controller: wK
      } = KK;
      const iK = (0, PK.i)(Bw, wK.getView()),
        {
          t: pK
        } = (0, MK.C)(),
        aK = function(KK) {
          const {
            t: wK
          } = (0, MK.C)();
          return "delivered" === KK.kind ? wK("greenvilleGame:lumberTimbertoothThanks", {
            order: wK(`greenvilleGame:${KK.titleKey}`)
          }) : "bought" === KK.kind ? wK("greenvilleGame:lumberTimbertoothBought", {
            count: KK.count
          }) : wK("greenvilleGame:lumberBoardIntro")
        }(iK.line);
      if (0 === iK.orders.length) return null;
      const AK = iK.orders.filter((KK => KK.accepted && KK.ready)).length,
        XK = iK.sellLines.reduce(((KK, wK) => {
          let [, iK] = wK;
          return KK + iK
        }), 0);
      return (0, qK.jsxs)(Jw, {
        open: iK.open,
        onDismiss: wK.dismiss,
        title: pK("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, qK.jsx)(Vi, {
          children: (0, qK.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: pK("greenvilleGame:lumberBoardLevel", {
              level: iK.level
            })
          })
        }),
        tabs: (0, qK.jsx)(Mw, {
          tabs: [{
            id: "orders",
            label: pK("greenvilleGame:lumberBoardOrders"),
            badge: AK > 0 && (0, qK.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: pK("greenvilleGame:lumberBoardReadyCount", {
                count: AK
              })
            })
          }, {
            id: "sell",
            label: pK("greenvilleGame:lumberBoardSellHeading"),
            badge: XK > 0 && (0, qK.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: pK("greenvilleGame:lumberBoardSellHeld", {
                count: XK
              })
            })
          }],
          selected: iK.tab,
          onSelect: wK.selectTab
        }),
        status: {
          speaker: pK("greenvilleGame:lumberTimbertoothName"),
          line: aK
        },
        children: ["orders" === iK.tab && (0, qK.jsx)(Ri, {
          view: iK,
          controller: wK
        }), "sell" === iK.tab && (0, qK.jsx)(ui, {
          view: iK,
          controller: wK
        })]
      })
    }

    function qi(KK) {
      let {
        controller: wK
      } = KK;
      (0, PK.i)(Ki, null);
      const {
        t: iK
      } = (0, MK.C)(), pK = wK.getTracker();
      return null === pK ? null : (0, qK.jsxs)(pw.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, qK.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: iK(`greenvilleGame:${pK.titleKey}`)
        }), (0, qK.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: pK.items.map((KK => {
            let [wK, iK, pK] = KK;
            return (0, qK.jsxs)("li", {
              className: jK()("GreenvilleTrackerRow", {
                Done: pK >= iK
              }),
              children: [(0, qK.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, qK.jsx)(RK.e, {
                  itemName: wK,
                  amount: 0
                })
              }), (0, qK.jsx)(Cw, {
                item: wK,
                className: "GreenvilleTrackerLabel"
              }), (0, qK.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(pK, iK), "/", iK]
              })]
            }, wK)
          }))
        }), pK.ready && (0, qK.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: iK("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const gi = "greenvilleOreBuyerView",
      Ii = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Li extends uw {
      constructor(KK, wK, iK) {
        super(Ii, KK, wK), this.sales = void 0, this.serverLines = [], this.select = KK => {
          this.set({
            ...this.getView(),
            selected: KK
          })
        }, this.sell = KK => {
          this.getView().lines.some((wK => {
            let [iK, , , pK] = wK;
            return pK > 0 && (null === KK || KK === iK)
          })) && (this.sales.push(KK), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const KK = this.getView();
          KK.open && this.set({
            ...KK,
            lines: this.getLines()
          })
        }, this.sales = new Rw(iK, this.onAnswersTimedOut)
      }
      BU(KK) {
        if ("close" !== KK[0]) {
          const [, wK, iK] = KK, pK = "open" === KK[0] ? KK[3] : null;
          null !== pK && this.sales.takeAnswer(pK);
          const aK = this.getView();
          if ((null !== pK || "refresh" === KK[0]) && !aK.open) return;
          this.serverLines = wK;
          const AK = wK.findIndex((KK => KK[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: aK.open ? aK.selected : Math.max(0, AK),
            level: iK
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const KK = this.sales.getPending();
        return this.serverLines.map((wK => {
          const [iK, pK, aK, , AK] = wK;
          return KK.some((KK => null === KK || KK === iK)) ? [iK, pK, aK, 0, AK] : wK
        }))
      }
    }

    function Hi(KK) {
      let {
        line: wK,
        level: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)(), [, , aK, AK, XK] = wK;
      return (0, qK.jsxs)(qK.Fragment, {
        children: [AK > 0 && (0, qK.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: pK("greenvilleGame:oreBuyerHeld", {
            count: AK
          })
        }), aK > iK && (0, qK.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, qK.jsx)(Iw.b, {
            name: "lock"
          }), pK("greenvilleGame:boardLevelBadge", {
            level: aK
          })]
        }), aK <= iK && XK && (0, qK.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: pK("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Ni(KK) {
      let {
        line: wK
      } = KK;
      return (0, qK.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, qK.jsx)(Dw, {
          item: wK[0]
        })
      })
    }

    function bi(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)(), aK = wK.lines[wK.selected], [AK, XK, VK, rK, QK] = aK, WK = VK > wK.level, UK = wK.lines.some((KK => KK[3] > 0));
      return (0, qK.jsxs)(fw, {
        icon: (0, qK.jsx)(Ni, {
          line: aK
        }),
        name: (0, qK.jsx)(Cw, {
          item: AK
        }),
        badges: (0, qK.jsx)(Hi, {
          line: aK,
          level: wK.level
        }),
        children: [(0, qK.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: pK("greenvilleGame:boardYouHave")
            }), (0, qK.jsx)("dd", {
              className: jK()("GreenvilleOreHeld", {
                None: 0 === rK
              }),
              children: rK.toLocaleString()
            })]
          }), (0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: pK("greenvilleGame:oreBuyerPriceEach")
            }), (0, qK.jsx)("dd", {
              children: (0, qK.jsx)(Ai, {
                amount: XK
              })
            })]
          })]
        }), QK && (0, qK.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: pK("greenvilleGame:oreBuyerLegendary")
        }), WK && (0, qK.jsxs)(qK.Fragment, {
          children: [(0, qK.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: pK("greenvilleGame:oreBuyerLocked", {
              level: VK
            })
          }), (0, qK.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: pK("greenvilleGame:oreBuyerTip")
          })]
        }), (0, qK.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, qK.jsxs)(Lw.k, {
            disabled: 0 === rK,
            onClick: () => {
              iK.sell(AK)
            },
            children: [rK > 0 && pK("greenvilleGame:oreBuyerSell", {
              count: rK
            }), 0 === rK && pK("greenvilleGame:oreBuyerSellNone")]
          }), (0, qK.jsx)(Lw.f, {
            disabled: !UK,
            onClick: () => {
              iK.sell(null)
            },
            children: pK("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Ci(KK) {
      let {
        controller: wK
      } = KK;
      const iK = (0, PK.i)(gi, wK.getView()),
        {
          t: pK
        } = (0, MK.C)();
      return 0 === iK.lines.length ? null : (0, qK.jsxs)(Jw, {
        open: iK.open,
        onDismiss: wK.dismiss,
        title: pK("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, qK.jsx)(Vi, {
          children: (0, qK.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: pK("greenvilleGame:oreBuyerLevel", {
              level: iK.level
            })
          })
        }),
        status: {
          speaker: pK("greenvilleGame:oreBuyerName"),
          line: pK("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, qK.jsx)(Ow, {
          roomy: !0,
          children: iK.lines.map(((KK, pK) => {
            const [aK, AK, XK, VK, rK] = KK;
            return (0, qK.jsxs)(dw, {
              icon: (0, qK.jsx)(Ni, {
                line: KK
              }),
              name: (0, qK.jsx)(Cw, {
                item: aK
              }),
              selected: pK === iK.selected,
              locked: XK > iK.level && 0 === VK,
              className: jK()("GreenvilleOreTile", {
                Legendary: rK
              }),
              onSelect: () => {
                wK.select(pK)
              },
              children: [(0, qK.jsx)(Hi, {
                line: KK,
                level: iK.level
              }), (0, qK.jsx)(Ai, {
                amount: AK,
                inTile: !0
              })]
            }, aK)
          }))
        }), (0, qK.jsx)(bi, {
          view: iK,
          controller: wK
        })]
      })
    }
    const Di = {
      kind: "greet"
    };

    function Ji(KK) {
      return KK.every((KK => {
        let [, , wK, iK] = KK;
        return iK >= wK
      }))
    }

    function Mi(KK) {
      let [wK, iK, pK, aK, AK, XK] = KK;
      return {
        slot: wK,
        nameKey: iK,
        needs: pK,
        exp: aK,
        gold: AK,
        accepted: XK,
        ready: Ji(pK)
      }
    }

    function Oi(KK, wK) {
      let [, , iK, pK] = KK;
      return wK ? iK : iK - pK
    }

    function di(KK, wK) {
      let [iK, pK] = KK;
      return iK === wK.item && null !== pK === wK.golden
    }

    function fi(KK, wK) {
      return (wK.golden ? KK.goldenLines : KK.sellLines).find((KK => di(KK, wK)))
    }

    function ei(KK, wK) {
      return "sell" === wK.action ? Zi(function(KK, wK, iK) {
        const pK = KK => {
          if (null !== wK && !di(KK, wK)) return KK;
          const [pK, aK, AK, XK, VK] = KK;
          return [pK, aK, AK - Oi(KK, iK), iK ? 0 : XK, VK]
        };
        return {
          ...KK,
          sellLines: KK.sellLines.map(pK),
          goldenLines: oi(KK.goldenLines.map(pK))
        }
      }(KK, wK.kind, wK.all)) : "accept" === wK.action ? function(KK, wK) {
        var iK;
        const {
          needs: pK
        } = KK.orders[wK], aK = KK => {
          const [wK, iK, aK, AK, XK] = KK, VK = Fi(pK, KK);
          return VK ? [wK, iK, aK, Math.min(aK, AK + VK[2]), XK] : KK
        };
        return {
          ...KK,
          tracked: null !== (iK = KK.tracked) && void 0 !== iK ? iK : wK,
          orders: KK.orders.map((KK => KK.slot === wK ? {
            ...KK,
            accepted: !0
          } : KK)),
          sellLines: KK.sellLines.map(aK),
          goldenLines: KK.goldenLines.map(aK)
        }
      }(KK, wK.slot) : "track" === wK.action ? {
        ...KK,
        tracked: wK.slot
      } : Zi(function(KK, wK) {
        const {
          needs: iK
        } = KK.orders[wK], pK = KK => {
          const [wK, pK, aK, AK, XK] = KK, VK = Fi(iK, KK);
          return VK ? [wK, pK, aK - VK[2], AK - VK[2], XK] : KK
        };
        return {
          ...KK,
          sellLines: KK.sellLines.map(pK),
          goldenLines: oi(KK.goldenLines.map(pK)),
          delivering: [...KK.delivering, wK]
        }
      }(KK, wK.slot))
    }

    function oi(KK) {
      return KK.filter((KK => {
        let [, , wK] = KK;
        return wK > 0
      }))
    }

    function Fi(KK, wK) {
      let [iK, pK] = wK;
      return KK.find((KK => {
        let [wK, aK] = KK;
        return wK === iK && aK === pK
      }))
    }

    function Zi(KK) {
      const wK = (wK, iK) => {
          const pK = (null === iK ? KK.sellLines : KK.goldenLines).find((KK => {
            let [iK] = KK;
            return iK === wK
          }));
          return pK ? pK[2] : 0
        },
        iK = KK.orders.map((iK => {
          if (KK.delivering.includes(iK.slot)) return iK;
          const pK = iK.needs.map((KK => {
            let [iK, pK, aK] = KK;
            return [iK, pK, aK, wK(iK, pK)]
          }));
          return {
            ...iK,
            needs: pK,
            ready: Ji(pK)
          }
        }));
      return {
        ...KK,
        orders: iK
      }
    }

    function xi(KK) {
      let [, , , wK, iK] = KK;
      return [...wK, ...iK].reduce(((KK, wK) => {
        let [, , iK] = wK;
        return KK + iK
      }), 0)
    }
    const yi = "greenvilleFarmBoardView",
      zi = "greenvilleFarmTrackerView",
      Si = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        goldenLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedOrder: 0,
        selectedProduce: null,
        line: Di
      };
    class mi extends uw {
      constructor(KK, wK, iK, pK) {
        super(Si, KK, iK), this.publishTracker = wK, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Di, this.selectTab = KK => {
          this.tab = KK, this.set(this.getBoardView())
        }, this.selectOrder = KK => {
          this.selectedOrder = KK, this.set(this.getBoardView())
        }, this.selectProduce = KK => {
          this.selectedProduce = KK, this.set(this.getBoardView())
        }, this.accept = KK => {
          this.getView().orders[KK].accepted || this.queue({
            action: "accept",
            slot: KK
          })
        }, this.track = KK => {
          const wK = this.getView();
          wK.tracked !== KK && wK.orders[KK].accepted && this.queue({
            action: "track",
            slot: KK
          })
        }, this.deliver = KK => {
          const wK = this.getView(),
            iK = wK.orders[KK];
          iK.accepted && iK.ready && !wK.delivering.includes(KK) && this.queue({
            action: "deliver",
            slot: KK
          })
        }, this.sell = (KK, wK) => {
          this.queueSale({
            item: KK,
            golden: wK
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Rw(((KK, wK) => {
          pK(function(KK, wK) {
            return "sell" !== KK.action ? {
              farmAction: KK.action,
              farmSlot: KK.slot,
              greenvilleFarmRequestId: wK
            } : KK.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: wK
            } : null === KK.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: wK
            } : {
              farmAction: KK.kind.golden ? "sellGolden" : "sell",
              farmSellItem: KK.kind.item,
              greenvilleFarmRequestId: wK
            }
          }(KK, wK))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      BU(KK) {
        if ("open" === KK[0]) {
          const iK = KK[7],
            pK = null === iK ? null : this.commands.takeAnswer(iK),
            aK = !this.getView().open;
          if (null !== iK && aK) return;
          const AK = this.board;
          if (this.board = KK, aK) this.onReopened();
          else if (null !== pK) {
            var wK;
            this.line = null !== (wK = function(KK, wK, iK) {
              const pK = iK[6] - wK[6];
              if (pK <= 0) return null;
              if ("deliver" === KK.action) return {
                kind: "delivered",
                nameKey: wK[1][KK.slot][1],
                gold: pK
              };
              const aK = xi(wK) - xi(iK);
              return "sell" === KK.action && aK > 0 ? {
                kind: "sold",
                count: aK,
                gold: pK
              } : null
            }(pK, AK, KK)) && void 0 !== wK ? wK : this.line
          }
          this.show(this.settleView())
        } else "close" === KK[0] ? this.close() : (this.tracker = null === KK[1] ? null : Mi(KK[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Di;
        const KK = this.toView(this.board).orders.find((KK => KK.accepted && KK.ready));
        KK && (this.tab = "orders", this.selectedOrder = KK.slot)
      }
      queueSale(KK, wK) {
        const {
          sellLines: iK,
          goldenLines: pK
        } = this.getView();
        [...iK, ...pK].some((iK => Oi(iK, wK) > 0 && (null === KK || di(iK, KK)))) && this.queue({
          action: "sell",
          kind: KK,
          all: wK
        })
      }
      toView(KK) {
        let [, wK, iK, pK, aK, AK] = KK;
        return {
          open: !0,
          orders: wK.map(Mi),
          tracked: iK,
          sellLines: pK,
          goldenLines: aK,
          level: AK,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let KK = this.toView(this.board);
        for (const wK of this.commands.getPending()) KK = ei(KK, wK);
        return {
          ...KK,
          selectedProduce: this.pickProduce(KK)
        }
      }
      settleView() {
        const KK = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = KK.selectedProduce), KK
      }
      pickProduce(KK) {
        var wK, iK;
        const pK = this.selectedProduce;
        if (pK && fi(KK, pK)) return pK;
        if (pK) return {
          item: pK.item,
          golden: !1
        };
        const [aK, AK] = null !== (wK = null !== (iK = KK.goldenLines[0]) && void 0 !== iK ? iK : KK.sellLines.find((KK => {
          let [, , wK] = KK;
          return wK > 0
        }))) && void 0 !== wK ? wK : KK.sellLines[0];
        return {
          item: aK,
          golden: null !== AK
        }
      }
      queue(KK) {
        this.commands.push(KK), this.set(this.getBoardView())
      }
    }
    var Ti = iK(1995);

    function Gi() {
      const KK = (0, aK.useRef)(null);
      return (0, Ti.b)(KK), (0, qK.jsx)("span", {
        ref: KK,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function Ei(KK) {
      let {
        item: wK,
        golden: iK
      } = KK;
      return (0, qK.jsx)("span", {
        className: jK()("GreenvilleFarmProduce", {
          Golden: iK
        }),
        children: (0, qK.jsx)(Dw, {
          item: wK
        })
      })
    }

    function ki(KK) {
      let {
        item: wK,
        goldenNameKey: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)();
      return null !== iK ? (0, qK.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: pK(iK)
      }) : (0, qK.jsx)(Cw, {
        item: wK
      })
    }
    const li = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function ni(KK, wK) {
      return KK.accepted ? KK.ready ? "Ready" : wK ? "Tracking" : "Accepted" : "New"
    }

    function Bi(KK) {
      return KK.needs.some((KK => {
        let [, wK] = KK;
        return null !== wK
      }))
    }

    function Kp(KK) {
      let {
        order: wK
      } = KK;
      const [iK, pK] = wK.needs[0];
      return (0, qK.jsx)(Ei, {
        item: iK,
        golden: null !== pK
      })
    }

    function wp(KK) {
      let {
        state: wK
      } = KK;
      const {
        t: iK
      } = (0, MK.C)();
      return (0, qK.jsx)("span", {
        className: jK()("GreenvilleBoardBadge GreenvilleFarmState", wK),
        children: iK(li[wK])
      })
    }

    function ip(KK) {
      let {
        needs: wK
      } = KK;
      return (0, qK.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: wK.map((KK => {
          let [wK, iK, pK, aK] = KK;
          const AK = aK >= pK;
          return (0, qK.jsxs)("span", {
            className: jK()("GreenvilleFarmNeed", {
              Met: AK,
              Golden: null !== iK
            }),
            children: [(0, qK.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, qK.jsx)(Ei, {
                item: wK,
                golden: null !== iK
              })
            }), (0, qK.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, qK.jsx)(ki, {
                item: wK,
                goldenNameKey: iK
              })
            }), (0, qK.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [AK && "\u2713 ", Math.min(aK, pK), "/", pK]
            })]
          }, `${wK}|${iK}`)
        }))
      })
    }

    function pp(KK) {
      let {
        order: wK,
        inTile: iK = !1
      } = KK;
      const {
        t: pK
      } = (0, MK.C)();
      return (0, qK.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, qK.jsx)(Ai, {
          amount: wK.gold,
          inTile: iK
        }), (0, qK.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: pK("greenvilleGame:boardExpGain", {
            exp: wK.exp
          })
        })]
      })
    }

    function ap(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)(), aK = wK.orders[wK.selectedOrder], {
        slot: AK,
        nameKey: XK,
        needs: VK,
        accepted: rK,
        ready: QK
      } = aK, WK = AK === wK.tracked, UK = ri(AK, rK, iK.accept), vK = VK.reduce(((KK, wK) => {
        let [, , iK, pK] = wK;
        return KK + Math.max(0, iK - pK)
      }), 0);
      return (0, qK.jsxs)(fw, {
        icon: (0, qK.jsx)(Kp, {
          order: aK
        }),
        name: pK(XK),
        badges: (0, qK.jsxs)(qK.Fragment, {
          children: [(0, qK.jsx)(wp, {
            state: ni(aK, WK)
          }), Bi(aK) && (0, qK.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: pK("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, qK.jsx)(ip, {
          needs: VK
        }), (0, qK.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: pK("greenvilleGame:farmBoardReward")
            }), (0, qK.jsx)("dd", {
              children: (0, qK.jsx)(pp, {
                order: aK
              })
            })]
          })
        }), (0, qK.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!rK && (0, qK.jsx)(Lw.f, {
            onClick: UK,
            children: pK("greenvilleGame:farmOrderAccept")
          }), rK && WK && (0, qK.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, qK.jsx)(Iw.b, {
              name: "crosshairs"
            }), pK("greenvilleGame:farmOrderTracking")]
          }), rK && !WK && (0, qK.jsx)(Lw._, {
            onClick: () => {
              iK.track(AK)
            },
            children: pK("greenvilleGame:farmOrderTrack")
          }), rK && (0, qK.jsx)(Lw.k, {
            disabled: !QK,
            loading: wK.delivering.includes(AK),
            onClick: () => {
              iK.deliver(AK)
            },
            children: pK("greenvilleGame:farmOrderDeliver")
          }), rK && !QK && (0, qK.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pK("greenvilleGame:farmBoardMissing", {
              count: vK
            })
          })]
        })]
      })
    }

    function Ap(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)();
      return (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsx)(Ow, {
          roomy: !0,
          children: wK.orders.map((KK => (0, qK.jsxs)(dw, {
            icon: (0, qK.jsx)(Kp, {
              order: KK
            }),
            name: pK(KK.nameKey),
            selected: KK.slot === wK.selectedOrder,
            className: jK()("GreenvilleFarmBasket", {
              WantsGolden: Bi(KK)
            }),
            onSelect: () => {
              iK.selectOrder(KK.slot)
            },
            children: [(0, qK.jsx)(wp, {
              state: ni(KK, KK.slot === wK.tracked)
            }), (0, qK.jsx)(ip, {
              needs: KK.needs
            }), (0, qK.jsx)(pp, {
              order: KK,
              inTile: !0
            })]
          }, KK.slot)))
        }), (0, qK.jsx)(ap, {
          view: wK,
          controller: iK
        })]
      })
    }

    function Xp(KK) {
      let {
        line: wK,
        selected: iK,
        onSelect: pK
      } = KK;
      const [aK, AK, XK, , VK] = wK, rK = null !== AK;
      return (0, qK.jsxs)(dw, {
        icon: (0, qK.jsx)(Ei, {
          item: aK,
          golden: rK
        }),
        name: (0, qK.jsx)(ki, {
          item: aK,
          goldenNameKey: AK
        }),
        selected: iK,
        className: jK()("GreenvilleFarmCrate", {
          Golden: rK,
          Empty: 0 === XK
        }),
        onSelect: pK,
        children: [rK && (0, qK.jsx)(Gi, {}), XK > 0 && (0, qK.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", XK]
        }), (0, qK.jsx)(Ai, {
          amount: VK,
          inTile: !0
        })]
      })
    }

    function Vp(KK) {
      let {
        view: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)(), aK = [...wK.sellLines, ...wK.goldenLines], AK = aK.some((KK => Oi(KK, !1) > 0)), XK = aK.some((KK => Oi(KK, !0) > 0));
      return (0, qK.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, qK.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: pK("greenvilleGame:farmBoardPrices")
        }), (0, qK.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, qK.jsx)(Lw.f, {
            disabled: !AK,
            onClick: iK.sellSpare,
            children: pK("greenvilleGame:farmStallSellSurplus")
          }), (0, qK.jsx)(Lw.R, {
            disabled: !XK,
            onClick: iK.sellAll,
            children: pK("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function rp(KK) {
      let {
        line: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)(), [aK, AK, XK, VK, rK] = wK, QK = null !== AK, WK = Oi(wK, !1);
      return (0, qK.jsxs)(fw, {
        icon: (0, qK.jsx)(Ei, {
          item: aK,
          golden: QK
        }),
        name: (0, qK.jsx)(ki, {
          item: aK,
          goldenNameKey: AK
        }),
        badges: QK && (0, qK.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: pK("greenvilleGame:farmBoardGolden")
        }),
        children: [QK && (0, qK.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: pK("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, qK.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: pK("greenvilleGame:boardYouHave")
            }), (0, qK.jsx)("dd", {
              children: XK
            })]
          }), VK > 0 && (0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: pK("greenvilleGame:farmBoardKept")
            }), (0, qK.jsx)("dd", {
              children: VK
            })]
          }), (0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: pK("greenvilleGame:farmBoardSpare")
            }), (0, qK.jsx)("dd", {
              children: WK
            })]
          }), (0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: pK("greenvilleGame:farmBoardPriceEach")
            }), (0, qK.jsx)("dd", {
              children: (0, qK.jsx)(Ai, {
                amount: rK
              })
            })]
          })]
        }), (0, qK.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [WK > 0 && (0, qK.jsx)(Lw.k, {
            onClick: () => {
              iK.sell(aK, QK)
            },
            children: pK("greenvilleGame:farmBoardSell", {
              count: WK
            })
          }), 0 === XK && (0, qK.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pK("greenvilleGame:farmStallNothing")
          }), XK > 0 && 0 === WK && (0, qK.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: pK("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function Qp(KK) {
      let {
        view: wK,
        produce: iK,
        controller: pK
      } = KK;
      const {
        t: aK
      } = (0, MK.C)(), AK = KK => {
        const [wK, aK] = KK;
        return (0, qK.jsx)(Xp, {
          line: KK,
          selected: di(KK, iK),
          onSelect: () => {
            pK.selectProduce({
              item: wK,
              golden: null !== aK
            })
          }
        }, `${wK}|${null!==aK}`)
      };
      return (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsxs)(Ow, {
          children: [(0, qK.jsx)(Vp, {
            view: wK,
            controller: pK
          }), wK.goldenLines.length > 0 && (0, qK.jsxs)(qK.Fragment, {
            children: [(0, qK.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: aK("greenvilleGame:farmBoardGoldenCrops")
            }), wK.goldenLines.map(AK), (0, qK.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), wK.sellLines.map(AK)]
        }), (0, qK.jsx)(rp, {
          line: fi(wK, iK),
          controller: pK
        })]
      })
    }

    function Wp(KK) {
      let {
        controller: wK
      } = KK;
      const iK = (0, PK.i)(yi, wK.getView()),
        {
          t: pK
        } = (0, MK.C)(),
        aK = function(KK) {
          const {
            t: wK
          } = (0, MK.C)();
          return "delivered" === KK.kind ? wK("greenvilleGame:tillieDelivered", {
            order: wK(KK.nameKey),
            gold: KK.gold
          }) : "sold" === KK.kind ? wK("greenvilleGame:tillieSold", {
            count: KK.count,
            gold: KK.gold
          }) : wK("greenvilleGame:tillieGreet")
        }(iK.line),
        AK = iK.selectedProduce;
      if (null === AK) return null;
      const XK = function(KK) {
        return KK.orders.filter((KK => KK.accepted && KK.ready)).length
      }(iK);
      return (0, qK.jsxs)(Jw, {
        open: iK.open,
        onDismiss: wK.dismiss,
        title: pK("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, qK.jsx)(Vi, {
          children: (0, qK.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: pK("greenvilleGame:farmBoardLevel", {
              level: iK.level
            })
          })
        }),
        tabs: (0, qK.jsx)(Mw, {
          tabs: [{
            id: "orders",
            label: pK("greenvilleGame:farmBoardOrdersTab"),
            badge: XK > 0 && (0, qK.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: pK("greenvilleGame:farmBoardReadyCount", {
                count: XK
              })
            })
          }, {
            id: "stall",
            label: pK("greenvilleGame:farmBoardStallTab")
          }],
          selected: iK.tab,
          onSelect: wK.selectTab
        }),
        status: {
          speaker: pK("greenvilleGame:farmTillieName"),
          line: aK
        },
        children: ["orders" === iK.tab && (0, qK.jsx)(Ap, {
          view: iK,
          controller: wK
        }), "stall" === iK.tab && (0, qK.jsx)(Qp, {
          view: iK,
          produce: AK,
          controller: wK
        })]
      })
    }
    var Up = iK(66204);

    function vp(KK) {
      let {
        controller: wK
      } = KK;
      (0, PK.i)(zi, null);
      const {
        t: iK
      } = (0, MK.C)(), pK = wK.getTracker();
      return null === pK ? null : (0, qK.jsxs)(pw.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, qK.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: iK(pK.nameKey)
        }), (0, qK.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: pK.needs.map((KK => {
            let [wK, pK, aK, AK] = KK;
            return (0, qK.jsxs)("li", {
              className: jK()("GreenvilleTrackerRow", {
                Done: AK >= aK,
                Golden: null !== pK
              }),
              children: [(0, qK.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, qK.jsx)(RK.e, {
                  itemName: wK,
                  amount: 0
                })
              }), (0, qK.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === pK ? (0, Up.g)(iK, wK) : iK(pK)
              }), (0, qK.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(AK, aK), "/", aK]
              })]
            }, `${wK}|${pK}`)
          }))
        }), pK.ready && (0, qK.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: iK("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const sp = "greenvillePlaceView",
      jp = "greenvilleMoodView";
    class tp {
      constructor(KK, wK) {
        this.publishPlace = KK, this.publishMood = wK, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      BU(KK) {
        const wK = performance.now();
        switch (KK[0]) {
          case "hudMood": {
            const [, iK, pK, aK, AK, XK, VK] = KK;
            return this.mood = {
              energy: iK,
              earningsPercent: pK,
              breakEvenEnergy: aK,
              restedEndsAt: AK > 0 ? wK + AK : 0,
              adBoosted: XK,
              luckPercent: VK
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [wK, iK, pK] = KK;
            this.place = {
              kind: wK,
              place: iK,
              levels: pK
            };
            break
          }
          case "hudJob": {
            const [wK, iK, pK, aK, AK, XK, VK, rK, QK] = KK;
            this.place = {
              kind: wK,
              place: iK,
              job: pK,
              level: aK,
              expInto: AK,
              expNeeded: XK,
              status: null === VK ? null : Rp(VK),
              next: null === rK ? null : {
                item: rK[0],
                nameKey: rK[1],
                level: rK[2]
              },
              stats: QK.map((KK => {
                let [wK, iK, pK, aK] = KK;
                return {
                  stat: wK,
                  value: iK,
                  max: pK,
                  boosted: aK
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [iK, pK, aK, AK, XK, VK, rK, QK, WK] = KK;
            this.place = {
              kind: iK,
              houseName: pK,
              ownerName: aK,
              isOwner: AK,
              visitorsAllowed: XK,
              pvp: VK,
              parkour: rK,
              runStartedAt: QK < 0 ? null : this.getRunStart(wK - QK),
              bestTimes: WK.map((KK => {
                let [wK, iK] = KK;
                return {
                  playerName: wK,
                  seconds: iK
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [wK, iK, pK] = KK;
            this.place = {
              kind: wK,
              eliminations: iK,
              wins: pK
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(KK) {
        var wK;
        const iK = "hudHome" === (null === (wK = this.place) || void 0 === wK ? void 0 : wK.kind) ? this.place.runStartedAt : null;
        return null !== iK && Math.abs(iK - KK) < 500 ? iK : KK
      }
    }

    function Rp(KK) {
      switch (KK[0]) {
        case "hudTier":
          return {
            kind: KK[0], tierKey: KK[1], locked: KK[2]
          };
        case "hudBay":
          return {
            kind: KK[0], materialKey: KK[1], objectKey: KK[2], percent: KK[3]
          };
        case "hudBayEmpty":
          return {
            kind: KK[0]
          };
        case "hudFarmTier":
          return {
            kind: KK[0], goldenPercent: KK[1]
          }
      }
    }
    var cp = iK(7061),
      Pp = iK(1388),
      Yp = iK(1135),
      qp = iK(7344),
      gp = iK(1552),
      Ip = iK(866);
    const Lp = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"i":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      Hp = Ip.k.TU,
      hp = 1e3 * Hp,
      Np = Hp,
      bp = Np + 2 * Hp,
      Cp = 4 * bp + Np;

    function Dp(KK, wK, iK) {
      return wK >= KK.x0 && wK <= KK.x1 && iK >= KK.z0 && iK <= KK.z1
    }
    const Jp = Lp.i,
      Mp = Object.fromEntries(Object.entries(Lp.e).map((KK => {
        let [wK, {
          name: iK
        }] = KK;
        return [wK, iK]
      })));

    function Op(KK, wK) {
      return [hp + Np + KK * bp, hp + Np + wK * bp]
    }

    function dp() {
      const KK = [];
      Jp.forEach(((wK, iK) => {
        wK.forEach(((wK, pK) => {
          if ("residential" !== wK.kind) return;
          const [aK, AK] = Op(pK, iK);
          for (const [iK, XK, VK] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) KK.push({
            chunk: [aK / Hp + iK, 0, AK / Hp + XK],
            facing: VK,
            neighbourhood: wK.name
          })
        }))
      }));
      const wK = hp + Cp / 2,
        iK = KK => {
          let {
            chunk: iK
          } = KK;
          return Math.hypot(iK[0] * Hp + Hp / 2 - wK, iK[2] * Hp + Hp / 2 - wK)
        };
      return KK.sort(((KK, wK) => iK(KK) - iK(wK)))
    }
    const fp = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      ep = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function op(KK, wK) {
      switch (wK) {
        case "quarry":
          return Mp.quarry;
        case "demolitionYard":
          return Mp.industry;
        case "marketStreet":
          return Mp.market;
        case "farm":
          return Mp.farm;
        case "lumberMill":
          return Mp.lumberMill;
        case "supermarket":
          return KK("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return KK(`greenvilleGame:${wK}`)
      }
    }

    function Fp(KK) {
      let {
        controller: wK,
        children: iK
      } = KK;
      (0, PK.i)(sp, null);
      const [pK, AK] = (0, aK.useState)(null), [XK, VK] = (0, aK.useState)(null);
      (0, cp.s)(XK, ".RightElements"),
      function(KK) {
        const wK = (0, qp.e)(tK.q),
          iK = (0, Yp.l)(Pp.s);
        (0, aK.useLayoutEffect)((() => {
          if (!KK || null === wK || !iK) return;
          const pK = new ResizeObserver((() => {
            KK.style.setProperty("--greenville-top-bar-below", `${Math.ceil(wK-KK.getBoundingClientRect().top)}px`)
          }));
          return pK.observe(KK, {
            box: "border-box"
          }), () => {
            pK.disconnect(), KK.style.removeProperty("--greenville-top-bar-below")
          }
        }), [KK, wK, iK])
      }(pK);
      const rK = wK.getPlace(),
        QK = "hudTown" === (null === rK || void 0 === rK ? void 0 : rK.kind) ? rK : null;
      return (0, qK.jsx)(tK.g, {
        placement: "topRight",
        children: (0, qK.jsx)("div", {
          ref: AK,
          className: "GreenvilleHudColumn",
          children: (0, qK.jsxs)("div", {
            ref: VK,
            className: "GreenvilleHudColumnStack",
            children: [iK, QK && (0, qK.jsx)(xp, {
              levels: QK.levels
            }), "hudJob" === (null === rK || void 0 === rK ? void 0 : rK.kind) && (0, qK.jsx)(yp, {
              job: rK
            }), "hudHome" === (null === rK || void 0 === rK ? void 0 : rK.kind) && rK.bestTimes.length > 0 && (0, qK.jsx)(zp, {
              home: rK
            }), "hudSpleef" === (null === rK || void 0 === rK ? void 0 : rK.kind) && (0, qK.jsx)(pw.d, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, qK.jsx)(Zp, {
                rows: [
                  ["greenvilleGame:spleefEliminations", rK.eliminations],
                  ["greenvilleGame:spleefWins", rK.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Zp(KK) {
      let {
        rows: wK
      } = KK;
      const {
        t: iK
      } = (0, MK.C)();
      return (0, qK.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: wK.map((KK => {
          let [wK, pK] = KK;
          return (0, qK.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, qK.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: iK(wK)
            }), (0, qK.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, ww.e)(pK)
            })]
          }, wK)
        }))
      })
    }

    function xp(KK) {
      let {
        levels: wK
      } = KK;
      const {
        t: iK
      } = (0, MK.C)();
      return (0, qK.jsxs)(pw.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, qK.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: iK("greenvilleGame:jobs")
        }), (0, qK.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: pK.map(((KK, pK) => {
            const aK = wK[pK],
              AK = iK(`greenvilleGame:${KK}`);
            return (0, qK.jsxs)("li", {
              className: jK()("GreenvilleJobsStripJob", {
                Max: aK >= 50
              }),
              "aria-label": iK("greenvilleGame:jobLevel", {
                job: AK,
                level: aK
              }),
              children: [(0, qK.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, qK.jsx)(RK.e, {
                  itemName: fp[KK],
                  amount: 0
                })
              }), (0, qK.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: AK
              }), (0, qK.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: iK("greenvilleGame:levelShort", {
                  level: aK
                })
              })]
            }, KK)
          }))
        })]
      })
    }

    function yp(KK) {
      let {
        job: {
          stats: wK,
          next: iK
        }
      } = KK;
      const {
        t: pK
      } = (0, MK.C)();
      return (0, qK.jsxs)(qK.Fragment, {
        children: [wK.length > 0 && (0, qK.jsx)(pw.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, qK.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: wK.map((KK => {
              let {
                stat: wK,
                value: iK,
                max: aK,
                boosted: AK
              } = KK;
              return (0, qK.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, qK.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: pK(ep[wK])
                }), (0, qK.jsxs)("span", {
                  className: jK()("GreenvilleTrackerValue", {
                    Boosted: AK
                  }),
                  children: [(0, ww.e)(iK), null !== aK && `/${(0,ww.e)(aK)}`]
                })]
              }, wK)
            }))
          })
        }), null !== iK && (0, qK.jsxs)(pw.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, qK.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: pK("greenvilleGame:nextUnlock")
          }), (0, qK.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, qK.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, qK.jsx)(RK.e, {
                itemName: iK.item,
                amount: 0
              })
            }), (0, qK.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, qK.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: pK(iK.nameKey)
              }), (0, qK.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: pK("greenvilleGame:unlockAtLevel", {
                  level: iK.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function zp(KK) {
      let {
        home: wK
      } = KK;
      const {
        t: iK,
        selectedLanguage: pK
      } = (0, MK.C)(), aK = (0, ai.k)("hiddenPlayerNames");
      return (0, qK.jsxs)(pw.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, qK.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, qK.jsx)(Iw.b, {
            name: "trophy"
          }), iK("greenvilleGame:parkourBestTimes")]
        }), (0, qK.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: wK.bestTimes.slice(0, 3).map(((KK, wK) => {
            let {
              playerName: AK,
              seconds: XK
            } = KK;
            return (0, qK.jsxs)("li", {
              className: jK()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === wK
              }),
              children: [(0, qK.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: wK + 1
              }), (0, qK.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, gp.g)(AK, aK)
              }), (0, qK.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: iK("greenvilleGame:parkourTime", {
                  seconds: XK.toLocaleString(pK.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${wK}|${AK}`)
          }))
        })]
      })
    }
    const Sp = "greenvilleLevelUpsView";
    class mp {
      constructor(KK) {
        this.publishReveals = KK, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = KK => {
          var wK, iK;
          this.dispose(), this.heldAfterToken = null !== (wK = null === (iK = this.reveals[0]) || void 0 === iK ? void 0 : iK.token) && void 0 !== wK ? wK : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), KK)
        }, this.celebrate = (KK, wK) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: KK,
            gold: wK,
            token: ++this.token
          }])
        }, this.revealed = KK => {
          this.setReveals(this.reveals.filter((wK => wK.token !== KK)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((KK => KK.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      BU(KK) {
        const [wK, iK, pK] = KK;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: wK,
          level: iK,
          unlocks: pK.map((KK => {
            let [wK, iK, pK] = KK;
            return {
              item: wK,
              nameKey: iK,
              level: pK
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(KK) {
        this.reveals = KK, this.publishReveals(this.getReveals())
      }
    }
    const Tp = [{
        opacity: 0
      }, {
        opacity: 1,
        offset: .04
      }, {
        opacity: 1,
        offset: .9
      }, {
        opacity: 0
      }],
      Gp = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Ep = Array.from({
        length: 16
      }, ((KK, wK) => ({
        "--angle": 360 * wK / 16 + wK % 3 * 7 + "deg",
        "--distance": 5 + wK % 4 * 1.2 + "rem",
        "--delay": wK % 5 * 30 + "ms"
      })));

    function kp(KK) {
      let {
        controller: wK
      } = KK;
      (0, PK.i)(Sp, null);
      const iK = wK.getReveals();
      return 0 === iK.length ? null : (0, CK.createPortal)((0, qK.jsx)(lp, {
        reveal: iK[0],
        onDone: wK.revealed
      }, iK[0].token), (0, OK.f)())
    }

    function lp(KK) {
      let {
        reveal: wK,
        onDone: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)(), AK = (0, aK.useRef)(null), XK = "levelUp" === wK.kind ? wK.unlocks : [], VK = 0 === XK.length ? 2600 : 4200;
      return (0, aK.useLayoutEffect)((() => {
        const KK = document.querySelector(".GreenvilleTopBar");
        KK && AK.current.style.setProperty("--top-bar-bottom", `${KK.getBoundingClientRect().bottom}px`)
      }), []), (0, aK.useEffect)((() => {
        const KK = AK.current.animate(Tp, {
          duration: VK,
          fill: "both"
        });
        return KK.onfinish = () => {
          iK(wK.token)
        }, () => {
          KK.onfinish = null, KK.cancel()
        }
      }), [wK, VK, iK]), (0, qK.jsxs)("div", {
        ref: AK,
        className: jK()("GreenvilleLevelUpReveal", {
          Plain: 0 === XK.length
        }),
        style: {
          "--reveal-ms": `${VK}ms`,
          "--unlock-count": XK.length
        },
        role: "status",
        children: [XK.length > 0 && (0, qK.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, qK.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, qK.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, qK.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, qK.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Ep.map(((KK, wK) => (0, qK.jsx)("span", {
                style: KK
              }, wK)))
            }), (0, qK.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: XK.map((KK => (0, qK.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, qK.jsx)(RK.e, {
                  itemName: KK.item,
                  amount: 0
                })
              }, `${KK.level}|${KK.nameKey}`)))
            })]
          })
        }), (0, qK.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === wK.kind && (0, qK.jsx)(np, {
            levelUp: wK
          }), "celebration" === wK.kind && (0, qK.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: pK(Gp[wK.celebration], {
              gold: (0, ww.e)(wK.gold)
            })
          })]
        })]
      })
    }

    function np(KK) {
      let {
        levelUp: {
          job: wK,
          level: iK,
          unlocks: pK
        }
      } = KK;
      const {
        t: aK
      } = (0, MK.C)(), AK = aK(`greenvilleGame:${wK}`);
      return (0, qK.jsxs)(qK.Fragment, {
        children: [pK.length > 0 && (0, qK.jsxs)(qK.Fragment, {
          children: [(0, qK.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: aK("greenvilleGame:levelUpUnlockHeading", {
              job: AK,
              level: 1 === pK.length ? pK[0].level : iK
            })
          }), (0, qK.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: pK.map((KK => (0, qK.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: aK(KK.nameKey)
            }, `${KK.level}|${KK.nameKey}`)))
          })]
        }), 0 === pK.length && (0, qK.jsxs)(qK.Fragment, {
          children: [(0, qK.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: aK("greenvilleGame:levelUpHeading")
          }), (0, qK.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: aK("greenvilleGame:jobLevel", {
              job: AK,
              level: iK
            })
          })]
        })]
      })
    }
    const Bp = "greenvilleMarketView";

    function Ka(KK) {
      return KK.map((KK => {
        let [wK, iK, pK, aK, AK, XK] = KK;
        return {
          key: `${wK}|${iK}|${pK}|${aK}|${AK}`,
          icon: wK,
          target: [iK, pK, aK],
          item: AK,
          label: XK
        }
      }))
    }

    function wa(KK, wK) {
      return wK > 0 ? KK + wK : 0
    }
    class ia {
      constructor(KK) {
        this.OU = KK, this.view = null
      }
      getView() {
        return this.view
      }
      BU(KK) {
        const wK = performance.now();
        switch (KK[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [iK, pK, aK, AK, XK, VK] = KK;
            this.view = {
              job: {
                kind: iK,
                goods: pK,
                shelves: AK,
                speedyEndsAt: wa(wK, XK),
                onTimeEndsAt: wa(wK, VK)
              },
              waypoints: Ka(aK)
            };
            break
          }
          case "marketStock": {
            const [iK, pK, aK, AK, XK] = KK;
            this.view = {
              job: {
                kind: iK,
                goods: pK,
                shelves: [],
                speedyEndsAt: wa(wK, AK),
                onTimeEndsAt: wa(wK, XK)
              },
              waypoints: Ka(aK)
            };
            break
          }
          case "marketDeliver": {
            const [iK, pK, aK, AK, XK, VK] = KK;
            this.view = {
              job: {
                kind: iK,
                parcelsLeft: pK,
                delivered: aK,
                gold: AK,
                endsAt: wK + VK
              },
              waypoints: Ka(XK)
            };
            break
          }
        }
        this.OU(this.view)
      }
    }
    var pa = iK(42840);
    const aa = [{
      transform: "scale(1)",
      filter: "brightness(1)"
    }, {
      transform: "scale(1.35)",
      filter: "brightness(1.4)",
      offset: .3
    }, {
      transform: "scale(1)",
      filter: "brightness(1)"
    }];

    function Aa(KK) {
      var wK;
      let {
        controller: iK
      } = KK;
      (0, PK.i)(Bp, null);
      const pK = null === (wK = iK.getView()) || void 0 === wK ? void 0 : wK.job;
      return "marketDeliver" !== (null === pK || void 0 === pK ? void 0 : pK.kind) ? null : (0, qK.jsx)(tK.g, {
        placement: "topCentre",
        children: (0, qK.jsx)(Xa, {
          endsAt: pK.endsAt,
          delivered: pK.delivered
        })
      })
    }

    function Xa(KK) {
      let {
        endsAt: wK,
        delivered: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)(), AK = (0, pa.j)(wK), XK = (0, aK.useRef)(null), VK = (0, aK.useRef)(null), rK = (0, aK.useRef)({
        endsAt: wK,
        delivered: iK
      }), [QK, UK] = (0, aK.useState)(null);
      return (0, aK.useLayoutEffect)((() => {
        const KK = iK > rK.current.delivered ? Math.round((wK - rK.current.endsAt) / 1e3) : 0;
        var pK;
        (rK.current = {
          endsAt: wK,
          delivered: iK
        }, KK <= 0) || (UK((wK => {
          var iK;
          return {
            seconds: KK,
            token: (null !== (iK = null === wK || void 0 === wK ? void 0 : wK.token) && void 0 !== iK ? iK : 0) + 1
          }
        })), (0, WK.b)() || (null === (pK = VK.current) || void 0 === pK || pK.cancel(), VK.current = XK.current.animate(aa, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [wK, iK]), (0, aK.useEffect)((() => () => {
        var KK;
        null === (KK = VK.current) || void 0 === KK || KK.cancel()
      }), []), (0, qK.jsxs)("div", {
        className: jK()("GreenvilleMarketCountdown Market", {
          Urgent: AK < 10
        }),
        role: "timer",
        children: [(0, qK.jsx)("div", {
          ref: XK,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, pa.e)(AK)
        }), null !== QK && (0, qK.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            UK(null)
          },
          children: pK("greenvilleGame:marketCountdownAdded", {
            seconds: QK.seconds
          })
        }, QK.token)]
      })
    }

    function Va(KK) {
      var wK;
      let {
        controller: iK
      } = KK;
      (0, PK.i)(Bp, null);
      const pK = null === (wK = iK.getView()) || void 0 === wK ? void 0 : wK.job;
      return pK ? (0, qK.jsxs)(pw.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === pK.kind && (0, qK.jsx)(Wa, {
          shift: pK
        }), "marketDeliver" !== pK.kind && (0, qK.jsx)(ra, {
          task: pK
        })]
      }) : null
    }

    function ra(KK) {
      let {
        task: wK
      } = KK;
      const {
        t: iK
      } = (0, MK.C)(), pK = "marketPick" === wK.kind && wK.goods.every((KK => {
        let [, wK] = KK;
        return 0 === wK
      }));
      return (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: iK("marketPick" === wK.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, qK.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: wK.goods.map((KK => {
            let [wK, pK, aK] = KK;
            return (0, qK.jsxs)("li", {
              className: jK()("GreenvilleTrackerRow", {
                Done: 0 === pK
              }),
              children: [(0, qK.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, qK.jsx)(RK.e, {
                  itemName: wK,
                  amount: 0
                })
              }), (0, qK.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Up.g)(iK, wK)
              }), (0, qK.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [aK - pK, "/", aK]
              })]
            }, wK)
          }))
        }), pK && (0, qK.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: iK("greenvilleGame:marketPanelReturn")
        }), (0, qK.jsx)(Qa, {
          speedyEndsAt: wK.speedyEndsAt,
          onTimeEndsAt: wK.onTimeEndsAt
        })]
      })
    }

    function Qa(KK) {
      let {
        speedyEndsAt: wK,
        onTimeEndsAt: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)(), aK = (0, pa.j)(wK), AK = (0, pa.j)(iK);
      return aK > 0 ? (0, qK.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: pK("greenvilleGame:marketPanelSpeedy", {
          seconds: aK
        })
      }) : AK > 0 ? (0, qK.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: pK("greenvilleGame:marketPanelOnTime", {
          seconds: AK
        })
      }) : null
    }

    function Wa(KK) {
      let {
        shift: wK
      } = KK;
      const {
        t: iK
      } = (0, MK.C)();
      return (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: iK("greenvilleGame:marketPanelDeliveries")
        }), (0, qK.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, qK.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, qK.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: iK("greenvilleGame:marketPanelParcels")
            }), (0, qK.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: wK.parcelsLeft
            })]
          }), (0, qK.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, qK.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: iK("greenvilleGame:marketPanelDelivered")
            }), (0, qK.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: wK.delivered
            })]
          }), (0, qK.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, qK.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: iK("greenvilleGame:marketPanelEarned")
            }), (0, qK.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, qK.jsx)(RK.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, qK.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, ww.e)(wK.gold)
            })]
          })]
        }), 0 === wK.parcelsLeft && (0, qK.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: iK("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var Ua = iK(66034);
    const va = [1, .8, .2],
      sa = .02,
      ja = [];
    class ta {
      constructor(KK, wK) {
        this.api = KK, this.market = wK, this.shelves = ja, this.goods = new Map
      }
      frame() {
        var KK;
        const wK = null === (KK = this.market.getView()) || void 0 === KK ? void 0 : KK.job,
          iK = "marketPick" === (null === wK || void 0 === wK ? void 0 : wK.kind) ? wK.shelves : ja;
        if (iK !== this.shelves) {
          this.shelves = iK;
          for (const [KK, wK] of this.goods) {
            iK.some((wK => {
              let [iK] = wK;
              return iK === KK
            })) || (this.disposeMeshes(wK), this.goods.delete(KK))
          }
          for (const [KK, wK] of iK) this.goods.has(KK) || this.goods.set(KK, [this.buildMesh(wK, !1), this.buildMesh(wK, !0)])
        }
      }
      dispose() {
        for (const KK of this.goods.values()) this.disposeMeshes(KK);
        this.goods.clear(), this.shelves = ja
      }
      buildMesh(KK, wK) {
        const iK = [KK[0], KK[1], KK[2]],
          pK = [],
          aK = [];
        for (let AK = 0; AK < KK.length; AK += 6) {
          const XK = [KK[AK] - iK[0] - sa, KK[AK + 1] - iK[1] - sa, KK[AK + 2] - iK[2] - sa],
            VK = [KK[AK + 3] - iK[0] + sa, KK[AK + 4] - iK[1] + sa, KK[AK + 5] - iK[2] + sa],
            rK = [VK[0] - XK[0], VK[1] - XK[1], VK[2] - XK[2]],
            QK = [(XK[0] + VK[0]) / 2, (XK[1] + VK[1]) / 2, (XK[2] + VK[2]) / 2];
          wK ? (0, Ua.b)(pK, aK, QK, rK, .06) : (0, Ua.g)(pK, aK, QK, rK)
        }
        return this.api.createGameMesh({
          positions: pK,
          indices: aK
        }, {
          rgb: va,
          alpha: wK ? .85 : .14
        }, iK)
      }
      disposeMeshes(KK) {
        for (const wK of KK) this.api.disposeGameMesh(wK)
      }
    }
    const Ra = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      ca = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Pa(KK) {
      let {
        market: wK,
        markers: iK
      } = KK;
      (0, PK.i)(Bp, null);
      const pK = wK.getView();
      if (null === pK || void 0 === pK || !pK.waypoints.length) return null;
      const {
        job: aK,
        waypoints: AK
      } = pK, XK = "marketDeliver" === aK.kind ? [] : aK.goods;
      return (0, qK.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: AK.map((KK => {
          var wK, pK;
          return (0, qK.jsx)(ua, {
            waypoint: KK,
            left: null !== (wK = null === (pK = XK.find((wK => {
              let [iK] = wK;
              return iK === KK.item
            }))) || void 0 === pK ? void 0 : pK[1]) && void 0 !== wK ? wK : null,
            bind: iK.waypoints.bindMarker(KK.key)
          }, KK.key)
        }))
      })
    }

    function ua(KK) {
      let {
        waypoint: {
          icon: wK,
          item: iK,
          label: pK
        },
        left: aK,
        bind: AK
      } = KK;
      return (0, qK.jsxs)(Ya, {
        bind: AK,
        look: ca[wK],
        label: pK,
        children: [null !== iK && (0, qK.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, qK.jsx)(RK.e, {
            itemName: iK,
            amount: 0
          })
        }), null !== aK && (0, qK.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", aK]
        }), null === iK && (0, qK.jsx)(Iw.b, {
          name: Ra[wK]
        })]
      })
    }

    function Ya(KK) {
      let {
        bind: wK,
        look: iK,
        label: pK,
        extra: aK,
        children: AK
      } = KK;
      return (0, qK.jsxs)("div", {
        ref: wK,
        className: jK()("GreenvilleMarketWaypoint", {
          House: "house" === iK,
          Shelf: "shelf" === iK
        }),
        children: ["house" === iK && (0, qK.jsx)(qa, {}), (0, qK.jsx)(pw.d, {
          level: "plain" === iK ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: AK
        }), aK, (0, qK.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== pK && (0, qK.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: pK
          }), (0, qK.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function qa() {
      const KK = (0, aK.useRef)(null);
      return (0, Ti.b)(KK), (0, qK.jsx)("span", {
        ref: KK,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const ga = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class Ia {
      constructor(KK) {
        this.market = KK, this.waypoints = new QK.c(ga, "greenvilleGame:marketDistance")
      }
      frame(KK, wK) {
        this.waypoints.setRender(KK);
        const iK = this.market.getView();
        if (iK && this.waypoints.hasMarkers())
          for (const {
              key: pK,
              icon: aK,
              target: AK
            }
            of iK.waypoints) {
            const [KK, XK, VK] = AK;
            if (this.waypoints.update(pK, KK, XK + 1, VK, wK), "marketShelf" === aK && "marketPick" === iK.job.kind) {
              const iK = null !== wK && Math.hypot(KK - wK[0], VK - wK[2]) < 6;
              this.waypoints.toggleClass(pK, "Near", iK)
            }
          }
      }
    }
    const La = "greenvilleMapView",
      Ha = {
        open: !1
      };
    class ha extends uw {
      constructor(KK, wK, iK) {
        super(Ha, KK, wK), this.nav = iK, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(KK) {
        super.set(KK), this.nav.setFullMapOpen(KK.open)
      }
    }
    var Na = iK(66484),
      ba = iK(66496);
    const Ca = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Da(KK, wK) {
      return wK.map(((wK, iK) => {
        const pK = wK.lastIndexOf(" "),
          aK = wK.slice(pK + 1);
        let AK = Ca[aK];
        return void 0 === AK && (console.warn(`Greenville street "${wK}" has no suffix abbreviation`), AK = aK), {
          axis: KK,
          line: iK,
          name: wK,
          shortName: wK.slice(0, pK),
          suffix: AK
        }
      }))
    }
    const Ja = {
        eastWest: Da("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Da("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Ma = {
        kind: "outside"
      };

    function Oa(KK, wK, iK) {
      return 100 * (KK + 1) + wK + (iK ? 1 : 0)
    }

    function da(KK, wK, iK, pK) {
      return {
        x0: hp + KK,
        z0: hp + wK,
        x1: hp + KK + iK - 1,
        z1: hp + wK + pK - 1
      }
    }
    let fa = null;

    function ea(KK, wK, iK, pK) {
      if (pK && "outside" !== pK.kind) {
        const {
          box: iK
        } = pK;
        if (!Dp(iK, KK, wK) && Dp({
            x0: iK.x0 - 2,
            z0: iK.z0 - 2,
            x1: iK.x1 + 2,
            z1: iK.z1 + 2
          }, KK, wK)) return pK
      }
      return function(KK, wK, iK) {
        const {
          eastWest: pK,
          northSouth: aK
        } = Ja;
        switch (KK.kind) {
          case "outside":
            return Ma;
          case "street": {
            const wK = KK.segment * bp + Np,
              iK = KK.line * bp;
            return {
              kind: "street",
              box: "eastWest" === KK.axis ? da(wK, iK, bp - Np, Np) : da(iK, wK, Np, bp - Np),
              street: Ja[KK.axis][KK.line],
              block: 100 * (KK.segment + 1)
            }
          }
          case "junction": {
            const AK = da(KK.column * bp, KK.row * bp, Np, Np),
              XK = [pK[KK.row], aK[KK.column]],
              VK = "street" === (null === iK || void 0 === iK ? void 0 : iK.kind) ? iK.street : "junction" === (null === iK || void 0 === iK ? void 0 : iK.kind) ? iK.along : null,
              rK = VK && XK.includes(VK) ? VK : Math.abs(Math.sin(wK)) > Math.abs(Math.cos(wK)) ? XK[0] : XK[1];
            return {
              kind: "junction",
              box: AK,
              along: rK,
              cross: rK === XK[0] ? XK[1] : XK[0]
            }
          }
          case "plot": {
            const wK = KK.column * bp + Np + KK.dx * Np,
              iK = KK.row * bp + Np + KK.dz * Np,
              aK = 0 === KK.dz;
            return {
              kind: "plot",
              box: da(wK, iK, Np, Np),
              plotId: (AK = (hp + wK) / Np, XK = (hp + iK) / Np, fa || (fa = new Map(dp().map(((KK, wK) => {
                let {
                  chunk: iK
                } = KK;
                return [`${iK[0]},${iK[2]}`, wK + 1]
              })))), fa.get(`${AK},${XK}`)),
              number: Oa(KK.column, 0 === KK.dx ? 30 : 70, aK),
              street: pK[aK ? KK.row : KK.row + 1],
              neighbourhood: KK.neighbourhood
            }
          }
          case "tile": {
            const {
              column: wK,
              row: iK,
              district: aK
            } = KK;
            return {
              kind: "tile",
              box: da(wK * bp + Np, iK * bp + Np, bp - Np, bp - Np),
              district: aK,
              number: Oa(wK, 50, !0),
              street: pK[iK]
            }
          }
        }
        var AK, XK
      }(function(KK, wK) {
        const iK = KK - hp,
          pK = wK - hp;
        if (iK < 0 || pK < 0 || iK >= Cp || pK >= Cp) return {
          kind: "outside"
        };
        const aK = Math.floor(iK / bp),
          AK = Math.floor(pK / bp),
          XK = iK - aK * bp - Np,
          VK = pK - AK * bp - Np;
        if (XK < 0 && VK < 0) return {
          kind: "junction",
          column: aK,
          row: AK
        };
        if (VK < 0) return {
          kind: "street",
          axis: "eastWest",
          line: AK,
          segment: aK
        };
        if (XK < 0) return {
          kind: "street",
          axis: "northSouth",
          line: aK,
          segment: AK
        };
        const rK = Jp[AK][aK];
        return "residential" === rK.kind ? {
          kind: "plot",
          column: aK,
          row: AK,
          dx: Math.floor(XK / Np),
          dz: Math.floor(VK / Np),
          neighbourhood: rK.name
        } : {
          kind: "tile",
          column: aK,
          row: AK,
          district: rK.district
        }
      }(KK, wK), iK, pK)
    }

    function oa(KK) {
      switch (KK.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${KK.along.name}|${KK.cross.name}`;
        case "plot":
        case "tile":
          return `${KK.kind}|${KK.number}|${KK.street.name}`;
        case "street":
          return `street|${KK.block}|${KK.street.name}`
      }
    }
    const Fa = Ip.k.TU,
      Za = {
        origin: hp,
        size: Cp,
        Ww: -2 * Fa,
        Uw: 4 * Fa
      },
      xa = new Set(["quarry", "industry"]);
    const ya = {
      origin: 1562 * Fa,
      size: 13 * Fa,
      Ww: 0,
      Uw: 5 * Fa
    };
    var za = iK(66503),
      Sa = iK(66490),
      ma = iK(43733),
      Ta = iK(43725),
      Ga = iK(896);
    const Ea = Ip.k.TU;
    class ka {
      constructor(KK, wK, iK) {
        this.api = KK, this.map = wK, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Ea, Ea), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Ij = !1, this.ids = new Uint16Array(Ea * Ea), this.tops = new Int32Array(Ea * Ea), this.edgeIds = new Uint16Array(Ea), this.edgeTops = new Int32Array(Ea), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = KK => {
          this.cancelIdle = null;
          let wK = !1;
          const iK = performance.now();
          let pK = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const aK of this.order) {
              if (!this.readVersions(aK)) continue;
              const AK = !KK.didTimeout && KK.timeRemaining() < 2;
              if (!pK && (AK || performance.now() - iK > 6)) {
                wK = !0;
                break
              }
              pK = !1, this.versions.set(this.current, aK * this.layers), this.paint(aK % this.columns, Math.floor(aK / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(wK ? 0 : 500)
        };
        const {
          origin: pK,
          size: aK,
          Ww: AK,
          Uw: XK
        } = wK.area;
        this.columns = aK / Ea, this.lowestLayer = AK / Ea, this.layers = (XK - AK) / Ea, this.plots = new Set(iK.map((KK => {
          let {
            chunkX: wK,
            chunkZ: iK
          } = KK;
          return iK * this.columns + wK
        }))), this.heights = new Int32Array(aK * aK).fill(ma.e), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = aK, this.canvas.height = aK, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== iK.length ? (this.focusOn(pK + aK / 2, pK + aK / 2), Promise.all([(0, Ta.d)(), this.drawBakedMap()]).then((KK => {
          let [wK] = KK;
          this.colours = {
            lookup: wK,
            drawn: wK.getDrawnIds()
          }
        }), (KK => {
          console.error("Greenville map: block colours failed to load", KK)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(KK) {
        this.host = KK, null === KK || void 0 === KK || KK.replaceChildren(this.canvas)
      }
      focusOn(KK, wK) {
        const {
          columns: iK
        } = this, {
          origin: pK
        } = this.map.area, aK = Math.min(iK - 1, Math.max(0, Math.floor((KK - pK) / Ea))), AK = Math.min(iK - 1, Math.max(0, Math.floor((wK - pK) / Ea)));
        aK === this.focus.column && AK === this.focus.row || (this.focus = {
          column: aK,
          row: AK
        }, this.order = [...this.plots].sort(((KK, wK) => Math.hypot(KK % iK - aK, Math.floor(KK / iK) - AK) - Math.hypot(wK % iK - aK, Math.floor(wK / iK) - AK))))
      }
      forget(KK, wK) {
        const iK = wK * this.columns + KK;
        this.stale[iK] = 1, this.versions.fill(NaN, iK * this.layers, (iK + 1) * this.layers)
      }
      dispose() {
        var KK, wK;
        null !== this.timer && clearTimeout(this.timer), null === (KK = this.cancelIdle) || void 0 === KK || KK.call(this), this.host = null, this.Ij = !0, null === (wK = this.baked) || void 0 === wK || wK.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const KK = await fetch(this.map.imageUrl);
          if (!KK.ok) throw new Error(`HTTP ${KK.status}`);
          const wK = await createImageBitmap(await KK.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Ij) return void wK.close();
          this.baked = wK, this.context.drawImage(wK, 0, 0)
        } catch (KK) {
          console.error("Greenville map: the baked map failed to load", KK)
        }
      }
      schedule(KK) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Ga.f)(this.pass, {
            timeoutMs: 1e3
          })
        }), KK)
      }
      readVersions(KK) {
        const {
          origin: wK
        } = this.map.area, iK = wK / Ea + KK % this.columns, pK = wK / Ea + Math.floor(KK / this.columns);
        let aK = !1;
        for (let XK = 0; XK < this.layers; XK++) {
          var AK;
          const wK = null !== (AK = this.api.getChunkVersion(iK, this.lowestLayer + XK, pK)) && void 0 !== AK ? AK : 0;
          this.current[XK] = wK, aK ||= wK !== this.versions[KK * this.layers + XK]
        }
        return aK
      }
      repaintIfPainted(KK, wK) {
        const iK = wK * this.columns + KK;
        KK < this.columns && wK < this.columns && 1 === this.painted[iK] && this.versions.fill(NaN, iK * this.layers, (iK + 1) * this.layers)
      }
      storeHeights(KK, wK) {
        const {
          size: iK
        } = this.map.area;
        let pK = !1,
          aK = !1;
        for (let AK = 0; AK < this.ids.length; AK++) {
          const XK = AK % Ea,
            VK = Math.floor(AK / Ea),
            rK = (wK * Ea + VK) * iK + KK * Ea + XK,
            QK = 0 === this.ids[AK] ? ma.e : this.tops[AK];
          this.heights[rK] !== QK && (pK ||= XK === Ea - 1, aK ||= VK === Ea - 1, this.heights[rK] = QK)
        }
        pK && this.repaintIfPainted(KK + 1, wK), aK && this.repaintIfPainted(KK, wK + 1)
      }
      readEdgeHeights(KK, wK, iK, pK, aK) {
        const {
          origin: AK,
          size: XK,
          Ww: VK,
          Uw: rK
        } = this.map.area;
        this.api.readColumnTops(KK, wK, iK, pK, VK, rK, aK, this.edgeIds, this.edgeTops);
        const QK = iK - KK;
        for (let WK = 0; WK < Ea; WK++) {
          const iK = (wK - AK + Math.floor(WK / QK)) * XK + KK - AK + WK % QK;
          this.heights[iK] = 0 === this.edgeIds[WK] ? ma.e : this.edgeTops[WK]
        }
      }
      paint(KK, wK, iK, pK) {
        const {
          origin: aK,
          size: AK,
          Ww: XK,
          Uw: VK
        } = this.map.area, rK = wK * this.columns + KK, QK = 1 === this.stale[rK];
        this.stale[rK] = 0;
        const WK = aK + KK * Ea,
          UK = aK + wK * Ea,
          vK = AK - (KK + 1) * Ea,
          {
            ids: sK,
            tops: jK,
            heights: tK
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(QK && (this.context.clearRect(vK, wK * Ea, Ea, Ea), this.baked && this.context.drawImage(this.baked, vK, wK * Ea, Ea, Ea, vK, wK * Ea, Ea, Ea), sK.fill(0), this.storeHeights(KK, wK)));
        this.painted[rK] = 1, this.api.readColumnTops(WK, UK, WK + Ea, UK + Ea, XK, VK, pK, sK, jK), this.storeHeights(KK, wK), this.plots.has(rK - 1) || this.readEdgeHeights(WK - 1, UK, WK, UK + Ea, pK), this.plots.has(rK - this.columns) || this.readEdgeHeights(WK, UK - 1, WK + Ea, UK, pK);
        const RK = this.image.data;
        for (let cK = 0; cK < Ea; cK++)
          for (let pK = 0; pK < Ea; pK++) {
            const aK = 4 * (cK * Ea + Ea - 1 - pK),
              XK = sK[cK * Ea + pK];
            if (0 === XK) {
              RK[aK + 3] = 0;
              continue
            }
            const VK = KK * Ea + pK,
              rK = wK * Ea + cK;
            iK.drawPixel(RK, aK, XK, jK[cK * Ea + pK], tK[(rK - 1) * AK + VK], tK[rK * AK + VK - 1])
          }
        this.context.putImageData(this.image, vK, wK * Ea)
      }
    }
    const la = 5 * Math.PI / 180,
      na = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class Ba {
      constructor(KK) {
        this.onTerrainHost = KK, this.terrainHost = null, this.pv = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...na
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = KK => {
          this.terrainHost = KK, this.onTerrainHost()
        }, this.mountWorld = KK => {
          var wK;
          this.pv = KK, this.written = {
            ...na
          }, null === (wK = this.worldResize) || void 0 === wK || wK.disconnect(), this.worldResize = null, KK && (this.worldResize = new ResizeObserver((KK => {
            let [wK] = KK;
            this.worldPx = {
              width: wK.contentRect.width,
              height: wK.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(KK))
        }, this.mountArrow = KK => {
          var wK;
          this.arrowTrack = KK, this.arrow = null !== (wK = null === KK || void 0 === KK ? void 0 : KK.querySelector(".GreenvilleNavArrow")) && void 0 !== wK ? wK : null, this.written = {
            ...na
          }
        }, this.mountGoal = KK => {
          this.goalTrack = KK, KK && (KK.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(KK) {
        this.goal = KK, this.goalTrack && (this.goalTrack.hidden = null === KK), this.written.left = NaN
      }
      write(KK, wK, iK, pK, aK, AK, XK) {
        const {
          pv: VK,
          arrowTrack: rK,
          arrow: QK,
          written: WK
        } = this;
        if (!VK || !rK || !QK) return;
        const UK = Math.abs(Math.atan2(Math.sin(iK - WK.heading), Math.cos(iK - WK.heading))),
          vK = AK !== WK.scale,
          {
            width: sK,
            height: jK
          } = this.worldPx,
          tK = vK || !(Math.hypot((pK - WK.left) * sK, (aK - WK.top) * jK) < 1),
          RK = vK || !(Math.hypot(KK - WK.u, wK - WK.v) * Math.min(sK, jK) * AK < 1);
        tK && (this.written.left = pK, this.written.top = aK, VK.style.transform = `translate(${100*pK}%, ${100*aK}%) scale(${AK})`, this.writeGoal(pK, aK, AK)), RK && (this.written.u = KK, this.written.v = wK, rK.style.transform = `translate(${100*KK}%, ${100*wK}%)`), (vK || UK >= la) && (QK.style.transform = `translate(-50%, -50%) scale(${1/AK}) rotate(${180+180*iK/Math.PI}deg)`, this.written.heading = iK), vK && (VK.style.setProperty("--greenville-map-unzoom", String(1 / AK)), VK.style.setProperty("--greenville-map-fade", String(XK)), this.written.scale = AK)
      }
      writeGoal(KK, wK, iK) {
        const {
          goal: pK,
          goalTrack: aK
        } = this;
        if (!pK || !aK) return;
        const AK = KK + pK[0] * iK - .5,
          XK = wK + pK[1] * iK - .5,
          VK = Math.min(1, .4 / Math.max(Math.abs(AK), Math.abs(XK)));
        aK.style.transform = `translate(${100*(.5+AK*VK)}%, ${100*(.5+XK*VK)}%)`
      }
    }
    const KA = "greenvilleNavAddress",
      wA = "greenvilleNavPlots",
      iA = "greenvilleNavMarkers",
      pA = {
        kind: "outside"
      };
    class aA {
      constructor(KK, wK, iK, pK) {
        this.map = KK, this.publishAddress = wK, this.publishPlots = iK, this.publishMarkers = pK, this.address = pA, this.addressKey = oa(pA), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Sa.e, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new Ba(this.placeTerrain), this.fullMap = new Ba(this.placeTerrain);
        const {
          origin: aK,
          size: AK
        } = KK.area;
        this.logLocalScale = Math.log(AK / 80), this.plots = {
          plots: (KK.city ? dp() : []).map(((KK, wK) => {
            let {
              chunk: iK,
              facing: pK
            } = KK;
            return {
              plotId: wK + 1,
              chunkX: iK[0] - aK / Ip.k.TU,
              chunkZ: iK[2] - aK / Ip.k.TU,
              facing: pK,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(KK) {
        this.terrain = new ka(KK, this.map, this.plots.plots)
      }
      dispose() {
        this.terrain.dispose()
      }
      getAddress() {
        return this.address
      }
      isInSewers() {
        return this.inSewers
      }
      isMapShown() {
        return !this.map.city || "outside" !== this.address.kind
      }
      getPlots() {
        return this.plots
      }
      getMarkers() {
        return this.markers
      }
      getHomeGate() {
        return this.homeGate
      }
      setGoal(KK) {
        const {
          origin: wK,
          size: iK
        } = this.map.area;
        this.minimap.setGoal(KK && [(wK + iK - KK.x) / iK, (KK.z - wK) / iK])
      }
      BU(KK) {
        const wK = [...this.plots.plots];
        for (const [AK, XK, VK] of "plotsAll" === KK[0] ? KK[1] : [KK[1]]) {
          const KK = wK[AK - 1];
          var iK;
          if (KK.state === XK && KK.mine === VK || (wK[AK - 1] = {
              ...KK,
              state: XK,
              mine: VK
            }), KK.state !== XK) null === (iK = this.terrain) || void 0 === iK || iK.forget(KK.chunkX, KK.chunkZ)
        }
        this.plots = {
          plots: wK,
          animate: "plotsOne" === KK[0]
        };
        const pK = wK.find((KK => KK.mine)),
          aK = this.map.area.origin / Ip.k.TU;
        this.homeGate = pK ? function(KK, wK, iK) {
          const pK = KK[0] * Hp,
            aK = KK[2] * Hp,
            AK = Hp / 2 + .5;
          return "north" === wK ? [pK + AK, aK - iK] : [pK + Hp - AK, aK + Hp + iK]
        }([pK.chunkX + aK, 0, pK.chunkZ + aK], pK.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(KK) {
        this.markers = KK.map((KK => {
          const [wK, iK] = [this.toMapUnits(KK[2]), this.toMapUnits(KK[3])];
          return "mapPlace" === KK[0] ? {
            kind: "place",
            place: KK[1],
            x: wK,
            z: iK
          } : {
            kind: "npc",
            face: null === KK[1] ? "npc" : `npc_${KK[1]}`,
            x: wK,
            z: iK
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(KK) {
        KK !== this.fullMapOpen && (this.fullMapOpen = KK, this.fullMapZoom = Sa.e, this.placeTerrain())
      }
      setFullMapZoom(KK) {
        this.fullMapZoom = KK
      }
      frame(KK, wK, iK) {
        if (!wK) return;
        const pK = Math.floor(wK[0]),
          aK = Math.floor(wK[1]),
          AK = Math.floor(wK[2]),
          {
            origin: XK,
            size: VK
          } = this.map.area;
        if (pK !== this.block.x || aK !== this.block.y || AK !== this.block.z) {
          pK === this.block.x && AK === this.block.z || (this.terrain.focusOn(pK, AK), this.address = ea(pK, AK, KK.cameraHeading, this.address)), this.block = {
            x: pK,
            y: aK,
            z: AK
          };
          const wK = this.map.city && (rK = this.address, QK = aK, WK = this.inSewers, !(QK >= (WK ? -1 : -3)) && ("street" === rK.kind || "junction" === rK.kind || "tile" === rK.kind && !xa.has(rK.district))),
            iK = oa(this.address);
          iK === this.addressKey && wK === this.inSewers || (this.addressKey = iK, this.inSewers = wK, this.publishAddress(this.address))
        }
        var rK, QK, WK;
        const UK = performance.now(),
          vK = function(KK, wK, iK, pK) {
            return !KK || pK || "tile" === wK.kind && "quarry" === wK.district ? 1 : iK || "plot" !== wK.kind && "tile" !== wK.kind ? 0 : 1
          }(this.map.city, this.address, iK, this.inSewers);
        if (this.zoom !== vK) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const KK = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(UK - this.lastFrameMs) / 150);
          this.zoom += (vK - this.zoom) * (Number.isNaN(KK) ? 1 : KK), Math.abs(vK - this.zoom) < .002 && (this.zoom = vK)
        }
        this.lastFrameMs = UK;
        const sK = (XK + VK - wK[0]) / VK,
          jK = (wK[2] - XK) / VK,
          tK = KK.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: KK,
            x: wK,
            y: iK
          } = this.fullMapZoom;
          this.fullMap.write(sK, jK, tK, wK, iK, KK, 0)
        } else if (this.isMapShown()) {
          const KK = Math.exp(this.zoom * this.logLocalScale),
            wK = sK + (.5 - sK) * this.zoom - sK * KK,
            iK = jK + (.5 - jK) * this.zoom - jK * KK;
          this.minimap.write(sK, jK, tK, wK, iK, KK, this.zoom)
        }
      }
      toMapUnits(KK) {
        return (KK - this.map.area.origin) / Ip.k.TU
      }
    }
    const AA = Cp / Ip.k.TU,
      XA = `matrix(-1 0 0 1 ${AA} 0)`,
      VA = .08,
      rA = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      QA = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      WA = {
        quarry: fp.mining,
        industry: fp.demolition,
        market: fp.market,
        lumberMill: fp.woodcutting,
        farm: fp.farming,
        dealership: "Light Blue Car"
      },
      UA = {
        drillBay: fp.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: fp.demolition,
        farmField: fp.farming,
        woods: fp.woodcutting
      },
      vA = Jp.flatMap(((KK, wK) => KK.map(((KK, iK) => ({
        tile: KK,
        x: 1 + 3 * iK,
        z: 1 + 3 * wK
      }))))),
      sA = vA.flatMap((KK => {
        let {
          tile: wK,
          x: iK,
          z: pK
        } = KK;
        return "residential" === wK.kind ? [] : [{
          tile: wK,
          x: iK,
          z: pK
        }]
      })),
      jA = vA.flatMap((KK => {
        let {
          tile: wK,
          x: iK,
          z: pK
        } = KK;
        return "residential" === wK.kind ? [{
          name: wK.name,
          x: iK,
          z: pK
        }] : []
      })),
      tA = [...Ja.eastWest, ...Ja.northSouth],
      RA = {
        "--greenville-sewers-fog": 32 / (2 * Cp) * 100 + "%"
      },
      cA = {
        "--greenville-map-tile": 2 / AA * 100 + "cqw"
      };

    function PA(KK, wK) {
      return {
        left: (AA - KK) / AA * 100 + "%",
        top: wK / AA * 100 + "%"
      }
    }

    function uA(KK) {
      let {
        axis: wK,
        line: iK
      } = KK;
      const pK = .3,
        aK = 3 * iK + pK,
        AK = AA - .6;
      return "eastWest" === wK ? {
        x: pK,
        y: aK,
        width: AK,
        height: .4
      } : {
        x: aK,
        y: pK,
        width: .4,
        height: AK
      }
    }

    function YA(KK) {
      let {
        controller: wK,
        full: iK = !1
      } = KK;
      const pK = iK ? wK.fullMap : wK.minimap;
      (0, PK.i)(wA, null), (0, PK.i)(KA, null);
      const aK = wK.isInSewers(),
        {
          plots: AK,
          animate: XK
        } = wK.getPlots(),
        {
          city: VK
        } = wK.map;
      return (0, qK.jsxs)("div", {
        className: jK()("GreenvilleNavMap", {
          Full: iK,
          Sewers: aK
        }),
        style: iK ? cA : void 0,
        children: [(0, qK.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: pK.mountWorld,
          children: (0, qK.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [VK && (0, qK.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${AA} ${AA}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, qK.jsxs)("g", {
                transform: XA,
                children: [(0, qK.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: AA,
                  height: AA
                }), tA.map((KK => (0, qK.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...uA(KK)
                }, KK.name))), sA.map((KK => {
                  let {
                    tile: wK,
                    x: iK,
                    z: pK
                  } = KK;
                  return (0, qK.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": wK.district,
                    x: iK,
                    y: pK,
                    width: 2,
                    height: 2
                  }, wK.district)
                })), AK.map((KK => (0, qK.jsx)(IA, {
                  plot: KK,
                  animate: XK
                }, KK.plotId)))]
              })
            }), (0, qK.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: pK.mountTerrain
            }), VK && (0, qK.jsxs)(qK.Fragment, {
              children: [(0, qK.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${AA} ${AA}`,
                preserveAspectRatio: "none",
                children: (0, qK.jsx)("g", {
                  transform: XA,
                  children: AK.map((KK => (0, qK.jsx)("rect", {
                    className: jK()("GreenvilleNavLot", {
                      Vacant: "vacant" === KK.state,
                      Loading: "loading" === KK.state,
                      Mine: KK.mine
                    }),
                    x: KK.chunkX + VA,
                    y: KK.chunkZ + VA,
                    width: .84,
                    height: .84
                  }, KK.plotId)))
                })
              }), aK && (0, qK.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: "data:image/png;base64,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x2+Pqu2tDds32P754Pa52+7dfFMNmuxIix4svx65bw+WX//965Kf909d9HNexr5c1e3bev07CQE6ZP+gPxz15nDn+gvD2mhFm68xh+AAiBAgACIECIAIAQIgQoCgQx49XD33JfDZyaETEJhJAgQdMmpRybn5lerxk6eW6GHmCBB0yMLi0sjbb9z47tL3BS4iQABECBAAEQIEQIQAARAhQABECBAAY2vzWjMBAmBsbV5rJkAAjK3Na80ECIAIAQIgQoAAiBAgACIECIAIAYIOMQ+IkggQdIh5QJREgKBDzAOiJAIEQIQAARAhQABECBAAEQIEQIQAATA284AAiDAPCIAI84AAKJ4AARAhQABECBAAEQIEQIQAQYeYB0RJBAg6xDwgSiJA0CHmAVESAQIgQoAAiBAgACIECIAIAQIgQoAAGJt5QABEmAcEQIR5QAAUT4AAiBAgACIECIAIAQIgQoCgQ8wDoiQCBB1iHhAlESDoEPOAKIkAARAhQABECBAAEQIEQIQAARAhQACMzTwgACLMAwIgwjwgAIonQABECBAAEQIEQIQAARAhQNAhjx6u9s5ODqtffvrz79vMA2JWXUvvANCuQf9+74d+ei/gYj4BARAhQABECBAAEQIEQIQAARAhQABEuDYAgFruPjv+bPTC2clhNejfNw8IgOkxDwiACPOAACieAAEQIUAARAgQABECBECEAAEQIUAARAgQABECBECEAAEQIUAARAgQABECBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUKj/Af71P9aslzYSAAAAAElFTkSuQmCC",
                alt: "",
                draggable: !1
              }), sA.map((KK => {
                let {
                  tile: wK,
                  x: iK,
                  z: pK
                } = KK;
                const aK = WA[wK.district];
                return aK && (0, qK.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: PA(iK + 1, pK + 1),
                  children: (0, qK.jsx)(RK.e, {
                    itemName: aK,
                    amount: 0
                  })
                }, wK.district)
              })), iK && (0, qK.jsx)(qA, {}), (0, qK.jsx)(gA, {
                controller: wK
              })]
            }), (0, qK.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: pK.mountArrow,
              children: [aK && (0, qK.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: RA
              }), (0, qK.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, qK.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, qK.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), AK.map((KK => KK.mine && (0, qK.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: PA(KK.chunkX + .5, KK.chunkZ + ("north" === KK.facing ? 0 : 1)),
              children: (0, qK.jsx)(Iw.b, {
                name: "house"
              })
            }, KK.plotId)))]
          })
        }), !iK && (0, qK.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: wK.minimap.mountGoal,
          children: (0, qK.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, qK.jsx)(Iw.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function qA() {
      return (0, qK.jsxs)(qK.Fragment, {
        children: [sA.map((KK => {
          let {
            tile: wK,
            x: iK,
            z: pK
          } = KK;
          return (0, qK.jsx)("span", {
            className: jK()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: wK.district in WA
            }),
            style: PA(iK + 1, pK + 1),
            children: Mp[wK.district]
          }, wK.district)
        })), jA.map((KK => {
          let {
            name: wK,
            x: iK,
            z: pK
          } = KK;
          return (0, qK.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: PA(iK + 1, pK + 1),
            children: wK
          }, wK)
        }))]
      })
    }

    function gA(KK) {
      let {
        controller: wK
      } = KK;
      return (0, PK.i)(iA, null), (0, qK.jsx)(qK.Fragment, {
        children: wK.getMarkers().map(((KK, wK) => (0, qK.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: PA(KK.x, KK.z),
          children: ["npc" === KK.kind && (0, qK.jsx)(za.e, {
            icon: KK.face
          }), "place" === KK.kind && (0, qK.jsx)(RK.e, {
            itemName: UA[KK.place],
            amount: 0
          })]
        }, wK)))
      })
    }
    const IA = (0, aK.memo)((function(KK) {
      let {
        plot: wK,
        animate: iK
      } = KK;
      const pK = (0, aK.useRef)(null),
        AK = (0, aK.useRef)(wK.state),
        XK = (0, aK.useRef)(null);
      return (0, aK.useLayoutEffect)((() => {
        var KK;
        const aK = AK.current;
        AK.current = wK.state, aK !== wK.state && (null === (KK = XK.current) || void 0 === KK || KK.cancel(), iK && !(0, WK.b)() && ("built" === wK.state ? XK.current = pK.current.animate(rA, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === wK.state && (XK.current = pK.current.animate(QA, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [wK.state]), (0, aK.useEffect)((() => () => {
        var KK;
        null === (KK = XK.current) || void 0 === KK || KK.cancel()
      }), []), (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: wK.chunkX + VA,
          y: wK.chunkZ + VA,
          width: .84,
          height: .84
        }), (0, qK.jsx)("rect", {
          ref: pK,
          className: jK()("GreenvilleNavPlotRoof", {
            Loading: "loading" === wK.state,
            Built: "built" === wK.state,
            Mine: wK.mine
          }),
          x: wK.chunkX + VA,
          y: wK.chunkZ + VA,
          width: .84,
          height: .84
        })]
      })
    }));

    function LA(KK) {
      let {
        controller: wK,
        nav: iK
      } = KK;
      const pK = (0, PK.i)(La, wK.getView()),
        {
          t: AK
        } = (0, MK.C)(),
        XK = (0, aK.useRef)(null);
      return (0, qK.jsx)(Jw, {
        open: pK.open,
        onDismiss: wK.dismiss,
        title: AK("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, qK.jsxs)("div", {
          ref: XK,
          className: "GreenvilleMapFrame",
          children: [(0, qK.jsx)(YA, {
            controller: iK,
            full: !0
          }), (0, qK.jsx)(HA, {
            frame: XK,
            nav: iK
          })]
        })
      })
    }

    function HA(KK) {
      let {
        frame: wK,
        nav: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)(), AK = (0, ba.e)(wK, !0, "", 1);
      return (0, aK.useEffect)((() => {
        iK.setFullMapZoom(AK.view)
      }), [iK, AK.view]), (0, qK.jsx)(Na.d, {
        zoom: AK,
        zoomInLabel: pK("greenvilleGame:mapZoomIn"),
        zoomOutLabel: pK("greenvilleGame:mapZoomOut")
      })
    }
    var hA = iK(1998);

    function NA(KK) {
      let {
        controller: wK,
        onOpen: iK
      } = KK;
      const [pK, AK] = (0, aK.useState)((() => wK.isMapShown()));
      (0, PK.f)(KA, (() => {
        AK(wK.isMapShown())
      }));
      const XK = (0, cK.c)(),
        {
          isTouchScreen: VK
        } = (0, DK.t)(["isTouchScreen"]),
        {
          t: rK
        } = (0, MK.C)(),
        [QK, WK] = (0, aK.useState)(null);
      return function(KK) {
        (0, aK.useLayoutEffect)((() => {
          if (!KK) return;
          const wK = KK.closest(".GreenvilleHudColumnStack"),
            iK = new ResizeObserver((() => {
              KK.offsetWidth > 0 && wK.style.setProperty("--greenville-map-width", `${KK.offsetWidth}px`)
            }));
          return iK.observe(KK), () => {
            iK.disconnect()
          }
        }), [KK])
      }(QK), (0, qK.jsx)("div", {
        className: jK()("GreenvilleNavRoom", {
          Hidden: XK || !pK
        }),
        children: (0, qK.jsxs)(pw.d, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: WK,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": rK("greenvilleGame:map"),
          ...(0, hA.g)(iK, "pointerup"),
          onMouseDown: KK => {
            KK.preventDefault()
          },
          children: [(0, qK.jsx)(YA, {
            controller: wK
          }), (0, qK.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [VK && (0, qK.jsx)(Iw.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !VK && (0, qK.jsx)(JK.c, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const bA = {
        area: Za,
        imageUrl: "data:image/png;base64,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",
        city: !0
      },
      CA = {
        area: ya,
        imageUrl: "data:image/png;base64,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",
        city: !1
      };

    function DA(KK) {
      return KK >= 75 ? "face-smile" : KK >= 50 ? "face-diagonal-mouth" : KK >= 25 ? "face-worried" : "face-dizzy"
    }

    function JA(KK) {
      const wK = Math.round(KK);
      return `${wK>0?"+":""}${wK}%`
    }

    function MA(KK) {
      let {
        controller: wK
      } = KK;
      (0, PK.i)(jp, null);
      const iK = wK.getMood();
      return iK ? (0, qK.jsx)(tK.g, {
        placement: "statBars",
        children: (0, qK.jsx)(OA, {
          mood: iK
        })
      }) : null
    }

    function OA(KK) {
      let {
        mood: wK
      } = KK;
      const {
        t: iK
      } = (0, MK.C)(), pK = function(KK) {
        const [, wK] = (0, aK.useState)(0);
        return (0, aK.useEffect)((() => {
          const iK = KK - performance.now();
          if (iK <= 0) return;
          const pK = window.setTimeout((() => {
            wK((KK => KK + 1))
          }), iK);
          return () => {
            window.clearTimeout(pK)
          }
        }), [KK]), KK > performance.now()
      }(wK.restedEndsAt), {
        energy: AK,
        breakEvenEnergy: XK,
        luckPercent: VK
      } = wK, rK = null !== VK && void 0 !== VK ? VK : wK.earningsPercent;
      return (0, qK.jsxs)("div", {
        className: jK()("GreenvilleMoodChip", {
          Exhausted: AK < 25,
          Rested: pK,
          Tired: !pK && AK < XK && AK >= 25,
          Drained: !pK && AK < 25
        }),
        role: "img",
        "aria-label": iK("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(AK)
        }),
        children: [(0, qK.jsx)(Iw.b, {
          name: DA(AK),
          className: "GreenvilleMoodChipFace"
        }), pK && (0, qK.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: iK("greenvilleGame:moodRestedGlyph")
        }), (0, qK.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${XK}%`
          },
          children: [(0, qK.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, qK.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,AK))/100})`
              }
            })
          }), (0, qK.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === VK && (0, qK.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, qK.jsx)(RK.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, qK.jsxs)("span", {
          className: jK()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(rK) > 0,
            Negative: Math.round(rK) < 0
          }),
          children: [null !== VK && (0, qK.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: iK("greenvilleGame:luck")
          }), JA(rK)]
        }), wK.adBoosted && (0, qK.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, qK.jsx)(Iw.b, {
            name: "bolt"
          })
        })]
      })
    }

    function dA(KK) {
      let {
        controller: wK
      } = KK;
      (0, PK.i)(sp, null);
      const iK = wK.getPlace();
      return "hudHome" !== (null === iK || void 0 === iK ? void 0 : iK.kind) || null === iK.runStartedAt ? null : (0, qK.jsx)(tK.g, {
        placement: "topCentre",
        children: (0, qK.jsx)(fA, {
          startedAt: iK.runStartedAt
        })
      })
    }

    function fA(KK) {
      let {
        startedAt: wK
      } = KK;
      const iK = Math.max(0, Math.floor(-(0, pa.h)(wK)));
      return (0, qK.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, qK.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(iK / 60), ":", String(iK % 60).padStart(2, "0")]
        })
      })
    }
    const eA = "greenvilleSmugglerView",
      oA = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class FA extends uw {
      constructor(KK, wK, iK, pK) {
        super(oA, KK, wK), this.onBought = pK, this.purchases = void 0, this.day = 0, this.select = KK => {
          this.set({
            ...this.getView(),
            selected: KK
          })
        }, this.buy = KK => {
          const wK = this.getView();
          wK.open && this.purchases.isEmpty() && !wK.soldOutSlots.includes(KK) && this.purchases.push([this.day, KK])
        }, this.purchases = new Rw(((KK, wK) => {
          let [pK, aK] = KK;
          iK(pK, aK, wK)
        }), (() => {}))
      }
      BU(KK) {
        if ("close" === KK[0]) return void this.close();
        const [wK, iK, pK, aK, AK, XK] = KK;
        null !== XK && this.purchases.takeAnswer(XK[0]);
        const VK = this.getView();
        if ("update" === wK && !VK.open) return;
        this.day = iK;
        const rK = pK.findIndex(((KK, wK) => !AK.includes(wK)));
        let QK = "update" === wK ? VK : oA;
        if (null !== XK) {
          const [, KK, wK] = XK;
          QK = {
            statusKey: null === KK ? wK : "greenvilleGame:smugglerBought",
            boughtSlot: KK
          }
        }
        const WK = {
          open: !0,
          deals: pK,
          soldOutSlots: AK,
          selected: VK.open ? VK.selected : Math.max(0, rK),
          rotatesAtMs: Date.now() + aK,
          statusKey: QK.statusKey,
          boughtSlot: QK.boughtSlot
        };
        "open" === wK ? this.show(WK) : this.set(WK), null !== XK && null !== XK[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var ZA = iK(66528);
    const xA = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function yA(KK) {
      let {
        deal: wK
      } = KK;
      const {
        t: iK
      } = (0, MK.C)(), [pK, aK] = wK;
      return (0, qK.jsxs)(qK.Fragment, {
        children: [(0, qK.jsx)(Cw, {
          item: pK
        }), aK > 1 && ` ${iK("greenvilleGame:smugglerAmount",{amount:aK})}`]
      })
    }

    function zA(KK, wK) {
      return KK.boughtSlot === wK ? "bought" : KK.soldOutSlots.includes(wK) ? "soldOut" : "forSale"
    }

    function SA(KK) {
      let [, , wK, iK] = KK;
      return wK < iK
    }

    function mA(KK) {
      let {
        state: wK,
        deal: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)();
      return (0, qK.jsxs)(qK.Fragment, {
        children: ["bought" === wK && (0, qK.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: pK("greenvilleGame:smugglerJustBought")
        }), "soldOut" === wK && (0, qK.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: pK("greenvilleGame:smugglerSoldOut")
        }), "forSale" === wK && SA(iK) && (0, qK.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, qK.jsx)(Iw.b, {
            name: "cloud-fog"
          }), pK("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const TA = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function GA(KK) {
      let {
        view: wK,
        gold: iK,
        controller: pK
      } = KK;
      const {
        t: aK
      } = (0, MK.C)(), AK = wK.selected, XK = wK.deals[AK], [VK, , rK, QK] = XK, WK = zA(wK, AK), UK = rK > iK;
      return (0, qK.jsxs)(fw, {
        icon: (0, qK.jsx)(Dw, {
          item: VK
        }),
        name: (0, qK.jsx)(yA, {
          deal: XK
        }),
        badges: (0, qK.jsx)(mA, {
          state: WK,
          deal: XK
        }),
        children: [(0, qK.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, qK.jsxs)("div", {
            children: [(0, qK.jsx)("dt", {
              children: aK("greenvilleGame:smugglerPrice")
            }), (0, qK.jsx)("dd", {
              children: (0, qK.jsx)(Ai, {
                amount: rK,
                fullAmount: "forSale" === WK ? QK : rK,
                held: "forSale" === WK ? iK : void 0
              })
            })]
          })
        }), (0, qK.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === WK && UK && (0, qK.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: aK("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, qK.jsx)(Lw.k, {
            disabled: "forSale" !== WK || UK,
            onClick: () => {
              pK.buy(AK)
            },
            children: aK(TA[WK])
          })]
        })]
      })
    }

    function EA(KK) {
      var wK;
      let {
        controller: iK
      } = KK;
      const pK = (0, PK.i)(eA, iK.getView()),
        aK = Vw(),
        {
          t: AK
        } = (0, MK.C)(),
        XK = (0, ZA.d)(xA, pK.rotatesAtMs, pK.open);
      return 0 === pK.deals.length ? null : (0, qK.jsxs)(Jw, {
        open: pK.open,
        onDismiss: iK.dismiss,
        title: AK("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, qK.jsx)(Vi, {
          children: (0, qK.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: XK
          })
        }),
        status: {
          speaker: AK("greenvilleGame:smugglerName"),
          line: AK(null !== (wK = pK.statusKey) && void 0 !== wK ? wK : "greenvilleGame:smugglerIntro")
        },
        children: [(0, qK.jsx)(Ow, {
          roomy: !0,
          children: pK.deals.map(((KK, wK) => {
            const [AK, , XK] = KK, VK = zA(pK, wK);
            return (0, qK.jsxs)(dw, {
              icon: (0, qK.jsx)(Dw, {
                item: AK
              }),
              name: (0, qK.jsx)(yA, {
                deal: KK
              }),
              selected: wK === pK.selected,
              locked: "soldOut" === VK,
              className: jK()("GreenvilleSmugglerPocket", {
                Bought: "bought" === VK
              }),
              onSelect: () => {
                iK.select(wK)
              },
              children: [(0, qK.jsx)(mA, {
                state: VK,
                deal: KK
              }), (0, qK.jsx)(Ai, {
                amount: XK,
                held: "forSale" === VK ? aK : void 0,
                inTile: !0
              })]
            }, wK)
          }))
        }), (0, qK.jsx)(GA, {
          view: pK,
          gold: aK,
          controller: iK
        })]
      })
    }
    var kA = iK(7335);
    const lA = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      nA = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function BA(KK) {
      return KK ? `${KK.number}|${KK.street.name}` : ""
    }

    function KX(KK) {
      let {
        address: wK,
        large: iK,
        rootRef: pK
      } = KK;
      const AK = function(KK) {
          switch (KK.kind) {
            case "junction":
              return [{
                street: KK.along,
                number: null
              }, {
                street: KK.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: KK.street,
                number: KK.number
              }, null];
            case "street":
              return [{
                street: KK.street,
                number: KK.block
              }, null]
          }
        }(wK),
        XK = iK && "plot" === wK.kind ? wK.neighbourhood : null,
        VK = (0, aK.useRef)(null),
        rK = (0, aK.useRef)(null),
        QK = (0, aK.useRef)(AK),
        UK = (0, aK.useRef)({
          large: iK,
          top: 0,
          height: 0
        }),
        vK = (0, aK.useRef)([]),
        sK = (0, aK.useRef)(null);
      (0, aK.useLayoutEffect)((() => {
        const KK = QK.current;
        if (QK.current = AK, (0, WK.b)()) return;
        const wK = [];
        if (BA(KK[0]) !== BA(AK[0]) && wK.push(VK.current.animate(lA, {
            duration: 180,
            easing: "ease-out"
          })), AK[1] && !KK[1] && wK.push(rK.current.animate(nA, {
            duration: 220,
            easing: "ease-out"
          })), wK.length > 0) {
          for (const KK of vK.current) KK.cancel();
          vK.current = wK
        }
      }), [BA(AK[0]), BA(AK[1])]), (0, aK.useLayoutEffect)((() => {
        var KK;
        const wK = pK.current,
          aK = UK.current;
        UK.current = {
          large: iK,
          top: wK.offsetTop,
          height: wK.offsetHeight
        }, aK.large === iK || 0 === aK.height || 0 === wK.offsetHeight || (0, WK.b)() || (null === (KK = sK.current) || void 0 === KK || KK.cancel(), sK.current = wK.animate([{
          transform: `translateY(${aK.top-wK.offsetTop}px) scale(${aK.height/wK.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [iK, XK, BA(AK[0]), BA(AK[1])]), (0, aK.useEffect)((() => {
        const KK = pK.current,
          wK = new ResizeObserver((() => {
            UK.current = {
              ...UK.current,
              top: KK.offsetTop,
              height: KK.offsetHeight
            }
          }));
        return wK.observe(KK.parentElement), () => {
          var KK;
          wK.disconnect();
          for (const wK of vK.current) wK.cancel();
          null === (KK = sK.current) || void 0 === KK || KK.cancel()
        }
      }), [pK]);
      const [tK, RK] = AK;
      return (0, qK.jsxs)("div", {
        ref: pK,
        className: jK()("GreenvilleNavSign", {
          Large: iK
        }),
        children: [(0, qK.jsxs)(pw.d, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== XK && (0, qK.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: XK
          }), (0, qK.jsx)(wX, {
            blade: tK,
            textRef: VK
          })]
        }), RK && (0, qK.jsx)(pw.d, {
          level: 3,
          ref: rK,
          className: "GreenvilleNavBlade",
          children: (0, qK.jsx)(wX, {
            blade: RK
          })
        })]
      })
    }

    function wX(KK) {
      let {
        blade: wK,
        textRef: iK
      } = KK;
      return (0, qK.jsxs)("span", {
        ref: iK,
        className: "GreenvilleNavBladeText",
        children: [null !== wK.number && (0, qK.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: wK.number
        }), (0, qK.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [wK.street.shortName, " ", (0, qK.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: wK.street.suffix
          })]
        })]
      })
    }
    const iX = "4rem",
      pX = `translateY(${iX}) scale(1.4)`,
      aX = [{
        transform: pX,
        opacity: 0
      }, {
        transform: pX,
        opacity: 1,
        offset: .12
      }, {
        transform: pX,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      AX = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function XX(KK) {
      var wK;
      let {
        controller: iK,
        nav: pK
      } = KK;
      (0, PK.i)(sp, null), (0, PK.i)(KA, null);
      const {
        t: AK
      } = (0, MK.C)(), XK = (0, cK.c)(), VK = (0, aK.useRef)(null), rK = (0, aK.useRef)(null), QK = (0, aK.useRef)(null), UK = (0, aK.useRef)(null), vK = (0, aK.useRef)(null), sK = (0, aK.useRef)(null), jK = (0, ai.k)("hiddenPlayerNames"), [RK, uK] = (0, aK.useState)(null), {
        top: YK,
        bottom: gK,
        belowToasts: IK
      } = (0, kA.ab)(RK, RK, !1, !0), LK = iK.getPlace(), HK = pK.getAddress(), hK = pK.isInSewers(), NK = LK && function(KK, wK, iK, pK, aK) {
        if (pK) return {
          key: "sewers",
          name: KK("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (wK.kind) {
          case "hudTown":
            return "city" !== wK.place ? {
              key: wK.place,
              name: KK(`greenvilleGame:${wK.place}`),
              eyebrow: null
            } : "tile" === iK.kind ? {
              key: `place|${Mp[iK.district]}`,
              name: Mp[iK.district],
              eyebrow: null
            } : "outside" === iK.kind ? {
              key: "city|outside",
              name: KK("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const iK = op(KK, wK.place);
            return {
              key: `place|${iK}`,
              name: iK,
              eyebrow: null
            }
          }
          case "hudHome": {
            const iK = wK.isOwner ? KK("greenvilleGame:placeYourHouse") : KK("greenvilleGame:homePlayersHouse", {
                player: (0, gp.g)(wK.ownerName, aK)
              }),
              pK = `home|${wK.ownerName}|${wK.houseName}`;
            return null === wK.houseName ? {
              key: pK,
              name: iK,
              eyebrow: null
            } : {
              key: pK,
              name: wK.houseName,
              eyebrow: iK
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: KK("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(AK, LK, HK, hK, jK), bK = NK ? NK.key : null;
      (0, aK.useLayoutEffect)((() => {
        var KK, wK, iK, pK;
        if (null === bK) return null === (iK = UK.current) || void 0 === iK || iK.cancel(), void(null === (pK = vK.current) || void 0 === pK || pK.cancel());
        if (VK.current === bK) return;
        if (VK.current = bK, XK) return;
        const aK = (0, WK.b)();
        null === (KK = UK.current) || void 0 === KK || KK.cancel(), UK.current = rK.current.animate(aK ? AX : aX, {
          duration: aK ? 400 : 2200
        }), null === (wK = vK.current) || void 0 === wK || wK.cancel(), !aK && QK.current && (vK.current = QK.current.animate(function(KK) {
          const wK = `0 calc(${iX} + ${(1.4-1)*KK}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: wK,
            offset: .12
          }, {
            translate: wK,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(rK.current.offsetHeight), {
          duration: 2200
        }))
      }), [bK]), (0, aK.useLayoutEffect)((() => () => {
        var KK, wK;
        null === (KK = UK.current) || void 0 === KK || KK.cancel(), null === (wK = vK.current) || void 0 === wK || wK.cancel(), tK.q.set(null)
      }), []);
      const CK = RK && gK;
      if ((0, aK.useLayoutEffect)((() => {
          tK.q.set(CK)
        }), [CK]), !LK) return null;
      let DK = "outside" === HK.kind || hK ? null : HK;
      return !NK || "plot" !== HK.kind && "tile" !== HK.kind ? NK && DK && (null === (wK = sK.current) || void 0 === wK ? void 0 : wK.key) === NK.key && (DK = sK.current.address) : sK.current = {
        key: NK.key,
        address: HK
      }, (0, qK.jsxs)("div", {
        ref: uK,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === YK ? void 0 : `${YK}px`,
          "--greenville-toasts-clearance": null === IK ? void 0 : `${IK}px`
        },
        children: [NK && (0, qK.jsx)(VX, {
          title: NK,
          tagRef: rK,
          job: hK || "hudJob" !== LK.kind ? null : LK,
          home: hK || "hudHome" !== LK.kind ? null : LK,
          sewers: hK
        }), DK && (0, qK.jsx)(KX, {
          address: DK,
          large: !NK,
          rootRef: QK
        })]
      })
    }

    function VX(KK) {
      let {
        title: wK,
        tagRef: iK,
        job: pK,
        home: aK,
        sewers: AK
      } = KK;
      return (0, qK.jsxs)(pw.d, {
        level: 3,
        surface: "hud",
        ref: iK,
        className: jK()("GreenvillePlaceTag", {
          Sewers: AK
        }),
        role: "status",
        children: [null !== wK.eyebrow && (0, qK.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: wK.eyebrow
        }), (0, qK.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: wK.name
        }), pK && (0, qK.jsx)(rX, {
          job: pK
        }), aK && (0, qK.jsx)(WX, {
          home: aK
        })]
      })
    }

    function rX(KK) {
      let {
        job: wK
      } = KK;
      const {
        t: iK
      } = (0, MK.C)(), {
        level: pK,
        expInto: aK,
        expNeeded: AK
      } = wK, XK = 0 === AK;
      return (0, qK.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, qK.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, qK.jsx)(RK.e, {
            itemName: fp[wK.job],
            amount: 0
          })
        }), (0, qK.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: iK("greenvilleGame:levelShort", {
            level: pK
          })
        }), (0, qK.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": XK ? 100 : Math.round(aK / AK * 100),
          children: (0, qK.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${XK?1:Math.min(1,aK/AK)})`
            }
          })
        }), !XK && (0, qK.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, ww.e)(aK), "/", (0, ww.e)(AK)]
        }), XK && (0, qK.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: iK("greenvilleGame:levelMax")
        }), null !== wK.status && (0, qK.jsx)(QX, {
          status: wK.status
        })]
      })
    }

    function QX(KK) {
      let {
        status: wK
      } = KK;
      const {
        t: iK
      } = (0, MK.C)();
      switch (wK.kind) {
        case "hudTier":
          return (0, qK.jsxs)("span", {
            className: jK()("GreenvillePlaceChip", {
              Locked: wK.locked
            }),
            children: [wK.locked && (0, qK.jsx)(Iw.b, {
              name: "lock"
            }), iK(`greenvilleGame:${wK.tierKey}`)]
          });
        case "hudBay":
          return (0, qK.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [iK("greenvilleGame:demolitionBayObject", {
              material: iK(`greenvilleGame:${wK.materialKey}`),
              object: iK(`greenvilleGame:${wK.objectKey}`)
            }), (0, qK.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, qK.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${wK.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, qK.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: iK("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, qK.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: iK("greenvilleGame:farmGoldenChance", {
              percent: wK.goldenPercent
            })
          })
      }
    }

    function WX(KK) {
      let {
        home: wK
      } = KK;
      const {
        t: iK
      } = (0, MK.C)();
      return wK.pvp || wK.parkour || !wK.visitorsAllowed ? (0, qK.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [wK.pvp && (0, qK.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: iK("greenvilleGame:houseChipPvp")
        }), wK.parkour && (0, qK.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: iK("greenvilleGame:houseChipParkour")
        }), !wK.visitorsAllowed && (0, qK.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, qK.jsx)(Iw.b, {
            name: "lock"
          }), iK("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const UX = "greenvilleTutorialView",
      vX = "target",
      sX = "home",
      jX = jw.c + 1e4,
      tX = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function RX(KK) {
      return null === KK ? "" : "jobs" === KK.kind ? KK.kind : `${KK.owner}|${KK.lineKey}|${KK.action}`
    }
    class cX {
      constructor(KK, wK, iK, pK, aK) {
        this.markers = KK, this.OU = wK, this.send = iK, this.celebrate = pK, this.nav = aK, this.view = tX, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = KK => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: KK
          })
        }, this.skip = KK => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: KK
          })
        }, this.Lj = KK => {
          const wK = this.view.picker;
          null === wK || wK.movingIn || KK === this.getLatestHouse() || (this.tries.push(KK), this.set({
            ...this.view,
            picker: {
              ...wK,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const KK = this.view.picker;
          null === KK || KK.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, jX), this.set({
            ...this.view,
            picker: {
              ...KK,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const KK = this.view.picker;
          null !== KK && this.set({
            ...this.view,
            picker: {
              ...KK,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const KK = this.view.picker;
          null !== KK && void 0 !== KK && KK.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...KK,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new Rw(((KK, wK) => {
          iK({
            tutorialAction: "try",
            tutorialHouse: KK,
            greenvilleHouseTryRequestId: wK
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      BU(KK) {
        switch (KK[0]) {
          case "tutCard": {
            const [, wK, iK, pK, aK, AK, XK, VK, rK] = KK;
            this.setCard({
              kind: "step",
              owner: wK,
              lineKey: iK,
              byDevice: pK,
              count: aK,
              goal: AK,
              action: XK,
              target: VK && {
                x: VK[0],
                y: VK[1],
                z: VK[2],
                labelKey: VK[3]
              },
              skippable: rK
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: KK[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var wK;
            const [, iK, pK, aK] = KK, AK = this.view.picker;
            null !== aK && this.tries.takeAnswer(aK), this.confirmedHouse = pK, this.set({
              ...this.view,
              picker: {
                houses: iK.map((KK => {
                  let [wK, iK, pK] = KK;
                  return {
                    schemName: wK,
                    icon: iK,
                    titleKey: pK
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (wK = null === AK || void 0 === AK ? void 0 : AK.movingIn) && void 0 !== wK && wK
              }
            });
            break
          }
          case "tutPickerClosed":
            this.dropPickerPresses(), this.set({
              ...this.view,
              picker: null
            });
            break;
          case "tutCelebrate":
            this.celebrate(KK[1], KK[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: KK[1]
            })
        }
      }
      getTarget() {
        const KK = this.view.card;
        return "step" === (null === KK || void 0 === KK ? void 0 : KK.kind) ? KK.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const KK = this.nav.getHomeGate(),
          wK = this.getTarget();
        return null === KK || wK && Math.hypot(wK.x - KK[0], wK.z - KK[1]) < 12 ? null : KK
      }
      frame(KK, wK) {
        if (this.markers.setRender(KK), !this.markers.hasMarkers()) return;
        const iK = this.getTarget();
        iK && this.markers.update(vX, iK.x, iK.y + 1, iK.z, wK);
        const pK = wK && this.getShownHome();
        pK && this.markers.update(sX, pK[0], 2, pK[1], wK)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(KK) {
        RX(KK) !== RX(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: KK
        });
        const wK = this.getTarget();
        this.nav.setGoal(wK && {
          x: wK.x,
          z: wK.z
        })
      }
      set(KK) {
        this.view = KK, this.OU(KK)
      }
      press(KK) {
        const wK = JSON.stringify(KK);
        this.pressed.has(wK) || (this.pressed.set(wK, setTimeout((() => {
          this.pressed.delete(wK)
        }), 3e3)), this.send(KK))
      }
      forgetPresses() {
        for (const KK of this.pressed.values()) clearTimeout(KK);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var KK;
        return null !== (KK = this.tries.getPending().at(-1)) && void 0 !== KK ? KK : this.confirmedHouse
      }
    }
    const PX = "GreenvilleHousePickerTitle";

    function uX() {}

    function YX(KK) {
      let {
        controller: wK
      } = KK;
      (0, PK.i)(UX, null);
      const iK = wK.getView().picker;
      return (0, qK.jsx)(bw.b, {
        show: null !== iK,
        forcePointerUnlock: null !== iK,
        close: uX,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== iK && (0, qK.jsx)(qX, {
          picker: iK,
          controller: wK
        })
      })
    }

    function qX(KK) {
      let {
        picker: wK,
        controller: iK
      } = KK;
      const {
        t: pK
      } = (0, MK.C)();
      return (0, qK.jsxs)(pw.d, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": PX,
        children: [(0, qK.jsx)("h2", {
          id: PX,
          className: "GreenvilleHousePickerTitle",
          children: pK("greenvilleGame:tutPickerTitle")
        }), (0, qK.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: wK.houses.map((KK => {
            let {
              schemName: aK,
              icon: AK,
              titleKey: XK
            } = KK;
            const VK = aK === wK.selected;
            return (0, qK.jsxs)("button", {
              type: "button",
              className: jK()("GreenvilleHousePickerHouse", {
                Selected: VK
              }),
              "aria-pressed": VK,
              disabled: wK.movingIn,
              "data-pad-default-focus": VK || void 0,
              onClick: () => {
                iK.Lj(aK)
              },
              children: [(0, qK.jsx)("img", {
                src: `/textures/games/greenville/${AK}`,
                alt: "",
                draggable: !1
              }), (0, qK.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: pK(`greenvilleGame:${XK}`)
              })]
            }, aK)
          }))
        }), (0, qK.jsx)(Lw.k, {
          className: "GreenvilleHousePickerMoveIn",
          loading: wK.movingIn,
          onClick: iK.moveIn,
          children: pK("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var gX = iK(66206),
      IX = iK(2190),
      LX = iK(3212),
      HX = iK(7279);

    function hX(KK, wK, iK, pK, AK) {
      const XK = AK ? null : pK,
        {
          isTouchScreen: VK
        } = (0, DK.t)(["isTouchScreen"]),
        rK = (0, cK.c)(),
        QK = (0, aK.useRef)(1 / 0),
        WK = wK => () => performance.now() >= QK.current && !(0, IX.s)() && null === KK.getView().picker && (wK(), !0),
        UK = !VK && !rK && (null !== iK || null !== XK),
        vK = (0, HX.e)("hudCard", UK ? {
          yes: iK && WK(iK),
          no: XK && WK(XK)
        } : null);
      return (0, aK.useLayoutEffect)((() => {
        QK.current = vK ? performance.now() + LX.r : 1 / 0
      }), [vK, wK]), vK
    }

    function NX(KK) {
      let {
        keyCode: wK
      } = KK;
      return (0, qK.jsx)(JK.c, {
        className: "GreenvilleTutorialCardKey",
        keyCode: wK,
        padHidesKey: !0
      })
    }
    const bX = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      CX = new qp.b;

    function DX() {
      const [KK, wK] = (0, aK.useState)(null);
      return (0, aK.useLayoutEffect)((() => KK ? CX.claim(KK) : void 0), [KK]), (0, qK.jsx)("div", {
        ref: wK,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function JX(KK) {
      let {
        controller: wK
      } = KK;
      (0, PK.i)(UX, null);
      const iK = (0, Yp.l)(Pp.s),
        pK = (0, tK.r)("topCentre"),
        AK = (0, qp.e)(CX),
        XK = iK ? AK : pK,
        [VK] = (0, aK.useState)((() => {
          const KK = document.createElement("div");
          return KK.style.display = "contents", KK
        }));
      (0, aK.useLayoutEffect)((() => {
        if (XK) return XK.append(VK), () => {
          VK.remove()
        }
      }), [XK, VK]);
      const rK = wK.getView().card;
      return XK && (0, CK.createPortal)((0, qK.jsxs)(qK.Fragment, {
        children: ["step" === (null === rK || void 0 === rK ? void 0 : rK.kind) && (0, qK.jsx)(MX, {
          card: rK,
          controller: wK,
          wide: !iK
        }), "jobs" === (null === rK || void 0 === rK ? void 0 : rK.kind) && (0, qK.jsx)(OX, {
          card: rK,
          controller: wK,
          wide: !iK
        })]
      }), VK)
    }

    function MX(KK) {
      let {
        card: wK,
        controller: iK,
        wide: pK
      } = KK;
      const {
        t: aK
      } = (0, MK.C)(), {
        isTouchScreen: AK
      } = (0, DK.t)(["isTouchScreen"]), XK = aK(`greenvilleGame:${wK.lineKey}${wK.byDevice&&AK?"Touch":""}`, {
        count: (0, ww.e)(wK.count),
        goal: (0, ww.e)(wK.goal),
        target: wK.target && aK(wK.target.labelKey)
      }), VK = wK.goal > 0, rK = wK.skippable ? () => {
        iK.skip(wK.owner)
      } : null, QK = fX(), WK = hX(iK, RX(wK), "go" === wK.action ? iK.go : null, rK, QK.compact), UK = "go" === wK.action && (0, qK.jsxs)(Lw.k, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: iK.go,
        children: [aK("greenvilleGame:tutGo"), WK && (0, qK.jsx)(NX, {
          keyCode: "KeyY"
        })]
      });
      return (0, qK.jsx)(eX, {
        wide: pK,
        fold: QK,
        heading: (0, qK.jsxs)(qK.Fragment, {
          children: [(0, qK.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: XK
          }), VK && (0, qK.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, ww.e)(Math.min(wK.count, wK.goal)), "/", (0, ww.e)(wK.goal)]
          })]
        }),
        compactAction: UK,
        body: VK && (0, qK.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, qK.jsx)("span", {
            style: {
              width: `${Math.min(100,100*wK.count/wK.goal)}%`
            }
          })
        }),
        actions: (UK || rK) && (0, qK.jsxs)(qK.Fragment, {
          children: [UK, rK && (0, qK.jsx)(dX, {
            owner: wK.owner,
            skip: rK,
            showKey: WK
          })]
        })
      })
    }

    function OX(KK) {
      let {
        card: wK,
        controller: iK,
        wide: pK
      } = KK;
      const {
        t: aK
      } = (0, MK.C)(), AK = () => {
        iK.skip("guide")
      }, XK = fX(), VK = hX(iK, RX(wK), null, AK, XK.compact);
      return (0, qK.jsx)(eX, {
        wide: pK,
        fold: XK,
        jobs: !0,
        heading: (0, qK.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: aK("greenvilleGame:tutJobsTitle")
        }),
        body: (0, qK.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: wK.places.map((KK => (0, qK.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, qK.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, qK.jsx)(RK.e, {
                itemName: fp[bX[KK]],
                amount: 0
              })
            }), (0, qK.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: op(aK, KK)
            }), (0, qK.jsx)(Lw.k, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                iK.goTo(KK)
              },
              children: aK("greenvilleGame:tutGo")
            })]
          }, KK)))
        }),
        actions: (0, qK.jsx)(dX, {
          owner: "guide",
          skip: AK,
          showKey: VK
        })
      })
    }

    function dX(KK) {
      let {
        owner: wK,
        skip: iK,
        showKey: pK
      } = KK;
      const {
        t: aK
      } = (0, MK.C)();
      return (0, qK.jsxs)(Lw.h, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: iK,
        children: [aK("guide" === wK ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), pK && (0, qK.jsx)(NX, {
          keyCode: "KeyX"
        })]
      })
    }

    function fX() {
      const KK = (0, gX.i)(),
        [wK, iK] = (0, aK.useState)(!1);
      return {
        phone: KK,
        expanded: wK,
        setExpanded: iK,
        compact: KK && !wK
      }
    }

    function eX(KK) {
      let {
        wide: wK,
        fold: {
          phone: iK,
          expanded: pK,
          setExpanded: aK,
          compact: AK
        },
        jobs: XK = !1,
        heading: VK,
        compactAction: rK,
        body: QK,
        actions: WK
      } = KK;
      return (0, qK.jsxs)(pw.d, {
        level: 3,
        surface: "hud",
        className: jK()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: wK,
          Jobs: XK,
          Compact: AK
        }),
        children: [(0, qK.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, qK.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [iK && (0, qK.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": pK,
              ...(0, hA.g)((() => {
                aK(!pK)
              }), "pointerup"),
              children: [VK, (0, qK.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: pK ? "\u25b4" : "\u25be"
              })]
            }), !iK && VK, AK && rK]
          }), !AK && QK]
        }), !AK && WK && (0, qK.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: WK
        })]
      })
    }

    function oX(KK) {
      let {
        controller: wK
      } = KK;
      (0, PK.i)(UX, null), (0, PK.i)(wA, null);
      const {
        isTouchScreen: iK
      } = (0, DK.t)(["isTouchScreen"]), {
        t: pK
      } = (0, MK.C)(), aK = wK.getTarget(), AK = wK.getShownHome();
      return null === aK && null === AK ? null : (0, qK.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== aK && (0, qK.jsx)(Ya, {
          bind: wK.markers.bindMarker(vX),
          look: "house",
          label: pK(aK.labelKey),
          extra: iK && (0, qK.jsx)(Iw.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, qK.jsx)(Iw.b, {
            name: "flag"
          })
        }), null !== AK && (0, qK.jsx)(Ya, {
          bind: wK.markers.bindMarker(sX),
          look: "house",
          label: pK("greenvilleGame:tutMarkHome"),
          children: (0, qK.jsx)(Iw.b, {
            name: "house"
          })
        })]
      })
    }
    var FX = iK(66537),
      ZX = iK(66543);
    class xX {
      constructor(KK, wK, iK) {
        this.api = KK, this.localPlayerId = wK, this.muffle = iK, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), KK.preloadSounds(["thunderRain"])
      }
      strike(KK, wK, iK) {
        const pK = this.api.getCameraPosition(),
          aK = Math.hypot(pK[0] - KK, pK[2] - wK);
        if (aK > 160) return;
        if ("underground" !== this.muffle()) {
          var AK;
          const KK = .55 * (1 - .6 * aK / 160) * (iK ? .35 : 1);
          null === (AK = this.flashAnimation) || void 0 === AK || AK.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: KK,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const XK = setTimeout((() => {
          this.thunders.delete(XK), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - aK / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), aK / 60 * 1e3);
        this.thunders.add(XK)
      }
      dispose() {
        var KK;
        null === (KK = this.flashAnimation) || void 0 === KK || KK.cancel(), this.flash.remove();
        for (const wK of this.thunders) clearTimeout(wK);
        this.thunders.clear()
      }
    }
    const yX = {
        rain: {
          style: ZX.b,
          rate: .6
        },
        storm: {
          style: ZX.b,
          rate: 1
        },
        snow: {
          style: {
            ...ZX.c,
            desktop: {
              capacity: 1200,
              perS: 110
            },
            prefill: !1,
            roofThickness: 1
          },
          rate: 1
        }
      },
      zX = "greenvilleWeatherView";
    class SX {
      constructor(KK, wK, iK) {
        this.api = KK, this.localPlayerId = wK, this.name = iK, this.sound = null, KK.preloadSounds([iK])
      }
      set(KK, wK) {
        0 === KK ? this.stop() : this.sound ? this.sound.setRelativeVolume(KK).setMuffle(wK) : this.sound = this.api.playSound(this.localPlayerId, this.name, KK, 1, void 0, !0).setMuffle(wK)
      }
      stop() {
        var KK;
        null === (KK = this.sound) || void 0 === KK || KK.stop(), this.sound = null
      }
    }
    class mX {
      constructor(KK, wK, iK) {
        this.api = KK, this.localPlayerId = wK, this.publishWeather = iK, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new xX(KK, wK, (() => this.muffle())), this.rain = new SX(KK, wK, "rainLoop"), this.roofPatter = new SX(KK, wK, "rainOnRoofLoop"), KK.prepareSoundMuffle("underground")
      }
      BU(KK) {
        if ("weather" === KK[0]) this.weather = KK[1], this.publishWeather(this.weather);
        else if ("lightning" === KK[0]) {
          var wK, iK;
          this.lightning.strike(KK[1], KK[2], null !== (wK = null === (iK = this.precipitation) || void 0 === iK ? void 0 : iK.isRoofed()) && void 0 !== wK && wK)
        } else this.inCabin = KK[1]
      }
      getWeather() {
        return this.weather
      }
      frame(KK, wK) {
        this.inSewers = wK;
        const iK = performance.now(),
          pK = 0 === this.lastMs ? 0 : Math.min(iK - this.lastMs, 250);
        if (this.lastMs = iK, this.shown !== this.weather && 0 === this.strength) {
          var aK, AK;
          this.shown = this.weather;
          const KK = null === (aK = yX[this.shown]) || void 0 === aK ? void 0 : aK.style;
          var XK;
          if (KK && KK !== (null === (AK = this.precipitation) || void 0 === AK ? void 0 : AK.style)) null === (XK = this.precipitation) || void 0 === XK || XK.dispose(), this.precipitation = new FX.b(this.api, KK)
        }
        const VK = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = VK > this.strength ? Math.min(VK, this.strength + pK / 2e4) : Math.max(VK, this.strength - pK / 2e4);
        const rK = yX[this.shown];
        rK && this.precipitation.onAfterRender(KK, this.strength * rK.rate);
        const QK = (null === rK || void 0 === rK ? void 0 : rK.style) === ZX.b ? this.strength * rK.rate : 0;
        this.rain.set(.35 * QK, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * QK : 0, null)
      }
      dispose() {
        var KK;
        null === (KK = this.precipitation) || void 0 === KK || KK.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const TX = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      GX = {
        clear: TX,
        rain: {
          ...TX,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...TX,
          deliveryGold: 1.5
        },
        snow: {
          ...TX,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...TX,
          smugglerPrice: .75
        }
      },
      EX = {
        rain: {
          modifier: "Rain",
          icon: "cloud-rain",
          nameKey: "greenvilleGame:weatherRain",
          perkKey: "greenvilleGame:weatherPerkRain",
          perk: "farmGold"
        },
        storm: {
          modifier: "Storm",
          icon: "cloud-bolt",
          nameKey: "greenvilleGame:weatherStorm",
          perkKey: "greenvilleGame:weatherPerkStorm",
          perk: "deliveryGold"
        },
        snow: {
          modifier: "Snow",
          icon: "cloud-snow",
          nameKey: "greenvilleGame:weatherSnow",
          perkKey: "greenvilleGame:weatherPerkSnow",
          perk: "oreGold"
        },
        fog: {
          modifier: "Fog",
          icon: "cloud-fog",
          nameKey: "greenvilleGame:weatherFog",
          perkKey: "greenvilleGame:weatherPerkFog",
          perk: "smugglerPrice"
        }
      };

    function kX(KK) {
      let {
        controller: wK
      } = KK;
      (0, PK.i)(zX, null);
      const {
        t: iK
      } = (0, MK.C)(), pK = wK ? wK.getWeather() : "clear";
      if ("clear" === pK) return null;
      const {
        modifier: aK,
        icon: AK,
        nameKey: XK,
        perkKey: VK,
        perk: rK
      } = EX[pK], QK = iK(VK, {
        percent: Math.round(100 * Math.abs(GX[pK][rK] - 1))
      });
      return (0, qK.jsx)(tK.g, {
        placement: "statBars",
        children: (0, qK.jsxs)("div", {
          className: jK()("GreenvilleWeatherChip", aK),
          role: "img",
          "aria-label": `${iK(XK)}: ${QK}`,
          children: [(0, qK.jsx)(Iw.b, {
            name: AK,
            className: "GreenvilleWeatherChipIcon"
          }), (0, qK.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: QK
          })]
        })
      })
    }
    const lX = function(KK, wK, iK, pK) {
      let WK, {
        localPlayerId: sK
      } = pK;
      const jK = new mp((KK => {
          AK.m.OU(Sp, KK)
        })),
        tK = new vK((KK => {
          AK.m.OU(UK, KK)
        }), jK.holdFor),
        RK = {
          onGain: () => {
            WK.playSound(sK, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (KK, wK) => {
            WK.playSound(sK, "pickUp", .3, 1 + .5 * KK / Math.max(1, wK - 1))
          }
        },
        cK = [],
        PK = {
          open: KK => {
            for (const wK of cK) wK !== KK && wK.onMenuClosed();
            (0, rK.B)()
          },
          close: rK.k,
          dismiss: rK.l
        },
        uK = new Li((KK => {
          AK.m.OU(gi, KK)
        }), PK, ((KK, wK) => {
          WK.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: KK,
            greenvilleOreSellRequestId: wK
          })
        })),
        YK = new gw((KK => {
          AK.m.OU(Yw, KK)
        }), PK, ((KK, wK) => {
          WK.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: KK,
            greenvilleDemolitionPickRequestId: wK
          })
        })),
        qK = new Sw((KK => {
          AK.m.OU(yw, KK)
        }), PK, ((KK, wK) => {
          WK.sendMessageToServer("greenvilleGaragePick", {
            garageCar: KK,
            greenvilleGaragePickRequestId: wK
          })
        })),
        gK = new ia((KK => {
          AK.m.OU(Bp, KK)
        })),
        IK = new tp((KK => {
          AK.m.OU(sp, KK)
        }), (KK => {
          AK.m.OU(jp, KK)
        })),
        LK = new aA(function(KK) {
          return "profIsland" === KK ? CA : bA
        }(iK), (KK => {
          AK.m.OU(KA, KK)
        }), (KK => {
          AK.m.OU(wA, KK)
        }), (KK => {
          AK.m.OU(iA, KK)
        })),
        HK = new ha((KK => {
          AK.m.OU(La, KK)
        }), PK, LK);
      let hK = null,
        NK = null,
        bK = null,
        CK = null;
      const DK = new wi((KK => {
          AK.m.OU(Bw, KK)
        }), (KK => {
          AK.m.OU(Ki, KK)
        }), PK, (KK => {
          WK.sendMessageToServer("greenvilleLumberAction", KK)
        })),
        JK = new mi((KK => {
          AK.m.OU(yi, KK)
        }), (KK => {
          AK.m.OU(zi, KK)
        }), PK, (KK => {
          WK.sendMessageToServer("greenvilleFarmAction", KK)
        })),
        MK = new FA((KK => {
          AK.m.OU(eA, KK)
        }), PK, ((KK, wK, iK) => {
          WK.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: KK,
            smugglerSlot: wK,
            greenvilleSmuggleRequestId: iK
          })
        }), (() => {
          (0, XK.d)(WK, sK)
        }));
      cK.push(uK, YK, qK, DK, JK, MK, HK);
      let OK = null,
        dK = null,
        fK = null;
      return {
        onCreate: KK => {
          WK = KK, LK.start(KK), hK = new Ia(gK), NK = new ta(KK, gK), CK = iK ? null : new mX(KK, sK, (KK => {
            AK.m.OU(zX, KK)
          })), bK = new cX(new QK.c(ga, "greenvilleGame:marketDistance"), (KK => {
            AK.m.OU(UX, KK)
          }), (wK => {
            KK.sendMessageToServer("greenvilleTutorialAction", wK)
          }), jK.celebrate, LK), OK = (0, rK.R)((0, aK.createElement)(aK.Fragment, null, (0, aK.createElement)(XX, {
            controller: IK,
            nav: LK
          }), (0, aK.createElement)(lK, {
            controller: tK
          }), (0, aK.createElement)(kp, {
            controller: jK
          }), (0, aK.createElement)(Pa, {
            market: gK,
            markers: hK
          }), (0, aK.createElement)(oX, {
            controller: bK
          }), (0, aK.createElement)(YX, {
            controller: bK
          }), (0, aK.createElement)(Aa, {
            controller: gK
          }), (0, aK.createElement)(JX, {
            controller: bK
          }), (0, aK.createElement)(MA, {
            controller: IK
          }), (0, aK.createElement)(kX, {
            controller: CK
          }), (0, aK.createElement)(Fp, {
            controller: IK
          }, (0, aK.createElement)(DX), (0, aK.createElement)(NA, {
            controller: LK,
            onOpen: HK.open
          }), (0, aK.createElement)(Uw, {
            sounds: RK
          }), (0, aK.createElement)(vp, {
            controller: JK
          }), (0, aK.createElement)(Va, {
            controller: gK
          }), (0, aK.createElement)(qi, {
            controller: DK
          })), (0, aK.createElement)(dA, {
            controller: IK
          })), {
            content: (0, aK.createElement)(aK.Fragment, null, (0, aK.createElement)(Ci, {
              controller: uK
            }), (0, aK.createElement)(xw, {
              controller: YK
            }), (0, aK.createElement)(Gw, {
              controller: qK
            }), (0, aK.createElement)(Yi, {
              controller: DK
            }), (0, aK.createElement)(Wp, {
              controller: JK
            }), (0, aK.createElement)(EA, {
              controller: MK
            }), (0, aK.createElement)(LA, {
              controller: HK,
              nav: LK
            })),
            onClose: () => {
              for (const KK of cK) KK.onMenuClosed()
            }
          }), dK = (0, rK.M)(HK.open), fK = (0, VK.k)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: HK.open
          })
        },
        onClose: () => {
          var KK;
          OK(), dK(), fK(), LK.dispose(), jK.dispose(), tK.dispose(), uK.dropPresses(), YK.dropPresses(), qK.dropPresses(), hK.waypoints.dispose(), NK.dispose(), DK.dropPresses(), JK.dropPresses(), bK.dispose(), MK.dropPresses(), null === (KK = CK) || void 0 === KK || KK.dispose()
        },
        onAfterRender: (KK, wK) => {
          var iK;
          const pK = WK.getPositionView(sK);
          hK.frame(wK, pK), NK.frame(), bK.frame(wK, pK), LK.frame(wK, pK, WK.isLocalPlayerInVehicle()), null === (iK = CK) || void 0 === iK || iK.frame(wK.cameraPosition, LK.isInSewers())
        },
        onReceivedMessageFromServer: (KK, wK) => {
          "greenvilleBackpack" === KK ? tK.BU(wK) : "greenvilleOreBuyer" === KK ? uK.BU(wK) : "greenvilleLumberMill" === KK ? DK.BU(wK) : "greenvilleDemolition" === KK ? YK.BU(wK) : "greenvilleGarage" === KK ? qK.BU(wK) : "greenvilleFarmBoard" === KK ? JK.BU(wK) : "greenvilleSmuggler" === KK ? MK.BU(wK) : "greenvilleMarket" === KK ? gK.BU(wK) : "greenvilleHud" === KK ? IK.BU(wK) : "greenvilleLevelUp" === KK ? jK.BU(wK) : "greenvillePlots" === KK ? LK.BU(wK) : "greenvilleMapMarkers" === KK ? LK.receiveMarkers(wK) : "greenvilleTutorial" === KK ? bK.BU(wK) : "greenvilleWeather" === KK && CK.BU(wK)
        }
      }
    }
  },
  66010: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK,
      f: () => VK,
      j: () => aK
    });
    const pK = 1 / .6;

    function aK(KK, wK, iK) {
      return {
        at: KK,
        colours: [wK, iK],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const AK = {
      kind: "smokePuff"
    };

    function XK(KK) {
      const [
        [wK, iK, pK],
        [aK, AK, XK]
      ] = KK.colours, [VK, rK] = "number" === typeof KK.alpha ? [KK.alpha, KK.alpha] : KK.alpha, QK = {
        minColor: [wK, iK, pK, VK],
        maxColor: [aK, AK, XK, rK]
      }, WK = [{
        timeFraction: 0,
        ...QK
      }];
      return KK.hold && WK.push({
        timeFraction: KK.hold,
        ...QK
      }), WK.push({
        timeFraction: 1,
        minColor: [wK, iK, pK, 0],
        maxColor: [aK, AK, XK, 0]
      }), WK
    }
    class VK {
      constructor(KK, wK, iK) {
        this.style = KK, this.capacity = wK, this.half = iK, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(KK, wK, iK) {
        var pK;
        let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (iK === this.lastFrame) return !1;
        if (this.lastFrame = iK, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const AK = null !== (pK = this.particles) && void 0 !== pK ? pK : this.make(KK, wK, iK);
        return AK && (AK.moveTo(wK, this.half), AK.emit(aK)), !0
      }
      make(KK, wK, iK) {
        if (iK - this.failedFrame < this.retryFrames && iK >= this.failedFrame) return null;
        const aK = KK.createParticles(function(KK, wK) {
          var iK, aK;
          return {
            texture: null !== (iK = KK.texture) && void 0 !== iK ? iK : KK.soft ? AK : "square_particle",
            capacity: wK,
            minLifeTime: KK.life[0] / pK,
            maxLifeTime: KK.life[1] / pK,
            minEmitPower: KK.power[0] * pK,
            maxEmitPower: KK.power[1] * pK,
            minSize: KK.size[0],
            maxSize: KK.size[1],
            emitRate: 0,
            gravity: [0, KK.lift * pK * pK, 0],
            dir1: [-KK.spread, 1, -KK.spread],
            dir2: [KK.spread, 1, KK.spread],
            colorGradients: KK.ramp ? (aK = KK.ramp, aK.map((KK => {
              let {
                at: wK,
                colours: [
                  [iK, pK, aK],
                  [AK, XK, VK]
                ],
                alpha: rK
              } = KK;
              return {
                timeFraction: wK,
                minColor: [iK, pK, aK, rK],
                maxColor: [AK, XK, VK, rK]
              }
            }))) : XK(KK),
            blendMode: KK.blendMode,
            shrinkFrom: KK.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: wK,
          half: this.half
        });
        return aK.isLive() ? (this.retryFrames = 0, this.particles = aK, aK) : (aK.dispose(), this.failedFrame = iK, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var KK;
        null === (KK = this.particles) || void 0 === KK || KK.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66537: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(96);
    class aK {
      constructor(KK, wK) {
        this.api = KK, this.style = wK, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, pK.isMobile)() ? wK.touch : wK.desktop;
        const {
          half: iK,
          low: aK,
          high: AK
        } = wK.box;
        this.boxHalfExtents = [iK, (AK - aK) / 2, iK]
      }
      onAfterRender(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const iK = performance.now(),
          pK = 0 === this.lastMs ? 0 : Math.min(iK - this.lastMs, 250) / 1e3;
        this.lastMs = iK;
        const {
          half: aK,
          low: AK,
          high: XK
        } = this.style.box, VK = Math.hypot(KK[0] - this.last[0], KK[1] - this.last[1], KK[2] - this.last[2]) > aK;
        if (this.last[0] = KK[0], this.last[1] = KK[1], this.last[2] = KK[2], VK && this.dispose(), (VK || iK >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = iK + 250, this.roofed = this.hasRoof(KK)), !this.api.particlesEnabled()) return void this.dispose();
        const rK = this.tier.perS * wK;
        if (this.roofed || rK <= 0) return void(this.budget = 0);
        const QK = this.at;
        let WK;
        QK[0] = KK[0], QK[1] = KK[1] + (AK + XK) / 2, QK[2] = KK[2], this.system ? (this.budget = Math.min(this.budget + rK * pK, rK / 4), WK = Math.floor(this.budget), this.budget -= WK) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: QK,
          half: this.boxHalfExtents
        }), WK = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), WK > 0 && (this.system.moveTo(QK, this.boxHalfExtents), this.system.emit(WK))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var KK;
        null === (KK = this.system) || void 0 === KK || KK.dispose(), this.system = null
      }
      hasRoof(KK) {
        let [wK, iK, pK] = KK;
        const aK = Math.floor(wK),
          AK = Math.floor(pK);
        let XK = 0;
        for (let VK = Math.floor(iK) + 1; VK <= Math.floor(iK) + this.style.box.high; VK++)
          if (XK = this.api.isSolidToPlayerBlockId(this.api.getBlockId(aK, VK, AK)) ? XK + 1 : 0, XK >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66478: (KK, wK, iK) => {
    function pK(KK) {
      return document.querySelector(`.HotBar [data-inven-idx="${KK}"]`)
    }
    iK.d(wK, {
      b: () => pK
    })
  },
  66543: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK,
      c: () => rK
    });
    var pK = iK(4738),
      aK = iK(66010);

    function AK(KK, wK, iK, pK) {
      let [aK, AK, XK] = KK;
      return [{
        timeFraction: 0,
        minColor: [aK, AK, XK, 0]
      }, {
        timeFraction: iK,
        minColor: [aK, AK, XK, wK]
      }, {
        timeFraction: pK,
        minColor: [aK, AK, XK, wK]
      }, {
        timeFraction: 1,
        minColor: [aK, AK, XK, 0]
      }]
    }
    const XK = [8, 12],
      VK = .3,
      rK = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: XK[0] / aK.e,
          maxLifeTime: XK[1] / aK.e,
          minEmitPower: 1.1 * aK.e * .8,
          maxEmitPower: 1.1 * aK.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [VK, -1, VK],
          colorGradients: AK([245, 250, 255], .9, .12, .85),
          blendMode: pK.d.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      QK = [.9, 1.2],
      WK = [.04, .1],
      UK = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: QK[0] / aK.e,
          maxLifeTime: QK[1] / aK.e,
          minEmitPower: 14 * aK.e * .9,
          maxEmitPower: 14 * aK.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [WK[0], -1, WK[0]],
          dir2: [WK[1], -1, WK[1]],
          colorGradients: AK([190, 210, 235], .6, .08, .9),
          blendMode: pK.d.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66206: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      i: () => VK,
      m: () => XK
    });
    var pK = iK(1146);
    const aK = "(max-height: 420px), (max-width: 650px)";

    function AK() {
      return (0, pK.d)(aK)
    }

    function XK(KK) {
      return (0, pK.g)(aK, KK)
    }

    function VK() {
      return (0, pK.f)(aK)
    }
  },
  66215: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      f: () => AK
    });
    const pK = new WeakMap;

    function aK(KK) {
      let wK = pK.get(KK);
      return wK || (wK = {
        hidden: KK.hidden,
        x: NaN,
        y: NaN
      }, pK.set(KK, wK)), wK
    }

    function AK(KK, wK) {
      const iK = aK(KK);
      iK.hidden !== wK && (iK.hidden = wK, KK.hidden = wK)
    }

    function XK(KK, wK, iK) {
      const pK = aK(KK);
      pK.x === wK && pK.y === iK || (pK.x = wK, pK.y = iK, KK.style.translate = `${wK}vw ${iK}vh`)
    }
  },
  43733: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      e: () => XK
    });
    var pK = iK(10591);
    const aK = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      AK = [150, 150, 150],
      XK = -2147483648;
    class VK {
      constructor(KK) {
        this.averages = KK, this.byId = new Map
      }
      get(KK) {
        var wK, iK, XK, VK, rK;
        const QK = this.byId.get(KK);
        if (void 0 !== QK) return QK;
        const WK = null !== (wK = null === (iK = pK.k[KK]) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : "",
          UK = WK.split("|")[0],
          vK = null !== (XK = this.averages[WK]) && void 0 !== XK ? XK : this.averages[UK],
          sK = null !== (VK = null !== (rK = null === vK || void 0 === vK ? void 0 : vK[0]) && void 0 !== rK ? rK : aK[UK]) && void 0 !== VK ? VK : 0 === (null === vK || void 0 === vK ? void 0 : vK.length) ? null : AK;
        return this.byId.set(KK, sK), sK
      }
      getDrawnIds() {
        const KK = new Uint8Array(65536);
        for (let wK = 1; wK < 65536; wK++) void 0 !== pK.k[wK] && null !== this.get(wK) && (KK[wK] = 1);
        return KK
      }
      drawPixel(KK, wK, iK, pK, aK, AK) {
        const VK = function(KK, wK, iK) {
            const pK = KK - wK + (KK - iK);
            return Math.max(.65, Math.min(1.2, .97 + .055 * pK))
          }(pK, aK === XK ? pK : aK, AK === XK ? pK : AK),
          rK = this.get(iK);
        KK[wK] = rK[0] * VK, KK[wK + 1] = rK[1] * VK, KK[wK + 2] = rK[2] * VK, KK[wK + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);