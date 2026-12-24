export const id = 359;
export const ids = [359];
export const modules = {
  54742: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => fu,
      e: () => gu,
      h: () => su,
      l: () => Gi,
      o: () => Nu,
      q: () => Ii,
      s: () => Zu
    });
    var ei = Ui(54751),
      Ri = Ui(54755),
      Wi = Ui(54776);
    class mi {
      constructor(ii, ui, Ui, ei) {
        this.state = ii, this.pos = ui, this.explicit = Ui, this.view = ei, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ii) {
        let ui = (0, Wi.lb)(this.state).resolveInner(this.pos, -1);
        for (; ui && ii.indexOf(ui.name) < 0;) ui = ui.parent;
        return ui ? {
          from: ui.from,
          to: this.pos,
          text: this.state.sliceDoc(ui.from, this.pos),
          type: ui.type
        } : null
      }
      matchBefore(ii) {
        let ui = this.state.doc.lineAt(this.pos),
          Ui = Math.max(ui.from, this.pos - 250),
          ei = ui.text.slice(Ui - ui.from, this.pos - ui.from),
          Ri = ei.search(Pi(ii, !1));
        return Ri < 0 ? null : {
          from: Ui + Ri,
          to: this.pos,
          text: ei.slice(Ri)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ii, ui, Ui) {
        "abort" == ii && this.abortListeners && (this.abortListeners.push(ui), Ui && Ui.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function li(ii) {
      let ui = Object.keys(ii).join(""),
        Ui = /\w/.test(ui);
      return Ui && (ui = ui.replace(/\w/g, "")), `[${Ui?"\\w":""}${ui.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Gi(ii) {
      let ui = ii.map((ii => "string" == typeof ii ? {
          label: ii
        } : ii)),
        [Ui, ei] = ui.every((ii => /^\w+$/.test(ii.label))) ? [/\w*$/, /\w+$/] : function(ii) {
          let ui = Object.create(null),
            Ui = Object.create(null);
          for (let {
              label: Ri
            }
            of ii) {
            ui[Ri[0]] = !0;
            for (let ii = 1; ii < Ri.length; ii++) Ui[Ri[ii]] = !0
          }
          let ei = li(ui) + li(Ui) + "*$";
          return [new RegExp("^" + ei), new RegExp(ei)]
        }(ui);
      return ii => {
        let Ri = ii.matchBefore(ei);
        return Ri || ii.explicit ? {
          from: Ri ? Ri.from : ii.pos,
          options: ui,
          validFor: Ui
        } : null
      }
    }

    function Ii(ii, ui) {
      return Ui => {
        for (let ui = (0, Wi.lb)(Ui.state).resolveInner(Ui.pos, -1); ui; ui = ui.parent) {
          if (ii.indexOf(ui.name) > -1) return null;
          if (ui.type.isTop) break
        }
        return ui(Ui)
      }
    }
    class vi {
      constructor(ii, ui, Ui, ei) {
        this.completion = ii, this.source = ui, this.match = Ui, this.score = ei
      }
    }

    function Si(ii) {
      return ii.selection.main.from
    }

    function Pi(ii, ui) {
      var Ui;
      let {
        source: ei
      } = ii, Ri = ui && "^" != ei[0], Wi = "$" != ei[ei.length - 1];
      return Ri || Wi ? new RegExp(`${Ri?"^":""}(?:${ei})${Wi?"$":""}`, null !== (Ui = ii.flags) && void 0 !== Ui ? Ui : ii.ignoreCase ? "i" : "") : ii
    }
    const Di = ei.c.define();

    function Zi(ii, ui, Ui, Ri) {
      let {
        main: Wi
      } = ii.selection, mi = Ui - Wi.from, li = Ri - Wi.from;
      return {
        ...ii.changeByRange((Gi => {
          if (Gi != Wi && Ui != Ri && ii.sliceDoc(Gi.from + mi, Gi.from + li) != ii.sliceDoc(Ui, Ri)) return {
            range: Gi
          };
          let Ii = ii.toText(ui);
          return {
            changes: {
              from: Gi.from + mi,
              to: Ri == Wi.from ? Gi.to : Gi.from + li,
              insert: Ii
            },
            range: ei.k.cursor(Gi.from + mi + Ii.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Xi = new WeakMap;

    function Qi(ii) {
      if (!Array.isArray(ii)) return ii;
      let ui = Xi.get(ii);
      return ui || Xi.set(ii, ui = Gi(ii)), ui
    }
    const zi = ei.D.define(),
      Yi = ei.D.define();
    class di {
      constructor(ii) {
        this.pattern = ii, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let ui = 0; ui < ii.length;) {
          let Ui = (0, ei.P)(ii, ui),
            Ri = (0, ei.T)(Ui);
          this.chars.push(Ui);
          let Wi = ii.slice(ui, ui + Ri),
            mi = Wi.toUpperCase();
          this.folded.push((0, ei.P)(mi == Wi ? Wi.toLowerCase() : mi, 0)), ui += Ri
        }
        this.astral = ii.length != this.chars.length
      }
      ret(ii, ui) {
        return this.score = ii, this.matched = ui, this
      }
      match(ii) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ii.length < this.pattern.length) return null;
        let {
          chars: ui,
          folded: Ui,
          any: Ri,
          precise: Wi,
          byWord: mi
        } = this;
        if (1 == ui.length) {
          let Ri = (0, ei.P)(ii, 0),
            Wi = (0, ei.T)(Ri),
            mi = Wi == ii.length ? 0 : -100;
          if (Ri == ui[0]);
          else {
            if (Ri != Ui[0]) return null;
            mi += -200
          }
          return this.ret(mi, [0, Wi])
        }
        let li = ii.indexOf(this.pattern);
        if (0 == li) return this.ret(ii.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Gi = ui.length,
          Ii = 0;
        if (li < 0) {
          for (let Wi = 0, mi = Math.min(ii.length, 200); Wi < mi && Ii < Gi;) {
            let mi = (0, ei.P)(ii, Wi);
            mi != ui[Ii] && mi != Ui[Ii] || (Ri[Ii++] = Wi), Wi += (0, ei.T)(mi)
          }
          if (Ii < Gi) return null
        }
        let vi = 0,
          Si = 0,
          Pi = !1,
          Di = 0,
          Zi = -1,
          Xi = -1,
          Qi = /[a-z]/.test(ii),
          zi = !0;
        for (let Yi = 0, di = Math.min(ii.length, 200), si = 0; Yi < di && Si < Gi;) {
          let Ri = (0, ei.P)(ii, Yi);
          li < 0 && (vi < Gi && Ri == ui[vi] && (Wi[vi++] = Yi), Di < Gi && (Ri == ui[Di] || Ri == Ui[Di] ? (0 == Di && (Zi = Yi), Xi = Yi + 1, Di++) : Di = 0));
          let Ii, di = Ri < 255 ? Ri >= 48 && Ri <= 57 || Ri >= 97 && Ri <= 122 ? 2 : Ri >= 65 && Ri <= 90 ? 1 : 0 : (Ii = (0, ei.eb)(Ri)) != Ii.toLowerCase() ? 1 : Ii != Ii.toUpperCase() ? 2 : 0;
          (!Yi || 1 == di && Qi || 0 == si && 0 != di) && (ui[Si] == Ri || Ui[Si] == Ri && (Pi = !0) ? mi[Si++] = Yi : mi.length && (zi = !1)), si = di, Yi += (0, ei.T)(Ri)
        }
        return Si == Gi && 0 == mi[0] && zi ? this.result((Pi ? -200 : 0) - 100, mi, ii) : Di == Gi && 0 == Zi ? this.ret(-200 - ii.length + (Xi == ii.length ? 0 : -100), [0, Xi]) : li > -1 ? this.ret(-700 - ii.length, [li, li + this.pattern.length]) : Di == Gi ? this.ret(-900 - ii.length, [Zi, Xi]) : Si == Gi ? this.result((Pi ? -200 : 0) - 100 - 700 + (zi ? 0 : -1100), mi, ii) : 2 == ui.length ? null : this.result((Ri[0] ? -700 : 0) - 200 - 1100, Ri, ii)
      }
      result(ii, ui, Ui) {
        let Ri = [],
          Wi = 0;
        for (let mi of ui) {
          let ii = mi + (this.astral ? (0, ei.T)((0, ei.P)(Ui, mi)) : 1);
          Wi && Ri[Wi - 1] == mi ? Ri[Wi - 1] = ii : (Ri[Wi++] = mi, Ri[Wi++] = ii)
        }
        return this.ret(ii - Ui.length, Ri)
      }
    }
    class si {
      constructor(ii) {
        this.pattern = ii, this.matched = [], this.score = 0, this.folded = ii.toLowerCase()
      }
      match(ii) {
        if (ii.length < this.pattern.length) return null;
        let ui = ii.slice(0, this.pattern.length),
          Ui = ui == this.pattern ? 0 : ui.toLowerCase() == this.folded ? -200 : null;
        return null == Ui ? null : (this.matched = [0, ui.length], this.score = Ui + (ii.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Oi = ei.q.define({
      combine: ii => (0, ei.X)(ii, {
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
        positionInfo: Ti,
        filterStrict: !1,
        compareCompletions: (ii, ui) => (ii.sortText || ii.label).localeCompare(ui.sortText || ui.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ii, ui) => ii && ui,
        closeOnBlur: (ii, ui) => ii && ui,
        icons: (ii, ui) => ii && ui,
        tooltipClass: (ii, ui) => Ui => ti(ii(Ui), ui(Ui)),
        optionClass: (ii, ui) => Ui => ti(ii(Ui), ui(Ui)),
        addToOptions: (ii, ui) => ii.concat(ui),
        filterStrict: (ii, ui) => ii || ui
      })
    });

    function ti(ii, ui) {
      return ii ? ui ? ii + " " + ui : ii : ui
    }

    function Ti(ii, ui, Ui, ei, Wi, mi) {
      let li, Gi, Ii = ii.textDirection == Ri.f.RTL,
        vi = Ii,
        Si = !1,
        Pi = "top",
        Di = ui.left - Wi.left,
        Zi = Wi.right - ui.right,
        Xi = ei.right - ei.left,
        Qi = ei.bottom - ei.top;
      if (vi && Di < Math.min(Xi, Zi) ? vi = !1 : !vi && Zi < Math.min(Xi, Di) && (vi = !0), Xi <= (vi ? Di : Zi)) li = Math.max(Wi.top, Math.min(Ui.top, Wi.bottom - Qi)) - ui.top, Gi = Math.min(400, vi ? Di : Zi);
      else {
        Si = !0, Gi = Math.min(400, (Ii ? ui.right : Wi.right - ui.left) - 30);
        let ii = Wi.bottom - ui.bottom;
        ii >= Qi || ii > ui.top ? li = Ui.bottom - ui.top : (Pi = "bottom", li = ui.bottom - Ui.top)
      }
      return {
        style: `${Pi}: ${li/((ui.bottom-ui.top)/mi.offsetHeight)}px; max-width: ${Gi/((ui.right-ui.left)/mi.offsetWidth)}px`,
        class: "cm-completionInfo-" + (Si ? Ii ? "left-narrow" : "right-narrow" : vi ? "left" : "right")
      }
    }
    const qi = ei.D.define();

    function gi(ii, ui, Ui) {
      if (ii <= Ui) return {
        from: 0,
        to: ii
      };
      if (ui < 0 && (ui = 0), ui <= ii >> 1) {
        let ii = Math.floor(ui / Ui);
        return {
          from: ii * Ui,
          to: (ii + 1) * Ui
        }
      }
      let ei = Math.floor((ii - ui) / Ui);
      return {
        from: ii - (ei + 1) * Ui,
        to: ii - ei * Ui
      }
    }
    class ri {
      constructor(ii, ui, Ui) {
        this.view = ii, this.stateField = ui, this.applyCompletion = Ui, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ii => this.placeInfo(ii),
          key: this
        }, this.space = null, this.currentClass = "";
        let ei = ii.state.field(ui),
          {
            options: Ri,
            selected: Wi
          } = ei.open,
          mi = ii.state.facet(Oi);
        this.optionContent = function(ii) {
          let ui = ii.addToOptions.slice();
          return ii.icons && ui.push({
            render(ii) {
              let ui = document.createElement("div");
              return ui.classList.add("cm-completionIcon"), ii.type && ui.classList.add(...ii.type.split(/\s+/g).map((ii => "cm-completionIcon-" + ii))), ui.setAttribute("aria-hidden", "true"), ui
            },
            position: 20
          }), ui.push({
            render(ii, ui, Ui, ei) {
              let Ri = document.createElement("span");
              Ri.className = "cm-completionLabel";
              let Wi = ii.displayLabel || ii.label,
                mi = 0;
              for (let li = 0; li < ei.length;) {
                let ii = ei[li++],
                  ui = ei[li++];
                ii > mi && Ri.appendChild(document.createTextNode(Wi.slice(mi, ii)));
                let Ui = Ri.appendChild(document.createElement("span"));
                Ui.appendChild(document.createTextNode(Wi.slice(ii, ui))), Ui.className = "cm-completionMatchedText", mi = ui
              }
              return mi < Wi.length && Ri.appendChild(document.createTextNode(Wi.slice(mi))), Ri
            },
            position: 50
          }, {
            render(ii) {
              if (!ii.detail) return null;
              let ui = document.createElement("span");
              return ui.className = "cm-completionDetail", ui.textContent = ii.detail, ui
            },
            position: 80
          }), ui.sort(((ii, ui) => ii.position - ui.position)).map((ii => ii.render))
        }(mi), this.optionClass = mi.optionClass, this.tooltipClass = mi.tooltipClass, this.range = gi(Ri.length, Wi, mi.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ii.state), this.dom.addEventListener("mousedown", (Ui => {
          let {
            options: ei
          } = ii.state.field(ui).open;
          for (let ui, Ri = Ui.target; Ri && Ri != this.dom; Ri = Ri.parentNode)
            if ("LI" == Ri.nodeName && (ui = /-(\d+)$/.exec(Ri.id)) && +ui[1] < ei.length) return this.applyCompletion(ii, ei[+ui[1]]), void Ui.preventDefault();
          if (Ui.target == this.list) {
            let ui = this.list.classList.contains("cm-completionListIncompleteTop") && Ui.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Ui.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != ui && (ii.dispatch({
              effects: qi.of(ui)
            }), Ui.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (ui => {
          let Ui = ii.state.field(this.stateField, !1);
          Ui && Ui.tooltip && ii.state.facet(Oi).closeOnBlur && ui.relatedTarget != ii.contentDOM && ii.dispatch({
            effects: Yi.of(null)
          })
        })), this.showOptions(Ri, ei.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ii, ui) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ii, ui, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ii) {
        var ui;
        let Ui = ii.state.field(this.stateField),
          ei = ii.startState.field(this.stateField);
        if (this.updateTooltipClass(ii.state), Ui != ei) {
          let {
            options: Ri,
            selected: Wi,
            disabled: mi
          } = Ui.open;
          ei.open && ei.open.options == Ri || (this.range = gi(Ri.length, Wi, ii.state.facet(Oi).maxRenderedOptions), this.showOptions(Ri, Ui.id)), this.updateSel(), mi != (null === (ui = ei.open) || void 0 === ui ? void 0 : ui.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!mi)
        }
      }
      updateTooltipClass(ii) {
        let ui = this.tooltipClass(ii);
        if (ui != this.currentClass) {
          for (let ii of this.currentClass.split(" ")) ii && this.dom.classList.remove(ii);
          for (let ii of ui.split(" ")) ii && this.dom.classList.add(ii);
          this.currentClass = ui
        }
      }
      positioned(ii) {
        this.space = ii, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ii = this.view.state.field(this.stateField),
          ui = ii.open;
        (ui.selected > -1 && ui.selected < this.range.from || ui.selected >= this.range.to) && (this.range = gi(ui.options.length, ui.selected, this.view.state.facet(Oi).maxRenderedOptions), this.showOptions(ui.options, ii.id));
        let Ui = this.updateSelectedOption(ui.selected);
        if (Ui) {
          this.destroyInfo();
          let {
            completion: ei
          } = ui.options[ui.selected], {
            info: Wi
          } = ei;
          if (!Wi) return;
          let mi = "string" === typeof Wi ? document.createTextNode(Wi) : Wi(ei);
          if (!mi) return;
          "then" in mi ? mi.then((ui => {
            ui && this.view.state.field(this.stateField, !1) == ii && this.addInfoPane(ui, ei)
          })).catch((ii => (0, Ri.R)(this.view.state, ii, "completion info"))) : (this.addInfoPane(mi, ei), Ui.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ii, ui) {
        this.destroyInfo();
        let Ui = this.info = document.createElement("div");
        if (Ui.className = "cm-tooltip cm-completionInfo", Ui.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ii.nodeType) Ui.appendChild(ii), this.infoDestroy = null;
        else {
          let {
            dom: ui,
            destroy: ei
          } = ii;
          Ui.appendChild(ui), this.infoDestroy = ei || null
        }
        this.dom.appendChild(Ui), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ii) {
        let ui = null;
        for (let Ui = this.list.firstChild, ei = this.range.from; Ui; Ui = Ui.nextSibling, ei++) "LI" == Ui.nodeName && Ui.id ? ei == ii ? Ui.hasAttribute("aria-selected") || (Ui.setAttribute("aria-selected", "true"), ui = Ui) : Ui.hasAttribute("aria-selected") && (Ui.removeAttribute("aria-selected"), Ui.removeAttribute("aria-describedby")) : ei--;
        return ui && function(ii, ui) {
          let Ui = ii.getBoundingClientRect(),
            ei = ui.getBoundingClientRect(),
            Ri = Ui.height / ii.offsetHeight;
          ei.top < Ui.top ? ii.scrollTop -= (Ui.top - ei.top) / Ri : ei.bottom > Ui.bottom && (ii.scrollTop += (ei.bottom - Ui.bottom) / Ri)
        }(this.list, ui), ui
      }
      measureInfo() {
        let ii = this.dom.querySelector("[aria-selected]");
        if (!ii || !this.info) return null;
        let ui = this.dom.getBoundingClientRect(),
          Ui = this.info.getBoundingClientRect(),
          ei = ii.getBoundingClientRect(),
          Ri = this.space;
        if (!Ri) {
          let ii = this.dom.ownerDocument.documentElement;
          Ri = {
            left: 0,
            top: 0,
            right: ii.clientWidth,
            bottom: ii.clientHeight
          }
        }
        return ei.top > Math.min(Ri.bottom, ui.bottom) - 10 || ei.bottom < Math.max(Ri.top, ui.top) + 10 ? null : this.view.state.facet(Oi).positionInfo(this.view, ui, ei, Ui, Ri, this.dom)
      }
      placeInfo(ii) {
        this.info && (ii ? (ii.style && (this.info.style.cssText = ii.style), this.info.className = "cm-tooltip cm-completionInfo " + (ii.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ii, ui, Ui) {
        const ei = document.createElement("ul");
        ei.id = ui, ei.setAttribute("role", "listbox"), ei.setAttribute("aria-expanded", "true"), ei.setAttribute("aria-label", this.view.state.phrase("Completions")), ei.addEventListener("mousedown", (ii => {
          ii.target == ei && ii.preventDefault()
        }));
        let Ri = null;
        for (let Wi = Ui.from; Wi < Ui.to; Wi++) {
          let {
            completion: mi,
            match: li
          } = ii[Wi], {
            section: Gi
          } = mi;
          if (Gi) {
            let ii = "string" == typeof Gi ? Gi : Gi.name;
            if (ii != Ri && (Wi > Ui.from || 0 == Ui.from))
              if (Ri = ii, "string" != typeof Gi && Gi.header) ei.appendChild(Gi.header(Gi));
              else {
                ei.appendChild(document.createElement("completion-section")).textContent = ii
              }
          }
          const Ii = ei.appendChild(document.createElement("li"));
          Ii.id = ui + "-" + Wi, Ii.setAttribute("role", "option");
          let vi = this.optionClass(mi);
          vi && (Ii.className = vi);
          for (let ii of this.optionContent) {
            let ui = ii(mi, this.view.state, this.view, li);
            ui && Ii.appendChild(ui)
          }
        }
        return Ui.from && ei.classList.add("cm-completionListIncompleteTop"), Ui.to < ii.length && ei.classList.add("cm-completionListIncompleteBottom"), ei
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function ki(ii, ui) {
      return Ui => new ri(Ui, ii, ui)
    }

    function ji(ii) {
      return 100 * (ii.boost || 0) + (ii.apply ? 10 : 0) + (ii.info ? 5 : 0) + (ii.type ? 1 : 0)
    }
    class ni {
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        this.options = ii, this.attrs = ui, this.tooltip = Ui, this.timestamp = ei, this.selected = Ri, this.disabled = Wi
      }
      setSelected(ii, ui) {
        return ii == this.selected || ii >= this.options.length ? this : new ni(this.options, fi(ui, ii), this.tooltip, this.timestamp, ii, this.disabled)
      }
      static build(ii, ui, Ui, ei, Ri, Wi) {
        if (ei && !Wi && ii.some((ii => ii.isPending))) return ei.setDisabled();
        let mi = function(ii, ui) {
          let Ui = [],
            ei = null,
            Ri = null,
            Wi = ii => {
              Ui.push(ii);
              let {
                section: ui
              } = ii.completion;
              if (ui) {
                ei || (ei = []);
                let ii = "string" == typeof ui ? ui : ui.name;
                ei.some((ui => ui.name == ii)) || ei.push("string" == typeof ui ? {
                  name: ii
                } : ui)
              }
            },
            mi = ui.facet(Oi);
          for (let Si of ii)
            if (Si.hasResult()) {
              let ii = Si.result.getMatch;
              if (!1 === Si.result.filter)
                for (let ui of Si.result.options) Wi(new vi(ui, Si.source, ii ? ii(ui) : [], 1e9 - Ui.length));
              else {
                let Ui, ei = ui.sliceDoc(Si.from, Si.to),
                  li = mi.filterStrict ? new si(ei) : new di(ei);
                for (let ui of Si.result.options)
                  if (Ui = li.match(ui.label)) {
                    let ei = ui.displayLabel ? ii ? ii(ui, Ui.matched) : [] : Ui.matched,
                      mi = Ui.score + (ui.boost || 0);
                    if (Wi(new vi(ui, Si.source, ei, mi)), "object" == typeof ui.section && "dynamic" === ui.section.rank) {
                      let {
                        name: ii
                      } = ui.section;
                      Ri || (Ri = Object.create(null)), Ri[ii] = Math.max(mi, Ri[ii] || -1e9)
                    }
                  }
              }
            } if (ei) {
            let ii = Object.create(null),
              ui = 0,
              Wi = (ii, ui) => ("dynamic" === ii.rank && "dynamic" === ui.rank ? Ri[ui.name] - Ri[ii.name] : 0) || ("number" == typeof ii.rank ? ii.rank : 1e9) - ("number" == typeof ui.rank ? ui.rank : 1e9) || (ii.name < ui.name ? -1 : 1);
            for (let Ui of ei.sort(Wi)) ui -= 1e5, ii[Ui.name] = ui;
            for (let ei of Ui) {
              let {
                section: ui
              } = ei.completion;
              ui && (ei.score += ii["string" == typeof ui ? ui : ui.name])
            }
          }
          let li = [],
            Gi = null,
            Ii = mi.compareCompletions;
          for (let vi of Ui.sort(((ii, ui) => ui.score - ii.score || Ii(ii.completion, ui.completion)))) {
            let ii = vi.completion;
            !Gi || Gi.label != ii.label || Gi.detail != ii.detail || null != Gi.type && null != ii.type && Gi.type != ii.type || Gi.apply != ii.apply || Gi.boost != ii.boost ? li.push(vi) : ji(vi.completion) > ji(Gi) && (li[li.length - 1] = vi), Gi = vi.completion
          }
          return li
        }(ii, ui);
        if (!mi.length) return ei && ii.some((ii => ii.isPending)) ? ei.setDisabled() : null;
        let li = ui.facet(Oi).selectOnOpen ? 0 : -1;
        if (ei && ei.selected != li && -1 != ei.selected) {
          let ii = ei.options[ei.selected].completion;
          for (let ui = 0; ui < mi.length; ui++)
            if (mi[ui].completion == ii) {
              li = ui;
              break
            }
        }
        return new ni(mi, fi(Ui, li), {
          pos: ii.reduce(((ii, ui) => ui.hasResult() ? Math.min(ii, ui.from) : ii), 1e8),
          create: ai,
          above: Ri.aboveCursor
        }, ei ? ei.timestamp : Date.now(), li, !1)
      }
      map(ii) {
        return new ni(this.options, this.attrs, {
          ...this.tooltip,
          pos: ii.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new ni(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Vi {
      constructor(ii, ui, Ui) {
        this.active = ii, this.id = ui, this.open = Ui
      }
      static start() {
        return new Vi(Ni, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ii) {
        let {
          state: ui
        } = ii, Ui = ui.facet(Oi), ei = (Ui.override || ui.languageDataAt("autocomplete", Si(ui)).map(Qi)).map((ui => (this.active.find((ii => ii.source == ui)) || new Ki(ui, this.active.some((ii => 0 != ii.state)) ? 1 : 0)).update(ii, Ui)));
        ei.length == this.active.length && ei.every(((ii, ui) => ii == this.active[ui])) && (ei = this.active);
        let Ri = this.open,
          Wi = ii.effects.some((ii => ii.is(oi)));
        Ri && ii.docChanged && (Ri = Ri.map(ii.changes)), ii.selection || ei.some((ui => ui.hasResult() && ii.changes.touchesRange(ui.from, ui.to))) || ! function(ii, ui) {
          if (ii == ui) return !0;
          for (let Ui = 0, ei = 0;;) {
            for (; Ui < ii.length && !ii[Ui].hasResult();) Ui++;
            for (; ei < ui.length && !ui[ei].hasResult();) ei++;
            let Ri = Ui == ii.length,
              Wi = ei == ui.length;
            if (Ri || Wi) return Ri == Wi;
            if (ii[Ui++].result != ui[ei++].result) return !1
          }
        }(ei, this.active) || Wi ? Ri = ni.build(ei, ui, this.id, Ri, Ui, Wi) : Ri && Ri.disabled && !ei.some((ii => ii.isPending)) && (Ri = null), !Ri && ei.every((ii => !ii.isPending)) && ei.some((ii => ii.hasResult())) && (ei = ei.map((ii => ii.hasResult() ? new Ki(ii.source, 0) : ii)));
        for (let mi of ii.effects) mi.is(qi) && (Ri = Ri && Ri.setSelected(mi.value, this.id));
        return ei == this.active && Ri == this.open ? this : new Vi(ei, this.id, Ri)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Hi : Ei
      }
    }
    const Hi = {
        "aria-autocomplete": "list"
      },
      Ei = {};

    function fi(ii, ui) {
      let Ui = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ii
      };
      return ui > -1 && (Ui["aria-activedescendant"] = ii + "-" + ui), Ui
    }
    const Ni = [];

    function yi(ii, ui) {
      if (ii.isUserEvent("input.complete")) {
        let Ui = ii.annotation(Di);
        if (Ui && ui.activateOnCompletion(Ui)) return 12
      }
      let Ui = ii.isUserEvent("input.type");
      return Ui && ui.activateOnTyping ? 5 : Ui ? 1 : ii.isUserEvent("delete.backward") ? 2 : ii.selection ? 8 : ii.docChanged ? 16 : 0
    }
    class Ki {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ii, this.state = ui, this.explicit = Ui
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ii, ui) {
        let Ui = yi(ii, ui),
          ei = this;
        (8 & Ui || 16 & Ui && this.touches(ii)) && (ei = new Ki(ei.source, 0)), 4 & Ui && 0 == ei.state && (ei = new Ki(this.source, 1)), ei = ei.updateFor(ii, Ui);
        for (let Ri of ii.effects)
          if (Ri.is(zi)) ei = new Ki(ei.source, 1, Ri.value);
          else if (Ri.is(Yi)) ei = new Ki(ei.source, 0);
        else if (Ri.is(oi))
          for (let ii of Ri.value) ii.source == ei.source && (ei = ii);
        return ei
      }
      updateFor(ii, ui) {
        return this.map(ii.changes)
      }
      map(ii) {
        return this
      }
      touches(ii) {
        return ii.changes.touchesRange(Si(ii.state))
      }
    }
    class ci extends Ki {
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        super(ii, 3, ui), this.limit = Ui, this.result = ei, this.from = Ri, this.to = Wi
      }
      hasResult() {
        return !0
      }
      updateFor(ii, ui) {
        var Ui;
        if (!(3 & ui)) return this.map(ii.changes);
        let ei = this.result;
        ei.map && !ii.changes.empty && (ei = ei.map(ei, ii.changes));
        let Ri = ii.changes.mapPos(this.from),
          Wi = ii.changes.mapPos(this.to, 1),
          li = Si(ii.state);
        if (li > Wi || !ei || 2 & ui && (Si(ii.startState) == this.from || li < this.limit)) return new Ki(this.source, 4 & ui ? 1 : 0);
        let Gi = ii.changes.mapPos(this.limit);
        return function(ii, ui, Ui, ei) {
          if (!ii) return !1;
          let Ri = ui.sliceDoc(Ui, ei);
          return "function" == typeof ii ? ii(Ri, Ui, ei, ui) : Pi(ii, !0).test(Ri)
        }(ei.validFor, ii.state, Ri, Wi) ? new ci(this.source, this.explicit, Gi, ei, Ri, Wi) : ei.update && (ei = ei.update(ei, Ri, Wi, new mi(ii.state, li, !1))) ? new ci(this.source, this.explicit, Gi, ei, ei.from, null !== (Ui = ei.to) && void 0 !== Ui ? Ui : Si(ii.state)) : new Ki(this.source, 1, this.explicit)
      }
      map(ii) {
        if (ii.empty) return this;
        return (this.result.map ? this.result.map(this.result, ii) : this.result) ? new ci(this.source, this.explicit, ii.mapPos(this.limit), this.result, ii.mapPos(this.from), ii.mapPos(this.to, 1)) : new Ki(this.source, 0)
      }
      touches(ii) {
        return ii.changes.touchesRange(this.from, this.to)
      }
    }
    const oi = ei.D.define({
        map: (ii, ui) => ii.map((ii => ii.map(ui)))
      }),
      Fi = ei.G.define({
        create: () => Vi.start(),
        update: (ii, ui) => ii.update(ui),
        provide: ii => [Ri.gb.from(ii, (ii => ii.tooltip)), Ri.i.contentAttributes.from(ii, (ii => ii.attrs))]
      });

    function xi(ii, ui) {
      const Ui = ui.completion.apply || ui.completion.label;
      let ei = ii.state.field(Fi).active.find((ii => ii.source == ui.source));
      return ei instanceof ci && ("string" == typeof Ui ? ii.dispatch({
        ...Zi(ii.state, Ui, ei.from, ei.to),
        annotations: Di.of(ui.completion)
      }) : Ui(ii, ui.completion, ei.from, ei.to), !0)
    }
    const ai = ki(Fi, xi);

    function Ai(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Ui => {
        let ei = Ui.state.field(Fi, !1);
        if (!ei || !ei.open || ei.open.disabled || Date.now() - ei.open.timestamp < Ui.state.facet(Oi).interactionDelay) return !1;
        let Wi, mi = 1;
        "page" == ui && (Wi = (0, Ri.z)(Ui, ei.open.tooltip)) && (mi = Math.max(2, Math.floor(Wi.dom.offsetHeight / Wi.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: li
        } = ei.open.options, Gi = ei.open.selected > -1 ? ei.open.selected + mi * (ii ? 1 : -1) : ii ? 0 : li - 1;
        return Gi < 0 ? Gi = "page" == ui ? 0 : li - 1 : Gi >= li && (Gi = "page" == ui ? li - 1 : 0), Ui.dispatch({
          effects: qi.of(Gi)
        }), !0
      }
    }
    const Mi = ii => !!ii.state.field(Fi, !1) && (ii.dispatch({
      effects: zi.of(!0)
    }), !0);
    class bi {
      constructor(ii, ui) {
        this.active = ii, this.context = ui, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Ji = Ri.m.fromClass(class {
        constructor(ii) {
          this.view = ii, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let ui of ii.state.field(Fi).active) ui.isPending && this.startQuery(ui)
        }
        update(ii) {
          let ui = ii.state.field(Fi),
            Ui = ii.state.facet(Oi);
          if (!ii.selectionSet && !ii.docChanged && ii.startState.field(Fi) == ui) return;
          let ei = ii.transactions.some((ii => {
            let ui = yi(ii, Ui);
            return 8 & ui || (ii.selection || ii.docChanged) && !(3 & ui)
          }));
          for (let li = 0; li < this.running.length; li++) {
            let ui = this.running[li];
            if (ei || ui.context.abortOnDocChange && ii.docChanged || ui.updates.length + ii.transactions.length > 50 && Date.now() - ui.time > 1e3) {
              for (let ii of ui.context.abortListeners) try {
                ii()
              } catch (mi) {
                (0, Ri.R)(this.view.state, mi)
              }
              ui.context.abortListeners = null, this.running.splice(li--, 1)
            } else ui.updates.push(...ii.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ii.transactions.some((ii => ii.effects.some((ii => ii.is(zi))))) && (this.pendingStart = !0);
          let Wi = this.pendingStart ? 50 : Ui.activateOnTypingDelay;
          if (this.debounceUpdate = ui.active.some((ii => ii.isPending && !this.running.some((ui => ui.active.source == ii.source)))) ? setTimeout((() => this.startUpdate()), Wi) : -1, 0 != this.composing)
            for (let Ri of ii.transactions) Ri.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Ri.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ii
          } = this.view, ui = ii.field(Fi);
          for (let Ui of ui.active) Ui.isPending && !this.running.some((ii => ii.active.source == Ui.source)) && this.startQuery(Ui);
          this.running.length && ui.open && ui.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Oi).updateSyncTime))
        }
        startQuery(ii) {
          let {
            state: ui
          } = this.view, Ui = Si(ui), ei = new mi(ui, Ui, ii.explicit, this.view), Wi = new bi(ii, ei);
          this.running.push(Wi), Promise.resolve(ii.source(ei)).then((ii => {
            Wi.context.aborted || (Wi.done = ii || null, this.scheduleAccept())
          }), (ii => {
            this.view.dispatch({
              effects: Yi.of(null)
            }), (0, Ri.R)(this.view.state, ii)
          }))
        }
        scheduleAccept() {
          this.running.every((ii => void 0 !== ii.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Oi).updateSyncTime))
        }
        accept() {
          var ii;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let ui = [],
            Ui = this.view.state.facet(Oi),
            ei = this.view.state.field(Fi);
          for (let Ri = 0; Ri < this.running.length; Ri++) {
            let Wi = this.running[Ri];
            if (void 0 === Wi.done) continue;
            if (this.running.splice(Ri--, 1), Wi.done) {
              let ei = Si(Wi.updates.length ? Wi.updates[0].startState : this.view.state),
                Ri = Math.min(ei, Wi.done.from + (Wi.active.explicit ? 0 : 1)),
                mi = new ci(Wi.active.source, Wi.active.explicit, Ri, Wi.done, Wi.done.from, null !== (ii = Wi.done.to) && void 0 !== ii ? ii : ei);
              for (let ii of Wi.updates) mi = mi.update(ii, Ui);
              if (mi.hasResult()) {
                ui.push(mi);
                continue
              }
            }
            let mi = ei.active.find((ii => ii.source == Wi.active.source));
            if (mi && mi.isPending)
              if (null == Wi.done) {
                let ii = new Ki(Wi.active.source, 0);
                for (let ui of Wi.updates) ii = ii.update(ui, Ui);
                ii.isPending || ui.push(ii)
              } else this.startQuery(mi)
          }(ui.length || ei.open && ei.open.disabled) && this.view.dispatch({
            effects: oi.of(ui)
          })
        }
      }, {
        eventHandlers: {
          blur(ii) {
            let ui = this.view.state.field(Fi, !1);
            if (ui && ui.tooltip && this.view.state.facet(Oi).closeOnBlur) {
              let Ui = ui.open && (0, Ri.z)(this.view, ui.open.tooltip);
              Ui && Ui.dom.contains(ii.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: Yi.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: zi.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      wi = "object" == typeof navigator && /Win/.test(navigator.platform),
      Bi = ei.s.highest(Ri.i.domEventHandlers({
        keydown(ii, ui) {
          let Ui = ui.state.field(Fi, !1);
          if (!Ui || !Ui.open || Ui.open.disabled || Ui.open.selected < 0 || ii.key.length > 1 || ii.ctrlKey && (!wi || !ii.altKey) || ii.metaKey) return !1;
          let ei = Ui.open.options[Ui.open.selected],
            Ri = Ui.active.find((ii => ii.source == ei.source)),
            Wi = ei.completion.commitCharacters || Ri.result.commitCharacters;
          return Wi && Wi.indexOf(ii.key) > -1 && xi(ui, ei), !1
        }
      })),
      Li = Ri.i.baseTheme({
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
    class Ci {
      constructor(ii, ui, Ui, ei) {
        this.field = ii, this.line = ui, this.from = Ui, this.to = ei
      }
    }
    class iu {
      constructor(ii, ui, Ui) {
        this.field = ii, this.from = ui, this.to = Ui
      }
      map(ii) {
        let ui = ii.mapPos(this.from, -1, ei.r.TrackDel),
          Ui = ii.mapPos(this.to, 1, ei.r.TrackDel);
        return null == ui || null == Ui ? null : new iu(this.field, ui, Ui)
      }
    }
    class uu {
      constructor(ii, ui) {
        this.lines = ii, this.fieldPositions = ui
      }
      instantiate(ii, ui) {
        let Ui = [],
          ei = [ui],
          Ri = ii.doc.lineAt(ui),
          mi = /^\s*/.exec(Ri.text)[0];
        for (let Gi of this.lines) {
          if (Ui.length) {
            let Ui = mi,
              Ri = /^\t*/.exec(Gi)[0].length;
            for (let ui = 0; ui < Ri; ui++) Ui += ii.facet(Wi.V);
            ei.push(ui + Ui.length - Ri), Gi = Ui + Gi.slice(Ri)
          }
          Ui.push(Gi), ui += Gi.length + 1
        }
        let li = this.fieldPositions.map((ii => new iu(ii.field, ei[ii.line] + ii.from, ei[ii.line] + ii.to)));
        return {
          text: Ui,
          IP: li
        }
      }
      static parse(ii) {
        let ui, Ui = [],
          ei = [],
          Ri = [];
        for (let Wi of ii.split(/\r\n?|\n/)) {
          for (; ui = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Wi);) {
            let ii = ui[1] ? +ui[1] : null,
              mi = ui[2] || ui[3] || "",
              li = -1,
              Gi = mi.replace(/\\[{}]/g, (ii => ii[1]));
            for (let ui = 0; ui < Ui.length; ui++)(null != ii ? Ui[ui].seq == ii : Gi && Ui[ui].name == Gi) && (li = ui);
            if (li < 0) {
              let ui = 0;
              for (; ui < Ui.length && (null == ii || null != Ui[ui].seq && Ui[ui].seq < ii);) ui++;
              Ui.splice(ui, 0, {
                seq: ii,
                name: Gi
              }), li = ui;
              for (let ii of Ri) ii.field >= li && ii.field++
            }
            for (let Ui of Ri)
              if (Ui.line == ei.length && Ui.from > ui.index) {
                let ii = ui[2] ? 3 + (ui[1] || "").length : 2;
                Ui.from -= ii, Ui.to -= ii
              } Ri.push(new Ci(li, ei.length, ui.index, ui.index + Gi.length)), Wi = Wi.slice(0, ui.index) + mi + Wi.slice(ui.index + ui[0].length)
          }
          Wi = Wi.replace(/\\([{}])/g, ((ii, ui, Ui) => {
            for (let Wi of Ri) Wi.line == ei.length && Wi.from > Ui && (Wi.from--, Wi.to--);
            return ui
          })), ei.push(Wi)
        }
        return new uu(ei, Ri)
      }
    }
    let Uu = Ri.b.widget({
        widget: new class extends Ri.n {
          toDOM() {
            let ii = document.createElement("span");
            return ii.className = "cm-snippetFieldPosition", ii
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      eu = Ri.b.mark({
        class: "cm-snippetField"
      });
    class Ru {
      constructor(ii, ui) {
        this.IP = ii, this.active = ui, this.deco = Ri.b.set(ii.map((ii => (ii.from == ii.to ? Uu : eu).range(ii.from, ii.to))), !0)
      }
      map(ii) {
        let ui = [];
        for (let Ui of this.IP) {
          let ei = Ui.map(ii);
          if (!ei) return null;
          ui.push(ei)
        }
        return new Ru(ui, this.active)
      }
      selectionInsideField(ii) {
        return ii.IP.every((ii => this.IP.some((ui => ui.field == this.active && ui.from <= ii.from && ui.to >= ii.to))))
      }
    }
    const Wu = ei.D.define({
        map: (ii, ui) => ii && ii.map(ui)
      }),
      mu = ei.D.define(),
      lu = ei.G.define({
        create: () => null,
        update(ii, ui) {
          for (let Ui of ui.effects) {
            if (Ui.is(Wu)) return Ui.value;
            if (Ui.is(mu) && ii) return new Ru(ii.IP, Ui.value)
          }
          return ii && ui.docChanged && (ii = ii.map(ui.changes)), ii && ui.selection && !ii.selectionInsideField(ui.selection) && (ii = null), ii
        },
        provide: ii => Ri.i.lu.from(ii, (ii => ii ? ii.deco : Ri.b.none))
      });

    function Gu(ii, ui) {
      return ei.k.create(ii.filter((ii => ii.field == ui)).map((ii => ei.k.range(ii.from, ii.to))))
    }

    function Iu(ii) {
      let ui = uu.parse(ii);
      return (ii, Ui, Ri, Wi) => {
        let {
          text: mi,
          IP: li
        } = ui.instantiate(ii.state, Ri), {
          main: Gi
        } = ii.state.selection, Ii = {
          changes: {
            from: Ri,
            to: Wi == Gi.from ? Gi.to : Wi,
            insert: ei.J.of(mi)
          },
          scrollIntoView: !0,
          annotations: Ui ? [Di.of(Ui), ei.M.userEvent.of("input.complete")] : void 0
        };
        if (li.length && (Ii.selection = Gu(li, 0)), li.some((ii => ii.field > 0))) {
          let ui = new Ru(li, 0),
            Ui = Ii.effects = [Wu.of(ui)];
          void 0 === ii.state.field(lu, !1) && Ui.push(ei.D.appendConfig.of([lu, Du, Xu, Li]))
        }
        ii.dispatch(ii.state.update(Ii))
      }
    }

    function vu(ii) {
      return ui => {
        let {
          state: Ui,
          dispatch: ei
        } = ui, Ri = Ui.field(lu, !1);
        if (!Ri || ii < 0 && 0 == Ri.active) return !1;
        let Wi = Ri.active + ii,
          mi = ii > 0 && !Ri.IP.some((ui => ui.field == Wi + ii));
        return ei(Ui.update({
          selection: Gu(Ri.IP, Wi),
          effects: Wu.of(mi ? null : new Ru(Ri.IP, Wi)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Su = [{
        key: "Tab",
        run: vu(1),
        shift: vu(-1)
      }, {
        key: "Escape",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii;
          return !!ui.field(lu, !1) && (Ui(ui.update({
            effects: Wu.of(null)
          })), !0)
        }
      }],
      Pu = ei.q.define({
        combine: ii => ii.length ? ii[0] : Su
      }),
      Du = ei.s.highest(Ri.M.compute([Pu], (ii => ii.facet(Pu))));

    function Zu(ii, ui) {
      return {
        ...ui,
        apply: Iu(ii)
      }
    }
    const Xu = Ri.i.domEventHandlers({
      mousedown(ii, ui) {
        let Ui, ei = ui.state.field(lu, !1);
        if (!ei || null == (Ui = ui.posAtCoords({
            x: ii.clientX,
            y: ii.clientY
          }))) return !1;
        let Ri = ei.IP.find((ii => ii.from <= Ui && ii.to >= Ui));
        return !(!Ri || Ri.field == ei.active) && (ui.dispatch({
          selection: Gu(ei.IP, Ri.field),
          effects: Wu.of(ei.IP.some((ii => ii.field > Ri.field)) ? new Ru(ei.IP, Ri.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Qu = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      zu = ei.D.define({
        map(ii, ui) {
          let Ui = ui.mapPos(ii, -1, ei.r.TrackAfter);
          return null == Ui ? void 0 : Ui
        }
      }),
      Yu = new class extends ei.z {};
    Yu.startSide = 1, Yu.endSide = -1;
    const du = ei.G.define({
      create: () => ei.y.empty,
      update(ii, ui) {
        if (ii = ii.map(ui.changes), ui.selection) {
          let Ui = ui.state.doc.lineAt(ui.selection.main.head);
          ii = ii.update({
            filter: ii => ii >= Ui.from && ii <= Ui.to
          })
        }
        for (let Ui of ui.effects) Ui.is(zu) && (ii = ii.update({
          add: [Yu.range(Ui.value, Ui.value + 1)]
        }));
        return ii
      }
    });

    function su() {
      return [hu, du]
    }
    const Ou = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function tu(ii) {
      for (let ui = 0; ui < 16; ui += 2)
        if (Ou.charCodeAt(ui) == ii) return Ou.charAt(ui + 1);
      return (0, ei.eb)(ii < 128 ? ii : ii + 1)
    }

    function Tu(ii, ui) {
      return ii.languageDataAt("closeBrackets", ui)[0] || Qu
    }
    const qu = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      hu = Ri.i.inputHandler.of(((ii, ui, Ui, Ri) => {
        if ((qu ? ii.composing : ii.compositionStarted) || ii.state.readOnly) return !1;
        let Wi = ii.state.selection.main;
        if (Ri.length > 2 || 2 == Ri.length && 1 == (0, ei.T)((0, ei.P)(Ri, 0)) || ui != Wi.from || Ui != Wi.to) return !1;
        let mi = function(ii, ui) {
          let Ui = Tu(ii, ii.selection.main.head),
            Ri = Ui.brackets || Qu.brackets;
          for (let Wi of Ri) {
            let mi = tu((0, ei.P)(Wi, 0));
            if (ui == Wi) return mi == Wi ? Vu(ii, Wi, Ri.indexOf(Wi + Wi + Wi) > -1, Ui) : ju(ii, Wi, mi, Ui.before || Qu.before);
            if (ui == mi && ru(ii, ii.selection.main.from)) return nu(ii, Wi, mi)
          }
          return null
        }(ii.state, Ri);
        return !!mi && (ii.dispatch(mi), !0)
      })),
      gu = [{
        key: "Backspace",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii;
          if (ui.readOnly) return !1;
          let Ri = Tu(ui, ui.selection.main.head).brackets || Qu.brackets,
            Wi = null,
            mi = ui.changeByRange((ii => {
              if (ii.empty) {
                let Ui = function(ii, ui) {
                  let Ui = ii.sliceString(ui - 2, ui);
                  return (0, ei.T)((0, ei.P)(Ui, 0)) == Ui.length ? Ui : Ui.slice(1)
                }(ui.doc, ii.head);
                for (let Wi of Ri)
                  if (Wi == Ui && ku(ui.doc, ii.head) == tu((0, ei.P)(Wi, 0))) return {
                    changes: {
                      from: ii.head - Wi.length,
                      to: ii.head + Wi.length
                    },
                    range: ei.k.cursor(ii.head - Wi.length)
                  }
              }
              return {
                range: Wi = ii
              }
            }));
          return Wi || Ui(ui.update(mi, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Wi
        }
      }];

    function ru(ii, ui) {
      let Ui = !1;
      return ii.field(du).between(0, ii.doc.length, (ii => {
        ii == ui && (Ui = !0)
      })), Ui
    }

    function ku(ii, ui) {
      let Ui = ii.sliceString(ui, ui + 2);
      return Ui.slice(0, (0, ei.T)((0, ei.P)(Ui, 0)))
    }

    function ju(ii, ui, Ui, Ri) {
      let Wi = null,
        mi = ii.changeByRange((mi => {
          if (!mi.empty) return {
            changes: [{
              insert: ui,
              from: mi.from
            }, {
              insert: Ui,
              from: mi.to
            }],
            effects: zu.of(mi.to + ui.length),
            range: ei.k.range(mi.anchor + ui.length, mi.head + ui.length)
          };
          let li = ku(ii.doc, mi.head);
          return !li || /\s/.test(li) || Ri.indexOf(li) > -1 ? {
            changes: {
              insert: ui + Ui,
              from: mi.head
            },
            effects: zu.of(mi.head + ui.length),
            range: ei.k.cursor(mi.head + ui.length)
          } : {
            range: Wi = mi
          }
        }));
      return Wi ? null : ii.update(mi, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function nu(ii, ui, Ui) {
      let Ri = null,
        Wi = ii.changeByRange((ui => ui.empty && ku(ii.doc, ui.head) == Ui ? {
          changes: {
            from: ui.head,
            to: ui.head + Ui.length,
            insert: Ui
          },
          range: ei.k.cursor(ui.head + Ui.length)
        } : Ri = {
          range: ui
        }));
      return Ri ? null : ii.update(Wi, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Vu(ii, ui, Ui, Ri) {
      let mi = Ri.stringPrefixes || Qu.stringPrefixes,
        li = null,
        Gi = ii.changeByRange((Ri => {
          if (!Ri.empty) return {
            changes: [{
              insert: ui,
              from: Ri.from
            }, {
              insert: ui,
              from: Ri.to
            }],
            effects: zu.of(Ri.to + ui.length),
            range: ei.k.range(Ri.anchor + ui.length, Ri.head + ui.length)
          };
          let Gi, Ii = Ri.head,
            vi = ku(ii.doc, Ii);
          if (vi == ui) {
            if (Hu(ii, Ii)) return {
              changes: {
                insert: ui + ui,
                from: Ii
              },
              effects: zu.of(Ii + ui.length),
              range: ei.k.cursor(Ii + ui.length)
            };
            if (ru(ii, Ii)) {
              let Ri = Ui && ii.sliceDoc(Ii, Ii + 3 * ui.length) == ui + ui + ui ? ui + ui + ui : ui;
              return {
                changes: {
                  from: Ii,
                  to: Ii + Ri.length,
                  insert: Ri
                },
                range: ei.k.cursor(Ii + Ri.length)
              }
            }
          } else {
            if (Ui && ii.sliceDoc(Ii - 2 * ui.length, Ii) == ui + ui && (Gi = Eu(ii, Ii - 2 * ui.length, mi)) > -1 && Hu(ii, Gi)) return {
              changes: {
                insert: ui + ui + ui + ui,
                from: Ii
              },
              effects: zu.of(Ii + ui.length),
              range: ei.k.cursor(Ii + ui.length)
            };
            if (ii.charCategorizer(Ii)(vi) != ei.h.Word && Eu(ii, Ii, mi) > -1 && ! function(ii, ui, Ui, ei) {
                let Ri = (0, Wi.lb)(ii).resolveInner(ui, -1),
                  mi = ei.reduce(((ii, ui) => Math.max(ii, ui.length)), 0);
                for (let Wi = 0; Wi < 5; Wi++) {
                  let Wi = ii.sliceDoc(Ri.from, Math.min(Ri.to, Ri.from + Ui.length + mi)),
                    li = Wi.indexOf(Ui);
                  if (!li || li > -1 && ei.indexOf(Wi.slice(0, li)) > -1) {
                    let ui = Ri.firstChild;
                    for (; ui && ui.from == Ri.from && ui.to - ui.from > Ui.length + li;) {
                      if (ii.sliceDoc(ui.to - Ui.length, ui.to) == Ui) return !1;
                      ui = ui.firstChild
                    }
                    return !0
                  }
                  let Gi = Ri.to == ui && Ri.parent;
                  if (!Gi) break;
                  Ri = Gi
                }
                return !1
              }(ii, Ii, ui, mi)) return {
              changes: {
                insert: ui + ui,
                from: Ii
              },
              effects: zu.of(Ii + ui.length),
              range: ei.k.cursor(Ii + ui.length)
            }
          }
          return {
            range: li = Ri
          }
        }));
      return li ? null : ii.update(Gi, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Hu(ii, ui) {
      let Ui = (0, Wi.lb)(ii).resolveInner(ui + 1);
      return Ui.parent && Ui.from == ui
    }

    function Eu(ii, ui, Ui) {
      let Ri = ii.charCategorizer(ui);
      if (Ri(ii.sliceDoc(ui - 1, ui)) != ei.h.Word) return ui;
      for (let Wi of Ui) {
        let Ui = ui - Wi.length;
        if (ii.sliceDoc(Ui, ui) == Wi && Ri(ii.sliceDoc(Ui - 1, Ui)) != ei.h.Word) return Ui
      }
      return -1
    }

    function fu() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Bi, Fi, Oi.of(ii), Ji, yu, Li]
    }
    const Nu = [{
        key: "Ctrl-Space",
        run: Mi
      }, {
        mac: "Alt-`",
        run: Mi
      }, {
        mac: "Alt-i",
        run: Mi
      }, {
        key: "Escape",
        run: ii => {
          let ui = ii.state.field(Fi, !1);
          return !(!ui || !ui.active.some((ii => 0 != ii.state))) && (ii.dispatch({
            effects: Yi.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: Ai(!0)
      }, {
        key: "ArrowUp",
        run: Ai(!1)
      }, {
        key: "PageDown",
        run: Ai(!0, "page")
      }, {
        key: "PageUp",
        run: Ai(!1, "page")
      }, {
        key: "Enter",
        run: ii => {
          let ui = ii.state.field(Fi, !1);
          return !(ii.state.readOnly || !ui || !ui.open || ui.open.selected < 0 || ui.open.disabled || Date.now() - ui.open.timestamp < ii.state.facet(Oi).interactionDelay) && xi(ii, ui.open.options[ui.open.selected])
        }
      }],
      yu = ei.s.highest(Ri.M.computeN([Oi], (ii => ii.facet(Oi).defaultKeymap ? [Nu] : [])))
  },
  54895: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ii,
      g: () => Pi,
      i: () => vi,
      k: () => Si
    });
    var ei = Ui(54751);
    class Ri {
      constructor(ii, ui, Ui, ei) {
        this.origin = ii, this.changes = ui, this.effects = Ui, this.clientID = ei
      }
    }
    class Wi {
      constructor(ii, ui) {
        this.version = ii, this.unconfirmed = ui
      }
    }
    const mi = ei.q.define({
        combine(ii) {
          let ui = (0, ei.X)(ii, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ii => ii
          });
          return null == ui.clientID && (ui.clientID = ii.length && ii[0].generatedID || ""), ui
        }
      }),
      li = ei.c.define(),
      Gi = ei.G.define({
        create: ii => new Wi(ii.facet(mi).startVersion, []),
        update(ii, ui) {
          let Ui = ui.annotation(li);
          if (Ui) return Ui;
          let {
            sharedEffects: ei,
            clientID: Gi
          } = ui.startState.facet(mi), Ii = ei(ui);
          return Ii.length || !ui.changes.empty ? new Wi(ii.version, ii.unconfirmed.concat(new Ri(ui, ui.changes, Ii, Gi))) : ii
        }
      });

    function Ii() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Gi, mi.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ii))]
    }

    function vi(ii, ui) {
      let {
        version: Ui,
        unconfirmed: Ii
      } = ii.field(Gi), {
        clientID: vi
      } = ii.facet(mi);
      Ui += ui.length;
      let Si = [],
        Pi = null,
        Di = 0;
      for (let Ri of ui) {
        let ii = Di < Ii.length ? Ii[Di] : null;
        ii && ii.clientID == Ri.clientID ? (Pi && (Pi = Pi.map(ii.changes, !0)), Si = ei.D.mapEffects(Si, Ri.changes), Di++) : (Si = ei.D.mapEffects(Si, Ri.changes), Ri.effects && (Si = Si.concat(Ri.effects)), Pi = Pi ? Pi.compose(Ri.changes) : Ri.changes)
      }
      if (Di && (Ii = Ii.slice(Di)), Ii.length && (Pi && (Ii = Ii.map((ii => {
          let ui = ii.changes.map(Pi);
          return Pi = Pi.map(ii.changes, !0), new Ri(ii.origin, ui, ei.D.mapEffects(ii.effects, Pi), vi)
        }))), Si.length)) {
        let ii = Ii.reduce(((ii, ui) => ii.compose(ui.changes)), ei.ChangeSet.empty(Ii[0].changes.length));
        Si = ei.D.mapEffects(Si, ii)
      }
      return Pi ? ii.update({
        changes: Pi,
        effects: Si,
        annotations: [ei.M.addToHistory.of(!1), ei.M.remote.of(!0), li.of(new Wi(Ui, Ii))],
        filter: !1
      }) : ii.update({
        annotations: [li.of(new Wi(Ui, Ii))]
      })
    }

    function Si(ii) {
      return ii.field(Gi).unconfirmed
    }

    function Pi(ii) {
      return ii.field(Gi).version
    }
  },
  54787: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => zu
    });
    var ei = Ui(54781);
    class Ri {
      constructor(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
        let Ii = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          vi = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ii, this.stack = ui, this.state = Ui, this.reducePos = ei, this.pos = Ri, this.score = Wi, this.buffer = mi, this.bufferBase = li, this.curContext = Gi, this.lookAhead = Ii, this.parent = vi
      }
      toString() {
        return `[${this.stack.filter(((ii,ui)=>ui%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ei = ii.parser.context;
        return new Ri(ii, [], ui, Ui, Ui, 0, [], 0, ei ? new Wi(ei, ei.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ii, ui) {
        this.stack.push(this.state, ui, this.bufferBase + this.buffer.length), this.state = ii
      }
      reduce(ii) {
        var ui;
        let Ui = ii >> 19,
          ei = 65535 & ii,
          {
            parser: Ri
          } = this.p,
          Wi = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          mi = Ri.dynamicPrecedence(ei);
        if (mi && (this.score += mi), 0 == Ui) return this.pushState(Ri.getGoto(this.state, ei, !0), this.reducePos), ei < Ri.minRepeatTerm && this.storeNode(ei, this.reducePos, this.reducePos, Wi ? 8 : 4, !0), void this.reduceContext(ei, this.reducePos);
        let li = this.stack.length - 3 * (Ui - 1) - (262144 & ii ? 6 : 0),
          Gi = li ? this.stack[li - 2] : this.p.IP[0].from,
          Ii = this.reducePos - Gi;
        Ii >= 2e3 && !(null === (ui = this.p.parser.nodeSet.types[ei]) || void 0 === ui ? void 0 : ui.isAnonymous) && (Gi == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Ii) : this.p.lastBigReductionSize < Ii && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Gi, this.p.lastBigReductionSize = Ii));
        let vi = li ? this.stack[li - 1] : 0,
          Si = this.bufferBase + this.buffer.length - vi;
        if (ei < Ri.minRepeatTerm || 131072 & ii) {
          let ii = Ri.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(ei, Gi, ii, Si + 4, !0)
        }
        if (262144 & ii) this.state = this.stack[li];
        else {
          let ii = this.stack[li - 3];
          this.state = Ri.getGoto(ii, ei, !0)
        }
        for (; this.stack.length > li;) this.stack.pop();
        this.reduceContext(ei, Gi)
      }
      storeNode(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ii && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ii = this,
            ei = this.buffer.length;
          if (0 == ei && ii.parent && (ei = ii.bufferBase - ii.parent.bufferBase, ii = ii.parent), ei > 0 && 0 == ii.buffer[ei - 4] && ii.buffer[ei - 1] > -1) {
            if (ui == Ui) return;
            if (ii.buffer[ei - 2] >= ui) return void(ii.buffer[ei - 2] = Ui)
          }
        }
        if (Ri && this.pos != Ui) {
          let Ri = this.buffer.length;
          if (Ri > 0 && (0 != this.buffer[Ri - 4] || this.buffer[Ri - 1] < 0)) {
            let ii = !1;
            for (let ui = Ri; ui > 0 && this.buffer[ui - 2] > Ui; ui -= 4)
              if (this.buffer[ui - 1] >= 0) {
                ii = !0;
                break
              } if (ii)
              for (; Ri > 0 && this.buffer[Ri - 2] > Ui;) this.buffer[Ri] = this.buffer[Ri - 4], this.buffer[Ri + 1] = this.buffer[Ri - 3], this.buffer[Ri + 2] = this.buffer[Ri - 2], this.buffer[Ri + 3] = this.buffer[Ri - 1], Ri -= 4, ei > 4 && (ei -= 4)
          }
          this.buffer[Ri] = ii, this.buffer[Ri + 1] = ui, this.buffer[Ri + 2] = Ui, this.buffer[Ri + 3] = ei
        } else this.buffer.push(ii, ui, Ui, ei)
      }
      shift(ii, ui, Ui, ei) {
        if (131072 & ii) this.pushState(65535 & ii, this.pos);
        else if (0 == (262144 & ii)) {
          let Ri = ii,
            {
              parser: Wi
            } = this.p;
          this.pos = ei;
          let mi = Wi.stateFlag(Ri, 1);
          !mi && (ei > Ui || ui <= Wi.maxNode) && (this.reducePos = ei), this.pushState(Ri, mi ? Ui : Math.min(Ui, this.reducePos)), this.shiftContext(ui, Ui), ui <= Wi.maxNode && this.buffer.push(ui, Ui, ei, 4)
        } else this.pos = ei, this.shiftContext(ui, Ui), ui <= this.p.parser.maxNode && this.buffer.push(ui, Ui, ei, 4)
      }
      apply(ii, ui, Ui, ei) {
        65536 & ii ? this.reduce(ii) : this.shift(ii, ui, Ui, ei)
      }
      useNode(ii, ui) {
        let Ui = this.p.reused.length - 1;
        (Ui < 0 || this.p.reused[Ui] != ii) && (this.p.reused.push(ii), Ui++);
        let ei = this.pos;
        this.reducePos = this.pos = ei + ii.length, this.pushState(ui, ei), this.buffer.push(Ui, ei, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ii, this, this.p.stream.reset(this.pos - ii.length)))
      }
      split() {
        let ii = this,
          ui = ii.buffer.length;
        for (; ui > 0 && ii.buffer[ui - 2] > ii.reducePos;) ui -= 4;
        let Ui = ii.buffer.slice(ui),
          ei = ii.bufferBase + ui;
        for (; ii && ei == ii.bufferBase;) ii = ii.parent;
        return new Ri(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Ui, ei, this.curContext, this.lookAhead, ii)
      }
      recoverByDelete(ii, ui) {
        let Ui = ii <= this.p.parser.maxNode;
        Ui && this.storeNode(ii, this.pos, ui, 4), this.storeNode(0, this.pos, ui, Ui ? 8 : 4), this.pos = this.reducePos = ui, this.score -= 190
      }
      canShift(ii) {
        for (let ui = new mi(this);;) {
          let Ui = this.p.parser.stateSlot(ui.state, 4) || this.p.parser.hasAction(ui.state, ii);
          if (0 == Ui) return !1;
          if (0 == (65536 & Ui)) return !0;
          ui.reduce(Ui)
        }
      }
      recoverByInsert(ii) {
        if (this.stack.length >= 300) return [];
        let ui = this.p.parser.nextStates(this.state);
        if (ui.length > 8 || this.stack.length >= 120) {
          let Ui = [];
          for (let ei, Ri = 0; Ri < ui.length; Ri += 2)(ei = ui[Ri + 1]) != this.state && this.p.parser.hasAction(ei, ii) && Ui.push(ui[Ri], ei);
          if (this.stack.length < 120)
            for (let ii = 0; Ui.length < 8 && ii < ui.length; ii += 2) {
              let ei = ui[ii + 1];
              Ui.some(((ii, ui) => 1 & ui && ii == ei)) || Ui.push(ui[ii], ei)
            }
          ui = Ui
        }
        let Ui = [];
        for (let ei = 0; ei < ui.length && Ui.length < 4; ei += 2) {
          let ii = ui[ei + 1];
          if (ii == this.state) continue;
          let Ri = this.split();
          Ri.pushState(ii, this.pos), Ri.storeNode(0, Ri.pos, Ri.pos, 4, !0), Ri.shiftContext(ui[ei], this.pos), Ri.reducePos = this.pos, Ri.score -= 200, Ui.push(Ri)
        }
        return Ui
      }
      forceReduce() {
        let {
          parser: ii
        } = this.p, ui = ii.stateSlot(this.state, 5);
        if (0 == (65536 & ui)) return !1;
        if (!ii.validAction(this.state, ui)) {
          let Ui = ui >> 19,
            ei = 65535 & ui,
            Ri = this.stack.length - 3 * Ui;
          if (Ri < 0 || ii.getGoto(this.stack[Ri], ei, !1) < 0) {
            let ii = this.findForcedReduction();
            if (null == ii) return !1;
            ui = ii
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(ui), !0
      }
      findForcedReduction() {
        let {
          parser: ii
        } = this.p, ui = [], Ui = (ei, Ri) => {
          if (!ui.includes(ei)) return ui.push(ei), ii.allActions(ei, (ui => {
            if (393216 & ui);
            else if (65536 & ui) {
              let Ui = (ui >> 19) - Ri;
              if (Ui > 1) {
                let ei = 65535 & ui,
                  Ri = this.stack.length - 3 * Ui;
                if (Ri >= 0 && ii.getGoto(this.stack[Ri], ei, !1) >= 0) return Ui << 19 | 65536 | ei
              }
            } else {
              let ii = Ui(ui, Ri + 1);
              if (null != ii) return ii
            }
          }))
        };
        return Ui(this.state, 0)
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
          parser: ii
        } = this.p;
        return 65535 == ii.data[ii.stateSlot(this.state, 1)] && !ii.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(ii) {
        if (this.state != ii.state || this.stack.length != ii.stack.length) return !1;
        for (let ui = 0; ui < this.stack.length; ui += 3)
          if (this.stack[ui] != ii.stack[ui]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ii) {
        return this.p.parser.dialect.flags[ii]
      }
      shiftContext(ii, ui) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ii, this, this.p.stream.reset(ui)))
      }
      reduceContext(ii, ui) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ii, this, this.p.stream.reset(ui)))
      }
      emitContext() {
        let ii = this.buffer.length - 1;
        (ii < 0 || -3 != this.buffer[ii]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let ii = this.buffer.length - 1;
        (ii < 0 || -4 != this.buffer[ii]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(ii) {
        if (ii != this.curContext.context) {
          let ui = new Wi(this.curContext.tracker, ii);
          ui.hash != this.curContext.hash && this.emitContext(), this.curContext = ui
        }
      }
      setLookAhead(ii) {
        return !(ii <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ii, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Wi {
      constructor(ii, ui) {
        this.tracker = ii, this.context = ui, this.hash = ii.strict ? ii.hash(ui) : 0
      }
    }
    class mi {
      constructor(ii) {
        this.start = ii, this.state = ii.state, this.stack = ii.stack, this.base = this.stack.length
      }
      reduce(ii) {
        let ui = 65535 & ii,
          Ui = ii >> 19;
        0 == Ui ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Ui - 1);
        let ei = this.start.p.parser.getGoto(this.stack[this.base - 3], ui, !0);
        this.state = ei
      }
    }
    class li {
      constructor(ii, ui, Ui) {
        this.stack = ii, this.pos = ui, this.index = Ui, this.buffer = ii.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii.bufferBase + ii.buffer.length;
        return new li(ii, ui, ui - ii.bufferBase)
      }
      maybeNext() {
        let ii = this.stack.parent;
        null != ii && (this.index = this.stack.bufferBase - ii.bufferBase, this.stack = ii, this.buffer = ii.buffer)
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
        return new li(this.stack, this.pos, this.index)
      }
    }

    function Gi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ii) return ii;
      let Ui = null;
      for (let ei = 0, Ri = 0; ei < ii.length;) {
        let Wi = 0;
        for (;;) {
          let ui = ii.charCodeAt(ei++),
            Ui = !1;
          if (126 == ui) {
            Wi = 65535;
            break
          }
          ui >= 92 && ui--, ui >= 34 && ui--;
          let Ri = ui - 32;
          if (Ri >= 46 && (Ri -= 46, Ui = !0), Wi += Ri, Ui) break;
          Wi *= 46
        }
        Ui ? Ui[Ri++] = Wi : Ui = new ui(Wi)
      }
      return Ui
    }
    class Ii {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const vi = new Ii;
    class Si {
      constructor(ii, ui) {
        this.input = ii, this.IP = ui, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = vi, this.rangeIndex = 0, this.pos = this.chunkPos = ui[0].from, this.range = ui[0], this.end = ui[ui.length - 1].to, this.readNext()
      }
      resolveOffset(ii, ui) {
        let Ui = this.range,
          ei = this.rangeIndex,
          Ri = this.pos + ii;
        for (; Ri < Ui.from;) {
          if (!ei) return null;
          let ii = this.IP[--ei];
          Ri -= Ui.from - ii.to, Ui = ii
        }
        for (; ui < 0 ? Ri > Ui.to : Ri >= Ui.to;) {
          if (ei == this.IP.length - 1) return null;
          let ii = this.IP[++ei];
          Ri += ii.from - Ui.to, Ui = ii
        }
        return Ri
      }
      clipPos(ii) {
        if (ii >= this.range.from && ii < this.range.to) return ii;
        for (let ui of this.IP)
          if (ui.to > ii) return Math.max(ii, ui.from);
        return this.end
      }
      peek(ii) {
        let ui, Ui, ei = this.chunkOff + ii;
        if (ei >= 0 && ei < this.chunk.length) ui = this.pos + ii, Ui = this.chunk.charCodeAt(ei);
        else {
          let ei = this.resolveOffset(ii, 1);
          if (null == ei) return -1;
          if (ui = ei, ui >= this.chunk2Pos && ui < this.chunk2Pos + this.chunk2.length) Ui = this.chunk2.charCodeAt(ui - this.chunk2Pos);
          else {
            let ii = this.rangeIndex,
              ei = this.range;
            for (; ei.to <= ui;) ei = this.IP[++ii];
            this.chunk2 = this.input.chunk(this.chunk2Pos = ui), ui + this.chunk2.length > ei.to && (this.chunk2 = this.chunk2.slice(0, ei.to - ui)), Ui = this.chunk2.charCodeAt(0)
          }
        }
        return ui >= this.token.lookAhead && (this.token.lookAhead = ui + 1), Ui
      }
      acceptToken(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ui = ui ? this.resolveOffset(ui, -1) : this.pos;
        if (null == Ui || Ui < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ii, this.token.end = Ui
      }
      acceptTokenTo(ii, ui) {
        this.token.value = ii, this.token.end = ui
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ii,
            chunkPos: ui
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ii, this.chunk2Pos = ui, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ii = this.input.chunk(this.pos),
            ui = this.pos + ii.length;
          this.chunk = ui > this.range.to ? ii.slice(0, this.range.to - this.pos) : ii, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ii; this.pos + ii >= this.range.to;) {
          if (this.rangeIndex == this.IP.length - 1) return this.setDone();
          ii -= this.range.to - this.pos, this.range = this.IP[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ii, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.IP[this.rangeIndex = this.IP.length - 1], this.chunk = "", this.next = -1
      }
      reset(ii, ui) {
        if (ui ? (this.token = ui, ui.start = ii, ui.lookAhead = ii + 1, ui.value = ui.extended = -1) : this.token = vi, this.pos != ii) {
          if (this.pos = ii, ii == this.end) return this.setDone(), this;
          for (; ii < this.range.from;) this.range = this.IP[--this.rangeIndex];
          for (; ii >= this.range.to;) this.range = this.IP[++this.rangeIndex];
          ii >= this.chunkPos && ii < this.chunkPos + this.chunk.length ? this.chunkOff = ii - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ii, ui) {
        if (ii >= this.chunkPos && ui <= this.chunkPos + this.chunk.length) return this.chunk.slice(ii - this.chunkPos, ui - this.chunkPos);
        if (ii >= this.chunk2Pos && ui <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ii - this.chunk2Pos, ui - this.chunk2Pos);
        if (ii >= this.range.from && ui <= this.range.to) return this.input.read(ii, ui);
        let Ui = "";
        for (let ei of this.IP) {
          if (ei.from >= ui) break;
          ei.to > ii && (Ui += this.input.read(Math.max(ei.from, ii), Math.min(ei.to, ui)))
        }
        return Ui
      }
    }
    class Pi {
      constructor(ii, ui) {
        this.data = ii, this.id = ui
      }
      token(ii, ui) {
        let {
          parser: Ui
        } = ui.p;
        Xi(this.data, ii, ui, this.id, Ui.data, Ui.tokenPrecTable)
      }
    }
    Pi.prototype.contextual = Pi.prototype.fallback = Pi.prototype.extend = !1;
    class Di {
      constructor(ii, ui, Ui) {
        this.precTable = ui, this.elseToken = Ui, this.data = "string" == typeof ii ? Gi(ii) : ii
      }
      token(ii, ui) {
        let Ui = ii.pos,
          ei = 0;
        for (;;) {
          let Ui = ii.next < 0,
            Ri = ii.resolveOffset(1, 1);
          if (Xi(this.data, ii, ui, 0, this.data, this.precTable), ii.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Ui || ei++, null == Ri) break;
          ii.reset(Ri, ii.token)
        }
        ei && (ii.reset(Ui, ii.token), ii.acceptToken(this.elseToken, ei))
      }
    }
    Di.prototype.contextual = Pi.prototype.fallback = Pi.prototype.extend = !1;
    class Zi {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ii, this.contextual = !!ui.contextual, this.fallback = !!ui.fallback, this.extend = !!ui.extend
      }
    }

    function Xi(ii, ui, Ui, ei, Ri, Wi) {
      let mi = 0,
        li = 1 << ei,
        {
          dialect: Gi
        } = Ui.p.parser;
      ii: for (; 0 != (li & ii[mi]);) {
        let Ui = ii[mi + 1];
        for (let Si = mi + 3; Si < Ui; Si += 2)
          if ((ii[Si + 1] & li) > 0) {
            let Ui = ii[Si];
            if (Gi.allows(Ui) && (-1 == ui.token.value || ui.token.value == Ui || zi(Ui, ui.token.value, Ri, Wi))) {
              ui.acceptToken(Ui);
              break
            }
          } let ei = ui.next,
          Ii = 0,
          vi = ii[mi + 2];
        if (!(ui.next < 0 && vi > Ii && 65535 == ii[Ui + 3 * vi - 3])) {
          for (; Ii < vi;) {
            let Ri = Ii + vi >> 1,
              Wi = Ui + Ri + (Ri << 1),
              li = ii[Wi],
              Gi = ii[Wi + 1] || 65536;
            if (ei < li) vi = Ri;
            else {
              if (!(ei >= Gi)) {
                mi = ii[Wi + 2], ui.advance();
                continue ii
              }
              Ii = Ri + 1
            }
          }
          break
        }
        mi = ii[Ui + 3 * vi - 1]
      }
    }

    function Qi(ii, ui, Ui) {
      for (let ei, Ri = ui; 65535 != (ei = ii[Ri]); Ri++)
        if (ei == Ui) return Ri - ui;
      return -1
    }

    function zi(ii, ui, Ui, ei) {
      let Ri = Qi(Ui, ei, ui);
      return Ri < 0 || Qi(Ui, ei, ii) < Ri
    }
    const Yi = "undefined" != typeof process && {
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
    let di = null;

    function si(ii, ui, Ui) {
      let Ri = ii.cursor(ei.g.IncludeAnonymous);
      for (Ri.moveTo(ui);;)
        if (!(Ui < 0 ? Ri.childBefore(ui) : Ri.childAfter(ui)))
          for (;;) {
            if ((Ui < 0 ? Ri.to < ui : Ri.from > ui) && !Ri.type.isError) return Ui < 0 ? Math.max(0, Math.min(Ri.to - 1, ui - 25)) : Math.min(ii.length, Math.max(Ri.from + 1, ui + 25));
            if (Ui < 0 ? Ri.prevSibling() : Ri.nextSibling()) break;
            if (!Ri.parent()) return Ui < 0 ? 0 : ii.length
          }
    }
    class Oi {
      constructor(ii, ui) {
        this.fragments = ii, this.nodeSet = ui, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ii = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ii) {
          for (this.safeFrom = ii.openStart ? si(ii.tree, ii.from + ii.offset, 1) - ii.offset : ii.from, this.safeTo = ii.openEnd ? si(ii.tree, ii.to + ii.offset, -1) - ii.offset : ii.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ii.tree), this.start.push(-ii.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ii) {
        if (ii < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ii;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let ui = this.trees.length - 1;
          if (ui < 0) return this.nextFragment(), null;
          let Ui = this.trees[ui],
            Ri = this.index[ui];
          if (Ri == Ui.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Wi = Ui.children[Ri],
            mi = this.start[ui] + Ui.positions[Ri];
          if (mi > ii) return this.nextStart = mi, null;
          if (Wi instanceof ei.z) {
            if (mi == ii) {
              if (mi < this.safeFrom) return null;
              let ii = mi + Wi.length;
              if (ii <= this.safeTo) {
                let ui = Wi.prop(ei.i.lookAhead);
                if (!ui || ii + ui < this.fragment.to) return Wi
              }
            }
            this.index[ui]++, mi + Wi.length >= Math.max(this.safeFrom, ii) && (this.trees.push(Wi), this.start.push(mi), this.index.push(0))
          } else this.index[ui]++, this.nextStart = mi + Wi.length
        }
      }
    }
    class ti {
      constructor(ii, ui) {
        this.stream = ui, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ii.tokenizers.map((ii => new Ii))
      }
      getActions(ii) {
        let ui = 0,
          Ui = null,
          {
            parser: ei
          } = ii.p,
          {
            tokenizers: Ri
          } = ei,
          Wi = ei.stateSlot(ii.state, 3),
          mi = ii.curContext ? ii.curContext.hash : 0,
          li = 0;
        for (let Gi = 0; Gi < Ri.length; Gi++) {
          if (0 == (1 << Gi & Wi)) continue;
          let ei = Ri[Gi],
            Ii = this.tokens[Gi];
          if ((!Ui || ei.fallback) && ((ei.contextual || Ii.start != ii.pos || Ii.mask != Wi || Ii.context != mi) && (this.updateCachedToken(Ii, ei, ii), Ii.mask = Wi, Ii.context = mi), Ii.lookAhead > Ii.end + 25 && (li = Math.max(Ii.lookAhead, li)), 0 != Ii.value)) {
            let Ri = ui;
            if (Ii.extended > -1 && (ui = this.addActions(ii, Ii.extended, Ii.end, ui)), ui = this.addActions(ii, Ii.value, Ii.end, ui), !ei.extend && (Ui = Ii, ui > Ri)) break
          }
        }
        for (; this.actions.length > ui;) this.actions.pop();
        return li && ii.setLookAhead(li), Ui || ii.pos != this.stream.end || (Ui = new Ii, Ui.value = ii.p.parser.eofTerm, Ui.start = Ui.end = ii.pos, ui = this.addActions(ii, Ui.value, Ui.end, ui)), this.mainToken = Ui, this.actions
      }
      getMainToken(ii) {
        if (this.mainToken) return this.mainToken;
        let ui = new Ii,
          {
            pos: Ui,
            p: ei
          } = ii;
        return ui.start = Ui, ui.end = Math.min(Ui + 1, ei.stream.end), ui.value = Ui == ei.stream.end ? ei.parser.eofTerm : 0, ui
      }
      updateCachedToken(ii, ui, Ui) {
        let ei = this.stream.clipPos(Ui.pos);
        if (ui.token(this.stream.reset(ei, ii), Ui), ii.value > -1) {
          let {
            parser: ui
          } = Ui.p;
          for (let ei = 0; ei < ui.specialized.length; ei++)
            if (ui.specialized[ei] == ii.value) {
              let Ri = ui.specializers[ei](this.stream.read(ii.start, ii.end), Ui);
              if (Ri >= 0 && Ui.p.parser.dialect.allows(Ri >> 1)) {
                0 == (1 & Ri) ? ii.value = Ri >> 1 : ii.extended = Ri >> 1;
                break
              }
            }
        } else ii.value = 0, ii.end = this.stream.clipPos(ei + 1)
      }
      putAction(ii, ui, Ui, ei) {
        for (let Ri = 0; Ri < ei; Ri += 3)
          if (this.actions[Ri] == ii) return ei;
        return this.actions[ei++] = ii, this.actions[ei++] = ui, this.actions[ei++] = Ui, ei
      }
      addActions(ii, ui, Ui, ei) {
        let {
          state: Ri
        } = ii, {
          parser: Wi
        } = ii.p, {
          data: mi
        } = Wi;
        for (let li = 0; li < 2; li++)
          for (let ii = Wi.stateSlot(Ri, li ? 2 : 1);; ii += 3) {
            if (65535 == mi[ii]) {
              if (1 != mi[ii + 1]) {
                0 == ei && 2 == mi[ii + 1] && (ei = this.putAction(ji(mi, ii + 2), ui, Ui, ei));
                break
              }
              ii = ji(mi, ii + 2)
            }
            mi[ii] == ui && (ei = this.putAction(ji(mi, ii + 1), ui, Ui, ei))
          }
        return ei
      }
    }
    class Ti {
      constructor(ii, ui, Ui, ei) {
        this.parser = ii, this.input = ui, this.IP = ei, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new Si(ui, ei), this.tokens = new ti(ii, this.stream), this.topTerm = ii.top[1];
        let {
          from: Wi
        } = ei[0];
        this.stacks = [Ri.start(this, ii.top[0], Wi)], this.fragments = Ui.length && this.stream.end - Wi > 4 * ii.bufferLength ? new Oi(Ui, ii.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ii, ui, Ui = this.stacks,
          ei = this.minStackPos,
          Ri = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Ui.length) {
          let [ii] = Ui;
          for (; ii.forceReduce() && ii.stack.length && ii.stack[ii.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Wi = 0; Wi < Ui.length; Wi++) {
          let mi = Ui[Wi];
          for (;;) {
            if (this.tokens.mainToken = null, mi.pos > ei) Ri.push(mi);
            else {
              if (this.advanceStack(mi, Ri, Ui)) continue;
              {
                ii || (ii = [], ui = []), ii.push(mi);
                let Ui = this.tokens.getMainToken(mi);
                ui.push(Ui.value, Ui.end)
              }
            }
            break
          }
        }
        if (!Ri.length) {
          let ui = ii && function(ii) {
            let ui = null;
            for (let Ui of ii) {
              let ii = Ui.p.stoppedAt;
              (Ui.pos == Ui.p.stream.end || null != ii && Ui.pos > ii) && Ui.p.parser.stateFlag(Ui.state, 2) && (!ui || ui.score < Ui.score) && (ui = Ui)
            }
            return ui
          }(ii);
          if (ui) return Yi && console.log("Finish with " + this.stackID(ui)), this.stackToTree(ui);
          if (this.parser.strict) throw Yi && ii && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + ei);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ii) {
          let Ui = null != this.stoppedAt && ii[0].pos > this.stoppedAt ? ii[0] : this.runRecovery(ii, ui, Ri);
          if (Ui) return Yi && console.log("Force-finish " + this.stackID(Ui)), this.stackToTree(Ui.forceAll())
        }
        if (this.recovering) {
          let ii = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Ri.length > ii)
            for (Ri.sort(((ii, ui) => ui.score - ii.score)); Ri.length > ii;) Ri.pop();
          Ri.some((ii => ii.reducePos > ei)) && this.recovering--
        } else if (Ri.length > 1) {
          ii: for (let ii = 0; ii < Ri.length - 1; ii++) {
            let ui = Ri[ii];
            for (let Ui = ii + 1; Ui < Ri.length; Ui++) {
              let ei = Ri[Ui];
              if (ui.sameState(ei) || ui.buffer.length > 500 && ei.buffer.length > 500) {
                if (!((ui.score - ei.score || ui.buffer.length - ei.buffer.length) > 0)) {
                  Ri.splice(ii--, 1);
                  continue ii
                }
                Ri.splice(Ui--, 1)
              }
            }
          }
          Ri.length > 12 && (Ri.sort(((ii, ui) => ui.score - ii.score)), Ri.splice(12, Ri.length - 12))
        }
        this.minStackPos = Ri[0].pos;
        for (let Wi = 1; Wi < Ri.length; Wi++) Ri[Wi].pos < this.minStackPos && (this.minStackPos = Ri[Wi].pos);
        return null
      }
      stopAt(ii) {
        if (null != this.stoppedAt && this.stoppedAt < ii) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ii
      }
      advanceStack(ii, ui, Ui) {
        let Ri = ii.pos,
          {
            parser: Wi
          } = this,
          mi = Yi ? this.stackID(ii) + " -> " : "";
        if (null != this.stoppedAt && Ri > this.stoppedAt) return ii.forceReduce() ? ii : null;
        if (this.fragments) {
          let ui = ii.curContext && ii.curContext.tracker.strict,
            Ui = ui ? ii.curContext.hash : 0;
          for (let li = this.fragments.nodeAt(Ri); li;) {
            let Ri = this.parser.nodeSet.types[li.type.id] == li.type ? Wi.getGoto(ii.state, li.type.id) : -1;
            if (Ri > -1 && li.length && (!ui || (li.prop(ei.i.contextHash) || 0) == Ui)) return ii.useNode(li, Ri), Yi && console.log(mi + this.stackID(ii) + ` (via reuse of ${Wi.getName(li.type.id)})`), !0;
            if (!(li instanceof ei.z) || 0 == li.children.length || li.positions[0] > 0) break;
            let Gi = li.children[0];
            if (!(Gi instanceof ei.z && 0 == li.positions[0])) break;
            li = Gi
          }
        }
        let li = Wi.stateSlot(ii.state, 4);
        if (li > 0) return ii.reduce(li), Yi && console.log(mi + this.stackID(ii) + ` (via always-reduce ${Wi.getName(65535&li)})`), !0;
        if (ii.stack.length >= 8400)
          for (; ii.stack.length > 6e3 && ii.forceReduce(););
        let Gi = this.tokens.getActions(ii);
        for (let ei = 0; ei < Gi.length;) {
          let li = Gi[ei++],
            Ii = Gi[ei++],
            vi = Gi[ei++],
            Si = ei == Gi.length || !Ui,
            Pi = Si ? ii : ii.split(),
            Di = this.tokens.mainToken;
          if (Pi.apply(li, Ii, Di ? Di.start : Pi.pos, vi), Yi && console.log(mi + this.stackID(Pi) + ` (via ${0==(65536&li)?"shift":`reduce of ${Wi.getName(65535&li)}`} for ${Wi.getName(Ii)} @ ${Ri}${Pi==ii?"":", split"})`), Si) return !0;
          Pi.pos > Ri ? ui.push(Pi) : Ui.push(Pi)
        }
        return !1
      }
      advanceFully(ii, ui) {
        let Ui = ii.pos;
        for (;;) {
          if (!this.advanceStack(ii, null, null)) return !1;
          if (ii.pos > Ui) return qi(ii, ui), !0
        }
      }
      runRecovery(ii, ui, Ui) {
        let ei = null,
          Ri = !1;
        for (let Wi = 0; Wi < ii.length; Wi++) {
          let mi = ii[Wi],
            li = ui[Wi << 1],
            Gi = ui[1 + (Wi << 1)],
            Ii = Yi ? this.stackID(mi) + " -> " : "";
          if (mi.deadEnd) {
            if (Ri) continue;
            if (Ri = !0, mi.restart(), Yi && console.log(Ii + this.stackID(mi) + " (restarted)"), this.advanceFully(mi, Ui)) continue
          }
          let vi = mi.split(),
            Si = Ii;
          for (let ii = 0; ii < 10 && vi.forceReduce(); ii++) {
            if (Yi && console.log(Si + this.stackID(vi) + " (via force-reduce)"), this.advanceFully(vi, Ui)) break;
            Yi && (Si = this.stackID(vi) + " -> ")
          }
          for (let ii of mi.recoverByInsert(li)) Yi && console.log(Ii + this.stackID(ii) + " (via recover-insert)"), this.advanceFully(ii, Ui);
          this.stream.end > mi.pos ? (Gi == mi.pos && (Gi++, li = 0), mi.recoverByDelete(li, Gi), Yi && console.log(Ii + this.stackID(mi) + ` (via recover-delete ${this.parser.getName(li)})`), qi(mi, Ui)) : (!ei || ei.score < vi.score) && (ei = vi)
        }
        return ei
      }
      stackToTree(ii) {
        return ii.close(), ei.z.build({
          buffer: li.create(ii),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.IP[0].from,
          length: ii.pos - this.IP[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ii) {
        let ui = (di || (di = new WeakMap)).get(ii);
        return ui || di.set(ii, ui = String.fromCodePoint(this.nextStackID++)), ui + ii
      }
    }

    function qi(ii, ui) {
      for (let Ui = 0; Ui < ui.length; Ui++) {
        let ei = ui[Ui];
        if (ei.pos == ii.pos && ei.sameState(ii)) return void(ui[Ui].score < ii.score && (ui[Ui] = ii))
      }
      ui.push(ii)
    }
    class gi {
      constructor(ii, ui, Ui) {
        this.source = ii, this.flags = ui, this.disabled = Ui
      }
      allows(ii) {
        return !this.disabled || 0 == this.disabled[ii]
      }
    }
    const ri = ii => ii;
    class ki extends ei.u {
      constructor(ii) {
        if (super(), this.wrappers = [], 14 != ii.version) throw new RangeError(`Parser version (${ii.version}) doesn't match runtime version (14)`);
        let ui = ii.nodeNames.split(" ");
        this.minRepeatTerm = ui.length;
        for (let ei = 0; ei < ii.repeatNodeCount; ei++) ui.push("");
        let Ui = Object.keys(ii.topRules).map((ui => ii.topRules[ui][1])),
          Ri = [];
        for (let ei = 0; ei < ui.length; ei++) Ri.push([]);

        function Wi(ii, ui, Ui) {
          Ri[ii].push([ui, ui.deserialize(String(Ui))])
        }
        if (ii.nodeProps)
          for (let li of ii.nodeProps) {
            let ii = li[0];
            "string" == typeof ii && (ii = ei.i[ii]);
            for (let ui = 1; ui < li.length;) {
              let Ui = li[ui++];
              if (Ui >= 0) Wi(Ui, ii, li[ui++]);
              else {
                let ei = li[ui + -Ui];
                for (let Ri = -Ui; Ri > 0; Ri--) Wi(li[ui++], ii, ei);
                ui++
              }
            }
          }
        this.nodeSet = new ei.m(ui.map(((ui, Wi) => ei.o.define({
          name: Wi >= this.minRepeatTerm ? void 0 : ui,
          id: Wi,
          props: Ri[Wi],
          top: Ui.indexOf(Wi) > -1,
          error: 0 == Wi,
          skipped: ii.skippedNodes && ii.skippedNodes.indexOf(Wi) > -1
        })))), ii.propSources && (this.nodeSet = this.nodeSet.extend(...ii.propSources)), this.strict = !1, this.bufferLength = ei.e;
        let mi = Gi(ii.tokenData);
        this.context = ii.context, this.specializerSpecs = ii.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let ei = 0; ei < this.specializerSpecs.length; ei++) this.specialized[ei] = this.specializerSpecs[ei].term;
        this.specializers = this.specializerSpecs.map(ni), this.states = Gi(ii.states, Uint32Array), this.data = Gi(ii.stateData), this.goto = Gi(ii.goto), this.maxTerm = ii.maxTerm, this.tokenizers = ii.tokenizers.map((ii => "number" == typeof ii ? new Pi(mi, ii) : ii)), this.topRules = ii.topRules, this.dialects = ii.dialects || {}, this.dynamicPrecedences = ii.dynamicPrecedences || null, this.tokenPrecTable = ii.tokenPrec, this.termNames = ii.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ii, ui, Ui) {
        let ei = new Ti(this, ii, ui, Ui);
        for (let Ri of this.wrappers) ei = Ri(ei, ii, ui, Ui);
        return ei
      }
      getGoto(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ei = this.goto;
        if (ui >= ei[0]) return -1;
        for (let Ri = ei[ui + 1];;) {
          let ui = ei[Ri++],
            Wi = 1 & ui,
            mi = ei[Ri++];
          if (Wi && Ui) return mi;
          for (let Ui = Ri + (ui >> 1); Ri < Ui; Ri++)
            if (ei[Ri] == ii) return mi;
          if (Wi) return -1
        }
      }
      hasAction(ii, ui) {
        let Ui = this.data;
        for (let ei = 0; ei < 2; ei++)
          for (let Ri, Wi = this.stateSlot(ii, ei ? 2 : 1);; Wi += 3) {
            if (65535 == (Ri = Ui[Wi])) {
              if (1 != Ui[Wi + 1]) {
                if (2 == Ui[Wi + 1]) return ji(Ui, Wi + 2);
                break
              }
              Ri = Ui[Wi = ji(Ui, Wi + 2)]
            }
            if (Ri == ui || 0 == Ri) return ji(Ui, Wi + 1)
          }
        return 0
      }
      stateSlot(ii, ui) {
        return this.states[6 * ii + ui]
      }
      stateFlag(ii, ui) {
        return (this.stateSlot(ii, 0) & ui) > 0
      }
      validAction(ii, ui) {
        return !!this.allActions(ii, (ii => ii == ui || null))
      }
      allActions(ii, ui) {
        let Ui = this.stateSlot(ii, 4),
          ei = Ui ? ui(Ui) : void 0;
        for (let Ri = this.stateSlot(ii, 1); null == ei; Ri += 3) {
          if (65535 == this.data[Ri]) {
            if (1 != this.data[Ri + 1]) break;
            Ri = ji(this.data, Ri + 2)
          }
          ei = ui(ji(this.data, Ri + 1))
        }
        return ei
      }
      nextStates(ii) {
        let ui = [];
        for (let Ui = this.stateSlot(ii, 1);; Ui += 3) {
          if (65535 == this.data[Ui]) {
            if (1 != this.data[Ui + 1]) break;
            Ui = ji(this.data, Ui + 2)
          }
          if (0 == (1 & this.data[Ui + 2])) {
            let ii = this.data[Ui + 1];
            ui.some(((ui, Ui) => 1 & Ui && ui == ii)) || ui.push(this.data[Ui], ii)
          }
        }
        return ui
      }
      configure(ii) {
        let ui = Object.assign(Object.create(ki.prototype), this);
        if (ii.props && (ui.nodeSet = this.nodeSet.extend(...ii.props)), ii.top) {
          let Ui = this.topRules[ii.top];
          if (!Ui) throw new RangeError(`Invalid top rule name ${ii.top}`);
          ui.top = Ui
        }
        return ii.tokenizers && (ui.tokenizers = this.tokenizers.map((ui => {
          let Ui = ii.tokenizers.find((ii => ii.from == ui));
          return Ui ? Ui.to : ui
        }))), ii.specializers && (ui.specializers = this.specializers.slice(), ui.specializerSpecs = this.specializerSpecs.map(((Ui, ei) => {
          let Ri = ii.specializers.find((ii => ii.from == Ui.external));
          if (!Ri) return Ui;
          let Wi = Object.assign(Object.assign({}, Ui), {
            external: Ri.to
          });
          return ui.specializers[ei] = ni(Wi), Wi
        }))), ii.contextTracker && (ui.context = ii.contextTracker), ii.dialect && (ui.dialect = this.parseDialect(ii.dialect)), null != ii.strict && (ui.strict = ii.strict), ii.wrap && (ui.wrappers = ui.wrappers.concat(ii.wrap)), null != ii.bufferLength && (ui.bufferLength = ii.bufferLength), ui
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(ii) {
        return this.termNames ? this.termNames[ii] : String(ii <= this.maxNode && this.nodeSet.types[ii].name || ii)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(ii) {
        let ui = this.dynamicPrecedences;
        return null == ui ? 0 : ui[ii] || 0
      }
      parseDialect(ii) {
        let ui = Object.keys(this.dialects),
          Ui = ui.map((() => !1));
        if (ii)
          for (let Ri of ii.split(" ")) {
            let ii = ui.indexOf(Ri);
            ii >= 0 && (Ui[ii] = !0)
          }
        let ei = null;
        for (let Ri = 0; Ri < ui.length; Ri++)
          if (!Ui[Ri])
            for (let ii, Ui = this.dialects[ui[Ri]]; 65535 != (ii = this.data[Ui++]);)(ei || (ei = new Uint8Array(this.maxTerm + 1)))[ii] = 1;
        return new gi(ii, Ui, ei)
      }
      static deserialize(ii) {
        return new ki(ii)
      }
    }

    function ji(ii, ui) {
      return ii[ui] | ii[ui + 1] << 16
    }

    function ni(ii) {
      if (ii.external) {
        let ui = ii.extend ? 1 : 0;
        return (Ui, ei) => ii.external(Ui, ei) << 1 | ui
      }
      return ii.get
    }
    var Vi = Ui(54783);
    const Hi = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      Ei = new class {
        constructor(ii) {
          this.start = ii.start, this.shift = ii.shift || ri, this.reduce = ii.reduce || ri, this.reuse = ii.reuse || ri, this.hash = ii.hash || (() => 0), this.strict = !1 !== ii.strict
        }
      }({
        start: !1,
        shift: (ii, ui) => 5 == ui || 6 == ui || 320 == ui ? ii : 321 == ui,
        strict: !1
      }),
      fi = new Zi(((ii, ui) => {
        let {
          next: Ui
        } = ii;
        (125 == Ui || -1 == Ui || ui.context) && ii.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Ni = new Zi(((ii, ui) => {
        let Ui, {
          next: ei
        } = ii;
        Hi.indexOf(ei) > -1 || (47 != ei || 47 != (Ui = ii.peek(1)) && 42 != Ui) && (125 == ei || 59 == ei || -1 == ei || ui.context || ii.acceptToken(316))
      }), {
        contextual: !0
      }),
      yi = new Zi(((ii, ui) => {
        91 != ii.next || ui.context || ii.acceptToken(317)
      }), {
        contextual: !0
      }),
      Ki = new Zi(((ii, ui) => {
        let {
          next: Ui
        } = ii;
        if (43 == Ui || 45 == Ui) {
          if (ii.advance(), Ui == ii.next) {
            ii.advance();
            let Ui = !ui.context && ui.canShift(1);
            ii.acceptToken(Ui ? 1 : 2)
          }
        } else 63 == Ui && 46 == ii.peek(1) && (ii.advance(), ii.advance(), (ii.next < 48 || ii.next > 57) && ii.acceptToken(3))
      }), {
        contextual: !0
      });

    function ci(ii, ui) {
      return ii >= 65 && ii <= 90 || ii >= 97 && ii <= 122 || 95 == ii || ii >= 192 || !ui && ii >= 48 && ii <= 57
    }
    const oi = new Zi(((ii, ui) => {
        if (60 != ii.next || !ui.dialectEnabled(0)) return;
        if (ii.advance(), 47 == ii.next) return;
        let Ui = 0;
        for (; Hi.indexOf(ii.next) > -1;) ii.advance(), Ui++;
        if (ci(ii.next, !0)) {
          for (ii.advance(), Ui++; ci(ii.next, !1);) ii.advance(), Ui++;
          for (; Hi.indexOf(ii.next) > -1;) ii.advance(), Ui++;
          if (44 == ii.next) return;
          for (let ui = 0;; ui++) {
            if (7 == ui) {
              if (!ci(ii.next, !0)) return;
              break
            }
            if (ii.next != "extends".charCodeAt(ui)) break;
            ii.advance(), Ui++
          }
        }
        ii.acceptToken(4, -Ui)
      })),
      Fi = (0, Vi.d)({
        "get set async static": Vi.k.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Vi.k.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Vi.k.operatorKeyword,
        "let var const using function class extends": Vi.k.definitionKeyword,
        "import export from": Vi.k.moduleKeyword,
        "with debugger new": Vi.k.keyword,
        TemplateString: Vi.k.special(Vi.k.string),
        super: Vi.k.atom,
        BooleanLiteral: Vi.k.bool,
        this: Vi.k.self,
        null: Vi.k.null,
        Star: Vi.k.modifier,
        VariableName: Vi.k.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Vi.k.function(Vi.k.variableName),
        VariableDefinition: Vi.k.definition(Vi.k.variableName),
        Label: Vi.k.labelName,
        PropertyName: Vi.k.propertyName,
        PrivatePropertyName: Vi.k.special(Vi.k.propertyName),
        "CallExpression/MemberExpression/PropertyName": Vi.k.function(Vi.k.propertyName),
        "FunctionDeclaration/VariableDefinition": Vi.k.function(Vi.k.definition(Vi.k.variableName)),
        "ClassDeclaration/VariableDefinition": Vi.k.definition(Vi.k.className),
        "NewExpression/VariableName": Vi.k.className,
        PropertyDefinition: Vi.k.definition(Vi.k.propertyName),
        PrivatePropertyDefinition: Vi.k.definition(Vi.k.special(Vi.k.propertyName)),
        UpdateOp: Vi.k.updateOperator,
        "LineComment Hashbang": Vi.k.lineComment,
        BlockComment: Vi.k.blockComment,
        Number: Vi.k.number,
        String: Vi.k.string,
        Escape: Vi.k.escape,
        ArithOp: Vi.k.arithmeticOperator,
        LogicOp: Vi.k.logicOperator,
        BitOp: Vi.k.bitwiseOperator,
        CompareOp: Vi.k.compareOperator,
        RegExp: Vi.k.regexp,
        Equals: Vi.k.definitionOperator,
        Arrow: Vi.k.function(Vi.k.punctuation),
        ": Spread": Vi.k.punctuation,
        "( )": Vi.k.paren,
        "[ ]": Vi.k.squareBracket,
        "{ }": Vi.k.brace,
        "InterpolationStart InterpolationEnd": Vi.k.special(Vi.k.brace),
        ".": Vi.k.derefOperator,
        ", ;": Vi.k.separator,
        "@": Vi.k.meta,
        TypeName: Vi.k.typeName,
        TypeDefinition: Vi.k.definition(Vi.k.typeName),
        "type enum interface implements namespace module declare": Vi.k.definitionKeyword,
        "abstract global Privacy readonly override": Vi.k.modifier,
        "is keyof unique infer asserts": Vi.k.operatorKeyword,
        JSXAttributeValue: Vi.k.attributeValue,
        JSXText: Vi.k.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Vi.k.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Vi.k.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Vi.k.attributeName,
        "JSXBuiltin/JSXIdentifier": Vi.k.standard(Vi.k.tagName)
      }),
      xi = {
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
      ai = {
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
      Ai = {
        __proto__: null,
        "<": 193
      },
      Mi = ki.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: Ei,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [Fi],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Ni, yi, Ki, oi, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, fi, new Di("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Di("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: ii => xi[ii] || -1
        }, {
          term: 343,
          get: ii => ai[ii] || -1
        }, {
          term: 95,
          get: ii => Ai[ii] || -1
        }],
        tokenPrec: 15201
      });
    var bi = Ui(54776),
      Ji = Ui(54751),
      wi = Ui(54755),
      Bi = Ui(54742);
    const Li = [(0, Bi.s)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, Bi.s)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, Bi.s)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, Bi.s)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, Bi.s)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, Bi.s)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, Bi.s)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, Bi.s)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, Bi.s)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, Bi.s)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, Bi.s)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Ci = Li.concat([(0, Bi.s)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, Bi.s)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, Bi.s)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      iu = new ei.r,
      uu = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function Uu(ii) {
      return (ui, Ui) => {
        let ei = ui.node.getChild("VariableDefinition");
        return ei && Ui(ei, ii), !0
      }
    }
    const eu = ["FunctionDeclaration"],
      Ru = {
        FunctionDeclaration: Uu("function"),
        ClassDeclaration: Uu("class"),
        ClassExpression: () => !0,
        EnumDeclaration: Uu("constant"),
        TypeAliasDeclaration: Uu("type"),
        NamespaceDeclaration: Uu("namespace"),
        VariableDefinition(ii, ui) {
          ii.matchContext(eu) || ui(ii, "variable")
        },
        TypeDefinition(ii, ui) {
          ui(ii, "type")
        },
        __proto__: null
      };

    function Wu(ii, ui) {
      let Ui = iu.get(ui);
      if (Ui) return Ui;
      let Ri = [],
        Wi = !0;

      function mi(ui, Ui) {
        let ei = ii.sliceString(ui.from, ui.to);
        Ri.push({
          label: ei,
          type: Ui
        })
      }
      return ui.cursor(ei.g.IncludeAnonymous).iterate((ui => {
        if (Wi) Wi = !1;
        else if (ui.name) {
          let ii = Ru[ui.name];
          if (ii && ii(ui, mi) || uu.has(ui.name)) return !1
        } else if (ui.to - ui.from > 8192) {
          for (let Ui of Wu(ii, ui.node)) Ri.push(Ui);
          return !1
        }
      })), iu.set(ui, Ri), Ri
    }
    const mu = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      lu = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function Gu(ii) {
      let ui = (0, bi.lb)(ii.state).resolveInner(ii.pos, -1);
      if (lu.indexOf(ui.name) > -1) return null;
      let Ui = "VariableName" == ui.name || ui.to - ui.from < 20 && mu.test(ii.state.sliceDoc(ui.from, ui.to));
      if (!Ui && !ii.explicit) return null;
      let ei = [];
      for (let Ri = ui; Ri; Ri = Ri.parent) uu.has(Ri.name) && (ei = ei.concat(Wu(ii.state.doc, Ri)));
      return {
        options: ei,
        from: Ui ? ui.from : ii.pos,
        validFor: mu
      }
    }
    const Iu = bi.g.define({
        name: "javascript",
        parser: Mi.configure({
          props: [bi.O.add({
            IfStatement: (0, bi.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, bi.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: bi.t,
            SwitchBody: ii => {
              let ui = ii.textAfter,
                Ui = /^\s*\}/.test(ui),
                ei = /^\s*(case|default)\b/.test(ui);
              return ii.baseIndent + (Ui ? 0 : ei ? 1 : 2) * ii.unit
            },
            Block: (0, bi.s)({
              closing: "}"
            }),
            ArrowFunction: ii => ii.baseIndent + ii.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, bi.p)({
              except: /^\s*{/
            }),
            JSXElement(ii) {
              let ui = /^\s*<\//.test(ii.textAfter);
              return ii.lineIndent(ii.node.from) + (ui ? 0 : ii.unit)
            },
            JSXEscape(ii) {
              let ui = /\s*\}/.test(ii.textAfter);
              return ii.lineIndent(ii.node.from) + (ui ? 0 : ii.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ii => ii.column(ii.node.from) + ii.unit
          }), bi.E.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": bi.y,
            BlockComment: ii => ({
              from: ii.from + 2,
              to: ii.to - 2
            }),
            JSXElement(ii) {
              let ui = ii.firstChild;
              if (!ui || "JSXSelfClosingTag" == ui.name) return null;
              let Ui = ii.lastChild;
              return {
                from: ui.to,
                to: Ui.type.isError ? ii.to : Ui.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ii) {
              var ui;
              let Ui = null === (ui = ii.firstChild) || void 0 === ui ? void 0 : ui.nextSibling,
                ei = ii.lastChild;
              return !Ui || Ui.type.isError ? null : {
                from: Ui.to,
                to: ei.type.isError ? ii.to : ei.from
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
      vu = {
        test: ii => /^JSX/.test(ii.name),
        facet: (0, bi.r)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Su = Iu.configure({
        dialect: "ts"
      }, "typescript"),
      Pu = Iu.configure({
        dialect: "jsx",
        props: [bi.bb.add((ii => ii.isTop ? [vu] : void 0))]
      }),
      Du = Iu.configure({
        dialect: "jsx ts",
        props: [bi.bb.add((ii => ii.isTop ? [vu] : void 0))]
      }, "typescript");
    let Zu = ii => ({
      label: ii,
      type: "keyword"
    });
    const Xu = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(Zu),
      Qu = Xu.concat(["declare", "implements", "private", "protected", "public"].map(Zu));

    function zu() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        ui = ii.jsx ? ii.typescript ? Du : Pu : ii.typescript ? Su : Iu,
        Ui = ii.typescript ? Ci.concat(Qu) : Li.concat(Xu);
      return new bi.k(ui, [Iu.data.of({
        autocomplete: (0, Bi.q)(lu, (0, Bi.l)(Ui))
      }), Iu.data.of({
        autocomplete: Gu
      }), ii.jsx ? su : []])
    }

    function Yu(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ii.length;
      for (let ei = null === ui || void 0 === ui ? void 0 : ui.firstChild; ei; ei = ei.nextSibling)
        if ("JSXIdentifier" == ei.name || "JSXBuiltin" == ei.name || "JSXNamespacedName" == ei.name || "JSXMemberExpression" == ei.name) return ii.sliceString(ei.from, Math.min(ei.to, Ui));
      return ""
    }
    const du = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      su = wi.i.inputHandler.of(((ii, ui, Ui, ei, Ri) => {
        if ((du ? ii.composing : ii.compositionStarted) || ii.state.readOnly || ui != Ui || ">" != ei && "/" != ei || !Iu.isActiveAt(ii.state, ui, -1)) return !1;
        let Wi = Ri(),
          {
            state: mi
          } = Wi,
          li = mi.changeByRange((ii => {
            var ui;
            let Ui, {
                head: Ri
              } = ii,
              Wi = (0, bi.lb)(mi).resolveInner(Ri - 1, -1);
            if ("JSXStartTag" == Wi.name && (Wi = Wi.parent), mi.doc.sliceString(Ri - 1, Ri) != ei || "JSXAttributeValue" == Wi.name && Wi.to > Ri);
            else {
              if (">" == ei && "JSXFragmentTag" == Wi.name) return {
                range: ii,
                changes: {
                  from: Ri,
                  insert: "</>"
                }
              };
              if ("/" == ei && "JSXStartCloseTag" == Wi.name) {
                let ii = Wi.parent,
                  ei = ii.parent;
                if (ei && ii.from == Ri - 2 && ((Ui = Yu(mi.doc, ei.firstChild, Ri)) || "JSXFragmentTag" == (null === (ui = ei.firstChild) || void 0 === ui ? void 0 : ui.name))) {
                  let ii = `${Ui}>`;
                  return {
                    range: Ji.k.cursor(Ri + ii.length, -1),
                    changes: {
                      from: Ri,
                      insert: ii
                    }
                  }
                }
              } else if (">" == ei) {
                let ui = function(ii) {
                  for (;;) {
                    if ("JSXOpenTag" == ii.name || "JSXSelfClosingTag" == ii.name || "JSXFragmentTag" == ii.name) return ii;
                    if ("JSXEscape" == ii.name || !ii.parent) return null;
                    ii = ii.parent
                  }
                }(Wi);
                if (ui && "JSXOpenTag" == ui.name && !/^\/?>|^<\//.test(mi.doc.sliceString(Ri, Ri + 2)) && (Ui = Yu(mi.doc, ui, Ri))) return {
                  range: ii,
                  changes: {
                    from: Ri,
                    insert: `</${Ui}>`
                  }
                }
              }
            }
            return {
              range: ii
            }
          }));
        return !li.changes.empty && (ii.dispatch([Wi, mi.update(li, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54776: (ii, ui, Ui) => {
    Ui.d(ui, {
      B: () => Su,
      E: () => Bi,
      H: () => zi,
      L: () => Vi,
      M: () => Ei,
      O: () => Ni,
      Q: () => Ji,
      U: () => Hi,
      V: () => ni,
      Z: () => Au,
      bb: () => Si,
      e: () => tu,
      f: () => fi,
      fb: () => gu,
      g: () => Zi,
      hb: () => Qi,
      k: () => ki,
      lb: () => Xi,
      o: () => ou,
      p: () => Mi,
      q: () => ju,
      r: () => vi,
      s: () => xi,
      t: () => Ai,
      u: () => su,
      y: () => Li
    });
    var ei, Ri = Ui(54781),
      Wi = Ui(54751),
      mi = Ui(54755),
      li = Ui(54783),
      Gi = Ui(54764);
    const Ii = new Ri.i;

    function vi(ii) {
      return Wi.q.define({
        combine: ii ? ui => ui.concat(ii) : void 0
      })
    }
    const Si = new Ri.i;
    class Pi {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ii, this.name = ei, Wi.n.prototype.hasOwnProperty("tree") || Object.defineProperty(Wi.n.prototype, "tree", {
          get() {
            return Xi(this)
          }
        }), this.parser = ui, this.extension = [ri.of(this), Wi.n.languageData.of(((ii, ui, Ui) => {
          let ei = Di(ii, ui, Ui),
            Ri = ei.type.prop(Ii);
          if (!Ri) return [];
          let Wi = ii.facet(Ri),
            mi = ei.type.prop(Si);
          if (mi) {
            let Ri = ei.resolve(ui - ei.from, Ui);
            for (let ui of mi)
              if (ui.test(Ri, ii)) {
                let Ui = ii.facet(ui.facet);
                return "replace" == ui.type ? Ui : Ui.concat(Wi)
              }
          }
          return Wi
        }))].concat(Ui)
      }
      isActiveAt(ii, ui) {
        return Di(ii, ui, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Ii) == this.data
      }
      findRegions(ii) {
        let ui = ii.facet(ri);
        if ((null === ui || void 0 === ui ? void 0 : ui.data) == this.data) return [{
          from: 0,
          to: ii.doc.length
        }];
        if (!ui || !ui.allowsNesting) return [];
        let Ui = [],
          ei = (ii, ui) => {
            if (ii.prop(Ii) == this.data) return void Ui.push({
              from: ui,
              to: ui + ii.length
            });
            let Wi = ii.prop(Ri.i.mounted);
            if (Wi) {
              if (Wi.tree.prop(Ii) == this.data) {
                if (Wi.overlay)
                  for (let ii of Wi.overlay) Ui.push({
                    from: ii.from + ui,
                    to: ii.to + ui
                  });
                else Ui.push({
                  from: ui,
                  to: ui + ii.length
                });
                return
              }
              if (Wi.overlay) {
                let ii = Ui.length;
                if (ei(Wi.tree, Wi.overlay[0].from + ui), Ui.length > ii) return
              }
            }
            for (let Ui = 0; Ui < ii.children.length; Ui++) {
              let Wi = ii.children[Ui];
              Wi instanceof Ri.z && ei(Wi, ii.positions[Ui] + ui)
            }
          };
        return ei(Xi(ii), 0), Ui
      }
      get allowsNesting() {
        return !0
      }
    }

    function Di(ii, ui, Ui) {
      let ei = ii.facet(ri),
        Wi = Xi(ii).topNode;
      if (!ei || ei.allowsNesting)
        for (let mi = Wi; mi; mi = mi.enter(ui, Ui, Ri.g.ExcludeBuffers | Ri.g.EnterBracketed)) mi.type.isTop && (Wi = mi);
      return Wi
    }
    Pi.setState = Wi.D.define();
    class Zi extends Pi {
      constructor(ii, ui, Ui) {
        super(ii, ui, [], Ui), this.parser = ui
      }
      static define(ii) {
        let ui = vi(ii.languageData);
        return new Zi(ui, ii.parser.configure({
          props: [Ii.add((ii => ii.isTop ? ui : void 0))]
        }), ii.name)
      }
      configure(ii, ui) {
        return new Zi(this.data, this.parser.configure(ii), ui || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Xi(ii) {
      let ui = ii.field(Pi.state, !1);
      return ui ? ui.tree : Ri.z.empty
    }

    function Qi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii.doc.length;
      var Ui;
      return (null === (Ui = ii.field(Pi.state, !1)) || void 0 === Ui ? void 0 : Ui.context.isDone(ui)) || !1
    }

    function zi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii.viewport.to,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        ei = function(ii, ui) {
          let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var ei;
          let Ri = null === (ei = ii.field(Pi.state, !1)) || void 0 === ei ? void 0 : ei.context;
          if (!Ri) return null;
          let Wi = Ri.viewport;
          Ri.updateViewport({
            from: 0,
            to: ui
          });
          let mi = Ri.isDone(ui) || Ri.work(Ui, ui) ? Ri.tree : null;
          return Ri.updateViewport(Wi), mi
        }(ii.state, ui, Ui);
      return ei != Xi(ii.state) && ii.dispatch({}), !!ei
    }
    class Yi {
      constructor(ii) {
        this.doc = ii, this.cursorPos = 0, this.string = "", this.cursor = ii.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(ii) {
        return this.string = this.cursor.next(ii - this.cursorPos).value, this.cursorPos = ii + this.string.length, this.cursorPos - this.string.length
      }
      chunk(ii) {
        return this.syncTo(ii), this.string
      }
      get lineChunks() {
        return !0
      }
      read(ii, ui) {
        let Ui = this.cursorPos - this.string.length;
        return ii < Ui || ui >= this.cursorPos ? this.doc.sliceString(ii, ui) : this.string.slice(ii - Ui, ui - Ui)
      }
    }
    let di = null;
    class si {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          ei = arguments.length > 3 ? arguments[3] : void 0,
          Ri = arguments.length > 4 ? arguments[4] : void 0,
          Wi = arguments.length > 5 ? arguments[5] : void 0,
          mi = arguments.length > 6 ? arguments[6] : void 0,
          li = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ii, this.state = ui, this.fragments = Ui, this.tree = ei, this.treeLen = Ri, this.viewport = Wi, this.skipped = mi, this.scheduleOn = li, this.parse = null, this.tempSkipped = []
      }
      static create(ii, ui, Ui) {
        return new si(ii, ui, [], Ri.z.empty, 0, Ui, [], null)
      }
      startParse() {
        return this.parser.startParse(new Yi(this.state.doc), this.fragments)
      }
      work(ii, ui) {
        return null != ui && ui >= this.state.doc.length && (ui = void 0), this.tree != Ri.z.empty && this.isDone(null !== ui && void 0 !== ui ? ui : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Ui;
          if ("number" == typeof ii) {
            let ui = Date.now() + ii;
            ii = () => Date.now() > ui
          }
          for (this.parse || (this.parse = this.startParse()), null != ui && (null == this.parse.stoppedAt || this.parse.stoppedAt > ui) && ui < this.state.doc.length && this.parse.stopAt(ui);;) {
            let ei = this.parse.advance();
            if (ei) {
              if (this.fragments = this.withoutTempSkipped(Ri.x.addTree(ei, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Ui = this.parse.stoppedAt) && void 0 !== Ui ? Ui : this.state.doc.length, this.tree = ei, this.parse = null, !(this.treeLen < (null !== ui && void 0 !== ui ? ui : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ii()) return !1
          }
        }))
      }
      takeTree() {
        let ii, ui;
        this.parse && (ii = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ii) && this.parse.stopAt(ii), this.withContext((() => {
          for (; !(ui = this.parse.advance()););
        })), this.treeLen = ii, this.tree = ui, this.fragments = this.withoutTempSkipped(Ri.x.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ii) {
        let ui = di;
        di = this;
        try {
          return ii()
        } finally {
          di = ui
        }
      }
      withoutTempSkipped(ii) {
        for (let ui; ui = this.tempSkipped.pop();) ii = Oi(ii, ui.from, ui.to);
        return ii
      }
      changes(ii, ui) {
        let {
          fragments: Ui,
          tree: ei,
          treeLen: Wi,
          viewport: mi,
          skipped: li
        } = this;
        if (this.takeTree(), !ii.empty) {
          let ui = [];
          if (ii.iterChangedRanges(((ii, Ui, ei, Ri) => ui.push({
              fromA: ii,
              toA: Ui,
              fromB: ei,
              toB: Ri
            }))), Ui = Ri.x.applyChanges(Ui, ui), ei = Ri.z.empty, Wi = 0, mi = {
              from: ii.mapPos(mi.from, -1),
              to: ii.mapPos(mi.to, 1)
            }, this.skipped.length) {
            li = [];
            for (let ui of this.skipped) {
              let Ui = ii.mapPos(ui.from, 1),
                ei = ii.mapPos(ui.to, -1);
              Ui < ei && li.push({
                from: Ui,
                to: ei
              })
            }
          }
        }
        return new si(this.parser, ui, Ui, ei, Wi, mi, li, this.scheduleOn)
      }
      updateViewport(ii) {
        if (this.viewport.from == ii.from && this.viewport.to == ii.to) return !1;
        this.viewport = ii;
        let ui = this.skipped.length;
        for (let Ui = 0; Ui < this.skipped.length; Ui++) {
          let {
            from: ui,
            to: ei
          } = this.skipped[Ui];
          ui < ii.to && ei > ii.from && (this.fragments = Oi(this.fragments, ui, ei), this.skipped.splice(Ui--, 1))
        }
        return !(this.skipped.length >= ui) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ii, ui) {
        this.skipped.push({
          from: ii,
          to: ui
        })
      }
      static getSkippingParser(ii) {
        return new class extends Ri.u {
          createParse(ui, Ui, ei) {
            let Wi = ei[0].from,
              mi = ei[ei.length - 1].to;
            return {
              parsedPos: Wi,
              advance() {
                let ui = di;
                if (ui) {
                  for (let ii of ei) ui.tempSkipped.push(ii);
                  ii && (ui.scheduleOn = ui.scheduleOn ? Promise.all([ui.scheduleOn, ii]) : ii)
                }
                return this.parsedPos = mi, new Ri.z(Ri.o.none, [], [], mi - Wi)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ii) {
        ii = Math.min(ii, this.state.doc.length);
        let ui = this.fragments;
        return this.treeLen >= ii && ui.length && 0 == ui[0].from && ui[0].to >= ii
      }
      static get() {
        return di
      }
    }

    function Oi(ii, ui, Ui) {
      return Ri.x.applyChanges(ii, [{
        fromA: ui,
        toA: Ui,
        fromB: ui,
        toB: Ui
      }])
    }
    class ti {
      constructor(ii) {
        this.context = ii, this.tree = ii.tree
      }
      apply(ii) {
        if (!ii.docChanged && this.tree == this.context.tree) return this;
        let ui = this.context.changes(ii.changes, ii.state),
          Ui = this.context.treeLen == ii.startState.doc.length ? void 0 : Math.max(ii.changes.mapPos(this.context.treeLen), ui.viewport.to);
        return ui.work(20, Ui) || ui.takeTree(), new ti(ui)
      }
      static init(ii) {
        let ui = Math.min(3e3, ii.doc.length),
          Ui = si.create(ii.facet(ri).parser, ii, {
            from: 0,
            to: ui
          });
        return Ui.work(20, ui) || Ui.takeTree(), new ti(Ui)
      }
    }
    Pi.state = Wi.G.define({
      create: ti.init,
      update(ii, ui) {
        for (let Ui of ui.effects)
          if (Ui.is(Pi.setState)) return Ui.value;
        return ui.startState.facet(ri) != ui.state.facet(ri) ? ti.init(ui.state) : ii.apply(ui)
      }
    });
    let Ti = ii => {
      let ui = setTimeout((() => ii()), 500);
      return () => clearTimeout(ui)
    };
    "undefined" != typeof requestIdleCallback && (Ti = ii => {
      let ui = -1,
        Ui = setTimeout((() => {
          ui = requestIdleCallback(ii, {
            timeout: 400
          })
        }), 100);
      return () => ui < 0 ? clearTimeout(Ui) : cancelIdleCallback(ui)
    });
    const qi = "undefined" != typeof navigator && (null === (ei = navigator.scheduling) || void 0 === ei ? void 0 : ei.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      gi = mi.m.fromClass(class {
        constructor(ii) {
          this.view = ii, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ii) {
          let ui = this.view.state.field(Pi.state).context;
          (ui.updateViewport(ii.view.viewport) || this.view.viewport.to > ui.treeLen) && this.scheduleWork(), (ii.docChanged || ii.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(ui)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ii
          } = this.view, ui = ii.field(Pi.state);
          ui.tree == ui.context.tree && ui.context.isDone(ii.doc.length) || (this.working = Ti(this.work))
        }
        work(ii) {
          this.working = null;
          let ui = Date.now();
          if (this.chunkEnd < ui && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = ui + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Ui,
            viewport: {
              to: ei
            }
          } = this.view, Ri = Ui.field(Pi.state);
          if (Ri.tree == Ri.context.tree && Ri.context.isDone(ei + 1e5)) return;
          let Wi = Date.now() + Math.min(this.chunkBudget, 100, ii && !qi ? Math.max(25, ii.timeRemaining() - 5) : 1e9),
            mi = Ri.context.treeLen < ei && Ui.doc.length > ei + 1e3,
            li = Ri.context.work((() => qi && qi() || Date.now() > Wi), ei + (mi ? 0 : 1e5));
          this.chunkBudget -= Date.now() - ui, (li || this.chunkBudget <= 0) && (Ri.context.takeTree(), this.view.dispatch({
            effects: Pi.setState.of(new ti(Ri.context))
          })), this.chunkBudget > 0 && (!li || mi) && this.scheduleWork(), this.checkAsyncSchedule(Ri.context)
        }
        checkAsyncSchedule(ii) {
          ii.scheduleOn && (this.workScheduled++, ii.scheduleOn.then((() => this.scheduleWork())).catch((ii => (0, mi.R)(this.view.state, ii))).then((() => this.workScheduled--)), ii.scheduleOn = null)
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
      ri = Wi.q.define({
        combine: ii => ii.length ? ii[0] : null,
        enables: ii => [Pi.state, gi, mi.i.contentAttributes.compute([ii], (ui => {
          let Ui = ui.facet(ii);
          return Ui && Ui.name ? {
            "data-language": Ui.name
          } : {}
        }))]
      });
    class ki {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ii, this.support = ui, this.extension = [ii, ui]
      }
    }
    const ji = Wi.q.define(),
      ni = Wi.q.define({
        combine: ii => {
          if (!ii.length) return "  ";
          let ui = ii[0];
          if (!ui || /\S/.test(ui) || Array.from(ui).some((ii => ii != ui[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ii[0]));
          return ui
        }
      });

    function Vi(ii) {
      let ui = ii.facet(ni);
      return 9 == ui.charCodeAt(0) ? ii.tabSize * ui.length : ui.length
    }

    function Hi(ii, ui) {
      let Ui = "",
        ei = ii.tabSize,
        Ri = ii.facet(ni)[0];
      if ("\t" == Ri) {
        for (; ui >= ei;) Ui += "\t", ui -= ei;
        Ri = " "
      }
      for (let Wi = 0; Wi < ui; Wi++) Ui += Ri;
      return Ui
    }

    function Ei(ii, ui) {
      ii instanceof Wi.n && (ii = new fi(ii));
      for (let ei of ii.state.facet(ji)) {
        let Ui = ei(ii, ui);
        if (void 0 !== Ui) return Ui
      }
      let Ui = Xi(ii.state);
      return Ui.length >= ui ? function(ii, ui, Ui) {
        let ei = ui.resolveStack(Ui),
          Ri = ui.resolveInner(Ui, -1).resolve(Ui, 0).enterUnfinishedNodesBefore(Ui);
        if (Ri != ei.node) {
          let ii = [];
          for (let ui = Ri; ui && !(ui.from < ei.node.from || ui.to > ei.node.to || ui.from == ei.node.from && ui.type == ei.node.type); ui = ui.parent) ii.push(ui);
          for (let ui = ii.length - 1; ui >= 0; ui--) ei = {
            node: ii[ui],
            next: ei
          }
        }
        return yi(ei, ii, Ui)
      }(ii, Ui, ui) : null
    }
    class fi {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ii, this.options = ui, this.unit = Vi(ii)
      }
      lineAt(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ui = this.state.doc.lineAt(ii),
          {
            simulateBreak: ei,
            simulateDoubleBreak: Ri
          } = this.options;
        return null != ei && ei >= Ui.from && ei <= Ui.to ? Ri && ei == ii ? {
          text: "",
          from: ii
        } : (ui < 0 ? ei < ii : ei <= ii) ? {
          text: Ui.text.slice(ei - Ui.from),
          from: ei
        } : {
          text: Ui.text.slice(0, ei - Ui.from),
          from: Ui.from
        } : Ui
      }
      textAfterPos(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ii == this.options.simulateBreak) return "";
        let {
          text: Ui,
          from: ei
        } = this.lineAt(ii, ui);
        return Ui.slice(ii - ei, Math.min(Ui.length, ii + 100 - ei))
      }
      column(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Ui,
            from: ei
          } = this.lineAt(ii, ui),
          Ri = this.countColumn(Ui, ii - ei),
          Wi = this.options.overrideIndentation ? this.options.overrideIndentation(ei) : -1;
        return Wi > -1 && (Ri += Wi - this.countColumn(Ui, Ui.search(/\S|$/))), Ri
      }
      countColumn(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii.length;
        return (0, Wi._)(ii, this.state.tabSize, ui)
      }
      lineIndent(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Ui,
            from: ei
          } = this.lineAt(ii, ui),
          Ri = this.options.overrideIndentation;
        if (Ri) {
          let ii = Ri(ei);
          if (ii > -1) return ii
        }
        return this.countColumn(Ui, Ui.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Ni = new Ri.i;

    function yi(ii, ui, Ui) {
      for (let ei = ii; ei; ei = ei.next) {
        let ii = Ki(ei.node);
        if (ii) return ii(oi.create(ui, Ui, ei))
      }
      return 0
    }

    function Ki(ii) {
      let ui = ii.type.prop(Ni);
      if (ui) return ui;
      let Ui, ei = ii.firstChild;
      if (ei && (Ui = ei.type.prop(Ri.i.closedBy))) {
        let ui = ii.lastChild,
          ei = ui && Ui.indexOf(ui.name) > -1;
        return ii => ai(ii, !0, 1, void 0, ei && ! function(ii) {
          return ii.pos == ii.options.simulateBreak && ii.options.simulateDoubleBreak
        }(ii) ? ui.from : void 0)
      }
      return null == ii.parent ? ci : null
    }

    function ci() {
      return 0
    }
    class oi extends fi {
      constructor(ii, ui, Ui) {
        super(ii.state, ii.options), this.base = ii, this.pos = ui, this.context = Ui
      }
      get node() {
        return this.context.node
      }
      static create(ii, ui, Ui) {
        return new oi(ii, ui, Ui)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ii) {
        let ui = this.state.doc.lineAt(ii.from);
        for (;;) {
          let Ui = ii.resolve(ui.from);
          for (; Ui.parent && Ui.parent.from == Ui.from;) Ui = Ui.parent;
          if (Fi(Ui, ii)) break;
          ui = this.state.doc.lineAt(Ui.from)
        }
        return this.lineIndent(ui.from)
      }
      continue () {
        return yi(this.context.next, this.base, this.pos)
      }
    }

    function Fi(ii, ui) {
      for (let Ui = ui; Ui; Ui = Ui.parent)
        if (ii == Ui) return !0;
      return !1
    }

    function xi(ii) {
      let {
        closing: ui,
        align: Ui = !0,
        units: ei = 1
      } = ii;
      return ii => ai(ii, Ui, ei, ui)
    }

    function ai(ii, ui, Ui, ei, Ri) {
      let Wi = ii.textAfter,
        mi = Wi.match(/^\s*/)[0].length,
        li = ei && Wi.slice(mi, mi + ei.length) == ei || Ri == ii.pos + mi,
        Gi = ui ? function(ii) {
          let ui = ii.node,
            Ui = ui.childAfter(ui.from),
            ei = ui.lastChild;
          if (!Ui) return null;
          let Ri = ii.options.simulateBreak,
            Wi = ii.state.doc.lineAt(Ui.from),
            mi = null == Ri || Ri <= Wi.from ? Wi.to : Math.min(Wi.to, Ri);
          for (let li = Ui.to;;) {
            let ii = ui.childAfter(li);
            if (!ii || ii == ei) return null;
            if (!ii.type.isSkipped) {
              if (ii.from >= mi) return null;
              let ui = /^ */.exec(Wi.text.slice(Ui.to - Wi.from))[0].length;
              return {
                from: Ui.from,
                to: Ui.to + ui
              }
            }
            li = ii.to
          }
        }(ii) : null;
      return Gi ? li ? ii.column(Gi.from) : ii.column(Gi.to) : ii.baseIndent + (li ? 0 : ii.unit * Ui)
    }
    const Ai = ii => ii.baseIndent;

    function Mi() {
      let {
        except: ii,
        units: ui = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Ui => {
        let ei = ii && ii.test(Ui.textAfter);
        return Ui.baseIndent + (ei ? 0 : ui * Ui.unit)
      }
    }
    const bi = 200;

    function Ji() {
      return Wi.n.transactionFilter.of((ii => {
        if (!ii.docChanged || !ii.isUserEvent("input.type") && !ii.isUserEvent("input.complete")) return ii;
        let ui = ii.startState.languageDataAt("indentOnInput", ii.startState.selection.main.head);
        if (!ui.length) return ii;
        let Ui = ii.newDoc,
          {
            head: ei
          } = ii.newSelection.main,
          Ri = Ui.lineAt(ei);
        if (ei > Ri.from + bi) return ii;
        let Wi = Ui.sliceString(Ri.from, ei);
        if (!ui.some((ii => ii.test(Wi)))) return ii;
        let {
          state: mi
        } = ii, li = -1, Gi = [];
        for (let {
            head: Ii
          }
          of mi.selection.IP) {
          let ii = mi.doc.lineAt(Ii);
          if (ii.from == li) continue;
          li = ii.from;
          let ui = Ei(mi, ii.from);
          if (null == ui) continue;
          let Ui = /^\s*/.exec(ii.text)[0],
            ei = Hi(mi, ui);
          Ui != ei && Gi.push({
            from: ii.from,
            to: ii.from + Ui.length,
            insert: ei
          })
        }
        return Gi.length ? [ii, {
          changes: Gi,
          sequential: !0
        }] : ii
      }))
    }
    const wi = Wi.q.define(),
      Bi = new Ri.i;

    function Li(ii) {
      let ui = ii.firstChild,
        Ui = ii.lastChild;
      return ui && ui.to < Ui.from ? {
        from: ui.to,
        to: Ui.type.isError ? ii.to : Ui.from
      } : null
    }

    function Ci(ii) {
      let ui = ii.lastChild;
      return ui && ui.to == ii.to && ui.type.isError
    }

    function iu(ii, ui, Ui) {
      for (let ei of ii.facet(wi)) {
        let Ri = ei(ii, ui, Ui);
        if (Ri) return Ri
      }
      return function(ii, ui, Ui) {
        let ei = Xi(ii);
        if (ei.length < Ui) return null;
        let Ri = null;
        for (let Wi = ei.resolveStack(Ui, 1); Wi; Wi = Wi.next) {
          let mi = Wi.node;
          if (mi.to <= Ui || mi.from > Ui) continue;
          if (Ri && mi.from < ui) break;
          let li = mi.type.prop(Bi);
          if (li && (mi.to < ei.length - 50 || ei.length == ii.doc.length || !Ci(mi))) {
            let ei = li(mi, ii);
            ei && ei.from <= Ui && ei.from >= ui && ei.to > Ui && (Ri = ei)
          }
        }
        return Ri
      }(ii, ui, Ui)
    }

    function uu(ii, ui) {
      let Ui = ui.mapPos(ii.from, 1),
        ei = ui.mapPos(ii.to, -1);
      return Ui >= ei ? void 0 : {
        from: Ui,
        to: ei
      }
    }
    const Uu = Wi.D.define({
        map: uu
      }),
      eu = Wi.D.define({
        map: uu
      });

    function Ru(ii) {
      let ui = [];
      for (let {
          head: Ui
        }
        of ii.state.selection.IP) ui.some((ii => ii.from <= Ui && ii.to >= Ui)) || ui.push(ii.lineBlockAt(Ui));
      return ui
    }
    const Wu = Wi.G.define({
      create: () => mi.b.none,
      update(ii, ui) {
        ui.isUserEvent("delete") && ui.changes.iterChangedRanges(((ui, Ui) => ii = mu(ii, ui, Ui))), ii = ii.map(ui.changes);
        for (let Ui of ui.effects)
          if (Ui.is(Uu) && !Gu(ii, Ui.value.from, Ui.value.to)) {
            let {
              preparePlaceholder: ei
            } = ui.state.facet(Du), Ri = ei ? mi.b.replace({
              widget: new zu(ei(ui.state, Ui.value))
            }) : Qu;
            ii = ii.update({
              add: [Ri.range(Ui.value.from, Ui.value.to)]
            })
          } else Ui.is(eu) && (ii = ii.update({
            filter: (ii, ui) => Ui.value.from != ii || Ui.value.to != ui,
            filterFrom: Ui.value.from,
            filterTo: Ui.value.to
          }));
        return ui.selection && (ii = mu(ii, ui.selection.main.head)), ii
      },
      provide: ii => mi.i.lu.from(ii),
      toJSON(ii, ui) {
        let Ui = [];
        return ii.between(0, ui.doc.length, ((ii, ui) => {
          Ui.push(ii, ui)
        })), Ui
      },
      fromJSON(ii) {
        if (!Array.isArray(ii) || ii.length % 2) throw new RangeError("Invalid JSON for fold state");
        let ui = [];
        for (let Ui = 0; Ui < ii.length;) {
          let ei = ii[Ui++],
            Ri = ii[Ui++];
          if ("number" != typeof ei || "number" != typeof Ri) throw new RangeError("Invalid JSON for fold state");
          ui.push(Qu.range(ei, Ri))
        }
        return mi.b.set(ui, !0)
      }
    });

    function mu(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ui,
        ei = !1;
      return ii.between(ui, Ui, ((ii, Ri) => {
        ii < Ui && Ri > ui && (ei = !0)
      })), ei ? ii.update({
        filterFrom: ui,
        filterTo: Ui,
        filter: (ii, ei) => ii >= Ui || ei <= ui
      }) : ii
    }

    function lu(ii, ui, Ui) {
      var ei;
      let Ri = null;
      return null === (ei = ii.field(Wu, !1)) || void 0 === ei || ei.between(ui, Ui, ((ii, ui) => {
        (!Ri || Ri.from > ii) && (Ri = {
          from: ii,
          to: ui
        })
      })), Ri
    }

    function Gu(ii, ui, Ui) {
      let ei = !1;
      return ii.between(ui, ui, ((ii, Ri) => {
        ii == ui && Ri == Ui && (ei = !0)
      })), ei
    }

    function Iu(ii, ui) {
      return ii.field(Wu, !1) ? ui : ui.concat(Wi.D.appendConfig.of(Zu()))
    }

    function vu(ii, ui) {
      let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        ei = ii.state.doc.lineAt(ui.from).number,
        Ri = ii.state.doc.lineAt(ui.to).number;
      return mi.i.announce.of(`${ii.state.phrase(Ui?"Folded lines":"Unfolded lines")} ${ei} ${ii.state.phrase("to")} ${Ri}.`)
    }
    const Su = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ii => {
          for (let ui of Ru(ii)) {
            let Ui = iu(ii.state, ui.from, ui.to);
            if (Ui) return ii.dispatch({
              effects: Iu(ii.state, [Uu.of(Ui), vu(ii, Ui)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ii => {
          if (!ii.state.field(Wu, !1)) return !1;
          let ui = [];
          for (let Ui of Ru(ii)) {
            let ei = lu(ii.state, Ui.from, Ui.to);
            ei && ui.push(eu.of(ei), vu(ii, ei, !1))
          }
          return ui.length && ii.dispatch({
            effects: ui
          }), ui.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ii => {
          let {
            state: ui
          } = ii, Ui = [];
          for (let ei = 0; ei < ui.doc.length;) {
            let Ri = ii.lineBlockAt(ei),
              Wi = iu(ui, Ri.from, Ri.to);
            Wi && Ui.push(Uu.of(Wi)), ei = (Wi ? ii.lineBlockAt(Wi.to) : Ri).to + 1
          }
          return Ui.length && ii.dispatch({
            effects: Iu(ii.state, Ui)
          }), !!Ui.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ii => {
          let ui = ii.state.field(Wu, !1);
          if (!ui || !ui.size) return !1;
          let Ui = [];
          return ui.between(0, ii.state.doc.length, ((ii, ui) => {
            Ui.push(eu.of({
              from: ii,
              to: ui
            }))
          })), ii.dispatch({
            effects: Ui
          }), !0
        }
      }],
      Pu = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      Du = Wi.q.define({
        combine: ii => (0, Wi.X)(ii, Pu)
      });

    function Zu(ii) {
      let ui = [Wu, Ou];
      return ii && ui.push(Du.of(ii)), ui
    }

    function Xu(ii, ui) {
      let {
        state: Ui
      } = ii, ei = Ui.facet(Du), Ri = ui => {
        let Ui = ii.lineBlockAt(ii.posAtDOM(ui.target)),
          ei = lu(ii.state, Ui.from, Ui.to);
        ei && ii.dispatch({
          effects: eu.of(ei)
        }), ui.preventDefault()
      };
      if (ei.placeholderDOM) return ei.placeholderDOM(ii, Ri, ui);
      let Wi = document.createElement("span");
      return Wi.textContent = ei.placeholderText, Wi.setAttribute("aria-label", Ui.phrase("folded code")), Wi.title = Ui.phrase("unfold"), Wi.className = "cm-foldPlaceholder", Wi.onclick = Ri, Wi
    }
    const Qu = mi.b.replace({
      widget: new class extends mi.n {
        toDOM(ii) {
          return Xu(ii, null)
        }
      }
    });
    class zu extends mi.n {
      constructor(ii) {
        super(), this.value = ii
      }
      eq(ii) {
        return this.value == ii.value
      }
      toDOM(ii) {
        return Xu(ii, this.value)
      }
    }
    const Yu = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class du extends mi.j {
      constructor(ii, ui) {
        super(), this.config = ii, this.open = ui
      }
      eq(ii) {
        return this.config == ii.config && this.open == ii.open
      }
      toDOM(ii) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let ui = document.createElement("span");
        return ui.textContent = this.open ? this.config.openText : this.config.closedText, ui.title = ii.state.phrase(this.open ? "Fold line" : "Unfold line"), ui
      }
    }

    function su() {
      let ii = {
          ...Yu,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        ui = new du(ii, !0),
        Ui = new du(ii, !1),
        ei = mi.m.fromClass(class {
          constructor(ii) {
            this.from = ii.viewport.from, this.markers = this.buildMarkers(ii)
          }
          update(ui) {
            (ui.docChanged || ui.viewportChanged || ui.startState.facet(ri) != ui.state.facet(ri) || ui.startState.field(Wu, !1) != ui.state.field(Wu, !1) || Xi(ui.startState) != Xi(ui.state) || ii.foldingChanged(ui)) && (this.markers = this.buildMarkers(ui.view))
          }
          buildMarkers(ii) {
            let ei = new Wi.w;
            for (let Ri of ii.viewportLineBlocks) {
              let Wi = lu(ii.state, Ri.from, Ri.to) ? Ui : iu(ii.state, Ri.from, Ri.to) ? ui : null;
              Wi && ei.add(Ri.from, Ri.from, Wi)
            }
            return ei.finish()
          }
        }),
        {
          domEventHandlers: Ri
        } = ii;
      return [ei, (0, mi.C)({
        class: "cm-foldGutter",
        markers(ii) {
          var ui;
          return (null === (ui = ii.plugin(ei)) || void 0 === ui ? void 0 : ui.markers) || Wi.y.empty
        },
        initialSpacer: () => new du(ii, !1),
        domEventHandlers: {
          ...Ri,
          click: (ii, ui, Ui) => {
            if (Ri.click && Ri.click(ii, ui, Ui)) return !0;
            let ei = lu(ii.state, ui.from, ui.to);
            if (ei) return ii.dispatch({
              effects: eu.of(ei)
            }), !0;
            let Wi = iu(ii.state, ui.from, ui.to);
            return !!Wi && (ii.dispatch({
              effects: Uu.of(Wi)
            }), !0)
          }
        }
      }), Zu()]
    }
    const Ou = mi.i.baseTheme({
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
    class tu {
      constructor(ii, ui) {
        let Ui;

        function ei(ii) {
          let ui = Gi.b.newName();
          return (Ui || (Ui = Object.create(null)))["." + ui] = ii, ui
        }
        this.specs = ii;
        const Ri = "string" == typeof ui.all ? ui.all : ui.all ? ei(ui.all) : void 0,
          Wi = ui.scope;
        this.scope = Wi instanceof Pi ? ii => ii.prop(Ii) == Wi.data : Wi ? ii => ii == Wi : void 0, this.style = (0, li.g)(ii.map((ii => ({
          tag: ii.tag,
          class: ii.class || ei(Object.assign({}, ii, {
            tag: null
          }))
        }))), {
          all: Ri
        }).style, this.module = Ui ? new Gi.b(Ui) : null, this.themeType = ui.themeType
      }
      static define(ii, ui) {
        return new tu(ii, ui || {})
      }
    }
    const Tu = Wi.q.define(),
      qu = Wi.q.define({
        combine: ii => ii.length ? [ii[0]] : null
      });

    function hu(ii) {
      let ui = ii.facet(Tu);
      return ui.length ? ui : ii.facet(qu)
    }

    function gu(ii, ui) {
      let Ui, ei = [ku];
      return ii instanceof tu && (ii.module && ei.push(mi.i.styleModule.of(ii.module)), Ui = ii.themeType), (null === ui || void 0 === ui ? void 0 : ui.fallback) ? ei.push(qu.of(ii)) : Ui ? ei.push(Tu.computeN([mi.i.darkTheme], (ui => ui.facet(mi.i.darkTheme) == ("dark" == Ui) ? [ii] : []))) : ei.push(Tu.of(ii)), ei
    }
    class ru {
      constructor(ii) {
        this.markCache = Object.create(null), this.tree = Xi(ii.state), this.lu = this.buildDeco(ii, hu(ii.state)), this.decoratedTo = ii.viewport.to
      }
      update(ii) {
        let ui = Xi(ii.state),
          Ui = hu(ii.state),
          ei = Ui != hu(ii.startState),
          {
            viewport: Ri
          } = ii.view,
          Wi = ii.changes.mapPos(this.decoratedTo, 1);
        ui.length < Ri.to && !ei && ui.type == this.tree.type && Wi >= Ri.to ? (this.lu = this.lu.map(ii.changes), this.decoratedTo = Wi) : (ui != this.tree || ii.viewportChanged || ei) && (this.tree = ui, this.lu = this.buildDeco(ii.view, Ui), this.decoratedTo = Ri.to)
      }
      buildDeco(ii, ui) {
        if (!ui || !this.tree.length) return mi.b.none;
        let Ui = new Wi.w;
        for (let {
            from: ei,
            to: Ri
          }
          of ii.Kui)(0, li.c)(this.tree, ui, ((ii, ui, ei) => {
          Ui.add(ii, ui, this.markCache[ei] || (this.markCache[ei] = mi.b.mark({
            class: ei
          })))
        }), ei, Ri);
        return Ui.finish()
      }
    }
    const ku = Wi.s.high(mi.m.fromClass(ru, {
        lu: ii => ii.lu
      })),
      ju = tu.define([{
        tag: li.k.meta,
        color: "#404740"
      }, {
        tag: li.k.link,
        textDecoration: "underline"
      }, {
        tag: li.k.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: li.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: li.k.strong,
        fontWeight: "bold"
      }, {
        tag: li.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: li.k.keyword,
        color: "#708"
      }, {
        tag: [li.k.atom, li.k.bool, li.k.url, li.k.contentSeparator, li.k.labelName],
        color: "#219"
      }, {
        tag: [li.k.literal, li.k.inserted],
        color: "#164"
      }, {
        tag: [li.k.string, li.k.deleted],
        color: "#a11"
      }, {
        tag: [li.k.regexp, li.k.escape, li.k.special(li.k.string)],
        color: "#e40"
      }, {
        tag: li.k.definition(li.k.variableName),
        color: "#00f"
      }, {
        tag: li.k.local(li.k.variableName),
        color: "#30a"
      }, {
        tag: [li.k.typeName, li.k.namespace],
        color: "#085"
      }, {
        tag: li.k.className,
        color: "#167"
      }, {
        tag: [li.k.special(li.k.variableName), li.k.macroName],
        color: "#256"
      }, {
        tag: li.k.definition(li.k.propertyName),
        color: "#00c"
      }, {
        tag: li.k.comment,
        color: "#940"
      }, {
        tag: li.k.invalid,
        color: "#f00"
      }]),
      nu = mi.i.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      Vu = 1e4,
      Hu = "()[]{}",
      Eu = Wi.q.define({
        combine: ii => (0, Wi.X)(ii, {
          afterCursor: !0,
          brackets: Hu,
          maxScanDistance: Vu,
          renderMatch: yu
        })
      }),
      fu = mi.b.mark({
        class: "cm-matchingBracket"
      }),
      Nu = mi.b.mark({
        class: "cm-nonmatchingBracket"
      });

    function yu(ii) {
      let ui = [],
        Ui = ii.matched ? fu : Nu;
      return ui.push(Ui.range(ii.start.from, ii.start.to)), ii.end && ui.push(Ui.range(ii.end.from, ii.end.to)), ui
    }

    function Ku(ii) {
      let ui = [],
        Ui = ii.facet(Eu);
      for (let ei of ii.selection.IP) {
        if (!ei.empty) continue;
        let Ri = Au(ii, ei.head, -1, Ui) || ei.head > 0 && Au(ii, ei.head - 1, 1, Ui) || Ui.afterCursor && (Au(ii, ei.head, 1, Ui) || ei.head < ii.doc.length && Au(ii, ei.head + 1, -1, Ui));
        Ri && (ui = ui.concat(Ui.renderMatch(Ri, ii)))
      }
      return mi.b.set(ui, !0)
    }
    const cu = [mi.m.fromClass(class {
      constructor(ii) {
        this.paused = !1, this.lu = Ku(ii.state)
      }
      update(ii) {
        (ii.docChanged || ii.selectionSet || this.paused) && (ii.view.composing ? (this.lu = this.lu.map(ii.changes), this.paused = !0) : (this.lu = Ku(ii.state), this.paused = !1))
      }
    }, {
      lu: ii => ii.lu
    }), nu];

    function ou() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Eu.of(ii), cu]
    }
    const Fu = new Ri.i;

    function xu(ii, ui, Ui) {
      let ei = ii.prop(ui < 0 ? Ri.i.openedBy : Ri.i.closedBy);
      if (ei) return ei;
      if (1 == ii.name.length) {
        let ei = Ui.indexOf(ii.name);
        if (ei > -1 && ei % 2 == (ui < 0 ? 1 : 0)) return [Ui[ei + ui]]
      }
      return null
    }

    function au(ii) {
      let ui = ii.type.prop(Fu);
      return ui ? ui(ii.node) : ii
    }

    function Au(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Ri = ei.maxScanDistance || Vu,
        Wi = ei.brackets || Hu,
        mi = Xi(ii),
        li = mi.resolveInner(ui, Ui);
      for (let Gi = li; Gi; Gi = Gi.parent) {
        let ei = xu(Gi.type, Ui, Wi);
        if (ei && Gi.from < Gi.to) {
          let Ri = au(Gi);
          if (Ri && (Ui > 0 ? ui >= Ri.from && ui < Ri.to : ui > Ri.from && ui <= Ri.to)) return Mu(ii, ui, Ui, Gi, Ri, ei, Wi)
        }
      }
      return function(ii, ui, Ui, ei, Ri, Wi, mi) {
        if (Ui < 0 ? !ui : ui == ii.doc.length) return null;
        let li = Ui < 0 ? ii.sliceDoc(ui - 1, ui) : ii.sliceDoc(ui, ui + 1),
          Gi = mi.indexOf(li);
        if (Gi < 0 || Gi % 2 == 0 != Ui > 0) return null;
        let Ii = {
            from: Ui < 0 ? ui - 1 : ui,
            to: Ui > 0 ? ui + 1 : ui
          },
          vi = ii.doc.iterRange(ui, Ui > 0 ? ii.doc.length : 0),
          Si = 0;
        for (let Pi = 0; !vi.next().done && Pi <= Wi;) {
          let ii = vi.value;
          Ui < 0 && (Pi += ii.length);
          let Wi = ui + Pi * Ui;
          for (let ui = Ui > 0 ? 0 : ii.length - 1, li = Ui > 0 ? ii.length : -1; ui != li; ui += Ui) {
            let li = mi.indexOf(ii[ui]);
            if (!(li < 0 || ei.resolveInner(Wi + ui, 1).type != Ri))
              if (li % 2 == 0 == Ui > 0) Si++;
              else {
                if (1 == Si) return {
                  start: Ii,
                  end: {
                    from: Wi + ui,
                    to: Wi + ui + 1
                  },
                  matched: li >> 1 == Gi >> 1
                };
                Si--
              }
          }
          Ui > 0 && (Pi += ii.length)
        }
        return vi.done ? {
          start: Ii,
          matched: !1
        } : null
      }(ii, ui, Ui, mi, li.type, Ri, Wi)
    }

    function Mu(ii, ui, Ui, ei, Ri, Wi, mi) {
      let li = ei.parent,
        Gi = {
          from: Ri.from,
          to: Ri.to
        },
        Ii = 0,
        vi = null === li || void 0 === li ? void 0 : li.cursor();
      if (vi && (Ui < 0 ? vi.childBefore(ei.from) : vi.childAfter(ei.to)))
        do {
          if (Ui < 0 ? vi.to <= ei.from : vi.from >= ei.to) {
            if (0 == Ii && Wi.indexOf(vi.type.name) > -1 && vi.from < vi.to) {
              let ii = au(vi);
              return {
                start: Gi,
                end: ii ? {
                  from: ii.from,
                  to: ii.to
                } : void 0,
                matched: !0
              }
            }
            if (xu(vi.type, Ui, mi)) Ii++;
            else if (xu(vi.type, -Ui, mi)) {
              if (0 == Ii) {
                let ii = au(vi);
                return {
                  start: Gi,
                  end: ii && ii.from < ii.to ? {
                    from: ii.from,
                    to: ii.to
                  } : void 0,
                  matched: !1
                }
              }
              Ii--
            }
          }
        } while (Ui < 0 ? vi.prevSibling() : vi.nextSibling());
      return {
        start: Gi,
        matched: !1
      }
    }
    const bu = Object.create(null),
      Ju = [Ri.o.none],
      wu = [],
      Bu = Object.create(null),
      pu = Object.create(null);
    for (let [iU, uU] of [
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
      ]) pu[iU] = Cu(bu, uU);

    function Lu(ii, ui) {
      wu.indexOf(ii) > -1 || (wu.push(ii), console.warn(ui))
    }

    function Cu(ii, ui) {
      let Ui = [];
      for (let Ri of ui.split(" ")) {
        let ui = [];
        for (let Ui of Ri.split(".")) {
          let ei = ii[Ui] || li.k[Ui];
          ei ? "function" == typeof ei ? ui.length ? ui = ui.map(ei) : Lu(Ui, `Modifier ${Ui} used at start of tag`) : ui.length ? Lu(Ui, `Tag ${Ui} used as modifier`) : ui = Array.isArray(ei) ? ei : [ei] : Lu(Ui, `Unknown highlighting tag ${Ui}`)
        }
        for (let ii of ui) Ui.push(ii)
      }
      if (!Ui.length) return 0;
      let ei = ui.replace(/ /g, "_"),
        Wi = ei + " " + Ui.map((ii => ii.id)),
        mi = Bu[Wi];
      if (mi) return mi.id;
      let Gi = Bu[Wi] = Ri.o.define({
        id: Ju.length,
        name: ei,
        props: [(0, li.d)({
          [ei]: Ui
        })]
      });
      return Ju.push(Gi), Gi.id
    }
    mi.f.RTL, mi.f.LTR
  },
  54805: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => di,
      g: () => Ti
    });
    var ei = Ui(54755),
      Ri = Ui(54751),
      Wi = Ui(54773);
    class mi {
      constructor(ii, ui, Ui) {
        this.from = ii, this.to = ui, this.diagnostic = Ui
      }
    }
    class li {
      constructor(ii, ui, Ui) {
        this.diagnostics = ii, this.panel = ui, this.selected = Ui
      }
      static init(ii, ui, Ui) {
        let Wi = Ui.facet(Oi).markerFilter;
        Wi && (ii = Wi(ii, Ui));
        let mi = ii.slice().sort(((ii, ui) => ii.from - ui.from || ii.to - ui.to)),
          Ii = new Ri.w,
          vi = [],
          Si = 0,
          Pi = Ui.doc.iter(),
          Di = 0,
          Zi = Ui.doc.length;
        for (let Ri = 0;;) {
          let ii, ui, Ui = Ri == mi.length ? null : mi[Ri];
          if (!Ui && !vi.length) break;
          if (vi.length) ii = Si, ui = vi.reduce(((ii, ui) => Math.min(ii, ui.to)), Ui && Ui.from > ii ? Ui.from : 1e8);
          else {
            if (ii = Ui.from, ii > Zi) break;
            ui = Ui.to, vi.push(Ui), Ri++
          }
          for (; Ri < mi.length;) {
            let Ui = mi[Ri];
            if (Ui.from != ii || !(Ui.to > Ui.from || Ui.to == ii)) {
              ui = Math.min(Ui.from, ui);
              break
            }
            vi.push(Ui), Ri++, ui = Math.min(Ui.to, ui)
          }
          ui = Math.min(ui, Zi);
          let Wi = !1;
          if (vi.some((Ui => Ui.from == ii && (Ui.to == ui || ui == Zi))) && (Wi = ii == ui, !Wi && ui - ii < 10)) {
            let Ui = ii - (Di + Pi.value.length);
            Ui > 0 && (Pi.next(Ui), Di = ii);
            for (let ei = ii;;) {
              if (ei >= ui) {
                Wi = !0;
                break
              }
              if (!Pi.lineBreak && Di + Pi.value.length > ei) break;
              ei = Di + Pi.value.length, Di += Pi.value.length, Pi.next()
            }
          }
          let li = fi(vi);
          if (Wi) Ii.add(ii, ii, ei.b.widget({
            widget: new ri(li),
            diagnostics: vi.slice()
          }));
          else {
            let Ui = vi.reduce(((ii, ui) => ui.markClass ? ii + " " + ui.markClass : ii), "");
            Ii.add(ii, ui, ei.b.mark({
              class: "cm-lintRange cm-lintRange-" + li + Ui,
              diagnostics: vi.slice(),
              inclusiveEnd: vi.some((ii => ii.to > ui))
            }))
          }
          if (Si = ui, Si == Zi) break;
          for (let ei = 0; ei < vi.length; ei++) vi[ei].to <= Si && vi.splice(ei--, 1)
        }
        let Xi = Ii.finish();
        return new li(Xi, ui, Gi(Xi))
      }
    }

    function Gi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        ei = null;
      return ii.between(Ui, 1e9, ((ii, Ui, Ri) => {
        let {
          spec: Wi
        } = Ri;
        if (!(ui && Wi.diagnostics.indexOf(ui) < 0))
          if (ei) {
            if (Wi.diagnostics.indexOf(ei.diagnostic) < 0) return !1;
            ei = new mi(ei.from, Ui, ei.diagnostic)
          } else ei = new mi(ii, Ui, ui || Wi.diagnostics[0])
      })), ei
    }

    function Ii(ii, ui) {
      let Ui = ui.pos,
        ei = ui.end || Ui,
        Ri = ii.state.facet(Oi).hideOn(ii, Ui, ei);
      if (null != Ri) return Ri;
      let Wi = ii.startState.doc.lineAt(ui.pos);
      return !(!ii.effects.some((ii => ii.is(Si))) && !ii.changes.touchesRange(Wi.from, Math.max(Wi.to, ei)))
    }

    function vi(ii, ui) {
      return ii.field(Zi, !1) ? ui : ui.concat(Ri.D.appendConfig.of(Ni))
    }
    const Si = Ri.D.define(),
      Pi = Ri.D.define(),
      Di = Ri.D.define(),
      Zi = Ri.G.define({
        create: () => new li(ei.b.none, null, null),
        update(ii, ui) {
          if (ui.docChanged && ii.diagnostics.size) {
            let Ui = ii.diagnostics.map(ui.changes),
              ei = null,
              Ri = ii.panel;
            if (ii.selected) {
              let Ri = ui.changes.mapPos(ii.selected.from, 1);
              ei = Gi(Ui, ii.selected.diagnostic, Ri) || Gi(Ui, null, Ri)
            }!Ui.size && Ri && ui.state.facet(Oi).autoPanel && (Ri = null), ii = new li(Ui, Ri, ei)
          }
          for (let Ui of ui.effects)
            if (Ui.is(Si)) {
              let ei = ui.state.facet(Oi).autoPanel ? Ui.value.length ? ji.open : null : ii.panel;
              ii = li.init(Ui.value, ei, ui.state)
            } else Ui.is(Pi) ? ii = new li(ii.diagnostics, Ui.value ? ji.open : null, ii.selected) : Ui.is(Di) && (ii = new li(ii.diagnostics, ii.panel, Ui.value));
          return ii
        },
        provide: ii => [ei.db.from(ii, (ii => ii.panel)), ei.i.lu.from(ii, (ii => ii.diagnostics))]
      });
    const Xi = ei.b.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Qi(ii, ui, Ui) {
      let ei, {
          diagnostics: Ri
        } = ii.state.field(Zi),
        Wi = -1,
        mi = -1;
      Ri.between(ui - (Ui < 0 ? 1 : 0), ui + (Ui > 0 ? 1 : 0), ((ii, Ri, li) => {
        let {
          spec: Gi
        } = li;
        if (ui >= ii && ui <= Ri && (ii == Ri || (ui > ii || Ui > 0) && (ui < Ri || Ui < 0))) return ei = Gi.diagnostics, Wi = ii, mi = Ri, !1
      }));
      let li = ii.state.facet(Oi).tooltipFilter;
      return ei && li && (ei = li(ei, ii.state)), ei ? {
        pos: Wi,
        end: mi,
        above: ii.state.doc.lineAt(Wi).to < mi,
        create: () => ({
          dom: zi(ii, ei)
        })
      } : null
    }

    function zi(ii, ui) {
      return (0, Wi.e)("ul", {
        class: "cm-tooltip-lint"
      }, ui.map((ui => gi(ii, ui, !1))))
    }
    const Yi = ii => {
        let ui = ii.state.field(Zi, !1);
        return !(!ui || !ui.panel) && (ii.dispatch({
          effects: Pi.of(!1)
        }), !0)
      },
      di = [{
        key: "Mod-Shift-m",
        run: ii => {
          let ui = ii.state.field(Zi, !1);
          ui && ui.panel || ii.dispatch({
            effects: vi(ii.state, [Pi.of(!0)])
          });
          let Ui = (0, ei.v)(ii, ji.open);
          return Ui && Ui.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ii => {
          let ui = ii.state.field(Zi, !1);
          if (!ui) return !1;
          let Ui = ii.state.selection.main,
            ei = Gi(ui.diagnostics, null, Ui.to + 1);
          return !(!ei && (ei = Gi(ui.diagnostics, null, 0), !ei || ei.from == Ui.from && ei.to == Ui.to)) && (ii.dispatch({
            selection: {
              anchor: ei.from,
              head: ei.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      si = ei.m.fromClass(class {
        constructor(ii) {
          this.view = ii, this.timeout = -1, this.set = !0;
          let {
            delay: ui
          } = ii.state.facet(Oi);
          this.lintTime = Date.now() + ui, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, ui)
        }
        run() {
          clearTimeout(this.timeout);
          let ii = Date.now();
          if (ii < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - ii);
          else {
            this.set = !1;
            let {
              state: ii
            } = this.view, {
              sources: ui
            } = ii.facet(Oi);
            ui.length && function(ii, ui, Ui) {
              let ei = [],
                Ri = -1;
              for (let Wi of ii) Wi.then((Ui => {
                ei.push(Ui), clearTimeout(Ri), ei.length == ii.length ? ui(ei) : Ri = setTimeout((() => ui(ei)), 200)
              }), Ui)
            }(ui.map((ii => Promise.resolve(ii(this.view)))), (ui => {
              this.view.state.doc == ii.doc && this.view.dispatch(function(ii, ui) {
                return {
                  effects: vi(ii, [Si.of(ui)])
                }
              }(this.view.state, ui.reduce(((ii, ui) => ii.concat(ui)))))
            }), (ii => {
              (0, ei.R)(this.view.state, ii)
            }))
          }
        }
        update(ii) {
          let ui = ii.state.facet(Oi);
          (ii.docChanged || ui != ii.startState.facet(Oi) || ui.needsRefresh && ui.needsRefresh(ii)) && (this.lintTime = Date.now() + ui.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, ui.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Oi = Ri.q.define({
      combine: ii => ({
        sources: ii.map((ii => ii.source)).filter((ii => null != ii)),
        ...(0, Ri.X)(ii.map((ii => ii.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: ti,
          tooltipFilter: ti,
          needsRefresh: (ii, ui) => ii ? ui ? Ui => ii(Ui) || ui(Ui) : ii : ui,
          hideOn: (ii, ui) => ii ? ui ? (Ui, ei, Ri) => ii(Ui, ei, Ri) || ui(Ui, ei, Ri) : ii : ui,
          autoPanel: (ii, ui) => ii || ui
        })
      })
    });

    function ti(ii, ui) {
      return ii ? ui ? (Ui, ei) => ui(ii(Ui, ei), ei) : ii : ui
    }

    function Ti(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Oi.of({
        source: ii,
        config: ui
      }), si, Ni]
    }

    function qi(ii) {
      let ui = [];
      if (ii) ii: for (let {
          name: Ui
        }
        of ii) {
        for (let ii = 0; ii < Ui.length; ii++) {
          let ei = Ui[ii];
          if (/[a-zA-Z]/.test(ei) && !ui.some((ii => ii.toLowerCase() == ei.toLowerCase()))) {
            ui.push(ei);
            continue ii
          }
        }
        ui.push("")
      }
      return ui
    }

    function gi(ii, ui, Ui) {
      var ei;
      let Ri = Ui ? qi(ui.actions) : [];
      return (0, Wi.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + ui.severity
      }, (0, Wi.e)("span", {
        class: "cm-diagnosticText"
      }, ui.renderMessage ? ui.renderMessage(ii) : ui.message), null === (ei = ui.actions) || void 0 === ei ? void 0 : ei.map(((Ui, ei) => {
        let mi = !1,
          li = ei => {
            if (ei.preventDefault(), mi) return;
            mi = !0;
            let Ri = Gi(ii.state.field(Zi).diagnostics, ui);
            Ri && Ui.apply(ii, Ri.from, Ri.to)
          },
          {
            name: Ii
          } = Ui,
          vi = Ri[ei] ? Ii.indexOf(Ri[ei]) : -1,
          Si = vi < 0 ? Ii : [Ii.slice(0, vi), (0, Wi.e)("u", Ii.slice(vi, vi + 1)), Ii.slice(vi + 1)],
          Pi = Ui.markClass ? " " + Ui.markClass : "";
        return (0, Wi.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + Pi,
          onclick: li,
          onmousedown: li,
          "aria-label": ` Action: ${Ii}${vi<0?"":` (access key "${Ri[ei]})"`}.`
        }, Si)
      })), ui.source && (0, Wi.e)("div", {
        class: "cm-diagnosticSource"
      }, ui.source))
    }
    class ri extends ei.n {
      constructor(ii) {
        super(), this.sev = ii
      }
      eq(ii) {
        return ii.sev == this.sev
      }
      toDOM() {
        return (0, Wi.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class ki {
      constructor(ii, ui) {
        this.diagnostic = ui, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = gi(ii, ui, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class ji {
      constructor(ii) {
        this.view = ii, this.items = [];
        this.list = (0, Wi.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: ui => {
            if (!(ui.ctrlKey || ui.altKey || ui.metaKey)) {
              if (27 == ui.keyCode) Yi(this.view), this.view.focus();
              else if (38 == ui.keyCode || 33 == ui.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == ui.keyCode || 34 == ui.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == ui.keyCode) this.moveSelection(0);
              else if (35 == ui.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == ui.keyCode) this.view.focus();
              else {
                if (!(ui.keyCode >= 65 && ui.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Ui
                  } = this.items[this.selectedIndex], ei = qi(Ui.actions);
                  for (let Ri = 0; Ri < ei.length; Ri++)
                    if (ei[Ri].toUpperCase().charCodeAt(0) == ui.keyCode) {
                      let ui = Gi(this.view.state.field(Zi).diagnostics, Ui);
                      ui && Ui.actions[Ri].apply(ii, ui.from, ui.to)
                    }
                }
              }
              ui.preventDefault()
            }
          },
          onclick: ii => {
            for (let ui = 0; ui < this.items.length; ui++) this.items[ui].dom.contains(ii.target) && this.moveSelection(ui)
          }
        }), this.dom = (0, Wi.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Wi.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => Yi(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ii = this.view.state.field(Zi).selected;
        if (!ii) return -1;
        for (let ui = 0; ui < this.items.length; ui++)
          if (this.items[ui].diagnostic == ii.diagnostic) return ui;
        return -1
      }
      update() {
        let {
          diagnostics: ii,
          selected: ui
        } = this.view.state.field(Zi), Ui = 0, ei = !1, Ri = null, Wi = new Set;
        for (ii.between(0, this.view.state.doc.length, ((ii, mi, li) => {
            let {
              spec: Gi
            } = li;
            for (let Ii of Gi.diagnostics) {
              if (Wi.has(Ii)) continue;
              Wi.add(Ii);
              let ii, mi = -1;
              for (let ui = Ui; ui < this.items.length; ui++)
                if (this.items[ui].diagnostic == Ii) {
                  mi = ui;
                  break
                } mi < 0 ? (ii = new ki(this.view, Ii), this.items.splice(Ui, 0, ii), ei = !0) : (ii = this.items[mi], mi > Ui && (this.items.splice(Ui, mi - Ui), ei = !0)), ui && ii.diagnostic == ui.diagnostic ? ii.dom.hasAttribute("aria-selected") || (ii.dom.setAttribute("aria-selected", "true"), Ri = ii) : ii.dom.hasAttribute("aria-selected") && ii.dom.removeAttribute("aria-selected"), Ui++
            }
          })); Ui < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) ei = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new ki(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), ei = !0), Ri ? (this.list.setAttribute("aria-activedescendant", Ri.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Ri.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ii => {
            let {
              sel: ui,
              panel: Ui
            } = ii, ei = Ui.height / this.list.offsetHeight;
            ui.top < Ui.top ? this.list.scrollTop -= (Ui.top - ui.top) / ei : ui.bottom > Ui.bottom && (this.list.scrollTop += (ui.bottom - Ui.bottom) / ei)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), ei && this.sync()
      }
      sync() {
        let ii = this.list.firstChild;

        function ui() {
          let ui = ii;
          ii = ui.nextSibling, ui.remove()
        }
        for (let Ui of this.items)
          if (Ui.dom.parentNode == this.list) {
            for (; ii != Ui.dom;) ui();
            ii = Ui.dom.nextSibling
          } else this.list.insertBefore(Ui.dom, ii);
        for (; ii;) ui()
      }
      moveSelection(ii) {
        if (this.selectedIndex < 0) return;
        let ui = Gi(this.view.state.field(Zi).diagnostics, this.items[ii].diagnostic);
        ui && this.view.dispatch({
          selection: {
            anchor: ui.from,
            head: ui.to
          },
          scrollIntoView: !0,
          effects: Di.of(ui)
        })
      }
      static open(ii) {
        return new ji(ii)
      }
    }

    function ni(ii) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ii)}</svg>')`
    }

    function Vi(ii) {
      return ni(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ii}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Hi = ei.i.baseTheme({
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
        backgroundImage: Vi("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Vi("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Vi("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Vi("#66d")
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

    function Ei(ii) {
      return "error" == ii ? 4 : "warning" == ii ? 3 : "info" == ii ? 2 : 1
    }

    function fi(ii) {
      let ui = "hint",
        Ui = 1;
      for (let ei of ii) {
        let ii = Ei(ei.severity);
        ii > Ui && (Ui = ii, ui = ei.severity)
      }
      return ui
    }
    ei.j;
    const Ni = [Zi, ei.i.lu.compute([Zi], (ii => {
      let {
        selected: ui,
        panel: Ui
      } = ii.field(Zi);
      return ui && Ui && ui.from != ui.to ? ei.b.set([Xi.range(ui.from, ui.to)]) : ei.b.none
    })), (0, ei.K)(Qi, {
      hideOn: Ii
    }), Hi]
  },
  54798: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => iu,
      e: () => zi,
      h: () => uu
    });
    var ei = Ui(54755),
      Ri = Ui(54751),
      Wi = Ui(54773);
    const mi = "function" == typeof String.prototype.normalize ? ii => ii.normalize("NFKD") : ii => ii;
    class li {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ii.length,
          Ri = arguments.length > 4 ? arguments[4] : void 0,
          Wi = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Wi, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ii.iterRange(Ui, ei), this.bufferStart = Ui, this.normalize = Ri ? ii => Ri(mi(ii)) : mi, this.query = this.normalize(ui)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Ri.P)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ii = this.peek();
          if (ii < 0) return this.done = !0, this;
          let ui = (0, Ri.eb)(ii),
            Ui = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Ri.T)(ii);
          let ei = this.normalize(ui);
          if (ei.length)
            for (let Ri = 0, Wi = Ui;; Ri++) {
              let ii = ei.charCodeAt(Ri),
                mi = this.match(ii, Wi, this.bufferPos + this.bufferStart);
              if (Ri == ei.length - 1) {
                if (mi) return this.value = mi, this;
                break
              }
              Wi == Ui && Ri < ui.length && ui.charCodeAt(Ri) == ii && Wi++
            }
        }
      }
      match(ii, ui, Ui) {
        let ei = null;
        for (let Ri = 0; Ri < this.matches.length; Ri += 2) {
          let ui = this.matches[Ri],
            Wi = !1;
          this.query.charCodeAt(ui) == ii && (ui == this.query.length - 1 ? ei = {
            from: this.matches[Ri + 1],
            to: Ui
          } : (this.matches[Ri]++, Wi = !0)), Wi || (this.matches.splice(Ri, 2), Ri -= 2)
        }
        return this.query.charCodeAt(0) == ii && (1 == this.query.length ? ei = {
          from: ui,
          to: Ui
        } : this.matches.push(1, ui)), ei && this.test && !this.test(ei.from, ei.to, this.buffer, this.bufferStart) && (ei = null), ei
      }
    }
    "undefined" != typeof Symbol && (li.prototype[Symbol.iterator] = function() {
      return this
    });
    const Gi = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Ii = "gm" + (null == /x/.unicode ? "" : "u");
    class vi {
      constructor(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ii.length;
        if (this.text = ii, this.to = Ri, this.curLine = "", this.done = !1, this.value = Gi, /\\[sWDnr]|\n|\r|\[\^/.test(ui)) return new Di(ii, ui, Ui, ei, Ri);
        this.re = new RegExp(ui, Ii + ((null === Ui || void 0 === Ui ? void 0 : Ui.ignoreCase) ? "i" : "")), this.test = null === Ui || void 0 === Ui ? void 0 : Ui.test, this.iter = ii.iter();
        let Wi = ii.lineAt(ei);
        this.curLineStart = Wi.from, this.matchPos = Zi(ii, ei), this.getLine(this.curLineStart)
      }
      getLine(ii) {
        this.iter.next(ii), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let ii = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = ii;
          let ui = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (ui) {
            let Ui = this.curLineStart + ui.index,
              ei = Ui + ui[0].length;
            if (this.matchPos = Zi(this.text, ei + (Ui == ei ? 1 : 0)), Ui == this.curLineStart + this.curLine.length && this.nextLine(), (Ui < ei || Ui > this.value.to) && (!this.test || this.test(Ui, ei, ui))) return this.value = {
              from: Ui,
              to: ei,
              match: ui
            }, this;
            ii = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), ii = 0
          }
        }
      }
    }
    const Si = new WeakMap;
    class Pi {
      constructor(ii, ui) {
        this.from = ii, this.text = ui
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ii, ui, Ui) {
        let ei = Si.get(ii);
        if (!ei || ei.from >= Ui || ei.to <= ui) {
          let ei = new Pi(ui, ii.sliceString(ui, Ui));
          return Si.set(ii, ei), ei
        }
        if (ei.from == ui && ei.to == Ui) return ei;
        let {
          text: Ri,
          from: Wi
        } = ei;
        return Wi > ui && (Ri = ii.sliceString(ui, Wi) + Ri, Wi = ui), ei.to < Ui && (Ri += ii.sliceString(ei.to, Ui)), Si.set(ii, new Pi(Wi, Ri)), new Pi(ui, Ri.slice(ui - Wi, Ui - Wi))
      }
    }
    class Di {
      constructor(ii, ui, Ui, ei, Ri) {
        this.text = ii, this.to = Ri, this.done = !1, this.value = Gi, this.matchPos = Zi(ii, ei), this.re = new RegExp(ui, Ii + ((null === Ui || void 0 === Ui ? void 0 : Ui.ignoreCase) ? "i" : "")), this.test = null === Ui || void 0 === Ui ? void 0 : Ui.test, this.flat = Pi.get(ii, ei, this.chunkEnd(ei + 5e3))
      }
      chunkEnd(ii) {
        return ii >= this.to ? this.to : this.text.lineAt(ii).to
      }
      next() {
        for (;;) {
          let ii = this.re.lastIndex = this.matchPos - this.flat.from,
            ui = this.re.exec(this.flat.text);
          if (ui && !ui[0] && ui.index == ii && (this.re.lastIndex = ii + 1, ui = this.re.exec(this.flat.text)), ui) {
            let ii = this.flat.from + ui.index,
              Ui = ii + ui[0].length;
            if ((this.flat.to >= this.to || ui.index + ui[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ii, Ui, ui))) return this.value = {
              from: ii,
              to: Ui,
              match: ui
            }, this.matchPos = Zi(this.text, Ui + (ii == Ui ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = Pi.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Zi(ii, ui) {
      if (ui >= ii.length) return ui;
      let Ui, ei = ii.lineAt(ui);
      for (; ui < ei.to && (Ui = ei.text.charCodeAt(ui - ei.from)) >= 56320 && Ui < 57344;) ui++;
      return ui
    }
    "undefined" != typeof Symbol && (vi.prototype[Symbol.iterator] = Di.prototype[Symbol.iterator] = function() {
      return this
    });
    const Xi = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Qi = Ri.q.define({
        combine: ii => (0, Ri.X)(ii, Xi, {
          highlightWordAroundCursor: (ii, ui) => ii || ui,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function zi(ii) {
      let ui = [ti, Oi];
      return ii && ui.push(Qi.of(ii)), ui
    }
    const Yi = ei.b.mark({
        class: "cm-selectionMatch"
      }),
      di = ei.b.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function si(ii, ui, Ui, ei) {
      return (0 == Ui || ii(ui.sliceDoc(Ui - 1, Ui)) != Ri.h.Word) && (ei == ui.doc.length || ii(ui.sliceDoc(ei, ei + 1)) != Ri.h.Word)
    }
    const Oi = ei.m.fromClass(class {
        constructor(ii) {
          this.lu = this.getDeco(ii)
        }
        update(ii) {
          (ii.selectionSet || ii.docChanged || ii.viewportChanged) && (this.lu = this.getDeco(ii.view))
        }
        getDeco(ii) {
          let ui = ii.state.facet(Qi),
            {
              state: Ui
            } = ii,
            Wi = Ui.selection;
          if (Wi.IP.length > 1) return ei.b.none;
          let mi, Gi = Wi.main,
            Ii = null;
          if (Gi.empty) {
            if (!ui.highlightWordAroundCursor) return ei.b.none;
            let ii = Ui.wordAt(Gi.head);
            if (!ii) return ei.b.none;
            Ii = Ui.charCategorizer(Gi.head), mi = Ui.sliceDoc(ii.from, ii.to)
          } else {
            let ii = Gi.to - Gi.from;
            if (ii < ui.minSelectionLength || ii > 200) return ei.b.none;
            if (ui.wholeWords) {
              if (mi = Ui.sliceDoc(Gi.from, Gi.to), Ii = Ui.charCategorizer(Gi.head), !si(Ii, Ui, Gi.from, Gi.to) || ! function(ii, ui, Ui, ei) {
                  return ii(ui.sliceDoc(Ui, Ui + 1)) == Ri.h.Word && ii(ui.sliceDoc(ei - 1, ei)) == Ri.h.Word
                }(Ii, Ui, Gi.from, Gi.to)) return ei.b.none
            } else if (mi = Ui.sliceDoc(Gi.from, Gi.to), !mi) return ei.b.none
          }
          let vi = [];
          for (let Ri of ii.Kui) {
            let ii = new li(Ui.doc, mi, Ri.from, Ri.to);
            for (; !ii.next().done;) {
              let {
                from: Ri,
                to: Wi
              } = ii.value;
              if ((!Ii || si(Ii, Ui, Ri, Wi)) && (Gi.empty && Ri <= Gi.from && Wi >= Gi.to ? vi.push(di.range(Ri, Wi)) : (Ri >= Gi.to || Wi <= Gi.from) && vi.push(Yi.range(Ri, Wi)), vi.length > ui.maxMatches)) return ei.b.none
            }
          }
          return ei.b.set(vi)
        }
      }, {
        lu: ii => ii.lu
      }),
      ti = ei.i.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Ti = Ri.q.define({
      combine: ii => (0, Ri.X)(ii, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ii => new Uu(ii),
        scrollToMatch: ii => ei.i.scrollIntoView(ii)
      })
    });
    class qi {
      constructor(ii) {
        this.search = ii.search, this.caseSensitive = !!ii.caseSensitive, this.literal = !!ii.literal, this.regexp = !!ii.regexp, this.replace = ii.replace || "", this.valid = !!this.search && (!this.regexp || function(ii) {
          try {
            return new RegExp(ii, Ii), !0
          } catch (ui) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ii.wholeWord, this.test = ii.test
      }
      unquote(ii) {
        return this.literal ? ii : ii.replace(/\\([nrt\\])/g, ((ii, ui) => "n" == ui ? "\n" : "r" == ui ? "\r" : "t" == ui ? "\t" : "\\"))
      }
      eq(ii) {
        return this.search == ii.search && this.replace == ii.replace && this.caseSensitive == ii.caseSensitive && this.regexp == ii.regexp && this.wholeWord == ii.wholeWord && this.test == ii.test
      }
      create() {
        return this.regexp ? new Hi(this) : new ki(this)
      }
      getCursor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ui = arguments.length > 2 ? arguments[2] : void 0,
          ei = ii.doc ? ii : Ri.n.create({
            doc: ii
          });
        return null == Ui && (Ui = ei.doc.length), this.regexp ? ji(this, ei, ui, Ui) : ri(this, ei, ui, Ui)
      }
    }
    class gi {
      constructor(ii) {
        this.spec = ii
      }
    }

    function ri(ii, ui, Ui, ei) {
      let Wi;
      var mi, Gi;
      return ii.wholeWord && (mi = ui.doc, Gi = ui.charCategorizer(ui.selection.main.head), Wi = (ii, ui, Ui, ei) => ((ei > ii || ei + Ui.length < ui) && (ei = Math.max(0, ii - 2), Ui = mi.sliceString(ei, Math.min(mi.length, ui + 2))), (Gi(ni(Ui, ii - ei)) != Ri.h.Word || Gi(Vi(Ui, ii - ei)) != Ri.h.Word) && (Gi(Vi(Ui, ui - ei)) != Ri.h.Word || Gi(ni(Ui, ui - ei)) != Ri.h.Word))), ii.test && (Wi = function(ii, ui, Ui) {
        return (ei, Ri, Wi, mi) => {
          if (Ui && !Ui(ei, Ri, Wi, mi)) return !1;
          let li = ei >= mi && Ri <= mi + Wi.length ? Wi.slice(ei - mi, Ri - mi) : ui.doc.sliceString(ei, Ri);
          return ii(li, ui, ei, Ri)
        }
      }(ii.test, ui, Wi)), new li(ui.doc, ii.unquoted, Ui, ei, ii.caseSensitive ? void 0 : ii => ii.toLowerCase(), Wi)
    }
    class ki extends gi {
      constructor(ii) {
        super(ii)
      }
      nextMatch(ii, ui, Ui) {
        let ei = ri(this.spec, ii, Ui, ii.doc.length).nextOverlapping();
        if (ei.done) {
          let Ui = Math.min(ii.doc.length, ui + this.spec.unquoted.length);
          ei = ri(this.spec, ii, 0, Ui).nextOverlapping()
        }
        return ei.done || ei.value.from == ui && ei.value.to == Ui ? null : ei.value
      }
      prevMatchInRange(ii, ui, Ui) {
        for (let ei = Ui;;) {
          let Ui = Math.max(ui, ei - 1e4 - this.spec.unquoted.length),
            Ri = ri(this.spec, ii, Ui, ei),
            Wi = null;
          for (; !Ri.nextOverlapping().done;) Wi = Ri.value;
          if (Wi) return Wi;
          if (Ui == ui) return null;
          ei -= 1e4
        }
      }
      prevMatch(ii, ui, Ui) {
        let ei = this.prevMatchInRange(ii, 0, ui);
        return ei || (ei = this.prevMatchInRange(ii, Math.max(0, Ui - this.spec.unquoted.length), ii.doc.length)), !ei || ei.from == ui && ei.to == Ui ? null : ei
      }
      getReplacement(ii) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ii, ui) {
        let Ui = ri(this.spec, ii, 0, ii.doc.length),
          ei = [];
        for (; !Ui.next().done;) {
          if (ei.length >= ui) return null;
          ei.push(Ui.value)
        }
        return ei
      }
      highlight(ii, ui, Ui, ei) {
        let Ri = ri(this.spec, ii, Math.max(0, ui - this.spec.unquoted.length), Math.min(Ui + this.spec.unquoted.length, ii.doc.length));
        for (; !Ri.next().done;) ei(Ri.value.from, Ri.value.to)
      }
    }

    function ji(ii, ui, Ui, ei) {
      let Wi;
      var mi;
      return ii.wholeWord && (mi = ui.charCategorizer(ui.selection.main.head), Wi = (ii, ui, Ui) => !Ui[0].length || (mi(ni(Ui.input, Ui.index)) != Ri.h.Word || mi(Vi(Ui.input, Ui.index)) != Ri.h.Word) && (mi(Vi(Ui.input, Ui.index + Ui[0].length)) != Ri.h.Word || mi(ni(Ui.input, Ui.index + Ui[0].length)) != Ri.h.Word)), ii.test && (Wi = function(ii, ui, Ui) {
        return (ei, Ri, Wi) => (!Ui || Ui(ei, Ri, Wi)) && ii(Wi[0], ui, ei, Ri)
      }(ii.test, ui, Wi)), new vi(ui.doc, ii.search, {
        ignoreCase: !ii.caseSensitive,
        test: Wi
      }, Ui, ei)
    }

    function ni(ii, ui) {
      return ii.slice((0, Ri.$)(ii, ui, !1), ui)
    }

    function Vi(ii, ui) {
      return ii.slice(ui, (0, Ri.$)(ii, ui))
    }
    class Hi extends gi {
      nextMatch(ii, ui, Ui) {
        let ei = ji(this.spec, ii, Ui, ii.doc.length).next();
        return ei.done && (ei = ji(this.spec, ii, 0, ui).next()), ei.done ? null : ei.value
      }
      prevMatchInRange(ii, ui, Ui) {
        for (let ei = 1;; ei++) {
          let Ri = Math.max(ui, Ui - 1e4 * ei),
            Wi = ji(this.spec, ii, Ri, Ui),
            mi = null;
          for (; !Wi.next().done;) mi = Wi.value;
          if (mi && (Ri == ui || mi.from > Ri + 10)) return mi;
          if (Ri == ui) return null
        }
      }
      prevMatch(ii, ui, Ui) {
        return this.prevMatchInRange(ii, 0, ui) || this.prevMatchInRange(ii, Ui, ii.doc.length)
      }
      getReplacement(ii) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((ui, Ui) => {
          if ("&" == Ui) return ii.match[0];
          if ("$" == Ui) return "$";
          for (let ei = Ui.length; ei > 0; ei--) {
            let ui = +Ui.slice(0, ei);
            if (ui > 0 && ui < ii.match.length) return ii.match[ui] + Ui.slice(ei)
          }
          return ui
        }))
      }
      matchAll(ii, ui) {
        let Ui = ji(this.spec, ii, 0, ii.doc.length),
          ei = [];
        for (; !Ui.next().done;) {
          if (ei.length >= ui) return null;
          ei.push(Ui.value)
        }
        return ei
      }
      highlight(ii, ui, Ui, ei) {
        let Ri = ji(this.spec, ii, Math.max(0, ui - 250), Math.min(Ui + 250, ii.doc.length));
        for (; !Ri.next().done;) ei(Ri.value.from, Ri.value.to)
      }
    }
    const Ei = Ri.D.define(),
      fi = Ri.D.define(),
      Ni = Ri.G.define({
        create: ii => new yi(wi(ii).create(), null),
        update(ii, ui) {
          for (let Ui of ui.effects) Ui.is(Ei) ? ii = new yi(Ui.value.create(), ii.panel) : Ui.is(fi) && (ii = new yi(ii.query, Ui.value ? Ji : null));
          return ii
        },
        provide: ii => ei.db.from(ii, (ii => ii.panel))
      });
    class yi {
      constructor(ii, ui) {
        this.query = ii, this.panel = ui
      }
    }
    const Ki = ei.b.mark({
        class: "cm-searchMatch"
      }),
      ci = ei.b.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      oi = ei.m.fromClass(class {
        constructor(ii) {
          this.view = ii, this.lu = this.highlight(ii.state.field(Ni))
        }
        update(ii) {
          let ui = ii.state.field(Ni);
          (ui != ii.startState.field(Ni) || ii.docChanged || ii.selectionSet || ii.viewportChanged) && (this.lu = this.highlight(ui))
        }
        highlight(ii) {
          let {
            query: ui,
            panel: Ui
          } = ii;
          if (!Ui || !ui.spec.valid) return ei.b.none;
          let {
            view: Wi
          } = this, mi = new Ri.w;
          for (let ei = 0, Ri = Wi.Kui, li = Ri.length; ei < li; ei++) {
            let {
              from: ii,
              to: Ui
            } = Ri[ei];
            for (; ei < li - 1 && Ui > Ri[ei + 1].from - 500;) Ui = Ri[++ei].to;
            ui.highlight(Wi.state, ii, Ui, ((ii, ui) => {
              let Ui = Wi.state.selection.IP.some((Ui => Ui.from == ii && Ui.to == ui));
              mi.add(ii, ui, Ui ? ci : Ki)
            }))
          }
          return mi.finish()
        }
      }, {
        lu: ii => ii.lu
      });

    function Fi(ii) {
      return ui => {
        let Ui = ui.state.field(Ni, !1);
        return Ui && Ui.query.spec.valid ? ii(ui, Ui) : Ci(ui)
      }
    }
    const xi = Fi(((ii, ui) => {
        let {
          query: Ui
        } = ui, {
          to: ei
        } = ii.state.selection.main, Wi = Ui.nextMatch(ii.state, ei, ei);
        if (!Wi) return !1;
        let mi = Ri.k.single(Wi.from, Wi.to),
          li = ii.state.facet(Ti);
        return ii.dispatch({
          selection: mi,
          effects: [mu(ii, Wi), li.scrollToMatch(mi.main, ii)],
          userEvent: "select.search"
        }), Li(ii), !0
      })),
      ai = Fi(((ii, ui) => {
        let {
          query: Ui
        } = ui, {
          state: ei
        } = ii, {
          from: Wi
        } = ei.selection.main, mi = Ui.prevMatch(ei, Wi, Wi);
        if (!mi) return !1;
        let li = Ri.k.single(mi.from, mi.to),
          Gi = ii.state.facet(Ti);
        return ii.dispatch({
          selection: li,
          effects: [mu(ii, mi), Gi.scrollToMatch(li.main, ii)],
          userEvent: "select.search"
        }), Li(ii), !0
      })),
      Ai = Fi(((ii, ui) => {
        let {
          query: Ui
        } = ui, ei = Ui.matchAll(ii.state, 1e3);
        return !(!ei || !ei.length) && (ii.dispatch({
          selection: Ri.k.create(ei.map((ii => Ri.k.range(ii.from, ii.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Mi = Fi(((ii, ui) => {
        let {
          query: Ui
        } = ui, {
          state: Wi
        } = ii, {
          from: mi,
          to: li
        } = Wi.selection.main;
        if (Wi.readOnly) return !1;
        let Gi = Ui.nextMatch(Wi, mi, mi);
        if (!Gi) return !1;
        let Ii, vi, Si = Gi,
          Pi = [],
          Di = [];
        Si.from == mi && Si.to == li && (vi = Wi.toText(Ui.getReplacement(Si)), Pi.push({
          from: Si.from,
          to: Si.to,
          insert: vi
        }), Si = Ui.nextMatch(Wi, Si.from, Si.to), Di.push(ei.i.announce.of(Wi.phrase("replaced match on line $", Wi.doc.lineAt(mi).number) + ".")));
        let Zi = ii.state.changes(Pi);
        return Si && (Ii = Ri.k.single(Si.from, Si.to).map(Zi), Di.push(mu(ii, Si)), Di.push(Wi.facet(Ti).scrollToMatch(Ii.main, ii))), ii.dispatch({
          changes: Zi,
          selection: Ii,
          effects: Di,
          userEvent: "input.replace"
        }), !0
      })),
      bi = Fi(((ii, ui) => {
        let {
          query: Ui
        } = ui;
        if (ii.state.readOnly) return !1;
        let Ri = Ui.matchAll(ii.state, 1e9).map((ii => {
          let {
            from: ui,
            to: ei
          } = ii;
          return {
            from: ui,
            to: ei,
            insert: Ui.getReplacement(ii)
          }
        }));
        if (!Ri.length) return !1;
        let Wi = ii.state.phrase("replaced $ matches", Ri.length) + ".";
        return ii.dispatch({
          changes: Ri,
          effects: ei.i.announce.of(Wi),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Ji(ii) {
      return ii.state.facet(Ti).createPanel(ii)
    }

    function wi(ii, ui) {
      var Ui, ei, Ri, Wi, mi;
      let li = ii.selection.main,
        Gi = li.empty || li.to > li.from + 100 ? "" : ii.sliceDoc(li.from, li.to);
      if (ui && !Gi) return ui;
      let Ii = ii.facet(Ti);
      return new qi({
        search: (null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.literal) && void 0 !== Ui ? Ui : Ii.literal) ? Gi : Gi.replace(/\n/g, "\\n"),
        caseSensitive: null !== (ei = null === ui || void 0 === ui ? void 0 : ui.caseSensitive) && void 0 !== ei ? ei : Ii.caseSensitive,
        literal: null !== (Ri = null === ui || void 0 === ui ? void 0 : ui.literal) && void 0 !== Ri ? Ri : Ii.literal,
        regexp: null !== (Wi = null === ui || void 0 === ui ? void 0 : ui.regexp) && void 0 !== Wi ? Wi : Ii.regexp,
        wholeWord: null !== (mi = null === ui || void 0 === ui ? void 0 : ui.wholeWord) && void 0 !== mi ? mi : Ii.wholeWord
      })
    }

    function Bi(ii) {
      let ui = (0, ei.v)(ii, Ji);
      return ui && ui.dom.querySelector("[main-field]")
    }

    function Li(ii) {
      let ui = Bi(ii);
      ui && ui == ii.root.activeElement && ui.select()
    }
    const Ci = ii => {
        let ui = ii.state.field(Ni, !1);
        if (ui && ui.panel) {
          let Ui = Bi(ii);
          if (Ui && Ui != ii.root.activeElement) {
            let ei = wi(ii.state, ui.query.spec);
            ei.valid && ii.dispatch({
              effects: Ei.of(ei)
            }), Ui.focus(), Ui.select()
          }
        } else ii.dispatch({
          effects: [fi.of(!0), ui ? Ei.of(wi(ii.state, ui.query.spec)) : Ri.D.appendConfig.of(Gu)]
        });
        return !0
      },
      iu = ii => {
        let ui = ii.state.field(Ni, !1);
        if (!ui || !ui.panel) return !1;
        let Ui = (0, ei.v)(ii, Ji);
        return Ui && Ui.dom.contains(ii.root.activeElement) && ii.focus(), ii.dispatch({
          effects: fi.of(!1)
        }), !0
      },
      uu = [{
        key: "Mod-f",
        run: Ci,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: xi,
        shift: ai,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: xi,
        shift: ai,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: iu,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii, ei = ui.selection;
          if (ei.IP.length > 1 || ei.main.empty) return !1;
          let {
            from: Wi,
            to: mi
          } = ei.main, Gi = [], Ii = 0;
          for (let vi = new li(ui.doc, ui.sliceDoc(Wi, mi)); !vi.next().done;) {
            if (Gi.length > 1e3) return !1;
            vi.value.from == Wi && (Ii = Gi.length), Gi.push(Ri.k.range(vi.value.from, vi.value.to))
          }
          return Ui(ui.update({
            selection: Ri.k.create(Gi, Ii),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ii => {
          let {
            state: ui
          } = ii, Ui = String(ui.doc.lineAt(ii.state.selection.main.head).number), {
            close: Wi,
            result: mi
          } = (0, ei.$)(ii, {
            label: ui.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Ui
            },
            focus: !0,
            submitLabel: ui.phrase("go")
          });
          return mi.then((Ui => {
            let mi = Ui && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Ui.elements.line.value);
            if (!mi) return void ii.dispatch({
              effects: Wi
            });
            let li = ui.doc.lineAt(ui.selection.main.head),
              [, Gi, Ii, vi, Si] = mi,
              Pi = vi ? +vi.slice(1) : 0,
              Di = Ii ? +Ii : li.number;
            if (Ii && Si) {
              let ii = Di / 100;
              Gi && (ii = ii * ("-" == Gi ? -1 : 1) + li.number / ui.doc.lines), Di = Math.round(ui.doc.lines * ii)
            } else Ii && Gi && (Di = Di * ("-" == Gi ? -1 : 1) + li.number);
            let Zi = ui.doc.line(Math.max(1, Math.min(ui.doc.lines, Di))),
              Xi = Ri.k.cursor(Zi.from + Math.max(0, Math.min(Pi, Zi.length)));
            ii.dispatch({
              effects: [Wi, ei.i.scrollIntoView(Xi.from, {
                y: "center"
              })],
              selection: Xi
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii, {
            IP: Wi
          } = ui.selection;
          if (Wi.some((ii => ii.from === ii.to))) return (ii => {
            let {
              state: ui,
              dispatch: Ui
            } = ii, {
              selection: ei
            } = ui, Wi = Ri.k.create(ei.IP.map((ii => ui.wordAt(ii.head) || Ri.k.cursor(ii.head))), ei.mainIndex);
            return !Wi.eq(ei) && (Ui(ui.update({
              selection: Wi
            })), !0)
          })({
            state: ui,
            dispatch: Ui
          });
          let mi = ui.sliceDoc(Wi[0].from, Wi[0].to);
          if (ui.selection.IP.some((ii => ui.sliceDoc(ii.from, ii.to) != mi))) return !1;
          let Gi = function(ii, ui) {
            let {
              main: Ui,
              IP: ei
            } = ii.selection, Ri = ii.wordAt(Ui.head), Wi = Ri && Ri.from == Ui.from && Ri.to == Ui.to;
            for (let mi = !1, Gi = new li(ii.doc, ui, ei[ei.length - 1].to);;) {
              if (Gi.next(), !Gi.done) {
                if (mi && ei.some((ii => ii.from == Gi.value.from))) continue;
                if (Wi) {
                  let ui = ii.wordAt(Gi.value.from);
                  if (!ui || ui.from != Gi.value.from || ui.to != Gi.value.to) continue
                }
                return Gi.value
              }
              if (mi) return null;
              Gi = new li(ii.doc, ui, 0, Math.max(0, ei[ei.length - 1].from - 1)), mi = !0
            }
          }(ui, mi);
          return !!Gi && (Ui(ui.update({
            selection: ui.selection.addRange(Ri.k.range(Gi.from, Gi.to), !1),
            effects: ei.i.scrollIntoView(Gi.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class Uu {
      constructor(ii) {
        this.view = ii;
        let ui = this.query = ii.state.field(Ni).query.spec;

        function Ui(ii, ui, Ui) {
          return (0, Wi.e)("button", {
            class: "cm-button",
            name: ii,
            onclick: ui,
            type: "button"
          }, Ui)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Wi.e)("input", {
          value: ui.search,
          placeholder: eu(ii, "Find"),
          "aria-label": eu(ii, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Wi.e)("input", {
          value: ui.replace,
          placeholder: eu(ii, "Replace"),
          "aria-label": eu(ii, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Wi.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: ui.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Wi.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: ui.regexp,
          onchange: this.commit
        }), this.wordField = (0, Wi.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: ui.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Wi.e)("div", {
          onkeydown: ii => this.keydown(ii),
          class: "cm-search"
        }, [this.searchField, Ui("next", (() => xi(ii)), [eu(ii, "next")]), Ui("prev", (() => ai(ii)), [eu(ii, "previous")]), Ui("select", (() => Ai(ii)), [eu(ii, "all")]), (0, Wi.e)("label", null, [this.caseField, eu(ii, "match case")]), (0, Wi.e)("label", null, [this.reField, eu(ii, "regexp")]), (0, Wi.e)("label", null, [this.wordField, eu(ii, "by word")]), ...ii.state.readOnly ? [] : [(0, Wi.e)("br"), this.replaceField, Ui("replace", (() => Mi(ii)), [eu(ii, "replace")]), Ui("replaceAll", (() => bi(ii)), [eu(ii, "replace all")])], (0, Wi.e)("button", {
          name: "close",
          onclick: () => iu(ii),
          "aria-label": eu(ii, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ii = new qi({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ii.eq(this.query) || (this.query = ii, this.view.dispatch({
          effects: Ei.of(ii)
        }))
      }
      keydown(ii) {
        (0, ei.Z)(this.view, ii, "search-panel") ? ii.preventDefault(): 13 == ii.keyCode && ii.target == this.searchField ? (ii.preventDefault(), (ii.shiftKey ? ai : xi)(this.view)) : 13 == ii.keyCode && ii.target == this.replaceField && (ii.preventDefault(), Mi(this.view))
      }
      update(ii) {
        for (let ui of ii.transactions)
          for (let ii of ui.effects) ii.is(Ei) && !ii.value.eq(this.query) && this.setQuery(ii.value)
      }
      setQuery(ii) {
        this.query = ii, this.searchField.value = ii.search, this.replaceField.value = ii.replace, this.caseField.checked = ii.caseSensitive, this.reField.checked = ii.regexp, this.wordField.checked = ii.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(Ti).top
      }
    }

    function eu(ii, ui) {
      return ii.state.phrase(ui)
    }
    const Ru = 30,
      Wu = /[\s\.,:;?!]/;

    function mu(ii, ui) {
      let {
        from: Ui,
        to: Ri
      } = ui, Wi = ii.state.doc.lineAt(Ui), mi = ii.state.doc.lineAt(Ri).to, li = Math.max(Wi.from, Ui - Ru), Gi = Math.min(mi, Ri + Ru), Ii = ii.state.sliceDoc(li, Gi);
      if (li != Wi.from)
        for (let ei = 0; ei < Ru; ei++)
          if (!Wu.test(Ii[ei + 1]) && Wu.test(Ii[ei])) {
            Ii = Ii.slice(ei);
            break
          } if (Gi != mi)
        for (let ei = Ii.length - 1; ei > Ii.length - Ru; ei--)
          if (!Wu.test(Ii[ei - 1]) && Wu.test(Ii[ei])) {
            Ii = Ii.slice(0, ei);
            break
          } return ei.i.announce.of(`${ii.state.phrase("current match")}. ${Ii} ${ii.state.phrase("on line")} ${Wi.number}.`)
    }
    const lu = ei.i.baseTheme({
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
      Gu = [Ni, Ri.s.low(oi), lu]
  },
  54755: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Hi,
      f: () => Su,
      i: () => rR,
      j: () => lm,
      m: () => Lu,
      n: () => ni,
      o: () => nW,
      p: () => LR,
      s: () => lW,
      v: () => LW,
      z: () => wW,
      C: () => Dm,
      G: () => dW,
      D: () => Hm,
      I: () => XW,
      K: () => JW,
      M: () => NR,
      N: () => km,
      R: () => Ju,
      V: () => TW,
      W: () => rW,
      Z: () => cR,
      $: () => em,
      db: () => Um,
      gb: () => FW
    });
    for (var ei = Ui(54751), Ri = Ui(54764), Wi = {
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
      }, mi = {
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
      }, li = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Gi = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Ii = 0; Ii < 10; Ii++) Wi[48 + Ii] = Wi[96 + Ii] = String(Ii);
    for (Ii = 1; Ii <= 24; Ii++) Wi[Ii + 111] = "F" + Ii;
    for (Ii = 65; Ii <= 90; Ii++) Wi[Ii] = String.fromCharCode(Ii + 32), mi[Ii] = String.fromCharCode(Ii);
    for (var vi in Wi) mi.hasOwnProperty(vi) || (mi[vi] = Wi[vi]);
    var Si = Ui(54773);
    let Pi = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Di = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Zi = /Edge\/(\d+)/.exec(Pi.userAgent),
      Xi = /MSIE \d/.test(Pi.userAgent),
      Qi = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Pi.userAgent),
      zi = !!(Xi || Qi || Zi),
      Yi = !zi && /gecko\/(\d+)/i.test(Pi.userAgent),
      di = !zi && /Chrome\/(\d+)/.exec(Pi.userAgent),
      si = "webkitFontSmoothing" in Di.documentElement.style,
      Oi = !zi && /Apple Computer/.test(Pi.vendor),
      ti = Oi && (/Mobile\/\w+/.test(Pi.userAgent) || Pi.maxTouchPoints > 2);
    var Ti = {
      mac: ti || /Mac/.test(Pi.platform),
      windows: /Win/.test(Pi.platform),
      linux: /Linux|X11/.test(Pi.platform),
      ie: zi,
      ie_version: Xi ? Di.documentMode || 6 : Qi ? +Qi[1] : Zi ? +Zi[1] : 0,
      gecko: Yi,
      gecko_version: Yi ? +(/Firefox\/(\d+)/.exec(Pi.userAgent) || [0, 0])[1] : 0,
      chrome: !!di,
      chrome_version: di ? +di[1] : 0,
      ios: ti,
      android: /Android\b/.test(Pi.userAgent),
      webkit: si,
      webkit_version: si ? +(/\bAppleWebKit\/(\d+)/.exec(Pi.userAgent) || [0, 0])[1] : 0,
      safari: Oi,
      safari_version: Oi ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(Pi.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Di.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function qi(ii, ui) {
      for (let Ui in ii) "class" == Ui && ui.class ? ui.class += " " + ii.class : "style" == Ui && ui.style ? ui.style += ";" + ii.style : ui[Ui] = ii[Ui];
      return ui
    }
    const gi = Object.create(null);

    function ri(ii, ui, Ui) {
      if (ii == ui) return !0;
      ii || (ii = gi), ui || (ui = gi);
      let ei = Object.keys(ii),
        Ri = Object.keys(ui);
      if (ei.length - (Ui && ei.indexOf(Ui) > -1 ? 1 : 0) != Ri.length - (Ui && Ri.indexOf(Ui) > -1 ? 1 : 0)) return !1;
      for (let Wi of ei)
        if (Wi != Ui && (-1 == Ri.indexOf(Wi) || ii[Wi] !== ui[Wi])) return !1;
      return !0
    }

    function ki(ii, ui, Ui) {
      let ei = !1;
      if (ui)
        for (let Ri in ui) Ui && Ri in Ui || (ei = !0, "style" == Ri ? ii.style.cssText = "" : ii.removeAttribute(Ri));
      if (Ui)
        for (let Ri in Ui) ui && ui[Ri] == Ui[Ri] || (ei = !0, "style" == Ri ? ii.style.cssText = Ui[Ri] : ii.setAttribute(Ri, Ui[Ri]));
      return ei
    }

    function ji(ii) {
      let ui = Object.create(null);
      for (let Ui = 0; Ui < ii.attributes.length; Ui++) {
        let ei = ii.attributes[Ui];
        ui[ei.name] = ei.value
      }
      return ui
    }
    class ni {
      eq(ii) {
        return !1
      }
      updateDOM(ii, ui, Ui) {
        return !1
      }
      compare(ii) {
        return this == ii || this.constructor == ii.constructor && this.eq(ii)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(ii) {
        return !0
      }
      coordsAt(ii, ui, Ui) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(ii) {}
    }
    var Vi = function(ii) {
      return ii[ii.Text = 0] = "Text", ii[ii.WidgetBefore = 1] = "WidgetBefore", ii[ii.WidgetAfter = 2] = "WidgetAfter", ii[ii.WidgetRange = 3] = "WidgetRange", ii
    }(Vi || (Vi = {}));
    class Hi extends ei.z {
      constructor(ii, ui, Ui, ei) {
        super(), this.startSide = ii, this.endSide = ui, this.widget = Ui, this.spec = ei
      }
      get heightRelevant() {
        return !1
      }
      static mark(ii) {
        return new Ei(ii)
      }
      static widget(ii) {
        let ui = Math.max(-1e4, Math.min(1e4, ii.side || 0)),
          Ui = !!ii.block;
        return ui += Ui && !ii.inlineOrder ? ui > 0 ? 3e8 : -4e8 : ui > 0 ? 1e8 : -1e8, new Ni(ii, ui, ui, Ui, ii.widget || null, !1)
      }
      static replace(ii) {
        let ui, Ui, ei = !!ii.block;
        if (ii.isBlockGap) ui = -5e8, Ui = 4e8;
        else {
          let {
            start: Ri,
            end: Wi
          } = yi(ii, ei);
          ui = (Ri ? ei ? -3e8 : -1 : 5e8) - 1, Ui = 1 + (Wi ? ei ? 2e8 : 1 : -6e8)
        }
        return new Ni(ii, ui, Ui, ei, ii.widget || null, !0)
      }
      static line(ii) {
        return new fi(ii)
      }
      static set(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ei.y.of(ii, ui)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Hi.none = ei.y.empty;
    class Ei extends Hi {
      constructor(ii) {
        let {
          start: ui,
          end: Ui
        } = yi(ii);
        super(ui ? -1 : 5e8, Ui ? 1 : -6e8, null, ii), this.tagName = ii.tagName || "span", this.attrs = ii.class && ii.attributes ? qi(ii.attributes, {
          class: ii.class
        }) : ii.class ? {
          class: ii.class
        } : ii.attributes || gi
      }
      eq(ii) {
        return this == ii || ii instanceof Ei && this.tagName == ii.tagName && ri(this.attrs, ii.attrs)
      }
      range(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii;
        if (ii >= ui) throw new RangeError("Mark decorations may not be empty");
        return super.range(ii, ui)
      }
    }
    Ei.prototype.point = !1;
    class fi extends Hi {
      constructor(ii) {
        super(-2e8, -2e8, null, ii)
      }
      eq(ii) {
        return ii instanceof fi && this.spec.class == ii.spec.class && ri(this.spec.attributes, ii.spec.attributes)
      }
      range(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii;
        if (ui != ii) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ii, ui)
      }
    }
    fi.prototype.mapMode = ei.r.TrackBefore, fi.prototype.point = !0;
    class Ni extends Hi {
      constructor(ii, ui, Ui, Ri, Wi, mi) {
        super(ui, Ui, Wi, ii), this.block = Ri, this.isReplace = mi, this.mapMode = Ri ? ui <= 0 ? ei.r.TrackBefore : ei.r.TrackAfter : ei.r.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Vi.WidgetRange : this.startSide <= 0 ? Vi.WidgetBefore : Vi.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ii) {
        return ii instanceof Ni && (ui = this.widget, Ui = ii.widget, ui == Ui || !!(ui && Ui && ui.compare(Ui))) && this.block == ii.block && this.startSide == ii.startSide && this.endSide == ii.endSide;
        var ui, Ui
      }
      range(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii;
        if (this.isReplace && (ii > ui || ii == ui && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && ui != ii) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ii, ui)
      }
    }

    function yi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Ui,
          inclusiveEnd: ei
        } = ii;
      return null == Ui && (Ui = ii.inclusive), null == ei && (ei = ii.inclusive), {
        start: null !== Ui && void 0 !== Ui ? Ui : ui,
        end: null !== ei && void 0 !== ei ? ei : ui
      }
    }

    function Ki(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Ri = Ui.length - 1;
      Ri >= 0 && Ui[Ri] + ei >= ii ? Ui[Ri] = Math.max(Ui[Ri], ui) : Ui.push(ii, ui)
    }
    Ni.prototype.point = !0;
    class ci extends ei.z {
      constructor(ii, ui) {
        super(), this.tagName = ii, this.attributes = ui
      }
      eq(ii) {
        return ii == this || ii instanceof ci && this.tagName == ii.tagName && ri(this.attributes, ii.attributes)
      }
      static create(ii) {
        return new ci(ii.tagName, ii.attributes || gi)
      }
      static set(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ei.y.of(ii, ui)
      }
    }

    function oi(ii) {
      let ui;
      return ui = 11 == ii.nodeType ? ii.getSelection ? ii : ii.ownerDocument : ii, ui.getSelection()
    }

    function Fi(ii, ui) {
      return !!ui && (ii == ui || ii.contains(1 != ui.nodeType ? ui.parentNode : ui))
    }

    function xi(ii, ui) {
      if (!ui.anchorNode) return !1;
      try {
        return Fi(ii, ui.anchorNode)
      } catch (Ui) {
        return !1
      }
    }

    function ai(ii) {
      return 3 == ii.nodeType ? Wu(ii, 0, ii.nodeValue.length).getClientRects() : 1 == ii.nodeType ? ii.getClientRects() : []
    }

    function Ai(ii, ui, Ui, ei) {
      return !!Ui && (Ji(ii, ui, Ui, ei, -1) || Ji(ii, ui, Ui, ei, 1))
    }

    function Mi(ii) {
      for (var ui = 0;; ui++)
        if (!(ii = ii.previousSibling)) return ui
    }

    function bi(ii) {
      return 1 == ii.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ii.nodeName)
    }

    function Ji(ii, ui, Ui, ei, Ri) {
      for (;;) {
        if (ii == Ui && ui == ei) return !0;
        if (ui == (Ri < 0 ? 0 : wi(ii))) {
          if ("DIV" == ii.nodeName) return !1;
          let Ui = ii.parentNode;
          if (!Ui || 1 != Ui.nodeType) return !1;
          ui = Mi(ii) + (Ri < 0 ? 0 : 1), ii = Ui
        } else {
          if (1 != ii.nodeType) return !1;
          if (1 == (ii = ii.childNodes[ui + (Ri < 0 ? -1 : 0)]).nodeType && "false" == ii.contentEditable) return !1;
          ui = Ri < 0 ? wi(ii) : 0
        }
      }
    }

    function wi(ii) {
      return 3 == ii.nodeType ? ii.nodeValue.length : ii.childNodes.length
    }

    function Bi(ii, ui) {
      let Ui = ui ? ii.left : ii.right;
      return {
        left: Ui,
        right: Ui,
        top: ii.top,
        bottom: ii.bottom
      }
    }

    function Li(ii) {
      let ui = ii.visualViewport;
      return ui ? {
        left: 0,
        right: ui.width,
        top: 0,
        bottom: ui.height
      } : {
        left: 0,
        right: ii.innerWidth,
        top: 0,
        bottom: ii.innerHeight
      }
    }

    function Ci(ii, ui) {
      let Ui = ui.width / ii.offsetWidth,
        ei = ui.height / ii.offsetHeight;
      return (Ui > .995 && Ui < 1.005 || !isFinite(Ui) || Math.abs(ui.width - ii.offsetWidth) < 1) && (Ui = 1), (ei > .995 && ei < 1.005 || !isFinite(ei) || Math.abs(ui.height - ii.offsetHeight) < 1) && (ei = 1), {
        scaleX: Ui,
        scaleY: ei
      }
    }

    function iu(ii) {
      let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Ui = ii.ownerDocument,
        ei = null,
        Ri = null;
      for (let Wi = ii.parentNode; Wi && (Wi != Ui.body && (ui && !ei || !Ri));)
        if (1 == Wi.nodeType) !Ri && Wi.scrollHeight > Wi.clientHeight && (Ri = Wi), ui && !ei && Wi.scrollWidth > Wi.clientWidth && (ei = Wi), Wi = Wi.assignedSlot || Wi.parentNode;
        else {
          if (11 != Wi.nodeType) break;
          Wi = Wi.host
        } return {
        x: ei,
        y: Ri
      }
    }
    ci.prototype.startSide = ci.prototype.endSide = -1;
    class uu {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ii) {
        return this.anchorNode == ii.anchorNode && this.anchorOffset == ii.anchorOffset && this.focusNode == ii.focusNode && this.focusOffset == ii.focusOffset
      }
      setRange(ii) {
        let {
          anchorNode: ui,
          focusNode: Ui
        } = ii;
        this.set(ui, Math.min(ii.anchorOffset, ui ? wi(ui) : 0), Ui, Math.min(ii.focusOffset, Ui ? wi(Ui) : 0))
      }
      set(ii, ui, Ui, ei) {
        this.anchorNode = ii, this.anchorOffset = ui, this.focusNode = Ui, this.focusOffset = ei
      }
    }
    let Uu, eu = null;

    function Ru(ii) {
      if (ii.setActive) return ii.setActive();
      if (eu) return ii.focus(eu);
      let ui = [];
      for (let Ui = ii; Ui && (ui.push(Ui, Ui.scrollTop, Ui.scrollLeft), Ui != Ui.ownerDocument); Ui = Ui.parentNode);
      if (ii.focus(null == eu ? {
          get preventScroll() {
            return eu = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !eu) {
        eu = !1;
        for (let ii = 0; ii < ui.length;) {
          let Ui = ui[ii++],
            ei = ui[ii++],
            Ri = ui[ii++];
          Ui.scrollTop != ei && (Ui.scrollTop = ei), Ui.scrollLeft != Ri && (Ui.scrollLeft = Ri)
        }
      }
    }

    function Wu(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ui,
        ei = Uu || (Uu = document.createRange());
      return ei.setEnd(ii, Ui), ei.setStart(ii, ui), ei
    }

    function mu(ii, ui, Ui, ei) {
      let Ri = {
        key: ui,
        code: ui,
        keyCode: Ui,
        which: Ui,
        cancelable: !0
      };
      ei && ({
        altKey: Ri.altKey,
        ctrlKey: Ri.ctrlKey,
        shiftKey: Ri.shiftKey,
        metaKey: Ri.metaKey
      } = ei);
      let Wi = new KeyboardEvent("keydown", Ri);
      Wi.synthetic = !0, ii.dispatchEvent(Wi);
      let mi = new KeyboardEvent("keyup", Ri);
      return mi.synthetic = !0, ii.dispatchEvent(mi), Wi.defaultPrevented || mi.defaultPrevented
    }

    function lu(ii) {
      return ii instanceof Window ? ii.pageYOffset > Math.max(0, ii.document.documentElement.scrollHeight - ii.innerHeight - 4) : ii.scrollTop > Math.max(1, ii.scrollHeight - ii.clientHeight - 4)
    }

    function Gu(ii, ui) {
      for (let Ui = ii, ei = ui;;) {
        if (3 == Ui.nodeType && ei > 0) return {
          node: Ui,
          offset: ei
        };
        if (1 == Ui.nodeType && ei > 0) {
          if ("false" == Ui.contentEditable) return null;
          Ui = Ui.childNodes[ei - 1], ei = wi(Ui)
        } else {
          if (!Ui.parentNode || bi(Ui)) return null;
          ei = Mi(Ui), Ui = Ui.parentNode
        }
      }
    }

    function Iu(ii, ui) {
      for (let Ui = ii, ei = ui;;) {
        if (3 == Ui.nodeType && ei < Ui.nodeValue.length) return {
          node: Ui,
          offset: ei
        };
        if (1 == Ui.nodeType && ei < Ui.childNodes.length) {
          if ("false" == Ui.contentEditable) return null;
          Ui = Ui.childNodes[ei], ei = 0
        } else {
          if (!Ui.parentNode || bi(Ui)) return null;
          ei = Mi(Ui) + 1, Ui = Ui.parentNode
        }
      }
    }
    Ti.safari && Ti.safari_version >= 26 && (eu = !1);
    class vu {
      constructor(ii, ui) {
        let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ii, this.offset = ui, this.precise = Ui
      }
      static before(ii, ui) {
        return new vu(ii.parentNode, Mi(ii), ui)
      }
      static after(ii, ui) {
        return new vu(ii.parentNode, Mi(ii) + 1, ui)
      }
    }
    var Su = function(ii) {
      return ii[ii.LTR = 0] = "LTR", ii[ii.RTL = 1] = "RTL", ii
    }(Su || (Su = {}));
    const Pu = Su.LTR,
      Du = Su.RTL;

    function Zu(ii) {
      let ui = [];
      for (let Ui = 0; Ui < ii.length; Ui++) ui.push(1 << +ii[Ui]);
      return ui
    }
    const Xu = Zu("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Qu = Zu("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      zu = Object.create(null),
      Yu = [];
    for (let Em of ["()", "[]", "{}"]) {
      let ii = Em.charCodeAt(0),
        ui = Em.charCodeAt(1);
      zu[ii] = ui, zu[ui] = -ii
    }

    function du(ii) {
      return ii <= 247 ? Xu[ii] : 1424 <= ii && ii <= 1524 ? 2 : 1536 <= ii && ii <= 1785 ? Qu[ii - 1536] : 1774 <= ii && ii <= 2220 ? 4 : 8192 <= ii && ii <= 8204 ? 256 : 64336 <= ii && ii <= 65023 ? 4 : 1
    }
    const su = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Ou {
      get dir() {
        return this.level % 2 ? Du : Pu
      }
      constructor(ii, ui, Ui) {
        this.from = ii, this.to = ui, this.level = Ui
      }
      side(ii, ui) {
        return this.dir == ui == ii ? this.to : this.from
      }
      forward(ii, ui) {
        return ii == (this.dir == ui)
      }
      static find(ii, ui, Ui, ei) {
        let Ri = -1;
        for (let Wi = 0; Wi < ii.length; Wi++) {
          let mi = ii[Wi];
          if (mi.from <= ui && mi.to >= ui) {
            if (mi.level == Ui) return Wi;
            (Ri < 0 || (0 != ei ? ei < 0 ? mi.from < ui : mi.to > ui : ii[Ri].level > mi.level)) && (Ri = Wi)
          }
        }
        if (Ri < 0) throw new RangeError("Index out of range");
        return Ri
      }
    }

    function tu(ii, ui) {
      if (ii.length != ui.length) return !1;
      for (let Ui = 0; Ui < ii.length; Ui++) {
        let ei = ii[Ui],
          Ri = ui[Ui];
        if (ei.from != Ri.from || ei.to != Ri.to || ei.direction != Ri.direction || !tu(ei.inner, Ri.inner)) return !1
      }
      return !0
    }
    const Tu = [];

    function qu(ii, ui, Ui, ei, Ri, Wi, mi) {
      let li = ei % 2 ? 2 : 1;
      if (ei % 2 == Ri % 2)
        for (let Gi = ui, Ii = 0; Gi < Ui;) {
          let ui = !0,
            vi = !1;
          if (Ii == Wi.length || Gi < Wi[Ii].from) {
            let ii = Tu[Gi];
            ii != li && (ui = !1, vi = 16 == ii)
          }
          let Si = ui || 1 != li ? null : [],
            Pi = ui ? ei : ei + 1,
            Di = Gi;
          ii: for (;;)
            if (Ii < Wi.length && Di == Wi[Ii].from) {
              if (vi) break ii;
              let Zi = Wi[Ii];
              if (!ui)
                for (let ii = Zi.to, ui = Ii + 1;;) {
                  if (ii == Ui) break ii;
                  if (!(ui < Wi.length && Wi[ui].from == ii)) {
                    if (Tu[ii] == li) break ii;
                    break
                  }
                  ii = Wi[ui++].to
                }
              if (Ii++, Si) Si.push(Zi);
              else {
                Zi.from > Gi && mi.push(new Ou(Gi, Zi.from, Pi)), hu(ii, Zi.direction == Pu != !(Pi % 2) ? ei + 1 : ei, Ri, Zi.inner, Zi.from, Zi.to, mi), Gi = Zi.to
              }
              Di = Zi.to
            } else {
              if (Di == Ui || (ui ? Tu[Di] != li : Tu[Di] == li)) break;
              Di++
            } Si ? qu(ii, Gi, Di, ei + 1, Ri, Si, mi) : Gi < Di && mi.push(new Ou(Gi, Di, Pi)), Gi = Di
        } else
          for (let Gi = Ui, Ii = Wi.length; Gi > ui;) {
            let Ui = !0,
              vi = !1;
            if (!Ii || Gi > Wi[Ii - 1].to) {
              let ii = Tu[Gi - 1];
              ii != li && (Ui = !1, vi = 16 == ii)
            }
            let Si = Ui || 1 != li ? null : [],
              Pi = Ui ? ei : ei + 1,
              Di = Gi;
            ii: for (;;)
              if (Ii && Di == Wi[Ii - 1].to) {
                if (vi) break ii;
                let Zi = Wi[--Ii];
                if (!Ui)
                  for (let ii = Zi.from, Ui = Ii;;) {
                    if (ii == ui) break ii;
                    if (!Ui || Wi[Ui - 1].to != ii) {
                      if (Tu[ii - 1] == li) break ii;
                      break
                    }
                    ii = Wi[--Ui].from
                  }
                if (Si) Si.push(Zi);
                else {
                  Zi.to < Gi && mi.push(new Ou(Zi.to, Gi, Pi)), hu(ii, Zi.direction == Pu != !(Pi % 2) ? ei + 1 : ei, Ri, Zi.inner, Zi.from, Zi.to, mi), Gi = Zi.from
                }
                Di = Zi.from
              } else {
                if (Di == ui || (Ui ? Tu[Di - 1] != li : Tu[Di - 1] == li)) break;
                Di--
              } Si ? qu(ii, Di, Gi, ei + 1, Ri, Si, mi) : Di < Gi && mi.push(new Ou(Di, Gi, Pi)), Gi = Di
          }
    }

    function hu(ii, ui, Ui, ei, Ri, Wi, mi) {
      let li = ui % 2 ? 2 : 1;
      ! function(ii, ui, Ui, ei, Ri) {
        for (let Wi = 0; Wi <= ei.length; Wi++) {
          let mi = Wi ? ei[Wi - 1].to : ui,
            li = Wi < ei.length ? ei[Wi].from : Ui,
            Gi = Wi ? 256 : Ri;
          for (let ui = mi, Ui = Gi, ei = Gi; ui < li; ui++) {
            let Ri = du(ii.charCodeAt(ui));
            512 == Ri ? Ri = Ui : 8 == Ri && 4 == ei && (Ri = 16), Tu[ui] = 4 == Ri ? 2 : Ri, 7 & Ri && (ei = Ri), Ui = Ri
          }
          for (let ii = mi, ui = Gi, ei = Gi; ii < li; ii++) {
            let Ri = Tu[ii];
            if (128 == Ri) ii < li - 1 && ui == Tu[ii + 1] && 24 & ui ? Ri = Tu[ii] = ui : Tu[ii] = 256;
            else if (64 == Ri) {
              let Ri = ii + 1;
              for (; Ri < li && 64 == Tu[Ri];) Ri++;
              let Wi = ii && 8 == ui || Ri < Ui && 8 == Tu[Ri] ? 1 == ei ? 1 : 8 : 256;
              for (let ui = ii; ui < Ri; ui++) Tu[ui] = Wi;
              ii = Ri - 1
            } else 8 == Ri && 1 == ei && (Tu[ii] = 1);
            ui = Ri, 7 & Ri && (ei = Ri)
          }
        }
      }(ii, Ri, Wi, ei, li),
      function(ii, ui, Ui, ei, Ri) {
        let Wi = 1 == Ri ? 2 : 1;
        for (let mi = 0, li = 0, Gi = 0; mi <= ei.length; mi++) {
          let Ii = mi ? ei[mi - 1].to : ui,
            vi = mi < ei.length ? ei[mi].from : Ui;
          for (let ui, Ui, ei, mi = Ii; mi < vi; mi++)
            if (Ui = zu[ui = ii.charCodeAt(mi)])
              if (Ui < 0) {
                for (let ii = li - 3; ii >= 0; ii -= 3)
                  if (Yu[ii + 1] == -Ui) {
                    let ui = Yu[ii + 2],
                      Ui = 2 & ui ? Ri : 4 & ui ? 1 & ui ? Wi : Ri : 0;
                    Ui && (Tu[mi] = Tu[Yu[ii]] = Ui), li = ii;
                    break
                  }
              } else {
                if (189 == Yu.length) break;
                Yu[li++] = mi, Yu[li++] = ui, Yu[li++] = Gi
              }
          else if (2 == (ei = Tu[mi]) || 1 == ei) {
            let ii = ei == Ri;
            Gi = ii ? 0 : 1;
            for (let ui = li - 3; ui >= 0; ui -= 3) {
              let Ui = Yu[ui + 2];
              if (2 & Ui) break;
              if (ii) Yu[ui + 2] |= 2;
              else {
                if (4 & Ui) break;
                Yu[ui + 2] |= 4
              }
            }
          }
        }
      }(ii, Ri, Wi, ei, li),
      function(ii, ui, Ui, ei) {
        for (let Ri = 0, Wi = ei; Ri <= Ui.length; Ri++) {
          let mi = Ri ? Ui[Ri - 1].to : ii,
            li = Ri < Ui.length ? Ui[Ri].from : ui;
          for (let Gi = mi; Gi < li;) {
            let mi = Tu[Gi];
            if (256 == mi) {
              let mi = Gi + 1;
              for (;;)
                if (mi == li) {
                  if (Ri == Ui.length) break;
                  mi = Ui[Ri++].to, li = Ri < Ui.length ? Ui[Ri].from : ui
                } else {
                  if (256 != Tu[mi]) break;
                  mi++
                } let Ii = 1 == Wi,
                vi = Ii == (1 == (mi < ui ? Tu[mi] : ei)) ? Ii ? 1 : 2 : ei;
              for (let ui = mi, ei = Ri, Wi = ei ? Ui[ei - 1].to : ii; ui > Gi;) ui == Wi && (ui = Ui[--ei].from, Wi = ei ? Ui[ei - 1].to : ii), Tu[--ui] = vi;
              Gi = mi
            } else Wi = mi, Gi++
          }
        }
      }(Ri, Wi, ei, li), qu(ii, Ri, Wi, ui, Ui, ei, mi)
    }

    function gu(ii, ui, Ui) {
      if (!ii) return [new Ou(0, 0, ui == Du ? 1 : 0)];
      if (ui == Pu && !Ui.length && !su.test(ii)) return ru(ii.length);
      if (Ui.length)
        for (; ii.length > Tu.length;) Tu[Tu.length] = 256;
      let ei = [],
        Ri = ui == Pu ? 0 : 1;
      return hu(ii, Ri, Ri, Ui, 0, ii.length, ei), ei
    }

    function ru(ii) {
      return [new Ou(0, ii, 0)]
    }
    let ku = "";

    function ju(ii, ui, Ui, Ri, Wi) {
      var mi;
      let li = Ri.head - ii.from,
        Gi = Ou.find(ui, li, null !== (mi = Ri.bidiLevel) && void 0 !== mi ? mi : -1, Ri.assoc),
        Ii = ui[Gi],
        vi = Ii.side(Wi, Ui);
      if (li == vi) {
        let ii = Gi += Wi ? 1 : -1;
        if (ii < 0 || ii >= ui.length) return null;
        Ii = ui[Gi = ii], li = Ii.side(!Wi, Ui), vi = Ii.side(Wi, Ui)
      }
      let Si = (0, ei.$)(ii.text, li, Ii.forward(Wi, Ui));
      (Si < Ii.from || Si > Ii.to) && (Si = vi), ku = ii.text.slice(Math.min(li, Si), Math.max(li, Si));
      let Pi = Gi == (Wi ? ui.length - 1 : 0) ? null : ui[Gi + (Wi ? 1 : -1)];
      return Pi && Si == vi && Pi.level + (Wi ? 0 : 1) < Ii.level ? ei.k.cursor(Pi.side(!Wi, Ui) + ii.from, Pi.forward(Wi, Ui) ? 1 : -1, Pi.level) : ei.k.cursor(Si + ii.from, Ii.forward(Wi, Ui) ? -1 : 1, Ii.level)
    }

    function nu(ii, ui, Ui) {
      for (let ei = ui; ei < Ui; ei++) {
        let ui = du(ii.charCodeAt(ei));
        if (1 == ui) return Pu;
        if (2 == ui || 4 == ui) return Du
      }
      return Pu
    }
    const Vu = ei.q.define(),
      Hu = ei.q.define(),
      Eu = ei.q.define(),
      fu = ei.q.define(),
      Nu = ei.q.define(),
      yu = ei.q.define(),
      Ku = ei.q.define(),
      cu = ei.q.define(),
      ou = ei.q.define(),
      Fu = ei.q.define({
        combine: ii => ii.some((ii => ii))
      }),
      xu = ei.q.define({
        combine: ii => ii.some((ii => ii))
      }),
      au = ei.q.define();
    class Au {
      constructor(ii, ui, Ui, ei, Ri) {
        let Wi = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ii, this.y = ui, this.x = Ui, this.yMargin = ei, this.xMargin = Ri, this.isSnapshot = Wi
      }
      map(ii) {
        return ii.empty ? this : new Au(this.range.map(ii), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ii) {
        return this.range.to <= ii.doc.length ? this : new Au(ei.k.cursor(ii.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Mu = ei.D.define({
        map: (ii, ui) => ii.map(ui)
      }),
      bu = ei.D.define();

    function Ju(ii, ui, Ui) {
      let ei = ii.facet(fu);
      ei.length ? ei[0](ui) : window.onerror && window.onerror(String(ui), Ui, void 0, void 0, ui) || (Ui ? console.error(Ui + ":", ui) : console.error(ui))
    }
    const wu = ei.q.define({
      combine: ii => !ii.length || ii[0]
    });
    let Bu = 0;
    const pu = ei.q.define({
      combine: ii => ii.filter(((ui, Ui) => {
        for (let ei = 0; ei < Ui; ei++)
          if (ii[ei].plugin == ui.plugin) return !1;
        return !0
      }))
    });
    class Lu {
      constructor(ii, ui, Ui, ei, Ri) {
        this.id = ii, this.create = ui, this.domEventHandlers = Ui, this.domEventObservers = ei, this.baseExtensions = Ri(this), this.extension = this.baseExtensions.concat(pu.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ii) {
        return this.baseExtensions.concat(pu.of({
          plugin: this,
          arg: ii
        }))
      }
      static define(ii, ui) {
        const {
          eventHandlers: Ui,
          eventObservers: ei,
          provide: Ri,
          lu: Wi
        } = ui || {};
        return new Lu(Bu++, ii, Ui, ei, (ii => {
          let ui = [];
          return Wi && ui.push(UU.of((ui => {
            let Ui = ui.plugin(ii);
            return Ui ? Wi(Ui) : Hi.none
          }))), Ri && ui.push(Ri(ii)), ui
        }))
      }
      static fromClass(ii, ui) {
        return Lu.define(((ui, Ui) => new ii(ui, Ui)), ui)
      }
    }
    class Cu {
      constructor(ii) {
        this.spec = ii, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(ii) {
        if (this.value) {
          if (this.mustUpdate) {
            let ii = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(ii)
            } catch (ui) {
              if (Ju(ii.state, ui, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Ui) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ii, this.spec.arg)
        } catch (ui) {
          Ju(ii.state, ui, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ii) {
        var ui;
        if (null === (ui = this.value) || void 0 === ui ? void 0 : ui.destroy) try {
          this.value.destroy()
        } catch (Ui) {
          Ju(ii.state, Ui, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const iU = ei.q.define(),
      uU = ei.q.define(),
      UU = ei.q.define(),
      eU = ei.q.define(),
      RU = ei.q.define(),
      WU = ei.q.define(),
      mU = ei.q.define();

    function lU(ii, ui) {
      let Ui = ii.state.facet(mU);
      if (!Ui.length) return Ui;
      let Ri = Ui.map((ui => ui instanceof Function ? ui(ii) : ui)),
        Wi = [];
      return ei.y.spans(Ri, ui.from, ui.to, {
        point() {},
        span(ii, Ui, ei, Ri) {
          let mi = ii - ui.from,
            li = Ui - ui.from,
            Gi = Wi;
          for (let Wi = ei.length - 1; Wi >= 0; Wi--, Ri--) {
            let ii, Ui = ei[Wi].spec.bidiIsolate;
            if (null == Ui && (Ui = nu(ui.text, mi, li)), Ri > 0 && Gi.length && (ii = Gi[Gi.length - 1]).to == mi && ii.direction == Ui) ii.to = li, Gi = ii.inner;
            else {
              let ii = {
                from: mi,
                to: li,
                direction: Ui,
                inner: []
              };
              Gi.push(ii), Gi = ii.inner
            }
          }
        }
      }), Wi
    }
    const GU = ei.q.define();

    function IU(ii) {
      let ui = 0,
        Ui = 0,
        ei = 0,
        Ri = 0;
      for (let Wi of ii.state.facet(GU)) {
        let mi = Wi(ii);
        mi && (null != mi.left && (ui = Math.max(ui, mi.left)), null != mi.right && (Ui = Math.max(Ui, mi.right)), null != mi.top && (ei = Math.max(ei, mi.top)), null != mi.bottom && (Ri = Math.max(Ri, mi.bottom)))
      }
      return {
        left: ui,
        right: Ui,
        top: ei,
        bottom: Ri
      }
    }
    const vU = ei.q.define();
    class SU {
      constructor(ii, ui, Ui, ei) {
        this.fromA = ii, this.toA = ui, this.fromB = Ui, this.toB = ei
      }
      join(ii) {
        return new SU(Math.min(this.fromA, ii.fromA), Math.max(this.toA, ii.toA), Math.min(this.fromB, ii.fromB), Math.max(this.toB, ii.toB))
      }
      addToSet(ii) {
        let ui = ii.length,
          Ui = this;
        for (; ui > 0; ui--) {
          let ei = ii[ui - 1];
          if (!(ei.fromA > Ui.toA)) {
            if (ei.toA < Ui.fromA) break;
            Ui = Ui.join(ei), ii.splice(ui - 1, 1)
          }
        }
        return ii.splice(ui, 0, Ui), ii
      }
      static extendWithRanges(ii, ui) {
        if (0 == ui.length) return ii;
        let Ui = [];
        for (let ei = 0, Ri = 0, Wi = 0;;) {
          let mi = ei < ii.length ? ii[ei].fromB : 1e9,
            li = Ri < ui.length ? ui[Ri] : 1e9,
            Gi = Math.min(mi, li);
          if (1e9 == Gi) break;
          let Ii = Gi + Wi,
            vi = Gi,
            Si = Ii;
          for (;;)
            if (Ri < ui.length && ui[Ri] <= vi) {
              let Ui = ui[Ri + 1];
              Ri += 2, vi = Math.max(vi, Ui);
              for (let ui = ei; ui < ii.length && ii[ui].fromB <= vi; ui++) Wi = ii[ui].toA - ii[ui].toB;
              Si = Math.max(Si, Ui + Wi)
            } else {
              if (!(ei < ii.length && ii[ei].fromB <= vi)) break;
              {
                let ui = ii[ei++];
                vi = Math.max(vi, ui.toB), Si = Math.max(Si, ui.toA), Wi = ui.toA - ui.toB
              }
            } Ui.push(new SU(Ii, Si, Gi, vi))
        }
        return Ui
      }
    }
    class PU {
      constructor(ii, ui, Ui) {
        this.view = ii, this.state = ui, this.transactions = Ui, this.flags = 0, this.startState = ii.state, this.changes = ei.ChangeSet.empty(this.startState.doc.length);
        for (let ei of Ui) this.changes = this.changes.compose(ei.changes);
        let Ri = [];
        this.changes.iterChangedRanges(((ii, ui, Ui, ei) => Ri.push(new SU(ii, ui, Ui, ei)))), this.changedRanges = Ri
      }
      static create(ii, ui, Ui) {
        return new PU(ii, ui, Ui)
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
        return this.transactions.some((ii => ii.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const DU = [];
    class ZU {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ii, this.length = ui, this.flags = Ui, this.parent = null, ii.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return DU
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
      sync(ii) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let ii = this.domAttrs;
          ii && function(ii, ui) {
            for (let Ui = ii.attributes.length - 1; Ui >= 0; Ui--) {
              let ei = ii.attributes[Ui].name;
              null == ui[ei] && ii.removeAttribute(ei)
            }
            for (let Ui in ui) {
              let ei = ui[Ui];
              "style" == Ui ? ii.style.cssText = ei : ii.getAttribute(Ui) != ei && ii.setAttribute(Ui, ei)
            }
          }(this.dom, ii)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(ii) {
        this.dom = ii, ii.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Ui of this.children) {
          if (Ui == ii) return ui;
          ui += Ui.length + Ui.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ii) {
        return this.posBefore(ii) + ii.length
      }
      covers(ii) {
        return !0
      }
      coordsIn(ii, ui) {
        return null
      }
      domPosFor(ii, ui) {
        let Ui = Mi(this.dom),
          ei = this.length ? ii > 0 : ui > 0;
        return new vu(this.parent.dom, Ui + (ei ? 1 : 0), 0 == ii || ii == this.length)
      }
      markDirty(ii) {
        this.flags &= -3, ii && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ii = this; ii; ii = ii.parent)
          if (ii instanceof zU) return ii;
        return null
      }
      static get(ii) {
        return ii.cmTile
      }
    }
    class XU extends ZU {
      constructor(ii) {
        super(ii, 0), this._children = []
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
      append(ii) {
        this.children.push(ii), ii.parent = this
      }
      sync(ii) {
        if (2 & this.flags) return;
        super.sync(ii);
        let ui, Ui = this.dom,
          ei = null,
          Ri = (null === ii || void 0 === ii ? void 0 : ii.node) == Ui ? ii : null,
          Wi = 0;
        for (let mi of this.children) {
          if (mi.sync(ii), Wi += mi.length + mi.breakAfter, ui = ei ? ei.nextSibling : Ui.firstChild, Ri && ui != mi.dom && (Ri.written = !0), mi.dom.parentNode == Ui)
            for (; ui && ui != mi.dom;) ui = QU(ui);
          else Ui.insertBefore(mi.dom, ui);
          ei = mi.dom
        }
        for (ui = ei ? ei.nextSibling : Ui.firstChild, Ri && ui && (Ri.written = !0); ui;) ui = QU(ui);
        this.length = Wi
      }
    }

    function QU(ii) {
      let ui = ii.nextSibling;
      return ii.parentNode.removeChild(ii), ui
    }
    class zU extends XU {
      constructor(ii, ui) {
        super(ui), this.view = ii
      }
      owns(ii) {
        for (; ii; ii = ii.parent)
          if (ii == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(ii) {
        for (;;) {
          if (!ii) return null;
          let ui = ZU.get(ii);
          if (ui && this.owns(ui)) return ui;
          ii = ii.parentNode
        }
      }
      blockTiles(ii) {
        for (let ui = [], Ui = this, ei = 0, Ri = 0;;)
          if (ei == Ui.children.length) {
            if (!ui.length) return;
            Ui = Ui.parent, Ui.breakAfter && Ri++, ei = ui.pop()
          } else {
            let Wi = Ui.children[ei++];
            if (Wi instanceof YU) ui.push(ei), Ui = Wi, ei = 0;
            else {
              let ui = Ri + Wi.length,
                Ui = ii(Wi, Ri);
              if (void 0 !== Ui) return Ui;
              Ri = ui + Wi.breakAfter
            }
          }
      }
      resolveBlock(ii, ui) {
        let Ui, ei, Ri = -1,
          Wi = -1;
        if (this.blockTiles(((mi, li) => {
            let Gi = li + mi.length;
            if (ii >= li && ii <= Gi) {
              if (mi.isWidget() && ui >= -1 && ui <= 1) {
                if (32 & mi.flags) return !0;
                16 & mi.flags && (Ui = void 0)
              }(li < ii || ii == Gi && (ui < -1 ? mi.length : mi.covers(1))) && (!Ui || !mi.isWidget() && Ui.isWidget()) && (Ui = mi, Ri = ii - li), (Gi > ii || ii == li && (ui > 1 ? mi.length : mi.covers(-1))) && (!ei || !mi.isWidget() && ei.isWidget()) && (ei = mi, Wi = ii - li)
            }
          })), !Ui && !ei) throw new Error("No tile at position " + ii);
        return Ui && ui < 0 || !ei ? {
          tile: Ui,
          offset: Ri
        } : {
          tile: ei,
          offset: Wi
        }
      }
    }
    class YU extends XU {
      constructor(ii, ui) {
        super(ii), this.wrapper = ui
      }
      isBlock() {
        return !0
      }
      covers(ii) {
        return !!this.children.length && (ii < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (ii, ui) {
        let Ui = new YU(ui || document.createElement(ii.tagName), ii);
        return ui || (Ui.flags |= 4), Ui
      }
    }
    class dU extends XU {
      constructor(ii, ui) {
        super(ii), this.attrs = ui
      }
      isLine() {
        return !0
      }
      static start(ii, ui, Ui) {
        let ei = new dU(ui || document.createElement("div"), ii);
        return ui && Ui || (ei.flags |= 4), ei
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ii, ui, Ui) {
        let ei = null,
          Ri = -1,
          Wi = null,
          mi = -1;
        ! function ii(li, Gi) {
          for (let Ii = 0, vi = 0; Ii < li.children.length && vi <= Gi; Ii++) {
            let Si = li.children[Ii],
              Pi = vi + Si.length;
            Pi >= Gi && (Si.isComposite() ? ii(Si, Gi - vi) : (!Wi || Wi.isHidden && (ui > 0 || Ui && sU(Wi, Si))) && (Pi > Gi || 32 & Si.flags) ? (Wi = Si, mi = Gi - vi) : (vi < Gi || 16 & Si.flags && !Si.isHidden) && (ei = Si, Ri = Gi - vi)), vi = Pi
          }
        }(this, ii);
        let li = (ui < 0 ? ei : Wi) || ei || Wi;
        return li ? {
          tile: li,
          offset: li == ei ? Ri : mi
        } : null
      }
      coordsIn(ii, ui) {
        let Ui = this.resolveInline(ii, ui, !0);
        return Ui ? Ui.tile.coordsIn(Math.max(0, Ui.offset), ui) : function(ii) {
          let ui = ii.dom.lastChild;
          if (!ui) return ii.dom.getBoundingClientRect();
          let Ui = ai(ui);
          return Ui[Ui.length - 1] || null
        }(this)
      }
      domIn(ii, ui) {
        let Ui = this.resolveInline(ii, ui);
        if (Ui) {
          let {
            tile: ii,
            offset: ei
          } = Ui;
          if (this.dom.contains(ii.dom)) return ii.isText() ? new vu(ii.dom, Math.min(ii.dom.nodeValue.length, ei)) : ii.domPosFor(ei, 16 & ii.flags ? 1 : 32 & ii.flags ? -1 : ui);
          let Ri = Ui.tile.parent,
            Wi = !1;
          for (let ui of Ri.children) {
            if (Wi) return new vu(ui.dom, 0);
            ui == Ui.tile && (Wi = !0)
          }
        }
        return new vu(this.dom, 0)
      }
    }

    function sU(ii, ui) {
      let Ui = ii.coordsIn(0, 1),
        ei = ui.coordsIn(0, 1);
      return Ui && ei && ei.top < Ui.bottom
    }
    class OU extends XU {
      constructor(ii, ui) {
        super(ii), this.mark = ui
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ii, ui) {
        let Ui = new OU(ui || document.createElement(ii.tagName), ii);
        return ui || (Ui.flags |= 4), Ui
      }
    }
    class tU extends ZU {
      constructor(ii, ui) {
        super(ii, ui.length), this.text = ui
      }
      sync(ii) {
        2 & this.flags || (super.sync(ii), this.dom.nodeValue != this.text && (ii && ii.node == this.dom && (ii.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(ii, ui) {
        let Ui = this.dom.nodeValue.length;
        ii > Ui && (ii = Ui);
        let ei = ii,
          Ri = ii,
          Wi = 0;
        0 == ii && ui < 0 || ii == Ui && ui >= 0 ? Ti.chrome || Ti.gecko || (ii ? (ei--, Wi = 1) : Ri < Ui && (Ri++, Wi = -1)) : ui < 0 ? ei-- : Ri < Ui && Ri++;
        let mi = Wu(this.dom, ei, Ri).getClientRects();
        if (!mi.length) return null;
        let li = mi[(Wi ? Wi < 0 : ui >= 0) ? 0 : mi.length - 1];
        return Ti.safari && !Wi && 0 == li.width && (li = Array.prototype.find.call(mi, (ii => ii.width)) || li), Wi ? Bi(li, Wi < 0) : li || null
      }
      static of (ii, ui) {
        let Ui = new tU(ui || document.createTextNode(ii), ii);
        return ui || (Ui.flags |= 2), Ui
      }
    }
    class TU extends ZU {
      constructor(ii, ui, Ui, ei) {
        super(ii, ui, ei), this.widget = Ui
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(ii) {
        return !(48 & this.flags) && (this.flags & (ii < 0 ? 64 : 128)) > 0
      }
      coordsIn(ii, ui) {
        return this.coordsInWidget(ii, ui, !1)
      }
      coordsInWidget(ii, ui, Ui) {
        let ei = this.widget.coordsAt(this.dom, ii, ui);
        if (ei) return ei;
        if (Ui) return Bi(this.dom.getBoundingClientRect(), this.length ? 0 == ii : ui <= 0);
        {
          let ui = this.dom.getClientRects(),
            Ui = null;
          if (!ui.length) return null;
          let ei = !!(16 & this.flags) || !(32 & this.flags) && ii > 0;
          for (let Ri = ei ? ui.length - 1 : 0; Ui = ui[Ri], !(ii > 0 ? 0 == Ri : Ri == ui.length - 1 || Ui.top < Ui.bottom); Ri += ei ? -1 : 1);
          return Bi(Ui, !ei)
        }
      }
      get overrideDOMText() {
        if (!this.length) return ei.J.empty;
        let {
          root: ii
        } = this;
        if (!ii) return ei.J.empty;
        let ui = this.posAtStart;
        return ii.view.state.doc.slice(ui, ui + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ii, ui, Ui, ei, Ri) {
        return Ri || (Ri = ii.toDOM(ui), ii.editable || (Ri.contentEditable = "false")), new TU(Ri, Ui, ii, ei)
      }
    }
    class qU extends ZU {
      constructor(ii) {
        let ui = document.createElement("img");
        ui.className = "cm-widgetBuffer", ui.setAttribute("aria-hidden", "true"), super(ui, 0, ii)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return ei.J.empty
      }
      coordsIn(ii) {
        return this.dom.getBoundingClientRect()
      }
    }
    class hU {
      constructor(ii) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ii
      }
      advance(ii, ui, Ui) {
        let {
          tile: ei,
          index: Ri,
          beforeBreak: Wi,
          parents: mi
        } = this;
        for (; ii || ui > 0;)
          if (ei.isComposite())
            if (Wi) {
              if (!ii) break;
              Ui && Ui.break(), ii--, Wi = !1
            } else if (Ri == ei.children.length) {
          if (!ii && !mi.length) break;
          Ui && Ui.leave(ei), Wi = !!ei.breakAfter, ({
            tile: ei,
            index: Ri
          } = mi.pop()), Ri++
        } else {
          let li = ei.children[Ri],
            Gi = li.breakAfter;
          !(ui > 0 ? li.length <= ii : li.length < ii) || Ui && !1 === Ui.skip(li, 0, li.length) && li.isComposite ? (mi.push({
            tile: ei,
            index: Ri
          }), ei = li, Ri = 0, Ui && li.isComposite() && Ui.enter(li)) : (Wi = !!Gi, Ri++, ii -= li.length)
        } else if (Ri == ei.length) Wi = !!ei.breakAfter, ({
          tile: ei,
          index: Ri
        } = mi.pop()), Ri++;
        else {
          if (!ii) break;
          {
            let ui = Math.min(ii, ei.length - Ri);
            Ui && Ui.skip(ei, Ri, Ri + ui), ii -= ui, Ri += ui
          }
        }
        return this.tile = ei, this.index = Ri, this.beforeBreak = Wi, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class gU {
      constructor(ii, ui, Ui, ei) {
        this.from = ii, this.to = ui, this.wrapper = Ui, this.rank = ei
      }
    }
    class rU {
      constructor(ii, ui, Ui) {
        this.cache = ii, this.root = ui, this.blockWrappers = Ui, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ii, ui, Ui, ei) {
        var Ri;
        this.flushBuffer();
        let Wi = this.ensureMarks(ui, Ui),
          mi = Wi.lastChild;
        if (mi && mi.isText() && !(8 & mi.flags) && mi.length + ii.length < 512) {
          this.cache.reused.set(mi, 2), (Wi.children[Wi.children.length - 1] = new tU(mi.dom, mi.text + ii)).parent = Wi
        } else Wi.append(ei || tU.of(ii, null === (Ri = this.cache.find(tU)) || void 0 === Ri ? void 0 : Ri.dom));
        this.pos += ii.length, this.afterWidget = null
      }
      addComposition(ii, ui) {
        let Ui = this.curLine;
        Ui.dom != ui.line.dom && (Ui.setDOM(this.cache.reused.has(ui.line) ? fU(ui.line.dom) : ui.line.dom), this.cache.reused.set(ui.line, 2));
        let ei = Ui;
        for (let mi = ui.marks.length - 1; mi >= 0; mi--) {
          let ii = ui.marks[mi],
            Ui = ei.lastChild;
          if (Ui instanceof OU && Ui.mark.eq(ii.mark)) Ui.dom != ii.dom && Ui.setDOM(fU(ii.dom)), ei = Ui;
          else {
            if (this.cache.reused.get(ii)) {
              let ui = ZU.get(ii.dom);
              ui && ui.setDOM(fU(ii.dom))
            }
            let ui = OU.of(ii.mark, ii.dom);
            ei.append(ui), ei = ui
          }
          this.cache.reused.set(ii, 2)
        }
        let Ri = ZU.get(ii.text);
        Ri && this.cache.reused.set(Ri, 2);
        let Wi = new tU(ii.text, ii.text.nodeValue);
        Wi.flags |= 8, ei.append(Wi)
      }
      addInlineWidget(ii, ui, Ui) {
        let ei = this.afterWidget && 48 & ii.flags && (48 & this.afterWidget.flags) == (48 & ii.flags);
        ei || this.flushBuffer();
        let Ri = this.ensureMarks(ui, Ui);
        ei || 16 & ii.flags || Ri.append(this.getBuffer(1)), Ri.append(ii), this.pos += ii.length, this.afterWidget = ii
      }
      addMark(ii, ui, Ui) {
        this.flushBuffer(), this.ensureMarks(ui, Ui).append(ii), this.pos += ii.length, this.afterWidget = null
      }
      addBlockWidget(ii) {
        this.getBlockPos().append(ii), this.pos += ii.length, this.lastBlock = ii, this.endLine()
      }
      continueWidget(ii) {
        (this.afterWidget || this.lastBlock).length += ii, this.pos += ii
      }
      addLineStart(ii, ui) {
        var Ui;
        ii || (ii = EU);
        let ei = dU.start(ii, ui || (null === (Ui = this.cache.find(dU)) || void 0 === Ui ? void 0 : Ui.dom), !!ui);
        this.getBlockPos().append(this.lastBlock = this.curLine = ei)
      }
      addLine(ii) {
        this.getBlockPos().append(ii), this.pos += ii.length, this.lastBlock = ii, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(ii) {
        this.blockPosCovered() || this.addLineStart(ii)
      }
      ensureLine(ii) {
        this.curLine || this.addLineStart(ii)
      }
      ensureMarks(ii, ui) {
        var Ui;
        let ei = this.curLine;
        for (let Ri = ii.length - 1; Ri >= 0; Ri--) {
          let Wi, mi = ii[Ri];
          if (ui > 0 && (Wi = ei.lastChild) && Wi instanceof OU && Wi.mark.eq(mi)) ei = Wi, ui--;
          else {
            let ii = OU.of(mi, null === (Ui = this.cache.find(OU, (ii => ii.mark.eq(mi)))) || void 0 === Ui ? void 0 : Ui.dom);
            ei.append(ii), ei = ii, ui = 0
          }
        }
        return ei
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ii = this.curLine.lastChild;
          ii && HU(this.curLine, !1) && ("BR" == ii.dom.nodeName || !ii.isWidget() || Ti.ios && HU(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(yU, 0, 32) || new TU(yU.toDOM(), 0, yU, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ii = this.wrappers.length - 1; ii >= 0; ii--) this.wrappers[ii].to < this.pos && this.wrappers.splice(ii, 1);
        for (let ii = this.blockWrappers; ii.value && ii.from <= this.pos; ii.next())
          if (ii.to >= this.pos) {
            let ui = new gU(ii.from, ii.to, ii.value, ii.rank),
              Ui = this.wrappers.length;
            for (; Ui > 0 && (this.wrappers[Ui - 1].rank - ui.rank || this.wrappers[Ui - 1].to - ui.to) < 0;) Ui--;
            this.wrappers.splice(Ui, 0, ui)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ii;
        this.updateBlockWrappers();
        let ui = this.root;
        for (let Ui of this.wrappers) {
          let ei = ui.lastChild;
          if (Ui.from < this.pos && ei instanceof YU && ei.wrapper.eq(Ui.wrapper)) ui = ei;
          else {
            let ei = YU.of(Ui.wrapper, null === (ii = this.cache.find(YU, (ii => ii.wrapper.eq(Ui.wrapper)))) || void 0 === ii ? void 0 : ii.dom);
            ui.append(ei), ui = ei
          }
        }
        return ui
      }
      blockPosCovered() {
        let ii = this.lastBlock;
        return null != ii && !ii.breakAfter && (!ii.isWidget() || (160 & ii.flags) > 0)
      }
      getBuffer(ii) {
        let ui = 2 | (ii < 0 ? 16 : 32),
          Ui = this.cache.find(qU, void 0, 1);
        return Ui && (Ui.flags = ui), Ui || new qU(ui)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class kU {
      constructor(ii) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ii.iter()
      }
      skip(ii) {
        this.textOff + ii <= this.text.length ? this.textOff += ii : (this.skipCount += ii - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ii) {
        if (this.textOff == this.text.length) {
          let {
            value: ui,
            lineBreak: Ui,
            done: ei
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, ei) throw new Error("Ran out of text content when drawing inline views");
          this.text = ui;
          let Ri = this.textOff = Math.min(ii, ui.length);
          return Ui ? null : ui.slice(0, Ri)
        }
        let ui = Math.min(this.text.length, this.textOff + ii),
          Ui = this.text.slice(this.textOff, ui);
        return this.textOff = ui, Ui
      }
    }
    const jU = [TU, dU, tU, OU, qU, YU, zU];
    for (let Em = 0; Em < jU.length; Em++) jU[Em].bucket = Em;
    class nU {
      constructor(ii) {
        this.view = ii, this.buckets = jU.map((() => [])), this.index = jU.map((() => 0)), this.reused = new Map
      }
      add(ii) {
        let ui = ii.constructor.bucket,
          Ui = this.buckets[ui];
        Ui.length < 6 ? Ui.push(ii) : Ui[this.index[ui] = (this.index[ui] + 1) % 6] = ii
      }
      find(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          ei = ii.bucket,
          Ri = this.buckets[ei],
          Wi = this.index[ei];
        for (let mi = Ri.length - 1; mi >= 0; mi--) {
          let ii = (mi + Wi) % Ri.length,
            li = Ri[ii];
          if ((!ui || ui(li)) && !this.reused.has(li)) return Ri.splice(ii, 1), ii < Wi && this.index[ei]--, this.reused.set(li, Ui), li
        }
        return null
      }
      findWidget(ii, ui, Ui) {
        let ei = this.buckets[0];
        if (ei.length)
          for (let Ri = 0, Wi = 0;; Ri++) {
            if (Ri == ei.length) {
              if (Wi) return null;
              Wi = 1, Ri = 0
            }
            let mi = ei[Ri];
            if (!this.reused.has(mi) && (0 == Wi ? mi.widget.compare(ii) : mi.widget.constructor == ii.constructor && ii.updateDOM(mi.dom, this.view, mi.widget))) return ei.splice(Ri, 1), Ri < this.index[0] && this.index[0]--, mi.widget == ii && mi.length == ui && (497 & mi.flags) == Ui ? (this.reused.set(mi, 1), mi) : (this.reused.set(mi, 2), new TU(mi.dom, ui, ii, -498 & mi.flags | Ui))
          }
      }
      reuse(ii) {
        return this.reused.set(ii, 1), ii
      }
      maybeReuse(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ii)) return this.reused.set(ii, ui), ii.dom
      }
      clear() {
        for (let ii = 0; ii < this.buckets.length; ii++) this.buckets[ii].length = this.index[ii] = 0
      }
    }
    class VU {
      constructor(ii, ui, Ui, Ri, Wi) {
        this.view = ii, this.lu = Ri, this.disallowBlockEffectsFor = Wi, this.openWidget = !1, this.openMarks = 0, this.cache = new nU(ii), this.text = new kU(ii.state.doc), this.builder = new rU(this.cache, new zU(ii, ii.contentDOM), ei.y.iter(Ui)), this.cache.reused.set(ui, 2), this.old = new hU(ui), this.reuseWalker = {
          skip: (ii, ui, Ui) => {
            if (this.cache.add(ii), ii.isComposite()) return !1
          },
          enter: ii => this.cache.add(ii),
          leave: () => {},
          break: () => {}
        }
      }
      run(ii, ui) {
        let Ui = ui && this.getCompositionContext(ui.text);
        for (let ei = 0, Ri = 0, Wi = 0;;) {
          let mi = Wi < ii.length ? ii[Wi++] : null,
            li = mi ? mi.fromA : this.old.root.length;
          if (li > ei) {
            let ii = li - ei;
            this.preserve(ii, !Wi, !mi), ei = li, Ri += ii
          }
          if (!mi) break;
          ui && mi.fromA <= ui.range.fromA && mi.toA >= ui.range.toA ? (this.forward(mi.fromA, ui.range.fromA, ui.range.fromA < ui.range.toA ? 1 : -1), this.emit(Ri, ui.range.fromB), this.cache.clear(), this.builder.addComposition(ui, Ui), this.text.skip(ui.range.toB - ui.range.fromB), this.forward(ui.range.fromA, mi.toA), this.emit(ui.range.toB, mi.toB)) : (this.forward(mi.fromA, mi.toA), this.emit(Ri, mi.toB)), Ri = mi.toB, ei = mi.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ii, ui, Ui) {
        let ei = function(ii) {
            let ui = [];
            for (let Ui = ii.parents.length; Ui > 1; Ui--) {
              let ei = Ui == ii.parents.length ? ii.tile : ii.parents[Ui].tile;
              ei instanceof OU && ui.push(ei.mark)
            }
            return ui
          }(this.old),
          Ri = this.openMarks;
        this.old.advance(ii, Ui ? 1 : -1, {
          skip: (ii, ui, Ui) => {
            if (ii.isWidget())
              if (this.openWidget) this.builder.continueWidget(Ui - ui);
              else {
                let Wi = Ui > 0 || ui < ii.length ? TU.of(ii.widget, this.view, Ui - ui, 496 & ii.flags, this.cache.maybeReuse(ii)) : this.cache.reuse(ii);
                256 & Wi.flags ? (Wi.flags &= -2, this.builder.addBlockWidget(Wi)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Wi, ei, Ri), Ri = ei.length)
              }
            else if (ii.isText()) this.builder.ensureLine(null), ui || Ui != ii.length || this.cache.reused.has(ii) ? (this.cache.add(ii), this.builder.addText(ii.text.slice(ui, Ui), ei, Ri)) : this.builder.addText(ii.text, ei, Ri, this.cache.reuse(ii)), Ri = ei.length;
            else if (ii.isLine()) ii.flags &= -2, this.cache.reused.set(ii, 1), this.builder.addLine(ii);
            else if (ii instanceof qU) this.cache.add(ii);
            else {
              if (!(ii instanceof OU)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ii, ei, Ri), this.cache.reused.set(ii, 1), Ri = ei.length
            }
            this.openWidget = !1
          },
          enter: ii => {
            ii.isLine() ? this.builder.addLineStart(ii.attrs, this.cache.maybeReuse(ii)) : (this.cache.add(ii), ii instanceof OU && ei.unshift(ii.mark)), this.openWidget = !1
          },
          leave: ii => {
            ii.isLine() ? ei.length && (ei.length = Ri = 0) : ii instanceof OU && (ei.shift(), Ri = Math.min(Ri, ei.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ii)
      }
      emit(ii, ui) {
        let Ui = null,
          Ri = this.builder,
          Wi = 0,
          mi = ei.y.spans(this.lu, ii, ui, {
            point: (ii, ui, ei, mi, li, Gi) => {
              if (ei instanceof Ni) {
                if (this.disallowBlockEffectsFor[Gi]) {
                  if (ei.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (ui > this.view.state.doc.lineAt(ii).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Wi = mi.length, li > mi.length) Ri.continueWidget(ui - ii);
                else {
                  let Wi = ei.widget || (ei.block ? NU.block : NU.inline),
                    Gi = function(ii) {
                      let ui = ii.isReplace ? (ii.startSide < 0 ? 64 : 0) | (ii.endSide > 0 ? 128 : 0) : ii.startSide > 0 ? 32 : 16;
                      ii.block && (ui |= 256);
                      return ui
                    }(ei),
                    Ii = this.cache.findWidget(Wi, ui - ii, Gi) || TU.of(Wi, this.view, ui - ii, Gi);
                  ei.block ? (ei.startSide > 0 && Ri.addLineStartIfNotCovered(Ui), Ri.addBlockWidget(Ii)) : (Ri.ensureLine(Ui), Ri.addInlineWidget(Ii, mi, li))
                }
                Ui = null
              } else Ui = function(ii, ui) {
                let Ui = ui.spec.attributes,
                  ei = ui.spec.class;
                if (!Ui && !ei) return ii;
                ii || (ii = {
                  class: "cm-line"
                });
                Ui && qi(Ui, ii);
                ei && (ii.class += " " + ei);
                return ii
              }(Ui, ei);
              ui > ii && this.text.skip(ui - ii)
            },
            span: (ii, ui, ei, Wi) => {
              for (let mi = ii; mi < ui;) {
                let li = this.text.next(Math.min(512, ui - mi));
                null == li ? (Ri.addLineStartIfNotCovered(Ui), Ri.addBreak(), mi++) : (Ri.ensureLine(Ui), Ri.addText(li, ei, mi == ii ? Wi : ei.length), mi += li.length), Ui = null
              }
            }
          });
        Ri.addLineStartIfNotCovered(Ui), this.openWidget = mi > Wi, this.openMarks = mi
      }
      forward(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        ui - ii <= 10 ? this.old.advance(ui - ii, Ui, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(ui - ii - 10, -1), this.old.advance(5, Ui, this.reuseWalker))
      }
      getCompositionContext(ii) {
        let ui = [],
          Ui = null;
        for (let ei = ii.parentNode;; ei = ei.parentNode) {
          let ii = ZU.get(ei);
          if (ei == this.view.contentDOM) break;
          ii instanceof OU ? ui.push(ii) : (null === ii || void 0 === ii ? void 0 : ii.isLine()) ? Ui = ii : ii instanceof YU || ("DIV" != ei.nodeName || Ui || ei == this.view.contentDOM ? Ui || ui.push(OU.of(new Ei({
            tagName: ei.nodeName.toLowerCase(),
            attributes: ji(ei)
          }), ei)) : Ui = new dU(ei, EU))
        }
        return {
          line: Ui,
          marks: ui
        }
      }
    }

    function HU(ii, ui) {
      let Ui = ii => {
        for (let ei of ii.children)
          if ((ui ? ei.isText() : ei.length) || Ui(ei)) return !0;
        return !1
      };
      return Ui(ii)
    }
    const EU = {
      class: "cm-line"
    };

    function fU(ii) {
      let ui = ZU.get(ii);
      return ui && ui.setDOM(ii.cloneNode()), ii
    }
    class NU extends ni {
      constructor(ii) {
        super(), this.tag = ii
      }
      eq(ii) {
        return ii.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(ii) {
        return ii.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    NU.inline = new NU("span"), NU.block = new NU("div");
    const yU = new class extends ni {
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
    class KU {
      constructor(ii) {
        this.view = ii, this.lu = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Hi.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new zU(ii, ii.contentDOM), this.updateInner([new SU(0, 0, 0, ii.state.doc.length)], null)
      }
      update(ii) {
        var ui;
        let Ui = ii.changedRanges;
        this.minWidth > 0 && Ui.length && (Ui.every((ii => {
          let {
            fromA: ui,
            toA: Ui
          } = ii;
          return Ui < this.minWidthFrom || ui > this.minWidthTo
        })) ? (this.minWidthFrom = ii.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ii.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ii);
        let Ri = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (ui = this.domChanged) || void 0 === ui ? void 0 : ui.newSel) ? Ri = this.domChanged.newSel.head : function(ii, ui) {
          let Ui = !1;
          ui && ii.iterChangedRanges(((ii, ei) => {
            ii < ui.to && ei > ui.from && (Ui = !0)
          }));
          return Ui
        }(ii.changes, this.hasComposition) || ii.selectionSet || (Ri = ii.state.selection.main.head));
        let Wi = Ri > -1 ? function(ii, ui, Ui) {
          let ei = oU(ii, Ui);
          if (!ei) return null;
          let {
            node: Ri,
            from: Wi,
            to: mi
          } = ei, li = Ri.nodeValue;
          if (/[\n\r]/.test(li)) return null;
          if (ii.state.doc.sliceString(ei.from, ei.to) != li) return null;
          let Gi = ui.invertedDesc;
          return {
            range: new SU(Gi.mapPos(Wi), Gi.mapPos(mi), Wi, mi),
            text: Ri
          }
        }(this.view, ii.changes, Ri) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: ui,
            to: ei
          } = this.hasComposition;
          Ui = new SU(ui, ei, ii.changes.mapPos(ui, -1), ii.changes.mapPos(ei, 1)).addToSet(Ui.slice())
        }
        this.hasComposition = Wi ? {
          from: Wi.range.fromB,
          to: Wi.range.toB
        } : null, (Ti.ie || Ti.chrome) && !Wi && ii && ii.state.doc.lines != ii.startState.doc.lines && (this.forceSelection = !0);
        let mi = this.lu,
          li = this.blockWrappers;
        this.updateDeco();
        let Gi = function(ii, ui, Ui) {
          let Ri = new FU;
          return ei.y.compare(ii, ui, Ui, Ri), Ri.changes
        }(mi, this.lu, ii.changes);
        Gi.length && (Ui = SU.extendWithRanges(Ui, Gi));
        let Ii = function(ii, ui, Ui) {
          let Ri = new xU;
          return ei.y.compare(ii, ui, Ui, Ri), Ri.changes
        }(li, this.blockWrappers, ii.changes);
        return Ii.length && (Ui = SU.extendWithRanges(Ui, Ii)), Wi && !Ui.some((ii => ii.fromA <= Wi.range.fromA && ii.toA >= Wi.range.toA)) && (Ui = Wi.range.addToSet(Ui.slice())), !(2 & this.tile.flags && 0 == Ui.length) && (this.updateInner(Ui, Wi), ii.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ii, ui) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Ui
        } = this.view;
        Ui.ignore((() => {
          if (ui || ii.length) {
            let Ui = this.tile,
              ei = new VU(this.view, Ui, this.blockWrappers, this.lu, this.dynamicDecorationMap);
            ui && ZU.get(ui.text) && ei.cache.reused.set(ZU.get(ui.text), 2), this.tile = ei.run(ii, ui), cU(Ui, ei.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let ei = Ti.chrome || Ti.ios ? {
            node: Ui.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(ei), !ei || !ei.written && Ui.selectionRange.focusNode == ei.node && this.tile.dom.contains(ei.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let ei = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Ri of this.tile.children) Ri.isWidget() && Ri.widget instanceof aU && ei.push(Ri.dom);
        Ui.updateGaps(ei)
      }
      updateEditContextFormatting(ii) {
        this.editContextFormatting = this.editContextFormatting.map(ii.changes);
        for (let ui of ii.transactions)
          for (let ii of ui.effects) ii.is(bu) && (this.editContextFormatting = ii.value)
      }
      updateSelection() {
        let ii = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: ui
        } = this.tile, Ui = this.view.root.activeElement, ei = Ui == ui, Ri = !ei && !(this.view.state.facet(wu) || ui.tabIndex > -1) && xi(ui, this.view.observer.selectionRange) && !(Ui && ui.contains(Ui));
        if (!(ei || ii || Ri)) return;
        let Wi = this.forceSelection;
        this.forceSelection = !1;
        let mi, li, Gi = this.view.state.selection.main;
        if (Gi.empty ? li = mi = this.inlineDOMNearPos(Gi.anchor, Gi.assoc || 1) : (li = this.inlineDOMNearPos(Gi.head, Gi.head == Gi.from ? 1 : -1), mi = this.inlineDOMNearPos(Gi.anchor, Gi.anchor == Gi.from ? 1 : -1)), Ti.gecko && Gi.empty && !this.hasComposition && (1 == (Ii = mi).node.nodeType && Ii.node.firstChild && (0 == Ii.offset || "false" == Ii.node.childNodes[Ii.offset - 1].contentEditable) && (Ii.offset == Ii.node.childNodes.length || "false" == Ii.node.childNodes[Ii.offset].contentEditable))) {
          let ii = document.createTextNode("");
          this.view.observer.ignore((() => mi.node.insertBefore(ii, mi.node.childNodes[mi.offset] || null))), mi = li = new vu(ii, 0), Wi = !0
        }
        var Ii;
        let vi = this.view.observer.selectionRange;
        !Wi && vi.focusNode && (Ai(mi.node, mi.offset, vi.anchorNode, vi.anchorOffset) && Ai(li.node, li.offset, vi.focusNode, vi.focusOffset) || this.suppressWidgetCursorChange(vi, Gi)) || (this.view.observer.ignore((() => {
          Ti.android && Ti.chrome && ui.contains(vi.focusNode) && function(ii, ui) {
            for (let Ui = ii; Ui && Ui != ui; Ui = Ui.assignedSlot || Ui.parentNode)
              if (1 == Ui.nodeType && "false" == Ui.contentEditable) return !0;
            return !1
          }(vi.focusNode, ui) && (ui.blur(), ui.focus({
            preventScroll: !0
          }));
          let ii = oi(this.view.root);
          if (ii)
            if (Gi.empty) {
              if (Ti.gecko) {
                let ii = (ei = mi.node, Wi = mi.offset, 1 != ei.nodeType ? 0 : (Wi && "false" == ei.childNodes[Wi - 1].contentEditable ? 1 : 0) | (Wi < ei.childNodes.length && "false" == ei.childNodes[Wi].contentEditable ? 2 : 0));
                if (ii && 3 != ii) {
                  let ui = (1 == ii ? Gu : Iu)(mi.node, mi.offset);
                  ui && (mi = new vu(ui.node, ui.offset))
                }
              }
              ii.collapse(mi.node, mi.offset), null != Gi.bidiLevel && void 0 !== ii.caretBidiLevel && (ii.caretBidiLevel = Gi.bidiLevel)
            } else if (ii.extend) {
            ii.collapse(mi.node, mi.offset);
            try {
              ii.extend(li.node, li.offset)
            } catch (Ii) {}
          } else {
            let ui = document.createRange();
            Gi.anchor > Gi.head && ([mi, li] = [li, mi]), ui.setEnd(li.node, li.offset), ui.setStart(mi.node, mi.offset), ii.removeAllRanges(), ii.addRange(ui)
          } else;
          var ei, Wi;
          Ri && this.view.root.activeElement == ui && (ui.blur(), Ui && Ui.focus())
        })), this.view.observer.setSelectionRange(mi, li)), this.impreciseAnchor = mi.precise ? null : new vu(vi.anchorNode, vi.anchorOffset), this.impreciseHead = li.precise ? null : new vu(vi.focusNode, vi.focusOffset)
      }
      suppressWidgetCursorChange(ii, ui) {
        return this.hasComposition && ui.empty && Ai(ii.focusNode, ii.focusOffset, ii.anchorNode, ii.anchorOffset) && this.posFromDOM(ii.focusNode, ii.focusOffset) == ui.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ii
        } = this, ui = ii.state.selection.main, Ui = oi(ii.root), {
          anchorNode: ei,
          anchorOffset: Ri
        } = ii.observer.selectionRange;
        if (!Ui || !ui.empty || !ui.assoc || !Ui.modify) return;
        let Wi = this.lineAt(ui.head, ui.assoc);
        if (!Wi) return;
        let mi = Wi.posAtStart;
        if (ui.head == mi || ui.head == mi + Wi.length) return;
        let li = this.coordsAt(ui.head, -1),
          Gi = this.coordsAt(ui.head, 1);
        if (!li || !Gi || li.bottom > Gi.top) return;
        let Ii = this.domAtPos(ui.head + ui.assoc, ui.assoc);
        Ui.collapse(Ii.node, Ii.offset), Ui.modify("move", ui.assoc < 0 ? "forward" : "backward", "lineboundary"), ii.observer.readSelectionRange();
        let vi = ii.observer.selectionRange;
        ii.docView.posFromDOM(vi.anchorNode, vi.anchorOffset) != ui.from && Ui.collapse(ei, Ri)
      }
      posFromDOM(ii, ui) {
        let Ui = this.tile.nearest(ii);
        if (!Ui) return 2 & this.tile.dom.compareDocumentPosition(ii) ? 0 : this.view.state.doc.length;
        let ei = Ui.posAtStart;
        if (!Ui.isComposite()) return Ui.isText() ? ii == Ui.dom ? ei + ui : ei + (ui ? Ui.length : 0) : ei;
        {
          let Ri;
          if (ii == Ui.dom) Ri = Ui.dom.childNodes[ui];
          else {
            let ei = 0 == wi(ii) ? 0 : 0 == ui ? -1 : 1;
            for (;;) {
              let ui = ii.parentNode;
              if (ui == Ui.dom) break;
              0 == ei && ui.firstChild != ui.lastChild && (ei = ii == ui.firstChild ? -1 : 1), ii = ui
            }
            Ri = ei < 0 ? ii : ii.nextSibling
          }
          if (Ri == Ui.dom.firstChild) return ei;
          for (; Ri && !ZU.get(Ri);) Ri = Ri.nextSibling;
          if (!Ri) return ei + Ui.length;
          for (let ii = 0, ui = ei;; ii++) {
            let ei = Ui.children[ii];
            if (ei.dom == Ri) return ui;
            ui += ei.length + ei.breakAfter
          }
        }
      }
      domAtPos(ii, ui) {
        let {
          tile: Ui,
          offset: ei
        } = this.tile.resolveBlock(ii, ui);
        return Ui.isWidget() ? Ui.domPosFor(ii, ui) : Ui.domIn(ei, ui)
      }
      inlineDOMNearPos(ii, ui) {
        let Ui, ei, Ri = -1,
          Wi = !1,
          mi = -1,
          li = !1;
        return this.tile.blockTiles(((ui, Gi) => {
          if (ui.isWidget()) {
            if (32 & ui.flags && Gi >= ii) return !0;
            16 & ui.flags && (Wi = !0)
          } else {
            let Ii = Gi + ui.length;
            if (Gi <= ii && (Ui = ui, Ri = ii - Gi, Wi = Ii < ii), Ii >= ii && !ei && (ei = ui, mi = ii - Gi, li = Gi > ii), Gi > ii && ei) return !0
          }
        })), Ui || ei ? (Wi && ei ? Ui = null : li && Ui && (ei = null), Ui && ui < 0 || !ei ? Ui.domIn(Ri, ui) : ei.domIn(mi, ui)) : this.domAtPos(ii, ui)
      }
      coordsAt(ii, ui) {
        let {
          tile: Ui,
          offset: ei
        } = this.tile.resolveBlock(ii, ui);
        return Ui.isWidget() ? Ui.widget instanceof aU ? null : Ui.coordsInWidget(ei, ui, !0) : Ui.coordsIn(ei, ui)
      }
      lineAt(ii, ui) {
        let {
          tile: Ui
        } = this.tile.resolveBlock(ii, ui);
        return Ui.isLine() ? Ui : null
      }
      coordsForChar(ii) {
        let {
          tile: ui,
          offset: Ui
        } = this.tile.resolveBlock(ii, 1);
        if (!ui.isLine()) return null;
        return function ii(ui, Ui) {
          if (ui.isComposite())
            for (let ei of ui.children) {
              if (ei.length >= Ui) {
                let ui = ii(ei, Ui);
                if (ui) return ui
              }
              if ((Ui -= ei.length) < 0) break
            } else if (ui.isText() && Ui < ui.length) {
              let ii = (0, ei.$)(ui.text, Ui);
              if (ii == Ui) return null;
              let Ri = Wu(ui.dom, Ui, ii).getClientRects();
              for (let ui = 0; ui < Ri.length; ui++) {
                let ii = Ri[ui];
                if (ui == Ri.length - 1 || ii.top < ii.bottom && ii.left < ii.right) return ii
              }
            } return null
        }(ui, Ui)
      }
      measureVisibleLineHeights(ii) {
        let ui = [],
          {
            from: Ui,
            to: ei
          } = ii,
          Ri = this.view.contentDOM.clientWidth,
          Wi = Ri > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          mi = -1,
          li = this.view.textDirection == Su.LTR,
          Gi = 0,
          Ii = (ii, vi, Si) => {
            for (let Pi = 0; Pi < ii.children.length && !(vi > ei); Pi++) {
              let ei = ii.children[Pi],
                Di = vi + ei.length,
                Zi = ei.dom.getBoundingClientRect(),
                {
                  height: Xi
                } = Zi;
              if (Si && !Pi && (Gi += Zi.top - Si.top), ei instanceof YU) Di > Ui && Ii(ei, vi, Zi);
              else if (vi >= Ui && (Gi > 0 && ui.push(-Gi), ui.push(Xi + Gi), Gi = 0, Wi)) {
                let ii = ei.dom.lastChild,
                  ui = ii ? ai(ii) : [];
                if (ui.length) {
                  let ii = ui[ui.length - 1],
                    Ui = li ? ii.right - Zi.left : Zi.right - ii.left;
                  Ui > mi && (mi = Ui, this.minWidth = Ri, this.minWidthFrom = vi, this.minWidthTo = Di)
                }
              }
              Si && Pi == ii.children.length - 1 && (Gi += Si.bottom - Zi.bottom), vi = Di + ei.breakAfter
            }
          };
        return Ii(this.tile, 0, null), ui
      }
      textDirectionAt(ii) {
        let {
          tile: ui
        } = this.tile.resolveBlock(ii, 1);
        return "rtl" == getComputedStyle(ui.dom).direction ? Su.RTL : Su.LTR
      }
      measureTextSize() {
        let ii = this.tile.blockTiles((ii => {
          if (ii.isLine() && ii.children.length && ii.length <= 20) {
            let ui, Ui = 0;
            for (let ei of ii.children) {
              if (!ei.isText() || /[^ -~]/.test(ei.text)) return;
              let ii = ai(ei.dom);
              if (1 != ii.length) return;
              Ui += ii[0].width, ui = ii[0].height
            }
            if (Ui) return {
              lineHeight: ii.dom.getBoundingClientRect().height,
              charWidth: Ui / ii.length,
              textHeight: ui
            }
          }
        }));
        if (ii) return ii;
        let ui, Ui, ei, Ri = document.createElement("div");
        return Ri.className = "cm-line", Ri.style.width = "99999px", Ri.style.position = "absolute", Ri.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Ri);
          let ii = ai(Ri.firstChild)[0];
          ui = Ri.getBoundingClientRect().height, Ui = ii && ii.width ? ii.width / 27 : 7, ei = ii && ii.height ? ii.height : ui, Ri.remove()
        })), {
          lineHeight: ui,
          charWidth: Ui,
          textHeight: ei
        }
      }
      computeBlockGapDeco() {
        let ii = [],
          ui = this.view.viewState;
        for (let Ui = 0, ei = 0;; ei++) {
          let Ri = ei == ui.viewports.length ? null : ui.viewports[ei],
            Wi = Ri ? Ri.from - 1 : this.view.state.doc.length;
          if (Wi > Ui) {
            let ei = (ui.lineBlockAt(Wi).bottom - ui.lineBlockAt(Ui).top) / this.view.scaleY;
            ii.push(Hi.replace({
              widget: new aU(ei),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Ui, Wi))
          }
          if (!Ri) break;
          Ui = Ri.to + 1
        }
        return Hi.set(ii)
      }
      updateDeco() {
        let ii = 1,
          ui = this.view.state.facet(UU).map((ui => (this.dynamicDecorationMap[ii++] = "function" == typeof ui) ? ui(this.view) : ui)),
          Ui = !1,
          Ri = this.view.state.facet(RU).map(((ii, ui) => {
            let ei = "function" == typeof ii;
            return ei && (Ui = !0), ei ? ii(this.view) : ii
          }));
        for (Ri.length && (this.dynamicDecorationMap[ii++] = Ui, ui.push(ei.y.join(Ri))), this.lu = [this.editContextFormatting, ...ui, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ii < this.lu.length;) this.dynamicDecorationMap[ii++] = !1;
        this.blockWrappers = this.view.state.facet(eU).map((ii => "function" == typeof ii ? ii(this.view) : ii))
      }
      scrollIntoView(ii) {
        var ui;
        if (ii.isSnapshot) {
          let ui = this.view.viewState.lineBlockAt(ii.range.head);
          return this.view.scrollDOM.scrollTop = ui.top - ii.yMargin, void(this.view.scrollDOM.scrollLeft = ii.xMargin)
        }
        for (let vi of this.view.state.facet(au)) try {
          if (vi(this.view, ii.range, ii)) return !0
        } catch (Ii) {
          Ju(this.view.state, Ii, "scroll handler")
        }
        let Ui, {
            range: ei
          } = ii,
          Ri = this.coordsAt(ei.head, null !== (ui = ei.assoc) && void 0 !== ui ? ui : ei.empty ? 0 : ei.head > ei.anchor ? -1 : 1);
        if (!Ri) return;
        !ei.empty && (Ui = this.coordsAt(ei.anchor, ei.anchor > ei.head ? -1 : 1)) && (Ri = {
          left: Math.min(Ri.left, Ui.left),
          top: Math.min(Ri.top, Ui.top),
          right: Math.max(Ri.right, Ui.right),
          bottom: Math.max(Ri.bottom, Ui.bottom)
        });
        let Wi = IU(this.view),
          mi = {
            left: Ri.left - Wi.left,
            top: Ri.top - Wi.top,
            right: Ri.right + Wi.right,
            bottom: Ri.bottom + Wi.bottom
          },
          {
            offsetWidth: li,
            offsetHeight: Gi
          } = this.view.scrollDOM;
        if (function(ii, ui, Ui, ei, Ri, Wi, mi, li) {
            let Gi = ii.ownerDocument,
              Ii = Gi.defaultView || window;
            for (let vi = ii, Si = !1; vi && !Si;)
              if (1 == vi.nodeType) {
                let ii, Pi = vi == Gi.body,
                  Di = 1,
                  Zi = 1;
                if (Pi) ii = Li(Ii);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(vi).position) && (Si = !0), vi.scrollHeight <= vi.clientHeight && vi.scrollWidth <= vi.clientWidth) {
                    vi = vi.assignedSlot || vi.parentNode;
                    continue
                  }
                  let ui = vi.getBoundingClientRect();
                  ({
                    scaleX: Di,
                    scaleY: Zi
                  } = Ci(vi, ui)), ii = {
                    left: ui.left,
                    right: ui.left + vi.clientWidth * Di,
                    top: ui.top,
                    bottom: ui.top + vi.clientHeight * Zi
                  }
                }
                let Xi = 0,
                  Qi = 0;
                if ("nearest" == Ri) ui.top < ii.top + mi ? (Qi = ui.top - (ii.top + mi), Ui > 0 && ui.bottom > ii.bottom + Qi && (Qi = ui.bottom - ii.bottom + mi)) : ui.bottom > ii.bottom - mi && (Qi = ui.bottom - ii.bottom + mi, Ui < 0 && ui.top - Qi < ii.top && (Qi = ui.top - (ii.top + mi)));
                else {
                  let ei = ui.bottom - ui.top,
                    Wi = ii.bottom - ii.top;
                  Qi = ("center" == Ri && ei <= Wi ? ui.top + ei / 2 - Wi / 2 : "start" == Ri || "center" == Ri && Ui < 0 ? ui.top - mi : ui.bottom - Wi + mi) - ii.top
                }
                if ("nearest" == ei ? ui.left < ii.left + Wi ? (Xi = ui.left - (ii.left + Wi), Ui > 0 && ui.right > ii.right + Xi && (Xi = ui.right - ii.right + Wi)) : ui.right > ii.right - Wi && (Xi = ui.right - ii.right + Wi, Ui < 0 && ui.left < ii.left + Xi && (Xi = ui.left - (ii.left + Wi))) : Xi = ("center" == ei ? ui.left + (ui.right - ui.left) / 2 - (ii.right - ii.left) / 2 : "start" == ei == li ? ui.left - Wi : ui.right - (ii.right - ii.left) + Wi) - ii.left, Xi || Qi)
                  if (Pi) Ii.scrollBy(Xi, Qi);
                  else {
                    let ii = 0,
                      Ui = 0;
                    if (Qi) {
                      let ii = vi.scrollTop;
                      vi.scrollTop += Qi / Zi, Ui = (vi.scrollTop - ii) * Zi
                    }
                    if (Xi) {
                      let ui = vi.scrollLeft;
                      vi.scrollLeft += Xi / Di, ii = (vi.scrollLeft - ui) * Di
                    }
                    ui = {
                      left: ui.left - ii,
                      top: ui.top - Ui,
                      right: ui.right - ii,
                      bottom: ui.bottom - Ui
                    }, ii && Math.abs(ii - Xi) < 1 && (ei = "nearest"), Ui && Math.abs(Ui - Qi) < 1 && (Ri = "nearest")
                  } if (Pi) break;
                (ui.top < ii.top || ui.bottom > ii.bottom || ui.left < ii.left || ui.right > ii.right) && (ui = {
                  left: Math.max(ui.left, ii.left),
                  right: Math.min(ui.right, ii.right),
                  top: Math.max(ui.top, ii.top),
                  bottom: Math.min(ui.bottom, ii.bottom)
                }), vi = vi.assignedSlot || vi.parentNode
              } else {
                if (11 != vi.nodeType) break;
                vi = vi.host
              }
          }(this.view.scrollDOM, mi, ei.head < ei.anchor ? -1 : 1, ii.x, ii.y, Math.max(Math.min(ii.xMargin, li), -li), Math.max(Math.min(ii.yMargin, Gi), -Gi), this.view.textDirection == Su.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Ri.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Ri.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ii = this.view.docView.lineAt(ei.head, 1);
          ii && ii.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ii) {
        let ui = ii => ii.isWidget() || ii.children.some(ui);
        return ui(this.tile.resolveBlock(ii, 1).tile)
      }
      destroy() {
        cU(this.tile)
      }
    }

    function cU(ii, ui) {
      let Ui = null === ui || void 0 === ui ? void 0 : ui.get(ii);
      if (1 != Ui) {
        null == Ui && ii.destroy();
        for (let Ui of ii.children) cU(Ui, ui)
      }
    }

    function oU(ii, ui) {
      let Ui = ii.observer.selectionRange;
      if (!Ui.focusNode) return null;
      let ei = Gu(Ui.focusNode, Ui.focusOffset),
        Ri = Iu(Ui.focusNode, Ui.focusOffset),
        Wi = ei || Ri;
      if (Ri && ei && Ri.node != ei.node) {
        let ui = ZU.get(Ri.node);
        if (!ui || ui.isText() && ui.text != Ri.node.nodeValue) Wi = Ri;
        else if (ii.docView.lastCompositionAfterCursor) {
          let ii = ZU.get(ei.node);
          !ii || ii.isText() && ii.text != ei.node.nodeValue || (Wi = Ri)
        }
      }
      if (ii.docView.lastCompositionAfterCursor = Wi != ei, !Wi) return null;
      let mi = ui - Wi.offset;
      return {
        from: mi,
        to: mi + Wi.node.nodeValue.length,
        node: Wi.node
      }
    }
    let FU = class {
      constructor() {
        this.changes = []
      }
      compareRange(ii, ui) {
        Ki(ii, ui, this.changes)
      }
      comparePoint(ii, ui) {
        Ki(ii, ui, this.changes)
      }
      boundChange(ii) {
        Ki(ii, ii, this.changes)
      }
    };
    class xU {
      constructor() {
        this.changes = []
      }
      compareRange(ii, ui) {
        Ki(ii, ui, this.changes)
      }
      comparePoint() {}
      boundChange(ii) {
        Ki(ii, ii, this.changes)
      }
    }
    class aU extends ni {
      constructor(ii) {
        super(), this.height = ii
      }
      toDOM() {
        let ii = document.createElement("div");
        return ii.className = "cm-gap", this.updateDOM(ii), ii
      }
      eq(ii) {
        return ii.height == this.height
      }
      updateDOM(ii) {
        return ii.style.height = this.height + "px", !0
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

    function AU(ii, ui, Ui) {
      let ei = ii.lineBlockAt(ui);
      if (Array.isArray(ei.type)) {
        let ii;
        for (let Ri of ei.type) {
          if (Ri.from > ui) break;
          if (!(Ri.to < ui)) {
            if (Ri.from < ui && Ri.to > ui) return Ri;
            ii && (Ri.type != Vi.Text || ii.type == Ri.type && !(Ui < 0 ? Ri.from < ui : Ri.to > ui)) || (ii = Ri)
          }
        }
        return ii || ei
      }
      return ei
    }

    function MU(ii, ui, Ui, ei) {
      let Ri = ii.state.doc.lineAt(ui.head),
        Wi = ii.bidiSpans(Ri),
        mi = ii.textDirectionAt(Ri.from);
      for (let li = ui, Gi = null;;) {
        let ui = ju(Ri, Wi, mi, li, Ui),
          Ii = ku;
        if (!ui) {
          if (Ri.number == (Ui ? ii.state.doc.lines : 1)) return li;
          Ii = "\n", Ri = ii.state.doc.line(Ri.number + (Ui ? 1 : -1)), Wi = ii.bidiSpans(Ri), ui = ii.visualLineSide(Ri, !Ui)
        }
        if (Gi) {
          if (!Gi(Ii)) return li
        } else {
          if (!ei) return ui;
          Gi = ei(Ii)
        }
        li = ui
      }
    }

    function bU(ii, ui, Ui) {
      for (;;) {
        let ei = 0;
        for (let Ri of ii) Ri.between(ui - 1, ui + 1, ((ii, Ri, Wi) => {
          if (ui > ii && ui < Ri) {
            let Wi = ei || Ui || (ui - ii < Ri - ui ? -1 : 1);
            ui = Wi < 0 ? ii : Ri, ei = Wi
          }
        }));
        if (!ei) return ui
      }
    }

    function JU(ii, ui) {
      let Ui = null;
      for (let Ri = 0; Ri < ui.IP.length; Ri++) {
        let Wi = ui.IP[Ri],
          mi = null;
        if (Wi.empty) {
          let ui = bU(ii, Wi.from, 0);
          ui != Wi.from && (mi = ei.k.cursor(ui, -1))
        } else {
          let ui = bU(ii, Wi.from, -1),
            Ui = bU(ii, Wi.to, 1);
          ui == Wi.from && Ui == Wi.to || (mi = ei.k.range(Wi.from == Wi.anchor ? ui : Ui, Wi.from == Wi.head ? ui : Ui))
        }
        mi && (Ui || (Ui = ui.IP.slice()), Ui[Ri] = mi)
      }
      return Ui ? ei.k.create(Ui, ui.mainIndex) : ui
    }

    function wU(ii, ui, Ui) {
      let Ri = bU(ii.state.facet(WU).map((ui => ui(ii))), Ui.from, ui.head > Ui.from ? -1 : 1);
      return Ri == Ui.from ? Ui : ei.k.cursor(Ri, Ri < Ui.from ? 1 : -1)
    }
    class BU {
      constructor(ii, ui) {
        this.pos = ii, this.assoc = ui
      }
    }

    function pU(ii, ui, Ui, Ri) {
      let Wi, mi = ii.contentDOM.getBoundingClientRect(),
        li = mi.top + ii.viewState.paddingTop,
        {
          x: Gi,
          y: Ii
        } = ui,
        vi = Ii - li;
      for (;;) {
        if (vi < 0) return new BU(0, 1);
        if (vi > ii.viewState.docHeight) return new BU(ii.state.doc.length, -1);
        if (Wi = ii.elementAtHeight(vi), null == Ri) break;
        if (Wi.type == Vi.Text) {
          if (Ri < 0 ? Wi.to < ii.viewport.from : Wi.from > ii.viewport.to) break;
          let ui = ii.docView.coordsAt(Ri < 0 ? Wi.from : Wi.to, Ri > 0 ? -1 : 1);
          if (ui && (Ri < 0 ? ui.top <= vi + li : ui.bottom >= vi + li)) break
        }
        let ui = ii.viewState.heightOracle.textHeight / 2;
        vi = Ri > 0 ? Wi.bottom + ui : Wi.top - ui
      }
      if (ii.viewport.from >= Wi.to || ii.viewport.to <= Wi.from) {
        if (Ui) return null;
        if (Wi.type == Vi.Text) {
          let ui = function(ii, ui, Ui, Ri, Wi) {
            let mi = Math.round((Ri - ui.left) * ii.defaultCharacterWidth);
            if (ii.lineWrapping && Ui.height > 1.5 * ii.defaultLineHeight) {
              let ui = ii.viewState.heightOracle.textHeight;
              mi += Math.floor((Wi - Ui.top - .5 * (ii.defaultLineHeight - ui)) / ui) * ii.viewState.heightOracle.lineLength
            }
            let li = ii.state.sliceDoc(Ui.from, Ui.to);
            return Ui.from + (0, ei.cb)(li, mi, ii.state.tabSize)
          }(ii, mi, Wi, Gi, Ii);
          return new BU(ui, ui == Wi.from ? 1 : -1)
        }
      }
      if (Wi.type != Vi.Text) return vi < (Wi.top + Wi.bottom) / 2 ? new BU(Wi.from, 1) : new BU(Wi.to, -1);
      let Si = ii.docView.lineAt(Wi.from, 2);
      return Si && Si.length == Wi.length || (Si = ii.docView.lineAt(Wi.from, -2)), new LU(ii, Gi, Ii, ii.textDirectionAt(Wi.from)).scanTile(Si, Wi.from)
    }
    class LU {
      constructor(ii, ui, Ui, ei) {
        this.view = ii, this.x = ui, this.y = Ui, this.baseDir = ei, this.line = null, this.spans = null
      }
      bidiSpansAt(ii) {
        return (!this.line || this.line.from > ii || this.line.to < ii) && (this.line = this.view.state.doc.lineAt(ii), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ii, ui) {
        let {
          line: Ui,
          spans: ei
        } = this.bidiSpansAt(ii);
        return ei[Ou.find(ei, ii - Ui.from, -1, ui)].level == this.baseDir
      }
      dirAt(ii, ui) {
        let {
          line: Ui,
          spans: ei
        } = this.bidiSpansAt(ii);
        return ei[Ou.find(ei, ii - Ui.from, -1, ui)].dir
      }
      bidiIn(ii, ui) {
        let {
          spans: Ui,
          line: ei
        } = this.bidiSpansAt(ii);
        return Ui.length > 1 || Ui.length && (Ui[0].level != this.baseDir || Ui[0].to + ei.from < ui)
      }
      scan(ii, ui) {
        let Ui, ei, Ri, Wi = 0,
          mi = ii.length - 1,
          li = new Set,
          Gi = this.bidiIn(ii[0], ii[mi]),
          Ii = -1,
          vi = 1e9;
        ii: for (; Wi < mi;) {
          let Si = mi - Wi,
            Pi = Wi + mi >> 1;
          ui: if (li.has(Pi)) {
            let ii = Wi + Math.floor(Math.random() * Si);
            for (let ui = 0; ui < Si; ui++) {
              if (!li.has(ii)) {
                Pi = ii;
                break ui
              }
              ii++, ii == mi && (ii = Wi)
            }
            break ii
          } li.add(Pi);
          let Di = ui(Pi);
          if (Di)
            for (let ui = 0; ui < Di.length; ui++) {
              let li = Di[ui],
                Si = 0;
              if (!(0 == li.width && Di.length > 1)) {
                if (li.bottom < this.y)(!Ui || Ui.bottom < li.bottom) && (Ui = li), Si = 1;
                else if (li.top > this.y)(!ei || ei.top > li.top) && (ei = li), Si = -1;
                else {
                  let ii = li.left > this.x ? this.x - li.left : li.right < this.x ? this.x - li.right : 0,
                    ui = Math.abs(ii);
                  ui < vi && (Ii = Pi, vi = ui, Ri = li), ii && (Si = ii < 0 == (this.baseDir == Su.LTR) ? -1 : 1)
                } - 1 != Si || Gi && !this.baseDirAt(ii[Pi], 1) ? 1 != Si || Gi && !this.baseDirAt(ii[Pi + 1], -1) || (Wi = Pi + 1) : mi = Pi
              }
            }
        }
        if (!Ri) {
          let Ri = Ui && (!ei || this.y - Ui.bottom < ei.top - this.y) ? Ui : ei;
          return this.y = (Ri.top + Ri.bottom) / 2, this.scan(ii, ui)
        }
        if (vi) {
          if (Ui && Ui.bottom > Ri.top) return this.y = Ui.bottom - 1, this.scan(ii, ui);
          if (ei && ei.top < Ri.bottom) return this.y = ei.top + 1, this.scan(ii, ui)
        }
        let Si = (Gi ? this.dirAt(ii[Ii], 1) : this.baseDir) == Su.LTR;
        return {
          i: Ii,
          after: this.x > (Ri.left + Ri.right) / 2 == Si
        }
      }
      scanText(ii, ui) {
        let Ui = [];
        for (let Wi = 0; Wi < ii.length; Wi = (0, ei.$)(ii.text, Wi)) Ui.push(ui + Wi);
        Ui.push(ui + ii.length);
        let Ri = this.scan(Ui, (ei => {
          let Ri = Ui[ei] - ui,
            Wi = Ui[ei + 1] - ui;
          return Wu(ii.dom, Ri, Wi).getClientRects()
        }));
        return Ri.after ? new BU(Ui[Ri.i + 1], -1) : new BU(Ui[Ri.i], 1)
      }
      scanTile(ii, ui) {
        if (!ii.length) return new BU(ui, 1);
        if (1 == ii.children.length) {
          let Ui = ii.children[0];
          if (Ui.isText()) return this.scanText(Ui, ui);
          if (Ui.isComposite()) return this.scanTile(Ui, ui)
        }
        let Ui = [ui];
        for (let mi = 0, li = ui; mi < ii.children.length; mi++) Ui.push(li += ii.children[mi].length);
        let ei = this.scan(Ui, (ui => {
            let Ui = ii.children[ui];
            return 48 & Ui.flags ? null : (1 == Ui.dom.nodeType ? Ui.dom : Wu(Ui.dom, 0, Ui.length)).getClientRects()
          })),
          Ri = ii.children[ei.i],
          Wi = Ui[ei.i];
        return Ri.isText() ? this.scanText(Ri, Wi) : Ri.isComposite() ? this.scanTile(Ri, Wi) : ei.after ? new BU(Ui[ei.i + 1], -1) : new BU(Wi, 1)
      }
    }
    const CU = "\uffff";
    class ie {
      constructor(ii, ui) {
        this.points = ii, this.view = ui, this.text = "", this.lineSeparator = ui.state.facet(ei.n.lineSeparator)
      }
      append(ii) {
        this.text += ii
      }
      lineBreak() {
        this.text += CU
      }
      readRange(ii, ui) {
        if (!ii) return this;
        let Ui = ii.parentNode;
        for (let ei = ii;;) {
          this.findPointBefore(Ui, ei);
          let ii = this.text.length;
          this.readNode(ei);
          let Ri = ZU.get(ei),
            Wi = ei.nextSibling;
          if (Wi == ui) {
            (null === Ri || void 0 === Ri ? void 0 : Ri.breakAfter) && !Wi && Ui != this.view.contentDOM && this.lineBreak();
            break
          }
          let mi = ZU.get(Wi);
          (Ri && mi ? Ri.breakAfter : (Ri ? Ri.breakAfter : bi(ei)) || bi(Wi) && ("BR" != ei.nodeName || (null === Ri || void 0 === Ri ? void 0 : Ri.isWidget())) && this.text.length > ii) && !Ue(Wi, ui) && this.lineBreak(), ei = Wi
        }
        return this.findPointBefore(Ui, ui), this
      }
      readTextNode(ii) {
        let ui = ii.nodeValue;
        for (let Ui of this.points) Ui.node == ii && (Ui.pos = this.text.length + Math.min(Ui.offset, ui.length));
        for (let Ui = 0, ei = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Ri, Wi = -1,
            mi = 1;
          if (this.lineSeparator ? (Wi = ui.indexOf(this.lineSeparator, Ui), mi = this.lineSeparator.length) : (Ri = ei.exec(ui)) && (Wi = Ri.index, mi = Ri[0].length), this.append(ui.slice(Ui, Wi < 0 ? ui.length : Wi)), Wi < 0) break;
          if (this.lineBreak(), mi > 1)
            for (let ui of this.points) ui.node == ii && ui.pos > this.text.length && (ui.pos -= mi - 1);
          Ui = Wi + mi
        }
      }
      readNode(ii) {
        let ui = ZU.get(ii),
          Ui = ui && ui.overrideDOMText;
        if (null != Ui) {
          this.findPointInside(ii, Ui.length);
          for (let ii = Ui.iter(); !ii.next().done;) ii.lineBreak ? this.lineBreak() : this.append(ii.value)
        } else 3 == ii.nodeType ? this.readTextNode(ii) : "BR" == ii.nodeName ? ii.nextSibling && this.lineBreak() : 1 == ii.nodeType && this.readRange(ii.firstChild, null)
      }
      findPointBefore(ii, ui) {
        for (let Ui of this.points) Ui.node == ii && ii.childNodes[Ui.offset] == ui && (Ui.pos = this.text.length)
      }
      findPointInside(ii, ui) {
        for (let Ui of this.points)(3 == ii.nodeType ? Ui.node == ii : ii.contains(Ui.node)) && (Ui.pos = this.text.length + (ue(ii, Ui.node, Ui.offset) ? ui : 0))
      }
    }

    function ue(ii, ui, Ui) {
      for (;;) {
        if (!ui || Ui < wi(ui)) return !1;
        if (ui == ii) return !0;
        Ui = Mi(ui) + 1, ui = ui.parentNode
      }
    }

    function Ue(ii, ui) {
      let Ui;
      for (; ii != ui && ii; ii = ii.nextSibling) {
        let ui = ZU.get(ii);
        if (!(null === ui || void 0 === ui ? void 0 : ui.isWidget())) return !1;
        ui && (Ui || (Ui = [])).push(ui)
      }
      if (Ui)
        for (let ei of Ui) {
          let ii = ei.overrideDOMText;
          if (null === ii || void 0 === ii ? void 0 : ii.length) return !1
        }
      return !0
    }
    class ee {
      constructor(ii, ui) {
        this.node = ii, this.offset = ui, this.pos = -1
      }
    }
    class Re {
      constructor(ii, ui, Ui, Ri) {
        this.typeOver = Ri, this.bounds = null, this.text = "", this.domChanged = ui > -1;
        let {
          impreciseHead: Wi,
          impreciseAnchor: mi
        } = ii.docView, li = ii.state.selection;
        if (ii.state.readOnly && ui > -1) this.newSel = null;
        else if (ui > -1 && (this.bounds = We(ii.docView.tile, ui, Ui, 0))) {
          let ui = Wi || mi ? [] : function(ii) {
              let ui = [];
              if (ii.root.activeElement != ii.contentDOM) return ui;
              let {
                anchorNode: Ui,
                anchorOffset: ei,
                focusNode: Ri,
                focusOffset: Wi
              } = ii.observer.selectionRange;
              Ui && (ui.push(new ee(Ui, ei)), Ri == Ui && Wi == ei || ui.push(new ee(Ri, Wi)));
              return ui
            }(ii),
            Ui = new ie(ui, ii);
          Ui.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Ui.text, this.newSel = function(ii, ui) {
            if (0 == ii.length) return null;
            let Ui = ii[0].pos,
              Ri = 2 == ii.length ? ii[1].pos : Ui;
            return Ui > -1 && Ri > -1 ? ei.k.single(Ui + ui, Ri + ui) : null
          }(ui, this.bounds.from)
        } else {
          let ui = ii.observer.selectionRange,
            Ui = Wi && Wi.node == ui.focusNode && Wi.offset == ui.focusOffset || !Fi(ii.contentDOM, ui.focusNode) ? li.main.head : ii.docView.posFromDOM(ui.focusNode, ui.focusOffset),
            Ri = mi && mi.node == ui.anchorNode && mi.offset == ui.anchorOffset || !Fi(ii.contentDOM, ui.anchorNode) ? li.main.anchor : ii.docView.posFromDOM(ui.anchorNode, ui.anchorOffset),
            Gi = ii.viewport;
          if ((Ti.ios || Ti.chrome) && li.main.empty && Ui != Ri && (Gi.from > 0 || Gi.to < ii.state.doc.length)) {
            let ui = Math.min(Ui, Ri),
              ei = Math.max(Ui, Ri),
              Wi = Gi.from - ui,
              mi = Gi.to - ei;
            0 != Wi && 1 != Wi && 0 != ui || 0 != mi && -1 != mi && ei != ii.state.doc.length || (Ui = 0, Ri = ii.state.doc.length)
          }
          if (ii.inputState.composing > -1 && li.IP.length > 1) this.newSel = li.replaceRange(ei.k.range(Ri, Ui));
          else if (ii.lineWrapping && Ri == Ui && (!li.main.empty || li.main.head != Ui) && ii.inputState.lastTouchTime > Date.now() - 100) {
            let ui = ii.coordsAtPos(Ui, -1),
              Ri = 0;
            ui && (Ri = ii.inputState.lastTouchY <= ui.bottom ? -1 : 1), this.newSel = ei.k.create([ei.k.cursor(Ui, Ri)])
          } else this.newSel = ei.k.single(Ri, Ui)
        }
      }
    }

    function We(ii, ui, Ui, ei) {
      if (ii.isComposite()) {
        let Ri = -1,
          Wi = -1,
          mi = -1,
          li = -1;
        for (let Gi = 0, Ii = ei, vi = ei; Gi < ii.children.length; Gi++) {
          let ei = ii.children[Gi],
            Si = Ii + ei.length;
          if (Ii < ui && Si > Ui) return We(ei, ui, Ui, Ii);
          if (Si >= ui && -1 == Ri && (Ri = Gi, Wi = Ii), Ii > Ui && ei.dom.parentNode == ii.dom) {
            mi = Gi, li = vi;
            break
          }
          vi = Si, Ii = Si + ei.breakAfter
        }
        return {
          from: Wi,
          to: li < 0 ? ei + ii.length : li,
          startDOM: (Ri ? ii.children[Ri - 1].dom.nextSibling : null) || ii.dom.firstChild,
          endDOM: mi < ii.children.length && mi >= 0 ? ii.children[mi].dom : null
        }
      }
      return ii.isText() ? {
        from: ei,
        to: ei + ii.length,
        startDOM: ii.dom,
        endDOM: ii.dom.nextSibling
      } : null
    }

    function me(ii, ui) {
      let Ui, {
          newSel: Ri
        } = ui,
        {
          state: Wi
        } = ii,
        mi = Wi.selection.main,
        li = ii.inputState.lastKeyTime > Date.now() - 100 ? ii.inputState.lastKeyCode : -1;
      if (ui.bounds) {
        let {
          from: ii,
          to: Ri
        } = ui.bounds, Gi = mi.from, Ii = null;
        (8 === li || Ti.android && ui.text.length < Ri - ii) && (Gi = mi.to, Ii = "end");
        let vi, Si, Pi = Wi.doc.sliceString(ii, Ri, CU);
        !mi.empty && mi.from >= ii && mi.to <= Ri && (ui.typeOver || Pi != ui.text) && Pi.slice(0, mi.from - ii) == ui.text.slice(0, mi.from - ii) && Pi.slice(mi.to - ii) == ui.text.slice(vi = ui.text.length - (Pi.length - (mi.to - ii))) ? Ui = {
          from: mi.from,
          to: mi.to,
          insert: ei.J.of(ui.text.slice(mi.from - ii, vi).split(CU))
        } : (Si = Ge(Pi, ui.text, Gi - ii, Ii)) && (Ti.chrome && 13 == li && Si.toB == Si.from + 2 && ui.text.slice(Si.from, Si.toB) == CU + CU && Si.toB--, Ui = {
          from: ii + Si.from,
          to: ii + Si.toA,
          insert: ei.J.of(ui.text.slice(Si.from, Si.toB).split(CU))
        })
      } else Ri && (!ii.hasFocus && Wi.facet(wu) || Ie(Ri, mi)) && (Ri = null);
      if (!Ui && !Ri) return !1;
      if ((Ti.mac || Ti.android) && Ui && Ui.from == Ui.to && Ui.from == mi.head - 1 && /^\. ?$/.test(Ui.insert.toString()) && "off" == ii.contentDOM.getAttribute("autocorrect") ? (Ri && 2 == Ui.insert.length && (Ri = ei.k.single(Ri.main.anchor - 1, Ri.main.head - 1)), Ui = {
          from: Ui.from,
          to: Ui.to,
          insert: ei.J.of([Ui.insert.toString().replace(".", " ")])
        }) : Wi.doc.lineAt(mi.from).to < mi.to && ii.docView.lineHasWidget(mi.to) && ii.inputState.insertingTextAt > Date.now() - 50 ? Ui = {
          from: mi.from,
          to: mi.to,
          insert: Wi.toText(ii.inputState.insertingText)
        } : Ti.chrome && Ui && Ui.from == Ui.to && Ui.from == mi.head && "\n " == Ui.insert.toString() && ii.lineWrapping && (Ri && (Ri = ei.k.single(Ri.main.anchor - 1, Ri.main.head - 1)), Ui = {
          from: mi.from,
          to: mi.to,
          insert: ei.J.of([" "])
        }), Ui) return le(ii, Ui, Ri, li);
      if (Ri && !Ie(Ri, mi)) {
        let ui = !1,
          Ui = "select";
        return ii.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ii.inputState.lastSelectionOrigin && (ui = !0), Ui = ii.inputState.lastSelectionOrigin, "select.pointer" == Ui && (Ri = JU(Wi.facet(WU).map((ui => ui(ii))), Ri))), ii.dispatch({
          selection: Ri,
          scrollIntoView: ui,
          userEvent: Ui
        }), !0
      }
      return !1
    }

    function le(ii, ui, Ui) {
      let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Ti.ios && ii.inputState.flushIOSKey(ui)) return !0;
      let Wi = ii.state.selection.main;
      if (Ti.android && (ui.to == Wi.to && (ui.from == Wi.from || ui.from == Wi.from - 1 && " " == ii.state.sliceDoc(ui.from, Wi.from)) && 1 == ui.insert.length && 2 == ui.insert.lines && mu(ii.contentDOM, "Enter", 13) || (ui.from == Wi.from - 1 && ui.to == Wi.to && 0 == ui.insert.length || 8 == Ri && ui.insert.length < ui.to - ui.from && ui.to > Wi.head) && mu(ii.contentDOM, "Backspace", 8) || ui.from == Wi.from && ui.to == Wi.to + 1 && 0 == ui.insert.length && mu(ii.contentDOM, "Delete", 46))) return !0;
      let mi, li = ui.insert.toString();
      ii.inputState.composing >= 0 && ii.inputState.composing++;
      let Gi = () => mi || (mi = function(ii, ui, Ui) {
        let Ri, Wi = ii.state,
          mi = Wi.selection.main,
          li = -1;
        if (ui.from == ui.to && ui.from < mi.from || ui.from > mi.to) {
          let Ui = ui.from < mi.from ? -1 : 1,
            ei = Ui < 0 ? mi.from : mi.to,
            Ri = bU(Wi.facet(WU).map((ui => ui(ii))), ei, Ui);
          ui.from == Ri && (li = Ri)
        }
        if (li > -1) Ri = {
          changes: ui,
          selection: ei.k.cursor(ui.from + ui.insert.length, -1)
        };
        else if (ui.from >= mi.from && ui.to <= mi.to && ui.to - ui.from >= (mi.to - mi.from) / 3 && (!Ui || Ui.main.empty && Ui.main.from == ui.from + ui.insert.length) && ii.inputState.composing < 0) {
          let Ui = mi.from < ui.from ? Wi.sliceDoc(mi.from, ui.from) : "",
            ei = mi.to > ui.to ? Wi.sliceDoc(ui.to, mi.to) : "";
          Ri = Wi.replaceSelection(ii.state.toText(Ui + ui.insert.sliceString(0, void 0, ii.state.lineBreak) + ei))
        } else {
          let li = Wi.changes(ui),
            Gi = Ui && Ui.main.to <= li.newLength ? Ui.main : void 0;
          if (Wi.selection.IP.length > 1 && (ii.inputState.composing >= 0 || ii.inputState.compositionPendingChange) && ui.to <= mi.to + 10 && ui.to >= mi.to - 10) {
            let Ii, vi = ii.state.sliceDoc(ui.from, ui.to),
              Si = Ui && oU(ii, Ui.main.head);
            if (Si) {
              let ii = ui.insert.length - (ui.to - ui.from);
              Ii = {
                from: Si.from,
                to: Si.to - ii
              }
            } else Ii = ii.state.doc.lineAt(mi.head);
            let Pi = mi.to - ui.to;
            Ri = Wi.changeByRange((Ui => {
              if (Ui.from == mi.from && Ui.to == mi.to) return {
                changes: li,
                range: Gi || Ui.map(li)
              };
              let Ri = Ui.to - Pi,
                Si = Ri - vi.length;
              if (ii.state.sliceDoc(Si, Ri) != vi || Ri >= Ii.from && Si <= Ii.to) return {
                range: Ui
              };
              let Di = Wi.changes({
                  from: Si,
                  to: Ri,
                  insert: ui.insert
                }),
                Zi = Ui.to - mi.to;
              return {
                changes: Di,
                range: Gi ? ei.k.range(Math.max(0, Gi.anchor + Zi), Math.max(0, Gi.head + Zi)) : Ui.map(Di)
              }
            }))
          } else Ri = {
            changes: li,
            selection: Gi && Wi.selection.replaceRange(Gi)
          }
        }
        let Gi = "input.type";
        (ii.composing || ii.inputState.compositionPendingChange && ii.inputState.compositionEndedAt > Date.now() - 50) && (ii.inputState.compositionPendingChange = !1, Gi += ".compose", ii.inputState.compositionFirstChange && (Gi += ".start", ii.inputState.compositionFirstChange = !1));
        return Wi.update(Ri, {
          userEvent: Gi,
          scrollIntoView: !0
        })
      }(ii, ui, Ui));
      return ii.state.facet(yu).some((Ui => Ui(ii, ui.from, ui.to, li, Gi))) || ii.dispatch(Gi()), !0
    }

    function Ge(ii, ui, Ui, ei) {
      let Ri = Math.min(ii.length, ui.length),
        Wi = 0;
      for (; Wi < Ri && ii.charCodeAt(Wi) == ui.charCodeAt(Wi);) Wi++;
      if (Wi == Ri && ii.length == ui.length) return null;
      let mi = ii.length,
        li = ui.length;
      for (; mi > 0 && li > 0 && ii.charCodeAt(mi - 1) == ui.charCodeAt(li - 1);) mi--, li--;
      if ("end" == ei) {
        Ui -= mi + Math.max(0, Wi - Math.min(mi, li)) - Wi
      }
      if (mi < Wi && ii.length < ui.length) {
        Wi -= Ui <= Wi && Ui >= mi ? Wi - Ui : 0, li = Wi + (li - mi), mi = Wi
      } else if (li < Wi) {
        Wi -= Ui <= Wi && Ui >= li ? Wi - Ui : 0, mi = Wi + (mi - li), li = Wi
      }
      return {
        from: Wi,
        toA: mi,
        toB: li
      }
    }

    function Ie(ii, ui) {
      return ui.head == ii.main.head && ui.anchor == ii.main.anchor
    }
    class ve {
      setSelectionOrigin(ii) {
        this.lastSelectionOrigin = ii, this.lastSelectionTime = Date.now()
      }
      constructor(ii) {
        this.view = ii, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ii.hasFocus, Ti.safari && ii.contentDOM.addEventListener("input", (() => null)), Ti.gecko && function(ii) {
          fe.has(ii) || (fe.add(ii), ii.addEventListener("copy", (() => {})), ii.addEventListener("cut", (() => {})))
        }(ii.contentDOM.ownerDocument)
      }
      handleEvent(ii) {
        (function(ii, ui) {
          if (!ui.bubbles) return !0;
          if (ui.defaultPrevented) return !1;
          for (let Ui, ei = ui.target; ei != ii.contentDOM; ei = ei.parentNode)
            if (!ei || 11 == ei.nodeType || (Ui = ZU.get(ei)) && Ui.isWidget() && !Ui.isHidden && Ui.widget.ignoreEvent(ui)) return !1;
          return !0
        })(this.view, ii) && !this.ignoreDuringComposition(ii) && ("keydown" == ii.type && this.keydown(ii) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ii.type, ii))) : this.runHandlers(ii.type, ii)))
      }
      runHandlers(ii, ui) {
        let Ui = this.handlers[ii];
        if (Ui) {
          for (let ii of Ui.observers) ii(this.view, ui);
          for (let ii of Ui.handlers) {
            if (ui.defaultPrevented) break;
            if (ii(this.view, ui)) {
              ui.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ii) {
        let ui = Pe(ii),
          Ui = this.handlers,
          ei = this.view.contentDOM;
        for (let Ri in ui)
          if ("scroll" != Ri) {
            let ii = !ui[Ri].handlers.length,
              Wi = Ui[Ri];
            Wi && ii != !Wi.handlers.length && (ei.removeEventListener(Ri, this.handleEvent), Wi = null), Wi || ei.addEventListener(Ri, this.handleEvent, {
              passive: ii
            })
          } for (let Ri in Ui) "scroll" == Ri || ui[Ri] || ei.removeEventListener(Ri, this.handleEvent);
        this.handlers = ui
      }
      keydown(ii) {
        if (this.lastKeyCode = ii.keyCode, this.lastKeyTime = Date.now(), 9 == ii.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ii.keyCode && Xe.indexOf(ii.keyCode) < 0 && (this.tabFocusMode = -1), Ti.android && Ti.chrome && !ii.synthetic && (13 == ii.keyCode || 8 == ii.keyCode)) return this.view.observer.delayAndroidKey(ii.key, ii.keyCode), !0;
        let ui;
        return !Ti.ios || ii.synthetic || ii.altKey || ii.metaKey || ii.shiftKey || !((ui = De.find((ui => ui.keyCode == ii.keyCode))) && !ii.ctrlKey || Ze.indexOf(ii.key) > -1 && ii.ctrlKey) ? (229 != ii.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = ui || ii, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ii) {
        let ui = this.pendingIOSKey;
        return !!ui && (!("Enter" == ui.key && ii && ii.from < ii.to && /^\S+$/.test(ii.insert.toString())) && (this.pendingIOSKey = void 0, mu(this.view.contentDOM, ui.key, ui.keyCode, ui instanceof KeyboardEvent ? ui : void 0)))
      }
      ignoreDuringComposition(ii) {
        return !(!/^key/.test(ii.type) || ii.synthetic) && (this.composing > 0 || !!(Ti.safari && !Ti.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(ii) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = ii
      }
      update(ii) {
        this.view.observer.update(ii), this.mouseSelection && this.mouseSelection.update(ii), this.draggedContent && ii.docChanged && (this.draggedContent = this.draggedContent.map(ii.changes)), ii.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function Se(ii, ui) {
      return (Ui, ei) => {
        try {
          return ui.call(ii, ei, Ui)
        } catch (Ri) {
          Ju(Ui.state, Ri)
        }
      }
    }

    function Pe(ii) {
      let ui = Object.create(null);

      function Ui(ii) {
        return ui[ii] || (ui[ii] = {
          observers: [],
          handlers: []
        })
      }
      for (let ei of ii) {
        let ii = ei.spec,
          ui = ii && ii.plugin.domEventHandlers,
          Ri = ii && ii.plugin.domEventObservers;
        if (ui)
          for (let Wi in ui) {
            let ii = ui[Wi];
            ii && Ui(Wi).handlers.push(Se(ei.value, ii))
          }
        if (Ri)
          for (let Wi in Ri) {
            let ii = Ri[Wi];
            ii && Ui(Wi).observers.push(Se(ei.value, ii))
          }
      }
      for (let ei in Ye) Ui(ei).handlers.push(Ye[ei]);
      for (let ei in de) Ui(ei).observers.push(de[ei]);
      return ui
    }
    const De = [{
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
      Ze = "dthko",
      Xe = [16, 17, 18, 20, 91, 92, 224, 225];

    function Qe(ii) {
      return .7 * Math.max(0, ii) + 8
    }
    class ze {
      constructor(ii, ui, Ui, Ri) {
        this.view = ii, this.startEvent = ui, this.style = Ui, this.mustSelect = Ri, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = ui, this.scrollParents = iu(ii.contentDOM), this.atoms = ii.state.facet(WU).map((ui => ui(ii)));
        let Wi = ii.contentDOM.ownerDocument;
        Wi.addEventListener("mousemove", this.move = this.move.bind(this)), Wi.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = ui.shiftKey, this.multiple = ii.state.facet(ei.n.allowMultipleSelections) && function(ii, ui) {
          let Ui = ii.state.facet(Vu);
          return Ui.length ? Ui[0](ui) : Ti.mac ? ui.metaKey : ui.ctrlKey
        }(ii, ui), this.dragging = !(! function(ii, ui) {
          let {
            main: Ui
          } = ii.state.selection;
          if (Ui.empty) return !1;
          let ei = oi(ii.root);
          if (!ei || 0 == ei.rangeCount) return !0;
          let Ri = ei.getRangeAt(0).getClientRects();
          for (let Wi = 0; Wi < Ri.length; Wi++) {
            let ii = Ri[Wi];
            if (ii.left <= ui.clientX && ii.right >= ui.clientX && ii.top <= ui.clientY && ii.bottom >= ui.clientY) return !0
          }
          return !1
        }(ii, ui) || 1 != ke(ui)) && null
      }
      start(ii) {
        !1 === this.dragging && this.select(ii)
      }
      move(ii) {
        if (0 == ii.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (ui = this.startEvent, Ui = ii, Math.max(Math.abs(ui.clientX - Ui.clientX), Math.abs(ui.clientY - Ui.clientY)) < 10)) return;
        var ui, Ui;
        this.select(this.lastEvent = ii);
        let ei = 0,
          Ri = 0,
          Wi = 0,
          mi = 0,
          li = this.view.win.innerWidth,
          Gi = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Wi,
          right: li
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: mi,
          bottom: Gi
        } = this.scrollParents.y.getBoundingClientRect());
        let Ii = IU(this.view);
        ii.clientX - Ii.left <= Wi + 6 ? ei = -Qe(Wi - ii.clientX) : ii.clientX + Ii.right >= li - 6 && (ei = Qe(ii.clientX - li)), ii.clientY - Ii.top <= mi + 6 ? Ri = -Qe(mi - ii.clientY) : ii.clientY + Ii.bottom >= Gi - 6 && (Ri = Qe(ii.clientY - Gi)), this.setScrollSpeed(ei, Ri)
      }
      up(ii) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ii.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ii = this.view.contentDOM.ownerDocument;
        ii.removeEventListener("mousemove", this.move), ii.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ii, ui) {
        this.scrollSpeed = {
          x: ii,
          y: ui
        }, ii || ui ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ii,
          y: ui
        } = this.scrollSpeed;
        ii && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ii, ii = 0), ui && this.scrollParents.y && (this.scrollParents.y.scrollTop += ui, ui = 0), (ii || ui) && this.view.win.scrollBy(ii, ui), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ii) {
        let {
          view: ui
        } = this, Ui = JU(this.atoms, this.style.get(ii, this.extend, this.multiple));
        !this.mustSelect && Ui.eq(ui.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Ui,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ii) {
        ii.transactions.some((ii => ii.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ii) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Ye = Object.create(null),
      de = Object.create(null),
      se = Ti.ie && Ti.ie_version < 15 || Ti.ios && Ti.webkit_version < 604;

    function Oe(ii, ui, Ui) {
      for (let ei of ii.facet(ui)) Ui = ei(Ui, ii);
      return Ui
    }

    function te(ii, ui) {
      ui = Oe(ii.state, cu, ui);
      let Ui, {
          state: Ri
        } = ii,
        Wi = 1,
        mi = Ri.toText(ui),
        li = mi.lines == Ri.selection.IP.length;
      if (null != ne && Ri.selection.IP.every((ii => ii.empty)) && ne == mi.toString()) {
        let ii = -1;
        Ui = Ri.changeByRange((Ui => {
          let Gi = Ri.doc.lineAt(Ui.from);
          if (Gi.from == ii) return {
            range: Ui
          };
          ii = Gi.from;
          let Ii = Ri.toText((li ? mi.line(Wi++).text : ui) + Ri.lineBreak);
          return {
            changes: {
              from: Gi.from,
              insert: Ii
            },
            range: ei.k.cursor(Ui.from + Ii.length)
          }
        }))
      } else Ui = li ? Ri.changeByRange((ii => {
        let ui = mi.line(Wi++);
        return {
          changes: {
            from: ii.from,
            to: ii.to,
            insert: ui.text
          },
          range: ei.k.cursor(ii.from + ui.length)
        }
      })) : Ri.replaceSelection(mi);
      ii.dispatch(Ui, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Te(ii, ui, Ui, Ri) {
      if (1 == Ri) return ei.k.cursor(ui, Ui);
      if (2 == Ri) return function(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Ri = ii.charCategorizer(ui),
          Wi = ii.doc.lineAt(ui),
          mi = ui - Wi.from;
        if (0 == Wi.length) return ei.k.cursor(ui);
        0 == mi ? Ui = 1 : mi == Wi.length && (Ui = -1);
        let li = mi,
          Gi = mi;
        Ui < 0 ? li = (0, ei.$)(Wi.text, mi, !1) : Gi = (0, ei.$)(Wi.text, mi);
        let Ii = Ri(Wi.text.slice(li, Gi));
        for (; li > 0;) {
          let ii = (0, ei.$)(Wi.text, li, !1);
          if (Ri(Wi.text.slice(ii, li)) != Ii) break;
          li = ii
        }
        for (; Gi < Wi.length;) {
          let ii = (0, ei.$)(Wi.text, Gi);
          if (Ri(Wi.text.slice(Gi, ii)) != Ii) break;
          Gi = ii
        }
        return ei.k.range(li + Wi.from, Gi + Wi.from)
      }(ii.state, ui, Ui);
      {
        let Ri = ii.docView.lineAt(ui, Ui),
          Wi = ii.state.doc.lineAt(Ri ? Ri.posAtEnd : ui),
          mi = Ri ? Ri.posAtStart : Wi.from,
          li = Ri ? Ri.posAtEnd : Wi.to;
        return li < ii.state.doc.length && li == Wi.to && li++, ei.k.range(mi, li)
      }
    }
    de.scroll = ii => {
      ii.inputState.lastScrollTop = ii.scrollDOM.scrollTop, ii.inputState.lastScrollLeft = ii.scrollDOM.scrollLeft
    }, de.wheel = de.mousewheel = ii => {
      ii.inputState.lastWheelEvent = Date.now()
    }, Ye.keydown = (ii, ui) => (ii.inputState.setSelectionOrigin("select"), 27 == ui.keyCode && 0 != ii.inputState.tabFocusMode && (ii.inputState.tabFocusMode = Date.now() + 2e3), !1), de.touchstart = (ii, ui) => {
      let Ui = ii.inputState,
        ei = ui.targetTouches[0];
      Ui.lastTouchTime = Date.now(), ei && (Ui.lastTouchX = ei.clientX, Ui.lastTouchY = ei.clientY), Ui.setSelectionOrigin("select.pointer")
    }, de.touchmove = ii => {
      ii.inputState.setSelectionOrigin("select.pointer")
    }, Ye.mousedown = (ii, ui) => {
      if (ii.observer.flush(), ii.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Ui = null;
      for (let ei of ii.state.facet(Eu))
        if (Ui = ei(ii, ui), Ui) break;
      if (Ui || 0 != ui.button || (Ui = function(ii, ui) {
          let Ui = ii.posAndSideAtCoords({
              x: ui.clientX,
              y: ui.clientY
            }, !1),
            Ri = ke(ui),
            Wi = ii.state.selection;
          return {
            update(ii) {
              ii.docChanged && (Ui.pos = ii.changes.mapPos(Ui.pos), Wi = Wi.map(ii.changes))
            },
            get(ui, mi, li) {
              let Gi, Ii = ii.posAndSideAtCoords({
                  x: ui.clientX,
                  y: ui.clientY
                }, !1),
                vi = Te(ii, Ii.pos, Ii.assoc, Ri);
              if (Ui.pos != Ii.pos && !mi) {
                let ui = Te(ii, Ui.pos, Ui.assoc, Ri),
                  Wi = Math.min(ui.from, vi.from),
                  mi = Math.max(ui.to, vi.to);
                vi = Wi < vi.from ? ei.k.range(Wi, mi, vi.assoc) : ei.k.range(mi, Wi, vi.assoc)
              }
              return mi ? Wi.replaceRange(Wi.main.extend(vi.from, vi.to, vi.assoc)) : li && 1 == Ri && Wi.IP.length > 1 && (Gi = function(ii, ui) {
                for (let Ui = 0; Ui < ii.IP.length; Ui++) {
                  let {
                    from: Ri,
                    to: Wi
                  } = ii.IP[Ui];
                  if (Ri <= ui && Wi >= ui) return ei.k.create(ii.IP.slice(0, Ui).concat(ii.IP.slice(Ui + 1)), ii.mainIndex == Ui ? 0 : ii.mainIndex - (ii.mainIndex > Ui ? 1 : 0))
                }
                return null
              }(Wi, Ii.pos)) ? Gi : li ? Wi.addRange(vi) : ei.k.create([vi])
            }
          }
        }(ii, ui)), Ui) {
        let ei = !ii.hasFocus;
        ii.inputState.startMouseSelection(new ze(ii, ui, Ui, ei)), ei && ii.observer.ignore((() => {
          Ru(ii.contentDOM);
          let ui = ii.root.activeElement;
          ui && !ui.contains(ii.contentDOM) && ui.blur()
        }));
        let Ri = ii.inputState.mouseSelection;
        if (Ri) return Ri.start(ui), !1 === Ri.dragging
      } else ii.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const qe = Ti.ie && Ti.ie_version <= 11;
    let he = null,
      ge = 0,
      re = 0;

    function ke(ii) {
      if (!qe) return ii.detail;
      let ui = he,
        Ui = re;
      return he = ii, re = Date.now(), ge = !ui || Ui > Date.now() - 400 && Math.abs(ui.clientX - ii.clientX) < 2 && Math.abs(ui.clientY - ii.clientY) < 2 ? (ge + 1) % 3 : 1
    }

    function je(ii, ui, Ui, ei) {
      if (!(Ui = Oe(ii.state, cu, Ui))) return;
      let Ri = ii.posAtCoords({
          x: ui.clientX,
          y: ui.clientY
        }, !1),
        {
          draggedContent: Wi
        } = ii.inputState,
        mi = ei && Wi && function(ii, ui) {
          let Ui = ii.state.facet(Hu);
          return Ui.length ? Ui[0](ui) : Ti.mac ? !ui.altKey : !ui.ctrlKey
        }(ii, ui) ? {
          from: Wi.from,
          to: Wi.to
        } : null,
        li = {
          from: Ri,
          insert: Ui
        },
        Gi = ii.state.changes(mi ? [mi, li] : li);
      ii.focus(), ii.dispatch({
        changes: Gi,
        selection: {
          anchor: Gi.mapPos(Ri, -1),
          head: Gi.mapPos(Ri, 1)
        },
        userEvent: mi ? "move.drop" : "input.drop"
      }), ii.inputState.draggedContent = null
    }
    Ye.dragstart = (ii, ui) => {
      let {
        selection: {
          main: Ui
        }
      } = ii.state;
      if (ui.target.draggable) {
        let Ri = ii.docView.tile.nearest(ui.target);
        if (Ri && Ri.isWidget()) {
          let ii = Ri.posAtStart,
            ui = ii + Ri.length;
          (ii >= Ui.to || ui <= Ui.from) && (Ui = ei.k.range(ii, ui))
        }
      }
      let {
        inputState: Ri
      } = ii;
      return Ri.mouseSelection && (Ri.mouseSelection.dragging = !0), Ri.draggedContent = Ui, ui.dataTransfer && (ui.dataTransfer.setData("Text", Oe(ii.state, ou, ii.state.sliceDoc(Ui.from, Ui.to))), ui.dataTransfer.effectAllowed = "copyMove"), !1
    }, Ye.dragend = ii => (ii.inputState.draggedContent = null, !1), Ye.drop = (ii, ui) => {
      if (!ui.dataTransfer) return !1;
      if (ii.state.readOnly) return !0;
      let Ui = ui.dataTransfer.files;
      if (Ui && Ui.length) {
        let ei = Array(Ui.length),
          Ri = 0,
          Wi = () => {
            ++Ri == Ui.length && je(ii, ui, ei.filter((ii => null != ii)).join(ii.state.lineBreak), !1)
          };
        for (let ii = 0; ii < Ui.length; ii++) {
          let ui = new FileReader;
          ui.onerror = Wi, ui.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(ui.result) || (ei[ii] = ui.result), Wi()
          }, ui.readAsText(Ui[ii])
        }
        return !0
      } {
        let Ui = ui.dataTransfer.getData("Text");
        if (Ui) return je(ii, ui, Ui, !0), !0
      }
      return !1
    }, Ye.paste = (ii, ui) => {
      if (ii.state.readOnly) return !0;
      ii.observer.flush();
      let Ui = se ? null : ui.clipboardData;
      return Ui ? (te(ii, Ui.getData("text/plain") || Ui.getData("text/uri-list")), !0) : (function(ii) {
        let ui = ii.dom.parentNode;
        if (!ui) return;
        let Ui = ui.appendChild(document.createElement("textarea"));
        Ui.style.cssText = "position: fixed; left: -10000px; top: 10px", Ui.focus(), setTimeout((() => {
          ii.focus(), Ui.remove(), te(ii, Ui.value)
        }), 50)
      }(ii), !1)
    };
    let ne = null;
    Ye.copy = Ye.cut = (ii, ui) => {
      if (!xi(ii.contentDOM, ii.observer.selectionRange)) return !1;
      let {
        text: Ui,
        IP: ei,
        linewise: Ri
      } = function(ii) {
        let ui = [],
          Ui = [],
          ei = !1;
        for (let Ri of ii.selection.IP) Ri.empty || (ui.push(ii.sliceDoc(Ri.from, Ri.to)), Ui.push(Ri));
        if (!ui.length) {
          let Ri = -1;
          for (let {
              from: ei
            }
            of ii.selection.IP) {
            let Wi = ii.doc.lineAt(ei);
            Wi.number > Ri && (ui.push(Wi.text), Ui.push({
              from: Wi.from,
              to: Math.min(ii.doc.length, Wi.to + 1)
            })), Ri = Wi.number
          }
          ei = !0
        }
        return {
          text: Oe(ii, ou, ui.join(ii.lineBreak)),
          IP: Ui,
          linewise: ei
        }
      }(ii.state);
      if (!Ui && !Ri) return !1;
      ne = Ri ? Ui : null, "cut" != ui.type || ii.state.readOnly || ii.dispatch({
        changes: ei,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Wi = se ? null : ui.clipboardData;
      return Wi ? (Wi.clearData(), Wi.setData("text/plain", Ui), !0) : (function(ii, ui) {
        let Ui = ii.dom.parentNode;
        if (!Ui) return;
        let ei = Ui.appendChild(document.createElement("textarea"));
        ei.style.cssText = "position: fixed; left: -10000px; top: 10px", ei.value = ui, ei.focus(), ei.selectionEnd = ui.length, ei.selectionStart = 0, setTimeout((() => {
          ei.remove(), ii.focus()
        }), 50)
      }(ii, Ui), !1)
    };
    const Ve = ei.c.define();

    function He(ii, ui) {
      let Ui = [];
      for (let ei of ii.facet(Ku)) {
        let Ri = ei(ii, ui);
        Ri && Ui.push(Ri)
      }
      return Ui.length ? ii.update({
        effects: Ui,
        annotations: Ve.of(!0)
      }) : null
    }

    function Ee(ii) {
      setTimeout((() => {
        let ui = ii.hasFocus;
        if (ui != ii.inputState.notifiedFocused) {
          let Ui = He(ii.state, ui);
          Ui ? ii.dispatch(Ui) : ii.update([])
        }
      }), 10)
    }
    de.focus = ii => {
      ii.inputState.lastFocusTime = Date.now(), ii.scrollDOM.scrollTop || !ii.inputState.lastScrollTop && !ii.inputState.lastScrollLeft || (ii.scrollDOM.scrollTop = ii.inputState.lastScrollTop, ii.scrollDOM.scrollLeft = ii.inputState.lastScrollLeft), Ee(ii)
    }, de.blur = ii => {
      ii.observer.clearSelectionRange(), Ee(ii)
    }, de.compositionstart = de.compositionupdate = ii => {
      ii.observer.editContext || (null == ii.inputState.compositionFirstChange && (ii.inputState.compositionFirstChange = !0), ii.inputState.composing < 0 && (ii.inputState.composing = 0))
    }, de.compositionend = ii => {
      ii.observer.editContext || (ii.inputState.composing = -1, ii.inputState.compositionEndedAt = Date.now(), ii.inputState.compositionPendingKey = !0, ii.inputState.compositionPendingChange = ii.observer.pendingRecords().length > 0, ii.inputState.compositionFirstChange = null, Ti.chrome && Ti.android ? ii.observer.flushSoon() : ii.inputState.compositionPendingChange ? Promise.resolve().then((() => ii.observer.flush())) : setTimeout((() => {
        ii.inputState.composing < 0 && ii.docView.hasComposition && ii.update([])
      }), 50))
    }, de.contextmenu = ii => {
      ii.inputState.lastContextMenu = Date.now()
    }, Ye.beforeinput = (ii, ui) => {
      var Ui, ei;
      if ("insertText" != ui.inputType && "insertCompositionText" != ui.inputType || (ii.inputState.insertingText = ui.data, ii.inputState.insertingTextAt = Date.now()), "insertReplacementText" == ui.inputType && ii.observer.editContext) {
        let ei = null === (Ui = ui.dataTransfer) || void 0 === Ui ? void 0 : Ui.getData("text/plain"),
          Ri = ui.getTargetRanges();
        if (ei && Ri.length) {
          let ui = Ri[0],
            Ui = ii.posAtDOM(ui.startContainer, ui.startOffset),
            Wi = ii.posAtDOM(ui.endContainer, ui.endOffset);
          return le(ii, {
            from: Ui,
            to: Wi,
            insert: ii.state.toText(ei)
          }, null), !0
        }
      }
      let Ri;
      if (Ti.chrome && Ti.android && (Ri = De.find((ii => ii.inputType == ui.inputType))) && (ii.observer.delayAndroidKey(Ri.key, Ri.keyCode), "Backspace" == Ri.key || "Delete" == Ri.key)) {
        let ui = (null === (ei = window.visualViewport) || void 0 === ei ? void 0 : ei.height) || 0;
        setTimeout((() => {
          var Ui;
          ((null === (Ui = window.visualViewport) || void 0 === Ui ? void 0 : Ui.height) || 0) > ui + 10 && ii.hasFocus && (ii.contentDOM.blur(), ii.focus())
        }), 100)
      }
      return Ti.ios && "deleteContentForward" == ui.inputType && ii.observer.flushSoon(), Ti.safari && "insertText" == ui.inputType && ii.inputState.composing >= 0 && setTimeout((() => de.compositionend(ii, ui)), 20), !1
    };
    const fe = new Set;
    const Ne = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let ye = !1;

    function Ke() {
      ye = !1
    }
    class ce {
      constructor(ii) {
        this.lineWrapping = ii, this.doc = ei.J.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ii, ui) {
        let Ui = this.doc.lineAt(ui).number - this.doc.lineAt(ii).number + 1;
        return this.lineWrapping && (Ui += Math.max(0, Math.ceil((ui - ii - Ui * this.lineLength * .5) / this.lineLength))), this.lineHeight * Ui
      }
      heightForLine(ii) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ii - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ii) {
        return this.doc = ii, this
      }
      mustRefreshForWrapping(ii) {
        return Ne.indexOf(ii) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ii) {
        let ui = !1;
        for (let Ui = 0; Ui < ii.length; Ui++) {
          let ei = ii[Ui];
          ei < 0 ? Ui++ : this.heightSamples[Math.floor(10 * ei)] || (ui = !0, this.heightSamples[Math.floor(10 * ei)] = !0)
        }
        return ui
      }
      refresh(ii, ui, Ui, ei, Ri, Wi) {
        let mi = Ne.indexOf(ii) > -1,
          li = Math.abs(ui - this.lineHeight) > .3 || this.lineWrapping != mi || Math.abs(Ui - this.charWidth) > .1;
        if (this.lineWrapping = mi, this.lineHeight = ui, this.charWidth = Ui, this.textHeight = ei, this.lineLength = Ri, li) {
          this.heightSamples = {};
          for (let ii = 0; ii < Wi.length; ii++) {
            let ui = Wi[ii];
            ui < 0 ? ii++ : this.heightSamples[Math.floor(10 * ui)] = !0
          }
        }
        return li
      }
    }
    class oe {
      constructor(ii, ui) {
        this.from = ii, this.heights = ui, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Fe {
      constructor(ii, ui, Ui, ei, Ri) {
        this.from = ii, this.length = ui, this.top = Ui, this.height = ei, this._content = Ri
      }
      get type() {
        return "number" == typeof this._content ? Vi.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Ni ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ii) {
        let ui = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ii._content) ? ii._content : [ii]);
        return new Fe(this.from, this.length + ii.length, this.top, this.height + ii.height, ui)
      }
    }
    var xe = function(ii) {
      return ii[ii.ByPos = 0] = "ByPos", ii[ii.ByHeight = 1] = "ByHeight", ii[ii.ByPosNoHeight = 2] = "ByPosNoHeight", ii
    }(xe || (xe = {}));
    const ae = .001;
    class Ae {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ii, this.height = ui, this.flags = Ui
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ii) {
        this.flags = (ii ? 2 : 0) | -3 & this.flags
      }
      setHeight(ii) {
        this.height != ii && (Math.abs(this.height - ii) > ae && (ye = !0), this.height = ii)
      }
      replace(ii, ui, Ui) {
        return Ae.of(Ui)
      }
      decomposeLeft(ii, ui) {
        ui.push(this)
      }
      decomposeRight(ii, ui) {
        ui.push(this)
      }
      applyChanges(ii, ui, Ui, ei) {
        let Ri = this,
          Wi = Ui.doc;
        for (let mi = ei.length - 1; mi >= 0; mi--) {
          let {
            fromA: li,
            toA: Gi,
            fromB: Ii,
            toB: vi
          } = ei[mi], Si = Ri.lineAt(li, xe.ByPosNoHeight, Ui.setDoc(ui), 0, 0), Pi = Si.to >= Gi ? Si : Ri.lineAt(Gi, xe.ByPosNoHeight, Ui, 0, 0);
          for (vi += Pi.to - Gi, Gi = Pi.to; mi > 0 && Si.from <= ei[mi - 1].toA;) li = ei[mi - 1].fromA, Ii = ei[mi - 1].fromB, mi--, li < Si.from && (Si = Ri.lineAt(li, xe.ByPosNoHeight, Ui, 0, 0));
          Ii += Si.from - li, li = Si.from;
          let Di = Ce.build(Ui.setDoc(Wi), ii, Ii, vi);
          Ri = Me(Ri, Ri.replace(li, Gi, Di))
        }
        return Ri.updateHeight(Ui, 0)
      }
      static empty() {
        return new we(0, 0, 0)
      }
      static of (ii) {
        if (1 == ii.length) return ii[0];
        let ui = 0,
          Ui = ii.length,
          ei = 0,
          Ri = 0;
        for (;;)
          if (ui == Ui)
            if (ei > 2 * Ri) {
              let Ri = ii[ui - 1];
              Ri.break ? ii.splice(--ui, 1, Ri.left, null, Ri.right) : ii.splice(--ui, 1, Ri.left, Ri.right), Ui += 1 + Ri.break, ei -= Ri.size
            } else {
              if (!(Ri > 2 * ei)) break;
              {
                let ui = ii[Ui];
                ui.break ? ii.splice(Ui, 1, ui.left, null, ui.right) : ii.splice(Ui, 1, ui.left, ui.right), Ui += 2 + ui.break, Ri -= ui.size
              }
            }
        else if (ei < Ri) {
          let Ui = ii[ui++];
          Ui && (ei += Ui.size)
        } else {
          let ui = ii[--Ui];
          ui && (Ri += ui.size)
        }
        let Wi = 0;
        return null == ii[ui - 1] ? (Wi = 1, ui--) : null == ii[ui] && (Wi = 1, Ui++), new pe(Ae.of(ii.slice(0, ui)), Wi, Ae.of(ii.slice(Ui)))
      }
    }

    function Me(ii, ui) {
      return ii == ui ? ii : (ii.constructor != ui.constructor && (ye = !0), ui)
    }
    Ae.prototype.size = 1;
    const be = Hi.replace({});
    class Je extends Ae {
      constructor(ii, ui, Ui) {
        super(ii, ui), this.deco = Ui, this.spaceAbove = 0
      }
      mainBlock(ii, ui) {
        return new Fe(ui, this.length, ii + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ii, ui, Ui, ei) {
        return this.spaceAbove && ii < Ui + this.spaceAbove ? new Fe(ei, 0, Ui, this.spaceAbove, be) : this.mainBlock(Ui, ei)
      }
      lineAt(ii, ui, Ui, ei, Ri) {
        let Wi = this.mainBlock(ei, Ri);
        return this.spaceAbove ? this.blockAt(0, Ui, ei, Ri).join(Wi) : Wi
      }
      forEachLine(ii, ui, Ui, ei, Ri, Wi) {
        ii <= Ri + this.length && ui >= Ri && Wi(this.lineAt(0, xe.ByPos, Ui, ei, Ri))
      }
      setMeasuredHeight(ii) {
        let ui = ii.heights[ii.index++];
        ui < 0 ? (this.spaceAbove = -ui, ui = ii.heights[ii.index++]) : this.spaceAbove = 0, this.setHeight(ui)
      }
      updateHeight(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ui = arguments.length > 3 ? arguments[3] : void 0;
        return Ui && Ui.from <= ui && Ui.more && this.setMeasuredHeight(Ui), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class we extends Je {
      constructor(ii, ui, Ui) {
        super(ii, ui, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Ui
      }
      mainBlock(ii, ui) {
        return new Fe(ui, this.length, ii + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ii, ui, Ui) {
        let ei = Ui[0];
        return 1 == Ui.length && (ei instanceof we || ei instanceof Be && 4 & ei.flags) && Math.abs(this.length - ei.length) < 10 ? (ei instanceof Be ? ei = new we(ei.length, this.height, this.spaceAbove) : ei.height = this.height, this.outdated || (ei.outdated = !1), ei) : Ae.of(Ui)
      }
      updateHeight(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ei = arguments.length > 3 ? arguments[3] : void 0;
        return ei && ei.from <= ui && ei.more ? this.setMeasuredHeight(ei) : (Ui || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ii.heightForLine(this.length - this.collapsed)) + this.breaks * ii.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class Be extends Ae {
      constructor(ii) {
        super(ii, 0)
      }
      heightMetrics(ii, ui) {
        let Ui, ei = ii.doc.lineAt(ui).number,
          Ri = ii.doc.lineAt(ui + this.length).number,
          Wi = Ri - ei + 1,
          mi = 0;
        if (ii.lineWrapping) {
          let ui = Math.min(this.height, ii.lineHeight * Wi);
          Ui = ui / Wi, this.length > Wi + 1 && (mi = (this.height - ui) / (this.length - Wi - 1))
        } else Ui = this.height / Wi;
        return {
          firstLine: ei,
          lastLine: Ri,
          perLine: Ui,
          perChar: mi
        }
      }
      blockAt(ii, ui, Ui, ei) {
        let {
          firstLine: Ri,
          lastLine: Wi,
          perLine: mi,
          perChar: li
        } = this.heightMetrics(ui, ei);
        if (ui.lineWrapping) {
          let Ri = ei + (ii < ui.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ii - Ui) / this.height)) * this.length)),
            Wi = ui.doc.lineAt(Ri),
            Gi = mi + Wi.length * li,
            Ii = Math.max(Ui, ii - Gi / 2);
          return new Fe(Wi.from, Wi.length, Ii, Gi, 0)
        } {
          let ei = Math.max(0, Math.min(Wi - Ri, Math.floor((ii - Ui) / mi))),
            {
              from: li,
              length: Gi
            } = ui.doc.line(Ri + ei);
          return new Fe(li, Gi, Ui + mi * ei, mi, 0)
        }
      }
      lineAt(ii, ui, Ui, ei, Ri) {
        if (ui == xe.ByHeight) return this.blockAt(ii, Ui, ei, Ri);
        if (ui == xe.ByPosNoHeight) {
          let {
            from: ui,
            to: ei
          } = Ui.doc.lineAt(ii);
          return new Fe(ui, ei - ui, 0, 0, 0)
        }
        let {
          firstLine: Wi,
          perLine: mi,
          perChar: li
        } = this.heightMetrics(Ui, Ri), Gi = Ui.doc.lineAt(ii), Ii = mi + Gi.length * li, vi = Gi.number - Wi, Si = ei + mi * vi + li * (Gi.from - Ri - vi);
        return new Fe(Gi.from, Gi.length, Math.max(ei, Math.min(Si, ei + this.height - Ii)), Ii, 0)
      }
      forEachLine(ii, ui, Ui, ei, Ri, Wi) {
        ii = Math.max(ii, Ri), ui = Math.min(ui, Ri + this.length);
        let {
          firstLine: mi,
          perLine: li,
          perChar: Gi
        } = this.heightMetrics(Ui, Ri);
        for (let Ii = ii, vi = ei; Ii <= ui;) {
          let ui = Ui.doc.lineAt(Ii);
          if (Ii == ii) {
            let Ui = ui.number - mi;
            vi += li * Ui + Gi * (ii - Ri - Ui)
          }
          let ei = li + Gi * ui.length;
          Wi(new Fe(ui.from, ui.length, vi, ei, 0)), vi += ei, Ii = ui.to + 1
        }
      }
      replace(ii, ui, Ui) {
        let ei = this.length - ui;
        if (ei > 0) {
          let ii = Ui[Ui.length - 1];
          ii instanceof Be ? Ui[Ui.length - 1] = new Be(ii.length + ei) : Ui.push(null, new Be(ei - 1))
        }
        if (ii > 0) {
          let ui = Ui[0];
          ui instanceof Be ? Ui[0] = new Be(ii + ui.length) : Ui.unshift(new Be(ii - 1), null)
        }
        return Ae.of(Ui)
      }
      decomposeLeft(ii, ui) {
        ui.push(new Be(ii - 1), null)
      }
      decomposeRight(ii, ui) {
        ui.push(null, new Be(this.length - ii - 1))
      }
      updateHeight(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ei = arguments.length > 3 ? arguments[3] : void 0,
          Ri = ui + this.length;
        if (ei && ei.from <= ui + this.length && ei.more) {
          let Ui = [],
            Wi = Math.max(ui, ei.from),
            mi = -1;
          for (ei.from > ui && Ui.push(new Be(ei.from - ui - 1).updateHeight(ii, ui)); Wi <= Ri && ei.more;) {
            let ui = ii.doc.lineAt(Wi).length;
            Ui.length && Ui.push(null);
            let Ri = ei.heights[ei.index++],
              li = 0;
            Ri < 0 && (li = -Ri, Ri = ei.heights[ei.index++]), -1 == mi ? mi = Ri : Math.abs(Ri - mi) >= ae && (mi = -2);
            let Gi = new we(ui, Ri, li);
            Gi.outdated = !1, Ui.push(Gi), Wi += ui + 1
          }
          Wi <= Ri && Ui.push(null, new Be(Ri - Wi).updateHeight(ii, Wi));
          let li = Ae.of(Ui);
          return (mi < 0 || Math.abs(li.height - this.height) >= ae || Math.abs(mi - this.heightMetrics(ii, ui).perLine) >= ae) && (ye = !0), Me(this, li)
        }
        return (Ui || this.outdated) && (this.setHeight(ii.heightForGap(ui, ui + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class pe extends Ae {
      constructor(ii, ui, Ui) {
        super(ii.length + ui + Ui.length, ii.height + Ui.height, ui | (ii.outdated || Ui.outdated ? 2 : 0)), this.left = ii, this.right = Ui, this.size = ii.size + Ui.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ii, ui, Ui, ei) {
        let Ri = Ui + this.left.height;
        return ii < Ri ? this.left.blockAt(ii, ui, Ui, ei) : this.right.blockAt(ii, ui, Ri, ei + this.left.length + this.break)
      }
      lineAt(ii, ui, Ui, ei, Ri) {
        let Wi = ei + this.left.height,
          mi = Ri + this.left.length + this.break,
          li = ui == xe.ByHeight ? ii < Wi : ii < mi,
          Gi = li ? this.left.lineAt(ii, ui, Ui, ei, Ri) : this.right.lineAt(ii, ui, Ui, Wi, mi);
        if (this.break || (li ? Gi.to < mi : Gi.from > mi)) return Gi;
        let Ii = ui == xe.ByPosNoHeight ? xe.ByPosNoHeight : xe.ByPos;
        return li ? Gi.join(this.right.lineAt(mi, Ii, Ui, Wi, mi)) : this.left.lineAt(mi, Ii, Ui, ei, Ri).join(Gi)
      }
      forEachLine(ii, ui, Ui, ei, Ri, Wi) {
        let mi = ei + this.left.height,
          li = Ri + this.left.length + this.break;
        if (this.break) ii < li && this.left.forEachLine(ii, ui, Ui, ei, Ri, Wi), ui >= li && this.right.forEachLine(ii, ui, Ui, mi, li, Wi);
        else {
          let Gi = this.lineAt(li, xe.ByPos, Ui, ei, Ri);
          ii < Gi.from && this.left.forEachLine(ii, Gi.from - 1, Ui, ei, Ri, Wi), Gi.to >= ii && Gi.from <= ui && Wi(Gi), ui > Gi.to && this.right.forEachLine(Gi.to + 1, ui, Ui, mi, li, Wi)
        }
      }
      replace(ii, ui, Ui) {
        let ei = this.left.length + this.break;
        if (ui < ei) return this.balanced(this.left.replace(ii, ui, Ui), this.right);
        if (ii > this.left.length) return this.balanced(this.left, this.right.replace(ii - ei, ui - ei, Ui));
        let Ri = [];
        ii > 0 && this.decomposeLeft(ii, Ri);
        let Wi = Ri.length;
        for (let mi of Ui) Ri.push(mi);
        if (ii > 0 && Le(Ri, Wi - 1), ui < this.length) {
          let ii = Ri.length;
          this.decomposeRight(ui, Ri), Le(Ri, ii)
        }
        return Ae.of(Ri)
      }
      decomposeLeft(ii, ui) {
        let Ui = this.left.length;
        if (ii <= Ui) return this.left.decomposeLeft(ii, ui);
        ui.push(this.left), this.break && (Ui++, ii >= Ui && ui.push(null)), ii > Ui && this.right.decomposeLeft(ii - Ui, ui)
      }
      decomposeRight(ii, ui) {
        let Ui = this.left.length,
          ei = Ui + this.break;
        if (ii >= ei) return this.right.decomposeRight(ii - ei, ui);
        ii < Ui && this.left.decomposeRight(ii, ui), this.break && ii < ei && ui.push(null), ui.push(this.right)
      }
      balanced(ii, ui) {
        return ii.size > 2 * ui.size || ui.size > 2 * ii.size ? Ae.of(this.break ? [ii, null, ui] : [ii, ui]) : (this.left = Me(this.left, ii), this.right = Me(this.right, ui), this.setHeight(ii.height + ui.height), this.outdated = ii.outdated || ui.outdated, this.size = ii.size + ui.size, this.length = ii.length + this.break+ui.length, this)
      }
      updateHeight(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ei = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Ri,
            right: Wi
          } = this,
          mi = ui + Ri.length + this.break,
          li = null;
        return ei && ei.from <= ui + Ri.length && ei.more ? li = Ri = Ri.updateHeight(ii, ui, Ui, ei) : Ri.updateHeight(ii, ui, Ui), ei && ei.from <= mi + Wi.length && ei.more ? li = Wi = Wi.updateHeight(ii, mi, Ui, ei) : Wi.updateHeight(ii, mi, Ui), li ? this.balanced(Ri, Wi) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Le(ii, ui) {
      let Ui, ei;
      null == ii[ui] && (Ui = ii[ui - 1]) instanceof Be && (ei = ii[ui + 1]) instanceof Be && ii.splice(ui - 1, 3, new Be(Ui.length + 1 + ei.length))
    }
    class Ce {
      constructor(ii, ui) {
        this.pos = ii, this.oracle = ui, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ii
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ii, ui) {
        if (this.lineStart > -1) {
          let ii = Math.min(ui, this.lineEnd),
            Ui = this.nodes[this.nodes.length - 1];
          Ui instanceof we ? Ui.length += ii - this.pos : (ii > this.pos || !this.isCovered) && this.nodes.push(new we(ii - this.pos, -1, 0)), this.writtenTo = ii, ui > ii && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = ui
      }
      point(ii, ui, Ui) {
        if (ii < ui || Ui.heightRelevant) {
          let ei = Ui.widget ? Ui.widget.estimatedHeight : 0,
            Ri = Ui.widget ? Ui.widget.lineBreaks : 0;
          ei < 0 && (ei = this.oracle.lineHeight);
          let Wi = ui - ii;
          Ui.block ? this.addBlock(new Je(Wi, ei, Ui)) : (Wi || Ri || ei >= 5) && this.addLineDeco(ei, Ri, Wi)
        } else ui > ii && this.span(ii, ui);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ii,
          to: ui
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ii, this.lineEnd = ui, this.writtenTo < ii && ((this.writtenTo < ii - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ii - 1)), this.nodes.push(null)), this.pos > ii && this.nodes.push(new we(this.pos - ii, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ii, ui) {
        let Ui = new Be(ui - ii);
        return this.oracle.doc.lineAt(ii).to == ui && (Ui.flags |= 4), Ui
      }
      ensureLine() {
        this.enterLine();
        let ii = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ii instanceof we) return ii;
        let ui = new we(0, -1, 0);
        return this.nodes.push(ui), ui
      }
      addBlock(ii) {
        this.enterLine();
        let ui = ii.deco;
        ui && ui.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ii), this.writtenTo = this.pos = this.pos + ii.length, ui && ui.endSide > 0 && (this.covering = ii)
      }
      addLineDeco(ii, ui, Ui) {
        let ei = this.ensureLine();
        ei.length += Ui, ei.collapsed += Ui, ei.widgetHeight = Math.max(ei.widgetHeight, ii), ei.breaks += ui, this.writtenTo = this.pos = this.pos + Ui
      }
      finish(ii) {
        let ui = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || ui instanceof we || this.isCovered ? (this.writtenTo < this.pos || null == ui) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new we(0, -1, 0));
        let Ui = ii;
        for (let ei of this.nodes) ei instanceof we && ei.updateHeight(this.oracle, Ui), Ui += ei ? ei.length : 1;
        return this.nodes
      }
      static build(ii, ui, Ui, Ri) {
        let Wi = new Ce(Ui, ii);
        return ei.y.spans(ui, Ui, Ri, Wi, 0), Wi.finish(Ui)
      }
    }
    class iR {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ii, ui, Ui, ei) {
        (ii < ui || Ui && Ui.heightRelevant || ei && ei.heightRelevant) && Ki(ii, ui, this.changes, 5)
      }
    }

    function uR(ii, ui) {
      let Ui = ii.getBoundingClientRect(),
        ei = ii.ownerDocument,
        Ri = ei.defaultView || window,
        Wi = Math.max(0, Ui.left),
        mi = Math.min(Ri.innerWidth, Ui.right),
        li = Math.max(0, Ui.top),
        Gi = Math.min(Ri.innerHeight, Ui.bottom);
      for (let Ii = ii.parentNode; Ii && Ii != ei.body;)
        if (1 == Ii.nodeType) {
          let ui = Ii,
            Ui = window.getComputedStyle(ui);
          if ((ui.scrollHeight > ui.clientHeight || ui.scrollWidth > ui.clientWidth) && "visible" != Ui.overflow) {
            let Ui = ui.getBoundingClientRect();
            Wi = Math.max(Wi, Ui.left), mi = Math.min(mi, Ui.right), li = Math.max(li, Ui.top), Gi = Math.min(Ii == ii.parentNode ? Ri.innerHeight : Gi, Ui.bottom)
          }
          Ii = "absolute" == Ui.position || "fixed" == Ui.position ? ui.offsetParent : ui.parentNode
        } else {
          if (11 != Ii.nodeType) break;
          Ii = Ii.host
        } return {
        left: Wi - Ui.left,
        right: Math.max(Wi, mi) - Ui.left,
        top: li - (Ui.top + ui),
        bottom: Math.max(li, Gi) - (Ui.top + ui)
      }
    }

    function UR(ii, ui) {
      let Ui = ii.getBoundingClientRect();
      return {
        left: 0,
        right: Ui.right - Ui.left,
        top: ui,
        bottom: Ui.bottom - (Ui.top + ui)
      }
    }
    class eR {
      constructor(ii, ui, Ui, ei) {
        this.from = ii, this.to = ui, this.size = Ui, this.displaySize = ei
      }
      static same(ii, ui) {
        if (ii.length != ui.length) return !1;
        for (let Ui = 0; Ui < ii.length; Ui++) {
          let ei = ii[Ui],
            Ri = ui[Ui];
          if (ei.from != Ri.from || ei.to != Ri.to || ei.size != Ri.size) return !1
        }
        return !0
      }
      draw(ii, ui) {
        return Hi.replace({
          widget: new RR(this.displaySize * (ui ? ii.scaleY : ii.scaleX), ui)
        }).range(this.from, this.to)
      }
    }
    class RR extends ni {
      constructor(ii, ui) {
        super(), this.size = ii, this.vertical = ui
      }
      eq(ii) {
        return ii.size == this.size && ii.vertical == this.vertical
      }
      toDOM() {
        let ii = document.createElement("div");
        return this.vertical ? ii.style.height = this.size + "px" : (ii.style.width = this.size + "px", ii.style.height = "2px", ii.style.display = "inline-block"), ii
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class WR {
      constructor(ii, ui) {
        this.view = ii, this.state = ui, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = IR, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Su.LTR, this.Kui = [], this.mustEnforceCursorAssoc = !1;
        let Ui = ui.facet(uU).some((ii => "function" != typeof ii && "cm-lineWrapping" == ii.class));
        this.heightOracle = new ce(Ui), this.stateDeco = vR(ui), this.heightMap = Ae.empty().applyChanges(this.stateDeco, ei.J.empty, this.heightOracle.setDoc(ui.doc), [new SU(0, 0, 0, ui.doc.length)]);
        for (let ei = 0; ei < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); ei++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Hi.set(this.lineGaps.map((ii => ii.draw(this, !1)))), this.scrollParent = ii.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ii = [this.viewport],
          {
            main: ui
          } = this.state.selection;
        for (let Ui = 0; Ui <= 1; Ui++) {
          let ei = Ui ? ui.head : ui.anchor;
          if (!ii.some((ii => {
              let {
                from: ui,
                to: Ui
              } = ii;
              return ei >= ui && ei <= Ui
            }))) {
            let {
              from: ui,
              to: Ui
            } = this.lineBlockAt(ei);
            ii.push(new mR(ui, Ui))
          }
        }
        return this.viewports = ii.sort(((ii, ui) => ii.from - ui.from)), this.updateScaler()
      }
      updateScaler() {
        let ii = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? IR : new SR(this.heightOracle, this.heightMap, this.viewports), ii.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ii => {
          this.viewportLines.push(PR(ii, this.scaler))
        }))
      }
      update(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ii.state;
        let Ui = this.stateDeco;
        this.stateDeco = vR(this.state);
        let Ri = ii.changedRanges,
          Wi = SU.extendWithRanges(Ri, function(ii, ui, Ui) {
            let Ri = new iR;
            return ei.y.compare(ii, ui, Ui, Ri, 0), Ri.changes
          }(Ui, this.stateDeco, ii ? ii.changes : ei.ChangeSet.empty(this.state.doc.length))),
          mi = this.heightMap.height,
          li = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Ke(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ii.startState.doc, this.heightOracle.setDoc(this.state.doc), Wi), (this.heightMap.height != mi || ye) && (ii.flags |= 2), li ? (this.scrollAnchorPos = ii.changes.mapPos(li.from, -1), this.scrollAnchorHeight = li.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = mi);
        let Gi = Wi.length ? this.mapViewport(this.viewport, ii.changes) : this.viewport;
        (ui && (ui.range.head < Gi.from || ui.range.head > Gi.to) || !this.viewportIsAppropriate(Gi)) && (Gi = this.getViewport(0, ui));
        let Ii = Gi.from != this.viewport.from || Gi.to != this.viewport.to;
        this.viewport = Gi, ii.flags |= this.updateForViewport(), (Ii || !ii.changes.empty || 2 & ii.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ii.changes))), ii.flags |= this.computeVisibleRanges(ii.changes), ui && (this.scrollTarget = ui), !this.mustEnforceCursorAssoc && (ii.selectionSet || ii.focusChanged) && ii.view.lineWrapping && ii.state.selection.main.empty && ii.state.selection.main.assoc && !ii.state.facet(xu) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ii
        } = this, ui = ii.contentDOM, Ui = window.getComputedStyle(ui), Ri = this.heightOracle, Wi = Ui.whiteSpace;
        this.defaultTextDirection = "rtl" == Ui.direction ? Su.RTL : Su.LTR;
        let mi = this.heightOracle.mustRefreshForWrapping(Wi) || "refresh" === this.mustMeasureContent,
          li = ui.getBoundingClientRect(),
          Gi = mi || this.mustMeasureContent || this.contentDOMHeight != li.height;
        this.contentDOMHeight = li.height, this.mustMeasureContent = !1;
        let Ii = 0,
          vi = 0;
        if (li.width && li.height) {
          let {
            scaleX: ii,
            scaleY: Ui
          } = Ci(ui, li);
          (ii > .005 && Math.abs(this.scaleX - ii) > .005 || Ui > .005 && Math.abs(this.scaleY - Ui) > .005) && (this.scaleX = ii, this.scaleY = Ui, Ii |= 16, mi = Gi = !0)
        }
        let Si = (parseInt(Ui.paddingTop) || 0) * this.scaleY,
          Pi = (parseInt(Ui.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == Si && this.paddingBottom == Pi || (this.paddingTop = Si, this.paddingBottom = Pi, Ii |= 18), this.editorWidth != ii.scrollDOM.clientWidth && (Ri.lineWrapping && (Gi = !0), this.editorWidth = ii.scrollDOM.clientWidth, Ii |= 16);
        let Di = iu(this.view.contentDOM, !1).y;
        Di != this.scrollParent && (this.scrollParent = Di, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Zi = this.getScrollOffset();
        this.scrollOffset != Zi && (this.scrollAnchorHeight = -1, this.scrollOffset = Zi), this.scrolledToBottom = lu(this.scrollParent || ii.win);
        let Xi = (this.printing ? UR : uR)(ui, this.paddingTop),
          Qi = Xi.top - this.pixelViewport.top,
          zi = Xi.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Xi;
        let Yi = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (Yi != this.inView && (this.inView = Yi, Yi && (Gi = !0)), !this.inView && !this.scrollTarget && ! function(ii) {
            let ui = ii.getBoundingClientRect(),
              Ui = ii.ownerDocument.defaultView || window;
            return ui.left < Ui.innerWidth && ui.right > 0 && ui.top < Ui.innerHeight && ui.bottom > 0
          }(ii.dom)) return 0;
        let di = li.width;
        if (this.contentDOMWidth == di && this.editorHeight == ii.scrollDOM.clientHeight || (this.contentDOMWidth = li.width, this.editorHeight = ii.scrollDOM.clientHeight, Ii |= 16), Gi) {
          let ui = ii.docView.measureVisibleLineHeights(this.viewport);
          if (Ri.mustRefreshForHeights(ui) && (mi = !0), mi || Ri.lineWrapping && Math.abs(di - this.contentDOMWidth) > Ri.charWidth) {
            let {
              lineHeight: Ui,
              charWidth: ei,
              textHeight: li
            } = ii.docView.measureTextSize();
            mi = Ui > 0 && Ri.refresh(Wi, Ui, ei, li, Math.max(5, di / ei), ui), mi && (ii.docView.minWidth = 0, Ii |= 16)
          }
          Qi > 0 && zi > 0 ? vi = Math.max(Qi, zi) : Qi < 0 && zi < 0 && (vi = Math.min(Qi, zi)), Ke();
          for (let Ui of this.viewports) {
            let Wi = Ui.from == this.viewport.from ? ui : ii.docView.measureVisibleLineHeights(Ui);
            this.heightMap = (mi ? Ae.empty().applyChanges(this.stateDeco, ei.J.empty, this.heightOracle, [new SU(0, 0, 0, ii.state.doc.length)]) : this.heightMap).updateHeight(Ri, 0, mi, new oe(Ui.from, Wi))
          }
          ye && (Ii |= 2)
        }
        let si = !this.viewportIsAppropriate(this.viewport, vi) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return si && (2 & Ii && (Ii |= this.updateScaler()), this.viewport = this.getViewport(vi, this.scrollTarget), Ii |= this.updateForViewport()), (2 & Ii || si) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(mi ? [] : this.lineGaps, ii)), Ii |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ii.docView.enforceCursorAssoc()), Ii
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ii, ui) {
        let Ui = .5 - Math.max(-.5, Math.min(.5, ii / 1e3 / 2)),
          ei = this.heightMap,
          Ri = this.heightOracle,
          {
            visibleTop: Wi,
            visibleBottom: mi
          } = this,
          li = new mR(ei.lineAt(Wi - 1e3 * Ui, xe.ByHeight, Ri, 0, 0).from, ei.lineAt(mi + 1e3 * (1 - Ui), xe.ByHeight, Ri, 0, 0).to);
        if (ui) {
          let {
            head: ii
          } = ui.range;
          if (ii < li.from || ii > li.to) {
            let Ui, Wi = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              mi = ei.lineAt(ii, xe.ByPos, Ri, 0, 0);
            Ui = "center" == ui.y ? (mi.top + mi.bottom) / 2 - Wi / 2 : "start" == ui.y || "nearest" == ui.y && ii < li.from ? mi.top : mi.bottom - Wi, li = new mR(ei.lineAt(Ui - 500, xe.ByHeight, Ri, 0, 0).from, ei.lineAt(Ui + Wi + 500, xe.ByHeight, Ri, 0, 0).to)
          }
        }
        return li
      }
      mapViewport(ii, ui) {
        let Ui = ui.mapPos(ii.from, -1),
          ei = ui.mapPos(ii.to, 1);
        return new mR(this.heightMap.lineAt(Ui, xe.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(ei, xe.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ii) {
        let {
          from: ui,
          to: Ui
        } = ii, ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Ri
        } = this.heightMap.lineAt(ui, xe.ByPos, this.heightOracle, 0, 0), {
          bottom: Wi
        } = this.heightMap.lineAt(Ui, xe.ByPos, this.heightOracle, 0, 0), {
          visibleTop: mi,
          visibleBottom: li
        } = this;
        return (0 == ui || Ri <= mi - Math.max(10, Math.min(-ei, 250))) && (Ui == this.state.doc.length || Wi >= li + Math.max(10, Math.min(ei, 250))) && Ri > mi - 2e3 && Wi < li + 2e3
      }
      mapLineGaps(ii, ui) {
        if (!ii.length || ui.empty) return ii;
        let Ui = [];
        for (let ei of ii) ui.touchesRange(ei.from, ei.to) || Ui.push(new eR(ui.mapPos(ei.from), ui.mapPos(ei.to), ei.size, ei.displaySize));
        return Ui
      }
      ensureLineGaps(ii, ui) {
        let Ui = this.heightOracle.lineWrapping,
          Ri = Ui ? 1e4 : 2e3,
          Wi = Ri >> 1,
          mi = Ri << 1;
        if (this.defaultTextDirection != Su.LTR && !Ui) return [];
        let li = [],
          Gi = (Ri, mi, Ii, vi) => {
            if (mi - Ri < Wi) return;
            let Si = this.state.selection.main,
              Pi = [Si.from];
            Si.empty || Pi.push(Si.to);
            for (let ii of Pi)
              if (ii > Ri && ii < mi) return Gi(Ri, ii - 10, Ii, vi), void Gi(ii + 10, mi, Ii, vi);
            let Di = function(ii, ui) {
              for (let Ui of ii)
                if (ui(Ui)) return Ui;
              return
            }(ii, (ii => ii.from >= Ii.from && ii.to <= Ii.to && Math.abs(ii.from - Ri) < Wi && Math.abs(ii.to - mi) < Wi && !Pi.some((ui => ii.from < ui && ii.to > ui))));
            if (!Di) {
              if (mi < Ii.to && ui && Ui && ui.Kui.some((ii => ii.from <= mi && ii.to >= mi))) {
                let ii = ui.moveToLineBoundary(ei.k.cursor(mi), !1, !0).head;
                ii > Ri && (mi = ii)
              }
              let ii = this.gapSize(Ii, Ri, mi, vi);
              Di = new eR(Ri, mi, ii, Ui || ii < 2e6 ? ii : 2e6)
            }
            li.push(Di)
          },
          Ii = ui => {
            if (ui.length < mi || ui.type != Vi.Text) return;
            let Wi = function(ii, ui, Ui) {
              let Ri = [],
                Wi = ii,
                mi = 0;
              ei.y.spans(Ui, ii, ui, {
                span() {},
                point(ii, ui) {
                  ii > Wi && (Ri.push({
                    from: Wi,
                    to: ii
                  }), mi += ii - Wi), Wi = ui
                }
              }, 20), Wi < ui && (Ri.push({
                from: Wi,
                to: ui
              }), mi += ui - Wi);
              return {
                total: mi,
                IP: Ri
              }
            }(ui.from, ui.to, this.stateDeco);
            if (Wi.total < mi) return;
            let li, Ii, vi = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Ui) {
              let ii, Ui, ei = Ri / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != vi) {
                let Ri = GR(Wi, vi),
                  mi = ((this.visibleBottom - this.visibleTop) / 2 + ei) / ui.height;
                ii = Ri - mi, Ui = Ri + mi
              } else ii = (this.visibleTop - ui.top - ei) / ui.height, Ui = (this.visibleBottom - ui.top + ei) / ui.height;
              li = lR(Wi, ii), Ii = lR(Wi, Ui)
            } else {
              let Ui = Wi.total * this.heightOracle.charWidth,
                ei = Ri * this.heightOracle.charWidth,
                mi = 0;
              if (Ui > 2e6)
                for (let Ri of ii) Ri.from >= ui.from && Ri.from < ui.to && Ri.size != Ri.displaySize && Ri.from * this.heightOracle.charWidth + mi < this.pixelViewport.left && (mi = Ri.size - Ri.displaySize);
              let Gi, Si, Pi = this.pixelViewport.left + mi,
                Di = this.pixelViewport.right + mi;
              if (null != vi) {
                let ii = GR(Wi, vi),
                  ui = ((Di - Pi) / 2 + ei) / Ui;
                Gi = ii - ui, Si = ii + ui
              } else Gi = (Pi - ei) / Ui, Si = (Di + ei) / Ui;
              li = lR(Wi, Gi), Ii = lR(Wi, Si)
            }
            li > ui.from && Gi(ui.from, li, ui, Wi), Ii < ui.to && Gi(Ii, ui.to, ui, Wi)
          };
        for (let ei of this.viewportLines) Array.isArray(ei.type) ? ei.type.forEach(Ii) : Ii(ei);
        return li
      }
      gapSize(ii, ui, Ui, ei) {
        let Ri = GR(ei, Ui) - GR(ei, ui);
        return this.heightOracle.lineWrapping ? ii.height * Ri : ei.total * this.heightOracle.charWidth * Ri
      }
      updateLineGaps(ii) {
        eR.same(ii, this.lineGaps) || (this.lineGaps = ii, this.lineGapDeco = Hi.set(ii.map((ii => ii.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ii) {
        let ui = this.stateDeco;
        this.lineGaps.length && (ui = ui.concat(this.lineGapDeco));
        let Ui = [];
        ei.y.spans(ui, this.viewport.from, this.viewport.to, {
          span(ii, ui) {
            Ui.push({
              from: ii,
              to: ui
            })
          },
          point() {}
        }, 20);
        let Ri = 0;
        if (Ui.length != this.Kui.length) Ri = 12;
        else
          for (let ei = 0; ei < Ui.length && !(8 & Ri); ei++) {
            let ui = this.Kui[ei],
              Wi = Ui[ei];
            ui.from == Wi.from && ui.to == Wi.to || (Ri |= 4, ii && ii.mapPos(ui.from, -1) == Wi.from && ii.mapPos(ui.to, 1) == Wi.to || (Ri |= 8))
          }
        return this.Kui = Ui, Ri
      }
      lineBlockAt(ii) {
        return ii >= this.viewport.from && ii <= this.viewport.to && this.viewportLines.find((ui => ui.from <= ii && ui.to >= ii)) || PR(this.heightMap.lineAt(ii, xe.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ii) {
        return ii >= this.viewportLines[0].top && ii <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((ui => ui.top <= ii && ui.bottom >= ii)) || PR(this.heightMap.lineAt(this.scaler.fromDOM(ii), xe.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ii) {
        let ui = this.lineBlockAtHeight(ii + 8);
        return ui.from >= this.viewport.from || this.viewportLines[0].top - ii > 200 ? ui : this.viewportLines[0]
      }
      elementAtHeight(ii) {
        return PR(this.heightMap.blockAt(this.scaler.fromDOM(ii), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class mR {
      constructor(ii, ui) {
        this.from = ii, this.to = ui
      }
    }

    function lR(ii, ui) {
      let {
        total: Ui,
        IP: ei
      } = ii;
      if (ui <= 0) return ei[0].from;
      if (ui >= 1) return ei[ei.length - 1].to;
      let Ri = Math.floor(Ui * ui);
      for (let Wi = 0;; Wi++) {
        let {
          from: ii,
          to: ui
        } = ei[Wi], Ui = ui - ii;
        if (Ri <= Ui) return ii + Ri;
        Ri -= Ui
      }
    }

    function GR(ii, ui) {
      let Ui = 0;
      for (let {
          from: ei,
          to: Ri
        }
        of ii.IP) {
        if (ui <= Ri) {
          Ui += ui - ei;
          break
        }
        Ui += Ri - ei
      }
      return Ui / ii.total
    }
    const IR = {
      toDOM: ii => ii,
      fromDOM: ii => ii,
      scale: 1,
      eq(ii) {
        return ii == this
      }
    };

    function vR(ii) {
      let ui = ii.facet(UU).filter((ii => "function" != typeof ii)),
        Ui = ii.facet(RU).filter((ii => "function" != typeof ii));
      return Ui.length && ui.push(ei.y.join(Ui)), ui
    }
    class SR {
      constructor(ii, ui, Ui) {
        let ei = 0,
          Ri = 0,
          Wi = 0;
        this.viewports = Ui.map((Ui => {
          let {
            from: Ri,
            to: Wi
          } = Ui, mi = ui.lineAt(Ri, xe.ByPos, ii, 0, 0).top, li = ui.lineAt(Wi, xe.ByPos, ii, 0, 0).bottom;
          return ei += li - mi, {
            from: Ri,
            to: Wi,
            top: mi,
            bottom: li,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - ei) / (ui.height - ei);
        for (let mi of this.viewports) mi.domTop = Wi + (mi.top - Ri) * this.scale, Wi = mi.domBottom = mi.domTop + (mi.bottom - mi.top), Ri = mi.bottom
      }
      toDOM(ii) {
        for (let ui = 0, Ui = 0, ei = 0;; ui++) {
          let Ri = ui < this.viewports.length ? this.viewports[ui] : null;
          if (!Ri || ii < Ri.top) return ei + (ii - Ui) * this.scale;
          if (ii <= Ri.bottom) return Ri.domTop + (ii - Ri.top);
          Ui = Ri.bottom, ei = Ri.domBottom
        }
      }
      fromDOM(ii) {
        for (let ui = 0, Ui = 0, ei = 0;; ui++) {
          let Ri = ui < this.viewports.length ? this.viewports[ui] : null;
          if (!Ri || ii < Ri.domTop) return Ui + (ii - ei) / this.scale;
          if (ii <= Ri.domBottom) return Ri.top + (ii - Ri.domTop);
          Ui = Ri.bottom, ei = Ri.domBottom
        }
      }
      eq(ii) {
        return ii instanceof SR && (this.scale == ii.scale && this.viewports.length == ii.viewports.length && this.viewports.every(((ui, Ui) => ui.from == ii.viewports[Ui].from && ui.to == ii.viewports[Ui].to)))
      }
    }

    function PR(ii, ui) {
      if (1 == ui.scale) return ii;
      let Ui = ui.toDOM(ii.top),
        ei = ui.toDOM(ii.bottom);
      return new Fe(ii.from, ii.length, Ui, ei - Ui, Array.isArray(ii._content) ? ii._content.map((ii => PR(ii, ui))) : ii._content)
    }
    const DR = ei.q.define({
        combine: ii => ii.join(" ")
      }),
      ZR = ei.q.define({
        combine: ii => ii.indexOf(!0) > -1
      }),
      XR = Ri.b.newName(),
      QR = Ri.b.newName(),
      zR = Ri.b.newName(),
      YR = {
        "&light": "." + QR,
        "&dark": "." + zR
      };

    function dR(ii, ui, Ui) {
      return new Ri.b(ui, {
        finish: ui => /&/.test(ui) ? ui.replace(/&\w*/, (ui => {
          if ("&" == ui) return ii;
          if (!Ui || !Ui[ui]) throw new RangeError(`Unsupported selector: ${ui}`);
          return Ui[ui]
        })) : ii + " " + ui
      })
    }
    const sR = dR("." + XR, {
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
      }, YR),
      OR = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      tR = Ti.ie && Ti.ie_version <= 11;
    class TR {
      constructor(ii) {
        this.view = ii, this.active = !1, this.editContext = null, this.selectionRange = new uu, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ii.contentDOM, this.observer = new MutationObserver((ui => {
          for (let ii of ui) this.queue.push(ii);
          (Ti.ie && Ti.ie_version <= 11 || Ti.ios && ii.composing) && ui.some((ii => "childList" == ii.type && ii.removedNodes.length || "characterData" == ii.type && ii.oldValue.length > ii.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Ti.android || !1 === ii.constructor.EDIT_CONTEXT || Ti.chrome && Ti.chrome_version < 126 || (this.editContext = new gR(ii), ii.state.facet(wu) && (ii.contentDOM.editContext = this.editContext.editContext)), tR && (this.onCharData = ii => {
          this.queue.push({
            target: ii.target,
            type: "characterData",
            oldValue: ii.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.vY = this.vY.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ii;
          (null === (ii = this.view.docView) || void 0 === ii ? void 0 : ii.lastUpdate) < Date.now() - 75 && this.vY()
        })), this.resizeScroll.observe(ii.scrollDOM)), this.addWindowListeners(this.win = ii.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((ii => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), ii.length > 0 && ii[ii.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((ii => {
          ii.length > 0 && ii[ii.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(ii) {
        this.view.inputState.runHandlers("scroll", ii), this.intersecting && this.view.measure()
      }
      onScroll(ii) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(ii)
      }
      vY() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(ii) {
        ("change" != ii.type && ii.type || ii.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(ii) {
        if (this.gapIntersection && (ii.length != this.gaps.length || this.gaps.some(((ui, Ui) => ui != ii[Ui])))) {
          this.gapIntersection.disconnect();
          for (let ui of ii) this.gapIntersection.observe(ui);
          this.gaps = ii
        }
      }
      onSelectionChange(ii) {
        let ui = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Ui
        } = this, ei = this.selectionRange;
        if (Ui.state.facet(wu) ? Ui.root.activeElement != this.dom : !xi(this.dom, ei)) return;
        let Ri = ei.anchorNode && Ui.docView.tile.nearest(ei.anchorNode);
        Ri && Ri.isWidget() && Ri.widget.ignoreEvent(ii) ? ui || (this.selectionChanged = !1) : (Ti.ie && Ti.ie_version <= 11 || Ti.android && Ti.chrome) && !Ui.state.selection.main.empty && ei.focusNode && Ai(ei.focusNode, ei.focusOffset, ei.anchorNode, ei.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ii
        } = this, ui = oi(ii.root);
        if (!ui) return !1;
        let Ui = Ti.safari && 11 == ii.root.nodeType && ii.root.activeElement == this.dom && function(ii, ui) {
          if (ui.getComposedRanges) {
            let Ui = ui.getComposedRanges(ii.root)[0];
            if (Ui) return hR(ii, Ui)
          }
          let Ui = null;

          function ei(ii) {
            ii.preventDefault(), ii.stopImmediatePropagation(), Ui = ii.getTargetRanges()[0]
          }
          return ii.contentDOM.addEventListener("beforeinput", ei, !0), ii.dom.ownerDocument.execCommand("indent"), ii.contentDOM.removeEventListener("beforeinput", ei, !0), Ui ? hR(ii, Ui) : null
        }(this.view, ui) || ui;
        if (!Ui || this.selectionRange.eq(Ui)) return !1;
        let ei = xi(this.dom, Ui);
        return ei && !this.selectionChanged && ii.inputState.lastFocusTime > Date.now() - 200 && ii.inputState.lastTouchTime < Date.now() - 300 && function(ii, ui) {
          let Ui = ui.focusNode,
            ei = ui.focusOffset;
          if (!Ui || ui.anchorNode != Ui || ui.anchorOffset != ei) return !1;
          for (ei = Math.min(ei, wi(Ui));;)
            if (ei) {
              if (1 != Ui.nodeType) return !1;
              let ii = Ui.childNodes[ei - 1];
              "false" == ii.contentEditable ? ei-- : (Ui = ii, ei = wi(Ui))
            } else {
              if (Ui == ii) return !0;
              ei = Mi(Ui), Ui = Ui.parentNode
            }
        }(this.dom, Ui) ? (this.view.inputState.lastFocusTime = 0, ii.docView.updateSelection(), !1) : (this.selectionRange.setRange(Ui), ei && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ii, ui) {
        this.selectionRange.set(ii.node, ii.offset, ui.node, ui.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ii = 0,
          ui = null;
        for (let Ui = this.dom; Ui;)
          if (1 == Ui.nodeType) !ui && ii < this.scrollTargets.length && this.scrollTargets[ii] == Ui ? ii++ : ui || (ui = this.scrollTargets.slice(0, ii)), ui && ui.push(Ui), Ui = Ui.assignedSlot || Ui.parentNode;
          else {
            if (11 != Ui.nodeType) break;
            Ui = Ui.host
          } if (ii < this.scrollTargets.length && !ui && (ui = this.scrollTargets.slice(0, ii)), ui) {
          for (let ii of this.scrollTargets) ii.removeEventListener("scroll", this.onScroll);
          for (let ii of this.scrollTargets = ui) ii.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(ii) {
        if (!this.active) return ii();
        try {
          return this.stop(), ii()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, OR), tR && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), tR && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ii, ui) {
        var Ui;
        if (!this.delayedAndroidKey) {
          let ii = () => {
            let ii = this.delayedAndroidKey;
            if (ii) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ii.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ii.force && mu(this.dom, ii.key, ii.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ii)
        }
        this.delayedAndroidKey && "Enter" != ii || (this.delayedAndroidKey = {
          key: ii,
          keyCode: ui,
          force: this.lastChange < Date.now() - 50 || !!(null === (Ui = this.delayedAndroidKey) || void 0 === Ui ? void 0 : Ui.force)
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
        for (let ii of this.observer.takeRecords()) this.queue.push(ii);
        return this.queue
      }
      processRecords() {
        let ii = this.pendingRecords();
        ii.length && (this.queue = []);
        let ui = -1,
          Ui = -1,
          ei = !1;
        for (let Ri of ii) {
          let ii = this.readMutation(Ri);
          ii && (ii.typeOver && (ei = !0), -1 == ui ? ({
            from: ui,
            to: Ui
          } = ii) : (ui = Math.min(ii.from, ui), Ui = Math.max(ii.to, Ui)))
        }
        return {
          from: ui,
          to: Ui,
          typeOver: ei
        }
      }
      readChange() {
        let {
          from: ii,
          to: ui,
          typeOver: Ui
        } = this.processRecords(), ei = this.selectionChanged && xi(this.dom, this.selectionRange);
        if (ii < 0 && !ei) return null;
        ii > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Ri = new Re(this.view, ii, ui, Ui);
        return this.view.docView.domChanged = {
          newSel: Ri.newSel ? Ri.newSel.main : null
        }, Ri
      }
      flush() {
        let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ii && this.readSelectionRange();
        let ui = this.readChange();
        if (!ui) return this.view.requestMeasure(), !1;
        let Ui = this.view.state,
          ei = me(this.view, ui);
        return this.view.state == Ui && (ui.domChanged || ui.newSel && !Ie(this.view.state.selection, ui.newSel.main)) && this.view.update([]), ei
      }
      readMutation(ii) {
        let ui = this.view.docView.tile.nearest(ii.target);
        if (!ui || ui.isWidget()) return null;
        if (ui.markDirty("attributes" == ii.type), "childList" == ii.type) {
          let Ui = qR(ui, ii.previousSibling || ii.target.previousSibling, -1),
            ei = qR(ui, ii.nextSibling || ii.target.nextSibling, 1);
          return {
            from: Ui ? ui.posAfter(Ui) : ui.posAtStart,
            to: ei ? ui.posBefore(ei) : ui.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ii.type ? {
          from: ui.posAtStart,
          to: ui.posAtEnd,
          typeOver: ii.target.nodeValue == ii.oldValue
        } : null
      }
      setWindow(ii) {
        ii != this.win && (this.removeWindowListeners(this.win), this.win = ii, this.addWindowListeners(this.win))
      }
      addWindowListeners(ii) {
        ii.addEventListener("resize", this.vY), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ii.addEventListener("beforeprint", this.onPrint), ii.addEventListener("scroll", this.onScroll), ii.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ii) {
        ii.removeEventListener("scroll", this.onScroll), ii.removeEventListener("resize", this.vY), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ii.removeEventListener("beforeprint", this.onPrint), ii.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ii) {
        this.editContext && (this.editContext.update(ii), ii.startState.facet(wu) != ii.state.facet(wu) && (ii.view.contentDOM.editContext = ii.state.facet(wu) ? this.editContext.editContext : null))
      }
      destroy() {
        var ii, ui, Ui;
        this.stop(), null === (ii = this.intersection) || void 0 === ii || ii.disconnect(), null === (ui = this.gapIntersection) || void 0 === ui || ui.disconnect(), null === (Ui = this.resizeScroll) || void 0 === Ui || Ui.disconnect();
        for (let ei of this.scrollTargets) ei.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function qR(ii, ui, Ui) {
      for (; ui;) {
        let ei = ZU.get(ui);
        if (ei && ei.parent == ii) return ei;
        let Ri = ui.parentNode;
        ui = Ri != ii.dom ? Ri : Ui > 0 ? ui.nextSibling : ui.previousSibling
      }
      return null
    }

    function hR(ii, ui) {
      let Ui = ui.startContainer,
        ei = ui.startOffset,
        Ri = ui.endContainer,
        Wi = ui.endOffset,
        mi = ii.docView.domAtPos(ii.state.selection.main.anchor, 1);
      return Ai(mi.node, mi.offset, Ri, Wi) && ([Ui, ei, Ri, Wi] = [Ri, Wi, Ui, ei]), {
        anchorNode: Ui,
        anchorOffset: ei,
        focusNode: Ri,
        focusOffset: Wi
      }
    }
    class gR {
      constructor(ii) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ii.state);
        let ui = this.editContext = new window.EditContext({
          text: ii.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ii.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ii.state.selection.main.head)
        });
        this.handlers.textupdate = Ui => {
          let Ri = ii.state.selection.main,
            {
              anchor: Wi,
              head: mi
            } = Ri,
            li = this.toEditorPos(Ui.updateRangeStart),
            Gi = this.toEditorPos(Ui.updateRangeEnd);
          ii.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Ui.updateRangeStart,
            editorBase: li,
            drifted: !1
          });
          let Ii = Gi - li > Ui.text.length;
          li == this.from && Wi < this.from ? li = Wi : Gi == this.to && Wi > this.to && (Gi = Wi);
          let vi = Ge(ii.state.sliceDoc(li, Gi), Ui.text, (Ii ? Ri.from : Ri.to) - li, Ii ? "end" : null);
          if (!vi) {
            let ui = ei.k.single(this.toEditorPos(Ui.selectionStart), this.toEditorPos(Ui.selectionEnd));
            return void(Ie(ui, Ri) || ii.dispatch({
              selection: ui,
              userEvent: "select"
            }))
          }
          let Si = {
            from: vi.from + li,
            to: vi.toA + li,
            insert: ei.J.of(Ui.text.slice(vi.from, vi.toB).split("\n"))
          };
          if ((Ti.mac || Ti.android) && Si.from == mi - 1 && /^\. ?$/.test(Ui.text) && "off" == ii.contentDOM.getAttribute("autocorrect") && (Si = {
              from: li,
              to: Gi,
              insert: ei.J.of([Ui.text.replace(".", " ")])
            }), this.pendingContextChange = Si, !ii.state.readOnly) {
            let ui = this.to - this.from + (Si.to - Si.from + Si.insert.length);
            le(ii, Si, ei.k.single(this.toEditorPos(Ui.selectionStart, ui), this.toEditorPos(Ui.selectionEnd, ui)))
          }
          this.pendingContextChange && (this.revertPending(ii.state), this.setSelection(ii.state)), Si.from < Si.to && !Si.insert.length && ii.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(ui.text.slice(Math.max(0, Ui.updateRangeStart - 1), Math.min(ui.text.length, Ui.updateRangeStart + 1))) && this.handlers.compositionend(Ui)
        }, this.handlers.characterboundsupdate = Ui => {
          let ei = [],
            Ri = null;
          for (let ui = this.toEditorPos(Ui.rangeStart), Wi = this.toEditorPos(Ui.rangeEnd); ui < Wi; ui++) {
            let Ui = ii.coordsForChar(ui);
            Ri = Ui && new DOMRect(Ui.left, Ui.top, Ui.right - Ui.left, Ui.bottom - Ui.top) || Ri || new DOMRect, ei.push(Ri)
          }
          ui.updateCharacterBounds(Ui.rangeStart, ei)
        }, this.handlers.textformatupdate = ui => {
          let Ui = [];
          for (let ii of ui.getTextFormats()) {
            let ui = ii.underlineStyle,
              ei = ii.underlineThickness;
            if (!/none/i.test(ui) && !/none/i.test(ei)) {
              let Ri = this.toEditorPos(ii.rangeStart),
                Wi = this.toEditorPos(ii.rangeEnd);
              if (Ri < Wi) {
                let ii = `text-decoration: underline ${/^[a-z]/.test(ui)?ui+" ":"Dashed"==ui?"dashed ":"Squiggle"==ui?"wavy ":""}${/thin/i.test(ei)?1:2}px`;
                Ui.push(Hi.mark({
                  attributes: {
                    style: ii
                  }
                }).range(Ri, Wi))
              }
            }
          }
          ii.dispatch({
            effects: bu.of(Hi.set(Ui))
          })
        }, this.handlers.compositionstart = () => {
          ii.inputState.composing < 0 && (ii.inputState.composing = 0, ii.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ii.inputState.composing = -1, ii.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: ui
            } = this.composing;
            this.composing = null, ui && this.reset(ii.state)
          }
        };
        for (let Ui in this.handlers) ui.addEventListener(Ui, this.handlers[Ui]);
        this.measureReq = {
          read: ii => {
            this.editContext.updateControlBounds(ii.contentDOM.getBoundingClientRect());
            let ui = oi(ii.root);
            ui && ui.rangeCount && this.editContext.updateSelectionBounds(ui.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ii) {
        let ui = 0,
          Ui = !1,
          ei = this.pendingContextChange;
        return ii.changes.iterChanges(((Ri, Wi, mi, li, Gi) => {
          if (Ui) return;
          let Ii = Gi.length - (Wi - Ri);
          if (ei && Wi >= ei.to) {
            if (ei.from == Ri && ei.to == Wi && ei.insert.eq(Gi)) return ei = this.pendingContextChange = null, ui += Ii, void(this.to += Ii);
            ei = null, this.revertPending(ii.state)
          }
          if (Ri += ui, (Wi += ui) <= this.from) this.from += Ii, this.to += Ii;
          else if (Ri < this.to) {
            if (Ri < this.from || Wi > this.to || this.to - this.from + Gi.length > 3e4) return void(Ui = !0);
            this.editContext.updateText(this.toContextPos(Ri), this.toContextPos(Wi), Gi.toString()), this.to += Ii
          }
          ui += Ii
        })), ei && !Ui && this.revertPending(ii.state), !Ui
      }
      update(ii) {
        let ui = this.pendingContextChange,
          Ui = ii.startState.selection.main;
        this.composing && (this.composing.drifted || !ii.changes.touchesRange(Ui.from, Ui.to) && ii.transactions.some((ii => !ii.isUserEvent("input.type") && ii.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ii.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ii) && this.rangeIsValid(ii.state) ? (ii.docChanged || ii.selectionSet || ui) && this.setSelection(ii.state) : (this.pendingContextChange = null, this.reset(ii.state)), (ii.geometryChanged || ii.docChanged || ii.selectionSet) && ii.view.requestMeasure(this.measureReq)
      }
      resetRange(ii) {
        let {
          head: ui
        } = ii.selection.main;
        this.from = Math.max(0, ui - 1e4), this.to = Math.min(ii.doc.length, ui + 1e4)
      }
      reset(ii) {
        this.resetRange(ii), this.editContext.updateText(0, this.editContext.text.length, ii.doc.sliceString(this.from, this.to)), this.setSelection(ii)
      }
      revertPending(ii) {
        let ui = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(ui.from), this.toContextPos(ui.from + ui.insert.length), ii.doc.sliceString(ui.from, ui.to))
      }
      setSelection(ii) {
        let {
          main: ui
        } = ii.selection, Ui = this.toContextPos(Math.max(this.from, Math.min(this.to, ui.anchor))), ei = this.toContextPos(ui.head);
        this.editContext.selectionStart == Ui && this.editContext.selectionEnd == ei || this.editContext.updateSelection(Ui, ei)
      }
      rangeIsValid(ii) {
        let {
          head: ui
        } = ii.selection.main;
        return !(this.from > 0 && ui - this.from < 500 || this.to < ii.doc.length && this.to - ui < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ii = Math.min(ii, ui);
        let Ui = this.composing;
        return Ui && Ui.drifted ? Ui.editorBase + (ii - Ui.contextBase) : ii + this.from
      }
      toContextPos(ii) {
        let ui = this.composing;
        return ui && ui.drifted ? ui.contextBase + (ii - ui.editorBase) : ii - this.from
      }
      destroy() {
        for (let ii in this.handlers) this.editContext.removeEventListener(ii, this.handlers[ii])
      }
    }
    class rR {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get Kui() {
        return this.viewState.Kui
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
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var ui;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ii.parent && ii.parent.appendChild(this.dom);
        let {
          dispatch: Ui
        } = ii;
        this.dispatchTransactions = ii.dispatchTransactions || Ui && (ii => ii.forEach((ii => Ui(ii, this)))) || (ii => this.update(ii)), this.dispatch = this.dispatch.bind(this), this._root = ii.root || function(ii) {
          for (; ii;) {
            if (ii && (9 == ii.nodeType || 11 == ii.nodeType && ii.host)) return ii;
            ii = ii.assignedSlot || ii.parentNode
          }
          return null
        }(ii.parent) || document, this.viewState = new WR(this, ii.state || ei.n.create(ii)), ii.scrollTo && ii.scrollTo.is(Mu) && (this.viewState.scrollTarget = ii.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(pu).map((ii => new Cu(ii)));
        for (let ei of this.plugins) ei.update(this);
        this.observer = new TR(this), this.inputState = new ve(this), this.inputState.ensureHandlers(this.plugins), this.docView = new KU(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (ui = document.fonts) || void 0 === ui ? void 0 : ui.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        let Ri = 1 == ui.length && ui[0] instanceof ei.M ? ui : 1 == ui.length && Array.isArray(ui[0]) ? ui[0] : [this.state.update(...ui)];
        this.dispatchTransactions(Ri, this)
      }
      update(ii) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let ui, Ui = !1,
          Ri = !1,
          Wi = this.state;
        for (let ei of ii) {
          if (ei.startState != Wi) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Wi = ei.state
        }
        if (this.destroyed) return void(this.viewState.state = Wi);
        let mi = this.hasFocus,
          li = 0,
          Gi = null;
        ii.some((ii => ii.annotation(Ve))) ? (this.inputState.notifiedFocused = mi, li = 1) : mi != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = mi, Gi = He(Wi, mi), Gi || (li = 1));
        let Ii = this.observer.delayedAndroidKey,
          vi = null;
        if (Ii ? (this.observer.clearDelayedAndroidKey(), vi = this.observer.readChange(), (vi && !this.state.doc.eq(Wi.doc) || !this.state.selection.eq(Wi.selection)) && (vi = null)) : this.observer.clear(), Wi.facet(ei.n.phrases) != this.state.facet(ei.n.phrases)) return this.setState(Wi);
        ui = PU.create(this, Wi, ii), ui.flags |= li;
        let Si = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let ui of ii) {
            if (Si && (Si = Si.map(ui.changes)), ui.scrollIntoView) {
              let {
                main: ii
              } = ui.state.selection, {
                x: Ui,
                y: Ri
              } = this.state.facet(rR.cursorScrollMargin);
              Si = new Au(ii.empty ? ii : ei.k.cursor(ii.head, ii.head > ii.anchor ? -1 : 1), "nearest", "nearest", Ri, Ui)
            }
            for (let ii of ui.effects) ii.is(Mu) && (Si = ii.value.clip(this.state))
          }
          this.viewState.update(ui, Si), this.bidiCache = nR.update(this.bidiCache, ui.changes), ui.empty || (this.updatePlugins(ui), this.inputState.update(ui)), Ui = this.docView.update(ui), this.state.facet(vU) != this.styleModules && this.mountStyles(), Ri = this.updateAttrs(), this.showAnnouncements(ii), this.docView.updateSelection(Ui, ii.some((ii => ii.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (ui.startState.facet(DR) != ui.state.facet(DR) && (this.viewState.mustMeasureContent = !0), (Ui || Ri || Si || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Ui && this.docViewUpdate(), !ui.empty)
          for (let ei of this.state.facet(Nu)) try {
            ei(ui)
          } catch (Pi) {
            Ju(this.state, Pi, "update listener")
          }(Gi || vi) && Promise.resolve().then((() => {
            Gi && this.state == Gi.startState && this.dispatch(Gi), vi && !me(this, vi) && Ii.force && mu(this.contentDOM, Ii.key, Ii.keyCode)
          }))
      }
      setState(ii) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ii);
        this.updateState = 2;
        let ui = this.hasFocus;
        try {
          for (let ii of this.plugins) ii.destroy(this);
          this.viewState = new WR(this, ii), this.plugins = ii.facet(pu).map((ii => new Cu(ii))), this.pluginMap.clear();
          for (let ii of this.plugins) ii.update(this);
          this.docView.destroy(), this.docView = new KU(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        ui && this.focus(), this.requestMeasure()
      }
      updatePlugins(ii) {
        let ui = ii.startState.facet(pu),
          Ui = ii.state.facet(pu);
        if (ui != Ui) {
          let ei = [];
          for (let Ri of Ui) {
            let Ui = ui.indexOf(Ri);
            if (Ui < 0) ei.push(new Cu(Ri));
            else {
              let ui = this.plugins[Ui];
              ui.mustUpdate = ii, ei.push(ui)
            }
          }
          for (let ui of this.plugins) ui.mustUpdate != ii && ui.destroy(this);
          this.plugins = ei, this.pluginMap.clear()
        } else
          for (let ei of this.plugins) ei.mustUpdate = ii;
        for (let ei = 0; ei < this.plugins.length; ei++) this.plugins[ei].update(this);
        ui != Ui && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let ui of this.plugins) {
          let Ui = ui.value;
          if (Ui && Ui.docViewUpdate) try {
            Ui.docViewUpdate(this)
          } catch (ii) {
            Ju(this.state, ii, "doc view update listener")
          }
        }
      }
      measure() {
        let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ii && this.observer.forceFlush();
        let ui = null,
          Ui = this.viewState.scrollParent,
          ei = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Ri,
            scrollAnchorHeight: Wi
          } = this.viewState;
        Math.abs(ei - this.viewState.scrollOffset) > 1 && (Wi = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ii = 0;; ii++) {
            if (Wi < 0)
              if (lu(Ui || this.win)) Ri = -1, Wi = this.viewState.heightMap.height;
              else {
                let ii = this.viewState.scrollAnchorAt(ei);
                Ri = ii.from, Wi = ii.top
              } this.updateState = 1;
            let li = this.viewState.measure();
            if (!li && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ii > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Gi = [];
            4 & li || ([this.measureRequests, Gi] = [Gi, this.measureRequests]);
            let Ii = Gi.map((ii => {
                try {
                  return ii.read(this)
                } catch (ui) {
                  return Ju(this.state, ui), jR
                }
              })),
              vi = PU.create(this, this.state, []),
              Si = !1;
            vi.flags |= li, ui ? ui.flags |= li : ui = vi, this.updateState = 2, vi.empty || (this.updatePlugins(vi), this.inputState.update(vi), this.updateAttrs(), Si = this.docView.update(vi), Si && this.docViewUpdate());
            for (let ii = 0; ii < Gi.length; ii++)
              if (Ii[ii] != jR) try {
                let ui = Gi[ii];
                ui.write && ui.write(Ii[ii], this)
              } catch (mi) {
                Ju(this.state, mi)
              }
            if (Si && this.docView.updateSelection(!0), !vi.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Wi = -1;
                  continue
                } {
                  let ii = ((Ri < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Ri).top) - Wi) / this.scaleY;
                  if ((ii > 1 || ii < -1) && (Ui == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    ei += ii, Ui ? Ui.scrollTop += ii : this.win.scrollBy(0, ii), Wi = -1;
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
        if (ui && !ui.empty)
          for (let li of this.state.facet(Nu)) li(ui)
      }
      get themeClasses() {
        return XR + " " + (this.state.facet(ZR) ? zR : QR) + " " + this.state.facet(DR)
      }
      updateAttrs() {
        let ii = VR(this, iU, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          ui = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(wu) ? "true" : "false",
            class: "cm-content",
            style: `${Ti.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (ui["aria-readonly"] = "true"), VR(this, uU, ui);
        let Ui = this.observer.ignore((() => {
          let Ui = ki(this.contentDOM, this.contentAttrs, ui),
            ei = ki(this.dom, this.editorAttrs, ii);
          return Ui || ei
        }));
        return this.editorAttrs = ii, this.contentAttrs = ui, Ui
      }
      showAnnouncements(ii) {
        let ui = !0;
        for (let Ui of ii)
          for (let ii of Ui.effects)
            if (ii.is(rR.announce)) {
              ui && (this.announceDOM.textContent = ""), ui = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ii.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(vU);
        let ii = this.state.facet(rR.cspNonce);
        Ri.b.mount(this.root, this.styleModules.concat(sR).reverse(), ii ? {
          nonce: ii
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(ii) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), ii) {
          if (this.measureRequests.indexOf(ii) > -1) return;
          if (null != ii.key)
            for (let ui = 0; ui < this.measureRequests.length; ui++)
              if (this.measureRequests[ui].key === ii.key) return void(this.measureRequests[ui] = ii);
          this.measureRequests.push(ii)
        }
      }
      plugin(ii) {
        let ui = this.pluginMap.get(ii);
        return (void 0 === ui || ui && ui.plugin != ii) && this.pluginMap.set(ii, ui = this.plugins.find((ui => ui.plugin == ii)) || null), ui && ui.update(this).value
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
      elementAtHeight(ii) {
        return this.readMeasured(), this.viewState.elementAtHeight(ii)
      }
      lineBlockAtHeight(ii) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(ii)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(ii) {
        return this.viewState.lineBlockAt(ii)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(ii, ui, Ui) {
        return wU(this, ii, MU(this, ii, ui, Ui))
      }
      moveByGroup(ii, ui) {
        return wU(this, ii, MU(this, ii, ui, (ui => function(ii, ui, Ui) {
          let Ri = ii.state.charCategorizer(ui),
            Wi = Ri(Ui);
          return ii => {
            let ui = Ri(ii);
            return Wi == ei.h.Space && (Wi = ui), Wi == ui
          }
        }(this, ii.head, ui))))
      }
      visualLineSide(ii, ui) {
        let Ui = this.bidiSpans(ii),
          Ri = this.textDirectionAt(ii.from),
          Wi = Ui[ui ? Ui.length - 1 : 0];
        return ei.k.cursor(Wi.side(ui, Ri) + ii.from, Wi.forward(!ui, Ri) ? 1 : -1)
      }
      moveToLineBoundary(ii, ui) {
        return function(ii, ui, Ui, Ri) {
          let Wi = AU(ii, ui.head, ui.assoc || -1),
            mi = Ri && Wi.type == Vi.Text && (ii.lineWrapping || Wi.widgetLineBreaks) ? ii.coordsAtPos(ui.assoc < 0 && ui.head > Wi.from ? ui.head - 1 : ui.head) : null;
          if (mi) {
            let ui = ii.dom.getBoundingClientRect(),
              Ri = ii.textDirectionAt(Wi.from),
              li = ii.posAtCoords({
                x: Ui == (Ri == Su.LTR) ? ui.right - 1 : ui.left + 1,
                y: (mi.top + mi.bottom) / 2
              });
            if (null != li) return ei.k.cursor(li, Ui ? -1 : 1)
          }
          return ei.k.cursor(Ui ? Wi.to : Wi.from, Ui ? -1 : 1)
        }(this, ii, ui, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ii, ui, Ui) {
        return wU(this, ii, function(ii, ui, Ui, Ri) {
          let Wi = ui.head,
            mi = Ui ? 1 : -1;
          if (Wi == (Ui ? ii.state.doc.length : 0)) return ei.k.cursor(Wi, ui.assoc);
          let li, Gi = ui.goalColumn,
            Ii = ii.contentDOM.getBoundingClientRect(),
            vi = ii.coordsAtPos(Wi, ui.assoc || ((ui.empty ? Ui : ui.head == ui.from) ? 1 : -1)),
            Si = ii.documentTop;
          if (vi) null == Gi && (Gi = vi.left - Ii.left), li = mi < 0 ? vi.top : vi.bottom;
          else {
            let ui = ii.viewState.lineBlockAt(Wi);
            null == Gi && (Gi = Math.min(Ii.right - Ii.left, ii.defaultCharacterWidth * (Wi - ui.from))), li = (mi < 0 ? ui.top : ui.bottom) + Si
          }
          let Pi = Ii.left + Gi,
            Di = ii.viewState.heightOracle.textHeight >> 1,
            Zi = null !== Ri && void 0 !== Ri ? Ri : Di;
          for (let Xi = 0;; Xi += Di) {
            let ui = li + (Zi + Xi) * mi,
              Ri = pU(ii, {
                x: Pi,
                y: ui
              }, !1, mi);
            if (Ui ? ui > Ii.bottom : ui < Ii.top) return ei.k.cursor(Ri.pos, Ri.assoc);
            let Wi = ii.coordsAtPos(Ri.pos, Ri.assoc),
              vi = Wi ? (Wi.top + Wi.bottom) / 2 : 0;
            if (!Wi || (Ui ? vi > li : vi < li)) return ei.k.cursor(Ri.pos, Ri.assoc, void 0, Gi)
          }
        }(this, ii, ui, Ui))
      }
      domAtPos(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ii, ui)
      }
      posAtDOM(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ii, ui)
      }
      posAtCoords(ii) {
        let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Ui = pU(this, ii, ui);
        return Ui && Ui.pos
      }
      posAndSideAtCoords(ii) {
        let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), pU(this, ii, ui)
      }
      coordsAtPos(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Ui = this.docView.coordsAt(ii, ui);
        if (!Ui || Ui.left == Ui.right) return Ui;
        let ei = this.state.doc.lineAt(ii),
          Ri = this.bidiSpans(ei);
        return Bi(Ui, Ri[Ou.find(Ri, ii - ei.from, -1, ui)].dir == Su.LTR == ui > 0)
      }
      coordsForChar(ii) {
        return this.readMeasured(), this.docView.coordsForChar(ii)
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
      textDirectionAt(ii) {
        return !this.state.facet(Fu) || ii < this.viewport.from || ii > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ii))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ii) {
        if (ii.length > kR) return ru(ii.length);
        let ui, Ui = this.textDirectionAt(ii.from);
        for (let Ri of this.bidiCache)
          if (Ri.from == ii.from && Ri.dir == Ui && (Ri.fresh || tu(Ri.isolates, ui = lU(this, ii)))) return Ri.order;
        ui || (ui = lU(this, ii));
        let ei = gu(ii.text, Ui, ui);
        return this.bidiCache.push(new nR(ii.from, ii.to, Ui, ui, !0, ei)), ei
      }
      get hasFocus() {
        var ii;
        return (this.dom.ownerDocument.hasFocus() || Ti.safari && (null === (ii = this.inputState) || void 0 === ii ? void 0 : ii.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Ru(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(ii) {
        this._root != ii && (this._root = ii, this.observer.setWindow((9 == ii.nodeType ? ii : ii.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let ii of this.plugins) ii.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Ui, Ri, Wi, mi;
        return Mu.of(new Au("number" == typeof ii ? ei.k.cursor(ii) : ii, null !== (Ui = ui.y) && void 0 !== Ui ? Ui : "nearest", null !== (Ri = ui.x) && void 0 !== Ri ? Ri : "nearest", null !== (Wi = ui.yMargin) && void 0 !== Wi ? Wi : 5, null !== (mi = ui.xMargin) && void 0 !== mi ? mi : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ii,
          scrollLeft: ui
        } = this.scrollDOM, Ui = this.viewState.scrollAnchorAt(ii);
        return Mu.of(new Au(ei.k.cursor(Ui.from), "start", "start", Ui.top - ii, ui, !0))
      }
      setTabFocusMode(ii) {
        null == ii ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ii ? this.inputState.tabFocusMode = ii ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ii)
      }
      static domEventHandlers(ii) {
        return Lu.define((() => ({})), {
          eventHandlers: ii
        })
      }
      static domEventObservers(ii) {
        return Lu.define((() => ({})), {
          eventObservers: ii
        })
      }
      static theme(ii, ui) {
        let Ui = Ri.b.newName(),
          ei = [DR.of(Ui), vU.of(dR(`.${Ui}`, ii))];
        return ui && ui.dark && ei.push(ZR.of(!0)), ei
      }
      static baseTheme(ii) {
        return ei.s.lowest(vU.of(dR("." + XR, ii, YR)))
      }
      static findFromDOM(ii) {
        var ui;
        let Ui = ii.querySelector(".cm-content"),
          ei = Ui && ZU.get(Ui) || ZU.get(ii);
        return (null === (ui = null === ei || void 0 === ei ? void 0 : ei.root) || void 0 === ui ? void 0 : ui.view) || null
      }
    }
    rR.styleModule = vU, rR.inputHandler = yu, rR.clipboardInputFilter = cu, rR.clipboardOutputFilter = ou, rR.scrollHandler = au, rR.focusChangeEffect = Ku, rR.perLineTextDirection = Fu, rR.exceptionSink = fu, rR.updateListener = Nu, rR.editable = wu, rR.mouseSelectionStyle = Eu, rR.dragMovesSelection = Hu, rR.clickAddsSelectionRange = Vu, rR.lu = UU, rR.blockWrappers = eU, rR.outerDecorations = RU, rR.atomicRanges = WU, rR.bidiIsolatedRanges = mU, rR.cursorScrollMargin = ei.q.define({
      combine: ii => {
        let ui = 5,
          Ui = 5;
        for (let ei of ii) "number" == typeof ei ? ui = Ui = ei : ({
          x: ui,
          y: Ui
        } = ei);
        return {
          x: ui,
          y: Ui
        }
      }
    }), rR.scrollMargins = GU, rR.darkTheme = ZR, rR.cspNonce = ei.q.define({
      combine: ii => ii.length ? ii[0] : ""
    }), rR.contentAttributes = uU, rR.editorAttributes = iU, rR.lineWrapping = rR.contentAttributes.of({
      class: "cm-lineWrapping"
    }), rR.announce = ei.D.define();
    const kR = 4096,
      jR = {};
    class nR {
      constructor(ii, ui, Ui, ei, Ri, Wi) {
        this.from = ii, this.to = ui, this.dir = Ui, this.isolates = ei, this.fresh = Ri, this.order = Wi
      }
      static update(ii, ui) {
        if (ui.empty && !ii.some((ii => ii.fresh))) return ii;
        let Ui = [],
          ei = ii.length ? ii[ii.length - 1].dir : Su.LTR;
        for (let Ri = Math.max(0, ii.length - 10); Ri < ii.length; Ri++) {
          let Wi = ii[Ri];
          Wi.dir != ei || ui.touchesRange(Wi.from, Wi.to) || Ui.push(new nR(ui.mapPos(Wi.from, 1), ui.mapPos(Wi.to, -1), Wi.dir, Wi.isolates, !1, Wi.order))
        }
        return Ui
      }
    }

    function VR(ii, ui, Ui) {
      for (let ei = ii.state.facet(ui), Ri = ei.length - 1; Ri >= 0; Ri--) {
        let ui = ei[Ri],
          Wi = "function" == typeof ui ? ui(ii) : ui;
        Wi && qi(Wi, Ui)
      }
      return Ui
    }
    const HR = Ti.mac ? "mac" : Ti.windows ? "win" : Ti.linux ? "linux" : "key";

    function ER(ii, ui, Ui) {
      return ui.altKey && (ii = "Alt-" + ii), ui.ctrlKey && (ii = "Ctrl-" + ii), ui.metaKey && (ii = "Meta-" + ii), !1 !== Ui && ui.shiftKey && (ii = "Shift-" + ii), ii
    }
    const fR = ei.s.default(rR.domEventHandlers({
        keydown: (ii, ui) => aR(KR(ui.state), ii, ui, "editor")
      })),
      NR = ei.q.define({
        enables: fR
      }),
      yR = new WeakMap;

    function KR(ii) {
      let ui = ii.facet(NR),
        Ui = yR.get(ui);
      return Ui || yR.set(ui, Ui = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HR,
          Ui = Object.create(null),
          ei = Object.create(null),
          Ri = (ii, ui) => {
            let Ui = ei[ii];
            if (null == Ui) ei[ii] = ui;
            else if (Ui != ui) throw new Error("Key binding " + ii + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Wi = (ii, ei, Wi, mi, li) => {
            var Gi, Ii;
            let vi = Ui[ii] || (Ui[ii] = Object.create(null)),
              Si = ei.split(/ (?!$)/).map((ii => function(ii, ui) {
                const Ui = ii.split(/-(?!$)/);
                let ei, Ri, Wi, mi, li = Ui[Ui.length - 1];
                "Space" == li && (li = " ");
                for (let Gi = 0; Gi < Ui.length - 1; ++Gi) {
                  const ii = Ui[Gi];
                  if (/^(cmd|meta|m)$/i.test(ii)) mi = !0;
                  else if (/^a(lt)?$/i.test(ii)) ei = !0;
                  else if (/^(c|ctrl|control)$/i.test(ii)) Ri = !0;
                  else if (/^s(hift)?$/i.test(ii)) Wi = !0;
                  else {
                    if (!/^mod$/i.test(ii)) throw new Error("Unrecognized modifier name: " + ii);
                    "mac" == ui ? mi = !0 : Ri = !0
                  }
                }
                return ei && (li = "Alt-" + li), Ri && (li = "Ctrl-" + li), mi && (li = "Meta-" + li), Wi && (li = "Shift-" + li), li
              }(ii, ui)));
            for (let ui = 1; ui < Si.length; ui++) {
              let Ui = Si.slice(0, ui).join(" ");
              Ri(Ui, !0), vi[Ui] || (vi[Ui] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [ui => {
                  let ei = oR = {
                    view: ui,
                    prefix: Ui,
                    scope: ii
                  };
                  return setTimeout((() => {
                    oR == ei && (oR = null)
                  }), FR), !0
                }]
              })
            }
            let Pi = Si.join(" ");
            Ri(Pi, !1);
            let Di = vi[Pi] || (vi[Pi] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Ii = null === (Gi = vi._any) || void 0 === Gi ? void 0 : Gi.run) || void 0 === Ii ? void 0 : Ii.slice()) || []
            });
            Wi && Di.run.push(Wi), mi && (Di.preventDefault = !0), li && (Di.stopPropagation = !0)
          };
        for (let mi of ii) {
          let ii = mi.scope ? mi.scope.split(" ") : ["editor"];
          if (mi.any)
            for (let ui of ii) {
              let ii = Ui[ui] || (Ui[ui] = Object.create(null));
              ii._any || (ii._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: ei
              } = mi;
              for (let ui in ii) ii[ui].run.push((ii => ei(ii, xR)))
            }
          let ei = mi[ui] || mi.key;
          if (ei)
            for (let ui of ii) Wi(ui, ei, mi.run, mi.preventDefault, mi.stopPropagation), mi.shift && Wi(ui, "Shift-" + ei, mi.shift, mi.preventDefault, mi.stopPropagation)
        }
        return Ui
      }(ui.reduce(((ii, ui) => ii.concat(ui)), []))), Ui
    }

    function cR(ii, ui, Ui) {
      return aR(KR(ii.state), ui, ii, Ui)
    }
    let oR = null;
    const FR = 4e3;
    let xR = null;

    function aR(ii, ui, Ui, Ri) {
      xR = ui;
      let Ii = function(ii) {
          var ui = !(li && ii.metaKey && ii.shiftKey && !ii.ctrlKey && !ii.altKey || Gi && ii.shiftKey && ii.key && 1 == ii.key.length || "Unidentified" == ii.key) && ii.key || (ii.shiftKey ? mi : Wi)[ii.keyCode] || ii.key || "Unidentified";
          return "Esc" == ui && (ui = "Escape"), "Del" == ui && (ui = "Delete"), "Left" == ui && (ui = "ArrowLeft"), "Up" == ui && (ui = "ArrowUp"), "Right" == ui && (ui = "ArrowRight"), "Down" == ui && (ui = "ArrowDown"), ui
        }(ui),
        vi = (0, ei.P)(Ii, 0),
        Si = (0, ei.T)(vi) == Ii.length && " " != Ii,
        Pi = "",
        Di = !1,
        Zi = !1,
        Xi = !1;
      oR && oR.view == Ui && oR.scope == Ri && (Pi = oR.prefix + " ", Xe.indexOf(ui.keyCode) < 0 && (Zi = !0, oR = null));
      let Qi, zi, Yi = new Set,
        di = ii => {
          if (ii) {
            for (let ui of ii.run)
              if (!Yi.has(ui) && (Yi.add(ui), ui(Ui))) return ii.stopPropagation && (Xi = !0), !0;
            ii.preventDefault && (ii.stopPropagation && (Xi = !0), Zi = !0)
          }
          return !1
        },
        si = ii[Ri];
      return si && (di(si[Pi + ER(Ii, ui, !Si)]) ? Di = !0 : !Si || !(ui.altKey || ui.metaKey || ui.ctrlKey) || Ti.windows && ui.ctrlKey && ui.altKey || Ti.mac && ui.altKey && !ui.ctrlKey && !ui.metaKey || !(Qi = Wi[ui.keyCode]) || Qi == Ii ? Si && ui.shiftKey && di(si[Pi + ER(Ii, ui, !0)]) && (Di = !0) : (di(si[Pi + ER(Qi, ui, !0)]) || ui.shiftKey && (zi = mi[ui.keyCode]) != Ii && zi != Qi && di(si[Pi + ER(zi, ui, !1)])) && (Di = !0), !Di && di(si._any) && (Di = !0)), Zi && (Di = !0), Di && Xi && ui.stopPropagation(), xR = null, Di
    }
    class AR {
      constructor(ii, ui, Ui, ei, Ri) {
        this.className = ii, this.left = ui, this.top = Ui, this.width = ei, this.height = Ri
      }
      draw() {
        let ii = document.createElement("div");
        return ii.className = this.className, this.adjust(ii), ii
      }
      update(ii, ui) {
        return ui.className == this.className && (this.adjust(ii), !0)
      }
      adjust(ii) {
        ii.style.left = this.left + "px", ii.style.top = this.top + "px", null != this.width && (ii.style.width = this.width + "px"), ii.style.height = this.height + "px"
      }
      eq(ii) {
        return this.left == ii.left && this.top == ii.top && this.width == ii.width && this.height == ii.height && this.className == ii.className
      }
      static forRange(ii, ui, Ui) {
        if (Ui.empty) {
          let ei = ii.coordsAtPos(Ui.head, Ui.assoc || 1);
          if (!ei) return [];
          let Ri = MR(ii);
          return [new AR(ui, ei.left - Ri.left, ei.top - Ri.top, null, ei.bottom - ei.top)]
        }
        return function(ii, ui, Ui) {
          if (Ui.to <= ii.viewport.from || Ui.from >= ii.viewport.to) return [];
          let ei = Math.max(Ui.from, ii.viewport.from),
            Ri = Math.min(Ui.to, ii.viewport.to),
            Wi = ii.textDirection == Su.LTR,
            mi = ii.contentDOM,
            li = mi.getBoundingClientRect(),
            Gi = MR(ii),
            Ii = mi.querySelector(".cm-line"),
            vi = Ii && window.getComputedStyle(Ii),
            Si = li.left + (vi ? parseInt(vi.paddingLeft) + Math.min(0, parseInt(vi.textIndent)) : 0),
            Pi = li.right - (vi ? parseInt(vi.paddingRight) : 0),
            Di = AU(ii, ei, 1),
            Zi = AU(ii, Ri, -1),
            Xi = Di.type == Vi.Text ? Di : null,
            Qi = Zi.type == Vi.Text ? Zi : null;
          Xi && (ii.lineWrapping || Di.widgetLineBreaks) && (Xi = bR(ii, ei, 1, Xi));
          Qi && (ii.lineWrapping || Zi.widgetLineBreaks) && (Qi = bR(ii, Ri, -1, Qi));
          if (Xi && Qi && Xi.from == Qi.from && Xi.to == Qi.to) return Yi(di(Ui.from, Ui.to, Xi));
          {
            let ui = Xi ? di(Ui.from, null, Xi) : si(Di, !1),
              ei = Qi ? di(null, Ui.to, Qi) : si(Zi, !0),
              Ri = [];
            return (Xi || Di).to < (Qi || Zi).from - (Xi && Qi ? 1 : 0) || Di.widgetLineBreaks > 1 && ui.bottom + ii.defaultLineHeight / 2 < ei.top ? Ri.push(zi(Si, ui.bottom, Pi, ei.top)) : ui.bottom < ei.top && ii.elementAtHeight((ui.bottom + ei.top) / 2).type == Vi.Text && (ui.bottom = ei.top = (ui.bottom + ei.top) / 2), Yi(ui).concat(Ri).concat(Yi(ei))
          }

          function zi(ii, Ui, ei, Ri) {
            return new AR(ui, ii - Gi.left, Ui - Gi.top, Math.max(0, ei - ii), Ri - Ui)
          }

          function Yi(ii) {
            let {
              top: ui,
              bottom: Ui,
              horizontal: ei
            } = ii, Ri = [];
            for (let Wi = 0; Wi < ei.length; Wi += 2) Ri.push(zi(ei[Wi], ui, ei[Wi + 1], Ui));
            return Ri
          }

          function di(ui, Ui, ei) {
            let Ri = 1e9,
              mi = -1e9,
              li = [];

            function Gi(ui, Ui, Gi, Ii, vi) {
              let Di = ii.coordsAtPos(ui, ui == ei.to ? -2 : 2),
                Zi = ii.coordsAtPos(Gi, Gi == ei.from ? 2 : -2);
              Di && Zi && (Ri = Math.min(Di.top, Zi.top, Ri), mi = Math.max(Di.bottom, Zi.bottom, mi), vi == Su.LTR ? li.push(Wi && Ui ? Si : Di.left, Wi && Ii ? Pi : Zi.right) : li.push(!Wi && Ii ? Si : Zi.left, !Wi && Ui ? Pi : Di.right))
            }
            let Ii = null !== ui && void 0 !== ui ? ui : ei.from,
              vi = null !== Ui && void 0 !== Ui ? Ui : ei.to;
            for (let Wi of ii.Kui)
              if (Wi.to > Ii && Wi.from < vi)
                for (let ei = Math.max(Wi.from, Ii), Ri = Math.min(Wi.to, vi);;) {
                  let Wi = ii.state.doc.lineAt(ei);
                  for (let mi of ii.bidiSpans(Wi)) {
                    let ii = mi.from + Wi.from,
                      li = mi.to + Wi.from;
                    if (ii >= Ri) break;
                    li > ei && Gi(Math.max(ii, ei), null == ui && ii <= Ii, Math.min(li, Ri), null == Ui && li >= vi, mi.dir)
                  }
                  if (ei = Wi.to + 1, ei >= Ri) break
                }
            return 0 == li.length && Gi(Ii, null == ui, vi, null == Ui, ii.textDirection), {
              top: Ri,
              bottom: mi,
              horizontal: li
            }
          }

          function si(ii, ui) {
            let Ui = li.top + (ui ? ii.top : ii.bottom);
            return {
              top: Ui,
              bottom: Ui,
              horizontal: []
            }
          }
        }(ii, ui, Ui)
      }
    }

    function MR(ii) {
      let ui = ii.scrollDOM.getBoundingClientRect();
      return {
        left: (ii.textDirection == Su.LTR ? ui.left : ui.right - ii.scrollDOM.clientWidth * ii.scaleX) - ii.scrollDOM.scrollLeft * ii.scaleX,
        top: ui.top - ii.scrollDOM.scrollTop * ii.scaleY
      }
    }

    function bR(ii, ui, Ui, ei) {
      let Ri = ii.coordsAtPos(ui, 2 * Ui);
      if (!Ri) return ei;
      let Wi = ii.dom.getBoundingClientRect(),
        mi = (Ri.top + Ri.bottom) / 2,
        li = ii.posAtCoords({
          x: Wi.left + 1,
          y: mi
        }),
        Gi = ii.posAtCoords({
          x: Wi.right - 1,
          y: mi
        });
      return null == li || null == Gi ? ei : {
        from: Math.max(ei.from, Math.min(li, Gi)),
        to: Math.min(ei.to, Math.max(li, Gi))
      }
    }
    class JR {
      constructor(ii, ui) {
        this.view = ii, this.layer = ui, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ii.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), ui.above && this.dom.classList.add("cm-layer-above"), ui.class && this.dom.classList.add(ui.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ii.state), ii.requestMeasure(this.measureReq), ui.mount && ui.mount(this.dom, ii)
      }
      update(ii) {
        ii.startState.facet(wR) != ii.state.facet(wR) && this.setOrder(ii.state), (this.layer.update(ii, this.dom) || ii.geometryChanged) && (this.scale(), ii.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ii) {
        !1 !== this.layer.updateOnDocViewUpdate && ii.requestMeasure(this.measureReq)
      }
      setOrder(ii) {
        let ui = 0,
          Ui = ii.facet(wR);
        for (; ui < Ui.length && Ui[ui] != this.layer;) ui++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - ui)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ii,
          scaleY: ui
        } = this.view;
        ii == this.scaleX && ui == this.scaleY || (this.scaleX = ii, this.scaleY = ui, this.dom.style.transform = `scale(${1/ii}, ${1/ui})`)
      }
      draw(ii) {
        if (ii.length != this.drawn.length || ii.some(((ii, ui) => {
            return Ui = ii, ei = this.drawn[ui], !(Ui.constructor == ei.constructor && Ui.eq(ei));
            var Ui, ei
          }))) {
          let ui = this.dom.firstChild,
            Ui = 0;
          for (let ei of ii) ei.update && ui && ei.constructor && this.drawn[Ui].constructor && ei.update(ui, this.drawn[Ui]) ? (ui = ui.nextSibling, Ui++) : this.dom.insertBefore(ei.draw(), ui);
          for (; ui;) {
            let ii = ui.nextSibling;
            ui.remove(), ui = ii
          }
          this.drawn = ii, Ti.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const wR = ei.q.define();

    function BR(ii) {
      return [Lu.define((ui => new JR(ui, ii))), wR.of(ii)]
    }
    const pR = ei.q.define({
      combine: ii => (0, ei.X)(ii, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ii, ui) => Math.min(ii, ui),
        drawRangeCursor: (ii, ui) => ii || ui
      })
    });

    function LR() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [pR.of(ii), iW, UW, eW, xu.of(!0)]
    }

    function CR(ii) {
      return ii.startState.facet(pR) != ii.state.facet(pR)
    }
    const iW = BR({
      above: !0,
      markers(ii) {
        let {
          state: ui
        } = ii, Ui = ui.facet(pR), Ri = [];
        for (let Wi of ui.selection.IP) {
          let mi = Wi == ui.selection.main;
          if (Wi.empty || Ui.drawRangeCursor && !(mi && Ti.ios && Ui.iosSelectionHandles)) {
            let ui = mi ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Ui = Wi.empty ? Wi : ei.k.cursor(Wi.head, Wi.assoc);
            for (let ei of AR.forRange(ii, ui, Ui)) Ri.push(ei)
          }
        }
        return Ri
      },
      update(ii, ui) {
        ii.transactions.some((ii => ii.selection)) && (ui.style.animationName = "cm-blink" == ui.style.animationName ? "cm-blink2" : "cm-blink");
        let Ui = CR(ii);
        return Ui && uW(ii.state, ui), ii.docChanged || ii.selectionSet || Ui
      },
      mount(ii, ui) {
        uW(ui.state, ii)
      },
      class: "cm-cursorLayer"
    });

    function uW(ii, ui) {
      ui.style.animationDuration = ii.facet(pR).cursorBlinkRate + "ms"
    }
    const UW = BR({
        above: !1,
        markers(ii) {
          let ui = [],
            {
              main: Ui,
              IP: Ri
            } = ii.state.selection;
          for (let ei of Ri)
            if (!ei.empty)
              for (let Ui of AR.forRange(ii, "cm-selectionBackground", ei)) ui.push(Ui);
          if (Ti.ios && !Ui.empty && ii.state.facet(pR).iosSelectionHandles) {
            for (let Ri of AR.forRange(ii, "cm-selectionHandle cm-selectionHandle-start", ei.k.cursor(Ui.from, 1))) ui.push(Ri);
            for (let Ri of AR.forRange(ii, "cm-selectionHandle cm-selectionHandle-end", ei.k.cursor(Ui.to, 1))) ui.push(Ri)
          }
          return ui
        },
        update: (ii, ui) => ii.docChanged || ii.selectionSet || ii.viewportChanged || CR(ii),
        class: "cm-selectionLayer"
      }),
      eW = ei.s.highest(rR.theme({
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
      RW = ei.D.define({
        map: (ii, ui) => null == ii ? null : ui.mapPos(ii)
      }),
      WW = ei.G.define({
        create: () => null,
        update: (ii, ui) => (null != ii && (ii = ui.changes.mapPos(ii)), ui.effects.reduce(((ii, ui) => ui.is(RW) ? ui.value : ii), ii))
      }),
      mW = Lu.fromClass(class {
        constructor(ii) {
          this.view = ii, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ii) {
          var ui;
          let Ui = ii.state.field(WW);
          null == Ui ? null != this.cursor && (null === (ui = this.cursor) || void 0 === ui || ui.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ii.startState.field(WW) != Ui || ii.docChanged || ii.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ii
          } = this, ui = ii.state.field(WW), Ui = null != ui && ii.coordsAtPos(ui);
          if (!Ui) return null;
          let ei = ii.scrollDOM.getBoundingClientRect();
          return {
            left: Ui.left - ei.left + ii.scrollDOM.scrollLeft * ii.scaleX,
            top: Ui.top - ei.top + ii.scrollDOM.scrollTop * ii.scaleY,
            height: Ui.bottom - Ui.top
          }
        }
        drawCursor(ii) {
          if (this.cursor) {
            let {
              scaleX: ui,
              scaleY: Ui
            } = this.view;
            ii ? (this.cursor.style.left = ii.left / ui + "px", this.cursor.style.top = ii.top / Ui + "px", this.cursor.style.height = ii.height / Ui + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ii) {
          this.view.state.field(WW) != ii && this.view.dispatch({
            effects: RW.of(ii)
          })
        }
      }, {
        eventObservers: {
          dragover(ii) {
            this.setDropPos(this.view.posAtCoords({
              x: ii.clientX,
              y: ii.clientY
            }))
          },
          dragleave(ii) {
            ii.target != this.view.contentDOM && this.view.contentDOM.contains(ii.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function lW() {
      return [WW, mW]
    }

    function GW(ii, ui, Ui, ei, Ri) {
      ui.lastIndex = 0;
      for (let Wi, mi = ii.iterRange(Ui, ei), li = Ui; !mi.next().done; li += mi.value.length)
        if (!mi.lineBreak)
          for (; Wi = ui.exec(mi.value);) Ri(li + Wi.index, Wi)
    }
    class IW {
      constructor(ii) {
        const {
          regexp: ui,
          decoration: Ui,
          decorate: ei,
          boundary: Ri,
          maxLength: Wi = 1e3
        } = ii;
        if (!ui.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = ui, ei) this.addMatch = (ii, ui, Ui, Ri) => ei(Ri, Ui, Ui + ii[0].length, ii, ui);
        else if ("function" == typeof Ui) this.addMatch = (ii, ui, ei, Ri) => {
          let Wi = Ui(ii, ui, ei);
          Wi && Ri(ei, ei + ii[0].length, Wi)
        };
        else {
          if (!Ui) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ii, ui, ei, Ri) => Ri(ei, ei + ii[0].length, Ui)
        }
        this.boundary = Ri, this.maxLength = Wi
      }
      createDeco(ii) {
        let ui = new ei.w,
          Ui = ui.add.bind(ui);
        for (let {
            from: ei,
            to: Ri
          }
          of
          function(ii, ui) {
            let Ui = ii.Kui;
            if (1 == Ui.length && Ui[0].from == ii.viewport.from && Ui[0].to == ii.viewport.to) return Ui;
            let ei = [];
            for (let {
                from: Ri,
                to: Wi
              }
              of Ui) Ri = Math.max(ii.state.doc.lineAt(Ri).from, Ri - ui), Wi = Math.min(ii.state.doc.lineAt(Wi).to, Wi + ui), ei.length && ei[ei.length - 1].to >= Ri ? ei[ei.length - 1].to = Wi : ei.push({
              from: Ri,
              to: Wi
            });
            return ei
          }(ii, this.maxLength)) GW(ii.state.doc, this.regexp, ei, Ri, ((ui, ei) => this.addMatch(ei, ii, ui, Ui)));
        return ui.finish()
      }
      updateDeco(ii, ui) {
        let Ui = 1e9,
          ei = -1;
        return ii.docChanged && ii.changes.iterChanges(((ui, Ri, Wi, mi) => {
          mi >= ii.view.viewport.from && Wi <= ii.view.viewport.to && (Ui = Math.min(Wi, Ui), ei = Math.max(mi, ei))
        })), ii.viewportMoved || ei - Ui > 1e3 ? this.createDeco(ii.view) : ei > -1 ? this.updateRange(ii.view, ui.map(ii.changes), Ui, ei) : ui
      }
      updateRange(ii, ui, Ui, ei) {
        for (let Ri of ii.Kui) {
          let Wi = Math.max(Ri.from, Ui),
            mi = Math.min(Ri.to, ei);
          if (mi >= Wi) {
            let Ui = ii.state.doc.lineAt(Wi),
              ei = Ui.to < mi ? ii.state.doc.lineAt(mi) : Ui,
              li = Math.max(Ri.from, Ui.from),
              Gi = Math.min(Ri.to, ei.to);
            if (this.boundary) {
              for (; Wi > Ui.from; Wi--)
                if (this.boundary.test(Ui.text[Wi - 1 - Ui.from])) {
                  li = Wi;
                  break
                } for (; mi < ei.to; mi++)
                if (this.boundary.test(ei.text[mi - ei.from])) {
                  Gi = mi;
                  break
                }
            }
            let Ii, vi = [],
              Si = (ii, ui, Ui) => vi.push(Ui.range(ii, ui));
            if (Ui == ei)
              for (this.regexp.lastIndex = li - Ui.from;
                (Ii = this.regexp.exec(Ui.text)) && Ii.index < Gi - Ui.from;) this.addMatch(Ii, ii, Ii.index + Ui.from, Si);
            else GW(ii.state.doc, this.regexp, li, Gi, ((ui, Ui) => this.addMatch(Ui, ii, ui, Si)));
            ui = ui.update({
              filterFrom: li,
              filterTo: Gi,
              filter: (ii, ui) => ii < li || ui > Gi,
              add: vi
            })
          }
        }
        return ui
      }
    }
    const vW = null != /x/.unicode ? "gu" : "g",
      SW = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", vW),
      PW = {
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
    let DW = null;
    const ZW = ei.q.define({
      combine(ii) {
        let ui = (0, ei.X)(ii, {
          render: null,
          specialChars: SW,
          addSpecialChars: null
        });
        return (ui.replaceTabs = ! function() {
          var ii;
          if (null == DW && "undefined" != typeof document && document.body) {
            let ui = document.body.style;
            DW = null != (null !== (ii = ui.tabSize) && void 0 !== ii ? ii : ui.MozTabSize)
          }
          return DW || !1
        }()) && (ui.specialChars = new RegExp("\t|" + ui.specialChars.source, vW)), ui.addSpecialChars && (ui.specialChars = new RegExp(ui.specialChars.source + "|" + ui.addSpecialChars.source, vW)), ui
      }
    });

    function XW() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ZW.of(ii), QW || (QW = Lu.fromClass(class {
        constructor(ii) {
          this.view = ii, this.lu = Hi.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ii.state.facet(ZW)), this.lu = this.decorator.createDeco(ii)
        }
        makeDecorator(ii) {
          return new IW({
            regexp: ii.specialChars,
            decoration: (ui, Ui, Ri) => {
              let {
                doc: Wi
              } = Ui.state, mi = (0, ei.P)(ui[0], 0);
              if (9 == mi) {
                let ii = Wi.lineAt(Ri),
                  ui = Ui.state.tabSize,
                  mi = (0, ei._)(ii.text, ui, Ri - ii.from);
                return Hi.replace({
                  widget: new YW((ui - mi % ui) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[mi] || (this.decorationCache[mi] = Hi.replace({
                widget: new zW(ii, mi)
              }))
            },
            boundary: ii.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ii) {
          let ui = ii.state.facet(ZW);
          ii.startState.facet(ZW) != ui ? (this.decorator = this.makeDecorator(ui), this.lu = this.decorator.createDeco(ii.view)) : this.lu = this.decorator.updateDeco(ii, this.lu)
        }
      }, {
        lu: ii => ii.lu
      }))]
    }
    let QW = null;
    class zW extends ni {
      constructor(ii, ui) {
        super(), this.options = ii, this.code = ui
      }
      eq(ii) {
        return ii.code == this.code
      }
      toDOM(ii) {
        let ui = function(ii) {
            return ii >= 32 ? "\u2022" : 10 == ii ? "\u2424" : String.fromCharCode(9216 + ii)
          }(this.code),
          Ui = ii.state.phrase("Control character") + " " + (PW[this.code] || "0x" + this.code.toString(16)),
          ei = this.options.render && this.options.render(this.code, Ui, ui);
        if (ei) return ei;
        let Ri = document.createElement("span");
        return Ri.textContent = ui, Ri.title = Ui, Ri.setAttribute("aria-label", Ui), Ri.className = "cm-specialChar", Ri
      }
      ignoreEvent() {
        return !1
      }
    }
    class YW extends ni {
      constructor(ii) {
        super(), this.width = ii
      }
      eq(ii) {
        return ii.width == this.width
      }
      toDOM() {
        let ii = document.createElement("span");
        return ii.textContent = "\t", ii.className = "cm-tab", ii.style.width = this.width + "px", ii
      }
      ignoreEvent() {
        return !1
      }
    }

    function dW() {
      return OW
    }
    const sW = Hi.line({
        class: "cm-activeLine"
      }),
      OW = Lu.fromClass(class {
        constructor(ii) {
          this.lu = this.getDeco(ii)
        }
        update(ii) {
          (ii.docChanged || ii.selectionSet) && (this.lu = this.getDeco(ii.view))
        }
        getDeco(ii) {
          let ui = -1,
            Ui = [];
          for (let ei of ii.state.selection.IP) {
            let Ri = ii.lineBlockAt(ei.head);
            Ri.from > ui && (Ui.push(sW.range(Ri.from)), ui = Ri.from)
          }
          return Hi.set(Ui)
        }
      }, {
        lu: ii => ii.lu
      });
    class tW extends ni {
      constructor(ii) {
        super(), this.content = ii
      }
      toDOM(ii) {
        let ui = document.createElement("span");
        return ui.className = "cm-placeholder", ui.style.pointerEvents = "none", ui.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ii) : this.content.cloneNode(!0)), ui.setAttribute("aria-hidden", "true"), ui
      }
      coordsAt(ii) {
        let ui = ii.firstChild ? ai(ii.firstChild) : [];
        if (!ui.length) return null;
        let Ui = window.getComputedStyle(ii.parentNode),
          ei = Bi(ui[0], "rtl" != Ui.direction),
          Ri = parseInt(Ui.lineHeight);
        return ei.bottom - ei.top > 1.5 * Ri ? {
          left: ei.left,
          right: ei.right,
          top: ei.top,
          bottom: ei.top + Ri
        } : ei
      }
      ignoreEvent() {
        return !1
      }
    }

    function TW(ii) {
      let ui = Lu.fromClass(class {
        constructor(ui) {
          this.view = ui, this.placeholder = ii ? Hi.set([Hi.widget({
            widget: new tW(ii),
            side: 1
          }).range(0)]) : Hi.none
        }
        get lu() {
          return this.view.state.doc.length ? Hi.none : this.placeholder
        }
      }, {
        lu: ii => ii.lu
      });
      return "string" == typeof ii ? [ui, rR.contentAttributes.of({
        "aria-placeholder": ii
      })] : ui
    }
    const qW = 2e3;

    function hW(ii, ui) {
      let Ui = ii.posAtCoords({
          x: ui.clientX,
          y: ui.clientY
        }, !1),
        Ri = ii.state.doc.lineAt(Ui),
        Wi = Ui - Ri.from,
        mi = Wi > qW ? -1 : Wi == Ri.length ? function(ii, ui) {
          let Ui = ii.coordsAtPos(ii.viewport.from);
          return Ui ? Math.round(Math.abs((Ui.left - ui) / ii.defaultCharacterWidth)) : -1
        }(ii, ui.clientX) : (0, ei._)(Ri.text, ii.state.tabSize, Ui - Ri.from);
      return {
        line: Ri.number,
        col: mi,
        off: Wi
      }
    }

    function gW(ii, ui) {
      let Ui = hW(ii, ui),
        Ri = ii.state.selection;
      return Ui ? {
        update(ii) {
          if (ii.docChanged) {
            let ui = ii.changes.mapPos(ii.startState.doc.line(Ui.line).from),
              ei = ii.state.doc.lineAt(ui);
            Ui = {
              line: ei.number,
              col: Ui.col,
              off: Math.min(Ui.off, ei.length)
            }, Ri = Ri.map(ii.changes)
          }
        },
        get(ui, Wi, mi) {
          let li = hW(ii, ui);
          if (!li) return Ri;
          let Gi = function(ii, ui, Ui) {
            let Ri = Math.min(ui.line, Ui.line),
              Wi = Math.max(ui.line, Ui.line),
              mi = [];
            if (ui.off > qW || Ui.off > qW || ui.col < 0 || Ui.col < 0) {
              let li = Math.min(ui.off, Ui.off),
                Gi = Math.max(ui.off, Ui.off);
              for (let ui = Ri; ui <= Wi; ui++) {
                let Ui = ii.doc.line(ui);
                Ui.length <= Gi && mi.push(ei.k.range(Ui.from + li, Ui.to + Gi))
              }
            } else {
              let li = Math.min(ui.col, Ui.col),
                Gi = Math.max(ui.col, Ui.col);
              for (let ui = Ri; ui <= Wi; ui++) {
                let Ui = ii.doc.line(ui),
                  Ri = (0, ei.cb)(Ui.text, li, ii.tabSize, !0);
                if (Ri < 0) mi.push(ei.k.cursor(Ui.to));
                else {
                  let ui = (0, ei.cb)(Ui.text, Gi, ii.tabSize);
                  mi.push(ei.k.range(Ui.from + Ri, Ui.from + ui))
                }
              }
            }
            return mi
          }(ii.state, Ui, li);
          return Gi.length ? mi ? ei.k.create(Gi.concat(Ri.IP)) : ei.k.create(Gi) : Ri
        }
      } : null
    }

    function rW(ii) {
      let ui = (null === ii || void 0 === ii ? void 0 : ii.eventFilter) || (ii => ii.altKey && 0 == ii.button);
      return rR.mouseSelectionStyle.of(((ii, Ui) => ui(Ui) ? gW(ii, Ui) : null))
    }
    const kW = {
        Alt: [18, ii => !!ii.altKey],
        Control: [17, ii => !!ii.ctrlKey],
        Shift: [16, ii => !!ii.shiftKey],
        Meta: [91, ii => !!ii.metaKey]
      },
      jW = {
        style: "cursor: crosshair"
      };

    function nW() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [ui, Ui] = kW[ii.key || "Alt"],
        ei = Lu.fromClass(class {
          constructor(ii) {
            this.view = ii, this.isDown = !1
          }
          set(ii) {
            this.isDown != ii && (this.isDown = ii, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ii) {
              this.set(ii.keyCode == ui || Ui(ii))
            },
            keyup(ii) {
              ii.keyCode != ui && Ui(ii) || this.set(!1)
            },
            mousemove(ii) {
              this.set(Ui(ii))
            }
          }
        });
      return [ei, rR.contentAttributes.of((ii => {
        var ui;
        return (null === (ui = ii.plugin(ei)) || void 0 === ui ? void 0 : ui.isDown) ? jW : null
      }))]
    }
    const VW = "-10000px";
    class HW {
      constructor(ii, ui, Ui, ei) {
        this.facet = ui, this.createTooltipView = Ui, this.removeTooltipView = ei, this.input = ii.state.facet(ui), this.tooltips = this.input.filter((ii => ii));
        let Ri = null;
        this.tooltipViews = this.tooltips.map((ii => Ri = Ui(ii, Ri)))
      }
      update(ii, ui) {
        var Ui;
        let ei = ii.state.facet(this.facet),
          Ri = ei.filter((ii => ii));
        if (ei === this.input) {
          for (let ui of this.tooltipViews) ui.update && ui.update(ii);
          return !1
        }
        let Wi = [],
          mi = ui ? [] : null;
        for (let li = 0; li < Ri.length; li++) {
          let Ui = Ri[li],
            ei = -1;
          if (Ui) {
            for (let ii = 0; ii < this.tooltips.length; ii++) {
              let ui = this.tooltips[ii];
              ui && ui.create == Ui.create && (ei = ii)
            }
            if (ei < 0) Wi[li] = this.createTooltipView(Ui, li ? Wi[li - 1] : null), mi && (mi[li] = !!Ui.above);
            else {
              let Ui = Wi[li] = this.tooltipViews[ei];
              mi && (mi[li] = ui[ei]), Ui.update && Ui.update(ii)
            }
          }
        }
        for (let li of this.tooltipViews) Wi.indexOf(li) < 0 && (this.removeTooltipView(li), null === (Ui = li.destroy) || void 0 === Ui || Ui.call(li));
        return ui && (mi.forEach(((ii, Ui) => ui[Ui] = ii)), ui.length = mi.length), this.input = ei, this.tooltips = Ri, this.tooltipViews = Wi, !0
      }
    }

    function EW(ii) {
      let ui = ii.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: ui.clientHeight,
        right: ui.clientWidth
      }
    }
    const fW = ei.q.define({
        combine: ii => {
          var ui, Ui, ei;
          return {
            position: Ti.ios ? "absolute" : (null === (ui = ii.find((ii => ii.position))) || void 0 === ui ? void 0 : ui.position) || "fixed",
            parent: (null === (Ui = ii.find((ii => ii.parent))) || void 0 === Ui ? void 0 : Ui.parent) || null,
            tooltipSpace: (null === (ei = ii.find((ii => ii.tooltipSpace))) || void 0 === ei ? void 0 : ei.tooltipSpace) || EW
          }
        }
      }),
      NW = new WeakMap,
      yW = Lu.fromClass(class {
        constructor(ii) {
          this.view = ii, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let ui = ii.state.facet(fW);
          this.position = ui.position, this.parent = ui.parent, this.classes = ii.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new HW(ii, FW, ((ii, ui) => this.createTooltip(ii, ui)), (ii => {
            this.resizeObserver && this.resizeObserver.unobserve(ii.dom), ii.dom.remove()
          })), this.above = this.manager.tooltips.map((ii => !!ii.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((ii => {
            Date.now() > this.lastTransaction - 50 && ii.length > 0 && ii[ii.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), ii.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let ii of this.manager.tooltipViews) this.intersectionObserver.observe(ii.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(ii) {
          ii.transactions.length && (this.lastTransaction = Date.now());
          let ui = this.manager.update(ii, this.above);
          ui && this.observeIntersection();
          let Ui = ui || ii.geometryChanged,
            ei = ii.state.facet(fW);
          if (ei.position != this.position && !this.madeAbsolute) {
            this.position = ei.position;
            for (let ii of this.manager.tooltipViews) ii.dom.style.position = this.position;
            Ui = !0
          }
          if (ei.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = ei.parent, this.createContainer();
            for (let ii of this.manager.tooltipViews) this.container.appendChild(ii.dom);
            Ui = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Ui && this.maybeMeasure()
        }
        createTooltip(ii, ui) {
          let Ui = ii.create(this.view),
            ei = ui ? ui.dom : null;
          if (Ui.dom.classList.add("cm-tooltip"), ii.arrow && !Ui.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ii = document.createElement("div");
            ii.className = "cm-tooltip-arrow", Ui.dom.appendChild(ii)
          }
          return Ui.dom.style.position = this.position, Ui.dom.style.top = VW, Ui.dom.style.left = "0px", this.container.insertBefore(Ui.dom, ei), Ui.mount && Ui.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Ui.dom), Ui
        }
        destroy() {
          var ii, ui, Ui;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let ei of this.manager.tooltipViews) ei.dom.remove(), null === (ii = ei.destroy) || void 0 === ii || ii.call(ei);
          this.parent && this.container.remove(), null === (ui = this.resizeObserver) || void 0 === ui || ui.disconnect(), null === (Ui = this.intersectionObserver) || void 0 === Ui || Ui.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ii = 1,
            ui = 1,
            Ui = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ii
            } = this.manager.tooltipViews[0];
            if (Ti.safari) {
              let ui = ii.getBoundingClientRect();
              Ui = Math.abs(ui.top + 1e4) > 1 || Math.abs(ui.left) > 1
            } else Ui = !!ii.offsetParent && ii.offsetParent != this.container.ownerDocument.body
          }
          if (Ui || "absolute" == this.position)
            if (this.parent) {
              let Ui = this.parent.getBoundingClientRect();
              Ui.width && Ui.height && (ii = Ui.width / this.parent.offsetWidth, ui = Ui.height / this.parent.offsetHeight)
            } else({
              scaleX: ii,
              scaleY: ui
            } = this.view.viewState);
          let ei = this.view.scrollDOM.getBoundingClientRect(),
            Ri = IU(this.view);
          return {
            visible: {
              left: ei.left + Ri.left,
              top: ei.top + Ri.top,
              right: ei.right - Ri.right,
              bottom: ei.bottom - Ri.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ii, ui) => {
              let Ui = this.manager.tooltipViews[ui];
              return Ui.getCoords ? Ui.getCoords(ii.pos) : this.view.coordsAtPos(ii.pos)
            })),
            size: this.manager.tooltipViews.map((ii => {
              let {
                dom: ui
              } = ii;
              return ui.getBoundingClientRect()
            })),
            space: this.view.state.facet(fW).tooltipSpace(this.view),
            scaleX: ii,
            scaleY: ui,
            makeAbsolute: Ui
          }
        }
        writeMeasure(ii) {
          var ui;
          if (ii.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ii of this.manager.tooltipViews) ii.dom.style.position = "absolute"
          }
          let {
            visible: Ui,
            space: ei,
            scaleX: Ri,
            scaleY: Wi
          } = ii, mi = [];
          for (let li = 0; li < this.manager.tooltips.length; li++) {
            let Gi = this.manager.tooltips[li],
              Ii = this.manager.tooltipViews[li],
              {
                dom: vi
              } = Ii,
              Si = ii.pos[li],
              Pi = ii.size[li];
            if (!Si || !1 !== Gi.clip && (Si.bottom <= Math.max(Ui.top, ei.top) || Si.top >= Math.min(Ui.bottom, ei.bottom) || Si.right < Math.max(Ui.left, ei.left) - .1 || Si.left > Math.min(Ui.right, ei.right) + .1)) {
              vi.style.top = VW;
              continue
            }
            let Di = Gi.arrow ? Ii.dom.querySelector(".cm-tooltip-arrow") : null,
              Zi = Di ? 7 : 0,
              Xi = Pi.right - Pi.left,
              Qi = null !== (ui = NW.get(Ii)) && void 0 !== ui ? ui : Pi.bottom - Pi.top,
              zi = Ii.offset || oW,
              Yi = this.view.textDirection == Su.LTR,
              di = Pi.width > ei.right - ei.left ? Yi ? ei.left : ei.right - Pi.width : Yi ? Math.max(ei.left, Math.min(Si.left - (Di ? 14 : 0) + zi.x, ei.right - Xi)) : Math.min(Math.max(ei.left, Si.left - Xi + (Di ? 14 : 0) - zi.x), ei.right - Xi),
              si = this.above[li];
            !Gi.strictSide && (si ? Si.top - Qi - Zi - zi.y < ei.top : Si.bottom + Qi + Zi + zi.y > ei.bottom) && si == ei.bottom - Si.bottom > Si.top - ei.top && (si = this.above[li] = !si);
            let Oi = (si ? Si.top - ei.top : ei.bottom - Si.bottom) - Zi;
            if (Oi < Qi && !1 !== Ii.resize) {
              if (Oi < this.view.defaultLineHeight) {
                vi.style.top = VW;
                continue
              }
              NW.set(Ii, Qi), vi.style.height = (Qi = Oi) / Wi + "px"
            } else vi.style.height && (vi.style.height = "");
            let ti = si ? Si.top - Qi - Zi - zi.y : Si.bottom + Zi + zi.y,
              Ti = di + Xi;
            if (!0 !== Ii.overlap)
              for (let ii of mi) ii.left < Ti && ii.right > di && ii.top < ti + Qi && ii.bottom > ti && (ti = si ? ii.top - Qi - 2 - Zi : ii.bottom + Zi + 2);
            if ("absolute" == this.position ? (vi.style.top = (ti - ii.parent.top) / Wi + "px", KW(vi, (di - ii.parent.left) / Ri)) : (vi.style.top = ti / Wi + "px", KW(vi, di / Ri)), Di) {
              let ii = Si.left + (Yi ? zi.x : -zi.x) - (di + 14 - 7);
              Di.style.left = ii / Ri + "px"
            }!0 !== Ii.overlap && mi.push({
              left: di,
              top: ti,
              right: Ti,
              bottom: ti + Qi
            }), vi.classList.toggle("cm-tooltip-above", si), vi.classList.toggle("cm-tooltip-below", !si), Ii.positioned && Ii.positioned(ii.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ii of this.manager.tooltipViews) ii.dom.style.top = VW
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function KW(ii, ui) {
      let Ui = parseInt(ii.style.left, 10);
      (isNaN(Ui) || Math.abs(ui - Ui) > 1) && (ii.style.left = ui + "px")
    }
    const cW = rR.baseTheme({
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
      oW = {
        x: 0,
        y: 0
      },
      FW = ei.q.define({
        enables: [yW, cW]
      }),
      xW = ei.q.define({
        combine: ii => ii.reduce(((ii, ui) => ii.concat(ui)), [])
      });
    class aW {
      static create(ii) {
        return new aW(ii)
      }
      constructor(ii) {
        this.view = ii, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new HW(ii, xW, ((ii, ui) => this.createHostedView(ii, ui)), (ii => ii.dom.remove()))
      }
      createHostedView(ii, ui) {
        let Ui = ii.create(this.view);
        return Ui.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Ui.dom, ui ? ui.dom.nextSibling : this.dom.firstChild), this.mounted && Ui.mount && Ui.mount(this.view), Ui
      }
      mount(ii) {
        for (let ui of this.manager.tooltipViews) ui.mount && ui.mount(ii);
        this.mounted = !0
      }
      positioned(ii) {
        for (let ui of this.manager.tooltipViews) ui.positioned && ui.positioned(ii)
      }
      update(ii) {
        this.manager.update(ii)
      }
      destroy() {
        var ii;
        for (let ui of this.manager.tooltipViews) null === (ii = ui.destroy) || void 0 === ii || ii.call(ui)
      }
      passProp(ii) {
        let ui;
        for (let Ui of this.manager.tooltipViews) {
          let ei = Ui[ii];
          if (void 0 !== ei)
            if (void 0 === ui) ui = ei;
            else if (ui !== ei) return
        }
        return ui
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
    const AW = FW.compute([xW], (ii => {
      let ui = ii.facet(xW);
      return 0 === ui.length ? null : {
        pos: Math.min(...ui.map((ii => ii.pos))),
        end: Math.max(...ui.map((ii => {
          var ui;
          return null !== (ui = ii.end) && void 0 !== ui ? ui : ii.pos
        }))),
        create: aW.create,
        above: ui[0].above,
        arrow: ui.some((ii => ii.arrow))
      }
    }));
    class MW {
      constructor(ii, ui, Ui, ei, Ri) {
        this.view = ii, this.source = ui, this.field = Ui, this.setHover = ei, this.hoverTime = Ri, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: ii.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), ii.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), ii.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let ii = Date.now() - this.lastMove.time;
        ii < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - ii) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: ii,
          lastMove: ui
        } = this, Ui = ii.docView.tile.nearest(ui.target);
        if (!Ui) return;
        let ei, Ri = 1;
        if (Ui.isWidget()) ei = Ui.posAtStart;
        else {
          if (ei = ii.posAtCoords(ui), null == ei) return;
          let Ui = ii.coordsAtPos(ei);
          if (!Ui || ui.y < Ui.top || ui.y > Ui.bottom || ui.x < Ui.left - ii.defaultCharacterWidth || ui.x > Ui.right + ii.defaultCharacterWidth) return;
          let Wi = ii.bidiSpans(ii.state.doc.lineAt(ei)).find((ii => ii.from <= ei && ii.to >= ei)),
            mi = Wi && Wi.dir == Su.RTL ? -1 : 1;
          Ri = ui.x < Ui.left ? -mi : mi
        }
        let Wi = this.source(ii, ei, Ri);
        if (null === Wi || void 0 === Wi ? void 0 : Wi.then) {
          let ui = this.pending = {
            pos: ei
          };
          Wi.then((Ui => {
            this.pending == ui && (this.pending = null, !Ui || Array.isArray(Ui) && !Ui.length || ii.dispatch({
              effects: this.setHover.of(Array.isArray(Ui) ? Ui : [Ui])
            }))
          }), (ui => Ju(ii.state, ui, "hover tooltip")))
        } else !Wi || Array.isArray(Wi) && !Wi.length || ii.dispatch({
          effects: this.setHover.of(Array.isArray(Wi) ? Wi : [Wi])
        })
      }
      get tooltip() {
        let ii = this.view.plugin(yW),
          ui = ii ? ii.manager.tooltips.findIndex((ii => ii.create == aW.create)) : -1;
        return ui > -1 ? ii.manager.tooltipViews[ui] : null
      }
      mousemove(ii) {
        var ui, Ui;
        this.lastMove = {
          x: ii.clientX,
          y: ii.clientY,
          target: ii.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: ei,
          tooltip: Ri
        } = this;
        if (ei.length && Ri && ! function(ii, ui) {
            let Ui, {
              left: ei,
              right: Ri,
              top: Wi,
              bottom: mi
            } = ii.getBoundingClientRect();
            if (Ui = ii.querySelector(".cm-tooltip-arrow")) {
              let ii = Ui.getBoundingClientRect();
              Wi = Math.min(ii.top, Wi), mi = Math.max(ii.bottom, mi)
            }
            return ui.clientX >= ei - bW && ui.clientX <= Ri + bW && ui.clientY >= Wi - bW && ui.clientY <= mi + bW
          }(Ri.dom, ii) || this.pending) {
          let {
            pos: Ri
          } = ei[0] || this.pending, Wi = null !== (Ui = null === (ui = ei[0]) || void 0 === ui ? void 0 : ui.end) && void 0 !== Ui ? Ui : Ri;
          (Ri == Wi ? this.view.posAtCoords(this.lastMove) == Ri : function(ii, ui, Ui, ei, Ri) {
            let Wi = ii.scrollDOM.getBoundingClientRect(),
              mi = ii.documentTop + ii.documentPadding.top + ii.contentHeight;
            if (Wi.left > ei || Wi.right < ei || Wi.top > Ri || Math.min(Wi.bottom, mi) < Ri) return !1;
            let li = ii.posAtCoords({
              x: ei,
              y: Ri
            }, !1);
            return li >= ui && li <= Ui
          }(this.view, Ri, Wi, ii.clientX, ii.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ii) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: ui
        } = this;
        if (ui.length) {
          let {
            tooltip: ui
          } = this;
          ui && ui.dom.contains(ii.relatedTarget) ? this.watchTooltipLeave(ui.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ii) {
        let ui = Ui => {
          ii.removeEventListener("mouseleave", ui), this.active.length && !this.view.dom.contains(Ui.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ii.addEventListener("mouseleave", ui)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const bW = 4;

    function JW(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ui = ei.D.define(),
        Ri = ei.G.define({
          create: () => [],
          update(ii, Ri) {
            if (ii.length && (ui.hideOnChange && (Ri.docChanged || Ri.selection) ? ii = [] : ui.hideOn && (ii = ii.filter((ii => !ui.hideOn(Ri, ii)))), Ri.docChanged)) {
              let ui = [];
              for (let Ui of ii) {
                let ii = Ri.changes.mapPos(Ui.pos, -1, ei.r.TrackDel);
                if (null != ii) {
                  let ei = Object.assign(Object.create(null), Ui);
                  ei.pos = ii, null != ei.end && (ei.end = Ri.changes.mapPos(ei.end)), ui.push(ei)
                }
              }
              ii = ui
            }
            for (let ui of Ri.effects) ui.is(Ui) && (ii = ui.value), ui.is(BW) && (ii = []);
            return ii
          },
          provide: ii => xW.from(ii)
        });
      return {
        active: Ri,
        extension: [Ri, Lu.define((ei => new MW(ei, ii, Ri, Ui, ui.hoverTime || 300))), AW]
      }
    }

    function wW(ii, ui) {
      let Ui = ii.plugin(yW);
      if (!Ui) return null;
      let ei = Ui.manager.tooltips.indexOf(ui);
      return ei < 0 ? null : Ui.manager.tooltipViews[ei]
    }
    const BW = ei.D.define();
    const pW = ei.q.define({
      combine(ii) {
        let ui, Ui;
        for (let ei of ii) ui = ui || ei.topContainer, Ui = Ui || ei.bottomContainer;
        return {
          topContainer: ui,
          bottomContainer: Ui
        }
      }
    });

    function LW(ii, ui) {
      let Ui = ii.plugin(CW),
        ei = Ui ? Ui.specs.indexOf(ui) : -1;
      return ei > -1 ? Ui.panels[ei] : null
    }
    const CW = Lu.fromClass(class {
      constructor(ii) {
        this.input = ii.state.facet(Um), this.specs = this.input.filter((ii => ii)), this.panels = this.specs.map((ui => ui(ii)));
        let ui = ii.state.facet(pW);
        this.top = new im(ii, !0, ui.topContainer), this.bottom = new im(ii, !1, ui.bottomContainer), this.top.sync(this.panels.filter((ii => ii.top))), this.bottom.sync(this.panels.filter((ii => !ii.top)));
        for (let Ui of this.panels) Ui.dom.classList.add("cm-panel"), Ui.mount && Ui.mount()
      }
      update(ii) {
        let ui = ii.state.facet(pW);
        this.top.container != ui.topContainer && (this.top.sync([]), this.top = new im(ii.view, !0, ui.topContainer)), this.bottom.container != ui.bottomContainer && (this.bottom.sync([]), this.bottom = new im(ii.view, !1, ui.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Ui = ii.state.facet(Um);
        if (Ui != this.input) {
          let ui = Ui.filter((ii => ii)),
            ei = [],
            Ri = [],
            Wi = [],
            mi = [];
          for (let Ui of ui) {
            let ui, li = this.specs.indexOf(Ui);
            li < 0 ? (ui = Ui(ii.view), mi.push(ui)) : (ui = this.panels[li], ui.update && ui.update(ii)), ei.push(ui), (ui.top ? Ri : Wi).push(ui)
          }
          this.specs = ui, this.panels = ei, this.top.sync(Ri), this.bottom.sync(Wi);
          for (let ii of mi) ii.dom.classList.add("cm-panel"), ii.mount && ii.mount()
        } else
          for (let ei of this.panels) ei.update && ei.update(ii)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ii => rR.scrollMargins.of((ui => {
        let Ui = ui.plugin(ii);
        return Ui && {
          top: Ui.top.scrollMargin(),
          bottom: Ui.bottom.scrollMargin()
        }
      }))
    });
    class im {
      constructor(ii, ui, Ui) {
        this.view = ii, this.top = ui, this.container = Ui, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ii) {
        for (let ui of this.panels) ui.destroy && ii.indexOf(ui) < 0 && ui.destroy();
        this.panels = ii, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let ii = this.container || this.view.dom;
          ii.insertBefore(this.dom, this.top ? ii.firstChild : null)
        }
        let ii = this.dom.firstChild;
        for (let ui of this.panels)
          if (ui.dom.parentNode == this.dom) {
            for (; ii != ui.dom;) ii = um(ii);
            ii = ii.nextSibling
          } else this.dom.insertBefore(ui.dom, ii);
        for (; ii;) ii = um(ii)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let ii of this.classes.split(" ")) ii && this.container.classList.remove(ii);
          for (let ii of (this.classes = this.view.themeClasses).split(" ")) ii && this.container.classList.add(ii)
        }
      }
    }

    function um(ii) {
      let ui = ii.nextSibling;
      return ii.remove(), ui
    }
    const Um = ei.q.define({
      enables: CW
    });

    function em(ii, ui) {
      let Ui, Ri = new Promise((ii => Ui = ii)),
        Wi = ii => function(ii, ui, Ui) {
          let ei = ui.content ? ui.content(ii, (() => mi(null))) : null;
          if (!ei) {
            if (ei = (0, Si.e)("form"), ui.input) {
              let ii = (0, Si.e)("input", ui.input);
              /^(text|password|number|email|tel|url)$/.test(ii.type) && ii.classList.add("cm-textfield"), ii.name || (ii.name = "input"), ei.appendChild((0, Si.e)("label", (ui.label || "") + ": ", ii))
            } else ei.appendChild(document.createTextNode(ui.label || ""));
            ei.appendChild(document.createTextNode(" ")), ei.appendChild((0, Si.e)("button", {
              class: "cm-button",
              type: "submit"
            }, ui.submitLabel || "OK"))
          }
          let Ri = "FORM" == ei.nodeName ? [ei] : ei.querySelectorAll("form");
          for (let li = 0; li < Ri.length; li++) {
            let ii = Ri[li];
            ii.addEventListener("keydown", (ui => {
              27 == ui.keyCode ? (ui.preventDefault(), mi(null)) : 13 == ui.keyCode && (ui.preventDefault(), mi(ii))
            })), ii.addEventListener("submit", (ui => {
              ui.preventDefault(), mi(ii)
            }))
          }
          let Wi = (0, Si.e)("div", ei, (0, Si.e)("button", {
            onclick: () => mi(null),
            "aria-label": ii.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          ui.class && (Wi.className = ui.class);

          function mi(ui) {
            Wi.contains(Wi.ownerDocument.activeElement) && ii.focus(), Ui(ui)
          }
          return Wi.classList.add("cm-dialog"), {
            dom: Wi,
            top: ui.top,
            mount: () => {
              if (ui.focus) {
                let ii;
                ii = "string" == typeof ui.focus ? ei.querySelector(ui.focus) : ei.querySelector("input") || ei.querySelector("button"), ii && "select" in ii ? ii.select() : ii && "focus" in ii && ii.focus()
              }
            }
          }
        }(ii, ui, Ui);
      ii.state.field(Rm, !1) ? ii.dispatch({
        effects: Wm.of(Wi)
      }) : ii.dispatch({
        effects: ei.D.appendConfig.of(Rm.init((() => [Wi])))
      });
      let mi = mm.of(Wi);
      return {
        close: mi,
        result: Ri.then((ui => ((ii.win.queueMicrotask || (ui => ii.win.setTimeout(ui, 10)))((() => {
          ii.state.field(Rm).indexOf(Wi) > -1 && ii.dispatch({
            effects: mi
          })
        })), ui)))
      }
    }
    const Rm = ei.G.define({
        create: () => [],
        update(ii, ui) {
          for (let Ui of ui.effects) Ui.is(Wm) ? ii = [Ui.value].concat(ii) : Ui.is(mm) && (ii = ii.filter((ii => ii != Ui.value)));
          return ii
        },
        provide: ii => Um.computeN([ii], (ui => ui.field(ii)))
      }),
      Wm = ei.D.define(),
      mm = ei.D.define();
    class lm extends ei.z {
      compare(ii) {
        return this == ii || this.constructor == ii.constructor && this.eq(ii)
      }
      eq(ii) {
        return !1
      }
      destroy(ii) {}
    }
    lm.prototype.elementClass = "", lm.prototype.toDOM = void 0, lm.prototype.mapMode = ei.r.TrackBefore, lm.prototype.startSide = lm.prototype.endSide = -1, lm.prototype.point = !0;
    const Gm = ei.q.define(),
      Im = ei.q.define(),
      Sm = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => ei.y.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      Pm = ei.q.define();

    function Dm(ii) {
      return [Xm(), Pm.of({
        ...Sm,
        ...ii
      })]
    }
    const Zm = ei.q.define({
      combine: ii => ii.some((ii => ii))
    });

    function Xm(ii) {
      let ui = [Qm];
      return ii && !1 === ii.fixed && ui.push(Zm.of(!0)), ui
    }
    const Qm = Lu.fromClass(class {
      constructor(ii) {
        this.view = ii, this.domAfter = null, this.prevViewport = ii.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ii.state.facet(Pm).map((ui => new sm(ii, ui))), this.fixed = !ii.state.facet(Zm);
        for (let ui of this.gutters) "after" == ui.config.side ? this.getDOMAfter().appendChild(ui.dom) : this.dom.appendChild(ui.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ii.scrollDOM.insertBefore(this.dom, ii.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ii) {
        if (this.updateGutters(ii)) {
          let ui = this.prevViewport,
            Ui = ii.view.viewport,
            ei = Math.min(ui.to, Ui.to) - Math.max(ui.from, Ui.from);
          this.syncGutters(ei < .8 * (Ui.to - Ui.from))
        }
        if (ii.geometryChanged) {
          let ii = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ii, this.domAfter && (this.domAfter.style.minHeight = ii)
        }
        this.view.state.facet(Zm) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ii.view.viewport
      }
      syncGutters(ii) {
        let ui = this.dom.nextSibling;
        ii && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Ui = ei.y.iter(this.view.state.facet(Gm), this.view.viewport.from),
          Ri = [],
          Wi = this.gutters.map((ii => new dm(ii, this.view.viewport, -this.view.documentPadding.top)));
        for (let ei of this.view.viewportLineBlocks)
          if (Ri.length && (Ri = []), Array.isArray(ei.type)) {
            let ii = !0;
            for (let ui of ei.type)
              if (ui.type == Vi.Text && ii) {
                Ym(Ui, Ri, ui.from);
                for (let ii of Wi) ii.line(this.view, ui, Ri);
                ii = !1
              } else if (ui.widget)
              for (let ii of Wi) ii.widget(this.view, ui)
          } else if (ei.type == Vi.Text) {
          Ym(Ui, Ri, ei.from);
          for (let ii of Wi) ii.line(this.view, ei, Ri)
        } else if (ei.widget)
          for (let ii of Wi) ii.widget(this.view, ei);
        for (let ei of Wi) ei.finish();
        ii && (this.view.scrollDOM.insertBefore(this.dom, ui), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ii) {
        let ui = ii.startState.facet(Pm),
          Ui = ii.state.facet(Pm),
          Ri = ii.docChanged || ii.heightChanged || ii.viewportChanged || !ei.y.eq(ii.startState.facet(Gm), ii.state.facet(Gm), ii.view.viewport.from, ii.view.viewport.to);
        if (ui == Ui)
          for (let ei of this.gutters) ei.update(ii) && (Ri = !0);
        else {
          Ri = !0;
          let ei = [];
          for (let Ri of Ui) {
            let Ui = ui.indexOf(Ri);
            Ui < 0 ? ei.push(new sm(this.view, Ri)) : (this.gutters[Ui].update(ii), ei.push(this.gutters[Ui]))
          }
          for (let ii of this.gutters) ii.dom.remove(), ei.indexOf(ii) < 0 && ii.destroy();
          for (let ii of ei) "after" == ii.config.side ? this.getDOMAfter().appendChild(ii.dom) : this.dom.appendChild(ii.dom);
          this.gutters = ei
        }
        return Ri
      }
      destroy() {
        for (let ii of this.gutters) ii.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ii => rR.scrollMargins.of((ui => {
        let Ui = ui.plugin(ii);
        if (!Ui || 0 == Ui.gutters.length || !Ui.fixed) return null;
        let ei = Ui.dom.offsetWidth * ui.scaleX,
          Ri = Ui.domAfter ? Ui.domAfter.offsetWidth * ui.scaleX : 0;
        return ui.textDirection == Su.LTR ? {
          left: ei,
          right: Ri
        } : {
          right: ei,
          left: Ri
        }
      }))
    });

    function zm(ii) {
      return Array.isArray(ii) ? ii : [ii]
    }

    function Ym(ii, ui, Ui) {
      for (; ii.value && ii.from <= Ui;) ii.from == Ui && ui.push(ii.value), ii.next()
    }
    class dm {
      constructor(ii, ui, Ui) {
        this.gutter = ii, this.height = Ui, this.i = 0, this.cursor = ei.y.iter(ii.markers, ui.from)
      }
      addElement(ii, ui, Ui) {
        let {
          gutter: ei
        } = this, Ri = (ui.top - this.height) / ii.scaleY, Wi = ui.height / ii.scaleY;
        if (this.i == ei.elements.length) {
          let ui = new Om(ii, Wi, Ri, Ui);
          ei.elements.push(ui), ei.dom.appendChild(ui.dom)
        } else ei.elements[this.i].update(ii, Wi, Ri, Ui);
        this.height = ui.bottom, this.i++
      }
      line(ii, ui, Ui) {
        let ei = [];
        Ym(this.cursor, ei, ui.from), Ui.length && (ei = ei.concat(Ui));
        let Ri = this.gutter.config.lineMarker(ii, ui, ei);
        Ri && ei.unshift(Ri);
        let Wi = this.gutter;
        (0 != ei.length || Wi.config.renderEmptyElements) && this.addElement(ii, ui, ei)
      }
      widget(ii, ui) {
        let Ui = this.gutter.config.widgetMarker(ii, ui.widget, ui),
          ei = Ui ? [Ui] : null;
        for (let Ri of ii.state.facet(Im)) {
          let Ui = Ri(ii, ui.widget, ui);
          Ui && (ei || (ei = [])).push(Ui)
        }
        ei && this.addElement(ii, ui, ei)
      }
      finish() {
        let ii = this.gutter;
        for (; ii.elements.length > this.i;) {
          let ui = ii.elements.pop();
          ii.dom.removeChild(ui.dom), ui.destroy()
        }
      }
    }
    class sm {
      constructor(ii, ui) {
        this.view = ii, this.config = ui, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Ui in ui.domEventHandlers) this.dom.addEventListener(Ui, (ei => {
          let Ri, Wi = ei.target;
          if (Wi != this.dom && this.dom.contains(Wi)) {
            for (; Wi.parentNode != this.dom;) Wi = Wi.parentNode;
            let ii = Wi.getBoundingClientRect();
            Ri = (ii.top + ii.bottom) / 2
          } else Ri = ei.clientY;
          let mi = ii.lineBlockAtHeight(Ri - ii.documentTop);
          ui.domEventHandlers[Ui](ii, mi, ei) && ei.preventDefault()
        }));
        this.markers = zm(ui.markers(ii)), ui.initialSpacer && (this.spacer = new Om(ii, 0, 0, [ui.initialSpacer(ii)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ii) {
        let ui = this.markers;
        if (this.markers = zm(this.config.markers(ii.view)), this.spacer && this.config.updateSpacer) {
          let ui = this.config.updateSpacer(this.spacer.markers[0], ii);
          ui != this.spacer.markers[0] && this.spacer.update(ii.view, 0, 0, [ui])
        }
        let Ui = ii.view.viewport;
        return !ei.y.eq(this.markers, ui, Ui.from, Ui.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ii)
      }
      destroy() {
        for (let ii of this.elements) ii.destroy()
      }
    }
    class Om {
      constructor(ii, ui, Ui, ei) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ii, ui, Ui, ei)
      }
      update(ii, ui, Ui, ei) {
        this.height != ui && (this.height = ui, this.dom.style.height = ui + "px"), this.above != Ui && (this.dom.style.marginTop = (this.above = Ui) ? Ui + "px" : ""),
          function(ii, ui) {
            if (ii.length != ui.length) return !1;
            for (let Ui = 0; Ui < ii.length; Ui++)
              if (!ii[Ui].compare(ui[Ui])) return !1;
            return !0
          }(this.markers, ei) || this.setMarkers(ii, ei)
      }
      setMarkers(ii, ui) {
        let Ui = "cm-gutterElement",
          ei = this.dom.firstChild;
        for (let Ri = 0, Wi = 0;;) {
          let mi = Wi,
            li = Ri < ui.length ? ui[Ri++] : null,
            Gi = !1;
          if (li) {
            let ii = li.elementClass;
            ii && (Ui += " " + ii);
            for (let ui = Wi; ui < this.markers.length; ui++)
              if (this.markers[ui].compare(li)) {
                mi = ui, Gi = !0;
                break
              }
          } else mi = this.markers.length;
          for (; Wi < mi;) {
            let ii = this.markers[Wi++];
            if (ii.toDOM) {
              ii.destroy(ei);
              let ui = ei.nextSibling;
              ei.remove(), ei = ui
            }
          }
          if (!li) break;
          li.toDOM && (Gi ? ei = ei.nextSibling : this.dom.insertBefore(li.toDOM(ii), ei)), Gi && Wi++
        }
        this.dom.className = Ui, this.markers = ui
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const tm = ei.q.define(),
      Tm = ei.q.define(),
      qm = ei.q.define({
        combine: ii => (0, ei.X)(ii, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ii, ui) {
            let Ui = Object.assign({}, ii);
            for (let ei in ui) {
              let ii = Ui[ei],
                Ri = ui[ei];
              Ui[ei] = ii ? (ui, Ui, ei) => ii(ui, Ui, ei) || Ri(ui, Ui, ei) : Ri
            }
            return Ui
          }
        })
      });
    class hm extends lm {
      constructor(ii) {
        super(), this.number = ii
      }
      eq(ii) {
        return this.number == ii.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function gm(ii, ui) {
      return ii.state.facet(qm).formatNumber(ui, ii.state)
    }
    const rm = Pm.compute([qm], (ii => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ii => ii.state.facet(tm),
      lineMarker: (ii, ui, Ui) => Ui.some((ii => ii.toDOM)) ? null : new hm(gm(ii, ii.state.doc.lineAt(ui.from).number)),
      widgetMarker: (ii, ui, Ui) => {
        for (let ei of ii.state.facet(Tm)) {
          let Ri = ei(ii, ui, Ui);
          if (Ri) return Ri
        }
        return null
      },
      lineMarkerChange: ii => ii.startState.facet(qm) != ii.state.facet(qm),
      initialSpacer: ii => new hm(gm(ii, jm(ii.state.doc.lines))),
      updateSpacer(ii, ui) {
        let Ui = gm(ui.view, jm(ui.view.state.doc.lines));
        return Ui == ii.number ? ii : new hm(Ui)
      },
      domEventHandlers: ii.facet(qm).domEventHandlers,
      side: "before"
    })));

    function km() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [qm.of(ii), Xm(), rm]
    }

    function jm(ii) {
      let ui = 9;
      for (; ui < ii;) ui = 10 * ui + 9;
      return ui
    }
    const nm = new class extends lm {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      Vm = Gm.compute(["selection"], (ii => {
        let ui = [],
          Ui = -1;
        for (let ei of ii.selection.IP) {
          let Ri = ii.doc.lineAt(ei.head).from;
          Ri > Ui && (Ui = Ri, ui.push(nm.range(Ri)))
        }
        return ei.y.of(ui)
      }));

    function Hm() {
      return Vm
    }
  },
  54781: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      g: () => Di,
      i: () => mi,
      m: () => vi,
      o: () => Ii,
      r: () => Ei,
      u: () => Ni,
      x: () => fi,
      z: () => Zi
    });
    const ei = 1024;
    let Ri = 0;
    class Wi {
      constructor(ii, ui) {
        this.from = ii, this.to = ui
      }
    }
    class mi {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Ri++, this.perNode = !!ii.perNode, this.deserialize = ii.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ii.combine || null
      }
      add(ii) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ii && (ii = Ii.match(ii)), ui => {
          let Ui = ii(ui);
          return void 0 === Ui ? null : [this, Ui]
        }
      }
    }
    mi.closedBy = new mi({
      deserialize: ii => ii.split(" ")
    }), mi.openedBy = new mi({
      deserialize: ii => ii.split(" ")
    }), mi.group = new mi({
      deserialize: ii => ii.split(" ")
    }), mi.isolate = new mi({
      deserialize: ii => {
        if (ii && "rtl" != ii && "ltr" != ii && "auto" != ii) throw new RangeError("Invalid value for isolate: " + ii);
        return ii || "auto"
      }
    }), mi.contextHash = new mi({
      perNode: !0
    }), mi.lookAhead = new mi({
      perNode: !0
    }), mi.mounted = new mi({
      perNode: !0
    });
    class li {
      constructor(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ii, this.overlay = ui, this.parser = Ui, this.bracketed = ei
      }
      static get(ii) {
        return ii && ii.props && ii.props[mi.mounted.id]
      }
    }
    const Gi = Object.create(null);
    class Ii {
      constructor(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ii, this.props = ui, this.id = Ui, this.flags = ei
      }
      static define(ii) {
        let ui = ii.props && ii.props.length ? Object.create(null) : Gi,
          Ui = (ii.top ? 1 : 0) | (ii.skipped ? 2 : 0) | (ii.error ? 4 : 0) | (null == ii.name ? 8 : 0),
          ei = new Ii(ii.name || "", ui, ii.id, Ui);
        if (ii.props)
          for (let Ri of ii.props)
            if (Array.isArray(Ri) || (Ri = Ri(ei)), Ri) {
              if (Ri[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              ui[Ri[0].id] = Ri[1]
            } return ei
      }
      prop(ii) {
        return this.props[ii.id]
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
      is(ii) {
        if ("string" == typeof ii) {
          if (this.name == ii) return !0;
          let ui = this.prop(mi.group);
          return !!ui && ui.indexOf(ii) > -1
        }
        return this.id == ii
      }
      static match(ii) {
        let ui = Object.create(null);
        for (let Ui in ii)
          for (let ei of Ui.split(" ")) ui[ei] = ii[Ui];
        return ii => {
          for (let Ui = ii.prop(mi.group), ei = -1; ei < (Ui ? Ui.length : 0); ei++) {
            let Ri = ui[ei < 0 ? ii.name : Ui[ei]];
            if (Ri) return Ri
          }
        }
      }
    }
    Ii.none = new Ii("", Object.create(null), 0, 8);
    class vi {
      constructor(ii) {
        this.types = ii;
        for (let ui = 0; ui < ii.length; ui++)
          if (ii[ui].id != ui) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ii = [];
        for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        for (let Ri of this.types) {
          let ui = null;
          for (let ii of Ui) {
            let Ui = ii(Ri);
            if (Ui) {
              ui || (ui = Object.assign({}, Ri.props));
              let ii = Ui[1],
                ei = Ui[0];
              ei.combine && ei.id in ui && (ii = ei.combine(ui[ei.id], ii)), ui[ei.id] = ii
            }
          }
          ii.push(ui ? new Ii(Ri.name, ui, Ri.id, Ri.flags) : Ri)
        }
        return new vi(ii)
      }
    }
    const Si = new WeakMap,
      Pi = new WeakMap;
    var Di;
    ! function(ii) {
      ii[ii.ExcludeBuffers = 1] = "ExcludeBuffers", ii[ii.IncludeAnonymous = 2] = "IncludeAnonymous", ii[ii.IgnoreMounts = 4] = "IgnoreMounts", ii[ii.IgnoreOverlays = 8] = "IgnoreOverlays", ii[ii.EnterBracketed = 16] = "EnterBracketed"
    }(Di || (Di = {}));
    class Zi {
      constructor(ii, ui, Ui, ei, Ri) {
        if (this.type = ii, this.children = ui, this.positions = Ui, this.length = ei, this.props = null, Ri && Ri.length) {
          this.props = Object.create(null);
          for (let [ii, ui] of Ri) this.props["number" == typeof ii ? ii : ii.id] = ui
        }
      }
      toString() {
        let ii = li.get(this);
        if (ii && !ii.overlay) return ii.tree.toString();
        let ui = "";
        for (let Ui of this.children) {
          let ii = Ui.toString();
          ii && (ui && (ui += ","), ui += ii)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (ui.length ? "(" + ui + ")" : "") : ui
      }
      cursor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new ki(this.topNode, ii)
      }
      cursorAt(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ui = Si.get(this) || this.topNode,
          ei = new ki(Ui);
        return ei.moveTo(ii, ui), Si.set(this, ei._tree), ei
      }
      get topNode() {
        return new si(this, 0, 0, null)
      }
      resolve(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ui = Yi(Si.get(this) || this.topNode, ii, ui, !1);
        return Si.set(this, Ui), Ui
      }
      resolveInner(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ui = Yi(Pi.get(this) || this.topNode, ii, ui, !0);
        return Pi.set(this, Ui), Ui
      }
      resolveStack(ii) {
        return function(ii, ui, Ui) {
          let ei = ii.resolveInner(ui, Ui),
            Ri = null;
          for (let Wi = ei instanceof si ? ei : ei.context.parent; Wi; Wi = Wi.parent)
            if (Wi.index < 0) {
              let ii = Wi.parent;
              (Ri || (Ri = [ei])).push(ii.resolve(ui, Ui)), Wi = ii
            } else {
              let ii = li.get(Wi.tree);
              if (ii && ii.overlay && ii.overlay[0].from <= ui && ii.overlay[ii.overlay.length - 1].to >= ui) {
                let mi = new si(ii.tree, ii.overlay[0].from + Wi.from, -1, Wi);
                (Ri || (Ri = [ei])).push(Yi(mi, ui, Ui, !1))
              }
            } return Ri ? gi(Ri) : ei
        }(this, ii, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ii) {
        let {
          enter: ui,
          leave: Ui,
          from: ei = 0,
          to: Ri = this.length
        } = ii, Wi = ii.mode || 0, mi = (Wi & Di.IncludeAnonymous) > 0;
        for (let li = this.cursor(Wi | Di.IncludeAnonymous);;) {
          let ii = !1;
          if (li.from <= Ri && li.to >= ei && (!mi && li.type.isAnonymous || !1 !== ui(li))) {
            if (li.firstChild()) continue;
            ii = !0
          }
          for (; ii && Ui && (mi || !li.type.isAnonymous) && Ui(li), !li.nextSibling();) {
            if (!li.parent()) return;
            ii = !0
          }
        }
      }
      prop(ii) {
        return ii.perNode ? this.props ? this.props[ii.id] : void 0 : this.type.prop(ii)
      }
      get propValues() {
        let ii = [];
        if (this.props)
          for (let ui in this.props) ii.push([+ui, this.props[ui]]);
        return ii
      }
      balance() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Hi(Ii.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ii, ui, Ui) => new Zi(this.type, ii, ui, Ui, this.propValues)), ii.makeTree || ((ii, ui, Ui) => new Zi(Ii.none, ii, ui, Ui)))
      }
      static build(ii) {
        return function(ii) {
          var ui;
          let {
            buffer: Ui,
            nodeSet: Ri,
            maxBufferLength: Wi = ei,
            reused: li = [],
            minRepeatType: Gi = Ri.types.length
          } = ii, Ii = Array.isArray(Ui) ? new Xi(Ui, Ui.length) : Ui, vi = Ri.types, Si = 0, Pi = 0;

          function Di(ii, ui, Ui, ei, mi, Zi) {
            let {
              id: Xi,
              start: Ti,
              end: qi,
              size: gi
            } = Ii, ri = Pi, ki = Si;
            if (gi < 0) {
              if (Ii.next(), -1 == gi) {
                let ui = li[Xi];
                return Ui.push(ui), void ei.push(Ti - ii)
              }
              if (-3 == gi) return void(Si = Xi);
              if (-4 == gi) return void(Pi = Xi);
              throw new RangeError(`Unrecognized record size: ${gi}`)
            }
            let ji, ni, Vi = vi[Xi],
              Ei = Ti - ii;
            if (qi - Ti <= Wi && (ni = Oi(Ii.pos - ui, mi))) {
              let ui = new Uint16Array(ni.size - ni.skip),
                Ui = Ii.pos - ni.size,
                ei = ui.length;
              for (; Ii.pos > Ui;) ei = ti(ni.start, ui, ei);
              ji = new Qi(ui, qi - ni.start, Ri), Ei = ni.start - ii
            } else {
              let ii = Ii.pos - gi;
              Ii.next();
              let ui = [],
                Ui = [],
                ei = Xi >= Gi ? Xi : -1,
                Ri = 0,
                mi = qi;
              for (; Ii.pos > ii;) ei >= 0 && Ii.id == ei && Ii.size >= 0 ? (Ii.end <= mi - Wi && (di(ui, Ui, Ti, Ri, Ii.end, mi, ei, ri, ki), Ri = ui.length, mi = Ii.end), Ii.next()) : Zi > 2500 ? zi(Ti, ii, ui, Ui) : Di(Ti, ii, ui, Ui, ei, Zi + 1);
              if (ei >= 0 && Ri > 0 && Ri < ui.length && di(ui, Ui, Ti, Ri, Ti, mi, ei, ri, ki), ui.reverse(), Ui.reverse(), ei > -1 && Ri > 0) {
                let ii = Yi(Vi, ki);
                ji = Hi(Vi, ui, Ui, 0, ui.length, 0, qi - Ti, ii, ii)
              } else ji = si(Vi, ui, Ui, qi - Ti, ri - qi, ki)
            }
            Ui.push(ji), ei.push(Ei)
          }

          function zi(ii, ui, Ui, ei) {
            let mi = [],
              li = 0,
              Gi = -1;
            for (; Ii.pos > ui;) {
              let {
                id: ii,
                start: ui,
                end: Ui,
                size: ei
              } = Ii;
              if (ei > 4) Ii.next();
              else {
                if (Gi > -1 && ui < Gi) break;
                Gi < 0 && (Gi = Ui - Wi), mi.push(ii, ui, Ui), li++, Ii.next()
              }
            }
            if (li) {
              let ui = new Uint16Array(4 * li),
                Wi = mi[mi.length - 2];
              for (let ii = mi.length - 3, Ui = 0; ii >= 0; ii -= 3) ui[Ui++] = mi[ii], ui[Ui++] = mi[ii + 1] - Wi, ui[Ui++] = mi[ii + 2] - Wi, ui[Ui++] = Ui;
              Ui.push(new Qi(ui, mi[2] - Wi, Ri)), ei.push(Wi - ii)
            }
          }

          function Yi(ii, ui) {
            return (Ui, ei, Ri) => {
              let Wi, li, Gi = 0,
                Ii = Ui.length - 1;
              if (Ii >= 0 && (Wi = Ui[Ii]) instanceof Zi) {
                if (!Ii && Wi.type == ii && Wi.length == Ri) return Wi;
                (li = Wi.prop(mi.lookAhead)) && (Gi = ei[Ii] + Wi.length + li)
              }
              return si(ii, Ui, ei, Ri, Gi, ui)
            }
          }

          function di(ii, ui, Ui, ei, Wi, mi, li, Gi, Ii) {
            let vi = [],
              Si = [];
            for (; ii.length > ei;) vi.push(ii.pop()), Si.push(ui.pop() + Ui - Wi);
            ii.push(si(Ri.types[li], vi, Si, mi - Wi, Gi - mi, Ii)), ui.push(Wi - Ui)
          }

          function si(ii, ui, Ui, ei, Ri, Wi, li) {
            if (Wi) {
              let ii = [mi.contextHash, Wi];
              li = li ? [ii].concat(li) : [ii]
            }
            if (Ri > 25) {
              let ii = [mi.lookAhead, Ri];
              li = li ? [ii].concat(li) : [ii]
            }
            return new Zi(ii, ui, Ui, ei, li)
          }

          function Oi(ii, ui) {
            let Ui = Ii.fork(),
              ei = 0,
              Ri = 0,
              mi = 0,
              li = Ui.end - Wi,
              vi = {
                size: 0,
                start: 0,
                skip: 0
              };
            ii: for (let Wi = Ui.pos - ii; Ui.pos > Wi;) {
              let ii = Ui.size;
              if (Ui.id == ui && ii >= 0) {
                vi.size = ei, vi.start = Ri, vi.skip = mi, mi += 4, ei += 4, Ui.next();
                continue
              }
              let Ii = Ui.pos - ii;
              if (ii < 0 || Ii < Wi || Ui.start < li) break;
              let Si = Ui.id >= Gi ? 4 : 0,
                Pi = Ui.start;
              for (Ui.next(); Ui.pos > Ii;) {
                if (Ui.size < 0) {
                  if (-3 != Ui.size && -4 != Ui.size) break ii;
                  Si += 4
                } else Ui.id >= Gi && (Si += 4);
                Ui.next()
              }
              Ri = Pi, ei += ii, mi += Si
            }
            return (ui < 0 || ei == ii) && (vi.size = ei, vi.start = Ri, vi.skip = mi), vi.size > 4 ? vi : void 0
          }

          function ti(ii, ui, Ui) {
            let {
              id: ei,
              start: Ri,
              end: Wi,
              size: mi
            } = Ii;
            if (Ii.next(), mi >= 0 && ei < Gi) {
              let li = Ui;
              if (mi > 4) {
                let ei = Ii.pos - (mi - 4);
                for (; Ii.pos > ei;) Ui = ti(ii, ui, Ui)
              }
              ui[--Ui] = li, ui[--Ui] = Wi - ii, ui[--Ui] = Ri - ii, ui[--Ui] = ei
            } else - 3 == mi ? Si = ei : -4 == mi && (Pi = ei);
            return Ui
          }
          let Ti = [],
            qi = [];
          for (; Ii.pos > 0;) Di(ii.start || 0, ii.bufferStart || 0, Ti, qi, -1, 0);
          let gi = null !== (ui = ii.length) && void 0 !== ui ? ui : Ti.length ? qi[0] + Ti[0].length : 0;
          return new Zi(vi[ii.topID], Ti.reverse(), qi.reverse(), gi)
        }(ii)
      }
    }
    Zi.empty = new Zi(Ii.none, [], [], 0);
    class Xi {
      constructor(ii, ui) {
        this.buffer = ii, this.index = ui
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
        return new Xi(this.buffer, this.index)
      }
    }
    class Qi {
      constructor(ii, ui, Ui) {
        this.buffer = ii, this.length = ui, this.set = Ui
      }
      get type() {
        return Ii.none
      }
      toString() {
        let ii = [];
        for (let ui = 0; ui < this.buffer.length;) ii.push(this.childString(ui)), ui = this.buffer[ui + 3];
        return ii.join(",")
      }
      childString(ii) {
        let ui = this.buffer[ii],
          Ui = this.buffer[ii + 3],
          ei = this.set.types[ui],
          Ri = ei.name;
        if (/\W/.test(Ri) && !ei.isError && (Ri = JSON.stringify(Ri)), Ui == (ii += 4)) return Ri;
        let Wi = [];
        for (; ii < Ui;) Wi.push(this.childString(ii)), ii = this.buffer[ii + 3];
        return Ri + "(" + Wi.join(",") + ")"
      }
      findChild(ii, ui, Ui, ei, Ri) {
        let {
          buffer: Wi
        } = this, mi = -1;
        for (let li = ii; li != ui && !(zi(Ri, ei, Wi[li + 1], Wi[li + 2]) && (mi = li, Ui > 0)); li = Wi[li + 3]);
        return mi
      }
      slice(ii, ui, Ui) {
        let ei = this.buffer,
          Ri = new Uint16Array(ui - ii),
          Wi = 0;
        for (let mi = ii, li = 0; mi < ui;) {
          Ri[li++] = ei[mi++], Ri[li++] = ei[mi++] - Ui;
          let ui = Ri[li++] = ei[mi++] - Ui;
          Ri[li++] = ei[mi++] - ii, Wi = Math.max(Wi, ui)
        }
        return new Qi(Ri, Wi, this.set)
      }
    }

    function zi(ii, ui, Ui, ei) {
      switch (ii) {
        case -2:
          return Ui < ui;
        case -1:
          return ei >= ui && Ui < ui;
        case 0:
          return Ui < ui && ei > ui;
        case 1:
          return Ui <= ui && ei > ui;
        case 2:
          return ei > ui;
        case 4:
          return !0
      }
    }

    function Yi(ii, ui, Ui, ei) {
      for (var Ri; ii.from == ii.to || (Ui < 1 ? ii.from >= ui : ii.from > ui) || (Ui > -1 ? ii.to <= ui : ii.to < ui);) {
        let ui = !ei && ii instanceof si && ii.index < 0 ? null : ii.parent;
        if (!ui) return ii;
        ii = ui
      }
      let Wi = ei ? 0 : Di.IgnoreOverlays;
      if (ei)
        for (let mi = ii, li = mi.parent; li; mi = li, li = mi.parent) mi instanceof si && mi.index < 0 && (null === (Ri = li.enter(ui, Ui, Wi)) || void 0 === Ri ? void 0 : Ri.from) != mi.from && (ii = li);
      for (;;) {
        let ei = ii.enter(ui, Ui, Wi);
        if (!ei) return ii;
        ii = ei
      }
    }
    class di {
      cursor() {
        return new ki(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ii) {
        let ui = Oi(this, ii, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return ui.length ? ui[0] : null
      }
      getChildren(ii) {
        return Oi(this, ii, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ii) {
        return Yi(this, ii, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ii) {
        return Yi(this, ii, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ii) {
        return ti(this.parent, ii)
      }
      enterUnfinishedNodesBefore(ii) {
        let ui = this.childBefore(ii),
          Ui = this;
        for (; ui;) {
          let ii = ui.lastChild;
          if (!ii || ii.to != ui.to) break;
          ii.type.isError && ii.from == ii.to ? (Ui = ui, ui = ii.prevSibling) : ui = ii
        }
        return Ui
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class si extends di {
      constructor(ii, ui, Ui, ei) {
        super(), this._tree = ii, this.from = ui, this.index = Ui, this._parent = ei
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
      nextChild(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Wi = this;;) {
          for (let {
              children: mi,
              positions: Gi
            } = Wi._tree, Ii = ui > 0 ? mi.length : -1; ii != Ii; ii += ui) {
            let Ii, vi = mi[ii],
              Si = Gi[ii] + Wi.from;
            if (Ri & Di.EnterBracketed && vi instanceof Zi && (Ii = li.get(vi)) && !Ii.overlay && Ii.bracketed && Ui >= Si && Ui <= Si + vi.length || zi(ei, Ui, Si, Si + vi.length))
              if (vi instanceof Qi) {
                if (Ri & Di.ExcludeBuffers) continue;
                let mi = vi.findChild(0, vi.buffer.length, ui, Ui - Si, ei);
                if (mi > -1) return new qi(new Ti(Wi, vi, ii, Si), null, mi)
              } else if (Ri & Di.IncludeAnonymous || !vi.type.isAnonymous || ji(vi)) {
              let mi;
              if (!(Ri & Di.IgnoreMounts) && (mi = li.get(vi)) && !mi.overlay) return new si(mi.tree, Si, ii, Wi);
              let Gi = new si(vi, Si, ii, Wi);
              return Ri & Di.IncludeAnonymous || !Gi.type.isAnonymous ? Gi : Gi.nextChild(ui < 0 ? vi.children.length - 1 : 0, ui, Ui, ei, Ri)
            }
          }
          if (Ri & Di.IncludeAnonymous || !Wi.type.isAnonymous) return null;
          if (ii = Wi.index >= 0 ? Wi.index + ui : ui < 0 ? -1 : Wi._parent._tree.children.length, Wi = Wi._parent, !Wi) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(ii) {
        return this.nextChild(0, 1, ii, 2)
      }
      childBefore(ii) {
        return this.nextChild(this._tree.children.length - 1, -1, ii, -2)
      }
      prop(ii) {
        return this._tree.prop(ii)
      }
      enter(ii, ui) {
        let Ui, ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(ei & Di.IgnoreOverlays) && (Ui = li.get(this._tree)) && Ui.overlay) {
          let Ri = ii - this.from,
            Wi = ei & Di.EnterBracketed && Ui.bracketed;
          for (let {
              from: ii,
              to: ei
            }
            of Ui.overlay)
            if ((ui > 0 || Wi ? ii <= Ri : ii < Ri) && (ui < 0 || Wi ? ei >= Ri : ei > Ri)) return new si(Ui.tree, Ui.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ii, ui, ei)
      }
      nextSignificantParent() {
        let ii = this;
        for (; ii.type.isAnonymous && ii._parent;) ii = ii._parent;
        return ii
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

    function Oi(ii, ui, Ui, ei) {
      let Ri = ii.cursor(),
        Wi = [];
      if (!Ri.firstChild()) return Wi;
      if (null != Ui)
        for (let mi = !1; !mi;)
          if (mi = Ri.type.is(Ui), !Ri.nextSibling()) return Wi;
      for (;;) {
        if (null != ei && Ri.type.is(ei)) return Wi;
        if (Ri.type.is(ui) && Wi.push(Ri.node), !Ri.nextSibling()) return null == ei ? Wi : []
      }
    }

    function ti(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ui.length - 1;
      for (let ei = ii; Ui >= 0; ei = ei.parent) {
        if (!ei) return !1;
        if (!ei.type.isAnonymous) {
          if (ui[Ui] && ui[Ui] != ei.name) return !1;
          Ui--
        }
      }
      return !0
    }
    class Ti {
      constructor(ii, ui, Ui, ei) {
        this.parent = ii, this.buffer = ui, this.index = Ui, this.start = ei
      }
    }
    class qi extends di {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ii, ui, Ui) {
        super(), this.context = ii, this._parent = ui, this.index = Ui, this.type = ii.buffer.set.types[ii.buffer.buffer[Ui]]
      }
      child(ii, ui, Ui) {
        let {
          buffer: ei
        } = this.context, Ri = ei.findChild(this.index + 4, ei.buffer[this.index + 3], ii, ui - this.context.start, Ui);
        return Ri < 0 ? null : new qi(this.context, this, Ri)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(ii) {
        return this.child(1, ii, 2)
      }
      childBefore(ii) {
        return this.child(-1, ii, -2)
      }
      prop(ii) {
        return this.type.prop(ii)
      }
      enter(ii, ui) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Di.ExcludeBuffers) return null;
        let {
          buffer: Ui
        } = this.context, ei = Ui.findChild(this.index + 4, Ui.buffer[this.index + 3], ui > 0 ? 1 : -1, ii - this.context.start, ui);
        return ei < 0 ? null : new qi(this.context, this, ei)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(ii) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + ii, ii, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: ii
        } = this.context, ui = ii.buffer[this.index + 3];
        return ui < (this._parent ? ii.buffer[this._parent.index + 3] : ii.buffer.length) ? new qi(this.context, this._parent, ui) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ii
        } = this.context, ui = this._parent ? this._parent.index + 4 : 0;
        return this.index == ui ? this.externalSibling(-1) : new qi(this.context, this._parent, ii.findChild(ui, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ii = [],
          ui = [],
          {
            buffer: Ui
          } = this.context,
          ei = this.index + 4,
          Ri = Ui.buffer[this.index + 3];
        if (Ri > ei) {
          let Wi = Ui.buffer[this.index + 1];
          ii.push(Ui.slice(ei, Ri, Wi)), ui.push(0)
        }
        return new Zi(this.type, ii, ui, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function gi(ii) {
      if (!ii.length) return null;
      let ui = 0,
        Ui = ii[0];
      for (let Wi = 1; Wi < ii.length; Wi++) {
        let ei = ii[Wi];
        (ei.from > Ui.from || ei.to < Ui.to) && (Ui = ei, ui = Wi)
      }
      let ei = Ui instanceof si && Ui.index < 0 ? null : Ui.parent,
        Ri = ii.slice();
      return ei ? Ri[ui] = ei : Ri.splice(ui, 1), new ri(Ri, Ui)
    }
    class ri {
      constructor(ii, ui) {
        this.heads = ii, this.node = ui
      }
      get next() {
        return gi(this.heads)
      }
    }
    class ki {
      get name() {
        return this.type.name
      }
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = ui & ~Di.EnterBracketed, ii instanceof si) this.yieldNode(ii);
        else {
          this._tree = ii.context.parent, this.buffer = ii.context;
          for (let ui = ii._parent; ui; ui = ui._parent) this.stack.unshift(ui.index);
          this.bufferNode = ii, this.yieldBuf(ii.index)
        }
      }
      yieldNode(ii) {
        return !!ii && (this._tree = ii, this.type = ii.type, this.from = ii.from, this.to = ii.to, !0)
      }
      yieldBuf(ii, ui) {
        this.index = ii;
        let {
          start: Ui,
          buffer: ei
        } = this.buffer;
        return this.type = ui || ei.set.types[ei.buffer[ii]], this.from = Ui + ei.buffer[ii + 1], this.to = Ui + ei.buffer[ii + 2], !0
      }
      yield(ii) {
        return !!ii && (ii instanceof si ? (this.buffer = null, this.yieldNode(ii)) : (this.buffer = ii.context, this.yieldBuf(ii.index, ii.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ii, ui, Ui) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ii < 0 ? this._tree._tree.children.length - 1 : 0, ii, ui, Ui, this.mode));
        let {
          buffer: ei
        } = this.buffer, Ri = ei.findChild(this.index + 4, ei.buffer[this.index + 3], ii, ui - this.buffer.start, Ui);
        return !(Ri < 0) && (this.stack.push(this.index), this.yieldBuf(Ri))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(ii) {
        return this.enterChild(1, ii, 2)
      }
      childBefore(ii) {
        return this.enterChild(-1, ii, -2)
      }
      enter(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Ui & Di.ExcludeBuffers) && this.enterChild(1, ii, ui) : this.yield(this._tree.enter(ii, ui, Ui))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Di.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ii = this.mode & Di.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ii)
      }
      sibling(ii) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ii, ii, 0, 4, this.mode));
        let {
          buffer: ui
        } = this.buffer, Ui = this.stack.length - 1;
        if (ii < 0) {
          let ii = Ui < 0 ? 0 : this.stack[Ui] + 4;
          if (this.index != ii) return this.yieldBuf(ui.findChild(ii, this.index, -1, 0, 4))
        } else {
          let ii = ui.buffer[this.index + 3];
          if (ii < (Ui < 0 ? ui.buffer.length : ui.buffer[this.stack[Ui] + 3])) return this.yieldBuf(ii)
        }
        return Ui < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ii, ii, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ii) {
        let ui, Ui, {
          buffer: ei
        } = this;
        if (ei) {
          if (ii > 0) {
            if (this.index < ei.buffer.buffer.length) return !1
          } else
            for (let ii = 0; ii < this.index; ii++)
              if (ei.buffer.buffer[ii + 3] < this.index) return !1;
          ({
            index: ui,
            parent: Ui
          } = ei)
        } else({
          index: ui,
          _parent: Ui
        } = this._tree);
        for (; Ui;
          ({
            index: ui,
            _parent: Ui
          } = Ui))
          if (ui > -1)
            for (let ei = ui + ii, Ri = ii < 0 ? -1 : Ui._tree.children.length; ei != Ri; ei += ii) {
              let ii = Ui._tree.children[ei];
              if (this.mode & Di.IncludeAnonymous || ii instanceof Qi || !ii.type.isAnonymous || ji(ii)) return !1
            }
        return !0
      }
      move(ii, ui) {
        if (ui && this.enterChild(ii, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(ii)) return !0;
          if (this.atLastNode(ii) || !this.parent()) return !1
        }
      }
      next() {
        let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, ii)
      }
      prev() {
        let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, ii)
      }
      moveTo(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (ui < 1 ? this.from >= ii : this.from > ii) || (ui > -1 ? this.to <= ii : this.to < ii)) && this.parent(););
        for (; this.enterChild(1, ii, ui););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ii = this.bufferNode,
          ui = null,
          Ui = 0;
        if (ii && ii.context == this.buffer) ii: for (let ei = this.index, Ri = this.stack.length; Ri >= 0;) {
          for (let Wi = ii; Wi; Wi = Wi._parent)
            if (Wi.index == ei) {
              if (ei == this.index) return Wi;
              ui = Wi, Ui = Ri + 1;
              break ii
            } ei = this.stack[--Ri]
        }
        for (let ei = Ui; ei < this.stack.length; ei++) ui = new qi(this.buffer, ui, this.stack[ei]);
        return this.bufferNode = new qi(this.buffer, ui, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ii, ui) {
        for (let Ui = 0;;) {
          let ei = !1;
          if (this.type.isAnonymous || !1 !== ii(this)) {
            if (this.firstChild()) {
              Ui++;
              continue
            }
            this.type.isAnonymous || (ei = !0)
          }
          for (;;) {
            if (ei && ui && ui(this), ei = this.type.isAnonymous, !Ui) return;
            if (this.nextSibling()) break;
            this.parent(), Ui--, ei = !0
          }
        }
      }
      matchContext(ii) {
        if (!this.buffer) return ti(this.node.parent, ii);
        let {
          buffer: ui
        } = this.buffer, {
          types: Ui
        } = ui.set;
        for (let ei = ii.length - 1, Ri = this.stack.length - 1; ei >= 0; Ri--) {
          if (Ri < 0) return ti(this._tree, ii, ei);
          let Wi = Ui[ui.buffer[this.stack[Ri]]];
          if (!Wi.isAnonymous) {
            if (ii[ei] && ii[ei] != Wi.name) return !1;
            ei--
          }
        }
        return !0
      }
    }

    function ji(ii) {
      return ii.children.some((ii => ii instanceof Qi || !ii.type.isAnonymous || ji(ii)))
    }
    const ni = new WeakMap;

    function Vi(ii, ui) {
      if (!ii.isAnonymous || ui instanceof Qi || ui.type != ii) return 1;
      let Ui = ni.get(ui);
      if (null == Ui) {
        Ui = 1;
        for (let ei of ui.children) {
          if (ei.type != ii || !(ei instanceof Zi)) {
            Ui = 1;
            break
          }
          Ui += Vi(ii, ei)
        }
        ni.set(ui, Ui)
      }
      return Ui
    }

    function Hi(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
      let Ii = 0;
      for (let Di = ei; Di < Ri; Di++) Ii += Vi(ii, ui[Di]);
      let vi = Math.ceil(1.5 * Ii / 8),
        Si = [],
        Pi = [];
      return function ui(Ui, ei, Ri, mi, li) {
        for (let Ii = Ri; Ii < mi;) {
          let Ri = Ii,
            Di = ei[Ii],
            Zi = Vi(ii, Ui[Ii]);
          for (Ii++; Ii < mi; Ii++) {
            let ui = Vi(ii, Ui[Ii]);
            if (Zi + ui >= vi) break;
            Zi += ui
          }
          if (Ii == Ri + 1) {
            if (Zi > vi) {
              let ii = Ui[Ri];
              ui(ii.children, ii.positions, 0, ii.children.length, ei[Ri] + li);
              continue
            }
            Si.push(Ui[Ri])
          } else {
            let ui = ei[Ii - 1] + Ui[Ii - 1].length - Di;
            Si.push(Hi(ii, Ui, ei, Ri, Ii, Di, ui, null, Gi))
          }
          Pi.push(Di + li - Wi)
        }
      }(ui, Ui, ei, Ri, 0), (li || Gi)(Si, Pi, mi)
    }
    class Ei {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ii, ui, Ui) {
        let ei = this.map.get(ii);
        ei || this.map.set(ii, ei = new Map), ei.set(ui, Ui)
      }
      getBuffer(ii, ui) {
        let Ui = this.map.get(ii);
        return Ui && Ui.get(ui)
      }
      set(ii, ui) {
        ii instanceof qi ? this.setBuffer(ii.context.buffer, ii.index, ui) : ii instanceof si && this.map.set(ii.tree, ui)
      }
      get(ii) {
        return ii instanceof qi ? this.getBuffer(ii.context.buffer, ii.index) : ii instanceof si ? this.map.get(ii.tree) : void 0
      }
      cursorSet(ii, ui) {
        ii.buffer ? this.setBuffer(ii.buffer.buffer, ii.index, ui) : this.map.set(ii.tree, ui)
      }
      cursorGet(ii) {
        return ii.buffer ? this.getBuffer(ii.buffer.buffer, ii.index) : this.map.get(ii.tree)
      }
    }
    class fi {
      constructor(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Wi = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ii, this.to = ui, this.tree = Ui, this.offset = ei, this.open = (Ri ? 1 : 0) | (Wi ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ei = [new fi(0, ii.length, ii, 0, !1, Ui)];
        for (let Ri of ui) Ri.to > ii.length && ei.push(Ri);
        return ei
      }
      static applyChanges(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!ui.length) return ii;
        let ei = [],
          Ri = 1,
          Wi = ii.length ? ii[0] : null;
        for (let mi = 0, li = 0, Gi = 0;; mi++) {
          let Ii = mi < ui.length ? ui[mi] : null,
            vi = Ii ? Ii.fromA : 1e9;
          if (vi - li >= Ui)
            for (; Wi && Wi.from < vi;) {
              let ui = Wi;
              if (li >= ui.from || vi <= ui.to || Gi) {
                let ii = Math.max(ui.from, li) - Gi,
                  Ui = Math.min(ui.to, vi) - Gi;
                ui = ii >= Ui ? null : new fi(ii, Ui, ui.tree, ui.offset + Gi, mi > 0, !!Ii)
              }
              if (ui && ei.push(ui), Wi.to > vi) break;
              Wi = Ri < ii.length ? ii[Ri++] : null
            }
          if (!Ii) break;
          li = Ii.toA, Gi = Ii.toA - Ii.toB
        }
        return ei
      }
    }
    class Ni {
      startParse(ii, ui, Ui) {
        return "string" == typeof ii && (ii = new yi(ii)), Ui = Ui ? Ui.length ? Ui.map((ii => new Wi(ii.from, ii.to))) : [new Wi(0, 0)] : [new Wi(0, ii.length)], this.createParse(ii, ui || [], Ui)
      }
      parse(ii, ui, Ui) {
        let ei = this.startParse(ii, ui, Ui);
        for (;;) {
          let ii = ei.advance();
          if (ii) return ii
        }
      }
    }
    class yi {
      constructor(ii) {
        this.string = ii
      }
      get length() {
        return this.string.length
      }
      chunk(ii) {
        return this.string.slice(ii)
      }
      get lineChunks() {
        return !1
      }
      read(ii, ui) {
        return this.string.slice(ii, ui)
      }
    }
    new mi({
      perNode: !0
    })
  },
  54783: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi,
      d: () => Gi,
      g: () => Si,
      k: () => ni
    });
    var ei = Ui(54781);
    let Ri = 0;
    class Wi {
      constructor(ii, ui, Ui, ei) {
        this.name = ii, this.set = ui, this.base = Ui, this.modified = ei, this.id = Ri++
      }
      toString() {
        let {
          name: ii
        } = this;
        for (let ui of this.modified) ui.name && (ii = `${ui.name}(${ii})`);
        return ii
      }
      static define(ii, ui) {
        let Ui = "string" == typeof ii ? ii : "?";
        if (ii instanceof Wi && (ui = ii), null === ui || void 0 === ui ? void 0 : ui.base) throw new Error("Can not derive from a modified tag");
        let ei = new Wi(Ui, [], null, []);
        if (ei.set.push(ei), ui)
          for (let Ri of ui.set) ei.set.push(Ri);
        return ei
      }
      static defineModifier(ii) {
        let ui = new li(ii);
        return ii => ii.modified.indexOf(ui) > -1 ? ii : li.get(ii.base || ii, ii.modified.concat(ui).sort(((ii, ui) => ii.id - ui.id)))
      }
    }
    let mi = 0;
    class li {
      constructor(ii) {
        this.name = ii, this.instances = [], this.id = mi++
      }
      static get(ii, ui) {
        if (!ui.length) return ii;
        let Ui = ui[0].instances.find((Ui => {
          return Ui.base == ii && (ei = ui, Ri = Ui.modified, ei.length == Ri.length && ei.every(((ii, ui) => ii == Ri[ui])));
          var ei, Ri
        }));
        if (Ui) return Ui;
        let ei = [],
          Ri = new Wi(ii.name, ei, ii, ui);
        for (let Wi of ui) Wi.instances.push(Ri);
        let mi = function(ii) {
          let ui = [
            []
          ];
          for (let Ui = 0; Ui < ii.length; Ui++)
            for (let ei = 0, Ri = ui.length; ei < Ri; ei++) ui.push(ui[ei].concat(ii[Ui]));
          return ui.sort(((ii, ui) => ui.length - ii.length))
        }(ui);
        for (let Wi of ii.set)
          if (!Wi.modified.length)
            for (let ii of mi) ei.push(li.get(Wi, ii));
        return Ri
      }
    }

    function Gi(ii) {
      let ui = Object.create(null);
      for (let Ui in ii) {
        let ei = ii[Ui];
        Array.isArray(ei) || (ei = [ei]);
        for (let ii of Ui.split(" "))
          if (ii) {
            let Ui = [],
              Ri = 2,
              Wi = ii;
            for (let ui = 0;;) {
              if ("..." == Wi && ui > 0 && ui + 3 == ii.length) {
                Ri = 1;
                break
              }
              let ei = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Wi);
              if (!ei) throw new RangeError("Invalid path: " + ii);
              if (Ui.push("*" == ei[0] ? "" : '"' == ei[0][0] ? JSON.parse(ei[0]) : ei[0]), ui += ei[0].length, ui == ii.length) break;
              let mi = ii[ui++];
              if (ui == ii.length && "!" == mi) {
                Ri = 0;
                break
              }
              if ("/" != mi) throw new RangeError("Invalid path: " + ii);
              Wi = ii.slice(ui)
            }
            let mi = Ui.length - 1,
              li = Ui[mi];
            if (!li) throw new RangeError("Invalid path: " + ii);
            let Gi = new vi(ei, Ri, mi > 0 ? Ui.slice(0, mi) : null);
            ui[li] = Gi.sort(ui[li])
          }
      }
      return Ii.add(ui)
    }
    const Ii = new ei.i({
      combine(ii, ui) {
        let Ui, ei, Ri;
        for (; ii || ui;) {
          if (!ii || ui && ii.depth >= ui.depth ? (Ri = ui, ui = ui.next) : (Ri = ii, ii = ii.next), Ui && Ui.mode == Ri.mode && !Ri.context && !Ui.context) continue;
          let Wi = new vi(Ri.tags, Ri.mode, Ri.context);
          Ui ? Ui.next = Wi : ei = Wi, Ui = Wi
        }
        return ei
      }
    });
    class vi {
      constructor(ii, ui, Ui, ei) {
        this.tags = ii, this.mode = ui, this.context = Ui, this.next = ei
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(ii) {
        return !ii || ii.depth < this.depth ? (this.next = ii, this) : (ii.next = this.sort(ii.next), ii)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function Si(ii, ui) {
      let Ui = Object.create(null);
      for (let Wi of ii)
        if (Array.isArray(Wi.tag))
          for (let ii of Wi.tag) Ui[ii.id] = Wi.class;
        else Ui[Wi.tag.id] = Wi.class;
      let {
        scope: ei,
        all: Ri = null
      } = ui || {};
      return {
        style: ii => {
          let ui = Ri;
          for (let ei of ii)
            for (let ii of ei.set) {
              let ei = Ui[ii.id];
              if (ei) {
                ui = ui ? ui + " " + ei : ei;
                break
              }
            }
          return ui
        },
        scope: ei
      }
    }

    function Pi(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ii.length,
        Wi = new Di(ei, Array.isArray(ui) ? ui : [ui], Ui);
      Wi.highlightRange(ii.cursor(), ei, Ri, "", Wi.highlighters), Wi.flush(Ri)
    }
    vi.empty = new vi([], 2, null);
    class Di {
      constructor(ii, ui, Ui) {
        this.at = ii, this.highlighters = ui, this.span = Ui, this.class = ""
      }
      startSpan(ii, ui) {
        ui != this.class && (this.flush(ii), ii > this.at && (this.at = ii), this.class = ui)
      }
      flush(ii) {
        ii > this.at && this.class && this.span(this.at, ii, this.class)
      }
      highlightRange(ii, ui, Ui, Ri, Wi) {
        let {
          type: mi,
          from: li,
          to: Gi
        } = ii;
        if (li >= Ui || Gi <= ui) return;
        mi.isTop && (Wi = this.highlighters.filter((ii => !ii.scope || ii.scope(mi))));
        let Si = Ri,
          Pi = function(ii) {
            let ui = ii.type.prop(Ii);
            for (; ui && ui.context && !ii.matchContext(ui.context);) ui = ui.next;
            return ui || null
          }(ii) || vi.empty,
          Di = function(ii, ui) {
            let Ui = null;
            for (let ei of ii) {
              let ii = ei.style(ui);
              ii && (Ui = Ui ? Ui + " " + ii : ii)
            }
            return Ui
          }(Wi, Pi.tags);
        if (Di && (Si && (Si += " "), Si += Di, 1 == Pi.mode && (Ri += (Ri ? " " : "") + Di)), this.startSpan(Math.max(ui, li), Si), Pi.opaque) return;
        let Zi = ii.tree && ii.tree.prop(ei.i.mounted);
        if (Zi && Zi.overlay) {
          let ei = ii.node.enter(Zi.overlay[0].from + li, 1),
            mi = this.highlighters.filter((ii => !ii.scope || ii.scope(Zi.tree.type))),
            Ii = ii.firstChild();
          for (let vi = 0, Pi = li;; vi++) {
            let Di = vi < Zi.overlay.length ? Zi.overlay[vi] : null,
              Xi = Di ? Di.from + li : Gi,
              Qi = Math.max(ui, Pi),
              zi = Math.min(Ui, Xi);
            if (Qi < zi && Ii)
              for (; ii.from < zi && (this.highlightRange(ii, Qi, zi, Ri, Wi), this.startSpan(Math.min(zi, ii.to), Si), !(ii.to >= Xi) && ii.nextSibling()););
            if (!Di || Xi > Ui) break;
            Pi = Di.to + li, Pi > ui && (this.highlightRange(ei.cursor(), Math.max(ui, Di.from + li), Math.min(Ui, Pi), "", mi), this.startSpan(Math.min(Ui, Pi), Si))
          }
          Ii && ii.parent()
        } else if (ii.firstChild()) {
          Zi && (Ri = "");
          do {
            if (!(ii.to <= ui)) {
              if (ii.from >= Ui) break;
              this.highlightRange(ii, ui, Ui, Ri, Wi), this.startSpan(Math.min(Ui, ii.to), Si)
            }
          } while (ii.nextSibling());
          ii.parent()
        }
      }
    }
    const Zi = Wi.define,
      Xi = Zi(),
      Qi = Zi(),
      zi = Zi(Qi),
      Yi = Zi(Qi),
      di = Zi(),
      si = Zi(di),
      Oi = Zi(di),
      ti = Zi(),
      Ti = Zi(ti),
      qi = Zi(),
      gi = Zi(),
      ri = Zi(),
      ki = Zi(ri),
      ji = Zi(),
      ni = {
        comment: Xi,
        lineComment: Zi(Xi),
        blockComment: Zi(Xi),
        docComment: Zi(Xi),
        name: Qi,
        variableName: Zi(Qi),
        typeName: zi,
        tagName: Zi(zi),
        propertyName: Yi,
        attributeName: Zi(Yi),
        className: Zi(Qi),
        labelName: Zi(Qi),
        namespace: Zi(Qi),
        macroName: Zi(Qi),
        literal: di,
        string: si,
        docString: Zi(si),
        character: Zi(si),
        attributeValue: Zi(si),
        number: Oi,
        integer: Zi(Oi),
        float: Zi(Oi),
        bool: Zi(di),
        regexp: Zi(di),
        escape: Zi(di),
        color: Zi(di),
        url: Zi(di),
        keyword: qi,
        self: Zi(qi),
        null: Zi(qi),
        atom: Zi(qi),
        unit: Zi(qi),
        modifier: Zi(qi),
        operatorKeyword: Zi(qi),
        controlKeyword: Zi(qi),
        definitionKeyword: Zi(qi),
        moduleKeyword: Zi(qi),
        operator: gi,
        derefOperator: Zi(gi),
        arithmeticOperator: Zi(gi),
        logicOperator: Zi(gi),
        bitwiseOperator: Zi(gi),
        compareOperator: Zi(gi),
        updateOperator: Zi(gi),
        definitionOperator: Zi(gi),
        typeOperator: Zi(gi),
        controlOperator: Zi(gi),
        punctuation: ri,
        separator: Zi(ri),
        bracket: ki,
        angleBracket: Zi(ki),
        squareBracket: Zi(ki),
        paren: Zi(ki),
        brace: Zi(ki),
        content: ti,
        heading: Ti,
        heading1: Zi(Ti),
        heading2: Zi(Ti),
        heading3: Zi(Ti),
        heading4: Zi(Ti),
        heading5: Zi(Ti),
        heading6: Zi(Ti),
        contentSeparator: Zi(ti),
        list: Zi(ti),
        quote: Zi(ti),
        emphasis: Zi(ti),
        strong: Zi(ti),
        link: Zi(ti),
        monospace: Zi(ti),
        strikethrough: Zi(ti),
        inserted: Zi(),
        deleted: Zi(),
        changed: Zi(),
        invalid: Zi(),
        meta: ji,
        documentMeta: Zi(ji),
        annotation: Zi(ji),
        processingInstruction: Zi(ji),
        definition: Wi.defineModifier("definition"),
        constant: Wi.defineModifier("constant"),
        function: Wi.defineModifier("function"),
        standard: Wi.defineModifier("standard"),
        local: Wi.defineModifier("local"),
        special: Wi.defineModifier("special")
      };
    for (let Vi in ni) {
      let ii = ni[Vi];
      ii instanceof Wi && (ii.name = Vi)
    }
    Si([{
      tag: ni.link,
      class: "tok-link"
    }, {
      tag: ni.heading,
      class: "tok-heading"
    }, {
      tag: ni.emphasis,
      class: "tok-emphasis"
    }, {
      tag: ni.strong,
      class: "tok-strong"
    }, {
      tag: ni.keyword,
      class: "tok-keyword"
    }, {
      tag: ni.atom,
      class: "tok-atom"
    }, {
      tag: ni.bool,
      class: "tok-bool"
    }, {
      tag: ni.url,
      class: "tok-url"
    }, {
      tag: ni.labelName,
      class: "tok-labelName"
    }, {
      tag: ni.inserted,
      class: "tok-inserted"
    }, {
      tag: ni.deleted,
      class: "tok-deleted"
    }, {
      tag: ni.literal,
      class: "tok-literal"
    }, {
      tag: ni.string,
      class: "tok-string"
    }, {
      tag: ni.number,
      class: "tok-number"
    }, {
      tag: [ni.regexp, ni.escape, ni.special(ni.string)],
      class: "tok-string2"
    }, {
      tag: ni.variableName,
      class: "tok-variableName"
    }, {
      tag: ni.local(ni.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: ni.definition(ni.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: ni.special(ni.variableName),
      class: "tok-variableName2"
    }, {
      tag: ni.definition(ni.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: ni.typeName,
      class: "tok-typeName"
    }, {
      tag: ni.namespace,
      class: "tok-namespace"
    }, {
      tag: ni.className,
      class: "tok-className"
    }, {
      tag: ni.macroName,
      class: "tok-macroName"
    }, {
      tag: ni.propertyName,
      class: "tok-propertyName"
    }, {
      tag: ni.operator,
      class: "tok-operator"
    }, {
      tag: ni.comment,
      class: "tok-comment"
    }, {
      tag: ni.meta,
      class: "tok-meta"
    }, {
      tag: ni.invalid,
      class: "tok-invalid"
    }, {
      tag: ni.punctuation,
      class: "tok-punctuation"
    }])
  },
  54793: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li.i,
      d: () => mi.s,
      f: () => mi.D,
      i: () => mi.G,
      j: () => li.m,
      l: () => hU,
      o: () => li.K,
      r: () => li.gb
    });
    var ei = Ui(1827),
      Ri = Ui(1825),
      Wi = Ui(80),
      mi = Ui(54751),
      li = Ui(54755),
      Gi = Ui(54776),
      Ii = Ui(54781);

    function vi(ii, ui) {
      return Ui => {
        let {
          state: ei,
          dispatch: Ri
        } = Ui;
        if (ei.readOnly) return !1;
        let Wi = ii(ui, ei);
        return !!Wi && (Ri(ei.update(Wi)), !0)
      }
    }
    const Si = vi(zi, 0),
      Pi = vi(Qi, 0),
      Di = vi(((ii, ui) => Qi(ii, ui, function(ii) {
        let ui = [];
        for (let Ui of ii.selection.IP) {
          let ei = ii.doc.lineAt(Ui.from),
            Ri = Ui.to <= ei.to ? ei : ii.doc.lineAt(Ui.to);
          Ri.from > ei.from && Ri.from == Ui.to && (Ri = Ui.to == ei.to + 1 ? ei : ii.doc.lineAt(Ui.to - 1));
          let Wi = ui.length - 1;
          Wi >= 0 && ui[Wi].to > ei.from ? ui[Wi].to = Ri.to : ui.push({
            from: ei.from + /^\s*/.exec(ei.text)[0].length,
            to: Ri.to
          })
        }
        return ui
      }(ui))), 0);

    function Zi(ii, ui) {
      let Ui = ii.languageDataAt("commentTokens", ui, 1);
      return Ui.length ? Ui[0] : {}
    }
    const Xi = 50;

    function Qi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ui.selection.IP,
        ei = Ui.map((ii => Zi(ui, ii.from).block));
      if (!ei.every((ii => ii))) return null;
      let Ri = Ui.map(((ii, Ui) => function(ii, ui, Ui, ei) {
        let Ri, Wi, {
            open: mi,
            close: li
          } = ui,
          Gi = ii.sliceDoc(Ui - Xi, Ui),
          Ii = ii.sliceDoc(ei, ei + Xi),
          vi = /\s*$/.exec(Gi)[0].length,
          Si = /^\s*/.exec(Ii)[0].length,
          Pi = Gi.length - vi;
        if (Gi.slice(Pi - mi.length, Pi) == mi && Ii.slice(Si, Si + li.length) == li) return {
          open: {
            pos: Ui - vi,
            margin: vi && 1
          },
          close: {
            pos: ei + Si,
            margin: Si && 1
          }
        };
        ei - Ui <= 2 * Xi ? Ri = Wi = ii.sliceDoc(Ui, ei) : (Ri = ii.sliceDoc(Ui, Ui + Xi), Wi = ii.sliceDoc(ei - Xi, ei));
        let Di = /^\s*/.exec(Ri)[0].length,
          Zi = /\s*$/.exec(Wi)[0].length,
          Qi = Wi.length - Zi - li.length;
        return Ri.slice(Di, Di + mi.length) == mi && Wi.slice(Qi, Qi + li.length) == li ? {
          open: {
            pos: Ui + Di + mi.length,
            margin: /\s/.test(Ri.charAt(Di + mi.length)) ? 1 : 0
          },
          close: {
            pos: ei - Zi - li.length,
            margin: /\s/.test(Wi.charAt(Qi - 1)) ? 1 : 0
          }
        } : null
      }(ui, ei[Ui], ii.from, ii.to)));
      if (2 != ii && !Ri.every((ii => ii))) return {
        changes: ui.changes(Ui.map(((ii, ui) => Ri[ui] ? [] : [{
          from: ii.from,
          insert: ei[ui].open + " "
        }, {
          from: ii.to,
          insert: " " + ei[ui].close
        }])))
      };
      if (1 != ii && Ri.some((ii => ii))) {
        let ii = [];
        for (let ui, Ui = 0; Ui < Ri.length; Ui++)
          if (ui = Ri[Ui]) {
            let Ri = ei[Ui],
              {
                open: Wi,
                close: mi
              } = ui;
            ii.push({
              from: Wi.pos - Ri.open.length,
              to: Wi.pos + Wi.margin
            }, {
              from: mi.pos - mi.margin,
              to: mi.pos + Ri.close.length
            })
          } return {
          changes: ii
        }
      }
      return null
    }

    function zi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ui.selection.IP,
        ei = [],
        Ri = -1;
      ii: for (let {
          from: Wi,
          to: mi
        }
        of Ui) {
        let ii, Ui = ei.length,
          li = 1e9;
        for (let Gi = Wi; Gi <= mi;) {
          let Ui = ui.doc.lineAt(Gi);
          if (void 0 == ii && (ii = Zi(ui, Ui.from).line, !ii)) continue ii;
          if (Ui.from > Ri && (Wi == mi || mi > Ui.from)) {
            Ri = Ui.from;
            let ui = /^\s*/.exec(Ui.text)[0].length,
              Wi = ui == Ui.length,
              mi = Ui.text.slice(ui, ui + ii.length) == ii ? ui : -1;
            ui < Ui.text.length && ui < li && (li = ui), ei.push({
              line: Ui,
              comment: mi,
              token: ii,
              indent: ui,
              empty: Wi,
              single: !1
            })
          }
          Gi = Ui.to + 1
        }
        if (li < 1e9)
          for (let ui = Ui; ui < ei.length; ui++) ei[ui].indent < ei[ui].line.text.length && (ei[ui].indent = li);
        ei.length == Ui + 1 && (ei[Ui].single = !0)
      }
      if (2 != ii && ei.some((ii => ii.comment < 0 && (!ii.empty || ii.single)))) {
        let ii = [];
        for (let {
            line: ui,
            token: Ri,
            indent: Wi,
            empty: mi,
            single: li
          }
          of ei) !li && mi || ii.push({
          from: ui.from + Wi,
          insert: Ri + " "
        });
        let Ui = ui.changes(ii);
        return {
          changes: Ui,
          selection: ui.selection.map(Ui, 1)
        }
      }
      if (1 != ii && ei.some((ii => ii.comment >= 0))) {
        let ii = [];
        for (let {
            line: ui,
            comment: Ui,
            token: Ri
          }
          of ei)
          if (Ui >= 0) {
            let ei = ui.from + Ui,
              Wi = ei + Ri.length;
            " " == ui.text[Wi - ui.from] && Wi++, ii.push({
              from: ei,
              to: Wi
            })
          } return {
          changes: ii
        }
      }
      return null
    }
    const Yi = mi.c.define(),
      di = mi.c.define(),
      si = mi.q.define(),
      Oi = mi.q.define({
        combine: ii => (0, mi.X)(ii, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ii, ui) => ui
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ii, ui) => (Ui, ei) => ii(Ui, ei) || ui(Ui, ei)
        })
      }),
      ti = mi.G.define({
        create: () => oi.empty,
        update(ii, ui) {
          let Ui = ui.state.facet(Oi),
            ei = ui.annotation(Yi);
          if (ei) {
            let Ri = ji.fromTransaction(ui, ei.selection),
              Wi = ei.side,
              mi = 0 == Wi ? ii.undone : ii.done;
            return mi = Ri ? ni(mi, mi.length, Ui.minDepth, Ri) : fi(mi, ui.startState.selection), new oi(0 == Wi ? ei.rest : mi, 0 == Wi ? mi : ei.rest)
          }
          let Ri = ui.annotation(di);
          if ("full" != Ri && "before" != Ri || (ii = ii.isolate()), !1 === ui.annotation(mi.M.addToHistory)) return ui.changes.empty ? ii : ii.addMapping(ui.changes.desc);
          let Wi = ji.fromTransaction(ui),
            li = ui.annotation(mi.M.time),
            Gi = ui.annotation(mi.M.userEvent);
          return Wi ? ii = ii.addChanges(Wi, li, Gi, Ui, ui) : ui.selection && (ii = ii.addSelection(ui.startState.selection, li, Gi, Ui.newGroupDelay)), "full" != Ri && "after" != Ri || (ii = ii.isolate()), ii
        },
        toJSON: ii => ({
          done: ii.done.map((ii => ii.toJSON())),
          undone: ii.undone.map((ii => ii.toJSON()))
        }),
        fromJSON: ii => new oi(ii.done.map(ji.fromJSON), ii.undone.map(ji.fromJSON))
      });

    function Ti(ii, ui) {
      return function(Ui) {
        let {
          state: ei,
          dispatch: Ri
        } = Ui;
        if (!ui && ei.readOnly) return !1;
        let Wi = ei.field(ti, !1);
        if (!Wi) return !1;
        let mi = Wi.pop(ii, ei, ui);
        return !!mi && (Ri(mi), !0)
      }
    }
    const qi = Ti(0, !1),
      gi = Ti(1, !1),
      ri = Ti(0, !0),
      ki = Ti(1, !0);
    class ji {
      constructor(ii, ui, Ui, ei, Ri) {
        this.changes = ii, this.effects = ui, this.mapped = Ui, this.startSelection = ei, this.selectionsAfter = Ri
      }
      setSelAfter(ii) {
        return new ji(this.changes, this.effects, this.mapped, this.startSelection, ii)
      }
      toJSON() {
        var ii, ui, Ui;
        return {
          changes: null === (ii = this.changes) || void 0 === ii ? void 0 : ii.toJSON(),
          mapped: null === (ui = this.mapped) || void 0 === ui ? void 0 : ui.toJSON(),
          startSelection: null === (Ui = this.startSelection) || void 0 === Ui ? void 0 : Ui.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ii => ii.toJSON()))
        }
      }
      static fromJSON(ii) {
        return new ji(ii.changes && mi.ChangeSet.fromJSON(ii.changes), [], ii.mapped && mi.e.fromJSON(ii.mapped), ii.startSelection && mi.k.fromJSON(ii.startSelection), ii.selectionsAfter.map(mi.k.fromJSON))
      }
      static fromTransaction(ii, ui) {
        let Ui = Hi;
        for (let ei of ii.startState.facet(si)) {
          let ui = ei(ii);
          ui.length && (Ui = Ui.concat(ui))
        }
        return !Ui.length && ii.changes.empty ? null : new ji(ii.changes.invert(ii.startState.doc), Ui, void 0, ui || ii.startState.selection, Hi)
      }
      static selection(ii) {
        return new ji(void 0, Hi, void 0, void 0, ii)
      }
    }

    function ni(ii, ui, Ui, ei) {
      let Ri = ui + 1 > Ui + 20 ? ui - Ui - 1 : 0,
        Wi = ii.slice(Ri, ui);
      return Wi.push(ei), Wi
    }

    function Vi(ii, ui) {
      return ii.length ? ui.length ? ii.concat(ui) : ii : ui
    }
    const Hi = [],
      Ei = 200;

    function fi(ii, ui) {
      if (ii.length) {
        let Ui = ii[ii.length - 1],
          ei = Ui.selectionsAfter.slice(Math.max(0, Ui.selectionsAfter.length - Ei));
        return ei.length && ei[ei.length - 1].eq(ui) ? ii : (ei.push(ui), ni(ii, ii.length - 1, 1e9, Ui.setSelAfter(ei)))
      }
      return [ji.selection([ui])]
    }

    function Ni(ii) {
      let ui = ii[ii.length - 1],
        Ui = ii.slice();
      return Ui[ii.length - 1] = ui.setSelAfter(ui.selectionsAfter.slice(0, ui.selectionsAfter.length - 1)), Ui
    }

    function yi(ii, ui) {
      if (!ii.length) return ii;
      let Ui = ii.length,
        ei = Hi;
      for (; Ui;) {
        let Ri = Ki(ii[Ui - 1], ui, ei);
        if (Ri.changes && !Ri.changes.empty || Ri.effects.length) {
          let ui = ii.slice(0, Ui);
          return ui[Ui - 1] = Ri, ui
        }
        ui = Ri.mapped, Ui--, ei = Ri.selectionsAfter
      }
      return ei.length ? [ji.selection(ei)] : Hi
    }

    function Ki(ii, ui, Ui) {
      let ei = Vi(ii.selectionsAfter.length ? ii.selectionsAfter.map((ii => ii.map(ui))) : Hi, Ui);
      if (!ii.changes) return ji.selection(ei);
      let Ri = ii.changes.map(ui),
        Wi = ui.mapDesc(ii.changes, !0),
        li = ii.mapped ? ii.mapped.composeDesc(Wi) : Wi;
      return new ji(Ri, mi.D.mapEffects(ii.effects, ui), li, ii.startSelection.map(Wi), ei)
    }
    const ci = /^(input\.type|delete)($|\.)/;
    class oi {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ii, this.undone = ui, this.prevTime = Ui, this.prevUserEvent = ei
      }
      isolate() {
        return this.prevTime ? new oi(this.done, this.undone) : this
      }
      addChanges(ii, ui, Ui, ei, Ri) {
        let Wi = this.done,
          li = Wi[Wi.length - 1];
        return Wi = li && li.changes && !li.changes.empty && ii.changes && (!Ui || ci.test(Ui)) && (!li.selectionsAfter.length && ui - this.prevTime < ei.newGroupDelay && ei.joinToEvent(Ri, function(ii, ui) {
          let Ui = [],
            ei = !1;
          return ii.iterChangedRanges(((ii, ui) => Ui.push(ii, ui))), ui.iterChangedRanges(((ii, ui, Ri, Wi) => {
            for (let mi = 0; mi < Ui.length;) {
              let ii = Ui[mi++],
                ui = Ui[mi++];
              Wi >= ii && Ri <= ui && (ei = !0)
            }
          })), ei
        }(li.changes, ii.changes)) || "input.type.compose" == Ui) ? ni(Wi, Wi.length - 1, ei.minDepth, new ji(ii.changes.compose(li.changes), Vi(mi.D.mapEffects(ii.effects, li.changes), li.effects), li.mapped, li.startSelection, Hi)) : ni(Wi, Wi.length, ei.minDepth, ii), new oi(Wi, Hi, ui, Ui)
      }
      addSelection(ii, ui, Ui, ei) {
        let Ri = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Hi;
        return Ri.length > 0 && ui - this.prevTime < ei && Ui == this.prevUserEvent && Ui && /^select($|\.)/.test(Ui) && (Wi = Ri[Ri.length - 1], mi = ii, Wi.IP.length == mi.IP.length && 0 === Wi.IP.filter(((ii, ui) => ii.empty != mi.IP[ui].empty)).length) ? this : new oi(fi(this.done, ii), this.undone, ui, Ui);
        var Wi, mi
      }
      addMapping(ii) {
        return new oi(yi(this.done, ii), yi(this.undone, ii), this.prevTime, this.prevUserEvent)
      }
      pop(ii, ui, Ui) {
        let ei = 0 == ii ? this.done : this.undone;
        if (0 == ei.length) return null;
        let Ri = ei[ei.length - 1],
          Wi = Ri.selectionsAfter[0] || (Ri.startSelection ? Ri.startSelection.map(Ri.changes.invertedDesc, 1) : ui.selection);
        if (Ui && Ri.selectionsAfter.length) return ui.update({
          selection: Ri.selectionsAfter[Ri.selectionsAfter.length - 1],
          annotations: Yi.of({
            side: ii,
            rest: Ni(ei),
            selection: Wi
          }),
          userEvent: 0 == ii ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Ri.changes) {
          let Ui = 1 == ei.length ? Hi : ei.slice(0, ei.length - 1);
          return Ri.mapped && (Ui = yi(Ui, Ri.mapped)), ui.update({
            changes: Ri.changes,
            selection: Ri.startSelection,
            effects: Ri.effects,
            annotations: Yi.of({
              side: ii,
              rest: Ui,
              selection: Wi
            }),
            filter: !1,
            userEvent: 0 == ii ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    oi.empty = new oi(Hi, Hi);
    const Fi = [{
      key: "Mod-z",
      run: qi,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: gi,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: gi,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: ri,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: ki,
      preventDefault: !0
    }];

    function xi(ii, ui) {
      return mi.k.create(ii.IP.map(ui), ii.mainIndex)
    }

    function ai(ii, ui) {
      return ii.update({
        selection: ui,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function Ai(ii, ui) {
      let {
        state: Ui,
        dispatch: ei
      } = ii, Ri = xi(Ui.selection, ui);
      return !Ri.eq(Ui.selection, !0) && (ei(ai(Ui, Ri)), !0)
    }

    function Mi(ii, ui) {
      return mi.k.cursor(ui ? ii.to : ii.from)
    }

    function bi(ii, ui) {
      return Ai(ii, (Ui => Ui.empty ? ii.moveByChar(Ui, ui) : Mi(Ui, ui)))
    }

    function Ji(ii) {
      return ii.textDirectionAt(ii.state.selection.main.head) == li.f.LTR
    }
    const wi = ii => bi(ii, !Ji(ii)),
      Bi = ii => bi(ii, Ji(ii));

    function Li(ii, ui) {
      return Ai(ii, (Ui => Ui.empty ? ii.moveByGroup(Ui, ui) : Mi(Ui, ui)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Ci(ii, ui, Ui) {
      if (ui.type.prop(Ui)) return !0;
      let ei = ui.to - ui.from;
      return ei && (ei > 2 || /[^\s,.;:]/.test(ii.sliceDoc(ui.from, ui.to))) || ui.firstChild
    }

    function iu(ii, ui, Ui) {
      let ei, Ri, Wi = (0, Gi.lb)(ii).resolveInner(ui.head),
        li = Ui ? Ii.i.closedBy : Ii.i.openedBy;
      for (let mi = ui.head;;) {
        let ui = Ui ? Wi.childAfter(mi) : Wi.childBefore(mi);
        if (!ui) break;
        Ci(ii, ui, li) ? Wi = ui : mi = Ui ? ui.to : ui.from
      }
      return Ri = Wi.type.prop(li) && (ei = Ui ? (0, Gi.Z)(ii, Wi.from, 1) : (0, Gi.Z)(ii, Wi.to, -1)) && ei.matched ? Ui ? ei.end.to : ei.end.from : Ui ? Wi.to : Wi.from, mi.k.cursor(Ri, Ui ? -1 : 1)
    }

    function uu(ii, ui) {
      return Ai(ii, (Ui => {
        if (!Ui.empty) return Mi(Ui, ui);
        let ei = ii.moveVertically(Ui, ui);
        return ei.head != Ui.head ? ei : ii.moveToLineBoundary(Ui, ui)
      }))
    }
    const Uu = ii => uu(ii, !1),
      eu = ii => uu(ii, !0);

    function Ru(ii) {
      let ui, Ui = ii.scrollDOM.clientHeight < ii.scrollDOM.scrollHeight - 2,
        ei = 0,
        Ri = 0;
      if (Ui) {
        for (let ui of ii.state.facet(li.i.scrollMargins)) {
          let Ui = ui(ii);
          (null === Ui || void 0 === Ui ? void 0 : Ui.top) && (ei = Math.max(null === Ui || void 0 === Ui ? void 0 : Ui.top, ei)), (null === Ui || void 0 === Ui ? void 0 : Ui.bottom) && (Ri = Math.max(null === Ui || void 0 === Ui ? void 0 : Ui.bottom, Ri))
        }
        ui = ii.scrollDOM.clientHeight - ei - Ri
      } else ui = (ii.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: ei,
        marginBottom: Ri,
        selfScroll: Ui,
        height: Math.max(ii.defaultLineHeight, ui - 5)
      }
    }

    function Wu(ii, ui) {
      let Ui, ei = Ru(ii),
        {
          state: Ri
        } = ii,
        Wi = xi(Ri.selection, (Ui => Ui.empty ? ii.moveVertically(Ui, ui, ei.height) : Mi(Ui, ui)));
      if (Wi.eq(Ri.selection)) return !1;
      if (ei.selfScroll) {
        let ui = ii.coordsAtPos(Ri.selection.main.head),
          mi = ii.scrollDOM.getBoundingClientRect(),
          Gi = mi.top + ei.marginTop,
          Ii = mi.bottom - ei.marginBottom;
        ui && ui.top > Gi && ui.bottom < Ii && (Ui = li.i.scrollIntoView(Wi.main.head, {
          y: "start",
          yMargin: ui.top - Gi
        }))
      }
      return ii.dispatch(ai(Ri, Wi), {
        effects: Ui
      }), !0
    }
    const mu = ii => Wu(ii, !1),
      lu = ii => Wu(ii, !0);

    function Gu(ii, ui, Ui) {
      let ei = ii.lineBlockAt(ui.head),
        Ri = ii.moveToLineBoundary(ui, Ui);
      if (Ri.head == ui.head && Ri.head != (Ui ? ei.to : ei.from) && (Ri = ii.moveToLineBoundary(ui, Ui, !1)), !Ui && Ri.head == ei.from && ei.length) {
        let Ui = /^\s*/.exec(ii.state.sliceDoc(ei.from, Math.min(ei.from + 100, ei.to)))[0].length;
        Ui && ui.head != ei.from + Ui && (Ri = mi.k.cursor(ei.from + Ui))
      }
      return Ri
    }

    function Iu(ii, ui, Ui) {
      let ei = !1,
        Ri = xi(ii.selection, (ui => {
          let Ri = (0, Gi.Z)(ii, ui.head, -1) || (0, Gi.Z)(ii, ui.head, 1) || ui.head > 0 && (0, Gi.Z)(ii, ui.head - 1, 1) || ui.head < ii.doc.length && (0, Gi.Z)(ii, ui.head + 1, -1);
          if (!Ri || !Ri.end) return ui;
          ei = !0;
          let Wi = Ri.start.from == ui.head ? Ri.end.to : Ri.end.from;
          return Ui ? mi.k.range(ui.anchor, Wi) : mi.k.cursor(Wi)
        }));
      return !!ei && (ui(ai(ii, Ri)), !0)
    }

    function vu(ii, ui) {
      let Ui = xi(ii.state.selection, (ii => {
        let Ui = ui(ii);
        return mi.k.range(ii.anchor, Ui.head, Ui.goalColumn, Ui.bidiLevel || void 0, Ui.assoc)
      }));
      return !Ui.eq(ii.state.selection) && (ii.dispatch(ai(ii.state, Ui)), !0)
    }

    function Su(ii, ui) {
      return vu(ii, (Ui => ii.moveByChar(Ui, ui)))
    }
    const Pu = ii => Su(ii, !Ji(ii)),
      Du = ii => Su(ii, Ji(ii));

    function Zu(ii, ui) {
      return vu(ii, (Ui => ii.moveByGroup(Ui, ui)))
    }

    function Xu(ii, ui) {
      return vu(ii, (Ui => ii.moveVertically(Ui, ui)))
    }
    const Qu = ii => Xu(ii, !1),
      zu = ii => Xu(ii, !0);

    function Yu(ii, ui) {
      return vu(ii, (Ui => ii.moveVertically(Ui, ui, Ru(ii).height)))
    }
    const du = ii => Yu(ii, !1),
      su = ii => Yu(ii, !0),
      Ou = ii => {
        let {
          state: ui,
          dispatch: Ui
        } = ii;
        return Ui(ai(ui, {
          anchor: 0
        })), !0
      },
      tu = ii => {
        let {
          state: ui,
          dispatch: Ui
        } = ii;
        return Ui(ai(ui, {
          anchor: ui.doc.length
        })), !0
      },
      Tu = ii => {
        let {
          state: ui,
          dispatch: Ui
        } = ii;
        return Ui(ai(ui, {
          anchor: ui.selection.main.anchor,
          head: 0
        })), !0
      },
      qu = ii => {
        let {
          state: ui,
          dispatch: Ui
        } = ii;
        return Ui(ai(ui, {
          anchor: ui.selection.main.anchor,
          head: ui.doc.length
        })), !0
      };

    function hu(ii, ui) {
      let {
        state: Ui
      } = ii, ei = Ui.selection, Ri = Ui.selection.IP.slice();
      for (let Wi of Ui.selection.IP) {
        let ei = Ui.doc.lineAt(Wi.head);
        if (ui ? ei.to < ii.state.doc.length : ei.from > 0)
          for (let Ui = Wi;;) {
            let Wi = ii.moveVertically(Ui, ui);
            if (Wi.head < ei.from || Wi.head > ei.to) {
              Ri.some((ii => ii.head == Wi.head)) || Ri.push(Wi);
              break
            }
            if (Wi.head == Ui.head) break;
            Ui = Wi
          }
      }
      return Ri.length != ei.IP.length && (ii.dispatch(ai(Ui, mi.k.create(Ri, Ri.length - 1))), !0)
    }

    function gu(ii, ui) {
      if (ii.state.readOnly) return !1;
      let Ui = "delete.selection",
        {
          state: ei
        } = ii,
        Ri = ei.changeByRange((ei => {
          let {
            from: Ri,
            to: Wi
          } = ei;
          if (Ri == Wi) {
            let mi = ui(ei);
            mi < Ri ? (Ui = "delete.backward", mi = ru(ii, mi, !1)) : mi > Ri && (Ui = "delete.forward", mi = ru(ii, mi, !0)), Ri = Math.min(Ri, mi), Wi = Math.max(Wi, mi)
          } else Ri = ru(ii, Ri, !1), Wi = ru(ii, Wi, !0);
          return Ri == Wi ? {
            range: ei
          } : {
            changes: {
              from: Ri,
              to: Wi
            },
            range: mi.k.cursor(Ri, Ri < ei.head ? -1 : 1)
          }
        }));
      return !Ri.changes.empty && (ii.dispatch(ei.update(Ri, {
        scrollIntoView: !0,
        userEvent: Ui,
        effects: "delete.selection" == Ui ? li.i.announce.of(ei.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function ru(ii, ui, Ui) {
      if (ii instanceof li.i)
        for (let ei of ii.state.facet(li.i.atomicRanges).map((ui => ui(ii)))) ei.between(ui, ui, ((ii, ei) => {
          ii < ui && ei > ui && (ui = Ui ? ei : ii)
        }));
      return ui
    }
    const ku = (ii, ui, Ui) => gu(ii, (ei => {
        let Ri, Wi, li = ei.from,
          {
            state: Ii
          } = ii,
          vi = Ii.doc.lineAt(li);
        if (Ui && !ui && li > vi.from && li < vi.from + 200 && !/[^ \t]/.test(Ri = vi.text.slice(0, li - vi.from))) {
          if ("\t" == Ri[Ri.length - 1]) return li - 1;
          let ii = (0, mi._)(Ri, Ii.tabSize) % (0, Gi.L)(Ii) || (0, Gi.L)(Ii);
          for (let ui = 0; ui < ii && " " == Ri[Ri.length - 1 - ui]; ui++) li--;
          Wi = li
        } else Wi = (0, mi.$)(vi.text, li - vi.from, ui, ui) + vi.from, Wi == li && vi.number != (ui ? Ii.doc.lines : 1) ? Wi += ui ? 1 : -1 : !ui && /[\ufe00-\ufe0f]/.test(vi.text.slice(Wi - vi.from, li - vi.from)) && (Wi = (0, mi.$)(vi.text, Wi - vi.from, !1, !1) + vi.from);
        return Wi
      })),
      ju = ii => ku(ii, !1, !0),
      nu = ii => ku(ii, !0, !1),
      Vu = (ii, ui) => gu(ii, (Ui => {
        let ei = Ui.head,
          {
            state: Ri
          } = ii,
          Wi = Ri.doc.lineAt(ei),
          li = Ri.charCategorizer(ei);
        for (let ii = null;;) {
          if (ei == (ui ? Wi.to : Wi.from)) {
            ei == Ui.head && Wi.number != (ui ? Ri.doc.lines : 1) && (ei += ui ? 1 : -1);
            break
          }
          let Gi = (0, mi.$)(Wi.text, ei - Wi.from, ui) + Wi.from,
            Ii = Wi.text.slice(Math.min(ei, Gi) - Wi.from, Math.max(ei, Gi) - Wi.from),
            vi = li(Ii);
          if (null != ii && vi != ii) break;
          " " == Ii && ei == Ui.head || (ii = vi), ei = Gi
        }
        return ei
      })),
      Hu = ii => Vu(ii, !1);

    function Eu(ii) {
      let ui = [],
        Ui = -1;
      for (let ei of ii.selection.IP) {
        let Ri = ii.doc.lineAt(ei.from),
          Wi = ii.doc.lineAt(ei.to);
        if (ei.empty || ei.to != Wi.from || (Wi = ii.doc.lineAt(ei.to - 1)), Ui >= Ri.number) {
          let ii = ui[ui.length - 1];
          ii.to = Wi.to, ii.IP.push(ei)
        } else ui.push({
          from: Ri.from,
          to: Wi.to,
          IP: [ei]
        });
        Ui = Wi.number + 1
      }
      return ui
    }

    function fu(ii, ui, Ui) {
      if (ii.readOnly) return !1;
      let ei = [],
        Ri = [];
      for (let Wi of Eu(ii)) {
        if (Ui ? Wi.to == ii.doc.length : 0 == Wi.from) continue;
        let ui = ii.doc.lineAt(Ui ? Wi.to + 1 : Wi.from - 1),
          li = ui.length + 1;
        if (Ui) {
          ei.push({
            from: Wi.to,
            to: ui.to
          }, {
            from: Wi.from,
            insert: ui.text + ii.lineBreak
          });
          for (let ui of Wi.IP) Ri.push(mi.k.range(Math.min(ii.doc.length, ui.anchor + li), Math.min(ii.doc.length, ui.head + li)))
        } else {
          ei.push({
            from: ui.from,
            to: Wi.from
          }, {
            from: Wi.to,
            insert: ii.lineBreak + ui.text
          });
          for (let ii of Wi.IP) Ri.push(mi.k.range(ii.anchor - li, ii.head - li))
        }
      }
      return !!ei.length && (ui(ii.update({
        changes: ei,
        scrollIntoView: !0,
        selection: mi.k.create(Ri, ii.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function Nu(ii, ui, Ui) {
      if (ii.readOnly) return !1;
      let ei = [];
      for (let Wi of Eu(ii)) Ui ? ei.push({
        from: Wi.from,
        insert: ii.doc.slice(Wi.from, Wi.to) + ii.lineBreak
      }) : ei.push({
        from: Wi.to,
        insert: ii.lineBreak + ii.doc.slice(Wi.from, Wi.to)
      });
      let Ri = ii.changes(ei);
      return ui(ii.update({
        changes: Ri,
        selection: ii.selection.map(Ri, Ui ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const yu = Ku(!1);

    function Ku(ii) {
      return ui => {
        let {
          state: Ui,
          dispatch: ei
        } = ui;
        if (Ui.readOnly) return !1;
        let Ri = Ui.changeByRange((ui => {
          let {
            from: ei,
            to: Ri
          } = ui, Wi = Ui.doc.lineAt(ei), li = !ii && ei == Ri && function(ii, ui) {
            if (/\(\)|\[\]|\{\}/.test(ii.sliceDoc(ui - 1, ui + 1))) return {
              from: ui,
              to: ui
            };
            let Ui, ei = (0, Gi.lb)(ii).resolveInner(ui),
              Ri = ei.childBefore(ui),
              Wi = ei.childAfter(ui);
            return Ri && Wi && Ri.to <= ui && Wi.from >= ui && (Ui = Ri.type.prop(Ii.i.closedBy)) && Ui.indexOf(Wi.name) > -1 && ii.doc.lineAt(Ri.to).from == ii.doc.lineAt(Wi.from).from && !/\S/.test(ii.sliceDoc(Ri.to, Wi.from)) ? {
              from: Ri.to,
              to: Wi.from
            } : null
          }(Ui, ei);
          ii && (ei = Ri = (Ri <= Wi.to ? Wi : Ui.doc.lineAt(Ri)).to);
          let vi = new Gi.f(Ui, {
              simulateBreak: ei,
              simulateDoubleBreak: !!li
            }),
            Si = (0, Gi.M)(vi, ei);
          for (null == Si && (Si = (0, mi._)(/^\s*/.exec(Ui.doc.lineAt(ei).text)[0], Ui.tabSize)); Ri < Wi.to && /\s/.test(Wi.text[Ri - Wi.from]);) Ri++;
          li ? ({
            from: ei,
            to: Ri
          } = li) : ei > Wi.from && ei < Wi.from + 100 && !/\S/.test(Wi.text.slice(0, ei)) && (ei = Wi.from);
          let Pi = ["", (0, Gi.U)(Ui, Si)];
          return li && Pi.push((0, Gi.U)(Ui, vi.lineIndent(Wi.from, -1))), {
            changes: {
              from: ei,
              to: Ri,
              insert: mi.J.of(Pi)
            },
            range: mi.k.cursor(ei + 1 + Pi[1].length)
          }
        }));
        return ei(Ui.update(Ri, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function cu(ii, ui) {
      let Ui = -1;
      return ii.changeByRange((ei => {
        let Ri = [];
        for (let mi = ei.from; mi <= ei.to;) {
          let Wi = ii.doc.lineAt(mi);
          Wi.number > Ui && (ei.empty || ei.to > Wi.from) && (ui(Wi, Ri, ei), Ui = Wi.number), mi = Wi.to + 1
        }
        let Wi = ii.changes(Ri);
        return {
          changes: Ri,
          range: mi.k.range(Wi.mapPos(ei.anchor, 1), Wi.mapPos(ei.head, 1))
        }
      }))
    }
    const ou = ii => {
        let {
          state: ui,
          dispatch: Ui
        } = ii;
        return !ui.readOnly && (Ui(ui.update(cu(ui, ((ii, Ui) => {
          Ui.push({
            from: ii.from,
            insert: ui.facet(Gi.V)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Fu = ii => {
        let {
          state: ui,
          dispatch: Ui
        } = ii;
        return !ui.readOnly && (Ui(ui.update(cu(ui, ((ii, Ui) => {
          let ei = /^\s*/.exec(ii.text)[0];
          if (!ei) return;
          let Ri = (0, mi._)(ei, ui.tabSize),
            Wi = 0,
            li = (0, Gi.U)(ui, Math.max(0, Ri - (0, Gi.L)(ui)));
          for (; Wi < ei.length && Wi < li.length && ei.charCodeAt(Wi) == li.charCodeAt(Wi);) Wi++;
          Ui.push({
            from: ii.from + Wi,
            to: ii.from + ei.length,
            insert: li.slice(Wi)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      xu = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ii => Ai(ii, (ui => iu(ii.state, ui, !Ji(ii)))),
        shift: ii => vu(ii, (ui => iu(ii.state, ui, !Ji(ii))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ii => Ai(ii, (ui => iu(ii.state, ui, Ji(ii)))),
        shift: ii => vu(ii, (ui => iu(ii.state, ui, Ji(ii))))
      }, {
        key: "Alt-ArrowUp",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii;
          return fu(ui, Ui, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii;
          return Nu(ui, Ui, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii;
          return fu(ui, Ui, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii;
          return Nu(ui, Ui, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ii => hu(ii, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ii => hu(ii, !0)
      }, {
        key: "Escape",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii, ei = ui.selection, Ri = null;
          return ei.IP.length > 1 ? Ri = mi.k.create([ei.main]) : ei.main.empty || (Ri = mi.k.create([mi.k.cursor(ei.main.head)])), !!Ri && (Ui(ai(ui, Ri)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Ku(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii, ei = Eu(ui).map((ii => {
            let {
              from: Ui,
              to: ei
            } = ii;
            return mi.k.range(Ui, Math.min(ei + 1, ui.doc.length))
          }));
          return Ui(ui.update({
            selection: mi.k.create(ei),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii, ei = xi(ui.selection, (ii => {
            let Ui = (0, Gi.lb)(ui),
              ei = Ui.resolveStack(ii.from, 1);
            if (ii.empty) {
              let ui = Ui.resolveStack(ii.from, -1);
              ui.node.from >= ei.node.from && ui.node.to <= ei.node.to && (ei = ui)
            }
            for (let ui = ei; ui; ui = ui.next) {
              let {
                node: Ui
              } = ui;
              if ((Ui.from < ii.from && Ui.to >= ii.to || Ui.to > ii.to && Ui.from <= ii.from) && ui.next) return mi.k.range(Ui.to, Ui.from)
            }
            return ii
          }));
          return !ei.eq(ui.selection) && (Ui(ai(ui, ei)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Fu
      }, {
        key: "Mod-]",
        run: ou
      }, {
        key: "Mod-Alt-\\",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii;
          if (ui.readOnly) return !1;
          let ei = Object.create(null),
            Ri = new Gi.f(ui, {
              overrideIndentation: ii => {
                let ui = ei[ii];
                return null == ui ? -1 : ui
              }
            }),
            Wi = cu(ui, ((ii, Ui, Wi) => {
              let mi = (0, Gi.M)(Ri, ii.from);
              if (null == mi) return;
              /\S/.test(ii.text) || (mi = 0);
              let li = /^\s*/.exec(ii.text)[0],
                Ii = (0, Gi.U)(ui, mi);
              (li != Ii || Wi.from < ii.from + li.length) && (ei[ii.from] = mi, Ui.push({
                from: ii.from,
                to: ii.from + li.length,
                insert: Ii
              }))
            }));
          return Wi.changes.empty || Ui(ui.update(Wi, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ii => {
          if (ii.state.readOnly) return !1;
          let {
            state: ui
          } = ii, Ui = ui.changes(Eu(ui).map((ii => {
            let {
              from: Ui,
              to: ei
            } = ii;
            return Ui > 0 ? Ui-- : ei < ui.doc.length && ei++, {
              from: Ui,
              to: ei
            }
          }))), ei = xi(ui.selection, (ui => {
            let Ui;
            if (ii.lineWrapping) {
              let ei = ii.lineBlockAt(ui.head),
                Ri = ii.coordsAtPos(ui.head, ui.assoc || 1);
              Ri && (Ui = ei.bottom + ii.documentTop - Ri.bottom + ii.defaultLineHeight / 2)
            }
            return ii.moveVertically(ui, !0, Ui)
          })).map(Ui);
          return ii.dispatch({
            changes: Ui,
            selection: ei,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii;
          return Iu(ui, Ui, !1)
        }
      }, {
        key: "Mod-/",
        run: ii => {
          let {
            state: ui
          } = ii, Ui = ui.doc.lineAt(ui.selection.main.from), ei = Zi(ii.state, Ui.from);
          return ei.line ? Si(ii) : !!ei.block && Di(ii)
        }
      }, {
        key: "Alt-A",
        run: Pi
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ii => (ii.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: wi,
        shift: Pu,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ii => Li(ii, !Ji(ii)),
        shift: ii => Zu(ii, !Ji(ii)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ii => Ai(ii, (ui => Gu(ii, ui, !Ji(ii)))),
        shift: ii => vu(ii, (ui => Gu(ii, ui, !Ji(ii)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: Bi,
        shift: Du,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ii => Li(ii, Ji(ii)),
        shift: ii => Zu(ii, Ji(ii)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ii => Ai(ii, (ui => Gu(ii, ui, Ji(ii)))),
        shift: ii => vu(ii, (ui => Gu(ii, ui, Ji(ii)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: Uu,
        shift: Qu,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Ou,
        shift: Tu
      }, {
        mac: "Ctrl-ArrowUp",
        run: mu,
        shift: du
      }, {
        key: "ArrowDown",
        run: eu,
        shift: zu,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: tu,
        shift: qu
      }, {
        mac: "Ctrl-ArrowDown",
        run: lu,
        shift: su
      }, {
        key: "PageUp",
        run: mu,
        shift: du
      }, {
        key: "PageDown",
        run: lu,
        shift: su
      }, {
        key: "Home",
        run: ii => Ai(ii, (ui => Gu(ii, ui, !1))),
        shift: ii => vu(ii, (ui => Gu(ii, ui, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Ou,
        shift: Tu
      }, {
        key: "End",
        run: ii => Ai(ii, (ui => Gu(ii, ui, !0))),
        shift: ii => vu(ii, (ui => Gu(ii, ui, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: tu,
        shift: qu
      }, {
        key: "Enter",
        run: yu,
        shift: yu
      }, {
        key: "Mod-a",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii;
          return Ui(ui.update({
            selection: {
              anchor: 0,
              head: ui.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: ju,
        shift: ju,
        preventDefault: !0
      }, {
        key: "Delete",
        run: nu,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Hu,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ii => Vu(ii, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ii => gu(ii, (ui => {
          let Ui = ii.moveToLineBoundary(ui, !1).head;
          return ui.head > Ui ? Ui : Math.max(0, ui.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ii => gu(ii, (ui => {
          let Ui = ii.moveToLineBoundary(ui, !0).head;
          return ui.head < Ui ? Ui : Math.min(ii.state.doc.length, ui.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: wi,
        shift: Pu,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: Bi,
        shift: Du
      }, {
        key: "Ctrl-p",
        run: Uu,
        shift: Qu
      }, {
        key: "Ctrl-n",
        run: eu,
        shift: zu
      }, {
        key: "Ctrl-a",
        run: ii => Ai(ii, (ui => mi.k.cursor(ii.lineBlockAt(ui.head).from, 1))),
        shift: ii => vu(ii, (ui => mi.k.cursor(ii.lineBlockAt(ui.head).from)))
      }, {
        key: "Ctrl-e",
        run: ii => Ai(ii, (ui => mi.k.cursor(ii.lineBlockAt(ui.head).to, -1))),
        shift: ii => vu(ii, (ui => mi.k.cursor(ii.lineBlockAt(ui.head).to)))
      }, {
        key: "Ctrl-d",
        run: nu
      }, {
        key: "Ctrl-h",
        run: ju
      }, {
        key: "Ctrl-k",
        run: ii => gu(ii, (ui => {
          let Ui = ii.lineBlockAt(ui.head).to;
          return ui.head < Ui ? Ui : Math.min(ii.state.doc.length, ui.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Hu
      }, {
        key: "Ctrl-o",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii;
          if (ui.readOnly) return !1;
          let ei = ui.changeByRange((ii => ({
            changes: {
              from: ii.from,
              to: ii.to,
              insert: mi.J.of(["", ""])
            },
            range: mi.k.cursor(ii.from)
          })));
          return Ui(ui.update(ei, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ii => {
          let {
            state: ui,
            dispatch: Ui
          } = ii;
          if (ui.readOnly) return !1;
          let ei = ui.changeByRange((ii => {
            if (!ii.empty || 0 == ii.from || ii.from == ui.doc.length) return {
              range: ii
            };
            let Ui = ii.from,
              ei = ui.doc.lineAt(Ui),
              Ri = Ui == ei.from ? Ui - 1 : (0, mi.$)(ei.text, Ui - ei.from, !1) + ei.from,
              Wi = Ui == ei.to ? Ui + 1 : (0, mi.$)(ei.text, Ui - ei.from, !0) + ei.from;
            return {
              changes: {
                from: Ri,
                to: Wi,
                insert: ui.doc.slice(Ui, Wi).append(ui.doc.slice(Ri, Ui))
              },
              range: mi.k.cursor(Wi)
            }
          }));
          return !ei.changes.empty && (Ui(ui.update(ei, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: lu
      }].map((ii => ({
        mac: ii.key,
        run: ii.run,
        shift: ii.shift
      }))))),
      au = {
        key: "Tab",
        run: ou,
        shift: Fu
      };
    var Au = Ui(54798),
      Mu = Ui(54742),
      bu = Ui(54805),
      Ju = function(ii) {
        void 0 === ii && (ii = {});
        var {
          crosshairCursor: ui = !1
        } = ii, Ui = [];
        !1 !== ii.closeBracketsKeymap && (Ui = Ui.concat(Mu.e)), !1 !== ii.defaultKeymap && (Ui = Ui.concat(xu)), !1 !== ii.searchKeymap && (Ui = Ui.concat(Au.h)), !1 !== ii.historyKeymap && (Ui = Ui.concat(Fi)), !1 !== ii.foldKeymap && (Ui = Ui.concat(Gi.B)), !1 !== ii.completionKeymap && (Ui = Ui.concat(Mu.o)), !1 !== ii.lintKeymap && (Ui = Ui.concat(bu.d));
        var ei = [];
        return !1 !== ii.lineNumbers && ei.push((0, li.N)()), !1 !== ii.highlightActiveLineGutter && ei.push((0, li.D)()), !1 !== ii.highlightSpecialChars && ei.push((0, li.I)()), !1 !== ii.history && ei.push(function() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [ti, Oi.of(ii), li.i.domEventHandlers({
            beforeinput(ii, ui) {
              let Ui = "historyUndo" == ii.inputType ? qi : "historyRedo" == ii.inputType ? gi : null;
              return !!Ui && (ii.preventDefault(), Ui(ui))
            }
          })]
        }()), !1 !== ii.foldGutter && ei.push((0, Gi.u)()), !1 !== ii.drawSelection && ei.push((0, li.p)()), !1 !== ii.dropCursor && ei.push((0, li.s)()), !1 !== ii.allowMultipleSelections && ei.push(mi.n.allowMultipleSelections.of(!0)), !1 !== ii.indentOnInput && ei.push((0, Gi.Q)()), !1 !== ii.syntaxHighlighting && ei.push((0, Gi.fb)(Gi.q, {
          fallback: !0
        })), !1 !== ii.bracketMatching && ei.push((0, Gi.o)()), !1 !== ii.closeBrackets && ei.push((0, Mu.h)()), !1 !== ii.autocompletion && ei.push((0, Mu.c)()), !1 !== ii.rectangularSelection && ei.push((0, li.W)()), !1 !== ui && ei.push((0, li.o)()), !1 !== ii.highlightActiveLine && ei.push((0, li.G)()), !1 !== ii.highlightSelectionMatches && ei.push((0, Au.e)()), ii.tabSize && "number" === typeof ii.tabSize && ei.push(Gi.V.of(" ".repeat(ii.tabSize))), ei.concat([li.M.of(Ui.flat())]).filter(Boolean)
      },
      wu = Ui(54783);
    const Bu = "#e5c07b",
      pu = "#e06c75",
      Lu = "#56b6c2",
      Cu = "#ffffff",
      iU = "#abb2bf",
      uU = "#7d8799",
      UU = "#61afef",
      eU = "#98c379",
      RU = "#d19a66",
      WU = "#c678dd",
      mU = "#21252b",
      lU = "#2c313a",
      GU = "#282c34",
      IU = "#353a42",
      vU = "#3E4451",
      SU = "#528bff",
      PU = li.i.theme({
        "&": {
          color: iU,
          backgroundColor: GU
        },
        ".cm-content": {
          caretColor: SU
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: SU
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: vU
        },
        ".cm-panels": {
          backgroundColor: mU,
          color: iU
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
          backgroundColor: GU,
          color: uU,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: lU
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: IU
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: IU,
          borderBottomColor: IU
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: lU,
            color: iU
          }
        }
      }, {
        dark: !0
      }),
      DU = Gi.e.define([{
        tag: wu.k.keyword,
        color: WU
      }, {
        tag: [wu.k.name, wu.k.deleted, wu.k.character, wu.k.propertyName, wu.k.macroName],
        color: pu
      }, {
        tag: [wu.k.function(wu.k.variableName), wu.k.labelName],
        color: UU
      }, {
        tag: [wu.k.color, wu.k.constant(wu.k.name), wu.k.standard(wu.k.name)],
        color: RU
      }, {
        tag: [wu.k.definition(wu.k.name), wu.k.separator],
        color: iU
      }, {
        tag: [wu.k.typeName, wu.k.className, wu.k.number, wu.k.changed, wu.k.annotation, wu.k.modifier, wu.k.self, wu.k.namespace],
        color: Bu
      }, {
        tag: [wu.k.operator, wu.k.operatorKeyword, wu.k.url, wu.k.escape, wu.k.regexp, wu.k.link, wu.k.special(wu.k.string)],
        color: Lu
      }, {
        tag: [wu.k.meta, wu.k.comment],
        color: uU
      }, {
        tag: wu.k.strong,
        fontWeight: "bold"
      }, {
        tag: wu.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: wu.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: wu.k.link,
        color: uU,
        textDecoration: "underline"
      }, {
        tag: wu.k.heading,
        fontWeight: "bold",
        color: pu
      }, {
        tag: [wu.k.atom, wu.k.bool, wu.k.special(wu.k.variableName)],
        color: RU
      }, {
        tag: [wu.k.processingInstruction, wu.k.string, wu.k.inserted],
        color: eU
      }, {
        tag: wu.k.invalid,
        color: Cu
      }]),
      ZU = [PU, (0, Gi.fb)(DU)];
    var XU = li.i.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class QU {
      constructor(ii, ui) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = ui, this.timeoutMS = ui, this.callbacks.push(ii)
      }
      xS() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ii = this.callbacks.slice();
          this.callbacks.length = 0, ii.forEach((ii => {
            try {
              ii()
            } catch (ui) {
              console.error("TimeoutLatch callback error:", ui)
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
    class zU {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(ii) {
        this.latches.add(ii), this.start()
      }
      remove(ii) {
        this.latches.delete(ii), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((ii => {
            ii.xS(), ii.isDone && this.remove(ii)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var YU = null,
      dU = mi.c.define(),
      sU = [];

    function OU(ii) {
      var {
        value: ui,
        selection: Ui,
        onChange: ei,
        onStatistics: Ri,
        onCreateEditor: Gi,
        onUpdate: Ii,
        extensions: vi = sU,
        autoFocus: Si,
        theme: Pi = "light",
        height: Di = null,
        minHeight: Zi = null,
        maxHeight: Xi = null,
        width: Qi = null,
        minWidth: zi = null,
        maxWidth: Yi = null,
        placeholder: di = "",
        editable: si = !0,
        readOnly: Oi = !1,
        indentWithTab: ti = !0,
        basicSetup: Ti = !0,
        root: qi,
        initialState: gi
      } = ii, [ri, ki] = (0, Wi.useState)(), [ji, ni] = (0, Wi.useState)(), [Vi, Hi] = (0, Wi.useState)(), Ei = (0, Wi.useState)((() => ({
        current: null
      })))[0], fi = (0, Wi.useState)((() => ({
        current: null
      })))[0], Ni = li.i.theme({
        "&": {
          height: Di,
          minHeight: Zi,
          maxHeight: Xi,
          width: Qi,
          minWidth: zi,
          maxWidth: Yi
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), yi = li.i.updateListener.of((ii => {
        if (ii.docChanged && "function" === typeof ei && !ii.transactions.some((ii => ii.annotation(dU)))) {
          Ei.current ? Ei.current.reset() : (Ei.current = new QU((() => {
            if (fi.current) {
              var ii = fi.current;
              fi.current = null, ii()
            }
            Ei.current = null
          }), 200), ("undefined" === typeof window ? new zU : (YU || (YU = new zU), YU)).add(Ei.current));
          var ui = ii.state.doc.toString();
          ei(ui, ii)
        }
        Ri && Ri((ii => ({
          line: ii.state.doc.lineAt(ii.state.selection.main.from),
          lineCount: ii.state.doc.lines,
          lineBreak: ii.state.lineBreak,
          length: ii.state.doc.length,
          readOnly: ii.state.readOnly,
          tabSize: ii.state.tabSize,
          selection: ii.state.selection,
          selectionAsSingle: ii.state.selection.asSingle().main,
          IP: ii.state.selection.IP,
          selectionCode: ii.state.sliceDoc(ii.state.selection.main.from, ii.state.selection.main.to),
          selections: ii.state.selection.IP.map((ui => ii.state.sliceDoc(ui.from, ui.to))),
          selectedText: ii.state.selection.IP.some((ii => !ii.empty))
        }))(ii))
      })), Ki = function(ii) {
        void 0 === ii && (ii = {});
        var {
          indentWithTab: ui = !0,
          editable: Ui = !0,
          readOnly: ei = !1,
          theme: Ri = "light",
          placeholder: Wi = "",
          basicSetup: Gi = !0
        } = ii, Ii = [];
        switch (ui && Ii.unshift(li.M.of([au])), Gi && ("boolean" === typeof Gi ? Ii.unshift(Ju()) : Ii.unshift(Ju(Gi))), Wi && Ii.unshift((0, li.V)(Wi)), Ri) {
          case "light":
            Ii.push(XU);
            break;
          case "dark":
            Ii.push(ZU);
            break;
          case "none":
            break;
          default:
            Ii.push(Ri)
        }
        return !1 === Ui && Ii.push(li.i.editable.of(!1)), ei && Ii.push(mi.n.readOnly.of(!0)), [...Ii]
      }({
        theme: Pi,
        editable: si,
        readOnly: Oi,
        placeholder: di,
        indentWithTab: ti,
        basicSetup: Ti
      }), ci = [yi, Ni, ...Ki];
      return Ii && "function" === typeof Ii && ci.push(li.i.updateListener.of(Ii)), ci = ci.concat(vi), (0, Wi.useLayoutEffect)((() => {
        if (ri && !Vi) {
          var ii = {
              doc: ui,
              selection: Ui,
              extensions: ci
            },
            ei = gi ? mi.n.fromJSON(gi.json, ii, gi.fields) : mi.n.create(ii);
          if (Hi(ei), !ji) {
            var Ri = new li.i({
              state: ei,
              parent: ri,
              root: qi
            });
            ni(Ri), Gi && Gi(Ri, ei)
          }
        }
        return () => {
          ji && (Hi(void 0), ni(void 0))
        }
      }), [ri, Vi]), (0, Wi.useEffect)((() => {
        ii.container && ki(ii.container)
      }), [ii.container]), (0, Wi.useEffect)((() => () => {
        ji && (ji.destroy(), ni(void 0)), Ei.current && (Ei.current.cancel(), Ei.current = null)
      }), [ji]), (0, Wi.useEffect)((() => {
        Si && ji && ji.focus()
      }), [Si, ji]), (0, Wi.useEffect)((() => {
        ji && ji.dispatch({
          effects: mi.D.reconfigure.of(ci)
        })
      }), [Pi, vi, Di, Zi, Xi, Qi, zi, Yi, di, si, Oi, ti, Ti, ei, Ii]), (0, Wi.useEffect)((() => {
        if (void 0 !== ui) {
          var ii = ji ? ji.state.doc.toString() : "";
          if (ji && ui !== ii) {
            var Ui = () => {
              ji && ui !== ji.state.doc.toString() && ji.dispatch({
                changes: {
                  from: 0,
                  to: ji.state.doc.toString().length,
                  insert: ui || ""
                },
                annotations: [dU.of(!0)]
              })
            };
            Ei.current && !Ei.current.isDone ? fi.current = Ui : Ui()
          }
        }
      }), [ui, ji]), {
        state: Vi,
        setState: Hi,
        view: ji,
        setView: ni,
        container: ri,
        setContainer: ki
      }
    }
    var tU = Ui(1366),
      TU = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      qU = (0, Wi.forwardRef)(((ii, ui) => {
        var {
          className: Ui,
          value: mi = "",
          selection: li,
          extensions: Gi = [],
          onChange: Ii,
          onStatistics: vi,
          onCreateEditor: Si,
          onUpdate: Pi,
          autoFocus: Di,
          theme: Zi = "light",
          height: Xi,
          minHeight: Qi,
          maxHeight: zi,
          width: Yi,
          minWidth: di,
          maxWidth: si,
          basicSetup: Oi,
          placeholder: ti,
          indentWithTab: Ti,
          editable: qi,
          readOnly: gi,
          root: ri,
          initialState: ki
        } = ii, ji = (0, Ri.e)(ii, TU), ni = (0, Wi.useRef)(null), {
          state: Vi,
          view: Hi,
          container: Ei,
          setContainer: fi
        } = OU({
          root: ri,
          value: mi,
          autoFocus: Di,
          theme: Zi,
          height: Xi,
          minHeight: Qi,
          maxHeight: zi,
          width: Yi,
          minWidth: di,
          maxWidth: si,
          basicSetup: Oi,
          placeholder: ti,
          indentWithTab: Ti,
          editable: qi,
          readOnly: gi,
          selection: li,
          onChange: Ii,
          onStatistics: vi,
          onCreateEditor: Si,
          onUpdate: Pi,
          extensions: Gi,
          initialState: ki
        });
        (0, Wi.useImperativeHandle)(ui, (() => ({
          editor: ni.current,
          state: Vi,
          view: Hi
        })), [ni, Ei, Vi, Hi]);
        var Ni = (0, Wi.useCallback)((ii => {
          ni.current = ii, fi(ii)
        }), [fi]);
        if ("string" !== typeof mi) throw new Error("value must be typeof string but got " + typeof mi);
        var yi = "string" === typeof Zi ? "cm-theme-" + Zi : "cm-theme";
        return (0, tU.jsx)("div", (0, ei.b)({
          ref: Ni,
          className: yi + (Ui ? " " + Ui : "")
        }, ji))
      }));
    qU.displayName = "CodeMirror";
    const hU = qU
  },
  54773: (ii, ui, Ui) => {
    function ei() {
      var ii = arguments[0];
      "string" == typeof ii && (ii = document.createElement(ii));
      var ui = 1,
        Ui = arguments[1];
      if (Ui && "object" == typeof Ui && null == Ui.nodeType && !Array.isArray(Ui)) {
        for (var ei in Ui)
          if (Object.prototype.hasOwnProperty.call(Ui, ei)) {
            var Wi = Ui[ei];
            "string" == typeof Wi ? ii.setAttribute(ei, Wi) : null != Wi && (ii[ei] = Wi)
          } ui++
      }
      for (; ui < arguments.length; ui++) Ri(ii, arguments[ui]);
      return ii
    }

    function Ri(ii, ui) {
      if ("string" == typeof ui) ii.appendChild(document.createTextNode(ui));
      else if (null == ui);
      else if (null != ui.nodeType) ii.appendChild(ui);
      else {
        if (!Array.isArray(ui)) throw new RangeError("Unsupported child node: " + ui);
        for (var Ui = 0; Ui < ui.length; Ui++) Ri(ii, ui[Ui])
      }
    }
    Ui.d(ui, {
      e: () => ei
    })
  },
  54764: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi
    });
    const ei = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Ri = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Wi = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class mi {
      constructor(ii, ui) {
        this.rules = [];
        let {
          finish: Ui
        } = ui || {};

        function ei(ii) {
          return /^@/.test(ii) ? [ii] : ii.split(/,\s*/)
        }

        function Ri(ii, ui, Wi, mi) {
          let li = [],
            Gi = /^@(\w+)\b/.exec(ii[0]),
            Ii = Gi && "keyframes" == Gi[1];
          if (Gi && null == ui) return Wi.push(ii[0] + ";");
          for (let Ui in ui) {
            let mi = ui[Ui];
            if (/&/.test(Ui)) Ri(Ui.split(/,\s*/).map((ui => ii.map((ii => ui.replace(/&/, ii))))).reduce(((ii, ui) => ii.concat(ui))), mi, Wi);
            else if (mi && "object" == typeof mi) {
              if (!Gi) throw new RangeError("The value of a property (" + Ui + ") should be a primitive value.");
              Ri(ei(Ui), mi, li, Ii)
            } else null != mi && li.push(Ui.replace(/_.*/, "").replace(/[A-Z]/g, (ii => "-" + ii.toLowerCase())) + ": " + mi + ";")
          }(li.length || Ii) && Wi.push((!Ui || Gi || mi ? ii : ii.map(Ui)).join(", ") + " {" + li.join(" ") + "}")
        }
        for (let Wi in ii) Ri(ei(Wi), ii[Wi], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ii = Wi[ei] || 1;
        return Wi[ei] = ii + 1, "\u037c" + ii.toString(36)
      }
      static mount(ii, ui, Ui) {
        let ei = ii[Ri],
          Wi = Ui && Ui.nonce;
        ei ? Wi && ei.setNonce(Wi) : ei = new Gi(ii, Wi), ei.mount(Array.isArray(ui) ? ui : [ui], ii)
      }
    }
    let li = new Map;
    class Gi {
      constructor(ii, ui) {
        let Ui = ii.ownerDocument || ii,
          ei = Ui.defaultView;
        if (!ii.head && ii.adoptedStyleSheets && ei.CSSStyleSheet) {
          let ui = li.get(Ui);
          if (ui) return ii[Ri] = ui;
          this.sheet = new ei.CSSStyleSheet, li.set(Ui, this)
        } else this.styleTag = Ui.createElement("style"), ui && this.styleTag.setAttribute("nonce", ui);
        this.modules = [], ii[Ri] = this
      }
      mount(ii, ui) {
        let Ui = this.sheet,
          ei = 0,
          Ri = 0;
        for (let Wi = 0; Wi < ii.length; Wi++) {
          let ui = ii[Wi],
            mi = this.modules.indexOf(ui);
          if (mi < Ri && mi > -1 && (this.modules.splice(mi, 1), Ri--, mi = -1), -1 == mi) {
            if (this.modules.splice(Ri++, 0, ui), Ui)
              for (let ii = 0; ii < ui.rules.length; ii++) Ui.insertRule(ui.rules[ii], ei++)
          } else {
            for (; Ri < mi;) ei += this.modules[Ri++].rules.length;
            ei += ui.rules.length, Ri++
          }
        }
        if (Ui) ui.adoptedStyleSheets.indexOf(this.sheet) < 0 && (ui.adoptedStyleSheets = [this.sheet, ...ui.adoptedStyleSheets]);
        else {
          let ii = "";
          for (let ui = 0; ui < this.modules.length; ui++) ii += this.modules[ui].getRules() + "\n";
          this.styleTag.textContent = ii;
          let Ui = ui.head || ui;
          this.styleTag.parentNode != Ui && Ui.insertBefore(this.styleTag, Ui.firstChild)
        }
      }
      setNonce(ii) {
        this.styleTag && this.styleTag.getAttribute("nonce") != ii && this.styleTag.setAttribute("nonce", ii)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);