export const id = 22;
export const ids = [22];
export const modules = {
  43119: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      d: () => wC,
      h: () => cC
    });
    var IC = zC(81);

    function wC(CC) {
      return yC(CC, kC)
    }

    function cC(CC) {
      return yC(CC, GC)
    }

    function gC(CC) {
      return `${Math.floor(CC/60)}:${String(CC%60).padStart(2,"0")}`
    }

    function yC(CC, FC) {
      const [, zC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        if (0 === CC) return;
        const IC = window.setInterval((() => {
          const IC = FC(CC);
          zC((FC => (null === FC || void 0 === FC ? void 0 : FC.endsAt) === CC && FC.value === IC ? FC : {
            endsAt: CC,
            value: IC
          }))
        }), 250);
        return () => {
          window.clearInterval(IC)
        }
      }), [CC, FC]), FC(CC)
    }

    function kC(CC) {
      return (CC - performance.now()) / 1e3
    }

    function GC(CC) {
      return Math.max(0, Math.ceil(kC(CC)))
    }
  },
  43151: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    const IC = [{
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

    function wC(CC, FC, zC) {
      const wC = Math.abs(CC - FC),
        cC = Date.now() - zC;
      for (const gC of IC)
        if (CC < gC.maxDist) return wC >= gC.hardUpdateDist || cC > gC.timeBetweenSoftChecks && wC >= gC.softUpdateDist;
      return !1
    }
  },
  44045: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(44053);
    async function wC() {
      const {
        averageColors: CC
      } = await zC.e(9).then((() => zC(40297)));
      return new IC.d(CC)
    }
  },
  66365: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC
    });
    var IC = zC(43151),
      wC = zC(1598),
      cC = zC(1623),
      gC = zC(66143),
      yC = zC(66367);
    class kC {
      constructor(CC, FC) {
        var zC;
        this.classes = CC, this.distanceKey = FC, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.zi = !1, this.KU = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.KU), null === (zC = window.visualViewport) || void 0 === zC || zC.addEventListener("resize", this.KU)
      }
      bindMarker(CC) {
        const FC = this.refs.get(CC);
        if (FC) return FC;
        const zC = FC => {
          var IC;
          null === (IC = this.markers.get(CC)) || void 0 === IC || IC.stopObserving(), this.markers.delete(CC), FC && !this.zi ? (this.markers.set(CC, this.mount(FC)), this.refs.set(CC, zC)) : this.refs.delete(CC)
        };
        return this.refs.set(CC, zC), zC
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(CC) {
        this.render = CC
      }
      update(CC, FC, zC, IC, wC) {
        const cC = this.markers.get(CC);
        cC && (cC.target ??= [0, 0, 0], cC.target[0] = FC, cC.target[1] = zC, cC.target[2] = IC, this.place(cC), this.Kz(cC, wC && Math.hypot(FC - wC[0], zC - wC[1], IC - wC[2])))
      }
      toggleClass(CC, FC, zC) {
        var IC;
        null === (IC = this.markers.get(CC)) || void 0 === IC || IC.root.classList.toggle(FC, zC)
      }
      dispose() {
        var CC;
        this.zi = !0, window.removeEventListener("resize", this.KU), null === (CC = window.visualViewport) || void 0 === CC || CC.removeEventListener("resize", this.KU);
        for (const FC of this.markers.values()) FC.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(CC) {
        const {
          render: FC,
          viewport: zC
        } = this;
        if (!FC || !CC.target) return;
        const IC = (50 - FC.screenBandPct.y) / 100 * zC.height,
          wC = {
            x: CC.halfSize.width + 8,
            top: CC.halfSize.height + 8,
            bottom: CC.halfSize.height + CC.labelsBelow + IC
          },
          cC = FC.projectWorldPosToViewport(CC.target),
          kC = null !== cC && void 0 !== cC ? cC : FC.projectWorldPosToScreenPos(CC.target),
          GC = (0, yC.c)({
            x: kC.x,
            y: kC.y,
            text: cC
          }, wC, zC);
        (0, gC.b)(CC.root, Math.round(100 * GC.x) / 100, Math.round(100 * GC.y) / 100)
      }
      Kz(CC, FC) {
        if (null === FC) return void(null !== CC.metres && (CC.metres = null, CC.distance.textContent = ""));
        const zC = Date.now();
        (null === CC.metres || (0, IC.c)(FC, CC.metres, CC.metresShownAt)) && (CC.metres = Math.round(FC), CC.metresShownAt = zC, CC.distance.textContent = (0, wC.x)(cC.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(CC.metres)
        }))
      }
      mount(CC) {
        const FC = {
            root: CC,
            distance: CC.querySelector(`.${this.classes.distance}`),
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
          zC = CC.querySelector(`.${this.classes.labels}`),
          IC = new ResizeObserver((() => {
            FC.halfSize = {
              width: Math.max(CC.offsetWidth, zC.offsetWidth) / 2,
              height: CC.offsetHeight / 2
            }, FC.labelsBelow = zC.offsetTop + zC.offsetHeight - CC.offsetHeight, this.place(FC)
          }));
        return IC.observe(CC, {
          box: "border-box"
        }), IC.observe(zC, {
          box: "border-box"
        }), FC.stopObserving = () => {
          IC.disconnect()
        }, FC
      }
    }
  },
  65940: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      f: () => gC,
      h: () => yC,
      l: () => GC,
      o: () => pC,
      s: () => nC,
      u: () => vC
    });
    const IC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      wC = [0, 1, 2, 0, 2, 3],
      cC = [4, 5];

    function gC(CC, FC, zC, IC, wC) {
      for (let gC = 0; gC < 6; gC++) cC.includes(gC) === wC && MC(CC, FC, zC, IC, gC)
    }

    function yC(CC, FC, zC, IC) {
      for (let wC = 0; wC < 6; wC++) MC(CC, FC, zC, IC, wC)
    }

    function kC(CC, FC, zC, IC, wC) {
      for (let cC = 0; cC < 3; cC++) {
        const [gC, kC] = [(cC + 1) % 3, (cC + 2) % 3];
        for (const GC of [-1, 1])
          for (const vC of [-1, 1]) {
            const pC = [zC[0], zC[1], zC[2]];
            pC[gC] += GC * IC[gC] / 2, pC[kC] += vC * IC[kC] / 2;
            const nC = [wC, wC, wC];
            nC[cC] = IC[cC] + wC, yC(CC, FC, pC, nC)
          }
      }
    }

    function GC(CC, FC, zC, cC, gC) {
      for (let yC = 0; yC < 6; yC++)
        for (const kC of [0, 1]) {
          const [GC, vC, pC] = [kC + 2, kC + 1, (kC + 3) % 4], nC = CC.length / 3;
          for (const [FC, wC] of [
              [kC, vC],
              [GC, vC],
              [GC, pC],
              [kC, pC]
            ])
            for (let kC = 0; kC < 3; kC++) {
              const GC = IC[3 * (4 * yC + FC) + kC],
                vC = IC[3 * (4 * yC + wC) + kC];
              CC.push((GC + (vC - GC) * gC) * cC / 2 + zC[kC])
            }
          for (const CC of wC) FC.push(nC + CC)
        }
    }

    function vC(CC, FC, zC) {
      const IC = [FC[0] - CC[0], FC[1] - CC[1], FC[2] - CC[2]],
        wC = [(CC[0] + FC[0]) / 2, (CC[1] + FC[1]) / 2, (CC[2] + FC[2]) / 2],
        cC = [];
      for (let gC = 0; gC < 3; gC++) {
        const yC = (gC + 1) % 3,
          kC = (gC + 2) % 3;
        for (const GC of [CC[yC], FC[yC]])
          for (const vC of [CC[kC], FC[kC]]) {
            const CC = [0, 0, 0],
              FC = [zC, zC, zC];
            CC[gC] = wC[gC], FC[gC] = IC[gC] + zC, CC[yC] = GC, CC[kC] = vC, cC.push([CC, FC])
          }
      }
      return cC
    }

    function pC(CC, FC, zC) {
      const IC = FC[0][0],
        wC = [],
        cC = [];
      for (const [gC, kC] of FC) yC(wC, cC, [gC[0] - IC[0], gC[1] - IC[1], gC[2] - IC[2]], kC);
      return CC.createGameMesh({
        positions: wC,
        indices: cC
      }, zC, IC)
    }

    function nC(CC, FC, zC, IC) {
      const wC = [],
        cC = [];
      for (const [gC, kC, GC, vC, pC, nC] of FC) yC(wC, cC, [vC + .5, pC + .5, nC + .5], [gC, kC, GC]);
      return CC.createGameMesh({
        positions: wC,
        indices: cC
      }, zC, IC)
    }

    function MC(CC, FC, zC, cC, gC) {
      let [yC, kC, GC] = zC, [vC, pC, nC] = cC;
      const MC = CC.length / 3;
      for (let wC = 4 * gC; wC < 4 * gC + 4; wC++) CC.push(IC[3 * wC] * vC / 2 + yC, IC[3 * wC + 1] * pC / 2 + kC, IC[3 * wC + 2] * nC / 2 + GC);
      for (const IC of wC) FC.push(MC + IC)
    }
  },
  66124: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      h: () => yC
    });
    var IC = zC(169),
      wC = zC(40069),
      cC = zC(7106);

    function gC(CC) {
      const FC = (0, cC.e)(CC);
      return (0, IC.Bb)(CC, void 0 === FC ? void 0 : (0, wC.displayNameOf)(FC))
    }

    function yC(CC, FC) {
      return CC(gC(FC))
    }
  },
  66377: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => ay
    });
    const IC = ["market", "demolition", "mining", "woodcutting", "farming"];
    var wC = zC(81),
      cC = zC(37),
      gC = zC(66385),
      yC = zC(5138),
      kC = zC(5129),
      GC = zC(66365),
      vC = zC(3872);
    const pC = "greenvilleBackpackView";
    class nC {
      constructor(CC, FC) {
        this.sp = CC, this.onCentredBurst = FC, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Mn(CC) {
        if ("hide" === CC[0]) this.view = null;
        else if ("show" === CC[0]) {
          var FC, zC;
          const [, IC, wC, cC, gC] = CC;
          this.view = {
            bag: IC,
            capacity: wC,
            shardsPerItem: cC,
            pile: gC.flatMap((CC => {
              let [FC, zC] = CC;
              return Array(zC).fill(FC)
            })),
            total: gC.reduce(((CC, FC) => {
              let [, zC] = FC;
              return CC + zC
            }), 0),
            contents: gC,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (FC = null === (zC = this.view) || void 0 === zC ? void 0 : zC.unload) && void 0 !== FC ? FC : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${CC[0]} with no backpack shown`);
          if ("unload" === CC[0]) {
            const FC = this.view.total >= this.view.capacity && !(0, vC.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: CC[1],
                bursting: FC
              }
            }, FC && this.startBurst()
          } else {
            var IC, wC;
            const FC = CC[1],
              zC = this.view.contents.find((CC => {
                let [zC] = CC;
                return zC === FC
              })),
              cC = this.view.contents.filter((CC => {
                let [zC] = CC;
                return zC !== FC
              })),
              gC = null !== (IC = null === zC || void 0 === zC ? void 0 : zC[1]) && void 0 !== IC ? IC : 0,
              yC = null !== (wC = null === zC || void 0 === zC ? void 0 : zC[2]) && void 0 !== wC ? wC : 0;
            "shard" === CC[0] ? this.view = {
              ...this.view,
              contents: [...cC, [FC, gC, yC + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...cC, [FC, gC + 1, 0]],
              pile: [...this.view.pile, FC],
              arrival: {
                item: FC,
                token: ++this.arrivalToken,
                fromShards: yC > 0
              }
            }
          }
        }
        this.sp(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var CC;
          this.burstTimer = null;
          const FC = null === (CC = this.view) || void 0 === CC ? void 0 : CC.unload;
          FC && (this.view = {
            ...this.view,
            unload: {
              ...FC,
              bursting: !1
            }
          }, this.sp(this.view))
        }), 900)
      }
    }
    var MC = zC(1420),
      NC = zC.n(MC),
      iC = zC(43102),
      tC = zC(2925),
      JC = zC(6279),
      fC = zC(1981);
    const UC = zC.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const SC = zC.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var PC = zC(1449);
    const WC = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPQAAAF1CAYAAADftMc3AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAgAElEQVR42u3dCZgsV1k38Pk+c++dXqd79n1funt6uqd79qVn37e75M7dl5CEkIQsJCRAEiAJBAUUWURRfCAIRlBABP2QRUBQZBFBPhBBBZVFg5oQboCEkHuP76nu6qmuPrVX9VTVOfU8/yeQyZ1770z95j116pz3lJXt4zV0zdJAGbvYxS7nX0MXF25KnZ5BkJ9APpE+M/uq9PnZ7cT5yVr21WEXuxxyzc3NXZW+sPi2HGZiBk9nvpk6O/eOoTOzNw1fmEmxrxq72GXDK33N3DiA/aocZok8mTo9+/H02bmHIFup3UwN+2qyi137eA1fWLhFB2Rihi7M4/wjDNMfTp+be97gmblB9hVmF7tKcHXfun4I8L3DZMykXBq6OPex1JmZVw6em98cOj1Xzb767GKXmVX54vxU+vTM10qAmZyL8/8weGb27VDJb0idnE+y7wi72KXzGjo3d/vwxQUkTkkgSyR1ZvYJwP3R5MnMg4MnZjb6dycqzfr77kRDM+vdZYfYd55d7oJ8w7Y3fX7+nSTMeoCbiFkqX0+emH7b4InMc9OnMwnNkPuqG7di4Q9tRcMIZzsa/vxGpPKNG5Hw6c2eik52R7DLsVfq4sIMIP2GWsxyyM2CrICZlB/Bc/hHBk/NPJA6ObU+cGY6LPX33YqEtzej4f/gMRMTC39vKxZ632ak8q7NWDizGys7yO4UdjlgiD1/p1HI+VyzWJASQZZM+vTs1wZPZn4Xcn3i5Fwc/303Y5UPykKWz+c2o5Wvhx8Gp1b6KjrY3cMu21xT104Fhs7PP2IVZqmUCjNU64IM706gpdHWZwxgLggMzdFGNPzdzUjovfBD4oVQ0afn5squYncWu0p+JU9MzQOeb5USshrgVmGe3Eyh9YEa8yBL58pGX+grSz2hr7C7jF0luWD4ebdUdSw1ZlLMxjw714dMrcoKmekM/nykyf8edqexy1rIR+ZCqZOZ92h9ni0lZmPICyGPHB+HIXYL2gRk4liBeb2v8qmJtgBKNfoQA80ua2exT0wvAc5/MWPmuZSQ1QMvxDy1OYjW4zVEzFqBq6nKy72hHw83+znMDDS7rH1ePjXzYrNeI9kBs9QzOI95DobYaiErIVeDebY7hIYA8+CZmTfDD5fzGPRwe8WH2Z3HLlOv0aOLVbDo4r1uxSz+842dnETLEkNsPVGCvBatRJPtgSzmUxkusFecz39CPgCNIF4yeHrmPjxCiu3O+dldyS5dF6z4WoVXUv8KcXVV5jO9BbPY/dUlgYyzFKlEIy2SmInB+8Rhh9mXk6cybwHkFwdOT0TYncouZczn5u/lIMulxJj5m14YszAvLETQkf7KkmGe7QppgpwHDavoYE+4KPM/TJ+Z+xB8nntTZzOLifMrPnYHs4u7cAsgqAB/rIhZJXArMUtF0xD7xCRaH2/lMJNi+hA7JjvE1gk6G+HXIHUq83fpszO/CfMBF5IXpnvZnU3jK6nzMxsA87u6MIti5tBYC2Y54GLMma1BdDhRLYlZC3I1VXkxWqV5iK0WtPLXYfpR+OcHB89m7oEtrQtDNwx52R1f5ua12LMvMwOymZiNQi4I16tsL4vzfZohS0XVQpGuCg7y0IWFbC7qixi0ka8JbCP9Ej+rPnbNcg9T4IaqfCIzBUs4vwjDbHdiFkEeOTaG1sZaTMO8HSNnbxa7Ck20Bwsxk752OkCb9TUizaoPX7M0N7E74WFCHHZFj00cjawPIS6bw0/Ej078CPYHcwstnDrElsI8vZZEh+NVlkIWZiVWhUZbA8qYpSID2gLMxKQvLnxx+OLSb4xcWDyXvm6um4lxEmhRoutDT/cfHn0scXzyKdgfjKSquGmQRQALYhDz3GwPQKzKxXrMc7mFIrogywGHZ/9SQJbJDyB/PHTNwotHnrM8O3fNXDlT5BDQRORQxQeOjj+RODEFUGZLg1kLcPEQ+ygMsUdbBJilYg7mjXg1zGIHzcd8fj6/9j3/eXMpIeai0UIuXxg6O/umobMzZ4ZOLnQxVQ4CLUxsewQHqvgYVPGpp7lh+oUF6zGrzNRaAh0ZqFaBWRm4mqq8DAtFhpp81mGWAK0FuAWYSfl+6tTM+9PnZu+G12Yzsd1d1qXFQaCLEj88+kT82PgTyRPwPhSG6aWGzA2xZ7p1Qi4OdBbhIocZtjtyGyryeE5mzMesEjQxFxdKhVniNJSZz6fOzr4xdW729MiZad291rYilSuwPv47W9HKv1iPhh9ahzZQK11+dnySlaCLsjP2FFfFd6e5Kg7tfS2DPHJ0FK2rGmJrw0wKhoyXik60BoowS0U3ZCOgDcyqG4Us0/zxe7C0+H1wSMJd6VOzGXgvfkDpXt2MVd0r07vtH6E548MbfeEb12OhFANtJWhRIhvDKLo18kRsZ/SJgWOT8D502hTM06sD6Ei82nLIfBb7wtwQm8N8UhmzFuBy+8cNY9Ywq242Zpklwlcgn4PVba9PnZk7NXhqrp2/R9e7/TXb0cr3a9x7fmkrGvr4RrTylfD6cGu7N1DNQFsIuiibI0/FtkYf6z8y/nOYVYebXRvmhZketAMVUxgrMWc6gnuQTY5SdxfTISsA37eDEi7Mf3d6M/mZzXjVj0zpFBMNfwOG7G/fiIWft9UfSjLQVoImBap4NFfFEyeniJAnVuJoNd1UhJkUMzCvwucZb/EXYOZvQKOQVXV7UQPaimd3Awcl6G3LPLsUs7rt0483IqGPQQfWV8x3B193NBKoYqCtBF1UxYd/Ft0ceSx+dPyZxC4Ah3fjmWQDNyE11xtGCzDLvNqbhacGuBC5qiE2nsVu9hExGwWtZedafsa6xJhLdVDCyOkMWp5oL1kPt/VI6JmptsBjrEKXGvTGUFEmEg2/wKDFme0Jobm+KrTSl/2myaEu2GghM8ROw/MyXlzDR7zDzGrMYtAFsWpWXedBCXoxT+0MobVEreHeberbPoWfGMGvGZt832OgbQB6fKABkUCTUlDFIwTMhHBD7FZ/AWYpCPzHrYAsC9rKWXUT2jKr/bvNLUUN927TgnmuK/gU37+NgXYgaHEysDxzDmAvAfC13lDRjbMA/x4vElGDWQiaFDMwE0FbPategoMSRk9No6XxNsO921QPsbm2T9nVfAy0m0B3FGemNws5A00IMGQ88aYGsxJouaG6LtClmlW3uL/69OFh7vCCUnWKWY7iDTP+/Ay+eJ84vF25PX1yaty5oA+PMtCiTHdWZKtyDrTaIasqyAZbOnGgTYK83wclzMMsdqmaMXJDbH7DjOD9utI+8fTZ2demzs1fnTg71+wY0P07o0gcqkHzE2AQPKtuBmizWjqZVZ3386CEsTMwi21wiK0FMx5iT/EbZkQLZhTXvRd+T74NhzL+wdCZ2dvgf485CrQa4DSAxr9HbGv4Sfz7ww6zyyn8jT4/pwm0mZ1gzABtSjtmvUNsmMXeTtYZ7t2meogNcySjLX7JFXCKm1jkvydPD5+b/zRU8dekz8wcS51abnQMaFJoAU34YXaZ/zPB8AxBx00iaCtaOgmf6Usxq25m48cFmMU22rtNU2dVwhBbCXTRf6P9+/UvkN9Pnc7cmtzNjDoKNGy4KAhFoItHK5sjl7gqfnzqEu74Aj+1LWnpRAJt5ay6GZjHTk+jtYk2w40lVA+xoVPMVK6zqtJadcWtpTq+Z6IGjk8NnZ37FGwnfXXy1PTRoXOZBseAJoUW0BxqPGoRPJ6oHapraeukFrRZs+pGMWdgiL2TrLWs7VPR4QXwvIzbPnFAVaxVV9wnbgyzVP4J8i4Y3d2SOjU37CjQJOC0gJYaqsePTVwSDtW1tHTSAnq/D0pYWIxa3oyxoO1Tj+jwAhULaRS3jZoLWSo/g3wyeXr6V2A0dXhkd67eMaDFoQy05FA9uTt1BS+XVNPdxRTMFh6UMA5rsddhLXapMG/2V+VnsQuG0CpWxSluIbUes1QX12/BcUfvHDw78/z0mekhx4DWhtx9oIveGuyMXI4fHn984OrJJ/E3Nn1+QTPo/eyvPr2dRjuJWsO92zR1Vm0JkGeqVayK0/I1KCFmUn4Cj22fgMm2X06dm9mJn16scwxoaeAUgCZ2fBm9FD8y/hjXCOIk3viQsR3k7BA7Yrh3mxbMs7nDCyRfPalY3qr3a8H9sC0dZomGmJlvQs+234MFMDfF1tO3OAY0aYJNsNuqcOmmG0GLJhTx7wHft8vxIxOPWz2rrmqIDWux18fbTGv7pNhZFf6borZPCqClFsbompiU+T1LAlkQ3AykezH5496l9FsdDZrPZLJBEqYScieDFkY4qx4/Cr3bTJxVV5zF3k7BELvG0rZPQsx4FluuKpM2rsgtW9X82lAjOCsx92+Poo5M7OftU1HUNZ94LTWgpYC7DTRpVh1+zeNGZtVlh9gLkZI0Y+TDd1ZVe9iAmmWsakGbes6aCelbTT2NIfOhGrRSeND45nE4aOKsevzI2GNqZ9VJmTg1hVbHWg33blOLeQ0mvsbbAnnMRkEXRO1yWzNOK9HRR508xB74sRAzA60CNL9P1m2gtc6qizMDs9jbcD6Y0d5taqvyEn94AWmTigmglfaJW41ZC/J++H51TseeEWMuAN27lj7K3ywMNIWgFWbV8TCdxzw33o5m++A5FrLeF0LQWldz7zZNQ+yu7DZWyV1nJoKW2ie+H5hJ6VtNP0WCLAtaHAbal0VEG2jxfbA9+mz/9thjI5m+p4vaOsHqrHno3baKe7dFQ6pwy/Vu44fYE23ZBhPwWoa4AMZK0Fp/cFgJGTfCxLPY7VMxZBi0InJKQKvdJ+5W0HyGJ7sVXwXid8PCKr4laNCouCVS2FkVIPORWtVmBWg9IwGrMMMoCWax+5/JYrYIdAFuCkHL7RNnoCWQ94TRfKQKOmyGOORSoGf4yUgBZjnQOOL/1ghovUN7K0D3rQ//bA8yA10y0AX7w7dGuDDQCu/8ocXTbG8ld5TQKiBfhao8keusKgYqB5r038r+OgnQsuBNfNWkeoi9wA+xGWhbgLaypZMrQIuCO4pgzHjiTQ1Mqf9O1Q8C0edRrOAWvksmDrGnY78gY7Yx6L61NHWgzWrp5EbQIznQeFZdDqbw9ZkR0Fp6hpdqoUhkLf1TacgOAC0ObaD1tnRyM2j+jQJePFGAm7AARi/oov7gCttIrYYM7/9RD8xid870I1eBVoPc7aDVdntxM2jh9z+ynn5aagGMHtDEhv8a9oibjRn/vTpn489izFSAFof0Z5gC0AvwqsSNoKW2ktICWu77DgcWPpXEBxaeziiClj3BQ2PTB7lZdY1rsX/KQzYDdM/SoPNA98FNKA4PWhy3guYqd+73KcWsul1BF1TyjaEn1A7VjYBWMypQHGIfm+AWiogxGwGNf61rQE8myKCNIHca6FIdlGBX0OLwQ3V+n7jcWnW1oNVgVkLObXec6b9MwqwXNP9rqQStFrgbQFtxUIJTQMv9On6fOL9WXQm0EcjCwBD7J1KQ9YAW/1oGGi9R7CwODxqfGYzjFtBmHJTgBtDiKO0TNwo5ibc7zsUvkRDqBU36tQy0BGgcvMuHBtBaD0pwI2ilfeJGMOOvcftk9IocRK2gpX5tHjTeDy2+QRhoOkErvfsfnurW1bvNCaCl9onj5/HY9uhjambVRUPsJ6Wed/WAhtdbsr9WHrRK4DSAxr8HzaCFGZnq0dW7zZGgZX4fPKsO1fxHRbPqkMTuJOqazQ6xzQLNYTYVtARyWkCr3StOO2g54G4CTZpVh+/DY3D08C/k3hXrAZ3HbDnoLbpBk4Az0PridNB8epaTT5kFugAyA1160Nw3fzXNxeqWTm4DPQxfZ/4VIQMtgZmB3n/Qmts6MdDUg5bEbGvQQpSUgTajpZNbQUv9sKcCtBxkLaDjW8Nz0cPj98V2xj4Y2xr9fslBi0MZaD1vDdwMGl4RcaEKtBrMakGLr8TuaEf/zvhF2MXzFgD+pSh0fCwpaDngDDQ1oIUhvRt3DWi1mPWCLrruv///JrZHFwD5S+Em+FP4S/6gpKAVMsGBDuXiftDczcP/PpSC5v87R4PWAlkFaHj3/Vrdh8TPbw4M7a53/+32ZgRNbQ/CF3jUJqBJcS/oUs2q2xU0KY4ArQezBOh8gwO9oF++Urn84Frltx9crUJ87l+tRjdvtKATm71oeXsADe0M2Qi0NHC3gbZqVt1JoJWG6vsOWi9mAuiCjiV6QD+4UnWPELJc7lqrR8/Z7ETbW1E0tTNoI9B7yeAVTLhvtCTogONBm3lQgtNBEzvAmAi6dzn5tCTmWYOYRaCLWhBpAf3AXKD6/pWq971irRrhqEVdUMXXcBVvRSe2etDCRj8aXB+0DWhxsqADrgRtZC0+A62wBHQlKYPZHNCSPcXUgr5/tXINEP8bj1kqalA/tF5dkBetQxXf6ECbGxE0uTFgG9DTnUEGmhLQSvvEjYLew2wctGyTQDWgYYh9nxJktcDFmEl5cL0GPR+exXc3urNVfGOQgbYR6FEAbWbvNruClvp9tIAuhGwcdPtkRD/oexdr62CI/QG9mMV51Xo2D+nI3VDFr1nPVvGJ9cT+gFa5T5xG0GYAdwpopVl1HjQZc79+yHz0gL5/uWYDEH7PTMhS0QP8AajieEZ9dx0/i8fQVClBK+wTZ6D1IXcyaGGiK4MymPuNYdYD+s7Z8CfvWaxEL1+1HrNZyK9OhPcPtCjRzWEGWsU7fxJo/FaBgZbBrAf0LVMVn7thPIRwbpwIXbojE37sxfOVV166VFUSzOLAsN9xoHGsbOnkBtDijLcy0LKQzQAtznPHQ5dvngw9/sLZ8JP3LlVyi0msgsxjlorjQJvY0omBdi9oWcxmgyblxomKSy/IVfGXL1dZDlkqL1uuRrdPV6GLI2F0NB5CS902B22gpRMDzUBbBrqwglfgPHvrdOjxu+bCT94Hw/QH16zHTMp9MIK4LRNG1wDwXajg6xFtoDMC0DglAb3FQIv3QzPQ+w+6KM/LPYu/ZKGSw1YKzKTcNV8JI4owOpsOocOxEFrsllkpJgC9k65BV2/2oPmtATS4nXsnzUCXBLTcUcMM9D6BLk7w2Vugir9oNlvFX7ZsLWS5wGgCXRwOoWMDFWi5t6IAdKY9gG6GHwDiBTJ3rjWg87BGfWMzisZhp1keSKlAwyMA//uUYlbdrqBJlZxq0PP7BppUxSsu3TEDyOez0EqBmZR7FqvQzZNhtNNfgV66rG6N+ktXa9Dz1lvRcajiC1wVH8Z9m0sG2upZdSeALt4HzUDvK2hxbhgP/uL2TOixu+bDP7kHhupyVdwszC+Hz0WK1k0o98J7/FuW6tGp1Xa0utaHRmGNOgauBrlpoC06KMEpoOV+HQO9D6BJuXEyiO6YDaEXLVSahlgJs1bgGDMpdy9Vo+estKDDq3CUzHo/SsAadRJwy0CbdFACA20A9AwDLZubJ0Lo+VMhdPtMCMGsOsIr3KyErIRcCrNUnr9cj06vdqAVqOIjsEYdA8c4SwZ6i4EWNj2wDLSGtkNUg74JQItzy2QFN9H1wrlK9OKFcEkwkz63VtxcVmrQc9da0LGNHjS7EUeJzTQR+H6CHuFAh1wJWupRxBDoGQbaEOiiTO5V8bvnKvNV3ErMUpHDLDU/cNtqIzqz1olWYRPK6GayCPL+gdbWu83JoOUm3WRBz5gIWgYyXaAJuQF+7QsAOD+jXgrMcsC1zObfu1qLngsz6kc3etHsZhwlt4ZsBFoeuF7Qwwsx24GWAs6BNtBMXy/m9unYD3rmk8eoBH3dWEVBrofcNoOH6WGEF7+8dKXaUsh8iG2adLx/v22tEZ1d70RrG1E0tpWyEejiVXnaV4pJT97ZCXQ+CwPmglaBuWOm/2ORxUgVcS/09WNB6kCTgqv4HTN7M+qlwKwH+AOE3LMCVXytFR2DDqxz8F48uTVsG9Di7IHOrsoTAlJ6veZq0GqqMmRqou1p2ZZDGDRsm0Ti0AaaVMXx1+E2mHCDd+PcUNlqzErIH9AQropvdKG1TXgWF1Tx/QbNRwh6ZCmq6n25Ei6pobrtQauA3DvVh1aH69DpVODHukCrAe5m0Dh4cq0g02Hun3fMhhVn1M2ALFW5H9CRe1fq4Fm8DR3b6kNz2wmU3BmxDWi1C2DUnJjhONAqMA9OdqGrByvQycGAeaBJkYL3yTd60Ntu96P7doLuAi3KzQCcq+IZmFEXVXErIGsdiosj/ty3rzehs5tdaH27H43upPcPtMoFMGqOv3Eb6OnxFg4yH0tBiwG88kQAfecDh9CVLx/I50efPIC+/HA5ev/9XvRrF/zo5ox7QJNyKyDH2zhfBMBfahC2kY0rcpAlV72tQRXf4Kt4EiUPj+wP6C11oNUO1Z0Ium+qF62O1BZgLinol2wH0fc/egD9118cRE9//mABanG+Deg/8XoP+t3b/Oje7aCrQHOZ3Mstk9mh+p25lW1q14qbtbVUax91cc5O1NgStJahutNApwRD7H0DjfP377kK/f0fZvPNP7kKfe8jV6EfAPInPn1AFvjjnzyIvvT2cvS+l3vRq8/60U1T7gFNCl7ZditXxeGV2XKlJZDFmPUelHD9eNg2oLmlshtDkkfsugH09HgzEfK+gxbn6++9Cn3nz65C3/9Irop/obiKP/O3e/mn9x5Cf/4aL/rtm/3ons2gq0CTcvNUOL8+/eXL1kJWixz3b7thotI2oMdhiC13ZrbaWXyzQONZ9eGJTlNARyZ70RoMsXeTAWeAJuVbUMW/C1X8e39+AD32qULQ4vzw4wfRX7/1IHr/Ax5XghYHGkIg2E6KtO4XN/ughHu5/eJV6Fy6Eu3E9hd0Ecx9BD07046OJ+DvMNYujTmjDnR6shMdHwxymB0Nms/f/UE2+H//8wevQv/+4QPoPz96EP30b/ZAf/GRA+jdr/4ldP+xABWgiyt47p04vDLD+8VJVdxszKTgj985W4WuHa3keret9tEHenOigcMsCzqjDnQGZrF5yK4DTco/vB/++Z5f4jDjvOJ4gKtetIEmP4tnV7fxw/T9OigBd325Car42XS4oIqrAT3eUYGmJztQbD1d0G3VUtAKz95SkPGs+nYKuswO+OVBZ5RB989G0XpuiE0VaJy/ekcxaFJoA82HX+gDbZ24Kn43PIvfx7VT2p+DEnC3mTugiuMOrEcHoDljDxn0egTaPi3t9Vx/AbwXPwOr25ZhjfrIRjJ/1KvloEW/ju82I8S8MNPBQeZDBJ0hhIB5KNONdgcDRMwMtExoAy3RRx3dOZPdhPJyiWF5KQ5KwI8JN8IE2+lUCK1Ac8ZjAF3qZBR+cc6dy7Xo4moL2lrrQVNrca6KC4FbDZqfVd+cbCjATASdUQd6eqxFEjIDrTLX59ZmX08h6CLg47kqDgtfMPCH1qr37bAEOcxSuXG5Ee1C15eFdZhMWt+r4laAxrPqOzAZKMZcBDqjDDo2E0HL0B76SNzPQJsJWhzaQJPW4t8IXV/uxJNti9nXVftxUILe5o+4ip9faUWbqz1oElfx3FJQubXqakAvzHYQIYtBj050KIIemu7mIPOxFDQscNi8PRN+1a2Z0Mdvmqj4HyOgv+JA0HLIaQFd1IF1IsgtX30xPIvjybZXru3PQQl6d7Xdut6MTm12o5WtfjS8XbxxQwn0xni9LGbVoGdi3BBbiNly0EUND2bCA7dPh2+G/B6sS/66GtCnYFiyGG8C0AdcAZrPzfh10SR9oCX6qHNVHL+XfmC1yraYSXnxej26dr0d7WxF0PRWEsUFByWQQCthVgM6Nr03xDYL9G7C/6Xzw+F4mZHr1vXKIMDehp/Yvwzf1J/jb6wY9FaiBg13t7imQotBk0IbaFIVxwtf+L3iela3lbp5hDC35Kr4MlTxIajii7PtHFQzQA/DQhESZCOgT6UCbysz+zqZ9D4KgfeNPvSc4QB67lgQ3j9WoO1ENUp1NlEFWhY4BaCJfdRzVfzFuK2TzOo2Ox2UgP88141WqEKsBLorE0Mzue2O5oEOXjqT9t9QZsXFgxZnNRamHrQw/O9LG+iiYTpuzijYK46ruJ0OSsBbXDEarZhJoPun+9DGUE0eohmgTySDX9xN+WNlVl2SoKNZ0H//gavQV3NhoItDG2jSbjloSsk1hMAng75kwXrMUsE73vRAJoEenuri/rewshoFfWow8NYyqy8toEmhHbRVyJ3c5BE/ouCvAzdUx9tJl6oshYxXsV07GoSFLQFTQK8LqrIZoE8MBp44kwpcV1aKyyhoKeA0gxaGe1VGGWjiaShT2cUvd+GDEhaqTMOMt6dibBizWaClZqT1gD6ZDH7u5Gigt6xUl9mgSVEEfcLdoIkLXCgDTT4oIbz3LK4D8y1ToTxks0DLvS/WChpmsd9RVuqrFKBJwDHo97wuGxpBKwGnsa86t7oNH5SwmB2mS0F+qWCIbRZojFIOszbQfrQV9aGduK+OCtA4QtB37ZSji8N+AAevzCbwaq4wdaCLbu4JdlDCc8fwjHquiudemeGTUU4kA0TMekHzKM0AfWzABxtVPGixu5xe0Hdulxf9/ufTfnTdSAAfGs81AqARNDsooTDXjoYkIesBLUZpFPSRfh8HmQ8DrZALQ4Acqjhe7EAjaOoPSjARNAmlXtBH49khthDzPoL2OQL08URxzqT86CJUcTxUvw6eqWgDreWgBAZaHrNe0MehMq/mhtg2Au1D4vCgxyON6JpN2Nd6SwX6g9d60Wd//5BtQItzAv7c52Co/hzA/bzxEJWgi55DFUD+xg1+dOdSkArQckNmPaBxZSZBtinoSg40KduTdeiF5yrRW+4LoA+/xWMb0KScxlV8OFvFrx0JUgeaONnEbcSoQJ/5bU++3fIPPnwQffa3POhdd/u4dQFuA62EWSvonX6fLGbbgV6LSYMWZyLaiJ6zVY1++dYK9O5fhSr+yCHbgJaq4tcAbnyT4JuLNtAPnQ5AixtAnGcAACAASURBVGX5k1B+9jcH0dcfKUd/9iovetNz/egOiSruBNBqMKsFjSe/Vvs8aKmn3Hmgk+2NBVELHGdnqg7deTaM3nyPD334tw5Jgv6dew6gC6PekoEmVvFBPzo/FEDPAeR4K6nbQd+YCXKr+b76R9Bi+U+zp6H88OMH0E8+K38ayg/+H/RRz1XxB3NV3M6g1UJWC/po3MdB5iMFeSEX24MmRQ51oq0BRZpqUaK1Bp0Z9qJ7j5ej37nrIPrQrx9An/rdq9Cv3XxI1ey21aDFOSmo4vi5G28ndSNoUr7xx1ehf4Me6v/xkexBCVK4cV/1H3/mIPr/7ypHf/KgD73pWj+6a7HCNqC1YlYCvdPvLcAsBXrB6aDlgPOgB1qq0dVxLxce6Llhr2rMpQadz8BeTsPqn/PpbBXXUrGdBlocrop/EB93tFfF5U5D+fcPHUJ/+QYPeuQlXvSas4F9Aa0HsxToE/B9X+krL8JMAr3gRtBcOrIZaK9HvY01BaB3E8VxAmhxTiR86Cw34RbkNtO7FTRpFx0+0+zbf3oAfRcq+X994mAR6n/98FXoj15zFbpvu7Sg8VpsvZhJoK9O+IiQxaAXJEItaDXA7QaalPyz+DCu4hWuBS3OV96dPZkUH3f0pUeuym+6ednh0oHmd0qZBXo75pXFzINeYKD1xQmgxTkJP+G51W0wTMe7i/AqNzeCFuYvH/6lAtCmHpQgAZrHbAZovLECr8VWwoyzwEDrB300XhgngCblrGB127UjQepAGzooQQRaCNkM0HhjhRrIS93ZMNAmgibFCaCLqjieUYcqfi23ui27hJU20KoPShCAJmHWDRogqxliCzEz0CUAbTrwgdKG/7viNeq4emeb8gWpAy2JPAdaCrMe0NwQu8ejGTMDvQ+g87CFcBwAWpxTgz5uvziu3jdOVFAJmkM9UiGLWSvoqzUOsRloO4Ie0ADcJqBJOYs3oXCTbcGCKs5AK0PGK752YIi90qsfs21Bn4D90BB0IumlE7QcchuDFr/mO53ywcq2vYMSGGhyTuTWYmPMSqDnux0OWhjcaJ9a0Lkci2fjBNCknM+9MhNOttEM+uoBfx6yHGgMmQ8D7ULQpDgBtDhnclX8pkyAMtAwi93vKcJMAi3E7DLQlWgQ1mMz0OriBND5yj3i1XUaihNB47XYqwTIJNBizEZAc8tCO2wImhQG2hrk+wFa7UkoekBfXGpAh1ON6MxoLbp+srLkoPHk14oMZh40CbIR0ItOA60InIHWBdwOoJWQawF9cq4JTUc78pnrb0ObyWa0O1SPTg9Bb21Aes1IyBLQm5Fsny8l0HKY9YBedANocfDWSR50X24/NH8zHenPhkbQSsjtClrNSSgk0Ecz9WiqrwXNRNsLYBekr8lU0McT0OdLsBNKDvNyj3mgic0O3AQ6lavcUqBJmeoKoLWonyrQwugdwZQatBxyHjTuRrMzXVewP36ouwWN9bYA5FY0FWnj7o+p7mrTQB8h9PmSgszHDNCLDHRhVvu8KNIQRM3VIS4tNSHu/4+2B9FCbwAdhm8ULaBJcQJoPp9++16vODFoYQba6rjmF2aAvhqq8maU3EpXDrMZoBcZ6MLMdPlRa00FJJQHTUpXXQUabAmgyc4AWon4qQKtBJxm0LsJ+Va6cpiNgJ7vOqTYJJBK0BsRL6oLBbjUh4KoIQyVuqoCtQHyluoKSeC4iscag2i4LYjmevBPaB81oMXJru5zFuh4axb0ZFc1LHYJoOdNagedPUeqXBE0CbIR0BgzA60CNCn14QBqqAxyVbxNqorXhLl014fQYFsFmujwo+U+H2WgxXEG6NHOqvxS293cVlJuCWuuIQQZtB+2O+4tFJFDJYdZD2geMwOtE3QRcL6KQ/Vuq93DTEoLJNZcgUbaAmgeqvhOzEcRaGnkGPRDFzzo4XsOoT9/80H05ffZAzSxAyvsNNuF4NZO10PvtjPpYNFzcSlACyEz0CaCLgjAxqmvrEANMExvBeCtCsi7oIonm4NoqtOP1iI+ykAXRvh3feG2B73hlkPofa+G3tu/Zx/QxwY8iu+SrQZNwmxb0LDX1vGgSWmorNir4rVk3I1V+L8Jor6GABqFKr6Aq3g/PaBJn4v/u1+X8aJXnC9HD993CH3kzQfQl99LJ2gpzLYGjTfQC+MG0OLsVXE82RbkMEulszaIEs0BroqvwLM4TaClgPNV/E1QxR95lQd96uFDsqDf/tBBR4Ne7s3GFaBx1vqrXAVamJqQH9Vyvz6AGisD8KwdRE0ywHEVx+/FuWfxbj/Xf4oW0KTM9tZw39+VoQZ0y8kq9IYXBdEH3+SBZ/EDHOhfu8uLRiPyp6rYGTSPmYF2EGhSaiH4480AXL6Kh1AnvBfPPovjDfM+qkDP5ECTcusJdYccmgfaYypoIWbXgRZuuKABdDHwbBVvqsJVvCJXxUPE4HfmkYa9GXU9VdwNoNXGHNAe00CLIRsFzTXitzNoUtwOujgBQA7P4+FgftGLFPBsFQ+hREuuikd8rhpyGzmZ1DhoT0GMgpbCrAd0wckaTgMtBVwMGm+fPNrvDtCk4M+Jqzd+FpcDjmfcY40V3Bp1UhV3MmitwPWD9pgKWg6zVtBFR+U4HTQffOokzkBrQ34/NAaNI/6GuQG0OFwVr8wufsHBmKXei/c0wHvxlgo0jXeaRXyuAa2EnAc93F4l20e9ELTHNNDzXdmYBZp49pXbQMdb6xVB4/e+bgMtDsaN34vj9edKq9u4Kt6U3Wm2mHsv7hbQwuYX8bZa7t4QgiYlC1o+WkHzmM0ALXuYHQPtTtBS78Vx5eZ2mikg764PQhUPogw8i68TqribQe/EzAUtxGwUtOLplLSCruWGqXSBLgYuUcUJm1H4Kj7Wka3i+AQIBloetBiyUdBK1ZmBlggtoItSmZ1Nb8ztNMOR2y/eC6/M0ngraXcQbfX7GWgBaCnMekArPTcz0AqgZYG7GTQOaSspfmVWJbOVVFDF402wlbQTdidFAsQq7nbQXBPALvNAK81qM9A6QAvDQ6MFdHH4Kh4AwIVVnLTCDT+LD3ENIYLQeN7vatD5rp4mgVZ658xAmwhaHHpAkxtC1HKr27JDdblNKPjjcXgWH28PoKVeaH8bcwfogja9BkErrQazHWhY7PEoXvDhJtBKyN0Muq7o65JdvloPVby1JrvCTQ45ruI4q70+x4Em9t02ABp/3LGgxTFy+qQdQRfiDlAEmrBGPeznqngzruLV4p1lFaimwl90P9gdtGQjfZ2g+Y8z0A4BTQotoKW+Jg2QyoAPQMv3JMvYDLTsyRgaQYs/zkA7GLQycPeCxqmHyuwk0DxCs0CTPu4q0In2hqLQBFqcWgaaC94+afRkUqOghRDNAC31cT2g8ydqOAG0GuBuBl38Z6AXtJGTSY2AFg+TjYBWilbQBeddORE0MUWgqwo+t5tAq0FOE2jVJ5PmQI90qActNYGlF/RSj7mgi06idA3oXOJt9ainsboItDBH4u4DXbS6jWLQkieTAui+3H5occdZEmi510t6QOcPeTcBtOQ50Qy0W0GTQi9oHHx/SIEW5ljco7j4QwtocVU1Cnqhm4FmoNUCZ6ChSpsHmvTMawT0QjcDTQQtvpHpBE0IA20aaKkZaT2g+S2ZDLRK0KTQCLroz81Aawat9K5YK2hhswQG2gBoEnDaQBP/Lgy0bHU2E7S4+wkDbSJoUtWmETQJOAOtPNTWAlqq0SADbTFo9dsr3QuaPyBAzw86N4BWmtXWClquBbAtQR/p9zwKQXzcBFoKOW2gVf+gy4GuBtB8H3UngZZ736wHNP6cjgfNZ7HPnaCNYHMLaMkfdCLQpNgVtNICEi2ghRWfgXYYaC0A3Qya+3OqAI0z22cf0HgVmdLyTi2gxc/iRkDvxG0EeqE3jAZhiR4ObaClQDLQ9gLNr/E2A7TUTLle0It2Bk0KTaBJMKkGLdoPvR+ghbuvjIKWe4+tB/SiE0GrAc6DjrdWuw60luG420GrPZXUDNCkvdFGQCsdJq8FtHgRiqNBk4JB4y1yGDT/eYVbJ90EWg45baDVnEzKg8b7ofEppGpAS3Uu0QNaCbJW0Is0gE4ogM6fbeVS0EVrsikGLW5+gUHzDQ7ERwzzEYKW6ymmFbRazGpBLzLQlIImHudDJ+gBOE5WCTTO4X7lJoFaQGvBLAd6pdcLrY798Dm9gNfDQAtB6zn9wjWgZYAz0OaB1gpZDvQaQN6Khguy0VcBwAPwcR/8fh4GWs8JGK4EbcJGCwa6ELRezCTQ63BOmBgzKZvRENqOhv9svS/8oo1oaGa9u+wQ9aCVgNMAWlcjfQZa8f2yVtB4iL0ZqVCFWTqhL2xEKt+4EQmf3uyp6KQetFk3rtNBKwFnoI1DFoJe64MhdiRsEHNuaB4pyPc3IqH3bUTDd2/GwpkbhsoOjHVXBhloykGLQztoszDjrPcFTYFMwEzMYlfoU4a3TzLQDLRbQJsFebXPC5hDJcO81hd6cqItgEabA6+1ZD80A00vaPy1Fd4LTgBtalWO+OF5OSwZ06tyT+jSSIsfDTX7rQO9GnUvaNLpFgw0HDkLX9PKYDFocewG2kzMm5GgLGYtwNVgznRWcJD5MNAmgVYDnIHOge6zE2hzh9haMUtFCfJqbogtxGwpaO70yY7GgtAEmnxGFQNtH9BmTnz5SwaZG2J3h54cbi7GXHLQWoG7DbTuiu1C0EZPJjUG2sQhdjRYUsyZjiARsi1AKyHnQQ8AaP6sIjeBVj0spwS0lpNJ9YM2B/IaDLG3YyH4PSq5WI15rS98abwtIIvZlqCTgr3R+dMnBaCvFmU76i7QROCUgpY7mRSDxnvlRzoqC/fHS4I2cxY7kIcsFfOH2H5FzPYH3cZAE4+XpRl0/oc9GbQ4WdBmYfZws9hKmNUiN2OIzUC7ALTVwN0EGp8+acUQ22i2wYfCLDZSM8R2JWjhhgsaQZuNnIEuzEZfwFTIcsGYF7qgKrf4NWN2JWhSaARtBDgDnUufh5vFLhVmnOn2oC7IVIGWAk4TaC3IGejcEBsWRx3prxLEOsjrkRAaaw2gVKOPgdbbgkgvNreAlgJOO2i8FrsQslyMY17sruAg82GgTQCtBZ9bQRv9czoftAeeYSs0YJYHrgYznsUWYjYCGr/agipvDPRuwvuosK2uW0DL3egMtMQ7cweDXuvzoZ1Y2CDmbDa5FkJ7IQ6xYRZ7DCa+xJj1gh62ArQwK1H3gd5bk23sB4KbQYcDXlQd9CLSHnm7gtY2xNaGmZSFnhARsl7Qwwy0OaDNHMa7AXQtNDaQA80Hb5+0C2j8/LrcU4HWe3HltB7zNGGIrRf0MCGWgV6CWTt8wgFtoM2aeGOgrQc933UIzXUF0ExnMJ85eAe80FUBrXYroQ9YpWmQV3sruCF2uslnCujh/QJNCk2gzXhd5jbQ3PnQRk8mNQgaYyaBFme2MwscV3HouFlUxdVgnodRAIbMxyjoYbuBVgLudtBaF7i4GbSeU0mNguYxqwFNRJ6r4su9IdzLSxbzVHugALMR0PzHbQ9aHP7sIgw60lyLkq018M3xceFvCjeBVkJOE2jVJ5PmQVepBi2EbAQ0H/zKCQc/F2PkS91Bbg32Rl92LTY/xDYDtPDjzgQNiTXXSYLmsxHxuBJ0wQEBlIMmAY/n9kNj0PzoTRgxaBJms0AXpTNAhKwXtPjjDLQLQJMb5NMJmjtquLVWFjSf7ZhHErNloDvMAS31cQbapaCtAs5A7z9ouY9TAJrUuoc+0KRNFgy080ArhVLQysBpAG1WC2IGmoG2GWjSgej0gTbr0AAGmoG2IWgxHvpAmxoGet9BQ/N9Blo+9IEWf50YaGeAHm0JGAdN2g/tLtDFwGkDTYocaPxn5kEx0KUBjTFbBhpnJepW0H4GWgo4gOb3Q0sBY6DNBc1DZqAZaNNPyRR2LJFDNtNjH9Dz3QEOYSlAG4UsBi3GbClofPokA81A2xk0tyQ0B5oUM0GbhZkHTcLMQJcYdOHrInpBc+dDGzyZ1Ajogp1XMqCVgKsFXSrMjgGdANDHB7yuAk1+J0wvaK3A9YIu2kqpAbT6BEyHrDTUtjVoPhzopj3QWdSFcRNoKeA0glZCzoMe7dzbPqkEmtjowCLQVmF2NGhcpZVAH4l7XQt6D5jg81AMuvBk0roi0OLwoOV6itkdtNwrKgbaDaDFYaBlGxwcH3AuaLkFJO4Gzd/ENIKWQc5AOxe03PJOekCTQiNow78fA71foJWaADLQMsAZaAbaTqDVdPVkoGVx61vwwUAz0GaDVtuml4FWAVrrii73g+Y/BwNtNWitfbeVQI8ZB+17NLuKyz2glZDTA1ocBtpM0Hoa6UuBHoF/j2Mi6MKswtlWbgJtRpwPWh75Huji+4GBVn86hlbQPGYGmoE29ferD0uDFiZDMegRA+dWkUALMVsKGp8PzUAz0HYHvQD7ofGxNnysBM2jMwO0GHJJQCfbG4tCM+gaBprLZHe18ZNJDYJe6slGDJoUM0AL0RkFPSKTkoPWAtyNoPV02HQraK2nkpoFmsesFrR24AEiZDNAS31O24CWQ86DHmipzh9OB00JXQVaDXJaQGs6mVQHaCFkI6D5zHbuhQRaCp0e0FLV3hGg+W/eQHvuOFkRaGEO97sPtFldRt0AumjUJgCN98qPdakDTcJsJujCBGXRaQUtN3xnoJ0IWuef3ZWg+eYXLTWqQUthdgJouck1BtpNoFX8XRho54KWe4ftftAa9gi7FrSp+6EZ6P0ErbQohT7QaoG7HLR4DToDbX/QKRW9yBhoKeSUgSaFgbYHaA4yHwbaeJ9sWkGTgDPQpQVdgJmB9lrW+J5G0Ea+Bgy0dtBFmA2Axh8zfJzsCdgPDUF83ATabOBOBK3l65AHDWdc8X3UGWgyaCJkA6D5j5kOms9qLOw60EaRuwW01NeAAx3YAy0OA53DJ4dZB2jhxxjoElUvN4Pmw+2HlgHNJ9NrH9B4+2RpQQdMA036mIWgK9EgfANwaAIth5yBthdofj/0QleIELNBB/IxA7TUx0oCWhzaQAsPi2egsx1L9hu0sMEBGbQycPWgA6aClsu+gFZELgKNt08y0Ay0GaBJHUvUgS6OOtABOkELw2+bw6D7cvuh89sl+/fCQDPQePvk8YQ60FItiPSCzuAjZQUpBB2QDJWgU7mqLQcaZyNCAWgdB9W5FXT+ZFIMumkPtDhi0HI9xcwCzWemM8BAM9A69kNTDJrbDy0Dms8xFU0CGWi7gda5XNHxoBWQM9AMtHNB69hN5UrQ+/h3ZKAZaGtBKwCnAXQpkTPQBkGbcKY0XaAJwGkEbRVwBtoA6EYG2hTQpa3a9gRt1teBgdYJutG8TLRVGAN9atDnKtDWIncOaD1fAwZaI+hGc4M/tymgIUgcN4E2D7hzQav5OuRBwz/5lX04DDQBtMmQ+VgGeq2/ioF2Oeii/dCC42SFoMWhGbSaJoB6MTPQDPS+gJ6xEeiFniCag+WaOFaDVtvVUy9my0GLd1Ex0Ay0fSq0h4sQNClmgdbSplcP5H0BrRY4A+1+0EZOJTUO2qMatBxwNaD19N12LGgp5GLQeD/0UcB7tJ+BditorSeT6gftMQRamPzhdBKg9TbSdxVoHH6L3EBrQ77BAQ9a/A3b6Weg3QpaDjgPeri9Ch2Fz8lHGrSHGFNAi4JBGzkZw7Wg4631DDQDTWx+EW+r5e4NMWhxsqA9pQXdwUAz0Ay0JaB3Ygy040AXHOPCQDPQDLR7QBed00Qz6BIfzMdAM9CWg5ZFThPoEpy+yUAz0PsCmo/eI25cA9pk4Aw0A20L0NpPwHApaFHrIgaaQtCweutRfhWXm0DLAacFtNYfdAz0/oE2bT+0ELQwRk6ftCPowps6wIVG0HLAhfuhxfcDA20daFMbHNAMWhwaQRfsh66QBi1MhmLQZu+yMr1jiRzoRHsDVaCVkTPQdgK9nNsPLQZpFWgzt01a1oJICbQ4tIEWppaB5oL3Qxs9mdQoaIxZCrRa4GpBm91qyNKeYlpBq0HuZtDkPwe9oPWeTGoENI9ZLWgp5GpAW9E3zPagiyIA3dNYDaCLTxh0E2gl4DSBVn0yaQ403j6pFrQQslHQcuFBW9VqyHmgc4m3SYPONzyIuw900cq2cIBq0MSTSQF0X24/tLjjLAk0CbOVoK3sG8ZAuwK0OPSC5o6VhftDCrQwx+LSmO0OWrJrqNtBt1bRCFoFcgYaqrQzQcu2AXYzaD47/T402w3PLa0B1FWnDpD7QIvCQDsStBxmakCLg7+ZK31+NNYeQLFGP2qtpg808c/OQNsW9EhLIBsGWl12Ytkqnm71o+46jIU+0GqAM9ClB53HzEDrz4kEruJwYl+7H0Ub/Ki5ij7Qph4ny0DrAl2A2SBoQ6dPJurqfHBW0WWngiZlG6r4TLcPDbb4UWcdnaD1Ppow0NpAF0E2CHqiPfiGMqPXQL3n0eEmL5pu96DFHg/ainiedTJoUhVf7vWh0TYfiuAqXkkfaLUTinU50NUAml/Zx0BrxKwDdLrJ/8Op9oqTZWZcGDQECZNo8KCRdneA5lELswVVPNPlR0lYDdRZSydoEnASaHEYaAXMGkGPt/o/mWnzNpSZdZFA4yRb3AtanF04InVJUMVbqukDzf05VYDGme2zE+ggmpVZl20maH59t1mgx9sCrysz+5ICnYAbO9EUQsnWaliDWwdrsxtdC5oU/Cw+2eFDA01+1FHDQNsRNF4SyoMmxUzQwt1XRkHDEPs/JlsrjpdZcUmBJiJvCnCVOwmHzyUAq5tB4xyL7wWvK16AybbhXBVvqqQYtGg/dKlBC3deyYHWC1wMWrwv2ghoGGJ/PNPtrymz6tICWphUA/7LBlGqOQyru+Andnu9JOhUWxVa7/U+uysxo+4E0KSsR3xoCqp4Ar7JHbX0gtZzMqle0OKtlFpAi7PQHZIFLdW1RC/osbbAa8usvgyBJqUJkEMVH4TdNPhAskRTuODjo81wQ3R60Fqv9wqcPvmsk0GLcyTugxsMboRWH+qr36viNIKWAi4GjfdD8yeRKoEmNTowClocNT3FtIIebfF/f6I9dKSsFJfpoAviL/p3yXpvQdLwk3CyDSalur1oM+J9Ft6LX3Eq6Dzsfk8+q31eeL+YfRZvr6EXdPHJpHX5BgdHCMcM88AxaLmeYmaDzqbCNNATrf6PTrdWhMtKdVkL2qcImpQRrop7s1U8bryK7ydocbZjXjTXBT/IYOFLbz1e3cZAS4HGOdzvXNCjrcE3lZX6siNocVKNXq6KzwOEjT54Fk9oq+J2Ak3KikQVZ6CdCXoY/pt4nQfFa311DLREEqIMQxWf6YBVYN3eK1crVHG7g+aT79IBW0nn4BFkqDVbxRsrAwy0Q0DjybRIjQf1Vpcz0FpAizMIVXyiFfo0QxVfhyp+XFDFnQaaFO5ZHGbU47n34gy0/UAnGrwcZD4MtAHQpOBn8UwHN0y/DCiedTJocbZxFcfP4lDFI6IqzkCXGDT8u1itpwAzA20B6Hz1bshmCDahZGATynIPgIhmZ9SdCloYfiSyCavbpjuz78XxszgDbT3owSZ4RSmCvK+g4UZ/FN/sNIAmZbwVJts6s1X8mKiKOw100XlU8HdYgh9eI23+gvfiDLQ5oAdEQ2xbgRaHFtDi5Ks4TEptQRUHMFecCpqUzShU8S5cxQNFVRyDbgjD4pie4l/HQAtB+1F/nUcWs+1AKyF3K2hSxlrg3XEnnmzzXIaDAZ51Mmhx8J93AQAPQxVvqfJx/1/p1+DNGW4GPS8DGt8PkZpyyWG2o0CLQwtouSqOn8Whal1xKmg9sRPo5Z5yaMyB1yj4ASmkK2gcdBcZNL6XMGQ+rgOtB7kbQBOfxVuyz+JrUMW3oeuL20EbPZnUOOhyySzhY2a78VsAPyRoCuj+2vICzLKgq7JxBWgl4G4FLUx2jTq0dYLVbfyM+k7Uc8VtoI2cTGoMdLmmFFTxrkAeuRrQ+PsphiwLusrloKVueLeDJoWv4pu4ikeLq7jTQWs5mVQ/6HJTsgT98zIdviuwEwrmR4JE0PE6acx9CpipAq0HuBtAF+0045ozQiviXBWHm/eK20BLnUyKQeO98iMdlYVHI0mCLjczV4abs+h6csHLNfFKL7wOe6otiKI12X+vCnQVOdSCVoPCjaDF4Z/F57I7zZ7FM+quA803v5AAXXTs8IC5mBe6yp/FGyd4dD0KUQRdxUDrCi2gxcGbUKYF+8WPxIuruJtBH4ubB3qq7dBlMTpDoKsY6H1B7mTQpEy0Cqu451kGWnFS7MpIMxmdHtCRXBjofQLuNtBFbxKaPLBfHO8088ASVg9evnqFgc5mHg+xa6XRaQUdYaD3H7nbQZOW5o62eGC/OLRA6vHAJhRzq7hTQE+0lV9WQqcFdISBtkdSgtACumjtPVTxKb6KR4xVcbuDxkPs4SaMzoPMAB2RCANtA9Ck0ACalAnoTjoH+8VXe7yXr9ZQxe0MeqYDD7E9HGYzQEecBnqoMRAZavBeDyub3ga9u75KI2izgTsFtHgV3wi0z5mG3mZ4Rj33LO4o0BOt5Zd5yGaAlqvOtgUtviaayzzpFt9qqtH/Cri5PwI3zH/RBpqPXmxOBU3KJFTx+Y7sjPrxuOeyHUHjIfZQYzkSY9YLWu652XGgSVeq3h9LN3ifB3273j7Y4PsajaC14HMTaFIVH+2wD2jxENsoaLlZbdeALj4ovsw3UO9dh6VyDw3UeT8KN9V/0wZaDqSbQXNptQfo8dbyK91VhyQxawUt985ZK+j+Gs97ypx8Jev9/ckG743J+vKH4VXR12gEnU9DLi4FnYQzzZLNcNwRwE6qOLTQbNB4iJ1qPIQwZjNAy60G0wH6mVjtoReWue2K1ZT54/XeTajir4Iq/nG48f6HOtCkuAF00d/Xj5JNFQC8ClKXmNmqAQAABQJJREFU3YBhEeiZ9vJnI9V7mI2ClsOsA/TXY3WesTJarkSdPz5U770JZtPfAc/iX6cStAxwx4ImBar4YK6Kk44e7m/Jgh5uD8MadekZdSHosZbsEFscvaCVMGsBDW18Hymj/Zqqrg4km7xbsI3wValGz1/AzfkYdaAFcRVoQhVPNIXgbPFqropj0AONFfnludx+cTyjznV94VosX+ZB4yH2YEMxZL2g1UBWDbq6/GloGPiCMnaRr3SzLzHU6L051eB5J9w8/8BAuwS0aH39AHwepU01cB9wxx3115VLYtYKWgtmJdCwh/qr8QbvMFOrZeFLZ7gCFr1sQwX/lVS95xNwAz/OQDsftNrgP6ccZi2gtWKWA91f63kn02nWe/EmXzJd73/+YIPnXXCDfYN20HpR0wJaD2RJ0DWHfgYNEm5lCq1cj94eCsFE206y0fOawXrPJwHjj2gD7dbDEoyCNoJZDDpW4/kKHH0zyMTtwzXc6E0l6/y3QhX//XSD75s0glYC7nbQvQYxC0FHa73vYKpsdE00ByuHWwKH042e18JN+Sl4Ln+CNtBOPCxBD2hhJ07DoGvKfxKv9d7EBDlhwq3Bm4ZNKLfBId2PQL5FI2g9wO0MWtxa11h19nwJr51gUhx6jTYFqtLNgaNQxX8Vbty/TNZ5f0wbaLsdlqAFNKnxvV7M0Mb3bUyEG2fU4T3jUIPvdkD+7mSd759oBG3WbjKrQMudL6XjmflSrNZ7A7vzaRmmNwaq082eYxBcxT+drPNcog10KQ9LUAKtdGictudlzxfjDQej7C6n/Bpp8Y7ATPoLoIq/h6viFIJWA9xs0GpOgVQ9xK4tfyu7k9lVJrEJpTbR4Ll6oMHzumS97zPJes+TtIEmATcLtOpTINVhfiJa472O3bXsKtO2X9wzmmzw3QH//ENY/PLPtIHWe1CCGLTqUyBVgI7Wej4XrTnUw+5OdpUZ3y/uqx9s8u9CJX89VK+/Aug/GaQQtRJwIWhNx7oqgI7Vlr+F3YXssnbCrdkzlqr3vRBWt/0R5Nu0A+dXtykNm7WAhtdbj/fX+C6yu41dpQde7W1INvpPAu43wM392cFGz0/pq9rmgY7Ulv91oq68g91Z7LLNlW7yjA/W++6Cm/29AP07DLQ60NEaz5vZ3cMu21+pFm8jLF89lYYqDjvO/gb2jf+Mgd5LpNbz3/C8fI7dKexy7DXS6JlMN/ruTjV53w9V/F8pBv2ZeKOnhd0R7HLVlWz2NMHmk9PQ1umNUMU/B3nK7aChEcEb2XeeXWX07Bf3TA3U+14Er81wFf83t4Duq/b8MFrtOcW+w+yi+sJD04FGzxl4TfQbgOjzsNDlaaeB7qk+9KkovBlg3012sYtwJRrKMwN1vpfAEtYPQBX/dzuDjtQe+nX2HWMXu8q07DQrbx2s9Z2FTSi/CdtKvwCHF/58v0FDR5H/hF5fu+y7wy52lZnx2sw/A6eg3AMTbX8Cr8y+W0rQsFDkE3gjDPsusItdljWEKG+DfeLnuSre5P0iQH/GCtBw9Myvsq82u9i1H8ib/bNwvvi9uIrDs/j3DIGuKf8BnAd9lH1V2cUum1yD9eXtsAnlQqre+1uA9m/hn79QAxqaEHwsAn3f2FeQXeyy9/V/kk3+eaji90EV/xBMuH1fDDpad+jV7MvELnY59BqpO9QJm1Auwl7xD8Ua/KxpH7vYxS7nXv8L41KhtQ+H9vYAAAAASUVORK5CYII=",
          front: null
        },
        basket: {
          className: "Basket",
          back: UC,
          front: SC
        }
      },
      VC = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      aC = (0, wC.forwardRef)((function(CC, FC) {
        let {
          bag: zC,
          contents: IC,
          pile: wC,
          capacity: cC,
          full: gC,
          children: yC
        } = CC;
        const kC = WC[zC];
        return (0, PC.jsxs)("div", {
          ref: FC,
          className: NC()("GreenvilleBackpackBag", kC.className, {
            Full: gC
          }),
          children: [yC, (0, PC.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: kC.back,
            alt: "",
            draggable: !1
          }), "rucksack" === zC && (0, PC.jsx)(RC, {
            contents: IC,
            capacity: cC
          }), "basket" === zC && (0, PC.jsx)(OC, {
            pile: wC
          }), null !== kC.front && (0, PC.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: kC.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function HC() {
      for (const {
          back: CC,
          front: FC
        }
        of Object.values(WC))
        for (const zC of null === FC ? [CC] : [CC, FC]) {
          const CC = new Image;
          CC.src = zC, CC.decode().catch((CC => {
            console.error("[greenville] bag art failed to load", zC, CC)
          }))
        }
    }

    function RC(CC) {
      let {
        contents: FC,
        capacity: zC
      } = CC;
      const IC = [...FC].sort(((CC, FC) => {
        let [zC] = CC, [IC] = FC;
        return zC.localeCompare(IC)
      }));
      let wC = 0;
      return (0, PC.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: IC.map((CC => {
          let [FC, IC] = CC;
          const cC = Math.min(1 - wC, IC / zC),
            gC = (0, PC.jsx)(bC, {
              item: FC,
              below: wC,
              share: cC
            }, FC);
          return wC += cC, gC
        }))
      })
    }

    function OC(CC) {
      let {
        pile: FC
      } = CC;
      return (0, PC.jsx)(PC.Fragment, {
        children: FC.map(((CC, FC) => {
          const [zC, IC, wC] = VC[FC];
          return (0, PC.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${zC}%`,
              top: `${IC}%`,
              rotate: `${wC}deg`
            },
            children: (0, PC.jsx)(tC.b, {
              itemName: CC,
              amount: 0
            })
          }, FC)
        }))
      })
    }
    const bC = (0, wC.memo)((function(CC) {
      let {
        item: FC,
        below: zC,
        share: IC
      } = CC;
      return (0, PC.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${zC})`,
          height: `calc(var(--rise) * ${IC} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((CC, zC) => (0, PC.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, PC.jsx)(tC.b, {
            itemName: FC,
            amount: 0
          })
        }, zC)))
      })
    }));
    var xC = zC(98),
      ZC = zC(29),
      EC = zC(2719),
      QC = zC(1598),
      DC = zC(1985);
    const uC = [{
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

    function qC(CC, FC) {
      const zC = CC.getBoundingClientRect(),
        IC = FC.left + FC.width / 2 - (zC.left + zC.width / 2);
      return CC.animate([{
        transform: `translate(${IC}px, ${FC.bottom-zC.bottom}px) scale(${FC.width/zC.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function dC(CC) {
      let {
        view: FC,
        bursting: zC,
        leaving: IC,
        bagRef: cC,
        cornerBag: gC,
        leftFrom: yC
      } = CC;
      const {
        t: kC
      } = (0, QC.D)(), {
        isTouchScreen: GC
      } = (0, ZC.q)(["isTouchScreen"]), pC = (0, wC.useRef)(null), nC = (0, wC.useRef)(zC).current;
      return (0, wC.useLayoutEffect)((() => {
        const CC = pC.current,
          FC = nC || (0, vC.b)() ? null : qC(CC, gC.current.getBoundingClientRect());
        return () => {
          yC.current = CC.getBoundingClientRect(), null === FC || void 0 === FC || FC.cancel()
        }
      }), [nC, gC, yC]), (0, wC.useLayoutEffect)((() => {
        if (!zC || (0, vC.b)()) return;
        const CC = cC.current.animate(uC, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          CC.cancel()
        }
      }), [zC, cC]), (0, xC.createPortal)((0, PC.jsxs)("div", {
        className: NC()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === FC.bag,
          Bursting: zC,
          Leaving: IC
        }),
        role: "status",
        children: [(0, PC.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: kC("basket" === FC.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, PC.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, PC.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, PC.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, PC.jsx)("div", {
            ref: pC,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, PC.jsx)(aC, {
              ref: cC,
              bag: FC.bag,
              contents: FC.contents,
              pile: FC.pile,
              capacity: FC.capacity,
              full: !zC
            })
          })]
        }), (0, PC.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === FC.bag && kC("greenvilleGame:basketReturnClerk"), "rucksack" === FC.bag && GC && kC("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === FC.bag && !GC && (0, PC.jsxs)(PC.Fragment, {
            children: [(0, PC.jsx)(EC.b, {
              noaAction: "SpecialAction2"
            }), kC("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), (0, DC.h)())
    }
    var hC = zC(2744),
      TC = zC(66393);
    const BC = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let XC = 1;

    function mC(CC) {
      let {
        x: FC,
        y: zC
      } = CC;
      return {
        x: Math.min(Math.max(FC, 32), window.innerWidth - 32),
        y: Math.min(Math.max(zC, 32), window.innerHeight - 32)
      }
    }

    function LC(CC, FC) {
      const zC = Math.max(1, Math.min(4, Math.floor(14 / CC.items.length))),
        IC = [];
      for (const [cC, gC] of CC.items) {
        const CC = Math.min(gC, zC);
        for (let FC = 0; FC < CC; FC++) IC.push({
          item: cC,
          gain: FC === CC - 1 ? gC : null
        })
      }
      const wC = {
        x: FC.left + FC.width / 2,
        y: FC.top + .55 * FC.height
      };
      return IC.map(((CC, zC) => {
        let {
          item: cC,
          gain: gC
        } = CC;
        const yC = (240 * (zC + .5) / IC.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
          kC = FC.height * (.6 + .35 * Math.random());
        return {
          id: XC++,
          item: cC,
          order: zC,
          from: wC,
          burstTo: mC({
            x: wC.x + Math.cos(yC) * kC,
            y: wC.y + Math.sin(yC) * kC
          }),
          spinDeg: 540 * (Math.random() - .5),
          gain: gC
        }
      }))
    }

    function lC(CC) {
      const FC = hC.gameBridge.latest("hotbar").items.findIndex((FC => (null === FC || void 0 === FC ? void 0 : FC.name) === CC)),
        zC = -1 === FC ? null : (0, TC.b)(FC);
      if (null !== zC) return {
        element: zC,
        slot: !0
      };
      const IC = document.querySelector(".HotBar");
      return null === IC ? null : {
        element: IC,
        slot: !1
      }
    }

    function eC(CC) {
      let {
        unload: FC,
        from: zC
      } = CC;
      const IC = (0, JC.d)(),
        [cC, gC] = (0, wC.useState)([]),
        [yC, kC] = (0, wC.useState)([]),
        GC = (0, wC.useRef)(null),
        pC = (0, wC.useRef)(null === FC || void 0 === FC ? void 0 : FC.token);
      (0, wC.useLayoutEffect)((() => {
        if (null !== FC && FC.token !== pC.current && (pC.current = FC.token, !IC && !(0, vC.b)())) {
          const CC = LC(FC, zC.current.getBoundingClientRect());
          gC((FC => [...FC, ...CC]))
        }
      }), [FC]), (0, wC.useEffect)((() => () => {
        var CC;
        null === (CC = GC.current) || void 0 === CC || CC.cancel()
      }), []);
      const nC = (0, wC.useCallback)(((CC, FC) => {
          var zC;
          null !== FC && void 0 !== FC && FC.slot && (null === (zC = GC.current) || void 0 === zC || zC.cancel(), GC.current = FC.element.animate(BC, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== FC && null !== CC.gain) {
            const zC = FC.element.getBoundingClientRect(),
              IC = {
                id: CC.id,
                item: CC.item,
                count: CC.gain,
                at: {
                  x: zC.left + zC.width / 2,
                  y: zC.top
                }
              };
            kC((CC => [...CC, IC]))
          }
          gC((FC => FC.filter((FC => FC.id !== CC.id))))
        }), []),
        MC = (0, wC.useCallback)((CC => {
          kC((FC => FC.filter((FC => FC.id !== CC))))
        }), []);
      return (0, xC.createPortal)((0, PC.jsxs)(PC.Fragment, {
        children: [cC.map((CC => (0, PC.jsx)(jC, {
          flight: CC,
          onLanded: nC
        }, CC.id))), yC.map((CC => (0, PC.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: CC.at.x,
            top: CC.at.y
          },
          onAnimationEnd: () => {
            MC(CC.id)
          },
          children: ["+", CC.count, (0, PC.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, PC.jsx)(tC.b, {
              itemName: CC.item,
              amount: 0
            })
          })]
        }, CC.id)))]
      }), (0, DC.h)())
    }

    function sC(CC, FC, zC) {
      let {
        x: IC,
        y: wC
      } = CC;
      return `translate(${IC}px, ${wC}px) scale(${FC}) rotate(${zC}deg)`
    }

    function jC(CC) {
      let {
        flight: FC,
        onLanded: zC
      } = CC;
      const IC = (0, wC.useRef)(null);
      return (0, wC.useEffect)((() => {
        const {
          from: CC,
          burstTo: wC,
          spinDeg: cC,
          order: gC
        } = FC, yC = IC.current, kC = yC.animate([{
          transform: sC(CC, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: sC(wC, 1.3, cC),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * gC,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let GC = null;
        return kC.onfinish = () => {
          const CC = lC(FC.item);
          if (null === CC) return void zC(FC, null);
          const IC = CC.element.getBoundingClientRect();
          GC = yC.animate([{
            transform: sC(wC, 1.3, cC),
            easing: "ease-out"
          }, {
            transform: sC({
              x: wC.x,
              y: wC.y - 24
            }, 1.4, 1.1 * cC),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: sC({
              x: IC.left + IC.width / 2,
              y: IC.top + IC.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * gC,
            fill: "both"
          }), GC.onfinish = () => {
            zC(FC, CC)
          }
        }, () => {
          kC.onfinish = null, kC.cancel(), null !== GC && (GC.onfinish = null, GC.cancel())
        }
      }), [FC, zC]), (0, PC.jsx)("div", {
        ref: IC,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, PC.jsx)(tC.b, {
          itemName: FC.item,
          amount: 0
        })
      })
    }
    const KC = [{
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
      YC = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let rC = 1;

    function AC(CC) {
      let {
        controller: FC
      } = CC;
      (0, fC.g)(pC, null), (0, wC.useEffect)(HC, []);
      const zC = FC.getView();
      return null === zC ? null : (0, PC.jsx)(iC.e, {
        placement: "bottomLeft",
        children: (0, PC.jsx)(oC, {
          view: zC
        })
      })
    }

    function oC(CC) {
      let {
        view: FC
      } = CC;
      const zC = (0, JC.d)(),
        [IC, cC] = (0, wC.useState)([]),
        gC = (0, wC.useRef)(null),
        yC = (0, wC.useRef)(null),
        kC = (0, wC.useRef)(null),
        GC = (0, wC.useRef)(null),
        pC = (0, wC.useRef)([]),
        nC = (0, wC.useRef)({
          arrival: FC.arrival,
          showToken: FC.showToken
        }),
        {
          arrival: MC,
          showToken: iC,
          unload: fC
        } = FC,
        UC = null !== fC && fC.bursting;
      (0, wC.useLayoutEffect)((() => {
        var CC;
        if (iC !== nC.current.showToken) cC([]);
        else if (null !== MC && MC.token !== (null === (CC = nC.current.arrival) || void 0 === CC ? void 0 : CC.token) && !(0, vC.b)()) {
          const CC = {
            id: rC++,
            item: MC.item,
            fromShards: MC.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          cC((FC => FC.length < 6 ? [...FC, CC] : FC))
        }
        nC.current = {
          arrival: MC,
          showToken: iC
        }
      }), [MC, iC]), (0, wC.useEffect)((() => () => {
        for (const CC of pC.current) CC.cancel()
      }), []);
      const SC = (0, wC.useCallback)((() => {
          for (const CC of pC.current) CC.cancel();
          pC.current = [gC.current.animate(KC, {
            duration: 300,
            easing: "ease-out"
          }), GC.current.animate(YC, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        WC = (0, wC.useCallback)((CC => {
          cC((FC => FC.filter((FC => FC.id !== CC)))), SC()
        }), [SC]),
        VC = FC.total - IC.length,
        HC = VC >= FC.capacity,
        RC = CF("basket" === FC.bag && HC),
        OC = !zC && ("basket" === FC.bag ? null !== RC : HC || UC);
      (0, wC.useLayoutEffect)((() => {
        const CC = kC.current;
        if (OC || null === CC) return;
        if (kC.current = null, (0, vC.b)()) return;
        const FC = qC(gC.current, CC);
        return () => {
          FC.cancel()
        }
      }), [OC]);
      const bC = FC.contents.map((CC => {
          let [zC, wC, cC] = CC;
          const gC = IC.filter((CC => CC.item === zC)),
            yC = gC.some((CC => CC.fromShards));
          return [zC, wC - gC.length, yC ? FC.shardsPerItem : cC]
        })),
        xC = bC.filter((CC => {
          let [, FC, zC] = CC;
          return FC > 0 || zC > 0
        })).reverse().slice(0, 4);
      return (0, PC.jsxs)("div", {
        className: NC()("GreenvilleBackpack", {
          Basket: "basket" === FC.bag,
          Away: OC
        }),
        children: [(0, PC.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, PC.jsx)("span", {
            ref: GC,
            className: NC()("GreenvilleBackpackTotal", {
              Full: HC
            }),
            children: VC
          }), (0, PC.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", FC.capacity]
          })]
        }), (0, PC.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, PC.jsx)(aC, {
            ref: gC,
            bag: FC.bag,
            contents: bC,
            pile: FC.pile.slice(0, FC.pile.length - IC.length),
            capacity: FC.capacity,
            full: HC,
            children: IC.map((CC => (0, PC.jsx)(zF, {
              drop: CC,
              onLanded: WC
            }, CC.id)))
          }), OC && (0, PC.jsx)(dC, {
            view: FC,
            bursting: UC,
            leaving: "leaving" === RC,
            bagRef: yC,
            cornerBag: gC,
            leftFrom: kC
          }), (0, PC.jsx)(eC, {
            unload: fC,
            from: OC ? yC : gC
          }), (0, PC.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: xC.length > 0 && (0, PC.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: xC.map((CC => {
                let [zC, IC, wC] = CC;
                return (0, PC.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, PC.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, PC.jsx)(tC.b, {
                      itemName: zC,
                      amount: 0
                    })
                  }), IC > 0 && (0, PC.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", IC]
                  }), wC > 0 && (0, PC.jsx)(FF, {
                    shards: wC,
                    shardsPerItem: FC.shardsPerItem
                  })]
                }, zC)
              }))
            })
          })]
        })]
      })
    }

    function CF(CC) {
      const [FC, zC] = (0, wC.useState)(null);
      return (0, wC.useLayoutEffect)((() => {
        if (!CC) return void zC(null);
        zC("shown");
        const FC = window.setTimeout((() => {
            zC("leaving")
          }), 1800),
          IC = window.setTimeout((() => {
            zC(null)
          }), 2050);
        return () => {
          window.clearTimeout(FC), window.clearTimeout(IC)
        }
      }), [CC]), FC
    }

    function FF(CC) {
      let {
        shards: FC,
        shardsPerItem: zC
      } = CC;
      return (0, PC.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: zC
        }, ((CC, zC) => (0, PC.jsx)("span", {
          className: NC()("GreenvilleBackpackShard", {
            Filled: zC < FC
          })
        }, zC)))
      })
    }

    function zF(CC) {
      let {
        drop: FC,
        onLanded: zC
      } = CC;
      const IC = (0, wC.useRef)(null);
      return (0, wC.useLayoutEffect)((() => {
        const {
          driftEm: CC,
          spinDeg: wC
        } = FC, cC = IC.current.animate([{
          transform: `translate(${CC}em, -3.2em) rotate(${wC}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*CC}em, -2.4em) rotate(${.7*wC}deg) scale(1.1)`,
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
        return cC.onfinish = () => {
          zC(FC.id)
        }, () => {
          cC.onfinish = null, cC.cancel()
        }
      }), [FC, zC]), (0, PC.jsx)("div", {
        ref: IC,
        className: "GreenvilleBackpackFalling",
        children: (0, PC.jsx)(tC.b, {
          itemName: FC.item,
          amount: 0
        })
      })
    }
    var IF = zC(10923),
      wF = zC(5096),
      cF = zC(1644),
      gF = zC(5542);
    const yF = "gold",
      kF = "Gold Coin";

    function GF() {
      var CC, FC;
      return null !== (CC = null === (FC = (0, wF.l)("currencyAmounts")) || void 0 === FC ? void 0 : FC[yF].amount) && void 0 !== CC ? CC : 0
    }
    const vF = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      pF = [{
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
    let nF = 1;

    function MF(CC) {
      const FC = Math.max(1, Math.min(8, Math.floor(CC))),
        zC = Math.floor(CC / FC),
        IC = [];
      for (let wC = 0; wC < FC; wC++) {
        const cC = -Math.PI / 2 + (1 === FC ? 0 : 2.4 * (wC / (FC - 1) - .5)) + .3 * (Math.random() - .5),
          gC = 40 + 35 * Math.random();
        IC.push({
          id: nF++,
          burst: {
            x: Math.cos(cC) * gC,
            y: Math.sin(cC) * gC
          },
          gold: wC === FC - 1 ? CC - zC * (FC - 1) : zC,
          delayMs: 45 * wC,
          step: wC,
          steps: FC
        })
      }
      return IC
    }

    function NF(CC) {
      var FC;
      let {
        sounds: zC
      } = CC;
      const IC = null === (FC = (0, wF.l)("currencyAmounts")) || void 0 === FC ? void 0 : FC[yF];
      return !IC || IC.hidden ? null : (0, PC.jsx)(iF, {
        gold: IC.amount,
        sounds: zC
      })
    }

    function iF(CC) {
      let {
        gold: FC,
        sounds: zC
      } = CC;
      const IC = (0, JC.d)(),
        [cC, gC] = (0, wC.useState)([]),
        yC = (0, wC.useRef)(null),
        kC = (0, wC.useRef)(null),
        GC = (0, wC.useRef)(null),
        pC = (0, wC.useRef)(null),
        nC = (0, wC.useRef)(FC);
      (0, wC.useLayoutEffect)((() => {
        const CC = FC - nC.current;
        if (nC.current = FC, !(CC <= 0) && (zC.onGain(), !IC && !(0, vC.b)())) {
          const FC = MF(CC);
          gC((CC => [...CC, ...FC.slice(0, Math.max(0, 24 - CC.length))]))
        }
      }), [FC]), (0, wC.useEffect)((() => () => {
        var CC;
        null === (CC = GC.current) || void 0 === CC || CC.cancel()
      }), []), (0, wC.useLayoutEffect)((() => () => {
        gF.g.setInFlight(yF, 0)
      }), []);
      const MC = (0, wC.useCallback)(((CC, FC) => {
          pC.current = FC, zC.onCoinLanded(CC.step, CC.steps), gC((FC => FC.filter((FC => {
            let {
              id: zC
            } = FC;
            return zC !== CC.id
          }))))
        }), [zC]),
        NC = cC.length,
        iC = (0, wC.useRef)(NC);
      (0, wC.useEffect)((() => {
        var CC, FC;
        NC < iC.current && (null === (CC = GC.current) || void 0 === CC || CC.cancel(), GC.current = (null !== (FC = pC.current) && void 0 !== FC ? FC : yC.current).animate(0 === NC ? pF : vF, {
          duration: 0 === NC ? 380 : 160,
          easing: "ease-out"
        }));
        iC.current = NC
      }), [NC]);
      const fC = cC.reduce(((CC, FC) => CC + FC.gold), 0);
      return (0, wC.useLayoutEffect)((() => {
        gF.g.setInFlight(yF, fC)
      }), [fC]), (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)(cF.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleGoldPurse",
          children: (0, PC.jsxs)("div", {
            ref: yC,
            className: "GreenvilleGoldPurseBody",
            children: [(0, PC.jsx)("span", {
              ref: kC,
              className: "GreenvilleGoldPurseIcon",
              children: (0, PC.jsx)(tC.b, {
                itemName: kF,
                amount: 0
              })
            }), (0, PC.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, IF.e)(Math.max(0, FC - fC))
            })]
          })
        }), (0, xC.createPortal)(cC.map((CC => (0, PC.jsx)(tF, {
          coin: CC,
          target: kC,
          onLanded: MC
        }, CC.id))), (0, DC.h)())]
      })
    }

    function tF(CC) {
      let {
        coin: FC,
        target: zC,
        onLanded: IC
      } = CC;
      const cC = (0, wC.useRef)(null),
        [gC] = (0, wC.useState)((() => gF.g.getLanding(yF))),
        [yC, kC] = (0, wC.useState)(null !== gC);
      return (0, wC.useEffect)((() => {
        const CC = (null !== gC && void 0 !== gC ? gC : zC.current).getBoundingClientRect(),
          {
            burst: wC
          } = FC,
          yC = window.innerWidth / 2,
          GC = window.innerHeight / 2,
          vC = CC.left + CC.width / 2,
          pC = CC.top + CC.height / 2,
          nC = cC.current.animate([{
            transform: `translate(${yC}px, ${GC}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${yC+.7*wC.x}px, ${GC+.7*wC.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${yC+wC.x}px, ${GC+wC.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${yC+wC.x}px, ${GC+wC.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${vC}px, ${pC}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: FC.delayMs,
            fill: "both"
          });
        let MC = nC;
        MC.onfinish = () => {
          IC(FC, gC)
        };
        const NC = gF.g.subscribe((() => {
          var CC;
          if (null === gC || MC !== nC || gF.g.hasLanding(yF, gC)) return;
          const wC = zC.current.getBoundingClientRect();
          nC.commitStyles(), MC = cC.current.animate([{
            transform: `translate(${wC.left+wC.width/2}px, ${wC.top+wC.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + FC.delayMs - Number(null !== (CC = nC.currentTime) && void 0 !== CC ? CC : 0)),
            easing: "ease-in",
            fill: "both"
          }), MC.onfinish = () => {
            IC(FC, null)
          }, nC.onfinish = null, nC.cancel(), kC(!1)
        }));
        return () => {
          NC(), MC.onfinish = null, MC.cancel()
        }
      }), [FC, zC, gC, IC]), (0, PC.jsx)("div", {
        ref: cC,
        className: NC()("GreenvilleGoldCoin", {
          IntoMenu: yC
        }),
        children: (0, PC.jsx)(tC.b, {
          itemName: kF,
          amount: 0
        })
      })
    }
    var JF = zC(46025);
    class fF {
      constructor(CC) {
        this.onTimedOut = CC, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JF.d;
        this.timer ??= setTimeout(this.onTimeout, CC)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class UF {
      constructor(CC, FC) {
        this.send = CC, this.onAnswersTimedOut = FC, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const CC = performance.now();
          for (; this.unanswered.length > 0 && CC - this.unanswered[0].sentAtMs >= JF.d;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new fF(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((CC => {
          let {
            request: FC
          } = CC;
          return FC
        }))
      }
      isEmpty() {
        return 0 === this.unanswered.length
      }
      push(CC) {
        const FC = this.nextId++;
        this.unanswered.push({
          request: CC,
          id: FC,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(CC, FC)
      }
      takeAnswer(CC) {
        const FC = this.unanswered.findIndex((FC => FC.id === CC));
        if (-1 === FC) return null;
        const {
          request: zC
        } = this.unanswered[FC];
        return this.unanswered.splice(0, FC + 1), this.waitForOldest(), zC
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + JF.d - performance.now()))
      }
    }
    class SF {
      constructor(CC, FC, zC) {
        this.confirmed = CC, this.send = FC, this.onAnswersTimedOut = zC, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new fF(this.onAnswerTimeout)
      }
      confirm(CC) {
        this.confirmed = CC
      }
      getLastPending() {
        var CC, FC;
        return null !== (CC = this.held) && void 0 !== CC ? CC : null === (FC = this.sent) || void 0 === FC ? void 0 : FC.Ii
      }
      getLatest() {
        var CC;
        return null !== (CC = this.getLastPending()) && void 0 !== CC ? CC : this.confirmed
      }
      isEmpty() {
        return void 0 === this.sent
      }
      push(CC) {
        void 0 === this.sent ? this.sendPick(CC) : this.held = CC
      }
      takeAnswer(CC, FC) {
        var zC;
        this.confirmed = FC, CC === (null === (zC = this.sent) || void 0 === zC ? void 0 : zC.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(CC) {
        this.sent = {
          Ii: CC,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(CC, this.sent.id)
      }
      sendHeld() {
        const CC = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== CC && CC !== this.confirmed && (this.sendPick(CC), !0)
      }
    }
    class PF {
      constructor(CC, FC, zC) {
        this.closed = CC, this.sp = FC, this.menu = zC, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = CC
      }
      getView() {
        return this.view
      }
      show(CC) {
        this.set(CC), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(CC) {
        this.view = CC, this.sp(CC)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const WF = "greenvilleDepotView",
      VF = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class aF extends PF {
      constructor(CC, FC, zC) {
        super(VF, CC, FC), this.picks = void 0, this.select = CC => {
          this.set({
            ...this.getView(),
            selected: CC
          })
        }, this.Ii = CC => {
          const FC = this.getView();
          CC !== FC.picked && (this.picks.push(CC), this.set({
            ...FC,
            picked: CC,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const CC = this.getView();
          CC.open && this.set({
            ...CC,
            picked: this.picks.getLatest()
          })
        }, this.picks = new SF(0, zC, this.onAnswersTimedOut)
      }
      Mn(CC) {
        if ("openDepot" === CC[0]) {
          const FC = CC[4];
          null !== FC && this.picks.takeAnswer(FC, CC[2]);
          const zC = this.getView();
          if (null !== FC && !zC.open) return;
          this.picks.confirm(CC[2]);
          const IC = this.picks.getLatest(),
            wC = !zC.open;
          this.show({
            open: !0,
            explosives: CC[1],
            picked: IC,
            selected: wC ? IC : zC.selected,
            level: CC[3],
            line: wC ? "demolitionDepotIntro" : zC.line
          })
        } else "closeDepot" !== CC[0] && "hide" !== CC[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var HF = zC(1918),
      RF = zC(1992),
      OF = zC(40069),
      bF = zC(7106),
      xF = zC(2715),
      ZF = zC(7836);

    function EF(CC) {
      var FC;
      let {
        item: zC,
        className: IC
      } = CC;
      return (0, PC.jsx)(xF.d, {
        className: IC,
        text: null !== (FC = (0, OF.displayNameOf)((0, bF.e)(zC))) && void 0 !== FC ? FC : zC
      })
    }

    function QF(CC) {
      let {
        item: FC
      } = CC;
      return (0, PC.jsx)(tC.b, {
        itemName: FC,
        amount: 0
      })
    }

    function DF(CC) {
      let {
        open: FC,
        onDismiss: zC,
        title: IC,
        className: wC,
        headerExtra: cC,
        tabs: gC,
        status: yC,
        children: kC
      } = CC;
      const GC = `${wC}Title`;
      return (0, PC.jsx)(ZF.e, {
        show: FC,
        close: zC,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, PC.jsxs)("section", {
          className: NC()("GreenvilleBoard", wC),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": GC,
          children: [(0, PC.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, PC.jsx)("h2", {
              id: GC,
              className: "VisuallyHidden",
              children: IC
            }), cC, (0, PC.jsx)(RF.m, {
              onClick: zC
            })]
          }), gC, (0, PC.jsx)("div", {
            className: "GreenvilleBoardBody",
            "data-pad-tab-panel": !0,
            children: kC
          }), yC && (0, PC.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, PC.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: yC.speaker
            }), yC.line]
          })]
        })
      })
    }

    function uF(CC) {
      let {
        tabs: FC,
        selected: zC,
        onSelect: IC
      } = CC;
      return (0, PC.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: FC.map((CC => {
          const FC = CC.id === zC;
          return (0, PC.jsxs)("button", {
            type: "button",
            className: NC()("GreenvilleBoardTab", {
              Selected: FC
            }),
            "aria-pressed": FC,
            "data-pad-tab": !0,
            "data-pad-selected": FC ? "true" : void 0,
            onClick: () => {
              IC(CC.id)
            },
            children: [CC.label, CC.badge]
          }, CC.id)
        }))
      })
    }

    function qF(CC) {
      let {
        className: FC,
        roomy: zC = !1,
        children: IC
      } = CC;
      return (0, PC.jsx)("div", {
        className: NC()("GreenvilleBoardTiles", FC, {
          Roomy: zC
        }),
        style: zC ? {
          "--tile-columns": (cC = wC.Children.count(IC), cC <= 3 ? cC : Math.min(4, Math.ceil(cC / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: IC
      });
      var cC
    }

    function dF(CC) {
      let {
        icon: FC,
        name: zC,
        selected: IC,
        locked: wC = !1,
        className: cC,
        onSelect: gC,
        children: yC
      } = CC;
      return (0, PC.jsxs)("button", {
        type: "button",
        className: NC()("GreenvilleBoardTile", cC, {
          Selected: IC,
          Locked: wC
        }),
        "aria-pressed": IC,
        "data-pad-default-focus": IC || void 0,
        onClick: gC,
        children: [(0, PC.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: FC
        }), (0, PC.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: zC
        }), yC]
      })
    }

    function hF(CC) {
      let {
        icon: FC,
        name: zC,
        badges: IC,
        children: wC
      } = CC;
      return (0, PC.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, PC.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, PC.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, PC.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: FC
            })
          }), (0, PC.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, PC.jsx)("h3", {
              children: zC
            }), IC && (0, PC.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: IC
            })]
          })]
        }), wC]
      })
    }

    function TF(CC) {
      let {
        level: FC
      } = CC;
      const {
        t: zC
      } = (0, QC.D)();
      return (0, PC.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, PC.jsx)(HF.d, {
          name: "lock"
        }), zC("greenvilleGame:boardLevelBadge", {
          level: FC
        })]
      })
    }

    function BF() {
      const {
        t: CC
      } = (0, QC.D)();
      return (0, PC.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: CC("greenvilleGame:demolitionDepotPicked")
      })
    }

    function XF(CC) {
      let {
        line: FC,
        picked: zC,
        level: IC
      } = CC;
      const wC = FC[3];
      return (0, PC.jsxs)(PC.Fragment, {
        children: [zC && (0, PC.jsx)(BF, {}), wC > IC && (0, PC.jsx)(TF, {
          level: wC
        })]
      })
    }

    function mF(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)(), wC = FC.selected, cC = FC.explosives[wC], [gC, yC, kC, GC, vC] = cC, pC = wC === FC.picked, nC = GC > FC.level;
      return (0, PC.jsxs)(hF, {
        icon: (0, PC.jsx)(QF, {
          item: gC
        }),
        name: IC(`greenvilleGame:${yC}`),
        badges: nC && (0, PC.jsx)(TF, {
          level: GC
        }),
        children: [(0, PC.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: IC(`greenvilleGame:${kC}`)
        }), (0, PC.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: IC("greenvilleGame:demolitionDepotMaxLive", {
            count: vC
          })
        }), (0, PC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [pC && (0, PC.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: IC("greenvilleGame:demolitionDepotPicked")
          }), !pC && (0, PC.jsx)(RF.h, {
            disabled: nC,
            onClick: () => {
              zC.Ii(wC)
            },
            children: IC("greenvilleGame:demolitionDepotLoad")
          }), nC && (0, PC.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: IC("greenvilleGame:demolitionDepotLocked", {
              level: GC
            })
          })]
        })]
      })
    }

    function LF(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, fC.g)(WF, FC.getView()),
        {
          t: IC
        } = (0, QC.D)();
      return 0 === zC.explosives.length ? null : (0, PC.jsxs)(DF, {
        open: zC.open,
        onDismiss: FC.dismiss,
        title: IC("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, PC.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: IC("greenvilleGame:demolitionDepotLevel", {
            level: zC.level
          })
        }),
        status: {
          speaker: IC("greenvilleGame:demolitionGrubnikName"),
          line: IC(`greenvilleGame:${zC.line}`)
        },
        children: [(0, PC.jsx)(qF, {
          roomy: !0,
          children: zC.explosives.map(((CC, wC) => {
            const [cC, gC, yC, kC, GC] = CC;
            return (0, PC.jsxs)(dF, {
              icon: (0, PC.jsx)(QF, {
                item: cC
              }),
              name: IC(`greenvilleGame:${gC}`),
              selected: wC === zC.selected,
              locked: kC > zC.level,
              className: NC()("GreenvilleDepotCrate", {
                Picked: wC === zC.picked
              }),
              onSelect: () => {
                FC.select(wC)
              },
              children: [(0, PC.jsx)(XF, {
                line: CC,
                picked: wC === zC.picked,
                level: zC.level
              }), (0, PC.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: IC("greenvilleGame:demolitionDepotMaxLive", {
                  count: GC
                })
              }), (0, PC.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: IC(`greenvilleGame:${yC}`)
              })]
            }, cC)
          }))
        }), (0, PC.jsx)(mF, {
          view: zC,
          controller: FC
        })]
      })
    }
    const lF = "greenvilleGarageView",
      eF = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class sF extends PF {
      constructor(CC, FC, zC) {
        super(eF, CC, FC), this.picks = void 0, this.select = CC => {
          this.set({
            ...this.getView(),
            selected: CC
          })
        }, this.Ii = CC => {
          CC !== this.picks.getLastPending() && (this.picks.push(CC), this.set({
            ...this.getView(),
            out: CC,
            awaiting: !this.picks.isEmpty(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const CC = this.getView();
          CC.open && this.set({
            ...CC,
            out: this.picks.getLatest(),
            awaiting: !this.picks.isEmpty()
          })
        }, this.picks = new SF(null, zC, this.onAnswersTimedOut)
      }
      Mn(CC) {
        if ("open" === CC[0]) {
          var FC;
          const zC = CC[3];
          null !== zC && this.picks.takeAnswer(zC, CC[2]);
          const IC = this.getView();
          if (null !== zC && !IC.open) return;
          this.picks.confirm(CC[2]);
          const wC = CC[1],
            cC = this.picks.getLatest(),
            gC = !IC.open;
          this.show({
            open: !0,
            cars: wC,
            out: cC,
            awaiting: !this.picks.isEmpty(),
            selected: gC ? null !== (FC = null !== cC && void 0 !== cC ? cC : wC[0]) && void 0 !== FC ? FC : null : IC.selected,
            line: gC ? "dealershipGarageIntro" : IC.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function jF() {
      const {
        t: CC
      } = (0, QC.D)();
      return (0, PC.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: CC("greenvilleGame:dealershipGarageOut")
      })
    }

    function KF(CC) {
      let {
        car: FC,
        out: zC,
        awaiting: IC,
        controller: wC
      } = CC;
      const {
        t: cC
      } = (0, QC.D)();
      return (0, PC.jsx)(hF, {
        icon: (0, PC.jsx)(QF, {
          item: FC
        }),
        name: (0, PC.jsx)(EF, {
          item: FC
        }),
        children: (0, PC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [zC && (0, PC.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: cC("greenvilleGame:dealershipGarageOut")
          }), (0, PC.jsx)(RF.h, {
            disabled: zC && IC,
            onClick: () => {
              wC.Ii(FC)
            },
            children: cC(zC ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function YF(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, fC.g)(lF, FC.getView()),
        {
          t: IC
        } = (0, QC.D)(),
        wC = 0 === zC.cars.length;
      return (0, PC.jsxs)(DF, {
        open: zC.open,
        onDismiss: FC.dismiss,
        title: IC("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: IC("greenvilleGame:dealershipDelName"),
          line: IC(wC ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${zC.line}`)
        },
        children: [!wC && (0, PC.jsx)(qF, {
          roomy: !0,
          children: zC.cars.map((CC => {
            const IC = CC === zC.out;
            return (0, PC.jsx)(dF, {
              icon: (0, PC.jsx)(QF, {
                item: CC
              }),
              name: (0, PC.jsx)(EF, {
                item: CC
              }),
              selected: CC === zC.selected,
              className: NC()("GreenvilleGarageBay", {
                Out: IC
              }),
              onSelect: () => {
                FC.select(CC)
              },
              children: IC && (0, PC.jsx)(jF, {})
            }, CC)
          }))
        }), null !== zC.selected && (0, PC.jsx)(KF, {
          car: zC.selected,
          out: zC.selected === zC.out,
          awaiting: zC.awaiting,
          controller: FC
        })]
      })
    }
    const rF = {
        kind: "intro"
      },
      AF = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: rF
      };

    function oF(CC) {
      let [FC, zC, IC, wC, cC, gC] = CC;
      return {
        slot: FC,
        titleKey: zC,
        items: IC,
        exp: wC,
        gold: cC,
        accepted: gC,
        ready: IC.every((CC => {
          let [, FC, zC] = CC;
          return zC >= FC
        }))
      }
    }

    function Cz(CC, FC) {
      return "sell" === CC.action ? {
        lumberAction: "sell",
        lumberSellItem: CC.item,
        greenvilleLumberRequestId: FC
      } : {
        lumberAction: CC.action,
        lumberSlot: CC.slot,
        greenvilleLumberRequestId: FC
      }
    }

    function Fz(CC, FC) {
      return "sell" === FC.action ? Iz(CC, FC.item) : "accept" === FC.action ? zz(CC, FC.slot) : "track" === FC.action ? {
        ...CC,
        tracked: FC.slot
      } : {
        ...CC,
        delivering: [...CC.delivering, FC.slot]
      }
    }

    function zz(CC, FC) {
      var zC;
      const IC = CC.orders[FC];
      return {
        ...CC,
        tracked: null !== (zC = CC.tracked) && void 0 !== zC ? zC : FC,
        orders: CC.orders.map((CC => CC === IC ? {
          ...CC,
          accepted: !0
        } : CC)),
        sellLines: CC.sellLines.map((CC => {
          const [FC, zC, wC] = CC, cC = IC.items.find((CC => {
            let [zC] = CC;
            return zC === FC
          }));
          return void 0 === cC ? CC : [FC, Math.max(0, zC - cC[1]), wC]
        }))
      }
    }

    function Iz(CC, FC) {
      const zC = CC.sellLines.map((CC => {
        const [zC, , IC] = CC;
        return null !== FC && FC !== zC ? CC : [zC, 0, IC]
      }));
      return {
        ...CC,
        sellLines: zC
      }
    }

    function wz(CC, FC, zC) {
      if ("deliver" === CC.action) {
        const [, IC] = FC[1][CC.slot];
        return zC[1][CC.slot][5] ? null : {
          kind: "delivered",
          titleKey: IC
        }
      }
      if ("sell" !== CC.action) return null;
      let IC = 0;
      return FC[3].forEach(((FC, wC) => {
        let [cC, gC] = FC;
        null !== CC.item && CC.item !== cC || (IC += Math.max(0, gC - zC[3][wC][1]))
      })), IC > 0 ? {
        kind: "bought",
        count: IC
      } : null
    }
    const cz = "greenvilleLumberMillView",
      gz = "greenvilleLumberTrackerView";
    class yz extends PF {
      constructor(CC, FC, zC, IC) {
        super(AF, CC, zC), this.publishTracker = FC, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = rF, this.selectTab = CC => {
          this.tab = CC, this.set({
            ...this.getView(),
            tab: CC
          })
        }, this.selectOrder = CC => {
          this.selectedSlot = CC, this.set({
            ...this.getView(),
            selectedSlot: CC
          })
        }, this.selectWood = CC => {
          this.selectedWood = CC, this.set({
            ...this.getView(),
            selectedWood: CC
          })
        }, this.accept = CC => {
          this.findOrder(CC).accepted || this.queue({
            action: "accept",
            slot: CC
          })
        }, this.track = CC => {
          this.getView().tracked !== CC && this.findOrder(CC).accepted && this.queue({
            action: "track",
            slot: CC
          })
        }, this.deliver = CC => {
          const FC = this.findOrder(CC);
          FC.accepted && FC.ready && !this.getView().delivering.includes(CC) && this.queue({
            action: "deliver",
            slot: CC
          })
        }, this.sell = CC => {
          this.getView().sellLines.some((FC => {
            let [zC, IC] = FC;
            return IC > 0 && (null === CC || CC === zC)
          })) && this.queue({
            action: "sell",
            item: CC
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new UF(((CC, FC) => {
          IC(Cz(CC, FC))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Mn(CC) {
        if ("open" === CC[0]) {
          const zC = CC[5],
            IC = null === zC ? null : this.commands.takeAnswer(zC),
            wC = !this.getView().open;
          if (null !== zC && wC) return;
          if (wC) this.onReopened(CC);
          else if (null !== IC) {
            var FC;
            this.line = null !== (FC = wz(IC, this.board, CC)) && void 0 !== FC ? FC : this.line
          }
          this.board = CC, this.show(this.getBoardView())
        } else "close" === CC[0] ? this.close() : (this.tracker = null === CC[1] ? null : oF(CC[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(CC) {
        return this.getView().orders.find((FC => FC.slot === CC))
      }
      onReopened(CC) {
        let [, FC, , zC] = CC;
        const IC = FC.map(oF).find((CC => CC.accepted && CC.ready)),
          wC = zC.findIndex((CC => {
            let [, FC] = CC;
            return FC > 0
          }));
        void 0 === IC && -1 !== wC || (this.tab = "orders"), void 0 !== IC && (this.selectedSlot = IC.slot), -1 === wC || this.selectedWood < zC.length && zC[this.selectedWood][1] > 0 || (this.selectedWood = wC), this.line = rF
      }
      getBoardView() {
        const [, CC, FC, zC, IC] = this.board;
        let wC = {
          open: !0,
          orders: CC.map(oF),
          tracked: FC,
          sellLines: zC,
          level: IC,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const cC of this.commands.getPending()) wC = Fz(wC, cC);
        return wC
      }
      queue(CC) {
        this.commands.push(CC), this.set(this.getBoardView())
      }
    }
    var kz = zC(1889),
      Gz = zC(2808);

    function vz(CC) {
      let {
        amount: FC,
        fullAmount: zC = FC,
        item: IC = kF,
        held: wC,
        inTile: cC = !1,
        iconRef: gC
      } = CC;
      return (0, PC.jsx)(kz.g, {
        delayShow: 200,
        hoverOnly: cC,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, PC.jsx)(pz, {
          item: IC,
          amount: FC,
          held: wC
        }),
        children: (0, PC.jsxs)("span", {
          className: NC()("GreenvilleBoardChip", {
            Short: void 0 !== wC && wC < FC
          }),
          children: [(0, PC.jsx)("span", {
            ref: gC,
            className: "GreenvilleBoardChipIcon",
            children: (0, PC.jsx)(QF, {
              item: IC
            })
          }), zC > FC && (0, PC.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: zC.toLocaleString()
          }), FC.toLocaleString()]
        })
      })
    }

    function pz(CC) {
      let {
        item: FC,
        amount: zC,
        held: IC
      } = CC;
      const {
        t: wC
      } = (0, QC.D)(), cC = (0, Gz.j)("itemInfo", (CC => CC[FC]));
      return (0, PC.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, PC.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, PC.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, PC.jsx)(QF, {
              item: FC
            })
          }), (0, PC.jsx)(EF, {
            item: FC,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === cC || void 0 === cC ? void 0 : cC.description) && (0, PC.jsx)(xF.d, {
          text: cC.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== IC && (0, PC.jsxs)("div", {
          className: NC()("GreenvilleChipTooltipHeld", {
            Short: IC < zC
          }),
          children: [(0, PC.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: wC("greenvilleGame:boardYouHave")
          }), (0, PC.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, PC.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: IC.toLocaleString()
            }), ` / ${zC.toLocaleString()}`]
          }), (0, PC.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, PC.jsx)("span", {
              style: {
                width: (zC > 0 ? 100 * Math.min(1, IC / zC) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function nz(CC) {
      let {
        children: FC
      } = CC;
      const zC = (0, wC.useRef)(null);
      (0, gF.k)(yF, zC);
      const IC = (0, gF.m)(yF, GF());
      return (0, PC.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [FC, (0, PC.jsx)(vz, {
          amount: IC,
          iconRef: zC
        })]
      })
    }

    function Mz(CC, FC, zC) {
      const IC = (0, wC.useRef)({
          slot: CC,
          accepted: FC
        }),
        cC = (0, wC.useRef)(-1 / 0);
      return (0, wC.useLayoutEffect)((() => {
        IC.current.slot === CC && IC.current.accepted && !FC && (cC.current = performance.now()), IC.current = {
          slot: CC,
          accepted: FC
        }
      }), [CC, FC]), () => {
        performance.now() - cC.current >= 500 && zC(CC)
      }
    }
    const Nz = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function iz(CC, FC) {
      return CC.accepted ? CC.ready ? "Ready" : CC.slot === FC ? "Tracking" : "Accepted" : "New"
    }

    function tz(CC) {
      let {
        state: FC
      } = CC;
      const {
        t: zC
      } = (0, QC.D)();
      return (0, PC.jsx)("span", {
        className: NC()("GreenvilleBoardBadge GreenvilleLumberState", FC, {
          Muted: "Accepted" === FC
        }),
        children: zC(`greenvilleGame:${Nz[FC]}`)
      })
    }

    function Jz(CC) {
      let {
        order: FC
      } = CC;
      return (0, PC.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: FC.items.map((CC => {
          let [FC, zC, IC] = CC;
          const wC = IC >= zC;
          return (0, PC.jsxs)("span", {
            className: NC()("GreenvilleLumberNeed", {
              Met: wC
            }),
            children: [(0, PC.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, PC.jsx)(QF, {
                item: FC
              })
            }), (0, PC.jsx)(EF, {
              item: FC,
              className: "GreenvilleLumberNeedName"
            }), (0, PC.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(IC, zC).toLocaleString(), "/", zC.toLocaleString()]
            }), (0, PC.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: wC && "\u2713"
            })]
          }, FC)
        }))
      })
    }

    function fz(CC) {
      let {
        order: FC,
        inTile: zC = !1
      } = CC;
      const {
        t: IC
      } = (0, QC.D)();
      return (0, PC.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, PC.jsx)(vz, {
          amount: FC.gold,
          inTile: zC
        }), (0, PC.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: IC("greenvilleGame:boardExpGain", {
            exp: FC.exp
          })
        })]
      })
    }

    function Uz(CC) {
      let {
        view: FC,
        order: zC,
        controller: IC
      } = CC;
      const {
        t: wC
      } = (0, QC.D)(), {
        slot: cC,
        items: gC,
        accepted: yC,
        ready: kC
      } = zC, GC = Mz(cC, yC, IC.accept), vC = gC.reduce(((CC, FC) => {
        let [, zC, IC] = FC;
        return CC + Math.max(0, zC - IC)
      }), 0);
      return (0, PC.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!yC && (0, PC.jsx)(RF.h, {
          onClick: GC,
          children: wC("greenvilleGame:lumberBoardAccept")
        }), yC && (0, PC.jsx)(RF.q, {
          disabled: !kC,
          loading: FC.delivering.includes(cC),
          onClick: () => {
            IC.deliver(cC)
          },
          children: wC("greenvilleGame:lumberBoardDeliver")
        }), yC && !kC && (0, PC.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: wC("greenvilleGame:lumberBoardDeliverMissing", {
            count: vC
          })
        }), yC && cC !== FC.tracked && (0, PC.jsx)(RF.bb, {
          onClick: () => {
            IC.track(cC)
          },
          children: wC("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function Sz(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)(), wC = FC.orders[FC.selectedSlot], cC = iz(wC, FC.tracked), gC = wC.accepted && wC.slot === FC.tracked;
      return (0, PC.jsxs)(hF, {
        icon: (0, PC.jsx)(QF, {
          item: wC.items[0][0]
        }),
        name: IC(`greenvilleGame:${wC.titleKey}`),
        badges: (0, PC.jsxs)(PC.Fragment, {
          children: [(0, PC.jsx)(tz, {
            state: cC
          }), gC && "Ready" === cC && (0, PC.jsx)(tz, {
            state: "Tracking"
          })]
        }),
        children: [(0, PC.jsx)(Jz, {
          order: wC
        }), (0, PC.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: IC("greenvilleGame:lumberBoardReward")
            }), (0, PC.jsx)("dd", {
              children: (0, PC.jsx)(fz, {
                order: wC
              })
            })]
          })
        }), (0, PC.jsx)(Uz, {
          view: FC,
          order: wC,
          controller: zC
        })]
      })
    }

    function Pz(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)();
      return (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)(qF, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: FC.orders.map((CC => {
            const wC = iz(CC, FC.tracked);
            return (0, PC.jsxs)(dF, {
              icon: (0, PC.jsx)(QF, {
                item: CC.items[0][0]
              }),
              name: IC(`greenvilleGame:${CC.titleKey}`),
              selected: CC.slot === FC.selectedSlot,
              className: NC()("GreenvilleLumberTicket", wC),
              onSelect: () => {
                zC.selectOrder(CC.slot)
              },
              children: [(0, PC.jsx)(tz, {
                state: wC
              }), (0, PC.jsx)(Jz, {
                order: CC
              }), (0, PC.jsx)(fz, {
                order: CC,
                inTile: !0
              })]
            }, CC.slot)
          }))
        }), (0, PC.jsx)(Sz, {
          view: FC,
          controller: zC
        })]
      })
    }

    function Wz(CC, FC) {
      let zC = 0,
        IC = 0;
      for (const wC of CC.orders)
        if (wC.accepted)
          for (const [CC, cC, gC] of wC.items) CC === FC && (zC += cC, IC = gC);
      return Math.min(zC, IC)
    }

    function Vz(CC) {
      let {
        item: FC
      } = CC;
      return (0, PC.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, PC.jsx)(QF, {
          item: FC
        })
      })
    }

    function az(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)(), [wC, cC, gC] = FC.sellLines[FC.selectedWood], yC = Wz(FC, wC), kC = FC.sellLines.some((CC => {
        let [, FC] = CC;
        return FC > 0
      }));
      return (0, PC.jsxs)(hF, {
        icon: (0, PC.jsx)(Vz, {
          item: wC
        }),
        name: (0, PC.jsx)(EF, {
          item: wC
        }),
        badges: cC > 0 && (0, PC.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: IC("greenvilleGame:lumberBoardSellHeld", {
            count: cC
          })
        }),
        children: [(0, PC.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: IC("greenvilleGame:boardYouHave")
            }), (0, PC.jsx)("dd", {
              children: (yC + cC).toLocaleString()
            })]
          }), (0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: IC("greenvilleGame:lumberBoardSellKept")
            }), (0, PC.jsx)("dd", {
              children: yC.toLocaleString()
            })]
          }), (0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: IC("greenvilleGame:lumberBoardSellSpare")
            }), (0, PC.jsx)("dd", {
              className: NC()("GreenvilleLumberSpare", {
                None: 0 === cC
              }),
              children: cC.toLocaleString()
            })]
          }), (0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: IC("greenvilleGame:lumberBoardSellEach")
            }), (0, PC.jsx)("dd", {
              children: (0, PC.jsx)(vz, {
                amount: gC
              })
            })]
          })]
        }), (0, PC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, PC.jsxs)(RF.q, {
            disabled: 0 === cC,
            onClick: () => {
              zC.sell(wC)
            },
            children: [cC > 0 && IC("greenvilleGame:lumberBoardSell", {
              count: cC
            }), 0 === cC && IC(yC > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, PC.jsx)(RF.h, {
            disabled: !kC,
            onClick: () => {
              zC.sell(null)
            },
            children: IC("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Hz(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)();
      return (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)(qF, {
          className: "GreenvilleLumberWoodPile",
          children: FC.sellLines.map(((CC, wC) => {
            let [cC, gC, yC] = CC;
            return (0, PC.jsxs)(dF, {
              icon: (0, PC.jsx)(Vz, {
                item: cC
              }),
              name: (0, PC.jsx)(EF, {
                item: cC
              }),
              selected: wC === FC.selectedWood,
              className: NC()("GreenvilleLumberWood", {
                Spare: gC > 0
              }),
              onSelect: () => {
                zC.selectWood(wC)
              },
              children: [gC > 0 && (0, PC.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: IC("greenvilleGame:lumberBoardSellHeld", {
                  count: gC
                })
              }), (0, PC.jsx)(vz, {
                amount: yC,
                inTile: !0
              })]
            }, cC)
          }))
        }), (0, PC.jsx)(az, {
          view: FC,
          controller: zC
        })]
      })
    }

    function Rz(CC) {
      const {
        t: FC
      } = (0, QC.D)();
      return "delivered" === CC.kind ? FC("greenvilleGame:lumberTimbertoothThanks", {
        order: FC(`greenvilleGame:${CC.titleKey}`)
      }) : "bought" === CC.kind ? FC("greenvilleGame:lumberTimbertoothBought", {
        count: CC.count
      }) : FC("greenvilleGame:lumberBoardIntro")
    }

    function Oz(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, fC.g)(cz, FC.getView()),
        {
          t: IC
        } = (0, QC.D)(),
        wC = Rz(zC.line);
      if (0 === zC.orders.length) return null;
      const cC = zC.orders.filter((CC => CC.accepted && CC.ready)).length,
        gC = zC.sellLines.reduce(((CC, FC) => {
          let [, zC] = FC;
          return CC + zC
        }), 0);
      return (0, PC.jsxs)(DF, {
        open: zC.open,
        onDismiss: FC.dismiss,
        title: IC("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, PC.jsx)(nz, {
          children: (0, PC.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: IC("greenvilleGame:lumberBoardLevel", {
              level: zC.level
            })
          })
        }),
        tabs: (0, PC.jsx)(uF, {
          tabs: [{
            id: "orders",
            label: IC("greenvilleGame:lumberBoardOrders"),
            badge: cC > 0 && (0, PC.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: IC("greenvilleGame:lumberBoardReadyCount", {
                count: cC
              })
            })
          }, {
            id: "sell",
            label: IC("greenvilleGame:lumberBoardSellHeading"),
            badge: gC > 0 && (0, PC.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: IC("greenvilleGame:lumberBoardSellHeld", {
                count: gC
              })
            })
          }],
          selected: zC.tab,
          onSelect: FC.selectTab
        }),
        status: {
          speaker: IC("greenvilleGame:lumberTimbertoothName"),
          line: wC
        },
        children: ["orders" === zC.tab && (0, PC.jsx)(Pz, {
          view: zC,
          controller: FC
        }), "sell" === zC.tab && (0, PC.jsx)(Hz, {
          view: zC,
          controller: FC
        })]
      })
    }

    function bz(CC) {
      let {
        controller: FC
      } = CC;
      (0, fC.g)(gz, null);
      const {
        t: zC
      } = (0, QC.D)(), IC = FC.getTracker();
      return null === IC ? null : (0, PC.jsxs)(cF.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, PC.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: zC(`greenvilleGame:${IC.titleKey}`)
        }), (0, PC.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: IC.items.map((CC => {
            let [FC, zC, IC] = CC;
            return (0, PC.jsxs)("li", {
              className: NC()("GreenvilleTrackerRow", {
                Done: IC >= zC
              }),
              children: [(0, PC.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, PC.jsx)(tC.b, {
                  itemName: FC,
                  amount: 0
                })
              }), (0, PC.jsx)(EF, {
                item: FC,
                className: "GreenvilleTrackerLabel"
              }), (0, PC.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(IC, zC), "/", zC]
              })]
            }, FC)
          }))
        }), IC.ready && (0, PC.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: zC("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const xz = "greenvilleOreBuyerView",
      Zz = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Ez extends PF {
      constructor(CC, FC, zC) {
        super(Zz, CC, FC), this.sales = void 0, this.serverLines = [], this.select = CC => {
          this.set({
            ...this.getView(),
            selected: CC
          })
        }, this.sell = CC => {
          this.getView().lines.some((FC => {
            let [zC, , , IC] = FC;
            return IC > 0 && (null === CC || CC === zC)
          })) && (this.sales.push(CC), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const CC = this.getView();
          CC.open && this.set({
            ...CC,
            lines: this.getLines()
          })
        }, this.sales = new UF(zC, this.onAnswersTimedOut)
      }
      Mn(CC) {
        if ("close" !== CC[0]) {
          const [, FC, zC] = CC, IC = "open" === CC[0] ? CC[3] : null;
          null !== IC && this.sales.takeAnswer(IC);
          const wC = this.getView();
          if ((null !== IC || "refresh" === CC[0]) && !wC.open) return;
          this.serverLines = FC;
          const cC = FC.findIndex((CC => CC[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: wC.open ? wC.selected : Math.max(0, cC),
            level: zC
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const CC = this.sales.getPending();
        return this.serverLines.map((FC => {
          const [zC, IC, wC, , cC] = FC;
          return CC.some((CC => null === CC || CC === zC)) ? [zC, IC, wC, 0, cC] : FC
        }))
      }
    }

    function Qz(CC) {
      let {
        line: FC,
        level: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)(), [, , wC, cC, gC] = FC;
      return (0, PC.jsxs)(PC.Fragment, {
        children: [cC > 0 && (0, PC.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: IC("greenvilleGame:oreBuyerHeld", {
            count: cC
          })
        }), wC > zC && (0, PC.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, PC.jsx)(HF.d, {
            name: "lock"
          }), IC("greenvilleGame:boardLevelBadge", {
            level: wC
          })]
        }), wC <= zC && gC && (0, PC.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: IC("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Dz(CC) {
      let {
        line: FC
      } = CC;
      return (0, PC.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, PC.jsx)(QF, {
          item: FC[0]
        })
      })
    }

    function uz(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)(), wC = FC.lines[FC.selected], [cC, gC, yC, kC, GC] = wC, vC = yC > FC.level, pC = FC.lines.some((CC => CC[3] > 0));
      return (0, PC.jsxs)(hF, {
        icon: (0, PC.jsx)(Dz, {
          line: wC
        }),
        name: (0, PC.jsx)(EF, {
          item: cC
        }),
        badges: (0, PC.jsx)(Qz, {
          line: wC,
          level: FC.level
        }),
        children: [(0, PC.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: IC("greenvilleGame:boardYouHave")
            }), (0, PC.jsx)("dd", {
              className: NC()("GreenvilleOreHeld", {
                None: 0 === kC
              }),
              children: kC.toLocaleString()
            })]
          }), (0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: IC("greenvilleGame:oreBuyerPriceEach")
            }), (0, PC.jsx)("dd", {
              children: (0, PC.jsx)(vz, {
                amount: gC
              })
            })]
          })]
        }), GC && (0, PC.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: IC("greenvilleGame:oreBuyerLegendary")
        }), vC && (0, PC.jsxs)(PC.Fragment, {
          children: [(0, PC.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: IC("greenvilleGame:oreBuyerLocked", {
              level: yC
            })
          }), (0, PC.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: IC("greenvilleGame:oreBuyerTip")
          })]
        }), (0, PC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, PC.jsxs)(RF.q, {
            disabled: 0 === kC,
            onClick: () => {
              zC.sell(cC)
            },
            children: [kC > 0 && IC("greenvilleGame:oreBuyerSell", {
              count: kC
            }), 0 === kC && IC("greenvilleGame:oreBuyerSellNone")]
          }), (0, PC.jsx)(RF.h, {
            disabled: !pC,
            onClick: () => {
              zC.sell(null)
            },
            children: IC("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function qz(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, fC.g)(xz, FC.getView()),
        {
          t: IC
        } = (0, QC.D)();
      return 0 === zC.lines.length ? null : (0, PC.jsxs)(DF, {
        open: zC.open,
        onDismiss: FC.dismiss,
        title: IC("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, PC.jsx)(nz, {
          children: (0, PC.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: IC("greenvilleGame:oreBuyerLevel", {
              level: zC.level
            })
          })
        }),
        status: {
          speaker: IC("greenvilleGame:oreBuyerName"),
          line: IC("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, PC.jsx)(qF, {
          roomy: !0,
          children: zC.lines.map(((CC, IC) => {
            const [wC, cC, gC, yC, kC] = CC;
            return (0, PC.jsxs)(dF, {
              icon: (0, PC.jsx)(Dz, {
                line: CC
              }),
              name: (0, PC.jsx)(EF, {
                item: wC
              }),
              selected: IC === zC.selected,
              locked: gC > zC.level && 0 === yC,
              className: NC()("GreenvilleOreTile", {
                Legendary: kC
              }),
              onSelect: () => {
                FC.select(IC)
              },
              children: [(0, PC.jsx)(Qz, {
                line: CC,
                level: zC.level
              }), (0, PC.jsx)(vz, {
                amount: cC,
                inTile: !0
              })]
            }, wC)
          }))
        }), (0, PC.jsx)(uz, {
          view: zC,
          controller: FC
        })]
      })
    }
    const dz = {
      kind: "greet"
    };

    function hz(CC) {
      return CC.every((CC => {
        let [, , FC, zC] = CC;
        return zC >= FC
      }))
    }

    function Tz(CC) {
      let [FC, zC, IC, wC, cC, gC] = CC;
      return {
        slot: FC,
        nameKey: zC,
        needs: IC,
        exp: wC,
        gold: cC,
        accepted: gC,
        ready: hz(IC)
      }
    }

    function Bz(CC, FC) {
      return "sell" !== CC.action ? {
        farmAction: CC.action,
        farmSlot: CC.slot,
        greenvilleFarmRequestId: FC
      } : CC.all ? {
        farmAction: "sellAll",
        greenvilleFarmRequestId: FC
      } : null === CC.kind ? {
        farmAction: "sell",
        farmSellItem: null,
        greenvilleFarmRequestId: FC
      } : {
        farmAction: CC.kind.golden ? "sellGolden" : "sell",
        farmSellItem: CC.kind.item,
        greenvilleFarmRequestId: FC
      }
    }

    function Xz(CC, FC) {
      let [, , zC, IC] = CC;
      return FC ? zC : zC - IC
    }

    function mz(CC, FC) {
      let [zC, IC] = CC;
      return zC === FC.item && null !== IC === FC.golden
    }

    function Lz(CC, FC) {
      return (FC.golden ? CC.goldenLines : CC.sellLines).find((CC => mz(CC, FC)))
    }

    function lz(CC, FC) {
      return "sell" === FC.action ? rz(sz(CC, FC.kind, FC.all)) : "accept" === FC.action ? Kz(CC, FC.slot) : "track" === FC.action ? {
        ...CC,
        tracked: FC.slot
      } : rz(Yz(CC, FC.slot))
    }

    function ez(CC) {
      return CC.filter((CC => {
        let [, , FC] = CC;
        return FC > 0
      }))
    }

    function sz(CC, FC, zC) {
      const IC = CC => {
        if (null !== FC && !mz(CC, FC)) return CC;
        const [IC, wC, cC, gC, yC] = CC;
        return [IC, wC, cC - Xz(CC, zC), zC ? 0 : gC, yC]
      };
      return {
        ...CC,
        sellLines: CC.sellLines.map(IC),
        goldenLines: ez(CC.goldenLines.map(IC))
      }
    }

    function jz(CC, FC) {
      let [zC, IC] = FC;
      return CC.find((CC => {
        let [FC, wC] = CC;
        return FC === zC && wC === IC
      }))
    }

    function Kz(CC, FC) {
      var zC;
      const {
        needs: IC
      } = CC.orders[FC], wC = CC => {
        const [FC, zC, wC, cC, gC] = CC, yC = jz(IC, CC);
        return yC ? [FC, zC, wC, Math.min(wC, cC + yC[2]), gC] : CC
      };
      return {
        ...CC,
        tracked: null !== (zC = CC.tracked) && void 0 !== zC ? zC : FC,
        orders: CC.orders.map((CC => CC.slot === FC ? {
          ...CC,
          accepted: !0
        } : CC)),
        sellLines: CC.sellLines.map(wC),
        goldenLines: CC.goldenLines.map(wC)
      }
    }

    function Yz(CC, FC) {
      const {
        needs: zC
      } = CC.orders[FC], IC = CC => {
        const [FC, IC, wC, cC, gC] = CC, yC = jz(zC, CC);
        return yC ? [FC, IC, wC - yC[2], cC - yC[2], gC] : CC
      };
      return {
        ...CC,
        sellLines: CC.sellLines.map(IC),
        goldenLines: ez(CC.goldenLines.map(IC)),
        delivering: [...CC.delivering, FC]
      }
    }

    function rz(CC) {
      const FC = (FC, zC) => {
          const IC = (null === zC ? CC.sellLines : CC.goldenLines).find((CC => {
            let [zC] = CC;
            return zC === FC
          }));
          return IC ? IC[2] : 0
        },
        zC = CC.orders.map((zC => {
          if (CC.delivering.includes(zC.slot)) return zC;
          const IC = zC.needs.map((CC => {
            let [zC, IC, wC] = CC;
            return [zC, IC, wC, FC(zC, IC)]
          }));
          return {
            ...zC,
            needs: IC,
            ready: hz(IC)
          }
        }));
      return {
        ...CC,
        orders: zC
      }
    }

    function Az(CC) {
      let [, , , FC, zC] = CC;
      return [...FC, ...zC].reduce(((CC, FC) => {
        let [, , zC] = FC;
        return CC + zC
      }), 0)
    }

    function oz(CC, FC, zC) {
      const IC = zC[6] - FC[6];
      if (IC <= 0) return null;
      if ("deliver" === CC.action) return {
        kind: "delivered",
        nameKey: FC[1][CC.slot][1],
        gold: IC
      };
      const wC = Az(FC) - Az(zC);
      return "sell" === CC.action && wC > 0 ? {
        kind: "sold",
        count: wC,
        gold: IC
      } : null
    }
    const CI = "greenvilleFarmBoardView",
      FI = "greenvilleFarmTrackerView",
      zI = {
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
        line: dz
      };
    class II extends PF {
      constructor(CC, FC, zC, IC) {
        super(zI, CC, zC), this.publishTracker = FC, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = dz, this.selectTab = CC => {
          this.tab = CC, this.set(this.getBoardView())
        }, this.selectOrder = CC => {
          this.selectedOrder = CC, this.set(this.getBoardView())
        }, this.selectProduce = CC => {
          this.selectedProduce = CC, this.set(this.getBoardView())
        }, this.accept = CC => {
          this.getView().orders[CC].accepted || this.queue({
            action: "accept",
            slot: CC
          })
        }, this.track = CC => {
          const FC = this.getView();
          FC.tracked !== CC && FC.orders[CC].accepted && this.queue({
            action: "track",
            slot: CC
          })
        }, this.deliver = CC => {
          const FC = this.getView(),
            zC = FC.orders[CC];
          zC.accepted && zC.ready && !FC.delivering.includes(CC) && this.queue({
            action: "deliver",
            slot: CC
          })
        }, this.sell = (CC, FC) => {
          this.queueSale({
            item: CC,
            golden: FC
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new UF(((CC, FC) => {
          IC(Bz(CC, FC))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Mn(CC) {
        if ("open" === CC[0]) {
          const zC = CC[7],
            IC = null === zC ? null : this.commands.takeAnswer(zC),
            wC = !this.getView().open;
          if (null !== zC && wC) return;
          const cC = this.board;
          if (this.board = CC, wC) this.onReopened();
          else if (null !== IC) {
            var FC;
            this.line = null !== (FC = oz(IC, cC, CC)) && void 0 !== FC ? FC : this.line
          }
          this.show(this.settleView())
        } else "close" === CC[0] ? this.close() : (this.tracker = null === CC[1] ? null : Tz(CC[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = dz;
        const CC = this.toView(this.board).orders.find((CC => CC.accepted && CC.ready));
        CC && (this.tab = "orders", this.selectedOrder = CC.slot)
      }
      queueSale(CC, FC) {
        const {
          sellLines: zC,
          goldenLines: IC
        } = this.getView();
        [...zC, ...IC].some((zC => Xz(zC, FC) > 0 && (null === CC || mz(zC, CC)))) && this.queue({
          action: "sell",
          kind: CC,
          all: FC
        })
      }
      toView(CC) {
        let [, FC, zC, IC, wC, cC] = CC;
        return {
          open: !0,
          orders: FC.map(Tz),
          tracked: zC,
          sellLines: IC,
          goldenLines: wC,
          level: cC,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let CC = this.toView(this.board);
        for (const FC of this.commands.getPending()) CC = lz(CC, FC);
        return {
          ...CC,
          selectedProduce: this.pickProduce(CC)
        }
      }
      settleView() {
        const CC = this.getBoardView();
        return this.commands.isEmpty() && (this.selectedProduce = CC.selectedProduce), CC
      }
      pickProduce(CC) {
        var FC, zC;
        const IC = this.selectedProduce;
        if (IC && Lz(CC, IC)) return IC;
        if (IC) return {
          item: IC.item,
          golden: !1
        };
        const [wC, cC] = null !== (FC = null !== (zC = CC.goldenLines[0]) && void 0 !== zC ? zC : CC.sellLines.find((CC => {
          let [, , FC] = CC;
          return FC > 0
        }))) && void 0 !== FC ? FC : CC.sellLines[0];
        return {
          item: wC,
          golden: null !== cC
        }
      }
      queue(CC) {
        this.commands.push(CC), this.set(this.getBoardView())
      }
    }
    var wI = zC(2014);

    function cI() {
      const CC = (0, wC.useRef)(null);
      return (0, wI.e)(CC), (0, PC.jsx)("span", {
        ref: CC,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function gI(CC) {
      let {
        item: FC,
        golden: zC
      } = CC;
      return (0, PC.jsx)("span", {
        className: NC()("GreenvilleFarmProduce", {
          Golden: zC
        }),
        children: (0, PC.jsx)(QF, {
          item: FC
        })
      })
    }

    function yI(CC) {
      let {
        item: FC,
        goldenNameKey: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)();
      return null !== zC ? (0, PC.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: IC(zC)
      }) : (0, PC.jsx)(EF, {
        item: FC
      })
    }
    const kI = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function GI(CC, FC) {
      return CC.accepted ? CC.ready ? "Ready" : FC ? "Tracking" : "Accepted" : "New"
    }

    function vI(CC) {
      return CC.needs.some((CC => {
        let [, FC] = CC;
        return null !== FC
      }))
    }

    function pI(CC) {
      let {
        order: FC
      } = CC;
      const [zC, IC] = FC.needs[0];
      return (0, PC.jsx)(gI, {
        item: zC,
        golden: null !== IC
      })
    }

    function nI(CC) {
      let {
        state: FC
      } = CC;
      const {
        t: zC
      } = (0, QC.D)();
      return (0, PC.jsx)("span", {
        className: NC()("GreenvilleBoardBadge GreenvilleFarmState", FC),
        children: zC(kI[FC])
      })
    }

    function MI(CC) {
      let {
        needs: FC
      } = CC;
      return (0, PC.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: FC.map((CC => {
          let [FC, zC, IC, wC] = CC;
          const cC = wC >= IC;
          return (0, PC.jsxs)("span", {
            className: NC()("GreenvilleFarmNeed", {
              Met: cC,
              Golden: null !== zC
            }),
            children: [(0, PC.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, PC.jsx)(gI, {
                item: FC,
                golden: null !== zC
              })
            }), (0, PC.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, PC.jsx)(yI, {
                item: FC,
                goldenNameKey: zC
              })
            }), (0, PC.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [cC && "\u2713 ", Math.min(wC, IC), "/", IC]
            })]
          }, `${FC}|${zC}`)
        }))
      })
    }

    function NI(CC) {
      let {
        order: FC,
        inTile: zC = !1
      } = CC;
      const {
        t: IC
      } = (0, QC.D)();
      return (0, PC.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, PC.jsx)(vz, {
          amount: FC.gold,
          inTile: zC
        }), (0, PC.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: IC("greenvilleGame:boardExpGain", {
            exp: FC.exp
          })
        })]
      })
    }

    function iI(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)(), wC = FC.orders[FC.selectedOrder], {
        slot: cC,
        nameKey: gC,
        needs: yC,
        accepted: kC,
        ready: GC
      } = wC, vC = cC === FC.tracked, pC = Mz(cC, kC, zC.accept), nC = yC.reduce(((CC, FC) => {
        let [, , zC, IC] = FC;
        return CC + Math.max(0, zC - IC)
      }), 0);
      return (0, PC.jsxs)(hF, {
        icon: (0, PC.jsx)(pI, {
          order: wC
        }),
        name: IC(gC),
        badges: (0, PC.jsxs)(PC.Fragment, {
          children: [(0, PC.jsx)(nI, {
            state: GI(wC, vC)
          }), vI(wC) && (0, PC.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: IC("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, PC.jsx)(MI, {
          needs: yC
        }), (0, PC.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: IC("greenvilleGame:farmBoardReward")
            }), (0, PC.jsx)("dd", {
              children: (0, PC.jsx)(NI, {
                order: wC
              })
            })]
          })
        }), (0, PC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!kC && (0, PC.jsx)(RF.h, {
            onClick: pC,
            children: IC("greenvilleGame:farmOrderAccept")
          }), kC && vC && (0, PC.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, PC.jsx)(HF.d, {
              name: "crosshairs"
            }), IC("greenvilleGame:farmOrderTracking")]
          }), kC && !vC && (0, PC.jsx)(RF.bb, {
            onClick: () => {
              zC.track(cC)
            },
            children: IC("greenvilleGame:farmOrderTrack")
          }), kC && (0, PC.jsx)(RF.q, {
            disabled: !GC,
            loading: FC.delivering.includes(cC),
            onClick: () => {
              zC.deliver(cC)
            },
            children: IC("greenvilleGame:farmOrderDeliver")
          }), kC && !GC && (0, PC.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: IC("greenvilleGame:farmBoardMissing", {
              count: nC
            })
          })]
        })]
      })
    }

    function tI(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)();
      return (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)(qF, {
          roomy: !0,
          children: FC.orders.map((CC => (0, PC.jsxs)(dF, {
            icon: (0, PC.jsx)(pI, {
              order: CC
            }),
            name: IC(CC.nameKey),
            selected: CC.slot === FC.selectedOrder,
            className: NC()("GreenvilleFarmBasket", {
              WantsGolden: vI(CC)
            }),
            onSelect: () => {
              zC.selectOrder(CC.slot)
            },
            children: [(0, PC.jsx)(nI, {
              state: GI(CC, CC.slot === FC.tracked)
            }), (0, PC.jsx)(MI, {
              needs: CC.needs
            }), (0, PC.jsx)(NI, {
              order: CC,
              inTile: !0
            })]
          }, CC.slot)))
        }), (0, PC.jsx)(iI, {
          view: FC,
          controller: zC
        })]
      })
    }

    function JI(CC) {
      let {
        line: FC,
        selected: zC,
        onSelect: IC
      } = CC;
      const [wC, cC, gC, , yC] = FC, kC = null !== cC;
      return (0, PC.jsxs)(dF, {
        icon: (0, PC.jsx)(gI, {
          item: wC,
          golden: kC
        }),
        name: (0, PC.jsx)(yI, {
          item: wC,
          goldenNameKey: cC
        }),
        selected: zC,
        className: NC()("GreenvilleFarmCrate", {
          Golden: kC,
          Empty: 0 === gC
        }),
        onSelect: IC,
        children: [kC && (0, PC.jsx)(cI, {}), gC > 0 && (0, PC.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", gC]
        }), (0, PC.jsx)(vz, {
          amount: yC,
          inTile: !0
        })]
      })
    }

    function fI(CC) {
      let {
        view: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)(), wC = [...FC.sellLines, ...FC.goldenLines], cC = wC.some((CC => Xz(CC, !1) > 0)), gC = wC.some((CC => Xz(CC, !0) > 0));
      return (0, PC.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, PC.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: IC("greenvilleGame:farmBoardPrices")
        }), (0, PC.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, PC.jsx)(RF.h, {
            disabled: !cC,
            onClick: zC.sellSpare,
            children: IC("greenvilleGame:farmStallSellSurplus")
          }), (0, PC.jsx)(RF.V, {
            disabled: !gC,
            onClick: zC.sellAll,
            children: IC("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function UI(CC) {
      let {
        line: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)(), [wC, cC, gC, yC, kC] = FC, GC = null !== cC, vC = Xz(FC, !1);
      return (0, PC.jsxs)(hF, {
        icon: (0, PC.jsx)(gI, {
          item: wC,
          golden: GC
        }),
        name: (0, PC.jsx)(yI, {
          item: wC,
          goldenNameKey: cC
        }),
        badges: GC && (0, PC.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: IC("greenvilleGame:farmBoardGolden")
        }),
        children: [GC && (0, PC.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: IC("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, PC.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: IC("greenvilleGame:boardYouHave")
            }), (0, PC.jsx)("dd", {
              children: gC
            })]
          }), yC > 0 && (0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: IC("greenvilleGame:farmBoardKept")
            }), (0, PC.jsx)("dd", {
              children: yC
            })]
          }), (0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: IC("greenvilleGame:farmBoardSpare")
            }), (0, PC.jsx)("dd", {
              children: vC
            })]
          }), (0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: IC("greenvilleGame:farmBoardPriceEach")
            }), (0, PC.jsx)("dd", {
              children: (0, PC.jsx)(vz, {
                amount: kC
              })
            })]
          })]
        }), (0, PC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [vC > 0 && (0, PC.jsx)(RF.q, {
            onClick: () => {
              zC.sell(wC, GC)
            },
            children: IC("greenvilleGame:farmBoardSell", {
              count: vC
            })
          }), 0 === gC && (0, PC.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: IC("greenvilleGame:farmStallNothing")
          }), gC > 0 && 0 === vC && (0, PC.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: IC("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function SI(CC) {
      let {
        view: FC,
        produce: zC,
        controller: IC
      } = CC;
      const {
        t: wC
      } = (0, QC.D)(), cC = CC => {
        const [FC, wC] = CC;
        return (0, PC.jsx)(JI, {
          line: CC,
          selected: mz(CC, zC),
          onSelect: () => {
            IC.selectProduce({
              item: FC,
              golden: null !== wC
            })
          }
        }, `${FC}|${null!==wC}`)
      };
      return (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsxs)(qF, {
          children: [(0, PC.jsx)(fI, {
            view: FC,
            controller: IC
          }), FC.goldenLines.length > 0 && (0, PC.jsxs)(PC.Fragment, {
            children: [(0, PC.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: wC("greenvilleGame:farmBoardGoldenCrops")
            }), FC.goldenLines.map(cC), (0, PC.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), FC.sellLines.map(cC)]
        }), (0, PC.jsx)(UI, {
          line: Lz(FC, zC),
          controller: IC
        })]
      })
    }

    function PI(CC) {
      const {
        t: FC
      } = (0, QC.D)();
      return "delivered" === CC.kind ? FC("greenvilleGame:tillieDelivered", {
        order: FC(CC.nameKey),
        gold: CC.gold
      }) : "sold" === CC.kind ? FC("greenvilleGame:tillieSold", {
        count: CC.count,
        gold: CC.gold
      }) : FC("greenvilleGame:tillieGreet")
    }

    function WI(CC) {
      return CC.orders.filter((CC => CC.accepted && CC.ready)).length
    }

    function VI(CC) {
      let {
        controller: FC
      } = CC;
      const zC = (0, fC.g)(CI, FC.getView()),
        {
          t: IC
        } = (0, QC.D)(),
        wC = PI(zC.line),
        cC = zC.selectedProduce;
      if (null === cC) return null;
      const gC = WI(zC);
      return (0, PC.jsxs)(DF, {
        open: zC.open,
        onDismiss: FC.dismiss,
        title: IC("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, PC.jsx)(nz, {
          children: (0, PC.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: IC("greenvilleGame:farmBoardLevel", {
              level: zC.level
            })
          })
        }),
        tabs: (0, PC.jsx)(uF, {
          tabs: [{
            id: "orders",
            label: IC("greenvilleGame:farmBoardOrdersTab"),
            badge: gC > 0 && (0, PC.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: IC("greenvilleGame:farmBoardReadyCount", {
                count: gC
              })
            })
          }, {
            id: "stall",
            label: IC("greenvilleGame:farmBoardStallTab")
          }],
          selected: zC.tab,
          onSelect: FC.selectTab
        }),
        status: {
          speaker: IC("greenvilleGame:farmTillieName"),
          line: wC
        },
        children: ["orders" === zC.tab && (0, PC.jsx)(tI, {
          view: zC,
          controller: FC
        }), "stall" === zC.tab && (0, PC.jsx)(SI, {
          view: zC,
          produce: cC,
          controller: FC
        })]
      })
    }
    var aI = zC(66124);

    function HI(CC) {
      let {
        controller: FC
      } = CC;
      (0, fC.g)(FI, null);
      const {
        t: zC
      } = (0, QC.D)(), IC = FC.getTracker();
      return null === IC ? null : (0, PC.jsxs)(cF.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, PC.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: zC(IC.nameKey)
        }), (0, PC.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: IC.needs.map((CC => {
            let [FC, IC, wC, cC] = CC;
            return (0, PC.jsxs)("li", {
              className: NC()("GreenvilleTrackerRow", {
                Done: cC >= wC,
                Golden: null !== IC
              }),
              children: [(0, PC.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, PC.jsx)(tC.b, {
                  itemName: FC,
                  amount: 0
                })
              }), (0, PC.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === IC ? (0, aI.h)(zC, FC) : zC(IC)
              }), (0, PC.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(cC, wC), "/", wC]
              })]
            }, `${FC}|${IC}`)
          }))
        }), IC.ready && (0, PC.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: zC("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const RI = "greenvillePlaceView",
      OI = "greenvilleMoodView";
    class bI {
      constructor(CC, FC) {
        this.publishPlace = CC, this.publishMood = FC, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Mn(CC) {
        const FC = performance.now();
        switch (CC[0]) {
          case "hudMood": {
            const [, zC, IC, wC, cC, gC, yC] = CC;
            return this.mood = {
              energy: zC,
              earningsPercent: IC,
              breakEvenEnergy: wC,
              restedEndsAt: cC > 0 ? FC + cC : 0,
              adBoosted: gC,
              luckPercent: yC
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [FC, zC, IC] = CC;
            this.place = {
              kind: FC,
              place: zC,
              levels: IC
            };
            break
          }
          case "hudJob": {
            const [FC, zC, IC, wC, cC, gC, yC, kC, GC] = CC;
            this.place = {
              kind: FC,
              place: zC,
              job: IC,
              level: wC,
              expInto: cC,
              expNeeded: gC,
              status: null === yC ? null : xI(yC),
              next: null === kC ? null : {
                item: kC[0],
                nameKey: kC[1],
                level: kC[2]
              },
              stats: GC.map((CC => {
                let [FC, zC, IC, wC] = CC;
                return {
                  stat: FC,
                  value: zC,
                  max: IC,
                  boosted: wC
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [zC, IC, wC, cC, gC, yC, kC, GC, vC] = CC;
            this.place = {
              kind: zC,
              houseName: IC,
              ownerName: wC,
              isOwner: cC,
              visitorsAllowed: gC,
              pvp: yC,
              parkour: kC,
              runStartedAt: GC < 0 ? null : this.getRunStart(FC - GC),
              bestTimes: vC.map((CC => {
                let [FC, zC] = CC;
                return {
                  playerName: FC,
                  seconds: zC
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [FC, zC, IC] = CC;
            this.place = {
              kind: FC,
              eliminations: zC,
              wins: IC
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(CC) {
        var FC;
        const zC = "hudHome" === (null === (FC = this.place) || void 0 === FC ? void 0 : FC.kind) ? this.place.runStartedAt : null;
        return null !== zC && Math.abs(zC - CC) < 500 ? zC : CC
      }
    }

    function xI(CC) {
      switch (CC[0]) {
        case "hudTier":
          return {
            kind: CC[0], tierKey: CC[1], locked: CC[2]
          };
        case "hudBay":
          return {
            kind: CC[0], materialKey: CC[1], objectKey: CC[2], percent: CC[3]
          };
        case "hudBayEmpty":
          return {
            kind: CC[0]
          };
        case "hudFarmTier":
          return {
            kind: CC[0], goldenPercent: CC[1]
          }
      }
    }
    var ZI = zC(7226),
      EI = zC(1470),
      QI = zC(1245),
      DI = zC(3981),
      uI = zC(1628),
      qI = zC(990);
    const dI = JSON.parse('{"c":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"e":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      hI = qI.j.yn,
      TI = 1e3 * hI,
      BI = hI,
      XI = BI + 2 * hI,
      mI = 4 * XI + BI;

    function LI(CC, FC, zC) {
      return FC >= CC.x0 && FC <= CC.x1 && zC >= CC.z0 && zC <= CC.z1
    }
    const lI = dI.e,
      eI = Object.fromEntries(Object.entries(dI.c).map((CC => {
        let [FC, {
          name: zC
        }] = CC;
        return [FC, zC]
      })));

    function sI(CC, FC) {
      return [TI + BI + CC * XI, TI + BI + FC * XI]
    }

    function jI() {
      const CC = [];
      lI.forEach(((FC, zC) => {
        FC.forEach(((FC, IC) => {
          if ("residential" !== FC.kind) return;
          const [wC, cC] = sI(IC, zC);
          for (const [zC, gC, yC] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) CC.push({
            chunk: [wC / hI + zC, 0, cC / hI + gC],
            facing: yC,
            neighbourhood: FC.name
          })
        }))
      }));
      const FC = TI + mI / 2,
        zC = CC => {
          let {
            chunk: zC
          } = CC;
          return Math.hypot(zC[0] * hI + hI / 2 - FC, zC[2] * hI + hI / 2 - FC)
        };
      return CC.sort(((CC, FC) => zC(CC) - zC(FC)))
    }

    function KI(CC, FC, zC) {
      const IC = CC[0] * hI,
        wC = CC[2] * hI,
        cC = hI / 2 + .5;
      return "north" === FC ? [IC + cC, wC - zC] : [IC + hI - cC, wC + hI + zC]
    }
    const YI = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      rI = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function AI(CC, FC) {
      switch (FC) {
        case "quarry":
          return eI.quarry;
        case "demolitionYard":
          return eI.industry;
        case "marketStreet":
          return eI.market;
        case "farm":
          return eI.farm;
        case "lumberMill":
          return eI.lumberMill;
        case "supermarket":
          return CC("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return CC(`greenvilleGame:${FC}`)
      }
    }

    function oI(CC, FC, zC, IC, wC) {
      if (IC) return {
        key: "sewers",
        name: CC("greenvilleGame:placeSewers"),
        eyebrow: null
      };
      switch (FC.kind) {
        case "hudTown":
          return "city" !== FC.place ? {
            key: FC.place,
            name: CC(`greenvilleGame:${FC.place}`),
            eyebrow: null
          } : "tile" === zC.kind ? {
            key: `place|${eI[zC.district]}`,
            name: eI[zC.district],
            eyebrow: null
          } : "outside" === zC.kind ? {
            key: "city|outside",
            name: CC("greenvilleGame:placeGreenville"),
            eyebrow: null
          } : null;
        case "hudJob": {
          const zC = AI(CC, FC.place);
          return {
            key: `place|${zC}`,
            name: zC,
            eyebrow: null
          }
        }
        case "hudHome": {
          const zC = FC.isOwner ? CC("greenvilleGame:placeYourHouse") : CC("greenvilleGame:homePlayersHouse", {
              player: (0, uI.f)(FC.ownerName, wC)
            }),
            IC = `home|${FC.ownerName}|${FC.houseName}`;
          return null === FC.houseName ? {
            key: IC,
            name: zC,
            eyebrow: null
          } : {
            key: IC,
            name: FC.houseName,
            eyebrow: zC
          }
        }
        case "hudSpleef":
          return {
            key: "spleef", name: CC("greenvilleGame:placeSpleef"), eyebrow: null
          }
      }
    }

    function Cw(CC) {
      let {
        controller: FC,
        children: zC
      } = CC;
      (0, fC.g)(RI, null);
      const [IC, cC] = (0, wC.useState)(null), [gC, yC] = (0, wC.useState)(null);
      (0, ZI.y)(gC, ".RightElements"), Fw(IC);
      const kC = FC.getPlace(),
        GC = "hudTown" === (null === kC || void 0 === kC ? void 0 : kC.kind) ? kC : null;
      return (0, PC.jsx)(iC.e, {
        placement: "topRight",
        children: (0, PC.jsx)("div", {
          ref: cC,
          className: "GreenvilleHudColumn",
          children: (0, PC.jsxs)("div", {
            ref: yC,
            className: "GreenvilleHudColumnStack",
            children: [zC, GC && (0, PC.jsx)(Iw, {
              levels: GC.levels
            }), "hudJob" === (null === kC || void 0 === kC ? void 0 : kC.kind) && (0, PC.jsx)(ww, {
              job: kC
            }), "hudHome" === (null === kC || void 0 === kC ? void 0 : kC.kind) && kC.bestTimes.length > 0 && (0, PC.jsx)(gw, {
              home: kC
            }), "hudSpleef" === (null === kC || void 0 === kC ? void 0 : kC.kind) && (0, PC.jsx)(cF.d, {
              level: 3,
              surface: "hud",
              className: "GreenvilleTrackerCard",
              children: (0, PC.jsx)(zw, {
                rows: [
                  ["greenvilleGame:spleefEliminations", kC.eliminations],
                  ["greenvilleGame:spleefWins", kC.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Fw(CC) {
      const FC = (0, DI.f)(iC.o),
        zC = (0, QI.q)(EI.t);
      (0, wC.useLayoutEffect)((() => {
        if (!CC || null === FC || !zC) return;
        const IC = new ResizeObserver((() => {
          CC.style.setProperty("--greenville-top-bar-below", `${Math.ceil(FC-CC.getBoundingClientRect().top)}px`)
        }));
        return IC.observe(CC, {
          box: "border-box"
        }), () => {
          IC.disconnect(), CC.style.removeProperty("--greenville-top-bar-below")
        }
      }), [CC, FC, zC])
    }

    function zw(CC) {
      let {
        rows: FC
      } = CC;
      const {
        t: zC
      } = (0, QC.D)();
      return (0, PC.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: FC.map((CC => {
          let [FC, IC] = CC;
          return (0, PC.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, PC.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: zC(FC)
            }), (0, PC.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, IF.e)(IC)
            })]
          }, FC)
        }))
      })
    }

    function Iw(CC) {
      let {
        levels: FC
      } = CC;
      const {
        t: zC
      } = (0, QC.D)();
      return (0, PC.jsxs)(cF.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, PC.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: zC("greenvilleGame:jobs")
        }), (0, PC.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: IC.map(((CC, IC) => {
            const wC = FC[IC],
              cC = zC(`greenvilleGame:${CC}`);
            return (0, PC.jsxs)("li", {
              className: NC()("GreenvilleJobsStripJob", {
                Max: wC >= 50
              }),
              "aria-label": zC("greenvilleGame:jobLevel", {
                job: cC,
                level: wC
              }),
              children: [(0, PC.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, PC.jsx)(tC.b, {
                  itemName: YI[CC],
                  amount: 0
                })
              }), (0, PC.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: cC
              }), (0, PC.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: zC("greenvilleGame:levelShort", {
                  level: wC
                })
              })]
            }, CC)
          }))
        })]
      })
    }

    function ww(CC) {
      let {
        job: {
          stats: FC,
          next: zC
        }
      } = CC;
      const {
        t: IC
      } = (0, QC.D)();
      return (0, PC.jsxs)(PC.Fragment, {
        children: [FC.length > 0 && (0, PC.jsx)(cF.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard",
          children: (0, PC.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: FC.map((CC => {
              let {
                stat: FC,
                value: zC,
                max: wC,
                boosted: cC
              } = CC;
              return (0, PC.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, PC.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: IC(rI[FC])
                }), (0, PC.jsxs)("span", {
                  className: NC()("GreenvilleTrackerValue", {
                    Boosted: cC
                  }),
                  children: [(0, IF.e)(zC), null !== wC && `/${(0,IF.e)(wC)}`]
                })]
              }, FC)
            }))
          })
        }), null !== zC && (0, PC.jsxs)(cF.d, {
          level: 3,
          surface: "hud",
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, PC.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: IC("greenvilleGame:nextUnlock")
          }), (0, PC.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, PC.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, PC.jsx)(tC.b, {
                itemName: zC.item,
                amount: 0
              })
            }), (0, PC.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, PC.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: IC(zC.nameKey)
              }), (0, PC.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: IC("greenvilleGame:unlockAtLevel", {
                  level: zC.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function gw(CC) {
      let {
        home: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: IC
      } = (0, QC.D)(), wC = (0, Gz.k)("hiddenPlayerNames");
      return (0, PC.jsxs)(cF.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: [(0, PC.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, PC.jsx)(HF.d, {
            name: "trophy"
          }), zC("greenvilleGame:parkourBestTimes")]
        }), (0, PC.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: FC.bestTimes.slice(0, 3).map(((CC, FC) => {
            let {
              playerName: cC,
              seconds: gC
            } = CC;
            return (0, PC.jsxs)("li", {
              className: NC()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === FC
              }),
              children: [(0, PC.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: FC + 1
              }), (0, PC.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, uI.f)(cC, wC)
              }), (0, PC.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: zC("greenvilleGame:parkourTime", {
                  seconds: gC.toLocaleString(IC.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${FC}|${cC}`)
          }))
        })]
      })
    }
    const yw = "greenvilleLevelUpsView";
    class kw {
      constructor(CC) {
        this.publishReveals = CC, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = CC => {
          var FC, zC;
          this.dispose(), this.heldAfterToken = null !== (FC = null === (zC = this.reveals[0]) || void 0 === zC ? void 0 : zC.token) && void 0 !== FC ? FC : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), CC)
        }, this.celebrate = (CC, FC) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: CC,
            gold: FC,
            token: ++this.token
          }])
        }, this.revealed = CC => {
          this.setReveals(this.reveals.filter((FC => FC.token !== CC)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((CC => CC.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Mn(CC) {
        const [FC, zC, IC] = CC;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: FC,
          level: zC,
          unlocks: IC.map((CC => {
            let [FC, zC, IC] = CC;
            return {
              item: FC,
              nameKey: zC,
              level: IC
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(CC) {
        this.reveals = CC, this.publishReveals(this.getReveals())
      }
    }
    const Gw = [{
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
      vw = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      pw = Array.from({
        length: 16
      }, ((CC, FC) => ({
        "--angle": 360 * FC / 16 + FC % 3 * 7 + "deg",
        "--distance": 5 + FC % 4 * 1.2 + "rem",
        "--delay": FC % 5 * 30 + "ms"
      })));

    function nw(CC) {
      let {
        controller: FC
      } = CC;
      (0, fC.g)(yw, null);
      const zC = FC.getReveals();
      return 0 === zC.length ? null : (0, xC.createPortal)((0, PC.jsx)(Mw, {
        reveal: zC[0],
        onDone: FC.revealed
      }, zC[0].token), (0, DC.h)())
    }

    function Mw(CC) {
      let {
        reveal: FC,
        onDone: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)(), cC = (0, wC.useRef)(null), gC = "levelUp" === FC.kind ? FC.unlocks : [], yC = 0 === gC.length ? 2600 : 4200;
      return (0, wC.useLayoutEffect)((() => {
        const CC = document.querySelector(".GreenvilleTopBar");
        CC && cC.current.style.setProperty("--top-bar-bottom", `${CC.getBoundingClientRect().bottom}px`)
      }), []), (0, wC.useEffect)((() => {
        const CC = cC.current.animate(Gw, {
          duration: yC,
          fill: "both"
        });
        return CC.onfinish = () => {
          zC(FC.token)
        }, () => {
          CC.onfinish = null, CC.cancel()
        }
      }), [FC, yC, zC]), (0, PC.jsxs)("div", {
        ref: cC,
        className: NC()("GreenvilleLevelUpReveal", {
          Plain: 0 === gC.length
        }),
        style: {
          "--reveal-ms": `${yC}ms`,
          "--unlock-count": gC.length
        },
        role: "status",
        children: [gC.length > 0 && (0, PC.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, PC.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, PC.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, PC.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, PC.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: pw.map(((CC, FC) => (0, PC.jsx)("span", {
                style: CC
              }, FC)))
            }), (0, PC.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: gC.map((CC => (0, PC.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, PC.jsx)(tC.b, {
                  itemName: CC.item,
                  amount: 0
                })
              }, `${CC.level}|${CC.nameKey}`)))
            })]
          })
        }), (0, PC.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === FC.kind && (0, PC.jsx)(Nw, {
            levelUp: FC
          }), "celebration" === FC.kind && (0, PC.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: IC(vw[FC.celebration], {
              gold: (0, IF.e)(FC.gold)
            })
          })]
        })]
      })
    }

    function Nw(CC) {
      let {
        levelUp: {
          job: FC,
          level: zC,
          unlocks: IC
        }
      } = CC;
      const {
        t: wC
      } = (0, QC.D)(), cC = wC(`greenvilleGame:${FC}`);
      return (0, PC.jsxs)(PC.Fragment, {
        children: [IC.length > 0 && (0, PC.jsxs)(PC.Fragment, {
          children: [(0, PC.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: wC("greenvilleGame:levelUpUnlockHeading", {
              job: cC,
              level: 1 === IC.length ? IC[0].level : zC
            })
          }), (0, PC.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: IC.map((CC => (0, PC.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: wC(CC.nameKey)
            }, `${CC.level}|${CC.nameKey}`)))
          })]
        }), 0 === IC.length && (0, PC.jsxs)(PC.Fragment, {
          children: [(0, PC.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: wC("greenvilleGame:levelUpHeading")
          }), (0, PC.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: wC("greenvilleGame:jobLevel", {
              job: cC,
              level: zC
            })
          })]
        })]
      })
    }
    const iw = "greenvilleMarketView";

    function tw(CC) {
      return CC.map((CC => {
        let [FC, zC, IC, wC, cC, gC] = CC;
        return {
          key: `${FC}|${zC}|${IC}|${wC}|${cC}`,
          icon: FC,
          target: [zC, IC, wC],
          item: cC,
          label: gC
        }
      }))
    }

    function Jw(CC, FC) {
      return FC > 0 ? CC + FC : 0
    }
    class fw {
      constructor(CC) {
        this.sp = CC, this.view = null
      }
      getView() {
        return this.view
      }
      Mn(CC) {
        const FC = performance.now();
        switch (CC[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [zC, IC, wC, cC, gC, yC] = CC;
            this.view = {
              job: {
                kind: zC,
                goods: IC,
                shelves: cC,
                speedyEndsAt: Jw(FC, gC),
                onTimeEndsAt: Jw(FC, yC)
              },
              waypoints: tw(wC)
            };
            break
          }
          case "marketStock": {
            const [zC, IC, wC, cC, gC] = CC;
            this.view = {
              job: {
                kind: zC,
                goods: IC,
                shelves: [],
                speedyEndsAt: Jw(FC, cC),
                onTimeEndsAt: Jw(FC, gC)
              },
              waypoints: tw(wC)
            };
            break
          }
          case "marketDeliver": {
            const [zC, IC, wC, cC, gC, yC] = CC;
            this.view = {
              job: {
                kind: zC,
                parcelsLeft: IC,
                delivered: wC,
                gold: cC,
                endsAt: FC + yC
              },
              waypoints: tw(gC)
            };
            break
          }
        }
        this.sp(this.view)
      }
    }
    var Uw = zC(43119);
    const Sw = [{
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

    function Pw(CC) {
      var FC;
      let {
        controller: zC
      } = CC;
      (0, fC.g)(iw, null);
      const IC = null === (FC = zC.getView()) || void 0 === FC ? void 0 : FC.job;
      return "marketDeliver" !== (null === IC || void 0 === IC ? void 0 : IC.kind) ? null : (0, PC.jsx)(iC.e, {
        placement: "topCentre",
        children: (0, PC.jsx)(Ww, {
          endsAt: IC.endsAt,
          delivered: IC.delivered
        })
      })
    }

    function Ww(CC) {
      let {
        endsAt: FC,
        delivered: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)(), cC = (0, Uw.h)(FC), gC = (0, wC.useRef)(null), yC = (0, wC.useRef)(null), kC = (0, wC.useRef)({
        endsAt: FC,
        delivered: zC
      }), [GC, pC] = (0, wC.useState)(null);
      return (0, wC.useLayoutEffect)((() => {
        const CC = zC > kC.current.delivered ? Math.round((FC - kC.current.endsAt) / 1e3) : 0;
        var IC;
        (kC.current = {
          endsAt: FC,
          delivered: zC
        }, CC <= 0) || (pC((FC => {
          var zC;
          return {
            seconds: CC,
            token: (null !== (zC = null === FC || void 0 === FC ? void 0 : FC.token) && void 0 !== zC ? zC : 0) + 1
          }
        })), (0, vC.b)() || (null === (IC = yC.current) || void 0 === IC || IC.cancel(), yC.current = gC.current.animate(Sw, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [FC, zC]), (0, wC.useEffect)((() => () => {
        var CC;
        null === (CC = yC.current) || void 0 === CC || CC.cancel()
      }), []), (0, PC.jsxs)("div", {
        className: NC()("GreenvilleMarketCountdown Market", {
          Urgent: cC < 10
        }),
        role: "timer",
        children: [(0, PC.jsx)("div", {
          ref: gC,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, Uw.b)(cC)
        }), null !== GC && (0, PC.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            pC(null)
          },
          children: IC("greenvilleGame:marketCountdownAdded", {
            seconds: GC.seconds
          })
        }, GC.token)]
      })
    }

    function Vw(CC) {
      var FC;
      let {
        controller: zC
      } = CC;
      (0, fC.g)(iw, null);
      const IC = null === (FC = zC.getView()) || void 0 === FC ? void 0 : FC.job;
      return IC ? (0, PC.jsxs)(cF.d, {
        level: 3,
        surface: "hud",
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === IC.kind && (0, PC.jsx)(Rw, {
          shift: IC
        }), "marketDeliver" !== IC.kind && (0, PC.jsx)(aw, {
          task: IC
        })]
      }) : null
    }

    function aw(CC) {
      let {
        task: FC
      } = CC;
      const {
        t: zC
      } = (0, QC.D)(), IC = "marketPick" === FC.kind && FC.goods.every((CC => {
        let [, FC] = CC;
        return 0 === FC
      }));
      return (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: zC("marketPick" === FC.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, PC.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: FC.goods.map((CC => {
            let [FC, IC, wC] = CC;
            return (0, PC.jsxs)("li", {
              className: NC()("GreenvilleTrackerRow", {
                Done: 0 === IC
              }),
              children: [(0, PC.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, PC.jsx)(tC.b, {
                  itemName: FC,
                  amount: 0
                })
              }), (0, PC.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, aI.h)(zC, FC)
              }), (0, PC.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [wC - IC, "/", wC]
              })]
            }, FC)
          }))
        }), IC && (0, PC.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: zC("greenvilleGame:marketPanelReturn")
        }), (0, PC.jsx)(Hw, {
          speedyEndsAt: FC.speedyEndsAt,
          onTimeEndsAt: FC.onTimeEndsAt
        })]
      })
    }

    function Hw(CC) {
      let {
        speedyEndsAt: FC,
        onTimeEndsAt: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)(), wC = (0, Uw.h)(FC), cC = (0, Uw.h)(zC);
      return wC > 0 ? (0, PC.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: IC("greenvilleGame:marketPanelSpeedy", {
          seconds: wC
        })
      }) : cC > 0 ? (0, PC.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: IC("greenvilleGame:marketPanelOnTime", {
          seconds: cC
        })
      }) : null
    }

    function Rw(CC) {
      let {
        shift: FC
      } = CC;
      const {
        t: zC
      } = (0, QC.D)();
      return (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: zC("greenvilleGame:marketPanelDeliveries")
        }), (0, PC.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, PC.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, PC.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: zC("greenvilleGame:marketPanelParcels")
            }), (0, PC.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: FC.parcelsLeft
            })]
          }), (0, PC.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, PC.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: zC("greenvilleGame:marketPanelDelivered")
            }), (0, PC.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: FC.delivered
            })]
          }), (0, PC.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, PC.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: zC("greenvilleGame:marketPanelEarned")
            }), (0, PC.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, PC.jsx)(tC.b, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, PC.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, IF.e)(FC.gold)
            })]
          })]
        }), 0 === FC.parcelsLeft && (0, PC.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: zC("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var Ow = zC(65940);
    const bw = [1, .8, .2],
      xw = .02,
      Zw = [];
    class Ew {
      constructor(CC, FC) {
        this.api = CC, this.market = FC, this.shelves = Zw, this.goods = new Map
      }
      frame() {
        var CC;
        const FC = null === (CC = this.market.getView()) || void 0 === CC ? void 0 : CC.job,
          zC = "marketPick" === (null === FC || void 0 === FC ? void 0 : FC.kind) ? FC.shelves : Zw;
        if (zC !== this.shelves) {
          this.shelves = zC;
          for (const [CC, FC] of this.goods) {
            zC.some((FC => {
              let [zC] = FC;
              return zC === CC
            })) || (this.disposeMeshes(FC), this.goods.delete(CC))
          }
          for (const [CC, FC] of zC) this.goods.has(CC) || this.goods.set(CC, [this.buildMesh(FC, !1), this.buildMesh(FC, !0)])
        }
      }
      dispose() {
        for (const CC of this.goods.values()) this.disposeMeshes(CC);
        this.goods.clear(), this.shelves = Zw
      }
      buildMesh(CC, FC) {
        const zC = [CC[0], CC[1], CC[2]],
          IC = [],
          wC = [];
        for (let cC = 0; cC < CC.length; cC += 6) {
          const gC = [CC[cC] - zC[0] - xw, CC[cC + 1] - zC[1] - xw, CC[cC + 2] - zC[2] - xw],
            yC = [CC[cC + 3] - zC[0] + xw, CC[cC + 4] - zC[1] + xw, CC[cC + 5] - zC[2] + xw],
            kC = [yC[0] - gC[0], yC[1] - gC[1], yC[2] - gC[2]],
            GC = [(gC[0] + yC[0]) / 2, (gC[1] + yC[1]) / 2, (gC[2] + yC[2]) / 2];
          FC ? (0, Ow.d)(IC, wC, GC, kC, .06) : (0, Ow.h)(IC, wC, GC, kC)
        }
        return this.api.createGameMesh({
          positions: IC,
          indices: wC
        }, {
          rgb: bw,
          alpha: FC ? .85 : .14
        }, zC)
      }
      disposeMeshes(CC) {
        for (const FC of CC) this.api.disposeGameMesh(FC)
      }
    }
    const Qw = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      Dw = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function uw(CC) {
      let {
        market: FC,
        markers: zC
      } = CC;
      (0, fC.g)(iw, null);
      const IC = FC.getView();
      if (null === IC || void 0 === IC || !IC.waypoints.length) return null;
      const {
        job: wC,
        waypoints: cC
      } = IC, gC = "marketDeliver" === wC.kind ? [] : wC.goods;
      return (0, PC.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: cC.map((CC => {
          var FC, IC;
          return (0, PC.jsx)(qw, {
            waypoint: CC,
            left: null !== (FC = null === (IC = gC.find((FC => {
              let [zC] = FC;
              return zC === CC.item
            }))) || void 0 === IC ? void 0 : IC[1]) && void 0 !== FC ? FC : null,
            bind: zC.waypoints.bindMarker(CC.key)
          }, CC.key)
        }))
      })
    }

    function qw(CC) {
      let {
        waypoint: {
          icon: FC,
          item: zC,
          label: IC
        },
        left: wC,
        bind: cC
      } = CC;
      return (0, PC.jsxs)(dw, {
        bind: cC,
        look: Dw[FC],
        label: IC,
        children: [null !== zC && (0, PC.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, PC.jsx)(tC.b, {
            itemName: zC,
            amount: 0
          })
        }), null !== wC && (0, PC.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", wC]
        }), null === zC && (0, PC.jsx)(HF.d, {
          name: Qw[FC]
        })]
      })
    }

    function dw(CC) {
      let {
        bind: FC,
        look: zC,
        label: IC,
        extra: wC,
        children: cC
      } = CC;
      return (0, PC.jsxs)("div", {
        ref: FC,
        className: NC()("GreenvilleMarketWaypoint", {
          House: "house" === zC,
          Shelf: "shelf" === zC
        }),
        children: ["house" === zC && (0, PC.jsx)(hw, {}), (0, PC.jsx)(cF.d, {
          level: "plain" === zC ? 2 : 3,
          surface: "hud",
          className: "GreenvilleMarketWaypointBadge",
          children: cC
        }), wC, (0, PC.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== IC && (0, PC.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: IC
          }), (0, PC.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function hw() {
      const CC = (0, wC.useRef)(null);
      return (0, wI.e)(CC), (0, PC.jsx)("span", {
        ref: CC,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Tw = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class Bw {
      constructor(CC) {
        this.market = CC, this.waypoints = new GC.d(Tw, "greenvilleGame:marketDistance")
      }
      frame(CC, FC) {
        this.waypoints.setRender(CC);
        const zC = this.market.getView();
        if (zC && this.waypoints.hasMarkers())
          for (const {
              key: IC,
              icon: wC,
              target: cC
            }
            of zC.waypoints) {
            const [CC, gC, yC] = cC;
            if (this.waypoints.update(IC, CC, gC + 1, yC, FC), "marketShelf" === wC && "marketPick" === zC.job.kind) {
              const zC = null !== FC && Math.hypot(CC - FC[0], yC - FC[2]) < 6;
              this.waypoints.toggleClass(IC, "Near", zC)
            }
          }
      }
    }
    const Xw = "greenvilleMapView",
      mw = {
        open: !1
      };
    class Lw extends PF {
      constructor(CC, FC, zC) {
        super(mw, CC, FC), this.nav = zC, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(CC) {
        super.set(CC), this.nav.setFullMapOpen(CC.open)
      }
    }
    var lw = zC(66398),
      ew = zC(66410);
    const sw = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function jw(CC, FC) {
      return FC.map(((FC, zC) => {
        const IC = FC.lastIndexOf(" "),
          wC = FC.slice(IC + 1);
        let cC = sw[wC];
        return void 0 === cC && (console.warn(`Greenville street "${FC}" has no suffix abbreviation`), cC = wC), {
          axis: CC,
          line: zC,
          name: FC,
          shortName: FC.slice(0, IC),
          suffix: cC
        }
      }))
    }
    const Kw = {
        eastWest: jw("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: jw("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Yw = {
        kind: "outside"
      };

    function rw(CC, FC) {
      const zC = CC - TI,
        IC = FC - TI;
      if (zC < 0 || IC < 0 || zC >= mI || IC >= mI) return {
        kind: "outside"
      };
      const wC = Math.floor(zC / XI),
        cC = Math.floor(IC / XI),
        gC = zC - wC * XI - BI,
        yC = IC - cC * XI - BI;
      if (gC < 0 && yC < 0) return {
        kind: "junction",
        column: wC,
        row: cC
      };
      if (yC < 0) return {
        kind: "street",
        axis: "eastWest",
        line: cC,
        segment: wC
      };
      if (gC < 0) return {
        kind: "street",
        axis: "northSouth",
        line: wC,
        segment: cC
      };
      const kC = lI[cC][wC];
      return "residential" === kC.kind ? {
        kind: "plot",
        column: wC,
        row: cC,
        dx: Math.floor(gC / BI),
        dz: Math.floor(yC / BI),
        neighbourhood: kC.name
      } : {
        kind: "tile",
        column: wC,
        row: cC,
        district: kC.district
      }
    }

    function Aw(CC, FC, zC) {
      return 100 * (CC + 1) + FC + (zC ? 1 : 0)
    }

    function ow(CC, FC, zC, IC) {
      return {
        x0: TI + CC,
        z0: TI + FC,
        x1: TI + CC + zC - 1,
        z1: TI + FC + IC - 1
      }
    }
    let Cc = null;

    function Fc(CC, FC, zC) {
      const {
        eastWest: IC,
        northSouth: wC
      } = Kw;
      switch (CC.kind) {
        case "outside":
          return Yw;
        case "street": {
          const FC = CC.segment * XI + BI,
            zC = CC.line * XI;
          return {
            kind: "street",
            box: "eastWest" === CC.axis ? ow(FC, zC, XI - BI, BI) : ow(zC, FC, BI, XI - BI),
            street: Kw[CC.axis][CC.line],
            block: 100 * (CC.segment + 1)
          }
        }
        case "junction": {
          const cC = ow(CC.column * XI, CC.row * XI, BI, BI),
            gC = [IC[CC.row], wC[CC.column]],
            yC = "street" === (null === zC || void 0 === zC ? void 0 : zC.kind) ? zC.street : "junction" === (null === zC || void 0 === zC ? void 0 : zC.kind) ? zC.along : null,
            kC = yC && gC.includes(yC) ? yC : Math.abs(Math.sin(FC)) > Math.abs(Math.cos(FC)) ? gC[0] : gC[1];
          return {
            kind: "junction",
            box: cC,
            along: kC,
            cross: kC === gC[0] ? gC[1] : gC[0]
          }
        }
        case "plot": {
          const FC = CC.column * XI + BI + CC.dx * BI,
            zC = CC.row * XI + BI + CC.dz * BI,
            wC = 0 === CC.dz;
          return {
            kind: "plot",
            box: ow(FC, zC, BI, BI),
            plotId: (cC = (TI + FC) / BI, gC = (TI + zC) / BI, Cc || (Cc = new Map(jI().map(((CC, FC) => {
              let {
                chunk: zC
              } = CC;
              return [`${zC[0]},${zC[2]}`, FC + 1]
            })))), Cc.get(`${cC},${gC}`)),
            number: Aw(CC.column, 0 === CC.dx ? 30 : 70, wC),
            street: IC[wC ? CC.row : CC.row + 1],
            neighbourhood: CC.neighbourhood
          }
        }
        case "tile": {
          const {
            column: FC,
            row: zC,
            district: wC
          } = CC;
          return {
            kind: "tile",
            box: ow(FC * XI + BI, zC * XI + BI, XI - BI, XI - BI),
            district: wC,
            number: Aw(FC, 50, !0),
            street: IC[zC]
          }
        }
      }
      var cC, gC
    }

    function zc(CC, FC, zC, IC) {
      if (IC && "outside" !== IC.kind) {
        const {
          box: zC
        } = IC;
        if (!LI(zC, CC, FC) && LI({
            x0: zC.x0 - 2,
            z0: zC.z0 - 2,
            x1: zC.x1 + 2,
            z1: zC.z1 + 2
          }, CC, FC)) return IC
      }
      return Fc(rw(CC, FC), zC, IC)
    }

    function Ic(CC) {
      switch (CC.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${CC.along.name}|${CC.cross.name}`;
        case "plot":
        case "tile":
          return `${CC.kind}|${CC.number}|${CC.street.name}`;
        case "street":
          return `street|${CC.block}|${CC.street.name}`
      }
    }
    const wc = qI.j.yn,
      cc = {
        origin: TI,
        size: mI,
        Zw: -2 * wc,
        Ew: 4 * wc
      },
      gc = new Set(["quarry", "industry"]);
    const yc = {
        origin: 1562 * wc,
        size: 13 * wc,
        Zw: 0,
        Ew: 5 * wc
      },
      kc = zC.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Gc = zC(66418),
      vc = zC(66401),
      pc = zC(44053),
      nc = zC(44045),
      Mc = zC(1021);
    const Nc = qI.j.yn;
    class ic {
      constructor(CC, FC, zC) {
        this.api = CC, this.map = FC, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Nc, Nc), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.zi = !1, this.ids = new Uint16Array(Nc * Nc), this.tops = new Int32Array(Nc * Nc), this.edgeIds = new Uint16Array(Nc), this.edgeTops = new Int32Array(Nc), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = CC => {
          this.cancelIdle = null;
          let FC = !1;
          const zC = performance.now();
          let IC = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const wC of this.order) {
              if (!this.readVersions(wC)) continue;
              const cC = !CC.didTimeout && CC.timeRemaining() < 2;
              if (!IC && (cC || performance.now() - zC > 6)) {
                FC = !0;
                break
              }
              IC = !1, this.versions.set(this.current, wC * this.layers), this.paint(wC % this.columns, Math.floor(wC / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(FC ? 0 : 500)
        };
        const {
          origin: IC,
          size: wC,
          Zw: cC,
          Ew: gC
        } = FC.area;
        this.columns = wC / Nc, this.lowestLayer = cC / Nc, this.layers = (gC - cC) / Nc, this.plots = new Set(zC.map((CC => {
          let {
            chunkX: FC,
            chunkZ: zC
          } = CC;
          return zC * this.columns + FC
        }))), this.heights = new Int32Array(wC * wC).fill(pc.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = wC, this.canvas.height = wC, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== zC.length ? (this.focusOn(IC + wC / 2, IC + wC / 2), Promise.all([(0, nc.c)(), this.drawBakedMap()]).then((CC => {
          let [FC] = CC;
          this.colours = {
            lookup: FC,
            drawn: FC.getDrawnIds()
          }
        }), (CC => {
          console.error("Greenville map: block colours failed to load", CC)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(CC) {
        this.host = CC, null === CC || void 0 === CC || CC.replaceChildren(this.canvas)
      }
      focusOn(CC, FC) {
        const {
          columns: zC
        } = this, {
          origin: IC
        } = this.map.area, wC = Math.min(zC - 1, Math.max(0, Math.floor((CC - IC) / Nc))), cC = Math.min(zC - 1, Math.max(0, Math.floor((FC - IC) / Nc)));
        wC === this.focus.column && cC === this.focus.row || (this.focus = {
          column: wC,
          row: cC
        }, this.order = [...this.plots].sort(((CC, FC) => Math.hypot(CC % zC - wC, Math.floor(CC / zC) - cC) - Math.hypot(FC % zC - wC, Math.floor(FC / zC) - cC))))
      }
      forget(CC, FC) {
        const zC = FC * this.columns + CC;
        this.stale[zC] = 1, this.versions.fill(NaN, zC * this.layers, (zC + 1) * this.layers)
      }
      dispose() {
        var CC, FC;
        null !== this.timer && clearTimeout(this.timer), null === (CC = this.cancelIdle) || void 0 === CC || CC.call(this), this.host = null, this.zi = !0, null === (FC = this.baked) || void 0 === FC || FC.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const CC = await fetch(this.map.imageUrl);
          if (!CC.ok) throw new Error(`HTTP ${CC.status}`);
          const FC = await createImageBitmap(await CC.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.zi) return void FC.close();
          this.baked = FC, this.context.drawImage(FC, 0, 0)
        } catch (CC) {
          console.error("Greenville map: the baked map failed to load", CC)
        }
      }
      schedule(CC) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Mc.g)(this.pass, {
            timeoutMs: 1e3
          })
        }), CC)
      }
      readVersions(CC) {
        const {
          origin: FC
        } = this.map.area, zC = FC / Nc + CC % this.columns, IC = FC / Nc + Math.floor(CC / this.columns);
        let wC = !1;
        for (let gC = 0; gC < this.layers; gC++) {
          var cC;
          const FC = null !== (cC = this.api.getChunkVersion(zC, this.lowestLayer + gC, IC)) && void 0 !== cC ? cC : 0;
          this.current[gC] = FC, wC ||= FC !== this.versions[CC * this.layers + gC]
        }
        return wC
      }
      repaintIfPainted(CC, FC) {
        const zC = FC * this.columns + CC;
        CC < this.columns && FC < this.columns && 1 === this.painted[zC] && this.versions.fill(NaN, zC * this.layers, (zC + 1) * this.layers)
      }
      storeHeights(CC, FC) {
        const {
          size: zC
        } = this.map.area;
        let IC = !1,
          wC = !1;
        for (let cC = 0; cC < this.ids.length; cC++) {
          const gC = cC % Nc,
            yC = Math.floor(cC / Nc),
            kC = (FC * Nc + yC) * zC + CC * Nc + gC,
            GC = 0 === this.ids[cC] ? pc.f : this.tops[cC];
          this.heights[kC] !== GC && (IC ||= gC === Nc - 1, wC ||= yC === Nc - 1, this.heights[kC] = GC)
        }
        IC && this.repaintIfPainted(CC + 1, FC), wC && this.repaintIfPainted(CC, FC + 1)
      }
      readEdgeHeights(CC, FC, zC, IC, wC) {
        const {
          origin: cC,
          size: gC,
          Zw: yC,
          Ew: kC
        } = this.map.area;
        this.api.readColumnTops(CC, FC, zC, IC, yC, kC, wC, this.edgeIds, this.edgeTops);
        const GC = zC - CC;
        for (let vC = 0; vC < Nc; vC++) {
          const zC = (FC - cC + Math.floor(vC / GC)) * gC + CC - cC + vC % GC;
          this.heights[zC] = 0 === this.edgeIds[vC] ? pc.f : this.edgeTops[vC]
        }
      }
      paint(CC, FC, zC, IC) {
        const {
          origin: wC,
          size: cC,
          Zw: gC,
          Ew: yC
        } = this.map.area, kC = FC * this.columns + CC, GC = 1 === this.stale[kC];
        this.stale[kC] = 0;
        const vC = wC + CC * Nc,
          pC = wC + FC * Nc,
          nC = cC - (CC + 1) * Nc,
          {
            ids: MC,
            tops: NC,
            heights: iC
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(GC && (this.context.clearRect(nC, FC * Nc, Nc, Nc), this.baked && this.context.drawImage(this.baked, nC, FC * Nc, Nc, Nc, nC, FC * Nc, Nc, Nc), MC.fill(0), this.storeHeights(CC, FC)));
        this.painted[kC] = 1, this.api.readColumnTops(vC, pC, vC + Nc, pC + Nc, gC, yC, IC, MC, NC), this.storeHeights(CC, FC), this.plots.has(kC - 1) || this.readEdgeHeights(vC - 1, pC, vC, pC + Nc, IC), this.plots.has(kC - this.columns) || this.readEdgeHeights(vC, pC - 1, vC + Nc, pC, IC);
        const tC = this.image.data;
        for (let JC = 0; JC < Nc; JC++)
          for (let IC = 0; IC < Nc; IC++) {
            const wC = 4 * (JC * Nc + Nc - 1 - IC),
              gC = MC[JC * Nc + IC];
            if (0 === gC) {
              tC[wC + 3] = 0;
              continue
            }
            const yC = CC * Nc + IC,
              kC = FC * Nc + JC;
            zC.drawPixel(tC, wC, gC, NC[JC * Nc + IC], iC[(kC - 1) * cC + yC], iC[kC * cC + yC - 1])
          }
        this.context.putImageData(this.image, nC, FC * Nc)
      }
    }
    const tc = 5 * Math.PI / 180,
      Jc = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class fc {
      constructor(CC) {
        this.onTerrainHost = CC, this.terrainHost = null, this.Un = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...Jc
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = CC => {
          this.terrainHost = CC, this.onTerrainHost()
        }, this.mountWorld = CC => {
          var FC;
          this.Un = CC, this.written = {
            ...Jc
          }, null === (FC = this.worldResize) || void 0 === FC || FC.disconnect(), this.worldResize = null, CC && (this.worldResize = new ResizeObserver((CC => {
            let [FC] = CC;
            this.worldPx = {
              width: FC.contentRect.width,
              height: FC.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(CC))
        }, this.mountArrow = CC => {
          var FC;
          this.arrowTrack = CC, this.arrow = null !== (FC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".GreenvilleNavArrow")) && void 0 !== FC ? FC : null, this.written = {
            ...Jc
          }
        }, this.mountGoal = CC => {
          this.goalTrack = CC, CC && (CC.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(CC) {
        this.goal = CC, this.goalTrack && (this.goalTrack.hidden = null === CC), this.written.left = NaN
      }
      write(CC, FC, zC, IC, wC, cC, gC) {
        const {
          Un: yC,
          arrowTrack: kC,
          arrow: GC,
          written: vC
        } = this;
        if (!yC || !kC || !GC) return;
        const pC = Math.abs(Math.atan2(Math.sin(zC - vC.heading), Math.cos(zC - vC.heading))),
          nC = cC !== vC.scale,
          {
            width: MC,
            height: NC
          } = this.worldPx,
          iC = nC || !(Math.hypot((IC - vC.left) * MC, (wC - vC.top) * NC) < 1),
          tC = nC || !(Math.hypot(CC - vC.u, FC - vC.v) * Math.min(MC, NC) * cC < 1);
        iC && (this.written.left = IC, this.written.top = wC, yC.style.transform = `translate(${100*IC}%, ${100*wC}%) scale(${cC})`, this.writeGoal(IC, wC, cC)), tC && (this.written.u = CC, this.written.v = FC, kC.style.transform = `translate(${100*CC}%, ${100*FC}%)`), (nC || pC >= tc) && (GC.style.transform = `translate(-50%, -50%) scale(${1/cC}) rotate(${180+180*zC/Math.PI}deg)`, this.written.heading = zC), nC && (yC.style.setProperty("--greenville-map-unzoom", String(1 / cC)), yC.style.setProperty("--greenville-map-fade", String(gC)), this.written.scale = cC)
      }
      writeGoal(CC, FC, zC) {
        const {
          goal: IC,
          goalTrack: wC
        } = this;
        if (!IC || !wC) return;
        const cC = CC + IC[0] * zC - .5,
          gC = FC + IC[1] * zC - .5,
          yC = Math.min(1, .4 / Math.max(Math.abs(cC), Math.abs(gC)));
        wC.style.transform = `translate(${100*(.5+cC*yC)}%, ${100*(.5+gC*yC)}%)`
      }
    }
    const Uc = "greenvilleNavAddress",
      Sc = "greenvilleNavPlots",
      Pc = "greenvilleNavMarkers",
      Wc = {
        kind: "outside"
      };

    function Vc(CC, FC, zC, IC) {
      return !CC || IC || "tile" === FC.kind && "quarry" === FC.district ? 1 : zC || "plot" !== FC.kind && "tile" !== FC.kind ? 0 : 1
    }
    class ac {
      constructor(CC, FC, zC, IC) {
        this.map = CC, this.publishAddress = FC, this.publishPlots = zC, this.publishMarkers = IC, this.address = Wc, this.addressKey = Ic(Wc), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = vc.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new fc(this.placeTerrain), this.fullMap = new fc(this.placeTerrain);
        const {
          origin: wC,
          size: cC
        } = CC.area;
        this.logLocalScale = Math.log(cC / 80), this.plots = {
          plots: (CC.city ? jI() : []).map(((CC, FC) => {
            let {
              chunk: zC,
              facing: IC
            } = CC;
            return {
              plotId: FC + 1,
              chunkX: zC[0] - wC / qI.j.yn,
              chunkZ: zC[2] - wC / qI.j.yn,
              facing: IC,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(CC) {
        this.terrain = new ic(CC, this.map, this.plots.plots)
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
      setGoal(CC) {
        const {
          origin: FC,
          size: zC
        } = this.map.area;
        this.minimap.setGoal(CC && [(FC + zC - CC.x) / zC, (CC.z - FC) / zC])
      }
      Mn(CC) {
        const FC = [...this.plots.plots];
        for (const [cC, gC, yC] of "plotsAll" === CC[0] ? CC[1] : [CC[1]]) {
          const CC = FC[cC - 1];
          var zC;
          if (CC.state === gC && CC.mine === yC || (FC[cC - 1] = {
              ...CC,
              state: gC,
              mine: yC
            }), CC.state !== gC) null === (zC = this.terrain) || void 0 === zC || zC.forget(CC.chunkX, CC.chunkZ)
        }
        this.plots = {
          plots: FC,
          animate: "plotsOne" === CC[0]
        };
        const IC = FC.find((CC => CC.mine)),
          wC = this.map.area.origin / qI.j.yn;
        this.homeGate = IC ? KI([IC.chunkX + wC, 0, IC.chunkZ + wC], IC.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(CC) {
        this.markers = CC.map((CC => {
          const [FC, zC] = [this.toMapUnits(CC[2]), this.toMapUnits(CC[3])];
          return "mapPlace" === CC[0] ? {
            kind: "place",
            place: CC[1],
            x: FC,
            z: zC
          } : {
            kind: "npc",
            face: null === CC[1] ? "npc" : `npc_${CC[1]}`,
            x: FC,
            z: zC
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(CC) {
        CC !== this.fullMapOpen && (this.fullMapOpen = CC, this.fullMapZoom = vc.g, this.placeTerrain())
      }
      setFullMapZoom(CC) {
        this.fullMapZoom = CC
      }
      frame(CC, FC, zC) {
        if (!FC) return;
        const IC = Math.floor(FC[0]),
          wC = Math.floor(FC[1]),
          cC = Math.floor(FC[2]),
          {
            origin: gC,
            size: yC
          } = this.map.area;
        if (IC !== this.block.x || wC !== this.block.y || cC !== this.block.z) {
          IC === this.block.x && cC === this.block.z || (this.terrain.focusOn(IC, cC), this.address = zc(IC, cC, CC.cameraHeading, this.address)), this.block = {
            x: IC,
            y: wC,
            z: cC
          };
          const FC = this.map.city && (kC = this.address, GC = wC, vC = this.inSewers, !(GC >= (vC ? -1 : -3)) && ("street" === kC.kind || "junction" === kC.kind || "tile" === kC.kind && !gc.has(kC.district))),
            zC = Ic(this.address);
          zC === this.addressKey && FC === this.inSewers || (this.addressKey = zC, this.inSewers = FC, this.publishAddress(this.address))
        }
        var kC, GC, vC;
        const pC = performance.now(),
          nC = Vc(this.map.city, this.address, zC, this.inSewers);
        if (this.zoom !== nC) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const CC = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(pC - this.lastFrameMs) / 150);
          this.zoom += (nC - this.zoom) * (Number.isNaN(CC) ? 1 : CC), Math.abs(nC - this.zoom) < .002 && (this.zoom = nC)
        }
        this.lastFrameMs = pC;
        const MC = (gC + yC - FC[0]) / yC,
          NC = (FC[2] - gC) / yC,
          iC = CC.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: CC,
            x: FC,
            y: zC
          } = this.fullMapZoom;
          this.fullMap.write(MC, NC, iC, FC, zC, CC, 0)
        } else if (this.isMapShown()) {
          const CC = Math.exp(this.zoom * this.logLocalScale),
            FC = MC + (.5 - MC) * this.zoom - MC * CC,
            zC = NC + (.5 - NC) * this.zoom - NC * CC;
          this.minimap.write(MC, NC, iC, FC, zC, CC, this.zoom)
        }
      }
      toMapUnits(CC) {
        return (CC - this.map.area.origin) / qI.j.yn
      }
    }
    const Hc = mI / qI.j.yn,
      Rc = `matrix(-1 0 0 1 ${Hc} 0)`,
      Oc = .08,
      bc = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      xc = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      Zc = {
        quarry: YI.mining,
        industry: YI.demolition,
        market: YI.market,
        lumberMill: YI.woodcutting,
        farm: YI.farming,
        dealership: "Light Blue Car"
      },
      Ec = {
        drillBay: YI.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: YI.demolition,
        farmField: YI.farming,
        woods: YI.woodcutting
      },
      Qc = lI.flatMap(((CC, FC) => CC.map(((CC, zC) => ({
        tile: CC,
        x: 1 + 3 * zC,
        z: 1 + 3 * FC
      }))))),
      Dc = Qc.flatMap((CC => {
        let {
          tile: FC,
          x: zC,
          z: IC
        } = CC;
        return "residential" === FC.kind ? [] : [{
          tile: FC,
          x: zC,
          z: IC
        }]
      })),
      uc = Qc.flatMap((CC => {
        let {
          tile: FC,
          x: zC,
          z: IC
        } = CC;
        return "residential" === FC.kind ? [{
          name: FC.name,
          x: zC,
          z: IC
        }] : []
      })),
      qc = [...Kw.eastWest, ...Kw.northSouth],
      dc = {
        "--greenville-sewers-fog": 32 / (2 * mI) * 100 + "%"
      },
      hc = {
        "--greenville-map-tile": 2 / Hc * 100 + "cqw"
      };

    function Tc(CC, FC) {
      return {
        left: (Hc - CC) / Hc * 100 + "%",
        top: FC / Hc * 100 + "%"
      }
    }

    function Bc(CC) {
      let {
        axis: FC,
        line: zC
      } = CC;
      const IC = .3,
        wC = 3 * zC + IC,
        cC = Hc - .6;
      return "eastWest" === FC ? {
        x: IC,
        y: wC,
        width: cC,
        height: .4
      } : {
        x: wC,
        y: IC,
        width: .4,
        height: cC
      }
    }

    function Xc(CC) {
      let {
        controller: FC,
        full: zC = !1
      } = CC;
      const IC = zC ? FC.fullMap : FC.minimap;
      (0, fC.g)(Sc, null), (0, fC.g)(Uc, null);
      const wC = FC.isInSewers(),
        {
          plots: cC,
          animate: gC
        } = FC.getPlots(),
        {
          city: yC
        } = FC.map;
      return (0, PC.jsxs)("div", {
        className: NC()("GreenvilleNavMap", {
          Full: zC,
          Sewers: wC
        }),
        style: zC ? hc : void 0,
        children: [(0, PC.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: IC.mountWorld,
          children: (0, PC.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [yC && (0, PC.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Hc} ${Hc}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, PC.jsxs)("g", {
                transform: Rc,
                children: [(0, PC.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Hc,
                  height: Hc
                }), qc.map((CC => (0, PC.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Bc(CC)
                }, CC.name))), Dc.map((CC => {
                  let {
                    tile: FC,
                    x: zC,
                    z: IC
                  } = CC;
                  return (0, PC.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": FC.district,
                    x: zC,
                    y: IC,
                    width: 2,
                    height: 2
                  }, FC.district)
                })), cC.map((CC => (0, PC.jsx)(lc, {
                  plot: CC,
                  animate: gC
                }, CC.plotId)))]
              })
            }), (0, PC.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: IC.mountTerrain
            }), yC && (0, PC.jsxs)(PC.Fragment, {
              children: [(0, PC.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Hc} ${Hc}`,
                preserveAspectRatio: "none",
                children: (0, PC.jsx)("g", {
                  transform: Rc,
                  children: cC.map((CC => (0, PC.jsx)("rect", {
                    className: NC()("GreenvilleNavLot", {
                      Vacant: "vacant" === CC.state,
                      Loading: "loading" === CC.state,
                      Mine: CC.mine
                    }),
                    x: CC.chunkX + Oc,
                    y: CC.chunkZ + Oc,
                    width: .84,
                    height: .84
                  }, CC.plotId)))
                })
              }), wC && (0, PC.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: kc,
                alt: "",
                draggable: !1
              }), Dc.map((CC => {
                let {
                  tile: FC,
                  x: zC,
                  z: IC
                } = CC;
                const wC = Zc[FC.district];
                return wC && (0, PC.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Tc(zC + 1, IC + 1),
                  children: (0, PC.jsx)(tC.b, {
                    itemName: wC,
                    amount: 0
                  })
                }, FC.district)
              })), zC && (0, PC.jsx)(mc, {}), (0, PC.jsx)(Lc, {
                controller: FC
              })]
            }), (0, PC.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: IC.mountArrow,
              children: [wC && (0, PC.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: dc
              }), (0, PC.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, PC.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, PC.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), cC.map((CC => CC.mine && (0, PC.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Tc(CC.chunkX + .5, CC.chunkZ + ("north" === CC.facing ? 0 : 1)),
              children: (0, PC.jsx)(HF.d, {
                name: "house"
              })
            }, CC.plotId)))]
          })
        }), !zC && (0, PC.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: FC.minimap.mountGoal,
          children: (0, PC.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, PC.jsx)(HF.d, {
              name: "flag"
            })
          })
        })]
      })
    }

    function mc() {
      return (0, PC.jsxs)(PC.Fragment, {
        children: [Dc.map((CC => {
          let {
            tile: FC,
            x: zC,
            z: IC
          } = CC;
          return (0, PC.jsx)("span", {
            className: NC()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: FC.district in Zc
            }),
            style: Tc(zC + 1, IC + 1),
            children: eI[FC.district]
          }, FC.district)
        })), uc.map((CC => {
          let {
            name: FC,
            x: zC,
            z: IC
          } = CC;
          return (0, PC.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Tc(zC + 1, IC + 1),
            children: FC
          }, FC)
        }))]
      })
    }

    function Lc(CC) {
      let {
        controller: FC
      } = CC;
      return (0, fC.g)(Pc, null), (0, PC.jsx)(PC.Fragment, {
        children: FC.getMarkers().map(((CC, FC) => (0, PC.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Tc(CC.x, CC.z),
          children: ["npc" === CC.kind && (0, PC.jsx)(Gc.c, {
            icon: CC.face
          }), "place" === CC.kind && (0, PC.jsx)(tC.b, {
            itemName: Ec[CC.place],
            amount: 0
          })]
        }, FC)))
      })
    }
    const lc = (0, wC.memo)((function(CC) {
      let {
        plot: FC,
        animate: zC
      } = CC;
      const IC = (0, wC.useRef)(null),
        cC = (0, wC.useRef)(FC.state),
        gC = (0, wC.useRef)(null);
      return (0, wC.useLayoutEffect)((() => {
        var CC;
        const wC = cC.current;
        cC.current = FC.state, wC !== FC.state && (null === (CC = gC.current) || void 0 === CC || CC.cancel(), zC && !(0, vC.b)() && ("built" === FC.state ? gC.current = IC.current.animate(bc, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === FC.state && (gC.current = IC.current.animate(xc, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [FC.state]), (0, wC.useEffect)((() => () => {
        var CC;
        null === (CC = gC.current) || void 0 === CC || CC.cancel()
      }), []), (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: FC.chunkX + Oc,
          y: FC.chunkZ + Oc,
          width: .84,
          height: .84
        }), (0, PC.jsx)("rect", {
          ref: IC,
          className: NC()("GreenvilleNavPlotRoof", {
            Loading: "loading" === FC.state,
            Built: "built" === FC.state,
            Mine: FC.mine
          }),
          x: FC.chunkX + Oc,
          y: FC.chunkZ + Oc,
          width: .84,
          height: .84
        })]
      })
    }));

    function ec(CC) {
      let {
        controller: FC,
        nav: zC
      } = CC;
      const IC = (0, fC.g)(Xw, FC.getView()),
        {
          t: cC
        } = (0, QC.D)(),
        gC = (0, wC.useRef)(null);
      return (0, PC.jsx)(DF, {
        open: IC.open,
        onDismiss: FC.dismiss,
        title: cC("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, PC.jsxs)("div", {
          ref: gC,
          className: "GreenvilleMapFrame",
          children: [(0, PC.jsx)(Xc, {
            controller: zC,
            full: !0
          }), (0, PC.jsx)(sc, {
            frame: gC,
            nav: zC
          })]
        })
      })
    }

    function sc(CC) {
      let {
        frame: FC,
        nav: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)(), cC = (0, ew.e)(FC, !0, "", 1);
      return (0, wC.useEffect)((() => {
        zC.setFullMapZoom(cC.view)
      }), [zC, cC.view]), (0, PC.jsx)(lw.c, {
        zoom: cC,
        zoomInLabel: IC("greenvilleGame:mapZoomIn"),
        zoomOutLabel: IC("greenvilleGame:mapZoomOut")
      })
    }
    var jc = zC(2020);

    function Kc(CC) {
      let {
        controller: FC,
        onOpen: zC
      } = CC;
      const [IC, cC] = (0, wC.useState)((() => FC.isMapShown()));
      (0, fC.d)(Uc, (() => {
        cC(FC.isMapShown())
      }));
      const gC = (0, JC.d)(),
        {
          isTouchScreen: yC
        } = (0, ZC.q)(["isTouchScreen"]),
        {
          t: kC
        } = (0, QC.D)(),
        [GC, vC] = (0, wC.useState)(null);
      return Yc(GC), (0, PC.jsx)("div", {
        className: NC()("GreenvilleNavRoom", {
          Hidden: gC || !IC
        }),
        children: (0, PC.jsxs)(cF.d, {
          as: "button",
          level: 3,
          surface: "hud",
          ref: vC,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": kC("greenvilleGame:map"),
          ...(0, jc.d)(zC, "pointerup"),
          onMouseDown: CC => {
            CC.preventDefault()
          },
          children: [(0, PC.jsx)(Xc, {
            controller: FC
          }), (0, PC.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [yC && (0, PC.jsx)(HF.d, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !yC && (0, PC.jsx)(EC.b, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }

    function Yc(CC) {
      (0, wC.useLayoutEffect)((() => {
        if (!CC) return;
        const FC = CC.closest(".GreenvilleHudColumnStack"),
          zC = new ResizeObserver((() => {
            CC.offsetWidth > 0 && FC.style.setProperty("--greenville-map-width", `${CC.offsetWidth}px`)
          }));
        return zC.observe(CC), () => {
          zC.disconnect()
        }
      }), [CC])
    }
    const rc = zC.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      Ac = zC.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      oc = {
        area: cc,
        imageUrl: rc,
        city: !0
      },
      Cg = {
        area: yc,
        imageUrl: Ac,
        city: !1
      };

    function Fg(CC) {
      return "profIsland" === CC ? Cg : oc
    }

    function zg(CC) {
      return CC >= 75 ? "face-smile" : CC >= 50 ? "face-diagonal-mouth" : CC >= 25 ? "face-worried" : "face-dizzy"
    }

    function Ig(CC) {
      const FC = Math.round(CC);
      return `${FC>0?"+":""}${FC}%`
    }

    function wg(CC) {
      const [, FC] = (0, wC.useState)(0);
      return (0, wC.useEffect)((() => {
        const zC = CC - performance.now();
        if (zC <= 0) return;
        const IC = window.setTimeout((() => {
          FC((CC => CC + 1))
        }), zC);
        return () => {
          window.clearTimeout(IC)
        }
      }), [CC]), CC > performance.now()
    }

    function cg(CC) {
      let {
        controller: FC
      } = CC;
      (0, fC.g)(OI, null);
      const zC = FC.getMood();
      return zC ? (0, PC.jsx)(iC.e, {
        placement: "statBars",
        children: (0, PC.jsx)(gg, {
          mood: zC
        })
      }) : null
    }

    function gg(CC) {
      let {
        mood: FC
      } = CC;
      const {
        t: zC
      } = (0, QC.D)(), IC = wg(FC.restedEndsAt), {
        energy: wC,
        breakEvenEnergy: cC,
        luckPercent: gC
      } = FC, yC = null !== gC && void 0 !== gC ? gC : FC.earningsPercent;
      return (0, PC.jsxs)("div", {
        className: NC()("GreenvilleMoodChip", {
          Exhausted: wC < 25,
          Rested: IC,
          Tired: !IC && wC < cC && wC >= 25,
          Drained: !IC && wC < 25
        }),
        role: "img",
        "aria-label": zC("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(wC)
        }),
        children: [(0, PC.jsx)(HF.d, {
          name: zg(wC),
          className: "GreenvilleMoodChipFace"
        }), IC && (0, PC.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: zC("greenvilleGame:moodRestedGlyph")
        }), (0, PC.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${cC}%`
          },
          children: [(0, PC.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, PC.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,wC))/100})`
              }
            })
          }), (0, PC.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === gC && (0, PC.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, PC.jsx)(tC.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, PC.jsxs)("span", {
          className: NC()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(yC) > 0,
            Negative: Math.round(yC) < 0
          }),
          children: [null !== gC && (0, PC.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: zC("greenvilleGame:luck")
          }), Ig(yC)]
        }), FC.adBoosted && (0, PC.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, PC.jsx)(HF.d, {
            name: "bolt"
          })
        })]
      })
    }

    function yg(CC) {
      let {
        controller: FC
      } = CC;
      (0, fC.g)(RI, null);
      const zC = FC.getPlace();
      return "hudHome" !== (null === zC || void 0 === zC ? void 0 : zC.kind) || null === zC.runStartedAt ? null : (0, PC.jsx)(iC.e, {
        placement: "topCentre",
        children: (0, PC.jsx)(kg, {
          startedAt: zC.runStartedAt
        })
      })
    }

    function kg(CC) {
      let {
        startedAt: FC
      } = CC;
      const zC = Math.max(0, Math.floor(-(0, Uw.d)(FC)));
      return (0, PC.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, PC.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(zC / 60), ":", String(zC % 60).padStart(2, "0")]
        })
      })
    }
    const Gg = "greenvilleSmugglerView",
      vg = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class pg extends PF {
      constructor(CC, FC, zC, IC) {
        super(vg, CC, FC), this.onBought = IC, this.purchases = void 0, this.day = 0, this.select = CC => {
          this.set({
            ...this.getView(),
            selected: CC
          })
        }, this.buy = CC => {
          const FC = this.getView();
          FC.open && this.purchases.isEmpty() && !FC.soldOutSlots.includes(CC) && this.purchases.push([this.day, CC])
        }, this.purchases = new UF(((CC, FC) => {
          let [IC, wC] = CC;
          zC(IC, wC, FC)
        }), (() => {}))
      }
      Mn(CC) {
        if ("close" === CC[0]) return void this.close();
        const [FC, zC, IC, wC, cC, gC] = CC;
        null !== gC && this.purchases.takeAnswer(gC[0]);
        const yC = this.getView();
        if ("update" === FC && !yC.open) return;
        this.day = zC;
        const kC = IC.findIndex(((CC, FC) => !cC.includes(FC)));
        let GC = "update" === FC ? yC : vg;
        if (null !== gC) {
          const [, CC, FC] = gC;
          GC = {
            statusKey: null === CC ? FC : "greenvilleGame:smugglerBought",
            boughtSlot: CC
          }
        }
        const vC = {
          open: !0,
          deals: IC,
          soldOutSlots: cC,
          selected: yC.open ? yC.selected : Math.max(0, kC),
          rotatesAtMs: Date.now() + wC,
          statusKey: GC.statusKey,
          boughtSlot: GC.boughtSlot
        };
        "open" === FC ? this.show(vC) : this.set(vC), null !== gC && null !== gC[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var ng = zC(66447);
    const Mg = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Ng(CC) {
      let {
        deal: FC
      } = CC;
      const {
        t: zC
      } = (0, QC.D)(), [IC, wC] = FC;
      return (0, PC.jsxs)(PC.Fragment, {
        children: [(0, PC.jsx)(EF, {
          item: IC
        }), wC > 1 && ` ${zC("greenvilleGame:smugglerAmount",{amount:wC})}`]
      })
    }

    function ig(CC, FC) {
      return CC.boughtSlot === FC ? "bought" : CC.soldOutSlots.includes(FC) ? "soldOut" : "forSale"
    }

    function tg(CC) {
      let [, , FC, zC] = CC;
      return FC < zC
    }

    function Jg(CC) {
      let {
        state: FC,
        deal: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)();
      return (0, PC.jsxs)(PC.Fragment, {
        children: ["bought" === FC && (0, PC.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: IC("greenvilleGame:smugglerJustBought")
        }), "soldOut" === FC && (0, PC.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: IC("greenvilleGame:smugglerSoldOut")
        }), "forSale" === FC && tg(zC) && (0, PC.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, PC.jsx)(HF.d, {
            name: "cloud-fog"
          }), IC("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const fg = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Ug(CC) {
      let {
        view: FC,
        gold: zC,
        controller: IC
      } = CC;
      const {
        t: wC
      } = (0, QC.D)(), cC = FC.selected, gC = FC.deals[cC], [yC, , kC, GC] = gC, vC = ig(FC, cC), pC = kC > zC;
      return (0, PC.jsxs)(hF, {
        icon: (0, PC.jsx)(QF, {
          item: yC
        }),
        name: (0, PC.jsx)(Ng, {
          deal: gC
        }),
        badges: (0, PC.jsx)(Jg, {
          state: vC,
          deal: gC
        }),
        children: [(0, PC.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, PC.jsxs)("div", {
            children: [(0, PC.jsx)("dt", {
              children: wC("greenvilleGame:smugglerPrice")
            }), (0, PC.jsx)("dd", {
              children: (0, PC.jsx)(vz, {
                amount: kC,
                fullAmount: "forSale" === vC ? GC : kC,
                held: "forSale" === vC ? zC : void 0
              })
            })]
          })
        }), (0, PC.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === vC && pC && (0, PC.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: wC("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, PC.jsx)(RF.q, {
            disabled: "forSale" !== vC || pC,
            onClick: () => {
              IC.buy(cC)
            },
            children: wC(fg[vC])
          })]
        })]
      })
    }

    function Sg(CC) {
      var FC;
      let {
        controller: zC
      } = CC;
      const IC = (0, fC.g)(Gg, zC.getView()),
        wC = GF(),
        {
          t: cC
        } = (0, QC.D)(),
        gC = (0, ng.e)(Mg, IC.rotatesAtMs, IC.open);
      return 0 === IC.deals.length ? null : (0, PC.jsxs)(DF, {
        open: IC.open,
        onDismiss: zC.dismiss,
        title: cC("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, PC.jsx)(nz, {
          children: (0, PC.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: gC
          })
        }),
        status: {
          speaker: cC("greenvilleGame:smugglerName"),
          line: cC(null !== (FC = IC.statusKey) && void 0 !== FC ? FC : "greenvilleGame:smugglerIntro")
        },
        children: [(0, PC.jsx)(qF, {
          roomy: !0,
          children: IC.deals.map(((CC, FC) => {
            const [cC, , gC] = CC, yC = ig(IC, FC);
            return (0, PC.jsxs)(dF, {
              icon: (0, PC.jsx)(QF, {
                item: cC
              }),
              name: (0, PC.jsx)(Ng, {
                deal: CC
              }),
              selected: FC === IC.selected,
              locked: "soldOut" === yC,
              className: NC()("GreenvilleSmugglerPocket", {
                Bought: "bought" === yC
              }),
              onSelect: () => {
                zC.select(FC)
              },
              children: [(0, PC.jsx)(Jg, {
                state: yC,
                deal: CC
              }), (0, PC.jsx)(vz, {
                amount: gC,
                held: "forSale" === yC ? wC : void 0,
                inTile: !0
              })]
            }, FC)
          }))
        }), (0, PC.jsx)(Ug, {
          view: IC,
          gold: wC,
          controller: zC
        })]
      })
    }
    var Pg = zC(7477);
    const Wg = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      Vg = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function ag(CC) {
      switch (CC.kind) {
        case "junction":
          return [{
            street: CC.along,
            number: null
          }, {
            street: CC.cross,
            number: null
          }];
        case "plot":
        case "tile":
          return [{
            street: CC.street,
            number: CC.number
          }, null];
        case "street":
          return [{
            street: CC.street,
            number: CC.block
          }, null]
      }
    }

    function Hg(CC) {
      return CC ? `${CC.number}|${CC.street.name}` : ""
    }

    function Rg(CC) {
      let {
        address: FC,
        large: zC,
        rootRef: IC
      } = CC;
      const cC = ag(FC),
        gC = zC && "plot" === FC.kind ? FC.neighbourhood : null,
        yC = (0, wC.useRef)(null),
        kC = (0, wC.useRef)(null),
        GC = (0, wC.useRef)(cC),
        pC = (0, wC.useRef)({
          large: zC,
          top: 0,
          height: 0
        }),
        nC = (0, wC.useRef)([]),
        MC = (0, wC.useRef)(null);
      (0, wC.useLayoutEffect)((() => {
        const CC = GC.current;
        if (GC.current = cC, (0, vC.b)()) return;
        const FC = [];
        if (Hg(CC[0]) !== Hg(cC[0]) && FC.push(yC.current.animate(Wg, {
            duration: 180,
            easing: "ease-out"
          })), cC[1] && !CC[1] && FC.push(kC.current.animate(Vg, {
            duration: 220,
            easing: "ease-out"
          })), FC.length > 0) {
          for (const CC of nC.current) CC.cancel();
          nC.current = FC
        }
      }), [Hg(cC[0]), Hg(cC[1])]), (0, wC.useLayoutEffect)((() => {
        var CC;
        const FC = IC.current,
          wC = pC.current;
        pC.current = {
          large: zC,
          top: FC.offsetTop,
          height: FC.offsetHeight
        }, wC.large === zC || 0 === wC.height || 0 === FC.offsetHeight || (0, vC.b)() || (null === (CC = MC.current) || void 0 === CC || CC.cancel(), MC.current = FC.animate([{
          transform: `translateY(${wC.top-FC.offsetTop}px) scale(${wC.height/FC.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [zC, gC, Hg(cC[0]), Hg(cC[1])]), (0, wC.useEffect)((() => {
        const CC = IC.current,
          FC = new ResizeObserver((() => {
            pC.current = {
              ...pC.current,
              top: CC.offsetTop,
              height: CC.offsetHeight
            }
          }));
        return FC.observe(CC.parentElement), () => {
          var CC;
          FC.disconnect();
          for (const FC of nC.current) FC.cancel();
          null === (CC = MC.current) || void 0 === CC || CC.cancel()
        }
      }), [IC]);
      const [iC, tC] = cC;
      return (0, PC.jsxs)("div", {
        ref: IC,
        className: NC()("GreenvilleNavSign", {
          Large: zC
        }),
        children: [(0, PC.jsxs)(cF.d, {
          level: 3,
          className: "GreenvilleNavBlade",
          children: [null !== gC && (0, PC.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: gC
          }), (0, PC.jsx)(Og, {
            blade: iC,
            textRef: yC
          })]
        }), tC && (0, PC.jsx)(cF.d, {
          level: 3,
          ref: kC,
          className: "GreenvilleNavBlade",
          children: (0, PC.jsx)(Og, {
            blade: tC
          })
        })]
      })
    }

    function Og(CC) {
      let {
        blade: FC,
        textRef: zC
      } = CC;
      return (0, PC.jsxs)("span", {
        ref: zC,
        className: "GreenvilleNavBladeText",
        children: [null !== FC.number && (0, PC.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: FC.number
        }), (0, PC.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [FC.street.shortName, " ", (0, PC.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: FC.street.suffix
          })]
        })]
      })
    }
    const bg = "4rem",
      xg = `translateY(${bg}) scale(1.4)`,
      Zg = [{
        transform: xg,
        opacity: 0
      }, {
        transform: xg,
        opacity: 1,
        offset: .12
      }, {
        transform: xg,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Eg = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Qg(CC) {
      const FC = `0 calc(${bg} + ${(1.4-1)*CC}px)`;
      return [{
        translate: "0 0",
        easing: "ease-out"
      }, {
        translate: FC,
        offset: .12
      }, {
        translate: FC,
        offset: .7,
        easing: "ease-in-out"
      }, {
        translate: "0 0"
      }]
    }

    function Dg(CC) {
      var FC;
      let {
        controller: zC,
        nav: IC
      } = CC;
      (0, fC.g)(RI, null), (0, fC.g)(Uc, null);
      const {
        t: cC
      } = (0, QC.D)(), gC = (0, JC.d)(), yC = (0, wC.useRef)(null), kC = (0, wC.useRef)(null), GC = (0, wC.useRef)(null), pC = (0, wC.useRef)(null), nC = (0, wC.useRef)(null), MC = (0, wC.useRef)(null), NC = (0, Gz.k)("hiddenPlayerNames"), [tC, UC] = (0, wC.useState)(null), {
        top: SC,
        bottom: WC,
        belowToasts: VC
      } = (0, Pg.cb)(tC, tC, !1, !0), aC = zC.getPlace(), HC = IC.getAddress(), RC = IC.isInSewers(), OC = aC && oI(cC, aC, HC, RC, NC), bC = OC ? OC.key : null;
      (0, wC.useLayoutEffect)((() => {
        var CC, FC, zC, IC;
        if (null === bC) return null === (zC = pC.current) || void 0 === zC || zC.cancel(), void(null === (IC = nC.current) || void 0 === IC || IC.cancel());
        if (yC.current === bC) return;
        if (yC.current = bC, gC) return;
        const wC = (0, vC.b)();
        null === (CC = pC.current) || void 0 === CC || CC.cancel(), pC.current = kC.current.animate(wC ? Eg : Zg, {
          duration: wC ? 400 : 2200
        }), null === (FC = nC.current) || void 0 === FC || FC.cancel(), !wC && GC.current && (nC.current = GC.current.animate(Qg(kC.current.offsetHeight), {
          duration: 2200
        }))
      }), [bC]), (0, wC.useLayoutEffect)((() => () => {
        var CC, FC;
        null === (CC = pC.current) || void 0 === CC || CC.cancel(), null === (FC = nC.current) || void 0 === FC || FC.cancel(), iC.o.set(null)
      }), []);
      const xC = tC && WC;
      if ((0, wC.useLayoutEffect)((() => {
          iC.o.set(xC)
        }), [xC]), !aC) return null;
      let ZC = "outside" === HC.kind || RC ? null : HC;
      return !OC || "plot" !== HC.kind && "tile" !== HC.kind ? OC && ZC && (null === (FC = MC.current) || void 0 === FC ? void 0 : FC.key) === OC.key && (ZC = MC.current.address) : MC.current = {
        key: OC.key,
        address: HC
      }, (0, PC.jsxs)("div", {
        ref: UC,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === SC ? void 0 : `${SC}px`,
          "--greenville-toasts-clearance": null === VC ? void 0 : `${VC}px`
        },
        children: [OC && (0, PC.jsx)(ug, {
          title: OC,
          tagRef: kC,
          job: RC || "hudJob" !== aC.kind ? null : aC,
          home: RC || "hudHome" !== aC.kind ? null : aC,
          sewers: RC
        }), ZC && (0, PC.jsx)(Rg, {
          address: ZC,
          large: !OC,
          rootRef: GC
        })]
      })
    }

    function ug(CC) {
      let {
        title: FC,
        tagRef: zC,
        job: IC,
        home: wC,
        sewers: cC
      } = CC;
      return (0, PC.jsxs)(cF.d, {
        level: 3,
        surface: "hud",
        ref: zC,
        className: NC()("GreenvillePlaceTag", {
          Sewers: cC
        }),
        role: "status",
        children: [null !== FC.eyebrow && (0, PC.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: FC.eyebrow
        }), (0, PC.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: FC.name
        }), IC && (0, PC.jsx)(qg, {
          job: IC
        }), wC && (0, PC.jsx)(hg, {
          home: wC
        })]
      })
    }

    function qg(CC) {
      let {
        job: FC
      } = CC;
      const {
        t: zC
      } = (0, QC.D)(), {
        level: IC,
        expInto: wC,
        expNeeded: cC
      } = FC, gC = 0 === cC;
      return (0, PC.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, PC.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, PC.jsx)(tC.b, {
            itemName: YI[FC.job],
            amount: 0
          })
        }), (0, PC.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: zC("greenvilleGame:levelShort", {
            level: IC
          })
        }), (0, PC.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": gC ? 100 : Math.round(wC / cC * 100),
          children: (0, PC.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${gC?1:Math.min(1,wC/cC)})`
            }
          })
        }), !gC && (0, PC.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, IF.e)(wC), "/", (0, IF.e)(cC)]
        }), gC && (0, PC.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: zC("greenvilleGame:levelMax")
        }), null !== FC.status && (0, PC.jsx)(dg, {
          status: FC.status
        })]
      })
    }

    function dg(CC) {
      let {
        status: FC
      } = CC;
      const {
        t: zC
      } = (0, QC.D)();
      switch (FC.kind) {
        case "hudTier":
          return (0, PC.jsxs)("span", {
            className: NC()("GreenvillePlaceChip", {
              Locked: FC.locked
            }),
            children: [FC.locked && (0, PC.jsx)(HF.d, {
              name: "lock"
            }), zC(`greenvilleGame:${FC.tierKey}`)]
          });
        case "hudBay":
          return (0, PC.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [zC("greenvilleGame:demolitionBayObject", {
              material: zC(`greenvilleGame:${FC.materialKey}`),
              object: zC(`greenvilleGame:${FC.objectKey}`)
            }), (0, PC.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, PC.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${FC.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, PC.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: zC("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, PC.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: zC("greenvilleGame:farmGoldenChance", {
              percent: FC.goldenPercent
            })
          })
      }
    }

    function hg(CC) {
      let {
        home: FC
      } = CC;
      const {
        t: zC
      } = (0, QC.D)();
      return FC.pvp || FC.parkour || !FC.visitorsAllowed ? (0, PC.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [FC.pvp && (0, PC.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: zC("greenvilleGame:houseChipPvp")
        }), FC.parkour && (0, PC.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: zC("greenvilleGame:houseChipParkour")
        }), !FC.visitorsAllowed && (0, PC.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, PC.jsx)(HF.d, {
            name: "lock"
          }), zC("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const Tg = "greenvilleTutorialView",
      Bg = "target",
      Xg = "home",
      mg = JF.d + 1e4,
      Lg = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function lg(CC) {
      return null === CC ? "" : "jobs" === CC.kind ? CC.kind : `${CC.owner}|${CC.lineKey}|${CC.action}`
    }
    class eg {
      constructor(CC, FC, zC, IC, wC) {
        this.markers = CC, this.sp = FC, this.send = zC, this.celebrate = IC, this.nav = wC, this.view = Lg, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = CC => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: CC
          })
        }, this.skip = CC => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: CC
          })
        }, this.Ii = CC => {
          const FC = this.view.picker;
          null === FC || FC.movingIn || CC === this.getLatestHouse() || (this.tries.push(CC), this.set({
            ...this.view,
            picker: {
              ...FC,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const CC = this.view.picker;
          null === CC || CC.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, mg), this.set({
            ...this.view,
            picker: {
              ...CC,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const CC = this.view.picker;
          null !== CC && this.set({
            ...this.view,
            picker: {
              ...CC,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const CC = this.view.picker;
          null !== CC && void 0 !== CC && CC.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...CC,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new UF(((CC, FC) => {
          zC({
            tutorialAction: "try",
            tutorialHouse: CC,
            greenvilleHouseTryRequestId: FC
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Mn(CC) {
        switch (CC[0]) {
          case "tutCard": {
            const [, FC, zC, IC, wC, cC, gC, yC, kC] = CC;
            this.setCard({
              kind: "step",
              owner: FC,
              lineKey: zC,
              byDevice: IC,
              count: wC,
              goal: cC,
              action: gC,
              target: yC && {
                x: yC[0],
                y: yC[1],
                z: yC[2],
                labelKey: yC[3]
              },
              skippable: kC
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: CC[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var FC;
            const [, zC, IC, wC] = CC, cC = this.view.picker;
            null !== wC && this.tries.takeAnswer(wC), this.confirmedHouse = IC, this.set({
              ...this.view,
              picker: {
                houses: zC.map((CC => {
                  let [FC, zC, IC] = CC;
                  return {
                    schemName: FC,
                    icon: zC,
                    titleKey: IC
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (FC = null === cC || void 0 === cC ? void 0 : cC.movingIn) && void 0 !== FC && FC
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
            this.celebrate(CC[1], CC[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: CC[1]
            })
        }
      }
      getTarget() {
        const CC = this.view.card;
        return "step" === (null === CC || void 0 === CC ? void 0 : CC.kind) ? CC.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const CC = this.nav.getHomeGate(),
          FC = this.getTarget();
        return null === CC || FC && Math.hypot(FC.x - CC[0], FC.z - CC[1]) < 12 ? null : CC
      }
      frame(CC, FC) {
        if (this.markers.setRender(CC), !this.markers.hasMarkers()) return;
        const zC = this.getTarget();
        zC && this.markers.update(Bg, zC.x, zC.y + 1, zC.z, FC);
        const IC = FC && this.getShownHome();
        IC && this.markers.update(Xg, IC[0], 2, IC[1], FC)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(CC) {
        lg(CC) !== lg(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: CC
        });
        const FC = this.getTarget();
        this.nav.setGoal(FC && {
          x: FC.x,
          z: FC.z
        })
      }
      set(CC) {
        this.view = CC, this.sp(CC)
      }
      press(CC) {
        const FC = JSON.stringify(CC);
        this.pressed.has(FC) || (this.pressed.set(FC, setTimeout((() => {
          this.pressed.delete(FC)
        }), 3e3)), this.send(CC))
      }
      forgetPresses() {
        for (const CC of this.pressed.values()) clearTimeout(CC);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var CC;
        return null !== (CC = this.tries.getPending().at(-1)) && void 0 !== CC ? CC : this.confirmedHouse
      }
    }
    const sg = "GreenvilleHousePickerTitle";

    function jg() {}

    function Kg(CC) {
      let {
        controller: FC
      } = CC;
      (0, fC.g)(Tg, null);
      const zC = FC.getView().picker;
      return (0, PC.jsx)(ZF.e, {
        show: null !== zC,
        forcePointerUnlock: null !== zC,
        close: jg,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== zC && (0, PC.jsx)(Yg, {
          picker: zC,
          controller: FC
        })
      })
    }

    function Yg(CC) {
      let {
        picker: FC,
        controller: zC
      } = CC;
      const {
        t: IC
      } = (0, QC.D)();
      return (0, PC.jsxs)(cF.d, {
        as: "section",
        level: 3,
        surface: "panel",
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": sg,
        children: [(0, PC.jsx)("h2", {
          id: sg,
          className: "GreenvilleHousePickerTitle",
          children: IC("greenvilleGame:tutPickerTitle")
        }), (0, PC.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: FC.houses.map((CC => {
            let {
              schemName: wC,
              icon: cC,
              titleKey: gC
            } = CC;
            const yC = wC === FC.selected;
            return (0, PC.jsxs)("button", {
              type: "button",
              className: NC()("GreenvilleHousePickerHouse", {
                Selected: yC
              }),
              "aria-pressed": yC,
              disabled: FC.movingIn,
              "data-pad-default-focus": yC || void 0,
              onClick: () => {
                zC.Ii(wC)
              },
              children: [(0, PC.jsx)("img", {
                src: `/textures/games/greenville/${cC}`,
                alt: "",
                draggable: !1
              }), (0, PC.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: IC(`greenvilleGame:${gC}`)
              })]
            }, wC)
          }))
        }), (0, PC.jsx)(RF.q, {
          className: "GreenvilleHousePickerMoveIn",
          loading: FC.movingIn,
          onClick: zC.moveIn,
          children: IC("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var rg = zC(66130),
      Ag = zC(2229),
      og = zC(3261),
      Cy = zC(7423);

    function Fy(CC, FC, zC, IC, cC) {
      const gC = cC ? null : IC,
        {
          isTouchScreen: yC
        } = (0, ZC.q)(["isTouchScreen"]),
        kC = (0, JC.d)(),
        GC = (0, wC.useRef)(1 / 0),
        vC = FC => () => performance.now() >= GC.current && !(0, Ag.q)() && null === CC.getView().picker && (FC(), !0),
        pC = !yC && !kC && (null !== zC || null !== gC),
        nC = (0, Cy.e)("hudCard", pC ? {
          yes: zC && vC(zC),
          no: gC && vC(gC)
        } : null);
      return (0, wC.useLayoutEffect)((() => {
        GC.current = nC ? performance.now() + og.A : 1 / 0
      }), [nC, FC]), nC
    }

    function zy(CC) {
      let {
        keyCode: FC
      } = CC;
      return (0, PC.jsx)(EC.b, {
        className: "GreenvilleTutorialCardKey",
        keyCode: FC,
        padHidesKey: !0
      })
    }
    const Iy = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      wy = new DI.e;

    function cy() {
      const [CC, FC] = (0, wC.useState)(null);
      return (0, wC.useLayoutEffect)((() => CC ? wy.claim(CC) : void 0), [CC]), (0, PC.jsx)("div", {
        ref: FC,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function gy(CC) {
      let {
        controller: FC
      } = CC;
      (0, fC.g)(Tg, null);
      const zC = (0, QI.q)(EI.t),
        IC = (0, iC.q)("topCentre"),
        cC = (0, DI.f)(wy),
        gC = zC ? cC : IC,
        [yC] = (0, wC.useState)((() => {
          const CC = document.createElement("div");
          return CC.style.display = "contents", CC
        }));
      (0, wC.useLayoutEffect)((() => {
        if (gC) return gC.append(yC), () => {
          yC.remove()
        }
      }), [gC, yC]);
      const kC = FC.getView().card;
      return gC && (0, xC.createPortal)((0, PC.jsxs)(PC.Fragment, {
        children: ["step" === (null === kC || void 0 === kC ? void 0 : kC.kind) && (0, PC.jsx)(yy, {
          card: kC,
          controller: FC,
          wide: !zC
        }), "jobs" === (null === kC || void 0 === kC ? void 0 : kC.kind) && (0, PC.jsx)(ky, {
          card: kC,
          controller: FC,
          wide: !zC
        })]
      }), yC)
    }

    function yy(CC) {
      let {
        card: FC,
        controller: zC,
        wide: IC
      } = CC;
      const {
        t: wC
      } = (0, QC.D)(), {
        isTouchScreen: cC
      } = (0, ZC.q)(["isTouchScreen"]), gC = wC(`greenvilleGame:${FC.lineKey}${FC.byDevice&&cC?"Touch":""}`, {
        count: (0, IF.e)(FC.count),
        goal: (0, IF.e)(FC.goal),
        target: FC.target && wC(FC.target.labelKey)
      }), yC = FC.goal > 0, kC = FC.skippable ? () => {
        zC.skip(FC.owner)
      } : null, GC = vy(), vC = Fy(zC, lg(FC), "go" === FC.action ? zC.go : null, kC, GC.compact), pC = "go" === FC.action && (0, PC.jsxs)(RF.q, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: zC.go,
        children: [wC("greenvilleGame:tutGo"), vC && (0, PC.jsx)(zy, {
          keyCode: "KeyY"
        })]
      });
      return (0, PC.jsx)(py, {
        wide: IC,
        fold: GC,
        heading: (0, PC.jsxs)(PC.Fragment, {
          children: [(0, PC.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: gC
          }), yC && (0, PC.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, IF.e)(Math.min(FC.count, FC.goal)), "/", (0, IF.e)(FC.goal)]
          })]
        }),
        compactAction: pC,
        body: yC && (0, PC.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, PC.jsx)("span", {
            style: {
              width: `${Math.min(100,100*FC.count/FC.goal)}%`
            }
          })
        }),
        actions: (pC || kC) && (0, PC.jsxs)(PC.Fragment, {
          children: [pC, kC && (0, PC.jsx)(Gy, {
            owner: FC.owner,
            skip: kC,
            showKey: vC
          })]
        })
      })
    }

    function ky(CC) {
      let {
        card: FC,
        controller: zC,
        wide: IC
      } = CC;
      const {
        t: wC
      } = (0, QC.D)(), cC = () => {
        zC.skip("guide")
      }, gC = vy(), yC = Fy(zC, lg(FC), null, cC, gC.compact);
      return (0, PC.jsx)(py, {
        wide: IC,
        fold: gC,
        jobs: !0,
        heading: (0, PC.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: wC("greenvilleGame:tutJobsTitle")
        }),
        body: (0, PC.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: FC.places.map((CC => (0, PC.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, PC.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, PC.jsx)(tC.b, {
                itemName: YI[Iy[CC]],
                amount: 0
              })
            }), (0, PC.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: AI(wC, CC)
            }), (0, PC.jsx)(RF.q, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                zC.goTo(CC)
              },
              children: wC("greenvilleGame:tutGo")
            })]
          }, CC)))
        }),
        actions: (0, PC.jsx)(Gy, {
          owner: "guide",
          skip: cC,
          showKey: yC
        })
      })
    }

    function Gy(CC) {
      let {
        owner: FC,
        skip: zC,
        showKey: IC
      } = CC;
      const {
        t: wC
      } = (0, QC.D)();
      return (0, PC.jsxs)(RF.k, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: zC,
        children: [wC("guide" === FC ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), IC && (0, PC.jsx)(zy, {
          keyCode: "KeyX"
        })]
      })
    }

    function vy() {
      const CC = (0, rg.g)(),
        [FC, zC] = (0, wC.useState)(!1);
      return {
        phone: CC,
        expanded: FC,
        setExpanded: zC,
        compact: CC && !FC
      }
    }

    function py(CC) {
      let {
        wide: FC,
        fold: {
          phone: zC,
          expanded: IC,
          setExpanded: wC,
          compact: cC
        },
        jobs: gC = !1,
        heading: yC,
        compactAction: kC,
        body: GC,
        actions: vC
      } = CC;
      return (0, PC.jsxs)(cF.d, {
        level: 3,
        surface: "hud",
        className: NC()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: FC,
          Jobs: gC,
          Compact: cC
        }),
        children: [(0, PC.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, PC.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [zC && (0, PC.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": IC,
              ...(0, jc.d)((() => {
                wC(!IC)
              }), "pointerup"),
              children: [yC, (0, PC.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: IC ? "\u25b4" : "\u25be"
              })]
            }), !zC && yC, cC && kC]
          }), !cC && GC]
        }), !cC && vC && (0, PC.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: vC
        })]
      })
    }

    function ny(CC) {
      let {
        controller: FC
      } = CC;
      (0, fC.g)(Tg, null), (0, fC.g)(Sc, null);
      const {
        isTouchScreen: zC
      } = (0, ZC.q)(["isTouchScreen"]), {
        t: IC
      } = (0, QC.D)(), wC = FC.getTarget(), cC = FC.getShownHome();
      return null === wC && null === cC ? null : (0, PC.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== wC && (0, PC.jsx)(dw, {
          bind: FC.markers.bindMarker(Bg),
          look: "house",
          label: IC(wC.labelKey),
          extra: zC && (0, PC.jsx)(HF.d, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, PC.jsx)(HF.d, {
            name: "flag"
          })
        }), null !== cC && (0, PC.jsx)(dw, {
          bind: FC.markers.bindMarker(Xg),
          look: "house",
          label: IC("greenvilleGame:tutMarkHome"),
          children: (0, PC.jsx)(HF.d, {
            name: "house"
          })
        })]
      })
    }
    var My = zC(66452),
      Ny = zC(66460);
    class iy {
      constructor(CC, FC, zC) {
        this.api = CC, this.localPlayerId = FC, this.muffle = zC, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), CC.preloadSounds(["thunderRain"])
      }
      strike(CC, FC, zC) {
        const IC = this.api.getCameraPosition(),
          wC = Math.hypot(IC[0] - CC, IC[2] - FC);
        if (wC > 160) return;
        if ("underground" !== this.muffle()) {
          var cC;
          const CC = .55 * (1 - .6 * wC / 160) * (zC ? .35 : 1);
          null === (cC = this.flashAnimation) || void 0 === cC || cC.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: CC,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const gC = setTimeout((() => {
          this.thunders.delete(gC), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - wC / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), wC / 60 * 1e3);
        this.thunders.add(gC)
      }
      dispose() {
        var CC;
        null === (CC = this.flashAnimation) || void 0 === CC || CC.cancel(), this.flash.remove();
        for (const FC of this.thunders) clearTimeout(FC);
        this.thunders.clear()
      }
    }
    const ty = {
        rain: {
          style: Ny.b,
          rate: .6
        },
        storm: {
          style: Ny.b,
          rate: 1
        },
        snow: {
          style: {
            ...Ny.d,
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
      Jy = "greenvilleWeatherView";
    class fy {
      constructor(CC, FC, zC) {
        this.api = CC, this.localPlayerId = FC, this.name = zC, this.sound = null, CC.preloadSounds([zC])
      }
      set(CC, FC) {
        0 === CC ? this.stop() : this.sound ? this.sound.setRelativeVolume(CC).setMuffle(FC) : this.sound = this.api.playSound(this.localPlayerId, this.name, CC, 1, void 0, !0).setMuffle(FC)
      }
      stop() {
        var CC;
        null === (CC = this.sound) || void 0 === CC || CC.stop(), this.sound = null
      }
    }
    class Uy {
      constructor(CC, FC, zC) {
        this.api = CC, this.localPlayerId = FC, this.publishWeather = zC, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new iy(CC, FC, (() => this.muffle())), this.rain = new fy(CC, FC, "rainLoop"), this.roofPatter = new fy(CC, FC, "rainOnRoofLoop"), CC.prepareSoundMuffle("underground")
      }
      Mn(CC) {
        if ("weather" === CC[0]) this.weather = CC[1], this.publishWeather(this.weather);
        else if ("lightning" === CC[0]) {
          var FC, zC;
          this.lightning.strike(CC[1], CC[2], null !== (FC = null === (zC = this.precipitation) || void 0 === zC ? void 0 : zC.isRoofed()) && void 0 !== FC && FC)
        } else this.inCabin = CC[1]
      }
      getWeather() {
        return this.weather
      }
      frame(CC, FC) {
        this.inSewers = FC;
        const zC = performance.now(),
          IC = 0 === this.lastMs ? 0 : Math.min(zC - this.lastMs, 250);
        if (this.lastMs = zC, this.shown !== this.weather && 0 === this.strength) {
          var wC, cC;
          this.shown = this.weather;
          const CC = null === (wC = ty[this.shown]) || void 0 === wC ? void 0 : wC.style;
          var gC;
          if (CC && CC !== (null === (cC = this.precipitation) || void 0 === cC ? void 0 : cC.style)) null === (gC = this.precipitation) || void 0 === gC || gC.dispose(), this.precipitation = new My.c(this.api, CC)
        }
        const yC = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = yC > this.strength ? Math.min(yC, this.strength + IC / 2e4) : Math.max(yC, this.strength - IC / 2e4);
        const kC = ty[this.shown];
        kC && this.precipitation.onAfterRender(CC, this.strength * kC.rate);
        const GC = (null === kC || void 0 === kC ? void 0 : kC.style) === Ny.b ? this.strength * kC.rate : 0;
        this.rain.set(.35 * GC, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * GC : 0, null)
      }
      dispose() {
        var CC;
        null === (CC = this.precipitation) || void 0 === CC || CC.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Sy = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      Py = {
        clear: Sy,
        rain: {
          ...Sy,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Sy,
          deliveryGold: 1.5
        },
        snow: {
          ...Sy,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Sy,
          smugglerPrice: .75
        }
      },
      Wy = {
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

    function Vy(CC) {
      let {
        controller: FC
      } = CC;
      (0, fC.g)(Jy, null);
      const {
        t: zC
      } = (0, QC.D)(), IC = FC ? FC.getWeather() : "clear";
      if ("clear" === IC) return null;
      const {
        modifier: wC,
        icon: cC,
        nameKey: gC,
        perkKey: yC,
        perk: kC
      } = Wy[IC], GC = zC(yC, {
        percent: Math.round(100 * Math.abs(Py[IC][kC] - 1))
      });
      return (0, PC.jsx)(iC.e, {
        placement: "statBars",
        children: (0, PC.jsxs)("div", {
          className: NC()("GreenvilleWeatherChip", wC),
          role: "img",
          "aria-label": `${zC(gC)}: ${GC}`,
          children: [(0, PC.jsx)(HF.d, {
            name: cC,
            className: "GreenvilleWeatherChipIcon"
          }), (0, PC.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: GC
          })]
        })
      })
    }
    const ay = function(CC, FC, zC, IC) {
      let vC, {
        localPlayerId: MC
      } = IC;
      const NC = new kw((CC => {
          cC.k.sp(yw, CC)
        })),
        iC = new nC((CC => {
          cC.k.sp(pC, CC)
        }), NC.holdFor),
        tC = {
          onGain: () => {
            vC.playSound(MC, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (CC, FC) => {
            vC.playSound(MC, "pickUp", .3, 1 + .5 * CC / Math.max(1, FC - 1))
          }
        },
        JC = [],
        fC = {
          open: CC => {
            for (const FC of JC) FC !== CC && FC.onMenuClosed();
            (0, kC.F)()
          },
          close: kC.l,
          dismiss: kC.o
        },
        UC = new Ez((CC => {
          cC.k.sp(xz, CC)
        }), fC, ((CC, FC) => {
          vC.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: CC,
            greenvilleOreSellRequestId: FC
          })
        })),
        SC = new aF((CC => {
          cC.k.sp(WF, CC)
        }), fC, ((CC, FC) => {
          vC.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: CC,
            greenvilleDemolitionPickRequestId: FC
          })
        })),
        PC = new sF((CC => {
          cC.k.sp(lF, CC)
        }), fC, ((CC, FC) => {
          vC.sendMessageToServer("greenvilleGaragePick", {
            garageCar: CC,
            greenvilleGaragePickRequestId: FC
          })
        })),
        WC = new fw((CC => {
          cC.k.sp(iw, CC)
        })),
        VC = new bI((CC => {
          cC.k.sp(RI, CC)
        }), (CC => {
          cC.k.sp(OI, CC)
        })),
        aC = new ac(Fg(zC), (CC => {
          cC.k.sp(Uc, CC)
        }), (CC => {
          cC.k.sp(Sc, CC)
        }), (CC => {
          cC.k.sp(Pc, CC)
        })),
        HC = new Lw((CC => {
          cC.k.sp(Xw, CC)
        }), fC, aC);
      let RC = null,
        OC = null,
        bC = null,
        xC = null;
      const ZC = new yz((CC => {
          cC.k.sp(cz, CC)
        }), (CC => {
          cC.k.sp(gz, CC)
        }), fC, (CC => {
          vC.sendMessageToServer("greenvilleLumberAction", CC)
        })),
        EC = new II((CC => {
          cC.k.sp(CI, CC)
        }), (CC => {
          cC.k.sp(FI, CC)
        }), fC, (CC => {
          vC.sendMessageToServer("greenvilleFarmAction", CC)
        })),
        QC = new pg((CC => {
          cC.k.sp(Gg, CC)
        }), fC, ((CC, FC, zC) => {
          vC.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: CC,
            smugglerSlot: FC,
            greenvilleSmuggleRequestId: zC
          })
        }), (() => {
          (0, gC.e)(vC, MC)
        }));
      JC.push(UC, SC, PC, ZC, EC, QC, HC);
      let DC = null,
        uC = null,
        qC = null;
      return {
        onCreate: CC => {
          vC = CC, aC.start(CC), RC = new Bw(WC), OC = new Ew(CC, WC), xC = zC ? null : new Uy(CC, MC, (CC => {
            cC.k.sp(Jy, CC)
          })), bC = new eg(new GC.d(Tw, "greenvilleGame:marketDistance"), (CC => {
            cC.k.sp(Tg, CC)
          }), (FC => {
            CC.sendMessageToServer("greenvilleTutorialAction", FC)
          }), NC.celebrate, aC), DC = (0, kC.R)((0, wC.createElement)(wC.Fragment, null, (0, wC.createElement)(Dg, {
            controller: VC,
            nav: aC
          }), (0, wC.createElement)(AC, {
            controller: iC
          }), (0, wC.createElement)(nw, {
            controller: NC
          }), (0, wC.createElement)(uw, {
            market: WC,
            markers: RC
          }), (0, wC.createElement)(ny, {
            controller: bC
          }), (0, wC.createElement)(Kg, {
            controller: bC
          }), (0, wC.createElement)(Pw, {
            controller: WC
          }), (0, wC.createElement)(gy, {
            controller: bC
          }), (0, wC.createElement)(cg, {
            controller: VC
          }), (0, wC.createElement)(Vy, {
            controller: xC
          }), (0, wC.createElement)(Cw, {
            controller: VC
          }, (0, wC.createElement)(cy), (0, wC.createElement)(Kc, {
            controller: aC,
            onOpen: HC.open
          }), (0, wC.createElement)(NF, {
            sounds: tC
          }), (0, wC.createElement)(HI, {
            controller: EC
          }), (0, wC.createElement)(Vw, {
            controller: WC
          }), (0, wC.createElement)(bz, {
            controller: ZC
          })), (0, wC.createElement)(yg, {
            controller: VC
          })), {
            content: (0, wC.createElement)(wC.Fragment, null, (0, wC.createElement)(qz, {
              controller: UC
            }), (0, wC.createElement)(LF, {
              controller: SC
            }), (0, wC.createElement)(YF, {
              controller: PC
            }), (0, wC.createElement)(Oz, {
              controller: ZC
            }), (0, wC.createElement)(VI, {
              controller: EC
            }), (0, wC.createElement)(Sg, {
              controller: QC
            }), (0, wC.createElement)(ec, {
              controller: HC,
              nav: aC
            })),
            onClose: () => {
              for (const CC of JC) CC.onMenuClosed()
            }
          }), uC = (0, kC.M)(HC.open), qC = (0, yC.p)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: HC.open
          })
        },
        onClose: () => {
          var CC;
          DC(), uC(), qC(), aC.dispose(), NC.dispose(), iC.dispose(), UC.dropPresses(), SC.dropPresses(), PC.dropPresses(), RC.waypoints.dispose(), OC.dispose(), ZC.dropPresses(), EC.dropPresses(), bC.dispose(), QC.dropPresses(), null === (CC = xC) || void 0 === CC || CC.dispose()
        },
        onAfterRender: (CC, FC) => {
          var zC;
          const IC = vC.getPositionView(MC);
          RC.frame(FC, IC), OC.frame(), bC.frame(FC, IC), aC.frame(FC, IC, vC.isLocalPlayerInVehicle()), null === (zC = xC) || void 0 === zC || zC.frame(FC.cameraPosition, aC.isInSewers())
        },
        onReceivedMessageFromServer: (CC, FC) => {
          "greenvilleBackpack" === CC ? iC.Mn(FC) : "greenvilleOreBuyer" === CC ? UC.Mn(FC) : "greenvilleLumberMill" === CC ? ZC.Mn(FC) : "greenvilleDemolition" === CC ? SC.Mn(FC) : "greenvilleGarage" === CC ? PC.Mn(FC) : "greenvilleFarmBoard" === CC ? EC.Mn(FC) : "greenvilleSmuggler" === CC ? QC.Mn(FC) : "greenvilleMarket" === CC ? WC.Mn(FC) : "greenvilleHud" === CC ? VC.Mn(FC) : "greenvilleLevelUp" === CC ? NC.Mn(FC) : "greenvillePlots" === CC ? aC.Mn(FC) : "greenvilleMapMarkers" === CC ? aC.receiveMarkers(FC) : "greenvilleTutorial" === CC ? bC.Mn(FC) : "greenvilleWeather" === CC && xC.Mn(FC)
        }
      }
    }
  },
  65908: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      e: () => kC,
      g: () => wC
    });
    const IC = 1 / .6;

    function wC(CC, FC, zC) {
      return {
        at: CC,
        colours: [FC, zC],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const cC = {
      kind: "smokePuff"
    };

    function gC(CC, FC) {
      var zC, wC;
      return {
        texture: null !== (zC = CC.texture) && void 0 !== zC ? zC : CC.soft ? cC : "square_particle",
        capacity: FC,
        minLifeTime: CC.life[0] / IC,
        maxLifeTime: CC.life[1] / IC,
        minEmitPower: CC.power[0] * IC,
        maxEmitPower: CC.power[1] * IC,
        minSize: CC.size[0],
        maxSize: CC.size[1],
        emitRate: 0,
        gravity: [0, CC.lift * IC * IC, 0],
        dir1: [-CC.spread, 1, -CC.spread],
        dir2: [CC.spread, 1, CC.spread],
        colorGradients: CC.ramp ? (wC = CC.ramp, wC.map((CC => {
          let {
            at: FC,
            colours: [
              [zC, IC, wC],
              [cC, gC, yC]
            ],
            alpha: kC
          } = CC;
          return {
            timeFraction: FC,
            minColor: [zC, IC, wC, kC],
            maxColor: [cC, gC, yC, kC]
          }
        }))) : yC(CC),
        blendMode: CC.blendMode,
        shrinkFrom: CC.shrinkFrom
      }
    }

    function yC(CC) {
      const [
        [FC, zC, IC],
        [wC, cC, gC]
      ] = CC.colours, [yC, kC] = "number" === typeof CC.alpha ? [CC.alpha, CC.alpha] : CC.alpha, GC = {
        minColor: [FC, zC, IC, yC],
        maxColor: [wC, cC, gC, kC]
      }, vC = [{
        timeFraction: 0,
        ...GC
      }];
      return CC.hold && vC.push({
        timeFraction: CC.hold,
        ...GC
      }), vC.push({
        timeFraction: 1,
        minColor: [FC, zC, IC, 0],
        maxColor: [wC, cC, gC, 0]
      }), vC
    }
    class kC {
      constructor(CC, FC, zC) {
        this.style = CC, this.capacity = FC, this.half = zC, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(CC, FC, zC) {
        var IC;
        let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (zC === this.lastFrame) return !1;
        if (this.lastFrame = zC, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const cC = null !== (IC = this.particles) && void 0 !== IC ? IC : this.make(CC, FC, zC);
        return cC && (cC.moveTo(FC, this.half), cC.emit(wC)), !0
      }
      make(CC, FC, zC) {
        if (zC - this.failedFrame < this.retryFrames && zC >= this.failedFrame) return null;
        const IC = CC.createParticles(gC(this.style, this.capacity), {
          pos: FC,
          half: this.half
        });
        return IC.isLive() ? (this.retryFrames = 0, this.particles = IC, IC) : (IC.dispose(), this.failedFrame = zC, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66452: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(119);
    class wC {
      constructor(CC, FC) {
        this.api = CC, this.style = FC, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, IC.isMobile)() ? FC.touch : FC.desktop;
        const {
          half: zC,
          low: wC,
          high: cC
        } = FC.box;
        this.boxHalfExtents = [zC, (cC - wC) / 2, zC]
      }
      onAfterRender(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const zC = performance.now(),
          IC = 0 === this.lastMs ? 0 : Math.min(zC - this.lastMs, 250) / 1e3;
        this.lastMs = zC;
        const {
          half: wC,
          low: cC,
          high: gC
        } = this.style.box, yC = Math.hypot(CC[0] - this.last[0], CC[1] - this.last[1], CC[2] - this.last[2]) > wC;
        if (this.last[0] = CC[0], this.last[1] = CC[1], this.last[2] = CC[2], yC && this.dispose(), (yC || zC >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = zC + 250, this.roofed = this.hasRoof(CC)), !this.api.particlesEnabled()) return void this.dispose();
        const kC = this.tier.perS * FC;
        if (this.roofed || kC <= 0) return void(this.budget = 0);
        const GC = this.at;
        let vC;
        GC[0] = CC[0], GC[1] = CC[1] + (cC + gC) / 2, GC[2] = CC[2], this.system ? (this.budget = Math.min(this.budget + kC * IC, kC / 4), vC = Math.floor(this.budget), this.budget -= vC) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: GC,
          half: this.boxHalfExtents
        }), vC = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), vC > 0 && (this.system.moveTo(GC, this.boxHalfExtents), this.system.emit(vC))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var CC;
        null === (CC = this.system) || void 0 === CC || CC.dispose(), this.system = null
      }
      hasRoof(CC) {
        let [FC, zC, IC] = CC;
        const wC = Math.floor(FC),
          cC = Math.floor(IC);
        let gC = 0;
        for (let yC = Math.floor(zC) + 1; yC <= Math.floor(zC) + this.style.box.high; yC++)
          if (gC = this.api.isSolidToPlayerBlockId(this.api.getBlockId(wC, yC, cC)) ? gC + 1 : 0, gC >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66393: (CC, FC, zC) => {
    function IC(CC) {
      return document.querySelector(`.HotBar [data-inven-idx="${CC}"]`)
    }
    zC.d(FC, {
      b: () => IC
    })
  },
  66460: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC,
      d: () => kC
    });
    var IC = zC(4830),
      wC = zC(65908);

    function cC(CC, FC, zC, IC) {
      let [wC, cC, gC] = CC;
      return [{
        timeFraction: 0,
        minColor: [wC, cC, gC, 0]
      }, {
        timeFraction: zC,
        minColor: [wC, cC, gC, FC]
      }, {
        timeFraction: IC,
        minColor: [wC, cC, gC, FC]
      }, {
        timeFraction: 1,
        minColor: [wC, cC, gC, 0]
      }]
    }
    const gC = [8, 12],
      yC = .3,
      kC = {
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
          minLifeTime: gC[0] / wC.b,
          maxLifeTime: gC[1] / wC.b,
          minEmitPower: 1.1 * wC.b * .8,
          maxEmitPower: 1.1 * wC.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [yC, -1, yC],
          colorGradients: cC([245, 250, 255], .9, .12, .85),
          blendMode: IC.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      GC = [.9, 1.2],
      vC = [.04, .1],
      pC = {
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
          minLifeTime: GC[0] / wC.b,
          maxLifeTime: GC[1] / wC.b,
          minEmitPower: 14 * wC.b * .9,
          maxEmitPower: 14 * wC.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [vC[0], -1, vC[0]],
          dir2: [vC[1], -1, vC[1]],
          colorGradients: cC([190, 210, 235], .6, .08, .9),
          blendMode: IC.e.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  66130: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => yC,
      h: () => gC
    });
    var IC = zC(1258);
    const wC = "(max-height: 420px), (max-width: 650px)";

    function cC() {
      return (0, IC.b)(wC)
    }

    function gC(CC) {
      return (0, IC.h)(wC, CC)
    }

    function yC() {
      return (0, IC.e)(wC)
    }
  },
  66143: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => cC
    });
    const IC = new WeakMap;

    function wC(CC) {
      let FC = IC.get(CC);
      return FC || (FC = {
        hidden: CC.hidden,
        x: NaN,
        y: NaN
      }, IC.set(CC, FC)), FC
    }

    function cC(CC, FC) {
      const zC = wC(CC);
      zC.hidden !== FC && (zC.hidden = FC, CC.hidden = FC)
    }

    function gC(CC, FC, zC) {
      const IC = wC(CC);
      IC.x === FC && IC.y === zC || (IC.x = FC, IC.y = zC, CC.style.translate = `${FC}vw ${zC}vh`)
    }
  },
  44053: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      f: () => yC
    });
    var IC = zC(10683);

    function wC(CC, FC, zC) {
      const IC = CC - FC + (CC - zC);
      return Math.max(.65, Math.min(1.2, .97 + .055 * IC))
    }
    const cC = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      gC = [150, 150, 150],
      yC = -2147483648;
    class kC {
      constructor(CC) {
        this.averages = CC, this.byId = new Map
      }
      get(CC) {
        var FC, zC, wC, yC, kC;
        const GC = this.byId.get(CC);
        if (void 0 !== GC) return GC;
        const vC = null !== (FC = null === (zC = IC.h[CC]) || void 0 === zC ? void 0 : zC.name) && void 0 !== FC ? FC : "",
          pC = vC.split("|")[0],
          nC = null !== (wC = this.averages[vC]) && void 0 !== wC ? wC : this.averages[pC],
          MC = null !== (yC = null !== (kC = null === nC || void 0 === nC ? void 0 : nC[0]) && void 0 !== kC ? kC : cC[pC]) && void 0 !== yC ? yC : 0 === (null === nC || void 0 === nC ? void 0 : nC.length) ? null : gC;
        return this.byId.set(CC, MC), MC
      }
      getDrawnIds() {
        const CC = new Uint8Array(65536);
        for (let FC = 1; FC < 65536; FC++) void 0 !== IC.h[FC] && null !== this.get(FC) && (CC[FC] = 1);
        return CC
      }
      drawPixel(CC, FC, zC, IC, cC, gC) {
        const kC = wC(IC, cC === yC ? IC : cC, gC === yC ? IC : gC),
          GC = this.get(zC);
        CC[FC] = GC[0] * kC, CC[FC + 1] = GC[1] * kC, CC[FC + 2] = GC[2] * kC, CC[FC + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);