export const id = 367;
export const ids = [367];
export const modules = {
  55335: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => mF,
      e: () => ZF,
      f: () => aF,
      h: () => GC,
      i: () => LF,
      j: () => vC,
      n: () => fF
    });
    var IC = zC(55340),
      wC = zC(55349),
      cC = zC(55370);
    class gC {
      constructor(CC, FC, zC, IC) {
        this.state = CC, this.pos = FC, this.explicit = zC, this.view = IC, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(CC) {
        let FC = (0, cC.pb)(this.state).resolveInner(this.pos, -1);
        for (; FC && CC.indexOf(FC.name) < 0;) FC = FC.parent;
        return FC ? {
          from: FC.from,
          to: this.pos,
          text: this.state.sliceDoc(FC.from, this.pos),
          type: FC.type
        } : null
      }
      matchBefore(CC) {
        let FC = this.state.doc.lineAt(this.pos),
          zC = Math.max(FC.from, this.pos - 250),
          IC = FC.text.slice(zC - FC.from, this.pos - FC.from),
          wC = IC.search(MC(CC, !1));
        return wC < 0 ? null : {
          from: zC + wC,
          to: this.pos,
          text: IC.slice(wC)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(CC, FC, zC) {
        "abort" == CC && this.abortListeners && (this.abortListeners.push(FC), zC && zC.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function yC(CC) {
      let FC = Object.keys(CC).join(""),
        zC = /\w/.test(FC);
      return zC && (FC = FC.replace(/\w/g, "")), `[${zC?"\\w":""}${FC.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function kC(CC) {
      let FC = Object.create(null),
        zC = Object.create(null);
      for (let {
          label: wC
        }
        of CC) {
        FC[wC[0]] = !0;
        for (let CC = 1; CC < wC.length; CC++) zC[wC[CC]] = !0
      }
      let IC = yC(FC) + yC(zC) + "*$";
      return [new RegExp("^" + IC), new RegExp(IC)]
    }

    function GC(CC) {
      let FC = CC.map((CC => "string" == typeof CC ? {
          label: CC
        } : CC)),
        [zC, IC] = FC.every((CC => /^\w+$/.test(CC.label))) ? [/\w*$/, /\w+$/] : kC(FC);
      return CC => {
        let wC = CC.matchBefore(IC);
        return wC || CC.explicit ? {
          from: wC ? wC.from : CC.pos,
          options: FC,
          validFor: zC
        } : null
      }
    }

    function vC(CC, FC) {
      return zC => {
        for (let FC = (0, cC.pb)(zC.state).resolveInner(zC.pos, -1); FC; FC = FC.parent) {
          if (CC.indexOf(FC.name) > -1) return null;
          if (FC.type.isTop) break
        }
        return FC(zC)
      }
    }
    class pC {
      constructor(CC, FC, zC, IC) {
        this.completion = CC, this.source = FC, this.match = zC, this.score = IC
      }
    }

    function nC(CC) {
      return CC.selection.main.from
    }

    function MC(CC, FC) {
      var zC;
      let {
        source: IC
      } = CC, wC = FC && "^" != IC[0], cC = "$" != IC[IC.length - 1];
      return wC || cC ? new RegExp(`${wC?"^":""}(?:${IC})${cC?"$":""}`, null !== (zC = CC.flags) && void 0 !== zC ? zC : CC.ignoreCase ? "i" : "") : CC
    }
    const NC = IC.d.define();

    function iC(CC, FC, zC, wC) {
      let {
        main: cC
      } = CC.selection, gC = zC - cC.from, yC = wC - cC.from;
      return {
        ...CC.changeByRange((kC => {
          if (kC != cC && zC != wC && CC.sliceDoc(kC.from + gC, kC.from + yC) != CC.sliceDoc(zC, wC)) return {
            range: kC
          };
          let GC = CC.toText(FC);
          return {
            changes: {
              from: kC.from + gC,
              to: wC == cC.from ? kC.to : kC.from + yC,
              insert: GC
            },
            range: IC.j.cursor(kC.from + gC + GC.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const tC = new WeakMap;

    function JC(CC) {
      if (!Array.isArray(CC)) return CC;
      let FC = tC.get(CC);
      return FC || tC.set(CC, FC = GC(CC)), FC
    }
    const fC = IC.F.define(),
      UC = IC.F.define();
    class SC {
      constructor(CC) {
        this.pattern = CC, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let FC = 0; FC < CC.length;) {
          let zC = (0, IC.Q)(CC, FC),
            wC = (0, IC.R)(zC);
          this.chars.push(zC);
          let cC = CC.slice(FC, FC + wC),
            gC = cC.toUpperCase();
          this.folded.push((0, IC.Q)(gC == cC ? cC.toLowerCase() : gC, 0)), FC += wC
        }
        this.astral = CC.length != this.chars.length
      }
      ret(CC, FC) {
        return this.score = CC, this.matched = FC, this
      }
      match(CC) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (CC.length < this.pattern.length) return null;
        let {
          chars: FC,
          folded: zC,
          any: wC,
          precise: cC,
          byWord: gC
        } = this;
        if (1 == FC.length) {
          let wC = (0, IC.Q)(CC, 0),
            cC = (0, IC.R)(wC),
            gC = cC == CC.length ? 0 : -100;
          if (wC == FC[0]);
          else {
            if (wC != zC[0]) return null;
            gC += -200
          }
          return this.ret(gC, [0, cC])
        }
        let yC = CC.indexOf(this.pattern);
        if (0 == yC) return this.ret(CC.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let kC = FC.length,
          GC = 0;
        if (yC < 0) {
          for (let cC = 0, gC = Math.min(CC.length, 200); cC < gC && GC < kC;) {
            let gC = (0, IC.Q)(CC, cC);
            gC != FC[GC] && gC != zC[GC] || (wC[GC++] = cC), cC += (0, IC.R)(gC)
          }
          if (GC < kC) return null
        }
        let vC = 0,
          pC = 0,
          nC = !1,
          MC = 0,
          NC = -1,
          iC = -1,
          tC = /[a-z]/.test(CC),
          JC = !0;
        for (let fC = 0, UC = Math.min(CC.length, 200), SC = 0; fC < UC && pC < kC;) {
          let wC = (0, IC.Q)(CC, fC);
          yC < 0 && (vC < kC && wC == FC[vC] && (cC[vC++] = fC), MC < kC && (wC == FC[MC] || wC == zC[MC] ? (0 == MC && (NC = fC), iC = fC + 1, MC++) : MC = 0));
          let GC, UC = wC < 255 ? wC >= 48 && wC <= 57 || wC >= 97 && wC <= 122 ? 2 : wC >= 65 && wC <= 90 ? 1 : 0 : (GC = (0, IC.gb)(wC)) != GC.toLowerCase() ? 1 : GC != GC.toUpperCase() ? 2 : 0;
          (!fC || 1 == UC && tC || 0 == SC && 0 != UC) && (FC[pC] == wC || zC[pC] == wC && (nC = !0) ? gC[pC++] = fC : gC.length && (JC = !1)), SC = UC, fC += (0, IC.R)(wC)
        }
        return pC == kC && 0 == gC[0] && JC ? this.result((nC ? -200 : 0) - 100, gC, CC) : MC == kC && 0 == NC ? this.ret(-200 - CC.length + (iC == CC.length ? 0 : -100), [0, iC]) : yC > -1 ? this.ret(-700 - CC.length, [yC, yC + this.pattern.length]) : MC == kC ? this.ret(-900 - CC.length, [NC, iC]) : pC == kC ? this.result((nC ? -200 : 0) - 100 - 700 + (JC ? 0 : -1100), gC, CC) : 2 == FC.length ? null : this.result((wC[0] ? -700 : 0) - 200 - 1100, wC, CC)
      }
      result(CC, FC, zC) {
        let wC = [],
          cC = 0;
        for (let gC of FC) {
          let CC = gC + (this.astral ? (0, IC.R)((0, IC.Q)(zC, gC)) : 1);
          cC && wC[cC - 1] == gC ? wC[cC - 1] = CC : (wC[cC++] = gC, wC[cC++] = CC)
        }
        return this.ret(CC - zC.length, wC)
      }
    }
    class PC {
      constructor(CC) {
        this.pattern = CC, this.matched = [], this.score = 0, this.folded = CC.toLowerCase()
      }
      match(CC) {
        if (CC.length < this.pattern.length) return null;
        let FC = CC.slice(0, this.pattern.length),
          zC = FC == this.pattern ? 0 : FC.toLowerCase() == this.folded ? -200 : null;
        return null == zC ? null : (this.matched = [0, FC.length], this.score = zC + (CC.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const WC = IC.l.define({
      combine: CC => (0, IC.V)(CC, {
        activateOnTyping: !0,
        activateOnCompletion: () => !1,
        activateOnTypingDelay: 100,
        selectOnOpen: !0,
        override: null,
        closeOnBlur: !0,
        maxRenderedOptions: 100,
        defaultKeymap: !0,
        tooltipClass: () => "",
        optionClass: () => "",
        aboveCursor: !1,
        icons: !0,
        addToOptions: [],
        positionInfo: aC,
        filterStrict: !1,
        compareCompletions: (CC, FC) => (CC.sortText || CC.label).localeCompare(FC.sortText || FC.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (CC, FC) => CC && FC,
        closeOnBlur: (CC, FC) => CC && FC,
        icons: (CC, FC) => CC && FC,
        tooltipClass: (CC, FC) => zC => VC(CC(zC), FC(zC)),
        optionClass: (CC, FC) => zC => VC(CC(zC), FC(zC)),
        addToOptions: (CC, FC) => CC.concat(FC),
        filterStrict: (CC, FC) => CC || FC
      })
    });

    function VC(CC, FC) {
      return CC ? FC ? CC + " " + FC : CC : FC
    }

    function aC(CC, FC, zC, IC, cC, gC) {
      let yC, kC, GC = CC.textDirection == wC.i.RTL,
        vC = GC,
        pC = !1,
        nC = "top",
        MC = FC.left - cC.left,
        NC = cC.right - FC.right,
        iC = IC.right - IC.left,
        tC = IC.bottom - IC.top;
      if (vC && MC < Math.min(iC, NC) ? vC = !1 : !vC && NC < Math.min(iC, MC) && (vC = !0), iC <= (vC ? MC : NC)) yC = Math.max(cC.top, Math.min(zC.top, cC.bottom - tC)) - FC.top, kC = Math.min(400, vC ? MC : NC);
      else {
        pC = !0, kC = Math.min(400, (GC ? FC.right : cC.right - FC.left) - 30);
        let CC = cC.bottom - FC.bottom;
        CC >= tC || CC > FC.top ? yC = zC.bottom - FC.top : (nC = "bottom", yC = FC.bottom - zC.top)
      }
      return {
        style: `${nC}: ${yC/((FC.bottom-FC.top)/gC.offsetHeight)}px; max-width: ${kC/((FC.right-FC.left)/gC.offsetWidth)}px`,
        class: "cm-completionInfo-" + (pC ? GC ? "left-narrow" : "right-narrow" : vC ? "left" : "right")
      }
    }
    const HC = IC.F.define();

    function RC(CC) {
      let FC = CC.addToOptions.slice();
      return CC.icons && FC.push({
        render(CC) {
          let FC = document.createElement("div");
          return FC.classList.add("cm-completionIcon"), CC.type && FC.classList.add(...CC.type.split(/\s+/g).map((CC => "cm-completionIcon-" + CC))), FC.setAttribute("aria-hidden", "true"), FC
        },
        position: 20
      }), FC.push({
        render(CC, FC, zC, IC) {
          let wC = document.createElement("span");
          wC.className = "cm-completionLabel";
          let cC = CC.displayLabel || CC.label,
            gC = 0;
          for (let yC = 0; yC < IC.length;) {
            let CC = IC[yC++],
              FC = IC[yC++];
            CC > gC && wC.appendChild(document.createTextNode(cC.slice(gC, CC)));
            let zC = wC.appendChild(document.createElement("span"));
            zC.appendChild(document.createTextNode(cC.slice(CC, FC))), zC.className = "cm-completionMatchedText", gC = FC
          }
          return gC < cC.length && wC.appendChild(document.createTextNode(cC.slice(gC))), wC
        },
        position: 50
      }, {
        render(CC) {
          if (!CC.detail) return null;
          let FC = document.createElement("span");
          return FC.className = "cm-completionDetail", FC.textContent = CC.detail, FC
        },
        position: 80
      }), FC.sort(((CC, FC) => CC.position - FC.position)).map((CC => CC.render))
    }

    function OC(CC, FC, zC) {
      if (CC <= zC) return {
        from: 0,
        to: CC
      };
      if (FC < 0 && (FC = 0), FC <= CC >> 1) {
        let CC = Math.floor(FC / zC);
        return {
          from: CC * zC,
          to: (CC + 1) * zC
        }
      }
      let IC = Math.floor((CC - FC) / zC);
      return {
        from: CC - (IC + 1) * zC,
        to: CC - IC * zC
      }
    }
    class bC {
      constructor(CC, FC, zC) {
        this.view = CC, this.stateField = FC, this.applyCompletion = zC, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: CC => this.placeInfo(CC),
          key: this
        }, this.space = null, this.currentClass = "";
        let IC = CC.state.field(FC),
          {
            options: wC,
            selected: cC
          } = IC.open,
          gC = CC.state.facet(WC);
        this.optionContent = RC(gC), this.optionClass = gC.optionClass, this.tooltipClass = gC.tooltipClass, this.range = OC(wC.length, cC, gC.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(CC.state), this.dom.addEventListener("mousedown", (zC => {
          let {
            options: IC
          } = CC.state.field(FC).open;
          for (let FC, wC = zC.target; wC && wC != this.dom; wC = wC.parentNode)
            if ("LI" == wC.nodeName && (FC = /-(\d+)$/.exec(wC.id)) && +FC[1] < IC.length) return this.applyCompletion(CC, IC[+FC[1]]), void zC.preventDefault();
          if (zC.target == this.list) {
            let FC = this.list.classList.contains("cm-completionListIncompleteTop") && zC.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && zC.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != FC && (CC.dispatch({
              effects: HC.of(FC)
            }), zC.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (FC => {
          let zC = CC.state.field(this.stateField, !1);
          zC && zC.tooltip && CC.state.facet(WC).closeOnBlur && FC.relatedTarget != CC.contentDOM && CC.dispatch({
            effects: UC.of(null)
          })
        })), this.showOptions(wC, IC.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(CC, FC) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(CC, FC, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(CC) {
        var FC;
        let zC = CC.state.field(this.stateField),
          IC = CC.startState.field(this.stateField);
        if (this.updateTooltipClass(CC.state), zC != IC) {
          let {
            options: wC,
            selected: cC,
            disabled: gC
          } = zC.open;
          IC.open && IC.open.options == wC || (this.range = OC(wC.length, cC, CC.state.facet(WC).maxRenderedOptions), this.showOptions(wC, zC.id)), this.updateSel(), gC != (null === (FC = IC.open) || void 0 === FC ? void 0 : FC.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!gC)
        }
      }
      updateTooltipClass(CC) {
        let FC = this.tooltipClass(CC);
        if (FC != this.currentClass) {
          for (let CC of this.currentClass.split(" ")) CC && this.dom.classList.remove(CC);
          for (let CC of FC.split(" ")) CC && this.dom.classList.add(CC);
          this.currentClass = FC
        }
      }
      positioned(CC) {
        this.space = CC, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let CC = this.view.state.field(this.stateField),
          FC = CC.open;
        (FC.selected > -1 && FC.selected < this.range.from || FC.selected >= this.range.to) && (this.range = OC(FC.options.length, FC.selected, this.view.state.facet(WC).maxRenderedOptions), this.showOptions(FC.options, CC.id));
        let zC = this.updateSelectedOption(FC.selected);
        if (zC) {
          this.destroyInfo();
          let {
            completion: IC
          } = FC.options[FC.selected], {
            info: cC
          } = IC;
          if (!cC) return;
          let gC = "string" === typeof cC ? document.createTextNode(cC) : cC(IC);
          if (!gC) return;
          "then" in gC ? gC.then((FC => {
            FC && this.view.state.field(this.stateField, !1) == CC && this.addInfoPane(FC, IC)
          })).catch((CC => (0, wC.db)(this.view.state, CC, "completion info"))) : (this.addInfoPane(gC, IC), zC.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(CC, FC) {
        this.destroyInfo();
        let zC = this.info = document.createElement("div");
        if (zC.className = "cm-tooltip cm-completionInfo", zC.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != CC.nodeType) zC.appendChild(CC), this.infoDestroy = null;
        else {
          let {
            dom: FC,
            destroy: IC
          } = CC;
          zC.appendChild(FC), this.infoDestroy = IC || null
        }
        this.dom.appendChild(zC), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(CC) {
        let FC = null;
        for (let zC = this.list.firstChild, IC = this.range.from; zC; zC = zC.nextSibling, IC++) "LI" == zC.nodeName && zC.id ? IC == CC ? zC.hasAttribute("aria-selected") || (zC.setAttribute("aria-selected", "true"), FC = zC) : zC.hasAttribute("aria-selected") && (zC.removeAttribute("aria-selected"), zC.removeAttribute("aria-describedby")) : IC--;
        return FC && ZC(this.list, FC), FC
      }
      measureInfo() {
        let CC = this.dom.querySelector("[aria-selected]");
        if (!CC || !this.info) return null;
        let FC = this.dom.getBoundingClientRect(),
          zC = this.info.getBoundingClientRect(),
          IC = CC.getBoundingClientRect(),
          wC = this.space;
        if (!wC) {
          let CC = this.dom.ownerDocument.documentElement;
          wC = {
            left: 0,
            top: 0,
            right: CC.clientWidth,
            bottom: CC.clientHeight
          }
        }
        return IC.top > Math.min(wC.bottom, FC.bottom) - 10 || IC.bottom < Math.max(wC.top, FC.top) + 10 ? null : this.view.state.facet(WC).positionInfo(this.view, FC, IC, zC, wC, this.dom)
      }
      placeInfo(CC) {
        this.info && (CC ? (CC.style && (this.info.style.cssText = CC.style), this.info.className = "cm-tooltip cm-completionInfo " + (CC.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(CC, FC, zC) {
        const IC = document.createElement("ul");
        IC.id = FC, IC.setAttribute("role", "listbox"), IC.setAttribute("aria-expanded", "true"), IC.setAttribute("aria-label", this.view.state.phrase("Completions")), IC.addEventListener("mousedown", (CC => {
          CC.target == IC && CC.preventDefault()
        }));
        let wC = null;
        for (let cC = zC.from; cC < zC.to; cC++) {
          let {
            completion: gC,
            match: yC
          } = CC[cC], {
            section: kC
          } = gC;
          if (kC) {
            let CC = "string" == typeof kC ? kC : kC.name;
            if (CC != wC && (cC > zC.from || 0 == zC.from))
              if (wC = CC, "string" != typeof kC && kC.header) IC.appendChild(kC.header(kC));
              else {
                IC.appendChild(document.createElement("completion-section")).textContent = CC
              }
          }
          const GC = IC.appendChild(document.createElement("li"));
          GC.id = FC + "-" + cC, GC.setAttribute("role", "option");
          let vC = this.optionClass(gC);
          vC && (GC.className = vC);
          for (let CC of this.optionContent) {
            let FC = CC(gC, this.view.state, this.view, yC);
            FC && GC.appendChild(FC)
          }
        }
        return zC.from && IC.classList.add("cm-completionListIncompleteTop"), zC.to < CC.length && IC.classList.add("cm-completionListIncompleteBottom"), IC
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function xC(CC, FC) {
      return zC => new bC(zC, CC, FC)
    }

    function ZC(CC, FC) {
      let zC = CC.getBoundingClientRect(),
        IC = FC.getBoundingClientRect(),
        wC = zC.height / CC.offsetHeight;
      IC.top < zC.top ? CC.scrollTop -= (zC.top - IC.top) / wC : IC.bottom > zC.bottom && (CC.scrollTop += (IC.bottom - zC.bottom) / wC)
    }

    function EC(CC) {
      return 100 * (CC.boost || 0) + (CC.apply ? 10 : 0) + (CC.info ? 5 : 0) + (CC.type ? 1 : 0)
    }

    function QC(CC, FC) {
      let zC = [],
        IC = null,
        wC = null,
        cC = CC => {
          zC.push(CC);
          let {
            section: FC
          } = CC.completion;
          if (FC) {
            IC || (IC = []);
            let CC = "string" == typeof FC ? FC : FC.name;
            IC.some((FC => FC.name == CC)) || IC.push("string" == typeof FC ? {
              name: CC
            } : FC)
          }
        },
        gC = FC.facet(WC);
      for (let vC of CC)
        if (vC.hasResult()) {
          let CC = vC.result.getMatch;
          if (!1 === vC.result.filter)
            for (let FC of vC.result.options) cC(new pC(FC, vC.source, CC ? CC(FC) : [], 1e9 - zC.length));
          else {
            let zC, IC = FC.sliceDoc(vC.from, vC.to),
              yC = gC.filterStrict ? new PC(IC) : new SC(IC);
            for (let FC of vC.result.options)
              if (zC = yC.match(FC.label)) {
                let IC = FC.displayLabel ? CC ? CC(FC, zC.matched) : [] : zC.matched,
                  gC = zC.score + (FC.boost || 0);
                if (cC(new pC(FC, vC.source, IC, gC)), "object" == typeof FC.section && "dynamic" === FC.section.rank) {
                  let {
                    name: CC
                  } = FC.section;
                  wC || (wC = Object.create(null)), wC[CC] = Math.max(gC, wC[CC] || -1e9)
                }
              }
          }
        } if (IC) {
        let CC = Object.create(null),
          FC = 0,
          cC = (CC, FC) => ("dynamic" === CC.rank && "dynamic" === FC.rank ? wC[FC.name] - wC[CC.name] : 0) || ("number" == typeof CC.rank ? CC.rank : 1e9) - ("number" == typeof FC.rank ? FC.rank : 1e9) || (CC.name < FC.name ? -1 : 1);
        for (let zC of IC.sort(cC)) FC -= 1e5, CC[zC.name] = FC;
        for (let IC of zC) {
          let {
            section: FC
          } = IC.completion;
          FC && (IC.score += CC["string" == typeof FC ? FC : FC.name])
        }
      }
      let yC = [],
        kC = null,
        GC = gC.compareCompletions;
      for (let vC of zC.sort(((CC, FC) => FC.score - CC.score || GC(CC.completion, FC.completion)))) {
        let CC = vC.completion;
        !kC || kC.label != CC.label || kC.detail != CC.detail || null != kC.type && null != CC.type && kC.type != CC.type || kC.apply != CC.apply || kC.boost != CC.boost ? yC.push(vC) : EC(vC.completion) > EC(kC) && (yC[yC.length - 1] = vC), kC = vC.completion
      }
      return yC
    }
    class DC {
      constructor(CC, FC, zC, IC, wC, cC) {
        this.options = CC, this.attrs = FC, this.tooltip = zC, this.timestamp = IC, this.selected = wC, this.disabled = cC
      }
      setSelected(CC, FC) {
        return CC == this.selected || CC >= this.options.length ? this : new DC(this.options, TC(FC, CC), this.tooltip, this.timestamp, CC, this.disabled)
      }
      static build(CC, FC, zC, IC, wC, cC) {
        if (IC && !cC && CC.some((CC => CC.isPending))) return IC.setDisabled();
        let gC = QC(CC, FC);
        if (!gC.length) return IC && CC.some((CC => CC.isPending)) ? IC.setDisabled() : null;
        let yC = FC.facet(WC).selectOnOpen ? 0 : -1;
        if (IC && IC.selected != yC && -1 != IC.selected) {
          let CC = IC.options[IC.selected].completion;
          for (let FC = 0; FC < gC.length; FC++)
            if (gC[FC].completion == CC) {
              yC = FC;
              break
            }
        }
        return new DC(gC, TC(zC, yC), {
          pos: CC.reduce(((CC, FC) => FC.hasResult() ? Math.min(CC, FC.from) : CC), 1e8),
          create: KC,
          above: wC.aboveCursor
        }, IC ? IC.timestamp : Date.now(), yC, !1)
      }
      map(CC) {
        return new DC(this.options, this.attrs, {
          ...this.tooltip,
          pos: CC.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new DC(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class uC {
      constructor(CC, FC, zC) {
        this.active = CC, this.id = FC, this.open = zC
      }
      static start() {
        return new uC(BC, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(CC) {
        let {
          state: FC
        } = CC, zC = FC.facet(WC), IC = (zC.override || FC.languageDataAt("autocomplete", nC(FC)).map(JC)).map((FC => (this.active.find((CC => CC.source == FC)) || new mC(FC, this.active.some((CC => 0 != CC.state)) ? 1 : 0)).update(CC, zC)));
        IC.length == this.active.length && IC.every(((CC, FC) => CC == this.active[FC])) && (IC = this.active);
        let wC = this.open,
          cC = CC.effects.some((CC => CC.is(eC)));
        wC && CC.docChanged && (wC = wC.map(CC.changes)), CC.selection || IC.some((FC => FC.hasResult() && CC.changes.touchesRange(FC.from, FC.to))) || !qC(IC, this.active) || cC ? wC = DC.build(IC, FC, this.id, wC, zC, cC) : wC && wC.disabled && !IC.some((CC => CC.isPending)) && (wC = null), !wC && IC.every((CC => !CC.isPending)) && IC.some((CC => CC.hasResult())) && (IC = IC.map((CC => CC.hasResult() ? new mC(CC.source, 0) : CC)));
        for (let gC of CC.effects) gC.is(HC) && (wC = wC && wC.setSelected(gC.value, this.id));
        return IC == this.active && wC == this.open ? this : new uC(IC, this.id, wC)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? dC : hC
      }
    }

    function qC(CC, FC) {
      if (CC == FC) return !0;
      for (let zC = 0, IC = 0;;) {
        for (; zC < CC.length && !CC[zC].hasResult();) zC++;
        for (; IC < FC.length && !FC[IC].hasResult();) IC++;
        let wC = zC == CC.length,
          cC = IC == FC.length;
        if (wC || cC) return wC == cC;
        if (CC[zC++].result != FC[IC++].result) return !1
      }
    }
    const dC = {
        "aria-autocomplete": "list"
      },
      hC = {};

    function TC(CC, FC) {
      let zC = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": CC
      };
      return FC > -1 && (zC["aria-activedescendant"] = CC + "-" + FC), zC
    }
    const BC = [];

    function XC(CC, FC) {
      if (CC.isUserEvent("input.complete")) {
        let zC = CC.annotation(NC);
        if (zC && FC.activateOnCompletion(zC)) return 12
      }
      let zC = CC.isUserEvent("input.type");
      return zC && FC.activateOnTyping ? 5 : zC ? 1 : CC.isUserEvent("delete.backward") ? 2 : CC.selection ? 8 : CC.docChanged ? 16 : 0
    }
    class mC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = CC, this.state = FC, this.explicit = zC
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(CC, FC) {
        let zC = XC(CC, FC),
          IC = this;
        (8 & zC || 16 & zC && this.touches(CC)) && (IC = new mC(IC.source, 0)), 4 & zC && 0 == IC.state && (IC = new mC(this.source, 1)), IC = IC.updateFor(CC, zC);
        for (let wC of CC.effects)
          if (wC.is(fC)) IC = new mC(IC.source, 1, wC.value);
          else if (wC.is(UC)) IC = new mC(IC.source, 0);
        else if (wC.is(eC))
          for (let CC of wC.value) CC.source == IC.source && (IC = CC);
        return IC
      }
      updateFor(CC, FC) {
        return this.map(CC.changes)
      }
      map(CC) {
        return this
      }
      touches(CC) {
        return CC.changes.touchesRange(nC(CC.state))
      }
    }
    class LC extends mC {
      constructor(CC, FC, zC, IC, wC, cC) {
        super(CC, 3, FC), this.limit = zC, this.result = IC, this.from = wC, this.to = cC
      }
      hasResult() {
        return !0
      }
      updateFor(CC, FC) {
        var zC;
        if (!(3 & FC)) return this.map(CC.changes);
        let IC = this.result;
        IC.map && !CC.changes.empty && (IC = IC.map(IC, CC.changes));
        let wC = CC.changes.mapPos(this.from),
          cC = CC.changes.mapPos(this.to, 1),
          yC = nC(CC.state);
        if (yC > cC || !IC || 2 & FC && (nC(CC.startState) == this.from || yC < this.limit)) return new mC(this.source, 4 & FC ? 1 : 0);
        let kC = CC.changes.mapPos(this.limit);
        return lC(IC.validFor, CC.state, wC, cC) ? new LC(this.source, this.explicit, kC, IC, wC, cC) : IC.update && (IC = IC.update(IC, wC, cC, new gC(CC.state, yC, !1))) ? new LC(this.source, this.explicit, kC, IC, IC.from, null !== (zC = IC.to) && void 0 !== zC ? zC : nC(CC.state)) : new mC(this.source, 1, this.explicit)
      }
      map(CC) {
        if (CC.empty) return this;
        return (this.result.map ? this.result.map(this.result, CC) : this.result) ? new LC(this.source, this.explicit, CC.mapPos(this.limit), this.result, CC.mapPos(this.from), CC.mapPos(this.to, 1)) : new mC(this.source, 0)
      }
      touches(CC) {
        return CC.changes.touchesRange(this.from, this.to)
      }
    }

    function lC(CC, FC, zC, IC) {
      if (!CC) return !1;
      let wC = FC.sliceDoc(zC, IC);
      return "function" == typeof CC ? CC(wC, zC, IC, FC) : MC(CC, !0).test(wC)
    }
    const eC = IC.F.define({
        map: (CC, FC) => CC.map((CC => CC.map(FC)))
      }),
      sC = IC.G.define({
        create: () => uC.start(),
        update: (CC, FC) => CC.update(FC),
        provide: CC => [wC.tb.from(CC, (CC => CC.tooltip)), wC.m.contentAttributes.from(CC, (CC => CC.attrs))]
      });

    function jC(CC, FC) {
      const zC = FC.completion.apply || FC.completion.label;
      let IC = CC.state.field(sC).active.find((CC => CC.source == FC.source));
      return IC instanceof LC && ("string" == typeof zC ? CC.dispatch({
        ...iC(CC.state, zC, IC.from, IC.to),
        annotations: NC.of(FC.completion)
      }) : zC(CC, FC.completion, IC.from, IC.to), !0)
    }
    const KC = xC(sC, jC);

    function YC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return zC => {
        let IC = zC.state.field(sC, !1);
        if (!IC || !IC.open || IC.open.disabled || Date.now() - IC.open.timestamp < zC.state.facet(WC).interactionDelay) return !1;
        let cC, gC = 1;
        "page" == FC && (cC = (0, wC.J)(zC, IC.open.tooltip)) && (gC = Math.max(2, Math.floor(cC.dom.offsetHeight / cC.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: yC
        } = IC.open.options, kC = IC.open.selected > -1 ? IC.open.selected + gC * (CC ? 1 : -1) : CC ? 0 : yC - 1;
        return kC < 0 ? kC = "page" == FC ? 0 : yC - 1 : kC >= yC && (kC = "page" == FC ? yC - 1 : 0), zC.dispatch({
          effects: HC.of(kC)
        }), !0
      }
    }
    const rC = CC => !!CC.state.field(sC, !1) && (CC.dispatch({
      effects: fC.of(!0)
    }), !0);
    class AC {
      constructor(CC, FC) {
        this.active = CC, this.context = FC, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const oC = wC.t.fromClass(class {
        constructor(CC) {
          this.view = CC, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let FC of CC.state.field(sC).active) FC.isPending && this.startQuery(FC)
        }
        update(CC) {
          let FC = CC.state.field(sC),
            zC = CC.state.facet(WC);
          if (!CC.selectionSet && !CC.docChanged && CC.startState.field(sC) == FC) return;
          let IC = CC.transactions.some((CC => {
            let FC = XC(CC, zC);
            return 8 & FC || (CC.selection || CC.docChanged) && !(3 & FC)
          }));
          for (let yC = 0; yC < this.running.length; yC++) {
            let FC = this.running[yC];
            if (IC || FC.context.abortOnDocChange && CC.docChanged || FC.updates.length + CC.transactions.length > 50 && Date.now() - FC.time > 1e3) {
              for (let CC of FC.context.abortListeners) try {
                CC()
              } catch (gC) {
                (0, wC.db)(this.view.state, gC)
              }
              FC.context.abortListeners = null, this.running.splice(yC--, 1)
            } else FC.updates.push(...CC.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), CC.transactions.some((CC => CC.effects.some((CC => CC.is(fC))))) && (this.pendingStart = !0);
          let cC = this.pendingStart ? 50 : zC.activateOnTypingDelay;
          if (this.debounceUpdate = FC.active.some((CC => CC.isPending && !this.running.some((FC => FC.active.source == CC.source)))) ? setTimeout((() => this.startUpdate()), cC) : -1, 0 != this.composing)
            for (let wC of CC.transactions) wC.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && wC.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: CC
          } = this.view, FC = CC.field(sC);
          for (let zC of FC.active) zC.isPending && !this.running.some((CC => CC.active.source == zC.source)) && this.startQuery(zC);
          this.running.length && FC.open && FC.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(WC).updateSyncTime))
        }
        startQuery(CC) {
          let {
            state: FC
          } = this.view, zC = nC(FC), IC = new gC(FC, zC, CC.explicit, this.view), cC = new AC(CC, IC);
          this.running.push(cC), Promise.resolve(CC.source(IC)).then((CC => {
            cC.context.aborted || (cC.done = CC || null, this.scheduleAccept())
          }), (CC => {
            this.view.dispatch({
              effects: UC.of(null)
            }), (0, wC.db)(this.view.state, CC)
          }))
        }
        scheduleAccept() {
          this.running.every((CC => void 0 !== CC.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(WC).updateSyncTime))
        }
        accept() {
          var CC;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let FC = [],
            zC = this.view.state.facet(WC),
            IC = this.view.state.field(sC);
          for (let wC = 0; wC < this.running.length; wC++) {
            let cC = this.running[wC];
            if (void 0 === cC.done) continue;
            if (this.running.splice(wC--, 1), cC.done) {
              let IC = nC(cC.updates.length ? cC.updates[0].startState : this.view.state),
                wC = Math.min(IC, cC.done.from + (cC.active.explicit ? 0 : 1)),
                gC = new LC(cC.active.source, cC.active.explicit, wC, cC.done, cC.done.from, null !== (CC = cC.done.to) && void 0 !== CC ? CC : IC);
              for (let CC of cC.updates) gC = gC.update(CC, zC);
              if (gC.hasResult()) {
                FC.push(gC);
                continue
              }
            }
            let gC = IC.active.find((CC => CC.source == cC.active.source));
            if (gC && gC.isPending)
              if (null == cC.done) {
                let CC = new mC(cC.active.source, 0);
                for (let FC of cC.updates) CC = CC.update(FC, zC);
                CC.isPending || FC.push(CC)
              } else this.startQuery(gC)
          }(FC.length || IC.open && IC.open.disabled) && this.view.dispatch({
            effects: eC.of(FC)
          })
        }
      }, {
        eventHandlers: {
          blur(CC) {
            let FC = this.view.state.field(sC, !1);
            if (FC && FC.tooltip && this.view.state.facet(WC).closeOnBlur) {
              let zC = FC.open && (0, wC.J)(this.view, FC.open.tooltip);
              zC && zC.dom.contains(CC.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: UC.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: fC.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      CF = "object" == typeof navigator && /Win/.test(navigator.platform),
      FF = IC.r.highest(wC.m.domEventHandlers({
        keydown(CC, FC) {
          let zC = FC.state.field(sC, !1);
          if (!zC || !zC.open || zC.open.disabled || zC.open.selected < 0 || CC.key.length > 1 || CC.ctrlKey && (!CF || !CC.altKey) || CC.metaKey) return !1;
          let IC = zC.open.options[zC.open.selected],
            wC = zC.active.find((CC => CC.source == IC.source)),
            cC = IC.completion.commitCharacters || wC.result.commitCharacters;
          return cC && cC.indexOf(CC.key) > -1 && jC(FC, IC), !1
        }
      })),
      zF = wC.m.baseTheme({
        ".cm-tooltip.cm-tooltip-autocomplete": {
          "& > ul": {
            fontFamily: "monospace",
            whiteSpace: "nowrap",
            overflow: "hidden auto",
            maxWidth_fallback: "700px",
            maxWidth: "min(700px, 95vw)",
            minWidth: "250px",
            maxHeight: "10em",
            height: "100%",
            listStyle: "none",
            margin: 0,
            padding: 0,
            "& > li, & > completion-section": {
              padding: "1px 3px",
              lineHeight: 1.2
            },
            "& > li": {
              overflowX: "hidden",
              textOverflow: "ellipsis",
              cursor: "pointer"
            },
            "& > completion-section": {
              display: "list-item",
              borderBottom: "1px solid silver",
              paddingLeft: "0.5em",
              opacity: .7
            }
          }
        },
        "&light .cm-tooltip-autocomplete ul li[aria-selected]": {
          background: "#17c",
          color: "white"
        },
        "&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
          background: "#777"
        },
        "&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
          background: "#347",
          color: "white"
        },
        "&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
          background: "#444"
        },
        ".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
          content: '"\xb7\xb7\xb7"',
          opacity: .5,
          display: "block",
          textAlign: "center"
        },
        ".cm-tooltip.cm-completionInfo": {
          position: "absolute",
          padding: "3px 9px",
          width: "max-content",
          maxWidth: "400px",
          boxSizing: "border-box",
          whiteSpace: "pre-line"
        },
        ".cm-completionInfo.cm-completionInfo-left": {
          right: "100%"
        },
        ".cm-completionInfo.cm-completionInfo-right": {
          left: "100%"
        },
        ".cm-completionInfo.cm-completionInfo-left-narrow": {
          right: "30px"
        },
        ".cm-completionInfo.cm-completionInfo-right-narrow": {
          left: "30px"
        },
        "&light .cm-snippetField": {
          backgroundColor: "#00000022"
        },
        "&dark .cm-snippetField": {
          backgroundColor: "#ffffff22"
        },
        ".cm-snippetFieldPosition": {
          verticalAlign: "text-top",
          width: 0,
          height: "1.15em",
          display: "inline-block",
          margin: "0 -0.7px -.7em",
          borderLeft: "1.4px dotted #888"
        },
        ".cm-completionMatchedText": {
          textDecoration: "underline"
        },
        ".cm-completionDetail": {
          marginLeft: "0.5em",
          fontStyle: "italic"
        },
        ".cm-completionIcon": {
          fontSize: "90%",
          width: ".8em",
          display: "inline-block",
          textAlign: "center",
          paddingRight: ".6em",
          opacity: "0.6",
          boxSizing: "content-box"
        },
        ".cm-completionIcon-function, .cm-completionIcon-method": {
          "&:after": {
            content: "'\u0192'"
          }
        },
        ".cm-completionIcon-class": {
          "&:after": {
            content: "'\u25cb'"
          }
        },
        ".cm-completionIcon-interface": {
          "&:after": {
            content: "'\u25cc'"
          }
        },
        ".cm-completionIcon-variable": {
          "&:after": {
            content: "'\ud835\udc65'"
          }
        },
        ".cm-completionIcon-constant": {
          "&:after": {
            content: "'\ud835\udc36'"
          }
        },
        ".cm-completionIcon-type": {
          "&:after": {
            content: "'\ud835\udc61'"
          }
        },
        ".cm-completionIcon-enum": {
          "&:after": {
            content: "'\u222a'"
          }
        },
        ".cm-completionIcon-property": {
          "&:after": {
            content: "'\u25a1'"
          }
        },
        ".cm-completionIcon-keyword": {
          "&:after": {
            content: "'\ud83d\udd11\ufe0e'"
          }
        },
        ".cm-completionIcon-namespace": {
          "&:after": {
            content: "'\u25a2'"
          }
        },
        ".cm-completionIcon-text": {
          "&:after": {
            content: "'abc'",
            fontSize: "50%",
            verticalAlign: "middle"
          }
        }
      });
    class IF {
      constructor(CC, FC, zC, IC) {
        this.field = CC, this.line = FC, this.from = zC, this.to = IC
      }
    }
    class wF {
      constructor(CC, FC, zC) {
        this.field = CC, this.from = FC, this.to = zC
      }
      map(CC) {
        let FC = CC.mapPos(this.from, -1, IC.p.TrackDel),
          zC = CC.mapPos(this.to, 1, IC.p.TrackDel);
        return null == FC || null == zC ? null : new wF(this.field, FC, zC)
      }
    }
    class cF {
      constructor(CC, FC) {
        this.lines = CC, this.fieldPositions = FC
      }
      instantiate(CC, FC) {
        let zC = [],
          IC = [FC],
          wC = CC.doc.lineAt(FC),
          gC = /^\s*/.exec(wC.text)[0];
        for (let kC of this.lines) {
          if (zC.length) {
            let zC = gC,
              wC = /^\t*/.exec(kC)[0].length;
            for (let FC = 0; FC < wC; FC++) zC += CC.facet(cC.ab);
            IC.push(FC + zC.length - wC), kC = zC + kC.slice(wC)
          }
          zC.push(kC), FC += kC.length + 1
        }
        let yC = this.fieldPositions.map((CC => new wF(CC.field, IC[CC.line] + CC.from, IC[CC.line] + CC.to)));
        return {
          text: zC,
          Tn: yC
        }
      }
      static parse(CC) {
        let FC, zC = [],
          IC = [],
          wC = [];
        for (let cC of CC.split(/\r\n?|\n/)) {
          for (; FC = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(cC);) {
            let CC = FC[1] ? +FC[1] : null,
              gC = FC[2] || FC[3] || "",
              yC = -1,
              kC = gC.replace(/\\[{}]/g, (CC => CC[1]));
            for (let FC = 0; FC < zC.length; FC++)(null != CC ? zC[FC].seq == CC : kC && zC[FC].name == kC) && (yC = FC);
            if (yC < 0) {
              let FC = 0;
              for (; FC < zC.length && (null == CC || null != zC[FC].seq && zC[FC].seq < CC);) FC++;
              zC.splice(FC, 0, {
                seq: CC,
                name: kC
              }), yC = FC;
              for (let CC of wC) CC.field >= yC && CC.field++
            }
            for (let zC of wC)
              if (zC.line == IC.length && zC.from > FC.index) {
                let CC = FC[2] ? 3 + (FC[1] || "").length : 2;
                zC.from -= CC, zC.to -= CC
              } wC.push(new IF(yC, IC.length, FC.index, FC.index + kC.length)), cC = cC.slice(0, FC.index) + gC + cC.slice(FC.index + FC[0].length)
          }
          cC = cC.replace(/\\([{}])/g, ((CC, FC, zC) => {
            for (let cC of wC) cC.line == IC.length && cC.from > zC && (cC.from--, cC.to--);
            return FC
          })), IC.push(cC)
        }
        return new cF(IC, wC)
      }
    }
    let gF = wC.e.widget({
        widget: new class extends wC.v {
          toDOM() {
            let CC = document.createElement("span");
            return CC.className = "cm-snippetFieldPosition", CC
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      yF = wC.e.mark({
        class: "cm-snippetField"
      });
    class kF {
      constructor(CC, FC) {
        this.Tn = CC, this.active = FC, this.deco = wC.e.set(CC.map((CC => (CC.from == CC.to ? gF : yF).range(CC.from, CC.to))), !0)
      }
      map(CC) {
        let FC = [];
        for (let zC of this.Tn) {
          let IC = zC.map(CC);
          if (!IC) return null;
          FC.push(IC)
        }
        return new kF(FC, this.active)
      }
      selectionInsideField(CC) {
        return CC.Tn.every((CC => this.Tn.some((FC => FC.field == this.active && FC.from <= CC.from && FC.to >= CC.to))))
      }
    }
    const GF = IC.F.define({
        map: (CC, FC) => CC && CC.map(FC)
      }),
      vF = IC.F.define(),
      pF = IC.G.define({
        create: () => null,
        update(CC, FC) {
          for (let zC of FC.effects) {
            if (zC.is(GF)) return zC.value;
            if (zC.is(vF) && CC) return new kF(CC.Tn, zC.value)
          }
          return CC && FC.docChanged && (CC = CC.map(FC.changes)), CC && FC.selection && !CC.selectionInsideField(FC.selection) && (CC = null), CC
        },
        provide: CC => wC.m.hw.from(CC, (CC => CC ? CC.deco : wC.e.none))
      });

    function nF(CC, FC) {
      return IC.j.create(CC.filter((CC => CC.field == FC)).map((CC => IC.j.range(CC.from, CC.to))))
    }

    function MF(CC) {
      let FC = cF.parse(CC);
      return (CC, zC, wC, cC) => {
        let {
          text: gC,
          Tn: yC
        } = FC.instantiate(CC.state, wC), {
          main: kC
        } = CC.state.selection, GC = {
          changes: {
            from: wC,
            to: cC == kC.from ? kC.to : cC,
            insert: IC.K.of(gC)
          },
          scrollIntoView: !0,
          annotations: zC ? [NC.of(zC), IC.N.userEvent.of("input.complete")] : void 0
        };
        if (yC.length && (GC.selection = nF(yC, 0)), yC.some((CC => CC.field > 0))) {
          let FC = new kF(yC, 0),
            zC = GC.effects = [GF.of(FC)];
          void 0 === CC.state.field(pF, !1) && zC.push(IC.F.appendConfig.of([pF, JF, UF, zF]))
        }
        CC.dispatch(CC.state.update(GC))
      }
    }

    function NF(CC) {
      return FC => {
        let {
          state: zC,
          dispatch: IC
        } = FC, wC = zC.field(pF, !1);
        if (!wC || CC < 0 && 0 == wC.active) return !1;
        let cC = wC.active + CC,
          gC = CC > 0 && !wC.Tn.some((FC => FC.field == cC + CC));
        return IC(zC.update({
          selection: nF(wC.Tn, cC),
          effects: GF.of(gC ? null : new kF(wC.Tn, cC)),
          scrollIntoView: !0
        })), !0
      }
    }
    const iF = [{
        key: "Tab",
        run: NF(1),
        shift: NF(-1)
      }, {
        key: "Escape",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC;
          return !!FC.field(pF, !1) && (zC(FC.update({
            effects: GF.of(null)
          })), !0)
        }
      }],
      tF = IC.l.define({
        combine: CC => CC.length ? CC[0] : iF
      }),
      JF = IC.r.highest(wC.ab.compute([tF], (CC => CC.facet(tF))));

    function fF(CC, FC) {
      return {
        ...FC,
        apply: MF(CC)
      }
    }
    const UF = wC.m.domEventHandlers({
      mousedown(CC, FC) {
        let zC, IC = FC.state.field(pF, !1);
        if (!IC || null == (zC = FC.posAtCoords({
            x: CC.clientX,
            y: CC.clientY
          }))) return !1;
        let wC = IC.Tn.find((CC => CC.from <= zC && CC.to >= zC));
        return !(!wC || wC.field == IC.active) && (FC.dispatch({
          selection: nF(IC.Tn, wC.field),
          effects: GF.of(IC.Tn.some((CC => CC.field > wC.field)) ? new kF(IC.Tn, wC.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const SF = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      PF = IC.F.define({
        map(CC, FC) {
          let zC = FC.mapPos(CC, -1, IC.p.TrackAfter);
          return null == zC ? void 0 : zC
        }
      }),
      WF = new class extends IC.C {};
    WF.startSide = 1, WF.endSide = -1;
    const VF = IC.G.define({
      create: () => IC.y.empty,
      update(CC, FC) {
        if (CC = CC.map(FC.changes), FC.selection) {
          let zC = FC.state.doc.lineAt(FC.selection.main.head);
          CC = CC.update({
            filter: CC => CC >= zC.from && CC <= zC.to
          })
        }
        for (let zC of FC.effects) zC.is(PF) && (CC = CC.update({
          add: [WF.range(zC.value, zC.value + 1)]
        }));
        return CC
      }
    });

    function aF() {
      return [xF, VF]
    }
    const HF = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function RF(CC) {
      for (let FC = 0; FC < 16; FC += 2)
        if (HF.charCodeAt(FC) == CC) return HF.charAt(FC + 1);
      return (0, IC.gb)(CC < 128 ? CC : CC + 1)
    }

    function OF(CC, FC) {
      return CC.languageDataAt("closeBrackets", FC)[0] || SF
    }
    const bF = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      xF = wC.m.inputHandler.of(((CC, FC, zC, wC) => {
        if ((bF ? CC.composing : CC.compositionStarted) || CC.state.readOnly) return !1;
        let cC = CC.state.selection.main;
        if (wC.length > 2 || 2 == wC.length && 1 == (0, IC.R)((0, IC.Q)(wC, 0)) || FC != cC.from || zC != cC.to) return !1;
        let gC = EF(CC.state, wC);
        return !!gC && (CC.dispatch(gC), !0)
      })),
      ZF = [{
        key: "Backspace",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC;
          if (FC.readOnly) return !1;
          let wC = OF(FC, FC.selection.main.head).brackets || SF.brackets,
            cC = null,
            gC = FC.changeByRange((CC => {
              if (CC.empty) {
                let zC = uF(FC.doc, CC.head);
                for (let cC of wC)
                  if (cC == zC && DF(FC.doc, CC.head) == RF((0, IC.Q)(cC, 0))) return {
                    changes: {
                      from: CC.head - cC.length,
                      to: CC.head + cC.length
                    },
                    range: IC.j.cursor(CC.head - cC.length)
                  }
              }
              return {
                range: cC = CC
              }
            }));
          return cC || zC(FC.update(gC, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !cC
        }
      }];

    function EF(CC, FC) {
      let zC = OF(CC, CC.selection.main.head),
        wC = zC.brackets || SF.brackets;
      for (let cC of wC) {
        let gC = RF((0, IC.Q)(cC, 0));
        if (FC == cC) return gC == cC ? hF(CC, cC, wC.indexOf(cC + cC + cC) > -1, zC) : qF(CC, cC, gC, zC.before || SF.before);
        if (FC == gC && QF(CC, CC.selection.main.from)) return dF(CC, cC, gC)
      }
      return null
    }

    function QF(CC, FC) {
      let zC = !1;
      return CC.field(VF).between(0, CC.doc.length, (CC => {
        CC == FC && (zC = !0)
      })), zC
    }

    function DF(CC, FC) {
      let zC = CC.sliceString(FC, FC + 2);
      return zC.slice(0, (0, IC.R)((0, IC.Q)(zC, 0)))
    }

    function uF(CC, FC) {
      let zC = CC.sliceString(FC - 2, FC);
      return (0, IC.R)((0, IC.Q)(zC, 0)) == zC.length ? zC : zC.slice(1)
    }

    function qF(CC, FC, zC, wC) {
      let cC = null,
        gC = CC.changeByRange((gC => {
          if (!gC.empty) return {
            changes: [{
              insert: FC,
              from: gC.from
            }, {
              insert: zC,
              from: gC.to
            }],
            effects: PF.of(gC.to + FC.length),
            range: IC.j.range(gC.anchor + FC.length, gC.head + FC.length)
          };
          let yC = DF(CC.doc, gC.head);
          return !yC || /\s/.test(yC) || wC.indexOf(yC) > -1 ? {
            changes: {
              insert: FC + zC,
              from: gC.head
            },
            effects: PF.of(gC.head + FC.length),
            range: IC.j.cursor(gC.head + FC.length)
          } : {
            range: cC = gC
          }
        }));
      return cC ? null : CC.update(gC, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function dF(CC, FC, zC) {
      let wC = null,
        cC = CC.changeByRange((FC => FC.empty && DF(CC.doc, FC.head) == zC ? {
          changes: {
            from: FC.head,
            to: FC.head + zC.length,
            insert: zC
          },
          range: IC.j.cursor(FC.head + zC.length)
        } : wC = {
          range: FC
        }));
      return wC ? null : CC.update(cC, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function hF(CC, FC, zC, wC) {
      let cC = wC.stringPrefixes || SF.stringPrefixes,
        gC = null,
        yC = CC.changeByRange((wC => {
          if (!wC.empty) return {
            changes: [{
              insert: FC,
              from: wC.from
            }, {
              insert: FC,
              from: wC.to
            }],
            effects: PF.of(wC.to + FC.length),
            range: IC.j.range(wC.anchor + FC.length, wC.head + FC.length)
          };
          let yC, kC = wC.head,
            GC = DF(CC.doc, kC);
          if (GC == FC) {
            if (TF(CC, kC)) return {
              changes: {
                insert: FC + FC,
                from: kC
              },
              effects: PF.of(kC + FC.length),
              range: IC.j.cursor(kC + FC.length)
            };
            if (QF(CC, kC)) {
              let wC = zC && CC.sliceDoc(kC, kC + 3 * FC.length) == FC + FC + FC ? FC + FC + FC : FC;
              return {
                changes: {
                  from: kC,
                  to: kC + wC.length,
                  insert: wC
                },
                range: IC.j.cursor(kC + wC.length)
              }
            }
          } else {
            if (zC && CC.sliceDoc(kC - 2 * FC.length, kC) == FC + FC && (yC = XF(CC, kC - 2 * FC.length, cC)) > -1 && TF(CC, yC)) return {
              changes: {
                insert: FC + FC + FC + FC,
                from: kC
              },
              effects: PF.of(kC + FC.length),
              range: IC.j.cursor(kC + FC.length)
            };
            if (CC.charCategorizer(kC)(GC) != IC.f.Word && XF(CC, kC, cC) > -1 && !BF(CC, kC, FC, cC)) return {
              changes: {
                insert: FC + FC,
                from: kC
              },
              effects: PF.of(kC + FC.length),
              range: IC.j.cursor(kC + FC.length)
            }
          }
          return {
            range: gC = wC
          }
        }));
      return gC ? null : CC.update(yC, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function TF(CC, FC) {
      let zC = (0, cC.pb)(CC).resolveInner(FC + 1);
      return zC.parent && zC.from == FC
    }

    function BF(CC, FC, zC, IC) {
      let wC = (0, cC.pb)(CC).resolveInner(FC, -1),
        gC = IC.reduce(((CC, FC) => Math.max(CC, FC.length)), 0);
      for (let cC = 0; cC < 5; cC++) {
        let cC = CC.sliceDoc(wC.from, Math.min(wC.to, wC.from + zC.length + gC)),
          yC = cC.indexOf(zC);
        if (!yC || yC > -1 && IC.indexOf(cC.slice(0, yC)) > -1) {
          let FC = wC.firstChild;
          for (; FC && FC.from == wC.from && FC.to - FC.from > zC.length + yC;) {
            if (CC.sliceDoc(FC.to - zC.length, FC.to) == zC) return !1;
            FC = FC.firstChild
          }
          return !0
        }
        let kC = wC.to == FC && wC.parent;
        if (!kC) break;
        wC = kC
      }
      return !1
    }

    function XF(CC, FC, zC) {
      let wC = CC.charCategorizer(FC);
      if (wC(CC.sliceDoc(FC - 1, FC)) != IC.f.Word) return FC;
      for (let cC of zC) {
        let zC = FC - cC.length;
        if (CC.sliceDoc(zC, FC) == cC && wC(CC.sliceDoc(zC - 1, zC)) != IC.f.Word) return zC
      }
      return -1
    }

    function mF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [FF, sC, WC.of(CC), oC, lF, zF]
    }
    const LF = [{
        key: "Ctrl-Space",
        run: rC
      }, {
        mac: "Alt-`",
        run: rC
      }, {
        mac: "Alt-i",
        run: rC
      }, {
        key: "Escape",
        run: CC => {
          let FC = CC.state.field(sC, !1);
          return !(!FC || !FC.active.some((CC => 0 != CC.state))) && (CC.dispatch({
            effects: UC.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: YC(!0)
      }, {
        key: "ArrowUp",
        run: YC(!1)
      }, {
        key: "PageDown",
        run: YC(!0, "page")
      }, {
        key: "PageUp",
        run: YC(!1, "page")
      }, {
        key: "Enter",
        run: CC => {
          let FC = CC.state.field(sC, !1);
          return !(CC.state.readOnly || !FC || !FC.open || FC.open.selected < 0 || FC.open.disabled || Date.now() - FC.open.timestamp < CC.state.facet(WC).interactionDelay) && jC(CC, FC.open.options[FC.open.selected])
        }
      }],
      lF = IC.r.highest(wC.ab.computeN([WC], (CC => CC.facet(WC).defaultKeymap ? [LF] : [])))
  },
  55492: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => GC,
      f: () => nC,
      i: () => vC,
      k: () => pC
    });
    var IC = zC(55340);
    class wC {
      constructor(CC, FC, zC, IC) {
        this.origin = CC, this.changes = FC, this.effects = zC, this.clientID = IC
      }
    }
    class cC {
      constructor(CC, FC) {
        this.version = CC, this.unconfirmed = FC
      }
    }
    const gC = IC.l.define({
        combine(CC) {
          let FC = (0, IC.V)(CC, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: CC => CC
          });
          return null == FC.clientID && (FC.clientID = CC.length && CC[0].generatedID || ""), FC
        }
      }),
      yC = IC.d.define(),
      kC = IC.G.define({
        create: CC => new cC(CC.facet(gC).startVersion, []),
        update(CC, FC) {
          let zC = FC.annotation(yC);
          if (zC) return zC;
          let {
            sharedEffects: IC,
            clientID: kC
          } = FC.startState.facet(gC), GC = IC(FC);
          return GC.length || !FC.changes.empty ? new cC(CC.version, CC.unconfirmed.concat(new wC(FC, FC.changes, GC, kC))) : CC
        }
      });

    function GC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [kC, gC.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, CC))]
    }

    function vC(CC, FC) {
      let {
        version: zC,
        unconfirmed: GC
      } = CC.field(kC), {
        clientID: vC
      } = CC.facet(gC);
      zC += FC.length;
      let pC = [],
        nC = null,
        MC = 0;
      for (let wC of FC) {
        let CC = MC < GC.length ? GC[MC] : null;
        CC && CC.clientID == wC.clientID ? (nC && (nC = nC.map(CC.changes, !0)), pC = IC.F.mapEffects(pC, wC.changes), MC++) : (pC = IC.F.mapEffects(pC, wC.changes), wC.effects && (pC = pC.concat(wC.effects)), nC = nC ? nC.compose(wC.changes) : wC.changes)
      }
      if (MC && (GC = GC.slice(MC)), GC.length && (nC && (GC = GC.map((CC => {
          let FC = CC.changes.map(nC);
          return nC = nC.map(CC.changes, !0), new wC(CC.origin, FC, IC.F.mapEffects(CC.effects, nC), vC)
        }))), pC.length)) {
        let CC = GC.reduce(((CC, FC) => CC.compose(FC.changes)), IC.ChangeSet.empty(GC[0].changes.length));
        pC = IC.F.mapEffects(pC, CC)
      }
      return nC ? CC.update({
        changes: nC,
        effects: pC,
        annotations: [IC.N.addToHistory.of(!1), IC.N.remote.of(!0), yC.of(new cC(zC, GC))],
        filter: !1
      }) : CC.update({
        annotations: [yC.of(new cC(zC, GC))]
      })
    }

    function pC(CC) {
      return CC.field(kC).unconfirmed
    }

    function nC(CC) {
      return CC.field(kC).version
    }
  },
  55391: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => tF
    });
    var IC = zC(55379);
    class wC {
      constructor(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
        let GC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          vC = arguments.length > 10 ? arguments[10] : void 0;
        this.p = CC, this.stack = FC, this.state = zC, this.reducePos = IC, this.pos = wC, this.score = cC, this.buffer = gC, this.bufferBase = yC, this.curContext = kC, this.lookAhead = GC, this.parent = vC
      }
      toString() {
        return `[${this.stack.filter(((CC,FC)=>FC%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          IC = CC.parser.context;
        return new wC(CC, [], FC, zC, zC, 0, [], 0, IC ? new cC(IC, IC.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(CC, FC) {
        this.stack.push(this.state, FC, this.bufferBase + this.buffer.length), this.state = CC
      }
      reduce(CC) {
        var FC;
        let zC = CC >> 19,
          IC = 65535 & CC,
          {
            parser: wC
          } = this.p,
          cC = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          gC = wC.dynamicPrecedence(IC);
        if (gC && (this.score += gC), 0 == zC) return this.pushState(wC.getGoto(this.state, IC, !0), this.reducePos), IC < wC.minRepeatTerm && this.storeNode(IC, this.reducePos, this.reducePos, cC ? 8 : 4, !0), void this.reduceContext(IC, this.reducePos);
        let yC = this.stack.length - 3 * (zC - 1) - (262144 & CC ? 6 : 0),
          kC = yC ? this.stack[yC - 2] : this.p.Tn[0].from,
          GC = this.reducePos - kC;
        GC >= 2e3 && !(null === (FC = this.p.parser.nodeSet.types[IC]) || void 0 === FC ? void 0 : FC.isAnonymous) && (kC == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = GC) : this.p.lastBigReductionSize < GC && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = kC, this.p.lastBigReductionSize = GC));
        let vC = yC ? this.stack[yC - 1] : 0,
          pC = this.bufferBase + this.buffer.length - vC;
        if (IC < wC.minRepeatTerm || 131072 & CC) {
          let CC = wC.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(IC, kC, CC, pC + 4, !0)
        }
        if (262144 & CC) this.state = this.stack[yC];
        else {
          let CC = this.stack[yC - 3];
          this.state = wC.getGoto(CC, IC, !0)
        }
        for (; this.stack.length > yC;) this.stack.pop();
        this.reduceContext(IC, kC)
      }
      storeNode(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == CC && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let CC = this,
            IC = this.buffer.length;
          if (0 == IC && CC.parent && (IC = CC.bufferBase - CC.parent.bufferBase, CC = CC.parent), IC > 0 && 0 == CC.buffer[IC - 4] && CC.buffer[IC - 1] > -1) {
            if (FC == zC) return;
            if (CC.buffer[IC - 2] >= FC) return void(CC.buffer[IC - 2] = zC)
          }
        }
        if (wC && this.pos != zC) {
          let wC = this.buffer.length;
          if (wC > 0 && (0 != this.buffer[wC - 4] || this.buffer[wC - 1] < 0)) {
            let CC = !1;
            for (let FC = wC; FC > 0 && this.buffer[FC - 2] > zC; FC -= 4)
              if (this.buffer[FC - 1] >= 0) {
                CC = !0;
                break
              } if (CC)
              for (; wC > 0 && this.buffer[wC - 2] > zC;) this.buffer[wC] = this.buffer[wC - 4], this.buffer[wC + 1] = this.buffer[wC - 3], this.buffer[wC + 2] = this.buffer[wC - 2], this.buffer[wC + 3] = this.buffer[wC - 1], wC -= 4, IC > 4 && (IC -= 4)
          }
          this.buffer[wC] = CC, this.buffer[wC + 1] = FC, this.buffer[wC + 2] = zC, this.buffer[wC + 3] = IC
        } else this.buffer.push(CC, FC, zC, IC)
      }
      shift(CC, FC, zC, IC) {
        if (131072 & CC) this.pushState(65535 & CC, this.pos);
        else if (0 == (262144 & CC)) {
          let wC = CC,
            {
              parser: cC
            } = this.p;
          this.pos = IC;
          let gC = cC.stateFlag(wC, 1);
          !gC && (IC > zC || FC <= cC.maxNode) && (this.reducePos = IC), this.pushState(wC, gC ? zC : Math.min(zC, this.reducePos)), this.shiftContext(FC, zC), FC <= cC.maxNode && this.buffer.push(FC, zC, IC, 4)
        } else this.pos = IC, this.shiftContext(FC, zC), FC <= this.p.parser.maxNode && this.buffer.push(FC, zC, IC, 4)
      }
      apply(CC, FC, zC, IC) {
        65536 & CC ? this.reduce(CC) : this.shift(CC, FC, zC, IC)
      }
      useNode(CC, FC) {
        let zC = this.p.reused.length - 1;
        (zC < 0 || this.p.reused[zC] != CC) && (this.p.reused.push(CC), zC++);
        let IC = this.pos;
        this.reducePos = this.pos = IC + CC.length, this.pushState(FC, IC), this.buffer.push(zC, IC, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, CC, this, this.p.stream.reset(this.pos - CC.length)))
      }
      split() {
        let CC = this,
          FC = CC.buffer.length;
        for (; FC > 0 && CC.buffer[FC - 2] > CC.reducePos;) FC -= 4;
        let zC = CC.buffer.slice(FC),
          IC = CC.bufferBase + FC;
        for (; CC && IC == CC.bufferBase;) CC = CC.parent;
        return new wC(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, zC, IC, this.curContext, this.lookAhead, CC)
      }
      recoverByDelete(CC, FC) {
        let zC = CC <= this.p.parser.maxNode;
        zC && this.storeNode(CC, this.pos, FC, 4), this.storeNode(0, this.pos, FC, zC ? 8 : 4), this.pos = this.reducePos = FC, this.score -= 190
      }
      canShift(CC) {
        for (let FC = new gC(this);;) {
          let zC = this.p.parser.stateSlot(FC.state, 4) || this.p.parser.hasAction(FC.state, CC);
          if (0 == zC) return !1;
          if (0 == (65536 & zC)) return !0;
          FC.reduce(zC)
        }
      }
      recoverByInsert(CC) {
        if (this.stack.length >= 300) return [];
        let FC = this.p.parser.nextStates(this.state);
        if (FC.length > 8 || this.stack.length >= 120) {
          let zC = [];
          for (let IC, wC = 0; wC < FC.length; wC += 2)(IC = FC[wC + 1]) != this.state && this.p.parser.hasAction(IC, CC) && zC.push(FC[wC], IC);
          if (this.stack.length < 120)
            for (let CC = 0; zC.length < 8 && CC < FC.length; CC += 2) {
              let IC = FC[CC + 1];
              zC.some(((CC, FC) => 1 & FC && CC == IC)) || zC.push(FC[CC], IC)
            }
          FC = zC
        }
        let zC = [];
        for (let IC = 0; IC < FC.length && zC.length < 4; IC += 2) {
          let CC = FC[IC + 1];
          if (CC == this.state) continue;
          let wC = this.split();
          wC.pushState(CC, this.pos), wC.storeNode(0, wC.pos, wC.pos, 4, !0), wC.shiftContext(FC[IC], this.pos), wC.reducePos = this.pos, wC.score -= 200, zC.push(wC)
        }
        return zC
      }
      forceReduce() {
        let {
          parser: CC
        } = this.p, FC = CC.stateSlot(this.state, 5);
        if (0 == (65536 & FC)) return !1;
        if (!CC.validAction(this.state, FC)) {
          let zC = FC >> 19,
            IC = 65535 & FC,
            wC = this.stack.length - 3 * zC;
          if (wC < 0 || CC.getGoto(this.stack[wC], IC, !1) < 0) {
            let CC = this.findForcedReduction();
            if (null == CC) return !1;
            FC = CC
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(FC), !0
      }
      findForcedReduction() {
        let {
          parser: CC
        } = this.p, FC = [], zC = (IC, wC) => {
          if (!FC.includes(IC)) return FC.push(IC), CC.allActions(IC, (FC => {
            if (393216 & FC);
            else if (65536 & FC) {
              let zC = (FC >> 19) - wC;
              if (zC > 1) {
                let IC = 65535 & FC,
                  wC = this.stack.length - 3 * zC;
                if (wC >= 0 && CC.getGoto(this.stack[wC], IC, !1) >= 0) return zC << 19 | 65536 | IC
              }
            } else {
              let CC = zC(FC, wC + 1);
              if (null != CC) return CC
            }
          }))
        };
        return zC(this.state, 0)
      }
      forceAll() {
        for (; !this.p.parser.stateFlag(this.state, 2);)
          if (!this.forceReduce()) {
            this.storeNode(0, this.pos, this.pos, 4, !0);
            break
          } return this
      }
      get deadEnd() {
        if (3 != this.stack.length) return !1;
        let {
          parser: CC
        } = this.p;
        return 65535 == CC.data[CC.stateSlot(this.state, 1)] && !CC.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(CC) {
        if (this.state != CC.state || this.stack.length != CC.stack.length) return !1;
        for (let FC = 0; FC < this.stack.length; FC += 3)
          if (this.stack[FC] != CC.stack[FC]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(CC) {
        return this.p.parser.dialect.flags[CC]
      }
      shiftContext(CC, FC) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, CC, this, this.p.stream.reset(FC)))
      }
      reduceContext(CC, FC) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, CC, this, this.p.stream.reset(FC)))
      }
      emitContext() {
        let CC = this.buffer.length - 1;
        (CC < 0 || -3 != this.buffer[CC]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let CC = this.buffer.length - 1;
        (CC < 0 || -4 != this.buffer[CC]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(CC) {
        if (CC != this.curContext.context) {
          let FC = new cC(this.curContext.tracker, CC);
          FC.hash != this.curContext.hash && this.emitContext(), this.curContext = FC
        }
      }
      setLookAhead(CC) {
        return !(CC <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = CC, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class cC {
      constructor(CC, FC) {
        this.tracker = CC, this.context = FC, this.hash = CC.strict ? CC.hash(FC) : 0
      }
    }
    class gC {
      constructor(CC) {
        this.start = CC, this.state = CC.state, this.stack = CC.stack, this.base = this.stack.length
      }
      reduce(CC) {
        let FC = 65535 & CC,
          zC = CC >> 19;
        0 == zC ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (zC - 1);
        let IC = this.start.p.parser.getGoto(this.stack[this.base - 3], FC, !0);
        this.state = IC
      }
    }
    class yC {
      constructor(CC, FC, zC) {
        this.stack = CC, this.pos = FC, this.index = zC, this.buffer = CC.buffer, 0 == this.index && this.maybeNext()
      }
      static create(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.bufferBase + CC.buffer.length;
        return new yC(CC, FC, FC - CC.bufferBase)
      }
      maybeNext() {
        let CC = this.stack.parent;
        null != CC && (this.index = this.stack.bufferBase - CC.bufferBase, this.stack = CC, this.buffer = CC.buffer)
      }
      get id() {
        return this.buffer[this.index - 4]
      }
      get start() {
        return this.buffer[this.index - 3]
      }
      get end() {
        return this.buffer[this.index - 2]
      }
      get size() {
        return this.buffer[this.index - 1]
      }
      next() {
        this.index -= 4, this.pos -= 4, 0 == this.index && this.maybeNext()
      }
      fork() {
        return new yC(this.stack, this.pos, this.index)
      }
    }

    function kC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof CC) return CC;
      let zC = null;
      for (let IC = 0, wC = 0; IC < CC.length;) {
        let cC = 0;
        for (;;) {
          let FC = CC.charCodeAt(IC++),
            zC = !1;
          if (126 == FC) {
            cC = 65535;
            break
          }
          FC >= 92 && FC--, FC >= 34 && FC--;
          let wC = FC - 32;
          if (wC >= 46 && (wC -= 46, zC = !0), cC += wC, zC) break;
          cC *= 46
        }
        zC ? zC[wC++] = cC : zC = new FC(cC)
      }
      return zC
    }
    class GC {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const vC = new GC;
    class pC {
      constructor(CC, FC) {
        this.input = CC, this.Tn = FC, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = vC, this.rangeIndex = 0, this.pos = this.chunkPos = FC[0].from, this.range = FC[0], this.end = FC[FC.length - 1].to, this.readNext()
      }
      resolveOffset(CC, FC) {
        let zC = this.range,
          IC = this.rangeIndex,
          wC = this.pos + CC;
        for (; wC < zC.from;) {
          if (!IC) return null;
          let CC = this.Tn[--IC];
          wC -= zC.from - CC.to, zC = CC
        }
        for (; FC < 0 ? wC > zC.to : wC >= zC.to;) {
          if (IC == this.Tn.length - 1) return null;
          let CC = this.Tn[++IC];
          wC += CC.from - zC.to, zC = CC
        }
        return wC
      }
      clipPos(CC) {
        if (CC >= this.range.from && CC < this.range.to) return CC;
        for (let FC of this.Tn)
          if (FC.to > CC) return Math.max(CC, FC.from);
        return this.end
      }
      peek(CC) {
        let FC, zC, IC = this.chunkOff + CC;
        if (IC >= 0 && IC < this.chunk.length) FC = this.pos + CC, zC = this.chunk.charCodeAt(IC);
        else {
          let IC = this.resolveOffset(CC, 1);
          if (null == IC) return -1;
          if (FC = IC, FC >= this.chunk2Pos && FC < this.chunk2Pos + this.chunk2.length) zC = this.chunk2.charCodeAt(FC - this.chunk2Pos);
          else {
            let CC = this.rangeIndex,
              IC = this.range;
            for (; IC.to <= FC;) IC = this.Tn[++CC];
            this.chunk2 = this.input.chunk(this.chunk2Pos = FC), FC + this.chunk2.length > IC.to && (this.chunk2 = this.chunk2.slice(0, IC.to - FC)), zC = this.chunk2.charCodeAt(0)
          }
        }
        return FC >= this.token.lookAhead && (this.token.lookAhead = FC + 1), zC
      }
      acceptToken(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          zC = FC ? this.resolveOffset(FC, -1) : this.pos;
        if (null == zC || zC < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = CC, this.token.end = zC
      }
      acceptTokenTo(CC, FC) {
        this.token.value = CC, this.token.end = FC
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: CC,
            chunkPos: FC
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = CC, this.chunk2Pos = FC, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let CC = this.input.chunk(this.pos),
            FC = this.pos + CC.length;
          this.chunk = FC > this.range.to ? CC.slice(0, this.range.to - this.pos) : CC, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += CC; this.pos + CC >= this.range.to;) {
          if (this.rangeIndex == this.Tn.length - 1) return this.setDone();
          CC -= this.range.to - this.pos, this.range = this.Tn[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += CC, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Tn[this.rangeIndex = this.Tn.length - 1], this.chunk = "", this.next = -1
      }
      reset(CC, FC) {
        if (FC ? (this.token = FC, FC.start = CC, FC.lookAhead = CC + 1, FC.value = FC.extended = -1) : this.token = vC, this.pos != CC) {
          if (this.pos = CC, CC == this.end) return this.setDone(), this;
          for (; CC < this.range.from;) this.range = this.Tn[--this.rangeIndex];
          for (; CC >= this.range.to;) this.range = this.Tn[++this.rangeIndex];
          CC >= this.chunkPos && CC < this.chunkPos + this.chunk.length ? this.chunkOff = CC - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(CC, FC) {
        if (CC >= this.chunkPos && FC <= this.chunkPos + this.chunk.length) return this.chunk.slice(CC - this.chunkPos, FC - this.chunkPos);
        if (CC >= this.chunk2Pos && FC <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(CC - this.chunk2Pos, FC - this.chunk2Pos);
        if (CC >= this.range.from && FC <= this.range.to) return this.input.read(CC, FC);
        let zC = "";
        for (let IC of this.Tn) {
          if (IC.from >= FC) break;
          IC.to > CC && (zC += this.input.read(Math.max(IC.from, CC), Math.min(IC.to, FC)))
        }
        return zC
      }
    }
    class nC {
      constructor(CC, FC) {
        this.data = CC, this.id = FC
      }
      token(CC, FC) {
        let {
          parser: zC
        } = FC.p;
        iC(this.data, CC, FC, this.id, zC.data, zC.tokenPrecTable)
      }
    }
    nC.prototype.contextual = nC.prototype.fallback = nC.prototype.extend = !1;
    class MC {
      constructor(CC, FC, zC) {
        this.precTable = FC, this.elseToken = zC, this.data = "string" == typeof CC ? kC(CC) : CC
      }
      token(CC, FC) {
        let zC = CC.pos,
          IC = 0;
        for (;;) {
          let zC = CC.next < 0,
            wC = CC.resolveOffset(1, 1);
          if (iC(this.data, CC, FC, 0, this.data, this.precTable), CC.token.value > -1) break;
          if (null == this.elseToken) return;
          if (zC || IC++, null == wC) break;
          CC.reset(wC, CC.token)
        }
        IC && (CC.reset(zC, CC.token), CC.acceptToken(this.elseToken, IC))
      }
    }
    MC.prototype.contextual = nC.prototype.fallback = nC.prototype.extend = !1;
    class NC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = CC, this.contextual = !!FC.contextual, this.fallback = !!FC.fallback, this.extend = !!FC.extend
      }
    }

    function iC(CC, FC, zC, IC, wC, cC) {
      let gC = 0,
        yC = 1 << IC,
        {
          dialect: kC
        } = zC.p.parser;
      CC: for (; 0 != (yC & CC[gC]);) {
        let zC = CC[gC + 1];
        for (let pC = gC + 3; pC < zC; pC += 2)
          if ((CC[pC + 1] & yC) > 0) {
            let zC = CC[pC];
            if (kC.allows(zC) && (-1 == FC.token.value || FC.token.value == zC || JC(zC, FC.token.value, wC, cC))) {
              FC.acceptToken(zC);
              break
            }
          } let IC = FC.next,
          GC = 0,
          vC = CC[gC + 2];
        if (!(FC.next < 0 && vC > GC && 65535 == CC[zC + 3 * vC - 3])) {
          for (; GC < vC;) {
            let wC = GC + vC >> 1,
              cC = zC + wC + (wC << 1),
              yC = CC[cC],
              kC = CC[cC + 1] || 65536;
            if (IC < yC) vC = wC;
            else {
              if (!(IC >= kC)) {
                gC = CC[cC + 2], FC.advance();
                continue CC
              }
              GC = wC + 1
            }
          }
          break
        }
        gC = CC[zC + 3 * vC - 1]
      }
    }

    function tC(CC, FC, zC) {
      for (let IC, wC = FC; 65535 != (IC = CC[wC]); wC++)
        if (IC == zC) return wC - FC;
      return -1
    }

    function JC(CC, FC, zC, IC) {
      let wC = tC(zC, IC, FC);
      return wC < 0 || tC(zC, IC, CC) < wC
    }
    const fC = "undefined" != typeof process && {
      NODE_ENV: "production",
      PUBLIC_URL: "",
      WDS_SOCKET_HOST: void 0,
      WDS_SOCKET_PATH: void 0,
      WDS_SOCKET_PORT: void 0,
      FAST_REFRESH: !0,
      REACT_APP_DEV_URLS: "false"
    } && /\bparse\b/.test({
      NODE_ENV: "production",
      PUBLIC_URL: "",
      WDS_SOCKET_HOST: void 0,
      WDS_SOCKET_PATH: void 0,
      WDS_SOCKET_PORT: void 0,
      FAST_REFRESH: !0,
      REACT_APP_DEV_URLS: "false"
    }.LOG);
    let UC = null;

    function SC(CC, FC, zC) {
      let wC = CC.cursor(IC.i.IncludeAnonymous);
      for (wC.moveTo(FC);;)
        if (!(zC < 0 ? wC.childBefore(FC) : wC.childAfter(FC)))
          for (;;) {
            if ((zC < 0 ? wC.to < FC : wC.from > FC) && !wC.type.isError) return zC < 0 ? Math.max(0, Math.min(wC.to - 1, FC - 25)) : Math.min(CC.length, Math.max(wC.from + 1, FC + 25));
            if (zC < 0 ? wC.prevSibling() : wC.nextSibling()) break;
            if (!wC.parent()) return zC < 0 ? 0 : CC.length
          }
    }
    class PC {
      constructor(CC, FC) {
        this.fragments = CC, this.nodeSet = FC, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let CC = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (CC) {
          for (this.safeFrom = CC.openStart ? SC(CC.tree, CC.from + CC.offset, 1) - CC.offset : CC.from, this.safeTo = CC.openEnd ? SC(CC.tree, CC.to + CC.offset, -1) - CC.offset : CC.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(CC.tree), this.start.push(-CC.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(CC) {
        if (CC < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= CC;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let FC = this.trees.length - 1;
          if (FC < 0) return this.nextFragment(), null;
          let zC = this.trees[FC],
            wC = this.index[FC];
          if (wC == zC.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let cC = zC.children[wC],
            gC = this.start[FC] + zC.positions[wC];
          if (gC > CC) return this.nextStart = gC, null;
          if (cC instanceof IC.B) {
            if (gC == CC) {
              if (gC < this.safeFrom) return null;
              let CC = gC + cC.length;
              if (CC <= this.safeTo) {
                let FC = cC.prop(IC.j.lookAhead);
                if (!FC || CC + FC < this.fragment.to) return cC
              }
            }
            this.index[FC]++, gC + cC.length >= Math.max(this.safeFrom, CC) && (this.trees.push(cC), this.start.push(gC), this.index.push(0))
          } else this.index[FC]++, this.nextStart = gC + cC.length
        }
      }
    }
    class WC {
      constructor(CC, FC) {
        this.stream = FC, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = CC.tokenizers.map((CC => new GC))
      }
      getActions(CC) {
        let FC = 0,
          zC = null,
          {
            parser: IC
          } = CC.p,
          {
            tokenizers: wC
          } = IC,
          cC = IC.stateSlot(CC.state, 3),
          gC = CC.curContext ? CC.curContext.hash : 0,
          yC = 0;
        for (let kC = 0; kC < wC.length; kC++) {
          if (0 == (1 << kC & cC)) continue;
          let IC = wC[kC],
            GC = this.tokens[kC];
          if ((!zC || IC.fallback) && ((IC.contextual || GC.start != CC.pos || GC.mask != cC || GC.context != gC) && (this.updateCachedToken(GC, IC, CC), GC.mask = cC, GC.context = gC), GC.lookAhead > GC.end + 25 && (yC = Math.max(GC.lookAhead, yC)), 0 != GC.value)) {
            let wC = FC;
            if (GC.extended > -1 && (FC = this.addActions(CC, GC.extended, GC.end, FC)), FC = this.addActions(CC, GC.value, GC.end, FC), !IC.extend && (zC = GC, FC > wC)) break
          }
        }
        for (; this.actions.length > FC;) this.actions.pop();
        return yC && CC.setLookAhead(yC), zC || CC.pos != this.stream.end || (zC = new GC, zC.value = CC.p.parser.eofTerm, zC.start = zC.end = CC.pos, FC = this.addActions(CC, zC.value, zC.end, FC)), this.mainToken = zC, this.actions
      }
      getMainToken(CC) {
        if (this.mainToken) return this.mainToken;
        let FC = new GC,
          {
            pos: zC,
            p: IC
          } = CC;
        return FC.start = zC, FC.end = Math.min(zC + 1, IC.stream.end), FC.value = zC == IC.stream.end ? IC.parser.eofTerm : 0, FC
      }
      updateCachedToken(CC, FC, zC) {
        let IC = this.stream.clipPos(zC.pos);
        if (FC.token(this.stream.reset(IC, CC), zC), CC.value > -1) {
          let {
            parser: FC
          } = zC.p;
          for (let IC = 0; IC < FC.specialized.length; IC++)
            if (FC.specialized[IC] == CC.value) {
              let wC = FC.specializers[IC](this.stream.read(CC.start, CC.end), zC);
              if (wC >= 0 && zC.p.parser.dialect.allows(wC >> 1)) {
                0 == (1 & wC) ? CC.value = wC >> 1 : CC.extended = wC >> 1;
                break
              }
            }
        } else CC.value = 0, CC.end = this.stream.clipPos(IC + 1)
      }
      putAction(CC, FC, zC, IC) {
        for (let wC = 0; wC < IC; wC += 3)
          if (this.actions[wC] == CC) return IC;
        return this.actions[IC++] = CC, this.actions[IC++] = FC, this.actions[IC++] = zC, IC
      }
      addActions(CC, FC, zC, IC) {
        let {
          state: wC
        } = CC, {
          parser: cC
        } = CC.p, {
          data: gC
        } = cC;
        for (let yC = 0; yC < 2; yC++)
          for (let CC = cC.stateSlot(wC, yC ? 2 : 1);; CC += 3) {
            if (65535 == gC[CC]) {
              if (1 != gC[CC + 1]) {
                0 == IC && 2 == gC[CC + 1] && (IC = this.putAction(bC(gC, CC + 2), FC, zC, IC));
                break
              }
              CC = bC(gC, CC + 2)
            }
            gC[CC] == FC && (IC = this.putAction(bC(gC, CC + 1), FC, zC, IC))
          }
        return IC
      }
    }
    class VC {
      constructor(CC, FC, zC, IC) {
        this.parser = CC, this.input = FC, this.Tn = IC, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new pC(FC, IC), this.tokens = new WC(CC, this.stream), this.topTerm = CC.top[1];
        let {
          from: cC
        } = IC[0];
        this.stacks = [wC.start(this, CC.top[0], cC)], this.fragments = zC.length && this.stream.end - cC > 4 * CC.bufferLength ? new PC(zC, CC.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let CC, FC, zC = this.stacks,
          IC = this.minStackPos,
          wC = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == zC.length) {
          let [CC] = zC;
          for (; CC.forceReduce() && CC.stack.length && CC.stack[CC.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let cC = 0; cC < zC.length; cC++) {
          let gC = zC[cC];
          for (;;) {
            if (this.tokens.mainToken = null, gC.pos > IC) wC.push(gC);
            else {
              if (this.advanceStack(gC, wC, zC)) continue;
              {
                CC || (CC = [], FC = []), CC.push(gC);
                let zC = this.tokens.getMainToken(gC);
                FC.push(zC.value, zC.end)
              }
            }
            break
          }
        }
        if (!wC.length) {
          let FC = CC && xC(CC);
          if (FC) return fC && console.log("Finish with " + this.stackID(FC)), this.stackToTree(FC);
          if (this.parser.strict) throw fC && CC && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + IC);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && CC) {
          let zC = null != this.stoppedAt && CC[0].pos > this.stoppedAt ? CC[0] : this.runRecovery(CC, FC, wC);
          if (zC) return fC && console.log("Force-finish " + this.stackID(zC)), this.stackToTree(zC.forceAll())
        }
        if (this.recovering) {
          let CC = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (wC.length > CC)
            for (wC.sort(((CC, FC) => FC.score - CC.score)); wC.length > CC;) wC.pop();
          wC.some((CC => CC.reducePos > IC)) && this.recovering--
        } else if (wC.length > 1) {
          CC: for (let CC = 0; CC < wC.length - 1; CC++) {
            let FC = wC[CC];
            for (let zC = CC + 1; zC < wC.length; zC++) {
              let IC = wC[zC];
              if (FC.sameState(IC) || FC.buffer.length > 500 && IC.buffer.length > 500) {
                if (!((FC.score - IC.score || FC.buffer.length - IC.buffer.length) > 0)) {
                  wC.splice(CC--, 1);
                  continue CC
                }
                wC.splice(zC--, 1)
              }
            }
          }
          wC.length > 12 && (wC.sort(((CC, FC) => FC.score - CC.score)), wC.splice(12, wC.length - 12))
        }
        this.minStackPos = wC[0].pos;
        for (let cC = 1; cC < wC.length; cC++) wC[cC].pos < this.minStackPos && (this.minStackPos = wC[cC].pos);
        return null
      }
      stopAt(CC) {
        if (null != this.stoppedAt && this.stoppedAt < CC) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = CC
      }
      advanceStack(CC, FC, zC) {
        let wC = CC.pos,
          {
            parser: cC
          } = this,
          gC = fC ? this.stackID(CC) + " -> " : "";
        if (null != this.stoppedAt && wC > this.stoppedAt) return CC.forceReduce() ? CC : null;
        if (this.fragments) {
          let FC = CC.curContext && CC.curContext.tracker.strict,
            zC = FC ? CC.curContext.hash : 0;
          for (let yC = this.fragments.nodeAt(wC); yC;) {
            let wC = this.parser.nodeSet.types[yC.type.id] == yC.type ? cC.getGoto(CC.state, yC.type.id) : -1;
            if (wC > -1 && yC.length && (!FC || (yC.prop(IC.j.contextHash) || 0) == zC)) return CC.useNode(yC, wC), fC && console.log(gC + this.stackID(CC) + ` (via reuse of ${cC.getName(yC.type.id)})`), !0;
            if (!(yC instanceof IC.B) || 0 == yC.children.length || yC.positions[0] > 0) break;
            let kC = yC.children[0];
            if (!(kC instanceof IC.B && 0 == yC.positions[0])) break;
            yC = kC
          }
        }
        let yC = cC.stateSlot(CC.state, 4);
        if (yC > 0) return CC.reduce(yC), fC && console.log(gC + this.stackID(CC) + ` (via always-reduce ${cC.getName(65535&yC)})`), !0;
        if (CC.stack.length >= 8400)
          for (; CC.stack.length > 6e3 && CC.forceReduce(););
        let kC = this.tokens.getActions(CC);
        for (let IC = 0; IC < kC.length;) {
          let yC = kC[IC++],
            GC = kC[IC++],
            vC = kC[IC++],
            pC = IC == kC.length || !zC,
            nC = pC ? CC : CC.split(),
            MC = this.tokens.mainToken;
          if (nC.apply(yC, GC, MC ? MC.start : nC.pos, vC), fC && console.log(gC + this.stackID(nC) + ` (via ${0==(65536&yC)?"shift":`reduce of ${cC.getName(65535&yC)}`} for ${cC.getName(GC)} @ ${wC}${nC==CC?"":", split"})`), pC) return !0;
          nC.pos > wC ? FC.push(nC) : zC.push(nC)
        }
        return !1
      }
      advanceFully(CC, FC) {
        let zC = CC.pos;
        for (;;) {
          if (!this.advanceStack(CC, null, null)) return !1;
          if (CC.pos > zC) return aC(CC, FC), !0
        }
      }
      runRecovery(CC, FC, zC) {
        let IC = null,
          wC = !1;
        for (let cC = 0; cC < CC.length; cC++) {
          let gC = CC[cC],
            yC = FC[cC << 1],
            kC = FC[1 + (cC << 1)],
            GC = fC ? this.stackID(gC) + " -> " : "";
          if (gC.deadEnd) {
            if (wC) continue;
            if (wC = !0, gC.restart(), fC && console.log(GC + this.stackID(gC) + " (restarted)"), this.advanceFully(gC, zC)) continue
          }
          let vC = gC.split(),
            pC = GC;
          for (let CC = 0; CC < 10 && vC.forceReduce(); CC++) {
            if (fC && console.log(pC + this.stackID(vC) + " (via force-reduce)"), this.advanceFully(vC, zC)) break;
            fC && (pC = this.stackID(vC) + " -> ")
          }
          for (let CC of gC.recoverByInsert(yC)) fC && console.log(GC + this.stackID(CC) + " (via recover-insert)"), this.advanceFully(CC, zC);
          this.stream.end > gC.pos ? (kC == gC.pos && (kC++, yC = 0), gC.recoverByDelete(yC, kC), fC && console.log(GC + this.stackID(gC) + ` (via recover-delete ${this.parser.getName(yC)})`), aC(gC, zC)) : (!IC || IC.score < vC.score) && (IC = vC)
        }
        return IC
      }
      stackToTree(CC) {
        return CC.close(), IC.B.build({
          buffer: yC.create(CC),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Tn[0].from,
          length: CC.pos - this.Tn[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(CC) {
        let FC = (UC || (UC = new WeakMap)).get(CC);
        return FC || UC.set(CC, FC = String.fromCodePoint(this.nextStackID++)), FC + CC
      }
    }

    function aC(CC, FC) {
      for (let zC = 0; zC < FC.length; zC++) {
        let IC = FC[zC];
        if (IC.pos == CC.pos && IC.sameState(CC)) return void(FC[zC].score < CC.score && (FC[zC] = CC))
      }
      FC.push(CC)
    }
    class HC {
      constructor(CC, FC, zC) {
        this.source = CC, this.flags = FC, this.disabled = zC
      }
      allows(CC) {
        return !this.disabled || 0 == this.disabled[CC]
      }
    }
    const RC = CC => CC;
    class OC extends IC.x {
      constructor(CC) {
        if (super(), this.wrappers = [], 14 != CC.version) throw new RangeError(`Parser version (${CC.version}) doesn't match runtime version (14)`);
        let FC = CC.nodeNames.split(" ");
        this.minRepeatTerm = FC.length;
        for (let IC = 0; IC < CC.repeatNodeCount; IC++) FC.push("");
        let zC = Object.keys(CC.topRules).map((FC => CC.topRules[FC][1])),
          wC = [];
        for (let IC = 0; IC < FC.length; IC++) wC.push([]);

        function cC(CC, FC, zC) {
          wC[CC].push([FC, FC.deserialize(String(zC))])
        }
        if (CC.nodeProps)
          for (let yC of CC.nodeProps) {
            let CC = yC[0];
            "string" == typeof CC && (CC = IC.j[CC]);
            for (let FC = 1; FC < yC.length;) {
              let zC = yC[FC++];
              if (zC >= 0) cC(zC, CC, yC[FC++]);
              else {
                let IC = yC[FC + -zC];
                for (let wC = -zC; wC > 0; wC--) cC(yC[FC++], CC, IC);
                FC++
              }
            }
          }
        this.nodeSet = new IC.l(FC.map(((FC, cC) => IC.p.define({
          name: cC >= this.minRepeatTerm ? void 0 : FC,
          id: cC,
          props: wC[cC],
          top: zC.indexOf(cC) > -1,
          error: 0 == cC,
          skipped: CC.skippedNodes && CC.skippedNodes.indexOf(cC) > -1
        })))), CC.propSources && (this.nodeSet = this.nodeSet.extend(...CC.propSources)), this.strict = !1, this.bufferLength = IC.e;
        let gC = kC(CC.tokenData);
        this.context = CC.context, this.specializerSpecs = CC.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let IC = 0; IC < this.specializerSpecs.length; IC++) this.specialized[IC] = this.specializerSpecs[IC].term;
        this.specializers = this.specializerSpecs.map(ZC), this.states = kC(CC.states, Uint32Array), this.data = kC(CC.stateData), this.goto = kC(CC.goto), this.maxTerm = CC.maxTerm, this.tokenizers = CC.tokenizers.map((CC => "number" == typeof CC ? new nC(gC, CC) : CC)), this.topRules = CC.topRules, this.dialects = CC.dialects || {}, this.dynamicPrecedences = CC.dynamicPrecedences || null, this.tokenPrecTable = CC.tokenPrec, this.termNames = CC.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(CC, FC, zC) {
        let IC = new VC(this, CC, FC, zC);
        for (let wC of this.wrappers) IC = wC(IC, CC, FC, zC);
        return IC
      }
      getGoto(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          IC = this.goto;
        if (FC >= IC[0]) return -1;
        for (let wC = IC[FC + 1];;) {
          let FC = IC[wC++],
            cC = 1 & FC,
            gC = IC[wC++];
          if (cC && zC) return gC;
          for (let zC = wC + (FC >> 1); wC < zC; wC++)
            if (IC[wC] == CC) return gC;
          if (cC) return -1
        }
      }
      hasAction(CC, FC) {
        let zC = this.data;
        for (let IC = 0; IC < 2; IC++)
          for (let wC, cC = this.stateSlot(CC, IC ? 2 : 1);; cC += 3) {
            if (65535 == (wC = zC[cC])) {
              if (1 != zC[cC + 1]) {
                if (2 == zC[cC + 1]) return bC(zC, cC + 2);
                break
              }
              wC = zC[cC = bC(zC, cC + 2)]
            }
            if (wC == FC || 0 == wC) return bC(zC, cC + 1)
          }
        return 0
      }
      stateSlot(CC, FC) {
        return this.states[6 * CC + FC]
      }
      stateFlag(CC, FC) {
        return (this.stateSlot(CC, 0) & FC) > 0
      }
      validAction(CC, FC) {
        return !!this.allActions(CC, (CC => CC == FC || null))
      }
      allActions(CC, FC) {
        let zC = this.stateSlot(CC, 4),
          IC = zC ? FC(zC) : void 0;
        for (let wC = this.stateSlot(CC, 1); null == IC; wC += 3) {
          if (65535 == this.data[wC]) {
            if (1 != this.data[wC + 1]) break;
            wC = bC(this.data, wC + 2)
          }
          IC = FC(bC(this.data, wC + 1))
        }
        return IC
      }
      nextStates(CC) {
        let FC = [];
        for (let zC = this.stateSlot(CC, 1);; zC += 3) {
          if (65535 == this.data[zC]) {
            if (1 != this.data[zC + 1]) break;
            zC = bC(this.data, zC + 2)
          }
          if (0 == (1 & this.data[zC + 2])) {
            let CC = this.data[zC + 1];
            FC.some(((FC, zC) => 1 & zC && FC == CC)) || FC.push(this.data[zC], CC)
          }
        }
        return FC
      }
      configure(CC) {
        let FC = Object.assign(Object.create(OC.prototype), this);
        if (CC.props && (FC.nodeSet = this.nodeSet.extend(...CC.props)), CC.top) {
          let zC = this.topRules[CC.top];
          if (!zC) throw new RangeError(`Invalid top rule name ${CC.top}`);
          FC.top = zC
        }
        return CC.tokenizers && (FC.tokenizers = this.tokenizers.map((FC => {
          let zC = CC.tokenizers.find((CC => CC.from == FC));
          return zC ? zC.to : FC
        }))), CC.specializers && (FC.specializers = this.specializers.slice(), FC.specializerSpecs = this.specializerSpecs.map(((zC, IC) => {
          let wC = CC.specializers.find((CC => CC.from == zC.external));
          if (!wC) return zC;
          let cC = Object.assign(Object.assign({}, zC), {
            external: wC.to
          });
          return FC.specializers[IC] = ZC(cC), cC
        }))), CC.contextTracker && (FC.context = CC.contextTracker), CC.dialect && (FC.dialect = this.parseDialect(CC.dialect)), null != CC.strict && (FC.strict = CC.strict), CC.wrap && (FC.wrappers = FC.wrappers.concat(CC.wrap)), null != CC.bufferLength && (FC.bufferLength = CC.bufferLength), FC
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(CC) {
        return this.termNames ? this.termNames[CC] : String(CC <= this.maxNode && this.nodeSet.types[CC].name || CC)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(CC) {
        let FC = this.dynamicPrecedences;
        return null == FC ? 0 : FC[CC] || 0
      }
      parseDialect(CC) {
        let FC = Object.keys(this.dialects),
          zC = FC.map((() => !1));
        if (CC)
          for (let wC of CC.split(" ")) {
            let CC = FC.indexOf(wC);
            CC >= 0 && (zC[CC] = !0)
          }
        let IC = null;
        for (let wC = 0; wC < FC.length; wC++)
          if (!zC[wC])
            for (let CC, zC = this.dialects[FC[wC]]; 65535 != (CC = this.data[zC++]);)(IC || (IC = new Uint8Array(this.maxTerm + 1)))[CC] = 1;
        return new HC(CC, zC, IC)
      }
      static deserialize(CC) {
        return new OC(CC)
      }
    }

    function bC(CC, FC) {
      return CC[FC] | CC[FC + 1] << 16
    }

    function xC(CC) {
      let FC = null;
      for (let zC of CC) {
        let CC = zC.p.stoppedAt;
        (zC.pos == zC.p.stream.end || null != CC && zC.pos > CC) && zC.p.parser.stateFlag(zC.state, 2) && (!FC || FC.score < zC.score) && (FC = zC)
      }
      return FC
    }

    function ZC(CC) {
      if (CC.external) {
        let FC = CC.extend ? 1 : 0;
        return (zC, IC) => CC.external(zC, IC) << 1 | FC
      }
      return CC.get
    }
    var EC = zC(55388);
    const QC = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      DC = new class {
        constructor(CC) {
          this.start = CC.start, this.shift = CC.shift || RC, this.reduce = CC.reduce || RC, this.reuse = CC.reuse || RC, this.hash = CC.hash || (() => 0), this.strict = !1 !== CC.strict
        }
      }({
        start: !1,
        shift: (CC, FC) => 5 == FC || 6 == FC || 320 == FC ? CC : 321 == FC,
        strict: !1
      }),
      uC = new NC(((CC, FC) => {
        let {
          next: zC
        } = CC;
        (125 == zC || -1 == zC || FC.context) && CC.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      qC = new NC(((CC, FC) => {
        let zC, {
          next: IC
        } = CC;
        QC.indexOf(IC) > -1 || (47 != IC || 47 != (zC = CC.peek(1)) && 42 != zC) && (125 == IC || 59 == IC || -1 == IC || FC.context || CC.acceptToken(316))
      }), {
        contextual: !0
      }),
      dC = new NC(((CC, FC) => {
        91 != CC.next || FC.context || CC.acceptToken(317)
      }), {
        contextual: !0
      }),
      hC = new NC(((CC, FC) => {
        let {
          next: zC
        } = CC;
        if (43 == zC || 45 == zC) {
          if (CC.advance(), zC == CC.next) {
            CC.advance();
            let zC = !FC.context && FC.canShift(1);
            CC.acceptToken(zC ? 1 : 2)
          }
        } else 63 == zC && 46 == CC.peek(1) && (CC.advance(), CC.advance(), (CC.next < 48 || CC.next > 57) && CC.acceptToken(3))
      }), {
        contextual: !0
      });

    function TC(CC, FC) {
      return CC >= 65 && CC <= 90 || CC >= 97 && CC <= 122 || 95 == CC || CC >= 192 || !FC && CC >= 48 && CC <= 57
    }
    const BC = new NC(((CC, FC) => {
        if (60 != CC.next || !FC.dialectEnabled(0)) return;
        if (CC.advance(), 47 == CC.next) return;
        let zC = 0;
        for (; QC.indexOf(CC.next) > -1;) CC.advance(), zC++;
        if (TC(CC.next, !0)) {
          for (CC.advance(), zC++; TC(CC.next, !1);) CC.advance(), zC++;
          for (; QC.indexOf(CC.next) > -1;) CC.advance(), zC++;
          if (44 == CC.next) return;
          for (let FC = 0;; FC++) {
            if (7 == FC) {
              if (!TC(CC.next, !0)) return;
              break
            }
            if (CC.next != "extends".charCodeAt(FC)) break;
            CC.advance(), zC++
          }
        }
        CC.acceptToken(4, -zC)
      })),
      XC = (0, EC.f)({
        "get set async static": EC.j.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": EC.j.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": EC.j.operatorKeyword,
        "let var const using function class extends": EC.j.definitionKeyword,
        "import export from": EC.j.moduleKeyword,
        "with debugger new": EC.j.keyword,
        TemplateString: EC.j.special(EC.j.string),
        super: EC.j.atom,
        BooleanLiteral: EC.j.bool,
        this: EC.j.self,
        null: EC.j.null,
        Star: EC.j.modifier,
        VariableName: EC.j.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": EC.j.function(EC.j.variableName),
        VariableDefinition: EC.j.definition(EC.j.variableName),
        Label: EC.j.labelName,
        PropertyName: EC.j.propertyName,
        PrivatePropertyName: EC.j.special(EC.j.propertyName),
        "CallExpression/MemberExpression/PropertyName": EC.j.function(EC.j.propertyName),
        "FunctionDeclaration/VariableDefinition": EC.j.function(EC.j.definition(EC.j.variableName)),
        "ClassDeclaration/VariableDefinition": EC.j.definition(EC.j.className),
        "NewExpression/VariableName": EC.j.className,
        PropertyDefinition: EC.j.definition(EC.j.propertyName),
        PrivatePropertyDefinition: EC.j.definition(EC.j.special(EC.j.propertyName)),
        UpdateOp: EC.j.updateOperator,
        "LineComment Hashbang": EC.j.lineComment,
        BlockComment: EC.j.blockComment,
        Number: EC.j.number,
        String: EC.j.string,
        Escape: EC.j.escape,
        ArithOp: EC.j.arithmeticOperator,
        LogicOp: EC.j.logicOperator,
        BitOp: EC.j.bitwiseOperator,
        CompareOp: EC.j.compareOperator,
        RegExp: EC.j.regexp,
        Equals: EC.j.definitionOperator,
        Arrow: EC.j.function(EC.j.punctuation),
        ": Spread": EC.j.punctuation,
        "( )": EC.j.paren,
        "[ ]": EC.j.squareBracket,
        "{ }": EC.j.brace,
        "InterpolationStart InterpolationEnd": EC.j.special(EC.j.brace),
        ".": EC.j.derefOperator,
        ", ;": EC.j.separator,
        "@": EC.j.meta,
        TypeName: EC.j.typeName,
        TypeDefinition: EC.j.definition(EC.j.typeName),
        "type enum interface implements namespace module declare": EC.j.definitionKeyword,
        "abstract global Privacy readonly override": EC.j.modifier,
        "is keyof unique infer asserts": EC.j.operatorKeyword,
        JSXAttributeValue: EC.j.attributeValue,
        JSXText: EC.j.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": EC.j.angleBracket,
        "JSXIdentifier JSXNameSpacedName": EC.j.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": EC.j.attributeName,
        "JSXBuiltin/JSXIdentifier": EC.j.standard(EC.j.tagName)
      }),
      mC = {
        __proto__: null,
        export: 20,
        as: 25,
        from: 33,
        default: 36,
        async: 41,
        function: 42,
        in: 52,
        out: 55,
        const: 56,
        extends: 60,
        this: 64,
        true: 72,
        false: 72,
        null: 84,
        void: 88,
        typeof: 92,
        super: 108,
        new: 142,
        delete: 154,
        yield: 163,
        await: 167,
        class: 172,
        public: 235,
        private: 235,
        protected: 235,
        readonly: 237,
        instanceof: 256,
        satisfies: 259,
        import: 292,
        keyof: 349,
        unique: 353,
        infer: 359,
        asserts: 395,
        is: 397,
        abstract: 417,
        implements: 419,
        type: 421,
        let: 424,
        var: 426,
        using: 429,
        interface: 435,
        enum: 439,
        namespace: 445,
        module: 447,
        declare: 451,
        global: 455,
        defer: 471,
        for: 476,
        of: 485,
        while: 488,
        with: 492,
        do: 496,
        if: 500,
        else: 502,
        switch: 506,
        case: 512,
        try: 518,
        catch: 522,
        finally: 526,
        return: 530,
        throw: 534,
        break: 538,
        continue: 542,
        debugger: 546
      },
      LC = {
        __proto__: null,
        async: 129,
        get: 131,
        set: 133,
        declare: 195,
        public: 197,
        private: 197,
        protected: 197,
        static: 199,
        abstract: 201,
        override: 203,
        readonly: 209,
        accessor: 211,
        new: 401
      },
      lC = {
        __proto__: null,
        "<": 193
      },
      eC = OC.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: DC,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [XC],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [qC, dC, hC, BC, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, uC, new MC("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new MC("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
        topRules: {
          Script: [0, 7],
          SingleExpression: [1, 276],
          SingleClassItem: [2, 277]
        },
        dialects: {
          jsx: 0,
          ts: 15175
        },
        dynamicPrecedences: {
          80: 1,
          82: 1,
          94: 1,
          169: 1,
          199: 1
        },
        specialized: [{
          term: 327,
          get: CC => mC[CC] || -1
        }, {
          term: 343,
          get: CC => LC[CC] || -1
        }, {
          term: 95,
          get: CC => lC[CC] || -1
        }],
        tokenPrec: 15201
      });
    var sC = zC(55370),
      jC = zC(55340),
      KC = zC(55349),
      YC = zC(55335);
    const rC = [(0, YC.n)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, YC.n)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, YC.n)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, YC.n)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, YC.n)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, YC.n)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, YC.n)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, YC.n)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, YC.n)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, YC.n)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, YC.n)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      AC = rC.concat([(0, YC.n)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, YC.n)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, YC.n)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      oC = new IC.t,
      CF = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function FF(CC) {
      return (FC, zC) => {
        let IC = FC.node.getChild("VariableDefinition");
        return IC && zC(IC, CC), !0
      }
    }
    const zF = ["FunctionDeclaration"],
      IF = {
        FunctionDeclaration: FF("function"),
        ClassDeclaration: FF("class"),
        ClassExpression: () => !0,
        EnumDeclaration: FF("constant"),
        TypeAliasDeclaration: FF("type"),
        NamespaceDeclaration: FF("namespace"),
        VariableDefinition(CC, FC) {
          CC.matchContext(zF) || FC(CC, "variable")
        },
        TypeDefinition(CC, FC) {
          FC(CC, "type")
        },
        __proto__: null
      };

    function wF(CC, FC) {
      let zC = oC.get(FC);
      if (zC) return zC;
      let wC = [],
        cC = !0;

      function gC(FC, zC) {
        let IC = CC.sliceString(FC.from, FC.to);
        wC.push({
          label: IC,
          type: zC
        })
      }
      return FC.cursor(IC.i.IncludeAnonymous).iterate((FC => {
        if (cC) cC = !1;
        else if (FC.name) {
          let CC = IF[FC.name];
          if (CC && CC(FC, gC) || CF.has(FC.name)) return !1
        } else if (FC.to - FC.from > 8192) {
          for (let zC of wF(CC, FC.node)) wC.push(zC);
          return !1
        }
      })), oC.set(FC, wC), wC
    }
    const cF = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      gF = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function yF(CC) {
      let FC = (0, sC.pb)(CC.state).resolveInner(CC.pos, -1);
      if (gF.indexOf(FC.name) > -1) return null;
      let zC = "VariableName" == FC.name || FC.to - FC.from < 20 && cF.test(CC.state.sliceDoc(FC.from, FC.to));
      if (!zC && !CC.explicit) return null;
      let IC = [];
      for (let wC = FC; wC; wC = wC.parent) CF.has(wC.name) && (IC = IC.concat(wF(CC.state.doc, wC)));
      return {
        options: IC,
        from: zC ? FC.from : CC.pos,
        validFor: cF
      }
    }
    const kF = sC.f.define({
        name: "javascript",
        parser: eC.configure({
          props: [sC.W.add({
            IfStatement: (0, sC.n)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, sC.n)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: sC.x,
            SwitchBody: CC => {
              let FC = CC.textAfter,
                zC = /^\s*\}/.test(FC),
                IC = /^\s*(case|default)\b/.test(FC);
              return CC.baseIndent + (zC ? 0 : IC ? 1 : 2) * CC.unit
            },
            Block: (0, sC.w)({
              closing: "}"
            }),
            ArrowFunction: CC => CC.baseIndent + CC.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, sC.n)({
              except: /^\s*{/
            }),
            JSXElement(CC) {
              let FC = /^\s*<\//.test(CC.textAfter);
              return CC.lineIndent(CC.node.from) + (FC ? 0 : CC.unit)
            },
            JSXEscape(CC) {
              let FC = /\s*\}/.test(CC.textAfter);
              return CC.lineIndent(CC.node.from) + (FC ? 0 : CC.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": CC => CC.column(CC.node.from) + CC.unit
          }), sC.M.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": sC.F,
            BlockComment: CC => ({
              from: CC.from + 2,
              to: CC.to - 2
            }),
            JSXElement(CC) {
              let FC = CC.firstChild;
              if (!FC || "JSXSelfClosingTag" == FC.name) return null;
              let zC = CC.lastChild;
              return {
                from: FC.to,
                to: zC.type.isError ? CC.to : zC.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(CC) {
              var FC;
              let zC = null === (FC = CC.firstChild) || void 0 === FC ? void 0 : FC.nextSibling,
                IC = CC.lastChild;
              return !zC || zC.type.isError ? null : {
                from: zC.to,
                to: IC.type.isError ? CC.to : IC.from
              }
            }
          })]
        }),
        languageData: {
          closeBrackets: {
            brackets: ["(", "[", "{", "'", '"', "`"]
          },
          commentTokens: {
            line: "//",
            block: {
              open: "/*",
              close: "*/"
            }
          },
          indentOnInput: /^\s*(?:case |default:|\{|\}|<\/)$/,
          wordChars: "$"
        }
      }),
      GF = {
        test: CC => /^JSX/.test(CC.name),
        facet: (0, sC.t)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      vF = kF.configure({
        dialect: "ts"
      }, "typescript"),
      pF = kF.configure({
        dialect: "jsx",
        props: [sC.hb.add((CC => CC.isTop ? [GF] : void 0))]
      }),
      nF = kF.configure({
        dialect: "jsx ts",
        props: [sC.hb.add((CC => CC.isTop ? [GF] : void 0))]
      }, "typescript");
    let MF = CC => ({
      label: CC,
      type: "keyword"
    });
    const NF = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(MF),
      iF = NF.concat(["declare", "implements", "private", "protected", "public"].map(MF));

    function tF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        FC = CC.jsx ? CC.typescript ? nF : pF : CC.typescript ? vF : kF,
        zC = CC.typescript ? AC.concat(iF) : rC.concat(NF);
      return new sC.j(FC, [kF.data.of({
        autocomplete: (0, YC.j)(gF, (0, YC.h)(zC))
      }), kF.data.of({
        autocomplete: yF
      }), CC.jsx ? SF : []])
    }

    function JF(CC) {
      for (;;) {
        if ("JSXOpenTag" == CC.name || "JSXSelfClosingTag" == CC.name || "JSXFragmentTag" == CC.name) return CC;
        if ("JSXEscape" == CC.name || !CC.parent) return null;
        CC = CC.parent
      }
    }

    function fF(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CC.length;
      for (let IC = null === FC || void 0 === FC ? void 0 : FC.firstChild; IC; IC = IC.nextSibling)
        if ("JSXIdentifier" == IC.name || "JSXBuiltin" == IC.name || "JSXNamespacedName" == IC.name || "JSXMemberExpression" == IC.name) return CC.sliceString(IC.from, Math.min(IC.to, zC));
      return ""
    }
    const UF = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      SF = KC.m.inputHandler.of(((CC, FC, zC, IC, wC) => {
        if ((UF ? CC.composing : CC.compositionStarted) || CC.state.readOnly || FC != zC || ">" != IC && "/" != IC || !kF.isActiveAt(CC.state, FC, -1)) return !1;
        let cC = wC(),
          {
            state: gC
          } = cC,
          yC = gC.changeByRange((CC => {
            var FC;
            let zC, {
                head: wC
              } = CC,
              cC = (0, sC.pb)(gC).resolveInner(wC - 1, -1);
            if ("JSXStartTag" == cC.name && (cC = cC.parent), gC.doc.sliceString(wC - 1, wC) != IC || "JSXAttributeValue" == cC.name && cC.to > wC);
            else {
              if (">" == IC && "JSXFragmentTag" == cC.name) return {
                range: CC,
                changes: {
                  from: wC,
                  insert: "</>"
                }
              };
              if ("/" == IC && "JSXStartCloseTag" == cC.name) {
                let CC = cC.parent,
                  IC = CC.parent;
                if (IC && CC.from == wC - 2 && ((zC = fF(gC.doc, IC.firstChild, wC)) || "JSXFragmentTag" == (null === (FC = IC.firstChild) || void 0 === FC ? void 0 : FC.name))) {
                  let CC = `${zC}>`;
                  return {
                    range: jC.j.cursor(wC + CC.length, -1),
                    changes: {
                      from: wC,
                      insert: CC
                    }
                  }
                }
              } else if (">" == IC) {
                let FC = JF(cC);
                if (FC && "JSXOpenTag" == FC.name && !/^\/?>|^<\//.test(gC.doc.sliceString(wC, wC + 2)) && (zC = fF(gC.doc, FC, wC))) return {
                  range: CC,
                  changes: {
                    from: wC,
                    insert: `</${zC}>`
                  }
                }
              }
            }
            return {
              range: CC
            }
          }));
        return !yC.changes.empty && (CC.dispatch([cC, gC.update(yC, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55370: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => VF,
      F: () => CF,
      J: () => NF,
      M: () => oC,
      P: () => fC,
      S: () => EC,
      T: () => DC,
      W: () => qC,
      X: () => rC,
      Y: () => QC,
      ab: () => ZC,
      b: () => HF,
      c: () => uC,
      db: () => jF,
      f: () => NC,
      hb: () => pC,
      j: () => bC,
      jb: () => xF,
      k: () => LF,
      mb: () => JC,
      n: () => KC,
      p: () => QF,
      pb: () => iC,
      t: () => vC,
      w: () => eC,
      x: () => jC
    });
    var IC, wC = zC(55379),
      cC = zC(55340),
      gC = zC(55349),
      yC = zC(55388),
      kC = zC(55356);
    const GC = new wC.j;

    function vC(CC) {
      return cC.l.define({
        combine: CC ? FC => FC.concat(CC) : void 0
      })
    }
    const pC = new wC.j;
    class nC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = CC, this.name = IC, cC.k.prototype.hasOwnProperty("tree") || Object.defineProperty(cC.k.prototype, "tree", {
          get() {
            return iC(this)
          }
        }), this.parser = FC, this.extension = [OC.of(this), cC.k.languageData.of(((CC, FC, zC) => {
          let IC = MC(CC, FC, zC),
            wC = IC.type.prop(GC);
          if (!wC) return [];
          let cC = CC.facet(wC),
            gC = IC.type.prop(pC);
          if (gC) {
            let wC = IC.resolve(FC - IC.from, zC);
            for (let FC of gC)
              if (FC.test(wC, CC)) {
                let zC = CC.facet(FC.facet);
                return "replace" == FC.type ? zC : zC.concat(cC)
              }
          }
          return cC
        }))].concat(zC)
      }
      isActiveAt(CC, FC) {
        return MC(CC, FC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(GC) == this.data
      }
      findRegions(CC) {
        let FC = CC.facet(OC);
        if ((null === FC || void 0 === FC ? void 0 : FC.data) == this.data) return [{
          from: 0,
          to: CC.doc.length
        }];
        if (!FC || !FC.allowsNesting) return [];
        let zC = [],
          IC = (CC, FC) => {
            if (CC.prop(GC) == this.data) return void zC.push({
              from: FC,
              to: FC + CC.length
            });
            let cC = CC.prop(wC.j.mounted);
            if (cC) {
              if (cC.tree.prop(GC) == this.data) {
                if (cC.overlay)
                  for (let CC of cC.overlay) zC.push({
                    from: CC.from + FC,
                    to: CC.to + FC
                  });
                else zC.push({
                  from: FC,
                  to: FC + CC.length
                });
                return
              }
              if (cC.overlay) {
                let CC = zC.length;
                if (IC(cC.tree, cC.overlay[0].from + FC), zC.length > CC) return
              }
            }
            for (let zC = 0; zC < CC.children.length; zC++) {
              let cC = CC.children[zC];
              cC instanceof wC.B && IC(cC, CC.positions[zC] + FC)
            }
          };
        return IC(iC(CC), 0), zC
      }
      get allowsNesting() {
        return !0
      }
    }

    function MC(CC, FC, zC) {
      let IC = CC.facet(OC),
        cC = iC(CC).topNode;
      if (!IC || IC.allowsNesting)
        for (let gC = cC; gC; gC = gC.enter(FC, zC, wC.i.ExcludeBuffers | wC.i.EnterBracketed)) gC.type.isTop && (cC = gC);
      return cC
    }
    nC.setState = cC.F.define();
    class NC extends nC {
      constructor(CC, FC, zC) {
        super(CC, FC, [], zC), this.parser = FC
      }
      static define(CC) {
        let FC = vC(CC.languageData);
        return new NC(FC, CC.parser.configure({
          props: [GC.add((CC => CC.isTop ? FC : void 0))]
        }), CC.name)
      }
      configure(CC, FC) {
        return new NC(this.data, this.parser.configure(CC), FC || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function iC(CC) {
      let FC = CC.field(nC.state, !1);
      return FC ? FC.tree : wC.B.empty
    }

    function tC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
      var IC;
      let wC = null === (IC = CC.field(nC.state, !1)) || void 0 === IC ? void 0 : IC.context;
      if (!wC) return null;
      let cC = wC.viewport;
      wC.updateViewport({
        from: 0,
        to: FC
      });
      let gC = wC.isDone(FC) || wC.work(zC, FC) ? wC.tree : null;
      return wC.updateViewport(cC), gC
    }

    function JC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.doc.length;
      var zC;
      return (null === (zC = CC.field(nC.state, !1)) || void 0 === zC ? void 0 : zC.context.isDone(FC)) || !1
    }

    function fC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.viewport.to,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        IC = tC(CC.state, FC, zC);
      return IC != iC(CC.state) && CC.dispatch({}), !!IC
    }
    class UC {
      constructor(CC) {
        this.doc = CC, this.cursorPos = 0, this.string = "", this.cursor = CC.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(CC) {
        return this.string = this.cursor.next(CC - this.cursorPos).value, this.cursorPos = CC + this.string.length, this.cursorPos - this.string.length
      }
      chunk(CC) {
        return this.syncTo(CC), this.string
      }
      get lineChunks() {
        return !0
      }
      read(CC, FC) {
        let zC = this.cursorPos - this.string.length;
        return CC < zC || FC >= this.cursorPos ? this.doc.sliceString(CC, FC) : this.string.slice(CC - zC, FC - zC)
      }
    }
    let SC = null;
    class PC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          IC = arguments.length > 3 ? arguments[3] : void 0,
          wC = arguments.length > 4 ? arguments[4] : void 0,
          cC = arguments.length > 5 ? arguments[5] : void 0,
          gC = arguments.length > 6 ? arguments[6] : void 0,
          yC = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = CC, this.state = FC, this.fragments = zC, this.tree = IC, this.treeLen = wC, this.viewport = cC, this.skipped = gC, this.scheduleOn = yC, this.parse = null, this.tempSkipped = []
      }
      static create(CC, FC, zC) {
        return new PC(CC, FC, [], wC.B.empty, 0, zC, [], null)
      }
      startParse() {
        return this.parser.startParse(new UC(this.state.doc), this.fragments)
      }
      work(CC, FC) {
        return null != FC && FC >= this.state.doc.length && (FC = void 0), this.tree != wC.B.empty && this.isDone(null !== FC && void 0 !== FC ? FC : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var zC;
          if ("number" == typeof CC) {
            let FC = Date.now() + CC;
            CC = () => Date.now() > FC
          }
          for (this.parse || (this.parse = this.startParse()), null != FC && (null == this.parse.stoppedAt || this.parse.stoppedAt > FC) && FC < this.state.doc.length && this.parse.stopAt(FC);;) {
            let IC = this.parse.advance();
            if (IC) {
              if (this.fragments = this.withoutTempSkipped(wC.y.addTree(IC, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (zC = this.parse.stoppedAt) && void 0 !== zC ? zC : this.state.doc.length, this.tree = IC, this.parse = null, !(this.treeLen < (null !== FC && void 0 !== FC ? FC : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (CC()) return !1
          }
        }))
      }
      takeTree() {
        let CC, FC;
        this.parse && (CC = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > CC) && this.parse.stopAt(CC), this.withContext((() => {
          for (; !(FC = this.parse.advance()););
        })), this.treeLen = CC, this.tree = FC, this.fragments = this.withoutTempSkipped(wC.y.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(CC) {
        let FC = SC;
        SC = this;
        try {
          return CC()
        } finally {
          SC = FC
        }
      }
      withoutTempSkipped(CC) {
        for (let FC; FC = this.tempSkipped.pop();) CC = WC(CC, FC.from, FC.to);
        return CC
      }
      changes(CC, FC) {
        let {
          fragments: zC,
          tree: IC,
          treeLen: cC,
          viewport: gC,
          skipped: yC
        } = this;
        if (this.takeTree(), !CC.empty) {
          let FC = [];
          if (CC.iterChangedRanges(((CC, zC, IC, wC) => FC.push({
              fromA: CC,
              toA: zC,
              fromB: IC,
              toB: wC
            }))), zC = wC.y.applyChanges(zC, FC), IC = wC.B.empty, cC = 0, gC = {
              from: CC.mapPos(gC.from, -1),
              to: CC.mapPos(gC.to, 1)
            }, this.skipped.length) {
            yC = [];
            for (let FC of this.skipped) {
              let zC = CC.mapPos(FC.from, 1),
                IC = CC.mapPos(FC.to, -1);
              zC < IC && yC.push({
                from: zC,
                to: IC
              })
            }
          }
        }
        return new PC(this.parser, FC, zC, IC, cC, gC, yC, this.scheduleOn)
      }
      updateViewport(CC) {
        if (this.viewport.from == CC.from && this.viewport.to == CC.to) return !1;
        this.viewport = CC;
        let FC = this.skipped.length;
        for (let zC = 0; zC < this.skipped.length; zC++) {
          let {
            from: FC,
            to: IC
          } = this.skipped[zC];
          FC < CC.to && IC > CC.from && (this.fragments = WC(this.fragments, FC, IC), this.skipped.splice(zC--, 1))
        }
        return !(this.skipped.length >= FC) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(CC, FC) {
        this.skipped.push({
          from: CC,
          to: FC
        })
      }
      static getSkippingParser(CC) {
        return new class extends wC.x {
          createParse(FC, zC, IC) {
            let cC = IC[0].from,
              gC = IC[IC.length - 1].to;
            return {
              parsedPos: cC,
              advance() {
                let FC = SC;
                if (FC) {
                  for (let CC of IC) FC.tempSkipped.push(CC);
                  CC && (FC.scheduleOn = FC.scheduleOn ? Promise.all([FC.scheduleOn, CC]) : CC)
                }
                return this.parsedPos = gC, new wC.B(wC.p.none, [], [], gC - cC)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(CC) {
        CC = Math.min(CC, this.state.doc.length);
        let FC = this.fragments;
        return this.treeLen >= CC && FC.length && 0 == FC[0].from && FC[0].to >= CC
      }
      static get() {
        return SC
      }
    }

    function WC(CC, FC, zC) {
      return wC.y.applyChanges(CC, [{
        fromA: FC,
        toA: zC,
        fromB: FC,
        toB: zC
      }])
    }
    class VC {
      constructor(CC) {
        this.context = CC, this.tree = CC.tree
      }
      apply(CC) {
        if (!CC.docChanged && this.tree == this.context.tree) return this;
        let FC = this.context.changes(CC.changes, CC.state),
          zC = this.context.treeLen == CC.startState.doc.length ? void 0 : Math.max(CC.changes.mapPos(this.context.treeLen), FC.viewport.to);
        return FC.work(20, zC) || FC.takeTree(), new VC(FC)
      }
      static init(CC) {
        let FC = Math.min(3e3, CC.doc.length),
          zC = PC.create(CC.facet(OC).parser, CC, {
            from: 0,
            to: FC
          });
        return zC.work(20, FC) || zC.takeTree(), new VC(zC)
      }
    }
    nC.state = cC.G.define({
      create: VC.init,
      update(CC, FC) {
        for (let zC of FC.effects)
          if (zC.is(nC.setState)) return zC.value;
        return FC.startState.facet(OC) != FC.state.facet(OC) ? VC.init(FC.state) : CC.apply(FC)
      }
    });
    let aC = CC => {
      let FC = setTimeout((() => CC()), 500);
      return () => clearTimeout(FC)
    };
    "undefined" != typeof requestIdleCallback && (aC = CC => {
      let FC = -1,
        zC = setTimeout((() => {
          FC = requestIdleCallback(CC, {
            timeout: 400
          })
        }), 100);
      return () => FC < 0 ? clearTimeout(zC) : cancelIdleCallback(FC)
    });
    const HC = "undefined" != typeof navigator && (null === (IC = navigator.scheduling) || void 0 === IC ? void 0 : IC.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      RC = gC.t.fromClass(class {
        constructor(CC) {
          this.view = CC, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(CC) {
          let FC = this.view.state.field(nC.state).context;
          (FC.updateViewport(CC.view.viewport) || this.view.viewport.to > FC.treeLen) && this.scheduleWork(), (CC.docChanged || CC.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(FC)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: CC
          } = this.view, FC = CC.field(nC.state);
          FC.tree == FC.context.tree && FC.context.isDone(CC.doc.length) || (this.working = aC(this.work))
        }
        work(CC) {
          this.working = null;
          let FC = Date.now();
          if (this.chunkEnd < FC && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = FC + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: zC,
            viewport: {
              to: IC
            }
          } = this.view, wC = zC.field(nC.state);
          if (wC.tree == wC.context.tree && wC.context.isDone(IC + 1e5)) return;
          let cC = Date.now() + Math.min(this.chunkBudget, 100, CC && !HC ? Math.max(25, CC.timeRemaining() - 5) : 1e9),
            gC = wC.context.treeLen < IC && zC.doc.length > IC + 1e3,
            yC = wC.context.work((() => HC && HC() || Date.now() > cC), IC + (gC ? 0 : 1e5));
          this.chunkBudget -= Date.now() - FC, (yC || this.chunkBudget <= 0) && (wC.context.takeTree(), this.view.dispatch({
            effects: nC.setState.of(new VC(wC.context))
          })), this.chunkBudget > 0 && (!yC || gC) && this.scheduleWork(), this.checkAsyncSchedule(wC.context)
        }
        checkAsyncSchedule(CC) {
          CC.scheduleOn && (this.workScheduled++, CC.scheduleOn.then((() => this.scheduleWork())).catch((CC => (0, gC.db)(this.view.state, CC))).then((() => this.workScheduled--)), CC.scheduleOn = null)
        }
        destroy() {
          this.working && this.working()
        }
        isWorking() {
          return !!(this.working || this.workScheduled > 0)
        }
      }, {
        eventHandlers: {
          focus() {
            this.scheduleWork()
          }
        }
      }),
      OC = cC.l.define({
        combine: CC => CC.length ? CC[0] : null,
        enables: CC => [nC.state, RC, gC.m.contentAttributes.compute([CC], (FC => {
          let zC = FC.facet(CC);
          return zC && zC.name ? {
            "data-language": zC.name
          } : {}
        }))]
      });
    class bC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = CC, this.support = FC, this.extension = [CC, FC]
      }
    }
    const xC = cC.l.define(),
      ZC = cC.l.define({
        combine: CC => {
          if (!CC.length) return "  ";
          let FC = CC[0];
          if (!FC || /\S/.test(FC) || Array.from(FC).some((CC => CC != FC[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(CC[0]));
          return FC
        }
      });

    function EC(CC) {
      let FC = CC.facet(ZC);
      return 9 == FC.charCodeAt(0) ? CC.tabSize * FC.length : FC.length
    }

    function QC(CC, FC) {
      let zC = "",
        IC = CC.tabSize,
        wC = CC.facet(ZC)[0];
      if ("\t" == wC) {
        for (; FC >= IC;) zC += "\t", FC -= IC;
        wC = " "
      }
      for (let cC = 0; cC < FC; cC++) zC += wC;
      return zC
    }

    function DC(CC, FC) {
      CC instanceof cC.k && (CC = new uC(CC));
      for (let IC of CC.state.facet(xC)) {
        let zC = IC(CC, FC);
        if (void 0 !== zC) return zC
      }
      let zC = iC(CC.state);
      return zC.length >= FC ? dC(CC, zC, FC) : null
    }
    class uC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = CC, this.options = FC, this.unit = EC(CC)
      }
      lineAt(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          zC = this.state.doc.lineAt(CC),
          {
            simulateBreak: IC,
            simulateDoubleBreak: wC
          } = this.options;
        return null != IC && IC >= zC.from && IC <= zC.to ? wC && IC == CC ? {
          text: "",
          from: CC
        } : (FC < 0 ? IC < CC : IC <= CC) ? {
          text: zC.text.slice(IC - zC.from),
          from: IC
        } : {
          text: zC.text.slice(0, IC - zC.from),
          from: zC.from
        } : zC
      }
      textAfterPos(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && CC == this.options.simulateBreak) return "";
        let {
          text: zC,
          from: IC
        } = this.lineAt(CC, FC);
        return zC.slice(CC - IC, Math.min(zC.length, CC + 100 - IC))
      }
      column(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: zC,
            from: IC
          } = this.lineAt(CC, FC),
          wC = this.countColumn(zC, CC - IC),
          cC = this.options.overrideIndentation ? this.options.overrideIndentation(IC) : -1;
        return cC > -1 && (wC += cC - this.countColumn(zC, zC.search(/\S|$/))), wC
      }
      countColumn(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.length;
        return (0, cC.Z)(CC, this.state.tabSize, FC)
      }
      lineIndent(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: zC,
            from: IC
          } = this.lineAt(CC, FC),
          wC = this.options.overrideIndentation;
        if (wC) {
          let CC = wC(IC);
          if (CC > -1) return CC
        }
        return this.countColumn(zC, zC.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const qC = new wC.j;

    function dC(CC, FC, zC) {
      let IC = FC.resolveStack(zC),
        wC = FC.resolveInner(zC, -1).resolve(zC, 0).enterUnfinishedNodesBefore(zC);
      if (wC != IC.node) {
        let CC = [];
        for (let FC = wC; FC && !(FC.from < IC.node.from || FC.to > IC.node.to || FC.from == IC.node.from && FC.type == IC.node.type); FC = FC.parent) CC.push(FC);
        for (let FC = CC.length - 1; FC >= 0; FC--) IC = {
          node: CC[FC],
          next: IC
        }
      }
      return hC(IC, CC, zC)
    }

    function hC(CC, FC, zC) {
      for (let IC = CC; IC; IC = IC.next) {
        let CC = BC(IC.node);
        if (CC) return CC(mC.create(FC, zC, IC))
      }
      return 0
    }

    function TC(CC) {
      return CC.pos == CC.options.simulateBreak && CC.options.simulateDoubleBreak
    }

    function BC(CC) {
      let FC = CC.type.prop(qC);
      if (FC) return FC;
      let zC, IC = CC.firstChild;
      if (IC && (zC = IC.type.prop(wC.j.closedBy))) {
        let FC = CC.lastChild,
          IC = FC && zC.indexOf(FC.name) > -1;
        return CC => sC(CC, !0, 1, void 0, IC && !TC(CC) ? FC.from : void 0)
      }
      return null == CC.parent ? XC : null
    }

    function XC() {
      return 0
    }
    class mC extends uC {
      constructor(CC, FC, zC) {
        super(CC.state, CC.options), this.base = CC, this.pos = FC, this.context = zC
      }
      get node() {
        return this.context.node
      }
      static create(CC, FC, zC) {
        return new mC(CC, FC, zC)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(CC) {
        let FC = this.state.doc.lineAt(CC.from);
        for (;;) {
          let zC = CC.resolve(FC.from);
          for (; zC.parent && zC.parent.from == zC.from;) zC = zC.parent;
          if (LC(zC, CC)) break;
          FC = this.state.doc.lineAt(zC.from)
        }
        return this.lineIndent(FC.from)
      }
      continue () {
        return hC(this.context.next, this.base, this.pos)
      }
    }

    function LC(CC, FC) {
      for (let zC = FC; zC; zC = zC.parent)
        if (CC == zC) return !0;
      return !1
    }

    function lC(CC) {
      let FC = CC.node,
        zC = FC.childAfter(FC.from),
        IC = FC.lastChild;
      if (!zC) return null;
      let wC = CC.options.simulateBreak,
        cC = CC.state.doc.lineAt(zC.from),
        gC = null == wC || wC <= cC.from ? cC.to : Math.min(cC.to, wC);
      for (let yC = zC.to;;) {
        let CC = FC.childAfter(yC);
        if (!CC || CC == IC) return null;
        if (!CC.type.isSkipped) {
          if (CC.from >= gC) return null;
          let FC = /^ */.exec(cC.text.slice(zC.to - cC.from))[0].length;
          return {
            from: zC.from,
            to: zC.to + FC
          }
        }
        yC = CC.to
      }
    }

    function eC(CC) {
      let {
        closing: FC,
        align: zC = !0,
        units: IC = 1
      } = CC;
      return CC => sC(CC, zC, IC, FC)
    }

    function sC(CC, FC, zC, IC, wC) {
      let cC = CC.textAfter,
        gC = cC.match(/^\s*/)[0].length,
        yC = IC && cC.slice(gC, gC + IC.length) == IC || wC == CC.pos + gC,
        kC = FC ? lC(CC) : null;
      return kC ? yC ? CC.column(kC.from) : CC.column(kC.to) : CC.baseIndent + (yC ? 0 : CC.unit * zC)
    }
    const jC = CC => CC.baseIndent;

    function KC() {
      let {
        except: CC,
        units: FC = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return zC => {
        let IC = CC && CC.test(zC.textAfter);
        return zC.baseIndent + (IC ? 0 : FC * zC.unit)
      }
    }
    const YC = 200;

    function rC() {
      return cC.k.transactionFilter.of((CC => {
        if (!CC.docChanged || !CC.isUserEvent("input.type") && !CC.isUserEvent("input.complete")) return CC;
        let FC = CC.startState.languageDataAt("indentOnInput", CC.startState.selection.main.head);
        if (!FC.length) return CC;
        let zC = CC.newDoc,
          {
            head: IC
          } = CC.newSelection.main,
          wC = zC.lineAt(IC);
        if (IC > wC.from + YC) return CC;
        let cC = zC.sliceString(wC.from, IC);
        if (!FC.some((CC => CC.test(cC)))) return CC;
        let {
          state: gC
        } = CC, yC = -1, kC = [];
        for (let {
            head: GC
          }
          of gC.selection.Tn) {
          let CC = gC.doc.lineAt(GC);
          if (CC.from == yC) continue;
          yC = CC.from;
          let FC = DC(gC, CC.from);
          if (null == FC) continue;
          let zC = /^\s*/.exec(CC.text)[0],
            IC = QC(gC, FC);
          zC != IC && kC.push({
            from: CC.from,
            to: CC.from + zC.length,
            insert: IC
          })
        }
        return kC.length ? [CC, {
          changes: kC,
          sequential: !0
        }] : CC
      }))
    }
    const AC = cC.l.define(),
      oC = new wC.j;

    function CF(CC) {
      let FC = CC.firstChild,
        zC = CC.lastChild;
      return FC && FC.to < zC.from ? {
        from: FC.to,
        to: zC.type.isError ? CC.to : zC.from
      } : null
    }

    function FF(CC, FC, zC) {
      let IC = iC(CC);
      if (IC.length < zC) return null;
      let wC = null;
      for (let cC = IC.resolveStack(zC, 1); cC; cC = cC.next) {
        let gC = cC.node;
        if (gC.to <= zC || gC.from > zC) continue;
        if (wC && gC.from < FC) break;
        let yC = gC.type.prop(oC);
        if (yC && (gC.to < IC.length - 50 || IC.length == CC.doc.length || !zF(gC))) {
          let IC = yC(gC, CC);
          IC && IC.from <= zC && IC.from >= FC && IC.to > zC && (wC = IC)
        }
      }
      return wC
    }

    function zF(CC) {
      let FC = CC.lastChild;
      return FC && FC.to == CC.to && FC.type.isError
    }

    function IF(CC, FC, zC) {
      for (let IC of CC.facet(AC)) {
        let wC = IC(CC, FC, zC);
        if (wC) return wC
      }
      return FF(CC, FC, zC)
    }

    function wF(CC, FC) {
      let zC = FC.mapPos(CC.from, 1),
        IC = FC.mapPos(CC.to, -1);
      return zC >= IC ? void 0 : {
        from: zC,
        to: IC
      }
    }
    const cF = cC.F.define({
        map: wF
      }),
      gF = cC.F.define({
        map: wF
      });

    function yF(CC) {
      let FC = [];
      for (let {
          head: zC
        }
        of CC.state.selection.Tn) FC.some((CC => CC.from <= zC && CC.to >= zC)) || FC.push(CC.lineBlockAt(zC));
      return FC
    }
    const kF = cC.G.define({
      create: () => gC.e.none,
      update(CC, FC) {
        FC.isUserEvent("delete") && FC.changes.iterChangedRanges(((FC, zC) => CC = GF(CC, FC, zC))), CC = CC.map(FC.changes);
        for (let zC of FC.effects)
          if (zC.is(cF) && !pF(CC, zC.value.from, zC.value.to)) {
            let {
              preparePlaceholder: IC
            } = FC.state.facet(tF), wC = IC ? gC.e.replace({
              widget: new SF(IC(FC.state, zC.value))
            }) : UF;
            CC = CC.update({
              add: [wC.range(zC.value.from, zC.value.to)]
            })
          } else zC.is(gF) && (CC = CC.update({
            filter: (CC, FC) => zC.value.from != CC || zC.value.to != FC,
            filterFrom: zC.value.from,
            filterTo: zC.value.to
          }));
        return FC.selection && (CC = GF(CC, FC.selection.main.head)), CC
      },
      provide: CC => gC.m.hw.from(CC),
      toJSON(CC, FC) {
        let zC = [];
        return CC.between(0, FC.doc.length, ((CC, FC) => {
          zC.push(CC, FC)
        })), zC
      },
      fromJSON(CC) {
        if (!Array.isArray(CC) || CC.length % 2) throw new RangeError("Invalid JSON for fold state");
        let FC = [];
        for (let zC = 0; zC < CC.length;) {
          let IC = CC[zC++],
            wC = CC[zC++];
          if ("number" != typeof IC || "number" != typeof wC) throw new RangeError("Invalid JSON for fold state");
          FC.push(UF.range(IC, wC))
        }
        return gC.e.set(FC, !0)
      }
    });

    function GF(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FC,
        IC = !1;
      return CC.between(FC, zC, ((CC, wC) => {
        CC < zC && wC > FC && (IC = !0)
      })), IC ? CC.update({
        filterFrom: FC,
        filterTo: zC,
        filter: (CC, IC) => CC >= zC || IC <= FC
      }) : CC
    }

    function vF(CC, FC, zC) {
      var IC;
      let wC = null;
      return null === (IC = CC.field(kF, !1)) || void 0 === IC || IC.between(FC, zC, ((CC, FC) => {
        (!wC || wC.from > CC) && (wC = {
          from: CC,
          to: FC
        })
      })), wC
    }

    function pF(CC, FC, zC) {
      let IC = !1;
      return CC.between(FC, FC, ((CC, wC) => {
        CC == FC && wC == zC && (IC = !0)
      })), IC
    }

    function nF(CC, FC) {
      return CC.field(kF, !1) ? FC : FC.concat(cC.F.appendConfig.of(JF()))
    }

    function MF(CC, FC) {
      let zC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        IC = CC.state.doc.lineAt(FC.from).number,
        wC = CC.state.doc.lineAt(FC.to).number;
      return gC.m.announce.of(`${CC.state.phrase(zC?"Folded lines":"Unfolded lines")} ${IC} ${CC.state.phrase("to")} ${wC}.`)
    }
    const NF = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: CC => {
          for (let FC of yF(CC)) {
            let zC = IF(CC.state, FC.from, FC.to);
            if (zC) return CC.dispatch({
              effects: nF(CC.state, [cF.of(zC), MF(CC, zC)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: CC => {
          if (!CC.state.field(kF, !1)) return !1;
          let FC = [];
          for (let zC of yF(CC)) {
            let IC = vF(CC.state, zC.from, zC.to);
            IC && FC.push(gF.of(IC), MF(CC, IC, !1))
          }
          return FC.length && CC.dispatch({
            effects: FC
          }), FC.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: CC => {
          let {
            state: FC
          } = CC, zC = [];
          for (let IC = 0; IC < FC.doc.length;) {
            let wC = CC.lineBlockAt(IC),
              cC = IF(FC, wC.from, wC.to);
            cC && zC.push(cF.of(cC)), IC = (cC ? CC.lineBlockAt(cC.to) : wC).to + 1
          }
          return zC.length && CC.dispatch({
            effects: nF(CC.state, zC)
          }), !!zC.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: CC => {
          let FC = CC.state.field(kF, !1);
          if (!FC || !FC.size) return !1;
          let zC = [];
          return FC.between(0, CC.state.doc.length, ((CC, FC) => {
            zC.push(gF.of({
              from: CC,
              to: FC
            }))
          })), CC.dispatch({
            effects: zC
          }), !0
        }
      }],
      iF = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      tF = cC.l.define({
        combine: CC => (0, cC.V)(CC, iF)
      });

    function JF(CC) {
      let FC = [kF, aF];
      return CC && FC.push(tF.of(CC)), FC
    }

    function fF(CC, FC) {
      let {
        state: zC
      } = CC, IC = zC.facet(tF), wC = FC => {
        let zC = CC.lineBlockAt(CC.posAtDOM(FC.target)),
          IC = vF(CC.state, zC.from, zC.to);
        IC && CC.dispatch({
          effects: gF.of(IC)
        }), FC.preventDefault()
      };
      if (IC.placeholderDOM) return IC.placeholderDOM(CC, wC, FC);
      let cC = document.createElement("span");
      return cC.textContent = IC.placeholderText, cC.setAttribute("aria-label", zC.phrase("folded code")), cC.title = zC.phrase("unfold"), cC.className = "cm-foldPlaceholder", cC.onclick = wC, cC
    }
    const UF = gC.e.replace({
      widget: new class extends gC.v {
        toDOM(CC) {
          return fF(CC, null)
        }
      }
    });
    class SF extends gC.v {
      constructor(CC) {
        super(), this.value = CC
      }
      eq(CC) {
        return this.value == CC.value
      }
      toDOM(CC) {
        return fF(CC, this.value)
      }
    }
    const PF = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class WF extends gC.q {
      constructor(CC, FC) {
        super(), this.config = CC, this.open = FC
      }
      eq(CC) {
        return this.config == CC.config && this.open == CC.open
      }
      toDOM(CC) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let FC = document.createElement("span");
        return FC.textContent = this.open ? this.config.openText : this.config.closedText, FC.title = CC.state.phrase(this.open ? "Fold line" : "Unfold line"), FC
      }
    }

    function VF() {
      let CC = {
          ...PF,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        FC = new WF(CC, !0),
        zC = new WF(CC, !1),
        IC = gC.t.fromClass(class {
          constructor(CC) {
            this.from = CC.viewport.from, this.markers = this.buildMarkers(CC)
          }
          update(FC) {
            (FC.docChanged || FC.viewportChanged || FC.startState.facet(OC) != FC.state.facet(OC) || FC.startState.field(kF, !1) != FC.state.field(kF, !1) || iC(FC.startState) != iC(FC.state) || CC.foldingChanged(FC)) && (this.markers = this.buildMarkers(FC.view))
          }
          buildMarkers(CC) {
            let IC = new cC.v;
            for (let wC of CC.viewportLineBlocks) {
              let cC = vF(CC.state, wC.from, wC.to) ? zC : IF(CC.state, wC.from, wC.to) ? FC : null;
              cC && IC.add(wC.from, wC.from, cC)
            }
            return IC.finish()
          }
        }),
        {
          domEventHandlers: wC
        } = CC;
      return [IC, (0, gC.N)({
        class: "cm-foldGutter",
        markers(CC) {
          var FC;
          return (null === (FC = CC.plugin(IC)) || void 0 === FC ? void 0 : FC.markers) || cC.y.empty
        },
        initialSpacer: () => new WF(CC, !1),
        domEventHandlers: {
          ...wC,
          click: (CC, FC, zC) => {
            if (wC.click && wC.click(CC, FC, zC)) return !0;
            let IC = vF(CC.state, FC.from, FC.to);
            if (IC) return CC.dispatch({
              effects: gF.of(IC)
            }), !0;
            let cC = IF(CC.state, FC.from, FC.to);
            return !!cC && (CC.dispatch({
              effects: cF.of(cC)
            }), !0)
          }
        }
      }), JF()]
    }
    const aF = gC.m.baseTheme({
      ".cm-foldPlaceholder": {
        backgroundColor: "#eee",
        border: "1px solid #ddd",
        color: "#888",
        borderRadius: ".2em",
        margin: "0 1px",
        padding: "0 1px",
        cursor: "pointer"
      },
      ".cm-foldGutter span": {
        padding: "0 1px",
        cursor: "pointer"
      }
    });
    class HF {
      constructor(CC, FC) {
        let zC;

        function IC(CC) {
          let FC = kC.c.newName();
          return (zC || (zC = Object.create(null)))["." + FC] = CC, FC
        }
        this.specs = CC;
        const wC = "string" == typeof FC.all ? FC.all : FC.all ? IC(FC.all) : void 0,
          cC = FC.scope;
        this.scope = cC instanceof nC ? CC => CC.prop(GC) == cC.data : cC ? CC => CC == cC : void 0, this.style = (0, yC.h)(CC.map((CC => ({
          tag: CC.tag,
          class: CC.class || IC(Object.assign({}, CC, {
            tag: null
          }))
        }))), {
          all: wC
        }).style, this.module = zC ? new kC.c(zC) : null, this.themeType = FC.themeType
      }
      static define(CC, FC) {
        return new HF(CC, FC || {})
      }
    }
    const RF = cC.l.define(),
      OF = cC.l.define({
        combine: CC => CC.length ? [CC[0]] : null
      });

    function bF(CC) {
      let FC = CC.facet(RF);
      return FC.length ? FC : CC.facet(OF)
    }

    function xF(CC, FC) {
      let zC, IC = [EF];
      return CC instanceof HF && (CC.module && IC.push(gC.m.styleModule.of(CC.module)), zC = CC.themeType), (null === FC || void 0 === FC ? void 0 : FC.fallback) ? IC.push(OF.of(CC)) : zC ? IC.push(RF.computeN([gC.m.darkTheme], (FC => FC.facet(gC.m.darkTheme) == ("dark" == zC) ? [CC] : []))) : IC.push(RF.of(CC)), IC
    }
    class ZF {
      constructor(CC) {
        this.markCache = Object.create(null), this.tree = iC(CC.state), this.hw = this.buildDeco(CC, bF(CC.state)), this.decoratedTo = CC.viewport.to
      }
      update(CC) {
        let FC = iC(CC.state),
          zC = bF(CC.state),
          IC = zC != bF(CC.startState),
          {
            viewport: wC
          } = CC.view,
          cC = CC.changes.mapPos(this.decoratedTo, 1);
        FC.length < wC.to && !IC && FC.type == this.tree.type && cC >= wC.to ? (this.hw = this.hw.map(CC.changes), this.decoratedTo = cC) : (FC != this.tree || CC.viewportChanged || IC) && (this.tree = FC, this.hw = this.buildDeco(CC.view, zC), this.decoratedTo = wC.to)
      }
      buildDeco(CC, FC) {
        if (!FC || !this.tree.length) return gC.e.none;
        let zC = new cC.v;
        for (let {
            from: IC,
            to: wC
          }
          of CC.zzC)(0, yC.d)(this.tree, FC, ((CC, FC, IC) => {
          zC.add(CC, FC, this.markCache[IC] || (this.markCache[IC] = gC.e.mark({
            class: IC
          })))
        }), IC, wC);
        return zC.finish()
      }
    }
    const EF = cC.r.high(gC.t.fromClass(ZF, {
        hw: CC => CC.hw
      })),
      QF = HF.define([{
        tag: yC.j.meta,
        color: "#404740"
      }, {
        tag: yC.j.link,
        textDecoration: "underline"
      }, {
        tag: yC.j.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: yC.j.emphasis,
        fontStyle: "italic"
      }, {
        tag: yC.j.strong,
        fontWeight: "bold"
      }, {
        tag: yC.j.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: yC.j.keyword,
        color: "#708"
      }, {
        tag: [yC.j.atom, yC.j.bool, yC.j.url, yC.j.contentSeparator, yC.j.labelName],
        color: "#219"
      }, {
        tag: [yC.j.literal, yC.j.inserted],
        color: "#164"
      }, {
        tag: [yC.j.string, yC.j.deleted],
        color: "#a11"
      }, {
        tag: [yC.j.regexp, yC.j.escape, yC.j.special(yC.j.string)],
        color: "#e40"
      }, {
        tag: yC.j.definition(yC.j.variableName),
        color: "#00f"
      }, {
        tag: yC.j.local(yC.j.variableName),
        color: "#30a"
      }, {
        tag: [yC.j.typeName, yC.j.namespace],
        color: "#085"
      }, {
        tag: yC.j.className,
        color: "#167"
      }, {
        tag: [yC.j.special(yC.j.variableName), yC.j.macroName],
        color: "#256"
      }, {
        tag: yC.j.definition(yC.j.propertyName),
        color: "#00c"
      }, {
        tag: yC.j.comment,
        color: "#940"
      }, {
        tag: yC.j.invalid,
        color: "#f00"
      }]),
      DF = gC.m.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      uF = 1e4,
      qF = "()[]{}",
      dF = cC.l.define({
        combine: CC => (0, cC.V)(CC, {
          afterCursor: !0,
          brackets: qF,
          maxScanDistance: uF,
          renderMatch: BF
        })
      }),
      hF = gC.e.mark({
        class: "cm-matchingBracket"
      }),
      TF = gC.e.mark({
        class: "cm-nonmatchingBracket"
      });

    function BF(CC) {
      let FC = [],
        zC = CC.matched ? hF : TF;
      return FC.push(zC.range(CC.start.from, CC.start.to)), CC.end && FC.push(zC.range(CC.end.from, CC.end.to)), FC
    }

    function XF(CC) {
      let FC = [],
        zC = CC.facet(dF);
      for (let IC of CC.selection.Tn) {
        if (!IC.empty) continue;
        let wC = jF(CC, IC.head, -1, zC) || IC.head > 0 && jF(CC, IC.head - 1, 1, zC) || zC.afterCursor && (jF(CC, IC.head, 1, zC) || IC.head < CC.doc.length && jF(CC, IC.head + 1, -1, zC));
        wC && (FC = FC.concat(zC.renderMatch(wC, CC)))
      }
      return gC.e.set(FC, !0)
    }
    const mF = [gC.t.fromClass(class {
      constructor(CC) {
        this.paused = !1, this.hw = XF(CC.state)
      }
      update(CC) {
        (CC.docChanged || CC.selectionSet || this.paused) && (CC.view.composing ? (this.hw = this.hw.map(CC.changes), this.paused = !0) : (this.hw = XF(CC.state), this.paused = !1))
      }
    }, {
      hw: CC => CC.hw
    }), DF];

    function LF() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [dF.of(CC), mF]
    }
    const lF = new wC.j;

    function eF(CC, FC, zC) {
      let IC = CC.prop(FC < 0 ? wC.j.openedBy : wC.j.closedBy);
      if (IC) return IC;
      if (1 == CC.name.length) {
        let IC = zC.indexOf(CC.name);
        if (IC > -1 && IC % 2 == (FC < 0 ? 1 : 0)) return [zC[IC + FC]]
      }
      return null
    }

    function sF(CC) {
      let FC = CC.type.prop(lF);
      return FC ? FC(CC.node) : CC
    }

    function jF(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        wC = IC.maxScanDistance || uF,
        cC = IC.brackets || qF,
        gC = iC(CC),
        yC = gC.resolveInner(FC, zC);
      for (let kC = yC; kC; kC = kC.parent) {
        let IC = eF(kC.type, zC, cC);
        if (IC && kC.from < kC.to) {
          let wC = sF(kC);
          if (wC && (zC > 0 ? FC >= wC.from && FC < wC.to : FC > wC.from && FC <= wC.to)) return KF(CC, FC, zC, kC, wC, IC, cC)
        }
      }
      return YF(CC, FC, zC, gC, yC.type, wC, cC)
    }

    function KF(CC, FC, zC, IC, wC, cC, gC) {
      let yC = IC.parent,
        kC = {
          from: wC.from,
          to: wC.to
        },
        GC = 0,
        vC = null === yC || void 0 === yC ? void 0 : yC.cursor();
      if (vC && (zC < 0 ? vC.childBefore(IC.from) : vC.childAfter(IC.to)))
        do {
          if (zC < 0 ? vC.to <= IC.from : vC.from >= IC.to) {
            if (0 == GC && cC.indexOf(vC.type.name) > -1 && vC.from < vC.to) {
              let CC = sF(vC);
              return {
                start: kC,
                end: CC ? {
                  from: CC.from,
                  to: CC.to
                } : void 0,
                matched: !0
              }
            }
            if (eF(vC.type, zC, gC)) GC++;
            else if (eF(vC.type, -zC, gC)) {
              if (0 == GC) {
                let CC = sF(vC);
                return {
                  start: kC,
                  end: CC && CC.from < CC.to ? {
                    from: CC.from,
                    to: CC.to
                  } : void 0,
                  matched: !1
                }
              }
              GC--
            }
          }
        } while (zC < 0 ? vC.prevSibling() : vC.nextSibling());
      return {
        start: kC,
        matched: !1
      }
    }

    function YF(CC, FC, zC, IC, wC, cC, gC) {
      if (zC < 0 ? !FC : FC == CC.doc.length) return null;
      let yC = zC < 0 ? CC.sliceDoc(FC - 1, FC) : CC.sliceDoc(FC, FC + 1),
        kC = gC.indexOf(yC);
      if (kC < 0 || kC % 2 == 0 != zC > 0) return null;
      let GC = {
          from: zC < 0 ? FC - 1 : FC,
          to: zC > 0 ? FC + 1 : FC
        },
        vC = CC.doc.iterRange(FC, zC > 0 ? CC.doc.length : 0),
        pC = 0;
      for (let nC = 0; !vC.next().done && nC <= cC;) {
        let CC = vC.value;
        zC < 0 && (nC += CC.length);
        let cC = FC + nC * zC;
        for (let FC = zC > 0 ? 0 : CC.length - 1, yC = zC > 0 ? CC.length : -1; FC != yC; FC += zC) {
          let yC = gC.indexOf(CC[FC]);
          if (!(yC < 0 || IC.resolveInner(cC + FC, 1).type != wC))
            if (yC % 2 == 0 == zC > 0) pC++;
            else {
              if (1 == pC) return {
                start: GC,
                end: {
                  from: cC + FC,
                  to: cC + FC + 1
                },
                matched: yC >> 1 == kC >> 1
              };
              pC--
            }
        }
        zC > 0 && (nC += CC.length)
      }
      return vC.done ? {
        start: GC,
        matched: !1
      } : null
    }
    const rF = Object.create(null),
      AF = [wC.p.none],
      oF = [],
      Cz = Object.create(null),
      Fz = Object.create(null);
    for (let [wz, cz] of [
        ["variable", "variableName"],
        ["variable-2", "variableName.special"],
        ["string-2", "string.special"],
        ["def", "variableName.definition"],
        ["tag", "tagName"],
        ["attribute", "attributeName"],
        ["type", "typeName"],
        ["builtin", "variableName.standard"],
        ["qualifier", "modifier"],
        ["error", "invalid"],
        ["header", "heading"],
        ["property", "propertyName"]
      ]) Fz[wz] = Iz(rF, cz);

    function zz(CC, FC) {
      oF.indexOf(CC) > -1 || (oF.push(CC), console.warn(FC))
    }

    function Iz(CC, FC) {
      let zC = [];
      for (let wC of FC.split(" ")) {
        let FC = [];
        for (let zC of wC.split(".")) {
          let IC = CC[zC] || yC.j[zC];
          IC ? "function" == typeof IC ? FC.length ? FC = FC.map(IC) : zz(zC, `Modifier ${zC} used at start of tag`) : FC.length ? zz(zC, `Tag ${zC} used as modifier`) : FC = Array.isArray(IC) ? IC : [IC] : zz(zC, `Unknown highlighting tag ${zC}`)
        }
        for (let CC of FC) zC.push(CC)
      }
      if (!zC.length) return 0;
      let IC = FC.replace(/ /g, "_"),
        cC = IC + " " + zC.map((CC => CC.id)),
        gC = Cz[cC];
      if (gC) return gC.id;
      let kC = Cz[cC] = wC.p.define({
        id: AF.length,
        name: IC,
        props: [(0, yC.f)({
          [IC]: zC
        })]
      });
      return AF.push(kC), kC.id
    }
    gC.i.RTL, gC.i.LTR
  },
  55407: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => SC,
      g: () => HC
    });
    var IC = zC(55349),
      wC = zC(55340),
      cC = zC(55365);
    class gC {
      constructor(CC, FC, zC) {
        this.from = CC, this.to = FC, this.diagnostic = zC
      }
    }
    class yC {
      constructor(CC, FC, zC) {
        this.diagnostics = CC, this.panel = FC, this.selected = zC
      }
      static init(CC, FC, zC) {
        let cC = zC.facet(VC).markerFilter;
        cC && (CC = cC(CC, zC));
        let gC = CC.slice().sort(((CC, FC) => CC.from - FC.from || CC.to - FC.to)),
          GC = new wC.v,
          vC = [],
          pC = 0,
          nC = zC.doc.iter(),
          MC = 0,
          NC = zC.doc.length;
        for (let wC = 0;;) {
          let CC, FC, zC = wC == gC.length ? null : gC[wC];
          if (!zC && !vC.length) break;
          if (vC.length) CC = pC, FC = vC.reduce(((CC, FC) => Math.min(CC, FC.to)), zC && zC.from > CC ? zC.from : 1e8);
          else {
            if (CC = zC.from, CC > NC) break;
            FC = zC.to, vC.push(zC), wC++
          }
          for (; wC < gC.length;) {
            let zC = gC[wC];
            if (zC.from != CC || !(zC.to > zC.from || zC.to == CC)) {
              FC = Math.min(zC.from, FC);
              break
            }
            vC.push(zC), wC++, FC = Math.min(zC.to, FC)
          }
          FC = Math.min(FC, NC);
          let cC = !1;
          if (vC.some((zC => zC.from == CC && (zC.to == FC || FC == NC))) && (cC = CC == FC, !cC && FC - CC < 10)) {
            let zC = CC - (MC + nC.value.length);
            zC > 0 && (nC.next(zC), MC = CC);
            for (let IC = CC;;) {
              if (IC >= FC) {
                cC = !0;
                break
              }
              if (!nC.lineBreak && MC + nC.value.length > IC) break;
              IC = MC + nC.value.length, MC += nC.value.length, nC.next()
            }
          }
          let yC = qC(vC);
          if (cC) GC.add(CC, CC, IC.e.widget({
            widget: new bC(yC),
            diagnostics: vC.slice()
          }));
          else {
            let zC = vC.reduce(((CC, FC) => FC.markClass ? CC + " " + FC.markClass : CC), "");
            GC.add(CC, FC, IC.e.mark({
              class: "cm-lintRange cm-lintRange-" + yC + zC,
              diagnostics: vC.slice(),
              inclusiveEnd: vC.some((CC => CC.to > FC))
            }))
          }
          if (pC = FC, pC == NC) break;
          for (let IC = 0; IC < vC.length; IC++) vC[IC].to <= pC && vC.splice(IC--, 1)
        }
        let iC = GC.finish();
        return new yC(iC, FC, kC(iC))
      }
    }

    function kC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        IC = null;
      return CC.between(zC, 1e9, ((CC, zC, wC) => {
        let {
          spec: cC
        } = wC;
        if (!(FC && cC.diagnostics.indexOf(FC) < 0))
          if (IC) {
            if (cC.diagnostics.indexOf(IC.diagnostic) < 0) return !1;
            IC = new gC(IC.from, zC, IC.diagnostic)
          } else IC = new gC(CC, zC, FC || cC.diagnostics[0])
      })), IC
    }

    function GC(CC, FC) {
      let zC = FC.pos,
        IC = FC.end || zC,
        wC = CC.state.facet(VC).hideOn(CC, zC, IC);
      if (null != wC) return wC;
      let cC = CC.startState.doc.lineAt(FC.pos);
      return !(!CC.effects.some((CC => CC.is(nC))) && !CC.changes.touchesRange(cC.from, Math.max(cC.to, IC)))
    }

    function vC(CC, FC) {
      return CC.field(iC, !1) ? FC : FC.concat(wC.F.appendConfig.of(dC))
    }

    function pC(CC, FC) {
      return {
        effects: vC(CC, [nC.of(FC)])
      }
    }
    const nC = wC.F.define(),
      MC = wC.F.define(),
      NC = wC.F.define(),
      iC = wC.G.define({
        create: () => new yC(IC.e.none, null, null),
        update(CC, FC) {
          if (FC.docChanged && CC.diagnostics.size) {
            let zC = CC.diagnostics.map(FC.changes),
              IC = null,
              wC = CC.panel;
            if (CC.selected) {
              let wC = FC.changes.mapPos(CC.selected.from, 1);
              IC = kC(zC, CC.selected.diagnostic, wC) || kC(zC, null, wC)
            }!zC.size && wC && FC.state.facet(VC).autoPanel && (wC = null), CC = new yC(zC, wC, IC)
          }
          for (let zC of FC.effects)
            if (zC.is(nC)) {
              let IC = FC.state.facet(VC).autoPanel ? zC.value.length ? ZC.open : null : CC.panel;
              CC = yC.init(zC.value, IC, FC.state)
            } else zC.is(MC) ? CC = new yC(CC.diagnostics, zC.value ? ZC.open : null, CC.selected) : zC.is(NC) && (CC = new yC(CC.diagnostics, CC.panel, zC.value));
          return CC
        },
        provide: CC => [IC.qb.from(CC, (CC => CC.panel)), IC.m.hw.from(CC, (CC => CC.diagnostics))]
      });
    const tC = IC.e.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function JC(CC, FC, zC) {
      let IC, {
          diagnostics: wC
        } = CC.state.field(iC),
        cC = -1,
        gC = -1;
      wC.between(FC - (zC < 0 ? 1 : 0), FC + (zC > 0 ? 1 : 0), ((CC, wC, yC) => {
        let {
          spec: kC
        } = yC;
        if (FC >= CC && FC <= wC && (CC == wC || (FC > CC || zC > 0) && (FC < wC || zC < 0))) return IC = kC.diagnostics, cC = CC, gC = wC, !1
      }));
      let yC = CC.state.facet(VC).tooltipFilter;
      return IC && yC && (IC = yC(IC, CC.state)), IC ? {
        pos: cC,
        end: gC,
        above: CC.state.doc.lineAt(cC).to < gC,
        create: () => ({
          dom: fC(CC, IC)
        })
      } : null
    }

    function fC(CC, FC) {
      return (0, cC.d)("ul", {
        class: "cm-tooltip-lint"
      }, FC.map((FC => OC(CC, FC, !1))))
    }
    const UC = CC => {
        let FC = CC.state.field(iC, !1);
        return !(!FC || !FC.panel) && (CC.dispatch({
          effects: MC.of(!1)
        }), !0)
      },
      SC = [{
        key: "Mod-Shift-m",
        run: CC => {
          let FC = CC.state.field(iC, !1);
          FC && FC.panel || CC.dispatch({
            effects: vC(CC.state, [MC.of(!0)])
          });
          let zC = (0, IC.H)(CC, ZC.open);
          return zC && zC.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: CC => {
          let FC = CC.state.field(iC, !1);
          if (!FC) return !1;
          let zC = CC.state.selection.main,
            IC = kC(FC.diagnostics, null, zC.to + 1);
          return !(!IC && (IC = kC(FC.diagnostics, null, 0), !IC || IC.from == zC.from && IC.to == zC.to)) && (CC.dispatch({
            selection: {
              anchor: IC.from,
              head: IC.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      PC = IC.t.fromClass(class {
        constructor(CC) {
          this.view = CC, this.timeout = -1, this.set = !0;
          let {
            delay: FC
          } = CC.state.facet(VC);
          this.lintTime = Date.now() + FC, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, FC)
        }
        run() {
          clearTimeout(this.timeout);
          let CC = Date.now();
          if (CC < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - CC);
          else {
            this.set = !1;
            let {
              state: CC
            } = this.view, {
              sources: FC
            } = CC.facet(VC);
            FC.length && WC(FC.map((CC => Promise.resolve(CC(this.view)))), (FC => {
              this.view.state.doc == CC.doc && this.view.dispatch(pC(this.view.state, FC.reduce(((CC, FC) => CC.concat(FC)))))
            }), (CC => {
              (0, IC.db)(this.view.state, CC)
            }))
          }
        }
        update(CC) {
          let FC = CC.state.facet(VC);
          (CC.docChanged || FC != CC.startState.facet(VC) || FC.needsRefresh && FC.needsRefresh(CC)) && (this.lintTime = Date.now() + FC.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, FC.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });

    function WC(CC, FC, zC) {
      let IC = [],
        wC = -1;
      for (let cC of CC) cC.then((zC => {
        IC.push(zC), clearTimeout(wC), IC.length == CC.length ? FC(IC) : wC = setTimeout((() => FC(IC)), 200)
      }), zC)
    }
    const VC = wC.l.define({
      combine: CC => ({
        sources: CC.map((CC => CC.source)).filter((CC => null != CC)),
        ...(0, wC.V)(CC.map((CC => CC.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: aC,
          tooltipFilter: aC,
          needsRefresh: (CC, FC) => CC ? FC ? zC => CC(zC) || FC(zC) : CC : FC,
          hideOn: (CC, FC) => CC ? FC ? (zC, IC, wC) => CC(zC, IC, wC) || FC(zC, IC, wC) : CC : FC,
          autoPanel: (CC, FC) => CC || FC
        })
      })
    });

    function aC(CC, FC) {
      return CC ? FC ? (zC, IC) => FC(CC(zC, IC), IC) : CC : FC
    }

    function HC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [VC.of({
        source: CC,
        config: FC
      }), PC, dC]
    }

    function RC(CC) {
      let FC = [];
      if (CC) CC: for (let {
          name: zC
        }
        of CC) {
        for (let CC = 0; CC < zC.length; CC++) {
          let IC = zC[CC];
          if (/[a-zA-Z]/.test(IC) && !FC.some((CC => CC.toLowerCase() == IC.toLowerCase()))) {
            FC.push(IC);
            continue CC
          }
        }
        FC.push("")
      }
      return FC
    }

    function OC(CC, FC, zC) {
      var IC;
      let wC = zC ? RC(FC.actions) : [];
      return (0, cC.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + FC.severity
      }, (0, cC.d)("span", {
        class: "cm-diagnosticText"
      }, FC.renderMessage ? FC.renderMessage(CC) : FC.message), null === (IC = FC.actions) || void 0 === IC ? void 0 : IC.map(((zC, IC) => {
        let gC = !1,
          yC = IC => {
            if (IC.preventDefault(), gC) return;
            gC = !0;
            let wC = kC(CC.state.field(iC).diagnostics, FC);
            wC && zC.apply(CC, wC.from, wC.to)
          },
          {
            name: GC
          } = zC,
          vC = wC[IC] ? GC.indexOf(wC[IC]) : -1,
          pC = vC < 0 ? GC : [GC.slice(0, vC), (0, cC.d)("u", GC.slice(vC, vC + 1)), GC.slice(vC + 1)],
          nC = zC.markClass ? " " + zC.markClass : "";
        return (0, cC.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + nC,
          onclick: yC,
          onmousedown: yC,
          "aria-label": ` Action: ${GC}${vC<0?"":` (access key "${wC[IC]})"`}.`
        }, pC)
      })), FC.source && (0, cC.d)("div", {
        class: "cm-diagnosticSource"
      }, FC.source))
    }
    class bC extends IC.v {
      constructor(CC) {
        super(), this.sev = CC
      }
      eq(CC) {
        return CC.sev == this.sev
      }
      toDOM() {
        return (0, cC.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class xC {
      constructor(CC, FC) {
        this.diagnostic = FC, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = OC(CC, FC, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class ZC {
      constructor(CC) {
        this.view = CC, this.items = [];
        this.list = (0, cC.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: FC => {
            if (!(FC.ctrlKey || FC.altKey || FC.metaKey)) {
              if (27 == FC.keyCode) UC(this.view), this.view.focus();
              else if (38 == FC.keyCode || 33 == FC.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == FC.keyCode || 34 == FC.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == FC.keyCode) this.moveSelection(0);
              else if (35 == FC.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == FC.keyCode) this.view.focus();
              else {
                if (!(FC.keyCode >= 65 && FC.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: zC
                  } = this.items[this.selectedIndex], IC = RC(zC.actions);
                  for (let wC = 0; wC < IC.length; wC++)
                    if (IC[wC].toUpperCase().charCodeAt(0) == FC.keyCode) {
                      let FC = kC(this.view.state.field(iC).diagnostics, zC);
                      FC && zC.actions[wC].apply(CC, FC.from, FC.to)
                    }
                }
              }
              FC.preventDefault()
            }
          },
          onclick: CC => {
            for (let FC = 0; FC < this.items.length; FC++) this.items[FC].dom.contains(CC.target) && this.moveSelection(FC)
          }
        }), this.dom = (0, cC.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, cC.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => UC(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let CC = this.view.state.field(iC).selected;
        if (!CC) return -1;
        for (let FC = 0; FC < this.items.length; FC++)
          if (this.items[FC].diagnostic == CC.diagnostic) return FC;
        return -1
      }
      update() {
        let {
          diagnostics: CC,
          selected: FC
        } = this.view.state.field(iC), zC = 0, IC = !1, wC = null, cC = new Set;
        for (CC.between(0, this.view.state.doc.length, ((CC, gC, yC) => {
            let {
              spec: kC
            } = yC;
            for (let GC of kC.diagnostics) {
              if (cC.has(GC)) continue;
              cC.add(GC);
              let CC, gC = -1;
              for (let FC = zC; FC < this.items.length; FC++)
                if (this.items[FC].diagnostic == GC) {
                  gC = FC;
                  break
                } gC < 0 ? (CC = new xC(this.view, GC), this.items.splice(zC, 0, CC), IC = !0) : (CC = this.items[gC], gC > zC && (this.items.splice(zC, gC - zC), IC = !0)), FC && CC.diagnostic == FC.diagnostic ? CC.dom.hasAttribute("aria-selected") || (CC.dom.setAttribute("aria-selected", "true"), wC = CC) : CC.dom.hasAttribute("aria-selected") && CC.dom.removeAttribute("aria-selected"), zC++
            }
          })); zC < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) IC = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new xC(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), IC = !0), wC ? (this.list.setAttribute("aria-activedescendant", wC.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: wC.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: CC => {
            let {
              sel: FC,
              panel: zC
            } = CC, IC = zC.height / this.list.offsetHeight;
            FC.top < zC.top ? this.list.scrollTop -= (zC.top - FC.top) / IC : FC.bottom > zC.bottom && (this.list.scrollTop += (FC.bottom - zC.bottom) / IC)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), IC && this.sync()
      }
      sync() {
        let CC = this.list.firstChild;

        function FC() {
          let FC = CC;
          CC = FC.nextSibling, FC.remove()
        }
        for (let zC of this.items)
          if (zC.dom.parentNode == this.list) {
            for (; CC != zC.dom;) FC();
            CC = zC.dom.nextSibling
          } else this.list.insertBefore(zC.dom, CC);
        for (; CC;) FC()
      }
      moveSelection(CC) {
        if (this.selectedIndex < 0) return;
        let FC = kC(this.view.state.field(iC).diagnostics, this.items[CC].diagnostic);
        FC && this.view.dispatch({
          selection: {
            anchor: FC.from,
            head: FC.to
          },
          scrollIntoView: !0,
          effects: NC.of(FC)
        })
      }
      static open(CC) {
        return new ZC(CC)
      }
    }

    function EC(CC) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(CC)}</svg>')`
    }

    function QC(CC) {
      return EC(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${CC}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const DC = IC.m.baseTheme({
      ".cm-diagnostic": {
        padding: "3px 6px 3px 8px",
        marginLeft: "-1px",
        display: "block",
        whiteSpace: "pre-wrap"
      },
      ".cm-diagnostic-error": {
        borderLeft: "5px solid #d11"
      },
      ".cm-diagnostic-warning": {
        borderLeft: "5px solid orange"
      },
      ".cm-diagnostic-info": {
        borderLeft: "5px solid #999"
      },
      ".cm-diagnostic-hint": {
        borderLeft: "5px solid #66d"
      },
      ".cm-diagnosticAction": {
        font: "inherit",
        border: "none",
        padding: "2px 4px",
        backgroundColor: "#444",
        color: "white",
        borderRadius: "3px",
        marginLeft: "8px",
        cursor: "pointer"
      },
      ".cm-diagnosticSource": {
        fontSize: "70%",
        opacity: .7
      },
      ".cm-lintRange": {
        backgroundPosition: "left bottom",
        backgroundRepeat: "repeat-x",
        paddingBottom: "0.7px"
      },
      ".cm-lintRange-error": {
        backgroundImage: QC("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: QC("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: QC("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: QC("#66d")
      },
      ".cm-lintRange-active": {
        backgroundColor: "#ffdd9980"
      },
      ".cm-tooltip-lint": {
        padding: 0,
        margin: 0
      },
      ".cm-lintPoint": {
        position: "relative",
        "&:after": {
          content: '""',
          position: "absolute",
          bottom: 0,
          left: "-2px",
          borderLeft: "3px solid transparent",
          borderRight: "3px solid transparent",
          borderBottom: "4px solid #d11"
        }
      },
      ".cm-lintPoint-warning": {
        "&:after": {
          borderBottomColor: "orange"
        }
      },
      ".cm-lintPoint-info": {
        "&:after": {
          borderBottomColor: "#999"
        }
      },
      ".cm-lintPoint-hint": {
        "&:after": {
          borderBottomColor: "#66d"
        }
      },
      ".cm-panel.cm-panel-lint": {
        position: "relative",
        "& ul": {
          maxHeight: "100px",
          overflowY: "auto",
          "& [aria-selected]": {
            backgroundColor: "#ddd",
            "& u": {
              textDecoration: "underline"
            }
          },
          "&:focus [aria-selected]": {
            background_fallback: "#bdf",
            backgroundColor: "Highlight",
            color_fallback: "white",
            color: "HighlightText"
          },
          "& u": {
            textDecoration: "none"
          },
          padding: 0,
          margin: 0
        },
        "& [name=close]": {
          position: "absolute",
          top: "0",
          right: "2px",
          background: "inherit",
          border: "none",
          font: "inherit",
          padding: 0,
          margin: 0
        }
      },
      "&dark .cm-lintRange-active": {
        backgroundColor: "#86714a80"
      },
      "&dark .cm-panel.cm-panel-lint ul": {
        "& [aria-selected]": {
          backgroundColor: "#2e343e"
        }
      }
    });

    function uC(CC) {
      return "error" == CC ? 4 : "warning" == CC ? 3 : "info" == CC ? 2 : 1
    }

    function qC(CC) {
      let FC = "hint",
        zC = 1;
      for (let IC of CC) {
        let CC = uC(IC.severity);
        CC > zC && (zC = CC, FC = IC.severity)
      }
      return FC
    }
    IC.q;
    const dC = [iC, IC.m.hw.compute([iC], (CC => {
      let {
        selected: FC,
        panel: zC
      } = CC.field(iC);
      return FC && zC && FC.from != FC.to ? IC.e.set([tC.range(FC.from, FC.to)]) : IC.e.none
    })), (0, IC.Y)(JC, {
      hideOn: GC
    }), DC]
  },
  55400: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wF,
      g: () => fC,
      j: () => cF
    });
    var IC = zC(55349),
      wC = zC(55340),
      cC = zC(55365);
    const gC = "function" == typeof String.prototype.normalize ? CC => CC.normalize("NFKD") : CC => CC;
    class yC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC.length,
          wC = arguments.length > 4 ? arguments[4] : void 0,
          cC = arguments.length > 5 ? arguments[5] : void 0;
        this.test = cC, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = CC.iterRange(zC, IC), this.bufferStart = zC, this.normalize = wC ? CC => wC(gC(CC)) : gC, this.query = this.normalize(FC)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, wC.Q)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let CC = this.peek();
          if (CC < 0) return this.done = !0, this;
          let FC = (0, wC.gb)(CC),
            zC = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, wC.R)(CC);
          let IC = this.normalize(FC);
          if (IC.length)
            for (let wC = 0, cC = zC;; wC++) {
              let CC = IC.charCodeAt(wC),
                gC = this.match(CC, cC, this.bufferPos + this.bufferStart);
              if (wC == IC.length - 1) {
                if (gC) return this.value = gC, this;
                break
              }
              cC == zC && wC < FC.length && FC.charCodeAt(wC) == CC && cC++
            }
        }
      }
      match(CC, FC, zC) {
        let IC = null;
        for (let wC = 0; wC < this.matches.length; wC += 2) {
          let FC = this.matches[wC],
            cC = !1;
          this.query.charCodeAt(FC) == CC && (FC == this.query.length - 1 ? IC = {
            from: this.matches[wC + 1],
            to: zC
          } : (this.matches[wC]++, cC = !0)), cC || (this.matches.splice(wC, 2), wC -= 2)
        }
        return this.query.charCodeAt(0) == CC && (1 == this.query.length ? IC = {
          from: FC,
          to: zC
        } : this.matches.push(1, FC)), IC && this.test && !this.test(IC.from, IC.to, this.buffer, this.bufferStart) && (IC = null), IC
      }
    }
    "undefined" != typeof Symbol && (yC.prototype[Symbol.iterator] = function() {
      return this
    });
    const kC = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      GC = "gm" + (null == /x/.unicode ? "" : "u");
    class vC {
      constructor(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CC.length;
        if (this.text = CC, this.to = wC, this.curLine = "", this.done = !1, this.value = kC, /\\[sWDnr]|\n|\r|\[\^/.test(FC)) return new MC(CC, FC, zC, IC, wC);
        this.re = new RegExp(FC, GC + ((null === zC || void 0 === zC ? void 0 : zC.ignoreCase) ? "i" : "")), this.test = null === zC || void 0 === zC ? void 0 : zC.test, this.iter = CC.iter();
        let cC = CC.lineAt(IC);
        this.curLineStart = cC.from, this.matchPos = iC(CC, IC), this.getLine(this.curLineStart)
      }
      getLine(CC) {
        this.iter.next(CC), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let CC = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = CC;
          let FC = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (FC) {
            let zC = this.curLineStart + FC.index,
              IC = zC + FC[0].length;
            if (this.matchPos = iC(this.text, IC + (zC == IC ? 1 : 0)), zC == this.curLineStart + this.curLine.length && this.nextLine(), (zC < IC || zC > this.value.to) && (!this.test || this.test(zC, IC, FC))) return this.value = {
              from: zC,
              to: IC,
              match: FC
            }, this;
            CC = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), CC = 0
          }
        }
      }
    }
    const pC = new WeakMap;
    class nC {
      constructor(CC, FC) {
        this.from = CC, this.text = FC
      }
      get to() {
        return this.from + this.text.length
      }
      static get(CC, FC, zC) {
        let IC = pC.get(CC);
        if (!IC || IC.from >= zC || IC.to <= FC) {
          let IC = new nC(FC, CC.sliceString(FC, zC));
          return pC.set(CC, IC), IC
        }
        if (IC.from == FC && IC.to == zC) return IC;
        let {
          text: wC,
          from: cC
        } = IC;
        return cC > FC && (wC = CC.sliceString(FC, cC) + wC, cC = FC), IC.to < zC && (wC += CC.sliceString(IC.to, zC)), pC.set(CC, new nC(cC, wC)), new nC(FC, wC.slice(FC - cC, zC - cC))
      }
    }
    class MC {
      constructor(CC, FC, zC, IC, wC) {
        this.text = CC, this.to = wC, this.done = !1, this.value = kC, this.matchPos = iC(CC, IC), this.re = new RegExp(FC, GC + ((null === zC || void 0 === zC ? void 0 : zC.ignoreCase) ? "i" : "")), this.test = null === zC || void 0 === zC ? void 0 : zC.test, this.flat = nC.get(CC, IC, this.chunkEnd(IC + 5e3))
      }
      chunkEnd(CC) {
        return CC >= this.to ? this.to : this.text.lineAt(CC).to
      }
      next() {
        for (;;) {
          let CC = this.re.lastIndex = this.matchPos - this.flat.from,
            FC = this.re.exec(this.flat.text);
          if (FC && !FC[0] && FC.index == CC && (this.re.lastIndex = CC + 1, FC = this.re.exec(this.flat.text)), FC) {
            let CC = this.flat.from + FC.index,
              zC = CC + FC[0].length;
            if ((this.flat.to >= this.to || FC.index + FC[0].length <= this.flat.text.length - 10) && (!this.test || this.test(CC, zC, FC))) return this.value = {
              from: CC,
              to: zC,
              match: FC
            }, this.matchPos = iC(this.text, zC + (CC == zC ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = nC.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function NC(CC) {
      try {
        return new RegExp(CC, GC), !0
      } catch (FC) {
        return !1
      }
    }

    function iC(CC, FC) {
      if (FC >= CC.length) return FC;
      let zC, IC = CC.lineAt(FC);
      for (; FC < IC.to && (zC = IC.text.charCodeAt(FC - IC.from)) >= 56320 && zC < 57344;) FC++;
      return FC
    }
    "undefined" != typeof Symbol && (vC.prototype[Symbol.iterator] = MC.prototype[Symbol.iterator] = function() {
      return this
    });
    const tC = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      JC = wC.l.define({
        combine: CC => (0, wC.V)(CC, tC, {
          highlightWordAroundCursor: (CC, FC) => CC || FC,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function fC(CC) {
      let FC = [aC, VC];
      return CC && FC.push(JC.of(CC)), FC
    }
    const UC = IC.e.mark({
        class: "cm-selectionMatch"
      }),
      SC = IC.e.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function PC(CC, FC, zC, IC) {
      return (0 == zC || CC(FC.sliceDoc(zC - 1, zC)) != wC.f.Word) && (IC == FC.doc.length || CC(FC.sliceDoc(IC, IC + 1)) != wC.f.Word)
    }

    function WC(CC, FC, zC, IC) {
      return CC(FC.sliceDoc(zC, zC + 1)) == wC.f.Word && CC(FC.sliceDoc(IC - 1, IC)) == wC.f.Word
    }
    const VC = IC.t.fromClass(class {
        constructor(CC) {
          this.hw = this.getDeco(CC)
        }
        update(CC) {
          (CC.selectionSet || CC.docChanged || CC.viewportChanged) && (this.hw = this.getDeco(CC.view))
        }
        getDeco(CC) {
          let FC = CC.state.facet(JC),
            {
              state: zC
            } = CC,
            wC = zC.selection;
          if (wC.Tn.length > 1) return IC.e.none;
          let cC, gC = wC.main,
            kC = null;
          if (gC.empty) {
            if (!FC.highlightWordAroundCursor) return IC.e.none;
            let CC = zC.wordAt(gC.head);
            if (!CC) return IC.e.none;
            kC = zC.charCategorizer(gC.head), cC = zC.sliceDoc(CC.from, CC.to)
          } else {
            let CC = gC.to - gC.from;
            if (CC < FC.minSelectionLength || CC > 200) return IC.e.none;
            if (FC.wholeWords) {
              if (cC = zC.sliceDoc(gC.from, gC.to), kC = zC.charCategorizer(gC.head), !PC(kC, zC, gC.from, gC.to) || !WC(kC, zC, gC.from, gC.to)) return IC.e.none
            } else if (cC = zC.sliceDoc(gC.from, gC.to), !cC) return IC.e.none
          }
          let GC = [];
          for (let vC of CC.zzC) {
            let CC = new yC(zC.doc, cC, vC.from, vC.to);
            for (; !CC.next().done;) {
              let {
                from: wC,
                to: cC
              } = CC.value;
              if ((!kC || PC(kC, zC, wC, cC)) && (gC.empty && wC <= gC.from && cC >= gC.to ? GC.push(SC.range(wC, cC)) : (wC >= gC.to || cC <= gC.from) && GC.push(UC.range(wC, cC)), GC.length > FC.maxMatches)) return IC.e.none
            }
          }
          return IC.e.set(GC)
        }
      }, {
        hw: CC => CC.hw
      }),
      aC = IC.m.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      }),
      HC = CC => {
        let {
          state: FC,
          dispatch: zC
        } = CC, {
          selection: IC
        } = FC, cC = wC.j.create(IC.Tn.map((CC => FC.wordAt(CC.head) || wC.j.cursor(CC.head))), IC.mainIndex);
        return !cC.eq(IC) && (zC(FC.update({
          selection: cC
        })), !0)
      };

    function RC(CC, FC) {
      let {
        main: zC,
        Tn: IC
      } = CC.selection, wC = CC.wordAt(zC.head), cC = wC && wC.from == zC.from && wC.to == zC.to;
      for (let gC = !1, kC = new yC(CC.doc, FC, IC[IC.length - 1].to);;) {
        if (kC.next(), !kC.done) {
          if (gC && IC.some((CC => CC.from == kC.value.from))) continue;
          if (cC) {
            let FC = CC.wordAt(kC.value.from);
            if (!FC || FC.from != kC.value.from || FC.to != kC.value.to) continue
          }
          return kC.value
        }
        if (gC) return null;
        kC = new yC(CC.doc, FC, 0, Math.max(0, IC[IC.length - 1].from - 1)), gC = !0
      }
    }
    const OC = wC.l.define({
      combine: CC => (0, wC.V)(CC, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: CC => new gF(CC),
        scrollToMatch: CC => IC.m.scrollIntoView(CC)
      })
    });
    class bC {
      constructor(CC) {
        this.search = CC.search, this.caseSensitive = !!CC.caseSensitive, this.literal = !!CC.literal, this.regexp = !!CC.regexp, this.replace = CC.replace || "", this.valid = !!this.search && (!this.regexp || NC(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!CC.wholeWord, this.test = CC.test
      }
      unquote(CC) {
        return this.literal ? CC : CC.replace(/\\([nrt\\])/g, ((CC, FC) => "n" == FC ? "\n" : "r" == FC ? "\r" : "t" == FC ? "\t" : "\\"))
      }
      eq(CC) {
        return this.search == CC.search && this.replace == CC.replace && this.caseSensitive == CC.caseSensitive && this.regexp == CC.regexp && this.wholeWord == CC.wholeWord && this.test == CC.test
      }
      create() {
        return this.regexp ? new hC(this) : new QC(this)
      }
      getCursor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          zC = arguments.length > 2 ? arguments[2] : void 0,
          IC = CC.doc ? CC : wC.k.create({
            doc: CC
          });
        return null == zC && (zC = IC.doc.length), this.regexp ? uC(this, IC, FC, zC) : EC(this, IC, FC, zC)
      }
    }
    class xC {
      constructor(CC) {
        this.spec = CC
      }
    }

    function ZC(CC, FC, zC) {
      return (IC, wC, cC, gC) => {
        if (zC && !zC(IC, wC, cC, gC)) return !1;
        let yC = IC >= gC && wC <= gC + cC.length ? cC.slice(IC - gC, wC - gC) : FC.doc.sliceString(IC, wC);
        return CC(yC, FC, IC, wC)
      }
    }

    function EC(CC, FC, zC, IC) {
      let cC;
      var gC, kC;
      return CC.wholeWord && (gC = FC.doc, kC = FC.charCategorizer(FC.selection.main.head), cC = (CC, FC, zC, IC) => ((IC > CC || IC + zC.length < FC) && (IC = Math.max(0, CC - 2), zC = gC.sliceString(IC, Math.min(gC.length, FC + 2))), (kC(qC(zC, CC - IC)) != wC.f.Word || kC(dC(zC, CC - IC)) != wC.f.Word) && (kC(dC(zC, FC - IC)) != wC.f.Word || kC(qC(zC, FC - IC)) != wC.f.Word))), CC.test && (cC = ZC(CC.test, FC, cC)), new yC(FC.doc, CC.unquoted, zC, IC, CC.caseSensitive ? void 0 : CC => CC.toLowerCase(), cC)
    }
    class QC extends xC {
      constructor(CC) {
        super(CC)
      }
      nextMatch(CC, FC, zC) {
        let IC = EC(this.spec, CC, zC, CC.doc.length).nextOverlapping();
        if (IC.done) {
          let zC = Math.min(CC.doc.length, FC + this.spec.unquoted.length);
          IC = EC(this.spec, CC, 0, zC).nextOverlapping()
        }
        return IC.done || IC.value.from == FC && IC.value.to == zC ? null : IC.value
      }
      prevMatchInRange(CC, FC, zC) {
        for (let IC = zC;;) {
          let zC = Math.max(FC, IC - 1e4 - this.spec.unquoted.length),
            wC = EC(this.spec, CC, zC, IC),
            cC = null;
          for (; !wC.nextOverlapping().done;) cC = wC.value;
          if (cC) return cC;
          if (zC == FC) return null;
          IC -= 1e4
        }
      }
      prevMatch(CC, FC, zC) {
        let IC = this.prevMatchInRange(CC, 0, FC);
        return IC || (IC = this.prevMatchInRange(CC, Math.max(0, zC - this.spec.unquoted.length), CC.doc.length)), !IC || IC.from == FC && IC.to == zC ? null : IC
      }
      getReplacement(CC) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(CC, FC) {
        let zC = EC(this.spec, CC, 0, CC.doc.length),
          IC = [];
        for (; !zC.next().done;) {
          if (IC.length >= FC) return null;
          IC.push(zC.value)
        }
        return IC
      }
      highlight(CC, FC, zC, IC) {
        let wC = EC(this.spec, CC, Math.max(0, FC - this.spec.unquoted.length), Math.min(zC + this.spec.unquoted.length, CC.doc.length));
        for (; !wC.next().done;) IC(wC.value.from, wC.value.to)
      }
    }

    function DC(CC, FC, zC) {
      return (IC, wC, cC) => (!zC || zC(IC, wC, cC)) && CC(cC[0], FC, IC, wC)
    }

    function uC(CC, FC, zC, IC) {
      let cC;
      var gC;
      return CC.wholeWord && (gC = FC.charCategorizer(FC.selection.main.head), cC = (CC, FC, zC) => !zC[0].length || (gC(qC(zC.input, zC.index)) != wC.f.Word || gC(dC(zC.input, zC.index)) != wC.f.Word) && (gC(dC(zC.input, zC.index + zC[0].length)) != wC.f.Word || gC(qC(zC.input, zC.index + zC[0].length)) != wC.f.Word)), CC.test && (cC = DC(CC.test, FC, cC)), new vC(FC.doc, CC.search, {
        ignoreCase: !CC.caseSensitive,
        test: cC
      }, zC, IC)
    }

    function qC(CC, FC) {
      return CC.slice((0, wC.bb)(CC, FC, !1), FC)
    }

    function dC(CC, FC) {
      return CC.slice(FC, (0, wC.bb)(CC, FC))
    }
    class hC extends xC {
      nextMatch(CC, FC, zC) {
        let IC = uC(this.spec, CC, zC, CC.doc.length).next();
        return IC.done && (IC = uC(this.spec, CC, 0, FC).next()), IC.done ? null : IC.value
      }
      prevMatchInRange(CC, FC, zC) {
        for (let IC = 1;; IC++) {
          let wC = Math.max(FC, zC - 1e4 * IC),
            cC = uC(this.spec, CC, wC, zC),
            gC = null;
          for (; !cC.next().done;) gC = cC.value;
          if (gC && (wC == FC || gC.from > wC + 10)) return gC;
          if (wC == FC) return null
        }
      }
      prevMatch(CC, FC, zC) {
        return this.prevMatchInRange(CC, 0, FC) || this.prevMatchInRange(CC, zC, CC.doc.length)
      }
      getReplacement(CC) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((FC, zC) => {
          if ("&" == zC) return CC.match[0];
          if ("$" == zC) return "$";
          for (let IC = zC.length; IC > 0; IC--) {
            let FC = +zC.slice(0, IC);
            if (FC > 0 && FC < CC.match.length) return CC.match[FC] + zC.slice(IC)
          }
          return FC
        }))
      }
      matchAll(CC, FC) {
        let zC = uC(this.spec, CC, 0, CC.doc.length),
          IC = [];
        for (; !zC.next().done;) {
          if (IC.length >= FC) return null;
          IC.push(zC.value)
        }
        return IC
      }
      highlight(CC, FC, zC, IC) {
        let wC = uC(this.spec, CC, Math.max(0, FC - 250), Math.min(zC + 250, CC.doc.length));
        for (; !wC.next().done;) IC(wC.value.from, wC.value.to)
      }
    }
    const TC = wC.F.define(),
      BC = wC.F.define(),
      XC = wC.G.define({
        create: CC => new mC(CF(CC).create(), null),
        update(CC, FC) {
          for (let zC of FC.effects) zC.is(TC) ? CC = new mC(zC.value.create(), CC.panel) : zC.is(BC) && (CC = new mC(CC.query, zC.value ? oC : null));
          return CC
        },
        provide: CC => IC.qb.from(CC, (CC => CC.panel))
      });
    class mC {
      constructor(CC, FC) {
        this.query = CC, this.panel = FC
      }
    }
    const LC = IC.e.mark({
        class: "cm-searchMatch"
      }),
      lC = IC.e.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      eC = IC.t.fromClass(class {
        constructor(CC) {
          this.view = CC, this.hw = this.highlight(CC.state.field(XC))
        }
        update(CC) {
          let FC = CC.state.field(XC);
          (FC != CC.startState.field(XC) || CC.docChanged || CC.selectionSet || CC.viewportChanged) && (this.hw = this.highlight(FC))
        }
        highlight(CC) {
          let {
            query: FC,
            panel: zC
          } = CC;
          if (!zC || !FC.spec.valid) return IC.e.none;
          let {
            view: cC
          } = this, gC = new wC.v;
          for (let IC = 0, wC = cC.zzC, yC = wC.length; IC < yC; IC++) {
            let {
              from: CC,
              to: zC
            } = wC[IC];
            for (; IC < yC - 1 && zC > wC[IC + 1].from - 500;) zC = wC[++IC].to;
            FC.highlight(cC.state, CC, zC, ((CC, FC) => {
              let zC = cC.state.selection.Tn.some((zC => zC.from == CC && zC.to == FC));
              gC.add(CC, FC, zC ? lC : LC)
            }))
          }
          return gC.finish()
        }
      }, {
        hw: CC => CC.hw
      });

    function sC(CC) {
      return FC => {
        let zC = FC.state.field(XC, !1);
        return zC && zC.query.spec.valid ? CC(FC, zC) : IF(FC)
      }
    }
    const jC = sC(((CC, FC) => {
        let {
          query: zC
        } = FC, {
          to: IC
        } = CC.state.selection.main, cC = zC.nextMatch(CC.state, IC, IC);
        if (!cC) return !1;
        let gC = wC.j.single(cC.from, cC.to),
          yC = CC.state.facet(OC);
        return CC.dispatch({
          selection: gC,
          effects: [vF(CC, cC), yC.scrollToMatch(gC.main, CC)],
          userEvent: "select.search"
        }), zF(CC), !0
      })),
      KC = sC(((CC, FC) => {
        let {
          query: zC
        } = FC, {
          state: IC
        } = CC, {
          from: cC
        } = IC.selection.main, gC = zC.prevMatch(IC, cC, cC);
        if (!gC) return !1;
        let yC = wC.j.single(gC.from, gC.to),
          kC = CC.state.facet(OC);
        return CC.dispatch({
          selection: yC,
          effects: [vF(CC, gC), kC.scrollToMatch(yC.main, CC)],
          userEvent: "select.search"
        }), zF(CC), !0
      })),
      YC = sC(((CC, FC) => {
        let {
          query: zC
        } = FC, IC = zC.matchAll(CC.state, 1e3);
        return !(!IC || !IC.length) && (CC.dispatch({
          selection: wC.j.create(IC.map((CC => wC.j.range(CC.from, CC.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      rC = sC(((CC, FC) => {
        let {
          query: zC
        } = FC, {
          state: cC
        } = CC, {
          from: gC,
          to: yC
        } = cC.selection.main;
        if (cC.readOnly) return !1;
        let kC = zC.nextMatch(cC, gC, gC);
        if (!kC) return !1;
        let GC, vC, pC = kC,
          nC = [],
          MC = [];
        pC.from == gC && pC.to == yC && (vC = cC.toText(zC.getReplacement(pC)), nC.push({
          from: pC.from,
          to: pC.to,
          insert: vC
        }), pC = zC.nextMatch(cC, pC.from, pC.to), MC.push(IC.m.announce.of(cC.phrase("replaced match on line $", cC.doc.lineAt(gC).number) + ".")));
        let NC = CC.state.changes(nC);
        return pC && (GC = wC.j.single(pC.from, pC.to).map(NC), MC.push(vF(CC, pC)), MC.push(cC.facet(OC).scrollToMatch(GC.main, CC))), CC.dispatch({
          changes: NC,
          selection: GC,
          effects: MC,
          userEvent: "input.replace"
        }), !0
      })),
      AC = sC(((CC, FC) => {
        let {
          query: zC
        } = FC;
        if (CC.state.readOnly) return !1;
        let wC = zC.matchAll(CC.state, 1e9).map((CC => {
          let {
            from: FC,
            to: IC
          } = CC;
          return {
            from: FC,
            to: IC,
            insert: zC.getReplacement(CC)
          }
        }));
        if (!wC.length) return !1;
        let cC = CC.state.phrase("replaced $ matches", wC.length) + ".";
        return CC.dispatch({
          changes: wC,
          effects: IC.m.announce.of(cC),
          userEvent: "input.replace.all"
        }), !0
      }));

    function oC(CC) {
      return CC.state.facet(OC).createPanel(CC)
    }

    function CF(CC, FC) {
      var zC, IC, wC, cC, gC;
      let yC = CC.selection.main,
        kC = yC.empty || yC.to > yC.from + 100 ? "" : CC.sliceDoc(yC.from, yC.to);
      if (FC && !kC) return FC;
      let GC = CC.facet(OC);
      return new bC({
        search: (null !== (zC = null === FC || void 0 === FC ? void 0 : FC.literal) && void 0 !== zC ? zC : GC.literal) ? kC : kC.replace(/\n/g, "\\n"),
        caseSensitive: null !== (IC = null === FC || void 0 === FC ? void 0 : FC.caseSensitive) && void 0 !== IC ? IC : GC.caseSensitive,
        literal: null !== (wC = null === FC || void 0 === FC ? void 0 : FC.literal) && void 0 !== wC ? wC : GC.literal,
        regexp: null !== (cC = null === FC || void 0 === FC ? void 0 : FC.regexp) && void 0 !== cC ? cC : GC.regexp,
        wholeWord: null !== (gC = null === FC || void 0 === FC ? void 0 : FC.wholeWord) && void 0 !== gC ? gC : GC.wholeWord
      })
    }

    function FF(CC) {
      let FC = (0, IC.H)(CC, oC);
      return FC && FC.dom.querySelector("[main-field]")
    }

    function zF(CC) {
      let FC = FF(CC);
      FC && FC == CC.root.activeElement && FC.select()
    }
    const IF = CC => {
        let FC = CC.state.field(XC, !1);
        if (FC && FC.panel) {
          let zC = FF(CC);
          if (zC && zC != CC.root.activeElement) {
            let IC = CF(CC.state, FC.query.spec);
            IC.valid && CC.dispatch({
              effects: TC.of(IC)
            }), zC.focus(), zC.select()
          }
        } else CC.dispatch({
          effects: [BC.of(!0), FC ? TC.of(CF(CC.state, FC.query.spec)) : wC.F.appendConfig.of(nF)]
        });
        return !0
      },
      wF = CC => {
        let FC = CC.state.field(XC, !1);
        if (!FC || !FC.panel) return !1;
        let zC = (0, IC.H)(CC, oC);
        return zC && zC.dom.contains(CC.root.activeElement) && CC.focus(), CC.dispatch({
          effects: BC.of(!1)
        }), !0
      },
      cF = [{
        key: "Mod-f",
        run: IF,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: jC,
        shift: KC,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: jC,
        shift: KC,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: wF,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC, IC = FC.selection;
          if (IC.Tn.length > 1 || IC.main.empty) return !1;
          let {
            from: cC,
            to: gC
          } = IC.main, kC = [], GC = 0;
          for (let vC = new yC(FC.doc, FC.sliceDoc(cC, gC)); !vC.next().done;) {
            if (kC.length > 1e3) return !1;
            vC.value.from == cC && (GC = kC.length), kC.push(wC.j.range(vC.value.from, vC.value.to))
          }
          return zC(FC.update({
            selection: wC.j.create(kC, GC),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: CC => {
          let {
            state: FC
          } = CC, zC = String(FC.doc.lineAt(CC.state.selection.main.head).number), {
            close: cC,
            result: gC
          } = (0, IC.mb)(CC, {
            label: FC.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: zC
            },
            focus: !0,
            submitLabel: FC.phrase("go")
          });
          return gC.then((zC => {
            let gC = zC && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(zC.elements.line.value);
            if (!gC) return void CC.dispatch({
              effects: cC
            });
            let yC = FC.doc.lineAt(FC.selection.main.head),
              [, kC, GC, vC, pC] = gC,
              nC = vC ? +vC.slice(1) : 0,
              MC = GC ? +GC : yC.number;
            if (GC && pC) {
              let CC = MC / 100;
              kC && (CC = CC * ("-" == kC ? -1 : 1) + yC.number / FC.doc.lines), MC = Math.round(FC.doc.lines * CC)
            } else GC && kC && (MC = MC * ("-" == kC ? -1 : 1) + yC.number);
            let NC = FC.doc.line(Math.max(1, Math.min(FC.doc.lines, MC))),
              iC = wC.j.cursor(NC.from + Math.max(0, Math.min(nC, NC.length)));
            CC.dispatch({
              effects: [cC, IC.m.scrollIntoView(iC.from, {
                y: "center"
              })],
              selection: iC
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC, {
            Tn: cC
          } = FC.selection;
          if (cC.some((CC => CC.from === CC.to))) return HC({
            state: FC,
            dispatch: zC
          });
          let gC = FC.sliceDoc(cC[0].from, cC[0].to);
          if (FC.selection.Tn.some((CC => FC.sliceDoc(CC.from, CC.to) != gC))) return !1;
          let yC = RC(FC, gC);
          return !!yC && (zC(FC.update({
            selection: FC.selection.addRange(wC.j.range(yC.from, yC.to), !1),
            effects: IC.m.scrollIntoView(yC.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class gF {
      constructor(CC) {
        this.view = CC;
        let FC = this.query = CC.state.field(XC).query.spec;

        function zC(CC, FC, zC) {
          return (0, cC.d)("button", {
            class: "cm-button",
            name: CC,
            onclick: FC,
            type: "button"
          }, zC)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, cC.d)("input", {
          value: FC.search,
          placeholder: yF(CC, "Find"),
          "aria-label": yF(CC, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, cC.d)("input", {
          value: FC.replace,
          placeholder: yF(CC, "Replace"),
          "aria-label": yF(CC, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, cC.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: FC.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, cC.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: FC.regexp,
          onchange: this.commit
        }), this.wordField = (0, cC.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: FC.wholeWord,
          onchange: this.commit
        }), this.dom = (0, cC.d)("div", {
          onkeydown: CC => this.keydown(CC),
          class: "cm-search"
        }, [this.searchField, zC("next", (() => jC(CC)), [yF(CC, "next")]), zC("prev", (() => KC(CC)), [yF(CC, "previous")]), zC("select", (() => YC(CC)), [yF(CC, "all")]), (0, cC.d)("label", null, [this.caseField, yF(CC, "match case")]), (0, cC.d)("label", null, [this.reField, yF(CC, "regexp")]), (0, cC.d)("label", null, [this.wordField, yF(CC, "by word")]), ...CC.state.readOnly ? [] : [(0, cC.d)("br"), this.replaceField, zC("replace", (() => rC(CC)), [yF(CC, "replace")]), zC("replaceAll", (() => AC(CC)), [yF(CC, "replace all")])], (0, cC.d)("button", {
          name: "close",
          onclick: () => wF(CC),
          "aria-label": yF(CC, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let CC = new bC({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        CC.eq(this.query) || (this.query = CC, this.view.dispatch({
          effects: TC.of(CC)
        }))
      }
      keydown(CC) {
        (0, IC.jb)(this.view, CC, "search-panel") ? CC.preventDefault(): 13 == CC.keyCode && CC.target == this.searchField ? (CC.preventDefault(), (CC.shiftKey ? KC : jC)(this.view)) : 13 == CC.keyCode && CC.target == this.replaceField && (CC.preventDefault(), rC(this.view))
      }
      update(CC) {
        for (let FC of CC.transactions)
          for (let CC of FC.effects) CC.is(TC) && !CC.value.eq(this.query) && this.setQuery(CC.value)
      }
      setQuery(CC) {
        this.query = CC, this.searchField.value = CC.search, this.replaceField.value = CC.replace, this.caseField.checked = CC.caseSensitive, this.reField.checked = CC.regexp, this.wordField.checked = CC.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(OC).top
      }
    }

    function yF(CC, FC) {
      return CC.state.phrase(FC)
    }
    const kF = 30,
      GF = /[\s\.,:;?!]/;

    function vF(CC, FC) {
      let {
        from: zC,
        to: wC
      } = FC, cC = CC.state.doc.lineAt(zC), gC = CC.state.doc.lineAt(wC).to, yC = Math.max(cC.from, zC - kF), kC = Math.min(gC, wC + kF), GC = CC.state.sliceDoc(yC, kC);
      if (yC != cC.from)
        for (let IC = 0; IC < kF; IC++)
          if (!GF.test(GC[IC + 1]) && GF.test(GC[IC])) {
            GC = GC.slice(IC);
            break
          } if (kC != gC)
        for (let IC = GC.length - 1; IC > GC.length - kF; IC--)
          if (!GF.test(GC[IC - 1]) && GF.test(GC[IC])) {
            GC = GC.slice(0, IC);
            break
          } return IC.m.announce.of(`${CC.state.phrase("current match")}. ${GC} ${CC.state.phrase("on line")} ${cC.number}.`)
    }
    const pF = IC.m.baseTheme({
        ".cm-panel.cm-search": {
          padding: "2px 6px 4px",
          position: "relative",
          "& [name=close]": {
            position: "absolute",
            top: "0",
            right: "4px",
            backgroundColor: "inherit",
            border: "none",
            font: "inherit",
            padding: 0,
            margin: 0
          },
          "& input, & button, & label": {
            margin: ".2em .6em .2em 0"
          },
          "& input[type=checkbox]": {
            marginRight: ".2em"
          },
          "& label": {
            fontSize: "80%",
            whiteSpace: "pre"
          }
        },
        "&light .cm-searchMatch": {
          backgroundColor: "#ffff0054"
        },
        "&dark .cm-searchMatch": {
          backgroundColor: "#00ffff8a"
        },
        "&light .cm-searchMatch-selected": {
          backgroundColor: "#ff6a0054"
        },
        "&dark .cm-searchMatch-selected": {
          backgroundColor: "#ff00ff8a"
        }
      }),
      nF = [XC, wC.r.low(eC), pF]
  },
  55349: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => DC,
      i: () => NF,
      m: () => ic,
      q: () => gy,
      t: () => wz,
      v: () => EC,
      z: () => Rg,
      A: () => mc,
      E: () => Ac,
      H: () => Yg,
      J: () => sg,
      N: () => py,
      R: () => Mg,
      O: () => Ey,
      U: () => kg,
      Y: () => eg,
      ab: () => ac,
      bb: () => Oy,
      db: () => Cz,
      fb: () => Jg,
      hb: () => Vg,
      jb: () => Oc,
      mb: () => Fy,
      qb: () => Cy,
      tb: () => dg
    });
    for (var IC = zC(55340), wC = zC(55356), cC = {
        8: "Backspace",
        9: "Tab",
        10: "Enter",
        12: "NumLock",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        44: "PrintScreen",
        45: "Insert",
        46: "Delete",
        59: ";",
        61: "=",
        91: "Meta",
        92: "Meta",
        106: "*",
        107: "+",
        108: ",",
        109: "-",
        110: ".",
        111: "/",
        144: "NumLock",
        145: "ScrollLock",
        160: "Shift",
        161: "Shift",
        162: "Control",
        163: "Control",
        164: "Alt",
        165: "Alt",
        173: "-",
        186: ";",
        187: "=",
        188: ",",
        189: "-",
        190: ".",
        191: "/",
        192: "`",
        219: "[",
        220: "\\",
        221: "]",
        222: "'"
      }, gC = {
        48: ")",
        49: "!",
        50: "@",
        51: "#",
        52: "$",
        53: "%",
        54: "^",
        55: "&",
        56: "*",
        57: "(",
        59: ":",
        61: "+",
        173: "_",
        186: ":",
        187: "+",
        188: "<",
        189: "_",
        190: ">",
        191: "?",
        192: "~",
        219: "{",
        220: "|",
        221: "}",
        222: '"'
      }, yC = "undefined" != typeof navigator && /Mac/.test(navigator.platform), kC = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), GC = 0; GC < 10; GC++) cC[48 + GC] = cC[96 + GC] = String(GC);
    for (GC = 1; GC <= 24; GC++) cC[GC + 111] = "F" + GC;
    for (GC = 65; GC <= 90; GC++) cC[GC] = String.fromCharCode(GC + 32), gC[GC] = String.fromCharCode(GC);
    for (var vC in cC) gC.hasOwnProperty(vC) || (gC[vC] = cC[vC]);

    function pC(CC) {
      var FC = !(yC && CC.metaKey && CC.shiftKey && !CC.ctrlKey && !CC.altKey || kC && CC.shiftKey && CC.key && 1 == CC.key.length || "Unidentified" == CC.key) && CC.key || (CC.shiftKey ? gC : cC)[CC.keyCode] || CC.key || "Unidentified";
      return "Esc" == FC && (FC = "Escape"), "Del" == FC && (FC = "Delete"), "Left" == FC && (FC = "ArrowLeft"), "Up" == FC && (FC = "ArrowUp"), "Right" == FC && (FC = "ArrowRight"), "Down" == FC && (FC = "ArrowDown"), FC
    }
    var nC = zC(55365);
    let MC = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      NC = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const iC = /Edge\/(\d+)/.exec(MC.userAgent),
      tC = /MSIE \d/.test(MC.userAgent),
      JC = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(MC.userAgent),
      fC = !!(tC || JC || iC),
      UC = !fC && /gecko\/(\d+)/i.test(MC.userAgent),
      SC = !fC && /Chrome\/(\d+)/.exec(MC.userAgent),
      PC = "webkitFontSmoothing" in NC.documentElement.style,
      WC = !fC && /Apple Computer/.test(MC.vendor),
      VC = WC && (/Mobile\/\w+/.test(MC.userAgent) || MC.maxTouchPoints > 2);
    var aC = {
      mac: VC || /Mac/.test(MC.platform),
      windows: /Win/.test(MC.platform),
      linux: /Linux|X11/.test(MC.platform),
      ie: fC,
      ie_version: tC ? NC.documentMode || 6 : JC ? +JC[1] : iC ? +iC[1] : 0,
      gecko: UC,
      gecko_version: UC ? +(/Firefox\/(\d+)/.exec(MC.userAgent) || [0, 0])[1] : 0,
      chrome: !!SC,
      chrome_version: SC ? +SC[1] : 0,
      ios: VC,
      android: /Android\b/.test(MC.userAgent),
      webkit: PC,
      webkit_version: PC ? +(/\bAppleWebKit\/(\d+)/.exec(MC.userAgent) || [0, 0])[1] : 0,
      safari: WC,
      safari_version: WC ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(MC.userAgent) || [0, 0])[1] : 0,
      tabSize: null != NC.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function HC(CC, FC) {
      for (let zC in CC) "class" == zC && FC.class ? FC.class += " " + CC.class : "style" == zC && FC.style ? FC.style += ";" + CC.style : FC[zC] = CC[zC];
      return FC
    }
    const RC = Object.create(null);

    function OC(CC, FC, zC) {
      if (CC == FC) return !0;
      CC || (CC = RC), FC || (FC = RC);
      let IC = Object.keys(CC),
        wC = Object.keys(FC);
      if (IC.length - (zC && IC.indexOf(zC) > -1 ? 1 : 0) != wC.length - (zC && wC.indexOf(zC) > -1 ? 1 : 0)) return !1;
      for (let cC of IC)
        if (cC != zC && (-1 == wC.indexOf(cC) || CC[cC] !== FC[cC])) return !1;
      return !0
    }

    function bC(CC, FC) {
      for (let zC = CC.attributes.length - 1; zC >= 0; zC--) {
        let IC = CC.attributes[zC].name;
        null == FC[IC] && CC.removeAttribute(IC)
      }
      for (let zC in FC) {
        let IC = FC[zC];
        "style" == zC ? CC.style.cssText = IC : CC.getAttribute(zC) != IC && CC.setAttribute(zC, IC)
      }
    }

    function xC(CC, FC, zC) {
      let IC = !1;
      if (FC)
        for (let wC in FC) zC && wC in zC || (IC = !0, "style" == wC ? CC.style.cssText = "" : CC.removeAttribute(wC));
      if (zC)
        for (let wC in zC) FC && FC[wC] == zC[wC] || (IC = !0, "style" == wC ? CC.style.cssText = zC[wC] : CC.setAttribute(wC, zC[wC]));
      return IC
    }

    function ZC(CC) {
      let FC = Object.create(null);
      for (let zC = 0; zC < CC.attributes.length; zC++) {
        let IC = CC.attributes[zC];
        FC[IC.name] = IC.value
      }
      return FC
    }
    class EC {
      eq(CC) {
        return !1
      }
      updateDOM(CC, FC, zC) {
        return !1
      }
      compare(CC) {
        return this == CC || this.constructor == CC.constructor && this.eq(CC)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(CC) {
        return !0
      }
      coordsAt(CC, FC, zC) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(CC) {}
    }
    var QC = function(CC) {
      return CC[CC.Text = 0] = "Text", CC[CC.WidgetBefore = 1] = "WidgetBefore", CC[CC.WidgetAfter = 2] = "WidgetAfter", CC[CC.WidgetRange = 3] = "WidgetRange", CC
    }(QC || (QC = {}));
    class DC extends IC.C {
      constructor(CC, FC, zC, IC) {
        super(), this.startSide = CC, this.endSide = FC, this.widget = zC, this.spec = IC
      }
      get heightRelevant() {
        return !1
      }
      static mark(CC) {
        return new uC(CC)
      }
      static widget(CC) {
        let FC = Math.max(-1e4, Math.min(1e4, CC.side || 0)),
          zC = !!CC.block;
        return FC += zC && !CC.inlineOrder ? FC > 0 ? 3e8 : -4e8 : FC > 0 ? 1e8 : -1e8, new dC(CC, FC, FC, zC, CC.widget || null, !1)
      }
      static replace(CC) {
        let FC, zC, IC = !!CC.block;
        if (CC.isBlockGap) FC = -5e8, zC = 4e8;
        else {
          let {
            start: wC,
            end: cC
          } = hC(CC, IC);
          FC = (wC ? IC ? -3e8 : -1 : 5e8) - 1, zC = 1 + (cC ? IC ? 2e8 : 1 : -6e8)
        }
        return new dC(CC, FC, zC, IC, CC.widget || null, !0)
      }
      static line(CC) {
        return new qC(CC)
      }
      static set(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return IC.y.of(CC, FC)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    DC.none = IC.y.empty;
    class uC extends DC {
      constructor(CC) {
        let {
          start: FC,
          end: zC
        } = hC(CC);
        super(FC ? -1 : 5e8, zC ? 1 : -6e8, null, CC), this.tagName = CC.tagName || "span", this.attrs = CC.class && CC.attributes ? HC(CC.attributes, {
          class: CC.class
        }) : CC.class ? {
          class: CC.class
        } : CC.attributes || RC
      }
      eq(CC) {
        return this == CC || CC instanceof uC && this.tagName == CC.tagName && OC(this.attrs, CC.attrs)
      }
      range(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        if (CC >= FC) throw new RangeError("Mark decorations may not be empty");
        return super.range(CC, FC)
      }
    }
    uC.prototype.point = !1;
    class qC extends DC {
      constructor(CC) {
        super(-2e8, -2e8, null, CC)
      }
      eq(CC) {
        return CC instanceof qC && this.spec.class == CC.spec.class && OC(this.spec.attributes, CC.spec.attributes)
      }
      range(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        if (FC != CC) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(CC, FC)
      }
    }
    qC.prototype.mapMode = IC.p.TrackBefore, qC.prototype.point = !0;
    class dC extends DC {
      constructor(CC, FC, zC, wC, cC, gC) {
        super(FC, zC, cC, CC), this.block = wC, this.isReplace = gC, this.mapMode = wC ? FC <= 0 ? IC.p.TrackBefore : IC.p.TrackAfter : IC.p.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? QC.WidgetRange : this.startSide <= 0 ? QC.WidgetBefore : QC.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(CC) {
        return CC instanceof dC && (FC = this.widget, zC = CC.widget, FC == zC || !!(FC && zC && FC.compare(zC))) && this.block == CC.block && this.startSide == CC.startSide && this.endSide == CC.endSide;
        var FC, zC
      }
      range(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        if (this.isReplace && (CC > FC || CC == FC && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && FC != CC) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(CC, FC)
      }
    }

    function hC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: zC,
          inclusiveEnd: IC
        } = CC;
      return null == zC && (zC = CC.inclusive), null == IC && (IC = CC.inclusive), {
        start: null !== zC && void 0 !== zC ? zC : FC,
        end: null !== IC && void 0 !== IC ? IC : FC
      }
    }

    function TC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        wC = zC.length - 1;
      wC >= 0 && zC[wC] + IC >= CC ? zC[wC] = Math.max(zC[wC], FC) : zC.push(CC, FC)
    }
    dC.prototype.point = !0;
    class BC extends IC.C {
      constructor(CC, FC) {
        super(), this.tagName = CC, this.attributes = FC
      }
      eq(CC) {
        return CC == this || CC instanceof BC && this.tagName == CC.tagName && OC(this.attributes, CC.attributes)
      }
      static create(CC) {
        return new BC(CC.tagName, CC.attributes || RC)
      }
      static set(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return IC.y.of(CC, FC)
      }
    }

    function XC(CC) {
      let FC;
      return FC = 11 == CC.nodeType ? CC.getSelection ? CC : CC.ownerDocument : CC, FC.getSelection()
    }

    function mC(CC, FC) {
      return !!FC && (CC == FC || CC.contains(1 != FC.nodeType ? FC.parentNode : FC))
    }

    function LC(CC, FC) {
      if (!FC.anchorNode) return !1;
      try {
        return mC(CC, FC.anchorNode)
      } catch (zC) {
        return !1
      }
    }

    function lC(CC) {
      return 3 == CC.nodeType ? gF(CC, 0, CC.nodeValue.length).getClientRects() : 1 == CC.nodeType ? CC.getClientRects() : []
    }

    function eC(CC, FC, zC, IC) {
      return !!zC && (KC(CC, FC, zC, IC, -1) || KC(CC, FC, zC, IC, 1))
    }

    function sC(CC) {
      for (var FC = 0;; FC++)
        if (!(CC = CC.previousSibling)) return FC
    }

    function jC(CC) {
      return 1 == CC.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(CC.nodeName)
    }

    function KC(CC, FC, zC, IC, wC) {
      for (;;) {
        if (CC == zC && FC == IC) return !0;
        if (FC == (wC < 0 ? 0 : YC(CC))) {
          if ("DIV" == CC.nodeName) return !1;
          let zC = CC.parentNode;
          if (!zC || 1 != zC.nodeType) return !1;
          FC = sC(CC) + (wC < 0 ? 0 : 1), CC = zC
        } else {
          if (1 != CC.nodeType) return !1;
          if (1 == (CC = CC.childNodes[FC + (wC < 0 ? -1 : 0)]).nodeType && "false" == CC.contentEditable) return !1;
          FC = wC < 0 ? YC(CC) : 0
        }
      }
    }

    function YC(CC) {
      return 3 == CC.nodeType ? CC.nodeValue.length : CC.childNodes.length
    }

    function rC(CC, FC) {
      let zC = FC ? CC.left : CC.right;
      return {
        left: zC,
        right: zC,
        top: CC.top,
        bottom: CC.bottom
      }
    }

    function AC(CC) {
      let FC = CC.visualViewport;
      return FC ? {
        left: 0,
        right: FC.width,
        top: 0,
        bottom: FC.height
      } : {
        left: 0,
        right: CC.innerWidth,
        top: 0,
        bottom: CC.innerHeight
      }
    }

    function oC(CC, FC) {
      let zC = FC.width / CC.offsetWidth,
        IC = FC.height / CC.offsetHeight;
      return (zC > .995 && zC < 1.005 || !isFinite(zC) || Math.abs(FC.width - CC.offsetWidth) < 1) && (zC = 1), (IC > .995 && IC < 1.005 || !isFinite(IC) || Math.abs(FC.height - CC.offsetHeight) < 1) && (IC = 1), {
        scaleX: zC,
        scaleY: IC
      }
    }

    function CF(CC, FC, zC, IC, wC, cC, gC, yC) {
      let kC = CC.ownerDocument,
        GC = kC.defaultView || window;
      for (let vC = CC, pC = !1; vC && !pC;)
        if (1 == vC.nodeType) {
          let CC, nC = vC == kC.body,
            MC = 1,
            NC = 1;
          if (nC) CC = AC(GC);
          else {
            if (/^(fixed|sticky)$/.test(getComputedStyle(vC).position) && (pC = !0), vC.scrollHeight <= vC.clientHeight && vC.scrollWidth <= vC.clientWidth) {
              vC = vC.assignedSlot || vC.parentNode;
              continue
            }
            let FC = vC.getBoundingClientRect();
            ({
              scaleX: MC,
              scaleY: NC
            } = oC(vC, FC)), CC = {
              left: FC.left,
              right: FC.left + vC.clientWidth * MC,
              top: FC.top,
              bottom: FC.top + vC.clientHeight * NC
            }
          }
          let iC = 0,
            tC = 0;
          if ("nearest" == wC) FC.top < CC.top + gC ? (tC = FC.top - (CC.top + gC), zC > 0 && FC.bottom > CC.bottom + tC && (tC = FC.bottom - CC.bottom + gC)) : FC.bottom > CC.bottom - gC && (tC = FC.bottom - CC.bottom + gC, zC < 0 && FC.top - tC < CC.top && (tC = FC.top - (CC.top + gC)));
          else {
            let IC = FC.bottom - FC.top,
              cC = CC.bottom - CC.top;
            tC = ("center" == wC && IC <= cC ? FC.top + IC / 2 - cC / 2 : "start" == wC || "center" == wC && zC < 0 ? FC.top - gC : FC.bottom - cC + gC) - CC.top
          }
          if ("nearest" == IC) FC.left < CC.left + cC ? (iC = FC.left - (CC.left + cC), zC > 0 && FC.right > CC.right + iC && (iC = FC.right - CC.right + cC)) : FC.right > CC.right - cC && (iC = FC.right - CC.right + cC, zC < 0 && FC.left < CC.left + iC && (iC = FC.left - (CC.left + cC)));
          else {
            iC = ("center" == IC ? FC.left + (FC.right - FC.left) / 2 - (CC.right - CC.left) / 2 : "start" == IC == yC ? FC.left - cC : FC.right - (CC.right - CC.left) + cC) - CC.left
          }
          if (iC || tC)
            if (nC) GC.scrollBy(iC, tC);
            else {
              let CC = 0,
                zC = 0;
              if (tC) {
                let CC = vC.scrollTop;
                vC.scrollTop += tC / NC, zC = (vC.scrollTop - CC) * NC
              }
              if (iC) {
                let FC = vC.scrollLeft;
                vC.scrollLeft += iC / MC, CC = (vC.scrollLeft - FC) * MC
              }
              FC = {
                left: FC.left - CC,
                top: FC.top - zC,
                right: FC.right - CC,
                bottom: FC.bottom - zC
              }, CC && Math.abs(CC - iC) < 1 && (IC = "nearest"), zC && Math.abs(zC - tC) < 1 && (wC = "nearest")
            } if (nC) break;
          (FC.top < CC.top || FC.bottom > CC.bottom || FC.left < CC.left || FC.right > CC.right) && (FC = {
            left: Math.max(FC.left, CC.left),
            right: Math.min(FC.right, CC.right),
            top: Math.max(FC.top, CC.top),
            bottom: Math.min(FC.bottom, CC.bottom)
          }), vC = vC.assignedSlot || vC.parentNode
        } else {
          if (11 != vC.nodeType) break;
          vC = vC.host
        }
    }

    function FF(CC) {
      let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        zC = CC.ownerDocument,
        IC = null,
        wC = null;
      for (let cC = CC.parentNode; cC && (cC != zC.body && (FC && !IC || !wC));)
        if (1 == cC.nodeType) !wC && cC.scrollHeight > cC.clientHeight && (wC = cC), FC && !IC && cC.scrollWidth > cC.clientWidth && (IC = cC), cC = cC.assignedSlot || cC.parentNode;
        else {
          if (11 != cC.nodeType) break;
          cC = cC.host
        } return {
        x: IC,
        y: wC
      }
    }
    BC.prototype.startSide = BC.prototype.endSide = -1;
    class zF {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(CC) {
        return this.anchorNode == CC.anchorNode && this.anchorOffset == CC.anchorOffset && this.focusNode == CC.focusNode && this.focusOffset == CC.focusOffset
      }
      setRange(CC) {
        let {
          anchorNode: FC,
          focusNode: zC
        } = CC;
        this.set(FC, Math.min(CC.anchorOffset, FC ? YC(FC) : 0), zC, Math.min(CC.focusOffset, zC ? YC(zC) : 0))
      }
      set(CC, FC, zC, IC) {
        this.anchorNode = CC, this.anchorOffset = FC, this.focusNode = zC, this.focusOffset = IC
      }
    }
    let IF, wF = null;

    function cF(CC) {
      if (CC.setActive) return CC.setActive();
      if (wF) return CC.focus(wF);
      let FC = [];
      for (let zC = CC; zC && (FC.push(zC, zC.scrollTop, zC.scrollLeft), zC != zC.ownerDocument); zC = zC.parentNode);
      if (CC.focus(null == wF ? {
          get preventScroll() {
            return wF = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !wF) {
        wF = !1;
        for (let CC = 0; CC < FC.length;) {
          let zC = FC[CC++],
            IC = FC[CC++],
            wC = FC[CC++];
          zC.scrollTop != IC && (zC.scrollTop = IC), zC.scrollLeft != wC && (zC.scrollLeft = wC)
        }
      }
    }

    function gF(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FC,
        IC = IF || (IF = document.createRange());
      return IC.setEnd(CC, zC), IC.setStart(CC, FC), IC
    }

    function yF(CC, FC, zC, IC) {
      let wC = {
        key: FC,
        code: FC,
        keyCode: zC,
        which: zC,
        cancelable: !0
      };
      IC && ({
        altKey: wC.altKey,
        ctrlKey: wC.ctrlKey,
        shiftKey: wC.shiftKey,
        metaKey: wC.metaKey
      } = IC);
      let cC = new KeyboardEvent("keydown", wC);
      cC.synthetic = !0, CC.dispatchEvent(cC);
      let gC = new KeyboardEvent("keyup", wC);
      return gC.synthetic = !0, CC.dispatchEvent(gC), cC.defaultPrevented || gC.defaultPrevented
    }

    function kF(CC) {
      for (; CC;) {
        if (CC && (9 == CC.nodeType || 11 == CC.nodeType && CC.host)) return CC;
        CC = CC.assignedSlot || CC.parentNode
      }
      return null
    }

    function GF(CC, FC) {
      let zC = FC.focusNode,
        IC = FC.focusOffset;
      if (!zC || FC.anchorNode != zC || FC.anchorOffset != IC) return !1;
      for (IC = Math.min(IC, YC(zC));;)
        if (IC) {
          if (1 != zC.nodeType) return !1;
          let CC = zC.childNodes[IC - 1];
          "false" == CC.contentEditable ? IC-- : (zC = CC, IC = YC(zC))
        } else {
          if (zC == CC) return !0;
          IC = sC(zC), zC = zC.parentNode
        }
    }

    function vF(CC) {
      return CC instanceof Window ? CC.pageYOffset > Math.max(0, CC.document.documentElement.scrollHeight - CC.innerHeight - 4) : CC.scrollTop > Math.max(1, CC.scrollHeight - CC.clientHeight - 4)
    }

    function pF(CC, FC) {
      for (let zC = CC, IC = FC;;) {
        if (3 == zC.nodeType && IC > 0) return {
          node: zC,
          offset: IC
        };
        if (1 == zC.nodeType && IC > 0) {
          if ("false" == zC.contentEditable) return null;
          zC = zC.childNodes[IC - 1], IC = YC(zC)
        } else {
          if (!zC.parentNode || jC(zC)) return null;
          IC = sC(zC), zC = zC.parentNode
        }
      }
    }

    function nF(CC, FC) {
      for (let zC = CC, IC = FC;;) {
        if (3 == zC.nodeType && IC < zC.nodeValue.length) return {
          node: zC,
          offset: IC
        };
        if (1 == zC.nodeType && IC < zC.childNodes.length) {
          if ("false" == zC.contentEditable) return null;
          zC = zC.childNodes[IC], IC = 0
        } else {
          if (!zC.parentNode || jC(zC)) return null;
          IC = sC(zC) + 1, zC = zC.parentNode
        }
      }
    }
    aC.safari && aC.safari_version >= 26 && (wF = !1);
    class MF {
      constructor(CC, FC) {
        let zC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = CC, this.offset = FC, this.precise = zC
      }
      static before(CC, FC) {
        return new MF(CC.parentNode, sC(CC), FC)
      }
      static after(CC, FC) {
        return new MF(CC.parentNode, sC(CC) + 1, FC)
      }
    }
    var NF = function(CC) {
      return CC[CC.LTR = 0] = "LTR", CC[CC.RTL = 1] = "RTL", CC
    }(NF || (NF = {}));
    const iF = NF.LTR,
      tF = NF.RTL;

    function JF(CC) {
      let FC = [];
      for (let zC = 0; zC < CC.length; zC++) FC.push(1 << +CC[zC]);
      return FC
    }
    const fF = JF("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      UF = JF("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      SF = Object.create(null),
      PF = [];
    for (let Qy of ["()", "[]", "{}"]) {
      let CC = Qy.charCodeAt(0),
        FC = Qy.charCodeAt(1);
      SF[CC] = FC, SF[FC] = -CC
    }

    function WF(CC) {
      return CC <= 247 ? fF[CC] : 1424 <= CC && CC <= 1524 ? 2 : 1536 <= CC && CC <= 1785 ? UF[CC - 1536] : 1774 <= CC && CC <= 2220 ? 4 : 8192 <= CC && CC <= 8204 ? 256 : 64336 <= CC && CC <= 65023 ? 4 : 1
    }
    const VF = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class aF {
      get dir() {
        return this.level % 2 ? tF : iF
      }
      constructor(CC, FC, zC) {
        this.from = CC, this.to = FC, this.level = zC
      }
      side(CC, FC) {
        return this.dir == FC == CC ? this.to : this.from
      }
      forward(CC, FC) {
        return CC == (this.dir == FC)
      }
      static find(CC, FC, zC, IC) {
        let wC = -1;
        for (let cC = 0; cC < CC.length; cC++) {
          let gC = CC[cC];
          if (gC.from <= FC && gC.to >= FC) {
            if (gC.level == zC) return cC;
            (wC < 0 || (0 != IC ? IC < 0 ? gC.from < FC : gC.to > FC : CC[wC].level > gC.level)) && (wC = cC)
          }
        }
        if (wC < 0) throw new RangeError("Index out of range");
        return wC
      }
    }

    function HF(CC, FC) {
      if (CC.length != FC.length) return !1;
      for (let zC = 0; zC < CC.length; zC++) {
        let IC = CC[zC],
          wC = FC[zC];
        if (IC.from != wC.from || IC.to != wC.to || IC.direction != wC.direction || !HF(IC.inner, wC.inner)) return !1
      }
      return !0
    }
    const RF = [];

    function OF(CC, FC, zC, IC, wC) {
      for (let cC = 0; cC <= IC.length; cC++) {
        let gC = cC ? IC[cC - 1].to : FC,
          yC = cC < IC.length ? IC[cC].from : zC,
          kC = cC ? 256 : wC;
        for (let FC = gC, zC = kC, IC = kC; FC < yC; FC++) {
          let wC = WF(CC.charCodeAt(FC));
          512 == wC ? wC = zC : 8 == wC && 4 == IC && (wC = 16), RF[FC] = 4 == wC ? 2 : wC, 7 & wC && (IC = wC), zC = wC
        }
        for (let CC = gC, FC = kC, IC = kC; CC < yC; CC++) {
          let wC = RF[CC];
          if (128 == wC) CC < yC - 1 && FC == RF[CC + 1] && 24 & FC ? wC = RF[CC] = FC : RF[CC] = 256;
          else if (64 == wC) {
            let wC = CC + 1;
            for (; wC < yC && 64 == RF[wC];) wC++;
            let cC = CC && 8 == FC || wC < zC && 8 == RF[wC] ? 1 == IC ? 1 : 8 : 256;
            for (let FC = CC; FC < wC; FC++) RF[FC] = cC;
            CC = wC - 1
          } else 8 == wC && 1 == IC && (RF[CC] = 1);
          FC = wC, 7 & wC && (IC = wC)
        }
      }
    }

    function bF(CC, FC, zC, IC, wC) {
      let cC = 1 == wC ? 2 : 1;
      for (let gC = 0, yC = 0, kC = 0; gC <= IC.length; gC++) {
        let GC = gC ? IC[gC - 1].to : FC,
          vC = gC < IC.length ? IC[gC].from : zC;
        for (let FC, zC, IC, gC = GC; gC < vC; gC++)
          if (zC = SF[FC = CC.charCodeAt(gC)])
            if (zC < 0) {
              for (let CC = yC - 3; CC >= 0; CC -= 3)
                if (PF[CC + 1] == -zC) {
                  let FC = PF[CC + 2],
                    zC = 2 & FC ? wC : 4 & FC ? 1 & FC ? cC : wC : 0;
                  zC && (RF[gC] = RF[PF[CC]] = zC), yC = CC;
                  break
                }
            } else {
              if (189 == PF.length) break;
              PF[yC++] = gC, PF[yC++] = FC, PF[yC++] = kC
            }
        else if (2 == (IC = RF[gC]) || 1 == IC) {
          let CC = IC == wC;
          kC = CC ? 0 : 1;
          for (let FC = yC - 3; FC >= 0; FC -= 3) {
            let zC = PF[FC + 2];
            if (2 & zC) break;
            if (CC) PF[FC + 2] |= 2;
            else {
              if (4 & zC) break;
              PF[FC + 2] |= 4
            }
          }
        }
      }
    }

    function xF(CC, FC, zC, IC) {
      for (let wC = 0, cC = IC; wC <= zC.length; wC++) {
        let gC = wC ? zC[wC - 1].to : CC,
          yC = wC < zC.length ? zC[wC].from : FC;
        for (let kC = gC; kC < yC;) {
          let gC = RF[kC];
          if (256 == gC) {
            let gC = kC + 1;
            for (;;)
              if (gC == yC) {
                if (wC == zC.length) break;
                gC = zC[wC++].to, yC = wC < zC.length ? zC[wC].from : FC
              } else {
                if (256 != RF[gC]) break;
                gC++
              } let GC = 1 == cC,
              vC = GC == (1 == (gC < FC ? RF[gC] : IC)) ? GC ? 1 : 2 : IC;
            for (let FC = gC, IC = wC, cC = IC ? zC[IC - 1].to : CC; FC > kC;) FC == cC && (FC = zC[--IC].from, cC = IC ? zC[IC - 1].to : CC), RF[--FC] = vC;
            kC = gC
          } else cC = gC, kC++
        }
      }
    }

    function ZF(CC, FC, zC, IC, wC, cC, gC) {
      let yC = IC % 2 ? 2 : 1;
      if (IC % 2 == wC % 2)
        for (let kC = FC, GC = 0; kC < zC;) {
          let FC = !0,
            vC = !1;
          if (GC == cC.length || kC < cC[GC].from) {
            let CC = RF[kC];
            CC != yC && (FC = !1, vC = 16 == CC)
          }
          let pC = FC || 1 != yC ? null : [],
            nC = FC ? IC : IC + 1,
            MC = kC;
          CC: for (;;)
            if (GC < cC.length && MC == cC[GC].from) {
              if (vC) break CC;
              let NC = cC[GC];
              if (!FC)
                for (let CC = NC.to, FC = GC + 1;;) {
                  if (CC == zC) break CC;
                  if (!(FC < cC.length && cC[FC].from == CC)) {
                    if (RF[CC] == yC) break CC;
                    break
                  }
                  CC = cC[FC++].to
                }
              if (GC++, pC) pC.push(NC);
              else {
                NC.from > kC && gC.push(new aF(kC, NC.from, nC)), EF(CC, NC.direction == iF != !(nC % 2) ? IC + 1 : IC, wC, NC.inner, NC.from, NC.to, gC), kC = NC.to
              }
              MC = NC.to
            } else {
              if (MC == zC || (FC ? RF[MC] != yC : RF[MC] == yC)) break;
              MC++
            } pC ? ZF(CC, kC, MC, IC + 1, wC, pC, gC) : kC < MC && gC.push(new aF(kC, MC, nC)), kC = MC
        } else
          for (let kC = zC, GC = cC.length; kC > FC;) {
            let zC = !0,
              vC = !1;
            if (!GC || kC > cC[GC - 1].to) {
              let CC = RF[kC - 1];
              CC != yC && (zC = !1, vC = 16 == CC)
            }
            let pC = zC || 1 != yC ? null : [],
              nC = zC ? IC : IC + 1,
              MC = kC;
            CC: for (;;)
              if (GC && MC == cC[GC - 1].to) {
                if (vC) break CC;
                let NC = cC[--GC];
                if (!zC)
                  for (let CC = NC.from, zC = GC;;) {
                    if (CC == FC) break CC;
                    if (!zC || cC[zC - 1].to != CC) {
                      if (RF[CC - 1] == yC) break CC;
                      break
                    }
                    CC = cC[--zC].from
                  }
                if (pC) pC.push(NC);
                else {
                  NC.to < kC && gC.push(new aF(NC.to, kC, nC)), EF(CC, NC.direction == iF != !(nC % 2) ? IC + 1 : IC, wC, NC.inner, NC.from, NC.to, gC), kC = NC.from
                }
                MC = NC.from
              } else {
                if (MC == FC || (zC ? RF[MC - 1] != yC : RF[MC - 1] == yC)) break;
                MC--
              } pC ? ZF(CC, MC, kC, IC + 1, wC, pC, gC) : MC < kC && gC.push(new aF(MC, kC, nC)), kC = MC
          }
    }

    function EF(CC, FC, zC, IC, wC, cC, gC) {
      let yC = FC % 2 ? 2 : 1;
      OF(CC, wC, cC, IC, yC), bF(CC, wC, cC, IC, yC), xF(wC, cC, IC, yC), ZF(CC, wC, cC, FC, zC, IC, gC)
    }

    function QF(CC, FC, zC) {
      if (!CC) return [new aF(0, 0, FC == tF ? 1 : 0)];
      if (FC == iF && !zC.length && !VF.test(CC)) return DF(CC.length);
      if (zC.length)
        for (; CC.length > RF.length;) RF[RF.length] = 256;
      let IC = [],
        wC = FC == iF ? 0 : 1;
      return EF(CC, wC, wC, zC, 0, CC.length, IC), IC
    }

    function DF(CC) {
      return [new aF(0, CC, 0)]
    }
    let uF = "";

    function qF(CC, FC, zC, wC, cC) {
      var gC;
      let yC = wC.head - CC.from,
        kC = aF.find(FC, yC, null !== (gC = wC.bidiLevel) && void 0 !== gC ? gC : -1, wC.assoc),
        GC = FC[kC],
        vC = GC.side(cC, zC);
      if (yC == vC) {
        let CC = kC += cC ? 1 : -1;
        if (CC < 0 || CC >= FC.length) return null;
        GC = FC[kC = CC], yC = GC.side(!cC, zC), vC = GC.side(cC, zC)
      }
      let pC = (0, IC.bb)(CC.text, yC, GC.forward(cC, zC));
      (pC < GC.from || pC > GC.to) && (pC = vC), uF = CC.text.slice(Math.min(yC, pC), Math.max(yC, pC));
      let nC = kC == (cC ? FC.length - 1 : 0) ? null : FC[kC + (cC ? 1 : -1)];
      return nC && pC == vC && nC.level + (cC ? 0 : 1) < GC.level ? IC.j.cursor(nC.side(!cC, zC) + CC.from, nC.forward(cC, zC) ? 1 : -1, nC.level) : IC.j.cursor(pC + CC.from, GC.forward(cC, zC) ? -1 : 1, GC.level)
    }

    function dF(CC, FC, zC) {
      for (let IC = FC; IC < zC; IC++) {
        let FC = WF(CC.charCodeAt(IC));
        if (1 == FC) return iF;
        if (2 == FC || 4 == FC) return tF
      }
      return iF
    }
    const hF = IC.l.define(),
      TF = IC.l.define(),
      BF = IC.l.define(),
      XF = IC.l.define(),
      mF = IC.l.define(),
      LF = IC.l.define(),
      lF = IC.l.define(),
      eF = IC.l.define(),
      sF = IC.l.define(),
      jF = IC.l.define({
        combine: CC => CC.some((CC => CC))
      }),
      KF = IC.l.define({
        combine: CC => CC.some((CC => CC))
      }),
      YF = IC.l.define();
    class rF {
      constructor(CC, FC, zC, IC, wC) {
        let cC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = CC, this.y = FC, this.x = zC, this.yMargin = IC, this.xMargin = wC, this.isSnapshot = cC
      }
      map(CC) {
        return CC.empty ? this : new rF(this.range.map(CC), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(CC) {
        return this.range.to <= CC.doc.length ? this : new rF(IC.j.cursor(CC.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const AF = IC.F.define({
        map: (CC, FC) => CC.map(FC)
      }),
      oF = IC.F.define();

    function Cz(CC, FC, zC) {
      let IC = CC.facet(XF);
      IC.length ? IC[0](FC) : window.onerror && window.onerror(String(FC), zC, void 0, void 0, FC) || (zC ? console.error(zC + ":", FC) : console.error(FC))
    }
    const Fz = IC.l.define({
      combine: CC => !CC.length || CC[0]
    });
    let zz = 0;
    const Iz = IC.l.define({
      combine: CC => CC.filter(((FC, zC) => {
        for (let IC = 0; IC < zC; IC++)
          if (CC[IC].plugin == FC.plugin) return !1;
        return !0
      }))
    });
    class wz {
      constructor(CC, FC, zC, IC, wC) {
        this.id = CC, this.create = FC, this.domEventHandlers = zC, this.domEventObservers = IC, this.baseExtensions = wC(this), this.extension = this.baseExtensions.concat(Iz.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(CC) {
        return this.baseExtensions.concat(Iz.of({
          plugin: this,
          arg: CC
        }))
      }
      static define(CC, FC) {
        const {
          eventHandlers: zC,
          eventObservers: IC,
          provide: wC,
          hw: cC
        } = FC || {};
        return new wz(zz++, CC, zC, IC, (CC => {
          let FC = [];
          return cC && FC.push(kz.of((FC => {
            let zC = FC.plugin(CC);
            return zC ? cC(zC) : DC.none
          }))), wC && FC.push(wC(CC)), FC
        }))
      }
      static fromClass(CC, FC) {
        return wz.define(((FC, zC) => new CC(FC, zC)), FC)
      }
    }
    class cz {
      constructor(CC) {
        this.spec = CC, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(CC) {
        if (this.value) {
          if (this.mustUpdate) {
            let CC = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(CC)
            } catch (FC) {
              if (Cz(CC.state, FC, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (zC) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(CC, this.spec.arg)
        } catch (FC) {
          Cz(CC.state, FC, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(CC) {
        var FC;
        if (null === (FC = this.value) || void 0 === FC ? void 0 : FC.destroy) try {
          this.value.destroy()
        } catch (zC) {
          Cz(CC.state, zC, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const gz = IC.l.define(),
      yz = IC.l.define(),
      kz = IC.l.define(),
      Gz = IC.l.define(),
      vz = IC.l.define(),
      pz = IC.l.define(),
      nz = IC.l.define();

    function Mz(CC, FC) {
      let zC = CC.state.facet(nz);
      if (!zC.length) return zC;
      let wC = zC.map((FC => FC instanceof Function ? FC(CC) : FC)),
        cC = [];
      return IC.y.spans(wC, FC.from, FC.to, {
        point() {},
        span(CC, zC, IC, wC) {
          let gC = CC - FC.from,
            yC = zC - FC.from,
            kC = cC;
          for (let cC = IC.length - 1; cC >= 0; cC--, wC--) {
            let CC, zC = IC[cC].spec.bidiIsolate;
            if (null == zC && (zC = dF(FC.text, gC, yC)), wC > 0 && kC.length && (CC = kC[kC.length - 1]).to == gC && CC.direction == zC) CC.to = yC, kC = CC.inner;
            else {
              let CC = {
                from: gC,
                to: yC,
                direction: zC,
                inner: []
              };
              kC.push(CC), kC = CC.inner
            }
          }
        }
      }), cC
    }
    const Nz = IC.l.define();

    function iz(CC) {
      let FC = 0,
        zC = 0,
        IC = 0,
        wC = 0;
      for (let cC of CC.state.facet(Nz)) {
        let gC = cC(CC);
        gC && (null != gC.left && (FC = Math.max(FC, gC.left)), null != gC.right && (zC = Math.max(zC, gC.right)), null != gC.top && (IC = Math.max(IC, gC.top)), null != gC.bottom && (wC = Math.max(wC, gC.bottom)))
      }
      return {
        left: FC,
        right: zC,
        top: IC,
        bottom: wC
      }
    }
    const tz = IC.l.define();
    class Jz {
      constructor(CC, FC, zC, IC) {
        this.fromA = CC, this.toA = FC, this.fromB = zC, this.toB = IC
      }
      join(CC) {
        return new Jz(Math.min(this.fromA, CC.fromA), Math.max(this.toA, CC.toA), Math.min(this.fromB, CC.fromB), Math.max(this.toB, CC.toB))
      }
      addToSet(CC) {
        let FC = CC.length,
          zC = this;
        for (; FC > 0; FC--) {
          let IC = CC[FC - 1];
          if (!(IC.fromA > zC.toA)) {
            if (IC.toA < zC.fromA) break;
            zC = zC.join(IC), CC.splice(FC - 1, 1)
          }
        }
        return CC.splice(FC, 0, zC), CC
      }
      static extendWithRanges(CC, FC) {
        if (0 == FC.length) return CC;
        let zC = [];
        for (let IC = 0, wC = 0, cC = 0;;) {
          let gC = IC < CC.length ? CC[IC].fromB : 1e9,
            yC = wC < FC.length ? FC[wC] : 1e9,
            kC = Math.min(gC, yC);
          if (1e9 == kC) break;
          let GC = kC + cC,
            vC = kC,
            pC = GC;
          for (;;)
            if (wC < FC.length && FC[wC] <= vC) {
              let zC = FC[wC + 1];
              wC += 2, vC = Math.max(vC, zC);
              for (let FC = IC; FC < CC.length && CC[FC].fromB <= vC; FC++) cC = CC[FC].toA - CC[FC].toB;
              pC = Math.max(pC, zC + cC)
            } else {
              if (!(IC < CC.length && CC[IC].fromB <= vC)) break;
              {
                let FC = CC[IC++];
                vC = Math.max(vC, FC.toB), pC = Math.max(pC, FC.toA), cC = FC.toA - FC.toB
              }
            } zC.push(new Jz(GC, pC, kC, vC))
        }
        return zC
      }
    }
    class fz {
      constructor(CC, FC, zC) {
        this.view = CC, this.state = FC, this.transactions = zC, this.flags = 0, this.startState = CC.state, this.changes = IC.ChangeSet.empty(this.startState.doc.length);
        for (let IC of zC) this.changes = this.changes.compose(IC.changes);
        let wC = [];
        this.changes.iterChangedRanges(((CC, FC, zC, IC) => wC.push(new Jz(CC, FC, zC, IC)))), this.changedRanges = wC
      }
      static create(CC, FC, zC) {
        return new fz(CC, FC, zC)
      }
      get viewportChanged() {
        return (4 & this.flags) > 0
      }
      get viewportMoved() {
        return (8 & this.flags) > 0
      }
      get heightChanged() {
        return (2 & this.flags) > 0
      }
      get geometryChanged() {
        return this.docChanged || (18 & this.flags) > 0
      }
      get focusChanged() {
        return (1 & this.flags) > 0
      }
      get docChanged() {
        return !this.changes.empty
      }
      get selectionSet() {
        return this.transactions.some((CC => CC.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const Uz = [];
    class Sz {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = CC, this.length = FC, this.flags = zC, this.parent = null, CC.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return Uz
      }
      isWidget() {
        return !1
      }
      get isHidden() {
        return !1
      }
      isComposite() {
        return !1
      }
      isLine() {
        return !1
      }
      isText() {
        return !1
      }
      isBlock() {
        return !1
      }
      get domAttrs() {
        return null
      }
      sync(CC) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let CC = this.domAttrs;
          CC && bC(this.dom, CC)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(CC) {
        this.dom = CC, CC.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let zC of this.children) {
          if (zC == CC) return FC;
          FC += zC.length + zC.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(CC) {
        return this.posBefore(CC) + CC.length
      }
      covers(CC) {
        return !0
      }
      coordsIn(CC, FC) {
        return null
      }
      domPosFor(CC, FC) {
        let zC = sC(this.dom),
          IC = this.length ? CC > 0 : FC > 0;
        return new MF(this.parent.dom, zC + (IC ? 1 : 0), 0 == CC || CC == this.length)
      }
      markDirty(CC) {
        this.flags &= -3, CC && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let CC = this; CC; CC = CC.parent)
          if (CC instanceof Vz) return CC;
        return null
      }
      static get(CC) {
        return CC.cmTile
      }
    }
    class Pz extends Sz {
      constructor(CC) {
        super(CC, 0), this._children = []
      }
      isComposite() {
        return !0
      }
      get children() {
        return this._children
      }
      get lastChild() {
        return this.children.length ? this.children[this.children.length - 1] : null
      }
      append(CC) {
        this.children.push(CC), CC.parent = this
      }
      sync(CC) {
        if (2 & this.flags) return;
        super.sync(CC);
        let FC, zC = this.dom,
          IC = null,
          wC = (null === CC || void 0 === CC ? void 0 : CC.node) == zC ? CC : null,
          cC = 0;
        for (let gC of this.children) {
          if (gC.sync(CC), cC += gC.length + gC.breakAfter, FC = IC ? IC.nextSibling : zC.firstChild, wC && FC != gC.dom && (wC.written = !0), gC.dom.parentNode == zC)
            for (; FC && FC != gC.dom;) FC = Wz(FC);
          else zC.insertBefore(gC.dom, FC);
          IC = gC.dom
        }
        for (FC = IC ? IC.nextSibling : zC.firstChild, wC && FC && (wC.written = !0); FC;) FC = Wz(FC);
        this.length = cC
      }
    }

    function Wz(CC) {
      let FC = CC.nextSibling;
      return CC.parentNode.removeChild(CC), FC
    }
    class Vz extends Pz {
      constructor(CC, FC) {
        super(FC), this.view = CC
      }
      owns(CC) {
        for (; CC; CC = CC.parent)
          if (CC == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(CC) {
        for (;;) {
          if (!CC) return null;
          let FC = Sz.get(CC);
          if (FC && this.owns(FC)) return FC;
          CC = CC.parentNode
        }
      }
      blockTiles(CC) {
        for (let FC = [], zC = this, IC = 0, wC = 0;;)
          if (IC == zC.children.length) {
            if (!FC.length) return;
            zC = zC.parent, zC.breakAfter && wC++, IC = FC.pop()
          } else {
            let cC = zC.children[IC++];
            if (cC instanceof az) FC.push(IC), zC = cC, IC = 0;
            else {
              let FC = wC + cC.length,
                zC = CC(cC, wC);
              if (void 0 !== zC) return zC;
              wC = FC + cC.breakAfter
            }
          }
      }
      resolveBlock(CC, FC) {
        let zC, IC, wC = -1,
          cC = -1;
        if (this.blockTiles(((gC, yC) => {
            let kC = yC + gC.length;
            if (CC >= yC && CC <= kC) {
              if (gC.isWidget() && FC >= -1 && FC <= 1) {
                if (32 & gC.flags) return !0;
                16 & gC.flags && (zC = void 0)
              }(yC < CC || CC == kC && (FC < -1 ? gC.length : gC.covers(1))) && (!zC || !gC.isWidget() && zC.isWidget()) && (zC = gC, wC = CC - yC), (kC > CC || CC == yC && (FC > 1 ? gC.length : gC.covers(-1))) && (!IC || !gC.isWidget() && IC.isWidget()) && (IC = gC, cC = CC - yC)
            }
          })), !zC && !IC) throw new Error("No tile at position " + CC);
        return zC && FC < 0 || !IC ? {
          tile: zC,
          offset: wC
        } : {
          tile: IC,
          offset: cC
        }
      }
    }
    class az extends Pz {
      constructor(CC, FC) {
        super(CC), this.wrapper = FC
      }
      isBlock() {
        return !0
      }
      covers(CC) {
        return !!this.children.length && (CC < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (CC, FC) {
        let zC = new az(FC || document.createElement(CC.tagName), CC);
        return FC || (zC.flags |= 4), zC
      }
    }
    class Hz extends Pz {
      constructor(CC, FC) {
        super(CC), this.attrs = FC
      }
      isLine() {
        return !0
      }
      static start(CC, FC, zC) {
        let IC = new Hz(FC || document.createElement("div"), CC);
        return FC && zC || (IC.flags |= 4), IC
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(CC, FC, zC) {
        let IC = null,
          wC = -1,
          cC = null,
          gC = -1;
        ! function CC(yC, kC) {
          for (let GC = 0, vC = 0; GC < yC.children.length && vC <= kC; GC++) {
            let pC = yC.children[GC],
              nC = vC + pC.length;
            nC >= kC && (pC.isComposite() ? CC(pC, kC - vC) : (!cC || cC.isHidden && (FC > 0 || zC && Oz(cC, pC))) && (nC > kC || 32 & pC.flags) ? (cC = pC, gC = kC - vC) : (vC < kC || 16 & pC.flags && !pC.isHidden) && (IC = pC, wC = kC - vC)), vC = nC
          }
        }(this, CC);
        let yC = (FC < 0 ? IC : cC) || IC || cC;
        return yC ? {
          tile: yC,
          offset: yC == IC ? wC : gC
        } : null
      }
      coordsIn(CC, FC) {
        let zC = this.resolveInline(CC, FC, !0);
        return zC ? zC.tile.coordsIn(Math.max(0, zC.offset), FC) : Rz(this)
      }
      domIn(CC, FC) {
        let zC = this.resolveInline(CC, FC);
        if (zC) {
          let {
            tile: CC,
            offset: IC
          } = zC;
          if (this.dom.contains(CC.dom)) return CC.isText() ? new MF(CC.dom, Math.min(CC.dom.nodeValue.length, IC)) : CC.domPosFor(IC, 16 & CC.flags ? 1 : 32 & CC.flags ? -1 : FC);
          let wC = zC.tile.parent,
            cC = !1;
          for (let FC of wC.children) {
            if (cC) return new MF(FC.dom, 0);
            FC == zC.tile && (cC = !0)
          }
        }
        return new MF(this.dom, 0)
      }
    }

    function Rz(CC) {
      let FC = CC.dom.lastChild;
      if (!FC) return CC.dom.getBoundingClientRect();
      let zC = lC(FC);
      return zC[zC.length - 1] || null
    }

    function Oz(CC, FC) {
      let zC = CC.coordsIn(0, 1),
        IC = FC.coordsIn(0, 1);
      return zC && IC && IC.top < zC.bottom
    }
    class bz extends Pz {
      constructor(CC, FC) {
        super(CC), this.mark = FC
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (CC, FC) {
        let zC = new bz(FC || document.createElement(CC.tagName), CC);
        return FC || (zC.flags |= 4), zC
      }
    }
    class xz extends Sz {
      constructor(CC, FC) {
        super(CC, FC.length), this.text = FC
      }
      sync(CC) {
        2 & this.flags || (super.sync(CC), this.dom.nodeValue != this.text && (CC && CC.node == this.dom && (CC.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(CC, FC) {
        let zC = this.dom.nodeValue.length;
        CC > zC && (CC = zC);
        let IC = CC,
          wC = CC,
          cC = 0;
        0 == CC && FC < 0 || CC == zC && FC >= 0 ? aC.chrome || aC.gecko || (CC ? (IC--, cC = 1) : wC < zC && (wC++, cC = -1)) : FC < 0 ? IC-- : wC < zC && wC++;
        let gC = gF(this.dom, IC, wC).getClientRects();
        if (!gC.length) return null;
        let yC = gC[(cC ? cC < 0 : FC >= 0) ? 0 : gC.length - 1];
        return aC.safari && !cC && 0 == yC.width && (yC = Array.prototype.find.call(gC, (CC => CC.width)) || yC), cC ? rC(yC, cC < 0) : yC || null
      }
      static of (CC, FC) {
        let zC = new xz(FC || document.createTextNode(CC), CC);
        return FC || (zC.flags |= 2), zC
      }
    }
    class Zz extends Sz {
      constructor(CC, FC, zC, IC) {
        super(CC, FC, IC), this.widget = zC
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(CC) {
        return !(48 & this.flags) && (this.flags & (CC < 0 ? 64 : 128)) > 0
      }
      coordsIn(CC, FC) {
        return this.coordsInWidget(CC, FC, !1)
      }
      coordsInWidget(CC, FC, zC) {
        let IC = this.widget.coordsAt(this.dom, CC, FC);
        if (IC) return IC;
        if (zC) return rC(this.dom.getBoundingClientRect(), this.length ? 0 == CC : FC <= 0);
        {
          let FC = this.dom.getClientRects(),
            zC = null;
          if (!FC.length) return null;
          let IC = !!(16 & this.flags) || !(32 & this.flags) && CC > 0;
          for (let wC = IC ? FC.length - 1 : 0; zC = FC[wC], !(CC > 0 ? 0 == wC : wC == FC.length - 1 || zC.top < zC.bottom); wC += IC ? -1 : 1);
          return rC(zC, !IC)
        }
      }
      get overrideDOMText() {
        if (!this.length) return IC.K.empty;
        let {
          root: CC
        } = this;
        if (!CC) return IC.K.empty;
        let FC = this.posAtStart;
        return CC.view.state.doc.slice(FC, FC + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (CC, FC, zC, IC, wC) {
        return wC || (wC = CC.toDOM(FC), CC.editable || (wC.contentEditable = "false")), new Zz(wC, zC, CC, IC)
      }
    }
    class Ez extends Sz {
      constructor(CC) {
        let FC = document.createElement("img");
        FC.className = "cm-widgetBuffer", FC.setAttribute("aria-hidden", "true"), super(FC, 0, CC)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return IC.K.empty
      }
      coordsIn(CC) {
        return this.dom.getBoundingClientRect()
      }
    }
    class Qz {
      constructor(CC) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = CC
      }
      advance(CC, FC, zC) {
        let {
          tile: IC,
          index: wC,
          beforeBreak: cC,
          parents: gC
        } = this;
        for (; CC || FC > 0;)
          if (IC.isComposite())
            if (cC) {
              if (!CC) break;
              zC && zC.break(), CC--, cC = !1
            } else if (wC == IC.children.length) {
          if (!CC && !gC.length) break;
          zC && zC.leave(IC), cC = !!IC.breakAfter, ({
            tile: IC,
            index: wC
          } = gC.pop()), wC++
        } else {
          let yC = IC.children[wC],
            kC = yC.breakAfter;
          !(FC > 0 ? yC.length <= CC : yC.length < CC) || zC && !1 === zC.skip(yC, 0, yC.length) && yC.isComposite ? (gC.push({
            tile: IC,
            index: wC
          }), IC = yC, wC = 0, zC && yC.isComposite() && zC.enter(yC)) : (cC = !!kC, wC++, CC -= yC.length)
        } else if (wC == IC.length) cC = !!IC.breakAfter, ({
          tile: IC,
          index: wC
        } = gC.pop()), wC++;
        else {
          if (!CC) break;
          {
            let FC = Math.min(CC, IC.length - wC);
            zC && zC.skip(IC, wC, wC + FC), CC -= FC, wC += FC
          }
        }
        return this.tile = IC, this.index = wC, this.beforeBreak = cC, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class Dz {
      constructor(CC, FC, zC, IC) {
        this.from = CC, this.to = FC, this.wrapper = zC, this.rank = IC
      }
    }
    class uz {
      constructor(CC, FC, zC) {
        this.cache = CC, this.root = FC, this.blockWrappers = zC, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(CC, FC, zC, IC) {
        var wC;
        this.flushBuffer();
        let cC = this.ensureMarks(FC, zC),
          gC = cC.lastChild;
        if (gC && gC.isText() && !(8 & gC.flags) && gC.length + CC.length < 512) {
          this.cache.reused.set(gC, 2), (cC.children[cC.children.length - 1] = new xz(gC.dom, gC.text + CC)).parent = cC
        } else cC.append(IC || xz.of(CC, null === (wC = this.cache.find(xz)) || void 0 === wC ? void 0 : wC.dom));
        this.pos += CC.length, this.afterWidget = null
      }
      addComposition(CC, FC) {
        let zC = this.curLine;
        zC.dom != FC.line.dom && (zC.setDOM(this.cache.reused.has(FC.line) ? ez(FC.line.dom) : FC.line.dom), this.cache.reused.set(FC.line, 2));
        let IC = zC;
        for (let gC = FC.marks.length - 1; gC >= 0; gC--) {
          let CC = FC.marks[gC],
            zC = IC.lastChild;
          if (zC instanceof bz && zC.mark.eq(CC.mark)) zC.dom != CC.dom && zC.setDOM(ez(CC.dom)), IC = zC;
          else {
            if (this.cache.reused.get(CC)) {
              let FC = Sz.get(CC.dom);
              FC && FC.setDOM(ez(CC.dom))
            }
            let FC = bz.of(CC.mark, CC.dom);
            IC.append(FC), IC = FC
          }
          this.cache.reused.set(CC, 2)
        }
        let wC = Sz.get(CC.text);
        wC && this.cache.reused.set(wC, 2);
        let cC = new xz(CC.text, CC.text.nodeValue);
        cC.flags |= 8, IC.append(cC)
      }
      addInlineWidget(CC, FC, zC) {
        let IC = this.afterWidget && 48 & CC.flags && (48 & this.afterWidget.flags) == (48 & CC.flags);
        IC || this.flushBuffer();
        let wC = this.ensureMarks(FC, zC);
        IC || 16 & CC.flags || wC.append(this.getBuffer(1)), wC.append(CC), this.pos += CC.length, this.afterWidget = CC
      }
      addMark(CC, FC, zC) {
        this.flushBuffer(), this.ensureMarks(FC, zC).append(CC), this.pos += CC.length, this.afterWidget = null
      }
      addBlockWidget(CC) {
        this.getBlockPos().append(CC), this.pos += CC.length, this.lastBlock = CC, this.endLine()
      }
      continueWidget(CC) {
        (this.afterWidget || this.lastBlock).length += CC, this.pos += CC
      }
      addLineStart(CC, FC) {
        var zC;
        CC || (CC = mz);
        let IC = Hz.start(CC, FC || (null === (zC = this.cache.find(Hz)) || void 0 === zC ? void 0 : zC.dom), !!FC);
        this.getBlockPos().append(this.lastBlock = this.curLine = IC)
      }
      addLine(CC) {
        this.getBlockPos().append(CC), this.pos += CC.length, this.lastBlock = CC, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(CC) {
        this.blockPosCovered() || this.addLineStart(CC)
      }
      ensureLine(CC) {
        this.curLine || this.addLineStart(CC)
      }
      ensureMarks(CC, FC) {
        var zC;
        let IC = this.curLine;
        for (let wC = CC.length - 1; wC >= 0; wC--) {
          let cC, gC = CC[wC];
          if (FC > 0 && (cC = IC.lastChild) && cC instanceof bz && cC.mark.eq(gC)) IC = cC, FC--;
          else {
            let CC = bz.of(gC, null === (zC = this.cache.find(bz, (CC => CC.mark.eq(gC)))) || void 0 === zC ? void 0 : zC.dom);
            IC.append(CC), IC = CC, FC = 0
          }
        }
        return IC
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let CC = this.curLine.lastChild;
          CC && Bz(this.curLine, !1) && ("BR" == CC.dom.nodeName || !CC.isWidget() || aC.ios && Bz(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(jz, 0, 32) || new Zz(jz.toDOM(), 0, jz, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let CC = this.wrappers.length - 1; CC >= 0; CC--) this.wrappers[CC].to < this.pos && this.wrappers.splice(CC, 1);
        for (let CC = this.blockWrappers; CC.value && CC.from <= this.pos; CC.next())
          if (CC.to >= this.pos) {
            let FC = new Dz(CC.from, CC.to, CC.value, CC.rank),
              zC = this.wrappers.length;
            for (; zC > 0 && (this.wrappers[zC - 1].rank - FC.rank || this.wrappers[zC - 1].to - FC.to) < 0;) zC--;
            this.wrappers.splice(zC, 0, FC)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var CC;
        this.updateBlockWrappers();
        let FC = this.root;
        for (let zC of this.wrappers) {
          let IC = FC.lastChild;
          if (zC.from < this.pos && IC instanceof az && IC.wrapper.eq(zC.wrapper)) FC = IC;
          else {
            let IC = az.of(zC.wrapper, null === (CC = this.cache.find(az, (CC => CC.wrapper.eq(zC.wrapper)))) || void 0 === CC ? void 0 : CC.dom);
            FC.append(IC), FC = IC
          }
        }
        return FC
      }
      blockPosCovered() {
        let CC = this.lastBlock;
        return null != CC && !CC.breakAfter && (!CC.isWidget() || (160 & CC.flags) > 0)
      }
      getBuffer(CC) {
        let FC = 2 | (CC < 0 ? 16 : 32),
          zC = this.cache.find(Ez, void 0, 1);
        return zC && (zC.flags = FC), zC || new Ez(FC)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class qz {
      constructor(CC) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = CC.iter()
      }
      skip(CC) {
        this.textOff + CC <= this.text.length ? this.textOff += CC : (this.skipCount += CC - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(CC) {
        if (this.textOff == this.text.length) {
          let {
            value: FC,
            lineBreak: zC,
            done: IC
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, IC) throw new Error("Ran out of text content when drawing inline views");
          this.text = FC;
          let wC = this.textOff = Math.min(CC, FC.length);
          return zC ? null : FC.slice(0, wC)
        }
        let FC = Math.min(this.text.length, this.textOff + CC),
          zC = this.text.slice(this.textOff, FC);
        return this.textOff = FC, zC
      }
    }
    const dz = [Zz, Hz, xz, bz, Ez, az, Vz];
    for (let Qy = 0; Qy < dz.length; Qy++) dz[Qy].bucket = Qy;
    class hz {
      constructor(CC) {
        this.view = CC, this.buckets = dz.map((() => [])), this.index = dz.map((() => 0)), this.reused = new Map
      }
      add(CC) {
        let FC = CC.constructor.bucket,
          zC = this.buckets[FC];
        zC.length < 6 ? zC.push(CC) : zC[this.index[FC] = (this.index[FC] + 1) % 6] = CC
      }
      find(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          IC = CC.bucket,
          wC = this.buckets[IC],
          cC = this.index[IC];
        for (let gC = wC.length - 1; gC >= 0; gC--) {
          let CC = (gC + cC) % wC.length,
            yC = wC[CC];
          if ((!FC || FC(yC)) && !this.reused.has(yC)) return wC.splice(CC, 1), CC < cC && this.index[IC]--, this.reused.set(yC, zC), yC
        }
        return null
      }
      findWidget(CC, FC, zC) {
        let IC = this.buckets[0];
        if (IC.length)
          for (let wC = 0, cC = 0;; wC++) {
            if (wC == IC.length) {
              if (cC) return null;
              cC = 1, wC = 0
            }
            let gC = IC[wC];
            if (!this.reused.has(gC) && (0 == cC ? gC.widget.compare(CC) : gC.widget.constructor == CC.constructor && CC.updateDOM(gC.dom, this.view, gC.widget))) return IC.splice(wC, 1), wC < this.index[0] && this.index[0]--, gC.widget == CC && gC.length == FC && (497 & gC.flags) == zC ? (this.reused.set(gC, 1), gC) : (this.reused.set(gC, 2), new Zz(gC.dom, FC, CC, -498 & gC.flags | zC))
          }
      }
      reuse(CC) {
        return this.reused.set(CC, 1), CC
      }
      maybeReuse(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(CC)) return this.reused.set(CC, FC), CC.dom
      }
      clear() {
        for (let CC = 0; CC < this.buckets.length; CC++) this.buckets[CC].length = this.index[CC] = 0
      }
    }
    class Tz {
      constructor(CC, FC, zC, wC, cC) {
        this.view = CC, this.hw = wC, this.disallowBlockEffectsFor = cC, this.openWidget = !1, this.openMarks = 0, this.cache = new hz(CC), this.text = new qz(CC.state.doc), this.builder = new uz(this.cache, new Vz(CC, CC.contentDOM), IC.y.iter(zC)), this.cache.reused.set(FC, 2), this.old = new Qz(FC), this.reuseWalker = {
          skip: (CC, FC, zC) => {
            if (this.cache.add(CC), CC.isComposite()) return !1
          },
          enter: CC => this.cache.add(CC),
          leave: () => {},
          break: () => {}
        }
      }
      run(CC, FC) {
        let zC = FC && this.getCompositionContext(FC.text);
        for (let IC = 0, wC = 0, cC = 0;;) {
          let gC = cC < CC.length ? CC[cC++] : null,
            yC = gC ? gC.fromA : this.old.root.length;
          if (yC > IC) {
            let CC = yC - IC;
            this.preserve(CC, !cC, !gC), IC = yC, wC += CC
          }
          if (!gC) break;
          FC && gC.fromA <= FC.range.fromA && gC.toA >= FC.range.toA ? (this.forward(gC.fromA, FC.range.fromA, FC.range.fromA < FC.range.toA ? 1 : -1), this.emit(wC, FC.range.fromB), this.cache.clear(), this.builder.addComposition(FC, zC), this.text.skip(FC.range.toB - FC.range.fromB), this.forward(FC.range.fromA, gC.toA), this.emit(FC.range.toB, gC.toB)) : (this.forward(gC.fromA, gC.toA), this.emit(wC, gC.toB)), wC = gC.toB, IC = gC.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(CC, FC, zC) {
        let IC = lz(this.old),
          wC = this.openMarks;
        this.old.advance(CC, zC ? 1 : -1, {
          skip: (CC, FC, zC) => {
            if (CC.isWidget())
              if (this.openWidget) this.builder.continueWidget(zC - FC);
              else {
                let cC = zC > 0 || FC < CC.length ? Zz.of(CC.widget, this.view, zC - FC, 496 & CC.flags, this.cache.maybeReuse(CC)) : this.cache.reuse(CC);
                256 & cC.flags ? (cC.flags &= -2, this.builder.addBlockWidget(cC)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(cC, IC, wC), wC = IC.length)
              }
            else if (CC.isText()) this.builder.ensureLine(null), FC || zC != CC.length || this.cache.reused.has(CC) ? (this.cache.add(CC), this.builder.addText(CC.text.slice(FC, zC), IC, wC)) : this.builder.addText(CC.text, IC, wC, this.cache.reuse(CC)), wC = IC.length;
            else if (CC.isLine()) CC.flags &= -2, this.cache.reused.set(CC, 1), this.builder.addLine(CC);
            else if (CC instanceof Ez) this.cache.add(CC);
            else {
              if (!(CC instanceof bz)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(CC, IC, wC), this.cache.reused.set(CC, 1), wC = IC.length
            }
            this.openWidget = !1
          },
          enter: CC => {
            CC.isLine() ? this.builder.addLineStart(CC.attrs, this.cache.maybeReuse(CC)) : (this.cache.add(CC), CC instanceof bz && IC.unshift(CC.mark)), this.openWidget = !1
          },
          leave: CC => {
            CC.isLine() ? IC.length && (IC.length = wC = 0) : CC instanceof bz && (IC.shift(), wC = Math.min(wC, IC.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(CC)
      }
      emit(CC, FC) {
        let zC = null,
          wC = this.builder,
          cC = 0,
          gC = IC.y.spans(this.hw, CC, FC, {
            point: (CC, FC, IC, gC, yC, kC) => {
              if (IC instanceof dC) {
                if (this.disallowBlockEffectsFor[kC]) {
                  if (IC.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (FC > this.view.state.doc.lineAt(CC).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (cC = gC.length, yC > gC.length) wC.continueWidget(FC - CC);
                else {
                  let cC = IC.widget || (IC.block ? sz.block : sz.inline),
                    kC = Xz(IC),
                    GC = this.cache.findWidget(cC, FC - CC, kC) || Zz.of(cC, this.view, FC - CC, kC);
                  IC.block ? (IC.startSide > 0 && wC.addLineStartIfNotCovered(zC), wC.addBlockWidget(GC)) : (wC.ensureLine(zC), wC.addInlineWidget(GC, gC, yC))
                }
                zC = null
              } else zC = Lz(zC, IC);
              FC > CC && this.text.skip(FC - CC)
            },
            span: (CC, FC, IC, cC) => {
              for (let gC = CC; gC < FC;) {
                let yC = this.text.next(Math.min(512, FC - gC));
                null == yC ? (wC.addLineStartIfNotCovered(zC), wC.addBreak(), gC++) : (wC.ensureLine(zC), wC.addText(yC, IC, gC == CC ? cC : IC.length), gC += yC.length), zC = null
              }
            }
          });
        wC.addLineStartIfNotCovered(zC), this.openWidget = gC > cC, this.openMarks = gC
      }
      forward(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        FC - CC <= 10 ? this.old.advance(FC - CC, zC, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(FC - CC - 10, -1), this.old.advance(5, zC, this.reuseWalker))
      }
      getCompositionContext(CC) {
        let FC = [],
          zC = null;
        for (let IC = CC.parentNode;; IC = IC.parentNode) {
          let CC = Sz.get(IC);
          if (IC == this.view.contentDOM) break;
          CC instanceof bz ? FC.push(CC) : (null === CC || void 0 === CC ? void 0 : CC.isLine()) ? zC = CC : CC instanceof az || ("DIV" != IC.nodeName || zC || IC == this.view.contentDOM ? zC || FC.push(bz.of(new uC({
            tagName: IC.nodeName.toLowerCase(),
            attributes: ZC(IC)
          }), IC)) : zC = new Hz(IC, mz))
        }
        return {
          line: zC,
          marks: FC
        }
      }
    }

    function Bz(CC, FC) {
      let zC = CC => {
        for (let IC of CC.children)
          if ((FC ? IC.isText() : IC.length) || zC(IC)) return !0;
        return !1
      };
      return zC(CC)
    }

    function Xz(CC) {
      let FC = CC.isReplace ? (CC.startSide < 0 ? 64 : 0) | (CC.endSide > 0 ? 128 : 0) : CC.startSide > 0 ? 32 : 16;
      return CC.block && (FC |= 256), FC
    }
    const mz = {
      class: "cm-line"
    };

    function Lz(CC, FC) {
      let zC = FC.spec.attributes,
        IC = FC.spec.class;
      return zC || IC ? (CC || (CC = {
        class: "cm-line"
      }), zC && HC(zC, CC), IC && (CC.class += " " + IC), CC) : CC
    }

    function lz(CC) {
      let FC = [];
      for (let zC = CC.parents.length; zC > 1; zC--) {
        let IC = zC == CC.parents.length ? CC.tile : CC.parents[zC].tile;
        IC instanceof bz && FC.push(IC.mark)
      }
      return FC
    }

    function ez(CC) {
      let FC = Sz.get(CC);
      return FC && FC.setDOM(CC.cloneNode()), CC
    }
    class sz extends EC {
      constructor(CC) {
        super(), this.tag = CC
      }
      eq(CC) {
        return CC.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(CC) {
        return CC.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    sz.inline = new sz("span"), sz.block = new sz("div");
    const jz = new class extends EC {
      toDOM() {
        return document.createElement("br")
      }
      get isHidden() {
        return !0
      }
      get editable() {
        return !0
      }
    };
    class Kz {
      constructor(CC) {
        this.view = CC, this.hw = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = DC.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new Vz(CC, CC.contentDOM), this.updateInner([new Jz(0, 0, 0, CC.state.doc.length)], null)
      }
      update(CC) {
        var FC;
        let zC = CC.changedRanges;
        this.minWidth > 0 && zC.length && (zC.every((CC => {
          let {
            fromA: FC,
            toA: zC
          } = CC;
          return zC < this.minWidthFrom || FC > this.minWidthTo
        })) ? (this.minWidthFrom = CC.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = CC.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(CC);
        let IC = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (FC = this.domChanged) || void 0 === FC ? void 0 : FC.newSel) ? IC = this.domChanged.newSel.head : cI(CC.changes, this.hasComposition) || CC.selectionSet || (IC = CC.state.selection.main.head));
        let wC = IC > -1 ? Az(this.view, CC.changes, IC) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: FC,
            to: IC
          } = this.hasComposition;
          zC = new Jz(FC, IC, CC.changes.mapPos(FC, -1), CC.changes.mapPos(IC, 1)).addToSet(zC.slice())
        }
        this.hasComposition = wC ? {
          from: wC.range.fromB,
          to: wC.range.toB
        } : null, (aC.ie || aC.chrome) && !wC && CC && CC.state.doc.lines != CC.startState.doc.lines && (this.forceSelection = !0);
        let cC = this.hw,
          gC = this.blockWrappers;
        this.updateDeco();
        let yC = FI(cC, this.hw, CC.changes);
        yC.length && (zC = Jz.extendWithRanges(zC, yC));
        let kC = II(gC, this.blockWrappers, CC.changes);
        return kC.length && (zC = Jz.extendWithRanges(zC, kC)), wC && !zC.some((CC => CC.fromA <= wC.range.fromA && CC.toA >= wC.range.toA)) && (zC = wC.range.addToSet(zC.slice())), !(2 & this.tile.flags && 0 == zC.length) && (this.updateInner(zC, wC), CC.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(CC, FC) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: zC
        } = this.view;
        zC.ignore((() => {
          if (FC || CC.length) {
            let zC = this.tile,
              IC = new Tz(this.view, zC, this.blockWrappers, this.hw, this.dynamicDecorationMap);
            FC && Sz.get(FC.text) && IC.cache.reused.set(Sz.get(FC.text), 2), this.tile = IC.run(CC, FC), Yz(zC, IC.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let IC = aC.chrome || aC.ios ? {
            node: zC.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(IC), !IC || !IC.written && zC.selectionRange.focusNode == IC.node && this.tile.dom.contains(IC.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let IC = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let wC of this.tile.children) wC.isWidget() && wC.widget instanceof gI && IC.push(wC.dom);
        zC.updateGaps(IC)
      }
      updateEditContextFormatting(CC) {
        this.editContextFormatting = this.editContextFormatting.map(CC.changes);
        for (let FC of CC.transactions)
          for (let CC of FC.effects) CC.is(oF) && (this.editContextFormatting = CC.value)
      }
      updateSelection() {
        let CC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: FC
        } = this.tile, zC = this.view.root.activeElement, IC = zC == FC, wC = !IC && !(this.view.state.facet(Fz) || FC.tabIndex > -1) && LC(FC, this.view.observer.selectionRange) && !(zC && FC.contains(zC));
        if (!(IC || CC || wC)) return;
        let cC = this.forceSelection;
        this.forceSelection = !1;
        let gC, yC, kC = this.view.state.selection.main;
        if (kC.empty ? yC = gC = this.inlineDOMNearPos(kC.anchor, kC.assoc || 1) : (yC = this.inlineDOMNearPos(kC.head, kC.head == kC.from ? 1 : -1), gC = this.inlineDOMNearPos(kC.anchor, kC.anchor == kC.from ? 1 : -1)), aC.gecko && kC.empty && !this.hasComposition && (1 == (GC = gC).node.nodeType && GC.node.firstChild && (0 == GC.offset || "false" == GC.node.childNodes[GC.offset - 1].contentEditable) && (GC.offset == GC.node.childNodes.length || "false" == GC.node.childNodes[GC.offset].contentEditable))) {
          let CC = document.createTextNode("");
          this.view.observer.ignore((() => gC.node.insertBefore(CC, gC.node.childNodes[gC.offset] || null))), gC = yC = new MF(CC, 0), cC = !0
        }
        var GC;
        let vC = this.view.observer.selectionRange;
        !cC && vC.focusNode && (eC(gC.node, gC.offset, vC.anchorNode, vC.anchorOffset) && eC(yC.node, yC.offset, vC.focusNode, vC.focusOffset) || this.suppressWidgetCursorChange(vC, kC)) || (this.view.observer.ignore((() => {
          aC.android && aC.chrome && FC.contains(vC.focusNode) && wI(vC.focusNode, FC) && (FC.blur(), FC.focus({
            preventScroll: !0
          }));
          let CC = XC(this.view.root);
          if (CC)
            if (kC.empty) {
              if (aC.gecko) {
                let CC = oz(gC.node, gC.offset);
                if (CC && 3 != CC) {
                  let FC = (1 == CC ? pF : nF)(gC.node, gC.offset);
                  FC && (gC = new MF(FC.node, FC.offset))
                }
              }
              CC.collapse(gC.node, gC.offset), null != kC.bidiLevel && void 0 !== CC.caretBidiLevel && (CC.caretBidiLevel = kC.bidiLevel)
            } else if (CC.extend) {
            CC.collapse(gC.node, gC.offset);
            try {
              CC.extend(yC.node, yC.offset)
            } catch (IC) {}
          } else {
            let FC = document.createRange();
            kC.anchor > kC.head && ([gC, yC] = [yC, gC]), FC.setEnd(yC.node, yC.offset), FC.setStart(gC.node, gC.offset), CC.removeAllRanges(), CC.addRange(FC)
          } else;
          wC && this.view.root.activeElement == FC && (FC.blur(), zC && zC.focus())
        })), this.view.observer.setSelectionRange(gC, yC)), this.impreciseAnchor = gC.precise ? null : new MF(vC.anchorNode, vC.anchorOffset), this.impreciseHead = yC.precise ? null : new MF(vC.focusNode, vC.focusOffset)
      }
      suppressWidgetCursorChange(CC, FC) {
        return this.hasComposition && FC.empty && eC(CC.focusNode, CC.focusOffset, CC.anchorNode, CC.anchorOffset) && this.posFromDOM(CC.focusNode, CC.focusOffset) == FC.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: CC
        } = this, FC = CC.state.selection.main, zC = XC(CC.root), {
          anchorNode: IC,
          anchorOffset: wC
        } = CC.observer.selectionRange;
        if (!zC || !FC.empty || !FC.assoc || !zC.modify) return;
        let cC = this.lineAt(FC.head, FC.assoc);
        if (!cC) return;
        let gC = cC.posAtStart;
        if (FC.head == gC || FC.head == gC + cC.length) return;
        let yC = this.coordsAt(FC.head, -1),
          kC = this.coordsAt(FC.head, 1);
        if (!yC || !kC || yC.bottom > kC.top) return;
        let GC = this.domAtPos(FC.head + FC.assoc, FC.assoc);
        zC.collapse(GC.node, GC.offset), zC.modify("move", FC.assoc < 0 ? "forward" : "backward", "lineboundary"), CC.observer.readSelectionRange();
        let vC = CC.observer.selectionRange;
        CC.docView.posFromDOM(vC.anchorNode, vC.anchorOffset) != FC.from && zC.collapse(IC, wC)
      }
      posFromDOM(CC, FC) {
        let zC = this.tile.nearest(CC);
        if (!zC) return 2 & this.tile.dom.compareDocumentPosition(CC) ? 0 : this.view.state.doc.length;
        let IC = zC.posAtStart;
        if (!zC.isComposite()) return zC.isText() ? CC == zC.dom ? IC + FC : IC + (FC ? zC.length : 0) : IC;
        {
          let wC;
          if (CC == zC.dom) wC = zC.dom.childNodes[FC];
          else {
            let IC = 0 == YC(CC) ? 0 : 0 == FC ? -1 : 1;
            for (;;) {
              let FC = CC.parentNode;
              if (FC == zC.dom) break;
              0 == IC && FC.firstChild != FC.lastChild && (IC = CC == FC.firstChild ? -1 : 1), CC = FC
            }
            wC = IC < 0 ? CC : CC.nextSibling
          }
          if (wC == zC.dom.firstChild) return IC;
          for (; wC && !Sz.get(wC);) wC = wC.nextSibling;
          if (!wC) return IC + zC.length;
          for (let CC = 0, FC = IC;; CC++) {
            let IC = zC.children[CC];
            if (IC.dom == wC) return FC;
            FC += IC.length + IC.breakAfter
          }
        }
      }
      domAtPos(CC, FC) {
        let {
          tile: zC,
          offset: IC
        } = this.tile.resolveBlock(CC, FC);
        return zC.isWidget() ? zC.domPosFor(CC, FC) : zC.domIn(IC, FC)
      }
      inlineDOMNearPos(CC, FC) {
        let zC, IC, wC = -1,
          cC = !1,
          gC = -1,
          yC = !1;
        return this.tile.blockTiles(((FC, kC) => {
          if (FC.isWidget()) {
            if (32 & FC.flags && kC >= CC) return !0;
            16 & FC.flags && (cC = !0)
          } else {
            let GC = kC + FC.length;
            if (kC <= CC && (zC = FC, wC = CC - kC, cC = GC < CC), GC >= CC && !IC && (IC = FC, gC = CC - kC, yC = kC > CC), kC > CC && IC) return !0
          }
        })), zC || IC ? (cC && IC ? zC = null : yC && zC && (IC = null), zC && FC < 0 || !IC ? zC.domIn(wC, FC) : IC.domIn(gC, FC)) : this.domAtPos(CC, FC)
      }
      coordsAt(CC, FC) {
        let {
          tile: zC,
          offset: IC
        } = this.tile.resolveBlock(CC, FC);
        return zC.isWidget() ? zC.widget instanceof gI ? null : zC.coordsInWidget(IC, FC, !0) : zC.coordsIn(IC, FC)
      }
      lineAt(CC, FC) {
        let {
          tile: zC
        } = this.tile.resolveBlock(CC, FC);
        return zC.isLine() ? zC : null
      }
      coordsForChar(CC) {
        let {
          tile: FC,
          offset: zC
        } = this.tile.resolveBlock(CC, 1);
        if (!FC.isLine()) return null;
        return function CC(FC, zC) {
          if (FC.isComposite())
            for (let IC of FC.children) {
              if (IC.length >= zC) {
                let FC = CC(IC, zC);
                if (FC) return FC
              }
              if ((zC -= IC.length) < 0) break
            } else if (FC.isText() && zC < FC.length) {
              let CC = (0, IC.bb)(FC.text, zC);
              if (CC == zC) return null;
              let wC = gF(FC.dom, zC, CC).getClientRects();
              for (let FC = 0; FC < wC.length; FC++) {
                let CC = wC[FC];
                if (FC == wC.length - 1 || CC.top < CC.bottom && CC.left < CC.right) return CC
              }
            } return null
        }(FC, zC)
      }
      measureVisibleLineHeights(CC) {
        let FC = [],
          {
            from: zC,
            to: IC
          } = CC,
          wC = this.view.contentDOM.clientWidth,
          cC = wC > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          gC = -1,
          yC = this.view.textDirection == NF.LTR,
          kC = 0,
          GC = (CC, vC, pC) => {
            for (let nC = 0; nC < CC.children.length && !(vC > IC); nC++) {
              let IC = CC.children[nC],
                MC = vC + IC.length,
                NC = IC.dom.getBoundingClientRect(),
                {
                  height: iC
                } = NC;
              if (pC && !nC && (kC += NC.top - pC.top), IC instanceof az) MC > zC && GC(IC, vC, NC);
              else if (vC >= zC && (kC > 0 && FC.push(-kC), FC.push(iC + kC), kC = 0, cC)) {
                let CC = IC.dom.lastChild,
                  FC = CC ? lC(CC) : [];
                if (FC.length) {
                  let CC = FC[FC.length - 1],
                    zC = yC ? CC.right - NC.left : NC.right - CC.left;
                  zC > gC && (gC = zC, this.minWidth = wC, this.minWidthFrom = vC, this.minWidthTo = MC)
                }
              }
              pC && nC == CC.children.length - 1 && (kC += pC.bottom - NC.bottom), vC = MC + IC.breakAfter
            }
          };
        return GC(this.tile, 0, null), FC
      }
      textDirectionAt(CC) {
        let {
          tile: FC
        } = this.tile.resolveBlock(CC, 1);
        return "rtl" == getComputedStyle(FC.dom).direction ? NF.RTL : NF.LTR
      }
      measureTextSize() {
        let CC = this.tile.blockTiles((CC => {
          if (CC.isLine() && CC.children.length && CC.length <= 20) {
            let FC, zC = 0;
            for (let IC of CC.children) {
              if (!IC.isText() || /[^ -~]/.test(IC.text)) return;
              let CC = lC(IC.dom);
              if (1 != CC.length) return;
              zC += CC[0].width, FC = CC[0].height
            }
            if (zC) return {
              lineHeight: CC.dom.getBoundingClientRect().height,
              charWidth: zC / CC.length,
              textHeight: FC
            }
          }
        }));
        if (CC) return CC;
        let FC, zC, IC, wC = document.createElement("div");
        return wC.className = "cm-line", wC.style.width = "99999px", wC.style.position = "absolute", wC.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(wC);
          let CC = lC(wC.firstChild)[0];
          FC = wC.getBoundingClientRect().height, zC = CC && CC.width ? CC.width / 27 : 7, IC = CC && CC.height ? CC.height : FC, wC.remove()
        })), {
          lineHeight: FC,
          charWidth: zC,
          textHeight: IC
        }
      }
      computeBlockGapDeco() {
        let CC = [],
          FC = this.view.viewState;
        for (let zC = 0, IC = 0;; IC++) {
          let wC = IC == FC.viewports.length ? null : FC.viewports[IC],
            cC = wC ? wC.from - 1 : this.view.state.doc.length;
          if (cC > zC) {
            let IC = (FC.lineBlockAt(cC).bottom - FC.lineBlockAt(zC).top) / this.view.scaleY;
            CC.push(DC.replace({
              widget: new gI(IC),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(zC, cC))
          }
          if (!wC) break;
          zC = wC.to + 1
        }
        return DC.set(CC)
      }
      updateDeco() {
        let CC = 1,
          FC = this.view.state.facet(kz).map((FC => (this.dynamicDecorationMap[CC++] = "function" == typeof FC) ? FC(this.view) : FC)),
          zC = !1,
          wC = this.view.state.facet(vz).map(((CC, FC) => {
            let IC = "function" == typeof CC;
            return IC && (zC = !0), IC ? CC(this.view) : CC
          }));
        for (wC.length && (this.dynamicDecorationMap[CC++] = zC, FC.push(IC.y.join(wC))), this.hw = [this.editContextFormatting, ...FC, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; CC < this.hw.length;) this.dynamicDecorationMap[CC++] = !1;
        this.blockWrappers = this.view.state.facet(Gz).map((CC => "function" == typeof CC ? CC(this.view) : CC))
      }
      scrollIntoView(CC) {
        var FC;
        if (CC.isSnapshot) {
          let FC = this.view.viewState.lineBlockAt(CC.range.head);
          return this.view.scrollDOM.scrollTop = FC.top - CC.yMargin, void(this.view.scrollDOM.scrollLeft = CC.xMargin)
        }
        for (let vC of this.view.state.facet(YF)) try {
          if (vC(this.view, CC.range, CC)) return !0
        } catch (GC) {
          Cz(this.view.state, GC, "scroll handler")
        }
        let zC, {
            range: IC
          } = CC,
          wC = this.coordsAt(IC.head, null !== (FC = IC.assoc) && void 0 !== FC ? FC : IC.empty ? 0 : IC.head > IC.anchor ? -1 : 1);
        if (!wC) return;
        !IC.empty && (zC = this.coordsAt(IC.anchor, IC.anchor > IC.head ? -1 : 1)) && (wC = {
          left: Math.min(wC.left, zC.left),
          top: Math.min(wC.top, zC.top),
          right: Math.max(wC.right, zC.right),
          bottom: Math.max(wC.bottom, zC.bottom)
        });
        let cC = iz(this.view),
          gC = {
            left: wC.left - cC.left,
            top: wC.top - cC.top,
            right: wC.right + cC.right,
            bottom: wC.bottom + cC.bottom
          },
          {
            offsetWidth: yC,
            offsetHeight: kC
          } = this.view.scrollDOM;
        if (CF(this.view.scrollDOM, gC, IC.head < IC.anchor ? -1 : 1, CC.x, CC.y, Math.max(Math.min(CC.xMargin, yC), -yC), Math.max(Math.min(CC.yMargin, kC), -kC), this.view.textDirection == NF.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (wC.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || wC.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let CC = this.view.docView.lineAt(IC.head, 1);
          CC && CC.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(CC) {
        let FC = CC => CC.isWidget() || CC.children.some(FC);
        return FC(this.tile.resolveBlock(CC, 1).tile)
      }
      destroy() {
        Yz(this.tile)
      }
    }

    function Yz(CC, FC) {
      let zC = null === FC || void 0 === FC ? void 0 : FC.get(CC);
      if (1 != zC) {
        null == zC && CC.destroy();
        for (let zC of CC.children) Yz(zC, FC)
      }
    }

    function rz(CC, FC) {
      let zC = CC.observer.selectionRange;
      if (!zC.focusNode) return null;
      let IC = pF(zC.focusNode, zC.focusOffset),
        wC = nF(zC.focusNode, zC.focusOffset),
        cC = IC || wC;
      if (wC && IC && wC.node != IC.node) {
        let FC = Sz.get(wC.node);
        if (!FC || FC.isText() && FC.text != wC.node.nodeValue) cC = wC;
        else if (CC.docView.lastCompositionAfterCursor) {
          let CC = Sz.get(IC.node);
          !CC || CC.isText() && CC.text != IC.node.nodeValue || (cC = wC)
        }
      }
      if (CC.docView.lastCompositionAfterCursor = cC != IC, !cC) return null;
      let gC = FC - cC.offset;
      return {
        from: gC,
        to: gC + cC.node.nodeValue.length,
        node: cC.node
      }
    }

    function Az(CC, FC, zC) {
      let IC = rz(CC, zC);
      if (!IC) return null;
      let {
        node: wC,
        from: cC,
        to: gC
      } = IC, yC = wC.nodeValue;
      if (/[\n\r]/.test(yC)) return null;
      if (CC.state.doc.sliceString(IC.from, IC.to) != yC) return null;
      let kC = FC.invertedDesc;
      return {
        range: new Jz(kC.mapPos(cC), kC.mapPos(gC), cC, gC),
        text: wC
      }
    }

    function oz(CC, FC) {
      return 1 != CC.nodeType ? 0 : (FC && "false" == CC.childNodes[FC - 1].contentEditable ? 1 : 0) | (FC < CC.childNodes.length && "false" == CC.childNodes[FC].contentEditable ? 2 : 0)
    }
    let CI = class {
      constructor() {
        this.changes = []
      }
      compareRange(CC, FC) {
        TC(CC, FC, this.changes)
      }
      comparePoint(CC, FC) {
        TC(CC, FC, this.changes)
      }
      boundChange(CC) {
        TC(CC, CC, this.changes)
      }
    };

    function FI(CC, FC, zC) {
      let wC = new CI;
      return IC.y.compare(CC, FC, zC, wC), wC.changes
    }
    class zI {
      constructor() {
        this.changes = []
      }
      compareRange(CC, FC) {
        TC(CC, FC, this.changes)
      }
      comparePoint() {}
      boundChange(CC) {
        TC(CC, CC, this.changes)
      }
    }

    function II(CC, FC, zC) {
      let wC = new zI;
      return IC.y.compare(CC, FC, zC, wC), wC.changes
    }

    function wI(CC, FC) {
      for (let zC = CC; zC && zC != FC; zC = zC.assignedSlot || zC.parentNode)
        if (1 == zC.nodeType && "false" == zC.contentEditable) return !0;
      return !1
    }

    function cI(CC, FC) {
      let zC = !1;
      return FC && CC.iterChangedRanges(((CC, IC) => {
        CC < FC.to && IC > FC.from && (zC = !0)
      })), zC
    }
    class gI extends EC {
      constructor(CC) {
        super(), this.height = CC
      }
      toDOM() {
        let CC = document.createElement("div");
        return CC.className = "cm-gap", this.updateDOM(CC), CC
      }
      eq(CC) {
        return CC.height == this.height
      }
      updateDOM(CC) {
        return CC.style.height = this.height + "px", !0
      }
      get editable() {
        return !0
      }
      get estimatedHeight() {
        return this.height
      }
      ignoreEvent() {
        return !1
      }
    }

    function yI(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
        wC = CC.charCategorizer(FC),
        cC = CC.doc.lineAt(FC),
        gC = FC - cC.from;
      if (0 == cC.length) return IC.j.cursor(FC);
      0 == gC ? zC = 1 : gC == cC.length && (zC = -1);
      let yC = gC,
        kC = gC;
      zC < 0 ? yC = (0, IC.bb)(cC.text, gC, !1) : kC = (0, IC.bb)(cC.text, gC);
      let GC = wC(cC.text.slice(yC, kC));
      for (; yC > 0;) {
        let CC = (0, IC.bb)(cC.text, yC, !1);
        if (wC(cC.text.slice(CC, yC)) != GC) break;
        yC = CC
      }
      for (; kC < cC.length;) {
        let CC = (0, IC.bb)(cC.text, kC);
        if (wC(cC.text.slice(kC, CC)) != GC) break;
        kC = CC
      }
      return IC.j.range(yC + cC.from, kC + cC.from)
    }

    function kI(CC, FC, zC, wC, cC) {
      let gC = Math.round((wC - FC.left) * CC.defaultCharacterWidth);
      if (CC.lineWrapping && zC.height > 1.5 * CC.defaultLineHeight) {
        let FC = CC.viewState.heightOracle.textHeight;
        gC += Math.floor((cC - zC.top - .5 * (CC.defaultLineHeight - FC)) / FC) * CC.viewState.heightOracle.lineLength
      }
      let yC = CC.state.sliceDoc(zC.from, zC.to);
      return zC.from + (0, IC.fb)(yC, gC, CC.state.tabSize)
    }

    function GI(CC, FC, zC) {
      let IC = CC.lineBlockAt(FC);
      if (Array.isArray(IC.type)) {
        let CC;
        for (let wC of IC.type) {
          if (wC.from > FC) break;
          if (!(wC.to < FC)) {
            if (wC.from < FC && wC.to > FC) return wC;
            CC && (wC.type != QC.Text || CC.type == wC.type && !(zC < 0 ? wC.from < FC : wC.to > FC)) || (CC = wC)
          }
        }
        return CC || IC
      }
      return IC
    }

    function vI(CC, FC, zC, wC) {
      let cC = GI(CC, FC.head, FC.assoc || -1),
        gC = wC && cC.type == QC.Text && (CC.lineWrapping || cC.widgetLineBreaks) ? CC.coordsAtPos(FC.assoc < 0 && FC.head > cC.from ? FC.head - 1 : FC.head) : null;
      if (gC) {
        let FC = CC.dom.getBoundingClientRect(),
          wC = CC.textDirectionAt(cC.from),
          yC = CC.posAtCoords({
            x: zC == (wC == NF.LTR) ? FC.right - 1 : FC.left + 1,
            y: (gC.top + gC.bottom) / 2
          });
        if (null != yC) return IC.j.cursor(yC, zC ? -1 : 1)
      }
      return IC.j.cursor(zC ? cC.to : cC.from, zC ? -1 : 1)
    }

    function pI(CC, FC, zC, IC) {
      let wC = CC.state.doc.lineAt(FC.head),
        cC = CC.bidiSpans(wC),
        gC = CC.textDirectionAt(wC.from);
      for (let yC = FC, kC = null;;) {
        let FC = qF(wC, cC, gC, yC, zC),
          GC = uF;
        if (!FC) {
          if (wC.number == (zC ? CC.state.doc.lines : 1)) return yC;
          GC = "\n", wC = CC.state.doc.line(wC.number + (zC ? 1 : -1)), cC = CC.bidiSpans(wC), FC = CC.visualLineSide(wC, !zC)
        }
        if (kC) {
          if (!kC(GC)) return yC
        } else {
          if (!IC) return FC;
          kC = IC(GC)
        }
        yC = FC
      }
    }

    function nI(CC, FC, zC) {
      let wC = CC.state.charCategorizer(FC),
        cC = wC(zC);
      return CC => {
        let FC = wC(CC);
        return cC == IC.f.Space && (cC = FC), cC == FC
      }
    }

    function MI(CC, FC, zC, wC) {
      let cC = FC.head,
        gC = zC ? 1 : -1;
      if (cC == (zC ? CC.state.doc.length : 0)) return IC.j.cursor(cC, FC.assoc);
      let yC, kC = FC.goalColumn,
        GC = CC.contentDOM.getBoundingClientRect(),
        vC = CC.coordsAtPos(cC, FC.assoc || ((FC.empty ? zC : FC.head == FC.from) ? 1 : -1)),
        pC = CC.documentTop;
      if (vC) null == kC && (kC = vC.left - GC.left), yC = gC < 0 ? vC.top : vC.bottom;
      else {
        let FC = CC.viewState.lineBlockAt(cC);
        null == kC && (kC = Math.min(GC.right - GC.left, CC.defaultCharacterWidth * (cC - FC.from))), yC = (gC < 0 ? FC.top : FC.bottom) + pC
      }
      let nC = GC.left + kC,
        MC = CC.viewState.heightOracle.textHeight >> 1,
        NC = null !== wC && void 0 !== wC ? wC : MC;
      for (let iC = 0;; iC += MC) {
        let FC = yC + (NC + iC) * gC,
          wC = fI(CC, {
            x: nC,
            y: FC
          }, !1, gC);
        if (zC ? FC > GC.bottom : FC < GC.top) return IC.j.cursor(wC.pos, wC.assoc);
        let cC = CC.coordsAtPos(wC.pos, wC.assoc),
          vC = cC ? (cC.top + cC.bottom) / 2 : 0;
        if (!cC || (zC ? vC > yC : vC < yC)) return IC.j.cursor(wC.pos, wC.assoc, void 0, kC)
      }
    }

    function NI(CC, FC, zC) {
      for (;;) {
        let IC = 0;
        for (let wC of CC) wC.between(FC - 1, FC + 1, ((CC, wC, cC) => {
          if (FC > CC && FC < wC) {
            let cC = IC || zC || (FC - CC < wC - FC ? -1 : 1);
            FC = cC < 0 ? CC : wC, IC = cC
          }
        }));
        if (!IC) return FC
      }
    }

    function iI(CC, FC) {
      let zC = null;
      for (let wC = 0; wC < FC.Tn.length; wC++) {
        let cC = FC.Tn[wC],
          gC = null;
        if (cC.empty) {
          let FC = NI(CC, cC.from, 0);
          FC != cC.from && (gC = IC.j.cursor(FC, -1))
        } else {
          let FC = NI(CC, cC.from, -1),
            zC = NI(CC, cC.to, 1);
          FC == cC.from && zC == cC.to || (gC = IC.j.range(cC.from == cC.anchor ? FC : zC, cC.from == cC.head ? FC : zC))
        }
        gC && (zC || (zC = FC.Tn.slice()), zC[wC] = gC)
      }
      return zC ? IC.j.create(zC, FC.mainIndex) : FC
    }

    function tI(CC, FC, zC) {
      let wC = NI(CC.state.facet(pz).map((FC => FC(CC))), zC.from, FC.head > zC.from ? -1 : 1);
      return wC == zC.from ? zC : IC.j.cursor(wC, wC < zC.from ? 1 : -1)
    }
    class JI {
      constructor(CC, FC) {
        this.pos = CC, this.assoc = FC
      }
    }

    function fI(CC, FC, zC, IC) {
      let wC, cC = CC.contentDOM.getBoundingClientRect(),
        gC = cC.top + CC.viewState.paddingTop,
        {
          x: yC,
          y: kC
        } = FC,
        GC = kC - gC;
      for (;;) {
        if (GC < 0) return new JI(0, 1);
        if (GC > CC.viewState.docHeight) return new JI(CC.state.doc.length, -1);
        if (wC = CC.elementAtHeight(GC), null == IC) break;
        if (wC.type == QC.Text) {
          if (IC < 0 ? wC.to < CC.viewport.from : wC.from > CC.viewport.to) break;
          let FC = CC.docView.coordsAt(IC < 0 ? wC.from : wC.to, IC > 0 ? -1 : 1);
          if (FC && (IC < 0 ? FC.top <= GC + gC : FC.bottom >= GC + gC)) break
        }
        let FC = CC.viewState.heightOracle.textHeight / 2;
        GC = IC > 0 ? wC.bottom + FC : wC.top - FC
      }
      if (CC.viewport.from >= wC.to || CC.viewport.to <= wC.from) {
        if (zC) return null;
        if (wC.type == QC.Text) {
          let FC = kI(CC, cC, wC, yC, kC);
          return new JI(FC, FC == wC.from ? 1 : -1)
        }
      }
      if (wC.type != QC.Text) return GC < (wC.top + wC.bottom) / 2 ? new JI(wC.from, 1) : new JI(wC.to, -1);
      let vC = CC.docView.lineAt(wC.from, 2);
      return vC && vC.length == wC.length || (vC = CC.docView.lineAt(wC.from, -2)), new UI(CC, yC, kC, CC.textDirectionAt(wC.from)).scanTile(vC, wC.from)
    }
    class UI {
      constructor(CC, FC, zC, IC) {
        this.view = CC, this.x = FC, this.y = zC, this.baseDir = IC, this.line = null, this.spans = null
      }
      bidiSpansAt(CC) {
        return (!this.line || this.line.from > CC || this.line.to < CC) && (this.line = this.view.state.doc.lineAt(CC), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(CC, FC) {
        let {
          line: zC,
          spans: IC
        } = this.bidiSpansAt(CC);
        return IC[aF.find(IC, CC - zC.from, -1, FC)].level == this.baseDir
      }
      dirAt(CC, FC) {
        let {
          line: zC,
          spans: IC
        } = this.bidiSpansAt(CC);
        return IC[aF.find(IC, CC - zC.from, -1, FC)].dir
      }
      bidiIn(CC, FC) {
        let {
          spans: zC,
          line: IC
        } = this.bidiSpansAt(CC);
        return zC.length > 1 || zC.length && (zC[0].level != this.baseDir || zC[0].to + IC.from < FC)
      }
      scan(CC, FC) {
        let zC, IC, wC, cC = 0,
          gC = CC.length - 1,
          yC = new Set,
          kC = this.bidiIn(CC[0], CC[gC]),
          GC = -1,
          vC = 1e9;
        CC: for (; cC < gC;) {
          let pC = gC - cC,
            nC = cC + gC >> 1;
          FC: if (yC.has(nC)) {
            let CC = cC + Math.floor(Math.random() * pC);
            for (let FC = 0; FC < pC; FC++) {
              if (!yC.has(CC)) {
                nC = CC;
                break FC
              }
              CC++, CC == gC && (CC = cC)
            }
            break CC
          } yC.add(nC);
          let MC = FC(nC);
          if (MC)
            for (let FC = 0; FC < MC.length; FC++) {
              let yC = MC[FC],
                pC = 0;
              if (!(0 == yC.width && MC.length > 1)) {
                if (yC.bottom < this.y)(!zC || zC.bottom < yC.bottom) && (zC = yC), pC = 1;
                else if (yC.top > this.y)(!IC || IC.top > yC.top) && (IC = yC), pC = -1;
                else {
                  let CC = yC.left > this.x ? this.x - yC.left : yC.right < this.x ? this.x - yC.right : 0,
                    FC = Math.abs(CC);
                  FC < vC && (GC = nC, vC = FC, wC = yC), CC && (pC = CC < 0 == (this.baseDir == NF.LTR) ? -1 : 1)
                } - 1 != pC || kC && !this.baseDirAt(CC[nC], 1) ? 1 != pC || kC && !this.baseDirAt(CC[nC + 1], -1) || (cC = nC + 1) : gC = nC
              }
            }
        }
        if (!wC) {
          let wC = zC && (!IC || this.y - zC.bottom < IC.top - this.y) ? zC : IC;
          return this.y = (wC.top + wC.bottom) / 2, this.scan(CC, FC)
        }
        if (vC) {
          if (zC && zC.bottom > wC.top) return this.y = zC.bottom - 1, this.scan(CC, FC);
          if (IC && IC.top < wC.bottom) return this.y = IC.top + 1, this.scan(CC, FC)
        }
        let pC = (kC ? this.dirAt(CC[GC], 1) : this.baseDir) == NF.LTR;
        return {
          i: GC,
          after: this.x > (wC.left + wC.right) / 2 == pC
        }
      }
      scanText(CC, FC) {
        let zC = [];
        for (let cC = 0; cC < CC.length; cC = (0, IC.bb)(CC.text, cC)) zC.push(FC + cC);
        zC.push(FC + CC.length);
        let wC = this.scan(zC, (IC => {
          let wC = zC[IC] - FC,
            cC = zC[IC + 1] - FC;
          return gF(CC.dom, wC, cC).getClientRects()
        }));
        return wC.after ? new JI(zC[wC.i + 1], -1) : new JI(zC[wC.i], 1)
      }
      scanTile(CC, FC) {
        if (!CC.length) return new JI(FC, 1);
        if (1 == CC.children.length) {
          let zC = CC.children[0];
          if (zC.isText()) return this.scanText(zC, FC);
          if (zC.isComposite()) return this.scanTile(zC, FC)
        }
        let zC = [FC];
        for (let gC = 0, yC = FC; gC < CC.children.length; gC++) zC.push(yC += CC.children[gC].length);
        let IC = this.scan(zC, (FC => {
            let zC = CC.children[FC];
            return 48 & zC.flags ? null : (1 == zC.dom.nodeType ? zC.dom : gF(zC.dom, 0, zC.length)).getClientRects()
          })),
          wC = CC.children[IC.i],
          cC = zC[IC.i];
        return wC.isText() ? this.scanText(wC, cC) : wC.isComposite() ? this.scanTile(wC, cC) : IC.after ? new JI(zC[IC.i + 1], -1) : new JI(cC, 1)
      }
    }
    const SI = "\uffff";
    class PI {
      constructor(CC, FC) {
        this.points = CC, this.view = FC, this.text = "", this.lineSeparator = FC.state.facet(IC.k.lineSeparator)
      }
      append(CC) {
        this.text += CC
      }
      lineBreak() {
        this.text += SI
      }
      readRange(CC, FC) {
        if (!CC) return this;
        let zC = CC.parentNode;
        for (let IC = CC;;) {
          this.findPointBefore(zC, IC);
          let CC = this.text.length;
          this.readNode(IC);
          let wC = Sz.get(IC),
            cC = IC.nextSibling;
          if (cC == FC) {
            (null === wC || void 0 === wC ? void 0 : wC.breakAfter) && !cC && zC != this.view.contentDOM && this.lineBreak();
            break
          }
          let gC = Sz.get(cC);
          (wC && gC ? wC.breakAfter : (wC ? wC.breakAfter : jC(IC)) || jC(cC) && ("BR" != IC.nodeName || (null === wC || void 0 === wC ? void 0 : wC.isWidget())) && this.text.length > CC) && !VI(cC, FC) && this.lineBreak(), IC = cC
        }
        return this.findPointBefore(zC, FC), this
      }
      readTextNode(CC) {
        let FC = CC.nodeValue;
        for (let zC of this.points) zC.node == CC && (zC.pos = this.text.length + Math.min(zC.offset, FC.length));
        for (let zC = 0, IC = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let wC, cC = -1,
            gC = 1;
          if (this.lineSeparator ? (cC = FC.indexOf(this.lineSeparator, zC), gC = this.lineSeparator.length) : (wC = IC.exec(FC)) && (cC = wC.index, gC = wC[0].length), this.append(FC.slice(zC, cC < 0 ? FC.length : cC)), cC < 0) break;
          if (this.lineBreak(), gC > 1)
            for (let FC of this.points) FC.node == CC && FC.pos > this.text.length && (FC.pos -= gC - 1);
          zC = cC + gC
        }
      }
      readNode(CC) {
        let FC = Sz.get(CC),
          zC = FC && FC.overrideDOMText;
        if (null != zC) {
          this.findPointInside(CC, zC.length);
          for (let CC = zC.iter(); !CC.next().done;) CC.lineBreak ? this.lineBreak() : this.append(CC.value)
        } else 3 == CC.nodeType ? this.readTextNode(CC) : "BR" == CC.nodeName ? CC.nextSibling && this.lineBreak() : 1 == CC.nodeType && this.readRange(CC.firstChild, null)
      }
      findPointBefore(CC, FC) {
        for (let zC of this.points) zC.node == CC && CC.childNodes[zC.offset] == FC && (zC.pos = this.text.length)
      }
      findPointInside(CC, FC) {
        for (let zC of this.points)(3 == CC.nodeType ? zC.node == CC : CC.contains(zC.node)) && (zC.pos = this.text.length + (WI(CC, zC.node, zC.offset) ? FC : 0))
      }
    }

    function WI(CC, FC, zC) {
      for (;;) {
        if (!FC || zC < YC(FC)) return !1;
        if (FC == CC) return !0;
        zC = sC(FC) + 1, FC = FC.parentNode
      }
    }

    function VI(CC, FC) {
      let zC;
      for (; CC != FC && CC; CC = CC.nextSibling) {
        let FC = Sz.get(CC);
        if (!(null === FC || void 0 === FC ? void 0 : FC.isWidget())) return !1;
        FC && (zC || (zC = [])).push(FC)
      }
      if (zC)
        for (let IC of zC) {
          let CC = IC.overrideDOMText;
          if (null === CC || void 0 === CC ? void 0 : CC.length) return !1
        }
      return !0
    }
    class aI {
      constructor(CC, FC) {
        this.node = CC, this.offset = FC, this.pos = -1
      }
    }
    class HI {
      constructor(CC, FC, zC, wC) {
        this.typeOver = wC, this.bounds = null, this.text = "", this.domChanged = FC > -1;
        let {
          impreciseHead: cC,
          impreciseAnchor: gC
        } = CC.docView, yC = CC.state.selection;
        if (CC.state.readOnly && FC > -1) this.newSel = null;
        else if (FC > -1 && (this.bounds = RI(CC.docView.tile, FC, zC, 0))) {
          let FC = cC || gC ? [] : EI(CC),
            zC = new PI(FC, CC);
          zC.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = zC.text, this.newSel = QI(FC, this.bounds.from)
        } else {
          let FC = CC.observer.selectionRange,
            zC = cC && cC.node == FC.focusNode && cC.offset == FC.focusOffset || !mC(CC.contentDOM, FC.focusNode) ? yC.main.head : CC.docView.posFromDOM(FC.focusNode, FC.focusOffset),
            wC = gC && gC.node == FC.anchorNode && gC.offset == FC.anchorOffset || !mC(CC.contentDOM, FC.anchorNode) ? yC.main.anchor : CC.docView.posFromDOM(FC.anchorNode, FC.anchorOffset),
            kC = CC.viewport;
          if ((aC.ios || aC.chrome) && yC.main.empty && zC != wC && (kC.from > 0 || kC.to < CC.state.doc.length)) {
            let FC = Math.min(zC, wC),
              IC = Math.max(zC, wC),
              cC = kC.from - FC,
              gC = kC.to - IC;
            0 != cC && 1 != cC && 0 != FC || 0 != gC && -1 != gC && IC != CC.state.doc.length || (zC = 0, wC = CC.state.doc.length)
          }
          if (CC.inputState.composing > -1 && yC.Tn.length > 1) this.newSel = yC.replaceRange(IC.j.range(wC, zC));
          else if (CC.lineWrapping && wC == zC && (!yC.main.empty || yC.main.head != zC) && CC.inputState.lastTouchTime > Date.now() - 100) {
            let FC = CC.coordsAtPos(zC, -1),
              wC = 0;
            FC && (wC = CC.inputState.lastTouchY <= FC.bottom ? -1 : 1), this.newSel = IC.j.create([IC.j.cursor(zC, wC)])
          } else this.newSel = IC.j.single(wC, zC)
        }
      }
    }

    function RI(CC, FC, zC, IC) {
      if (CC.isComposite()) {
        let wC = -1,
          cC = -1,
          gC = -1,
          yC = -1;
        for (let kC = 0, GC = IC, vC = IC; kC < CC.children.length; kC++) {
          let IC = CC.children[kC],
            pC = GC + IC.length;
          if (GC < FC && pC > zC) return RI(IC, FC, zC, GC);
          if (pC >= FC && -1 == wC && (wC = kC, cC = GC), GC > zC && IC.dom.parentNode == CC.dom) {
            gC = kC, yC = vC;
            break
          }
          vC = pC, GC = pC + IC.breakAfter
        }
        return {
          from: cC,
          to: yC < 0 ? IC + CC.length : yC,
          startDOM: (wC ? CC.children[wC - 1].dom.nextSibling : null) || CC.dom.firstChild,
          endDOM: gC < CC.children.length && gC >= 0 ? CC.children[gC].dom : null
        }
      }
      return CC.isText() ? {
        from: IC,
        to: IC + CC.length,
        startDOM: CC.dom,
        endDOM: CC.dom.nextSibling
      } : null
    }

    function OI(CC, FC) {
      let zC, {
          newSel: wC
        } = FC,
        {
          state: cC
        } = CC,
        gC = cC.selection.main,
        yC = CC.inputState.lastKeyTime > Date.now() - 100 ? CC.inputState.lastKeyCode : -1;
      if (FC.bounds) {
        let {
          from: CC,
          to: wC
        } = FC.bounds, kC = gC.from, GC = null;
        (8 === yC || aC.android && FC.text.length < wC - CC) && (kC = gC.to, GC = "end");
        let vC, pC, nC = cC.doc.sliceString(CC, wC, SI);
        !gC.empty && gC.from >= CC && gC.to <= wC && (FC.typeOver || nC != FC.text) && nC.slice(0, gC.from - CC) == FC.text.slice(0, gC.from - CC) && nC.slice(gC.to - CC) == FC.text.slice(vC = FC.text.length - (nC.length - (gC.to - CC))) ? zC = {
          from: gC.from,
          to: gC.to,
          insert: IC.K.of(FC.text.slice(gC.from - CC, vC).split(SI))
        } : (pC = ZI(nC, FC.text, kC - CC, GC)) && (aC.chrome && 13 == yC && pC.toB == pC.from + 2 && FC.text.slice(pC.from, pC.toB) == SI + SI && pC.toB--, zC = {
          from: CC + pC.from,
          to: CC + pC.toA,
          insert: IC.K.of(FC.text.slice(pC.from, pC.toB).split(SI))
        })
      } else wC && (!CC.hasFocus && cC.facet(Fz) || DI(wC, gC)) && (wC = null);
      if (!zC && !wC) return !1;
      if ((aC.mac || aC.android) && zC && zC.from == zC.to && zC.from == gC.head - 1 && /^\. ?$/.test(zC.insert.toString()) && "off" == CC.contentDOM.getAttribute("autocorrect") ? (wC && 2 == zC.insert.length && (wC = IC.j.single(wC.main.anchor - 1, wC.main.head - 1)), zC = {
          from: zC.from,
          to: zC.to,
          insert: IC.K.of([zC.insert.toString().replace(".", " ")])
        }) : cC.doc.lineAt(gC.from).to < gC.to && CC.docView.lineHasWidget(gC.to) && CC.inputState.insertingTextAt > Date.now() - 50 ? zC = {
          from: gC.from,
          to: gC.to,
          insert: cC.toText(CC.inputState.insertingText)
        } : aC.chrome && zC && zC.from == zC.to && zC.from == gC.head && "\n " == zC.insert.toString() && CC.lineWrapping && (wC && (wC = IC.j.single(wC.main.anchor - 1, wC.main.head - 1)), zC = {
          from: gC.from,
          to: gC.to,
          insert: IC.K.of([" "])
        }), zC) return bI(CC, zC, wC, yC);
      if (wC && !DI(wC, gC)) {
        let FC = !1,
          zC = "select";
        return CC.inputState.lastSelectionTime > Date.now() - 50 && ("select" == CC.inputState.lastSelectionOrigin && (FC = !0), zC = CC.inputState.lastSelectionOrigin, "select.pointer" == zC && (wC = iI(cC.facet(pz).map((FC => FC(CC))), wC))), CC.dispatch({
          selection: wC,
          scrollIntoView: FC,
          userEvent: zC
        }), !0
      }
      return !1
    }

    function bI(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (aC.ios && CC.inputState.flushIOSKey(FC)) return !0;
      let wC = CC.state.selection.main;
      if (aC.android && (FC.to == wC.to && (FC.from == wC.from || FC.from == wC.from - 1 && " " == CC.state.sliceDoc(FC.from, wC.from)) && 1 == FC.insert.length && 2 == FC.insert.lines && yF(CC.contentDOM, "Enter", 13) || (FC.from == wC.from - 1 && FC.to == wC.to && 0 == FC.insert.length || 8 == IC && FC.insert.length < FC.to - FC.from && FC.to > wC.head) && yF(CC.contentDOM, "Backspace", 8) || FC.from == wC.from && FC.to == wC.to + 1 && 0 == FC.insert.length && yF(CC.contentDOM, "Delete", 46))) return !0;
      let cC, gC = FC.insert.toString();
      CC.inputState.composing >= 0 && CC.inputState.composing++;
      let yC = () => cC || (cC = xI(CC, FC, zC));
      return CC.state.facet(LF).some((zC => zC(CC, FC.from, FC.to, gC, yC))) || CC.dispatch(yC()), !0
    }

    function xI(CC, FC, zC) {
      let wC, cC = CC.state,
        gC = cC.selection.main,
        yC = -1;
      if (FC.from == FC.to && FC.from < gC.from || FC.from > gC.to) {
        let zC = FC.from < gC.from ? -1 : 1,
          IC = zC < 0 ? gC.from : gC.to,
          wC = NI(cC.facet(pz).map((FC => FC(CC))), IC, zC);
        FC.from == wC && (yC = wC)
      }
      if (yC > -1) wC = {
        changes: FC,
        selection: IC.j.cursor(FC.from + FC.insert.length, -1)
      };
      else if (FC.from >= gC.from && FC.to <= gC.to && FC.to - FC.from >= (gC.to - gC.from) / 3 && (!zC || zC.main.empty && zC.main.from == FC.from + FC.insert.length) && CC.inputState.composing < 0) {
        let zC = gC.from < FC.from ? cC.sliceDoc(gC.from, FC.from) : "",
          IC = gC.to > FC.to ? cC.sliceDoc(FC.to, gC.to) : "";
        wC = cC.replaceSelection(CC.state.toText(zC + FC.insert.sliceString(0, void 0, CC.state.lineBreak) + IC))
      } else {
        let yC = cC.changes(FC),
          kC = zC && zC.main.to <= yC.newLength ? zC.main : void 0;
        if (cC.selection.Tn.length > 1 && (CC.inputState.composing >= 0 || CC.inputState.compositionPendingChange) && FC.to <= gC.to + 10 && FC.to >= gC.to - 10) {
          let GC, vC = CC.state.sliceDoc(FC.from, FC.to),
            pC = zC && rz(CC, zC.main.head);
          if (pC) {
            let CC = FC.insert.length - (FC.to - FC.from);
            GC = {
              from: pC.from,
              to: pC.to - CC
            }
          } else GC = CC.state.doc.lineAt(gC.head);
          let nC = gC.to - FC.to;
          wC = cC.changeByRange((zC => {
            if (zC.from == gC.from && zC.to == gC.to) return {
              changes: yC,
              range: kC || zC.map(yC)
            };
            let wC = zC.to - nC,
              pC = wC - vC.length;
            if (CC.state.sliceDoc(pC, wC) != vC || wC >= GC.from && pC <= GC.to) return {
              range: zC
            };
            let MC = cC.changes({
                from: pC,
                to: wC,
                insert: FC.insert
              }),
              NC = zC.to - gC.to;
            return {
              changes: MC,
              range: kC ? IC.j.range(Math.max(0, kC.anchor + NC), Math.max(0, kC.head + NC)) : zC.map(MC)
            }
          }))
        } else wC = {
          changes: yC,
          selection: kC && cC.selection.replaceRange(kC)
        }
      }
      let kC = "input.type";
      return (CC.composing || CC.inputState.compositionPendingChange && CC.inputState.compositionEndedAt > Date.now() - 50) && (CC.inputState.compositionPendingChange = !1, kC += ".compose", CC.inputState.compositionFirstChange && (kC += ".start", CC.inputState.compositionFirstChange = !1)), cC.update(wC, {
        userEvent: kC,
        scrollIntoView: !0
      })
    }

    function ZI(CC, FC, zC, IC) {
      let wC = Math.min(CC.length, FC.length),
        cC = 0;
      for (; cC < wC && CC.charCodeAt(cC) == FC.charCodeAt(cC);) cC++;
      if (cC == wC && CC.length == FC.length) return null;
      let gC = CC.length,
        yC = FC.length;
      for (; gC > 0 && yC > 0 && CC.charCodeAt(gC - 1) == FC.charCodeAt(yC - 1);) gC--, yC--;
      if ("end" == IC) {
        zC -= gC + Math.max(0, cC - Math.min(gC, yC)) - cC
      }
      if (gC < cC && CC.length < FC.length) {
        cC -= zC <= cC && zC >= gC ? cC - zC : 0, yC = cC + (yC - gC), gC = cC
      } else if (yC < cC) {
        cC -= zC <= cC && zC >= yC ? cC - zC : 0, gC = cC + (gC - yC), yC = cC
      }
      return {
        from: cC,
        toA: gC,
        toB: yC
      }
    }

    function EI(CC) {
      let FC = [];
      if (CC.root.activeElement != CC.contentDOM) return FC;
      let {
        anchorNode: zC,
        anchorOffset: IC,
        focusNode: wC,
        focusOffset: cC
      } = CC.observer.selectionRange;
      return zC && (FC.push(new aI(zC, IC)), wC == zC && cC == IC || FC.push(new aI(wC, cC))), FC
    }

    function QI(CC, FC) {
      if (0 == CC.length) return null;
      let zC = CC[0].pos,
        wC = 2 == CC.length ? CC[1].pos : zC;
      return zC > -1 && wC > -1 ? IC.j.single(zC + FC, wC + FC) : null
    }

    function DI(CC, FC) {
      return FC.head == CC.main.head && FC.anchor == CC.main.anchor
    }
    class uI {
      setSelectionOrigin(CC) {
        this.lastSelectionOrigin = CC, this.lastSelectionTime = Date.now()
      }
      constructor(CC) {
        this.view = CC, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = CC.hasFocus, aC.safari && CC.contentDOM.addEventListener("input", (() => null)), aC.gecko && Jw(CC.contentDOM.ownerDocument)
      }
      handleEvent(CC) {
        sI(this.view, CC) && !this.ignoreDuringComposition(CC) && ("keydown" == CC.type && this.keydown(CC) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(CC.type, CC))) : this.runHandlers(CC.type, CC)))
      }
      runHandlers(CC, FC) {
        let zC = this.handlers[CC];
        if (zC) {
          for (let CC of zC.observers) CC(this.view, FC);
          for (let CC of zC.handlers) {
            if (FC.defaultPrevented) break;
            if (CC(this.view, FC)) {
              FC.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(CC) {
        let FC = dI(CC),
          zC = this.handlers,
          IC = this.view.contentDOM;
        for (let wC in FC)
          if ("scroll" != wC) {
            let CC = !FC[wC].handlers.length,
              cC = zC[wC];
            cC && CC != !cC.handlers.length && (IC.removeEventListener(wC, this.handleEvent), cC = null), cC || IC.addEventListener(wC, this.handleEvent, {
              passive: CC
            })
          } for (let wC in zC) "scroll" == wC || FC[wC] || IC.removeEventListener(wC, this.handleEvent);
        this.handlers = FC
      }
      keydown(CC) {
        if (this.lastKeyCode = CC.keyCode, this.lastKeyTime = Date.now(), 9 == CC.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != CC.keyCode && BI.indexOf(CC.keyCode) < 0 && (this.tabFocusMode = -1), aC.android && aC.chrome && !CC.synthetic && (13 == CC.keyCode || 8 == CC.keyCode)) return this.view.observer.delayAndroidKey(CC.key, CC.keyCode), !0;
        let FC;
        return !aC.ios || CC.synthetic || CC.altKey || CC.metaKey || CC.shiftKey || !((FC = hI.find((FC => FC.keyCode == CC.keyCode))) && !CC.ctrlKey || TI.indexOf(CC.key) > -1 && CC.ctrlKey) ? (229 != CC.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = FC || CC, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(CC) {
        let FC = this.pendingIOSKey;
        return !!FC && (!("Enter" == FC.key && CC && CC.from < CC.to && /^\S+$/.test(CC.insert.toString())) && (this.pendingIOSKey = void 0, yF(this.view.contentDOM, FC.key, FC.keyCode, FC instanceof KeyboardEvent ? FC : void 0)))
      }
      ignoreDuringComposition(CC) {
        return !(!/^key/.test(CC.type) || CC.synthetic) && (this.composing > 0 || !!(aC.safari && !aC.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(CC) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = CC
      }
      update(CC) {
        this.view.observer.update(CC), this.mouseSelection && this.mouseSelection.update(CC), this.draggedContent && CC.docChanged && (this.draggedContent = this.draggedContent.map(CC.changes)), CC.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function qI(CC, FC) {
      return (zC, IC) => {
        try {
          return FC.call(CC, IC, zC)
        } catch (wC) {
          Cz(zC.state, wC)
        }
      }
    }

    function dI(CC) {
      let FC = Object.create(null);

      function zC(CC) {
        return FC[CC] || (FC[CC] = {
          observers: [],
          handlers: []
        })
      }
      for (let IC of CC) {
        let CC = IC.spec,
          FC = CC && CC.plugin.domEventHandlers,
          wC = CC && CC.plugin.domEventObservers;
        if (FC)
          for (let cC in FC) {
            let CC = FC[cC];
            CC && zC(cC).handlers.push(qI(IC.value, CC))
          }
        if (wC)
          for (let cC in wC) {
            let CC = wC[cC];
            CC && zC(cC).observers.push(qI(IC.value, CC))
          }
      }
      for (let IC in jI) zC(IC).handlers.push(jI[IC]);
      for (let IC in KI) zC(IC).observers.push(KI[IC]);
      return FC
    }
    const hI = [{
        key: "Backspace",
        keyCode: 8,
        inputType: "deleteContentBackward"
      }, {
        key: "Enter",
        keyCode: 13,
        inputType: "insertParagraph"
      }, {
        key: "Enter",
        keyCode: 13,
        inputType: "insertLineBreak"
      }, {
        key: "Delete",
        keyCode: 46,
        inputType: "deleteContentForward"
      }],
      TI = "dthko",
      BI = [16, 17, 18, 20, 91, 92, 224, 225];

    function XI(CC) {
      return .7 * Math.max(0, CC) + 8
    }
    class mI {
      constructor(CC, FC, zC, wC) {
        this.view = CC, this.startEvent = FC, this.style = zC, this.mustSelect = wC, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = FC, this.scrollParents = FF(CC.contentDOM), this.atoms = CC.state.facet(pz).map((FC => FC(CC)));
        let cC = CC.contentDOM.ownerDocument;
        cC.addEventListener("mousemove", this.move = this.move.bind(this)), cC.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = FC.shiftKey, this.multiple = CC.state.facet(IC.k.allowMultipleSelections) && LI(CC, FC), this.dragging = !(!eI(CC, FC) || 1 != gw(FC)) && null
      }
      start(CC) {
        !1 === this.dragging && this.select(CC)
      }
      move(CC) {
        if (0 == CC.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (FC = this.startEvent, zC = CC, Math.max(Math.abs(FC.clientX - zC.clientX), Math.abs(FC.clientY - zC.clientY)) < 10)) return;
        var FC, zC;
        this.select(this.lastEvent = CC);
        let IC = 0,
          wC = 0,
          cC = 0,
          gC = 0,
          yC = this.view.win.innerWidth,
          kC = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: cC,
          right: yC
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: gC,
          bottom: kC
        } = this.scrollParents.y.getBoundingClientRect());
        let GC = iz(this.view);
        CC.clientX - GC.left <= cC + 6 ? IC = -XI(cC - CC.clientX) : CC.clientX + GC.right >= yC - 6 && (IC = XI(CC.clientX - yC)), CC.clientY - GC.top <= gC + 6 ? wC = -XI(gC - CC.clientY) : CC.clientY + GC.bottom >= kC - 6 && (wC = XI(CC.clientY - kC)), this.setScrollSpeed(IC, wC)
      }
      up(CC) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || CC.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let CC = this.view.contentDOM.ownerDocument;
        CC.removeEventListener("mousemove", this.move), CC.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(CC, FC) {
        this.scrollSpeed = {
          x: CC,
          y: FC
        }, CC || FC ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: CC,
          y: FC
        } = this.scrollSpeed;
        CC && this.scrollParents.x && (this.scrollParents.x.scrollLeft += CC, CC = 0), FC && this.scrollParents.y && (this.scrollParents.y.scrollTop += FC, FC = 0), (CC || FC) && this.view.win.scrollBy(CC, FC), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(CC) {
        let {
          view: FC
        } = this, zC = iI(this.atoms, this.style.get(CC, this.extend, this.multiple));
        !this.mustSelect && zC.eq(FC.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: zC,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(CC) {
        CC.transactions.some((CC => CC.isUserEvent("input.type"))) ? this.destroy() : this.style.update(CC) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }

    function LI(CC, FC) {
      let zC = CC.state.facet(hF);
      return zC.length ? zC[0](FC) : aC.mac ? FC.metaKey : FC.ctrlKey
    }

    function lI(CC, FC) {
      let zC = CC.state.facet(TF);
      return zC.length ? zC[0](FC) : aC.mac ? !FC.altKey : !FC.ctrlKey
    }

    function eI(CC, FC) {
      let {
        main: zC
      } = CC.state.selection;
      if (zC.empty) return !1;
      let IC = XC(CC.root);
      if (!IC || 0 == IC.rangeCount) return !0;
      let wC = IC.getRangeAt(0).getClientRects();
      for (let cC = 0; cC < wC.length; cC++) {
        let CC = wC[cC];
        if (CC.left <= FC.clientX && CC.right >= FC.clientX && CC.top <= FC.clientY && CC.bottom >= FC.clientY) return !0
      }
      return !1
    }

    function sI(CC, FC) {
      if (!FC.bubbles) return !0;
      if (FC.defaultPrevented) return !1;
      for (let zC, IC = FC.target; IC != CC.contentDOM; IC = IC.parentNode)
        if (!IC || 11 == IC.nodeType || (zC = Sz.get(IC)) && zC.isWidget() && !zC.isHidden && zC.widget.ignoreEvent(FC)) return !1;
      return !0
    }
    const jI = Object.create(null),
      KI = Object.create(null),
      YI = aC.ie && aC.ie_version < 15 || aC.ios && aC.webkit_version < 604;

    function rI(CC) {
      let FC = CC.dom.parentNode;
      if (!FC) return;
      let zC = FC.appendChild(document.createElement("textarea"));
      zC.style.cssText = "position: fixed; left: -10000px; top: 10px", zC.focus(), setTimeout((() => {
        CC.focus(), zC.remove(), oI(CC, zC.value)
      }), 50)
    }

    function AI(CC, FC, zC) {
      for (let IC of CC.facet(FC)) zC = IC(zC, CC);
      return zC
    }

    function oI(CC, FC) {
      FC = AI(CC.state, eF, FC);
      let zC, {
          state: wC
        } = CC,
        cC = 1,
        gC = wC.toText(FC),
        yC = gC.lines == wC.selection.Tn.length;
      if (null != nw && wC.selection.Tn.every((CC => CC.empty)) && nw == gC.toString()) {
        let CC = -1;
        zC = wC.changeByRange((zC => {
          let kC = wC.doc.lineAt(zC.from);
          if (kC.from == CC) return {
            range: zC
          };
          CC = kC.from;
          let GC = wC.toText((yC ? gC.line(cC++).text : FC) + wC.lineBreak);
          return {
            changes: {
              from: kC.from,
              insert: GC
            },
            range: IC.j.cursor(zC.from + GC.length)
          }
        }))
      } else zC = yC ? wC.changeByRange((CC => {
        let FC = gC.line(cC++);
        return {
          changes: {
            from: CC.from,
            to: CC.to,
            insert: FC.text
          },
          range: IC.j.cursor(CC.from + FC.length)
        }
      })) : wC.replaceSelection(gC);
      CC.dispatch(zC, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Cw(CC, FC, zC, wC) {
      if (1 == wC) return IC.j.cursor(FC, zC);
      if (2 == wC) return yI(CC.state, FC, zC);
      {
        let wC = CC.docView.lineAt(FC, zC),
          cC = CC.state.doc.lineAt(wC ? wC.posAtEnd : FC),
          gC = wC ? wC.posAtStart : cC.from,
          yC = wC ? wC.posAtEnd : cC.to;
        return yC < CC.state.doc.length && yC == cC.to && yC++, IC.j.range(gC, yC)
      }
    }
    KI.scroll = CC => {
      CC.inputState.lastScrollTop = CC.scrollDOM.scrollTop, CC.inputState.lastScrollLeft = CC.scrollDOM.scrollLeft
    }, KI.wheel = KI.mousewheel = CC => {
      CC.inputState.lastWheelEvent = Date.now()
    }, jI.keydown = (CC, FC) => (CC.inputState.setSelectionOrigin("select"), 27 == FC.keyCode && 0 != CC.inputState.tabFocusMode && (CC.inputState.tabFocusMode = Date.now() + 2e3), !1), KI.touchstart = (CC, FC) => {
      let zC = CC.inputState,
        IC = FC.targetTouches[0];
      zC.lastTouchTime = Date.now(), IC && (zC.lastTouchX = IC.clientX, zC.lastTouchY = IC.clientY), zC.setSelectionOrigin("select.pointer")
    }, KI.touchmove = CC => {
      CC.inputState.setSelectionOrigin("select.pointer")
    }, jI.mousedown = (CC, FC) => {
      if (CC.observer.flush(), CC.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let zC = null;
      for (let IC of CC.state.facet(BF))
        if (zC = IC(CC, FC), zC) break;
      if (zC || 0 != FC.button || (zC = yw(CC, FC)), zC) {
        let IC = !CC.hasFocus;
        CC.inputState.startMouseSelection(new mI(CC, FC, zC, IC)), IC && CC.observer.ignore((() => {
          cF(CC.contentDOM);
          let FC = CC.root.activeElement;
          FC && !FC.contains(CC.contentDOM) && FC.blur()
        }));
        let wC = CC.inputState.mouseSelection;
        if (wC) return wC.start(FC), !1 === wC.dragging
      } else CC.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Fw = aC.ie && aC.ie_version <= 11;
    let zw = null,
      Iw = 0,
      ww = 0;

    function gw(CC) {
      if (!Fw) return CC.detail;
      let FC = zw,
        zC = ww;
      return zw = CC, ww = Date.now(), Iw = !FC || zC > Date.now() - 400 && Math.abs(FC.clientX - CC.clientX) < 2 && Math.abs(FC.clientY - CC.clientY) < 2 ? (Iw + 1) % 3 : 1
    }

    function yw(CC, FC) {
      let zC = CC.posAndSideAtCoords({
          x: FC.clientX,
          y: FC.clientY
        }, !1),
        wC = gw(FC),
        cC = CC.state.selection;
      return {
        update(CC) {
          CC.docChanged && (zC.pos = CC.changes.mapPos(zC.pos), cC = cC.map(CC.changes))
        },
        get(FC, gC, yC) {
          let kC, GC = CC.posAndSideAtCoords({
              x: FC.clientX,
              y: FC.clientY
            }, !1),
            vC = Cw(CC, GC.pos, GC.assoc, wC);
          if (zC.pos != GC.pos && !gC) {
            let FC = Cw(CC, zC.pos, zC.assoc, wC),
              cC = Math.min(FC.from, vC.from),
              gC = Math.max(FC.to, vC.to);
            vC = cC < vC.from ? IC.j.range(cC, gC, vC.assoc) : IC.j.range(gC, cC, vC.assoc)
          }
          return gC ? cC.replaceRange(cC.main.extend(vC.from, vC.to, vC.assoc)) : yC && 1 == wC && cC.Tn.length > 1 && (kC = kw(cC, GC.pos)) ? kC : yC ? cC.addRange(vC) : IC.j.create([vC])
        }
      }
    }

    function kw(CC, FC) {
      for (let zC = 0; zC < CC.Tn.length; zC++) {
        let {
          from: wC,
          to: cC
        } = CC.Tn[zC];
        if (wC <= FC && cC >= FC) return IC.j.create(CC.Tn.slice(0, zC).concat(CC.Tn.slice(zC + 1)), CC.mainIndex == zC ? 0 : CC.mainIndex - (CC.mainIndex > zC ? 1 : 0))
      }
      return null
    }

    function Gw(CC, FC, zC, IC) {
      if (!(zC = AI(CC.state, eF, zC))) return;
      let wC = CC.posAtCoords({
          x: FC.clientX,
          y: FC.clientY
        }, !1),
        {
          draggedContent: cC
        } = CC.inputState,
        gC = IC && cC && lI(CC, FC) ? {
          from: cC.from,
          to: cC.to
        } : null,
        yC = {
          from: wC,
          insert: zC
        },
        kC = CC.state.changes(gC ? [gC, yC] : yC);
      CC.focus(), CC.dispatch({
        changes: kC,
        selection: {
          anchor: kC.mapPos(wC, -1),
          head: kC.mapPos(wC, 1)
        },
        userEvent: gC ? "move.drop" : "input.drop"
      }), CC.inputState.draggedContent = null
    }

    function vw(CC, FC) {
      let zC = CC.dom.parentNode;
      if (!zC) return;
      let IC = zC.appendChild(document.createElement("textarea"));
      IC.style.cssText = "position: fixed; left: -10000px; top: 10px", IC.value = FC, IC.focus(), IC.selectionEnd = FC.length, IC.selectionStart = 0, setTimeout((() => {
        IC.remove(), CC.focus()
      }), 50)
    }

    function pw(CC) {
      let FC = [],
        zC = [],
        IC = !1;
      for (let wC of CC.selection.Tn) wC.empty || (FC.push(CC.sliceDoc(wC.from, wC.to)), zC.push(wC));
      if (!FC.length) {
        let wC = -1;
        for (let {
            from: IC
          }
          of CC.selection.Tn) {
          let cC = CC.doc.lineAt(IC);
          cC.number > wC && (FC.push(cC.text), zC.push({
            from: cC.from,
            to: Math.min(CC.doc.length, cC.to + 1)
          })), wC = cC.number
        }
        IC = !0
      }
      return {
        text: AI(CC, sF, FC.join(CC.lineBreak)),
        Tn: zC,
        linewise: IC
      }
    }
    jI.dragstart = (CC, FC) => {
      let {
        selection: {
          main: zC
        }
      } = CC.state;
      if (FC.target.draggable) {
        let wC = CC.docView.tile.nearest(FC.target);
        if (wC && wC.isWidget()) {
          let CC = wC.posAtStart,
            FC = CC + wC.length;
          (CC >= zC.to || FC <= zC.from) && (zC = IC.j.range(CC, FC))
        }
      }
      let {
        inputState: wC
      } = CC;
      return wC.mouseSelection && (wC.mouseSelection.dragging = !0), wC.draggedContent = zC, FC.dataTransfer && (FC.dataTransfer.setData("Text", AI(CC.state, sF, CC.state.sliceDoc(zC.from, zC.to))), FC.dataTransfer.effectAllowed = "copyMove"), !1
    }, jI.dragend = CC => (CC.inputState.draggedContent = null, !1), jI.drop = (CC, FC) => {
      if (!FC.dataTransfer) return !1;
      if (CC.state.readOnly) return !0;
      let zC = FC.dataTransfer.files;
      if (zC && zC.length) {
        let IC = Array(zC.length),
          wC = 0,
          cC = () => {
            ++wC == zC.length && Gw(CC, FC, IC.filter((CC => null != CC)).join(CC.state.lineBreak), !1)
          };
        for (let CC = 0; CC < zC.length; CC++) {
          let FC = new FileReader;
          FC.onerror = cC, FC.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(FC.result) || (IC[CC] = FC.result), cC()
          }, FC.readAsText(zC[CC])
        }
        return !0
      } {
        let zC = FC.dataTransfer.getData("Text");
        if (zC) return Gw(CC, FC, zC, !0), !0
      }
      return !1
    }, jI.paste = (CC, FC) => {
      if (CC.state.readOnly) return !0;
      CC.observer.flush();
      let zC = YI ? null : FC.clipboardData;
      return zC ? (oI(CC, zC.getData("text/plain") || zC.getData("text/uri-list")), !0) : (rI(CC), !1)
    };
    let nw = null;
    jI.copy = jI.cut = (CC, FC) => {
      if (!LC(CC.contentDOM, CC.observer.selectionRange)) return !1;
      let {
        text: zC,
        Tn: IC,
        linewise: wC
      } = pw(CC.state);
      if (!zC && !wC) return !1;
      nw = wC ? zC : null, "cut" != FC.type || CC.state.readOnly || CC.dispatch({
        changes: IC,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let cC = YI ? null : FC.clipboardData;
      return cC ? (cC.clearData(), cC.setData("text/plain", zC), !0) : (vw(CC, zC), !1)
    };
    const Mw = IC.d.define();

    function Nw(CC, FC) {
      let zC = [];
      for (let IC of CC.facet(lF)) {
        let wC = IC(CC, FC);
        wC && zC.push(wC)
      }
      return zC.length ? CC.update({
        effects: zC,
        annotations: Mw.of(!0)
      }) : null
    }

    function iw(CC) {
      setTimeout((() => {
        let FC = CC.hasFocus;
        if (FC != CC.inputState.notifiedFocused) {
          let zC = Nw(CC.state, FC);
          zC ? CC.dispatch(zC) : CC.update([])
        }
      }), 10)
    }
    KI.focus = CC => {
      CC.inputState.lastFocusTime = Date.now(), CC.scrollDOM.scrollTop || !CC.inputState.lastScrollTop && !CC.inputState.lastScrollLeft || (CC.scrollDOM.scrollTop = CC.inputState.lastScrollTop, CC.scrollDOM.scrollLeft = CC.inputState.lastScrollLeft), iw(CC)
    }, KI.blur = CC => {
      CC.observer.clearSelectionRange(), iw(CC)
    }, KI.compositionstart = KI.compositionupdate = CC => {
      CC.observer.editContext || (null == CC.inputState.compositionFirstChange && (CC.inputState.compositionFirstChange = !0), CC.inputState.composing < 0 && (CC.inputState.composing = 0))
    }, KI.compositionend = CC => {
      CC.observer.editContext || (CC.inputState.composing = -1, CC.inputState.compositionEndedAt = Date.now(), CC.inputState.compositionPendingKey = !0, CC.inputState.compositionPendingChange = CC.observer.pendingRecords().length > 0, CC.inputState.compositionFirstChange = null, aC.chrome && aC.android ? CC.observer.flushSoon() : CC.inputState.compositionPendingChange ? Promise.resolve().then((() => CC.observer.flush())) : setTimeout((() => {
        CC.inputState.composing < 0 && CC.docView.hasComposition && CC.update([])
      }), 50))
    }, KI.contextmenu = CC => {
      CC.inputState.lastContextMenu = Date.now()
    }, jI.beforeinput = (CC, FC) => {
      var zC, IC;
      if ("insertText" != FC.inputType && "insertCompositionText" != FC.inputType || (CC.inputState.insertingText = FC.data, CC.inputState.insertingTextAt = Date.now()), "insertReplacementText" == FC.inputType && CC.observer.editContext) {
        let IC = null === (zC = FC.dataTransfer) || void 0 === zC ? void 0 : zC.getData("text/plain"),
          wC = FC.getTargetRanges();
        if (IC && wC.length) {
          let FC = wC[0],
            zC = CC.posAtDOM(FC.startContainer, FC.startOffset),
            cC = CC.posAtDOM(FC.endContainer, FC.endOffset);
          return bI(CC, {
            from: zC,
            to: cC,
            insert: CC.state.toText(IC)
          }, null), !0
        }
      }
      let wC;
      if (aC.chrome && aC.android && (wC = hI.find((CC => CC.inputType == FC.inputType))) && (CC.observer.delayAndroidKey(wC.key, wC.keyCode), "Backspace" == wC.key || "Delete" == wC.key)) {
        let FC = (null === (IC = window.visualViewport) || void 0 === IC ? void 0 : IC.height) || 0;
        setTimeout((() => {
          var zC;
          ((null === (zC = window.visualViewport) || void 0 === zC ? void 0 : zC.height) || 0) > FC + 10 && CC.hasFocus && (CC.contentDOM.blur(), CC.focus())
        }), 100)
      }
      return aC.ios && "deleteContentForward" == FC.inputType && CC.observer.flushSoon(), aC.safari && "insertText" == FC.inputType && CC.inputState.composing >= 0 && setTimeout((() => KI.compositionend(CC, FC)), 20), !1
    };
    const tw = new Set;

    function Jw(CC) {
      tw.has(CC) || (tw.add(CC), CC.addEventListener("copy", (() => {})), CC.addEventListener("cut", (() => {})))
    }
    const fw = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let Uw = !1;

    function Sw() {
      Uw = !1
    }
    class Pw {
      constructor(CC) {
        this.lineWrapping = CC, this.doc = IC.K.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(CC, FC) {
        let zC = this.doc.lineAt(FC).number - this.doc.lineAt(CC).number + 1;
        return this.lineWrapping && (zC += Math.max(0, Math.ceil((FC - CC - zC * this.lineLength * .5) / this.lineLength))), this.lineHeight * zC
      }
      heightForLine(CC) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((CC - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(CC) {
        return this.doc = CC, this
      }
      mustRefreshForWrapping(CC) {
        return fw.indexOf(CC) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(CC) {
        let FC = !1;
        for (let zC = 0; zC < CC.length; zC++) {
          let IC = CC[zC];
          IC < 0 ? zC++ : this.heightSamples[Math.floor(10 * IC)] || (FC = !0, this.heightSamples[Math.floor(10 * IC)] = !0)
        }
        return FC
      }
      refresh(CC, FC, zC, IC, wC, cC) {
        let gC = fw.indexOf(CC) > -1,
          yC = Math.abs(FC - this.lineHeight) > .3 || this.lineWrapping != gC || Math.abs(zC - this.charWidth) > .1;
        if (this.lineWrapping = gC, this.lineHeight = FC, this.charWidth = zC, this.textHeight = IC, this.lineLength = wC, yC) {
          this.heightSamples = {};
          for (let CC = 0; CC < cC.length; CC++) {
            let FC = cC[CC];
            FC < 0 ? CC++ : this.heightSamples[Math.floor(10 * FC)] = !0
          }
        }
        return yC
      }
    }
    class Ww {
      constructor(CC, FC) {
        this.from = CC, this.heights = FC, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Vw {
      constructor(CC, FC, zC, IC, wC) {
        this.from = CC, this.length = FC, this.top = zC, this.height = IC, this._content = wC
      }
      get type() {
        return "number" == typeof this._content ? QC.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof dC ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(CC) {
        let FC = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(CC._content) ? CC._content : [CC]);
        return new Vw(this.from, this.length + CC.length, this.top, this.height + CC.height, FC)
      }
    }
    var aw = function(CC) {
      return CC[CC.ByPos = 0] = "ByPos", CC[CC.ByHeight = 1] = "ByHeight", CC[CC.ByPosNoHeight = 2] = "ByPosNoHeight", CC
    }(aw || (aw = {}));
    const Hw = .001;
    class Rw {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = CC, this.height = FC, this.flags = zC
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(CC) {
        this.flags = (CC ? 2 : 0) | -3 & this.flags
      }
      setHeight(CC) {
        this.height != CC && (Math.abs(this.height - CC) > Hw && (Uw = !0), this.height = CC)
      }
      replace(CC, FC, zC) {
        return Rw.of(zC)
      }
      decomposeLeft(CC, FC) {
        FC.push(this)
      }
      decomposeRight(CC, FC) {
        FC.push(this)
      }
      applyChanges(CC, FC, zC, IC) {
        let wC = this,
          cC = zC.doc;
        for (let gC = IC.length - 1; gC >= 0; gC--) {
          let {
            fromA: yC,
            toA: kC,
            fromB: GC,
            toB: vC
          } = IC[gC], pC = wC.lineAt(yC, aw.ByPosNoHeight, zC.setDoc(FC), 0, 0), nC = pC.to >= kC ? pC : wC.lineAt(kC, aw.ByPosNoHeight, zC, 0, 0);
          for (vC += nC.to - kC, kC = nC.to; gC > 0 && pC.from <= IC[gC - 1].toA;) yC = IC[gC - 1].fromA, GC = IC[gC - 1].fromB, gC--, yC < pC.from && (pC = wC.lineAt(yC, aw.ByPosNoHeight, zC, 0, 0));
          GC += pC.from - yC, yC = pC.from;
          let MC = uw.build(zC.setDoc(cC), CC, GC, vC);
          wC = Ow(wC, wC.replace(yC, kC, MC))
        }
        return wC.updateHeight(zC, 0)
      }
      static empty() {
        return new Zw(0, 0, 0)
      }
      static of (CC) {
        if (1 == CC.length) return CC[0];
        let FC = 0,
          zC = CC.length,
          IC = 0,
          wC = 0;
        for (;;)
          if (FC == zC)
            if (IC > 2 * wC) {
              let wC = CC[FC - 1];
              wC.break ? CC.splice(--FC, 1, wC.left, null, wC.right) : CC.splice(--FC, 1, wC.left, wC.right), zC += 1 + wC.break, IC -= wC.size
            } else {
              if (!(wC > 2 * IC)) break;
              {
                let FC = CC[zC];
                FC.break ? CC.splice(zC, 1, FC.left, null, FC.right) : CC.splice(zC, 1, FC.left, FC.right), zC += 2 + FC.break, wC -= FC.size
              }
            }
        else if (IC < wC) {
          let zC = CC[FC++];
          zC && (IC += zC.size)
        } else {
          let FC = CC[--zC];
          FC && (wC += FC.size)
        }
        let cC = 0;
        return null == CC[FC - 1] ? (cC = 1, FC--) : null == CC[FC] && (cC = 1, zC++), new Qw(Rw.of(CC.slice(0, FC)), cC, Rw.of(CC.slice(zC)))
      }
    }

    function Ow(CC, FC) {
      return CC == FC ? CC : (CC.constructor != FC.constructor && (Uw = !0), FC)
    }
    Rw.prototype.size = 1;
    const bw = DC.replace({});
    class xw extends Rw {
      constructor(CC, FC, zC) {
        super(CC, FC), this.deco = zC, this.spaceAbove = 0
      }
      mainBlock(CC, FC) {
        return new Vw(FC, this.length, CC + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(CC, FC, zC, IC) {
        return this.spaceAbove && CC < zC + this.spaceAbove ? new Vw(IC, 0, zC, this.spaceAbove, bw) : this.mainBlock(zC, IC)
      }
      lineAt(CC, FC, zC, IC, wC) {
        let cC = this.mainBlock(IC, wC);
        return this.spaceAbove ? this.blockAt(0, zC, IC, wC).join(cC) : cC
      }
      forEachLine(CC, FC, zC, IC, wC, cC) {
        CC <= wC + this.length && FC >= wC && cC(this.lineAt(0, aw.ByPos, zC, IC, wC))
      }
      setMeasuredHeight(CC) {
        let FC = CC.heights[CC.index++];
        FC < 0 ? (this.spaceAbove = -FC, FC = CC.heights[CC.index++]) : this.spaceAbove = 0, this.setHeight(FC)
      }
      updateHeight(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          zC = arguments.length > 3 ? arguments[3] : void 0;
        return zC && zC.from <= FC && zC.more && this.setMeasuredHeight(zC), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Zw extends xw {
      constructor(CC, FC, zC) {
        super(CC, FC, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = zC
      }
      mainBlock(CC, FC) {
        return new Vw(FC, this.length, CC + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(CC, FC, zC) {
        let IC = zC[0];
        return 1 == zC.length && (IC instanceof Zw || IC instanceof Ew && 4 & IC.flags) && Math.abs(this.length - IC.length) < 10 ? (IC instanceof Ew ? IC = new Zw(IC.length, this.height, this.spaceAbove) : IC.height = this.height, this.outdated || (IC.outdated = !1), IC) : Rw.of(zC)
      }
      updateHeight(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          IC = arguments.length > 3 ? arguments[3] : void 0;
        return IC && IC.from <= FC && IC.more ? this.setMeasuredHeight(IC) : (zC || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, CC.heightForLine(this.length - this.collapsed)) + this.breaks * CC.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class Ew extends Rw {
      constructor(CC) {
        super(CC, 0)
      }
      heightMetrics(CC, FC) {
        let zC, IC = CC.doc.lineAt(FC).number,
          wC = CC.doc.lineAt(FC + this.length).number,
          cC = wC - IC + 1,
          gC = 0;
        if (CC.lineWrapping) {
          let FC = Math.min(this.height, CC.lineHeight * cC);
          zC = FC / cC, this.length > cC + 1 && (gC = (this.height - FC) / (this.length - cC - 1))
        } else zC = this.height / cC;
        return {
          firstLine: IC,
          lastLine: wC,
          perLine: zC,
          perChar: gC
        }
      }
      blockAt(CC, FC, zC, IC) {
        let {
          firstLine: wC,
          lastLine: cC,
          perLine: gC,
          perChar: yC
        } = this.heightMetrics(FC, IC);
        if (FC.lineWrapping) {
          let wC = IC + (CC < FC.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (CC - zC) / this.height)) * this.length)),
            cC = FC.doc.lineAt(wC),
            kC = gC + cC.length * yC,
            GC = Math.max(zC, CC - kC / 2);
          return new Vw(cC.from, cC.length, GC, kC, 0)
        } {
          let IC = Math.max(0, Math.min(cC - wC, Math.floor((CC - zC) / gC))),
            {
              from: yC,
              length: kC
            } = FC.doc.line(wC + IC);
          return new Vw(yC, kC, zC + gC * IC, gC, 0)
        }
      }
      lineAt(CC, FC, zC, IC, wC) {
        if (FC == aw.ByHeight) return this.blockAt(CC, zC, IC, wC);
        if (FC == aw.ByPosNoHeight) {
          let {
            from: FC,
            to: IC
          } = zC.doc.lineAt(CC);
          return new Vw(FC, IC - FC, 0, 0, 0)
        }
        let {
          firstLine: cC,
          perLine: gC,
          perChar: yC
        } = this.heightMetrics(zC, wC), kC = zC.doc.lineAt(CC), GC = gC + kC.length * yC, vC = kC.number - cC, pC = IC + gC * vC + yC * (kC.from - wC - vC);
        return new Vw(kC.from, kC.length, Math.max(IC, Math.min(pC, IC + this.height - GC)), GC, 0)
      }
      forEachLine(CC, FC, zC, IC, wC, cC) {
        CC = Math.max(CC, wC), FC = Math.min(FC, wC + this.length);
        let {
          firstLine: gC,
          perLine: yC,
          perChar: kC
        } = this.heightMetrics(zC, wC);
        for (let GC = CC, vC = IC; GC <= FC;) {
          let FC = zC.doc.lineAt(GC);
          if (GC == CC) {
            let zC = FC.number - gC;
            vC += yC * zC + kC * (CC - wC - zC)
          }
          let IC = yC + kC * FC.length;
          cC(new Vw(FC.from, FC.length, vC, IC, 0)), vC += IC, GC = FC.to + 1
        }
      }
      replace(CC, FC, zC) {
        let IC = this.length - FC;
        if (IC > 0) {
          let CC = zC[zC.length - 1];
          CC instanceof Ew ? zC[zC.length - 1] = new Ew(CC.length + IC) : zC.push(null, new Ew(IC - 1))
        }
        if (CC > 0) {
          let FC = zC[0];
          FC instanceof Ew ? zC[0] = new Ew(CC + FC.length) : zC.unshift(new Ew(CC - 1), null)
        }
        return Rw.of(zC)
      }
      decomposeLeft(CC, FC) {
        FC.push(new Ew(CC - 1), null)
      }
      decomposeRight(CC, FC) {
        FC.push(null, new Ew(this.length - CC - 1))
      }
      updateHeight(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          IC = arguments.length > 3 ? arguments[3] : void 0,
          wC = FC + this.length;
        if (IC && IC.from <= FC + this.length && IC.more) {
          let zC = [],
            cC = Math.max(FC, IC.from),
            gC = -1;
          for (IC.from > FC && zC.push(new Ew(IC.from - FC - 1).updateHeight(CC, FC)); cC <= wC && IC.more;) {
            let FC = CC.doc.lineAt(cC).length;
            zC.length && zC.push(null);
            let wC = IC.heights[IC.index++],
              yC = 0;
            wC < 0 && (yC = -wC, wC = IC.heights[IC.index++]), -1 == gC ? gC = wC : Math.abs(wC - gC) >= Hw && (gC = -2);
            let kC = new Zw(FC, wC, yC);
            kC.outdated = !1, zC.push(kC), cC += FC + 1
          }
          cC <= wC && zC.push(null, new Ew(wC - cC).updateHeight(CC, cC));
          let yC = Rw.of(zC);
          return (gC < 0 || Math.abs(yC.height - this.height) >= Hw || Math.abs(gC - this.heightMetrics(CC, FC).perLine) >= Hw) && (Uw = !0), Ow(this, yC)
        }
        return (zC || this.outdated) && (this.setHeight(CC.heightForGap(FC, FC + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Qw extends Rw {
      constructor(CC, FC, zC) {
        super(CC.length + FC + zC.length, CC.height + zC.height, FC | (CC.outdated || zC.outdated ? 2 : 0)), this.left = CC, this.right = zC, this.size = CC.size + zC.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(CC, FC, zC, IC) {
        let wC = zC + this.left.height;
        return CC < wC ? this.left.blockAt(CC, FC, zC, IC) : this.right.blockAt(CC, FC, wC, IC + this.left.length + this.break)
      }
      lineAt(CC, FC, zC, IC, wC) {
        let cC = IC + this.left.height,
          gC = wC + this.left.length + this.break,
          yC = FC == aw.ByHeight ? CC < cC : CC < gC,
          kC = yC ? this.left.lineAt(CC, FC, zC, IC, wC) : this.right.lineAt(CC, FC, zC, cC, gC);
        if (this.break || (yC ? kC.to < gC : kC.from > gC)) return kC;
        let GC = FC == aw.ByPosNoHeight ? aw.ByPosNoHeight : aw.ByPos;
        return yC ? kC.join(this.right.lineAt(gC, GC, zC, cC, gC)) : this.left.lineAt(gC, GC, zC, IC, wC).join(kC)
      }
      forEachLine(CC, FC, zC, IC, wC, cC) {
        let gC = IC + this.left.height,
          yC = wC + this.left.length + this.break;
        if (this.break) CC < yC && this.left.forEachLine(CC, FC, zC, IC, wC, cC), FC >= yC && this.right.forEachLine(CC, FC, zC, gC, yC, cC);
        else {
          let kC = this.lineAt(yC, aw.ByPos, zC, IC, wC);
          CC < kC.from && this.left.forEachLine(CC, kC.from - 1, zC, IC, wC, cC), kC.to >= CC && kC.from <= FC && cC(kC), FC > kC.to && this.right.forEachLine(kC.to + 1, FC, zC, gC, yC, cC)
        }
      }
      replace(CC, FC, zC) {
        let IC = this.left.length + this.break;
        if (FC < IC) return this.balanced(this.left.replace(CC, FC, zC), this.right);
        if (CC > this.left.length) return this.balanced(this.left, this.right.replace(CC - IC, FC - IC, zC));
        let wC = [];
        CC > 0 && this.decomposeLeft(CC, wC);
        let cC = wC.length;
        for (let gC of zC) wC.push(gC);
        if (CC > 0 && Dw(wC, cC - 1), FC < this.length) {
          let CC = wC.length;
          this.decomposeRight(FC, wC), Dw(wC, CC)
        }
        return Rw.of(wC)
      }
      decomposeLeft(CC, FC) {
        let zC = this.left.length;
        if (CC <= zC) return this.left.decomposeLeft(CC, FC);
        FC.push(this.left), this.break && (zC++, CC >= zC && FC.push(null)), CC > zC && this.right.decomposeLeft(CC - zC, FC)
      }
      decomposeRight(CC, FC) {
        let zC = this.left.length,
          IC = zC + this.break;
        if (CC >= IC) return this.right.decomposeRight(CC - IC, FC);
        CC < zC && this.left.decomposeRight(CC, FC), this.break && CC < IC && FC.push(null), FC.push(this.right)
      }
      balanced(CC, FC) {
        return CC.size > 2 * FC.size || FC.size > 2 * CC.size ? Rw.of(this.break ? [CC, null, FC] : [CC, FC]) : (this.left = Ow(this.left, CC), this.right = Ow(this.right, FC), this.setHeight(CC.height + FC.height), this.outdated = CC.outdated || FC.outdated, this.size = CC.size + FC.size, this.length = CC.length + this.break+FC.length, this)
      }
      updateHeight(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          IC = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: wC,
            right: cC
          } = this,
          gC = FC + wC.length + this.break,
          yC = null;
        return IC && IC.from <= FC + wC.length && IC.more ? yC = wC = wC.updateHeight(CC, FC, zC, IC) : wC.updateHeight(CC, FC, zC), IC && IC.from <= gC + cC.length && IC.more ? yC = cC = cC.updateHeight(CC, gC, zC, IC) : cC.updateHeight(CC, gC, zC), yC ? this.balanced(wC, cC) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Dw(CC, FC) {
      let zC, IC;
      null == CC[FC] && (zC = CC[FC - 1]) instanceof Ew && (IC = CC[FC + 1]) instanceof Ew && CC.splice(FC - 1, 3, new Ew(zC.length + 1 + IC.length))
    }
    class uw {
      constructor(CC, FC) {
        this.pos = CC, this.oracle = FC, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = CC
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(CC, FC) {
        if (this.lineStart > -1) {
          let CC = Math.min(FC, this.lineEnd),
            zC = this.nodes[this.nodes.length - 1];
          zC instanceof Zw ? zC.length += CC - this.pos : (CC > this.pos || !this.isCovered) && this.nodes.push(new Zw(CC - this.pos, -1, 0)), this.writtenTo = CC, FC > CC && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = FC
      }
      point(CC, FC, zC) {
        if (CC < FC || zC.heightRelevant) {
          let IC = zC.widget ? zC.widget.estimatedHeight : 0,
            wC = zC.widget ? zC.widget.lineBreaks : 0;
          IC < 0 && (IC = this.oracle.lineHeight);
          let cC = FC - CC;
          zC.block ? this.addBlock(new xw(cC, IC, zC)) : (cC || wC || IC >= 5) && this.addLineDeco(IC, wC, cC)
        } else FC > CC && this.span(CC, FC);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: CC,
          to: FC
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = CC, this.lineEnd = FC, this.writtenTo < CC && ((this.writtenTo < CC - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, CC - 1)), this.nodes.push(null)), this.pos > CC && this.nodes.push(new Zw(this.pos - CC, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(CC, FC) {
        let zC = new Ew(FC - CC);
        return this.oracle.doc.lineAt(CC).to == FC && (zC.flags |= 4), zC
      }
      ensureLine() {
        this.enterLine();
        let CC = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (CC instanceof Zw) return CC;
        let FC = new Zw(0, -1, 0);
        return this.nodes.push(FC), FC
      }
      addBlock(CC) {
        this.enterLine();
        let FC = CC.deco;
        FC && FC.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(CC), this.writtenTo = this.pos = this.pos + CC.length, FC && FC.endSide > 0 && (this.covering = CC)
      }
      addLineDeco(CC, FC, zC) {
        let IC = this.ensureLine();
        IC.length += zC, IC.collapsed += zC, IC.widgetHeight = Math.max(IC.widgetHeight, CC), IC.breaks += FC, this.writtenTo = this.pos = this.pos + zC
      }
      finish(CC) {
        let FC = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || FC instanceof Zw || this.isCovered ? (this.writtenTo < this.pos || null == FC) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Zw(0, -1, 0));
        let zC = CC;
        for (let IC of this.nodes) IC instanceof Zw && IC.updateHeight(this.oracle, zC), zC += IC ? IC.length : 1;
        return this.nodes
      }
      static build(CC, FC, zC, wC) {
        let cC = new uw(zC, CC);
        return IC.y.spans(FC, zC, wC, cC, 0), cC.finish(zC)
      }
    }

    function qw(CC, FC, zC) {
      let wC = new dw;
      return IC.y.compare(CC, FC, zC, wC, 0), wC.changes
    }
    class dw {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(CC, FC, zC, IC) {
        (CC < FC || zC && zC.heightRelevant || IC && IC.heightRelevant) && TC(CC, FC, this.changes, 5)
      }
    }

    function hw(CC, FC) {
      let zC = CC.getBoundingClientRect(),
        IC = CC.ownerDocument,
        wC = IC.defaultView || window,
        cC = Math.max(0, zC.left),
        gC = Math.min(wC.innerWidth, zC.right),
        yC = Math.max(0, zC.top),
        kC = Math.min(wC.innerHeight, zC.bottom);
      for (let GC = CC.parentNode; GC && GC != IC.body;)
        if (1 == GC.nodeType) {
          let FC = GC,
            zC = window.getComputedStyle(FC);
          if ((FC.scrollHeight > FC.clientHeight || FC.scrollWidth > FC.clientWidth) && "visible" != zC.overflow) {
            let zC = FC.getBoundingClientRect();
            cC = Math.max(cC, zC.left), gC = Math.min(gC, zC.right), yC = Math.max(yC, zC.top), kC = Math.min(GC == CC.parentNode ? wC.innerHeight : kC, zC.bottom)
          }
          GC = "absolute" == zC.position || "fixed" == zC.position ? FC.offsetParent : FC.parentNode
        } else {
          if (11 != GC.nodeType) break;
          GC = GC.host
        } return {
        left: cC - zC.left,
        right: Math.max(cC, gC) - zC.left,
        top: yC - (zC.top + FC),
        bottom: Math.max(yC, kC) - (zC.top + FC)
      }
    }

    function Tw(CC) {
      let FC = CC.getBoundingClientRect(),
        zC = CC.ownerDocument.defaultView || window;
      return FC.left < zC.innerWidth && FC.right > 0 && FC.top < zC.innerHeight && FC.bottom > 0
    }

    function Bw(CC, FC) {
      let zC = CC.getBoundingClientRect();
      return {
        left: 0,
        right: zC.right - zC.left,
        top: FC,
        bottom: zC.bottom - (zC.top + FC)
      }
    }
    class Xw {
      constructor(CC, FC, zC, IC) {
        this.from = CC, this.to = FC, this.size = zC, this.displaySize = IC
      }
      static same(CC, FC) {
        if (CC.length != FC.length) return !1;
        for (let zC = 0; zC < CC.length; zC++) {
          let IC = CC[zC],
            wC = FC[zC];
          if (IC.from != wC.from || IC.to != wC.to || IC.size != wC.size) return !1
        }
        return !0
      }
      draw(CC, FC) {
        return DC.replace({
          widget: new mw(this.displaySize * (FC ? CC.scaleY : CC.scaleX), FC)
        }).range(this.from, this.to)
      }
    }
    class mw extends EC {
      constructor(CC, FC) {
        super(), this.size = CC, this.vertical = FC
      }
      eq(CC) {
        return CC.size == this.size && CC.vertical == this.vertical
      }
      toDOM() {
        let CC = document.createElement("div");
        return this.vertical ? CC.style.height = this.size + "px" : (CC.style.width = this.size + "px", CC.style.height = "2px", CC.style.display = "inline-block"), CC
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class Lw {
      constructor(CC, FC) {
        this.view = CC, this.state = FC, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Yw, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = NF.LTR, this.zzC = [], this.mustEnforceCursorAssoc = !1;
        let zC = FC.facet(yz).some((CC => "function" != typeof CC && "cm-lineWrapping" == CC.class));
        this.heightOracle = new Pw(zC), this.stateDeco = rw(FC), this.heightMap = Rw.empty().applyChanges(this.stateDeco, IC.K.empty, this.heightOracle.setDoc(FC.doc), [new Jz(0, 0, 0, FC.doc.length)]);
        for (let IC = 0; IC < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); IC++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = DC.set(this.lineGaps.map((CC => CC.draw(this, !1)))), this.scrollParent = CC.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let CC = [this.viewport],
          {
            main: FC
          } = this.state.selection;
        for (let zC = 0; zC <= 1; zC++) {
          let IC = zC ? FC.head : FC.anchor;
          if (!CC.some((CC => {
              let {
                from: FC,
                to: zC
              } = CC;
              return IC >= FC && IC <= zC
            }))) {
            let {
              from: FC,
              to: zC
            } = this.lineBlockAt(IC);
            CC.push(new lw(FC, zC))
          }
        }
        return this.viewports = CC.sort(((CC, FC) => CC.from - FC.from)), this.updateScaler()
      }
      updateScaler() {
        let CC = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Yw : new Aw(this.heightOracle, this.heightMap, this.viewports), CC.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (CC => {
          this.viewportLines.push(ow(CC, this.scaler))
        }))
      }
      update(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = CC.state;
        let zC = this.stateDeco;
        this.stateDeco = rw(this.state);
        let wC = CC.changedRanges,
          cC = Jz.extendWithRanges(wC, qw(zC, this.stateDeco, CC ? CC.changes : IC.ChangeSet.empty(this.state.doc.length))),
          gC = this.heightMap.height,
          yC = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Sw(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, CC.startState.doc, this.heightOracle.setDoc(this.state.doc), cC), (this.heightMap.height != gC || Uw) && (CC.flags |= 2), yC ? (this.scrollAnchorPos = CC.changes.mapPos(yC.from, -1), this.scrollAnchorHeight = yC.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = gC);
        let kC = cC.length ? this.mapViewport(this.viewport, CC.changes) : this.viewport;
        (FC && (FC.range.head < kC.from || FC.range.head > kC.to) || !this.viewportIsAppropriate(kC)) && (kC = this.getViewport(0, FC));
        let GC = kC.from != this.viewport.from || kC.to != this.viewport.to;
        this.viewport = kC, CC.flags |= this.updateForViewport(), (GC || !CC.changes.empty || 2 & CC.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, CC.changes))), CC.flags |= this.computeVisibleRanges(CC.changes), FC && (this.scrollTarget = FC), !this.mustEnforceCursorAssoc && (CC.selectionSet || CC.focusChanged) && CC.view.lineWrapping && CC.state.selection.main.empty && CC.state.selection.main.assoc && !CC.state.facet(KF) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: CC
        } = this, FC = CC.contentDOM, zC = window.getComputedStyle(FC), wC = this.heightOracle, cC = zC.whiteSpace;
        this.defaultTextDirection = "rtl" == zC.direction ? NF.RTL : NF.LTR;
        let gC = this.heightOracle.mustRefreshForWrapping(cC) || "refresh" === this.mustMeasureContent,
          yC = FC.getBoundingClientRect(),
          kC = gC || this.mustMeasureContent || this.contentDOMHeight != yC.height;
        this.contentDOMHeight = yC.height, this.mustMeasureContent = !1;
        let GC = 0,
          vC = 0;
        if (yC.width && yC.height) {
          let {
            scaleX: CC,
            scaleY: zC
          } = oC(FC, yC);
          (CC > .005 && Math.abs(this.scaleX - CC) > .005 || zC > .005 && Math.abs(this.scaleY - zC) > .005) && (this.scaleX = CC, this.scaleY = zC, GC |= 16, gC = kC = !0)
        }
        let pC = (parseInt(zC.paddingTop) || 0) * this.scaleY,
          nC = (parseInt(zC.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == pC && this.paddingBottom == nC || (this.paddingTop = pC, this.paddingBottom = nC, GC |= 18), this.editorWidth != CC.scrollDOM.clientWidth && (wC.lineWrapping && (kC = !0), this.editorWidth = CC.scrollDOM.clientWidth, GC |= 16);
        let MC = FF(this.view.contentDOM, !1).y;
        MC != this.scrollParent && (this.scrollParent = MC, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let NC = this.getScrollOffset();
        this.scrollOffset != NC && (this.scrollAnchorHeight = -1, this.scrollOffset = NC), this.scrolledToBottom = vF(this.scrollParent || CC.win);
        let iC = (this.printing ? Bw : hw)(FC, this.paddingTop),
          tC = iC.top - this.pixelViewport.top,
          JC = iC.bottom - this.pixelViewport.bottom;
        this.pixelViewport = iC;
        let fC = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (fC != this.inView && (this.inView = fC, fC && (kC = !0)), !this.inView && !this.scrollTarget && !Tw(CC.dom)) return 0;
        let UC = yC.width;
        if (this.contentDOMWidth == UC && this.editorHeight == CC.scrollDOM.clientHeight || (this.contentDOMWidth = yC.width, this.editorHeight = CC.scrollDOM.clientHeight, GC |= 16), kC) {
          let FC = CC.docView.measureVisibleLineHeights(this.viewport);
          if (wC.mustRefreshForHeights(FC) && (gC = !0), gC || wC.lineWrapping && Math.abs(UC - this.contentDOMWidth) > wC.charWidth) {
            let {
              lineHeight: zC,
              charWidth: IC,
              textHeight: yC
            } = CC.docView.measureTextSize();
            gC = zC > 0 && wC.refresh(cC, zC, IC, yC, Math.max(5, UC / IC), FC), gC && (CC.docView.minWidth = 0, GC |= 16)
          }
          tC > 0 && JC > 0 ? vC = Math.max(tC, JC) : tC < 0 && JC < 0 && (vC = Math.min(tC, JC)), Sw();
          for (let zC of this.viewports) {
            let cC = zC.from == this.viewport.from ? FC : CC.docView.measureVisibleLineHeights(zC);
            this.heightMap = (gC ? Rw.empty().applyChanges(this.stateDeco, IC.K.empty, this.heightOracle, [new Jz(0, 0, 0, CC.state.doc.length)]) : this.heightMap).updateHeight(wC, 0, gC, new Ww(zC.from, cC))
          }
          Uw && (GC |= 2)
        }
        let SC = !this.viewportIsAppropriate(this.viewport, vC) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return SC && (2 & GC && (GC |= this.updateScaler()), this.viewport = this.getViewport(vC, this.scrollTarget), GC |= this.updateForViewport()), (2 & GC || SC) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(gC ? [] : this.lineGaps, CC)), GC |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, CC.docView.enforceCursorAssoc()), GC
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(CC, FC) {
        let zC = .5 - Math.max(-.5, Math.min(.5, CC / 1e3 / 2)),
          IC = this.heightMap,
          wC = this.heightOracle,
          {
            visibleTop: cC,
            visibleBottom: gC
          } = this,
          yC = new lw(IC.lineAt(cC - 1e3 * zC, aw.ByHeight, wC, 0, 0).from, IC.lineAt(gC + 1e3 * (1 - zC), aw.ByHeight, wC, 0, 0).to);
        if (FC) {
          let {
            head: CC
          } = FC.range;
          if (CC < yC.from || CC > yC.to) {
            let zC, cC = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              gC = IC.lineAt(CC, aw.ByPos, wC, 0, 0);
            zC = "center" == FC.y ? (gC.top + gC.bottom) / 2 - cC / 2 : "start" == FC.y || "nearest" == FC.y && CC < yC.from ? gC.top : gC.bottom - cC, yC = new lw(IC.lineAt(zC - 500, aw.ByHeight, wC, 0, 0).from, IC.lineAt(zC + cC + 500, aw.ByHeight, wC, 0, 0).to)
          }
        }
        return yC
      }
      mapViewport(CC, FC) {
        let zC = FC.mapPos(CC.from, -1),
          IC = FC.mapPos(CC.to, 1);
        return new lw(this.heightMap.lineAt(zC, aw.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(IC, aw.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(CC) {
        let {
          from: FC,
          to: zC
        } = CC, IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: wC
        } = this.heightMap.lineAt(FC, aw.ByPos, this.heightOracle, 0, 0), {
          bottom: cC
        } = this.heightMap.lineAt(zC, aw.ByPos, this.heightOracle, 0, 0), {
          visibleTop: gC,
          visibleBottom: yC
        } = this;
        return (0 == FC || wC <= gC - Math.max(10, Math.min(-IC, 250))) && (zC == this.state.doc.length || cC >= yC + Math.max(10, Math.min(IC, 250))) && wC > gC - 2e3 && cC < yC + 2e3
      }
      mapLineGaps(CC, FC) {
        if (!CC.length || FC.empty) return CC;
        let zC = [];
        for (let IC of CC) FC.touchesRange(IC.from, IC.to) || zC.push(new Xw(FC.mapPos(IC.from), FC.mapPos(IC.to), IC.size, IC.displaySize));
        return zC
      }
      ensureLineGaps(CC, FC) {
        let zC = this.heightOracle.lineWrapping,
          wC = zC ? 1e4 : 2e3,
          cC = wC >> 1,
          gC = wC << 1;
        if (this.defaultTextDirection != NF.LTR && !zC) return [];
        let yC = [],
          kC = (wC, gC, GC, vC) => {
            if (gC - wC < cC) return;
            let pC = this.state.selection.main,
              nC = [pC.from];
            pC.empty || nC.push(pC.to);
            for (let CC of nC)
              if (CC > wC && CC < gC) return kC(wC, CC - 10, GC, vC), void kC(CC + 10, gC, GC, vC);
            let MC = Kw(CC, (CC => CC.from >= GC.from && CC.to <= GC.to && Math.abs(CC.from - wC) < cC && Math.abs(CC.to - gC) < cC && !nC.some((FC => CC.from < FC && CC.to > FC))));
            if (!MC) {
              if (gC < GC.to && FC && zC && FC.zzC.some((CC => CC.from <= gC && CC.to >= gC))) {
                let CC = FC.moveToLineBoundary(IC.j.cursor(gC), !1, !0).head;
                CC > wC && (gC = CC)
              }
              let CC = this.gapSize(GC, wC, gC, vC);
              MC = new Xw(wC, gC, CC, zC || CC < 2e6 ? CC : 2e6)
            }
            yC.push(MC)
          },
          GC = FC => {
            if (FC.length < gC || FC.type != QC.Text) return;
            let IC = ew(FC.from, FC.to, this.stateDeco);
            if (IC.total < gC) return;
            let cC, yC, GC = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (zC) {
              let CC, zC, gC = wC / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != GC) {
                let wC = jw(IC, GC),
                  cC = ((this.visibleBottom - this.visibleTop) / 2 + gC) / FC.height;
                CC = wC - cC, zC = wC + cC
              } else CC = (this.visibleTop - FC.top - gC) / FC.height, zC = (this.visibleBottom - FC.top + gC) / FC.height;
              cC = sw(IC, CC), yC = sw(IC, zC)
            } else {
              let zC = IC.total * this.heightOracle.charWidth,
                gC = wC * this.heightOracle.charWidth,
                kC = 0;
              if (zC > 2e6)
                for (let IC of CC) IC.from >= FC.from && IC.from < FC.to && IC.size != IC.displaySize && IC.from * this.heightOracle.charWidth + kC < this.pixelViewport.left && (kC = IC.size - IC.displaySize);
              let vC, pC, nC = this.pixelViewport.left + kC,
                MC = this.pixelViewport.right + kC;
              if (null != GC) {
                let CC = jw(IC, GC),
                  FC = ((MC - nC) / 2 + gC) / zC;
                vC = CC - FC, pC = CC + FC
              } else vC = (nC - gC) / zC, pC = (MC + gC) / zC;
              cC = sw(IC, vC), yC = sw(IC, pC)
            }
            cC > FC.from && kC(FC.from, cC, FC, IC), yC < FC.to && kC(yC, FC.to, FC, IC)
          };
        for (let IC of this.viewportLines) Array.isArray(IC.type) ? IC.type.forEach(GC) : GC(IC);
        return yC
      }
      gapSize(CC, FC, zC, IC) {
        let wC = jw(IC, zC) - jw(IC, FC);
        return this.heightOracle.lineWrapping ? CC.height * wC : IC.total * this.heightOracle.charWidth * wC
      }
      updateLineGaps(CC) {
        Xw.same(CC, this.lineGaps) || (this.lineGaps = CC, this.lineGapDeco = DC.set(CC.map((CC => CC.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(CC) {
        let FC = this.stateDeco;
        this.lineGaps.length && (FC = FC.concat(this.lineGapDeco));
        let zC = [];
        IC.y.spans(FC, this.viewport.from, this.viewport.to, {
          span(CC, FC) {
            zC.push({
              from: CC,
              to: FC
            })
          },
          point() {}
        }, 20);
        let wC = 0;
        if (zC.length != this.zzC.length) wC = 12;
        else
          for (let IC = 0; IC < zC.length && !(8 & wC); IC++) {
            let FC = this.zzC[IC],
              cC = zC[IC];
            FC.from == cC.from && FC.to == cC.to || (wC |= 4, CC && CC.mapPos(FC.from, -1) == cC.from && CC.mapPos(FC.to, 1) == cC.to || (wC |= 8))
          }
        return this.zzC = zC, wC
      }
      lineBlockAt(CC) {
        return CC >= this.viewport.from && CC <= this.viewport.to && this.viewportLines.find((FC => FC.from <= CC && FC.to >= CC)) || ow(this.heightMap.lineAt(CC, aw.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(CC) {
        return CC >= this.viewportLines[0].top && CC <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((FC => FC.top <= CC && FC.bottom >= CC)) || ow(this.heightMap.lineAt(this.scaler.fromDOM(CC), aw.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(CC) {
        let FC = this.lineBlockAtHeight(CC + 8);
        return FC.from >= this.viewport.from || this.viewportLines[0].top - CC > 200 ? FC : this.viewportLines[0]
      }
      elementAtHeight(CC) {
        return ow(this.heightMap.blockAt(this.scaler.fromDOM(CC), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class lw {
      constructor(CC, FC) {
        this.from = CC, this.to = FC
      }
    }

    function ew(CC, FC, zC) {
      let wC = [],
        cC = CC,
        gC = 0;
      return IC.y.spans(zC, CC, FC, {
        span() {},
        point(CC, FC) {
          CC > cC && (wC.push({
            from: cC,
            to: CC
          }), gC += CC - cC), cC = FC
        }
      }, 20), cC < FC && (wC.push({
        from: cC,
        to: FC
      }), gC += FC - cC), {
        total: gC,
        Tn: wC
      }
    }

    function sw(CC, FC) {
      let {
        total: zC,
        Tn: IC
      } = CC;
      if (FC <= 0) return IC[0].from;
      if (FC >= 1) return IC[IC.length - 1].to;
      let wC = Math.floor(zC * FC);
      for (let cC = 0;; cC++) {
        let {
          from: CC,
          to: FC
        } = IC[cC], zC = FC - CC;
        if (wC <= zC) return CC + wC;
        wC -= zC
      }
    }

    function jw(CC, FC) {
      let zC = 0;
      for (let {
          from: IC,
          to: wC
        }
        of CC.Tn) {
        if (FC <= wC) {
          zC += FC - IC;
          break
        }
        zC += wC - IC
      }
      return zC / CC.total
    }

    function Kw(CC, FC) {
      for (let zC of CC)
        if (FC(zC)) return zC
    }
    const Yw = {
      toDOM: CC => CC,
      fromDOM: CC => CC,
      scale: 1,
      eq(CC) {
        return CC == this
      }
    };

    function rw(CC) {
      let FC = CC.facet(kz).filter((CC => "function" != typeof CC)),
        zC = CC.facet(vz).filter((CC => "function" != typeof CC));
      return zC.length && FC.push(IC.y.join(zC)), FC
    }
    class Aw {
      constructor(CC, FC, zC) {
        let IC = 0,
          wC = 0,
          cC = 0;
        this.viewports = zC.map((zC => {
          let {
            from: wC,
            to: cC
          } = zC, gC = FC.lineAt(wC, aw.ByPos, CC, 0, 0).top, yC = FC.lineAt(cC, aw.ByPos, CC, 0, 0).bottom;
          return IC += yC - gC, {
            from: wC,
            to: cC,
            top: gC,
            bottom: yC,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - IC) / (FC.height - IC);
        for (let gC of this.viewports) gC.domTop = cC + (gC.top - wC) * this.scale, cC = gC.domBottom = gC.domTop + (gC.bottom - gC.top), wC = gC.bottom
      }
      toDOM(CC) {
        for (let FC = 0, zC = 0, IC = 0;; FC++) {
          let wC = FC < this.viewports.length ? this.viewports[FC] : null;
          if (!wC || CC < wC.top) return IC + (CC - zC) * this.scale;
          if (CC <= wC.bottom) return wC.domTop + (CC - wC.top);
          zC = wC.bottom, IC = wC.domBottom
        }
      }
      fromDOM(CC) {
        for (let FC = 0, zC = 0, IC = 0;; FC++) {
          let wC = FC < this.viewports.length ? this.viewports[FC] : null;
          if (!wC || CC < wC.domTop) return zC + (CC - IC) / this.scale;
          if (CC <= wC.domBottom) return wC.top + (CC - wC.domTop);
          zC = wC.bottom, IC = wC.domBottom
        }
      }
      eq(CC) {
        return CC instanceof Aw && (this.scale == CC.scale && this.viewports.length == CC.viewports.length && this.viewports.every(((FC, zC) => FC.from == CC.viewports[zC].from && FC.to == CC.viewports[zC].to)))
      }
    }

    function ow(CC, FC) {
      if (1 == FC.scale) return CC;
      let zC = FC.toDOM(CC.top),
        IC = FC.toDOM(CC.bottom);
      return new Vw(CC.from, CC.length, zC, IC - zC, Array.isArray(CC._content) ? CC._content.map((CC => ow(CC, FC))) : CC._content)
    }
    const Cc = IC.l.define({
        combine: CC => CC.join(" ")
      }),
      Fc = IC.l.define({
        combine: CC => CC.indexOf(!0) > -1
      }),
      zc = wC.c.newName(),
      Ic = wC.c.newName(),
      wc = wC.c.newName(),
      cc = {
        "&light": "." + Ic,
        "&dark": "." + wc
      };

    function gc(CC, FC, zC) {
      return new wC.c(FC, {
        finish: FC => /&/.test(FC) ? FC.replace(/&\w*/, (FC => {
          if ("&" == FC) return CC;
          if (!zC || !zC[FC]) throw new RangeError(`Unsupported selector: ${FC}`);
          return zC[FC]
        })) : CC + " " + FC
      })
    }
    const yc = gc("." + zc, {
        "&": {
          position: "relative !important",
          boxSizing: "border-box",
          "&.cm-focused": {
            outline: "1px dotted #212121"
          },
          display: "flex !important",
          flexDirection: "column"
        },
        ".cm-scroller": {
          display: "flex !important",
          alignItems: "flex-start !important",
          fontFamily: "monospace",
          lineHeight: 1.4,
          height: "100%",
          overflowX: "auto",
          position: "relative",
          zIndex: 0,
          overflowAnchor: "none"
        },
        ".cm-content": {
          margin: 0,
          flexGrow: 2,
          flexShrink: 0,
          display: "block",
          whiteSpace: "pre",
          wordWrap: "normal",
          boxSizing: "border-box",
          minHeight: "100%",
          padding: "4px 0",
          outline: "none",
          "&[contenteditable=true]": {
            WebkitUserModify: "read-write-plaintext-only"
          }
        },
        ".cm-lineWrapping": {
          whiteSpace_fallback: "pre-wrap",
          whiteSpace: "break-spaces",
          wordBreak: "break-word",
          overflowWrap: "anywhere",
          flexShrink: 1
        },
        "&light .cm-content": {
          caretColor: "black"
        },
        "&dark .cm-content": {
          caretColor: "white"
        },
        ".cm-line": {
          display: "block",
          padding: "0 2px 0 6px"
        },
        ".cm-layer": {
          position: "absolute",
          left: 0,
          top: 0,
          contain: "size style",
          "& > *": {
            position: "absolute"
          }
        },
        "&light .cm-selectionBackground": {
          background: "#d9d9d9"
        },
        "&dark .cm-selectionBackground": {
          background: "#222"
        },
        "&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
          background: "#d7d4f0"
        },
        "&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
          background: "#233"
        },
        ".cm-cursorLayer": {
          pointerEvents: "none"
        },
        "&.cm-focused > .cm-scroller > .cm-cursorLayer": {
          animation: "steps(1) cm-blink 1.2s infinite"
        },
        "@keyframes cm-blink": {
          "0%": {},
          "50%": {
            opacity: 0
          },
          "100%": {}
        },
        "@keyframes cm-blink2": {
          "0%": {},
          "50%": {
            opacity: 0
          },
          "100%": {}
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeft: "1.2px solid black",
          marginLeft: "-0.6px",
          pointerEvents: "none"
        },
        ".cm-cursor": {
          display: "none"
        },
        "&dark .cm-cursor": {
          borderLeftColor: "#ddd"
        },
        ".cm-selectionHandle": {
          backgroundColor: "currentColor",
          width: "1.5px"
        },
        ".cm-selectionHandle-start::before, .cm-selectionHandle-end::before": {
          content: '""',
          backgroundColor: "inherit",
          borderRadius: "50%",
          width: "8px",
          height: "8px",
          position: "absolute",
          left: "-3.25px"
        },
        ".cm-selectionHandle-start::before": {
          top: "-8px"
        },
        ".cm-selectionHandle-end::before": {
          bottom: "-8px"
        },
        ".cm-dropCursor": {
          position: "absolute"
        },
        "&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": {
          display: "block"
        },
        ".cm-iso": {
          unicodeBidi: "isolate"
        },
        ".cm-announced": {
          position: "fixed",
          top: "-10000px"
        },
        "@media print": {
          ".cm-announced": {
            display: "none"
          }
        },
        "&light .cm-activeLine": {
          backgroundColor: "#cceeff44"
        },
        "&dark .cm-activeLine": {
          backgroundColor: "#99eeff33"
        },
        "&light .cm-specialChar": {
          color: "red"
        },
        "&dark .cm-specialChar": {
          color: "#f78"
        },
        ".cm-gutters": {
          flexShrink: 0,
          display: "flex",
          height: "100%",
          boxSizing: "border-box",
          zIndex: 200
        },
        ".cm-gutters-before": {
          insetInlineStart: 0
        },
        ".cm-gutters-after": {
          insetInlineEnd: 0
        },
        "&light .cm-gutters": {
          backgroundColor: "#f5f5f5",
          color: "#6c6c6c",
          border: "0px solid #ddd",
          "&.cm-gutters-before": {
            borderRightWidth: "1px"
          },
          "&.cm-gutters-after": {
            borderLeftWidth: "1px"
          }
        },
        "&dark .cm-gutters": {
          backgroundColor: "#333338",
          color: "#ccc"
        },
        ".cm-gutter": {
          display: "flex !important",
          flexDirection: "column",
          flexShrink: 0,
          boxSizing: "border-box",
          minHeight: "100%",
          overflow: "hidden"
        },
        ".cm-gutterElement": {
          boxSizing: "border-box"
        },
        ".cm-lineNumbers .cm-gutterElement": {
          padding: "0 3px 0 5px",
          minWidth: "20px",
          textAlign: "right",
          whiteSpace: "nowrap"
        },
        "&light .cm-activeLineGutter": {
          backgroundColor: "#e2f2ff"
        },
        "&dark .cm-activeLineGutter": {
          backgroundColor: "#222227"
        },
        ".cm-panels": {
          boxSizing: "border-box",
          position: "sticky",
          left: 0,
          right: 0,
          zIndex: 300
        },
        "&light .cm-panels": {
          backgroundColor: "#f5f5f5",
          color: "black"
        },
        "&light .cm-panels-top": {
          borderBottom: "1px solid #ddd"
        },
        "&light .cm-panels-bottom": {
          borderTop: "1px solid #ddd"
        },
        "&dark .cm-panels": {
          backgroundColor: "#333338",
          color: "white"
        },
        ".cm-dialog": {
          padding: "2px 19px 4px 6px",
          position: "relative",
          "& label": {
            fontSize: "80%"
          }
        },
        ".cm-dialog-close": {
          position: "absolute",
          top: "3px",
          right: "4px",
          backgroundColor: "inherit",
          border: "none",
          font: "inherit",
          fontSize: "14px",
          padding: "0"
        },
        ".cm-tab": {
          display: "inline-block",
          overflow: "hidden",
          verticalAlign: "bottom"
        },
        ".cm-widgetBuffer": {
          verticalAlign: "text-top",
          height: "1em",
          width: 0,
          display: "inline"
        },
        ".cm-placeholder": {
          color: "#888",
          display: "inline-block",
          verticalAlign: "top",
          userSelect: "none"
        },
        ".cm-highlightSpace": {
          backgroundImage: "radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)",
          backgroundPosition: "center"
        },
        ".cm-highlightTab": {
          backgroundImage: 'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>\')',
          backgroundSize: "auto 100%",
          backgroundPosition: "right 90%",
          backgroundRepeat: "no-repeat"
        },
        ".cm-trailingSpace": {
          backgroundColor: "#ff332255"
        },
        ".cm-button": {
          verticalAlign: "middle",
          color: "inherit",
          fontSize: "70%",
          padding: ".2em 1em",
          borderRadius: "1px"
        },
        "&light .cm-button": {
          backgroundImage: "linear-gradient(#eff1f5, #d9d9df)",
          border: "1px solid #888",
          "&:active": {
            backgroundImage: "linear-gradient(#b4b4b4, #d0d3d6)"
          }
        },
        "&dark .cm-button": {
          backgroundImage: "linear-gradient(#393939, #111)",
          border: "1px solid #888",
          "&:active": {
            backgroundImage: "linear-gradient(#111, #333)"
          }
        },
        ".cm-textfield": {
          verticalAlign: "middle",
          color: "inherit",
          fontSize: "70%",
          border: "1px solid silver",
          padding: ".2em .5em"
        },
        "&light .cm-textfield": {
          backgroundColor: "white"
        },
        "&dark .cm-textfield": {
          border: "1px solid #555",
          backgroundColor: "inherit"
        }
      }, cc),
      kc = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Gc = aC.ie && aC.ie_version <= 11;
    class vc {
      constructor(CC) {
        this.view = CC, this.active = !1, this.editContext = null, this.selectionRange = new zF, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = CC.contentDOM, this.observer = new MutationObserver((FC => {
          for (let CC of FC) this.queue.push(CC);
          (aC.ie && aC.ie_version <= 11 || aC.ios && CC.composing) && FC.some((CC => "childList" == CC.type && CC.removedNodes.length || "characterData" == CC.type && CC.oldValue.length > CC.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !aC.android || !1 === CC.constructor.EDIT_CONTEXT || aC.chrome && aC.chrome_version < 126 || (this.editContext = new Nc(CC), CC.state.facet(Fz) && (CC.contentDOM.editContext = this.editContext.editContext)), Gc && (this.onCharData = CC => {
          this.queue.push({
            target: CC.target,
            type: "characterData",
            oldValue: CC.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.KU = this.KU.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var CC;
          (null === (CC = this.view.docView) || void 0 === CC ? void 0 : CC.lastUpdate) < Date.now() - 75 && this.KU()
        })), this.resizeScroll.observe(CC.scrollDOM)), this.addWindowListeners(this.win = CC.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((CC => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), CC.length > 0 && CC[CC.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((CC => {
          CC.length > 0 && CC[CC.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(CC) {
        this.view.inputState.runHandlers("scroll", CC), this.intersecting && this.view.measure()
      }
      onScroll(CC) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(CC)
      }
      KU() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(CC) {
        ("change" != CC.type && CC.type || CC.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(CC) {
        if (this.gapIntersection && (CC.length != this.gaps.length || this.gaps.some(((FC, zC) => FC != CC[zC])))) {
          this.gapIntersection.disconnect();
          for (let FC of CC) this.gapIntersection.observe(FC);
          this.gaps = CC
        }
      }
      onSelectionChange(CC) {
        let FC = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: zC
        } = this, IC = this.selectionRange;
        if (zC.state.facet(Fz) ? zC.root.activeElement != this.dom : !LC(this.dom, IC)) return;
        let wC = IC.anchorNode && zC.docView.tile.nearest(IC.anchorNode);
        wC && wC.isWidget() && wC.widget.ignoreEvent(CC) ? FC || (this.selectionChanged = !1) : (aC.ie && aC.ie_version <= 11 || aC.android && aC.chrome) && !zC.state.selection.main.empty && IC.focusNode && eC(IC.focusNode, IC.focusOffset, IC.anchorNode, IC.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: CC
        } = this, FC = XC(CC.root);
        if (!FC) return !1;
        let zC = aC.safari && 11 == CC.root.nodeType && CC.root.activeElement == this.dom && Mc(this.view, FC) || FC;
        if (!zC || this.selectionRange.eq(zC)) return !1;
        let IC = LC(this.dom, zC);
        return IC && !this.selectionChanged && CC.inputState.lastFocusTime > Date.now() - 200 && CC.inputState.lastTouchTime < Date.now() - 300 && GF(this.dom, zC) ? (this.view.inputState.lastFocusTime = 0, CC.docView.updateSelection(), !1) : (this.selectionRange.setRange(zC), IC && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(CC, FC) {
        this.selectionRange.set(CC.node, CC.offset, FC.node, FC.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let CC = 0,
          FC = null;
        for (let zC = this.dom; zC;)
          if (1 == zC.nodeType) !FC && CC < this.scrollTargets.length && this.scrollTargets[CC] == zC ? CC++ : FC || (FC = this.scrollTargets.slice(0, CC)), FC && FC.push(zC), zC = zC.assignedSlot || zC.parentNode;
          else {
            if (11 != zC.nodeType) break;
            zC = zC.host
          } if (CC < this.scrollTargets.length && !FC && (FC = this.scrollTargets.slice(0, CC)), FC) {
          for (let CC of this.scrollTargets) CC.removeEventListener("scroll", this.onScroll);
          for (let CC of this.scrollTargets = FC) CC.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(CC) {
        if (!this.active) return CC();
        try {
          return this.stop(), CC()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, kc), Gc && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Gc && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(CC, FC) {
        var zC;
        if (!this.delayedAndroidKey) {
          let CC = () => {
            let CC = this.delayedAndroidKey;
            if (CC) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = CC.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && CC.force && yF(this.dom, CC.key, CC.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(CC)
        }
        this.delayedAndroidKey && "Enter" != CC || (this.delayedAndroidKey = {
          key: CC,
          keyCode: FC,
          force: this.lastChange < Date.now() - 50 || !!(null === (zC = this.delayedAndroidKey) || void 0 === zC ? void 0 : zC.force)
        })
      }
      clearDelayedAndroidKey() {
        this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1
      }
      flushSoon() {
        this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame((() => {
          this.delayedFlush = -1, this.flush()
        })))
      }
      forceFlush() {
        this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush()
      }
      pendingRecords() {
        for (let CC of this.observer.takeRecords()) this.queue.push(CC);
        return this.queue
      }
      processRecords() {
        let CC = this.pendingRecords();
        CC.length && (this.queue = []);
        let FC = -1,
          zC = -1,
          IC = !1;
        for (let wC of CC) {
          let CC = this.readMutation(wC);
          CC && (CC.typeOver && (IC = !0), -1 == FC ? ({
            from: FC,
            to: zC
          } = CC) : (FC = Math.min(CC.from, FC), zC = Math.max(CC.to, zC)))
        }
        return {
          from: FC,
          to: zC,
          typeOver: IC
        }
      }
      readChange() {
        let {
          from: CC,
          to: FC,
          typeOver: zC
        } = this.processRecords(), IC = this.selectionChanged && LC(this.dom, this.selectionRange);
        if (CC < 0 && !IC) return null;
        CC > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let wC = new HI(this.view, CC, FC, zC);
        return this.view.docView.domChanged = {
          newSel: wC.newSel ? wC.newSel.main : null
        }, wC
      }
      flush() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        CC && this.readSelectionRange();
        let FC = this.readChange();
        if (!FC) return this.view.requestMeasure(), !1;
        let zC = this.view.state,
          IC = OI(this.view, FC);
        return this.view.state == zC && (FC.domChanged || FC.newSel && !DI(this.view.state.selection, FC.newSel.main)) && this.view.update([]), IC
      }
      readMutation(CC) {
        let FC = this.view.docView.tile.nearest(CC.target);
        if (!FC || FC.isWidget()) return null;
        if (FC.markDirty("attributes" == CC.type), "childList" == CC.type) {
          let zC = pc(FC, CC.previousSibling || CC.target.previousSibling, -1),
            IC = pc(FC, CC.nextSibling || CC.target.nextSibling, 1);
          return {
            from: zC ? FC.posAfter(zC) : FC.posAtStart,
            to: IC ? FC.posBefore(IC) : FC.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == CC.type ? {
          from: FC.posAtStart,
          to: FC.posAtEnd,
          typeOver: CC.target.nodeValue == CC.oldValue
        } : null
      }
      setWindow(CC) {
        CC != this.win && (this.removeWindowListeners(this.win), this.win = CC, this.addWindowListeners(this.win))
      }
      addWindowListeners(CC) {
        CC.addEventListener("resize", this.KU), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : CC.addEventListener("beforeprint", this.onPrint), CC.addEventListener("scroll", this.onScroll), CC.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(CC) {
        CC.removeEventListener("scroll", this.onScroll), CC.removeEventListener("resize", this.KU), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : CC.removeEventListener("beforeprint", this.onPrint), CC.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(CC) {
        this.editContext && (this.editContext.update(CC), CC.startState.facet(Fz) != CC.state.facet(Fz) && (CC.view.contentDOM.editContext = CC.state.facet(Fz) ? this.editContext.editContext : null))
      }
      destroy() {
        var CC, FC, zC;
        this.stop(), null === (CC = this.intersection) || void 0 === CC || CC.disconnect(), null === (FC = this.gapIntersection) || void 0 === FC || FC.disconnect(), null === (zC = this.resizeScroll) || void 0 === zC || zC.disconnect();
        for (let IC of this.scrollTargets) IC.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function pc(CC, FC, zC) {
      for (; FC;) {
        let IC = Sz.get(FC);
        if (IC && IC.parent == CC) return IC;
        let wC = FC.parentNode;
        FC = wC != CC.dom ? wC : zC > 0 ? FC.nextSibling : FC.previousSibling
      }
      return null
    }

    function nc(CC, FC) {
      let zC = FC.startContainer,
        IC = FC.startOffset,
        wC = FC.endContainer,
        cC = FC.endOffset,
        gC = CC.docView.domAtPos(CC.state.selection.main.anchor, 1);
      return eC(gC.node, gC.offset, wC, cC) && ([zC, IC, wC, cC] = [wC, cC, zC, IC]), {
        anchorNode: zC,
        anchorOffset: IC,
        focusNode: wC,
        focusOffset: cC
      }
    }

    function Mc(CC, FC) {
      if (FC.getComposedRanges) {
        let zC = FC.getComposedRanges(CC.root)[0];
        if (zC) return nc(CC, zC)
      }
      let zC = null;

      function IC(CC) {
        CC.preventDefault(), CC.stopImmediatePropagation(), zC = CC.getTargetRanges()[0]
      }
      return CC.contentDOM.addEventListener("beforeinput", IC, !0), CC.dom.ownerDocument.execCommand("indent"), CC.contentDOM.removeEventListener("beforeinput", IC, !0), zC ? nc(CC, zC) : null
    }
    class Nc {
      constructor(CC) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(CC.state);
        let FC = this.editContext = new window.EditContext({
          text: CC.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, CC.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(CC.state.selection.main.head)
        });
        this.handlers.textupdate = zC => {
          let wC = CC.state.selection.main,
            {
              anchor: cC,
              head: gC
            } = wC,
            yC = this.toEditorPos(zC.updateRangeStart),
            kC = this.toEditorPos(zC.updateRangeEnd);
          CC.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: zC.updateRangeStart,
            editorBase: yC,
            drifted: !1
          });
          let GC = kC - yC > zC.text.length;
          yC == this.from && cC < this.from ? yC = cC : kC == this.to && cC > this.to && (kC = cC);
          let vC = ZI(CC.state.sliceDoc(yC, kC), zC.text, (GC ? wC.from : wC.to) - yC, GC ? "end" : null);
          if (!vC) {
            let FC = IC.j.single(this.toEditorPos(zC.selectionStart), this.toEditorPos(zC.selectionEnd));
            return void(DI(FC, wC) || CC.dispatch({
              selection: FC,
              userEvent: "select"
            }))
          }
          let pC = {
            from: vC.from + yC,
            to: vC.toA + yC,
            insert: IC.K.of(zC.text.slice(vC.from, vC.toB).split("\n"))
          };
          if ((aC.mac || aC.android) && pC.from == gC - 1 && /^\. ?$/.test(zC.text) && "off" == CC.contentDOM.getAttribute("autocorrect") && (pC = {
              from: yC,
              to: kC,
              insert: IC.K.of([zC.text.replace(".", " ")])
            }), this.pendingContextChange = pC, !CC.state.readOnly) {
            let FC = this.to - this.from + (pC.to - pC.from + pC.insert.length);
            bI(CC, pC, IC.j.single(this.toEditorPos(zC.selectionStart, FC), this.toEditorPos(zC.selectionEnd, FC)))
          }
          this.pendingContextChange && (this.revertPending(CC.state), this.setSelection(CC.state)), pC.from < pC.to && !pC.insert.length && CC.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(FC.text.slice(Math.max(0, zC.updateRangeStart - 1), Math.min(FC.text.length, zC.updateRangeStart + 1))) && this.handlers.compositionend(zC)
        }, this.handlers.characterboundsupdate = zC => {
          let IC = [],
            wC = null;
          for (let FC = this.toEditorPos(zC.rangeStart), cC = this.toEditorPos(zC.rangeEnd); FC < cC; FC++) {
            let zC = CC.coordsForChar(FC);
            wC = zC && new DOMRect(zC.left, zC.top, zC.right - zC.left, zC.bottom - zC.top) || wC || new DOMRect, IC.push(wC)
          }
          FC.updateCharacterBounds(zC.rangeStart, IC)
        }, this.handlers.textformatupdate = FC => {
          let zC = [];
          for (let CC of FC.getTextFormats()) {
            let FC = CC.underlineStyle,
              IC = CC.underlineThickness;
            if (!/none/i.test(FC) && !/none/i.test(IC)) {
              let wC = this.toEditorPos(CC.rangeStart),
                cC = this.toEditorPos(CC.rangeEnd);
              if (wC < cC) {
                let CC = `text-decoration: underline ${/^[a-z]/.test(FC)?FC+" ":"Dashed"==FC?"dashed ":"Squiggle"==FC?"wavy ":""}${/thin/i.test(IC)?1:2}px`;
                zC.push(DC.mark({
                  attributes: {
                    style: CC
                  }
                }).range(wC, cC))
              }
            }
          }
          CC.dispatch({
            effects: oF.of(DC.set(zC))
          })
        }, this.handlers.compositionstart = () => {
          CC.inputState.composing < 0 && (CC.inputState.composing = 0, CC.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (CC.inputState.composing = -1, CC.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: FC
            } = this.composing;
            this.composing = null, FC && this.reset(CC.state)
          }
        };
        for (let zC in this.handlers) FC.addEventListener(zC, this.handlers[zC]);
        this.measureReq = {
          read: CC => {
            this.editContext.updateControlBounds(CC.contentDOM.getBoundingClientRect());
            let FC = XC(CC.root);
            FC && FC.rangeCount && this.editContext.updateSelectionBounds(FC.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(CC) {
        let FC = 0,
          zC = !1,
          IC = this.pendingContextChange;
        return CC.changes.iterChanges(((wC, cC, gC, yC, kC) => {
          if (zC) return;
          let GC = kC.length - (cC - wC);
          if (IC && cC >= IC.to) {
            if (IC.from == wC && IC.to == cC && IC.insert.eq(kC)) return IC = this.pendingContextChange = null, FC += GC, void(this.to += GC);
            IC = null, this.revertPending(CC.state)
          }
          if (wC += FC, (cC += FC) <= this.from) this.from += GC, this.to += GC;
          else if (wC < this.to) {
            if (wC < this.from || cC > this.to || this.to - this.from + kC.length > 3e4) return void(zC = !0);
            this.editContext.updateText(this.toContextPos(wC), this.toContextPos(cC), kC.toString()), this.to += GC
          }
          FC += GC
        })), IC && !zC && this.revertPending(CC.state), !zC
      }
      update(CC) {
        let FC = this.pendingContextChange,
          zC = CC.startState.selection.main;
        this.composing && (this.composing.drifted || !CC.changes.touchesRange(zC.from, zC.to) && CC.transactions.some((CC => !CC.isUserEvent("input.type") && CC.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = CC.changes.mapPos(this.composing.editorBase)) : this.applyEdits(CC) && this.rangeIsValid(CC.state) ? (CC.docChanged || CC.selectionSet || FC) && this.setSelection(CC.state) : (this.pendingContextChange = null, this.reset(CC.state)), (CC.geometryChanged || CC.docChanged || CC.selectionSet) && CC.view.requestMeasure(this.measureReq)
      }
      resetRange(CC) {
        let {
          head: FC
        } = CC.selection.main;
        this.from = Math.max(0, FC - 1e4), this.to = Math.min(CC.doc.length, FC + 1e4)
      }
      reset(CC) {
        this.resetRange(CC), this.editContext.updateText(0, this.editContext.text.length, CC.doc.sliceString(this.from, this.to)), this.setSelection(CC)
      }
      revertPending(CC) {
        let FC = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(FC.from), this.toContextPos(FC.from + FC.insert.length), CC.doc.sliceString(FC.from, FC.to))
      }
      setSelection(CC) {
        let {
          main: FC
        } = CC.selection, zC = this.toContextPos(Math.max(this.from, Math.min(this.to, FC.anchor))), IC = this.toContextPos(FC.head);
        this.editContext.selectionStart == zC && this.editContext.selectionEnd == IC || this.editContext.updateSelection(zC, IC)
      }
      rangeIsValid(CC) {
        let {
          head: FC
        } = CC.selection.main;
        return !(this.from > 0 && FC - this.from < 500 || this.to < CC.doc.length && this.to - FC < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        CC = Math.min(CC, FC);
        let zC = this.composing;
        return zC && zC.drifted ? zC.editorBase + (CC - zC.contextBase) : CC + this.from
      }
      toContextPos(CC) {
        let FC = this.composing;
        return FC && FC.drifted ? FC.contextBase + (CC - FC.editorBase) : CC - this.from
      }
      destroy() {
        for (let CC in this.handlers) this.editContext.removeEventListener(CC, this.handlers[CC])
      }
    }
    class ic {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get zzC() {
        return this.viewState.zzC
      }
      get inView() {
        return this.viewState.inView
      }
      get composing() {
        return !!this.inputState && this.inputState.composing > 0
      }
      get compositionStarted() {
        return !!this.inputState && this.inputState.composing >= 0
      }
      get root() {
        return this._root
      }
      get win() {
        return this.dom.ownerDocument.defaultView || window
      }
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var FC;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), CC.parent && CC.parent.appendChild(this.dom);
        let {
          dispatch: zC
        } = CC;
        this.dispatchTransactions = CC.dispatchTransactions || zC && (CC => CC.forEach((CC => zC(CC, this)))) || (CC => this.update(CC)), this.dispatch = this.dispatch.bind(this), this._root = CC.root || kF(CC.parent) || document, this.viewState = new Lw(this, CC.state || IC.k.create(CC)), CC.scrollTo && CC.scrollTo.is(AF) && (this.viewState.scrollTarget = CC.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Iz).map((CC => new cz(CC)));
        for (let IC of this.plugins) IC.update(this);
        this.observer = new vc(this), this.inputState = new uI(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Kz(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (FC = document.fonts) || void 0 === FC ? void 0 : FC.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        let wC = 1 == FC.length && FC[0] instanceof IC.N ? FC : 1 == FC.length && Array.isArray(FC[0]) ? FC[0] : [this.state.update(...FC)];
        this.dispatchTransactions(wC, this)
      }
      update(CC) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let FC, zC = !1,
          wC = !1,
          cC = this.state;
        for (let IC of CC) {
          if (IC.startState != cC) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          cC = IC.state
        }
        if (this.destroyed) return void(this.viewState.state = cC);
        let gC = this.hasFocus,
          yC = 0,
          kC = null;
        CC.some((CC => CC.annotation(Mw))) ? (this.inputState.notifiedFocused = gC, yC = 1) : gC != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = gC, kC = Nw(cC, gC), kC || (yC = 1));
        let GC = this.observer.delayedAndroidKey,
          vC = null;
        if (GC ? (this.observer.clearDelayedAndroidKey(), vC = this.observer.readChange(), (vC && !this.state.doc.eq(cC.doc) || !this.state.selection.eq(cC.selection)) && (vC = null)) : this.observer.clear(), cC.facet(IC.k.phrases) != this.state.facet(IC.k.phrases)) return this.setState(cC);
        FC = fz.create(this, cC, CC), FC.flags |= yC;
        let pC = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let FC of CC) {
            if (pC && (pC = pC.map(FC.changes)), FC.scrollIntoView) {
              let {
                main: CC
              } = FC.state.selection, {
                x: zC,
                y: wC
              } = this.state.facet(ic.cursorScrollMargin);
              pC = new rF(CC.empty ? CC : IC.j.cursor(CC.head, CC.head > CC.anchor ? -1 : 1), "nearest", "nearest", wC, zC)
            }
            for (let CC of FC.effects) CC.is(AF) && (pC = CC.value.clip(this.state))
          }
          this.viewState.update(FC, pC), this.bidiCache = fc.update(this.bidiCache, FC.changes), FC.empty || (this.updatePlugins(FC), this.inputState.update(FC)), zC = this.docView.update(FC), this.state.facet(tz) != this.styleModules && this.mountStyles(), wC = this.updateAttrs(), this.showAnnouncements(CC), this.docView.updateSelection(zC, CC.some((CC => CC.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (FC.startState.facet(Cc) != FC.state.facet(Cc) && (this.viewState.mustMeasureContent = !0), (zC || wC || pC || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), zC && this.docViewUpdate(), !FC.empty)
          for (let IC of this.state.facet(mF)) try {
            IC(FC)
          } catch (nC) {
            Cz(this.state, nC, "update listener")
          }(kC || vC) && Promise.resolve().then((() => {
            kC && this.state == kC.startState && this.dispatch(kC), vC && !OI(this, vC) && GC.force && yF(this.contentDOM, GC.key, GC.keyCode)
          }))
      }
      setState(CC) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = CC);
        this.updateState = 2;
        let FC = this.hasFocus;
        try {
          for (let CC of this.plugins) CC.destroy(this);
          this.viewState = new Lw(this, CC), this.plugins = CC.facet(Iz).map((CC => new cz(CC))), this.pluginMap.clear();
          for (let CC of this.plugins) CC.update(this);
          this.docView.destroy(), this.docView = new Kz(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        FC && this.focus(), this.requestMeasure()
      }
      updatePlugins(CC) {
        let FC = CC.startState.facet(Iz),
          zC = CC.state.facet(Iz);
        if (FC != zC) {
          let IC = [];
          for (let wC of zC) {
            let zC = FC.indexOf(wC);
            if (zC < 0) IC.push(new cz(wC));
            else {
              let FC = this.plugins[zC];
              FC.mustUpdate = CC, IC.push(FC)
            }
          }
          for (let FC of this.plugins) FC.mustUpdate != CC && FC.destroy(this);
          this.plugins = IC, this.pluginMap.clear()
        } else
          for (let IC of this.plugins) IC.mustUpdate = CC;
        for (let IC = 0; IC < this.plugins.length; IC++) this.plugins[IC].update(this);
        FC != zC && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let FC of this.plugins) {
          let zC = FC.value;
          if (zC && zC.docViewUpdate) try {
            zC.docViewUpdate(this)
          } catch (CC) {
            Cz(this.state, CC, "doc view update listener")
          }
        }
      }
      measure() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, CC && this.observer.forceFlush();
        let FC = null,
          zC = this.viewState.scrollParent,
          IC = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: wC,
            scrollAnchorHeight: cC
          } = this.viewState;
        Math.abs(IC - this.viewState.scrollOffset) > 1 && (cC = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let CC = 0;; CC++) {
            if (cC < 0)
              if (vF(zC || this.win)) wC = -1, cC = this.viewState.heightMap.height;
              else {
                let CC = this.viewState.scrollAnchorAt(IC);
                wC = CC.from, cC = CC.top
              } this.updateState = 1;
            let yC = this.viewState.measure();
            if (!yC && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (CC > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let kC = [];
            4 & yC || ([this.measureRequests, kC] = [kC, this.measureRequests]);
            let GC = kC.map((CC => {
                try {
                  return CC.read(this)
                } catch (FC) {
                  return Cz(this.state, FC), Jc
                }
              })),
              vC = fz.create(this, this.state, []),
              pC = !1;
            vC.flags |= yC, FC ? FC.flags |= yC : FC = vC, this.updateState = 2, vC.empty || (this.updatePlugins(vC), this.inputState.update(vC), this.updateAttrs(), pC = this.docView.update(vC), pC && this.docViewUpdate());
            for (let CC = 0; CC < kC.length; CC++)
              if (GC[CC] != Jc) try {
                let FC = kC[CC];
                FC.write && FC.write(GC[CC], this)
              } catch (gC) {
                Cz(this.state, gC)
              }
            if (pC && this.docView.updateSelection(!0), !vC.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, cC = -1;
                  continue
                } {
                  let CC = ((wC < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(wC).top) - cC) / this.scaleY;
                  if ((CC > 1 || CC < -1) && (zC == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    IC += CC, zC ? zC.scrollTop += CC : this.win.scrollBy(0, CC), cC = -1;
                    continue
                  }
                }
              }
              break
            }
          }
        } finally {
          this.updateState = 0, this.measureScheduled = -1
        }
        if (FC && !FC.empty)
          for (let yC of this.state.facet(mF)) yC(FC)
      }
      get themeClasses() {
        return zc + " " + (this.state.facet(Fc) ? wc : Ic) + " " + this.state.facet(Cc)
      }
      updateAttrs() {
        let CC = Uc(this, gz, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          FC = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(Fz) ? "true" : "false",
            class: "cm-content",
            style: `${aC.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (FC["aria-readonly"] = "true"), Uc(this, yz, FC);
        let zC = this.observer.ignore((() => {
          let zC = xC(this.contentDOM, this.contentAttrs, FC),
            IC = xC(this.dom, this.editorAttrs, CC);
          return zC || IC
        }));
        return this.editorAttrs = CC, this.contentAttrs = FC, zC
      }
      showAnnouncements(CC) {
        let FC = !0;
        for (let zC of CC)
          for (let CC of zC.effects)
            if (CC.is(ic.announce)) {
              FC && (this.announceDOM.textContent = ""), FC = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = CC.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(tz);
        let CC = this.state.facet(ic.cspNonce);
        wC.c.mount(this.root, this.styleModules.concat(yc).reverse(), CC ? {
          nonce: CC
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(CC) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), CC) {
          if (this.measureRequests.indexOf(CC) > -1) return;
          if (null != CC.key)
            for (let FC = 0; FC < this.measureRequests.length; FC++)
              if (this.measureRequests[FC].key === CC.key) return void(this.measureRequests[FC] = CC);
          this.measureRequests.push(CC)
        }
      }
      plugin(CC) {
        let FC = this.pluginMap.get(CC);
        return (void 0 === FC || FC && FC.plugin != CC) && this.pluginMap.set(CC, FC = this.plugins.find((FC => FC.plugin == CC)) || null), FC && FC.update(this).value
      }
      get documentTop() {
        return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop
      }
      get documentPadding() {
        return {
          top: this.viewState.paddingTop,
          bottom: this.viewState.paddingBottom
        }
      }
      get scaleX() {
        return this.viewState.scaleX
      }
      get scaleY() {
        return this.viewState.scaleY
      }
      elementAtHeight(CC) {
        return this.readMeasured(), this.viewState.elementAtHeight(CC)
      }
      lineBlockAtHeight(CC) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(CC)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(CC) {
        return this.viewState.lineBlockAt(CC)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(CC, FC, zC) {
        return tI(this, CC, pI(this, CC, FC, zC))
      }
      moveByGroup(CC, FC) {
        return tI(this, CC, pI(this, CC, FC, (FC => nI(this, CC.head, FC))))
      }
      visualLineSide(CC, FC) {
        let zC = this.bidiSpans(CC),
          wC = this.textDirectionAt(CC.from),
          cC = zC[FC ? zC.length - 1 : 0];
        return IC.j.cursor(cC.side(FC, wC) + CC.from, cC.forward(!FC, wC) ? 1 : -1)
      }
      moveToLineBoundary(CC, FC) {
        return vI(this, CC, FC, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(CC, FC, zC) {
        return tI(this, CC, MI(this, CC, FC, zC))
      }
      domAtPos(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(CC, FC)
      }
      posAtDOM(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(CC, FC)
      }
      posAtCoords(CC) {
        let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let zC = fI(this, CC, FC);
        return zC && zC.pos
      }
      posAndSideAtCoords(CC) {
        let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), fI(this, CC, FC)
      }
      coordsAtPos(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let zC = this.docView.coordsAt(CC, FC);
        if (!zC || zC.left == zC.right) return zC;
        let IC = this.state.doc.lineAt(CC),
          wC = this.bidiSpans(IC);
        return rC(zC, wC[aF.find(wC, CC - IC.from, -1, FC)].dir == NF.LTR == FC > 0)
      }
      coordsForChar(CC) {
        return this.readMeasured(), this.docView.coordsForChar(CC)
      }
      get defaultCharacterWidth() {
        return this.viewState.heightOracle.charWidth
      }
      get defaultLineHeight() {
        return this.viewState.heightOracle.lineHeight
      }
      get textDirection() {
        return this.viewState.defaultTextDirection
      }
      textDirectionAt(CC) {
        return !this.state.facet(jF) || CC < this.viewport.from || CC > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(CC))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(CC) {
        if (CC.length > tc) return DF(CC.length);
        let FC, zC = this.textDirectionAt(CC.from);
        for (let wC of this.bidiCache)
          if (wC.from == CC.from && wC.dir == zC && (wC.fresh || HF(wC.isolates, FC = Mz(this, CC)))) return wC.order;
        FC || (FC = Mz(this, CC));
        let IC = QF(CC.text, zC, FC);
        return this.bidiCache.push(new fc(CC.from, CC.to, zC, FC, !0, IC)), IC
      }
      get hasFocus() {
        var CC;
        return (this.dom.ownerDocument.hasFocus() || aC.safari && (null === (CC = this.inputState) || void 0 === CC ? void 0 : CC.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          cF(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(CC) {
        this._root != CC && (this._root = CC, this.observer.setWindow((9 == CC.nodeType ? CC : CC.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let CC of this.plugins) CC.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var zC, wC, cC, gC;
        return AF.of(new rF("number" == typeof CC ? IC.j.cursor(CC) : CC, null !== (zC = FC.y) && void 0 !== zC ? zC : "nearest", null !== (wC = FC.x) && void 0 !== wC ? wC : "nearest", null !== (cC = FC.yMargin) && void 0 !== cC ? cC : 5, null !== (gC = FC.xMargin) && void 0 !== gC ? gC : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: CC,
          scrollLeft: FC
        } = this.scrollDOM, zC = this.viewState.scrollAnchorAt(CC);
        return AF.of(new rF(IC.j.cursor(zC.from), "start", "start", zC.top - CC, FC, !0))
      }
      setTabFocusMode(CC) {
        null == CC ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof CC ? this.inputState.tabFocusMode = CC ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + CC)
      }
      static domEventHandlers(CC) {
        return wz.define((() => ({})), {
          eventHandlers: CC
        })
      }
      static domEventObservers(CC) {
        return wz.define((() => ({})), {
          eventObservers: CC
        })
      }
      static theme(CC, FC) {
        let zC = wC.c.newName(),
          IC = [Cc.of(zC), tz.of(gc(`.${zC}`, CC))];
        return FC && FC.dark && IC.push(Fc.of(!0)), IC
      }
      static baseTheme(CC) {
        return IC.r.lowest(tz.of(gc("." + zc, CC, cc)))
      }
      static findFromDOM(CC) {
        var FC;
        let zC = CC.querySelector(".cm-content"),
          IC = zC && Sz.get(zC) || Sz.get(CC);
        return (null === (FC = null === IC || void 0 === IC ? void 0 : IC.root) || void 0 === FC ? void 0 : FC.view) || null
      }
    }
    ic.styleModule = tz, ic.inputHandler = LF, ic.clipboardInputFilter = eF, ic.clipboardOutputFilter = sF, ic.scrollHandler = YF, ic.focusChangeEffect = lF, ic.perLineTextDirection = jF, ic.exceptionSink = XF, ic.updateListener = mF, ic.editable = Fz, ic.mouseSelectionStyle = BF, ic.dragMovesSelection = TF, ic.clickAddsSelectionRange = hF, ic.hw = kz, ic.blockWrappers = Gz, ic.outerDecorations = vz, ic.atomicRanges = pz, ic.bidiIsolatedRanges = nz, ic.cursorScrollMargin = IC.l.define({
      combine: CC => {
        let FC = 5,
          zC = 5;
        for (let IC of CC) "number" == typeof IC ? FC = zC = IC : ({
          x: FC,
          y: zC
        } = IC);
        return {
          x: FC,
          y: zC
        }
      }
    }), ic.scrollMargins = Nz, ic.darkTheme = Fc, ic.cspNonce = IC.l.define({
      combine: CC => CC.length ? CC[0] : ""
    }), ic.contentAttributes = yz, ic.editorAttributes = gz, ic.lineWrapping = ic.contentAttributes.of({
      class: "cm-lineWrapping"
    }), ic.announce = IC.F.define();
    const tc = 4096,
      Jc = {};
    class fc {
      constructor(CC, FC, zC, IC, wC, cC) {
        this.from = CC, this.to = FC, this.dir = zC, this.isolates = IC, this.fresh = wC, this.order = cC
      }
      static update(CC, FC) {
        if (FC.empty && !CC.some((CC => CC.fresh))) return CC;
        let zC = [],
          IC = CC.length ? CC[CC.length - 1].dir : NF.LTR;
        for (let wC = Math.max(0, CC.length - 10); wC < CC.length; wC++) {
          let cC = CC[wC];
          cC.dir != IC || FC.touchesRange(cC.from, cC.to) || zC.push(new fc(FC.mapPos(cC.from, 1), FC.mapPos(cC.to, -1), cC.dir, cC.isolates, !1, cC.order))
        }
        return zC
      }
    }

    function Uc(CC, FC, zC) {
      for (let IC = CC.state.facet(FC), wC = IC.length - 1; wC >= 0; wC--) {
        let FC = IC[wC],
          cC = "function" == typeof FC ? FC(CC) : FC;
        cC && HC(cC, zC)
      }
      return zC
    }
    const Sc = aC.mac ? "mac" : aC.windows ? "win" : aC.linux ? "linux" : "key";

    function Pc(CC, FC) {
      const zC = CC.split(/-(?!$)/);
      let IC, wC, cC, gC, yC = zC[zC.length - 1];
      "Space" == yC && (yC = " ");
      for (let kC = 0; kC < zC.length - 1; ++kC) {
        const CC = zC[kC];
        if (/^(cmd|meta|m)$/i.test(CC)) gC = !0;
        else if (/^a(lt)?$/i.test(CC)) IC = !0;
        else if (/^(c|ctrl|control)$/i.test(CC)) wC = !0;
        else if (/^s(hift)?$/i.test(CC)) cC = !0;
        else {
          if (!/^mod$/i.test(CC)) throw new Error("Unrecognized modifier name: " + CC);
          "mac" == FC ? gC = !0 : wC = !0
        }
      }
      return IC && (yC = "Alt-" + yC), wC && (yC = "Ctrl-" + yC), gC && (yC = "Meta-" + yC), cC && (yC = "Shift-" + yC), yC
    }

    function Wc(CC, FC, zC) {
      return FC.altKey && (CC = "Alt-" + CC), FC.ctrlKey && (CC = "Ctrl-" + CC), FC.metaKey && (CC = "Meta-" + CC), !1 !== zC && FC.shiftKey && (CC = "Shift-" + CC), CC
    }
    const Vc = IC.r.default(ic.domEventHandlers({
        keydown: (CC, FC) => Qc(Rc(FC.state), CC, FC, "editor")
      })),
      ac = IC.l.define({
        enables: Vc
      }),
      Hc = new WeakMap;

    function Rc(CC) {
      let FC = CC.facet(ac),
        zC = Hc.get(FC);
      return zC || Hc.set(FC, zC = Zc(FC.reduce(((CC, FC) => CC.concat(FC)), []))), zC
    }

    function Oc(CC, FC, zC) {
      return Qc(Rc(CC.state), FC, CC, zC)
    }
    let bc = null;
    const xc = 4e3;

    function Zc(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sc,
        zC = Object.create(null),
        IC = Object.create(null),
        wC = (CC, FC) => {
          let zC = IC[CC];
          if (null == zC) IC[CC] = FC;
          else if (zC != FC) throw new Error("Key binding " + CC + " is used both as a regular binding and as a multi-stroke prefix")
        },
        cC = (CC, IC, cC, gC, yC) => {
          var kC, GC;
          let vC = zC[CC] || (zC[CC] = Object.create(null)),
            pC = IC.split(/ (?!$)/).map((CC => Pc(CC, FC)));
          for (let FC = 1; FC < pC.length; FC++) {
            let zC = pC.slice(0, FC).join(" ");
            wC(zC, !0), vC[zC] || (vC[zC] = {
              preventDefault: !0,
              stopPropagation: !1,
              run: [FC => {
                let IC = bc = {
                  view: FC,
                  prefix: zC,
                  scope: CC
                };
                return setTimeout((() => {
                  bc == IC && (bc = null)
                }), xc), !0
              }]
            })
          }
          let nC = pC.join(" ");
          wC(nC, !1);
          let MC = vC[nC] || (vC[nC] = {
            preventDefault: !1,
            stopPropagation: !1,
            run: (null === (GC = null === (kC = vC._any) || void 0 === kC ? void 0 : kC.run) || void 0 === GC ? void 0 : GC.slice()) || []
          });
          cC && MC.run.push(cC), gC && (MC.preventDefault = !0), yC && (MC.stopPropagation = !0)
        };
      for (let gC of CC) {
        let CC = gC.scope ? gC.scope.split(" ") : ["editor"];
        if (gC.any)
          for (let FC of CC) {
            let CC = zC[FC] || (zC[FC] = Object.create(null));
            CC._any || (CC._any = {
              preventDefault: !1,
              stopPropagation: !1,
              run: []
            });
            let {
              any: IC
            } = gC;
            for (let FC in CC) CC[FC].run.push((CC => IC(CC, Ec)))
          }
        let IC = gC[FC] || gC.key;
        if (IC)
          for (let FC of CC) cC(FC, IC, gC.run, gC.preventDefault, gC.stopPropagation), gC.shift && cC(FC, "Shift-" + IC, gC.shift, gC.preventDefault, gC.stopPropagation)
      }
      return zC
    }
    let Ec = null;

    function Qc(CC, FC, zC, wC) {
      Ec = FC;
      let yC = pC(FC),
        kC = (0, IC.Q)(yC, 0),
        GC = (0, IC.R)(kC) == yC.length && " " != yC,
        vC = "",
        nC = !1,
        MC = !1,
        NC = !1;
      bc && bc.view == zC && bc.scope == wC && (vC = bc.prefix + " ", BI.indexOf(FC.keyCode) < 0 && (MC = !0, bc = null));
      let iC, tC, JC = new Set,
        fC = CC => {
          if (CC) {
            for (let FC of CC.run)
              if (!JC.has(FC) && (JC.add(FC), FC(zC))) return CC.stopPropagation && (NC = !0), !0;
            CC.preventDefault && (CC.stopPropagation && (NC = !0), MC = !0)
          }
          return !1
        },
        UC = CC[wC];
      return UC && (fC(UC[vC + Wc(yC, FC, !GC)]) ? nC = !0 : !GC || !(FC.altKey || FC.metaKey || FC.ctrlKey) || aC.windows && FC.ctrlKey && FC.altKey || aC.mac && FC.altKey && !FC.ctrlKey && !FC.metaKey || !(iC = cC[FC.keyCode]) || iC == yC ? GC && FC.shiftKey && fC(UC[vC + Wc(yC, FC, !0)]) && (nC = !0) : (fC(UC[vC + Wc(iC, FC, !0)]) || FC.shiftKey && (tC = gC[FC.keyCode]) != yC && tC != iC && fC(UC[vC + Wc(tC, FC, !1)])) && (nC = !0), !nC && fC(UC._any) && (nC = !0)), MC && (nC = !0), nC && NC && FC.stopPropagation(), Ec = null, nC
    }
    class Dc {
      constructor(CC, FC, zC, IC, wC) {
        this.className = CC, this.left = FC, this.top = zC, this.width = IC, this.height = wC
      }
      draw() {
        let CC = document.createElement("div");
        return CC.className = this.className, this.adjust(CC), CC
      }
      update(CC, FC) {
        return FC.className == this.className && (this.adjust(CC), !0)
      }
      adjust(CC) {
        CC.style.left = this.left + "px", CC.style.top = this.top + "px", null != this.width && (CC.style.width = this.width + "px"), CC.style.height = this.height + "px"
      }
      eq(CC) {
        return this.left == CC.left && this.top == CC.top && this.width == CC.width && this.height == CC.height && this.className == CC.className
      }
      static forRange(CC, FC, zC) {
        if (zC.empty) {
          let IC = CC.coordsAtPos(zC.head, zC.assoc || 1);
          if (!IC) return [];
          let wC = uc(CC);
          return [new Dc(FC, IC.left - wC.left, IC.top - wC.top, null, IC.bottom - IC.top)]
        }
        return dc(CC, FC, zC)
      }
    }

    function uc(CC) {
      let FC = CC.scrollDOM.getBoundingClientRect();
      return {
        left: (CC.textDirection == NF.LTR ? FC.left : FC.right - CC.scrollDOM.clientWidth * CC.scaleX) - CC.scrollDOM.scrollLeft * CC.scaleX,
        top: FC.top - CC.scrollDOM.scrollTop * CC.scaleY
      }
    }

    function qc(CC, FC, zC, IC) {
      let wC = CC.coordsAtPos(FC, 2 * zC);
      if (!wC) return IC;
      let cC = CC.dom.getBoundingClientRect(),
        gC = (wC.top + wC.bottom) / 2,
        yC = CC.posAtCoords({
          x: cC.left + 1,
          y: gC
        }),
        kC = CC.posAtCoords({
          x: cC.right - 1,
          y: gC
        });
      return null == yC || null == kC ? IC : {
        from: Math.max(IC.from, Math.min(yC, kC)),
        to: Math.min(IC.to, Math.max(yC, kC))
      }
    }

    function dc(CC, FC, zC) {
      if (zC.to <= CC.viewport.from || zC.from >= CC.viewport.to) return [];
      let IC = Math.max(zC.from, CC.viewport.from),
        wC = Math.min(zC.to, CC.viewport.to),
        cC = CC.textDirection == NF.LTR,
        gC = CC.contentDOM,
        yC = gC.getBoundingClientRect(),
        kC = uc(CC),
        GC = gC.querySelector(".cm-line"),
        vC = GC && window.getComputedStyle(GC),
        pC = yC.left + (vC ? parseInt(vC.paddingLeft) + Math.min(0, parseInt(vC.textIndent)) : 0),
        nC = yC.right - (vC ? parseInt(vC.paddingRight) : 0),
        MC = GI(CC, IC, 1),
        NC = GI(CC, wC, -1),
        iC = MC.type == QC.Text ? MC : null,
        tC = NC.type == QC.Text ? NC : null;
      if (iC && (CC.lineWrapping || MC.widgetLineBreaks) && (iC = qc(CC, IC, 1, iC)), tC && (CC.lineWrapping || NC.widgetLineBreaks) && (tC = qc(CC, wC, -1, tC)), iC && tC && iC.from == tC.from && iC.to == tC.to) return fC(UC(zC.from, zC.to, iC));
      {
        let FC = iC ? UC(zC.from, null, iC) : SC(MC, !1),
          IC = tC ? UC(null, zC.to, tC) : SC(NC, !0),
          wC = [];
        return (iC || MC).to < (tC || NC).from - (iC && tC ? 1 : 0) || MC.widgetLineBreaks > 1 && FC.bottom + CC.defaultLineHeight / 2 < IC.top ? wC.push(JC(pC, FC.bottom, nC, IC.top)) : FC.bottom < IC.top && CC.elementAtHeight((FC.bottom + IC.top) / 2).type == QC.Text && (FC.bottom = IC.top = (FC.bottom + IC.top) / 2), fC(FC).concat(wC).concat(fC(IC))
      }

      function JC(CC, zC, IC, wC) {
        return new Dc(FC, CC - kC.left, zC - kC.top, Math.max(0, IC - CC), wC - zC)
      }

      function fC(CC) {
        let {
          top: FC,
          bottom: zC,
          horizontal: IC
        } = CC, wC = [];
        for (let cC = 0; cC < IC.length; cC += 2) wC.push(JC(IC[cC], FC, IC[cC + 1], zC));
        return wC
      }

      function UC(FC, zC, IC) {
        let wC = 1e9,
          gC = -1e9,
          yC = [];

        function kC(FC, zC, kC, GC, vC) {
          let MC = CC.coordsAtPos(FC, FC == IC.to ? -2 : 2),
            NC = CC.coordsAtPos(kC, kC == IC.from ? 2 : -2);
          MC && NC && (wC = Math.min(MC.top, NC.top, wC), gC = Math.max(MC.bottom, NC.bottom, gC), vC == NF.LTR ? yC.push(cC && zC ? pC : MC.left, cC && GC ? nC : NC.right) : yC.push(!cC && GC ? pC : NC.left, !cC && zC ? nC : MC.right))
        }
        let GC = null !== FC && void 0 !== FC ? FC : IC.from,
          vC = null !== zC && void 0 !== zC ? zC : IC.to;
        for (let cC of CC.zzC)
          if (cC.to > GC && cC.from < vC)
            for (let IC = Math.max(cC.from, GC), wC = Math.min(cC.to, vC);;) {
              let cC = CC.state.doc.lineAt(IC);
              for (let gC of CC.bidiSpans(cC)) {
                let CC = gC.from + cC.from,
                  yC = gC.to + cC.from;
                if (CC >= wC) break;
                yC > IC && kC(Math.max(CC, IC), null == FC && CC <= GC, Math.min(yC, wC), null == zC && yC >= vC, gC.dir)
              }
              if (IC = cC.to + 1, IC >= wC) break
            }
        return 0 == yC.length && kC(GC, null == FC, vC, null == zC, CC.textDirection), {
          top: wC,
          bottom: gC,
          horizontal: yC
        }
      }

      function SC(CC, FC) {
        let zC = yC.top + (FC ? CC.top : CC.bottom);
        return {
          top: zC,
          bottom: zC,
          horizontal: []
        }
      }
    }
    class hc {
      constructor(CC, FC) {
        this.view = CC, this.layer = FC, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = CC.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), FC.above && this.dom.classList.add("cm-layer-above"), FC.class && this.dom.classList.add(FC.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(CC.state), CC.requestMeasure(this.measureReq), FC.mount && FC.mount(this.dom, CC)
      }
      update(CC) {
        CC.startState.facet(Tc) != CC.state.facet(Tc) && this.setOrder(CC.state), (this.layer.update(CC, this.dom) || CC.geometryChanged) && (this.scale(), CC.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(CC) {
        !1 !== this.layer.updateOnDocViewUpdate && CC.requestMeasure(this.measureReq)
      }
      setOrder(CC) {
        let FC = 0,
          zC = CC.facet(Tc);
        for (; FC < zC.length && zC[FC] != this.layer;) FC++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - FC)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: CC,
          scaleY: FC
        } = this.view;
        CC == this.scaleX && FC == this.scaleY || (this.scaleX = CC, this.scaleY = FC, this.dom.style.transform = `scale(${1/CC}, ${1/FC})`)
      }
      draw(CC) {
        if (CC.length != this.drawn.length || CC.some(((CC, FC) => {
            return zC = CC, IC = this.drawn[FC], !(zC.constructor == IC.constructor && zC.eq(IC));
            var zC, IC
          }))) {
          let FC = this.dom.firstChild,
            zC = 0;
          for (let IC of CC) IC.update && FC && IC.constructor && this.drawn[zC].constructor && IC.update(FC, this.drawn[zC]) ? (FC = FC.nextSibling, zC++) : this.dom.insertBefore(IC.draw(), FC);
          for (; FC;) {
            let CC = FC.nextSibling;
            FC.remove(), FC = CC
          }
          this.drawn = CC, aC.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Tc = IC.l.define();

    function Bc(CC) {
      return [wz.define((FC => new hc(FC, CC))), Tc.of(CC)]
    }
    const Xc = IC.l.define({
      combine: CC => (0, IC.V)(CC, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (CC, FC) => Math.min(CC, FC),
        drawRangeCursor: (CC, FC) => CC || FC
      })
    });

    function mc() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Xc.of(CC), lc, sc, jc, KF.of(!0)]
    }

    function Lc(CC) {
      return CC.startState.facet(Xc) != CC.state.facet(Xc)
    }
    const lc = Bc({
      above: !0,
      markers(CC) {
        let {
          state: FC
        } = CC, zC = FC.facet(Xc), wC = [];
        for (let cC of FC.selection.Tn) {
          let gC = cC == FC.selection.main;
          if (cC.empty || zC.drawRangeCursor && !(gC && aC.ios && zC.iosSelectionHandles)) {
            let FC = gC ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              zC = cC.empty ? cC : IC.j.cursor(cC.head, cC.assoc);
            for (let IC of Dc.forRange(CC, FC, zC)) wC.push(IC)
          }
        }
        return wC
      },
      update(CC, FC) {
        CC.transactions.some((CC => CC.selection)) && (FC.style.animationName = "cm-blink" == FC.style.animationName ? "cm-blink2" : "cm-blink");
        let zC = Lc(CC);
        return zC && ec(CC.state, FC), CC.docChanged || CC.selectionSet || zC
      },
      mount(CC, FC) {
        ec(FC.state, CC)
      },
      class: "cm-cursorLayer"
    });

    function ec(CC, FC) {
      FC.style.animationDuration = CC.facet(Xc).cursorBlinkRate + "ms"
    }
    const sc = Bc({
        above: !1,
        markers(CC) {
          let FC = [],
            {
              main: zC,
              Tn: wC
            } = CC.state.selection;
          for (let IC of wC)
            if (!IC.empty)
              for (let zC of Dc.forRange(CC, "cm-selectionBackground", IC)) FC.push(zC);
          if (aC.ios && !zC.empty && CC.state.facet(Xc).iosSelectionHandles) {
            for (let wC of Dc.forRange(CC, "cm-selectionHandle cm-selectionHandle-start", IC.j.cursor(zC.from, 1))) FC.push(wC);
            for (let wC of Dc.forRange(CC, "cm-selectionHandle cm-selectionHandle-end", IC.j.cursor(zC.to, 1))) FC.push(wC)
          }
          return FC
        },
        update: (CC, FC) => CC.docChanged || CC.selectionSet || CC.viewportChanged || Lc(CC),
        class: "cm-selectionLayer"
      }),
      jc = IC.r.highest(ic.theme({
        ".cm-line": {
          "& ::selection, &::selection": {
            backgroundColor: "transparent !important"
          },
          caretColor: "transparent !important"
        },
        ".cm-content": {
          caretColor: "transparent !important",
          "& :focus": {
            caretColor: "initial !important",
            "&::selection, & ::selection": {
              backgroundColor: "Highlight !important"
            }
          }
        }
      })),
      Kc = IC.F.define({
        map: (CC, FC) => null == CC ? null : FC.mapPos(CC)
      }),
      Yc = IC.G.define({
        create: () => null,
        update: (CC, FC) => (null != CC && (CC = FC.changes.mapPos(CC)), FC.effects.reduce(((CC, FC) => FC.is(Kc) ? FC.value : CC), CC))
      }),
      rc = wz.fromClass(class {
        constructor(CC) {
          this.view = CC, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(CC) {
          var FC;
          let zC = CC.state.field(Yc);
          null == zC ? null != this.cursor && (null === (FC = this.cursor) || void 0 === FC || FC.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (CC.startState.field(Yc) != zC || CC.docChanged || CC.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: CC
          } = this, FC = CC.state.field(Yc), zC = null != FC && CC.coordsAtPos(FC);
          if (!zC) return null;
          let IC = CC.scrollDOM.getBoundingClientRect();
          return {
            left: zC.left - IC.left + CC.scrollDOM.scrollLeft * CC.scaleX,
            top: zC.top - IC.top + CC.scrollDOM.scrollTop * CC.scaleY,
            height: zC.bottom - zC.top
          }
        }
        drawCursor(CC) {
          if (this.cursor) {
            let {
              scaleX: FC,
              scaleY: zC
            } = this.view;
            CC ? (this.cursor.style.left = CC.left / FC + "px", this.cursor.style.top = CC.top / zC + "px", this.cursor.style.height = CC.height / zC + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(CC) {
          this.view.state.field(Yc) != CC && this.view.dispatch({
            effects: Kc.of(CC)
          })
        }
      }, {
        eventObservers: {
          dragover(CC) {
            this.setDropPos(this.view.posAtCoords({
              x: CC.clientX,
              y: CC.clientY
            }))
          },
          dragleave(CC) {
            CC.target != this.view.contentDOM && this.view.contentDOM.contains(CC.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function Ac() {
      return [Yc, rc]
    }

    function oc(CC, FC, zC, IC, wC) {
      FC.lastIndex = 0;
      for (let cC, gC = CC.iterRange(zC, IC), yC = zC; !gC.next().done; yC += gC.value.length)
        if (!gC.lineBreak)
          for (; cC = FC.exec(gC.value);) wC(yC + cC.index, cC)
    }

    function Cg(CC, FC) {
      let zC = CC.zzC;
      if (1 == zC.length && zC[0].from == CC.viewport.from && zC[0].to == CC.viewport.to) return zC;
      let IC = [];
      for (let {
          from: wC,
          to: cC
        }
        of zC) wC = Math.max(CC.state.doc.lineAt(wC).from, wC - FC), cC = Math.min(CC.state.doc.lineAt(cC).to, cC + FC), IC.length && IC[IC.length - 1].to >= wC ? IC[IC.length - 1].to = cC : IC.push({
        from: wC,
        to: cC
      });
      return IC
    }
    class Fg {
      constructor(CC) {
        const {
          regexp: FC,
          decoration: zC,
          decorate: IC,
          boundary: wC,
          maxLength: cC = 1e3
        } = CC;
        if (!FC.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = FC, IC) this.addMatch = (CC, FC, zC, wC) => IC(wC, zC, zC + CC[0].length, CC, FC);
        else if ("function" == typeof zC) this.addMatch = (CC, FC, IC, wC) => {
          let cC = zC(CC, FC, IC);
          cC && wC(IC, IC + CC[0].length, cC)
        };
        else {
          if (!zC) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (CC, FC, IC, wC) => wC(IC, IC + CC[0].length, zC)
        }
        this.boundary = wC, this.maxLength = cC
      }
      createDeco(CC) {
        let FC = new IC.v,
          zC = FC.add.bind(FC);
        for (let {
            from: IC,
            to: wC
          }
          of Cg(CC, this.maxLength)) oc(CC.state.doc, this.regexp, IC, wC, ((FC, IC) => this.addMatch(IC, CC, FC, zC)));
        return FC.finish()
      }
      updateDeco(CC, FC) {
        let zC = 1e9,
          IC = -1;
        return CC.docChanged && CC.changes.iterChanges(((FC, wC, cC, gC) => {
          gC >= CC.view.viewport.from && cC <= CC.view.viewport.to && (zC = Math.min(cC, zC), IC = Math.max(gC, IC))
        })), CC.viewportMoved || IC - zC > 1e3 ? this.createDeco(CC.view) : IC > -1 ? this.updateRange(CC.view, FC.map(CC.changes), zC, IC) : FC
      }
      updateRange(CC, FC, zC, IC) {
        for (let wC of CC.zzC) {
          let cC = Math.max(wC.from, zC),
            gC = Math.min(wC.to, IC);
          if (gC >= cC) {
            let zC = CC.state.doc.lineAt(cC),
              IC = zC.to < gC ? CC.state.doc.lineAt(gC) : zC,
              yC = Math.max(wC.from, zC.from),
              kC = Math.min(wC.to, IC.to);
            if (this.boundary) {
              for (; cC > zC.from; cC--)
                if (this.boundary.test(zC.text[cC - 1 - zC.from])) {
                  yC = cC;
                  break
                } for (; gC < IC.to; gC++)
                if (this.boundary.test(IC.text[gC - IC.from])) {
                  kC = gC;
                  break
                }
            }
            let GC, vC = [],
              pC = (CC, FC, zC) => vC.push(zC.range(CC, FC));
            if (zC == IC)
              for (this.regexp.lastIndex = yC - zC.from;
                (GC = this.regexp.exec(zC.text)) && GC.index < kC - zC.from;) this.addMatch(GC, CC, GC.index + zC.from, pC);
            else oc(CC.state.doc, this.regexp, yC, kC, ((FC, zC) => this.addMatch(zC, CC, FC, pC)));
            FC = FC.update({
              filterFrom: yC,
              filterTo: kC,
              filter: (CC, FC) => CC < yC || FC > kC,
              add: vC
            })
          }
        }
        return FC
      }
    }
    const zg = null != /x/.unicode ? "gu" : "g",
      Ig = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", zg),
      wg = {
        0: "null",
        7: "bell",
        8: "backspace",
        10: "newline",
        11: "vertical tab",
        13: "carriage return",
        27: "escape",
        8203: "zero width space",
        8204: "zero width non-joiner",
        8205: "zero width joiner",
        8206: "left-to-right mark",
        8207: "right-to-left mark",
        8232: "line separator",
        8237: "left-to-right override",
        8238: "right-to-left override",
        8294: "left-to-right isolate",
        8295: "right-to-left isolate",
        8297: "pop directional isolate",
        8233: "paragraph separator",
        65279: "zero width no-break space",
        65532: "object replacement"
      };
    let cg = null;

    function gg() {
      var CC;
      if (null == cg && "undefined" != typeof document && document.body) {
        let FC = document.body.style;
        cg = null != (null !== (CC = FC.tabSize) && void 0 !== CC ? CC : FC.MozTabSize)
      }
      return cg || !1
    }
    const yg = IC.l.define({
      combine(CC) {
        let FC = (0, IC.V)(CC, {
          render: null,
          specialChars: Ig,
          addSpecialChars: null
        });
        return (FC.replaceTabs = !gg()) && (FC.specialChars = new RegExp("\t|" + FC.specialChars.source, zg)), FC.addSpecialChars && (FC.specialChars = new RegExp(FC.specialChars.source + "|" + FC.addSpecialChars.source, zg)), FC
      }
    });

    function kg() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [yg.of(CC), Gg || (Gg = wz.fromClass(class {
        constructor(CC) {
          this.view = CC, this.hw = DC.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(CC.state.facet(yg)), this.hw = this.decorator.createDeco(CC)
        }
        makeDecorator(CC) {
          return new Fg({
            regexp: CC.specialChars,
            decoration: (FC, zC, wC) => {
              let {
                doc: cC
              } = zC.state, gC = (0, IC.Q)(FC[0], 0);
              if (9 == gC) {
                let CC = cC.lineAt(wC),
                  FC = zC.state.tabSize,
                  gC = (0, IC.Z)(CC.text, FC, wC - CC.from);
                return DC.replace({
                  widget: new ng((FC - gC % FC) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[gC] || (this.decorationCache[gC] = DC.replace({
                widget: new pg(CC, gC)
              }))
            },
            boundary: CC.replaceTabs ? void 0 : /[^]/
          })
        }
        update(CC) {
          let FC = CC.state.facet(yg);
          CC.startState.facet(yg) != FC ? (this.decorator = this.makeDecorator(FC), this.hw = this.decorator.createDeco(CC.view)) : this.hw = this.decorator.updateDeco(CC, this.hw)
        }
      }, {
        hw: CC => CC.hw
      }))]
    }
    let Gg = null;

    function vg(CC) {
      return CC >= 32 ? "\u2022" : 10 == CC ? "\u2424" : String.fromCharCode(9216 + CC)
    }
    class pg extends EC {
      constructor(CC, FC) {
        super(), this.options = CC, this.code = FC
      }
      eq(CC) {
        return CC.code == this.code
      }
      toDOM(CC) {
        let FC = vg(this.code),
          zC = CC.state.phrase("Control character") + " " + (wg[this.code] || "0x" + this.code.toString(16)),
          IC = this.options.render && this.options.render(this.code, zC, FC);
        if (IC) return IC;
        let wC = document.createElement("span");
        return wC.textContent = FC, wC.title = zC, wC.setAttribute("aria-label", zC), wC.className = "cm-specialChar", wC
      }
      ignoreEvent() {
        return !1
      }
    }
    class ng extends EC {
      constructor(CC) {
        super(), this.width = CC
      }
      eq(CC) {
        return CC.width == this.width
      }
      toDOM() {
        let CC = document.createElement("span");
        return CC.textContent = "\t", CC.className = "cm-tab", CC.style.width = this.width + "px", CC
      }
      ignoreEvent() {
        return !1
      }
    }

    function Mg() {
      return ig
    }
    const Ng = DC.line({
        class: "cm-activeLine"
      }),
      ig = wz.fromClass(class {
        constructor(CC) {
          this.hw = this.getDeco(CC)
        }
        update(CC) {
          (CC.docChanged || CC.selectionSet) && (this.hw = this.getDeco(CC.view))
        }
        getDeco(CC) {
          let FC = -1,
            zC = [];
          for (let IC of CC.state.selection.Tn) {
            let wC = CC.lineBlockAt(IC.head);
            wC.from > FC && (zC.push(Ng.range(wC.from)), FC = wC.from)
          }
          return DC.set(zC)
        }
      }, {
        hw: CC => CC.hw
      });
    class tg extends EC {
      constructor(CC) {
        super(), this.content = CC
      }
      toDOM(CC) {
        let FC = document.createElement("span");
        return FC.className = "cm-placeholder", FC.style.pointerEvents = "none", FC.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(CC) : this.content.cloneNode(!0)), FC.setAttribute("aria-hidden", "true"), FC
      }
      coordsAt(CC) {
        let FC = CC.firstChild ? lC(CC.firstChild) : [];
        if (!FC.length) return null;
        let zC = window.getComputedStyle(CC.parentNode),
          IC = rC(FC[0], "rtl" != zC.direction),
          wC = parseInt(zC.lineHeight);
        return IC.bottom - IC.top > 1.5 * wC ? {
          left: IC.left,
          right: IC.right,
          top: IC.top,
          bottom: IC.top + wC
        } : IC
      }
      ignoreEvent() {
        return !1
      }
    }

    function Jg(CC) {
      let FC = wz.fromClass(class {
        constructor(FC) {
          this.view = FC, this.placeholder = CC ? DC.set([DC.widget({
            widget: new tg(CC),
            side: 1
          }).range(0)]) : DC.none
        }
        get hw() {
          return this.view.state.doc.length ? DC.none : this.placeholder
        }
      }, {
        hw: CC => CC.hw
      });
      return "string" == typeof CC ? [FC, ic.contentAttributes.of({
        "aria-placeholder": CC
      })] : FC
    }
    const fg = 2e3;

    function Ug(CC, FC, zC) {
      let wC = Math.min(FC.line, zC.line),
        cC = Math.max(FC.line, zC.line),
        gC = [];
      if (FC.off > fg || zC.off > fg || FC.col < 0 || zC.col < 0) {
        let yC = Math.min(FC.off, zC.off),
          kC = Math.max(FC.off, zC.off);
        for (let FC = wC; FC <= cC; FC++) {
          let zC = CC.doc.line(FC);
          zC.length <= kC && gC.push(IC.j.range(zC.from + yC, zC.to + kC))
        }
      } else {
        let yC = Math.min(FC.col, zC.col),
          kC = Math.max(FC.col, zC.col);
        for (let FC = wC; FC <= cC; FC++) {
          let zC = CC.doc.line(FC),
            wC = (0, IC.fb)(zC.text, yC, CC.tabSize, !0);
          if (wC < 0) gC.push(IC.j.cursor(zC.to));
          else {
            let FC = (0, IC.fb)(zC.text, kC, CC.tabSize);
            gC.push(IC.j.range(zC.from + wC, zC.from + FC))
          }
        }
      }
      return gC
    }

    function Sg(CC, FC) {
      let zC = CC.coordsAtPos(CC.viewport.from);
      return zC ? Math.round(Math.abs((zC.left - FC) / CC.defaultCharacterWidth)) : -1
    }

    function Pg(CC, FC) {
      let zC = CC.posAtCoords({
          x: FC.clientX,
          y: FC.clientY
        }, !1),
        wC = CC.state.doc.lineAt(zC),
        cC = zC - wC.from,
        gC = cC > fg ? -1 : cC == wC.length ? Sg(CC, FC.clientX) : (0, IC.Z)(wC.text, CC.state.tabSize, zC - wC.from);
      return {
        line: wC.number,
        col: gC,
        off: cC
      }
    }

    function Wg(CC, FC) {
      let zC = Pg(CC, FC),
        wC = CC.state.selection;
      return zC ? {
        update(CC) {
          if (CC.docChanged) {
            let FC = CC.changes.mapPos(CC.startState.doc.line(zC.line).from),
              IC = CC.state.doc.lineAt(FC);
            zC = {
              line: IC.number,
              col: zC.col,
              off: Math.min(zC.off, IC.length)
            }, wC = wC.map(CC.changes)
          }
        },
        get(FC, cC, gC) {
          let yC = Pg(CC, FC);
          if (!yC) return wC;
          let kC = Ug(CC.state, zC, yC);
          return kC.length ? gC ? IC.j.create(kC.concat(wC.Tn)) : IC.j.create(kC) : wC
        }
      } : null
    }

    function Vg(CC) {
      let FC = (null === CC || void 0 === CC ? void 0 : CC.eventFilter) || (CC => CC.altKey && 0 == CC.button);
      return ic.mouseSelectionStyle.of(((CC, zC) => FC(zC) ? Wg(CC, zC) : null))
    }
    const ag = {
        Alt: [18, CC => !!CC.altKey],
        Control: [17, CC => !!CC.ctrlKey],
        Shift: [16, CC => !!CC.shiftKey],
        Meta: [91, CC => !!CC.metaKey]
      },
      Hg = {
        style: "cursor: crosshair"
      };

    function Rg() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [FC, zC] = ag[CC.key || "Alt"],
        IC = wz.fromClass(class {
          constructor(CC) {
            this.view = CC, this.isDown = !1
          }
          set(CC) {
            this.isDown != CC && (this.isDown = CC, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(CC) {
              this.set(CC.keyCode == FC || zC(CC))
            },
            keyup(CC) {
              CC.keyCode != FC && zC(CC) || this.set(!1)
            },
            mousemove(CC) {
              this.set(zC(CC))
            }
          }
        });
      return [IC, ic.contentAttributes.of((CC => {
        var FC;
        return (null === (FC = CC.plugin(IC)) || void 0 === FC ? void 0 : FC.isDown) ? Hg : null
      }))]
    }
    const Og = "-10000px";
    class bg {
      constructor(CC, FC, zC, IC) {
        this.facet = FC, this.createTooltipView = zC, this.removeTooltipView = IC, this.input = CC.state.facet(FC), this.tooltips = this.input.filter((CC => CC));
        let wC = null;
        this.tooltipViews = this.tooltips.map((CC => wC = zC(CC, wC)))
      }
      update(CC, FC) {
        var zC;
        let IC = CC.state.facet(this.facet),
          wC = IC.filter((CC => CC));
        if (IC === this.input) {
          for (let FC of this.tooltipViews) FC.update && FC.update(CC);
          return !1
        }
        let cC = [],
          gC = FC ? [] : null;
        for (let yC = 0; yC < wC.length; yC++) {
          let zC = wC[yC],
            IC = -1;
          if (zC) {
            for (let CC = 0; CC < this.tooltips.length; CC++) {
              let FC = this.tooltips[CC];
              FC && FC.create == zC.create && (IC = CC)
            }
            if (IC < 0) cC[yC] = this.createTooltipView(zC, yC ? cC[yC - 1] : null), gC && (gC[yC] = !!zC.above);
            else {
              let zC = cC[yC] = this.tooltipViews[IC];
              gC && (gC[yC] = FC[IC]), zC.update && zC.update(CC)
            }
          }
        }
        for (let yC of this.tooltipViews) cC.indexOf(yC) < 0 && (this.removeTooltipView(yC), null === (zC = yC.destroy) || void 0 === zC || zC.call(yC));
        return FC && (gC.forEach(((CC, zC) => FC[zC] = CC)), FC.length = gC.length), this.input = IC, this.tooltips = wC, this.tooltipViews = cC, !0
      }
    }

    function xg(CC) {
      let FC = CC.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: FC.clientHeight,
        right: FC.clientWidth
      }
    }
    const Zg = IC.l.define({
        combine: CC => {
          var FC, zC, IC;
          return {
            position: aC.ios ? "absolute" : (null === (FC = CC.find((CC => CC.position))) || void 0 === FC ? void 0 : FC.position) || "fixed",
            parent: (null === (zC = CC.find((CC => CC.parent))) || void 0 === zC ? void 0 : zC.parent) || null,
            tooltipSpace: (null === (IC = CC.find((CC => CC.tooltipSpace))) || void 0 === IC ? void 0 : IC.tooltipSpace) || xg
          }
        }
      }),
      Eg = new WeakMap,
      Qg = wz.fromClass(class {
        constructor(CC) {
          this.view = CC, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let FC = CC.state.facet(Zg);
          this.position = FC.position, this.parent = FC.parent, this.classes = CC.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new bg(CC, dg, ((CC, FC) => this.createTooltip(CC, FC)), (CC => {
            this.resizeObserver && this.resizeObserver.unobserve(CC.dom), CC.dom.remove()
          })), this.above = this.manager.tooltips.map((CC => !!CC.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((CC => {
            Date.now() > this.lastTransaction - 50 && CC.length > 0 && CC[CC.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), CC.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let CC of this.manager.tooltipViews) this.intersectionObserver.observe(CC.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(CC) {
          CC.transactions.length && (this.lastTransaction = Date.now());
          let FC = this.manager.update(CC, this.above);
          FC && this.observeIntersection();
          let zC = FC || CC.geometryChanged,
            IC = CC.state.facet(Zg);
          if (IC.position != this.position && !this.madeAbsolute) {
            this.position = IC.position;
            for (let CC of this.manager.tooltipViews) CC.dom.style.position = this.position;
            zC = !0
          }
          if (IC.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = IC.parent, this.createContainer();
            for (let CC of this.manager.tooltipViews) this.container.appendChild(CC.dom);
            zC = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          zC && this.maybeMeasure()
        }
        createTooltip(CC, FC) {
          let zC = CC.create(this.view),
            IC = FC ? FC.dom : null;
          if (zC.dom.classList.add("cm-tooltip"), CC.arrow && !zC.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let CC = document.createElement("div");
            CC.className = "cm-tooltip-arrow", zC.dom.appendChild(CC)
          }
          return zC.dom.style.position = this.position, zC.dom.style.top = Og, zC.dom.style.left = "0px", this.container.insertBefore(zC.dom, IC), zC.mount && zC.mount(this.view), this.resizeObserver && this.resizeObserver.observe(zC.dom), zC
        }
        destroy() {
          var CC, FC, zC;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let IC of this.manager.tooltipViews) IC.dom.remove(), null === (CC = IC.destroy) || void 0 === CC || CC.call(IC);
          this.parent && this.container.remove(), null === (FC = this.resizeObserver) || void 0 === FC || FC.disconnect(), null === (zC = this.intersectionObserver) || void 0 === zC || zC.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let CC = 1,
            FC = 1,
            zC = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: CC
            } = this.manager.tooltipViews[0];
            if (aC.safari) {
              let FC = CC.getBoundingClientRect();
              zC = Math.abs(FC.top + 1e4) > 1 || Math.abs(FC.left) > 1
            } else zC = !!CC.offsetParent && CC.offsetParent != this.container.ownerDocument.body
          }
          if (zC || "absolute" == this.position)
            if (this.parent) {
              let zC = this.parent.getBoundingClientRect();
              zC.width && zC.height && (CC = zC.width / this.parent.offsetWidth, FC = zC.height / this.parent.offsetHeight)
            } else({
              scaleX: CC,
              scaleY: FC
            } = this.view.viewState);
          let IC = this.view.scrollDOM.getBoundingClientRect(),
            wC = iz(this.view);
          return {
            visible: {
              left: IC.left + wC.left,
              top: IC.top + wC.top,
              right: IC.right - wC.right,
              bottom: IC.bottom - wC.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((CC, FC) => {
              let zC = this.manager.tooltipViews[FC];
              return zC.getCoords ? zC.getCoords(CC.pos) : this.view.coordsAtPos(CC.pos)
            })),
            size: this.manager.tooltipViews.map((CC => {
              let {
                dom: FC
              } = CC;
              return FC.getBoundingClientRect()
            })),
            space: this.view.state.facet(Zg).tooltipSpace(this.view),
            scaleX: CC,
            scaleY: FC,
            makeAbsolute: zC
          }
        }
        writeMeasure(CC) {
          var FC;
          if (CC.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let CC of this.manager.tooltipViews) CC.dom.style.position = "absolute"
          }
          let {
            visible: zC,
            space: IC,
            scaleX: wC,
            scaleY: cC
          } = CC, gC = [];
          for (let yC = 0; yC < this.manager.tooltips.length; yC++) {
            let kC = this.manager.tooltips[yC],
              GC = this.manager.tooltipViews[yC],
              {
                dom: vC
              } = GC,
              pC = CC.pos[yC],
              nC = CC.size[yC];
            if (!pC || !1 !== kC.clip && (pC.bottom <= Math.max(zC.top, IC.top) || pC.top >= Math.min(zC.bottom, IC.bottom) || pC.right < Math.max(zC.left, IC.left) - .1 || pC.left > Math.min(zC.right, IC.right) + .1)) {
              vC.style.top = Og;
              continue
            }
            let MC = kC.arrow ? GC.dom.querySelector(".cm-tooltip-arrow") : null,
              NC = MC ? 7 : 0,
              iC = nC.right - nC.left,
              tC = null !== (FC = Eg.get(GC)) && void 0 !== FC ? FC : nC.bottom - nC.top,
              JC = GC.offset || qg,
              fC = this.view.textDirection == NF.LTR,
              UC = nC.width > IC.right - IC.left ? fC ? IC.left : IC.right - nC.width : fC ? Math.max(IC.left, Math.min(pC.left - (MC ? 14 : 0) + JC.x, IC.right - iC)) : Math.min(Math.max(IC.left, pC.left - iC + (MC ? 14 : 0) - JC.x), IC.right - iC),
              SC = this.above[yC];
            !kC.strictSide && (SC ? pC.top - tC - NC - JC.y < IC.top : pC.bottom + tC + NC + JC.y > IC.bottom) && SC == IC.bottom - pC.bottom > pC.top - IC.top && (SC = this.above[yC] = !SC);
            let PC = (SC ? pC.top - IC.top : IC.bottom - pC.bottom) - NC;
            if (PC < tC && !1 !== GC.resize) {
              if (PC < this.view.defaultLineHeight) {
                vC.style.top = Og;
                continue
              }
              Eg.set(GC, tC), vC.style.height = (tC = PC) / cC + "px"
            } else vC.style.height && (vC.style.height = "");
            let WC = SC ? pC.top - tC - NC - JC.y : pC.bottom + NC + JC.y,
              VC = UC + iC;
            if (!0 !== GC.overlap)
              for (let CC of gC) CC.left < VC && CC.right > UC && CC.top < WC + tC && CC.bottom > WC && (WC = SC ? CC.top - tC - 2 - NC : CC.bottom + NC + 2);
            if ("absolute" == this.position ? (vC.style.top = (WC - CC.parent.top) / cC + "px", Dg(vC, (UC - CC.parent.left) / wC)) : (vC.style.top = WC / cC + "px", Dg(vC, UC / wC)), MC) {
              let CC = pC.left + (fC ? JC.x : -JC.x) - (UC + 14 - 7);
              MC.style.left = CC / wC + "px"
            }!0 !== GC.overlap && gC.push({
              left: UC,
              top: WC,
              right: VC,
              bottom: WC + tC
            }), vC.classList.toggle("cm-tooltip-above", SC), vC.classList.toggle("cm-tooltip-below", !SC), GC.positioned && GC.positioned(CC.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let CC of this.manager.tooltipViews) CC.dom.style.top = Og
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Dg(CC, FC) {
      let zC = parseInt(CC.style.left, 10);
      (isNaN(zC) || Math.abs(FC - zC) > 1) && (CC.style.left = FC + "px")
    }
    const ug = ic.baseTheme({
        ".cm-tooltip": {
          zIndex: 500,
          boxSizing: "border-box"
        },
        "&light .cm-tooltip": {
          border: "1px solid #bbb",
          backgroundColor: "#f5f5f5"
        },
        "&light .cm-tooltip-section:not(:first-child)": {
          borderTop: "1px solid #bbb"
        },
        "&dark .cm-tooltip": {
          backgroundColor: "#333338",
          color: "white"
        },
        ".cm-tooltip-arrow": {
          height: "7px",
          width: "14px",
          position: "absolute",
          zIndex: -1,
          overflow: "hidden",
          "&:before, &:after": {
            content: "''",
            position: "absolute",
            width: 0,
            height: 0,
            borderLeft: "7px solid transparent",
            borderRight: "7px solid transparent"
          },
          ".cm-tooltip-above &": {
            bottom: "-7px",
            "&:before": {
              borderTop: "7px solid #bbb"
            },
            "&:after": {
              borderTop: "7px solid #f5f5f5",
              bottom: "1px"
            }
          },
          ".cm-tooltip-below &": {
            top: "-7px",
            "&:before": {
              borderBottom: "7px solid #bbb"
            },
            "&:after": {
              borderBottom: "7px solid #f5f5f5",
              top: "1px"
            }
          }
        },
        "&dark .cm-tooltip .cm-tooltip-arrow": {
          "&:before": {
            borderTopColor: "#333338",
            borderBottomColor: "#333338"
          },
          "&:after": {
            borderTopColor: "transparent",
            borderBottomColor: "transparent"
          }
        }
      }),
      qg = {
        x: 0,
        y: 0
      },
      dg = IC.l.define({
        enables: [Qg, ug]
      }),
      hg = IC.l.define({
        combine: CC => CC.reduce(((CC, FC) => CC.concat(FC)), [])
      });
    class Tg {
      static create(CC) {
        return new Tg(CC)
      }
      constructor(CC) {
        this.view = CC, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new bg(CC, hg, ((CC, FC) => this.createHostedView(CC, FC)), (CC => CC.dom.remove()))
      }
      createHostedView(CC, FC) {
        let zC = CC.create(this.view);
        return zC.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(zC.dom, FC ? FC.dom.nextSibling : this.dom.firstChild), this.mounted && zC.mount && zC.mount(this.view), zC
      }
      mount(CC) {
        for (let FC of this.manager.tooltipViews) FC.mount && FC.mount(CC);
        this.mounted = !0
      }
      positioned(CC) {
        for (let FC of this.manager.tooltipViews) FC.positioned && FC.positioned(CC)
      }
      update(CC) {
        this.manager.update(CC)
      }
      destroy() {
        var CC;
        for (let FC of this.manager.tooltipViews) null === (CC = FC.destroy) || void 0 === CC || CC.call(FC)
      }
      passProp(CC) {
        let FC;
        for (let zC of this.manager.tooltipViews) {
          let IC = zC[CC];
          if (void 0 !== IC)
            if (void 0 === FC) FC = IC;
            else if (FC !== IC) return
        }
        return FC
      }
      get offset() {
        return this.passProp("offset")
      }
      get getCoords() {
        return this.passProp("getCoords")
      }
      get overlap() {
        return this.passProp("overlap")
      }
      get resize() {
        return this.passProp("resize")
      }
    }
    const Bg = dg.compute([hg], (CC => {
      let FC = CC.facet(hg);
      return 0 === FC.length ? null : {
        pos: Math.min(...FC.map((CC => CC.pos))),
        end: Math.max(...FC.map((CC => {
          var FC;
          return null !== (FC = CC.end) && void 0 !== FC ? FC : CC.pos
        }))),
        create: Tg.create,
        above: FC[0].above,
        arrow: FC.some((CC => CC.arrow))
      }
    }));
    class Xg {
      constructor(CC, FC, zC, IC, wC) {
        this.view = CC, this.source = FC, this.field = zC, this.setHover = IC, this.hoverTime = wC, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: CC.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), CC.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), CC.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let CC = Date.now() - this.lastMove.time;
        CC < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - CC) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: CC,
          lastMove: FC
        } = this, zC = CC.docView.tile.nearest(FC.target);
        if (!zC) return;
        let IC, wC = 1;
        if (zC.isWidget()) IC = zC.posAtStart;
        else {
          if (IC = CC.posAtCoords(FC), null == IC) return;
          let zC = CC.coordsAtPos(IC);
          if (!zC || FC.y < zC.top || FC.y > zC.bottom || FC.x < zC.left - CC.defaultCharacterWidth || FC.x > zC.right + CC.defaultCharacterWidth) return;
          let cC = CC.bidiSpans(CC.state.doc.lineAt(IC)).find((CC => CC.from <= IC && CC.to >= IC)),
            gC = cC && cC.dir == NF.RTL ? -1 : 1;
          wC = FC.x < zC.left ? -gC : gC
        }
        let cC = this.source(CC, IC, wC);
        if (null === cC || void 0 === cC ? void 0 : cC.then) {
          let FC = this.pending = {
            pos: IC
          };
          cC.then((zC => {
            this.pending == FC && (this.pending = null, !zC || Array.isArray(zC) && !zC.length || CC.dispatch({
              effects: this.setHover.of(Array.isArray(zC) ? zC : [zC])
            }))
          }), (FC => Cz(CC.state, FC, "hover tooltip")))
        } else !cC || Array.isArray(cC) && !cC.length || CC.dispatch({
          effects: this.setHover.of(Array.isArray(cC) ? cC : [cC])
        })
      }
      get tooltip() {
        let CC = this.view.plugin(Qg),
          FC = CC ? CC.manager.tooltips.findIndex((CC => CC.create == Tg.create)) : -1;
        return FC > -1 ? CC.manager.tooltipViews[FC] : null
      }
      mousemove(CC) {
        var FC, zC;
        this.lastMove = {
          x: CC.clientX,
          y: CC.clientY,
          target: CC.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: IC,
          tooltip: wC
        } = this;
        if (IC.length && wC && !Lg(wC.dom, CC) || this.pending) {
          let {
            pos: wC
          } = IC[0] || this.pending, cC = null !== (zC = null === (FC = IC[0]) || void 0 === FC ? void 0 : FC.end) && void 0 !== zC ? zC : wC;
          (wC == cC ? this.view.posAtCoords(this.lastMove) == wC : lg(this.view, wC, cC, CC.clientX, CC.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(CC) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: FC
        } = this;
        if (FC.length) {
          let {
            tooltip: FC
          } = this;
          FC && FC.dom.contains(CC.relatedTarget) ? this.watchTooltipLeave(FC.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(CC) {
        let FC = zC => {
          CC.removeEventListener("mouseleave", FC), this.active.length && !this.view.dom.contains(zC.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        CC.addEventListener("mouseleave", FC)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const mg = 4;

    function Lg(CC, FC) {
      let zC, {
        left: IC,
        right: wC,
        top: cC,
        bottom: gC
      } = CC.getBoundingClientRect();
      if (zC = CC.querySelector(".cm-tooltip-arrow")) {
        let CC = zC.getBoundingClientRect();
        cC = Math.min(CC.top, cC), gC = Math.max(CC.bottom, gC)
      }
      return FC.clientX >= IC - mg && FC.clientX <= wC + mg && FC.clientY >= cC - mg && FC.clientY <= gC + mg
    }

    function lg(CC, FC, zC, IC, wC, cC) {
      let gC = CC.scrollDOM.getBoundingClientRect(),
        yC = CC.documentTop + CC.documentPadding.top + CC.contentHeight;
      if (gC.left > IC || gC.right < IC || gC.top > wC || Math.min(gC.bottom, yC) < wC) return !1;
      let kC = CC.posAtCoords({
        x: IC,
        y: wC
      }, !1);
      return kC >= FC && kC <= zC
    }

    function eg(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        zC = IC.F.define(),
        wC = IC.G.define({
          create: () => [],
          update(CC, wC) {
            if (CC.length && (FC.hideOnChange && (wC.docChanged || wC.selection) ? CC = [] : FC.hideOn && (CC = CC.filter((CC => !FC.hideOn(wC, CC)))), wC.docChanged)) {
              let FC = [];
              for (let zC of CC) {
                let CC = wC.changes.mapPos(zC.pos, -1, IC.p.TrackDel);
                if (null != CC) {
                  let IC = Object.assign(Object.create(null), zC);
                  IC.pos = CC, null != IC.end && (IC.end = wC.changes.mapPos(IC.end)), FC.push(IC)
                }
              }
              CC = FC
            }
            for (let FC of wC.effects) FC.is(zC) && (CC = FC.value), FC.is(jg) && (CC = []);
            return CC
          },
          provide: CC => hg.from(CC)
        });
      return {
        active: wC,
        extension: [wC, wz.define((IC => new Xg(IC, CC, wC, zC, FC.hoverTime || 300))), Bg]
      }
    }

    function sg(CC, FC) {
      let zC = CC.plugin(Qg);
      if (!zC) return null;
      let IC = zC.manager.tooltips.indexOf(FC);
      return IC < 0 ? null : zC.manager.tooltipViews[IC]
    }
    const jg = IC.F.define();
    const Kg = IC.l.define({
      combine(CC) {
        let FC, zC;
        for (let IC of CC) FC = FC || IC.topContainer, zC = zC || IC.bottomContainer;
        return {
          topContainer: FC,
          bottomContainer: zC
        }
      }
    });

    function Yg(CC, FC) {
      let zC = CC.plugin(rg),
        IC = zC ? zC.specs.indexOf(FC) : -1;
      return IC > -1 ? zC.panels[IC] : null
    }
    const rg = wz.fromClass(class {
      constructor(CC) {
        this.input = CC.state.facet(Cy), this.specs = this.input.filter((CC => CC)), this.panels = this.specs.map((FC => FC(CC)));
        let FC = CC.state.facet(Kg);
        this.top = new Ag(CC, !0, FC.topContainer), this.bottom = new Ag(CC, !1, FC.bottomContainer), this.top.sync(this.panels.filter((CC => CC.top))), this.bottom.sync(this.panels.filter((CC => !CC.top)));
        for (let zC of this.panels) zC.dom.classList.add("cm-panel"), zC.mount && zC.mount()
      }
      update(CC) {
        let FC = CC.state.facet(Kg);
        this.top.container != FC.topContainer && (this.top.sync([]), this.top = new Ag(CC.view, !0, FC.topContainer)), this.bottom.container != FC.bottomContainer && (this.bottom.sync([]), this.bottom = new Ag(CC.view, !1, FC.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let zC = CC.state.facet(Cy);
        if (zC != this.input) {
          let FC = zC.filter((CC => CC)),
            IC = [],
            wC = [],
            cC = [],
            gC = [];
          for (let zC of FC) {
            let FC, yC = this.specs.indexOf(zC);
            yC < 0 ? (FC = zC(CC.view), gC.push(FC)) : (FC = this.panels[yC], FC.update && FC.update(CC)), IC.push(FC), (FC.top ? wC : cC).push(FC)
          }
          this.specs = FC, this.panels = IC, this.top.sync(wC), this.bottom.sync(cC);
          for (let CC of gC) CC.dom.classList.add("cm-panel"), CC.mount && CC.mount()
        } else
          for (let IC of this.panels) IC.update && IC.update(CC)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: CC => ic.scrollMargins.of((FC => {
        let zC = FC.plugin(CC);
        return zC && {
          top: zC.top.scrollMargin(),
          bottom: zC.bottom.scrollMargin()
        }
      }))
    });
    class Ag {
      constructor(CC, FC, zC) {
        this.view = CC, this.top = FC, this.container = zC, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(CC) {
        for (let FC of this.panels) FC.destroy && CC.indexOf(FC) < 0 && FC.destroy();
        this.panels = CC, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let CC = this.container || this.view.dom;
          CC.insertBefore(this.dom, this.top ? CC.firstChild : null)
        }
        let CC = this.dom.firstChild;
        for (let FC of this.panels)
          if (FC.dom.parentNode == this.dom) {
            for (; CC != FC.dom;) CC = og(CC);
            CC = CC.nextSibling
          } else this.dom.insertBefore(FC.dom, CC);
        for (; CC;) CC = og(CC)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let CC of this.classes.split(" ")) CC && this.container.classList.remove(CC);
          for (let CC of (this.classes = this.view.themeClasses).split(" ")) CC && this.container.classList.add(CC)
        }
      }
    }

    function og(CC) {
      let FC = CC.nextSibling;
      return CC.remove(), FC
    }
    const Cy = IC.l.define({
      enables: rg
    });

    function Fy(CC, FC) {
      let zC, wC = new Promise((CC => zC = CC)),
        cC = CC => cy(CC, FC, zC);
      CC.state.field(zy, !1) ? CC.dispatch({
        effects: Iy.of(cC)
      }) : CC.dispatch({
        effects: IC.F.appendConfig.of(zy.init((() => [cC])))
      });
      let gC = wy.of(cC);
      return {
        close: gC,
        result: wC.then((FC => ((CC.win.queueMicrotask || (FC => CC.win.setTimeout(FC, 10)))((() => {
          CC.state.field(zy).indexOf(cC) > -1 && CC.dispatch({
            effects: gC
          })
        })), FC)))
      }
    }
    const zy = IC.G.define({
        create: () => [],
        update(CC, FC) {
          for (let zC of FC.effects) zC.is(Iy) ? CC = [zC.value].concat(CC) : zC.is(wy) && (CC = CC.filter((CC => CC != zC.value)));
          return CC
        },
        provide: CC => Cy.computeN([CC], (FC => FC.field(CC)))
      }),
      Iy = IC.F.define(),
      wy = IC.F.define();

    function cy(CC, FC, zC) {
      let IC = FC.content ? FC.content(CC, (() => gC(null))) : null;
      if (!IC) {
        if (IC = (0, nC.d)("form"), FC.input) {
          let CC = (0, nC.d)("input", FC.input);
          /^(text|password|number|email|tel|url)$/.test(CC.type) && CC.classList.add("cm-textfield"), CC.name || (CC.name = "input"), IC.appendChild((0, nC.d)("label", (FC.label || "") + ": ", CC))
        } else IC.appendChild(document.createTextNode(FC.label || ""));
        IC.appendChild(document.createTextNode(" ")), IC.appendChild((0, nC.d)("button", {
          class: "cm-button",
          type: "submit"
        }, FC.submitLabel || "OK"))
      }
      let wC = "FORM" == IC.nodeName ? [IC] : IC.querySelectorAll("form");
      for (let yC = 0; yC < wC.length; yC++) {
        let CC = wC[yC];
        CC.addEventListener("keydown", (FC => {
          27 == FC.keyCode ? (FC.preventDefault(), gC(null)) : 13 == FC.keyCode && (FC.preventDefault(), gC(CC))
        })), CC.addEventListener("submit", (FC => {
          FC.preventDefault(), gC(CC)
        }))
      }
      let cC = (0, nC.d)("div", IC, (0, nC.d)("button", {
        onclick: () => gC(null),
        "aria-label": CC.state.phrase("close"),
        class: "cm-dialog-close",
        type: "button"
      }, ["\xd7"]));

      function gC(FC) {
        cC.contains(cC.ownerDocument.activeElement) && CC.focus(), zC(FC)
      }
      return FC.class && (cC.className = FC.class), cC.classList.add("cm-dialog"), {
        dom: cC,
        top: FC.top,
        mount: () => {
          if (FC.focus) {
            let CC;
            CC = "string" == typeof FC.focus ? IC.querySelector(FC.focus) : IC.querySelector("input") || IC.querySelector("button"), CC && "select" in CC ? CC.select() : CC && "focus" in CC && CC.focus()
          }
        }
      }
    }
    class gy extends IC.C {
      compare(CC) {
        return this == CC || this.constructor == CC.constructor && this.eq(CC)
      }
      eq(CC) {
        return !1
      }
      destroy(CC) {}
    }
    gy.prototype.elementClass = "", gy.prototype.toDOM = void 0, gy.prototype.mapMode = IC.p.TrackBefore, gy.prototype.startSide = gy.prototype.endSide = -1, gy.prototype.point = !0;
    const yy = IC.l.define(),
      ky = IC.l.define(),
      Gy = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => IC.y.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      vy = IC.l.define();

    function py(CC) {
      return [My(), vy.of({
        ...Gy,
        ...CC
      })]
    }
    const ny = IC.l.define({
      combine: CC => CC.some((CC => CC))
    });

    function My(CC) {
      let FC = [Ny];
      return CC && !1 === CC.fixed && FC.push(ny.of(!0)), FC
    }
    const Ny = wz.fromClass(class {
      constructor(CC) {
        this.view = CC, this.domAfter = null, this.prevViewport = CC.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = CC.state.facet(vy).map((FC => new fy(CC, FC))), this.fixed = !CC.state.facet(ny);
        for (let FC of this.gutters) "after" == FC.config.side ? this.getDOMAfter().appendChild(FC.dom) : this.dom.appendChild(FC.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), CC.scrollDOM.insertBefore(this.dom, CC.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(CC) {
        if (this.updateGutters(CC)) {
          let FC = this.prevViewport,
            zC = CC.view.viewport,
            IC = Math.min(FC.to, zC.to) - Math.max(FC.from, zC.from);
          this.syncGutters(IC < .8 * (zC.to - zC.from))
        }
        if (CC.geometryChanged) {
          let CC = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = CC, this.domAfter && (this.domAfter.style.minHeight = CC)
        }
        this.view.state.facet(ny) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = CC.view.viewport
      }
      syncGutters(CC) {
        let FC = this.dom.nextSibling;
        CC && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let zC = IC.y.iter(this.view.state.facet(yy), this.view.viewport.from),
          wC = [],
          cC = this.gutters.map((CC => new Jy(CC, this.view.viewport, -this.view.documentPadding.top)));
        for (let IC of this.view.viewportLineBlocks)
          if (wC.length && (wC = []), Array.isArray(IC.type)) {
            let CC = !0;
            for (let FC of IC.type)
              if (FC.type == QC.Text && CC) {
                ty(zC, wC, FC.from);
                for (let CC of cC) CC.line(this.view, FC, wC);
                CC = !1
              } else if (FC.widget)
              for (let CC of cC) CC.widget(this.view, FC)
          } else if (IC.type == QC.Text) {
          ty(zC, wC, IC.from);
          for (let CC of cC) CC.line(this.view, IC, wC)
        } else if (IC.widget)
          for (let CC of cC) CC.widget(this.view, IC);
        for (let IC of cC) IC.finish();
        CC && (this.view.scrollDOM.insertBefore(this.dom, FC), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(CC) {
        let FC = CC.startState.facet(vy),
          zC = CC.state.facet(vy),
          wC = CC.docChanged || CC.heightChanged || CC.viewportChanged || !IC.y.eq(CC.startState.facet(yy), CC.state.facet(yy), CC.view.viewport.from, CC.view.viewport.to);
        if (FC == zC)
          for (let IC of this.gutters) IC.update(CC) && (wC = !0);
        else {
          wC = !0;
          let IC = [];
          for (let wC of zC) {
            let zC = FC.indexOf(wC);
            zC < 0 ? IC.push(new fy(this.view, wC)) : (this.gutters[zC].update(CC), IC.push(this.gutters[zC]))
          }
          for (let CC of this.gutters) CC.dom.remove(), IC.indexOf(CC) < 0 && CC.destroy();
          for (let CC of IC) "after" == CC.config.side ? this.getDOMAfter().appendChild(CC.dom) : this.dom.appendChild(CC.dom);
          this.gutters = IC
        }
        return wC
      }
      destroy() {
        for (let CC of this.gutters) CC.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: CC => ic.scrollMargins.of((FC => {
        let zC = FC.plugin(CC);
        if (!zC || 0 == zC.gutters.length || !zC.fixed) return null;
        let IC = zC.dom.offsetWidth * FC.scaleX,
          wC = zC.domAfter ? zC.domAfter.offsetWidth * FC.scaleX : 0;
        return FC.textDirection == NF.LTR ? {
          left: IC,
          right: wC
        } : {
          right: IC,
          left: wC
        }
      }))
    });

    function iy(CC) {
      return Array.isArray(CC) ? CC : [CC]
    }

    function ty(CC, FC, zC) {
      for (; CC.value && CC.from <= zC;) CC.from == zC && FC.push(CC.value), CC.next()
    }
    class Jy {
      constructor(CC, FC, zC) {
        this.gutter = CC, this.height = zC, this.i = 0, this.cursor = IC.y.iter(CC.markers, FC.from)
      }
      addElement(CC, FC, zC) {
        let {
          gutter: IC
        } = this, wC = (FC.top - this.height) / CC.scaleY, cC = FC.height / CC.scaleY;
        if (this.i == IC.elements.length) {
          let FC = new Uy(CC, cC, wC, zC);
          IC.elements.push(FC), IC.dom.appendChild(FC.dom)
        } else IC.elements[this.i].update(CC, cC, wC, zC);
        this.height = FC.bottom, this.i++
      }
      line(CC, FC, zC) {
        let IC = [];
        ty(this.cursor, IC, FC.from), zC.length && (IC = IC.concat(zC));
        let wC = this.gutter.config.lineMarker(CC, FC, IC);
        wC && IC.unshift(wC);
        let cC = this.gutter;
        (0 != IC.length || cC.config.renderEmptyElements) && this.addElement(CC, FC, IC)
      }
      widget(CC, FC) {
        let zC = this.gutter.config.widgetMarker(CC, FC.widget, FC),
          IC = zC ? [zC] : null;
        for (let wC of CC.state.facet(ky)) {
          let zC = wC(CC, FC.widget, FC);
          zC && (IC || (IC = [])).push(zC)
        }
        IC && this.addElement(CC, FC, IC)
      }
      finish() {
        let CC = this.gutter;
        for (; CC.elements.length > this.i;) {
          let FC = CC.elements.pop();
          CC.dom.removeChild(FC.dom), FC.destroy()
        }
      }
    }
    class fy {
      constructor(CC, FC) {
        this.view = CC, this.config = FC, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let zC in FC.domEventHandlers) this.dom.addEventListener(zC, (IC => {
          let wC, cC = IC.target;
          if (cC != this.dom && this.dom.contains(cC)) {
            for (; cC.parentNode != this.dom;) cC = cC.parentNode;
            let CC = cC.getBoundingClientRect();
            wC = (CC.top + CC.bottom) / 2
          } else wC = IC.clientY;
          let gC = CC.lineBlockAtHeight(wC - CC.documentTop);
          FC.domEventHandlers[zC](CC, gC, IC) && IC.preventDefault()
        }));
        this.markers = iy(FC.markers(CC)), FC.initialSpacer && (this.spacer = new Uy(CC, 0, 0, [FC.initialSpacer(CC)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(CC) {
        let FC = this.markers;
        if (this.markers = iy(this.config.markers(CC.view)), this.spacer && this.config.updateSpacer) {
          let FC = this.config.updateSpacer(this.spacer.markers[0], CC);
          FC != this.spacer.markers[0] && this.spacer.update(CC.view, 0, 0, [FC])
        }
        let zC = CC.view.viewport;
        return !IC.y.eq(this.markers, FC, zC.from, zC.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(CC)
      }
      destroy() {
        for (let CC of this.elements) CC.destroy()
      }
    }
    class Uy {
      constructor(CC, FC, zC, IC) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(CC, FC, zC, IC)
      }
      update(CC, FC, zC, IC) {
        this.height != FC && (this.height = FC, this.dom.style.height = FC + "px"), this.above != zC && (this.dom.style.marginTop = (this.above = zC) ? zC + "px" : ""), Sy(this.markers, IC) || this.setMarkers(CC, IC)
      }
      setMarkers(CC, FC) {
        let zC = "cm-gutterElement",
          IC = this.dom.firstChild;
        for (let wC = 0, cC = 0;;) {
          let gC = cC,
            yC = wC < FC.length ? FC[wC++] : null,
            kC = !1;
          if (yC) {
            let CC = yC.elementClass;
            CC && (zC += " " + CC);
            for (let FC = cC; FC < this.markers.length; FC++)
              if (this.markers[FC].compare(yC)) {
                gC = FC, kC = !0;
                break
              }
          } else gC = this.markers.length;
          for (; cC < gC;) {
            let CC = this.markers[cC++];
            if (CC.toDOM) {
              CC.destroy(IC);
              let FC = IC.nextSibling;
              IC.remove(), IC = FC
            }
          }
          if (!yC) break;
          yC.toDOM && (kC ? IC = IC.nextSibling : this.dom.insertBefore(yC.toDOM(CC), IC)), kC && cC++
        }
        this.dom.className = zC, this.markers = FC
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }

    function Sy(CC, FC) {
      if (CC.length != FC.length) return !1;
      for (let zC = 0; zC < CC.length; zC++)
        if (!CC[zC].compare(FC[zC])) return !1;
      return !0
    }
    const Py = IC.l.define(),
      Wy = IC.l.define(),
      Vy = IC.l.define({
        combine: CC => (0, IC.V)(CC, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(CC, FC) {
            let zC = Object.assign({}, CC);
            for (let IC in FC) {
              let CC = zC[IC],
                wC = FC[IC];
              zC[IC] = CC ? (FC, zC, IC) => CC(FC, zC, IC) || wC(FC, zC, IC) : wC
            }
            return zC
          }
        })
      });
    class ay extends gy {
      constructor(CC) {
        super(), this.number = CC
      }
      eq(CC) {
        return this.number == CC.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function Hy(CC, FC) {
      return CC.state.facet(Vy).formatNumber(FC, CC.state)
    }
    const Ry = vy.compute([Vy], (CC => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: CC => CC.state.facet(Py),
      lineMarker: (CC, FC, zC) => zC.some((CC => CC.toDOM)) ? null : new ay(Hy(CC, CC.state.doc.lineAt(FC.from).number)),
      widgetMarker: (CC, FC, zC) => {
        for (let IC of CC.state.facet(Wy)) {
          let wC = IC(CC, FC, zC);
          if (wC) return wC
        }
        return null
      },
      lineMarkerChange: CC => CC.startState.facet(Vy) != CC.state.facet(Vy),
      initialSpacer: CC => new ay(Hy(CC, by(CC.state.doc.lines))),
      updateSpacer(CC, FC) {
        let zC = Hy(FC.view, by(FC.view.state.doc.lines));
        return zC == CC.number ? CC : new ay(zC)
      },
      domEventHandlers: CC.facet(Vy).domEventHandlers,
      side: "before"
    })));

    function Oy() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Vy.of(CC), My(), Ry]
    }

    function by(CC) {
      let FC = 9;
      for (; FC < CC;) FC = 10 * FC + 9;
      return FC
    }
    const xy = new class extends gy {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      Zy = yy.compute(["selection"], (CC => {
        let FC = [],
          zC = -1;
        for (let IC of CC.selection.Tn) {
          let wC = CC.doc.lineAt(IC.head).from;
          wC > zC && (zC = wC, FC.push(xy.range(wC)))
        }
        return IC.y.of(FC)
      }));

    function Ey() {
      return Zy
    }
  },
  55379: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => NC,
      e: () => IC,
      i: () => MC,
      j: () => gC,
      l: () => vC,
      p: () => GC,
      t: () => uC,
      x: () => dC,
      y: () => qC
    });
    const IC = 1024;
    let wC = 0;
    class cC {
      constructor(CC, FC) {
        this.from = CC, this.to = FC
      }
    }
    class gC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = wC++, this.perNode = !!CC.perNode, this.deserialize = CC.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = CC.combine || null
      }
      add(CC) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof CC && (CC = GC.match(CC)), FC => {
          let zC = CC(FC);
          return void 0 === zC ? null : [this, zC]
        }
      }
    }
    gC.closedBy = new gC({
      deserialize: CC => CC.split(" ")
    }), gC.openedBy = new gC({
      deserialize: CC => CC.split(" ")
    }), gC.group = new gC({
      deserialize: CC => CC.split(" ")
    }), gC.isolate = new gC({
      deserialize: CC => {
        if (CC && "rtl" != CC && "ltr" != CC && "auto" != CC) throw new RangeError("Invalid value for isolate: " + CC);
        return CC || "auto"
      }
    }), gC.contextHash = new gC({
      perNode: !0
    }), gC.lookAhead = new gC({
      perNode: !0
    }), gC.mounted = new gC({
      perNode: !0
    });
    class yC {
      constructor(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = CC, this.overlay = FC, this.parser = zC, this.bracketed = IC
      }
      static get(CC) {
        return CC && CC.props && CC.props[gC.mounted.id]
      }
    }
    const kC = Object.create(null);
    class GC {
      constructor(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = CC, this.props = FC, this.id = zC, this.flags = IC
      }
      static define(CC) {
        let FC = CC.props && CC.props.length ? Object.create(null) : kC,
          zC = (CC.top ? 1 : 0) | (CC.skipped ? 2 : 0) | (CC.error ? 4 : 0) | (null == CC.name ? 8 : 0),
          IC = new GC(CC.name || "", FC, CC.id, zC);
        if (CC.props)
          for (let wC of CC.props)
            if (Array.isArray(wC) || (wC = wC(IC)), wC) {
              if (wC[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              FC[wC[0].id] = wC[1]
            } return IC
      }
      prop(CC) {
        return this.props[CC.id]
      }
      get isTop() {
        return (1 & this.flags) > 0
      }
      get isSkipped() {
        return (2 & this.flags) > 0
      }
      get isError() {
        return (4 & this.flags) > 0
      }
      get isAnonymous() {
        return (8 & this.flags) > 0
      }
      is(CC) {
        if ("string" == typeof CC) {
          if (this.name == CC) return !0;
          let FC = this.prop(gC.group);
          return !!FC && FC.indexOf(CC) > -1
        }
        return this.id == CC
      }
      static match(CC) {
        let FC = Object.create(null);
        for (let zC in CC)
          for (let IC of zC.split(" ")) FC[IC] = CC[zC];
        return CC => {
          for (let zC = CC.prop(gC.group), IC = -1; IC < (zC ? zC.length : 0); IC++) {
            let wC = FC[IC < 0 ? CC.name : zC[IC]];
            if (wC) return wC
          }
        }
      }
    }
    GC.none = new GC("", Object.create(null), 0, 8);
    class vC {
      constructor(CC) {
        this.types = CC;
        for (let FC = 0; FC < CC.length; FC++)
          if (CC[FC].id != FC) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let CC = [];
        for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        for (let wC of this.types) {
          let FC = null;
          for (let CC of zC) {
            let zC = CC(wC);
            if (zC) {
              FC || (FC = Object.assign({}, wC.props));
              let CC = zC[1],
                IC = zC[0];
              IC.combine && IC.id in FC && (CC = IC.combine(FC[IC.id], CC)), FC[IC.id] = CC
            }
          }
          CC.push(FC ? new GC(wC.name, FC, wC.id, wC.flags) : wC)
        }
        return new vC(CC)
      }
    }
    const pC = new WeakMap,
      nC = new WeakMap;
    var MC;
    ! function(CC) {
      CC[CC.ExcludeBuffers = 1] = "ExcludeBuffers", CC[CC.IncludeAnonymous = 2] = "IncludeAnonymous", CC[CC.IgnoreMounts = 4] = "IgnoreMounts", CC[CC.IgnoreOverlays = 8] = "IgnoreOverlays", CC[CC.EnterBracketed = 16] = "EnterBracketed"
    }(MC || (MC = {}));
    class NC {
      constructor(CC, FC, zC, IC, wC) {
        if (this.type = CC, this.children = FC, this.positions = zC, this.length = IC, this.props = null, wC && wC.length) {
          this.props = Object.create(null);
          for (let [CC, FC] of wC) this.props["number" == typeof CC ? CC : CC.id] = FC
        }
      }
      toString() {
        let CC = yC.get(this);
        if (CC && !CC.overlay) return CC.tree.toString();
        let FC = "";
        for (let zC of this.children) {
          let CC = zC.toString();
          CC && (FC && (FC += ","), FC += CC)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (FC.length ? "(" + FC + ")" : "") : FC
      }
      cursor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new bC(this.topNode, CC)
      }
      cursorAt(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          zC = pC.get(this) || this.topNode,
          IC = new bC(zC);
        return IC.moveTo(CC, FC), pC.set(this, IC._tree), IC
      }
      get topNode() {
        return new SC(this, 0, 0, null)
      }
      resolve(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          zC = fC(pC.get(this) || this.topNode, CC, FC, !1);
        return pC.set(this, zC), zC
      }
      resolveInner(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          zC = fC(nC.get(this) || this.topNode, CC, FC, !0);
        return nC.set(this, zC), zC
      }
      resolveStack(CC) {
        return OC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(CC) {
        let {
          enter: FC,
          leave: zC,
          from: IC = 0,
          to: wC = this.length
        } = CC, cC = CC.mode || 0, gC = (cC & MC.IncludeAnonymous) > 0;
        for (let yC = this.cursor(cC | MC.IncludeAnonymous);;) {
          let CC = !1;
          if (yC.from <= wC && yC.to >= IC && (!gC && yC.type.isAnonymous || !1 !== FC(yC))) {
            if (yC.firstChild()) continue;
            CC = !0
          }
          for (; CC && zC && (gC || !yC.type.isAnonymous) && zC(yC), !yC.nextSibling();) {
            if (!yC.parent()) return;
            CC = !0
          }
        }
      }
      prop(CC) {
        return CC.perNode ? this.props ? this.props[CC.id] : void 0 : this.type.prop(CC)
      }
      get propValues() {
        let CC = [];
        if (this.props)
          for (let FC in this.props) CC.push([+FC, this.props[FC]]);
        return CC
      }
      balance() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : DC(GC.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((CC, FC, zC) => new NC(this.type, CC, FC, zC, this.propValues)), CC.makeTree || ((CC, FC, zC) => new NC(GC.none, CC, FC, zC)))
      }
      static build(CC) {
        return ZC(CC)
      }
    }
    NC.empty = new NC(GC.none, [], [], 0);
    class iC {
      constructor(CC, FC) {
        this.buffer = CC, this.index = FC
      }
      get id() {
        return this.buffer[this.index - 4]
      }
      get start() {
        return this.buffer[this.index - 3]
      }
      get end() {
        return this.buffer[this.index - 2]
      }
      get size() {
        return this.buffer[this.index - 1]
      }
      get pos() {
        return this.index
      }
      next() {
        this.index -= 4
      }
      fork() {
        return new iC(this.buffer, this.index)
      }
    }
    class tC {
      constructor(CC, FC, zC) {
        this.buffer = CC, this.length = FC, this.set = zC
      }
      get type() {
        return GC.none
      }
      toString() {
        let CC = [];
        for (let FC = 0; FC < this.buffer.length;) CC.push(this.childString(FC)), FC = this.buffer[FC + 3];
        return CC.join(",")
      }
      childString(CC) {
        let FC = this.buffer[CC],
          zC = this.buffer[CC + 3],
          IC = this.set.types[FC],
          wC = IC.name;
        if (/\W/.test(wC) && !IC.isError && (wC = JSON.stringify(wC)), zC == (CC += 4)) return wC;
        let cC = [];
        for (; CC < zC;) cC.push(this.childString(CC)), CC = this.buffer[CC + 3];
        return wC + "(" + cC.join(",") + ")"
      }
      findChild(CC, FC, zC, IC, wC) {
        let {
          buffer: cC
        } = this, gC = -1;
        for (let yC = CC; yC != FC && !(JC(wC, IC, cC[yC + 1], cC[yC + 2]) && (gC = yC, zC > 0)); yC = cC[yC + 3]);
        return gC
      }
      slice(CC, FC, zC) {
        let IC = this.buffer,
          wC = new Uint16Array(FC - CC),
          cC = 0;
        for (let gC = CC, yC = 0; gC < FC;) {
          wC[yC++] = IC[gC++], wC[yC++] = IC[gC++] - zC;
          let FC = wC[yC++] = IC[gC++] - zC;
          wC[yC++] = IC[gC++] - CC, cC = Math.max(cC, FC)
        }
        return new tC(wC, cC, this.set)
      }
    }

    function JC(CC, FC, zC, IC) {
      switch (CC) {
        case -2:
          return zC < FC;
        case -1:
          return IC >= FC && zC < FC;
        case 0:
          return zC < FC && IC > FC;
        case 1:
          return zC <= FC && IC > FC;
        case 2:
          return IC > FC;
        case 4:
          return !0
      }
    }

    function fC(CC, FC, zC, IC) {
      for (var wC; CC.from == CC.to || (zC < 1 ? CC.from >= FC : CC.from > FC) || (zC > -1 ? CC.to <= FC : CC.to < FC);) {
        let FC = !IC && CC instanceof SC && CC.index < 0 ? null : CC.parent;
        if (!FC) return CC;
        CC = FC
      }
      let cC = IC ? 0 : MC.IgnoreOverlays;
      if (IC)
        for (let gC = CC, yC = gC.parent; yC; gC = yC, yC = gC.parent) gC instanceof SC && gC.index < 0 && (null === (wC = yC.enter(FC, zC, cC)) || void 0 === wC ? void 0 : wC.from) != gC.from && (CC = yC);
      for (;;) {
        let IC = CC.enter(FC, zC, cC);
        if (!IC) return CC;
        CC = IC
      }
    }
    class UC {
      cursor() {
        return new bC(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(CC) {
        let FC = PC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return FC.length ? FC[0] : null
      }
      getChildren(CC) {
        return PC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(CC) {
        return fC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(CC) {
        return fC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(CC) {
        return WC(this.parent, CC)
      }
      enterUnfinishedNodesBefore(CC) {
        let FC = this.childBefore(CC),
          zC = this;
        for (; FC;) {
          let CC = FC.lastChild;
          if (!CC || CC.to != FC.to) break;
          CC.type.isError && CC.from == CC.to ? (zC = FC, FC = CC.prevSibling) : FC = CC
        }
        return zC
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class SC extends UC {
      constructor(CC, FC, zC, IC) {
        super(), this._tree = CC, this.from = FC, this.index = zC, this._parent = IC
      }
      get type() {
        return this._tree.type
      }
      get name() {
        return this._tree.type.name
      }
      get to() {
        return this.from + this._tree.length
      }
      nextChild(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let cC = this;;) {
          for (let {
              children: gC,
              positions: kC
            } = cC._tree, GC = FC > 0 ? gC.length : -1; CC != GC; CC += FC) {
            let GC, vC = gC[CC],
              pC = kC[CC] + cC.from;
            if (wC & MC.EnterBracketed && vC instanceof NC && (GC = yC.get(vC)) && !GC.overlay && GC.bracketed && zC >= pC && zC <= pC + vC.length || JC(IC, zC, pC, pC + vC.length))
              if (vC instanceof tC) {
                if (wC & MC.ExcludeBuffers) continue;
                let gC = vC.findChild(0, vC.buffer.length, FC, zC - pC, IC);
                if (gC > -1) return new aC(new VC(cC, vC, CC, pC), null, gC)
              } else if (wC & MC.IncludeAnonymous || !vC.type.isAnonymous || xC(vC)) {
              let gC;
              if (!(wC & MC.IgnoreMounts) && (gC = yC.get(vC)) && !gC.overlay) return new SC(gC.tree, pC, CC, cC);
              let kC = new SC(vC, pC, CC, cC);
              return wC & MC.IncludeAnonymous || !kC.type.isAnonymous ? kC : kC.nextChild(FC < 0 ? vC.children.length - 1 : 0, FC, zC, IC, wC)
            }
          }
          if (wC & MC.IncludeAnonymous || !cC.type.isAnonymous) return null;
          if (CC = cC.index >= 0 ? cC.index + FC : FC < 0 ? -1 : cC._parent._tree.children.length, cC = cC._parent, !cC) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(CC) {
        return this.nextChild(0, 1, CC, 2)
      }
      childBefore(CC) {
        return this.nextChild(this._tree.children.length - 1, -1, CC, -2)
      }
      prop(CC) {
        return this._tree.prop(CC)
      }
      enter(CC, FC) {
        let zC, IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(IC & MC.IgnoreOverlays) && (zC = yC.get(this._tree)) && zC.overlay) {
          let wC = CC - this.from,
            cC = IC & MC.EnterBracketed && zC.bracketed;
          for (let {
              from: CC,
              to: IC
            }
            of zC.overlay)
            if ((FC > 0 || cC ? CC <= wC : CC < wC) && (FC < 0 || cC ? IC >= wC : IC > wC)) return new SC(zC.tree, zC.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, CC, FC, IC)
      }
      nextSignificantParent() {
        let CC = this;
        for (; CC.type.isAnonymous && CC._parent;) CC = CC._parent;
        return CC
      }
      get parent() {
        return this._parent ? this._parent.nextSignificantParent() : null
      }
      get nextSibling() {
        return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
      }
      get prevSibling() {
        return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
      }
      get tree() {
        return this._tree
      }
      toTree() {
        return this._tree
      }
      toString() {
        return this._tree.toString()
      }
    }

    function PC(CC, FC, zC, IC) {
      let wC = CC.cursor(),
        cC = [];
      if (!wC.firstChild()) return cC;
      if (null != zC)
        for (let gC = !1; !gC;)
          if (gC = wC.type.is(zC), !wC.nextSibling()) return cC;
      for (;;) {
        if (null != IC && wC.type.is(IC)) return cC;
        if (wC.type.is(FC) && cC.push(wC.node), !wC.nextSibling()) return null == IC ? cC : []
      }
    }

    function WC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FC.length - 1;
      for (let IC = CC; zC >= 0; IC = IC.parent) {
        if (!IC) return !1;
        if (!IC.type.isAnonymous) {
          if (FC[zC] && FC[zC] != IC.name) return !1;
          zC--
        }
      }
      return !0
    }
    class VC {
      constructor(CC, FC, zC, IC) {
        this.parent = CC, this.buffer = FC, this.index = zC, this.start = IC
      }
    }
    class aC extends UC {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(CC, FC, zC) {
        super(), this.context = CC, this._parent = FC, this.index = zC, this.type = CC.buffer.set.types[CC.buffer.buffer[zC]]
      }
      child(CC, FC, zC) {
        let {
          buffer: IC
        } = this.context, wC = IC.findChild(this.index + 4, IC.buffer[this.index + 3], CC, FC - this.context.start, zC);
        return wC < 0 ? null : new aC(this.context, this, wC)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(CC) {
        return this.child(1, CC, 2)
      }
      childBefore(CC) {
        return this.child(-1, CC, -2)
      }
      prop(CC) {
        return this.type.prop(CC)
      }
      enter(CC, FC) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & MC.ExcludeBuffers) return null;
        let {
          buffer: zC
        } = this.context, IC = zC.findChild(this.index + 4, zC.buffer[this.index + 3], FC > 0 ? 1 : -1, CC - this.context.start, FC);
        return IC < 0 ? null : new aC(this.context, this, IC)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(CC) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + CC, CC, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: CC
        } = this.context, FC = CC.buffer[this.index + 3];
        return FC < (this._parent ? CC.buffer[this._parent.index + 3] : CC.buffer.length) ? new aC(this.context, this._parent, FC) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: CC
        } = this.context, FC = this._parent ? this._parent.index + 4 : 0;
        return this.index == FC ? this.externalSibling(-1) : new aC(this.context, this._parent, CC.findChild(FC, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let CC = [],
          FC = [],
          {
            buffer: zC
          } = this.context,
          IC = this.index + 4,
          wC = zC.buffer[this.index + 3];
        if (wC > IC) {
          let cC = zC.buffer[this.index + 1];
          CC.push(zC.slice(IC, wC, cC)), FC.push(0)
        }
        return new NC(this.type, CC, FC, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function HC(CC) {
      if (!CC.length) return null;
      let FC = 0,
        zC = CC[0];
      for (let cC = 1; cC < CC.length; cC++) {
        let IC = CC[cC];
        (IC.from > zC.from || IC.to < zC.to) && (zC = IC, FC = cC)
      }
      let IC = zC instanceof SC && zC.index < 0 ? null : zC.parent,
        wC = CC.slice();
      return IC ? wC[FC] = IC : wC.splice(FC, 1), new RC(wC, zC)
    }
    class RC {
      constructor(CC, FC) {
        this.heads = CC, this.node = FC
      }
      get next() {
        return HC(this.heads)
      }
    }

    function OC(CC, FC, zC) {
      let IC = CC.resolveInner(FC, zC),
        wC = null;
      for (let cC = IC instanceof SC ? IC : IC.context.parent; cC; cC = cC.parent)
        if (cC.index < 0) {
          let CC = cC.parent;
          (wC || (wC = [IC])).push(CC.resolve(FC, zC)), cC = CC
        } else {
          let CC = yC.get(cC.tree);
          if (CC && CC.overlay && CC.overlay[0].from <= FC && CC.overlay[CC.overlay.length - 1].to >= FC) {
            let gC = new SC(CC.tree, CC.overlay[0].from + cC.from, -1, cC);
            (wC || (wC = [IC])).push(fC(gC, FC, zC, !1))
          }
        } return wC ? HC(wC) : IC
    }
    class bC {
      get name() {
        return this.type.name
      }
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = FC & ~MC.EnterBracketed, CC instanceof SC) this.yieldNode(CC);
        else {
          this._tree = CC.context.parent, this.buffer = CC.context;
          for (let FC = CC._parent; FC; FC = FC._parent) this.stack.unshift(FC.index);
          this.bufferNode = CC, this.yieldBuf(CC.index)
        }
      }
      yieldNode(CC) {
        return !!CC && (this._tree = CC, this.type = CC.type, this.from = CC.from, this.to = CC.to, !0)
      }
      yieldBuf(CC, FC) {
        this.index = CC;
        let {
          start: zC,
          buffer: IC
        } = this.buffer;
        return this.type = FC || IC.set.types[IC.buffer[CC]], this.from = zC + IC.buffer[CC + 1], this.to = zC + IC.buffer[CC + 2], !0
      }
      yield(CC) {
        return !!CC && (CC instanceof SC ? (this.buffer = null, this.yieldNode(CC)) : (this.buffer = CC.context, this.yieldBuf(CC.index, CC.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(CC, FC, zC) {
        if (!this.buffer) return this.yield(this._tree.nextChild(CC < 0 ? this._tree._tree.children.length - 1 : 0, CC, FC, zC, this.mode));
        let {
          buffer: IC
        } = this.buffer, wC = IC.findChild(this.index + 4, IC.buffer[this.index + 3], CC, FC - this.buffer.start, zC);
        return !(wC < 0) && (this.stack.push(this.index), this.yieldBuf(wC))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(CC) {
        return this.enterChild(1, CC, 2)
      }
      childBefore(CC) {
        return this.enterChild(-1, CC, -2)
      }
      enter(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(zC & MC.ExcludeBuffers) && this.enterChild(1, CC, FC) : this.yield(this._tree.enter(CC, FC, zC))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & MC.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let CC = this.mode & MC.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(CC)
      }
      sibling(CC) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + CC, CC, 0, 4, this.mode));
        let {
          buffer: FC
        } = this.buffer, zC = this.stack.length - 1;
        if (CC < 0) {
          let CC = zC < 0 ? 0 : this.stack[zC] + 4;
          if (this.index != CC) return this.yieldBuf(FC.findChild(CC, this.index, -1, 0, 4))
        } else {
          let CC = FC.buffer[this.index + 3];
          if (CC < (zC < 0 ? FC.buffer.length : FC.buffer[this.stack[zC] + 3])) return this.yieldBuf(CC)
        }
        return zC < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + CC, CC, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(CC) {
        let FC, zC, {
          buffer: IC
        } = this;
        if (IC) {
          if (CC > 0) {
            if (this.index < IC.buffer.buffer.length) return !1
          } else
            for (let CC = 0; CC < this.index; CC++)
              if (IC.buffer.buffer[CC + 3] < this.index) return !1;
          ({
            index: FC,
            parent: zC
          } = IC)
        } else({
          index: FC,
          _parent: zC
        } = this._tree);
        for (; zC;
          ({
            index: FC,
            _parent: zC
          } = zC))
          if (FC > -1)
            for (let IC = FC + CC, wC = CC < 0 ? -1 : zC._tree.children.length; IC != wC; IC += CC) {
              let CC = zC._tree.children[IC];
              if (this.mode & MC.IncludeAnonymous || CC instanceof tC || !CC.type.isAnonymous || xC(CC)) return !1
            }
        return !0
      }
      move(CC, FC) {
        if (FC && this.enterChild(CC, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(CC)) return !0;
          if (this.atLastNode(CC) || !this.parent()) return !1
        }
      }
      next() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, CC)
      }
      prev() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, CC)
      }
      moveTo(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (FC < 1 ? this.from >= CC : this.from > CC) || (FC > -1 ? this.to <= CC : this.to < CC)) && this.parent(););
        for (; this.enterChild(1, CC, FC););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let CC = this.bufferNode,
          FC = null,
          zC = 0;
        if (CC && CC.context == this.buffer) CC: for (let IC = this.index, wC = this.stack.length; wC >= 0;) {
          for (let cC = CC; cC; cC = cC._parent)
            if (cC.index == IC) {
              if (IC == this.index) return cC;
              FC = cC, zC = wC + 1;
              break CC
            } IC = this.stack[--wC]
        }
        for (let IC = zC; IC < this.stack.length; IC++) FC = new aC(this.buffer, FC, this.stack[IC]);
        return this.bufferNode = new aC(this.buffer, FC, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(CC, FC) {
        for (let zC = 0;;) {
          let IC = !1;
          if (this.type.isAnonymous || !1 !== CC(this)) {
            if (this.firstChild()) {
              zC++;
              continue
            }
            this.type.isAnonymous || (IC = !0)
          }
          for (;;) {
            if (IC && FC && FC(this), IC = this.type.isAnonymous, !zC) return;
            if (this.nextSibling()) break;
            this.parent(), zC--, IC = !0
          }
        }
      }
      matchContext(CC) {
        if (!this.buffer) return WC(this.node.parent, CC);
        let {
          buffer: FC
        } = this.buffer, {
          types: zC
        } = FC.set;
        for (let IC = CC.length - 1, wC = this.stack.length - 1; IC >= 0; wC--) {
          if (wC < 0) return WC(this._tree, CC, IC);
          let cC = zC[FC.buffer[this.stack[wC]]];
          if (!cC.isAnonymous) {
            if (CC[IC] && CC[IC] != cC.name) return !1;
            IC--
          }
        }
        return !0
      }
    }

    function xC(CC) {
      return CC.children.some((CC => CC instanceof tC || !CC.type.isAnonymous || xC(CC)))
    }

    function ZC(CC) {
      var FC;
      let {
        buffer: zC,
        nodeSet: wC,
        maxBufferLength: cC = IC,
        reused: yC = [],
        minRepeatType: kC = wC.types.length
      } = CC, GC = Array.isArray(zC) ? new iC(zC, zC.length) : zC, vC = wC.types, pC = 0, nC = 0;

      function MC(CC, FC, zC, IC, gC, NC) {
        let {
          id: iC,
          start: VC,
          end: aC,
          size: HC
        } = GC, RC = nC, OC = pC;
        if (HC < 0) {
          if (GC.next(), -1 == HC) {
            let FC = yC[iC];
            return zC.push(FC), void IC.push(VC - CC)
          }
          if (-3 == HC) return void(pC = iC);
          if (-4 == HC) return void(nC = iC);
          throw new RangeError(`Unrecognized record size: ${HC}`)
        }
        let bC, xC, ZC = vC[iC],
          EC = VC - CC;
        if (aC - VC <= cC && (xC = PC(GC.pos - FC, gC))) {
          let FC = new Uint16Array(xC.size - xC.skip),
            zC = GC.pos - xC.size,
            IC = FC.length;
          for (; GC.pos > zC;) IC = WC(xC.start, FC, IC);
          bC = new tC(FC, aC - xC.start, wC), EC = xC.start - CC
        } else {
          let CC = GC.pos - HC;
          GC.next();
          let FC = [],
            zC = [],
            IC = iC >= kC ? iC : -1,
            wC = 0,
            gC = aC;
          for (; GC.pos > CC;) IC >= 0 && GC.id == IC && GC.size >= 0 ? (GC.end <= gC - cC && (UC(FC, zC, VC, wC, GC.end, gC, IC, RC, OC), wC = FC.length, gC = GC.end), GC.next()) : NC > 2500 ? JC(VC, CC, FC, zC) : MC(VC, CC, FC, zC, IC, NC + 1);
          if (IC >= 0 && wC > 0 && wC < FC.length && UC(FC, zC, VC, wC, VC, gC, IC, RC, OC), FC.reverse(), zC.reverse(), IC > -1 && wC > 0) {
            let CC = fC(ZC, OC);
            bC = DC(ZC, FC, zC, 0, FC.length, 0, aC - VC, CC, CC)
          } else bC = SC(ZC, FC, zC, aC - VC, RC - aC, OC)
        }
        zC.push(bC), IC.push(EC)
      }

      function JC(CC, FC, zC, IC) {
        let gC = [],
          yC = 0,
          kC = -1;
        for (; GC.pos > FC;) {
          let {
            id: CC,
            start: FC,
            end: zC,
            size: IC
          } = GC;
          if (IC > 4) GC.next();
          else {
            if (kC > -1 && FC < kC) break;
            kC < 0 && (kC = zC - cC), gC.push(CC, FC, zC), yC++, GC.next()
          }
        }
        if (yC) {
          let FC = new Uint16Array(4 * yC),
            cC = gC[gC.length - 2];
          for (let CC = gC.length - 3, zC = 0; CC >= 0; CC -= 3) FC[zC++] = gC[CC], FC[zC++] = gC[CC + 1] - cC, FC[zC++] = gC[CC + 2] - cC, FC[zC++] = zC;
          zC.push(new tC(FC, gC[2] - cC, wC)), IC.push(cC - CC)
        }
      }

      function fC(CC, FC) {
        return (zC, IC, wC) => {
          let cC, yC, kC = 0,
            GC = zC.length - 1;
          if (GC >= 0 && (cC = zC[GC]) instanceof NC) {
            if (!GC && cC.type == CC && cC.length == wC) return cC;
            (yC = cC.prop(gC.lookAhead)) && (kC = IC[GC] + cC.length + yC)
          }
          return SC(CC, zC, IC, wC, kC, FC)
        }
      }

      function UC(CC, FC, zC, IC, cC, gC, yC, kC, GC) {
        let vC = [],
          pC = [];
        for (; CC.length > IC;) vC.push(CC.pop()), pC.push(FC.pop() + zC - cC);
        CC.push(SC(wC.types[yC], vC, pC, gC - cC, kC - gC, GC)), FC.push(cC - zC)
      }

      function SC(CC, FC, zC, IC, wC, cC, yC) {
        if (cC) {
          let CC = [gC.contextHash, cC];
          yC = yC ? [CC].concat(yC) : [CC]
        }
        if (wC > 25) {
          let CC = [gC.lookAhead, wC];
          yC = yC ? [CC].concat(yC) : [CC]
        }
        return new NC(CC, FC, zC, IC, yC)
      }

      function PC(CC, FC) {
        let zC = GC.fork(),
          IC = 0,
          wC = 0,
          gC = 0,
          yC = zC.end - cC,
          vC = {
            size: 0,
            start: 0,
            skip: 0
          };
        CC: for (let cC = zC.pos - CC; zC.pos > cC;) {
          let CC = zC.size;
          if (zC.id == FC && CC >= 0) {
            vC.size = IC, vC.start = wC, vC.skip = gC, gC += 4, IC += 4, zC.next();
            continue
          }
          let GC = zC.pos - CC;
          if (CC < 0 || GC < cC || zC.start < yC) break;
          let pC = zC.id >= kC ? 4 : 0,
            nC = zC.start;
          for (zC.next(); zC.pos > GC;) {
            if (zC.size < 0) {
              if (-3 != zC.size && -4 != zC.size) break CC;
              pC += 4
            } else zC.id >= kC && (pC += 4);
            zC.next()
          }
          wC = nC, IC += CC, gC += pC
        }
        return (FC < 0 || IC == CC) && (vC.size = IC, vC.start = wC, vC.skip = gC), vC.size > 4 ? vC : void 0
      }

      function WC(CC, FC, zC) {
        let {
          id: IC,
          start: wC,
          end: cC,
          size: gC
        } = GC;
        if (GC.next(), gC >= 0 && IC < kC) {
          let yC = zC;
          if (gC > 4) {
            let IC = GC.pos - (gC - 4);
            for (; GC.pos > IC;) zC = WC(CC, FC, zC)
          }
          FC[--zC] = yC, FC[--zC] = cC - CC, FC[--zC] = wC - CC, FC[--zC] = IC
        } else - 3 == gC ? pC = IC : -4 == gC && (nC = IC);
        return zC
      }
      let VC = [],
        aC = [];
      for (; GC.pos > 0;) MC(CC.start || 0, CC.bufferStart || 0, VC, aC, -1, 0);
      let HC = null !== (FC = CC.length) && void 0 !== FC ? FC : VC.length ? aC[0] + VC[0].length : 0;
      return new NC(vC[CC.topID], VC.reverse(), aC.reverse(), HC)
    }
    const EC = new WeakMap;

    function QC(CC, FC) {
      if (!CC.isAnonymous || FC instanceof tC || FC.type != CC) return 1;
      let zC = EC.get(FC);
      if (null == zC) {
        zC = 1;
        for (let IC of FC.children) {
          if (IC.type != CC || !(IC instanceof NC)) {
            zC = 1;
            break
          }
          zC += QC(CC, IC)
        }
        EC.set(FC, zC)
      }
      return zC
    }

    function DC(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
      let GC = 0;
      for (let MC = IC; MC < wC; MC++) GC += QC(CC, FC[MC]);
      let vC = Math.ceil(1.5 * GC / 8),
        pC = [],
        nC = [];
      return function FC(zC, IC, wC, gC, yC) {
        for (let GC = wC; GC < gC;) {
          let wC = GC,
            MC = IC[GC],
            NC = QC(CC, zC[GC]);
          for (GC++; GC < gC; GC++) {
            let FC = QC(CC, zC[GC]);
            if (NC + FC >= vC) break;
            NC += FC
          }
          if (GC == wC + 1) {
            if (NC > vC) {
              let CC = zC[wC];
              FC(CC.children, CC.positions, 0, CC.children.length, IC[wC] + yC);
              continue
            }
            pC.push(zC[wC])
          } else {
            let FC = IC[GC - 1] + zC[GC - 1].length - MC;
            pC.push(DC(CC, zC, IC, wC, GC, MC, FC, null, kC))
          }
          nC.push(MC + yC - cC)
        }
      }(FC, zC, IC, wC, 0), (yC || kC)(pC, nC, gC)
    }
    class uC {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(CC, FC, zC) {
        let IC = this.map.get(CC);
        IC || this.map.set(CC, IC = new Map), IC.set(FC, zC)
      }
      getBuffer(CC, FC) {
        let zC = this.map.get(CC);
        return zC && zC.get(FC)
      }
      set(CC, FC) {
        CC instanceof aC ? this.setBuffer(CC.context.buffer, CC.index, FC) : CC instanceof SC && this.map.set(CC.tree, FC)
      }
      get(CC) {
        return CC instanceof aC ? this.getBuffer(CC.context.buffer, CC.index) : CC instanceof SC ? this.map.get(CC.tree) : void 0
      }
      cursorSet(CC, FC) {
        CC.buffer ? this.setBuffer(CC.buffer.buffer, CC.index, FC) : this.map.set(CC.tree, FC)
      }
      cursorGet(CC) {
        return CC.buffer ? this.getBuffer(CC.buffer.buffer, CC.index) : this.map.get(CC.tree)
      }
    }
    class qC {
      constructor(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          cC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = CC, this.to = FC, this.tree = zC, this.offset = IC, this.open = (wC ? 1 : 0) | (cC ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          IC = [new qC(0, CC.length, CC, 0, !1, zC)];
        for (let wC of FC) wC.to > CC.length && IC.push(wC);
        return IC
      }
      static applyChanges(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!FC.length) return CC;
        let IC = [],
          wC = 1,
          cC = CC.length ? CC[0] : null;
        for (let gC = 0, yC = 0, kC = 0;; gC++) {
          let GC = gC < FC.length ? FC[gC] : null,
            vC = GC ? GC.fromA : 1e9;
          if (vC - yC >= zC)
            for (; cC && cC.from < vC;) {
              let FC = cC;
              if (yC >= FC.from || vC <= FC.to || kC) {
                let CC = Math.max(FC.from, yC) - kC,
                  zC = Math.min(FC.to, vC) - kC;
                FC = CC >= zC ? null : new qC(CC, zC, FC.tree, FC.offset + kC, gC > 0, !!GC)
              }
              if (FC && IC.push(FC), cC.to > vC) break;
              cC = wC < CC.length ? CC[wC++] : null
            }
          if (!GC) break;
          yC = GC.toA, kC = GC.toA - GC.toB
        }
        return IC
      }
    }
    class dC {
      startParse(CC, FC, zC) {
        return "string" == typeof CC && (CC = new hC(CC)), zC = zC ? zC.length ? zC.map((CC => new cC(CC.from, CC.to))) : [new cC(0, 0)] : [new cC(0, CC.length)], this.createParse(CC, FC || [], zC)
      }
      parse(CC, FC, zC) {
        let IC = this.startParse(CC, FC, zC);
        for (;;) {
          let CC = IC.advance();
          if (CC) return CC
        }
      }
    }
    class hC {
      constructor(CC) {
        this.string = CC
      }
      get length() {
        return this.string.length
      }
      chunk(CC) {
        return this.string.slice(CC)
      }
      get lineChunks() {
        return !1
      }
      read(CC, FC) {
        return this.string.slice(CC, FC)
      }
    }
    new gC({
      perNode: !0
    })
  },
  55388: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => NC,
      f: () => GC,
      h: () => nC,
      j: () => QC
    });
    var IC = zC(55379);
    let wC = 0;
    class cC {
      constructor(CC, FC, zC, IC) {
        this.name = CC, this.set = FC, this.base = zC, this.modified = IC, this.id = wC++
      }
      toString() {
        let {
          name: CC
        } = this;
        for (let FC of this.modified) FC.name && (CC = `${FC.name}(${CC})`);
        return CC
      }
      static define(CC, FC) {
        let zC = "string" == typeof CC ? CC : "?";
        if (CC instanceof cC && (FC = CC), null === FC || void 0 === FC ? void 0 : FC.base) throw new Error("Can not derive from a modified tag");
        let IC = new cC(zC, [], null, []);
        if (IC.set.push(IC), FC)
          for (let wC of FC.set) IC.set.push(wC);
        return IC
      }
      static defineModifier(CC) {
        let FC = new yC(CC);
        return CC => CC.modified.indexOf(FC) > -1 ? CC : yC.get(CC.base || CC, CC.modified.concat(FC).sort(((CC, FC) => CC.id - FC.id)))
      }
    }
    let gC = 0;
    class yC {
      constructor(CC) {
        this.name = CC, this.instances = [], this.id = gC++
      }
      static get(CC, FC) {
        if (!FC.length) return CC;
        let zC = FC[0].instances.find((zC => {
          return zC.base == CC && (IC = FC, wC = zC.modified, IC.length == wC.length && IC.every(((CC, FC) => CC == wC[FC])));
          var IC, wC
        }));
        if (zC) return zC;
        let IC = [],
          wC = new cC(CC.name, IC, CC, FC);
        for (let cC of FC) cC.instances.push(wC);
        let gC = kC(FC);
        for (let cC of CC.set)
          if (!cC.modified.length)
            for (let CC of gC) IC.push(yC.get(cC, CC));
        return wC
      }
    }

    function kC(CC) {
      let FC = [
        []
      ];
      for (let zC = 0; zC < CC.length; zC++)
        for (let IC = 0, wC = FC.length; IC < wC; IC++) FC.push(FC[IC].concat(CC[zC]));
      return FC.sort(((CC, FC) => FC.length - CC.length))
    }

    function GC(CC) {
      let FC = Object.create(null);
      for (let zC in CC) {
        let IC = CC[zC];
        Array.isArray(IC) || (IC = [IC]);
        for (let CC of zC.split(" "))
          if (CC) {
            let zC = [],
              wC = 2,
              cC = CC;
            for (let FC = 0;;) {
              if ("..." == cC && FC > 0 && FC + 3 == CC.length) {
                wC = 1;
                break
              }
              let IC = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(cC);
              if (!IC) throw new RangeError("Invalid path: " + CC);
              if (zC.push("*" == IC[0] ? "" : '"' == IC[0][0] ? JSON.parse(IC[0]) : IC[0]), FC += IC[0].length, FC == CC.length) break;
              let gC = CC[FC++];
              if (FC == CC.length && "!" == gC) {
                wC = 0;
                break
              }
              if ("/" != gC) throw new RangeError("Invalid path: " + CC);
              cC = CC.slice(FC)
            }
            let gC = zC.length - 1,
              yC = zC[gC];
            if (!yC) throw new RangeError("Invalid path: " + CC);
            let kC = new pC(IC, wC, gC > 0 ? zC.slice(0, gC) : null);
            FC[yC] = kC.sort(FC[yC])
          }
      }
      return vC.add(FC)
    }
    const vC = new IC.j({
      combine(CC, FC) {
        let zC, IC, wC;
        for (; CC || FC;) {
          if (!CC || FC && CC.depth >= FC.depth ? (wC = FC, FC = FC.next) : (wC = CC, CC = CC.next), zC && zC.mode == wC.mode && !wC.context && !zC.context) continue;
          let cC = new pC(wC.tags, wC.mode, wC.context);
          zC ? zC.next = cC : IC = cC, zC = cC
        }
        return IC
      }
    });
    class pC {
      constructor(CC, FC, zC, IC) {
        this.tags = CC, this.mode = FC, this.context = zC, this.next = IC
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(CC) {
        return !CC || CC.depth < this.depth ? (this.next = CC, this) : (CC.next = this.sort(CC.next), CC)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function nC(CC, FC) {
      let zC = Object.create(null);
      for (let cC of CC)
        if (Array.isArray(cC.tag))
          for (let CC of cC.tag) zC[CC.id] = cC.class;
        else zC[cC.tag.id] = cC.class;
      let {
        scope: IC,
        all: wC = null
      } = FC || {};
      return {
        style: CC => {
          let FC = wC;
          for (let IC of CC)
            for (let CC of IC.set) {
              let IC = zC[CC.id];
              if (IC) {
                FC = FC ? FC + " " + IC : IC;
                break
              }
            }
          return FC
        },
        scope: IC
      }
    }

    function MC(CC, FC) {
      let zC = null;
      for (let IC of CC) {
        let CC = IC.style(FC);
        CC && (zC = zC ? zC + " " + CC : CC)
      }
      return zC
    }

    function NC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CC.length,
        cC = new iC(IC, Array.isArray(FC) ? FC : [FC], zC);
      cC.highlightRange(CC.cursor(), IC, wC, "", cC.highlighters), cC.flush(wC)
    }
    pC.empty = new pC([], 2, null);
    class iC {
      constructor(CC, FC, zC) {
        this.at = CC, this.highlighters = FC, this.span = zC, this.class = ""
      }
      startSpan(CC, FC) {
        FC != this.class && (this.flush(CC), CC > this.at && (this.at = CC), this.class = FC)
      }
      flush(CC) {
        CC > this.at && this.class && this.span(this.at, CC, this.class)
      }
      highlightRange(CC, FC, zC, wC, cC) {
        let {
          type: gC,
          from: yC,
          to: kC
        } = CC;
        if (yC >= zC || kC <= FC) return;
        gC.isTop && (cC = this.highlighters.filter((CC => !CC.scope || CC.scope(gC))));
        let GC = wC,
          vC = tC(CC) || pC.empty,
          nC = MC(cC, vC.tags);
        if (nC && (GC && (GC += " "), GC += nC, 1 == vC.mode && (wC += (wC ? " " : "") + nC)), this.startSpan(Math.max(FC, yC), GC), vC.opaque) return;
        let NC = CC.tree && CC.tree.prop(IC.j.mounted);
        if (NC && NC.overlay) {
          let IC = CC.node.enter(NC.overlay[0].from + yC, 1),
            gC = this.highlighters.filter((CC => !CC.scope || CC.scope(NC.tree.type))),
            vC = CC.firstChild();
          for (let pC = 0, nC = yC;; pC++) {
            let MC = pC < NC.overlay.length ? NC.overlay[pC] : null,
              iC = MC ? MC.from + yC : kC,
              tC = Math.max(FC, nC),
              JC = Math.min(zC, iC);
            if (tC < JC && vC)
              for (; CC.from < JC && (this.highlightRange(CC, tC, JC, wC, cC), this.startSpan(Math.min(JC, CC.to), GC), !(CC.to >= iC) && CC.nextSibling()););
            if (!MC || iC > zC) break;
            nC = MC.to + yC, nC > FC && (this.highlightRange(IC.cursor(), Math.max(FC, MC.from + yC), Math.min(zC, nC), "", gC), this.startSpan(Math.min(zC, nC), GC))
          }
          vC && CC.parent()
        } else if (CC.firstChild()) {
          NC && (wC = "");
          do {
            if (!(CC.to <= FC)) {
              if (CC.from >= zC) break;
              this.highlightRange(CC, FC, zC, wC, cC), this.startSpan(Math.min(zC, CC.to), GC)
            }
          } while (CC.nextSibling());
          CC.parent()
        }
      }
    }

    function tC(CC) {
      let FC = CC.type.prop(vC);
      for (; FC && FC.context && !CC.matchContext(FC.context);) FC = FC.next;
      return FC || null
    }
    const JC = cC.define,
      fC = JC(),
      UC = JC(),
      SC = JC(UC),
      PC = JC(UC),
      WC = JC(),
      VC = JC(WC),
      aC = JC(WC),
      HC = JC(),
      RC = JC(HC),
      OC = JC(),
      bC = JC(),
      xC = JC(),
      ZC = JC(xC),
      EC = JC(),
      QC = {
        comment: fC,
        lineComment: JC(fC),
        blockComment: JC(fC),
        docComment: JC(fC),
        name: UC,
        variableName: JC(UC),
        typeName: SC,
        tagName: JC(SC),
        propertyName: PC,
        attributeName: JC(PC),
        className: JC(UC),
        labelName: JC(UC),
        namespace: JC(UC),
        macroName: JC(UC),
        literal: WC,
        string: VC,
        docString: JC(VC),
        character: JC(VC),
        attributeValue: JC(VC),
        number: aC,
        integer: JC(aC),
        float: JC(aC),
        bool: JC(WC),
        regexp: JC(WC),
        escape: JC(WC),
        color: JC(WC),
        url: JC(WC),
        keyword: OC,
        self: JC(OC),
        null: JC(OC),
        atom: JC(OC),
        unit: JC(OC),
        modifier: JC(OC),
        operatorKeyword: JC(OC),
        controlKeyword: JC(OC),
        definitionKeyword: JC(OC),
        moduleKeyword: JC(OC),
        operator: bC,
        derefOperator: JC(bC),
        arithmeticOperator: JC(bC),
        logicOperator: JC(bC),
        bitwiseOperator: JC(bC),
        compareOperator: JC(bC),
        updateOperator: JC(bC),
        definitionOperator: JC(bC),
        typeOperator: JC(bC),
        controlOperator: JC(bC),
        punctuation: xC,
        separator: JC(xC),
        bracket: ZC,
        angleBracket: JC(ZC),
        squareBracket: JC(ZC),
        paren: JC(ZC),
        brace: JC(ZC),
        content: HC,
        heading: RC,
        heading1: JC(RC),
        heading2: JC(RC),
        heading3: JC(RC),
        heading4: JC(RC),
        heading5: JC(RC),
        heading6: JC(RC),
        contentSeparator: JC(HC),
        list: JC(HC),
        quote: JC(HC),
        emphasis: JC(HC),
        strong: JC(HC),
        link: JC(HC),
        monospace: JC(HC),
        strikethrough: JC(HC),
        inserted: JC(),
        deleted: JC(),
        changed: JC(),
        invalid: JC(),
        meta: EC,
        documentMeta: JC(EC),
        annotation: JC(EC),
        processingInstruction: JC(EC),
        definition: cC.defineModifier("definition"),
        constant: cC.defineModifier("constant"),
        function: cC.defineModifier("function"),
        standard: cC.defineModifier("standard"),
        local: cC.defineModifier("local"),
        special: cC.defineModifier("special")
      };
    for (let DC in QC) {
      let CC = QC[DC];
      CC instanceof cC && (CC.name = DC)
    }
    nC([{
      tag: QC.link,
      class: "tok-link"
    }, {
      tag: QC.heading,
      class: "tok-heading"
    }, {
      tag: QC.emphasis,
      class: "tok-emphasis"
    }, {
      tag: QC.strong,
      class: "tok-strong"
    }, {
      tag: QC.keyword,
      class: "tok-keyword"
    }, {
      tag: QC.atom,
      class: "tok-atom"
    }, {
      tag: QC.bool,
      class: "tok-bool"
    }, {
      tag: QC.url,
      class: "tok-url"
    }, {
      tag: QC.labelName,
      class: "tok-labelName"
    }, {
      tag: QC.inserted,
      class: "tok-inserted"
    }, {
      tag: QC.deleted,
      class: "tok-deleted"
    }, {
      tag: QC.literal,
      class: "tok-literal"
    }, {
      tag: QC.string,
      class: "tok-string"
    }, {
      tag: QC.number,
      class: "tok-number"
    }, {
      tag: [QC.regexp, QC.escape, QC.special(QC.string)],
      class: "tok-string2"
    }, {
      tag: QC.variableName,
      class: "tok-variableName"
    }, {
      tag: QC.local(QC.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: QC.definition(QC.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: QC.special(QC.variableName),
      class: "tok-variableName2"
    }, {
      tag: QC.definition(QC.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: QC.typeName,
      class: "tok-typeName"
    }, {
      tag: QC.namespace,
      class: "tok-namespace"
    }, {
      tag: QC.className,
      class: "tok-className"
    }, {
      tag: QC.macroName,
      class: "tok-macroName"
    }, {
      tag: QC.propertyName,
      class: "tok-propertyName"
    }, {
      tag: QC.operator,
      class: "tok-operator"
    }, {
      tag: QC.comment,
      class: "tok-comment"
    }, {
      tag: QC.meta,
      class: "tok-meta"
    }, {
      tag: QC.invalid,
      class: "tok-invalid"
    }, {
      tag: QC.punctuation,
      class: "tok-punctuation"
    }])
  },
  55396: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC.m,
      c: () => gC.r,
      d: () => gC.F,
      h: () => gC.G,
      l: () => yC.t,
      n: () => Zz,
      p: () => yC.Y,
      s: () => yC.tb
    });
    var IC = zC(1903),
      wC = zC(1900),
      cC = zC(81),
      gC = zC(55340),
      yC = zC(55349),
      kC = zC(55370),
      GC = zC(55379);

    function vC(CC, FC) {
      return zC => {
        let {
          state: IC,
          dispatch: wC
        } = zC;
        if (IC.readOnly) return !1;
        let cC = CC(FC, IC);
        return !!cC && (wC(IC.update(cC)), !0)
      }
    }
    const pC = vC(UC, 0),
      nC = vC(fC, 0),
      MC = vC(((CC, FC) => fC(CC, FC, JC(FC))), 0);

    function NC(CC, FC) {
      let zC = CC.languageDataAt("commentTokens", FC, 1);
      return zC.length ? zC[0] : {}
    }
    const iC = 50;

    function tC(CC, FC, zC, IC) {
      let wC, cC, {
          open: gC,
          close: yC
        } = FC,
        kC = CC.sliceDoc(zC - iC, zC),
        GC = CC.sliceDoc(IC, IC + iC),
        vC = /\s*$/.exec(kC)[0].length,
        pC = /^\s*/.exec(GC)[0].length,
        nC = kC.length - vC;
      if (kC.slice(nC - gC.length, nC) == gC && GC.slice(pC, pC + yC.length) == yC) return {
        open: {
          pos: zC - vC,
          margin: vC && 1
        },
        close: {
          pos: IC + pC,
          margin: pC && 1
        }
      };
      IC - zC <= 2 * iC ? wC = cC = CC.sliceDoc(zC, IC) : (wC = CC.sliceDoc(zC, zC + iC), cC = CC.sliceDoc(IC - iC, IC));
      let MC = /^\s*/.exec(wC)[0].length,
        NC = /\s*$/.exec(cC)[0].length,
        tC = cC.length - NC - yC.length;
      return wC.slice(MC, MC + gC.length) == gC && cC.slice(tC, tC + yC.length) == yC ? {
        open: {
          pos: zC + MC + gC.length,
          margin: /\s/.test(wC.charAt(MC + gC.length)) ? 1 : 0
        },
        close: {
          pos: IC - NC - yC.length,
          margin: /\s/.test(cC.charAt(tC - 1)) ? 1 : 0
        }
      } : null
    }

    function JC(CC) {
      let FC = [];
      for (let zC of CC.selection.Tn) {
        let IC = CC.doc.lineAt(zC.from),
          wC = zC.to <= IC.to ? IC : CC.doc.lineAt(zC.to);
        wC.from > IC.from && wC.from == zC.to && (wC = zC.to == IC.to + 1 ? IC : CC.doc.lineAt(zC.to - 1));
        let cC = FC.length - 1;
        cC >= 0 && FC[cC].to > IC.from ? FC[cC].to = wC.to : FC.push({
          from: IC.from + /^\s*/.exec(IC.text)[0].length,
          to: wC.to
        })
      }
      return FC
    }

    function fC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FC.selection.Tn,
        IC = zC.map((CC => NC(FC, CC.from).block));
      if (!IC.every((CC => CC))) return null;
      let wC = zC.map(((CC, zC) => tC(FC, IC[zC], CC.from, CC.to)));
      if (2 != CC && !wC.every((CC => CC))) return {
        changes: FC.changes(zC.map(((CC, FC) => wC[FC] ? [] : [{
          from: CC.from,
          insert: IC[FC].open + " "
        }, {
          from: CC.to,
          insert: " " + IC[FC].close
        }])))
      };
      if (1 != CC && wC.some((CC => CC))) {
        let CC = [];
        for (let FC, zC = 0; zC < wC.length; zC++)
          if (FC = wC[zC]) {
            let wC = IC[zC],
              {
                open: cC,
                close: gC
              } = FC;
            CC.push({
              from: cC.pos - wC.open.length,
              to: cC.pos + cC.margin
            }, {
              from: gC.pos - gC.margin,
              to: gC.pos + wC.close.length
            })
          } return {
          changes: CC
        }
      }
      return null
    }

    function UC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FC.selection.Tn,
        IC = [],
        wC = -1;
      CC: for (let {
          from: cC,
          to: gC
        }
        of zC) {
        let CC, zC = IC.length,
          yC = 1e9;
        for (let kC = cC; kC <= gC;) {
          let zC = FC.doc.lineAt(kC);
          if (void 0 == CC && (CC = NC(FC, zC.from).line, !CC)) continue CC;
          if (zC.from > wC && (cC == gC || gC > zC.from)) {
            wC = zC.from;
            let FC = /^\s*/.exec(zC.text)[0].length,
              cC = FC == zC.length,
              gC = zC.text.slice(FC, FC + CC.length) == CC ? FC : -1;
            FC < zC.text.length && FC < yC && (yC = FC), IC.push({
              line: zC,
              comment: gC,
              token: CC,
              indent: FC,
              empty: cC,
              single: !1
            })
          }
          kC = zC.to + 1
        }
        if (yC < 1e9)
          for (let FC = zC; FC < IC.length; FC++) IC[FC].indent < IC[FC].line.text.length && (IC[FC].indent = yC);
        IC.length == zC + 1 && (IC[zC].single = !0)
      }
      if (2 != CC && IC.some((CC => CC.comment < 0 && (!CC.empty || CC.single)))) {
        let CC = [];
        for (let {
            line: FC,
            token: wC,
            indent: cC,
            empty: gC,
            single: yC
          }
          of IC) !yC && gC || CC.push({
          from: FC.from + cC,
          insert: wC + " "
        });
        let zC = FC.changes(CC);
        return {
          changes: zC,
          selection: FC.selection.map(zC, 1)
        }
      }
      if (1 != CC && IC.some((CC => CC.comment >= 0))) {
        let CC = [];
        for (let {
            line: FC,
            comment: zC,
            token: wC
          }
          of IC)
          if (zC >= 0) {
            let IC = FC.from + zC,
              cC = IC + wC.length;
            " " == FC.text[cC - FC.from] && cC++, CC.push({
              from: IC,
              to: cC
            })
          } return {
          changes: CC
        }
      }
      return null
    }
    const SC = gC.d.define(),
      PC = gC.d.define(),
      WC = gC.l.define(),
      VC = gC.l.define({
        combine: CC => (0, gC.V)(CC, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (CC, FC) => FC
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (CC, FC) => (zC, IC) => CC(zC, IC) || FC(zC, IC)
        })
      }),
      aC = gC.G.define({
        create: () => LC.empty,
        update(CC, FC) {
          let zC = FC.state.facet(VC),
            IC = FC.annotation(SC);
          if (IC) {
            let wC = EC.fromTransaction(FC, IC.selection),
              cC = IC.side,
              gC = 0 == cC ? CC.undone : CC.done;
            return gC = wC ? QC(gC, gC.length, zC.minDepth, wC) : hC(gC, FC.startState.selection), new LC(0 == cC ? IC.rest : gC, 0 == cC ? gC : IC.rest)
          }
          let wC = FC.annotation(PC);
          if ("full" != wC && "before" != wC || (CC = CC.isolate()), !1 === FC.annotation(gC.N.addToHistory)) return FC.changes.empty ? CC : CC.addMapping(FC.changes.desc);
          let cC = EC.fromTransaction(FC),
            yC = FC.annotation(gC.N.time),
            kC = FC.annotation(gC.N.userEvent);
          return cC ? CC = CC.addChanges(cC, yC, kC, zC, FC) : FC.selection && (CC = CC.addSelection(FC.startState.selection, yC, kC, zC.newGroupDelay)), "full" != wC && "after" != wC || (CC = CC.isolate()), CC
        },
        toJSON: CC => ({
          done: CC.done.map((CC => CC.toJSON())),
          undone: CC.undone.map((CC => CC.toJSON()))
        }),
        fromJSON: CC => new LC(CC.done.map(EC.fromJSON), CC.undone.map(EC.fromJSON))
      });

    function HC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [aC, VC.of(CC), yC.m.domEventHandlers({
        beforeinput(CC, FC) {
          let zC = "historyUndo" == CC.inputType ? OC : "historyRedo" == CC.inputType ? bC : null;
          return !!zC && (CC.preventDefault(), zC(FC))
        }
      })]
    }

    function RC(CC, FC) {
      return function(zC) {
        let {
          state: IC,
          dispatch: wC
        } = zC;
        if (!FC && IC.readOnly) return !1;
        let cC = IC.field(aC, !1);
        if (!cC) return !1;
        let gC = cC.pop(CC, IC, FC);
        return !!gC && (wC(gC), !0)
      }
    }
    const OC = RC(0, !1),
      bC = RC(1, !1),
      xC = RC(0, !0),
      ZC = RC(1, !0);
    class EC {
      constructor(CC, FC, zC, IC, wC) {
        this.changes = CC, this.effects = FC, this.mapped = zC, this.startSelection = IC, this.selectionsAfter = wC
      }
      setSelAfter(CC) {
        return new EC(this.changes, this.effects, this.mapped, this.startSelection, CC)
      }
      toJSON() {
        var CC, FC, zC;
        return {
          changes: null === (CC = this.changes) || void 0 === CC ? void 0 : CC.toJSON(),
          mapped: null === (FC = this.mapped) || void 0 === FC ? void 0 : FC.toJSON(),
          startSelection: null === (zC = this.startSelection) || void 0 === zC ? void 0 : zC.toJSON(),
          selectionsAfter: this.selectionsAfter.map((CC => CC.toJSON()))
        }
      }
      static fromJSON(CC) {
        return new EC(CC.changes && gC.ChangeSet.fromJSON(CC.changes), [], CC.mapped && gC.e.fromJSON(CC.mapped), CC.startSelection && gC.j.fromJSON(CC.startSelection), CC.selectionsAfter.map(gC.j.fromJSON))
      }
      static fromTransaction(CC, FC) {
        let zC = qC;
        for (let IC of CC.startState.facet(WC)) {
          let FC = IC(CC);
          FC.length && (zC = zC.concat(FC))
        }
        return !zC.length && CC.changes.empty ? null : new EC(CC.changes.invert(CC.startState.doc), zC, void 0, FC || CC.startState.selection, qC)
      }
      static selection(CC) {
        return new EC(void 0, qC, void 0, void 0, CC)
      }
    }

    function QC(CC, FC, zC, IC) {
      let wC = FC + 1 > zC + 20 ? FC - zC - 1 : 0,
        cC = CC.slice(wC, FC);
      return cC.push(IC), cC
    }

    function DC(CC, FC) {
      let zC = [],
        IC = !1;
      return CC.iterChangedRanges(((CC, FC) => zC.push(CC, FC))), FC.iterChangedRanges(((CC, FC, wC, cC) => {
        for (let gC = 0; gC < zC.length;) {
          let CC = zC[gC++],
            FC = zC[gC++];
          cC >= CC && wC <= FC && (IC = !0)
        }
      })), IC
    }

    function uC(CC, FC) {
      return CC.length ? FC.length ? CC.concat(FC) : CC : FC
    }
    const qC = [],
      dC = 200;

    function hC(CC, FC) {
      if (CC.length) {
        let zC = CC[CC.length - 1],
          IC = zC.selectionsAfter.slice(Math.max(0, zC.selectionsAfter.length - dC));
        return IC.length && IC[IC.length - 1].eq(FC) ? CC : (IC.push(FC), QC(CC, CC.length - 1, 1e9, zC.setSelAfter(IC)))
      }
      return [EC.selection([FC])]
    }

    function TC(CC) {
      let FC = CC[CC.length - 1],
        zC = CC.slice();
      return zC[CC.length - 1] = FC.setSelAfter(FC.selectionsAfter.slice(0, FC.selectionsAfter.length - 1)), zC
    }

    function BC(CC, FC) {
      if (!CC.length) return CC;
      let zC = CC.length,
        IC = qC;
      for (; zC;) {
        let wC = XC(CC[zC - 1], FC, IC);
        if (wC.changes && !wC.changes.empty || wC.effects.length) {
          let FC = CC.slice(0, zC);
          return FC[zC - 1] = wC, FC
        }
        FC = wC.mapped, zC--, IC = wC.selectionsAfter
      }
      return IC.length ? [EC.selection(IC)] : qC
    }

    function XC(CC, FC, zC) {
      let IC = uC(CC.selectionsAfter.length ? CC.selectionsAfter.map((CC => CC.map(FC))) : qC, zC);
      if (!CC.changes) return EC.selection(IC);
      let wC = CC.changes.map(FC),
        cC = FC.mapDesc(CC.changes, !0),
        yC = CC.mapped ? CC.mapped.composeDesc(cC) : cC;
      return new EC(wC, gC.F.mapEffects(CC.effects, FC), yC, CC.startSelection.map(cC), IC)
    }
    const mC = /^(input\.type|delete)($|\.)/;
    class LC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = CC, this.undone = FC, this.prevTime = zC, this.prevUserEvent = IC
      }
      isolate() {
        return this.prevTime ? new LC(this.done, this.undone) : this
      }
      addChanges(CC, FC, zC, IC, wC) {
        let cC = this.done,
          yC = cC[cC.length - 1];
        return cC = yC && yC.changes && !yC.changes.empty && CC.changes && (!zC || mC.test(zC)) && (!yC.selectionsAfter.length && FC - this.prevTime < IC.newGroupDelay && IC.joinToEvent(wC, DC(yC.changes, CC.changes)) || "input.type.compose" == zC) ? QC(cC, cC.length - 1, IC.minDepth, new EC(CC.changes.compose(yC.changes), uC(gC.F.mapEffects(CC.effects, yC.changes), yC.effects), yC.mapped, yC.startSelection, qC)) : QC(cC, cC.length, IC.minDepth, CC), new LC(cC, qC, FC, zC)
      }
      addSelection(CC, FC, zC, IC) {
        let wC = this.done.length ? this.done[this.done.length - 1].selectionsAfter : qC;
        return wC.length > 0 && FC - this.prevTime < IC && zC == this.prevUserEvent && zC && /^select($|\.)/.test(zC) && (cC = wC[wC.length - 1], gC = CC, cC.Tn.length == gC.Tn.length && 0 === cC.Tn.filter(((CC, FC) => CC.empty != gC.Tn[FC].empty)).length) ? this : new LC(hC(this.done, CC), this.undone, FC, zC);
        var cC, gC
      }
      addMapping(CC) {
        return new LC(BC(this.done, CC), BC(this.undone, CC), this.prevTime, this.prevUserEvent)
      }
      pop(CC, FC, zC) {
        let IC = 0 == CC ? this.done : this.undone;
        if (0 == IC.length) return null;
        let wC = IC[IC.length - 1],
          cC = wC.selectionsAfter[0] || (wC.startSelection ? wC.startSelection.map(wC.changes.invertedDesc, 1) : FC.selection);
        if (zC && wC.selectionsAfter.length) return FC.update({
          selection: wC.selectionsAfter[wC.selectionsAfter.length - 1],
          annotations: SC.of({
            side: CC,
            rest: TC(IC),
            selection: cC
          }),
          userEvent: 0 == CC ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (wC.changes) {
          let zC = 1 == IC.length ? qC : IC.slice(0, IC.length - 1);
          return wC.mapped && (zC = BC(zC, wC.mapped)), FC.update({
            changes: wC.changes,
            selection: wC.startSelection,
            effects: wC.effects,
            annotations: SC.of({
              side: CC,
              rest: zC,
              selection: cC
            }),
            filter: !1,
            userEvent: 0 == CC ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    LC.empty = new LC(qC, qC);
    const lC = [{
      key: "Mod-z",
      run: OC,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: bC,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: bC,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: xC,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: ZC,
      preventDefault: !0
    }];

    function eC(CC, FC) {
      return gC.j.create(CC.Tn.map(FC), CC.mainIndex)
    }

    function sC(CC, FC) {
      return CC.update({
        selection: FC,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function jC(CC, FC) {
      let {
        state: zC,
        dispatch: IC
      } = CC, wC = eC(zC.selection, FC);
      return !wC.eq(zC.selection, !0) && (IC(sC(zC, wC)), !0)
    }

    function KC(CC, FC) {
      return gC.j.cursor(FC ? CC.to : CC.from)
    }

    function YC(CC, FC) {
      return jC(CC, (zC => zC.empty ? CC.moveByChar(zC, FC) : KC(zC, FC)))
    }

    function rC(CC) {
      return CC.textDirectionAt(CC.state.selection.main.head) == yC.i.LTR
    }
    const AC = CC => YC(CC, !rC(CC)),
      oC = CC => YC(CC, rC(CC));

    function CF(CC, FC) {
      return jC(CC, (zC => zC.empty ? CC.moveByGroup(zC, FC) : KC(zC, FC)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function FF(CC, FC, zC) {
      if (FC.type.prop(zC)) return !0;
      let IC = FC.to - FC.from;
      return IC && (IC > 2 || /[^\s,.;:]/.test(CC.sliceDoc(FC.from, FC.to))) || FC.firstChild
    }

    function zF(CC, FC, zC) {
      let IC, wC, cC = (0, kC.pb)(CC).resolveInner(FC.head),
        yC = zC ? GC.j.closedBy : GC.j.openedBy;
      for (let gC = FC.head;;) {
        let FC = zC ? cC.childAfter(gC) : cC.childBefore(gC);
        if (!FC) break;
        FF(CC, FC, yC) ? cC = FC : gC = zC ? FC.to : FC.from
      }
      return wC = cC.type.prop(yC) && (IC = zC ? (0, kC.db)(CC, cC.from, 1) : (0, kC.db)(CC, cC.to, -1)) && IC.matched ? zC ? IC.end.to : IC.end.from : zC ? cC.to : cC.from, gC.j.cursor(wC, zC ? -1 : 1)
    }

    function IF(CC, FC) {
      return jC(CC, (zC => {
        if (!zC.empty) return KC(zC, FC);
        let IC = CC.moveVertically(zC, FC);
        return IC.head != zC.head ? IC : CC.moveToLineBoundary(zC, FC)
      }))
    }
    const wF = CC => IF(CC, !1),
      cF = CC => IF(CC, !0);

    function gF(CC) {
      let FC, zC = CC.scrollDOM.clientHeight < CC.scrollDOM.scrollHeight - 2,
        IC = 0,
        wC = 0;
      if (zC) {
        for (let FC of CC.state.facet(yC.m.scrollMargins)) {
          let zC = FC(CC);
          (null === zC || void 0 === zC ? void 0 : zC.top) && (IC = Math.max(null === zC || void 0 === zC ? void 0 : zC.top, IC)), (null === zC || void 0 === zC ? void 0 : zC.bottom) && (wC = Math.max(null === zC || void 0 === zC ? void 0 : zC.bottom, wC))
        }
        FC = CC.scrollDOM.clientHeight - IC - wC
      } else FC = (CC.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: IC,
        marginBottom: wC,
        selfScroll: zC,
        height: Math.max(CC.defaultLineHeight, FC - 5)
      }
    }

    function yF(CC, FC) {
      let zC, IC = gF(CC),
        {
          state: wC
        } = CC,
        cC = eC(wC.selection, (zC => zC.empty ? CC.moveVertically(zC, FC, IC.height) : KC(zC, FC)));
      if (cC.eq(wC.selection)) return !1;
      if (IC.selfScroll) {
        let FC = CC.coordsAtPos(wC.selection.main.head),
          gC = CC.scrollDOM.getBoundingClientRect(),
          kC = gC.top + IC.marginTop,
          GC = gC.bottom - IC.marginBottom;
        FC && FC.top > kC && FC.bottom < GC && (zC = yC.m.scrollIntoView(cC.main.head, {
          y: "start",
          yMargin: FC.top - kC
        }))
      }
      return CC.dispatch(sC(wC, cC), {
        effects: zC
      }), !0
    }
    const kF = CC => yF(CC, !1),
      GF = CC => yF(CC, !0);

    function vF(CC, FC, zC) {
      let IC = CC.lineBlockAt(FC.head),
        wC = CC.moveToLineBoundary(FC, zC);
      if (wC.head == FC.head && wC.head != (zC ? IC.to : IC.from) && (wC = CC.moveToLineBoundary(FC, zC, !1)), !zC && wC.head == IC.from && IC.length) {
        let zC = /^\s*/.exec(CC.state.sliceDoc(IC.from, Math.min(IC.from + 100, IC.to)))[0].length;
        zC && FC.head != IC.from + zC && (wC = gC.j.cursor(IC.from + zC))
      }
      return wC
    }

    function pF(CC, FC, zC) {
      let IC = !1,
        wC = eC(CC.selection, (FC => {
          let wC = (0, kC.db)(CC, FC.head, -1) || (0, kC.db)(CC, FC.head, 1) || FC.head > 0 && (0, kC.db)(CC, FC.head - 1, 1) || FC.head < CC.doc.length && (0, kC.db)(CC, FC.head + 1, -1);
          if (!wC || !wC.end) return FC;
          IC = !0;
          let cC = wC.start.from == FC.head ? wC.end.to : wC.end.from;
          return zC ? gC.j.range(FC.anchor, cC) : gC.j.cursor(cC)
        }));
      return !!IC && (FC(sC(CC, wC)), !0)
    }

    function nF(CC, FC) {
      let zC = eC(CC.state.selection, (CC => {
        let zC = FC(CC);
        return gC.j.range(CC.anchor, zC.head, zC.goalColumn, zC.bidiLevel || void 0, zC.assoc)
      }));
      return !zC.eq(CC.state.selection) && (CC.dispatch(sC(CC.state, zC)), !0)
    }

    function MF(CC, FC) {
      return nF(CC, (zC => CC.moveByChar(zC, FC)))
    }
    const NF = CC => MF(CC, !rC(CC)),
      iF = CC => MF(CC, rC(CC));

    function tF(CC, FC) {
      return nF(CC, (zC => CC.moveByGroup(zC, FC)))
    }

    function JF(CC, FC) {
      return nF(CC, (zC => CC.moveVertically(zC, FC)))
    }
    const fF = CC => JF(CC, !1),
      UF = CC => JF(CC, !0);

    function SF(CC, FC) {
      return nF(CC, (zC => CC.moveVertically(zC, FC, gF(CC).height)))
    }
    const PF = CC => SF(CC, !1),
      WF = CC => SF(CC, !0),
      VF = CC => {
        let {
          state: FC,
          dispatch: zC
        } = CC;
        return zC(sC(FC, {
          anchor: 0
        })), !0
      },
      aF = CC => {
        let {
          state: FC,
          dispatch: zC
        } = CC;
        return zC(sC(FC, {
          anchor: FC.doc.length
        })), !0
      },
      HF = CC => {
        let {
          state: FC,
          dispatch: zC
        } = CC;
        return zC(sC(FC, {
          anchor: FC.selection.main.anchor,
          head: 0
        })), !0
      },
      RF = CC => {
        let {
          state: FC,
          dispatch: zC
        } = CC;
        return zC(sC(FC, {
          anchor: FC.selection.main.anchor,
          head: FC.doc.length
        })), !0
      };

    function OF(CC, FC) {
      let {
        state: zC
      } = CC, IC = zC.selection, wC = zC.selection.Tn.slice();
      for (let cC of zC.selection.Tn) {
        let IC = zC.doc.lineAt(cC.head);
        if (FC ? IC.to < CC.state.doc.length : IC.from > 0)
          for (let zC = cC;;) {
            let cC = CC.moveVertically(zC, FC);
            if (cC.head < IC.from || cC.head > IC.to) {
              wC.some((CC => CC.head == cC.head)) || wC.push(cC);
              break
            }
            if (cC.head == zC.head) break;
            zC = cC
          }
      }
      return wC.length != IC.Tn.length && (CC.dispatch(sC(zC, gC.j.create(wC, wC.length - 1))), !0)
    }

    function bF(CC, FC) {
      if (CC.state.readOnly) return !1;
      let zC = "delete.selection",
        {
          state: IC
        } = CC,
        wC = IC.changeByRange((IC => {
          let {
            from: wC,
            to: cC
          } = IC;
          if (wC == cC) {
            let gC = FC(IC);
            gC < wC ? (zC = "delete.backward", gC = xF(CC, gC, !1)) : gC > wC && (zC = "delete.forward", gC = xF(CC, gC, !0)), wC = Math.min(wC, gC), cC = Math.max(cC, gC)
          } else wC = xF(CC, wC, !1), cC = xF(CC, cC, !0);
          return wC == cC ? {
            range: IC
          } : {
            changes: {
              from: wC,
              to: cC
            },
            range: gC.j.cursor(wC, wC < IC.head ? -1 : 1)
          }
        }));
      return !wC.changes.empty && (CC.dispatch(IC.update(wC, {
        scrollIntoView: !0,
        userEvent: zC,
        effects: "delete.selection" == zC ? yC.m.announce.of(IC.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function xF(CC, FC, zC) {
      if (CC instanceof yC.m)
        for (let IC of CC.state.facet(yC.m.atomicRanges).map((FC => FC(CC)))) IC.between(FC, FC, ((CC, IC) => {
          CC < FC && IC > FC && (FC = zC ? IC : CC)
        }));
      return FC
    }
    const ZF = (CC, FC, zC) => bF(CC, (IC => {
        let wC, cC, yC = IC.from,
          {
            state: GC
          } = CC,
          vC = GC.doc.lineAt(yC);
        if (zC && !FC && yC > vC.from && yC < vC.from + 200 && !/[^ \t]/.test(wC = vC.text.slice(0, yC - vC.from))) {
          if ("\t" == wC[wC.length - 1]) return yC - 1;
          let CC = (0, gC.Z)(wC, GC.tabSize) % (0, kC.S)(GC) || (0, kC.S)(GC);
          for (let FC = 0; FC < CC && " " == wC[wC.length - 1 - FC]; FC++) yC--;
          cC = yC
        } else cC = (0, gC.bb)(vC.text, yC - vC.from, FC, FC) + vC.from, cC == yC && vC.number != (FC ? GC.doc.lines : 1) ? cC += FC ? 1 : -1 : !FC && /[\ufe00-\ufe0f]/.test(vC.text.slice(cC - vC.from, yC - vC.from)) && (cC = (0, gC.bb)(vC.text, cC - vC.from, !1, !1) + vC.from);
        return cC
      })),
      EF = CC => ZF(CC, !1, !0),
      QF = CC => ZF(CC, !0, !1),
      DF = (CC, FC) => bF(CC, (zC => {
        let IC = zC.head,
          {
            state: wC
          } = CC,
          cC = wC.doc.lineAt(IC),
          yC = wC.charCategorizer(IC);
        for (let CC = null;;) {
          if (IC == (FC ? cC.to : cC.from)) {
            IC == zC.head && cC.number != (FC ? wC.doc.lines : 1) && (IC += FC ? 1 : -1);
            break
          }
          let kC = (0, gC.bb)(cC.text, IC - cC.from, FC) + cC.from,
            GC = cC.text.slice(Math.min(IC, kC) - cC.from, Math.max(IC, kC) - cC.from),
            vC = yC(GC);
          if (null != CC && vC != CC) break;
          " " == GC && IC == zC.head || (CC = vC), IC = kC
        }
        return IC
      })),
      uF = CC => DF(CC, !1);

    function qF(CC) {
      let FC = [],
        zC = -1;
      for (let IC of CC.selection.Tn) {
        let wC = CC.doc.lineAt(IC.from),
          cC = CC.doc.lineAt(IC.to);
        if (IC.empty || IC.to != cC.from || (cC = CC.doc.lineAt(IC.to - 1)), zC >= wC.number) {
          let CC = FC[FC.length - 1];
          CC.to = cC.to, CC.Tn.push(IC)
        } else FC.push({
          from: wC.from,
          to: cC.to,
          Tn: [IC]
        });
        zC = cC.number + 1
      }
      return FC
    }

    function dF(CC, FC, zC) {
      if (CC.readOnly) return !1;
      let IC = [],
        wC = [];
      for (let cC of qF(CC)) {
        if (zC ? cC.to == CC.doc.length : 0 == cC.from) continue;
        let FC = CC.doc.lineAt(zC ? cC.to + 1 : cC.from - 1),
          yC = FC.length + 1;
        if (zC) {
          IC.push({
            from: cC.to,
            to: FC.to
          }, {
            from: cC.from,
            insert: FC.text + CC.lineBreak
          });
          for (let FC of cC.Tn) wC.push(gC.j.range(Math.min(CC.doc.length, FC.anchor + yC), Math.min(CC.doc.length, FC.head + yC)))
        } else {
          IC.push({
            from: FC.from,
            to: cC.from
          }, {
            from: cC.to,
            insert: CC.lineBreak + FC.text
          });
          for (let CC of cC.Tn) wC.push(gC.j.range(CC.anchor - yC, CC.head - yC))
        }
      }
      return !!IC.length && (FC(CC.update({
        changes: IC,
        scrollIntoView: !0,
        selection: gC.j.create(wC, CC.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function hF(CC, FC, zC) {
      if (CC.readOnly) return !1;
      let IC = [];
      for (let cC of qF(CC)) zC ? IC.push({
        from: cC.from,
        insert: CC.doc.slice(cC.from, cC.to) + CC.lineBreak
      }) : IC.push({
        from: cC.to,
        insert: CC.lineBreak + CC.doc.slice(cC.from, cC.to)
      });
      let wC = CC.changes(IC);
      return FC(CC.update({
        changes: wC,
        selection: CC.selection.map(wC, zC ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }

    function TF(CC, FC) {
      if (/\(\)|\[\]|\{\}/.test(CC.sliceDoc(FC - 1, FC + 1))) return {
        from: FC,
        to: FC
      };
      let zC, IC = (0, kC.pb)(CC).resolveInner(FC),
        wC = IC.childBefore(FC),
        cC = IC.childAfter(FC);
      return wC && cC && wC.to <= FC && cC.from >= FC && (zC = wC.type.prop(GC.j.closedBy)) && zC.indexOf(cC.name) > -1 && CC.doc.lineAt(wC.to).from == CC.doc.lineAt(cC.from).from && !/\S/.test(CC.sliceDoc(wC.to, cC.from)) ? {
        from: wC.to,
        to: cC.from
      } : null
    }
    const BF = XF(!1);

    function XF(CC) {
      return FC => {
        let {
          state: zC,
          dispatch: IC
        } = FC;
        if (zC.readOnly) return !1;
        let wC = zC.changeByRange((FC => {
          let {
            from: IC,
            to: wC
          } = FC, cC = zC.doc.lineAt(IC), yC = !CC && IC == wC && TF(zC, IC);
          CC && (IC = wC = (wC <= cC.to ? cC : zC.doc.lineAt(wC)).to);
          let GC = new kC.c(zC, {
              simulateBreak: IC,
              simulateDoubleBreak: !!yC
            }),
            vC = (0, kC.T)(GC, IC);
          for (null == vC && (vC = (0, gC.Z)(/^\s*/.exec(zC.doc.lineAt(IC).text)[0], zC.tabSize)); wC < cC.to && /\s/.test(cC.text[wC - cC.from]);) wC++;
          yC ? ({
            from: IC,
            to: wC
          } = yC) : IC > cC.from && IC < cC.from + 100 && !/\S/.test(cC.text.slice(0, IC)) && (IC = cC.from);
          let pC = ["", (0, kC.Y)(zC, vC)];
          return yC && pC.push((0, kC.Y)(zC, GC.lineIndent(cC.from, -1))), {
            changes: {
              from: IC,
              to: wC,
              insert: gC.K.of(pC)
            },
            range: gC.j.cursor(IC + 1 + pC[1].length)
          }
        }));
        return IC(zC.update(wC, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function mF(CC, FC) {
      let zC = -1;
      return CC.changeByRange((IC => {
        let wC = [];
        for (let gC = IC.from; gC <= IC.to;) {
          let cC = CC.doc.lineAt(gC);
          cC.number > zC && (IC.empty || IC.to > cC.from) && (FC(cC, wC, IC), zC = cC.number), gC = cC.to + 1
        }
        let cC = CC.changes(wC);
        return {
          changes: wC,
          range: gC.j.range(cC.mapPos(IC.anchor, 1), cC.mapPos(IC.head, 1))
        }
      }))
    }
    const LF = CC => {
        let {
          state: FC,
          dispatch: zC
        } = CC;
        return !FC.readOnly && (zC(FC.update(mF(FC, ((CC, zC) => {
          zC.push({
            from: CC.from,
            insert: FC.facet(kC.ab)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      lF = CC => {
        let {
          state: FC,
          dispatch: zC
        } = CC;
        return !FC.readOnly && (zC(FC.update(mF(FC, ((CC, zC) => {
          let IC = /^\s*/.exec(CC.text)[0];
          if (!IC) return;
          let wC = (0, gC.Z)(IC, FC.tabSize),
            cC = 0,
            yC = (0, kC.Y)(FC, Math.max(0, wC - (0, kC.S)(FC)));
          for (; cC < IC.length && cC < yC.length && IC.charCodeAt(cC) == yC.charCodeAt(cC);) cC++;
          zC.push({
            from: CC.from + cC,
            to: CC.from + IC.length,
            insert: yC.slice(cC)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      eF = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: CC => jC(CC, (FC => zF(CC.state, FC, !rC(CC)))),
        shift: CC => nF(CC, (FC => zF(CC.state, FC, !rC(CC))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: CC => jC(CC, (FC => zF(CC.state, FC, rC(CC)))),
        shift: CC => nF(CC, (FC => zF(CC.state, FC, rC(CC))))
      }, {
        key: "Alt-ArrowUp",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC;
          return dF(FC, zC, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC;
          return hF(FC, zC, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC;
          return dF(FC, zC, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC;
          return hF(FC, zC, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: CC => OF(CC, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: CC => OF(CC, !0)
      }, {
        key: "Escape",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC, IC = FC.selection, wC = null;
          return IC.Tn.length > 1 ? wC = gC.j.create([IC.main]) : IC.main.empty || (wC = gC.j.create([gC.j.cursor(IC.main.head)])), !!wC && (zC(sC(FC, wC)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: XF(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC, IC = qF(FC).map((CC => {
            let {
              from: zC,
              to: IC
            } = CC;
            return gC.j.range(zC, Math.min(IC + 1, FC.doc.length))
          }));
          return zC(FC.update({
            selection: gC.j.create(IC),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC, IC = eC(FC.selection, (CC => {
            let zC = (0, kC.pb)(FC),
              IC = zC.resolveStack(CC.from, 1);
            if (CC.empty) {
              let FC = zC.resolveStack(CC.from, -1);
              FC.node.from >= IC.node.from && FC.node.to <= IC.node.to && (IC = FC)
            }
            for (let FC = IC; FC; FC = FC.next) {
              let {
                node: zC
              } = FC;
              if ((zC.from < CC.from && zC.to >= CC.to || zC.to > CC.to && zC.from <= CC.from) && FC.next) return gC.j.range(zC.to, zC.from)
            }
            return CC
          }));
          return !IC.eq(FC.selection) && (zC(sC(FC, IC)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: lF
      }, {
        key: "Mod-]",
        run: LF
      }, {
        key: "Mod-Alt-\\",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC;
          if (FC.readOnly) return !1;
          let IC = Object.create(null),
            wC = new kC.c(FC, {
              overrideIndentation: CC => {
                let FC = IC[CC];
                return null == FC ? -1 : FC
              }
            }),
            cC = mF(FC, ((CC, zC, cC) => {
              let gC = (0, kC.T)(wC, CC.from);
              if (null == gC) return;
              /\S/.test(CC.text) || (gC = 0);
              let yC = /^\s*/.exec(CC.text)[0],
                GC = (0, kC.Y)(FC, gC);
              (yC != GC || cC.from < CC.from + yC.length) && (IC[CC.from] = gC, zC.push({
                from: CC.from,
                to: CC.from + yC.length,
                insert: GC
              }))
            }));
          return cC.changes.empty || zC(FC.update(cC, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: CC => {
          if (CC.state.readOnly) return !1;
          let {
            state: FC
          } = CC, zC = FC.changes(qF(FC).map((CC => {
            let {
              from: zC,
              to: IC
            } = CC;
            return zC > 0 ? zC-- : IC < FC.doc.length && IC++, {
              from: zC,
              to: IC
            }
          }))), IC = eC(FC.selection, (FC => {
            let zC;
            if (CC.lineWrapping) {
              let IC = CC.lineBlockAt(FC.head),
                wC = CC.coordsAtPos(FC.head, FC.assoc || 1);
              wC && (zC = IC.bottom + CC.documentTop - wC.bottom + CC.defaultLineHeight / 2)
            }
            return CC.moveVertically(FC, !0, zC)
          })).map(zC);
          return CC.dispatch({
            changes: zC,
            selection: IC,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC;
          return pF(FC, zC, !1)
        }
      }, {
        key: "Mod-/",
        run: CC => {
          let {
            state: FC
          } = CC, zC = FC.doc.lineAt(FC.selection.main.from), IC = NC(CC.state, zC.from);
          return IC.line ? pC(CC) : !!IC.block && MC(CC)
        }
      }, {
        key: "Alt-A",
        run: nC
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: CC => (CC.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: AC,
        shift: NF,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: CC => CF(CC, !rC(CC)),
        shift: CC => tF(CC, !rC(CC)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: CC => jC(CC, (FC => vF(CC, FC, !rC(CC)))),
        shift: CC => nF(CC, (FC => vF(CC, FC, !rC(CC)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: oC,
        shift: iF,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: CC => CF(CC, rC(CC)),
        shift: CC => tF(CC, rC(CC)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: CC => jC(CC, (FC => vF(CC, FC, rC(CC)))),
        shift: CC => nF(CC, (FC => vF(CC, FC, rC(CC)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: wF,
        shift: fF,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: VF,
        shift: HF
      }, {
        mac: "Ctrl-ArrowUp",
        run: kF,
        shift: PF
      }, {
        key: "ArrowDown",
        run: cF,
        shift: UF,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: aF,
        shift: RF
      }, {
        mac: "Ctrl-ArrowDown",
        run: GF,
        shift: WF
      }, {
        key: "PageUp",
        run: kF,
        shift: PF
      }, {
        key: "PageDown",
        run: GF,
        shift: WF
      }, {
        key: "Home",
        run: CC => jC(CC, (FC => vF(CC, FC, !1))),
        shift: CC => nF(CC, (FC => vF(CC, FC, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: VF,
        shift: HF
      }, {
        key: "End",
        run: CC => jC(CC, (FC => vF(CC, FC, !0))),
        shift: CC => nF(CC, (FC => vF(CC, FC, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: aF,
        shift: RF
      }, {
        key: "Enter",
        run: BF,
        shift: BF
      }, {
        key: "Mod-a",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC;
          return zC(FC.update({
            selection: {
              anchor: 0,
              head: FC.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: EF,
        shift: EF,
        preventDefault: !0
      }, {
        key: "Delete",
        run: QF,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: uF,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: CC => DF(CC, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: CC => bF(CC, (FC => {
          let zC = CC.moveToLineBoundary(FC, !1).head;
          return FC.head > zC ? zC : Math.max(0, FC.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: CC => bF(CC, (FC => {
          let zC = CC.moveToLineBoundary(FC, !0).head;
          return FC.head < zC ? zC : Math.min(CC.state.doc.length, FC.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: AC,
        shift: NF,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: oC,
        shift: iF
      }, {
        key: "Ctrl-p",
        run: wF,
        shift: fF
      }, {
        key: "Ctrl-n",
        run: cF,
        shift: UF
      }, {
        key: "Ctrl-a",
        run: CC => jC(CC, (FC => gC.j.cursor(CC.lineBlockAt(FC.head).from, 1))),
        shift: CC => nF(CC, (FC => gC.j.cursor(CC.lineBlockAt(FC.head).from)))
      }, {
        key: "Ctrl-e",
        run: CC => jC(CC, (FC => gC.j.cursor(CC.lineBlockAt(FC.head).to, -1))),
        shift: CC => nF(CC, (FC => gC.j.cursor(CC.lineBlockAt(FC.head).to)))
      }, {
        key: "Ctrl-d",
        run: QF
      }, {
        key: "Ctrl-h",
        run: EF
      }, {
        key: "Ctrl-k",
        run: CC => bF(CC, (FC => {
          let zC = CC.lineBlockAt(FC.head).to;
          return FC.head < zC ? zC : Math.min(CC.state.doc.length, FC.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: uF
      }, {
        key: "Ctrl-o",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC;
          if (FC.readOnly) return !1;
          let IC = FC.changeByRange((CC => ({
            changes: {
              from: CC.from,
              to: CC.to,
              insert: gC.K.of(["", ""])
            },
            range: gC.j.cursor(CC.from)
          })));
          return zC(FC.update(IC, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: CC => {
          let {
            state: FC,
            dispatch: zC
          } = CC;
          if (FC.readOnly) return !1;
          let IC = FC.changeByRange((CC => {
            if (!CC.empty || 0 == CC.from || CC.from == FC.doc.length) return {
              range: CC
            };
            let zC = CC.from,
              IC = FC.doc.lineAt(zC),
              wC = zC == IC.from ? zC - 1 : (0, gC.bb)(IC.text, zC - IC.from, !1) + IC.from,
              cC = zC == IC.to ? zC + 1 : (0, gC.bb)(IC.text, zC - IC.from, !0) + IC.from;
            return {
              changes: {
                from: wC,
                to: cC,
                insert: FC.doc.slice(zC, cC).append(FC.doc.slice(wC, zC))
              },
              range: gC.j.cursor(cC)
            }
          }));
          return !IC.changes.empty && (zC(FC.update(IC, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: GF
      }].map((CC => ({
        mac: CC.key,
        run: CC.run,
        shift: CC.shift
      }))))),
      sF = {
        key: "Tab",
        run: LF,
        shift: lF
      };
    var jF = zC(55400),
      KF = zC(55335),
      YF = zC(55407),
      rF = function(CC) {
        void 0 === CC && (CC = {});
        var {
          crosshairCursor: FC = !1
        } = CC, zC = [];
        !1 !== CC.closeBracketsKeymap && (zC = zC.concat(KF.e)), !1 !== CC.defaultKeymap && (zC = zC.concat(eF)), !1 !== CC.searchKeymap && (zC = zC.concat(jF.j)), !1 !== CC.historyKeymap && (zC = zC.concat(lC)), !1 !== CC.foldKeymap && (zC = zC.concat(kC.J)), !1 !== CC.completionKeymap && (zC = zC.concat(KF.i)), !1 !== CC.lintKeymap && (zC = zC.concat(YF.e));
        var IC = [];
        return !1 !== CC.lineNumbers && IC.push((0, yC.bb)()), !1 !== CC.highlightActiveLineGutter && IC.push((0, yC.O)()), !1 !== CC.highlightSpecialChars && IC.push((0, yC.U)()), !1 !== CC.history && IC.push(HC()), !1 !== CC.foldGutter && IC.push((0, kC.B)()), !1 !== CC.drawSelection && IC.push((0, yC.A)()), !1 !== CC.dropCursor && IC.push((0, yC.E)()), !1 !== CC.allowMultipleSelections && IC.push(gC.k.allowMultipleSelections.of(!0)), !1 !== CC.indentOnInput && IC.push((0, kC.X)()), !1 !== CC.syntaxHighlighting && IC.push((0, kC.jb)(kC.p, {
          fallback: !0
        })), !1 !== CC.bracketMatching && IC.push((0, kC.k)()), !1 !== CC.closeBrackets && IC.push((0, KF.f)()), !1 !== CC.autocompletion && IC.push((0, KF.b)()), !1 !== CC.rectangularSelection && IC.push((0, yC.hb)()), !1 !== FC && IC.push((0, yC.z)()), !1 !== CC.highlightActiveLine && IC.push((0, yC.R)()), !1 !== CC.highlightSelectionMatches && IC.push((0, jF.g)()), CC.tabSize && "number" === typeof CC.tabSize && IC.push(kC.ab.of(" ".repeat(CC.tabSize))), IC.concat([yC.ab.of(zC.flat())]).filter(Boolean)
      },
      AF = zC(55388);
    const oF = "#e5c07b",
      Cz = "#e06c75",
      Fz = "#56b6c2",
      zz = "#ffffff",
      Iz = "#abb2bf",
      wz = "#7d8799",
      cz = "#61afef",
      gz = "#98c379",
      yz = "#d19a66",
      kz = "#c678dd",
      Gz = "#21252b",
      vz = "#2c313a",
      pz = "#282c34",
      nz = "#353a42",
      Mz = "#3E4451",
      Nz = "#528bff",
      iz = yC.m.theme({
        "&": {
          color: Iz,
          backgroundColor: pz
        },
        ".cm-content": {
          caretColor: Nz
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Nz
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: Mz
        },
        ".cm-panels": {
          backgroundColor: Gz,
          color: Iz
        },
        ".cm-panels.cm-panels-top": {
          borderBottom: "2px solid black"
        },
        ".cm-panels.cm-panels-bottom": {
          borderTop: "2px solid black"
        },
        ".cm-searchMatch": {
          backgroundColor: "#72a1ff59",
          outline: "1px solid #457dff"
        },
        ".cm-searchMatch.cm-searchMatch-selected": {
          backgroundColor: "#6199ff2f"
        },
        ".cm-activeLine": {
          backgroundColor: "#6699ff0b"
        },
        ".cm-selectionMatch": {
          backgroundColor: "#aafe661a"
        },
        "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bad0f847"
        },
        ".cm-gutters": {
          backgroundColor: pz,
          color: wz,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: vz
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: nz
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: nz,
          borderBottomColor: nz
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: vz,
            color: Iz
          }
        }
      }, {
        dark: !0
      }),
      tz = kC.b.define([{
        tag: AF.j.keyword,
        color: kz
      }, {
        tag: [AF.j.name, AF.j.deleted, AF.j.character, AF.j.propertyName, AF.j.macroName],
        color: Cz
      }, {
        tag: [AF.j.function(AF.j.variableName), AF.j.labelName],
        color: cz
      }, {
        tag: [AF.j.color, AF.j.constant(AF.j.name), AF.j.standard(AF.j.name)],
        color: yz
      }, {
        tag: [AF.j.definition(AF.j.name), AF.j.separator],
        color: Iz
      }, {
        tag: [AF.j.typeName, AF.j.className, AF.j.number, AF.j.changed, AF.j.annotation, AF.j.modifier, AF.j.self, AF.j.namespace],
        color: oF
      }, {
        tag: [AF.j.operator, AF.j.operatorKeyword, AF.j.url, AF.j.escape, AF.j.regexp, AF.j.link, AF.j.special(AF.j.string)],
        color: Fz
      }, {
        tag: [AF.j.meta, AF.j.comment],
        color: wz
      }, {
        tag: AF.j.strong,
        fontWeight: "bold"
      }, {
        tag: AF.j.emphasis,
        fontStyle: "italic"
      }, {
        tag: AF.j.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: AF.j.link,
        color: wz,
        textDecoration: "underline"
      }, {
        tag: AF.j.heading,
        fontWeight: "bold",
        color: Cz
      }, {
        tag: [AF.j.atom, AF.j.bool, AF.j.special(AF.j.variableName)],
        color: yz
      }, {
        tag: [AF.j.processingInstruction, AF.j.string, AF.j.inserted],
        color: gz
      }, {
        tag: AF.j.invalid,
        color: zz
      }]),
      Jz = [iz, (0, kC.jb)(tz)];
    var fz = yC.m.theme({
        "&": {
          backgroundColor: "#fff"
        }
      }, {
        dark: !1
      }),
      Uz = function(CC) {
        void 0 === CC && (CC = {});
        var {
          indentWithTab: FC = !0,
          editable: zC = !0,
          readOnly: IC = !1,
          theme: wC = "light",
          placeholder: cC = "",
          basicSetup: kC = !0
        } = CC, GC = [];
        switch (FC && GC.unshift(yC.ab.of([sF])), kC && ("boolean" === typeof kC ? GC.unshift(rF()) : GC.unshift(rF(kC))), cC && GC.unshift((0, yC.fb)(cC)), wC) {
          case "light":
            GC.push(fz);
            break;
          case "dark":
            GC.push(Jz);
            break;
          case "none":
            break;
          default:
            GC.push(wC)
        }
        return !1 === zC && GC.push(yC.m.editable.of(!1)), IC && GC.push(gC.k.readOnly.of(!0)), [...GC]
      },
      Sz = CC => ({
        line: CC.state.doc.lineAt(CC.state.selection.main.from),
        lineCount: CC.state.doc.lines,
        lineBreak: CC.state.lineBreak,
        length: CC.state.doc.length,
        readOnly: CC.state.readOnly,
        tabSize: CC.state.tabSize,
        selection: CC.state.selection,
        selectionAsSingle: CC.state.selection.asSingle().main,
        Tn: CC.state.selection.Tn,
        selectionCode: CC.state.sliceDoc(CC.state.selection.main.from, CC.state.selection.main.to),
        selections: CC.state.selection.Tn.map((FC => CC.state.sliceDoc(FC.from, FC.to))),
        selectedText: CC.state.selection.Tn.some((CC => !CC.empty))
      });
    class Pz {
      constructor(CC, FC) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = FC, this.timeoutMS = FC, this.callbacks.push(CC)
      }
      tn() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var CC = this.callbacks.slice();
          this.callbacks.length = 0, CC.forEach((CC => {
            try {
              CC()
            } catch (FC) {
              console.error("TimeoutLatch callback error:", FC)
            }
          }))
        }
      }
      cancel() {
        this.isCancelled = !0, this.callbacks.length = 0
      }
      reset() {
        this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
      }
      get isDone() {
        return this.isCancelled || this.isTimeExhausted
      }
    }
    class Wz {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(CC) {
        this.latches.add(CC), this.start()
      }
      remove(CC) {
        this.latches.delete(CC), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((CC => {
            CC.tn(), CC.isDone && this.remove(CC)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var Vz = null,
      az = gC.d.define(),
      Hz = [];

    function Rz(CC) {
      var {
        value: FC,
        selection: zC,
        onChange: IC,
        onStatistics: wC,
        onCreateEditor: kC,
        onUpdate: GC,
        extensions: vC = Hz,
        autoFocus: pC,
        theme: nC = "light",
        height: MC = null,
        minHeight: NC = null,
        maxHeight: iC = null,
        width: tC = null,
        minWidth: JC = null,
        maxWidth: fC = null,
        placeholder: UC = "",
        editable: SC = !0,
        readOnly: PC = !1,
        indentWithTab: WC = !0,
        basicSetup: VC = !0,
        root: aC,
        initialState: HC
      } = CC, [RC, OC] = (0, cC.useState)(), [bC, xC] = (0, cC.useState)(), [ZC, EC] = (0, cC.useState)(), QC = (0, cC.useState)((() => ({
        current: null
      })))[0], DC = (0, cC.useState)((() => ({
        current: null
      })))[0], uC = yC.m.theme({
        "&": {
          height: MC,
          minHeight: NC,
          maxHeight: iC,
          width: tC,
          minWidth: JC,
          maxWidth: fC
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), qC = [yC.m.updateListener.of((CC => {
        if (CC.docChanged && "function" === typeof IC && !CC.transactions.some((CC => CC.annotation(az)))) {
          QC.current ? QC.current.reset() : (QC.current = new Pz((() => {
            if (DC.current) {
              var CC = DC.current;
              DC.current = null, CC()
            }
            QC.current = null
          }), 200), ("undefined" === typeof window ? new Wz : (Vz || (Vz = new Wz), Vz)).add(QC.current));
          var FC = CC.state.doc.toString();
          IC(FC, CC)
        }
        wC && wC(Sz(CC))
      })), uC, ...Uz({
        theme: nC,
        editable: SC,
        readOnly: PC,
        placeholder: UC,
        indentWithTab: WC,
        basicSetup: VC
      })];
      return GC && "function" === typeof GC && qC.push(yC.m.updateListener.of(GC)), qC = qC.concat(vC), (0, cC.useLayoutEffect)((() => {
        if (RC && !ZC) {
          var CC = {
              doc: FC,
              selection: zC,
              extensions: qC
            },
            IC = HC ? gC.k.fromJSON(HC.json, CC, HC.fields) : gC.k.create(CC);
          if (EC(IC), !bC) {
            var wC = new yC.m({
              state: IC,
              parent: RC,
              root: aC
            });
            xC(wC), kC && kC(wC, IC)
          }
        }
        return () => {
          bC && (EC(void 0), xC(void 0))
        }
      }), [RC, ZC]), (0, cC.useEffect)((() => {
        CC.container && OC(CC.container)
      }), [CC.container]), (0, cC.useEffect)((() => () => {
        bC && (bC.destroy(), xC(void 0)), QC.current && (QC.current.cancel(), QC.current = null)
      }), [bC]), (0, cC.useEffect)((() => {
        pC && bC && bC.focus()
      }), [pC, bC]), (0, cC.useEffect)((() => {
        bC && bC.dispatch({
          effects: gC.F.reconfigure.of(qC)
        })
      }), [nC, vC, MC, NC, iC, tC, JC, fC, UC, SC, PC, WC, VC, IC, GC]), (0, cC.useEffect)((() => {
        if (void 0 !== FC) {
          var CC = bC ? bC.state.doc.toString() : "";
          if (bC && FC !== CC) {
            var zC = () => {
              bC && FC !== bC.state.doc.toString() && bC.dispatch({
                changes: {
                  from: 0,
                  to: bC.state.doc.toString().length,
                  insert: FC || ""
                },
                annotations: [az.of(!0)]
              })
            };
            QC.current && !QC.current.isDone ? DC.current = zC : zC()
          }
        }
      }), [FC, bC]), {
        state: ZC,
        setState: EC,
        view: bC,
        setView: xC,
        container: RC,
        setContainer: OC
      }
    }
    var Oz = zC(1449),
      bz = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      xz = (0, cC.forwardRef)(((CC, FC) => {
        var {
          className: zC,
          value: gC = "",
          selection: yC,
          extensions: kC = [],
          onChange: GC,
          onStatistics: vC,
          onCreateEditor: pC,
          onUpdate: nC,
          autoFocus: MC,
          theme: NC = "light",
          height: iC,
          minHeight: tC,
          maxHeight: JC,
          width: fC,
          minWidth: UC,
          maxWidth: SC,
          basicSetup: PC,
          placeholder: WC,
          indentWithTab: VC,
          editable: aC,
          readOnly: HC,
          root: RC,
          initialState: OC
        } = CC, bC = (0, wC.e)(CC, bz), xC = (0, cC.useRef)(null), {
          state: ZC,
          view: EC,
          container: QC,
          setContainer: DC
        } = Rz({
          root: RC,
          value: gC,
          autoFocus: MC,
          theme: NC,
          height: iC,
          minHeight: tC,
          maxHeight: JC,
          width: fC,
          minWidth: UC,
          maxWidth: SC,
          basicSetup: PC,
          placeholder: WC,
          indentWithTab: VC,
          editable: aC,
          readOnly: HC,
          selection: yC,
          onChange: GC,
          onStatistics: vC,
          onCreateEditor: pC,
          onUpdate: nC,
          extensions: kC,
          initialState: OC
        });
        (0, cC.useImperativeHandle)(FC, (() => ({
          editor: xC.current,
          state: ZC,
          view: EC
        })), [xC, QC, ZC, EC]);
        var uC = (0, cC.useCallback)((CC => {
          xC.current = CC, DC(CC)
        }), [DC]);
        if ("string" !== typeof gC) throw new Error("value must be typeof string but got " + typeof gC);
        var qC = "string" === typeof NC ? "cm-theme-" + NC : "cm-theme";
        return (0, Oz.jsx)("div", (0, IC.b)({
          ref: uC,
          className: qC + (zC ? " " + zC : "")
        }, bC))
      }));
    xz.displayName = "CodeMirror";
    const Zz = xz
  },
  55365: (CC, FC, zC) => {
    function IC() {
      var CC = arguments[0];
      "string" == typeof CC && (CC = document.createElement(CC));
      var FC = 1,
        zC = arguments[1];
      if (zC && "object" == typeof zC && null == zC.nodeType && !Array.isArray(zC)) {
        for (var IC in zC)
          if (Object.prototype.hasOwnProperty.call(zC, IC)) {
            var cC = zC[IC];
            "string" == typeof cC ? CC.setAttribute(IC, cC) : null != cC && (CC[IC] = cC)
          } FC++
      }
      for (; FC < arguments.length; FC++) wC(CC, arguments[FC]);
      return CC
    }

    function wC(CC, FC) {
      if ("string" == typeof FC) CC.appendChild(document.createTextNode(FC));
      else if (null == FC);
      else if (null != FC.nodeType) CC.appendChild(FC);
      else {
        if (!Array.isArray(FC)) throw new RangeError("Unsupported child node: " + FC);
        for (var zC = 0; zC < FC.length; zC++) wC(CC, FC[zC])
      }
    }
    zC.d(FC, {
      d: () => IC
    })
  },
  55356: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    const IC = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      wC = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      cC = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class gC {
      constructor(CC, FC) {
        this.rules = [];
        let {
          finish: zC
        } = FC || {};

        function IC(CC) {
          return /^@/.test(CC) ? [CC] : CC.split(/,\s*/)
        }

        function wC(CC, FC, cC, gC) {
          let yC = [],
            kC = /^@(\w+)\b/.exec(CC[0]),
            GC = kC && "keyframes" == kC[1];
          if (kC && null == FC) return cC.push(CC[0] + ";");
          for (let zC in FC) {
            let gC = FC[zC];
            if (/&/.test(zC)) wC(zC.split(/,\s*/).map((FC => CC.map((CC => FC.replace(/&/, CC))))).reduce(((CC, FC) => CC.concat(FC))), gC, cC);
            else if (gC && "object" == typeof gC) {
              if (!kC) throw new RangeError("The value of a property (" + zC + ") should be a primitive value.");
              wC(IC(zC), gC, yC, GC)
            } else null != gC && yC.push(zC.replace(/_.*/, "").replace(/[A-Z]/g, (CC => "-" + CC.toLowerCase())) + ": " + gC + ";")
          }(yC.length || GC) && cC.push((!zC || kC || gC ? CC : CC.map(zC)).join(", ") + " {" + yC.join(" ") + "}")
        }
        for (let cC in CC) wC(IC(cC), CC[cC], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let CC = cC[IC] || 1;
        return cC[IC] = CC + 1, "\u037c" + CC.toString(36)
      }
      static mount(CC, FC, zC) {
        let IC = CC[wC],
          cC = zC && zC.nonce;
        IC ? cC && IC.setNonce(cC) : IC = new kC(CC, cC), IC.mount(Array.isArray(FC) ? FC : [FC], CC)
      }
    }
    let yC = new Map;
    class kC {
      constructor(CC, FC) {
        let zC = CC.ownerDocument || CC,
          IC = zC.defaultView;
        if (!CC.head && CC.adoptedStyleSheets && IC.CSSStyleSheet) {
          let FC = yC.get(zC);
          if (FC) return CC[wC] = FC;
          this.sheet = new IC.CSSStyleSheet, yC.set(zC, this)
        } else this.styleTag = zC.createElement("style"), FC && this.styleTag.setAttribute("nonce", FC);
        this.modules = [], CC[wC] = this
      }
      mount(CC, FC) {
        let zC = this.sheet,
          IC = 0,
          wC = 0;
        for (let cC = 0; cC < CC.length; cC++) {
          let FC = CC[cC],
            gC = this.modules.indexOf(FC);
          if (gC < wC && gC > -1 && (this.modules.splice(gC, 1), wC--, gC = -1), -1 == gC) {
            if (this.modules.splice(wC++, 0, FC), zC)
              for (let CC = 0; CC < FC.rules.length; CC++) zC.insertRule(FC.rules[CC], IC++)
          } else {
            for (; wC < gC;) IC += this.modules[wC++].rules.length;
            IC += FC.rules.length, wC++
          }
        }
        if (zC) FC.adoptedStyleSheets.indexOf(this.sheet) < 0 && (FC.adoptedStyleSheets = [this.sheet, ...FC.adoptedStyleSheets]);
        else {
          let CC = "";
          for (let FC = 0; FC < this.modules.length; FC++) CC += this.modules[FC].getRules() + "\n";
          this.styleTag.textContent = CC;
          let zC = FC.head || FC;
          this.styleTag.parentNode != zC && zC.insertBefore(this.styleTag, zC.firstChild)
        }
      }
      setNonce(CC) {
        this.styleTag && this.styleTag.getAttribute("nonce") != CC && this.styleTag.setAttribute("nonce", CC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);