export const id = 365;
export const ids = [365];
export const modules = {
  55078: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => hx,
      e: () => ox,
      f: () => Px,
      g: () => Ym,
      k: () => Ux,
      o: () => cm,
      p: () => ex
    });
    var am = Qm(55085),
      Xm = Qm(55090),
      Om = Qm(55103);
    class nm {
      constructor(mm, xm, Qm, am) {
        this.state = mm, this.pos = xm, this.explicit = Qm, this.view = am, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(mm) {
        let xm = (0, Om.gb)(this.state).resolveInner(this.pos, -1);
        for (; xm && mm.indexOf(xm.name) < 0;) xm = xm.parent;
        return xm ? {
          from: xm.from,
          to: this.pos,
          text: this.state.sliceDoc(xm.from, this.pos),
          type: xm.type
        } : null
      }
      matchBefore(mm) {
        let xm = this.state.doc.lineAt(this.pos),
          Qm = Math.max(xm.from, this.pos - 250),
          am = xm.text.slice(Qm - xm.from, this.pos - xm.from),
          Xm = am.search(em(mm, !1));
        return Xm < 0 ? null : {
          from: Qm + Xm,
          to: this.pos,
          text: am.slice(Xm)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(mm, xm, Qm) {
        "abort" == mm && this.abortListeners && (this.abortListeners.push(xm), Qm && Qm.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function gm(mm) {
      let xm = Object.keys(mm).join(""),
        Qm = /\w/.test(xm);
      return Qm && (xm = xm.replace(/\w/g, "")), `[${Qm?"\\w":""}${xm.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Ym(mm) {
      let xm = mm.map((mm => "string" == typeof mm ? {
          label: mm
        } : mm)),
        [Qm, am] = xm.every((mm => /^\w+$/.test(mm.label))) ? [/\w*$/, /\w+$/] : function(mm) {
          let xm = Object.create(null),
            Qm = Object.create(null);
          for (let {
              label: Xm
            }
            of mm) {
            xm[Xm[0]] = !0;
            for (let mm = 1; mm < Xm.length; mm++) Qm[Xm[mm]] = !0
          }
          let am = gm(xm) + gm(Qm) + "*$";
          return [new RegExp("^" + am), new RegExp(am)]
        }(xm);
      return mm => {
        let Xm = mm.matchBefore(am);
        return Xm || mm.explicit ? {
          from: Xm ? Xm.from : mm.pos,
          options: xm,
          validFor: Qm
        } : null
      }
    }

    function cm(mm, xm) {
      return Qm => {
        for (let xm = (0, Om.gb)(Qm.state).resolveInner(Qm.pos, -1); xm; xm = xm.parent) {
          if (mm.indexOf(xm.name) > -1) return null;
          if (xm.type.isTop) break
        }
        return xm(Qm)
      }
    }
    class Km {
      constructor(mm, xm, Qm, am) {
        this.completion = mm, this.source = xm, this.match = Qm, this.score = am
      }
    }

    function ym(mm) {
      return mm.selection.main.from
    }

    function em(mm, xm) {
      var Qm;
      let {
        source: am
      } = mm, Xm = xm && "^" != am[0], Om = "$" != am[am.length - 1];
      return Xm || Om ? new RegExp(`${Xm?"^":""}(?:${am})${Om?"$":""}`, null !== (Qm = mm.flags) && void 0 !== Qm ? Qm : mm.ignoreCase ? "i" : "") : mm
    }
    const Fm = am.e.define();

    function bm(mm, xm, Qm, Xm) {
      let {
        main: Om
      } = mm.selection, nm = Qm - Om.from, gm = Xm - Om.from;
      return {
        ...mm.changeByRange((Ym => {
          if (Ym != Om && Qm != Xm && mm.sliceDoc(Ym.from + nm, Ym.from + gm) != mm.sliceDoc(Qm, Xm)) return {
            range: Ym
          };
          let cm = mm.toText(xm);
          return {
            changes: {
              from: Ym.from + nm,
              to: Xm == Om.from ? Ym.to : Ym.from + gm,
              insert: cm
            },
            range: am.m.cursor(Ym.from + nm + cm.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Vm = new WeakMap;

    function Dm(mm) {
      if (!Array.isArray(mm)) return mm;
      let xm = Vm.get(mm);
      return xm || Vm.set(mm, xm = Ym(mm)), xm
    }
    const um = am.J.define(),
      Pm = am.J.define();
    class tm {
      constructor(mm) {
        this.pattern = mm, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let xm = 0; xm < mm.length;) {
          let Qm = (0, am.Q)(mm, xm),
            Xm = (0, am.U)(Qm);
          this.chars.push(Qm);
          let Om = mm.slice(xm, xm + Xm),
            nm = Om.toUpperCase();
          this.folded.push((0, am.Q)(nm == Om ? Om.toLowerCase() : nm, 0)), xm += Xm
        }
        this.astral = mm.length != this.chars.length
      }
      ret(mm, xm) {
        return this.score = mm, this.matched = xm, this
      }
      match(mm) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (mm.length < this.pattern.length) return null;
        let {
          chars: xm,
          folded: Qm,
          any: Xm,
          precise: Om,
          byWord: nm
        } = this;
        if (1 == xm.length) {
          let Xm = (0, am.Q)(mm, 0),
            Om = (0, am.U)(Xm),
            nm = Om == mm.length ? 0 : -100;
          if (Xm == xm[0]);
          else {
            if (Xm != Qm[0]) return null;
            nm += -200
          }
          return this.ret(nm, [0, Om])
        }
        let gm = mm.indexOf(this.pattern);
        if (0 == gm) return this.ret(mm.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Ym = xm.length,
          cm = 0;
        if (gm < 0) {
          for (let Om = 0, nm = Math.min(mm.length, 200); Om < nm && cm < Ym;) {
            let nm = (0, am.Q)(mm, Om);
            nm != xm[cm] && nm != Qm[cm] || (Xm[cm++] = Om), Om += (0, am.U)(nm)
          }
          if (cm < Ym) return null
        }
        let Km = 0,
          ym = 0,
          em = !1,
          Fm = 0,
          bm = -1,
          Vm = -1,
          Dm = /[a-z]/.test(mm),
          um = !0;
        for (let Pm = 0, tm = Math.min(mm.length, 200), Jm = 0; Pm < tm && ym < Ym;) {
          let Xm = (0, am.Q)(mm, Pm);
          gm < 0 && (Km < Ym && Xm == xm[Km] && (Om[Km++] = Pm), Fm < Ym && (Xm == xm[Fm] || Xm == Qm[Fm] ? (0 == Fm && (bm = Pm), Vm = Pm + 1, Fm++) : Fm = 0));
          let cm, tm = Xm < 255 ? Xm >= 48 && Xm <= 57 || Xm >= 97 && Xm <= 122 ? 2 : Xm >= 65 && Xm <= 90 ? 1 : 0 : (cm = (0, am.eb)(Xm)) != cm.toLowerCase() ? 1 : cm != cm.toUpperCase() ? 2 : 0;
          (!Pm || 1 == tm && Dm || 0 == Jm && 0 != tm) && (xm[ym] == Xm || Qm[ym] == Xm && (em = !0) ? nm[ym++] = Pm : nm.length && (um = !1)), Jm = tm, Pm += (0, am.U)(Xm)
        }
        return ym == Ym && 0 == nm[0] && um ? this.result((em ? -200 : 0) - 100, nm, mm) : Fm == Ym && 0 == bm ? this.ret(-200 - mm.length + (Vm == mm.length ? 0 : -100), [0, Vm]) : gm > -1 ? this.ret(-700 - mm.length, [gm, gm + this.pattern.length]) : Fm == Ym ? this.ret(-900 - mm.length, [bm, Vm]) : ym == Ym ? this.result((em ? -200 : 0) - 100 - 700 + (um ? 0 : -1100), nm, mm) : 2 == xm.length ? null : this.result((Xm[0] ? -700 : 0) - 200 - 1100, Xm, mm)
      }
      result(mm, xm, Qm) {
        let Xm = [],
          Om = 0;
        for (let nm of xm) {
          let mm = nm + (this.astral ? (0, am.U)((0, am.Q)(Qm, nm)) : 1);
          Om && Xm[Om - 1] == nm ? Xm[Om - 1] = mm : (Xm[Om++] = nm, Xm[Om++] = mm)
        }
        return this.ret(mm - Qm.length, Xm)
      }
    }
    class Jm {
      constructor(mm) {
        this.pattern = mm, this.matched = [], this.score = 0, this.folded = mm.toLowerCase()
      }
      match(mm) {
        if (mm.length < this.pattern.length) return null;
        let xm = mm.slice(0, this.pattern.length),
          Qm = xm == this.pattern ? 0 : xm.toLowerCase() == this.folded ? -200 : null;
        return null == Qm ? null : (this.matched = [0, xm.length], this.score = Qm + (mm.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Am = am.s.define({
      combine: mm => (0, am.Y)(mm, {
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
        positionInfo: km,
        filterStrict: !1,
        compareCompletions: (mm, xm) => (mm.sortText || mm.label).localeCompare(xm.sortText || xm.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (mm, xm) => mm && xm,
        closeOnBlur: (mm, xm) => mm && xm,
        icons: (mm, xm) => mm && xm,
        tooltipClass: (mm, xm) => Qm => Zm(mm(Qm), xm(Qm)),
        optionClass: (mm, xm) => Qm => Zm(mm(Qm), xm(Qm)),
        addToOptions: (mm, xm) => mm.concat(xm),
        filterStrict: (mm, xm) => mm || xm
      })
    });

    function Zm(mm, xm) {
      return mm ? xm ? mm + " " + xm : mm : xm
    }

    function km(mm, xm, Qm, am, Om, nm) {
      let gm, Ym, cm = mm.textDirection == Xm.f.RTL,
        Km = cm,
        ym = !1,
        em = "top",
        Fm = xm.left - Om.left,
        bm = Om.right - xm.right,
        Vm = am.right - am.left,
        Dm = am.bottom - am.top;
      if (Km && Fm < Math.min(Vm, bm) ? Km = !1 : !Km && bm < Math.min(Vm, Fm) && (Km = !0), Vm <= (Km ? Fm : bm)) gm = Math.max(Om.top, Math.min(Qm.top, Om.bottom - Dm)) - xm.top, Ym = Math.min(400, Km ? Fm : bm);
      else {
        ym = !0, Ym = Math.min(400, (cm ? xm.right : Om.right - xm.left) - 30);
        let mm = Om.bottom - xm.bottom;
        mm >= Dm || mm > xm.top ? gm = Qm.bottom - xm.top : (em = "bottom", gm = xm.bottom - Qm.top)
      }
      return {
        style: `${em}: ${gm/((xm.bottom-xm.top)/nm.offsetHeight)}px; max-width: ${Ym/((xm.right-xm.left)/nm.offsetWidth)}px`,
        class: "cm-completionInfo-" + (ym ? cm ? "left-narrow" : "right-narrow" : Km ? "left" : "right")
      }
    }
    const om = am.J.define();

    function Sm(mm, xm, Qm) {
      if (mm <= Qm) return {
        from: 0,
        to: mm
      };
      if (xm < 0 && (xm = 0), xm <= mm >> 1) {
        let mm = Math.floor(xm / Qm);
        return {
          from: mm * Qm,
          to: (mm + 1) * Qm
        }
      }
      let am = Math.floor((mm - xm) / Qm);
      return {
        from: mm - (am + 1) * Qm,
        to: mm - am * Qm
      }
    }
    class Tm {
      constructor(mm, xm, Qm) {
        this.view = mm, this.stateField = xm, this.applyCompletion = Qm, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: mm => this.placeInfo(mm),
          key: this
        }, this.space = null, this.currentClass = "";
        let am = mm.state.field(xm),
          {
            options: Xm,
            selected: Om
          } = am.open,
          nm = mm.state.facet(Am);
        this.optionContent = function(mm) {
          let xm = mm.addToOptions.slice();
          return mm.icons && xm.push({
            render(mm) {
              let xm = document.createElement("div");
              return xm.classList.add("cm-completionIcon"), mm.type && xm.classList.add(...mm.type.split(/\s+/g).map((mm => "cm-completionIcon-" + mm))), xm.setAttribute("aria-hidden", "true"), xm
            },
            position: 20
          }), xm.push({
            render(mm, xm, Qm, am) {
              let Xm = document.createElement("span");
              Xm.className = "cm-completionLabel";
              let Om = mm.displayLabel || mm.label,
                nm = 0;
              for (let gm = 0; gm < am.length;) {
                let mm = am[gm++],
                  xm = am[gm++];
                mm > nm && Xm.appendChild(document.createTextNode(Om.slice(nm, mm)));
                let Qm = Xm.appendChild(document.createElement("span"));
                Qm.appendChild(document.createTextNode(Om.slice(mm, xm))), Qm.className = "cm-completionMatchedText", nm = xm
              }
              return nm < Om.length && Xm.appendChild(document.createTextNode(Om.slice(nm))), Xm
            },
            position: 50
          }, {
            render(mm) {
              if (!mm.detail) return null;
              let xm = document.createElement("span");
              return xm.className = "cm-completionDetail", xm.textContent = mm.detail, xm
            },
            position: 80
          }), xm.sort(((mm, xm) => mm.position - xm.position)).map((mm => mm.render))
        }(nm), this.optionClass = nm.optionClass, this.tooltipClass = nm.tooltipClass, this.range = Sm(Xm.length, Om, nm.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(mm.state), this.dom.addEventListener("mousedown", (Qm => {
          let {
            options: am
          } = mm.state.field(xm).open;
          for (let xm, Xm = Qm.target; Xm && Xm != this.dom; Xm = Xm.parentNode)
            if ("LI" == Xm.nodeName && (xm = /-(\d+)$/.exec(Xm.id)) && +xm[1] < am.length) return this.applyCompletion(mm, am[+xm[1]]), void Qm.preventDefault();
          if (Qm.target == this.list) {
            let xm = this.list.classList.contains("cm-completionListIncompleteTop") && Qm.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Qm.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != xm && (mm.dispatch({
              effects: om.of(xm)
            }), Qm.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (xm => {
          let Qm = mm.state.field(this.stateField, !1);
          Qm && Qm.tooltip && mm.state.facet(Am).closeOnBlur && xm.relatedTarget != mm.contentDOM && mm.dispatch({
            effects: Pm.of(null)
          })
        })), this.showOptions(Xm, am.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(mm, xm) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(mm, xm, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(mm) {
        var xm;
        let Qm = mm.state.field(this.stateField),
          am = mm.startState.field(this.stateField);
        if (this.updateTooltipClass(mm.state), Qm != am) {
          let {
            options: Xm,
            selected: Om,
            disabled: nm
          } = Qm.open;
          am.open && am.open.options == Xm || (this.range = Sm(Xm.length, Om, mm.state.facet(Am).maxRenderedOptions), this.showOptions(Xm, Qm.id)), this.updateSel(), nm != (null === (xm = am.open) || void 0 === xm ? void 0 : xm.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!nm)
        }
      }
      updateTooltipClass(mm) {
        let xm = this.tooltipClass(mm);
        if (xm != this.currentClass) {
          for (let mm of this.currentClass.split(" ")) mm && this.dom.classList.remove(mm);
          for (let mm of xm.split(" ")) mm && this.dom.classList.add(mm);
          this.currentClass = xm
        }
      }
      positioned(mm) {
        this.space = mm, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let mm = this.view.state.field(this.stateField),
          xm = mm.open;
        (xm.selected > -1 && xm.selected < this.range.from || xm.selected >= this.range.to) && (this.range = Sm(xm.options.length, xm.selected, this.view.state.facet(Am).maxRenderedOptions), this.showOptions(xm.options, mm.id));
        let Qm = this.updateSelectedOption(xm.selected);
        if (Qm) {
          this.destroyInfo();
          let {
            completion: am
          } = xm.options[xm.selected], {
            info: Om
          } = am;
          if (!Om) return;
          let nm = "string" === typeof Om ? document.createTextNode(Om) : Om(am);
          if (!nm) return;
          "then" in nm ? nm.then((xm => {
            xm && this.view.state.field(this.stateField, !1) == mm && this.addInfoPane(xm, am)
          })).catch((mm => (0, Xm.U)(this.view.state, mm, "completion info"))) : (this.addInfoPane(nm, am), Qm.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(mm, xm) {
        this.destroyInfo();
        let Qm = this.info = document.createElement("div");
        if (Qm.className = "cm-tooltip cm-completionInfo", Qm.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != mm.nodeType) Qm.appendChild(mm), this.infoDestroy = null;
        else {
          let {
            dom: xm,
            destroy: am
          } = mm;
          Qm.appendChild(xm), this.infoDestroy = am || null
        }
        this.dom.appendChild(Qm), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(mm) {
        let xm = null;
        for (let Qm = this.list.firstChild, am = this.range.from; Qm; Qm = Qm.nextSibling, am++) "LI" == Qm.nodeName && Qm.id ? am == mm ? Qm.hasAttribute("aria-selected") || (Qm.setAttribute("aria-selected", "true"), xm = Qm) : Qm.hasAttribute("aria-selected") && (Qm.removeAttribute("aria-selected"), Qm.removeAttribute("aria-describedby")) : am--;
        return xm && function(mm, xm) {
          let Qm = mm.getBoundingClientRect(),
            am = xm.getBoundingClientRect(),
            Xm = Qm.height / mm.offsetHeight;
          am.top < Qm.top ? mm.scrollTop -= (Qm.top - am.top) / Xm : am.bottom > Qm.bottom && (mm.scrollTop += (am.bottom - Qm.bottom) / Xm)
        }(this.list, xm), xm
      }
      measureInfo() {
        let mm = this.dom.querySelector("[aria-selected]");
        if (!mm || !this.info) return null;
        let xm = this.dom.getBoundingClientRect(),
          Qm = this.info.getBoundingClientRect(),
          am = mm.getBoundingClientRect(),
          Xm = this.space;
        if (!Xm) {
          let mm = this.dom.ownerDocument.documentElement;
          Xm = {
            left: 0,
            top: 0,
            right: mm.clientWidth,
            bottom: mm.clientHeight
          }
        }
        return am.top > Math.min(Xm.bottom, xm.bottom) - 10 || am.bottom < Math.max(Xm.top, xm.top) + 10 ? null : this.view.state.facet(Am).positionInfo(this.view, xm, am, Qm, Xm, this.dom)
      }
      placeInfo(mm) {
        this.info && (mm ? (mm.style && (this.info.style.cssText = mm.style), this.info.className = "cm-tooltip cm-completionInfo " + (mm.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(mm, xm, Qm) {
        const am = document.createElement("ul");
        am.id = xm, am.setAttribute("role", "listbox"), am.setAttribute("aria-expanded", "true"), am.setAttribute("aria-label", this.view.state.phrase("Completions")), am.addEventListener("mousedown", (mm => {
          mm.target == am && mm.preventDefault()
        }));
        let Xm = null;
        for (let Om = Qm.from; Om < Qm.to; Om++) {
          let {
            completion: nm,
            match: gm
          } = mm[Om], {
            section: Ym
          } = nm;
          if (Ym) {
            let mm = "string" == typeof Ym ? Ym : Ym.name;
            if (mm != Xm && (Om > Qm.from || 0 == Qm.from))
              if (Xm = mm, "string" != typeof Ym && Ym.header) am.appendChild(Ym.header(Ym));
              else {
                am.appendChild(document.createElement("completion-section")).textContent = mm
              }
          }
          const cm = am.appendChild(document.createElement("li"));
          cm.id = xm + "-" + Om, cm.setAttribute("role", "option");
          let Km = this.optionClass(nm);
          Km && (cm.className = Km);
          for (let mm of this.optionContent) {
            let xm = mm(nm, this.view.state, this.view, gm);
            xm && cm.appendChild(xm)
          }
        }
        return Qm.from && am.classList.add("cm-completionListIncompleteTop"), Qm.to < mm.length && am.classList.add("cm-completionListIncompleteBottom"), am
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function rm(mm, xm) {
      return Qm => new Tm(Qm, mm, xm)
    }

    function dm(mm) {
      return 100 * (mm.boost || 0) + (mm.apply ? 10 : 0) + (mm.info ? 5 : 0) + (mm.type ? 1 : 0)
    }
    class sm {
      constructor(mm, xm, Qm, am, Xm, Om) {
        this.options = mm, this.attrs = xm, this.tooltip = Qm, this.timestamp = am, this.selected = Xm, this.disabled = Om
      }
      setSelected(mm, xm) {
        return mm == this.selected || mm >= this.options.length ? this : new sm(this.options, Um(xm, mm), this.tooltip, this.timestamp, mm, this.disabled)
      }
      static build(mm, xm, Qm, am, Xm, Om) {
        if (am && !Om && mm.some((mm => mm.isPending))) return am.setDisabled();
        let nm = function(mm, xm) {
          let Qm = [],
            am = null,
            Xm = null,
            Om = mm => {
              Qm.push(mm);
              let {
                section: xm
              } = mm.completion;
              if (xm) {
                am || (am = []);
                let mm = "string" == typeof xm ? xm : xm.name;
                am.some((xm => xm.name == mm)) || am.push("string" == typeof xm ? {
                  name: mm
                } : xm)
              }
            },
            nm = xm.facet(Am);
          for (let ym of mm)
            if (ym.hasResult()) {
              let mm = ym.result.getMatch;
              if (!1 === ym.result.filter)
                for (let xm of ym.result.options) Om(new Km(xm, ym.source, mm ? mm(xm) : [], 1e9 - Qm.length));
              else {
                let Qm, am = xm.sliceDoc(ym.from, ym.to),
                  gm = nm.filterStrict ? new Jm(am) : new tm(am);
                for (let xm of ym.result.options)
                  if (Qm = gm.match(xm.label)) {
                    let am = xm.displayLabel ? mm ? mm(xm, Qm.matched) : [] : Qm.matched,
                      nm = Qm.score + (xm.boost || 0);
                    if (Om(new Km(xm, ym.source, am, nm)), "object" == typeof xm.section && "dynamic" === xm.section.rank) {
                      let {
                        name: mm
                      } = xm.section;
                      Xm || (Xm = Object.create(null)), Xm[mm] = Math.max(nm, Xm[mm] || -1e9)
                    }
                  }
              }
            } if (am) {
            let mm = Object.create(null),
              xm = 0,
              Om = (mm, xm) => ("dynamic" === mm.rank && "dynamic" === xm.rank ? Xm[xm.name] - Xm[mm.name] : 0) || ("number" == typeof mm.rank ? mm.rank : 1e9) - ("number" == typeof xm.rank ? xm.rank : 1e9) || (mm.name < xm.name ? -1 : 1);
            for (let Qm of am.sort(Om)) xm -= 1e5, mm[Qm.name] = xm;
            for (let am of Qm) {
              let {
                section: xm
              } = am.completion;
              xm && (am.score += mm["string" == typeof xm ? xm : xm.name])
            }
          }
          let gm = [],
            Ym = null,
            cm = nm.compareCompletions;
          for (let Km of Qm.sort(((mm, xm) => xm.score - mm.score || cm(mm.completion, xm.completion)))) {
            let mm = Km.completion;
            !Ym || Ym.label != mm.label || Ym.detail != mm.detail || null != Ym.type && null != mm.type && Ym.type != mm.type || Ym.apply != mm.apply || Ym.boost != mm.boost ? gm.push(Km) : dm(Km.completion) > dm(Ym) && (gm[gm.length - 1] = Km), Ym = Km.completion
          }
          return gm
        }(mm, xm);
        if (!nm.length) return am && mm.some((mm => mm.isPending)) ? am.setDisabled() : null;
        let gm = xm.facet(Am).selectOnOpen ? 0 : -1;
        if (am && am.selected != gm && -1 != am.selected) {
          let mm = am.options[am.selected].completion;
          for (let xm = 0; xm < nm.length; xm++)
            if (nm[xm].completion == mm) {
              gm = xm;
              break
            }
        }
        return new sm(nm, Um(Qm, gm), {
          pos: mm.reduce(((mm, xm) => xm.hasResult() ? Math.min(mm, xm.from) : mm), 1e8),
          create: Mm,
          above: Xm.aboveCursor
        }, am ? am.timestamp : Date.now(), gm, !1)
      }
      map(mm) {
        return new sm(this.options, this.attrs, {
          ...this.tooltip,
          pos: mm.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new sm(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Gm {
      constructor(mm, xm, Qm) {
        this.active = mm, this.id = xm, this.open = Qm
      }
      static start() {
        return new Gm(Nm, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(mm) {
        let {
          state: xm
        } = mm, Qm = xm.facet(Am), am = (Qm.override || xm.languageDataAt("autocomplete", ym(xm)).map(Dm)).map((xm => (this.active.find((mm => mm.source == xm)) || new Im(xm, this.active.some((mm => 0 != mm.state)) ? 1 : 0)).update(mm, Qm)));
        am.length == this.active.length && am.every(((mm, xm) => mm == this.active[xm])) && (am = this.active);
        let Xm = this.open,
          Om = mm.effects.some((mm => mm.is(Bm)));
        Xm && mm.docChanged && (Xm = Xm.map(mm.changes)), mm.selection || am.some((xm => xm.hasResult() && mm.changes.touchesRange(xm.from, xm.to))) || ! function(mm, xm) {
          if (mm == xm) return !0;
          for (let Qm = 0, am = 0;;) {
            for (; Qm < mm.length && !mm[Qm].hasResult();) Qm++;
            for (; am < xm.length && !xm[am].hasResult();) am++;
            let Xm = Qm == mm.length,
              Om = am == xm.length;
            if (Xm || Om) return Xm == Om;
            if (mm[Qm++].result != xm[am++].result) return !1
          }
        }(am, this.active) || Om ? Xm = sm.build(am, xm, this.id, Xm, Qm, Om) : Xm && Xm.disabled && !am.some((mm => mm.isPending)) && (Xm = null), !Xm && am.every((mm => !mm.isPending)) && am.some((mm => mm.hasResult())) && (am = am.map((mm => mm.hasResult() ? new Im(mm.source, 0) : mm)));
        for (let nm of mm.effects) nm.is(om) && (Xm = Xm && Xm.setSelected(nm.value, this.id));
        return am == this.active && Xm == this.open ? this : new Gm(am, this.id, Xm)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? fm : hm
      }
    }
    const fm = {
        "aria-autocomplete": "list"
      },
      hm = {};

    function Um(mm, xm) {
      let Qm = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": mm
      };
      return xm > -1 && (Qm["aria-activedescendant"] = mm + "-" + xm), Qm
    }
    const Nm = [];

    function wm(mm, xm) {
      if (mm.isUserEvent("input.complete")) {
        let Qm = mm.annotation(Fm);
        if (Qm && xm.activateOnCompletion(Qm)) return 12
      }
      let Qm = mm.isUserEvent("input.type");
      return Qm && xm.activateOnTyping ? 5 : Qm ? 1 : mm.isUserEvent("delete.backward") ? 2 : mm.selection ? 8 : mm.docChanged ? 16 : 0
    }
    class Im {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = mm, this.state = xm, this.explicit = Qm
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(mm, xm) {
        let Qm = wm(mm, xm),
          am = this;
        (8 & Qm || 16 & Qm && this.touches(mm)) && (am = new Im(am.source, 0)), 4 & Qm && 0 == am.state && (am = new Im(this.source, 1)), am = am.updateFor(mm, Qm);
        for (let Xm of mm.effects)
          if (Xm.is(um)) am = new Im(am.source, 1, Xm.value);
          else if (Xm.is(Pm)) am = new Im(am.source, 0);
        else if (Xm.is(Bm))
          for (let mm of Xm.value) mm.source == am.source && (am = mm);
        return am
      }
      updateFor(mm, xm) {
        return this.map(mm.changes)
      }
      map(mm) {
        return this
      }
      touches(mm) {
        return mm.changes.touchesRange(ym(mm.state))
      }
    }
    class Em extends Im {
      constructor(mm, xm, Qm, am, Xm, Om) {
        super(mm, 3, xm), this.limit = Qm, this.result = am, this.from = Xm, this.to = Om
      }
      hasResult() {
        return !0
      }
      updateFor(mm, xm) {
        var Qm;
        if (!(3 & xm)) return this.map(mm.changes);
        let am = this.result;
        am.map && !mm.changes.empty && (am = am.map(am, mm.changes));
        let Xm = mm.changes.mapPos(this.from),
          Om = mm.changes.mapPos(this.to, 1),
          gm = ym(mm.state);
        if (gm > Om || !am || 2 & xm && (ym(mm.startState) == this.from || gm < this.limit)) return new Im(this.source, 4 & xm ? 1 : 0);
        let Ym = mm.changes.mapPos(this.limit);
        return function(mm, xm, Qm, am) {
          if (!mm) return !1;
          let Xm = xm.sliceDoc(Qm, am);
          return "function" == typeof mm ? mm(Xm, Qm, am, xm) : em(mm, !0).test(Xm)
        }(am.validFor, mm.state, Xm, Om) ? new Em(this.source, this.explicit, Ym, am, Xm, Om) : am.update && (am = am.update(am, Xm, Om, new nm(mm.state, gm, !1))) ? new Em(this.source, this.explicit, Ym, am, am.from, null !== (Qm = am.to) && void 0 !== Qm ? Qm : ym(mm.state)) : new Im(this.source, 1, this.explicit)
      }
      map(mm) {
        if (mm.empty) return this;
        return (this.result.map ? this.result.map(this.result, mm) : this.result) ? new Em(this.source, this.explicit, mm.mapPos(this.limit), this.result, mm.mapPos(this.from), mm.mapPos(this.to, 1)) : new Im(this.source, 0)
      }
      touches(mm) {
        return mm.changes.touchesRange(this.from, this.to)
      }
    }
    const Bm = am.J.define({
        map: (mm, xm) => mm.map((mm => mm.map(xm)))
      }),
      pm = am.K.define({
        create: () => Gm.start(),
        update: (mm, xm) => mm.update(xm),
        provide: mm => [Xm.kb.from(mm, (mm => mm.tooltip)), Xm.g.contentAttributes.from(mm, (mm => mm.attrs))]
      });

    function lm(mm, xm) {
      const Qm = xm.completion.apply || xm.completion.label;
      let am = mm.state.field(pm).active.find((mm => mm.source == xm.source));
      return am instanceof Em && ("string" == typeof Qm ? mm.dispatch({
        ...bm(mm.state, Qm, am.from, am.to),
        annotations: Fm.of(xm.completion)
      }) : Qm(mm, xm.completion, am.from, am.to), !0)
    }
    const Mm = rm(pm, lm);

    function im(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Qm => {
        let am = Qm.state.field(pm, !1);
        if (!am || !am.open || am.open.disabled || Date.now() - am.open.timestamp < Qm.state.facet(Am).interactionDelay) return !1;
        let Om, nm = 1;
        "page" == xm && (Om = (0, Xm.B)(Qm, am.open.tooltip)) && (nm = Math.max(2, Math.floor(Om.dom.offsetHeight / Om.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: gm
        } = am.open.options, Ym = am.open.selected > -1 ? am.open.selected + nm * (mm ? 1 : -1) : mm ? 0 : gm - 1;
        return Ym < 0 ? Ym = "page" == xm ? 0 : gm - 1 : Ym >= gm && (Ym = "page" == xm ? gm - 1 : 0), Qm.dispatch({
          effects: om.of(Ym)
        }), !0
      }
    }
    const Wm = mm => !!mm.state.field(pm, !1) && (mm.dispatch({
      effects: um.of(!0)
    }), !0);
    class jm {
      constructor(mm, xm) {
        this.active = mm, this.context = xm, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const qm = Xm.l.fromClass(class {
        constructor(mm) {
          this.view = mm, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let xm of mm.state.field(pm).active) xm.isPending && this.startQuery(xm)
        }
        update(mm) {
          let xm = mm.state.field(pm),
            Qm = mm.state.facet(Am);
          if (!mm.selectionSet && !mm.docChanged && mm.startState.field(pm) == xm) return;
          let am = mm.transactions.some((mm => {
            let xm = wm(mm, Qm);
            return 8 & xm || (mm.selection || mm.docChanged) && !(3 & xm)
          }));
          for (let gm = 0; gm < this.running.length; gm++) {
            let xm = this.running[gm];
            if (am || xm.context.abortOnDocChange && mm.docChanged || xm.updates.length + mm.transactions.length > 50 && Date.now() - xm.time > 1e3) {
              for (let mm of xm.context.abortListeners) try {
                mm()
              } catch (nm) {
                (0, Xm.U)(this.view.state, nm)
              }
              xm.context.abortListeners = null, this.running.splice(gm--, 1)
            } else xm.updates.push(...mm.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), mm.transactions.some((mm => mm.effects.some((mm => mm.is(um))))) && (this.pendingStart = !0);
          let Om = this.pendingStart ? 50 : Qm.activateOnTypingDelay;
          if (this.debounceUpdate = xm.active.some((mm => mm.isPending && !this.running.some((xm => xm.active.source == mm.source)))) ? setTimeout((() => this.startUpdate()), Om) : -1, 0 != this.composing)
            for (let Xm of mm.transactions) Xm.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Xm.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: mm
          } = this.view, xm = mm.field(pm);
          for (let Qm of xm.active) Qm.isPending && !this.running.some((mm => mm.active.source == Qm.source)) && this.startQuery(Qm);
          this.running.length && xm.open && xm.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Am).updateSyncTime))
        }
        startQuery(mm) {
          let {
            state: xm
          } = this.view, Qm = ym(xm), am = new nm(xm, Qm, mm.explicit, this.view), Om = new jm(mm, am);
          this.running.push(Om), Promise.resolve(mm.source(am)).then((mm => {
            Om.context.aborted || (Om.done = mm || null, this.scheduleAccept())
          }), (mm => {
            this.view.dispatch({
              effects: Pm.of(null)
            }), (0, Xm.U)(this.view.state, mm)
          }))
        }
        scheduleAccept() {
          this.running.every((mm => void 0 !== mm.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Am).updateSyncTime))
        }
        accept() {
          var mm;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let xm = [],
            Qm = this.view.state.facet(Am),
            am = this.view.state.field(pm);
          for (let Xm = 0; Xm < this.running.length; Xm++) {
            let Om = this.running[Xm];
            if (void 0 === Om.done) continue;
            if (this.running.splice(Xm--, 1), Om.done) {
              let am = ym(Om.updates.length ? Om.updates[0].startState : this.view.state),
                Xm = Math.min(am, Om.done.from + (Om.active.explicit ? 0 : 1)),
                nm = new Em(Om.active.source, Om.active.explicit, Xm, Om.done, Om.done.from, null !== (mm = Om.done.to) && void 0 !== mm ? mm : am);
              for (let mm of Om.updates) nm = nm.update(mm, Qm);
              if (nm.hasResult()) {
                xm.push(nm);
                continue
              }
            }
            let nm = am.active.find((mm => mm.source == Om.active.source));
            if (nm && nm.isPending)
              if (null == Om.done) {
                let mm = new Im(Om.active.source, 0);
                for (let xm of Om.updates) mm = mm.update(xm, Qm);
                mm.isPending || xm.push(mm)
              } else this.startQuery(nm)
          }(xm.length || am.open && am.open.disabled) && this.view.dispatch({
            effects: Bm.of(xm)
          })
        }
      }, {
        eventHandlers: {
          blur(mm) {
            let xm = this.view.state.field(pm, !1);
            if (xm && xm.tooltip && this.view.state.facet(Am).closeOnBlur) {
              let Qm = xm.open && (0, Xm.B)(this.view, xm.open.tooltip);
              Qm && Qm.dom.contains(mm.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: Pm.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: um.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      zm = "object" == typeof navigator && /Win/.test(navigator.platform),
      Lm = am.x.highest(Xm.g.domEventHandlers({
        keydown(mm, xm) {
          let Qm = xm.state.field(pm, !1);
          if (!Qm || !Qm.open || Qm.open.disabled || Qm.open.selected < 0 || mm.key.length > 1 || mm.ctrlKey && (!zm || !mm.altKey) || mm.metaKey) return !1;
          let am = Qm.open.options[Qm.open.selected],
            Xm = Qm.active.find((mm => mm.source == am.source)),
            Om = am.completion.commitCharacters || Xm.result.commitCharacters;
          return Om && Om.indexOf(mm.key) > -1 && lm(xm, am), !1
        }
      })),
      Cm = Xm.g.baseTheme({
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
    class Rm {
      constructor(mm, xm, Qm, am) {
        this.field = mm, this.line = xm, this.from = Qm, this.to = am
      }
    }
    class Hm {
      constructor(mm, xm, Qm) {
        this.field = mm, this.from = xm, this.to = Qm
      }
      map(mm) {
        let xm = mm.mapPos(this.from, -1, am.u.TrackDel),
          Qm = mm.mapPos(this.to, 1, am.u.TrackDel);
        return null == xm || null == Qm ? null : new Hm(this.field, xm, Qm)
      }
    }
    class mx {
      constructor(mm, xm) {
        this.lines = mm, this.fieldPositions = xm
      }
      instantiate(mm, xm) {
        let Qm = [],
          am = [xm],
          Xm = mm.doc.lineAt(xm),
          nm = /^\s*/.exec(Xm.text)[0];
        for (let Ym of this.lines) {
          if (Qm.length) {
            let Qm = nm,
              Xm = /^\t*/.exec(Ym)[0].length;
            for (let xm = 0; xm < Xm; xm++) Qm += mm.facet(Om.X);
            am.push(xm + Qm.length - Xm), Ym = Qm + Ym.slice(Xm)
          }
          Qm.push(Ym), xm += Ym.length + 1
        }
        let gm = this.fieldPositions.map((mm => new Hm(mm.field, am[mm.line] + mm.from, am[mm.line] + mm.to)));
        return {
          text: Qm,
          iy: gm
        }
      }
      static parse(mm) {
        let xm, Qm = [],
          am = [],
          Xm = [];
        for (let Om of mm.split(/\r\n?|\n/)) {
          for (; xm = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Om);) {
            let mm = xm[1] ? +xm[1] : null,
              nm = xm[2] || xm[3] || "",
              gm = -1,
              Ym = nm.replace(/\\[{}]/g, (mm => mm[1]));
            for (let xm = 0; xm < Qm.length; xm++)(null != mm ? Qm[xm].seq == mm : Ym && Qm[xm].name == Ym) && (gm = xm);
            if (gm < 0) {
              let xm = 0;
              for (; xm < Qm.length && (null == mm || null != Qm[xm].seq && Qm[xm].seq < mm);) xm++;
              Qm.splice(xm, 0, {
                seq: mm,
                name: Ym
              }), gm = xm;
              for (let mm of Xm) mm.field >= gm && mm.field++
            }
            for (let Qm of Xm)
              if (Qm.line == am.length && Qm.from > xm.index) {
                let mm = xm[2] ? 3 + (xm[1] || "").length : 2;
                Qm.from -= mm, Qm.to -= mm
              } Xm.push(new Rm(gm, am.length, xm.index, xm.index + Ym.length)), Om = Om.slice(0, xm.index) + nm + Om.slice(xm.index + xm[0].length)
          }
          Om = Om.replace(/\\([{}])/g, ((mm, xm, Qm) => {
            for (let Om of Xm) Om.line == am.length && Om.from > Qm && (Om.from--, Om.to--);
            return xm
          })), am.push(Om)
        }
        return new mx(am, Xm)
      }
    }
    let xx = Xm.c.widget({
        widget: new class extends Xm.p {
          toDOM() {
            let mm = document.createElement("span");
            return mm.className = "cm-snippetFieldPosition", mm
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      Qx = Xm.c.mark({
        class: "cm-snippetField"
      });
    class ax {
      constructor(mm, xm) {
        this.iy = mm, this.active = xm, this.deco = Xm.c.set(mm.map((mm => (mm.from == mm.to ? xx : Qx).range(mm.from, mm.to))), !0)
      }
      map(mm) {
        let xm = [];
        for (let Qm of this.iy) {
          let am = Qm.map(mm);
          if (!am) return null;
          xm.push(am)
        }
        return new ax(xm, this.active)
      }
      selectionInsideField(mm) {
        return mm.iy.every((mm => this.iy.some((xm => xm.field == this.active && xm.from <= mm.from && xm.to >= mm.to))))
      }
    }
    const Xx = am.J.define({
        map: (mm, xm) => mm && mm.map(xm)
      }),
      Ox = am.J.define(),
      nx = am.K.define({
        create: () => null,
        update(mm, xm) {
          for (let Qm of xm.effects) {
            if (Qm.is(Xx)) return Qm.value;
            if (Qm.is(Ox) && mm) return new ax(mm.iy, Qm.value)
          }
          return mm && xm.docChanged && (mm = mm.map(xm.changes)), mm && xm.selection && !mm.selectionInsideField(xm.selection) && (mm = null), mm
        },
        provide: mm => Xm.g.hx.from(mm, (mm => mm ? mm.deco : Xm.c.none))
      });

    function gx(mm, xm) {
      return am.m.create(mm.filter((mm => mm.field == xm)).map((mm => am.m.range(mm.from, mm.to))))
    }

    function Yx(mm) {
      let xm = mx.parse(mm);
      return (mm, Qm, Xm, Om) => {
        let {
          text: nm,
          iy: gm
        } = xm.instantiate(mm.state, Xm), {
          main: Ym
        } = mm.state.selection, cm = {
          changes: {
            from: Xm,
            to: Om == Ym.from ? Ym.to : Om,
            insert: am.L.of(nm)
          },
          scrollIntoView: !0,
          annotations: Qm ? [Fm.of(Qm), am.O.userEvent.of("input.complete")] : void 0
        };
        if (gm.length && (cm.selection = gx(gm, 0)), gm.some((mm => mm.field > 0))) {
          let xm = new ax(gm, 0),
            Qm = cm.effects = [Xx.of(xm)];
          void 0 === mm.state.field(nx, !1) && Qm.push(am.J.appendConfig.of([nx, yx, Fx, Cm]))
        }
        mm.dispatch(mm.state.update(cm))
      }
    }

    function vx(mm) {
      return xm => {
        let {
          state: Qm,
          dispatch: am
        } = xm, Xm = Qm.field(nx, !1);
        if (!Xm || mm < 0 && 0 == Xm.active) return !1;
        let Om = Xm.active + mm,
          nm = mm > 0 && !Xm.iy.some((xm => xm.field == Om + mm));
        return am(Qm.update({
          selection: gx(Xm.iy, Om),
          effects: Xx.of(nm ? null : new ax(Xm.iy, Om)),
          scrollIntoView: !0
        })), !0
      }
    }
    const cx = [{
        key: "Tab",
        run: vx(1),
        shift: vx(-1)
      }, {
        key: "Escape",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm;
          return !!xm.field(nx, !1) && (Qm(xm.update({
            effects: Xx.of(null)
          })), !0)
        }
      }],
      Kx = am.s.define({
        combine: mm => mm.length ? mm[0] : cx
      }),
      yx = am.x.highest(Xm.R.compute([Kx], (mm => mm.facet(Kx))));

    function ex(mm, xm) {
      return {
        ...xm,
        apply: Yx(mm)
      }
    }
    const Fx = Xm.g.domEventHandlers({
      mousedown(mm, xm) {
        let Qm, am = xm.state.field(nx, !1);
        if (!am || null == (Qm = xm.posAtCoords({
            x: mm.clientX,
            y: mm.clientY
          }))) return !1;
        let Xm = am.iy.find((mm => mm.from <= Qm && mm.to >= Qm));
        return !(!Xm || Xm.field == am.active) && (xm.dispatch({
          selection: gx(am.iy, Xm.field),
          effects: Xx.of(am.iy.some((mm => mm.field > Xm.field)) ? new ax(am.iy, Xm.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const bx = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      Vx = am.J.define({
        map(mm, xm) {
          let Qm = xm.mapPos(mm, -1, am.u.TrackAfter);
          return null == Qm ? void 0 : Qm
        }
      }),
      Dx = new class extends am.G {};
    Dx.startSide = 1, Dx.endSide = -1;
    const ux = am.K.define({
      create: () => am.C.empty,
      update(mm, xm) {
        if (mm = mm.map(xm.changes), xm.selection) {
          let Qm = xm.state.doc.lineAt(xm.selection.main.head);
          mm = mm.update({
            filter: mm => mm >= Qm.from && mm <= Qm.to
          })
        }
        for (let Qm of xm.effects) Qm.is(Vx) && (mm = mm.update({
          add: [Dx.range(Qm.value, Qm.value + 1)]
        }));
        return mm
      }
    });

    function Px() {
      return [kx, ux]
    }
    const tx = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Jx(mm) {
      for (let xm = 0; xm < 16; xm += 2)
        if (tx.charCodeAt(xm) == mm) return tx.charAt(xm + 1);
      return (0, am.eb)(mm < 128 ? mm : mm + 1)
    }

    function Ax(mm, xm) {
      return mm.languageDataAt("closeBrackets", xm)[0] || bx
    }
    const Zx = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      kx = Xm.g.inputHandler.of(((mm, xm, Qm, Xm) => {
        if ((Zx ? mm.composing : mm.compositionStarted) || mm.state.readOnly) return !1;
        let Om = mm.state.selection.main;
        if (Xm.length > 2 || 2 == Xm.length && 1 == (0, am.U)((0, am.Q)(Xm, 0)) || xm != Om.from || Qm != Om.to) return !1;
        let nm = function(mm, xm) {
          let Qm = Ax(mm, mm.selection.main.head),
            Xm = Qm.brackets || bx.brackets;
          for (let Om of Xm) {
            let nm = Jx((0, am.Q)(Om, 0));
            if (xm == Om) return nm == Om ? sx(mm, Om, Xm.indexOf(Om + Om + Om) > -1, Qm) : rx(mm, Om, nm, Qm.before || bx.before);
            if (xm == nm && Sx(mm, mm.selection.main.from)) return dx(mm, Om, nm)
          }
          return null
        }(mm.state, Xm);
        return !!nm && (mm.dispatch(nm), !0)
      })),
      ox = [{
        key: "Backspace",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm;
          if (xm.readOnly) return !1;
          let Xm = Ax(xm, xm.selection.main.head).brackets || bx.brackets,
            Om = null,
            nm = xm.changeByRange((mm => {
              if (mm.empty) {
                let Qm = function(mm, xm) {
                  let Qm = mm.sliceString(xm - 2, xm);
                  return (0, am.U)((0, am.Q)(Qm, 0)) == Qm.length ? Qm : Qm.slice(1)
                }(xm.doc, mm.head);
                for (let Om of Xm)
                  if (Om == Qm && Tx(xm.doc, mm.head) == Jx((0, am.Q)(Om, 0))) return {
                    changes: {
                      from: mm.head - Om.length,
                      to: mm.head + Om.length
                    },
                    range: am.m.cursor(mm.head - Om.length)
                  }
              }
              return {
                range: Om = mm
              }
            }));
          return Om || Qm(xm.update(nm, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Om
        }
      }];

    function Sx(mm, xm) {
      let Qm = !1;
      return mm.field(ux).between(0, mm.doc.length, (mm => {
        mm == xm && (Qm = !0)
      })), Qm
    }

    function Tx(mm, xm) {
      let Qm = mm.sliceString(xm, xm + 2);
      return Qm.slice(0, (0, am.U)((0, am.Q)(Qm, 0)))
    }

    function rx(mm, xm, Qm, Xm) {
      let Om = null,
        nm = mm.changeByRange((nm => {
          if (!nm.empty) return {
            changes: [{
              insert: xm,
              from: nm.from
            }, {
              insert: Qm,
              from: nm.to
            }],
            effects: Vx.of(nm.to + xm.length),
            range: am.m.range(nm.anchor + xm.length, nm.head + xm.length)
          };
          let gm = Tx(mm.doc, nm.head);
          return !gm || /\s/.test(gm) || Xm.indexOf(gm) > -1 ? {
            changes: {
              insert: xm + Qm,
              from: nm.head
            },
            effects: Vx.of(nm.head + xm.length),
            range: am.m.cursor(nm.head + xm.length)
          } : {
            range: Om = nm
          }
        }));
      return Om ? null : mm.update(nm, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function dx(mm, xm, Qm) {
      let Xm = null,
        Om = mm.changeByRange((xm => xm.empty && Tx(mm.doc, xm.head) == Qm ? {
          changes: {
            from: xm.head,
            to: xm.head + Qm.length,
            insert: Qm
          },
          range: am.m.cursor(xm.head + Qm.length)
        } : Xm = {
          range: xm
        }));
      return Xm ? null : mm.update(Om, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function sx(mm, xm, Qm, Xm) {
      let nm = Xm.stringPrefixes || bx.stringPrefixes,
        gm = null,
        Ym = mm.changeByRange((Xm => {
          if (!Xm.empty) return {
            changes: [{
              insert: xm,
              from: Xm.from
            }, {
              insert: xm,
              from: Xm.to
            }],
            effects: Vx.of(Xm.to + xm.length),
            range: am.m.range(Xm.anchor + xm.length, Xm.head + xm.length)
          };
          let Ym, cm = Xm.head,
            Km = Tx(mm.doc, cm);
          if (Km == xm) {
            if (Gx(mm, cm)) return {
              changes: {
                insert: xm + xm,
                from: cm
              },
              effects: Vx.of(cm + xm.length),
              range: am.m.cursor(cm + xm.length)
            };
            if (Sx(mm, cm)) {
              let Xm = Qm && mm.sliceDoc(cm, cm + 3 * xm.length) == xm + xm + xm ? xm + xm + xm : xm;
              return {
                changes: {
                  from: cm,
                  to: cm + Xm.length,
                  insert: Xm
                },
                range: am.m.cursor(cm + Xm.length)
              }
            }
          } else {
            if (Qm && mm.sliceDoc(cm - 2 * xm.length, cm) == xm + xm && (Ym = fx(mm, cm - 2 * xm.length, nm)) > -1 && Gx(mm, Ym)) return {
              changes: {
                insert: xm + xm + xm + xm,
                from: cm
              },
              effects: Vx.of(cm + xm.length),
              range: am.m.cursor(cm + xm.length)
            };
            if (mm.charCategorizer(cm)(Km) != am.j.Word && fx(mm, cm, nm) > -1 && ! function(mm, xm, Qm, am) {
                let Xm = (0, Om.gb)(mm).resolveInner(xm, -1),
                  nm = am.reduce(((mm, xm) => Math.max(mm, xm.length)), 0);
                for (let Om = 0; Om < 5; Om++) {
                  let Om = mm.sliceDoc(Xm.from, Math.min(Xm.to, Xm.from + Qm.length + nm)),
                    gm = Om.indexOf(Qm);
                  if (!gm || gm > -1 && am.indexOf(Om.slice(0, gm)) > -1) {
                    let xm = Xm.firstChild;
                    for (; xm && xm.from == Xm.from && xm.to - xm.from > Qm.length + gm;) {
                      if (mm.sliceDoc(xm.to - Qm.length, xm.to) == Qm) return !1;
                      xm = xm.firstChild
                    }
                    return !0
                  }
                  let Ym = Xm.to == xm && Xm.parent;
                  if (!Ym) break;
                  Xm = Ym
                }
                return !1
              }(mm, cm, xm, nm)) return {
              changes: {
                insert: xm + xm,
                from: cm
              },
              effects: Vx.of(cm + xm.length),
              range: am.m.cursor(cm + xm.length)
            }
          }
          return {
            range: gm = Xm
          }
        }));
      return gm ? null : mm.update(Ym, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Gx(mm, xm) {
      let Qm = (0, Om.gb)(mm).resolveInner(xm + 1);
      return Qm.parent && Qm.from == xm
    }

    function fx(mm, xm, Qm) {
      let Xm = mm.charCategorizer(xm);
      if (Xm(mm.sliceDoc(xm - 1, xm)) != am.j.Word) return xm;
      for (let Om of Qm) {
        let Qm = xm - Om.length;
        if (mm.sliceDoc(Qm, xm) == Om && Xm(mm.sliceDoc(Qm - 1, Qm)) != am.j.Word) return Qm
      }
      return -1
    }

    function hx() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Lm, pm, Am.of(mm), qm, Nx, Cm]
    }
    const Ux = [{
        key: "Ctrl-Space",
        run: Wm
      }, {
        mac: "Alt-`",
        run: Wm
      }, {
        mac: "Alt-i",
        run: Wm
      }, {
        key: "Escape",
        run: mm => {
          let xm = mm.state.field(pm, !1);
          return !(!xm || !xm.active.some((mm => 0 != mm.state))) && (mm.dispatch({
            effects: Pm.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: im(!0)
      }, {
        key: "ArrowUp",
        run: im(!1)
      }, {
        key: "PageDown",
        run: im(!0, "page")
      }, {
        key: "PageUp",
        run: im(!1, "page")
      }, {
        key: "Enter",
        run: mm => {
          let xm = mm.state.field(pm, !1);
          return !(mm.state.readOnly || !xm || !xm.open || xm.open.selected < 0 || xm.open.disabled || Date.now() - xm.open.timestamp < mm.state.facet(Am).interactionDelay) && lm(mm, xm.open.options[xm.open.selected])
        }
      }],
      Nx = am.x.highest(Xm.R.computeN([Am], (mm => mm.facet(Am).defaultKeymap ? [Ux] : [])))
  },
  55222: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => cm,
      f: () => em,
      j: () => Km,
      n: () => ym
    });
    var am = Qm(55085);
    class Xm {
      constructor(mm, xm, Qm, am) {
        this.origin = mm, this.changes = xm, this.effects = Qm, this.clientID = am
      }
    }
    class Om {
      constructor(mm, xm) {
        this.version = mm, this.unconfirmed = xm
      }
    }
    const nm = am.s.define({
        combine(mm) {
          let xm = (0, am.Y)(mm, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: mm => mm
          });
          return null == xm.clientID && (xm.clientID = mm.length && mm[0].generatedID || ""), xm
        }
      }),
      gm = am.e.define(),
      Ym = am.K.define({
        create: mm => new Om(mm.facet(nm).startVersion, []),
        update(mm, xm) {
          let Qm = xm.annotation(gm);
          if (Qm) return Qm;
          let {
            sharedEffects: am,
            clientID: Ym
          } = xm.startState.facet(nm), cm = am(xm);
          return cm.length || !xm.changes.empty ? new Om(mm.version, mm.unconfirmed.concat(new Xm(xm, xm.changes, cm, Ym))) : mm
        }
      });

    function cm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ym, nm.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, mm))]
    }

    function Km(mm, xm) {
      let {
        version: Qm,
        unconfirmed: cm
      } = mm.field(Ym), {
        clientID: Km
      } = mm.facet(nm);
      Qm += xm.length;
      let ym = [],
        em = null,
        Fm = 0;
      for (let Xm of xm) {
        let mm = Fm < cm.length ? cm[Fm] : null;
        mm && mm.clientID == Xm.clientID ? (em && (em = em.map(mm.changes, !0)), ym = am.J.mapEffects(ym, Xm.changes), Fm++) : (ym = am.J.mapEffects(ym, Xm.changes), Xm.effects && (ym = ym.concat(Xm.effects)), em = em ? em.compose(Xm.changes) : Xm.changes)
      }
      if (Fm && (cm = cm.slice(Fm)), cm.length && (em && (cm = cm.map((mm => {
          let xm = mm.changes.map(em);
          return em = em.map(mm.changes, !0), new Xm(mm.origin, xm, am.J.mapEffects(mm.effects, em), Km)
        }))), ym.length)) {
        let mm = cm.reduce(((mm, xm) => mm.compose(xm.changes)), am.ChangeSet.empty(cm[0].changes.length));
        ym = am.J.mapEffects(ym, mm)
      }
      return em ? mm.update({
        changes: em,
        effects: ym,
        annotations: [am.O.addToHistory.of(!1), am.O.remote.of(!0), gm.of(new Om(Qm, cm))],
        filter: !1
      }) : mm.update({
        annotations: [gm.of(new Om(Qm, cm))]
      })
    }

    function ym(mm) {
      return mm.field(Ym).unconfirmed
    }

    function em(mm) {
      return mm.field(Ym).version
    }
  },
  55119: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Vx
    });
    var am = Qm(55109);
    class Xm {
      constructor(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
        let cm = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Km = arguments.length > 10 ? arguments[10] : void 0;
        this.p = mm, this.stack = xm, this.state = Qm, this.reducePos = am, this.pos = Xm, this.score = Om, this.buffer = nm, this.bufferBase = gm, this.curContext = Ym, this.lookAhead = cm, this.parent = Km
      }
      toString() {
        return `[${this.stack.filter(((mm,xm)=>xm%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          am = mm.parser.context;
        return new Xm(mm, [], xm, Qm, Qm, 0, [], 0, am ? new Om(am, am.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(mm, xm) {
        this.stack.push(this.state, xm, this.bufferBase + this.buffer.length), this.state = mm
      }
      reduce(mm) {
        var xm;
        let Qm = mm >> 19,
          am = 65535 & mm,
          {
            parser: Xm
          } = this.p,
          Om = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          nm = Xm.dynamicPrecedence(am);
        if (nm && (this.score += nm), 0 == Qm) return this.pushState(Xm.getGoto(this.state, am, !0), this.reducePos), am < Xm.minRepeatTerm && this.storeNode(am, this.reducePos, this.reducePos, Om ? 8 : 4, !0), void this.reduceContext(am, this.reducePos);
        let gm = this.stack.length - 3 * (Qm - 1) - (262144 & mm ? 6 : 0),
          Ym = gm ? this.stack[gm - 2] : this.p.iy[0].from,
          cm = this.reducePos - Ym;
        cm >= 2e3 && !(null === (xm = this.p.parser.nodeSet.types[am]) || void 0 === xm ? void 0 : xm.isAnonymous) && (Ym == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = cm) : this.p.lastBigReductionSize < cm && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Ym, this.p.lastBigReductionSize = cm));
        let Km = gm ? this.stack[gm - 1] : 0,
          ym = this.bufferBase + this.buffer.length - Km;
        if (am < Xm.minRepeatTerm || 131072 & mm) {
          let mm = Xm.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(am, Ym, mm, ym + 4, !0)
        }
        if (262144 & mm) this.state = this.stack[gm];
        else {
          let mm = this.stack[gm - 3];
          this.state = Xm.getGoto(mm, am, !0)
        }
        for (; this.stack.length > gm;) this.stack.pop();
        this.reduceContext(am, Ym)
      }
      storeNode(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == mm && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let mm = this,
            am = this.buffer.length;
          if (0 == am && mm.parent && (am = mm.bufferBase - mm.parent.bufferBase, mm = mm.parent), am > 0 && 0 == mm.buffer[am - 4] && mm.buffer[am - 1] > -1) {
            if (xm == Qm) return;
            if (mm.buffer[am - 2] >= xm) return void(mm.buffer[am - 2] = Qm)
          }
        }
        if (Xm && this.pos != Qm) {
          let Xm = this.buffer.length;
          if (Xm > 0 && (0 != this.buffer[Xm - 4] || this.buffer[Xm - 1] < 0)) {
            let mm = !1;
            for (let xm = Xm; xm > 0 && this.buffer[xm - 2] > Qm; xm -= 4)
              if (this.buffer[xm - 1] >= 0) {
                mm = !0;
                break
              } if (mm)
              for (; Xm > 0 && this.buffer[Xm - 2] > Qm;) this.buffer[Xm] = this.buffer[Xm - 4], this.buffer[Xm + 1] = this.buffer[Xm - 3], this.buffer[Xm + 2] = this.buffer[Xm - 2], this.buffer[Xm + 3] = this.buffer[Xm - 1], Xm -= 4, am > 4 && (am -= 4)
          }
          this.buffer[Xm] = mm, this.buffer[Xm + 1] = xm, this.buffer[Xm + 2] = Qm, this.buffer[Xm + 3] = am
        } else this.buffer.push(mm, xm, Qm, am)
      }
      shift(mm, xm, Qm, am) {
        if (131072 & mm) this.pushState(65535 & mm, this.pos);
        else if (0 == (262144 & mm)) {
          let Xm = mm,
            {
              parser: Om
            } = this.p;
          this.pos = am;
          let nm = Om.stateFlag(Xm, 1);
          !nm && (am > Qm || xm <= Om.maxNode) && (this.reducePos = am), this.pushState(Xm, nm ? Qm : Math.min(Qm, this.reducePos)), this.shiftContext(xm, Qm), xm <= Om.maxNode && this.buffer.push(xm, Qm, am, 4)
        } else this.pos = am, this.shiftContext(xm, Qm), xm <= this.p.parser.maxNode && this.buffer.push(xm, Qm, am, 4)
      }
      apply(mm, xm, Qm, am) {
        65536 & mm ? this.reduce(mm) : this.shift(mm, xm, Qm, am)
      }
      useNode(mm, xm) {
        let Qm = this.p.reused.length - 1;
        (Qm < 0 || this.p.reused[Qm] != mm) && (this.p.reused.push(mm), Qm++);
        let am = this.pos;
        this.reducePos = this.pos = am + mm.length, this.pushState(xm, am), this.buffer.push(Qm, am, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, mm, this, this.p.stream.reset(this.pos - mm.length)))
      }
      split() {
        let mm = this,
          xm = mm.buffer.length;
        for (; xm > 0 && mm.buffer[xm - 2] > mm.reducePos;) xm -= 4;
        let Qm = mm.buffer.slice(xm),
          am = mm.bufferBase + xm;
        for (; mm && am == mm.bufferBase;) mm = mm.parent;
        return new Xm(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Qm, am, this.curContext, this.lookAhead, mm)
      }
      recoverByDelete(mm, xm) {
        let Qm = mm <= this.p.parser.maxNode;
        Qm && this.storeNode(mm, this.pos, xm, 4), this.storeNode(0, this.pos, xm, Qm ? 8 : 4), this.pos = this.reducePos = xm, this.score -= 190
      }
      canShift(mm) {
        for (let xm = new nm(this);;) {
          let Qm = this.p.parser.stateSlot(xm.state, 4) || this.p.parser.hasAction(xm.state, mm);
          if (0 == Qm) return !1;
          if (0 == (65536 & Qm)) return !0;
          xm.reduce(Qm)
        }
      }
      recoverByInsert(mm) {
        if (this.stack.length >= 300) return [];
        let xm = this.p.parser.nextStates(this.state);
        if (xm.length > 8 || this.stack.length >= 120) {
          let Qm = [];
          for (let am, Xm = 0; Xm < xm.length; Xm += 2)(am = xm[Xm + 1]) != this.state && this.p.parser.hasAction(am, mm) && Qm.push(xm[Xm], am);
          if (this.stack.length < 120)
            for (let mm = 0; Qm.length < 8 && mm < xm.length; mm += 2) {
              let am = xm[mm + 1];
              Qm.some(((mm, xm) => 1 & xm && mm == am)) || Qm.push(xm[mm], am)
            }
          xm = Qm
        }
        let Qm = [];
        for (let am = 0; am < xm.length && Qm.length < 4; am += 2) {
          let mm = xm[am + 1];
          if (mm == this.state) continue;
          let Xm = this.split();
          Xm.pushState(mm, this.pos), Xm.storeNode(0, Xm.pos, Xm.pos, 4, !0), Xm.shiftContext(xm[am], this.pos), Xm.reducePos = this.pos, Xm.score -= 200, Qm.push(Xm)
        }
        return Qm
      }
      forceReduce() {
        let {
          parser: mm
        } = this.p, xm = mm.stateSlot(this.state, 5);
        if (0 == (65536 & xm)) return !1;
        if (!mm.validAction(this.state, xm)) {
          let Qm = xm >> 19,
            am = 65535 & xm,
            Xm = this.stack.length - 3 * Qm;
          if (Xm < 0 || mm.getGoto(this.stack[Xm], am, !1) < 0) {
            let mm = this.findForcedReduction();
            if (null == mm) return !1;
            xm = mm
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(xm), !0
      }
      findForcedReduction() {
        let {
          parser: mm
        } = this.p, xm = [], Qm = (am, Xm) => {
          if (!xm.includes(am)) return xm.push(am), mm.allActions(am, (xm => {
            if (393216 & xm);
            else if (65536 & xm) {
              let Qm = (xm >> 19) - Xm;
              if (Qm > 1) {
                let am = 65535 & xm,
                  Xm = this.stack.length - 3 * Qm;
                if (Xm >= 0 && mm.getGoto(this.stack[Xm], am, !1) >= 0) return Qm << 19 | 65536 | am
              }
            } else {
              let mm = Qm(xm, Xm + 1);
              if (null != mm) return mm
            }
          }))
        };
        return Qm(this.state, 0)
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
          parser: mm
        } = this.p;
        return 65535 == mm.data[mm.stateSlot(this.state, 1)] && !mm.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(mm) {
        if (this.state != mm.state || this.stack.length != mm.stack.length) return !1;
        for (let xm = 0; xm < this.stack.length; xm += 3)
          if (this.stack[xm] != mm.stack[xm]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(mm) {
        return this.p.parser.dialect.flags[mm]
      }
      shiftContext(mm, xm) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, mm, this, this.p.stream.reset(xm)))
      }
      reduceContext(mm, xm) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, mm, this, this.p.stream.reset(xm)))
      }
      emitContext() {
        let mm = this.buffer.length - 1;
        (mm < 0 || -3 != this.buffer[mm]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let mm = this.buffer.length - 1;
        (mm < 0 || -4 != this.buffer[mm]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(mm) {
        if (mm != this.curContext.context) {
          let xm = new Om(this.curContext.tracker, mm);
          xm.hash != this.curContext.hash && this.emitContext(), this.curContext = xm
        }
      }
      setLookAhead(mm) {
        return !(mm <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = mm, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Om {
      constructor(mm, xm) {
        this.tracker = mm, this.context = xm, this.hash = mm.strict ? mm.hash(xm) : 0
      }
    }
    class nm {
      constructor(mm) {
        this.start = mm, this.state = mm.state, this.stack = mm.stack, this.base = this.stack.length
      }
      reduce(mm) {
        let xm = 65535 & mm,
          Qm = mm >> 19;
        0 == Qm ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Qm - 1);
        let am = this.start.p.parser.getGoto(this.stack[this.base - 3], xm, !0);
        this.state = am
      }
    }
    class gm {
      constructor(mm, xm, Qm) {
        this.stack = mm, this.pos = xm, this.index = Qm, this.buffer = mm.buffer, 0 == this.index && this.maybeNext()
      }
      static create(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.bufferBase + mm.buffer.length;
        return new gm(mm, xm, xm - mm.bufferBase)
      }
      maybeNext() {
        let mm = this.stack.parent;
        null != mm && (this.index = this.stack.bufferBase - mm.bufferBase, this.stack = mm, this.buffer = mm.buffer)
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
        return new gm(this.stack, this.pos, this.index)
      }
    }

    function Ym(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof mm) return mm;
      let Qm = null;
      for (let am = 0, Xm = 0; am < mm.length;) {
        let Om = 0;
        for (;;) {
          let xm = mm.charCodeAt(am++),
            Qm = !1;
          if (126 == xm) {
            Om = 65535;
            break
          }
          xm >= 92 && xm--, xm >= 34 && xm--;
          let Xm = xm - 32;
          if (Xm >= 46 && (Xm -= 46, Qm = !0), Om += Xm, Qm) break;
          Om *= 46
        }
        Qm ? Qm[Xm++] = Om : Qm = new xm(Om)
      }
      return Qm
    }
    class cm {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Km = new cm;
    class ym {
      constructor(mm, xm) {
        this.input = mm, this.iy = xm, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Km, this.rangeIndex = 0, this.pos = this.chunkPos = xm[0].from, this.range = xm[0], this.end = xm[xm.length - 1].to, this.readNext()
      }
      resolveOffset(mm, xm) {
        let Qm = this.range,
          am = this.rangeIndex,
          Xm = this.pos + mm;
        for (; Xm < Qm.from;) {
          if (!am) return null;
          let mm = this.iy[--am];
          Xm -= Qm.from - mm.to, Qm = mm
        }
        for (; xm < 0 ? Xm > Qm.to : Xm >= Qm.to;) {
          if (am == this.iy.length - 1) return null;
          let mm = this.iy[++am];
          Xm += mm.from - Qm.to, Qm = mm
        }
        return Xm
      }
      clipPos(mm) {
        if (mm >= this.range.from && mm < this.range.to) return mm;
        for (let xm of this.iy)
          if (xm.to > mm) return Math.max(mm, xm.from);
        return this.end
      }
      peek(mm) {
        let xm, Qm, am = this.chunkOff + mm;
        if (am >= 0 && am < this.chunk.length) xm = this.pos + mm, Qm = this.chunk.charCodeAt(am);
        else {
          let am = this.resolveOffset(mm, 1);
          if (null == am) return -1;
          if (xm = am, xm >= this.chunk2Pos && xm < this.chunk2Pos + this.chunk2.length) Qm = this.chunk2.charCodeAt(xm - this.chunk2Pos);
          else {
            let mm = this.rangeIndex,
              am = this.range;
            for (; am.to <= xm;) am = this.iy[++mm];
            this.chunk2 = this.input.chunk(this.chunk2Pos = xm), xm + this.chunk2.length > am.to && (this.chunk2 = this.chunk2.slice(0, am.to - xm)), Qm = this.chunk2.charCodeAt(0)
          }
        }
        return xm >= this.token.lookAhead && (this.token.lookAhead = xm + 1), Qm
      }
      acceptToken(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qm = xm ? this.resolveOffset(xm, -1) : this.pos;
        if (null == Qm || Qm < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = mm, this.token.end = Qm
      }
      acceptTokenTo(mm, xm) {
        this.token.value = mm, this.token.end = xm
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: mm,
            chunkPos: xm
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = mm, this.chunk2Pos = xm, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let mm = this.input.chunk(this.pos),
            xm = this.pos + mm.length;
          this.chunk = xm > this.range.to ? mm.slice(0, this.range.to - this.pos) : mm, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += mm; this.pos + mm >= this.range.to;) {
          if (this.rangeIndex == this.iy.length - 1) return this.setDone();
          mm -= this.range.to - this.pos, this.range = this.iy[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += mm, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.iy[this.rangeIndex = this.iy.length - 1], this.chunk = "", this.next = -1
      }
      reset(mm, xm) {
        if (xm ? (this.token = xm, xm.start = mm, xm.lookAhead = mm + 1, xm.value = xm.extended = -1) : this.token = Km, this.pos != mm) {
          if (this.pos = mm, mm == this.end) return this.setDone(), this;
          for (; mm < this.range.from;) this.range = this.iy[--this.rangeIndex];
          for (; mm >= this.range.to;) this.range = this.iy[++this.rangeIndex];
          mm >= this.chunkPos && mm < this.chunkPos + this.chunk.length ? this.chunkOff = mm - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(mm, xm) {
        if (mm >= this.chunkPos && xm <= this.chunkPos + this.chunk.length) return this.chunk.slice(mm - this.chunkPos, xm - this.chunkPos);
        if (mm >= this.chunk2Pos && xm <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(mm - this.chunk2Pos, xm - this.chunk2Pos);
        if (mm >= this.range.from && xm <= this.range.to) return this.input.read(mm, xm);
        let Qm = "";
        for (let am of this.iy) {
          if (am.from >= xm) break;
          am.to > mm && (Qm += this.input.read(Math.max(am.from, mm), Math.min(am.to, xm)))
        }
        return Qm
      }
    }
    class em {
      constructor(mm, xm) {
        this.data = mm, this.id = xm
      }
      token(mm, xm) {
        let {
          parser: Qm
        } = xm.p;
        Vm(this.data, mm, xm, this.id, Qm.data, Qm.tokenPrecTable)
      }
    }
    em.prototype.contextual = em.prototype.fallback = em.prototype.extend = !1;
    class Fm {
      constructor(mm, xm, Qm) {
        this.precTable = xm, this.elseToken = Qm, this.data = "string" == typeof mm ? Ym(mm) : mm
      }
      token(mm, xm) {
        let Qm = mm.pos,
          am = 0;
        for (;;) {
          let Qm = mm.next < 0,
            Xm = mm.resolveOffset(1, 1);
          if (Vm(this.data, mm, xm, 0, this.data, this.precTable), mm.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Qm || am++, null == Xm) break;
          mm.reset(Xm, mm.token)
        }
        am && (mm.reset(Qm, mm.token), mm.acceptToken(this.elseToken, am))
      }
    }
    Fm.prototype.contextual = em.prototype.fallback = em.prototype.extend = !1;
    class bm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = mm, this.contextual = !!xm.contextual, this.fallback = !!xm.fallback, this.extend = !!xm.extend
      }
    }

    function Vm(mm, xm, Qm, am, Xm, Om) {
      let nm = 0,
        gm = 1 << am,
        {
          dialect: Ym
        } = Qm.p.parser;
      mm: for (; 0 != (gm & mm[nm]);) {
        let Qm = mm[nm + 1];
        for (let ym = nm + 3; ym < Qm; ym += 2)
          if ((mm[ym + 1] & gm) > 0) {
            let Qm = mm[ym];
            if (Ym.allows(Qm) && (-1 == xm.token.value || xm.token.value == Qm || um(Qm, xm.token.value, Xm, Om))) {
              xm.acceptToken(Qm);
              break
            }
          } let am = xm.next,
          cm = 0,
          Km = mm[nm + 2];
        if (!(xm.next < 0 && Km > cm && 65535 == mm[Qm + 3 * Km - 3])) {
          for (; cm < Km;) {
            let Xm = cm + Km >> 1,
              Om = Qm + Xm + (Xm << 1),
              gm = mm[Om],
              Ym = mm[Om + 1] || 65536;
            if (am < gm) Km = Xm;
            else {
              if (!(am >= Ym)) {
                nm = mm[Om + 2], xm.advance();
                continue mm
              }
              cm = Xm + 1
            }
          }
          break
        }
        nm = mm[Qm + 3 * Km - 1]
      }
    }

    function Dm(mm, xm, Qm) {
      for (let am, Xm = xm; 65535 != (am = mm[Xm]); Xm++)
        if (am == Qm) return Xm - xm;
      return -1
    }

    function um(mm, xm, Qm, am) {
      let Xm = Dm(Qm, am, xm);
      return Xm < 0 || Dm(Qm, am, mm) < Xm
    }
    const Pm = "undefined" != typeof process && {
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
    let tm = null;

    function Jm(mm, xm, Qm) {
      let Xm = mm.cursor(am.i.IncludeAnonymous);
      for (Xm.moveTo(xm);;)
        if (!(Qm < 0 ? Xm.childBefore(xm) : Xm.childAfter(xm)))
          for (;;) {
            if ((Qm < 0 ? Xm.to < xm : Xm.from > xm) && !Xm.type.isError) return Qm < 0 ? Math.max(0, Math.min(Xm.to - 1, xm - 25)) : Math.min(mm.length, Math.max(Xm.from + 1, xm + 25));
            if (Qm < 0 ? Xm.prevSibling() : Xm.nextSibling()) break;
            if (!Xm.parent()) return Qm < 0 ? 0 : mm.length
          }
    }
    class Am {
      constructor(mm, xm) {
        this.fragments = mm, this.nodeSet = xm, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let mm = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (mm) {
          for (this.safeFrom = mm.openStart ? Jm(mm.tree, mm.from + mm.offset, 1) - mm.offset : mm.from, this.safeTo = mm.openEnd ? Jm(mm.tree, mm.to + mm.offset, -1) - mm.offset : mm.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(mm.tree), this.start.push(-mm.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(mm) {
        if (mm < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= mm;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let xm = this.trees.length - 1;
          if (xm < 0) return this.nextFragment(), null;
          let Qm = this.trees[xm],
            Xm = this.index[xm];
          if (Xm == Qm.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Om = Qm.children[Xm],
            nm = this.start[xm] + Qm.positions[Xm];
          if (nm > mm) return this.nextStart = nm, null;
          if (Om instanceof am.A) {
            if (nm == mm) {
              if (nm < this.safeFrom) return null;
              let mm = nm + Om.length;
              if (mm <= this.safeTo) {
                let xm = Om.prop(am.k.lookAhead);
                if (!xm || mm + xm < this.fragment.to) return Om
              }
            }
            this.index[xm]++, nm + Om.length >= Math.max(this.safeFrom, mm) && (this.trees.push(Om), this.start.push(nm), this.index.push(0))
          } else this.index[xm]++, this.nextStart = nm + Om.length
        }
      }
    }
    class Zm {
      constructor(mm, xm) {
        this.stream = xm, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = mm.tokenizers.map((mm => new cm))
      }
      getActions(mm) {
        let xm = 0,
          Qm = null,
          {
            parser: am
          } = mm.p,
          {
            tokenizers: Xm
          } = am,
          Om = am.stateSlot(mm.state, 3),
          nm = mm.curContext ? mm.curContext.hash : 0,
          gm = 0;
        for (let Ym = 0; Ym < Xm.length; Ym++) {
          if (0 == (1 << Ym & Om)) continue;
          let am = Xm[Ym],
            cm = this.tokens[Ym];
          if ((!Qm || am.fallback) && ((am.contextual || cm.start != mm.pos || cm.mask != Om || cm.context != nm) && (this.updateCachedToken(cm, am, mm), cm.mask = Om, cm.context = nm), cm.lookAhead > cm.end + 25 && (gm = Math.max(cm.lookAhead, gm)), 0 != cm.value)) {
            let Xm = xm;
            if (cm.extended > -1 && (xm = this.addActions(mm, cm.extended, cm.end, xm)), xm = this.addActions(mm, cm.value, cm.end, xm), !am.extend && (Qm = cm, xm > Xm)) break
          }
        }
        for (; this.actions.length > xm;) this.actions.pop();
        return gm && mm.setLookAhead(gm), Qm || mm.pos != this.stream.end || (Qm = new cm, Qm.value = mm.p.parser.eofTerm, Qm.start = Qm.end = mm.pos, xm = this.addActions(mm, Qm.value, Qm.end, xm)), this.mainToken = Qm, this.actions
      }
      getMainToken(mm) {
        if (this.mainToken) return this.mainToken;
        let xm = new cm,
          {
            pos: Qm,
            p: am
          } = mm;
        return xm.start = Qm, xm.end = Math.min(Qm + 1, am.stream.end), xm.value = Qm == am.stream.end ? am.parser.eofTerm : 0, xm
      }
      updateCachedToken(mm, xm, Qm) {
        let am = this.stream.clipPos(Qm.pos);
        if (xm.token(this.stream.reset(am, mm), Qm), mm.value > -1) {
          let {
            parser: xm
          } = Qm.p;
          for (let am = 0; am < xm.specialized.length; am++)
            if (xm.specialized[am] == mm.value) {
              let Xm = xm.specializers[am](this.stream.read(mm.start, mm.end), Qm);
              if (Xm >= 0 && Qm.p.parser.dialect.allows(Xm >> 1)) {
                0 == (1 & Xm) ? mm.value = Xm >> 1 : mm.extended = Xm >> 1;
                break
              }
            }
        } else mm.value = 0, mm.end = this.stream.clipPos(am + 1)
      }
      putAction(mm, xm, Qm, am) {
        for (let Xm = 0; Xm < am; Xm += 3)
          if (this.actions[Xm] == mm) return am;
        return this.actions[am++] = mm, this.actions[am++] = xm, this.actions[am++] = Qm, am
      }
      addActions(mm, xm, Qm, am) {
        let {
          state: Xm
        } = mm, {
          parser: Om
        } = mm.p, {
          data: nm
        } = Om;
        for (let gm = 0; gm < 2; gm++)
          for (let mm = Om.stateSlot(Xm, gm ? 2 : 1);; mm += 3) {
            if (65535 == nm[mm]) {
              if (1 != nm[mm + 1]) {
                0 == am && 2 == nm[mm + 1] && (am = this.putAction(dm(nm, mm + 2), xm, Qm, am));
                break
              }
              mm = dm(nm, mm + 2)
            }
            nm[mm] == xm && (am = this.putAction(dm(nm, mm + 1), xm, Qm, am))
          }
        return am
      }
    }
    class km {
      constructor(mm, xm, Qm, am) {
        this.parser = mm, this.input = xm, this.iy = am, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new ym(xm, am), this.tokens = new Zm(mm, this.stream), this.topTerm = mm.top[1];
        let {
          from: Om
        } = am[0];
        this.stacks = [Xm.start(this, mm.top[0], Om)], this.fragments = Qm.length && this.stream.end - Om > 4 * mm.bufferLength ? new Am(Qm, mm.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let mm, xm, Qm = this.stacks,
          am = this.minStackPos,
          Xm = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Qm.length) {
          let [mm] = Qm;
          for (; mm.forceReduce() && mm.stack.length && mm.stack[mm.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Om = 0; Om < Qm.length; Om++) {
          let nm = Qm[Om];
          for (;;) {
            if (this.tokens.mainToken = null, nm.pos > am) Xm.push(nm);
            else {
              if (this.advanceStack(nm, Xm, Qm)) continue;
              {
                mm || (mm = [], xm = []), mm.push(nm);
                let Qm = this.tokens.getMainToken(nm);
                xm.push(Qm.value, Qm.end)
              }
            }
            break
          }
        }
        if (!Xm.length) {
          let xm = mm && function(mm) {
            let xm = null;
            for (let Qm of mm) {
              let mm = Qm.p.stoppedAt;
              (Qm.pos == Qm.p.stream.end || null != mm && Qm.pos > mm) && Qm.p.parser.stateFlag(Qm.state, 2) && (!xm || xm.score < Qm.score) && (xm = Qm)
            }
            return xm
          }(mm);
          if (xm) return Pm && console.log("Finish with " + this.stackID(xm)), this.stackToTree(xm);
          if (this.parser.strict) throw Pm && mm && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + am);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && mm) {
          let Qm = null != this.stoppedAt && mm[0].pos > this.stoppedAt ? mm[0] : this.runRecovery(mm, xm, Xm);
          if (Qm) return Pm && console.log("Force-finish " + this.stackID(Qm)), this.stackToTree(Qm.forceAll())
        }
        if (this.recovering) {
          let mm = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Xm.length > mm)
            for (Xm.sort(((mm, xm) => xm.score - mm.score)); Xm.length > mm;) Xm.pop();
          Xm.some((mm => mm.reducePos > am)) && this.recovering--
        } else if (Xm.length > 1) {
          mm: for (let mm = 0; mm < Xm.length - 1; mm++) {
            let xm = Xm[mm];
            for (let Qm = mm + 1; Qm < Xm.length; Qm++) {
              let am = Xm[Qm];
              if (xm.sameState(am) || xm.buffer.length > 500 && am.buffer.length > 500) {
                if (!((xm.score - am.score || xm.buffer.length - am.buffer.length) > 0)) {
                  Xm.splice(mm--, 1);
                  continue mm
                }
                Xm.splice(Qm--, 1)
              }
            }
          }
          Xm.length > 12 && (Xm.sort(((mm, xm) => xm.score - mm.score)), Xm.splice(12, Xm.length - 12))
        }
        this.minStackPos = Xm[0].pos;
        for (let Om = 1; Om < Xm.length; Om++) Xm[Om].pos < this.minStackPos && (this.minStackPos = Xm[Om].pos);
        return null
      }
      stopAt(mm) {
        if (null != this.stoppedAt && this.stoppedAt < mm) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = mm
      }
      advanceStack(mm, xm, Qm) {
        let Xm = mm.pos,
          {
            parser: Om
          } = this,
          nm = Pm ? this.stackID(mm) + " -> " : "";
        if (null != this.stoppedAt && Xm > this.stoppedAt) return mm.forceReduce() ? mm : null;
        if (this.fragments) {
          let xm = mm.curContext && mm.curContext.tracker.strict,
            Qm = xm ? mm.curContext.hash : 0;
          for (let gm = this.fragments.nodeAt(Xm); gm;) {
            let Xm = this.parser.nodeSet.types[gm.type.id] == gm.type ? Om.getGoto(mm.state, gm.type.id) : -1;
            if (Xm > -1 && gm.length && (!xm || (gm.prop(am.k.contextHash) || 0) == Qm)) return mm.useNode(gm, Xm), Pm && console.log(nm + this.stackID(mm) + ` (via reuse of ${Om.getName(gm.type.id)})`), !0;
            if (!(gm instanceof am.A) || 0 == gm.children.length || gm.positions[0] > 0) break;
            let Ym = gm.children[0];
            if (!(Ym instanceof am.A && 0 == gm.positions[0])) break;
            gm = Ym
          }
        }
        let gm = Om.stateSlot(mm.state, 4);
        if (gm > 0) return mm.reduce(gm), Pm && console.log(nm + this.stackID(mm) + ` (via always-reduce ${Om.getName(65535&gm)})`), !0;
        if (mm.stack.length >= 8400)
          for (; mm.stack.length > 6e3 && mm.forceReduce(););
        let Ym = this.tokens.getActions(mm);
        for (let am = 0; am < Ym.length;) {
          let gm = Ym[am++],
            cm = Ym[am++],
            Km = Ym[am++],
            ym = am == Ym.length || !Qm,
            em = ym ? mm : mm.split(),
            Fm = this.tokens.mainToken;
          if (em.apply(gm, cm, Fm ? Fm.start : em.pos, Km), Pm && console.log(nm + this.stackID(em) + ` (via ${0==(65536&gm)?"shift":`reduce of ${Om.getName(65535&gm)}`} for ${Om.getName(cm)} @ ${Xm}${em==mm?"":", split"})`), ym) return !0;
          em.pos > Xm ? xm.push(em) : Qm.push(em)
        }
        return !1
      }
      advanceFully(mm, xm) {
        let Qm = mm.pos;
        for (;;) {
          if (!this.advanceStack(mm, null, null)) return !1;
          if (mm.pos > Qm) return om(mm, xm), !0
        }
      }
      runRecovery(mm, xm, Qm) {
        let am = null,
          Xm = !1;
        for (let Om = 0; Om < mm.length; Om++) {
          let nm = mm[Om],
            gm = xm[Om << 1],
            Ym = xm[1 + (Om << 1)],
            cm = Pm ? this.stackID(nm) + " -> " : "";
          if (nm.deadEnd) {
            if (Xm) continue;
            if (Xm = !0, nm.restart(), Pm && console.log(cm + this.stackID(nm) + " (restarted)"), this.advanceFully(nm, Qm)) continue
          }
          let Km = nm.split(),
            ym = cm;
          for (let mm = 0; mm < 10 && Km.forceReduce(); mm++) {
            if (Pm && console.log(ym + this.stackID(Km) + " (via force-reduce)"), this.advanceFully(Km, Qm)) break;
            Pm && (ym = this.stackID(Km) + " -> ")
          }
          for (let mm of nm.recoverByInsert(gm)) Pm && console.log(cm + this.stackID(mm) + " (via recover-insert)"), this.advanceFully(mm, Qm);
          this.stream.end > nm.pos ? (Ym == nm.pos && (Ym++, gm = 0), nm.recoverByDelete(gm, Ym), Pm && console.log(cm + this.stackID(nm) + ` (via recover-delete ${this.parser.getName(gm)})`), om(nm, Qm)) : (!am || am.score < Km.score) && (am = Km)
        }
        return am
      }
      stackToTree(mm) {
        return mm.close(), am.A.build({
          buffer: gm.create(mm),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.iy[0].from,
          length: mm.pos - this.iy[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(mm) {
        let xm = (tm || (tm = new WeakMap)).get(mm);
        return xm || tm.set(mm, xm = String.fromCodePoint(this.nextStackID++)), xm + mm
      }
    }

    function om(mm, xm) {
      for (let Qm = 0; Qm < xm.length; Qm++) {
        let am = xm[Qm];
        if (am.pos == mm.pos && am.sameState(mm)) return void(xm[Qm].score < mm.score && (xm[Qm] = mm))
      }
      xm.push(mm)
    }
    class Sm {
      constructor(mm, xm, Qm) {
        this.source = mm, this.flags = xm, this.disabled = Qm
      }
      allows(mm) {
        return !this.disabled || 0 == this.disabled[mm]
      }
    }
    const Tm = mm => mm;
    class rm extends am.u {
      constructor(mm) {
        if (super(), this.wrappers = [], 14 != mm.version) throw new RangeError(`Parser version (${mm.version}) doesn't match runtime version (14)`);
        let xm = mm.nodeNames.split(" ");
        this.minRepeatTerm = xm.length;
        for (let am = 0; am < mm.repeatNodeCount; am++) xm.push("");
        let Qm = Object.keys(mm.topRules).map((xm => mm.topRules[xm][1])),
          Xm = [];
        for (let am = 0; am < xm.length; am++) Xm.push([]);

        function Om(mm, xm, Qm) {
          Xm[mm].push([xm, xm.deserialize(String(Qm))])
        }
        if (mm.nodeProps)
          for (let gm of mm.nodeProps) {
            let mm = gm[0];
            "string" == typeof mm && (mm = am.k[mm]);
            for (let xm = 1; xm < gm.length;) {
              let Qm = gm[xm++];
              if (Qm >= 0) Om(Qm, mm, gm[xm++]);
              else {
                let am = gm[xm + -Qm];
                for (let Xm = -Qm; Xm > 0; Xm--) Om(gm[xm++], mm, am);
                xm++
              }
            }
          }
        this.nodeSet = new am.m(xm.map(((xm, Om) => am.o.define({
          name: Om >= this.minRepeatTerm ? void 0 : xm,
          id: Om,
          props: Xm[Om],
          top: Qm.indexOf(Om) > -1,
          error: 0 == Om,
          skipped: mm.skippedNodes && mm.skippedNodes.indexOf(Om) > -1
        })))), mm.propSources && (this.nodeSet = this.nodeSet.extend(...mm.propSources)), this.strict = !1, this.bufferLength = am.e;
        let nm = Ym(mm.tokenData);
        this.context = mm.context, this.specializerSpecs = mm.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let am = 0; am < this.specializerSpecs.length; am++) this.specialized[am] = this.specializerSpecs[am].term;
        this.specializers = this.specializerSpecs.map(sm), this.states = Ym(mm.states, Uint32Array), this.data = Ym(mm.stateData), this.goto = Ym(mm.goto), this.maxTerm = mm.maxTerm, this.tokenizers = mm.tokenizers.map((mm => "number" == typeof mm ? new em(nm, mm) : mm)), this.topRules = mm.topRules, this.dialects = mm.dialects || {}, this.dynamicPrecedences = mm.dynamicPrecedences || null, this.tokenPrecTable = mm.tokenPrec, this.termNames = mm.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(mm, xm, Qm) {
        let am = new km(this, mm, xm, Qm);
        for (let Xm of this.wrappers) am = Xm(am, mm, xm, Qm);
        return am
      }
      getGoto(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          am = this.goto;
        if (xm >= am[0]) return -1;
        for (let Xm = am[xm + 1];;) {
          let xm = am[Xm++],
            Om = 1 & xm,
            nm = am[Xm++];
          if (Om && Qm) return nm;
          for (let Qm = Xm + (xm >> 1); Xm < Qm; Xm++)
            if (am[Xm] == mm) return nm;
          if (Om) return -1
        }
      }
      hasAction(mm, xm) {
        let Qm = this.data;
        for (let am = 0; am < 2; am++)
          for (let Xm, Om = this.stateSlot(mm, am ? 2 : 1);; Om += 3) {
            if (65535 == (Xm = Qm[Om])) {
              if (1 != Qm[Om + 1]) {
                if (2 == Qm[Om + 1]) return dm(Qm, Om + 2);
                break
              }
              Xm = Qm[Om = dm(Qm, Om + 2)]
            }
            if (Xm == xm || 0 == Xm) return dm(Qm, Om + 1)
          }
        return 0
      }
      stateSlot(mm, xm) {
        return this.states[6 * mm + xm]
      }
      stateFlag(mm, xm) {
        return (this.stateSlot(mm, 0) & xm) > 0
      }
      validAction(mm, xm) {
        return !!this.allActions(mm, (mm => mm == xm || null))
      }
      allActions(mm, xm) {
        let Qm = this.stateSlot(mm, 4),
          am = Qm ? xm(Qm) : void 0;
        for (let Xm = this.stateSlot(mm, 1); null == am; Xm += 3) {
          if (65535 == this.data[Xm]) {
            if (1 != this.data[Xm + 1]) break;
            Xm = dm(this.data, Xm + 2)
          }
          am = xm(dm(this.data, Xm + 1))
        }
        return am
      }
      nextStates(mm) {
        let xm = [];
        for (let Qm = this.stateSlot(mm, 1);; Qm += 3) {
          if (65535 == this.data[Qm]) {
            if (1 != this.data[Qm + 1]) break;
            Qm = dm(this.data, Qm + 2)
          }
          if (0 == (1 & this.data[Qm + 2])) {
            let mm = this.data[Qm + 1];
            xm.some(((xm, Qm) => 1 & Qm && xm == mm)) || xm.push(this.data[Qm], mm)
          }
        }
        return xm
      }
      configure(mm) {
        let xm = Object.assign(Object.create(rm.prototype), this);
        if (mm.props && (xm.nodeSet = this.nodeSet.extend(...mm.props)), mm.top) {
          let Qm = this.topRules[mm.top];
          if (!Qm) throw new RangeError(`Invalid top rule name ${mm.top}`);
          xm.top = Qm
        }
        return mm.tokenizers && (xm.tokenizers = this.tokenizers.map((xm => {
          let Qm = mm.tokenizers.find((mm => mm.from == xm));
          return Qm ? Qm.to : xm
        }))), mm.specializers && (xm.specializers = this.specializers.slice(), xm.specializerSpecs = this.specializerSpecs.map(((Qm, am) => {
          let Xm = mm.specializers.find((mm => mm.from == Qm.external));
          if (!Xm) return Qm;
          let Om = Object.assign(Object.assign({}, Qm), {
            external: Xm.to
          });
          return xm.specializers[am] = sm(Om), Om
        }))), mm.contextTracker && (xm.context = mm.contextTracker), mm.dialect && (xm.dialect = this.parseDialect(mm.dialect)), null != mm.strict && (xm.strict = mm.strict), mm.wrap && (xm.wrappers = xm.wrappers.concat(mm.wrap)), null != mm.bufferLength && (xm.bufferLength = mm.bufferLength), xm
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(mm) {
        return this.termNames ? this.termNames[mm] : String(mm <= this.maxNode && this.nodeSet.types[mm].name || mm)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(mm) {
        let xm = this.dynamicPrecedences;
        return null == xm ? 0 : xm[mm] || 0
      }
      parseDialect(mm) {
        let xm = Object.keys(this.dialects),
          Qm = xm.map((() => !1));
        if (mm)
          for (let Xm of mm.split(" ")) {
            let mm = xm.indexOf(Xm);
            mm >= 0 && (Qm[mm] = !0)
          }
        let am = null;
        for (let Xm = 0; Xm < xm.length; Xm++)
          if (!Qm[Xm])
            for (let mm, Qm = this.dialects[xm[Xm]]; 65535 != (mm = this.data[Qm++]);)(am || (am = new Uint8Array(this.maxTerm + 1)))[mm] = 1;
        return new Sm(mm, Qm, am)
      }
      static deserialize(mm) {
        return new rm(mm)
      }
    }

    function dm(mm, xm) {
      return mm[xm] | mm[xm + 1] << 16
    }

    function sm(mm) {
      if (mm.external) {
        let xm = mm.extend ? 1 : 0;
        return (Qm, am) => mm.external(Qm, am) << 1 | xm
      }
      return mm.get
    }
    var Gm = Qm(55115);
    const fm = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      hm = new class {
        constructor(mm) {
          this.start = mm.start, this.shift = mm.shift || Tm, this.reduce = mm.reduce || Tm, this.reuse = mm.reuse || Tm, this.hash = mm.hash || (() => 0), this.strict = !1 !== mm.strict
        }
      }({
        start: !1,
        shift: (mm, xm) => 5 == xm || 6 == xm || 320 == xm ? mm : 321 == xm,
        strict: !1
      }),
      Um = new bm(((mm, xm) => {
        let {
          next: Qm
        } = mm;
        (125 == Qm || -1 == Qm || xm.context) && mm.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Nm = new bm(((mm, xm) => {
        let Qm, {
          next: am
        } = mm;
        fm.indexOf(am) > -1 || (47 != am || 47 != (Qm = mm.peek(1)) && 42 != Qm) && (125 == am || 59 == am || -1 == am || xm.context || mm.acceptToken(316))
      }), {
        contextual: !0
      }),
      wm = new bm(((mm, xm) => {
        91 != mm.next || xm.context || mm.acceptToken(317)
      }), {
        contextual: !0
      }),
      Im = new bm(((mm, xm) => {
        let {
          next: Qm
        } = mm;
        if (43 == Qm || 45 == Qm) {
          if (mm.advance(), Qm == mm.next) {
            mm.advance();
            let Qm = !xm.context && xm.canShift(1);
            mm.acceptToken(Qm ? 1 : 2)
          }
        } else 63 == Qm && 46 == mm.peek(1) && (mm.advance(), mm.advance(), (mm.next < 48 || mm.next > 57) && mm.acceptToken(3))
      }), {
        contextual: !0
      });

    function Em(mm, xm) {
      return mm >= 65 && mm <= 90 || mm >= 97 && mm <= 122 || 95 == mm || mm >= 192 || !xm && mm >= 48 && mm <= 57
    }
    const Bm = new bm(((mm, xm) => {
        if (60 != mm.next || !xm.dialectEnabled(0)) return;
        if (mm.advance(), 47 == mm.next) return;
        let Qm = 0;
        for (; fm.indexOf(mm.next) > -1;) mm.advance(), Qm++;
        if (Em(mm.next, !0)) {
          for (mm.advance(), Qm++; Em(mm.next, !1);) mm.advance(), Qm++;
          for (; fm.indexOf(mm.next) > -1;) mm.advance(), Qm++;
          if (44 == mm.next) return;
          for (let xm = 0;; xm++) {
            if (7 == xm) {
              if (!Em(mm.next, !0)) return;
              break
            }
            if (mm.next != "extends".charCodeAt(xm)) break;
            mm.advance(), Qm++
          }
        }
        mm.acceptToken(4, -Qm)
      })),
      pm = (0, Gm.i)({
        "get set async static": Gm.k.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Gm.k.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Gm.k.operatorKeyword,
        "let var const using function class extends": Gm.k.definitionKeyword,
        "import export from": Gm.k.moduleKeyword,
        "with debugger new": Gm.k.keyword,
        TemplateString: Gm.k.special(Gm.k.string),
        super: Gm.k.atom,
        BooleanLiteral: Gm.k.bool,
        this: Gm.k.self,
        null: Gm.k.null,
        Star: Gm.k.modifier,
        VariableName: Gm.k.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Gm.k.function(Gm.k.variableName),
        VariableDefinition: Gm.k.definition(Gm.k.variableName),
        Label: Gm.k.labelName,
        PropertyName: Gm.k.propertyName,
        PrivatePropertyName: Gm.k.special(Gm.k.propertyName),
        "CallExpression/MemberExpression/PropertyName": Gm.k.function(Gm.k.propertyName),
        "FunctionDeclaration/VariableDefinition": Gm.k.function(Gm.k.definition(Gm.k.variableName)),
        "ClassDeclaration/VariableDefinition": Gm.k.definition(Gm.k.className),
        "NewExpression/VariableName": Gm.k.className,
        PropertyDefinition: Gm.k.definition(Gm.k.propertyName),
        PrivatePropertyDefinition: Gm.k.definition(Gm.k.special(Gm.k.propertyName)),
        UpdateOp: Gm.k.updateOperator,
        "LineComment Hashbang": Gm.k.lineComment,
        BlockComment: Gm.k.blockComment,
        Number: Gm.k.number,
        String: Gm.k.string,
        Escape: Gm.k.escape,
        ArithOp: Gm.k.arithmeticOperator,
        LogicOp: Gm.k.logicOperator,
        BitOp: Gm.k.bitwiseOperator,
        CompareOp: Gm.k.compareOperator,
        RegExp: Gm.k.regexp,
        Equals: Gm.k.definitionOperator,
        Arrow: Gm.k.function(Gm.k.punctuation),
        ": Spread": Gm.k.punctuation,
        "( )": Gm.k.paren,
        "[ ]": Gm.k.squareBracket,
        "{ }": Gm.k.brace,
        "InterpolationStart InterpolationEnd": Gm.k.special(Gm.k.brace),
        ".": Gm.k.derefOperator,
        ", ;": Gm.k.separator,
        "@": Gm.k.meta,
        TypeName: Gm.k.typeName,
        TypeDefinition: Gm.k.definition(Gm.k.typeName),
        "type enum interface implements namespace module declare": Gm.k.definitionKeyword,
        "abstract global Privacy readonly override": Gm.k.modifier,
        "is keyof unique infer asserts": Gm.k.operatorKeyword,
        JSXAttributeValue: Gm.k.attributeValue,
        JSXText: Gm.k.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Gm.k.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Gm.k.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Gm.k.attributeName,
        "JSXBuiltin/JSXIdentifier": Gm.k.standard(Gm.k.tagName)
      }),
      lm = {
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
      Mm = {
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
      im = {
        __proto__: null,
        "<": 193
      },
      Wm = rm.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: hm,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [pm],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Nm, wm, Im, Bm, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, Um, new Fm("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Fm("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: mm => lm[mm] || -1
        }, {
          term: 343,
          get: mm => Mm[mm] || -1
        }, {
          term: 95,
          get: mm => im[mm] || -1
        }],
        tokenPrec: 15201
      });
    var jm = Qm(55103),
      qm = Qm(55085),
      zm = Qm(55090),
      Lm = Qm(55078);
    const Cm = [(0, Lm.p)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, Lm.p)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, Lm.p)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, Lm.p)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, Lm.p)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, Lm.p)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, Lm.p)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, Lm.p)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, Lm.p)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, Lm.p)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, Lm.p)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Rm = Cm.concat([(0, Lm.p)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, Lm.p)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, Lm.p)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      Hm = new am.r,
      mx = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function xx(mm) {
      return (xm, Qm) => {
        let am = xm.node.getChild("VariableDefinition");
        return am && Qm(am, mm), !0
      }
    }
    const Qx = ["FunctionDeclaration"],
      ax = {
        FunctionDeclaration: xx("function"),
        ClassDeclaration: xx("class"),
        ClassExpression: () => !0,
        EnumDeclaration: xx("constant"),
        TypeAliasDeclaration: xx("type"),
        NamespaceDeclaration: xx("namespace"),
        VariableDefinition(mm, xm) {
          mm.matchContext(Qx) || xm(mm, "variable")
        },
        TypeDefinition(mm, xm) {
          xm(mm, "type")
        },
        __proto__: null
      };

    function Xx(mm, xm) {
      let Qm = Hm.get(xm);
      if (Qm) return Qm;
      let Xm = [],
        Om = !0;

      function nm(xm, Qm) {
        let am = mm.sliceString(xm.from, xm.to);
        Xm.push({
          label: am,
          type: Qm
        })
      }
      return xm.cursor(am.i.IncludeAnonymous).iterate((xm => {
        if (Om) Om = !1;
        else if (xm.name) {
          let mm = ax[xm.name];
          if (mm && mm(xm, nm) || mx.has(xm.name)) return !1
        } else if (xm.to - xm.from > 8192) {
          for (let Qm of Xx(mm, xm.node)) Xm.push(Qm);
          return !1
        }
      })), Hm.set(xm, Xm), Xm
    }
    const Ox = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      nx = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function gx(mm) {
      let xm = (0, jm.gb)(mm.state).resolveInner(mm.pos, -1);
      if (nx.indexOf(xm.name) > -1) return null;
      let Qm = "VariableName" == xm.name || xm.to - xm.from < 20 && Ox.test(mm.state.sliceDoc(xm.from, xm.to));
      if (!Qm && !mm.explicit) return null;
      let am = [];
      for (let Xm = xm; Xm; Xm = Xm.parent) mx.has(Xm.name) && (am = am.concat(Xx(mm.state.doc, Xm)));
      return {
        options: am,
        from: Qm ? xm.from : mm.pos,
        validFor: Ox
      }
    }
    const Yx = jm.j.define({
        name: "javascript",
        parser: Wm.configure({
          props: [jm.S.add({
            IfStatement: (0, jm.q)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, jm.q)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: jm.x,
            SwitchBody: mm => {
              let xm = mm.textAfter,
                Qm = /^\s*\}/.test(xm),
                am = /^\s*(case|default)\b/.test(xm);
              return mm.baseIndent + (Qm ? 0 : am ? 1 : 2) * mm.unit
            },
            Block: (0, jm.w)({
              closing: "}"
            }),
            ArrowFunction: mm => mm.baseIndent + mm.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, jm.q)({
              except: /^\s*{/
            }),
            JSXElement(mm) {
              let xm = /^\s*<\//.test(mm.textAfter);
              return mm.lineIndent(mm.node.from) + (xm ? 0 : mm.unit)
            },
            JSXEscape(mm) {
              let xm = /\s*\}/.test(mm.textAfter);
              return mm.lineIndent(mm.node.from) + (xm ? 0 : mm.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": mm => mm.column(mm.node.from) + mm.unit
          }), jm.I.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": jm.C,
            BlockComment: mm => ({
              from: mm.from + 2,
              to: mm.to - 2
            }),
            JSXElement(mm) {
              let xm = mm.firstChild;
              if (!xm || "JSXSelfClosingTag" == xm.name) return null;
              let Qm = mm.lastChild;
              return {
                from: xm.to,
                to: Qm.type.isError ? mm.to : Qm.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(mm) {
              var xm;
              let Qm = null === (xm = mm.firstChild) || void 0 === xm ? void 0 : xm.nextSibling,
                am = mm.lastChild;
              return !Qm || Qm.type.isError ? null : {
                from: Qm.to,
                to: am.type.isError ? mm.to : am.from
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
      vx = {
        test: mm => /^JSX/.test(mm.name),
        facet: (0, jm.v)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      cx = Yx.configure({
        dialect: "ts"
      }, "typescript"),
      Kx = Yx.configure({
        dialect: "jsx",
        props: [jm.ab.add((mm => mm.isTop ? [vx] : void 0))]
      }),
      yx = Yx.configure({
        dialect: "jsx ts",
        props: [jm.ab.add((mm => mm.isTop ? [vx] : void 0))]
      }, "typescript");
    let ex = mm => ({
      label: mm,
      type: "keyword"
    });
    const Fx = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(ex),
      bx = Fx.concat(["declare", "implements", "private", "protected", "public"].map(ex));

    function Vx() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        xm = mm.jsx ? mm.typescript ? yx : Kx : mm.typescript ? cx : Yx,
        Qm = mm.typescript ? Rm.concat(bx) : Cm.concat(Fx);
      return new jm.k(xm, [Yx.data.of({
        autocomplete: (0, Lm.o)(nx, (0, Lm.g)(Qm))
      }), Yx.data.of({
        autocomplete: gx
      }), mm.jsx ? Px : []])
    }

    function Dx(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mm.length;
      for (let am = null === xm || void 0 === xm ? void 0 : xm.firstChild; am; am = am.nextSibling)
        if ("JSXIdentifier" == am.name || "JSXBuiltin" == am.name || "JSXNamespacedName" == am.name || "JSXMemberExpression" == am.name) return mm.sliceString(am.from, Math.min(am.to, Qm));
      return ""
    }
    const ux = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Px = zm.g.inputHandler.of(((mm, xm, Qm, am, Xm) => {
        if ((ux ? mm.composing : mm.compositionStarted) || mm.state.readOnly || xm != Qm || ">" != am && "/" != am || !Yx.isActiveAt(mm.state, xm, -1)) return !1;
        let Om = Xm(),
          {
            state: nm
          } = Om,
          gm = nm.changeByRange((mm => {
            var xm;
            let Qm, {
                head: Xm
              } = mm,
              Om = (0, jm.gb)(nm).resolveInner(Xm - 1, -1);
            if ("JSXStartTag" == Om.name && (Om = Om.parent), nm.doc.sliceString(Xm - 1, Xm) != am || "JSXAttributeValue" == Om.name && Om.to > Xm);
            else {
              if (">" == am && "JSXFragmentTag" == Om.name) return {
                range: mm,
                changes: {
                  from: Xm,
                  insert: "</>"
                }
              };
              if ("/" == am && "JSXStartCloseTag" == Om.name) {
                let mm = Om.parent,
                  am = mm.parent;
                if (am && mm.from == Xm - 2 && ((Qm = Dx(nm.doc, am.firstChild, Xm)) || "JSXFragmentTag" == (null === (xm = am.firstChild) || void 0 === xm ? void 0 : xm.name))) {
                  let mm = `${Qm}>`;
                  return {
                    range: qm.m.cursor(Xm + mm.length, -1),
                    changes: {
                      from: Xm,
                      insert: mm
                    }
                  }
                }
              } else if (">" == am) {
                let xm = function(mm) {
                  for (;;) {
                    if ("JSXOpenTag" == mm.name || "JSXSelfClosingTag" == mm.name || "JSXFragmentTag" == mm.name) return mm;
                    if ("JSXEscape" == mm.name || !mm.parent) return null;
                    mm = mm.parent
                  }
                }(Om);
                if (xm && "JSXOpenTag" == xm.name && !/^\/?>|^<\//.test(nm.doc.sliceString(Xm, Xm + 2)) && (Qm = Dx(nm.doc, xm, Xm))) return {
                  range: mm,
                  changes: {
                    from: Xm,
                    insert: `</${Qm}>`
                  }
                }
              }
            }
            return {
              range: mm
            }
          }));
        return !gm.changes.empty && (mm.dispatch([Om, nm.update(gm, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55103: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => Px,
      C: () => Cm,
      E: () => cx,
      I: () => Lm,
      M: () => um,
      O: () => Gm,
      P: () => hm,
      S: () => Nm,
      U: () => qm,
      W: () => fm,
      X: () => sm,
      Y: () => Mx,
      ab: () => ym,
      cb: () => ox,
      d: () => Jx,
      db: () => Dm,
      f: () => Um,
      gb: () => Vm,
      j: () => bm,
      k: () => rm,
      n: () => Ex,
      q: () => Wm,
      u: () => rx,
      v: () => Km,
      w: () => lm,
      x: () => im
    });
    var am, Xm = Qm(55109),
      Om = Qm(55085),
      nm = Qm(55090),
      gm = Qm(55115),
      Ym = Qm(55093);
    const cm = new Xm.k;

    function Km(mm) {
      return Om.s.define({
        combine: mm ? xm => xm.concat(mm) : void 0
      })
    }
    const ym = new Xm.k;
    class em {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = mm, this.name = am, Om.o.prototype.hasOwnProperty("tree") || Object.defineProperty(Om.o.prototype, "tree", {
          get() {
            return Vm(this)
          }
        }), this.parser = xm, this.extension = [Tm.of(this), Om.o.languageData.of(((mm, xm, Qm) => {
          let am = Fm(mm, xm, Qm),
            Xm = am.type.prop(cm);
          if (!Xm) return [];
          let Om = mm.facet(Xm),
            nm = am.type.prop(ym);
          if (nm) {
            let Xm = am.resolve(xm - am.from, Qm);
            for (let xm of nm)
              if (xm.test(Xm, mm)) {
                let Qm = mm.facet(xm.facet);
                return "replace" == xm.type ? Qm : Qm.concat(Om)
              }
          }
          return Om
        }))].concat(Qm)
      }
      isActiveAt(mm, xm) {
        return Fm(mm, xm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(cm) == this.data
      }
      findRegions(mm) {
        let xm = mm.facet(Tm);
        if ((null === xm || void 0 === xm ? void 0 : xm.data) == this.data) return [{
          from: 0,
          to: mm.doc.length
        }];
        if (!xm || !xm.allowsNesting) return [];
        let Qm = [],
          am = (mm, xm) => {
            if (mm.prop(cm) == this.data) return void Qm.push({
              from: xm,
              to: xm + mm.length
            });
            let Om = mm.prop(Xm.k.mounted);
            if (Om) {
              if (Om.tree.prop(cm) == this.data) {
                if (Om.overlay)
                  for (let mm of Om.overlay) Qm.push({
                    from: mm.from + xm,
                    to: mm.to + xm
                  });
                else Qm.push({
                  from: xm,
                  to: xm + mm.length
                });
                return
              }
              if (Om.overlay) {
                let mm = Qm.length;
                if (am(Om.tree, Om.overlay[0].from + xm), Qm.length > mm) return
              }
            }
            for (let Qm = 0; Qm < mm.children.length; Qm++) {
              let Om = mm.children[Qm];
              Om instanceof Xm.A && am(Om, mm.positions[Qm] + xm)
            }
          };
        return am(Vm(mm), 0), Qm
      }
      get allowsNesting() {
        return !0
      }
    }

    function Fm(mm, xm, Qm) {
      let am = mm.facet(Tm),
        Om = Vm(mm).topNode;
      if (!am || am.allowsNesting)
        for (let nm = Om; nm; nm = nm.enter(xm, Qm, Xm.i.ExcludeBuffers | Xm.i.EnterBracketed)) nm.type.isTop && (Om = nm);
      return Om
    }
    em.setState = Om.J.define();
    class bm extends em {
      constructor(mm, xm, Qm) {
        super(mm, xm, [], Qm), this.parser = xm
      }
      static define(mm) {
        let xm = Km(mm.languageData);
        return new bm(xm, mm.parser.configure({
          props: [cm.add((mm => mm.isTop ? xm : void 0))]
        }), mm.name)
      }
      configure(mm, xm) {
        return new bm(this.data, this.parser.configure(mm), xm || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Vm(mm) {
      let xm = mm.field(em.state, !1);
      return xm ? xm.tree : Xm.A.empty
    }

    function Dm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.doc.length;
      var Qm;
      return (null === (Qm = mm.field(em.state, !1)) || void 0 === Qm ? void 0 : Qm.context.isDone(xm)) || !1
    }

    function um(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.viewport.to,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        am = function(mm, xm) {
          let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var am;
          let Xm = null === (am = mm.field(em.state, !1)) || void 0 === am ? void 0 : am.context;
          if (!Xm) return null;
          let Om = Xm.viewport;
          Xm.updateViewport({
            from: 0,
            to: xm
          });
          let nm = Xm.isDone(xm) || Xm.work(Qm, xm) ? Xm.tree : null;
          return Xm.updateViewport(Om), nm
        }(mm.state, xm, Qm);
      return am != Vm(mm.state) && mm.dispatch({}), !!am
    }
    class Pm {
      constructor(mm) {
        this.doc = mm, this.cursorPos = 0, this.string = "", this.cursor = mm.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(mm) {
        return this.string = this.cursor.next(mm - this.cursorPos).value, this.cursorPos = mm + this.string.length, this.cursorPos - this.string.length
      }
      chunk(mm) {
        return this.syncTo(mm), this.string
      }
      get lineChunks() {
        return !0
      }
      read(mm, xm) {
        let Qm = this.cursorPos - this.string.length;
        return mm < Qm || xm >= this.cursorPos ? this.doc.sliceString(mm, xm) : this.string.slice(mm - Qm, xm - Qm)
      }
    }
    let tm = null;
    class Jm {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          am = arguments.length > 3 ? arguments[3] : void 0,
          Xm = arguments.length > 4 ? arguments[4] : void 0,
          Om = arguments.length > 5 ? arguments[5] : void 0,
          nm = arguments.length > 6 ? arguments[6] : void 0,
          gm = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = mm, this.state = xm, this.fragments = Qm, this.tree = am, this.treeLen = Xm, this.viewport = Om, this.skipped = nm, this.scheduleOn = gm, this.parse = null, this.tempSkipped = []
      }
      static create(mm, xm, Qm) {
        return new Jm(mm, xm, [], Xm.A.empty, 0, Qm, [], null)
      }
      startParse() {
        return this.parser.startParse(new Pm(this.state.doc), this.fragments)
      }
      work(mm, xm) {
        return null != xm && xm >= this.state.doc.length && (xm = void 0), this.tree != Xm.A.empty && this.isDone(null !== xm && void 0 !== xm ? xm : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Qm;
          if ("number" == typeof mm) {
            let xm = Date.now() + mm;
            mm = () => Date.now() > xm
          }
          for (this.parse || (this.parse = this.startParse()), null != xm && (null == this.parse.stoppedAt || this.parse.stoppedAt > xm) && xm < this.state.doc.length && this.parse.stopAt(xm);;) {
            let am = this.parse.advance();
            if (am) {
              if (this.fragments = this.withoutTempSkipped(Xm.w.addTree(am, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Qm = this.parse.stoppedAt) && void 0 !== Qm ? Qm : this.state.doc.length, this.tree = am, this.parse = null, !(this.treeLen < (null !== xm && void 0 !== xm ? xm : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (mm()) return !1
          }
        }))
      }
      takeTree() {
        let mm, xm;
        this.parse && (mm = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > mm) && this.parse.stopAt(mm), this.withContext((() => {
          for (; !(xm = this.parse.advance()););
        })), this.treeLen = mm, this.tree = xm, this.fragments = this.withoutTempSkipped(Xm.w.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(mm) {
        let xm = tm;
        tm = this;
        try {
          return mm()
        } finally {
          tm = xm
        }
      }
      withoutTempSkipped(mm) {
        for (let xm; xm = this.tempSkipped.pop();) mm = Am(mm, xm.from, xm.to);
        return mm
      }
      changes(mm, xm) {
        let {
          fragments: Qm,
          tree: am,
          treeLen: Om,
          viewport: nm,
          skipped: gm
        } = this;
        if (this.takeTree(), !mm.empty) {
          let xm = [];
          if (mm.iterChangedRanges(((mm, Qm, am, Xm) => xm.push({
              fromA: mm,
              toA: Qm,
              fromB: am,
              toB: Xm
            }))), Qm = Xm.w.applyChanges(Qm, xm), am = Xm.A.empty, Om = 0, nm = {
              from: mm.mapPos(nm.from, -1),
              to: mm.mapPos(nm.to, 1)
            }, this.skipped.length) {
            gm = [];
            for (let xm of this.skipped) {
              let Qm = mm.mapPos(xm.from, 1),
                am = mm.mapPos(xm.to, -1);
              Qm < am && gm.push({
                from: Qm,
                to: am
              })
            }
          }
        }
        return new Jm(this.parser, xm, Qm, am, Om, nm, gm, this.scheduleOn)
      }
      updateViewport(mm) {
        if (this.viewport.from == mm.from && this.viewport.to == mm.to) return !1;
        this.viewport = mm;
        let xm = this.skipped.length;
        for (let Qm = 0; Qm < this.skipped.length; Qm++) {
          let {
            from: xm,
            to: am
          } = this.skipped[Qm];
          xm < mm.to && am > mm.from && (this.fragments = Am(this.fragments, xm, am), this.skipped.splice(Qm--, 1))
        }
        return !(this.skipped.length >= xm) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(mm, xm) {
        this.skipped.push({
          from: mm,
          to: xm
        })
      }
      static getSkippingParser(mm) {
        return new class extends Xm.u {
          createParse(xm, Qm, am) {
            let Om = am[0].from,
              nm = am[am.length - 1].to;
            return {
              parsedPos: Om,
              advance() {
                let xm = tm;
                if (xm) {
                  for (let mm of am) xm.tempSkipped.push(mm);
                  mm && (xm.scheduleOn = xm.scheduleOn ? Promise.all([xm.scheduleOn, mm]) : mm)
                }
                return this.parsedPos = nm, new Xm.A(Xm.o.none, [], [], nm - Om)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(mm) {
        mm = Math.min(mm, this.state.doc.length);
        let xm = this.fragments;
        return this.treeLen >= mm && xm.length && 0 == xm[0].from && xm[0].to >= mm
      }
      static get() {
        return tm
      }
    }

    function Am(mm, xm, Qm) {
      return Xm.w.applyChanges(mm, [{
        fromA: xm,
        toA: Qm,
        fromB: xm,
        toB: Qm
      }])
    }
    class Zm {
      constructor(mm) {
        this.context = mm, this.tree = mm.tree
      }
      apply(mm) {
        if (!mm.docChanged && this.tree == this.context.tree) return this;
        let xm = this.context.changes(mm.changes, mm.state),
          Qm = this.context.treeLen == mm.startState.doc.length ? void 0 : Math.max(mm.changes.mapPos(this.context.treeLen), xm.viewport.to);
        return xm.work(20, Qm) || xm.takeTree(), new Zm(xm)
      }
      static init(mm) {
        let xm = Math.min(3e3, mm.doc.length),
          Qm = Jm.create(mm.facet(Tm).parser, mm, {
            from: 0,
            to: xm
          });
        return Qm.work(20, xm) || Qm.takeTree(), new Zm(Qm)
      }
    }
    em.state = Om.K.define({
      create: Zm.init,
      update(mm, xm) {
        for (let Qm of xm.effects)
          if (Qm.is(em.setState)) return Qm.value;
        return xm.startState.facet(Tm) != xm.state.facet(Tm) ? Zm.init(xm.state) : mm.apply(xm)
      }
    });
    let km = mm => {
      let xm = setTimeout((() => mm()), 500);
      return () => clearTimeout(xm)
    };
    "undefined" != typeof requestIdleCallback && (km = mm => {
      let xm = -1,
        Qm = setTimeout((() => {
          xm = requestIdleCallback(mm, {
            timeout: 400
          })
        }), 100);
      return () => xm < 0 ? clearTimeout(Qm) : cancelIdleCallback(xm)
    });
    const om = "undefined" != typeof navigator && (null === (am = navigator.scheduling) || void 0 === am ? void 0 : am.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      Sm = nm.l.fromClass(class {
        constructor(mm) {
          this.view = mm, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(mm) {
          let xm = this.view.state.field(em.state).context;
          (xm.updateViewport(mm.view.viewport) || this.view.viewport.to > xm.treeLen) && this.scheduleWork(), (mm.docChanged || mm.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(xm)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: mm
          } = this.view, xm = mm.field(em.state);
          xm.tree == xm.context.tree && xm.context.isDone(mm.doc.length) || (this.working = km(this.work))
        }
        work(mm) {
          this.working = null;
          let xm = Date.now();
          if (this.chunkEnd < xm && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = xm + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Qm,
            viewport: {
              to: am
            }
          } = this.view, Xm = Qm.field(em.state);
          if (Xm.tree == Xm.context.tree && Xm.context.isDone(am + 1e5)) return;
          let Om = Date.now() + Math.min(this.chunkBudget, 100, mm && !om ? Math.max(25, mm.timeRemaining() - 5) : 1e9),
            nm = Xm.context.treeLen < am && Qm.doc.length > am + 1e3,
            gm = Xm.context.work((() => om && om() || Date.now() > Om), am + (nm ? 0 : 1e5));
          this.chunkBudget -= Date.now() - xm, (gm || this.chunkBudget <= 0) && (Xm.context.takeTree(), this.view.dispatch({
            effects: em.setState.of(new Zm(Xm.context))
          })), this.chunkBudget > 0 && (!gm || nm) && this.scheduleWork(), this.checkAsyncSchedule(Xm.context)
        }
        checkAsyncSchedule(mm) {
          mm.scheduleOn && (this.workScheduled++, mm.scheduleOn.then((() => this.scheduleWork())).catch((mm => (0, nm.U)(this.view.state, mm))).then((() => this.workScheduled--)), mm.scheduleOn = null)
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
      Tm = Om.s.define({
        combine: mm => mm.length ? mm[0] : null,
        enables: mm => [em.state, Sm, nm.g.contentAttributes.compute([mm], (xm => {
          let Qm = xm.facet(mm);
          return Qm && Qm.name ? {
            "data-language": Qm.name
          } : {}
        }))]
      });
    class rm {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = mm, this.support = xm, this.extension = [mm, xm]
      }
    }
    const dm = Om.s.define(),
      sm = Om.s.define({
        combine: mm => {
          if (!mm.length) return "  ";
          let xm = mm[0];
          if (!xm || /\S/.test(xm) || Array.from(xm).some((mm => mm != xm[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(mm[0]));
          return xm
        }
      });

    function Gm(mm) {
      let xm = mm.facet(sm);
      return 9 == xm.charCodeAt(0) ? mm.tabSize * xm.length : xm.length
    }

    function fm(mm, xm) {
      let Qm = "",
        am = mm.tabSize,
        Xm = mm.facet(sm)[0];
      if ("\t" == Xm) {
        for (; xm >= am;) Qm += "\t", xm -= am;
        Xm = " "
      }
      for (let Om = 0; Om < xm; Om++) Qm += Xm;
      return Qm
    }

    function hm(mm, xm) {
      mm instanceof Om.o && (mm = new Um(mm));
      for (let am of mm.state.facet(dm)) {
        let Qm = am(mm, xm);
        if (void 0 !== Qm) return Qm
      }
      let Qm = Vm(mm.state);
      return Qm.length >= xm ? function(mm, xm, Qm) {
        let am = xm.resolveStack(Qm),
          Xm = xm.resolveInner(Qm, -1).resolve(Qm, 0).enterUnfinishedNodesBefore(Qm);
        if (Xm != am.node) {
          let mm = [];
          for (let xm = Xm; xm && !(xm.from < am.node.from || xm.to > am.node.to || xm.from == am.node.from && xm.type == am.node.type); xm = xm.parent) mm.push(xm);
          for (let xm = mm.length - 1; xm >= 0; xm--) am = {
            node: mm[xm],
            next: am
          }
        }
        return wm(am, mm, Qm)
      }(mm, Qm, xm) : null
    }
    class Um {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = mm, this.options = xm, this.unit = Gm(mm)
      }
      lineAt(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qm = this.state.doc.lineAt(mm),
          {
            simulateBreak: am,
            simulateDoubleBreak: Xm
          } = this.options;
        return null != am && am >= Qm.from && am <= Qm.to ? Xm && am == mm ? {
          text: "",
          from: mm
        } : (xm < 0 ? am < mm : am <= mm) ? {
          text: Qm.text.slice(am - Qm.from),
          from: am
        } : {
          text: Qm.text.slice(0, am - Qm.from),
          from: Qm.from
        } : Qm
      }
      textAfterPos(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && mm == this.options.simulateBreak) return "";
        let {
          text: Qm,
          from: am
        } = this.lineAt(mm, xm);
        return Qm.slice(mm - am, Math.min(Qm.length, mm + 100 - am))
      }
      column(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Qm,
            from: am
          } = this.lineAt(mm, xm),
          Xm = this.countColumn(Qm, mm - am),
          Om = this.options.overrideIndentation ? this.options.overrideIndentation(am) : -1;
        return Om > -1 && (Xm += Om - this.countColumn(Qm, Qm.search(/\S|$/))), Xm
      }
      countColumn(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.length;
        return (0, Om.$)(mm, this.state.tabSize, xm)
      }
      lineIndent(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Qm,
            from: am
          } = this.lineAt(mm, xm),
          Xm = this.options.overrideIndentation;
        if (Xm) {
          let mm = Xm(am);
          if (mm > -1) return mm
        }
        return this.countColumn(Qm, Qm.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Nm = new Xm.k;

    function wm(mm, xm, Qm) {
      for (let am = mm; am; am = am.next) {
        let mm = Im(am.node);
        if (mm) return mm(Bm.create(xm, Qm, am))
      }
      return 0
    }

    function Im(mm) {
      let xm = mm.type.prop(Nm);
      if (xm) return xm;
      let Qm, am = mm.firstChild;
      if (am && (Qm = am.type.prop(Xm.k.closedBy))) {
        let xm = mm.lastChild,
          am = xm && Qm.indexOf(xm.name) > -1;
        return mm => Mm(mm, !0, 1, void 0, am && ! function(mm) {
          return mm.pos == mm.options.simulateBreak && mm.options.simulateDoubleBreak
        }(mm) ? xm.from : void 0)
      }
      return null == mm.parent ? Em : null
    }

    function Em() {
      return 0
    }
    class Bm extends Um {
      constructor(mm, xm, Qm) {
        super(mm.state, mm.options), this.base = mm, this.pos = xm, this.context = Qm
      }
      get node() {
        return this.context.node
      }
      static create(mm, xm, Qm) {
        return new Bm(mm, xm, Qm)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(mm) {
        let xm = this.state.doc.lineAt(mm.from);
        for (;;) {
          let Qm = mm.resolve(xm.from);
          for (; Qm.parent && Qm.parent.from == Qm.from;) Qm = Qm.parent;
          if (pm(Qm, mm)) break;
          xm = this.state.doc.lineAt(Qm.from)
        }
        return this.lineIndent(xm.from)
      }
      continue () {
        return wm(this.context.next, this.base, this.pos)
      }
    }

    function pm(mm, xm) {
      for (let Qm = xm; Qm; Qm = Qm.parent)
        if (mm == Qm) return !0;
      return !1
    }

    function lm(mm) {
      let {
        closing: xm,
        align: Qm = !0,
        units: am = 1
      } = mm;
      return mm => Mm(mm, Qm, am, xm)
    }

    function Mm(mm, xm, Qm, am, Xm) {
      let Om = mm.textAfter,
        nm = Om.match(/^\s*/)[0].length,
        gm = am && Om.slice(nm, nm + am.length) == am || Xm == mm.pos + nm,
        Ym = xm ? function(mm) {
          let xm = mm.node,
            Qm = xm.childAfter(xm.from),
            am = xm.lastChild;
          if (!Qm) return null;
          let Xm = mm.options.simulateBreak,
            Om = mm.state.doc.lineAt(Qm.from),
            nm = null == Xm || Xm <= Om.from ? Om.to : Math.min(Om.to, Xm);
          for (let gm = Qm.to;;) {
            let mm = xm.childAfter(gm);
            if (!mm || mm == am) return null;
            if (!mm.type.isSkipped) {
              if (mm.from >= nm) return null;
              let xm = /^ */.exec(Om.text.slice(Qm.to - Om.from))[0].length;
              return {
                from: Qm.from,
                to: Qm.to + xm
              }
            }
            gm = mm.to
          }
        }(mm) : null;
      return Ym ? gm ? mm.column(Ym.from) : mm.column(Ym.to) : mm.baseIndent + (gm ? 0 : mm.unit * Qm)
    }
    const im = mm => mm.baseIndent;

    function Wm() {
      let {
        except: mm,
        units: xm = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Qm => {
        let am = mm && mm.test(Qm.textAfter);
        return Qm.baseIndent + (am ? 0 : xm * Qm.unit)
      }
    }
    const jm = 200;

    function qm() {
      return Om.o.transactionFilter.of((mm => {
        if (!mm.docChanged || !mm.isUserEvent("input.type") && !mm.isUserEvent("input.complete")) return mm;
        let xm = mm.startState.languageDataAt("indentOnInput", mm.startState.selection.main.head);
        if (!xm.length) return mm;
        let Qm = mm.newDoc,
          {
            head: am
          } = mm.newSelection.main,
          Xm = Qm.lineAt(am);
        if (am > Xm.from + jm) return mm;
        let Om = Qm.sliceString(Xm.from, am);
        if (!xm.some((mm => mm.test(Om)))) return mm;
        let {
          state: nm
        } = mm, gm = -1, Ym = [];
        for (let {
            head: cm
          }
          of nm.selection.iy) {
          let mm = nm.doc.lineAt(cm);
          if (mm.from == gm) continue;
          gm = mm.from;
          let xm = hm(nm, mm.from);
          if (null == xm) continue;
          let Qm = /^\s*/.exec(mm.text)[0],
            am = fm(nm, xm);
          Qm != am && Ym.push({
            from: mm.from,
            to: mm.from + Qm.length,
            insert: am
          })
        }
        return Ym.length ? [mm, {
          changes: Ym,
          sequential: !0
        }] : mm
      }))
    }
    const zm = Om.s.define(),
      Lm = new Xm.k;

    function Cm(mm) {
      let xm = mm.firstChild,
        Qm = mm.lastChild;
      return xm && xm.to < Qm.from ? {
        from: xm.to,
        to: Qm.type.isError ? mm.to : Qm.from
      } : null
    }

    function Rm(mm) {
      let xm = mm.lastChild;
      return xm && xm.to == mm.to && xm.type.isError
    }

    function Hm(mm, xm, Qm) {
      for (let am of mm.facet(zm)) {
        let Xm = am(mm, xm, Qm);
        if (Xm) return Xm
      }
      return function(mm, xm, Qm) {
        let am = Vm(mm);
        if (am.length < Qm) return null;
        let Xm = null;
        for (let Om = am.resolveStack(Qm, 1); Om; Om = Om.next) {
          let nm = Om.node;
          if (nm.to <= Qm || nm.from > Qm) continue;
          if (Xm && nm.from < xm) break;
          let gm = nm.type.prop(Lm);
          if (gm && (nm.to < am.length - 50 || am.length == mm.doc.length || !Rm(nm))) {
            let am = gm(nm, mm);
            am && am.from <= Qm && am.from >= xm && am.to > Qm && (Xm = am)
          }
        }
        return Xm
      }(mm, xm, Qm)
    }

    function mx(mm, xm) {
      let Qm = xm.mapPos(mm.from, 1),
        am = xm.mapPos(mm.to, -1);
      return Qm >= am ? void 0 : {
        from: Qm,
        to: am
      }
    }
    const xx = Om.J.define({
        map: mx
      }),
      Qx = Om.J.define({
        map: mx
      });

    function ax(mm) {
      let xm = [];
      for (let {
          head: Qm
        }
        of mm.state.selection.iy) xm.some((mm => mm.from <= Qm && mm.to >= Qm)) || xm.push(mm.lineBlockAt(Qm));
      return xm
    }
    const Xx = Om.K.define({
      create: () => nm.c.none,
      update(mm, xm) {
        xm.isUserEvent("delete") && xm.changes.iterChangedRanges(((xm, Qm) => mm = Ox(mm, xm, Qm))), mm = mm.map(xm.changes);
        for (let Qm of xm.effects)
          if (Qm.is(xx) && !gx(mm, Qm.value.from, Qm.value.to)) {
            let {
              preparePlaceholder: am
            } = xm.state.facet(yx), Xm = am ? nm.c.replace({
              widget: new Vx(am(xm.state, Qm.value))
            }) : bx;
            mm = mm.update({
              add: [Xm.range(Qm.value.from, Qm.value.to)]
            })
          } else Qm.is(Qx) && (mm = mm.update({
            filter: (mm, xm) => Qm.value.from != mm || Qm.value.to != xm,
            filterFrom: Qm.value.from,
            filterTo: Qm.value.to
          }));
        return xm.selection && (mm = Ox(mm, xm.selection.main.head)), mm
      },
      provide: mm => nm.g.hx.from(mm),
      toJSON(mm, xm) {
        let Qm = [];
        return mm.between(0, xm.doc.length, ((mm, xm) => {
          Qm.push(mm, xm)
        })), Qm
      },
      fromJSON(mm) {
        if (!Array.isArray(mm) || mm.length % 2) throw new RangeError("Invalid JSON for fold state");
        let xm = [];
        for (let Qm = 0; Qm < mm.length;) {
          let am = mm[Qm++],
            Xm = mm[Qm++];
          if ("number" != typeof am || "number" != typeof Xm) throw new RangeError("Invalid JSON for fold state");
          xm.push(bx.range(am, Xm))
        }
        return nm.c.set(xm, !0)
      }
    });

    function Ox(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm,
        am = !1;
      return mm.between(xm, Qm, ((mm, Xm) => {
        mm < Qm && Xm > xm && (am = !0)
      })), am ? mm.update({
        filterFrom: xm,
        filterTo: Qm,
        filter: (mm, am) => mm >= Qm || am <= xm
      }) : mm
    }

    function nx(mm, xm, Qm) {
      var am;
      let Xm = null;
      return null === (am = mm.field(Xx, !1)) || void 0 === am || am.between(xm, Qm, ((mm, xm) => {
        (!Xm || Xm.from > mm) && (Xm = {
          from: mm,
          to: xm
        })
      })), Xm
    }

    function gx(mm, xm, Qm) {
      let am = !1;
      return mm.between(xm, xm, ((mm, Xm) => {
        mm == xm && Xm == Qm && (am = !0)
      })), am
    }

    function Yx(mm, xm) {
      return mm.field(Xx, !1) ? xm : xm.concat(Om.J.appendConfig.of(ex()))
    }

    function vx(mm, xm) {
      let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        am = mm.state.doc.lineAt(xm.from).number,
        Xm = mm.state.doc.lineAt(xm.to).number;
      return nm.g.announce.of(`${mm.state.phrase(Qm?"Folded lines":"Unfolded lines")} ${am} ${mm.state.phrase("to")} ${Xm}.`)
    }
    const cx = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: mm => {
          for (let xm of ax(mm)) {
            let Qm = Hm(mm.state, xm.from, xm.to);
            if (Qm) return mm.dispatch({
              effects: Yx(mm.state, [xx.of(Qm), vx(mm, Qm)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: mm => {
          if (!mm.state.field(Xx, !1)) return !1;
          let xm = [];
          for (let Qm of ax(mm)) {
            let am = nx(mm.state, Qm.from, Qm.to);
            am && xm.push(Qx.of(am), vx(mm, am, !1))
          }
          return xm.length && mm.dispatch({
            effects: xm
          }), xm.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: mm => {
          let {
            state: xm
          } = mm, Qm = [];
          for (let am = 0; am < xm.doc.length;) {
            let Xm = mm.lineBlockAt(am),
              Om = Hm(xm, Xm.from, Xm.to);
            Om && Qm.push(xx.of(Om)), am = (Om ? mm.lineBlockAt(Om.to) : Xm).to + 1
          }
          return Qm.length && mm.dispatch({
            effects: Yx(mm.state, Qm)
          }), !!Qm.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: mm => {
          let xm = mm.state.field(Xx, !1);
          if (!xm || !xm.size) return !1;
          let Qm = [];
          return xm.between(0, mm.state.doc.length, ((mm, xm) => {
            Qm.push(Qx.of({
              from: mm,
              to: xm
            }))
          })), mm.dispatch({
            effects: Qm
          }), !0
        }
      }],
      Kx = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      yx = Om.s.define({
        combine: mm => (0, Om.Y)(mm, Kx)
      });

    function ex(mm) {
      let xm = [Xx, tx];
      return mm && xm.push(yx.of(mm)), xm
    }

    function Fx(mm, xm) {
      let {
        state: Qm
      } = mm, am = Qm.facet(yx), Xm = xm => {
        let Qm = mm.lineBlockAt(mm.posAtDOM(xm.target)),
          am = nx(mm.state, Qm.from, Qm.to);
        am && mm.dispatch({
          effects: Qx.of(am)
        }), xm.preventDefault()
      };
      if (am.placeholderDOM) return am.placeholderDOM(mm, Xm, xm);
      let Om = document.createElement("span");
      return Om.textContent = am.placeholderText, Om.setAttribute("aria-label", Qm.phrase("folded code")), Om.title = Qm.phrase("unfold"), Om.className = "cm-foldPlaceholder", Om.onclick = Xm, Om
    }
    const bx = nm.c.replace({
      widget: new class extends nm.p {
        toDOM(mm) {
          return Fx(mm, null)
        }
      }
    });
    class Vx extends nm.p {
      constructor(mm) {
        super(), this.value = mm
      }
      eq(mm) {
        return this.value == mm.value
      }
      toDOM(mm) {
        return Fx(mm, this.value)
      }
    }
    const Dx = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class ux extends nm.j {
      constructor(mm, xm) {
        super(), this.config = mm, this.open = xm
      }
      eq(mm) {
        return this.config == mm.config && this.open == mm.open
      }
      toDOM(mm) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let xm = document.createElement("span");
        return xm.textContent = this.open ? this.config.openText : this.config.closedText, xm.title = mm.state.phrase(this.open ? "Fold line" : "Unfold line"), xm
      }
    }

    function Px() {
      let mm = {
          ...Dx,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        xm = new ux(mm, !0),
        Qm = new ux(mm, !1),
        am = nm.l.fromClass(class {
          constructor(mm) {
            this.from = mm.viewport.from, this.markers = this.buildMarkers(mm)
          }
          update(xm) {
            (xm.docChanged || xm.viewportChanged || xm.startState.facet(Tm) != xm.state.facet(Tm) || xm.startState.field(Xx, !1) != xm.state.field(Xx, !1) || Vm(xm.startState) != Vm(xm.state) || mm.foldingChanged(xm)) && (this.markers = this.buildMarkers(xm.view))
          }
          buildMarkers(mm) {
            let am = new Om.B;
            for (let Xm of mm.viewportLineBlocks) {
              let Om = nx(mm.state, Xm.from, Xm.to) ? Qm : Hm(mm.state, Xm.from, Xm.to) ? xm : null;
              Om && am.add(Xm.from, Xm.from, Om)
            }
            return am.finish()
          }
        }),
        {
          domEventHandlers: Xm
        } = mm;
      return [am, (0, nm.E)({
        class: "cm-foldGutter",
        markers(mm) {
          var xm;
          return (null === (xm = mm.plugin(am)) || void 0 === xm ? void 0 : xm.markers) || Om.C.empty
        },
        initialSpacer: () => new ux(mm, !1),
        domEventHandlers: {
          ...Xm,
          click: (mm, xm, Qm) => {
            if (Xm.click && Xm.click(mm, xm, Qm)) return !0;
            let am = nx(mm.state, xm.from, xm.to);
            if (am) return mm.dispatch({
              effects: Qx.of(am)
            }), !0;
            let Om = Hm(mm.state, xm.from, xm.to);
            return !!Om && (mm.dispatch({
              effects: xx.of(Om)
            }), !0)
          }
        }
      }), ex()]
    }
    const tx = nm.g.baseTheme({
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
    class Jx {
      constructor(mm, xm) {
        let Qm;

        function am(mm) {
          let xm = Ym.e.newName();
          return (Qm || (Qm = Object.create(null)))["." + xm] = mm, xm
        }
        this.specs = mm;
        const Xm = "string" == typeof xm.all ? xm.all : xm.all ? am(xm.all) : void 0,
          Om = xm.scope;
        this.scope = Om instanceof em ? mm => mm.prop(cm) == Om.data : Om ? mm => mm == Om : void 0, this.style = (0, gm.j)(mm.map((mm => ({
          tag: mm.tag,
          class: mm.class || am(Object.assign({}, mm, {
            tag: null
          }))
        }))), {
          all: Xm
        }).style, this.module = Qm ? new Ym.e(Qm) : null, this.themeType = xm.themeType
      }
      static define(mm, xm) {
        return new Jx(mm, xm || {})
      }
    }
    const Ax = Om.s.define(),
      Zx = Om.s.define({
        combine: mm => mm.length ? [mm[0]] : null
      });

    function kx(mm) {
      let xm = mm.facet(Ax);
      return xm.length ? xm : mm.facet(Zx)
    }

    function ox(mm, xm) {
      let Qm, am = [Tx];
      return mm instanceof Jx && (mm.module && am.push(nm.g.styleModule.of(mm.module)), Qm = mm.themeType), (null === xm || void 0 === xm ? void 0 : xm.fallback) ? am.push(Zx.of(mm)) : Qm ? am.push(Ax.computeN([nm.g.darkTheme], (xm => xm.facet(nm.g.darkTheme) == ("dark" == Qm) ? [mm] : []))) : am.push(Ax.of(mm)), am
    }
    class Sx {
      constructor(mm) {
        this.markCache = Object.create(null), this.tree = Vm(mm.state), this.hx = this.buildDeco(mm, kx(mm.state)), this.decoratedTo = mm.viewport.to
      }
      update(mm) {
        let xm = Vm(mm.state),
          Qm = kx(mm.state),
          am = Qm != kx(mm.startState),
          {
            viewport: Xm
          } = mm.view,
          Om = mm.changes.mapPos(this.decoratedTo, 1);
        xm.length < Xm.to && !am && xm.type == this.tree.type && Om >= Xm.to ? (this.hx = this.hx.map(mm.changes), this.decoratedTo = Om) : (xm != this.tree || mm.viewportChanged || am) && (this.tree = xm, this.hx = this.buildDeco(mm.view, Qm), this.decoratedTo = Xm.to)
      }
      buildDeco(mm, xm) {
        if (!xm || !this.tree.length) return nm.c.none;
        let Qm = new Om.B;
        for (let {
            from: am,
            to: Xm
          }
          of mm.yxm)(0, gm.e)(this.tree, xm, ((mm, xm, am) => {
          Qm.add(mm, xm, this.markCache[am] || (this.markCache[am] = nm.c.mark({
            class: am
          })))
        }), am, Xm);
        return Qm.finish()
      }
    }
    const Tx = Om.x.high(nm.l.fromClass(Sx, {
        hx: mm => mm.hx
      })),
      rx = Jx.define([{
        tag: gm.k.meta,
        color: "#404740"
      }, {
        tag: gm.k.link,
        textDecoration: "underline"
      }, {
        tag: gm.k.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: gm.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: gm.k.strong,
        fontWeight: "bold"
      }, {
        tag: gm.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: gm.k.keyword,
        color: "#708"
      }, {
        tag: [gm.k.atom, gm.k.bool, gm.k.url, gm.k.contentSeparator, gm.k.labelName],
        color: "#219"
      }, {
        tag: [gm.k.literal, gm.k.inserted],
        color: "#164"
      }, {
        tag: [gm.k.string, gm.k.deleted],
        color: "#a11"
      }, {
        tag: [gm.k.regexp, gm.k.escape, gm.k.special(gm.k.string)],
        color: "#e40"
      }, {
        tag: gm.k.definition(gm.k.variableName),
        color: "#00f"
      }, {
        tag: gm.k.local(gm.k.variableName),
        color: "#30a"
      }, {
        tag: [gm.k.typeName, gm.k.namespace],
        color: "#085"
      }, {
        tag: gm.k.className,
        color: "#167"
      }, {
        tag: [gm.k.special(gm.k.variableName), gm.k.macroName],
        color: "#256"
      }, {
        tag: gm.k.definition(gm.k.propertyName),
        color: "#00c"
      }, {
        tag: gm.k.comment,
        color: "#940"
      }, {
        tag: gm.k.invalid,
        color: "#f00"
      }]),
      dx = nm.g.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      sx = 1e4,
      Gx = "()[]{}",
      fx = Om.s.define({
        combine: mm => (0, Om.Y)(mm, {
          afterCursor: !0,
          brackets: Gx,
          maxScanDistance: sx,
          renderMatch: Nx
        })
      }),
      hx = nm.c.mark({
        class: "cm-matchingBracket"
      }),
      Ux = nm.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function Nx(mm) {
      let xm = [],
        Qm = mm.matched ? hx : Ux;
      return xm.push(Qm.range(mm.start.from, mm.start.to)), mm.end && xm.push(Qm.range(mm.end.from, mm.end.to)), xm
    }

    function wx(mm) {
      let xm = [],
        Qm = mm.facet(fx);
      for (let am of mm.selection.iy) {
        if (!am.empty) continue;
        let Xm = Mx(mm, am.head, -1, Qm) || am.head > 0 && Mx(mm, am.head - 1, 1, Qm) || Qm.afterCursor && (Mx(mm, am.head, 1, Qm) || am.head < mm.doc.length && Mx(mm, am.head + 1, -1, Qm));
        Xm && (xm = xm.concat(Qm.renderMatch(Xm, mm)))
      }
      return nm.c.set(xm, !0)
    }
    const Ix = [nm.l.fromClass(class {
      constructor(mm) {
        this.paused = !1, this.hx = wx(mm.state)
      }
      update(mm) {
        (mm.docChanged || mm.selectionSet || this.paused) && (mm.view.composing ? (this.hx = this.hx.map(mm.changes), this.paused = !0) : (this.hx = wx(mm.state), this.paused = !1))
      }
    }, {
      hx: mm => mm.hx
    }), dx];

    function Ex() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [fx.of(mm), Ix]
    }
    const Bx = new Xm.k;

    function px(mm, xm, Qm) {
      let am = mm.prop(xm < 0 ? Xm.k.openedBy : Xm.k.closedBy);
      if (am) return am;
      if (1 == mm.name.length) {
        let am = Qm.indexOf(mm.name);
        if (am > -1 && am % 2 == (xm < 0 ? 1 : 0)) return [Qm[am + xm]]
      }
      return null
    }

    function lx(mm) {
      let xm = mm.type.prop(Bx);
      return xm ? xm(mm.node) : mm
    }

    function Mx(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Xm = am.maxScanDistance || sx,
        Om = am.brackets || Gx,
        nm = Vm(mm),
        gm = nm.resolveInner(xm, Qm);
      for (let Ym = gm; Ym; Ym = Ym.parent) {
        let am = px(Ym.type, Qm, Om);
        if (am && Ym.from < Ym.to) {
          let Xm = lx(Ym);
          if (Xm && (Qm > 0 ? xm >= Xm.from && xm < Xm.to : xm > Xm.from && xm <= Xm.to)) return ix(mm, xm, Qm, Ym, Xm, am, Om)
        }
      }
      return function(mm, xm, Qm, am, Xm, Om, nm) {
        if (Qm < 0 ? !xm : xm == mm.doc.length) return null;
        let gm = Qm < 0 ? mm.sliceDoc(xm - 1, xm) : mm.sliceDoc(xm, xm + 1),
          Ym = nm.indexOf(gm);
        if (Ym < 0 || Ym % 2 == 0 != Qm > 0) return null;
        let cm = {
            from: Qm < 0 ? xm - 1 : xm,
            to: Qm > 0 ? xm + 1 : xm
          },
          Km = mm.doc.iterRange(xm, Qm > 0 ? mm.doc.length : 0),
          ym = 0;
        for (let em = 0; !Km.next().done && em <= Om;) {
          let mm = Km.value;
          Qm < 0 && (em += mm.length);
          let Om = xm + em * Qm;
          for (let xm = Qm > 0 ? 0 : mm.length - 1, gm = Qm > 0 ? mm.length : -1; xm != gm; xm += Qm) {
            let gm = nm.indexOf(mm[xm]);
            if (!(gm < 0 || am.resolveInner(Om + xm, 1).type != Xm))
              if (gm % 2 == 0 == Qm > 0) ym++;
              else {
                if (1 == ym) return {
                  start: cm,
                  end: {
                    from: Om + xm,
                    to: Om + xm + 1
                  },
                  matched: gm >> 1 == Ym >> 1
                };
                ym--
              }
          }
          Qm > 0 && (em += mm.length)
        }
        return Km.done ? {
          start: cm,
          matched: !1
        } : null
      }(mm, xm, Qm, nm, gm.type, Xm, Om)
    }

    function ix(mm, xm, Qm, am, Xm, Om, nm) {
      let gm = am.parent,
        Ym = {
          from: Xm.from,
          to: Xm.to
        },
        cm = 0,
        Km = null === gm || void 0 === gm ? void 0 : gm.cursor();
      if (Km && (Qm < 0 ? Km.childBefore(am.from) : Km.childAfter(am.to)))
        do {
          if (Qm < 0 ? Km.to <= am.from : Km.from >= am.to) {
            if (0 == cm && Om.indexOf(Km.type.name) > -1 && Km.from < Km.to) {
              let mm = lx(Km);
              return {
                start: Ym,
                end: mm ? {
                  from: mm.from,
                  to: mm.to
                } : void 0,
                matched: !0
              }
            }
            if (px(Km.type, Qm, nm)) cm++;
            else if (px(Km.type, -Qm, nm)) {
              if (0 == cm) {
                let mm = lx(Km);
                return {
                  start: Ym,
                  end: mm && mm.from < mm.to ? {
                    from: mm.from,
                    to: mm.to
                  } : void 0,
                  matched: !1
                }
              }
              cm--
            }
          }
        } while (Qm < 0 ? Km.prevSibling() : Km.nextSibling());
      return {
        start: Ym,
        matched: !1
      }
    }
    const Wx = Object.create(null),
      jx = [Xm.o.none],
      qx = [],
      zx = Object.create(null),
      Lx = Object.create(null);
    for (let [Hx, mQ] of [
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
      ]) Lx[Hx] = Rx(Wx, mQ);

    function Cx(mm, xm) {
      qx.indexOf(mm) > -1 || (qx.push(mm), console.warn(xm))
    }

    function Rx(mm, xm) {
      let Qm = [];
      for (let Xm of xm.split(" ")) {
        let xm = [];
        for (let Qm of Xm.split(".")) {
          let am = mm[Qm] || gm.k[Qm];
          am ? "function" == typeof am ? xm.length ? xm = xm.map(am) : Cx(Qm, `Modifier ${Qm} used at start of tag`) : xm.length ? Cx(Qm, `Tag ${Qm} used as modifier`) : xm = Array.isArray(am) ? am : [am] : Cx(Qm, `Unknown highlighting tag ${Qm}`)
        }
        for (let mm of xm) Qm.push(mm)
      }
      if (!Qm.length) return 0;
      let am = xm.replace(/ /g, "_"),
        Om = am + " " + Qm.map((mm => mm.id)),
        nm = zx[Om];
      if (nm) return nm.id;
      let Ym = zx[Om] = Xm.o.define({
        id: jx.length,
        name: am,
        props: [(0, gm.i)({
          [am]: Qm
        })]
      });
      return jx.push(Ym), Ym.id
    }
    nm.f.RTL, nm.f.LTR
  },
  55139: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => tm,
      f: () => km
    });
    var am = Qm(55090),
      Xm = Qm(55085),
      Om = Qm(55096);
    class nm {
      constructor(mm, xm, Qm) {
        this.from = mm, this.to = xm, this.diagnostic = Qm
      }
    }
    class gm {
      constructor(mm, xm, Qm) {
        this.diagnostics = mm, this.panel = xm, this.selected = Qm
      }
      static init(mm, xm, Qm) {
        let Om = Qm.facet(Am).markerFilter;
        Om && (mm = Om(mm, Qm));
        let nm = mm.slice().sort(((mm, xm) => mm.from - xm.from || mm.to - xm.to)),
          cm = new Xm.B,
          Km = [],
          ym = 0,
          em = Qm.doc.iter(),
          Fm = 0,
          bm = Qm.doc.length;
        for (let Xm = 0;;) {
          let mm, xm, Qm = Xm == nm.length ? null : nm[Xm];
          if (!Qm && !Km.length) break;
          if (Km.length) mm = ym, xm = Km.reduce(((mm, xm) => Math.min(mm, xm.to)), Qm && Qm.from > mm ? Qm.from : 1e8);
          else {
            if (mm = Qm.from, mm > bm) break;
            xm = Qm.to, Km.push(Qm), Xm++
          }
          for (; Xm < nm.length;) {
            let Qm = nm[Xm];
            if (Qm.from != mm || !(Qm.to > Qm.from || Qm.to == mm)) {
              xm = Math.min(Qm.from, xm);
              break
            }
            Km.push(Qm), Xm++, xm = Math.min(Qm.to, xm)
          }
          xm = Math.min(xm, bm);
          let Om = !1;
          if (Km.some((Qm => Qm.from == mm && (Qm.to == xm || xm == bm))) && (Om = mm == xm, !Om && xm - mm < 10)) {
            let Qm = mm - (Fm + em.value.length);
            Qm > 0 && (em.next(Qm), Fm = mm);
            for (let am = mm;;) {
              if (am >= xm) {
                Om = !0;
                break
              }
              if (!em.lineBreak && Fm + em.value.length > am) break;
              am = Fm + em.value.length, Fm += em.value.length, em.next()
            }
          }
          let gm = Um(Km);
          if (Om) cm.add(mm, mm, am.c.widget({
            widget: new Tm(gm),
            diagnostics: Km.slice()
          }));
          else {
            let Qm = Km.reduce(((mm, xm) => xm.markClass ? mm + " " + xm.markClass : mm), "");
            cm.add(mm, xm, am.c.mark({
              class: "cm-lintRange cm-lintRange-" + gm + Qm,
              diagnostics: Km.slice(),
              inclusiveEnd: Km.some((mm => mm.to > xm))
            }))
          }
          if (ym = xm, ym == bm) break;
          for (let am = 0; am < Km.length; am++) Km[am].to <= ym && Km.splice(am--, 1)
        }
        let Vm = cm.finish();
        return new gm(Vm, xm, Ym(Vm))
      }
    }

    function Ym(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        am = null;
      return mm.between(Qm, 1e9, ((mm, Qm, Xm) => {
        let {
          spec: Om
        } = Xm;
        if (!(xm && Om.diagnostics.indexOf(xm) < 0))
          if (am) {
            if (Om.diagnostics.indexOf(am.diagnostic) < 0) return !1;
            am = new nm(am.from, Qm, am.diagnostic)
          } else am = new nm(mm, Qm, xm || Om.diagnostics[0])
      })), am
    }

    function cm(mm, xm) {
      let Qm = xm.pos,
        am = xm.end || Qm,
        Xm = mm.state.facet(Am).hideOn(mm, Qm, am);
      if (null != Xm) return Xm;
      let Om = mm.startState.doc.lineAt(xm.pos);
      return !(!mm.effects.some((mm => mm.is(ym))) && !mm.changes.touchesRange(Om.from, Math.max(Om.to, am)))
    }

    function Km(mm, xm) {
      return mm.field(bm, !1) ? xm : xm.concat(Xm.J.appendConfig.of(Nm))
    }
    const ym = Xm.J.define(),
      em = Xm.J.define(),
      Fm = Xm.J.define(),
      bm = Xm.K.define({
        create: () => new gm(am.c.none, null, null),
        update(mm, xm) {
          if (xm.docChanged && mm.diagnostics.size) {
            let Qm = mm.diagnostics.map(xm.changes),
              am = null,
              Xm = mm.panel;
            if (mm.selected) {
              let Xm = xm.changes.mapPos(mm.selected.from, 1);
              am = Ym(Qm, mm.selected.diagnostic, Xm) || Ym(Qm, null, Xm)
            }!Qm.size && Xm && xm.state.facet(Am).autoPanel && (Xm = null), mm = new gm(Qm, Xm, am)
          }
          for (let Qm of xm.effects)
            if (Qm.is(ym)) {
              let am = xm.state.facet(Am).autoPanel ? Qm.value.length ? dm.open : null : mm.panel;
              mm = gm.init(Qm.value, am, xm.state)
            } else Qm.is(em) ? mm = new gm(mm.diagnostics, Qm.value ? dm.open : null, mm.selected) : Qm.is(Fm) && (mm = new gm(mm.diagnostics, mm.panel, Qm.value));
          return mm
        },
        provide: mm => [am.hb.from(mm, (mm => mm.panel)), am.g.hx.from(mm, (mm => mm.diagnostics))]
      });
    const Vm = am.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Dm(mm, xm, Qm) {
      let am, {
          diagnostics: Xm
        } = mm.state.field(bm),
        Om = -1,
        nm = -1;
      Xm.between(xm - (Qm < 0 ? 1 : 0), xm + (Qm > 0 ? 1 : 0), ((mm, Xm, gm) => {
        let {
          spec: Ym
        } = gm;
        if (xm >= mm && xm <= Xm && (mm == Xm || (xm > mm || Qm > 0) && (xm < Xm || Qm < 0))) return am = Ym.diagnostics, Om = mm, nm = Xm, !1
      }));
      let gm = mm.state.facet(Am).tooltipFilter;
      return am && gm && (am = gm(am, mm.state)), am ? {
        pos: Om,
        end: nm,
        above: mm.state.doc.lineAt(Om).to < nm,
        create: () => ({
          dom: um(mm, am)
        })
      } : null
    }

    function um(mm, xm) {
      return (0, Om.b)("ul", {
        class: "cm-tooltip-lint"
      }, xm.map((xm => Sm(mm, xm, !1))))
    }
    const Pm = mm => {
        let xm = mm.state.field(bm, !1);
        return !(!xm || !xm.panel) && (mm.dispatch({
          effects: em.of(!1)
        }), !0)
      },
      tm = [{
        key: "Mod-Shift-m",
        run: mm => {
          let xm = mm.state.field(bm, !1);
          xm && xm.panel || mm.dispatch({
            effects: Km(mm.state, [em.of(!0)])
          });
          let Qm = (0, am.x)(mm, dm.open);
          return Qm && Qm.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: mm => {
          let xm = mm.state.field(bm, !1);
          if (!xm) return !1;
          let Qm = mm.state.selection.main,
            am = Ym(xm.diagnostics, null, Qm.to + 1);
          return !(!am && (am = Ym(xm.diagnostics, null, 0), !am || am.from == Qm.from && am.to == Qm.to)) && (mm.dispatch({
            selection: {
              anchor: am.from,
              head: am.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      Jm = am.l.fromClass(class {
        constructor(mm) {
          this.view = mm, this.timeout = -1, this.set = !0;
          let {
            delay: xm
          } = mm.state.facet(Am);
          this.lintTime = Date.now() + xm, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, xm)
        }
        run() {
          clearTimeout(this.timeout);
          let mm = Date.now();
          if (mm < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - mm);
          else {
            this.set = !1;
            let {
              state: mm
            } = this.view, {
              sources: xm
            } = mm.facet(Am);
            xm.length && function(mm, xm, Qm) {
              let am = [],
                Xm = -1;
              for (let Om of mm) Om.then((Qm => {
                am.push(Qm), clearTimeout(Xm), am.length == mm.length ? xm(am) : Xm = setTimeout((() => xm(am)), 200)
              }), Qm)
            }(xm.map((mm => Promise.resolve(mm(this.view)))), (xm => {
              this.view.state.doc == mm.doc && this.view.dispatch(function(mm, xm) {
                return {
                  effects: Km(mm, [ym.of(xm)])
                }
              }(this.view.state, xm.reduce(((mm, xm) => mm.concat(xm)))))
            }), (mm => {
              (0, am.U)(this.view.state, mm)
            }))
          }
        }
        update(mm) {
          let xm = mm.state.facet(Am);
          (mm.docChanged || xm != mm.startState.facet(Am) || xm.needsRefresh && xm.needsRefresh(mm)) && (this.lintTime = Date.now() + xm.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, xm.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Am = Xm.s.define({
      combine: mm => ({
        sources: mm.map((mm => mm.source)).filter((mm => null != mm)),
        ...(0, Xm.Y)(mm.map((mm => mm.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Zm,
          tooltipFilter: Zm,
          needsRefresh: (mm, xm) => mm ? xm ? Qm => mm(Qm) || xm(Qm) : mm : xm,
          hideOn: (mm, xm) => mm ? xm ? (Qm, am, Xm) => mm(Qm, am, Xm) || xm(Qm, am, Xm) : mm : xm,
          autoPanel: (mm, xm) => mm || xm
        })
      })
    });

    function Zm(mm, xm) {
      return mm ? xm ? (Qm, am) => xm(mm(Qm, am), am) : mm : xm
    }

    function km(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Am.of({
        source: mm,
        config: xm
      }), Jm, Nm]
    }

    function om(mm) {
      let xm = [];
      if (mm) mm: for (let {
          name: Qm
        }
        of mm) {
        for (let mm = 0; mm < Qm.length; mm++) {
          let am = Qm[mm];
          if (/[a-zA-Z]/.test(am) && !xm.some((mm => mm.toLowerCase() == am.toLowerCase()))) {
            xm.push(am);
            continue mm
          }
        }
        xm.push("")
      }
      return xm
    }

    function Sm(mm, xm, Qm) {
      var am;
      let Xm = Qm ? om(xm.actions) : [];
      return (0, Om.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + xm.severity
      }, (0, Om.b)("span", {
        class: "cm-diagnosticText"
      }, xm.renderMessage ? xm.renderMessage(mm) : xm.message), null === (am = xm.actions) || void 0 === am ? void 0 : am.map(((Qm, am) => {
        let nm = !1,
          gm = am => {
            if (am.preventDefault(), nm) return;
            nm = !0;
            let Xm = Ym(mm.state.field(bm).diagnostics, xm);
            Xm && Qm.apply(mm, Xm.from, Xm.to)
          },
          {
            name: cm
          } = Qm,
          Km = Xm[am] ? cm.indexOf(Xm[am]) : -1,
          ym = Km < 0 ? cm : [cm.slice(0, Km), (0, Om.b)("u", cm.slice(Km, Km + 1)), cm.slice(Km + 1)],
          em = Qm.markClass ? " " + Qm.markClass : "";
        return (0, Om.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + em,
          onclick: gm,
          onmousedown: gm,
          "aria-label": ` Action: ${cm}${Km<0?"":` (access key "${Xm[am]})"`}.`
        }, ym)
      })), xm.source && (0, Om.b)("div", {
        class: "cm-diagnosticSource"
      }, xm.source))
    }
    class Tm extends am.p {
      constructor(mm) {
        super(), this.sev = mm
      }
      eq(mm) {
        return mm.sev == this.sev
      }
      toDOM() {
        return (0, Om.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class rm {
      constructor(mm, xm) {
        this.diagnostic = xm, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = Sm(mm, xm, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class dm {
      constructor(mm) {
        this.view = mm, this.items = [];
        this.list = (0, Om.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: xm => {
            if (!(xm.ctrlKey || xm.altKey || xm.metaKey)) {
              if (27 == xm.keyCode) Pm(this.view), this.view.focus();
              else if (38 == xm.keyCode || 33 == xm.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == xm.keyCode || 34 == xm.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == xm.keyCode) this.moveSelection(0);
              else if (35 == xm.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == xm.keyCode) this.view.focus();
              else {
                if (!(xm.keyCode >= 65 && xm.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Qm
                  } = this.items[this.selectedIndex], am = om(Qm.actions);
                  for (let Xm = 0; Xm < am.length; Xm++)
                    if (am[Xm].toUpperCase().charCodeAt(0) == xm.keyCode) {
                      let xm = Ym(this.view.state.field(bm).diagnostics, Qm);
                      xm && Qm.actions[Xm].apply(mm, xm.from, xm.to)
                    }
                }
              }
              xm.preventDefault()
            }
          },
          onclick: mm => {
            for (let xm = 0; xm < this.items.length; xm++) this.items[xm].dom.contains(mm.target) && this.moveSelection(xm)
          }
        }), this.dom = (0, Om.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Om.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => Pm(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let mm = this.view.state.field(bm).selected;
        if (!mm) return -1;
        for (let xm = 0; xm < this.items.length; xm++)
          if (this.items[xm].diagnostic == mm.diagnostic) return xm;
        return -1
      }
      update() {
        let {
          diagnostics: mm,
          selected: xm
        } = this.view.state.field(bm), Qm = 0, am = !1, Xm = null, Om = new Set;
        for (mm.between(0, this.view.state.doc.length, ((mm, nm, gm) => {
            let {
              spec: Ym
            } = gm;
            for (let cm of Ym.diagnostics) {
              if (Om.has(cm)) continue;
              Om.add(cm);
              let mm, nm = -1;
              for (let xm = Qm; xm < this.items.length; xm++)
                if (this.items[xm].diagnostic == cm) {
                  nm = xm;
                  break
                } nm < 0 ? (mm = new rm(this.view, cm), this.items.splice(Qm, 0, mm), am = !0) : (mm = this.items[nm], nm > Qm && (this.items.splice(Qm, nm - Qm), am = !0)), xm && mm.diagnostic == xm.diagnostic ? mm.dom.hasAttribute("aria-selected") || (mm.dom.setAttribute("aria-selected", "true"), Xm = mm) : mm.dom.hasAttribute("aria-selected") && mm.dom.removeAttribute("aria-selected"), Qm++
            }
          })); Qm < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) am = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new rm(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), am = !0), Xm ? (this.list.setAttribute("aria-activedescendant", Xm.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Xm.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: mm => {
            let {
              sel: xm,
              panel: Qm
            } = mm, am = Qm.height / this.list.offsetHeight;
            xm.top < Qm.top ? this.list.scrollTop -= (Qm.top - xm.top) / am : xm.bottom > Qm.bottom && (this.list.scrollTop += (xm.bottom - Qm.bottom) / am)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), am && this.sync()
      }
      sync() {
        let mm = this.list.firstChild;

        function xm() {
          let xm = mm;
          mm = xm.nextSibling, xm.remove()
        }
        for (let Qm of this.items)
          if (Qm.dom.parentNode == this.list) {
            for (; mm != Qm.dom;) xm();
            mm = Qm.dom.nextSibling
          } else this.list.insertBefore(Qm.dom, mm);
        for (; mm;) xm()
      }
      moveSelection(mm) {
        if (this.selectedIndex < 0) return;
        let xm = Ym(this.view.state.field(bm).diagnostics, this.items[mm].diagnostic);
        xm && this.view.dispatch({
          selection: {
            anchor: xm.from,
            head: xm.to
          },
          scrollIntoView: !0,
          effects: Fm.of(xm)
        })
      }
      static open(mm) {
        return new dm(mm)
      }
    }

    function sm(mm) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(mm)}</svg>')`
    }

    function Gm(mm) {
      return sm(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${mm}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const fm = am.g.baseTheme({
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
        backgroundImage: Gm("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Gm("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Gm("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Gm("#66d")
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

    function hm(mm) {
      return "error" == mm ? 4 : "warning" == mm ? 3 : "info" == mm ? 2 : 1
    }

    function Um(mm) {
      let xm = "hint",
        Qm = 1;
      for (let am of mm) {
        let mm = hm(am.severity);
        mm > Qm && (Qm = mm, xm = am.severity)
      }
      return xm
    }
    am.j;
    const Nm = [bm, am.g.hx.compute([bm], (mm => {
      let {
        selected: xm,
        panel: Qm
      } = mm.field(bm);
      return xm && Qm && xm.from != xm.to ? am.c.set([Vm.range(xm.from, xm.to)]) : am.c.none
    })), (0, am.Q)(Dm, {
      hideOn: cm
    }), fm]
  },
  55132: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Hm,
      c: () => um,
      f: () => mx
    });
    var am = Qm(55090),
      Xm = Qm(55085),
      Om = Qm(55096);
    const nm = "function" == typeof String.prototype.normalize ? mm => mm.normalize("NFKD") : mm => mm;
    class gm {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm.length,
          Xm = arguments.length > 4 ? arguments[4] : void 0,
          Om = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Om, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = mm.iterRange(Qm, am), this.bufferStart = Qm, this.normalize = Xm ? mm => Xm(nm(mm)) : nm, this.query = this.normalize(xm)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Xm.Q)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let mm = this.peek();
          if (mm < 0) return this.done = !0, this;
          let xm = (0, Xm.eb)(mm),
            Qm = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Xm.U)(mm);
          let am = this.normalize(xm);
          if (am.length)
            for (let Xm = 0, Om = Qm;; Xm++) {
              let mm = am.charCodeAt(Xm),
                nm = this.match(mm, Om, this.bufferPos + this.bufferStart);
              if (Xm == am.length - 1) {
                if (nm) return this.value = nm, this;
                break
              }
              Om == Qm && Xm < xm.length && xm.charCodeAt(Xm) == mm && Om++
            }
        }
      }
      match(mm, xm, Qm) {
        let am = null;
        for (let Xm = 0; Xm < this.matches.length; Xm += 2) {
          let xm = this.matches[Xm],
            Om = !1;
          this.query.charCodeAt(xm) == mm && (xm == this.query.length - 1 ? am = {
            from: this.matches[Xm + 1],
            to: Qm
          } : (this.matches[Xm]++, Om = !0)), Om || (this.matches.splice(Xm, 2), Xm -= 2)
        }
        return this.query.charCodeAt(0) == mm && (1 == this.query.length ? am = {
          from: xm,
          to: Qm
        } : this.matches.push(1, xm)), am && this.test && !this.test(am.from, am.to, this.buffer, this.bufferStart) && (am = null), am
      }
    }
    "undefined" != typeof Symbol && (gm.prototype[Symbol.iterator] = function() {
      return this
    });
    const Ym = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      cm = "gm" + (null == /x/.unicode ? "" : "u");
    class Km {
      constructor(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mm.length;
        if (this.text = mm, this.to = Xm, this.curLine = "", this.done = !1, this.value = Ym, /\\[sWDnr]|\n|\r|\[\^/.test(xm)) return new Fm(mm, xm, Qm, am, Xm);
        this.re = new RegExp(xm, cm + ((null === Qm || void 0 === Qm ? void 0 : Qm.ignoreCase) ? "i" : "")), this.test = null === Qm || void 0 === Qm ? void 0 : Qm.test, this.iter = mm.iter();
        let Om = mm.lineAt(am);
        this.curLineStart = Om.from, this.matchPos = bm(mm, am), this.getLine(this.curLineStart)
      }
      getLine(mm) {
        this.iter.next(mm), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let mm = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = mm;
          let xm = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (xm) {
            let Qm = this.curLineStart + xm.index,
              am = Qm + xm[0].length;
            if (this.matchPos = bm(this.text, am + (Qm == am ? 1 : 0)), Qm == this.curLineStart + this.curLine.length && this.nextLine(), (Qm < am || Qm > this.value.to) && (!this.test || this.test(Qm, am, xm))) return this.value = {
              from: Qm,
              to: am,
              match: xm
            }, this;
            mm = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), mm = 0
          }
        }
      }
    }
    const ym = new WeakMap;
    class em {
      constructor(mm, xm) {
        this.from = mm, this.text = xm
      }
      get to() {
        return this.from + this.text.length
      }
      static get(mm, xm, Qm) {
        let am = ym.get(mm);
        if (!am || am.from >= Qm || am.to <= xm) {
          let am = new em(xm, mm.sliceString(xm, Qm));
          return ym.set(mm, am), am
        }
        if (am.from == xm && am.to == Qm) return am;
        let {
          text: Xm,
          from: Om
        } = am;
        return Om > xm && (Xm = mm.sliceString(xm, Om) + Xm, Om = xm), am.to < Qm && (Xm += mm.sliceString(am.to, Qm)), ym.set(mm, new em(Om, Xm)), new em(xm, Xm.slice(xm - Om, Qm - Om))
      }
    }
    class Fm {
      constructor(mm, xm, Qm, am, Xm) {
        this.text = mm, this.to = Xm, this.done = !1, this.value = Ym, this.matchPos = bm(mm, am), this.re = new RegExp(xm, cm + ((null === Qm || void 0 === Qm ? void 0 : Qm.ignoreCase) ? "i" : "")), this.test = null === Qm || void 0 === Qm ? void 0 : Qm.test, this.flat = em.get(mm, am, this.chunkEnd(am + 5e3))
      }
      chunkEnd(mm) {
        return mm >= this.to ? this.to : this.text.lineAt(mm).to
      }
      next() {
        for (;;) {
          let mm = this.re.lastIndex = this.matchPos - this.flat.from,
            xm = this.re.exec(this.flat.text);
          if (xm && !xm[0] && xm.index == mm && (this.re.lastIndex = mm + 1, xm = this.re.exec(this.flat.text)), xm) {
            let mm = this.flat.from + xm.index,
              Qm = mm + xm[0].length;
            if ((this.flat.to >= this.to || xm.index + xm[0].length <= this.flat.text.length - 10) && (!this.test || this.test(mm, Qm, xm))) return this.value = {
              from: mm,
              to: Qm,
              match: xm
            }, this.matchPos = bm(this.text, Qm + (mm == Qm ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = em.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function bm(mm, xm) {
      if (xm >= mm.length) return xm;
      let Qm, am = mm.lineAt(xm);
      for (; xm < am.to && (Qm = am.text.charCodeAt(xm - am.from)) >= 56320 && Qm < 57344;) xm++;
      return xm
    }
    "undefined" != typeof Symbol && (Km.prototype[Symbol.iterator] = Fm.prototype[Symbol.iterator] = function() {
      return this
    });
    const Vm = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Dm = Xm.s.define({
        combine: mm => (0, Xm.Y)(mm, Vm, {
          highlightWordAroundCursor: (mm, xm) => mm || xm,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function um(mm) {
      let xm = [Zm, Am];
      return mm && xm.push(Dm.of(mm)), xm
    }
    const Pm = am.c.mark({
        class: "cm-selectionMatch"
      }),
      tm = am.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function Jm(mm, xm, Qm, am) {
      return (0 == Qm || mm(xm.sliceDoc(Qm - 1, Qm)) != Xm.j.Word) && (am == xm.doc.length || mm(xm.sliceDoc(am, am + 1)) != Xm.j.Word)
    }
    const Am = am.l.fromClass(class {
        constructor(mm) {
          this.hx = this.getDeco(mm)
        }
        update(mm) {
          (mm.selectionSet || mm.docChanged || mm.viewportChanged) && (this.hx = this.getDeco(mm.view))
        }
        getDeco(mm) {
          let xm = mm.state.facet(Dm),
            {
              state: Qm
            } = mm,
            Om = Qm.selection;
          if (Om.iy.length > 1) return am.c.none;
          let nm, Ym = Om.main,
            cm = null;
          if (Ym.empty) {
            if (!xm.highlightWordAroundCursor) return am.c.none;
            let mm = Qm.wordAt(Ym.head);
            if (!mm) return am.c.none;
            cm = Qm.charCategorizer(Ym.head), nm = Qm.sliceDoc(mm.from, mm.to)
          } else {
            let mm = Ym.to - Ym.from;
            if (mm < xm.minSelectionLength || mm > 200) return am.c.none;
            if (xm.wholeWords) {
              if (nm = Qm.sliceDoc(Ym.from, Ym.to), cm = Qm.charCategorizer(Ym.head), !Jm(cm, Qm, Ym.from, Ym.to) || ! function(mm, xm, Qm, am) {
                  return mm(xm.sliceDoc(Qm, Qm + 1)) == Xm.j.Word && mm(xm.sliceDoc(am - 1, am)) == Xm.j.Word
                }(cm, Qm, Ym.from, Ym.to)) return am.c.none
            } else if (nm = Qm.sliceDoc(Ym.from, Ym.to), !nm) return am.c.none
          }
          let Km = [];
          for (let Xm of mm.yxm) {
            let mm = new gm(Qm.doc, nm, Xm.from, Xm.to);
            for (; !mm.next().done;) {
              let {
                from: Xm,
                to: Om
              } = mm.value;
              if ((!cm || Jm(cm, Qm, Xm, Om)) && (Ym.empty && Xm <= Ym.from && Om >= Ym.to ? Km.push(tm.range(Xm, Om)) : (Xm >= Ym.to || Om <= Ym.from) && Km.push(Pm.range(Xm, Om)), Km.length > xm.maxMatches)) return am.c.none
            }
          }
          return am.c.set(Km)
        }
      }, {
        hx: mm => mm.hx
      }),
      Zm = am.g.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const km = Xm.s.define({
      combine: mm => (0, Xm.Y)(mm, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: mm => new xx(mm),
        scrollToMatch: mm => am.g.scrollIntoView(mm)
      })
    });
    class om {
      constructor(mm) {
        this.search = mm.search, this.caseSensitive = !!mm.caseSensitive, this.literal = !!mm.literal, this.regexp = !!mm.regexp, this.replace = mm.replace || "", this.valid = !!this.search && (!this.regexp || function(mm) {
          try {
            return new RegExp(mm, cm), !0
          } catch (xm) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!mm.wholeWord, this.test = mm.test
      }
      unquote(mm) {
        return this.literal ? mm : mm.replace(/\\([nrt\\])/g, ((mm, xm) => "n" == xm ? "\n" : "r" == xm ? "\r" : "t" == xm ? "\t" : "\\"))
      }
      eq(mm) {
        return this.search == mm.search && this.replace == mm.replace && this.caseSensitive == mm.caseSensitive && this.regexp == mm.regexp && this.wholeWord == mm.wholeWord && this.test == mm.test
      }
      create() {
        return this.regexp ? new fm(this) : new rm(this)
      }
      getCursor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qm = arguments.length > 2 ? arguments[2] : void 0,
          am = mm.doc ? mm : Xm.o.create({
            doc: mm
          });
        return null == Qm && (Qm = am.doc.length), this.regexp ? dm(this, am, xm, Qm) : Tm(this, am, xm, Qm)
      }
    }
    class Sm {
      constructor(mm) {
        this.spec = mm
      }
    }

    function Tm(mm, xm, Qm, am) {
      let Om;
      var nm, Ym;
      return mm.wholeWord && (nm = xm.doc, Ym = xm.charCategorizer(xm.selection.main.head), Om = (mm, xm, Qm, am) => ((am > mm || am + Qm.length < xm) && (am = Math.max(0, mm - 2), Qm = nm.sliceString(am, Math.min(nm.length, xm + 2))), (Ym(sm(Qm, mm - am)) != Xm.j.Word || Ym(Gm(Qm, mm - am)) != Xm.j.Word) && (Ym(Gm(Qm, xm - am)) != Xm.j.Word || Ym(sm(Qm, xm - am)) != Xm.j.Word))), mm.test && (Om = function(mm, xm, Qm) {
        return (am, Xm, Om, nm) => {
          if (Qm && !Qm(am, Xm, Om, nm)) return !1;
          let gm = am >= nm && Xm <= nm + Om.length ? Om.slice(am - nm, Xm - nm) : xm.doc.sliceString(am, Xm);
          return mm(gm, xm, am, Xm)
        }
      }(mm.test, xm, Om)), new gm(xm.doc, mm.unquoted, Qm, am, mm.caseSensitive ? void 0 : mm => mm.toLowerCase(), Om)
    }
    class rm extends Sm {
      constructor(mm) {
        super(mm)
      }
      nextMatch(mm, xm, Qm) {
        let am = Tm(this.spec, mm, Qm, mm.doc.length).nextOverlapping();
        if (am.done) {
          let Qm = Math.min(mm.doc.length, xm + this.spec.unquoted.length);
          am = Tm(this.spec, mm, 0, Qm).nextOverlapping()
        }
        return am.done || am.value.from == xm && am.value.to == Qm ? null : am.value
      }
      prevMatchInRange(mm, xm, Qm) {
        for (let am = Qm;;) {
          let Qm = Math.max(xm, am - 1e4 - this.spec.unquoted.length),
            Xm = Tm(this.spec, mm, Qm, am),
            Om = null;
          for (; !Xm.nextOverlapping().done;) Om = Xm.value;
          if (Om) return Om;
          if (Qm == xm) return null;
          am -= 1e4
        }
      }
      prevMatch(mm, xm, Qm) {
        let am = this.prevMatchInRange(mm, 0, xm);
        return am || (am = this.prevMatchInRange(mm, Math.max(0, Qm - this.spec.unquoted.length), mm.doc.length)), !am || am.from == xm && am.to == Qm ? null : am
      }
      getReplacement(mm) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(mm, xm) {
        let Qm = Tm(this.spec, mm, 0, mm.doc.length),
          am = [];
        for (; !Qm.next().done;) {
          if (am.length >= xm) return null;
          am.push(Qm.value)
        }
        return am
      }
      highlight(mm, xm, Qm, am) {
        let Xm = Tm(this.spec, mm, Math.max(0, xm - this.spec.unquoted.length), Math.min(Qm + this.spec.unquoted.length, mm.doc.length));
        for (; !Xm.next().done;) am(Xm.value.from, Xm.value.to)
      }
    }

    function dm(mm, xm, Qm, am) {
      let Om;
      var nm;
      return mm.wholeWord && (nm = xm.charCategorizer(xm.selection.main.head), Om = (mm, xm, Qm) => !Qm[0].length || (nm(sm(Qm.input, Qm.index)) != Xm.j.Word || nm(Gm(Qm.input, Qm.index)) != Xm.j.Word) && (nm(Gm(Qm.input, Qm.index + Qm[0].length)) != Xm.j.Word || nm(sm(Qm.input, Qm.index + Qm[0].length)) != Xm.j.Word)), mm.test && (Om = function(mm, xm, Qm) {
        return (am, Xm, Om) => (!Qm || Qm(am, Xm, Om)) && mm(Om[0], xm, am, Xm)
      }(mm.test, xm, Om)), new Km(xm.doc, mm.search, {
        ignoreCase: !mm.caseSensitive,
        test: Om
      }, Qm, am)
    }

    function sm(mm, xm) {
      return mm.slice((0, Xm.bb)(mm, xm, !1), xm)
    }

    function Gm(mm, xm) {
      return mm.slice(xm, (0, Xm.bb)(mm, xm))
    }
    class fm extends Sm {
      nextMatch(mm, xm, Qm) {
        let am = dm(this.spec, mm, Qm, mm.doc.length).next();
        return am.done && (am = dm(this.spec, mm, 0, xm).next()), am.done ? null : am.value
      }
      prevMatchInRange(mm, xm, Qm) {
        for (let am = 1;; am++) {
          let Xm = Math.max(xm, Qm - 1e4 * am),
            Om = dm(this.spec, mm, Xm, Qm),
            nm = null;
          for (; !Om.next().done;) nm = Om.value;
          if (nm && (Xm == xm || nm.from > Xm + 10)) return nm;
          if (Xm == xm) return null
        }
      }
      prevMatch(mm, xm, Qm) {
        return this.prevMatchInRange(mm, 0, xm) || this.prevMatchInRange(mm, Qm, mm.doc.length)
      }
      getReplacement(mm) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((xm, Qm) => {
          if ("&" == Qm) return mm.match[0];
          if ("$" == Qm) return "$";
          for (let am = Qm.length; am > 0; am--) {
            let xm = +Qm.slice(0, am);
            if (xm > 0 && xm < mm.match.length) return mm.match[xm] + Qm.slice(am)
          }
          return xm
        }))
      }
      matchAll(mm, xm) {
        let Qm = dm(this.spec, mm, 0, mm.doc.length),
          am = [];
        for (; !Qm.next().done;) {
          if (am.length >= xm) return null;
          am.push(Qm.value)
        }
        return am
      }
      highlight(mm, xm, Qm, am) {
        let Xm = dm(this.spec, mm, Math.max(0, xm - 250), Math.min(Qm + 250, mm.doc.length));
        for (; !Xm.next().done;) am(Xm.value.from, Xm.value.to)
      }
    }
    const hm = Xm.J.define(),
      Um = Xm.J.define(),
      Nm = Xm.K.define({
        create: mm => new wm(zm(mm).create(), null),
        update(mm, xm) {
          for (let Qm of xm.effects) Qm.is(hm) ? mm = new wm(Qm.value.create(), mm.panel) : Qm.is(Um) && (mm = new wm(mm.query, Qm.value ? qm : null));
          return mm
        },
        provide: mm => am.hb.from(mm, (mm => mm.panel))
      });
    class wm {
      constructor(mm, xm) {
        this.query = mm, this.panel = xm
      }
    }
    const Im = am.c.mark({
        class: "cm-searchMatch"
      }),
      Em = am.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Bm = am.l.fromClass(class {
        constructor(mm) {
          this.view = mm, this.hx = this.highlight(mm.state.field(Nm))
        }
        update(mm) {
          let xm = mm.state.field(Nm);
          (xm != mm.startState.field(Nm) || mm.docChanged || mm.selectionSet || mm.viewportChanged) && (this.hx = this.highlight(xm))
        }
        highlight(mm) {
          let {
            query: xm,
            panel: Qm
          } = mm;
          if (!Qm || !xm.spec.valid) return am.c.none;
          let {
            view: Om
          } = this, nm = new Xm.B;
          for (let am = 0, Xm = Om.yxm, gm = Xm.length; am < gm; am++) {
            let {
              from: mm,
              to: Qm
            } = Xm[am];
            for (; am < gm - 1 && Qm > Xm[am + 1].from - 500;) Qm = Xm[++am].to;
            xm.highlight(Om.state, mm, Qm, ((mm, xm) => {
              let Qm = Om.state.selection.iy.some((Qm => Qm.from == mm && Qm.to == xm));
              nm.add(mm, xm, Qm ? Em : Im)
            }))
          }
          return nm.finish()
        }
      }, {
        hx: mm => mm.hx
      });

    function pm(mm) {
      return xm => {
        let Qm = xm.state.field(Nm, !1);
        return Qm && Qm.query.spec.valid ? mm(xm, Qm) : Rm(xm)
      }
    }
    const lm = pm(((mm, xm) => {
        let {
          query: Qm
        } = xm, {
          to: am
        } = mm.state.selection.main, Om = Qm.nextMatch(mm.state, am, am);
        if (!Om) return !1;
        let nm = Xm.m.single(Om.from, Om.to),
          gm = mm.state.facet(km);
        return mm.dispatch({
          selection: nm,
          effects: [Ox(mm, Om), gm.scrollToMatch(nm.main, mm)],
          userEvent: "select.search"
        }), Cm(mm), !0
      })),
      Mm = pm(((mm, xm) => {
        let {
          query: Qm
        } = xm, {
          state: am
        } = mm, {
          from: Om
        } = am.selection.main, nm = Qm.prevMatch(am, Om, Om);
        if (!nm) return !1;
        let gm = Xm.m.single(nm.from, nm.to),
          Ym = mm.state.facet(km);
        return mm.dispatch({
          selection: gm,
          effects: [Ox(mm, nm), Ym.scrollToMatch(gm.main, mm)],
          userEvent: "select.search"
        }), Cm(mm), !0
      })),
      im = pm(((mm, xm) => {
        let {
          query: Qm
        } = xm, am = Qm.matchAll(mm.state, 1e3);
        return !(!am || !am.length) && (mm.dispatch({
          selection: Xm.m.create(am.map((mm => Xm.m.range(mm.from, mm.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Wm = pm(((mm, xm) => {
        let {
          query: Qm
        } = xm, {
          state: Om
        } = mm, {
          from: nm,
          to: gm
        } = Om.selection.main;
        if (Om.readOnly) return !1;
        let Ym = Qm.nextMatch(Om, nm, nm);
        if (!Ym) return !1;
        let cm, Km, ym = Ym,
          em = [],
          Fm = [];
        ym.from == nm && ym.to == gm && (Km = Om.toText(Qm.getReplacement(ym)), em.push({
          from: ym.from,
          to: ym.to,
          insert: Km
        }), ym = Qm.nextMatch(Om, ym.from, ym.to), Fm.push(am.g.announce.of(Om.phrase("replaced match on line $", Om.doc.lineAt(nm).number) + ".")));
        let bm = mm.state.changes(em);
        return ym && (cm = Xm.m.single(ym.from, ym.to).map(bm), Fm.push(Ox(mm, ym)), Fm.push(Om.facet(km).scrollToMatch(cm.main, mm))), mm.dispatch({
          changes: bm,
          selection: cm,
          effects: Fm,
          userEvent: "input.replace"
        }), !0
      })),
      jm = pm(((mm, xm) => {
        let {
          query: Qm
        } = xm;
        if (mm.state.readOnly) return !1;
        let Xm = Qm.matchAll(mm.state, 1e9).map((mm => {
          let {
            from: xm,
            to: am
          } = mm;
          return {
            from: xm,
            to: am,
            insert: Qm.getReplacement(mm)
          }
        }));
        if (!Xm.length) return !1;
        let Om = mm.state.phrase("replaced $ matches", Xm.length) + ".";
        return mm.dispatch({
          changes: Xm,
          effects: am.g.announce.of(Om),
          userEvent: "input.replace.all"
        }), !0
      }));

    function qm(mm) {
      return mm.state.facet(km).createPanel(mm)
    }

    function zm(mm, xm) {
      var Qm, am, Xm, Om, nm;
      let gm = mm.selection.main,
        Ym = gm.empty || gm.to > gm.from + 100 ? "" : mm.sliceDoc(gm.from, gm.to);
      if (xm && !Ym) return xm;
      let cm = mm.facet(km);
      return new om({
        search: (null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.literal) && void 0 !== Qm ? Qm : cm.literal) ? Ym : Ym.replace(/\n/g, "\\n"),
        caseSensitive: null !== (am = null === xm || void 0 === xm ? void 0 : xm.caseSensitive) && void 0 !== am ? am : cm.caseSensitive,
        literal: null !== (Xm = null === xm || void 0 === xm ? void 0 : xm.literal) && void 0 !== Xm ? Xm : cm.literal,
        regexp: null !== (Om = null === xm || void 0 === xm ? void 0 : xm.regexp) && void 0 !== Om ? Om : cm.regexp,
        wholeWord: null !== (nm = null === xm || void 0 === xm ? void 0 : xm.wholeWord) && void 0 !== nm ? nm : cm.wholeWord
      })
    }

    function Lm(mm) {
      let xm = (0, am.x)(mm, qm);
      return xm && xm.dom.querySelector("[main-field]")
    }

    function Cm(mm) {
      let xm = Lm(mm);
      xm && xm == mm.root.activeElement && xm.select()
    }
    const Rm = mm => {
        let xm = mm.state.field(Nm, !1);
        if (xm && xm.panel) {
          let Qm = Lm(mm);
          if (Qm && Qm != mm.root.activeElement) {
            let am = zm(mm.state, xm.query.spec);
            am.valid && mm.dispatch({
              effects: hm.of(am)
            }), Qm.focus(), Qm.select()
          }
        } else mm.dispatch({
          effects: [Um.of(!0), xm ? hm.of(zm(mm.state, xm.query.spec)) : Xm.J.appendConfig.of(gx)]
        });
        return !0
      },
      Hm = mm => {
        let xm = mm.state.field(Nm, !1);
        if (!xm || !xm.panel) return !1;
        let Qm = (0, am.x)(mm, qm);
        return Qm && Qm.dom.contains(mm.root.activeElement) && mm.focus(), mm.dispatch({
          effects: Um.of(!1)
        }), !0
      },
      mx = [{
        key: "Mod-f",
        run: Rm,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: lm,
        shift: Mm,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: lm,
        shift: Mm,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: Hm,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm, am = xm.selection;
          if (am.iy.length > 1 || am.main.empty) return !1;
          let {
            from: Om,
            to: nm
          } = am.main, Ym = [], cm = 0;
          for (let Km = new gm(xm.doc, xm.sliceDoc(Om, nm)); !Km.next().done;) {
            if (Ym.length > 1e3) return !1;
            Km.value.from == Om && (cm = Ym.length), Ym.push(Xm.m.range(Km.value.from, Km.value.to))
          }
          return Qm(xm.update({
            selection: Xm.m.create(Ym, cm),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: mm => {
          let {
            state: xm
          } = mm, Qm = String(xm.doc.lineAt(mm.state.selection.main.head).number), {
            close: Om,
            result: nm
          } = (0, am.eb)(mm, {
            label: xm.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Qm
            },
            focus: !0,
            submitLabel: xm.phrase("go")
          });
          return nm.then((Qm => {
            let nm = Qm && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Qm.elements.line.value);
            if (!nm) return void mm.dispatch({
              effects: Om
            });
            let gm = xm.doc.lineAt(xm.selection.main.head),
              [, Ym, cm, Km, ym] = nm,
              em = Km ? +Km.slice(1) : 0,
              Fm = cm ? +cm : gm.number;
            if (cm && ym) {
              let mm = Fm / 100;
              Ym && (mm = mm * ("-" == Ym ? -1 : 1) + gm.number / xm.doc.lines), Fm = Math.round(xm.doc.lines * mm)
            } else cm && Ym && (Fm = Fm * ("-" == Ym ? -1 : 1) + gm.number);
            let bm = xm.doc.line(Math.max(1, Math.min(xm.doc.lines, Fm))),
              Vm = Xm.m.cursor(bm.from + Math.max(0, Math.min(em, bm.length)));
            mm.dispatch({
              effects: [Om, am.g.scrollIntoView(Vm.from, {
                y: "center"
              })],
              selection: Vm
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm, {
            iy: Om
          } = xm.selection;
          if (Om.some((mm => mm.from === mm.to))) return (mm => {
            let {
              state: xm,
              dispatch: Qm
            } = mm, {
              selection: am
            } = xm, Om = Xm.m.create(am.iy.map((mm => xm.wordAt(mm.head) || Xm.m.cursor(mm.head))), am.mainIndex);
            return !Om.eq(am) && (Qm(xm.update({
              selection: Om
            })), !0)
          })({
            state: xm,
            dispatch: Qm
          });
          let nm = xm.sliceDoc(Om[0].from, Om[0].to);
          if (xm.selection.iy.some((mm => xm.sliceDoc(mm.from, mm.to) != nm))) return !1;
          let Ym = function(mm, xm) {
            let {
              main: Qm,
              iy: am
            } = mm.selection, Xm = mm.wordAt(Qm.head), Om = Xm && Xm.from == Qm.from && Xm.to == Qm.to;
            for (let nm = !1, Ym = new gm(mm.doc, xm, am[am.length - 1].to);;) {
              if (Ym.next(), !Ym.done) {
                if (nm && am.some((mm => mm.from == Ym.value.from))) continue;
                if (Om) {
                  let xm = mm.wordAt(Ym.value.from);
                  if (!xm || xm.from != Ym.value.from || xm.to != Ym.value.to) continue
                }
                return Ym.value
              }
              if (nm) return null;
              Ym = new gm(mm.doc, xm, 0, Math.max(0, am[am.length - 1].from - 1)), nm = !0
            }
          }(xm, nm);
          return !!Ym && (Qm(xm.update({
            selection: xm.selection.addRange(Xm.m.range(Ym.from, Ym.to), !1),
            effects: am.g.scrollIntoView(Ym.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class xx {
      constructor(mm) {
        this.view = mm;
        let xm = this.query = mm.state.field(Nm).query.spec;

        function Qm(mm, xm, Qm) {
          return (0, Om.b)("button", {
            class: "cm-button",
            name: mm,
            onclick: xm,
            type: "button"
          }, Qm)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Om.b)("input", {
          value: xm.search,
          placeholder: Qx(mm, "Find"),
          "aria-label": Qx(mm, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Om.b)("input", {
          value: xm.replace,
          placeholder: Qx(mm, "Replace"),
          "aria-label": Qx(mm, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Om.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: xm.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Om.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: xm.regexp,
          onchange: this.commit
        }), this.wordField = (0, Om.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: xm.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Om.b)("div", {
          onkeydown: mm => this.keydown(mm),
          class: "cm-search"
        }, [this.searchField, Qm("next", (() => lm(mm)), [Qx(mm, "next")]), Qm("prev", (() => Mm(mm)), [Qx(mm, "previous")]), Qm("select", (() => im(mm)), [Qx(mm, "all")]), (0, Om.b)("label", null, [this.caseField, Qx(mm, "match case")]), (0, Om.b)("label", null, [this.reField, Qx(mm, "regexp")]), (0, Om.b)("label", null, [this.wordField, Qx(mm, "by word")]), ...mm.state.readOnly ? [] : [(0, Om.b)("br"), this.replaceField, Qm("replace", (() => Wm(mm)), [Qx(mm, "replace")]), Qm("replaceAll", (() => jm(mm)), [Qx(mm, "replace all")])], (0, Om.b)("button", {
          name: "close",
          onclick: () => Hm(mm),
          "aria-label": Qx(mm, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let mm = new om({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        mm.eq(this.query) || (this.query = mm, this.view.dispatch({
          effects: hm.of(mm)
        }))
      }
      keydown(mm) {
        (0, am.bb)(this.view, mm, "search-panel") ? mm.preventDefault(): 13 == mm.keyCode && mm.target == this.searchField ? (mm.preventDefault(), (mm.shiftKey ? Mm : lm)(this.view)) : 13 == mm.keyCode && mm.target == this.replaceField && (mm.preventDefault(), Wm(this.view))
      }
      update(mm) {
        for (let xm of mm.transactions)
          for (let mm of xm.effects) mm.is(hm) && !mm.value.eq(this.query) && this.setQuery(mm.value)
      }
      setQuery(mm) {
        this.query = mm, this.searchField.value = mm.search, this.replaceField.value = mm.replace, this.caseField.checked = mm.caseSensitive, this.reField.checked = mm.regexp, this.wordField.checked = mm.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(km).top
      }
    }

    function Qx(mm, xm) {
      return mm.state.phrase(xm)
    }
    const ax = 30,
      Xx = /[\s\.,:;?!]/;

    function Ox(mm, xm) {
      let {
        from: Qm,
        to: Xm
      } = xm, Om = mm.state.doc.lineAt(Qm), nm = mm.state.doc.lineAt(Xm).to, gm = Math.max(Om.from, Qm - ax), Ym = Math.min(nm, Xm + ax), cm = mm.state.sliceDoc(gm, Ym);
      if (gm != Om.from)
        for (let am = 0; am < ax; am++)
          if (!Xx.test(cm[am + 1]) && Xx.test(cm[am])) {
            cm = cm.slice(am);
            break
          } if (Ym != nm)
        for (let am = cm.length - 1; am > cm.length - ax; am--)
          if (!Xx.test(cm[am - 1]) && Xx.test(cm[am])) {
            cm = cm.slice(0, am);
            break
          } return am.g.announce.of(`${mm.state.phrase("current match")}. ${cm} ${mm.state.phrase("on line")} ${Om.number}.`)
    }
    const nx = am.g.baseTheme({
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
      gx = [Nm, Xm.x.low(Bm), nx]
  },
  55090: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => fm,
      f: () => cx,
      g: () => SX,
      j: () => nn,
      l: () => Cx,
      p: () => sm,
      r: () => dO,
      v: () => CX,
      w: () => nO,
      x: () => CO,
      B: () => qO,
      E: () => Kn,
      L: () => uO,
      H: () => Gn,
      O: () => FO,
      Q: () => jO,
      R: () => UX,
      S: () => Tn,
      U: () => jx,
      W: () => AO,
      Z: () => SO,
      bb: () => IX,
      eb: () => Qn,
      hb: () => xn,
      kb: () => BO
    });
    for (var am = Qm(55085), Xm = Qm(55093), Om = {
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
      }, nm = {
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
      }, gm = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Ym = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), cm = 0; cm < 10; cm++) Om[48 + cm] = Om[96 + cm] = String(cm);
    for (cm = 1; cm <= 24; cm++) Om[cm + 111] = "F" + cm;
    for (cm = 65; cm <= 90; cm++) Om[cm] = String.fromCharCode(cm + 32), nm[cm] = String.fromCharCode(cm);
    for (var Km in Om) nm.hasOwnProperty(Km) || (nm[Km] = Om[Km]);
    var ym = Qm(55096);
    let em = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Fm = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const bm = /Edge\/(\d+)/.exec(em.userAgent),
      Vm = /MSIE \d/.test(em.userAgent),
      Dm = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(em.userAgent),
      um = !!(Vm || Dm || bm),
      Pm = !um && /gecko\/(\d+)/i.test(em.userAgent),
      tm = !um && /Chrome\/(\d+)/.exec(em.userAgent),
      Jm = "webkitFontSmoothing" in Fm.documentElement.style,
      Am = !um && /Apple Computer/.test(em.vendor),
      Zm = Am && (/Mobile\/\w+/.test(em.userAgent) || em.maxTouchPoints > 2);
    var km = {
      mac: Zm || /Mac/.test(em.platform),
      windows: /Win/.test(em.platform),
      linux: /Linux|X11/.test(em.platform),
      ie: um,
      ie_version: Vm ? Fm.documentMode || 6 : Dm ? +Dm[1] : bm ? +bm[1] : 0,
      gecko: Pm,
      gecko_version: Pm ? +(/Firefox\/(\d+)/.exec(em.userAgent) || [0, 0])[1] : 0,
      chrome: !!tm,
      chrome_version: tm ? +tm[1] : 0,
      ios: Zm,
      android: /Android\b/.test(em.userAgent),
      webkit: Jm,
      webkit_version: Jm ? +(/\bAppleWebKit\/(\d+)/.exec(em.userAgent) || [0, 0])[1] : 0,
      safari: Am,
      safari_version: Am ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(em.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Fm.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function om(mm, xm) {
      for (let Qm in mm) "class" == Qm && xm.class ? xm.class += " " + mm.class : "style" == Qm && xm.style ? xm.style += ";" + mm.style : xm[Qm] = mm[Qm];
      return xm
    }
    const Sm = Object.create(null);

    function Tm(mm, xm, Qm) {
      if (mm == xm) return !0;
      mm || (mm = Sm), xm || (xm = Sm);
      let am = Object.keys(mm),
        Xm = Object.keys(xm);
      if (am.length - (Qm && am.indexOf(Qm) > -1 ? 1 : 0) != Xm.length - (Qm && Xm.indexOf(Qm) > -1 ? 1 : 0)) return !1;
      for (let Om of am)
        if (Om != Qm && (-1 == Xm.indexOf(Om) || mm[Om] !== xm[Om])) return !1;
      return !0
    }

    function rm(mm, xm, Qm) {
      let am = !1;
      if (xm)
        for (let Xm in xm) Qm && Xm in Qm || (am = !0, "style" == Xm ? mm.style.cssText = "" : mm.removeAttribute(Xm));
      if (Qm)
        for (let Xm in Qm) xm && xm[Xm] == Qm[Xm] || (am = !0, "style" == Xm ? mm.style.cssText = Qm[Xm] : mm.setAttribute(Xm, Qm[Xm]));
      return am
    }

    function dm(mm) {
      let xm = Object.create(null);
      for (let Qm = 0; Qm < mm.attributes.length; Qm++) {
        let am = mm.attributes[Qm];
        xm[am.name] = am.value
      }
      return xm
    }
    class sm {
      eq(mm) {
        return !1
      }
      updateDOM(mm, xm, Qm) {
        return !1
      }
      compare(mm) {
        return this == mm || this.constructor == mm.constructor && this.eq(mm)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(mm) {
        return !0
      }
      coordsAt(mm, xm, Qm) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(mm) {}
    }
    var Gm = function(mm) {
      return mm[mm.Text = 0] = "Text", mm[mm.WidgetBefore = 1] = "WidgetBefore", mm[mm.WidgetAfter = 2] = "WidgetAfter", mm[mm.WidgetRange = 3] = "WidgetRange", mm
    }(Gm || (Gm = {}));
    class fm extends am.G {
      constructor(mm, xm, Qm, am) {
        super(), this.startSide = mm, this.endSide = xm, this.widget = Qm, this.spec = am
      }
      get heightRelevant() {
        return !1
      }
      static mark(mm) {
        return new hm(mm)
      }
      static widget(mm) {
        let xm = Math.max(-1e4, Math.min(1e4, mm.side || 0)),
          Qm = !!mm.block;
        return xm += Qm && !mm.inlineOrder ? xm > 0 ? 3e8 : -4e8 : xm > 0 ? 1e8 : -1e8, new Nm(mm, xm, xm, Qm, mm.widget || null, !1)
      }
      static replace(mm) {
        let xm, Qm, am = !!mm.block;
        if (mm.isBlockGap) xm = -5e8, Qm = 4e8;
        else {
          let {
            start: Xm,
            end: Om
          } = wm(mm, am);
          xm = (Xm ? am ? -3e8 : -1 : 5e8) - 1, Qm = 1 + (Om ? am ? 2e8 : 1 : -6e8)
        }
        return new Nm(mm, xm, Qm, am, mm.widget || null, !0)
      }
      static line(mm) {
        return new Um(mm)
      }
      static set(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return am.C.of(mm, xm)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    fm.none = am.C.empty;
    class hm extends fm {
      constructor(mm) {
        let {
          start: xm,
          end: Qm
        } = wm(mm);
        super(xm ? -1 : 5e8, Qm ? 1 : -6e8, null, mm), this.tagName = mm.tagName || "span", this.attrs = mm.class && mm.attributes ? om(mm.attributes, {
          class: mm.class
        }) : mm.class ? {
          class: mm.class
        } : mm.attributes || Sm
      }
      eq(mm) {
        return this == mm || mm instanceof hm && this.tagName == mm.tagName && Tm(this.attrs, mm.attrs)
      }
      range(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        if (mm >= xm) throw new RangeError("Mark decorations may not be empty");
        return super.range(mm, xm)
      }
    }
    hm.prototype.point = !1;
    class Um extends fm {
      constructor(mm) {
        super(-2e8, -2e8, null, mm)
      }
      eq(mm) {
        return mm instanceof Um && this.spec.class == mm.spec.class && Tm(this.spec.attributes, mm.spec.attributes)
      }
      range(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        if (xm != mm) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(mm, xm)
      }
    }
    Um.prototype.mapMode = am.u.TrackBefore, Um.prototype.point = !0;
    class Nm extends fm {
      constructor(mm, xm, Qm, Xm, Om, nm) {
        super(xm, Qm, Om, mm), this.block = Xm, this.isReplace = nm, this.mapMode = Xm ? xm <= 0 ? am.u.TrackBefore : am.u.TrackAfter : am.u.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Gm.WidgetRange : this.startSide <= 0 ? Gm.WidgetBefore : Gm.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(mm) {
        return mm instanceof Nm && (xm = this.widget, Qm = mm.widget, xm == Qm || !!(xm && Qm && xm.compare(Qm))) && this.block == mm.block && this.startSide == mm.startSide && this.endSide == mm.endSide;
        var xm, Qm
      }
      range(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        if (this.isReplace && (mm > xm || mm == xm && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && xm != mm) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(mm, xm)
      }
    }

    function wm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Qm,
          inclusiveEnd: am
        } = mm;
      return null == Qm && (Qm = mm.inclusive), null == am && (am = mm.inclusive), {
        start: null !== Qm && void 0 !== Qm ? Qm : xm,
        end: null !== am && void 0 !== am ? am : xm
      }
    }

    function Im(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Xm = Qm.length - 1;
      Xm >= 0 && Qm[Xm] + am >= mm ? Qm[Xm] = Math.max(Qm[Xm], xm) : Qm.push(mm, xm)
    }
    Nm.prototype.point = !0;
    class Em extends am.G {
      constructor(mm, xm) {
        super(), this.tagName = mm, this.attributes = xm
      }
      eq(mm) {
        return mm == this || mm instanceof Em && this.tagName == mm.tagName && Tm(this.attributes, mm.attributes)
      }
      static create(mm) {
        return new Em(mm.tagName, mm.attributes || Sm)
      }
      static set(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return am.C.of(mm, xm)
      }
    }

    function Bm(mm) {
      let xm;
      return xm = 11 == mm.nodeType ? mm.getSelection ? mm : mm.ownerDocument : mm, xm.getSelection()
    }

    function pm(mm, xm) {
      return !!xm && (mm == xm || mm.contains(1 != xm.nodeType ? xm.parentNode : xm))
    }

    function lm(mm, xm) {
      if (!xm.anchorNode) return !1;
      try {
        return pm(mm, xm.anchorNode)
      } catch (Qm) {
        return !1
      }
    }

    function Mm(mm) {
      return 3 == mm.nodeType ? Xx(mm, 0, mm.nodeValue.length).getClientRects() : 1 == mm.nodeType ? mm.getClientRects() : []
    }

    function im(mm, xm, Qm, am) {
      return !!Qm && (qm(mm, xm, Qm, am, -1) || qm(mm, xm, Qm, am, 1))
    }

    function Wm(mm) {
      for (var xm = 0;; xm++)
        if (!(mm = mm.previousSibling)) return xm
    }

    function jm(mm) {
      return 1 == mm.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(mm.nodeName)
    }

    function qm(mm, xm, Qm, am, Xm) {
      for (;;) {
        if (mm == Qm && xm == am) return !0;
        if (xm == (Xm < 0 ? 0 : zm(mm))) {
          if ("DIV" == mm.nodeName) return !1;
          let Qm = mm.parentNode;
          if (!Qm || 1 != Qm.nodeType) return !1;
          xm = Wm(mm) + (Xm < 0 ? 0 : 1), mm = Qm
        } else {
          if (1 != mm.nodeType) return !1;
          if (1 == (mm = mm.childNodes[xm + (Xm < 0 ? -1 : 0)]).nodeType && "false" == mm.contentEditable) return !1;
          xm = Xm < 0 ? zm(mm) : 0
        }
      }
    }

    function zm(mm) {
      return 3 == mm.nodeType ? mm.nodeValue.length : mm.childNodes.length
    }

    function Lm(mm, xm) {
      let Qm = xm ? mm.left : mm.right;
      return {
        left: Qm,
        right: Qm,
        top: mm.top,
        bottom: mm.bottom
      }
    }

    function Cm(mm) {
      let xm = mm.visualViewport;
      return xm ? {
        left: 0,
        right: xm.width,
        top: 0,
        bottom: xm.height
      } : {
        left: 0,
        right: mm.innerWidth,
        top: 0,
        bottom: mm.innerHeight
      }
    }

    function Rm(mm, xm) {
      let Qm = xm.width / mm.offsetWidth,
        am = xm.height / mm.offsetHeight;
      return (Qm > .995 && Qm < 1.005 || !isFinite(Qm) || Math.abs(xm.width - mm.offsetWidth) < 1) && (Qm = 1), (am > .995 && am < 1.005 || !isFinite(am) || Math.abs(xm.height - mm.offsetHeight) < 1) && (am = 1), {
        scaleX: Qm,
        scaleY: am
      }
    }

    function Hm(mm) {
      let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Qm = mm.ownerDocument,
        am = null,
        Xm = null;
      for (let Om = mm.parentNode; Om && (Om != Qm.body && (xm && !am || !Xm));)
        if (1 == Om.nodeType) !Xm && Om.scrollHeight > Om.clientHeight && (Xm = Om), xm && !am && Om.scrollWidth > Om.clientWidth && (am = Om), Om = Om.assignedSlot || Om.parentNode;
        else {
          if (11 != Om.nodeType) break;
          Om = Om.host
        } return {
        x: am,
        y: Xm
      }
    }
    Em.prototype.startSide = Em.prototype.endSide = -1;
    class mx {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(mm) {
        return this.anchorNode == mm.anchorNode && this.anchorOffset == mm.anchorOffset && this.focusNode == mm.focusNode && this.focusOffset == mm.focusOffset
      }
      setRange(mm) {
        let {
          anchorNode: xm,
          focusNode: Qm
        } = mm;
        this.set(xm, Math.min(mm.anchorOffset, xm ? zm(xm) : 0), Qm, Math.min(mm.focusOffset, Qm ? zm(Qm) : 0))
      }
      set(mm, xm, Qm, am) {
        this.anchorNode = mm, this.anchorOffset = xm, this.focusNode = Qm, this.focusOffset = am
      }
    }
    let xx, Qx = null;

    function ax(mm) {
      if (mm.setActive) return mm.setActive();
      if (Qx) return mm.focus(Qx);
      let xm = [];
      for (let Qm = mm; Qm && (xm.push(Qm, Qm.scrollTop, Qm.scrollLeft), Qm != Qm.ownerDocument); Qm = Qm.parentNode);
      if (mm.focus(null == Qx ? {
          get preventScroll() {
            return Qx = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !Qx) {
        Qx = !1;
        for (let mm = 0; mm < xm.length;) {
          let Qm = xm[mm++],
            am = xm[mm++],
            Xm = xm[mm++];
          Qm.scrollTop != am && (Qm.scrollTop = am), Qm.scrollLeft != Xm && (Qm.scrollLeft = Xm)
        }
      }
    }

    function Xx(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm,
        am = xx || (xx = document.createRange());
      return am.setEnd(mm, Qm), am.setStart(mm, xm), am
    }

    function Ox(mm, xm, Qm, am) {
      let Xm = {
        key: xm,
        code: xm,
        keyCode: Qm,
        which: Qm,
        cancelable: !0
      };
      am && ({
        altKey: Xm.altKey,
        ctrlKey: Xm.ctrlKey,
        shiftKey: Xm.shiftKey,
        metaKey: Xm.metaKey
      } = am);
      let Om = new KeyboardEvent("keydown", Xm);
      Om.synthetic = !0, mm.dispatchEvent(Om);
      let nm = new KeyboardEvent("keyup", Xm);
      return nm.synthetic = !0, mm.dispatchEvent(nm), Om.defaultPrevented || nm.defaultPrevented
    }

    function nx(mm) {
      return mm instanceof Window ? mm.pageYOffset > Math.max(0, mm.document.documentElement.scrollHeight - mm.innerHeight - 4) : mm.scrollTop > Math.max(1, mm.scrollHeight - mm.clientHeight - 4)
    }

    function gx(mm, xm) {
      for (let Qm = mm, am = xm;;) {
        if (3 == Qm.nodeType && am > 0) return {
          node: Qm,
          offset: am
        };
        if (1 == Qm.nodeType && am > 0) {
          if ("false" == Qm.contentEditable) return null;
          Qm = Qm.childNodes[am - 1], am = zm(Qm)
        } else {
          if (!Qm.parentNode || jm(Qm)) return null;
          am = Wm(Qm), Qm = Qm.parentNode
        }
      }
    }

    function Yx(mm, xm) {
      for (let Qm = mm, am = xm;;) {
        if (3 == Qm.nodeType && am < Qm.nodeValue.length) return {
          node: Qm,
          offset: am
        };
        if (1 == Qm.nodeType && am < Qm.childNodes.length) {
          if ("false" == Qm.contentEditable) return null;
          Qm = Qm.childNodes[am], am = 0
        } else {
          if (!Qm.parentNode || jm(Qm)) return null;
          am = Wm(Qm) + 1, Qm = Qm.parentNode
        }
      }
    }
    km.safari && km.safari_version >= 26 && (Qx = !1);
    class vx {
      constructor(mm, xm) {
        let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = mm, this.offset = xm, this.precise = Qm
      }
      static before(mm, xm) {
        return new vx(mm.parentNode, Wm(mm), xm)
      }
      static after(mm, xm) {
        return new vx(mm.parentNode, Wm(mm) + 1, xm)
      }
    }
    var cx = function(mm) {
      return mm[mm.LTR = 0] = "LTR", mm[mm.RTL = 1] = "RTL", mm
    }(cx || (cx = {}));
    const Kx = cx.LTR,
      yx = cx.RTL;

    function ex(mm) {
      let xm = [];
      for (let Qm = 0; Qm < mm.length; Qm++) xm.push(1 << +mm[Qm]);
      return xm
    }
    const Fx = ex("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      bx = ex("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      Vx = Object.create(null),
      Dx = [];
    for (let fn of ["()", "[]", "{}"]) {
      let mm = fn.charCodeAt(0),
        xm = fn.charCodeAt(1);
      Vx[mm] = xm, Vx[xm] = -mm
    }

    function ux(mm) {
      return mm <= 247 ? Fx[mm] : 1424 <= mm && mm <= 1524 ? 2 : 1536 <= mm && mm <= 1785 ? bx[mm - 1536] : 1774 <= mm && mm <= 2220 ? 4 : 8192 <= mm && mm <= 8204 ? 256 : 64336 <= mm && mm <= 65023 ? 4 : 1
    }
    const Px = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class tx {
      get dir() {
        return this.level % 2 ? yx : Kx
      }
      constructor(mm, xm, Qm) {
        this.from = mm, this.to = xm, this.level = Qm
      }
      side(mm, xm) {
        return this.dir == xm == mm ? this.to : this.from
      }
      forward(mm, xm) {
        return mm == (this.dir == xm)
      }
      static find(mm, xm, Qm, am) {
        let Xm = -1;
        for (let Om = 0; Om < mm.length; Om++) {
          let nm = mm[Om];
          if (nm.from <= xm && nm.to >= xm) {
            if (nm.level == Qm) return Om;
            (Xm < 0 || (0 != am ? am < 0 ? nm.from < xm : nm.to > xm : mm[Xm].level > nm.level)) && (Xm = Om)
          }
        }
        if (Xm < 0) throw new RangeError("Index out of range");
        return Xm
      }
    }

    function Jx(mm, xm) {
      if (mm.length != xm.length) return !1;
      for (let Qm = 0; Qm < mm.length; Qm++) {
        let am = mm[Qm],
          Xm = xm[Qm];
        if (am.from != Xm.from || am.to != Xm.to || am.direction != Xm.direction || !Jx(am.inner, Xm.inner)) return !1
      }
      return !0
    }
    const Ax = [];

    function Zx(mm, xm, Qm, am, Xm, Om, nm) {
      let gm = am % 2 ? 2 : 1;
      if (am % 2 == Xm % 2)
        for (let Ym = xm, cm = 0; Ym < Qm;) {
          let xm = !0,
            Km = !1;
          if (cm == Om.length || Ym < Om[cm].from) {
            let mm = Ax[Ym];
            mm != gm && (xm = !1, Km = 16 == mm)
          }
          let ym = xm || 1 != gm ? null : [],
            em = xm ? am : am + 1,
            Fm = Ym;
          mm: for (;;)
            if (cm < Om.length && Fm == Om[cm].from) {
              if (Km) break mm;
              let bm = Om[cm];
              if (!xm)
                for (let mm = bm.to, xm = cm + 1;;) {
                  if (mm == Qm) break mm;
                  if (!(xm < Om.length && Om[xm].from == mm)) {
                    if (Ax[mm] == gm) break mm;
                    break
                  }
                  mm = Om[xm++].to
                }
              if (cm++, ym) ym.push(bm);
              else {
                bm.from > Ym && nm.push(new tx(Ym, bm.from, em)), kx(mm, bm.direction == Kx != !(em % 2) ? am + 1 : am, Xm, bm.inner, bm.from, bm.to, nm), Ym = bm.to
              }
              Fm = bm.to
            } else {
              if (Fm == Qm || (xm ? Ax[Fm] != gm : Ax[Fm] == gm)) break;
              Fm++
            } ym ? Zx(mm, Ym, Fm, am + 1, Xm, ym, nm) : Ym < Fm && nm.push(new tx(Ym, Fm, em)), Ym = Fm
        } else
          for (let Ym = Qm, cm = Om.length; Ym > xm;) {
            let Qm = !0,
              Km = !1;
            if (!cm || Ym > Om[cm - 1].to) {
              let mm = Ax[Ym - 1];
              mm != gm && (Qm = !1, Km = 16 == mm)
            }
            let ym = Qm || 1 != gm ? null : [],
              em = Qm ? am : am + 1,
              Fm = Ym;
            mm: for (;;)
              if (cm && Fm == Om[cm - 1].to) {
                if (Km) break mm;
                let bm = Om[--cm];
                if (!Qm)
                  for (let mm = bm.from, Qm = cm;;) {
                    if (mm == xm) break mm;
                    if (!Qm || Om[Qm - 1].to != mm) {
                      if (Ax[mm - 1] == gm) break mm;
                      break
                    }
                    mm = Om[--Qm].from
                  }
                if (ym) ym.push(bm);
                else {
                  bm.to < Ym && nm.push(new tx(bm.to, Ym, em)), kx(mm, bm.direction == Kx != !(em % 2) ? am + 1 : am, Xm, bm.inner, bm.from, bm.to, nm), Ym = bm.from
                }
                Fm = bm.from
              } else {
                if (Fm == xm || (Qm ? Ax[Fm - 1] != gm : Ax[Fm - 1] == gm)) break;
                Fm--
              } ym ? Zx(mm, Fm, Ym, am + 1, Xm, ym, nm) : Fm < Ym && nm.push(new tx(Fm, Ym, em)), Ym = Fm
          }
    }

    function kx(mm, xm, Qm, am, Xm, Om, nm) {
      let gm = xm % 2 ? 2 : 1;
      ! function(mm, xm, Qm, am, Xm) {
        for (let Om = 0; Om <= am.length; Om++) {
          let nm = Om ? am[Om - 1].to : xm,
            gm = Om < am.length ? am[Om].from : Qm,
            Ym = Om ? 256 : Xm;
          for (let xm = nm, Qm = Ym, am = Ym; xm < gm; xm++) {
            let Xm = ux(mm.charCodeAt(xm));
            512 == Xm ? Xm = Qm : 8 == Xm && 4 == am && (Xm = 16), Ax[xm] = 4 == Xm ? 2 : Xm, 7 & Xm && (am = Xm), Qm = Xm
          }
          for (let mm = nm, xm = Ym, am = Ym; mm < gm; mm++) {
            let Xm = Ax[mm];
            if (128 == Xm) mm < gm - 1 && xm == Ax[mm + 1] && 24 & xm ? Xm = Ax[mm] = xm : Ax[mm] = 256;
            else if (64 == Xm) {
              let Xm = mm + 1;
              for (; Xm < gm && 64 == Ax[Xm];) Xm++;
              let Om = mm && 8 == xm || Xm < Qm && 8 == Ax[Xm] ? 1 == am ? 1 : 8 : 256;
              for (let xm = mm; xm < Xm; xm++) Ax[xm] = Om;
              mm = Xm - 1
            } else 8 == Xm && 1 == am && (Ax[mm] = 1);
            xm = Xm, 7 & Xm && (am = Xm)
          }
        }
      }(mm, Xm, Om, am, gm),
      function(mm, xm, Qm, am, Xm) {
        let Om = 1 == Xm ? 2 : 1;
        for (let nm = 0, gm = 0, Ym = 0; nm <= am.length; nm++) {
          let cm = nm ? am[nm - 1].to : xm,
            Km = nm < am.length ? am[nm].from : Qm;
          for (let xm, Qm, am, nm = cm; nm < Km; nm++)
            if (Qm = Vx[xm = mm.charCodeAt(nm)])
              if (Qm < 0) {
                for (let mm = gm - 3; mm >= 0; mm -= 3)
                  if (Dx[mm + 1] == -Qm) {
                    let xm = Dx[mm + 2],
                      Qm = 2 & xm ? Xm : 4 & xm ? 1 & xm ? Om : Xm : 0;
                    Qm && (Ax[nm] = Ax[Dx[mm]] = Qm), gm = mm;
                    break
                  }
              } else {
                if (189 == Dx.length) break;
                Dx[gm++] = nm, Dx[gm++] = xm, Dx[gm++] = Ym
              }
          else if (2 == (am = Ax[nm]) || 1 == am) {
            let mm = am == Xm;
            Ym = mm ? 0 : 1;
            for (let xm = gm - 3; xm >= 0; xm -= 3) {
              let Qm = Dx[xm + 2];
              if (2 & Qm) break;
              if (mm) Dx[xm + 2] |= 2;
              else {
                if (4 & Qm) break;
                Dx[xm + 2] |= 4
              }
            }
          }
        }
      }(mm, Xm, Om, am, gm),
      function(mm, xm, Qm, am) {
        for (let Xm = 0, Om = am; Xm <= Qm.length; Xm++) {
          let nm = Xm ? Qm[Xm - 1].to : mm,
            gm = Xm < Qm.length ? Qm[Xm].from : xm;
          for (let Ym = nm; Ym < gm;) {
            let nm = Ax[Ym];
            if (256 == nm) {
              let nm = Ym + 1;
              for (;;)
                if (nm == gm) {
                  if (Xm == Qm.length) break;
                  nm = Qm[Xm++].to, gm = Xm < Qm.length ? Qm[Xm].from : xm
                } else {
                  if (256 != Ax[nm]) break;
                  nm++
                } let cm = 1 == Om,
                Km = cm == (1 == (nm < xm ? Ax[nm] : am)) ? cm ? 1 : 2 : am;
              for (let xm = nm, am = Xm, Om = am ? Qm[am - 1].to : mm; xm > Ym;) xm == Om && (xm = Qm[--am].from, Om = am ? Qm[am - 1].to : mm), Ax[--xm] = Km;
              Ym = nm
            } else Om = nm, Ym++
          }
        }
      }(Xm, Om, am, gm), Zx(mm, Xm, Om, xm, Qm, am, nm)
    }

    function ox(mm, xm, Qm) {
      if (!mm) return [new tx(0, 0, xm == yx ? 1 : 0)];
      if (xm == Kx && !Qm.length && !Px.test(mm)) return Sx(mm.length);
      if (Qm.length)
        for (; mm.length > Ax.length;) Ax[Ax.length] = 256;
      let am = [],
        Xm = xm == Kx ? 0 : 1;
      return kx(mm, Xm, Xm, Qm, 0, mm.length, am), am
    }

    function Sx(mm) {
      return [new tx(0, mm, 0)]
    }
    let Tx = "";

    function rx(mm, xm, Qm, Xm, Om) {
      var nm;
      let gm = Xm.head - mm.from,
        Ym = tx.find(xm, gm, null !== (nm = Xm.bidiLevel) && void 0 !== nm ? nm : -1, Xm.assoc),
        cm = xm[Ym],
        Km = cm.side(Om, Qm);
      if (gm == Km) {
        let mm = Ym += Om ? 1 : -1;
        if (mm < 0 || mm >= xm.length) return null;
        cm = xm[Ym = mm], gm = cm.side(!Om, Qm), Km = cm.side(Om, Qm)
      }
      let ym = (0, am.bb)(mm.text, gm, cm.forward(Om, Qm));
      (ym < cm.from || ym > cm.to) && (ym = Km), Tx = mm.text.slice(Math.min(gm, ym), Math.max(gm, ym));
      let em = Ym == (Om ? xm.length - 1 : 0) ? null : xm[Ym + (Om ? 1 : -1)];
      return em && ym == Km && em.level + (Om ? 0 : 1) < cm.level ? am.m.cursor(em.side(!Om, Qm) + mm.from, em.forward(Om, Qm) ? 1 : -1, em.level) : am.m.cursor(ym + mm.from, cm.forward(Om, Qm) ? -1 : 1, cm.level)
    }

    function dx(mm, xm, Qm) {
      for (let am = xm; am < Qm; am++) {
        let xm = ux(mm.charCodeAt(am));
        if (1 == xm) return Kx;
        if (2 == xm || 4 == xm) return yx
      }
      return Kx
    }
    const sx = am.s.define(),
      Gx = am.s.define(),
      fx = am.s.define(),
      hx = am.s.define(),
      Ux = am.s.define(),
      Nx = am.s.define(),
      wx = am.s.define(),
      Ix = am.s.define(),
      Ex = am.s.define(),
      Bx = am.s.define({
        combine: mm => mm.some((mm => mm))
      }),
      px = am.s.define({
        combine: mm => mm.some((mm => mm))
      }),
      lx = am.s.define();
    class Mx {
      constructor(mm, xm, Qm, am, Xm) {
        let Om = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = mm, this.y = xm, this.x = Qm, this.yMargin = am, this.xMargin = Xm, this.isSnapshot = Om
      }
      map(mm) {
        return mm.empty ? this : new Mx(this.range.map(mm), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(mm) {
        return this.range.to <= mm.doc.length ? this : new Mx(am.m.cursor(mm.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const ix = am.J.define({
        map: (mm, xm) => mm.map(xm)
      }),
      Wx = am.J.define();

    function jx(mm, xm, Qm) {
      let am = mm.facet(hx);
      am.length ? am[0](xm) : window.onerror && window.onerror(String(xm), Qm, void 0, void 0, xm) || (Qm ? console.error(Qm + ":", xm) : console.error(xm))
    }
    const qx = am.s.define({
      combine: mm => !mm.length || mm[0]
    });
    let zx = 0;
    const Lx = am.s.define({
      combine: mm => mm.filter(((xm, Qm) => {
        for (let am = 0; am < Qm; am++)
          if (mm[am].plugin == xm.plugin) return !1;
        return !0
      }))
    });
    class Cx {
      constructor(mm, xm, Qm, am, Xm) {
        this.id = mm, this.create = xm, this.domEventHandlers = Qm, this.domEventObservers = am, this.baseExtensions = Xm(this), this.extension = this.baseExtensions.concat(Lx.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(mm) {
        return this.baseExtensions.concat(Lx.of({
          plugin: this,
          arg: mm
        }))
      }
      static define(mm, xm) {
        const {
          eventHandlers: Qm,
          eventObservers: am,
          provide: Xm,
          hx: Om
        } = xm || {};
        return new Cx(zx++, mm, Qm, am, (mm => {
          let xm = [];
          return Om && xm.push(xQ.of((xm => {
            let Qm = xm.plugin(mm);
            return Qm ? Om(Qm) : fm.none
          }))), Xm && xm.push(Xm(mm)), xm
        }))
      }
      static fromClass(mm, xm) {
        return Cx.define(((xm, Qm) => new mm(xm, Qm)), xm)
      }
    }
    class Rx {
      constructor(mm) {
        this.spec = mm, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(mm) {
        if (this.value) {
          if (this.mustUpdate) {
            let mm = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(mm)
            } catch (xm) {
              if (jx(mm.state, xm, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Qm) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(mm, this.spec.arg)
        } catch (xm) {
          jx(mm.state, xm, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(mm) {
        var xm;
        if (null === (xm = this.value) || void 0 === xm ? void 0 : xm.destroy) try {
          this.value.destroy()
        } catch (Qm) {
          jx(mm.state, Qm, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Hx = am.s.define(),
      mQ = am.s.define(),
      xQ = am.s.define(),
      QQ = am.s.define(),
      aQ = am.s.define(),
      XQ = am.s.define(),
      OQ = am.s.define();

    function nQ(mm, xm) {
      let Qm = mm.state.facet(OQ);
      if (!Qm.length) return Qm;
      let Xm = Qm.map((xm => xm instanceof Function ? xm(mm) : xm)),
        Om = [];
      return am.C.spans(Xm, xm.from, xm.to, {
        point() {},
        span(mm, Qm, am, Xm) {
          let nm = mm - xm.from,
            gm = Qm - xm.from,
            Ym = Om;
          for (let Om = am.length - 1; Om >= 0; Om--, Xm--) {
            let mm, Qm = am[Om].spec.bidiIsolate;
            if (null == Qm && (Qm = dx(xm.text, nm, gm)), Xm > 0 && Ym.length && (mm = Ym[Ym.length - 1]).to == nm && mm.direction == Qm) mm.to = gm, Ym = mm.inner;
            else {
              let mm = {
                from: nm,
                to: gm,
                direction: Qm,
                inner: []
              };
              Ym.push(mm), Ym = mm.inner
            }
          }
        }
      }), Om
    }
    const gQ = am.s.define();

    function YQ(mm) {
      let xm = 0,
        Qm = 0,
        am = 0,
        Xm = 0;
      for (let Om of mm.state.facet(gQ)) {
        let nm = Om(mm);
        nm && (null != nm.left && (xm = Math.max(xm, nm.left)), null != nm.right && (Qm = Math.max(Qm, nm.right)), null != nm.top && (am = Math.max(am, nm.top)), null != nm.bottom && (Xm = Math.max(Xm, nm.bottom)))
      }
      return {
        left: xm,
        right: Qm,
        top: am,
        bottom: Xm
      }
    }
    const vQ = am.s.define();
    class cQ {
      constructor(mm, xm, Qm, am) {
        this.fromA = mm, this.toA = xm, this.fromB = Qm, this.toB = am
      }
      join(mm) {
        return new cQ(Math.min(this.fromA, mm.fromA), Math.max(this.toA, mm.toA), Math.min(this.fromB, mm.fromB), Math.max(this.toB, mm.toB))
      }
      addToSet(mm) {
        let xm = mm.length,
          Qm = this;
        for (; xm > 0; xm--) {
          let am = mm[xm - 1];
          if (!(am.fromA > Qm.toA)) {
            if (am.toA < Qm.fromA) break;
            Qm = Qm.join(am), mm.splice(xm - 1, 1)
          }
        }
        return mm.splice(xm, 0, Qm), mm
      }
      static extendWithRanges(mm, xm) {
        if (0 == xm.length) return mm;
        let Qm = [];
        for (let am = 0, Xm = 0, Om = 0;;) {
          let nm = am < mm.length ? mm[am].fromB : 1e9,
            gm = Xm < xm.length ? xm[Xm] : 1e9,
            Ym = Math.min(nm, gm);
          if (1e9 == Ym) break;
          let cm = Ym + Om,
            Km = Ym,
            ym = cm;
          for (;;)
            if (Xm < xm.length && xm[Xm] <= Km) {
              let Qm = xm[Xm + 1];
              Xm += 2, Km = Math.max(Km, Qm);
              for (let xm = am; xm < mm.length && mm[xm].fromB <= Km; xm++) Om = mm[xm].toA - mm[xm].toB;
              ym = Math.max(ym, Qm + Om)
            } else {
              if (!(am < mm.length && mm[am].fromB <= Km)) break;
              {
                let xm = mm[am++];
                Km = Math.max(Km, xm.toB), ym = Math.max(ym, xm.toA), Om = xm.toA - xm.toB
              }
            } Qm.push(new cQ(cm, ym, Ym, Km))
        }
        return Qm
      }
    }
    class KQ {
      constructor(mm, xm, Qm) {
        this.view = mm, this.state = xm, this.transactions = Qm, this.flags = 0, this.startState = mm.state, this.changes = am.ChangeSet.empty(this.startState.doc.length);
        for (let am of Qm) this.changes = this.changes.compose(am.changes);
        let Xm = [];
        this.changes.iterChangedRanges(((mm, xm, Qm, am) => Xm.push(new cQ(mm, xm, Qm, am)))), this.changedRanges = Xm
      }
      static create(mm, xm, Qm) {
        return new KQ(mm, xm, Qm)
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
        return this.transactions.some((mm => mm.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const yQ = [];
    class eQ {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = mm, this.length = xm, this.flags = Qm, this.parent = null, mm.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return yQ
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
      sync(mm) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let mm = this.domAttrs;
          mm && function(mm, xm) {
            for (let Qm = mm.attributes.length - 1; Qm >= 0; Qm--) {
              let am = mm.attributes[Qm].name;
              null == xm[am] && mm.removeAttribute(am)
            }
            for (let Qm in xm) {
              let am = xm[Qm];
              "style" == Qm ? mm.style.cssText = am : mm.getAttribute(Qm) != am && mm.setAttribute(Qm, am)
            }
          }(this.dom, mm)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(mm) {
        this.dom = mm, mm.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Qm of this.children) {
          if (Qm == mm) return xm;
          xm += Qm.length + Qm.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(mm) {
        return this.posBefore(mm) + mm.length
      }
      covers(mm) {
        return !0
      }
      coordsIn(mm, xm) {
        return null
      }
      domPosFor(mm, xm) {
        let Qm = Wm(this.dom),
          am = this.length ? mm > 0 : xm > 0;
        return new vx(this.parent.dom, Qm + (am ? 1 : 0), 0 == mm || mm == this.length)
      }
      markDirty(mm) {
        this.flags &= -3, mm && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let mm = this; mm; mm = mm.parent)
          if (mm instanceof VQ) return mm;
        return null
      }
      static get(mm) {
        return mm.cmTile
      }
    }
    class FQ extends eQ {
      constructor(mm) {
        super(mm, 0), this._children = []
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
      append(mm) {
        this.children.push(mm), mm.parent = this
      }
      sync(mm) {
        if (2 & this.flags) return;
        super.sync(mm);
        let xm, Qm = this.dom,
          am = null,
          Xm = (null === mm || void 0 === mm ? void 0 : mm.node) == Qm ? mm : null,
          Om = 0;
        for (let nm of this.children) {
          if (nm.sync(mm), Om += nm.length + nm.breakAfter, xm = am ? am.nextSibling : Qm.firstChild, Xm && xm != nm.dom && (Xm.written = !0), nm.dom.parentNode == Qm)
            for (; xm && xm != nm.dom;) xm = bQ(xm);
          else Qm.insertBefore(nm.dom, xm);
          am = nm.dom
        }
        for (xm = am ? am.nextSibling : Qm.firstChild, Xm && xm && (Xm.written = !0); xm;) xm = bQ(xm);
        this.length = Om
      }
    }

    function bQ(mm) {
      let xm = mm.nextSibling;
      return mm.parentNode.removeChild(mm), xm
    }
    class VQ extends FQ {
      constructor(mm, xm) {
        super(xm), this.view = mm
      }
      owns(mm) {
        for (; mm; mm = mm.parent)
          if (mm == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(mm) {
        for (;;) {
          if (!mm) return null;
          let xm = eQ.get(mm);
          if (xm && this.owns(xm)) return xm;
          mm = mm.parentNode
        }
      }
      blockTiles(mm) {
        for (let xm = [], Qm = this, am = 0, Xm = 0;;)
          if (am == Qm.children.length) {
            if (!xm.length) return;
            Qm = Qm.parent, Qm.breakAfter && Xm++, am = xm.pop()
          } else {
            let Om = Qm.children[am++];
            if (Om instanceof DQ) xm.push(am), Qm = Om, am = 0;
            else {
              let xm = Xm + Om.length,
                Qm = mm(Om, Xm);
              if (void 0 !== Qm) return Qm;
              Xm = xm + Om.breakAfter
            }
          }
      }
      resolveBlock(mm, xm) {
        let Qm, am, Xm = -1,
          Om = -1;
        if (this.blockTiles(((nm, gm) => {
            let Ym = gm + nm.length;
            if (mm >= gm && mm <= Ym) {
              if (nm.isWidget() && xm >= -1 && xm <= 1) {
                if (32 & nm.flags) return !0;
                16 & nm.flags && (Qm = void 0)
              }(gm < mm || mm == Ym && (xm < -1 ? nm.length : nm.covers(1))) && (!Qm || !nm.isWidget() && Qm.isWidget()) && (Qm = nm, Xm = mm - gm), (Ym > mm || mm == gm && (xm > 1 ? nm.length : nm.covers(-1))) && (!am || !nm.isWidget() && am.isWidget()) && (am = nm, Om = mm - gm)
            }
          })), !Qm && !am) throw new Error("No tile at position " + mm);
        return Qm && xm < 0 || !am ? {
          tile: Qm,
          offset: Xm
        } : {
          tile: am,
          offset: Om
        }
      }
    }
    class DQ extends FQ {
      constructor(mm, xm) {
        super(mm), this.wrapper = xm
      }
      isBlock() {
        return !0
      }
      covers(mm) {
        return !!this.children.length && (mm < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (mm, xm) {
        let Qm = new DQ(xm || document.createElement(mm.tagName), mm);
        return xm || (Qm.flags |= 4), Qm
      }
    }
    class uQ extends FQ {
      constructor(mm, xm) {
        super(mm), this.attrs = xm
      }
      isLine() {
        return !0
      }
      static start(mm, xm, Qm) {
        let am = new uQ(xm || document.createElement("div"), mm);
        return xm && Qm || (am.flags |= 4), am
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(mm, xm, Qm) {
        let am = null,
          Xm = -1,
          Om = null,
          nm = -1;
        ! function mm(gm, Ym) {
          for (let cm = 0, Km = 0; cm < gm.children.length && Km <= Ym; cm++) {
            let ym = gm.children[cm],
              em = Km + ym.length;
            em >= Ym && (ym.isComposite() ? mm(ym, Ym - Km) : (!Om || Om.isHidden && (xm > 0 || Qm && PQ(Om, ym))) && (em > Ym || 32 & ym.flags) ? (Om = ym, nm = Ym - Km) : (Km < Ym || 16 & ym.flags && !ym.isHidden) && (am = ym, Xm = Ym - Km)), Km = em
          }
        }(this, mm);
        let gm = (xm < 0 ? am : Om) || am || Om;
        return gm ? {
          tile: gm,
          offset: gm == am ? Xm : nm
        } : null
      }
      coordsIn(mm, xm) {
        let Qm = this.resolveInline(mm, xm, !0);
        return Qm ? Qm.tile.coordsIn(Math.max(0, Qm.offset), xm) : function(mm) {
          let xm = mm.dom.lastChild;
          if (!xm) return mm.dom.getBoundingClientRect();
          let Qm = Mm(xm);
          return Qm[Qm.length - 1] || null
        }(this)
      }
      domIn(mm, xm) {
        let Qm = this.resolveInline(mm, xm);
        if (Qm) {
          let {
            tile: mm,
            offset: am
          } = Qm;
          if (this.dom.contains(mm.dom)) return mm.isText() ? new vx(mm.dom, Math.min(mm.dom.nodeValue.length, am)) : mm.domPosFor(am, 16 & mm.flags ? 1 : 32 & mm.flags ? -1 : xm);
          let Xm = Qm.tile.parent,
            Om = !1;
          for (let xm of Xm.children) {
            if (Om) return new vx(xm.dom, 0);
            xm == Qm.tile && (Om = !0)
          }
        }
        return new vx(this.dom, 0)
      }
    }

    function PQ(mm, xm) {
      let Qm = mm.coordsIn(0, 1),
        am = xm.coordsIn(0, 1);
      return Qm && am && am.top < Qm.bottom
    }
    class tQ extends FQ {
      constructor(mm, xm) {
        super(mm), this.mark = xm
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (mm, xm) {
        let Qm = new tQ(xm || document.createElement(mm.tagName), mm);
        return xm || (Qm.flags |= 4), Qm
      }
    }
    class JQ extends eQ {
      constructor(mm, xm) {
        super(mm, xm.length), this.text = xm
      }
      sync(mm) {
        2 & this.flags || (super.sync(mm), this.dom.nodeValue != this.text && (mm && mm.node == this.dom && (mm.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(mm, xm) {
        let Qm = this.dom.nodeValue.length;
        mm > Qm && (mm = Qm);
        let am = mm,
          Xm = mm,
          Om = 0;
        0 == mm && xm < 0 || mm == Qm && xm >= 0 ? km.chrome || km.gecko || (mm ? (am--, Om = 1) : Xm < Qm && (Xm++, Om = -1)) : xm < 0 ? am-- : Xm < Qm && Xm++;
        let nm = Xx(this.dom, am, Xm).getClientRects();
        if (!nm.length) return null;
        let gm = nm[(Om ? Om < 0 : xm >= 0) ? 0 : nm.length - 1];
        return km.safari && !Om && 0 == gm.width && (gm = Array.prototype.find.call(nm, (mm => mm.width)) || gm), Om ? Lm(gm, Om < 0) : gm || null
      }
      static of (mm, xm) {
        let Qm = new JQ(xm || document.createTextNode(mm), mm);
        return xm || (Qm.flags |= 2), Qm
      }
    }
    class AQ extends eQ {
      constructor(mm, xm, Qm, am) {
        super(mm, xm, am), this.widget = Qm
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(mm) {
        return !(48 & this.flags) && (this.flags & (mm < 0 ? 64 : 128)) > 0
      }
      coordsIn(mm, xm) {
        return this.coordsInWidget(mm, xm, !1)
      }
      coordsInWidget(mm, xm, Qm) {
        let am = this.widget.coordsAt(this.dom, mm, xm);
        if (am) return am;
        if (Qm) return Lm(this.dom.getBoundingClientRect(), this.length ? 0 == mm : xm <= 0);
        {
          let xm = this.dom.getClientRects(),
            Qm = null;
          if (!xm.length) return null;
          let am = !!(16 & this.flags) || !(32 & this.flags) && mm > 0;
          for (let Xm = am ? xm.length - 1 : 0; Qm = xm[Xm], !(mm > 0 ? 0 == Xm : Xm == xm.length - 1 || Qm.top < Qm.bottom); Xm += am ? -1 : 1);
          return Lm(Qm, !am)
        }
      }
      get overrideDOMText() {
        if (!this.length) return am.L.empty;
        let {
          root: mm
        } = this;
        if (!mm) return am.L.empty;
        let xm = this.posAtStart;
        return mm.view.state.doc.slice(xm, xm + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (mm, xm, Qm, am, Xm) {
        return Xm || (Xm = mm.toDOM(xm), mm.editable || (Xm.contentEditable = "false")), new AQ(Xm, Qm, mm, am)
      }
    }
    class ZQ extends eQ {
      constructor(mm) {
        let xm = document.createElement("img");
        xm.className = "cm-widgetBuffer", xm.setAttribute("aria-hidden", "true"), super(xm, 0, mm)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return am.L.empty
      }
      coordsIn(mm) {
        return this.dom.getBoundingClientRect()
      }
    }
    class kQ {
      constructor(mm) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = mm
      }
      advance(mm, xm, Qm) {
        let {
          tile: am,
          index: Xm,
          beforeBreak: Om,
          parents: nm
        } = this;
        for (; mm || xm > 0;)
          if (am.isComposite())
            if (Om) {
              if (!mm) break;
              Qm && Qm.break(), mm--, Om = !1
            } else if (Xm == am.children.length) {
          if (!mm && !nm.length) break;
          Qm && Qm.leave(am), Om = !!am.breakAfter, ({
            tile: am,
            index: Xm
          } = nm.pop()), Xm++
        } else {
          let gm = am.children[Xm],
            Ym = gm.breakAfter;
          !(xm > 0 ? gm.length <= mm : gm.length < mm) || Qm && !1 === Qm.skip(gm, 0, gm.length) && gm.isComposite ? (nm.push({
            tile: am,
            index: Xm
          }), am = gm, Xm = 0, Qm && gm.isComposite() && Qm.enter(gm)) : (Om = !!Ym, Xm++, mm -= gm.length)
        } else if (Xm == am.length) Om = !!am.breakAfter, ({
          tile: am,
          index: Xm
        } = nm.pop()), Xm++;
        else {
          if (!mm) break;
          {
            let xm = Math.min(mm, am.length - Xm);
            Qm && Qm.skip(am, Xm, Xm + xm), mm -= xm, Xm += xm
          }
        }
        return this.tile = am, this.index = Xm, this.beforeBreak = Om, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class oQ {
      constructor(mm, xm, Qm, am) {
        this.from = mm, this.to = xm, this.wrapper = Qm, this.rank = am
      }
    }
    class SQ {
      constructor(mm, xm, Qm) {
        this.cache = mm, this.root = xm, this.blockWrappers = Qm, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(mm, xm, Qm, am) {
        var Xm;
        this.flushBuffer();
        let Om = this.ensureMarks(xm, Qm),
          nm = Om.lastChild;
        if (nm && nm.isText() && !(8 & nm.flags) && nm.length + mm.length < 512) {
          this.cache.reused.set(nm, 2), (Om.children[Om.children.length - 1] = new JQ(nm.dom, nm.text + mm)).parent = Om
        } else Om.append(am || JQ.of(mm, null === (Xm = this.cache.find(JQ)) || void 0 === Xm ? void 0 : Xm.dom));
        this.pos += mm.length, this.afterWidget = null
      }
      addComposition(mm, xm) {
        let Qm = this.curLine;
        Qm.dom != xm.line.dom && (Qm.setDOM(this.cache.reused.has(xm.line) ? hQ(xm.line.dom) : xm.line.dom), this.cache.reused.set(xm.line, 2));
        let am = Qm;
        for (let nm = xm.marks.length - 1; nm >= 0; nm--) {
          let mm = xm.marks[nm],
            Qm = am.lastChild;
          if (Qm instanceof tQ && Qm.mark.eq(mm.mark)) Qm.dom != mm.dom && Qm.setDOM(hQ(mm.dom)), am = Qm;
          else {
            if (this.cache.reused.get(mm)) {
              let xm = eQ.get(mm.dom);
              xm && xm.setDOM(hQ(mm.dom))
            }
            let xm = tQ.of(mm.mark, mm.dom);
            am.append(xm), am = xm
          }
          this.cache.reused.set(mm, 2)
        }
        let Xm = eQ.get(mm.text);
        Xm && this.cache.reused.set(Xm, 2);
        let Om = new JQ(mm.text, mm.text.nodeValue);
        Om.flags |= 8, am.append(Om)
      }
      addInlineWidget(mm, xm, Qm) {
        let am = this.afterWidget && 48 & mm.flags && (48 & this.afterWidget.flags) == (48 & mm.flags);
        am || this.flushBuffer();
        let Xm = this.ensureMarks(xm, Qm);
        am || 16 & mm.flags || Xm.append(this.getBuffer(1)), Xm.append(mm), this.pos += mm.length, this.afterWidget = mm
      }
      addMark(mm, xm, Qm) {
        this.flushBuffer(), this.ensureMarks(xm, Qm).append(mm), this.pos += mm.length, this.afterWidget = null
      }
      addBlockWidget(mm) {
        this.getBlockPos().append(mm), this.pos += mm.length, this.lastBlock = mm, this.endLine()
      }
      continueWidget(mm) {
        (this.afterWidget || this.lastBlock).length += mm, this.pos += mm
      }
      addLineStart(mm, xm) {
        var Qm;
        mm || (mm = fQ);
        let am = uQ.start(mm, xm || (null === (Qm = this.cache.find(uQ)) || void 0 === Qm ? void 0 : Qm.dom), !!xm);
        this.getBlockPos().append(this.lastBlock = this.curLine = am)
      }
      addLine(mm) {
        this.getBlockPos().append(mm), this.pos += mm.length, this.lastBlock = mm, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(mm) {
        this.blockPosCovered() || this.addLineStart(mm)
      }
      ensureLine(mm) {
        this.curLine || this.addLineStart(mm)
      }
      ensureMarks(mm, xm) {
        var Qm;
        let am = this.curLine;
        for (let Xm = mm.length - 1; Xm >= 0; Xm--) {
          let Om, nm = mm[Xm];
          if (xm > 0 && (Om = am.lastChild) && Om instanceof tQ && Om.mark.eq(nm)) am = Om, xm--;
          else {
            let mm = tQ.of(nm, null === (Qm = this.cache.find(tQ, (mm => mm.mark.eq(nm)))) || void 0 === Qm ? void 0 : Qm.dom);
            am.append(mm), am = mm, xm = 0
          }
        }
        return am
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let mm = this.curLine.lastChild;
          mm && GQ(this.curLine, !1) && ("BR" == mm.dom.nodeName || !mm.isWidget() || km.ios && GQ(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(NQ, 0, 32) || new AQ(NQ.toDOM(), 0, NQ, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let mm = this.wrappers.length - 1; mm >= 0; mm--) this.wrappers[mm].to < this.pos && this.wrappers.splice(mm, 1);
        for (let mm = this.blockWrappers; mm.value && mm.from <= this.pos; mm.next())
          if (mm.to >= this.pos) {
            let xm = new oQ(mm.from, mm.to, mm.value, mm.rank),
              Qm = this.wrappers.length;
            for (; Qm > 0 && (this.wrappers[Qm - 1].rank - xm.rank || this.wrappers[Qm - 1].to - xm.to) < 0;) Qm--;
            this.wrappers.splice(Qm, 0, xm)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var mm;
        this.updateBlockWrappers();
        let xm = this.root;
        for (let Qm of this.wrappers) {
          let am = xm.lastChild;
          if (Qm.from < this.pos && am instanceof DQ && am.wrapper.eq(Qm.wrapper)) xm = am;
          else {
            let am = DQ.of(Qm.wrapper, null === (mm = this.cache.find(DQ, (mm => mm.wrapper.eq(Qm.wrapper)))) || void 0 === mm ? void 0 : mm.dom);
            xm.append(am), xm = am
          }
        }
        return xm
      }
      blockPosCovered() {
        let mm = this.lastBlock;
        return null != mm && !mm.breakAfter && (!mm.isWidget() || (160 & mm.flags) > 0)
      }
      getBuffer(mm) {
        let xm = 2 | (mm < 0 ? 16 : 32),
          Qm = this.cache.find(ZQ, void 0, 1);
        return Qm && (Qm.flags = xm), Qm || new ZQ(xm)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class TQ {
      constructor(mm) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = mm.iter()
      }
      skip(mm) {
        this.textOff + mm <= this.text.length ? this.textOff += mm : (this.skipCount += mm - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(mm) {
        if (this.textOff == this.text.length) {
          let {
            value: xm,
            lineBreak: Qm,
            done: am
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, am) throw new Error("Ran out of text content when drawing inline views");
          this.text = xm;
          let Xm = this.textOff = Math.min(mm, xm.length);
          return Qm ? null : xm.slice(0, Xm)
        }
        let xm = Math.min(this.text.length, this.textOff + mm),
          Qm = this.text.slice(this.textOff, xm);
        return this.textOff = xm, Qm
      }
    }
    const rQ = [AQ, uQ, JQ, tQ, ZQ, DQ, VQ];
    for (let fn = 0; fn < rQ.length; fn++) rQ[fn].bucket = fn;
    class dQ {
      constructor(mm) {
        this.view = mm, this.buckets = rQ.map((() => [])), this.index = rQ.map((() => 0)), this.reused = new Map
      }
      add(mm) {
        let xm = mm.constructor.bucket,
          Qm = this.buckets[xm];
        Qm.length < 6 ? Qm.push(mm) : Qm[this.index[xm] = (this.index[xm] + 1) % 6] = mm
      }
      find(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          am = mm.bucket,
          Xm = this.buckets[am],
          Om = this.index[am];
        for (let nm = Xm.length - 1; nm >= 0; nm--) {
          let mm = (nm + Om) % Xm.length,
            gm = Xm[mm];
          if ((!xm || xm(gm)) && !this.reused.has(gm)) return Xm.splice(mm, 1), mm < Om && this.index[am]--, this.reused.set(gm, Qm), gm
        }
        return null
      }
      findWidget(mm, xm, Qm) {
        let am = this.buckets[0];
        if (am.length)
          for (let Xm = 0, Om = 0;; Xm++) {
            if (Xm == am.length) {
              if (Om) return null;
              Om = 1, Xm = 0
            }
            let nm = am[Xm];
            if (!this.reused.has(nm) && (0 == Om ? nm.widget.compare(mm) : nm.widget.constructor == mm.constructor && mm.updateDOM(nm.dom, this.view, nm.widget))) return am.splice(Xm, 1), Xm < this.index[0] && this.index[0]--, nm.widget == mm && nm.length == xm && (497 & nm.flags) == Qm ? (this.reused.set(nm, 1), nm) : (this.reused.set(nm, 2), new AQ(nm.dom, xm, mm, -498 & nm.flags | Qm))
          }
      }
      reuse(mm) {
        return this.reused.set(mm, 1), mm
      }
      maybeReuse(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(mm)) return this.reused.set(mm, xm), mm.dom
      }
      clear() {
        for (let mm = 0; mm < this.buckets.length; mm++) this.buckets[mm].length = this.index[mm] = 0
      }
    }
    class sQ {
      constructor(mm, xm, Qm, Xm, Om) {
        this.view = mm, this.hx = Xm, this.disallowBlockEffectsFor = Om, this.openWidget = !1, this.openMarks = 0, this.cache = new dQ(mm), this.text = new TQ(mm.state.doc), this.builder = new SQ(this.cache, new VQ(mm, mm.contentDOM), am.C.iter(Qm)), this.cache.reused.set(xm, 2), this.old = new kQ(xm), this.reuseWalker = {
          skip: (mm, xm, Qm) => {
            if (this.cache.add(mm), mm.isComposite()) return !1
          },
          enter: mm => this.cache.add(mm),
          leave: () => {},
          break: () => {}
        }
      }
      run(mm, xm) {
        let Qm = xm && this.getCompositionContext(xm.text);
        for (let am = 0, Xm = 0, Om = 0;;) {
          let nm = Om < mm.length ? mm[Om++] : null,
            gm = nm ? nm.fromA : this.old.root.length;
          if (gm > am) {
            let mm = gm - am;
            this.preserve(mm, !Om, !nm), am = gm, Xm += mm
          }
          if (!nm) break;
          xm && nm.fromA <= xm.range.fromA && nm.toA >= xm.range.toA ? (this.forward(nm.fromA, xm.range.fromA, xm.range.fromA < xm.range.toA ? 1 : -1), this.emit(Xm, xm.range.fromB), this.cache.clear(), this.builder.addComposition(xm, Qm), this.text.skip(xm.range.toB - xm.range.fromB), this.forward(xm.range.fromA, nm.toA), this.emit(xm.range.toB, nm.toB)) : (this.forward(nm.fromA, nm.toA), this.emit(Xm, nm.toB)), Xm = nm.toB, am = nm.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(mm, xm, Qm) {
        let am = function(mm) {
            let xm = [];
            for (let Qm = mm.parents.length; Qm > 1; Qm--) {
              let am = Qm == mm.parents.length ? mm.tile : mm.parents[Qm].tile;
              am instanceof tQ && xm.push(am.mark)
            }
            return xm
          }(this.old),
          Xm = this.openMarks;
        this.old.advance(mm, Qm ? 1 : -1, {
          skip: (mm, xm, Qm) => {
            if (mm.isWidget())
              if (this.openWidget) this.builder.continueWidget(Qm - xm);
              else {
                let Om = Qm > 0 || xm < mm.length ? AQ.of(mm.widget, this.view, Qm - xm, 496 & mm.flags, this.cache.maybeReuse(mm)) : this.cache.reuse(mm);
                256 & Om.flags ? (Om.flags &= -2, this.builder.addBlockWidget(Om)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Om, am, Xm), Xm = am.length)
              }
            else if (mm.isText()) this.builder.ensureLine(null), xm || Qm != mm.length || this.cache.reused.has(mm) ? (this.cache.add(mm), this.builder.addText(mm.text.slice(xm, Qm), am, Xm)) : this.builder.addText(mm.text, am, Xm, this.cache.reuse(mm)), Xm = am.length;
            else if (mm.isLine()) mm.flags &= -2, this.cache.reused.set(mm, 1), this.builder.addLine(mm);
            else if (mm instanceof ZQ) this.cache.add(mm);
            else {
              if (!(mm instanceof tQ)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(mm, am, Xm), this.cache.reused.set(mm, 1), Xm = am.length
            }
            this.openWidget = !1
          },
          enter: mm => {
            mm.isLine() ? this.builder.addLineStart(mm.attrs, this.cache.maybeReuse(mm)) : (this.cache.add(mm), mm instanceof tQ && am.unshift(mm.mark)), this.openWidget = !1
          },
          leave: mm => {
            mm.isLine() ? am.length && (am.length = Xm = 0) : mm instanceof tQ && (am.shift(), Xm = Math.min(Xm, am.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(mm)
      }
      emit(mm, xm) {
        let Qm = null,
          Xm = this.builder,
          Om = 0,
          nm = am.C.spans(this.hx, mm, xm, {
            point: (mm, xm, am, nm, gm, Ym) => {
              if (am instanceof Nm) {
                if (this.disallowBlockEffectsFor[Ym]) {
                  if (am.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (xm > this.view.state.doc.lineAt(mm).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Om = nm.length, gm > nm.length) Xm.continueWidget(xm - mm);
                else {
                  let Om = am.widget || (am.block ? UQ.block : UQ.inline),
                    Ym = function(mm) {
                      let xm = mm.isReplace ? (mm.startSide < 0 ? 64 : 0) | (mm.endSide > 0 ? 128 : 0) : mm.startSide > 0 ? 32 : 16;
                      mm.block && (xm |= 256);
                      return xm
                    }(am),
                    cm = this.cache.findWidget(Om, xm - mm, Ym) || AQ.of(Om, this.view, xm - mm, Ym);
                  am.block ? (am.startSide > 0 && Xm.addLineStartIfNotCovered(Qm), Xm.addBlockWidget(cm)) : (Xm.ensureLine(Qm), Xm.addInlineWidget(cm, nm, gm))
                }
                Qm = null
              } else Qm = function(mm, xm) {
                let Qm = xm.spec.attributes,
                  am = xm.spec.class;
                if (!Qm && !am) return mm;
                mm || (mm = {
                  class: "cm-line"
                });
                Qm && om(Qm, mm);
                am && (mm.class += " " + am);
                return mm
              }(Qm, am);
              xm > mm && this.text.skip(xm - mm)
            },
            span: (mm, xm, am, Om) => {
              for (let nm = mm; nm < xm;) {
                let gm = this.text.next(Math.min(512, xm - nm));
                null == gm ? (Xm.addLineStartIfNotCovered(Qm), Xm.addBreak(), nm++) : (Xm.ensureLine(Qm), Xm.addText(gm, am, nm == mm ? Om : am.length), nm += gm.length), Qm = null
              }
            }
          });
        Xm.addLineStartIfNotCovered(Qm), this.openWidget = nm > Om, this.openMarks = nm
      }
      forward(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        xm - mm <= 10 ? this.old.advance(xm - mm, Qm, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(xm - mm - 10, -1), this.old.advance(5, Qm, this.reuseWalker))
      }
      getCompositionContext(mm) {
        let xm = [],
          Qm = null;
        for (let am = mm.parentNode;; am = am.parentNode) {
          let mm = eQ.get(am);
          if (am == this.view.contentDOM) break;
          mm instanceof tQ ? xm.push(mm) : (null === mm || void 0 === mm ? void 0 : mm.isLine()) ? Qm = mm : mm instanceof DQ || ("DIV" != am.nodeName || Qm || am == this.view.contentDOM ? Qm || xm.push(tQ.of(new hm({
            tagName: am.nodeName.toLowerCase(),
            attributes: dm(am)
          }), am)) : Qm = new uQ(am, fQ))
        }
        return {
          line: Qm,
          marks: xm
        }
      }
    }

    function GQ(mm, xm) {
      let Qm = mm => {
        for (let am of mm.children)
          if ((xm ? am.isText() : am.length) || Qm(am)) return !0;
        return !1
      };
      return Qm(mm)
    }
    const fQ = {
      class: "cm-line"
    };

    function hQ(mm) {
      let xm = eQ.get(mm);
      return xm && xm.setDOM(mm.cloneNode()), mm
    }
    class UQ extends sm {
      constructor(mm) {
        super(), this.tag = mm
      }
      eq(mm) {
        return mm.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(mm) {
        return mm.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    UQ.inline = new UQ("span"), UQ.block = new UQ("div");
    const NQ = new class extends sm {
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
    class wQ {
      constructor(mm) {
        this.view = mm, this.hx = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = fm.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new VQ(mm, mm.contentDOM), this.updateInner([new cQ(0, 0, 0, mm.state.doc.length)], null)
      }
      update(mm) {
        var xm;
        let Qm = mm.changedRanges;
        this.minWidth > 0 && Qm.length && (Qm.every((mm => {
          let {
            fromA: xm,
            toA: Qm
          } = mm;
          return Qm < this.minWidthFrom || xm > this.minWidthTo
        })) ? (this.minWidthFrom = mm.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = mm.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(mm);
        let Xm = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (xm = this.domChanged) || void 0 === xm ? void 0 : xm.newSel) ? Xm = this.domChanged.newSel.head : function(mm, xm) {
          let Qm = !1;
          xm && mm.iterChangedRanges(((mm, am) => {
            mm < xm.to && am > xm.from && (Qm = !0)
          }));
          return Qm
        }(mm.changes, this.hasComposition) || mm.selectionSet || (Xm = mm.state.selection.main.head));
        let Om = Xm > -1 ? function(mm, xm, Qm) {
          let am = EQ(mm, Qm);
          if (!am) return null;
          let {
            node: Xm,
            from: Om,
            to: nm
          } = am, gm = Xm.nodeValue;
          if (/[\n\r]/.test(gm)) return null;
          if (mm.state.doc.sliceString(am.from, am.to) != gm) return null;
          let Ym = xm.invertedDesc;
          return {
            range: new cQ(Ym.mapPos(Om), Ym.mapPos(nm), Om, nm),
            text: Xm
          }
        }(this.view, mm.changes, Xm) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: xm,
            to: am
          } = this.hasComposition;
          Qm = new cQ(xm, am, mm.changes.mapPos(xm, -1), mm.changes.mapPos(am, 1)).addToSet(Qm.slice())
        }
        this.hasComposition = Om ? {
          from: Om.range.fromB,
          to: Om.range.toB
        } : null, (km.ie || km.chrome) && !Om && mm && mm.state.doc.lines != mm.startState.doc.lines && (this.forceSelection = !0);
        let nm = this.hx,
          gm = this.blockWrappers;
        this.updateDeco();
        let Ym = function(mm, xm, Qm) {
          let Xm = new BQ;
          return am.C.compare(mm, xm, Qm, Xm), Xm.changes
        }(nm, this.hx, mm.changes);
        Ym.length && (Qm = cQ.extendWithRanges(Qm, Ym));
        let cm = function(mm, xm, Qm) {
          let Xm = new pQ;
          return am.C.compare(mm, xm, Qm, Xm), Xm.changes
        }(gm, this.blockWrappers, mm.changes);
        return cm.length && (Qm = cQ.extendWithRanges(Qm, cm)), Om && !Qm.some((mm => mm.fromA <= Om.range.fromA && mm.toA >= Om.range.toA)) && (Qm = Om.range.addToSet(Qm.slice())), !(2 & this.tile.flags && 0 == Qm.length) && (this.updateInner(Qm, Om), mm.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(mm, xm) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Qm
        } = this.view;
        Qm.ignore((() => {
          if (xm || mm.length) {
            let Qm = this.tile,
              am = new sQ(this.view, Qm, this.blockWrappers, this.hx, this.dynamicDecorationMap);
            xm && eQ.get(xm.text) && am.cache.reused.set(eQ.get(xm.text), 2), this.tile = am.run(mm, xm), IQ(Qm, am.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let am = km.chrome || km.ios ? {
            node: Qm.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(am), !am || !am.written && Qm.selectionRange.focusNode == am.node && this.tile.dom.contains(am.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let am = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Xm of this.tile.children) Xm.isWidget() && Xm.widget instanceof lQ && am.push(Xm.dom);
        Qm.updateGaps(am)
      }
      updateEditContextFormatting(mm) {
        this.editContextFormatting = this.editContextFormatting.map(mm.changes);
        for (let xm of mm.transactions)
          for (let mm of xm.effects) mm.is(Wx) && (this.editContextFormatting = mm.value)
      }
      updateSelection() {
        let mm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: xm
        } = this.tile, Qm = this.view.root.activeElement, am = Qm == xm, Xm = !am && !(this.view.state.facet(qx) || xm.tabIndex > -1) && lm(xm, this.view.observer.selectionRange) && !(Qm && xm.contains(Qm));
        if (!(am || mm || Xm)) return;
        let Om = this.forceSelection;
        this.forceSelection = !1;
        let nm, gm, Ym = this.view.state.selection.main;
        if (Ym.empty ? gm = nm = this.inlineDOMNearPos(Ym.anchor, Ym.assoc || 1) : (gm = this.inlineDOMNearPos(Ym.head, Ym.head == Ym.from ? 1 : -1), nm = this.inlineDOMNearPos(Ym.anchor, Ym.anchor == Ym.from ? 1 : -1)), km.gecko && Ym.empty && !this.hasComposition && (1 == (cm = nm).node.nodeType && cm.node.firstChild && (0 == cm.offset || "false" == cm.node.childNodes[cm.offset - 1].contentEditable) && (cm.offset == cm.node.childNodes.length || "false" == cm.node.childNodes[cm.offset].contentEditable))) {
          let mm = document.createTextNode("");
          this.view.observer.ignore((() => nm.node.insertBefore(mm, nm.node.childNodes[nm.offset] || null))), nm = gm = new vx(mm, 0), Om = !0
        }
        var cm;
        let Km = this.view.observer.selectionRange;
        !Om && Km.focusNode && (im(nm.node, nm.offset, Km.anchorNode, Km.anchorOffset) && im(gm.node, gm.offset, Km.focusNode, Km.focusOffset) || this.suppressWidgetCursorChange(Km, Ym)) || (this.view.observer.ignore((() => {
          km.android && km.chrome && xm.contains(Km.focusNode) && function(mm, xm) {
            for (let Qm = mm; Qm && Qm != xm; Qm = Qm.assignedSlot || Qm.parentNode)
              if (1 == Qm.nodeType && "false" == Qm.contentEditable) return !0;
            return !1
          }(Km.focusNode, xm) && (xm.blur(), xm.focus({
            preventScroll: !0
          }));
          let mm = Bm(this.view.root);
          if (mm)
            if (Ym.empty) {
              if (km.gecko) {
                let mm = (am = nm.node, Om = nm.offset, 1 != am.nodeType ? 0 : (Om && "false" == am.childNodes[Om - 1].contentEditable ? 1 : 0) | (Om < am.childNodes.length && "false" == am.childNodes[Om].contentEditable ? 2 : 0));
                if (mm && 3 != mm) {
                  let xm = (1 == mm ? gx : Yx)(nm.node, nm.offset);
                  xm && (nm = new vx(xm.node, xm.offset))
                }
              }
              mm.collapse(nm.node, nm.offset), null != Ym.bidiLevel && void 0 !== mm.caretBidiLevel && (mm.caretBidiLevel = Ym.bidiLevel)
            } else if (mm.extend) {
            mm.collapse(nm.node, nm.offset);
            try {
              mm.extend(gm.node, gm.offset)
            } catch (cm) {}
          } else {
            let xm = document.createRange();
            Ym.anchor > Ym.head && ([nm, gm] = [gm, nm]), xm.setEnd(gm.node, gm.offset), xm.setStart(nm.node, nm.offset), mm.removeAllRanges(), mm.addRange(xm)
          } else;
          var am, Om;
          Xm && this.view.root.activeElement == xm && (xm.blur(), Qm && Qm.focus())
        })), this.view.observer.setSelectionRange(nm, gm)), this.impreciseAnchor = nm.precise ? null : new vx(Km.anchorNode, Km.anchorOffset), this.impreciseHead = gm.precise ? null : new vx(Km.focusNode, Km.focusOffset)
      }
      suppressWidgetCursorChange(mm, xm) {
        return this.hasComposition && xm.empty && im(mm.focusNode, mm.focusOffset, mm.anchorNode, mm.anchorOffset) && this.posFromDOM(mm.focusNode, mm.focusOffset) == xm.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: mm
        } = this, xm = mm.state.selection.main, Qm = Bm(mm.root), {
          anchorNode: am,
          anchorOffset: Xm
        } = mm.observer.selectionRange;
        if (!Qm || !xm.empty || !xm.assoc || !Qm.modify) return;
        let Om = this.lineAt(xm.head, xm.assoc);
        if (!Om) return;
        let nm = Om.posAtStart;
        if (xm.head == nm || xm.head == nm + Om.length) return;
        let gm = this.coordsAt(xm.head, -1),
          Ym = this.coordsAt(xm.head, 1);
        if (!gm || !Ym || gm.bottom > Ym.top) return;
        let cm = this.domAtPos(xm.head + xm.assoc, xm.assoc);
        Qm.collapse(cm.node, cm.offset), Qm.modify("move", xm.assoc < 0 ? "forward" : "backward", "lineboundary"), mm.observer.readSelectionRange();
        let Km = mm.observer.selectionRange;
        mm.docView.posFromDOM(Km.anchorNode, Km.anchorOffset) != xm.from && Qm.collapse(am, Xm)
      }
      posFromDOM(mm, xm) {
        let Qm = this.tile.nearest(mm);
        if (!Qm) return 2 & this.tile.dom.compareDocumentPosition(mm) ? 0 : this.view.state.doc.length;
        let am = Qm.posAtStart;
        if (!Qm.isComposite()) return Qm.isText() ? mm == Qm.dom ? am + xm : am + (xm ? Qm.length : 0) : am;
        {
          let Xm;
          if (mm == Qm.dom) Xm = Qm.dom.childNodes[xm];
          else {
            let am = 0 == zm(mm) ? 0 : 0 == xm ? -1 : 1;
            for (;;) {
              let xm = mm.parentNode;
              if (xm == Qm.dom) break;
              0 == am && xm.firstChild != xm.lastChild && (am = mm == xm.firstChild ? -1 : 1), mm = xm
            }
            Xm = am < 0 ? mm : mm.nextSibling
          }
          if (Xm == Qm.dom.firstChild) return am;
          for (; Xm && !eQ.get(Xm);) Xm = Xm.nextSibling;
          if (!Xm) return am + Qm.length;
          for (let mm = 0, xm = am;; mm++) {
            let am = Qm.children[mm];
            if (am.dom == Xm) return xm;
            xm += am.length + am.breakAfter
          }
        }
      }
      domAtPos(mm, xm) {
        let {
          tile: Qm,
          offset: am
        } = this.tile.resolveBlock(mm, xm);
        return Qm.isWidget() ? Qm.domPosFor(mm, xm) : Qm.domIn(am, xm)
      }
      inlineDOMNearPos(mm, xm) {
        let Qm, am, Xm = -1,
          Om = !1,
          nm = -1,
          gm = !1;
        return this.tile.blockTiles(((xm, Ym) => {
          if (xm.isWidget()) {
            if (32 & xm.flags && Ym >= mm) return !0;
            16 & xm.flags && (Om = !0)
          } else {
            let cm = Ym + xm.length;
            if (Ym <= mm && (Qm = xm, Xm = mm - Ym, Om = cm < mm), cm >= mm && !am && (am = xm, nm = mm - Ym, gm = Ym > mm), Ym > mm && am) return !0
          }
        })), Qm || am ? (Om && am ? Qm = null : gm && Qm && (am = null), Qm && xm < 0 || !am ? Qm.domIn(Xm, xm) : am.domIn(nm, xm)) : this.domAtPos(mm, xm)
      }
      coordsAt(mm, xm) {
        let {
          tile: Qm,
          offset: am
        } = this.tile.resolveBlock(mm, xm);
        return Qm.isWidget() ? Qm.widget instanceof lQ ? null : Qm.coordsInWidget(am, xm, !0) : Qm.coordsIn(am, xm)
      }
      lineAt(mm, xm) {
        let {
          tile: Qm
        } = this.tile.resolveBlock(mm, xm);
        return Qm.isLine() ? Qm : null
      }
      coordsForChar(mm) {
        let {
          tile: xm,
          offset: Qm
        } = this.tile.resolveBlock(mm, 1);
        if (!xm.isLine()) return null;
        return function mm(xm, Qm) {
          if (xm.isComposite())
            for (let am of xm.children) {
              if (am.length >= Qm) {
                let xm = mm(am, Qm);
                if (xm) return xm
              }
              if ((Qm -= am.length) < 0) break
            } else if (xm.isText() && Qm < xm.length) {
              let mm = (0, am.bb)(xm.text, Qm);
              if (mm == Qm) return null;
              let Xm = Xx(xm.dom, Qm, mm).getClientRects();
              for (let xm = 0; xm < Xm.length; xm++) {
                let mm = Xm[xm];
                if (xm == Xm.length - 1 || mm.top < mm.bottom && mm.left < mm.right) return mm
              }
            } return null
        }(xm, Qm)
      }
      measureVisibleLineHeights(mm) {
        let xm = [],
          {
            from: Qm,
            to: am
          } = mm,
          Xm = this.view.contentDOM.clientWidth,
          Om = Xm > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          nm = -1,
          gm = this.view.textDirection == cx.LTR,
          Ym = 0,
          cm = (mm, Km, ym) => {
            for (let em = 0; em < mm.children.length && !(Km > am); em++) {
              let am = mm.children[em],
                Fm = Km + am.length,
                bm = am.dom.getBoundingClientRect(),
                {
                  height: Vm
                } = bm;
              if (ym && !em && (Ym += bm.top - ym.top), am instanceof DQ) Fm > Qm && cm(am, Km, bm);
              else if (Km >= Qm && (Ym > 0 && xm.push(-Ym), xm.push(Vm + Ym), Ym = 0, Om)) {
                let mm = am.dom.lastChild,
                  xm = mm ? Mm(mm) : [];
                if (xm.length) {
                  let mm = xm[xm.length - 1],
                    Qm = gm ? mm.right - bm.left : bm.right - mm.left;
                  Qm > nm && (nm = Qm, this.minWidth = Xm, this.minWidthFrom = Km, this.minWidthTo = Fm)
                }
              }
              ym && em == mm.children.length - 1 && (Ym += ym.bottom - bm.bottom), Km = Fm + am.breakAfter
            }
          };
        return cm(this.tile, 0, null), xm
      }
      textDirectionAt(mm) {
        let {
          tile: xm
        } = this.tile.resolveBlock(mm, 1);
        return "rtl" == getComputedStyle(xm.dom).direction ? cx.RTL : cx.LTR
      }
      measureTextSize() {
        let mm = this.tile.blockTiles((mm => {
          if (mm.isLine() && mm.children.length && mm.length <= 20) {
            let xm, Qm = 0;
            for (let am of mm.children) {
              if (!am.isText() || /[^ -~]/.test(am.text)) return;
              let mm = Mm(am.dom);
              if (1 != mm.length) return;
              Qm += mm[0].width, xm = mm[0].height
            }
            if (Qm) return {
              lineHeight: mm.dom.getBoundingClientRect().height,
              charWidth: Qm / mm.length,
              textHeight: xm
            }
          }
        }));
        if (mm) return mm;
        let xm, Qm, am, Xm = document.createElement("div");
        return Xm.className = "cm-line", Xm.style.width = "99999px", Xm.style.position = "absolute", Xm.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Xm);
          let mm = Mm(Xm.firstChild)[0];
          xm = Xm.getBoundingClientRect().height, Qm = mm && mm.width ? mm.width / 27 : 7, am = mm && mm.height ? mm.height : xm, Xm.remove()
        })), {
          lineHeight: xm,
          charWidth: Qm,
          textHeight: am
        }
      }
      computeBlockGapDeco() {
        let mm = [],
          xm = this.view.viewState;
        for (let Qm = 0, am = 0;; am++) {
          let Xm = am == xm.viewports.length ? null : xm.viewports[am],
            Om = Xm ? Xm.from - 1 : this.view.state.doc.length;
          if (Om > Qm) {
            let am = (xm.lineBlockAt(Om).bottom - xm.lineBlockAt(Qm).top) / this.view.scaleY;
            mm.push(fm.replace({
              widget: new lQ(am),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Qm, Om))
          }
          if (!Xm) break;
          Qm = Xm.to + 1
        }
        return fm.set(mm)
      }
      updateDeco() {
        let mm = 1,
          xm = this.view.state.facet(xQ).map((xm => (this.dynamicDecorationMap[mm++] = "function" == typeof xm) ? xm(this.view) : xm)),
          Qm = !1,
          Xm = this.view.state.facet(aQ).map(((mm, xm) => {
            let am = "function" == typeof mm;
            return am && (Qm = !0), am ? mm(this.view) : mm
          }));
        for (Xm.length && (this.dynamicDecorationMap[mm++] = Qm, xm.push(am.C.join(Xm))), this.hx = [this.editContextFormatting, ...xm, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; mm < this.hx.length;) this.dynamicDecorationMap[mm++] = !1;
        this.blockWrappers = this.view.state.facet(QQ).map((mm => "function" == typeof mm ? mm(this.view) : mm))
      }
      scrollIntoView(mm) {
        var xm;
        if (mm.isSnapshot) {
          let xm = this.view.viewState.lineBlockAt(mm.range.head);
          return this.view.scrollDOM.scrollTop = xm.top - mm.yMargin, void(this.view.scrollDOM.scrollLeft = mm.xMargin)
        }
        for (let Km of this.view.state.facet(lx)) try {
          if (Km(this.view, mm.range, mm)) return !0
        } catch (cm) {
          jx(this.view.state, cm, "scroll handler")
        }
        let Qm, {
            range: am
          } = mm,
          Xm = this.coordsAt(am.head, null !== (xm = am.assoc) && void 0 !== xm ? xm : am.empty ? 0 : am.head > am.anchor ? -1 : 1);
        if (!Xm) return;
        !am.empty && (Qm = this.coordsAt(am.anchor, am.anchor > am.head ? -1 : 1)) && (Xm = {
          left: Math.min(Xm.left, Qm.left),
          top: Math.min(Xm.top, Qm.top),
          right: Math.max(Xm.right, Qm.right),
          bottom: Math.max(Xm.bottom, Qm.bottom)
        });
        let Om = YQ(this.view),
          nm = {
            left: Xm.left - Om.left,
            top: Xm.top - Om.top,
            right: Xm.right + Om.right,
            bottom: Xm.bottom + Om.bottom
          },
          {
            offsetWidth: gm,
            offsetHeight: Ym
          } = this.view.scrollDOM;
        if (function(mm, xm, Qm, am, Xm, Om, nm, gm) {
            let Ym = mm.ownerDocument,
              cm = Ym.defaultView || window;
            for (let Km = mm, ym = !1; Km && !ym;)
              if (1 == Km.nodeType) {
                let mm, em = Km == Ym.body,
                  Fm = 1,
                  bm = 1;
                if (em) mm = Cm(cm);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Km).position) && (ym = !0), Km.scrollHeight <= Km.clientHeight && Km.scrollWidth <= Km.clientWidth) {
                    Km = Km.assignedSlot || Km.parentNode;
                    continue
                  }
                  let xm = Km.getBoundingClientRect();
                  ({
                    scaleX: Fm,
                    scaleY: bm
                  } = Rm(Km, xm)), mm = {
                    left: xm.left,
                    right: xm.left + Km.clientWidth * Fm,
                    top: xm.top,
                    bottom: xm.top + Km.clientHeight * bm
                  }
                }
                let Vm = 0,
                  Dm = 0;
                if ("nearest" == Xm) xm.top < mm.top + nm ? (Dm = xm.top - (mm.top + nm), Qm > 0 && xm.bottom > mm.bottom + Dm && (Dm = xm.bottom - mm.bottom + nm)) : xm.bottom > mm.bottom - nm && (Dm = xm.bottom - mm.bottom + nm, Qm < 0 && xm.top - Dm < mm.top && (Dm = xm.top - (mm.top + nm)));
                else {
                  let am = xm.bottom - xm.top,
                    Om = mm.bottom - mm.top;
                  Dm = ("center" == Xm && am <= Om ? xm.top + am / 2 - Om / 2 : "start" == Xm || "center" == Xm && Qm < 0 ? xm.top - nm : xm.bottom - Om + nm) - mm.top
                }
                if ("nearest" == am ? xm.left < mm.left + Om ? (Vm = xm.left - (mm.left + Om), Qm > 0 && xm.right > mm.right + Vm && (Vm = xm.right - mm.right + Om)) : xm.right > mm.right - Om && (Vm = xm.right - mm.right + Om, Qm < 0 && xm.left < mm.left + Vm && (Vm = xm.left - (mm.left + Om))) : Vm = ("center" == am ? xm.left + (xm.right - xm.left) / 2 - (mm.right - mm.left) / 2 : "start" == am == gm ? xm.left - Om : xm.right - (mm.right - mm.left) + Om) - mm.left, Vm || Dm)
                  if (em) cm.scrollBy(Vm, Dm);
                  else {
                    let mm = 0,
                      Qm = 0;
                    if (Dm) {
                      let mm = Km.scrollTop;
                      Km.scrollTop += Dm / bm, Qm = (Km.scrollTop - mm) * bm
                    }
                    if (Vm) {
                      let xm = Km.scrollLeft;
                      Km.scrollLeft += Vm / Fm, mm = (Km.scrollLeft - xm) * Fm
                    }
                    xm = {
                      left: xm.left - mm,
                      top: xm.top - Qm,
                      right: xm.right - mm,
                      bottom: xm.bottom - Qm
                    }, mm && Math.abs(mm - Vm) < 1 && (am = "nearest"), Qm && Math.abs(Qm - Dm) < 1 && (Xm = "nearest")
                  } if (em) break;
                (xm.top < mm.top || xm.bottom > mm.bottom || xm.left < mm.left || xm.right > mm.right) && (xm = {
                  left: Math.max(xm.left, mm.left),
                  right: Math.min(xm.right, mm.right),
                  top: Math.max(xm.top, mm.top),
                  bottom: Math.min(xm.bottom, mm.bottom)
                }), Km = Km.assignedSlot || Km.parentNode
              } else {
                if (11 != Km.nodeType) break;
                Km = Km.host
              }
          }(this.view.scrollDOM, nm, am.head < am.anchor ? -1 : 1, mm.x, mm.y, Math.max(Math.min(mm.xMargin, gm), -gm), Math.max(Math.min(mm.yMargin, Ym), -Ym), this.view.textDirection == cx.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Xm.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Xm.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let mm = this.view.docView.lineAt(am.head, 1);
          mm && mm.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(mm) {
        let xm = mm => mm.isWidget() || mm.children.some(xm);
        return xm(this.tile.resolveBlock(mm, 1).tile)
      }
      destroy() {
        IQ(this.tile)
      }
    }

    function IQ(mm, xm) {
      let Qm = null === xm || void 0 === xm ? void 0 : xm.get(mm);
      if (1 != Qm) {
        null == Qm && mm.destroy();
        for (let Qm of mm.children) IQ(Qm, xm)
      }
    }

    function EQ(mm, xm) {
      let Qm = mm.observer.selectionRange;
      if (!Qm.focusNode) return null;
      let am = gx(Qm.focusNode, Qm.focusOffset),
        Xm = Yx(Qm.focusNode, Qm.focusOffset),
        Om = am || Xm;
      if (Xm && am && Xm.node != am.node) {
        let xm = eQ.get(Xm.node);
        if (!xm || xm.isText() && xm.text != Xm.node.nodeValue) Om = Xm;
        else if (mm.docView.lastCompositionAfterCursor) {
          let mm = eQ.get(am.node);
          !mm || mm.isText() && mm.text != am.node.nodeValue || (Om = Xm)
        }
      }
      if (mm.docView.lastCompositionAfterCursor = Om != am, !Om) return null;
      let nm = xm - Om.offset;
      return {
        from: nm,
        to: nm + Om.node.nodeValue.length,
        node: Om.node
      }
    }
    let BQ = class {
      constructor() {
        this.changes = []
      }
      compareRange(mm, xm) {
        Im(mm, xm, this.changes)
      }
      comparePoint(mm, xm) {
        Im(mm, xm, this.changes)
      }
      boundChange(mm) {
        Im(mm, mm, this.changes)
      }
    };
    class pQ {
      constructor() {
        this.changes = []
      }
      compareRange(mm, xm) {
        Im(mm, xm, this.changes)
      }
      comparePoint() {}
      boundChange(mm) {
        Im(mm, mm, this.changes)
      }
    }
    class lQ extends sm {
      constructor(mm) {
        super(), this.height = mm
      }
      toDOM() {
        let mm = document.createElement("div");
        return mm.className = "cm-gap", this.updateDOM(mm), mm
      }
      eq(mm) {
        return mm.height == this.height
      }
      updateDOM(mm) {
        return mm.style.height = this.height + "px", !0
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

    function MQ(mm, xm, Qm) {
      let am = mm.lineBlockAt(xm);
      if (Array.isArray(am.type)) {
        let mm;
        for (let Xm of am.type) {
          if (Xm.from > xm) break;
          if (!(Xm.to < xm)) {
            if (Xm.from < xm && Xm.to > xm) return Xm;
            mm && (Xm.type != Gm.Text || mm.type == Xm.type && !(Qm < 0 ? Xm.from < xm : Xm.to > xm)) || (mm = Xm)
          }
        }
        return mm || am
      }
      return am
    }

    function iQ(mm, xm, Qm, am) {
      let Xm = mm.state.doc.lineAt(xm.head),
        Om = mm.bidiSpans(Xm),
        nm = mm.textDirectionAt(Xm.from);
      for (let gm = xm, Ym = null;;) {
        let xm = rx(Xm, Om, nm, gm, Qm),
          cm = Tx;
        if (!xm) {
          if (Xm.number == (Qm ? mm.state.doc.lines : 1)) return gm;
          cm = "\n", Xm = mm.state.doc.line(Xm.number + (Qm ? 1 : -1)), Om = mm.bidiSpans(Xm), xm = mm.visualLineSide(Xm, !Qm)
        }
        if (Ym) {
          if (!Ym(cm)) return gm
        } else {
          if (!am) return xm;
          Ym = am(cm)
        }
        gm = xm
      }
    }

    function WQ(mm, xm, Qm) {
      for (;;) {
        let am = 0;
        for (let Xm of mm) Xm.between(xm - 1, xm + 1, ((mm, Xm, Om) => {
          if (xm > mm && xm < Xm) {
            let Om = am || Qm || (xm - mm < Xm - xm ? -1 : 1);
            xm = Om < 0 ? mm : Xm, am = Om
          }
        }));
        if (!am) return xm
      }
    }

    function jQ(mm, xm) {
      let Qm = null;
      for (let Xm = 0; Xm < xm.iy.length; Xm++) {
        let Om = xm.iy[Xm],
          nm = null;
        if (Om.empty) {
          let xm = WQ(mm, Om.from, 0);
          xm != Om.from && (nm = am.m.cursor(xm, -1))
        } else {
          let xm = WQ(mm, Om.from, -1),
            Qm = WQ(mm, Om.to, 1);
          xm == Om.from && Qm == Om.to || (nm = am.m.range(Om.from == Om.anchor ? xm : Qm, Om.from == Om.head ? xm : Qm))
        }
        nm && (Qm || (Qm = xm.iy.slice()), Qm[Xm] = nm)
      }
      return Qm ? am.m.create(Qm, xm.mainIndex) : xm
    }

    function qQ(mm, xm, Qm) {
      let Xm = WQ(mm.state.facet(XQ).map((xm => xm(mm))), Qm.from, xm.head > Qm.from ? -1 : 1);
      return Xm == Qm.from ? Qm : am.m.cursor(Xm, Xm < Qm.from ? 1 : -1)
    }
    class zQ {
      constructor(mm, xm) {
        this.pos = mm, this.assoc = xm
      }
    }

    function LQ(mm, xm, Qm, Xm) {
      let Om, nm = mm.contentDOM.getBoundingClientRect(),
        gm = nm.top + mm.viewState.paddingTop,
        {
          x: Ym,
          y: cm
        } = xm,
        Km = cm - gm;
      for (;;) {
        if (Km < 0) return new zQ(0, 1);
        if (Km > mm.viewState.docHeight) return new zQ(mm.state.doc.length, -1);
        if (Om = mm.elementAtHeight(Km), null == Xm) break;
        if (Om.type == Gm.Text) {
          if (Xm < 0 ? Om.to < mm.viewport.from : Om.from > mm.viewport.to) break;
          let xm = mm.docView.coordsAt(Xm < 0 ? Om.from : Om.to, Xm > 0 ? -1 : 1);
          if (xm && (Xm < 0 ? xm.top <= Km + gm : xm.bottom >= Km + gm)) break
        }
        let xm = mm.viewState.heightOracle.textHeight / 2;
        Km = Xm > 0 ? Om.bottom + xm : Om.top - xm
      }
      if (mm.viewport.from >= Om.to || mm.viewport.to <= Om.from) {
        if (Qm) return null;
        if (Om.type == Gm.Text) {
          let xm = function(mm, xm, Qm, Xm, Om) {
            let nm = Math.round((Xm - xm.left) * mm.defaultCharacterWidth);
            if (mm.lineWrapping && Qm.height > 1.5 * mm.defaultLineHeight) {
              let xm = mm.viewState.heightOracle.textHeight;
              nm += Math.floor((Om - Qm.top - .5 * (mm.defaultLineHeight - xm)) / xm) * mm.viewState.heightOracle.lineLength
            }
            let gm = mm.state.sliceDoc(Qm.from, Qm.to);
            return Qm.from + (0, am.db)(gm, nm, mm.state.tabSize)
          }(mm, nm, Om, Ym, cm);
          return new zQ(xm, xm == Om.from ? 1 : -1)
        }
      }
      if (Om.type != Gm.Text) return Km < (Om.top + Om.bottom) / 2 ? new zQ(Om.from, 1) : new zQ(Om.to, -1);
      let ym = mm.docView.lineAt(Om.from, 2);
      return ym && ym.length == Om.length || (ym = mm.docView.lineAt(Om.from, -2)), new CQ(mm, Ym, cm, mm.textDirectionAt(Om.from)).scanTile(ym, Om.from)
    }
    class CQ {
      constructor(mm, xm, Qm, am) {
        this.view = mm, this.x = xm, this.y = Qm, this.baseDir = am, this.line = null, this.spans = null
      }
      bidiSpansAt(mm) {
        return (!this.line || this.line.from > mm || this.line.to < mm) && (this.line = this.view.state.doc.lineAt(mm), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(mm, xm) {
        let {
          line: Qm,
          spans: am
        } = this.bidiSpansAt(mm);
        return am[tx.find(am, mm - Qm.from, -1, xm)].level == this.baseDir
      }
      dirAt(mm, xm) {
        let {
          line: Qm,
          spans: am
        } = this.bidiSpansAt(mm);
        return am[tx.find(am, mm - Qm.from, -1, xm)].dir
      }
      bidiIn(mm, xm) {
        let {
          spans: Qm,
          line: am
        } = this.bidiSpansAt(mm);
        return Qm.length > 1 || Qm.length && (Qm[0].level != this.baseDir || Qm[0].to + am.from < xm)
      }
      scan(mm, xm) {
        let Qm, am, Xm, Om = 0,
          nm = mm.length - 1,
          gm = new Set,
          Ym = this.bidiIn(mm[0], mm[nm]),
          cm = -1,
          Km = 1e9;
        mm: for (; Om < nm;) {
          let ym = nm - Om,
            em = Om + nm >> 1;
          xm: if (gm.has(em)) {
            let mm = Om + Math.floor(Math.random() * ym);
            for (let xm = 0; xm < ym; xm++) {
              if (!gm.has(mm)) {
                em = mm;
                break xm
              }
              mm++, mm == nm && (mm = Om)
            }
            break mm
          } gm.add(em);
          let Fm = xm(em);
          if (Fm)
            for (let xm = 0; xm < Fm.length; xm++) {
              let gm = Fm[xm],
                ym = 0;
              if (!(0 == gm.width && Fm.length > 1)) {
                if (gm.bottom < this.y)(!Qm || Qm.bottom < gm.bottom) && (Qm = gm), ym = 1;
                else if (gm.top > this.y)(!am || am.top > gm.top) && (am = gm), ym = -1;
                else {
                  let mm = gm.left > this.x ? this.x - gm.left : gm.right < this.x ? this.x - gm.right : 0,
                    xm = Math.abs(mm);
                  xm < Km && (cm = em, Km = xm, Xm = gm), mm && (ym = mm < 0 == (this.baseDir == cx.LTR) ? -1 : 1)
                } - 1 != ym || Ym && !this.baseDirAt(mm[em], 1) ? 1 != ym || Ym && !this.baseDirAt(mm[em + 1], -1) || (Om = em + 1) : nm = em
              }
            }
        }
        if (!Xm) {
          let Xm = Qm && (!am || this.y - Qm.bottom < am.top - this.y) ? Qm : am;
          return this.y = (Xm.top + Xm.bottom) / 2, this.scan(mm, xm)
        }
        if (Km) {
          if (Qm && Qm.bottom > Xm.top) return this.y = Qm.bottom - 1, this.scan(mm, xm);
          if (am && am.top < Xm.bottom) return this.y = am.top + 1, this.scan(mm, xm)
        }
        let ym = (Ym ? this.dirAt(mm[cm], 1) : this.baseDir) == cx.LTR;
        return {
          i: cm,
          after: this.x > (Xm.left + Xm.right) / 2 == ym
        }
      }
      scanText(mm, xm) {
        let Qm = [];
        for (let Om = 0; Om < mm.length; Om = (0, am.bb)(mm.text, Om)) Qm.push(xm + Om);
        Qm.push(xm + mm.length);
        let Xm = this.scan(Qm, (am => {
          let Xm = Qm[am] - xm,
            Om = Qm[am + 1] - xm;
          return Xx(mm.dom, Xm, Om).getClientRects()
        }));
        return Xm.after ? new zQ(Qm[Xm.i + 1], -1) : new zQ(Qm[Xm.i], 1)
      }
      scanTile(mm, xm) {
        if (!mm.length) return new zQ(xm, 1);
        if (1 == mm.children.length) {
          let Qm = mm.children[0];
          if (Qm.isText()) return this.scanText(Qm, xm);
          if (Qm.isComposite()) return this.scanTile(Qm, xm)
        }
        let Qm = [xm];
        for (let nm = 0, gm = xm; nm < mm.children.length; nm++) Qm.push(gm += mm.children[nm].length);
        let am = this.scan(Qm, (xm => {
            let Qm = mm.children[xm];
            return 48 & Qm.flags ? null : (1 == Qm.dom.nodeType ? Qm.dom : Xx(Qm.dom, 0, Qm.length)).getClientRects()
          })),
          Xm = mm.children[am.i],
          Om = Qm[am.i];
        return Xm.isText() ? this.scanText(Xm, Om) : Xm.isComposite() ? this.scanTile(Xm, Om) : am.after ? new zQ(Qm[am.i + 1], -1) : new zQ(Om, 1)
      }
    }
    const RQ = "\uffff";
    class HQ {
      constructor(mm, xm) {
        this.points = mm, this.view = xm, this.text = "", this.lineSeparator = xm.state.facet(am.o.lineSeparator)
      }
      append(mm) {
        this.text += mm
      }
      lineBreak() {
        this.text += RQ
      }
      readRange(mm, xm) {
        if (!mm) return this;
        let Qm = mm.parentNode;
        for (let am = mm;;) {
          this.findPointBefore(Qm, am);
          let mm = this.text.length;
          this.readNode(am);
          let Xm = eQ.get(am),
            Om = am.nextSibling;
          if (Om == xm) {
            (null === Xm || void 0 === Xm ? void 0 : Xm.breakAfter) && !Om && Qm != this.view.contentDOM && this.lineBreak();
            break
          }
          let nm = eQ.get(Om);
          (Xm && nm ? Xm.breakAfter : (Xm ? Xm.breakAfter : jm(am)) || jm(Om) && ("BR" != am.nodeName || (null === Xm || void 0 === Xm ? void 0 : Xm.isWidget())) && this.text.length > mm) && !xa(Om, xm) && this.lineBreak(), am = Om
        }
        return this.findPointBefore(Qm, xm), this
      }
      readTextNode(mm) {
        let xm = mm.nodeValue;
        for (let Qm of this.points) Qm.node == mm && (Qm.pos = this.text.length + Math.min(Qm.offset, xm.length));
        for (let Qm = 0, am = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Xm, Om = -1,
            nm = 1;
          if (this.lineSeparator ? (Om = xm.indexOf(this.lineSeparator, Qm), nm = this.lineSeparator.length) : (Xm = am.exec(xm)) && (Om = Xm.index, nm = Xm[0].length), this.append(xm.slice(Qm, Om < 0 ? xm.length : Om)), Om < 0) break;
          if (this.lineBreak(), nm > 1)
            for (let xm of this.points) xm.node == mm && xm.pos > this.text.length && (xm.pos -= nm - 1);
          Qm = Om + nm
        }
      }
      readNode(mm) {
        let xm = eQ.get(mm),
          Qm = xm && xm.overrideDOMText;
        if (null != Qm) {
          this.findPointInside(mm, Qm.length);
          for (let mm = Qm.iter(); !mm.next().done;) mm.lineBreak ? this.lineBreak() : this.append(mm.value)
        } else 3 == mm.nodeType ? this.readTextNode(mm) : "BR" == mm.nodeName ? mm.nextSibling && this.lineBreak() : 1 == mm.nodeType && this.readRange(mm.firstChild, null)
      }
      findPointBefore(mm, xm) {
        for (let Qm of this.points) Qm.node == mm && mm.childNodes[Qm.offset] == xm && (Qm.pos = this.text.length)
      }
      findPointInside(mm, xm) {
        for (let Qm of this.points)(3 == mm.nodeType ? Qm.node == mm : mm.contains(Qm.node)) && (Qm.pos = this.text.length + (ma(mm, Qm.node, Qm.offset) ? xm : 0))
      }
    }

    function ma(mm, xm, Qm) {
      for (;;) {
        if (!xm || Qm < zm(xm)) return !1;
        if (xm == mm) return !0;
        Qm = Wm(xm) + 1, xm = xm.parentNode
      }
    }

    function xa(mm, xm) {
      let Qm;
      for (; mm != xm && mm; mm = mm.nextSibling) {
        let xm = eQ.get(mm);
        if (!(null === xm || void 0 === xm ? void 0 : xm.isWidget())) return !1;
        xm && (Qm || (Qm = [])).push(xm)
      }
      if (Qm)
        for (let am of Qm) {
          let mm = am.overrideDOMText;
          if (null === mm || void 0 === mm ? void 0 : mm.length) return !1
        }
      return !0
    }
    class Qa {
      constructor(mm, xm) {
        this.node = mm, this.offset = xm, this.pos = -1
      }
    }
    class aa {
      constructor(mm, xm, Qm, Xm) {
        this.typeOver = Xm, this.bounds = null, this.text = "", this.domChanged = xm > -1;
        let {
          impreciseHead: Om,
          impreciseAnchor: nm
        } = mm.docView, gm = mm.state.selection;
        if (mm.state.readOnly && xm > -1) this.newSel = null;
        else if (xm > -1 && (this.bounds = Xa(mm.docView.tile, xm, Qm, 0))) {
          let xm = Om || nm ? [] : function(mm) {
              let xm = [];
              if (mm.root.activeElement != mm.contentDOM) return xm;
              let {
                anchorNode: Qm,
                anchorOffset: am,
                focusNode: Xm,
                focusOffset: Om
              } = mm.observer.selectionRange;
              Qm && (xm.push(new Qa(Qm, am)), Xm == Qm && Om == am || xm.push(new Qa(Xm, Om)));
              return xm
            }(mm),
            Qm = new HQ(xm, mm);
          Qm.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Qm.text, this.newSel = function(mm, xm) {
            if (0 == mm.length) return null;
            let Qm = mm[0].pos,
              Xm = 2 == mm.length ? mm[1].pos : Qm;
            return Qm > -1 && Xm > -1 ? am.m.single(Qm + xm, Xm + xm) : null
          }(xm, this.bounds.from)
        } else {
          let xm = mm.observer.selectionRange,
            Qm = Om && Om.node == xm.focusNode && Om.offset == xm.focusOffset || !pm(mm.contentDOM, xm.focusNode) ? gm.main.head : mm.docView.posFromDOM(xm.focusNode, xm.focusOffset),
            Xm = nm && nm.node == xm.anchorNode && nm.offset == xm.anchorOffset || !pm(mm.contentDOM, xm.anchorNode) ? gm.main.anchor : mm.docView.posFromDOM(xm.anchorNode, xm.anchorOffset),
            Ym = mm.viewport;
          if ((km.ios || km.chrome) && gm.main.empty && Qm != Xm && (Ym.from > 0 || Ym.to < mm.state.doc.length)) {
            let xm = Math.min(Qm, Xm),
              am = Math.max(Qm, Xm),
              Om = Ym.from - xm,
              nm = Ym.to - am;
            0 != Om && 1 != Om && 0 != xm || 0 != nm && -1 != nm && am != mm.state.doc.length || (Qm = 0, Xm = mm.state.doc.length)
          }
          if (mm.inputState.composing > -1 && gm.iy.length > 1) this.newSel = gm.replaceRange(am.m.range(Xm, Qm));
          else if (mm.lineWrapping && Xm == Qm && (!gm.main.empty || gm.main.head != Qm) && mm.inputState.lastTouchTime > Date.now() - 100) {
            let xm = mm.coordsAtPos(Qm, -1),
              Xm = 0;
            xm && (Xm = mm.inputState.lastTouchY <= xm.bottom ? -1 : 1), this.newSel = am.m.create([am.m.cursor(Qm, Xm)])
          } else this.newSel = am.m.single(Xm, Qm)
        }
      }
    }

    function Xa(mm, xm, Qm, am) {
      if (mm.isComposite()) {
        let Xm = -1,
          Om = -1,
          nm = -1,
          gm = -1;
        for (let Ym = 0, cm = am, Km = am; Ym < mm.children.length; Ym++) {
          let am = mm.children[Ym],
            ym = cm + am.length;
          if (cm < xm && ym > Qm) return Xa(am, xm, Qm, cm);
          if (ym >= xm && -1 == Xm && (Xm = Ym, Om = cm), cm > Qm && am.dom.parentNode == mm.dom) {
            nm = Ym, gm = Km;
            break
          }
          Km = ym, cm = ym + am.breakAfter
        }
        return {
          from: Om,
          to: gm < 0 ? am + mm.length : gm,
          startDOM: (Xm ? mm.children[Xm - 1].dom.nextSibling : null) || mm.dom.firstChild,
          endDOM: nm < mm.children.length && nm >= 0 ? mm.children[nm].dom : null
        }
      }
      return mm.isText() ? {
        from: am,
        to: am + mm.length,
        startDOM: mm.dom,
        endDOM: mm.dom.nextSibling
      } : null
    }

    function Oa(mm, xm) {
      let Qm, {
          newSel: Xm
        } = xm,
        {
          state: Om
        } = mm,
        nm = Om.selection.main,
        gm = mm.inputState.lastKeyTime > Date.now() - 100 ? mm.inputState.lastKeyCode : -1;
      if (xm.bounds) {
        let {
          from: mm,
          to: Xm
        } = xm.bounds, Ym = nm.from, cm = null;
        (8 === gm || km.android && xm.text.length < Xm - mm) && (Ym = nm.to, cm = "end");
        let Km, ym, em = Om.doc.sliceString(mm, Xm, RQ);
        !nm.empty && nm.from >= mm && nm.to <= Xm && (xm.typeOver || em != xm.text) && em.slice(0, nm.from - mm) == xm.text.slice(0, nm.from - mm) && em.slice(nm.to - mm) == xm.text.slice(Km = xm.text.length - (em.length - (nm.to - mm))) ? Qm = {
          from: nm.from,
          to: nm.to,
          insert: am.L.of(xm.text.slice(nm.from - mm, Km).split(RQ))
        } : (ym = ga(em, xm.text, Ym - mm, cm)) && (km.chrome && 13 == gm && ym.toB == ym.from + 2 && xm.text.slice(ym.from, ym.toB) == RQ + RQ && ym.toB--, Qm = {
          from: mm + ym.from,
          to: mm + ym.toA,
          insert: am.L.of(xm.text.slice(ym.from, ym.toB).split(RQ))
        })
      } else Xm && (!mm.hasFocus && Om.facet(qx) || Ya(Xm, nm)) && (Xm = null);
      if (!Qm && !Xm) return !1;
      if ((km.mac || km.android) && Qm && Qm.from == Qm.to && Qm.from == nm.head - 1 && /^\. ?$/.test(Qm.insert.toString()) && "off" == mm.contentDOM.getAttribute("autocorrect") ? (Xm && 2 == Qm.insert.length && (Xm = am.m.single(Xm.main.anchor - 1, Xm.main.head - 1)), Qm = {
          from: Qm.from,
          to: Qm.to,
          insert: am.L.of([Qm.insert.toString().replace(".", " ")])
        }) : Om.doc.lineAt(nm.from).to < nm.to && mm.docView.lineHasWidget(nm.to) && mm.inputState.insertingTextAt > Date.now() - 50 ? Qm = {
          from: nm.from,
          to: nm.to,
          insert: Om.toText(mm.inputState.insertingText)
        } : km.chrome && Qm && Qm.from == Qm.to && Qm.from == nm.head && "\n " == Qm.insert.toString() && mm.lineWrapping && (Xm && (Xm = am.m.single(Xm.main.anchor - 1, Xm.main.head - 1)), Qm = {
          from: nm.from,
          to: nm.to,
          insert: am.L.of([" "])
        }), Qm) return na(mm, Qm, Xm, gm);
      if (Xm && !Ya(Xm, nm)) {
        let xm = !1,
          Qm = "select";
        return mm.inputState.lastSelectionTime > Date.now() - 50 && ("select" == mm.inputState.lastSelectionOrigin && (xm = !0), Qm = mm.inputState.lastSelectionOrigin, "select.pointer" == Qm && (Xm = jQ(Om.facet(XQ).map((xm => xm(mm))), Xm))), mm.dispatch({
          selection: Xm,
          scrollIntoView: xm,
          userEvent: Qm
        }), !0
      }
      return !1
    }

    function na(mm, xm, Qm) {
      let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (km.ios && mm.inputState.flushIOSKey(xm)) return !0;
      let Om = mm.state.selection.main;
      if (km.android && (xm.to == Om.to && (xm.from == Om.from || xm.from == Om.from - 1 && " " == mm.state.sliceDoc(xm.from, Om.from)) && 1 == xm.insert.length && 2 == xm.insert.lines && Ox(mm.contentDOM, "Enter", 13) || (xm.from == Om.from - 1 && xm.to == Om.to && 0 == xm.insert.length || 8 == Xm && xm.insert.length < xm.to - xm.from && xm.to > Om.head) && Ox(mm.contentDOM, "Backspace", 8) || xm.from == Om.from && xm.to == Om.to + 1 && 0 == xm.insert.length && Ox(mm.contentDOM, "Delete", 46))) return !0;
      let nm, gm = xm.insert.toString();
      mm.inputState.composing >= 0 && mm.inputState.composing++;
      let Ym = () => nm || (nm = function(mm, xm, Qm) {
        let Xm, Om = mm.state,
          nm = Om.selection.main,
          gm = -1;
        if (xm.from == xm.to && xm.from < nm.from || xm.from > nm.to) {
          let Qm = xm.from < nm.from ? -1 : 1,
            am = Qm < 0 ? nm.from : nm.to,
            Xm = WQ(Om.facet(XQ).map((xm => xm(mm))), am, Qm);
          xm.from == Xm && (gm = Xm)
        }
        if (gm > -1) Xm = {
          changes: xm,
          selection: am.m.cursor(xm.from + xm.insert.length, -1)
        };
        else if (xm.from >= nm.from && xm.to <= nm.to && xm.to - xm.from >= (nm.to - nm.from) / 3 && (!Qm || Qm.main.empty && Qm.main.from == xm.from + xm.insert.length) && mm.inputState.composing < 0) {
          let Qm = nm.from < xm.from ? Om.sliceDoc(nm.from, xm.from) : "",
            am = nm.to > xm.to ? Om.sliceDoc(xm.to, nm.to) : "";
          Xm = Om.replaceSelection(mm.state.toText(Qm + xm.insert.sliceString(0, void 0, mm.state.lineBreak) + am))
        } else {
          let gm = Om.changes(xm),
            Ym = Qm && Qm.main.to <= gm.newLength ? Qm.main : void 0;
          if (Om.selection.iy.length > 1 && (mm.inputState.composing >= 0 || mm.inputState.compositionPendingChange) && xm.to <= nm.to + 10 && xm.to >= nm.to - 10) {
            let cm, Km = mm.state.sliceDoc(xm.from, xm.to),
              ym = Qm && EQ(mm, Qm.main.head);
            if (ym) {
              let mm = xm.insert.length - (xm.to - xm.from);
              cm = {
                from: ym.from,
                to: ym.to - mm
              }
            } else cm = mm.state.doc.lineAt(nm.head);
            let em = nm.to - xm.to;
            Xm = Om.changeByRange((Qm => {
              if (Qm.from == nm.from && Qm.to == nm.to) return {
                changes: gm,
                range: Ym || Qm.map(gm)
              };
              let Xm = Qm.to - em,
                ym = Xm - Km.length;
              if (mm.state.sliceDoc(ym, Xm) != Km || Xm >= cm.from && ym <= cm.to) return {
                range: Qm
              };
              let Fm = Om.changes({
                  from: ym,
                  to: Xm,
                  insert: xm.insert
                }),
                bm = Qm.to - nm.to;
              return {
                changes: Fm,
                range: Ym ? am.m.range(Math.max(0, Ym.anchor + bm), Math.max(0, Ym.head + bm)) : Qm.map(Fm)
              }
            }))
          } else Xm = {
            changes: gm,
            selection: Ym && Om.selection.replaceRange(Ym)
          }
        }
        let Ym = "input.type";
        (mm.composing || mm.inputState.compositionPendingChange && mm.inputState.compositionEndedAt > Date.now() - 50) && (mm.inputState.compositionPendingChange = !1, Ym += ".compose", mm.inputState.compositionFirstChange && (Ym += ".start", mm.inputState.compositionFirstChange = !1));
        return Om.update(Xm, {
          userEvent: Ym,
          scrollIntoView: !0
        })
      }(mm, xm, Qm));
      return mm.state.facet(Nx).some((Qm => Qm(mm, xm.from, xm.to, gm, Ym))) || mm.dispatch(Ym()), !0
    }

    function ga(mm, xm, Qm, am) {
      let Xm = Math.min(mm.length, xm.length),
        Om = 0;
      for (; Om < Xm && mm.charCodeAt(Om) == xm.charCodeAt(Om);) Om++;
      if (Om == Xm && mm.length == xm.length) return null;
      let nm = mm.length,
        gm = xm.length;
      for (; nm > 0 && gm > 0 && mm.charCodeAt(nm - 1) == xm.charCodeAt(gm - 1);) nm--, gm--;
      if ("end" == am) {
        Qm -= nm + Math.max(0, Om - Math.min(nm, gm)) - Om
      }
      if (nm < Om && mm.length < xm.length) {
        Om -= Qm <= Om && Qm >= nm ? Om - Qm : 0, gm = Om + (gm - nm), nm = Om
      } else if (gm < Om) {
        Om -= Qm <= Om && Qm >= gm ? Om - Qm : 0, nm = Om + (nm - gm), gm = Om
      }
      return {
        from: Om,
        toA: nm,
        toB: gm
      }
    }

    function Ya(mm, xm) {
      return xm.head == mm.main.head && xm.anchor == mm.main.anchor
    }
    class va {
      setSelectionOrigin(mm) {
        this.lastSelectionOrigin = mm, this.lastSelectionTime = Date.now()
      }
      constructor(mm) {
        this.view = mm, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = mm.hasFocus, km.safari && mm.contentDOM.addEventListener("input", (() => null)), km.gecko && function(mm) {
          ha.has(mm) || (ha.add(mm), mm.addEventListener("copy", (() => {})), mm.addEventListener("cut", (() => {})))
        }(mm.contentDOM.ownerDocument)
      }
      handleEvent(mm) {
        (function(mm, xm) {
          if (!xm.bubbles) return !0;
          if (xm.defaultPrevented) return !1;
          for (let Qm, am = xm.target; am != mm.contentDOM; am = am.parentNode)
            if (!am || 11 == am.nodeType || (Qm = eQ.get(am)) && Qm.isWidget() && !Qm.isHidden && Qm.widget.ignoreEvent(xm)) return !1;
          return !0
        })(this.view, mm) && !this.ignoreDuringComposition(mm) && ("keydown" == mm.type && this.keydown(mm) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(mm.type, mm))) : this.runHandlers(mm.type, mm)))
      }
      runHandlers(mm, xm) {
        let Qm = this.handlers[mm];
        if (Qm) {
          for (let mm of Qm.observers) mm(this.view, xm);
          for (let mm of Qm.handlers) {
            if (xm.defaultPrevented) break;
            if (mm(this.view, xm)) {
              xm.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(mm) {
        let xm = Ka(mm),
          Qm = this.handlers,
          am = this.view.contentDOM;
        for (let Xm in xm)
          if ("scroll" != Xm) {
            let mm = !xm[Xm].handlers.length,
              Om = Qm[Xm];
            Om && mm != !Om.handlers.length && (am.removeEventListener(Xm, this.handleEvent), Om = null), Om || am.addEventListener(Xm, this.handleEvent, {
              passive: mm
            })
          } for (let Xm in Qm) "scroll" == Xm || xm[Xm] || am.removeEventListener(Xm, this.handleEvent);
        this.handlers = xm
      }
      keydown(mm) {
        if (this.lastKeyCode = mm.keyCode, this.lastKeyTime = Date.now(), 9 == mm.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != mm.keyCode && Fa.indexOf(mm.keyCode) < 0 && (this.tabFocusMode = -1), km.android && km.chrome && !mm.synthetic && (13 == mm.keyCode || 8 == mm.keyCode)) return this.view.observer.delayAndroidKey(mm.key, mm.keyCode), !0;
        let xm;
        return !km.ios || mm.synthetic || mm.altKey || mm.metaKey || mm.shiftKey || !((xm = ya.find((xm => xm.keyCode == mm.keyCode))) && !mm.ctrlKey || ea.indexOf(mm.key) > -1 && mm.ctrlKey) ? (229 != mm.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = xm || mm, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(mm) {
        let xm = this.pendingIOSKey;
        return !!xm && (!("Enter" == xm.key && mm && mm.from < mm.to && /^\S+$/.test(mm.insert.toString())) && (this.pendingIOSKey = void 0, Ox(this.view.contentDOM, xm.key, xm.keyCode, xm instanceof KeyboardEvent ? xm : void 0)))
      }
      ignoreDuringComposition(mm) {
        return !(!/^key/.test(mm.type) || mm.synthetic) && (this.composing > 0 || !!(km.safari && !km.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(mm) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = mm
      }
      update(mm) {
        this.view.observer.update(mm), this.mouseSelection && this.mouseSelection.update(mm), this.draggedContent && mm.docChanged && (this.draggedContent = this.draggedContent.map(mm.changes)), mm.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function ca(mm, xm) {
      return (Qm, am) => {
        try {
          return xm.call(mm, am, Qm)
        } catch (Xm) {
          jx(Qm.state, Xm)
        }
      }
    }

    function Ka(mm) {
      let xm = Object.create(null);

      function Qm(mm) {
        return xm[mm] || (xm[mm] = {
          observers: [],
          handlers: []
        })
      }
      for (let am of mm) {
        let mm = am.spec,
          xm = mm && mm.plugin.domEventHandlers,
          Xm = mm && mm.plugin.domEventObservers;
        if (xm)
          for (let Om in xm) {
            let mm = xm[Om];
            mm && Qm(Om).handlers.push(ca(am.value, mm))
          }
        if (Xm)
          for (let Om in Xm) {
            let mm = Xm[Om];
            mm && Qm(Om).observers.push(ca(am.value, mm))
          }
      }
      for (let am in Da) Qm(am).handlers.push(Da[am]);
      for (let am in ua) Qm(am).observers.push(ua[am]);
      return xm
    }
    const ya = [{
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
      ea = "dthko",
      Fa = [16, 17, 18, 20, 91, 92, 224, 225];

    function ba(mm) {
      return .7 * Math.max(0, mm) + 8
    }
    class Va {
      constructor(mm, xm, Qm, Xm) {
        this.view = mm, this.startEvent = xm, this.style = Qm, this.mustSelect = Xm, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = xm, this.scrollParents = Hm(mm.contentDOM), this.atoms = mm.state.facet(XQ).map((xm => xm(mm)));
        let Om = mm.contentDOM.ownerDocument;
        Om.addEventListener("mousemove", this.move = this.move.bind(this)), Om.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = xm.shiftKey, this.multiple = mm.state.facet(am.o.allowMultipleSelections) && function(mm, xm) {
          let Qm = mm.state.facet(sx);
          return Qm.length ? Qm[0](xm) : km.mac ? xm.metaKey : xm.ctrlKey
        }(mm, xm), this.dragging = !(! function(mm, xm) {
          let {
            main: Qm
          } = mm.state.selection;
          if (Qm.empty) return !1;
          let am = Bm(mm.root);
          if (!am || 0 == am.rangeCount) return !0;
          let Xm = am.getRangeAt(0).getClientRects();
          for (let Om = 0; Om < Xm.length; Om++) {
            let mm = Xm[Om];
            if (mm.left <= xm.clientX && mm.right >= xm.clientX && mm.top <= xm.clientY && mm.bottom >= xm.clientY) return !0
          }
          return !1
        }(mm, xm) || 1 != Ta(xm)) && null
      }
      start(mm) {
        !1 === this.dragging && this.select(mm)
      }
      move(mm) {
        if (0 == mm.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (xm = this.startEvent, Qm = mm, Math.max(Math.abs(xm.clientX - Qm.clientX), Math.abs(xm.clientY - Qm.clientY)) < 10)) return;
        var xm, Qm;
        this.select(this.lastEvent = mm);
        let am = 0,
          Xm = 0,
          Om = 0,
          nm = 0,
          gm = this.view.win.innerWidth,
          Ym = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Om,
          right: gm
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: nm,
          bottom: Ym
        } = this.scrollParents.y.getBoundingClientRect());
        let cm = YQ(this.view);
        mm.clientX - cm.left <= Om + 6 ? am = -ba(Om - mm.clientX) : mm.clientX + cm.right >= gm - 6 && (am = ba(mm.clientX - gm)), mm.clientY - cm.top <= nm + 6 ? Xm = -ba(nm - mm.clientY) : mm.clientY + cm.bottom >= Ym - 6 && (Xm = ba(mm.clientY - Ym)), this.setScrollSpeed(am, Xm)
      }
      up(mm) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || mm.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let mm = this.view.contentDOM.ownerDocument;
        mm.removeEventListener("mousemove", this.move), mm.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(mm, xm) {
        this.scrollSpeed = {
          x: mm,
          y: xm
        }, mm || xm ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: mm,
          y: xm
        } = this.scrollSpeed;
        mm && this.scrollParents.x && (this.scrollParents.x.scrollLeft += mm, mm = 0), xm && this.scrollParents.y && (this.scrollParents.y.scrollTop += xm, xm = 0), (mm || xm) && this.view.win.scrollBy(mm, xm), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(mm) {
        let {
          view: xm
        } = this, Qm = jQ(this.atoms, this.style.get(mm, this.extend, this.multiple));
        !this.mustSelect && Qm.eq(xm.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Qm,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(mm) {
        mm.transactions.some((mm => mm.isUserEvent("input.type"))) ? this.destroy() : this.style.update(mm) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Da = Object.create(null),
      ua = Object.create(null),
      Pa = km.ie && km.ie_version < 15 || km.ios && km.webkit_version < 604;

    function ta(mm, xm, Qm) {
      for (let am of mm.facet(xm)) Qm = am(Qm, mm);
      return Qm
    }

    function Ja(mm, xm) {
      xm = ta(mm.state, Ix, xm);
      let Qm, {
          state: Xm
        } = mm,
        Om = 1,
        nm = Xm.toText(xm),
        gm = nm.lines == Xm.selection.iy.length;
      if (null != da && Xm.selection.iy.every((mm => mm.empty)) && da == nm.toString()) {
        let mm = -1;
        Qm = Xm.changeByRange((Qm => {
          let Ym = Xm.doc.lineAt(Qm.from);
          if (Ym.from == mm) return {
            range: Qm
          };
          mm = Ym.from;
          let cm = Xm.toText((gm ? nm.line(Om++).text : xm) + Xm.lineBreak);
          return {
            changes: {
              from: Ym.from,
              insert: cm
            },
            range: am.m.cursor(Qm.from + cm.length)
          }
        }))
      } else Qm = gm ? Xm.changeByRange((mm => {
        let xm = nm.line(Om++);
        return {
          changes: {
            from: mm.from,
            to: mm.to,
            insert: xm.text
          },
          range: am.m.cursor(mm.from + xm.length)
        }
      })) : Xm.replaceSelection(nm);
      mm.dispatch(Qm, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Aa(mm, xm, Qm, Xm) {
      if (1 == Xm) return am.m.cursor(xm, Qm);
      if (2 == Xm) return function(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Xm = mm.charCategorizer(xm),
          Om = mm.doc.lineAt(xm),
          nm = xm - Om.from;
        if (0 == Om.length) return am.m.cursor(xm);
        0 == nm ? Qm = 1 : nm == Om.length && (Qm = -1);
        let gm = nm,
          Ym = nm;
        Qm < 0 ? gm = (0, am.bb)(Om.text, nm, !1) : Ym = (0, am.bb)(Om.text, nm);
        let cm = Xm(Om.text.slice(gm, Ym));
        for (; gm > 0;) {
          let mm = (0, am.bb)(Om.text, gm, !1);
          if (Xm(Om.text.slice(mm, gm)) != cm) break;
          gm = mm
        }
        for (; Ym < Om.length;) {
          let mm = (0, am.bb)(Om.text, Ym);
          if (Xm(Om.text.slice(Ym, mm)) != cm) break;
          Ym = mm
        }
        return am.m.range(gm + Om.from, Ym + Om.from)
      }(mm.state, xm, Qm);
      {
        let Xm = mm.docView.lineAt(xm, Qm),
          Om = mm.state.doc.lineAt(Xm ? Xm.posAtEnd : xm),
          nm = Xm ? Xm.posAtStart : Om.from,
          gm = Xm ? Xm.posAtEnd : Om.to;
        return gm < mm.state.doc.length && gm == Om.to && gm++, am.m.range(nm, gm)
      }
    }
    ua.scroll = mm => {
      mm.inputState.lastScrollTop = mm.scrollDOM.scrollTop, mm.inputState.lastScrollLeft = mm.scrollDOM.scrollLeft
    }, ua.wheel = ua.mousewheel = mm => {
      mm.inputState.lastWheelEvent = Date.now()
    }, Da.keydown = (mm, xm) => (mm.inputState.setSelectionOrigin("select"), 27 == xm.keyCode && 0 != mm.inputState.tabFocusMode && (mm.inputState.tabFocusMode = Date.now() + 2e3), !1), ua.touchstart = (mm, xm) => {
      let Qm = mm.inputState,
        am = xm.targetTouches[0];
      Qm.lastTouchTime = Date.now(), am && (Qm.lastTouchX = am.clientX, Qm.lastTouchY = am.clientY), Qm.setSelectionOrigin("select.pointer")
    }, ua.touchmove = mm => {
      mm.inputState.setSelectionOrigin("select.pointer")
    }, Da.mousedown = (mm, xm) => {
      if (mm.observer.flush(), mm.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Qm = null;
      for (let am of mm.state.facet(fx))
        if (Qm = am(mm, xm), Qm) break;
      if (Qm || 0 != xm.button || (Qm = function(mm, xm) {
          let Qm = mm.posAndSideAtCoords({
              x: xm.clientX,
              y: xm.clientY
            }, !1),
            Xm = Ta(xm),
            Om = mm.state.selection;
          return {
            update(mm) {
              mm.docChanged && (Qm.pos = mm.changes.mapPos(Qm.pos), Om = Om.map(mm.changes))
            },
            get(xm, nm, gm) {
              let Ym, cm = mm.posAndSideAtCoords({
                  x: xm.clientX,
                  y: xm.clientY
                }, !1),
                Km = Aa(mm, cm.pos, cm.assoc, Xm);
              if (Qm.pos != cm.pos && !nm) {
                let xm = Aa(mm, Qm.pos, Qm.assoc, Xm),
                  Om = Math.min(xm.from, Km.from),
                  nm = Math.max(xm.to, Km.to);
                Km = Om < Km.from ? am.m.range(Om, nm, Km.assoc) : am.m.range(nm, Om, Km.assoc)
              }
              return nm ? Om.replaceRange(Om.main.extend(Km.from, Km.to, Km.assoc)) : gm && 1 == Xm && Om.iy.length > 1 && (Ym = function(mm, xm) {
                for (let Qm = 0; Qm < mm.iy.length; Qm++) {
                  let {
                    from: Xm,
                    to: Om
                  } = mm.iy[Qm];
                  if (Xm <= xm && Om >= xm) return am.m.create(mm.iy.slice(0, Qm).concat(mm.iy.slice(Qm + 1)), mm.mainIndex == Qm ? 0 : mm.mainIndex - (mm.mainIndex > Qm ? 1 : 0))
                }
                return null
              }(Om, cm.pos)) ? Ym : gm ? Om.addRange(Km) : am.m.create([Km])
            }
          }
        }(mm, xm)), Qm) {
        let am = !mm.hasFocus;
        mm.inputState.startMouseSelection(new Va(mm, xm, Qm, am)), am && mm.observer.ignore((() => {
          ax(mm.contentDOM);
          let xm = mm.root.activeElement;
          xm && !xm.contains(mm.contentDOM) && xm.blur()
        }));
        let Xm = mm.inputState.mouseSelection;
        if (Xm) return Xm.start(xm), !1 === Xm.dragging
      } else mm.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Za = km.ie && km.ie_version <= 11;
    let ka = null,
      oa = 0,
      Sa = 0;

    function Ta(mm) {
      if (!Za) return mm.detail;
      let xm = ka,
        Qm = Sa;
      return ka = mm, Sa = Date.now(), oa = !xm || Qm > Date.now() - 400 && Math.abs(xm.clientX - mm.clientX) < 2 && Math.abs(xm.clientY - mm.clientY) < 2 ? (oa + 1) % 3 : 1
    }

    function ra(mm, xm, Qm, am) {
      if (!(Qm = ta(mm.state, Ix, Qm))) return;
      let Xm = mm.posAtCoords({
          x: xm.clientX,
          y: xm.clientY
        }, !1),
        {
          draggedContent: Om
        } = mm.inputState,
        nm = am && Om && function(mm, xm) {
          let Qm = mm.state.facet(Gx);
          return Qm.length ? Qm[0](xm) : km.mac ? !xm.altKey : !xm.ctrlKey
        }(mm, xm) ? {
          from: Om.from,
          to: Om.to
        } : null,
        gm = {
          from: Xm,
          insert: Qm
        },
        Ym = mm.state.changes(nm ? [nm, gm] : gm);
      mm.focus(), mm.dispatch({
        changes: Ym,
        selection: {
          anchor: Ym.mapPos(Xm, -1),
          head: Ym.mapPos(Xm, 1)
        },
        userEvent: nm ? "move.drop" : "input.drop"
      }), mm.inputState.draggedContent = null
    }
    Da.dragstart = (mm, xm) => {
      let {
        selection: {
          main: Qm
        }
      } = mm.state;
      if (xm.target.draggable) {
        let Xm = mm.docView.tile.nearest(xm.target);
        if (Xm && Xm.isWidget()) {
          let mm = Xm.posAtStart,
            xm = mm + Xm.length;
          (mm >= Qm.to || xm <= Qm.from) && (Qm = am.m.range(mm, xm))
        }
      }
      let {
        inputState: Xm
      } = mm;
      return Xm.mouseSelection && (Xm.mouseSelection.dragging = !0), Xm.draggedContent = Qm, xm.dataTransfer && (xm.dataTransfer.setData("Text", ta(mm.state, Ex, mm.state.sliceDoc(Qm.from, Qm.to))), xm.dataTransfer.effectAllowed = "copyMove"), !1
    }, Da.dragend = mm => (mm.inputState.draggedContent = null, !1), Da.drop = (mm, xm) => {
      if (!xm.dataTransfer) return !1;
      if (mm.state.readOnly) return !0;
      let Qm = xm.dataTransfer.files;
      if (Qm && Qm.length) {
        let am = Array(Qm.length),
          Xm = 0,
          Om = () => {
            ++Xm == Qm.length && ra(mm, xm, am.filter((mm => null != mm)).join(mm.state.lineBreak), !1)
          };
        for (let mm = 0; mm < Qm.length; mm++) {
          let xm = new FileReader;
          xm.onerror = Om, xm.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(xm.result) || (am[mm] = xm.result), Om()
          }, xm.readAsText(Qm[mm])
        }
        return !0
      } {
        let Qm = xm.dataTransfer.getData("Text");
        if (Qm) return ra(mm, xm, Qm, !0), !0
      }
      return !1
    }, Da.paste = (mm, xm) => {
      if (mm.state.readOnly) return !0;
      mm.observer.flush();
      let Qm = Pa ? null : xm.clipboardData;
      return Qm ? (Ja(mm, Qm.getData("text/plain") || Qm.getData("text/uri-list")), !0) : (function(mm) {
        let xm = mm.dom.parentNode;
        if (!xm) return;
        let Qm = xm.appendChild(document.createElement("textarea"));
        Qm.style.cssText = "position: fixed; left: -10000px; top: 10px", Qm.focus(), setTimeout((() => {
          mm.focus(), Qm.remove(), Ja(mm, Qm.value)
        }), 50)
      }(mm), !1)
    };
    let da = null;
    Da.copy = Da.cut = (mm, xm) => {
      if (!lm(mm.contentDOM, mm.observer.selectionRange)) return !1;
      let {
        text: Qm,
        iy: am,
        linewise: Xm
      } = function(mm) {
        let xm = [],
          Qm = [],
          am = !1;
        for (let Xm of mm.selection.iy) Xm.empty || (xm.push(mm.sliceDoc(Xm.from, Xm.to)), Qm.push(Xm));
        if (!xm.length) {
          let Xm = -1;
          for (let {
              from: am
            }
            of mm.selection.iy) {
            let Om = mm.doc.lineAt(am);
            Om.number > Xm && (xm.push(Om.text), Qm.push({
              from: Om.from,
              to: Math.min(mm.doc.length, Om.to + 1)
            })), Xm = Om.number
          }
          am = !0
        }
        return {
          text: ta(mm, Ex, xm.join(mm.lineBreak)),
          iy: Qm,
          linewise: am
        }
      }(mm.state);
      if (!Qm && !Xm) return !1;
      da = Xm ? Qm : null, "cut" != xm.type || mm.state.readOnly || mm.dispatch({
        changes: am,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Om = Pa ? null : xm.clipboardData;
      return Om ? (Om.clearData(), Om.setData("text/plain", Qm), !0) : (function(mm, xm) {
        let Qm = mm.dom.parentNode;
        if (!Qm) return;
        let am = Qm.appendChild(document.createElement("textarea"));
        am.style.cssText = "position: fixed; left: -10000px; top: 10px", am.value = xm, am.focus(), am.selectionEnd = xm.length, am.selectionStart = 0, setTimeout((() => {
          am.remove(), mm.focus()
        }), 50)
      }(mm, Qm), !1)
    };
    const sa = am.e.define();

    function Ga(mm, xm) {
      let Qm = [];
      for (let am of mm.facet(wx)) {
        let Xm = am(mm, xm);
        Xm && Qm.push(Xm)
      }
      return Qm.length ? mm.update({
        effects: Qm,
        annotations: sa.of(!0)
      }) : null
    }

    function fa(mm) {
      setTimeout((() => {
        let xm = mm.hasFocus;
        if (xm != mm.inputState.notifiedFocused) {
          let Qm = Ga(mm.state, xm);
          Qm ? mm.dispatch(Qm) : mm.update([])
        }
      }), 10)
    }
    ua.focus = mm => {
      mm.inputState.lastFocusTime = Date.now(), mm.scrollDOM.scrollTop || !mm.inputState.lastScrollTop && !mm.inputState.lastScrollLeft || (mm.scrollDOM.scrollTop = mm.inputState.lastScrollTop, mm.scrollDOM.scrollLeft = mm.inputState.lastScrollLeft), fa(mm)
    }, ua.blur = mm => {
      mm.observer.clearSelectionRange(), fa(mm)
    }, ua.compositionstart = ua.compositionupdate = mm => {
      mm.observer.editContext || (null == mm.inputState.compositionFirstChange && (mm.inputState.compositionFirstChange = !0), mm.inputState.composing < 0 && (mm.inputState.composing = 0))
    }, ua.compositionend = mm => {
      mm.observer.editContext || (mm.inputState.composing = -1, mm.inputState.compositionEndedAt = Date.now(), mm.inputState.compositionPendingKey = !0, mm.inputState.compositionPendingChange = mm.observer.pendingRecords().length > 0, mm.inputState.compositionFirstChange = null, km.chrome && km.android ? mm.observer.flushSoon() : mm.inputState.compositionPendingChange ? Promise.resolve().then((() => mm.observer.flush())) : setTimeout((() => {
        mm.inputState.composing < 0 && mm.docView.hasComposition && mm.update([])
      }), 50))
    }, ua.contextmenu = mm => {
      mm.inputState.lastContextMenu = Date.now()
    }, Da.beforeinput = (mm, xm) => {
      var Qm, am;
      if ("insertText" != xm.inputType && "insertCompositionText" != xm.inputType || (mm.inputState.insertingText = xm.data, mm.inputState.insertingTextAt = Date.now()), "insertReplacementText" == xm.inputType && mm.observer.editContext) {
        let am = null === (Qm = xm.dataTransfer) || void 0 === Qm ? void 0 : Qm.getData("text/plain"),
          Xm = xm.getTargetRanges();
        if (am && Xm.length) {
          let xm = Xm[0],
            Qm = mm.posAtDOM(xm.startContainer, xm.startOffset),
            Om = mm.posAtDOM(xm.endContainer, xm.endOffset);
          return na(mm, {
            from: Qm,
            to: Om,
            insert: mm.state.toText(am)
          }, null), !0
        }
      }
      let Xm;
      if (km.chrome && km.android && (Xm = ya.find((mm => mm.inputType == xm.inputType))) && (mm.observer.delayAndroidKey(Xm.key, Xm.keyCode), "Backspace" == Xm.key || "Delete" == Xm.key)) {
        let xm = (null === (am = window.visualViewport) || void 0 === am ? void 0 : am.height) || 0;
        setTimeout((() => {
          var Qm;
          ((null === (Qm = window.visualViewport) || void 0 === Qm ? void 0 : Qm.height) || 0) > xm + 10 && mm.hasFocus && (mm.contentDOM.blur(), mm.focus())
        }), 100)
      }
      return km.ios && "deleteContentForward" == xm.inputType && mm.observer.flushSoon(), km.safari && "insertText" == xm.inputType && mm.inputState.composing >= 0 && setTimeout((() => ua.compositionend(mm, xm)), 20), !1
    };
    const ha = new Set;
    const Ua = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let Na = !1;

    function wa() {
      Na = !1
    }
    class Ia {
      constructor(mm) {
        this.lineWrapping = mm, this.doc = am.L.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(mm, xm) {
        let Qm = this.doc.lineAt(xm).number - this.doc.lineAt(mm).number + 1;
        return this.lineWrapping && (Qm += Math.max(0, Math.ceil((xm - mm - Qm * this.lineLength * .5) / this.lineLength))), this.lineHeight * Qm
      }
      heightForLine(mm) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((mm - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(mm) {
        return this.doc = mm, this
      }
      mustRefreshForWrapping(mm) {
        return Ua.indexOf(mm) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(mm) {
        let xm = !1;
        for (let Qm = 0; Qm < mm.length; Qm++) {
          let am = mm[Qm];
          am < 0 ? Qm++ : this.heightSamples[Math.floor(10 * am)] || (xm = !0, this.heightSamples[Math.floor(10 * am)] = !0)
        }
        return xm
      }
      refresh(mm, xm, Qm, am, Xm, Om) {
        let nm = Ua.indexOf(mm) > -1,
          gm = Math.abs(xm - this.lineHeight) > .3 || this.lineWrapping != nm || Math.abs(Qm - this.charWidth) > .1;
        if (this.lineWrapping = nm, this.lineHeight = xm, this.charWidth = Qm, this.textHeight = am, this.lineLength = Xm, gm) {
          this.heightSamples = {};
          for (let mm = 0; mm < Om.length; mm++) {
            let xm = Om[mm];
            xm < 0 ? mm++ : this.heightSamples[Math.floor(10 * xm)] = !0
          }
        }
        return gm
      }
    }
    class Ea {
      constructor(mm, xm) {
        this.from = mm, this.heights = xm, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Ba {
      constructor(mm, xm, Qm, am, Xm) {
        this.from = mm, this.length = xm, this.top = Qm, this.height = am, this._content = Xm
      }
      get type() {
        return "number" == typeof this._content ? Gm.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Nm ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(mm) {
        let xm = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(mm._content) ? mm._content : [mm]);
        return new Ba(this.from, this.length + mm.length, this.top, this.height + mm.height, xm)
      }
    }
    var pa = function(mm) {
      return mm[mm.ByPos = 0] = "ByPos", mm[mm.ByHeight = 1] = "ByHeight", mm[mm.ByPosNoHeight = 2] = "ByPosNoHeight", mm
    }(pa || (pa = {}));
    const la = .001;
    class Ma {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = mm, this.height = xm, this.flags = Qm
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(mm) {
        this.flags = (mm ? 2 : 0) | -3 & this.flags
      }
      setHeight(mm) {
        this.height != mm && (Math.abs(this.height - mm) > la && (Na = !0), this.height = mm)
      }
      replace(mm, xm, Qm) {
        return Ma.of(Qm)
      }
      decomposeLeft(mm, xm) {
        xm.push(this)
      }
      decomposeRight(mm, xm) {
        xm.push(this)
      }
      applyChanges(mm, xm, Qm, am) {
        let Xm = this,
          Om = Qm.doc;
        for (let nm = am.length - 1; nm >= 0; nm--) {
          let {
            fromA: gm,
            toA: Ym,
            fromB: cm,
            toB: Km
          } = am[nm], ym = Xm.lineAt(gm, pa.ByPosNoHeight, Qm.setDoc(xm), 0, 0), em = ym.to >= Ym ? ym : Xm.lineAt(Ym, pa.ByPosNoHeight, Qm, 0, 0);
          for (Km += em.to - Ym, Ym = em.to; nm > 0 && ym.from <= am[nm - 1].toA;) gm = am[nm - 1].fromA, cm = am[nm - 1].fromB, nm--, gm < ym.from && (ym = Xm.lineAt(gm, pa.ByPosNoHeight, Qm, 0, 0));
          cm += ym.from - gm, gm = ym.from;
          let Fm = Ra.build(Qm.setDoc(Om), mm, cm, Km);
          Xm = ia(Xm, Xm.replace(gm, Ym, Fm))
        }
        return Xm.updateHeight(Qm, 0)
      }
      static empty() {
        return new qa(0, 0, 0)
      }
      static of (mm) {
        if (1 == mm.length) return mm[0];
        let xm = 0,
          Qm = mm.length,
          am = 0,
          Xm = 0;
        for (;;)
          if (xm == Qm)
            if (am > 2 * Xm) {
              let Xm = mm[xm - 1];
              Xm.break ? mm.splice(--xm, 1, Xm.left, null, Xm.right) : mm.splice(--xm, 1, Xm.left, Xm.right), Qm += 1 + Xm.break, am -= Xm.size
            } else {
              if (!(Xm > 2 * am)) break;
              {
                let xm = mm[Qm];
                xm.break ? mm.splice(Qm, 1, xm.left, null, xm.right) : mm.splice(Qm, 1, xm.left, xm.right), Qm += 2 + xm.break, Xm -= xm.size
              }
            }
        else if (am < Xm) {
          let Qm = mm[xm++];
          Qm && (am += Qm.size)
        } else {
          let xm = mm[--Qm];
          xm && (Xm += xm.size)
        }
        let Om = 0;
        return null == mm[xm - 1] ? (Om = 1, xm--) : null == mm[xm] && (Om = 1, Qm++), new La(Ma.of(mm.slice(0, xm)), Om, Ma.of(mm.slice(Qm)))
      }
    }

    function ia(mm, xm) {
      return mm == xm ? mm : (mm.constructor != xm.constructor && (Na = !0), xm)
    }
    Ma.prototype.size = 1;
    const Wa = fm.replace({});
    class ja extends Ma {
      constructor(mm, xm, Qm) {
        super(mm, xm), this.deco = Qm, this.spaceAbove = 0
      }
      mainBlock(mm, xm) {
        return new Ba(xm, this.length, mm + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(mm, xm, Qm, am) {
        return this.spaceAbove && mm < Qm + this.spaceAbove ? new Ba(am, 0, Qm, this.spaceAbove, Wa) : this.mainBlock(Qm, am)
      }
      lineAt(mm, xm, Qm, am, Xm) {
        let Om = this.mainBlock(am, Xm);
        return this.spaceAbove ? this.blockAt(0, Qm, am, Xm).join(Om) : Om
      }
      forEachLine(mm, xm, Qm, am, Xm, Om) {
        mm <= Xm + this.length && xm >= Xm && Om(this.lineAt(0, pa.ByPos, Qm, am, Xm))
      }
      setMeasuredHeight(mm) {
        let xm = mm.heights[mm.index++];
        xm < 0 ? (this.spaceAbove = -xm, xm = mm.heights[mm.index++]) : this.spaceAbove = 0, this.setHeight(xm)
      }
      updateHeight(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qm = arguments.length > 3 ? arguments[3] : void 0;
        return Qm && Qm.from <= xm && Qm.more && this.setMeasuredHeight(Qm), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class qa extends ja {
      constructor(mm, xm, Qm) {
        super(mm, xm, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Qm
      }
      mainBlock(mm, xm) {
        return new Ba(xm, this.length, mm + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(mm, xm, Qm) {
        let am = Qm[0];
        return 1 == Qm.length && (am instanceof qa || am instanceof za && 4 & am.flags) && Math.abs(this.length - am.length) < 10 ? (am instanceof za ? am = new qa(am.length, this.height, this.spaceAbove) : am.height = this.height, this.outdated || (am.outdated = !1), am) : Ma.of(Qm)
      }
      updateHeight(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          am = arguments.length > 3 ? arguments[3] : void 0;
        return am && am.from <= xm && am.more ? this.setMeasuredHeight(am) : (Qm || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, mm.heightForLine(this.length - this.collapsed)) + this.breaks * mm.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class za extends Ma {
      constructor(mm) {
        super(mm, 0)
      }
      heightMetrics(mm, xm) {
        let Qm, am = mm.doc.lineAt(xm).number,
          Xm = mm.doc.lineAt(xm + this.length).number,
          Om = Xm - am + 1,
          nm = 0;
        if (mm.lineWrapping) {
          let xm = Math.min(this.height, mm.lineHeight * Om);
          Qm = xm / Om, this.length > Om + 1 && (nm = (this.height - xm) / (this.length - Om - 1))
        } else Qm = this.height / Om;
        return {
          firstLine: am,
          lastLine: Xm,
          perLine: Qm,
          perChar: nm
        }
      }
      blockAt(mm, xm, Qm, am) {
        let {
          firstLine: Xm,
          lastLine: Om,
          perLine: nm,
          perChar: gm
        } = this.heightMetrics(xm, am);
        if (xm.lineWrapping) {
          let Xm = am + (mm < xm.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (mm - Qm) / this.height)) * this.length)),
            Om = xm.doc.lineAt(Xm),
            Ym = nm + Om.length * gm,
            cm = Math.max(Qm, mm - Ym / 2);
          return new Ba(Om.from, Om.length, cm, Ym, 0)
        } {
          let am = Math.max(0, Math.min(Om - Xm, Math.floor((mm - Qm) / nm))),
            {
              from: gm,
              length: Ym
            } = xm.doc.line(Xm + am);
          return new Ba(gm, Ym, Qm + nm * am, nm, 0)
        }
      }
      lineAt(mm, xm, Qm, am, Xm) {
        if (xm == pa.ByHeight) return this.blockAt(mm, Qm, am, Xm);
        if (xm == pa.ByPosNoHeight) {
          let {
            from: xm,
            to: am
          } = Qm.doc.lineAt(mm);
          return new Ba(xm, am - xm, 0, 0, 0)
        }
        let {
          firstLine: Om,
          perLine: nm,
          perChar: gm
        } = this.heightMetrics(Qm, Xm), Ym = Qm.doc.lineAt(mm), cm = nm + Ym.length * gm, Km = Ym.number - Om, ym = am + nm * Km + gm * (Ym.from - Xm - Km);
        return new Ba(Ym.from, Ym.length, Math.max(am, Math.min(ym, am + this.height - cm)), cm, 0)
      }
      forEachLine(mm, xm, Qm, am, Xm, Om) {
        mm = Math.max(mm, Xm), xm = Math.min(xm, Xm + this.length);
        let {
          firstLine: nm,
          perLine: gm,
          perChar: Ym
        } = this.heightMetrics(Qm, Xm);
        for (let cm = mm, Km = am; cm <= xm;) {
          let xm = Qm.doc.lineAt(cm);
          if (cm == mm) {
            let Qm = xm.number - nm;
            Km += gm * Qm + Ym * (mm - Xm - Qm)
          }
          let am = gm + Ym * xm.length;
          Om(new Ba(xm.from, xm.length, Km, am, 0)), Km += am, cm = xm.to + 1
        }
      }
      replace(mm, xm, Qm) {
        let am = this.length - xm;
        if (am > 0) {
          let mm = Qm[Qm.length - 1];
          mm instanceof za ? Qm[Qm.length - 1] = new za(mm.length + am) : Qm.push(null, new za(am - 1))
        }
        if (mm > 0) {
          let xm = Qm[0];
          xm instanceof za ? Qm[0] = new za(mm + xm.length) : Qm.unshift(new za(mm - 1), null)
        }
        return Ma.of(Qm)
      }
      decomposeLeft(mm, xm) {
        xm.push(new za(mm - 1), null)
      }
      decomposeRight(mm, xm) {
        xm.push(null, new za(this.length - mm - 1))
      }
      updateHeight(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          am = arguments.length > 3 ? arguments[3] : void 0,
          Xm = xm + this.length;
        if (am && am.from <= xm + this.length && am.more) {
          let Qm = [],
            Om = Math.max(xm, am.from),
            nm = -1;
          for (am.from > xm && Qm.push(new za(am.from - xm - 1).updateHeight(mm, xm)); Om <= Xm && am.more;) {
            let xm = mm.doc.lineAt(Om).length;
            Qm.length && Qm.push(null);
            let Xm = am.heights[am.index++],
              gm = 0;
            Xm < 0 && (gm = -Xm, Xm = am.heights[am.index++]), -1 == nm ? nm = Xm : Math.abs(Xm - nm) >= la && (nm = -2);
            let Ym = new qa(xm, Xm, gm);
            Ym.outdated = !1, Qm.push(Ym), Om += xm + 1
          }
          Om <= Xm && Qm.push(null, new za(Xm - Om).updateHeight(mm, Om));
          let gm = Ma.of(Qm);
          return (nm < 0 || Math.abs(gm.height - this.height) >= la || Math.abs(nm - this.heightMetrics(mm, xm).perLine) >= la) && (Na = !0), ia(this, gm)
        }
        return (Qm || this.outdated) && (this.setHeight(mm.heightForGap(xm, xm + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class La extends Ma {
      constructor(mm, xm, Qm) {
        super(mm.length + xm + Qm.length, mm.height + Qm.height, xm | (mm.outdated || Qm.outdated ? 2 : 0)), this.left = mm, this.right = Qm, this.size = mm.size + Qm.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(mm, xm, Qm, am) {
        let Xm = Qm + this.left.height;
        return mm < Xm ? this.left.blockAt(mm, xm, Qm, am) : this.right.blockAt(mm, xm, Xm, am + this.left.length + this.break)
      }
      lineAt(mm, xm, Qm, am, Xm) {
        let Om = am + this.left.height,
          nm = Xm + this.left.length + this.break,
          gm = xm == pa.ByHeight ? mm < Om : mm < nm,
          Ym = gm ? this.left.lineAt(mm, xm, Qm, am, Xm) : this.right.lineAt(mm, xm, Qm, Om, nm);
        if (this.break || (gm ? Ym.to < nm : Ym.from > nm)) return Ym;
        let cm = xm == pa.ByPosNoHeight ? pa.ByPosNoHeight : pa.ByPos;
        return gm ? Ym.join(this.right.lineAt(nm, cm, Qm, Om, nm)) : this.left.lineAt(nm, cm, Qm, am, Xm).join(Ym)
      }
      forEachLine(mm, xm, Qm, am, Xm, Om) {
        let nm = am + this.left.height,
          gm = Xm + this.left.length + this.break;
        if (this.break) mm < gm && this.left.forEachLine(mm, xm, Qm, am, Xm, Om), xm >= gm && this.right.forEachLine(mm, xm, Qm, nm, gm, Om);
        else {
          let Ym = this.lineAt(gm, pa.ByPos, Qm, am, Xm);
          mm < Ym.from && this.left.forEachLine(mm, Ym.from - 1, Qm, am, Xm, Om), Ym.to >= mm && Ym.from <= xm && Om(Ym), xm > Ym.to && this.right.forEachLine(Ym.to + 1, xm, Qm, nm, gm, Om)
        }
      }
      replace(mm, xm, Qm) {
        let am = this.left.length + this.break;
        if (xm < am) return this.balanced(this.left.replace(mm, xm, Qm), this.right);
        if (mm > this.left.length) return this.balanced(this.left, this.right.replace(mm - am, xm - am, Qm));
        let Xm = [];
        mm > 0 && this.decomposeLeft(mm, Xm);
        let Om = Xm.length;
        for (let nm of Qm) Xm.push(nm);
        if (mm > 0 && Ca(Xm, Om - 1), xm < this.length) {
          let mm = Xm.length;
          this.decomposeRight(xm, Xm), Ca(Xm, mm)
        }
        return Ma.of(Xm)
      }
      decomposeLeft(mm, xm) {
        let Qm = this.left.length;
        if (mm <= Qm) return this.left.decomposeLeft(mm, xm);
        xm.push(this.left), this.break && (Qm++, mm >= Qm && xm.push(null)), mm > Qm && this.right.decomposeLeft(mm - Qm, xm)
      }
      decomposeRight(mm, xm) {
        let Qm = this.left.length,
          am = Qm + this.break;
        if (mm >= am) return this.right.decomposeRight(mm - am, xm);
        mm < Qm && this.left.decomposeRight(mm, xm), this.break && mm < am && xm.push(null), xm.push(this.right)
      }
      balanced(mm, xm) {
        return mm.size > 2 * xm.size || xm.size > 2 * mm.size ? Ma.of(this.break ? [mm, null, xm] : [mm, xm]) : (this.left = ia(this.left, mm), this.right = ia(this.right, xm), this.setHeight(mm.height + xm.height), this.outdated = mm.outdated || xm.outdated, this.size = mm.size + xm.size, this.length = mm.length + this.break+xm.length, this)
      }
      updateHeight(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          am = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Xm,
            right: Om
          } = this,
          nm = xm + Xm.length + this.break,
          gm = null;
        return am && am.from <= xm + Xm.length && am.more ? gm = Xm = Xm.updateHeight(mm, xm, Qm, am) : Xm.updateHeight(mm, xm, Qm), am && am.from <= nm + Om.length && am.more ? gm = Om = Om.updateHeight(mm, nm, Qm, am) : Om.updateHeight(mm, nm, Qm), gm ? this.balanced(Xm, Om) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Ca(mm, xm) {
      let Qm, am;
      null == mm[xm] && (Qm = mm[xm - 1]) instanceof za && (am = mm[xm + 1]) instanceof za && mm.splice(xm - 1, 3, new za(Qm.length + 1 + am.length))
    }
    class Ra {
      constructor(mm, xm) {
        this.pos = mm, this.oracle = xm, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = mm
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(mm, xm) {
        if (this.lineStart > -1) {
          let mm = Math.min(xm, this.lineEnd),
            Qm = this.nodes[this.nodes.length - 1];
          Qm instanceof qa ? Qm.length += mm - this.pos : (mm > this.pos || !this.isCovered) && this.nodes.push(new qa(mm - this.pos, -1, 0)), this.writtenTo = mm, xm > mm && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = xm
      }
      point(mm, xm, Qm) {
        if (mm < xm || Qm.heightRelevant) {
          let am = Qm.widget ? Qm.widget.estimatedHeight : 0,
            Xm = Qm.widget ? Qm.widget.lineBreaks : 0;
          am < 0 && (am = this.oracle.lineHeight);
          let Om = xm - mm;
          Qm.block ? this.addBlock(new ja(Om, am, Qm)) : (Om || Xm || am >= 5) && this.addLineDeco(am, Xm, Om)
        } else xm > mm && this.span(mm, xm);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: mm,
          to: xm
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = mm, this.lineEnd = xm, this.writtenTo < mm && ((this.writtenTo < mm - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, mm - 1)), this.nodes.push(null)), this.pos > mm && this.nodes.push(new qa(this.pos - mm, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(mm, xm) {
        let Qm = new za(xm - mm);
        return this.oracle.doc.lineAt(mm).to == xm && (Qm.flags |= 4), Qm
      }
      ensureLine() {
        this.enterLine();
        let mm = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (mm instanceof qa) return mm;
        let xm = new qa(0, -1, 0);
        return this.nodes.push(xm), xm
      }
      addBlock(mm) {
        this.enterLine();
        let xm = mm.deco;
        xm && xm.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(mm), this.writtenTo = this.pos = this.pos + mm.length, xm && xm.endSide > 0 && (this.covering = mm)
      }
      addLineDeco(mm, xm, Qm) {
        let am = this.ensureLine();
        am.length += Qm, am.collapsed += Qm, am.widgetHeight = Math.max(am.widgetHeight, mm), am.breaks += xm, this.writtenTo = this.pos = this.pos + Qm
      }
      finish(mm) {
        let xm = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || xm instanceof qa || this.isCovered ? (this.writtenTo < this.pos || null == xm) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new qa(0, -1, 0));
        let Qm = mm;
        for (let am of this.nodes) am instanceof qa && am.updateHeight(this.oracle, Qm), Qm += am ? am.length : 1;
        return this.nodes
      }
      static build(mm, xm, Qm, Xm) {
        let Om = new Ra(Qm, mm);
        return am.C.spans(xm, Qm, Xm, Om, 0), Om.finish(Qm)
      }
    }
    class Ha {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(mm, xm, Qm, am) {
        (mm < xm || Qm && Qm.heightRelevant || am && am.heightRelevant) && Im(mm, xm, this.changes, 5)
      }
    }

    function mX(mm, xm) {
      let Qm = mm.getBoundingClientRect(),
        am = mm.ownerDocument,
        Xm = am.defaultView || window,
        Om = Math.max(0, Qm.left),
        nm = Math.min(Xm.innerWidth, Qm.right),
        gm = Math.max(0, Qm.top),
        Ym = Math.min(Xm.innerHeight, Qm.bottom);
      for (let cm = mm.parentNode; cm && cm != am.body;)
        if (1 == cm.nodeType) {
          let xm = cm,
            Qm = window.getComputedStyle(xm);
          if ((xm.scrollHeight > xm.clientHeight || xm.scrollWidth > xm.clientWidth) && "visible" != Qm.overflow) {
            let Qm = xm.getBoundingClientRect();
            Om = Math.max(Om, Qm.left), nm = Math.min(nm, Qm.right), gm = Math.max(gm, Qm.top), Ym = Math.min(cm == mm.parentNode ? Xm.innerHeight : Ym, Qm.bottom)
          }
          cm = "absolute" == Qm.position || "fixed" == Qm.position ? xm.offsetParent : xm.parentNode
        } else {
          if (11 != cm.nodeType) break;
          cm = cm.host
        } return {
        left: Om - Qm.left,
        right: Math.max(Om, nm) - Qm.left,
        top: gm - (Qm.top + xm),
        bottom: Math.max(gm, Ym) - (Qm.top + xm)
      }
    }

    function xX(mm, xm) {
      let Qm = mm.getBoundingClientRect();
      return {
        left: 0,
        right: Qm.right - Qm.left,
        top: xm,
        bottom: Qm.bottom - (Qm.top + xm)
      }
    }
    class QX {
      constructor(mm, xm, Qm, am) {
        this.from = mm, this.to = xm, this.size = Qm, this.displaySize = am
      }
      static same(mm, xm) {
        if (mm.length != xm.length) return !1;
        for (let Qm = 0; Qm < mm.length; Qm++) {
          let am = mm[Qm],
            Xm = xm[Qm];
          if (am.from != Xm.from || am.to != Xm.to || am.size != Xm.size) return !1
        }
        return !0
      }
      draw(mm, xm) {
        return fm.replace({
          widget: new aX(this.displaySize * (xm ? mm.scaleY : mm.scaleX), xm)
        }).range(this.from, this.to)
      }
    }
    class aX extends sm {
      constructor(mm, xm) {
        super(), this.size = mm, this.vertical = xm
      }
      eq(mm) {
        return mm.size == this.size && mm.vertical == this.vertical
      }
      toDOM() {
        let mm = document.createElement("div");
        return this.vertical ? mm.style.height = this.size + "px" : (mm.style.width = this.size + "px", mm.style.height = "2px", mm.style.display = "inline-block"), mm
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class XX {
      constructor(mm, xm) {
        this.view = mm, this.state = xm, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = YX, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = cx.LTR, this.yxm = [], this.mustEnforceCursorAssoc = !1;
        let Qm = xm.facet(mQ).some((mm => "function" != typeof mm && "cm-lineWrapping" == mm.class));
        this.heightOracle = new Ia(Qm), this.stateDeco = vX(xm), this.heightMap = Ma.empty().applyChanges(this.stateDeco, am.L.empty, this.heightOracle.setDoc(xm.doc), [new cQ(0, 0, 0, xm.doc.length)]);
        for (let am = 0; am < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); am++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = fm.set(this.lineGaps.map((mm => mm.draw(this, !1)))), this.scrollParent = mm.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let mm = [this.viewport],
          {
            main: xm
          } = this.state.selection;
        for (let Qm = 0; Qm <= 1; Qm++) {
          let am = Qm ? xm.head : xm.anchor;
          if (!mm.some((mm => {
              let {
                from: xm,
                to: Qm
              } = mm;
              return am >= xm && am <= Qm
            }))) {
            let {
              from: xm,
              to: Qm
            } = this.lineBlockAt(am);
            mm.push(new OX(xm, Qm))
          }
        }
        return this.viewports = mm.sort(((mm, xm) => mm.from - xm.from)), this.updateScaler()
      }
      updateScaler() {
        let mm = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? YX : new cX(this.heightOracle, this.heightMap, this.viewports), mm.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (mm => {
          this.viewportLines.push(KX(mm, this.scaler))
        }))
      }
      update(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = mm.state;
        let Qm = this.stateDeco;
        this.stateDeco = vX(this.state);
        let Xm = mm.changedRanges,
          Om = cQ.extendWithRanges(Xm, function(mm, xm, Qm) {
            let Xm = new Ha;
            return am.C.compare(mm, xm, Qm, Xm, 0), Xm.changes
          }(Qm, this.stateDeco, mm ? mm.changes : am.ChangeSet.empty(this.state.doc.length))),
          nm = this.heightMap.height,
          gm = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        wa(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, mm.startState.doc, this.heightOracle.setDoc(this.state.doc), Om), (this.heightMap.height != nm || Na) && (mm.flags |= 2), gm ? (this.scrollAnchorPos = mm.changes.mapPos(gm.from, -1), this.scrollAnchorHeight = gm.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = nm);
        let Ym = Om.length ? this.mapViewport(this.viewport, mm.changes) : this.viewport;
        (xm && (xm.range.head < Ym.from || xm.range.head > Ym.to) || !this.viewportIsAppropriate(Ym)) && (Ym = this.getViewport(0, xm));
        let cm = Ym.from != this.viewport.from || Ym.to != this.viewport.to;
        this.viewport = Ym, mm.flags |= this.updateForViewport(), (cm || !mm.changes.empty || 2 & mm.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, mm.changes))), mm.flags |= this.computeVisibleRanges(mm.changes), xm && (this.scrollTarget = xm), !this.mustEnforceCursorAssoc && (mm.selectionSet || mm.focusChanged) && mm.view.lineWrapping && mm.state.selection.main.empty && mm.state.selection.main.assoc && !mm.state.facet(px) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: mm
        } = this, xm = mm.contentDOM, Qm = window.getComputedStyle(xm), Xm = this.heightOracle, Om = Qm.whiteSpace;
        this.defaultTextDirection = "rtl" == Qm.direction ? cx.RTL : cx.LTR;
        let nm = this.heightOracle.mustRefreshForWrapping(Om) || "refresh" === this.mustMeasureContent,
          gm = xm.getBoundingClientRect(),
          Ym = nm || this.mustMeasureContent || this.contentDOMHeight != gm.height;
        this.contentDOMHeight = gm.height, this.mustMeasureContent = !1;
        let cm = 0,
          Km = 0;
        if (gm.width && gm.height) {
          let {
            scaleX: mm,
            scaleY: Qm
          } = Rm(xm, gm);
          (mm > .005 && Math.abs(this.scaleX - mm) > .005 || Qm > .005 && Math.abs(this.scaleY - Qm) > .005) && (this.scaleX = mm, this.scaleY = Qm, cm |= 16, nm = Ym = !0)
        }
        let ym = (parseInt(Qm.paddingTop) || 0) * this.scaleY,
          em = (parseInt(Qm.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == ym && this.paddingBottom == em || (this.paddingTop = ym, this.paddingBottom = em, cm |= 18), this.editorWidth != mm.scrollDOM.clientWidth && (Xm.lineWrapping && (Ym = !0), this.editorWidth = mm.scrollDOM.clientWidth, cm |= 16);
        let Fm = Hm(this.view.contentDOM, !1).y;
        Fm != this.scrollParent && (this.scrollParent = Fm, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let bm = this.getScrollOffset();
        this.scrollOffset != bm && (this.scrollAnchorHeight = -1, this.scrollOffset = bm), this.scrolledToBottom = nx(this.scrollParent || mm.win);
        let Vm = (this.printing ? xX : mX)(xm, this.paddingTop),
          Dm = Vm.top - this.pixelViewport.top,
          um = Vm.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Vm;
        let Pm = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (Pm != this.inView && (this.inView = Pm, Pm && (Ym = !0)), !this.inView && !this.scrollTarget && ! function(mm) {
            let xm = mm.getBoundingClientRect(),
              Qm = mm.ownerDocument.defaultView || window;
            return xm.left < Qm.innerWidth && xm.right > 0 && xm.top < Qm.innerHeight && xm.bottom > 0
          }(mm.dom)) return 0;
        let tm = gm.width;
        if (this.contentDOMWidth == tm && this.editorHeight == mm.scrollDOM.clientHeight || (this.contentDOMWidth = gm.width, this.editorHeight = mm.scrollDOM.clientHeight, cm |= 16), Ym) {
          let xm = mm.docView.measureVisibleLineHeights(this.viewport);
          if (Xm.mustRefreshForHeights(xm) && (nm = !0), nm || Xm.lineWrapping && Math.abs(tm - this.contentDOMWidth) > Xm.charWidth) {
            let {
              lineHeight: Qm,
              charWidth: am,
              textHeight: gm
            } = mm.docView.measureTextSize();
            nm = Qm > 0 && Xm.refresh(Om, Qm, am, gm, Math.max(5, tm / am), xm), nm && (mm.docView.minWidth = 0, cm |= 16)
          }
          Dm > 0 && um > 0 ? Km = Math.max(Dm, um) : Dm < 0 && um < 0 && (Km = Math.min(Dm, um)), wa();
          for (let Qm of this.viewports) {
            let Om = Qm.from == this.viewport.from ? xm : mm.docView.measureVisibleLineHeights(Qm);
            this.heightMap = (nm ? Ma.empty().applyChanges(this.stateDeco, am.L.empty, this.heightOracle, [new cQ(0, 0, 0, mm.state.doc.length)]) : this.heightMap).updateHeight(Xm, 0, nm, new Ea(Qm.from, Om))
          }
          Na && (cm |= 2)
        }
        let Jm = !this.viewportIsAppropriate(this.viewport, Km) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return Jm && (2 & cm && (cm |= this.updateScaler()), this.viewport = this.getViewport(Km, this.scrollTarget), cm |= this.updateForViewport()), (2 & cm || Jm) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(nm ? [] : this.lineGaps, mm)), cm |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, mm.docView.enforceCursorAssoc()), cm
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(mm, xm) {
        let Qm = .5 - Math.max(-.5, Math.min(.5, mm / 1e3 / 2)),
          am = this.heightMap,
          Xm = this.heightOracle,
          {
            visibleTop: Om,
            visibleBottom: nm
          } = this,
          gm = new OX(am.lineAt(Om - 1e3 * Qm, pa.ByHeight, Xm, 0, 0).from, am.lineAt(nm + 1e3 * (1 - Qm), pa.ByHeight, Xm, 0, 0).to);
        if (xm) {
          let {
            head: mm
          } = xm.range;
          if (mm < gm.from || mm > gm.to) {
            let Qm, Om = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              nm = am.lineAt(mm, pa.ByPos, Xm, 0, 0);
            Qm = "center" == xm.y ? (nm.top + nm.bottom) / 2 - Om / 2 : "start" == xm.y || "nearest" == xm.y && mm < gm.from ? nm.top : nm.bottom - Om, gm = new OX(am.lineAt(Qm - 500, pa.ByHeight, Xm, 0, 0).from, am.lineAt(Qm + Om + 500, pa.ByHeight, Xm, 0, 0).to)
          }
        }
        return gm
      }
      mapViewport(mm, xm) {
        let Qm = xm.mapPos(mm.from, -1),
          am = xm.mapPos(mm.to, 1);
        return new OX(this.heightMap.lineAt(Qm, pa.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(am, pa.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(mm) {
        let {
          from: xm,
          to: Qm
        } = mm, am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Xm
        } = this.heightMap.lineAt(xm, pa.ByPos, this.heightOracle, 0, 0), {
          bottom: Om
        } = this.heightMap.lineAt(Qm, pa.ByPos, this.heightOracle, 0, 0), {
          visibleTop: nm,
          visibleBottom: gm
        } = this;
        return (0 == xm || Xm <= nm - Math.max(10, Math.min(-am, 250))) && (Qm == this.state.doc.length || Om >= gm + Math.max(10, Math.min(am, 250))) && Xm > nm - 2e3 && Om < gm + 2e3
      }
      mapLineGaps(mm, xm) {
        if (!mm.length || xm.empty) return mm;
        let Qm = [];
        for (let am of mm) xm.touchesRange(am.from, am.to) || Qm.push(new QX(xm.mapPos(am.from), xm.mapPos(am.to), am.size, am.displaySize));
        return Qm
      }
      ensureLineGaps(mm, xm) {
        let Qm = this.heightOracle.lineWrapping,
          Xm = Qm ? 1e4 : 2e3,
          Om = Xm >> 1,
          nm = Xm << 1;
        if (this.defaultTextDirection != cx.LTR && !Qm) return [];
        let gm = [],
          Ym = (Xm, nm, cm, Km) => {
            if (nm - Xm < Om) return;
            let ym = this.state.selection.main,
              em = [ym.from];
            ym.empty || em.push(ym.to);
            for (let mm of em)
              if (mm > Xm && mm < nm) return Ym(Xm, mm - 10, cm, Km), void Ym(mm + 10, nm, cm, Km);
            let Fm = function(mm, xm) {
              for (let Qm of mm)
                if (xm(Qm)) return Qm;
              return
            }(mm, (mm => mm.from >= cm.from && mm.to <= cm.to && Math.abs(mm.from - Xm) < Om && Math.abs(mm.to - nm) < Om && !em.some((xm => mm.from < xm && mm.to > xm))));
            if (!Fm) {
              if (nm < cm.to && xm && Qm && xm.yxm.some((mm => mm.from <= nm && mm.to >= nm))) {
                let mm = xm.moveToLineBoundary(am.m.cursor(nm), !1, !0).head;
                mm > Xm && (nm = mm)
              }
              let mm = this.gapSize(cm, Xm, nm, Km);
              Fm = new QX(Xm, nm, mm, Qm || mm < 2e6 ? mm : 2e6)
            }
            gm.push(Fm)
          },
          cm = xm => {
            if (xm.length < nm || xm.type != Gm.Text) return;
            let Om = function(mm, xm, Qm) {
              let Xm = [],
                Om = mm,
                nm = 0;
              am.C.spans(Qm, mm, xm, {
                span() {},
                point(mm, xm) {
                  mm > Om && (Xm.push({
                    from: Om,
                    to: mm
                  }), nm += mm - Om), Om = xm
                }
              }, 20), Om < xm && (Xm.push({
                from: Om,
                to: xm
              }), nm += xm - Om);
              return {
                total: nm,
                iy: Xm
              }
            }(xm.from, xm.to, this.stateDeco);
            if (Om.total < nm) return;
            let gm, cm, Km = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Qm) {
              let mm, Qm, am = Xm / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Km) {
                let Xm = gX(Om, Km),
                  nm = ((this.visibleBottom - this.visibleTop) / 2 + am) / xm.height;
                mm = Xm - nm, Qm = Xm + nm
              } else mm = (this.visibleTop - xm.top - am) / xm.height, Qm = (this.visibleBottom - xm.top + am) / xm.height;
              gm = nX(Om, mm), cm = nX(Om, Qm)
            } else {
              let Qm = Om.total * this.heightOracle.charWidth,
                am = Xm * this.heightOracle.charWidth,
                nm = 0;
              if (Qm > 2e6)
                for (let Xm of mm) Xm.from >= xm.from && Xm.from < xm.to && Xm.size != Xm.displaySize && Xm.from * this.heightOracle.charWidth + nm < this.pixelViewport.left && (nm = Xm.size - Xm.displaySize);
              let Ym, ym, em = this.pixelViewport.left + nm,
                Fm = this.pixelViewport.right + nm;
              if (null != Km) {
                let mm = gX(Om, Km),
                  xm = ((Fm - em) / 2 + am) / Qm;
                Ym = mm - xm, ym = mm + xm
              } else Ym = (em - am) / Qm, ym = (Fm + am) / Qm;
              gm = nX(Om, Ym), cm = nX(Om, ym)
            }
            gm > xm.from && Ym(xm.from, gm, xm, Om), cm < xm.to && Ym(cm, xm.to, xm, Om)
          };
        for (let am of this.viewportLines) Array.isArray(am.type) ? am.type.forEach(cm) : cm(am);
        return gm
      }
      gapSize(mm, xm, Qm, am) {
        let Xm = gX(am, Qm) - gX(am, xm);
        return this.heightOracle.lineWrapping ? mm.height * Xm : am.total * this.heightOracle.charWidth * Xm
      }
      updateLineGaps(mm) {
        QX.same(mm, this.lineGaps) || (this.lineGaps = mm, this.lineGapDeco = fm.set(mm.map((mm => mm.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(mm) {
        let xm = this.stateDeco;
        this.lineGaps.length && (xm = xm.concat(this.lineGapDeco));
        let Qm = [];
        am.C.spans(xm, this.viewport.from, this.viewport.to, {
          span(mm, xm) {
            Qm.push({
              from: mm,
              to: xm
            })
          },
          point() {}
        }, 20);
        let Xm = 0;
        if (Qm.length != this.yxm.length) Xm = 12;
        else
          for (let am = 0; am < Qm.length && !(8 & Xm); am++) {
            let xm = this.yxm[am],
              Om = Qm[am];
            xm.from == Om.from && xm.to == Om.to || (Xm |= 4, mm && mm.mapPos(xm.from, -1) == Om.from && mm.mapPos(xm.to, 1) == Om.to || (Xm |= 8))
          }
        return this.yxm = Qm, Xm
      }
      lineBlockAt(mm) {
        return mm >= this.viewport.from && mm <= this.viewport.to && this.viewportLines.find((xm => xm.from <= mm && xm.to >= mm)) || KX(this.heightMap.lineAt(mm, pa.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(mm) {
        return mm >= this.viewportLines[0].top && mm <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((xm => xm.top <= mm && xm.bottom >= mm)) || KX(this.heightMap.lineAt(this.scaler.fromDOM(mm), pa.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(mm) {
        let xm = this.lineBlockAtHeight(mm + 8);
        return xm.from >= this.viewport.from || this.viewportLines[0].top - mm > 200 ? xm : this.viewportLines[0]
      }
      elementAtHeight(mm) {
        return KX(this.heightMap.blockAt(this.scaler.fromDOM(mm), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class OX {
      constructor(mm, xm) {
        this.from = mm, this.to = xm
      }
    }

    function nX(mm, xm) {
      let {
        total: Qm,
        iy: am
      } = mm;
      if (xm <= 0) return am[0].from;
      if (xm >= 1) return am[am.length - 1].to;
      let Xm = Math.floor(Qm * xm);
      for (let Om = 0;; Om++) {
        let {
          from: mm,
          to: xm
        } = am[Om], Qm = xm - mm;
        if (Xm <= Qm) return mm + Xm;
        Xm -= Qm
      }
    }

    function gX(mm, xm) {
      let Qm = 0;
      for (let {
          from: am,
          to: Xm
        }
        of mm.iy) {
        if (xm <= Xm) {
          Qm += xm - am;
          break
        }
        Qm += Xm - am
      }
      return Qm / mm.total
    }
    const YX = {
      toDOM: mm => mm,
      fromDOM: mm => mm,
      scale: 1,
      eq(mm) {
        return mm == this
      }
    };

    function vX(mm) {
      let xm = mm.facet(xQ).filter((mm => "function" != typeof mm)),
        Qm = mm.facet(aQ).filter((mm => "function" != typeof mm));
      return Qm.length && xm.push(am.C.join(Qm)), xm
    }
    class cX {
      constructor(mm, xm, Qm) {
        let am = 0,
          Xm = 0,
          Om = 0;
        this.viewports = Qm.map((Qm => {
          let {
            from: Xm,
            to: Om
          } = Qm, nm = xm.lineAt(Xm, pa.ByPos, mm, 0, 0).top, gm = xm.lineAt(Om, pa.ByPos, mm, 0, 0).bottom;
          return am += gm - nm, {
            from: Xm,
            to: Om,
            top: nm,
            bottom: gm,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - am) / (xm.height - am);
        for (let nm of this.viewports) nm.domTop = Om + (nm.top - Xm) * this.scale, Om = nm.domBottom = nm.domTop + (nm.bottom - nm.top), Xm = nm.bottom
      }
      toDOM(mm) {
        for (let xm = 0, Qm = 0, am = 0;; xm++) {
          let Xm = xm < this.viewports.length ? this.viewports[xm] : null;
          if (!Xm || mm < Xm.top) return am + (mm - Qm) * this.scale;
          if (mm <= Xm.bottom) return Xm.domTop + (mm - Xm.top);
          Qm = Xm.bottom, am = Xm.domBottom
        }
      }
      fromDOM(mm) {
        for (let xm = 0, Qm = 0, am = 0;; xm++) {
          let Xm = xm < this.viewports.length ? this.viewports[xm] : null;
          if (!Xm || mm < Xm.domTop) return Qm + (mm - am) / this.scale;
          if (mm <= Xm.domBottom) return Xm.top + (mm - Xm.domTop);
          Qm = Xm.bottom, am = Xm.domBottom
        }
      }
      eq(mm) {
        return mm instanceof cX && (this.scale == mm.scale && this.viewports.length == mm.viewports.length && this.viewports.every(((xm, Qm) => xm.from == mm.viewports[Qm].from && xm.to == mm.viewports[Qm].to)))
      }
    }

    function KX(mm, xm) {
      if (1 == xm.scale) return mm;
      let Qm = xm.toDOM(mm.top),
        am = xm.toDOM(mm.bottom);
      return new Ba(mm.from, mm.length, Qm, am - Qm, Array.isArray(mm._content) ? mm._content.map((mm => KX(mm, xm))) : mm._content)
    }
    const yX = am.s.define({
        combine: mm => mm.join(" ")
      }),
      eX = am.s.define({
        combine: mm => mm.indexOf(!0) > -1
      }),
      FX = Xm.e.newName(),
      bX = Xm.e.newName(),
      VX = Xm.e.newName(),
      DX = {
        "&light": "." + bX,
        "&dark": "." + VX
      };

    function uX(mm, xm, Qm) {
      return new Xm.e(xm, {
        finish: xm => /&/.test(xm) ? xm.replace(/&\w*/, (xm => {
          if ("&" == xm) return mm;
          if (!Qm || !Qm[xm]) throw new RangeError(`Unsupported selector: ${xm}`);
          return Qm[xm]
        })) : mm + " " + xm
      })
    }
    const PX = uX("." + FX, {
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
      }, DX),
      tX = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      JX = km.ie && km.ie_version <= 11;
    class AX {
      constructor(mm) {
        this.view = mm, this.active = !1, this.editContext = null, this.selectionRange = new mx, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = mm.contentDOM, this.observer = new MutationObserver((xm => {
          for (let mm of xm) this.queue.push(mm);
          (km.ie && km.ie_version <= 11 || km.ios && mm.composing) && xm.some((mm => "childList" == mm.type && mm.removedNodes.length || "characterData" == mm.type && mm.oldValue.length > mm.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !km.android || !1 === mm.constructor.EDIT_CONTEXT || km.chrome && km.chrome_version < 126 || (this.editContext = new oX(mm), mm.state.facet(qx) && (mm.contentDOM.editContext = this.editContext.editContext)), JX && (this.onCharData = mm => {
          this.queue.push({
            target: mm.target,
            type: "characterData",
            oldValue: mm.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.lD = this.lD.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var mm;
          (null === (mm = this.view.docView) || void 0 === mm ? void 0 : mm.lastUpdate) < Date.now() - 75 && this.lD()
        })), this.resizeScroll.observe(mm.scrollDOM)), this.addWindowListeners(this.win = mm.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((mm => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), mm.length > 0 && mm[mm.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((mm => {
          mm.length > 0 && mm[mm.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(mm) {
        this.view.inputState.runHandlers("scroll", mm), this.intersecting && this.view.measure()
      }
      onScroll(mm) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(mm)
      }
      lD() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(mm) {
        ("change" != mm.type && mm.type || mm.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(mm) {
        if (this.gapIntersection && (mm.length != this.gaps.length || this.gaps.some(((xm, Qm) => xm != mm[Qm])))) {
          this.gapIntersection.disconnect();
          for (let xm of mm) this.gapIntersection.observe(xm);
          this.gaps = mm
        }
      }
      onSelectionChange(mm) {
        let xm = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Qm
        } = this, am = this.selectionRange;
        if (Qm.state.facet(qx) ? Qm.root.activeElement != this.dom : !lm(this.dom, am)) return;
        let Xm = am.anchorNode && Qm.docView.tile.nearest(am.anchorNode);
        Xm && Xm.isWidget() && Xm.widget.ignoreEvent(mm) ? xm || (this.selectionChanged = !1) : (km.ie && km.ie_version <= 11 || km.android && km.chrome) && !Qm.state.selection.main.empty && am.focusNode && im(am.focusNode, am.focusOffset, am.anchorNode, am.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: mm
        } = this, xm = Bm(mm.root);
        if (!xm) return !1;
        let Qm = km.safari && 11 == mm.root.nodeType && mm.root.activeElement == this.dom && function(mm, xm) {
          if (xm.getComposedRanges) {
            let Qm = xm.getComposedRanges(mm.root)[0];
            if (Qm) return kX(mm, Qm)
          }
          let Qm = null;

          function am(mm) {
            mm.preventDefault(), mm.stopImmediatePropagation(), Qm = mm.getTargetRanges()[0]
          }
          return mm.contentDOM.addEventListener("beforeinput", am, !0), mm.dom.ownerDocument.execCommand("indent"), mm.contentDOM.removeEventListener("beforeinput", am, !0), Qm ? kX(mm, Qm) : null
        }(this.view, xm) || xm;
        if (!Qm || this.selectionRange.eq(Qm)) return !1;
        let am = lm(this.dom, Qm);
        return am && !this.selectionChanged && mm.inputState.lastFocusTime > Date.now() - 200 && mm.inputState.lastTouchTime < Date.now() - 300 && function(mm, xm) {
          let Qm = xm.focusNode,
            am = xm.focusOffset;
          if (!Qm || xm.anchorNode != Qm || xm.anchorOffset != am) return !1;
          for (am = Math.min(am, zm(Qm));;)
            if (am) {
              if (1 != Qm.nodeType) return !1;
              let mm = Qm.childNodes[am - 1];
              "false" == mm.contentEditable ? am-- : (Qm = mm, am = zm(Qm))
            } else {
              if (Qm == mm) return !0;
              am = Wm(Qm), Qm = Qm.parentNode
            }
        }(this.dom, Qm) ? (this.view.inputState.lastFocusTime = 0, mm.docView.updateSelection(), !1) : (this.selectionRange.setRange(Qm), am && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(mm, xm) {
        this.selectionRange.set(mm.node, mm.offset, xm.node, xm.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let mm = 0,
          xm = null;
        for (let Qm = this.dom; Qm;)
          if (1 == Qm.nodeType) !xm && mm < this.scrollTargets.length && this.scrollTargets[mm] == Qm ? mm++ : xm || (xm = this.scrollTargets.slice(0, mm)), xm && xm.push(Qm), Qm = Qm.assignedSlot || Qm.parentNode;
          else {
            if (11 != Qm.nodeType) break;
            Qm = Qm.host
          } if (mm < this.scrollTargets.length && !xm && (xm = this.scrollTargets.slice(0, mm)), xm) {
          for (let mm of this.scrollTargets) mm.removeEventListener("scroll", this.onScroll);
          for (let mm of this.scrollTargets = xm) mm.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(mm) {
        if (!this.active) return mm();
        try {
          return this.stop(), mm()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, tX), JX && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), JX && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(mm, xm) {
        var Qm;
        if (!this.delayedAndroidKey) {
          let mm = () => {
            let mm = this.delayedAndroidKey;
            if (mm) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = mm.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && mm.force && Ox(this.dom, mm.key, mm.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(mm)
        }
        this.delayedAndroidKey && "Enter" != mm || (this.delayedAndroidKey = {
          key: mm,
          keyCode: xm,
          force: this.lastChange < Date.now() - 50 || !!(null === (Qm = this.delayedAndroidKey) || void 0 === Qm ? void 0 : Qm.force)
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
        for (let mm of this.observer.takeRecords()) this.queue.push(mm);
        return this.queue
      }
      processRecords() {
        let mm = this.pendingRecords();
        mm.length && (this.queue = []);
        let xm = -1,
          Qm = -1,
          am = !1;
        for (let Xm of mm) {
          let mm = this.readMutation(Xm);
          mm && (mm.typeOver && (am = !0), -1 == xm ? ({
            from: xm,
            to: Qm
          } = mm) : (xm = Math.min(mm.from, xm), Qm = Math.max(mm.to, Qm)))
        }
        return {
          from: xm,
          to: Qm,
          typeOver: am
        }
      }
      readChange() {
        let {
          from: mm,
          to: xm,
          typeOver: Qm
        } = this.processRecords(), am = this.selectionChanged && lm(this.dom, this.selectionRange);
        if (mm < 0 && !am) return null;
        mm > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Xm = new aa(this.view, mm, xm, Qm);
        return this.view.docView.domChanged = {
          newSel: Xm.newSel ? Xm.newSel.main : null
        }, Xm
      }
      flush() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        mm && this.readSelectionRange();
        let xm = this.readChange();
        if (!xm) return this.view.requestMeasure(), !1;
        let Qm = this.view.state,
          am = Oa(this.view, xm);
        return this.view.state == Qm && (xm.domChanged || xm.newSel && !Ya(this.view.state.selection, xm.newSel.main)) && this.view.update([]), am
      }
      readMutation(mm) {
        let xm = this.view.docView.tile.nearest(mm.target);
        if (!xm || xm.isWidget()) return null;
        if (xm.markDirty("attributes" == mm.type), "childList" == mm.type) {
          let Qm = ZX(xm, mm.previousSibling || mm.target.previousSibling, -1),
            am = ZX(xm, mm.nextSibling || mm.target.nextSibling, 1);
          return {
            from: Qm ? xm.posAfter(Qm) : xm.posAtStart,
            to: am ? xm.posBefore(am) : xm.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == mm.type ? {
          from: xm.posAtStart,
          to: xm.posAtEnd,
          typeOver: mm.target.nodeValue == mm.oldValue
        } : null
      }
      setWindow(mm) {
        mm != this.win && (this.removeWindowListeners(this.win), this.win = mm, this.addWindowListeners(this.win))
      }
      addWindowListeners(mm) {
        mm.addEventListener("resize", this.lD), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : mm.addEventListener("beforeprint", this.onPrint), mm.addEventListener("scroll", this.onScroll), mm.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(mm) {
        mm.removeEventListener("scroll", this.onScroll), mm.removeEventListener("resize", this.lD), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : mm.removeEventListener("beforeprint", this.onPrint), mm.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(mm) {
        this.editContext && (this.editContext.update(mm), mm.startState.facet(qx) != mm.state.facet(qx) && (mm.view.contentDOM.editContext = mm.state.facet(qx) ? this.editContext.editContext : null))
      }
      destroy() {
        var mm, xm, Qm;
        this.stop(), null === (mm = this.intersection) || void 0 === mm || mm.disconnect(), null === (xm = this.gapIntersection) || void 0 === xm || xm.disconnect(), null === (Qm = this.resizeScroll) || void 0 === Qm || Qm.disconnect();
        for (let am of this.scrollTargets) am.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function ZX(mm, xm, Qm) {
      for (; xm;) {
        let am = eQ.get(xm);
        if (am && am.parent == mm) return am;
        let Xm = xm.parentNode;
        xm = Xm != mm.dom ? Xm : Qm > 0 ? xm.nextSibling : xm.previousSibling
      }
      return null
    }

    function kX(mm, xm) {
      let Qm = xm.startContainer,
        am = xm.startOffset,
        Xm = xm.endContainer,
        Om = xm.endOffset,
        nm = mm.docView.domAtPos(mm.state.selection.main.anchor, 1);
      return im(nm.node, nm.offset, Xm, Om) && ([Qm, am, Xm, Om] = [Xm, Om, Qm, am]), {
        anchorNode: Qm,
        anchorOffset: am,
        focusNode: Xm,
        focusOffset: Om
      }
    }
    class oX {
      constructor(mm) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(mm.state);
        let xm = this.editContext = new window.EditContext({
          text: mm.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, mm.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(mm.state.selection.main.head)
        });
        this.handlers.textupdate = Qm => {
          let Xm = mm.state.selection.main,
            {
              anchor: Om,
              head: nm
            } = Xm,
            gm = this.toEditorPos(Qm.updateRangeStart),
            Ym = this.toEditorPos(Qm.updateRangeEnd);
          mm.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Qm.updateRangeStart,
            editorBase: gm,
            drifted: !1
          });
          let cm = Ym - gm > Qm.text.length;
          gm == this.from && Om < this.from ? gm = Om : Ym == this.to && Om > this.to && (Ym = Om);
          let Km = ga(mm.state.sliceDoc(gm, Ym), Qm.text, (cm ? Xm.from : Xm.to) - gm, cm ? "end" : null);
          if (!Km) {
            let xm = am.m.single(this.toEditorPos(Qm.selectionStart), this.toEditorPos(Qm.selectionEnd));
            return void(Ya(xm, Xm) || mm.dispatch({
              selection: xm,
              userEvent: "select"
            }))
          }
          let ym = {
            from: Km.from + gm,
            to: Km.toA + gm,
            insert: am.L.of(Qm.text.slice(Km.from, Km.toB).split("\n"))
          };
          if ((km.mac || km.android) && ym.from == nm - 1 && /^\. ?$/.test(Qm.text) && "off" == mm.contentDOM.getAttribute("autocorrect") && (ym = {
              from: gm,
              to: Ym,
              insert: am.L.of([Qm.text.replace(".", " ")])
            }), this.pendingContextChange = ym, !mm.state.readOnly) {
            let xm = this.to - this.from + (ym.to - ym.from + ym.insert.length);
            na(mm, ym, am.m.single(this.toEditorPos(Qm.selectionStart, xm), this.toEditorPos(Qm.selectionEnd, xm)))
          }
          this.pendingContextChange && (this.revertPending(mm.state), this.setSelection(mm.state)), ym.from < ym.to && !ym.insert.length && mm.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(xm.text.slice(Math.max(0, Qm.updateRangeStart - 1), Math.min(xm.text.length, Qm.updateRangeStart + 1))) && this.handlers.compositionend(Qm)
        }, this.handlers.characterboundsupdate = Qm => {
          let am = [],
            Xm = null;
          for (let xm = this.toEditorPos(Qm.rangeStart), Om = this.toEditorPos(Qm.rangeEnd); xm < Om; xm++) {
            let Qm = mm.coordsForChar(xm);
            Xm = Qm && new DOMRect(Qm.left, Qm.top, Qm.right - Qm.left, Qm.bottom - Qm.top) || Xm || new DOMRect, am.push(Xm)
          }
          xm.updateCharacterBounds(Qm.rangeStart, am)
        }, this.handlers.textformatupdate = xm => {
          let Qm = [];
          for (let mm of xm.getTextFormats()) {
            let xm = mm.underlineStyle,
              am = mm.underlineThickness;
            if (!/none/i.test(xm) && !/none/i.test(am)) {
              let Xm = this.toEditorPos(mm.rangeStart),
                Om = this.toEditorPos(mm.rangeEnd);
              if (Xm < Om) {
                let mm = `text-decoration: underline ${/^[a-z]/.test(xm)?xm+" ":"Dashed"==xm?"dashed ":"Squiggle"==xm?"wavy ":""}${/thin/i.test(am)?1:2}px`;
                Qm.push(fm.mark({
                  attributes: {
                    style: mm
                  }
                }).range(Xm, Om))
              }
            }
          }
          mm.dispatch({
            effects: Wx.of(fm.set(Qm))
          })
        }, this.handlers.compositionstart = () => {
          mm.inputState.composing < 0 && (mm.inputState.composing = 0, mm.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (mm.inputState.composing = -1, mm.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: xm
            } = this.composing;
            this.composing = null, xm && this.reset(mm.state)
          }
        };
        for (let Qm in this.handlers) xm.addEventListener(Qm, this.handlers[Qm]);
        this.measureReq = {
          read: mm => {
            this.editContext.updateControlBounds(mm.contentDOM.getBoundingClientRect());
            let xm = Bm(mm.root);
            xm && xm.rangeCount && this.editContext.updateSelectionBounds(xm.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(mm) {
        let xm = 0,
          Qm = !1,
          am = this.pendingContextChange;
        return mm.changes.iterChanges(((Xm, Om, nm, gm, Ym) => {
          if (Qm) return;
          let cm = Ym.length - (Om - Xm);
          if (am && Om >= am.to) {
            if (am.from == Xm && am.to == Om && am.insert.eq(Ym)) return am = this.pendingContextChange = null, xm += cm, void(this.to += cm);
            am = null, this.revertPending(mm.state)
          }
          if (Xm += xm, (Om += xm) <= this.from) this.from += cm, this.to += cm;
          else if (Xm < this.to) {
            if (Xm < this.from || Om > this.to || this.to - this.from + Ym.length > 3e4) return void(Qm = !0);
            this.editContext.updateText(this.toContextPos(Xm), this.toContextPos(Om), Ym.toString()), this.to += cm
          }
          xm += cm
        })), am && !Qm && this.revertPending(mm.state), !Qm
      }
      update(mm) {
        let xm = this.pendingContextChange,
          Qm = mm.startState.selection.main;
        this.composing && (this.composing.drifted || !mm.changes.touchesRange(Qm.from, Qm.to) && mm.transactions.some((mm => !mm.isUserEvent("input.type") && mm.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = mm.changes.mapPos(this.composing.editorBase)) : this.applyEdits(mm) && this.rangeIsValid(mm.state) ? (mm.docChanged || mm.selectionSet || xm) && this.setSelection(mm.state) : (this.pendingContextChange = null, this.reset(mm.state)), (mm.geometryChanged || mm.docChanged || mm.selectionSet) && mm.view.requestMeasure(this.measureReq)
      }
      resetRange(mm) {
        let {
          head: xm
        } = mm.selection.main;
        this.from = Math.max(0, xm - 1e4), this.to = Math.min(mm.doc.length, xm + 1e4)
      }
      reset(mm) {
        this.resetRange(mm), this.editContext.updateText(0, this.editContext.text.length, mm.doc.sliceString(this.from, this.to)), this.setSelection(mm)
      }
      revertPending(mm) {
        let xm = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(xm.from), this.toContextPos(xm.from + xm.insert.length), mm.doc.sliceString(xm.from, xm.to))
      }
      setSelection(mm) {
        let {
          main: xm
        } = mm.selection, Qm = this.toContextPos(Math.max(this.from, Math.min(this.to, xm.anchor))), am = this.toContextPos(xm.head);
        this.editContext.selectionStart == Qm && this.editContext.selectionEnd == am || this.editContext.updateSelection(Qm, am)
      }
      rangeIsValid(mm) {
        let {
          head: xm
        } = mm.selection.main;
        return !(this.from > 0 && xm - this.from < 500 || this.to < mm.doc.length && this.to - xm < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        mm = Math.min(mm, xm);
        let Qm = this.composing;
        return Qm && Qm.drifted ? Qm.editorBase + (mm - Qm.contextBase) : mm + this.from
      }
      toContextPos(mm) {
        let xm = this.composing;
        return xm && xm.drifted ? xm.contextBase + (mm - xm.editorBase) : mm - this.from
      }
      destroy() {
        for (let mm in this.handlers) this.editContext.removeEventListener(mm, this.handlers[mm])
      }
    }
    class SX {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get yxm() {
        return this.viewState.yxm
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
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var xm;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), mm.parent && mm.parent.appendChild(this.dom);
        let {
          dispatch: Qm
        } = mm;
        this.dispatchTransactions = mm.dispatchTransactions || Qm && (mm => mm.forEach((mm => Qm(mm, this)))) || (mm => this.update(mm)), this.dispatch = this.dispatch.bind(this), this._root = mm.root || function(mm) {
          for (; mm;) {
            if (mm && (9 == mm.nodeType || 11 == mm.nodeType && mm.host)) return mm;
            mm = mm.assignedSlot || mm.parentNode
          }
          return null
        }(mm.parent) || document, this.viewState = new XX(this, mm.state || am.o.create(mm)), mm.scrollTo && mm.scrollTo.is(ix) && (this.viewState.scrollTarget = mm.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Lx).map((mm => new Rx(mm)));
        for (let am of this.plugins) am.update(this);
        this.observer = new AX(this), this.inputState = new va(this), this.inputState.ensureHandlers(this.plugins), this.docView = new wQ(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (xm = document.fonts) || void 0 === xm ? void 0 : xm.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        let Xm = 1 == xm.length && xm[0] instanceof am.O ? xm : 1 == xm.length && Array.isArray(xm[0]) ? xm[0] : [this.state.update(...xm)];
        this.dispatchTransactions(Xm, this)
      }
      update(mm) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let xm, Qm = !1,
          Xm = !1,
          Om = this.state;
        for (let am of mm) {
          if (am.startState != Om) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Om = am.state
        }
        if (this.destroyed) return void(this.viewState.state = Om);
        let nm = this.hasFocus,
          gm = 0,
          Ym = null;
        mm.some((mm => mm.annotation(sa))) ? (this.inputState.notifiedFocused = nm, gm = 1) : nm != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = nm, Ym = Ga(Om, nm), Ym || (gm = 1));
        let cm = this.observer.delayedAndroidKey,
          Km = null;
        if (cm ? (this.observer.clearDelayedAndroidKey(), Km = this.observer.readChange(), (Km && !this.state.doc.eq(Om.doc) || !this.state.selection.eq(Om.selection)) && (Km = null)) : this.observer.clear(), Om.facet(am.o.phrases) != this.state.facet(am.o.phrases)) return this.setState(Om);
        xm = KQ.create(this, Om, mm), xm.flags |= gm;
        let ym = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let xm of mm) {
            if (ym && (ym = ym.map(xm.changes)), xm.scrollIntoView) {
              let {
                main: mm
              } = xm.state.selection, {
                x: Qm,
                y: Xm
              } = this.state.facet(SX.cursorScrollMargin);
              ym = new Mx(mm.empty ? mm : am.m.cursor(mm.head, mm.head > mm.anchor ? -1 : 1), "nearest", "nearest", Xm, Qm)
            }
            for (let mm of xm.effects) mm.is(ix) && (ym = mm.value.clip(this.state))
          }
          this.viewState.update(xm, ym), this.bidiCache = dX.update(this.bidiCache, xm.changes), xm.empty || (this.updatePlugins(xm), this.inputState.update(xm)), Qm = this.docView.update(xm), this.state.facet(vQ) != this.styleModules && this.mountStyles(), Xm = this.updateAttrs(), this.showAnnouncements(mm), this.docView.updateSelection(Qm, mm.some((mm => mm.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (xm.startState.facet(yX) != xm.state.facet(yX) && (this.viewState.mustMeasureContent = !0), (Qm || Xm || ym || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Qm && this.docViewUpdate(), !xm.empty)
          for (let am of this.state.facet(Ux)) try {
            am(xm)
          } catch (em) {
            jx(this.state, em, "update listener")
          }(Ym || Km) && Promise.resolve().then((() => {
            Ym && this.state == Ym.startState && this.dispatch(Ym), Km && !Oa(this, Km) && cm.force && Ox(this.contentDOM, cm.key, cm.keyCode)
          }))
      }
      setState(mm) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = mm);
        this.updateState = 2;
        let xm = this.hasFocus;
        try {
          for (let mm of this.plugins) mm.destroy(this);
          this.viewState = new XX(this, mm), this.plugins = mm.facet(Lx).map((mm => new Rx(mm))), this.pluginMap.clear();
          for (let mm of this.plugins) mm.update(this);
          this.docView.destroy(), this.docView = new wQ(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        xm && this.focus(), this.requestMeasure()
      }
      updatePlugins(mm) {
        let xm = mm.startState.facet(Lx),
          Qm = mm.state.facet(Lx);
        if (xm != Qm) {
          let am = [];
          for (let Xm of Qm) {
            let Qm = xm.indexOf(Xm);
            if (Qm < 0) am.push(new Rx(Xm));
            else {
              let xm = this.plugins[Qm];
              xm.mustUpdate = mm, am.push(xm)
            }
          }
          for (let xm of this.plugins) xm.mustUpdate != mm && xm.destroy(this);
          this.plugins = am, this.pluginMap.clear()
        } else
          for (let am of this.plugins) am.mustUpdate = mm;
        for (let am = 0; am < this.plugins.length; am++) this.plugins[am].update(this);
        xm != Qm && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let xm of this.plugins) {
          let Qm = xm.value;
          if (Qm && Qm.docViewUpdate) try {
            Qm.docViewUpdate(this)
          } catch (mm) {
            jx(this.state, mm, "doc view update listener")
          }
        }
      }
      measure() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, mm && this.observer.forceFlush();
        let xm = null,
          Qm = this.viewState.scrollParent,
          am = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Xm,
            scrollAnchorHeight: Om
          } = this.viewState;
        Math.abs(am - this.viewState.scrollOffset) > 1 && (Om = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let mm = 0;; mm++) {
            if (Om < 0)
              if (nx(Qm || this.win)) Xm = -1, Om = this.viewState.heightMap.height;
              else {
                let mm = this.viewState.scrollAnchorAt(am);
                Xm = mm.from, Om = mm.top
              } this.updateState = 1;
            let gm = this.viewState.measure();
            if (!gm && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (mm > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Ym = [];
            4 & gm || ([this.measureRequests, Ym] = [Ym, this.measureRequests]);
            let cm = Ym.map((mm => {
                try {
                  return mm.read(this)
                } catch (xm) {
                  return jx(this.state, xm), rX
                }
              })),
              Km = KQ.create(this, this.state, []),
              ym = !1;
            Km.flags |= gm, xm ? xm.flags |= gm : xm = Km, this.updateState = 2, Km.empty || (this.updatePlugins(Km), this.inputState.update(Km), this.updateAttrs(), ym = this.docView.update(Km), ym && this.docViewUpdate());
            for (let mm = 0; mm < Ym.length; mm++)
              if (cm[mm] != rX) try {
                let xm = Ym[mm];
                xm.write && xm.write(cm[mm], this)
              } catch (nm) {
                jx(this.state, nm)
              }
            if (ym && this.docView.updateSelection(!0), !Km.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Om = -1;
                  continue
                } {
                  let mm = ((Xm < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Xm).top) - Om) / this.scaleY;
                  if ((mm > 1 || mm < -1) && (Qm == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    am += mm, Qm ? Qm.scrollTop += mm : this.win.scrollBy(0, mm), Om = -1;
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
        if (xm && !xm.empty)
          for (let gm of this.state.facet(Ux)) gm(xm)
      }
      get themeClasses() {
        return FX + " " + (this.state.facet(eX) ? VX : bX) + " " + this.state.facet(yX)
      }
      updateAttrs() {
        let mm = sX(this, Hx, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          xm = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(qx) ? "true" : "false",
            class: "cm-content",
            style: `${km.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (xm["aria-readonly"] = "true"), sX(this, mQ, xm);
        let Qm = this.observer.ignore((() => {
          let Qm = rm(this.contentDOM, this.contentAttrs, xm),
            am = rm(this.dom, this.editorAttrs, mm);
          return Qm || am
        }));
        return this.editorAttrs = mm, this.contentAttrs = xm, Qm
      }
      showAnnouncements(mm) {
        let xm = !0;
        for (let Qm of mm)
          for (let mm of Qm.effects)
            if (mm.is(SX.announce)) {
              xm && (this.announceDOM.textContent = ""), xm = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = mm.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(vQ);
        let mm = this.state.facet(SX.cspNonce);
        Xm.e.mount(this.root, this.styleModules.concat(PX).reverse(), mm ? {
          nonce: mm
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(mm) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), mm) {
          if (this.measureRequests.indexOf(mm) > -1) return;
          if (null != mm.key)
            for (let xm = 0; xm < this.measureRequests.length; xm++)
              if (this.measureRequests[xm].key === mm.key) return void(this.measureRequests[xm] = mm);
          this.measureRequests.push(mm)
        }
      }
      plugin(mm) {
        let xm = this.pluginMap.get(mm);
        return (void 0 === xm || xm && xm.plugin != mm) && this.pluginMap.set(mm, xm = this.plugins.find((xm => xm.plugin == mm)) || null), xm && xm.update(this).value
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
      elementAtHeight(mm) {
        return this.readMeasured(), this.viewState.elementAtHeight(mm)
      }
      lineBlockAtHeight(mm) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(mm)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(mm) {
        return this.viewState.lineBlockAt(mm)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(mm, xm, Qm) {
        return qQ(this, mm, iQ(this, mm, xm, Qm))
      }
      moveByGroup(mm, xm) {
        return qQ(this, mm, iQ(this, mm, xm, (xm => function(mm, xm, Qm) {
          let Xm = mm.state.charCategorizer(xm),
            Om = Xm(Qm);
          return mm => {
            let xm = Xm(mm);
            return Om == am.j.Space && (Om = xm), Om == xm
          }
        }(this, mm.head, xm))))
      }
      visualLineSide(mm, xm) {
        let Qm = this.bidiSpans(mm),
          Xm = this.textDirectionAt(mm.from),
          Om = Qm[xm ? Qm.length - 1 : 0];
        return am.m.cursor(Om.side(xm, Xm) + mm.from, Om.forward(!xm, Xm) ? 1 : -1)
      }
      moveToLineBoundary(mm, xm) {
        return function(mm, xm, Qm, Xm) {
          let Om = MQ(mm, xm.head, xm.assoc || -1),
            nm = Xm && Om.type == Gm.Text && (mm.lineWrapping || Om.widgetLineBreaks) ? mm.coordsAtPos(xm.assoc < 0 && xm.head > Om.from ? xm.head - 1 : xm.head) : null;
          if (nm) {
            let xm = mm.dom.getBoundingClientRect(),
              Xm = mm.textDirectionAt(Om.from),
              gm = mm.posAtCoords({
                x: Qm == (Xm == cx.LTR) ? xm.right - 1 : xm.left + 1,
                y: (nm.top + nm.bottom) / 2
              });
            if (null != gm) return am.m.cursor(gm, Qm ? -1 : 1)
          }
          return am.m.cursor(Qm ? Om.to : Om.from, Qm ? -1 : 1)
        }(this, mm, xm, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(mm, xm, Qm) {
        return qQ(this, mm, function(mm, xm, Qm, Xm) {
          let Om = xm.head,
            nm = Qm ? 1 : -1;
          if (Om == (Qm ? mm.state.doc.length : 0)) return am.m.cursor(Om, xm.assoc);
          let gm, Ym = xm.goalColumn,
            cm = mm.contentDOM.getBoundingClientRect(),
            Km = mm.coordsAtPos(Om, xm.assoc || ((xm.empty ? Qm : xm.head == xm.from) ? 1 : -1)),
            ym = mm.documentTop;
          if (Km) null == Ym && (Ym = Km.left - cm.left), gm = nm < 0 ? Km.top : Km.bottom;
          else {
            let xm = mm.viewState.lineBlockAt(Om);
            null == Ym && (Ym = Math.min(cm.right - cm.left, mm.defaultCharacterWidth * (Om - xm.from))), gm = (nm < 0 ? xm.top : xm.bottom) + ym
          }
          let em = cm.left + Ym,
            Fm = mm.viewState.heightOracle.textHeight >> 1,
            bm = null !== Xm && void 0 !== Xm ? Xm : Fm;
          for (let Vm = 0;; Vm += Fm) {
            let xm = gm + (bm + Vm) * nm,
              Xm = LQ(mm, {
                x: em,
                y: xm
              }, !1, nm);
            if (Qm ? xm > cm.bottom : xm < cm.top) return am.m.cursor(Xm.pos, Xm.assoc);
            let Om = mm.coordsAtPos(Xm.pos, Xm.assoc),
              Km = Om ? (Om.top + Om.bottom) / 2 : 0;
            if (!Om || (Qm ? Km > gm : Km < gm)) return am.m.cursor(Xm.pos, Xm.assoc, void 0, Ym)
          }
        }(this, mm, xm, Qm))
      }
      domAtPos(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(mm, xm)
      }
      posAtDOM(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(mm, xm)
      }
      posAtCoords(mm) {
        let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Qm = LQ(this, mm, xm);
        return Qm && Qm.pos
      }
      posAndSideAtCoords(mm) {
        let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), LQ(this, mm, xm)
      }
      coordsAtPos(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Qm = this.docView.coordsAt(mm, xm);
        if (!Qm || Qm.left == Qm.right) return Qm;
        let am = this.state.doc.lineAt(mm),
          Xm = this.bidiSpans(am);
        return Lm(Qm, Xm[tx.find(Xm, mm - am.from, -1, xm)].dir == cx.LTR == xm > 0)
      }
      coordsForChar(mm) {
        return this.readMeasured(), this.docView.coordsForChar(mm)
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
      textDirectionAt(mm) {
        return !this.state.facet(Bx) || mm < this.viewport.from || mm > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(mm))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(mm) {
        if (mm.length > TX) return Sx(mm.length);
        let xm, Qm = this.textDirectionAt(mm.from);
        for (let Xm of this.bidiCache)
          if (Xm.from == mm.from && Xm.dir == Qm && (Xm.fresh || Jx(Xm.isolates, xm = nQ(this, mm)))) return Xm.order;
        xm || (xm = nQ(this, mm));
        let am = ox(mm.text, Qm, xm);
        return this.bidiCache.push(new dX(mm.from, mm.to, Qm, xm, !0, am)), am
      }
      get hasFocus() {
        var mm;
        return (this.dom.ownerDocument.hasFocus() || km.safari && (null === (mm = this.inputState) || void 0 === mm ? void 0 : mm.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          ax(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(mm) {
        this._root != mm && (this._root = mm, this.observer.setWindow((9 == mm.nodeType ? mm : mm.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let mm of this.plugins) mm.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Qm, Xm, Om, nm;
        return ix.of(new Mx("number" == typeof mm ? am.m.cursor(mm) : mm, null !== (Qm = xm.y) && void 0 !== Qm ? Qm : "nearest", null !== (Xm = xm.x) && void 0 !== Xm ? Xm : "nearest", null !== (Om = xm.yMargin) && void 0 !== Om ? Om : 5, null !== (nm = xm.xMargin) && void 0 !== nm ? nm : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: mm,
          scrollLeft: xm
        } = this.scrollDOM, Qm = this.viewState.scrollAnchorAt(mm);
        return ix.of(new Mx(am.m.cursor(Qm.from), "start", "start", Qm.top - mm, xm, !0))
      }
      setTabFocusMode(mm) {
        null == mm ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof mm ? this.inputState.tabFocusMode = mm ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + mm)
      }
      static domEventHandlers(mm) {
        return Cx.define((() => ({})), {
          eventHandlers: mm
        })
      }
      static domEventObservers(mm) {
        return Cx.define((() => ({})), {
          eventObservers: mm
        })
      }
      static theme(mm, xm) {
        let Qm = Xm.e.newName(),
          am = [yX.of(Qm), vQ.of(uX(`.${Qm}`, mm))];
        return xm && xm.dark && am.push(eX.of(!0)), am
      }
      static baseTheme(mm) {
        return am.x.lowest(vQ.of(uX("." + FX, mm, DX)))
      }
      static findFromDOM(mm) {
        var xm;
        let Qm = mm.querySelector(".cm-content"),
          am = Qm && eQ.get(Qm) || eQ.get(mm);
        return (null === (xm = null === am || void 0 === am ? void 0 : am.root) || void 0 === xm ? void 0 : xm.view) || null
      }
    }
    SX.styleModule = vQ, SX.inputHandler = Nx, SX.clipboardInputFilter = Ix, SX.clipboardOutputFilter = Ex, SX.scrollHandler = lx, SX.focusChangeEffect = wx, SX.perLineTextDirection = Bx, SX.exceptionSink = hx, SX.updateListener = Ux, SX.editable = qx, SX.mouseSelectionStyle = fx, SX.dragMovesSelection = Gx, SX.clickAddsSelectionRange = sx, SX.hx = xQ, SX.blockWrappers = QQ, SX.outerDecorations = aQ, SX.atomicRanges = XQ, SX.bidiIsolatedRanges = OQ, SX.cursorScrollMargin = am.s.define({
      combine: mm => {
        let xm = 5,
          Qm = 5;
        for (let am of mm) "number" == typeof am ? xm = Qm = am : ({
          x: xm,
          y: Qm
        } = am);
        return {
          x: xm,
          y: Qm
        }
      }
    }), SX.scrollMargins = gQ, SX.darkTheme = eX, SX.cspNonce = am.s.define({
      combine: mm => mm.length ? mm[0] : ""
    }), SX.contentAttributes = mQ, SX.editorAttributes = Hx, SX.lineWrapping = SX.contentAttributes.of({
      class: "cm-lineWrapping"
    }), SX.announce = am.J.define();
    const TX = 4096,
      rX = {};
    class dX {
      constructor(mm, xm, Qm, am, Xm, Om) {
        this.from = mm, this.to = xm, this.dir = Qm, this.isolates = am, this.fresh = Xm, this.order = Om
      }
      static update(mm, xm) {
        if (xm.empty && !mm.some((mm => mm.fresh))) return mm;
        let Qm = [],
          am = mm.length ? mm[mm.length - 1].dir : cx.LTR;
        for (let Xm = Math.max(0, mm.length - 10); Xm < mm.length; Xm++) {
          let Om = mm[Xm];
          Om.dir != am || xm.touchesRange(Om.from, Om.to) || Qm.push(new dX(xm.mapPos(Om.from, 1), xm.mapPos(Om.to, -1), Om.dir, Om.isolates, !1, Om.order))
        }
        return Qm
      }
    }

    function sX(mm, xm, Qm) {
      for (let am = mm.state.facet(xm), Xm = am.length - 1; Xm >= 0; Xm--) {
        let xm = am[Xm],
          Om = "function" == typeof xm ? xm(mm) : xm;
        Om && om(Om, Qm)
      }
      return Qm
    }
    const GX = km.mac ? "mac" : km.windows ? "win" : km.linux ? "linux" : "key";

    function fX(mm, xm, Qm) {
      return xm.altKey && (mm = "Alt-" + mm), xm.ctrlKey && (mm = "Ctrl-" + mm), xm.metaKey && (mm = "Meta-" + mm), !1 !== Qm && xm.shiftKey && (mm = "Shift-" + mm), mm
    }
    const hX = am.x.default(SX.domEventHandlers({
        keydown: (mm, xm) => lX(wX(xm.state), mm, xm, "editor")
      })),
      UX = am.s.define({
        enables: hX
      }),
      NX = new WeakMap;

    function wX(mm) {
      let xm = mm.facet(UX),
        Qm = NX.get(xm);
      return Qm || NX.set(xm, Qm = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GX,
          Qm = Object.create(null),
          am = Object.create(null),
          Xm = (mm, xm) => {
            let Qm = am[mm];
            if (null == Qm) am[mm] = xm;
            else if (Qm != xm) throw new Error("Key binding " + mm + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Om = (mm, am, Om, nm, gm) => {
            var Ym, cm;
            let Km = Qm[mm] || (Qm[mm] = Object.create(null)),
              ym = am.split(/ (?!$)/).map((mm => function(mm, xm) {
                const Qm = mm.split(/-(?!$)/);
                let am, Xm, Om, nm, gm = Qm[Qm.length - 1];
                "Space" == gm && (gm = " ");
                for (let Ym = 0; Ym < Qm.length - 1; ++Ym) {
                  const mm = Qm[Ym];
                  if (/^(cmd|meta|m)$/i.test(mm)) nm = !0;
                  else if (/^a(lt)?$/i.test(mm)) am = !0;
                  else if (/^(c|ctrl|control)$/i.test(mm)) Xm = !0;
                  else if (/^s(hift)?$/i.test(mm)) Om = !0;
                  else {
                    if (!/^mod$/i.test(mm)) throw new Error("Unrecognized modifier name: " + mm);
                    "mac" == xm ? nm = !0 : Xm = !0
                  }
                }
                return am && (gm = "Alt-" + gm), Xm && (gm = "Ctrl-" + gm), nm && (gm = "Meta-" + gm), Om && (gm = "Shift-" + gm), gm
              }(mm, xm)));
            for (let xm = 1; xm < ym.length; xm++) {
              let Qm = ym.slice(0, xm).join(" ");
              Xm(Qm, !0), Km[Qm] || (Km[Qm] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [xm => {
                  let am = EX = {
                    view: xm,
                    prefix: Qm,
                    scope: mm
                  };
                  return setTimeout((() => {
                    EX == am && (EX = null)
                  }), BX), !0
                }]
              })
            }
            let em = ym.join(" ");
            Xm(em, !1);
            let Fm = Km[em] || (Km[em] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (cm = null === (Ym = Km._any) || void 0 === Ym ? void 0 : Ym.run) || void 0 === cm ? void 0 : cm.slice()) || []
            });
            Om && Fm.run.push(Om), nm && (Fm.preventDefault = !0), gm && (Fm.stopPropagation = !0)
          };
        for (let nm of mm) {
          let mm = nm.scope ? nm.scope.split(" ") : ["editor"];
          if (nm.any)
            for (let xm of mm) {
              let mm = Qm[xm] || (Qm[xm] = Object.create(null));
              mm._any || (mm._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: am
              } = nm;
              for (let xm in mm) mm[xm].run.push((mm => am(mm, pX)))
            }
          let am = nm[xm] || nm.key;
          if (am)
            for (let xm of mm) Om(xm, am, nm.run, nm.preventDefault, nm.stopPropagation), nm.shift && Om(xm, "Shift-" + am, nm.shift, nm.preventDefault, nm.stopPropagation)
        }
        return Qm
      }(xm.reduce(((mm, xm) => mm.concat(xm)), []))), Qm
    }

    function IX(mm, xm, Qm) {
      return lX(wX(mm.state), xm, mm, Qm)
    }
    let EX = null;
    const BX = 4e3;
    let pX = null;

    function lX(mm, xm, Qm, Xm) {
      pX = xm;
      let cm = function(mm) {
          var xm = !(gm && mm.metaKey && mm.shiftKey && !mm.ctrlKey && !mm.altKey || Ym && mm.shiftKey && mm.key && 1 == mm.key.length || "Unidentified" == mm.key) && mm.key || (mm.shiftKey ? nm : Om)[mm.keyCode] || mm.key || "Unidentified";
          return "Esc" == xm && (xm = "Escape"), "Del" == xm && (xm = "Delete"), "Left" == xm && (xm = "ArrowLeft"), "Up" == xm && (xm = "ArrowUp"), "Right" == xm && (xm = "ArrowRight"), "Down" == xm && (xm = "ArrowDown"), xm
        }(xm),
        Km = (0, am.Q)(cm, 0),
        ym = (0, am.U)(Km) == cm.length && " " != cm,
        em = "",
        Fm = !1,
        bm = !1,
        Vm = !1;
      EX && EX.view == Qm && EX.scope == Xm && (em = EX.prefix + " ", Fa.indexOf(xm.keyCode) < 0 && (bm = !0, EX = null));
      let Dm, um, Pm = new Set,
        tm = mm => {
          if (mm) {
            for (let xm of mm.run)
              if (!Pm.has(xm) && (Pm.add(xm), xm(Qm))) return mm.stopPropagation && (Vm = !0), !0;
            mm.preventDefault && (mm.stopPropagation && (Vm = !0), bm = !0)
          }
          return !1
        },
        Jm = mm[Xm];
      return Jm && (tm(Jm[em + fX(cm, xm, !ym)]) ? Fm = !0 : !ym || !(xm.altKey || xm.metaKey || xm.ctrlKey) || km.windows && xm.ctrlKey && xm.altKey || km.mac && xm.altKey && !xm.ctrlKey && !xm.metaKey || !(Dm = Om[xm.keyCode]) || Dm == cm ? ym && xm.shiftKey && tm(Jm[em + fX(cm, xm, !0)]) && (Fm = !0) : (tm(Jm[em + fX(Dm, xm, !0)]) || xm.shiftKey && (um = nm[xm.keyCode]) != cm && um != Dm && tm(Jm[em + fX(um, xm, !1)])) && (Fm = !0), !Fm && tm(Jm._any) && (Fm = !0)), bm && (Fm = !0), Fm && Vm && xm.stopPropagation(), pX = null, Fm
    }
    class MX {
      constructor(mm, xm, Qm, am, Xm) {
        this.className = mm, this.left = xm, this.top = Qm, this.width = am, this.height = Xm
      }
      draw() {
        let mm = document.createElement("div");
        return mm.className = this.className, this.adjust(mm), mm
      }
      update(mm, xm) {
        return xm.className == this.className && (this.adjust(mm), !0)
      }
      adjust(mm) {
        mm.style.left = this.left + "px", mm.style.top = this.top + "px", null != this.width && (mm.style.width = this.width + "px"), mm.style.height = this.height + "px"
      }
      eq(mm) {
        return this.left == mm.left && this.top == mm.top && this.width == mm.width && this.height == mm.height && this.className == mm.className
      }
      static forRange(mm, xm, Qm) {
        if (Qm.empty) {
          let am = mm.coordsAtPos(Qm.head, Qm.assoc || 1);
          if (!am) return [];
          let Xm = iX(mm);
          return [new MX(xm, am.left - Xm.left, am.top - Xm.top, null, am.bottom - am.top)]
        }
        return function(mm, xm, Qm) {
          if (Qm.to <= mm.viewport.from || Qm.from >= mm.viewport.to) return [];
          let am = Math.max(Qm.from, mm.viewport.from),
            Xm = Math.min(Qm.to, mm.viewport.to),
            Om = mm.textDirection == cx.LTR,
            nm = mm.contentDOM,
            gm = nm.getBoundingClientRect(),
            Ym = iX(mm),
            cm = nm.querySelector(".cm-line"),
            Km = cm && window.getComputedStyle(cm),
            ym = gm.left + (Km ? parseInt(Km.paddingLeft) + Math.min(0, parseInt(Km.textIndent)) : 0),
            em = gm.right - (Km ? parseInt(Km.paddingRight) : 0),
            Fm = MQ(mm, am, 1),
            bm = MQ(mm, Xm, -1),
            Vm = Fm.type == Gm.Text ? Fm : null,
            Dm = bm.type == Gm.Text ? bm : null;
          Vm && (mm.lineWrapping || Fm.widgetLineBreaks) && (Vm = WX(mm, am, 1, Vm));
          Dm && (mm.lineWrapping || bm.widgetLineBreaks) && (Dm = WX(mm, Xm, -1, Dm));
          if (Vm && Dm && Vm.from == Dm.from && Vm.to == Dm.to) return Pm(tm(Qm.from, Qm.to, Vm));
          {
            let xm = Vm ? tm(Qm.from, null, Vm) : Jm(Fm, !1),
              am = Dm ? tm(null, Qm.to, Dm) : Jm(bm, !0),
              Xm = [];
            return (Vm || Fm).to < (Dm || bm).from - (Vm && Dm ? 1 : 0) || Fm.widgetLineBreaks > 1 && xm.bottom + mm.defaultLineHeight / 2 < am.top ? Xm.push(um(ym, xm.bottom, em, am.top)) : xm.bottom < am.top && mm.elementAtHeight((xm.bottom + am.top) / 2).type == Gm.Text && (xm.bottom = am.top = (xm.bottom + am.top) / 2), Pm(xm).concat(Xm).concat(Pm(am))
          }

          function um(mm, Qm, am, Xm) {
            return new MX(xm, mm - Ym.left, Qm - Ym.top, Math.max(0, am - mm), Xm - Qm)
          }

          function Pm(mm) {
            let {
              top: xm,
              bottom: Qm,
              horizontal: am
            } = mm, Xm = [];
            for (let Om = 0; Om < am.length; Om += 2) Xm.push(um(am[Om], xm, am[Om + 1], Qm));
            return Xm
          }

          function tm(xm, Qm, am) {
            let Xm = 1e9,
              nm = -1e9,
              gm = [];

            function Ym(xm, Qm, Ym, cm, Km) {
              let Fm = mm.coordsAtPos(xm, xm == am.to ? -2 : 2),
                bm = mm.coordsAtPos(Ym, Ym == am.from ? 2 : -2);
              Fm && bm && (Xm = Math.min(Fm.top, bm.top, Xm), nm = Math.max(Fm.bottom, bm.bottom, nm), Km == cx.LTR ? gm.push(Om && Qm ? ym : Fm.left, Om && cm ? em : bm.right) : gm.push(!Om && cm ? ym : bm.left, !Om && Qm ? em : Fm.right))
            }
            let cm = null !== xm && void 0 !== xm ? xm : am.from,
              Km = null !== Qm && void 0 !== Qm ? Qm : am.to;
            for (let Om of mm.yxm)
              if (Om.to > cm && Om.from < Km)
                for (let am = Math.max(Om.from, cm), Xm = Math.min(Om.to, Km);;) {
                  let Om = mm.state.doc.lineAt(am);
                  for (let nm of mm.bidiSpans(Om)) {
                    let mm = nm.from + Om.from,
                      gm = nm.to + Om.from;
                    if (mm >= Xm) break;
                    gm > am && Ym(Math.max(mm, am), null == xm && mm <= cm, Math.min(gm, Xm), null == Qm && gm >= Km, nm.dir)
                  }
                  if (am = Om.to + 1, am >= Xm) break
                }
            return 0 == gm.length && Ym(cm, null == xm, Km, null == Qm, mm.textDirection), {
              top: Xm,
              bottom: nm,
              horizontal: gm
            }
          }

          function Jm(mm, xm) {
            let Qm = gm.top + (xm ? mm.top : mm.bottom);
            return {
              top: Qm,
              bottom: Qm,
              horizontal: []
            }
          }
        }(mm, xm, Qm)
      }
    }

    function iX(mm) {
      let xm = mm.scrollDOM.getBoundingClientRect();
      return {
        left: (mm.textDirection == cx.LTR ? xm.left : xm.right - mm.scrollDOM.clientWidth * mm.scaleX) - mm.scrollDOM.scrollLeft * mm.scaleX,
        top: xm.top - mm.scrollDOM.scrollTop * mm.scaleY
      }
    }

    function WX(mm, xm, Qm, am) {
      let Xm = mm.coordsAtPos(xm, 2 * Qm);
      if (!Xm) return am;
      let Om = mm.dom.getBoundingClientRect(),
        nm = (Xm.top + Xm.bottom) / 2,
        gm = mm.posAtCoords({
          x: Om.left + 1,
          y: nm
        }),
        Ym = mm.posAtCoords({
          x: Om.right - 1,
          y: nm
        });
      return null == gm || null == Ym ? am : {
        from: Math.max(am.from, Math.min(gm, Ym)),
        to: Math.min(am.to, Math.max(gm, Ym))
      }
    }
    class jX {
      constructor(mm, xm) {
        this.view = mm, this.layer = xm, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = mm.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), xm.above && this.dom.classList.add("cm-layer-above"), xm.class && this.dom.classList.add(xm.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(mm.state), mm.requestMeasure(this.measureReq), xm.mount && xm.mount(this.dom, mm)
      }
      update(mm) {
        mm.startState.facet(qX) != mm.state.facet(qX) && this.setOrder(mm.state), (this.layer.update(mm, this.dom) || mm.geometryChanged) && (this.scale(), mm.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(mm) {
        !1 !== this.layer.updateOnDocViewUpdate && mm.requestMeasure(this.measureReq)
      }
      setOrder(mm) {
        let xm = 0,
          Qm = mm.facet(qX);
        for (; xm < Qm.length && Qm[xm] != this.layer;) xm++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - xm)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: mm,
          scaleY: xm
        } = this.view;
        mm == this.scaleX && xm == this.scaleY || (this.scaleX = mm, this.scaleY = xm, this.dom.style.transform = `scale(${1/mm}, ${1/xm})`)
      }
      draw(mm) {
        if (mm.length != this.drawn.length || mm.some(((mm, xm) => {
            return Qm = mm, am = this.drawn[xm], !(Qm.constructor == am.constructor && Qm.eq(am));
            var Qm, am
          }))) {
          let xm = this.dom.firstChild,
            Qm = 0;
          for (let am of mm) am.update && xm && am.constructor && this.drawn[Qm].constructor && am.update(xm, this.drawn[Qm]) ? (xm = xm.nextSibling, Qm++) : this.dom.insertBefore(am.draw(), xm);
          for (; xm;) {
            let mm = xm.nextSibling;
            xm.remove(), xm = mm
          }
          this.drawn = mm, km.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const qX = am.s.define();

    function zX(mm) {
      return [Cx.define((xm => new jX(xm, mm))), qX.of(mm)]
    }
    const LX = am.s.define({
      combine: mm => (0, am.Y)(mm, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (mm, xm) => Math.min(mm, xm),
        drawRangeCursor: (mm, xm) => mm || xm
      })
    });

    function CX() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [LX.of(mm), HX, xO, QO, px.of(!0)]
    }

    function RX(mm) {
      return mm.startState.facet(LX) != mm.state.facet(LX)
    }
    const HX = zX({
      above: !0,
      markers(mm) {
        let {
          state: xm
        } = mm, Qm = xm.facet(LX), Xm = [];
        for (let Om of xm.selection.iy) {
          let nm = Om == xm.selection.main;
          if (Om.empty || Qm.drawRangeCursor && !(nm && km.ios && Qm.iosSelectionHandles)) {
            let xm = nm ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Qm = Om.empty ? Om : am.m.cursor(Om.head, Om.assoc);
            for (let am of MX.forRange(mm, xm, Qm)) Xm.push(am)
          }
        }
        return Xm
      },
      update(mm, xm) {
        mm.transactions.some((mm => mm.selection)) && (xm.style.animationName = "cm-blink" == xm.style.animationName ? "cm-blink2" : "cm-blink");
        let Qm = RX(mm);
        return Qm && mO(mm.state, xm), mm.docChanged || mm.selectionSet || Qm
      },
      mount(mm, xm) {
        mO(xm.state, mm)
      },
      class: "cm-cursorLayer"
    });

    function mO(mm, xm) {
      xm.style.animationDuration = mm.facet(LX).cursorBlinkRate + "ms"
    }
    const xO = zX({
        above: !1,
        markers(mm) {
          let xm = [],
            {
              main: Qm,
              iy: Xm
            } = mm.state.selection;
          for (let am of Xm)
            if (!am.empty)
              for (let Qm of MX.forRange(mm, "cm-selectionBackground", am)) xm.push(Qm);
          if (km.ios && !Qm.empty && mm.state.facet(LX).iosSelectionHandles) {
            for (let Xm of MX.forRange(mm, "cm-selectionHandle cm-selectionHandle-start", am.m.cursor(Qm.from, 1))) xm.push(Xm);
            for (let Xm of MX.forRange(mm, "cm-selectionHandle cm-selectionHandle-end", am.m.cursor(Qm.to, 1))) xm.push(Xm)
          }
          return xm
        },
        update: (mm, xm) => mm.docChanged || mm.selectionSet || mm.viewportChanged || RX(mm),
        class: "cm-selectionLayer"
      }),
      QO = am.x.highest(SX.theme({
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
      aO = am.J.define({
        map: (mm, xm) => null == mm ? null : xm.mapPos(mm)
      }),
      XO = am.K.define({
        create: () => null,
        update: (mm, xm) => (null != mm && (mm = xm.changes.mapPos(mm)), xm.effects.reduce(((mm, xm) => xm.is(aO) ? xm.value : mm), mm))
      }),
      OO = Cx.fromClass(class {
        constructor(mm) {
          this.view = mm, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(mm) {
          var xm;
          let Qm = mm.state.field(XO);
          null == Qm ? null != this.cursor && (null === (xm = this.cursor) || void 0 === xm || xm.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (mm.startState.field(XO) != Qm || mm.docChanged || mm.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: mm
          } = this, xm = mm.state.field(XO), Qm = null != xm && mm.coordsAtPos(xm);
          if (!Qm) return null;
          let am = mm.scrollDOM.getBoundingClientRect();
          return {
            left: Qm.left - am.left + mm.scrollDOM.scrollLeft * mm.scaleX,
            top: Qm.top - am.top + mm.scrollDOM.scrollTop * mm.scaleY,
            height: Qm.bottom - Qm.top
          }
        }
        drawCursor(mm) {
          if (this.cursor) {
            let {
              scaleX: xm,
              scaleY: Qm
            } = this.view;
            mm ? (this.cursor.style.left = mm.left / xm + "px", this.cursor.style.top = mm.top / Qm + "px", this.cursor.style.height = mm.height / Qm + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(mm) {
          this.view.state.field(XO) != mm && this.view.dispatch({
            effects: aO.of(mm)
          })
        }
      }, {
        eventObservers: {
          dragover(mm) {
            this.setDropPos(this.view.posAtCoords({
              x: mm.clientX,
              y: mm.clientY
            }))
          },
          dragleave(mm) {
            mm.target != this.view.contentDOM && this.view.contentDOM.contains(mm.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function nO() {
      return [XO, OO]
    }

    function gO(mm, xm, Qm, am, Xm) {
      xm.lastIndex = 0;
      for (let Om, nm = mm.iterRange(Qm, am), gm = Qm; !nm.next().done; gm += nm.value.length)
        if (!nm.lineBreak)
          for (; Om = xm.exec(nm.value);) Xm(gm + Om.index, Om)
    }
    class YO {
      constructor(mm) {
        const {
          regexp: xm,
          decoration: Qm,
          decorate: am,
          boundary: Xm,
          maxLength: Om = 1e3
        } = mm;
        if (!xm.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = xm, am) this.addMatch = (mm, xm, Qm, Xm) => am(Xm, Qm, Qm + mm[0].length, mm, xm);
        else if ("function" == typeof Qm) this.addMatch = (mm, xm, am, Xm) => {
          let Om = Qm(mm, xm, am);
          Om && Xm(am, am + mm[0].length, Om)
        };
        else {
          if (!Qm) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (mm, xm, am, Xm) => Xm(am, am + mm[0].length, Qm)
        }
        this.boundary = Xm, this.maxLength = Om
      }
      createDeco(mm) {
        let xm = new am.B,
          Qm = xm.add.bind(xm);
        for (let {
            from: am,
            to: Xm
          }
          of
          function(mm, xm) {
            let Qm = mm.yxm;
            if (1 == Qm.length && Qm[0].from == mm.viewport.from && Qm[0].to == mm.viewport.to) return Qm;
            let am = [];
            for (let {
                from: Xm,
                to: Om
              }
              of Qm) Xm = Math.max(mm.state.doc.lineAt(Xm).from, Xm - xm), Om = Math.min(mm.state.doc.lineAt(Om).to, Om + xm), am.length && am[am.length - 1].to >= Xm ? am[am.length - 1].to = Om : am.push({
              from: Xm,
              to: Om
            });
            return am
          }(mm, this.maxLength)) gO(mm.state.doc, this.regexp, am, Xm, ((xm, am) => this.addMatch(am, mm, xm, Qm)));
        return xm.finish()
      }
      updateDeco(mm, xm) {
        let Qm = 1e9,
          am = -1;
        return mm.docChanged && mm.changes.iterChanges(((xm, Xm, Om, nm) => {
          nm >= mm.view.viewport.from && Om <= mm.view.viewport.to && (Qm = Math.min(Om, Qm), am = Math.max(nm, am))
        })), mm.viewportMoved || am - Qm > 1e3 ? this.createDeco(mm.view) : am > -1 ? this.updateRange(mm.view, xm.map(mm.changes), Qm, am) : xm
      }
      updateRange(mm, xm, Qm, am) {
        for (let Xm of mm.yxm) {
          let Om = Math.max(Xm.from, Qm),
            nm = Math.min(Xm.to, am);
          if (nm >= Om) {
            let Qm = mm.state.doc.lineAt(Om),
              am = Qm.to < nm ? mm.state.doc.lineAt(nm) : Qm,
              gm = Math.max(Xm.from, Qm.from),
              Ym = Math.min(Xm.to, am.to);
            if (this.boundary) {
              for (; Om > Qm.from; Om--)
                if (this.boundary.test(Qm.text[Om - 1 - Qm.from])) {
                  gm = Om;
                  break
                } for (; nm < am.to; nm++)
                if (this.boundary.test(am.text[nm - am.from])) {
                  Ym = nm;
                  break
                }
            }
            let cm, Km = [],
              ym = (mm, xm, Qm) => Km.push(Qm.range(mm, xm));
            if (Qm == am)
              for (this.regexp.lastIndex = gm - Qm.from;
                (cm = this.regexp.exec(Qm.text)) && cm.index < Ym - Qm.from;) this.addMatch(cm, mm, cm.index + Qm.from, ym);
            else gO(mm.state.doc, this.regexp, gm, Ym, ((xm, Qm) => this.addMatch(Qm, mm, xm, ym)));
            xm = xm.update({
              filterFrom: gm,
              filterTo: Ym,
              filter: (mm, xm) => mm < gm || xm > Ym,
              add: Km
            })
          }
        }
        return xm
      }
    }
    const vO = null != /x/.unicode ? "gu" : "g",
      cO = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", vO),
      KO = {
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
    let yO = null;
    const eO = am.s.define({
      combine(mm) {
        let xm = (0, am.Y)(mm, {
          render: null,
          specialChars: cO,
          addSpecialChars: null
        });
        return (xm.replaceTabs = ! function() {
          var mm;
          if (null == yO && "undefined" != typeof document && document.body) {
            let xm = document.body.style;
            yO = null != (null !== (mm = xm.tabSize) && void 0 !== mm ? mm : xm.MozTabSize)
          }
          return yO || !1
        }()) && (xm.specialChars = new RegExp("\t|" + xm.specialChars.source, vO)), xm.addSpecialChars && (xm.specialChars = new RegExp(xm.specialChars.source + "|" + xm.addSpecialChars.source, vO)), xm
      }
    });

    function FO() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [eO.of(mm), bO || (bO = Cx.fromClass(class {
        constructor(mm) {
          this.view = mm, this.hx = fm.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(mm.state.facet(eO)), this.hx = this.decorator.createDeco(mm)
        }
        makeDecorator(mm) {
          return new YO({
            regexp: mm.specialChars,
            decoration: (xm, Qm, Xm) => {
              let {
                doc: Om
              } = Qm.state, nm = (0, am.Q)(xm[0], 0);
              if (9 == nm) {
                let mm = Om.lineAt(Xm),
                  xm = Qm.state.tabSize,
                  nm = (0, am.$)(mm.text, xm, Xm - mm.from);
                return fm.replace({
                  widget: new DO((xm - nm % xm) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[nm] || (this.decorationCache[nm] = fm.replace({
                widget: new VO(mm, nm)
              }))
            },
            boundary: mm.replaceTabs ? void 0 : /[^]/
          })
        }
        update(mm) {
          let xm = mm.state.facet(eO);
          mm.startState.facet(eO) != xm ? (this.decorator = this.makeDecorator(xm), this.hx = this.decorator.createDeco(mm.view)) : this.hx = this.decorator.updateDeco(mm, this.hx)
        }
      }, {
        hx: mm => mm.hx
      }))]
    }
    let bO = null;
    class VO extends sm {
      constructor(mm, xm) {
        super(), this.options = mm, this.code = xm
      }
      eq(mm) {
        return mm.code == this.code
      }
      toDOM(mm) {
        let xm = function(mm) {
            return mm >= 32 ? "\u2022" : 10 == mm ? "\u2424" : String.fromCharCode(9216 + mm)
          }(this.code),
          Qm = mm.state.phrase("Control character") + " " + (KO[this.code] || "0x" + this.code.toString(16)),
          am = this.options.render && this.options.render(this.code, Qm, xm);
        if (am) return am;
        let Xm = document.createElement("span");
        return Xm.textContent = xm, Xm.title = Qm, Xm.setAttribute("aria-label", Qm), Xm.className = "cm-specialChar", Xm
      }
      ignoreEvent() {
        return !1
      }
    }
    class DO extends sm {
      constructor(mm) {
        super(), this.width = mm
      }
      eq(mm) {
        return mm.width == this.width
      }
      toDOM() {
        let mm = document.createElement("span");
        return mm.textContent = "\t", mm.className = "cm-tab", mm.style.width = this.width + "px", mm
      }
      ignoreEvent() {
        return !1
      }
    }

    function uO() {
      return tO
    }
    const PO = fm.line({
        class: "cm-activeLine"
      }),
      tO = Cx.fromClass(class {
        constructor(mm) {
          this.hx = this.getDeco(mm)
        }
        update(mm) {
          (mm.docChanged || mm.selectionSet) && (this.hx = this.getDeco(mm.view))
        }
        getDeco(mm) {
          let xm = -1,
            Qm = [];
          for (let am of mm.state.selection.iy) {
            let Xm = mm.lineBlockAt(am.head);
            Xm.from > xm && (Qm.push(PO.range(Xm.from)), xm = Xm.from)
          }
          return fm.set(Qm)
        }
      }, {
        hx: mm => mm.hx
      });
    class JO extends sm {
      constructor(mm) {
        super(), this.content = mm
      }
      toDOM(mm) {
        let xm = document.createElement("span");
        return xm.className = "cm-placeholder", xm.style.pointerEvents = "none", xm.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(mm) : this.content.cloneNode(!0)), xm.setAttribute("aria-hidden", "true"), xm
      }
      coordsAt(mm) {
        let xm = mm.firstChild ? Mm(mm.firstChild) : [];
        if (!xm.length) return null;
        let Qm = window.getComputedStyle(mm.parentNode),
          am = Lm(xm[0], "rtl" != Qm.direction),
          Xm = parseInt(Qm.lineHeight);
        return am.bottom - am.top > 1.5 * Xm ? {
          left: am.left,
          right: am.right,
          top: am.top,
          bottom: am.top + Xm
        } : am
      }
      ignoreEvent() {
        return !1
      }
    }

    function AO(mm) {
      let xm = Cx.fromClass(class {
        constructor(xm) {
          this.view = xm, this.placeholder = mm ? fm.set([fm.widget({
            widget: new JO(mm),
            side: 1
          }).range(0)]) : fm.none
        }
        get hx() {
          return this.view.state.doc.length ? fm.none : this.placeholder
        }
      }, {
        hx: mm => mm.hx
      });
      return "string" == typeof mm ? [xm, SX.contentAttributes.of({
        "aria-placeholder": mm
      })] : xm
    }
    const ZO = 2e3;

    function kO(mm, xm) {
      let Qm = mm.posAtCoords({
          x: xm.clientX,
          y: xm.clientY
        }, !1),
        Xm = mm.state.doc.lineAt(Qm),
        Om = Qm - Xm.from,
        nm = Om > ZO ? -1 : Om == Xm.length ? function(mm, xm) {
          let Qm = mm.coordsAtPos(mm.viewport.from);
          return Qm ? Math.round(Math.abs((Qm.left - xm) / mm.defaultCharacterWidth)) : -1
        }(mm, xm.clientX) : (0, am.$)(Xm.text, mm.state.tabSize, Qm - Xm.from);
      return {
        line: Xm.number,
        col: nm,
        off: Om
      }
    }

    function oO(mm, xm) {
      let Qm = kO(mm, xm),
        Xm = mm.state.selection;
      return Qm ? {
        update(mm) {
          if (mm.docChanged) {
            let xm = mm.changes.mapPos(mm.startState.doc.line(Qm.line).from),
              am = mm.state.doc.lineAt(xm);
            Qm = {
              line: am.number,
              col: Qm.col,
              off: Math.min(Qm.off, am.length)
            }, Xm = Xm.map(mm.changes)
          }
        },
        get(xm, Om, nm) {
          let gm = kO(mm, xm);
          if (!gm) return Xm;
          let Ym = function(mm, xm, Qm) {
            let Xm = Math.min(xm.line, Qm.line),
              Om = Math.max(xm.line, Qm.line),
              nm = [];
            if (xm.off > ZO || Qm.off > ZO || xm.col < 0 || Qm.col < 0) {
              let gm = Math.min(xm.off, Qm.off),
                Ym = Math.max(xm.off, Qm.off);
              for (let xm = Xm; xm <= Om; xm++) {
                let Qm = mm.doc.line(xm);
                Qm.length <= Ym && nm.push(am.m.range(Qm.from + gm, Qm.to + Ym))
              }
            } else {
              let gm = Math.min(xm.col, Qm.col),
                Ym = Math.max(xm.col, Qm.col);
              for (let xm = Xm; xm <= Om; xm++) {
                let Qm = mm.doc.line(xm),
                  Xm = (0, am.db)(Qm.text, gm, mm.tabSize, !0);
                if (Xm < 0) nm.push(am.m.cursor(Qm.to));
                else {
                  let xm = (0, am.db)(Qm.text, Ym, mm.tabSize);
                  nm.push(am.m.range(Qm.from + Xm, Qm.from + xm))
                }
              }
            }
            return nm
          }(mm.state, Qm, gm);
          return Ym.length ? nm ? am.m.create(Ym.concat(Xm.iy)) : am.m.create(Ym) : Xm
        }
      } : null
    }

    function SO(mm) {
      let xm = (null === mm || void 0 === mm ? void 0 : mm.eventFilter) || (mm => mm.altKey && 0 == mm.button);
      return SX.mouseSelectionStyle.of(((mm, Qm) => xm(Qm) ? oO(mm, Qm) : null))
    }
    const TO = {
        Alt: [18, mm => !!mm.altKey],
        Control: [17, mm => !!mm.ctrlKey],
        Shift: [16, mm => !!mm.shiftKey],
        Meta: [91, mm => !!mm.metaKey]
      },
      rO = {
        style: "cursor: crosshair"
      };

    function dO() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [xm, Qm] = TO[mm.key || "Alt"],
        am = Cx.fromClass(class {
          constructor(mm) {
            this.view = mm, this.isDown = !1
          }
          set(mm) {
            this.isDown != mm && (this.isDown = mm, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(mm) {
              this.set(mm.keyCode == xm || Qm(mm))
            },
            keyup(mm) {
              mm.keyCode != xm && Qm(mm) || this.set(!1)
            },
            mousemove(mm) {
              this.set(Qm(mm))
            }
          }
        });
      return [am, SX.contentAttributes.of((mm => {
        var xm;
        return (null === (xm = mm.plugin(am)) || void 0 === xm ? void 0 : xm.isDown) ? rO : null
      }))]
    }
    const sO = "-10000px";
    class GO {
      constructor(mm, xm, Qm, am) {
        this.facet = xm, this.createTooltipView = Qm, this.removeTooltipView = am, this.input = mm.state.facet(xm), this.tooltips = this.input.filter((mm => mm));
        let Xm = null;
        this.tooltipViews = this.tooltips.map((mm => Xm = Qm(mm, Xm)))
      }
      update(mm, xm) {
        var Qm;
        let am = mm.state.facet(this.facet),
          Xm = am.filter((mm => mm));
        if (am === this.input) {
          for (let xm of this.tooltipViews) xm.update && xm.update(mm);
          return !1
        }
        let Om = [],
          nm = xm ? [] : null;
        for (let gm = 0; gm < Xm.length; gm++) {
          let Qm = Xm[gm],
            am = -1;
          if (Qm) {
            for (let mm = 0; mm < this.tooltips.length; mm++) {
              let xm = this.tooltips[mm];
              xm && xm.create == Qm.create && (am = mm)
            }
            if (am < 0) Om[gm] = this.createTooltipView(Qm, gm ? Om[gm - 1] : null), nm && (nm[gm] = !!Qm.above);
            else {
              let Qm = Om[gm] = this.tooltipViews[am];
              nm && (nm[gm] = xm[am]), Qm.update && Qm.update(mm)
            }
          }
        }
        for (let gm of this.tooltipViews) Om.indexOf(gm) < 0 && (this.removeTooltipView(gm), null === (Qm = gm.destroy) || void 0 === Qm || Qm.call(gm));
        return xm && (nm.forEach(((mm, Qm) => xm[Qm] = mm)), xm.length = nm.length), this.input = am, this.tooltips = Xm, this.tooltipViews = Om, !0
      }
    }

    function fO(mm) {
      let xm = mm.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: xm.clientHeight,
        right: xm.clientWidth
      }
    }
    const hO = am.s.define({
        combine: mm => {
          var xm, Qm, am;
          return {
            position: km.ios ? "absolute" : (null === (xm = mm.find((mm => mm.position))) || void 0 === xm ? void 0 : xm.position) || "fixed",
            parent: (null === (Qm = mm.find((mm => mm.parent))) || void 0 === Qm ? void 0 : Qm.parent) || null,
            tooltipSpace: (null === (am = mm.find((mm => mm.tooltipSpace))) || void 0 === am ? void 0 : am.tooltipSpace) || fO
          }
        }
      }),
      UO = new WeakMap,
      NO = Cx.fromClass(class {
        constructor(mm) {
          this.view = mm, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let xm = mm.state.facet(hO);
          this.position = xm.position, this.parent = xm.parent, this.classes = mm.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new GO(mm, BO, ((mm, xm) => this.createTooltip(mm, xm)), (mm => {
            this.resizeObserver && this.resizeObserver.unobserve(mm.dom), mm.dom.remove()
          })), this.above = this.manager.tooltips.map((mm => !!mm.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((mm => {
            Date.now() > this.lastTransaction - 50 && mm.length > 0 && mm[mm.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), mm.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let mm of this.manager.tooltipViews) this.intersectionObserver.observe(mm.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(mm) {
          mm.transactions.length && (this.lastTransaction = Date.now());
          let xm = this.manager.update(mm, this.above);
          xm && this.observeIntersection();
          let Qm = xm || mm.geometryChanged,
            am = mm.state.facet(hO);
          if (am.position != this.position && !this.madeAbsolute) {
            this.position = am.position;
            for (let mm of this.manager.tooltipViews) mm.dom.style.position = this.position;
            Qm = !0
          }
          if (am.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = am.parent, this.createContainer();
            for (let mm of this.manager.tooltipViews) this.container.appendChild(mm.dom);
            Qm = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Qm && this.maybeMeasure()
        }
        createTooltip(mm, xm) {
          let Qm = mm.create(this.view),
            am = xm ? xm.dom : null;
          if (Qm.dom.classList.add("cm-tooltip"), mm.arrow && !Qm.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let mm = document.createElement("div");
            mm.className = "cm-tooltip-arrow", Qm.dom.appendChild(mm)
          }
          return Qm.dom.style.position = this.position, Qm.dom.style.top = sO, Qm.dom.style.left = "0px", this.container.insertBefore(Qm.dom, am), Qm.mount && Qm.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Qm.dom), Qm
        }
        destroy() {
          var mm, xm, Qm;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let am of this.manager.tooltipViews) am.dom.remove(), null === (mm = am.destroy) || void 0 === mm || mm.call(am);
          this.parent && this.container.remove(), null === (xm = this.resizeObserver) || void 0 === xm || xm.disconnect(), null === (Qm = this.intersectionObserver) || void 0 === Qm || Qm.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let mm = 1,
            xm = 1,
            Qm = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: mm
            } = this.manager.tooltipViews[0];
            if (km.safari) {
              let xm = mm.getBoundingClientRect();
              Qm = Math.abs(xm.top + 1e4) > 1 || Math.abs(xm.left) > 1
            } else Qm = !!mm.offsetParent && mm.offsetParent != this.container.ownerDocument.body
          }
          if (Qm || "absolute" == this.position)
            if (this.parent) {
              let Qm = this.parent.getBoundingClientRect();
              Qm.width && Qm.height && (mm = Qm.width / this.parent.offsetWidth, xm = Qm.height / this.parent.offsetHeight)
            } else({
              scaleX: mm,
              scaleY: xm
            } = this.view.viewState);
          let am = this.view.scrollDOM.getBoundingClientRect(),
            Xm = YQ(this.view);
          return {
            visible: {
              left: am.left + Xm.left,
              top: am.top + Xm.top,
              right: am.right - Xm.right,
              bottom: am.bottom - Xm.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((mm, xm) => {
              let Qm = this.manager.tooltipViews[xm];
              return Qm.getCoords ? Qm.getCoords(mm.pos) : this.view.coordsAtPos(mm.pos)
            })),
            size: this.manager.tooltipViews.map((mm => {
              let {
                dom: xm
              } = mm;
              return xm.getBoundingClientRect()
            })),
            space: this.view.state.facet(hO).tooltipSpace(this.view),
            scaleX: mm,
            scaleY: xm,
            makeAbsolute: Qm
          }
        }
        writeMeasure(mm) {
          var xm;
          if (mm.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let mm of this.manager.tooltipViews) mm.dom.style.position = "absolute"
          }
          let {
            visible: Qm,
            space: am,
            scaleX: Xm,
            scaleY: Om
          } = mm, nm = [];
          for (let gm = 0; gm < this.manager.tooltips.length; gm++) {
            let Ym = this.manager.tooltips[gm],
              cm = this.manager.tooltipViews[gm],
              {
                dom: Km
              } = cm,
              ym = mm.pos[gm],
              em = mm.size[gm];
            if (!ym || !1 !== Ym.clip && (ym.bottom <= Math.max(Qm.top, am.top) || ym.top >= Math.min(Qm.bottom, am.bottom) || ym.right < Math.max(Qm.left, am.left) - .1 || ym.left > Math.min(Qm.right, am.right) + .1)) {
              Km.style.top = sO;
              continue
            }
            let Fm = Ym.arrow ? cm.dom.querySelector(".cm-tooltip-arrow") : null,
              bm = Fm ? 7 : 0,
              Vm = em.right - em.left,
              Dm = null !== (xm = UO.get(cm)) && void 0 !== xm ? xm : em.bottom - em.top,
              um = cm.offset || EO,
              Pm = this.view.textDirection == cx.LTR,
              tm = em.width > am.right - am.left ? Pm ? am.left : am.right - em.width : Pm ? Math.max(am.left, Math.min(ym.left - (Fm ? 14 : 0) + um.x, am.right - Vm)) : Math.min(Math.max(am.left, ym.left - Vm + (Fm ? 14 : 0) - um.x), am.right - Vm),
              Jm = this.above[gm];
            !Ym.strictSide && (Jm ? ym.top - Dm - bm - um.y < am.top : ym.bottom + Dm + bm + um.y > am.bottom) && Jm == am.bottom - ym.bottom > ym.top - am.top && (Jm = this.above[gm] = !Jm);
            let Am = (Jm ? ym.top - am.top : am.bottom - ym.bottom) - bm;
            if (Am < Dm && !1 !== cm.resize) {
              if (Am < this.view.defaultLineHeight) {
                Km.style.top = sO;
                continue
              }
              UO.set(cm, Dm), Km.style.height = (Dm = Am) / Om + "px"
            } else Km.style.height && (Km.style.height = "");
            let Zm = Jm ? ym.top - Dm - bm - um.y : ym.bottom + bm + um.y,
              km = tm + Vm;
            if (!0 !== cm.overlap)
              for (let mm of nm) mm.left < km && mm.right > tm && mm.top < Zm + Dm && mm.bottom > Zm && (Zm = Jm ? mm.top - Dm - 2 - bm : mm.bottom + bm + 2);
            if ("absolute" == this.position ? (Km.style.top = (Zm - mm.parent.top) / Om + "px", wO(Km, (tm - mm.parent.left) / Xm)) : (Km.style.top = Zm / Om + "px", wO(Km, tm / Xm)), Fm) {
              let mm = ym.left + (Pm ? um.x : -um.x) - (tm + 14 - 7);
              Fm.style.left = mm / Xm + "px"
            }!0 !== cm.overlap && nm.push({
              left: tm,
              top: Zm,
              right: km,
              bottom: Zm + Dm
            }), Km.classList.toggle("cm-tooltip-above", Jm), Km.classList.toggle("cm-tooltip-below", !Jm), cm.positioned && cm.positioned(mm.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let mm of this.manager.tooltipViews) mm.dom.style.top = sO
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function wO(mm, xm) {
      let Qm = parseInt(mm.style.left, 10);
      (isNaN(Qm) || Math.abs(xm - Qm) > 1) && (mm.style.left = xm + "px")
    }
    const IO = SX.baseTheme({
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
      EO = {
        x: 0,
        y: 0
      },
      BO = am.s.define({
        enables: [NO, IO]
      }),
      pO = am.s.define({
        combine: mm => mm.reduce(((mm, xm) => mm.concat(xm)), [])
      });
    class lO {
      static create(mm) {
        return new lO(mm)
      }
      constructor(mm) {
        this.view = mm, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new GO(mm, pO, ((mm, xm) => this.createHostedView(mm, xm)), (mm => mm.dom.remove()))
      }
      createHostedView(mm, xm) {
        let Qm = mm.create(this.view);
        return Qm.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Qm.dom, xm ? xm.dom.nextSibling : this.dom.firstChild), this.mounted && Qm.mount && Qm.mount(this.view), Qm
      }
      mount(mm) {
        for (let xm of this.manager.tooltipViews) xm.mount && xm.mount(mm);
        this.mounted = !0
      }
      positioned(mm) {
        for (let xm of this.manager.tooltipViews) xm.positioned && xm.positioned(mm)
      }
      update(mm) {
        this.manager.update(mm)
      }
      destroy() {
        var mm;
        for (let xm of this.manager.tooltipViews) null === (mm = xm.destroy) || void 0 === mm || mm.call(xm)
      }
      passProp(mm) {
        let xm;
        for (let Qm of this.manager.tooltipViews) {
          let am = Qm[mm];
          if (void 0 !== am)
            if (void 0 === xm) xm = am;
            else if (xm !== am) return
        }
        return xm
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
    const MO = BO.compute([pO], (mm => {
      let xm = mm.facet(pO);
      return 0 === xm.length ? null : {
        pos: Math.min(...xm.map((mm => mm.pos))),
        end: Math.max(...xm.map((mm => {
          var xm;
          return null !== (xm = mm.end) && void 0 !== xm ? xm : mm.pos
        }))),
        create: lO.create,
        above: xm[0].above,
        arrow: xm.some((mm => mm.arrow))
      }
    }));
    class iO {
      constructor(mm, xm, Qm, am, Xm) {
        this.view = mm, this.source = xm, this.field = Qm, this.setHover = am, this.hoverTime = Xm, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: mm.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), mm.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), mm.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let mm = Date.now() - this.lastMove.time;
        mm < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - mm) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: mm,
          lastMove: xm
        } = this, Qm = mm.docView.tile.nearest(xm.target);
        if (!Qm) return;
        let am, Xm = 1;
        if (Qm.isWidget()) am = Qm.posAtStart;
        else {
          if (am = mm.posAtCoords(xm), null == am) return;
          let Qm = mm.coordsAtPos(am);
          if (!Qm || xm.y < Qm.top || xm.y > Qm.bottom || xm.x < Qm.left - mm.defaultCharacterWidth || xm.x > Qm.right + mm.defaultCharacterWidth) return;
          let Om = mm.bidiSpans(mm.state.doc.lineAt(am)).find((mm => mm.from <= am && mm.to >= am)),
            nm = Om && Om.dir == cx.RTL ? -1 : 1;
          Xm = xm.x < Qm.left ? -nm : nm
        }
        let Om = this.source(mm, am, Xm);
        if (null === Om || void 0 === Om ? void 0 : Om.then) {
          let xm = this.pending = {
            pos: am
          };
          Om.then((Qm => {
            this.pending == xm && (this.pending = null, !Qm || Array.isArray(Qm) && !Qm.length || mm.dispatch({
              effects: this.setHover.of(Array.isArray(Qm) ? Qm : [Qm])
            }))
          }), (xm => jx(mm.state, xm, "hover tooltip")))
        } else !Om || Array.isArray(Om) && !Om.length || mm.dispatch({
          effects: this.setHover.of(Array.isArray(Om) ? Om : [Om])
        })
      }
      get tooltip() {
        let mm = this.view.plugin(NO),
          xm = mm ? mm.manager.tooltips.findIndex((mm => mm.create == lO.create)) : -1;
        return xm > -1 ? mm.manager.tooltipViews[xm] : null
      }
      mousemove(mm) {
        var xm, Qm;
        this.lastMove = {
          x: mm.clientX,
          y: mm.clientY,
          target: mm.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: am,
          tooltip: Xm
        } = this;
        if (am.length && Xm && ! function(mm, xm) {
            let Qm, {
              left: am,
              right: Xm,
              top: Om,
              bottom: nm
            } = mm.getBoundingClientRect();
            if (Qm = mm.querySelector(".cm-tooltip-arrow")) {
              let mm = Qm.getBoundingClientRect();
              Om = Math.min(mm.top, Om), nm = Math.max(mm.bottom, nm)
            }
            return xm.clientX >= am - WO && xm.clientX <= Xm + WO && xm.clientY >= Om - WO && xm.clientY <= nm + WO
          }(Xm.dom, mm) || this.pending) {
          let {
            pos: Xm
          } = am[0] || this.pending, Om = null !== (Qm = null === (xm = am[0]) || void 0 === xm ? void 0 : xm.end) && void 0 !== Qm ? Qm : Xm;
          (Xm == Om ? this.view.posAtCoords(this.lastMove) == Xm : function(mm, xm, Qm, am, Xm) {
            let Om = mm.scrollDOM.getBoundingClientRect(),
              nm = mm.documentTop + mm.documentPadding.top + mm.contentHeight;
            if (Om.left > am || Om.right < am || Om.top > Xm || Math.min(Om.bottom, nm) < Xm) return !1;
            let gm = mm.posAtCoords({
              x: am,
              y: Xm
            }, !1);
            return gm >= xm && gm <= Qm
          }(this.view, Xm, Om, mm.clientX, mm.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(mm) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: xm
        } = this;
        if (xm.length) {
          let {
            tooltip: xm
          } = this;
          xm && xm.dom.contains(mm.relatedTarget) ? this.watchTooltipLeave(xm.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(mm) {
        let xm = Qm => {
          mm.removeEventListener("mouseleave", xm), this.active.length && !this.view.dom.contains(Qm.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        mm.addEventListener("mouseleave", xm)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const WO = 4;

    function jO(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Qm = am.J.define(),
        Xm = am.K.define({
          create: () => [],
          update(mm, Xm) {
            if (mm.length && (xm.hideOnChange && (Xm.docChanged || Xm.selection) ? mm = [] : xm.hideOn && (mm = mm.filter((mm => !xm.hideOn(Xm, mm)))), Xm.docChanged)) {
              let xm = [];
              for (let Qm of mm) {
                let mm = Xm.changes.mapPos(Qm.pos, -1, am.u.TrackDel);
                if (null != mm) {
                  let am = Object.assign(Object.create(null), Qm);
                  am.pos = mm, null != am.end && (am.end = Xm.changes.mapPos(am.end)), xm.push(am)
                }
              }
              mm = xm
            }
            for (let xm of Xm.effects) xm.is(Qm) && (mm = xm.value), xm.is(zO) && (mm = []);
            return mm
          },
          provide: mm => pO.from(mm)
        });
      return {
        active: Xm,
        extension: [Xm, Cx.define((am => new iO(am, mm, Xm, Qm, xm.hoverTime || 300))), MO]
      }
    }

    function qO(mm, xm) {
      let Qm = mm.plugin(NO);
      if (!Qm) return null;
      let am = Qm.manager.tooltips.indexOf(xm);
      return am < 0 ? null : Qm.manager.tooltipViews[am]
    }
    const zO = am.J.define();
    const LO = am.s.define({
      combine(mm) {
        let xm, Qm;
        for (let am of mm) xm = xm || am.topContainer, Qm = Qm || am.bottomContainer;
        return {
          topContainer: xm,
          bottomContainer: Qm
        }
      }
    });

    function CO(mm, xm) {
      let Qm = mm.plugin(RO),
        am = Qm ? Qm.specs.indexOf(xm) : -1;
      return am > -1 ? Qm.panels[am] : null
    }
    const RO = Cx.fromClass(class {
      constructor(mm) {
        this.input = mm.state.facet(xn), this.specs = this.input.filter((mm => mm)), this.panels = this.specs.map((xm => xm(mm)));
        let xm = mm.state.facet(LO);
        this.top = new HO(mm, !0, xm.topContainer), this.bottom = new HO(mm, !1, xm.bottomContainer), this.top.sync(this.panels.filter((mm => mm.top))), this.bottom.sync(this.panels.filter((mm => !mm.top)));
        for (let Qm of this.panels) Qm.dom.classList.add("cm-panel"), Qm.mount && Qm.mount()
      }
      update(mm) {
        let xm = mm.state.facet(LO);
        this.top.container != xm.topContainer && (this.top.sync([]), this.top = new HO(mm.view, !0, xm.topContainer)), this.bottom.container != xm.bottomContainer && (this.bottom.sync([]), this.bottom = new HO(mm.view, !1, xm.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Qm = mm.state.facet(xn);
        if (Qm != this.input) {
          let xm = Qm.filter((mm => mm)),
            am = [],
            Xm = [],
            Om = [],
            nm = [];
          for (let Qm of xm) {
            let xm, gm = this.specs.indexOf(Qm);
            gm < 0 ? (xm = Qm(mm.view), nm.push(xm)) : (xm = this.panels[gm], xm.update && xm.update(mm)), am.push(xm), (xm.top ? Xm : Om).push(xm)
          }
          this.specs = xm, this.panels = am, this.top.sync(Xm), this.bottom.sync(Om);
          for (let mm of nm) mm.dom.classList.add("cm-panel"), mm.mount && mm.mount()
        } else
          for (let am of this.panels) am.update && am.update(mm)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: mm => SX.scrollMargins.of((xm => {
        let Qm = xm.plugin(mm);
        return Qm && {
          top: Qm.top.scrollMargin(),
          bottom: Qm.bottom.scrollMargin()
        }
      }))
    });
    class HO {
      constructor(mm, xm, Qm) {
        this.view = mm, this.top = xm, this.container = Qm, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(mm) {
        for (let xm of this.panels) xm.destroy && mm.indexOf(xm) < 0 && xm.destroy();
        this.panels = mm, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let mm = this.container || this.view.dom;
          mm.insertBefore(this.dom, this.top ? mm.firstChild : null)
        }
        let mm = this.dom.firstChild;
        for (let xm of this.panels)
          if (xm.dom.parentNode == this.dom) {
            for (; mm != xm.dom;) mm = mn(mm);
            mm = mm.nextSibling
          } else this.dom.insertBefore(xm.dom, mm);
        for (; mm;) mm = mn(mm)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let mm of this.classes.split(" ")) mm && this.container.classList.remove(mm);
          for (let mm of (this.classes = this.view.themeClasses).split(" ")) mm && this.container.classList.add(mm)
        }
      }
    }

    function mn(mm) {
      let xm = mm.nextSibling;
      return mm.remove(), xm
    }
    const xn = am.s.define({
      enables: RO
    });

    function Qn(mm, xm) {
      let Qm, Xm = new Promise((mm => Qm = mm)),
        Om = mm => function(mm, xm, Qm) {
          let am = xm.content ? xm.content(mm, (() => nm(null))) : null;
          if (!am) {
            if (am = (0, ym.b)("form"), xm.input) {
              let mm = (0, ym.b)("input", xm.input);
              /^(text|password|number|email|tel|url)$/.test(mm.type) && mm.classList.add("cm-textfield"), mm.name || (mm.name = "input"), am.appendChild((0, ym.b)("label", (xm.label || "") + ": ", mm))
            } else am.appendChild(document.createTextNode(xm.label || ""));
            am.appendChild(document.createTextNode(" ")), am.appendChild((0, ym.b)("button", {
              class: "cm-button",
              type: "submit"
            }, xm.submitLabel || "OK"))
          }
          let Xm = "FORM" == am.nodeName ? [am] : am.querySelectorAll("form");
          for (let gm = 0; gm < Xm.length; gm++) {
            let mm = Xm[gm];
            mm.addEventListener("keydown", (xm => {
              27 == xm.keyCode ? (xm.preventDefault(), nm(null)) : 13 == xm.keyCode && (xm.preventDefault(), nm(mm))
            })), mm.addEventListener("submit", (xm => {
              xm.preventDefault(), nm(mm)
            }))
          }
          let Om = (0, ym.b)("div", am, (0, ym.b)("button", {
            onclick: () => nm(null),
            "aria-label": mm.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          xm.class && (Om.className = xm.class);

          function nm(xm) {
            Om.contains(Om.ownerDocument.activeElement) && mm.focus(), Qm(xm)
          }
          return Om.classList.add("cm-dialog"), {
            dom: Om,
            top: xm.top,
            mount: () => {
              if (xm.focus) {
                let mm;
                mm = "string" == typeof xm.focus ? am.querySelector(xm.focus) : am.querySelector("input") || am.querySelector("button"), mm && "select" in mm ? mm.select() : mm && "focus" in mm && mm.focus()
              }
            }
          }
        }(mm, xm, Qm);
      mm.state.field(an, !1) ? mm.dispatch({
        effects: Xn.of(Om)
      }) : mm.dispatch({
        effects: am.J.appendConfig.of(an.init((() => [Om])))
      });
      let nm = On.of(Om);
      return {
        close: nm,
        result: Xm.then((xm => ((mm.win.queueMicrotask || (xm => mm.win.setTimeout(xm, 10)))((() => {
          mm.state.field(an).indexOf(Om) > -1 && mm.dispatch({
            effects: nm
          })
        })), xm)))
      }
    }
    const an = am.K.define({
        create: () => [],
        update(mm, xm) {
          for (let Qm of xm.effects) Qm.is(Xn) ? mm = [Qm.value].concat(mm) : Qm.is(On) && (mm = mm.filter((mm => mm != Qm.value)));
          return mm
        },
        provide: mm => xn.computeN([mm], (xm => xm.field(mm)))
      }),
      Xn = am.J.define(),
      On = am.J.define();
    class nn extends am.G {
      compare(mm) {
        return this == mm || this.constructor == mm.constructor && this.eq(mm)
      }
      eq(mm) {
        return !1
      }
      destroy(mm) {}
    }
    nn.prototype.elementClass = "", nn.prototype.toDOM = void 0, nn.prototype.mapMode = am.u.TrackBefore, nn.prototype.startSide = nn.prototype.endSide = -1, nn.prototype.point = !0;
    const gn = am.s.define(),
      Yn = am.s.define(),
      vn = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => am.C.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      cn = am.s.define();

    function Kn(mm) {
      return [en(), cn.of({
        ...vn,
        ...mm
      })]
    }
    const yn = am.s.define({
      combine: mm => mm.some((mm => mm))
    });

    function en(mm) {
      let xm = [Fn];
      return mm && !1 === mm.fixed && xm.push(yn.of(!0)), xm
    }
    const Fn = Cx.fromClass(class {
      constructor(mm) {
        this.view = mm, this.domAfter = null, this.prevViewport = mm.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = mm.state.facet(cn).map((xm => new un(mm, xm))), this.fixed = !mm.state.facet(yn);
        for (let xm of this.gutters) "after" == xm.config.side ? this.getDOMAfter().appendChild(xm.dom) : this.dom.appendChild(xm.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), mm.scrollDOM.insertBefore(this.dom, mm.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(mm) {
        if (this.updateGutters(mm)) {
          let xm = this.prevViewport,
            Qm = mm.view.viewport,
            am = Math.min(xm.to, Qm.to) - Math.max(xm.from, Qm.from);
          this.syncGutters(am < .8 * (Qm.to - Qm.from))
        }
        if (mm.geometryChanged) {
          let mm = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = mm, this.domAfter && (this.domAfter.style.minHeight = mm)
        }
        this.view.state.facet(yn) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = mm.view.viewport
      }
      syncGutters(mm) {
        let xm = this.dom.nextSibling;
        mm && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Qm = am.C.iter(this.view.state.facet(gn), this.view.viewport.from),
          Xm = [],
          Om = this.gutters.map((mm => new Dn(mm, this.view.viewport, -this.view.documentPadding.top)));
        for (let am of this.view.viewportLineBlocks)
          if (Xm.length && (Xm = []), Array.isArray(am.type)) {
            let mm = !0;
            for (let xm of am.type)
              if (xm.type == Gm.Text && mm) {
                Vn(Qm, Xm, xm.from);
                for (let mm of Om) mm.line(this.view, xm, Xm);
                mm = !1
              } else if (xm.widget)
              for (let mm of Om) mm.widget(this.view, xm)
          } else if (am.type == Gm.Text) {
          Vn(Qm, Xm, am.from);
          for (let mm of Om) mm.line(this.view, am, Xm)
        } else if (am.widget)
          for (let mm of Om) mm.widget(this.view, am);
        for (let am of Om) am.finish();
        mm && (this.view.scrollDOM.insertBefore(this.dom, xm), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(mm) {
        let xm = mm.startState.facet(cn),
          Qm = mm.state.facet(cn),
          Xm = mm.docChanged || mm.heightChanged || mm.viewportChanged || !am.C.eq(mm.startState.facet(gn), mm.state.facet(gn), mm.view.viewport.from, mm.view.viewport.to);
        if (xm == Qm)
          for (let am of this.gutters) am.update(mm) && (Xm = !0);
        else {
          Xm = !0;
          let am = [];
          for (let Xm of Qm) {
            let Qm = xm.indexOf(Xm);
            Qm < 0 ? am.push(new un(this.view, Xm)) : (this.gutters[Qm].update(mm), am.push(this.gutters[Qm]))
          }
          for (let mm of this.gutters) mm.dom.remove(), am.indexOf(mm) < 0 && mm.destroy();
          for (let mm of am) "after" == mm.config.side ? this.getDOMAfter().appendChild(mm.dom) : this.dom.appendChild(mm.dom);
          this.gutters = am
        }
        return Xm
      }
      destroy() {
        for (let mm of this.gutters) mm.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: mm => SX.scrollMargins.of((xm => {
        let Qm = xm.plugin(mm);
        if (!Qm || 0 == Qm.gutters.length || !Qm.fixed) return null;
        let am = Qm.dom.offsetWidth * xm.scaleX,
          Xm = Qm.domAfter ? Qm.domAfter.offsetWidth * xm.scaleX : 0;
        return xm.textDirection == cx.LTR ? {
          left: am,
          right: Xm
        } : {
          right: am,
          left: Xm
        }
      }))
    });

    function bn(mm) {
      return Array.isArray(mm) ? mm : [mm]
    }

    function Vn(mm, xm, Qm) {
      for (; mm.value && mm.from <= Qm;) mm.from == Qm && xm.push(mm.value), mm.next()
    }
    class Dn {
      constructor(mm, xm, Qm) {
        this.gutter = mm, this.height = Qm, this.i = 0, this.cursor = am.C.iter(mm.markers, xm.from)
      }
      addElement(mm, xm, Qm) {
        let {
          gutter: am
        } = this, Xm = (xm.top - this.height) / mm.scaleY, Om = xm.height / mm.scaleY;
        if (this.i == am.elements.length) {
          let xm = new Pn(mm, Om, Xm, Qm);
          am.elements.push(xm), am.dom.appendChild(xm.dom)
        } else am.elements[this.i].update(mm, Om, Xm, Qm);
        this.height = xm.bottom, this.i++
      }
      line(mm, xm, Qm) {
        let am = [];
        Vn(this.cursor, am, xm.from), Qm.length && (am = am.concat(Qm));
        let Xm = this.gutter.config.lineMarker(mm, xm, am);
        Xm && am.unshift(Xm);
        let Om = this.gutter;
        (0 != am.length || Om.config.renderEmptyElements) && this.addElement(mm, xm, am)
      }
      widget(mm, xm) {
        let Qm = this.gutter.config.widgetMarker(mm, xm.widget, xm),
          am = Qm ? [Qm] : null;
        for (let Xm of mm.state.facet(Yn)) {
          let Qm = Xm(mm, xm.widget, xm);
          Qm && (am || (am = [])).push(Qm)
        }
        am && this.addElement(mm, xm, am)
      }
      finish() {
        let mm = this.gutter;
        for (; mm.elements.length > this.i;) {
          let xm = mm.elements.pop();
          mm.dom.removeChild(xm.dom), xm.destroy()
        }
      }
    }
    class un {
      constructor(mm, xm) {
        this.view = mm, this.config = xm, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Qm in xm.domEventHandlers) this.dom.addEventListener(Qm, (am => {
          let Xm, Om = am.target;
          if (Om != this.dom && this.dom.contains(Om)) {
            for (; Om.parentNode != this.dom;) Om = Om.parentNode;
            let mm = Om.getBoundingClientRect();
            Xm = (mm.top + mm.bottom) / 2
          } else Xm = am.clientY;
          let nm = mm.lineBlockAtHeight(Xm - mm.documentTop);
          xm.domEventHandlers[Qm](mm, nm, am) && am.preventDefault()
        }));
        this.markers = bn(xm.markers(mm)), xm.initialSpacer && (this.spacer = new Pn(mm, 0, 0, [xm.initialSpacer(mm)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(mm) {
        let xm = this.markers;
        if (this.markers = bn(this.config.markers(mm.view)), this.spacer && this.config.updateSpacer) {
          let xm = this.config.updateSpacer(this.spacer.markers[0], mm);
          xm != this.spacer.markers[0] && this.spacer.update(mm.view, 0, 0, [xm])
        }
        let Qm = mm.view.viewport;
        return !am.C.eq(this.markers, xm, Qm.from, Qm.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(mm)
      }
      destroy() {
        for (let mm of this.elements) mm.destroy()
      }
    }
    class Pn {
      constructor(mm, xm, Qm, am) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(mm, xm, Qm, am)
      }
      update(mm, xm, Qm, am) {
        this.height != xm && (this.height = xm, this.dom.style.height = xm + "px"), this.above != Qm && (this.dom.style.marginTop = (this.above = Qm) ? Qm + "px" : ""),
          function(mm, xm) {
            if (mm.length != xm.length) return !1;
            for (let Qm = 0; Qm < mm.length; Qm++)
              if (!mm[Qm].compare(xm[Qm])) return !1;
            return !0
          }(this.markers, am) || this.setMarkers(mm, am)
      }
      setMarkers(mm, xm) {
        let Qm = "cm-gutterElement",
          am = this.dom.firstChild;
        for (let Xm = 0, Om = 0;;) {
          let nm = Om,
            gm = Xm < xm.length ? xm[Xm++] : null,
            Ym = !1;
          if (gm) {
            let mm = gm.elementClass;
            mm && (Qm += " " + mm);
            for (let xm = Om; xm < this.markers.length; xm++)
              if (this.markers[xm].compare(gm)) {
                nm = xm, Ym = !0;
                break
              }
          } else nm = this.markers.length;
          for (; Om < nm;) {
            let mm = this.markers[Om++];
            if (mm.toDOM) {
              mm.destroy(am);
              let xm = am.nextSibling;
              am.remove(), am = xm
            }
          }
          if (!gm) break;
          gm.toDOM && (Ym ? am = am.nextSibling : this.dom.insertBefore(gm.toDOM(mm), am)), Ym && Om++
        }
        this.dom.className = Qm, this.markers = xm
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const tn = am.s.define(),
      Jn = am.s.define(),
      An = am.s.define({
        combine: mm => (0, am.Y)(mm, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(mm, xm) {
            let Qm = Object.assign({}, mm);
            for (let am in xm) {
              let mm = Qm[am],
                Xm = xm[am];
              Qm[am] = mm ? (xm, Qm, am) => mm(xm, Qm, am) || Xm(xm, Qm, am) : Xm
            }
            return Qm
          }
        })
      });
    class Zn extends nn {
      constructor(mm) {
        super(), this.number = mm
      }
      eq(mm) {
        return this.number == mm.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function kn(mm, xm) {
      return mm.state.facet(An).formatNumber(xm, mm.state)
    }
    const Sn = cn.compute([An], (mm => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: mm => mm.state.facet(tn),
      lineMarker: (mm, xm, Qm) => Qm.some((mm => mm.toDOM)) ? null : new Zn(kn(mm, mm.state.doc.lineAt(xm.from).number)),
      widgetMarker: (mm, xm, Qm) => {
        for (let am of mm.state.facet(Jn)) {
          let Xm = am(mm, xm, Qm);
          if (Xm) return Xm
        }
        return null
      },
      lineMarkerChange: mm => mm.startState.facet(An) != mm.state.facet(An),
      initialSpacer: mm => new Zn(kn(mm, rn(mm.state.doc.lines))),
      updateSpacer(mm, xm) {
        let Qm = kn(xm.view, rn(xm.view.state.doc.lines));
        return Qm == mm.number ? mm : new Zn(Qm)
      },
      domEventHandlers: mm.facet(An).domEventHandlers,
      side: "before"
    })));

    function Tn() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [An.of(mm), en(), Sn]
    }

    function rn(mm) {
      let xm = 9;
      for (; xm < mm;) xm = 10 * xm + 9;
      return xm
    }
    const dn = new class extends nn {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      sn = gn.compute(["selection"], (mm => {
        let xm = [],
          Qm = -1;
        for (let am of mm.selection.iy) {
          let Xm = mm.doc.lineAt(am.head).from;
          Xm > Qm && (Qm = Xm, xm.push(dn.range(Xm)))
        }
        return am.C.of(xm)
      }));

    function Gn() {
      return sn
    }
  },
  55109: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => bm,
      e: () => am,
      i: () => Fm,
      k: () => nm,
      m: () => Km,
      o: () => cm,
      r: () => hm,
      u: () => Nm,
      w: () => Um
    });
    const am = 1024;
    let Xm = 0;
    class Om {
      constructor(mm, xm) {
        this.from = mm, this.to = xm
      }
    }
    class nm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Xm++, this.perNode = !!mm.perNode, this.deserialize = mm.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = mm.combine || null
      }
      add(mm) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof mm && (mm = cm.match(mm)), xm => {
          let Qm = mm(xm);
          return void 0 === Qm ? null : [this, Qm]
        }
      }
    }
    nm.closedBy = new nm({
      deserialize: mm => mm.split(" ")
    }), nm.openedBy = new nm({
      deserialize: mm => mm.split(" ")
    }), nm.group = new nm({
      deserialize: mm => mm.split(" ")
    }), nm.isolate = new nm({
      deserialize: mm => {
        if (mm && "rtl" != mm && "ltr" != mm && "auto" != mm) throw new RangeError("Invalid value for isolate: " + mm);
        return mm || "auto"
      }
    }), nm.contextHash = new nm({
      perNode: !0
    }), nm.lookAhead = new nm({
      perNode: !0
    }), nm.mounted = new nm({
      perNode: !0
    });
    class gm {
      constructor(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = mm, this.overlay = xm, this.parser = Qm, this.bracketed = am
      }
      static get(mm) {
        return mm && mm.props && mm.props[nm.mounted.id]
      }
    }
    const Ym = Object.create(null);
    class cm {
      constructor(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = mm, this.props = xm, this.id = Qm, this.flags = am
      }
      static define(mm) {
        let xm = mm.props && mm.props.length ? Object.create(null) : Ym,
          Qm = (mm.top ? 1 : 0) | (mm.skipped ? 2 : 0) | (mm.error ? 4 : 0) | (null == mm.name ? 8 : 0),
          am = new cm(mm.name || "", xm, mm.id, Qm);
        if (mm.props)
          for (let Xm of mm.props)
            if (Array.isArray(Xm) || (Xm = Xm(am)), Xm) {
              if (Xm[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              xm[Xm[0].id] = Xm[1]
            } return am
      }
      prop(mm) {
        return this.props[mm.id]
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
      is(mm) {
        if ("string" == typeof mm) {
          if (this.name == mm) return !0;
          let xm = this.prop(nm.group);
          return !!xm && xm.indexOf(mm) > -1
        }
        return this.id == mm
      }
      static match(mm) {
        let xm = Object.create(null);
        for (let Qm in mm)
          for (let am of Qm.split(" ")) xm[am] = mm[Qm];
        return mm => {
          for (let Qm = mm.prop(nm.group), am = -1; am < (Qm ? Qm.length : 0); am++) {
            let Xm = xm[am < 0 ? mm.name : Qm[am]];
            if (Xm) return Xm
          }
        }
      }
    }
    cm.none = new cm("", Object.create(null), 0, 8);
    class Km {
      constructor(mm) {
        this.types = mm;
        for (let xm = 0; xm < mm.length; xm++)
          if (mm[xm].id != xm) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let mm = [];
        for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        for (let Xm of this.types) {
          let xm = null;
          for (let mm of Qm) {
            let Qm = mm(Xm);
            if (Qm) {
              xm || (xm = Object.assign({}, Xm.props));
              let mm = Qm[1],
                am = Qm[0];
              am.combine && am.id in xm && (mm = am.combine(xm[am.id], mm)), xm[am.id] = mm
            }
          }
          mm.push(xm ? new cm(Xm.name, xm, Xm.id, Xm.flags) : Xm)
        }
        return new Km(mm)
      }
    }
    const ym = new WeakMap,
      em = new WeakMap;
    var Fm;
    ! function(mm) {
      mm[mm.ExcludeBuffers = 1] = "ExcludeBuffers", mm[mm.IncludeAnonymous = 2] = "IncludeAnonymous", mm[mm.IgnoreMounts = 4] = "IgnoreMounts", mm[mm.IgnoreOverlays = 8] = "IgnoreOverlays", mm[mm.EnterBracketed = 16] = "EnterBracketed"
    }(Fm || (Fm = {}));
    class bm {
      constructor(mm, xm, Qm, am, Xm) {
        if (this.type = mm, this.children = xm, this.positions = Qm, this.length = am, this.props = null, Xm && Xm.length) {
          this.props = Object.create(null);
          for (let [mm, xm] of Xm) this.props["number" == typeof mm ? mm : mm.id] = xm
        }
      }
      toString() {
        let mm = gm.get(this);
        if (mm && !mm.overlay) return mm.tree.toString();
        let xm = "";
        for (let Qm of this.children) {
          let mm = Qm.toString();
          mm && (xm && (xm += ","), xm += mm)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (xm.length ? "(" + xm + ")" : "") : xm
      }
      cursor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new rm(this.topNode, mm)
      }
      cursorAt(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qm = ym.get(this) || this.topNode,
          am = new rm(Qm);
        return am.moveTo(mm, xm), ym.set(this, am._tree), am
      }
      get topNode() {
        return new Jm(this, 0, 0, null)
      }
      resolve(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qm = Pm(ym.get(this) || this.topNode, mm, xm, !1);
        return ym.set(this, Qm), Qm
      }
      resolveInner(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qm = Pm(em.get(this) || this.topNode, mm, xm, !0);
        return em.set(this, Qm), Qm
      }
      resolveStack(mm) {
        return function(mm, xm, Qm) {
          let am = mm.resolveInner(xm, Qm),
            Xm = null;
          for (let Om = am instanceof Jm ? am : am.context.parent; Om; Om = Om.parent)
            if (Om.index < 0) {
              let mm = Om.parent;
              (Xm || (Xm = [am])).push(mm.resolve(xm, Qm)), Om = mm
            } else {
              let mm = gm.get(Om.tree);
              if (mm && mm.overlay && mm.overlay[0].from <= xm && mm.overlay[mm.overlay.length - 1].to >= xm) {
                let nm = new Jm(mm.tree, mm.overlay[0].from + Om.from, -1, Om);
                (Xm || (Xm = [am])).push(Pm(nm, xm, Qm, !1))
              }
            } return Xm ? Sm(Xm) : am
        }(this, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(mm) {
        let {
          enter: xm,
          leave: Qm,
          from: am = 0,
          to: Xm = this.length
        } = mm, Om = mm.mode || 0, nm = (Om & Fm.IncludeAnonymous) > 0;
        for (let gm = this.cursor(Om | Fm.IncludeAnonymous);;) {
          let mm = !1;
          if (gm.from <= Xm && gm.to >= am && (!nm && gm.type.isAnonymous || !1 !== xm(gm))) {
            if (gm.firstChild()) continue;
            mm = !0
          }
          for (; mm && Qm && (nm || !gm.type.isAnonymous) && Qm(gm), !gm.nextSibling();) {
            if (!gm.parent()) return;
            mm = !0
          }
        }
      }
      prop(mm) {
        return mm.perNode ? this.props ? this.props[mm.id] : void 0 : this.type.prop(mm)
      }
      get propValues() {
        let mm = [];
        if (this.props)
          for (let xm in this.props) mm.push([+xm, this.props[xm]]);
        return mm
      }
      balance() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : fm(cm.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((mm, xm, Qm) => new bm(this.type, mm, xm, Qm, this.propValues)), mm.makeTree || ((mm, xm, Qm) => new bm(cm.none, mm, xm, Qm)))
      }
      static build(mm) {
        return function(mm) {
          var xm;
          let {
            buffer: Qm,
            nodeSet: Xm,
            maxBufferLength: Om = am,
            reused: gm = [],
            minRepeatType: Ym = Xm.types.length
          } = mm, cm = Array.isArray(Qm) ? new Vm(Qm, Qm.length) : Qm, Km = Xm.types, ym = 0, em = 0;

          function Fm(mm, xm, Qm, am, nm, bm) {
            let {
              id: Vm,
              start: km,
              end: om,
              size: Sm
            } = cm, Tm = em, rm = ym;
            if (Sm < 0) {
              if (cm.next(), -1 == Sm) {
                let xm = gm[Vm];
                return Qm.push(xm), void am.push(km - mm)
              }
              if (-3 == Sm) return void(ym = Vm);
              if (-4 == Sm) return void(em = Vm);
              throw new RangeError(`Unrecognized record size: ${Sm}`)
            }
            let dm, sm, Gm = Km[Vm],
              hm = km - mm;
            if (om - km <= Om && (sm = Am(cm.pos - xm, nm))) {
              let xm = new Uint16Array(sm.size - sm.skip),
                Qm = cm.pos - sm.size,
                am = xm.length;
              for (; cm.pos > Qm;) am = Zm(sm.start, xm, am);
              dm = new Dm(xm, om - sm.start, Xm), hm = sm.start - mm
            } else {
              let mm = cm.pos - Sm;
              cm.next();
              let xm = [],
                Qm = [],
                am = Vm >= Ym ? Vm : -1,
                Xm = 0,
                nm = om;
              for (; cm.pos > mm;) am >= 0 && cm.id == am && cm.size >= 0 ? (cm.end <= nm - Om && (tm(xm, Qm, km, Xm, cm.end, nm, am, Tm, rm), Xm = xm.length, nm = cm.end), cm.next()) : bm > 2500 ? um(km, mm, xm, Qm) : Fm(km, mm, xm, Qm, am, bm + 1);
              if (am >= 0 && Xm > 0 && Xm < xm.length && tm(xm, Qm, km, Xm, km, nm, am, Tm, rm), xm.reverse(), Qm.reverse(), am > -1 && Xm > 0) {
                let mm = Pm(Gm, rm);
                dm = fm(Gm, xm, Qm, 0, xm.length, 0, om - km, mm, mm)
              } else dm = Jm(Gm, xm, Qm, om - km, Tm - om, rm)
            }
            Qm.push(dm), am.push(hm)
          }

          function um(mm, xm, Qm, am) {
            let nm = [],
              gm = 0,
              Ym = -1;
            for (; cm.pos > xm;) {
              let {
                id: mm,
                start: xm,
                end: Qm,
                size: am
              } = cm;
              if (am > 4) cm.next();
              else {
                if (Ym > -1 && xm < Ym) break;
                Ym < 0 && (Ym = Qm - Om), nm.push(mm, xm, Qm), gm++, cm.next()
              }
            }
            if (gm) {
              let xm = new Uint16Array(4 * gm),
                Om = nm[nm.length - 2];
              for (let mm = nm.length - 3, Qm = 0; mm >= 0; mm -= 3) xm[Qm++] = nm[mm], xm[Qm++] = nm[mm + 1] - Om, xm[Qm++] = nm[mm + 2] - Om, xm[Qm++] = Qm;
              Qm.push(new Dm(xm, nm[2] - Om, Xm)), am.push(Om - mm)
            }
          }

          function Pm(mm, xm) {
            return (Qm, am, Xm) => {
              let Om, gm, Ym = 0,
                cm = Qm.length - 1;
              if (cm >= 0 && (Om = Qm[cm]) instanceof bm) {
                if (!cm && Om.type == mm && Om.length == Xm) return Om;
                (gm = Om.prop(nm.lookAhead)) && (Ym = am[cm] + Om.length + gm)
              }
              return Jm(mm, Qm, am, Xm, Ym, xm)
            }
          }

          function tm(mm, xm, Qm, am, Om, nm, gm, Ym, cm) {
            let Km = [],
              ym = [];
            for (; mm.length > am;) Km.push(mm.pop()), ym.push(xm.pop() + Qm - Om);
            mm.push(Jm(Xm.types[gm], Km, ym, nm - Om, Ym - nm, cm)), xm.push(Om - Qm)
          }

          function Jm(mm, xm, Qm, am, Xm, Om, gm) {
            if (Om) {
              let mm = [nm.contextHash, Om];
              gm = gm ? [mm].concat(gm) : [mm]
            }
            if (Xm > 25) {
              let mm = [nm.lookAhead, Xm];
              gm = gm ? [mm].concat(gm) : [mm]
            }
            return new bm(mm, xm, Qm, am, gm)
          }

          function Am(mm, xm) {
            let Qm = cm.fork(),
              am = 0,
              Xm = 0,
              nm = 0,
              gm = Qm.end - Om,
              Km = {
                size: 0,
                start: 0,
                skip: 0
              };
            mm: for (let Om = Qm.pos - mm; Qm.pos > Om;) {
              let mm = Qm.size;
              if (Qm.id == xm && mm >= 0) {
                Km.size = am, Km.start = Xm, Km.skip = nm, nm += 4, am += 4, Qm.next();
                continue
              }
              let cm = Qm.pos - mm;
              if (mm < 0 || cm < Om || Qm.start < gm) break;
              let ym = Qm.id >= Ym ? 4 : 0,
                em = Qm.start;
              for (Qm.next(); Qm.pos > cm;) {
                if (Qm.size < 0) {
                  if (-3 != Qm.size && -4 != Qm.size) break mm;
                  ym += 4
                } else Qm.id >= Ym && (ym += 4);
                Qm.next()
              }
              Xm = em, am += mm, nm += ym
            }
            return (xm < 0 || am == mm) && (Km.size = am, Km.start = Xm, Km.skip = nm), Km.size > 4 ? Km : void 0
          }

          function Zm(mm, xm, Qm) {
            let {
              id: am,
              start: Xm,
              end: Om,
              size: nm
            } = cm;
            if (cm.next(), nm >= 0 && am < Ym) {
              let gm = Qm;
              if (nm > 4) {
                let am = cm.pos - (nm - 4);
                for (; cm.pos > am;) Qm = Zm(mm, xm, Qm)
              }
              xm[--Qm] = gm, xm[--Qm] = Om - mm, xm[--Qm] = Xm - mm, xm[--Qm] = am
            } else - 3 == nm ? ym = am : -4 == nm && (em = am);
            return Qm
          }
          let km = [],
            om = [];
          for (; cm.pos > 0;) Fm(mm.start || 0, mm.bufferStart || 0, km, om, -1, 0);
          let Sm = null !== (xm = mm.length) && void 0 !== xm ? xm : km.length ? om[0] + km[0].length : 0;
          return new bm(Km[mm.topID], km.reverse(), om.reverse(), Sm)
        }(mm)
      }
    }
    bm.empty = new bm(cm.none, [], [], 0);
    class Vm {
      constructor(mm, xm) {
        this.buffer = mm, this.index = xm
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
        return new Vm(this.buffer, this.index)
      }
    }
    class Dm {
      constructor(mm, xm, Qm) {
        this.buffer = mm, this.length = xm, this.set = Qm
      }
      get type() {
        return cm.none
      }
      toString() {
        let mm = [];
        for (let xm = 0; xm < this.buffer.length;) mm.push(this.childString(xm)), xm = this.buffer[xm + 3];
        return mm.join(",")
      }
      childString(mm) {
        let xm = this.buffer[mm],
          Qm = this.buffer[mm + 3],
          am = this.set.types[xm],
          Xm = am.name;
        if (/\W/.test(Xm) && !am.isError && (Xm = JSON.stringify(Xm)), Qm == (mm += 4)) return Xm;
        let Om = [];
        for (; mm < Qm;) Om.push(this.childString(mm)), mm = this.buffer[mm + 3];
        return Xm + "(" + Om.join(",") + ")"
      }
      findChild(mm, xm, Qm, am, Xm) {
        let {
          buffer: Om
        } = this, nm = -1;
        for (let gm = mm; gm != xm && !(um(Xm, am, Om[gm + 1], Om[gm + 2]) && (nm = gm, Qm > 0)); gm = Om[gm + 3]);
        return nm
      }
      slice(mm, xm, Qm) {
        let am = this.buffer,
          Xm = new Uint16Array(xm - mm),
          Om = 0;
        for (let nm = mm, gm = 0; nm < xm;) {
          Xm[gm++] = am[nm++], Xm[gm++] = am[nm++] - Qm;
          let xm = Xm[gm++] = am[nm++] - Qm;
          Xm[gm++] = am[nm++] - mm, Om = Math.max(Om, xm)
        }
        return new Dm(Xm, Om, this.set)
      }
    }

    function um(mm, xm, Qm, am) {
      switch (mm) {
        case -2:
          return Qm < xm;
        case -1:
          return am >= xm && Qm < xm;
        case 0:
          return Qm < xm && am > xm;
        case 1:
          return Qm <= xm && am > xm;
        case 2:
          return am > xm;
        case 4:
          return !0
      }
    }

    function Pm(mm, xm, Qm, am) {
      for (var Xm; mm.from == mm.to || (Qm < 1 ? mm.from >= xm : mm.from > xm) || (Qm > -1 ? mm.to <= xm : mm.to < xm);) {
        let xm = !am && mm instanceof Jm && mm.index < 0 ? null : mm.parent;
        if (!xm) return mm;
        mm = xm
      }
      let Om = am ? 0 : Fm.IgnoreOverlays;
      if (am)
        for (let nm = mm, gm = nm.parent; gm; nm = gm, gm = nm.parent) nm instanceof Jm && nm.index < 0 && (null === (Xm = gm.enter(xm, Qm, Om)) || void 0 === Xm ? void 0 : Xm.from) != nm.from && (mm = gm);
      for (;;) {
        let am = mm.enter(xm, Qm, Om);
        if (!am) return mm;
        mm = am
      }
    }
    class tm {
      cursor() {
        return new rm(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(mm) {
        let xm = Am(this, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return xm.length ? xm[0] : null
      }
      getChildren(mm) {
        return Am(this, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(mm) {
        return Pm(this, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(mm) {
        return Pm(this, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(mm) {
        return Zm(this.parent, mm)
      }
      enterUnfinishedNodesBefore(mm) {
        let xm = this.childBefore(mm),
          Qm = this;
        for (; xm;) {
          let mm = xm.lastChild;
          if (!mm || mm.to != xm.to) break;
          mm.type.isError && mm.from == mm.to ? (Qm = xm, xm = mm.prevSibling) : xm = mm
        }
        return Qm
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class Jm extends tm {
      constructor(mm, xm, Qm, am) {
        super(), this._tree = mm, this.from = xm, this.index = Qm, this._parent = am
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
      nextChild(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Om = this;;) {
          for (let {
              children: nm,
              positions: Ym
            } = Om._tree, cm = xm > 0 ? nm.length : -1; mm != cm; mm += xm) {
            let cm, Km = nm[mm],
              ym = Ym[mm] + Om.from;
            if (Xm & Fm.EnterBracketed && Km instanceof bm && (cm = gm.get(Km)) && !cm.overlay && cm.bracketed && Qm >= ym && Qm <= ym + Km.length || um(am, Qm, ym, ym + Km.length))
              if (Km instanceof Dm) {
                if (Xm & Fm.ExcludeBuffers) continue;
                let nm = Km.findChild(0, Km.buffer.length, xm, Qm - ym, am);
                if (nm > -1) return new om(new km(Om, Km, mm, ym), null, nm)
              } else if (Xm & Fm.IncludeAnonymous || !Km.type.isAnonymous || dm(Km)) {
              let nm;
              if (!(Xm & Fm.IgnoreMounts) && (nm = gm.get(Km)) && !nm.overlay) return new Jm(nm.tree, ym, mm, Om);
              let Ym = new Jm(Km, ym, mm, Om);
              return Xm & Fm.IncludeAnonymous || !Ym.type.isAnonymous ? Ym : Ym.nextChild(xm < 0 ? Km.children.length - 1 : 0, xm, Qm, am, Xm)
            }
          }
          if (Xm & Fm.IncludeAnonymous || !Om.type.isAnonymous) return null;
          if (mm = Om.index >= 0 ? Om.index + xm : xm < 0 ? -1 : Om._parent._tree.children.length, Om = Om._parent, !Om) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(mm) {
        return this.nextChild(0, 1, mm, 2)
      }
      childBefore(mm) {
        return this.nextChild(this._tree.children.length - 1, -1, mm, -2)
      }
      prop(mm) {
        return this._tree.prop(mm)
      }
      enter(mm, xm) {
        let Qm, am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(am & Fm.IgnoreOverlays) && (Qm = gm.get(this._tree)) && Qm.overlay) {
          let Xm = mm - this.from,
            Om = am & Fm.EnterBracketed && Qm.bracketed;
          for (let {
              from: mm,
              to: am
            }
            of Qm.overlay)
            if ((xm > 0 || Om ? mm <= Xm : mm < Xm) && (xm < 0 || Om ? am >= Xm : am > Xm)) return new Jm(Qm.tree, Qm.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, mm, xm, am)
      }
      nextSignificantParent() {
        let mm = this;
        for (; mm.type.isAnonymous && mm._parent;) mm = mm._parent;
        return mm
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

    function Am(mm, xm, Qm, am) {
      let Xm = mm.cursor(),
        Om = [];
      if (!Xm.firstChild()) return Om;
      if (null != Qm)
        for (let nm = !1; !nm;)
          if (nm = Xm.type.is(Qm), !Xm.nextSibling()) return Om;
      for (;;) {
        if (null != am && Xm.type.is(am)) return Om;
        if (Xm.type.is(xm) && Om.push(Xm.node), !Xm.nextSibling()) return null == am ? Om : []
      }
    }

    function Zm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm.length - 1;
      for (let am = mm; Qm >= 0; am = am.parent) {
        if (!am) return !1;
        if (!am.type.isAnonymous) {
          if (xm[Qm] && xm[Qm] != am.name) return !1;
          Qm--
        }
      }
      return !0
    }
    class km {
      constructor(mm, xm, Qm, am) {
        this.parent = mm, this.buffer = xm, this.index = Qm, this.start = am
      }
    }
    class om extends tm {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(mm, xm, Qm) {
        super(), this.context = mm, this._parent = xm, this.index = Qm, this.type = mm.buffer.set.types[mm.buffer.buffer[Qm]]
      }
      child(mm, xm, Qm) {
        let {
          buffer: am
        } = this.context, Xm = am.findChild(this.index + 4, am.buffer[this.index + 3], mm, xm - this.context.start, Qm);
        return Xm < 0 ? null : new om(this.context, this, Xm)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(mm) {
        return this.child(1, mm, 2)
      }
      childBefore(mm) {
        return this.child(-1, mm, -2)
      }
      prop(mm) {
        return this.type.prop(mm)
      }
      enter(mm, xm) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Fm.ExcludeBuffers) return null;
        let {
          buffer: Qm
        } = this.context, am = Qm.findChild(this.index + 4, Qm.buffer[this.index + 3], xm > 0 ? 1 : -1, mm - this.context.start, xm);
        return am < 0 ? null : new om(this.context, this, am)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(mm) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + mm, mm, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: mm
        } = this.context, xm = mm.buffer[this.index + 3];
        return xm < (this._parent ? mm.buffer[this._parent.index + 3] : mm.buffer.length) ? new om(this.context, this._parent, xm) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: mm
        } = this.context, xm = this._parent ? this._parent.index + 4 : 0;
        return this.index == xm ? this.externalSibling(-1) : new om(this.context, this._parent, mm.findChild(xm, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let mm = [],
          xm = [],
          {
            buffer: Qm
          } = this.context,
          am = this.index + 4,
          Xm = Qm.buffer[this.index + 3];
        if (Xm > am) {
          let Om = Qm.buffer[this.index + 1];
          mm.push(Qm.slice(am, Xm, Om)), xm.push(0)
        }
        return new bm(this.type, mm, xm, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function Sm(mm) {
      if (!mm.length) return null;
      let xm = 0,
        Qm = mm[0];
      for (let Om = 1; Om < mm.length; Om++) {
        let am = mm[Om];
        (am.from > Qm.from || am.to < Qm.to) && (Qm = am, xm = Om)
      }
      let am = Qm instanceof Jm && Qm.index < 0 ? null : Qm.parent,
        Xm = mm.slice();
      return am ? Xm[xm] = am : Xm.splice(xm, 1), new Tm(Xm, Qm)
    }
    class Tm {
      constructor(mm, xm) {
        this.heads = mm, this.node = xm
      }
      get next() {
        return Sm(this.heads)
      }
    }
    class rm {
      get name() {
        return this.type.name
      }
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = xm & ~Fm.EnterBracketed, mm instanceof Jm) this.yieldNode(mm);
        else {
          this._tree = mm.context.parent, this.buffer = mm.context;
          for (let xm = mm._parent; xm; xm = xm._parent) this.stack.unshift(xm.index);
          this.bufferNode = mm, this.yieldBuf(mm.index)
        }
      }
      yieldNode(mm) {
        return !!mm && (this._tree = mm, this.type = mm.type, this.from = mm.from, this.to = mm.to, !0)
      }
      yieldBuf(mm, xm) {
        this.index = mm;
        let {
          start: Qm,
          buffer: am
        } = this.buffer;
        return this.type = xm || am.set.types[am.buffer[mm]], this.from = Qm + am.buffer[mm + 1], this.to = Qm + am.buffer[mm + 2], !0
      }
      yield(mm) {
        return !!mm && (mm instanceof Jm ? (this.buffer = null, this.yieldNode(mm)) : (this.buffer = mm.context, this.yieldBuf(mm.index, mm.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(mm, xm, Qm) {
        if (!this.buffer) return this.yield(this._tree.nextChild(mm < 0 ? this._tree._tree.children.length - 1 : 0, mm, xm, Qm, this.mode));
        let {
          buffer: am
        } = this.buffer, Xm = am.findChild(this.index + 4, am.buffer[this.index + 3], mm, xm - this.buffer.start, Qm);
        return !(Xm < 0) && (this.stack.push(this.index), this.yieldBuf(Xm))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(mm) {
        return this.enterChild(1, mm, 2)
      }
      childBefore(mm) {
        return this.enterChild(-1, mm, -2)
      }
      enter(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Qm & Fm.ExcludeBuffers) && this.enterChild(1, mm, xm) : this.yield(this._tree.enter(mm, xm, Qm))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Fm.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let mm = this.mode & Fm.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(mm)
      }
      sibling(mm) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + mm, mm, 0, 4, this.mode));
        let {
          buffer: xm
        } = this.buffer, Qm = this.stack.length - 1;
        if (mm < 0) {
          let mm = Qm < 0 ? 0 : this.stack[Qm] + 4;
          if (this.index != mm) return this.yieldBuf(xm.findChild(mm, this.index, -1, 0, 4))
        } else {
          let mm = xm.buffer[this.index + 3];
          if (mm < (Qm < 0 ? xm.buffer.length : xm.buffer[this.stack[Qm] + 3])) return this.yieldBuf(mm)
        }
        return Qm < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + mm, mm, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(mm) {
        let xm, Qm, {
          buffer: am
        } = this;
        if (am) {
          if (mm > 0) {
            if (this.index < am.buffer.buffer.length) return !1
          } else
            for (let mm = 0; mm < this.index; mm++)
              if (am.buffer.buffer[mm + 3] < this.index) return !1;
          ({
            index: xm,
            parent: Qm
          } = am)
        } else({
          index: xm,
          _parent: Qm
        } = this._tree);
        for (; Qm;
          ({
            index: xm,
            _parent: Qm
          } = Qm))
          if (xm > -1)
            for (let am = xm + mm, Xm = mm < 0 ? -1 : Qm._tree.children.length; am != Xm; am += mm) {
              let mm = Qm._tree.children[am];
              if (this.mode & Fm.IncludeAnonymous || mm instanceof Dm || !mm.type.isAnonymous || dm(mm)) return !1
            }
        return !0
      }
      move(mm, xm) {
        if (xm && this.enterChild(mm, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(mm)) return !0;
          if (this.atLastNode(mm) || !this.parent()) return !1
        }
      }
      next() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, mm)
      }
      prev() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, mm)
      }
      moveTo(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (xm < 1 ? this.from >= mm : this.from > mm) || (xm > -1 ? this.to <= mm : this.to < mm)) && this.parent(););
        for (; this.enterChild(1, mm, xm););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let mm = this.bufferNode,
          xm = null,
          Qm = 0;
        if (mm && mm.context == this.buffer) mm: for (let am = this.index, Xm = this.stack.length; Xm >= 0;) {
          for (let Om = mm; Om; Om = Om._parent)
            if (Om.index == am) {
              if (am == this.index) return Om;
              xm = Om, Qm = Xm + 1;
              break mm
            } am = this.stack[--Xm]
        }
        for (let am = Qm; am < this.stack.length; am++) xm = new om(this.buffer, xm, this.stack[am]);
        return this.bufferNode = new om(this.buffer, xm, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(mm, xm) {
        for (let Qm = 0;;) {
          let am = !1;
          if (this.type.isAnonymous || !1 !== mm(this)) {
            if (this.firstChild()) {
              Qm++;
              continue
            }
            this.type.isAnonymous || (am = !0)
          }
          for (;;) {
            if (am && xm && xm(this), am = this.type.isAnonymous, !Qm) return;
            if (this.nextSibling()) break;
            this.parent(), Qm--, am = !0
          }
        }
      }
      matchContext(mm) {
        if (!this.buffer) return Zm(this.node.parent, mm);
        let {
          buffer: xm
        } = this.buffer, {
          types: Qm
        } = xm.set;
        for (let am = mm.length - 1, Xm = this.stack.length - 1; am >= 0; Xm--) {
          if (Xm < 0) return Zm(this._tree, mm, am);
          let Om = Qm[xm.buffer[this.stack[Xm]]];
          if (!Om.isAnonymous) {
            if (mm[am] && mm[am] != Om.name) return !1;
            am--
          }
        }
        return !0
      }
    }

    function dm(mm) {
      return mm.children.some((mm => mm instanceof Dm || !mm.type.isAnonymous || dm(mm)))
    }
    const sm = new WeakMap;

    function Gm(mm, xm) {
      if (!mm.isAnonymous || xm instanceof Dm || xm.type != mm) return 1;
      let Qm = sm.get(xm);
      if (null == Qm) {
        Qm = 1;
        for (let am of xm.children) {
          if (am.type != mm || !(am instanceof bm)) {
            Qm = 1;
            break
          }
          Qm += Gm(mm, am)
        }
        sm.set(xm, Qm)
      }
      return Qm
    }

    function fm(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
      let cm = 0;
      for (let Fm = am; Fm < Xm; Fm++) cm += Gm(mm, xm[Fm]);
      let Km = Math.ceil(1.5 * cm / 8),
        ym = [],
        em = [];
      return function xm(Qm, am, Xm, nm, gm) {
        for (let cm = Xm; cm < nm;) {
          let Xm = cm,
            Fm = am[cm],
            bm = Gm(mm, Qm[cm]);
          for (cm++; cm < nm; cm++) {
            let xm = Gm(mm, Qm[cm]);
            if (bm + xm >= Km) break;
            bm += xm
          }
          if (cm == Xm + 1) {
            if (bm > Km) {
              let mm = Qm[Xm];
              xm(mm.children, mm.positions, 0, mm.children.length, am[Xm] + gm);
              continue
            }
            ym.push(Qm[Xm])
          } else {
            let xm = am[cm - 1] + Qm[cm - 1].length - Fm;
            ym.push(fm(mm, Qm, am, Xm, cm, Fm, xm, null, Ym))
          }
          em.push(Fm + gm - Om)
        }
      }(xm, Qm, am, Xm, 0), (gm || Ym)(ym, em, nm)
    }
    class hm {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(mm, xm, Qm) {
        let am = this.map.get(mm);
        am || this.map.set(mm, am = new Map), am.set(xm, Qm)
      }
      getBuffer(mm, xm) {
        let Qm = this.map.get(mm);
        return Qm && Qm.get(xm)
      }
      set(mm, xm) {
        mm instanceof om ? this.setBuffer(mm.context.buffer, mm.index, xm) : mm instanceof Jm && this.map.set(mm.tree, xm)
      }
      get(mm) {
        return mm instanceof om ? this.getBuffer(mm.context.buffer, mm.index) : mm instanceof Jm ? this.map.get(mm.tree) : void 0
      }
      cursorSet(mm, xm) {
        mm.buffer ? this.setBuffer(mm.buffer.buffer, mm.index, xm) : this.map.set(mm.tree, xm)
      }
      cursorGet(mm) {
        return mm.buffer ? this.getBuffer(mm.buffer.buffer, mm.index) : this.map.get(mm.tree)
      }
    }
    class Um {
      constructor(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Om = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = mm, this.to = xm, this.tree = Qm, this.offset = am, this.open = (Xm ? 1 : 0) | (Om ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          am = [new Um(0, mm.length, mm, 0, !1, Qm)];
        for (let Xm of xm) Xm.to > mm.length && am.push(Xm);
        return am
      }
      static applyChanges(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!xm.length) return mm;
        let am = [],
          Xm = 1,
          Om = mm.length ? mm[0] : null;
        for (let nm = 0, gm = 0, Ym = 0;; nm++) {
          let cm = nm < xm.length ? xm[nm] : null,
            Km = cm ? cm.fromA : 1e9;
          if (Km - gm >= Qm)
            for (; Om && Om.from < Km;) {
              let xm = Om;
              if (gm >= xm.from || Km <= xm.to || Ym) {
                let mm = Math.max(xm.from, gm) - Ym,
                  Qm = Math.min(xm.to, Km) - Ym;
                xm = mm >= Qm ? null : new Um(mm, Qm, xm.tree, xm.offset + Ym, nm > 0, !!cm)
              }
              if (xm && am.push(xm), Om.to > Km) break;
              Om = Xm < mm.length ? mm[Xm++] : null
            }
          if (!cm) break;
          gm = cm.toA, Ym = cm.toA - cm.toB
        }
        return am
      }
    }
    class Nm {
      startParse(mm, xm, Qm) {
        return "string" == typeof mm && (mm = new wm(mm)), Qm = Qm ? Qm.length ? Qm.map((mm => new Om(mm.from, mm.to))) : [new Om(0, 0)] : [new Om(0, mm.length)], this.createParse(mm, xm || [], Qm)
      }
      parse(mm, xm, Qm) {
        let am = this.startParse(mm, xm, Qm);
        for (;;) {
          let mm = am.advance();
          if (mm) return mm
        }
      }
    }
    class wm {
      constructor(mm) {
        this.string = mm
      }
      get length() {
        return this.string.length
      }
      chunk(mm) {
        return this.string.slice(mm)
      }
      get lineChunks() {
        return !1
      }
      read(mm, xm) {
        return this.string.slice(mm, xm)
      }
    }
    new nm({
      perNode: !0
    })
  },
  55115: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => em,
      i: () => Ym,
      j: () => ym,
      k: () => sm
    });
    var am = Qm(55109);
    let Xm = 0;
    class Om {
      constructor(mm, xm, Qm, am) {
        this.name = mm, this.set = xm, this.base = Qm, this.modified = am, this.id = Xm++
      }
      toString() {
        let {
          name: mm
        } = this;
        for (let xm of this.modified) xm.name && (mm = `${xm.name}(${mm})`);
        return mm
      }
      static define(mm, xm) {
        let Qm = "string" == typeof mm ? mm : "?";
        if (mm instanceof Om && (xm = mm), null === xm || void 0 === xm ? void 0 : xm.base) throw new Error("Can not derive from a modified tag");
        let am = new Om(Qm, [], null, []);
        if (am.set.push(am), xm)
          for (let Xm of xm.set) am.set.push(Xm);
        return am
      }
      static defineModifier(mm) {
        let xm = new gm(mm);
        return mm => mm.modified.indexOf(xm) > -1 ? mm : gm.get(mm.base || mm, mm.modified.concat(xm).sort(((mm, xm) => mm.id - xm.id)))
      }
    }
    let nm = 0;
    class gm {
      constructor(mm) {
        this.name = mm, this.instances = [], this.id = nm++
      }
      static get(mm, xm) {
        if (!xm.length) return mm;
        let Qm = xm[0].instances.find((Qm => {
          return Qm.base == mm && (am = xm, Xm = Qm.modified, am.length == Xm.length && am.every(((mm, xm) => mm == Xm[xm])));
          var am, Xm
        }));
        if (Qm) return Qm;
        let am = [],
          Xm = new Om(mm.name, am, mm, xm);
        for (let Om of xm) Om.instances.push(Xm);
        let nm = function(mm) {
          let xm = [
            []
          ];
          for (let Qm = 0; Qm < mm.length; Qm++)
            for (let am = 0, Xm = xm.length; am < Xm; am++) xm.push(xm[am].concat(mm[Qm]));
          return xm.sort(((mm, xm) => xm.length - mm.length))
        }(xm);
        for (let Om of mm.set)
          if (!Om.modified.length)
            for (let mm of nm) am.push(gm.get(Om, mm));
        return Xm
      }
    }

    function Ym(mm) {
      let xm = Object.create(null);
      for (let Qm in mm) {
        let am = mm[Qm];
        Array.isArray(am) || (am = [am]);
        for (let mm of Qm.split(" "))
          if (mm) {
            let Qm = [],
              Xm = 2,
              Om = mm;
            for (let xm = 0;;) {
              if ("..." == Om && xm > 0 && xm + 3 == mm.length) {
                Xm = 1;
                break
              }
              let am = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Om);
              if (!am) throw new RangeError("Invalid path: " + mm);
              if (Qm.push("*" == am[0] ? "" : '"' == am[0][0] ? JSON.parse(am[0]) : am[0]), xm += am[0].length, xm == mm.length) break;
              let nm = mm[xm++];
              if (xm == mm.length && "!" == nm) {
                Xm = 0;
                break
              }
              if ("/" != nm) throw new RangeError("Invalid path: " + mm);
              Om = mm.slice(xm)
            }
            let nm = Qm.length - 1,
              gm = Qm[nm];
            if (!gm) throw new RangeError("Invalid path: " + mm);
            let Ym = new Km(am, Xm, nm > 0 ? Qm.slice(0, nm) : null);
            xm[gm] = Ym.sort(xm[gm])
          }
      }
      return cm.add(xm)
    }
    const cm = new am.k({
      combine(mm, xm) {
        let Qm, am, Xm;
        for (; mm || xm;) {
          if (!mm || xm && mm.depth >= xm.depth ? (Xm = xm, xm = xm.next) : (Xm = mm, mm = mm.next), Qm && Qm.mode == Xm.mode && !Xm.context && !Qm.context) continue;
          let Om = new Km(Xm.tags, Xm.mode, Xm.context);
          Qm ? Qm.next = Om : am = Om, Qm = Om
        }
        return am
      }
    });
    class Km {
      constructor(mm, xm, Qm, am) {
        this.tags = mm, this.mode = xm, this.context = Qm, this.next = am
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(mm) {
        return !mm || mm.depth < this.depth ? (this.next = mm, this) : (mm.next = this.sort(mm.next), mm)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function ym(mm, xm) {
      let Qm = Object.create(null);
      for (let Om of mm)
        if (Array.isArray(Om.tag))
          for (let mm of Om.tag) Qm[mm.id] = Om.class;
        else Qm[Om.tag.id] = Om.class;
      let {
        scope: am,
        all: Xm = null
      } = xm || {};
      return {
        style: mm => {
          let xm = Xm;
          for (let am of mm)
            for (let mm of am.set) {
              let am = Qm[mm.id];
              if (am) {
                xm = xm ? xm + " " + am : am;
                break
              }
            }
          return xm
        },
        scope: am
      }
    }

    function em(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mm.length,
        Om = new Fm(am, Array.isArray(xm) ? xm : [xm], Qm);
      Om.highlightRange(mm.cursor(), am, Xm, "", Om.highlighters), Om.flush(Xm)
    }
    Km.empty = new Km([], 2, null);
    class Fm {
      constructor(mm, xm, Qm) {
        this.at = mm, this.highlighters = xm, this.span = Qm, this.class = ""
      }
      startSpan(mm, xm) {
        xm != this.class && (this.flush(mm), mm > this.at && (this.at = mm), this.class = xm)
      }
      flush(mm) {
        mm > this.at && this.class && this.span(this.at, mm, this.class)
      }
      highlightRange(mm, xm, Qm, Xm, Om) {
        let {
          type: nm,
          from: gm,
          to: Ym
        } = mm;
        if (gm >= Qm || Ym <= xm) return;
        nm.isTop && (Om = this.highlighters.filter((mm => !mm.scope || mm.scope(nm))));
        let ym = Xm,
          em = function(mm) {
            let xm = mm.type.prop(cm);
            for (; xm && xm.context && !mm.matchContext(xm.context);) xm = xm.next;
            return xm || null
          }(mm) || Km.empty,
          Fm = function(mm, xm) {
            let Qm = null;
            for (let am of mm) {
              let mm = am.style(xm);
              mm && (Qm = Qm ? Qm + " " + mm : mm)
            }
            return Qm
          }(Om, em.tags);
        if (Fm && (ym && (ym += " "), ym += Fm, 1 == em.mode && (Xm += (Xm ? " " : "") + Fm)), this.startSpan(Math.max(xm, gm), ym), em.opaque) return;
        let bm = mm.tree && mm.tree.prop(am.k.mounted);
        if (bm && bm.overlay) {
          let am = mm.node.enter(bm.overlay[0].from + gm, 1),
            nm = this.highlighters.filter((mm => !mm.scope || mm.scope(bm.tree.type))),
            cm = mm.firstChild();
          for (let Km = 0, em = gm;; Km++) {
            let Fm = Km < bm.overlay.length ? bm.overlay[Km] : null,
              Vm = Fm ? Fm.from + gm : Ym,
              Dm = Math.max(xm, em),
              um = Math.min(Qm, Vm);
            if (Dm < um && cm)
              for (; mm.from < um && (this.highlightRange(mm, Dm, um, Xm, Om), this.startSpan(Math.min(um, mm.to), ym), !(mm.to >= Vm) && mm.nextSibling()););
            if (!Fm || Vm > Qm) break;
            em = Fm.to + gm, em > xm && (this.highlightRange(am.cursor(), Math.max(xm, Fm.from + gm), Math.min(Qm, em), "", nm), this.startSpan(Math.min(Qm, em), ym))
          }
          cm && mm.parent()
        } else if (mm.firstChild()) {
          bm && (Xm = "");
          do {
            if (!(mm.to <= xm)) {
              if (mm.from >= Qm) break;
              this.highlightRange(mm, xm, Qm, Xm, Om), this.startSpan(Math.min(Qm, mm.to), ym)
            }
          } while (mm.nextSibling());
          mm.parent()
        }
      }
    }
    const bm = Om.define,
      Vm = bm(),
      Dm = bm(),
      um = bm(Dm),
      Pm = bm(Dm),
      tm = bm(),
      Jm = bm(tm),
      Am = bm(tm),
      Zm = bm(),
      km = bm(Zm),
      om = bm(),
      Sm = bm(),
      Tm = bm(),
      rm = bm(Tm),
      dm = bm(),
      sm = {
        comment: Vm,
        lineComment: bm(Vm),
        blockComment: bm(Vm),
        docComment: bm(Vm),
        name: Dm,
        variableName: bm(Dm),
        typeName: um,
        tagName: bm(um),
        propertyName: Pm,
        attributeName: bm(Pm),
        className: bm(Dm),
        labelName: bm(Dm),
        namespace: bm(Dm),
        macroName: bm(Dm),
        literal: tm,
        string: Jm,
        docString: bm(Jm),
        character: bm(Jm),
        attributeValue: bm(Jm),
        number: Am,
        integer: bm(Am),
        float: bm(Am),
        bool: bm(tm),
        regexp: bm(tm),
        escape: bm(tm),
        color: bm(tm),
        url: bm(tm),
        keyword: om,
        self: bm(om),
        null: bm(om),
        atom: bm(om),
        unit: bm(om),
        modifier: bm(om),
        operatorKeyword: bm(om),
        controlKeyword: bm(om),
        definitionKeyword: bm(om),
        moduleKeyword: bm(om),
        operator: Sm,
        derefOperator: bm(Sm),
        arithmeticOperator: bm(Sm),
        logicOperator: bm(Sm),
        bitwiseOperator: bm(Sm),
        compareOperator: bm(Sm),
        updateOperator: bm(Sm),
        definitionOperator: bm(Sm),
        typeOperator: bm(Sm),
        controlOperator: bm(Sm),
        punctuation: Tm,
        separator: bm(Tm),
        bracket: rm,
        angleBracket: bm(rm),
        squareBracket: bm(rm),
        paren: bm(rm),
        brace: bm(rm),
        content: Zm,
        heading: km,
        heading1: bm(km),
        heading2: bm(km),
        heading3: bm(km),
        heading4: bm(km),
        heading5: bm(km),
        heading6: bm(km),
        contentSeparator: bm(Zm),
        list: bm(Zm),
        quote: bm(Zm),
        emphasis: bm(Zm),
        strong: bm(Zm),
        link: bm(Zm),
        monospace: bm(Zm),
        strikethrough: bm(Zm),
        inserted: bm(),
        deleted: bm(),
        changed: bm(),
        invalid: bm(),
        meta: dm,
        documentMeta: bm(dm),
        annotation: bm(dm),
        processingInstruction: bm(dm),
        definition: Om.defineModifier("definition"),
        constant: Om.defineModifier("constant"),
        function: Om.defineModifier("function"),
        standard: Om.defineModifier("standard"),
        local: Om.defineModifier("local"),
        special: Om.defineModifier("special")
      };
    for (let Gm in sm) {
      let mm = sm[Gm];
      mm instanceof Om && (mm.name = Gm)
    }
    ym([{
      tag: sm.link,
      class: "tok-link"
    }, {
      tag: sm.heading,
      class: "tok-heading"
    }, {
      tag: sm.emphasis,
      class: "tok-emphasis"
    }, {
      tag: sm.strong,
      class: "tok-strong"
    }, {
      tag: sm.keyword,
      class: "tok-keyword"
    }, {
      tag: sm.atom,
      class: "tok-atom"
    }, {
      tag: sm.bool,
      class: "tok-bool"
    }, {
      tag: sm.url,
      class: "tok-url"
    }, {
      tag: sm.labelName,
      class: "tok-labelName"
    }, {
      tag: sm.inserted,
      class: "tok-inserted"
    }, {
      tag: sm.deleted,
      class: "tok-deleted"
    }, {
      tag: sm.literal,
      class: "tok-literal"
    }, {
      tag: sm.string,
      class: "tok-string"
    }, {
      tag: sm.number,
      class: "tok-number"
    }, {
      tag: [sm.regexp, sm.escape, sm.special(sm.string)],
      class: "tok-string2"
    }, {
      tag: sm.variableName,
      class: "tok-variableName"
    }, {
      tag: sm.local(sm.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: sm.definition(sm.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: sm.special(sm.variableName),
      class: "tok-variableName2"
    }, {
      tag: sm.definition(sm.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: sm.typeName,
      class: "tok-typeName"
    }, {
      tag: sm.namespace,
      class: "tok-namespace"
    }, {
      tag: sm.className,
      class: "tok-className"
    }, {
      tag: sm.macroName,
      class: "tok-macroName"
    }, {
      tag: sm.propertyName,
      class: "tok-propertyName"
    }, {
      tag: sm.operator,
      class: "tok-operator"
    }, {
      tag: sm.comment,
      class: "tok-comment"
    }, {
      tag: sm.meta,
      class: "tok-meta"
    }, {
      tag: sm.invalid,
      class: "tok-invalid"
    }, {
      tag: sm.punctuation,
      class: "tok-punctuation"
    }])
  },
  55123: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm.g,
      e: () => nm.x,
      h: () => nm.J,
      l: () => nm.K,
      o: () => gm.l,
      s: () => kQ,
      u: () => gm.Q,
      w: () => gm.kb
    });
    var am = Qm(1823),
      Xm = Qm(1814),
      Om = Qm(54),
      nm = Qm(55085),
      gm = Qm(55090),
      Ym = Qm(55103),
      cm = Qm(55109);

    function Km(mm, xm) {
      return Qm => {
        let {
          state: am,
          dispatch: Xm
        } = Qm;
        if (am.readOnly) return !1;
        let Om = mm(xm, am);
        return !!Om && (Xm(am.update(Om)), !0)
      }
    }
    const ym = Km(um, 0),
      em = Km(Dm, 0),
      Fm = Km(((mm, xm) => Dm(mm, xm, function(mm) {
        let xm = [];
        for (let Qm of mm.selection.iy) {
          let am = mm.doc.lineAt(Qm.from),
            Xm = Qm.to <= am.to ? am : mm.doc.lineAt(Qm.to);
          Xm.from > am.from && Xm.from == Qm.to && (Xm = Qm.to == am.to + 1 ? am : mm.doc.lineAt(Qm.to - 1));
          let Om = xm.length - 1;
          Om >= 0 && xm[Om].to > am.from ? xm[Om].to = Xm.to : xm.push({
            from: am.from + /^\s*/.exec(am.text)[0].length,
            to: Xm.to
          })
        }
        return xm
      }(xm))), 0);

    function bm(mm, xm) {
      let Qm = mm.languageDataAt("commentTokens", xm, 1);
      return Qm.length ? Qm[0] : {}
    }
    const Vm = 50;

    function Dm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm.selection.iy,
        am = Qm.map((mm => bm(xm, mm.from).block));
      if (!am.every((mm => mm))) return null;
      let Xm = Qm.map(((mm, Qm) => function(mm, xm, Qm, am) {
        let Xm, Om, {
            open: nm,
            close: gm
          } = xm,
          Ym = mm.sliceDoc(Qm - Vm, Qm),
          cm = mm.sliceDoc(am, am + Vm),
          Km = /\s*$/.exec(Ym)[0].length,
          ym = /^\s*/.exec(cm)[0].length,
          em = Ym.length - Km;
        if (Ym.slice(em - nm.length, em) == nm && cm.slice(ym, ym + gm.length) == gm) return {
          open: {
            pos: Qm - Km,
            margin: Km && 1
          },
          close: {
            pos: am + ym,
            margin: ym && 1
          }
        };
        am - Qm <= 2 * Vm ? Xm = Om = mm.sliceDoc(Qm, am) : (Xm = mm.sliceDoc(Qm, Qm + Vm), Om = mm.sliceDoc(am - Vm, am));
        let Fm = /^\s*/.exec(Xm)[0].length,
          bm = /\s*$/.exec(Om)[0].length,
          Dm = Om.length - bm - gm.length;
        return Xm.slice(Fm, Fm + nm.length) == nm && Om.slice(Dm, Dm + gm.length) == gm ? {
          open: {
            pos: Qm + Fm + nm.length,
            margin: /\s/.test(Xm.charAt(Fm + nm.length)) ? 1 : 0
          },
          close: {
            pos: am - bm - gm.length,
            margin: /\s/.test(Om.charAt(Dm - 1)) ? 1 : 0
          }
        } : null
      }(xm, am[Qm], mm.from, mm.to)));
      if (2 != mm && !Xm.every((mm => mm))) return {
        changes: xm.changes(Qm.map(((mm, xm) => Xm[xm] ? [] : [{
          from: mm.from,
          insert: am[xm].open + " "
        }, {
          from: mm.to,
          insert: " " + am[xm].close
        }])))
      };
      if (1 != mm && Xm.some((mm => mm))) {
        let mm = [];
        for (let xm, Qm = 0; Qm < Xm.length; Qm++)
          if (xm = Xm[Qm]) {
            let Xm = am[Qm],
              {
                open: Om,
                close: nm
              } = xm;
            mm.push({
              from: Om.pos - Xm.open.length,
              to: Om.pos + Om.margin
            }, {
              from: nm.pos - nm.margin,
              to: nm.pos + Xm.close.length
            })
          } return {
          changes: mm
        }
      }
      return null
    }

    function um(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm.selection.iy,
        am = [],
        Xm = -1;
      mm: for (let {
          from: Om,
          to: nm
        }
        of Qm) {
        let mm, Qm = am.length,
          gm = 1e9;
        for (let Ym = Om; Ym <= nm;) {
          let Qm = xm.doc.lineAt(Ym);
          if (void 0 == mm && (mm = bm(xm, Qm.from).line, !mm)) continue mm;
          if (Qm.from > Xm && (Om == nm || nm > Qm.from)) {
            Xm = Qm.from;
            let xm = /^\s*/.exec(Qm.text)[0].length,
              Om = xm == Qm.length,
              nm = Qm.text.slice(xm, xm + mm.length) == mm ? xm : -1;
            xm < Qm.text.length && xm < gm && (gm = xm), am.push({
              line: Qm,
              comment: nm,
              token: mm,
              indent: xm,
              empty: Om,
              single: !1
            })
          }
          Ym = Qm.to + 1
        }
        if (gm < 1e9)
          for (let xm = Qm; xm < am.length; xm++) am[xm].indent < am[xm].line.text.length && (am[xm].indent = gm);
        am.length == Qm + 1 && (am[Qm].single = !0)
      }
      if (2 != mm && am.some((mm => mm.comment < 0 && (!mm.empty || mm.single)))) {
        let mm = [];
        for (let {
            line: xm,
            token: Xm,
            indent: Om,
            empty: nm,
            single: gm
          }
          of am) !gm && nm || mm.push({
          from: xm.from + Om,
          insert: Xm + " "
        });
        let Qm = xm.changes(mm);
        return {
          changes: Qm,
          selection: xm.selection.map(Qm, 1)
        }
      }
      if (1 != mm && am.some((mm => mm.comment >= 0))) {
        let mm = [];
        for (let {
            line: xm,
            comment: Qm,
            token: Xm
          }
          of am)
          if (Qm >= 0) {
            let am = xm.from + Qm,
              Om = am + Xm.length;
            " " == xm.text[Om - xm.from] && Om++, mm.push({
              from: am,
              to: Om
            })
          } return {
          changes: mm
        }
      }
      return null
    }
    const Pm = nm.e.define(),
      tm = nm.e.define(),
      Jm = nm.s.define(),
      Am = nm.s.define({
        combine: mm => (0, nm.Y)(mm, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (mm, xm) => xm
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (mm, xm) => (Qm, am) => mm(Qm, am) || xm(Qm, am)
        })
      }),
      Zm = nm.K.define({
        create: () => Bm.empty,
        update(mm, xm) {
          let Qm = xm.state.facet(Am),
            am = xm.annotation(Pm);
          if (am) {
            let Xm = dm.fromTransaction(xm, am.selection),
              Om = am.side,
              nm = 0 == Om ? mm.undone : mm.done;
            return nm = Xm ? sm(nm, nm.length, Qm.minDepth, Xm) : Um(nm, xm.startState.selection), new Bm(0 == Om ? am.rest : nm, 0 == Om ? nm : am.rest)
          }
          let Xm = xm.annotation(tm);
          if ("full" != Xm && "before" != Xm || (mm = mm.isolate()), !1 === xm.annotation(nm.O.addToHistory)) return xm.changes.empty ? mm : mm.addMapping(xm.changes.desc);
          let Om = dm.fromTransaction(xm),
            gm = xm.annotation(nm.O.time),
            Ym = xm.annotation(nm.O.userEvent);
          return Om ? mm = mm.addChanges(Om, gm, Ym, Qm, xm) : xm.selection && (mm = mm.addSelection(xm.startState.selection, gm, Ym, Qm.newGroupDelay)), "full" != Xm && "after" != Xm || (mm = mm.isolate()), mm
        },
        toJSON: mm => ({
          done: mm.done.map((mm => mm.toJSON())),
          undone: mm.undone.map((mm => mm.toJSON()))
        }),
        fromJSON: mm => new Bm(mm.done.map(dm.fromJSON), mm.undone.map(dm.fromJSON))
      });

    function km(mm, xm) {
      return function(Qm) {
        let {
          state: am,
          dispatch: Xm
        } = Qm;
        if (!xm && am.readOnly) return !1;
        let Om = am.field(Zm, !1);
        if (!Om) return !1;
        let nm = Om.pop(mm, am, xm);
        return !!nm && (Xm(nm), !0)
      }
    }
    const om = km(0, !1),
      Sm = km(1, !1),
      Tm = km(0, !0),
      rm = km(1, !0);
    class dm {
      constructor(mm, xm, Qm, am, Xm) {
        this.changes = mm, this.effects = xm, this.mapped = Qm, this.startSelection = am, this.selectionsAfter = Xm
      }
      setSelAfter(mm) {
        return new dm(this.changes, this.effects, this.mapped, this.startSelection, mm)
      }
      toJSON() {
        var mm, xm, Qm;
        return {
          changes: null === (mm = this.changes) || void 0 === mm ? void 0 : mm.toJSON(),
          mapped: null === (xm = this.mapped) || void 0 === xm ? void 0 : xm.toJSON(),
          startSelection: null === (Qm = this.startSelection) || void 0 === Qm ? void 0 : Qm.toJSON(),
          selectionsAfter: this.selectionsAfter.map((mm => mm.toJSON()))
        }
      }
      static fromJSON(mm) {
        return new dm(mm.changes && nm.ChangeSet.fromJSON(mm.changes), [], mm.mapped && nm.f.fromJSON(mm.mapped), mm.startSelection && nm.m.fromJSON(mm.startSelection), mm.selectionsAfter.map(nm.m.fromJSON))
      }
      static fromTransaction(mm, xm) {
        let Qm = fm;
        for (let am of mm.startState.facet(Jm)) {
          let xm = am(mm);
          xm.length && (Qm = Qm.concat(xm))
        }
        return !Qm.length && mm.changes.empty ? null : new dm(mm.changes.invert(mm.startState.doc), Qm, void 0, xm || mm.startState.selection, fm)
      }
      static selection(mm) {
        return new dm(void 0, fm, void 0, void 0, mm)
      }
    }

    function sm(mm, xm, Qm, am) {
      let Xm = xm + 1 > Qm + 20 ? xm - Qm - 1 : 0,
        Om = mm.slice(Xm, xm);
      return Om.push(am), Om
    }

    function Gm(mm, xm) {
      return mm.length ? xm.length ? mm.concat(xm) : mm : xm
    }
    const fm = [],
      hm = 200;

    function Um(mm, xm) {
      if (mm.length) {
        let Qm = mm[mm.length - 1],
          am = Qm.selectionsAfter.slice(Math.max(0, Qm.selectionsAfter.length - hm));
        return am.length && am[am.length - 1].eq(xm) ? mm : (am.push(xm), sm(mm, mm.length - 1, 1e9, Qm.setSelAfter(am)))
      }
      return [dm.selection([xm])]
    }

    function Nm(mm) {
      let xm = mm[mm.length - 1],
        Qm = mm.slice();
      return Qm[mm.length - 1] = xm.setSelAfter(xm.selectionsAfter.slice(0, xm.selectionsAfter.length - 1)), Qm
    }

    function wm(mm, xm) {
      if (!mm.length) return mm;
      let Qm = mm.length,
        am = fm;
      for (; Qm;) {
        let Xm = Im(mm[Qm - 1], xm, am);
        if (Xm.changes && !Xm.changes.empty || Xm.effects.length) {
          let xm = mm.slice(0, Qm);
          return xm[Qm - 1] = Xm, xm
        }
        xm = Xm.mapped, Qm--, am = Xm.selectionsAfter
      }
      return am.length ? [dm.selection(am)] : fm
    }

    function Im(mm, xm, Qm) {
      let am = Gm(mm.selectionsAfter.length ? mm.selectionsAfter.map((mm => mm.map(xm))) : fm, Qm);
      if (!mm.changes) return dm.selection(am);
      let Xm = mm.changes.map(xm),
        Om = xm.mapDesc(mm.changes, !0),
        gm = mm.mapped ? mm.mapped.composeDesc(Om) : Om;
      return new dm(Xm, nm.J.mapEffects(mm.effects, xm), gm, mm.startSelection.map(Om), am)
    }
    const Em = /^(input\.type|delete)($|\.)/;
    class Bm {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = mm, this.undone = xm, this.prevTime = Qm, this.prevUserEvent = am
      }
      isolate() {
        return this.prevTime ? new Bm(this.done, this.undone) : this
      }
      addChanges(mm, xm, Qm, am, Xm) {
        let Om = this.done,
          gm = Om[Om.length - 1];
        return Om = gm && gm.changes && !gm.changes.empty && mm.changes && (!Qm || Em.test(Qm)) && (!gm.selectionsAfter.length && xm - this.prevTime < am.newGroupDelay && am.joinToEvent(Xm, function(mm, xm) {
          let Qm = [],
            am = !1;
          return mm.iterChangedRanges(((mm, xm) => Qm.push(mm, xm))), xm.iterChangedRanges(((mm, xm, Xm, Om) => {
            for (let nm = 0; nm < Qm.length;) {
              let mm = Qm[nm++],
                xm = Qm[nm++];
              Om >= mm && Xm <= xm && (am = !0)
            }
          })), am
        }(gm.changes, mm.changes)) || "input.type.compose" == Qm) ? sm(Om, Om.length - 1, am.minDepth, new dm(mm.changes.compose(gm.changes), Gm(nm.J.mapEffects(mm.effects, gm.changes), gm.effects), gm.mapped, gm.startSelection, fm)) : sm(Om, Om.length, am.minDepth, mm), new Bm(Om, fm, xm, Qm)
      }
      addSelection(mm, xm, Qm, am) {
        let Xm = this.done.length ? this.done[this.done.length - 1].selectionsAfter : fm;
        return Xm.length > 0 && xm - this.prevTime < am && Qm == this.prevUserEvent && Qm && /^select($|\.)/.test(Qm) && (Om = Xm[Xm.length - 1], nm = mm, Om.iy.length == nm.iy.length && 0 === Om.iy.filter(((mm, xm) => mm.empty != nm.iy[xm].empty)).length) ? this : new Bm(Um(this.done, mm), this.undone, xm, Qm);
        var Om, nm
      }
      addMapping(mm) {
        return new Bm(wm(this.done, mm), wm(this.undone, mm), this.prevTime, this.prevUserEvent)
      }
      pop(mm, xm, Qm) {
        let am = 0 == mm ? this.done : this.undone;
        if (0 == am.length) return null;
        let Xm = am[am.length - 1],
          Om = Xm.selectionsAfter[0] || (Xm.startSelection ? Xm.startSelection.map(Xm.changes.invertedDesc, 1) : xm.selection);
        if (Qm && Xm.selectionsAfter.length) return xm.update({
          selection: Xm.selectionsAfter[Xm.selectionsAfter.length - 1],
          annotations: Pm.of({
            side: mm,
            rest: Nm(am),
            selection: Om
          }),
          userEvent: 0 == mm ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Xm.changes) {
          let Qm = 1 == am.length ? fm : am.slice(0, am.length - 1);
          return Xm.mapped && (Qm = wm(Qm, Xm.mapped)), xm.update({
            changes: Xm.changes,
            selection: Xm.startSelection,
            effects: Xm.effects,
            annotations: Pm.of({
              side: mm,
              rest: Qm,
              selection: Om
            }),
            filter: !1,
            userEvent: 0 == mm ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Bm.empty = new Bm(fm, fm);
    const pm = [{
      key: "Mod-z",
      run: om,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: Sm,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: Sm,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Tm,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: rm,
      preventDefault: !0
    }];

    function lm(mm, xm) {
      return nm.m.create(mm.iy.map(xm), mm.mainIndex)
    }

    function Mm(mm, xm) {
      return mm.update({
        selection: xm,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function im(mm, xm) {
      let {
        state: Qm,
        dispatch: am
      } = mm, Xm = lm(Qm.selection, xm);
      return !Xm.eq(Qm.selection, !0) && (am(Mm(Qm, Xm)), !0)
    }

    function Wm(mm, xm) {
      return nm.m.cursor(xm ? mm.to : mm.from)
    }

    function jm(mm, xm) {
      return im(mm, (Qm => Qm.empty ? mm.moveByChar(Qm, xm) : Wm(Qm, xm)))
    }

    function qm(mm) {
      return mm.textDirectionAt(mm.state.selection.main.head) == gm.f.LTR
    }
    const zm = mm => jm(mm, !qm(mm)),
      Lm = mm => jm(mm, qm(mm));

    function Cm(mm, xm) {
      return im(mm, (Qm => Qm.empty ? mm.moveByGroup(Qm, xm) : Wm(Qm, xm)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Rm(mm, xm, Qm) {
      if (xm.type.prop(Qm)) return !0;
      let am = xm.to - xm.from;
      return am && (am > 2 || /[^\s,.;:]/.test(mm.sliceDoc(xm.from, xm.to))) || xm.firstChild
    }

    function Hm(mm, xm, Qm) {
      let am, Xm, Om = (0, Ym.gb)(mm).resolveInner(xm.head),
        gm = Qm ? cm.k.closedBy : cm.k.openedBy;
      for (let nm = xm.head;;) {
        let xm = Qm ? Om.childAfter(nm) : Om.childBefore(nm);
        if (!xm) break;
        Rm(mm, xm, gm) ? Om = xm : nm = Qm ? xm.to : xm.from
      }
      return Xm = Om.type.prop(gm) && (am = Qm ? (0, Ym.Y)(mm, Om.from, 1) : (0, Ym.Y)(mm, Om.to, -1)) && am.matched ? Qm ? am.end.to : am.end.from : Qm ? Om.to : Om.from, nm.m.cursor(Xm, Qm ? -1 : 1)
    }

    function mx(mm, xm) {
      return im(mm, (Qm => {
        if (!Qm.empty) return Wm(Qm, xm);
        let am = mm.moveVertically(Qm, xm);
        return am.head != Qm.head ? am : mm.moveToLineBoundary(Qm, xm)
      }))
    }
    const xx = mm => mx(mm, !1),
      Qx = mm => mx(mm, !0);

    function ax(mm) {
      let xm, Qm = mm.scrollDOM.clientHeight < mm.scrollDOM.scrollHeight - 2,
        am = 0,
        Xm = 0;
      if (Qm) {
        for (let xm of mm.state.facet(gm.g.scrollMargins)) {
          let Qm = xm(mm);
          (null === Qm || void 0 === Qm ? void 0 : Qm.top) && (am = Math.max(null === Qm || void 0 === Qm ? void 0 : Qm.top, am)), (null === Qm || void 0 === Qm ? void 0 : Qm.bottom) && (Xm = Math.max(null === Qm || void 0 === Qm ? void 0 : Qm.bottom, Xm))
        }
        xm = mm.scrollDOM.clientHeight - am - Xm
      } else xm = (mm.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: am,
        marginBottom: Xm,
        selfScroll: Qm,
        height: Math.max(mm.defaultLineHeight, xm - 5)
      }
    }

    function Xx(mm, xm) {
      let Qm, am = ax(mm),
        {
          state: Xm
        } = mm,
        Om = lm(Xm.selection, (Qm => Qm.empty ? mm.moveVertically(Qm, xm, am.height) : Wm(Qm, xm)));
      if (Om.eq(Xm.selection)) return !1;
      if (am.selfScroll) {
        let xm = mm.coordsAtPos(Xm.selection.main.head),
          nm = mm.scrollDOM.getBoundingClientRect(),
          Ym = nm.top + am.marginTop,
          cm = nm.bottom - am.marginBottom;
        xm && xm.top > Ym && xm.bottom < cm && (Qm = gm.g.scrollIntoView(Om.main.head, {
          y: "start",
          yMargin: xm.top - Ym
        }))
      }
      return mm.dispatch(Mm(Xm, Om), {
        effects: Qm
      }), !0
    }
    const Ox = mm => Xx(mm, !1),
      nx = mm => Xx(mm, !0);

    function gx(mm, xm, Qm) {
      let am = mm.lineBlockAt(xm.head),
        Xm = mm.moveToLineBoundary(xm, Qm);
      if (Xm.head == xm.head && Xm.head != (Qm ? am.to : am.from) && (Xm = mm.moveToLineBoundary(xm, Qm, !1)), !Qm && Xm.head == am.from && am.length) {
        let Qm = /^\s*/.exec(mm.state.sliceDoc(am.from, Math.min(am.from + 100, am.to)))[0].length;
        Qm && xm.head != am.from + Qm && (Xm = nm.m.cursor(am.from + Qm))
      }
      return Xm
    }

    function Yx(mm, xm, Qm) {
      let am = !1,
        Xm = lm(mm.selection, (xm => {
          let Xm = (0, Ym.Y)(mm, xm.head, -1) || (0, Ym.Y)(mm, xm.head, 1) || xm.head > 0 && (0, Ym.Y)(mm, xm.head - 1, 1) || xm.head < mm.doc.length && (0, Ym.Y)(mm, xm.head + 1, -1);
          if (!Xm || !Xm.end) return xm;
          am = !0;
          let Om = Xm.start.from == xm.head ? Xm.end.to : Xm.end.from;
          return Qm ? nm.m.range(xm.anchor, Om) : nm.m.cursor(Om)
        }));
      return !!am && (xm(Mm(mm, Xm)), !0)
    }

    function vx(mm, xm) {
      let Qm = lm(mm.state.selection, (mm => {
        let Qm = xm(mm);
        return nm.m.range(mm.anchor, Qm.head, Qm.goalColumn, Qm.bidiLevel || void 0, Qm.assoc)
      }));
      return !Qm.eq(mm.state.selection) && (mm.dispatch(Mm(mm.state, Qm)), !0)
    }

    function cx(mm, xm) {
      return vx(mm, (Qm => mm.moveByChar(Qm, xm)))
    }
    const Kx = mm => cx(mm, !qm(mm)),
      yx = mm => cx(mm, qm(mm));

    function ex(mm, xm) {
      return vx(mm, (Qm => mm.moveByGroup(Qm, xm)))
    }

    function Fx(mm, xm) {
      return vx(mm, (Qm => mm.moveVertically(Qm, xm)))
    }
    const bx = mm => Fx(mm, !1),
      Vx = mm => Fx(mm, !0);

    function Dx(mm, xm) {
      return vx(mm, (Qm => mm.moveVertically(Qm, xm, ax(mm).height)))
    }
    const ux = mm => Dx(mm, !1),
      Px = mm => Dx(mm, !0),
      tx = mm => {
        let {
          state: xm,
          dispatch: Qm
        } = mm;
        return Qm(Mm(xm, {
          anchor: 0
        })), !0
      },
      Jx = mm => {
        let {
          state: xm,
          dispatch: Qm
        } = mm;
        return Qm(Mm(xm, {
          anchor: xm.doc.length
        })), !0
      },
      Ax = mm => {
        let {
          state: xm,
          dispatch: Qm
        } = mm;
        return Qm(Mm(xm, {
          anchor: xm.selection.main.anchor,
          head: 0
        })), !0
      },
      Zx = mm => {
        let {
          state: xm,
          dispatch: Qm
        } = mm;
        return Qm(Mm(xm, {
          anchor: xm.selection.main.anchor,
          head: xm.doc.length
        })), !0
      };

    function kx(mm, xm) {
      let {
        state: Qm
      } = mm, am = Qm.selection, Xm = Qm.selection.iy.slice();
      for (let Om of Qm.selection.iy) {
        let am = Qm.doc.lineAt(Om.head);
        if (xm ? am.to < mm.state.doc.length : am.from > 0)
          for (let Qm = Om;;) {
            let Om = mm.moveVertically(Qm, xm);
            if (Om.head < am.from || Om.head > am.to) {
              Xm.some((mm => mm.head == Om.head)) || Xm.push(Om);
              break
            }
            if (Om.head == Qm.head) break;
            Qm = Om
          }
      }
      return Xm.length != am.iy.length && (mm.dispatch(Mm(Qm, nm.m.create(Xm, Xm.length - 1))), !0)
    }

    function ox(mm, xm) {
      if (mm.state.readOnly) return !1;
      let Qm = "delete.selection",
        {
          state: am
        } = mm,
        Xm = am.changeByRange((am => {
          let {
            from: Xm,
            to: Om
          } = am;
          if (Xm == Om) {
            let nm = xm(am);
            nm < Xm ? (Qm = "delete.backward", nm = Sx(mm, nm, !1)) : nm > Xm && (Qm = "delete.forward", nm = Sx(mm, nm, !0)), Xm = Math.min(Xm, nm), Om = Math.max(Om, nm)
          } else Xm = Sx(mm, Xm, !1), Om = Sx(mm, Om, !0);
          return Xm == Om ? {
            range: am
          } : {
            changes: {
              from: Xm,
              to: Om
            },
            range: nm.m.cursor(Xm, Xm < am.head ? -1 : 1)
          }
        }));
      return !Xm.changes.empty && (mm.dispatch(am.update(Xm, {
        scrollIntoView: !0,
        userEvent: Qm,
        effects: "delete.selection" == Qm ? gm.g.announce.of(am.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function Sx(mm, xm, Qm) {
      if (mm instanceof gm.g)
        for (let am of mm.state.facet(gm.g.atomicRanges).map((xm => xm(mm)))) am.between(xm, xm, ((mm, am) => {
          mm < xm && am > xm && (xm = Qm ? am : mm)
        }));
      return xm
    }
    const Tx = (mm, xm, Qm) => ox(mm, (am => {
        let Xm, Om, gm = am.from,
          {
            state: cm
          } = mm,
          Km = cm.doc.lineAt(gm);
        if (Qm && !xm && gm > Km.from && gm < Km.from + 200 && !/[^ \t]/.test(Xm = Km.text.slice(0, gm - Km.from))) {
          if ("\t" == Xm[Xm.length - 1]) return gm - 1;
          let mm = (0, nm.$)(Xm, cm.tabSize) % (0, Ym.O)(cm) || (0, Ym.O)(cm);
          for (let xm = 0; xm < mm && " " == Xm[Xm.length - 1 - xm]; xm++) gm--;
          Om = gm
        } else Om = (0, nm.bb)(Km.text, gm - Km.from, xm, xm) + Km.from, Om == gm && Km.number != (xm ? cm.doc.lines : 1) ? Om += xm ? 1 : -1 : !xm && /[\ufe00-\ufe0f]/.test(Km.text.slice(Om - Km.from, gm - Km.from)) && (Om = (0, nm.bb)(Km.text, Om - Km.from, !1, !1) + Km.from);
        return Om
      })),
      rx = mm => Tx(mm, !1, !0),
      dx = mm => Tx(mm, !0, !1),
      sx = (mm, xm) => ox(mm, (Qm => {
        let am = Qm.head,
          {
            state: Xm
          } = mm,
          Om = Xm.doc.lineAt(am),
          gm = Xm.charCategorizer(am);
        for (let mm = null;;) {
          if (am == (xm ? Om.to : Om.from)) {
            am == Qm.head && Om.number != (xm ? Xm.doc.lines : 1) && (am += xm ? 1 : -1);
            break
          }
          let Ym = (0, nm.bb)(Om.text, am - Om.from, xm) + Om.from,
            cm = Om.text.slice(Math.min(am, Ym) - Om.from, Math.max(am, Ym) - Om.from),
            Km = gm(cm);
          if (null != mm && Km != mm) break;
          " " == cm && am == Qm.head || (mm = Km), am = Ym
        }
        return am
      })),
      Gx = mm => sx(mm, !1);

    function fx(mm) {
      let xm = [],
        Qm = -1;
      for (let am of mm.selection.iy) {
        let Xm = mm.doc.lineAt(am.from),
          Om = mm.doc.lineAt(am.to);
        if (am.empty || am.to != Om.from || (Om = mm.doc.lineAt(am.to - 1)), Qm >= Xm.number) {
          let mm = xm[xm.length - 1];
          mm.to = Om.to, mm.iy.push(am)
        } else xm.push({
          from: Xm.from,
          to: Om.to,
          iy: [am]
        });
        Qm = Om.number + 1
      }
      return xm
    }

    function hx(mm, xm, Qm) {
      if (mm.readOnly) return !1;
      let am = [],
        Xm = [];
      for (let Om of fx(mm)) {
        if (Qm ? Om.to == mm.doc.length : 0 == Om.from) continue;
        let xm = mm.doc.lineAt(Qm ? Om.to + 1 : Om.from - 1),
          gm = xm.length + 1;
        if (Qm) {
          am.push({
            from: Om.to,
            to: xm.to
          }, {
            from: Om.from,
            insert: xm.text + mm.lineBreak
          });
          for (let xm of Om.iy) Xm.push(nm.m.range(Math.min(mm.doc.length, xm.anchor + gm), Math.min(mm.doc.length, xm.head + gm)))
        } else {
          am.push({
            from: xm.from,
            to: Om.from
          }, {
            from: Om.to,
            insert: mm.lineBreak + xm.text
          });
          for (let mm of Om.iy) Xm.push(nm.m.range(mm.anchor - gm, mm.head - gm))
        }
      }
      return !!am.length && (xm(mm.update({
        changes: am,
        scrollIntoView: !0,
        selection: nm.m.create(Xm, mm.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function Ux(mm, xm, Qm) {
      if (mm.readOnly) return !1;
      let am = [];
      for (let Om of fx(mm)) Qm ? am.push({
        from: Om.from,
        insert: mm.doc.slice(Om.from, Om.to) + mm.lineBreak
      }) : am.push({
        from: Om.to,
        insert: mm.lineBreak + mm.doc.slice(Om.from, Om.to)
      });
      let Xm = mm.changes(am);
      return xm(mm.update({
        changes: Xm,
        selection: mm.selection.map(Xm, Qm ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Nx = wx(!1);

    function wx(mm) {
      return xm => {
        let {
          state: Qm,
          dispatch: am
        } = xm;
        if (Qm.readOnly) return !1;
        let Xm = Qm.changeByRange((xm => {
          let {
            from: am,
            to: Xm
          } = xm, Om = Qm.doc.lineAt(am), gm = !mm && am == Xm && function(mm, xm) {
            if (/\(\)|\[\]|\{\}/.test(mm.sliceDoc(xm - 1, xm + 1))) return {
              from: xm,
              to: xm
            };
            let Qm, am = (0, Ym.gb)(mm).resolveInner(xm),
              Xm = am.childBefore(xm),
              Om = am.childAfter(xm);
            return Xm && Om && Xm.to <= xm && Om.from >= xm && (Qm = Xm.type.prop(cm.k.closedBy)) && Qm.indexOf(Om.name) > -1 && mm.doc.lineAt(Xm.to).from == mm.doc.lineAt(Om.from).from && !/\S/.test(mm.sliceDoc(Xm.to, Om.from)) ? {
              from: Xm.to,
              to: Om.from
            } : null
          }(Qm, am);
          mm && (am = Xm = (Xm <= Om.to ? Om : Qm.doc.lineAt(Xm)).to);
          let Km = new Ym.f(Qm, {
              simulateBreak: am,
              simulateDoubleBreak: !!gm
            }),
            ym = (0, Ym.P)(Km, am);
          for (null == ym && (ym = (0, nm.$)(/^\s*/.exec(Qm.doc.lineAt(am).text)[0], Qm.tabSize)); Xm < Om.to && /\s/.test(Om.text[Xm - Om.from]);) Xm++;
          gm ? ({
            from: am,
            to: Xm
          } = gm) : am > Om.from && am < Om.from + 100 && !/\S/.test(Om.text.slice(0, am)) && (am = Om.from);
          let em = ["", (0, Ym.W)(Qm, ym)];
          return gm && em.push((0, Ym.W)(Qm, Km.lineIndent(Om.from, -1))), {
            changes: {
              from: am,
              to: Xm,
              insert: nm.L.of(em)
            },
            range: nm.m.cursor(am + 1 + em[1].length)
          }
        }));
        return am(Qm.update(Xm, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function Ix(mm, xm) {
      let Qm = -1;
      return mm.changeByRange((am => {
        let Xm = [];
        for (let nm = am.from; nm <= am.to;) {
          let Om = mm.doc.lineAt(nm);
          Om.number > Qm && (am.empty || am.to > Om.from) && (xm(Om, Xm, am), Qm = Om.number), nm = Om.to + 1
        }
        let Om = mm.changes(Xm);
        return {
          changes: Xm,
          range: nm.m.range(Om.mapPos(am.anchor, 1), Om.mapPos(am.head, 1))
        }
      }))
    }
    const Ex = mm => {
        let {
          state: xm,
          dispatch: Qm
        } = mm;
        return !xm.readOnly && (Qm(xm.update(Ix(xm, ((mm, Qm) => {
          Qm.push({
            from: mm.from,
            insert: xm.facet(Ym.X)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Bx = mm => {
        let {
          state: xm,
          dispatch: Qm
        } = mm;
        return !xm.readOnly && (Qm(xm.update(Ix(xm, ((mm, Qm) => {
          let am = /^\s*/.exec(mm.text)[0];
          if (!am) return;
          let Xm = (0, nm.$)(am, xm.tabSize),
            Om = 0,
            gm = (0, Ym.W)(xm, Math.max(0, Xm - (0, Ym.O)(xm)));
          for (; Om < am.length && Om < gm.length && am.charCodeAt(Om) == gm.charCodeAt(Om);) Om++;
          Qm.push({
            from: mm.from + Om,
            to: mm.from + am.length,
            insert: gm.slice(Om)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      px = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: mm => im(mm, (xm => Hm(mm.state, xm, !qm(mm)))),
        shift: mm => vx(mm, (xm => Hm(mm.state, xm, !qm(mm))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: mm => im(mm, (xm => Hm(mm.state, xm, qm(mm)))),
        shift: mm => vx(mm, (xm => Hm(mm.state, xm, qm(mm))))
      }, {
        key: "Alt-ArrowUp",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm;
          return hx(xm, Qm, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm;
          return Ux(xm, Qm, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm;
          return hx(xm, Qm, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm;
          return Ux(xm, Qm, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: mm => kx(mm, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: mm => kx(mm, !0)
      }, {
        key: "Escape",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm, am = xm.selection, Xm = null;
          return am.iy.length > 1 ? Xm = nm.m.create([am.main]) : am.main.empty || (Xm = nm.m.create([nm.m.cursor(am.main.head)])), !!Xm && (Qm(Mm(xm, Xm)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: wx(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm, am = fx(xm).map((mm => {
            let {
              from: Qm,
              to: am
            } = mm;
            return nm.m.range(Qm, Math.min(am + 1, xm.doc.length))
          }));
          return Qm(xm.update({
            selection: nm.m.create(am),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm, am = lm(xm.selection, (mm => {
            let Qm = (0, Ym.gb)(xm),
              am = Qm.resolveStack(mm.from, 1);
            if (mm.empty) {
              let xm = Qm.resolveStack(mm.from, -1);
              xm.node.from >= am.node.from && xm.node.to <= am.node.to && (am = xm)
            }
            for (let xm = am; xm; xm = xm.next) {
              let {
                node: Qm
              } = xm;
              if ((Qm.from < mm.from && Qm.to >= mm.to || Qm.to > mm.to && Qm.from <= mm.from) && xm.next) return nm.m.range(Qm.to, Qm.from)
            }
            return mm
          }));
          return !am.eq(xm.selection) && (Qm(Mm(xm, am)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Bx
      }, {
        key: "Mod-]",
        run: Ex
      }, {
        key: "Mod-Alt-\\",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm;
          if (xm.readOnly) return !1;
          let am = Object.create(null),
            Xm = new Ym.f(xm, {
              overrideIndentation: mm => {
                let xm = am[mm];
                return null == xm ? -1 : xm
              }
            }),
            Om = Ix(xm, ((mm, Qm, Om) => {
              let nm = (0, Ym.P)(Xm, mm.from);
              if (null == nm) return;
              /\S/.test(mm.text) || (nm = 0);
              let gm = /^\s*/.exec(mm.text)[0],
                cm = (0, Ym.W)(xm, nm);
              (gm != cm || Om.from < mm.from + gm.length) && (am[mm.from] = nm, Qm.push({
                from: mm.from,
                to: mm.from + gm.length,
                insert: cm
              }))
            }));
          return Om.changes.empty || Qm(xm.update(Om, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: mm => {
          if (mm.state.readOnly) return !1;
          let {
            state: xm
          } = mm, Qm = xm.changes(fx(xm).map((mm => {
            let {
              from: Qm,
              to: am
            } = mm;
            return Qm > 0 ? Qm-- : am < xm.doc.length && am++, {
              from: Qm,
              to: am
            }
          }))), am = lm(xm.selection, (xm => {
            let Qm;
            if (mm.lineWrapping) {
              let am = mm.lineBlockAt(xm.head),
                Xm = mm.coordsAtPos(xm.head, xm.assoc || 1);
              Xm && (Qm = am.bottom + mm.documentTop - Xm.bottom + mm.defaultLineHeight / 2)
            }
            return mm.moveVertically(xm, !0, Qm)
          })).map(Qm);
          return mm.dispatch({
            changes: Qm,
            selection: am,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm;
          return Yx(xm, Qm, !1)
        }
      }, {
        key: "Mod-/",
        run: mm => {
          let {
            state: xm
          } = mm, Qm = xm.doc.lineAt(xm.selection.main.from), am = bm(mm.state, Qm.from);
          return am.line ? ym(mm) : !!am.block && Fm(mm)
        }
      }, {
        key: "Alt-A",
        run: em
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: mm => (mm.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: zm,
        shift: Kx,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: mm => Cm(mm, !qm(mm)),
        shift: mm => ex(mm, !qm(mm)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: mm => im(mm, (xm => gx(mm, xm, !qm(mm)))),
        shift: mm => vx(mm, (xm => gx(mm, xm, !qm(mm)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: Lm,
        shift: yx,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: mm => Cm(mm, qm(mm)),
        shift: mm => ex(mm, qm(mm)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: mm => im(mm, (xm => gx(mm, xm, qm(mm)))),
        shift: mm => vx(mm, (xm => gx(mm, xm, qm(mm)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: xx,
        shift: bx,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: tx,
        shift: Ax
      }, {
        mac: "Ctrl-ArrowUp",
        run: Ox,
        shift: ux
      }, {
        key: "ArrowDown",
        run: Qx,
        shift: Vx,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Jx,
        shift: Zx
      }, {
        mac: "Ctrl-ArrowDown",
        run: nx,
        shift: Px
      }, {
        key: "PageUp",
        run: Ox,
        shift: ux
      }, {
        key: "PageDown",
        run: nx,
        shift: Px
      }, {
        key: "Home",
        run: mm => im(mm, (xm => gx(mm, xm, !1))),
        shift: mm => vx(mm, (xm => gx(mm, xm, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: tx,
        shift: Ax
      }, {
        key: "End",
        run: mm => im(mm, (xm => gx(mm, xm, !0))),
        shift: mm => vx(mm, (xm => gx(mm, xm, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Jx,
        shift: Zx
      }, {
        key: "Enter",
        run: Nx,
        shift: Nx
      }, {
        key: "Mod-a",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm;
          return Qm(xm.update({
            selection: {
              anchor: 0,
              head: xm.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: rx,
        shift: rx,
        preventDefault: !0
      }, {
        key: "Delete",
        run: dx,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Gx,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: mm => sx(mm, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: mm => ox(mm, (xm => {
          let Qm = mm.moveToLineBoundary(xm, !1).head;
          return xm.head > Qm ? Qm : Math.max(0, xm.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: mm => ox(mm, (xm => {
          let Qm = mm.moveToLineBoundary(xm, !0).head;
          return xm.head < Qm ? Qm : Math.min(mm.state.doc.length, xm.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: zm,
        shift: Kx,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: Lm,
        shift: yx
      }, {
        key: "Ctrl-p",
        run: xx,
        shift: bx
      }, {
        key: "Ctrl-n",
        run: Qx,
        shift: Vx
      }, {
        key: "Ctrl-a",
        run: mm => im(mm, (xm => nm.m.cursor(mm.lineBlockAt(xm.head).from, 1))),
        shift: mm => vx(mm, (xm => nm.m.cursor(mm.lineBlockAt(xm.head).from)))
      }, {
        key: "Ctrl-e",
        run: mm => im(mm, (xm => nm.m.cursor(mm.lineBlockAt(xm.head).to, -1))),
        shift: mm => vx(mm, (xm => nm.m.cursor(mm.lineBlockAt(xm.head).to)))
      }, {
        key: "Ctrl-d",
        run: dx
      }, {
        key: "Ctrl-h",
        run: rx
      }, {
        key: "Ctrl-k",
        run: mm => ox(mm, (xm => {
          let Qm = mm.lineBlockAt(xm.head).to;
          return xm.head < Qm ? Qm : Math.min(mm.state.doc.length, xm.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Gx
      }, {
        key: "Ctrl-o",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm;
          if (xm.readOnly) return !1;
          let am = xm.changeByRange((mm => ({
            changes: {
              from: mm.from,
              to: mm.to,
              insert: nm.L.of(["", ""])
            },
            range: nm.m.cursor(mm.from)
          })));
          return Qm(xm.update(am, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: mm => {
          let {
            state: xm,
            dispatch: Qm
          } = mm;
          if (xm.readOnly) return !1;
          let am = xm.changeByRange((mm => {
            if (!mm.empty || 0 == mm.from || mm.from == xm.doc.length) return {
              range: mm
            };
            let Qm = mm.from,
              am = xm.doc.lineAt(Qm),
              Xm = Qm == am.from ? Qm - 1 : (0, nm.bb)(am.text, Qm - am.from, !1) + am.from,
              Om = Qm == am.to ? Qm + 1 : (0, nm.bb)(am.text, Qm - am.from, !0) + am.from;
            return {
              changes: {
                from: Xm,
                to: Om,
                insert: xm.doc.slice(Qm, Om).append(xm.doc.slice(Xm, Qm))
              },
              range: nm.m.cursor(Om)
            }
          }));
          return !am.changes.empty && (Qm(xm.update(am, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: nx
      }].map((mm => ({
        mac: mm.key,
        run: mm.run,
        shift: mm.shift
      }))))),
      lx = {
        key: "Tab",
        run: Ex,
        shift: Bx
      };
    var Mx = Qm(55132),
      ix = Qm(55078),
      Wx = Qm(55139),
      jx = function(mm) {
        void 0 === mm && (mm = {});
        var {
          crosshairCursor: xm = !1
        } = mm, Qm = [];
        !1 !== mm.closeBracketsKeymap && (Qm = Qm.concat(ix.e)), !1 !== mm.defaultKeymap && (Qm = Qm.concat(px)), !1 !== mm.searchKeymap && (Qm = Qm.concat(Mx.f)), !1 !== mm.historyKeymap && (Qm = Qm.concat(pm)), !1 !== mm.foldKeymap && (Qm = Qm.concat(Ym.E)), !1 !== mm.completionKeymap && (Qm = Qm.concat(ix.k)), !1 !== mm.lintKeymap && (Qm = Qm.concat(Wx.c));
        var am = [];
        return !1 !== mm.lineNumbers && am.push((0, gm.S)()), !1 !== mm.highlightActiveLineGutter && am.push((0, gm.H)()), !1 !== mm.highlightSpecialChars && am.push((0, gm.O)()), !1 !== mm.history && am.push(function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Zm, Am.of(mm), gm.g.domEventHandlers({
            beforeinput(mm, xm) {
              let Qm = "historyUndo" == mm.inputType ? om : "historyRedo" == mm.inputType ? Sm : null;
              return !!Qm && (mm.preventDefault(), Qm(xm))
            }
          })]
        }()), !1 !== mm.foldGutter && am.push((0, Ym.A)()), !1 !== mm.drawSelection && am.push((0, gm.v)()), !1 !== mm.dropCursor && am.push((0, gm.w)()), !1 !== mm.allowMultipleSelections && am.push(nm.o.allowMultipleSelections.of(!0)), !1 !== mm.indentOnInput && am.push((0, Ym.U)()), !1 !== mm.syntaxHighlighting && am.push((0, Ym.cb)(Ym.u, {
          fallback: !0
        })), !1 !== mm.bracketMatching && am.push((0, Ym.n)()), !1 !== mm.closeBrackets && am.push((0, ix.f)()), !1 !== mm.autocompletion && am.push((0, ix.c)()), !1 !== mm.rectangularSelection && am.push((0, gm.Z)()), !1 !== xm && am.push((0, gm.r)()), !1 !== mm.highlightActiveLine && am.push((0, gm.L)()), !1 !== mm.highlightSelectionMatches && am.push((0, Mx.c)()), mm.tabSize && "number" === typeof mm.tabSize && am.push(Ym.X.of(" ".repeat(mm.tabSize))), am.concat([gm.R.of(Qm.flat())]).filter(Boolean)
      },
      qx = Qm(55115);
    const zx = "#e5c07b",
      Lx = "#e06c75",
      Cx = "#56b6c2",
      Rx = "#ffffff",
      Hx = "#abb2bf",
      mQ = "#7d8799",
      xQ = "#61afef",
      QQ = "#98c379",
      aQ = "#d19a66",
      XQ = "#c678dd",
      OQ = "#21252b",
      nQ = "#2c313a",
      gQ = "#282c34",
      YQ = "#353a42",
      vQ = "#3E4451",
      cQ = "#528bff",
      KQ = gm.g.theme({
        "&": {
          color: Hx,
          backgroundColor: gQ
        },
        ".cm-content": {
          caretColor: cQ
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: cQ
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: vQ
        },
        ".cm-panels": {
          backgroundColor: OQ,
          color: Hx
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
          backgroundColor: gQ,
          color: mQ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: nQ
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: YQ
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: YQ,
          borderBottomColor: YQ
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: nQ,
            color: Hx
          }
        }
      }, {
        dark: !0
      }),
      yQ = Ym.d.define([{
        tag: qx.k.keyword,
        color: XQ
      }, {
        tag: [qx.k.name, qx.k.deleted, qx.k.character, qx.k.propertyName, qx.k.macroName],
        color: Lx
      }, {
        tag: [qx.k.function(qx.k.variableName), qx.k.labelName],
        color: xQ
      }, {
        tag: [qx.k.color, qx.k.constant(qx.k.name), qx.k.standard(qx.k.name)],
        color: aQ
      }, {
        tag: [qx.k.definition(qx.k.name), qx.k.separator],
        color: Hx
      }, {
        tag: [qx.k.typeName, qx.k.className, qx.k.number, qx.k.changed, qx.k.annotation, qx.k.modifier, qx.k.self, qx.k.namespace],
        color: zx
      }, {
        tag: [qx.k.operator, qx.k.operatorKeyword, qx.k.url, qx.k.escape, qx.k.regexp, qx.k.link, qx.k.special(qx.k.string)],
        color: Cx
      }, {
        tag: [qx.k.meta, qx.k.comment],
        color: mQ
      }, {
        tag: qx.k.strong,
        fontWeight: "bold"
      }, {
        tag: qx.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: qx.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: qx.k.link,
        color: mQ,
        textDecoration: "underline"
      }, {
        tag: qx.k.heading,
        fontWeight: "bold",
        color: Lx
      }, {
        tag: [qx.k.atom, qx.k.bool, qx.k.special(qx.k.variableName)],
        color: aQ
      }, {
        tag: [qx.k.processingInstruction, qx.k.string, qx.k.inserted],
        color: QQ
      }, {
        tag: qx.k.invalid,
        color: Rx
      }]),
      eQ = [KQ, (0, Ym.cb)(yQ)];
    var FQ = gm.g.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class bQ {
      constructor(mm, xm) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = xm, this.timeoutMS = xm, this.callbacks.push(mm)
      }
      Py() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var mm = this.callbacks.slice();
          this.callbacks.length = 0, mm.forEach((mm => {
            try {
              mm()
            } catch (xm) {
              console.error("TimeoutLatch callback error:", xm)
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
    class VQ {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(mm) {
        this.latches.add(mm), this.start()
      }
      remove(mm) {
        this.latches.delete(mm), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((mm => {
            mm.Py(), mm.isDone && this.remove(mm)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var DQ = null,
      uQ = nm.e.define(),
      PQ = [];

    function tQ(mm) {
      var {
        value: xm,
        selection: Qm,
        onChange: am,
        onStatistics: Xm,
        onCreateEditor: Ym,
        onUpdate: cm,
        extensions: Km = PQ,
        autoFocus: ym,
        theme: em = "light",
        height: Fm = null,
        minHeight: bm = null,
        maxHeight: Vm = null,
        width: Dm = null,
        minWidth: um = null,
        maxWidth: Pm = null,
        placeholder: tm = "",
        editable: Jm = !0,
        readOnly: Am = !1,
        indentWithTab: Zm = !0,
        basicSetup: km = !0,
        root: om,
        initialState: Sm
      } = mm, [Tm, rm] = (0, Om.useState)(), [dm, sm] = (0, Om.useState)(), [Gm, fm] = (0, Om.useState)(), hm = (0, Om.useState)((() => ({
        current: null
      })))[0], Um = (0, Om.useState)((() => ({
        current: null
      })))[0], Nm = gm.g.theme({
        "&": {
          height: Fm,
          minHeight: bm,
          maxHeight: Vm,
          width: Dm,
          minWidth: um,
          maxWidth: Pm
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), wm = gm.g.updateListener.of((mm => {
        if (mm.docChanged && "function" === typeof am && !mm.transactions.some((mm => mm.annotation(uQ)))) {
          hm.current ? hm.current.reset() : (hm.current = new bQ((() => {
            if (Um.current) {
              var mm = Um.current;
              Um.current = null, mm()
            }
            hm.current = null
          }), 200), ("undefined" === typeof window ? new VQ : (DQ || (DQ = new VQ), DQ)).add(hm.current));
          var xm = mm.state.doc.toString();
          am(xm, mm)
        }
        Xm && Xm((mm => ({
          line: mm.state.doc.lineAt(mm.state.selection.main.from),
          lineCount: mm.state.doc.lines,
          lineBreak: mm.state.lineBreak,
          length: mm.state.doc.length,
          readOnly: mm.state.readOnly,
          tabSize: mm.state.tabSize,
          selection: mm.state.selection,
          selectionAsSingle: mm.state.selection.asSingle().main,
          iy: mm.state.selection.iy,
          selectionCode: mm.state.sliceDoc(mm.state.selection.main.from, mm.state.selection.main.to),
          selections: mm.state.selection.iy.map((xm => mm.state.sliceDoc(xm.from, xm.to))),
          selectedText: mm.state.selection.iy.some((mm => !mm.empty))
        }))(mm))
      })), Im = function(mm) {
        void 0 === mm && (mm = {});
        var {
          indentWithTab: xm = !0,
          editable: Qm = !0,
          readOnly: am = !1,
          theme: Xm = "light",
          placeholder: Om = "",
          basicSetup: Ym = !0
        } = mm, cm = [];
        switch (xm && cm.unshift(gm.R.of([lx])), Ym && ("boolean" === typeof Ym ? cm.unshift(jx()) : cm.unshift(jx(Ym))), Om && cm.unshift((0, gm.W)(Om)), Xm) {
          case "light":
            cm.push(FQ);
            break;
          case "dark":
            cm.push(eQ);
            break;
          case "none":
            break;
          default:
            cm.push(Xm)
        }
        return !1 === Qm && cm.push(gm.g.editable.of(!1)), am && cm.push(nm.o.readOnly.of(!0)), [...cm]
      }({
        theme: em,
        editable: Jm,
        readOnly: Am,
        placeholder: tm,
        indentWithTab: Zm,
        basicSetup: km
      }), Em = [wm, Nm, ...Im];
      return cm && "function" === typeof cm && Em.push(gm.g.updateListener.of(cm)), Em = Em.concat(Km), (0, Om.useLayoutEffect)((() => {
        if (Tm && !Gm) {
          var mm = {
              doc: xm,
              selection: Qm,
              extensions: Em
            },
            am = Sm ? nm.o.fromJSON(Sm.json, mm, Sm.fields) : nm.o.create(mm);
          if (fm(am), !dm) {
            var Xm = new gm.g({
              state: am,
              parent: Tm,
              root: om
            });
            sm(Xm), Ym && Ym(Xm, am)
          }
        }
        return () => {
          dm && (fm(void 0), sm(void 0))
        }
      }), [Tm, Gm]), (0, Om.useEffect)((() => {
        mm.container && rm(mm.container)
      }), [mm.container]), (0, Om.useEffect)((() => () => {
        dm && (dm.destroy(), sm(void 0)), hm.current && (hm.current.cancel(), hm.current = null)
      }), [dm]), (0, Om.useEffect)((() => {
        ym && dm && dm.focus()
      }), [ym, dm]), (0, Om.useEffect)((() => {
        dm && dm.dispatch({
          effects: nm.J.reconfigure.of(Em)
        })
      }), [em, Km, Fm, bm, Vm, Dm, um, Pm, tm, Jm, Am, Zm, km, am, cm]), (0, Om.useEffect)((() => {
        if (void 0 !== xm) {
          var mm = dm ? dm.state.doc.toString() : "";
          if (dm && xm !== mm) {
            var Qm = () => {
              dm && xm !== dm.state.doc.toString() && dm.dispatch({
                changes: {
                  from: 0,
                  to: dm.state.doc.toString().length,
                  insert: xm || ""
                },
                annotations: [uQ.of(!0)]
              })
            };
            hm.current && !hm.current.isDone ? Um.current = Qm : Qm()
          }
        }
      }), [xm, dm]), {
        state: Gm,
        setState: fm,
        view: dm,
        setView: sm,
        container: Tm,
        setContainer: rm
      }
    }
    var JQ = Qm(1375),
      AQ = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      ZQ = (0, Om.forwardRef)(((mm, xm) => {
        var {
          className: Qm,
          value: nm = "",
          selection: gm,
          extensions: Ym = [],
          onChange: cm,
          onStatistics: Km,
          onCreateEditor: ym,
          onUpdate: em,
          autoFocus: Fm,
          theme: bm = "light",
          height: Vm,
          minHeight: Dm,
          maxHeight: um,
          width: Pm,
          minWidth: tm,
          maxWidth: Jm,
          basicSetup: Am,
          placeholder: Zm,
          indentWithTab: km,
          editable: om,
          readOnly: Sm,
          root: Tm,
          initialState: rm
        } = mm, dm = (0, Xm.c)(mm, AQ), sm = (0, Om.useRef)(null), {
          state: Gm,
          view: fm,
          container: hm,
          setContainer: Um
        } = tQ({
          root: Tm,
          value: nm,
          autoFocus: Fm,
          theme: bm,
          height: Vm,
          minHeight: Dm,
          maxHeight: um,
          width: Pm,
          minWidth: tm,
          maxWidth: Jm,
          basicSetup: Am,
          placeholder: Zm,
          indentWithTab: km,
          editable: om,
          readOnly: Sm,
          selection: gm,
          onChange: cm,
          onStatistics: Km,
          onCreateEditor: ym,
          onUpdate: em,
          extensions: Ym,
          initialState: rm
        });
        (0, Om.useImperativeHandle)(xm, (() => ({
          editor: sm.current,
          state: Gm,
          view: fm
        })), [sm, hm, Gm, fm]);
        var Nm = (0, Om.useCallback)((mm => {
          sm.current = mm, Um(mm)
        }), [Um]);
        if ("string" !== typeof nm) throw new Error("value must be typeof string but got " + typeof nm);
        var wm = "string" === typeof bm ? "cm-theme-" + bm : "cm-theme";
        return (0, JQ.jsx)("div", (0, am.b)({
          ref: Nm,
          className: wm + (Qm ? " " + Qm : "")
        }, dm))
      }));
    ZQ.displayName = "CodeMirror";
    const kQ = ZQ
  },
  55096: (mm, xm, Qm) => {
    function am() {
      var mm = arguments[0];
      "string" == typeof mm && (mm = document.createElement(mm));
      var xm = 1,
        Qm = arguments[1];
      if (Qm && "object" == typeof Qm && null == Qm.nodeType && !Array.isArray(Qm)) {
        for (var am in Qm)
          if (Object.prototype.hasOwnProperty.call(Qm, am)) {
            var Om = Qm[am];
            "string" == typeof Om ? mm.setAttribute(am, Om) : null != Om && (mm[am] = Om)
          } xm++
      }
      for (; xm < arguments.length; xm++) Xm(mm, arguments[xm]);
      return mm
    }

    function Xm(mm, xm) {
      if ("string" == typeof xm) mm.appendChild(document.createTextNode(xm));
      else if (null == xm);
      else if (null != xm.nodeType) mm.appendChild(xm);
      else {
        if (!Array.isArray(xm)) throw new RangeError("Unsupported child node: " + xm);
        for (var Qm = 0; Qm < xm.length; Qm++) Xm(mm, xm[Qm])
      }
    }
    Qm.d(xm, {
      b: () => am
    })
  },
  55093: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm
    });
    const am = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Xm = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Om = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class nm {
      constructor(mm, xm) {
        this.rules = [];
        let {
          finish: Qm
        } = xm || {};

        function am(mm) {
          return /^@/.test(mm) ? [mm] : mm.split(/,\s*/)
        }

        function Xm(mm, xm, Om, nm) {
          let gm = [],
            Ym = /^@(\w+)\b/.exec(mm[0]),
            cm = Ym && "keyframes" == Ym[1];
          if (Ym && null == xm) return Om.push(mm[0] + ";");
          for (let Qm in xm) {
            let nm = xm[Qm];
            if (/&/.test(Qm)) Xm(Qm.split(/,\s*/).map((xm => mm.map((mm => xm.replace(/&/, mm))))).reduce(((mm, xm) => mm.concat(xm))), nm, Om);
            else if (nm && "object" == typeof nm) {
              if (!Ym) throw new RangeError("The value of a property (" + Qm + ") should be a primitive value.");
              Xm(am(Qm), nm, gm, cm)
            } else null != nm && gm.push(Qm.replace(/_.*/, "").replace(/[A-Z]/g, (mm => "-" + mm.toLowerCase())) + ": " + nm + ";")
          }(gm.length || cm) && Om.push((!Qm || Ym || nm ? mm : mm.map(Qm)).join(", ") + " {" + gm.join(" ") + "}")
        }
        for (let Om in mm) Xm(am(Om), mm[Om], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let mm = Om[am] || 1;
        return Om[am] = mm + 1, "\u037c" + mm.toString(36)
      }
      static mount(mm, xm, Qm) {
        let am = mm[Xm],
          Om = Qm && Qm.nonce;
        am ? Om && am.setNonce(Om) : am = new Ym(mm, Om), am.mount(Array.isArray(xm) ? xm : [xm], mm)
      }
    }
    let gm = new Map;
    class Ym {
      constructor(mm, xm) {
        let Qm = mm.ownerDocument || mm,
          am = Qm.defaultView;
        if (!mm.head && mm.adoptedStyleSheets && am.CSSStyleSheet) {
          let xm = gm.get(Qm);
          if (xm) return mm[Xm] = xm;
          this.sheet = new am.CSSStyleSheet, gm.set(Qm, this)
        } else this.styleTag = Qm.createElement("style"), xm && this.styleTag.setAttribute("nonce", xm);
        this.modules = [], mm[Xm] = this
      }
      mount(mm, xm) {
        let Qm = this.sheet,
          am = 0,
          Xm = 0;
        for (let Om = 0; Om < mm.length; Om++) {
          let xm = mm[Om],
            nm = this.modules.indexOf(xm);
          if (nm < Xm && nm > -1 && (this.modules.splice(nm, 1), Xm--, nm = -1), -1 == nm) {
            if (this.modules.splice(Xm++, 0, xm), Qm)
              for (let mm = 0; mm < xm.rules.length; mm++) Qm.insertRule(xm.rules[mm], am++)
          } else {
            for (; Xm < nm;) am += this.modules[Xm++].rules.length;
            am += xm.rules.length, Xm++
          }
        }
        if (Qm) xm.adoptedStyleSheets.indexOf(this.sheet) < 0 && (xm.adoptedStyleSheets = [this.sheet, ...xm.adoptedStyleSheets]);
        else {
          let mm = "";
          for (let xm = 0; xm < this.modules.length; xm++) mm += this.modules[xm].getRules() + "\n";
          this.styleTag.textContent = mm;
          let Qm = xm.head || xm;
          this.styleTag.parentNode != Qm && Qm.insertBefore(this.styleTag, Qm.firstChild)
        }
      }
      setNonce(mm) {
        this.styleTag && this.styleTag.getAttribute("nonce") != mm && this.styleTag.setAttribute("nonce", mm)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);