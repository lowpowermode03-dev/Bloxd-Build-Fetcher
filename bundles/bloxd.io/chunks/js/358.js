export const id = 358;
export const ids = [358];
export const modules = {
  54676: (II, LI, eI) => {
    eI.d(LI, {
      c: () => OL,
      f: () => mL,
      g: () => hL,
      h: () => fI,
      j: () => ML,
      l: () => GI,
      n: () => TL
    });
    var AI = eI(54678),
      XI = eI(54685),
      aI = eI(54700);
    class KI {
      constructor(II, LI, eI, AI) {
        this.state = II, this.pos = LI, this.explicit = eI, this.view = AI, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(II) {
        let LI = (0, aI.Bb)(this.state).resolveInner(this.pos, -1);
        for (; LI && II.indexOf(LI.name) < 0;) LI = LI.parent;
        return LI ? {
          from: LI.from,
          to: this.pos,
          text: this.state.sliceDoc(LI.from, this.pos),
          type: LI.type
        } : null
      }
      matchBefore(II) {
        let LI = this.state.doc.lineAt(this.pos),
          eI = Math.max(LI.from, this.pos - 250),
          AI = LI.text.slice(eI - LI.from, this.pos - LI.from),
          XI = AI.search(TI(II, !1));
        return XI < 0 ? null : {
          from: eI + XI,
          to: this.pos,
          text: AI.slice(XI)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(II, LI, eI) {
        "abort" == II && this.abortListeners && (this.abortListeners.push(LI), eI && eI.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function SI(II) {
      let LI = Object.keys(II).join(""),
        eI = /\w/.test(LI);
      return eI && (LI = LI.replace(/\w/g, "")), `[${eI?"\\w":""}${LI.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function fI(II) {
      let LI = II.map((II => "string" == typeof II ? {
          label: II
        } : II)),
        [eI, AI] = LI.every((II => /^\w+$/.test(II.label))) ? [/\w*$/, /\w+$/] : function(II) {
          let LI = Object.create(null),
            eI = Object.create(null);
          for (let {
              label: XI
            }
            of II) {
            LI[XI[0]] = !0;
            for (let II = 1; II < XI.length; II++) eI[XI[II]] = !0
          }
          let AI = SI(LI) + SI(eI) + "*$";
          return [new RegExp("^" + AI), new RegExp(AI)]
        }(LI);
      return II => {
        let XI = II.matchBefore(AI);
        return XI || II.explicit ? {
          from: XI ? XI.from : II.pos,
          options: LI,
          validFor: eI
        } : null
      }
    }

    function GI(II, LI) {
      return eI => {
        for (let LI = (0, aI.Bb)(eI.state).resolveInner(eI.pos, -1); LI; LI = LI.parent) {
          if (II.indexOf(LI.name) > -1) return null;
          if (LI.type.isTop) break
        }
        return LI(eI)
      }
    }
    class uI {
      constructor(II, LI, eI, AI) {
        this.completion = II, this.source = LI, this.match = eI, this.score = AI
      }
    }

    function yI(II) {
      return II.selection.main.from
    }

    function TI(II, LI) {
      var eI;
      let {
        source: AI
      } = II, XI = LI && "^" != AI[0], aI = "$" != AI[AI.length - 1];
      return XI || aI ? new RegExp(`${XI?"^":""}(?:${AI})${aI?"$":""}`, null !== (eI = II.flags) && void 0 !== eI ? eI : II.ignoreCase ? "i" : "") : II
    }
    const HI = AI.c.define();

    function vI(II, LI, eI, XI) {
      let {
        main: aI
      } = II.selection, KI = eI - aI.from, SI = XI - aI.from;
      return {
        ...II.changeByRange((fI => {
          if (fI != aI && eI != XI && II.sliceDoc(fI.from + KI, fI.from + SI) != II.sliceDoc(eI, XI)) return {
            range: fI
          };
          let GI = II.toText(LI);
          return {
            changes: {
              from: fI.from + KI,
              to: XI == aI.from ? fI.to : fI.from + SI,
              insert: GI
            },
            range: AI.m.cursor(fI.from + KI + GI.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const cI = new WeakMap;

    function JI(II) {
      if (!Array.isArray(II)) return II;
      let LI = cI.get(II);
      return LI || cI.set(II, LI = fI(II)), LI
    }
    const BI = AI.F.define(),
      hI = AI.F.define();
    class pI {
      constructor(II) {
        this.pattern = II, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let LI = 0; LI < II.length;) {
          let eI = (0, AI.O)(II, LI),
            XI = (0, AI.R)(eI);
          this.chars.push(eI);
          let aI = II.slice(LI, LI + XI),
            KI = aI.toUpperCase();
          this.folded.push((0, AI.O)(KI == aI ? aI.toLowerCase() : KI, 0)), LI += XI
        }
        this.astral = II.length != this.chars.length
      }
      ret(II, LI) {
        return this.score = II, this.matched = LI, this
      }
      match(II) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (II.length < this.pattern.length) return null;
        let {
          chars: LI,
          folded: eI,
          any: XI,
          precise: aI,
          byWord: KI
        } = this;
        if (1 == LI.length) {
          let XI = (0, AI.O)(II, 0),
            aI = (0, AI.R)(XI),
            KI = aI == II.length ? 0 : -100;
          if (XI == LI[0]);
          else {
            if (XI != eI[0]) return null;
            KI += -200
          }
          return this.ret(KI, [0, aI])
        }
        let SI = II.indexOf(this.pattern);
        if (0 == SI) return this.ret(II.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let fI = LI.length,
          GI = 0;
        if (SI < 0) {
          for (let aI = 0, KI = Math.min(II.length, 200); aI < KI && GI < fI;) {
            let KI = (0, AI.O)(II, aI);
            KI != LI[GI] && KI != eI[GI] || (XI[GI++] = aI), aI += (0, AI.R)(KI)
          }
          if (GI < fI) return null
        }
        let uI = 0,
          yI = 0,
          TI = !1,
          HI = 0,
          vI = -1,
          cI = -1,
          JI = /[a-z]/.test(II),
          BI = !0;
        for (let hI = 0, pI = Math.min(II.length, 200), zI = 0; hI < pI && yI < fI;) {
          let XI = (0, AI.O)(II, hI);
          SI < 0 && (uI < fI && XI == LI[uI] && (aI[uI++] = hI), HI < fI && (XI == LI[HI] || XI == eI[HI] ? (0 == HI && (vI = hI), cI = hI + 1, HI++) : HI = 0));
          let GI, pI = XI < 255 ? XI >= 48 && XI <= 57 || XI >= 97 && XI <= 122 ? 2 : XI >= 65 && XI <= 90 ? 1 : 0 : (GI = (0, AI.ab)(XI)) != GI.toLowerCase() ? 1 : GI != GI.toUpperCase() ? 2 : 0;
          (!hI || 1 == pI && JI || 0 == zI && 0 != pI) && (LI[yI] == XI || eI[yI] == XI && (TI = !0) ? KI[yI++] = hI : KI.length && (BI = !1)), zI = pI, hI += (0, AI.R)(XI)
        }
        return yI == fI && 0 == KI[0] && BI ? this.result((TI ? -200 : 0) - 100, KI, II) : HI == fI && 0 == vI ? this.ret(-200 - II.length + (cI == II.length ? 0 : -100), [0, cI]) : SI > -1 ? this.ret(-700 - II.length, [SI, SI + this.pattern.length]) : HI == fI ? this.ret(-900 - II.length, [vI, cI]) : yI == fI ? this.result((TI ? -200 : 0) - 100 - 700 + (BI ? 0 : -1100), KI, II) : 2 == LI.length ? null : this.result((XI[0] ? -700 : 0) - 200 - 1100, XI, II)
      }
      result(II, LI, eI) {
        let XI = [],
          aI = 0;
        for (let KI of LI) {
          let II = KI + (this.astral ? (0, AI.R)((0, AI.O)(eI, KI)) : 1);
          aI && XI[aI - 1] == KI ? XI[aI - 1] = II : (XI[aI++] = KI, XI[aI++] = II)
        }
        return this.ret(II - eI.length, XI)
      }
    }
    class zI {
      constructor(II) {
        this.pattern = II, this.matched = [], this.score = 0, this.folded = II.toLowerCase()
      }
      match(II) {
        if (II.length < this.pattern.length) return null;
        let LI = II.slice(0, this.pattern.length),
          eI = LI == this.pattern ? 0 : LI.toLowerCase() == this.folded ? -200 : null;
        return null == eI ? null : (this.matched = [0, LI.length], this.score = eI + (II.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const dI = AI.t.define({
      combine: II => (0, AI.V)(II, {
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
        positionInfo: wI,
        filterStrict: !1,
        compareCompletions: (II, LI) => (II.sortText || II.label).localeCompare(LI.sortText || LI.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (II, LI) => II && LI,
        closeOnBlur: (II, LI) => II && LI,
        icons: (II, LI) => II && LI,
        tooltipClass: (II, LI) => eI => CI(II(eI), LI(eI)),
        optionClass: (II, LI) => eI => CI(II(eI), LI(eI)),
        addToOptions: (II, LI) => II.concat(LI),
        filterStrict: (II, LI) => II || LI
      })
    });

    function CI(II, LI) {
      return II ? LI ? II + " " + LI : II : LI
    }

    function wI(II, LI, eI, AI, aI, KI) {
      let SI, fI, GI = II.textDirection == XI.g.RTL,
        uI = GI,
        yI = !1,
        TI = "top",
        HI = LI.left - aI.left,
        vI = aI.right - LI.right,
        cI = AI.right - AI.left,
        JI = AI.bottom - AI.top;
      if (uI && HI < Math.min(cI, vI) ? uI = !1 : !uI && vI < Math.min(cI, HI) && (uI = !0), cI <= (uI ? HI : vI)) SI = Math.max(aI.top, Math.min(eI.top, aI.bottom - JI)) - LI.top, fI = Math.min(400, uI ? HI : vI);
      else {
        yI = !0, fI = Math.min(400, (GI ? LI.right : aI.right - LI.left) - 30);
        let II = aI.bottom - LI.bottom;
        II >= JI || II > LI.top ? SI = eI.bottom - LI.top : (TI = "bottom", SI = LI.bottom - eI.top)
      }
      return {
        style: `${TI}: ${SI/((LI.bottom-LI.top)/KI.offsetHeight)}px; max-width: ${fI/((LI.right-LI.left)/KI.offsetWidth)}px`,
        class: "cm-completionInfo-" + (yI ? GI ? "left-narrow" : "right-narrow" : uI ? "left" : "right")
      }
    }
    const mI = AI.F.define();

    function UI(II, LI, eI) {
      if (II <= eI) return {
        from: 0,
        to: II
      };
      if (LI < 0 && (LI = 0), LI <= II >> 1) {
        let II = Math.floor(LI / eI);
        return {
          from: II * eI,
          to: (II + 1) * eI
        }
      }
      let AI = Math.floor((II - LI) / eI);
      return {
        from: II - (AI + 1) * eI,
        to: II - AI * eI
      }
    }
    class sI {
      constructor(II, LI, eI) {
        this.view = II, this.stateField = LI, this.applyCompletion = eI, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: II => this.placeInfo(II),
          key: this
        }, this.space = null, this.currentClass = "";
        let AI = II.state.field(LI),
          {
            options: XI,
            selected: aI
          } = AI.open,
          KI = II.state.facet(dI);
        this.optionContent = function(II) {
          let LI = II.addToOptions.slice();
          return II.icons && LI.push({
            render(II) {
              let LI = document.createElement("div");
              return LI.classList.add("cm-completionIcon"), II.type && LI.classList.add(...II.type.split(/\s+/g).map((II => "cm-completionIcon-" + II))), LI.setAttribute("aria-hidden", "true"), LI
            },
            position: 20
          }), LI.push({
            render(II, LI, eI, AI) {
              let XI = document.createElement("span");
              XI.className = "cm-completionLabel";
              let aI = II.displayLabel || II.label,
                KI = 0;
              for (let SI = 0; SI < AI.length;) {
                let II = AI[SI++],
                  LI = AI[SI++];
                II > KI && XI.appendChild(document.createTextNode(aI.slice(KI, II)));
                let eI = XI.appendChild(document.createElement("span"));
                eI.appendChild(document.createTextNode(aI.slice(II, LI))), eI.className = "cm-completionMatchedText", KI = LI
              }
              return KI < aI.length && XI.appendChild(document.createTextNode(aI.slice(KI))), XI
            },
            position: 50
          }, {
            render(II) {
              if (!II.detail) return null;
              let LI = document.createElement("span");
              return LI.className = "cm-completionDetail", LI.textContent = II.detail, LI
            },
            position: 80
          }), LI.sort(((II, LI) => II.position - LI.position)).map((II => II.render))
        }(KI), this.optionClass = KI.optionClass, this.tooltipClass = KI.tooltipClass, this.range = UI(XI.length, aI, KI.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(II.state), this.dom.addEventListener("mousedown", (eI => {
          let {
            options: AI
          } = II.state.field(LI).open;
          for (let LI, XI = eI.target; XI && XI != this.dom; XI = XI.parentNode)
            if ("LI" == XI.nodeName && (LI = /-(\d+)$/.exec(XI.id)) && +LI[1] < AI.length) return this.applyCompletion(II, AI[+LI[1]]), void eI.preventDefault();
          if (eI.target == this.list) {
            let LI = this.list.classList.contains("cm-completionListIncompleteTop") && eI.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && eI.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != LI && (II.dispatch({
              effects: mI.of(LI)
            }), eI.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (LI => {
          let eI = II.state.field(this.stateField, !1);
          eI && eI.tooltip && II.state.facet(dI).closeOnBlur && LI.relatedTarget != II.contentDOM && II.dispatch({
            effects: hI.of(null)
          })
        })), this.showOptions(XI, AI.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(II, LI) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(II, LI, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(II) {
        var LI;
        let eI = II.state.field(this.stateField),
          AI = II.startState.field(this.stateField);
        if (this.updateTooltipClass(II.state), eI != AI) {
          let {
            options: XI,
            selected: aI,
            disabled: KI
          } = eI.open;
          AI.open && AI.open.options == XI || (this.range = UI(XI.length, aI, II.state.facet(dI).maxRenderedOptions), this.showOptions(XI, eI.id)), this.updateSel(), KI != (null === (LI = AI.open) || void 0 === LI ? void 0 : LI.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!KI)
        }
      }
      updateTooltipClass(II) {
        let LI = this.tooltipClass(II);
        if (LI != this.currentClass) {
          for (let II of this.currentClass.split(" ")) II && this.dom.classList.remove(II);
          for (let II of LI.split(" ")) II && this.dom.classList.add(II);
          this.currentClass = LI
        }
      }
      positioned(II) {
        this.space = II, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let II = this.view.state.field(this.stateField),
          LI = II.open;
        (LI.selected > -1 && LI.selected < this.range.from || LI.selected >= this.range.to) && (this.range = UI(LI.options.length, LI.selected, this.view.state.facet(dI).maxRenderedOptions), this.showOptions(LI.options, II.id));
        let eI = this.updateSelectedOption(LI.selected);
        if (eI) {
          this.destroyInfo();
          let {
            completion: AI
          } = LI.options[LI.selected], {
            info: aI
          } = AI;
          if (!aI) return;
          let KI = "string" === typeof aI ? document.createTextNode(aI) : aI(AI);
          if (!KI) return;
          "then" in KI ? KI.then((LI => {
            LI && this.view.state.field(this.stateField, !1) == II && this.addInfoPane(LI, AI)
          })).catch((II => (0, XI.Y)(this.view.state, II, "completion info"))) : (this.addInfoPane(KI, AI), eI.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(II, LI) {
        this.destroyInfo();
        let eI = this.info = document.createElement("div");
        if (eI.className = "cm-tooltip cm-completionInfo", eI.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != II.nodeType) eI.appendChild(II), this.infoDestroy = null;
        else {
          let {
            dom: LI,
            destroy: AI
          } = II;
          eI.appendChild(LI), this.infoDestroy = AI || null
        }
        this.dom.appendChild(eI), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(II) {
        let LI = null;
        for (let eI = this.list.firstChild, AI = this.range.from; eI; eI = eI.nextSibling, AI++) "LI" == eI.nodeName && eI.id ? AI == II ? eI.hasAttribute("aria-selected") || (eI.setAttribute("aria-selected", "true"), LI = eI) : eI.hasAttribute("aria-selected") && (eI.removeAttribute("aria-selected"), eI.removeAttribute("aria-describedby")) : AI--;
        return LI && function(II, LI) {
          let eI = II.getBoundingClientRect(),
            AI = LI.getBoundingClientRect(),
            XI = eI.height / II.offsetHeight;
          AI.top < eI.top ? II.scrollTop -= (eI.top - AI.top) / XI : AI.bottom > eI.bottom && (II.scrollTop += (AI.bottom - eI.bottom) / XI)
        }(this.list, LI), LI
      }
      measureInfo() {
        let II = this.dom.querySelector("[aria-selected]");
        if (!II || !this.info) return null;
        let LI = this.dom.getBoundingClientRect(),
          eI = this.info.getBoundingClientRect(),
          AI = II.getBoundingClientRect(),
          XI = this.space;
        if (!XI) {
          let II = this.dom.ownerDocument.documentElement;
          XI = {
            left: 0,
            top: 0,
            right: II.clientWidth,
            bottom: II.clientHeight
          }
        }
        return AI.top > Math.min(XI.bottom, LI.bottom) - 10 || AI.bottom < Math.max(XI.top, LI.top) + 10 ? null : this.view.state.facet(dI).positionInfo(this.view, LI, AI, eI, XI, this.dom)
      }
      placeInfo(II) {
        this.info && (II ? (II.style && (this.info.style.cssText = II.style), this.info.className = "cm-tooltip cm-completionInfo " + (II.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(II, LI, eI) {
        const AI = document.createElement("ul");
        AI.id = LI, AI.setAttribute("role", "listbox"), AI.setAttribute("aria-expanded", "true"), AI.setAttribute("aria-label", this.view.state.phrase("Completions")), AI.addEventListener("mousedown", (II => {
          II.target == AI && II.preventDefault()
        }));
        let XI = null;
        for (let aI = eI.from; aI < eI.to; aI++) {
          let {
            completion: KI,
            match: SI
          } = II[aI], {
            section: fI
          } = KI;
          if (fI) {
            let II = "string" == typeof fI ? fI : fI.name;
            if (II != XI && (aI > eI.from || 0 == eI.from))
              if (XI = II, "string" != typeof fI && fI.header) AI.appendChild(fI.header(fI));
              else {
                AI.appendChild(document.createElement("completion-section")).textContent = II
              }
          }
          const GI = AI.appendChild(document.createElement("li"));
          GI.id = LI + "-" + aI, GI.setAttribute("role", "option");
          let uI = this.optionClass(KI);
          uI && (GI.className = uI);
          for (let II of this.optionContent) {
            let LI = II(KI, this.view.state, this.view, SI);
            LI && GI.appendChild(LI)
          }
        }
        return eI.from && AI.classList.add("cm-completionListIncompleteTop"), eI.to < II.length && AI.classList.add("cm-completionListIncompleteBottom"), AI
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function WI(II, LI) {
      return eI => new sI(eI, II, LI)
    }

    function FI(II) {
      return 100 * (II.boost || 0) + (II.apply ? 10 : 0) + (II.info ? 5 : 0) + (II.type ? 1 : 0)
    }
    class lI {
      constructor(II, LI, eI, AI, XI, aI) {
        this.options = II, this.attrs = LI, this.tooltip = eI, this.timestamp = AI, this.selected = XI, this.disabled = aI
      }
      setSelected(II, LI) {
        return II == this.selected || II >= this.options.length ? this : new lI(this.options, MI(LI, II), this.tooltip, this.timestamp, II, this.disabled)
      }
      static build(II, LI, eI, AI, XI, aI) {
        if (AI && !aI && II.some((II => II.isPending))) return AI.setDisabled();
        let KI = function(II, LI) {
          let eI = [],
            AI = null,
            XI = null,
            aI = II => {
              eI.push(II);
              let {
                section: LI
              } = II.completion;
              if (LI) {
                AI || (AI = []);
                let II = "string" == typeof LI ? LI : LI.name;
                AI.some((LI => LI.name == II)) || AI.push("string" == typeof LI ? {
                  name: II
                } : LI)
              }
            },
            KI = LI.facet(dI);
          for (let yI of II)
            if (yI.hasResult()) {
              let II = yI.result.getMatch;
              if (!1 === yI.result.filter)
                for (let LI of yI.result.options) aI(new uI(LI, yI.source, II ? II(LI) : [], 1e9 - eI.length));
              else {
                let eI, AI = LI.sliceDoc(yI.from, yI.to),
                  SI = KI.filterStrict ? new zI(AI) : new pI(AI);
                for (let LI of yI.result.options)
                  if (eI = SI.match(LI.label)) {
                    let AI = LI.displayLabel ? II ? II(LI, eI.matched) : [] : eI.matched,
                      KI = eI.score + (LI.boost || 0);
                    if (aI(new uI(LI, yI.source, AI, KI)), "object" == typeof LI.section && "dynamic" === LI.section.rank) {
                      let {
                        name: II
                      } = LI.section;
                      XI || (XI = Object.create(null)), XI[II] = Math.max(KI, XI[II] || -1e9)
                    }
                  }
              }
            } if (AI) {
            let II = Object.create(null),
              LI = 0,
              aI = (II, LI) => ("dynamic" === II.rank && "dynamic" === LI.rank ? XI[LI.name] - XI[II.name] : 0) || ("number" == typeof II.rank ? II.rank : 1e9) - ("number" == typeof LI.rank ? LI.rank : 1e9) || (II.name < LI.name ? -1 : 1);
            for (let eI of AI.sort(aI)) LI -= 1e5, II[eI.name] = LI;
            for (let AI of eI) {
              let {
                section: LI
              } = AI.completion;
              LI && (AI.score += II["string" == typeof LI ? LI : LI.name])
            }
          }
          let SI = [],
            fI = null,
            GI = KI.compareCompletions;
          for (let uI of eI.sort(((II, LI) => LI.score - II.score || GI(II.completion, LI.completion)))) {
            let II = uI.completion;
            !fI || fI.label != II.label || fI.detail != II.detail || null != fI.type && null != II.type && fI.type != II.type || fI.apply != II.apply || fI.boost != II.boost ? SI.push(uI) : FI(uI.completion) > FI(fI) && (SI[SI.length - 1] = uI), fI = uI.completion
          }
          return SI
        }(II, LI);
        if (!KI.length) return AI && II.some((II => II.isPending)) ? AI.setDisabled() : null;
        let SI = LI.facet(dI).selectOnOpen ? 0 : -1;
        if (AI && AI.selected != SI && -1 != AI.selected) {
          let II = AI.options[AI.selected].completion;
          for (let LI = 0; LI < KI.length; LI++)
            if (KI[LI].completion == II) {
              SI = LI;
              break
            }
        }
        return new lI(KI, MI(eI, SI), {
          pos: II.reduce(((II, LI) => LI.hasResult() ? Math.min(II, LI.from) : II), 1e8),
          create: xI,
          above: XI.aboveCursor
        }, AI ? AI.timestamp : Date.now(), SI, !1)
      }
      map(II) {
        return new lI(this.options, this.attrs, {
          ...this.tooltip,
          pos: II.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new lI(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class nI {
      constructor(II, LI, eI) {
        this.active = II, this.id = LI, this.open = eI
      }
      static start() {
        return new nI(NI, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(II) {
        let {
          state: LI
        } = II, eI = LI.facet(dI), AI = (eI.override || LI.languageDataAt("autocomplete", yI(LI)).map(JI)).map((LI => (this.active.find((II => II.source == LI)) || new jI(LI, this.active.some((II => 0 != II.state)) ? 1 : 0)).update(II, eI)));
        AI.length == this.active.length && AI.every(((II, LI) => II == this.active[LI])) && (AI = this.active);
        let XI = this.open,
          aI = II.effects.some((II => II.is(iI)));
        XI && II.docChanged && (XI = XI.map(II.changes)), II.selection || AI.some((LI => LI.hasResult() && II.changes.touchesRange(LI.from, LI.to))) || ! function(II, LI) {
          if (II == LI) return !0;
          for (let eI = 0, AI = 0;;) {
            for (; eI < II.length && !II[eI].hasResult();) eI++;
            for (; AI < LI.length && !LI[AI].hasResult();) AI++;
            let XI = eI == II.length,
              aI = AI == LI.length;
            if (XI || aI) return XI == aI;
            if (II[eI++].result != LI[AI++].result) return !1
          }
        }(AI, this.active) || aI ? XI = lI.build(AI, LI, this.id, XI, eI, aI) : XI && XI.disabled && !AI.some((II => II.isPending)) && (XI = null), !XI && AI.every((II => !II.isPending)) && AI.some((II => II.hasResult())) && (AI = AI.map((II => II.hasResult() ? new jI(II.source, 0) : II)));
        for (let KI of II.effects) KI.is(mI) && (XI = XI && XI.setSelected(KI.value, this.id));
        return AI == this.active && XI == this.open ? this : new nI(AI, this.id, XI)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? DI : OI
      }
    }
    const DI = {
        "aria-autocomplete": "list"
      },
      OI = {};

    function MI(II, LI) {
      let eI = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": II
      };
      return LI > -1 && (eI["aria-activedescendant"] = II + "-" + LI), eI
    }
    const NI = [];

    function ZI(II, LI) {
      if (II.isUserEvent("input.complete")) {
        let eI = II.annotation(HI);
        if (eI && LI.activateOnCompletion(eI)) return 12
      }
      let eI = II.isUserEvent("input.type");
      return eI && LI.activateOnTyping ? 5 : eI ? 1 : II.isUserEvent("delete.backward") ? 2 : II.selection ? 8 : II.docChanged ? 16 : 0
    }
    class jI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = II, this.state = LI, this.explicit = eI
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(II, LI) {
        let eI = ZI(II, LI),
          AI = this;
        (8 & eI || 16 & eI && this.touches(II)) && (AI = new jI(AI.source, 0)), 4 & eI && 0 == AI.state && (AI = new jI(this.source, 1)), AI = AI.updateFor(II, eI);
        for (let XI of II.effects)
          if (XI.is(BI)) AI = new jI(AI.source, 1, XI.value);
          else if (XI.is(hI)) AI = new jI(AI.source, 0);
        else if (XI.is(iI))
          for (let II of XI.value) II.source == AI.source && (AI = II);
        return AI
      }
      updateFor(II, LI) {
        return this.map(II.changes)
      }
      map(II) {
        return this
      }
      touches(II) {
        return II.changes.touchesRange(yI(II.state))
      }
    }
    class QI extends jI {
      constructor(II, LI, eI, AI, XI, aI) {
        super(II, 3, LI), this.limit = eI, this.result = AI, this.from = XI, this.to = aI
      }
      hasResult() {
        return !0
      }
      updateFor(II, LI) {
        var eI;
        if (!(3 & LI)) return this.map(II.changes);
        let AI = this.result;
        AI.map && !II.changes.empty && (AI = AI.map(AI, II.changes));
        let XI = II.changes.mapPos(this.from),
          aI = II.changes.mapPos(this.to, 1),
          SI = yI(II.state);
        if (SI > aI || !AI || 2 & LI && (yI(II.startState) == this.from || SI < this.limit)) return new jI(this.source, 4 & LI ? 1 : 0);
        let fI = II.changes.mapPos(this.limit);
        return function(II, LI, eI, AI) {
          if (!II) return !1;
          let XI = LI.sliceDoc(eI, AI);
          return "function" == typeof II ? II(XI, eI, AI, LI) : TI(II, !0).test(XI)
        }(AI.validFor, II.state, XI, aI) ? new QI(this.source, this.explicit, fI, AI, XI, aI) : AI.update && (AI = AI.update(AI, XI, aI, new KI(II.state, SI, !1))) ? new QI(this.source, this.explicit, fI, AI, AI.from, null !== (eI = AI.to) && void 0 !== eI ? eI : yI(II.state)) : new jI(this.source, 1, this.explicit)
      }
      map(II) {
        if (II.empty) return this;
        return (this.result.map ? this.result.map(this.result, II) : this.result) ? new QI(this.source, this.explicit, II.mapPos(this.limit), this.result, II.mapPos(this.from), II.mapPos(this.to, 1)) : new jI(this.source, 0)
      }
      touches(II) {
        return II.changes.touchesRange(this.from, this.to)
      }
    }
    const iI = AI.F.define({
        map: (II, LI) => II.map((II => II.map(LI)))
      }),
      VI = AI.J.define({
        create: () => nI.start(),
        update: (II, LI) => II.update(LI),
        provide: II => [XI.nb.from(II, (II => II.tooltip)), XI.i.contentAttributes.from(II, (II => II.attrs))]
      });

    function EI(II, LI) {
      const eI = LI.completion.apply || LI.completion.label;
      let AI = II.state.field(VI).active.find((II => II.source == LI.source));
      return AI instanceof QI && ("string" == typeof eI ? II.dispatch({
        ...vI(II.state, eI, AI.from, AI.to),
        annotations: HI.of(LI.completion)
      }) : eI(II, LI.completion, AI.from, AI.to), !0)
    }
    const xI = WI(VI, EI);

    function YI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return eI => {
        let AI = eI.state.field(VI, !1);
        if (!AI || !AI.open || AI.open.disabled || Date.now() - AI.open.timestamp < eI.state.facet(dI).interactionDelay) return !1;
        let aI, KI = 1;
        "page" == LI && (aI = (0, XI.D)(eI, AI.open.tooltip)) && (KI = Math.max(2, Math.floor(aI.dom.offsetHeight / aI.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: SI
        } = AI.open.options, fI = AI.open.selected > -1 ? AI.open.selected + KI * (II ? 1 : -1) : II ? 0 : SI - 1;
        return fI < 0 ? fI = "page" == LI ? 0 : SI - 1 : fI >= SI && (fI = "page" == LI ? SI - 1 : 0), eI.dispatch({
          effects: mI.of(fI)
        }), !0
      }
    }
    const rI = II => !!II.state.field(VI, !1) && (II.dispatch({
      effects: BI.of(!0)
    }), !0);
    class RI {
      constructor(II, LI) {
        this.active = II, this.context = LI, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const qI = XI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let LI of II.state.field(VI).active) LI.isPending && this.startQuery(LI)
        }
        update(II) {
          let LI = II.state.field(VI),
            eI = II.state.facet(dI);
          if (!II.selectionSet && !II.docChanged && II.startState.field(VI) == LI) return;
          let AI = II.transactions.some((II => {
            let LI = ZI(II, eI);
            return 8 & LI || (II.selection || II.docChanged) && !(3 & LI)
          }));
          for (let SI = 0; SI < this.running.length; SI++) {
            let LI = this.running[SI];
            if (AI || LI.context.abortOnDocChange && II.docChanged || LI.updates.length + II.transactions.length > 50 && Date.now() - LI.time > 1e3) {
              for (let II of LI.context.abortListeners) try {
                II()
              } catch (KI) {
                (0, XI.Y)(this.view.state, KI)
              }
              LI.context.abortListeners = null, this.running.splice(SI--, 1)
            } else LI.updates.push(...II.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), II.transactions.some((II => II.effects.some((II => II.is(BI))))) && (this.pendingStart = !0);
          let aI = this.pendingStart ? 50 : eI.activateOnTypingDelay;
          if (this.debounceUpdate = LI.active.some((II => II.isPending && !this.running.some((LI => LI.active.source == II.source)))) ? setTimeout((() => this.startUpdate()), aI) : -1, 0 != this.composing)
            for (let XI of II.transactions) XI.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && XI.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: II
          } = this.view, LI = II.field(VI);
          for (let eI of LI.active) eI.isPending && !this.running.some((II => II.active.source == eI.source)) && this.startQuery(eI);
          this.running.length && LI.open && LI.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(dI).updateSyncTime))
        }
        startQuery(II) {
          let {
            state: LI
          } = this.view, eI = yI(LI), AI = new KI(LI, eI, II.explicit, this.view), aI = new RI(II, AI);
          this.running.push(aI), Promise.resolve(II.source(AI)).then((II => {
            aI.context.aborted || (aI.done = II || null, this.scheduleAccept())
          }), (II => {
            this.view.dispatch({
              effects: hI.of(null)
            }), (0, XI.Y)(this.view.state, II)
          }))
        }
        scheduleAccept() {
          this.running.every((II => void 0 !== II.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(dI).updateSyncTime))
        }
        accept() {
          var II;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let LI = [],
            eI = this.view.state.facet(dI),
            AI = this.view.state.field(VI);
          for (let XI = 0; XI < this.running.length; XI++) {
            let aI = this.running[XI];
            if (void 0 === aI.done) continue;
            if (this.running.splice(XI--, 1), aI.done) {
              let AI = yI(aI.updates.length ? aI.updates[0].startState : this.view.state),
                XI = Math.min(AI, aI.done.from + (aI.active.explicit ? 0 : 1)),
                KI = new QI(aI.active.source, aI.active.explicit, XI, aI.done, aI.done.from, null !== (II = aI.done.to) && void 0 !== II ? II : AI);
              for (let II of aI.updates) KI = KI.update(II, eI);
              if (KI.hasResult()) {
                LI.push(KI);
                continue
              }
            }
            let KI = AI.active.find((II => II.source == aI.active.source));
            if (KI && KI.isPending)
              if (null == aI.done) {
                let II = new jI(aI.active.source, 0);
                for (let LI of aI.updates) II = II.update(LI, eI);
                II.isPending || LI.push(II)
              } else this.startQuery(KI)
          }(LI.length || AI.open && AI.open.disabled) && this.view.dispatch({
            effects: iI.of(LI)
          })
        }
      }, {
        eventHandlers: {
          blur(II) {
            let LI = this.view.state.field(VI, !1);
            if (LI && LI.tooltip && this.view.state.facet(dI).closeOnBlur) {
              let eI = LI.open && (0, XI.D)(this.view, LI.open.tooltip);
              eI && eI.dom.contains(II.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: hI.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: BI.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      tI = "object" == typeof navigator && /Win/.test(navigator.platform),
      gI = AI.w.highest(XI.i.domEventHandlers({
        keydown(II, LI) {
          let eI = LI.state.field(VI, !1);
          if (!eI || !eI.open || eI.open.disabled || eI.open.selected < 0 || II.key.length > 1 || II.ctrlKey && (!tI || !II.altKey) || II.metaKey) return !1;
          let AI = eI.open.options[eI.open.selected],
            XI = eI.active.find((II => II.source == AI.source)),
            aI = AI.completion.commitCharacters || XI.result.commitCharacters;
          return aI && aI.indexOf(II.key) > -1 && EI(LI, AI), !1
        }
      })),
      PI = XI.i.baseTheme({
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
    class bI {
      constructor(II, LI, eI, AI) {
        this.field = II, this.line = LI, this.from = eI, this.to = AI
      }
    }
    class kI {
      constructor(II, LI, eI) {
        this.field = II, this.from = LI, this.to = eI
      }
      map(II) {
        let LI = II.mapPos(this.from, -1, AI.v.TrackDel),
          eI = II.mapPos(this.to, 1, AI.v.TrackDel);
        return null == LI || null == eI ? null : new kI(this.field, LI, eI)
      }
    }
    class oI {
      constructor(II, LI) {
        this.lines = II, this.fieldPositions = LI
      }
      instantiate(II, LI) {
        let eI = [],
          AI = [LI],
          XI = II.doc.lineAt(LI),
          KI = /^\s*/.exec(XI.text)[0];
        for (let fI of this.lines) {
          if (eI.length) {
            let eI = KI,
              XI = /^\t*/.exec(fI)[0].length;
            for (let LI = 0; LI < XI; LI++) eI += II.facet(aI.nb);
            AI.push(LI + eI.length - XI), fI = eI + fI.slice(XI)
          }
          eI.push(fI), LI += fI.length + 1
        }
        let SI = this.fieldPositions.map((II => new kI(II.field, AI[II.line] + II.from, AI[II.line] + II.to)));
        return {
          text: eI,
          cT: SI
        }
      }
      static parse(II) {
        let LI, eI = [],
          AI = [],
          XI = [];
        for (let aI of II.split(/\r\n?|\n/)) {
          for (; LI = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(aI);) {
            let II = LI[1] ? +LI[1] : null,
              KI = LI[2] || LI[3] || "",
              SI = -1,
              fI = KI.replace(/\\[{}]/g, (II => II[1]));
            for (let LI = 0; LI < eI.length; LI++)(null != II ? eI[LI].seq == II : fI && eI[LI].name == fI) && (SI = LI);
            if (SI < 0) {
              let LI = 0;
              for (; LI < eI.length && (null == II || null != eI[LI].seq && eI[LI].seq < II);) LI++;
              eI.splice(LI, 0, {
                seq: II,
                name: fI
              }), SI = LI;
              for (let II of XI) II.field >= SI && II.field++
            }
            for (let eI of XI)
              if (eI.line == AI.length && eI.from > LI.index) {
                let II = LI[2] ? 3 + (LI[1] || "").length : 2;
                eI.from -= II, eI.to -= II
              } XI.push(new bI(SI, AI.length, LI.index, LI.index + fI.length)), aI = aI.slice(0, LI.index) + KI + aI.slice(LI.index + LI[0].length)
          }
          aI = aI.replace(/\\([{}])/g, ((II, LI, eI) => {
            for (let aI of XI) aI.line == AI.length && aI.from > eI && (aI.from--, aI.to--);
            return LI
          })), AI.push(aI)
        }
        return new oI(AI, XI)
      }
    }
    let IL = XI.d.widget({
        widget: new class extends XI.r {
          toDOM() {
            let II = document.createElement("span");
            return II.className = "cm-snippetFieldPosition", II
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      LL = XI.d.mark({
        class: "cm-snippetField"
      });
    class eL {
      constructor(II, LI) {
        this.cT = II, this.active = LI, this.deco = XI.d.set(II.map((II => (II.from == II.to ? IL : LL).range(II.from, II.to))), !0)
      }
      map(II) {
        let LI = [];
        for (let eI of this.cT) {
          let AI = eI.map(II);
          if (!AI) return null;
          LI.push(AI)
        }
        return new eL(LI, this.active)
      }
      selectionInsideField(II) {
        return II.cT.every((II => this.cT.some((LI => LI.field == this.active && LI.from <= II.from && LI.to >= II.to))))
      }
    }
    const AL = AI.F.define({
        map: (II, LI) => II && II.map(LI)
      }),
      XL = AI.F.define(),
      aL = AI.J.define({
        create: () => null,
        update(II, LI) {
          for (let eI of LI.effects) {
            if (eI.is(AL)) return eI.value;
            if (eI.is(XL) && II) return new eL(II.cT, eI.value)
          }
          return II && LI.docChanged && (II = II.map(LI.changes)), II && LI.selection && !II.selectionInsideField(LI.selection) && (II = null), II
        },
        provide: II => XI.i.Oe.from(II, (II => II ? II.deco : XI.d.none))
      });

    function KL(II, LI) {
      return AI.m.create(II.filter((II => II.field == LI)).map((II => AI.m.range(II.from, II.to))))
    }

    function SL(II) {
      let LI = oI.parse(II);
      return (II, eI, XI, aI) => {
        let {
          text: KI,
          cT: SI
        } = LI.instantiate(II.state, XI), {
          main: fI
        } = II.state.selection, GI = {
          changes: {
            from: XI,
            to: aI == fI.from ? fI.to : aI,
            insert: AI.K.of(KI)
          },
          scrollIntoView: !0,
          annotations: eI ? [HI.of(eI), AI.L.userEvent.of("input.complete")] : void 0
        };
        if (SI.length && (GI.selection = KL(SI, 0)), SI.some((II => II.field > 0))) {
          let LI = new eL(SI, 0),
            eI = GI.effects = [AL.of(LI)];
          void 0 === II.state.field(aL, !1) && eI.push(AI.F.appendConfig.of([aL, yL, HL, PI]))
        }
        II.dispatch(II.state.update(GI))
      }
    }

    function fL(II) {
      return LI => {
        let {
          state: eI,
          dispatch: AI
        } = LI, XI = eI.field(aL, !1);
        if (!XI || II < 0 && 0 == XI.active) return !1;
        let aI = XI.active + II,
          KI = II > 0 && !XI.cT.some((LI => LI.field == aI + II));
        return AI(eI.update({
          selection: KL(XI.cT, aI),
          effects: AL.of(KI ? null : new eL(XI.cT, aI)),
          scrollIntoView: !0
        })), !0
      }
    }
    const GL = [{
        key: "Tab",
        run: fL(1),
        shift: fL(-1)
      }, {
        key: "Escape",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II;
          return !!LI.field(aL, !1) && (eI(LI.update({
            effects: AL.of(null)
          })), !0)
        }
      }],
      uL = AI.t.define({
        combine: II => II.length ? II[0] : GL
      }),
      yL = AI.w.highest(XI.T.compute([uL], (II => II.facet(uL))));

    function TL(II, LI) {
      return {
        ...LI,
        apply: SL(II)
      }
    }
    const HL = XI.i.domEventHandlers({
      mousedown(II, LI) {
        let eI, AI = LI.state.field(aL, !1);
        if (!AI || null == (eI = LI.posAtCoords({
            x: II.clientX,
            y: II.clientY
          }))) return !1;
        let XI = AI.cT.find((II => II.from <= eI && II.to >= eI));
        return !(!XI || XI.field == AI.active) && (LI.dispatch({
          selection: KL(AI.cT, XI.field),
          effects: AL.of(AI.cT.some((II => II.field > XI.field)) ? new eL(AI.cT, XI.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const vL = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      cL = AI.F.define({
        map(II, LI) {
          let eI = LI.mapPos(II, -1, AI.v.TrackAfter);
          return null == eI ? void 0 : eI
        }
      }),
      JL = new class extends AI.D {};
    JL.startSide = 1, JL.endSide = -1;
    const BL = AI.J.define({
      create: () => AI.B.empty,
      update(II, LI) {
        if (II = II.map(LI.changes), LI.selection) {
          let eI = LI.state.doc.lineAt(LI.selection.main.head);
          II = II.update({
            filter: II => II >= eI.from && II <= eI.to
          })
        }
        for (let eI of LI.effects) eI.is(cL) && (II = II.update({
          add: [JL.range(eI.value, eI.value + 1)]
        }));
        return II
      }
    });

    function hL() {
      return [wL, BL]
    }
    const pL = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function zL(II) {
      for (let LI = 0; LI < 16; LI += 2)
        if (pL.charCodeAt(LI) == II) return pL.charAt(LI + 1);
      return (0, AI.ab)(II < 128 ? II : II + 1)
    }

    function dL(II, LI) {
      return II.languageDataAt("closeBrackets", LI)[0] || vL
    }
    const CL = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      wL = XI.i.inputHandler.of(((II, LI, eI, XI) => {
        if ((CL ? II.composing : II.compositionStarted) || II.state.readOnly) return !1;
        let aI = II.state.selection.main;
        if (XI.length > 2 || 2 == XI.length && 1 == (0, AI.R)((0, AI.O)(XI, 0)) || LI != aI.from || eI != aI.to) return !1;
        let KI = function(II, LI) {
          let eI = dL(II, II.selection.main.head),
            XI = eI.brackets || vL.brackets;
          for (let aI of XI) {
            let KI = zL((0, AI.O)(aI, 0));
            if (LI == aI) return KI == aI ? lL(II, aI, XI.indexOf(aI + aI + aI) > -1, eI) : WL(II, aI, KI, eI.before || vL.before);
            if (LI == KI && UL(II, II.selection.main.from)) return FL(II, aI, KI)
          }
          return null
        }(II.state, XI);
        return !!KI && (II.dispatch(KI), !0)
      })),
      mL = [{
        key: "Backspace",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II;
          if (LI.readOnly) return !1;
          let XI = dL(LI, LI.selection.main.head).brackets || vL.brackets,
            aI = null,
            KI = LI.changeByRange((II => {
              if (II.empty) {
                let eI = function(II, LI) {
                  let eI = II.sliceString(LI - 2, LI);
                  return (0, AI.R)((0, AI.O)(eI, 0)) == eI.length ? eI : eI.slice(1)
                }(LI.doc, II.head);
                for (let aI of XI)
                  if (aI == eI && sL(LI.doc, II.head) == zL((0, AI.O)(aI, 0))) return {
                    changes: {
                      from: II.head - aI.length,
                      to: II.head + aI.length
                    },
                    range: AI.m.cursor(II.head - aI.length)
                  }
              }
              return {
                range: aI = II
              }
            }));
          return aI || eI(LI.update(KI, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !aI
        }
      }];

    function UL(II, LI) {
      let eI = !1;
      return II.field(BL).between(0, II.doc.length, (II => {
        II == LI && (eI = !0)
      })), eI
    }

    function sL(II, LI) {
      let eI = II.sliceString(LI, LI + 2);
      return eI.slice(0, (0, AI.R)((0, AI.O)(eI, 0)))
    }

    function WL(II, LI, eI, XI) {
      let aI = null,
        KI = II.changeByRange((KI => {
          if (!KI.empty) return {
            changes: [{
              insert: LI,
              from: KI.from
            }, {
              insert: eI,
              from: KI.to
            }],
            effects: cL.of(KI.to + LI.length),
            range: AI.m.range(KI.anchor + LI.length, KI.head + LI.length)
          };
          let SI = sL(II.doc, KI.head);
          return !SI || /\s/.test(SI) || XI.indexOf(SI) > -1 ? {
            changes: {
              insert: LI + eI,
              from: KI.head
            },
            effects: cL.of(KI.head + LI.length),
            range: AI.m.cursor(KI.head + LI.length)
          } : {
            range: aI = KI
          }
        }));
      return aI ? null : II.update(KI, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function FL(II, LI, eI) {
      let XI = null,
        aI = II.changeByRange((LI => LI.empty && sL(II.doc, LI.head) == eI ? {
          changes: {
            from: LI.head,
            to: LI.head + eI.length,
            insert: eI
          },
          range: AI.m.cursor(LI.head + eI.length)
        } : XI = {
          range: LI
        }));
      return XI ? null : II.update(aI, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function lL(II, LI, eI, XI) {
      let KI = XI.stringPrefixes || vL.stringPrefixes,
        SI = null,
        fI = II.changeByRange((XI => {
          if (!XI.empty) return {
            changes: [{
              insert: LI,
              from: XI.from
            }, {
              insert: LI,
              from: XI.to
            }],
            effects: cL.of(XI.to + LI.length),
            range: AI.m.range(XI.anchor + LI.length, XI.head + LI.length)
          };
          let fI, GI = XI.head,
            uI = sL(II.doc, GI);
          if (uI == LI) {
            if (nL(II, GI)) return {
              changes: {
                insert: LI + LI,
                from: GI
              },
              effects: cL.of(GI + LI.length),
              range: AI.m.cursor(GI + LI.length)
            };
            if (UL(II, GI)) {
              let XI = eI && II.sliceDoc(GI, GI + 3 * LI.length) == LI + LI + LI ? LI + LI + LI : LI;
              return {
                changes: {
                  from: GI,
                  to: GI + XI.length,
                  insert: XI
                },
                range: AI.m.cursor(GI + XI.length)
              }
            }
          } else {
            if (eI && II.sliceDoc(GI - 2 * LI.length, GI) == LI + LI && (fI = DL(II, GI - 2 * LI.length, KI)) > -1 && nL(II, fI)) return {
              changes: {
                insert: LI + LI + LI + LI,
                from: GI
              },
              effects: cL.of(GI + LI.length),
              range: AI.m.cursor(GI + LI.length)
            };
            if (II.charCategorizer(GI)(uI) != AI.i.Word && DL(II, GI, KI) > -1 && ! function(II, LI, eI, AI) {
                let XI = (0, aI.Bb)(II).resolveInner(LI, -1),
                  KI = AI.reduce(((II, LI) => Math.max(II, LI.length)), 0);
                for (let aI = 0; aI < 5; aI++) {
                  let aI = II.sliceDoc(XI.from, Math.min(XI.to, XI.from + eI.length + KI)),
                    SI = aI.indexOf(eI);
                  if (!SI || SI > -1 && AI.indexOf(aI.slice(0, SI)) > -1) {
                    let LI = XI.firstChild;
                    for (; LI && LI.from == XI.from && LI.to - LI.from > eI.length + SI;) {
                      if (II.sliceDoc(LI.to - eI.length, LI.to) == eI) return !1;
                      LI = LI.firstChild
                    }
                    return !0
                  }
                  let fI = XI.to == LI && XI.parent;
                  if (!fI) break;
                  XI = fI
                }
                return !1
              }(II, GI, LI, KI)) return {
              changes: {
                insert: LI + LI,
                from: GI
              },
              effects: cL.of(GI + LI.length),
              range: AI.m.cursor(GI + LI.length)
            }
          }
          return {
            range: SI = XI
          }
        }));
      return SI ? null : II.update(fI, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function nL(II, LI) {
      let eI = (0, aI.Bb)(II).resolveInner(LI + 1);
      return eI.parent && eI.from == LI
    }

    function DL(II, LI, eI) {
      let XI = II.charCategorizer(LI);
      if (XI(II.sliceDoc(LI - 1, LI)) != AI.i.Word) return LI;
      for (let aI of eI) {
        let eI = LI - aI.length;
        if (II.sliceDoc(eI, LI) == aI && XI(II.sliceDoc(eI - 1, eI)) != AI.i.Word) return eI
      }
      return -1
    }

    function OL() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [gI, VI, dI.of(II), qI, NL, PI]
    }
    const ML = [{
        key: "Ctrl-Space",
        run: rI
      }, {
        mac: "Alt-`",
        run: rI
      }, {
        mac: "Alt-i",
        run: rI
      }, {
        key: "Escape",
        run: II => {
          let LI = II.state.field(VI, !1);
          return !(!LI || !LI.active.some((II => 0 != II.state))) && (II.dispatch({
            effects: hI.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: YI(!0)
      }, {
        key: "ArrowUp",
        run: YI(!1)
      }, {
        key: "PageDown",
        run: YI(!0, "page")
      }, {
        key: "PageUp",
        run: YI(!1, "page")
      }, {
        key: "Enter",
        run: II => {
          let LI = II.state.field(VI, !1);
          return !(II.state.readOnly || !LI || !LI.open || LI.open.selected < 0 || LI.open.disabled || Date.now() - LI.open.timestamp < II.state.facet(dI).interactionDelay) && EI(II, LI.open.options[LI.open.selected])
        }
      }],
      NL = AI.w.highest(XI.T.computeN([dI], (II => II.facet(dI).defaultKeymap ? [ML] : [])))
  },
  54826: (II, LI, eI) => {
    eI.d(LI, {
      b: () => GI,
      f: () => TI,
      g: () => uI,
      j: () => yI
    });
    var AI = eI(54678);
    class XI {
      constructor(II, LI, eI, AI) {
        this.origin = II, this.changes = LI, this.effects = eI, this.clientID = AI
      }
    }
    class aI {
      constructor(II, LI) {
        this.version = II, this.unconfirmed = LI
      }
    }
    const KI = AI.t.define({
        combine(II) {
          let LI = (0, AI.V)(II, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: II => II
          });
          return null == LI.clientID && (LI.clientID = II.length && II[0].generatedID || ""), LI
        }
      }),
      SI = AI.c.define(),
      fI = AI.J.define({
        create: II => new aI(II.facet(KI).startVersion, []),
        update(II, LI) {
          let eI = LI.annotation(SI);
          if (eI) return eI;
          let {
            sharedEffects: AI,
            clientID: fI
          } = LI.startState.facet(KI), GI = AI(LI);
          return GI.length || !LI.changes.empty ? new aI(II.version, II.unconfirmed.concat(new XI(LI, LI.changes, GI, fI))) : II
        }
      });

    function GI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [fI, KI.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, II))]
    }

    function uI(II, LI) {
      let {
        version: eI,
        unconfirmed: GI
      } = II.field(fI), {
        clientID: uI
      } = II.facet(KI);
      eI += LI.length;
      let yI = [],
        TI = null,
        HI = 0;
      for (let XI of LI) {
        let II = HI < GI.length ? GI[HI] : null;
        II && II.clientID == XI.clientID ? (TI && (TI = TI.map(II.changes, !0)), yI = AI.F.mapEffects(yI, XI.changes), HI++) : (yI = AI.F.mapEffects(yI, XI.changes), XI.effects && (yI = yI.concat(XI.effects)), TI = TI ? TI.compose(XI.changes) : XI.changes)
      }
      if (HI && (GI = GI.slice(HI)), GI.length && (TI && (GI = GI.map((II => {
          let LI = II.changes.map(TI);
          return TI = TI.map(II.changes, !0), new XI(II.origin, LI, AI.F.mapEffects(II.effects, TI), uI)
        }))), yI.length)) {
        let II = GI.reduce(((II, LI) => II.compose(LI.changes)), AI.ChangeSet.empty(GI[0].changes.length));
        yI = AI.F.mapEffects(yI, II)
      }
      return TI ? II.update({
        changes: TI,
        effects: yI,
        annotations: [AI.L.addToHistory.of(!1), AI.L.remote.of(!0), SI.of(new aI(eI, GI))],
        filter: !1
      }) : II.update({
        annotations: [SI.of(new aI(eI, GI))]
      })
    }

    function yI(II) {
      return II.field(fI).unconfirmed
    }

    function TI(II) {
      return II.field(fI).version
    }
  },
  54713: (II, LI, eI) => {
    eI.d(LI, {
      b: () => cL
    });
    var AI = eI(54709);
    class XI {
      constructor(II, LI, eI, AI, XI, aI, KI, SI, fI) {
        let GI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          uI = arguments.length > 10 ? arguments[10] : void 0;
        this.p = II, this.stack = LI, this.state = eI, this.reducePos = AI, this.pos = XI, this.score = aI, this.buffer = KI, this.bufferBase = SI, this.curContext = fI, this.lookAhead = GI, this.parent = uI
      }
      toString() {
        return `[${this.stack.filter(((II,LI)=>LI%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AI = II.parser.context;
        return new XI(II, [], LI, eI, eI, 0, [], 0, AI ? new aI(AI, AI.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(II, LI) {
        this.stack.push(this.state, LI, this.bufferBase + this.buffer.length), this.state = II
      }
      reduce(II) {
        var LI;
        let eI = II >> 19,
          AI = 65535 & II,
          {
            parser: XI
          } = this.p,
          aI = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          KI = XI.dynamicPrecedence(AI);
        if (KI && (this.score += KI), 0 == eI) return this.pushState(XI.getGoto(this.state, AI, !0), this.reducePos), AI < XI.minRepeatTerm && this.storeNode(AI, this.reducePos, this.reducePos, aI ? 8 : 4, !0), void this.reduceContext(AI, this.reducePos);
        let SI = this.stack.length - 3 * (eI - 1) - (262144 & II ? 6 : 0),
          fI = SI ? this.stack[SI - 2] : this.p.cT[0].from,
          GI = this.reducePos - fI;
        GI >= 2e3 && !(null === (LI = this.p.parser.nodeSet.types[AI]) || void 0 === LI ? void 0 : LI.isAnonymous) && (fI == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = GI) : this.p.lastBigReductionSize < GI && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = fI, this.p.lastBigReductionSize = GI));
        let uI = SI ? this.stack[SI - 1] : 0,
          yI = this.bufferBase + this.buffer.length - uI;
        if (AI < XI.minRepeatTerm || 131072 & II) {
          let II = XI.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(AI, fI, II, yI + 4, !0)
        }
        if (262144 & II) this.state = this.stack[SI];
        else {
          let II = this.stack[SI - 3];
          this.state = XI.getGoto(II, AI, !0)
        }
        for (; this.stack.length > SI;) this.stack.pop();
        this.reduceContext(AI, fI)
      }
      storeNode(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          XI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == II && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let II = this,
            AI = this.buffer.length;
          if (0 == AI && II.parent && (AI = II.bufferBase - II.parent.bufferBase, II = II.parent), AI > 0 && 0 == II.buffer[AI - 4] && II.buffer[AI - 1] > -1) {
            if (LI == eI) return;
            if (II.buffer[AI - 2] >= LI) return void(II.buffer[AI - 2] = eI)
          }
        }
        if (XI && this.pos != eI) {
          let XI = this.buffer.length;
          if (XI > 0 && (0 != this.buffer[XI - 4] || this.buffer[XI - 1] < 0)) {
            let II = !1;
            for (let LI = XI; LI > 0 && this.buffer[LI - 2] > eI; LI -= 4)
              if (this.buffer[LI - 1] >= 0) {
                II = !0;
                break
              } if (II)
              for (; XI > 0 && this.buffer[XI - 2] > eI;) this.buffer[XI] = this.buffer[XI - 4], this.buffer[XI + 1] = this.buffer[XI - 3], this.buffer[XI + 2] = this.buffer[XI - 2], this.buffer[XI + 3] = this.buffer[XI - 1], XI -= 4, AI > 4 && (AI -= 4)
          }
          this.buffer[XI] = II, this.buffer[XI + 1] = LI, this.buffer[XI + 2] = eI, this.buffer[XI + 3] = AI
        } else this.buffer.push(II, LI, eI, AI)
      }
      shift(II, LI, eI, AI) {
        if (131072 & II) this.pushState(65535 & II, this.pos);
        else if (0 == (262144 & II)) {
          let XI = II,
            {
              parser: aI
            } = this.p;
          this.pos = AI;
          let KI = aI.stateFlag(XI, 1);
          !KI && (AI > eI || LI <= aI.maxNode) && (this.reducePos = AI), this.pushState(XI, KI ? eI : Math.min(eI, this.reducePos)), this.shiftContext(LI, eI), LI <= aI.maxNode && this.buffer.push(LI, eI, AI, 4)
        } else this.pos = AI, this.shiftContext(LI, eI), LI <= this.p.parser.maxNode && this.buffer.push(LI, eI, AI, 4)
      }
      apply(II, LI, eI, AI) {
        65536 & II ? this.reduce(II) : this.shift(II, LI, eI, AI)
      }
      useNode(II, LI) {
        let eI = this.p.reused.length - 1;
        (eI < 0 || this.p.reused[eI] != II) && (this.p.reused.push(II), eI++);
        let AI = this.pos;
        this.reducePos = this.pos = AI + II.length, this.pushState(LI, AI), this.buffer.push(eI, AI, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, II, this, this.p.stream.reset(this.pos - II.length)))
      }
      split() {
        let II = this,
          LI = II.buffer.length;
        for (; LI > 0 && II.buffer[LI - 2] > II.reducePos;) LI -= 4;
        let eI = II.buffer.slice(LI),
          AI = II.bufferBase + LI;
        for (; II && AI == II.bufferBase;) II = II.parent;
        return new XI(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, eI, AI, this.curContext, this.lookAhead, II)
      }
      recoverByDelete(II, LI) {
        let eI = II <= this.p.parser.maxNode;
        eI && this.storeNode(II, this.pos, LI, 4), this.storeNode(0, this.pos, LI, eI ? 8 : 4), this.pos = this.reducePos = LI, this.score -= 190
      }
      canShift(II) {
        for (let LI = new KI(this);;) {
          let eI = this.p.parser.stateSlot(LI.state, 4) || this.p.parser.hasAction(LI.state, II);
          if (0 == eI) return !1;
          if (0 == (65536 & eI)) return !0;
          LI.reduce(eI)
        }
      }
      recoverByInsert(II) {
        if (this.stack.length >= 300) return [];
        let LI = this.p.parser.nextStates(this.state);
        if (LI.length > 8 || this.stack.length >= 120) {
          let eI = [];
          for (let AI, XI = 0; XI < LI.length; XI += 2)(AI = LI[XI + 1]) != this.state && this.p.parser.hasAction(AI, II) && eI.push(LI[XI], AI);
          if (this.stack.length < 120)
            for (let II = 0; eI.length < 8 && II < LI.length; II += 2) {
              let AI = LI[II + 1];
              eI.some(((II, LI) => 1 & LI && II == AI)) || eI.push(LI[II], AI)
            }
          LI = eI
        }
        let eI = [];
        for (let AI = 0; AI < LI.length && eI.length < 4; AI += 2) {
          let II = LI[AI + 1];
          if (II == this.state) continue;
          let XI = this.split();
          XI.pushState(II, this.pos), XI.storeNode(0, XI.pos, XI.pos, 4, !0), XI.shiftContext(LI[AI], this.pos), XI.reducePos = this.pos, XI.score -= 200, eI.push(XI)
        }
        return eI
      }
      forceReduce() {
        let {
          parser: II
        } = this.p, LI = II.stateSlot(this.state, 5);
        if (0 == (65536 & LI)) return !1;
        if (!II.validAction(this.state, LI)) {
          let eI = LI >> 19,
            AI = 65535 & LI,
            XI = this.stack.length - 3 * eI;
          if (XI < 0 || II.getGoto(this.stack[XI], AI, !1) < 0) {
            let II = this.findForcedReduction();
            if (null == II) return !1;
            LI = II
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(LI), !0
      }
      findForcedReduction() {
        let {
          parser: II
        } = this.p, LI = [], eI = (AI, XI) => {
          if (!LI.includes(AI)) return LI.push(AI), II.allActions(AI, (LI => {
            if (393216 & LI);
            else if (65536 & LI) {
              let eI = (LI >> 19) - XI;
              if (eI > 1) {
                let AI = 65535 & LI,
                  XI = this.stack.length - 3 * eI;
                if (XI >= 0 && II.getGoto(this.stack[XI], AI, !1) >= 0) return eI << 19 | 65536 | AI
              }
            } else {
              let II = eI(LI, XI + 1);
              if (null != II) return II
            }
          }))
        };
        return eI(this.state, 0)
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
          parser: II
        } = this.p;
        return 65535 == II.data[II.stateSlot(this.state, 1)] && !II.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(II) {
        if (this.state != II.state || this.stack.length != II.stack.length) return !1;
        for (let LI = 0; LI < this.stack.length; LI += 3)
          if (this.stack[LI] != II.stack[LI]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(II) {
        return this.p.parser.dialect.flags[II]
      }
      shiftContext(II, LI) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, II, this, this.p.stream.reset(LI)))
      }
      reduceContext(II, LI) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, II, this, this.p.stream.reset(LI)))
      }
      emitContext() {
        let II = this.buffer.length - 1;
        (II < 0 || -3 != this.buffer[II]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let II = this.buffer.length - 1;
        (II < 0 || -4 != this.buffer[II]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(II) {
        if (II != this.curContext.context) {
          let LI = new aI(this.curContext.tracker, II);
          LI.hash != this.curContext.hash && this.emitContext(), this.curContext = LI
        }
      }
      setLookAhead(II) {
        return !(II <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = II, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class aI {
      constructor(II, LI) {
        this.tracker = II, this.context = LI, this.hash = II.strict ? II.hash(LI) : 0
      }
    }
    class KI {
      constructor(II) {
        this.start = II, this.state = II.state, this.stack = II.stack, this.base = this.stack.length
      }
      reduce(II) {
        let LI = 65535 & II,
          eI = II >> 19;
        0 == eI ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (eI - 1);
        let AI = this.start.p.parser.getGoto(this.stack[this.base - 3], LI, !0);
        this.state = AI
      }
    }
    class SI {
      constructor(II, LI, eI) {
        this.stack = II, this.pos = LI, this.index = eI, this.buffer = II.buffer, 0 == this.index && this.maybeNext()
      }
      static create(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.bufferBase + II.buffer.length;
        return new SI(II, LI, LI - II.bufferBase)
      }
      maybeNext() {
        let II = this.stack.parent;
        null != II && (this.index = this.stack.bufferBase - II.bufferBase, this.stack = II, this.buffer = II.buffer)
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
        return new SI(this.stack, this.pos, this.index)
      }
    }

    function fI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof II) return II;
      let eI = null;
      for (let AI = 0, XI = 0; AI < II.length;) {
        let aI = 0;
        for (;;) {
          let LI = II.charCodeAt(AI++),
            eI = !1;
          if (126 == LI) {
            aI = 65535;
            break
          }
          LI >= 92 && LI--, LI >= 34 && LI--;
          let XI = LI - 32;
          if (XI >= 46 && (XI -= 46, eI = !0), aI += XI, eI) break;
          aI *= 46
        }
        eI ? eI[XI++] = aI : eI = new LI(aI)
      }
      return eI
    }
    class GI {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const uI = new GI;
    class yI {
      constructor(II, LI) {
        this.input = II, this.cT = LI, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = uI, this.rangeIndex = 0, this.pos = this.chunkPos = LI[0].from, this.range = LI[0], this.end = LI[LI.length - 1].to, this.readNext()
      }
      resolveOffset(II, LI) {
        let eI = this.range,
          AI = this.rangeIndex,
          XI = this.pos + II;
        for (; XI < eI.from;) {
          if (!AI) return null;
          let II = this.cT[--AI];
          XI -= eI.from - II.to, eI = II
        }
        for (; LI < 0 ? XI > eI.to : XI >= eI.to;) {
          if (AI == this.cT.length - 1) return null;
          let II = this.cT[++AI];
          XI += II.from - eI.to, eI = II
        }
        return XI
      }
      clipPos(II) {
        if (II >= this.range.from && II < this.range.to) return II;
        for (let LI of this.cT)
          if (LI.to > II) return Math.max(II, LI.from);
        return this.end
      }
      peek(II) {
        let LI, eI, AI = this.chunkOff + II;
        if (AI >= 0 && AI < this.chunk.length) LI = this.pos + II, eI = this.chunk.charCodeAt(AI);
        else {
          let AI = this.resolveOffset(II, 1);
          if (null == AI) return -1;
          if (LI = AI, LI >= this.chunk2Pos && LI < this.chunk2Pos + this.chunk2.length) eI = this.chunk2.charCodeAt(LI - this.chunk2Pos);
          else {
            let II = this.rangeIndex,
              AI = this.range;
            for (; AI.to <= LI;) AI = this.cT[++II];
            this.chunk2 = this.input.chunk(this.chunk2Pos = LI), LI + this.chunk2.length > AI.to && (this.chunk2 = this.chunk2.slice(0, AI.to - LI)), eI = this.chunk2.charCodeAt(0)
          }
        }
        return LI >= this.token.lookAhead && (this.token.lookAhead = LI + 1), eI
      }
      acceptToken(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eI = LI ? this.resolveOffset(LI, -1) : this.pos;
        if (null == eI || eI < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = II, this.token.end = eI
      }
      acceptTokenTo(II, LI) {
        this.token.value = II, this.token.end = LI
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: II,
            chunkPos: LI
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = II, this.chunk2Pos = LI, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let II = this.input.chunk(this.pos),
            LI = this.pos + II.length;
          this.chunk = LI > this.range.to ? II.slice(0, this.range.to - this.pos) : II, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += II; this.pos + II >= this.range.to;) {
          if (this.rangeIndex == this.cT.length - 1) return this.setDone();
          II -= this.range.to - this.pos, this.range = this.cT[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += II, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.cT[this.rangeIndex = this.cT.length - 1], this.chunk = "", this.next = -1
      }
      reset(II, LI) {
        if (LI ? (this.token = LI, LI.start = II, LI.lookAhead = II + 1, LI.value = LI.extended = -1) : this.token = uI, this.pos != II) {
          if (this.pos = II, II == this.end) return this.setDone(), this;
          for (; II < this.range.from;) this.range = this.cT[--this.rangeIndex];
          for (; II >= this.range.to;) this.range = this.cT[++this.rangeIndex];
          II >= this.chunkPos && II < this.chunkPos + this.chunk.length ? this.chunkOff = II - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(II, LI) {
        if (II >= this.chunkPos && LI <= this.chunkPos + this.chunk.length) return this.chunk.slice(II - this.chunkPos, LI - this.chunkPos);
        if (II >= this.chunk2Pos && LI <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(II - this.chunk2Pos, LI - this.chunk2Pos);
        if (II >= this.range.from && LI <= this.range.to) return this.input.read(II, LI);
        let eI = "";
        for (let AI of this.cT) {
          if (AI.from >= LI) break;
          AI.to > II && (eI += this.input.read(Math.max(AI.from, II), Math.min(AI.to, LI)))
        }
        return eI
      }
    }
    class TI {
      constructor(II, LI) {
        this.data = II, this.id = LI
      }
      token(II, LI) {
        let {
          parser: eI
        } = LI.p;
        cI(this.data, II, LI, this.id, eI.data, eI.tokenPrecTable)
      }
    }
    TI.prototype.contextual = TI.prototype.fallback = TI.prototype.extend = !1;
    class HI {
      constructor(II, LI, eI) {
        this.precTable = LI, this.elseToken = eI, this.data = "string" == typeof II ? fI(II) : II
      }
      token(II, LI) {
        let eI = II.pos,
          AI = 0;
        for (;;) {
          let eI = II.next < 0,
            XI = II.resolveOffset(1, 1);
          if (cI(this.data, II, LI, 0, this.data, this.precTable), II.token.value > -1) break;
          if (null == this.elseToken) return;
          if (eI || AI++, null == XI) break;
          II.reset(XI, II.token)
        }
        AI && (II.reset(eI, II.token), II.acceptToken(this.elseToken, AI))
      }
    }
    HI.prototype.contextual = TI.prototype.fallback = TI.prototype.extend = !1;
    class vI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = II, this.contextual = !!LI.contextual, this.fallback = !!LI.fallback, this.extend = !!LI.extend
      }
    }

    function cI(II, LI, eI, AI, XI, aI) {
      let KI = 0,
        SI = 1 << AI,
        {
          dialect: fI
        } = eI.p.parser;
      II: for (; 0 != (SI & II[KI]);) {
        let eI = II[KI + 1];
        for (let yI = KI + 3; yI < eI; yI += 2)
          if ((II[yI + 1] & SI) > 0) {
            let eI = II[yI];
            if (fI.allows(eI) && (-1 == LI.token.value || LI.token.value == eI || BI(eI, LI.token.value, XI, aI))) {
              LI.acceptToken(eI);
              break
            }
          } let AI = LI.next,
          GI = 0,
          uI = II[KI + 2];
        if (!(LI.next < 0 && uI > GI && 65535 == II[eI + 3 * uI - 3])) {
          for (; GI < uI;) {
            let XI = GI + uI >> 1,
              aI = eI + XI + (XI << 1),
              SI = II[aI],
              fI = II[aI + 1] || 65536;
            if (AI < SI) uI = XI;
            else {
              if (!(AI >= fI)) {
                KI = II[aI + 2], LI.advance();
                continue II
              }
              GI = XI + 1
            }
          }
          break
        }
        KI = II[eI + 3 * uI - 1]
      }
    }

    function JI(II, LI, eI) {
      for (let AI, XI = LI; 65535 != (AI = II[XI]); XI++)
        if (AI == eI) return XI - LI;
      return -1
    }

    function BI(II, LI, eI, AI) {
      let XI = JI(eI, AI, LI);
      return XI < 0 || JI(eI, AI, II) < XI
    }
    const hI = "undefined" != typeof process && {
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
    let pI = null;

    function zI(II, LI, eI) {
      let XI = II.cursor(AI.g.IncludeAnonymous);
      for (XI.moveTo(LI);;)
        if (!(eI < 0 ? XI.childBefore(LI) : XI.childAfter(LI)))
          for (;;) {
            if ((eI < 0 ? XI.to < LI : XI.from > LI) && !XI.type.isError) return eI < 0 ? Math.max(0, Math.min(XI.to - 1, LI - 25)) : Math.min(II.length, Math.max(XI.from + 1, LI + 25));
            if (eI < 0 ? XI.prevSibling() : XI.nextSibling()) break;
            if (!XI.parent()) return eI < 0 ? 0 : II.length
          }
    }
    class dI {
      constructor(II, LI) {
        this.fragments = II, this.nodeSet = LI, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let II = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (II) {
          for (this.safeFrom = II.openStart ? zI(II.tree, II.from + II.offset, 1) - II.offset : II.from, this.safeTo = II.openEnd ? zI(II.tree, II.to + II.offset, -1) - II.offset : II.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(II.tree), this.start.push(-II.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(II) {
        if (II < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= II;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let LI = this.trees.length - 1;
          if (LI < 0) return this.nextFragment(), null;
          let eI = this.trees[LI],
            XI = this.index[LI];
          if (XI == eI.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let aI = eI.children[XI],
            KI = this.start[LI] + eI.positions[XI];
          if (KI > II) return this.nextStart = KI, null;
          if (aI instanceof AI.t) {
            if (KI == II) {
              if (KI < this.safeFrom) return null;
              let II = KI + aI.length;
              if (II <= this.safeTo) {
                let LI = aI.prop(AI.i.lookAhead);
                if (!LI || II + LI < this.fragment.to) return aI
              }
            }
            this.index[LI]++, KI + aI.length >= Math.max(this.safeFrom, II) && (this.trees.push(aI), this.start.push(KI), this.index.push(0))
          } else this.index[LI]++, this.nextStart = KI + aI.length
        }
      }
    }
    class CI {
      constructor(II, LI) {
        this.stream = LI, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = II.tokenizers.map((II => new GI))
      }
      getActions(II) {
        let LI = 0,
          eI = null,
          {
            parser: AI
          } = II.p,
          {
            tokenizers: XI
          } = AI,
          aI = AI.stateSlot(II.state, 3),
          KI = II.curContext ? II.curContext.hash : 0,
          SI = 0;
        for (let fI = 0; fI < XI.length; fI++) {
          if (0 == (1 << fI & aI)) continue;
          let AI = XI[fI],
            GI = this.tokens[fI];
          if ((!eI || AI.fallback) && ((AI.contextual || GI.start != II.pos || GI.mask != aI || GI.context != KI) && (this.updateCachedToken(GI, AI, II), GI.mask = aI, GI.context = KI), GI.lookAhead > GI.end + 25 && (SI = Math.max(GI.lookAhead, SI)), 0 != GI.value)) {
            let XI = LI;
            if (GI.extended > -1 && (LI = this.addActions(II, GI.extended, GI.end, LI)), LI = this.addActions(II, GI.value, GI.end, LI), !AI.extend && (eI = GI, LI > XI)) break
          }
        }
        for (; this.actions.length > LI;) this.actions.pop();
        return SI && II.setLookAhead(SI), eI || II.pos != this.stream.end || (eI = new GI, eI.value = II.p.parser.eofTerm, eI.start = eI.end = II.pos, LI = this.addActions(II, eI.value, eI.end, LI)), this.mainToken = eI, this.actions
      }
      getMainToken(II) {
        if (this.mainToken) return this.mainToken;
        let LI = new GI,
          {
            pos: eI,
            p: AI
          } = II;
        return LI.start = eI, LI.end = Math.min(eI + 1, AI.stream.end), LI.value = eI == AI.stream.end ? AI.parser.eofTerm : 0, LI
      }
      updateCachedToken(II, LI, eI) {
        let AI = this.stream.clipPos(eI.pos);
        if (LI.token(this.stream.reset(AI, II), eI), II.value > -1) {
          let {
            parser: LI
          } = eI.p;
          for (let AI = 0; AI < LI.specialized.length; AI++)
            if (LI.specialized[AI] == II.value) {
              let XI = LI.specializers[AI](this.stream.read(II.start, II.end), eI);
              if (XI >= 0 && eI.p.parser.dialect.allows(XI >> 1)) {
                0 == (1 & XI) ? II.value = XI >> 1 : II.extended = XI >> 1;
                break
              }
            }
        } else II.value = 0, II.end = this.stream.clipPos(AI + 1)
      }
      putAction(II, LI, eI, AI) {
        for (let XI = 0; XI < AI; XI += 3)
          if (this.actions[XI] == II) return AI;
        return this.actions[AI++] = II, this.actions[AI++] = LI, this.actions[AI++] = eI, AI
      }
      addActions(II, LI, eI, AI) {
        let {
          state: XI
        } = II, {
          parser: aI
        } = II.p, {
          data: KI
        } = aI;
        for (let SI = 0; SI < 2; SI++)
          for (let II = aI.stateSlot(XI, SI ? 2 : 1);; II += 3) {
            if (65535 == KI[II]) {
              if (1 != KI[II + 1]) {
                0 == AI && 2 == KI[II + 1] && (AI = this.putAction(FI(KI, II + 2), LI, eI, AI));
                break
              }
              II = FI(KI, II + 2)
            }
            KI[II] == LI && (AI = this.putAction(FI(KI, II + 1), LI, eI, AI))
          }
        return AI
      }
    }
    class wI {
      constructor(II, LI, eI, AI) {
        this.parser = II, this.input = LI, this.cT = AI, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new yI(LI, AI), this.tokens = new CI(II, this.stream), this.topTerm = II.top[1];
        let {
          from: aI
        } = AI[0];
        this.stacks = [XI.start(this, II.top[0], aI)], this.fragments = eI.length && this.stream.end - aI > 4 * II.bufferLength ? new dI(eI, II.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let II, LI, eI = this.stacks,
          AI = this.minStackPos,
          XI = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == eI.length) {
          let [II] = eI;
          for (; II.forceReduce() && II.stack.length && II.stack[II.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let aI = 0; aI < eI.length; aI++) {
          let KI = eI[aI];
          for (;;) {
            if (this.tokens.mainToken = null, KI.pos > AI) XI.push(KI);
            else {
              if (this.advanceStack(KI, XI, eI)) continue;
              {
                II || (II = [], LI = []), II.push(KI);
                let eI = this.tokens.getMainToken(KI);
                LI.push(eI.value, eI.end)
              }
            }
            break
          }
        }
        if (!XI.length) {
          let LI = II && function(II) {
            let LI = null;
            for (let eI of II) {
              let II = eI.p.stoppedAt;
              (eI.pos == eI.p.stream.end || null != II && eI.pos > II) && eI.p.parser.stateFlag(eI.state, 2) && (!LI || LI.score < eI.score) && (LI = eI)
            }
            return LI
          }(II);
          if (LI) return hI && console.log("Finish with " + this.stackID(LI)), this.stackToTree(LI);
          if (this.parser.strict) throw hI && II && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + AI);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && II) {
          let eI = null != this.stoppedAt && II[0].pos > this.stoppedAt ? II[0] : this.runRecovery(II, LI, XI);
          if (eI) return hI && console.log("Force-finish " + this.stackID(eI)), this.stackToTree(eI.forceAll())
        }
        if (this.recovering) {
          let II = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (XI.length > II)
            for (XI.sort(((II, LI) => LI.score - II.score)); XI.length > II;) XI.pop();
          XI.some((II => II.reducePos > AI)) && this.recovering--
        } else if (XI.length > 1) {
          II: for (let II = 0; II < XI.length - 1; II++) {
            let LI = XI[II];
            for (let eI = II + 1; eI < XI.length; eI++) {
              let AI = XI[eI];
              if (LI.sameState(AI) || LI.buffer.length > 500 && AI.buffer.length > 500) {
                if (!((LI.score - AI.score || LI.buffer.length - AI.buffer.length) > 0)) {
                  XI.splice(II--, 1);
                  continue II
                }
                XI.splice(eI--, 1)
              }
            }
          }
          XI.length > 12 && (XI.sort(((II, LI) => LI.score - II.score)), XI.splice(12, XI.length - 12))
        }
        this.minStackPos = XI[0].pos;
        for (let aI = 1; aI < XI.length; aI++) XI[aI].pos < this.minStackPos && (this.minStackPos = XI[aI].pos);
        return null
      }
      stopAt(II) {
        if (null != this.stoppedAt && this.stoppedAt < II) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = II
      }
      advanceStack(II, LI, eI) {
        let XI = II.pos,
          {
            parser: aI
          } = this,
          KI = hI ? this.stackID(II) + " -> " : "";
        if (null != this.stoppedAt && XI > this.stoppedAt) return II.forceReduce() ? II : null;
        if (this.fragments) {
          let LI = II.curContext && II.curContext.tracker.strict,
            eI = LI ? II.curContext.hash : 0;
          for (let SI = this.fragments.nodeAt(XI); SI;) {
            let XI = this.parser.nodeSet.types[SI.type.id] == SI.type ? aI.getGoto(II.state, SI.type.id) : -1;
            if (XI > -1 && SI.length && (!LI || (SI.prop(AI.i.contextHash) || 0) == eI)) return II.useNode(SI, XI), hI && console.log(KI + this.stackID(II) + ` (via reuse of ${aI.getName(SI.type.id)})`), !0;
            if (!(SI instanceof AI.t) || 0 == SI.children.length || SI.positions[0] > 0) break;
            let fI = SI.children[0];
            if (!(fI instanceof AI.t && 0 == SI.positions[0])) break;
            SI = fI
          }
        }
        let SI = aI.stateSlot(II.state, 4);
        if (SI > 0) return II.reduce(SI), hI && console.log(KI + this.stackID(II) + ` (via always-reduce ${aI.getName(65535&SI)})`), !0;
        if (II.stack.length >= 8400)
          for (; II.stack.length > 6e3 && II.forceReduce(););
        let fI = this.tokens.getActions(II);
        for (let AI = 0; AI < fI.length;) {
          let SI = fI[AI++],
            GI = fI[AI++],
            uI = fI[AI++],
            yI = AI == fI.length || !eI,
            TI = yI ? II : II.split(),
            HI = this.tokens.mainToken;
          if (TI.apply(SI, GI, HI ? HI.start : TI.pos, uI), hI && console.log(KI + this.stackID(TI) + ` (via ${0==(65536&SI)?"shift":`reduce of ${aI.getName(65535&SI)}`} for ${aI.getName(GI)} @ ${XI}${TI==II?"":", split"})`), yI) return !0;
          TI.pos > XI ? LI.push(TI) : eI.push(TI)
        }
        return !1
      }
      advanceFully(II, LI) {
        let eI = II.pos;
        for (;;) {
          if (!this.advanceStack(II, null, null)) return !1;
          if (II.pos > eI) return mI(II, LI), !0
        }
      }
      runRecovery(II, LI, eI) {
        let AI = null,
          XI = !1;
        for (let aI = 0; aI < II.length; aI++) {
          let KI = II[aI],
            SI = LI[aI << 1],
            fI = LI[1 + (aI << 1)],
            GI = hI ? this.stackID(KI) + " -> " : "";
          if (KI.deadEnd) {
            if (XI) continue;
            if (XI = !0, KI.restart(), hI && console.log(GI + this.stackID(KI) + " (restarted)"), this.advanceFully(KI, eI)) continue
          }
          let uI = KI.split(),
            yI = GI;
          for (let II = 0; II < 10 && uI.forceReduce(); II++) {
            if (hI && console.log(yI + this.stackID(uI) + " (via force-reduce)"), this.advanceFully(uI, eI)) break;
            hI && (yI = this.stackID(uI) + " -> ")
          }
          for (let II of KI.recoverByInsert(SI)) hI && console.log(GI + this.stackID(II) + " (via recover-insert)"), this.advanceFully(II, eI);
          this.stream.end > KI.pos ? (fI == KI.pos && (fI++, SI = 0), KI.recoverByDelete(SI, fI), hI && console.log(GI + this.stackID(KI) + ` (via recover-delete ${this.parser.getName(SI)})`), mI(KI, eI)) : (!AI || AI.score < uI.score) && (AI = uI)
        }
        return AI
      }
      stackToTree(II) {
        return II.close(), AI.t.build({
          buffer: SI.create(II),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.cT[0].from,
          length: II.pos - this.cT[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(II) {
        let LI = (pI || (pI = new WeakMap)).get(II);
        return LI || pI.set(II, LI = String.fromCodePoint(this.nextStackID++)), LI + II
      }
    }

    function mI(II, LI) {
      for (let eI = 0; eI < LI.length; eI++) {
        let AI = LI[eI];
        if (AI.pos == II.pos && AI.sameState(II)) return void(LI[eI].score < II.score && (LI[eI] = II))
      }
      LI.push(II)
    }
    class UI {
      constructor(II, LI, eI) {
        this.source = II, this.flags = LI, this.disabled = eI
      }
      allows(II) {
        return !this.disabled || 0 == this.disabled[II]
      }
    }
    const sI = II => II;
    class WI extends AI.q {
      constructor(II) {
        if (super(), this.wrappers = [], 14 != II.version) throw new RangeError(`Parser version (${II.version}) doesn't match runtime version (14)`);
        let LI = II.nodeNames.split(" ");
        this.minRepeatTerm = LI.length;
        for (let AI = 0; AI < II.repeatNodeCount; AI++) LI.push("");
        let eI = Object.keys(II.topRules).map((LI => II.topRules[LI][1])),
          XI = [];
        for (let AI = 0; AI < LI.length; AI++) XI.push([]);

        function aI(II, LI, eI) {
          XI[II].push([LI, LI.deserialize(String(eI))])
        }
        if (II.nodeProps)
          for (let SI of II.nodeProps) {
            let II = SI[0];
            "string" == typeof II && (II = AI.i[II]);
            for (let LI = 1; LI < SI.length;) {
              let eI = SI[LI++];
              if (eI >= 0) aI(eI, II, SI[LI++]);
              else {
                let AI = SI[LI + -eI];
                for (let XI = -eI; XI > 0; XI--) aI(SI[LI++], II, AI);
                LI++
              }
            }
          }
        this.nodeSet = new AI.k(LI.map(((LI, aI) => AI.m.define({
          name: aI >= this.minRepeatTerm ? void 0 : LI,
          id: aI,
          props: XI[aI],
          top: eI.indexOf(aI) > -1,
          error: 0 == aI,
          skipped: II.skippedNodes && II.skippedNodes.indexOf(aI) > -1
        })))), II.propSources && (this.nodeSet = this.nodeSet.extend(...II.propSources)), this.strict = !1, this.bufferLength = AI.c;
        let KI = fI(II.tokenData);
        this.context = II.context, this.specializerSpecs = II.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let AI = 0; AI < this.specializerSpecs.length; AI++) this.specialized[AI] = this.specializerSpecs[AI].term;
        this.specializers = this.specializerSpecs.map(lI), this.states = fI(II.states, Uint32Array), this.data = fI(II.stateData), this.goto = fI(II.goto), this.maxTerm = II.maxTerm, this.tokenizers = II.tokenizers.map((II => "number" == typeof II ? new TI(KI, II) : II)), this.topRules = II.topRules, this.dialects = II.dialects || {}, this.dynamicPrecedences = II.dynamicPrecedences || null, this.tokenPrecTable = II.tokenPrec, this.termNames = II.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(II, LI, eI) {
        let AI = new wI(this, II, LI, eI);
        for (let XI of this.wrappers) AI = XI(AI, II, LI, eI);
        return AI
      }
      getGoto(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AI = this.goto;
        if (LI >= AI[0]) return -1;
        for (let XI = AI[LI + 1];;) {
          let LI = AI[XI++],
            aI = 1 & LI,
            KI = AI[XI++];
          if (aI && eI) return KI;
          for (let eI = XI + (LI >> 1); XI < eI; XI++)
            if (AI[XI] == II) return KI;
          if (aI) return -1
        }
      }
      hasAction(II, LI) {
        let eI = this.data;
        for (let AI = 0; AI < 2; AI++)
          for (let XI, aI = this.stateSlot(II, AI ? 2 : 1);; aI += 3) {
            if (65535 == (XI = eI[aI])) {
              if (1 != eI[aI + 1]) {
                if (2 == eI[aI + 1]) return FI(eI, aI + 2);
                break
              }
              XI = eI[aI = FI(eI, aI + 2)]
            }
            if (XI == LI || 0 == XI) return FI(eI, aI + 1)
          }
        return 0
      }
      stateSlot(II, LI) {
        return this.states[6 * II + LI]
      }
      stateFlag(II, LI) {
        return (this.stateSlot(II, 0) & LI) > 0
      }
      validAction(II, LI) {
        return !!this.allActions(II, (II => II == LI || null))
      }
      allActions(II, LI) {
        let eI = this.stateSlot(II, 4),
          AI = eI ? LI(eI) : void 0;
        for (let XI = this.stateSlot(II, 1); null == AI; XI += 3) {
          if (65535 == this.data[XI]) {
            if (1 != this.data[XI + 1]) break;
            XI = FI(this.data, XI + 2)
          }
          AI = LI(FI(this.data, XI + 1))
        }
        return AI
      }
      nextStates(II) {
        let LI = [];
        for (let eI = this.stateSlot(II, 1);; eI += 3) {
          if (65535 == this.data[eI]) {
            if (1 != this.data[eI + 1]) break;
            eI = FI(this.data, eI + 2)
          }
          if (0 == (1 & this.data[eI + 2])) {
            let II = this.data[eI + 1];
            LI.some(((LI, eI) => 1 & eI && LI == II)) || LI.push(this.data[eI], II)
          }
        }
        return LI
      }
      configure(II) {
        let LI = Object.assign(Object.create(WI.prototype), this);
        if (II.props && (LI.nodeSet = this.nodeSet.extend(...II.props)), II.top) {
          let eI = this.topRules[II.top];
          if (!eI) throw new RangeError(`Invalid top rule name ${II.top}`);
          LI.top = eI
        }
        return II.tokenizers && (LI.tokenizers = this.tokenizers.map((LI => {
          let eI = II.tokenizers.find((II => II.from == LI));
          return eI ? eI.to : LI
        }))), II.specializers && (LI.specializers = this.specializers.slice(), LI.specializerSpecs = this.specializerSpecs.map(((eI, AI) => {
          let XI = II.specializers.find((II => II.from == eI.external));
          if (!XI) return eI;
          let aI = Object.assign(Object.assign({}, eI), {
            external: XI.to
          });
          return LI.specializers[AI] = lI(aI), aI
        }))), II.contextTracker && (LI.context = II.contextTracker), II.dialect && (LI.dialect = this.parseDialect(II.dialect)), null != II.strict && (LI.strict = II.strict), II.wrap && (LI.wrappers = LI.wrappers.concat(II.wrap)), null != II.bufferLength && (LI.bufferLength = II.bufferLength), LI
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(II) {
        return this.termNames ? this.termNames[II] : String(II <= this.maxNode && this.nodeSet.types[II].name || II)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(II) {
        let LI = this.dynamicPrecedences;
        return null == LI ? 0 : LI[II] || 0
      }
      parseDialect(II) {
        let LI = Object.keys(this.dialects),
          eI = LI.map((() => !1));
        if (II)
          for (let XI of II.split(" ")) {
            let II = LI.indexOf(XI);
            II >= 0 && (eI[II] = !0)
          }
        let AI = null;
        for (let XI = 0; XI < LI.length; XI++)
          if (!eI[XI])
            for (let II, eI = this.dialects[LI[XI]]; 65535 != (II = this.data[eI++]);)(AI || (AI = new Uint8Array(this.maxTerm + 1)))[II] = 1;
        return new UI(II, eI, AI)
      }
      static deserialize(II) {
        return new WI(II)
      }
    }

    function FI(II, LI) {
      return II[LI] | II[LI + 1] << 16
    }

    function lI(II) {
      if (II.external) {
        let LI = II.extend ? 1 : 0;
        return (eI, AI) => II.external(eI, AI) << 1 | LI
      }
      return II.get
    }
    var nI = eI(54711);
    const DI = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      OI = new class {
        constructor(II) {
          this.start = II.start, this.shift = II.shift || sI, this.reduce = II.reduce || sI, this.reuse = II.reuse || sI, this.hash = II.hash || (() => 0), this.strict = !1 !== II.strict
        }
      }({
        start: !1,
        shift: (II, LI) => 5 == LI || 6 == LI || 320 == LI ? II : 321 == LI,
        strict: !1
      }),
      MI = new vI(((II, LI) => {
        let {
          next: eI
        } = II;
        (125 == eI || -1 == eI || LI.context) && II.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      NI = new vI(((II, LI) => {
        let eI, {
          next: AI
        } = II;
        DI.indexOf(AI) > -1 || (47 != AI || 47 != (eI = II.peek(1)) && 42 != eI) && (125 == AI || 59 == AI || -1 == AI || LI.context || II.acceptToken(316))
      }), {
        contextual: !0
      }),
      ZI = new vI(((II, LI) => {
        91 != II.next || LI.context || II.acceptToken(317)
      }), {
        contextual: !0
      }),
      jI = new vI(((II, LI) => {
        let {
          next: eI
        } = II;
        if (43 == eI || 45 == eI) {
          if (II.advance(), eI == II.next) {
            II.advance();
            let eI = !LI.context && LI.canShift(1);
            II.acceptToken(eI ? 1 : 2)
          }
        } else 63 == eI && 46 == II.peek(1) && (II.advance(), II.advance(), (II.next < 48 || II.next > 57) && II.acceptToken(3))
      }), {
        contextual: !0
      });

    function QI(II, LI) {
      return II >= 65 && II <= 90 || II >= 97 && II <= 122 || 95 == II || II >= 192 || !LI && II >= 48 && II <= 57
    }
    const iI = new vI(((II, LI) => {
        if (60 != II.next || !LI.dialectEnabled(0)) return;
        if (II.advance(), 47 == II.next) return;
        let eI = 0;
        for (; DI.indexOf(II.next) > -1;) II.advance(), eI++;
        if (QI(II.next, !0)) {
          for (II.advance(), eI++; QI(II.next, !1);) II.advance(), eI++;
          for (; DI.indexOf(II.next) > -1;) II.advance(), eI++;
          if (44 == II.next) return;
          for (let LI = 0;; LI++) {
            if (7 == LI) {
              if (!QI(II.next, !0)) return;
              break
            }
            if (II.next != "extends".charCodeAt(LI)) break;
            II.advance(), eI++
          }
        }
        II.acceptToken(4, -eI)
      })),
      VI = (0, nI.c)({
        "get set async static": nI.i.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": nI.i.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": nI.i.operatorKeyword,
        "let var const using function class extends": nI.i.definitionKeyword,
        "import export from": nI.i.moduleKeyword,
        "with debugger new": nI.i.keyword,
        TemplateString: nI.i.special(nI.i.string),
        super: nI.i.atom,
        BooleanLiteral: nI.i.bool,
        this: nI.i.self,
        null: nI.i.null,
        Star: nI.i.modifier,
        VariableName: nI.i.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": nI.i.function(nI.i.variableName),
        VariableDefinition: nI.i.definition(nI.i.variableName),
        Label: nI.i.labelName,
        PropertyName: nI.i.propertyName,
        PrivatePropertyName: nI.i.special(nI.i.propertyName),
        "CallExpression/MemberExpression/PropertyName": nI.i.function(nI.i.propertyName),
        "FunctionDeclaration/VariableDefinition": nI.i.function(nI.i.definition(nI.i.variableName)),
        "ClassDeclaration/VariableDefinition": nI.i.definition(nI.i.className),
        "NewExpression/VariableName": nI.i.className,
        PropertyDefinition: nI.i.definition(nI.i.propertyName),
        PrivatePropertyDefinition: nI.i.definition(nI.i.special(nI.i.propertyName)),
        UpdateOp: nI.i.updateOperator,
        "LineComment Hashbang": nI.i.lineComment,
        BlockComment: nI.i.blockComment,
        Number: nI.i.number,
        String: nI.i.string,
        Escape: nI.i.escape,
        ArithOp: nI.i.arithmeticOperator,
        LogicOp: nI.i.logicOperator,
        BitOp: nI.i.bitwiseOperator,
        CompareOp: nI.i.compareOperator,
        RegExp: nI.i.regexp,
        Equals: nI.i.definitionOperator,
        Arrow: nI.i.function(nI.i.punctuation),
        ": Spread": nI.i.punctuation,
        "( )": nI.i.paren,
        "[ ]": nI.i.squareBracket,
        "{ }": nI.i.brace,
        "InterpolationStart InterpolationEnd": nI.i.special(nI.i.brace),
        ".": nI.i.derefOperator,
        ", ;": nI.i.separator,
        "@": nI.i.meta,
        TypeName: nI.i.typeName,
        TypeDefinition: nI.i.definition(nI.i.typeName),
        "type enum interface implements namespace module declare": nI.i.definitionKeyword,
        "abstract global Privacy readonly override": nI.i.modifier,
        "is keyof unique infer asserts": nI.i.operatorKeyword,
        JSXAttributeValue: nI.i.attributeValue,
        JSXText: nI.i.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": nI.i.angleBracket,
        "JSXIdentifier JSXNameSpacedName": nI.i.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": nI.i.attributeName,
        "JSXBuiltin/JSXIdentifier": nI.i.standard(nI.i.tagName)
      }),
      EI = {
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
      xI = {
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
      YI = {
        __proto__: null,
        "<": 193
      },
      rI = WI.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: OI,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [VI],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [NI, ZI, jI, iI, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, MI, new HI("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new HI("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: II => EI[II] || -1
        }, {
          term: 343,
          get: II => xI[II] || -1
        }, {
          term: 95,
          get: II => YI[II] || -1
        }],
        tokenPrec: 15201
      });
    var RI = eI(54700),
      qI = eI(54678),
      tI = eI(54685),
      gI = eI(54676);
    const PI = [(0, gI.n)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, gI.n)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, gI.n)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, gI.n)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, gI.n)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, gI.n)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, gI.n)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, gI.n)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, gI.n)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, gI.n)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, gI.n)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      bI = PI.concat([(0, gI.n)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, gI.n)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, gI.n)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      kI = new AI.p,
      oI = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function IL(II) {
      return (LI, eI) => {
        let AI = LI.node.getChild("VariableDefinition");
        return AI && eI(AI, II), !0
      }
    }
    const LL = ["FunctionDeclaration"],
      eL = {
        FunctionDeclaration: IL("function"),
        ClassDeclaration: IL("class"),
        ClassExpression: () => !0,
        EnumDeclaration: IL("constant"),
        TypeAliasDeclaration: IL("type"),
        NamespaceDeclaration: IL("namespace"),
        VariableDefinition(II, LI) {
          II.matchContext(LL) || LI(II, "variable")
        },
        TypeDefinition(II, LI) {
          LI(II, "type")
        },
        __proto__: null
      };

    function AL(II, LI) {
      let eI = kI.get(LI);
      if (eI) return eI;
      let XI = [],
        aI = !0;

      function KI(LI, eI) {
        let AI = II.sliceString(LI.from, LI.to);
        XI.push({
          label: AI,
          type: eI
        })
      }
      return LI.cursor(AI.g.IncludeAnonymous).iterate((LI => {
        if (aI) aI = !1;
        else if (LI.name) {
          let II = eL[LI.name];
          if (II && II(LI, KI) || oI.has(LI.name)) return !1
        } else if (LI.to - LI.from > 8192) {
          for (let eI of AL(II, LI.node)) XI.push(eI);
          return !1
        }
      })), kI.set(LI, XI), XI
    }
    const XL = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      aL = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function KL(II) {
      let LI = (0, RI.Bb)(II.state).resolveInner(II.pos, -1);
      if (aL.indexOf(LI.name) > -1) return null;
      let eI = "VariableName" == LI.name || LI.to - LI.from < 20 && XL.test(II.state.sliceDoc(LI.from, LI.to));
      if (!eI && !II.explicit) return null;
      let AI = [];
      for (let XI = LI; XI; XI = XI.parent) oI.has(XI.name) && (AI = AI.concat(AL(II.state.doc, XI)));
      return {
        options: AI,
        from: eI ? LI.from : II.pos,
        validFor: XL
      }
    }
    const SL = RI.k.define({
        name: "javascript",
        parser: rI.configure({
          props: [RI.db.add({
            IfStatement: (0, RI.w)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, RI.w)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: RI.G,
            SwitchBody: II => {
              let LI = II.textAfter,
                eI = /^\s*\}/.test(LI),
                AI = /^\s*(case|default)\b/.test(LI);
              return II.baseIndent + (eI ? 0 : AI ? 1 : 2) * II.unit
            },
            Block: (0, RI.E)({
              closing: "}"
            }),
            ArrowFunction: II => II.baseIndent + II.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, RI.w)({
              except: /^\s*{/
            }),
            JSXElement(II) {
              let LI = /^\s*<\//.test(II.textAfter);
              return II.lineIndent(II.node.from) + (LI ? 0 : II.unit)
            },
            JSXEscape(II) {
              let LI = /\s*\}/.test(II.textAfter);
              return II.lineIndent(II.node.from) + (LI ? 0 : II.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": II => II.column(II.node.from) + II.unit
          }), RI.S.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": RI.N,
            BlockComment: II => ({
              from: II.from + 2,
              to: II.to - 2
            }),
            JSXElement(II) {
              let LI = II.firstChild;
              if (!LI || "JSXSelfClosingTag" == LI.name) return null;
              let eI = II.lastChild;
              return {
                from: LI.to,
                to: eI.type.isError ? II.to : eI.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(II) {
              var LI;
              let eI = null === (LI = II.firstChild) || void 0 === LI ? void 0 : LI.nextSibling,
                AI = II.lastChild;
              return !eI || eI.type.isError ? null : {
                from: eI.to,
                to: AI.type.isError ? II.to : AI.from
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
      fL = {
        test: II => /^JSX/.test(II.name),
        facet: (0, RI.A)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      GL = SL.configure({
        dialect: "ts"
      }, "typescript"),
      uL = SL.configure({
        dialect: "jsx",
        props: [RI.tb.add((II => II.isTop ? [fL] : void 0))]
      }),
      yL = SL.configure({
        dialect: "jsx ts",
        props: [RI.tb.add((II => II.isTop ? [fL] : void 0))]
      }, "typescript");
    let TL = II => ({
      label: II,
      type: "keyword"
    });
    const HL = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(TL),
      vL = HL.concat(["declare", "implements", "private", "protected", "public"].map(TL));

    function cL() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        LI = II.jsx ? II.typescript ? yL : uL : II.typescript ? GL : SL,
        eI = II.typescript ? bI.concat(vL) : PI.concat(HL);
      return new RI.o(LI, [SL.data.of({
        autocomplete: (0, gI.l)(aL, (0, gI.h)(eI))
      }), SL.data.of({
        autocomplete: KL
      }), II.jsx ? hL : []])
    }

    function JL(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II.length;
      for (let AI = null === LI || void 0 === LI ? void 0 : LI.firstChild; AI; AI = AI.nextSibling)
        if ("JSXIdentifier" == AI.name || "JSXBuiltin" == AI.name || "JSXNamespacedName" == AI.name || "JSXMemberExpression" == AI.name) return II.sliceString(AI.from, Math.min(AI.to, eI));
      return ""
    }
    const BL = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      hL = tI.i.inputHandler.of(((II, LI, eI, AI, XI) => {
        if ((BL ? II.composing : II.compositionStarted) || II.state.readOnly || LI != eI || ">" != AI && "/" != AI || !SL.isActiveAt(II.state, LI, -1)) return !1;
        let aI = XI(),
          {
            state: KI
          } = aI,
          SI = KI.changeByRange((II => {
            var LI;
            let eI, {
                head: XI
              } = II,
              aI = (0, RI.Bb)(KI).resolveInner(XI - 1, -1);
            if ("JSXStartTag" == aI.name && (aI = aI.parent), KI.doc.sliceString(XI - 1, XI) != AI || "JSXAttributeValue" == aI.name && aI.to > XI);
            else {
              if (">" == AI && "JSXFragmentTag" == aI.name) return {
                range: II,
                changes: {
                  from: XI,
                  insert: "</>"
                }
              };
              if ("/" == AI && "JSXStartCloseTag" == aI.name) {
                let II = aI.parent,
                  AI = II.parent;
                if (AI && II.from == XI - 2 && ((eI = JL(KI.doc, AI.firstChild, XI)) || "JSXFragmentTag" == (null === (LI = AI.firstChild) || void 0 === LI ? void 0 : LI.name))) {
                  let II = `${eI}>`;
                  return {
                    range: qI.m.cursor(XI + II.length, -1),
                    changes: {
                      from: XI,
                      insert: II
                    }
                  }
                }
              } else if (">" == AI) {
                let LI = function(II) {
                  for (;;) {
                    if ("JSXOpenTag" == II.name || "JSXSelfClosingTag" == II.name || "JSXFragmentTag" == II.name) return II;
                    if ("JSXEscape" == II.name || !II.parent) return null;
                    II = II.parent
                  }
                }(aI);
                if (LI && "JSXOpenTag" == LI.name && !/^\/?>|^<\//.test(KI.doc.sliceString(XI, XI + 2)) && (eI = JL(KI.doc, LI, XI))) return {
                  range: II,
                  changes: {
                    from: XI,
                    insert: `</${eI}>`
                  }
                }
              }
            }
            return {
              range: II
            }
          }));
        return !SI.changes.empty && (II.dispatch([aI, KI.update(SI, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54700: (II, LI, eI) => {
    eI.d(LI, {
      A: () => uI,
      Bb: () => cI,
      E: () => EI,
      G: () => YI,
      J: () => hL,
      N: () => PI,
      R: () => GL,
      S: () => gI,
      W: () => BI,
      Z: () => nI,
      ab: () => OI,
      db: () => NI,
      e: () => zL,
      gb: () => qI,
      h: () => MI,
      jb: () => DI,
      k: () => vI,
      nb: () => lI,
      o: () => WI,
      rb: () => xL,
      s: () => QL,
      tb: () => yI,
      vb: () => mL,
      w: () => rI,
      x: () => WL,
      xb: () => JI
    });
    var AI, XI = eI(54709),
      aI = eI(54678),
      KI = eI(54685),
      SI = eI(54711),
      fI = eI(54693);
    const GI = new XI.i;

    function uI(II) {
      return aI.t.define({
        combine: II ? LI => LI.concat(II) : void 0
      })
    }
    const yI = new XI.i;
    class TI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = II, this.name = AI, aI.p.prototype.hasOwnProperty("tree") || Object.defineProperty(aI.p.prototype, "tree", {
          get() {
            return cI(this)
          }
        }), this.parser = LI, this.extension = [sI.of(this), aI.p.languageData.of(((II, LI, eI) => {
          let AI = HI(II, LI, eI),
            XI = AI.type.prop(GI);
          if (!XI) return [];
          let aI = II.facet(XI),
            KI = AI.type.prop(yI);
          if (KI) {
            let XI = AI.resolve(LI - AI.from, eI);
            for (let LI of KI)
              if (LI.test(XI, II)) {
                let eI = II.facet(LI.facet);
                return "replace" == LI.type ? eI : eI.concat(aI)
              }
          }
          return aI
        }))].concat(eI)
      }
      isActiveAt(II, LI) {
        return HI(II, LI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(GI) == this.data
      }
      findRegions(II) {
        let LI = II.facet(sI);
        if ((null === LI || void 0 === LI ? void 0 : LI.data) == this.data) return [{
          from: 0,
          to: II.doc.length
        }];
        if (!LI || !LI.allowsNesting) return [];
        let eI = [],
          AI = (II, LI) => {
            if (II.prop(GI) == this.data) return void eI.push({
              from: LI,
              to: LI + II.length
            });
            let aI = II.prop(XI.i.mounted);
            if (aI) {
              if (aI.tree.prop(GI) == this.data) {
                if (aI.overlay)
                  for (let II of aI.overlay) eI.push({
                    from: II.from + LI,
                    to: II.to + LI
                  });
                else eI.push({
                  from: LI,
                  to: LI + II.length
                });
                return
              }
              if (aI.overlay) {
                let II = eI.length;
                if (AI(aI.tree, aI.overlay[0].from + LI), eI.length > II) return
              }
            }
            for (let eI = 0; eI < II.children.length; eI++) {
              let aI = II.children[eI];
              aI instanceof XI.t && AI(aI, II.positions[eI] + LI)
            }
          };
        return AI(cI(II), 0), eI
      }
      get allowsNesting() {
        return !0
      }
    }

    function HI(II, LI, eI) {
      let AI = II.facet(sI),
        aI = cI(II).topNode;
      if (!AI || AI.allowsNesting)
        for (let KI = aI; KI; KI = KI.enter(LI, eI, XI.g.ExcludeBuffers | XI.g.EnterBracketed)) KI.type.isTop && (aI = KI);
      return aI
    }
    TI.setState = aI.F.define();
    class vI extends TI {
      constructor(II, LI, eI) {
        super(II, LI, [], eI), this.parser = LI
      }
      static define(II) {
        let LI = uI(II.languageData);
        return new vI(LI, II.parser.configure({
          props: [GI.add((II => II.isTop ? LI : void 0))]
        }), II.name)
      }
      configure(II, LI) {
        return new vI(this.data, this.parser.configure(II), LI || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function cI(II) {
      let LI = II.field(TI.state, !1);
      return LI ? LI.tree : XI.t.empty
    }

    function JI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.doc.length;
      var eI;
      return (null === (eI = II.field(TI.state, !1)) || void 0 === eI ? void 0 : eI.context.isDone(LI)) || !1
    }

    function BI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.viewport.to,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        AI = function(II, LI) {
          let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var AI;
          let XI = null === (AI = II.field(TI.state, !1)) || void 0 === AI ? void 0 : AI.context;
          if (!XI) return null;
          let aI = XI.viewport;
          XI.updateViewport({
            from: 0,
            to: LI
          });
          let KI = XI.isDone(LI) || XI.work(eI, LI) ? XI.tree : null;
          return XI.updateViewport(aI), KI
        }(II.state, LI, eI);
      return AI != cI(II.state) && II.dispatch({}), !!AI
    }
    class hI {
      constructor(II) {
        this.doc = II, this.cursorPos = 0, this.string = "", this.cursor = II.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(II) {
        return this.string = this.cursor.next(II - this.cursorPos).value, this.cursorPos = II + this.string.length, this.cursorPos - this.string.length
      }
      chunk(II) {
        return this.syncTo(II), this.string
      }
      get lineChunks() {
        return !0
      }
      read(II, LI) {
        let eI = this.cursorPos - this.string.length;
        return II < eI || LI >= this.cursorPos ? this.doc.sliceString(II, LI) : this.string.slice(II - eI, LI - eI)
      }
    }
    let pI = null;
    class zI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          AI = arguments.length > 3 ? arguments[3] : void 0,
          XI = arguments.length > 4 ? arguments[4] : void 0,
          aI = arguments.length > 5 ? arguments[5] : void 0,
          KI = arguments.length > 6 ? arguments[6] : void 0,
          SI = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = II, this.state = LI, this.fragments = eI, this.tree = AI, this.treeLen = XI, this.viewport = aI, this.skipped = KI, this.scheduleOn = SI, this.parse = null, this.tempSkipped = []
      }
      static create(II, LI, eI) {
        return new zI(II, LI, [], XI.t.empty, 0, eI, [], null)
      }
      startParse() {
        return this.parser.startParse(new hI(this.state.doc), this.fragments)
      }
      work(II, LI) {
        return null != LI && LI >= this.state.doc.length && (LI = void 0), this.tree != XI.t.empty && this.isDone(null !== LI && void 0 !== LI ? LI : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var eI;
          if ("number" == typeof II) {
            let LI = Date.now() + II;
            II = () => Date.now() > LI
          }
          for (this.parse || (this.parse = this.startParse()), null != LI && (null == this.parse.stoppedAt || this.parse.stoppedAt > LI) && LI < this.state.doc.length && this.parse.stopAt(LI);;) {
            let AI = this.parse.advance();
            if (AI) {
              if (this.fragments = this.withoutTempSkipped(XI.r.addTree(AI, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (eI = this.parse.stoppedAt) && void 0 !== eI ? eI : this.state.doc.length, this.tree = AI, this.parse = null, !(this.treeLen < (null !== LI && void 0 !== LI ? LI : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (II()) return !1
          }
        }))
      }
      takeTree() {
        let II, LI;
        this.parse && (II = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > II) && this.parse.stopAt(II), this.withContext((() => {
          for (; !(LI = this.parse.advance()););
        })), this.treeLen = II, this.tree = LI, this.fragments = this.withoutTempSkipped(XI.r.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(II) {
        let LI = pI;
        pI = this;
        try {
          return II()
        } finally {
          pI = LI
        }
      }
      withoutTempSkipped(II) {
        for (let LI; LI = this.tempSkipped.pop();) II = dI(II, LI.from, LI.to);
        return II
      }
      changes(II, LI) {
        let {
          fragments: eI,
          tree: AI,
          treeLen: aI,
          viewport: KI,
          skipped: SI
        } = this;
        if (this.takeTree(), !II.empty) {
          let LI = [];
          if (II.iterChangedRanges(((II, eI, AI, XI) => LI.push({
              fromA: II,
              toA: eI,
              fromB: AI,
              toB: XI
            }))), eI = XI.r.applyChanges(eI, LI), AI = XI.t.empty, aI = 0, KI = {
              from: II.mapPos(KI.from, -1),
              to: II.mapPos(KI.to, 1)
            }, this.skipped.length) {
            SI = [];
            for (let LI of this.skipped) {
              let eI = II.mapPos(LI.from, 1),
                AI = II.mapPos(LI.to, -1);
              eI < AI && SI.push({
                from: eI,
                to: AI
              })
            }
          }
        }
        return new zI(this.parser, LI, eI, AI, aI, KI, SI, this.scheduleOn)
      }
      updateViewport(II) {
        if (this.viewport.from == II.from && this.viewport.to == II.to) return !1;
        this.viewport = II;
        let LI = this.skipped.length;
        for (let eI = 0; eI < this.skipped.length; eI++) {
          let {
            from: LI,
            to: AI
          } = this.skipped[eI];
          LI < II.to && AI > II.from && (this.fragments = dI(this.fragments, LI, AI), this.skipped.splice(eI--, 1))
        }
        return !(this.skipped.length >= LI) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(II, LI) {
        this.skipped.push({
          from: II,
          to: LI
        })
      }
      static getSkippingParser(II) {
        return new class extends XI.q {
          createParse(LI, eI, AI) {
            let aI = AI[0].from,
              KI = AI[AI.length - 1].to;
            return {
              parsedPos: aI,
              advance() {
                let LI = pI;
                if (LI) {
                  for (let II of AI) LI.tempSkipped.push(II);
                  II && (LI.scheduleOn = LI.scheduleOn ? Promise.all([LI.scheduleOn, II]) : II)
                }
                return this.parsedPos = KI, new XI.t(XI.m.none, [], [], KI - aI)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(II) {
        II = Math.min(II, this.state.doc.length);
        let LI = this.fragments;
        return this.treeLen >= II && LI.length && 0 == LI[0].from && LI[0].to >= II
      }
      static get() {
        return pI
      }
    }

    function dI(II, LI, eI) {
      return XI.r.applyChanges(II, [{
        fromA: LI,
        toA: eI,
        fromB: LI,
        toB: eI
      }])
    }
    class CI {
      constructor(II) {
        this.context = II, this.tree = II.tree
      }
      apply(II) {
        if (!II.docChanged && this.tree == this.context.tree) return this;
        let LI = this.context.changes(II.changes, II.state),
          eI = this.context.treeLen == II.startState.doc.length ? void 0 : Math.max(II.changes.mapPos(this.context.treeLen), LI.viewport.to);
        return LI.work(20, eI) || LI.takeTree(), new CI(LI)
      }
      static init(II) {
        let LI = Math.min(3e3, II.doc.length),
          eI = zI.create(II.facet(sI).parser, II, {
            from: 0,
            to: LI
          });
        return eI.work(20, LI) || eI.takeTree(), new CI(eI)
      }
    }
    TI.state = aI.J.define({
      create: CI.init,
      update(II, LI) {
        for (let eI of LI.effects)
          if (eI.is(TI.setState)) return eI.value;
        return LI.startState.facet(sI) != LI.state.facet(sI) ? CI.init(LI.state) : II.apply(LI)
      }
    });
    let wI = II => {
      let LI = setTimeout((() => II()), 500);
      return () => clearTimeout(LI)
    };
    "undefined" != typeof requestIdleCallback && (wI = II => {
      let LI = -1,
        eI = setTimeout((() => {
          LI = requestIdleCallback(II, {
            timeout: 400
          })
        }), 100);
      return () => LI < 0 ? clearTimeout(eI) : cancelIdleCallback(LI)
    });
    const mI = "undefined" != typeof navigator && (null === (AI = navigator.scheduling) || void 0 === AI ? void 0 : AI.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      UI = KI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(II) {
          let LI = this.view.state.field(TI.state).context;
          (LI.updateViewport(II.view.viewport) || this.view.viewport.to > LI.treeLen) && this.scheduleWork(), (II.docChanged || II.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(LI)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: II
          } = this.view, LI = II.field(TI.state);
          LI.tree == LI.context.tree && LI.context.isDone(II.doc.length) || (this.working = wI(this.work))
        }
        work(II) {
          this.working = null;
          let LI = Date.now();
          if (this.chunkEnd < LI && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = LI + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: eI,
            viewport: {
              to: AI
            }
          } = this.view, XI = eI.field(TI.state);
          if (XI.tree == XI.context.tree && XI.context.isDone(AI + 1e5)) return;
          let aI = Date.now() + Math.min(this.chunkBudget, 100, II && !mI ? Math.max(25, II.timeRemaining() - 5) : 1e9),
            KI = XI.context.treeLen < AI && eI.doc.length > AI + 1e3,
            SI = XI.context.work((() => mI && mI() || Date.now() > aI), AI + (KI ? 0 : 1e5));
          this.chunkBudget -= Date.now() - LI, (SI || this.chunkBudget <= 0) && (XI.context.takeTree(), this.view.dispatch({
            effects: TI.setState.of(new CI(XI.context))
          })), this.chunkBudget > 0 && (!SI || KI) && this.scheduleWork(), this.checkAsyncSchedule(XI.context)
        }
        checkAsyncSchedule(II) {
          II.scheduleOn && (this.workScheduled++, II.scheduleOn.then((() => this.scheduleWork())).catch((II => (0, KI.Y)(this.view.state, II))).then((() => this.workScheduled--)), II.scheduleOn = null)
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
      sI = aI.t.define({
        combine: II => II.length ? II[0] : null,
        enables: II => [TI.state, UI, KI.i.contentAttributes.compute([II], (LI => {
          let eI = LI.facet(II);
          return eI && eI.name ? {
            "data-language": eI.name
          } : {}
        }))]
      });
    class WI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = II, this.support = LI, this.extension = [II, LI]
      }
    }
    const FI = aI.t.define(),
      lI = aI.t.define({
        combine: II => {
          if (!II.length) return "  ";
          let LI = II[0];
          if (!LI || /\S/.test(LI) || Array.from(LI).some((II => II != LI[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(II[0]));
          return LI
        }
      });

    function nI(II) {
      let LI = II.facet(lI);
      return 9 == LI.charCodeAt(0) ? II.tabSize * LI.length : LI.length
    }

    function DI(II, LI) {
      let eI = "",
        AI = II.tabSize,
        XI = II.facet(lI)[0];
      if ("\t" == XI) {
        for (; LI >= AI;) eI += "\t", LI -= AI;
        XI = " "
      }
      for (let aI = 0; aI < LI; aI++) eI += XI;
      return eI
    }

    function OI(II, LI) {
      II instanceof aI.p && (II = new MI(II));
      for (let AI of II.state.facet(FI)) {
        let eI = AI(II, LI);
        if (void 0 !== eI) return eI
      }
      let eI = cI(II.state);
      return eI.length >= LI ? function(II, LI, eI) {
        let AI = LI.resolveStack(eI),
          XI = LI.resolveInner(eI, -1).resolve(eI, 0).enterUnfinishedNodesBefore(eI);
        if (XI != AI.node) {
          let II = [];
          for (let LI = XI; LI && !(LI.from < AI.node.from || LI.to > AI.node.to || LI.from == AI.node.from && LI.type == AI.node.type); LI = LI.parent) II.push(LI);
          for (let LI = II.length - 1; LI >= 0; LI--) AI = {
            node: II[LI],
            next: AI
          }
        }
        return ZI(AI, II, eI)
      }(II, eI, LI) : null
    }
    class MI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = II, this.options = LI, this.unit = nI(II)
      }
      lineAt(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eI = this.state.doc.lineAt(II),
          {
            simulateBreak: AI,
            simulateDoubleBreak: XI
          } = this.options;
        return null != AI && AI >= eI.from && AI <= eI.to ? XI && AI == II ? {
          text: "",
          from: II
        } : (LI < 0 ? AI < II : AI <= II) ? {
          text: eI.text.slice(AI - eI.from),
          from: AI
        } : {
          text: eI.text.slice(0, AI - eI.from),
          from: eI.from
        } : eI
      }
      textAfterPos(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && II == this.options.simulateBreak) return "";
        let {
          text: eI,
          from: AI
        } = this.lineAt(II, LI);
        return eI.slice(II - AI, Math.min(eI.length, II + 100 - AI))
      }
      column(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: eI,
            from: AI
          } = this.lineAt(II, LI),
          XI = this.countColumn(eI, II - AI),
          aI = this.options.overrideIndentation ? this.options.overrideIndentation(AI) : -1;
        return aI > -1 && (XI += aI - this.countColumn(eI, eI.search(/\S|$/))), XI
      }
      countColumn(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.length;
        return (0, aI.W)(II, this.state.tabSize, LI)
      }
      lineIndent(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: eI,
            from: AI
          } = this.lineAt(II, LI),
          XI = this.options.overrideIndentation;
        if (XI) {
          let II = XI(AI);
          if (II > -1) return II
        }
        return this.countColumn(eI, eI.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const NI = new XI.i;

    function ZI(II, LI, eI) {
      for (let AI = II; AI; AI = AI.next) {
        let II = jI(AI.node);
        if (II) return II(iI.create(LI, eI, AI))
      }
      return 0
    }

    function jI(II) {
      let LI = II.type.prop(NI);
      if (LI) return LI;
      let eI, AI = II.firstChild;
      if (AI && (eI = AI.type.prop(XI.i.closedBy))) {
        let LI = II.lastChild,
          AI = LI && eI.indexOf(LI.name) > -1;
        return II => xI(II, !0, 1, void 0, AI && ! function(II) {
          return II.pos == II.options.simulateBreak && II.options.simulateDoubleBreak
        }(II) ? LI.from : void 0)
      }
      return null == II.parent ? QI : null
    }

    function QI() {
      return 0
    }
    class iI extends MI {
      constructor(II, LI, eI) {
        super(II.state, II.options), this.base = II, this.pos = LI, this.context = eI
      }
      get node() {
        return this.context.node
      }
      static create(II, LI, eI) {
        return new iI(II, LI, eI)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(II) {
        let LI = this.state.doc.lineAt(II.from);
        for (;;) {
          let eI = II.resolve(LI.from);
          for (; eI.parent && eI.parent.from == eI.from;) eI = eI.parent;
          if (VI(eI, II)) break;
          LI = this.state.doc.lineAt(eI.from)
        }
        return this.lineIndent(LI.from)
      }
      continue () {
        return ZI(this.context.next, this.base, this.pos)
      }
    }

    function VI(II, LI) {
      for (let eI = LI; eI; eI = eI.parent)
        if (II == eI) return !0;
      return !1
    }

    function EI(II) {
      let {
        closing: LI,
        align: eI = !0,
        units: AI = 1
      } = II;
      return II => xI(II, eI, AI, LI)
    }

    function xI(II, LI, eI, AI, XI) {
      let aI = II.textAfter,
        KI = aI.match(/^\s*/)[0].length,
        SI = AI && aI.slice(KI, KI + AI.length) == AI || XI == II.pos + KI,
        fI = LI ? function(II) {
          let LI = II.node,
            eI = LI.childAfter(LI.from),
            AI = LI.lastChild;
          if (!eI) return null;
          let XI = II.options.simulateBreak,
            aI = II.state.doc.lineAt(eI.from),
            KI = null == XI || XI <= aI.from ? aI.to : Math.min(aI.to, XI);
          for (let SI = eI.to;;) {
            let II = LI.childAfter(SI);
            if (!II || II == AI) return null;
            if (!II.type.isSkipped) {
              if (II.from >= KI) return null;
              let LI = /^ */.exec(aI.text.slice(eI.to - aI.from))[0].length;
              return {
                from: eI.from,
                to: eI.to + LI
              }
            }
            SI = II.to
          }
        }(II) : null;
      return fI ? SI ? II.column(fI.from) : II.column(fI.to) : II.baseIndent + (SI ? 0 : II.unit * eI)
    }
    const YI = II => II.baseIndent;

    function rI() {
      let {
        except: II,
        units: LI = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return eI => {
        let AI = II && II.test(eI.textAfter);
        return eI.baseIndent + (AI ? 0 : LI * eI.unit)
      }
    }
    const RI = 200;

    function qI() {
      return aI.p.transactionFilter.of((II => {
        if (!II.docChanged || !II.isUserEvent("input.type") && !II.isUserEvent("input.complete")) return II;
        let LI = II.startState.languageDataAt("indentOnInput", II.startState.selection.main.head);
        if (!LI.length) return II;
        let eI = II.newDoc,
          {
            head: AI
          } = II.newSelection.main,
          XI = eI.lineAt(AI);
        if (AI > XI.from + RI) return II;
        let aI = eI.sliceString(XI.from, AI);
        if (!LI.some((II => II.test(aI)))) return II;
        let {
          state: KI
        } = II, SI = -1, fI = [];
        for (let {
            head: GI
          }
          of KI.selection.cT) {
          let II = KI.doc.lineAt(GI);
          if (II.from == SI) continue;
          SI = II.from;
          let LI = OI(KI, II.from);
          if (null == LI) continue;
          let eI = /^\s*/.exec(II.text)[0],
            AI = DI(KI, LI);
          eI != AI && fI.push({
            from: II.from,
            to: II.from + eI.length,
            insert: AI
          })
        }
        return fI.length ? [II, {
          changes: fI,
          sequential: !0
        }] : II
      }))
    }
    const tI = aI.t.define(),
      gI = new XI.i;

    function PI(II) {
      let LI = II.firstChild,
        eI = II.lastChild;
      return LI && LI.to < eI.from ? {
        from: LI.to,
        to: eI.type.isError ? II.to : eI.from
      } : null
    }

    function bI(II) {
      let LI = II.lastChild;
      return LI && LI.to == II.to && LI.type.isError
    }

    function kI(II, LI, eI) {
      for (let AI of II.facet(tI)) {
        let XI = AI(II, LI, eI);
        if (XI) return XI
      }
      return function(II, LI, eI) {
        let AI = cI(II);
        if (AI.length < eI) return null;
        let XI = null;
        for (let aI = AI.resolveStack(eI, 1); aI; aI = aI.next) {
          let KI = aI.node;
          if (KI.to <= eI || KI.from > eI) continue;
          if (XI && KI.from < LI) break;
          let SI = KI.type.prop(gI);
          if (SI && (KI.to < AI.length - 50 || AI.length == II.doc.length || !bI(KI))) {
            let AI = SI(KI, II);
            AI && AI.from <= eI && AI.from >= LI && AI.to > eI && (XI = AI)
          }
        }
        return XI
      }(II, LI, eI)
    }

    function oI(II, LI) {
      let eI = LI.mapPos(II.from, 1),
        AI = LI.mapPos(II.to, -1);
      return eI >= AI ? void 0 : {
        from: eI,
        to: AI
      }
    }
    const IL = aI.F.define({
        map: oI
      }),
      LL = aI.F.define({
        map: oI
      });

    function eL(II) {
      let LI = [];
      for (let {
          head: eI
        }
        of II.state.selection.cT) LI.some((II => II.from <= eI && II.to >= eI)) || LI.push(II.lineBlockAt(eI));
      return LI
    }
    const AL = aI.J.define({
      create: () => KI.d.none,
      update(II, LI) {
        LI.isUserEvent("delete") && LI.changes.iterChangedRanges(((LI, eI) => II = XL(II, LI, eI))), II = II.map(LI.changes);
        for (let eI of LI.effects)
          if (eI.is(IL) && !KL(II, eI.value.from, eI.value.to)) {
            let {
              preparePlaceholder: AI
            } = LI.state.facet(yL), XI = AI ? KI.d.replace({
              widget: new cL(AI(LI.state, eI.value))
            }) : vL;
            II = II.update({
              add: [XI.range(eI.value.from, eI.value.to)]
            })
          } else eI.is(LL) && (II = II.update({
            filter: (II, LI) => eI.value.from != II || eI.value.to != LI,
            filterFrom: eI.value.from,
            filterTo: eI.value.to
          }));
        return LI.selection && (II = XL(II, LI.selection.main.head)), II
      },
      provide: II => KI.i.Oe.from(II),
      toJSON(II, LI) {
        let eI = [];
        return II.between(0, LI.doc.length, ((II, LI) => {
          eI.push(II, LI)
        })), eI
      },
      fromJSON(II) {
        if (!Array.isArray(II) || II.length % 2) throw new RangeError("Invalid JSON for fold state");
        let LI = [];
        for (let eI = 0; eI < II.length;) {
          let AI = II[eI++],
            XI = II[eI++];
          if ("number" != typeof AI || "number" != typeof XI) throw new RangeError("Invalid JSON for fold state");
          LI.push(vL.range(AI, XI))
        }
        return KI.d.set(LI, !0)
      }
    });

    function XL(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI,
        AI = !1;
      return II.between(LI, eI, ((II, XI) => {
        II < eI && XI > LI && (AI = !0)
      })), AI ? II.update({
        filterFrom: LI,
        filterTo: eI,
        filter: (II, AI) => II >= eI || AI <= LI
      }) : II
    }

    function aL(II, LI, eI) {
      var AI;
      let XI = null;
      return null === (AI = II.field(AL, !1)) || void 0 === AI || AI.between(LI, eI, ((II, LI) => {
        (!XI || XI.from > II) && (XI = {
          from: II,
          to: LI
        })
      })), XI
    }

    function KL(II, LI, eI) {
      let AI = !1;
      return II.between(LI, LI, ((II, XI) => {
        II == LI && XI == eI && (AI = !0)
      })), AI
    }

    function SL(II, LI) {
      return II.field(AL, !1) ? LI : LI.concat(aI.F.appendConfig.of(TL()))
    }

    function fL(II, LI) {
      let eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        AI = II.state.doc.lineAt(LI.from).number,
        XI = II.state.doc.lineAt(LI.to).number;
      return KI.i.announce.of(`${II.state.phrase(eI?"Folded lines":"Unfolded lines")} ${AI} ${II.state.phrase("to")} ${XI}.`)
    }
    const GL = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: II => {
          for (let LI of eL(II)) {
            let eI = kI(II.state, LI.from, LI.to);
            if (eI) return II.dispatch({
              effects: SL(II.state, [IL.of(eI), fL(II, eI)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: II => {
          if (!II.state.field(AL, !1)) return !1;
          let LI = [];
          for (let eI of eL(II)) {
            let AI = aL(II.state, eI.from, eI.to);
            AI && LI.push(LL.of(AI), fL(II, AI, !1))
          }
          return LI.length && II.dispatch({
            effects: LI
          }), LI.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: II => {
          let {
            state: LI
          } = II, eI = [];
          for (let AI = 0; AI < LI.doc.length;) {
            let XI = II.lineBlockAt(AI),
              aI = kI(LI, XI.from, XI.to);
            aI && eI.push(IL.of(aI)), AI = (aI ? II.lineBlockAt(aI.to) : XI).to + 1
          }
          return eI.length && II.dispatch({
            effects: SL(II.state, eI)
          }), !!eI.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: II => {
          let LI = II.state.field(AL, !1);
          if (!LI || !LI.size) return !1;
          let eI = [];
          return LI.between(0, II.state.doc.length, ((II, LI) => {
            eI.push(LL.of({
              from: II,
              to: LI
            }))
          })), II.dispatch({
            effects: eI
          }), !0
        }
      }],
      uL = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      yL = aI.t.define({
        combine: II => (0, aI.V)(II, uL)
      });

    function TL(II) {
      let LI = [AL, pL];
      return II && LI.push(yL.of(II)), LI
    }

    function HL(II, LI) {
      let {
        state: eI
      } = II, AI = eI.facet(yL), XI = LI => {
        let eI = II.lineBlockAt(II.posAtDOM(LI.target)),
          AI = aL(II.state, eI.from, eI.to);
        AI && II.dispatch({
          effects: LL.of(AI)
        }), LI.preventDefault()
      };
      if (AI.placeholderDOM) return AI.placeholderDOM(II, XI, LI);
      let aI = document.createElement("span");
      return aI.textContent = AI.placeholderText, aI.setAttribute("aria-label", eI.phrase("folded code")), aI.title = eI.phrase("unfold"), aI.className = "cm-foldPlaceholder", aI.onclick = XI, aI
    }
    const vL = KI.d.replace({
      widget: new class extends KI.r {
        toDOM(II) {
          return HL(II, null)
        }
      }
    });
    class cL extends KI.r {
      constructor(II) {
        super(), this.value = II
      }
      eq(II) {
        return this.value == II.value
      }
      toDOM(II) {
        return HL(II, this.value)
      }
    }
    const JL = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class BL extends KI.l {
      constructor(II, LI) {
        super(), this.config = II, this.open = LI
      }
      eq(II) {
        return this.config == II.config && this.open == II.open
      }
      toDOM(II) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let LI = document.createElement("span");
        return LI.textContent = this.open ? this.config.openText : this.config.closedText, LI.title = II.state.phrase(this.open ? "Fold line" : "Unfold line"), LI
      }
    }

    function hL() {
      let II = {
          ...JL,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        LI = new BL(II, !0),
        eI = new BL(II, !1),
        AI = KI.o.fromClass(class {
          constructor(II) {
            this.from = II.viewport.from, this.markers = this.buildMarkers(II)
          }
          update(LI) {
            (LI.docChanged || LI.viewportChanged || LI.startState.facet(sI) != LI.state.facet(sI) || LI.startState.field(AL, !1) != LI.state.field(AL, !1) || cI(LI.startState) != cI(LI.state) || II.foldingChanged(LI)) && (this.markers = this.buildMarkers(LI.view))
          }
          buildMarkers(II) {
            let AI = new aI.y;
            for (let XI of II.viewportLineBlocks) {
              let aI = aL(II.state, XI.from, XI.to) ? eI : kI(II.state, XI.from, XI.to) ? LI : null;
              aI && AI.add(XI.from, XI.from, aI)
            }
            return AI.finish()
          }
        }),
        {
          domEventHandlers: XI
        } = II;
      return [AI, (0, KI.H)({
        class: "cm-foldGutter",
        markers(II) {
          var LI;
          return (null === (LI = II.plugin(AI)) || void 0 === LI ? void 0 : LI.markers) || aI.B.empty
        },
        initialSpacer: () => new BL(II, !1),
        domEventHandlers: {
          ...XI,
          click: (II, LI, eI) => {
            if (XI.click && XI.click(II, LI, eI)) return !0;
            let AI = aL(II.state, LI.from, LI.to);
            if (AI) return II.dispatch({
              effects: LL.of(AI)
            }), !0;
            let aI = kI(II.state, LI.from, LI.to);
            return !!aI && (II.dispatch({
              effects: IL.of(aI)
            }), !0)
          }
        }
      }), TL()]
    }
    const pL = KI.i.baseTheme({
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
    class zL {
      constructor(II, LI) {
        let eI;

        function AI(II) {
          let LI = fI.e.newName();
          return (eI || (eI = Object.create(null)))["." + LI] = II, LI
        }
        this.specs = II;
        const XI = "string" == typeof LI.all ? LI.all : LI.all ? AI(LI.all) : void 0,
          aI = LI.scope;
        this.scope = aI instanceof TI ? II => II.prop(GI) == aI.data : aI ? II => II == aI : void 0, this.style = (0, SI.f)(II.map((II => ({
          tag: II.tag,
          class: II.class || AI(Object.assign({}, II, {
            tag: null
          }))
        }))), {
          all: XI
        }).style, this.module = eI ? new fI.e(eI) : null, this.themeType = LI.themeType
      }
      static define(II, LI) {
        return new zL(II, LI || {})
      }
    }
    const dL = aI.t.define(),
      CL = aI.t.define({
        combine: II => II.length ? [II[0]] : null
      });

    function wL(II) {
      let LI = II.facet(dL);
      return LI.length ? LI : II.facet(CL)
    }

    function mL(II, LI) {
      let eI, AI = [sL];
      return II instanceof zL && (II.module && AI.push(KI.i.styleModule.of(II.module)), eI = II.themeType), (null === LI || void 0 === LI ? void 0 : LI.fallback) ? AI.push(CL.of(II)) : eI ? AI.push(dL.computeN([KI.i.darkTheme], (LI => LI.facet(KI.i.darkTheme) == ("dark" == eI) ? [II] : []))) : AI.push(dL.of(II)), AI
    }
    class UL {
      constructor(II) {
        this.markCache = Object.create(null), this.tree = cI(II.state), this.Oe = this.buildDeco(II, wL(II.state)), this.decoratedTo = II.viewport.to
      }
      update(II) {
        let LI = cI(II.state),
          eI = wL(II.state),
          AI = eI != wL(II.startState),
          {
            viewport: XI
          } = II.view,
          aI = II.changes.mapPos(this.decoratedTo, 1);
        LI.length < XI.to && !AI && LI.type == this.tree.type && aI >= XI.to ? (this.Oe = this.Oe.map(II.changes), this.decoratedTo = aI) : (LI != this.tree || II.viewportChanged || AI) && (this.tree = LI, this.Oe = this.buildDeco(II.view, eI), this.decoratedTo = XI.to)
      }
      buildDeco(II, LI) {
        if (!LI || !this.tree.length) return KI.d.none;
        let eI = new aI.y;
        for (let {
            from: AI,
            to: XI
          }
          of II.gLI)(0, SI.b)(this.tree, LI, ((II, LI, AI) => {
          eI.add(II, LI, this.markCache[AI] || (this.markCache[AI] = KI.d.mark({
            class: AI
          })))
        }), AI, XI);
        return eI.finish()
      }
    }
    const sL = aI.w.high(KI.o.fromClass(UL, {
        Oe: II => II.Oe
      })),
      WL = zL.define([{
        tag: SI.i.meta,
        color: "#404740"
      }, {
        tag: SI.i.link,
        textDecoration: "underline"
      }, {
        tag: SI.i.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: SI.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: SI.i.strong,
        fontWeight: "bold"
      }, {
        tag: SI.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: SI.i.keyword,
        color: "#708"
      }, {
        tag: [SI.i.atom, SI.i.bool, SI.i.url, SI.i.contentSeparator, SI.i.labelName],
        color: "#219"
      }, {
        tag: [SI.i.literal, SI.i.inserted],
        color: "#164"
      }, {
        tag: [SI.i.string, SI.i.deleted],
        color: "#a11"
      }, {
        tag: [SI.i.regexp, SI.i.escape, SI.i.special(SI.i.string)],
        color: "#e40"
      }, {
        tag: SI.i.definition(SI.i.variableName),
        color: "#00f"
      }, {
        tag: SI.i.local(SI.i.variableName),
        color: "#30a"
      }, {
        tag: [SI.i.typeName, SI.i.namespace],
        color: "#085"
      }, {
        tag: SI.i.className,
        color: "#167"
      }, {
        tag: [SI.i.special(SI.i.variableName), SI.i.macroName],
        color: "#256"
      }, {
        tag: SI.i.definition(SI.i.propertyName),
        color: "#00c"
      }, {
        tag: SI.i.comment,
        color: "#940"
      }, {
        tag: SI.i.invalid,
        color: "#f00"
      }]),
      FL = KI.i.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      lL = 1e4,
      nL = "()[]{}",
      DL = aI.t.define({
        combine: II => (0, aI.V)(II, {
          afterCursor: !0,
          brackets: nL,
          maxScanDistance: lL,
          renderMatch: NL
        })
      }),
      OL = KI.d.mark({
        class: "cm-matchingBracket"
      }),
      ML = KI.d.mark({
        class: "cm-nonmatchingBracket"
      });

    function NL(II) {
      let LI = [],
        eI = II.matched ? OL : ML;
      return LI.push(eI.range(II.start.from, II.start.to)), II.end && LI.push(eI.range(II.end.from, II.end.to)), LI
    }

    function ZL(II) {
      let LI = [],
        eI = II.facet(DL);
      for (let AI of II.selection.cT) {
        if (!AI.empty) continue;
        let XI = xL(II, AI.head, -1, eI) || AI.head > 0 && xL(II, AI.head - 1, 1, eI) || eI.afterCursor && (xL(II, AI.head, 1, eI) || AI.head < II.doc.length && xL(II, AI.head + 1, -1, eI));
        XI && (LI = LI.concat(eI.renderMatch(XI, II)))
      }
      return KI.d.set(LI, !0)
    }
    const jL = [KI.o.fromClass(class {
      constructor(II) {
        this.paused = !1, this.Oe = ZL(II.state)
      }
      update(II) {
        (II.docChanged || II.selectionSet || this.paused) && (II.view.composing ? (this.Oe = this.Oe.map(II.changes), this.paused = !0) : (this.Oe = ZL(II.state), this.paused = !1))
      }
    }, {
      Oe: II => II.Oe
    }), FL];

    function QL() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [DL.of(II), jL]
    }
    const iL = new XI.i;

    function VL(II, LI, eI) {
      let AI = II.prop(LI < 0 ? XI.i.openedBy : XI.i.closedBy);
      if (AI) return AI;
      if (1 == II.name.length) {
        let AI = eI.indexOf(II.name);
        if (AI > -1 && AI % 2 == (LI < 0 ? 1 : 0)) return [eI[AI + LI]]
      }
      return null
    }

    function EL(II) {
      let LI = II.type.prop(iL);
      return LI ? LI(II.node) : II
    }

    function xL(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        XI = AI.maxScanDistance || lL,
        aI = AI.brackets || nL,
        KI = cI(II),
        SI = KI.resolveInner(LI, eI);
      for (let fI = SI; fI; fI = fI.parent) {
        let AI = VL(fI.type, eI, aI);
        if (AI && fI.from < fI.to) {
          let XI = EL(fI);
          if (XI && (eI > 0 ? LI >= XI.from && LI < XI.to : LI > XI.from && LI <= XI.to)) return YL(II, LI, eI, fI, XI, AI, aI)
        }
      }
      return function(II, LI, eI, AI, XI, aI, KI) {
        if (eI < 0 ? !LI : LI == II.doc.length) return null;
        let SI = eI < 0 ? II.sliceDoc(LI - 1, LI) : II.sliceDoc(LI, LI + 1),
          fI = KI.indexOf(SI);
        if (fI < 0 || fI % 2 == 0 != eI > 0) return null;
        let GI = {
            from: eI < 0 ? LI - 1 : LI,
            to: eI > 0 ? LI + 1 : LI
          },
          uI = II.doc.iterRange(LI, eI > 0 ? II.doc.length : 0),
          yI = 0;
        for (let TI = 0; !uI.next().done && TI <= aI;) {
          let II = uI.value;
          eI < 0 && (TI += II.length);
          let aI = LI + TI * eI;
          for (let LI = eI > 0 ? 0 : II.length - 1, SI = eI > 0 ? II.length : -1; LI != SI; LI += eI) {
            let SI = KI.indexOf(II[LI]);
            if (!(SI < 0 || AI.resolveInner(aI + LI, 1).type != XI))
              if (SI % 2 == 0 == eI > 0) yI++;
              else {
                if (1 == yI) return {
                  start: GI,
                  end: {
                    from: aI + LI,
                    to: aI + LI + 1
                  },
                  matched: SI >> 1 == fI >> 1
                };
                yI--
              }
          }
          eI > 0 && (TI += II.length)
        }
        return uI.done ? {
          start: GI,
          matched: !1
        } : null
      }(II, LI, eI, KI, SI.type, XI, aI)
    }

    function YL(II, LI, eI, AI, XI, aI, KI) {
      let SI = AI.parent,
        fI = {
          from: XI.from,
          to: XI.to
        },
        GI = 0,
        uI = null === SI || void 0 === SI ? void 0 : SI.cursor();
      if (uI && (eI < 0 ? uI.childBefore(AI.from) : uI.childAfter(AI.to)))
        do {
          if (eI < 0 ? uI.to <= AI.from : uI.from >= AI.to) {
            if (0 == GI && aI.indexOf(uI.type.name) > -1 && uI.from < uI.to) {
              let II = EL(uI);
              return {
                start: fI,
                end: II ? {
                  from: II.from,
                  to: II.to
                } : void 0,
                matched: !0
              }
            }
            if (VL(uI.type, eI, KI)) GI++;
            else if (VL(uI.type, -eI, KI)) {
              if (0 == GI) {
                let II = EL(uI);
                return {
                  start: fI,
                  end: II && II.from < II.to ? {
                    from: II.from,
                    to: II.to
                  } : void 0,
                  matched: !1
                }
              }
              GI--
            }
          }
        } while (eI < 0 ? uI.prevSibling() : uI.nextSibling());
      return {
        start: fI,
        matched: !1
      }
    }
    const rL = Object.create(null),
      RL = [XI.m.none],
      qL = [],
      tL = Object.create(null),
      gL = Object.create(null);
    for (let [kL, oL] of [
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
      ]) gL[kL] = bL(rL, oL);

    function PL(II, LI) {
      qL.indexOf(II) > -1 || (qL.push(II), console.warn(LI))
    }

    function bL(II, LI) {
      let eI = [];
      for (let XI of LI.split(" ")) {
        let LI = [];
        for (let eI of XI.split(".")) {
          let AI = II[eI] || SI.i[eI];
          AI ? "function" == typeof AI ? LI.length ? LI = LI.map(AI) : PL(eI, `Modifier ${eI} used at start of tag`) : LI.length ? PL(eI, `Tag ${eI} used as modifier`) : LI = Array.isArray(AI) ? AI : [AI] : PL(eI, `Unknown highlighting tag ${eI}`)
        }
        for (let II of LI) eI.push(II)
      }
      if (!eI.length) return 0;
      let AI = LI.replace(/ /g, "_"),
        aI = AI + " " + eI.map((II => II.id)),
        KI = tL[aI];
      if (KI) return KI.id;
      let fI = tL[aI] = XI.m.define({
        id: RL.length,
        name: AI,
        props: [(0, SI.c)({
          [AI]: eI
        })]
      });
      return RL.push(fI), fI.id
    }
    KI.g.RTL, KI.g.LTR
  },
  54728: (II, LI, eI) => {
    eI.d(LI, {
      e: () => pI,
      f: () => wI
    });
    var AI = eI(54685),
      XI = eI(54678),
      aI = eI(54698);
    class KI {
      constructor(II, LI, eI) {
        this.from = II, this.to = LI, this.diagnostic = eI
      }
    }
    class SI {
      constructor(II, LI, eI) {
        this.diagnostics = II, this.panel = LI, this.selected = eI
      }
      static init(II, LI, eI) {
        let aI = eI.facet(dI).markerFilter;
        aI && (II = aI(II, eI));
        let KI = II.slice().sort(((II, LI) => II.from - LI.from || II.to - LI.to)),
          GI = new XI.y,
          uI = [],
          yI = 0,
          TI = eI.doc.iter(),
          HI = 0,
          vI = eI.doc.length;
        for (let XI = 0;;) {
          let II, LI, eI = XI == KI.length ? null : KI[XI];
          if (!eI && !uI.length) break;
          if (uI.length) II = yI, LI = uI.reduce(((II, LI) => Math.min(II, LI.to)), eI && eI.from > II ? eI.from : 1e8);
          else {
            if (II = eI.from, II > vI) break;
            LI = eI.to, uI.push(eI), XI++
          }
          for (; XI < KI.length;) {
            let eI = KI[XI];
            if (eI.from != II || !(eI.to > eI.from || eI.to == II)) {
              LI = Math.min(eI.from, LI);
              break
            }
            uI.push(eI), XI++, LI = Math.min(eI.to, LI)
          }
          LI = Math.min(LI, vI);
          let aI = !1;
          if (uI.some((eI => eI.from == II && (eI.to == LI || LI == vI))) && (aI = II == LI, !aI && LI - II < 10)) {
            let eI = II - (HI + TI.value.length);
            eI > 0 && (TI.next(eI), HI = II);
            for (let AI = II;;) {
              if (AI >= LI) {
                aI = !0;
                break
              }
              if (!TI.lineBreak && HI + TI.value.length > AI) break;
              AI = HI + TI.value.length, HI += TI.value.length, TI.next()
            }
          }
          let SI = MI(uI);
          if (aI) GI.add(II, II, AI.d.widget({
            widget: new sI(SI),
            diagnostics: uI.slice()
          }));
          else {
            let eI = uI.reduce(((II, LI) => LI.markClass ? II + " " + LI.markClass : II), "");
            GI.add(II, LI, AI.d.mark({
              class: "cm-lintRange cm-lintRange-" + SI + eI,
              diagnostics: uI.slice(),
              inclusiveEnd: uI.some((II => II.to > LI))
            }))
          }
          if (yI = LI, yI == vI) break;
          for (let AI = 0; AI < uI.length; AI++) uI[AI].to <= yI && uI.splice(AI--, 1)
        }
        let cI = GI.finish();
        return new SI(cI, LI, fI(cI))
      }
    }

    function fI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        AI = null;
      return II.between(eI, 1e9, ((II, eI, XI) => {
        let {
          spec: aI
        } = XI;
        if (!(LI && aI.diagnostics.indexOf(LI) < 0))
          if (AI) {
            if (aI.diagnostics.indexOf(AI.diagnostic) < 0) return !1;
            AI = new KI(AI.from, eI, AI.diagnostic)
          } else AI = new KI(II, eI, LI || aI.diagnostics[0])
      })), AI
    }

    function GI(II, LI) {
      let eI = LI.pos,
        AI = LI.end || eI,
        XI = II.state.facet(dI).hideOn(II, eI, AI);
      if (null != XI) return XI;
      let aI = II.startState.doc.lineAt(LI.pos);
      return !(!II.effects.some((II => II.is(yI))) && !II.changes.touchesRange(aI.from, Math.max(aI.to, AI)))
    }

    function uI(II, LI) {
      return II.field(vI, !1) ? LI : LI.concat(XI.F.appendConfig.of(NI))
    }
    const yI = XI.F.define(),
      TI = XI.F.define(),
      HI = XI.F.define(),
      vI = XI.J.define({
        create: () => new SI(AI.d.none, null, null),
        update(II, LI) {
          if (LI.docChanged && II.diagnostics.size) {
            let eI = II.diagnostics.map(LI.changes),
              AI = null,
              XI = II.panel;
            if (II.selected) {
              let XI = LI.changes.mapPos(II.selected.from, 1);
              AI = fI(eI, II.selected.diagnostic, XI) || fI(eI, null, XI)
            }!eI.size && XI && LI.state.facet(dI).autoPanel && (XI = null), II = new SI(eI, XI, AI)
          }
          for (let eI of LI.effects)
            if (eI.is(yI)) {
              let AI = LI.state.facet(dI).autoPanel ? eI.value.length ? FI.open : null : II.panel;
              II = SI.init(eI.value, AI, LI.state)
            } else eI.is(TI) ? II = new SI(II.diagnostics, eI.value ? FI.open : null, II.selected) : eI.is(HI) && (II = new SI(II.diagnostics, II.panel, eI.value));
          return II
        },
        provide: II => [AI.kb.from(II, (II => II.panel)), AI.i.Oe.from(II, (II => II.diagnostics))]
      });
    const cI = AI.d.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function JI(II, LI, eI) {
      let AI, {
          diagnostics: XI
        } = II.state.field(vI),
        aI = -1,
        KI = -1;
      XI.between(LI - (eI < 0 ? 1 : 0), LI + (eI > 0 ? 1 : 0), ((II, XI, SI) => {
        let {
          spec: fI
        } = SI;
        if (LI >= II && LI <= XI && (II == XI || (LI > II || eI > 0) && (LI < XI || eI < 0))) return AI = fI.diagnostics, aI = II, KI = XI, !1
      }));
      let SI = II.state.facet(dI).tooltipFilter;
      return AI && SI && (AI = SI(AI, II.state)), AI ? {
        pos: aI,
        end: KI,
        above: II.state.doc.lineAt(aI).to < KI,
        create: () => ({
          dom: BI(II, AI)
        })
      } : null
    }

    function BI(II, LI) {
      return (0, aI.b)("ul", {
        class: "cm-tooltip-lint"
      }, LI.map((LI => UI(II, LI, !1))))
    }
    const hI = II => {
        let LI = II.state.field(vI, !1);
        return !(!LI || !LI.panel) && (II.dispatch({
          effects: TI.of(!1)
        }), !0)
      },
      pI = [{
        key: "Mod-Shift-m",
        run: II => {
          let LI = II.state.field(vI, !1);
          LI && LI.panel || II.dispatch({
            effects: uI(II.state, [TI.of(!0)])
          });
          let eI = (0, AI.A)(II, FI.open);
          return eI && eI.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: II => {
          let LI = II.state.field(vI, !1);
          if (!LI) return !1;
          let eI = II.state.selection.main,
            AI = fI(LI.diagnostics, null, eI.to + 1);
          return !(!AI && (AI = fI(LI.diagnostics, null, 0), !AI || AI.from == eI.from && AI.to == eI.to)) && (II.dispatch({
            selection: {
              anchor: AI.from,
              head: AI.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      zI = AI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.timeout = -1, this.set = !0;
          let {
            delay: LI
          } = II.state.facet(dI);
          this.lintTime = Date.now() + LI, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, LI)
        }
        run() {
          clearTimeout(this.timeout);
          let II = Date.now();
          if (II < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - II);
          else {
            this.set = !1;
            let {
              state: II
            } = this.view, {
              sources: LI
            } = II.facet(dI);
            LI.length && function(II, LI, eI) {
              let AI = [],
                XI = -1;
              for (let aI of II) aI.then((eI => {
                AI.push(eI), clearTimeout(XI), AI.length == II.length ? LI(AI) : XI = setTimeout((() => LI(AI)), 200)
              }), eI)
            }(LI.map((II => Promise.resolve(II(this.view)))), (LI => {
              this.view.state.doc == II.doc && this.view.dispatch(function(II, LI) {
                return {
                  effects: uI(II, [yI.of(LI)])
                }
              }(this.view.state, LI.reduce(((II, LI) => II.concat(LI)))))
            }), (II => {
              (0, AI.Y)(this.view.state, II)
            }))
          }
        }
        update(II) {
          let LI = II.state.facet(dI);
          (II.docChanged || LI != II.startState.facet(dI) || LI.needsRefresh && LI.needsRefresh(II)) && (this.lintTime = Date.now() + LI.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, LI.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const dI = XI.t.define({
      combine: II => ({
        sources: II.map((II => II.source)).filter((II => null != II)),
        ...(0, XI.V)(II.map((II => II.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: CI,
          tooltipFilter: CI,
          needsRefresh: (II, LI) => II ? LI ? eI => II(eI) || LI(eI) : II : LI,
          hideOn: (II, LI) => II ? LI ? (eI, AI, XI) => II(eI, AI, XI) || LI(eI, AI, XI) : II : LI,
          autoPanel: (II, LI) => II || LI
        })
      })
    });

    function CI(II, LI) {
      return II ? LI ? (eI, AI) => LI(II(eI, AI), AI) : II : LI
    }

    function wI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [dI.of({
        source: II,
        config: LI
      }), zI, NI]
    }

    function mI(II) {
      let LI = [];
      if (II) II: for (let {
          name: eI
        }
        of II) {
        for (let II = 0; II < eI.length; II++) {
          let AI = eI[II];
          if (/[a-zA-Z]/.test(AI) && !LI.some((II => II.toLowerCase() == AI.toLowerCase()))) {
            LI.push(AI);
            continue II
          }
        }
        LI.push("")
      }
      return LI
    }

    function UI(II, LI, eI) {
      var AI;
      let XI = eI ? mI(LI.actions) : [];
      return (0, aI.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + LI.severity
      }, (0, aI.b)("span", {
        class: "cm-diagnosticText"
      }, LI.renderMessage ? LI.renderMessage(II) : LI.message), null === (AI = LI.actions) || void 0 === AI ? void 0 : AI.map(((eI, AI) => {
        let KI = !1,
          SI = AI => {
            if (AI.preventDefault(), KI) return;
            KI = !0;
            let XI = fI(II.state.field(vI).diagnostics, LI);
            XI && eI.apply(II, XI.from, XI.to)
          },
          {
            name: GI
          } = eI,
          uI = XI[AI] ? GI.indexOf(XI[AI]) : -1,
          yI = uI < 0 ? GI : [GI.slice(0, uI), (0, aI.b)("u", GI.slice(uI, uI + 1)), GI.slice(uI + 1)],
          TI = eI.markClass ? " " + eI.markClass : "";
        return (0, aI.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + TI,
          onclick: SI,
          onmousedown: SI,
          "aria-label": ` Action: ${GI}${uI<0?"":` (access key "${XI[AI]})"`}.`
        }, yI)
      })), LI.source && (0, aI.b)("div", {
        class: "cm-diagnosticSource"
      }, LI.source))
    }
    class sI extends AI.r {
      constructor(II) {
        super(), this.sev = II
      }
      eq(II) {
        return II.sev == this.sev
      }
      toDOM() {
        return (0, aI.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class WI {
      constructor(II, LI) {
        this.diagnostic = LI, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = UI(II, LI, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class FI {
      constructor(II) {
        this.view = II, this.items = [];
        this.list = (0, aI.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: LI => {
            if (!(LI.ctrlKey || LI.altKey || LI.metaKey)) {
              if (27 == LI.keyCode) hI(this.view), this.view.focus();
              else if (38 == LI.keyCode || 33 == LI.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == LI.keyCode || 34 == LI.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == LI.keyCode) this.moveSelection(0);
              else if (35 == LI.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == LI.keyCode) this.view.focus();
              else {
                if (!(LI.keyCode >= 65 && LI.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: eI
                  } = this.items[this.selectedIndex], AI = mI(eI.actions);
                  for (let XI = 0; XI < AI.length; XI++)
                    if (AI[XI].toUpperCase().charCodeAt(0) == LI.keyCode) {
                      let LI = fI(this.view.state.field(vI).diagnostics, eI);
                      LI && eI.actions[XI].apply(II, LI.from, LI.to)
                    }
                }
              }
              LI.preventDefault()
            }
          },
          onclick: II => {
            for (let LI = 0; LI < this.items.length; LI++) this.items[LI].dom.contains(II.target) && this.moveSelection(LI)
          }
        }), this.dom = (0, aI.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, aI.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => hI(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let II = this.view.state.field(vI).selected;
        if (!II) return -1;
        for (let LI = 0; LI < this.items.length; LI++)
          if (this.items[LI].diagnostic == II.diagnostic) return LI;
        return -1
      }
      update() {
        let {
          diagnostics: II,
          selected: LI
        } = this.view.state.field(vI), eI = 0, AI = !1, XI = null, aI = new Set;
        for (II.between(0, this.view.state.doc.length, ((II, KI, SI) => {
            let {
              spec: fI
            } = SI;
            for (let GI of fI.diagnostics) {
              if (aI.has(GI)) continue;
              aI.add(GI);
              let II, KI = -1;
              for (let LI = eI; LI < this.items.length; LI++)
                if (this.items[LI].diagnostic == GI) {
                  KI = LI;
                  break
                } KI < 0 ? (II = new WI(this.view, GI), this.items.splice(eI, 0, II), AI = !0) : (II = this.items[KI], KI > eI && (this.items.splice(eI, KI - eI), AI = !0)), LI && II.diagnostic == LI.diagnostic ? II.dom.hasAttribute("aria-selected") || (II.dom.setAttribute("aria-selected", "true"), XI = II) : II.dom.hasAttribute("aria-selected") && II.dom.removeAttribute("aria-selected"), eI++
            }
          })); eI < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) AI = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new WI(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), AI = !0), XI ? (this.list.setAttribute("aria-activedescendant", XI.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: XI.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: II => {
            let {
              sel: LI,
              panel: eI
            } = II, AI = eI.height / this.list.offsetHeight;
            LI.top < eI.top ? this.list.scrollTop -= (eI.top - LI.top) / AI : LI.bottom > eI.bottom && (this.list.scrollTop += (LI.bottom - eI.bottom) / AI)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), AI && this.sync()
      }
      sync() {
        let II = this.list.firstChild;

        function LI() {
          let LI = II;
          II = LI.nextSibling, LI.remove()
        }
        for (let eI of this.items)
          if (eI.dom.parentNode == this.list) {
            for (; II != eI.dom;) LI();
            II = eI.dom.nextSibling
          } else this.list.insertBefore(eI.dom, II);
        for (; II;) LI()
      }
      moveSelection(II) {
        if (this.selectedIndex < 0) return;
        let LI = fI(this.view.state.field(vI).diagnostics, this.items[II].diagnostic);
        LI && this.view.dispatch({
          selection: {
            anchor: LI.from,
            head: LI.to
          },
          scrollIntoView: !0,
          effects: HI.of(LI)
        })
      }
      static open(II) {
        return new FI(II)
      }
    }

    function lI(II) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(II)}</svg>')`
    }

    function nI(II) {
      return lI(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${II}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const DI = AI.i.baseTheme({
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
        backgroundImage: nI("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: nI("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: nI("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: nI("#66d")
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

    function OI(II) {
      return "error" == II ? 4 : "warning" == II ? 3 : "info" == II ? 2 : 1
    }

    function MI(II) {
      let LI = "hint",
        eI = 1;
      for (let AI of II) {
        let II = OI(AI.severity);
        II > eI && (eI = II, LI = AI.severity)
      }
      return LI
    }
    AI.l;
    const NI = [vI, AI.i.Oe.compute([vI], (II => {
      let {
        selected: LI,
        panel: eI
      } = II.field(vI);
      return LI && eI && LI.from != LI.to ? AI.d.set([cI.range(LI.from, LI.to)]) : AI.d.none
    })), (0, AI.P)(JI, {
      hideOn: GI
    }), DI]
  },
  54723: (II, LI, eI) => {
    eI.d(LI, {
      d: () => kI,
      e: () => BI,
      g: () => oI
    });
    var AI = eI(54685),
      XI = eI(54678),
      aI = eI(54698);
    const KI = "function" == typeof String.prototype.normalize ? II => II.normalize("NFKD") : II => II;
    class SI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.length,
          XI = arguments.length > 4 ? arguments[4] : void 0,
          aI = arguments.length > 5 ? arguments[5] : void 0;
        this.test = aI, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = II.iterRange(eI, AI), this.bufferStart = eI, this.normalize = XI ? II => XI(KI(II)) : KI, this.query = this.normalize(LI)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, XI.O)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let II = this.peek();
          if (II < 0) return this.done = !0, this;
          let LI = (0, XI.ab)(II),
            eI = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, XI.R)(II);
          let AI = this.normalize(LI);
          if (AI.length)
            for (let XI = 0, aI = eI;; XI++) {
              let II = AI.charCodeAt(XI),
                KI = this.match(II, aI, this.bufferPos + this.bufferStart);
              if (XI == AI.length - 1) {
                if (KI) return this.value = KI, this;
                break
              }
              aI == eI && XI < LI.length && LI.charCodeAt(XI) == II && aI++
            }
        }
      }
      match(II, LI, eI) {
        let AI = null;
        for (let XI = 0; XI < this.matches.length; XI += 2) {
          let LI = this.matches[XI],
            aI = !1;
          this.query.charCodeAt(LI) == II && (LI == this.query.length - 1 ? AI = {
            from: this.matches[XI + 1],
            to: eI
          } : (this.matches[XI]++, aI = !0)), aI || (this.matches.splice(XI, 2), XI -= 2)
        }
        return this.query.charCodeAt(0) == II && (1 == this.query.length ? AI = {
          from: LI,
          to: eI
        } : this.matches.push(1, LI)), AI && this.test && !this.test(AI.from, AI.to, this.buffer, this.bufferStart) && (AI = null), AI
      }
    }
    "undefined" != typeof Symbol && (SI.prototype[Symbol.iterator] = function() {
      return this
    });
    const fI = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      GI = "gm" + (null == /x/.unicode ? "" : "u");
    class uI {
      constructor(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.length;
        if (this.text = II, this.to = XI, this.curLine = "", this.done = !1, this.value = fI, /\\[sWDnr]|\n|\r|\[\^/.test(LI)) return new HI(II, LI, eI, AI, XI);
        this.re = new RegExp(LI, GI + ((null === eI || void 0 === eI ? void 0 : eI.ignoreCase) ? "i" : "")), this.test = null === eI || void 0 === eI ? void 0 : eI.test, this.iter = II.iter();
        let aI = II.lineAt(AI);
        this.curLineStart = aI.from, this.matchPos = vI(II, AI), this.getLine(this.curLineStart)
      }
      getLine(II) {
        this.iter.next(II), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let II = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = II;
          let LI = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (LI) {
            let eI = this.curLineStart + LI.index,
              AI = eI + LI[0].length;
            if (this.matchPos = vI(this.text, AI + (eI == AI ? 1 : 0)), eI == this.curLineStart + this.curLine.length && this.nextLine(), (eI < AI || eI > this.value.to) && (!this.test || this.test(eI, AI, LI))) return this.value = {
              from: eI,
              to: AI,
              match: LI
            }, this;
            II = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), II = 0
          }
        }
      }
    }
    const yI = new WeakMap;
    class TI {
      constructor(II, LI) {
        this.from = II, this.text = LI
      }
      get to() {
        return this.from + this.text.length
      }
      static get(II, LI, eI) {
        let AI = yI.get(II);
        if (!AI || AI.from >= eI || AI.to <= LI) {
          let AI = new TI(LI, II.sliceString(LI, eI));
          return yI.set(II, AI), AI
        }
        if (AI.from == LI && AI.to == eI) return AI;
        let {
          text: XI,
          from: aI
        } = AI;
        return aI > LI && (XI = II.sliceString(LI, aI) + XI, aI = LI), AI.to < eI && (XI += II.sliceString(AI.to, eI)), yI.set(II, new TI(aI, XI)), new TI(LI, XI.slice(LI - aI, eI - aI))
      }
    }
    class HI {
      constructor(II, LI, eI, AI, XI) {
        this.text = II, this.to = XI, this.done = !1, this.value = fI, this.matchPos = vI(II, AI), this.re = new RegExp(LI, GI + ((null === eI || void 0 === eI ? void 0 : eI.ignoreCase) ? "i" : "")), this.test = null === eI || void 0 === eI ? void 0 : eI.test, this.flat = TI.get(II, AI, this.chunkEnd(AI + 5e3))
      }
      chunkEnd(II) {
        return II >= this.to ? this.to : this.text.lineAt(II).to
      }
      next() {
        for (;;) {
          let II = this.re.lastIndex = this.matchPos - this.flat.from,
            LI = this.re.exec(this.flat.text);
          if (LI && !LI[0] && LI.index == II && (this.re.lastIndex = II + 1, LI = this.re.exec(this.flat.text)), LI) {
            let II = this.flat.from + LI.index,
              eI = II + LI[0].length;
            if ((this.flat.to >= this.to || LI.index + LI[0].length <= this.flat.text.length - 10) && (!this.test || this.test(II, eI, LI))) return this.value = {
              from: II,
              to: eI,
              match: LI
            }, this.matchPos = vI(this.text, eI + (II == eI ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = TI.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function vI(II, LI) {
      if (LI >= II.length) return LI;
      let eI, AI = II.lineAt(LI);
      for (; LI < AI.to && (eI = AI.text.charCodeAt(LI - AI.from)) >= 56320 && eI < 57344;) LI++;
      return LI
    }
    "undefined" != typeof Symbol && (uI.prototype[Symbol.iterator] = HI.prototype[Symbol.iterator] = function() {
      return this
    });
    const cI = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      JI = XI.t.define({
        combine: II => (0, XI.V)(II, cI, {
          highlightWordAroundCursor: (II, LI) => II || LI,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function BI(II) {
      let LI = [CI, dI];
      return II && LI.push(JI.of(II)), LI
    }
    const hI = AI.d.mark({
        class: "cm-selectionMatch"
      }),
      pI = AI.d.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function zI(II, LI, eI, AI) {
      return (0 == eI || II(LI.sliceDoc(eI - 1, eI)) != XI.i.Word) && (AI == LI.doc.length || II(LI.sliceDoc(AI, AI + 1)) != XI.i.Word)
    }
    const dI = AI.o.fromClass(class {
        constructor(II) {
          this.Oe = this.getDeco(II)
        }
        update(II) {
          (II.selectionSet || II.docChanged || II.viewportChanged) && (this.Oe = this.getDeco(II.view))
        }
        getDeco(II) {
          let LI = II.state.facet(JI),
            {
              state: eI
            } = II,
            aI = eI.selection;
          if (aI.cT.length > 1) return AI.d.none;
          let KI, fI = aI.main,
            GI = null;
          if (fI.empty) {
            if (!LI.highlightWordAroundCursor) return AI.d.none;
            let II = eI.wordAt(fI.head);
            if (!II) return AI.d.none;
            GI = eI.charCategorizer(fI.head), KI = eI.sliceDoc(II.from, II.to)
          } else {
            let II = fI.to - fI.from;
            if (II < LI.minSelectionLength || II > 200) return AI.d.none;
            if (LI.wholeWords) {
              if (KI = eI.sliceDoc(fI.from, fI.to), GI = eI.charCategorizer(fI.head), !zI(GI, eI, fI.from, fI.to) || ! function(II, LI, eI, AI) {
                  return II(LI.sliceDoc(eI, eI + 1)) == XI.i.Word && II(LI.sliceDoc(AI - 1, AI)) == XI.i.Word
                }(GI, eI, fI.from, fI.to)) return AI.d.none
            } else if (KI = eI.sliceDoc(fI.from, fI.to), !KI) return AI.d.none
          }
          let uI = [];
          for (let XI of II.gLI) {
            let II = new SI(eI.doc, KI, XI.from, XI.to);
            for (; !II.next().done;) {
              let {
                from: XI,
                to: aI
              } = II.value;
              if ((!GI || zI(GI, eI, XI, aI)) && (fI.empty && XI <= fI.from && aI >= fI.to ? uI.push(pI.range(XI, aI)) : (XI >= fI.to || aI <= fI.from) && uI.push(hI.range(XI, aI)), uI.length > LI.maxMatches)) return AI.d.none
            }
          }
          return AI.d.set(uI)
        }
      }, {
        Oe: II => II.Oe
      }),
      CI = AI.i.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const wI = XI.t.define({
      combine: II => (0, XI.V)(II, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: II => new IL(II),
        scrollToMatch: II => AI.i.scrollIntoView(II)
      })
    });
    class mI {
      constructor(II) {
        this.search = II.search, this.caseSensitive = !!II.caseSensitive, this.literal = !!II.literal, this.regexp = !!II.regexp, this.replace = II.replace || "", this.valid = !!this.search && (!this.regexp || function(II) {
          try {
            return new RegExp(II, GI), !0
          } catch (LI) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!II.wholeWord, this.test = II.test
      }
      unquote(II) {
        return this.literal ? II : II.replace(/\\([nrt\\])/g, ((II, LI) => "n" == LI ? "\n" : "r" == LI ? "\r" : "t" == LI ? "\t" : "\\"))
      }
      eq(II) {
        return this.search == II.search && this.replace == II.replace && this.caseSensitive == II.caseSensitive && this.regexp == II.regexp && this.wholeWord == II.wholeWord && this.test == II.test
      }
      create() {
        return this.regexp ? new DI(this) : new WI(this)
      }
      getCursor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eI = arguments.length > 2 ? arguments[2] : void 0,
          AI = II.doc ? II : XI.p.create({
            doc: II
          });
        return null == eI && (eI = AI.doc.length), this.regexp ? FI(this, AI, LI, eI) : sI(this, AI, LI, eI)
      }
    }
    class UI {
      constructor(II) {
        this.spec = II
      }
    }

    function sI(II, LI, eI, AI) {
      let aI;
      var KI, fI;
      return II.wholeWord && (KI = LI.doc, fI = LI.charCategorizer(LI.selection.main.head), aI = (II, LI, eI, AI) => ((AI > II || AI + eI.length < LI) && (AI = Math.max(0, II - 2), eI = KI.sliceString(AI, Math.min(KI.length, LI + 2))), (fI(lI(eI, II - AI)) != XI.i.Word || fI(nI(eI, II - AI)) != XI.i.Word) && (fI(nI(eI, LI - AI)) != XI.i.Word || fI(lI(eI, LI - AI)) != XI.i.Word))), II.test && (aI = function(II, LI, eI) {
        return (AI, XI, aI, KI) => {
          if (eI && !eI(AI, XI, aI, KI)) return !1;
          let SI = AI >= KI && XI <= KI + aI.length ? aI.slice(AI - KI, XI - KI) : LI.doc.sliceString(AI, XI);
          return II(SI, LI, AI, XI)
        }
      }(II.test, LI, aI)), new SI(LI.doc, II.unquoted, eI, AI, II.caseSensitive ? void 0 : II => II.toLowerCase(), aI)
    }
    class WI extends UI {
      constructor(II) {
        super(II)
      }
      nextMatch(II, LI, eI) {
        let AI = sI(this.spec, II, eI, II.doc.length).nextOverlapping();
        if (AI.done) {
          let eI = Math.min(II.doc.length, LI + this.spec.unquoted.length);
          AI = sI(this.spec, II, 0, eI).nextOverlapping()
        }
        return AI.done || AI.value.from == LI && AI.value.to == eI ? null : AI.value
      }
      prevMatchInRange(II, LI, eI) {
        for (let AI = eI;;) {
          let eI = Math.max(LI, AI - 1e4 - this.spec.unquoted.length),
            XI = sI(this.spec, II, eI, AI),
            aI = null;
          for (; !XI.nextOverlapping().done;) aI = XI.value;
          if (aI) return aI;
          if (eI == LI) return null;
          AI -= 1e4
        }
      }
      prevMatch(II, LI, eI) {
        let AI = this.prevMatchInRange(II, 0, LI);
        return AI || (AI = this.prevMatchInRange(II, Math.max(0, eI - this.spec.unquoted.length), II.doc.length)), !AI || AI.from == LI && AI.to == eI ? null : AI
      }
      getReplacement(II) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(II, LI) {
        let eI = sI(this.spec, II, 0, II.doc.length),
          AI = [];
        for (; !eI.next().done;) {
          if (AI.length >= LI) return null;
          AI.push(eI.value)
        }
        return AI
      }
      highlight(II, LI, eI, AI) {
        let XI = sI(this.spec, II, Math.max(0, LI - this.spec.unquoted.length), Math.min(eI + this.spec.unquoted.length, II.doc.length));
        for (; !XI.next().done;) AI(XI.value.from, XI.value.to)
      }
    }

    function FI(II, LI, eI, AI) {
      let aI;
      var KI;
      return II.wholeWord && (KI = LI.charCategorizer(LI.selection.main.head), aI = (II, LI, eI) => !eI[0].length || (KI(lI(eI.input, eI.index)) != XI.i.Word || KI(nI(eI.input, eI.index)) != XI.i.Word) && (KI(nI(eI.input, eI.index + eI[0].length)) != XI.i.Word || KI(lI(eI.input, eI.index + eI[0].length)) != XI.i.Word)), II.test && (aI = function(II, LI, eI) {
        return (AI, XI, aI) => (!eI || eI(AI, XI, aI)) && II(aI[0], LI, AI, XI)
      }(II.test, LI, aI)), new uI(LI.doc, II.search, {
        ignoreCase: !II.caseSensitive,
        test: aI
      }, eI, AI)
    }

    function lI(II, LI) {
      return II.slice((0, XI.X)(II, LI, !1), LI)
    }

    function nI(II, LI) {
      return II.slice(LI, (0, XI.X)(II, LI))
    }
    class DI extends UI {
      nextMatch(II, LI, eI) {
        let AI = FI(this.spec, II, eI, II.doc.length).next();
        return AI.done && (AI = FI(this.spec, II, 0, LI).next()), AI.done ? null : AI.value
      }
      prevMatchInRange(II, LI, eI) {
        for (let AI = 1;; AI++) {
          let XI = Math.max(LI, eI - 1e4 * AI),
            aI = FI(this.spec, II, XI, eI),
            KI = null;
          for (; !aI.next().done;) KI = aI.value;
          if (KI && (XI == LI || KI.from > XI + 10)) return KI;
          if (XI == LI) return null
        }
      }
      prevMatch(II, LI, eI) {
        return this.prevMatchInRange(II, 0, LI) || this.prevMatchInRange(II, eI, II.doc.length)
      }
      getReplacement(II) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((LI, eI) => {
          if ("&" == eI) return II.match[0];
          if ("$" == eI) return "$";
          for (let AI = eI.length; AI > 0; AI--) {
            let LI = +eI.slice(0, AI);
            if (LI > 0 && LI < II.match.length) return II.match[LI] + eI.slice(AI)
          }
          return LI
        }))
      }
      matchAll(II, LI) {
        let eI = FI(this.spec, II, 0, II.doc.length),
          AI = [];
        for (; !eI.next().done;) {
          if (AI.length >= LI) return null;
          AI.push(eI.value)
        }
        return AI
      }
      highlight(II, LI, eI, AI) {
        let XI = FI(this.spec, II, Math.max(0, LI - 250), Math.min(eI + 250, II.doc.length));
        for (; !XI.next().done;) AI(XI.value.from, XI.value.to)
      }
    }
    const OI = XI.F.define(),
      MI = XI.F.define(),
      NI = XI.J.define({
        create: II => new ZI(tI(II).create(), null),
        update(II, LI) {
          for (let eI of LI.effects) eI.is(OI) ? II = new ZI(eI.value.create(), II.panel) : eI.is(MI) && (II = new ZI(II.query, eI.value ? qI : null));
          return II
        },
        provide: II => AI.kb.from(II, (II => II.panel))
      });
    class ZI {
      constructor(II, LI) {
        this.query = II, this.panel = LI
      }
    }
    const jI = AI.d.mark({
        class: "cm-searchMatch"
      }),
      QI = AI.d.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      iI = AI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.Oe = this.highlight(II.state.field(NI))
        }
        update(II) {
          let LI = II.state.field(NI);
          (LI != II.startState.field(NI) || II.docChanged || II.selectionSet || II.viewportChanged) && (this.Oe = this.highlight(LI))
        }
        highlight(II) {
          let {
            query: LI,
            panel: eI
          } = II;
          if (!eI || !LI.spec.valid) return AI.d.none;
          let {
            view: aI
          } = this, KI = new XI.y;
          for (let AI = 0, XI = aI.gLI, SI = XI.length; AI < SI; AI++) {
            let {
              from: II,
              to: eI
            } = XI[AI];
            for (; AI < SI - 1 && eI > XI[AI + 1].from - 500;) eI = XI[++AI].to;
            LI.highlight(aI.state, II, eI, ((II, LI) => {
              let eI = aI.state.selection.cT.some((eI => eI.from == II && eI.to == LI));
              KI.add(II, LI, eI ? QI : jI)
            }))
          }
          return KI.finish()
        }
      }, {
        Oe: II => II.Oe
      });

    function VI(II) {
      return LI => {
        let eI = LI.state.field(NI, !1);
        return eI && eI.query.spec.valid ? II(LI, eI) : bI(LI)
      }
    }
    const EI = VI(((II, LI) => {
        let {
          query: eI
        } = LI, {
          to: AI
        } = II.state.selection.main, aI = eI.nextMatch(II.state, AI, AI);
        if (!aI) return !1;
        let KI = XI.m.single(aI.from, aI.to),
          SI = II.state.facet(wI);
        return II.dispatch({
          selection: KI,
          effects: [XL(II, aI), SI.scrollToMatch(KI.main, II)],
          userEvent: "select.search"
        }), PI(II), !0
      })),
      xI = VI(((II, LI) => {
        let {
          query: eI
        } = LI, {
          state: AI
        } = II, {
          from: aI
        } = AI.selection.main, KI = eI.prevMatch(AI, aI, aI);
        if (!KI) return !1;
        let SI = XI.m.single(KI.from, KI.to),
          fI = II.state.facet(wI);
        return II.dispatch({
          selection: SI,
          effects: [XL(II, KI), fI.scrollToMatch(SI.main, II)],
          userEvent: "select.search"
        }), PI(II), !0
      })),
      YI = VI(((II, LI) => {
        let {
          query: eI
        } = LI, AI = eI.matchAll(II.state, 1e3);
        return !(!AI || !AI.length) && (II.dispatch({
          selection: XI.m.create(AI.map((II => XI.m.range(II.from, II.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      rI = VI(((II, LI) => {
        let {
          query: eI
        } = LI, {
          state: aI
        } = II, {
          from: KI,
          to: SI
        } = aI.selection.main;
        if (aI.readOnly) return !1;
        let fI = eI.nextMatch(aI, KI, KI);
        if (!fI) return !1;
        let GI, uI, yI = fI,
          TI = [],
          HI = [];
        yI.from == KI && yI.to == SI && (uI = aI.toText(eI.getReplacement(yI)), TI.push({
          from: yI.from,
          to: yI.to,
          insert: uI
        }), yI = eI.nextMatch(aI, yI.from, yI.to), HI.push(AI.i.announce.of(aI.phrase("replaced match on line $", aI.doc.lineAt(KI).number) + ".")));
        let vI = II.state.changes(TI);
        return yI && (GI = XI.m.single(yI.from, yI.to).map(vI), HI.push(XL(II, yI)), HI.push(aI.facet(wI).scrollToMatch(GI.main, II))), II.dispatch({
          changes: vI,
          selection: GI,
          effects: HI,
          userEvent: "input.replace"
        }), !0
      })),
      RI = VI(((II, LI) => {
        let {
          query: eI
        } = LI;
        if (II.state.readOnly) return !1;
        let XI = eI.matchAll(II.state, 1e9).map((II => {
          let {
            from: LI,
            to: AI
          } = II;
          return {
            from: LI,
            to: AI,
            insert: eI.getReplacement(II)
          }
        }));
        if (!XI.length) return !1;
        let aI = II.state.phrase("replaced $ matches", XI.length) + ".";
        return II.dispatch({
          changes: XI,
          effects: AI.i.announce.of(aI),
          userEvent: "input.replace.all"
        }), !0
      }));

    function qI(II) {
      return II.state.facet(wI).createPanel(II)
    }

    function tI(II, LI) {
      var eI, AI, XI, aI, KI;
      let SI = II.selection.main,
        fI = SI.empty || SI.to > SI.from + 100 ? "" : II.sliceDoc(SI.from, SI.to);
      if (LI && !fI) return LI;
      let GI = II.facet(wI);
      return new mI({
        search: (null !== (eI = null === LI || void 0 === LI ? void 0 : LI.literal) && void 0 !== eI ? eI : GI.literal) ? fI : fI.replace(/\n/g, "\\n"),
        caseSensitive: null !== (AI = null === LI || void 0 === LI ? void 0 : LI.caseSensitive) && void 0 !== AI ? AI : GI.caseSensitive,
        literal: null !== (XI = null === LI || void 0 === LI ? void 0 : LI.literal) && void 0 !== XI ? XI : GI.literal,
        regexp: null !== (aI = null === LI || void 0 === LI ? void 0 : LI.regexp) && void 0 !== aI ? aI : GI.regexp,
        wholeWord: null !== (KI = null === LI || void 0 === LI ? void 0 : LI.wholeWord) && void 0 !== KI ? KI : GI.wholeWord
      })
    }

    function gI(II) {
      let LI = (0, AI.A)(II, qI);
      return LI && LI.dom.querySelector("[main-field]")
    }

    function PI(II) {
      let LI = gI(II);
      LI && LI == II.root.activeElement && LI.select()
    }
    const bI = II => {
        let LI = II.state.field(NI, !1);
        if (LI && LI.panel) {
          let eI = gI(II);
          if (eI && eI != II.root.activeElement) {
            let AI = tI(II.state, LI.query.spec);
            AI.valid && II.dispatch({
              effects: OI.of(AI)
            }), eI.focus(), eI.select()
          }
        } else II.dispatch({
          effects: [MI.of(!0), LI ? OI.of(tI(II.state, LI.query.spec)) : XI.F.appendConfig.of(KL)]
        });
        return !0
      },
      kI = II => {
        let LI = II.state.field(NI, !1);
        if (!LI || !LI.panel) return !1;
        let eI = (0, AI.A)(II, qI);
        return eI && eI.dom.contains(II.root.activeElement) && II.focus(), II.dispatch({
          effects: MI.of(!1)
        }), !0
      },
      oI = [{
        key: "Mod-f",
        run: bI,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: EI,
        shift: xI,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: EI,
        shift: xI,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: kI,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II, AI = LI.selection;
          if (AI.cT.length > 1 || AI.main.empty) return !1;
          let {
            from: aI,
            to: KI
          } = AI.main, fI = [], GI = 0;
          for (let uI = new SI(LI.doc, LI.sliceDoc(aI, KI)); !uI.next().done;) {
            if (fI.length > 1e3) return !1;
            uI.value.from == aI && (GI = fI.length), fI.push(XI.m.range(uI.value.from, uI.value.to))
          }
          return eI(LI.update({
            selection: XI.m.create(fI, GI),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: II => {
          let {
            state: LI
          } = II, eI = String(LI.doc.lineAt(II.state.selection.main.head).number), {
            close: aI,
            result: KI
          } = (0, AI.ib)(II, {
            label: LI.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: eI
            },
            focus: !0,
            submitLabel: LI.phrase("go")
          });
          return KI.then((eI => {
            let KI = eI && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(eI.elements.line.value);
            if (!KI) return void II.dispatch({
              effects: aI
            });
            let SI = LI.doc.lineAt(LI.selection.main.head),
              [, fI, GI, uI, yI] = KI,
              TI = uI ? +uI.slice(1) : 0,
              HI = GI ? +GI : SI.number;
            if (GI && yI) {
              let II = HI / 100;
              fI && (II = II * ("-" == fI ? -1 : 1) + SI.number / LI.doc.lines), HI = Math.round(LI.doc.lines * II)
            } else GI && fI && (HI = HI * ("-" == fI ? -1 : 1) + SI.number);
            let vI = LI.doc.line(Math.max(1, Math.min(LI.doc.lines, HI))),
              cI = XI.m.cursor(vI.from + Math.max(0, Math.min(TI, vI.length)));
            II.dispatch({
              effects: [aI, AI.i.scrollIntoView(cI.from, {
                y: "center"
              })],
              selection: cI
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II, {
            cT: aI
          } = LI.selection;
          if (aI.some((II => II.from === II.to))) return (II => {
            let {
              state: LI,
              dispatch: eI
            } = II, {
              selection: AI
            } = LI, aI = XI.m.create(AI.cT.map((II => LI.wordAt(II.head) || XI.m.cursor(II.head))), AI.mainIndex);
            return !aI.eq(AI) && (eI(LI.update({
              selection: aI
            })), !0)
          })({
            state: LI,
            dispatch: eI
          });
          let KI = LI.sliceDoc(aI[0].from, aI[0].to);
          if (LI.selection.cT.some((II => LI.sliceDoc(II.from, II.to) != KI))) return !1;
          let fI = function(II, LI) {
            let {
              main: eI,
              cT: AI
            } = II.selection, XI = II.wordAt(eI.head), aI = XI && XI.from == eI.from && XI.to == eI.to;
            for (let KI = !1, fI = new SI(II.doc, LI, AI[AI.length - 1].to);;) {
              if (fI.next(), !fI.done) {
                if (KI && AI.some((II => II.from == fI.value.from))) continue;
                if (aI) {
                  let LI = II.wordAt(fI.value.from);
                  if (!LI || LI.from != fI.value.from || LI.to != fI.value.to) continue
                }
                return fI.value
              }
              if (KI) return null;
              fI = new SI(II.doc, LI, 0, Math.max(0, AI[AI.length - 1].from - 1)), KI = !0
            }
          }(LI, KI);
          return !!fI && (eI(LI.update({
            selection: LI.selection.addRange(XI.m.range(fI.from, fI.to), !1),
            effects: AI.i.scrollIntoView(fI.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class IL {
      constructor(II) {
        this.view = II;
        let LI = this.query = II.state.field(NI).query.spec;

        function eI(II, LI, eI) {
          return (0, aI.b)("button", {
            class: "cm-button",
            name: II,
            onclick: LI,
            type: "button"
          }, eI)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, aI.b)("input", {
          value: LI.search,
          placeholder: LL(II, "Find"),
          "aria-label": LL(II, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, aI.b)("input", {
          value: LI.replace,
          placeholder: LL(II, "Replace"),
          "aria-label": LL(II, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, aI.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: LI.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, aI.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: LI.regexp,
          onchange: this.commit
        }), this.wordField = (0, aI.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: LI.wholeWord,
          onchange: this.commit
        }), this.dom = (0, aI.b)("div", {
          onkeydown: II => this.keydown(II),
          class: "cm-search"
        }, [this.searchField, eI("next", (() => EI(II)), [LL(II, "next")]), eI("prev", (() => xI(II)), [LL(II, "previous")]), eI("select", (() => YI(II)), [LL(II, "all")]), (0, aI.b)("label", null, [this.caseField, LL(II, "match case")]), (0, aI.b)("label", null, [this.reField, LL(II, "regexp")]), (0, aI.b)("label", null, [this.wordField, LL(II, "by word")]), ...II.state.readOnly ? [] : [(0, aI.b)("br"), this.replaceField, eI("replace", (() => rI(II)), [LL(II, "replace")]), eI("replaceAll", (() => RI(II)), [LL(II, "replace all")])], (0, aI.b)("button", {
          name: "close",
          onclick: () => kI(II),
          "aria-label": LL(II, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let II = new mI({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        II.eq(this.query) || (this.query = II, this.view.dispatch({
          effects: OI.of(II)
        }))
      }
      keydown(II) {
        (0, AI.eb)(this.view, II, "search-panel") ? II.preventDefault(): 13 == II.keyCode && II.target == this.searchField ? (II.preventDefault(), (II.shiftKey ? xI : EI)(this.view)) : 13 == II.keyCode && II.target == this.replaceField && (II.preventDefault(), rI(this.view))
      }
      update(II) {
        for (let LI of II.transactions)
          for (let II of LI.effects) II.is(OI) && !II.value.eq(this.query) && this.setQuery(II.value)
      }
      setQuery(II) {
        this.query = II, this.searchField.value = II.search, this.replaceField.value = II.replace, this.caseField.checked = II.caseSensitive, this.reField.checked = II.regexp, this.wordField.checked = II.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(wI).top
      }
    }

    function LL(II, LI) {
      return II.state.phrase(LI)
    }
    const eL = 30,
      AL = /[\s\.,:;?!]/;

    function XL(II, LI) {
      let {
        from: eI,
        to: XI
      } = LI, aI = II.state.doc.lineAt(eI), KI = II.state.doc.lineAt(XI).to, SI = Math.max(aI.from, eI - eL), fI = Math.min(KI, XI + eL), GI = II.state.sliceDoc(SI, fI);
      if (SI != aI.from)
        for (let AI = 0; AI < eL; AI++)
          if (!AL.test(GI[AI + 1]) && AL.test(GI[AI])) {
            GI = GI.slice(AI);
            break
          } if (fI != KI)
        for (let AI = GI.length - 1; AI > GI.length - eL; AI--)
          if (!AL.test(GI[AI - 1]) && AL.test(GI[AI])) {
            GI = GI.slice(0, AI);
            break
          } return AI.i.announce.of(`${II.state.phrase("current match")}. ${GI} ${II.state.phrase("on line")} ${aI.number}.`)
    }
    const aL = AI.i.baseTheme({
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
      KL = [NI, XI.w.low(iI), aL]
  },
  54685: (II, LI, eI) => {
    eI.d(LI, {
      d: () => DI,
      g: () => GL,
      i: () => UX,
      l: () => aK,
      o: () => PL,
      r: () => lI,
      t: () => Fa,
      x: () => PX,
      z: () => aa,
      A: () => Pa,
      D: () => qa,
      H: () => uK,
      M: () => Ba,
      L: () => lK,
      N: () => Ha,
      P: () => Ra,
      T: () => MX,
      V: () => UK,
      Y: () => RL,
      $: () => da,
      db: () => Ua,
      eb: () => jX,
      ib: () => LK,
      kb: () => IK,
      nb: () => ia
    });
    for (var AI = eI(54678), XI = eI(54693), aI = {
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
      }, KI = {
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
      }, SI = "undefined" != typeof navigator && /Mac/.test(navigator.platform), fI = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), GI = 0; GI < 10; GI++) aI[48 + GI] = aI[96 + GI] = String(GI);
    for (GI = 1; GI <= 24; GI++) aI[GI + 111] = "F" + GI;
    for (GI = 65; GI <= 90; GI++) aI[GI] = String.fromCharCode(GI + 32), KI[GI] = String.fromCharCode(GI);
    for (var uI in aI) KI.hasOwnProperty(uI) || (KI[uI] = aI[uI]);
    var yI = eI(54698);
    let TI = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      HI = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const vI = /Edge\/(\d+)/.exec(TI.userAgent),
      cI = /MSIE \d/.test(TI.userAgent),
      JI = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(TI.userAgent),
      BI = !!(cI || JI || vI),
      hI = !BI && /gecko\/(\d+)/i.test(TI.userAgent),
      pI = !BI && /Chrome\/(\d+)/.exec(TI.userAgent),
      zI = "webkitFontSmoothing" in HI.documentElement.style,
      dI = !BI && /Apple Computer/.test(TI.vendor),
      CI = dI && (/Mobile\/\w+/.test(TI.userAgent) || TI.maxTouchPoints > 2);
    var wI = {
      mac: CI || /Mac/.test(TI.platform),
      windows: /Win/.test(TI.platform),
      linux: /Linux|X11/.test(TI.platform),
      ie: BI,
      ie_version: cI ? HI.documentMode || 6 : JI ? +JI[1] : vI ? +vI[1] : 0,
      gecko: hI,
      gecko_version: hI ? +(/Firefox\/(\d+)/.exec(TI.userAgent) || [0, 0])[1] : 0,
      chrome: !!pI,
      chrome_version: pI ? +pI[1] : 0,
      ios: CI,
      android: /Android\b/.test(TI.userAgent),
      webkit: zI,
      webkit_version: zI ? +(/\bAppleWebKit\/(\d+)/.exec(TI.userAgent) || [0, 0])[1] : 0,
      safari: dI,
      safari_version: dI ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(TI.userAgent) || [0, 0])[1] : 0,
      tabSize: null != HI.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function mI(II, LI) {
      for (let eI in II) "class" == eI && LI.class ? LI.class += " " + II.class : "style" == eI && LI.style ? LI.style += ";" + II.style : LI[eI] = II[eI];
      return LI
    }
    const UI = Object.create(null);

    function sI(II, LI, eI) {
      if (II == LI) return !0;
      II || (II = UI), LI || (LI = UI);
      let AI = Object.keys(II),
        XI = Object.keys(LI);
      if (AI.length - (eI && AI.indexOf(eI) > -1 ? 1 : 0) != XI.length - (eI && XI.indexOf(eI) > -1 ? 1 : 0)) return !1;
      for (let aI of AI)
        if (aI != eI && (-1 == XI.indexOf(aI) || II[aI] !== LI[aI])) return !1;
      return !0
    }

    function WI(II, LI, eI) {
      let AI = !1;
      if (LI)
        for (let XI in LI) eI && XI in eI || (AI = !0, "style" == XI ? II.style.cssText = "" : II.removeAttribute(XI));
      if (eI)
        for (let XI in eI) LI && LI[XI] == eI[XI] || (AI = !0, "style" == XI ? II.style.cssText = eI[XI] : II.setAttribute(XI, eI[XI]));
      return AI
    }

    function FI(II) {
      let LI = Object.create(null);
      for (let eI = 0; eI < II.attributes.length; eI++) {
        let AI = II.attributes[eI];
        LI[AI.name] = AI.value
      }
      return LI
    }
    class lI {
      eq(II) {
        return !1
      }
      updateDOM(II, LI, eI) {
        return !1
      }
      compare(II) {
        return this == II || this.constructor == II.constructor && this.eq(II)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(II) {
        return !0
      }
      coordsAt(II, LI, eI) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(II) {}
    }
    var nI = function(II) {
      return II[II.Text = 0] = "Text", II[II.WidgetBefore = 1] = "WidgetBefore", II[II.WidgetAfter = 2] = "WidgetAfter", II[II.WidgetRange = 3] = "WidgetRange", II
    }(nI || (nI = {}));
    class DI extends AI.D {
      constructor(II, LI, eI, AI) {
        super(), this.startSide = II, this.endSide = LI, this.widget = eI, this.spec = AI
      }
      get heightRelevant() {
        return !1
      }
      static mark(II) {
        return new OI(II)
      }
      static widget(II) {
        let LI = Math.max(-1e4, Math.min(1e4, II.side || 0)),
          eI = !!II.block;
        return LI += eI && !II.inlineOrder ? LI > 0 ? 3e8 : -4e8 : LI > 0 ? 1e8 : -1e8, new NI(II, LI, LI, eI, II.widget || null, !1)
      }
      static replace(II) {
        let LI, eI, AI = !!II.block;
        if (II.isBlockGap) LI = -5e8, eI = 4e8;
        else {
          let {
            start: XI,
            end: aI
          } = ZI(II, AI);
          LI = (XI ? AI ? -3e8 : -1 : 5e8) - 1, eI = 1 + (aI ? AI ? 2e8 : 1 : -6e8)
        }
        return new NI(II, LI, eI, AI, II.widget || null, !0)
      }
      static line(II) {
        return new MI(II)
      }
      static set(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return AI.B.of(II, LI)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    DI.none = AI.B.empty;
    class OI extends DI {
      constructor(II) {
        let {
          start: LI,
          end: eI
        } = ZI(II);
        super(LI ? -1 : 5e8, eI ? 1 : -6e8, null, II), this.tagName = II.tagName || "span", this.attrs = II.class && II.attributes ? mI(II.attributes, {
          class: II.class
        }) : II.class ? {
          class: II.class
        } : II.attributes || UI
      }
      eq(II) {
        return this == II || II instanceof OI && this.tagName == II.tagName && sI(this.attrs, II.attrs)
      }
      range(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        if (II >= LI) throw new RangeError("Mark decorations may not be empty");
        return super.range(II, LI)
      }
    }
    OI.prototype.point = !1;
    class MI extends DI {
      constructor(II) {
        super(-2e8, -2e8, null, II)
      }
      eq(II) {
        return II instanceof MI && this.spec.class == II.spec.class && sI(this.spec.attributes, II.spec.attributes)
      }
      range(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        if (LI != II) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(II, LI)
      }
    }
    MI.prototype.mapMode = AI.v.TrackBefore, MI.prototype.point = !0;
    class NI extends DI {
      constructor(II, LI, eI, XI, aI, KI) {
        super(LI, eI, aI, II), this.block = XI, this.isReplace = KI, this.mapMode = XI ? LI <= 0 ? AI.v.TrackBefore : AI.v.TrackAfter : AI.v.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? nI.WidgetRange : this.startSide <= 0 ? nI.WidgetBefore : nI.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(II) {
        return II instanceof NI && (LI = this.widget, eI = II.widget, LI == eI || !!(LI && eI && LI.compare(eI))) && this.block == II.block && this.startSide == II.startSide && this.endSide == II.endSide;
        var LI, eI
      }
      range(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        if (this.isReplace && (II > LI || II == LI && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && LI != II) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(II, LI)
      }
    }

    function ZI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: eI,
          inclusiveEnd: AI
        } = II;
      return null == eI && (eI = II.inclusive), null == AI && (AI = II.inclusive), {
        start: null !== eI && void 0 !== eI ? eI : LI,
        end: null !== AI && void 0 !== AI ? AI : LI
      }
    }

    function jI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        XI = eI.length - 1;
      XI >= 0 && eI[XI] + AI >= II ? eI[XI] = Math.max(eI[XI], LI) : eI.push(II, LI)
    }
    NI.prototype.point = !0;
    class QI extends AI.D {
      constructor(II, LI) {
        super(), this.tagName = II, this.attributes = LI
      }
      eq(II) {
        return II == this || II instanceof QI && this.tagName == II.tagName && sI(this.attributes, II.attributes)
      }
      static create(II) {
        return new QI(II.tagName, II.attributes || UI)
      }
      static set(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return AI.B.of(II, LI)
      }
    }

    function iI(II) {
      let LI;
      return LI = 11 == II.nodeType ? II.getSelection ? II : II.ownerDocument : II, LI.getSelection()
    }

    function VI(II, LI) {
      return !!LI && (II == LI || II.contains(1 != LI.nodeType ? LI.parentNode : LI))
    }

    function EI(II, LI) {
      if (!LI.anchorNode) return !1;
      try {
        return VI(II, LI.anchorNode)
      } catch (eI) {
        return !1
      }
    }

    function xI(II) {
      return 3 == II.nodeType ? AL(II, 0, II.nodeValue.length).getClientRects() : 1 == II.nodeType ? II.getClientRects() : []
    }

    function YI(II, LI, eI, AI) {
      return !!eI && (qI(II, LI, eI, AI, -1) || qI(II, LI, eI, AI, 1))
    }

    function rI(II) {
      for (var LI = 0;; LI++)
        if (!(II = II.previousSibling)) return LI
    }

    function RI(II) {
      return 1 == II.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(II.nodeName)
    }

    function qI(II, LI, eI, AI, XI) {
      for (;;) {
        if (II == eI && LI == AI) return !0;
        if (LI == (XI < 0 ? 0 : tI(II))) {
          if ("DIV" == II.nodeName) return !1;
          let eI = II.parentNode;
          if (!eI || 1 != eI.nodeType) return !1;
          LI = rI(II) + (XI < 0 ? 0 : 1), II = eI
        } else {
          if (1 != II.nodeType) return !1;
          if (1 == (II = II.childNodes[LI + (XI < 0 ? -1 : 0)]).nodeType && "false" == II.contentEditable) return !1;
          LI = XI < 0 ? tI(II) : 0
        }
      }
    }

    function tI(II) {
      return 3 == II.nodeType ? II.nodeValue.length : II.childNodes.length
    }

    function gI(II, LI) {
      let eI = LI ? II.left : II.right;
      return {
        left: eI,
        right: eI,
        top: II.top,
        bottom: II.bottom
      }
    }

    function PI(II) {
      let LI = II.visualViewport;
      return LI ? {
        left: 0,
        right: LI.width,
        top: 0,
        bottom: LI.height
      } : {
        left: 0,
        right: II.innerWidth,
        top: 0,
        bottom: II.innerHeight
      }
    }

    function bI(II, LI) {
      let eI = LI.width / II.offsetWidth,
        AI = LI.height / II.offsetHeight;
      return (eI > .995 && eI < 1.005 || !isFinite(eI) || Math.abs(LI.width - II.offsetWidth) < 1) && (eI = 1), (AI > .995 && AI < 1.005 || !isFinite(AI) || Math.abs(LI.height - II.offsetHeight) < 1) && (AI = 1), {
        scaleX: eI,
        scaleY: AI
      }
    }

    function kI(II) {
      let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        eI = II.ownerDocument,
        AI = null,
        XI = null;
      for (let aI = II.parentNode; aI && (aI != eI.body && (LI && !AI || !XI));)
        if (1 == aI.nodeType) !XI && aI.scrollHeight > aI.clientHeight && (XI = aI), LI && !AI && aI.scrollWidth > aI.clientWidth && (AI = aI), aI = aI.assignedSlot || aI.parentNode;
        else {
          if (11 != aI.nodeType) break;
          aI = aI.host
        } return {
        x: AI,
        y: XI
      }
    }
    QI.prototype.startSide = QI.prototype.endSide = -1;
    class oI {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(II) {
        return this.anchorNode == II.anchorNode && this.anchorOffset == II.anchorOffset && this.focusNode == II.focusNode && this.focusOffset == II.focusOffset
      }
      setRange(II) {
        let {
          anchorNode: LI,
          focusNode: eI
        } = II;
        this.set(LI, Math.min(II.anchorOffset, LI ? tI(LI) : 0), eI, Math.min(II.focusOffset, eI ? tI(eI) : 0))
      }
      set(II, LI, eI, AI) {
        this.anchorNode = II, this.anchorOffset = LI, this.focusNode = eI, this.focusOffset = AI
      }
    }
    let IL, LL = null;

    function eL(II) {
      if (II.setActive) return II.setActive();
      if (LL) return II.focus(LL);
      let LI = [];
      for (let eI = II; eI && (LI.push(eI, eI.scrollTop, eI.scrollLeft), eI != eI.ownerDocument); eI = eI.parentNode);
      if (II.focus(null == LL ? {
          get preventScroll() {
            return LL = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !LL) {
        LL = !1;
        for (let II = 0; II < LI.length;) {
          let eI = LI[II++],
            AI = LI[II++],
            XI = LI[II++];
          eI.scrollTop != AI && (eI.scrollTop = AI), eI.scrollLeft != XI && (eI.scrollLeft = XI)
        }
      }
    }

    function AL(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI,
        AI = IL || (IL = document.createRange());
      return AI.setEnd(II, eI), AI.setStart(II, LI), AI
    }

    function XL(II, LI, eI, AI) {
      let XI = {
        key: LI,
        code: LI,
        keyCode: eI,
        which: eI,
        cancelable: !0
      };
      AI && ({
        altKey: XI.altKey,
        ctrlKey: XI.ctrlKey,
        shiftKey: XI.shiftKey,
        metaKey: XI.metaKey
      } = AI);
      let aI = new KeyboardEvent("keydown", XI);
      aI.synthetic = !0, II.dispatchEvent(aI);
      let KI = new KeyboardEvent("keyup", XI);
      return KI.synthetic = !0, II.dispatchEvent(KI), aI.defaultPrevented || KI.defaultPrevented
    }

    function aL(II) {
      return II instanceof Window ? II.pageYOffset > Math.max(0, II.document.documentElement.scrollHeight - II.innerHeight - 4) : II.scrollTop > Math.max(1, II.scrollHeight - II.clientHeight - 4)
    }

    function KL(II, LI) {
      for (let eI = II, AI = LI;;) {
        if (3 == eI.nodeType && AI > 0) return {
          node: eI,
          offset: AI
        };
        if (1 == eI.nodeType && AI > 0) {
          if ("false" == eI.contentEditable) return null;
          eI = eI.childNodes[AI - 1], AI = tI(eI)
        } else {
          if (!eI.parentNode || RI(eI)) return null;
          AI = rI(eI), eI = eI.parentNode
        }
      }
    }

    function SL(II, LI) {
      for (let eI = II, AI = LI;;) {
        if (3 == eI.nodeType && AI < eI.nodeValue.length) return {
          node: eI,
          offset: AI
        };
        if (1 == eI.nodeType && AI < eI.childNodes.length) {
          if ("false" == eI.contentEditable) return null;
          eI = eI.childNodes[AI], AI = 0
        } else {
          if (!eI.parentNode || RI(eI)) return null;
          AI = rI(eI) + 1, eI = eI.parentNode
        }
      }
    }
    wI.safari && wI.safari_version >= 26 && (LL = !1);
    class fL {
      constructor(II, LI) {
        let eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = II, this.offset = LI, this.precise = eI
      }
      static before(II, LI) {
        return new fL(II.parentNode, rI(II), LI)
      }
      static after(II, LI) {
        return new fL(II.parentNode, rI(II) + 1, LI)
      }
    }
    var GL = function(II) {
      return II[II.LTR = 0] = "LTR", II[II.RTL = 1] = "RTL", II
    }(GL || (GL = {}));
    const uL = GL.LTR,
      yL = GL.RTL;

    function TL(II) {
      let LI = [];
      for (let eI = 0; eI < II.length; eI++) LI.push(1 << +II[eI]);
      return LI
    }
    const HL = TL("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      vL = TL("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      cL = Object.create(null),
      JL = [];
    for (let nK of ["()", "[]", "{}"]) {
      let II = nK.charCodeAt(0),
        LI = nK.charCodeAt(1);
      cL[II] = LI, cL[LI] = -II
    }

    function BL(II) {
      return II <= 247 ? HL[II] : 1424 <= II && II <= 1524 ? 2 : 1536 <= II && II <= 1785 ? vL[II - 1536] : 1774 <= II && II <= 2220 ? 4 : 8192 <= II && II <= 8204 ? 256 : 64336 <= II && II <= 65023 ? 4 : 1
    }
    const hL = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class pL {
      get dir() {
        return this.level % 2 ? yL : uL
      }
      constructor(II, LI, eI) {
        this.from = II, this.to = LI, this.level = eI
      }
      side(II, LI) {
        return this.dir == LI == II ? this.to : this.from
      }
      forward(II, LI) {
        return II == (this.dir == LI)
      }
      static find(II, LI, eI, AI) {
        let XI = -1;
        for (let aI = 0; aI < II.length; aI++) {
          let KI = II[aI];
          if (KI.from <= LI && KI.to >= LI) {
            if (KI.level == eI) return aI;
            (XI < 0 || (0 != AI ? AI < 0 ? KI.from < LI : KI.to > LI : II[XI].level > KI.level)) && (XI = aI)
          }
        }
        if (XI < 0) throw new RangeError("Index out of range");
        return XI
      }
    }

    function zL(II, LI) {
      if (II.length != LI.length) return !1;
      for (let eI = 0; eI < II.length; eI++) {
        let AI = II[eI],
          XI = LI[eI];
        if (AI.from != XI.from || AI.to != XI.to || AI.direction != XI.direction || !zL(AI.inner, XI.inner)) return !1
      }
      return !0
    }
    const dL = [];

    function CL(II, LI, eI, AI, XI, aI, KI) {
      let SI = AI % 2 ? 2 : 1;
      if (AI % 2 == XI % 2)
        for (let fI = LI, GI = 0; fI < eI;) {
          let LI = !0,
            uI = !1;
          if (GI == aI.length || fI < aI[GI].from) {
            let II = dL[fI];
            II != SI && (LI = !1, uI = 16 == II)
          }
          let yI = LI || 1 != SI ? null : [],
            TI = LI ? AI : AI + 1,
            HI = fI;
          II: for (;;)
            if (GI < aI.length && HI == aI[GI].from) {
              if (uI) break II;
              let vI = aI[GI];
              if (!LI)
                for (let II = vI.to, LI = GI + 1;;) {
                  if (II == eI) break II;
                  if (!(LI < aI.length && aI[LI].from == II)) {
                    if (dL[II] == SI) break II;
                    break
                  }
                  II = aI[LI++].to
                }
              if (GI++, yI) yI.push(vI);
              else {
                vI.from > fI && KI.push(new pL(fI, vI.from, TI)), wL(II, vI.direction == uL != !(TI % 2) ? AI + 1 : AI, XI, vI.inner, vI.from, vI.to, KI), fI = vI.to
              }
              HI = vI.to
            } else {
              if (HI == eI || (LI ? dL[HI] != SI : dL[HI] == SI)) break;
              HI++
            } yI ? CL(II, fI, HI, AI + 1, XI, yI, KI) : fI < HI && KI.push(new pL(fI, HI, TI)), fI = HI
        } else
          for (let fI = eI, GI = aI.length; fI > LI;) {
            let eI = !0,
              uI = !1;
            if (!GI || fI > aI[GI - 1].to) {
              let II = dL[fI - 1];
              II != SI && (eI = !1, uI = 16 == II)
            }
            let yI = eI || 1 != SI ? null : [],
              TI = eI ? AI : AI + 1,
              HI = fI;
            II: for (;;)
              if (GI && HI == aI[GI - 1].to) {
                if (uI) break II;
                let vI = aI[--GI];
                if (!eI)
                  for (let II = vI.from, eI = GI;;) {
                    if (II == LI) break II;
                    if (!eI || aI[eI - 1].to != II) {
                      if (dL[II - 1] == SI) break II;
                      break
                    }
                    II = aI[--eI].from
                  }
                if (yI) yI.push(vI);
                else {
                  vI.to < fI && KI.push(new pL(vI.to, fI, TI)), wL(II, vI.direction == uL != !(TI % 2) ? AI + 1 : AI, XI, vI.inner, vI.from, vI.to, KI), fI = vI.from
                }
                HI = vI.from
              } else {
                if (HI == LI || (eI ? dL[HI - 1] != SI : dL[HI - 1] == SI)) break;
                HI--
              } yI ? CL(II, HI, fI, AI + 1, XI, yI, KI) : HI < fI && KI.push(new pL(HI, fI, TI)), fI = HI
          }
    }

    function wL(II, LI, eI, AI, XI, aI, KI) {
      let SI = LI % 2 ? 2 : 1;
      ! function(II, LI, eI, AI, XI) {
        for (let aI = 0; aI <= AI.length; aI++) {
          let KI = aI ? AI[aI - 1].to : LI,
            SI = aI < AI.length ? AI[aI].from : eI,
            fI = aI ? 256 : XI;
          for (let LI = KI, eI = fI, AI = fI; LI < SI; LI++) {
            let XI = BL(II.charCodeAt(LI));
            512 == XI ? XI = eI : 8 == XI && 4 == AI && (XI = 16), dL[LI] = 4 == XI ? 2 : XI, 7 & XI && (AI = XI), eI = XI
          }
          for (let II = KI, LI = fI, AI = fI; II < SI; II++) {
            let XI = dL[II];
            if (128 == XI) II < SI - 1 && LI == dL[II + 1] && 24 & LI ? XI = dL[II] = LI : dL[II] = 256;
            else if (64 == XI) {
              let XI = II + 1;
              for (; XI < SI && 64 == dL[XI];) XI++;
              let aI = II && 8 == LI || XI < eI && 8 == dL[XI] ? 1 == AI ? 1 : 8 : 256;
              for (let LI = II; LI < XI; LI++) dL[LI] = aI;
              II = XI - 1
            } else 8 == XI && 1 == AI && (dL[II] = 1);
            LI = XI, 7 & XI && (AI = XI)
          }
        }
      }(II, XI, aI, AI, SI),
      function(II, LI, eI, AI, XI) {
        let aI = 1 == XI ? 2 : 1;
        for (let KI = 0, SI = 0, fI = 0; KI <= AI.length; KI++) {
          let GI = KI ? AI[KI - 1].to : LI,
            uI = KI < AI.length ? AI[KI].from : eI;
          for (let LI, eI, AI, KI = GI; KI < uI; KI++)
            if (eI = cL[LI = II.charCodeAt(KI)])
              if (eI < 0) {
                for (let II = SI - 3; II >= 0; II -= 3)
                  if (JL[II + 1] == -eI) {
                    let LI = JL[II + 2],
                      eI = 2 & LI ? XI : 4 & LI ? 1 & LI ? aI : XI : 0;
                    eI && (dL[KI] = dL[JL[II]] = eI), SI = II;
                    break
                  }
              } else {
                if (189 == JL.length) break;
                JL[SI++] = KI, JL[SI++] = LI, JL[SI++] = fI
              }
          else if (2 == (AI = dL[KI]) || 1 == AI) {
            let II = AI == XI;
            fI = II ? 0 : 1;
            for (let LI = SI - 3; LI >= 0; LI -= 3) {
              let eI = JL[LI + 2];
              if (2 & eI) break;
              if (II) JL[LI + 2] |= 2;
              else {
                if (4 & eI) break;
                JL[LI + 2] |= 4
              }
            }
          }
        }
      }(II, XI, aI, AI, SI),
      function(II, LI, eI, AI) {
        for (let XI = 0, aI = AI; XI <= eI.length; XI++) {
          let KI = XI ? eI[XI - 1].to : II,
            SI = XI < eI.length ? eI[XI].from : LI;
          for (let fI = KI; fI < SI;) {
            let KI = dL[fI];
            if (256 == KI) {
              let KI = fI + 1;
              for (;;)
                if (KI == SI) {
                  if (XI == eI.length) break;
                  KI = eI[XI++].to, SI = XI < eI.length ? eI[XI].from : LI
                } else {
                  if (256 != dL[KI]) break;
                  KI++
                } let GI = 1 == aI,
                uI = GI == (1 == (KI < LI ? dL[KI] : AI)) ? GI ? 1 : 2 : AI;
              for (let LI = KI, AI = XI, aI = AI ? eI[AI - 1].to : II; LI > fI;) LI == aI && (LI = eI[--AI].from, aI = AI ? eI[AI - 1].to : II), dL[--LI] = uI;
              fI = KI
            } else aI = KI, fI++
          }
        }
      }(XI, aI, AI, SI), CL(II, XI, aI, LI, eI, AI, KI)
    }

    function mL(II, LI, eI) {
      if (!II) return [new pL(0, 0, LI == yL ? 1 : 0)];
      if (LI == uL && !eI.length && !hL.test(II)) return UL(II.length);
      if (eI.length)
        for (; II.length > dL.length;) dL[dL.length] = 256;
      let AI = [],
        XI = LI == uL ? 0 : 1;
      return wL(II, XI, XI, eI, 0, II.length, AI), AI
    }

    function UL(II) {
      return [new pL(0, II, 0)]
    }
    let sL = "";

    function WL(II, LI, eI, XI, aI) {
      var KI;
      let SI = XI.head - II.from,
        fI = pL.find(LI, SI, null !== (KI = XI.bidiLevel) && void 0 !== KI ? KI : -1, XI.assoc),
        GI = LI[fI],
        uI = GI.side(aI, eI);
      if (SI == uI) {
        let II = fI += aI ? 1 : -1;
        if (II < 0 || II >= LI.length) return null;
        GI = LI[fI = II], SI = GI.side(!aI, eI), uI = GI.side(aI, eI)
      }
      let yI = (0, AI.X)(II.text, SI, GI.forward(aI, eI));
      (yI < GI.from || yI > GI.to) && (yI = uI), sL = II.text.slice(Math.min(SI, yI), Math.max(SI, yI));
      let TI = fI == (aI ? LI.length - 1 : 0) ? null : LI[fI + (aI ? 1 : -1)];
      return TI && yI == uI && TI.level + (aI ? 0 : 1) < GI.level ? AI.m.cursor(TI.side(!aI, eI) + II.from, TI.forward(aI, eI) ? 1 : -1, TI.level) : AI.m.cursor(yI + II.from, GI.forward(aI, eI) ? -1 : 1, GI.level)
    }

    function FL(II, LI, eI) {
      for (let AI = LI; AI < eI; AI++) {
        let LI = BL(II.charCodeAt(AI));
        if (1 == LI) return uL;
        if (2 == LI || 4 == LI) return yL
      }
      return uL
    }
    const lL = AI.t.define(),
      nL = AI.t.define(),
      DL = AI.t.define(),
      OL = AI.t.define(),
      ML = AI.t.define(),
      NL = AI.t.define(),
      ZL = AI.t.define(),
      jL = AI.t.define(),
      QL = AI.t.define(),
      iL = AI.t.define({
        combine: II => II.some((II => II))
      }),
      VL = AI.t.define({
        combine: II => II.some((II => II))
      }),
      EL = AI.t.define();
    class xL {
      constructor(II, LI, eI, AI, XI) {
        let aI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = II, this.y = LI, this.x = eI, this.yMargin = AI, this.xMargin = XI, this.isSnapshot = aI
      }
      map(II) {
        return II.empty ? this : new xL(this.range.map(II), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(II) {
        return this.range.to <= II.doc.length ? this : new xL(AI.m.cursor(II.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const YL = AI.F.define({
        map: (II, LI) => II.map(LI)
      }),
      rL = AI.F.define();

    function RL(II, LI, eI) {
      let AI = II.facet(OL);
      AI.length ? AI[0](LI) : window.onerror && window.onerror(String(LI), eI, void 0, void 0, LI) || (eI ? console.error(eI + ":", LI) : console.error(LI))
    }
    const qL = AI.t.define({
      combine: II => !II.length || II[0]
    });
    let tL = 0;
    const gL = AI.t.define({
      combine: II => II.filter(((LI, eI) => {
        for (let AI = 0; AI < eI; AI++)
          if (II[AI].plugin == LI.plugin) return !1;
        return !0
      }))
    });
    class PL {
      constructor(II, LI, eI, AI, XI) {
        this.id = II, this.create = LI, this.domEventHandlers = eI, this.domEventObservers = AI, this.baseExtensions = XI(this), this.extension = this.baseExtensions.concat(gL.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(II) {
        return this.baseExtensions.concat(gL.of({
          plugin: this,
          arg: II
        }))
      }
      static define(II, LI) {
        const {
          eventHandlers: eI,
          eventObservers: AI,
          provide: XI,
          Oe: aI
        } = LI || {};
        return new PL(tL++, II, eI, AI, (II => {
          let LI = [];
          return aI && LI.push(Ie.of((LI => {
            let eI = LI.plugin(II);
            return eI ? aI(eI) : DI.none
          }))), XI && LI.push(XI(II)), LI
        }))
      }
      static fromClass(II, LI) {
        return PL.define(((LI, eI) => new II(LI, eI)), LI)
      }
    }
    class bL {
      constructor(II) {
        this.spec = II, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(II) {
        if (this.value) {
          if (this.mustUpdate) {
            let II = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(II)
            } catch (LI) {
              if (RL(II.state, LI, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (eI) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(II, this.spec.arg)
        } catch (LI) {
          RL(II.state, LI, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(II) {
        var LI;
        if (null === (LI = this.value) || void 0 === LI ? void 0 : LI.destroy) try {
          this.value.destroy()
        } catch (eI) {
          RL(II.state, eI, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const kL = AI.t.define(),
      oL = AI.t.define(),
      Ie = AI.t.define(),
      Le = AI.t.define(),
      ee = AI.t.define(),
      Ae = AI.t.define(),
      Xe = AI.t.define();

    function ae(II, LI) {
      let eI = II.state.facet(Xe);
      if (!eI.length) return eI;
      let XI = eI.map((LI => LI instanceof Function ? LI(II) : LI)),
        aI = [];
      return AI.B.spans(XI, LI.from, LI.to, {
        point() {},
        span(II, eI, AI, XI) {
          let KI = II - LI.from,
            SI = eI - LI.from,
            fI = aI;
          for (let aI = AI.length - 1; aI >= 0; aI--, XI--) {
            let II, eI = AI[aI].spec.bidiIsolate;
            if (null == eI && (eI = FL(LI.text, KI, SI)), XI > 0 && fI.length && (II = fI[fI.length - 1]).to == KI && II.direction == eI) II.to = SI, fI = II.inner;
            else {
              let II = {
                from: KI,
                to: SI,
                direction: eI,
                inner: []
              };
              fI.push(II), fI = II.inner
            }
          }
        }
      }), aI
    }
    const Ke = AI.t.define();

    function Se(II) {
      let LI = 0,
        eI = 0,
        AI = 0,
        XI = 0;
      for (let aI of II.state.facet(Ke)) {
        let KI = aI(II);
        KI && (null != KI.left && (LI = Math.max(LI, KI.left)), null != KI.right && (eI = Math.max(eI, KI.right)), null != KI.top && (AI = Math.max(AI, KI.top)), null != KI.bottom && (XI = Math.max(XI, KI.bottom)))
      }
      return {
        left: LI,
        right: eI,
        top: AI,
        bottom: XI
      }
    }
    const fe = AI.t.define();
    class Ge {
      constructor(II, LI, eI, AI) {
        this.fromA = II, this.toA = LI, this.fromB = eI, this.toB = AI
      }
      join(II) {
        return new Ge(Math.min(this.fromA, II.fromA), Math.max(this.toA, II.toA), Math.min(this.fromB, II.fromB), Math.max(this.toB, II.toB))
      }
      addToSet(II) {
        let LI = II.length,
          eI = this;
        for (; LI > 0; LI--) {
          let AI = II[LI - 1];
          if (!(AI.fromA > eI.toA)) {
            if (AI.toA < eI.fromA) break;
            eI = eI.join(AI), II.splice(LI - 1, 1)
          }
        }
        return II.splice(LI, 0, eI), II
      }
      static extendWithRanges(II, LI) {
        if (0 == LI.length) return II;
        let eI = [];
        for (let AI = 0, XI = 0, aI = 0;;) {
          let KI = AI < II.length ? II[AI].fromB : 1e9,
            SI = XI < LI.length ? LI[XI] : 1e9,
            fI = Math.min(KI, SI);
          if (1e9 == fI) break;
          let GI = fI + aI,
            uI = fI,
            yI = GI;
          for (;;)
            if (XI < LI.length && LI[XI] <= uI) {
              let eI = LI[XI + 1];
              XI += 2, uI = Math.max(uI, eI);
              for (let LI = AI; LI < II.length && II[LI].fromB <= uI; LI++) aI = II[LI].toA - II[LI].toB;
              yI = Math.max(yI, eI + aI)
            } else {
              if (!(AI < II.length && II[AI].fromB <= uI)) break;
              {
                let LI = II[AI++];
                uI = Math.max(uI, LI.toB), yI = Math.max(yI, LI.toA), aI = LI.toA - LI.toB
              }
            } eI.push(new Ge(GI, yI, fI, uI))
        }
        return eI
      }
    }
    class ue {
      constructor(II, LI, eI) {
        this.view = II, this.state = LI, this.transactions = eI, this.flags = 0, this.startState = II.state, this.changes = AI.ChangeSet.empty(this.startState.doc.length);
        for (let AI of eI) this.changes = this.changes.compose(AI.changes);
        let XI = [];
        this.changes.iterChangedRanges(((II, LI, eI, AI) => XI.push(new Ge(II, LI, eI, AI)))), this.changedRanges = XI
      }
      static create(II, LI, eI) {
        return new ue(II, LI, eI)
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
        return this.transactions.some((II => II.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const ye = [];
    class Te {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = II, this.length = LI, this.flags = eI, this.parent = null, II.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return ye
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
      sync(II) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let II = this.domAttrs;
          II && function(II, LI) {
            for (let eI = II.attributes.length - 1; eI >= 0; eI--) {
              let AI = II.attributes[eI].name;
              null == LI[AI] && II.removeAttribute(AI)
            }
            for (let eI in LI) {
              let AI = LI[eI];
              "style" == eI ? II.style.cssText = AI : II.getAttribute(eI) != AI && II.setAttribute(eI, AI)
            }
          }(this.dom, II)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(II) {
        this.dom = II, II.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let eI of this.children) {
          if (eI == II) return LI;
          LI += eI.length + eI.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(II) {
        return this.posBefore(II) + II.length
      }
      covers(II) {
        return !0
      }
      coordsIn(II, LI) {
        return null
      }
      domPosFor(II, LI) {
        let eI = rI(this.dom),
          AI = this.length ? II > 0 : LI > 0;
        return new fL(this.parent.dom, eI + (AI ? 1 : 0), 0 == II || II == this.length)
      }
      markDirty(II) {
        this.flags &= -3, II && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let II = this; II; II = II.parent)
          if (II instanceof ce) return II;
        return null
      }
      static get(II) {
        return II.cmTile
      }
    }
    class He extends Te {
      constructor(II) {
        super(II, 0), this._children = []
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
      append(II) {
        this.children.push(II), II.parent = this
      }
      sync(II) {
        if (2 & this.flags) return;
        super.sync(II);
        let LI, eI = this.dom,
          AI = null,
          XI = (null === II || void 0 === II ? void 0 : II.node) == eI ? II : null,
          aI = 0;
        for (let KI of this.children) {
          if (KI.sync(II), aI += KI.length + KI.breakAfter, LI = AI ? AI.nextSibling : eI.firstChild, XI && LI != KI.dom && (XI.written = !0), KI.dom.parentNode == eI)
            for (; LI && LI != KI.dom;) LI = ve(LI);
          else eI.insertBefore(KI.dom, LI);
          AI = KI.dom
        }
        for (LI = AI ? AI.nextSibling : eI.firstChild, XI && LI && (XI.written = !0); LI;) LI = ve(LI);
        this.length = aI
      }
    }

    function ve(II) {
      let LI = II.nextSibling;
      return II.parentNode.removeChild(II), LI
    }
    class ce extends He {
      constructor(II, LI) {
        super(LI), this.view = II
      }
      owns(II) {
        for (; II; II = II.parent)
          if (II == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(II) {
        for (;;) {
          if (!II) return null;
          let LI = Te.get(II);
          if (LI && this.owns(LI)) return LI;
          II = II.parentNode
        }
      }
      blockTiles(II) {
        for (let LI = [], eI = this, AI = 0, XI = 0;;)
          if (AI == eI.children.length) {
            if (!LI.length) return;
            eI = eI.parent, eI.breakAfter && XI++, AI = LI.pop()
          } else {
            let aI = eI.children[AI++];
            if (aI instanceof Je) LI.push(AI), eI = aI, AI = 0;
            else {
              let LI = XI + aI.length,
                eI = II(aI, XI);
              if (void 0 !== eI) return eI;
              XI = LI + aI.breakAfter
            }
          }
      }
      resolveBlock(II, LI) {
        let eI, AI, XI = -1,
          aI = -1;
        if (this.blockTiles(((KI, SI) => {
            let fI = SI + KI.length;
            if (II >= SI && II <= fI) {
              if (KI.isWidget() && LI >= -1 && LI <= 1) {
                if (32 & KI.flags) return !0;
                16 & KI.flags && (eI = void 0)
              }(SI < II || II == fI && (LI < -1 ? KI.length : KI.covers(1))) && (!eI || !KI.isWidget() && eI.isWidget()) && (eI = KI, XI = II - SI), (fI > II || II == SI && (LI > 1 ? KI.length : KI.covers(-1))) && (!AI || !KI.isWidget() && AI.isWidget()) && (AI = KI, aI = II - SI)
            }
          })), !eI && !AI) throw new Error("No tile at position " + II);
        return eI && LI < 0 || !AI ? {
          tile: eI,
          offset: XI
        } : {
          tile: AI,
          offset: aI
        }
      }
    }
    class Je extends He {
      constructor(II, LI) {
        super(II), this.wrapper = LI
      }
      isBlock() {
        return !0
      }
      covers(II) {
        return !!this.children.length && (II < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (II, LI) {
        let eI = new Je(LI || document.createElement(II.tagName), II);
        return LI || (eI.flags |= 4), eI
      }
    }
    class Be extends He {
      constructor(II, LI) {
        super(II), this.attrs = LI
      }
      isLine() {
        return !0
      }
      static start(II, LI, eI) {
        let AI = new Be(LI || document.createElement("div"), II);
        return LI && eI || (AI.flags |= 4), AI
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(II, LI, eI) {
        let AI = null,
          XI = -1,
          aI = null,
          KI = -1;
        ! function II(SI, fI) {
          for (let GI = 0, uI = 0; GI < SI.children.length && uI <= fI; GI++) {
            let yI = SI.children[GI],
              TI = uI + yI.length;
            TI >= fI && (yI.isComposite() ? II(yI, fI - uI) : (!aI || aI.isHidden && (LI > 0 || eI && he(aI, yI))) && (TI > fI || 32 & yI.flags) ? (aI = yI, KI = fI - uI) : (uI < fI || 16 & yI.flags && !yI.isHidden) && (AI = yI, XI = fI - uI)), uI = TI
          }
        }(this, II);
        let SI = (LI < 0 ? AI : aI) || AI || aI;
        return SI ? {
          tile: SI,
          offset: SI == AI ? XI : KI
        } : null
      }
      coordsIn(II, LI) {
        let eI = this.resolveInline(II, LI, !0);
        return eI ? eI.tile.coordsIn(Math.max(0, eI.offset), LI) : function(II) {
          let LI = II.dom.lastChild;
          if (!LI) return II.dom.getBoundingClientRect();
          let eI = xI(LI);
          return eI[eI.length - 1] || null
        }(this)
      }
      domIn(II, LI) {
        let eI = this.resolveInline(II, LI);
        if (eI) {
          let {
            tile: II,
            offset: AI
          } = eI;
          if (this.dom.contains(II.dom)) return II.isText() ? new fL(II.dom, Math.min(II.dom.nodeValue.length, AI)) : II.domPosFor(AI, 16 & II.flags ? 1 : 32 & II.flags ? -1 : LI);
          let XI = eI.tile.parent,
            aI = !1;
          for (let LI of XI.children) {
            if (aI) return new fL(LI.dom, 0);
            LI == eI.tile && (aI = !0)
          }
        }
        return new fL(this.dom, 0)
      }
    }

    function he(II, LI) {
      let eI = II.coordsIn(0, 1),
        AI = LI.coordsIn(0, 1);
      return eI && AI && AI.top < eI.bottom
    }
    class pe extends He {
      constructor(II, LI) {
        super(II), this.mark = LI
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (II, LI) {
        let eI = new pe(LI || document.createElement(II.tagName), II);
        return LI || (eI.flags |= 4), eI
      }
    }
    class ze extends Te {
      constructor(II, LI) {
        super(II, LI.length), this.text = LI
      }
      sync(II) {
        2 & this.flags || (super.sync(II), this.dom.nodeValue != this.text && (II && II.node == this.dom && (II.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(II, LI) {
        let eI = this.dom.nodeValue.length;
        II > eI && (II = eI);
        let AI = II,
          XI = II,
          aI = 0;
        0 == II && LI < 0 || II == eI && LI >= 0 ? wI.chrome || wI.gecko || (II ? (AI--, aI = 1) : XI < eI && (XI++, aI = -1)) : LI < 0 ? AI-- : XI < eI && XI++;
        let KI = AL(this.dom, AI, XI).getClientRects();
        if (!KI.length) return null;
        let SI = KI[(aI ? aI < 0 : LI >= 0) ? 0 : KI.length - 1];
        return wI.safari && !aI && 0 == SI.width && (SI = Array.prototype.find.call(KI, (II => II.width)) || SI), aI ? gI(SI, aI < 0) : SI || null
      }
      static of (II, LI) {
        let eI = new ze(LI || document.createTextNode(II), II);
        return LI || (eI.flags |= 2), eI
      }
    }
    class de extends Te {
      constructor(II, LI, eI, AI) {
        super(II, LI, AI), this.widget = eI
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(II) {
        return !(48 & this.flags) && (this.flags & (II < 0 ? 64 : 128)) > 0
      }
      coordsIn(II, LI) {
        return this.coordsInWidget(II, LI, !1)
      }
      coordsInWidget(II, LI, eI) {
        let AI = this.widget.coordsAt(this.dom, II, LI);
        if (AI) return AI;
        if (eI) return gI(this.dom.getBoundingClientRect(), this.length ? 0 == II : LI <= 0);
        {
          let LI = this.dom.getClientRects(),
            eI = null;
          if (!LI.length) return null;
          let AI = !!(16 & this.flags) || !(32 & this.flags) && II > 0;
          for (let XI = AI ? LI.length - 1 : 0; eI = LI[XI], !(II > 0 ? 0 == XI : XI == LI.length - 1 || eI.top < eI.bottom); XI += AI ? -1 : 1);
          return gI(eI, !AI)
        }
      }
      get overrideDOMText() {
        if (!this.length) return AI.K.empty;
        let {
          root: II
        } = this;
        if (!II) return AI.K.empty;
        let LI = this.posAtStart;
        return II.view.state.doc.slice(LI, LI + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (II, LI, eI, AI, XI) {
        return XI || (XI = II.toDOM(LI), II.editable || (XI.contentEditable = "false")), new de(XI, eI, II, AI)
      }
    }
    class Ce extends Te {
      constructor(II) {
        let LI = document.createElement("img");
        LI.className = "cm-widgetBuffer", LI.setAttribute("aria-hidden", "true"), super(LI, 0, II)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return AI.K.empty
      }
      coordsIn(II) {
        return this.dom.getBoundingClientRect()
      }
    }
    class we {
      constructor(II) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = II
      }
      advance(II, LI, eI) {
        let {
          tile: AI,
          index: XI,
          beforeBreak: aI,
          parents: KI
        } = this;
        for (; II || LI > 0;)
          if (AI.isComposite())
            if (aI) {
              if (!II) break;
              eI && eI.break(), II--, aI = !1
            } else if (XI == AI.children.length) {
          if (!II && !KI.length) break;
          eI && eI.leave(AI), aI = !!AI.breakAfter, ({
            tile: AI,
            index: XI
          } = KI.pop()), XI++
        } else {
          let SI = AI.children[XI],
            fI = SI.breakAfter;
          !(LI > 0 ? SI.length <= II : SI.length < II) || eI && !1 === eI.skip(SI, 0, SI.length) && SI.isComposite ? (KI.push({
            tile: AI,
            index: XI
          }), AI = SI, XI = 0, eI && SI.isComposite() && eI.enter(SI)) : (aI = !!fI, XI++, II -= SI.length)
        } else if (XI == AI.length) aI = !!AI.breakAfter, ({
          tile: AI,
          index: XI
        } = KI.pop()), XI++;
        else {
          if (!II) break;
          {
            let LI = Math.min(II, AI.length - XI);
            eI && eI.skip(AI, XI, XI + LI), II -= LI, XI += LI
          }
        }
        return this.tile = AI, this.index = XI, this.beforeBreak = aI, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class me {
      constructor(II, LI, eI, AI) {
        this.from = II, this.to = LI, this.wrapper = eI, this.rank = AI
      }
    }
    class Ue {
      constructor(II, LI, eI) {
        this.cache = II, this.root = LI, this.blockWrappers = eI, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(II, LI, eI, AI) {
        var XI;
        this.flushBuffer();
        let aI = this.ensureMarks(LI, eI),
          KI = aI.lastChild;
        if (KI && KI.isText() && !(8 & KI.flags) && KI.length + II.length < 512) {
          this.cache.reused.set(KI, 2), (aI.children[aI.children.length - 1] = new ze(KI.dom, KI.text + II)).parent = aI
        } else aI.append(AI || ze.of(II, null === (XI = this.cache.find(ze)) || void 0 === XI ? void 0 : XI.dom));
        this.pos += II.length, this.afterWidget = null
      }
      addComposition(II, LI) {
        let eI = this.curLine;
        eI.dom != LI.line.dom && (eI.setDOM(this.cache.reused.has(LI.line) ? Oe(LI.line.dom) : LI.line.dom), this.cache.reused.set(LI.line, 2));
        let AI = eI;
        for (let KI = LI.marks.length - 1; KI >= 0; KI--) {
          let II = LI.marks[KI],
            eI = AI.lastChild;
          if (eI instanceof pe && eI.mark.eq(II.mark)) eI.dom != II.dom && eI.setDOM(Oe(II.dom)), AI = eI;
          else {
            if (this.cache.reused.get(II)) {
              let LI = Te.get(II.dom);
              LI && LI.setDOM(Oe(II.dom))
            }
            let LI = pe.of(II.mark, II.dom);
            AI.append(LI), AI = LI
          }
          this.cache.reused.set(II, 2)
        }
        let XI = Te.get(II.text);
        XI && this.cache.reused.set(XI, 2);
        let aI = new ze(II.text, II.text.nodeValue);
        aI.flags |= 8, AI.append(aI)
      }
      addInlineWidget(II, LI, eI) {
        let AI = this.afterWidget && 48 & II.flags && (48 & this.afterWidget.flags) == (48 & II.flags);
        AI || this.flushBuffer();
        let XI = this.ensureMarks(LI, eI);
        AI || 16 & II.flags || XI.append(this.getBuffer(1)), XI.append(II), this.pos += II.length, this.afterWidget = II
      }
      addMark(II, LI, eI) {
        this.flushBuffer(), this.ensureMarks(LI, eI).append(II), this.pos += II.length, this.afterWidget = null
      }
      addBlockWidget(II) {
        this.getBlockPos().append(II), this.pos += II.length, this.lastBlock = II, this.endLine()
      }
      continueWidget(II) {
        (this.afterWidget || this.lastBlock).length += II, this.pos += II
      }
      addLineStart(II, LI) {
        var eI;
        II || (II = De);
        let AI = Be.start(II, LI || (null === (eI = this.cache.find(Be)) || void 0 === eI ? void 0 : eI.dom), !!LI);
        this.getBlockPos().append(this.lastBlock = this.curLine = AI)
      }
      addLine(II) {
        this.getBlockPos().append(II), this.pos += II.length, this.lastBlock = II, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(II) {
        this.blockPosCovered() || this.addLineStart(II)
      }
      ensureLine(II) {
        this.curLine || this.addLineStart(II)
      }
      ensureMarks(II, LI) {
        var eI;
        let AI = this.curLine;
        for (let XI = II.length - 1; XI >= 0; XI--) {
          let aI, KI = II[XI];
          if (LI > 0 && (aI = AI.lastChild) && aI instanceof pe && aI.mark.eq(KI)) AI = aI, LI--;
          else {
            let II = pe.of(KI, null === (eI = this.cache.find(pe, (II => II.mark.eq(KI)))) || void 0 === eI ? void 0 : eI.dom);
            AI.append(II), AI = II, LI = 0
          }
        }
        return AI
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let II = this.curLine.lastChild;
          II && ne(this.curLine, !1) && ("BR" == II.dom.nodeName || !II.isWidget() || wI.ios && ne(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Ne, 0, 32) || new de(Ne.toDOM(), 0, Ne, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let II = this.wrappers.length - 1; II >= 0; II--) this.wrappers[II].to < this.pos && this.wrappers.splice(II, 1);
        for (let II = this.blockWrappers; II.value && II.from <= this.pos; II.next())
          if (II.to >= this.pos) {
            let LI = new me(II.from, II.to, II.value, II.rank),
              eI = this.wrappers.length;
            for (; eI > 0 && (this.wrappers[eI - 1].rank - LI.rank || this.wrappers[eI - 1].to - LI.to) < 0;) eI--;
            this.wrappers.splice(eI, 0, LI)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var II;
        this.updateBlockWrappers();
        let LI = this.root;
        for (let eI of this.wrappers) {
          let AI = LI.lastChild;
          if (eI.from < this.pos && AI instanceof Je && AI.wrapper.eq(eI.wrapper)) LI = AI;
          else {
            let AI = Je.of(eI.wrapper, null === (II = this.cache.find(Je, (II => II.wrapper.eq(eI.wrapper)))) || void 0 === II ? void 0 : II.dom);
            LI.append(AI), LI = AI
          }
        }
        return LI
      }
      blockPosCovered() {
        let II = this.lastBlock;
        return null != II && !II.breakAfter && (!II.isWidget() || (160 & II.flags) > 0)
      }
      getBuffer(II) {
        let LI = 2 | (II < 0 ? 16 : 32),
          eI = this.cache.find(Ce, void 0, 1);
        return eI && (eI.flags = LI), eI || new Ce(LI)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class se {
      constructor(II) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = II.iter()
      }
      skip(II) {
        this.textOff + II <= this.text.length ? this.textOff += II : (this.skipCount += II - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(II) {
        if (this.textOff == this.text.length) {
          let {
            value: LI,
            lineBreak: eI,
            done: AI
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, AI) throw new Error("Ran out of text content when drawing inline views");
          this.text = LI;
          let XI = this.textOff = Math.min(II, LI.length);
          return eI ? null : LI.slice(0, XI)
        }
        let LI = Math.min(this.text.length, this.textOff + II),
          eI = this.text.slice(this.textOff, LI);
        return this.textOff = LI, eI
      }
    }
    const We = [de, Be, ze, pe, Ce, Je, ce];
    for (let nK = 0; nK < We.length; nK++) We[nK].bucket = nK;
    class Fe {
      constructor(II) {
        this.view = II, this.buckets = We.map((() => [])), this.index = We.map((() => 0)), this.reused = new Map
      }
      add(II) {
        let LI = II.constructor.bucket,
          eI = this.buckets[LI];
        eI.length < 6 ? eI.push(II) : eI[this.index[LI] = (this.index[LI] + 1) % 6] = II
      }
      find(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          AI = II.bucket,
          XI = this.buckets[AI],
          aI = this.index[AI];
        for (let KI = XI.length - 1; KI >= 0; KI--) {
          let II = (KI + aI) % XI.length,
            SI = XI[II];
          if ((!LI || LI(SI)) && !this.reused.has(SI)) return XI.splice(II, 1), II < aI && this.index[AI]--, this.reused.set(SI, eI), SI
        }
        return null
      }
      findWidget(II, LI, eI) {
        let AI = this.buckets[0];
        if (AI.length)
          for (let XI = 0, aI = 0;; XI++) {
            if (XI == AI.length) {
              if (aI) return null;
              aI = 1, XI = 0
            }
            let KI = AI[XI];
            if (!this.reused.has(KI) && (0 == aI ? KI.widget.compare(II) : KI.widget.constructor == II.constructor && II.updateDOM(KI.dom, this.view, KI.widget))) return AI.splice(XI, 1), XI < this.index[0] && this.index[0]--, KI.widget == II && KI.length == LI && (497 & KI.flags) == eI ? (this.reused.set(KI, 1), KI) : (this.reused.set(KI, 2), new de(KI.dom, LI, II, -498 & KI.flags | eI))
          }
      }
      reuse(II) {
        return this.reused.set(II, 1), II
      }
      maybeReuse(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(II)) return this.reused.set(II, LI), II.dom
      }
      clear() {
        for (let II = 0; II < this.buckets.length; II++) this.buckets[II].length = this.index[II] = 0
      }
    }
    class le {
      constructor(II, LI, eI, XI, aI) {
        this.view = II, this.Oe = XI, this.disallowBlockEffectsFor = aI, this.openWidget = !1, this.openMarks = 0, this.cache = new Fe(II), this.text = new se(II.state.doc), this.builder = new Ue(this.cache, new ce(II, II.contentDOM), AI.B.iter(eI)), this.cache.reused.set(LI, 2), this.old = new we(LI), this.reuseWalker = {
          skip: (II, LI, eI) => {
            if (this.cache.add(II), II.isComposite()) return !1
          },
          enter: II => this.cache.add(II),
          leave: () => {},
          break: () => {}
        }
      }
      run(II, LI) {
        let eI = LI && this.getCompositionContext(LI.text);
        for (let AI = 0, XI = 0, aI = 0;;) {
          let KI = aI < II.length ? II[aI++] : null,
            SI = KI ? KI.fromA : this.old.root.length;
          if (SI > AI) {
            let II = SI - AI;
            this.preserve(II, !aI, !KI), AI = SI, XI += II
          }
          if (!KI) break;
          LI && KI.fromA <= LI.range.fromA && KI.toA >= LI.range.toA ? (this.forward(KI.fromA, LI.range.fromA, LI.range.fromA < LI.range.toA ? 1 : -1), this.emit(XI, LI.range.fromB), this.cache.clear(), this.builder.addComposition(LI, eI), this.text.skip(LI.range.toB - LI.range.fromB), this.forward(LI.range.fromA, KI.toA), this.emit(LI.range.toB, KI.toB)) : (this.forward(KI.fromA, KI.toA), this.emit(XI, KI.toB)), XI = KI.toB, AI = KI.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(II, LI, eI) {
        let AI = function(II) {
            let LI = [];
            for (let eI = II.parents.length; eI > 1; eI--) {
              let AI = eI == II.parents.length ? II.tile : II.parents[eI].tile;
              AI instanceof pe && LI.push(AI.mark)
            }
            return LI
          }(this.old),
          XI = this.openMarks;
        this.old.advance(II, eI ? 1 : -1, {
          skip: (II, LI, eI) => {
            if (II.isWidget())
              if (this.openWidget) this.builder.continueWidget(eI - LI);
              else {
                let aI = eI > 0 || LI < II.length ? de.of(II.widget, this.view, eI - LI, 496 & II.flags, this.cache.maybeReuse(II)) : this.cache.reuse(II);
                256 & aI.flags ? (aI.flags &= -2, this.builder.addBlockWidget(aI)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(aI, AI, XI), XI = AI.length)
              }
            else if (II.isText()) this.builder.ensureLine(null), LI || eI != II.length || this.cache.reused.has(II) ? (this.cache.add(II), this.builder.addText(II.text.slice(LI, eI), AI, XI)) : this.builder.addText(II.text, AI, XI, this.cache.reuse(II)), XI = AI.length;
            else if (II.isLine()) II.flags &= -2, this.cache.reused.set(II, 1), this.builder.addLine(II);
            else if (II instanceof Ce) this.cache.add(II);
            else {
              if (!(II instanceof pe)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(II, AI, XI), this.cache.reused.set(II, 1), XI = AI.length
            }
            this.openWidget = !1
          },
          enter: II => {
            II.isLine() ? this.builder.addLineStart(II.attrs, this.cache.maybeReuse(II)) : (this.cache.add(II), II instanceof pe && AI.unshift(II.mark)), this.openWidget = !1
          },
          leave: II => {
            II.isLine() ? AI.length && (AI.length = XI = 0) : II instanceof pe && (AI.shift(), XI = Math.min(XI, AI.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(II)
      }
      emit(II, LI) {
        let eI = null,
          XI = this.builder,
          aI = 0,
          KI = AI.B.spans(this.Oe, II, LI, {
            point: (II, LI, AI, KI, SI, fI) => {
              if (AI instanceof NI) {
                if (this.disallowBlockEffectsFor[fI]) {
                  if (AI.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (LI > this.view.state.doc.lineAt(II).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (aI = KI.length, SI > KI.length) XI.continueWidget(LI - II);
                else {
                  let aI = AI.widget || (AI.block ? Me.block : Me.inline),
                    fI = function(II) {
                      let LI = II.isReplace ? (II.startSide < 0 ? 64 : 0) | (II.endSide > 0 ? 128 : 0) : II.startSide > 0 ? 32 : 16;
                      II.block && (LI |= 256);
                      return LI
                    }(AI),
                    GI = this.cache.findWidget(aI, LI - II, fI) || de.of(aI, this.view, LI - II, fI);
                  AI.block ? (AI.startSide > 0 && XI.addLineStartIfNotCovered(eI), XI.addBlockWidget(GI)) : (XI.ensureLine(eI), XI.addInlineWidget(GI, KI, SI))
                }
                eI = null
              } else eI = function(II, LI) {
                let eI = LI.spec.attributes,
                  AI = LI.spec.class;
                if (!eI && !AI) return II;
                II || (II = {
                  class: "cm-line"
                });
                eI && mI(eI, II);
                AI && (II.class += " " + AI);
                return II
              }(eI, AI);
              LI > II && this.text.skip(LI - II)
            },
            span: (II, LI, AI, aI) => {
              for (let KI = II; KI < LI;) {
                let SI = this.text.next(Math.min(512, LI - KI));
                null == SI ? (XI.addLineStartIfNotCovered(eI), XI.addBreak(), KI++) : (XI.ensureLine(eI), XI.addText(SI, AI, KI == II ? aI : AI.length), KI += SI.length), eI = null
              }
            }
          });
        XI.addLineStartIfNotCovered(eI), this.openWidget = KI > aI, this.openMarks = KI
      }
      forward(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        LI - II <= 10 ? this.old.advance(LI - II, eI, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(LI - II - 10, -1), this.old.advance(5, eI, this.reuseWalker))
      }
      getCompositionContext(II) {
        let LI = [],
          eI = null;
        for (let AI = II.parentNode;; AI = AI.parentNode) {
          let II = Te.get(AI);
          if (AI == this.view.contentDOM) break;
          II instanceof pe ? LI.push(II) : (null === II || void 0 === II ? void 0 : II.isLine()) ? eI = II : II instanceof Je || ("DIV" != AI.nodeName || eI || AI == this.view.contentDOM ? eI || LI.push(pe.of(new OI({
            tagName: AI.nodeName.toLowerCase(),
            attributes: FI(AI)
          }), AI)) : eI = new Be(AI, De))
        }
        return {
          line: eI,
          marks: LI
        }
      }
    }

    function ne(II, LI) {
      let eI = II => {
        for (let AI of II.children)
          if ((LI ? AI.isText() : AI.length) || eI(AI)) return !0;
        return !1
      };
      return eI(II)
    }
    const De = {
      class: "cm-line"
    };

    function Oe(II) {
      let LI = Te.get(II);
      return LI && LI.setDOM(II.cloneNode()), II
    }
    class Me extends lI {
      constructor(II) {
        super(), this.tag = II
      }
      eq(II) {
        return II.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(II) {
        return II.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    Me.inline = new Me("span"), Me.block = new Me("div");
    const Ne = new class extends lI {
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
    class Ze {
      constructor(II) {
        this.view = II, this.Oe = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = DI.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new ce(II, II.contentDOM), this.updateInner([new Ge(0, 0, 0, II.state.doc.length)], null)
      }
      update(II) {
        var LI;
        let eI = II.changedRanges;
        this.minWidth > 0 && eI.length && (eI.every((II => {
          let {
            fromA: LI,
            toA: eI
          } = II;
          return eI < this.minWidthFrom || LI > this.minWidthTo
        })) ? (this.minWidthFrom = II.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = II.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(II);
        let XI = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (LI = this.domChanged) || void 0 === LI ? void 0 : LI.newSel) ? XI = this.domChanged.newSel.head : function(II, LI) {
          let eI = !1;
          LI && II.iterChangedRanges(((II, AI) => {
            II < LI.to && AI > LI.from && (eI = !0)
          }));
          return eI
        }(II.changes, this.hasComposition) || II.selectionSet || (XI = II.state.selection.main.head));
        let aI = XI > -1 ? function(II, LI, eI) {
          let AI = Qe(II, eI);
          if (!AI) return null;
          let {
            node: XI,
            from: aI,
            to: KI
          } = AI, SI = XI.nodeValue;
          if (/[\n\r]/.test(SI)) return null;
          if (II.state.doc.sliceString(AI.from, AI.to) != SI) return null;
          let fI = LI.invertedDesc;
          return {
            range: new Ge(fI.mapPos(aI), fI.mapPos(KI), aI, KI),
            text: XI
          }
        }(this.view, II.changes, XI) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: LI,
            to: AI
          } = this.hasComposition;
          eI = new Ge(LI, AI, II.changes.mapPos(LI, -1), II.changes.mapPos(AI, 1)).addToSet(eI.slice())
        }
        this.hasComposition = aI ? {
          from: aI.range.fromB,
          to: aI.range.toB
        } : null, (wI.ie || wI.chrome) && !aI && II && II.state.doc.lines != II.startState.doc.lines && (this.forceSelection = !0);
        let KI = this.Oe,
          SI = this.blockWrappers;
        this.updateDeco();
        let fI = function(II, LI, eI) {
          let XI = new ie;
          return AI.B.compare(II, LI, eI, XI), XI.changes
        }(KI, this.Oe, II.changes);
        fI.length && (eI = Ge.extendWithRanges(eI, fI));
        let GI = function(II, LI, eI) {
          let XI = new Ve;
          return AI.B.compare(II, LI, eI, XI), XI.changes
        }(SI, this.blockWrappers, II.changes);
        return GI.length && (eI = Ge.extendWithRanges(eI, GI)), aI && !eI.some((II => II.fromA <= aI.range.fromA && II.toA >= aI.range.toA)) && (eI = aI.range.addToSet(eI.slice())), !(2 & this.tile.flags && 0 == eI.length) && (this.updateInner(eI, aI), II.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(II, LI) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: eI
        } = this.view;
        eI.ignore((() => {
          if (LI || II.length) {
            let eI = this.tile,
              AI = new le(this.view, eI, this.blockWrappers, this.Oe, this.dynamicDecorationMap);
            LI && Te.get(LI.text) && AI.cache.reused.set(Te.get(LI.text), 2), this.tile = AI.run(II, LI), je(eI, AI.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let AI = wI.chrome || wI.ios ? {
            node: eI.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(AI), !AI || !AI.written && eI.selectionRange.focusNode == AI.node && this.tile.dom.contains(AI.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let AI = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let XI of this.tile.children) XI.isWidget() && XI.widget instanceof Ee && AI.push(XI.dom);
        eI.updateGaps(AI)
      }
      updateEditContextFormatting(II) {
        this.editContextFormatting = this.editContextFormatting.map(II.changes);
        for (let LI of II.transactions)
          for (let II of LI.effects) II.is(rL) && (this.editContextFormatting = II.value)
      }
      updateSelection() {
        let II = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: LI
        } = this.tile, eI = this.view.root.activeElement, AI = eI == LI, XI = !AI && !(this.view.state.facet(qL) || LI.tabIndex > -1) && EI(LI, this.view.observer.selectionRange) && !(eI && LI.contains(eI));
        if (!(AI || II || XI)) return;
        let aI = this.forceSelection;
        this.forceSelection = !1;
        let KI, SI, fI = this.view.state.selection.main;
        if (fI.empty ? SI = KI = this.inlineDOMNearPos(fI.anchor, fI.assoc || 1) : (SI = this.inlineDOMNearPos(fI.head, fI.head == fI.from ? 1 : -1), KI = this.inlineDOMNearPos(fI.anchor, fI.anchor == fI.from ? 1 : -1)), wI.gecko && fI.empty && !this.hasComposition && (1 == (GI = KI).node.nodeType && GI.node.firstChild && (0 == GI.offset || "false" == GI.node.childNodes[GI.offset - 1].contentEditable) && (GI.offset == GI.node.childNodes.length || "false" == GI.node.childNodes[GI.offset].contentEditable))) {
          let II = document.createTextNode("");
          this.view.observer.ignore((() => KI.node.insertBefore(II, KI.node.childNodes[KI.offset] || null))), KI = SI = new fL(II, 0), aI = !0
        }
        var GI;
        let uI = this.view.observer.selectionRange;
        !aI && uI.focusNode && (YI(KI.node, KI.offset, uI.anchorNode, uI.anchorOffset) && YI(SI.node, SI.offset, uI.focusNode, uI.focusOffset) || this.suppressWidgetCursorChange(uI, fI)) || (this.view.observer.ignore((() => {
          wI.android && wI.chrome && LI.contains(uI.focusNode) && function(II, LI) {
            for (let eI = II; eI && eI != LI; eI = eI.assignedSlot || eI.parentNode)
              if (1 == eI.nodeType && "false" == eI.contentEditable) return !0;
            return !1
          }(uI.focusNode, LI) && (LI.blur(), LI.focus({
            preventScroll: !0
          }));
          let II = iI(this.view.root);
          if (II)
            if (fI.empty) {
              if (wI.gecko) {
                let II = (AI = KI.node, aI = KI.offset, 1 != AI.nodeType ? 0 : (aI && "false" == AI.childNodes[aI - 1].contentEditable ? 1 : 0) | (aI < AI.childNodes.length && "false" == AI.childNodes[aI].contentEditable ? 2 : 0));
                if (II && 3 != II) {
                  let LI = (1 == II ? KL : SL)(KI.node, KI.offset);
                  LI && (KI = new fL(LI.node, LI.offset))
                }
              }
              II.collapse(KI.node, KI.offset), null != fI.bidiLevel && void 0 !== II.caretBidiLevel && (II.caretBidiLevel = fI.bidiLevel)
            } else if (II.extend) {
            II.collapse(KI.node, KI.offset);
            try {
              II.extend(SI.node, SI.offset)
            } catch (GI) {}
          } else {
            let LI = document.createRange();
            fI.anchor > fI.head && ([KI, SI] = [SI, KI]), LI.setEnd(SI.node, SI.offset), LI.setStart(KI.node, KI.offset), II.removeAllRanges(), II.addRange(LI)
          } else;
          var AI, aI;
          XI && this.view.root.activeElement == LI && (LI.blur(), eI && eI.focus())
        })), this.view.observer.setSelectionRange(KI, SI)), this.impreciseAnchor = KI.precise ? null : new fL(uI.anchorNode, uI.anchorOffset), this.impreciseHead = SI.precise ? null : new fL(uI.focusNode, uI.focusOffset)
      }
      suppressWidgetCursorChange(II, LI) {
        return this.hasComposition && LI.empty && YI(II.focusNode, II.focusOffset, II.anchorNode, II.anchorOffset) && this.posFromDOM(II.focusNode, II.focusOffset) == LI.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: II
        } = this, LI = II.state.selection.main, eI = iI(II.root), {
          anchorNode: AI,
          anchorOffset: XI
        } = II.observer.selectionRange;
        if (!eI || !LI.empty || !LI.assoc || !eI.modify) return;
        let aI = this.lineAt(LI.head, LI.assoc);
        if (!aI) return;
        let KI = aI.posAtStart;
        if (LI.head == KI || LI.head == KI + aI.length) return;
        let SI = this.coordsAt(LI.head, -1),
          fI = this.coordsAt(LI.head, 1);
        if (!SI || !fI || SI.bottom > fI.top) return;
        let GI = this.domAtPos(LI.head + LI.assoc, LI.assoc);
        eI.collapse(GI.node, GI.offset), eI.modify("move", LI.assoc < 0 ? "forward" : "backward", "lineboundary"), II.observer.readSelectionRange();
        let uI = II.observer.selectionRange;
        II.docView.posFromDOM(uI.anchorNode, uI.anchorOffset) != LI.from && eI.collapse(AI, XI)
      }
      posFromDOM(II, LI) {
        let eI = this.tile.nearest(II);
        if (!eI) return 2 & this.tile.dom.compareDocumentPosition(II) ? 0 : this.view.state.doc.length;
        let AI = eI.posAtStart;
        if (!eI.isComposite()) return eI.isText() ? II == eI.dom ? AI + LI : AI + (LI ? eI.length : 0) : AI;
        {
          let XI;
          if (II == eI.dom) XI = eI.dom.childNodes[LI];
          else {
            let AI = 0 == tI(II) ? 0 : 0 == LI ? -1 : 1;
            for (;;) {
              let LI = II.parentNode;
              if (LI == eI.dom) break;
              0 == AI && LI.firstChild != LI.lastChild && (AI = II == LI.firstChild ? -1 : 1), II = LI
            }
            XI = AI < 0 ? II : II.nextSibling
          }
          if (XI == eI.dom.firstChild) return AI;
          for (; XI && !Te.get(XI);) XI = XI.nextSibling;
          if (!XI) return AI + eI.length;
          for (let II = 0, LI = AI;; II++) {
            let AI = eI.children[II];
            if (AI.dom == XI) return LI;
            LI += AI.length + AI.breakAfter
          }
        }
      }
      domAtPos(II, LI) {
        let {
          tile: eI,
          offset: AI
        } = this.tile.resolveBlock(II, LI);
        return eI.isWidget() ? eI.domPosFor(II, LI) : eI.domIn(AI, LI)
      }
      inlineDOMNearPos(II, LI) {
        let eI, AI, XI = -1,
          aI = !1,
          KI = -1,
          SI = !1;
        return this.tile.blockTiles(((LI, fI) => {
          if (LI.isWidget()) {
            if (32 & LI.flags && fI >= II) return !0;
            16 & LI.flags && (aI = !0)
          } else {
            let GI = fI + LI.length;
            if (fI <= II && (eI = LI, XI = II - fI, aI = GI < II), GI >= II && !AI && (AI = LI, KI = II - fI, SI = fI > II), fI > II && AI) return !0
          }
        })), eI || AI ? (aI && AI ? eI = null : SI && eI && (AI = null), eI && LI < 0 || !AI ? eI.domIn(XI, LI) : AI.domIn(KI, LI)) : this.domAtPos(II, LI)
      }
      coordsAt(II, LI) {
        let {
          tile: eI,
          offset: AI
        } = this.tile.resolveBlock(II, LI);
        return eI.isWidget() ? eI.widget instanceof Ee ? null : eI.coordsInWidget(AI, LI, !0) : eI.coordsIn(AI, LI)
      }
      lineAt(II, LI) {
        let {
          tile: eI
        } = this.tile.resolveBlock(II, LI);
        return eI.isLine() ? eI : null
      }
      coordsForChar(II) {
        let {
          tile: LI,
          offset: eI
        } = this.tile.resolveBlock(II, 1);
        if (!LI.isLine()) return null;
        return function II(LI, eI) {
          if (LI.isComposite())
            for (let AI of LI.children) {
              if (AI.length >= eI) {
                let LI = II(AI, eI);
                if (LI) return LI
              }
              if ((eI -= AI.length) < 0) break
            } else if (LI.isText() && eI < LI.length) {
              let II = (0, AI.X)(LI.text, eI);
              if (II == eI) return null;
              let XI = AL(LI.dom, eI, II).getClientRects();
              for (let LI = 0; LI < XI.length; LI++) {
                let II = XI[LI];
                if (LI == XI.length - 1 || II.top < II.bottom && II.left < II.right) return II
              }
            } return null
        }(LI, eI)
      }
      measureVisibleLineHeights(II) {
        let LI = [],
          {
            from: eI,
            to: AI
          } = II,
          XI = this.view.contentDOM.clientWidth,
          aI = XI > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          KI = -1,
          SI = this.view.textDirection == GL.LTR,
          fI = 0,
          GI = (II, uI, yI) => {
            for (let TI = 0; TI < II.children.length && !(uI > AI); TI++) {
              let AI = II.children[TI],
                HI = uI + AI.length,
                vI = AI.dom.getBoundingClientRect(),
                {
                  height: cI
                } = vI;
              if (yI && !TI && (fI += vI.top - yI.top), AI instanceof Je) HI > eI && GI(AI, uI, vI);
              else if (uI >= eI && (fI > 0 && LI.push(-fI), LI.push(cI + fI), fI = 0, aI)) {
                let II = AI.dom.lastChild,
                  LI = II ? xI(II) : [];
                if (LI.length) {
                  let II = LI[LI.length - 1],
                    eI = SI ? II.right - vI.left : vI.right - II.left;
                  eI > KI && (KI = eI, this.minWidth = XI, this.minWidthFrom = uI, this.minWidthTo = HI)
                }
              }
              yI && TI == II.children.length - 1 && (fI += yI.bottom - vI.bottom), uI = HI + AI.breakAfter
            }
          };
        return GI(this.tile, 0, null), LI
      }
      textDirectionAt(II) {
        let {
          tile: LI
        } = this.tile.resolveBlock(II, 1);
        return "rtl" == getComputedStyle(LI.dom).direction ? GL.RTL : GL.LTR
      }
      measureTextSize() {
        let II = this.tile.blockTiles((II => {
          if (II.isLine() && II.children.length && II.length <= 20) {
            let LI, eI = 0;
            for (let AI of II.children) {
              if (!AI.isText() || /[^ -~]/.test(AI.text)) return;
              let II = xI(AI.dom);
              if (1 != II.length) return;
              eI += II[0].width, LI = II[0].height
            }
            if (eI) return {
              lineHeight: II.dom.getBoundingClientRect().height,
              charWidth: eI / II.length,
              textHeight: LI
            }
          }
        }));
        if (II) return II;
        let LI, eI, AI, XI = document.createElement("div");
        return XI.className = "cm-line", XI.style.width = "99999px", XI.style.position = "absolute", XI.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(XI);
          let II = xI(XI.firstChild)[0];
          LI = XI.getBoundingClientRect().height, eI = II && II.width ? II.width / 27 : 7, AI = II && II.height ? II.height : LI, XI.remove()
        })), {
          lineHeight: LI,
          charWidth: eI,
          textHeight: AI
        }
      }
      computeBlockGapDeco() {
        let II = [],
          LI = this.view.viewState;
        for (let eI = 0, AI = 0;; AI++) {
          let XI = AI == LI.viewports.length ? null : LI.viewports[AI],
            aI = XI ? XI.from - 1 : this.view.state.doc.length;
          if (aI > eI) {
            let AI = (LI.lineBlockAt(aI).bottom - LI.lineBlockAt(eI).top) / this.view.scaleY;
            II.push(DI.replace({
              widget: new Ee(AI),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(eI, aI))
          }
          if (!XI) break;
          eI = XI.to + 1
        }
        return DI.set(II)
      }
      updateDeco() {
        let II = 1,
          LI = this.view.state.facet(Ie).map((LI => (this.dynamicDecorationMap[II++] = "function" == typeof LI) ? LI(this.view) : LI)),
          eI = !1,
          XI = this.view.state.facet(ee).map(((II, LI) => {
            let AI = "function" == typeof II;
            return AI && (eI = !0), AI ? II(this.view) : II
          }));
        for (XI.length && (this.dynamicDecorationMap[II++] = eI, LI.push(AI.B.join(XI))), this.Oe = [this.editContextFormatting, ...LI, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; II < this.Oe.length;) this.dynamicDecorationMap[II++] = !1;
        this.blockWrappers = this.view.state.facet(Le).map((II => "function" == typeof II ? II(this.view) : II))
      }
      scrollIntoView(II) {
        var LI;
        if (II.isSnapshot) {
          let LI = this.view.viewState.lineBlockAt(II.range.head);
          return this.view.scrollDOM.scrollTop = LI.top - II.yMargin, void(this.view.scrollDOM.scrollLeft = II.xMargin)
        }
        for (let uI of this.view.state.facet(EL)) try {
          if (uI(this.view, II.range, II)) return !0
        } catch (GI) {
          RL(this.view.state, GI, "scroll handler")
        }
        let eI, {
            range: AI
          } = II,
          XI = this.coordsAt(AI.head, null !== (LI = AI.assoc) && void 0 !== LI ? LI : AI.empty ? 0 : AI.head > AI.anchor ? -1 : 1);
        if (!XI) return;
        !AI.empty && (eI = this.coordsAt(AI.anchor, AI.anchor > AI.head ? -1 : 1)) && (XI = {
          left: Math.min(XI.left, eI.left),
          top: Math.min(XI.top, eI.top),
          right: Math.max(XI.right, eI.right),
          bottom: Math.max(XI.bottom, eI.bottom)
        });
        let aI = Se(this.view),
          KI = {
            left: XI.left - aI.left,
            top: XI.top - aI.top,
            right: XI.right + aI.right,
            bottom: XI.bottom + aI.bottom
          },
          {
            offsetWidth: SI,
            offsetHeight: fI
          } = this.view.scrollDOM;
        if (function(II, LI, eI, AI, XI, aI, KI, SI) {
            let fI = II.ownerDocument,
              GI = fI.defaultView || window;
            for (let uI = II, yI = !1; uI && !yI;)
              if (1 == uI.nodeType) {
                let II, TI = uI == fI.body,
                  HI = 1,
                  vI = 1;
                if (TI) II = PI(GI);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(uI).position) && (yI = !0), uI.scrollHeight <= uI.clientHeight && uI.scrollWidth <= uI.clientWidth) {
                    uI = uI.assignedSlot || uI.parentNode;
                    continue
                  }
                  let LI = uI.getBoundingClientRect();
                  ({
                    scaleX: HI,
                    scaleY: vI
                  } = bI(uI, LI)), II = {
                    left: LI.left,
                    right: LI.left + uI.clientWidth * HI,
                    top: LI.top,
                    bottom: LI.top + uI.clientHeight * vI
                  }
                }
                let cI = 0,
                  JI = 0;
                if ("nearest" == XI) LI.top < II.top + KI ? (JI = LI.top - (II.top + KI), eI > 0 && LI.bottom > II.bottom + JI && (JI = LI.bottom - II.bottom + KI)) : LI.bottom > II.bottom - KI && (JI = LI.bottom - II.bottom + KI, eI < 0 && LI.top - JI < II.top && (JI = LI.top - (II.top + KI)));
                else {
                  let AI = LI.bottom - LI.top,
                    aI = II.bottom - II.top;
                  JI = ("center" == XI && AI <= aI ? LI.top + AI / 2 - aI / 2 : "start" == XI || "center" == XI && eI < 0 ? LI.top - KI : LI.bottom - aI + KI) - II.top
                }
                if ("nearest" == AI ? LI.left < II.left + aI ? (cI = LI.left - (II.left + aI), eI > 0 && LI.right > II.right + cI && (cI = LI.right - II.right + aI)) : LI.right > II.right - aI && (cI = LI.right - II.right + aI, eI < 0 && LI.left < II.left + cI && (cI = LI.left - (II.left + aI))) : cI = ("center" == AI ? LI.left + (LI.right - LI.left) / 2 - (II.right - II.left) / 2 : "start" == AI == SI ? LI.left - aI : LI.right - (II.right - II.left) + aI) - II.left, cI || JI)
                  if (TI) GI.scrollBy(cI, JI);
                  else {
                    let II = 0,
                      eI = 0;
                    if (JI) {
                      let II = uI.scrollTop;
                      uI.scrollTop += JI / vI, eI = (uI.scrollTop - II) * vI
                    }
                    if (cI) {
                      let LI = uI.scrollLeft;
                      uI.scrollLeft += cI / HI, II = (uI.scrollLeft - LI) * HI
                    }
                    LI = {
                      left: LI.left - II,
                      top: LI.top - eI,
                      right: LI.right - II,
                      bottom: LI.bottom - eI
                    }, II && Math.abs(II - cI) < 1 && (AI = "nearest"), eI && Math.abs(eI - JI) < 1 && (XI = "nearest")
                  } if (TI) break;
                (LI.top < II.top || LI.bottom > II.bottom || LI.left < II.left || LI.right > II.right) && (LI = {
                  left: Math.max(LI.left, II.left),
                  right: Math.min(LI.right, II.right),
                  top: Math.max(LI.top, II.top),
                  bottom: Math.min(LI.bottom, II.bottom)
                }), uI = uI.assignedSlot || uI.parentNode
              } else {
                if (11 != uI.nodeType) break;
                uI = uI.host
              }
          }(this.view.scrollDOM, KI, AI.head < AI.anchor ? -1 : 1, II.x, II.y, Math.max(Math.min(II.xMargin, SI), -SI), Math.max(Math.min(II.yMargin, fI), -fI), this.view.textDirection == GL.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (XI.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || XI.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let II = this.view.docView.lineAt(AI.head, 1);
          II && II.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(II) {
        let LI = II => II.isWidget() || II.children.some(LI);
        return LI(this.tile.resolveBlock(II, 1).tile)
      }
      destroy() {
        je(this.tile)
      }
    }

    function je(II, LI) {
      let eI = null === LI || void 0 === LI ? void 0 : LI.get(II);
      if (1 != eI) {
        null == eI && II.destroy();
        for (let eI of II.children) je(eI, LI)
      }
    }

    function Qe(II, LI) {
      let eI = II.observer.selectionRange;
      if (!eI.focusNode) return null;
      let AI = KL(eI.focusNode, eI.focusOffset),
        XI = SL(eI.focusNode, eI.focusOffset),
        aI = AI || XI;
      if (XI && AI && XI.node != AI.node) {
        let LI = Te.get(XI.node);
        if (!LI || LI.isText() && LI.text != XI.node.nodeValue) aI = XI;
        else if (II.docView.lastCompositionAfterCursor) {
          let II = Te.get(AI.node);
          !II || II.isText() && II.text != AI.node.nodeValue || (aI = XI)
        }
      }
      if (II.docView.lastCompositionAfterCursor = aI != AI, !aI) return null;
      let KI = LI - aI.offset;
      return {
        from: KI,
        to: KI + aI.node.nodeValue.length,
        node: aI.node
      }
    }
    let ie = class {
      constructor() {
        this.changes = []
      }
      compareRange(II, LI) {
        jI(II, LI, this.changes)
      }
      comparePoint(II, LI) {
        jI(II, LI, this.changes)
      }
      boundChange(II) {
        jI(II, II, this.changes)
      }
    };
    class Ve {
      constructor() {
        this.changes = []
      }
      compareRange(II, LI) {
        jI(II, LI, this.changes)
      }
      comparePoint() {}
      boundChange(II) {
        jI(II, II, this.changes)
      }
    }
    class Ee extends lI {
      constructor(II) {
        super(), this.height = II
      }
      toDOM() {
        let II = document.createElement("div");
        return II.className = "cm-gap", this.updateDOM(II), II
      }
      eq(II) {
        return II.height == this.height
      }
      updateDOM(II) {
        return II.style.height = this.height + "px", !0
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

    function xe(II, LI, eI) {
      let AI = II.lineBlockAt(LI);
      if (Array.isArray(AI.type)) {
        let II;
        for (let XI of AI.type) {
          if (XI.from > LI) break;
          if (!(XI.to < LI)) {
            if (XI.from < LI && XI.to > LI) return XI;
            II && (XI.type != nI.Text || II.type == XI.type && !(eI < 0 ? XI.from < LI : XI.to > LI)) || (II = XI)
          }
        }
        return II || AI
      }
      return AI
    }

    function Ye(II, LI, eI, AI) {
      let XI = II.state.doc.lineAt(LI.head),
        aI = II.bidiSpans(XI),
        KI = II.textDirectionAt(XI.from);
      for (let SI = LI, fI = null;;) {
        let LI = WL(XI, aI, KI, SI, eI),
          GI = sL;
        if (!LI) {
          if (XI.number == (eI ? II.state.doc.lines : 1)) return SI;
          GI = "\n", XI = II.state.doc.line(XI.number + (eI ? 1 : -1)), aI = II.bidiSpans(XI), LI = II.visualLineSide(XI, !eI)
        }
        if (fI) {
          if (!fI(GI)) return SI
        } else {
          if (!AI) return LI;
          fI = AI(GI)
        }
        SI = LI
      }
    }

    function re(II, LI, eI) {
      for (;;) {
        let AI = 0;
        for (let XI of II) XI.between(LI - 1, LI + 1, ((II, XI, aI) => {
          if (LI > II && LI < XI) {
            let aI = AI || eI || (LI - II < XI - LI ? -1 : 1);
            LI = aI < 0 ? II : XI, AI = aI
          }
        }));
        if (!AI) return LI
      }
    }

    function Re(II, LI) {
      let eI = null;
      for (let XI = 0; XI < LI.cT.length; XI++) {
        let aI = LI.cT[XI],
          KI = null;
        if (aI.empty) {
          let LI = re(II, aI.from, 0);
          LI != aI.from && (KI = AI.m.cursor(LI, -1))
        } else {
          let LI = re(II, aI.from, -1),
            eI = re(II, aI.to, 1);
          LI == aI.from && eI == aI.to || (KI = AI.m.range(aI.from == aI.anchor ? LI : eI, aI.from == aI.head ? LI : eI))
        }
        KI && (eI || (eI = LI.cT.slice()), eI[XI] = KI)
      }
      return eI ? AI.m.create(eI, LI.mainIndex) : LI
    }

    function qe(II, LI, eI) {
      let XI = re(II.state.facet(Ae).map((LI => LI(II))), eI.from, LI.head > eI.from ? -1 : 1);
      return XI == eI.from ? eI : AI.m.cursor(XI, XI < eI.from ? 1 : -1)
    }
    class te {
      constructor(II, LI) {
        this.pos = II, this.assoc = LI
      }
    }

    function ge(II, LI, eI, XI) {
      let aI, KI = II.contentDOM.getBoundingClientRect(),
        SI = KI.top + II.viewState.paddingTop,
        {
          x: fI,
          y: GI
        } = LI,
        uI = GI - SI;
      for (;;) {
        if (uI < 0) return new te(0, 1);
        if (uI > II.viewState.docHeight) return new te(II.state.doc.length, -1);
        if (aI = II.elementAtHeight(uI), null == XI) break;
        if (aI.type == nI.Text) {
          if (XI < 0 ? aI.to < II.viewport.from : aI.from > II.viewport.to) break;
          let LI = II.docView.coordsAt(XI < 0 ? aI.from : aI.to, XI > 0 ? -1 : 1);
          if (LI && (XI < 0 ? LI.top <= uI + SI : LI.bottom >= uI + SI)) break
        }
        let LI = II.viewState.heightOracle.textHeight / 2;
        uI = XI > 0 ? aI.bottom + LI : aI.top - LI
      }
      if (II.viewport.from >= aI.to || II.viewport.to <= aI.from) {
        if (eI) return null;
        if (aI.type == nI.Text) {
          let LI = function(II, LI, eI, XI, aI) {
            let KI = Math.round((XI - LI.left) * II.defaultCharacterWidth);
            if (II.lineWrapping && eI.height > 1.5 * II.defaultLineHeight) {
              let LI = II.viewState.heightOracle.textHeight;
              KI += Math.floor((aI - eI.top - .5 * (II.defaultLineHeight - LI)) / LI) * II.viewState.heightOracle.lineLength
            }
            let SI = II.state.sliceDoc(eI.from, eI.to);
            return eI.from + (0, AI.$)(SI, KI, II.state.tabSize)
          }(II, KI, aI, fI, GI);
          return new te(LI, LI == aI.from ? 1 : -1)
        }
      }
      if (aI.type != nI.Text) return uI < (aI.top + aI.bottom) / 2 ? new te(aI.from, 1) : new te(aI.to, -1);
      let yI = II.docView.lineAt(aI.from, 2);
      return yI && yI.length == aI.length || (yI = II.docView.lineAt(aI.from, -2)), new Pe(II, fI, GI, II.textDirectionAt(aI.from)).scanTile(yI, aI.from)
    }
    class Pe {
      constructor(II, LI, eI, AI) {
        this.view = II, this.x = LI, this.y = eI, this.baseDir = AI, this.line = null, this.spans = null
      }
      bidiSpansAt(II) {
        return (!this.line || this.line.from > II || this.line.to < II) && (this.line = this.view.state.doc.lineAt(II), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(II, LI) {
        let {
          line: eI,
          spans: AI
        } = this.bidiSpansAt(II);
        return AI[pL.find(AI, II - eI.from, -1, LI)].level == this.baseDir
      }
      dirAt(II, LI) {
        let {
          line: eI,
          spans: AI
        } = this.bidiSpansAt(II);
        return AI[pL.find(AI, II - eI.from, -1, LI)].dir
      }
      bidiIn(II, LI) {
        let {
          spans: eI,
          line: AI
        } = this.bidiSpansAt(II);
        return eI.length > 1 || eI.length && (eI[0].level != this.baseDir || eI[0].to + AI.from < LI)
      }
      scan(II, LI) {
        let eI, AI, XI, aI = 0,
          KI = II.length - 1,
          SI = new Set,
          fI = this.bidiIn(II[0], II[KI]),
          GI = -1,
          uI = 1e9;
        II: for (; aI < KI;) {
          let yI = KI - aI,
            TI = aI + KI >> 1;
          LI: if (SI.has(TI)) {
            let II = aI + Math.floor(Math.random() * yI);
            for (let LI = 0; LI < yI; LI++) {
              if (!SI.has(II)) {
                TI = II;
                break LI
              }
              II++, II == KI && (II = aI)
            }
            break II
          } SI.add(TI);
          let HI = LI(TI);
          if (HI)
            for (let LI = 0; LI < HI.length; LI++) {
              let SI = HI[LI],
                yI = 0;
              if (!(0 == SI.width && HI.length > 1)) {
                if (SI.bottom < this.y)(!eI || eI.bottom < SI.bottom) && (eI = SI), yI = 1;
                else if (SI.top > this.y)(!AI || AI.top > SI.top) && (AI = SI), yI = -1;
                else {
                  let II = SI.left > this.x ? this.x - SI.left : SI.right < this.x ? this.x - SI.right : 0,
                    LI = Math.abs(II);
                  LI < uI && (GI = TI, uI = LI, XI = SI), II && (yI = II < 0 == (this.baseDir == GL.LTR) ? -1 : 1)
                } - 1 != yI || fI && !this.baseDirAt(II[TI], 1) ? 1 != yI || fI && !this.baseDirAt(II[TI + 1], -1) || (aI = TI + 1) : KI = TI
              }
            }
        }
        if (!XI) {
          let XI = eI && (!AI || this.y - eI.bottom < AI.top - this.y) ? eI : AI;
          return this.y = (XI.top + XI.bottom) / 2, this.scan(II, LI)
        }
        if (uI) {
          if (eI && eI.bottom > XI.top) return this.y = eI.bottom - 1, this.scan(II, LI);
          if (AI && AI.top < XI.bottom) return this.y = AI.top + 1, this.scan(II, LI)
        }
        let yI = (fI ? this.dirAt(II[GI], 1) : this.baseDir) == GL.LTR;
        return {
          i: GI,
          after: this.x > (XI.left + XI.right) / 2 == yI
        }
      }
      scanText(II, LI) {
        let eI = [];
        for (let aI = 0; aI < II.length; aI = (0, AI.X)(II.text, aI)) eI.push(LI + aI);
        eI.push(LI + II.length);
        let XI = this.scan(eI, (AI => {
          let XI = eI[AI] - LI,
            aI = eI[AI + 1] - LI;
          return AL(II.dom, XI, aI).getClientRects()
        }));
        return XI.after ? new te(eI[XI.i + 1], -1) : new te(eI[XI.i], 1)
      }
      scanTile(II, LI) {
        if (!II.length) return new te(LI, 1);
        if (1 == II.children.length) {
          let eI = II.children[0];
          if (eI.isText()) return this.scanText(eI, LI);
          if (eI.isComposite()) return this.scanTile(eI, LI)
        }
        let eI = [LI];
        for (let KI = 0, SI = LI; KI < II.children.length; KI++) eI.push(SI += II.children[KI].length);
        let AI = this.scan(eI, (LI => {
            let eI = II.children[LI];
            return 48 & eI.flags ? null : (1 == eI.dom.nodeType ? eI.dom : AL(eI.dom, 0, eI.length)).getClientRects()
          })),
          XI = II.children[AI.i],
          aI = eI[AI.i];
        return XI.isText() ? this.scanText(XI, aI) : XI.isComposite() ? this.scanTile(XI, aI) : AI.after ? new te(eI[AI.i + 1], -1) : new te(aI, 1)
      }
    }
    const be = "\uffff";
    class ke {
      constructor(II, LI) {
        this.points = II, this.view = LI, this.text = "", this.lineSeparator = LI.state.facet(AI.p.lineSeparator)
      }
      append(II) {
        this.text += II
      }
      lineBreak() {
        this.text += be
      }
      readRange(II, LI) {
        if (!II) return this;
        let eI = II.parentNode;
        for (let AI = II;;) {
          this.findPointBefore(eI, AI);
          let II = this.text.length;
          this.readNode(AI);
          let XI = Te.get(AI),
            aI = AI.nextSibling;
          if (aI == LI) {
            (null === XI || void 0 === XI ? void 0 : XI.breakAfter) && !aI && eI != this.view.contentDOM && this.lineBreak();
            break
          }
          let KI = Te.get(aI);
          (XI && KI ? XI.breakAfter : (XI ? XI.breakAfter : RI(AI)) || RI(aI) && ("BR" != AI.nodeName || (null === XI || void 0 === XI ? void 0 : XI.isWidget())) && this.text.length > II) && !IA(aI, LI) && this.lineBreak(), AI = aI
        }
        return this.findPointBefore(eI, LI), this
      }
      readTextNode(II) {
        let LI = II.nodeValue;
        for (let eI of this.points) eI.node == II && (eI.pos = this.text.length + Math.min(eI.offset, LI.length));
        for (let eI = 0, AI = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let XI, aI = -1,
            KI = 1;
          if (this.lineSeparator ? (aI = LI.indexOf(this.lineSeparator, eI), KI = this.lineSeparator.length) : (XI = AI.exec(LI)) && (aI = XI.index, KI = XI[0].length), this.append(LI.slice(eI, aI < 0 ? LI.length : aI)), aI < 0) break;
          if (this.lineBreak(), KI > 1)
            for (let LI of this.points) LI.node == II && LI.pos > this.text.length && (LI.pos -= KI - 1);
          eI = aI + KI
        }
      }
      readNode(II) {
        let LI = Te.get(II),
          eI = LI && LI.overrideDOMText;
        if (null != eI) {
          this.findPointInside(II, eI.length);
          for (let II = eI.iter(); !II.next().done;) II.lineBreak ? this.lineBreak() : this.append(II.value)
        } else 3 == II.nodeType ? this.readTextNode(II) : "BR" == II.nodeName ? II.nextSibling && this.lineBreak() : 1 == II.nodeType && this.readRange(II.firstChild, null)
      }
      findPointBefore(II, LI) {
        for (let eI of this.points) eI.node == II && II.childNodes[eI.offset] == LI && (eI.pos = this.text.length)
      }
      findPointInside(II, LI) {
        for (let eI of this.points)(3 == II.nodeType ? eI.node == II : II.contains(eI.node)) && (eI.pos = this.text.length + (oe(II, eI.node, eI.offset) ? LI : 0))
      }
    }

    function oe(II, LI, eI) {
      for (;;) {
        if (!LI || eI < tI(LI)) return !1;
        if (LI == II) return !0;
        eI = rI(LI) + 1, LI = LI.parentNode
      }
    }

    function IA(II, LI) {
      let eI;
      for (; II != LI && II; II = II.nextSibling) {
        let LI = Te.get(II);
        if (!(null === LI || void 0 === LI ? void 0 : LI.isWidget())) return !1;
        LI && (eI || (eI = [])).push(LI)
      }
      if (eI)
        for (let AI of eI) {
          let II = AI.overrideDOMText;
          if (null === II || void 0 === II ? void 0 : II.length) return !1
        }
      return !0
    }
    class LA {
      constructor(II, LI) {
        this.node = II, this.offset = LI, this.pos = -1
      }
    }
    class eA {
      constructor(II, LI, eI, XI) {
        this.typeOver = XI, this.bounds = null, this.text = "", this.domChanged = LI > -1;
        let {
          impreciseHead: aI,
          impreciseAnchor: KI
        } = II.docView, SI = II.state.selection;
        if (II.state.readOnly && LI > -1) this.newSel = null;
        else if (LI > -1 && (this.bounds = AA(II.docView.tile, LI, eI, 0))) {
          let LI = aI || KI ? [] : function(II) {
              let LI = [];
              if (II.root.activeElement != II.contentDOM) return LI;
              let {
                anchorNode: eI,
                anchorOffset: AI,
                focusNode: XI,
                focusOffset: aI
              } = II.observer.selectionRange;
              eI && (LI.push(new LA(eI, AI)), XI == eI && aI == AI || LI.push(new LA(XI, aI)));
              return LI
            }(II),
            eI = new ke(LI, II);
          eI.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = eI.text, this.newSel = function(II, LI) {
            if (0 == II.length) return null;
            let eI = II[0].pos,
              XI = 2 == II.length ? II[1].pos : eI;
            return eI > -1 && XI > -1 ? AI.m.single(eI + LI, XI + LI) : null
          }(LI, this.bounds.from)
        } else {
          let LI = II.observer.selectionRange,
            eI = aI && aI.node == LI.focusNode && aI.offset == LI.focusOffset || !VI(II.contentDOM, LI.focusNode) ? SI.main.head : II.docView.posFromDOM(LI.focusNode, LI.focusOffset),
            XI = KI && KI.node == LI.anchorNode && KI.offset == LI.anchorOffset || !VI(II.contentDOM, LI.anchorNode) ? SI.main.anchor : II.docView.posFromDOM(LI.anchorNode, LI.anchorOffset),
            fI = II.viewport;
          if ((wI.ios || wI.chrome) && SI.main.empty && eI != XI && (fI.from > 0 || fI.to < II.state.doc.length)) {
            let LI = Math.min(eI, XI),
              AI = Math.max(eI, XI),
              aI = fI.from - LI,
              KI = fI.to - AI;
            0 != aI && 1 != aI && 0 != LI || 0 != KI && -1 != KI && AI != II.state.doc.length || (eI = 0, XI = II.state.doc.length)
          }
          if (II.inputState.composing > -1 && SI.cT.length > 1) this.newSel = SI.replaceRange(AI.m.range(XI, eI));
          else if (II.lineWrapping && XI == eI && (!SI.main.empty || SI.main.head != eI) && II.inputState.lastTouchTime > Date.now() - 100) {
            let LI = II.coordsAtPos(eI, -1),
              XI = 0;
            LI && (XI = II.inputState.lastTouchY <= LI.bottom ? -1 : 1), this.newSel = AI.m.create([AI.m.cursor(eI, XI)])
          } else this.newSel = AI.m.single(XI, eI)
        }
      }
    }

    function AA(II, LI, eI, AI) {
      if (II.isComposite()) {
        let XI = -1,
          aI = -1,
          KI = -1,
          SI = -1;
        for (let fI = 0, GI = AI, uI = AI; fI < II.children.length; fI++) {
          let AI = II.children[fI],
            yI = GI + AI.length;
          if (GI < LI && yI > eI) return AA(AI, LI, eI, GI);
          if (yI >= LI && -1 == XI && (XI = fI, aI = GI), GI > eI && AI.dom.parentNode == II.dom) {
            KI = fI, SI = uI;
            break
          }
          uI = yI, GI = yI + AI.breakAfter
        }
        return {
          from: aI,
          to: SI < 0 ? AI + II.length : SI,
          startDOM: (XI ? II.children[XI - 1].dom.nextSibling : null) || II.dom.firstChild,
          endDOM: KI < II.children.length && KI >= 0 ? II.children[KI].dom : null
        }
      }
      return II.isText() ? {
        from: AI,
        to: AI + II.length,
        startDOM: II.dom,
        endDOM: II.dom.nextSibling
      } : null
    }

    function XA(II, LI) {
      let eI, {
          newSel: XI
        } = LI,
        {
          state: aI
        } = II,
        KI = aI.selection.main,
        SI = II.inputState.lastKeyTime > Date.now() - 100 ? II.inputState.lastKeyCode : -1;
      if (LI.bounds) {
        let {
          from: II,
          to: XI
        } = LI.bounds, fI = KI.from, GI = null;
        (8 === SI || wI.android && LI.text.length < XI - II) && (fI = KI.to, GI = "end");
        let uI, yI, TI = aI.doc.sliceString(II, XI, be);
        !KI.empty && KI.from >= II && KI.to <= XI && (LI.typeOver || TI != LI.text) && TI.slice(0, KI.from - II) == LI.text.slice(0, KI.from - II) && TI.slice(KI.to - II) == LI.text.slice(uI = LI.text.length - (TI.length - (KI.to - II))) ? eI = {
          from: KI.from,
          to: KI.to,
          insert: AI.K.of(LI.text.slice(KI.from - II, uI).split(be))
        } : (yI = KA(TI, LI.text, fI - II, GI)) && (wI.chrome && 13 == SI && yI.toB == yI.from + 2 && LI.text.slice(yI.from, yI.toB) == be + be && yI.toB--, eI = {
          from: II + yI.from,
          to: II + yI.toA,
          insert: AI.K.of(LI.text.slice(yI.from, yI.toB).split(be))
        })
      } else XI && (!II.hasFocus && aI.facet(qL) || SA(XI, KI)) && (XI = null);
      if (!eI && !XI) return !1;
      if ((wI.mac || wI.android) && eI && eI.from == eI.to && eI.from == KI.head - 1 && /^\. ?$/.test(eI.insert.toString()) && "off" == II.contentDOM.getAttribute("autocorrect") ? (XI && 2 == eI.insert.length && (XI = AI.m.single(XI.main.anchor - 1, XI.main.head - 1)), eI = {
          from: eI.from,
          to: eI.to,
          insert: AI.K.of([eI.insert.toString().replace(".", " ")])
        }) : aI.doc.lineAt(KI.from).to < KI.to && II.docView.lineHasWidget(KI.to) && II.inputState.insertingTextAt > Date.now() - 50 ? eI = {
          from: KI.from,
          to: KI.to,
          insert: aI.toText(II.inputState.insertingText)
        } : wI.chrome && eI && eI.from == eI.to && eI.from == KI.head && "\n " == eI.insert.toString() && II.lineWrapping && (XI && (XI = AI.m.single(XI.main.anchor - 1, XI.main.head - 1)), eI = {
          from: KI.from,
          to: KI.to,
          insert: AI.K.of([" "])
        }), eI) return aA(II, eI, XI, SI);
      if (XI && !SA(XI, KI)) {
        let LI = !1,
          eI = "select";
        return II.inputState.lastSelectionTime > Date.now() - 50 && ("select" == II.inputState.lastSelectionOrigin && (LI = !0), eI = II.inputState.lastSelectionOrigin, "select.pointer" == eI && (XI = Re(aI.facet(Ae).map((LI => LI(II))), XI))), II.dispatch({
          selection: XI,
          scrollIntoView: LI,
          userEvent: eI
        }), !0
      }
      return !1
    }

    function aA(II, LI, eI) {
      let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (wI.ios && II.inputState.flushIOSKey(LI)) return !0;
      let aI = II.state.selection.main;
      if (wI.android && (LI.to == aI.to && (LI.from == aI.from || LI.from == aI.from - 1 && " " == II.state.sliceDoc(LI.from, aI.from)) && 1 == LI.insert.length && 2 == LI.insert.lines && XL(II.contentDOM, "Enter", 13) || (LI.from == aI.from - 1 && LI.to == aI.to && 0 == LI.insert.length || 8 == XI && LI.insert.length < LI.to - LI.from && LI.to > aI.head) && XL(II.contentDOM, "Backspace", 8) || LI.from == aI.from && LI.to == aI.to + 1 && 0 == LI.insert.length && XL(II.contentDOM, "Delete", 46))) return !0;
      let KI, SI = LI.insert.toString();
      II.inputState.composing >= 0 && II.inputState.composing++;
      let fI = () => KI || (KI = function(II, LI, eI) {
        let XI, aI = II.state,
          KI = aI.selection.main,
          SI = -1;
        if (LI.from == LI.to && LI.from < KI.from || LI.from > KI.to) {
          let eI = LI.from < KI.from ? -1 : 1,
            AI = eI < 0 ? KI.from : KI.to,
            XI = re(aI.facet(Ae).map((LI => LI(II))), AI, eI);
          LI.from == XI && (SI = XI)
        }
        if (SI > -1) XI = {
          changes: LI,
          selection: AI.m.cursor(LI.from + LI.insert.length, -1)
        };
        else if (LI.from >= KI.from && LI.to <= KI.to && LI.to - LI.from >= (KI.to - KI.from) / 3 && (!eI || eI.main.empty && eI.main.from == LI.from + LI.insert.length) && II.inputState.composing < 0) {
          let eI = KI.from < LI.from ? aI.sliceDoc(KI.from, LI.from) : "",
            AI = KI.to > LI.to ? aI.sliceDoc(LI.to, KI.to) : "";
          XI = aI.replaceSelection(II.state.toText(eI + LI.insert.sliceString(0, void 0, II.state.lineBreak) + AI))
        } else {
          let SI = aI.changes(LI),
            fI = eI && eI.main.to <= SI.newLength ? eI.main : void 0;
          if (aI.selection.cT.length > 1 && (II.inputState.composing >= 0 || II.inputState.compositionPendingChange) && LI.to <= KI.to + 10 && LI.to >= KI.to - 10) {
            let GI, uI = II.state.sliceDoc(LI.from, LI.to),
              yI = eI && Qe(II, eI.main.head);
            if (yI) {
              let II = LI.insert.length - (LI.to - LI.from);
              GI = {
                from: yI.from,
                to: yI.to - II
              }
            } else GI = II.state.doc.lineAt(KI.head);
            let TI = KI.to - LI.to;
            XI = aI.changeByRange((eI => {
              if (eI.from == KI.from && eI.to == KI.to) return {
                changes: SI,
                range: fI || eI.map(SI)
              };
              let XI = eI.to - TI,
                yI = XI - uI.length;
              if (II.state.sliceDoc(yI, XI) != uI || XI >= GI.from && yI <= GI.to) return {
                range: eI
              };
              let HI = aI.changes({
                  from: yI,
                  to: XI,
                  insert: LI.insert
                }),
                vI = eI.to - KI.to;
              return {
                changes: HI,
                range: fI ? AI.m.range(Math.max(0, fI.anchor + vI), Math.max(0, fI.head + vI)) : eI.map(HI)
              }
            }))
          } else XI = {
            changes: SI,
            selection: fI && aI.selection.replaceRange(fI)
          }
        }
        let fI = "input.type";
        (II.composing || II.inputState.compositionPendingChange && II.inputState.compositionEndedAt > Date.now() - 50) && (II.inputState.compositionPendingChange = !1, fI += ".compose", II.inputState.compositionFirstChange && (fI += ".start", II.inputState.compositionFirstChange = !1));
        return aI.update(XI, {
          userEvent: fI,
          scrollIntoView: !0
        })
      }(II, LI, eI));
      return II.state.facet(NL).some((eI => eI(II, LI.from, LI.to, SI, fI))) || II.dispatch(fI()), !0
    }

    function KA(II, LI, eI, AI) {
      let XI = Math.min(II.length, LI.length),
        aI = 0;
      for (; aI < XI && II.charCodeAt(aI) == LI.charCodeAt(aI);) aI++;
      if (aI == XI && II.length == LI.length) return null;
      let KI = II.length,
        SI = LI.length;
      for (; KI > 0 && SI > 0 && II.charCodeAt(KI - 1) == LI.charCodeAt(SI - 1);) KI--, SI--;
      if ("end" == AI) {
        eI -= KI + Math.max(0, aI - Math.min(KI, SI)) - aI
      }
      if (KI < aI && II.length < LI.length) {
        aI -= eI <= aI && eI >= KI ? aI - eI : 0, SI = aI + (SI - KI), KI = aI
      } else if (SI < aI) {
        aI -= eI <= aI && eI >= SI ? aI - eI : 0, KI = aI + (KI - SI), SI = aI
      }
      return {
        from: aI,
        toA: KI,
        toB: SI
      }
    }

    function SA(II, LI) {
      return LI.head == II.main.head && LI.anchor == II.main.anchor
    }
    class fA {
      setSelectionOrigin(II) {
        this.lastSelectionOrigin = II, this.lastSelectionTime = Date.now()
      }
      constructor(II) {
        this.view = II, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = II.hasFocus, wI.safari && II.contentDOM.addEventListener("input", (() => null)), wI.gecko && function(II) {
          OA.has(II) || (OA.add(II), II.addEventListener("copy", (() => {})), II.addEventListener("cut", (() => {})))
        }(II.contentDOM.ownerDocument)
      }
      handleEvent(II) {
        (function(II, LI) {
          if (!LI.bubbles) return !0;
          if (LI.defaultPrevented) return !1;
          for (let eI, AI = LI.target; AI != II.contentDOM; AI = AI.parentNode)
            if (!AI || 11 == AI.nodeType || (eI = Te.get(AI)) && eI.isWidget() && !eI.isHidden && eI.widget.ignoreEvent(LI)) return !1;
          return !0
        })(this.view, II) && !this.ignoreDuringComposition(II) && ("keydown" == II.type && this.keydown(II) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(II.type, II))) : this.runHandlers(II.type, II)))
      }
      runHandlers(II, LI) {
        let eI = this.handlers[II];
        if (eI) {
          for (let II of eI.observers) II(this.view, LI);
          for (let II of eI.handlers) {
            if (LI.defaultPrevented) break;
            if (II(this.view, LI)) {
              LI.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(II) {
        let LI = uA(II),
          eI = this.handlers,
          AI = this.view.contentDOM;
        for (let XI in LI)
          if ("scroll" != XI) {
            let II = !LI[XI].handlers.length,
              aI = eI[XI];
            aI && II != !aI.handlers.length && (AI.removeEventListener(XI, this.handleEvent), aI = null), aI || AI.addEventListener(XI, this.handleEvent, {
              passive: II
            })
          } for (let XI in eI) "scroll" == XI || LI[XI] || AI.removeEventListener(XI, this.handleEvent);
        this.handlers = LI
      }
      keydown(II) {
        if (this.lastKeyCode = II.keyCode, this.lastKeyTime = Date.now(), 9 == II.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != II.keyCode && HA.indexOf(II.keyCode) < 0 && (this.tabFocusMode = -1), wI.android && wI.chrome && !II.synthetic && (13 == II.keyCode || 8 == II.keyCode)) return this.view.observer.delayAndroidKey(II.key, II.keyCode), !0;
        let LI;
        return !wI.ios || II.synthetic || II.altKey || II.metaKey || II.shiftKey || !((LI = yA.find((LI => LI.keyCode == II.keyCode))) && !II.ctrlKey || TA.indexOf(II.key) > -1 && II.ctrlKey) ? (229 != II.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = LI || II, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(II) {
        let LI = this.pendingIOSKey;
        return !!LI && (!("Enter" == LI.key && II && II.from < II.to && /^\S+$/.test(II.insert.toString())) && (this.pendingIOSKey = void 0, XL(this.view.contentDOM, LI.key, LI.keyCode, LI instanceof KeyboardEvent ? LI : void 0)))
      }
      ignoreDuringComposition(II) {
        return !(!/^key/.test(II.type) || II.synthetic) && (this.composing > 0 || !!(wI.safari && !wI.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(II) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = II
      }
      update(II) {
        this.view.observer.update(II), this.mouseSelection && this.mouseSelection.update(II), this.draggedContent && II.docChanged && (this.draggedContent = this.draggedContent.map(II.changes)), II.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function GA(II, LI) {
      return (eI, AI) => {
        try {
          return LI.call(II, AI, eI)
        } catch (XI) {
          RL(eI.state, XI)
        }
      }
    }

    function uA(II) {
      let LI = Object.create(null);

      function eI(II) {
        return LI[II] || (LI[II] = {
          observers: [],
          handlers: []
        })
      }
      for (let AI of II) {
        let II = AI.spec,
          LI = II && II.plugin.domEventHandlers,
          XI = II && II.plugin.domEventObservers;
        if (LI)
          for (let aI in LI) {
            let II = LI[aI];
            II && eI(aI).handlers.push(GA(AI.value, II))
          }
        if (XI)
          for (let aI in XI) {
            let II = XI[aI];
            II && eI(aI).observers.push(GA(AI.value, II))
          }
      }
      for (let AI in JA) eI(AI).handlers.push(JA[AI]);
      for (let AI in BA) eI(AI).observers.push(BA[AI]);
      return LI
    }
    const yA = [{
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
      TA = "dthko",
      HA = [16, 17, 18, 20, 91, 92, 224, 225];

    function vA(II) {
      return .7 * Math.max(0, II) + 8
    }
    class cA {
      constructor(II, LI, eI, XI) {
        this.view = II, this.startEvent = LI, this.style = eI, this.mustSelect = XI, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = LI, this.scrollParents = kI(II.contentDOM), this.atoms = II.state.facet(Ae).map((LI => LI(II)));
        let aI = II.contentDOM.ownerDocument;
        aI.addEventListener("mousemove", this.move = this.move.bind(this)), aI.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = LI.shiftKey, this.multiple = II.state.facet(AI.p.allowMultipleSelections) && function(II, LI) {
          let eI = II.state.facet(lL);
          return eI.length ? eI[0](LI) : wI.mac ? LI.metaKey : LI.ctrlKey
        }(II, LI), this.dragging = !(! function(II, LI) {
          let {
            main: eI
          } = II.state.selection;
          if (eI.empty) return !1;
          let AI = iI(II.root);
          if (!AI || 0 == AI.rangeCount) return !0;
          let XI = AI.getRangeAt(0).getClientRects();
          for (let aI = 0; aI < XI.length; aI++) {
            let II = XI[aI];
            if (II.left <= LI.clientX && II.right >= LI.clientX && II.top <= LI.clientY && II.bottom >= LI.clientY) return !0
          }
          return !1
        }(II, LI) || 1 != sA(LI)) && null
      }
      start(II) {
        !1 === this.dragging && this.select(II)
      }
      move(II) {
        if (0 == II.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (LI = this.startEvent, eI = II, Math.max(Math.abs(LI.clientX - eI.clientX), Math.abs(LI.clientY - eI.clientY)) < 10)) return;
        var LI, eI;
        this.select(this.lastEvent = II);
        let AI = 0,
          XI = 0,
          aI = 0,
          KI = 0,
          SI = this.view.win.innerWidth,
          fI = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: aI,
          right: SI
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: KI,
          bottom: fI
        } = this.scrollParents.y.getBoundingClientRect());
        let GI = Se(this.view);
        II.clientX - GI.left <= aI + 6 ? AI = -vA(aI - II.clientX) : II.clientX + GI.right >= SI - 6 && (AI = vA(II.clientX - SI)), II.clientY - GI.top <= KI + 6 ? XI = -vA(KI - II.clientY) : II.clientY + GI.bottom >= fI - 6 && (XI = vA(II.clientY - fI)), this.setScrollSpeed(AI, XI)
      }
      up(II) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || II.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let II = this.view.contentDOM.ownerDocument;
        II.removeEventListener("mousemove", this.move), II.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(II, LI) {
        this.scrollSpeed = {
          x: II,
          y: LI
        }, II || LI ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: II,
          y: LI
        } = this.scrollSpeed;
        II && this.scrollParents.x && (this.scrollParents.x.scrollLeft += II, II = 0), LI && this.scrollParents.y && (this.scrollParents.y.scrollTop += LI, LI = 0), (II || LI) && this.view.win.scrollBy(II, LI), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(II) {
        let {
          view: LI
        } = this, eI = Re(this.atoms, this.style.get(II, this.extend, this.multiple));
        !this.mustSelect && eI.eq(LI.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: eI,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(II) {
        II.transactions.some((II => II.isUserEvent("input.type"))) ? this.destroy() : this.style.update(II) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const JA = Object.create(null),
      BA = Object.create(null),
      hA = wI.ie && wI.ie_version < 15 || wI.ios && wI.webkit_version < 604;

    function pA(II, LI, eI) {
      for (let AI of II.facet(LI)) eI = AI(eI, II);
      return eI
    }

    function zA(II, LI) {
      LI = pA(II.state, jL, LI);
      let eI, {
          state: XI
        } = II,
        aI = 1,
        KI = XI.toText(LI),
        SI = KI.lines == XI.selection.cT.length;
      if (null != FA && XI.selection.cT.every((II => II.empty)) && FA == KI.toString()) {
        let II = -1;
        eI = XI.changeByRange((eI => {
          let fI = XI.doc.lineAt(eI.from);
          if (fI.from == II) return {
            range: eI
          };
          II = fI.from;
          let GI = XI.toText((SI ? KI.line(aI++).text : LI) + XI.lineBreak);
          return {
            changes: {
              from: fI.from,
              insert: GI
            },
            range: AI.m.cursor(eI.from + GI.length)
          }
        }))
      } else eI = SI ? XI.changeByRange((II => {
        let LI = KI.line(aI++);
        return {
          changes: {
            from: II.from,
            to: II.to,
            insert: LI.text
          },
          range: AI.m.cursor(II.from + LI.length)
        }
      })) : XI.replaceSelection(KI);
      II.dispatch(eI, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function dA(II, LI, eI, XI) {
      if (1 == XI) return AI.m.cursor(LI, eI);
      if (2 == XI) return function(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          XI = II.charCategorizer(LI),
          aI = II.doc.lineAt(LI),
          KI = LI - aI.from;
        if (0 == aI.length) return AI.m.cursor(LI);
        0 == KI ? eI = 1 : KI == aI.length && (eI = -1);
        let SI = KI,
          fI = KI;
        eI < 0 ? SI = (0, AI.X)(aI.text, KI, !1) : fI = (0, AI.X)(aI.text, KI);
        let GI = XI(aI.text.slice(SI, fI));
        for (; SI > 0;) {
          let II = (0, AI.X)(aI.text, SI, !1);
          if (XI(aI.text.slice(II, SI)) != GI) break;
          SI = II
        }
        for (; fI < aI.length;) {
          let II = (0, AI.X)(aI.text, fI);
          if (XI(aI.text.slice(fI, II)) != GI) break;
          fI = II
        }
        return AI.m.range(SI + aI.from, fI + aI.from)
      }(II.state, LI, eI);
      {
        let XI = II.docView.lineAt(LI, eI),
          aI = II.state.doc.lineAt(XI ? XI.posAtEnd : LI),
          KI = XI ? XI.posAtStart : aI.from,
          SI = XI ? XI.posAtEnd : aI.to;
        return SI < II.state.doc.length && SI == aI.to && SI++, AI.m.range(KI, SI)
      }
    }
    BA.scroll = II => {
      II.inputState.lastScrollTop = II.scrollDOM.scrollTop, II.inputState.lastScrollLeft = II.scrollDOM.scrollLeft
    }, BA.wheel = BA.mousewheel = II => {
      II.inputState.lastWheelEvent = Date.now()
    }, JA.keydown = (II, LI) => (II.inputState.setSelectionOrigin("select"), 27 == LI.keyCode && 0 != II.inputState.tabFocusMode && (II.inputState.tabFocusMode = Date.now() + 2e3), !1), BA.touchstart = (II, LI) => {
      let eI = II.inputState,
        AI = LI.targetTouches[0];
      eI.lastTouchTime = Date.now(), AI && (eI.lastTouchX = AI.clientX, eI.lastTouchY = AI.clientY), eI.setSelectionOrigin("select.pointer")
    }, BA.touchmove = II => {
      II.inputState.setSelectionOrigin("select.pointer")
    }, JA.mousedown = (II, LI) => {
      if (II.observer.flush(), II.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let eI = null;
      for (let AI of II.state.facet(DL))
        if (eI = AI(II, LI), eI) break;
      if (eI || 0 != LI.button || (eI = function(II, LI) {
          let eI = II.posAndSideAtCoords({
              x: LI.clientX,
              y: LI.clientY
            }, !1),
            XI = sA(LI),
            aI = II.state.selection;
          return {
            update(II) {
              II.docChanged && (eI.pos = II.changes.mapPos(eI.pos), aI = aI.map(II.changes))
            },
            get(LI, KI, SI) {
              let fI, GI = II.posAndSideAtCoords({
                  x: LI.clientX,
                  y: LI.clientY
                }, !1),
                uI = dA(II, GI.pos, GI.assoc, XI);
              if (eI.pos != GI.pos && !KI) {
                let LI = dA(II, eI.pos, eI.assoc, XI),
                  aI = Math.min(LI.from, uI.from),
                  KI = Math.max(LI.to, uI.to);
                uI = aI < uI.from ? AI.m.range(aI, KI, uI.assoc) : AI.m.range(KI, aI, uI.assoc)
              }
              return KI ? aI.replaceRange(aI.main.extend(uI.from, uI.to, uI.assoc)) : SI && 1 == XI && aI.cT.length > 1 && (fI = function(II, LI) {
                for (let eI = 0; eI < II.cT.length; eI++) {
                  let {
                    from: XI,
                    to: aI
                  } = II.cT[eI];
                  if (XI <= LI && aI >= LI) return AI.m.create(II.cT.slice(0, eI).concat(II.cT.slice(eI + 1)), II.mainIndex == eI ? 0 : II.mainIndex - (II.mainIndex > eI ? 1 : 0))
                }
                return null
              }(aI, GI.pos)) ? fI : SI ? aI.addRange(uI) : AI.m.create([uI])
            }
          }
        }(II, LI)), eI) {
        let AI = !II.hasFocus;
        II.inputState.startMouseSelection(new cA(II, LI, eI, AI)), AI && II.observer.ignore((() => {
          eL(II.contentDOM);
          let LI = II.root.activeElement;
          LI && !LI.contains(II.contentDOM) && LI.blur()
        }));
        let XI = II.inputState.mouseSelection;
        if (XI) return XI.start(LI), !1 === XI.dragging
      } else II.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const CA = wI.ie && wI.ie_version <= 11;
    let wA = null,
      mA = 0,
      UA = 0;

    function sA(II) {
      if (!CA) return II.detail;
      let LI = wA,
        eI = UA;
      return wA = II, UA = Date.now(), mA = !LI || eI > Date.now() - 400 && Math.abs(LI.clientX - II.clientX) < 2 && Math.abs(LI.clientY - II.clientY) < 2 ? (mA + 1) % 3 : 1
    }

    function WA(II, LI, eI, AI) {
      if (!(eI = pA(II.state, jL, eI))) return;
      let XI = II.posAtCoords({
          x: LI.clientX,
          y: LI.clientY
        }, !1),
        {
          draggedContent: aI
        } = II.inputState,
        KI = AI && aI && function(II, LI) {
          let eI = II.state.facet(nL);
          return eI.length ? eI[0](LI) : wI.mac ? !LI.altKey : !LI.ctrlKey
        }(II, LI) ? {
          from: aI.from,
          to: aI.to
        } : null,
        SI = {
          from: XI,
          insert: eI
        },
        fI = II.state.changes(KI ? [KI, SI] : SI);
      II.focus(), II.dispatch({
        changes: fI,
        selection: {
          anchor: fI.mapPos(XI, -1),
          head: fI.mapPos(XI, 1)
        },
        userEvent: KI ? "move.drop" : "input.drop"
      }), II.inputState.draggedContent = null
    }
    JA.dragstart = (II, LI) => {
      let {
        selection: {
          main: eI
        }
      } = II.state;
      if (LI.target.draggable) {
        let XI = II.docView.tile.nearest(LI.target);
        if (XI && XI.isWidget()) {
          let II = XI.posAtStart,
            LI = II + XI.length;
          (II >= eI.to || LI <= eI.from) && (eI = AI.m.range(II, LI))
        }
      }
      let {
        inputState: XI
      } = II;
      return XI.mouseSelection && (XI.mouseSelection.dragging = !0), XI.draggedContent = eI, LI.dataTransfer && (LI.dataTransfer.setData("Text", pA(II.state, QL, II.state.sliceDoc(eI.from, eI.to))), LI.dataTransfer.effectAllowed = "copyMove"), !1
    }, JA.dragend = II => (II.inputState.draggedContent = null, !1), JA.drop = (II, LI) => {
      if (!LI.dataTransfer) return !1;
      if (II.state.readOnly) return !0;
      let eI = LI.dataTransfer.files;
      if (eI && eI.length) {
        let AI = Array(eI.length),
          XI = 0,
          aI = () => {
            ++XI == eI.length && WA(II, LI, AI.filter((II => null != II)).join(II.state.lineBreak), !1)
          };
        for (let II = 0; II < eI.length; II++) {
          let LI = new FileReader;
          LI.onerror = aI, LI.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(LI.result) || (AI[II] = LI.result), aI()
          }, LI.readAsText(eI[II])
        }
        return !0
      } {
        let eI = LI.dataTransfer.getData("Text");
        if (eI) return WA(II, LI, eI, !0), !0
      }
      return !1
    }, JA.paste = (II, LI) => {
      if (II.state.readOnly) return !0;
      II.observer.flush();
      let eI = hA ? null : LI.clipboardData;
      return eI ? (zA(II, eI.getData("text/plain") || eI.getData("text/uri-list")), !0) : (function(II) {
        let LI = II.dom.parentNode;
        if (!LI) return;
        let eI = LI.appendChild(document.createElement("textarea"));
        eI.style.cssText = "position: fixed; left: -10000px; top: 10px", eI.focus(), setTimeout((() => {
          II.focus(), eI.remove(), zA(II, eI.value)
        }), 50)
      }(II), !1)
    };
    let FA = null;
    JA.copy = JA.cut = (II, LI) => {
      if (!EI(II.contentDOM, II.observer.selectionRange)) return !1;
      let {
        text: eI,
        cT: AI,
        linewise: XI
      } = function(II) {
        let LI = [],
          eI = [],
          AI = !1;
        for (let XI of II.selection.cT) XI.empty || (LI.push(II.sliceDoc(XI.from, XI.to)), eI.push(XI));
        if (!LI.length) {
          let XI = -1;
          for (let {
              from: AI
            }
            of II.selection.cT) {
            let aI = II.doc.lineAt(AI);
            aI.number > XI && (LI.push(aI.text), eI.push({
              from: aI.from,
              to: Math.min(II.doc.length, aI.to + 1)
            })), XI = aI.number
          }
          AI = !0
        }
        return {
          text: pA(II, QL, LI.join(II.lineBreak)),
          cT: eI,
          linewise: AI
        }
      }(II.state);
      if (!eI && !XI) return !1;
      FA = XI ? eI : null, "cut" != LI.type || II.state.readOnly || II.dispatch({
        changes: AI,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let aI = hA ? null : LI.clipboardData;
      return aI ? (aI.clearData(), aI.setData("text/plain", eI), !0) : (function(II, LI) {
        let eI = II.dom.parentNode;
        if (!eI) return;
        let AI = eI.appendChild(document.createElement("textarea"));
        AI.style.cssText = "position: fixed; left: -10000px; top: 10px", AI.value = LI, AI.focus(), AI.selectionEnd = LI.length, AI.selectionStart = 0, setTimeout((() => {
          AI.remove(), II.focus()
        }), 50)
      }(II, eI), !1)
    };
    const lA = AI.c.define();

    function nA(II, LI) {
      let eI = [];
      for (let AI of II.facet(ZL)) {
        let XI = AI(II, LI);
        XI && eI.push(XI)
      }
      return eI.length ? II.update({
        effects: eI,
        annotations: lA.of(!0)
      }) : null
    }

    function DA(II) {
      setTimeout((() => {
        let LI = II.hasFocus;
        if (LI != II.inputState.notifiedFocused) {
          let eI = nA(II.state, LI);
          eI ? II.dispatch(eI) : II.update([])
        }
      }), 10)
    }
    BA.focus = II => {
      II.inputState.lastFocusTime = Date.now(), II.scrollDOM.scrollTop || !II.inputState.lastScrollTop && !II.inputState.lastScrollLeft || (II.scrollDOM.scrollTop = II.inputState.lastScrollTop, II.scrollDOM.scrollLeft = II.inputState.lastScrollLeft), DA(II)
    }, BA.blur = II => {
      II.observer.clearSelectionRange(), DA(II)
    }, BA.compositionstart = BA.compositionupdate = II => {
      II.observer.editContext || (null == II.inputState.compositionFirstChange && (II.inputState.compositionFirstChange = !0), II.inputState.composing < 0 && (II.inputState.composing = 0))
    }, BA.compositionend = II => {
      II.observer.editContext || (II.inputState.composing = -1, II.inputState.compositionEndedAt = Date.now(), II.inputState.compositionPendingKey = !0, II.inputState.compositionPendingChange = II.observer.pendingRecords().length > 0, II.inputState.compositionFirstChange = null, wI.chrome && wI.android ? II.observer.flushSoon() : II.inputState.compositionPendingChange ? Promise.resolve().then((() => II.observer.flush())) : setTimeout((() => {
        II.inputState.composing < 0 && II.docView.hasComposition && II.update([])
      }), 50))
    }, BA.contextmenu = II => {
      II.inputState.lastContextMenu = Date.now()
    }, JA.beforeinput = (II, LI) => {
      var eI, AI;
      if ("insertText" != LI.inputType && "insertCompositionText" != LI.inputType || (II.inputState.insertingText = LI.data, II.inputState.insertingTextAt = Date.now()), "insertReplacementText" == LI.inputType && II.observer.editContext) {
        let AI = null === (eI = LI.dataTransfer) || void 0 === eI ? void 0 : eI.getData("text/plain"),
          XI = LI.getTargetRanges();
        if (AI && XI.length) {
          let LI = XI[0],
            eI = II.posAtDOM(LI.startContainer, LI.startOffset),
            aI = II.posAtDOM(LI.endContainer, LI.endOffset);
          return aA(II, {
            from: eI,
            to: aI,
            insert: II.state.toText(AI)
          }, null), !0
        }
      }
      let XI;
      if (wI.chrome && wI.android && (XI = yA.find((II => II.inputType == LI.inputType))) && (II.observer.delayAndroidKey(XI.key, XI.keyCode), "Backspace" == XI.key || "Delete" == XI.key)) {
        let LI = (null === (AI = window.visualViewport) || void 0 === AI ? void 0 : AI.height) || 0;
        setTimeout((() => {
          var eI;
          ((null === (eI = window.visualViewport) || void 0 === eI ? void 0 : eI.height) || 0) > LI + 10 && II.hasFocus && (II.contentDOM.blur(), II.focus())
        }), 100)
      }
      return wI.ios && "deleteContentForward" == LI.inputType && II.observer.flushSoon(), wI.safari && "insertText" == LI.inputType && II.inputState.composing >= 0 && setTimeout((() => BA.compositionend(II, LI)), 20), !1
    };
    const OA = new Set;
    const MA = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let NA = !1;

    function ZA() {
      NA = !1
    }
    class jA {
      constructor(II) {
        this.lineWrapping = II, this.doc = AI.K.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(II, LI) {
        let eI = this.doc.lineAt(LI).number - this.doc.lineAt(II).number + 1;
        return this.lineWrapping && (eI += Math.max(0, Math.ceil((LI - II - eI * this.lineLength * .5) / this.lineLength))), this.lineHeight * eI
      }
      heightForLine(II) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((II - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(II) {
        return this.doc = II, this
      }
      mustRefreshForWrapping(II) {
        return MA.indexOf(II) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(II) {
        let LI = !1;
        for (let eI = 0; eI < II.length; eI++) {
          let AI = II[eI];
          AI < 0 ? eI++ : this.heightSamples[Math.floor(10 * AI)] || (LI = !0, this.heightSamples[Math.floor(10 * AI)] = !0)
        }
        return LI
      }
      refresh(II, LI, eI, AI, XI, aI) {
        let KI = MA.indexOf(II) > -1,
          SI = Math.abs(LI - this.lineHeight) > .3 || this.lineWrapping != KI || Math.abs(eI - this.charWidth) > .1;
        if (this.lineWrapping = KI, this.lineHeight = LI, this.charWidth = eI, this.textHeight = AI, this.lineLength = XI, SI) {
          this.heightSamples = {};
          for (let II = 0; II < aI.length; II++) {
            let LI = aI[II];
            LI < 0 ? II++ : this.heightSamples[Math.floor(10 * LI)] = !0
          }
        }
        return SI
      }
    }
    class QA {
      constructor(II, LI) {
        this.from = II, this.heights = LI, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class iA {
      constructor(II, LI, eI, AI, XI) {
        this.from = II, this.length = LI, this.top = eI, this.height = AI, this._content = XI
      }
      get type() {
        return "number" == typeof this._content ? nI.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof NI ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(II) {
        let LI = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(II._content) ? II._content : [II]);
        return new iA(this.from, this.length + II.length, this.top, this.height + II.height, LI)
      }
    }
    var VA = function(II) {
      return II[II.ByPos = 0] = "ByPos", II[II.ByHeight = 1] = "ByHeight", II[II.ByPosNoHeight = 2] = "ByPosNoHeight", II
    }(VA || (VA = {}));
    const EA = .001;
    class xA {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = II, this.height = LI, this.flags = eI
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(II) {
        this.flags = (II ? 2 : 0) | -3 & this.flags
      }
      setHeight(II) {
        this.height != II && (Math.abs(this.height - II) > EA && (NA = !0), this.height = II)
      }
      replace(II, LI, eI) {
        return xA.of(eI)
      }
      decomposeLeft(II, LI) {
        LI.push(this)
      }
      decomposeRight(II, LI) {
        LI.push(this)
      }
      applyChanges(II, LI, eI, AI) {
        let XI = this,
          aI = eI.doc;
        for (let KI = AI.length - 1; KI >= 0; KI--) {
          let {
            fromA: SI,
            toA: fI,
            fromB: GI,
            toB: uI
          } = AI[KI], yI = XI.lineAt(SI, VA.ByPosNoHeight, eI.setDoc(LI), 0, 0), TI = yI.to >= fI ? yI : XI.lineAt(fI, VA.ByPosNoHeight, eI, 0, 0);
          for (uI += TI.to - fI, fI = TI.to; KI > 0 && yI.from <= AI[KI - 1].toA;) SI = AI[KI - 1].fromA, GI = AI[KI - 1].fromB, KI--, SI < yI.from && (yI = XI.lineAt(SI, VA.ByPosNoHeight, eI, 0, 0));
          GI += yI.from - SI, SI = yI.from;
          let HI = bA.build(eI.setDoc(aI), II, GI, uI);
          XI = YA(XI, XI.replace(SI, fI, HI))
        }
        return XI.updateHeight(eI, 0)
      }
      static empty() {
        return new qA(0, 0, 0)
      }
      static of (II) {
        if (1 == II.length) return II[0];
        let LI = 0,
          eI = II.length,
          AI = 0,
          XI = 0;
        for (;;)
          if (LI == eI)
            if (AI > 2 * XI) {
              let XI = II[LI - 1];
              XI.break ? II.splice(--LI, 1, XI.left, null, XI.right) : II.splice(--LI, 1, XI.left, XI.right), eI += 1 + XI.break, AI -= XI.size
            } else {
              if (!(XI > 2 * AI)) break;
              {
                let LI = II[eI];
                LI.break ? II.splice(eI, 1, LI.left, null, LI.right) : II.splice(eI, 1, LI.left, LI.right), eI += 2 + LI.break, XI -= LI.size
              }
            }
        else if (AI < XI) {
          let eI = II[LI++];
          eI && (AI += eI.size)
        } else {
          let LI = II[--eI];
          LI && (XI += LI.size)
        }
        let aI = 0;
        return null == II[LI - 1] ? (aI = 1, LI--) : null == II[LI] && (aI = 1, eI++), new gA(xA.of(II.slice(0, LI)), aI, xA.of(II.slice(eI)))
      }
    }

    function YA(II, LI) {
      return II == LI ? II : (II.constructor != LI.constructor && (NA = !0), LI)
    }
    xA.prototype.size = 1;
    const rA = DI.replace({});
    class RA extends xA {
      constructor(II, LI, eI) {
        super(II, LI), this.deco = eI, this.spaceAbove = 0
      }
      mainBlock(II, LI) {
        return new iA(LI, this.length, II + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(II, LI, eI, AI) {
        return this.spaceAbove && II < eI + this.spaceAbove ? new iA(AI, 0, eI, this.spaceAbove, rA) : this.mainBlock(eI, AI)
      }
      lineAt(II, LI, eI, AI, XI) {
        let aI = this.mainBlock(AI, XI);
        return this.spaceAbove ? this.blockAt(0, eI, AI, XI).join(aI) : aI
      }
      forEachLine(II, LI, eI, AI, XI, aI) {
        II <= XI + this.length && LI >= XI && aI(this.lineAt(0, VA.ByPos, eI, AI, XI))
      }
      setMeasuredHeight(II) {
        let LI = II.heights[II.index++];
        LI < 0 ? (this.spaceAbove = -LI, LI = II.heights[II.index++]) : this.spaceAbove = 0, this.setHeight(LI)
      }
      updateHeight(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eI = arguments.length > 3 ? arguments[3] : void 0;
        return eI && eI.from <= LI && eI.more && this.setMeasuredHeight(eI), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class qA extends RA {
      constructor(II, LI, eI) {
        super(II, LI, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = eI
      }
      mainBlock(II, LI) {
        return new iA(LI, this.length, II + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(II, LI, eI) {
        let AI = eI[0];
        return 1 == eI.length && (AI instanceof qA || AI instanceof tA && 4 & AI.flags) && Math.abs(this.length - AI.length) < 10 ? (AI instanceof tA ? AI = new qA(AI.length, this.height, this.spaceAbove) : AI.height = this.height, this.outdated || (AI.outdated = !1), AI) : xA.of(eI)
      }
      updateHeight(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AI = arguments.length > 3 ? arguments[3] : void 0;
        return AI && AI.from <= LI && AI.more ? this.setMeasuredHeight(AI) : (eI || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, II.heightForLine(this.length - this.collapsed)) + this.breaks * II.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class tA extends xA {
      constructor(II) {
        super(II, 0)
      }
      heightMetrics(II, LI) {
        let eI, AI = II.doc.lineAt(LI).number,
          XI = II.doc.lineAt(LI + this.length).number,
          aI = XI - AI + 1,
          KI = 0;
        if (II.lineWrapping) {
          let LI = Math.min(this.height, II.lineHeight * aI);
          eI = LI / aI, this.length > aI + 1 && (KI = (this.height - LI) / (this.length - aI - 1))
        } else eI = this.height / aI;
        return {
          firstLine: AI,
          lastLine: XI,
          perLine: eI,
          perChar: KI
        }
      }
      blockAt(II, LI, eI, AI) {
        let {
          firstLine: XI,
          lastLine: aI,
          perLine: KI,
          perChar: SI
        } = this.heightMetrics(LI, AI);
        if (LI.lineWrapping) {
          let XI = AI + (II < LI.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (II - eI) / this.height)) * this.length)),
            aI = LI.doc.lineAt(XI),
            fI = KI + aI.length * SI,
            GI = Math.max(eI, II - fI / 2);
          return new iA(aI.from, aI.length, GI, fI, 0)
        } {
          let AI = Math.max(0, Math.min(aI - XI, Math.floor((II - eI) / KI))),
            {
              from: SI,
              length: fI
            } = LI.doc.line(XI + AI);
          return new iA(SI, fI, eI + KI * AI, KI, 0)
        }
      }
      lineAt(II, LI, eI, AI, XI) {
        if (LI == VA.ByHeight) return this.blockAt(II, eI, AI, XI);
        if (LI == VA.ByPosNoHeight) {
          let {
            from: LI,
            to: AI
          } = eI.doc.lineAt(II);
          return new iA(LI, AI - LI, 0, 0, 0)
        }
        let {
          firstLine: aI,
          perLine: KI,
          perChar: SI
        } = this.heightMetrics(eI, XI), fI = eI.doc.lineAt(II), GI = KI + fI.length * SI, uI = fI.number - aI, yI = AI + KI * uI + SI * (fI.from - XI - uI);
        return new iA(fI.from, fI.length, Math.max(AI, Math.min(yI, AI + this.height - GI)), GI, 0)
      }
      forEachLine(II, LI, eI, AI, XI, aI) {
        II = Math.max(II, XI), LI = Math.min(LI, XI + this.length);
        let {
          firstLine: KI,
          perLine: SI,
          perChar: fI
        } = this.heightMetrics(eI, XI);
        for (let GI = II, uI = AI; GI <= LI;) {
          let LI = eI.doc.lineAt(GI);
          if (GI == II) {
            let eI = LI.number - KI;
            uI += SI * eI + fI * (II - XI - eI)
          }
          let AI = SI + fI * LI.length;
          aI(new iA(LI.from, LI.length, uI, AI, 0)), uI += AI, GI = LI.to + 1
        }
      }
      replace(II, LI, eI) {
        let AI = this.length - LI;
        if (AI > 0) {
          let II = eI[eI.length - 1];
          II instanceof tA ? eI[eI.length - 1] = new tA(II.length + AI) : eI.push(null, new tA(AI - 1))
        }
        if (II > 0) {
          let LI = eI[0];
          LI instanceof tA ? eI[0] = new tA(II + LI.length) : eI.unshift(new tA(II - 1), null)
        }
        return xA.of(eI)
      }
      decomposeLeft(II, LI) {
        LI.push(new tA(II - 1), null)
      }
      decomposeRight(II, LI) {
        LI.push(null, new tA(this.length - II - 1))
      }
      updateHeight(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AI = arguments.length > 3 ? arguments[3] : void 0,
          XI = LI + this.length;
        if (AI && AI.from <= LI + this.length && AI.more) {
          let eI = [],
            aI = Math.max(LI, AI.from),
            KI = -1;
          for (AI.from > LI && eI.push(new tA(AI.from - LI - 1).updateHeight(II, LI)); aI <= XI && AI.more;) {
            let LI = II.doc.lineAt(aI).length;
            eI.length && eI.push(null);
            let XI = AI.heights[AI.index++],
              SI = 0;
            XI < 0 && (SI = -XI, XI = AI.heights[AI.index++]), -1 == KI ? KI = XI : Math.abs(XI - KI) >= EA && (KI = -2);
            let fI = new qA(LI, XI, SI);
            fI.outdated = !1, eI.push(fI), aI += LI + 1
          }
          aI <= XI && eI.push(null, new tA(XI - aI).updateHeight(II, aI));
          let SI = xA.of(eI);
          return (KI < 0 || Math.abs(SI.height - this.height) >= EA || Math.abs(KI - this.heightMetrics(II, LI).perLine) >= EA) && (NA = !0), YA(this, SI)
        }
        return (eI || this.outdated) && (this.setHeight(II.heightForGap(LI, LI + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class gA extends xA {
      constructor(II, LI, eI) {
        super(II.length + LI + eI.length, II.height + eI.height, LI | (II.outdated || eI.outdated ? 2 : 0)), this.left = II, this.right = eI, this.size = II.size + eI.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(II, LI, eI, AI) {
        let XI = eI + this.left.height;
        return II < XI ? this.left.blockAt(II, LI, eI, AI) : this.right.blockAt(II, LI, XI, AI + this.left.length + this.break)
      }
      lineAt(II, LI, eI, AI, XI) {
        let aI = AI + this.left.height,
          KI = XI + this.left.length + this.break,
          SI = LI == VA.ByHeight ? II < aI : II < KI,
          fI = SI ? this.left.lineAt(II, LI, eI, AI, XI) : this.right.lineAt(II, LI, eI, aI, KI);
        if (this.break || (SI ? fI.to < KI : fI.from > KI)) return fI;
        let GI = LI == VA.ByPosNoHeight ? VA.ByPosNoHeight : VA.ByPos;
        return SI ? fI.join(this.right.lineAt(KI, GI, eI, aI, KI)) : this.left.lineAt(KI, GI, eI, AI, XI).join(fI)
      }
      forEachLine(II, LI, eI, AI, XI, aI) {
        let KI = AI + this.left.height,
          SI = XI + this.left.length + this.break;
        if (this.break) II < SI && this.left.forEachLine(II, LI, eI, AI, XI, aI), LI >= SI && this.right.forEachLine(II, LI, eI, KI, SI, aI);
        else {
          let fI = this.lineAt(SI, VA.ByPos, eI, AI, XI);
          II < fI.from && this.left.forEachLine(II, fI.from - 1, eI, AI, XI, aI), fI.to >= II && fI.from <= LI && aI(fI), LI > fI.to && this.right.forEachLine(fI.to + 1, LI, eI, KI, SI, aI)
        }
      }
      replace(II, LI, eI) {
        let AI = this.left.length + this.break;
        if (LI < AI) return this.balanced(this.left.replace(II, LI, eI), this.right);
        if (II > this.left.length) return this.balanced(this.left, this.right.replace(II - AI, LI - AI, eI));
        let XI = [];
        II > 0 && this.decomposeLeft(II, XI);
        let aI = XI.length;
        for (let KI of eI) XI.push(KI);
        if (II > 0 && PA(XI, aI - 1), LI < this.length) {
          let II = XI.length;
          this.decomposeRight(LI, XI), PA(XI, II)
        }
        return xA.of(XI)
      }
      decomposeLeft(II, LI) {
        let eI = this.left.length;
        if (II <= eI) return this.left.decomposeLeft(II, LI);
        LI.push(this.left), this.break && (eI++, II >= eI && LI.push(null)), II > eI && this.right.decomposeLeft(II - eI, LI)
      }
      decomposeRight(II, LI) {
        let eI = this.left.length,
          AI = eI + this.break;
        if (II >= AI) return this.right.decomposeRight(II - AI, LI);
        II < eI && this.left.decomposeRight(II, LI), this.break && II < AI && LI.push(null), LI.push(this.right)
      }
      balanced(II, LI) {
        return II.size > 2 * LI.size || LI.size > 2 * II.size ? xA.of(this.break ? [II, null, LI] : [II, LI]) : (this.left = YA(this.left, II), this.right = YA(this.right, LI), this.setHeight(II.height + LI.height), this.outdated = II.outdated || LI.outdated, this.size = II.size + LI.size, this.length = II.length + this.break+LI.length, this)
      }
      updateHeight(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AI = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: XI,
            right: aI
          } = this,
          KI = LI + XI.length + this.break,
          SI = null;
        return AI && AI.from <= LI + XI.length && AI.more ? SI = XI = XI.updateHeight(II, LI, eI, AI) : XI.updateHeight(II, LI, eI), AI && AI.from <= KI + aI.length && AI.more ? SI = aI = aI.updateHeight(II, KI, eI, AI) : aI.updateHeight(II, KI, eI), SI ? this.balanced(XI, aI) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function PA(II, LI) {
      let eI, AI;
      null == II[LI] && (eI = II[LI - 1]) instanceof tA && (AI = II[LI + 1]) instanceof tA && II.splice(LI - 1, 3, new tA(eI.length + 1 + AI.length))
    }
    class bA {
      constructor(II, LI) {
        this.pos = II, this.oracle = LI, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = II
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(II, LI) {
        if (this.lineStart > -1) {
          let II = Math.min(LI, this.lineEnd),
            eI = this.nodes[this.nodes.length - 1];
          eI instanceof qA ? eI.length += II - this.pos : (II > this.pos || !this.isCovered) && this.nodes.push(new qA(II - this.pos, -1, 0)), this.writtenTo = II, LI > II && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = LI
      }
      point(II, LI, eI) {
        if (II < LI || eI.heightRelevant) {
          let AI = eI.widget ? eI.widget.estimatedHeight : 0,
            XI = eI.widget ? eI.widget.lineBreaks : 0;
          AI < 0 && (AI = this.oracle.lineHeight);
          let aI = LI - II;
          eI.block ? this.GAI(new RA(aI, AI, eI)) : (aI || XI || AI >= 5) && this.addLineDeco(AI, XI, aI)
        } else LI > II && this.span(II, LI);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: II,
          to: LI
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = II, this.lineEnd = LI, this.writtenTo < II && ((this.writtenTo < II - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, II - 1)), this.nodes.push(null)), this.pos > II && this.nodes.push(new qA(this.pos - II, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(II, LI) {
        let eI = new tA(LI - II);
        return this.oracle.doc.lineAt(II).to == LI && (eI.flags |= 4), eI
      }
      ensureLine() {
        this.enterLine();
        let II = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (II instanceof qA) return II;
        let LI = new qA(0, -1, 0);
        return this.nodes.push(LI), LI
      }
      GAI(II) {
        this.enterLine();
        let LI = II.deco;
        LI && LI.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(II), this.writtenTo = this.pos = this.pos + II.length, LI && LI.endSide > 0 && (this.covering = II)
      }
      addLineDeco(II, LI, eI) {
        let AI = this.ensureLine();
        AI.length += eI, AI.collapsed += eI, AI.widgetHeight = Math.max(AI.widgetHeight, II), AI.breaks += LI, this.writtenTo = this.pos = this.pos + eI
      }
      finish(II) {
        let LI = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || LI instanceof qA || this.isCovered ? (this.writtenTo < this.pos || null == LI) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new qA(0, -1, 0));
        let eI = II;
        for (let AI of this.nodes) AI instanceof qA && AI.updateHeight(this.oracle, eI), eI += AI ? AI.length : 1;
        return this.nodes
      }
      static build(II, LI, eI, XI) {
        let aI = new bA(eI, II);
        return AI.B.spans(LI, eI, XI, aI, 0), aI.finish(eI)
      }
    }
    class kA {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(II, LI, eI, AI) {
        (II < LI || eI && eI.heightRelevant || AI && AI.heightRelevant) && jI(II, LI, this.changes, 5)
      }
    }

    function oA(II, LI) {
      let eI = II.getBoundingClientRect(),
        AI = II.ownerDocument,
        XI = AI.defaultView || window,
        aI = Math.max(0, eI.left),
        KI = Math.min(XI.innerWidth, eI.right),
        SI = Math.max(0, eI.top),
        fI = Math.min(XI.innerHeight, eI.bottom);
      for (let GI = II.parentNode; GI && GI != AI.body;)
        if (1 == GI.nodeType) {
          let LI = GI,
            eI = window.getComputedStyle(LI);
          if ((LI.scrollHeight > LI.clientHeight || LI.scrollWidth > LI.clientWidth) && "visible" != eI.overflow) {
            let eI = LI.getBoundingClientRect();
            aI = Math.max(aI, eI.left), KI = Math.min(KI, eI.right), SI = Math.max(SI, eI.top), fI = Math.min(GI == II.parentNode ? XI.innerHeight : fI, eI.bottom)
          }
          GI = "absolute" == eI.position || "fixed" == eI.position ? LI.offsetParent : LI.parentNode
        } else {
          if (11 != GI.nodeType) break;
          GI = GI.host
        } return {
        left: aI - eI.left,
        right: Math.max(aI, KI) - eI.left,
        top: SI - (eI.top + LI),
        bottom: Math.max(SI, fI) - (eI.top + LI)
      }
    }

    function IX(II, LI) {
      let eI = II.getBoundingClientRect();
      return {
        left: 0,
        right: eI.right - eI.left,
        top: LI,
        bottom: eI.bottom - (eI.top + LI)
      }
    }
    class LX {
      constructor(II, LI, eI, AI) {
        this.from = II, this.to = LI, this.size = eI, this.displaySize = AI
      }
      static same(II, LI) {
        if (II.length != LI.length) return !1;
        for (let eI = 0; eI < II.length; eI++) {
          let AI = II[eI],
            XI = LI[eI];
          if (AI.from != XI.from || AI.to != XI.to || AI.size != XI.size) return !1
        }
        return !0
      }
      draw(II, LI) {
        return DI.replace({
          widget: new eX(this.displaySize * (LI ? II.scaleY : II.scaleX), LI)
        }).range(this.from, this.to)
      }
    }
    class eX extends lI {
      constructor(II, LI) {
        super(), this.size = II, this.vertical = LI
      }
      eq(II) {
        return II.size == this.size && II.vertical == this.vertical
      }
      toDOM() {
        let II = document.createElement("div");
        return this.vertical ? II.style.height = this.size + "px" : (II.style.width = this.size + "px", II.style.height = "2px", II.style.display = "inline-block"), II
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class AX {
      constructor(II, LI) {
        this.view = II, this.state = LI, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = SX, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = GL.LTR, this.gLI = [], this.mustEnforceCursorAssoc = !1;
        let eI = LI.facet(oL).some((II => "function" != typeof II && "cm-lineWrapping" == II.class));
        this.heightOracle = new jA(eI), this.stateDeco = fX(LI), this.heightMap = xA.empty().applyChanges(this.stateDeco, AI.K.empty, this.heightOracle.setDoc(LI.doc), [new Ge(0, 0, 0, LI.doc.length)]);
        for (let AI = 0; AI < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); AI++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = DI.set(this.lineGaps.map((II => II.draw(this, !1)))), this.scrollParent = II.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let II = [this.viewport],
          {
            main: LI
          } = this.state.selection;
        for (let eI = 0; eI <= 1; eI++) {
          let AI = eI ? LI.head : LI.anchor;
          if (!II.some((II => {
              let {
                from: LI,
                to: eI
              } = II;
              return AI >= LI && AI <= eI
            }))) {
            let {
              from: LI,
              to: eI
            } = this.lineBlockAt(AI);
            II.push(new XX(LI, eI))
          }
        }
        return this.viewports = II.sort(((II, LI) => II.from - LI.from)), this.updateScaler()
      }
      updateScaler() {
        let II = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? SX : new GX(this.heightOracle, this.heightMap, this.viewports), II.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (II => {
          this.viewportLines.push(uX(II, this.scaler))
        }))
      }
      update(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = II.state;
        let eI = this.stateDeco;
        this.stateDeco = fX(this.state);
        let XI = II.changedRanges,
          aI = Ge.extendWithRanges(XI, function(II, LI, eI) {
            let XI = new kA;
            return AI.B.compare(II, LI, eI, XI, 0), XI.changes
          }(eI, this.stateDeco, II ? II.changes : AI.ChangeSet.empty(this.state.doc.length))),
          KI = this.heightMap.height,
          SI = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        ZA(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, II.startState.doc, this.heightOracle.setDoc(this.state.doc), aI), (this.heightMap.height != KI || NA) && (II.flags |= 2), SI ? (this.scrollAnchorPos = II.changes.mapPos(SI.from, -1), this.scrollAnchorHeight = SI.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = KI);
        let fI = aI.length ? this.mapViewport(this.viewport, II.changes) : this.viewport;
        (LI && (LI.range.head < fI.from || LI.range.head > fI.to) || !this.viewportIsAppropriate(fI)) && (fI = this.getViewport(0, LI));
        let GI = fI.from != this.viewport.from || fI.to != this.viewport.to;
        this.viewport = fI, II.flags |= this.updateForViewport(), (GI || !II.changes.empty || 2 & II.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, II.changes))), II.flags |= this.computeVisibleRanges(II.changes), LI && (this.scrollTarget = LI), !this.mustEnforceCursorAssoc && (II.selectionSet || II.focusChanged) && II.view.lineWrapping && II.state.selection.main.empty && II.state.selection.main.assoc && !II.state.facet(VL) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: II
        } = this, LI = II.contentDOM, eI = window.getComputedStyle(LI), XI = this.heightOracle, aI = eI.whiteSpace;
        this.defaultTextDirection = "rtl" == eI.direction ? GL.RTL : GL.LTR;
        let KI = this.heightOracle.mustRefreshForWrapping(aI) || "refresh" === this.mustMeasureContent,
          SI = LI.getBoundingClientRect(),
          fI = KI || this.mustMeasureContent || this.contentDOMHeight != SI.height;
        this.contentDOMHeight = SI.height, this.mustMeasureContent = !1;
        let GI = 0,
          uI = 0;
        if (SI.width && SI.height) {
          let {
            scaleX: II,
            scaleY: eI
          } = bI(LI, SI);
          (II > .005 && Math.abs(this.scaleX - II) > .005 || eI > .005 && Math.abs(this.scaleY - eI) > .005) && (this.scaleX = II, this.scaleY = eI, GI |= 16, KI = fI = !0)
        }
        let yI = (parseInt(eI.paddingTop) || 0) * this.scaleY,
          TI = (parseInt(eI.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == yI && this.paddingBottom == TI || (this.paddingTop = yI, this.paddingBottom = TI, GI |= 18), this.editorWidth != II.scrollDOM.clientWidth && (XI.lineWrapping && (fI = !0), this.editorWidth = II.scrollDOM.clientWidth, GI |= 16);
        let HI = kI(this.view.contentDOM, !1).y;
        HI != this.scrollParent && (this.scrollParent = HI, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let vI = this.getScrollOffset();
        this.scrollOffset != vI && (this.scrollAnchorHeight = -1, this.scrollOffset = vI), this.scrolledToBottom = aL(this.scrollParent || II.win);
        let cI = (this.printing ? IX : oA)(LI, this.paddingTop),
          JI = cI.top - this.pixelViewport.top,
          BI = cI.bottom - this.pixelViewport.bottom;
        this.pixelViewport = cI;
        let hI = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (hI != this.inView && (this.inView = hI, hI && (fI = !0)), !this.inView && !this.scrollTarget && ! function(II) {
            let LI = II.getBoundingClientRect(),
              eI = II.ownerDocument.defaultView || window;
            return LI.left < eI.innerWidth && LI.right > 0 && LI.top < eI.innerHeight && LI.bottom > 0
          }(II.dom)) return 0;
        let pI = SI.width;
        if (this.contentDOMWidth == pI && this.editorHeight == II.scrollDOM.clientHeight || (this.contentDOMWidth = SI.width, this.editorHeight = II.scrollDOM.clientHeight, GI |= 16), fI) {
          let LI = II.docView.measureVisibleLineHeights(this.viewport);
          if (XI.mustRefreshForHeights(LI) && (KI = !0), KI || XI.lineWrapping && Math.abs(pI - this.contentDOMWidth) > XI.charWidth) {
            let {
              lineHeight: eI,
              charWidth: AI,
              textHeight: SI
            } = II.docView.measureTextSize();
            KI = eI > 0 && XI.refresh(aI, eI, AI, SI, Math.max(5, pI / AI), LI), KI && (II.docView.minWidth = 0, GI |= 16)
          }
          JI > 0 && BI > 0 ? uI = Math.max(JI, BI) : JI < 0 && BI < 0 && (uI = Math.min(JI, BI)), ZA();
          for (let eI of this.viewports) {
            let aI = eI.from == this.viewport.from ? LI : II.docView.measureVisibleLineHeights(eI);
            this.heightMap = (KI ? xA.empty().applyChanges(this.stateDeco, AI.K.empty, this.heightOracle, [new Ge(0, 0, 0, II.state.doc.length)]) : this.heightMap).updateHeight(XI, 0, KI, new QA(eI.from, aI))
          }
          NA && (GI |= 2)
        }
        let zI = !this.viewportIsAppropriate(this.viewport, uI) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return zI && (2 & GI && (GI |= this.updateScaler()), this.viewport = this.getViewport(uI, this.scrollTarget), GI |= this.updateForViewport()), (2 & GI || zI) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(KI ? [] : this.lineGaps, II)), GI |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, II.docView.enforceCursorAssoc()), GI
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(II, LI) {
        let eI = .5 - Math.max(-.5, Math.min(.5, II / 1e3 / 2)),
          AI = this.heightMap,
          XI = this.heightOracle,
          {
            visibleTop: aI,
            visibleBottom: KI
          } = this,
          SI = new XX(AI.lineAt(aI - 1e3 * eI, VA.ByHeight, XI, 0, 0).from, AI.lineAt(KI + 1e3 * (1 - eI), VA.ByHeight, XI, 0, 0).to);
        if (LI) {
          let {
            head: II
          } = LI.range;
          if (II < SI.from || II > SI.to) {
            let eI, aI = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              KI = AI.lineAt(II, VA.ByPos, XI, 0, 0);
            eI = "center" == LI.y ? (KI.top + KI.bottom) / 2 - aI / 2 : "start" == LI.y || "nearest" == LI.y && II < SI.from ? KI.top : KI.bottom - aI, SI = new XX(AI.lineAt(eI - 500, VA.ByHeight, XI, 0, 0).from, AI.lineAt(eI + aI + 500, VA.ByHeight, XI, 0, 0).to)
          }
        }
        return SI
      }
      mapViewport(II, LI) {
        let eI = LI.mapPos(II.from, -1),
          AI = LI.mapPos(II.to, 1);
        return new XX(this.heightMap.lineAt(eI, VA.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(AI, VA.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(II) {
        let {
          from: LI,
          to: eI
        } = II, AI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: XI
        } = this.heightMap.lineAt(LI, VA.ByPos, this.heightOracle, 0, 0), {
          bottom: aI
        } = this.heightMap.lineAt(eI, VA.ByPos, this.heightOracle, 0, 0), {
          visibleTop: KI,
          visibleBottom: SI
        } = this;
        return (0 == LI || XI <= KI - Math.max(10, Math.min(-AI, 250))) && (eI == this.state.doc.length || aI >= SI + Math.max(10, Math.min(AI, 250))) && XI > KI - 2e3 && aI < SI + 2e3
      }
      mapLineGaps(II, LI) {
        if (!II.length || LI.empty) return II;
        let eI = [];
        for (let AI of II) LI.touchesRange(AI.from, AI.to) || eI.push(new LX(LI.mapPos(AI.from), LI.mapPos(AI.to), AI.size, AI.displaySize));
        return eI
      }
      ensureLineGaps(II, LI) {
        let eI = this.heightOracle.lineWrapping,
          XI = eI ? 1e4 : 2e3,
          aI = XI >> 1,
          KI = XI << 1;
        if (this.defaultTextDirection != GL.LTR && !eI) return [];
        let SI = [],
          fI = (XI, KI, GI, uI) => {
            if (KI - XI < aI) return;
            let yI = this.state.selection.main,
              TI = [yI.from];
            yI.empty || TI.push(yI.to);
            for (let II of TI)
              if (II > XI && II < KI) return fI(XI, II - 10, GI, uI), void fI(II + 10, KI, GI, uI);
            let HI = function(II, LI) {
              for (let eI of II)
                if (LI(eI)) return eI;
              return
            }(II, (II => II.from >= GI.from && II.to <= GI.to && Math.abs(II.from - XI) < aI && Math.abs(II.to - KI) < aI && !TI.some((LI => II.from < LI && II.to > LI))));
            if (!HI) {
              if (KI < GI.to && LI && eI && LI.gLI.some((II => II.from <= KI && II.to >= KI))) {
                let II = LI.moveToLineBoundary(AI.m.cursor(KI), !1, !0).head;
                II > XI && (KI = II)
              }
              let II = this.gapSize(GI, XI, KI, uI);
              HI = new LX(XI, KI, II, eI || II < 2e6 ? II : 2e6)
            }
            SI.push(HI)
          },
          GI = LI => {
            if (LI.length < KI || LI.type != nI.Text) return;
            let aI = function(II, LI, eI) {
              let XI = [],
                aI = II,
                KI = 0;
              AI.B.spans(eI, II, LI, {
                span() {},
                point(II, LI) {
                  II > aI && (XI.push({
                    from: aI,
                    to: II
                  }), KI += II - aI), aI = LI
                }
              }, 20), aI < LI && (XI.push({
                from: aI,
                to: LI
              }), KI += LI - aI);
              return {
                total: KI,
                cT: XI
              }
            }(LI.from, LI.to, this.stateDeco);
            if (aI.total < KI) return;
            let SI, GI, uI = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (eI) {
              let II, eI, AI = XI / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != uI) {
                let XI = KX(aI, uI),
                  KI = ((this.visibleBottom - this.visibleTop) / 2 + AI) / LI.height;
                II = XI - KI, eI = XI + KI
              } else II = (this.visibleTop - LI.top - AI) / LI.height, eI = (this.visibleBottom - LI.top + AI) / LI.height;
              SI = aX(aI, II), GI = aX(aI, eI)
            } else {
              let eI = aI.total * this.heightOracle.charWidth,
                AI = XI * this.heightOracle.charWidth,
                KI = 0;
              if (eI > 2e6)
                for (let XI of II) XI.from >= LI.from && XI.from < LI.to && XI.size != XI.displaySize && XI.from * this.heightOracle.charWidth + KI < this.pixelViewport.left && (KI = XI.size - XI.displaySize);
              let fI, yI, TI = this.pixelViewport.left + KI,
                HI = this.pixelViewport.right + KI;
              if (null != uI) {
                let II = KX(aI, uI),
                  LI = ((HI - TI) / 2 + AI) / eI;
                fI = II - LI, yI = II + LI
              } else fI = (TI - AI) / eI, yI = (HI + AI) / eI;
              SI = aX(aI, fI), GI = aX(aI, yI)
            }
            SI > LI.from && fI(LI.from, SI, LI, aI), GI < LI.to && fI(GI, LI.to, LI, aI)
          };
        for (let AI of this.viewportLines) Array.isArray(AI.type) ? AI.type.forEach(GI) : GI(AI);
        return SI
      }
      gapSize(II, LI, eI, AI) {
        let XI = KX(AI, eI) - KX(AI, LI);
        return this.heightOracle.lineWrapping ? II.height * XI : AI.total * this.heightOracle.charWidth * XI
      }
      updateLineGaps(II) {
        LX.same(II, this.lineGaps) || (this.lineGaps = II, this.lineGapDeco = DI.set(II.map((II => II.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(II) {
        let LI = this.stateDeco;
        this.lineGaps.length && (LI = LI.concat(this.lineGapDeco));
        let eI = [];
        AI.B.spans(LI, this.viewport.from, this.viewport.to, {
          span(II, LI) {
            eI.push({
              from: II,
              to: LI
            })
          },
          point() {}
        }, 20);
        let XI = 0;
        if (eI.length != this.gLI.length) XI = 12;
        else
          for (let AI = 0; AI < eI.length && !(8 & XI); AI++) {
            let LI = this.gLI[AI],
              aI = eI[AI];
            LI.from == aI.from && LI.to == aI.to || (XI |= 4, II && II.mapPos(LI.from, -1) == aI.from && II.mapPos(LI.to, 1) == aI.to || (XI |= 8))
          }
        return this.gLI = eI, XI
      }
      lineBlockAt(II) {
        return II >= this.viewport.from && II <= this.viewport.to && this.viewportLines.find((LI => LI.from <= II && LI.to >= II)) || uX(this.heightMap.lineAt(II, VA.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(II) {
        return II >= this.viewportLines[0].top && II <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((LI => LI.top <= II && LI.bottom >= II)) || uX(this.heightMap.lineAt(this.scaler.fromDOM(II), VA.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(II) {
        let LI = this.lineBlockAtHeight(II + 8);
        return LI.from >= this.viewport.from || this.viewportLines[0].top - II > 200 ? LI : this.viewportLines[0]
      }
      elementAtHeight(II) {
        return uX(this.heightMap.blockAt(this.scaler.fromDOM(II), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class XX {
      constructor(II, LI) {
        this.from = II, this.to = LI
      }
    }

    function aX(II, LI) {
      let {
        total: eI,
        cT: AI
      } = II;
      if (LI <= 0) return AI[0].from;
      if (LI >= 1) return AI[AI.length - 1].to;
      let XI = Math.floor(eI * LI);
      for (let aI = 0;; aI++) {
        let {
          from: II,
          to: LI
        } = AI[aI], eI = LI - II;
        if (XI <= eI) return II + XI;
        XI -= eI
      }
    }

    function KX(II, LI) {
      let eI = 0;
      for (let {
          from: AI,
          to: XI
        }
        of II.cT) {
        if (LI <= XI) {
          eI += LI - AI;
          break
        }
        eI += XI - AI
      }
      return eI / II.total
    }
    const SX = {
      toDOM: II => II,
      fromDOM: II => II,
      scale: 1,
      eq(II) {
        return II == this
      }
    };

    function fX(II) {
      let LI = II.facet(Ie).filter((II => "function" != typeof II)),
        eI = II.facet(ee).filter((II => "function" != typeof II));
      return eI.length && LI.push(AI.B.join(eI)), LI
    }
    class GX {
      constructor(II, LI, eI) {
        let AI = 0,
          XI = 0,
          aI = 0;
        this.viewports = eI.map((eI => {
          let {
            from: XI,
            to: aI
          } = eI, KI = LI.lineAt(XI, VA.ByPos, II, 0, 0).top, SI = LI.lineAt(aI, VA.ByPos, II, 0, 0).bottom;
          return AI += SI - KI, {
            from: XI,
            to: aI,
            top: KI,
            bottom: SI,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - AI) / (LI.height - AI);
        for (let KI of this.viewports) KI.domTop = aI + (KI.top - XI) * this.scale, aI = KI.domBottom = KI.domTop + (KI.bottom - KI.top), XI = KI.bottom
      }
      toDOM(II) {
        for (let LI = 0, eI = 0, AI = 0;; LI++) {
          let XI = LI < this.viewports.length ? this.viewports[LI] : null;
          if (!XI || II < XI.top) return AI + (II - eI) * this.scale;
          if (II <= XI.bottom) return XI.domTop + (II - XI.top);
          eI = XI.bottom, AI = XI.domBottom
        }
      }
      fromDOM(II) {
        for (let LI = 0, eI = 0, AI = 0;; LI++) {
          let XI = LI < this.viewports.length ? this.viewports[LI] : null;
          if (!XI || II < XI.domTop) return eI + (II - AI) / this.scale;
          if (II <= XI.domBottom) return XI.top + (II - XI.domTop);
          eI = XI.bottom, AI = XI.domBottom
        }
      }
      eq(II) {
        return II instanceof GX && (this.scale == II.scale && this.viewports.length == II.viewports.length && this.viewports.every(((LI, eI) => LI.from == II.viewports[eI].from && LI.to == II.viewports[eI].to)))
      }
    }

    function uX(II, LI) {
      if (1 == LI.scale) return II;
      let eI = LI.toDOM(II.top),
        AI = LI.toDOM(II.bottom);
      return new iA(II.from, II.length, eI, AI - eI, Array.isArray(II._content) ? II._content.map((II => uX(II, LI))) : II._content)
    }
    const yX = AI.t.define({
        combine: II => II.join(" ")
      }),
      TX = AI.t.define({
        combine: II => II.indexOf(!0) > -1
      }),
      HX = XI.e.newName(),
      vX = XI.e.newName(),
      cX = XI.e.newName(),
      JX = {
        "&light": "." + vX,
        "&dark": "." + cX
      };

    function BX(II, LI, eI) {
      return new XI.e(LI, {
        finish: LI => /&/.test(LI) ? LI.replace(/&\w*/, (LI => {
          if ("&" == LI) return II;
          if (!eI || !eI[LI]) throw new RangeError(`Unsupported selector: ${LI}`);
          return eI[LI]
        })) : II + " " + LI
      })
    }
    const hX = BX("." + HX, {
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
      }, JX),
      pX = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      zX = wI.ie && wI.ie_version <= 11;
    class dX {
      constructor(II) {
        this.view = II, this.active = !1, this.editContext = null, this.selectionRange = new oI, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = II.contentDOM, this.observer = new MutationObserver((LI => {
          for (let II of LI) this.queue.push(II);
          (wI.ie && wI.ie_version <= 11 || wI.ios && II.composing) && LI.some((II => "childList" == II.type && II.removedNodes.length || "characterData" == II.type && II.oldValue.length > II.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !wI.android || !1 === II.constructor.EDIT_CONTEXT || wI.chrome && wI.chrome_version < 126 || (this.editContext = new mX(II), II.state.facet(qL) && (II.contentDOM.editContext = this.editContext.editContext)), zX && (this.onCharData = II => {
          this.queue.push({
            target: II.target,
            type: "characterData",
            oldValue: II.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.Xp = this.Xp.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var II;
          (null === (II = this.view.docView) || void 0 === II ? void 0 : II.lastUpdate) < Date.now() - 75 && this.Xp()
        })), this.resizeScroll.observe(II.scrollDOM)), this.addWindowListeners(this.win = II.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((II => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), II.length > 0 && II[II.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((II => {
          II.length > 0 && II[II.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(II) {
        this.view.inputState.runHandlers("scroll", II), this.intersecting && this.view.measure()
      }
      onScroll(II) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(II)
      }
      Xp() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(II) {
        ("change" != II.type && II.type || II.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(II) {
        if (this.gapIntersection && (II.length != this.gaps.length || this.gaps.some(((LI, eI) => LI != II[eI])))) {
          this.gapIntersection.disconnect();
          for (let LI of II) this.gapIntersection.observe(LI);
          this.gaps = II
        }
      }
      onSelectionChange(II) {
        let LI = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: eI
        } = this, AI = this.selectionRange;
        if (eI.state.facet(qL) ? eI.root.activeElement != this.dom : !EI(this.dom, AI)) return;
        let XI = AI.anchorNode && eI.docView.tile.nearest(AI.anchorNode);
        XI && XI.isWidget() && XI.widget.ignoreEvent(II) ? LI || (this.selectionChanged = !1) : (wI.ie && wI.ie_version <= 11 || wI.android && wI.chrome) && !eI.state.selection.main.empty && AI.focusNode && YI(AI.focusNode, AI.focusOffset, AI.anchorNode, AI.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: II
        } = this, LI = iI(II.root);
        if (!LI) return !1;
        let eI = wI.safari && 11 == II.root.nodeType && II.root.activeElement == this.dom && function(II, LI) {
          if (LI.getComposedRanges) {
            let eI = LI.getComposedRanges(II.root)[0];
            if (eI) return wX(II, eI)
          }
          let eI = null;

          function AI(II) {
            II.preventDefault(), II.stopImmediatePropagation(), eI = II.getTargetRanges()[0]
          }
          return II.contentDOM.addEventListener("beforeinput", AI, !0), II.dom.ownerDocument.execCommand("indent"), II.contentDOM.removeEventListener("beforeinput", AI, !0), eI ? wX(II, eI) : null
        }(this.view, LI) || LI;
        if (!eI || this.selectionRange.eq(eI)) return !1;
        let AI = EI(this.dom, eI);
        return AI && !this.selectionChanged && II.inputState.lastFocusTime > Date.now() - 200 && II.inputState.lastTouchTime < Date.now() - 300 && function(II, LI) {
          let eI = LI.focusNode,
            AI = LI.focusOffset;
          if (!eI || LI.anchorNode != eI || LI.anchorOffset != AI) return !1;
          for (AI = Math.min(AI, tI(eI));;)
            if (AI) {
              if (1 != eI.nodeType) return !1;
              let II = eI.childNodes[AI - 1];
              "false" == II.contentEditable ? AI-- : (eI = II, AI = tI(eI))
            } else {
              if (eI == II) return !0;
              AI = rI(eI), eI = eI.parentNode
            }
        }(this.dom, eI) ? (this.view.inputState.lastFocusTime = 0, II.docView.updateSelection(), !1) : (this.selectionRange.setRange(eI), AI && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(II, LI) {
        this.selectionRange.set(II.node, II.offset, LI.node, LI.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let II = 0,
          LI = null;
        for (let eI = this.dom; eI;)
          if (1 == eI.nodeType) !LI && II < this.scrollTargets.length && this.scrollTargets[II] == eI ? II++ : LI || (LI = this.scrollTargets.slice(0, II)), LI && LI.push(eI), eI = eI.assignedSlot || eI.parentNode;
          else {
            if (11 != eI.nodeType) break;
            eI = eI.host
          } if (II < this.scrollTargets.length && !LI && (LI = this.scrollTargets.slice(0, II)), LI) {
          for (let II of this.scrollTargets) II.removeEventListener("scroll", this.onScroll);
          for (let II of this.scrollTargets = LI) II.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(II) {
        if (!this.active) return II();
        try {
          return this.stop(), II()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, pX), zX && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), zX && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(II, LI) {
        var eI;
        if (!this.delayedAndroidKey) {
          let II = () => {
            let II = this.delayedAndroidKey;
            if (II) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = II.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && II.force && XL(this.dom, II.key, II.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(II)
        }
        this.delayedAndroidKey && "Enter" != II || (this.delayedAndroidKey = {
          key: II,
          keyCode: LI,
          force: this.lastChange < Date.now() - 50 || !!(null === (eI = this.delayedAndroidKey) || void 0 === eI ? void 0 : eI.force)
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
        for (let II of this.observer.takeRecords()) this.queue.push(II);
        return this.queue
      }
      processRecords() {
        let II = this.pendingRecords();
        II.length && (this.queue = []);
        let LI = -1,
          eI = -1,
          AI = !1;
        for (let XI of II) {
          let II = this.readMutation(XI);
          II && (II.typeOver && (AI = !0), -1 == LI ? ({
            from: LI,
            to: eI
          } = II) : (LI = Math.min(II.from, LI), eI = Math.max(II.to, eI)))
        }
        return {
          from: LI,
          to: eI,
          typeOver: AI
        }
      }
      readChange() {
        let {
          from: II,
          to: LI,
          typeOver: eI
        } = this.processRecords(), AI = this.selectionChanged && EI(this.dom, this.selectionRange);
        if (II < 0 && !AI) return null;
        II > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let XI = new eA(this.view, II, LI, eI);
        return this.view.docView.domChanged = {
          newSel: XI.newSel ? XI.newSel.main : null
        }, XI
      }
      flush() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        II && this.readSelectionRange();
        let LI = this.readChange();
        if (!LI) return this.view.requestMeasure(), !1;
        let eI = this.view.state,
          AI = XA(this.view, LI);
        return this.view.state == eI && (LI.domChanged || LI.newSel && !SA(this.view.state.selection, LI.newSel.main)) && this.view.update([]), AI
      }
      readMutation(II) {
        let LI = this.view.docView.tile.nearest(II.target);
        if (!LI || LI.isWidget()) return null;
        if (LI.markDirty("attributes" == II.type), "childList" == II.type) {
          let eI = CX(LI, II.previousSibling || II.target.previousSibling, -1),
            AI = CX(LI, II.nextSibling || II.target.nextSibling, 1);
          return {
            from: eI ? LI.posAfter(eI) : LI.posAtStart,
            to: AI ? LI.posBefore(AI) : LI.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == II.type ? {
          from: LI.posAtStart,
          to: LI.posAtEnd,
          typeOver: II.target.nodeValue == II.oldValue
        } : null
      }
      setWindow(II) {
        II != this.win && (this.removeWindowListeners(this.win), this.win = II, this.addWindowListeners(this.win))
      }
      addWindowListeners(II) {
        II.addEventListener("resize", this.Xp), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : II.addEventListener("beforeprint", this.onPrint), II.addEventListener("scroll", this.onScroll), II.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(II) {
        II.removeEventListener("scroll", this.onScroll), II.removeEventListener("resize", this.Xp), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : II.removeEventListener("beforeprint", this.onPrint), II.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(II) {
        this.editContext && (this.editContext.update(II), II.startState.facet(qL) != II.state.facet(qL) && (II.view.contentDOM.editContext = II.state.facet(qL) ? this.editContext.editContext : null))
      }
      destroy() {
        var II, LI, eI;
        this.stop(), null === (II = this.intersection) || void 0 === II || II.disconnect(), null === (LI = this.gapIntersection) || void 0 === LI || LI.disconnect(), null === (eI = this.resizeScroll) || void 0 === eI || eI.disconnect();
        for (let AI of this.scrollTargets) AI.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function CX(II, LI, eI) {
      for (; LI;) {
        let AI = Te.get(LI);
        if (AI && AI.parent == II) return AI;
        let XI = LI.parentNode;
        LI = XI != II.dom ? XI : eI > 0 ? LI.nextSibling : LI.previousSibling
      }
      return null
    }

    function wX(II, LI) {
      let eI = LI.startContainer,
        AI = LI.startOffset,
        XI = LI.endContainer,
        aI = LI.endOffset,
        KI = II.docView.domAtPos(II.state.selection.main.anchor, 1);
      return YI(KI.node, KI.offset, XI, aI) && ([eI, AI, XI, aI] = [XI, aI, eI, AI]), {
        anchorNode: eI,
        anchorOffset: AI,
        focusNode: XI,
        focusOffset: aI
      }
    }
    class mX {
      constructor(II) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(II.state);
        let LI = this.editContext = new window.EditContext({
          text: II.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, II.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(II.state.selection.main.head)
        });
        this.handlers.textupdate = eI => {
          let XI = II.state.selection.main,
            {
              anchor: aI,
              head: KI
            } = XI,
            SI = this.toEditorPos(eI.updateRangeStart),
            fI = this.toEditorPos(eI.updateRangeEnd);
          II.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: eI.updateRangeStart,
            editorBase: SI,
            drifted: !1
          });
          let GI = fI - SI > eI.text.length;
          SI == this.from && aI < this.from ? SI = aI : fI == this.to && aI > this.to && (fI = aI);
          let uI = KA(II.state.sliceDoc(SI, fI), eI.text, (GI ? XI.from : XI.to) - SI, GI ? "end" : null);
          if (!uI) {
            let LI = AI.m.single(this.toEditorPos(eI.selectionStart), this.toEditorPos(eI.selectionEnd));
            return void(SA(LI, XI) || II.dispatch({
              selection: LI,
              userEvent: "select"
            }))
          }
          let yI = {
            from: uI.from + SI,
            to: uI.toA + SI,
            insert: AI.K.of(eI.text.slice(uI.from, uI.toB).split("\n"))
          };
          if ((wI.mac || wI.android) && yI.from == KI - 1 && /^\. ?$/.test(eI.text) && "off" == II.contentDOM.getAttribute("autocorrect") && (yI = {
              from: SI,
              to: fI,
              insert: AI.K.of([eI.text.replace(".", " ")])
            }), this.pendingContextChange = yI, !II.state.readOnly) {
            let LI = this.to - this.from + (yI.to - yI.from + yI.insert.length);
            aA(II, yI, AI.m.single(this.toEditorPos(eI.selectionStart, LI), this.toEditorPos(eI.selectionEnd, LI)))
          }
          this.pendingContextChange && (this.revertPending(II.state), this.setSelection(II.state)), yI.from < yI.to && !yI.insert.length && II.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(LI.text.slice(Math.max(0, eI.updateRangeStart - 1), Math.min(LI.text.length, eI.updateRangeStart + 1))) && this.handlers.compositionend(eI)
        }, this.handlers.characterboundsupdate = eI => {
          let AI = [],
            XI = null;
          for (let LI = this.toEditorPos(eI.rangeStart), aI = this.toEditorPos(eI.rangeEnd); LI < aI; LI++) {
            let eI = II.coordsForChar(LI);
            XI = eI && new DOMRect(eI.left, eI.top, eI.right - eI.left, eI.bottom - eI.top) || XI || new DOMRect, AI.push(XI)
          }
          LI.updateCharacterBounds(eI.rangeStart, AI)
        }, this.handlers.textformatupdate = LI => {
          let eI = [];
          for (let II of LI.getTextFormats()) {
            let LI = II.underlineStyle,
              AI = II.underlineThickness;
            if (!/none/i.test(LI) && !/none/i.test(AI)) {
              let XI = this.toEditorPos(II.rangeStart),
                aI = this.toEditorPos(II.rangeEnd);
              if (XI < aI) {
                let II = `text-decoration: underline ${/^[a-z]/.test(LI)?LI+" ":"Dashed"==LI?"dashed ":"Squiggle"==LI?"wavy ":""}${/thin/i.test(AI)?1:2}px`;
                eI.push(DI.mark({
                  attributes: {
                    style: II
                  }
                }).range(XI, aI))
              }
            }
          }
          II.dispatch({
            effects: rL.of(DI.set(eI))
          })
        }, this.handlers.compositionstart = () => {
          II.inputState.composing < 0 && (II.inputState.composing = 0, II.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (II.inputState.composing = -1, II.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: LI
            } = this.composing;
            this.composing = null, LI && this.reset(II.state)
          }
        };
        for (let eI in this.handlers) LI.addEventListener(eI, this.handlers[eI]);
        this.measureReq = {
          read: II => {
            this.editContext.updateControlBounds(II.contentDOM.getBoundingClientRect());
            let LI = iI(II.root);
            LI && LI.rangeCount && this.editContext.updateSelectionBounds(LI.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(II) {
        let LI = 0,
          eI = !1,
          AI = this.pendingContextChange;
        return II.changes.iterChanges(((XI, aI, KI, SI, fI) => {
          if (eI) return;
          let GI = fI.length - (aI - XI);
          if (AI && aI >= AI.to) {
            if (AI.from == XI && AI.to == aI && AI.insert.eq(fI)) return AI = this.pendingContextChange = null, LI += GI, void(this.to += GI);
            AI = null, this.revertPending(II.state)
          }
          if (XI += LI, (aI += LI) <= this.from) this.from += GI, this.to += GI;
          else if (XI < this.to) {
            if (XI < this.from || aI > this.to || this.to - this.from + fI.length > 3e4) return void(eI = !0);
            this.editContext.updateText(this.toContextPos(XI), this.toContextPos(aI), fI.toString()), this.to += GI
          }
          LI += GI
        })), AI && !eI && this.revertPending(II.state), !eI
      }
      update(II) {
        let LI = this.pendingContextChange,
          eI = II.startState.selection.main;
        this.composing && (this.composing.drifted || !II.changes.touchesRange(eI.from, eI.to) && II.transactions.some((II => !II.isUserEvent("input.type") && II.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = II.changes.mapPos(this.composing.editorBase)) : this.applyEdits(II) && this.rangeIsValid(II.state) ? (II.docChanged || II.selectionSet || LI) && this.setSelection(II.state) : (this.pendingContextChange = null, this.reset(II.state)), (II.geometryChanged || II.docChanged || II.selectionSet) && II.view.requestMeasure(this.measureReq)
      }
      resetRange(II) {
        let {
          head: LI
        } = II.selection.main;
        this.from = Math.max(0, LI - 1e4), this.to = Math.min(II.doc.length, LI + 1e4)
      }
      reset(II) {
        this.resetRange(II), this.editContext.updateText(0, this.editContext.text.length, II.doc.sliceString(this.from, this.to)), this.setSelection(II)
      }
      revertPending(II) {
        let LI = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(LI.from), this.toContextPos(LI.from + LI.insert.length), II.doc.sliceString(LI.from, LI.to))
      }
      setSelection(II) {
        let {
          main: LI
        } = II.selection, eI = this.toContextPos(Math.max(this.from, Math.min(this.to, LI.anchor))), AI = this.toContextPos(LI.head);
        this.editContext.selectionStart == eI && this.editContext.selectionEnd == AI || this.editContext.updateSelection(eI, AI)
      }
      rangeIsValid(II) {
        let {
          head: LI
        } = II.selection.main;
        return !(this.from > 0 && LI - this.from < 500 || this.to < II.doc.length && this.to - LI < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        II = Math.min(II, LI);
        let eI = this.composing;
        return eI && eI.drifted ? eI.editorBase + (II - eI.contextBase) : II + this.from
      }
      toContextPos(II) {
        let LI = this.composing;
        return LI && LI.drifted ? LI.contextBase + (II - LI.editorBase) : II - this.from
      }
      destroy() {
        for (let II in this.handlers) this.editContext.removeEventListener(II, this.handlers[II])
      }
    }
    class UX {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get gLI() {
        return this.viewState.gLI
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
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var LI;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), II.parent && II.parent.appendChild(this.dom);
        let {
          dispatch: eI
        } = II;
        this.dispatchTransactions = II.dispatchTransactions || eI && (II => II.forEach((II => eI(II, this)))) || (II => this.update(II)), this.dispatch = this.dispatch.bind(this), this._root = II.root || function(II) {
          for (; II;) {
            if (II && (9 == II.nodeType || 11 == II.nodeType && II.host)) return II;
            II = II.assignedSlot || II.parentNode
          }
          return null
        }(II.parent) || document, this.viewState = new AX(this, II.state || AI.p.create(II)), II.scrollTo && II.scrollTo.is(YL) && (this.viewState.scrollTarget = II.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(gL).map((II => new bL(II)));
        for (let AI of this.plugins) AI.update(this);
        this.observer = new dX(this), this.inputState = new fA(this), this.inputState.ensureHandlers(this.plugins), this.docView = new Ze(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (LI = document.fonts) || void 0 === LI ? void 0 : LI.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        let XI = 1 == LI.length && LI[0] instanceof AI.L ? LI : 1 == LI.length && Array.isArray(LI[0]) ? LI[0] : [this.state.update(...LI)];
        this.dispatchTransactions(XI, this)
      }
      update(II) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let LI, eI = !1,
          XI = !1,
          aI = this.state;
        for (let AI of II) {
          if (AI.startState != aI) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          aI = AI.state
        }
        if (this.destroyed) return void(this.viewState.state = aI);
        let KI = this.hasFocus,
          SI = 0,
          fI = null;
        II.some((II => II.annotation(lA))) ? (this.inputState.notifiedFocused = KI, SI = 1) : KI != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = KI, fI = nA(aI, KI), fI || (SI = 1));
        let GI = this.observer.delayedAndroidKey,
          uI = null;
        if (GI ? (this.observer.clearDelayedAndroidKey(), uI = this.observer.readChange(), (uI && !this.state.doc.eq(aI.doc) || !this.state.selection.eq(aI.selection)) && (uI = null)) : this.observer.clear(), aI.facet(AI.p.phrases) != this.state.facet(AI.p.phrases)) return this.setState(aI);
        LI = ue.create(this, aI, II), LI.flags |= SI;
        let yI = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let LI of II) {
            if (yI && (yI = yI.map(LI.changes)), LI.scrollIntoView) {
              let {
                main: II
              } = LI.state.selection, {
                x: eI,
                y: XI
              } = this.state.facet(UX.cursorScrollMargin);
              yI = new xL(II.empty ? II : AI.m.cursor(II.head, II.head > II.anchor ? -1 : 1), "nearest", "nearest", XI, eI)
            }
            for (let II of LI.effects) II.is(YL) && (yI = II.value.clip(this.state))
          }
          this.viewState.update(LI, yI), this.bidiCache = FX.update(this.bidiCache, LI.changes), LI.empty || (this.updatePlugins(LI), this.inputState.update(LI)), eI = this.docView.update(LI), this.state.facet(fe) != this.styleModules && this.mountStyles(), XI = this.updateAttrs(), this.showAnnouncements(II), this.docView.updateSelection(eI, II.some((II => II.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (LI.startState.facet(yX) != LI.state.facet(yX) && (this.viewState.mustMeasureContent = !0), (eI || XI || yI || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), eI && this.docViewUpdate(), !LI.empty)
          for (let AI of this.state.facet(ML)) try {
            AI(LI)
          } catch (TI) {
            RL(this.state, TI, "update listener")
          }(fI || uI) && Promise.resolve().then((() => {
            fI && this.state == fI.startState && this.dispatch(fI), uI && !XA(this, uI) && GI.force && XL(this.contentDOM, GI.key, GI.keyCode)
          }))
      }
      setState(II) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = II);
        this.updateState = 2;
        let LI = this.hasFocus;
        try {
          for (let II of this.plugins) II.destroy(this);
          this.viewState = new AX(this, II), this.plugins = II.facet(gL).map((II => new bL(II))), this.pluginMap.clear();
          for (let II of this.plugins) II.update(this);
          this.docView.destroy(), this.docView = new Ze(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        LI && this.focus(), this.requestMeasure()
      }
      updatePlugins(II) {
        let LI = II.startState.facet(gL),
          eI = II.state.facet(gL);
        if (LI != eI) {
          let AI = [];
          for (let XI of eI) {
            let eI = LI.indexOf(XI);
            if (eI < 0) AI.push(new bL(XI));
            else {
              let LI = this.plugins[eI];
              LI.mustUpdate = II, AI.push(LI)
            }
          }
          for (let LI of this.plugins) LI.mustUpdate != II && LI.destroy(this);
          this.plugins = AI, this.pluginMap.clear()
        } else
          for (let AI of this.plugins) AI.mustUpdate = II;
        for (let AI = 0; AI < this.plugins.length; AI++) this.plugins[AI].update(this);
        LI != eI && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let LI of this.plugins) {
          let eI = LI.value;
          if (eI && eI.docViewUpdate) try {
            eI.docViewUpdate(this)
          } catch (II) {
            RL(this.state, II, "doc view update listener")
          }
        }
      }
      measure() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, II && this.observer.forceFlush();
        let LI = null,
          eI = this.viewState.scrollParent,
          AI = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: XI,
            scrollAnchorHeight: aI
          } = this.viewState;
        Math.abs(AI - this.viewState.scrollOffset) > 1 && (aI = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let II = 0;; II++) {
            if (aI < 0)
              if (aL(eI || this.win)) XI = -1, aI = this.viewState.heightMap.height;
              else {
                let II = this.viewState.scrollAnchorAt(AI);
                XI = II.from, aI = II.top
              } this.updateState = 1;
            let SI = this.viewState.measure();
            if (!SI && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (II > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let fI = [];
            4 & SI || ([this.measureRequests, fI] = [fI, this.measureRequests]);
            let GI = fI.map((II => {
                try {
                  return II.read(this)
                } catch (LI) {
                  return RL(this.state, LI), WX
                }
              })),
              uI = ue.create(this, this.state, []),
              yI = !1;
            uI.flags |= SI, LI ? LI.flags |= SI : LI = uI, this.updateState = 2, uI.empty || (this.updatePlugins(uI), this.inputState.update(uI), this.updateAttrs(), yI = this.docView.update(uI), yI && this.docViewUpdate());
            for (let II = 0; II < fI.length; II++)
              if (GI[II] != WX) try {
                let LI = fI[II];
                LI.write && LI.write(GI[II], this)
              } catch (KI) {
                RL(this.state, KI)
              }
            if (yI && this.docView.updateSelection(!0), !uI.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, aI = -1;
                  continue
                } {
                  let II = ((XI < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(XI).top) - aI) / this.scaleY;
                  if ((II > 1 || II < -1) && (eI == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    AI += II, eI ? eI.scrollTop += II : this.win.scrollBy(0, II), aI = -1;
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
        if (LI && !LI.empty)
          for (let SI of this.state.facet(ML)) SI(LI)
      }
      get themeClasses() {
        return HX + " " + (this.state.facet(TX) ? cX : vX) + " " + this.state.facet(yX)
      }
      updateAttrs() {
        let II = lX(this, kL, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          LI = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(qL) ? "true" : "false",
            class: "cm-content",
            style: `${wI.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (LI["aria-readonly"] = "true"), lX(this, oL, LI);
        let eI = this.observer.ignore((() => {
          let eI = WI(this.contentDOM, this.contentAttrs, LI),
            AI = WI(this.dom, this.editorAttrs, II);
          return eI || AI
        }));
        return this.editorAttrs = II, this.contentAttrs = LI, eI
      }
      showAnnouncements(II) {
        let LI = !0;
        for (let eI of II)
          for (let II of eI.effects)
            if (II.is(UX.announce)) {
              LI && (this.announceDOM.textContent = ""), LI = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = II.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(fe);
        let II = this.state.facet(UX.cspNonce);
        XI.e.mount(this.root, this.styleModules.concat(hX).reverse(), II ? {
          nonce: II
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(II) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), II) {
          if (this.measureRequests.indexOf(II) > -1) return;
          if (null != II.key)
            for (let LI = 0; LI < this.measureRequests.length; LI++)
              if (this.measureRequests[LI].key === II.key) return void(this.measureRequests[LI] = II);
          this.measureRequests.push(II)
        }
      }
      plugin(II) {
        let LI = this.pluginMap.get(II);
        return (void 0 === LI || LI && LI.plugin != II) && this.pluginMap.set(II, LI = this.plugins.find((LI => LI.plugin == II)) || null), LI && LI.update(this).value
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
      elementAtHeight(II) {
        return this.readMeasured(), this.viewState.elementAtHeight(II)
      }
      lineBlockAtHeight(II) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(II)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(II) {
        return this.viewState.lineBlockAt(II)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(II, LI, eI) {
        return qe(this, II, Ye(this, II, LI, eI))
      }
      moveByGroup(II, LI) {
        return qe(this, II, Ye(this, II, LI, (LI => function(II, LI, eI) {
          let XI = II.state.charCategorizer(LI),
            aI = XI(eI);
          return II => {
            let LI = XI(II);
            return aI == AI.i.Space && (aI = LI), aI == LI
          }
        }(this, II.head, LI))))
      }
      visualLineSide(II, LI) {
        let eI = this.bidiSpans(II),
          XI = this.textDirectionAt(II.from),
          aI = eI[LI ? eI.length - 1 : 0];
        return AI.m.cursor(aI.side(LI, XI) + II.from, aI.forward(!LI, XI) ? 1 : -1)
      }
      moveToLineBoundary(II, LI) {
        return function(II, LI, eI, XI) {
          let aI = xe(II, LI.head, LI.assoc || -1),
            KI = XI && aI.type == nI.Text && (II.lineWrapping || aI.widgetLineBreaks) ? II.coordsAtPos(LI.assoc < 0 && LI.head > aI.from ? LI.head - 1 : LI.head) : null;
          if (KI) {
            let LI = II.dom.getBoundingClientRect(),
              XI = II.textDirectionAt(aI.from),
              SI = II.posAtCoords({
                x: eI == (XI == GL.LTR) ? LI.right - 1 : LI.left + 1,
                y: (KI.top + KI.bottom) / 2
              });
            if (null != SI) return AI.m.cursor(SI, eI ? -1 : 1)
          }
          return AI.m.cursor(eI ? aI.to : aI.from, eI ? -1 : 1)
        }(this, II, LI, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(II, LI, eI) {
        return qe(this, II, function(II, LI, eI, XI) {
          let aI = LI.head,
            KI = eI ? 1 : -1;
          if (aI == (eI ? II.state.doc.length : 0)) return AI.m.cursor(aI, LI.assoc);
          let SI, fI = LI.goalColumn,
            GI = II.contentDOM.getBoundingClientRect(),
            uI = II.coordsAtPos(aI, LI.assoc || ((LI.empty ? eI : LI.head == LI.from) ? 1 : -1)),
            yI = II.documentTop;
          if (uI) null == fI && (fI = uI.left - GI.left), SI = KI < 0 ? uI.top : uI.bottom;
          else {
            let LI = II.viewState.lineBlockAt(aI);
            null == fI && (fI = Math.min(GI.right - GI.left, II.defaultCharacterWidth * (aI - LI.from))), SI = (KI < 0 ? LI.top : LI.bottom) + yI
          }
          let TI = GI.left + fI,
            HI = II.viewState.heightOracle.textHeight >> 1,
            vI = null !== XI && void 0 !== XI ? XI : HI;
          for (let cI = 0;; cI += HI) {
            let LI = SI + (vI + cI) * KI,
              XI = ge(II, {
                x: TI,
                y: LI
              }, !1, KI);
            if (eI ? LI > GI.bottom : LI < GI.top) return AI.m.cursor(XI.pos, XI.assoc);
            let aI = II.coordsAtPos(XI.pos, XI.assoc),
              uI = aI ? (aI.top + aI.bottom) / 2 : 0;
            if (!aI || (eI ? uI > SI : uI < SI)) return AI.m.cursor(XI.pos, XI.assoc, void 0, fI)
          }
        }(this, II, LI, eI))
      }
      domAtPos(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(II, LI)
      }
      posAtDOM(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(II, LI)
      }
      posAtCoords(II) {
        let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let eI = ge(this, II, LI);
        return eI && eI.pos
      }
      posAndSideAtCoords(II) {
        let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), ge(this, II, LI)
      }
      coordsAtPos(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let eI = this.docView.coordsAt(II, LI);
        if (!eI || eI.left == eI.right) return eI;
        let AI = this.state.doc.lineAt(II),
          XI = this.bidiSpans(AI);
        return gI(eI, XI[pL.find(XI, II - AI.from, -1, LI)].dir == GL.LTR == LI > 0)
      }
      coordsForChar(II) {
        return this.readMeasured(), this.docView.coordsForChar(II)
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
      textDirectionAt(II) {
        return !this.state.facet(iL) || II < this.viewport.from || II > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(II))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(II) {
        if (II.length > sX) return UL(II.length);
        let LI, eI = this.textDirectionAt(II.from);
        for (let XI of this.bidiCache)
          if (XI.from == II.from && XI.dir == eI && (XI.fresh || zL(XI.isolates, LI = ae(this, II)))) return XI.order;
        LI || (LI = ae(this, II));
        let AI = mL(II.text, eI, LI);
        return this.bidiCache.push(new FX(II.from, II.to, eI, LI, !0, AI)), AI
      }
      get hasFocus() {
        var II;
        return (this.dom.ownerDocument.hasFocus() || wI.safari && (null === (II = this.inputState) || void 0 === II ? void 0 : II.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          eL(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(II) {
        this._root != II && (this._root = II, this.observer.setWindow((9 == II.nodeType ? II : II.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let II of this.plugins) II.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var eI, XI, aI, KI;
        return YL.of(new xL("number" == typeof II ? AI.m.cursor(II) : II, null !== (eI = LI.y) && void 0 !== eI ? eI : "nearest", null !== (XI = LI.x) && void 0 !== XI ? XI : "nearest", null !== (aI = LI.yMargin) && void 0 !== aI ? aI : 5, null !== (KI = LI.xMargin) && void 0 !== KI ? KI : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: II,
          scrollLeft: LI
        } = this.scrollDOM, eI = this.viewState.scrollAnchorAt(II);
        return YL.of(new xL(AI.m.cursor(eI.from), "start", "start", eI.top - II, LI, !0))
      }
      setTabFocusMode(II) {
        null == II ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof II ? this.inputState.tabFocusMode = II ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + II)
      }
      static domEventHandlers(II) {
        return PL.define((() => ({})), {
          eventHandlers: II
        })
      }
      static domEventObservers(II) {
        return PL.define((() => ({})), {
          eventObservers: II
        })
      }
      static theme(II, LI) {
        let eI = XI.e.newName(),
          AI = [yX.of(eI), fe.of(BX(`.${eI}`, II))];
        return LI && LI.dark && AI.push(TX.of(!0)), AI
      }
      static baseTheme(II) {
        return AI.w.lowest(fe.of(BX("." + HX, II, JX)))
      }
      static findFromDOM(II) {
        var LI;
        let eI = II.querySelector(".cm-content"),
          AI = eI && Te.get(eI) || Te.get(II);
        return (null === (LI = null === AI || void 0 === AI ? void 0 : AI.root) || void 0 === LI ? void 0 : LI.view) || null
      }
    }
    UX.styleModule = fe, UX.inputHandler = NL, UX.clipboardInputFilter = jL, UX.clipboardOutputFilter = QL, UX.scrollHandler = EL, UX.focusChangeEffect = ZL, UX.perLineTextDirection = iL, UX.exceptionSink = OL, UX.updateListener = ML, UX.editable = qL, UX.mouseSelectionStyle = DL, UX.dragMovesSelection = nL, UX.clickAddsSelectionRange = lL, UX.Oe = Ie, UX.blockWrappers = Le, UX.outerDecorations = ee, UX.atomicRanges = Ae, UX.bidiIsolatedRanges = Xe, UX.cursorScrollMargin = AI.t.define({
      combine: II => {
        let LI = 5,
          eI = 5;
        for (let AI of II) "number" == typeof AI ? LI = eI = AI : ({
          x: LI,
          y: eI
        } = AI);
        return {
          x: LI,
          y: eI
        }
      }
    }), UX.scrollMargins = Ke, UX.darkTheme = TX, UX.cspNonce = AI.t.define({
      combine: II => II.length ? II[0] : ""
    }), UX.contentAttributes = oL, UX.editorAttributes = kL, UX.lineWrapping = UX.contentAttributes.of({
      class: "cm-lineWrapping"
    }), UX.announce = AI.F.define();
    const sX = 4096,
      WX = {};
    class FX {
      constructor(II, LI, eI, AI, XI, aI) {
        this.from = II, this.to = LI, this.dir = eI, this.isolates = AI, this.fresh = XI, this.order = aI
      }
      static update(II, LI) {
        if (LI.empty && !II.some((II => II.fresh))) return II;
        let eI = [],
          AI = II.length ? II[II.length - 1].dir : GL.LTR;
        for (let XI = Math.max(0, II.length - 10); XI < II.length; XI++) {
          let aI = II[XI];
          aI.dir != AI || LI.touchesRange(aI.from, aI.to) || eI.push(new FX(LI.mapPos(aI.from, 1), LI.mapPos(aI.to, -1), aI.dir, aI.isolates, !1, aI.order))
        }
        return eI
      }
    }

    function lX(II, LI, eI) {
      for (let AI = II.state.facet(LI), XI = AI.length - 1; XI >= 0; XI--) {
        let LI = AI[XI],
          aI = "function" == typeof LI ? LI(II) : LI;
        aI && mI(aI, eI)
      }
      return eI
    }
    const nX = wI.mac ? "mac" : wI.windows ? "win" : wI.linux ? "linux" : "key";

    function DX(II, LI, eI) {
      return LI.altKey && (II = "Alt-" + II), LI.ctrlKey && (II = "Ctrl-" + II), LI.metaKey && (II = "Meta-" + II), !1 !== eI && LI.shiftKey && (II = "Shift-" + II), II
    }
    const OX = AI.w.default(UX.domEventHandlers({
        keydown: (II, LI) => EX(ZX(LI.state), II, LI, "editor")
      })),
      MX = AI.t.define({
        enables: OX
      }),
      NX = new WeakMap;

    function ZX(II) {
      let LI = II.facet(MX),
        eI = NX.get(LI);
      return eI || NX.set(LI, eI = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nX,
          eI = Object.create(null),
          AI = Object.create(null),
          XI = (II, LI) => {
            let eI = AI[II];
            if (null == eI) AI[II] = LI;
            else if (eI != LI) throw new Error("Key binding " + II + " is used both as a regular binding and as a multi-stroke prefix")
          },
          aI = (II, AI, aI, KI, SI) => {
            var fI, GI;
            let uI = eI[II] || (eI[II] = Object.create(null)),
              yI = AI.split(/ (?!$)/).map((II => function(II, LI) {
                const eI = II.split(/-(?!$)/);
                let AI, XI, aI, KI, SI = eI[eI.length - 1];
                "Space" == SI && (SI = " ");
                for (let fI = 0; fI < eI.length - 1; ++fI) {
                  const II = eI[fI];
                  if (/^(cmd|meta|m)$/i.test(II)) KI = !0;
                  else if (/^a(lt)?$/i.test(II)) AI = !0;
                  else if (/^(c|ctrl|control)$/i.test(II)) XI = !0;
                  else if (/^s(hift)?$/i.test(II)) aI = !0;
                  else {
                    if (!/^mod$/i.test(II)) throw new Error("Unrecognized modifier name: " + II);
                    "mac" == LI ? KI = !0 : XI = !0
                  }
                }
                return AI && (SI = "Alt-" + SI), XI && (SI = "Ctrl-" + SI), KI && (SI = "Meta-" + SI), aI && (SI = "Shift-" + SI), SI
              }(II, LI)));
            for (let LI = 1; LI < yI.length; LI++) {
              let eI = yI.slice(0, LI).join(" ");
              XI(eI, !0), uI[eI] || (uI[eI] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [LI => {
                  let AI = QX = {
                    view: LI,
                    prefix: eI,
                    scope: II
                  };
                  return setTimeout((() => {
                    QX == AI && (QX = null)
                  }), iX), !0
                }]
              })
            }
            let TI = yI.join(" ");
            XI(TI, !1);
            let HI = uI[TI] || (uI[TI] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (GI = null === (fI = uI._any) || void 0 === fI ? void 0 : fI.run) || void 0 === GI ? void 0 : GI.slice()) || []
            });
            aI && HI.run.push(aI), KI && (HI.preventDefault = !0), SI && (HI.stopPropagation = !0)
          };
        for (let KI of II) {
          let II = KI.scope ? KI.scope.split(" ") : ["editor"];
          if (KI.any)
            for (let LI of II) {
              let II = eI[LI] || (eI[LI] = Object.create(null));
              II._any || (II._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: AI
              } = KI;
              for (let LI in II) II[LI].run.push((II => AI(II, VX)))
            }
          let AI = KI[LI] || KI.key;
          if (AI)
            for (let LI of II) aI(LI, AI, KI.run, KI.preventDefault, KI.stopPropagation), KI.shift && aI(LI, "Shift-" + AI, KI.shift, KI.preventDefault, KI.stopPropagation)
        }
        return eI
      }(LI.reduce(((II, LI) => II.concat(LI)), []))), eI
    }

    function jX(II, LI, eI) {
      return EX(ZX(II.state), LI, II, eI)
    }
    let QX = null;
    const iX = 4e3;
    let VX = null;

    function EX(II, LI, eI, XI) {
      VX = LI;
      let GI = function(II) {
          var LI = !(SI && II.metaKey && II.shiftKey && !II.ctrlKey && !II.altKey || fI && II.shiftKey && II.key && 1 == II.key.length || "Unidentified" == II.key) && II.key || (II.shiftKey ? KI : aI)[II.keyCode] || II.key || "Unidentified";
          return "Esc" == LI && (LI = "Escape"), "Del" == LI && (LI = "Delete"), "Left" == LI && (LI = "ArrowLeft"), "Up" == LI && (LI = "ArrowUp"), "Right" == LI && (LI = "ArrowRight"), "Down" == LI && (LI = "ArrowDown"), LI
        }(LI),
        uI = (0, AI.O)(GI, 0),
        yI = (0, AI.R)(uI) == GI.length && " " != GI,
        TI = "",
        HI = !1,
        vI = !1,
        cI = !1;
      QX && QX.view == eI && QX.scope == XI && (TI = QX.prefix + " ", HA.indexOf(LI.keyCode) < 0 && (vI = !0, QX = null));
      let JI, BI, hI = new Set,
        pI = II => {
          if (II) {
            for (let LI of II.run)
              if (!hI.has(LI) && (hI.add(LI), LI(eI))) return II.stopPropagation && (cI = !0), !0;
            II.preventDefault && (II.stopPropagation && (cI = !0), vI = !0)
          }
          return !1
        },
        zI = II[XI];
      return zI && (pI(zI[TI + DX(GI, LI, !yI)]) ? HI = !0 : !yI || !(LI.altKey || LI.metaKey || LI.ctrlKey) || wI.windows && LI.ctrlKey && LI.altKey || wI.mac && LI.altKey && !LI.ctrlKey && !LI.metaKey || !(JI = aI[LI.keyCode]) || JI == GI ? yI && LI.shiftKey && pI(zI[TI + DX(GI, LI, !0)]) && (HI = !0) : (pI(zI[TI + DX(JI, LI, !0)]) || LI.shiftKey && (BI = KI[LI.keyCode]) != GI && BI != JI && pI(zI[TI + DX(BI, LI, !1)])) && (HI = !0), !HI && pI(zI._any) && (HI = !0)), vI && (HI = !0), HI && cI && LI.stopPropagation(), VX = null, HI
    }
    class xX {
      constructor(II, LI, eI, AI, XI) {
        this.className = II, this.left = LI, this.top = eI, this.width = AI, this.height = XI
      }
      draw() {
        let II = document.createElement("div");
        return II.className = this.className, this.adjust(II), II
      }
      update(II, LI) {
        return LI.className == this.className && (this.adjust(II), !0)
      }
      adjust(II) {
        II.style.left = this.left + "px", II.style.top = this.top + "px", null != this.width && (II.style.width = this.width + "px"), II.style.height = this.height + "px"
      }
      eq(II) {
        return this.left == II.left && this.top == II.top && this.width == II.width && this.height == II.height && this.className == II.className
      }
      static forRange(II, LI, eI) {
        if (eI.empty) {
          let AI = II.coordsAtPos(eI.head, eI.assoc || 1);
          if (!AI) return [];
          let XI = YX(II);
          return [new xX(LI, AI.left - XI.left, AI.top - XI.top, null, AI.bottom - AI.top)]
        }
        return function(II, LI, eI) {
          if (eI.to <= II.viewport.from || eI.from >= II.viewport.to) return [];
          let AI = Math.max(eI.from, II.viewport.from),
            XI = Math.min(eI.to, II.viewport.to),
            aI = II.textDirection == GL.LTR,
            KI = II.contentDOM,
            SI = KI.getBoundingClientRect(),
            fI = YX(II),
            GI = KI.querySelector(".cm-line"),
            uI = GI && window.getComputedStyle(GI),
            yI = SI.left + (uI ? parseInt(uI.paddingLeft) + Math.min(0, parseInt(uI.textIndent)) : 0),
            TI = SI.right - (uI ? parseInt(uI.paddingRight) : 0),
            HI = xe(II, AI, 1),
            vI = xe(II, XI, -1),
            cI = HI.type == nI.Text ? HI : null,
            JI = vI.type == nI.Text ? vI : null;
          cI && (II.lineWrapping || HI.widgetLineBreaks) && (cI = rX(II, AI, 1, cI));
          JI && (II.lineWrapping || vI.widgetLineBreaks) && (JI = rX(II, XI, -1, JI));
          if (cI && JI && cI.from == JI.from && cI.to == JI.to) return hI(pI(eI.from, eI.to, cI));
          {
            let LI = cI ? pI(eI.from, null, cI) : zI(HI, !1),
              AI = JI ? pI(null, eI.to, JI) : zI(vI, !0),
              XI = [];
            return (cI || HI).to < (JI || vI).from - (cI && JI ? 1 : 0) || HI.widgetLineBreaks > 1 && LI.bottom + II.defaultLineHeight / 2 < AI.top ? XI.push(BI(yI, LI.bottom, TI, AI.top)) : LI.bottom < AI.top && II.elementAtHeight((LI.bottom + AI.top) / 2).type == nI.Text && (LI.bottom = AI.top = (LI.bottom + AI.top) / 2), hI(LI).concat(XI).concat(hI(AI))
          }

          function BI(II, eI, AI, XI) {
            return new xX(LI, II - fI.left, eI - fI.top, Math.max(0, AI - II), XI - eI)
          }

          function hI(II) {
            let {
              top: LI,
              bottom: eI,
              horizontal: AI
            } = II, XI = [];
            for (let aI = 0; aI < AI.length; aI += 2) XI.push(BI(AI[aI], LI, AI[aI + 1], eI));
            return XI
          }

          function pI(LI, eI, AI) {
            let XI = 1e9,
              KI = -1e9,
              SI = [];

            function fI(LI, eI, fI, GI, uI) {
              let HI = II.coordsAtPos(LI, LI == AI.to ? -2 : 2),
                vI = II.coordsAtPos(fI, fI == AI.from ? 2 : -2);
              HI && vI && (XI = Math.min(HI.top, vI.top, XI), KI = Math.max(HI.bottom, vI.bottom, KI), uI == GL.LTR ? SI.push(aI && eI ? yI : HI.left, aI && GI ? TI : vI.right) : SI.push(!aI && GI ? yI : vI.left, !aI && eI ? TI : HI.right))
            }
            let GI = null !== LI && void 0 !== LI ? LI : AI.from,
              uI = null !== eI && void 0 !== eI ? eI : AI.to;
            for (let aI of II.gLI)
              if (aI.to > GI && aI.from < uI)
                for (let AI = Math.max(aI.from, GI), XI = Math.min(aI.to, uI);;) {
                  let aI = II.state.doc.lineAt(AI);
                  for (let KI of II.bidiSpans(aI)) {
                    let II = KI.from + aI.from,
                      SI = KI.to + aI.from;
                    if (II >= XI) break;
                    SI > AI && fI(Math.max(II, AI), null == LI && II <= GI, Math.min(SI, XI), null == eI && SI >= uI, KI.dir)
                  }
                  if (AI = aI.to + 1, AI >= XI) break
                }
            return 0 == SI.length && fI(GI, null == LI, uI, null == eI, II.textDirection), {
              top: XI,
              bottom: KI,
              horizontal: SI
            }
          }

          function zI(II, LI) {
            let eI = SI.top + (LI ? II.top : II.bottom);
            return {
              top: eI,
              bottom: eI,
              horizontal: []
            }
          }
        }(II, LI, eI)
      }
    }

    function YX(II) {
      let LI = II.scrollDOM.getBoundingClientRect();
      return {
        left: (II.textDirection == GL.LTR ? LI.left : LI.right - II.scrollDOM.clientWidth * II.scaleX) - II.scrollDOM.scrollLeft * II.scaleX,
        top: LI.top - II.scrollDOM.scrollTop * II.scaleY
      }
    }

    function rX(II, LI, eI, AI) {
      let XI = II.coordsAtPos(LI, 2 * eI);
      if (!XI) return AI;
      let aI = II.dom.getBoundingClientRect(),
        KI = (XI.top + XI.bottom) / 2,
        SI = II.posAtCoords({
          x: aI.left + 1,
          y: KI
        }),
        fI = II.posAtCoords({
          x: aI.right - 1,
          y: KI
        });
      return null == SI || null == fI ? AI : {
        from: Math.max(AI.from, Math.min(SI, fI)),
        to: Math.min(AI.to, Math.max(SI, fI))
      }
    }
    class RX {
      constructor(II, LI) {
        this.view = II, this.layer = LI, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = II.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), LI.above && this.dom.classList.add("cm-layer-above"), LI.class && this.dom.classList.add(LI.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(II.state), II.requestMeasure(this.measureReq), LI.mount && LI.mount(this.dom, II)
      }
      update(II) {
        II.startState.facet(qX) != II.state.facet(qX) && this.setOrder(II.state), (this.layer.update(II, this.dom) || II.geometryChanged) && (this.scale(), II.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(II) {
        !1 !== this.layer.updateOnDocViewUpdate && II.requestMeasure(this.measureReq)
      }
      setOrder(II) {
        let LI = 0,
          eI = II.facet(qX);
        for (; LI < eI.length && eI[LI] != this.layer;) LI++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - LI)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: II,
          scaleY: LI
        } = this.view;
        II == this.scaleX && LI == this.scaleY || (this.scaleX = II, this.scaleY = LI, this.dom.style.transform = `scale(${1/II}, ${1/LI})`)
      }
      draw(II) {
        if (II.length != this.drawn.length || II.some(((II, LI) => {
            return eI = II, AI = this.drawn[LI], !(eI.constructor == AI.constructor && eI.eq(AI));
            var eI, AI
          }))) {
          let LI = this.dom.firstChild,
            eI = 0;
          for (let AI of II) AI.update && LI && AI.constructor && this.drawn[eI].constructor && AI.update(LI, this.drawn[eI]) ? (LI = LI.nextSibling, eI++) : this.dom.insertBefore(AI.draw(), LI);
          for (; LI;) {
            let II = LI.nextSibling;
            LI.remove(), LI = II
          }
          this.drawn = II, wI.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const qX = AI.t.define();

    function tX(II) {
      return [PL.define((LI => new RX(LI, II))), qX.of(II)]
    }
    const gX = AI.t.define({
      combine: II => (0, AI.V)(II, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (II, LI) => Math.min(II, LI),
        drawRangeCursor: (II, LI) => II || LI
      })
    });

    function PX() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [gX.of(II), kX, Ia, La, VL.of(!0)]
    }

    function bX(II) {
      return II.startState.facet(gX) != II.state.facet(gX)
    }
    const kX = tX({
      above: !0,
      markers(II) {
        let {
          state: LI
        } = II, eI = LI.facet(gX), XI = [];
        for (let aI of LI.selection.cT) {
          let KI = aI == LI.selection.main;
          if (aI.empty || eI.drawRangeCursor && !(KI && wI.ios && eI.iosSelectionHandles)) {
            let LI = KI ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              eI = aI.empty ? aI : AI.m.cursor(aI.head, aI.assoc);
            for (let AI of xX.forRange(II, LI, eI)) XI.push(AI)
          }
        }
        return XI
      },
      update(II, LI) {
        II.transactions.some((II => II.selection)) && (LI.style.animationName = "cm-blink" == LI.style.animationName ? "cm-blink2" : "cm-blink");
        let eI = bX(II);
        return eI && oX(II.state, LI), II.docChanged || II.selectionSet || eI
      },
      mount(II, LI) {
        oX(LI.state, II)
      },
      class: "cm-cursorLayer"
    });

    function oX(II, LI) {
      LI.style.animationDuration = II.facet(gX).cursorBlinkRate + "ms"
    }
    const Ia = tX({
        above: !1,
        markers(II) {
          let LI = [],
            {
              main: eI,
              cT: XI
            } = II.state.selection;
          for (let AI of XI)
            if (!AI.empty)
              for (let eI of xX.forRange(II, "cm-selectionBackground", AI)) LI.push(eI);
          if (wI.ios && !eI.empty && II.state.facet(gX).iosSelectionHandles) {
            for (let XI of xX.forRange(II, "cm-selectionHandle cm-selectionHandle-start", AI.m.cursor(eI.from, 1))) LI.push(XI);
            for (let XI of xX.forRange(II, "cm-selectionHandle cm-selectionHandle-end", AI.m.cursor(eI.to, 1))) LI.push(XI)
          }
          return LI
        },
        update: (II, LI) => II.docChanged || II.selectionSet || II.viewportChanged || bX(II),
        class: "cm-selectionLayer"
      }),
      La = AI.w.highest(UX.theme({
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
      ea = AI.F.define({
        map: (II, LI) => null == II ? null : LI.mapPos(II)
      }),
      Aa = AI.J.define({
        create: () => null,
        update: (II, LI) => (null != II && (II = LI.changes.mapPos(II)), LI.effects.reduce(((II, LI) => LI.is(ea) ? LI.value : II), II))
      }),
      Xa = PL.fromClass(class {
        constructor(II) {
          this.view = II, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(II) {
          var LI;
          let eI = II.state.field(Aa);
          null == eI ? null != this.cursor && (null === (LI = this.cursor) || void 0 === LI || LI.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (II.startState.field(Aa) != eI || II.docChanged || II.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: II
          } = this, LI = II.state.field(Aa), eI = null != LI && II.coordsAtPos(LI);
          if (!eI) return null;
          let AI = II.scrollDOM.getBoundingClientRect();
          return {
            left: eI.left - AI.left + II.scrollDOM.scrollLeft * II.scaleX,
            top: eI.top - AI.top + II.scrollDOM.scrollTop * II.scaleY,
            height: eI.bottom - eI.top
          }
        }
        drawCursor(II) {
          if (this.cursor) {
            let {
              scaleX: LI,
              scaleY: eI
            } = this.view;
            II ? (this.cursor.style.left = II.left / LI + "px", this.cursor.style.top = II.top / eI + "px", this.cursor.style.height = II.height / eI + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(II) {
          this.view.state.field(Aa) != II && this.view.dispatch({
            effects: ea.of(II)
          })
        }
      }, {
        eventObservers: {
          dragover(II) {
            this.setDropPos(this.view.posAtCoords({
              x: II.clientX,
              y: II.clientY
            }))
          },
          dragleave(II) {
            II.target != this.view.contentDOM && this.view.contentDOM.contains(II.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function aa() {
      return [Aa, Xa]
    }

    function Ka(II, LI, eI, AI, XI) {
      LI.lastIndex = 0;
      for (let aI, KI = II.iterRange(eI, AI), SI = eI; !KI.next().done; SI += KI.value.length)
        if (!KI.lineBreak)
          for (; aI = LI.exec(KI.value);) XI(SI + aI.index, aI)
    }
    class Sa {
      constructor(II) {
        const {
          regexp: LI,
          decoration: eI,
          decorate: AI,
          boundary: XI,
          maxLength: aI = 1e3
        } = II;
        if (!LI.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = LI, AI) this.addMatch = (II, LI, eI, XI) => AI(XI, eI, eI + II[0].length, II, LI);
        else if ("function" == typeof eI) this.addMatch = (II, LI, AI, XI) => {
          let aI = eI(II, LI, AI);
          aI && XI(AI, AI + II[0].length, aI)
        };
        else {
          if (!eI) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (II, LI, AI, XI) => XI(AI, AI + II[0].length, eI)
        }
        this.boundary = XI, this.maxLength = aI
      }
      createDeco(II) {
        let LI = new AI.y,
          eI = LI.add.bind(LI);
        for (let {
            from: AI,
            to: XI
          }
          of
          function(II, LI) {
            let eI = II.gLI;
            if (1 == eI.length && eI[0].from == II.viewport.from && eI[0].to == II.viewport.to) return eI;
            let AI = [];
            for (let {
                from: XI,
                to: aI
              }
              of eI) XI = Math.max(II.state.doc.lineAt(XI).from, XI - LI), aI = Math.min(II.state.doc.lineAt(aI).to, aI + LI), AI.length && AI[AI.length - 1].to >= XI ? AI[AI.length - 1].to = aI : AI.push({
              from: XI,
              to: aI
            });
            return AI
          }(II, this.maxLength)) Ka(II.state.doc, this.regexp, AI, XI, ((LI, AI) => this.addMatch(AI, II, LI, eI)));
        return LI.finish()
      }
      updateDeco(II, LI) {
        let eI = 1e9,
          AI = -1;
        return II.docChanged && II.changes.iterChanges(((LI, XI, aI, KI) => {
          KI >= II.view.viewport.from && aI <= II.view.viewport.to && (eI = Math.min(aI, eI), AI = Math.max(KI, AI))
        })), II.viewportMoved || AI - eI > 1e3 ? this.createDeco(II.view) : AI > -1 ? this.updateRange(II.view, LI.map(II.changes), eI, AI) : LI
      }
      updateRange(II, LI, eI, AI) {
        for (let XI of II.gLI) {
          let aI = Math.max(XI.from, eI),
            KI = Math.min(XI.to, AI);
          if (KI >= aI) {
            let eI = II.state.doc.lineAt(aI),
              AI = eI.to < KI ? II.state.doc.lineAt(KI) : eI,
              SI = Math.max(XI.from, eI.from),
              fI = Math.min(XI.to, AI.to);
            if (this.boundary) {
              for (; aI > eI.from; aI--)
                if (this.boundary.test(eI.text[aI - 1 - eI.from])) {
                  SI = aI;
                  break
                } for (; KI < AI.to; KI++)
                if (this.boundary.test(AI.text[KI - AI.from])) {
                  fI = KI;
                  break
                }
            }
            let GI, uI = [],
              yI = (II, LI, eI) => uI.push(eI.range(II, LI));
            if (eI == AI)
              for (this.regexp.lastIndex = SI - eI.from;
                (GI = this.regexp.exec(eI.text)) && GI.index < fI - eI.from;) this.addMatch(GI, II, GI.index + eI.from, yI);
            else Ka(II.state.doc, this.regexp, SI, fI, ((LI, eI) => this.addMatch(eI, II, LI, yI)));
            LI = LI.update({
              filterFrom: SI,
              filterTo: fI,
              filter: (II, LI) => II < SI || LI > fI,
              add: uI
            })
          }
        }
        return LI
      }
    }
    const fa = null != /x/.unicode ? "gu" : "g",
      Ga = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", fa),
      ua = {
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
    let ya = null;
    const Ta = AI.t.define({
      combine(II) {
        let LI = (0, AI.V)(II, {
          render: null,
          specialChars: Ga,
          addSpecialChars: null
        });
        return (LI.replaceTabs = ! function() {
          var II;
          if (null == ya && "undefined" != typeof document && document.body) {
            let LI = document.body.style;
            ya = null != (null !== (II = LI.tabSize) && void 0 !== II ? II : LI.MozTabSize)
          }
          return ya || !1
        }()) && (LI.specialChars = new RegExp("\t|" + LI.specialChars.source, fa)), LI.addSpecialChars && (LI.specialChars = new RegExp(LI.specialChars.source + "|" + LI.addSpecialChars.source, fa)), LI
      }
    });

    function Ha() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ta.of(II), va || (va = PL.fromClass(class {
        constructor(II) {
          this.view = II, this.Oe = DI.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(II.state.facet(Ta)), this.Oe = this.decorator.createDeco(II)
        }
        makeDecorator(II) {
          return new Sa({
            regexp: II.specialChars,
            decoration: (LI, eI, XI) => {
              let {
                doc: aI
              } = eI.state, KI = (0, AI.O)(LI[0], 0);
              if (9 == KI) {
                let II = aI.lineAt(XI),
                  LI = eI.state.tabSize,
                  KI = (0, AI.W)(II.text, LI, XI - II.from);
                return DI.replace({
                  widget: new Ja((LI - KI % LI) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[KI] || (this.decorationCache[KI] = DI.replace({
                widget: new ca(II, KI)
              }))
            },
            boundary: II.replaceTabs ? void 0 : /[^]/
          })
        }
        update(II) {
          let LI = II.state.facet(Ta);
          II.startState.facet(Ta) != LI ? (this.decorator = this.makeDecorator(LI), this.Oe = this.decorator.createDeco(II.view)) : this.Oe = this.decorator.updateDeco(II, this.Oe)
        }
      }, {
        Oe: II => II.Oe
      }))]
    }
    let va = null;
    class ca extends lI {
      constructor(II, LI) {
        super(), this.options = II, this.code = LI
      }
      eq(II) {
        return II.code == this.code
      }
      toDOM(II) {
        let LI = function(II) {
            return II >= 32 ? "\u2022" : 10 == II ? "\u2424" : String.fromCharCode(9216 + II)
          }(this.code),
          eI = II.state.phrase("Control character") + " " + (ua[this.code] || "0x" + this.code.toString(16)),
          AI = this.options.render && this.options.render(this.code, eI, LI);
        if (AI) return AI;
        let XI = document.createElement("span");
        return XI.textContent = LI, XI.title = eI, XI.setAttribute("aria-label", eI), XI.className = "cm-specialChar", XI
      }
      ignoreEvent() {
        return !1
      }
    }
    class Ja extends lI {
      constructor(II) {
        super(), this.width = II
      }
      eq(II) {
        return II.width == this.width
      }
      toDOM() {
        let II = document.createElement("span");
        return II.textContent = "\t", II.className = "cm-tab", II.style.width = this.width + "px", II
      }
      ignoreEvent() {
        return !1
      }
    }

    function Ba() {
      return pa
    }
    const ha = DI.line({
        class: "cm-activeLine"
      }),
      pa = PL.fromClass(class {
        constructor(II) {
          this.Oe = this.getDeco(II)
        }
        update(II) {
          (II.docChanged || II.selectionSet) && (this.Oe = this.getDeco(II.view))
        }
        getDeco(II) {
          let LI = -1,
            eI = [];
          for (let AI of II.state.selection.cT) {
            let XI = II.lineBlockAt(AI.head);
            XI.from > LI && (eI.push(ha.range(XI.from)), LI = XI.from)
          }
          return DI.set(eI)
        }
      }, {
        Oe: II => II.Oe
      });
    class za extends lI {
      constructor(II) {
        super(), this.content = II
      }
      toDOM(II) {
        let LI = document.createElement("span");
        return LI.className = "cm-placeholder", LI.style.pointerEvents = "none", LI.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(II) : this.content.cloneNode(!0)), LI.setAttribute("aria-hidden", "true"), LI
      }
      coordsAt(II) {
        let LI = II.firstChild ? xI(II.firstChild) : [];
        if (!LI.length) return null;
        let eI = window.getComputedStyle(II.parentNode),
          AI = gI(LI[0], "rtl" != eI.direction),
          XI = parseInt(eI.lineHeight);
        return AI.bottom - AI.top > 1.5 * XI ? {
          left: AI.left,
          right: AI.right,
          top: AI.top,
          bottom: AI.top + XI
        } : AI
      }
      ignoreEvent() {
        return !1
      }
    }

    function da(II) {
      let LI = PL.fromClass(class {
        constructor(LI) {
          this.view = LI, this.placeholder = II ? DI.set([DI.widget({
            widget: new za(II),
            side: 1
          }).range(0)]) : DI.none
        }
        get Oe() {
          return this.view.state.doc.length ? DI.none : this.placeholder
        }
      }, {
        Oe: II => II.Oe
      });
      return "string" == typeof II ? [LI, UX.contentAttributes.of({
        "aria-placeholder": II
      })] : LI
    }
    const Ca = 2e3;

    function wa(II, LI) {
      let eI = II.posAtCoords({
          x: LI.clientX,
          y: LI.clientY
        }, !1),
        XI = II.state.doc.lineAt(eI),
        aI = eI - XI.from,
        KI = aI > Ca ? -1 : aI == XI.length ? function(II, LI) {
          let eI = II.coordsAtPos(II.viewport.from);
          return eI ? Math.round(Math.abs((eI.left - LI) / II.defaultCharacterWidth)) : -1
        }(II, LI.clientX) : (0, AI.W)(XI.text, II.state.tabSize, eI - XI.from);
      return {
        line: XI.number,
        col: KI,
        off: aI
      }
    }

    function ma(II, LI) {
      let eI = wa(II, LI),
        XI = II.state.selection;
      return eI ? {
        update(II) {
          if (II.docChanged) {
            let LI = II.changes.mapPos(II.startState.doc.line(eI.line).from),
              AI = II.state.doc.lineAt(LI);
            eI = {
              line: AI.number,
              col: eI.col,
              off: Math.min(eI.off, AI.length)
            }, XI = XI.map(II.changes)
          }
        },
        get(LI, aI, KI) {
          let SI = wa(II, LI);
          if (!SI) return XI;
          let fI = function(II, LI, eI) {
            let XI = Math.min(LI.line, eI.line),
              aI = Math.max(LI.line, eI.line),
              KI = [];
            if (LI.off > Ca || eI.off > Ca || LI.col < 0 || eI.col < 0) {
              let SI = Math.min(LI.off, eI.off),
                fI = Math.max(LI.off, eI.off);
              for (let LI = XI; LI <= aI; LI++) {
                let eI = II.doc.line(LI);
                eI.length <= fI && KI.push(AI.m.range(eI.from + SI, eI.to + fI))
              }
            } else {
              let SI = Math.min(LI.col, eI.col),
                fI = Math.max(LI.col, eI.col);
              for (let LI = XI; LI <= aI; LI++) {
                let eI = II.doc.line(LI),
                  XI = (0, AI.$)(eI.text, SI, II.tabSize, !0);
                if (XI < 0) KI.push(AI.m.cursor(eI.to));
                else {
                  let LI = (0, AI.$)(eI.text, fI, II.tabSize);
                  KI.push(AI.m.range(eI.from + XI, eI.from + LI))
                }
              }
            }
            return KI
          }(II.state, eI, SI);
          return fI.length ? KI ? AI.m.create(fI.concat(XI.cT)) : AI.m.create(fI) : XI
        }
      } : null
    }

    function Ua(II) {
      let LI = (null === II || void 0 === II ? void 0 : II.eventFilter) || (II => II.altKey && 0 == II.button);
      return UX.mouseSelectionStyle.of(((II, eI) => LI(eI) ? ma(II, eI) : null))
    }
    const sa = {
        Alt: [18, II => !!II.altKey],
        Control: [17, II => !!II.ctrlKey],
        Shift: [16, II => !!II.shiftKey],
        Meta: [91, II => !!II.metaKey]
      },
      Wa = {
        style: "cursor: crosshair"
      };

    function Fa() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [LI, eI] = sa[II.key || "Alt"],
        AI = PL.fromClass(class {
          constructor(II) {
            this.view = II, this.isDown = !1
          }
          set(II) {
            this.isDown != II && (this.isDown = II, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(II) {
              this.set(II.keyCode == LI || eI(II))
            },
            keyup(II) {
              II.keyCode != LI && eI(II) || this.set(!1)
            },
            mousemove(II) {
              this.set(eI(II))
            }
          }
        });
      return [AI, UX.contentAttributes.of((II => {
        var LI;
        return (null === (LI = II.plugin(AI)) || void 0 === LI ? void 0 : LI.isDown) ? Wa : null
      }))]
    }
    const la = "-10000px";
    class na {
      constructor(II, LI, eI, AI) {
        this.facet = LI, this.createTooltipView = eI, this.removeTooltipView = AI, this.input = II.state.facet(LI), this.tooltips = this.input.filter((II => II));
        let XI = null;
        this.tooltipViews = this.tooltips.map((II => XI = eI(II, XI)))
      }
      update(II, LI) {
        var eI;
        let AI = II.state.facet(this.facet),
          XI = AI.filter((II => II));
        if (AI === this.input) {
          for (let LI of this.tooltipViews) LI.update && LI.update(II);
          return !1
        }
        let aI = [],
          KI = LI ? [] : null;
        for (let SI = 0; SI < XI.length; SI++) {
          let eI = XI[SI],
            AI = -1;
          if (eI) {
            for (let II = 0; II < this.tooltips.length; II++) {
              let LI = this.tooltips[II];
              LI && LI.create == eI.create && (AI = II)
            }
            if (AI < 0) aI[SI] = this.createTooltipView(eI, SI ? aI[SI - 1] : null), KI && (KI[SI] = !!eI.above);
            else {
              let eI = aI[SI] = this.tooltipViews[AI];
              KI && (KI[SI] = LI[AI]), eI.update && eI.update(II)
            }
          }
        }
        for (let SI of this.tooltipViews) aI.indexOf(SI) < 0 && (this.removeTooltipView(SI), null === (eI = SI.destroy) || void 0 === eI || eI.call(SI));
        return LI && (KI.forEach(((II, eI) => LI[eI] = II)), LI.length = KI.length), this.input = AI, this.tooltips = XI, this.tooltipViews = aI, !0
      }
    }

    function Da(II) {
      let LI = II.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: LI.clientHeight,
        right: LI.clientWidth
      }
    }
    const Oa = AI.t.define({
        combine: II => {
          var LI, eI, AI;
          return {
            position: wI.ios ? "absolute" : (null === (LI = II.find((II => II.position))) || void 0 === LI ? void 0 : LI.position) || "fixed",
            parent: (null === (eI = II.find((II => II.parent))) || void 0 === eI ? void 0 : eI.parent) || null,
            tooltipSpace: (null === (AI = II.find((II => II.tooltipSpace))) || void 0 === AI ? void 0 : AI.tooltipSpace) || Da
          }
        }
      }),
      Ma = new WeakMap,
      Na = PL.fromClass(class {
        constructor(II) {
          this.view = II, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let LI = II.state.facet(Oa);
          this.position = LI.position, this.parent = LI.parent, this.classes = II.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new na(II, ia, ((II, LI) => this.createTooltip(II, LI)), (II => {
            this.resizeObserver && this.resizeObserver.unobserve(II.dom), II.dom.remove()
          })), this.above = this.manager.tooltips.map((II => !!II.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((II => {
            Date.now() > this.lastTransaction - 50 && II.length > 0 && II[II.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), II.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let II of this.manager.tooltipViews) this.intersectionObserver.observe(II.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(II) {
          II.transactions.length && (this.lastTransaction = Date.now());
          let LI = this.manager.update(II, this.above);
          LI && this.observeIntersection();
          let eI = LI || II.geometryChanged,
            AI = II.state.facet(Oa);
          if (AI.position != this.position && !this.madeAbsolute) {
            this.position = AI.position;
            for (let II of this.manager.tooltipViews) II.dom.style.position = this.position;
            eI = !0
          }
          if (AI.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = AI.parent, this.createContainer();
            for (let II of this.manager.tooltipViews) this.container.appendChild(II.dom);
            eI = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          eI && this.maybeMeasure()
        }
        createTooltip(II, LI) {
          let eI = II.create(this.view),
            AI = LI ? LI.dom : null;
          if (eI.dom.classList.add("cm-tooltip"), II.arrow && !eI.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let II = document.createElement("div");
            II.className = "cm-tooltip-arrow", eI.dom.appendChild(II)
          }
          return eI.dom.style.position = this.position, eI.dom.style.top = la, eI.dom.style.left = "0px", this.container.insertBefore(eI.dom, AI), eI.mount && eI.mount(this.view), this.resizeObserver && this.resizeObserver.observe(eI.dom), eI
        }
        destroy() {
          var II, LI, eI;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let AI of this.manager.tooltipViews) AI.dom.remove(), null === (II = AI.destroy) || void 0 === II || II.call(AI);
          this.parent && this.container.remove(), null === (LI = this.resizeObserver) || void 0 === LI || LI.disconnect(), null === (eI = this.intersectionObserver) || void 0 === eI || eI.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let II = 1,
            LI = 1,
            eI = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: II
            } = this.manager.tooltipViews[0];
            if (wI.safari) {
              let LI = II.getBoundingClientRect();
              eI = Math.abs(LI.top + 1e4) > 1 || Math.abs(LI.left) > 1
            } else eI = !!II.offsetParent && II.offsetParent != this.container.ownerDocument.body
          }
          if (eI || "absolute" == this.position)
            if (this.parent) {
              let eI = this.parent.getBoundingClientRect();
              eI.width && eI.height && (II = eI.width / this.parent.offsetWidth, LI = eI.height / this.parent.offsetHeight)
            } else({
              scaleX: II,
              scaleY: LI
            } = this.view.viewState);
          let AI = this.view.scrollDOM.getBoundingClientRect(),
            XI = Se(this.view);
          return {
            visible: {
              left: AI.left + XI.left,
              top: AI.top + XI.top,
              right: AI.right - XI.right,
              bottom: AI.bottom - XI.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((II, LI) => {
              let eI = this.manager.tooltipViews[LI];
              return eI.getCoords ? eI.getCoords(II.pos) : this.view.coordsAtPos(II.pos)
            })),
            size: this.manager.tooltipViews.map((II => {
              let {
                dom: LI
              } = II;
              return LI.getBoundingClientRect()
            })),
            space: this.view.state.facet(Oa).tooltipSpace(this.view),
            scaleX: II,
            scaleY: LI,
            makeAbsolute: eI
          }
        }
        writeMeasure(II) {
          var LI;
          if (II.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let II of this.manager.tooltipViews) II.dom.style.position = "absolute"
          }
          let {
            visible: eI,
            space: AI,
            scaleX: XI,
            scaleY: aI
          } = II, KI = [];
          for (let SI = 0; SI < this.manager.tooltips.length; SI++) {
            let fI = this.manager.tooltips[SI],
              GI = this.manager.tooltipViews[SI],
              {
                dom: uI
              } = GI,
              yI = II.pos[SI],
              TI = II.size[SI];
            if (!yI || !1 !== fI.clip && (yI.bottom <= Math.max(eI.top, AI.top) || yI.top >= Math.min(eI.bottom, AI.bottom) || yI.right < Math.max(eI.left, AI.left) - .1 || yI.left > Math.min(eI.right, AI.right) + .1)) {
              uI.style.top = la;
              continue
            }
            let HI = fI.arrow ? GI.dom.querySelector(".cm-tooltip-arrow") : null,
              vI = HI ? 7 : 0,
              cI = TI.right - TI.left,
              JI = null !== (LI = Ma.get(GI)) && void 0 !== LI ? LI : TI.bottom - TI.top,
              BI = GI.offset || Qa,
              hI = this.view.textDirection == GL.LTR,
              pI = TI.width > AI.right - AI.left ? hI ? AI.left : AI.right - TI.width : hI ? Math.max(AI.left, Math.min(yI.left - (HI ? 14 : 0) + BI.x, AI.right - cI)) : Math.min(Math.max(AI.left, yI.left - cI + (HI ? 14 : 0) - BI.x), AI.right - cI),
              zI = this.above[SI];
            !fI.strictSide && (zI ? yI.top - JI - vI - BI.y < AI.top : yI.bottom + JI + vI + BI.y > AI.bottom) && zI == AI.bottom - yI.bottom > yI.top - AI.top && (zI = this.above[SI] = !zI);
            let dI = (zI ? yI.top - AI.top : AI.bottom - yI.bottom) - vI;
            if (dI < JI && !1 !== GI.resize) {
              if (dI < this.view.defaultLineHeight) {
                uI.style.top = la;
                continue
              }
              Ma.set(GI, JI), uI.style.height = (JI = dI) / aI + "px"
            } else uI.style.height && (uI.style.height = "");
            let CI = zI ? yI.top - JI - vI - BI.y : yI.bottom + vI + BI.y,
              wI = pI + cI;
            if (!0 !== GI.overlap)
              for (let II of KI) II.left < wI && II.right > pI && II.top < CI + JI && II.bottom > CI && (CI = zI ? II.top - JI - 2 - vI : II.bottom + vI + 2);
            if ("absolute" == this.position ? (uI.style.top = (CI - II.parent.top) / aI + "px", Za(uI, (pI - II.parent.left) / XI)) : (uI.style.top = CI / aI + "px", Za(uI, pI / XI)), HI) {
              let II = yI.left + (hI ? BI.x : -BI.x) - (pI + 14 - 7);
              HI.style.left = II / XI + "px"
            }!0 !== GI.overlap && KI.push({
              left: pI,
              top: CI,
              right: wI,
              bottom: CI + JI
            }), uI.classList.toggle("cm-tooltip-above", zI), uI.classList.toggle("cm-tooltip-below", !zI), GI.positioned && GI.positioned(II.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let II of this.manager.tooltipViews) II.dom.style.top = la
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Za(II, LI) {
      let eI = parseInt(II.style.left, 10);
      (isNaN(eI) || Math.abs(LI - eI) > 1) && (II.style.left = LI + "px")
    }
    const ja = UX.baseTheme({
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
      Qa = {
        x: 0,
        y: 0
      },
      ia = AI.t.define({
        enables: [Na, ja]
      }),
      Va = AI.t.define({
        combine: II => II.reduce(((II, LI) => II.concat(LI)), [])
      });
    class Ea {
      static create(II) {
        return new Ea(II)
      }
      constructor(II) {
        this.view = II, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new na(II, Va, ((II, LI) => this.createHostedView(II, LI)), (II => II.dom.remove()))
      }
      createHostedView(II, LI) {
        let eI = II.create(this.view);
        return eI.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(eI.dom, LI ? LI.dom.nextSibling : this.dom.firstChild), this.mounted && eI.mount && eI.mount(this.view), eI
      }
      mount(II) {
        for (let LI of this.manager.tooltipViews) LI.mount && LI.mount(II);
        this.mounted = !0
      }
      positioned(II) {
        for (let LI of this.manager.tooltipViews) LI.positioned && LI.positioned(II)
      }
      update(II) {
        this.manager.update(II)
      }
      destroy() {
        var II;
        for (let LI of this.manager.tooltipViews) null === (II = LI.destroy) || void 0 === II || II.call(LI)
      }
      passProp(II) {
        let LI;
        for (let eI of this.manager.tooltipViews) {
          let AI = eI[II];
          if (void 0 !== AI)
            if (void 0 === LI) LI = AI;
            else if (LI !== AI) return
        }
        return LI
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
    const xa = ia.compute([Va], (II => {
      let LI = II.facet(Va);
      return 0 === LI.length ? null : {
        pos: Math.min(...LI.map((II => II.pos))),
        end: Math.max(...LI.map((II => {
          var LI;
          return null !== (LI = II.end) && void 0 !== LI ? LI : II.pos
        }))),
        create: Ea.create,
        above: LI[0].above,
        arrow: LI.some((II => II.arrow))
      }
    }));
    class Ya {
      constructor(II, LI, eI, AI, XI) {
        this.view = II, this.source = LI, this.field = eI, this.setHover = AI, this.hoverTime = XI, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: II.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), II.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), II.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let II = Date.now() - this.lastMove.time;
        II < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - II) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: II,
          lastMove: LI
        } = this, eI = II.docView.tile.nearest(LI.target);
        if (!eI) return;
        let AI, XI = 1;
        if (eI.isWidget()) AI = eI.posAtStart;
        else {
          if (AI = II.posAtCoords(LI), null == AI) return;
          let eI = II.coordsAtPos(AI);
          if (!eI || LI.y < eI.top || LI.y > eI.bottom || LI.x < eI.left - II.defaultCharacterWidth || LI.x > eI.right + II.defaultCharacterWidth) return;
          let aI = II.bidiSpans(II.state.doc.lineAt(AI)).find((II => II.from <= AI && II.to >= AI)),
            KI = aI && aI.dir == GL.RTL ? -1 : 1;
          XI = LI.x < eI.left ? -KI : KI
        }
        let aI = this.source(II, AI, XI);
        if (null === aI || void 0 === aI ? void 0 : aI.then) {
          let LI = this.pending = {
            pos: AI
          };
          aI.then((eI => {
            this.pending == LI && (this.pending = null, !eI || Array.isArray(eI) && !eI.length || II.dispatch({
              effects: this.setHover.of(Array.isArray(eI) ? eI : [eI])
            }))
          }), (LI => RL(II.state, LI, "hover tooltip")))
        } else !aI || Array.isArray(aI) && !aI.length || II.dispatch({
          effects: this.setHover.of(Array.isArray(aI) ? aI : [aI])
        })
      }
      get tooltip() {
        let II = this.view.plugin(Na),
          LI = II ? II.manager.tooltips.findIndex((II => II.create == Ea.create)) : -1;
        return LI > -1 ? II.manager.tooltipViews[LI] : null
      }
      mousemove(II) {
        var LI, eI;
        this.lastMove = {
          x: II.clientX,
          y: II.clientY,
          target: II.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: AI,
          tooltip: XI
        } = this;
        if (AI.length && XI && ! function(II, LI) {
            let eI, {
              left: AI,
              right: XI,
              top: aI,
              bottom: KI
            } = II.getBoundingClientRect();
            if (eI = II.querySelector(".cm-tooltip-arrow")) {
              let II = eI.getBoundingClientRect();
              aI = Math.min(II.top, aI), KI = Math.max(II.bottom, KI)
            }
            return LI.clientX >= AI - ra && LI.clientX <= XI + ra && LI.clientY >= aI - ra && LI.clientY <= KI + ra
          }(XI.dom, II) || this.pending) {
          let {
            pos: XI
          } = AI[0] || this.pending, aI = null !== (eI = null === (LI = AI[0]) || void 0 === LI ? void 0 : LI.end) && void 0 !== eI ? eI : XI;
          (XI == aI ? this.view.posAtCoords(this.lastMove) == XI : function(II, LI, eI, AI, XI) {
            let aI = II.scrollDOM.getBoundingClientRect(),
              KI = II.documentTop + II.documentPadding.top + II.contentHeight;
            if (aI.left > AI || aI.right < AI || aI.top > XI || Math.min(aI.bottom, KI) < XI) return !1;
            let SI = II.posAtCoords({
              x: AI,
              y: XI
            }, !1);
            return SI >= LI && SI <= eI
          }(this.view, XI, aI, II.clientX, II.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(II) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: LI
        } = this;
        if (LI.length) {
          let {
            tooltip: LI
          } = this;
          LI && LI.dom.contains(II.relatedTarget) ? this.watchTooltipLeave(LI.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(II) {
        let LI = eI => {
          II.removeEventListener("mouseleave", LI), this.active.length && !this.view.dom.contains(eI.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        II.addEventListener("mouseleave", LI)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const ra = 4;

    function Ra(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eI = AI.F.define(),
        XI = AI.J.define({
          create: () => [],
          update(II, XI) {
            if (II.length && (LI.hideOnChange && (XI.docChanged || XI.selection) ? II = [] : LI.hideOn && (II = II.filter((II => !LI.hideOn(XI, II)))), XI.docChanged)) {
              let LI = [];
              for (let eI of II) {
                let II = XI.changes.mapPos(eI.pos, -1, AI.v.TrackDel);
                if (null != II) {
                  let AI = Object.assign(Object.create(null), eI);
                  AI.pos = II, null != AI.end && (AI.end = XI.changes.mapPos(AI.end)), LI.push(AI)
                }
              }
              II = LI
            }
            for (let LI of XI.effects) LI.is(eI) && (II = LI.value), LI.is(ta) && (II = []);
            return II
          },
          provide: II => Va.from(II)
        });
      return {
        active: XI,
        extension: [XI, PL.define((AI => new Ya(AI, II, XI, eI, LI.hoverTime || 300))), xa]
      }
    }

    function qa(II, LI) {
      let eI = II.plugin(Na);
      if (!eI) return null;
      let AI = eI.manager.tooltips.indexOf(LI);
      return AI < 0 ? null : eI.manager.tooltipViews[AI]
    }
    const ta = AI.F.define();
    const ga = AI.t.define({
      combine(II) {
        let LI, eI;
        for (let AI of II) LI = LI || AI.topContainer, eI = eI || AI.bottomContainer;
        return {
          topContainer: LI,
          bottomContainer: eI
        }
      }
    });

    function Pa(II, LI) {
      let eI = II.plugin(ba),
        AI = eI ? eI.specs.indexOf(LI) : -1;
      return AI > -1 ? eI.panels[AI] : null
    }
    const ba = PL.fromClass(class {
      constructor(II) {
        this.input = II.state.facet(IK), this.specs = this.input.filter((II => II)), this.panels = this.specs.map((LI => LI(II)));
        let LI = II.state.facet(ga);
        this.top = new ka(II, !0, LI.topContainer), this.bottom = new ka(II, !1, LI.bottomContainer), this.top.sync(this.panels.filter((II => II.top))), this.bottom.sync(this.panels.filter((II => !II.top)));
        for (let eI of this.panels) eI.dom.classList.add("cm-panel"), eI.mount && eI.mount()
      }
      update(II) {
        let LI = II.state.facet(ga);
        this.top.container != LI.topContainer && (this.top.sync([]), this.top = new ka(II.view, !0, LI.topContainer)), this.bottom.container != LI.bottomContainer && (this.bottom.sync([]), this.bottom = new ka(II.view, !1, LI.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let eI = II.state.facet(IK);
        if (eI != this.input) {
          let LI = eI.filter((II => II)),
            AI = [],
            XI = [],
            aI = [],
            KI = [];
          for (let eI of LI) {
            let LI, SI = this.specs.indexOf(eI);
            SI < 0 ? (LI = eI(II.view), KI.push(LI)) : (LI = this.panels[SI], LI.update && LI.update(II)), AI.push(LI), (LI.top ? XI : aI).push(LI)
          }
          this.specs = LI, this.panels = AI, this.top.sync(XI), this.bottom.sync(aI);
          for (let II of KI) II.dom.classList.add("cm-panel"), II.mount && II.mount()
        } else
          for (let AI of this.panels) AI.update && AI.update(II)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: II => UX.scrollMargins.of((LI => {
        let eI = LI.plugin(II);
        return eI && {
          top: eI.top.scrollMargin(),
          bottom: eI.bottom.scrollMargin()
        }
      }))
    });
    class ka {
      constructor(II, LI, eI) {
        this.view = II, this.top = LI, this.container = eI, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(II) {
        for (let LI of this.panels) LI.destroy && II.indexOf(LI) < 0 && LI.destroy();
        this.panels = II, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let II = this.container || this.view.dom;
          II.insertBefore(this.dom, this.top ? II.firstChild : null)
        }
        let II = this.dom.firstChild;
        for (let LI of this.panels)
          if (LI.dom.parentNode == this.dom) {
            for (; II != LI.dom;) II = oa(II);
            II = II.nextSibling
          } else this.dom.insertBefore(LI.dom, II);
        for (; II;) II = oa(II)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let II of this.classes.split(" ")) II && this.container.classList.remove(II);
          for (let II of (this.classes = this.view.themeClasses).split(" ")) II && this.container.classList.add(II)
        }
      }
    }

    function oa(II) {
      let LI = II.nextSibling;
      return II.remove(), LI
    }
    const IK = AI.t.define({
      enables: ba
    });

    function LK(II, LI) {
      let eI, XI = new Promise((II => eI = II)),
        aI = II => function(II, LI, eI) {
          let AI = LI.content ? LI.content(II, (() => KI(null))) : null;
          if (!AI) {
            if (AI = (0, yI.b)("form"), LI.input) {
              let II = (0, yI.b)("input", LI.input);
              /^(text|password|number|email|tel|url)$/.test(II.type) && II.classList.add("cm-textfield"), II.name || (II.name = "input"), AI.appendChild((0, yI.b)("label", (LI.label || "") + ": ", II))
            } else AI.appendChild(document.createTextNode(LI.label || ""));
            AI.appendChild(document.createTextNode(" ")), AI.appendChild((0, yI.b)("button", {
              class: "cm-button",
              type: "submit"
            }, LI.submitLabel || "OK"))
          }
          let XI = "FORM" == AI.nodeName ? [AI] : AI.querySelectorAll("form");
          for (let SI = 0; SI < XI.length; SI++) {
            let II = XI[SI];
            II.addEventListener("keydown", (LI => {
              27 == LI.keyCode ? (LI.preventDefault(), KI(null)) : 13 == LI.keyCode && (LI.preventDefault(), KI(II))
            })), II.addEventListener("submit", (LI => {
              LI.preventDefault(), KI(II)
            }))
          }
          let aI = (0, yI.b)("div", AI, (0, yI.b)("button", {
            onclick: () => KI(null),
            "aria-label": II.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          LI.class && (aI.className = LI.class);

          function KI(LI) {
            aI.contains(aI.ownerDocument.activeElement) && II.focus(), eI(LI)
          }
          return aI.classList.add("cm-dialog"), {
            dom: aI,
            top: LI.top,
            mount: () => {
              if (LI.focus) {
                let II;
                II = "string" == typeof LI.focus ? AI.querySelector(LI.focus) : AI.querySelector("input") || AI.querySelector("button"), II && "select" in II ? II.select() : II && "focus" in II && II.focus()
              }
            }
          }
        }(II, LI, eI);
      II.state.field(eK, !1) ? II.dispatch({
        effects: AK.of(aI)
      }) : II.dispatch({
        effects: AI.F.appendConfig.of(eK.init((() => [aI])))
      });
      let KI = XK.of(aI);
      return {
        close: KI,
        result: XI.then((LI => ((II.win.queueMicrotask || (LI => II.win.setTimeout(LI, 10)))((() => {
          II.state.field(eK).indexOf(aI) > -1 && II.dispatch({
            effects: KI
          })
        })), LI)))
      }
    }
    const eK = AI.J.define({
        create: () => [],
        update(II, LI) {
          for (let eI of LI.effects) eI.is(AK) ? II = [eI.value].concat(II) : eI.is(XK) && (II = II.filter((II => II != eI.value)));
          return II
        },
        provide: II => IK.computeN([II], (LI => LI.field(II)))
      }),
      AK = AI.F.define(),
      XK = AI.F.define();
    class aK extends AI.D {
      compare(II) {
        return this == II || this.constructor == II.constructor && this.eq(II)
      }
      eq(II) {
        return !1
      }
      destroy(II) {}
    }
    aK.prototype.elementClass = "", aK.prototype.toDOM = void 0, aK.prototype.mapMode = AI.v.TrackBefore, aK.prototype.startSide = aK.prototype.endSide = -1, aK.prototype.point = !0;
    const KK = AI.t.define(),
      SK = AI.t.define(),
      fK = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => AI.B.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      GK = AI.t.define();

    function uK(II) {
      return [TK(), GK.of({
        ...fK,
        ...II
      })]
    }
    const yK = AI.t.define({
      combine: II => II.some((II => II))
    });

    function TK(II) {
      let LI = [HK];
      return II && !1 === II.fixed && LI.push(yK.of(!0)), LI
    }
    const HK = PL.fromClass(class {
      constructor(II) {
        this.view = II, this.domAfter = null, this.prevViewport = II.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = II.state.facet(GK).map((LI => new BK(II, LI))), this.fixed = !II.state.facet(yK);
        for (let LI of this.gutters) "after" == LI.config.side ? this.getDOMAfter().appendChild(LI.dom) : this.dom.appendChild(LI.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), II.scrollDOM.insertBefore(this.dom, II.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(II) {
        if (this.updateGutters(II)) {
          let LI = this.prevViewport,
            eI = II.view.viewport,
            AI = Math.min(LI.to, eI.to) - Math.max(LI.from, eI.from);
          this.syncGutters(AI < .8 * (eI.to - eI.from))
        }
        if (II.geometryChanged) {
          let II = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = II, this.domAfter && (this.domAfter.style.minHeight = II)
        }
        this.view.state.facet(yK) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = II.view.viewport
      }
      syncGutters(II) {
        let LI = this.dom.nextSibling;
        II && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let eI = AI.B.iter(this.view.state.facet(KK), this.view.viewport.from),
          XI = [],
          aI = this.gutters.map((II => new JK(II, this.view.viewport, -this.view.documentPadding.top)));
        for (let AI of this.view.viewportLineBlocks)
          if (XI.length && (XI = []), Array.isArray(AI.type)) {
            let II = !0;
            for (let LI of AI.type)
              if (LI.type == nI.Text && II) {
                cK(eI, XI, LI.from);
                for (let II of aI) II.line(this.view, LI, XI);
                II = !1
              } else if (LI.widget)
              for (let II of aI) II.widget(this.view, LI)
          } else if (AI.type == nI.Text) {
          cK(eI, XI, AI.from);
          for (let II of aI) II.line(this.view, AI, XI)
        } else if (AI.widget)
          for (let II of aI) II.widget(this.view, AI);
        for (let AI of aI) AI.finish();
        II && (this.view.scrollDOM.insertBefore(this.dom, LI), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(II) {
        let LI = II.startState.facet(GK),
          eI = II.state.facet(GK),
          XI = II.docChanged || II.heightChanged || II.viewportChanged || !AI.B.eq(II.startState.facet(KK), II.state.facet(KK), II.view.viewport.from, II.view.viewport.to);
        if (LI == eI)
          for (let AI of this.gutters) AI.update(II) && (XI = !0);
        else {
          XI = !0;
          let AI = [];
          for (let XI of eI) {
            let eI = LI.indexOf(XI);
            eI < 0 ? AI.push(new BK(this.view, XI)) : (this.gutters[eI].update(II), AI.push(this.gutters[eI]))
          }
          for (let II of this.gutters) II.dom.remove(), AI.indexOf(II) < 0 && II.destroy();
          for (let II of AI) "after" == II.config.side ? this.getDOMAfter().appendChild(II.dom) : this.dom.appendChild(II.dom);
          this.gutters = AI
        }
        return XI
      }
      destroy() {
        for (let II of this.gutters) II.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: II => UX.scrollMargins.of((LI => {
        let eI = LI.plugin(II);
        if (!eI || 0 == eI.gutters.length || !eI.fixed) return null;
        let AI = eI.dom.offsetWidth * LI.scaleX,
          XI = eI.domAfter ? eI.domAfter.offsetWidth * LI.scaleX : 0;
        return LI.textDirection == GL.LTR ? {
          left: AI,
          right: XI
        } : {
          right: AI,
          left: XI
        }
      }))
    });

    function vK(II) {
      return Array.isArray(II) ? II : [II]
    }

    function cK(II, LI, eI) {
      for (; II.value && II.from <= eI;) II.from == eI && LI.push(II.value), II.next()
    }
    class JK {
      constructor(II, LI, eI) {
        this.gutter = II, this.height = eI, this.i = 0, this.cursor = AI.B.iter(II.markers, LI.from)
      }
      addElement(II, LI, eI) {
        let {
          gutter: AI
        } = this, XI = (LI.top - this.height) / II.scaleY, aI = LI.height / II.scaleY;
        if (this.i == AI.elements.length) {
          let LI = new hK(II, aI, XI, eI);
          AI.elements.push(LI), AI.dom.appendChild(LI.dom)
        } else AI.elements[this.i].update(II, aI, XI, eI);
        this.height = LI.bottom, this.i++
      }
      line(II, LI, eI) {
        let AI = [];
        cK(this.cursor, AI, LI.from), eI.length && (AI = AI.concat(eI));
        let XI = this.gutter.config.lineMarker(II, LI, AI);
        XI && AI.unshift(XI);
        let aI = this.gutter;
        (0 != AI.length || aI.config.renderEmptyElements) && this.addElement(II, LI, AI)
      }
      widget(II, LI) {
        let eI = this.gutter.config.widgetMarker(II, LI.widget, LI),
          AI = eI ? [eI] : null;
        for (let XI of II.state.facet(SK)) {
          let eI = XI(II, LI.widget, LI);
          eI && (AI || (AI = [])).push(eI)
        }
        AI && this.addElement(II, LI, AI)
      }
      finish() {
        let II = this.gutter;
        for (; II.elements.length > this.i;) {
          let LI = II.elements.pop();
          II.dom.removeChild(LI.dom), LI.destroy()
        }
      }
    }
    class BK {
      constructor(II, LI) {
        this.view = II, this.config = LI, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let eI in LI.domEventHandlers) this.dom.addEventListener(eI, (AI => {
          let XI, aI = AI.target;
          if (aI != this.dom && this.dom.contains(aI)) {
            for (; aI.parentNode != this.dom;) aI = aI.parentNode;
            let II = aI.getBoundingClientRect();
            XI = (II.top + II.bottom) / 2
          } else XI = AI.clientY;
          let KI = II.lineBlockAtHeight(XI - II.documentTop);
          LI.domEventHandlers[eI](II, KI, AI) && AI.preventDefault()
        }));
        this.markers = vK(LI.markers(II)), LI.initialSpacer && (this.spacer = new hK(II, 0, 0, [LI.initialSpacer(II)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(II) {
        let LI = this.markers;
        if (this.markers = vK(this.config.markers(II.view)), this.spacer && this.config.updateSpacer) {
          let LI = this.config.updateSpacer(this.spacer.markers[0], II);
          LI != this.spacer.markers[0] && this.spacer.update(II.view, 0, 0, [LI])
        }
        let eI = II.view.viewport;
        return !AI.B.eq(this.markers, LI, eI.from, eI.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(II)
      }
      destroy() {
        for (let II of this.elements) II.destroy()
      }
    }
    class hK {
      constructor(II, LI, eI, AI) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(II, LI, eI, AI)
      }
      update(II, LI, eI, AI) {
        this.height != LI && (this.height = LI, this.dom.style.height = LI + "px"), this.above != eI && (this.dom.style.marginTop = (this.above = eI) ? eI + "px" : ""),
          function(II, LI) {
            if (II.length != LI.length) return !1;
            for (let eI = 0; eI < II.length; eI++)
              if (!II[eI].compare(LI[eI])) return !1;
            return !0
          }(this.markers, AI) || this.setMarkers(II, AI)
      }
      setMarkers(II, LI) {
        let eI = "cm-gutterElement",
          AI = this.dom.firstChild;
        for (let XI = 0, aI = 0;;) {
          let KI = aI,
            SI = XI < LI.length ? LI[XI++] : null,
            fI = !1;
          if (SI) {
            let II = SI.elementClass;
            II && (eI += " " + II);
            for (let LI = aI; LI < this.markers.length; LI++)
              if (this.markers[LI].compare(SI)) {
                KI = LI, fI = !0;
                break
              }
          } else KI = this.markers.length;
          for (; aI < KI;) {
            let II = this.markers[aI++];
            if (II.toDOM) {
              II.destroy(AI);
              let LI = AI.nextSibling;
              AI.remove(), AI = LI
            }
          }
          if (!SI) break;
          SI.toDOM && (fI ? AI = AI.nextSibling : this.dom.insertBefore(SI.toDOM(II), AI)), fI && aI++
        }
        this.dom.className = eI, this.markers = LI
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const pK = AI.t.define(),
      zK = AI.t.define(),
      dK = AI.t.define({
        combine: II => (0, AI.V)(II, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(II, LI) {
            let eI = Object.assign({}, II);
            for (let AI in LI) {
              let II = eI[AI],
                XI = LI[AI];
              eI[AI] = II ? (LI, eI, AI) => II(LI, eI, AI) || XI(LI, eI, AI) : XI
            }
            return eI
          }
        })
      });
    class CK extends aK {
      constructor(II) {
        super(), this.number = II
      }
      eq(II) {
        return this.number == II.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function wK(II, LI) {
      return II.state.facet(dK).formatNumber(LI, II.state)
    }
    const mK = GK.compute([dK], (II => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: II => II.state.facet(pK),
      lineMarker: (II, LI, eI) => eI.some((II => II.toDOM)) ? null : new CK(wK(II, II.state.doc.lineAt(LI.from).number)),
      widgetMarker: (II, LI, eI) => {
        for (let AI of II.state.facet(zK)) {
          let XI = AI(II, LI, eI);
          if (XI) return XI
        }
        return null
      },
      lineMarkerChange: II => II.startState.facet(dK) != II.state.facet(dK),
      initialSpacer: II => new CK(wK(II, sK(II.state.doc.lines))),
      updateSpacer(II, LI) {
        let eI = wK(LI.view, sK(LI.view.state.doc.lines));
        return eI == II.number ? II : new CK(eI)
      },
      domEventHandlers: II.facet(dK).domEventHandlers,
      side: "before"
    })));

    function UK() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [dK.of(II), TK(), mK]
    }

    function sK(II) {
      let LI = 9;
      for (; LI < II;) LI = 10 * LI + 9;
      return LI
    }
    const WK = new class extends aK {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      FK = KK.compute(["selection"], (II => {
        let LI = [],
          eI = -1;
        for (let AI of II.selection.cT) {
          let XI = II.doc.lineAt(AI.head).from;
          XI > eI && (eI = XI, LI.push(WK.range(XI)))
        }
        return AI.B.of(LI)
      }));

    function lK() {
      return FK
    }
  },
  54709: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      g: () => HI,
      i: () => KI,
      k: () => uI,
      m: () => GI,
      p: () => OI,
      q: () => NI,
      r: () => MI,
      t: () => vI
    });
    const AI = 1024;
    let XI = 0;
    class aI {
      constructor(II, LI) {
        this.from = II, this.to = LI
      }
    }
    class KI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = XI++, this.perNode = !!II.perNode, this.deserialize = II.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = II.combine || null
      }
      add(II) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof II && (II = GI.match(II)), LI => {
          let eI = II(LI);
          return void 0 === eI ? null : [this, eI]
        }
      }
    }
    KI.closedBy = new KI({
      deserialize: II => II.split(" ")
    }), KI.openedBy = new KI({
      deserialize: II => II.split(" ")
    }), KI.group = new KI({
      deserialize: II => II.split(" ")
    }), KI.isolate = new KI({
      deserialize: II => {
        if (II && "rtl" != II && "ltr" != II && "auto" != II) throw new RangeError("Invalid value for isolate: " + II);
        return II || "auto"
      }
    }), KI.contextHash = new KI({
      perNode: !0
    }), KI.lookAhead = new KI({
      perNode: !0
    }), KI.mounted = new KI({
      perNode: !0
    });
    class SI {
      constructor(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = II, this.overlay = LI, this.parser = eI, this.bracketed = AI
      }
      static get(II) {
        return II && II.props && II.props[KI.mounted.id]
      }
    }
    const fI = Object.create(null);
    class GI {
      constructor(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = II, this.props = LI, this.id = eI, this.flags = AI
      }
      static define(II) {
        let LI = II.props && II.props.length ? Object.create(null) : fI,
          eI = (II.top ? 1 : 0) | (II.skipped ? 2 : 0) | (II.error ? 4 : 0) | (null == II.name ? 8 : 0),
          AI = new GI(II.name || "", LI, II.id, eI);
        if (II.props)
          for (let XI of II.props)
            if (Array.isArray(XI) || (XI = XI(AI)), XI) {
              if (XI[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              LI[XI[0].id] = XI[1]
            } return AI
      }
      prop(II) {
        return this.props[II.id]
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
      is(II) {
        if ("string" == typeof II) {
          if (this.name == II) return !0;
          let LI = this.prop(KI.group);
          return !!LI && LI.indexOf(II) > -1
        }
        return this.id == II
      }
      static match(II) {
        let LI = Object.create(null);
        for (let eI in II)
          for (let AI of eI.split(" ")) LI[AI] = II[eI];
        return II => {
          for (let eI = II.prop(KI.group), AI = -1; AI < (eI ? eI.length : 0); AI++) {
            let XI = LI[AI < 0 ? II.name : eI[AI]];
            if (XI) return XI
          }
        }
      }
    }
    GI.none = new GI("", Object.create(null), 0, 8);
    class uI {
      constructor(II) {
        this.types = II;
        for (let LI = 0; LI < II.length; LI++)
          if (II[LI].id != LI) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let II = [];
        for (var LI = arguments.length, eI = new Array(LI), AI = 0; AI < LI; AI++) eI[AI] = arguments[AI];
        for (let XI of this.types) {
          let LI = null;
          for (let II of eI) {
            let eI = II(XI);
            if (eI) {
              LI || (LI = Object.assign({}, XI.props));
              let II = eI[1],
                AI = eI[0];
              AI.combine && AI.id in LI && (II = AI.combine(LI[AI.id], II)), LI[AI.id] = II
            }
          }
          II.push(LI ? new GI(XI.name, LI, XI.id, XI.flags) : XI)
        }
        return new uI(II)
      }
    }
    const yI = new WeakMap,
      TI = new WeakMap;
    var HI;
    ! function(II) {
      II[II.ExcludeBuffers = 1] = "ExcludeBuffers", II[II.IncludeAnonymous = 2] = "IncludeAnonymous", II[II.IgnoreMounts = 4] = "IgnoreMounts", II[II.IgnoreOverlays = 8] = "IgnoreOverlays", II[II.EnterBracketed = 16] = "EnterBracketed"
    }(HI || (HI = {}));
    class vI {
      constructor(II, LI, eI, AI, XI) {
        if (this.type = II, this.children = LI, this.positions = eI, this.length = AI, this.props = null, XI && XI.length) {
          this.props = Object.create(null);
          for (let [II, LI] of XI) this.props["number" == typeof II ? II : II.id] = LI
        }
      }
      toString() {
        let II = SI.get(this);
        if (II && !II.overlay) return II.tree.toString();
        let LI = "";
        for (let eI of this.children) {
          let II = eI.toString();
          II && (LI && (LI += ","), LI += II)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (LI.length ? "(" + LI + ")" : "") : LI
      }
      cursor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new WI(this.topNode, II)
      }
      cursorAt(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eI = yI.get(this) || this.topNode,
          AI = new WI(eI);
        return AI.moveTo(II, LI), yI.set(this, AI._tree), AI
      }
      get topNode() {
        return new zI(this, 0, 0, null)
      }
      resolve(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eI = hI(yI.get(this) || this.topNode, II, LI, !1);
        return yI.set(this, eI), eI
      }
      resolveInner(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eI = hI(TI.get(this) || this.topNode, II, LI, !0);
        return TI.set(this, eI), eI
      }
      resolveStack(II) {
        return function(II, LI, eI) {
          let AI = II.resolveInner(LI, eI),
            XI = null;
          for (let aI = AI instanceof zI ? AI : AI.context.parent; aI; aI = aI.parent)
            if (aI.index < 0) {
              let II = aI.parent;
              (XI || (XI = [AI])).push(II.resolve(LI, eI)), aI = II
            } else {
              let II = SI.get(aI.tree);
              if (II && II.overlay && II.overlay[0].from <= LI && II.overlay[II.overlay.length - 1].to >= LI) {
                let KI = new zI(II.tree, II.overlay[0].from + aI.from, -1, aI);
                (XI || (XI = [AI])).push(hI(KI, LI, eI, !1))
              }
            } return XI ? UI(XI) : AI
        }(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(II) {
        let {
          enter: LI,
          leave: eI,
          from: AI = 0,
          to: XI = this.length
        } = II, aI = II.mode || 0, KI = (aI & HI.IncludeAnonymous) > 0;
        for (let SI = this.cursor(aI | HI.IncludeAnonymous);;) {
          let II = !1;
          if (SI.from <= XI && SI.to >= AI && (!KI && SI.type.isAnonymous || !1 !== LI(SI))) {
            if (SI.firstChild()) continue;
            II = !0
          }
          for (; II && eI && (KI || !SI.type.isAnonymous) && eI(SI), !SI.nextSibling();) {
            if (!SI.parent()) return;
            II = !0
          }
        }
      }
      prop(II) {
        return II.perNode ? this.props ? this.props[II.id] : void 0 : this.type.prop(II)
      }
      get propValues() {
        let II = [];
        if (this.props)
          for (let LI in this.props) II.push([+LI, this.props[LI]]);
        return II
      }
      balance() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : DI(GI.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((II, LI, eI) => new vI(this.type, II, LI, eI, this.propValues)), II.makeTree || ((II, LI, eI) => new vI(GI.none, II, LI, eI)))
      }
      static build(II) {
        return function(II) {
          var LI;
          let {
            buffer: eI,
            nodeSet: XI,
            maxBufferLength: aI = AI,
            reused: SI = [],
            minRepeatType: fI = XI.types.length
          } = II, GI = Array.isArray(eI) ? new cI(eI, eI.length) : eI, uI = XI.types, yI = 0, TI = 0;

          function HI(II, LI, eI, AI, KI, vI) {
            let {
              id: cI,
              start: wI,
              end: mI,
              size: UI
            } = GI, sI = TI, WI = yI;
            if (UI < 0) {
              if (GI.next(), -1 == UI) {
                let LI = SI[cI];
                return eI.push(LI), void AI.push(wI - II)
              }
              if (-3 == UI) return void(yI = cI);
              if (-4 == UI) return void(TI = cI);
              throw new RangeError(`Unrecognized record size: ${UI}`)
            }
            let FI, lI, nI = uI[cI],
              OI = wI - II;
            if (mI - wI <= aI && (lI = dI(GI.pos - LI, KI))) {
              let LI = new Uint16Array(lI.size - lI.skip),
                eI = GI.pos - lI.size,
                AI = LI.length;
              for (; GI.pos > eI;) AI = CI(lI.start, LI, AI);
              FI = new JI(LI, mI - lI.start, XI), OI = lI.start - II
            } else {
              let II = GI.pos - UI;
              GI.next();
              let LI = [],
                eI = [],
                AI = cI >= fI ? cI : -1,
                XI = 0,
                KI = mI;
              for (; GI.pos > II;) AI >= 0 && GI.id == AI && GI.size >= 0 ? (GI.end <= KI - aI && (pI(LI, eI, wI, XI, GI.end, KI, AI, sI, WI), XI = LI.length, KI = GI.end), GI.next()) : vI > 2500 ? BI(wI, II, LI, eI) : HI(wI, II, LI, eI, AI, vI + 1);
              if (AI >= 0 && XI > 0 && XI < LI.length && pI(LI, eI, wI, XI, wI, KI, AI, sI, WI), LI.reverse(), eI.reverse(), AI > -1 && XI > 0) {
                let II = hI(nI, WI);
                FI = DI(nI, LI, eI, 0, LI.length, 0, mI - wI, II, II)
              } else FI = zI(nI, LI, eI, mI - wI, sI - mI, WI)
            }
            eI.push(FI), AI.push(OI)
          }

          function BI(II, LI, eI, AI) {
            let KI = [],
              SI = 0,
              fI = -1;
            for (; GI.pos > LI;) {
              let {
                id: II,
                start: LI,
                end: eI,
                size: AI
              } = GI;
              if (AI > 4) GI.next();
              else {
                if (fI > -1 && LI < fI) break;
                fI < 0 && (fI = eI - aI), KI.push(II, LI, eI), SI++, GI.next()
              }
            }
            if (SI) {
              let LI = new Uint16Array(4 * SI),
                aI = KI[KI.length - 2];
              for (let II = KI.length - 3, eI = 0; II >= 0; II -= 3) LI[eI++] = KI[II], LI[eI++] = KI[II + 1] - aI, LI[eI++] = KI[II + 2] - aI, LI[eI++] = eI;
              eI.push(new JI(LI, KI[2] - aI, XI)), AI.push(aI - II)
            }
          }

          function hI(II, LI) {
            return (eI, AI, XI) => {
              let aI, SI, fI = 0,
                GI = eI.length - 1;
              if (GI >= 0 && (aI = eI[GI]) instanceof vI) {
                if (!GI && aI.type == II && aI.length == XI) return aI;
                (SI = aI.prop(KI.lookAhead)) && (fI = AI[GI] + aI.length + SI)
              }
              return zI(II, eI, AI, XI, fI, LI)
            }
          }

          function pI(II, LI, eI, AI, aI, KI, SI, fI, GI) {
            let uI = [],
              yI = [];
            for (; II.length > AI;) uI.push(II.pop()), yI.push(LI.pop() + eI - aI);
            II.push(zI(XI.types[SI], uI, yI, KI - aI, fI - KI, GI)), LI.push(aI - eI)
          }

          function zI(II, LI, eI, AI, XI, aI, SI) {
            if (aI) {
              let II = [KI.contextHash, aI];
              SI = SI ? [II].concat(SI) : [II]
            }
            if (XI > 25) {
              let II = [KI.lookAhead, XI];
              SI = SI ? [II].concat(SI) : [II]
            }
            return new vI(II, LI, eI, AI, SI)
          }

          function dI(II, LI) {
            let eI = GI.fork(),
              AI = 0,
              XI = 0,
              KI = 0,
              SI = eI.end - aI,
              uI = {
                size: 0,
                start: 0,
                skip: 0
              };
            II: for (let aI = eI.pos - II; eI.pos > aI;) {
              let II = eI.size;
              if (eI.id == LI && II >= 0) {
                uI.size = AI, uI.start = XI, uI.skip = KI, KI += 4, AI += 4, eI.next();
                continue
              }
              let GI = eI.pos - II;
              if (II < 0 || GI < aI || eI.start < SI) break;
              let yI = eI.id >= fI ? 4 : 0,
                TI = eI.start;
              for (eI.next(); eI.pos > GI;) {
                if (eI.size < 0) {
                  if (-3 != eI.size && -4 != eI.size) break II;
                  yI += 4
                } else eI.id >= fI && (yI += 4);
                eI.next()
              }
              XI = TI, AI += II, KI += yI
            }
            return (LI < 0 || AI == II) && (uI.size = AI, uI.start = XI, uI.skip = KI), uI.size > 4 ? uI : void 0
          }

          function CI(II, LI, eI) {
            let {
              id: AI,
              start: XI,
              end: aI,
              size: KI
            } = GI;
            if (GI.next(), KI >= 0 && AI < fI) {
              let SI = eI;
              if (KI > 4) {
                let AI = GI.pos - (KI - 4);
                for (; GI.pos > AI;) eI = CI(II, LI, eI)
              }
              LI[--eI] = SI, LI[--eI] = aI - II, LI[--eI] = XI - II, LI[--eI] = AI
            } else - 3 == KI ? yI = AI : -4 == KI && (TI = AI);
            return eI
          }
          let wI = [],
            mI = [];
          for (; GI.pos > 0;) HI(II.start || 0, II.bufferStart || 0, wI, mI, -1, 0);
          let UI = null !== (LI = II.length) && void 0 !== LI ? LI : wI.length ? mI[0] + wI[0].length : 0;
          return new vI(uI[II.topID], wI.reverse(), mI.reverse(), UI)
        }(II)
      }
    }
    vI.empty = new vI(GI.none, [], [], 0);
    class cI {
      constructor(II, LI) {
        this.buffer = II, this.index = LI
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
        return new cI(this.buffer, this.index)
      }
    }
    class JI {
      constructor(II, LI, eI) {
        this.buffer = II, this.length = LI, this.set = eI
      }
      get type() {
        return GI.none
      }
      toString() {
        let II = [];
        for (let LI = 0; LI < this.buffer.length;) II.push(this.childString(LI)), LI = this.buffer[LI + 3];
        return II.join(",")
      }
      childString(II) {
        let LI = this.buffer[II],
          eI = this.buffer[II + 3],
          AI = this.set.types[LI],
          XI = AI.name;
        if (/\W/.test(XI) && !AI.isError && (XI = JSON.stringify(XI)), eI == (II += 4)) return XI;
        let aI = [];
        for (; II < eI;) aI.push(this.childString(II)), II = this.buffer[II + 3];
        return XI + "(" + aI.join(",") + ")"
      }
      findChild(II, LI, eI, AI, XI) {
        let {
          buffer: aI
        } = this, KI = -1;
        for (let SI = II; SI != LI && !(BI(XI, AI, aI[SI + 1], aI[SI + 2]) && (KI = SI, eI > 0)); SI = aI[SI + 3]);
        return KI
      }
      slice(II, LI, eI) {
        let AI = this.buffer,
          XI = new Uint16Array(LI - II),
          aI = 0;
        for (let KI = II, SI = 0; KI < LI;) {
          XI[SI++] = AI[KI++], XI[SI++] = AI[KI++] - eI;
          let LI = XI[SI++] = AI[KI++] - eI;
          XI[SI++] = AI[KI++] - II, aI = Math.max(aI, LI)
        }
        return new JI(XI, aI, this.set)
      }
    }

    function BI(II, LI, eI, AI) {
      switch (II) {
        case -2:
          return eI < LI;
        case -1:
          return AI >= LI && eI < LI;
        case 0:
          return eI < LI && AI > LI;
        case 1:
          return eI <= LI && AI > LI;
        case 2:
          return AI > LI;
        case 4:
          return !0
      }
    }

    function hI(II, LI, eI, AI) {
      for (var XI; II.from == II.to || (eI < 1 ? II.from >= LI : II.from > LI) || (eI > -1 ? II.to <= LI : II.to < LI);) {
        let LI = !AI && II instanceof zI && II.index < 0 ? null : II.parent;
        if (!LI) return II;
        II = LI
      }
      let aI = AI ? 0 : HI.IgnoreOverlays;
      if (AI)
        for (let KI = II, SI = KI.parent; SI; KI = SI, SI = KI.parent) KI instanceof zI && KI.index < 0 && (null === (XI = SI.enter(LI, eI, aI)) || void 0 === XI ? void 0 : XI.from) != KI.from && (II = SI);
      for (;;) {
        let AI = II.enter(LI, eI, aI);
        if (!AI) return II;
        II = AI
      }
    }
    class pI {
      cursor() {
        return new WI(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(II) {
        let LI = dI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return LI.length ? LI[0] : null
      }
      getChildren(II) {
        return dI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(II) {
        return hI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(II) {
        return hI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(II) {
        return CI(this.parent, II)
      }
      enterUnfinishedNodesBefore(II) {
        let LI = this.childBefore(II),
          eI = this;
        for (; LI;) {
          let II = LI.lastChild;
          if (!II || II.to != LI.to) break;
          II.type.isError && II.from == II.to ? (eI = LI, LI = II.prevSibling) : LI = II
        }
        return eI
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class zI extends pI {
      constructor(II, LI, eI, AI) {
        super(), this._tree = II, this.from = LI, this.index = eI, this._parent = AI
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
      nextChild(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let aI = this;;) {
          for (let {
              children: KI,
              positions: fI
            } = aI._tree, GI = LI > 0 ? KI.length : -1; II != GI; II += LI) {
            let GI, uI = KI[II],
              yI = fI[II] + aI.from;
            if (XI & HI.EnterBracketed && uI instanceof vI && (GI = SI.get(uI)) && !GI.overlay && GI.bracketed && eI >= yI && eI <= yI + uI.length || BI(AI, eI, yI, yI + uI.length))
              if (uI instanceof JI) {
                if (XI & HI.ExcludeBuffers) continue;
                let KI = uI.findChild(0, uI.buffer.length, LI, eI - yI, AI);
                if (KI > -1) return new mI(new wI(aI, uI, II, yI), null, KI)
              } else if (XI & HI.IncludeAnonymous || !uI.type.isAnonymous || FI(uI)) {
              let KI;
              if (!(XI & HI.IgnoreMounts) && (KI = SI.get(uI)) && !KI.overlay) return new zI(KI.tree, yI, II, aI);
              let fI = new zI(uI, yI, II, aI);
              return XI & HI.IncludeAnonymous || !fI.type.isAnonymous ? fI : fI.nextChild(LI < 0 ? uI.children.length - 1 : 0, LI, eI, AI, XI)
            }
          }
          if (XI & HI.IncludeAnonymous || !aI.type.isAnonymous) return null;
          if (II = aI.index >= 0 ? aI.index + LI : LI < 0 ? -1 : aI._parent._tree.children.length, aI = aI._parent, !aI) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(II) {
        return this.nextChild(0, 1, II, 2)
      }
      childBefore(II) {
        return this.nextChild(this._tree.children.length - 1, -1, II, -2)
      }
      prop(II) {
        return this._tree.prop(II)
      }
      enter(II, LI) {
        let eI, AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(AI & HI.IgnoreOverlays) && (eI = SI.get(this._tree)) && eI.overlay) {
          let XI = II - this.from,
            aI = AI & HI.EnterBracketed && eI.bracketed;
          for (let {
              from: II,
              to: AI
            }
            of eI.overlay)
            if ((LI > 0 || aI ? II <= XI : II < XI) && (LI < 0 || aI ? AI >= XI : AI > XI)) return new zI(eI.tree, eI.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, II, LI, AI)
      }
      nextSignificantParent() {
        let II = this;
        for (; II.type.isAnonymous && II._parent;) II = II._parent;
        return II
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

    function dI(II, LI, eI, AI) {
      let XI = II.cursor(),
        aI = [];
      if (!XI.firstChild()) return aI;
      if (null != eI)
        for (let KI = !1; !KI;)
          if (KI = XI.type.is(eI), !XI.nextSibling()) return aI;
      for (;;) {
        if (null != AI && XI.type.is(AI)) return aI;
        if (XI.type.is(LI) && aI.push(XI.node), !XI.nextSibling()) return null == AI ? aI : []
      }
    }

    function CI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI.length - 1;
      for (let AI = II; eI >= 0; AI = AI.parent) {
        if (!AI) return !1;
        if (!AI.type.isAnonymous) {
          if (LI[eI] && LI[eI] != AI.name) return !1;
          eI--
        }
      }
      return !0
    }
    class wI {
      constructor(II, LI, eI, AI) {
        this.parent = II, this.buffer = LI, this.index = eI, this.start = AI
      }
    }
    class mI extends pI {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(II, LI, eI) {
        super(), this.context = II, this._parent = LI, this.index = eI, this.type = II.buffer.set.types[II.buffer.buffer[eI]]
      }
      child(II, LI, eI) {
        let {
          buffer: AI
        } = this.context, XI = AI.findChild(this.index + 4, AI.buffer[this.index + 3], II, LI - this.context.start, eI);
        return XI < 0 ? null : new mI(this.context, this, XI)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(II) {
        return this.child(1, II, 2)
      }
      childBefore(II) {
        return this.child(-1, II, -2)
      }
      prop(II) {
        return this.type.prop(II)
      }
      enter(II, LI) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & HI.ExcludeBuffers) return null;
        let {
          buffer: eI
        } = this.context, AI = eI.findChild(this.index + 4, eI.buffer[this.index + 3], LI > 0 ? 1 : -1, II - this.context.start, LI);
        return AI < 0 ? null : new mI(this.context, this, AI)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(II) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + II, II, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: II
        } = this.context, LI = II.buffer[this.index + 3];
        return LI < (this._parent ? II.buffer[this._parent.index + 3] : II.buffer.length) ? new mI(this.context, this._parent, LI) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: II
        } = this.context, LI = this._parent ? this._parent.index + 4 : 0;
        return this.index == LI ? this.externalSibling(-1) : new mI(this.context, this._parent, II.findChild(LI, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let II = [],
          LI = [],
          {
            buffer: eI
          } = this.context,
          AI = this.index + 4,
          XI = eI.buffer[this.index + 3];
        if (XI > AI) {
          let aI = eI.buffer[this.index + 1];
          II.push(eI.slice(AI, XI, aI)), LI.push(0)
        }
        return new vI(this.type, II, LI, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function UI(II) {
      if (!II.length) return null;
      let LI = 0,
        eI = II[0];
      for (let aI = 1; aI < II.length; aI++) {
        let AI = II[aI];
        (AI.from > eI.from || AI.to < eI.to) && (eI = AI, LI = aI)
      }
      let AI = eI instanceof zI && eI.index < 0 ? null : eI.parent,
        XI = II.slice();
      return AI ? XI[LI] = AI : XI.splice(LI, 1), new sI(XI, eI)
    }
    class sI {
      constructor(II, LI) {
        this.heads = II, this.node = LI
      }
      get next() {
        return UI(this.heads)
      }
    }
    class WI {
      get name() {
        return this.type.name
      }
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = LI & ~HI.EnterBracketed, II instanceof zI) this.yieldNode(II);
        else {
          this._tree = II.context.parent, this.buffer = II.context;
          for (let LI = II._parent; LI; LI = LI._parent) this.stack.unshift(LI.index);
          this.bufferNode = II, this.yieldBuf(II.index)
        }
      }
      yieldNode(II) {
        return !!II && (this._tree = II, this.type = II.type, this.from = II.from, this.to = II.to, !0)
      }
      yieldBuf(II, LI) {
        this.index = II;
        let {
          start: eI,
          buffer: AI
        } = this.buffer;
        return this.type = LI || AI.set.types[AI.buffer[II]], this.from = eI + AI.buffer[II + 1], this.to = eI + AI.buffer[II + 2], !0
      }
      yield(II) {
        return !!II && (II instanceof zI ? (this.buffer = null, this.yieldNode(II)) : (this.buffer = II.context, this.yieldBuf(II.index, II.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(II, LI, eI) {
        if (!this.buffer) return this.yield(this._tree.nextChild(II < 0 ? this._tree._tree.children.length - 1 : 0, II, LI, eI, this.mode));
        let {
          buffer: AI
        } = this.buffer, XI = AI.findChild(this.index + 4, AI.buffer[this.index + 3], II, LI - this.buffer.start, eI);
        return !(XI < 0) && (this.stack.push(this.index), this.yieldBuf(XI))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(II) {
        return this.enterChild(1, II, 2)
      }
      childBefore(II) {
        return this.enterChild(-1, II, -2)
      }
      enter(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(eI & HI.ExcludeBuffers) && this.enterChild(1, II, LI) : this.yield(this._tree.enter(II, LI, eI))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & HI.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let II = this.mode & HI.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(II)
      }
      sibling(II) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + II, II, 0, 4, this.mode));
        let {
          buffer: LI
        } = this.buffer, eI = this.stack.length - 1;
        if (II < 0) {
          let II = eI < 0 ? 0 : this.stack[eI] + 4;
          if (this.index != II) return this.yieldBuf(LI.findChild(II, this.index, -1, 0, 4))
        } else {
          let II = LI.buffer[this.index + 3];
          if (II < (eI < 0 ? LI.buffer.length : LI.buffer[this.stack[eI] + 3])) return this.yieldBuf(II)
        }
        return eI < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + II, II, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(II) {
        let LI, eI, {
          buffer: AI
        } = this;
        if (AI) {
          if (II > 0) {
            if (this.index < AI.buffer.buffer.length) return !1
          } else
            for (let II = 0; II < this.index; II++)
              if (AI.buffer.buffer[II + 3] < this.index) return !1;
          ({
            index: LI,
            parent: eI
          } = AI)
        } else({
          index: LI,
          _parent: eI
        } = this._tree);
        for (; eI;
          ({
            index: LI,
            _parent: eI
          } = eI))
          if (LI > -1)
            for (let AI = LI + II, XI = II < 0 ? -1 : eI._tree.children.length; AI != XI; AI += II) {
              let II = eI._tree.children[AI];
              if (this.mode & HI.IncludeAnonymous || II instanceof JI || !II.type.isAnonymous || FI(II)) return !1
            }
        return !0
      }
      move(II, LI) {
        if (LI && this.enterChild(II, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(II)) return !0;
          if (this.atLastNode(II) || !this.parent()) return !1
        }
      }
      next() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, II)
      }
      prev() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, II)
      }
      moveTo(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (LI < 1 ? this.from >= II : this.from > II) || (LI > -1 ? this.to <= II : this.to < II)) && this.parent(););
        for (; this.enterChild(1, II, LI););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let II = this.bufferNode,
          LI = null,
          eI = 0;
        if (II && II.context == this.buffer) II: for (let AI = this.index, XI = this.stack.length; XI >= 0;) {
          for (let aI = II; aI; aI = aI._parent)
            if (aI.index == AI) {
              if (AI == this.index) return aI;
              LI = aI, eI = XI + 1;
              break II
            } AI = this.stack[--XI]
        }
        for (let AI = eI; AI < this.stack.length; AI++) LI = new mI(this.buffer, LI, this.stack[AI]);
        return this.bufferNode = new mI(this.buffer, LI, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(II, LI) {
        for (let eI = 0;;) {
          let AI = !1;
          if (this.type.isAnonymous || !1 !== II(this)) {
            if (this.firstChild()) {
              eI++;
              continue
            }
            this.type.isAnonymous || (AI = !0)
          }
          for (;;) {
            if (AI && LI && LI(this), AI = this.type.isAnonymous, !eI) return;
            if (this.nextSibling()) break;
            this.parent(), eI--, AI = !0
          }
        }
      }
      matchContext(II) {
        if (!this.buffer) return CI(this.node.parent, II);
        let {
          buffer: LI
        } = this.buffer, {
          types: eI
        } = LI.set;
        for (let AI = II.length - 1, XI = this.stack.length - 1; AI >= 0; XI--) {
          if (XI < 0) return CI(this._tree, II, AI);
          let aI = eI[LI.buffer[this.stack[XI]]];
          if (!aI.isAnonymous) {
            if (II[AI] && II[AI] != aI.name) return !1;
            AI--
          }
        }
        return !0
      }
    }

    function FI(II) {
      return II.children.some((II => II instanceof JI || !II.type.isAnonymous || FI(II)))
    }
    const lI = new WeakMap;

    function nI(II, LI) {
      if (!II.isAnonymous || LI instanceof JI || LI.type != II) return 1;
      let eI = lI.get(LI);
      if (null == eI) {
        eI = 1;
        for (let AI of LI.children) {
          if (AI.type != II || !(AI instanceof vI)) {
            eI = 1;
            break
          }
          eI += nI(II, AI)
        }
        lI.set(LI, eI)
      }
      return eI
    }

    function DI(II, LI, eI, AI, XI, aI, KI, SI, fI) {
      let GI = 0;
      for (let HI = AI; HI < XI; HI++) GI += nI(II, LI[HI]);
      let uI = Math.ceil(1.5 * GI / 8),
        yI = [],
        TI = [];
      return function LI(eI, AI, XI, KI, SI) {
        for (let GI = XI; GI < KI;) {
          let XI = GI,
            HI = AI[GI],
            vI = nI(II, eI[GI]);
          for (GI++; GI < KI; GI++) {
            let LI = nI(II, eI[GI]);
            if (vI + LI >= uI) break;
            vI += LI
          }
          if (GI == XI + 1) {
            if (vI > uI) {
              let II = eI[XI];
              LI(II.children, II.positions, 0, II.children.length, AI[XI] + SI);
              continue
            }
            yI.push(eI[XI])
          } else {
            let LI = AI[GI - 1] + eI[GI - 1].length - HI;
            yI.push(DI(II, eI, AI, XI, GI, HI, LI, null, fI))
          }
          TI.push(HI + SI - aI)
        }
      }(LI, eI, AI, XI, 0), (SI || fI)(yI, TI, KI)
    }
    class OI {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(II, LI, eI) {
        let AI = this.map.get(II);
        AI || this.map.set(II, AI = new Map), AI.set(LI, eI)
      }
      getBuffer(II, LI) {
        let eI = this.map.get(II);
        return eI && eI.get(LI)
      }
      set(II, LI) {
        II instanceof mI ? this.setBuffer(II.context.buffer, II.index, LI) : II instanceof zI && this.map.set(II.tree, LI)
      }
      get(II) {
        return II instanceof mI ? this.getBuffer(II.context.buffer, II.index) : II instanceof zI ? this.map.get(II.tree) : void 0
      }
      cursorSet(II, LI) {
        II.buffer ? this.setBuffer(II.buffer.buffer, II.index, LI) : this.map.set(II.tree, LI)
      }
      cursorGet(II) {
        return II.buffer ? this.getBuffer(II.buffer.buffer, II.index) : this.map.get(II.tree)
      }
    }
    class MI {
      constructor(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          aI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = II, this.to = LI, this.tree = eI, this.offset = AI, this.open = (XI ? 1 : 0) | (aI ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          AI = [new MI(0, II.length, II, 0, !1, eI)];
        for (let XI of LI) XI.to > II.length && AI.push(XI);
        return AI
      }
      static applyChanges(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!LI.length) return II;
        let AI = [],
          XI = 1,
          aI = II.length ? II[0] : null;
        for (let KI = 0, SI = 0, fI = 0;; KI++) {
          let GI = KI < LI.length ? LI[KI] : null,
            uI = GI ? GI.fromA : 1e9;
          if (uI - SI >= eI)
            for (; aI && aI.from < uI;) {
              let LI = aI;
              if (SI >= LI.from || uI <= LI.to || fI) {
                let II = Math.max(LI.from, SI) - fI,
                  eI = Math.min(LI.to, uI) - fI;
                LI = II >= eI ? null : new MI(II, eI, LI.tree, LI.offset + fI, KI > 0, !!GI)
              }
              if (LI && AI.push(LI), aI.to > uI) break;
              aI = XI < II.length ? II[XI++] : null
            }
          if (!GI) break;
          SI = GI.toA, fI = GI.toA - GI.toB
        }
        return AI
      }
    }
    class NI {
      startParse(II, LI, eI) {
        return "string" == typeof II && (II = new ZI(II)), eI = eI ? eI.length ? eI.map((II => new aI(II.from, II.to))) : [new aI(0, 0)] : [new aI(0, II.length)], this.createParse(II, LI || [], eI)
      }
      parse(II, LI, eI) {
        let AI = this.startParse(II, LI, eI);
        for (;;) {
          let II = AI.advance();
          if (II) return II
        }
      }
    }
    class ZI {
      constructor(II) {
        this.string = II
      }
      get length() {
        return this.string.length
      }
      chunk(II) {
        return this.string.slice(II)
      }
      get lineChunks() {
        return !1
      }
      read(II, LI) {
        return this.string.slice(II, LI)
      }
    }
    new KI({
      perNode: !0
    })
  },
  54711: (II, LI, eI) => {
    eI.d(LI, {
      b: () => TI,
      c: () => fI,
      f: () => yI,
      i: () => lI
    });
    var AI = eI(54709);
    let XI = 0;
    class aI {
      constructor(II, LI, eI, AI) {
        this.name = II, this.set = LI, this.base = eI, this.modified = AI, this.id = XI++
      }
      toString() {
        let {
          name: II
        } = this;
        for (let LI of this.modified) LI.name && (II = `${LI.name}(${II})`);
        return II
      }
      static define(II, LI) {
        let eI = "string" == typeof II ? II : "?";
        if (II instanceof aI && (LI = II), null === LI || void 0 === LI ? void 0 : LI.base) throw new Error("Can not derive from a modified tag");
        let AI = new aI(eI, [], null, []);
        if (AI.set.push(AI), LI)
          for (let XI of LI.set) AI.set.push(XI);
        return AI
      }
      static defineModifier(II) {
        let LI = new SI(II);
        return II => II.modified.indexOf(LI) > -1 ? II : SI.get(II.base || II, II.modified.concat(LI).sort(((II, LI) => II.id - LI.id)))
      }
    }
    let KI = 0;
    class SI {
      constructor(II) {
        this.name = II, this.instances = [], this.id = KI++
      }
      static get(II, LI) {
        if (!LI.length) return II;
        let eI = LI[0].instances.find((eI => {
          return eI.base == II && (AI = LI, XI = eI.modified, AI.length == XI.length && AI.every(((II, LI) => II == XI[LI])));
          var AI, XI
        }));
        if (eI) return eI;
        let AI = [],
          XI = new aI(II.name, AI, II, LI);
        for (let aI of LI) aI.instances.push(XI);
        let KI = function(II) {
          let LI = [
            []
          ];
          for (let eI = 0; eI < II.length; eI++)
            for (let AI = 0, XI = LI.length; AI < XI; AI++) LI.push(LI[AI].concat(II[eI]));
          return LI.sort(((II, LI) => LI.length - II.length))
        }(LI);
        for (let aI of II.set)
          if (!aI.modified.length)
            for (let II of KI) AI.push(SI.get(aI, II));
        return XI
      }
    }

    function fI(II) {
      let LI = Object.create(null);
      for (let eI in II) {
        let AI = II[eI];
        Array.isArray(AI) || (AI = [AI]);
        for (let II of eI.split(" "))
          if (II) {
            let eI = [],
              XI = 2,
              aI = II;
            for (let LI = 0;;) {
              if ("..." == aI && LI > 0 && LI + 3 == II.length) {
                XI = 1;
                break
              }
              let AI = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(aI);
              if (!AI) throw new RangeError("Invalid path: " + II);
              if (eI.push("*" == AI[0] ? "" : '"' == AI[0][0] ? JSON.parse(AI[0]) : AI[0]), LI += AI[0].length, LI == II.length) break;
              let KI = II[LI++];
              if (LI == II.length && "!" == KI) {
                XI = 0;
                break
              }
              if ("/" != KI) throw new RangeError("Invalid path: " + II);
              aI = II.slice(LI)
            }
            let KI = eI.length - 1,
              SI = eI[KI];
            if (!SI) throw new RangeError("Invalid path: " + II);
            let fI = new uI(AI, XI, KI > 0 ? eI.slice(0, KI) : null);
            LI[SI] = fI.sort(LI[SI])
          }
      }
      return GI.add(LI)
    }
    const GI = new AI.i({
      combine(II, LI) {
        let eI, AI, XI;
        for (; II || LI;) {
          if (!II || LI && II.depth >= LI.depth ? (XI = LI, LI = LI.next) : (XI = II, II = II.next), eI && eI.mode == XI.mode && !XI.context && !eI.context) continue;
          let aI = new uI(XI.tags, XI.mode, XI.context);
          eI ? eI.next = aI : AI = aI, eI = aI
        }
        return AI
      }
    });
    class uI {
      constructor(II, LI, eI, AI) {
        this.tags = II, this.mode = LI, this.context = eI, this.next = AI
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(II) {
        return !II || II.depth < this.depth ? (this.next = II, this) : (II.next = this.sort(II.next), II)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function yI(II, LI) {
      let eI = Object.create(null);
      for (let aI of II)
        if (Array.isArray(aI.tag))
          for (let II of aI.tag) eI[II.id] = aI.class;
        else eI[aI.tag.id] = aI.class;
      let {
        scope: AI,
        all: XI = null
      } = LI || {};
      return {
        style: II => {
          let LI = XI;
          for (let AI of II)
            for (let II of AI.set) {
              let AI = eI[II.id];
              if (AI) {
                LI = LI ? LI + " " + AI : AI;
                break
              }
            }
          return LI
        },
        scope: AI
      }
    }

    function TI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.length,
        aI = new HI(AI, Array.isArray(LI) ? LI : [LI], eI);
      aI.highlightRange(II.cursor(), AI, XI, "", aI.highlighters), aI.flush(XI)
    }
    uI.empty = new uI([], 2, null);
    class HI {
      constructor(II, LI, eI) {
        this.at = II, this.highlighters = LI, this.span = eI, this.class = ""
      }
      startSpan(II, LI) {
        LI != this.class && (this.flush(II), II > this.at && (this.at = II), this.class = LI)
      }
      flush(II) {
        II > this.at && this.class && this.span(this.at, II, this.class)
      }
      highlightRange(II, LI, eI, XI, aI) {
        let {
          type: KI,
          from: SI,
          to: fI
        } = II;
        if (SI >= eI || fI <= LI) return;
        KI.isTop && (aI = this.highlighters.filter((II => !II.scope || II.scope(KI))));
        let yI = XI,
          TI = function(II) {
            let LI = II.type.prop(GI);
            for (; LI && LI.context && !II.matchContext(LI.context);) LI = LI.next;
            return LI || null
          }(II) || uI.empty,
          HI = function(II, LI) {
            let eI = null;
            for (let AI of II) {
              let II = AI.style(LI);
              II && (eI = eI ? eI + " " + II : II)
            }
            return eI
          }(aI, TI.tags);
        if (HI && (yI && (yI += " "), yI += HI, 1 == TI.mode && (XI += (XI ? " " : "") + HI)), this.startSpan(Math.max(LI, SI), yI), TI.opaque) return;
        let vI = II.tree && II.tree.prop(AI.i.mounted);
        if (vI && vI.overlay) {
          let AI = II.node.enter(vI.overlay[0].from + SI, 1),
            KI = this.highlighters.filter((II => !II.scope || II.scope(vI.tree.type))),
            GI = II.firstChild();
          for (let uI = 0, TI = SI;; uI++) {
            let HI = uI < vI.overlay.length ? vI.overlay[uI] : null,
              cI = HI ? HI.from + SI : fI,
              JI = Math.max(LI, TI),
              BI = Math.min(eI, cI);
            if (JI < BI && GI)
              for (; II.from < BI && (this.highlightRange(II, JI, BI, XI, aI), this.startSpan(Math.min(BI, II.to), yI), !(II.to >= cI) && II.nextSibling()););
            if (!HI || cI > eI) break;
            TI = HI.to + SI, TI > LI && (this.highlightRange(AI.cursor(), Math.max(LI, HI.from + SI), Math.min(eI, TI), "", KI), this.startSpan(Math.min(eI, TI), yI))
          }
          GI && II.parent()
        } else if (II.firstChild()) {
          vI && (XI = "");
          do {
            if (!(II.to <= LI)) {
              if (II.from >= eI) break;
              this.highlightRange(II, LI, eI, XI, aI), this.startSpan(Math.min(eI, II.to), yI)
            }
          } while (II.nextSibling());
          II.parent()
        }
      }
    }
    const vI = aI.define,
      cI = vI(),
      JI = vI(),
      BI = vI(JI),
      hI = vI(JI),
      pI = vI(),
      zI = vI(pI),
      dI = vI(pI),
      CI = vI(),
      wI = vI(CI),
      mI = vI(),
      UI = vI(),
      sI = vI(),
      WI = vI(sI),
      FI = vI(),
      lI = {
        comment: cI,
        lineComment: vI(cI),
        blockComment: vI(cI),
        docComment: vI(cI),
        name: JI,
        variableName: vI(JI),
        typeName: BI,
        tagName: vI(BI),
        propertyName: hI,
        attributeName: vI(hI),
        className: vI(JI),
        labelName: vI(JI),
        namespace: vI(JI),
        macroName: vI(JI),
        literal: pI,
        string: zI,
        docString: vI(zI),
        character: vI(zI),
        attributeValue: vI(zI),
        number: dI,
        integer: vI(dI),
        float: vI(dI),
        bool: vI(pI),
        regexp: vI(pI),
        escape: vI(pI),
        color: vI(pI),
        url: vI(pI),
        keyword: mI,
        self: vI(mI),
        null: vI(mI),
        atom: vI(mI),
        unit: vI(mI),
        modifier: vI(mI),
        operatorKeyword: vI(mI),
        controlKeyword: vI(mI),
        definitionKeyword: vI(mI),
        moduleKeyword: vI(mI),
        operator: UI,
        derefOperator: vI(UI),
        arithmeticOperator: vI(UI),
        logicOperator: vI(UI),
        bitwiseOperator: vI(UI),
        compareOperator: vI(UI),
        updateOperator: vI(UI),
        definitionOperator: vI(UI),
        typeOperator: vI(UI),
        controlOperator: vI(UI),
        punctuation: sI,
        separator: vI(sI),
        bracket: WI,
        angleBracket: vI(WI),
        squareBracket: vI(WI),
        paren: vI(WI),
        brace: vI(WI),
        content: CI,
        heading: wI,
        heading1: vI(wI),
        heading2: vI(wI),
        heading3: vI(wI),
        heading4: vI(wI),
        heading5: vI(wI),
        heading6: vI(wI),
        contentSeparator: vI(CI),
        list: vI(CI),
        quote: vI(CI),
        emphasis: vI(CI),
        strong: vI(CI),
        link: vI(CI),
        monospace: vI(CI),
        strikethrough: vI(CI),
        inserted: vI(),
        deleted: vI(),
        changed: vI(),
        invalid: vI(),
        meta: FI,
        documentMeta: vI(FI),
        annotation: vI(FI),
        processingInstruction: vI(FI),
        definition: aI.defineModifier("definition"),
        constant: aI.defineModifier("constant"),
        function: aI.defineModifier("function"),
        standard: aI.defineModifier("standard"),
        local: aI.defineModifier("local"),
        special: aI.defineModifier("special")
      };
    for (let nI in lI) {
      let II = lI[nI];
      II instanceof aI && (II.name = nI)
    }
    yI([{
      tag: lI.link,
      class: "tok-link"
    }, {
      tag: lI.heading,
      class: "tok-heading"
    }, {
      tag: lI.emphasis,
      class: "tok-emphasis"
    }, {
      tag: lI.strong,
      class: "tok-strong"
    }, {
      tag: lI.keyword,
      class: "tok-keyword"
    }, {
      tag: lI.atom,
      class: "tok-atom"
    }, {
      tag: lI.bool,
      class: "tok-bool"
    }, {
      tag: lI.url,
      class: "tok-url"
    }, {
      tag: lI.labelName,
      class: "tok-labelName"
    }, {
      tag: lI.inserted,
      class: "tok-inserted"
    }, {
      tag: lI.deleted,
      class: "tok-deleted"
    }, {
      tag: lI.literal,
      class: "tok-literal"
    }, {
      tag: lI.string,
      class: "tok-string"
    }, {
      tag: lI.number,
      class: "tok-number"
    }, {
      tag: [lI.regexp, lI.escape, lI.special(lI.string)],
      class: "tok-string2"
    }, {
      tag: lI.variableName,
      class: "tok-variableName"
    }, {
      tag: lI.local(lI.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: lI.definition(lI.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: lI.special(lI.variableName),
      class: "tok-variableName2"
    }, {
      tag: lI.definition(lI.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: lI.typeName,
      class: "tok-typeName"
    }, {
      tag: lI.namespace,
      class: "tok-namespace"
    }, {
      tag: lI.className,
      class: "tok-className"
    }, {
      tag: lI.macroName,
      class: "tok-macroName"
    }, {
      tag: lI.propertyName,
      class: "tok-propertyName"
    }, {
      tag: lI.operator,
      class: "tok-operator"
    }, {
      tag: lI.comment,
      class: "tok-comment"
    }, {
      tag: lI.meta,
      class: "tok-meta"
    }, {
      tag: lI.invalid,
      class: "tok-invalid"
    }, {
      tag: lI.punctuation,
      class: "tok-punctuation"
    }])
  },
  54715: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI.i,
      h: () => KI.w,
      k: () => KI.F,
      o: () => KI.J,
      q: () => SI.o,
      t: () => we,
      w: () => SI.P,
      x: () => SI.nb
    });
    var AI = eI(1762),
      XI = eI(1758),
      aI = eI(73),
      KI = eI(54678),
      SI = eI(54685),
      fI = eI(54700),
      GI = eI(54709);

    function uI(II, LI) {
      return eI => {
        let {
          state: AI,
          dispatch: XI
        } = eI;
        if (AI.readOnly) return !1;
        let aI = II(LI, AI);
        return !!aI && (XI(AI.update(aI)), !0)
      }
    }
    const yI = uI(BI, 0),
      TI = uI(JI, 0),
      HI = uI(((II, LI) => JI(II, LI, function(II) {
        let LI = [];
        for (let eI of II.selection.cT) {
          let AI = II.doc.lineAt(eI.from),
            XI = eI.to <= AI.to ? AI : II.doc.lineAt(eI.to);
          XI.from > AI.from && XI.from == eI.to && (XI = eI.to == AI.to + 1 ? AI : II.doc.lineAt(eI.to - 1));
          let aI = LI.length - 1;
          aI >= 0 && LI[aI].to > AI.from ? LI[aI].to = XI.to : LI.push({
            from: AI.from + /^\s*/.exec(AI.text)[0].length,
            to: XI.to
          })
        }
        return LI
      }(LI))), 0);

    function vI(II, LI) {
      let eI = II.languageDataAt("commentTokens", LI, 1);
      return eI.length ? eI[0] : {}
    }
    const cI = 50;

    function JI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI.selection.cT,
        AI = eI.map((II => vI(LI, II.from).block));
      if (!AI.every((II => II))) return null;
      let XI = eI.map(((II, eI) => function(II, LI, eI, AI) {
        let XI, aI, {
            open: KI,
            close: SI
          } = LI,
          fI = II.sliceDoc(eI - cI, eI),
          GI = II.sliceDoc(AI, AI + cI),
          uI = /\s*$/.exec(fI)[0].length,
          yI = /^\s*/.exec(GI)[0].length,
          TI = fI.length - uI;
        if (fI.slice(TI - KI.length, TI) == KI && GI.slice(yI, yI + SI.length) == SI) return {
          open: {
            pos: eI - uI,
            margin: uI && 1
          },
          close: {
            pos: AI + yI,
            margin: yI && 1
          }
        };
        AI - eI <= 2 * cI ? XI = aI = II.sliceDoc(eI, AI) : (XI = II.sliceDoc(eI, eI + cI), aI = II.sliceDoc(AI - cI, AI));
        let HI = /^\s*/.exec(XI)[0].length,
          vI = /\s*$/.exec(aI)[0].length,
          JI = aI.length - vI - SI.length;
        return XI.slice(HI, HI + KI.length) == KI && aI.slice(JI, JI + SI.length) == SI ? {
          open: {
            pos: eI + HI + KI.length,
            margin: /\s/.test(XI.charAt(HI + KI.length)) ? 1 : 0
          },
          close: {
            pos: AI - vI - SI.length,
            margin: /\s/.test(aI.charAt(JI - 1)) ? 1 : 0
          }
        } : null
      }(LI, AI[eI], II.from, II.to)));
      if (2 != II && !XI.every((II => II))) return {
        changes: LI.changes(eI.map(((II, LI) => XI[LI] ? [] : [{
          from: II.from,
          insert: AI[LI].open + " "
        }, {
          from: II.to,
          insert: " " + AI[LI].close
        }])))
      };
      if (1 != II && XI.some((II => II))) {
        let II = [];
        for (let LI, eI = 0; eI < XI.length; eI++)
          if (LI = XI[eI]) {
            let XI = AI[eI],
              {
                open: aI,
                close: KI
              } = LI;
            II.push({
              from: aI.pos - XI.open.length,
              to: aI.pos + aI.margin
            }, {
              from: KI.pos - KI.margin,
              to: KI.pos + XI.close.length
            })
          } return {
          changes: II
        }
      }
      return null
    }

    function BI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI.selection.cT,
        AI = [],
        XI = -1;
      II: for (let {
          from: aI,
          to: KI
        }
        of eI) {
        let II, eI = AI.length,
          SI = 1e9;
        for (let fI = aI; fI <= KI;) {
          let eI = LI.doc.lineAt(fI);
          if (void 0 == II && (II = vI(LI, eI.from).line, !II)) continue II;
          if (eI.from > XI && (aI == KI || KI > eI.from)) {
            XI = eI.from;
            let LI = /^\s*/.exec(eI.text)[0].length,
              aI = LI == eI.length,
              KI = eI.text.slice(LI, LI + II.length) == II ? LI : -1;
            LI < eI.text.length && LI < SI && (SI = LI), AI.push({
              line: eI,
              comment: KI,
              token: II,
              indent: LI,
              empty: aI,
              single: !1
            })
          }
          fI = eI.to + 1
        }
        if (SI < 1e9)
          for (let LI = eI; LI < AI.length; LI++) AI[LI].indent < AI[LI].line.text.length && (AI[LI].indent = SI);
        AI.length == eI + 1 && (AI[eI].single = !0)
      }
      if (2 != II && AI.some((II => II.comment < 0 && (!II.empty || II.single)))) {
        let II = [];
        for (let {
            line: LI,
            token: XI,
            indent: aI,
            empty: KI,
            single: SI
          }
          of AI) !SI && KI || II.push({
          from: LI.from + aI,
          insert: XI + " "
        });
        let eI = LI.changes(II);
        return {
          changes: eI,
          selection: LI.selection.map(eI, 1)
        }
      }
      if (1 != II && AI.some((II => II.comment >= 0))) {
        let II = [];
        for (let {
            line: LI,
            comment: eI,
            token: XI
          }
          of AI)
          if (eI >= 0) {
            let AI = LI.from + eI,
              aI = AI + XI.length;
            " " == LI.text[aI - LI.from] && aI++, II.push({
              from: AI,
              to: aI
            })
          } return {
          changes: II
        }
      }
      return null
    }
    const hI = KI.c.define(),
      pI = KI.c.define(),
      zI = KI.t.define(),
      dI = KI.t.define({
        combine: II => (0, KI.V)(II, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (II, LI) => LI
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (II, LI) => (eI, AI) => II(eI, AI) || LI(eI, AI)
        })
      }),
      CI = KI.J.define({
        create: () => iI.empty,
        update(II, LI) {
          let eI = LI.state.facet(dI),
            AI = LI.annotation(hI);
          if (AI) {
            let XI = FI.fromTransaction(LI, AI.selection),
              aI = AI.side,
              KI = 0 == aI ? II.undone : II.done;
            return KI = XI ? lI(KI, KI.length, eI.minDepth, XI) : MI(KI, LI.startState.selection), new iI(0 == aI ? AI.rest : KI, 0 == aI ? KI : AI.rest)
          }
          let XI = LI.annotation(pI);
          if ("full" != XI && "before" != XI || (II = II.isolate()), !1 === LI.annotation(KI.L.addToHistory)) return LI.changes.empty ? II : II.addMapping(LI.changes.desc);
          let aI = FI.fromTransaction(LI),
            SI = LI.annotation(KI.L.time),
            fI = LI.annotation(KI.L.userEvent);
          return aI ? II = II.addChanges(aI, SI, fI, eI, LI) : LI.selection && (II = II.addSelection(LI.startState.selection, SI, fI, eI.newGroupDelay)), "full" != XI && "after" != XI || (II = II.isolate()), II
        },
        toJSON: II => ({
          done: II.done.map((II => II.toJSON())),
          undone: II.undone.map((II => II.toJSON()))
        }),
        fromJSON: II => new iI(II.done.map(FI.fromJSON), II.undone.map(FI.fromJSON))
      });

    function wI(II, LI) {
      return function(eI) {
        let {
          state: AI,
          dispatch: XI
        } = eI;
        if (!LI && AI.readOnly) return !1;
        let aI = AI.field(CI, !1);
        if (!aI) return !1;
        let KI = aI.pop(II, AI, LI);
        return !!KI && (XI(KI), !0)
      }
    }
    const mI = wI(0, !1),
      UI = wI(1, !1),
      sI = wI(0, !0),
      WI = wI(1, !0);
    class FI {
      constructor(II, LI, eI, AI, XI) {
        this.changes = II, this.effects = LI, this.mapped = eI, this.startSelection = AI, this.selectionsAfter = XI
      }
      setSelAfter(II) {
        return new FI(this.changes, this.effects, this.mapped, this.startSelection, II)
      }
      toJSON() {
        var II, LI, eI;
        return {
          changes: null === (II = this.changes) || void 0 === II ? void 0 : II.toJSON(),
          mapped: null === (LI = this.mapped) || void 0 === LI ? void 0 : LI.toJSON(),
          startSelection: null === (eI = this.startSelection) || void 0 === eI ? void 0 : eI.toJSON(),
          selectionsAfter: this.selectionsAfter.map((II => II.toJSON()))
        }
      }
      static fromJSON(II) {
        return new FI(II.changes && KI.ChangeSet.fromJSON(II.changes), [], II.mapped && KI.g.fromJSON(II.mapped), II.startSelection && KI.m.fromJSON(II.startSelection), II.selectionsAfter.map(KI.m.fromJSON))
      }
      static fromTransaction(II, LI) {
        let eI = DI;
        for (let AI of II.startState.facet(zI)) {
          let LI = AI(II);
          LI.length && (eI = eI.concat(LI))
        }
        return !eI.length && II.changes.empty ? null : new FI(II.changes.invert(II.startState.doc), eI, void 0, LI || II.startState.selection, DI)
      }
      static selection(II) {
        return new FI(void 0, DI, void 0, void 0, II)
      }
    }

    function lI(II, LI, eI, AI) {
      let XI = LI + 1 > eI + 20 ? LI - eI - 1 : 0,
        aI = II.slice(XI, LI);
      return aI.push(AI), aI
    }

    function nI(II, LI) {
      return II.length ? LI.length ? II.concat(LI) : II : LI
    }
    const DI = [],
      OI = 200;

    function MI(II, LI) {
      if (II.length) {
        let eI = II[II.length - 1],
          AI = eI.selectionsAfter.slice(Math.max(0, eI.selectionsAfter.length - OI));
        return AI.length && AI[AI.length - 1].eq(LI) ? II : (AI.push(LI), lI(II, II.length - 1, 1e9, eI.setSelAfter(AI)))
      }
      return [FI.selection([LI])]
    }

    function NI(II) {
      let LI = II[II.length - 1],
        eI = II.slice();
      return eI[II.length - 1] = LI.setSelAfter(LI.selectionsAfter.slice(0, LI.selectionsAfter.length - 1)), eI
    }

    function ZI(II, LI) {
      if (!II.length) return II;
      let eI = II.length,
        AI = DI;
      for (; eI;) {
        let XI = jI(II[eI - 1], LI, AI);
        if (XI.changes && !XI.changes.empty || XI.effects.length) {
          let LI = II.slice(0, eI);
          return LI[eI - 1] = XI, LI
        }
        LI = XI.mapped, eI--, AI = XI.selectionsAfter
      }
      return AI.length ? [FI.selection(AI)] : DI
    }

    function jI(II, LI, eI) {
      let AI = nI(II.selectionsAfter.length ? II.selectionsAfter.map((II => II.map(LI))) : DI, eI);
      if (!II.changes) return FI.selection(AI);
      let XI = II.changes.map(LI),
        aI = LI.mapDesc(II.changes, !0),
        SI = II.mapped ? II.mapped.composeDesc(aI) : aI;
      return new FI(XI, KI.F.mapEffects(II.effects, LI), SI, II.startSelection.map(aI), AI)
    }
    const QI = /^(input\.type|delete)($|\.)/;
    class iI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = II, this.undone = LI, this.prevTime = eI, this.prevUserEvent = AI
      }
      isolate() {
        return this.prevTime ? new iI(this.done, this.undone) : this
      }
      addChanges(II, LI, eI, AI, XI) {
        let aI = this.done,
          SI = aI[aI.length - 1];
        return aI = SI && SI.changes && !SI.changes.empty && II.changes && (!eI || QI.test(eI)) && (!SI.selectionsAfter.length && LI - this.prevTime < AI.newGroupDelay && AI.joinToEvent(XI, function(II, LI) {
          let eI = [],
            AI = !1;
          return II.iterChangedRanges(((II, LI) => eI.push(II, LI))), LI.iterChangedRanges(((II, LI, XI, aI) => {
            for (let KI = 0; KI < eI.length;) {
              let II = eI[KI++],
                LI = eI[KI++];
              aI >= II && XI <= LI && (AI = !0)
            }
          })), AI
        }(SI.changes, II.changes)) || "input.type.compose" == eI) ? lI(aI, aI.length - 1, AI.minDepth, new FI(II.changes.compose(SI.changes), nI(KI.F.mapEffects(II.effects, SI.changes), SI.effects), SI.mapped, SI.startSelection, DI)) : lI(aI, aI.length, AI.minDepth, II), new iI(aI, DI, LI, eI)
      }
      addSelection(II, LI, eI, AI) {
        let XI = this.done.length ? this.done[this.done.length - 1].selectionsAfter : DI;
        return XI.length > 0 && LI - this.prevTime < AI && eI == this.prevUserEvent && eI && /^select($|\.)/.test(eI) && (aI = XI[XI.length - 1], KI = II, aI.cT.length == KI.cT.length && 0 === aI.cT.filter(((II, LI) => II.empty != KI.cT[LI].empty)).length) ? this : new iI(MI(this.done, II), this.undone, LI, eI);
        var aI, KI
      }
      addMapping(II) {
        return new iI(ZI(this.done, II), ZI(this.undone, II), this.prevTime, this.prevUserEvent)
      }
      pop(II, LI, eI) {
        let AI = 0 == II ? this.done : this.undone;
        if (0 == AI.length) return null;
        let XI = AI[AI.length - 1],
          aI = XI.selectionsAfter[0] || (XI.startSelection ? XI.startSelection.map(XI.changes.invertedDesc, 1) : LI.selection);
        if (eI && XI.selectionsAfter.length) return LI.update({
          selection: XI.selectionsAfter[XI.selectionsAfter.length - 1],
          annotations: hI.of({
            side: II,
            rest: NI(AI),
            selection: aI
          }),
          userEvent: 0 == II ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (XI.changes) {
          let eI = 1 == AI.length ? DI : AI.slice(0, AI.length - 1);
          return XI.mapped && (eI = ZI(eI, XI.mapped)), LI.update({
            changes: XI.changes,
            selection: XI.startSelection,
            effects: XI.effects,
            annotations: hI.of({
              side: II,
              rest: eI,
              selection: aI
            }),
            filter: !1,
            userEvent: 0 == II ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    iI.empty = new iI(DI, DI);
    const VI = [{
      key: "Mod-z",
      run: mI,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: UI,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: UI,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: sI,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: WI,
      preventDefault: !0
    }];

    function EI(II, LI) {
      return KI.m.create(II.cT.map(LI), II.mainIndex)
    }

    function xI(II, LI) {
      return II.update({
        selection: LI,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function YI(II, LI) {
      let {
        state: eI,
        dispatch: AI
      } = II, XI = EI(eI.selection, LI);
      return !XI.eq(eI.selection, !0) && (AI(xI(eI, XI)), !0)
    }

    function rI(II, LI) {
      return KI.m.cursor(LI ? II.to : II.from)
    }

    function RI(II, LI) {
      return YI(II, (eI => eI.empty ? II.moveByChar(eI, LI) : rI(eI, LI)))
    }

    function qI(II) {
      return II.textDirectionAt(II.state.selection.main.head) == SI.g.LTR
    }
    const tI = II => RI(II, !qI(II)),
      gI = II => RI(II, qI(II));

    function PI(II, LI) {
      return YI(II, (eI => eI.empty ? II.moveByGroup(eI, LI) : rI(eI, LI)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function bI(II, LI, eI) {
      if (LI.type.prop(eI)) return !0;
      let AI = LI.to - LI.from;
      return AI && (AI > 2 || /[^\s,.;:]/.test(II.sliceDoc(LI.from, LI.to))) || LI.firstChild
    }

    function kI(II, LI, eI) {
      let AI, XI, aI = (0, fI.Bb)(II).resolveInner(LI.head),
        SI = eI ? GI.i.closedBy : GI.i.openedBy;
      for (let KI = LI.head;;) {
        let LI = eI ? aI.childAfter(KI) : aI.childBefore(KI);
        if (!LI) break;
        bI(II, LI, SI) ? aI = LI : KI = eI ? LI.to : LI.from
      }
      return XI = aI.type.prop(SI) && (AI = eI ? (0, fI.rb)(II, aI.from, 1) : (0, fI.rb)(II, aI.to, -1)) && AI.matched ? eI ? AI.end.to : AI.end.from : eI ? aI.to : aI.from, KI.m.cursor(XI, eI ? -1 : 1)
    }

    function oI(II, LI) {
      return YI(II, (eI => {
        if (!eI.empty) return rI(eI, LI);
        let AI = II.moveVertically(eI, LI);
        return AI.head != eI.head ? AI : II.moveToLineBoundary(eI, LI)
      }))
    }
    const IL = II => oI(II, !1),
      LL = II => oI(II, !0);

    function eL(II) {
      let LI, eI = II.scrollDOM.clientHeight < II.scrollDOM.scrollHeight - 2,
        AI = 0,
        XI = 0;
      if (eI) {
        for (let LI of II.state.facet(SI.i.scrollMargins)) {
          let eI = LI(II);
          (null === eI || void 0 === eI ? void 0 : eI.top) && (AI = Math.max(null === eI || void 0 === eI ? void 0 : eI.top, AI)), (null === eI || void 0 === eI ? void 0 : eI.bottom) && (XI = Math.max(null === eI || void 0 === eI ? void 0 : eI.bottom, XI))
        }
        LI = II.scrollDOM.clientHeight - AI - XI
      } else LI = (II.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: AI,
        marginBottom: XI,
        selfScroll: eI,
        height: Math.max(II.defaultLineHeight, LI - 5)
      }
    }

    function AL(II, LI) {
      let eI, AI = eL(II),
        {
          state: XI
        } = II,
        aI = EI(XI.selection, (eI => eI.empty ? II.moveVertically(eI, LI, AI.height) : rI(eI, LI)));
      if (aI.eq(XI.selection)) return !1;
      if (AI.selfScroll) {
        let LI = II.coordsAtPos(XI.selection.main.head),
          KI = II.scrollDOM.getBoundingClientRect(),
          fI = KI.top + AI.marginTop,
          GI = KI.bottom - AI.marginBottom;
        LI && LI.top > fI && LI.bottom < GI && (eI = SI.i.scrollIntoView(aI.main.head, {
          y: "start",
          yMargin: LI.top - fI
        }))
      }
      return II.dispatch(xI(XI, aI), {
        effects: eI
      }), !0
    }
    const XL = II => AL(II, !1),
      aL = II => AL(II, !0);

    function KL(II, LI, eI) {
      let AI = II.lineBlockAt(LI.head),
        XI = II.moveToLineBoundary(LI, eI);
      if (XI.head == LI.head && XI.head != (eI ? AI.to : AI.from) && (XI = II.moveToLineBoundary(LI, eI, !1)), !eI && XI.head == AI.from && AI.length) {
        let eI = /^\s*/.exec(II.state.sliceDoc(AI.from, Math.min(AI.from + 100, AI.to)))[0].length;
        eI && LI.head != AI.from + eI && (XI = KI.m.cursor(AI.from + eI))
      }
      return XI
    }

    function SL(II, LI, eI) {
      let AI = !1,
        XI = EI(II.selection, (LI => {
          let XI = (0, fI.rb)(II, LI.head, -1) || (0, fI.rb)(II, LI.head, 1) || LI.head > 0 && (0, fI.rb)(II, LI.head - 1, 1) || LI.head < II.doc.length && (0, fI.rb)(II, LI.head + 1, -1);
          if (!XI || !XI.end) return LI;
          AI = !0;
          let aI = XI.start.from == LI.head ? XI.end.to : XI.end.from;
          return eI ? KI.m.range(LI.anchor, aI) : KI.m.cursor(aI)
        }));
      return !!AI && (LI(xI(II, XI)), !0)
    }

    function fL(II, LI) {
      let eI = EI(II.state.selection, (II => {
        let eI = LI(II);
        return KI.m.range(II.anchor, eI.head, eI.goalColumn, eI.bidiLevel || void 0, eI.assoc)
      }));
      return !eI.eq(II.state.selection) && (II.dispatch(xI(II.state, eI)), !0)
    }

    function GL(II, LI) {
      return fL(II, (eI => II.moveByChar(eI, LI)))
    }
    const uL = II => GL(II, !qI(II)),
      yL = II => GL(II, qI(II));

    function TL(II, LI) {
      return fL(II, (eI => II.moveByGroup(eI, LI)))
    }

    function HL(II, LI) {
      return fL(II, (eI => II.moveVertically(eI, LI)))
    }
    const vL = II => HL(II, !1),
      cL = II => HL(II, !0);

    function JL(II, LI) {
      return fL(II, (eI => II.moveVertically(eI, LI, eL(II).height)))
    }
    const BL = II => JL(II, !1),
      hL = II => JL(II, !0),
      pL = II => {
        let {
          state: LI,
          dispatch: eI
        } = II;
        return eI(xI(LI, {
          anchor: 0
        })), !0
      },
      zL = II => {
        let {
          state: LI,
          dispatch: eI
        } = II;
        return eI(xI(LI, {
          anchor: LI.doc.length
        })), !0
      },
      dL = II => {
        let {
          state: LI,
          dispatch: eI
        } = II;
        return eI(xI(LI, {
          anchor: LI.selection.main.anchor,
          head: 0
        })), !0
      },
      CL = II => {
        let {
          state: LI,
          dispatch: eI
        } = II;
        return eI(xI(LI, {
          anchor: LI.selection.main.anchor,
          head: LI.doc.length
        })), !0
      };

    function wL(II, LI) {
      let {
        state: eI
      } = II, AI = eI.selection, XI = eI.selection.cT.slice();
      for (let aI of eI.selection.cT) {
        let AI = eI.doc.lineAt(aI.head);
        if (LI ? AI.to < II.state.doc.length : AI.from > 0)
          for (let eI = aI;;) {
            let aI = II.moveVertically(eI, LI);
            if (aI.head < AI.from || aI.head > AI.to) {
              XI.some((II => II.head == aI.head)) || XI.push(aI);
              break
            }
            if (aI.head == eI.head) break;
            eI = aI
          }
      }
      return XI.length != AI.cT.length && (II.dispatch(xI(eI, KI.m.create(XI, XI.length - 1))), !0)
    }

    function mL(II, LI) {
      if (II.state.readOnly) return !1;
      let eI = "delete.selection",
        {
          state: AI
        } = II,
        XI = AI.changeByRange((AI => {
          let {
            from: XI,
            to: aI
          } = AI;
          if (XI == aI) {
            let KI = LI(AI);
            KI < XI ? (eI = "delete.backward", KI = UL(II, KI, !1)) : KI > XI && (eI = "delete.forward", KI = UL(II, KI, !0)), XI = Math.min(XI, KI), aI = Math.max(aI, KI)
          } else XI = UL(II, XI, !1), aI = UL(II, aI, !0);
          return XI == aI ? {
            range: AI
          } : {
            changes: {
              from: XI,
              to: aI
            },
            range: KI.m.cursor(XI, XI < AI.head ? -1 : 1)
          }
        }));
      return !XI.changes.empty && (II.dispatch(AI.update(XI, {
        scrollIntoView: !0,
        userEvent: eI,
        effects: "delete.selection" == eI ? SI.i.announce.of(AI.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function UL(II, LI, eI) {
      if (II instanceof SI.i)
        for (let AI of II.state.facet(SI.i.atomicRanges).map((LI => LI(II)))) AI.between(LI, LI, ((II, AI) => {
          II < LI && AI > LI && (LI = eI ? AI : II)
        }));
      return LI
    }
    const sL = (II, LI, eI) => mL(II, (AI => {
        let XI, aI, SI = AI.from,
          {
            state: GI
          } = II,
          uI = GI.doc.lineAt(SI);
        if (eI && !LI && SI > uI.from && SI < uI.from + 200 && !/[^ \t]/.test(XI = uI.text.slice(0, SI - uI.from))) {
          if ("\t" == XI[XI.length - 1]) return SI - 1;
          let II = (0, KI.W)(XI, GI.tabSize) % (0, fI.Z)(GI) || (0, fI.Z)(GI);
          for (let LI = 0; LI < II && " " == XI[XI.length - 1 - LI]; LI++) SI--;
          aI = SI
        } else aI = (0, KI.X)(uI.text, SI - uI.from, LI, LI) + uI.from, aI == SI && uI.number != (LI ? GI.doc.lines : 1) ? aI += LI ? 1 : -1 : !LI && /[\ufe00-\ufe0f]/.test(uI.text.slice(aI - uI.from, SI - uI.from)) && (aI = (0, KI.X)(uI.text, aI - uI.from, !1, !1) + uI.from);
        return aI
      })),
      WL = II => sL(II, !1, !0),
      FL = II => sL(II, !0, !1),
      lL = (II, LI) => mL(II, (eI => {
        let AI = eI.head,
          {
            state: XI
          } = II,
          aI = XI.doc.lineAt(AI),
          SI = XI.charCategorizer(AI);
        for (let II = null;;) {
          if (AI == (LI ? aI.to : aI.from)) {
            AI == eI.head && aI.number != (LI ? XI.doc.lines : 1) && (AI += LI ? 1 : -1);
            break
          }
          let fI = (0, KI.X)(aI.text, AI - aI.from, LI) + aI.from,
            GI = aI.text.slice(Math.min(AI, fI) - aI.from, Math.max(AI, fI) - aI.from),
            uI = SI(GI);
          if (null != II && uI != II) break;
          " " == GI && AI == eI.head || (II = uI), AI = fI
        }
        return AI
      })),
      nL = II => lL(II, !1);

    function DL(II) {
      let LI = [],
        eI = -1;
      for (let AI of II.selection.cT) {
        let XI = II.doc.lineAt(AI.from),
          aI = II.doc.lineAt(AI.to);
        if (AI.empty || AI.to != aI.from || (aI = II.doc.lineAt(AI.to - 1)), eI >= XI.number) {
          let II = LI[LI.length - 1];
          II.to = aI.to, II.cT.push(AI)
        } else LI.push({
          from: XI.from,
          to: aI.to,
          cT: [AI]
        });
        eI = aI.number + 1
      }
      return LI
    }

    function OL(II, LI, eI) {
      if (II.readOnly) return !1;
      let AI = [],
        XI = [];
      for (let aI of DL(II)) {
        if (eI ? aI.to == II.doc.length : 0 == aI.from) continue;
        let LI = II.doc.lineAt(eI ? aI.to + 1 : aI.from - 1),
          SI = LI.length + 1;
        if (eI) {
          AI.push({
            from: aI.to,
            to: LI.to
          }, {
            from: aI.from,
            insert: LI.text + II.lineBreak
          });
          for (let LI of aI.cT) XI.push(KI.m.range(Math.min(II.doc.length, LI.anchor + SI), Math.min(II.doc.length, LI.head + SI)))
        } else {
          AI.push({
            from: LI.from,
            to: aI.from
          }, {
            from: aI.to,
            insert: II.lineBreak + LI.text
          });
          for (let II of aI.cT) XI.push(KI.m.range(II.anchor - SI, II.head - SI))
        }
      }
      return !!AI.length && (LI(II.update({
        changes: AI,
        scrollIntoView: !0,
        selection: KI.m.create(XI, II.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function ML(II, LI, eI) {
      if (II.readOnly) return !1;
      let AI = [];
      for (let aI of DL(II)) eI ? AI.push({
        from: aI.from,
        insert: II.doc.slice(aI.from, aI.to) + II.lineBreak
      }) : AI.push({
        from: aI.to,
        insert: II.lineBreak + II.doc.slice(aI.from, aI.to)
      });
      let XI = II.changes(AI);
      return LI(II.update({
        changes: XI,
        selection: II.selection.map(XI, eI ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const NL = ZL(!1);

    function ZL(II) {
      return LI => {
        let {
          state: eI,
          dispatch: AI
        } = LI;
        if (eI.readOnly) return !1;
        let XI = eI.changeByRange((LI => {
          let {
            from: AI,
            to: XI
          } = LI, aI = eI.doc.lineAt(AI), SI = !II && AI == XI && function(II, LI) {
            if (/\(\)|\[\]|\{\}/.test(II.sliceDoc(LI - 1, LI + 1))) return {
              from: LI,
              to: LI
            };
            let eI, AI = (0, fI.Bb)(II).resolveInner(LI),
              XI = AI.childBefore(LI),
              aI = AI.childAfter(LI);
            return XI && aI && XI.to <= LI && aI.from >= LI && (eI = XI.type.prop(GI.i.closedBy)) && eI.indexOf(aI.name) > -1 && II.doc.lineAt(XI.to).from == II.doc.lineAt(aI.from).from && !/\S/.test(II.sliceDoc(XI.to, aI.from)) ? {
              from: XI.to,
              to: aI.from
            } : null
          }(eI, AI);
          II && (AI = XI = (XI <= aI.to ? aI : eI.doc.lineAt(XI)).to);
          let uI = new fI.h(eI, {
              simulateBreak: AI,
              simulateDoubleBreak: !!SI
            }),
            yI = (0, fI.ab)(uI, AI);
          for (null == yI && (yI = (0, KI.W)(/^\s*/.exec(eI.doc.lineAt(AI).text)[0], eI.tabSize)); XI < aI.to && /\s/.test(aI.text[XI - aI.from]);) XI++;
          SI ? ({
            from: AI,
            to: XI
          } = SI) : AI > aI.from && AI < aI.from + 100 && !/\S/.test(aI.text.slice(0, AI)) && (AI = aI.from);
          let TI = ["", (0, fI.jb)(eI, yI)];
          return SI && TI.push((0, fI.jb)(eI, uI.lineIndent(aI.from, -1))), {
            changes: {
              from: AI,
              to: XI,
              insert: KI.K.of(TI)
            },
            range: KI.m.cursor(AI + 1 + TI[1].length)
          }
        }));
        return AI(eI.update(XI, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function jL(II, LI) {
      let eI = -1;
      return II.changeByRange((AI => {
        let XI = [];
        for (let KI = AI.from; KI <= AI.to;) {
          let aI = II.doc.lineAt(KI);
          aI.number > eI && (AI.empty || AI.to > aI.from) && (LI(aI, XI, AI), eI = aI.number), KI = aI.to + 1
        }
        let aI = II.changes(XI);
        return {
          changes: XI,
          range: KI.m.range(aI.mapPos(AI.anchor, 1), aI.mapPos(AI.head, 1))
        }
      }))
    }
    const QL = II => {
        let {
          state: LI,
          dispatch: eI
        } = II;
        return !LI.readOnly && (eI(LI.update(jL(LI, ((II, eI) => {
          eI.push({
            from: II.from,
            insert: LI.facet(fI.nb)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      iL = II => {
        let {
          state: LI,
          dispatch: eI
        } = II;
        return !LI.readOnly && (eI(LI.update(jL(LI, ((II, eI) => {
          let AI = /^\s*/.exec(II.text)[0];
          if (!AI) return;
          let XI = (0, KI.W)(AI, LI.tabSize),
            aI = 0,
            SI = (0, fI.jb)(LI, Math.max(0, XI - (0, fI.Z)(LI)));
          for (; aI < AI.length && aI < SI.length && AI.charCodeAt(aI) == SI.charCodeAt(aI);) aI++;
          eI.push({
            from: II.from + aI,
            to: II.from + AI.length,
            insert: SI.slice(aI)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      VL = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: II => YI(II, (LI => kI(II.state, LI, !qI(II)))),
        shift: II => fL(II, (LI => kI(II.state, LI, !qI(II))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: II => YI(II, (LI => kI(II.state, LI, qI(II)))),
        shift: II => fL(II, (LI => kI(II.state, LI, qI(II))))
      }, {
        key: "Alt-ArrowUp",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II;
          return OL(LI, eI, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II;
          return ML(LI, eI, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II;
          return OL(LI, eI, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II;
          return ML(LI, eI, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: II => wL(II, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: II => wL(II, !0)
      }, {
        key: "Escape",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II, AI = LI.selection, XI = null;
          return AI.cT.length > 1 ? XI = KI.m.create([AI.main]) : AI.main.empty || (XI = KI.m.create([KI.m.cursor(AI.main.head)])), !!XI && (eI(xI(LI, XI)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: ZL(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II, AI = DL(LI).map((II => {
            let {
              from: eI,
              to: AI
            } = II;
            return KI.m.range(eI, Math.min(AI + 1, LI.doc.length))
          }));
          return eI(LI.update({
            selection: KI.m.create(AI),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II, AI = EI(LI.selection, (II => {
            let eI = (0, fI.Bb)(LI),
              AI = eI.resolveStack(II.from, 1);
            if (II.empty) {
              let LI = eI.resolveStack(II.from, -1);
              LI.node.from >= AI.node.from && LI.node.to <= AI.node.to && (AI = LI)
            }
            for (let LI = AI; LI; LI = LI.next) {
              let {
                node: eI
              } = LI;
              if ((eI.from < II.from && eI.to >= II.to || eI.to > II.to && eI.from <= II.from) && LI.next) return KI.m.range(eI.to, eI.from)
            }
            return II
          }));
          return !AI.eq(LI.selection) && (eI(xI(LI, AI)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: iL
      }, {
        key: "Mod-]",
        run: QL
      }, {
        key: "Mod-Alt-\\",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II;
          if (LI.readOnly) return !1;
          let AI = Object.create(null),
            XI = new fI.h(LI, {
              overrideIndentation: II => {
                let LI = AI[II];
                return null == LI ? -1 : LI
              }
            }),
            aI = jL(LI, ((II, eI, aI) => {
              let KI = (0, fI.ab)(XI, II.from);
              if (null == KI) return;
              /\S/.test(II.text) || (KI = 0);
              let SI = /^\s*/.exec(II.text)[0],
                GI = (0, fI.jb)(LI, KI);
              (SI != GI || aI.from < II.from + SI.length) && (AI[II.from] = KI, eI.push({
                from: II.from,
                to: II.from + SI.length,
                insert: GI
              }))
            }));
          return aI.changes.empty || eI(LI.update(aI, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: II => {
          if (II.state.readOnly) return !1;
          let {
            state: LI
          } = II, eI = LI.changes(DL(LI).map((II => {
            let {
              from: eI,
              to: AI
            } = II;
            return eI > 0 ? eI-- : AI < LI.doc.length && AI++, {
              from: eI,
              to: AI
            }
          }))), AI = EI(LI.selection, (LI => {
            let eI;
            if (II.lineWrapping) {
              let AI = II.lineBlockAt(LI.head),
                XI = II.coordsAtPos(LI.head, LI.assoc || 1);
              XI && (eI = AI.bottom + II.documentTop - XI.bottom + II.defaultLineHeight / 2)
            }
            return II.moveVertically(LI, !0, eI)
          })).map(eI);
          return II.dispatch({
            changes: eI,
            selection: AI,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II;
          return SL(LI, eI, !1)
        }
      }, {
        key: "Mod-/",
        run: II => {
          let {
            state: LI
          } = II, eI = LI.doc.lineAt(LI.selection.main.from), AI = vI(II.state, eI.from);
          return AI.line ? yI(II) : !!AI.block && HI(II)
        }
      }, {
        key: "Alt-A",
        run: TI
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: II => (II.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: tI,
        shift: uL,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: II => PI(II, !qI(II)),
        shift: II => TL(II, !qI(II)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: II => YI(II, (LI => KL(II, LI, !qI(II)))),
        shift: II => fL(II, (LI => KL(II, LI, !qI(II)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: gI,
        shift: yL,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: II => PI(II, qI(II)),
        shift: II => TL(II, qI(II)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: II => YI(II, (LI => KL(II, LI, qI(II)))),
        shift: II => fL(II, (LI => KL(II, LI, qI(II)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: IL,
        shift: vL,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: pL,
        shift: dL
      }, {
        mac: "Ctrl-ArrowUp",
        run: XL,
        shift: BL
      }, {
        key: "ArrowDown",
        run: LL,
        shift: cL,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: zL,
        shift: CL
      }, {
        mac: "Ctrl-ArrowDown",
        run: aL,
        shift: hL
      }, {
        key: "PageUp",
        run: XL,
        shift: BL
      }, {
        key: "PageDown",
        run: aL,
        shift: hL
      }, {
        key: "Home",
        run: II => YI(II, (LI => KL(II, LI, !1))),
        shift: II => fL(II, (LI => KL(II, LI, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: pL,
        shift: dL
      }, {
        key: "End",
        run: II => YI(II, (LI => KL(II, LI, !0))),
        shift: II => fL(II, (LI => KL(II, LI, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: zL,
        shift: CL
      }, {
        key: "Enter",
        run: NL,
        shift: NL
      }, {
        key: "Mod-a",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II;
          return eI(LI.update({
            selection: {
              anchor: 0,
              head: LI.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: WL,
        shift: WL,
        preventDefault: !0
      }, {
        key: "Delete",
        run: FL,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: nL,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: II => lL(II, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: II => mL(II, (LI => {
          let eI = II.moveToLineBoundary(LI, !1).head;
          return LI.head > eI ? eI : Math.max(0, LI.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: II => mL(II, (LI => {
          let eI = II.moveToLineBoundary(LI, !0).head;
          return LI.head < eI ? eI : Math.min(II.state.doc.length, LI.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: tI,
        shift: uL,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: gI,
        shift: yL
      }, {
        key: "Ctrl-p",
        run: IL,
        shift: vL
      }, {
        key: "Ctrl-n",
        run: LL,
        shift: cL
      }, {
        key: "Ctrl-a",
        run: II => YI(II, (LI => KI.m.cursor(II.lineBlockAt(LI.head).from, 1))),
        shift: II => fL(II, (LI => KI.m.cursor(II.lineBlockAt(LI.head).from)))
      }, {
        key: "Ctrl-e",
        run: II => YI(II, (LI => KI.m.cursor(II.lineBlockAt(LI.head).to, -1))),
        shift: II => fL(II, (LI => KI.m.cursor(II.lineBlockAt(LI.head).to)))
      }, {
        key: "Ctrl-d",
        run: FL
      }, {
        key: "Ctrl-h",
        run: WL
      }, {
        key: "Ctrl-k",
        run: II => mL(II, (LI => {
          let eI = II.lineBlockAt(LI.head).to;
          return LI.head < eI ? eI : Math.min(II.state.doc.length, LI.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: nL
      }, {
        key: "Ctrl-o",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II;
          if (LI.readOnly) return !1;
          let AI = LI.changeByRange((II => ({
            changes: {
              from: II.from,
              to: II.to,
              insert: KI.K.of(["", ""])
            },
            range: KI.m.cursor(II.from)
          })));
          return eI(LI.update(AI, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: II => {
          let {
            state: LI,
            dispatch: eI
          } = II;
          if (LI.readOnly) return !1;
          let AI = LI.changeByRange((II => {
            if (!II.empty || 0 == II.from || II.from == LI.doc.length) return {
              range: II
            };
            let eI = II.from,
              AI = LI.doc.lineAt(eI),
              XI = eI == AI.from ? eI - 1 : (0, KI.X)(AI.text, eI - AI.from, !1) + AI.from,
              aI = eI == AI.to ? eI + 1 : (0, KI.X)(AI.text, eI - AI.from, !0) + AI.from;
            return {
              changes: {
                from: XI,
                to: aI,
                insert: LI.doc.slice(eI, aI).append(LI.doc.slice(XI, eI))
              },
              range: KI.m.cursor(aI)
            }
          }));
          return !AI.changes.empty && (eI(LI.update(AI, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: aL
      }].map((II => ({
        mac: II.key,
        run: II.run,
        shift: II.shift
      }))))),
      EL = {
        key: "Tab",
        run: QL,
        shift: iL
      };
    var xL = eI(54723),
      YL = eI(54676),
      rL = eI(54728),
      RL = function(II) {
        void 0 === II && (II = {});
        var {
          crosshairCursor: LI = !1
        } = II, eI = [];
        !1 !== II.closeBracketsKeymap && (eI = eI.concat(YL.f)), !1 !== II.defaultKeymap && (eI = eI.concat(VL)), !1 !== II.searchKeymap && (eI = eI.concat(xL.g)), !1 !== II.historyKeymap && (eI = eI.concat(VI)), !1 !== II.foldKeymap && (eI = eI.concat(fI.R)), !1 !== II.completionKeymap && (eI = eI.concat(YL.j)), !1 !== II.lintKeymap && (eI = eI.concat(rL.e));
        var AI = [];
        return !1 !== II.lineNumbers && AI.push((0, SI.V)()), !1 !== II.highlightActiveLineGutter && AI.push((0, SI.L)()), !1 !== II.highlightSpecialChars && AI.push((0, SI.N)()), !1 !== II.history && AI.push(function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [CI, dI.of(II), SI.i.domEventHandlers({
            beforeinput(II, LI) {
              let eI = "historyUndo" == II.inputType ? mI : "historyRedo" == II.inputType ? UI : null;
              return !!eI && (II.preventDefault(), eI(LI))
            }
          })]
        }()), !1 !== II.foldGutter && AI.push((0, fI.J)()), !1 !== II.drawSelection && AI.push((0, SI.x)()), !1 !== II.dropCursor && AI.push((0, SI.z)()), !1 !== II.allowMultipleSelections && AI.push(KI.p.allowMultipleSelections.of(!0)), !1 !== II.indentOnInput && AI.push((0, fI.gb)()), !1 !== II.syntaxHighlighting && AI.push((0, fI.vb)(fI.x, {
          fallback: !0
        })), !1 !== II.bracketMatching && AI.push((0, fI.s)()), !1 !== II.closeBrackets && AI.push((0, YL.g)()), !1 !== II.autocompletion && AI.push((0, YL.c)()), !1 !== II.rectangularSelection && AI.push((0, SI.db)()), !1 !== LI && AI.push((0, SI.t)()), !1 !== II.highlightActiveLine && AI.push((0, SI.M)()), !1 !== II.highlightSelectionMatches && AI.push((0, xL.e)()), II.tabSize && "number" === typeof II.tabSize && AI.push(fI.nb.of(" ".repeat(II.tabSize))), AI.concat([SI.T.of(eI.flat())]).filter(Boolean)
      },
      qL = eI(54711);
    const tL = "#e5c07b",
      gL = "#e06c75",
      PL = "#56b6c2",
      bL = "#ffffff",
      kL = "#abb2bf",
      oL = "#7d8799",
      Ie = "#61afef",
      Le = "#98c379",
      ee = "#d19a66",
      Ae = "#c678dd",
      Xe = "#21252b",
      ae = "#2c313a",
      Ke = "#282c34",
      Se = "#353a42",
      fe = "#3E4451",
      Ge = "#528bff",
      ue = SI.i.theme({
        "&": {
          color: kL,
          backgroundColor: Ke
        },
        ".cm-content": {
          caretColor: Ge
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Ge
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: fe
        },
        ".cm-panels": {
          backgroundColor: Xe,
          color: kL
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
          backgroundColor: Ke,
          color: oL,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: ae
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Se
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Se,
          borderBottomColor: Se
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: ae,
            color: kL
          }
        }
      }, {
        dark: !0
      }),
      ye = fI.e.define([{
        tag: qL.i.keyword,
        color: Ae
      }, {
        tag: [qL.i.name, qL.i.deleted, qL.i.character, qL.i.propertyName, qL.i.macroName],
        color: gL
      }, {
        tag: [qL.i.function(qL.i.variableName), qL.i.labelName],
        color: Ie
      }, {
        tag: [qL.i.color, qL.i.constant(qL.i.name), qL.i.standard(qL.i.name)],
        color: ee
      }, {
        tag: [qL.i.definition(qL.i.name), qL.i.separator],
        color: kL
      }, {
        tag: [qL.i.typeName, qL.i.className, qL.i.number, qL.i.changed, qL.i.annotation, qL.i.modifier, qL.i.self, qL.i.namespace],
        color: tL
      }, {
        tag: [qL.i.operator, qL.i.operatorKeyword, qL.i.url, qL.i.escape, qL.i.regexp, qL.i.link, qL.i.special(qL.i.string)],
        color: PL
      }, {
        tag: [qL.i.meta, qL.i.comment],
        color: oL
      }, {
        tag: qL.i.strong,
        fontWeight: "bold"
      }, {
        tag: qL.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: qL.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: qL.i.link,
        color: oL,
        textDecoration: "underline"
      }, {
        tag: qL.i.heading,
        fontWeight: "bold",
        color: gL
      }, {
        tag: [qL.i.atom, qL.i.bool, qL.i.special(qL.i.variableName)],
        color: ee
      }, {
        tag: [qL.i.processingInstruction, qL.i.string, qL.i.inserted],
        color: Le
      }, {
        tag: qL.i.invalid,
        color: bL
      }]),
      Te = [ue, (0, fI.vb)(ye)];
    var He = SI.i.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class ve {
      constructor(II, LI) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = LI, this.timeoutMS = LI, this.callbacks.push(II)
      }
      gy() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var II = this.callbacks.slice();
          this.callbacks.length = 0, II.forEach((II => {
            try {
              II()
            } catch (LI) {
              console.error("TimeoutLatch callback error:", LI)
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
    class ce {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(II) {
        this.latches.add(II), this.start()
      }
      remove(II) {
        this.latches.delete(II), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((II => {
            II.gy(), II.isDone && this.remove(II)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var Je = null,
      Be = KI.c.define(),
      he = [];

    function pe(II) {
      var {
        value: LI,
        selection: eI,
        onChange: AI,
        onStatistics: XI,
        onCreateEditor: fI,
        onUpdate: GI,
        extensions: uI = he,
        autoFocus: yI,
        theme: TI = "light",
        height: HI = null,
        minHeight: vI = null,
        maxHeight: cI = null,
        width: JI = null,
        minWidth: BI = null,
        maxWidth: hI = null,
        placeholder: pI = "",
        editable: zI = !0,
        readOnly: dI = !1,
        indentWithTab: CI = !0,
        basicSetup: wI = !0,
        root: mI,
        initialState: UI
      } = II, [sI, WI] = (0, aI.useState)(), [FI, lI] = (0, aI.useState)(), [nI, DI] = (0, aI.useState)(), OI = (0, aI.useState)((() => ({
        current: null
      })))[0], MI = (0, aI.useState)((() => ({
        current: null
      })))[0], NI = SI.i.theme({
        "&": {
          height: HI,
          minHeight: vI,
          maxHeight: cI,
          width: JI,
          minWidth: BI,
          maxWidth: hI
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), ZI = SI.i.updateListener.of((II => {
        if (II.docChanged && "function" === typeof AI && !II.transactions.some((II => II.annotation(Be)))) {
          OI.current ? OI.current.reset() : (OI.current = new ve((() => {
            if (MI.current) {
              var II = MI.current;
              MI.current = null, II()
            }
            OI.current = null
          }), 200), ("undefined" === typeof window ? new ce : (Je || (Je = new ce), Je)).add(OI.current));
          var LI = II.state.doc.toString();
          AI(LI, II)
        }
        XI && XI((II => ({
          line: II.state.doc.lineAt(II.state.selection.main.from),
          lineCount: II.state.doc.lines,
          lineBreak: II.state.lineBreak,
          length: II.state.doc.length,
          readOnly: II.state.readOnly,
          tabSize: II.state.tabSize,
          selection: II.state.selection,
          selectionAsSingle: II.state.selection.asSingle().main,
          cT: II.state.selection.cT,
          selectionCode: II.state.sliceDoc(II.state.selection.main.from, II.state.selection.main.to),
          selections: II.state.selection.cT.map((LI => II.state.sliceDoc(LI.from, LI.to))),
          selectedText: II.state.selection.cT.some((II => !II.empty))
        }))(II))
      })), jI = function(II) {
        void 0 === II && (II = {});
        var {
          indentWithTab: LI = !0,
          editable: eI = !0,
          readOnly: AI = !1,
          theme: XI = "light",
          placeholder: aI = "",
          basicSetup: fI = !0
        } = II, GI = [];
        switch (LI && GI.unshift(SI.T.of([EL])), fI && ("boolean" === typeof fI ? GI.unshift(RL()) : GI.unshift(RL(fI))), aI && GI.unshift((0, SI.$)(aI)), XI) {
          case "light":
            GI.push(He);
            break;
          case "dark":
            GI.push(Te);
            break;
          case "none":
            break;
          default:
            GI.push(XI)
        }
        return !1 === eI && GI.push(SI.i.editable.of(!1)), AI && GI.push(KI.p.readOnly.of(!0)), [...GI]
      }({
        theme: TI,
        editable: zI,
        readOnly: dI,
        placeholder: pI,
        indentWithTab: CI,
        basicSetup: wI
      }), QI = [ZI, NI, ...jI];
      return GI && "function" === typeof GI && QI.push(SI.i.updateListener.of(GI)), QI = QI.concat(uI), (0, aI.useLayoutEffect)((() => {
        if (sI && !nI) {
          var II = {
              doc: LI,
              selection: eI,
              extensions: QI
            },
            AI = UI ? KI.p.fromJSON(UI.json, II, UI.fields) : KI.p.create(II);
          if (DI(AI), !FI) {
            var XI = new SI.i({
              state: AI,
              parent: sI,
              root: mI
            });
            lI(XI), fI && fI(XI, AI)
          }
        }
        return () => {
          FI && (DI(void 0), lI(void 0))
        }
      }), [sI, nI]), (0, aI.useEffect)((() => {
        II.container && WI(II.container)
      }), [II.container]), (0, aI.useEffect)((() => () => {
        FI && (FI.destroy(), lI(void 0)), OI.current && (OI.current.cancel(), OI.current = null)
      }), [FI]), (0, aI.useEffect)((() => {
        yI && FI && FI.focus()
      }), [yI, FI]), (0, aI.useEffect)((() => {
        FI && FI.dispatch({
          effects: KI.F.reconfigure.of(QI)
        })
      }), [TI, uI, HI, vI, cI, JI, BI, hI, pI, zI, dI, CI, wI, AI, GI]), (0, aI.useEffect)((() => {
        if (void 0 !== LI) {
          var II = FI ? FI.state.doc.toString() : "";
          if (FI && LI !== II) {
            var eI = () => {
              FI && LI !== FI.state.doc.toString() && FI.dispatch({
                changes: {
                  from: 0,
                  to: FI.state.doc.toString().length,
                  insert: LI || ""
                },
                annotations: [Be.of(!0)]
              })
            };
            OI.current && !OI.current.isDone ? MI.current = eI : eI()
          }
        }
      }), [LI, FI]), {
        state: nI,
        setState: DI,
        view: FI,
        setView: lI,
        container: sI,
        setContainer: WI
      }
    }
    var ze = eI(1336),
      de = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      Ce = (0, aI.forwardRef)(((II, LI) => {
        var {
          className: eI,
          value: KI = "",
          selection: SI,
          extensions: fI = [],
          onChange: GI,
          onStatistics: uI,
          onCreateEditor: yI,
          onUpdate: TI,
          autoFocus: HI,
          theme: vI = "light",
          height: cI,
          minHeight: JI,
          maxHeight: BI,
          width: hI,
          minWidth: pI,
          maxWidth: zI,
          basicSetup: dI,
          placeholder: CI,
          indentWithTab: wI,
          editable: mI,
          readOnly: UI,
          root: sI,
          initialState: WI
        } = II, FI = (0, XI.b)(II, de), lI = (0, aI.useRef)(null), {
          state: nI,
          view: DI,
          container: OI,
          setContainer: MI
        } = pe({
          root: sI,
          value: KI,
          autoFocus: HI,
          theme: vI,
          height: cI,
          minHeight: JI,
          maxHeight: BI,
          width: hI,
          minWidth: pI,
          maxWidth: zI,
          basicSetup: dI,
          placeholder: CI,
          indentWithTab: wI,
          editable: mI,
          readOnly: UI,
          selection: SI,
          onChange: GI,
          onStatistics: uI,
          onCreateEditor: yI,
          onUpdate: TI,
          extensions: fI,
          initialState: WI
        });
        (0, aI.useImperativeHandle)(LI, (() => ({
          editor: lI.current,
          state: nI,
          view: DI
        })), [lI, OI, nI, DI]);
        var NI = (0, aI.useCallback)((II => {
          lI.current = II, MI(II)
        }), [MI]);
        if ("string" !== typeof KI) throw new Error("value must be typeof string but got " + typeof KI);
        var ZI = "string" === typeof vI ? "cm-theme-" + vI : "cm-theme";
        return (0, ze.jsx)("div", (0, AI.d)({
          ref: NI,
          className: ZI + (eI ? " " + eI : "")
        }, FI))
      }));
    Ce.displayName = "CodeMirror";
    const we = Ce
  },
  54698: (II, LI, eI) => {
    function AI() {
      var II = arguments[0];
      "string" == typeof II && (II = document.createElement(II));
      var LI = 1,
        eI = arguments[1];
      if (eI && "object" == typeof eI && null == eI.nodeType && !Array.isArray(eI)) {
        for (var AI in eI)
          if (Object.prototype.hasOwnProperty.call(eI, AI)) {
            var aI = eI[AI];
            "string" == typeof aI ? II.setAttribute(AI, aI) : null != aI && (II[AI] = aI)
          } LI++
      }
      for (; LI < arguments.length; LI++) XI(II, arguments[LI]);
      return II
    }

    function XI(II, LI) {
      if ("string" == typeof LI) II.appendChild(document.createTextNode(LI));
      else if (null == LI);
      else if (null != LI.nodeType) II.appendChild(LI);
      else {
        if (!Array.isArray(LI)) throw new RangeError("Unsupported child node: " + LI);
        for (var eI = 0; eI < LI.length; eI++) XI(II, LI[eI])
      }
    }
    eI.d(LI, {
      b: () => AI
    })
  },
  54693: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI
    });
    const AI = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      XI = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      aI = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class KI {
      constructor(II, LI) {
        this.rules = [];
        let {
          finish: eI
        } = LI || {};

        function AI(II) {
          return /^@/.test(II) ? [II] : II.split(/,\s*/)
        }

        function XI(II, LI, aI, KI) {
          let SI = [],
            fI = /^@(\w+)\b/.exec(II[0]),
            GI = fI && "keyframes" == fI[1];
          if (fI && null == LI) return aI.push(II[0] + ";");
          for (let eI in LI) {
            let KI = LI[eI];
            if (/&/.test(eI)) XI(eI.split(/,\s*/).map((LI => II.map((II => LI.replace(/&/, II))))).reduce(((II, LI) => II.concat(LI))), KI, aI);
            else if (KI && "object" == typeof KI) {
              if (!fI) throw new RangeError("The value of a property (" + eI + ") should be a primitive value.");
              XI(AI(eI), KI, SI, GI)
            } else null != KI && SI.push(eI.replace(/_.*/, "").replace(/[A-Z]/g, (II => "-" + II.toLowerCase())) + ": " + KI + ";")
          }(SI.length || GI) && aI.push((!eI || fI || KI ? II : II.map(eI)).join(", ") + " {" + SI.join(" ") + "}")
        }
        for (let aI in II) XI(AI(aI), II[aI], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let II = aI[AI] || 1;
        return aI[AI] = II + 1, "\u037c" + II.toString(36)
      }
      static mount(II, LI, eI) {
        let AI = II[XI],
          aI = eI && eI.nonce;
        AI ? aI && AI.setNonce(aI) : AI = new fI(II, aI), AI.mount(Array.isArray(LI) ? LI : [LI], II)
      }
    }
    let SI = new Map;
    class fI {
      constructor(II, LI) {
        let eI = II.ownerDocument || II,
          AI = eI.defaultView;
        if (!II.head && II.adoptedStyleSheets && AI.CSSStyleSheet) {
          let LI = SI.get(eI);
          if (LI) return II[XI] = LI;
          this.sheet = new AI.CSSStyleSheet, SI.set(eI, this)
        } else this.styleTag = eI.createElement("style"), LI && this.styleTag.setAttribute("nonce", LI);
        this.modules = [], II[XI] = this
      }
      mount(II, LI) {
        let eI = this.sheet,
          AI = 0,
          XI = 0;
        for (let aI = 0; aI < II.length; aI++) {
          let LI = II[aI],
            KI = this.modules.indexOf(LI);
          if (KI < XI && KI > -1 && (this.modules.splice(KI, 1), XI--, KI = -1), -1 == KI) {
            if (this.modules.splice(XI++, 0, LI), eI)
              for (let II = 0; II < LI.rules.length; II++) eI.insertRule(LI.rules[II], AI++)
          } else {
            for (; XI < KI;) AI += this.modules[XI++].rules.length;
            AI += LI.rules.length, XI++
          }
        }
        if (eI) LI.adoptedStyleSheets.indexOf(this.sheet) < 0 && (LI.adoptedStyleSheets = [this.sheet, ...LI.adoptedStyleSheets]);
        else {
          let II = "";
          for (let LI = 0; LI < this.modules.length; LI++) II += this.modules[LI].getRules() + "\n";
          this.styleTag.textContent = II;
          let eI = LI.head || LI;
          this.styleTag.parentNode != eI && eI.insertBefore(this.styleTag, eI.firstChild)
        }
      }
      setNonce(II) {
        this.styleTag && this.styleTag.getAttribute("nonce") != II && this.styleTag.setAttribute("nonce", II)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);