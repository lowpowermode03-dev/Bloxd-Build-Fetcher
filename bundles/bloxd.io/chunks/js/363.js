export const id = 363;
export const ids = [363];
export const modules = {
  55374: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => oH,
      e: () => cH,
      f: () => sH,
      j: () => Pm,
      k: () => zH,
      l: () => Lm,
      p: () => aH
    });
    var dm = Um(55379),
      xm = Um(55381),
      Am = Um(55389);
    class Dm {
      constructor(mm, Hm, Um, dm) {
        this.state = mm, this.pos = Hm, this.explicit = Um, this.view = dm, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(mm) {
        let Hm = (0, Am.hb)(this.state).resolveInner(this.pos, -1);
        for (; Hm && mm.indexOf(Hm.name) < 0;) Hm = Hm.parent;
        return Hm ? {
          from: Hm.from,
          to: this.pos,
          text: this.state.sliceDoc(Hm.from, this.pos),
          type: Hm.type
        } : null
      }
      matchBefore(mm) {
        let Hm = this.state.doc.lineAt(this.pos),
          Um = Math.max(Hm.from, this.pos - 250),
          dm = Hm.text.slice(Um - Hm.from, this.pos - Hm.from),
          xm = dm.search(bm(mm, !1));
        return xm < 0 ? null : {
          from: Um + xm,
          to: this.pos,
          text: dm.slice(xm)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(mm, Hm, Um) {
        "abort" == mm && this.abortListeners && (this.abortListeners.push(Hm), Um && Um.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Bm(mm) {
      let Hm = Object.keys(mm).join(""),
        Um = /\w/.test(Hm);
      return Um && (Hm = Hm.replace(/\w/g, "")), `[${Um?"\\w":""}${Hm.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Pm(mm) {
      let Hm = mm.map((mm => "string" == typeof mm ? {
          label: mm
        } : mm)),
        [Um, dm] = Hm.every((mm => /^\w+$/.test(mm.label))) ? [/\w*$/, /\w+$/] : function(mm) {
          let Hm = Object.create(null),
            Um = Object.create(null);
          for (let {
              label: xm
            }
            of mm) {
            Hm[xm[0]] = !0;
            for (let mm = 1; mm < xm.length; mm++) Um[xm[mm]] = !0
          }
          let dm = Bm(Hm) + Bm(Um) + "*$";
          return [new RegExp("^" + dm), new RegExp(dm)]
        }(Hm);
      return mm => {
        let xm = mm.matchBefore(dm);
        return xm || mm.explicit ? {
          from: xm ? xm.from : mm.pos,
          options: Hm,
          validFor: Um
        } : null
      }
    }

    function Lm(mm, Hm) {
      return Um => {
        for (let Hm = (0, Am.hb)(Um.state).resolveInner(Um.pos, -1); Hm; Hm = Hm.parent) {
          if (mm.indexOf(Hm.name) > -1) return null;
          if (Hm.type.isTop) break
        }
        return Hm(Um)
      }
    }
    class Fm {
      constructor(mm, Hm, Um, dm) {
        this.completion = mm, this.source = Hm, this.match = Um, this.score = dm
      }
    }

    function hm(mm) {
      return mm.selection.main.from
    }

    function bm(mm, Hm) {
      var Um;
      let {
        source: dm
      } = mm, xm = Hm && "^" != dm[0], Am = "$" != dm[dm.length - 1];
      return xm || Am ? new RegExp(`${xm?"^":""}(?:${dm})${Am?"$":""}`, null !== (Um = mm.flags) && void 0 !== Um ? Um : mm.ignoreCase ? "i" : "") : mm
    }
    const am = dm.c.define();

    function km(mm, Hm, Um, xm) {
      let {
        main: Am
      } = mm.selection, Dm = Um - Am.from, Bm = xm - Am.from;
      return {
        ...mm.changeByRange((Pm => {
          if (Pm != Am && Um != xm && mm.sliceDoc(Pm.from + Dm, Pm.from + Bm) != mm.sliceDoc(Um, xm)) return {
            range: Pm
          };
          let Lm = mm.toText(Hm);
          return {
            changes: {
              from: Pm.from + Dm,
              to: xm == Am.from ? Pm.to : Pm.from + Bm,
              insert: Lm
            },
            range: dm.j.cursor(Pm.from + Dm + Lm.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Rm = new WeakMap;

    function lm(mm) {
      if (!Array.isArray(mm)) return mm;
      let Hm = Rm.get(mm);
      return Hm || Rm.set(mm, Hm = Pm(mm)), Hm
    }
    const Im = dm.E.define(),
      Nm = dm.E.define();
    class sm {
      constructor(mm) {
        this.pattern = mm, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let Hm = 0; Hm < mm.length;) {
          let Um = (0, dm.N)(mm, Hm),
            xm = (0, dm.R)(Um);
          this.chars.push(Um);
          let Am = mm.slice(Hm, Hm + xm),
            Dm = Am.toUpperCase();
          this.folded.push((0, dm.N)(Dm == Am ? Am.toLowerCase() : Dm, 0)), Hm += xm
        }
        this.astral = mm.length != this.chars.length
      }
      ret(mm, Hm) {
        return this.score = mm, this.matched = Hm, this
      }
      match(mm) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (mm.length < this.pattern.length) return null;
        let {
          chars: Hm,
          folded: Um,
          any: xm,
          precise: Am,
          byWord: Dm
        } = this;
        if (1 == Hm.length) {
          let xm = (0, dm.N)(mm, 0),
            Am = (0, dm.R)(xm),
            Dm = Am == mm.length ? 0 : -100;
          if (xm == Hm[0]);
          else {
            if (xm != Um[0]) return null;
            Dm += -200
          }
          return this.ret(Dm, [0, Am])
        }
        let Bm = mm.indexOf(this.pattern);
        if (0 == Bm) return this.ret(mm.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Pm = Hm.length,
          Lm = 0;
        if (Bm < 0) {
          for (let Am = 0, Dm = Math.min(mm.length, 200); Am < Dm && Lm < Pm;) {
            let Dm = (0, dm.N)(mm, Am);
            Dm != Hm[Lm] && Dm != Um[Lm] || (xm[Lm++] = Am), Am += (0, dm.R)(Dm)
          }
          if (Lm < Pm) return null
        }
        let Fm = 0,
          hm = 0,
          bm = !1,
          am = 0,
          km = -1,
          Rm = -1,
          lm = /[a-z]/.test(mm),
          Im = !0;
        for (let Nm = 0, sm = Math.min(mm.length, 200), pm = 0; Nm < sm && hm < Pm;) {
          let xm = (0, dm.N)(mm, Nm);
          Bm < 0 && (Fm < Pm && xm == Hm[Fm] && (Am[Fm++] = Nm), am < Pm && (xm == Hm[am] || xm == Um[am] ? (0 == am && (km = Nm), Rm = Nm + 1, am++) : am = 0));
          let Lm, sm = xm < 255 ? xm >= 48 && xm <= 57 || xm >= 97 && xm <= 122 ? 2 : xm >= 65 && xm <= 90 ? 1 : 0 : (Lm = (0, dm.cb)(xm)) != Lm.toLowerCase() ? 1 : Lm != Lm.toUpperCase() ? 2 : 0;
          (!Nm || 1 == sm && lm || 0 == pm && 0 != sm) && (Hm[hm] == xm || Um[hm] == xm && (bm = !0) ? Dm[hm++] = Nm : Dm.length && (Im = !1)), pm = sm, Nm += (0, dm.R)(xm)
        }
        return hm == Pm && 0 == Dm[0] && Im ? this.result((bm ? -200 : 0) - 100, Dm, mm) : am == Pm && 0 == km ? this.ret(-200 - mm.length + (Rm == mm.length ? 0 : -100), [0, Rm]) : Bm > -1 ? this.ret(-700 - mm.length, [Bm, Bm + this.pattern.length]) : am == Pm ? this.ret(-900 - mm.length, [km, Rm]) : hm == Pm ? this.result((bm ? -200 : 0) - 100 - 700 + (Im ? 0 : -1100), Dm, mm) : 2 == Hm.length ? null : this.result((xm[0] ? -700 : 0) - 200 - 1100, xm, mm)
      }
      result(mm, Hm, Um) {
        let xm = [],
          Am = 0;
        for (let Dm of Hm) {
          let mm = Dm + (this.astral ? (0, dm.R)((0, dm.N)(Um, Dm)) : 1);
          Am && xm[Am - 1] == Dm ? xm[Am - 1] = mm : (xm[Am++] = Dm, xm[Am++] = mm)
        }
        return this.ret(mm - Um.length, xm)
      }
    }
    class pm {
      constructor(mm) {
        this.pattern = mm, this.matched = [], this.score = 0, this.folded = mm.toLowerCase()
      }
      match(mm) {
        if (mm.length < this.pattern.length) return null;
        let Hm = mm.slice(0, this.pattern.length),
          Um = Hm == this.pattern ? 0 : Hm.toLowerCase() == this.folded ? -200 : null;
        return null == Um ? null : (this.matched = [0, Hm.length], this.score = Um + (mm.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Mm = dm.o.define({
      combine: mm => (0, dm.V)(mm, {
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
        positionInfo: Qm,
        filterStrict: !1,
        compareCompletions: (mm, Hm) => (mm.sortText || mm.label).localeCompare(Hm.sortText || Hm.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (mm, Hm) => mm && Hm,
        closeOnBlur: (mm, Hm) => mm && Hm,
        icons: (mm, Hm) => mm && Hm,
        tooltipClass: (mm, Hm) => Um => Km(mm(Um), Hm(Um)),
        optionClass: (mm, Hm) => Um => Km(mm(Um), Hm(Um)),
        addToOptions: (mm, Hm) => mm.concat(Hm),
        filterStrict: (mm, Hm) => mm || Hm
      })
    });

    function Km(mm, Hm) {
      return mm ? Hm ? mm + " " + Hm : mm : Hm
    }

    function Qm(mm, Hm, Um, dm, Am, Dm) {
      let Bm, Pm, Lm = mm.textDirection == xm.d.RTL,
        Fm = Lm,
        hm = !1,
        bm = "top",
        am = Hm.left - Am.left,
        km = Am.right - Hm.right,
        Rm = dm.right - dm.left,
        lm = dm.bottom - dm.top;
      if (Fm && am < Math.min(Rm, km) ? Fm = !1 : !Fm && km < Math.min(Rm, am) && (Fm = !0), Rm <= (Fm ? am : km)) Bm = Math.max(Am.top, Math.min(Um.top, Am.bottom - lm)) - Hm.top, Pm = Math.min(400, Fm ? am : km);
      else {
        hm = !0, Pm = Math.min(400, (Lm ? Hm.right : Am.right - Hm.left) - 30);
        let mm = Am.bottom - Hm.bottom;
        mm >= lm || mm > Hm.top ? Bm = Um.bottom - Hm.top : (bm = "bottom", Bm = Hm.bottom - Um.top)
      }
      return {
        style: `${bm}: ${Bm/((Hm.bottom-Hm.top)/Dm.offsetHeight)}px; max-width: ${Pm/((Hm.right-Hm.left)/Dm.offsetWidth)}px`,
        class: "cm-completionInfo-" + (hm ? Lm ? "left-narrow" : "right-narrow" : Fm ? "left" : "right")
      }
    }
    const qm = dm.E.define();

    function cm(mm, Hm, Um) {
      if (mm <= Um) return {
        from: 0,
        to: mm
      };
      if (Hm < 0 && (Hm = 0), Hm <= mm >> 1) {
        let mm = Math.floor(Hm / Um);
        return {
          from: mm * Um,
          to: (mm + 1) * Um
        }
      }
      let dm = Math.floor((mm - Hm) / Um);
      return {
        from: mm - (dm + 1) * Um,
        to: mm - dm * Um
      }
    }
    class Xm {
      constructor(mm, Hm, Um) {
        this.view = mm, this.stateField = Hm, this.applyCompletion = Um, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: mm => this.placeInfo(mm),
          key: this
        }, this.space = null, this.currentClass = "";
        let dm = mm.state.field(Hm),
          {
            options: xm,
            selected: Am
          } = dm.open,
          Dm = mm.state.facet(Mm);
        this.optionContent = function(mm) {
          let Hm = mm.addToOptions.slice();
          return mm.icons && Hm.push({
            render(mm) {
              let Hm = document.createElement("div");
              return Hm.classList.add("cm-completionIcon"), mm.type && Hm.classList.add(...mm.type.split(/\s+/g).map((mm => "cm-completionIcon-" + mm))), Hm.setAttribute("aria-hidden", "true"), Hm
            },
            position: 20
          }), Hm.push({
            render(mm, Hm, Um, dm) {
              let xm = document.createElement("span");
              xm.className = "cm-completionLabel";
              let Am = mm.displayLabel || mm.label,
                Dm = 0;
              for (let Bm = 0; Bm < dm.length;) {
                let mm = dm[Bm++],
                  Hm = dm[Bm++];
                mm > Dm && xm.appendChild(document.createTextNode(Am.slice(Dm, mm)));
                let Um = xm.appendChild(document.createElement("span"));
                Um.appendChild(document.createTextNode(Am.slice(mm, Hm))), Um.className = "cm-completionMatchedText", Dm = Hm
              }
              return Dm < Am.length && xm.appendChild(document.createTextNode(Am.slice(Dm))), xm
            },
            position: 50
          }, {
            render(mm) {
              if (!mm.detail) return null;
              let Hm = document.createElement("span");
              return Hm.className = "cm-completionDetail", Hm.textContent = mm.detail, Hm
            },
            position: 80
          }), Hm.sort(((mm, Hm) => mm.position - Hm.position)).map((mm => mm.render))
        }(Dm), this.optionClass = Dm.optionClass, this.tooltipClass = Dm.tooltipClass, this.range = cm(xm.length, Am, Dm.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(mm.state), this.dom.addEventListener("mousedown", (Um => {
          let {
            options: dm
          } = mm.state.field(Hm).open;
          for (let Hm, xm = Um.target; xm && xm != this.dom; xm = xm.parentNode)
            if ("LI" == xm.nodeName && (Hm = /-(\d+)$/.exec(xm.id)) && +Hm[1] < dm.length) return this.applyCompletion(mm, dm[+Hm[1]]), void Um.preventDefault();
          if (Um.target == this.list) {
            let Hm = this.list.classList.contains("cm-completionListIncompleteTop") && Um.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Um.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != Hm && (mm.dispatch({
              effects: qm.of(Hm)
            }), Um.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (Hm => {
          let Um = mm.state.field(this.stateField, !1);
          Um && Um.tooltip && mm.state.facet(Mm).closeOnBlur && Hm.relatedTarget != mm.contentDOM && mm.dispatch({
            effects: Nm.of(null)
          })
        })), this.showOptions(xm, dm.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(mm, Hm) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(mm, Hm, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(mm) {
        var Hm;
        let Um = mm.state.field(this.stateField),
          dm = mm.startState.field(this.stateField);
        if (this.updateTooltipClass(mm.state), Um != dm) {
          let {
            options: xm,
            selected: Am,
            disabled: Dm
          } = Um.open;
          dm.open && dm.open.options == xm || (this.range = cm(xm.length, Am, mm.state.facet(Mm).maxRenderedOptions), this.showOptions(xm, Um.id)), this.updateSel(), Dm != (null === (Hm = dm.open) || void 0 === Hm ? void 0 : Hm.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Dm)
        }
      }
      updateTooltipClass(mm) {
        let Hm = this.tooltipClass(mm);
        if (Hm != this.currentClass) {
          for (let mm of this.currentClass.split(" ")) mm && this.dom.classList.remove(mm);
          for (let mm of Hm.split(" ")) mm && this.dom.classList.add(mm);
          this.currentClass = Hm
        }
      }
      positioned(mm) {
        this.space = mm, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let mm = this.view.state.field(this.stateField),
          Hm = mm.open;
        (Hm.selected > -1 && Hm.selected < this.range.from || Hm.selected >= this.range.to) && (this.range = cm(Hm.options.length, Hm.selected, this.view.state.facet(Mm).maxRenderedOptions), this.showOptions(Hm.options, mm.id));
        let Um = this.updateSelectedOption(Hm.selected);
        if (Um) {
          this.destroyInfo();
          let {
            completion: dm
          } = Hm.options[Hm.selected], {
            info: Am
          } = dm;
          if (!Am) return;
          let Dm = "string" === typeof Am ? document.createTextNode(Am) : Am(dm);
          if (!Dm) return;
          "then" in Dm ? Dm.then((Hm => {
            Hm && this.view.state.field(this.stateField, !1) == mm && this.addInfoPane(Hm, dm)
          })).catch((mm => (0, xm.W)(this.view.state, mm, "completion info"))) : (this.addInfoPane(Dm, dm), Um.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(mm, Hm) {
        this.destroyInfo();
        let Um = this.info = document.createElement("div");
        if (Um.className = "cm-tooltip cm-completionInfo", Um.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != mm.nodeType) Um.appendChild(mm), this.infoDestroy = null;
        else {
          let {
            dom: Hm,
            destroy: dm
          } = mm;
          Um.appendChild(Hm), this.infoDestroy = dm || null
        }
        this.dom.appendChild(Um), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(mm) {
        let Hm = null;
        for (let Um = this.list.firstChild, dm = this.range.from; Um; Um = Um.nextSibling, dm++) "LI" == Um.nodeName && Um.id ? dm == mm ? Um.hasAttribute("aria-selected") || (Um.setAttribute("aria-selected", "true"), Hm = Um) : Um.hasAttribute("aria-selected") && (Um.removeAttribute("aria-selected"), Um.removeAttribute("aria-describedby")) : dm--;
        return Hm && function(mm, Hm) {
          let Um = mm.getBoundingClientRect(),
            dm = Hm.getBoundingClientRect(),
            xm = Um.height / mm.offsetHeight;
          dm.top < Um.top ? mm.scrollTop -= (Um.top - dm.top) / xm : dm.bottom > Um.bottom && (mm.scrollTop += (dm.bottom - Um.bottom) / xm)
        }(this.list, Hm), Hm
      }
      measureInfo() {
        let mm = this.dom.querySelector("[aria-selected]");
        if (!mm || !this.info) return null;
        let Hm = this.dom.getBoundingClientRect(),
          Um = this.info.getBoundingClientRect(),
          dm = mm.getBoundingClientRect(),
          xm = this.space;
        if (!xm) {
          let mm = this.dom.ownerDocument.documentElement;
          xm = {
            left: 0,
            top: 0,
            right: mm.clientWidth,
            bottom: mm.clientHeight
          }
        }
        return dm.top > Math.min(xm.bottom, Hm.bottom) - 10 || dm.bottom < Math.max(xm.top, Hm.top) + 10 ? null : this.view.state.facet(Mm).positionInfo(this.view, Hm, dm, Um, xm, this.dom)
      }
      placeInfo(mm) {
        this.info && (mm ? (mm.style && (this.info.style.cssText = mm.style), this.info.className = "cm-tooltip cm-completionInfo " + (mm.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(mm, Hm, Um) {
        const dm = document.createElement("ul");
        dm.id = Hm, dm.setAttribute("role", "listbox"), dm.setAttribute("aria-expanded", "true"), dm.setAttribute("aria-label", this.view.state.phrase("Completions")), dm.addEventListener("mousedown", (mm => {
          mm.target == dm && mm.preventDefault()
        }));
        let xm = null;
        for (let Am = Um.from; Am < Um.to; Am++) {
          let {
            completion: Dm,
            match: Bm
          } = mm[Am], {
            section: Pm
          } = Dm;
          if (Pm) {
            let mm = "string" == typeof Pm ? Pm : Pm.name;
            if (mm != xm && (Am > Um.from || 0 == Um.from))
              if (xm = mm, "string" != typeof Pm && Pm.header) dm.appendChild(Pm.header(Pm));
              else {
                dm.appendChild(document.createElement("completion-section")).textContent = mm
              }
          }
          const Lm = dm.appendChild(document.createElement("li"));
          Lm.id = Hm + "-" + Am, Lm.setAttribute("role", "option");
          let Fm = this.optionClass(Dm);
          Fm && (Lm.className = Fm);
          for (let mm of this.optionContent) {
            let Hm = mm(Dm, this.view.state, this.view, Bm);
            Hm && Lm.appendChild(Hm)
          }
        }
        return Um.from && dm.classList.add("cm-completionListIncompleteTop"), Um.to < mm.length && dm.classList.add("cm-completionListIncompleteBottom"), dm
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function tm(mm, Hm) {
      return Um => new Xm(Um, mm, Hm)
    }

    function jm(mm) {
      return 100 * (mm.boost || 0) + (mm.apply ? 10 : 0) + (mm.info ? 5 : 0) + (mm.type ? 1 : 0)
    }
    class Zm {
      constructor(mm, Hm, Um, dm, xm, Am) {
        this.options = mm, this.attrs = Hm, this.tooltip = Um, this.timestamp = dm, this.selected = xm, this.disabled = Am
      }
      setSelected(mm, Hm) {
        return mm == this.selected || mm >= this.options.length ? this : new Zm(this.options, zm(Hm, mm), this.tooltip, this.timestamp, mm, this.disabled)
      }
      static build(mm, Hm, Um, dm, xm, Am) {
        if (dm && !Am && mm.some((mm => mm.isPending))) return dm.setDisabled();
        let Dm = function(mm, Hm) {
          let Um = [],
            dm = null,
            xm = null,
            Am = mm => {
              Um.push(mm);
              let {
                section: Hm
              } = mm.completion;
              if (Hm) {
                dm || (dm = []);
                let mm = "string" == typeof Hm ? Hm : Hm.name;
                dm.some((Hm => Hm.name == mm)) || dm.push("string" == typeof Hm ? {
                  name: mm
                } : Hm)
              }
            },
            Dm = Hm.facet(Mm);
          for (let hm of mm)
            if (hm.hasResult()) {
              let mm = hm.result.getMatch;
              if (!1 === hm.result.filter)
                for (let Hm of hm.result.options) Am(new Fm(Hm, hm.source, mm ? mm(Hm) : [], 1e9 - Um.length));
              else {
                let Um, dm = Hm.sliceDoc(hm.from, hm.to),
                  Bm = Dm.filterStrict ? new pm(dm) : new sm(dm);
                for (let Hm of hm.result.options)
                  if (Um = Bm.match(Hm.label)) {
                    let dm = Hm.displayLabel ? mm ? mm(Hm, Um.matched) : [] : Um.matched,
                      Dm = Um.score + (Hm.boost || 0);
                    if (Am(new Fm(Hm, hm.source, dm, Dm)), "object" == typeof Hm.section && "dynamic" === Hm.section.rank) {
                      let {
                        name: mm
                      } = Hm.section;
                      xm || (xm = Object.create(null)), xm[mm] = Math.max(Dm, xm[mm] || -1e9)
                    }
                  }
              }
            } if (dm) {
            let mm = Object.create(null),
              Hm = 0,
              Am = (mm, Hm) => ("dynamic" === mm.rank && "dynamic" === Hm.rank ? xm[Hm.name] - xm[mm.name] : 0) || ("number" == typeof mm.rank ? mm.rank : 1e9) - ("number" == typeof Hm.rank ? Hm.rank : 1e9) || (mm.name < Hm.name ? -1 : 1);
            for (let Um of dm.sort(Am)) Hm -= 1e5, mm[Um.name] = Hm;
            for (let dm of Um) {
              let {
                section: Hm
              } = dm.completion;
              Hm && (dm.score += mm["string" == typeof Hm ? Hm : Hm.name])
            }
          }
          let Bm = [],
            Pm = null,
            Lm = Dm.compareCompletions;
          for (let Fm of Um.sort(((mm, Hm) => Hm.score - mm.score || Lm(mm.completion, Hm.completion)))) {
            let mm = Fm.completion;
            !Pm || Pm.label != mm.label || Pm.detail != mm.detail || null != Pm.type && null != mm.type && Pm.type != mm.type || Pm.apply != mm.apply || Pm.boost != mm.boost ? Bm.push(Fm) : jm(Fm.completion) > jm(Pm) && (Bm[Bm.length - 1] = Fm), Pm = Fm.completion
          }
          return Bm
        }(mm, Hm);
        if (!Dm.length) return dm && mm.some((mm => mm.isPending)) ? dm.setDisabled() : null;
        let Bm = Hm.facet(Mm).selectOnOpen ? 0 : -1;
        if (dm && dm.selected != Bm && -1 != dm.selected) {
          let mm = dm.options[dm.selected].completion;
          for (let Hm = 0; Hm < Dm.length; Hm++)
            if (Dm[Hm].completion == mm) {
              Bm = Hm;
              break
            }
        }
        return new Zm(Dm, zm(Um, Bm), {
          pos: mm.reduce(((mm, Hm) => Hm.hasResult() ? Math.min(mm, Hm.from) : mm), 1e8),
          create: ym,
          above: xm.aboveCursor
        }, dm ? dm.timestamp : Date.now(), Bm, !1)
      }
      map(mm) {
        return new Zm(this.options, this.attrs, {
          ...this.tooltip,
          pos: mm.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Zm(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Cm {
      constructor(mm, Hm, Um) {
        this.active = mm, this.id = Hm, this.open = Um
      }
      static start() {
        return new Cm(Jm, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(mm) {
        let {
          state: Hm
        } = mm, Um = Hm.facet(Mm), dm = (Um.override || Hm.languageDataAt("autocomplete", hm(Hm)).map(lm)).map((Hm => (this.active.find((mm => mm.source == Hm)) || new Tm(Hm, this.active.some((mm => 0 != mm.state)) ? 1 : 0)).update(mm, Um)));
        dm.length == this.active.length && dm.every(((mm, Hm) => mm == this.active[Hm])) && (dm = this.active);
        let xm = this.open,
          Am = mm.effects.some((mm => mm.is(Sm)));
        xm && mm.docChanged && (xm = xm.map(mm.changes)), mm.selection || dm.some((Hm => Hm.hasResult() && mm.changes.touchesRange(Hm.from, Hm.to))) || ! function(mm, Hm) {
          if (mm == Hm) return !0;
          for (let Um = 0, dm = 0;;) {
            for (; Um < mm.length && !mm[Um].hasResult();) Um++;
            for (; dm < Hm.length && !Hm[dm].hasResult();) dm++;
            let xm = Um == mm.length,
              Am = dm == Hm.length;
            if (xm || Am) return xm == Am;
            if (mm[Um++].result != Hm[dm++].result) return !1
          }
        }(dm, this.active) || Am ? xm = Zm.build(dm, Hm, this.id, xm, Um, Am) : xm && xm.disabled && !dm.some((mm => mm.isPending)) && (xm = null), !xm && dm.every((mm => !mm.isPending)) && dm.some((mm => mm.hasResult())) && (dm = dm.map((mm => mm.hasResult() ? new Tm(mm.source, 0) : mm)));
        for (let Dm of mm.effects) Dm.is(qm) && (xm = xm && xm.setSelected(Dm.value, this.id));
        return dm == this.active && xm == this.open ? this : new Cm(dm, this.id, xm)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? nm : om
      }
    }
    const nm = {
        "aria-autocomplete": "list"
      },
      om = {};

    function zm(mm, Hm) {
      let Um = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": mm
      };
      return Hm > -1 && (Um["aria-activedescendant"] = mm + "-" + Hm), Um
    }
    const Jm = [];

    function um(mm, Hm) {
      if (mm.isUserEvent("input.complete")) {
        let Um = mm.annotation(am);
        if (Um && Hm.activateOnCompletion(Um)) return 12
      }
      let Um = mm.isUserEvent("input.type");
      return Um && Hm.activateOnTyping ? 5 : Um ? 1 : mm.isUserEvent("delete.backward") ? 2 : mm.selection ? 8 : mm.docChanged ? 16 : 0
    }
    class Tm {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = mm, this.state = Hm, this.explicit = Um
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(mm, Hm) {
        let Um = um(mm, Hm),
          dm = this;
        (8 & Um || 16 & Um && this.touches(mm)) && (dm = new Tm(dm.source, 0)), 4 & Um && 0 == dm.state && (dm = new Tm(this.source, 1)), dm = dm.updateFor(mm, Um);
        for (let xm of mm.effects)
          if (xm.is(Im)) dm = new Tm(dm.source, 1, xm.value);
          else if (xm.is(Nm)) dm = new Tm(dm.source, 0);
        else if (xm.is(Sm))
          for (let mm of xm.value) mm.source == dm.source && (dm = mm);
        return dm
      }
      updateFor(mm, Hm) {
        return this.map(mm.changes)
      }
      map(mm) {
        return this
      }
      touches(mm) {
        return mm.changes.touchesRange(hm(mm.state))
      }
    }
    class em extends Tm {
      constructor(mm, Hm, Um, dm, xm, Am) {
        super(mm, 3, Hm), this.limit = Um, this.result = dm, this.from = xm, this.to = Am
      }
      hasResult() {
        return !0
      }
      updateFor(mm, Hm) {
        var Um;
        if (!(3 & Hm)) return this.map(mm.changes);
        let dm = this.result;
        dm.map && !mm.changes.empty && (dm = dm.map(dm, mm.changes));
        let xm = mm.changes.mapPos(this.from),
          Am = mm.changes.mapPos(this.to, 1),
          Bm = hm(mm.state);
        if (Bm > Am || !dm || 2 & Hm && (hm(mm.startState) == this.from || Bm < this.limit)) return new Tm(this.source, 4 & Hm ? 1 : 0);
        let Pm = mm.changes.mapPos(this.limit);
        return function(mm, Hm, Um, dm) {
          if (!mm) return !1;
          let xm = Hm.sliceDoc(Um, dm);
          return "function" == typeof mm ? mm(xm, Um, dm, Hm) : bm(mm, !0).test(xm)
        }(dm.validFor, mm.state, xm, Am) ? new em(this.source, this.explicit, Pm, dm, xm, Am) : dm.update && (dm = dm.update(dm, xm, Am, new Dm(mm.state, Bm, !1))) ? new em(this.source, this.explicit, Pm, dm, dm.from, null !== (Um = dm.to) && void 0 !== Um ? Um : hm(mm.state)) : new Tm(this.source, 1, this.explicit)
      }
      map(mm) {
        if (mm.empty) return this;
        return (this.result.map ? this.result.map(this.result, mm) : this.result) ? new em(this.source, this.explicit, mm.mapPos(this.limit), this.result, mm.mapPos(this.from), mm.mapPos(this.to, 1)) : new Tm(this.source, 0)
      }
      touches(mm) {
        return mm.changes.touchesRange(this.from, this.to)
      }
    }
    const Sm = dm.E.define({
        map: (mm, Hm) => mm.map((mm => mm.map(Hm)))
      }),
      rm = dm.H.define({
        create: () => Cm.start(),
        update: (mm, Hm) => mm.update(Hm),
        provide: mm => [xm.ib.from(mm, (mm => mm.tooltip)), xm.e.contentAttributes.from(mm, (mm => mm.attrs))]
      });

    function gm(mm, Hm) {
      const Um = Hm.completion.apply || Hm.completion.label;
      let dm = mm.state.field(rm).active.find((mm => mm.source == Hm.source));
      return dm instanceof em && ("string" == typeof Um ? mm.dispatch({
        ...km(mm.state, Um, dm.from, dm.to),
        annotations: am.of(Hm.completion)
      }) : Um(mm, Hm.completion, dm.from, dm.to), !0)
    }
    const ym = tm(rm, gm);

    function Em(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Um => {
        let dm = Um.state.field(rm, !1);
        if (!dm || !dm.open || dm.open.disabled || Date.now() - dm.open.timestamp < Um.state.facet(Mm).interactionDelay) return !1;
        let Am, Dm = 1;
        "page" == Hm && (Am = (0, xm.C)(Um, dm.open.tooltip)) && (Dm = Math.max(2, Math.floor(Am.dom.offsetHeight / Am.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Bm
        } = dm.open.options, Pm = dm.open.selected > -1 ? dm.open.selected + Dm * (mm ? 1 : -1) : mm ? 0 : Bm - 1;
        return Pm < 0 ? Pm = "page" == Hm ? 0 : Bm - 1 : Pm >= Bm && (Pm = "page" == Hm ? Bm - 1 : 0), Um.dispatch({
          effects: qm.of(Pm)
        }), !0
      }
    }
    const Vm = mm => !!mm.state.field(rm, !1) && (mm.dispatch({
      effects: Im.of(!0)
    }), !0);
    class Wm {
      constructor(mm, Hm) {
        this.active = mm, this.context = Hm, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Om = xm.l.fromClass(class {
        constructor(mm) {
          this.view = mm, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let Hm of mm.state.field(rm).active) Hm.isPending && this.startQuery(Hm)
        }
        update(mm) {
          let Hm = mm.state.field(rm),
            Um = mm.state.facet(Mm);
          if (!mm.selectionSet && !mm.docChanged && mm.startState.field(rm) == Hm) return;
          let dm = mm.transactions.some((mm => {
            let Hm = um(mm, Um);
            return 8 & Hm || (mm.selection || mm.docChanged) && !(3 & Hm)
          }));
          for (let Bm = 0; Bm < this.running.length; Bm++) {
            let Hm = this.running[Bm];
            if (dm || Hm.context.abortOnDocChange && mm.docChanged || Hm.updates.length + mm.transactions.length > 50 && Date.now() - Hm.time > 1e3) {
              for (let mm of Hm.context.abortListeners) try {
                mm()
              } catch (Dm) {
                (0, xm.W)(this.view.state, Dm)
              }
              Hm.context.abortListeners = null, this.running.splice(Bm--, 1)
            } else Hm.updates.push(...mm.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), mm.transactions.some((mm => mm.effects.some((mm => mm.is(Im))))) && (this.pendingStart = !0);
          let Am = this.pendingStart ? 50 : Um.activateOnTypingDelay;
          if (this.debounceUpdate = Hm.active.some((mm => mm.isPending && !this.running.some((Hm => Hm.active.source == mm.source)))) ? setTimeout((() => this.startUpdate()), Am) : -1, 0 != this.composing)
            for (let xm of mm.transactions) xm.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && xm.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: mm
          } = this.view, Hm = mm.field(rm);
          for (let Um of Hm.active) Um.isPending && !this.running.some((mm => mm.active.source == Um.source)) && this.startQuery(Um);
          this.running.length && Hm.open && Hm.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Mm).updateSyncTime))
        }
        startQuery(mm) {
          let {
            state: Hm
          } = this.view, Um = hm(Hm), dm = new Dm(Hm, Um, mm.explicit, this.view), Am = new Wm(mm, dm);
          this.running.push(Am), Promise.resolve(mm.source(dm)).then((mm => {
            Am.context.aborted || (Am.done = mm || null, this.scheduleAccept())
          }), (mm => {
            this.view.dispatch({
              effects: Nm.of(null)
            }), (0, xm.W)(this.view.state, mm)
          }))
        }
        scheduleAccept() {
          this.running.every((mm => void 0 !== mm.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Mm).updateSyncTime))
        }
        accept() {
          var mm;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let Hm = [],
            Um = this.view.state.facet(Mm),
            dm = this.view.state.field(rm);
          for (let xm = 0; xm < this.running.length; xm++) {
            let Am = this.running[xm];
            if (void 0 === Am.done) continue;
            if (this.running.splice(xm--, 1), Am.done) {
              let dm = hm(Am.updates.length ? Am.updates[0].startState : this.view.state),
                xm = Math.min(dm, Am.done.from + (Am.active.explicit ? 0 : 1)),
                Dm = new em(Am.active.source, Am.active.explicit, xm, Am.done, Am.done.from, null !== (mm = Am.done.to) && void 0 !== mm ? mm : dm);
              for (let mm of Am.updates) Dm = Dm.update(mm, Um);
              if (Dm.hasResult()) {
                Hm.push(Dm);
                continue
              }
            }
            let Dm = dm.active.find((mm => mm.source == Am.active.source));
            if (Dm && Dm.isPending)
              if (null == Am.done) {
                let mm = new Tm(Am.active.source, 0);
                for (let Hm of Am.updates) mm = mm.update(Hm, Um);
                mm.isPending || Hm.push(mm)
              } else this.startQuery(Dm)
          }(Hm.length || dm.open && dm.open.disabled) && this.view.dispatch({
            effects: Sm.of(Hm)
          })
        }
      }, {
        eventHandlers: {
          blur(mm) {
            let Hm = this.view.state.field(rm, !1);
            if (Hm && Hm.tooltip && this.view.state.facet(Mm).closeOnBlur) {
              let Um = Hm.open && (0, xm.C)(this.view, Hm.open.tooltip);
              Um && Um.dom.contains(mm.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: Nm.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: Im.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      fm = "object" == typeof navigator && /Win/.test(navigator.platform),
      Gm = dm.t.highest(xm.e.domEventHandlers({
        keydown(mm, Hm) {
          let Um = Hm.state.field(rm, !1);
          if (!Um || !Um.open || Um.open.disabled || Um.open.selected < 0 || mm.key.length > 1 || mm.ctrlKey && (!fm || !mm.altKey) || mm.metaKey) return !1;
          let dm = Um.open.options[Um.open.selected],
            xm = Um.active.find((mm => mm.source == dm.source)),
            Am = dm.completion.commitCharacters || xm.result.commitCharacters;
          return Am && Am.indexOf(mm.key) > -1 && gm(Hm, dm), !1
        }
      })),
      wm = xm.e.baseTheme({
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
    class Ym {
      constructor(mm, Hm, Um, dm) {
        this.field = mm, this.line = Hm, this.from = Um, this.to = dm
      }
    }
    class im {
      constructor(mm, Hm, Um) {
        this.field = mm, this.from = Hm, this.to = Um
      }
      map(mm) {
        let Hm = mm.mapPos(this.from, -1, dm.p.TrackDel),
          Um = mm.mapPos(this.to, 1, dm.p.TrackDel);
        return null == Hm || null == Um ? null : new im(this.field, Hm, Um)
      }
    }
    class mH {
      constructor(mm, Hm) {
        this.lines = mm, this.fieldPositions = Hm
      }
      instantiate(mm, Hm) {
        let Um = [],
          dm = [Hm],
          xm = mm.doc.lineAt(Hm),
          Dm = /^\s*/.exec(xm.text)[0];
        for (let Pm of this.lines) {
          if (Um.length) {
            let Um = Dm,
              xm = /^\t*/.exec(Pm)[0].length;
            for (let Hm = 0; Hm < xm; Hm++) Um += mm.facet(Am.W);
            dm.push(Hm + Um.length - xm), Pm = Um + Pm.slice(xm)
          }
          Um.push(Pm), Hm += Pm.length + 1
        }
        let Bm = this.fieldPositions.map((mm => new im(mm.field, dm[mm.line] + mm.from, dm[mm.line] + mm.to)));
        return {
          text: Um,
          ub: Bm
        }
      }
      static parse(mm) {
        let Hm, Um = [],
          dm = [],
          xm = [];
        for (let Am of mm.split(/\r\n?|\n/)) {
          for (; Hm = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Am);) {
            let mm = Hm[1] ? +Hm[1] : null,
              Dm = Hm[2] || Hm[3] || "",
              Bm = -1,
              Pm = Dm.replace(/\\[{}]/g, (mm => mm[1]));
            for (let Hm = 0; Hm < Um.length; Hm++)(null != mm ? Um[Hm].seq == mm : Pm && Um[Hm].name == Pm) && (Bm = Hm);
            if (Bm < 0) {
              let Hm = 0;
              for (; Hm < Um.length && (null == mm || null != Um[Hm].seq && Um[Hm].seq < mm);) Hm++;
              Um.splice(Hm, 0, {
                seq: mm,
                name: Pm
              }), Bm = Hm;
              for (let mm of xm) mm.field >= Bm && mm.field++
            }
            for (let Um of xm)
              if (Um.line == dm.length && Um.from > Hm.index) {
                let mm = Hm[2] ? 3 + (Hm[1] || "").length : 2;
                Um.from -= mm, Um.to -= mm
              } xm.push(new Ym(Bm, dm.length, Hm.index, Hm.index + Pm.length)), Am = Am.slice(0, Hm.index) + Dm + Am.slice(Hm.index + Hm[0].length)
          }
          Am = Am.replace(/\\([{}])/g, ((mm, Hm, Um) => {
            for (let Am of xm) Am.line == dm.length && Am.from > Um && (Am.from--, Am.to--);
            return Hm
          })), dm.push(Am)
        }
        return new mH(dm, xm)
      }
    }
    let HH = xm.b.widget({
        widget: new class extends xm.p {
          toDOM() {
            let mm = document.createElement("span");
            return mm.className = "cm-snippetFieldPosition", mm
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      UH = xm.b.mark({
        class: "cm-snippetField"
      });
    class dH {
      constructor(mm, Hm) {
        this.ub = mm, this.active = Hm, this.deco = xm.b.set(mm.map((mm => (mm.from == mm.to ? HH : UH).range(mm.from, mm.to))), !0)
      }
      map(mm) {
        let Hm = [];
        for (let Um of this.ub) {
          let dm = Um.map(mm);
          if (!dm) return null;
          Hm.push(dm)
        }
        return new dH(Hm, this.active)
      }
      selectionInsideField(mm) {
        return mm.ub.every((mm => this.ub.some((Hm => Hm.field == this.active && Hm.from <= mm.from && Hm.to >= mm.to))))
      }
    }
    const xH = dm.E.define({
        map: (mm, Hm) => mm && mm.map(Hm)
      }),
      AH = dm.E.define(),
      DH = dm.H.define({
        create: () => null,
        update(mm, Hm) {
          for (let Um of Hm.effects) {
            if (Um.is(xH)) return Um.value;
            if (Um.is(AH) && mm) return new dH(mm.ub, Um.value)
          }
          return mm && Hm.docChanged && (mm = mm.map(Hm.changes)), mm && Hm.selection && !mm.selectionInsideField(Hm.selection) && (mm = null), mm
        },
        provide: mm => xm.e.KH.from(mm, (mm => mm ? mm.deco : xm.b.none))
      });

    function BH(mm, Hm) {
      return dm.j.create(mm.filter((mm => mm.field == Hm)).map((mm => dm.j.range(mm.from, mm.to))))
    }

    function PH(mm) {
      let Hm = mH.parse(mm);
      return (mm, Um, xm, Am) => {
        let {
          text: Dm,
          ub: Bm
        } = Hm.instantiate(mm.state, xm), {
          main: Pm
        } = mm.state.selection, Lm = {
          changes: {
            from: xm,
            to: Am == Pm.from ? Pm.to : Am,
            insert: dm.I.of(Dm)
          },
          scrollIntoView: !0,
          annotations: Um ? [am.of(Um), dm.L.userEvent.of("input.complete")] : void 0
        };
        if (Bm.length && (Lm.selection = BH(Bm, 0)), Bm.some((mm => mm.field > 0))) {
          let Hm = new dH(Bm, 0),
            Um = Lm.effects = [xH.of(Hm)];
          void 0 === mm.state.field(DH, !1) && Um.push(dm.E.appendConfig.of([DH, bH, kH, wm]))
        }
        mm.dispatch(mm.state.update(Lm))
      }
    }

    function LH(mm) {
      return Hm => {
        let {
          state: Um,
          dispatch: dm
        } = Hm, xm = Um.field(DH, !1);
        if (!xm || mm < 0 && 0 == xm.active) return !1;
        let Am = xm.active + mm,
          Dm = mm > 0 && !xm.ub.some((Hm => Hm.field == Am + mm));
        return dm(Um.update({
          selection: BH(xm.ub, Am),
          effects: xH.of(Dm ? null : new dH(xm.ub, Am)),
          scrollIntoView: !0
        })), !0
      }
    }
    const FH = [{
        key: "Tab",
        run: LH(1),
        shift: LH(-1)
      }, {
        key: "Escape",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm;
          return !!Hm.field(DH, !1) && (Um(Hm.update({
            effects: xH.of(null)
          })), !0)
        }
      }],
      hH = dm.o.define({
        combine: mm => mm.length ? mm[0] : FH
      }),
      bH = dm.t.highest(xm.Q.compute([hH], (mm => mm.facet(hH))));

    function aH(mm, Hm) {
      return {
        ...Hm,
        apply: PH(mm)
      }
    }
    const kH = xm.e.domEventHandlers({
      mousedown(mm, Hm) {
        let Um, dm = Hm.state.field(DH, !1);
        if (!dm || null == (Um = Hm.posAtCoords({
            x: mm.clientX,
            y: mm.clientY
          }))) return !1;
        let xm = dm.ub.find((mm => mm.from <= Um && mm.to >= Um));
        return !(!xm || xm.field == dm.active) && (Hm.dispatch({
          selection: BH(dm.ub, xm.field),
          effects: xH.of(dm.ub.some((mm => mm.field > xm.field)) ? new dH(dm.ub, xm.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const RH = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      lH = dm.E.define({
        map(mm, Hm) {
          let Um = Hm.mapPos(mm, -1, dm.p.TrackAfter);
          return null == Um ? void 0 : Um
        }
      }),
      IH = new class extends dm.C {};
    IH.startSide = 1, IH.endSide = -1;
    const NH = dm.H.define({
      create: () => dm.A.empty,
      update(mm, Hm) {
        if (mm = mm.map(Hm.changes), Hm.selection) {
          let Um = Hm.state.doc.lineAt(Hm.selection.main.head);
          mm = mm.update({
            filter: mm => mm >= Um.from && mm <= Um.to
          })
        }
        for (let Um of Hm.effects) Um.is(lH) && (mm = mm.update({
          add: [IH.range(Um.value, Um.value + 1)]
        }));
        return mm
      }
    });

    function sH() {
      return [qH, NH]
    }
    const pH = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function MH(mm) {
      for (let Hm = 0; Hm < 16; Hm += 2)
        if (pH.charCodeAt(Hm) == mm) return pH.charAt(Hm + 1);
      return (0, dm.cb)(mm < 128 ? mm : mm + 1)
    }

    function KH(mm, Hm) {
      return mm.languageDataAt("closeBrackets", Hm)[0] || RH
    }
    const QH = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      qH = xm.e.inputHandler.of(((mm, Hm, Um, xm) => {
        if ((QH ? mm.composing : mm.compositionStarted) || mm.state.readOnly) return !1;
        let Am = mm.state.selection.main;
        if (xm.length > 2 || 2 == xm.length && 1 == (0, dm.R)((0, dm.N)(xm, 0)) || Hm != Am.from || Um != Am.to) return !1;
        let Dm = function(mm, Hm) {
          let Um = KH(mm, mm.selection.main.head),
            xm = Um.brackets || RH.brackets;
          for (let Am of xm) {
            let Dm = MH((0, dm.N)(Am, 0));
            if (Hm == Am) return Dm == Am ? ZH(mm, Am, xm.indexOf(Am + Am + Am) > -1, Um) : tH(mm, Am, Dm, Um.before || RH.before);
            if (Hm == Dm && vH(mm, mm.selection.main.from)) return jH(mm, Am, Dm)
          }
          return null
        }(mm.state, xm);
        return !!Dm && (mm.dispatch(Dm), !0)
      })),
      cH = [{
        key: "Backspace",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm;
          if (Hm.readOnly) return !1;
          let xm = KH(Hm, Hm.selection.main.head).brackets || RH.brackets,
            Am = null,
            Dm = Hm.changeByRange((mm => {
              if (mm.empty) {
                let Um = function(mm, Hm) {
                  let Um = mm.sliceString(Hm - 2, Hm);
                  return (0, dm.R)((0, dm.N)(Um, 0)) == Um.length ? Um : Um.slice(1)
                }(Hm.doc, mm.head);
                for (let Am of xm)
                  if (Am == Um && XH(Hm.doc, mm.head) == MH((0, dm.N)(Am, 0))) return {
                    changes: {
                      from: mm.head - Am.length,
                      to: mm.head + Am.length
                    },
                    range: dm.j.cursor(mm.head - Am.length)
                  }
              }
              return {
                range: Am = mm
              }
            }));
          return Am || Um(Hm.update(Dm, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Am
        }
      }];

    function vH(mm, Hm) {
      let Um = !1;
      return mm.field(NH).between(0, mm.doc.length, (mm => {
        mm == Hm && (Um = !0)
      })), Um
    }

    function XH(mm, Hm) {
      let Um = mm.sliceString(Hm, Hm + 2);
      return Um.slice(0, (0, dm.R)((0, dm.N)(Um, 0)))
    }

    function tH(mm, Hm, Um, xm) {
      let Am = null,
        Dm = mm.changeByRange((Dm => {
          if (!Dm.empty) return {
            changes: [{
              insert: Hm,
              from: Dm.from
            }, {
              insert: Um,
              from: Dm.to
            }],
            effects: lH.of(Dm.to + Hm.length),
            range: dm.j.range(Dm.anchor + Hm.length, Dm.head + Hm.length)
          };
          let Bm = XH(mm.doc, Dm.head);
          return !Bm || /\s/.test(Bm) || xm.indexOf(Bm) > -1 ? {
            changes: {
              insert: Hm + Um,
              from: Dm.head
            },
            effects: lH.of(Dm.head + Hm.length),
            range: dm.j.cursor(Dm.head + Hm.length)
          } : {
            range: Am = Dm
          }
        }));
      return Am ? null : mm.update(Dm, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function jH(mm, Hm, Um) {
      let xm = null,
        Am = mm.changeByRange((Hm => Hm.empty && XH(mm.doc, Hm.head) == Um ? {
          changes: {
            from: Hm.head,
            to: Hm.head + Um.length,
            insert: Um
          },
          range: dm.j.cursor(Hm.head + Um.length)
        } : xm = {
          range: Hm
        }));
      return xm ? null : mm.update(Am, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function ZH(mm, Hm, Um, xm) {
      let Dm = xm.stringPrefixes || RH.stringPrefixes,
        Bm = null,
        Pm = mm.changeByRange((xm => {
          if (!xm.empty) return {
            changes: [{
              insert: Hm,
              from: xm.from
            }, {
              insert: Hm,
              from: xm.to
            }],
            effects: lH.of(xm.to + Hm.length),
            range: dm.j.range(xm.anchor + Hm.length, xm.head + Hm.length)
          };
          let Pm, Lm = xm.head,
            Fm = XH(mm.doc, Lm);
          if (Fm == Hm) {
            if (CH(mm, Lm)) return {
              changes: {
                insert: Hm + Hm,
                from: Lm
              },
              effects: lH.of(Lm + Hm.length),
              range: dm.j.cursor(Lm + Hm.length)
            };
            if (vH(mm, Lm)) {
              let xm = Um && mm.sliceDoc(Lm, Lm + 3 * Hm.length) == Hm + Hm + Hm ? Hm + Hm + Hm : Hm;
              return {
                changes: {
                  from: Lm,
                  to: Lm + xm.length,
                  insert: xm
                },
                range: dm.j.cursor(Lm + xm.length)
              }
            }
          } else {
            if (Um && mm.sliceDoc(Lm - 2 * Hm.length, Lm) == Hm + Hm && (Pm = nH(mm, Lm - 2 * Hm.length, Dm)) > -1 && CH(mm, Pm)) return {
              changes: {
                insert: Hm + Hm + Hm + Hm,
                from: Lm
              },
              effects: lH.of(Lm + Hm.length),
              range: dm.j.cursor(Lm + Hm.length)
            };
            if (mm.charCategorizer(Lm)(Fm) != dm.i.Word && nH(mm, Lm, Dm) > -1 && ! function(mm, Hm, Um, dm) {
                let xm = (0, Am.hb)(mm).resolveInner(Hm, -1),
                  Dm = dm.reduce(((mm, Hm) => Math.max(mm, Hm.length)), 0);
                for (let Am = 0; Am < 5; Am++) {
                  let Am = mm.sliceDoc(xm.from, Math.min(xm.to, xm.from + Um.length + Dm)),
                    Bm = Am.indexOf(Um);
                  if (!Bm || Bm > -1 && dm.indexOf(Am.slice(0, Bm)) > -1) {
                    let Hm = xm.firstChild;
                    for (; Hm && Hm.from == xm.from && Hm.to - Hm.from > Um.length + Bm;) {
                      if (mm.sliceDoc(Hm.to - Um.length, Hm.to) == Um) return !1;
                      Hm = Hm.firstChild
                    }
                    return !0
                  }
                  let Pm = xm.to == Hm && xm.parent;
                  if (!Pm) break;
                  xm = Pm
                }
                return !1
              }(mm, Lm, Hm, Dm)) return {
              changes: {
                insert: Hm + Hm,
                from: Lm
              },
              effects: lH.of(Lm + Hm.length),
              range: dm.j.cursor(Lm + Hm.length)
            }
          }
          return {
            range: Bm = xm
          }
        }));
      return Bm ? null : mm.update(Pm, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function CH(mm, Hm) {
      let Um = (0, Am.hb)(mm).resolveInner(Hm + 1);
      return Um.parent && Um.from == Hm
    }

    function nH(mm, Hm, Um) {
      let xm = mm.charCategorizer(Hm);
      if (xm(mm.sliceDoc(Hm - 1, Hm)) != dm.i.Word) return Hm;
      for (let Am of Um) {
        let Um = Hm - Am.length;
        if (mm.sliceDoc(Um, Hm) == Am && xm(mm.sliceDoc(Um - 1, Um)) != dm.i.Word) return Um
      }
      return -1
    }

    function oH() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Gm, rm, Mm.of(mm), Om, JH, wm]
    }
    const zH = [{
        key: "Ctrl-Space",
        run: Vm
      }, {
        mac: "Alt-`",
        run: Vm
      }, {
        mac: "Alt-i",
        run: Vm
      }, {
        key: "Escape",
        run: mm => {
          let Hm = mm.state.field(rm, !1);
          return !(!Hm || !Hm.active.some((mm => 0 != mm.state))) && (mm.dispatch({
            effects: Nm.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: Em(!0)
      }, {
        key: "ArrowUp",
        run: Em(!1)
      }, {
        key: "PageDown",
        run: Em(!0, "page")
      }, {
        key: "PageUp",
        run: Em(!1, "page")
      }, {
        key: "Enter",
        run: mm => {
          let Hm = mm.state.field(rm, !1);
          return !(mm.state.readOnly || !Hm || !Hm.open || Hm.open.selected < 0 || Hm.open.disabled || Date.now() - Hm.open.timestamp < mm.state.facet(Mm).interactionDelay) && gm(mm, Hm.open.options[Hm.open.selected])
        }
      }],
      JH = dm.t.highest(xm.Q.computeN([Mm], (mm => mm.facet(Mm).defaultKeymap ? [zH] : [])))
  },
  55519: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm,
      c: () => bm,
      g: () => Fm,
      k: () => hm
    });
    var dm = Um(55379);
    class xm {
      constructor(mm, Hm, Um, dm) {
        this.origin = mm, this.changes = Hm, this.effects = Um, this.clientID = dm
      }
    }
    class Am {
      constructor(mm, Hm) {
        this.version = mm, this.unconfirmed = Hm
      }
    }
    const Dm = dm.o.define({
        combine(mm) {
          let Hm = (0, dm.V)(mm, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: mm => mm
          });
          return null == Hm.clientID && (Hm.clientID = mm.length && mm[0].generatedID || ""), Hm
        }
      }),
      Bm = dm.c.define(),
      Pm = dm.H.define({
        create: mm => new Am(mm.facet(Dm).startVersion, []),
        update(mm, Hm) {
          let Um = Hm.annotation(Bm);
          if (Um) return Um;
          let {
            sharedEffects: dm,
            clientID: Pm
          } = Hm.startState.facet(Dm), Lm = dm(Hm);
          return Lm.length || !Hm.changes.empty ? new Am(mm.version, mm.unconfirmed.concat(new xm(Hm, Hm.changes, Lm, Pm))) : mm
        }
      });

    function Lm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Pm, Dm.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, mm))]
    }

    function Fm(mm, Hm) {
      let {
        version: Um,
        unconfirmed: Lm
      } = mm.field(Pm), {
        clientID: Fm
      } = mm.facet(Dm);
      Um += Hm.length;
      let hm = [],
        bm = null,
        am = 0;
      for (let xm of Hm) {
        let mm = am < Lm.length ? Lm[am] : null;
        mm && mm.clientID == xm.clientID ? (bm && (bm = bm.map(mm.changes, !0)), hm = dm.E.mapEffects(hm, xm.changes), am++) : (hm = dm.E.mapEffects(hm, xm.changes), xm.effects && (hm = hm.concat(xm.effects)), bm = bm ? bm.compose(xm.changes) : xm.changes)
      }
      if (am && (Lm = Lm.slice(am)), Lm.length && (bm && (Lm = Lm.map((mm => {
          let Hm = mm.changes.map(bm);
          return bm = bm.map(mm.changes, !0), new xm(mm.origin, Hm, dm.E.mapEffects(mm.effects, bm), Fm)
        }))), hm.length)) {
        let mm = Lm.reduce(((mm, Hm) => mm.compose(Hm.changes)), dm.ChangeSet.empty(Lm[0].changes.length));
        hm = dm.E.mapEffects(hm, mm)
      }
      return bm ? mm.update({
        changes: bm,
        effects: hm,
        annotations: [dm.L.addToHistory.of(!1), dm.L.remote.of(!0), Bm.of(new Am(Um, Lm))],
        filter: !1
      }) : mm.update({
        annotations: [Bm.of(new Am(Um, Lm))]
      })
    }

    function hm(mm) {
      return mm.field(Pm).unconfirmed
    }

    function bm(mm) {
      return mm.field(Pm).version
    }
  },
  55410: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => lH
    });
    var dm = Um(55394);
    class xm {
      constructor(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
        let Lm = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Fm = arguments.length > 10 ? arguments[10] : void 0;
        this.p = mm, this.stack = Hm, this.state = Um, this.reducePos = dm, this.pos = xm, this.score = Am, this.buffer = Dm, this.bufferBase = Bm, this.curContext = Pm, this.lookAhead = Lm, this.parent = Fm
      }
      toString() {
        return `[${this.stack.filter(((mm,Hm)=>Hm%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dm = mm.parser.context;
        return new xm(mm, [], Hm, Um, Um, 0, [], 0, dm ? new Am(dm, dm.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(mm, Hm) {
        this.stack.push(this.state, Hm, this.bufferBase + this.buffer.length), this.state = mm
      }
      reduce(mm) {
        var Hm;
        let Um = mm >> 19,
          dm = 65535 & mm,
          {
            parser: xm
          } = this.p,
          Am = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Dm = xm.dynamicPrecedence(dm);
        if (Dm && (this.score += Dm), 0 == Um) return this.pushState(xm.getGoto(this.state, dm, !0), this.reducePos), dm < xm.minRepeatTerm && this.storeNode(dm, this.reducePos, this.reducePos, Am ? 8 : 4, !0), void this.reduceContext(dm, this.reducePos);
        let Bm = this.stack.length - 3 * (Um - 1) - (262144 & mm ? 6 : 0),
          Pm = Bm ? this.stack[Bm - 2] : this.p.ub[0].from,
          Lm = this.reducePos - Pm;
        Lm >= 2e3 && !(null === (Hm = this.p.parser.nodeSet.types[dm]) || void 0 === Hm ? void 0 : Hm.isAnonymous) && (Pm == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Lm) : this.p.lastBigReductionSize < Lm && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Pm, this.p.lastBigReductionSize = Lm));
        let Fm = Bm ? this.stack[Bm - 1] : 0,
          hm = this.bufferBase + this.buffer.length - Fm;
        if (dm < xm.minRepeatTerm || 131072 & mm) {
          let mm = xm.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(dm, Pm, mm, hm + 4, !0)
        }
        if (262144 & mm) this.state = this.stack[Bm];
        else {
          let mm = this.stack[Bm - 3];
          this.state = xm.getGoto(mm, dm, !0)
        }
        for (; this.stack.length > Bm;) this.stack.pop();
        this.reduceContext(dm, Pm)
      }
      storeNode(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == mm && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let mm = this,
            dm = this.buffer.length;
          if (0 == dm && mm.parent && (dm = mm.bufferBase - mm.parent.bufferBase, mm = mm.parent), dm > 0 && 0 == mm.buffer[dm - 4] && mm.buffer[dm - 1] > -1) {
            if (Hm == Um) return;
            if (mm.buffer[dm - 2] >= Hm) return void(mm.buffer[dm - 2] = Um)
          }
        }
        if (xm && this.pos != Um) {
          let xm = this.buffer.length;
          if (xm > 0 && (0 != this.buffer[xm - 4] || this.buffer[xm - 1] < 0)) {
            let mm = !1;
            for (let Hm = xm; Hm > 0 && this.buffer[Hm - 2] > Um; Hm -= 4)
              if (this.buffer[Hm - 1] >= 0) {
                mm = !0;
                break
              } if (mm)
              for (; xm > 0 && this.buffer[xm - 2] > Um;) this.buffer[xm] = this.buffer[xm - 4], this.buffer[xm + 1] = this.buffer[xm - 3], this.buffer[xm + 2] = this.buffer[xm - 2], this.buffer[xm + 3] = this.buffer[xm - 1], xm -= 4, dm > 4 && (dm -= 4)
          }
          this.buffer[xm] = mm, this.buffer[xm + 1] = Hm, this.buffer[xm + 2] = Um, this.buffer[xm + 3] = dm
        } else this.buffer.push(mm, Hm, Um, dm)
      }
      shift(mm, Hm, Um, dm) {
        if (131072 & mm) this.pushState(65535 & mm, this.pos);
        else if (0 == (262144 & mm)) {
          let xm = mm,
            {
              parser: Am
            } = this.p;
          this.pos = dm;
          let Dm = Am.stateFlag(xm, 1);
          !Dm && (dm > Um || Hm <= Am.maxNode) && (this.reducePos = dm), this.pushState(xm, Dm ? Um : Math.min(Um, this.reducePos)), this.shiftContext(Hm, Um), Hm <= Am.maxNode && this.buffer.push(Hm, Um, dm, 4)
        } else this.pos = dm, this.shiftContext(Hm, Um), Hm <= this.p.parser.maxNode && this.buffer.push(Hm, Um, dm, 4)
      }
      apply(mm, Hm, Um, dm) {
        65536 & mm ? this.reduce(mm) : this.shift(mm, Hm, Um, dm)
      }
      useNode(mm, Hm) {
        let Um = this.p.reused.length - 1;
        (Um < 0 || this.p.reused[Um] != mm) && (this.p.reused.push(mm), Um++);
        let dm = this.pos;
        this.reducePos = this.pos = dm + mm.length, this.pushState(Hm, dm), this.buffer.push(Um, dm, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, mm, this, this.p.stream.reset(this.pos - mm.length)))
      }
      split() {
        let mm = this,
          Hm = mm.buffer.length;
        for (; Hm > 0 && mm.buffer[Hm - 2] > mm.reducePos;) Hm -= 4;
        let Um = mm.buffer.slice(Hm),
          dm = mm.bufferBase + Hm;
        for (; mm && dm == mm.bufferBase;) mm = mm.parent;
        return new xm(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Um, dm, this.curContext, this.lookAhead, mm)
      }
      recoverByDelete(mm, Hm) {
        let Um = mm <= this.p.parser.maxNode;
        Um && this.storeNode(mm, this.pos, Hm, 4), this.storeNode(0, this.pos, Hm, Um ? 8 : 4), this.pos = this.reducePos = Hm, this.score -= 190
      }
      canShift(mm) {
        for (let Hm = new Dm(this);;) {
          let Um = this.p.parser.stateSlot(Hm.state, 4) || this.p.parser.hasAction(Hm.state, mm);
          if (0 == Um) return !1;
          if (0 == (65536 & Um)) return !0;
          Hm.reduce(Um)
        }
      }
      recoverByInsert(mm) {
        if (this.stack.length >= 300) return [];
        let Hm = this.p.parser.nextStates(this.state);
        if (Hm.length > 8 || this.stack.length >= 120) {
          let Um = [];
          for (let dm, xm = 0; xm < Hm.length; xm += 2)(dm = Hm[xm + 1]) != this.state && this.p.parser.hasAction(dm, mm) && Um.push(Hm[xm], dm);
          if (this.stack.length < 120)
            for (let mm = 0; Um.length < 8 && mm < Hm.length; mm += 2) {
              let dm = Hm[mm + 1];
              Um.some(((mm, Hm) => 1 & Hm && mm == dm)) || Um.push(Hm[mm], dm)
            }
          Hm = Um
        }
        let Um = [];
        for (let dm = 0; dm < Hm.length && Um.length < 4; dm += 2) {
          let mm = Hm[dm + 1];
          if (mm == this.state) continue;
          let xm = this.split();
          xm.pushState(mm, this.pos), xm.storeNode(0, xm.pos, xm.pos, 4, !0), xm.shiftContext(Hm[dm], this.pos), xm.reducePos = this.pos, xm.score -= 200, Um.push(xm)
        }
        return Um
      }
      forceReduce() {
        let {
          parser: mm
        } = this.p, Hm = mm.stateSlot(this.state, 5);
        if (0 == (65536 & Hm)) return !1;
        if (!mm.validAction(this.state, Hm)) {
          let Um = Hm >> 19,
            dm = 65535 & Hm,
            xm = this.stack.length - 3 * Um;
          if (xm < 0 || mm.getGoto(this.stack[xm], dm, !1) < 0) {
            let mm = this.findForcedReduction();
            if (null == mm) return !1;
            Hm = mm
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(Hm), !0
      }
      findForcedReduction() {
        let {
          parser: mm
        } = this.p, Hm = [], Um = (dm, xm) => {
          if (!Hm.includes(dm)) return Hm.push(dm), mm.allActions(dm, (Hm => {
            if (393216 & Hm);
            else if (65536 & Hm) {
              let Um = (Hm >> 19) - xm;
              if (Um > 1) {
                let dm = 65535 & Hm,
                  xm = this.stack.length - 3 * Um;
                if (xm >= 0 && mm.getGoto(this.stack[xm], dm, !1) >= 0) return Um << 19 | 65536 | dm
              }
            } else {
              let mm = Um(Hm, xm + 1);
              if (null != mm) return mm
            }
          }))
        };
        return Um(this.state, 0)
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
        for (let Hm = 0; Hm < this.stack.length; Hm += 3)
          if (this.stack[Hm] != mm.stack[Hm]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(mm) {
        return this.p.parser.dialect.flags[mm]
      }
      shiftContext(mm, Hm) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, mm, this, this.p.stream.reset(Hm)))
      }
      reduceContext(mm, Hm) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, mm, this, this.p.stream.reset(Hm)))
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
          let Hm = new Am(this.curContext.tracker, mm);
          Hm.hash != this.curContext.hash && this.emitContext(), this.curContext = Hm
        }
      }
      setLookAhead(mm) {
        return !(mm <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = mm, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Am {
      constructor(mm, Hm) {
        this.tracker = mm, this.context = Hm, this.hash = mm.strict ? mm.hash(Hm) : 0
      }
    }
    class Dm {
      constructor(mm) {
        this.start = mm, this.state = mm.state, this.stack = mm.stack, this.base = this.stack.length
      }
      reduce(mm) {
        let Hm = 65535 & mm,
          Um = mm >> 19;
        0 == Um ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Um - 1);
        let dm = this.start.p.parser.getGoto(this.stack[this.base - 3], Hm, !0);
        this.state = dm
      }
    }
    class Bm {
      constructor(mm, Hm, Um) {
        this.stack = mm, this.pos = Hm, this.index = Um, this.buffer = mm.buffer, 0 == this.index && this.maybeNext()
      }
      static create(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.bufferBase + mm.buffer.length;
        return new Bm(mm, Hm, Hm - mm.bufferBase)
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
        return new Bm(this.stack, this.pos, this.index)
      }
    }

    function Pm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof mm) return mm;
      let Um = null;
      for (let dm = 0, xm = 0; dm < mm.length;) {
        let Am = 0;
        for (;;) {
          let Hm = mm.charCodeAt(dm++),
            Um = !1;
          if (126 == Hm) {
            Am = 65535;
            break
          }
          Hm >= 92 && Hm--, Hm >= 34 && Hm--;
          let xm = Hm - 32;
          if (xm >= 46 && (xm -= 46, Um = !0), Am += xm, Um) break;
          Am *= 46
        }
        Um ? Um[xm++] = Am : Um = new Hm(Am)
      }
      return Um
    }
    class Lm {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Fm = new Lm;
    class hm {
      constructor(mm, Hm) {
        this.input = mm, this.ub = Hm, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Fm, this.rangeIndex = 0, this.pos = this.chunkPos = Hm[0].from, this.range = Hm[0], this.end = Hm[Hm.length - 1].to, this.readNext()
      }
      resolveOffset(mm, Hm) {
        let Um = this.range,
          dm = this.rangeIndex,
          xm = this.pos + mm;
        for (; xm < Um.from;) {
          if (!dm) return null;
          let mm = this.ub[--dm];
          xm -= Um.from - mm.to, Um = mm
        }
        for (; Hm < 0 ? xm > Um.to : xm >= Um.to;) {
          if (dm == this.ub.length - 1) return null;
          let mm = this.ub[++dm];
          xm += mm.from - Um.to, Um = mm
        }
        return xm
      }
      clipPos(mm) {
        if (mm >= this.range.from && mm < this.range.to) return mm;
        for (let Hm of this.ub)
          if (Hm.to > mm) return Math.max(mm, Hm.from);
        return this.end
      }
      peek(mm) {
        let Hm, Um, dm = this.chunkOff + mm;
        if (dm >= 0 && dm < this.chunk.length) Hm = this.pos + mm, Um = this.chunk.charCodeAt(dm);
        else {
          let dm = this.resolveOffset(mm, 1);
          if (null == dm) return -1;
          if (Hm = dm, Hm >= this.chunk2Pos && Hm < this.chunk2Pos + this.chunk2.length) Um = this.chunk2.charCodeAt(Hm - this.chunk2Pos);
          else {
            let mm = this.rangeIndex,
              dm = this.range;
            for (; dm.to <= Hm;) dm = this.ub[++mm];
            this.chunk2 = this.input.chunk(this.chunk2Pos = Hm), Hm + this.chunk2.length > dm.to && (this.chunk2 = this.chunk2.slice(0, dm.to - Hm)), Um = this.chunk2.charCodeAt(0)
          }
        }
        return Hm >= this.token.lookAhead && (this.token.lookAhead = Hm + 1), Um
      }
      acceptToken(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Um = Hm ? this.resolveOffset(Hm, -1) : this.pos;
        if (null == Um || Um < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = mm, this.token.end = Um
      }
      acceptTokenTo(mm, Hm) {
        this.token.value = mm, this.token.end = Hm
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: mm,
            chunkPos: Hm
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = mm, this.chunk2Pos = Hm, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let mm = this.input.chunk(this.pos),
            Hm = this.pos + mm.length;
          this.chunk = Hm > this.range.to ? mm.slice(0, this.range.to - this.pos) : mm, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += mm; this.pos + mm >= this.range.to;) {
          if (this.rangeIndex == this.ub.length - 1) return this.setDone();
          mm -= this.range.to - this.pos, this.range = this.ub[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += mm, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.ub[this.rangeIndex = this.ub.length - 1], this.chunk = "", this.next = -1
      }
      reset(mm, Hm) {
        if (Hm ? (this.token = Hm, Hm.start = mm, Hm.lookAhead = mm + 1, Hm.value = Hm.extended = -1) : this.token = Fm, this.pos != mm) {
          if (this.pos = mm, mm == this.end) return this.setDone(), this;
          for (; mm < this.range.from;) this.range = this.ub[--this.rangeIndex];
          for (; mm >= this.range.to;) this.range = this.ub[++this.rangeIndex];
          mm >= this.chunkPos && mm < this.chunkPos + this.chunk.length ? this.chunkOff = mm - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(mm, Hm) {
        if (mm >= this.chunkPos && Hm <= this.chunkPos + this.chunk.length) return this.chunk.slice(mm - this.chunkPos, Hm - this.chunkPos);
        if (mm >= this.chunk2Pos && Hm <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(mm - this.chunk2Pos, Hm - this.chunk2Pos);
        if (mm >= this.range.from && Hm <= this.range.to) return this.input.read(mm, Hm);
        let Um = "";
        for (let dm of this.ub) {
          if (dm.from >= Hm) break;
          dm.to > mm && (Um += this.input.read(Math.max(dm.from, mm), Math.min(dm.to, Hm)))
        }
        return Um
      }
    }
    class bm {
      constructor(mm, Hm) {
        this.data = mm, this.id = Hm
      }
      token(mm, Hm) {
        let {
          parser: Um
        } = Hm.p;
        Rm(this.data, mm, Hm, this.id, Um.data, Um.tokenPrecTable)
      }
    }
    bm.prototype.contextual = bm.prototype.fallback = bm.prototype.extend = !1;
    class am {
      constructor(mm, Hm, Um) {
        this.precTable = Hm, this.elseToken = Um, this.data = "string" == typeof mm ? Pm(mm) : mm
      }
      token(mm, Hm) {
        let Um = mm.pos,
          dm = 0;
        for (;;) {
          let Um = mm.next < 0,
            xm = mm.resolveOffset(1, 1);
          if (Rm(this.data, mm, Hm, 0, this.data, this.precTable), mm.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Um || dm++, null == xm) break;
          mm.reset(xm, mm.token)
        }
        dm && (mm.reset(Um, mm.token), mm.acceptToken(this.elseToken, dm))
      }
    }
    am.prototype.contextual = bm.prototype.fallback = bm.prototype.extend = !1;
    class km {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = mm, this.contextual = !!Hm.contextual, this.fallback = !!Hm.fallback, this.extend = !!Hm.extend
      }
    }

    function Rm(mm, Hm, Um, dm, xm, Am) {
      let Dm = 0,
        Bm = 1 << dm,
        {
          dialect: Pm
        } = Um.p.parser;
      mm: for (; 0 != (Bm & mm[Dm]);) {
        let Um = mm[Dm + 1];
        for (let hm = Dm + 3; hm < Um; hm += 2)
          if ((mm[hm + 1] & Bm) > 0) {
            let Um = mm[hm];
            if (Pm.allows(Um) && (-1 == Hm.token.value || Hm.token.value == Um || Im(Um, Hm.token.value, xm, Am))) {
              Hm.acceptToken(Um);
              break
            }
          } let dm = Hm.next,
          Lm = 0,
          Fm = mm[Dm + 2];
        if (!(Hm.next < 0 && Fm > Lm && 65535 == mm[Um + 3 * Fm - 3])) {
          for (; Lm < Fm;) {
            let xm = Lm + Fm >> 1,
              Am = Um + xm + (xm << 1),
              Bm = mm[Am],
              Pm = mm[Am + 1] || 65536;
            if (dm < Bm) Fm = xm;
            else {
              if (!(dm >= Pm)) {
                Dm = mm[Am + 2], Hm.advance();
                continue mm
              }
              Lm = xm + 1
            }
          }
          break
        }
        Dm = mm[Um + 3 * Fm - 1]
      }
    }

    function lm(mm, Hm, Um) {
      for (let dm, xm = Hm; 65535 != (dm = mm[xm]); xm++)
        if (dm == Um) return xm - Hm;
      return -1
    }

    function Im(mm, Hm, Um, dm) {
      let xm = lm(Um, dm, Hm);
      return xm < 0 || lm(Um, dm, mm) < xm
    }
    const Nm = "undefined" != typeof process && {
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
    let sm = null;

    function pm(mm, Hm, Um) {
      let xm = mm.cursor(dm.g.IncludeAnonymous);
      for (xm.moveTo(Hm);;)
        if (!(Um < 0 ? xm.childBefore(Hm) : xm.childAfter(Hm)))
          for (;;) {
            if ((Um < 0 ? xm.to < Hm : xm.from > Hm) && !xm.type.isError) return Um < 0 ? Math.max(0, Math.min(xm.to - 1, Hm - 25)) : Math.min(mm.length, Math.max(xm.from + 1, Hm + 25));
            if (Um < 0 ? xm.prevSibling() : xm.nextSibling()) break;
            if (!xm.parent()) return Um < 0 ? 0 : mm.length
          }
    }
    class Mm {
      constructor(mm, Hm) {
        this.fragments = mm, this.nodeSet = Hm, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let mm = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (mm) {
          for (this.safeFrom = mm.openStart ? pm(mm.tree, mm.from + mm.offset, 1) - mm.offset : mm.from, this.safeTo = mm.openEnd ? pm(mm.tree, mm.to + mm.offset, -1) - mm.offset : mm.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(mm.tree), this.start.push(-mm.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(mm) {
        if (mm < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= mm;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let Hm = this.trees.length - 1;
          if (Hm < 0) return this.nextFragment(), null;
          let Um = this.trees[Hm],
            xm = this.index[Hm];
          if (xm == Um.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Am = Um.children[xm],
            Dm = this.start[Hm] + Um.positions[xm];
          if (Dm > mm) return this.nextStart = Dm, null;
          if (Am instanceof dm.C) {
            if (Dm == mm) {
              if (Dm < this.safeFrom) return null;
              let mm = Dm + Am.length;
              if (mm <= this.safeTo) {
                let Hm = Am.prop(dm.i.lookAhead);
                if (!Hm || mm + Hm < this.fragment.to) return Am
              }
            }
            this.index[Hm]++, Dm + Am.length >= Math.max(this.safeFrom, mm) && (this.trees.push(Am), this.start.push(Dm), this.index.push(0))
          } else this.index[Hm]++, this.nextStart = Dm + Am.length
        }
      }
    }
    class Km {
      constructor(mm, Hm) {
        this.stream = Hm, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = mm.tokenizers.map((mm => new Lm))
      }
      getActions(mm) {
        let Hm = 0,
          Um = null,
          {
            parser: dm
          } = mm.p,
          {
            tokenizers: xm
          } = dm,
          Am = dm.stateSlot(mm.state, 3),
          Dm = mm.curContext ? mm.curContext.hash : 0,
          Bm = 0;
        for (let Pm = 0; Pm < xm.length; Pm++) {
          if (0 == (1 << Pm & Am)) continue;
          let dm = xm[Pm],
            Lm = this.tokens[Pm];
          if ((!Um || dm.fallback) && ((dm.contextual || Lm.start != mm.pos || Lm.mask != Am || Lm.context != Dm) && (this.updateCachedToken(Lm, dm, mm), Lm.mask = Am, Lm.context = Dm), Lm.lookAhead > Lm.end + 25 && (Bm = Math.max(Lm.lookAhead, Bm)), 0 != Lm.value)) {
            let xm = Hm;
            if (Lm.extended > -1 && (Hm = this.addActions(mm, Lm.extended, Lm.end, Hm)), Hm = this.addActions(mm, Lm.value, Lm.end, Hm), !dm.extend && (Um = Lm, Hm > xm)) break
          }
        }
        for (; this.actions.length > Hm;) this.actions.pop();
        return Bm && mm.setLookAhead(Bm), Um || mm.pos != this.stream.end || (Um = new Lm, Um.value = mm.p.parser.eofTerm, Um.start = Um.end = mm.pos, Hm = this.addActions(mm, Um.value, Um.end, Hm)), this.mainToken = Um, this.actions
      }
      getMainToken(mm) {
        if (this.mainToken) return this.mainToken;
        let Hm = new Lm,
          {
            pos: Um,
            p: dm
          } = mm;
        return Hm.start = Um, Hm.end = Math.min(Um + 1, dm.stream.end), Hm.value = Um == dm.stream.end ? dm.parser.eofTerm : 0, Hm
      }
      updateCachedToken(mm, Hm, Um) {
        let dm = this.stream.clipPos(Um.pos);
        if (Hm.token(this.stream.reset(dm, mm), Um), mm.value > -1) {
          let {
            parser: Hm
          } = Um.p;
          for (let dm = 0; dm < Hm.specialized.length; dm++)
            if (Hm.specialized[dm] == mm.value) {
              let xm = Hm.specializers[dm](this.stream.read(mm.start, mm.end), Um);
              if (xm >= 0 && Um.p.parser.dialect.allows(xm >> 1)) {
                0 == (1 & xm) ? mm.value = xm >> 1 : mm.extended = xm >> 1;
                break
              }
            }
        } else mm.value = 0, mm.end = this.stream.clipPos(dm + 1)
      }
      putAction(mm, Hm, Um, dm) {
        for (let xm = 0; xm < dm; xm += 3)
          if (this.actions[xm] == mm) return dm;
        return this.actions[dm++] = mm, this.actions[dm++] = Hm, this.actions[dm++] = Um, dm
      }
      addActions(mm, Hm, Um, dm) {
        let {
          state: xm
        } = mm, {
          parser: Am
        } = mm.p, {
          data: Dm
        } = Am;
        for (let Bm = 0; Bm < 2; Bm++)
          for (let mm = Am.stateSlot(xm, Bm ? 2 : 1);; mm += 3) {
            if (65535 == Dm[mm]) {
              if (1 != Dm[mm + 1]) {
                0 == dm && 2 == Dm[mm + 1] && (dm = this.putAction(jm(Dm, mm + 2), Hm, Um, dm));
                break
              }
              mm = jm(Dm, mm + 2)
            }
            Dm[mm] == Hm && (dm = this.putAction(jm(Dm, mm + 1), Hm, Um, dm))
          }
        return dm
      }
    }
    class Qm {
      constructor(mm, Hm, Um, dm) {
        this.parser = mm, this.input = Hm, this.ub = dm, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new hm(Hm, dm), this.tokens = new Km(mm, this.stream), this.topTerm = mm.top[1];
        let {
          from: Am
        } = dm[0];
        this.stacks = [xm.start(this, mm.top[0], Am)], this.fragments = Um.length && this.stream.end - Am > 4 * mm.bufferLength ? new Mm(Um, mm.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let mm, Hm, Um = this.stacks,
          dm = this.minStackPos,
          xm = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Um.length) {
          let [mm] = Um;
          for (; mm.forceReduce() && mm.stack.length && mm.stack[mm.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Am = 0; Am < Um.length; Am++) {
          let Dm = Um[Am];
          for (;;) {
            if (this.tokens.mainToken = null, Dm.pos > dm) xm.push(Dm);
            else {
              if (this.advanceStack(Dm, xm, Um)) continue;
              {
                mm || (mm = [], Hm = []), mm.push(Dm);
                let Um = this.tokens.getMainToken(Dm);
                Hm.push(Um.value, Um.end)
              }
            }
            break
          }
        }
        if (!xm.length) {
          let Hm = mm && function(mm) {
            let Hm = null;
            for (let Um of mm) {
              let mm = Um.p.stoppedAt;
              (Um.pos == Um.p.stream.end || null != mm && Um.pos > mm) && Um.p.parser.stateFlag(Um.state, 2) && (!Hm || Hm.score < Um.score) && (Hm = Um)
            }
            return Hm
          }(mm);
          if (Hm) return Nm && console.log("Finish with " + this.stackID(Hm)), this.stackToTree(Hm);
          if (this.parser.strict) throw Nm && mm && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + dm);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && mm) {
          let Um = null != this.stoppedAt && mm[0].pos > this.stoppedAt ? mm[0] : this.runRecovery(mm, Hm, xm);
          if (Um) return Nm && console.log("Force-finish " + this.stackID(Um)), this.stackToTree(Um.forceAll())
        }
        if (this.recovering) {
          let mm = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (xm.length > mm)
            for (xm.sort(((mm, Hm) => Hm.score - mm.score)); xm.length > mm;) xm.pop();
          xm.some((mm => mm.reducePos > dm)) && this.recovering--
        } else if (xm.length > 1) {
          mm: for (let mm = 0; mm < xm.length - 1; mm++) {
            let Hm = xm[mm];
            for (let Um = mm + 1; Um < xm.length; Um++) {
              let dm = xm[Um];
              if (Hm.sameState(dm) || Hm.buffer.length > 500 && dm.buffer.length > 500) {
                if (!((Hm.score - dm.score || Hm.buffer.length - dm.buffer.length) > 0)) {
                  xm.splice(mm--, 1);
                  continue mm
                }
                xm.splice(Um--, 1)
              }
            }
          }
          xm.length > 12 && (xm.sort(((mm, Hm) => Hm.score - mm.score)), xm.splice(12, xm.length - 12))
        }
        this.minStackPos = xm[0].pos;
        for (let Am = 1; Am < xm.length; Am++) xm[Am].pos < this.minStackPos && (this.minStackPos = xm[Am].pos);
        return null
      }
      stopAt(mm) {
        if (null != this.stoppedAt && this.stoppedAt < mm) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = mm
      }
      advanceStack(mm, Hm, Um) {
        let xm = mm.pos,
          {
            parser: Am
          } = this,
          Dm = Nm ? this.stackID(mm) + " -> " : "";
        if (null != this.stoppedAt && xm > this.stoppedAt) return mm.forceReduce() ? mm : null;
        if (this.fragments) {
          let Hm = mm.curContext && mm.curContext.tracker.strict,
            Um = Hm ? mm.curContext.hash : 0;
          for (let Bm = this.fragments.nodeAt(xm); Bm;) {
            let xm = this.parser.nodeSet.types[Bm.type.id] == Bm.type ? Am.getGoto(mm.state, Bm.type.id) : -1;
            if (xm > -1 && Bm.length && (!Hm || (Bm.prop(dm.i.contextHash) || 0) == Um)) return mm.useNode(Bm, xm), Nm && console.log(Dm + this.stackID(mm) + ` (via reuse of ${Am.getName(Bm.type.id)})`), !0;
            if (!(Bm instanceof dm.C) || 0 == Bm.children.length || Bm.positions[0] > 0) break;
            let Pm = Bm.children[0];
            if (!(Pm instanceof dm.C && 0 == Bm.positions[0])) break;
            Bm = Pm
          }
        }
        let Bm = Am.stateSlot(mm.state, 4);
        if (Bm > 0) return mm.reduce(Bm), Nm && console.log(Dm + this.stackID(mm) + ` (via always-reduce ${Am.getName(65535&Bm)})`), !0;
        if (mm.stack.length >= 8400)
          for (; mm.stack.length > 6e3 && mm.forceReduce(););
        let Pm = this.tokens.getActions(mm);
        for (let dm = 0; dm < Pm.length;) {
          let Bm = Pm[dm++],
            Lm = Pm[dm++],
            Fm = Pm[dm++],
            hm = dm == Pm.length || !Um,
            bm = hm ? mm : mm.split(),
            am = this.tokens.mainToken;
          if (bm.apply(Bm, Lm, am ? am.start : bm.pos, Fm), Nm && console.log(Dm + this.stackID(bm) + ` (via ${0==(65536&Bm)?"shift":`reduce of ${Am.getName(65535&Bm)}`} for ${Am.getName(Lm)} @ ${xm}${bm==mm?"":", split"})`), hm) return !0;
          bm.pos > xm ? Hm.push(bm) : Um.push(bm)
        }
        return !1
      }
      advanceFully(mm, Hm) {
        let Um = mm.pos;
        for (;;) {
          if (!this.advanceStack(mm, null, null)) return !1;
          if (mm.pos > Um) return qm(mm, Hm), !0
        }
      }
      runRecovery(mm, Hm, Um) {
        let dm = null,
          xm = !1;
        for (let Am = 0; Am < mm.length; Am++) {
          let Dm = mm[Am],
            Bm = Hm[Am << 1],
            Pm = Hm[1 + (Am << 1)],
            Lm = Nm ? this.stackID(Dm) + " -> " : "";
          if (Dm.deadEnd) {
            if (xm) continue;
            if (xm = !0, Dm.restart(), Nm && console.log(Lm + this.stackID(Dm) + " (restarted)"), this.advanceFully(Dm, Um)) continue
          }
          let Fm = Dm.split(),
            hm = Lm;
          for (let mm = 0; mm < 10 && Fm.forceReduce(); mm++) {
            if (Nm && console.log(hm + this.stackID(Fm) + " (via force-reduce)"), this.advanceFully(Fm, Um)) break;
            Nm && (hm = this.stackID(Fm) + " -> ")
          }
          for (let mm of Dm.recoverByInsert(Bm)) Nm && console.log(Lm + this.stackID(mm) + " (via recover-insert)"), this.advanceFully(mm, Um);
          this.stream.end > Dm.pos ? (Pm == Dm.pos && (Pm++, Bm = 0), Dm.recoverByDelete(Bm, Pm), Nm && console.log(Lm + this.stackID(Dm) + ` (via recover-delete ${this.parser.getName(Bm)})`), qm(Dm, Um)) : (!dm || dm.score < Fm.score) && (dm = Fm)
        }
        return dm
      }
      stackToTree(mm) {
        return mm.close(), dm.C.build({
          buffer: Bm.create(mm),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.ub[0].from,
          length: mm.pos - this.ub[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(mm) {
        let Hm = (sm || (sm = new WeakMap)).get(mm);
        return Hm || sm.set(mm, Hm = String.fromCodePoint(this.nextStackID++)), Hm + mm
      }
    }

    function qm(mm, Hm) {
      for (let Um = 0; Um < Hm.length; Um++) {
        let dm = Hm[Um];
        if (dm.pos == mm.pos && dm.sameState(mm)) return void(Hm[Um].score < mm.score && (Hm[Um] = mm))
      }
      Hm.push(mm)
    }
    class cm {
      constructor(mm, Hm, Um) {
        this.source = mm, this.flags = Hm, this.disabled = Um
      }
      allows(mm) {
        return !this.disabled || 0 == this.disabled[mm]
      }
    }
    const Xm = mm => mm;
    class tm extends dm.w {
      constructor(mm) {
        if (super(), this.wrappers = [], 14 != mm.version) throw new RangeError(`Parser version (${mm.version}) doesn't match runtime version (14)`);
        let Hm = mm.nodeNames.split(" ");
        this.minRepeatTerm = Hm.length;
        for (let dm = 0; dm < mm.repeatNodeCount; dm++) Hm.push("");
        let Um = Object.keys(mm.topRules).map((Hm => mm.topRules[Hm][1])),
          xm = [];
        for (let dm = 0; dm < Hm.length; dm++) xm.push([]);

        function Am(mm, Hm, Um) {
          xm[mm].push([Hm, Hm.deserialize(String(Um))])
        }
        if (mm.nodeProps)
          for (let Bm of mm.nodeProps) {
            let mm = Bm[0];
            "string" == typeof mm && (mm = dm.i[mm]);
            for (let Hm = 1; Hm < Bm.length;) {
              let Um = Bm[Hm++];
              if (Um >= 0) Am(Um, mm, Bm[Hm++]);
              else {
                let dm = Bm[Hm + -Um];
                for (let xm = -Um; xm > 0; xm--) Am(Bm[Hm++], mm, dm);
                Hm++
              }
            }
          }
        this.nodeSet = new dm.m(Hm.map(((Hm, Am) => dm.q.define({
          name: Am >= this.minRepeatTerm ? void 0 : Hm,
          id: Am,
          props: xm[Am],
          top: Um.indexOf(Am) > -1,
          error: 0 == Am,
          skipped: mm.skippedNodes && mm.skippedNodes.indexOf(Am) > -1
        })))), mm.propSources && (this.nodeSet = this.nodeSet.extend(...mm.propSources)), this.strict = !1, this.bufferLength = dm.c;
        let Dm = Pm(mm.tokenData);
        this.context = mm.context, this.specializerSpecs = mm.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let dm = 0; dm < this.specializerSpecs.length; dm++) this.specialized[dm] = this.specializerSpecs[dm].term;
        this.specializers = this.specializerSpecs.map(Zm), this.states = Pm(mm.states, Uint32Array), this.data = Pm(mm.stateData), this.goto = Pm(mm.goto), this.maxTerm = mm.maxTerm, this.tokenizers = mm.tokenizers.map((mm => "number" == typeof mm ? new bm(Dm, mm) : mm)), this.topRules = mm.topRules, this.dialects = mm.dialects || {}, this.dynamicPrecedences = mm.dynamicPrecedences || null, this.tokenPrecTable = mm.tokenPrec, this.termNames = mm.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(mm, Hm, Um) {
        let dm = new Qm(this, mm, Hm, Um);
        for (let xm of this.wrappers) dm = xm(dm, mm, Hm, Um);
        return dm
      }
      getGoto(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dm = this.goto;
        if (Hm >= dm[0]) return -1;
        for (let xm = dm[Hm + 1];;) {
          let Hm = dm[xm++],
            Am = 1 & Hm,
            Dm = dm[xm++];
          if (Am && Um) return Dm;
          for (let Um = xm + (Hm >> 1); xm < Um; xm++)
            if (dm[xm] == mm) return Dm;
          if (Am) return -1
        }
      }
      hasAction(mm, Hm) {
        let Um = this.data;
        for (let dm = 0; dm < 2; dm++)
          for (let xm, Am = this.stateSlot(mm, dm ? 2 : 1);; Am += 3) {
            if (65535 == (xm = Um[Am])) {
              if (1 != Um[Am + 1]) {
                if (2 == Um[Am + 1]) return jm(Um, Am + 2);
                break
              }
              xm = Um[Am = jm(Um, Am + 2)]
            }
            if (xm == Hm || 0 == xm) return jm(Um, Am + 1)
          }
        return 0
      }
      stateSlot(mm, Hm) {
        return this.states[6 * mm + Hm]
      }
      stateFlag(mm, Hm) {
        return (this.stateSlot(mm, 0) & Hm) > 0
      }
      validAction(mm, Hm) {
        return !!this.allActions(mm, (mm => mm == Hm || null))
      }
      allActions(mm, Hm) {
        let Um = this.stateSlot(mm, 4),
          dm = Um ? Hm(Um) : void 0;
        for (let xm = this.stateSlot(mm, 1); null == dm; xm += 3) {
          if (65535 == this.data[xm]) {
            if (1 != this.data[xm + 1]) break;
            xm = jm(this.data, xm + 2)
          }
          dm = Hm(jm(this.data, xm + 1))
        }
        return dm
      }
      nextStates(mm) {
        let Hm = [];
        for (let Um = this.stateSlot(mm, 1);; Um += 3) {
          if (65535 == this.data[Um]) {
            if (1 != this.data[Um + 1]) break;
            Um = jm(this.data, Um + 2)
          }
          if (0 == (1 & this.data[Um + 2])) {
            let mm = this.data[Um + 1];
            Hm.some(((Hm, Um) => 1 & Um && Hm == mm)) || Hm.push(this.data[Um], mm)
          }
        }
        return Hm
      }
      configure(mm) {
        let Hm = Object.assign(Object.create(tm.prototype), this);
        if (mm.props && (Hm.nodeSet = this.nodeSet.extend(...mm.props)), mm.top) {
          let Um = this.topRules[mm.top];
          if (!Um) throw new RangeError(`Invalid top rule name ${mm.top}`);
          Hm.top = Um
        }
        return mm.tokenizers && (Hm.tokenizers = this.tokenizers.map((Hm => {
          let Um = mm.tokenizers.find((mm => mm.from == Hm));
          return Um ? Um.to : Hm
        }))), mm.specializers && (Hm.specializers = this.specializers.slice(), Hm.specializerSpecs = this.specializerSpecs.map(((Um, dm) => {
          let xm = mm.specializers.find((mm => mm.from == Um.external));
          if (!xm) return Um;
          let Am = Object.assign(Object.assign({}, Um), {
            external: xm.to
          });
          return Hm.specializers[dm] = Zm(Am), Am
        }))), mm.contextTracker && (Hm.context = mm.contextTracker), mm.dialect && (Hm.dialect = this.parseDialect(mm.dialect)), null != mm.strict && (Hm.strict = mm.strict), mm.wrap && (Hm.wrappers = Hm.wrappers.concat(mm.wrap)), null != mm.bufferLength && (Hm.bufferLength = mm.bufferLength), Hm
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
        let Hm = this.dynamicPrecedences;
        return null == Hm ? 0 : Hm[mm] || 0
      }
      parseDialect(mm) {
        let Hm = Object.keys(this.dialects),
          Um = Hm.map((() => !1));
        if (mm)
          for (let xm of mm.split(" ")) {
            let mm = Hm.indexOf(xm);
            mm >= 0 && (Um[mm] = !0)
          }
        let dm = null;
        for (let xm = 0; xm < Hm.length; xm++)
          if (!Um[xm])
            for (let mm, Um = this.dialects[Hm[xm]]; 65535 != (mm = this.data[Um++]);)(dm || (dm = new Uint8Array(this.maxTerm + 1)))[mm] = 1;
        return new cm(mm, Um, dm)
      }
      static deserialize(mm) {
        return new tm(mm)
      }
    }

    function jm(mm, Hm) {
      return mm[Hm] | mm[Hm + 1] << 16
    }

    function Zm(mm) {
      if (mm.external) {
        let Hm = mm.extend ? 1 : 0;
        return (Um, dm) => mm.external(Um, dm) << 1 | Hm
      }
      return mm.get
    }
    var Cm = Um(55401);
    const nm = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      om = new class {
        constructor(mm) {
          this.start = mm.start, this.shift = mm.shift || Xm, this.reduce = mm.reduce || Xm, this.reuse = mm.reuse || Xm, this.hash = mm.hash || (() => 0), this.strict = !1 !== mm.strict
        }
      }({
        start: !1,
        shift: (mm, Hm) => 5 == Hm || 6 == Hm || 320 == Hm ? mm : 321 == Hm,
        strict: !1
      }),
      zm = new km(((mm, Hm) => {
        let {
          next: Um
        } = mm;
        (125 == Um || -1 == Um || Hm.context) && mm.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Jm = new km(((mm, Hm) => {
        let Um, {
          next: dm
        } = mm;
        nm.indexOf(dm) > -1 || (47 != dm || 47 != (Um = mm.peek(1)) && 42 != Um) && (125 == dm || 59 == dm || -1 == dm || Hm.context || mm.acceptToken(316))
      }), {
        contextual: !0
      }),
      um = new km(((mm, Hm) => {
        91 != mm.next || Hm.context || mm.acceptToken(317)
      }), {
        contextual: !0
      }),
      Tm = new km(((mm, Hm) => {
        let {
          next: Um
        } = mm;
        if (43 == Um || 45 == Um) {
          if (mm.advance(), Um == mm.next) {
            mm.advance();
            let Um = !Hm.context && Hm.canShift(1);
            mm.acceptToken(Um ? 1 : 2)
          }
        } else 63 == Um && 46 == mm.peek(1) && (mm.advance(), mm.advance(), (mm.next < 48 || mm.next > 57) && mm.acceptToken(3))
      }), {
        contextual: !0
      });

    function em(mm, Hm) {
      return mm >= 65 && mm <= 90 || mm >= 97 && mm <= 122 || 95 == mm || mm >= 192 || !Hm && mm >= 48 && mm <= 57
    }
    const Sm = new km(((mm, Hm) => {
        if (60 != mm.next || !Hm.dialectEnabled(0)) return;
        if (mm.advance(), 47 == mm.next) return;
        let Um = 0;
        for (; nm.indexOf(mm.next) > -1;) mm.advance(), Um++;
        if (em(mm.next, !0)) {
          for (mm.advance(), Um++; em(mm.next, !1);) mm.advance(), Um++;
          for (; nm.indexOf(mm.next) > -1;) mm.advance(), Um++;
          if (44 == mm.next) return;
          for (let Hm = 0;; Hm++) {
            if (7 == Hm) {
              if (!em(mm.next, !0)) return;
              break
            }
            if (mm.next != "extends".charCodeAt(Hm)) break;
            mm.advance(), Um++
          }
        }
        mm.acceptToken(4, -Um)
      })),
      rm = (0, Cm.e)({
        "get set async static": Cm.i.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Cm.i.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Cm.i.operatorKeyword,
        "let var const using function class extends": Cm.i.definitionKeyword,
        "import export from": Cm.i.moduleKeyword,
        "with debugger new": Cm.i.keyword,
        TemplateString: Cm.i.special(Cm.i.string),
        super: Cm.i.atom,
        BooleanLiteral: Cm.i.bool,
        this: Cm.i.self,
        null: Cm.i.null,
        Star: Cm.i.modifier,
        VariableName: Cm.i.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Cm.i.function(Cm.i.variableName),
        VariableDefinition: Cm.i.definition(Cm.i.variableName),
        Label: Cm.i.labelName,
        PropertyName: Cm.i.propertyName,
        PrivatePropertyName: Cm.i.special(Cm.i.propertyName),
        "CallExpression/MemberExpression/PropertyName": Cm.i.function(Cm.i.propertyName),
        "FunctionDeclaration/VariableDefinition": Cm.i.function(Cm.i.definition(Cm.i.variableName)),
        "ClassDeclaration/VariableDefinition": Cm.i.definition(Cm.i.className),
        "NewExpression/VariableName": Cm.i.className,
        PropertyDefinition: Cm.i.definition(Cm.i.propertyName),
        PrivatePropertyDefinition: Cm.i.definition(Cm.i.special(Cm.i.propertyName)),
        UpdateOp: Cm.i.updateOperator,
        "LineComment Hashbang": Cm.i.lineComment,
        BlockComment: Cm.i.blockComment,
        Number: Cm.i.number,
        String: Cm.i.string,
        Escape: Cm.i.escape,
        ArithOp: Cm.i.arithmeticOperator,
        LogicOp: Cm.i.logicOperator,
        BitOp: Cm.i.bitwiseOperator,
        CompareOp: Cm.i.compareOperator,
        RegExp: Cm.i.regexp,
        Equals: Cm.i.definitionOperator,
        Arrow: Cm.i.function(Cm.i.punctuation),
        ": Spread": Cm.i.punctuation,
        "( )": Cm.i.paren,
        "[ ]": Cm.i.squareBracket,
        "{ }": Cm.i.brace,
        "InterpolationStart InterpolationEnd": Cm.i.special(Cm.i.brace),
        ".": Cm.i.derefOperator,
        ", ;": Cm.i.separator,
        "@": Cm.i.meta,
        TypeName: Cm.i.typeName,
        TypeDefinition: Cm.i.definition(Cm.i.typeName),
        "type enum interface implements namespace module declare": Cm.i.definitionKeyword,
        "abstract global Privacy readonly override": Cm.i.modifier,
        "is keyof unique infer asserts": Cm.i.operatorKeyword,
        JSXAttributeValue: Cm.i.attributeValue,
        JSXText: Cm.i.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Cm.i.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Cm.i.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Cm.i.attributeName,
        "JSXBuiltin/JSXIdentifier": Cm.i.standard(Cm.i.tagName)
      }),
      gm = {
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
      ym = {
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
      Em = {
        __proto__: null,
        "<": 193
      },
      Vm = tm.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: om,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [rm],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Jm, um, Tm, Sm, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, zm, new am("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new am("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: mm => gm[mm] || -1
        }, {
          term: 343,
          get: mm => ym[mm] || -1
        }, {
          term: 95,
          get: mm => Em[mm] || -1
        }],
        tokenPrec: 15201
      });
    var Wm = Um(55389),
      Om = Um(55379),
      fm = Um(55381),
      Gm = Um(55374);
    const wm = [(0, Gm.p)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, Gm.p)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, Gm.p)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, Gm.p)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, Gm.p)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, Gm.p)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, Gm.p)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, Gm.p)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, Gm.p)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, Gm.p)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, Gm.p)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Ym = wm.concat([(0, Gm.p)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, Gm.p)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, Gm.p)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      im = new dm.t,
      mH = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function HH(mm) {
      return (Hm, Um) => {
        let dm = Hm.node.getChild("VariableDefinition");
        return dm && Um(dm, mm), !0
      }
    }
    const UH = ["FunctionDeclaration"],
      dH = {
        FunctionDeclaration: HH("function"),
        ClassDeclaration: HH("class"),
        ClassExpression: () => !0,
        EnumDeclaration: HH("constant"),
        TypeAliasDeclaration: HH("type"),
        NamespaceDeclaration: HH("namespace"),
        VariableDefinition(mm, Hm) {
          mm.matchContext(UH) || Hm(mm, "variable")
        },
        TypeDefinition(mm, Hm) {
          Hm(mm, "type")
        },
        __proto__: null
      };

    function xH(mm, Hm) {
      let Um = im.get(Hm);
      if (Um) return Um;
      let xm = [],
        Am = !0;

      function Dm(Hm, Um) {
        let dm = mm.sliceString(Hm.from, Hm.to);
        xm.push({
          label: dm,
          type: Um
        })
      }
      return Hm.cursor(dm.g.IncludeAnonymous).iterate((Hm => {
        if (Am) Am = !1;
        else if (Hm.name) {
          let mm = dH[Hm.name];
          if (mm && mm(Hm, Dm) || mH.has(Hm.name)) return !1
        } else if (Hm.to - Hm.from > 8192) {
          for (let Um of xH(mm, Hm.node)) xm.push(Um);
          return !1
        }
      })), im.set(Hm, xm), xm
    }
    const AH = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      DH = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function BH(mm) {
      let Hm = (0, Wm.hb)(mm.state).resolveInner(mm.pos, -1);
      if (DH.indexOf(Hm.name) > -1) return null;
      let Um = "VariableName" == Hm.name || Hm.to - Hm.from < 20 && AH.test(mm.state.sliceDoc(Hm.from, Hm.to));
      if (!Um && !mm.explicit) return null;
      let dm = [];
      for (let xm = Hm; xm; xm = xm.parent) mH.has(xm.name) && (dm = dm.concat(xH(mm.state.doc, xm)));
      return {
        options: dm,
        from: Um ? Hm.from : mm.pos,
        validFor: AH
      }
    }
    const PH = Wm.g.define({
        name: "javascript",
        parser: Vm.configure({
          props: [Wm.N.add({
            IfStatement: (0, Wm.m)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, Wm.m)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: Wm.w,
            SwitchBody: mm => {
              let Hm = mm.textAfter,
                Um = /^\s*\}/.test(Hm),
                dm = /^\s*(case|default)\b/.test(Hm);
              return mm.baseIndent + (Um ? 0 : dm ? 1 : 2) * mm.unit
            },
            Block: (0, Wm.u)({
              closing: "}"
            }),
            ArrowFunction: mm => mm.baseIndent + mm.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, Wm.m)({
              except: /^\s*{/
            }),
            JSXElement(mm) {
              let Hm = /^\s*<\//.test(mm.textAfter);
              return mm.lineIndent(mm.node.from) + (Hm ? 0 : mm.unit)
            },
            JSXEscape(mm) {
              let Hm = /\s*\}/.test(mm.textAfter);
              return mm.lineIndent(mm.node.from) + (Hm ? 0 : mm.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": mm => mm.column(mm.node.from) + mm.unit
          }), Wm.E.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": Wm.B,
            BlockComment: mm => ({
              from: mm.from + 2,
              to: mm.to - 2
            }),
            JSXElement(mm) {
              let Hm = mm.firstChild;
              if (!Hm || "JSXSelfClosingTag" == Hm.name) return null;
              let Um = mm.lastChild;
              return {
                from: Hm.to,
                to: Um.type.isError ? mm.to : Um.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(mm) {
              var Hm;
              let Um = null === (Hm = mm.firstChild) || void 0 === Hm ? void 0 : Hm.nextSibling,
                dm = mm.lastChild;
              return !Um || Um.type.isError ? null : {
                from: Um.to,
                to: dm.type.isError ? mm.to : dm.from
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
      LH = {
        test: mm => /^JSX/.test(mm.name),
        facet: (0, Wm.t)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      FH = PH.configure({
        dialect: "ts"
      }, "typescript"),
      hH = PH.configure({
        dialect: "jsx",
        props: [Wm._.add((mm => mm.isTop ? [LH] : void 0))]
      }),
      bH = PH.configure({
        dialect: "jsx ts",
        props: [Wm._.add((mm => mm.isTop ? [LH] : void 0))]
      }, "typescript");
    let aH = mm => ({
      label: mm,
      type: "keyword"
    });
    const kH = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(aH),
      RH = kH.concat(["declare", "implements", "private", "protected", "public"].map(aH));

    function lH() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        Hm = mm.jsx ? mm.typescript ? bH : hH : mm.typescript ? FH : PH,
        Um = mm.typescript ? Ym.concat(RH) : wm.concat(kH);
      return new Wm.h(Hm, [PH.data.of({
        autocomplete: (0, Gm.l)(DH, (0, Gm.j)(Um))
      }), PH.data.of({
        autocomplete: BH
      }), mm.jsx ? sH : []])
    }

    function IH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mm.length;
      for (let dm = null === Hm || void 0 === Hm ? void 0 : Hm.firstChild; dm; dm = dm.nextSibling)
        if ("JSXIdentifier" == dm.name || "JSXBuiltin" == dm.name || "JSXNamespacedName" == dm.name || "JSXMemberExpression" == dm.name) return mm.sliceString(dm.from, Math.min(dm.to, Um));
      return ""
    }
    const NH = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      sH = fm.e.inputHandler.of(((mm, Hm, Um, dm, xm) => {
        if ((NH ? mm.composing : mm.compositionStarted) || mm.state.readOnly || Hm != Um || ">" != dm && "/" != dm || !PH.isActiveAt(mm.state, Hm, -1)) return !1;
        let Am = xm(),
          {
            state: Dm
          } = Am,
          Bm = Dm.changeByRange((mm => {
            var Hm;
            let Um, {
                head: xm
              } = mm,
              Am = (0, Wm.hb)(Dm).resolveInner(xm - 1, -1);
            if ("JSXStartTag" == Am.name && (Am = Am.parent), Dm.doc.sliceString(xm - 1, xm) != dm || "JSXAttributeValue" == Am.name && Am.to > xm);
            else {
              if (">" == dm && "JSXFragmentTag" == Am.name) return {
                range: mm,
                changes: {
                  from: xm,
                  insert: "</>"
                }
              };
              if ("/" == dm && "JSXStartCloseTag" == Am.name) {
                let mm = Am.parent,
                  dm = mm.parent;
                if (dm && mm.from == xm - 2 && ((Um = IH(Dm.doc, dm.firstChild, xm)) || "JSXFragmentTag" == (null === (Hm = dm.firstChild) || void 0 === Hm ? void 0 : Hm.name))) {
                  let mm = `${Um}>`;
                  return {
                    range: Om.j.cursor(xm + mm.length, -1),
                    changes: {
                      from: xm,
                      insert: mm
                    }
                  }
                }
              } else if (">" == dm) {
                let Hm = function(mm) {
                  for (;;) {
                    if ("JSXOpenTag" == mm.name || "JSXSelfClosingTag" == mm.name || "JSXFragmentTag" == mm.name) return mm;
                    if ("JSXEscape" == mm.name || !mm.parent) return null;
                    mm = mm.parent
                  }
                }(Am);
                if (Hm && "JSXOpenTag" == Hm.name && !/^\/?>|^<\//.test(Dm.doc.sliceString(xm, xm + 2)) && (Um = IH(Dm.doc, Hm, xm))) return {
                  range: mm,
                  changes: {
                    from: xm,
                    insert: `</${Um}>`
                  }
                }
              }
            }
            return {
              range: mm
            }
          }));
        return !Bm.changes.empty && (mm.dispatch([Am, Dm.update(Bm, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55389: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => wm,
      C: () => FH,
      E: () => Gm,
      F: () => Im,
      I: () => Cm,
      K: () => om,
      N: () => Jm,
      R: () => Om,
      V: () => nm,
      W: () => Zm,
      Z: () => yH,
      _: () => hm,
      b: () => MH,
      bb: () => cH,
      e: () => zm,
      eb: () => lm,
      g: () => km,
      h: () => tm,
      hb: () => Rm,
      k: () => eH,
      m: () => Vm,
      q: () => tH,
      t: () => Fm,
      u: () => gm,
      w: () => Em,
      z: () => sH
    });
    var dm, xm = Um(55394),
      Am = Um(55379),
      Dm = Um(55381),
      Bm = Um(55401),
      Pm = Um(55383);
    const Lm = new xm.i;

    function Fm(mm) {
      return Am.o.define({
        combine: mm ? Hm => Hm.concat(mm) : void 0
      })
    }
    const hm = new xm.i;
    class bm {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = mm, this.name = dm, Am.m.prototype.hasOwnProperty("tree") || Object.defineProperty(Am.m.prototype, "tree", {
          get() {
            return Rm(this)
          }
        }), this.parser = Hm, this.extension = [Xm.of(this), Am.m.languageData.of(((mm, Hm, Um) => {
          let dm = am(mm, Hm, Um),
            xm = dm.type.prop(Lm);
          if (!xm) return [];
          let Am = mm.facet(xm),
            Dm = dm.type.prop(hm);
          if (Dm) {
            let xm = dm.resolve(Hm - dm.from, Um);
            for (let Hm of Dm)
              if (Hm.test(xm, mm)) {
                let Um = mm.facet(Hm.facet);
                return "replace" == Hm.type ? Um : Um.concat(Am)
              }
          }
          return Am
        }))].concat(Um)
      }
      isActiveAt(mm, Hm) {
        return am(mm, Hm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Lm) == this.data
      }
      findRegions(mm) {
        let Hm = mm.facet(Xm);
        if ((null === Hm || void 0 === Hm ? void 0 : Hm.data) == this.data) return [{
          from: 0,
          to: mm.doc.length
        }];
        if (!Hm || !Hm.allowsNesting) return [];
        let Um = [],
          dm = (mm, Hm) => {
            if (mm.prop(Lm) == this.data) return void Um.push({
              from: Hm,
              to: Hm + mm.length
            });
            let Am = mm.prop(xm.i.mounted);
            if (Am) {
              if (Am.tree.prop(Lm) == this.data) {
                if (Am.overlay)
                  for (let mm of Am.overlay) Um.push({
                    from: mm.from + Hm,
                    to: mm.to + Hm
                  });
                else Um.push({
                  from: Hm,
                  to: Hm + mm.length
                });
                return
              }
              if (Am.overlay) {
                let mm = Um.length;
                if (dm(Am.tree, Am.overlay[0].from + Hm), Um.length > mm) return
              }
            }
            for (let Um = 0; Um < mm.children.length; Um++) {
              let Am = mm.children[Um];
              Am instanceof xm.C && dm(Am, mm.positions[Um] + Hm)
            }
          };
        return dm(Rm(mm), 0), Um
      }
      get allowsNesting() {
        return !0
      }
    }

    function am(mm, Hm, Um) {
      let dm = mm.facet(Xm),
        Am = Rm(mm).topNode;
      if (!dm || dm.allowsNesting)
        for (let Dm = Am; Dm; Dm = Dm.enter(Hm, Um, xm.g.ExcludeBuffers | xm.g.EnterBracketed)) Dm.type.isTop && (Am = Dm);
      return Am
    }
    bm.setState = Am.E.define();
    class km extends bm {
      constructor(mm, Hm, Um) {
        super(mm, Hm, [], Um), this.parser = Hm
      }
      static define(mm) {
        let Hm = Fm(mm.languageData);
        return new km(Hm, mm.parser.configure({
          props: [Lm.add((mm => mm.isTop ? Hm : void 0))]
        }), mm.name)
      }
      configure(mm, Hm) {
        return new km(this.data, this.parser.configure(mm), Hm || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Rm(mm) {
      let Hm = mm.field(bm.state, !1);
      return Hm ? Hm.tree : xm.C.empty
    }

    function lm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.doc.length;
      var Um;
      return (null === (Um = mm.field(bm.state, !1)) || void 0 === Um ? void 0 : Um.context.isDone(Hm)) || !1
    }

    function Im(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.viewport.to,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        dm = function(mm, Hm) {
          let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var dm;
          let xm = null === (dm = mm.field(bm.state, !1)) || void 0 === dm ? void 0 : dm.context;
          if (!xm) return null;
          let Am = xm.viewport;
          xm.updateViewport({
            from: 0,
            to: Hm
          });
          let Dm = xm.isDone(Hm) || xm.work(Um, Hm) ? xm.tree : null;
          return xm.updateViewport(Am), Dm
        }(mm.state, Hm, Um);
      return dm != Rm(mm.state) && mm.dispatch({}), !!dm
    }
    class Nm {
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
      read(mm, Hm) {
        let Um = this.cursorPos - this.string.length;
        return mm < Um || Hm >= this.cursorPos ? this.doc.sliceString(mm, Hm) : this.string.slice(mm - Um, Hm - Um)
      }
    }
    let sm = null;
    class pm {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          dm = arguments.length > 3 ? arguments[3] : void 0,
          xm = arguments.length > 4 ? arguments[4] : void 0,
          Am = arguments.length > 5 ? arguments[5] : void 0,
          Dm = arguments.length > 6 ? arguments[6] : void 0,
          Bm = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = mm, this.state = Hm, this.fragments = Um, this.tree = dm, this.treeLen = xm, this.viewport = Am, this.skipped = Dm, this.scheduleOn = Bm, this.parse = null, this.tempSkipped = []
      }
      static create(mm, Hm, Um) {
        return new pm(mm, Hm, [], xm.C.empty, 0, Um, [], null)
      }
      startParse() {
        return this.parser.startParse(new Nm(this.state.doc), this.fragments)
      }
      work(mm, Hm) {
        return null != Hm && Hm >= this.state.doc.length && (Hm = void 0), this.tree != xm.C.empty && this.isDone(null !== Hm && void 0 !== Hm ? Hm : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Um;
          if ("number" == typeof mm) {
            let Hm = Date.now() + mm;
            mm = () => Date.now() > Hm
          }
          for (this.parse || (this.parse = this.startParse()), null != Hm && (null == this.parse.stoppedAt || this.parse.stoppedAt > Hm) && Hm < this.state.doc.length && this.parse.stopAt(Hm);;) {
            let dm = this.parse.advance();
            if (dm) {
              if (this.fragments = this.withoutTempSkipped(xm.A.addTree(dm, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Um = this.parse.stoppedAt) && void 0 !== Um ? Um : this.state.doc.length, this.tree = dm, this.parse = null, !(this.treeLen < (null !== Hm && void 0 !== Hm ? Hm : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (mm()) return !1
          }
        }))
      }
      takeTree() {
        let mm, Hm;
        this.parse && (mm = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > mm) && this.parse.stopAt(mm), this.withContext((() => {
          for (; !(Hm = this.parse.advance()););
        })), this.treeLen = mm, this.tree = Hm, this.fragments = this.withoutTempSkipped(xm.A.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(mm) {
        let Hm = sm;
        sm = this;
        try {
          return mm()
        } finally {
          sm = Hm
        }
      }
      withoutTempSkipped(mm) {
        for (let Hm; Hm = this.tempSkipped.pop();) mm = Mm(mm, Hm.from, Hm.to);
        return mm
      }
      changes(mm, Hm) {
        let {
          fragments: Um,
          tree: dm,
          treeLen: Am,
          viewport: Dm,
          skipped: Bm
        } = this;
        if (this.takeTree(), !mm.empty) {
          let Hm = [];
          if (mm.iterChangedRanges(((mm, Um, dm, xm) => Hm.push({
              fromA: mm,
              toA: Um,
              fromB: dm,
              toB: xm
            }))), Um = xm.A.applyChanges(Um, Hm), dm = xm.C.empty, Am = 0, Dm = {
              from: mm.mapPos(Dm.from, -1),
              to: mm.mapPos(Dm.to, 1)
            }, this.skipped.length) {
            Bm = [];
            for (let Hm of this.skipped) {
              let Um = mm.mapPos(Hm.from, 1),
                dm = mm.mapPos(Hm.to, -1);
              Um < dm && Bm.push({
                from: Um,
                to: dm
              })
            }
          }
        }
        return new pm(this.parser, Hm, Um, dm, Am, Dm, Bm, this.scheduleOn)
      }
      updateViewport(mm) {
        if (this.viewport.from == mm.from && this.viewport.to == mm.to) return !1;
        this.viewport = mm;
        let Hm = this.skipped.length;
        for (let Um = 0; Um < this.skipped.length; Um++) {
          let {
            from: Hm,
            to: dm
          } = this.skipped[Um];
          Hm < mm.to && dm > mm.from && (this.fragments = Mm(this.fragments, Hm, dm), this.skipped.splice(Um--, 1))
        }
        return !(this.skipped.length >= Hm) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(mm, Hm) {
        this.skipped.push({
          from: mm,
          to: Hm
        })
      }
      static getSkippingParser(mm) {
        return new class extends xm.w {
          createParse(Hm, Um, dm) {
            let Am = dm[0].from,
              Dm = dm[dm.length - 1].to;
            return {
              parsedPos: Am,
              advance() {
                let Hm = sm;
                if (Hm) {
                  for (let mm of dm) Hm.tempSkipped.push(mm);
                  mm && (Hm.scheduleOn = Hm.scheduleOn ? Promise.all([Hm.scheduleOn, mm]) : mm)
                }
                return this.parsedPos = Dm, new xm.C(xm.q.none, [], [], Dm - Am)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(mm) {
        mm = Math.min(mm, this.state.doc.length);
        let Hm = this.fragments;
        return this.treeLen >= mm && Hm.length && 0 == Hm[0].from && Hm[0].to >= mm
      }
      static get() {
        return sm
      }
    }

    function Mm(mm, Hm, Um) {
      return xm.A.applyChanges(mm, [{
        fromA: Hm,
        toA: Um,
        fromB: Hm,
        toB: Um
      }])
    }
    class Km {
      constructor(mm) {
        this.context = mm, this.tree = mm.tree
      }
      apply(mm) {
        if (!mm.docChanged && this.tree == this.context.tree) return this;
        let Hm = this.context.changes(mm.changes, mm.state),
          Um = this.context.treeLen == mm.startState.doc.length ? void 0 : Math.max(mm.changes.mapPos(this.context.treeLen), Hm.viewport.to);
        return Hm.work(20, Um) || Hm.takeTree(), new Km(Hm)
      }
      static init(mm) {
        let Hm = Math.min(3e3, mm.doc.length),
          Um = pm.create(mm.facet(Xm).parser, mm, {
            from: 0,
            to: Hm
          });
        return Um.work(20, Hm) || Um.takeTree(), new Km(Um)
      }
    }
    bm.state = Am.H.define({
      create: Km.init,
      update(mm, Hm) {
        for (let Um of Hm.effects)
          if (Um.is(bm.setState)) return Um.value;
        return Hm.startState.facet(Xm) != Hm.state.facet(Xm) ? Km.init(Hm.state) : mm.apply(Hm)
      }
    });
    let Qm = mm => {
      let Hm = setTimeout((() => mm()), 500);
      return () => clearTimeout(Hm)
    };
    "undefined" != typeof requestIdleCallback && (Qm = mm => {
      let Hm = -1,
        Um = setTimeout((() => {
          Hm = requestIdleCallback(mm, {
            timeout: 400
          })
        }), 100);
      return () => Hm < 0 ? clearTimeout(Um) : cancelIdleCallback(Hm)
    });
    const qm = "undefined" != typeof navigator && (null === (dm = navigator.scheduling) || void 0 === dm ? void 0 : dm.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      cm = Dm.l.fromClass(class {
        constructor(mm) {
          this.view = mm, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(mm) {
          let Hm = this.view.state.field(bm.state).context;
          (Hm.updateViewport(mm.view.viewport) || this.view.viewport.to > Hm.treeLen) && this.scheduleWork(), (mm.docChanged || mm.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(Hm)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: mm
          } = this.view, Hm = mm.field(bm.state);
          Hm.tree == Hm.context.tree && Hm.context.isDone(mm.doc.length) || (this.working = Qm(this.work))
        }
        work(mm) {
          this.working = null;
          let Hm = Date.now();
          if (this.chunkEnd < Hm && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = Hm + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Um,
            viewport: {
              to: dm
            }
          } = this.view, xm = Um.field(bm.state);
          if (xm.tree == xm.context.tree && xm.context.isDone(dm + 1e5)) return;
          let Am = Date.now() + Math.min(this.chunkBudget, 100, mm && !qm ? Math.max(25, mm.timeRemaining() - 5) : 1e9),
            Dm = xm.context.treeLen < dm && Um.doc.length > dm + 1e3,
            Bm = xm.context.work((() => qm && qm() || Date.now() > Am), dm + (Dm ? 0 : 1e5));
          this.chunkBudget -= Date.now() - Hm, (Bm || this.chunkBudget <= 0) && (xm.context.takeTree(), this.view.dispatch({
            effects: bm.setState.of(new Km(xm.context))
          })), this.chunkBudget > 0 && (!Bm || Dm) && this.scheduleWork(), this.checkAsyncSchedule(xm.context)
        }
        checkAsyncSchedule(mm) {
          mm.scheduleOn && (this.workScheduled++, mm.scheduleOn.then((() => this.scheduleWork())).catch((mm => (0, Dm.W)(this.view.state, mm))).then((() => this.workScheduled--)), mm.scheduleOn = null)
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
      Xm = Am.o.define({
        combine: mm => mm.length ? mm[0] : null,
        enables: mm => [bm.state, cm, Dm.e.contentAttributes.compute([mm], (Hm => {
          let Um = Hm.facet(mm);
          return Um && Um.name ? {
            "data-language": Um.name
          } : {}
        }))]
      });
    class tm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = mm, this.support = Hm, this.extension = [mm, Hm]
      }
    }
    const jm = Am.o.define(),
      Zm = Am.o.define({
        combine: mm => {
          if (!mm.length) return "  ";
          let Hm = mm[0];
          if (!Hm || /\S/.test(Hm) || Array.from(Hm).some((mm => mm != Hm[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(mm[0]));
          return Hm
        }
      });

    function Cm(mm) {
      let Hm = mm.facet(Zm);
      return 9 == Hm.charCodeAt(0) ? mm.tabSize * Hm.length : Hm.length
    }

    function nm(mm, Hm) {
      let Um = "",
        dm = mm.tabSize,
        xm = mm.facet(Zm)[0];
      if ("\t" == xm) {
        for (; Hm >= dm;) Um += "\t", Hm -= dm;
        xm = " "
      }
      for (let Am = 0; Am < Hm; Am++) Um += xm;
      return Um
    }

    function om(mm, Hm) {
      mm instanceof Am.m && (mm = new zm(mm));
      for (let dm of mm.state.facet(jm)) {
        let Um = dm(mm, Hm);
        if (void 0 !== Um) return Um
      }
      let Um = Rm(mm.state);
      return Um.length >= Hm ? function(mm, Hm, Um) {
        let dm = Hm.resolveStack(Um),
          xm = Hm.resolveInner(Um, -1).resolve(Um, 0).enterUnfinishedNodesBefore(Um);
        if (xm != dm.node) {
          let mm = [];
          for (let Hm = xm; Hm && !(Hm.from < dm.node.from || Hm.to > dm.node.to || Hm.from == dm.node.from && Hm.type == dm.node.type); Hm = Hm.parent) mm.push(Hm);
          for (let Hm = mm.length - 1; Hm >= 0; Hm--) dm = {
            node: mm[Hm],
            next: dm
          }
        }
        return um(dm, mm, Um)
      }(mm, Um, Hm) : null
    }
    class zm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = mm, this.options = Hm, this.unit = Cm(mm)
      }
      lineAt(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Um = this.state.doc.lineAt(mm),
          {
            simulateBreak: dm,
            simulateDoubleBreak: xm
          } = this.options;
        return null != dm && dm >= Um.from && dm <= Um.to ? xm && dm == mm ? {
          text: "",
          from: mm
        } : (Hm < 0 ? dm < mm : dm <= mm) ? {
          text: Um.text.slice(dm - Um.from),
          from: dm
        } : {
          text: Um.text.slice(0, dm - Um.from),
          from: Um.from
        } : Um
      }
      textAfterPos(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && mm == this.options.simulateBreak) return "";
        let {
          text: Um,
          from: dm
        } = this.lineAt(mm, Hm);
        return Um.slice(mm - dm, Math.min(Um.length, mm + 100 - dm))
      }
      column(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Um,
            from: dm
          } = this.lineAt(mm, Hm),
          xm = this.countColumn(Um, mm - dm),
          Am = this.options.overrideIndentation ? this.options.overrideIndentation(dm) : -1;
        return Am > -1 && (xm += Am - this.countColumn(Um, Um.search(/\S|$/))), xm
      }
      countColumn(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.length;
        return (0, Am.W)(mm, this.state.tabSize, Hm)
      }
      lineIndent(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Um,
            from: dm
          } = this.lineAt(mm, Hm),
          xm = this.options.overrideIndentation;
        if (xm) {
          let mm = xm(dm);
          if (mm > -1) return mm
        }
        return this.countColumn(Um, Um.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Jm = new xm.i;

    function um(mm, Hm, Um) {
      for (let dm = mm; dm; dm = dm.next) {
        let mm = Tm(dm.node);
        if (mm) return mm(Sm.create(Hm, Um, dm))
      }
      return 0
    }

    function Tm(mm) {
      let Hm = mm.type.prop(Jm);
      if (Hm) return Hm;
      let Um, dm = mm.firstChild;
      if (dm && (Um = dm.type.prop(xm.i.closedBy))) {
        let Hm = mm.lastChild,
          dm = Hm && Um.indexOf(Hm.name) > -1;
        return mm => ym(mm, !0, 1, void 0, dm && ! function(mm) {
          return mm.pos == mm.options.simulateBreak && mm.options.simulateDoubleBreak
        }(mm) ? Hm.from : void 0)
      }
      return null == mm.parent ? em : null
    }

    function em() {
      return 0
    }
    class Sm extends zm {
      constructor(mm, Hm, Um) {
        super(mm.state, mm.options), this.base = mm, this.pos = Hm, this.context = Um
      }
      get node() {
        return this.context.node
      }
      static create(mm, Hm, Um) {
        return new Sm(mm, Hm, Um)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(mm) {
        let Hm = this.state.doc.lineAt(mm.from);
        for (;;) {
          let Um = mm.resolve(Hm.from);
          for (; Um.parent && Um.parent.from == Um.from;) Um = Um.parent;
          if (rm(Um, mm)) break;
          Hm = this.state.doc.lineAt(Um.from)
        }
        return this.lineIndent(Hm.from)
      }
      continue () {
        return um(this.context.next, this.base, this.pos)
      }
    }

    function rm(mm, Hm) {
      for (let Um = Hm; Um; Um = Um.parent)
        if (mm == Um) return !0;
      return !1
    }

    function gm(mm) {
      let {
        closing: Hm,
        align: Um = !0,
        units: dm = 1
      } = mm;
      return mm => ym(mm, Um, dm, Hm)
    }

    function ym(mm, Hm, Um, dm, xm) {
      let Am = mm.textAfter,
        Dm = Am.match(/^\s*/)[0].length,
        Bm = dm && Am.slice(Dm, Dm + dm.length) == dm || xm == mm.pos + Dm,
        Pm = Hm ? function(mm) {
          let Hm = mm.node,
            Um = Hm.childAfter(Hm.from),
            dm = Hm.lastChild;
          if (!Um) return null;
          let xm = mm.options.simulateBreak,
            Am = mm.state.doc.lineAt(Um.from),
            Dm = null == xm || xm <= Am.from ? Am.to : Math.min(Am.to, xm);
          for (let Bm = Um.to;;) {
            let mm = Hm.childAfter(Bm);
            if (!mm || mm == dm) return null;
            if (!mm.type.isSkipped) {
              if (mm.from >= Dm) return null;
              let Hm = /^ */.exec(Am.text.slice(Um.to - Am.from))[0].length;
              return {
                from: Um.from,
                to: Um.to + Hm
              }
            }
            Bm = mm.to
          }
        }(mm) : null;
      return Pm ? Bm ? mm.column(Pm.from) : mm.column(Pm.to) : mm.baseIndent + (Bm ? 0 : mm.unit * Um)
    }
    const Em = mm => mm.baseIndent;

    function Vm() {
      let {
        except: mm,
        units: Hm = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Um => {
        let dm = mm && mm.test(Um.textAfter);
        return Um.baseIndent + (dm ? 0 : Hm * Um.unit)
      }
    }
    const Wm = 200;

    function Om() {
      return Am.m.transactionFilter.of((mm => {
        if (!mm.docChanged || !mm.isUserEvent("input.type") && !mm.isUserEvent("input.complete")) return mm;
        let Hm = mm.startState.languageDataAt("indentOnInput", mm.startState.selection.main.head);
        if (!Hm.length) return mm;
        let Um = mm.newDoc,
          {
            head: dm
          } = mm.newSelection.main,
          xm = Um.lineAt(dm);
        if (dm > xm.from + Wm) return mm;
        let Am = Um.sliceString(xm.from, dm);
        if (!Hm.some((mm => mm.test(Am)))) return mm;
        let {
          state: Dm
        } = mm, Bm = -1, Pm = [];
        for (let {
            head: Lm
          }
          of Dm.selection.ub) {
          let mm = Dm.doc.lineAt(Lm);
          if (mm.from == Bm) continue;
          Bm = mm.from;
          let Hm = om(Dm, mm.from);
          if (null == Hm) continue;
          let Um = /^\s*/.exec(mm.text)[0],
            dm = nm(Dm, Hm);
          Um != dm && Pm.push({
            from: mm.from,
            to: mm.from + Um.length,
            insert: dm
          })
        }
        return Pm.length ? [mm, {
          changes: Pm,
          sequential: !0
        }] : mm
      }))
    }
    const fm = Am.o.define(),
      Gm = new xm.i;

    function wm(mm) {
      let Hm = mm.firstChild,
        Um = mm.lastChild;
      return Hm && Hm.to < Um.from ? {
        from: Hm.to,
        to: Um.type.isError ? mm.to : Um.from
      } : null
    }

    function Ym(mm) {
      let Hm = mm.lastChild;
      return Hm && Hm.to == mm.to && Hm.type.isError
    }

    function im(mm, Hm, Um) {
      for (let dm of mm.facet(fm)) {
        let xm = dm(mm, Hm, Um);
        if (xm) return xm
      }
      return function(mm, Hm, Um) {
        let dm = Rm(mm);
        if (dm.length < Um) return null;
        let xm = null;
        for (let Am = dm.resolveStack(Um, 1); Am; Am = Am.next) {
          let Dm = Am.node;
          if (Dm.to <= Um || Dm.from > Um) continue;
          if (xm && Dm.from < Hm) break;
          let Bm = Dm.type.prop(Gm);
          if (Bm && (Dm.to < dm.length - 50 || dm.length == mm.doc.length || !Ym(Dm))) {
            let dm = Bm(Dm, mm);
            dm && dm.from <= Um && dm.from >= Hm && dm.to > Um && (xm = dm)
          }
        }
        return xm
      }(mm, Hm, Um)
    }

    function mH(mm, Hm) {
      let Um = Hm.mapPos(mm.from, 1),
        dm = Hm.mapPos(mm.to, -1);
      return Um >= dm ? void 0 : {
        from: Um,
        to: dm
      }
    }
    const HH = Am.E.define({
        map: mH
      }),
      UH = Am.E.define({
        map: mH
      });

    function dH(mm) {
      let Hm = [];
      for (let {
          head: Um
        }
        of mm.state.selection.ub) Hm.some((mm => mm.from <= Um && mm.to >= Um)) || Hm.push(mm.lineBlockAt(Um));
      return Hm
    }
    const xH = Am.H.define({
      create: () => Dm.b.none,
      update(mm, Hm) {
        Hm.isUserEvent("delete") && Hm.changes.iterChangedRanges(((Hm, Um) => mm = AH(mm, Hm, Um))), mm = mm.map(Hm.changes);
        for (let Um of Hm.effects)
          if (Um.is(HH) && !BH(mm, Um.value.from, Um.value.to)) {
            let {
              preparePlaceholder: dm
            } = Hm.state.facet(bH), xm = dm ? Dm.b.replace({
              widget: new lH(dm(Hm.state, Um.value))
            }) : RH;
            mm = mm.update({
              add: [xm.range(Um.value.from, Um.value.to)]
            })
          } else Um.is(UH) && (mm = mm.update({
            filter: (mm, Hm) => Um.value.from != mm || Um.value.to != Hm,
            filterFrom: Um.value.from,
            filterTo: Um.value.to
          }));
        return Hm.selection && (mm = AH(mm, Hm.selection.main.head)), mm
      },
      provide: mm => Dm.e.KH.from(mm),
      toJSON(mm, Hm) {
        let Um = [];
        return mm.between(0, Hm.doc.length, ((mm, Hm) => {
          Um.push(mm, Hm)
        })), Um
      },
      fromJSON(mm) {
        if (!Array.isArray(mm) || mm.length % 2) throw new RangeError("Invalid JSON for fold state");
        let Hm = [];
        for (let Um = 0; Um < mm.length;) {
          let dm = mm[Um++],
            xm = mm[Um++];
          if ("number" != typeof dm || "number" != typeof xm) throw new RangeError("Invalid JSON for fold state");
          Hm.push(RH.range(dm, xm))
        }
        return Dm.b.set(Hm, !0)
      }
    });

    function AH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm,
        dm = !1;
      return mm.between(Hm, Um, ((mm, xm) => {
        mm < Um && xm > Hm && (dm = !0)
      })), dm ? mm.update({
        filterFrom: Hm,
        filterTo: Um,
        filter: (mm, dm) => mm >= Um || dm <= Hm
      }) : mm
    }

    function DH(mm, Hm, Um) {
      var dm;
      let xm = null;
      return null === (dm = mm.field(xH, !1)) || void 0 === dm || dm.between(Hm, Um, ((mm, Hm) => {
        (!xm || xm.from > mm) && (xm = {
          from: mm,
          to: Hm
        })
      })), xm
    }

    function BH(mm, Hm, Um) {
      let dm = !1;
      return mm.between(Hm, Hm, ((mm, xm) => {
        mm == Hm && xm == Um && (dm = !0)
      })), dm
    }

    function PH(mm, Hm) {
      return mm.field(xH, !1) ? Hm : Hm.concat(Am.E.appendConfig.of(aH()))
    }

    function LH(mm, Hm) {
      let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        dm = mm.state.doc.lineAt(Hm.from).number,
        xm = mm.state.doc.lineAt(Hm.to).number;
      return Dm.e.announce.of(`${mm.state.phrase(Um?"Folded lines":"Unfolded lines")} ${dm} ${mm.state.phrase("to")} ${xm}.`)
    }
    const FH = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: mm => {
          for (let Hm of dH(mm)) {
            let Um = im(mm.state, Hm.from, Hm.to);
            if (Um) return mm.dispatch({
              effects: PH(mm.state, [HH.of(Um), LH(mm, Um)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: mm => {
          if (!mm.state.field(xH, !1)) return !1;
          let Hm = [];
          for (let Um of dH(mm)) {
            let dm = DH(mm.state, Um.from, Um.to);
            dm && Hm.push(UH.of(dm), LH(mm, dm, !1))
          }
          return Hm.length && mm.dispatch({
            effects: Hm
          }), Hm.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: mm => {
          let {
            state: Hm
          } = mm, Um = [];
          for (let dm = 0; dm < Hm.doc.length;) {
            let xm = mm.lineBlockAt(dm),
              Am = im(Hm, xm.from, xm.to);
            Am && Um.push(HH.of(Am)), dm = (Am ? mm.lineBlockAt(Am.to) : xm).to + 1
          }
          return Um.length && mm.dispatch({
            effects: PH(mm.state, Um)
          }), !!Um.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: mm => {
          let Hm = mm.state.field(xH, !1);
          if (!Hm || !Hm.size) return !1;
          let Um = [];
          return Hm.between(0, mm.state.doc.length, ((mm, Hm) => {
            Um.push(UH.of({
              from: mm,
              to: Hm
            }))
          })), mm.dispatch({
            effects: Um
          }), !0
        }
      }],
      hH = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      bH = Am.o.define({
        combine: mm => (0, Am.V)(mm, hH)
      });

    function aH(mm) {
      let Hm = [xH, pH];
      return mm && Hm.push(bH.of(mm)), Hm
    }

    function kH(mm, Hm) {
      let {
        state: Um
      } = mm, dm = Um.facet(bH), xm = Hm => {
        let Um = mm.lineBlockAt(mm.posAtDOM(Hm.target)),
          dm = DH(mm.state, Um.from, Um.to);
        dm && mm.dispatch({
          effects: UH.of(dm)
        }), Hm.preventDefault()
      };
      if (dm.placeholderDOM) return dm.placeholderDOM(mm, xm, Hm);
      let Am = document.createElement("span");
      return Am.textContent = dm.placeholderText, Am.setAttribute("aria-label", Um.phrase("folded code")), Am.title = Um.phrase("unfold"), Am.className = "cm-foldPlaceholder", Am.onclick = xm, Am
    }
    const RH = Dm.b.replace({
      widget: new class extends Dm.p {
        toDOM(mm) {
          return kH(mm, null)
        }
      }
    });
    class lH extends Dm.p {
      constructor(mm) {
        super(), this.value = mm
      }
      eq(mm) {
        return this.value == mm.value
      }
      toDOM(mm) {
        return kH(mm, this.value)
      }
    }
    const IH = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class NH extends Dm.i {
      constructor(mm, Hm) {
        super(), this.config = mm, this.open = Hm
      }
      eq(mm) {
        return this.config == mm.config && this.open == mm.open
      }
      toDOM(mm) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let Hm = document.createElement("span");
        return Hm.textContent = this.open ? this.config.openText : this.config.closedText, Hm.title = mm.state.phrase(this.open ? "Fold line" : "Unfold line"), Hm
      }
    }

    function sH() {
      let mm = {
          ...IH,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        Hm = new NH(mm, !0),
        Um = new NH(mm, !1),
        dm = Dm.l.fromClass(class {
          constructor(mm) {
            this.from = mm.viewport.from, this.markers = this.buildMarkers(mm)
          }
          update(Hm) {
            (Hm.docChanged || Hm.viewportChanged || Hm.startState.facet(Xm) != Hm.state.facet(Xm) || Hm.startState.field(xH, !1) != Hm.state.field(xH, !1) || Rm(Hm.startState) != Rm(Hm.state) || mm.foldingChanged(Hm)) && (this.markers = this.buildMarkers(Hm.view))
          }
          buildMarkers(mm) {
            let dm = new Am.x;
            for (let xm of mm.viewportLineBlocks) {
              let Am = DH(mm.state, xm.from, xm.to) ? Um : im(mm.state, xm.from, xm.to) ? Hm : null;
              Am && dm.add(xm.from, xm.from, Am)
            }
            return dm.finish()
          }
        }),
        {
          domEventHandlers: xm
        } = mm;
      return [dm, (0, Dm.E)({
        class: "cm-foldGutter",
        markers(mm) {
          var Hm;
          return (null === (Hm = mm.plugin(dm)) || void 0 === Hm ? void 0 : Hm.markers) || Am.A.empty
        },
        initialSpacer: () => new NH(mm, !1),
        domEventHandlers: {
          ...xm,
          click: (mm, Hm, Um) => {
            if (xm.click && xm.click(mm, Hm, Um)) return !0;
            let dm = DH(mm.state, Hm.from, Hm.to);
            if (dm) return mm.dispatch({
              effects: UH.of(dm)
            }), !0;
            let Am = im(mm.state, Hm.from, Hm.to);
            return !!Am && (mm.dispatch({
              effects: HH.of(Am)
            }), !0)
          }
        }
      }), aH()]
    }
    const pH = Dm.e.baseTheme({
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
    class MH {
      constructor(mm, Hm) {
        let Um;

        function dm(mm) {
          let Hm = Pm.d.newName();
          return (Um || (Um = Object.create(null)))["." + Hm] = mm, Hm
        }
        this.specs = mm;
        const xm = "string" == typeof Hm.all ? Hm.all : Hm.all ? dm(Hm.all) : void 0,
          Am = Hm.scope;
        this.scope = Am instanceof bm ? mm => mm.prop(Lm) == Am.data : Am ? mm => mm == Am : void 0, this.style = (0, Bm.f)(mm.map((mm => ({
          tag: mm.tag,
          class: mm.class || dm(Object.assign({}, mm, {
            tag: null
          }))
        }))), {
          all: xm
        }).style, this.module = Um ? new Pm.d(Um) : null, this.themeType = Hm.themeType
      }
      static define(mm, Hm) {
        return new MH(mm, Hm || {})
      }
    }
    const KH = Am.o.define(),
      QH = Am.o.define({
        combine: mm => mm.length ? [mm[0]] : null
      });

    function qH(mm) {
      let Hm = mm.facet(KH);
      return Hm.length ? Hm : mm.facet(QH)
    }

    function cH(mm, Hm) {
      let Um, dm = [XH];
      return mm instanceof MH && (mm.module && dm.push(Dm.e.styleModule.of(mm.module)), Um = mm.themeType), (null === Hm || void 0 === Hm ? void 0 : Hm.fallback) ? dm.push(QH.of(mm)) : Um ? dm.push(KH.computeN([Dm.e.darkTheme], (Hm => Hm.facet(Dm.e.darkTheme) == ("dark" == Um) ? [mm] : []))) : dm.push(KH.of(mm)), dm
    }
    class vH {
      constructor(mm) {
        this.markCache = Object.create(null), this.tree = Rm(mm.state), this.KH = this.buildDeco(mm, qH(mm.state)), this.decoratedTo = mm.viewport.to
      }
      update(mm) {
        let Hm = Rm(mm.state),
          Um = qH(mm.state),
          dm = Um != qH(mm.startState),
          {
            viewport: xm
          } = mm.view,
          Am = mm.changes.mapPos(this.decoratedTo, 1);
        Hm.length < xm.to && !dm && Hm.type == this.tree.type && Am >= xm.to ? (this.KH = this.KH.map(mm.changes), this.decoratedTo = Am) : (Hm != this.tree || mm.viewportChanged || dm) && (this.tree = Hm, this.KH = this.buildDeco(mm.view, Um), this.decoratedTo = xm.to)
      }
      buildDeco(mm, Hm) {
        if (!Hm || !this.tree.length) return Dm.b.none;
        let Um = new Am.x;
        for (let {
            from: dm,
            to: xm
          }
          of mm.mUm)(0, Bm.d)(this.tree, Hm, ((mm, Hm, dm) => {
          Um.add(mm, Hm, this.markCache[dm] || (this.markCache[dm] = Dm.b.mark({
            class: dm
          })))
        }), dm, xm);
        return Um.finish()
      }
    }
    const XH = Am.t.high(Dm.l.fromClass(vH, {
        KH: mm => mm.KH
      })),
      tH = MH.define([{
        tag: Bm.i.meta,
        color: "#404740"
      }, {
        tag: Bm.i.link,
        textDecoration: "underline"
      }, {
        tag: Bm.i.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Bm.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: Bm.i.strong,
        fontWeight: "bold"
      }, {
        tag: Bm.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Bm.i.keyword,
        color: "#708"
      }, {
        tag: [Bm.i.atom, Bm.i.bool, Bm.i.url, Bm.i.contentSeparator, Bm.i.labelName],
        color: "#219"
      }, {
        tag: [Bm.i.literal, Bm.i.inserted],
        color: "#164"
      }, {
        tag: [Bm.i.string, Bm.i.deleted],
        color: "#a11"
      }, {
        tag: [Bm.i.regexp, Bm.i.escape, Bm.i.special(Bm.i.string)],
        color: "#e40"
      }, {
        tag: Bm.i.definition(Bm.i.variableName),
        color: "#00f"
      }, {
        tag: Bm.i.local(Bm.i.variableName),
        color: "#30a"
      }, {
        tag: [Bm.i.typeName, Bm.i.namespace],
        color: "#085"
      }, {
        tag: Bm.i.className,
        color: "#167"
      }, {
        tag: [Bm.i.special(Bm.i.variableName), Bm.i.macroName],
        color: "#256"
      }, {
        tag: Bm.i.definition(Bm.i.propertyName),
        color: "#00c"
      }, {
        tag: Bm.i.comment,
        color: "#940"
      }, {
        tag: Bm.i.invalid,
        color: "#f00"
      }]),
      jH = Dm.e.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      ZH = 1e4,
      CH = "()[]{}",
      nH = Am.o.define({
        combine: mm => (0, Am.V)(mm, {
          afterCursor: !0,
          brackets: CH,
          maxScanDistance: ZH,
          renderMatch: JH
        })
      }),
      oH = Dm.b.mark({
        class: "cm-matchingBracket"
      }),
      zH = Dm.b.mark({
        class: "cm-nonmatchingBracket"
      });

    function JH(mm) {
      let Hm = [],
        Um = mm.matched ? oH : zH;
      return Hm.push(Um.range(mm.start.from, mm.start.to)), mm.end && Hm.push(Um.range(mm.end.from, mm.end.to)), Hm
    }

    function uH(mm) {
      let Hm = [],
        Um = mm.facet(nH);
      for (let dm of mm.selection.ub) {
        if (!dm.empty) continue;
        let xm = yH(mm, dm.head, -1, Um) || dm.head > 0 && yH(mm, dm.head - 1, 1, Um) || Um.afterCursor && (yH(mm, dm.head, 1, Um) || dm.head < mm.doc.length && yH(mm, dm.head + 1, -1, Um));
        xm && (Hm = Hm.concat(Um.renderMatch(xm, mm)))
      }
      return Dm.b.set(Hm, !0)
    }
    const TH = [Dm.l.fromClass(class {
      constructor(mm) {
        this.paused = !1, this.KH = uH(mm.state)
      }
      update(mm) {
        (mm.docChanged || mm.selectionSet || this.paused) && (mm.view.composing ? (this.KH = this.KH.map(mm.changes), this.paused = !0) : (this.KH = uH(mm.state), this.paused = !1))
      }
    }, {
      KH: mm => mm.KH
    }), jH];

    function eH() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [nH.of(mm), TH]
    }
    const SH = new xm.i;

    function rH(mm, Hm, Um) {
      let dm = mm.prop(Hm < 0 ? xm.i.openedBy : xm.i.closedBy);
      if (dm) return dm;
      if (1 == mm.name.length) {
        let dm = Um.indexOf(mm.name);
        if (dm > -1 && dm % 2 == (Hm < 0 ? 1 : 0)) return [Um[dm + Hm]]
      }
      return null
    }

    function gH(mm) {
      let Hm = mm.type.prop(SH);
      return Hm ? Hm(mm.node) : mm
    }

    function yH(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        xm = dm.maxScanDistance || ZH,
        Am = dm.brackets || CH,
        Dm = Rm(mm),
        Bm = Dm.resolveInner(Hm, Um);
      for (let Pm = Bm; Pm; Pm = Pm.parent) {
        let dm = rH(Pm.type, Um, Am);
        if (dm && Pm.from < Pm.to) {
          let xm = gH(Pm);
          if (xm && (Um > 0 ? Hm >= xm.from && Hm < xm.to : Hm > xm.from && Hm <= xm.to)) return EH(mm, Hm, Um, Pm, xm, dm, Am)
        }
      }
      return function(mm, Hm, Um, dm, xm, Am, Dm) {
        if (Um < 0 ? !Hm : Hm == mm.doc.length) return null;
        let Bm = Um < 0 ? mm.sliceDoc(Hm - 1, Hm) : mm.sliceDoc(Hm, Hm + 1),
          Pm = Dm.indexOf(Bm);
        if (Pm < 0 || Pm % 2 == 0 != Um > 0) return null;
        let Lm = {
            from: Um < 0 ? Hm - 1 : Hm,
            to: Um > 0 ? Hm + 1 : Hm
          },
          Fm = mm.doc.iterRange(Hm, Um > 0 ? mm.doc.length : 0),
          hm = 0;
        for (let bm = 0; !Fm.next().done && bm <= Am;) {
          let mm = Fm.value;
          Um < 0 && (bm += mm.length);
          let Am = Hm + bm * Um;
          for (let Hm = Um > 0 ? 0 : mm.length - 1, Bm = Um > 0 ? mm.length : -1; Hm != Bm; Hm += Um) {
            let Bm = Dm.indexOf(mm[Hm]);
            if (!(Bm < 0 || dm.resolveInner(Am + Hm, 1).type != xm))
              if (Bm % 2 == 0 == Um > 0) hm++;
              else {
                if (1 == hm) return {
                  start: Lm,
                  end: {
                    from: Am + Hm,
                    to: Am + Hm + 1
                  },
                  matched: Bm >> 1 == Pm >> 1
                };
                hm--
              }
          }
          Um > 0 && (bm += mm.length)
        }
        return Fm.done ? {
          start: Lm,
          matched: !1
        } : null
      }(mm, Hm, Um, Dm, Bm.type, xm, Am)
    }

    function EH(mm, Hm, Um, dm, xm, Am, Dm) {
      let Bm = dm.parent,
        Pm = {
          from: xm.from,
          to: xm.to
        },
        Lm = 0,
        Fm = null === Bm || void 0 === Bm ? void 0 : Bm.cursor();
      if (Fm && (Um < 0 ? Fm.childBefore(dm.from) : Fm.childAfter(dm.to)))
        do {
          if (Um < 0 ? Fm.to <= dm.from : Fm.from >= dm.to) {
            if (0 == Lm && Am.indexOf(Fm.type.name) > -1 && Fm.from < Fm.to) {
              let mm = gH(Fm);
              return {
                start: Pm,
                end: mm ? {
                  from: mm.from,
                  to: mm.to
                } : void 0,
                matched: !0
              }
            }
            if (rH(Fm.type, Um, Dm)) Lm++;
            else if (rH(Fm.type, -Um, Dm)) {
              if (0 == Lm) {
                let mm = gH(Fm);
                return {
                  start: Pm,
                  end: mm && mm.from < mm.to ? {
                    from: mm.from,
                    to: mm.to
                  } : void 0,
                  matched: !1
                }
              }
              Lm--
            }
          }
        } while (Um < 0 ? Fm.prevSibling() : Fm.nextSibling());
      return {
        start: Pm,
        matched: !1
      }
    }
    const VH = Object.create(null),
      WH = [xm.q.none],
      OH = [],
      fH = Object.create(null),
      GH = Object.create(null);
    for (let [iH, mU] of [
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
      ]) GH[iH] = YH(VH, mU);

    function wH(mm, Hm) {
      OH.indexOf(mm) > -1 || (OH.push(mm), console.warn(Hm))
    }

    function YH(mm, Hm) {
      let Um = [];
      for (let xm of Hm.split(" ")) {
        let Hm = [];
        for (let Um of xm.split(".")) {
          let dm = mm[Um] || Bm.i[Um];
          dm ? "function" == typeof dm ? Hm.length ? Hm = Hm.map(dm) : wH(Um, `Modifier ${Um} used at start of tag`) : Hm.length ? wH(Um, `Tag ${Um} used as modifier`) : Hm = Array.isArray(dm) ? dm : [dm] : wH(Um, `Unknown highlighting tag ${Um}`)
        }
        for (let mm of Hm) Um.push(mm)
      }
      if (!Um.length) return 0;
      let dm = Hm.replace(/ /g, "_"),
        Am = dm + " " + Um.map((mm => mm.id)),
        Dm = fH[Am];
      if (Dm) return Dm.id;
      let Pm = fH[Am] = xm.q.define({
        id: WH.length,
        name: dm,
        props: [(0, Bm.e)({
          [dm]: Um
        })]
      });
      return WH.push(Pm), Pm.id
    }
    Dm.d.RTL, Dm.d.LTR
  },
  55430: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => sm,
      i: () => Qm
    });
    var dm = Um(55381),
      xm = Um(55379),
      Am = Um(55386);
    class Dm {
      constructor(mm, Hm, Um) {
        this.from = mm, this.to = Hm, this.diagnostic = Um
      }
    }
    class Bm {
      constructor(mm, Hm, Um) {
        this.diagnostics = mm, this.panel = Hm, this.selected = Um
      }
      static init(mm, Hm, Um) {
        let Am = Um.facet(Mm).markerFilter;
        Am && (mm = Am(mm, Um));
        let Dm = mm.slice().sort(((mm, Hm) => mm.from - Hm.from || mm.to - Hm.to)),
          Lm = new xm.x,
          Fm = [],
          hm = 0,
          bm = Um.doc.iter(),
          am = 0,
          km = Um.doc.length;
        for (let xm = 0;;) {
          let mm, Hm, Um = xm == Dm.length ? null : Dm[xm];
          if (!Um && !Fm.length) break;
          if (Fm.length) mm = hm, Hm = Fm.reduce(((mm, Hm) => Math.min(mm, Hm.to)), Um && Um.from > mm ? Um.from : 1e8);
          else {
            if (mm = Um.from, mm > km) break;
            Hm = Um.to, Fm.push(Um), xm++
          }
          for (; xm < Dm.length;) {
            let Um = Dm[xm];
            if (Um.from != mm || !(Um.to > Um.from || Um.to == mm)) {
              Hm = Math.min(Um.from, Hm);
              break
            }
            Fm.push(Um), xm++, Hm = Math.min(Um.to, Hm)
          }
          Hm = Math.min(Hm, km);
          let Am = !1;
          if (Fm.some((Um => Um.from == mm && (Um.to == Hm || Hm == km))) && (Am = mm == Hm, !Am && Hm - mm < 10)) {
            let Um = mm - (am + bm.value.length);
            Um > 0 && (bm.next(Um), am = mm);
            for (let dm = mm;;) {
              if (dm >= Hm) {
                Am = !0;
                break
              }
              if (!bm.lineBreak && am + bm.value.length > dm) break;
              dm = am + bm.value.length, am += bm.value.length, bm.next()
            }
          }
          let Bm = zm(Fm);
          if (Am) Lm.add(mm, mm, dm.b.widget({
            widget: new Xm(Bm),
            diagnostics: Fm.slice()
          }));
          else {
            let Um = Fm.reduce(((mm, Hm) => Hm.markClass ? mm + " " + Hm.markClass : mm), "");
            Lm.add(mm, Hm, dm.b.mark({
              class: "cm-lintRange cm-lintRange-" + Bm + Um,
              diagnostics: Fm.slice(),
              inclusiveEnd: Fm.some((mm => mm.to > Hm))
            }))
          }
          if (hm = Hm, hm == km) break;
          for (let dm = 0; dm < Fm.length; dm++) Fm[dm].to <= hm && Fm.splice(dm--, 1)
        }
        let Rm = Lm.finish();
        return new Bm(Rm, Hm, Pm(Rm))
      }
    }

    function Pm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dm = null;
      return mm.between(Um, 1e9, ((mm, Um, xm) => {
        let {
          spec: Am
        } = xm;
        if (!(Hm && Am.diagnostics.indexOf(Hm) < 0))
          if (dm) {
            if (Am.diagnostics.indexOf(dm.diagnostic) < 0) return !1;
            dm = new Dm(dm.from, Um, dm.diagnostic)
          } else dm = new Dm(mm, Um, Hm || Am.diagnostics[0])
      })), dm
    }

    function Lm(mm, Hm) {
      let Um = Hm.pos,
        dm = Hm.end || Um,
        xm = mm.state.facet(Mm).hideOn(mm, Um, dm);
      if (null != xm) return xm;
      let Am = mm.startState.doc.lineAt(Hm.pos);
      return !(!mm.effects.some((mm => mm.is(hm))) && !mm.changes.touchesRange(Am.from, Math.max(Am.to, dm)))
    }

    function Fm(mm, Hm) {
      return mm.field(km, !1) ? Hm : Hm.concat(xm.E.appendConfig.of(Jm))
    }
    const hm = xm.E.define(),
      bm = xm.E.define(),
      am = xm.E.define(),
      km = xm.H.define({
        create: () => new Bm(dm.b.none, null, null),
        update(mm, Hm) {
          if (Hm.docChanged && mm.diagnostics.size) {
            let Um = mm.diagnostics.map(Hm.changes),
              dm = null,
              xm = mm.panel;
            if (mm.selected) {
              let xm = Hm.changes.mapPos(mm.selected.from, 1);
              dm = Pm(Um, mm.selected.diagnostic, xm) || Pm(Um, null, xm)
            }!Um.size && xm && Hm.state.facet(Mm).autoPanel && (xm = null), mm = new Bm(Um, xm, dm)
          }
          for (let Um of Hm.effects)
            if (Um.is(hm)) {
              let dm = Hm.state.facet(Mm).autoPanel ? Um.value.length ? jm.open : null : mm.panel;
              mm = Bm.init(Um.value, dm, Hm.state)
            } else Um.is(bm) ? mm = new Bm(mm.diagnostics, Um.value ? jm.open : null, mm.selected) : Um.is(am) && (mm = new Bm(mm.diagnostics, mm.panel, Um.value));
          return mm
        },
        provide: mm => [dm.gb.from(mm, (mm => mm.panel)), dm.e.KH.from(mm, (mm => mm.diagnostics))]
      });
    const Rm = dm.b.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function lm(mm, Hm, Um) {
      let dm, {
          diagnostics: xm
        } = mm.state.field(km),
        Am = -1,
        Dm = -1;
      xm.between(Hm - (Um < 0 ? 1 : 0), Hm + (Um > 0 ? 1 : 0), ((mm, xm, Bm) => {
        let {
          spec: Pm
        } = Bm;
        if (Hm >= mm && Hm <= xm && (mm == xm || (Hm > mm || Um > 0) && (Hm < xm || Um < 0))) return dm = Pm.diagnostics, Am = mm, Dm = xm, !1
      }));
      let Bm = mm.state.facet(Mm).tooltipFilter;
      return dm && Bm && (dm = Bm(dm, mm.state)), dm ? {
        pos: Am,
        end: Dm,
        above: mm.state.doc.lineAt(Am).to < Dm,
        create: () => ({
          dom: Im(mm, dm)
        })
      } : null
    }

    function Im(mm, Hm) {
      return (0, Am.e)("ul", {
        class: "cm-tooltip-lint"
      }, Hm.map((Hm => cm(mm, Hm, !1))))
    }
    const Nm = mm => {
        let Hm = mm.state.field(km, !1);
        return !(!Hm || !Hm.panel) && (mm.dispatch({
          effects: bm.of(!1)
        }), !0)
      },
      sm = [{
        key: "Mod-Shift-m",
        run: mm => {
          let Hm = mm.state.field(km, !1);
          Hm && Hm.panel || mm.dispatch({
            effects: Fm(mm.state, [bm.of(!0)])
          });
          let Um = (0, dm.B)(mm, jm.open);
          return Um && Um.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: mm => {
          let Hm = mm.state.field(km, !1);
          if (!Hm) return !1;
          let Um = mm.state.selection.main,
            dm = Pm(Hm.diagnostics, null, Um.to + 1);
          return !(!dm && (dm = Pm(Hm.diagnostics, null, 0), !dm || dm.from == Um.from && dm.to == Um.to)) && (mm.dispatch({
            selection: {
              anchor: dm.from,
              head: dm.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      pm = dm.l.fromClass(class {
        constructor(mm) {
          this.view = mm, this.timeout = -1, this.set = !0;
          let {
            delay: Hm
          } = mm.state.facet(Mm);
          this.lintTime = Date.now() + Hm, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Hm)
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
              sources: Hm
            } = mm.facet(Mm);
            Hm.length && function(mm, Hm, Um) {
              let dm = [],
                xm = -1;
              for (let Am of mm) Am.then((Um => {
                dm.push(Um), clearTimeout(xm), dm.length == mm.length ? Hm(dm) : xm = setTimeout((() => Hm(dm)), 200)
              }), Um)
            }(Hm.map((mm => Promise.resolve(mm(this.view)))), (Hm => {
              this.view.state.doc == mm.doc && this.view.dispatch(function(mm, Hm) {
                return {
                  effects: Fm(mm, [hm.of(Hm)])
                }
              }(this.view.state, Hm.reduce(((mm, Hm) => mm.concat(Hm)))))
            }), (mm => {
              (0, dm.W)(this.view.state, mm)
            }))
          }
        }
        update(mm) {
          let Hm = mm.state.facet(Mm);
          (mm.docChanged || Hm != mm.startState.facet(Mm) || Hm.needsRefresh && Hm.needsRefresh(mm)) && (this.lintTime = Date.now() + Hm.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Hm.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Mm = xm.o.define({
      combine: mm => ({
        sources: mm.map((mm => mm.source)).filter((mm => null != mm)),
        ...(0, xm.V)(mm.map((mm => mm.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Km,
          tooltipFilter: Km,
          needsRefresh: (mm, Hm) => mm ? Hm ? Um => mm(Um) || Hm(Um) : mm : Hm,
          hideOn: (mm, Hm) => mm ? Hm ? (Um, dm, xm) => mm(Um, dm, xm) || Hm(Um, dm, xm) : mm : Hm,
          autoPanel: (mm, Hm) => mm || Hm
        })
      })
    });

    function Km(mm, Hm) {
      return mm ? Hm ? (Um, dm) => Hm(mm(Um, dm), dm) : mm : Hm
    }

    function Qm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Mm.of({
        source: mm,
        config: Hm
      }), pm, Jm]
    }

    function qm(mm) {
      let Hm = [];
      if (mm) mm: for (let {
          name: Um
        }
        of mm) {
        for (let mm = 0; mm < Um.length; mm++) {
          let dm = Um[mm];
          if (/[a-zA-Z]/.test(dm) && !Hm.some((mm => mm.toLowerCase() == dm.toLowerCase()))) {
            Hm.push(dm);
            continue mm
          }
        }
        Hm.push("")
      }
      return Hm
    }

    function cm(mm, Hm, Um) {
      var dm;
      let xm = Um ? qm(Hm.actions) : [];
      return (0, Am.e)("li", {
        class: "cm-diagnostic cm-diagnostic-" + Hm.severity
      }, (0, Am.e)("span", {
        class: "cm-diagnosticText"
      }, Hm.renderMessage ? Hm.renderMessage(mm) : Hm.message), null === (dm = Hm.actions) || void 0 === dm ? void 0 : dm.map(((Um, dm) => {
        let Dm = !1,
          Bm = dm => {
            if (dm.preventDefault(), Dm) return;
            Dm = !0;
            let xm = Pm(mm.state.field(km).diagnostics, Hm);
            xm && Um.apply(mm, xm.from, xm.to)
          },
          {
            name: Lm
          } = Um,
          Fm = xm[dm] ? Lm.indexOf(xm[dm]) : -1,
          hm = Fm < 0 ? Lm : [Lm.slice(0, Fm), (0, Am.e)("u", Lm.slice(Fm, Fm + 1)), Lm.slice(Fm + 1)],
          bm = Um.markClass ? " " + Um.markClass : "";
        return (0, Am.e)("button", {
          type: "button",
          class: "cm-diagnosticAction" + bm,
          onclick: Bm,
          onmousedown: Bm,
          "aria-label": ` Action: ${Lm}${Fm<0?"":` (access key "${xm[dm]})"`}.`
        }, hm)
      })), Hm.source && (0, Am.e)("div", {
        class: "cm-diagnosticSource"
      }, Hm.source))
    }
    class Xm extends dm.p {
      constructor(mm) {
        super(), this.sev = mm
      }
      eq(mm) {
        return mm.sev == this.sev
      }
      toDOM() {
        return (0, Am.e)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class tm {
      constructor(mm, Hm) {
        this.diagnostic = Hm, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = cm(mm, Hm, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class jm {
      constructor(mm) {
        this.view = mm, this.items = [];
        this.list = (0, Am.e)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: Hm => {
            if (!(Hm.ctrlKey || Hm.altKey || Hm.metaKey)) {
              if (27 == Hm.keyCode) Nm(this.view), this.view.focus();
              else if (38 == Hm.keyCode || 33 == Hm.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == Hm.keyCode || 34 == Hm.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == Hm.keyCode) this.moveSelection(0);
              else if (35 == Hm.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == Hm.keyCode) this.view.focus();
              else {
                if (!(Hm.keyCode >= 65 && Hm.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Um
                  } = this.items[this.selectedIndex], dm = qm(Um.actions);
                  for (let xm = 0; xm < dm.length; xm++)
                    if (dm[xm].toUpperCase().charCodeAt(0) == Hm.keyCode) {
                      let Hm = Pm(this.view.state.field(km).diagnostics, Um);
                      Hm && Um.actions[xm].apply(mm, Hm.from, Hm.to)
                    }
                }
              }
              Hm.preventDefault()
            }
          },
          onclick: mm => {
            for (let Hm = 0; Hm < this.items.length; Hm++) this.items[Hm].dom.contains(mm.target) && this.moveSelection(Hm)
          }
        }), this.dom = (0, Am.e)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Am.e)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => Nm(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let mm = this.view.state.field(km).selected;
        if (!mm) return -1;
        for (let Hm = 0; Hm < this.items.length; Hm++)
          if (this.items[Hm].diagnostic == mm.diagnostic) return Hm;
        return -1
      }
      update() {
        let {
          diagnostics: mm,
          selected: Hm
        } = this.view.state.field(km), Um = 0, dm = !1, xm = null, Am = new Set;
        for (mm.between(0, this.view.state.doc.length, ((mm, Dm, Bm) => {
            let {
              spec: Pm
            } = Bm;
            for (let Lm of Pm.diagnostics) {
              if (Am.has(Lm)) continue;
              Am.add(Lm);
              let mm, Dm = -1;
              for (let Hm = Um; Hm < this.items.length; Hm++)
                if (this.items[Hm].diagnostic == Lm) {
                  Dm = Hm;
                  break
                } Dm < 0 ? (mm = new tm(this.view, Lm), this.items.splice(Um, 0, mm), dm = !0) : (mm = this.items[Dm], Dm > Um && (this.items.splice(Um, Dm - Um), dm = !0)), Hm && mm.diagnostic == Hm.diagnostic ? mm.dom.hasAttribute("aria-selected") || (mm.dom.setAttribute("aria-selected", "true"), xm = mm) : mm.dom.hasAttribute("aria-selected") && mm.dom.removeAttribute("aria-selected"), Um++
            }
          })); Um < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) dm = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new tm(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), dm = !0), xm ? (this.list.setAttribute("aria-activedescendant", xm.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: xm.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: mm => {
            let {
              sel: Hm,
              panel: Um
            } = mm, dm = Um.height / this.list.offsetHeight;
            Hm.top < Um.top ? this.list.scrollTop -= (Um.top - Hm.top) / dm : Hm.bottom > Um.bottom && (this.list.scrollTop += (Hm.bottom - Um.bottom) / dm)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), dm && this.sync()
      }
      sync() {
        let mm = this.list.firstChild;

        function Hm() {
          let Hm = mm;
          mm = Hm.nextSibling, Hm.remove()
        }
        for (let Um of this.items)
          if (Um.dom.parentNode == this.list) {
            for (; mm != Um.dom;) Hm();
            mm = Um.dom.nextSibling
          } else this.list.insertBefore(Um.dom, mm);
        for (; mm;) Hm()
      }
      moveSelection(mm) {
        if (this.selectedIndex < 0) return;
        let Hm = Pm(this.view.state.field(km).diagnostics, this.items[mm].diagnostic);
        Hm && this.view.dispatch({
          selection: {
            anchor: Hm.from,
            head: Hm.to
          },
          scrollIntoView: !0,
          effects: am.of(Hm)
        })
      }
      static open(mm) {
        return new jm(mm)
      }
    }

    function Zm(mm) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(mm)}</svg>')`
    }

    function Cm(mm) {
      return Zm(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${mm}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const nm = dm.e.baseTheme({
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
        backgroundImage: Cm("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Cm("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Cm("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Cm("#66d")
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

    function om(mm) {
      return "error" == mm ? 4 : "warning" == mm ? 3 : "info" == mm ? 2 : 1
    }

    function zm(mm) {
      let Hm = "hint",
        Um = 1;
      for (let dm of mm) {
        let mm = om(dm.severity);
        mm > Um && (Um = mm, Hm = dm.severity)
      }
      return Hm
    }
    dm.i;
    const Jm = [km, dm.e.KH.compute([km], (mm => {
      let {
        selected: Hm,
        panel: Um
      } = mm.field(km);
      return Hm && Um && Hm.from != Hm.to ? dm.b.set([Rm.range(Hm.from, Hm.to)]) : dm.b.none
    })), (0, dm.P)(lm, {
      hideOn: Lm
    }), nm]
  },
  55425: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => im,
      d: () => Im,
      f: () => mH
    });
    var dm = Um(55381),
      xm = Um(55379),
      Am = Um(55386);
    const Dm = "function" == typeof String.prototype.normalize ? mm => mm.normalize("NFKD") : mm => mm;
    class Bm {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mm.length,
          xm = arguments.length > 4 ? arguments[4] : void 0,
          Am = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Am, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = mm.iterRange(Um, dm), this.bufferStart = Um, this.normalize = xm ? mm => xm(Dm(mm)) : Dm, this.query = this.normalize(Hm)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, xm.N)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let mm = this.peek();
          if (mm < 0) return this.done = !0, this;
          let Hm = (0, xm.cb)(mm),
            Um = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, xm.R)(mm);
          let dm = this.normalize(Hm);
          if (dm.length)
            for (let xm = 0, Am = Um;; xm++) {
              let mm = dm.charCodeAt(xm),
                Dm = this.match(mm, Am, this.bufferPos + this.bufferStart);
              if (xm == dm.length - 1) {
                if (Dm) return this.value = Dm, this;
                break
              }
              Am == Um && xm < Hm.length && Hm.charCodeAt(xm) == mm && Am++
            }
        }
      }
      match(mm, Hm, Um) {
        let dm = null;
        for (let xm = 0; xm < this.matches.length; xm += 2) {
          let Hm = this.matches[xm],
            Am = !1;
          this.query.charCodeAt(Hm) == mm && (Hm == this.query.length - 1 ? dm = {
            from: this.matches[xm + 1],
            to: Um
          } : (this.matches[xm]++, Am = !0)), Am || (this.matches.splice(xm, 2), xm -= 2)
        }
        return this.query.charCodeAt(0) == mm && (1 == this.query.length ? dm = {
          from: Hm,
          to: Um
        } : this.matches.push(1, Hm)), dm && this.test && !this.test(dm.from, dm.to, this.buffer, this.bufferStart) && (dm = null), dm
      }
    }
    "undefined" != typeof Symbol && (Bm.prototype[Symbol.iterator] = function() {
      return this
    });
    const Pm = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Lm = "gm" + (null == /x/.unicode ? "" : "u");
    class Fm {
      constructor(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mm.length;
        if (this.text = mm, this.to = xm, this.curLine = "", this.done = !1, this.value = Pm, /\\[sWDnr]|\n|\r|\[\^/.test(Hm)) return new am(mm, Hm, Um, dm, xm);
        this.re = new RegExp(Hm, Lm + ((null === Um || void 0 === Um ? void 0 : Um.ignoreCase) ? "i" : "")), this.test = null === Um || void 0 === Um ? void 0 : Um.test, this.iter = mm.iter();
        let Am = mm.lineAt(dm);
        this.curLineStart = Am.from, this.matchPos = km(mm, dm), this.getLine(this.curLineStart)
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
          let Hm = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (Hm) {
            let Um = this.curLineStart + Hm.index,
              dm = Um + Hm[0].length;
            if (this.matchPos = km(this.text, dm + (Um == dm ? 1 : 0)), Um == this.curLineStart + this.curLine.length && this.nextLine(), (Um < dm || Um > this.value.to) && (!this.test || this.test(Um, dm, Hm))) return this.value = {
              from: Um,
              to: dm,
              match: Hm
            }, this;
            mm = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), mm = 0
          }
        }
      }
    }
    const hm = new WeakMap;
    class bm {
      constructor(mm, Hm) {
        this.from = mm, this.text = Hm
      }
      get to() {
        return this.from + this.text.length
      }
      static get(mm, Hm, Um) {
        let dm = hm.get(mm);
        if (!dm || dm.from >= Um || dm.to <= Hm) {
          let dm = new bm(Hm, mm.sliceString(Hm, Um));
          return hm.set(mm, dm), dm
        }
        if (dm.from == Hm && dm.to == Um) return dm;
        let {
          text: xm,
          from: Am
        } = dm;
        return Am > Hm && (xm = mm.sliceString(Hm, Am) + xm, Am = Hm), dm.to < Um && (xm += mm.sliceString(dm.to, Um)), hm.set(mm, new bm(Am, xm)), new bm(Hm, xm.slice(Hm - Am, Um - Am))
      }
    }
    class am {
      constructor(mm, Hm, Um, dm, xm) {
        this.text = mm, this.to = xm, this.done = !1, this.value = Pm, this.matchPos = km(mm, dm), this.re = new RegExp(Hm, Lm + ((null === Um || void 0 === Um ? void 0 : Um.ignoreCase) ? "i" : "")), this.test = null === Um || void 0 === Um ? void 0 : Um.test, this.flat = bm.get(mm, dm, this.chunkEnd(dm + 5e3))
      }
      chunkEnd(mm) {
        return mm >= this.to ? this.to : this.text.lineAt(mm).to
      }
      next() {
        for (;;) {
          let mm = this.re.lastIndex = this.matchPos - this.flat.from,
            Hm = this.re.exec(this.flat.text);
          if (Hm && !Hm[0] && Hm.index == mm && (this.re.lastIndex = mm + 1, Hm = this.re.exec(this.flat.text)), Hm) {
            let mm = this.flat.from + Hm.index,
              Um = mm + Hm[0].length;
            if ((this.flat.to >= this.to || Hm.index + Hm[0].length <= this.flat.text.length - 10) && (!this.test || this.test(mm, Um, Hm))) return this.value = {
              from: mm,
              to: Um,
              match: Hm
            }, this.matchPos = km(this.text, Um + (mm == Um ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = bm.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function km(mm, Hm) {
      if (Hm >= mm.length) return Hm;
      let Um, dm = mm.lineAt(Hm);
      for (; Hm < dm.to && (Um = dm.text.charCodeAt(Hm - dm.from)) >= 56320 && Um < 57344;) Hm++;
      return Hm
    }
    "undefined" != typeof Symbol && (Fm.prototype[Symbol.iterator] = am.prototype[Symbol.iterator] = function() {
      return this
    });
    const Rm = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      lm = xm.o.define({
        combine: mm => (0, xm.V)(mm, Rm, {
          highlightWordAroundCursor: (mm, Hm) => mm || Hm,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function Im(mm) {
      let Hm = [Km, Mm];
      return mm && Hm.push(lm.of(mm)), Hm
    }
    const Nm = dm.b.mark({
        class: "cm-selectionMatch"
      }),
      sm = dm.b.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function pm(mm, Hm, Um, dm) {
      return (0 == Um || mm(Hm.sliceDoc(Um - 1, Um)) != xm.i.Word) && (dm == Hm.doc.length || mm(Hm.sliceDoc(dm, dm + 1)) != xm.i.Word)
    }
    const Mm = dm.l.fromClass(class {
        constructor(mm) {
          this.KH = this.getDeco(mm)
        }
        update(mm) {
          (mm.selectionSet || mm.docChanged || mm.viewportChanged) && (this.KH = this.getDeco(mm.view))
        }
        getDeco(mm) {
          let Hm = mm.state.facet(lm),
            {
              state: Um
            } = mm,
            Am = Um.selection;
          if (Am.ub.length > 1) return dm.b.none;
          let Dm, Pm = Am.main,
            Lm = null;
          if (Pm.empty) {
            if (!Hm.highlightWordAroundCursor) return dm.b.none;
            let mm = Um.wordAt(Pm.head);
            if (!mm) return dm.b.none;
            Lm = Um.charCategorizer(Pm.head), Dm = Um.sliceDoc(mm.from, mm.to)
          } else {
            let mm = Pm.to - Pm.from;
            if (mm < Hm.minSelectionLength || mm > 200) return dm.b.none;
            if (Hm.wholeWords) {
              if (Dm = Um.sliceDoc(Pm.from, Pm.to), Lm = Um.charCategorizer(Pm.head), !pm(Lm, Um, Pm.from, Pm.to) || ! function(mm, Hm, Um, dm) {
                  return mm(Hm.sliceDoc(Um, Um + 1)) == xm.i.Word && mm(Hm.sliceDoc(dm - 1, dm)) == xm.i.Word
                }(Lm, Um, Pm.from, Pm.to)) return dm.b.none
            } else if (Dm = Um.sliceDoc(Pm.from, Pm.to), !Dm) return dm.b.none
          }
          let Fm = [];
          for (let xm of mm.mUm) {
            let mm = new Bm(Um.doc, Dm, xm.from, xm.to);
            for (; !mm.next().done;) {
              let {
                from: xm,
                to: Am
              } = mm.value;
              if ((!Lm || pm(Lm, Um, xm, Am)) && (Pm.empty && xm <= Pm.from && Am >= Pm.to ? Fm.push(sm.range(xm, Am)) : (xm >= Pm.to || Am <= Pm.from) && Fm.push(Nm.range(xm, Am)), Fm.length > Hm.maxMatches)) return dm.b.none
            }
          }
          return dm.b.set(Fm)
        }
      }, {
        KH: mm => mm.KH
      }),
      Km = dm.e.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Qm = xm.o.define({
      combine: mm => (0, xm.V)(mm, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: mm => new HH(mm),
        scrollToMatch: mm => dm.e.scrollIntoView(mm)
      })
    });
    class qm {
      constructor(mm) {
        this.search = mm.search, this.caseSensitive = !!mm.caseSensitive, this.literal = !!mm.literal, this.regexp = !!mm.regexp, this.replace = mm.replace || "", this.valid = !!this.search && (!this.regexp || function(mm) {
          try {
            return new RegExp(mm, Lm), !0
          } catch (Hm) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!mm.wholeWord, this.test = mm.test
      }
      unquote(mm) {
        return this.literal ? mm : mm.replace(/\\([nrt\\])/g, ((mm, Hm) => "n" == Hm ? "\n" : "r" == Hm ? "\r" : "t" == Hm ? "\t" : "\\"))
      }
      eq(mm) {
        return this.search == mm.search && this.replace == mm.replace && this.caseSensitive == mm.caseSensitive && this.regexp == mm.regexp && this.wholeWord == mm.wholeWord && this.test == mm.test
      }
      create() {
        return this.regexp ? new nm(this) : new tm(this)
      }
      getCursor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Um = arguments.length > 2 ? arguments[2] : void 0,
          dm = mm.doc ? mm : xm.m.create({
            doc: mm
          });
        return null == Um && (Um = dm.doc.length), this.regexp ? jm(this, dm, Hm, Um) : Xm(this, dm, Hm, Um)
      }
    }
    class cm {
      constructor(mm) {
        this.spec = mm
      }
    }

    function Xm(mm, Hm, Um, dm) {
      let Am;
      var Dm, Pm;
      return mm.wholeWord && (Dm = Hm.doc, Pm = Hm.charCategorizer(Hm.selection.main.head), Am = (mm, Hm, Um, dm) => ((dm > mm || dm + Um.length < Hm) && (dm = Math.max(0, mm - 2), Um = Dm.sliceString(dm, Math.min(Dm.length, Hm + 2))), (Pm(Zm(Um, mm - dm)) != xm.i.Word || Pm(Cm(Um, mm - dm)) != xm.i.Word) && (Pm(Cm(Um, Hm - dm)) != xm.i.Word || Pm(Zm(Um, Hm - dm)) != xm.i.Word))), mm.test && (Am = function(mm, Hm, Um) {
        return (dm, xm, Am, Dm) => {
          if (Um && !Um(dm, xm, Am, Dm)) return !1;
          let Bm = dm >= Dm && xm <= Dm + Am.length ? Am.slice(dm - Dm, xm - Dm) : Hm.doc.sliceString(dm, xm);
          return mm(Bm, Hm, dm, xm)
        }
      }(mm.test, Hm, Am)), new Bm(Hm.doc, mm.unquoted, Um, dm, mm.caseSensitive ? void 0 : mm => mm.toLowerCase(), Am)
    }
    class tm extends cm {
      constructor(mm) {
        super(mm)
      }
      nextMatch(mm, Hm, Um) {
        let dm = Xm(this.spec, mm, Um, mm.doc.length).nextOverlapping();
        if (dm.done) {
          let Um = Math.min(mm.doc.length, Hm + this.spec.unquoted.length);
          dm = Xm(this.spec, mm, 0, Um).nextOverlapping()
        }
        return dm.done || dm.value.from == Hm && dm.value.to == Um ? null : dm.value
      }
      prevMatchInRange(mm, Hm, Um) {
        for (let dm = Um;;) {
          let Um = Math.max(Hm, dm - 1e4 - this.spec.unquoted.length),
            xm = Xm(this.spec, mm, Um, dm),
            Am = null;
          for (; !xm.nextOverlapping().done;) Am = xm.value;
          if (Am) return Am;
          if (Um == Hm) return null;
          dm -= 1e4
        }
      }
      prevMatch(mm, Hm, Um) {
        let dm = this.prevMatchInRange(mm, 0, Hm);
        return dm || (dm = this.prevMatchInRange(mm, Math.max(0, Um - this.spec.unquoted.length), mm.doc.length)), !dm || dm.from == Hm && dm.to == Um ? null : dm
      }
      getReplacement(mm) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(mm, Hm) {
        let Um = Xm(this.spec, mm, 0, mm.doc.length),
          dm = [];
        for (; !Um.next().done;) {
          if (dm.length >= Hm) return null;
          dm.push(Um.value)
        }
        return dm
      }
      highlight(mm, Hm, Um, dm) {
        let xm = Xm(this.spec, mm, Math.max(0, Hm - this.spec.unquoted.length), Math.min(Um + this.spec.unquoted.length, mm.doc.length));
        for (; !xm.next().done;) dm(xm.value.from, xm.value.to)
      }
    }

    function jm(mm, Hm, Um, dm) {
      let Am;
      var Dm;
      return mm.wholeWord && (Dm = Hm.charCategorizer(Hm.selection.main.head), Am = (mm, Hm, Um) => !Um[0].length || (Dm(Zm(Um.input, Um.index)) != xm.i.Word || Dm(Cm(Um.input, Um.index)) != xm.i.Word) && (Dm(Cm(Um.input, Um.index + Um[0].length)) != xm.i.Word || Dm(Zm(Um.input, Um.index + Um[0].length)) != xm.i.Word)), mm.test && (Am = function(mm, Hm, Um) {
        return (dm, xm, Am) => (!Um || Um(dm, xm, Am)) && mm(Am[0], Hm, dm, xm)
      }(mm.test, Hm, Am)), new Fm(Hm.doc, mm.search, {
        ignoreCase: !mm.caseSensitive,
        test: Am
      }, Um, dm)
    }

    function Zm(mm, Hm) {
      return mm.slice((0, xm._)(mm, Hm, !1), Hm)
    }

    function Cm(mm, Hm) {
      return mm.slice(Hm, (0, xm._)(mm, Hm))
    }
    class nm extends cm {
      nextMatch(mm, Hm, Um) {
        let dm = jm(this.spec, mm, Um, mm.doc.length).next();
        return dm.done && (dm = jm(this.spec, mm, 0, Hm).next()), dm.done ? null : dm.value
      }
      prevMatchInRange(mm, Hm, Um) {
        for (let dm = 1;; dm++) {
          let xm = Math.max(Hm, Um - 1e4 * dm),
            Am = jm(this.spec, mm, xm, Um),
            Dm = null;
          for (; !Am.next().done;) Dm = Am.value;
          if (Dm && (xm == Hm || Dm.from > xm + 10)) return Dm;
          if (xm == Hm) return null
        }
      }
      prevMatch(mm, Hm, Um) {
        return this.prevMatchInRange(mm, 0, Hm) || this.prevMatchInRange(mm, Um, mm.doc.length)
      }
      getReplacement(mm) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((Hm, Um) => {
          if ("&" == Um) return mm.match[0];
          if ("$" == Um) return "$";
          for (let dm = Um.length; dm > 0; dm--) {
            let Hm = +Um.slice(0, dm);
            if (Hm > 0 && Hm < mm.match.length) return mm.match[Hm] + Um.slice(dm)
          }
          return Hm
        }))
      }
      matchAll(mm, Hm) {
        let Um = jm(this.spec, mm, 0, mm.doc.length),
          dm = [];
        for (; !Um.next().done;) {
          if (dm.length >= Hm) return null;
          dm.push(Um.value)
        }
        return dm
      }
      highlight(mm, Hm, Um, dm) {
        let xm = jm(this.spec, mm, Math.max(0, Hm - 250), Math.min(Um + 250, mm.doc.length));
        for (; !xm.next().done;) dm(xm.value.from, xm.value.to)
      }
    }
    const om = xm.E.define(),
      zm = xm.E.define(),
      Jm = xm.H.define({
        create: mm => new um(fm(mm).create(), null),
        update(mm, Hm) {
          for (let Um of Hm.effects) Um.is(om) ? mm = new um(Um.value.create(), mm.panel) : Um.is(zm) && (mm = new um(mm.query, Um.value ? Om : null));
          return mm
        },
        provide: mm => dm.gb.from(mm, (mm => mm.panel))
      });
    class um {
      constructor(mm, Hm) {
        this.query = mm, this.panel = Hm
      }
    }
    const Tm = dm.b.mark({
        class: "cm-searchMatch"
      }),
      em = dm.b.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Sm = dm.l.fromClass(class {
        constructor(mm) {
          this.view = mm, this.KH = this.highlight(mm.state.field(Jm))
        }
        update(mm) {
          let Hm = mm.state.field(Jm);
          (Hm != mm.startState.field(Jm) || mm.docChanged || mm.selectionSet || mm.viewportChanged) && (this.KH = this.highlight(Hm))
        }
        highlight(mm) {
          let {
            query: Hm,
            panel: Um
          } = mm;
          if (!Um || !Hm.spec.valid) return dm.b.none;
          let {
            view: Am
          } = this, Dm = new xm.x;
          for (let dm = 0, xm = Am.mUm, Bm = xm.length; dm < Bm; dm++) {
            let {
              from: mm,
              to: Um
            } = xm[dm];
            for (; dm < Bm - 1 && Um > xm[dm + 1].from - 500;) Um = xm[++dm].to;
            Hm.highlight(Am.state, mm, Um, ((mm, Hm) => {
              let Um = Am.state.selection.ub.some((Um => Um.from == mm && Um.to == Hm));
              Dm.add(mm, Hm, Um ? em : Tm)
            }))
          }
          return Dm.finish()
        }
      }, {
        KH: mm => mm.KH
      });

    function rm(mm) {
      return Hm => {
        let Um = Hm.state.field(Jm, !1);
        return Um && Um.query.spec.valid ? mm(Hm, Um) : Ym(Hm)
      }
    }
    const gm = rm(((mm, Hm) => {
        let {
          query: Um
        } = Hm, {
          to: dm
        } = mm.state.selection.main, Am = Um.nextMatch(mm.state, dm, dm);
        if (!Am) return !1;
        let Dm = xm.j.single(Am.from, Am.to),
          Bm = mm.state.facet(Qm);
        return mm.dispatch({
          selection: Dm,
          effects: [AH(mm, Am), Bm.scrollToMatch(Dm.main, mm)],
          userEvent: "select.search"
        }), wm(mm), !0
      })),
      ym = rm(((mm, Hm) => {
        let {
          query: Um
        } = Hm, {
          state: dm
        } = mm, {
          from: Am
        } = dm.selection.main, Dm = Um.prevMatch(dm, Am, Am);
        if (!Dm) return !1;
        let Bm = xm.j.single(Dm.from, Dm.to),
          Pm = mm.state.facet(Qm);
        return mm.dispatch({
          selection: Bm,
          effects: [AH(mm, Dm), Pm.scrollToMatch(Bm.main, mm)],
          userEvent: "select.search"
        }), wm(mm), !0
      })),
      Em = rm(((mm, Hm) => {
        let {
          query: Um
        } = Hm, dm = Um.matchAll(mm.state, 1e3);
        return !(!dm || !dm.length) && (mm.dispatch({
          selection: xm.j.create(dm.map((mm => xm.j.range(mm.from, mm.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Vm = rm(((mm, Hm) => {
        let {
          query: Um
        } = Hm, {
          state: Am
        } = mm, {
          from: Dm,
          to: Bm
        } = Am.selection.main;
        if (Am.readOnly) return !1;
        let Pm = Um.nextMatch(Am, Dm, Dm);
        if (!Pm) return !1;
        let Lm, Fm, hm = Pm,
          bm = [],
          am = [];
        hm.from == Dm && hm.to == Bm && (Fm = Am.toText(Um.getReplacement(hm)), bm.push({
          from: hm.from,
          to: hm.to,
          insert: Fm
        }), hm = Um.nextMatch(Am, hm.from, hm.to), am.push(dm.e.announce.of(Am.phrase("replaced match on line $", Am.doc.lineAt(Dm).number) + ".")));
        let km = mm.state.changes(bm);
        return hm && (Lm = xm.j.single(hm.from, hm.to).map(km), am.push(AH(mm, hm)), am.push(Am.facet(Qm).scrollToMatch(Lm.main, mm))), mm.dispatch({
          changes: km,
          selection: Lm,
          effects: am,
          userEvent: "input.replace"
        }), !0
      })),
      Wm = rm(((mm, Hm) => {
        let {
          query: Um
        } = Hm;
        if (mm.state.readOnly) return !1;
        let xm = Um.matchAll(mm.state, 1e9).map((mm => {
          let {
            from: Hm,
            to: dm
          } = mm;
          return {
            from: Hm,
            to: dm,
            insert: Um.getReplacement(mm)
          }
        }));
        if (!xm.length) return !1;
        let Am = mm.state.phrase("replaced $ matches", xm.length) + ".";
        return mm.dispatch({
          changes: xm,
          effects: dm.e.announce.of(Am),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Om(mm) {
      return mm.state.facet(Qm).createPanel(mm)
    }

    function fm(mm, Hm) {
      var Um, dm, xm, Am, Dm;
      let Bm = mm.selection.main,
        Pm = Bm.empty || Bm.to > Bm.from + 100 ? "" : mm.sliceDoc(Bm.from, Bm.to);
      if (Hm && !Pm) return Hm;
      let Lm = mm.facet(Qm);
      return new qm({
        search: (null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.literal) && void 0 !== Um ? Um : Lm.literal) ? Pm : Pm.replace(/\n/g, "\\n"),
        caseSensitive: null !== (dm = null === Hm || void 0 === Hm ? void 0 : Hm.caseSensitive) && void 0 !== dm ? dm : Lm.caseSensitive,
        literal: null !== (xm = null === Hm || void 0 === Hm ? void 0 : Hm.literal) && void 0 !== xm ? xm : Lm.literal,
        regexp: null !== (Am = null === Hm || void 0 === Hm ? void 0 : Hm.regexp) && void 0 !== Am ? Am : Lm.regexp,
        wholeWord: null !== (Dm = null === Hm || void 0 === Hm ? void 0 : Hm.wholeWord) && void 0 !== Dm ? Dm : Lm.wholeWord
      })
    }

    function Gm(mm) {
      let Hm = (0, dm.B)(mm, Om);
      return Hm && Hm.dom.querySelector("[main-field]")
    }

    function wm(mm) {
      let Hm = Gm(mm);
      Hm && Hm == mm.root.activeElement && Hm.select()
    }
    const Ym = mm => {
        let Hm = mm.state.field(Jm, !1);
        if (Hm && Hm.panel) {
          let Um = Gm(mm);
          if (Um && Um != mm.root.activeElement) {
            let dm = fm(mm.state, Hm.query.spec);
            dm.valid && mm.dispatch({
              effects: om.of(dm)
            }), Um.focus(), Um.select()
          }
        } else mm.dispatch({
          effects: [zm.of(!0), Hm ? om.of(fm(mm.state, Hm.query.spec)) : xm.E.appendConfig.of(BH)]
        });
        return !0
      },
      im = mm => {
        let Hm = mm.state.field(Jm, !1);
        if (!Hm || !Hm.panel) return !1;
        let Um = (0, dm.B)(mm, Om);
        return Um && Um.dom.contains(mm.root.activeElement) && mm.focus(), mm.dispatch({
          effects: zm.of(!1)
        }), !0
      },
      mH = [{
        key: "Mod-f",
        run: Ym,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: gm,
        shift: ym,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: gm,
        shift: ym,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: im,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm, dm = Hm.selection;
          if (dm.ub.length > 1 || dm.main.empty) return !1;
          let {
            from: Am,
            to: Dm
          } = dm.main, Pm = [], Lm = 0;
          for (let Fm = new Bm(Hm.doc, Hm.sliceDoc(Am, Dm)); !Fm.next().done;) {
            if (Pm.length > 1e3) return !1;
            Fm.value.from == Am && (Lm = Pm.length), Pm.push(xm.j.range(Fm.value.from, Fm.value.to))
          }
          return Um(Hm.update({
            selection: xm.j.create(Pm, Lm),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: mm => {
          let {
            state: Hm
          } = mm, Um = String(Hm.doc.lineAt(mm.state.selection.main.head).number), {
            close: Am,
            result: Dm
          } = (0, dm.cb)(mm, {
            label: Hm.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Um
            },
            focus: !0,
            submitLabel: Hm.phrase("go")
          });
          return Dm.then((Um => {
            let Dm = Um && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Um.elements.line.value);
            if (!Dm) return void mm.dispatch({
              effects: Am
            });
            let Bm = Hm.doc.lineAt(Hm.selection.main.head),
              [, Pm, Lm, Fm, hm] = Dm,
              bm = Fm ? +Fm.slice(1) : 0,
              am = Lm ? +Lm : Bm.number;
            if (Lm && hm) {
              let mm = am / 100;
              Pm && (mm = mm * ("-" == Pm ? -1 : 1) + Bm.number / Hm.doc.lines), am = Math.round(Hm.doc.lines * mm)
            } else Lm && Pm && (am = am * ("-" == Pm ? -1 : 1) + Bm.number);
            let km = Hm.doc.line(Math.max(1, Math.min(Hm.doc.lines, am))),
              Rm = xm.j.cursor(km.from + Math.max(0, Math.min(bm, km.length)));
            mm.dispatch({
              effects: [Am, dm.e.scrollIntoView(Rm.from, {
                y: "center"
              })],
              selection: Rm
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm, {
            ub: Am
          } = Hm.selection;
          if (Am.some((mm => mm.from === mm.to))) return (mm => {
            let {
              state: Hm,
              dispatch: Um
            } = mm, {
              selection: dm
            } = Hm, Am = xm.j.create(dm.ub.map((mm => Hm.wordAt(mm.head) || xm.j.cursor(mm.head))), dm.mainIndex);
            return !Am.eq(dm) && (Um(Hm.update({
              selection: Am
            })), !0)
          })({
            state: Hm,
            dispatch: Um
          });
          let Dm = Hm.sliceDoc(Am[0].from, Am[0].to);
          if (Hm.selection.ub.some((mm => Hm.sliceDoc(mm.from, mm.to) != Dm))) return !1;
          let Pm = function(mm, Hm) {
            let {
              main: Um,
              ub: dm
            } = mm.selection, xm = mm.wordAt(Um.head), Am = xm && xm.from == Um.from && xm.to == Um.to;
            for (let Dm = !1, Pm = new Bm(mm.doc, Hm, dm[dm.length - 1].to);;) {
              if (Pm.next(), !Pm.done) {
                if (Dm && dm.some((mm => mm.from == Pm.value.from))) continue;
                if (Am) {
                  let Hm = mm.wordAt(Pm.value.from);
                  if (!Hm || Hm.from != Pm.value.from || Hm.to != Pm.value.to) continue
                }
                return Pm.value
              }
              if (Dm) return null;
              Pm = new Bm(mm.doc, Hm, 0, Math.max(0, dm[dm.length - 1].from - 1)), Dm = !0
            }
          }(Hm, Dm);
          return !!Pm && (Um(Hm.update({
            selection: Hm.selection.addRange(xm.j.range(Pm.from, Pm.to), !1),
            effects: dm.e.scrollIntoView(Pm.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class HH {
      constructor(mm) {
        this.view = mm;
        let Hm = this.query = mm.state.field(Jm).query.spec;

        function Um(mm, Hm, Um) {
          return (0, Am.e)("button", {
            class: "cm-button",
            name: mm,
            onclick: Hm,
            type: "button"
          }, Um)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Am.e)("input", {
          value: Hm.search,
          placeholder: UH(mm, "Find"),
          "aria-label": UH(mm, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Am.e)("input", {
          value: Hm.replace,
          placeholder: UH(mm, "Replace"),
          "aria-label": UH(mm, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Am.e)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: Hm.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Am.e)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: Hm.regexp,
          onchange: this.commit
        }), this.wordField = (0, Am.e)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: Hm.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Am.e)("div", {
          onkeydown: mm => this.keydown(mm),
          class: "cm-search"
        }, [this.searchField, Um("next", (() => gm(mm)), [UH(mm, "next")]), Um("prev", (() => ym(mm)), [UH(mm, "previous")]), Um("select", (() => Em(mm)), [UH(mm, "all")]), (0, Am.e)("label", null, [this.caseField, UH(mm, "match case")]), (0, Am.e)("label", null, [this.reField, UH(mm, "regexp")]), (0, Am.e)("label", null, [this.wordField, UH(mm, "by word")]), ...mm.state.readOnly ? [] : [(0, Am.e)("br"), this.replaceField, Um("replace", (() => Vm(mm)), [UH(mm, "replace")]), Um("replaceAll", (() => Wm(mm)), [UH(mm, "replace all")])], (0, Am.e)("button", {
          name: "close",
          onclick: () => im(mm),
          "aria-label": UH(mm, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let mm = new qm({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        mm.eq(this.query) || (this.query = mm, this.view.dispatch({
          effects: om.of(mm)
        }))
      }
      keydown(mm) {
        (0, dm.bb)(this.view, mm, "search-panel") ? mm.preventDefault(): 13 == mm.keyCode && mm.target == this.searchField ? (mm.preventDefault(), (mm.shiftKey ? ym : gm)(this.view)) : 13 == mm.keyCode && mm.target == this.replaceField && (mm.preventDefault(), Vm(this.view))
      }
      update(mm) {
        for (let Hm of mm.transactions)
          for (let mm of Hm.effects) mm.is(om) && !mm.value.eq(this.query) && this.setQuery(mm.value)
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
        return this.view.state.facet(Qm).top
      }
    }

    function UH(mm, Hm) {
      return mm.state.phrase(Hm)
    }
    const dH = 30,
      xH = /[\s\.,:;?!]/;

    function AH(mm, Hm) {
      let {
        from: Um,
        to: xm
      } = Hm, Am = mm.state.doc.lineAt(Um), Dm = mm.state.doc.lineAt(xm).to, Bm = Math.max(Am.from, Um - dH), Pm = Math.min(Dm, xm + dH), Lm = mm.state.sliceDoc(Bm, Pm);
      if (Bm != Am.from)
        for (let dm = 0; dm < dH; dm++)
          if (!xH.test(Lm[dm + 1]) && xH.test(Lm[dm])) {
            Lm = Lm.slice(dm);
            break
          } if (Pm != Dm)
        for (let dm = Lm.length - 1; dm > Lm.length - dH; dm--)
          if (!xH.test(Lm[dm - 1]) && xH.test(Lm[dm])) {
            Lm = Lm.slice(0, dm);
            break
          } return dm.e.announce.of(`${mm.state.phrase("current match")}. ${Lm} ${mm.state.phrase("on line")} ${Am.number}.`)
    }
    const DH = dm.e.baseTheme({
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
      BH = [Jm, xm.t.low(Sm), DH]
  },
  55381: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => nm,
      d: () => FH,
      e: () => tx,
      i: () => PD,
      l: () => wH,
      p: () => Zm,
      s: () => CA,
      t: () => ix,
      x: () => PA,
      B: () => iA,
      C: () => GA,
      E: () => aD,
      M: () => pA,
      I: () => nD,
      N: () => lA,
      P: () => fA,
      Q: () => ux,
      S: () => tD,
      W: () => WH,
      Y: () => qA,
      $: () => tA,
      bb: () => Sx,
      cb: () => xD,
      gb: () => dD,
      ib: () => gA
    });
    for (var dm = Um(55379), xm = Um(55383), Am = {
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
      }, Dm = {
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
      }, Bm = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Pm = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Lm = 0; Lm < 10; Lm++) Am[48 + Lm] = Am[96 + Lm] = String(Lm);
    for (Lm = 1; Lm <= 24; Lm++) Am[Lm + 111] = "F" + Lm;
    for (Lm = 65; Lm <= 90; Lm++) Am[Lm] = String.fromCharCode(Lm + 32), Dm[Lm] = String.fromCharCode(Lm);
    for (var Fm in Am) Dm.hasOwnProperty(Fm) || (Dm[Fm] = Am[Fm]);
    var hm = Um(55386);
    let bm = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      am = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const km = /Edge\/(\d+)/.exec(bm.userAgent),
      Rm = /MSIE \d/.test(bm.userAgent),
      lm = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(bm.userAgent),
      Im = !!(Rm || lm || km),
      Nm = !Im && /gecko\/(\d+)/i.test(bm.userAgent),
      sm = !Im && /Chrome\/(\d+)/.exec(bm.userAgent),
      pm = "webkitFontSmoothing" in am.documentElement.style,
      Mm = !Im && /Apple Computer/.test(bm.vendor),
      Km = Mm && (/Mobile\/\w+/.test(bm.userAgent) || bm.maxTouchPoints > 2);
    var Qm = {
      mac: Km || /Mac/.test(bm.platform),
      windows: /Win/.test(bm.platform),
      linux: /Linux|X11/.test(bm.platform),
      ie: Im,
      ie_version: Rm ? am.documentMode || 6 : lm ? +lm[1] : km ? +km[1] : 0,
      gecko: Nm,
      gecko_version: Nm ? +(/Firefox\/(\d+)/.exec(bm.userAgent) || [0, 0])[1] : 0,
      chrome: !!sm,
      chrome_version: sm ? +sm[1] : 0,
      ios: Km,
      android: /Android\b/.test(bm.userAgent),
      webkit: pm,
      webkit_version: pm ? +(/\bAppleWebKit\/(\d+)/.exec(bm.userAgent) || [0, 0])[1] : 0,
      safari: Mm,
      safari_version: Mm ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(bm.userAgent) || [0, 0])[1] : 0,
      tabSize: null != am.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function qm(mm, Hm) {
      for (let Um in mm) "class" == Um && Hm.class ? Hm.class += " " + mm.class : "style" == Um && Hm.style ? Hm.style += ";" + mm.style : Hm[Um] = mm[Um];
      return Hm
    }
    const cm = Object.create(null);

    function Xm(mm, Hm, Um) {
      if (mm == Hm) return !0;
      mm || (mm = cm), Hm || (Hm = cm);
      let dm = Object.keys(mm),
        xm = Object.keys(Hm);
      if (dm.length - (Um && dm.indexOf(Um) > -1 ? 1 : 0) != xm.length - (Um && xm.indexOf(Um) > -1 ? 1 : 0)) return !1;
      for (let Am of dm)
        if (Am != Um && (-1 == xm.indexOf(Am) || mm[Am] !== Hm[Am])) return !1;
      return !0
    }

    function tm(mm, Hm, Um) {
      let dm = !1;
      if (Hm)
        for (let xm in Hm) Um && xm in Um || (dm = !0, "style" == xm ? mm.style.cssText = "" : mm.removeAttribute(xm));
      if (Um)
        for (let xm in Um) Hm && Hm[xm] == Um[xm] || (dm = !0, "style" == xm ? mm.style.cssText = Um[xm] : mm.setAttribute(xm, Um[xm]));
      return dm
    }

    function jm(mm) {
      let Hm = Object.create(null);
      for (let Um = 0; Um < mm.attributes.length; Um++) {
        let dm = mm.attributes[Um];
        Hm[dm.name] = dm.value
      }
      return Hm
    }
    class Zm {
      eq(mm) {
        return !1
      }
      updateDOM(mm, Hm, Um) {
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
      coordsAt(mm, Hm, Um) {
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
    var Cm = function(mm) {
      return mm[mm.Text = 0] = "Text", mm[mm.WidgetBefore = 1] = "WidgetBefore", mm[mm.WidgetAfter = 2] = "WidgetAfter", mm[mm.WidgetRange = 3] = "WidgetRange", mm
    }(Cm || (Cm = {}));
    class nm extends dm.C {
      constructor(mm, Hm, Um, dm) {
        super(), this.startSide = mm, this.endSide = Hm, this.widget = Um, this.spec = dm
      }
      get heightRelevant() {
        return !1
      }
      static mark(mm) {
        return new om(mm)
      }
      static widget(mm) {
        let Hm = Math.max(-1e4, Math.min(1e4, mm.side || 0)),
          Um = !!mm.block;
        return Hm += Um && !mm.inlineOrder ? Hm > 0 ? 3e8 : -4e8 : Hm > 0 ? 1e8 : -1e8, new Jm(mm, Hm, Hm, Um, mm.widget || null, !1)
      }
      static replace(mm) {
        let Hm, Um, dm = !!mm.block;
        if (mm.isBlockGap) Hm = -5e8, Um = 4e8;
        else {
          let {
            start: xm,
            end: Am
          } = um(mm, dm);
          Hm = (xm ? dm ? -3e8 : -1 : 5e8) - 1, Um = 1 + (Am ? dm ? 2e8 : 1 : -6e8)
        }
        return new Jm(mm, Hm, Um, dm, mm.widget || null, !0)
      }
      static line(mm) {
        return new zm(mm)
      }
      static set(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return dm.A.of(mm, Hm)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    nm.none = dm.A.empty;
    class om extends nm {
      constructor(mm) {
        let {
          start: Hm,
          end: Um
        } = um(mm);
        super(Hm ? -1 : 5e8, Um ? 1 : -6e8, null, mm), this.tagName = mm.tagName || "span", this.attrs = mm.class && mm.attributes ? qm(mm.attributes, {
          class: mm.class
        }) : mm.class ? {
          class: mm.class
        } : mm.attributes || cm
      }
      eq(mm) {
        return this == mm || mm instanceof om && this.tagName == mm.tagName && Xm(this.attrs, mm.attrs)
      }
      range(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        if (mm >= Hm) throw new RangeError("Mark decorations may not be empty");
        return super.range(mm, Hm)
      }
    }
    om.prototype.point = !1;
    class zm extends nm {
      constructor(mm) {
        super(-2e8, -2e8, null, mm)
      }
      eq(mm) {
        return mm instanceof zm && this.spec.class == mm.spec.class && Xm(this.spec.attributes, mm.spec.attributes)
      }
      range(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        if (Hm != mm) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(mm, Hm)
      }
    }
    zm.prototype.mapMode = dm.p.TrackBefore, zm.prototype.point = !0;
    class Jm extends nm {
      constructor(mm, Hm, Um, xm, Am, Dm) {
        super(Hm, Um, Am, mm), this.block = xm, this.isReplace = Dm, this.mapMode = xm ? Hm <= 0 ? dm.p.TrackBefore : dm.p.TrackAfter : dm.p.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Cm.WidgetRange : this.startSide <= 0 ? Cm.WidgetBefore : Cm.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(mm) {
        return mm instanceof Jm && (Hm = this.widget, Um = mm.widget, Hm == Um || !!(Hm && Um && Hm.compare(Um))) && this.block == mm.block && this.startSide == mm.startSide && this.endSide == mm.endSide;
        var Hm, Um
      }
      range(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
        if (this.isReplace && (mm > Hm || mm == Hm && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && Hm != mm) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(mm, Hm)
      }
    }

    function um(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Um,
          inclusiveEnd: dm
        } = mm;
      return null == Um && (Um = mm.inclusive), null == dm && (dm = mm.inclusive), {
        start: null !== Um && void 0 !== Um ? Um : Hm,
        end: null !== dm && void 0 !== dm ? dm : Hm
      }
    }

    function Tm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        xm = Um.length - 1;
      xm >= 0 && Um[xm] + dm >= mm ? Um[xm] = Math.max(Um[xm], Hm) : Um.push(mm, Hm)
    }
    Jm.prototype.point = !0;
    class em extends dm.C {
      constructor(mm, Hm) {
        super(), this.tagName = mm, this.attributes = Hm
      }
      eq(mm) {
        return mm == this || mm instanceof em && this.tagName == mm.tagName && Xm(this.attributes, mm.attributes)
      }
      static create(mm) {
        return new em(mm.tagName, mm.attributes || cm)
      }
      static set(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return dm.A.of(mm, Hm)
      }
    }

    function Sm(mm) {
      let Hm;
      return Hm = 11 == mm.nodeType ? mm.getSelection ? mm : mm.ownerDocument : mm, Hm.getSelection()
    }

    function rm(mm, Hm) {
      return !!Hm && (mm == Hm || mm.contains(1 != Hm.nodeType ? Hm.parentNode : Hm))
    }

    function gm(mm, Hm) {
      if (!Hm.anchorNode) return !1;
      try {
        return rm(mm, Hm.anchorNode)
      } catch (Um) {
        return !1
      }
    }

    function ym(mm) {
      return 3 == mm.nodeType ? xH(mm, 0, mm.nodeValue.length).getClientRects() : 1 == mm.nodeType ? mm.getClientRects() : []
    }

    function Em(mm, Hm, Um, dm) {
      return !!Um && (Om(mm, Hm, Um, dm, -1) || Om(mm, Hm, Um, dm, 1))
    }

    function Vm(mm) {
      for (var Hm = 0;; Hm++)
        if (!(mm = mm.previousSibling)) return Hm
    }

    function Wm(mm) {
      return 1 == mm.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(mm.nodeName)
    }

    function Om(mm, Hm, Um, dm, xm) {
      for (;;) {
        if (mm == Um && Hm == dm) return !0;
        if (Hm == (xm < 0 ? 0 : fm(mm))) {
          if ("DIV" == mm.nodeName) return !1;
          let Um = mm.parentNode;
          if (!Um || 1 != Um.nodeType) return !1;
          Hm = Vm(mm) + (xm < 0 ? 0 : 1), mm = Um
        } else {
          if (1 != mm.nodeType) return !1;
          if (1 == (mm = mm.childNodes[Hm + (xm < 0 ? -1 : 0)]).nodeType && "false" == mm.contentEditable) return !1;
          Hm = xm < 0 ? fm(mm) : 0
        }
      }
    }

    function fm(mm) {
      return 3 == mm.nodeType ? mm.nodeValue.length : mm.childNodes.length
    }

    function Gm(mm, Hm) {
      let Um = Hm ? mm.left : mm.right;
      return {
        left: Um,
        right: Um,
        top: mm.top,
        bottom: mm.bottom
      }
    }

    function wm(mm) {
      let Hm = mm.visualViewport;
      return Hm ? {
        left: 0,
        right: Hm.width,
        top: 0,
        bottom: Hm.height
      } : {
        left: 0,
        right: mm.innerWidth,
        top: 0,
        bottom: mm.innerHeight
      }
    }

    function Ym(mm, Hm) {
      let Um = Hm.width / mm.offsetWidth,
        dm = Hm.height / mm.offsetHeight;
      return (Um > .995 && Um < 1.005 || !isFinite(Um) || Math.abs(Hm.width - mm.offsetWidth) < 1) && (Um = 1), (dm > .995 && dm < 1.005 || !isFinite(dm) || Math.abs(Hm.height - mm.offsetHeight) < 1) && (dm = 1), {
        scaleX: Um,
        scaleY: dm
      }
    }

    function im(mm) {
      let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Um = mm.ownerDocument,
        dm = null,
        xm = null;
      for (let Am = mm.parentNode; Am && (Am != Um.body && (Hm && !dm || !xm));)
        if (1 == Am.nodeType) !xm && Am.scrollHeight > Am.clientHeight && (xm = Am), Hm && !dm && Am.scrollWidth > Am.clientWidth && (dm = Am), Am = Am.assignedSlot || Am.parentNode;
        else {
          if (11 != Am.nodeType) break;
          Am = Am.host
        } return {
        x: dm,
        y: xm
      }
    }
    em.prototype.startSide = em.prototype.endSide = -1;
    class mH {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(mm) {
        return this.anchorNode == mm.anchorNode && this.anchorOffset == mm.anchorOffset && this.focusNode == mm.focusNode && this.focusOffset == mm.focusOffset
      }
      setRange(mm) {
        let {
          anchorNode: Hm,
          focusNode: Um
        } = mm;
        this.set(Hm, Math.min(mm.anchorOffset, Hm ? fm(Hm) : 0), Um, Math.min(mm.focusOffset, Um ? fm(Um) : 0))
      }
      set(mm, Hm, Um, dm) {
        this.anchorNode = mm, this.anchorOffset = Hm, this.focusNode = Um, this.focusOffset = dm
      }
    }
    let HH, UH = null;

    function dH(mm) {
      if (mm.setActive) return mm.setActive();
      if (UH) return mm.focus(UH);
      let Hm = [];
      for (let Um = mm; Um && (Hm.push(Um, Um.scrollTop, Um.scrollLeft), Um != Um.ownerDocument); Um = Um.parentNode);
      if (mm.focus(null == UH ? {
          get preventScroll() {
            return UH = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !UH) {
        UH = !1;
        for (let mm = 0; mm < Hm.length;) {
          let Um = Hm[mm++],
            dm = Hm[mm++],
            xm = Hm[mm++];
          Um.scrollTop != dm && (Um.scrollTop = dm), Um.scrollLeft != xm && (Um.scrollLeft = xm)
        }
      }
    }

    function xH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm,
        dm = HH || (HH = document.createRange());
      return dm.setEnd(mm, Um), dm.setStart(mm, Hm), dm
    }

    function AH(mm, Hm, Um, dm) {
      let xm = {
        key: Hm,
        code: Hm,
        keyCode: Um,
        which: Um,
        cancelable: !0
      };
      dm && ({
        altKey: xm.altKey,
        ctrlKey: xm.ctrlKey,
        shiftKey: xm.shiftKey,
        metaKey: xm.metaKey
      } = dm);
      let Am = new KeyboardEvent("keydown", xm);
      Am.synthetic = !0, mm.dispatchEvent(Am);
      let Dm = new KeyboardEvent("keyup", xm);
      return Dm.synthetic = !0, mm.dispatchEvent(Dm), Am.defaultPrevented || Dm.defaultPrevented
    }

    function DH(mm) {
      return mm instanceof Window ? mm.pageYOffset > Math.max(0, mm.document.documentElement.scrollHeight - mm.innerHeight - 4) : mm.scrollTop > Math.max(1, mm.scrollHeight - mm.clientHeight - 4)
    }

    function BH(mm, Hm) {
      for (let Um = mm, dm = Hm;;) {
        if (3 == Um.nodeType && dm > 0) return {
          node: Um,
          offset: dm
        };
        if (1 == Um.nodeType && dm > 0) {
          if ("false" == Um.contentEditable) return null;
          Um = Um.childNodes[dm - 1], dm = fm(Um)
        } else {
          if (!Um.parentNode || Wm(Um)) return null;
          dm = Vm(Um), Um = Um.parentNode
        }
      }
    }

    function PH(mm, Hm) {
      for (let Um = mm, dm = Hm;;) {
        if (3 == Um.nodeType && dm < Um.nodeValue.length) return {
          node: Um,
          offset: dm
        };
        if (1 == Um.nodeType && dm < Um.childNodes.length) {
          if ("false" == Um.contentEditable) return null;
          Um = Um.childNodes[dm], dm = 0
        } else {
          if (!Um.parentNode || Wm(Um)) return null;
          dm = Vm(Um) + 1, Um = Um.parentNode
        }
      }
    }
    Qm.safari && Qm.safari_version >= 26 && (UH = !1);
    class LH {
      constructor(mm, Hm) {
        let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = mm, this.offset = Hm, this.precise = Um
      }
      static before(mm, Hm) {
        return new LH(mm.parentNode, Vm(mm), Hm)
      }
      static after(mm, Hm) {
        return new LH(mm.parentNode, Vm(mm) + 1, Hm)
      }
    }
    var FH = function(mm) {
      return mm[mm.LTR = 0] = "LTR", mm[mm.RTL = 1] = "RTL", mm
    }(FH || (FH = {}));
    const hH = FH.LTR,
      bH = FH.RTL;

    function aH(mm) {
      let Hm = [];
      for (let Um = 0; Um < mm.length; Um++) Hm.push(1 << +mm[Um]);
      return Hm
    }
    const kH = aH("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      RH = aH("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      lH = Object.create(null),
      IH = [];
    for (let oD of ["()", "[]", "{}"]) {
      let mm = oD.charCodeAt(0),
        Hm = oD.charCodeAt(1);
      lH[mm] = Hm, lH[Hm] = -mm
    }

    function NH(mm) {
      return mm <= 247 ? kH[mm] : 1424 <= mm && mm <= 1524 ? 2 : 1536 <= mm && mm <= 1785 ? RH[mm - 1536] : 1774 <= mm && mm <= 2220 ? 4 : 8192 <= mm && mm <= 8204 ? 256 : 64336 <= mm && mm <= 65023 ? 4 : 1
    }
    const sH = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class pH {
      get dir() {
        return this.level % 2 ? bH : hH
      }
      constructor(mm, Hm, Um) {
        this.from = mm, this.to = Hm, this.level = Um
      }
      side(mm, Hm) {
        return this.dir == Hm == mm ? this.to : this.from
      }
      forward(mm, Hm) {
        return mm == (this.dir == Hm)
      }
      static find(mm, Hm, Um, dm) {
        let xm = -1;
        for (let Am = 0; Am < mm.length; Am++) {
          let Dm = mm[Am];
          if (Dm.from <= Hm && Dm.to >= Hm) {
            if (Dm.level == Um) return Am;
            (xm < 0 || (0 != dm ? dm < 0 ? Dm.from < Hm : Dm.to > Hm : mm[xm].level > Dm.level)) && (xm = Am)
          }
        }
        if (xm < 0) throw new RangeError("Index out of range");
        return xm
      }
    }

    function MH(mm, Hm) {
      if (mm.length != Hm.length) return !1;
      for (let Um = 0; Um < mm.length; Um++) {
        let dm = mm[Um],
          xm = Hm[Um];
        if (dm.from != xm.from || dm.to != xm.to || dm.direction != xm.direction || !MH(dm.inner, xm.inner)) return !1
      }
      return !0
    }
    const KH = [];

    function QH(mm, Hm, Um, dm, xm, Am, Dm) {
      let Bm = dm % 2 ? 2 : 1;
      if (dm % 2 == xm % 2)
        for (let Pm = Hm, Lm = 0; Pm < Um;) {
          let Hm = !0,
            Fm = !1;
          if (Lm == Am.length || Pm < Am[Lm].from) {
            let mm = KH[Pm];
            mm != Bm && (Hm = !1, Fm = 16 == mm)
          }
          let hm = Hm || 1 != Bm ? null : [],
            bm = Hm ? dm : dm + 1,
            am = Pm;
          mm: for (;;)
            if (Lm < Am.length && am == Am[Lm].from) {
              if (Fm) break mm;
              let km = Am[Lm];
              if (!Hm)
                for (let mm = km.to, Hm = Lm + 1;;) {
                  if (mm == Um) break mm;
                  if (!(Hm < Am.length && Am[Hm].from == mm)) {
                    if (KH[mm] == Bm) break mm;
                    break
                  }
                  mm = Am[Hm++].to
                }
              if (Lm++, hm) hm.push(km);
              else {
                km.from > Pm && Dm.push(new pH(Pm, km.from, bm)), qH(mm, km.direction == hH != !(bm % 2) ? dm + 1 : dm, xm, km.inner, km.from, km.to, Dm), Pm = km.to
              }
              am = km.to
            } else {
              if (am == Um || (Hm ? KH[am] != Bm : KH[am] == Bm)) break;
              am++
            } hm ? QH(mm, Pm, am, dm + 1, xm, hm, Dm) : Pm < am && Dm.push(new pH(Pm, am, bm)), Pm = am
        } else
          for (let Pm = Um, Lm = Am.length; Pm > Hm;) {
            let Um = !0,
              Fm = !1;
            if (!Lm || Pm > Am[Lm - 1].to) {
              let mm = KH[Pm - 1];
              mm != Bm && (Um = !1, Fm = 16 == mm)
            }
            let hm = Um || 1 != Bm ? null : [],
              bm = Um ? dm : dm + 1,
              am = Pm;
            mm: for (;;)
              if (Lm && am == Am[Lm - 1].to) {
                if (Fm) break mm;
                let km = Am[--Lm];
                if (!Um)
                  for (let mm = km.from, Um = Lm;;) {
                    if (mm == Hm) break mm;
                    if (!Um || Am[Um - 1].to != mm) {
                      if (KH[mm - 1] == Bm) break mm;
                      break
                    }
                    mm = Am[--Um].from
                  }
                if (hm) hm.push(km);
                else {
                  km.to < Pm && Dm.push(new pH(km.to, Pm, bm)), qH(mm, km.direction == hH != !(bm % 2) ? dm + 1 : dm, xm, km.inner, km.from, km.to, Dm), Pm = km.from
                }
                am = km.from
              } else {
                if (am == Hm || (Um ? KH[am - 1] != Bm : KH[am - 1] == Bm)) break;
                am--
              } hm ? QH(mm, am, Pm, dm + 1, xm, hm, Dm) : am < Pm && Dm.push(new pH(am, Pm, bm)), Pm = am
          }
    }

    function qH(mm, Hm, Um, dm, xm, Am, Dm) {
      let Bm = Hm % 2 ? 2 : 1;
      ! function(mm, Hm, Um, dm, xm) {
        for (let Am = 0; Am <= dm.length; Am++) {
          let Dm = Am ? dm[Am - 1].to : Hm,
            Bm = Am < dm.length ? dm[Am].from : Um,
            Pm = Am ? 256 : xm;
          for (let Hm = Dm, Um = Pm, dm = Pm; Hm < Bm; Hm++) {
            let xm = NH(mm.charCodeAt(Hm));
            512 == xm ? xm = Um : 8 == xm && 4 == dm && (xm = 16), KH[Hm] = 4 == xm ? 2 : xm, 7 & xm && (dm = xm), Um = xm
          }
          for (let mm = Dm, Hm = Pm, dm = Pm; mm < Bm; mm++) {
            let xm = KH[mm];
            if (128 == xm) mm < Bm - 1 && Hm == KH[mm + 1] && 24 & Hm ? xm = KH[mm] = Hm : KH[mm] = 256;
            else if (64 == xm) {
              let xm = mm + 1;
              for (; xm < Bm && 64 == KH[xm];) xm++;
              let Am = mm && 8 == Hm || xm < Um && 8 == KH[xm] ? 1 == dm ? 1 : 8 : 256;
              for (let Hm = mm; Hm < xm; Hm++) KH[Hm] = Am;
              mm = xm - 1
            } else 8 == xm && 1 == dm && (KH[mm] = 1);
            Hm = xm, 7 & xm && (dm = xm)
          }
        }
      }(mm, xm, Am, dm, Bm),
      function(mm, Hm, Um, dm, xm) {
        let Am = 1 == xm ? 2 : 1;
        for (let Dm = 0, Bm = 0, Pm = 0; Dm <= dm.length; Dm++) {
          let Lm = Dm ? dm[Dm - 1].to : Hm,
            Fm = Dm < dm.length ? dm[Dm].from : Um;
          for (let Hm, Um, dm, Dm = Lm; Dm < Fm; Dm++)
            if (Um = lH[Hm = mm.charCodeAt(Dm)])
              if (Um < 0) {
                for (let mm = Bm - 3; mm >= 0; mm -= 3)
                  if (IH[mm + 1] == -Um) {
                    let Hm = IH[mm + 2],
                      Um = 2 & Hm ? xm : 4 & Hm ? 1 & Hm ? Am : xm : 0;
                    Um && (KH[Dm] = KH[IH[mm]] = Um), Bm = mm;
                    break
                  }
              } else {
                if (189 == IH.length) break;
                IH[Bm++] = Dm, IH[Bm++] = Hm, IH[Bm++] = Pm
              }
          else if (2 == (dm = KH[Dm]) || 1 == dm) {
            let mm = dm == xm;
            Pm = mm ? 0 : 1;
            for (let Hm = Bm - 3; Hm >= 0; Hm -= 3) {
              let Um = IH[Hm + 2];
              if (2 & Um) break;
              if (mm) IH[Hm + 2] |= 2;
              else {
                if (4 & Um) break;
                IH[Hm + 2] |= 4
              }
            }
          }
        }
      }(mm, xm, Am, dm, Bm),
      function(mm, Hm, Um, dm) {
        for (let xm = 0, Am = dm; xm <= Um.length; xm++) {
          let Dm = xm ? Um[xm - 1].to : mm,
            Bm = xm < Um.length ? Um[xm].from : Hm;
          for (let Pm = Dm; Pm < Bm;) {
            let Dm = KH[Pm];
            if (256 == Dm) {
              let Dm = Pm + 1;
              for (;;)
                if (Dm == Bm) {
                  if (xm == Um.length) break;
                  Dm = Um[xm++].to, Bm = xm < Um.length ? Um[xm].from : Hm
                } else {
                  if (256 != KH[Dm]) break;
                  Dm++
                } let Lm = 1 == Am,
                Fm = Lm == (1 == (Dm < Hm ? KH[Dm] : dm)) ? Lm ? 1 : 2 : dm;
              for (let Hm = Dm, dm = xm, Am = dm ? Um[dm - 1].to : mm; Hm > Pm;) Hm == Am && (Hm = Um[--dm].from, Am = dm ? Um[dm - 1].to : mm), KH[--Hm] = Fm;
              Pm = Dm
            } else Am = Dm, Pm++
          }
        }
      }(xm, Am, dm, Bm), QH(mm, xm, Am, Hm, Um, dm, Dm)
    }

    function cH(mm, Hm, Um) {
      if (!mm) return [new pH(0, 0, Hm == bH ? 1 : 0)];
      if (Hm == hH && !Um.length && !sH.test(mm)) return vH(mm.length);
      if (Um.length)
        for (; mm.length > KH.length;) KH[KH.length] = 256;
      let dm = [],
        xm = Hm == hH ? 0 : 1;
      return qH(mm, xm, xm, Um, 0, mm.length, dm), dm
    }

    function vH(mm) {
      return [new pH(0, mm, 0)]
    }
    let XH = "";

    function tH(mm, Hm, Um, xm, Am) {
      var Dm;
      let Bm = xm.head - mm.from,
        Pm = pH.find(Hm, Bm, null !== (Dm = xm.bidiLevel) && void 0 !== Dm ? Dm : -1, xm.assoc),
        Lm = Hm[Pm],
        Fm = Lm.side(Am, Um);
      if (Bm == Fm) {
        let mm = Pm += Am ? 1 : -1;
        if (mm < 0 || mm >= Hm.length) return null;
        Lm = Hm[Pm = mm], Bm = Lm.side(!Am, Um), Fm = Lm.side(Am, Um)
      }
      let hm = (0, dm._)(mm.text, Bm, Lm.forward(Am, Um));
      (hm < Lm.from || hm > Lm.to) && (hm = Fm), XH = mm.text.slice(Math.min(Bm, hm), Math.max(Bm, hm));
      let bm = Pm == (Am ? Hm.length - 1 : 0) ? null : Hm[Pm + (Am ? 1 : -1)];
      return bm && hm == Fm && bm.level + (Am ? 0 : 1) < Lm.level ? dm.j.cursor(bm.side(!Am, Um) + mm.from, bm.forward(Am, Um) ? 1 : -1, bm.level) : dm.j.cursor(hm + mm.from, Lm.forward(Am, Um) ? -1 : 1, Lm.level)
    }

    function jH(mm, Hm, Um) {
      for (let dm = Hm; dm < Um; dm++) {
        let Hm = NH(mm.charCodeAt(dm));
        if (1 == Hm) return hH;
        if (2 == Hm || 4 == Hm) return bH
      }
      return hH
    }
    const ZH = dm.o.define(),
      CH = dm.o.define(),
      nH = dm.o.define(),
      oH = dm.o.define(),
      zH = dm.o.define(),
      JH = dm.o.define(),
      uH = dm.o.define(),
      TH = dm.o.define(),
      eH = dm.o.define(),
      SH = dm.o.define({
        combine: mm => mm.some((mm => mm))
      }),
      rH = dm.o.define({
        combine: mm => mm.some((mm => mm))
      }),
      gH = dm.o.define();
    class yH {
      constructor(mm, Hm, Um, dm, xm) {
        let Am = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = mm, this.y = Hm, this.x = Um, this.yMargin = dm, this.xMargin = xm, this.isSnapshot = Am
      }
      map(mm) {
        return mm.empty ? this : new yH(this.range.map(mm), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(mm) {
        return this.range.to <= mm.doc.length ? this : new yH(dm.j.cursor(mm.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const EH = dm.E.define({
        map: (mm, Hm) => mm.map(Hm)
      }),
      VH = dm.E.define();

    function WH(mm, Hm, Um) {
      let dm = mm.facet(oH);
      dm.length ? dm[0](Hm) : window.onerror && window.onerror(String(Hm), Um, void 0, void 0, Hm) || (Um ? console.error(Um + ":", Hm) : console.error(Hm))
    }
    const OH = dm.o.define({
      combine: mm => !mm.length || mm[0]
    });
    let fH = 0;
    const GH = dm.o.define({
      combine: mm => mm.filter(((Hm, Um) => {
        for (let dm = 0; dm < Um; dm++)
          if (mm[dm].plugin == Hm.plugin) return !1;
        return !0
      }))
    });
    class wH {
      constructor(mm, Hm, Um, dm, xm) {
        this.id = mm, this.create = Hm, this.domEventHandlers = Um, this.domEventObservers = dm, this.baseExtensions = xm(this), this.extension = this.baseExtensions.concat(GH.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(mm) {
        return this.baseExtensions.concat(GH.of({
          plugin: this,
          arg: mm
        }))
      }
      static define(mm, Hm) {
        const {
          eventHandlers: Um,
          eventObservers: dm,
          provide: xm,
          KH: Am
        } = Hm || {};
        return new wH(fH++, mm, Um, dm, (mm => {
          let Hm = [];
          return Am && Hm.push(HU.of((Hm => {
            let Um = Hm.plugin(mm);
            return Um ? Am(Um) : nm.none
          }))), xm && Hm.push(xm(mm)), Hm
        }))
      }
      static fromClass(mm, Hm) {
        return wH.define(((Hm, Um) => new mm(Hm, Um)), Hm)
      }
    }
    class YH {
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
            } catch (Hm) {
              if (WH(mm.state, Hm, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Um) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(mm, this.spec.arg)
        } catch (Hm) {
          WH(mm.state, Hm, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(mm) {
        var Hm;
        if (null === (Hm = this.value) || void 0 === Hm ? void 0 : Hm.destroy) try {
          this.value.destroy()
        } catch (Um) {
          WH(mm.state, Um, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const iH = dm.o.define(),
      mU = dm.o.define(),
      HU = dm.o.define(),
      UU = dm.o.define(),
      dU = dm.o.define(),
      xU = dm.o.define(),
      AU = dm.o.define();

    function DU(mm, Hm) {
      let Um = mm.state.facet(AU);
      if (!Um.length) return Um;
      let xm = Um.map((Hm => Hm instanceof Function ? Hm(mm) : Hm)),
        Am = [];
      return dm.A.spans(xm, Hm.from, Hm.to, {
        point() {},
        span(mm, Um, dm, xm) {
          let Dm = mm - Hm.from,
            Bm = Um - Hm.from,
            Pm = Am;
          for (let Am = dm.length - 1; Am >= 0; Am--, xm--) {
            let mm, Um = dm[Am].spec.bidiIsolate;
            if (null == Um && (Um = jH(Hm.text, Dm, Bm)), xm > 0 && Pm.length && (mm = Pm[Pm.length - 1]).to == Dm && mm.direction == Um) mm.to = Bm, Pm = mm.inner;
            else {
              let mm = {
                from: Dm,
                to: Bm,
                direction: Um,
                inner: []
              };
              Pm.push(mm), Pm = mm.inner
            }
          }
        }
      }), Am
    }
    const BU = dm.o.define();

    function PU(mm) {
      let Hm = 0,
        Um = 0,
        dm = 0,
        xm = 0;
      for (let Am of mm.state.facet(BU)) {
        let Dm = Am(mm);
        Dm && (null != Dm.left && (Hm = Math.max(Hm, Dm.left)), null != Dm.right && (Um = Math.max(Um, Dm.right)), null != Dm.top && (dm = Math.max(dm, Dm.top)), null != Dm.bottom && (xm = Math.max(xm, Dm.bottom)))
      }
      return {
        left: Hm,
        right: Um,
        top: dm,
        bottom: xm
      }
    }
    const LU = dm.o.define();
    class FU {
      constructor(mm, Hm, Um, dm) {
        this.fromA = mm, this.toA = Hm, this.fromB = Um, this.toB = dm
      }
      join(mm) {
        return new FU(Math.min(this.fromA, mm.fromA), Math.max(this.toA, mm.toA), Math.min(this.fromB, mm.fromB), Math.max(this.toB, mm.toB))
      }
      addToSet(mm) {
        let Hm = mm.length,
          Um = this;
        for (; Hm > 0; Hm--) {
          let dm = mm[Hm - 1];
          if (!(dm.fromA > Um.toA)) {
            if (dm.toA < Um.fromA) break;
            Um = Um.join(dm), mm.splice(Hm - 1, 1)
          }
        }
        return mm.splice(Hm, 0, Um), mm
      }
      static extendWithRanges(mm, Hm) {
        if (0 == Hm.length) return mm;
        let Um = [];
        for (let dm = 0, xm = 0, Am = 0;;) {
          let Dm = dm < mm.length ? mm[dm].fromB : 1e9,
            Bm = xm < Hm.length ? Hm[xm] : 1e9,
            Pm = Math.min(Dm, Bm);
          if (1e9 == Pm) break;
          let Lm = Pm + Am,
            Fm = Pm,
            hm = Lm;
          for (;;)
            if (xm < Hm.length && Hm[xm] <= Fm) {
              let Um = Hm[xm + 1];
              xm += 2, Fm = Math.max(Fm, Um);
              for (let Hm = dm; Hm < mm.length && mm[Hm].fromB <= Fm; Hm++) Am = mm[Hm].toA - mm[Hm].toB;
              hm = Math.max(hm, Um + Am)
            } else {
              if (!(dm < mm.length && mm[dm].fromB <= Fm)) break;
              {
                let Hm = mm[dm++];
                Fm = Math.max(Fm, Hm.toB), hm = Math.max(hm, Hm.toA), Am = Hm.toA - Hm.toB
              }
            } Um.push(new FU(Lm, hm, Pm, Fm))
        }
        return Um
      }
    }
    class hU {
      constructor(mm, Hm, Um) {
        this.view = mm, this.state = Hm, this.transactions = Um, this.flags = 0, this.startState = mm.state, this.changes = dm.ChangeSet.empty(this.startState.doc.length);
        for (let dm of Um) this.changes = this.changes.compose(dm.changes);
        let xm = [];
        this.changes.iterChangedRanges(((mm, Hm, Um, dm) => xm.push(new FU(mm, Hm, Um, dm)))), this.changedRanges = xm
      }
      static create(mm, Hm, Um) {
        return new hU(mm, Hm, Um)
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
    const bU = [];
    class aU {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = mm, this.length = Hm, this.flags = Um, this.parent = null, mm.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return bU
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
          mm && function(mm, Hm) {
            for (let Um = mm.attributes.length - 1; Um >= 0; Um--) {
              let dm = mm.attributes[Um].name;
              null == Hm[dm] && mm.removeAttribute(dm)
            }
            for (let Um in Hm) {
              let dm = Hm[Um];
              "style" == Um ? mm.style.cssText = dm : mm.getAttribute(Um) != dm && mm.setAttribute(Um, dm)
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
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Um of this.children) {
          if (Um == mm) return Hm;
          Hm += Um.length + Um.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(mm) {
        return this.posBefore(mm) + mm.length
      }
      covers(mm) {
        return !0
      }
      coordsIn(mm, Hm) {
        return null
      }
      domPosFor(mm, Hm) {
        let Um = Vm(this.dom),
          dm = this.length ? mm > 0 : Hm > 0;
        return new LH(this.parent.dom, Um + (dm ? 1 : 0), 0 == mm || mm == this.length)
      }
      markDirty(mm) {
        this.flags &= -3, mm && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let mm = this; mm; mm = mm.parent)
          if (mm instanceof lU) return mm;
        return null
      }
      static get(mm) {
        return mm.cmTile
      }
    }
    class kU extends aU {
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
        let Hm, Um = this.dom,
          dm = null,
          xm = (null === mm || void 0 === mm ? void 0 : mm.node) == Um ? mm : null,
          Am = 0;
        for (let Dm of this.children) {
          if (Dm.sync(mm), Am += Dm.length + Dm.breakAfter, Hm = dm ? dm.nextSibling : Um.firstChild, xm && Hm != Dm.dom && (xm.written = !0), Dm.dom.parentNode == Um)
            for (; Hm && Hm != Dm.dom;) Hm = RU(Hm);
          else Um.insertBefore(Dm.dom, Hm);
          dm = Dm.dom
        }
        for (Hm = dm ? dm.nextSibling : Um.firstChild, xm && Hm && (xm.written = !0); Hm;) Hm = RU(Hm);
        this.length = Am
      }
    }

    function RU(mm) {
      let Hm = mm.nextSibling;
      return mm.parentNode.removeChild(mm), Hm
    }
    class lU extends kU {
      constructor(mm, Hm) {
        super(Hm), this.view = mm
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
          let Hm = aU.get(mm);
          if (Hm && this.owns(Hm)) return Hm;
          mm = mm.parentNode
        }
      }
      blockTiles(mm) {
        for (let Hm = [], Um = this, dm = 0, xm = 0;;)
          if (dm == Um.children.length) {
            if (!Hm.length) return;
            Um = Um.parent, Um.breakAfter && xm++, dm = Hm.pop()
          } else {
            let Am = Um.children[dm++];
            if (Am instanceof IU) Hm.push(dm), Um = Am, dm = 0;
            else {
              let Hm = xm + Am.length,
                Um = mm(Am, xm);
              if (void 0 !== Um) return Um;
              xm = Hm + Am.breakAfter
            }
          }
      }
      resolveBlock(mm, Hm) {
        let Um, dm, xm = -1,
          Am = -1;
        if (this.blockTiles(((Dm, Bm) => {
            let Pm = Bm + Dm.length;
            if (mm >= Bm && mm <= Pm) {
              if (Dm.isWidget() && Hm >= -1 && Hm <= 1) {
                if (32 & Dm.flags) return !0;
                16 & Dm.flags && (Um = void 0)
              }(Bm < mm || mm == Pm && (Hm < -1 ? Dm.length : Dm.covers(1))) && (!Um || !Dm.isWidget() && Um.isWidget()) && (Um = Dm, xm = mm - Bm), (Pm > mm || mm == Bm && (Hm > 1 ? Dm.length : Dm.covers(-1))) && (!dm || !Dm.isWidget() && dm.isWidget()) && (dm = Dm, Am = mm - Bm)
            }
          })), !Um && !dm) throw new Error("No tile at position " + mm);
        return Um && Hm < 0 || !dm ? {
          tile: Um,
          offset: xm
        } : {
          tile: dm,
          offset: Am
        }
      }
    }
    class IU extends kU {
      constructor(mm, Hm) {
        super(mm), this.wrapper = Hm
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
      static of (mm, Hm) {
        let Um = new IU(Hm || document.createElement(mm.tagName), mm);
        return Hm || (Um.flags |= 4), Um
      }
    }
    class NU extends kU {
      constructor(mm, Hm) {
        super(mm), this.attrs = Hm
      }
      isLine() {
        return !0
      }
      static start(mm, Hm, Um) {
        let dm = new NU(Hm || document.createElement("div"), mm);
        return Hm && Um || (dm.flags |= 4), dm
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(mm, Hm, Um) {
        let dm = null,
          xm = -1,
          Am = null,
          Dm = -1;
        ! function mm(Bm, Pm) {
          for (let Lm = 0, Fm = 0; Lm < Bm.children.length && Fm <= Pm; Lm++) {
            let hm = Bm.children[Lm],
              bm = Fm + hm.length;
            bm >= Pm && (hm.isComposite() ? mm(hm, Pm - Fm) : (!Am || Am.isHidden && (Hm > 0 || Um && sU(Am, hm))) && (bm > Pm || 32 & hm.flags) ? (Am = hm, Dm = Pm - Fm) : (Fm < Pm || 16 & hm.flags && !hm.isHidden) && (dm = hm, xm = Pm - Fm)), Fm = bm
          }
        }(this, mm);
        let Bm = (Hm < 0 ? dm : Am) || dm || Am;
        return Bm ? {
          tile: Bm,
          offset: Bm == dm ? xm : Dm
        } : null
      }
      coordsIn(mm, Hm) {
        let Um = this.resolveInline(mm, Hm, !0);
        return Um ? Um.tile.coordsIn(Math.max(0, Um.offset), Hm) : function(mm) {
          let Hm = mm.dom.lastChild;
          if (!Hm) return mm.dom.getBoundingClientRect();
          let Um = ym(Hm);
          return Um[Um.length - 1] || null
        }(this)
      }
      domIn(mm, Hm) {
        let Um = this.resolveInline(mm, Hm);
        if (Um) {
          let {
            tile: mm,
            offset: dm
          } = Um;
          if (this.dom.contains(mm.dom)) return mm.isText() ? new LH(mm.dom, Math.min(mm.dom.nodeValue.length, dm)) : mm.domPosFor(dm, 16 & mm.flags ? 1 : 32 & mm.flags ? -1 : Hm);
          let xm = Um.tile.parent,
            Am = !1;
          for (let Hm of xm.children) {
            if (Am) return new LH(Hm.dom, 0);
            Hm == Um.tile && (Am = !0)
          }
        }
        return new LH(this.dom, 0)
      }
    }

    function sU(mm, Hm) {
      let Um = mm.coordsIn(0, 1),
        dm = Hm.coordsIn(0, 1);
      return Um && dm && dm.top < Um.bottom
    }
    class pU extends kU {
      constructor(mm, Hm) {
        super(mm), this.mark = Hm
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (mm, Hm) {
        let Um = new pU(Hm || document.createElement(mm.tagName), mm);
        return Hm || (Um.flags |= 4), Um
      }
    }
    class MU extends aU {
      constructor(mm, Hm) {
        super(mm, Hm.length), this.text = Hm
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
      coordsIn(mm, Hm) {
        let Um = this.dom.nodeValue.length;
        mm > Um && (mm = Um);
        let dm = mm,
          xm = mm,
          Am = 0;
        0 == mm && Hm < 0 || mm == Um && Hm >= 0 ? Qm.chrome || Qm.gecko || (mm ? (dm--, Am = 1) : xm < Um && (xm++, Am = -1)) : Hm < 0 ? dm-- : xm < Um && xm++;
        let Dm = xH(this.dom, dm, xm).getClientRects();
        if (!Dm.length) return null;
        let Bm = Dm[(Am ? Am < 0 : Hm >= 0) ? 0 : Dm.length - 1];
        return Qm.safari && !Am && 0 == Bm.width && (Bm = Array.prototype.find.call(Dm, (mm => mm.width)) || Bm), Am ? Gm(Bm, Am < 0) : Bm || null
      }
      static of (mm, Hm) {
        let Um = new MU(Hm || document.createTextNode(mm), mm);
        return Hm || (Um.flags |= 2), Um
      }
    }
    class KU extends aU {
      constructor(mm, Hm, Um, dm) {
        super(mm, Hm, dm), this.widget = Um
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
      coordsIn(mm, Hm) {
        return this.coordsInWidget(mm, Hm, !1)
      }
      coordsInWidget(mm, Hm, Um) {
        let dm = this.widget.coordsAt(this.dom, mm, Hm);
        if (dm) return dm;
        if (Um) return Gm(this.dom.getBoundingClientRect(), this.length ? 0 == mm : Hm <= 0);
        {
          let Hm = this.dom.getClientRects(),
            Um = null;
          if (!Hm.length) return null;
          let dm = !!(16 & this.flags) || !(32 & this.flags) && mm > 0;
          for (let xm = dm ? Hm.length - 1 : 0; Um = Hm[xm], !(mm > 0 ? 0 == xm : xm == Hm.length - 1 || Um.top < Um.bottom); xm += dm ? -1 : 1);
          return Gm(Um, !dm)
        }
      }
      get overrideDOMText() {
        if (!this.length) return dm.I.empty;
        let {
          root: mm
        } = this;
        if (!mm) return dm.I.empty;
        let Hm = this.posAtStart;
        return mm.view.state.doc.slice(Hm, Hm + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (mm, Hm, Um, dm, xm) {
        return xm || (xm = mm.toDOM(Hm), mm.editable || (xm.contentEditable = "false")), new KU(xm, Um, mm, dm)
      }
    }
    class QU extends aU {
      constructor(mm) {
        let Hm = document.createElement("img");
        Hm.className = "cm-widgetBuffer", Hm.setAttribute("aria-hidden", "true"), super(Hm, 0, mm)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return dm.I.empty
      }
      coordsIn(mm) {
        return this.dom.getBoundingClientRect()
      }
    }
    class qU {
      constructor(mm) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = mm
      }
      advance(mm, Hm, Um) {
        let {
          tile: dm,
          index: xm,
          beforeBreak: Am,
          parents: Dm
        } = this;
        for (; mm || Hm > 0;)
          if (dm.isComposite())
            if (Am) {
              if (!mm) break;
              Um && Um.break(), mm--, Am = !1
            } else if (xm == dm.children.length) {
          if (!mm && !Dm.length) break;
          Um && Um.leave(dm), Am = !!dm.breakAfter, ({
            tile: dm,
            index: xm
          } = Dm.pop()), xm++
        } else {
          let Bm = dm.children[xm],
            Pm = Bm.breakAfter;
          !(Hm > 0 ? Bm.length <= mm : Bm.length < mm) || Um && !1 === Um.skip(Bm, 0, Bm.length) && Bm.isComposite ? (Dm.push({
            tile: dm,
            index: xm
          }), dm = Bm, xm = 0, Um && Bm.isComposite() && Um.enter(Bm)) : (Am = !!Pm, xm++, mm -= Bm.length)
        } else if (xm == dm.length) Am = !!dm.breakAfter, ({
          tile: dm,
          index: xm
        } = Dm.pop()), xm++;
        else {
          if (!mm) break;
          {
            let Hm = Math.min(mm, dm.length - xm);
            Um && Um.skip(dm, xm, xm + Hm), mm -= Hm, xm += Hm
          }
        }
        return this.tile = dm, this.index = xm, this.beforeBreak = Am, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class cU {
      constructor(mm, Hm, Um, dm) {
        this.from = mm, this.to = Hm, this.wrapper = Um, this.rank = dm
      }
    }
    class vU {
      constructor(mm, Hm, Um) {
        this.cache = mm, this.root = Hm, this.blockWrappers = Um, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(mm, Hm, Um, dm) {
        var xm;
        this.flushBuffer();
        let Am = this.ensureMarks(Hm, Um),
          Dm = Am.lastChild;
        if (Dm && Dm.isText() && !(8 & Dm.flags) && Dm.length + mm.length < 512) {
          this.cache.reused.set(Dm, 2), (Am.children[Am.children.length - 1] = new MU(Dm.dom, Dm.text + mm)).parent = Am
        } else Am.append(dm || MU.of(mm, null === (xm = this.cache.find(MU)) || void 0 === xm ? void 0 : xm.dom));
        this.pos += mm.length, this.afterWidget = null
      }
      addComposition(mm, Hm) {
        let Um = this.curLine;
        Um.dom != Hm.line.dom && (Um.setDOM(this.cache.reused.has(Hm.line) ? oU(Hm.line.dom) : Hm.line.dom), this.cache.reused.set(Hm.line, 2));
        let dm = Um;
        for (let Dm = Hm.marks.length - 1; Dm >= 0; Dm--) {
          let mm = Hm.marks[Dm],
            Um = dm.lastChild;
          if (Um instanceof pU && Um.mark.eq(mm.mark)) Um.dom != mm.dom && Um.setDOM(oU(mm.dom)), dm = Um;
          else {
            if (this.cache.reused.get(mm)) {
              let Hm = aU.get(mm.dom);
              Hm && Hm.setDOM(oU(mm.dom))
            }
            let Hm = pU.of(mm.mark, mm.dom);
            dm.append(Hm), dm = Hm
          }
          this.cache.reused.set(mm, 2)
        }
        let xm = aU.get(mm.text);
        xm && this.cache.reused.set(xm, 2);
        let Am = new MU(mm.text, mm.text.nodeValue);
        Am.flags |= 8, dm.append(Am)
      }
      addInlineWidget(mm, Hm, Um) {
        let dm = this.afterWidget && 48 & mm.flags && (48 & this.afterWidget.flags) == (48 & mm.flags);
        dm || this.flushBuffer();
        let xm = this.ensureMarks(Hm, Um);
        dm || 16 & mm.flags || xm.append(this.getBuffer(1)), xm.append(mm), this.pos += mm.length, this.afterWidget = mm
      }
      addMark(mm, Hm, Um) {
        this.flushBuffer(), this.ensureMarks(Hm, Um).append(mm), this.pos += mm.length, this.afterWidget = null
      }
      addBlockWidget(mm) {
        this.getBlockPos().append(mm), this.pos += mm.length, this.lastBlock = mm, this.endLine()
      }
      continueWidget(mm) {
        (this.afterWidget || this.lastBlock).length += mm, this.pos += mm
      }
      addLineStart(mm, Hm) {
        var Um;
        mm || (mm = nU);
        let dm = NU.start(mm, Hm || (null === (Um = this.cache.find(NU)) || void 0 === Um ? void 0 : Um.dom), !!Hm);
        this.getBlockPos().append(this.lastBlock = this.curLine = dm)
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
      ensureMarks(mm, Hm) {
        var Um;
        let dm = this.curLine;
        for (let xm = mm.length - 1; xm >= 0; xm--) {
          let Am, Dm = mm[xm];
          if (Hm > 0 && (Am = dm.lastChild) && Am instanceof pU && Am.mark.eq(Dm)) dm = Am, Hm--;
          else {
            let mm = pU.of(Dm, null === (Um = this.cache.find(pU, (mm => mm.mark.eq(Dm)))) || void 0 === Um ? void 0 : Um.dom);
            dm.append(mm), dm = mm, Hm = 0
          }
        }
        return dm
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let mm = this.curLine.lastChild;
          mm && CU(this.curLine, !1) && ("BR" == mm.dom.nodeName || !mm.isWidget() || Qm.ios && CU(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(JU, 0, 32) || new KU(JU.toDOM(), 0, JU, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let mm = this.wrappers.length - 1; mm >= 0; mm--) this.wrappers[mm].to < this.pos && this.wrappers.splice(mm, 1);
        for (let mm = this.blockWrappers; mm.value && mm.from <= this.pos; mm.next())
          if (mm.to >= this.pos) {
            let Hm = new cU(mm.from, mm.to, mm.value, mm.rank),
              Um = this.wrappers.length;
            for (; Um > 0 && (this.wrappers[Um - 1].rank - Hm.rank || this.wrappers[Um - 1].to - Hm.to) < 0;) Um--;
            this.wrappers.splice(Um, 0, Hm)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var mm;
        this.updateBlockWrappers();
        let Hm = this.root;
        for (let Um of this.wrappers) {
          let dm = Hm.lastChild;
          if (Um.from < this.pos && dm instanceof IU && dm.wrapper.eq(Um.wrapper)) Hm = dm;
          else {
            let dm = IU.of(Um.wrapper, null === (mm = this.cache.find(IU, (mm => mm.wrapper.eq(Um.wrapper)))) || void 0 === mm ? void 0 : mm.dom);
            Hm.append(dm), Hm = dm
          }
        }
        return Hm
      }
      blockPosCovered() {
        let mm = this.lastBlock;
        return null != mm && !mm.breakAfter && (!mm.isWidget() || (160 & mm.flags) > 0)
      }
      getBuffer(mm) {
        let Hm = 2 | (mm < 0 ? 16 : 32),
          Um = this.cache.find(QU, void 0, 1);
        return Um && (Um.flags = Hm), Um || new QU(Hm)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class XU {
      constructor(mm) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = mm.iter()
      }
      skip(mm) {
        this.textOff + mm <= this.text.length ? this.textOff += mm : (this.skipCount += mm - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(mm) {
        if (this.textOff == this.text.length) {
          let {
            value: Hm,
            lineBreak: Um,
            done: dm
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, dm) throw new Error("Ran out of text content when drawing inline views");
          this.text = Hm;
          let xm = this.textOff = Math.min(mm, Hm.length);
          return Um ? null : Hm.slice(0, xm)
        }
        let Hm = Math.min(this.text.length, this.textOff + mm),
          Um = this.text.slice(this.textOff, Hm);
        return this.textOff = Hm, Um
      }
    }
    const tU = [KU, NU, MU, pU, QU, IU, lU];
    for (let oD = 0; oD < tU.length; oD++) tU[oD].bucket = oD;
    class jU {
      constructor(mm) {
        this.view = mm, this.buckets = tU.map((() => [])), this.index = tU.map((() => 0)), this.reused = new Map
      }
      add(mm) {
        let Hm = mm.constructor.bucket,
          Um = this.buckets[Hm];
        Um.length < 6 ? Um.push(mm) : Um[this.index[Hm] = (this.index[Hm] + 1) % 6] = mm
      }
      find(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          dm = mm.bucket,
          xm = this.buckets[dm],
          Am = this.index[dm];
        for (let Dm = xm.length - 1; Dm >= 0; Dm--) {
          let mm = (Dm + Am) % xm.length,
            Bm = xm[mm];
          if ((!Hm || Hm(Bm)) && !this.reused.has(Bm)) return xm.splice(mm, 1), mm < Am && this.index[dm]--, this.reused.set(Bm, Um), Bm
        }
        return null
      }
      findWidget(mm, Hm, Um) {
        let dm = this.buckets[0];
        if (dm.length)
          for (let xm = 0, Am = 0;; xm++) {
            if (xm == dm.length) {
              if (Am) return null;
              Am = 1, xm = 0
            }
            let Dm = dm[xm];
            if (!this.reused.has(Dm) && (0 == Am ? Dm.widget.compare(mm) : Dm.widget.constructor == mm.constructor && mm.updateDOM(Dm.dom, this.view, Dm.widget))) return dm.splice(xm, 1), xm < this.index[0] && this.index[0]--, Dm.widget == mm && Dm.length == Hm && (497 & Dm.flags) == Um ? (this.reused.set(Dm, 1), Dm) : (this.reused.set(Dm, 2), new KU(Dm.dom, Hm, mm, -498 & Dm.flags | Um))
          }
      }
      reuse(mm) {
        return this.reused.set(mm, 1), mm
      }
      maybeReuse(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(mm)) return this.reused.set(mm, Hm), mm.dom
      }
      clear() {
        for (let mm = 0; mm < this.buckets.length; mm++) this.buckets[mm].length = this.index[mm] = 0
      }
    }
    class ZU {
      constructor(mm, Hm, Um, xm, Am) {
        this.view = mm, this.KH = xm, this.disallowBlockEffectsFor = Am, this.openWidget = !1, this.openMarks = 0, this.cache = new jU(mm), this.text = new XU(mm.state.doc), this.builder = new vU(this.cache, new lU(mm, mm.contentDOM), dm.A.iter(Um)), this.cache.reused.set(Hm, 2), this.old = new qU(Hm), this.reuseWalker = {
          skip: (mm, Hm, Um) => {
            if (this.cache.add(mm), mm.isComposite()) return !1
          },
          enter: mm => this.cache.add(mm),
          leave: () => {},
          break: () => {}
        }
      }
      run(mm, Hm) {
        let Um = Hm && this.getCompositionContext(Hm.text);
        for (let dm = 0, xm = 0, Am = 0;;) {
          let Dm = Am < mm.length ? mm[Am++] : null,
            Bm = Dm ? Dm.fromA : this.old.root.length;
          if (Bm > dm) {
            let mm = Bm - dm;
            this.preserve(mm, !Am, !Dm), dm = Bm, xm += mm
          }
          if (!Dm) break;
          Hm && Dm.fromA <= Hm.range.fromA && Dm.toA >= Hm.range.toA ? (this.forward(Dm.fromA, Hm.range.fromA, Hm.range.fromA < Hm.range.toA ? 1 : -1), this.emit(xm, Hm.range.fromB), this.cache.clear(), this.builder.addComposition(Hm, Um), this.text.skip(Hm.range.toB - Hm.range.fromB), this.forward(Hm.range.fromA, Dm.toA), this.emit(Hm.range.toB, Dm.toB)) : (this.forward(Dm.fromA, Dm.toA), this.emit(xm, Dm.toB)), xm = Dm.toB, dm = Dm.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(mm, Hm, Um) {
        let dm = function(mm) {
            let Hm = [];
            for (let Um = mm.parents.length; Um > 1; Um--) {
              let dm = Um == mm.parents.length ? mm.tile : mm.parents[Um].tile;
              dm instanceof pU && Hm.push(dm.mark)
            }
            return Hm
          }(this.old),
          xm = this.openMarks;
        this.old.advance(mm, Um ? 1 : -1, {
          skip: (mm, Hm, Um) => {
            if (mm.isWidget())
              if (this.openWidget) this.builder.continueWidget(Um - Hm);
              else {
                let Am = Um > 0 || Hm < mm.length ? KU.of(mm.widget, this.view, Um - Hm, 496 & mm.flags, this.cache.maybeReuse(mm)) : this.cache.reuse(mm);
                256 & Am.flags ? (Am.flags &= -2, this.builder.addBlockWidget(Am)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Am, dm, xm), xm = dm.length)
              }
            else if (mm.isText()) this.builder.ensureLine(null), Hm || Um != mm.length || this.cache.reused.has(mm) ? (this.cache.add(mm), this.builder.addText(mm.text.slice(Hm, Um), dm, xm)) : this.builder.addText(mm.text, dm, xm, this.cache.reuse(mm)), xm = dm.length;
            else if (mm.isLine()) mm.flags &= -2, this.cache.reused.set(mm, 1), this.builder.addLine(mm);
            else if (mm instanceof QU) this.cache.add(mm);
            else {
              if (!(mm instanceof pU)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(mm, dm, xm), this.cache.reused.set(mm, 1), xm = dm.length
            }
            this.openWidget = !1
          },
          enter: mm => {
            mm.isLine() ? this.builder.addLineStart(mm.attrs, this.cache.maybeReuse(mm)) : (this.cache.add(mm), mm instanceof pU && dm.unshift(mm.mark)), this.openWidget = !1
          },
          leave: mm => {
            mm.isLine() ? dm.length && (dm.length = xm = 0) : mm instanceof pU && (dm.shift(), xm = Math.min(xm, dm.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(mm)
      }
      emit(mm, Hm) {
        let Um = null,
          xm = this.builder,
          Am = 0,
          Dm = dm.A.spans(this.KH, mm, Hm, {
            point: (mm, Hm, dm, Dm, Bm, Pm) => {
              if (dm instanceof Jm) {
                if (this.disallowBlockEffectsFor[Pm]) {
                  if (dm.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (Hm > this.view.state.doc.lineAt(mm).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Am = Dm.length, Bm > Dm.length) xm.continueWidget(Hm - mm);
                else {
                  let Am = dm.widget || (dm.block ? zU.block : zU.inline),
                    Pm = function(mm) {
                      let Hm = mm.isReplace ? (mm.startSide < 0 ? 64 : 0) | (mm.endSide > 0 ? 128 : 0) : mm.startSide > 0 ? 32 : 16;
                      mm.block && (Hm |= 256);
                      return Hm
                    }(dm),
                    Lm = this.cache.findWidget(Am, Hm - mm, Pm) || KU.of(Am, this.view, Hm - mm, Pm);
                  dm.block ? (dm.startSide > 0 && xm.addLineStartIfNotCovered(Um), xm.addBlockWidget(Lm)) : (xm.ensureLine(Um), xm.addInlineWidget(Lm, Dm, Bm))
                }
                Um = null
              } else Um = function(mm, Hm) {
                let Um = Hm.spec.attributes,
                  dm = Hm.spec.class;
                if (!Um && !dm) return mm;
                mm || (mm = {
                  class: "cm-line"
                });
                Um && qm(Um, mm);
                dm && (mm.class += " " + dm);
                return mm
              }(Um, dm);
              Hm > mm && this.text.skip(Hm - mm)
            },
            span: (mm, Hm, dm, Am) => {
              for (let Dm = mm; Dm < Hm;) {
                let Bm = this.text.next(Math.min(512, Hm - Dm));
                null == Bm ? (xm.addLineStartIfNotCovered(Um), xm.addBreak(), Dm++) : (xm.ensureLine(Um), xm.addText(Bm, dm, Dm == mm ? Am : dm.length), Dm += Bm.length), Um = null
              }
            }
          });
        xm.addLineStartIfNotCovered(Um), this.openWidget = Dm > Am, this.openMarks = Dm
      }
      forward(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        Hm - mm <= 10 ? this.old.advance(Hm - mm, Um, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Hm - mm - 10, -1), this.old.advance(5, Um, this.reuseWalker))
      }
      getCompositionContext(mm) {
        let Hm = [],
          Um = null;
        for (let dm = mm.parentNode;; dm = dm.parentNode) {
          let mm = aU.get(dm);
          if (dm == this.view.contentDOM) break;
          mm instanceof pU ? Hm.push(mm) : (null === mm || void 0 === mm ? void 0 : mm.isLine()) ? Um = mm : mm instanceof IU || ("DIV" != dm.nodeName || Um || dm == this.view.contentDOM ? Um || Hm.push(pU.of(new om({
            tagName: dm.nodeName.toLowerCase(),
            attributes: jm(dm)
          }), dm)) : Um = new NU(dm, nU))
        }
        return {
          line: Um,
          marks: Hm
        }
      }
    }

    function CU(mm, Hm) {
      let Um = mm => {
        for (let dm of mm.children)
          if ((Hm ? dm.isText() : dm.length) || Um(dm)) return !0;
        return !1
      };
      return Um(mm)
    }
    const nU = {
      class: "cm-line"
    };

    function oU(mm) {
      let Hm = aU.get(mm);
      return Hm && Hm.setDOM(mm.cloneNode()), mm
    }
    class zU extends Zm {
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
    zU.inline = new zU("span"), zU.block = new zU("div");
    const JU = new class extends Zm {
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
    class uU {
      constructor(mm) {
        this.view = mm, this.KH = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = nm.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new lU(mm, mm.contentDOM), this.updateInner([new FU(0, 0, 0, mm.state.doc.length)], null)
      }
      update(mm) {
        var Hm;
        let Um = mm.changedRanges;
        this.minWidth > 0 && Um.length && (Um.every((mm => {
          let {
            fromA: Hm,
            toA: Um
          } = mm;
          return Um < this.minWidthFrom || Hm > this.minWidthTo
        })) ? (this.minWidthFrom = mm.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = mm.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(mm);
        let xm = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (Hm = this.domChanged) || void 0 === Hm ? void 0 : Hm.newSel) ? xm = this.domChanged.newSel.head : function(mm, Hm) {
          let Um = !1;
          Hm && mm.iterChangedRanges(((mm, dm) => {
            mm < Hm.to && dm > Hm.from && (Um = !0)
          }));
          return Um
        }(mm.changes, this.hasComposition) || mm.selectionSet || (xm = mm.state.selection.main.head));
        let Am = xm > -1 ? function(mm, Hm, Um) {
          let dm = eU(mm, Um);
          if (!dm) return null;
          let {
            node: xm,
            from: Am,
            to: Dm
          } = dm, Bm = xm.nodeValue;
          if (/[\n\r]/.test(Bm)) return null;
          if (mm.state.doc.sliceString(dm.from, dm.to) != Bm) return null;
          let Pm = Hm.invertedDesc;
          return {
            range: new FU(Pm.mapPos(Am), Pm.mapPos(Dm), Am, Dm),
            text: xm
          }
        }(this.view, mm.changes, xm) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: Hm,
            to: dm
          } = this.hasComposition;
          Um = new FU(Hm, dm, mm.changes.mapPos(Hm, -1), mm.changes.mapPos(dm, 1)).addToSet(Um.slice())
        }
        this.hasComposition = Am ? {
          from: Am.range.fromB,
          to: Am.range.toB
        } : null, (Qm.ie || Qm.chrome) && !Am && mm && mm.state.doc.lines != mm.startState.doc.lines && (this.forceSelection = !0);
        let Dm = this.KH,
          Bm = this.blockWrappers;
        this.updateDeco();
        let Pm = function(mm, Hm, Um) {
          let xm = new SU;
          return dm.A.compare(mm, Hm, Um, xm), xm.changes
        }(Dm, this.KH, mm.changes);
        Pm.length && (Um = FU.extendWithRanges(Um, Pm));
        let Lm = function(mm, Hm, Um) {
          let xm = new rU;
          return dm.A.compare(mm, Hm, Um, xm), xm.changes
        }(Bm, this.blockWrappers, mm.changes);
        return Lm.length && (Um = FU.extendWithRanges(Um, Lm)), Am && !Um.some((mm => mm.fromA <= Am.range.fromA && mm.toA >= Am.range.toA)) && (Um = Am.range.addToSet(Um.slice())), !(2 & this.tile.flags && 0 == Um.length) && (this.updateInner(Um, Am), mm.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(mm, Hm) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Um
        } = this.view;
        Um.ignore((() => {
          if (Hm || mm.length) {
            let Um = this.tile,
              dm = new ZU(this.view, Um, this.blockWrappers, this.KH, this.dynamicDecorationMap);
            Hm && aU.get(Hm.text) && dm.cache.reused.set(aU.get(Hm.text), 2), this.tile = dm.run(mm, Hm), TU(Um, dm.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let dm = Qm.chrome || Qm.ios ? {
            node: Um.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(dm), !dm || !dm.written && Um.selectionRange.focusNode == dm.node && this.tile.dom.contains(dm.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let dm = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let xm of this.tile.children) xm.isWidget() && xm.widget instanceof gU && dm.push(xm.dom);
        Um.updateGaps(dm)
      }
      updateEditContextFormatting(mm) {
        this.editContextFormatting = this.editContextFormatting.map(mm.changes);
        for (let Hm of mm.transactions)
          for (let mm of Hm.effects) mm.is(VH) && (this.editContextFormatting = mm.value)
      }
      updateSelection() {
        let mm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: Hm
        } = this.tile, Um = this.view.root.activeElement, dm = Um == Hm, xm = !dm && !(this.view.state.facet(OH) || Hm.tabIndex > -1) && gm(Hm, this.view.observer.selectionRange) && !(Um && Hm.contains(Um));
        if (!(dm || mm || xm)) return;
        let Am = this.forceSelection;
        this.forceSelection = !1;
        let Dm, Bm, Pm = this.view.state.selection.main;
        if (Pm.empty ? Bm = Dm = this.inlineDOMNearPos(Pm.anchor, Pm.assoc || 1) : (Bm = this.inlineDOMNearPos(Pm.head, Pm.head == Pm.from ? 1 : -1), Dm = this.inlineDOMNearPos(Pm.anchor, Pm.anchor == Pm.from ? 1 : -1)), Qm.gecko && Pm.empty && !this.hasComposition && (1 == (Lm = Dm).node.nodeType && Lm.node.firstChild && (0 == Lm.offset || "false" == Lm.node.childNodes[Lm.offset - 1].contentEditable) && (Lm.offset == Lm.node.childNodes.length || "false" == Lm.node.childNodes[Lm.offset].contentEditable))) {
          let mm = document.createTextNode("");
          this.view.observer.ignore((() => Dm.node.insertBefore(mm, Dm.node.childNodes[Dm.offset] || null))), Dm = Bm = new LH(mm, 0), Am = !0
        }
        var Lm;
        let Fm = this.view.observer.selectionRange;
        !Am && Fm.focusNode && (Em(Dm.node, Dm.offset, Fm.anchorNode, Fm.anchorOffset) && Em(Bm.node, Bm.offset, Fm.focusNode, Fm.focusOffset) || this.suppressWidgetCursorChange(Fm, Pm)) || (this.view.observer.ignore((() => {
          Qm.android && Qm.chrome && Hm.contains(Fm.focusNode) && function(mm, Hm) {
            for (let Um = mm; Um && Um != Hm; Um = Um.assignedSlot || Um.parentNode)
              if (1 == Um.nodeType && "false" == Um.contentEditable) return !0;
            return !1
          }(Fm.focusNode, Hm) && (Hm.blur(), Hm.focus({
            preventScroll: !0
          }));
          let mm = Sm(this.view.root);
          if (mm)
            if (Pm.empty) {
              if (Qm.gecko) {
                let mm = (dm = Dm.node, Am = Dm.offset, 1 != dm.nodeType ? 0 : (Am && "false" == dm.childNodes[Am - 1].contentEditable ? 1 : 0) | (Am < dm.childNodes.length && "false" == dm.childNodes[Am].contentEditable ? 2 : 0));
                if (mm && 3 != mm) {
                  let Hm = (1 == mm ? BH : PH)(Dm.node, Dm.offset);
                  Hm && (Dm = new LH(Hm.node, Hm.offset))
                }
              }
              mm.collapse(Dm.node, Dm.offset), null != Pm.bidiLevel && void 0 !== mm.caretBidiLevel && (mm.caretBidiLevel = Pm.bidiLevel)
            } else if (mm.extend) {
            mm.collapse(Dm.node, Dm.offset);
            try {
              mm.extend(Bm.node, Bm.offset)
            } catch (Lm) {}
          } else {
            let Hm = document.createRange();
            Pm.anchor > Pm.head && ([Dm, Bm] = [Bm, Dm]), Hm.setEnd(Bm.node, Bm.offset), Hm.setStart(Dm.node, Dm.offset), mm.removeAllRanges(), mm.addRange(Hm)
          } else;
          var dm, Am;
          xm && this.view.root.activeElement == Hm && (Hm.blur(), Um && Um.focus())
        })), this.view.observer.setSelectionRange(Dm, Bm)), this.impreciseAnchor = Dm.precise ? null : new LH(Fm.anchorNode, Fm.anchorOffset), this.impreciseHead = Bm.precise ? null : new LH(Fm.focusNode, Fm.focusOffset)
      }
      suppressWidgetCursorChange(mm, Hm) {
        return this.hasComposition && Hm.empty && Em(mm.focusNode, mm.focusOffset, mm.anchorNode, mm.anchorOffset) && this.posFromDOM(mm.focusNode, mm.focusOffset) == Hm.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: mm
        } = this, Hm = mm.state.selection.main, Um = Sm(mm.root), {
          anchorNode: dm,
          anchorOffset: xm
        } = mm.observer.selectionRange;
        if (!Um || !Hm.empty || !Hm.assoc || !Um.modify) return;
        let Am = this.lineAt(Hm.head, Hm.assoc);
        if (!Am) return;
        let Dm = Am.posAtStart;
        if (Hm.head == Dm || Hm.head == Dm + Am.length) return;
        let Bm = this.coordsAt(Hm.head, -1),
          Pm = this.coordsAt(Hm.head, 1);
        if (!Bm || !Pm || Bm.bottom > Pm.top) return;
        let Lm = this.domAtPos(Hm.head + Hm.assoc, Hm.assoc);
        Um.collapse(Lm.node, Lm.offset), Um.modify("move", Hm.assoc < 0 ? "forward" : "backward", "lineboundary"), mm.observer.readSelectionRange();
        let Fm = mm.observer.selectionRange;
        mm.docView.posFromDOM(Fm.anchorNode, Fm.anchorOffset) != Hm.from && Um.collapse(dm, xm)
      }
      posFromDOM(mm, Hm) {
        let Um = this.tile.nearest(mm);
        if (!Um) return 2 & this.tile.dom.compareDocumentPosition(mm) ? 0 : this.view.state.doc.length;
        let dm = Um.posAtStart;
        if (!Um.isComposite()) return Um.isText() ? mm == Um.dom ? dm + Hm : dm + (Hm ? Um.length : 0) : dm;
        {
          let xm;
          if (mm == Um.dom) xm = Um.dom.childNodes[Hm];
          else {
            let dm = 0 == fm(mm) ? 0 : 0 == Hm ? -1 : 1;
            for (;;) {
              let Hm = mm.parentNode;
              if (Hm == Um.dom) break;
              0 == dm && Hm.firstChild != Hm.lastChild && (dm = mm == Hm.firstChild ? -1 : 1), mm = Hm
            }
            xm = dm < 0 ? mm : mm.nextSibling
          }
          if (xm == Um.dom.firstChild) return dm;
          for (; xm && !aU.get(xm);) xm = xm.nextSibling;
          if (!xm) return dm + Um.length;
          for (let mm = 0, Hm = dm;; mm++) {
            let dm = Um.children[mm];
            if (dm.dom == xm) return Hm;
            Hm += dm.length + dm.breakAfter
          }
        }
      }
      domAtPos(mm, Hm) {
        let {
          tile: Um,
          offset: dm
        } = this.tile.resolveBlock(mm, Hm);
        return Um.isWidget() ? Um.domPosFor(mm, Hm) : Um.domIn(dm, Hm)
      }
      inlineDOMNearPos(mm, Hm) {
        let Um, dm, xm = -1,
          Am = !1,
          Dm = -1,
          Bm = !1;
        return this.tile.blockTiles(((Hm, Pm) => {
          if (Hm.isWidget()) {
            if (32 & Hm.flags && Pm >= mm) return !0;
            16 & Hm.flags && (Am = !0)
          } else {
            let Lm = Pm + Hm.length;
            if (Pm <= mm && (Um = Hm, xm = mm - Pm, Am = Lm < mm), Lm >= mm && !dm && (dm = Hm, Dm = mm - Pm, Bm = Pm > mm), Pm > mm && dm) return !0
          }
        })), Um || dm ? (Am && dm ? Um = null : Bm && Um && (dm = null), Um && Hm < 0 || !dm ? Um.domIn(xm, Hm) : dm.domIn(Dm, Hm)) : this.domAtPos(mm, Hm)
      }
      coordsAt(mm, Hm) {
        let {
          tile: Um,
          offset: dm
        } = this.tile.resolveBlock(mm, Hm);
        return Um.isWidget() ? Um.widget instanceof gU ? null : Um.coordsInWidget(dm, Hm, !0) : Um.coordsIn(dm, Hm)
      }
      lineAt(mm, Hm) {
        let {
          tile: Um
        } = this.tile.resolveBlock(mm, Hm);
        return Um.isLine() ? Um : null
      }
      coordsForChar(mm) {
        let {
          tile: Hm,
          offset: Um
        } = this.tile.resolveBlock(mm, 1);
        if (!Hm.isLine()) return null;
        return function mm(Hm, Um) {
          if (Hm.isComposite())
            for (let dm of Hm.children) {
              if (dm.length >= Um) {
                let Hm = mm(dm, Um);
                if (Hm) return Hm
              }
              if ((Um -= dm.length) < 0) break
            } else if (Hm.isText() && Um < Hm.length) {
              let mm = (0, dm._)(Hm.text, Um);
              if (mm == Um) return null;
              let xm = xH(Hm.dom, Um, mm).getClientRects();
              for (let Hm = 0; Hm < xm.length; Hm++) {
                let mm = xm[Hm];
                if (Hm == xm.length - 1 || mm.top < mm.bottom && mm.left < mm.right) return mm
              }
            } return null
        }(Hm, Um)
      }
      measureVisibleLineHeights(mm) {
        let Hm = [],
          {
            from: Um,
            to: dm
          } = mm,
          xm = this.view.contentDOM.clientWidth,
          Am = xm > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Dm = -1,
          Bm = this.view.textDirection == FH.LTR,
          Pm = 0,
          Lm = (mm, Fm, hm) => {
            for (let bm = 0; bm < mm.children.length && !(Fm > dm); bm++) {
              let dm = mm.children[bm],
                am = Fm + dm.length,
                km = dm.dom.getBoundingClientRect(),
                {
                  height: Rm
                } = km;
              if (hm && !bm && (Pm += km.top - hm.top), dm instanceof IU) am > Um && Lm(dm, Fm, km);
              else if (Fm >= Um && (Pm > 0 && Hm.push(-Pm), Hm.push(Rm + Pm), Pm = 0, Am)) {
                let mm = dm.dom.lastChild,
                  Hm = mm ? ym(mm) : [];
                if (Hm.length) {
                  let mm = Hm[Hm.length - 1],
                    Um = Bm ? mm.right - km.left : km.right - mm.left;
                  Um > Dm && (Dm = Um, this.minWidth = xm, this.minWidthFrom = Fm, this.minWidthTo = am)
                }
              }
              hm && bm == mm.children.length - 1 && (Pm += hm.bottom - km.bottom), Fm = am + dm.breakAfter
            }
          };
        return Lm(this.tile, 0, null), Hm
      }
      textDirectionAt(mm) {
        let {
          tile: Hm
        } = this.tile.resolveBlock(mm, 1);
        return "rtl" == getComputedStyle(Hm.dom).direction ? FH.RTL : FH.LTR
      }
      measureTextSize() {
        let mm = this.tile.blockTiles((mm => {
          if (mm.isLine() && mm.children.length && mm.length <= 20) {
            let Hm, Um = 0;
            for (let dm of mm.children) {
              if (!dm.isText() || /[^ -~]/.test(dm.text)) return;
              let mm = ym(dm.dom);
              if (1 != mm.length) return;
              Um += mm[0].width, Hm = mm[0].height
            }
            if (Um) return {
              lineHeight: mm.dom.getBoundingClientRect().height,
              charWidth: Um / mm.length,
              textHeight: Hm
            }
          }
        }));
        if (mm) return mm;
        let Hm, Um, dm, xm = document.createElement("div");
        return xm.className = "cm-line", xm.style.width = "99999px", xm.style.position = "absolute", xm.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(xm);
          let mm = ym(xm.firstChild)[0];
          Hm = xm.getBoundingClientRect().height, Um = mm && mm.width ? mm.width / 27 : 7, dm = mm && mm.height ? mm.height : Hm, xm.remove()
        })), {
          lineHeight: Hm,
          charWidth: Um,
          textHeight: dm
        }
      }
      computeBlockGapDeco() {
        let mm = [],
          Hm = this.view.viewState;
        for (let Um = 0, dm = 0;; dm++) {
          let xm = dm == Hm.viewports.length ? null : Hm.viewports[dm],
            Am = xm ? xm.from - 1 : this.view.state.doc.length;
          if (Am > Um) {
            let dm = (Hm.lineBlockAt(Am).bottom - Hm.lineBlockAt(Um).top) / this.view.scaleY;
            mm.push(nm.replace({
              widget: new gU(dm),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Um, Am))
          }
          if (!xm) break;
          Um = xm.to + 1
        }
        return nm.set(mm)
      }
      updateDeco() {
        let mm = 1,
          Hm = this.view.state.facet(HU).map((Hm => (this.dynamicDecorationMap[mm++] = "function" == typeof Hm) ? Hm(this.view) : Hm)),
          Um = !1,
          xm = this.view.state.facet(dU).map(((mm, Hm) => {
            let dm = "function" == typeof mm;
            return dm && (Um = !0), dm ? mm(this.view) : mm
          }));
        for (xm.length && (this.dynamicDecorationMap[mm++] = Um, Hm.push(dm.A.join(xm))), this.KH = [this.editContextFormatting, ...Hm, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; mm < this.KH.length;) this.dynamicDecorationMap[mm++] = !1;
        this.blockWrappers = this.view.state.facet(UU).map((mm => "function" == typeof mm ? mm(this.view) : mm))
      }
      scrollIntoView(mm) {
        var Hm;
        if (mm.isSnapshot) {
          let Hm = this.view.viewState.lineBlockAt(mm.range.head);
          return this.view.scrollDOM.scrollTop = Hm.top - mm.yMargin, void(this.view.scrollDOM.scrollLeft = mm.xMargin)
        }
        for (let Fm of this.view.state.facet(gH)) try {
          if (Fm(this.view, mm.range, mm)) return !0
        } catch (Lm) {
          WH(this.view.state, Lm, "scroll handler")
        }
        let Um, {
            range: dm
          } = mm,
          xm = this.coordsAt(dm.head, null !== (Hm = dm.assoc) && void 0 !== Hm ? Hm : dm.empty ? 0 : dm.head > dm.anchor ? -1 : 1);
        if (!xm) return;
        !dm.empty && (Um = this.coordsAt(dm.anchor, dm.anchor > dm.head ? -1 : 1)) && (xm = {
          left: Math.min(xm.left, Um.left),
          top: Math.min(xm.top, Um.top),
          right: Math.max(xm.right, Um.right),
          bottom: Math.max(xm.bottom, Um.bottom)
        });
        let Am = PU(this.view),
          Dm = {
            left: xm.left - Am.left,
            top: xm.top - Am.top,
            right: xm.right + Am.right,
            bottom: xm.bottom + Am.bottom
          },
          {
            offsetWidth: Bm,
            offsetHeight: Pm
          } = this.view.scrollDOM;
        if (function(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
            let Pm = mm.ownerDocument,
              Lm = Pm.defaultView || window;
            for (let Fm = mm, hm = !1; Fm && !hm;)
              if (1 == Fm.nodeType) {
                let mm, bm = Fm == Pm.body,
                  am = 1,
                  km = 1;
                if (bm) mm = wm(Lm);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Fm).position) && (hm = !0), Fm.scrollHeight <= Fm.clientHeight && Fm.scrollWidth <= Fm.clientWidth) {
                    Fm = Fm.assignedSlot || Fm.parentNode;
                    continue
                  }
                  let Hm = Fm.getBoundingClientRect();
                  ({
                    scaleX: am,
                    scaleY: km
                  } = Ym(Fm, Hm)), mm = {
                    left: Hm.left,
                    right: Hm.left + Fm.clientWidth * am,
                    top: Hm.top,
                    bottom: Hm.top + Fm.clientHeight * km
                  }
                }
                let Rm = 0,
                  lm = 0;
                if ("nearest" == xm) Hm.top < mm.top + Dm ? (lm = Hm.top - (mm.top + Dm), Um > 0 && Hm.bottom > mm.bottom + lm && (lm = Hm.bottom - mm.bottom + Dm)) : Hm.bottom > mm.bottom - Dm && (lm = Hm.bottom - mm.bottom + Dm, Um < 0 && Hm.top - lm < mm.top && (lm = Hm.top - (mm.top + Dm)));
                else {
                  let dm = Hm.bottom - Hm.top,
                    Am = mm.bottom - mm.top;
                  lm = ("center" == xm && dm <= Am ? Hm.top + dm / 2 - Am / 2 : "start" == xm || "center" == xm && Um < 0 ? Hm.top - Dm : Hm.bottom - Am + Dm) - mm.top
                }
                if ("nearest" == dm ? Hm.left < mm.left + Am ? (Rm = Hm.left - (mm.left + Am), Um > 0 && Hm.right > mm.right + Rm && (Rm = Hm.right - mm.right + Am)) : Hm.right > mm.right - Am && (Rm = Hm.right - mm.right + Am, Um < 0 && Hm.left < mm.left + Rm && (Rm = Hm.left - (mm.left + Am))) : Rm = ("center" == dm ? Hm.left + (Hm.right - Hm.left) / 2 - (mm.right - mm.left) / 2 : "start" == dm == Bm ? Hm.left - Am : Hm.right - (mm.right - mm.left) + Am) - mm.left, Rm || lm)
                  if (bm) Lm.scrollBy(Rm, lm);
                  else {
                    let mm = 0,
                      Um = 0;
                    if (lm) {
                      let mm = Fm.scrollTop;
                      Fm.scrollTop += lm / km, Um = (Fm.scrollTop - mm) * km
                    }
                    if (Rm) {
                      let Hm = Fm.scrollLeft;
                      Fm.scrollLeft += Rm / am, mm = (Fm.scrollLeft - Hm) * am
                    }
                    Hm = {
                      left: Hm.left - mm,
                      top: Hm.top - Um,
                      right: Hm.right - mm,
                      bottom: Hm.bottom - Um
                    }, mm && Math.abs(mm - Rm) < 1 && (dm = "nearest"), Um && Math.abs(Um - lm) < 1 && (xm = "nearest")
                  } if (bm) break;
                (Hm.top < mm.top || Hm.bottom > mm.bottom || Hm.left < mm.left || Hm.right > mm.right) && (Hm = {
                  left: Math.max(Hm.left, mm.left),
                  right: Math.min(Hm.right, mm.right),
                  top: Math.max(Hm.top, mm.top),
                  bottom: Math.min(Hm.bottom, mm.bottom)
                }), Fm = Fm.assignedSlot || Fm.parentNode
              } else {
                if (11 != Fm.nodeType) break;
                Fm = Fm.host
              }
          }(this.view.scrollDOM, Dm, dm.head < dm.anchor ? -1 : 1, mm.x, mm.y, Math.max(Math.min(mm.xMargin, Bm), -Bm), Math.max(Math.min(mm.yMargin, Pm), -Pm), this.view.textDirection == FH.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (xm.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || xm.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let mm = this.view.docView.lineAt(dm.head, 1);
          mm && mm.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(mm) {
        let Hm = mm => mm.isWidget() || mm.children.some(Hm);
        return Hm(this.tile.resolveBlock(mm, 1).tile)
      }
      destroy() {
        TU(this.tile)
      }
    }

    function TU(mm, Hm) {
      let Um = null === Hm || void 0 === Hm ? void 0 : Hm.get(mm);
      if (1 != Um) {
        null == Um && mm.destroy();
        for (let Um of mm.children) TU(Um, Hm)
      }
    }

    function eU(mm, Hm) {
      let Um = mm.observer.selectionRange;
      if (!Um.focusNode) return null;
      let dm = BH(Um.focusNode, Um.focusOffset),
        xm = PH(Um.focusNode, Um.focusOffset),
        Am = dm || xm;
      if (xm && dm && xm.node != dm.node) {
        let Hm = aU.get(xm.node);
        if (!Hm || Hm.isText() && Hm.text != xm.node.nodeValue) Am = xm;
        else if (mm.docView.lastCompositionAfterCursor) {
          let mm = aU.get(dm.node);
          !mm || mm.isText() && mm.text != dm.node.nodeValue || (Am = xm)
        }
      }
      if (mm.docView.lastCompositionAfterCursor = Am != dm, !Am) return null;
      let Dm = Hm - Am.offset;
      return {
        from: Dm,
        to: Dm + Am.node.nodeValue.length,
        node: Am.node
      }
    }
    let SU = class {
      constructor() {
        this.changes = []
      }
      compareRange(mm, Hm) {
        Tm(mm, Hm, this.changes)
      }
      comparePoint(mm, Hm) {
        Tm(mm, Hm, this.changes)
      }
      boundChange(mm) {
        Tm(mm, mm, this.changes)
      }
    };
    class rU {
      constructor() {
        this.changes = []
      }
      compareRange(mm, Hm) {
        Tm(mm, Hm, this.changes)
      }
      comparePoint() {}
      boundChange(mm) {
        Tm(mm, mm, this.changes)
      }
    }
    class gU extends Zm {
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

    function yU(mm, Hm, Um) {
      let dm = mm.lineBlockAt(Hm);
      if (Array.isArray(dm.type)) {
        let mm;
        for (let xm of dm.type) {
          if (xm.from > Hm) break;
          if (!(xm.to < Hm)) {
            if (xm.from < Hm && xm.to > Hm) return xm;
            mm && (xm.type != Cm.Text || mm.type == xm.type && !(Um < 0 ? xm.from < Hm : xm.to > Hm)) || (mm = xm)
          }
        }
        return mm || dm
      }
      return dm
    }

    function EU(mm, Hm, Um, dm) {
      let xm = mm.state.doc.lineAt(Hm.head),
        Am = mm.bidiSpans(xm),
        Dm = mm.textDirectionAt(xm.from);
      for (let Bm = Hm, Pm = null;;) {
        let Hm = tH(xm, Am, Dm, Bm, Um),
          Lm = XH;
        if (!Hm) {
          if (xm.number == (Um ? mm.state.doc.lines : 1)) return Bm;
          Lm = "\n", xm = mm.state.doc.line(xm.number + (Um ? 1 : -1)), Am = mm.bidiSpans(xm), Hm = mm.visualLineSide(xm, !Um)
        }
        if (Pm) {
          if (!Pm(Lm)) return Bm
        } else {
          if (!dm) return Hm;
          Pm = dm(Lm)
        }
        Bm = Hm
      }
    }

    function VU(mm, Hm, Um) {
      for (;;) {
        let dm = 0;
        for (let xm of mm) xm.between(Hm - 1, Hm + 1, ((mm, xm, Am) => {
          if (Hm > mm && Hm < xm) {
            let Am = dm || Um || (Hm - mm < xm - Hm ? -1 : 1);
            Hm = Am < 0 ? mm : xm, dm = Am
          }
        }));
        if (!dm) return Hm
      }
    }

    function WU(mm, Hm) {
      let Um = null;
      for (let xm = 0; xm < Hm.ub.length; xm++) {
        let Am = Hm.ub[xm],
          Dm = null;
        if (Am.empty) {
          let Hm = VU(mm, Am.from, 0);
          Hm != Am.from && (Dm = dm.j.cursor(Hm, -1))
        } else {
          let Hm = VU(mm, Am.from, -1),
            Um = VU(mm, Am.to, 1);
          Hm == Am.from && Um == Am.to || (Dm = dm.j.range(Am.from == Am.anchor ? Hm : Um, Am.from == Am.head ? Hm : Um))
        }
        Dm && (Um || (Um = Hm.ub.slice()), Um[xm] = Dm)
      }
      return Um ? dm.j.create(Um, Hm.mainIndex) : Hm
    }

    function OU(mm, Hm, Um) {
      let xm = VU(mm.state.facet(xU).map((Hm => Hm(mm))), Um.from, Hm.head > Um.from ? -1 : 1);
      return xm == Um.from ? Um : dm.j.cursor(xm, xm < Um.from ? 1 : -1)
    }
    class fU {
      constructor(mm, Hm) {
        this.pos = mm, this.assoc = Hm
      }
    }

    function GU(mm, Hm, Um, xm) {
      let Am, Dm = mm.contentDOM.getBoundingClientRect(),
        Bm = Dm.top + mm.viewState.paddingTop,
        {
          x: Pm,
          y: Lm
        } = Hm,
        Fm = Lm - Bm;
      for (;;) {
        if (Fm < 0) return new fU(0, 1);
        if (Fm > mm.viewState.docHeight) return new fU(mm.state.doc.length, -1);
        if (Am = mm.elementAtHeight(Fm), null == xm) break;
        if (Am.type == Cm.Text) {
          if (xm < 0 ? Am.to < mm.viewport.from : Am.from > mm.viewport.to) break;
          let Hm = mm.docView.coordsAt(xm < 0 ? Am.from : Am.to, xm > 0 ? -1 : 1);
          if (Hm && (xm < 0 ? Hm.top <= Fm + Bm : Hm.bottom >= Fm + Bm)) break
        }
        let Hm = mm.viewState.heightOracle.textHeight / 2;
        Fm = xm > 0 ? Am.bottom + Hm : Am.top - Hm
      }
      if (mm.viewport.from >= Am.to || mm.viewport.to <= Am.from) {
        if (Um) return null;
        if (Am.type == Cm.Text) {
          let Hm = function(mm, Hm, Um, xm, Am) {
            let Dm = Math.round((xm - Hm.left) * mm.defaultCharacterWidth);
            if (mm.lineWrapping && Um.height > 1.5 * mm.defaultLineHeight) {
              let Hm = mm.viewState.heightOracle.textHeight;
              Dm += Math.floor((Am - Um.top - .5 * (mm.defaultLineHeight - Hm)) / Hm) * mm.viewState.heightOracle.lineLength
            }
            let Bm = mm.state.sliceDoc(Um.from, Um.to);
            return Um.from + (0, dm.bb)(Bm, Dm, mm.state.tabSize)
          }(mm, Dm, Am, Pm, Lm);
          return new fU(Hm, Hm == Am.from ? 1 : -1)
        }
      }
      if (Am.type != Cm.Text) return Fm < (Am.top + Am.bottom) / 2 ? new fU(Am.from, 1) : new fU(Am.to, -1);
      let hm = mm.docView.lineAt(Am.from, 2);
      return hm && hm.length == Am.length || (hm = mm.docView.lineAt(Am.from, -2)), new wU(mm, Pm, Lm, mm.textDirectionAt(Am.from)).scanTile(hm, Am.from)
    }
    class wU {
      constructor(mm, Hm, Um, dm) {
        this.view = mm, this.x = Hm, this.y = Um, this.baseDir = dm, this.line = null, this.spans = null
      }
      bidiSpansAt(mm) {
        return (!this.line || this.line.from > mm || this.line.to < mm) && (this.line = this.view.state.doc.lineAt(mm), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(mm, Hm) {
        let {
          line: Um,
          spans: dm
        } = this.bidiSpansAt(mm);
        return dm[pH.find(dm, mm - Um.from, -1, Hm)].level == this.baseDir
      }
      dirAt(mm, Hm) {
        let {
          line: Um,
          spans: dm
        } = this.bidiSpansAt(mm);
        return dm[pH.find(dm, mm - Um.from, -1, Hm)].dir
      }
      bidiIn(mm, Hm) {
        let {
          spans: Um,
          line: dm
        } = this.bidiSpansAt(mm);
        return Um.length > 1 || Um.length && (Um[0].level != this.baseDir || Um[0].to + dm.from < Hm)
      }
      scan(mm, Hm) {
        let Um, dm, xm, Am = 0,
          Dm = mm.length - 1,
          Bm = new Set,
          Pm = this.bidiIn(mm[0], mm[Dm]),
          Lm = -1,
          Fm = 1e9;
        mm: for (; Am < Dm;) {
          let hm = Dm - Am,
            bm = Am + Dm >> 1;
          Hm: if (Bm.has(bm)) {
            let mm = Am + Math.floor(Math.random() * hm);
            for (let Hm = 0; Hm < hm; Hm++) {
              if (!Bm.has(mm)) {
                bm = mm;
                break Hm
              }
              mm++, mm == Dm && (mm = Am)
            }
            break mm
          } Bm.add(bm);
          let am = Hm(bm);
          if (am)
            for (let Hm = 0; Hm < am.length; Hm++) {
              let Bm = am[Hm],
                hm = 0;
              if (!(0 == Bm.width && am.length > 1)) {
                if (Bm.bottom < this.y)(!Um || Um.bottom < Bm.bottom) && (Um = Bm), hm = 1;
                else if (Bm.top > this.y)(!dm || dm.top > Bm.top) && (dm = Bm), hm = -1;
                else {
                  let mm = Bm.left > this.x ? this.x - Bm.left : Bm.right < this.x ? this.x - Bm.right : 0,
                    Hm = Math.abs(mm);
                  Hm < Fm && (Lm = bm, Fm = Hm, xm = Bm), mm && (hm = mm < 0 == (this.baseDir == FH.LTR) ? -1 : 1)
                } - 1 != hm || Pm && !this.baseDirAt(mm[bm], 1) ? 1 != hm || Pm && !this.baseDirAt(mm[bm + 1], -1) || (Am = bm + 1) : Dm = bm
              }
            }
        }
        if (!xm) {
          let xm = Um && (!dm || this.y - Um.bottom < dm.top - this.y) ? Um : dm;
          return this.y = (xm.top + xm.bottom) / 2, this.scan(mm, Hm)
        }
        if (Fm) {
          if (Um && Um.bottom > xm.top) return this.y = Um.bottom - 1, this.scan(mm, Hm);
          if (dm && dm.top < xm.bottom) return this.y = dm.top + 1, this.scan(mm, Hm)
        }
        let hm = (Pm ? this.dirAt(mm[Lm], 1) : this.baseDir) == FH.LTR;
        return {
          i: Lm,
          after: this.x > (xm.left + xm.right) / 2 == hm
        }
      }
      scanText(mm, Hm) {
        let Um = [];
        for (let Am = 0; Am < mm.length; Am = (0, dm._)(mm.text, Am)) Um.push(Hm + Am);
        Um.push(Hm + mm.length);
        let xm = this.scan(Um, (dm => {
          let xm = Um[dm] - Hm,
            Am = Um[dm + 1] - Hm;
          return xH(mm.dom, xm, Am).getClientRects()
        }));
        return xm.after ? new fU(Um[xm.i + 1], -1) : new fU(Um[xm.i], 1)
      }
      scanTile(mm, Hm) {
        if (!mm.length) return new fU(Hm, 1);
        if (1 == mm.children.length) {
          let Um = mm.children[0];
          if (Um.isText()) return this.scanText(Um, Hm);
          if (Um.isComposite()) return this.scanTile(Um, Hm)
        }
        let Um = [Hm];
        for (let Dm = 0, Bm = Hm; Dm < mm.children.length; Dm++) Um.push(Bm += mm.children[Dm].length);
        let dm = this.scan(Um, (Hm => {
            let Um = mm.children[Hm];
            return 48 & Um.flags ? null : (1 == Um.dom.nodeType ? Um.dom : xH(Um.dom, 0, Um.length)).getClientRects()
          })),
          xm = mm.children[dm.i],
          Am = Um[dm.i];
        return xm.isText() ? this.scanText(xm, Am) : xm.isComposite() ? this.scanTile(xm, Am) : dm.after ? new fU(Um[dm.i + 1], -1) : new fU(Am, 1)
      }
    }
    const YU = "\uffff";
    class iU {
      constructor(mm, Hm) {
        this.points = mm, this.view = Hm, this.text = "", this.lineSeparator = Hm.state.facet(dm.m.lineSeparator)
      }
      append(mm) {
        this.text += mm
      }
      lineBreak() {
        this.text += YU
      }
      readRange(mm, Hm) {
        if (!mm) return this;
        let Um = mm.parentNode;
        for (let dm = mm;;) {
          this.findPointBefore(Um, dm);
          let mm = this.text.length;
          this.readNode(dm);
          let xm = aU.get(dm),
            Am = dm.nextSibling;
          if (Am == Hm) {
            (null === xm || void 0 === xm ? void 0 : xm.breakAfter) && !Am && Um != this.view.contentDOM && this.lineBreak();
            break
          }
          let Dm = aU.get(Am);
          (xm && Dm ? xm.breakAfter : (xm ? xm.breakAfter : Wm(dm)) || Wm(Am) && ("BR" != dm.nodeName || (null === xm || void 0 === xm ? void 0 : xm.isWidget())) && this.text.length > mm) && !Hd(Am, Hm) && this.lineBreak(), dm = Am
        }
        return this.findPointBefore(Um, Hm), this
      }
      readTextNode(mm) {
        let Hm = mm.nodeValue;
        for (let Um of this.points) Um.node == mm && (Um.pos = this.text.length + Math.min(Um.offset, Hm.length));
        for (let Um = 0, dm = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let xm, Am = -1,
            Dm = 1;
          if (this.lineSeparator ? (Am = Hm.indexOf(this.lineSeparator, Um), Dm = this.lineSeparator.length) : (xm = dm.exec(Hm)) && (Am = xm.index, Dm = xm[0].length), this.append(Hm.slice(Um, Am < 0 ? Hm.length : Am)), Am < 0) break;
          if (this.lineBreak(), Dm > 1)
            for (let Hm of this.points) Hm.node == mm && Hm.pos > this.text.length && (Hm.pos -= Dm - 1);
          Um = Am + Dm
        }
      }
      readNode(mm) {
        let Hm = aU.get(mm),
          Um = Hm && Hm.overrideDOMText;
        if (null != Um) {
          this.findPointInside(mm, Um.length);
          for (let mm = Um.iter(); !mm.next().done;) mm.lineBreak ? this.lineBreak() : this.append(mm.value)
        } else 3 == mm.nodeType ? this.readTextNode(mm) : "BR" == mm.nodeName ? mm.nextSibling && this.lineBreak() : 1 == mm.nodeType && this.readRange(mm.firstChild, null)
      }
      findPointBefore(mm, Hm) {
        for (let Um of this.points) Um.node == mm && mm.childNodes[Um.offset] == Hm && (Um.pos = this.text.length)
      }
      findPointInside(mm, Hm) {
        for (let Um of this.points)(3 == mm.nodeType ? Um.node == mm : mm.contains(Um.node)) && (Um.pos = this.text.length + (md(mm, Um.node, Um.offset) ? Hm : 0))
      }
    }

    function md(mm, Hm, Um) {
      for (;;) {
        if (!Hm || Um < fm(Hm)) return !1;
        if (Hm == mm) return !0;
        Um = Vm(Hm) + 1, Hm = Hm.parentNode
      }
    }

    function Hd(mm, Hm) {
      let Um;
      for (; mm != Hm && mm; mm = mm.nextSibling) {
        let Hm = aU.get(mm);
        if (!(null === Hm || void 0 === Hm ? void 0 : Hm.isWidget())) return !1;
        Hm && (Um || (Um = [])).push(Hm)
      }
      if (Um)
        for (let dm of Um) {
          let mm = dm.overrideDOMText;
          if (null === mm || void 0 === mm ? void 0 : mm.length) return !1
        }
      return !0
    }
    class Ud {
      constructor(mm, Hm) {
        this.node = mm, this.offset = Hm, this.pos = -1
      }
    }
    class dd {
      constructor(mm, Hm, Um, xm) {
        this.typeOver = xm, this.bounds = null, this.text = "", this.domChanged = Hm > -1;
        let {
          impreciseHead: Am,
          impreciseAnchor: Dm
        } = mm.docView, Bm = mm.state.selection;
        if (mm.state.readOnly && Hm > -1) this.newSel = null;
        else if (Hm > -1 && (this.bounds = xd(mm.docView.tile, Hm, Um, 0))) {
          let Hm = Am || Dm ? [] : function(mm) {
              let Hm = [];
              if (mm.root.activeElement != mm.contentDOM) return Hm;
              let {
                anchorNode: Um,
                anchorOffset: dm,
                focusNode: xm,
                focusOffset: Am
              } = mm.observer.selectionRange;
              Um && (Hm.push(new Ud(Um, dm)), xm == Um && Am == dm || Hm.push(new Ud(xm, Am)));
              return Hm
            }(mm),
            Um = new iU(Hm, mm);
          Um.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Um.text, this.newSel = function(mm, Hm) {
            if (0 == mm.length) return null;
            let Um = mm[0].pos,
              xm = 2 == mm.length ? mm[1].pos : Um;
            return Um > -1 && xm > -1 ? dm.j.single(Um + Hm, xm + Hm) : null
          }(Hm, this.bounds.from)
        } else {
          let Hm = mm.observer.selectionRange,
            Um = Am && Am.node == Hm.focusNode && Am.offset == Hm.focusOffset || !rm(mm.contentDOM, Hm.focusNode) ? Bm.main.head : mm.docView.posFromDOM(Hm.focusNode, Hm.focusOffset),
            xm = Dm && Dm.node == Hm.anchorNode && Dm.offset == Hm.anchorOffset || !rm(mm.contentDOM, Hm.anchorNode) ? Bm.main.anchor : mm.docView.posFromDOM(Hm.anchorNode, Hm.anchorOffset),
            Pm = mm.viewport;
          if ((Qm.ios || Qm.chrome) && Bm.main.empty && Um != xm && (Pm.from > 0 || Pm.to < mm.state.doc.length)) {
            let Hm = Math.min(Um, xm),
              dm = Math.max(Um, xm),
              Am = Pm.from - Hm,
              Dm = Pm.to - dm;
            0 != Am && 1 != Am && 0 != Hm || 0 != Dm && -1 != Dm && dm != mm.state.doc.length || (Um = 0, xm = mm.state.doc.length)
          }
          if (mm.inputState.composing > -1 && Bm.ub.length > 1) this.newSel = Bm.replaceRange(dm.j.range(xm, Um));
          else if (mm.lineWrapping && xm == Um && (!Bm.main.empty || Bm.main.head != Um) && mm.inputState.lastTouchTime > Date.now() - 100) {
            let Hm = mm.coordsAtPos(Um, -1),
              xm = 0;
            Hm && (xm = mm.inputState.lastTouchY <= Hm.bottom ? -1 : 1), this.newSel = dm.j.create([dm.j.cursor(Um, xm)])
          } else this.newSel = dm.j.single(xm, Um)
        }
      }
    }

    function xd(mm, Hm, Um, dm) {
      if (mm.isComposite()) {
        let xm = -1,
          Am = -1,
          Dm = -1,
          Bm = -1;
        for (let Pm = 0, Lm = dm, Fm = dm; Pm < mm.children.length; Pm++) {
          let dm = mm.children[Pm],
            hm = Lm + dm.length;
          if (Lm < Hm && hm > Um) return xd(dm, Hm, Um, Lm);
          if (hm >= Hm && -1 == xm && (xm = Pm, Am = Lm), Lm > Um && dm.dom.parentNode == mm.dom) {
            Dm = Pm, Bm = Fm;
            break
          }
          Fm = hm, Lm = hm + dm.breakAfter
        }
        return {
          from: Am,
          to: Bm < 0 ? dm + mm.length : Bm,
          startDOM: (xm ? mm.children[xm - 1].dom.nextSibling : null) || mm.dom.firstChild,
          endDOM: Dm < mm.children.length && Dm >= 0 ? mm.children[Dm].dom : null
        }
      }
      return mm.isText() ? {
        from: dm,
        to: dm + mm.length,
        startDOM: mm.dom,
        endDOM: mm.dom.nextSibling
      } : null
    }

    function Ad(mm, Hm) {
      let Um, {
          newSel: xm
        } = Hm,
        {
          state: Am
        } = mm,
        Dm = Am.selection.main,
        Bm = mm.inputState.lastKeyTime > Date.now() - 100 ? mm.inputState.lastKeyCode : -1;
      if (Hm.bounds) {
        let {
          from: mm,
          to: xm
        } = Hm.bounds, Pm = Dm.from, Lm = null;
        (8 === Bm || Qm.android && Hm.text.length < xm - mm) && (Pm = Dm.to, Lm = "end");
        let Fm, hm, bm = Am.doc.sliceString(mm, xm, YU);
        !Dm.empty && Dm.from >= mm && Dm.to <= xm && (Hm.typeOver || bm != Hm.text) && bm.slice(0, Dm.from - mm) == Hm.text.slice(0, Dm.from - mm) && bm.slice(Dm.to - mm) == Hm.text.slice(Fm = Hm.text.length - (bm.length - (Dm.to - mm))) ? Um = {
          from: Dm.from,
          to: Dm.to,
          insert: dm.I.of(Hm.text.slice(Dm.from - mm, Fm).split(YU))
        } : (hm = Bd(bm, Hm.text, Pm - mm, Lm)) && (Qm.chrome && 13 == Bm && hm.toB == hm.from + 2 && Hm.text.slice(hm.from, hm.toB) == YU + YU && hm.toB--, Um = {
          from: mm + hm.from,
          to: mm + hm.toA,
          insert: dm.I.of(Hm.text.slice(hm.from, hm.toB).split(YU))
        })
      } else xm && (!mm.hasFocus && Am.facet(OH) || Pd(xm, Dm)) && (xm = null);
      if (!Um && !xm) return !1;
      if ((Qm.mac || Qm.android) && Um && Um.from == Um.to && Um.from == Dm.head - 1 && /^\. ?$/.test(Um.insert.toString()) && "off" == mm.contentDOM.getAttribute("autocorrect") ? (xm && 2 == Um.insert.length && (xm = dm.j.single(xm.main.anchor - 1, xm.main.head - 1)), Um = {
          from: Um.from,
          to: Um.to,
          insert: dm.I.of([Um.insert.toString().replace(".", " ")])
        }) : Am.doc.lineAt(Dm.from).to < Dm.to && mm.docView.lineHasWidget(Dm.to) && mm.inputState.insertingTextAt > Date.now() - 50 ? Um = {
          from: Dm.from,
          to: Dm.to,
          insert: Am.toText(mm.inputState.insertingText)
        } : Qm.chrome && Um && Um.from == Um.to && Um.from == Dm.head && "\n " == Um.insert.toString() && mm.lineWrapping && (xm && (xm = dm.j.single(xm.main.anchor - 1, xm.main.head - 1)), Um = {
          from: Dm.from,
          to: Dm.to,
          insert: dm.I.of([" "])
        }), Um) return Dd(mm, Um, xm, Bm);
      if (xm && !Pd(xm, Dm)) {
        let Hm = !1,
          Um = "select";
        return mm.inputState.lastSelectionTime > Date.now() - 50 && ("select" == mm.inputState.lastSelectionOrigin && (Hm = !0), Um = mm.inputState.lastSelectionOrigin, "select.pointer" == Um && (xm = WU(Am.facet(xU).map((Hm => Hm(mm))), xm))), mm.dispatch({
          selection: xm,
          scrollIntoView: Hm,
          userEvent: Um
        }), !0
      }
      return !1
    }

    function Dd(mm, Hm, Um) {
      let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Qm.ios && mm.inputState.flushIOSKey(Hm)) return !0;
      let Am = mm.state.selection.main;
      if (Qm.android && (Hm.to == Am.to && (Hm.from == Am.from || Hm.from == Am.from - 1 && " " == mm.state.sliceDoc(Hm.from, Am.from)) && 1 == Hm.insert.length && 2 == Hm.insert.lines && AH(mm.contentDOM, "Enter", 13) || (Hm.from == Am.from - 1 && Hm.to == Am.to && 0 == Hm.insert.length || 8 == xm && Hm.insert.length < Hm.to - Hm.from && Hm.to > Am.head) && AH(mm.contentDOM, "Backspace", 8) || Hm.from == Am.from && Hm.to == Am.to + 1 && 0 == Hm.insert.length && AH(mm.contentDOM, "Delete", 46))) return !0;
      let Dm, Bm = Hm.insert.toString();
      mm.inputState.composing >= 0 && mm.inputState.composing++;
      let Pm = () => Dm || (Dm = function(mm, Hm, Um) {
        let xm, Am = mm.state,
          Dm = Am.selection.main,
          Bm = -1;
        if (Hm.from == Hm.to && Hm.from < Dm.from || Hm.from > Dm.to) {
          let Um = Hm.from < Dm.from ? -1 : 1,
            dm = Um < 0 ? Dm.from : Dm.to,
            xm = VU(Am.facet(xU).map((Hm => Hm(mm))), dm, Um);
          Hm.from == xm && (Bm = xm)
        }
        if (Bm > -1) xm = {
          changes: Hm,
          selection: dm.j.cursor(Hm.from + Hm.insert.length, -1)
        };
        else if (Hm.from >= Dm.from && Hm.to <= Dm.to && Hm.to - Hm.from >= (Dm.to - Dm.from) / 3 && (!Um || Um.main.empty && Um.main.from == Hm.from + Hm.insert.length) && mm.inputState.composing < 0) {
          let Um = Dm.from < Hm.from ? Am.sliceDoc(Dm.from, Hm.from) : "",
            dm = Dm.to > Hm.to ? Am.sliceDoc(Hm.to, Dm.to) : "";
          xm = Am.replaceSelection(mm.state.toText(Um + Hm.insert.sliceString(0, void 0, mm.state.lineBreak) + dm))
        } else {
          let Bm = Am.changes(Hm),
            Pm = Um && Um.main.to <= Bm.newLength ? Um.main : void 0;
          if (Am.selection.ub.length > 1 && (mm.inputState.composing >= 0 || mm.inputState.compositionPendingChange) && Hm.to <= Dm.to + 10 && Hm.to >= Dm.to - 10) {
            let Lm, Fm = mm.state.sliceDoc(Hm.from, Hm.to),
              hm = Um && eU(mm, Um.main.head);
            if (hm) {
              let mm = Hm.insert.length - (Hm.to - Hm.from);
              Lm = {
                from: hm.from,
                to: hm.to - mm
              }
            } else Lm = mm.state.doc.lineAt(Dm.head);
            let bm = Dm.to - Hm.to;
            xm = Am.changeByRange((Um => {
              if (Um.from == Dm.from && Um.to == Dm.to) return {
                changes: Bm,
                range: Pm || Um.map(Bm)
              };
              let xm = Um.to - bm,
                hm = xm - Fm.length;
              if (mm.state.sliceDoc(hm, xm) != Fm || xm >= Lm.from && hm <= Lm.to) return {
                range: Um
              };
              let am = Am.changes({
                  from: hm,
                  to: xm,
                  insert: Hm.insert
                }),
                km = Um.to - Dm.to;
              return {
                changes: am,
                range: Pm ? dm.j.range(Math.max(0, Pm.anchor + km), Math.max(0, Pm.head + km)) : Um.map(am)
              }
            }))
          } else xm = {
            changes: Bm,
            selection: Pm && Am.selection.replaceRange(Pm)
          }
        }
        let Pm = "input.type";
        (mm.composing || mm.inputState.compositionPendingChange && mm.inputState.compositionEndedAt > Date.now() - 50) && (mm.inputState.compositionPendingChange = !1, Pm += ".compose", mm.inputState.compositionFirstChange && (Pm += ".start", mm.inputState.compositionFirstChange = !1));
        return Am.update(xm, {
          userEvent: Pm,
          scrollIntoView: !0
        })
      }(mm, Hm, Um));
      return mm.state.facet(JH).some((Um => Um(mm, Hm.from, Hm.to, Bm, Pm))) || mm.dispatch(Pm()), !0
    }

    function Bd(mm, Hm, Um, dm) {
      let xm = Math.min(mm.length, Hm.length),
        Am = 0;
      for (; Am < xm && mm.charCodeAt(Am) == Hm.charCodeAt(Am);) Am++;
      if (Am == xm && mm.length == Hm.length) return null;
      let Dm = mm.length,
        Bm = Hm.length;
      for (; Dm > 0 && Bm > 0 && mm.charCodeAt(Dm - 1) == Hm.charCodeAt(Bm - 1);) Dm--, Bm--;
      if ("end" == dm) {
        Um -= Dm + Math.max(0, Am - Math.min(Dm, Bm)) - Am
      }
      if (Dm < Am && mm.length < Hm.length) {
        Am -= Um <= Am && Um >= Dm ? Am - Um : 0, Bm = Am + (Bm - Dm), Dm = Am
      } else if (Bm < Am) {
        Am -= Um <= Am && Um >= Bm ? Am - Um : 0, Dm = Am + (Dm - Bm), Bm = Am
      }
      return {
        from: Am,
        toA: Dm,
        toB: Bm
      }
    }

    function Pd(mm, Hm) {
      return Hm.head == mm.main.head && Hm.anchor == mm.main.anchor
    }
    class Ld {
      setSelectionOrigin(mm) {
        this.lastSelectionOrigin = mm, this.lastSelectionTime = Date.now()
      }
      constructor(mm) {
        this.view = mm, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = mm.hasFocus, Qm.safari && mm.contentDOM.addEventListener("input", (() => null)), Qm.gecko && function(mm) {
          zd.has(mm) || (zd.add(mm), mm.addEventListener("copy", (() => {})), mm.addEventListener("cut", (() => {})))
        }(mm.contentDOM.ownerDocument)
      }
      handleEvent(mm) {
        (function(mm, Hm) {
          if (!Hm.bubbles) return !0;
          if (Hm.defaultPrevented) return !1;
          for (let Um, dm = Hm.target; dm != mm.contentDOM; dm = dm.parentNode)
            if (!dm || 11 == dm.nodeType || (Um = aU.get(dm)) && Um.isWidget() && !Um.isHidden && Um.widget.ignoreEvent(Hm)) return !1;
          return !0
        })(this.view, mm) && !this.ignoreDuringComposition(mm) && ("keydown" == mm.type && this.keydown(mm) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(mm.type, mm))) : this.runHandlers(mm.type, mm)))
      }
      runHandlers(mm, Hm) {
        let Um = this.handlers[mm];
        if (Um) {
          for (let mm of Um.observers) mm(this.view, Hm);
          for (let mm of Um.handlers) {
            if (Hm.defaultPrevented) break;
            if (mm(this.view, Hm)) {
              Hm.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(mm) {
        let Hm = hd(mm),
          Um = this.handlers,
          dm = this.view.contentDOM;
        for (let xm in Hm)
          if ("scroll" != xm) {
            let mm = !Hm[xm].handlers.length,
              Am = Um[xm];
            Am && mm != !Am.handlers.length && (dm.removeEventListener(xm, this.handleEvent), Am = null), Am || dm.addEventListener(xm, this.handleEvent, {
              passive: mm
            })
          } for (let xm in Um) "scroll" == xm || Hm[xm] || dm.removeEventListener(xm, this.handleEvent);
        this.handlers = Hm
      }
      keydown(mm) {
        if (this.lastKeyCode = mm.keyCode, this.lastKeyTime = Date.now(), 9 == mm.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != mm.keyCode && Rd.indexOf(mm.keyCode) < 0 && (this.tabFocusMode = -1), Qm.android && Qm.chrome && !mm.synthetic && (13 == mm.keyCode || 8 == mm.keyCode)) return this.view.observer.delayAndroidKey(mm.key, mm.keyCode), !0;
        let Hm;
        return !Qm.ios || mm.synthetic || mm.altKey || mm.metaKey || mm.shiftKey || !((Hm = bd.find((Hm => Hm.keyCode == mm.keyCode))) && !mm.ctrlKey || kd.indexOf(mm.key) > -1 && mm.ctrlKey) ? (229 != mm.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Hm || mm, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(mm) {
        let Hm = this.pendingIOSKey;
        return !!Hm && (!("Enter" == Hm.key && mm && mm.from < mm.to && /^\S+$/.test(mm.insert.toString())) && (this.pendingIOSKey = void 0, AH(this.view.contentDOM, Hm.key, Hm.keyCode, Hm instanceof KeyboardEvent ? Hm : void 0)))
      }
      ignoreDuringComposition(mm) {
        return !(!/^key/.test(mm.type) || mm.synthetic) && (this.composing > 0 || !!(Qm.safari && !Qm.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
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

    function Fd(mm, Hm) {
      return (Um, dm) => {
        try {
          return Hm.call(mm, dm, Um)
        } catch (xm) {
          WH(Um.state, xm)
        }
      }
    }

    function hd(mm) {
      let Hm = Object.create(null);

      function Um(mm) {
        return Hm[mm] || (Hm[mm] = {
          observers: [],
          handlers: []
        })
      }
      for (let dm of mm) {
        let mm = dm.spec,
          Hm = mm && mm.plugin.domEventHandlers,
          xm = mm && mm.plugin.domEventObservers;
        if (Hm)
          for (let Am in Hm) {
            let mm = Hm[Am];
            mm && Um(Am).handlers.push(Fd(dm.value, mm))
          }
        if (xm)
          for (let Am in xm) {
            let mm = xm[Am];
            mm && Um(Am).observers.push(Fd(dm.value, mm))
          }
      }
      for (let dm in Nd) Um(dm).handlers.push(Nd[dm]);
      for (let dm in sd) Um(dm).observers.push(sd[dm]);
      return Hm
    }
    const bd = [{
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
      kd = "dthko",
      Rd = [16, 17, 18, 20, 91, 92, 224, 225];

    function ld(mm) {
      return .7 * Math.max(0, mm) + 8
    }
    class Id {
      constructor(mm, Hm, Um, xm) {
        this.view = mm, this.startEvent = Hm, this.style = Um, this.mustSelect = xm, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = Hm, this.scrollParents = im(mm.contentDOM), this.atoms = mm.state.facet(xU).map((Hm => Hm(mm)));
        let Am = mm.contentDOM.ownerDocument;
        Am.addEventListener("mousemove", this.move = this.move.bind(this)), Am.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Hm.shiftKey, this.multiple = mm.state.facet(dm.m.allowMultipleSelections) && function(mm, Hm) {
          let Um = mm.state.facet(ZH);
          return Um.length ? Um[0](Hm) : Qm.mac ? Hm.metaKey : Hm.ctrlKey
        }(mm, Hm), this.dragging = !(! function(mm, Hm) {
          let {
            main: Um
          } = mm.state.selection;
          if (Um.empty) return !1;
          let dm = Sm(mm.root);
          if (!dm || 0 == dm.rangeCount) return !0;
          let xm = dm.getRangeAt(0).getClientRects();
          for (let Am = 0; Am < xm.length; Am++) {
            let mm = xm[Am];
            if (mm.left <= Hm.clientX && mm.right >= Hm.clientX && mm.top <= Hm.clientY && mm.bottom >= Hm.clientY) return !0
          }
          return !1
        }(mm, Hm) || 1 != td(Hm)) && null
      }
      start(mm) {
        !1 === this.dragging && this.select(mm)
      }
      move(mm) {
        if (0 == mm.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (Hm = this.startEvent, Um = mm, Math.max(Math.abs(Hm.clientX - Um.clientX), Math.abs(Hm.clientY - Um.clientY)) < 10)) return;
        var Hm, Um;
        this.select(this.lastEvent = mm);
        let dm = 0,
          xm = 0,
          Am = 0,
          Dm = 0,
          Bm = this.view.win.innerWidth,
          Pm = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Am,
          right: Bm
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Dm,
          bottom: Pm
        } = this.scrollParents.y.getBoundingClientRect());
        let Lm = PU(this.view);
        mm.clientX - Lm.left <= Am + 6 ? dm = -ld(Am - mm.clientX) : mm.clientX + Lm.right >= Bm - 6 && (dm = ld(mm.clientX - Bm)), mm.clientY - Lm.top <= Dm + 6 ? xm = -ld(Dm - mm.clientY) : mm.clientY + Lm.bottom >= Pm - 6 && (xm = ld(mm.clientY - Pm)), this.setScrollSpeed(dm, xm)
      }
      up(mm) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || mm.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let mm = this.view.contentDOM.ownerDocument;
        mm.removeEventListener("mousemove", this.move), mm.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(mm, Hm) {
        this.scrollSpeed = {
          x: mm,
          y: Hm
        }, mm || Hm ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: mm,
          y: Hm
        } = this.scrollSpeed;
        mm && this.scrollParents.x && (this.scrollParents.x.scrollLeft += mm, mm = 0), Hm && this.scrollParents.y && (this.scrollParents.y.scrollTop += Hm, Hm = 0), (mm || Hm) && this.view.win.scrollBy(mm, Hm), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(mm) {
        let {
          view: Hm
        } = this, Um = WU(this.atoms, this.style.get(mm, this.extend, this.multiple));
        !this.mustSelect && Um.eq(Hm.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Um,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(mm) {
        mm.transactions.some((mm => mm.isUserEvent("input.type"))) ? this.destroy() : this.style.update(mm) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Nd = Object.create(null),
      sd = Object.create(null),
      pd = Qm.ie && Qm.ie_version < 15 || Qm.ios && Qm.webkit_version < 604;

    function Md(mm, Hm, Um) {
      for (let dm of mm.facet(Hm)) Um = dm(Um, mm);
      return Um
    }

    function Kd(mm, Hm) {
      Hm = Md(mm.state, TH, Hm);
      let Um, {
          state: xm
        } = mm,
        Am = 1,
        Dm = xm.toText(Hm),
        Bm = Dm.lines == xm.selection.ub.length;
      if (null != Zd && xm.selection.ub.every((mm => mm.empty)) && Zd == Dm.toString()) {
        let mm = -1;
        Um = xm.changeByRange((Um => {
          let Pm = xm.doc.lineAt(Um.from);
          if (Pm.from == mm) return {
            range: Um
          };
          mm = Pm.from;
          let Lm = xm.toText((Bm ? Dm.line(Am++).text : Hm) + xm.lineBreak);
          return {
            changes: {
              from: Pm.from,
              insert: Lm
            },
            range: dm.j.cursor(Um.from + Lm.length)
          }
        }))
      } else Um = Bm ? xm.changeByRange((mm => {
        let Hm = Dm.line(Am++);
        return {
          changes: {
            from: mm.from,
            to: mm.to,
            insert: Hm.text
          },
          range: dm.j.cursor(mm.from + Hm.length)
        }
      })) : xm.replaceSelection(Dm);
      mm.dispatch(Um, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function Qd(mm, Hm, Um, xm) {
      if (1 == xm) return dm.j.cursor(Hm, Um);
      if (2 == xm) return function(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          xm = mm.charCategorizer(Hm),
          Am = mm.doc.lineAt(Hm),
          Dm = Hm - Am.from;
        if (0 == Am.length) return dm.j.cursor(Hm);
        0 == Dm ? Um = 1 : Dm == Am.length && (Um = -1);
        let Bm = Dm,
          Pm = Dm;
        Um < 0 ? Bm = (0, dm._)(Am.text, Dm, !1) : Pm = (0, dm._)(Am.text, Dm);
        let Lm = xm(Am.text.slice(Bm, Pm));
        for (; Bm > 0;) {
          let mm = (0, dm._)(Am.text, Bm, !1);
          if (xm(Am.text.slice(mm, Bm)) != Lm) break;
          Bm = mm
        }
        for (; Pm < Am.length;) {
          let mm = (0, dm._)(Am.text, Pm);
          if (xm(Am.text.slice(Pm, mm)) != Lm) break;
          Pm = mm
        }
        return dm.j.range(Bm + Am.from, Pm + Am.from)
      }(mm.state, Hm, Um);
      {
        let xm = mm.docView.lineAt(Hm, Um),
          Am = mm.state.doc.lineAt(xm ? xm.posAtEnd : Hm),
          Dm = xm ? xm.posAtStart : Am.from,
          Bm = xm ? xm.posAtEnd : Am.to;
        return Bm < mm.state.doc.length && Bm == Am.to && Bm++, dm.j.range(Dm, Bm)
      }
    }
    sd.scroll = mm => {
      mm.inputState.lastScrollTop = mm.scrollDOM.scrollTop, mm.inputState.lastScrollLeft = mm.scrollDOM.scrollLeft
    }, sd.wheel = sd.mousewheel = mm => {
      mm.inputState.lastWheelEvent = Date.now()
    }, Nd.keydown = (mm, Hm) => (mm.inputState.setSelectionOrigin("select"), 27 == Hm.keyCode && 0 != mm.inputState.tabFocusMode && (mm.inputState.tabFocusMode = Date.now() + 2e3), !1), sd.touchstart = (mm, Hm) => {
      let Um = mm.inputState,
        dm = Hm.targetTouches[0];
      Um.lastTouchTime = Date.now(), dm && (Um.lastTouchX = dm.clientX, Um.lastTouchY = dm.clientY), Um.setSelectionOrigin("select.pointer")
    }, sd.touchmove = mm => {
      mm.inputState.setSelectionOrigin("select.pointer")
    }, Nd.mousedown = (mm, Hm) => {
      if (mm.observer.flush(), mm.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Um = null;
      for (let dm of mm.state.facet(nH))
        if (Um = dm(mm, Hm), Um) break;
      if (Um || 0 != Hm.button || (Um = function(mm, Hm) {
          let Um = mm.posAndSideAtCoords({
              x: Hm.clientX,
              y: Hm.clientY
            }, !1),
            xm = td(Hm),
            Am = mm.state.selection;
          return {
            update(mm) {
              mm.docChanged && (Um.pos = mm.changes.mapPos(Um.pos), Am = Am.map(mm.changes))
            },
            get(Hm, Dm, Bm) {
              let Pm, Lm = mm.posAndSideAtCoords({
                  x: Hm.clientX,
                  y: Hm.clientY
                }, !1),
                Fm = Qd(mm, Lm.pos, Lm.assoc, xm);
              if (Um.pos != Lm.pos && !Dm) {
                let Hm = Qd(mm, Um.pos, Um.assoc, xm),
                  Am = Math.min(Hm.from, Fm.from),
                  Dm = Math.max(Hm.to, Fm.to);
                Fm = Am < Fm.from ? dm.j.range(Am, Dm, Fm.assoc) : dm.j.range(Dm, Am, Fm.assoc)
              }
              return Dm ? Am.replaceRange(Am.main.extend(Fm.from, Fm.to, Fm.assoc)) : Bm && 1 == xm && Am.ub.length > 1 && (Pm = function(mm, Hm) {
                for (let Um = 0; Um < mm.ub.length; Um++) {
                  let {
                    from: xm,
                    to: Am
                  } = mm.ub[Um];
                  if (xm <= Hm && Am >= Hm) return dm.j.create(mm.ub.slice(0, Um).concat(mm.ub.slice(Um + 1)), mm.mainIndex == Um ? 0 : mm.mainIndex - (mm.mainIndex > Um ? 1 : 0))
                }
                return null
              }(Am, Lm.pos)) ? Pm : Bm ? Am.addRange(Fm) : dm.j.create([Fm])
            }
          }
        }(mm, Hm)), Um) {
        let dm = !mm.hasFocus;
        mm.inputState.startMouseSelection(new Id(mm, Hm, Um, dm)), dm && mm.observer.ignore((() => {
          dH(mm.contentDOM);
          let Hm = mm.root.activeElement;
          Hm && !Hm.contains(mm.contentDOM) && Hm.blur()
        }));
        let xm = mm.inputState.mouseSelection;
        if (xm) return xm.start(Hm), !1 === xm.dragging
      } else mm.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const qd = Qm.ie && Qm.ie_version <= 11;
    let cd = null,
      vd = 0,
      Xd = 0;

    function td(mm) {
      if (!qd) return mm.detail;
      let Hm = cd,
        Um = Xd;
      return cd = mm, Xd = Date.now(), vd = !Hm || Um > Date.now() - 400 && Math.abs(Hm.clientX - mm.clientX) < 2 && Math.abs(Hm.clientY - mm.clientY) < 2 ? (vd + 1) % 3 : 1
    }

    function jd(mm, Hm, Um, dm) {
      if (!(Um = Md(mm.state, TH, Um))) return;
      let xm = mm.posAtCoords({
          x: Hm.clientX,
          y: Hm.clientY
        }, !1),
        {
          draggedContent: Am
        } = mm.inputState,
        Dm = dm && Am && function(mm, Hm) {
          let Um = mm.state.facet(CH);
          return Um.length ? Um[0](Hm) : Qm.mac ? !Hm.altKey : !Hm.ctrlKey
        }(mm, Hm) ? {
          from: Am.from,
          to: Am.to
        } : null,
        Bm = {
          from: xm,
          insert: Um
        },
        Pm = mm.state.changes(Dm ? [Dm, Bm] : Bm);
      mm.focus(), mm.dispatch({
        changes: Pm,
        selection: {
          anchor: Pm.mapPos(xm, -1),
          head: Pm.mapPos(xm, 1)
        },
        userEvent: Dm ? "move.drop" : "input.drop"
      }), mm.inputState.draggedContent = null
    }
    Nd.dragstart = (mm, Hm) => {
      let {
        selection: {
          main: Um
        }
      } = mm.state;
      if (Hm.target.draggable) {
        let xm = mm.docView.tile.nearest(Hm.target);
        if (xm && xm.isWidget()) {
          let mm = xm.posAtStart,
            Hm = mm + xm.length;
          (mm >= Um.to || Hm <= Um.from) && (Um = dm.j.range(mm, Hm))
        }
      }
      let {
        inputState: xm
      } = mm;
      return xm.mouseSelection && (xm.mouseSelection.dragging = !0), xm.draggedContent = Um, Hm.dataTransfer && (Hm.dataTransfer.setData("Text", Md(mm.state, eH, mm.state.sliceDoc(Um.from, Um.to))), Hm.dataTransfer.effectAllowed = "copyMove"), !1
    }, Nd.dragend = mm => (mm.inputState.draggedContent = null, !1), Nd.drop = (mm, Hm) => {
      if (!Hm.dataTransfer) return !1;
      if (mm.state.readOnly) return !0;
      let Um = Hm.dataTransfer.files;
      if (Um && Um.length) {
        let dm = Array(Um.length),
          xm = 0,
          Am = () => {
            ++xm == Um.length && jd(mm, Hm, dm.filter((mm => null != mm)).join(mm.state.lineBreak), !1)
          };
        for (let mm = 0; mm < Um.length; mm++) {
          let Hm = new FileReader;
          Hm.onerror = Am, Hm.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(Hm.result) || (dm[mm] = Hm.result), Am()
          }, Hm.readAsText(Um[mm])
        }
        return !0
      } {
        let Um = Hm.dataTransfer.getData("Text");
        if (Um) return jd(mm, Hm, Um, !0), !0
      }
      return !1
    }, Nd.paste = (mm, Hm) => {
      if (mm.state.readOnly) return !0;
      mm.observer.flush();
      let Um = pd ? null : Hm.clipboardData;
      return Um ? (Kd(mm, Um.getData("text/plain") || Um.getData("text/uri-list")), !0) : (function(mm) {
        let Hm = mm.dom.parentNode;
        if (!Hm) return;
        let Um = Hm.appendChild(document.createElement("textarea"));
        Um.style.cssText = "position: fixed; left: -10000px; top: 10px", Um.focus(), setTimeout((() => {
          mm.focus(), Um.remove(), Kd(mm, Um.value)
        }), 50)
      }(mm), !1)
    };
    let Zd = null;
    Nd.copy = Nd.cut = (mm, Hm) => {
      if (!gm(mm.contentDOM, mm.observer.selectionRange)) return !1;
      let {
        text: Um,
        ub: dm,
        linewise: xm
      } = function(mm) {
        let Hm = [],
          Um = [],
          dm = !1;
        for (let xm of mm.selection.ub) xm.empty || (Hm.push(mm.sliceDoc(xm.from, xm.to)), Um.push(xm));
        if (!Hm.length) {
          let xm = -1;
          for (let {
              from: dm
            }
            of mm.selection.ub) {
            let Am = mm.doc.lineAt(dm);
            Am.number > xm && (Hm.push(Am.text), Um.push({
              from: Am.from,
              to: Math.min(mm.doc.length, Am.to + 1)
            })), xm = Am.number
          }
          dm = !0
        }
        return {
          text: Md(mm, eH, Hm.join(mm.lineBreak)),
          ub: Um,
          linewise: dm
        }
      }(mm.state);
      if (!Um && !xm) return !1;
      Zd = xm ? Um : null, "cut" != Hm.type || mm.state.readOnly || mm.dispatch({
        changes: dm,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Am = pd ? null : Hm.clipboardData;
      return Am ? (Am.clearData(), Am.setData("text/plain", Um), !0) : (function(mm, Hm) {
        let Um = mm.dom.parentNode;
        if (!Um) return;
        let dm = Um.appendChild(document.createElement("textarea"));
        dm.style.cssText = "position: fixed; left: -10000px; top: 10px", dm.value = Hm, dm.focus(), dm.selectionEnd = Hm.length, dm.selectionStart = 0, setTimeout((() => {
          dm.remove(), mm.focus()
        }), 50)
      }(mm, Um), !1)
    };
    const Cd = dm.c.define();

    function nd(mm, Hm) {
      let Um = [];
      for (let dm of mm.facet(uH)) {
        let xm = dm(mm, Hm);
        xm && Um.push(xm)
      }
      return Um.length ? mm.update({
        effects: Um,
        annotations: Cd.of(!0)
      }) : null
    }

    function od(mm) {
      setTimeout((() => {
        let Hm = mm.hasFocus;
        if (Hm != mm.inputState.notifiedFocused) {
          let Um = nd(mm.state, Hm);
          Um ? mm.dispatch(Um) : mm.update([])
        }
      }), 10)
    }
    sd.focus = mm => {
      mm.inputState.lastFocusTime = Date.now(), mm.scrollDOM.scrollTop || !mm.inputState.lastScrollTop && !mm.inputState.lastScrollLeft || (mm.scrollDOM.scrollTop = mm.inputState.lastScrollTop, mm.scrollDOM.scrollLeft = mm.inputState.lastScrollLeft), od(mm)
    }, sd.blur = mm => {
      mm.observer.clearSelectionRange(), od(mm)
    }, sd.compositionstart = sd.compositionupdate = mm => {
      mm.observer.editContext || (null == mm.inputState.compositionFirstChange && (mm.inputState.compositionFirstChange = !0), mm.inputState.composing < 0 && (mm.inputState.composing = 0))
    }, sd.compositionend = mm => {
      mm.observer.editContext || (mm.inputState.composing = -1, mm.inputState.compositionEndedAt = Date.now(), mm.inputState.compositionPendingKey = !0, mm.inputState.compositionPendingChange = mm.observer.pendingRecords().length > 0, mm.inputState.compositionFirstChange = null, Qm.chrome && Qm.android ? mm.observer.flushSoon() : mm.inputState.compositionPendingChange ? Promise.resolve().then((() => mm.observer.flush())) : setTimeout((() => {
        mm.inputState.composing < 0 && mm.docView.hasComposition && mm.update([])
      }), 50))
    }, sd.contextmenu = mm => {
      mm.inputState.lastContextMenu = Date.now()
    }, Nd.beforeinput = (mm, Hm) => {
      var Um, dm;
      if ("insertText" != Hm.inputType && "insertCompositionText" != Hm.inputType || (mm.inputState.insertingText = Hm.data, mm.inputState.insertingTextAt = Date.now()), "insertReplacementText" == Hm.inputType && mm.observer.editContext) {
        let dm = null === (Um = Hm.dataTransfer) || void 0 === Um ? void 0 : Um.getData("text/plain"),
          xm = Hm.getTargetRanges();
        if (dm && xm.length) {
          let Hm = xm[0],
            Um = mm.posAtDOM(Hm.startContainer, Hm.startOffset),
            Am = mm.posAtDOM(Hm.endContainer, Hm.endOffset);
          return Dd(mm, {
            from: Um,
            to: Am,
            insert: mm.state.toText(dm)
          }, null), !0
        }
      }
      let xm;
      if (Qm.chrome && Qm.android && (xm = bd.find((mm => mm.inputType == Hm.inputType))) && (mm.observer.delayAndroidKey(xm.key, xm.keyCode), "Backspace" == xm.key || "Delete" == xm.key)) {
        let Hm = (null === (dm = window.visualViewport) || void 0 === dm ? void 0 : dm.height) || 0;
        setTimeout((() => {
          var Um;
          ((null === (Um = window.visualViewport) || void 0 === Um ? void 0 : Um.height) || 0) > Hm + 10 && mm.hasFocus && (mm.contentDOM.blur(), mm.focus())
        }), 100)
      }
      return Qm.ios && "deleteContentForward" == Hm.inputType && mm.observer.flushSoon(), Qm.safari && "insertText" == Hm.inputType && mm.inputState.composing >= 0 && setTimeout((() => sd.compositionend(mm, Hm)), 20), !1
    };
    const zd = new Set;
    const Jd = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let ud = !1;

    function Td() {
      ud = !1
    }
    class ed {
      constructor(mm) {
        this.lineWrapping = mm, this.doc = dm.I.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(mm, Hm) {
        let Um = this.doc.lineAt(Hm).number - this.doc.lineAt(mm).number + 1;
        return this.lineWrapping && (Um += Math.max(0, Math.ceil((Hm - mm - Um * this.lineLength * .5) / this.lineLength))), this.lineHeight * Um
      }
      heightForLine(mm) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((mm - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(mm) {
        return this.doc = mm, this
      }
      mustRefreshForWrapping(mm) {
        return Jd.indexOf(mm) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(mm) {
        let Hm = !1;
        for (let Um = 0; Um < mm.length; Um++) {
          let dm = mm[Um];
          dm < 0 ? Um++ : this.heightSamples[Math.floor(10 * dm)] || (Hm = !0, this.heightSamples[Math.floor(10 * dm)] = !0)
        }
        return Hm
      }
      refresh(mm, Hm, Um, dm, xm, Am) {
        let Dm = Jd.indexOf(mm) > -1,
          Bm = Math.abs(Hm - this.lineHeight) > .3 || this.lineWrapping != Dm || Math.abs(Um - this.charWidth) > .1;
        if (this.lineWrapping = Dm, this.lineHeight = Hm, this.charWidth = Um, this.textHeight = dm, this.lineLength = xm, Bm) {
          this.heightSamples = {};
          for (let mm = 0; mm < Am.length; mm++) {
            let Hm = Am[mm];
            Hm < 0 ? mm++ : this.heightSamples[Math.floor(10 * Hm)] = !0
          }
        }
        return Bm
      }
    }
    class Sd {
      constructor(mm, Hm) {
        this.from = mm, this.heights = Hm, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class rd {
      constructor(mm, Hm, Um, dm, xm) {
        this.from = mm, this.length = Hm, this.top = Um, this.height = dm, this._content = xm
      }
      get type() {
        return "number" == typeof this._content ? Cm.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Jm ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(mm) {
        let Hm = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(mm._content) ? mm._content : [mm]);
        return new rd(this.from, this.length + mm.length, this.top, this.height + mm.height, Hm)
      }
    }
    var gd = function(mm) {
      return mm[mm.ByPos = 0] = "ByPos", mm[mm.ByHeight = 1] = "ByHeight", mm[mm.ByPosNoHeight = 2] = "ByPosNoHeight", mm
    }(gd || (gd = {}));
    const yd = .001;
    class Ed {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = mm, this.height = Hm, this.flags = Um
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(mm) {
        this.flags = (mm ? 2 : 0) | -3 & this.flags
      }
      setHeight(mm) {
        this.height != mm && (Math.abs(this.height - mm) > yd && (ud = !0), this.height = mm)
      }
      replace(mm, Hm, Um) {
        return Ed.of(Um)
      }
      decomposeLeft(mm, Hm) {
        Hm.push(this)
      }
      decomposeRight(mm, Hm) {
        Hm.push(this)
      }
      applyChanges(mm, Hm, Um, dm) {
        let xm = this,
          Am = Um.doc;
        for (let Dm = dm.length - 1; Dm >= 0; Dm--) {
          let {
            fromA: Bm,
            toA: Pm,
            fromB: Lm,
            toB: Fm
          } = dm[Dm], hm = xm.lineAt(Bm, gd.ByPosNoHeight, Um.setDoc(Hm), 0, 0), bm = hm.to >= Pm ? hm : xm.lineAt(Pm, gd.ByPosNoHeight, Um, 0, 0);
          for (Fm += bm.to - Pm, Pm = bm.to; Dm > 0 && hm.from <= dm[Dm - 1].toA;) Bm = dm[Dm - 1].fromA, Lm = dm[Dm - 1].fromB, Dm--, Bm < hm.from && (hm = xm.lineAt(Bm, gd.ByPosNoHeight, Um, 0, 0));
          Lm += hm.from - Bm, Bm = hm.from;
          let am = mx.build(Um.setDoc(Am), mm, Lm, Fm);
          xm = Vd(xm, xm.replace(Bm, Pm, am))
        }
        return xm.updateHeight(Um, 0)
      }
      static empty() {
        return new fd(0, 0, 0)
      }
      static of (mm) {
        if (1 == mm.length) return mm[0];
        let Hm = 0,
          Um = mm.length,
          dm = 0,
          xm = 0;
        for (;;)
          if (Hm == Um)
            if (dm > 2 * xm) {
              let xm = mm[Hm - 1];
              xm.break ? mm.splice(--Hm, 1, xm.left, null, xm.right) : mm.splice(--Hm, 1, xm.left, xm.right), Um += 1 + xm.break, dm -= xm.size
            } else {
              if (!(xm > 2 * dm)) break;
              {
                let Hm = mm[Um];
                Hm.break ? mm.splice(Um, 1, Hm.left, null, Hm.right) : mm.splice(Um, 1, Hm.left, Hm.right), Um += 2 + Hm.break, xm -= Hm.size
              }
            }
        else if (dm < xm) {
          let Um = mm[Hm++];
          Um && (dm += Um.size)
        } else {
          let Hm = mm[--Um];
          Hm && (xm += Hm.size)
        }
        let Am = 0;
        return null == mm[Hm - 1] ? (Am = 1, Hm--) : null == mm[Hm] && (Am = 1, Um++), new wd(Ed.of(mm.slice(0, Hm)), Am, Ed.of(mm.slice(Um)))
      }
    }

    function Vd(mm, Hm) {
      return mm == Hm ? mm : (mm.constructor != Hm.constructor && (ud = !0), Hm)
    }
    Ed.prototype.size = 1;
    const Wd = nm.replace({});
    class Od extends Ed {
      constructor(mm, Hm, Um) {
        super(mm, Hm), this.deco = Um, this.spaceAbove = 0
      }
      mainBlock(mm, Hm) {
        return new rd(Hm, this.length, mm + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(mm, Hm, Um, dm) {
        return this.spaceAbove && mm < Um + this.spaceAbove ? new rd(dm, 0, Um, this.spaceAbove, Wd) : this.mainBlock(Um, dm)
      }
      lineAt(mm, Hm, Um, dm, xm) {
        let Am = this.mainBlock(dm, xm);
        return this.spaceAbove ? this.blockAt(0, Um, dm, xm).join(Am) : Am
      }
      forEachLine(mm, Hm, Um, dm, xm, Am) {
        mm <= xm + this.length && Hm >= xm && Am(this.lineAt(0, gd.ByPos, Um, dm, xm))
      }
      setMeasuredHeight(mm) {
        let Hm = mm.heights[mm.index++];
        Hm < 0 ? (this.spaceAbove = -Hm, Hm = mm.heights[mm.index++]) : this.spaceAbove = 0, this.setHeight(Hm)
      }
      updateHeight(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Um = arguments.length > 3 ? arguments[3] : void 0;
        return Um && Um.from <= Hm && Um.more && this.setMeasuredHeight(Um), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class fd extends Od {
      constructor(mm, Hm, Um) {
        super(mm, Hm, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Um
      }
      mainBlock(mm, Hm) {
        return new rd(Hm, this.length, mm + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(mm, Hm, Um) {
        let dm = Um[0];
        return 1 == Um.length && (dm instanceof fd || dm instanceof Gd && 4 & dm.flags) && Math.abs(this.length - dm.length) < 10 ? (dm instanceof Gd ? dm = new fd(dm.length, this.height, this.spaceAbove) : dm.height = this.height, this.outdated || (dm.outdated = !1), dm) : Ed.of(Um)
      }
      updateHeight(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dm = arguments.length > 3 ? arguments[3] : void 0;
        return dm && dm.from <= Hm && dm.more ? this.setMeasuredHeight(dm) : (Um || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, mm.heightForLine(this.length - this.collapsed)) + this.breaks * mm.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class Gd extends Ed {
      constructor(mm) {
        super(mm, 0)
      }
      heightMetrics(mm, Hm) {
        let Um, dm = mm.doc.lineAt(Hm).number,
          xm = mm.doc.lineAt(Hm + this.length).number,
          Am = xm - dm + 1,
          Dm = 0;
        if (mm.lineWrapping) {
          let Hm = Math.min(this.height, mm.lineHeight * Am);
          Um = Hm / Am, this.length > Am + 1 && (Dm = (this.height - Hm) / (this.length - Am - 1))
        } else Um = this.height / Am;
        return {
          firstLine: dm,
          lastLine: xm,
          perLine: Um,
          perChar: Dm
        }
      }
      blockAt(mm, Hm, Um, dm) {
        let {
          firstLine: xm,
          lastLine: Am,
          perLine: Dm,
          perChar: Bm
        } = this.heightMetrics(Hm, dm);
        if (Hm.lineWrapping) {
          let xm = dm + (mm < Hm.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (mm - Um) / this.height)) * this.length)),
            Am = Hm.doc.lineAt(xm),
            Pm = Dm + Am.length * Bm,
            Lm = Math.max(Um, mm - Pm / 2);
          return new rd(Am.from, Am.length, Lm, Pm, 0)
        } {
          let dm = Math.max(0, Math.min(Am - xm, Math.floor((mm - Um) / Dm))),
            {
              from: Bm,
              length: Pm
            } = Hm.doc.line(xm + dm);
          return new rd(Bm, Pm, Um + Dm * dm, Dm, 0)
        }
      }
      lineAt(mm, Hm, Um, dm, xm) {
        if (Hm == gd.ByHeight) return this.blockAt(mm, Um, dm, xm);
        if (Hm == gd.ByPosNoHeight) {
          let {
            from: Hm,
            to: dm
          } = Um.doc.lineAt(mm);
          return new rd(Hm, dm - Hm, 0, 0, 0)
        }
        let {
          firstLine: Am,
          perLine: Dm,
          perChar: Bm
        } = this.heightMetrics(Um, xm), Pm = Um.doc.lineAt(mm), Lm = Dm + Pm.length * Bm, Fm = Pm.number - Am, hm = dm + Dm * Fm + Bm * (Pm.from - xm - Fm);
        return new rd(Pm.from, Pm.length, Math.max(dm, Math.min(hm, dm + this.height - Lm)), Lm, 0)
      }
      forEachLine(mm, Hm, Um, dm, xm, Am) {
        mm = Math.max(mm, xm), Hm = Math.min(Hm, xm + this.length);
        let {
          firstLine: Dm,
          perLine: Bm,
          perChar: Pm
        } = this.heightMetrics(Um, xm);
        for (let Lm = mm, Fm = dm; Lm <= Hm;) {
          let Hm = Um.doc.lineAt(Lm);
          if (Lm == mm) {
            let Um = Hm.number - Dm;
            Fm += Bm * Um + Pm * (mm - xm - Um)
          }
          let dm = Bm + Pm * Hm.length;
          Am(new rd(Hm.from, Hm.length, Fm, dm, 0)), Fm += dm, Lm = Hm.to + 1
        }
      }
      replace(mm, Hm, Um) {
        let dm = this.length - Hm;
        if (dm > 0) {
          let mm = Um[Um.length - 1];
          mm instanceof Gd ? Um[Um.length - 1] = new Gd(mm.length + dm) : Um.push(null, new Gd(dm - 1))
        }
        if (mm > 0) {
          let Hm = Um[0];
          Hm instanceof Gd ? Um[0] = new Gd(mm + Hm.length) : Um.unshift(new Gd(mm - 1), null)
        }
        return Ed.of(Um)
      }
      decomposeLeft(mm, Hm) {
        Hm.push(new Gd(mm - 1), null)
      }
      decomposeRight(mm, Hm) {
        Hm.push(null, new Gd(this.length - mm - 1))
      }
      updateHeight(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dm = arguments.length > 3 ? arguments[3] : void 0,
          xm = Hm + this.length;
        if (dm && dm.from <= Hm + this.length && dm.more) {
          let Um = [],
            Am = Math.max(Hm, dm.from),
            Dm = -1;
          for (dm.from > Hm && Um.push(new Gd(dm.from - Hm - 1).updateHeight(mm, Hm)); Am <= xm && dm.more;) {
            let Hm = mm.doc.lineAt(Am).length;
            Um.length && Um.push(null);
            let xm = dm.heights[dm.index++],
              Bm = 0;
            xm < 0 && (Bm = -xm, xm = dm.heights[dm.index++]), -1 == Dm ? Dm = xm : Math.abs(xm - Dm) >= yd && (Dm = -2);
            let Pm = new fd(Hm, xm, Bm);
            Pm.outdated = !1, Um.push(Pm), Am += Hm + 1
          }
          Am <= xm && Um.push(null, new Gd(xm - Am).updateHeight(mm, Am));
          let Bm = Ed.of(Um);
          return (Dm < 0 || Math.abs(Bm.height - this.height) >= yd || Math.abs(Dm - this.heightMetrics(mm, Hm).perLine) >= yd) && (ud = !0), Vd(this, Bm)
        }
        return (Um || this.outdated) && (this.setHeight(mm.heightForGap(Hm, Hm + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class wd extends Ed {
      constructor(mm, Hm, Um) {
        super(mm.length + Hm + Um.length, mm.height + Um.height, Hm | (mm.outdated || Um.outdated ? 2 : 0)), this.left = mm, this.right = Um, this.size = mm.size + Um.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(mm, Hm, Um, dm) {
        let xm = Um + this.left.height;
        return mm < xm ? this.left.blockAt(mm, Hm, Um, dm) : this.right.blockAt(mm, Hm, xm, dm + this.left.length + this.break)
      }
      lineAt(mm, Hm, Um, dm, xm) {
        let Am = dm + this.left.height,
          Dm = xm + this.left.length + this.break,
          Bm = Hm == gd.ByHeight ? mm < Am : mm < Dm,
          Pm = Bm ? this.left.lineAt(mm, Hm, Um, dm, xm) : this.right.lineAt(mm, Hm, Um, Am, Dm);
        if (this.break || (Bm ? Pm.to < Dm : Pm.from > Dm)) return Pm;
        let Lm = Hm == gd.ByPosNoHeight ? gd.ByPosNoHeight : gd.ByPos;
        return Bm ? Pm.join(this.right.lineAt(Dm, Lm, Um, Am, Dm)) : this.left.lineAt(Dm, Lm, Um, dm, xm).join(Pm)
      }
      forEachLine(mm, Hm, Um, dm, xm, Am) {
        let Dm = dm + this.left.height,
          Bm = xm + this.left.length + this.break;
        if (this.break) mm < Bm && this.left.forEachLine(mm, Hm, Um, dm, xm, Am), Hm >= Bm && this.right.forEachLine(mm, Hm, Um, Dm, Bm, Am);
        else {
          let Pm = this.lineAt(Bm, gd.ByPos, Um, dm, xm);
          mm < Pm.from && this.left.forEachLine(mm, Pm.from - 1, Um, dm, xm, Am), Pm.to >= mm && Pm.from <= Hm && Am(Pm), Hm > Pm.to && this.right.forEachLine(Pm.to + 1, Hm, Um, Dm, Bm, Am)
        }
      }
      replace(mm, Hm, Um) {
        let dm = this.left.length + this.break;
        if (Hm < dm) return this.balanced(this.left.replace(mm, Hm, Um), this.right);
        if (mm > this.left.length) return this.balanced(this.left, this.right.replace(mm - dm, Hm - dm, Um));
        let xm = [];
        mm > 0 && this.decomposeLeft(mm, xm);
        let Am = xm.length;
        for (let Dm of Um) xm.push(Dm);
        if (mm > 0 && Yd(xm, Am - 1), Hm < this.length) {
          let mm = xm.length;
          this.decomposeRight(Hm, xm), Yd(xm, mm)
        }
        return Ed.of(xm)
      }
      decomposeLeft(mm, Hm) {
        let Um = this.left.length;
        if (mm <= Um) return this.left.decomposeLeft(mm, Hm);
        Hm.push(this.left), this.break && (Um++, mm >= Um && Hm.push(null)), mm > Um && this.right.decomposeLeft(mm - Um, Hm)
      }
      decomposeRight(mm, Hm) {
        let Um = this.left.length,
          dm = Um + this.break;
        if (mm >= dm) return this.right.decomposeRight(mm - dm, Hm);
        mm < Um && this.left.decomposeRight(mm, Hm), this.break && mm < dm && Hm.push(null), Hm.push(this.right)
      }
      balanced(mm, Hm) {
        return mm.size > 2 * Hm.size || Hm.size > 2 * mm.size ? Ed.of(this.break ? [mm, null, Hm] : [mm, Hm]) : (this.left = Vd(this.left, mm), this.right = Vd(this.right, Hm), this.setHeight(mm.height + Hm.height), this.outdated = mm.outdated || Hm.outdated, this.size = mm.size + Hm.size, this.length = mm.length + this.break+Hm.length, this)
      }
      updateHeight(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dm = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: xm,
            right: Am
          } = this,
          Dm = Hm + xm.length + this.break,
          Bm = null;
        return dm && dm.from <= Hm + xm.length && dm.more ? Bm = xm = xm.updateHeight(mm, Hm, Um, dm) : xm.updateHeight(mm, Hm, Um), dm && dm.from <= Dm + Am.length && dm.more ? Bm = Am = Am.updateHeight(mm, Dm, Um, dm) : Am.updateHeight(mm, Dm, Um), Bm ? this.balanced(xm, Am) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Yd(mm, Hm) {
      let Um, dm;
      null == mm[Hm] && (Um = mm[Hm - 1]) instanceof Gd && (dm = mm[Hm + 1]) instanceof Gd && mm.splice(Hm - 1, 3, new Gd(Um.length + 1 + dm.length))
    }
    class mx {
      constructor(mm, Hm) {
        this.pos = mm, this.oracle = Hm, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = mm
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(mm, Hm) {
        if (this.lineStart > -1) {
          let mm = Math.min(Hm, this.lineEnd),
            Um = this.nodes[this.nodes.length - 1];
          Um instanceof fd ? Um.length += mm - this.pos : (mm > this.pos || !this.isCovered) && this.nodes.push(new fd(mm - this.pos, -1, 0)), this.writtenTo = mm, Hm > mm && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = Hm
      }
      point(mm, Hm, Um) {
        if (mm < Hm || Um.heightRelevant) {
          let dm = Um.widget ? Um.widget.estimatedHeight : 0,
            xm = Um.widget ? Um.widget.lineBreaks : 0;
          dm < 0 && (dm = this.oracle.lineHeight);
          let Am = Hm - mm;
          Um.block ? this.addBlock(new Od(Am, dm, Um)) : (Am || xm || dm >= 5) && this.addLineDeco(dm, xm, Am)
        } else Hm > mm && this.span(mm, Hm);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: mm,
          to: Hm
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = mm, this.lineEnd = Hm, this.writtenTo < mm && ((this.writtenTo < mm - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, mm - 1)), this.nodes.push(null)), this.pos > mm && this.nodes.push(new fd(this.pos - mm, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(mm, Hm) {
        let Um = new Gd(Hm - mm);
        return this.oracle.doc.lineAt(mm).to == Hm && (Um.flags |= 4), Um
      }
      ensureLine() {
        this.enterLine();
        let mm = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (mm instanceof fd) return mm;
        let Hm = new fd(0, -1, 0);
        return this.nodes.push(Hm), Hm
      }
      addBlock(mm) {
        this.enterLine();
        let Hm = mm.deco;
        Hm && Hm.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(mm), this.writtenTo = this.pos = this.pos + mm.length, Hm && Hm.endSide > 0 && (this.covering = mm)
      }
      addLineDeco(mm, Hm, Um) {
        let dm = this.ensureLine();
        dm.length += Um, dm.collapsed += Um, dm.widgetHeight = Math.max(dm.widgetHeight, mm), dm.breaks += Hm, this.writtenTo = this.pos = this.pos + Um
      }
      finish(mm) {
        let Hm = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || Hm instanceof fd || this.isCovered ? (this.writtenTo < this.pos || null == Hm) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new fd(0, -1, 0));
        let Um = mm;
        for (let dm of this.nodes) dm instanceof fd && dm.updateHeight(this.oracle, Um), Um += dm ? dm.length : 1;
        return this.nodes
      }
      static build(mm, Hm, Um, xm) {
        let Am = new mx(Um, mm);
        return dm.A.spans(Hm, Um, xm, Am, 0), Am.finish(Um)
      }
    }
    class Hx {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(mm, Hm, Um, dm) {
        (mm < Hm || Um && Um.heightRelevant || dm && dm.heightRelevant) && Tm(mm, Hm, this.changes, 5)
      }
    }

    function Ux(mm, Hm) {
      let Um = mm.getBoundingClientRect(),
        dm = mm.ownerDocument,
        xm = dm.defaultView || window,
        Am = Math.max(0, Um.left),
        Dm = Math.min(xm.innerWidth, Um.right),
        Bm = Math.max(0, Um.top),
        Pm = Math.min(xm.innerHeight, Um.bottom);
      for (let Lm = mm.parentNode; Lm && Lm != dm.body;)
        if (1 == Lm.nodeType) {
          let Hm = Lm,
            Um = window.getComputedStyle(Hm);
          if ((Hm.scrollHeight > Hm.clientHeight || Hm.scrollWidth > Hm.clientWidth) && "visible" != Um.overflow) {
            let Um = Hm.getBoundingClientRect();
            Am = Math.max(Am, Um.left), Dm = Math.min(Dm, Um.right), Bm = Math.max(Bm, Um.top), Pm = Math.min(Lm == mm.parentNode ? xm.innerHeight : Pm, Um.bottom)
          }
          Lm = "absolute" == Um.position || "fixed" == Um.position ? Hm.offsetParent : Hm.parentNode
        } else {
          if (11 != Lm.nodeType) break;
          Lm = Lm.host
        } return {
        left: Am - Um.left,
        right: Math.max(Am, Dm) - Um.left,
        top: Bm - (Um.top + Hm),
        bottom: Math.max(Bm, Pm) - (Um.top + Hm)
      }
    }

    function dx(mm, Hm) {
      let Um = mm.getBoundingClientRect();
      return {
        left: 0,
        right: Um.right - Um.left,
        top: Hm,
        bottom: Um.bottom - (Um.top + Hm)
      }
    }
    class xx {
      constructor(mm, Hm, Um, dm) {
        this.from = mm, this.to = Hm, this.size = Um, this.displaySize = dm
      }
      static same(mm, Hm) {
        if (mm.length != Hm.length) return !1;
        for (let Um = 0; Um < mm.length; Um++) {
          let dm = mm[Um],
            xm = Hm[Um];
          if (dm.from != xm.from || dm.to != xm.to || dm.size != xm.size) return !1
        }
        return !0
      }
      draw(mm, Hm) {
        return nm.replace({
          widget: new Ax(this.displaySize * (Hm ? mm.scaleY : mm.scaleX), Hm)
        }).range(this.from, this.to)
      }
    }
    class Ax extends Zm {
      constructor(mm, Hm) {
        super(), this.size = mm, this.vertical = Hm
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
    class Dx {
      constructor(mm, Hm) {
        this.view = mm, this.state = Hm, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Fx, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = FH.LTR, this.mUm = [], this.mustEnforceCursorAssoc = !1;
        let Um = Hm.facet(mU).some((mm => "function" != typeof mm && "cm-lineWrapping" == mm.class));
        this.heightOracle = new ed(Um), this.stateDeco = hx(Hm), this.heightMap = Ed.empty().applyChanges(this.stateDeco, dm.I.empty, this.heightOracle.setDoc(Hm.doc), [new FU(0, 0, 0, Hm.doc.length)]);
        for (let dm = 0; dm < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); dm++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = nm.set(this.lineGaps.map((mm => mm.draw(this, !1)))), this.scrollParent = mm.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let mm = [this.viewport],
          {
            main: Hm
          } = this.state.selection;
        for (let Um = 0; Um <= 1; Um++) {
          let dm = Um ? Hm.head : Hm.anchor;
          if (!mm.some((mm => {
              let {
                from: Hm,
                to: Um
              } = mm;
              return dm >= Hm && dm <= Um
            }))) {
            let {
              from: Hm,
              to: Um
            } = this.lineBlockAt(dm);
            mm.push(new Bx(Hm, Um))
          }
        }
        return this.viewports = mm.sort(((mm, Hm) => mm.from - Hm.from)), this.updateScaler()
      }
      updateScaler() {
        let mm = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Fx : new bx(this.heightOracle, this.heightMap, this.viewports), mm.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (mm => {
          this.viewportLines.push(ax(mm, this.scaler))
        }))
      }
      update(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = mm.state;
        let Um = this.stateDeco;
        this.stateDeco = hx(this.state);
        let xm = mm.changedRanges,
          Am = FU.extendWithRanges(xm, function(mm, Hm, Um) {
            let xm = new Hx;
            return dm.A.compare(mm, Hm, Um, xm, 0), xm.changes
          }(Um, this.stateDeco, mm ? mm.changes : dm.ChangeSet.empty(this.state.doc.length))),
          Dm = this.heightMap.height,
          Bm = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Td(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, mm.startState.doc, this.heightOracle.setDoc(this.state.doc), Am), (this.heightMap.height != Dm || ud) && (mm.flags |= 2), Bm ? (this.scrollAnchorPos = mm.changes.mapPos(Bm.from, -1), this.scrollAnchorHeight = Bm.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Dm);
        let Pm = Am.length ? this.mapViewport(this.viewport, mm.changes) : this.viewport;
        (Hm && (Hm.range.head < Pm.from || Hm.range.head > Pm.to) || !this.viewportIsAppropriate(Pm)) && (Pm = this.getViewport(0, Hm));
        let Lm = Pm.from != this.viewport.from || Pm.to != this.viewport.to;
        this.viewport = Pm, mm.flags |= this.updateForViewport(), (Lm || !mm.changes.empty || 2 & mm.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, mm.changes))), mm.flags |= this.computeVisibleRanges(mm.changes), Hm && (this.scrollTarget = Hm), !this.mustEnforceCursorAssoc && (mm.selectionSet || mm.focusChanged) && mm.view.lineWrapping && mm.state.selection.main.empty && mm.state.selection.main.assoc && !mm.state.facet(rH) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: mm
        } = this, Hm = mm.contentDOM, Um = window.getComputedStyle(Hm), xm = this.heightOracle, Am = Um.whiteSpace;
        this.defaultTextDirection = "rtl" == Um.direction ? FH.RTL : FH.LTR;
        let Dm = this.heightOracle.mustRefreshForWrapping(Am) || "refresh" === this.mustMeasureContent,
          Bm = Hm.getBoundingClientRect(),
          Pm = Dm || this.mustMeasureContent || this.contentDOMHeight != Bm.height;
        this.contentDOMHeight = Bm.height, this.mustMeasureContent = !1;
        let Lm = 0,
          Fm = 0;
        if (Bm.width && Bm.height) {
          let {
            scaleX: mm,
            scaleY: Um
          } = Ym(Hm, Bm);
          (mm > .005 && Math.abs(this.scaleX - mm) > .005 || Um > .005 && Math.abs(this.scaleY - Um) > .005) && (this.scaleX = mm, this.scaleY = Um, Lm |= 16, Dm = Pm = !0)
        }
        let hm = (parseInt(Um.paddingTop) || 0) * this.scaleY,
          bm = (parseInt(Um.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == hm && this.paddingBottom == bm || (this.paddingTop = hm, this.paddingBottom = bm, Lm |= 18), this.editorWidth != mm.scrollDOM.clientWidth && (xm.lineWrapping && (Pm = !0), this.editorWidth = mm.scrollDOM.clientWidth, Lm |= 16);
        let am = im(this.view.contentDOM, !1).y;
        am != this.scrollParent && (this.scrollParent = am, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let km = this.getScrollOffset();
        this.scrollOffset != km && (this.scrollAnchorHeight = -1, this.scrollOffset = km), this.scrolledToBottom = DH(this.scrollParent || mm.win);
        let Rm = (this.printing ? dx : Ux)(Hm, this.paddingTop),
          lm = Rm.top - this.pixelViewport.top,
          Im = Rm.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Rm;
        let Nm = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (Nm != this.inView && (this.inView = Nm, Nm && (Pm = !0)), !this.inView && !this.scrollTarget && ! function(mm) {
            let Hm = mm.getBoundingClientRect(),
              Um = mm.ownerDocument.defaultView || window;
            return Hm.left < Um.innerWidth && Hm.right > 0 && Hm.top < Um.innerHeight && Hm.bottom > 0
          }(mm.dom)) return 0;
        let sm = Bm.width;
        if (this.contentDOMWidth == sm && this.editorHeight == mm.scrollDOM.clientHeight || (this.contentDOMWidth = Bm.width, this.editorHeight = mm.scrollDOM.clientHeight, Lm |= 16), Pm) {
          let Hm = mm.docView.measureVisibleLineHeights(this.viewport);
          if (xm.mustRefreshForHeights(Hm) && (Dm = !0), Dm || xm.lineWrapping && Math.abs(sm - this.contentDOMWidth) > xm.charWidth) {
            let {
              lineHeight: Um,
              charWidth: dm,
              textHeight: Bm
            } = mm.docView.measureTextSize();
            Dm = Um > 0 && xm.refresh(Am, Um, dm, Bm, Math.max(5, sm / dm), Hm), Dm && (mm.docView.minWidth = 0, Lm |= 16)
          }
          lm > 0 && Im > 0 ? Fm = Math.max(lm, Im) : lm < 0 && Im < 0 && (Fm = Math.min(lm, Im)), Td();
          for (let Um of this.viewports) {
            let Am = Um.from == this.viewport.from ? Hm : mm.docView.measureVisibleLineHeights(Um);
            this.heightMap = (Dm ? Ed.empty().applyChanges(this.stateDeco, dm.I.empty, this.heightOracle, [new FU(0, 0, 0, mm.state.doc.length)]) : this.heightMap).updateHeight(xm, 0, Dm, new Sd(Um.from, Am))
          }
          ud && (Lm |= 2)
        }
        let pm = !this.viewportIsAppropriate(this.viewport, Fm) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return pm && (2 & Lm && (Lm |= this.updateScaler()), this.viewport = this.getViewport(Fm, this.scrollTarget), Lm |= this.updateForViewport()), (2 & Lm || pm) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Dm ? [] : this.lineGaps, mm)), Lm |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, mm.docView.enforceCursorAssoc()), Lm
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(mm, Hm) {
        let Um = .5 - Math.max(-.5, Math.min(.5, mm / 1e3 / 2)),
          dm = this.heightMap,
          xm = this.heightOracle,
          {
            visibleTop: Am,
            visibleBottom: Dm
          } = this,
          Bm = new Bx(dm.lineAt(Am - 1e3 * Um, gd.ByHeight, xm, 0, 0).from, dm.lineAt(Dm + 1e3 * (1 - Um), gd.ByHeight, xm, 0, 0).to);
        if (Hm) {
          let {
            head: mm
          } = Hm.range;
          if (mm < Bm.from || mm > Bm.to) {
            let Um, Am = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Dm = dm.lineAt(mm, gd.ByPos, xm, 0, 0);
            Um = "center" == Hm.y ? (Dm.top + Dm.bottom) / 2 - Am / 2 : "start" == Hm.y || "nearest" == Hm.y && mm < Bm.from ? Dm.top : Dm.bottom - Am, Bm = new Bx(dm.lineAt(Um - 500, gd.ByHeight, xm, 0, 0).from, dm.lineAt(Um + Am + 500, gd.ByHeight, xm, 0, 0).to)
          }
        }
        return Bm
      }
      mapViewport(mm, Hm) {
        let Um = Hm.mapPos(mm.from, -1),
          dm = Hm.mapPos(mm.to, 1);
        return new Bx(this.heightMap.lineAt(Um, gd.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(dm, gd.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(mm) {
        let {
          from: Hm,
          to: Um
        } = mm, dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: xm
        } = this.heightMap.lineAt(Hm, gd.ByPos, this.heightOracle, 0, 0), {
          bottom: Am
        } = this.heightMap.lineAt(Um, gd.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Dm,
          visibleBottom: Bm
        } = this;
        return (0 == Hm || xm <= Dm - Math.max(10, Math.min(-dm, 250))) && (Um == this.state.doc.length || Am >= Bm + Math.max(10, Math.min(dm, 250))) && xm > Dm - 2e3 && Am < Bm + 2e3
      }
      mapLineGaps(mm, Hm) {
        if (!mm.length || Hm.empty) return mm;
        let Um = [];
        for (let dm of mm) Hm.touchesRange(dm.from, dm.to) || Um.push(new xx(Hm.mapPos(dm.from), Hm.mapPos(dm.to), dm.size, dm.displaySize));
        return Um
      }
      ensureLineGaps(mm, Hm) {
        let Um = this.heightOracle.lineWrapping,
          xm = Um ? 1e4 : 2e3,
          Am = xm >> 1,
          Dm = xm << 1;
        if (this.defaultTextDirection != FH.LTR && !Um) return [];
        let Bm = [],
          Pm = (xm, Dm, Lm, Fm) => {
            if (Dm - xm < Am) return;
            let hm = this.state.selection.main,
              bm = [hm.from];
            hm.empty || bm.push(hm.to);
            for (let mm of bm)
              if (mm > xm && mm < Dm) return Pm(xm, mm - 10, Lm, Fm), void Pm(mm + 10, Dm, Lm, Fm);
            let am = function(mm, Hm) {
              for (let Um of mm)
                if (Hm(Um)) return Um;
              return
            }(mm, (mm => mm.from >= Lm.from && mm.to <= Lm.to && Math.abs(mm.from - xm) < Am && Math.abs(mm.to - Dm) < Am && !bm.some((Hm => mm.from < Hm && mm.to > Hm))));
            if (!am) {
              if (Dm < Lm.to && Hm && Um && Hm.mUm.some((mm => mm.from <= Dm && mm.to >= Dm))) {
                let mm = Hm.moveToLineBoundary(dm.j.cursor(Dm), !1, !0).head;
                mm > xm && (Dm = mm)
              }
              let mm = this.gapSize(Lm, xm, Dm, Fm);
              am = new xx(xm, Dm, mm, Um || mm < 2e6 ? mm : 2e6)
            }
            Bm.push(am)
          },
          Lm = Hm => {
            if (Hm.length < Dm || Hm.type != Cm.Text) return;
            let Am = function(mm, Hm, Um) {
              let xm = [],
                Am = mm,
                Dm = 0;
              dm.A.spans(Um, mm, Hm, {
                span() {},
                point(mm, Hm) {
                  mm > Am && (xm.push({
                    from: Am,
                    to: mm
                  }), Dm += mm - Am), Am = Hm
                }
              }, 20), Am < Hm && (xm.push({
                from: Am,
                to: Hm
              }), Dm += Hm - Am);
              return {
                total: Dm,
                ub: xm
              }
            }(Hm.from, Hm.to, this.stateDeco);
            if (Am.total < Dm) return;
            let Bm, Lm, Fm = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Um) {
              let mm, Um, dm = xm / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Fm) {
                let xm = Lx(Am, Fm),
                  Dm = ((this.visibleBottom - this.visibleTop) / 2 + dm) / Hm.height;
                mm = xm - Dm, Um = xm + Dm
              } else mm = (this.visibleTop - Hm.top - dm) / Hm.height, Um = (this.visibleBottom - Hm.top + dm) / Hm.height;
              Bm = Px(Am, mm), Lm = Px(Am, Um)
            } else {
              let Um = Am.total * this.heightOracle.charWidth,
                dm = xm * this.heightOracle.charWidth,
                Dm = 0;
              if (Um > 2e6)
                for (let xm of mm) xm.from >= Hm.from && xm.from < Hm.to && xm.size != xm.displaySize && xm.from * this.heightOracle.charWidth + Dm < this.pixelViewport.left && (Dm = xm.size - xm.displaySize);
              let Pm, hm, bm = this.pixelViewport.left + Dm,
                am = this.pixelViewport.right + Dm;
              if (null != Fm) {
                let mm = Lx(Am, Fm),
                  Hm = ((am - bm) / 2 + dm) / Um;
                Pm = mm - Hm, hm = mm + Hm
              } else Pm = (bm - dm) / Um, hm = (am + dm) / Um;
              Bm = Px(Am, Pm), Lm = Px(Am, hm)
            }
            Bm > Hm.from && Pm(Hm.from, Bm, Hm, Am), Lm < Hm.to && Pm(Lm, Hm.to, Hm, Am)
          };
        for (let dm of this.viewportLines) Array.isArray(dm.type) ? dm.type.forEach(Lm) : Lm(dm);
        return Bm
      }
      gapSize(mm, Hm, Um, dm) {
        let xm = Lx(dm, Um) - Lx(dm, Hm);
        return this.heightOracle.lineWrapping ? mm.height * xm : dm.total * this.heightOracle.charWidth * xm
      }
      updateLineGaps(mm) {
        xx.same(mm, this.lineGaps) || (this.lineGaps = mm, this.lineGapDeco = nm.set(mm.map((mm => mm.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(mm) {
        let Hm = this.stateDeco;
        this.lineGaps.length && (Hm = Hm.concat(this.lineGapDeco));
        let Um = [];
        dm.A.spans(Hm, this.viewport.from, this.viewport.to, {
          span(mm, Hm) {
            Um.push({
              from: mm,
              to: Hm
            })
          },
          point() {}
        }, 20);
        let xm = 0;
        if (Um.length != this.mUm.length) xm = 12;
        else
          for (let dm = 0; dm < Um.length && !(8 & xm); dm++) {
            let Hm = this.mUm[dm],
              Am = Um[dm];
            Hm.from == Am.from && Hm.to == Am.to || (xm |= 4, mm && mm.mapPos(Hm.from, -1) == Am.from && mm.mapPos(Hm.to, 1) == Am.to || (xm |= 8))
          }
        return this.mUm = Um, xm
      }
      lineBlockAt(mm) {
        return mm >= this.viewport.from && mm <= this.viewport.to && this.viewportLines.find((Hm => Hm.from <= mm && Hm.to >= mm)) || ax(this.heightMap.lineAt(mm, gd.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(mm) {
        return mm >= this.viewportLines[0].top && mm <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Hm => Hm.top <= mm && Hm.bottom >= mm)) || ax(this.heightMap.lineAt(this.scaler.fromDOM(mm), gd.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(mm) {
        let Hm = this.lineBlockAtHeight(mm + 8);
        return Hm.from >= this.viewport.from || this.viewportLines[0].top - mm > 200 ? Hm : this.viewportLines[0]
      }
      elementAtHeight(mm) {
        return ax(this.heightMap.blockAt(this.scaler.fromDOM(mm), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class Bx {
      constructor(mm, Hm) {
        this.from = mm, this.to = Hm
      }
    }

    function Px(mm, Hm) {
      let {
        total: Um,
        ub: dm
      } = mm;
      if (Hm <= 0) return dm[0].from;
      if (Hm >= 1) return dm[dm.length - 1].to;
      let xm = Math.floor(Um * Hm);
      for (let Am = 0;; Am++) {
        let {
          from: mm,
          to: Hm
        } = dm[Am], Um = Hm - mm;
        if (xm <= Um) return mm + xm;
        xm -= Um
      }
    }

    function Lx(mm, Hm) {
      let Um = 0;
      for (let {
          from: dm,
          to: xm
        }
        of mm.ub) {
        if (Hm <= xm) {
          Um += Hm - dm;
          break
        }
        Um += xm - dm
      }
      return Um / mm.total
    }
    const Fx = {
      toDOM: mm => mm,
      fromDOM: mm => mm,
      scale: 1,
      eq(mm) {
        return mm == this
      }
    };

    function hx(mm) {
      let Hm = mm.facet(HU).filter((mm => "function" != typeof mm)),
        Um = mm.facet(dU).filter((mm => "function" != typeof mm));
      return Um.length && Hm.push(dm.A.join(Um)), Hm
    }
    class bx {
      constructor(mm, Hm, Um) {
        let dm = 0,
          xm = 0,
          Am = 0;
        this.viewports = Um.map((Um => {
          let {
            from: xm,
            to: Am
          } = Um, Dm = Hm.lineAt(xm, gd.ByPos, mm, 0, 0).top, Bm = Hm.lineAt(Am, gd.ByPos, mm, 0, 0).bottom;
          return dm += Bm - Dm, {
            from: xm,
            to: Am,
            top: Dm,
            bottom: Bm,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - dm) / (Hm.height - dm);
        for (let Dm of this.viewports) Dm.domTop = Am + (Dm.top - xm) * this.scale, Am = Dm.domBottom = Dm.domTop + (Dm.bottom - Dm.top), xm = Dm.bottom
      }
      toDOM(mm) {
        for (let Hm = 0, Um = 0, dm = 0;; Hm++) {
          let xm = Hm < this.viewports.length ? this.viewports[Hm] : null;
          if (!xm || mm < xm.top) return dm + (mm - Um) * this.scale;
          if (mm <= xm.bottom) return xm.domTop + (mm - xm.top);
          Um = xm.bottom, dm = xm.domBottom
        }
      }
      fromDOM(mm) {
        for (let Hm = 0, Um = 0, dm = 0;; Hm++) {
          let xm = Hm < this.viewports.length ? this.viewports[Hm] : null;
          if (!xm || mm < xm.domTop) return Um + (mm - dm) / this.scale;
          if (mm <= xm.domBottom) return xm.top + (mm - xm.domTop);
          Um = xm.bottom, dm = xm.domBottom
        }
      }
      eq(mm) {
        return mm instanceof bx && (this.scale == mm.scale && this.viewports.length == mm.viewports.length && this.viewports.every(((Hm, Um) => Hm.from == mm.viewports[Um].from && Hm.to == mm.viewports[Um].to)))
      }
    }

    function ax(mm, Hm) {
      if (1 == Hm.scale) return mm;
      let Um = Hm.toDOM(mm.top),
        dm = Hm.toDOM(mm.bottom);
      return new rd(mm.from, mm.length, Um, dm - Um, Array.isArray(mm._content) ? mm._content.map((mm => ax(mm, Hm))) : mm._content)
    }
    const kx = dm.o.define({
        combine: mm => mm.join(" ")
      }),
      Rx = dm.o.define({
        combine: mm => mm.indexOf(!0) > -1
      }),
      lx = xm.d.newName(),
      Ix = xm.d.newName(),
      Nx = xm.d.newName(),
      sx = {
        "&light": "." + Ix,
        "&dark": "." + Nx
      };

    function px(mm, Hm, Um) {
      return new xm.d(Hm, {
        finish: Hm => /&/.test(Hm) ? Hm.replace(/&\w*/, (Hm => {
          if ("&" == Hm) return mm;
          if (!Um || !Um[Hm]) throw new RangeError(`Unsupported selector: ${Hm}`);
          return Um[Hm]
        })) : mm + " " + Hm
      })
    }
    const Mx = px("." + lx, {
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
      }, sx),
      Kx = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      Qx = Qm.ie && Qm.ie_version <= 11;
    class qx {
      constructor(mm) {
        this.view = mm, this.active = !1, this.editContext = null, this.selectionRange = new mH, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = mm.contentDOM, this.observer = new MutationObserver((Hm => {
          for (let mm of Hm) this.queue.push(mm);
          (Qm.ie && Qm.ie_version <= 11 || Qm.ios && mm.composing) && Hm.some((mm => "childList" == mm.type && mm.removedNodes.length || "characterData" == mm.type && mm.oldValue.length > mm.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Qm.android || !1 === mm.constructor.EDIT_CONTEXT || Qm.chrome && Qm.chrome_version < 126 || (this.editContext = new Xx(mm), mm.state.facet(OH) && (mm.contentDOM.editContext = this.editContext.editContext)), Qx && (this.onCharData = mm => {
          this.queue.push({
            target: mm.target,
            type: "characterData",
            oldValue: mm.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.dN = this.dN.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var mm;
          (null === (mm = this.view.docView) || void 0 === mm ? void 0 : mm.lastUpdate) < Date.now() - 75 && this.dN()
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
      dN() {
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
        if (this.gapIntersection && (mm.length != this.gaps.length || this.gaps.some(((Hm, Um) => Hm != mm[Um])))) {
          this.gapIntersection.disconnect();
          for (let Hm of mm) this.gapIntersection.observe(Hm);
          this.gaps = mm
        }
      }
      onSelectionChange(mm) {
        let Hm = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Um
        } = this, dm = this.selectionRange;
        if (Um.state.facet(OH) ? Um.root.activeElement != this.dom : !gm(this.dom, dm)) return;
        let xm = dm.anchorNode && Um.docView.tile.nearest(dm.anchorNode);
        xm && xm.isWidget() && xm.widget.ignoreEvent(mm) ? Hm || (this.selectionChanged = !1) : (Qm.ie && Qm.ie_version <= 11 || Qm.android && Qm.chrome) && !Um.state.selection.main.empty && dm.focusNode && Em(dm.focusNode, dm.focusOffset, dm.anchorNode, dm.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: mm
        } = this, Hm = Sm(mm.root);
        if (!Hm) return !1;
        let Um = Qm.safari && 11 == mm.root.nodeType && mm.root.activeElement == this.dom && function(mm, Hm) {
          if (Hm.getComposedRanges) {
            let Um = Hm.getComposedRanges(mm.root)[0];
            if (Um) return vx(mm, Um)
          }
          let Um = null;

          function dm(mm) {
            mm.preventDefault(), mm.stopImmediatePropagation(), Um = mm.getTargetRanges()[0]
          }
          return mm.contentDOM.addEventListener("beforeinput", dm, !0), mm.dom.ownerDocument.execCommand("indent"), mm.contentDOM.removeEventListener("beforeinput", dm, !0), Um ? vx(mm, Um) : null
        }(this.view, Hm) || Hm;
        if (!Um || this.selectionRange.eq(Um)) return !1;
        let dm = gm(this.dom, Um);
        return dm && !this.selectionChanged && mm.inputState.lastFocusTime > Date.now() - 200 && mm.inputState.lastTouchTime < Date.now() - 300 && function(mm, Hm) {
          let Um = Hm.focusNode,
            dm = Hm.focusOffset;
          if (!Um || Hm.anchorNode != Um || Hm.anchorOffset != dm) return !1;
          for (dm = Math.min(dm, fm(Um));;)
            if (dm) {
              if (1 != Um.nodeType) return !1;
              let mm = Um.childNodes[dm - 1];
              "false" == mm.contentEditable ? dm-- : (Um = mm, dm = fm(Um))
            } else {
              if (Um == mm) return !0;
              dm = Vm(Um), Um = Um.parentNode
            }
        }(this.dom, Um) ? (this.view.inputState.lastFocusTime = 0, mm.docView.updateSelection(), !1) : (this.selectionRange.setRange(Um), dm && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(mm, Hm) {
        this.selectionRange.set(mm.node, mm.offset, Hm.node, Hm.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let mm = 0,
          Hm = null;
        for (let Um = this.dom; Um;)
          if (1 == Um.nodeType) !Hm && mm < this.scrollTargets.length && this.scrollTargets[mm] == Um ? mm++ : Hm || (Hm = this.scrollTargets.slice(0, mm)), Hm && Hm.push(Um), Um = Um.assignedSlot || Um.parentNode;
          else {
            if (11 != Um.nodeType) break;
            Um = Um.host
          } if (mm < this.scrollTargets.length && !Hm && (Hm = this.scrollTargets.slice(0, mm)), Hm) {
          for (let mm of this.scrollTargets) mm.removeEventListener("scroll", this.onScroll);
          for (let mm of this.scrollTargets = Hm) mm.addEventListener("scroll", this.onScroll)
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
        this.active || (this.observer.observe(this.dom, Kx), Qx && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), Qx && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(mm, Hm) {
        var Um;
        if (!this.delayedAndroidKey) {
          let mm = () => {
            let mm = this.delayedAndroidKey;
            if (mm) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = mm.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && mm.force && AH(this.dom, mm.key, mm.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(mm)
        }
        this.delayedAndroidKey && "Enter" != mm || (this.delayedAndroidKey = {
          key: mm,
          keyCode: Hm,
          force: this.lastChange < Date.now() - 50 || !!(null === (Um = this.delayedAndroidKey) || void 0 === Um ? void 0 : Um.force)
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
        let Hm = -1,
          Um = -1,
          dm = !1;
        for (let xm of mm) {
          let mm = this.readMutation(xm);
          mm && (mm.typeOver && (dm = !0), -1 == Hm ? ({
            from: Hm,
            to: Um
          } = mm) : (Hm = Math.min(mm.from, Hm), Um = Math.max(mm.to, Um)))
        }
        return {
          from: Hm,
          to: Um,
          typeOver: dm
        }
      }
      readChange() {
        let {
          from: mm,
          to: Hm,
          typeOver: Um
        } = this.processRecords(), dm = this.selectionChanged && gm(this.dom, this.selectionRange);
        if (mm < 0 && !dm) return null;
        mm > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let xm = new dd(this.view, mm, Hm, Um);
        return this.view.docView.domChanged = {
          newSel: xm.newSel ? xm.newSel.main : null
        }, xm
      }
      flush() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        mm && this.readSelectionRange();
        let Hm = this.readChange();
        if (!Hm) return this.view.requestMeasure(), !1;
        let Um = this.view.state,
          dm = Ad(this.view, Hm);
        return this.view.state == Um && (Hm.domChanged || Hm.newSel && !Pd(this.view.state.selection, Hm.newSel.main)) && this.view.update([]), dm
      }
      readMutation(mm) {
        let Hm = this.view.docView.tile.nearest(mm.target);
        if (!Hm || Hm.isWidget()) return null;
        if (Hm.markDirty("attributes" == mm.type), "childList" == mm.type) {
          let Um = cx(Hm, mm.previousSibling || mm.target.previousSibling, -1),
            dm = cx(Hm, mm.nextSibling || mm.target.nextSibling, 1);
          return {
            from: Um ? Hm.posAfter(Um) : Hm.posAtStart,
            to: dm ? Hm.posBefore(dm) : Hm.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == mm.type ? {
          from: Hm.posAtStart,
          to: Hm.posAtEnd,
          typeOver: mm.target.nodeValue == mm.oldValue
        } : null
      }
      setWindow(mm) {
        mm != this.win && (this.removeWindowListeners(this.win), this.win = mm, this.addWindowListeners(this.win))
      }
      addWindowListeners(mm) {
        mm.addEventListener("resize", this.dN), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : mm.addEventListener("beforeprint", this.onPrint), mm.addEventListener("scroll", this.onScroll), mm.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(mm) {
        mm.removeEventListener("scroll", this.onScroll), mm.removeEventListener("resize", this.dN), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : mm.removeEventListener("beforeprint", this.onPrint), mm.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(mm) {
        this.editContext && (this.editContext.update(mm), mm.startState.facet(OH) != mm.state.facet(OH) && (mm.view.contentDOM.editContext = mm.state.facet(OH) ? this.editContext.editContext : null))
      }
      destroy() {
        var mm, Hm, Um;
        this.stop(), null === (mm = this.intersection) || void 0 === mm || mm.disconnect(), null === (Hm = this.gapIntersection) || void 0 === Hm || Hm.disconnect(), null === (Um = this.resizeScroll) || void 0 === Um || Um.disconnect();
        for (let dm of this.scrollTargets) dm.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function cx(mm, Hm, Um) {
      for (; Hm;) {
        let dm = aU.get(Hm);
        if (dm && dm.parent == mm) return dm;
        let xm = Hm.parentNode;
        Hm = xm != mm.dom ? xm : Um > 0 ? Hm.nextSibling : Hm.previousSibling
      }
      return null
    }

    function vx(mm, Hm) {
      let Um = Hm.startContainer,
        dm = Hm.startOffset,
        xm = Hm.endContainer,
        Am = Hm.endOffset,
        Dm = mm.docView.domAtPos(mm.state.selection.main.anchor, 1);
      return Em(Dm.node, Dm.offset, xm, Am) && ([Um, dm, xm, Am] = [xm, Am, Um, dm]), {
        anchorNode: Um,
        anchorOffset: dm,
        focusNode: xm,
        focusOffset: Am
      }
    }
    class Xx {
      constructor(mm) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(mm.state);
        let Hm = this.editContext = new window.EditContext({
          text: mm.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, mm.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(mm.state.selection.main.head)
        });
        this.handlers.textupdate = Um => {
          let xm = mm.state.selection.main,
            {
              anchor: Am,
              head: Dm
            } = xm,
            Bm = this.toEditorPos(Um.updateRangeStart),
            Pm = this.toEditorPos(Um.updateRangeEnd);
          mm.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Um.updateRangeStart,
            editorBase: Bm,
            drifted: !1
          });
          let Lm = Pm - Bm > Um.text.length;
          Bm == this.from && Am < this.from ? Bm = Am : Pm == this.to && Am > this.to && (Pm = Am);
          let Fm = Bd(mm.state.sliceDoc(Bm, Pm), Um.text, (Lm ? xm.from : xm.to) - Bm, Lm ? "end" : null);
          if (!Fm) {
            let Hm = dm.j.single(this.toEditorPos(Um.selectionStart), this.toEditorPos(Um.selectionEnd));
            return void(Pd(Hm, xm) || mm.dispatch({
              selection: Hm,
              userEvent: "select"
            }))
          }
          let hm = {
            from: Fm.from + Bm,
            to: Fm.toA + Bm,
            insert: dm.I.of(Um.text.slice(Fm.from, Fm.toB).split("\n"))
          };
          if ((Qm.mac || Qm.android) && hm.from == Dm - 1 && /^\. ?$/.test(Um.text) && "off" == mm.contentDOM.getAttribute("autocorrect") && (hm = {
              from: Bm,
              to: Pm,
              insert: dm.I.of([Um.text.replace(".", " ")])
            }), this.pendingContextChange = hm, !mm.state.readOnly) {
            let Hm = this.to - this.from + (hm.to - hm.from + hm.insert.length);
            Dd(mm, hm, dm.j.single(this.toEditorPos(Um.selectionStart, Hm), this.toEditorPos(Um.selectionEnd, Hm)))
          }
          this.pendingContextChange && (this.revertPending(mm.state), this.setSelection(mm.state)), hm.from < hm.to && !hm.insert.length && mm.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Hm.text.slice(Math.max(0, Um.updateRangeStart - 1), Math.min(Hm.text.length, Um.updateRangeStart + 1))) && this.handlers.compositionend(Um)
        }, this.handlers.characterboundsupdate = Um => {
          let dm = [],
            xm = null;
          for (let Hm = this.toEditorPos(Um.rangeStart), Am = this.toEditorPos(Um.rangeEnd); Hm < Am; Hm++) {
            let Um = mm.coordsForChar(Hm);
            xm = Um && new DOMRect(Um.left, Um.top, Um.right - Um.left, Um.bottom - Um.top) || xm || new DOMRect, dm.push(xm)
          }
          Hm.updateCharacterBounds(Um.rangeStart, dm)
        }, this.handlers.textformatupdate = Hm => {
          let Um = [];
          for (let mm of Hm.getTextFormats()) {
            let Hm = mm.underlineStyle,
              dm = mm.underlineThickness;
            if (!/none/i.test(Hm) && !/none/i.test(dm)) {
              let xm = this.toEditorPos(mm.rangeStart),
                Am = this.toEditorPos(mm.rangeEnd);
              if (xm < Am) {
                let mm = `text-decoration: underline ${/^[a-z]/.test(Hm)?Hm+" ":"Dashed"==Hm?"dashed ":"Squiggle"==Hm?"wavy ":""}${/thin/i.test(dm)?1:2}px`;
                Um.push(nm.mark({
                  attributes: {
                    style: mm
                  }
                }).range(xm, Am))
              }
            }
          }
          mm.dispatch({
            effects: VH.of(nm.set(Um))
          })
        }, this.handlers.compositionstart = () => {
          mm.inputState.composing < 0 && (mm.inputState.composing = 0, mm.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (mm.inputState.composing = -1, mm.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: Hm
            } = this.composing;
            this.composing = null, Hm && this.reset(mm.state)
          }
        };
        for (let Um in this.handlers) Hm.addEventListener(Um, this.handlers[Um]);
        this.measureReq = {
          read: mm => {
            this.editContext.updateControlBounds(mm.contentDOM.getBoundingClientRect());
            let Hm = Sm(mm.root);
            Hm && Hm.rangeCount && this.editContext.updateSelectionBounds(Hm.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(mm) {
        let Hm = 0,
          Um = !1,
          dm = this.pendingContextChange;
        return mm.changes.iterChanges(((xm, Am, Dm, Bm, Pm) => {
          if (Um) return;
          let Lm = Pm.length - (Am - xm);
          if (dm && Am >= dm.to) {
            if (dm.from == xm && dm.to == Am && dm.insert.eq(Pm)) return dm = this.pendingContextChange = null, Hm += Lm, void(this.to += Lm);
            dm = null, this.revertPending(mm.state)
          }
          if (xm += Hm, (Am += Hm) <= this.from) this.from += Lm, this.to += Lm;
          else if (xm < this.to) {
            if (xm < this.from || Am > this.to || this.to - this.from + Pm.length > 3e4) return void(Um = !0);
            this.editContext.updateText(this.toContextPos(xm), this.toContextPos(Am), Pm.toString()), this.to += Lm
          }
          Hm += Lm
        })), dm && !Um && this.revertPending(mm.state), !Um
      }
      update(mm) {
        let Hm = this.pendingContextChange,
          Um = mm.startState.selection.main;
        this.composing && (this.composing.drifted || !mm.changes.touchesRange(Um.from, Um.to) && mm.transactions.some((mm => !mm.isUserEvent("input.type") && mm.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = mm.changes.mapPos(this.composing.editorBase)) : this.applyEdits(mm) && this.rangeIsValid(mm.state) ? (mm.docChanged || mm.selectionSet || Hm) && this.setSelection(mm.state) : (this.pendingContextChange = null, this.reset(mm.state)), (mm.geometryChanged || mm.docChanged || mm.selectionSet) && mm.view.requestMeasure(this.measureReq)
      }
      resetRange(mm) {
        let {
          head: Hm
        } = mm.selection.main;
        this.from = Math.max(0, Hm - 1e4), this.to = Math.min(mm.doc.length, Hm + 1e4)
      }
      reset(mm) {
        this.resetRange(mm), this.editContext.updateText(0, this.editContext.text.length, mm.doc.sliceString(this.from, this.to)), this.setSelection(mm)
      }
      revertPending(mm) {
        let Hm = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Hm.from), this.toContextPos(Hm.from + Hm.insert.length), mm.doc.sliceString(Hm.from, Hm.to))
      }
      setSelection(mm) {
        let {
          main: Hm
        } = mm.selection, Um = this.toContextPos(Math.max(this.from, Math.min(this.to, Hm.anchor))), dm = this.toContextPos(Hm.head);
        this.editContext.selectionStart == Um && this.editContext.selectionEnd == dm || this.editContext.updateSelection(Um, dm)
      }
      rangeIsValid(mm) {
        let {
          head: Hm
        } = mm.selection.main;
        return !(this.from > 0 && Hm - this.from < 500 || this.to < mm.doc.length && this.to - Hm < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        mm = Math.min(mm, Hm);
        let Um = this.composing;
        return Um && Um.drifted ? Um.editorBase + (mm - Um.contextBase) : mm + this.from
      }
      toContextPos(mm) {
        let Hm = this.composing;
        return Hm && Hm.drifted ? Hm.contextBase + (mm - Hm.editorBase) : mm - this.from
      }
      destroy() {
        for (let mm in this.handlers) this.editContext.removeEventListener(mm, this.handlers[mm])
      }
    }
    class tx {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get mUm() {
        return this.viewState.mUm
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
        var Hm;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), mm.parent && mm.parent.appendChild(this.dom);
        let {
          dispatch: Um
        } = mm;
        this.dispatchTransactions = mm.dispatchTransactions || Um && (mm => mm.forEach((mm => Um(mm, this)))) || (mm => this.update(mm)), this.dispatch = this.dispatch.bind(this), this._root = mm.root || function(mm) {
          for (; mm;) {
            if (mm && (9 == mm.nodeType || 11 == mm.nodeType && mm.host)) return mm;
            mm = mm.assignedSlot || mm.parentNode
          }
          return null
        }(mm.parent) || document, this.viewState = new Dx(this, mm.state || dm.m.create(mm)), mm.scrollTo && mm.scrollTo.is(EH) && (this.viewState.scrollTarget = mm.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(GH).map((mm => new YH(mm)));
        for (let dm of this.plugins) dm.update(this);
        this.observer = new qx(this), this.inputState = new Ld(this), this.inputState.ensureHandlers(this.plugins), this.docView = new uU(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Hm = document.fonts) || void 0 === Hm ? void 0 : Hm.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        let xm = 1 == Hm.length && Hm[0] instanceof dm.L ? Hm : 1 == Hm.length && Array.isArray(Hm[0]) ? Hm[0] : [this.state.update(...Hm)];
        this.dispatchTransactions(xm, this)
      }
      update(mm) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let Hm, Um = !1,
          xm = !1,
          Am = this.state;
        for (let dm of mm) {
          if (dm.startState != Am) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Am = dm.state
        }
        if (this.destroyed) return void(this.viewState.state = Am);
        let Dm = this.hasFocus,
          Bm = 0,
          Pm = null;
        mm.some((mm => mm.annotation(Cd))) ? (this.inputState.notifiedFocused = Dm, Bm = 1) : Dm != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Dm, Pm = nd(Am, Dm), Pm || (Bm = 1));
        let Lm = this.observer.delayedAndroidKey,
          Fm = null;
        if (Lm ? (this.observer.clearDelayedAndroidKey(), Fm = this.observer.readChange(), (Fm && !this.state.doc.eq(Am.doc) || !this.state.selection.eq(Am.selection)) && (Fm = null)) : this.observer.clear(), Am.facet(dm.m.phrases) != this.state.facet(dm.m.phrases)) return this.setState(Am);
        Hm = hU.create(this, Am, mm), Hm.flags |= Bm;
        let hm = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let Hm of mm) {
            if (hm && (hm = hm.map(Hm.changes)), Hm.scrollIntoView) {
              let {
                main: mm
              } = Hm.state.selection, {
                x: Um,
                y: xm
              } = this.state.facet(tx.cursorScrollMargin);
              hm = new yH(mm.empty ? mm : dm.j.cursor(mm.head, mm.head > mm.anchor ? -1 : 1), "nearest", "nearest", xm, Um)
            }
            for (let mm of Hm.effects) mm.is(EH) && (hm = mm.value.clip(this.state))
          }
          this.viewState.update(Hm, hm), this.bidiCache = Cx.update(this.bidiCache, Hm.changes), Hm.empty || (this.updatePlugins(Hm), this.inputState.update(Hm)), Um = this.docView.update(Hm), this.state.facet(LU) != this.styleModules && this.mountStyles(), xm = this.updateAttrs(), this.showAnnouncements(mm), this.docView.updateSelection(Um, mm.some((mm => mm.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (Hm.startState.facet(kx) != Hm.state.facet(kx) && (this.viewState.mustMeasureContent = !0), (Um || xm || hm || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Um && this.docViewUpdate(), !Hm.empty)
          for (let dm of this.state.facet(zH)) try {
            dm(Hm)
          } catch (bm) {
            WH(this.state, bm, "update listener")
          }(Pm || Fm) && Promise.resolve().then((() => {
            Pm && this.state == Pm.startState && this.dispatch(Pm), Fm && !Ad(this, Fm) && Lm.force && AH(this.contentDOM, Lm.key, Lm.keyCode)
          }))
      }
      setState(mm) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = mm);
        this.updateState = 2;
        let Hm = this.hasFocus;
        try {
          for (let mm of this.plugins) mm.destroy(this);
          this.viewState = new Dx(this, mm), this.plugins = mm.facet(GH).map((mm => new YH(mm))), this.pluginMap.clear();
          for (let mm of this.plugins) mm.update(this);
          this.docView.destroy(), this.docView = new uU(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        Hm && this.focus(), this.requestMeasure()
      }
      updatePlugins(mm) {
        let Hm = mm.startState.facet(GH),
          Um = mm.state.facet(GH);
        if (Hm != Um) {
          let dm = [];
          for (let xm of Um) {
            let Um = Hm.indexOf(xm);
            if (Um < 0) dm.push(new YH(xm));
            else {
              let Hm = this.plugins[Um];
              Hm.mustUpdate = mm, dm.push(Hm)
            }
          }
          for (let Hm of this.plugins) Hm.mustUpdate != mm && Hm.destroy(this);
          this.plugins = dm, this.pluginMap.clear()
        } else
          for (let dm of this.plugins) dm.mustUpdate = mm;
        for (let dm = 0; dm < this.plugins.length; dm++) this.plugins[dm].update(this);
        Hm != Um && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let Hm of this.plugins) {
          let Um = Hm.value;
          if (Um && Um.docViewUpdate) try {
            Um.docViewUpdate(this)
          } catch (mm) {
            WH(this.state, mm, "doc view update listener")
          }
        }
      }
      measure() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, mm && this.observer.forceFlush();
        let Hm = null,
          Um = this.viewState.scrollParent,
          dm = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: xm,
            scrollAnchorHeight: Am
          } = this.viewState;
        Math.abs(dm - this.viewState.scrollOffset) > 1 && (Am = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let mm = 0;; mm++) {
            if (Am < 0)
              if (DH(Um || this.win)) xm = -1, Am = this.viewState.heightMap.height;
              else {
                let mm = this.viewState.scrollAnchorAt(dm);
                xm = mm.from, Am = mm.top
              } this.updateState = 1;
            let Bm = this.viewState.measure();
            if (!Bm && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (mm > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Pm = [];
            4 & Bm || ([this.measureRequests, Pm] = [Pm, this.measureRequests]);
            let Lm = Pm.map((mm => {
                try {
                  return mm.read(this)
                } catch (Hm) {
                  return WH(this.state, Hm), Zx
                }
              })),
              Fm = hU.create(this, this.state, []),
              hm = !1;
            Fm.flags |= Bm, Hm ? Hm.flags |= Bm : Hm = Fm, this.updateState = 2, Fm.empty || (this.updatePlugins(Fm), this.inputState.update(Fm), this.updateAttrs(), hm = this.docView.update(Fm), hm && this.docViewUpdate());
            for (let mm = 0; mm < Pm.length; mm++)
              if (Lm[mm] != Zx) try {
                let Hm = Pm[mm];
                Hm.write && Hm.write(Lm[mm], this)
              } catch (Dm) {
                WH(this.state, Dm)
              }
            if (hm && this.docView.updateSelection(!0), !Fm.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Am = -1;
                  continue
                } {
                  let mm = ((xm < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(xm).top) - Am) / this.scaleY;
                  if ((mm > 1 || mm < -1) && (Um == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    dm += mm, Um ? Um.scrollTop += mm : this.win.scrollBy(0, mm), Am = -1;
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
        if (Hm && !Hm.empty)
          for (let Bm of this.state.facet(zH)) Bm(Hm)
      }
      get themeClasses() {
        return lx + " " + (this.state.facet(Rx) ? Nx : Ix) + " " + this.state.facet(kx)
      }
      updateAttrs() {
        let mm = nx(this, iH, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          Hm = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(OH) ? "true" : "false",
            class: "cm-content",
            style: `${Qm.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (Hm["aria-readonly"] = "true"), nx(this, mU, Hm);
        let Um = this.observer.ignore((() => {
          let Um = tm(this.contentDOM, this.contentAttrs, Hm),
            dm = tm(this.dom, this.editorAttrs, mm);
          return Um || dm
        }));
        return this.editorAttrs = mm, this.contentAttrs = Hm, Um
      }
      showAnnouncements(mm) {
        let Hm = !0;
        for (let Um of mm)
          for (let mm of Um.effects)
            if (mm.is(tx.announce)) {
              Hm && (this.announceDOM.textContent = ""), Hm = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = mm.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(LU);
        let mm = this.state.facet(tx.cspNonce);
        xm.d.mount(this.root, this.styleModules.concat(Mx).reverse(), mm ? {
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
            for (let Hm = 0; Hm < this.measureRequests.length; Hm++)
              if (this.measureRequests[Hm].key === mm.key) return void(this.measureRequests[Hm] = mm);
          this.measureRequests.push(mm)
        }
      }
      plugin(mm) {
        let Hm = this.pluginMap.get(mm);
        return (void 0 === Hm || Hm && Hm.plugin != mm) && this.pluginMap.set(mm, Hm = this.plugins.find((Hm => Hm.plugin == mm)) || null), Hm && Hm.update(this).value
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
      moveByChar(mm, Hm, Um) {
        return OU(this, mm, EU(this, mm, Hm, Um))
      }
      moveByGroup(mm, Hm) {
        return OU(this, mm, EU(this, mm, Hm, (Hm => function(mm, Hm, Um) {
          let xm = mm.state.charCategorizer(Hm),
            Am = xm(Um);
          return mm => {
            let Hm = xm(mm);
            return Am == dm.i.Space && (Am = Hm), Am == Hm
          }
        }(this, mm.head, Hm))))
      }
      visualLineSide(mm, Hm) {
        let Um = this.bidiSpans(mm),
          xm = this.textDirectionAt(mm.from),
          Am = Um[Hm ? Um.length - 1 : 0];
        return dm.j.cursor(Am.side(Hm, xm) + mm.from, Am.forward(!Hm, xm) ? 1 : -1)
      }
      moveToLineBoundary(mm, Hm) {
        return function(mm, Hm, Um, xm) {
          let Am = yU(mm, Hm.head, Hm.assoc || -1),
            Dm = xm && Am.type == Cm.Text && (mm.lineWrapping || Am.widgetLineBreaks) ? mm.coordsAtPos(Hm.assoc < 0 && Hm.head > Am.from ? Hm.head - 1 : Hm.head) : null;
          if (Dm) {
            let Hm = mm.dom.getBoundingClientRect(),
              xm = mm.textDirectionAt(Am.from),
              Bm = mm.posAtCoords({
                x: Um == (xm == FH.LTR) ? Hm.right - 1 : Hm.left + 1,
                y: (Dm.top + Dm.bottom) / 2
              });
            if (null != Bm) return dm.j.cursor(Bm, Um ? -1 : 1)
          }
          return dm.j.cursor(Um ? Am.to : Am.from, Um ? -1 : 1)
        }(this, mm, Hm, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(mm, Hm, Um) {
        return OU(this, mm, function(mm, Hm, Um, xm) {
          let Am = Hm.head,
            Dm = Um ? 1 : -1;
          if (Am == (Um ? mm.state.doc.length : 0)) return dm.j.cursor(Am, Hm.assoc);
          let Bm, Pm = Hm.goalColumn,
            Lm = mm.contentDOM.getBoundingClientRect(),
            Fm = mm.coordsAtPos(Am, Hm.assoc || ((Hm.empty ? Um : Hm.head == Hm.from) ? 1 : -1)),
            hm = mm.documentTop;
          if (Fm) null == Pm && (Pm = Fm.left - Lm.left), Bm = Dm < 0 ? Fm.top : Fm.bottom;
          else {
            let Hm = mm.viewState.lineBlockAt(Am);
            null == Pm && (Pm = Math.min(Lm.right - Lm.left, mm.defaultCharacterWidth * (Am - Hm.from))), Bm = (Dm < 0 ? Hm.top : Hm.bottom) + hm
          }
          let bm = Lm.left + Pm,
            am = mm.viewState.heightOracle.textHeight >> 1,
            km = null !== xm && void 0 !== xm ? xm : am;
          for (let Rm = 0;; Rm += am) {
            let Hm = Bm + (km + Rm) * Dm,
              xm = GU(mm, {
                x: bm,
                y: Hm
              }, !1, Dm);
            if (Um ? Hm > Lm.bottom : Hm < Lm.top) return dm.j.cursor(xm.pos, xm.assoc);
            let Am = mm.coordsAtPos(xm.pos, xm.assoc),
              Fm = Am ? (Am.top + Am.bottom) / 2 : 0;
            if (!Am || (Um ? Fm > Bm : Fm < Bm)) return dm.j.cursor(xm.pos, xm.assoc, void 0, Pm)
          }
        }(this, mm, Hm, Um))
      }
      domAtPos(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(mm, Hm)
      }
      posAtDOM(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(mm, Hm)
      }
      posAtCoords(mm) {
        let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Um = GU(this, mm, Hm);
        return Um && Um.pos
      }
      posAndSideAtCoords(mm) {
        let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), GU(this, mm, Hm)
      }
      coordsAtPos(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Um = this.docView.coordsAt(mm, Hm);
        if (!Um || Um.left == Um.right) return Um;
        let dm = this.state.doc.lineAt(mm),
          xm = this.bidiSpans(dm);
        return Gm(Um, xm[pH.find(xm, mm - dm.from, -1, Hm)].dir == FH.LTR == Hm > 0)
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
        return !this.state.facet(SH) || mm < this.viewport.from || mm > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(mm))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(mm) {
        if (mm.length > jx) return vH(mm.length);
        let Hm, Um = this.textDirectionAt(mm.from);
        for (let xm of this.bidiCache)
          if (xm.from == mm.from && xm.dir == Um && (xm.fresh || MH(xm.isolates, Hm = DU(this, mm)))) return xm.order;
        Hm || (Hm = DU(this, mm));
        let dm = cH(mm.text, Um, Hm);
        return this.bidiCache.push(new Cx(mm.from, mm.to, Um, Hm, !0, dm)), dm
      }
      get hasFocus() {
        var mm;
        return (this.dom.ownerDocument.hasFocus() || Qm.safari && (null === (mm = this.inputState) || void 0 === mm ? void 0 : mm.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          dH(this.contentDOM), this.docView.updateSelection()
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
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Um, xm, Am, Dm;
        return EH.of(new yH("number" == typeof mm ? dm.j.cursor(mm) : mm, null !== (Um = Hm.y) && void 0 !== Um ? Um : "nearest", null !== (xm = Hm.x) && void 0 !== xm ? xm : "nearest", null !== (Am = Hm.yMargin) && void 0 !== Am ? Am : 5, null !== (Dm = Hm.xMargin) && void 0 !== Dm ? Dm : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: mm,
          scrollLeft: Hm
        } = this.scrollDOM, Um = this.viewState.scrollAnchorAt(mm);
        return EH.of(new yH(dm.j.cursor(Um.from), "start", "start", Um.top - mm, Hm, !0))
      }
      setTabFocusMode(mm) {
        null == mm ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof mm ? this.inputState.tabFocusMode = mm ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + mm)
      }
      static domEventHandlers(mm) {
        return wH.define((() => ({})), {
          eventHandlers: mm
        })
      }
      static domEventObservers(mm) {
        return wH.define((() => ({})), {
          eventObservers: mm
        })
      }
      static theme(mm, Hm) {
        let Um = xm.d.newName(),
          dm = [kx.of(Um), LU.of(px(`.${Um}`, mm))];
        return Hm && Hm.dark && dm.push(Rx.of(!0)), dm
      }
      static baseTheme(mm) {
        return dm.t.lowest(LU.of(px("." + lx, mm, sx)))
      }
      static findFromDOM(mm) {
        var Hm;
        let Um = mm.querySelector(".cm-content"),
          dm = Um && aU.get(Um) || aU.get(mm);
        return (null === (Hm = null === dm || void 0 === dm ? void 0 : dm.root) || void 0 === Hm ? void 0 : Hm.view) || null
      }
    }
    tx.styleModule = LU, tx.inputHandler = JH, tx.clipboardInputFilter = TH, tx.clipboardOutputFilter = eH, tx.scrollHandler = gH, tx.focusChangeEffect = uH, tx.perLineTextDirection = SH, tx.exceptionSink = oH, tx.updateListener = zH, tx.editable = OH, tx.mouseSelectionStyle = nH, tx.dragMovesSelection = CH, tx.clickAddsSelectionRange = ZH, tx.KH = HU, tx.blockWrappers = UU, tx.outerDecorations = dU, tx.atomicRanges = xU, tx.bidiIsolatedRanges = AU, tx.cursorScrollMargin = dm.o.define({
      combine: mm => {
        let Hm = 5,
          Um = 5;
        for (let dm of mm) "number" == typeof dm ? Hm = Um = dm : ({
          x: Hm,
          y: Um
        } = dm);
        return {
          x: Hm,
          y: Um
        }
      }
    }), tx.scrollMargins = BU, tx.darkTheme = Rx, tx.cspNonce = dm.o.define({
      combine: mm => mm.length ? mm[0] : ""
    }), tx.contentAttributes = mU, tx.editorAttributes = iH, tx.lineWrapping = tx.contentAttributes.of({
      class: "cm-lineWrapping"
    }), tx.announce = dm.E.define();
    const jx = 4096,
      Zx = {};
    class Cx {
      constructor(mm, Hm, Um, dm, xm, Am) {
        this.from = mm, this.to = Hm, this.dir = Um, this.isolates = dm, this.fresh = xm, this.order = Am
      }
      static update(mm, Hm) {
        if (Hm.empty && !mm.some((mm => mm.fresh))) return mm;
        let Um = [],
          dm = mm.length ? mm[mm.length - 1].dir : FH.LTR;
        for (let xm = Math.max(0, mm.length - 10); xm < mm.length; xm++) {
          let Am = mm[xm];
          Am.dir != dm || Hm.touchesRange(Am.from, Am.to) || Um.push(new Cx(Hm.mapPos(Am.from, 1), Hm.mapPos(Am.to, -1), Am.dir, Am.isolates, !1, Am.order))
        }
        return Um
      }
    }

    function nx(mm, Hm, Um) {
      for (let dm = mm.state.facet(Hm), xm = dm.length - 1; xm >= 0; xm--) {
        let Hm = dm[xm],
          Am = "function" == typeof Hm ? Hm(mm) : Hm;
        Am && qm(Am, Um)
      }
      return Um
    }
    const ox = Qm.mac ? "mac" : Qm.windows ? "win" : Qm.linux ? "linux" : "key";

    function zx(mm, Hm, Um) {
      return Hm.altKey && (mm = "Alt-" + mm), Hm.ctrlKey && (mm = "Ctrl-" + mm), Hm.metaKey && (mm = "Meta-" + mm), !1 !== Um && Hm.shiftKey && (mm = "Shift-" + mm), mm
    }
    const Jx = dm.t.default(tx.domEventHandlers({
        keydown: (mm, Hm) => Ex(ex(Hm.state), mm, Hm, "editor")
      })),
      ux = dm.o.define({
        enables: Jx
      }),
      Tx = new WeakMap;

    function ex(mm) {
      let Hm = mm.facet(ux),
        Um = Tx.get(Hm);
      return Um || Tx.set(Hm, Um = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ox,
          Um = Object.create(null),
          dm = Object.create(null),
          xm = (mm, Hm) => {
            let Um = dm[mm];
            if (null == Um) dm[mm] = Hm;
            else if (Um != Hm) throw new Error("Key binding " + mm + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Am = (mm, dm, Am, Dm, Bm) => {
            var Pm, Lm;
            let Fm = Um[mm] || (Um[mm] = Object.create(null)),
              hm = dm.split(/ (?!$)/).map((mm => function(mm, Hm) {
                const Um = mm.split(/-(?!$)/);
                let dm, xm, Am, Dm, Bm = Um[Um.length - 1];
                "Space" == Bm && (Bm = " ");
                for (let Pm = 0; Pm < Um.length - 1; ++Pm) {
                  const mm = Um[Pm];
                  if (/^(cmd|meta|m)$/i.test(mm)) Dm = !0;
                  else if (/^a(lt)?$/i.test(mm)) dm = !0;
                  else if (/^(c|ctrl|control)$/i.test(mm)) xm = !0;
                  else if (/^s(hift)?$/i.test(mm)) Am = !0;
                  else {
                    if (!/^mod$/i.test(mm)) throw new Error("Unrecognized modifier name: " + mm);
                    "mac" == Hm ? Dm = !0 : xm = !0
                  }
                }
                return dm && (Bm = "Alt-" + Bm), xm && (Bm = "Ctrl-" + Bm), Dm && (Bm = "Meta-" + Bm), Am && (Bm = "Shift-" + Bm), Bm
              }(mm, Hm)));
            for (let Hm = 1; Hm < hm.length; Hm++) {
              let Um = hm.slice(0, Hm).join(" ");
              xm(Um, !0), Fm[Um] || (Fm[Um] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [Hm => {
                  let dm = rx = {
                    view: Hm,
                    prefix: Um,
                    scope: mm
                  };
                  return setTimeout((() => {
                    rx == dm && (rx = null)
                  }), gx), !0
                }]
              })
            }
            let bm = hm.join(" ");
            xm(bm, !1);
            let am = Fm[bm] || (Fm[bm] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Lm = null === (Pm = Fm._any) || void 0 === Pm ? void 0 : Pm.run) || void 0 === Lm ? void 0 : Lm.slice()) || []
            });
            Am && am.run.push(Am), Dm && (am.preventDefault = !0), Bm && (am.stopPropagation = !0)
          };
        for (let Dm of mm) {
          let mm = Dm.scope ? Dm.scope.split(" ") : ["editor"];
          if (Dm.any)
            for (let Hm of mm) {
              let mm = Um[Hm] || (Um[Hm] = Object.create(null));
              mm._any || (mm._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: dm
              } = Dm;
              for (let Hm in mm) mm[Hm].run.push((mm => dm(mm, yx)))
            }
          let dm = Dm[Hm] || Dm.key;
          if (dm)
            for (let Hm of mm) Am(Hm, dm, Dm.run, Dm.preventDefault, Dm.stopPropagation), Dm.shift && Am(Hm, "Shift-" + dm, Dm.shift, Dm.preventDefault, Dm.stopPropagation)
        }
        return Um
      }(Hm.reduce(((mm, Hm) => mm.concat(Hm)), []))), Um
    }

    function Sx(mm, Hm, Um) {
      return Ex(ex(mm.state), Hm, mm, Um)
    }
    let rx = null;
    const gx = 4e3;
    let yx = null;

    function Ex(mm, Hm, Um, xm) {
      yx = Hm;
      let Lm = function(mm) {
          var Hm = !(Bm && mm.metaKey && mm.shiftKey && !mm.ctrlKey && !mm.altKey || Pm && mm.shiftKey && mm.key && 1 == mm.key.length || "Unidentified" == mm.key) && mm.key || (mm.shiftKey ? Dm : Am)[mm.keyCode] || mm.key || "Unidentified";
          return "Esc" == Hm && (Hm = "Escape"), "Del" == Hm && (Hm = "Delete"), "Left" == Hm && (Hm = "ArrowLeft"), "Up" == Hm && (Hm = "ArrowUp"), "Right" == Hm && (Hm = "ArrowRight"), "Down" == Hm && (Hm = "ArrowDown"), Hm
        }(Hm),
        Fm = (0, dm.N)(Lm, 0),
        hm = (0, dm.R)(Fm) == Lm.length && " " != Lm,
        bm = "",
        am = !1,
        km = !1,
        Rm = !1;
      rx && rx.view == Um && rx.scope == xm && (bm = rx.prefix + " ", Rd.indexOf(Hm.keyCode) < 0 && (km = !0, rx = null));
      let lm, Im, Nm = new Set,
        sm = mm => {
          if (mm) {
            for (let Hm of mm.run)
              if (!Nm.has(Hm) && (Nm.add(Hm), Hm(Um))) return mm.stopPropagation && (Rm = !0), !0;
            mm.preventDefault && (mm.stopPropagation && (Rm = !0), km = !0)
          }
          return !1
        },
        pm = mm[xm];
      return pm && (sm(pm[bm + zx(Lm, Hm, !hm)]) ? am = !0 : !hm || !(Hm.altKey || Hm.metaKey || Hm.ctrlKey) || Qm.windows && Hm.ctrlKey && Hm.altKey || Qm.mac && Hm.altKey && !Hm.ctrlKey && !Hm.metaKey || !(lm = Am[Hm.keyCode]) || lm == Lm ? hm && Hm.shiftKey && sm(pm[bm + zx(Lm, Hm, !0)]) && (am = !0) : (sm(pm[bm + zx(lm, Hm, !0)]) || Hm.shiftKey && (Im = Dm[Hm.keyCode]) != Lm && Im != lm && sm(pm[bm + zx(Im, Hm, !1)])) && (am = !0), !am && sm(pm._any) && (am = !0)), km && (am = !0), am && Rm && Hm.stopPropagation(), yx = null, am
    }
    class Vx {
      constructor(mm, Hm, Um, dm, xm) {
        this.className = mm, this.left = Hm, this.top = Um, this.width = dm, this.height = xm
      }
      draw() {
        let mm = document.createElement("div");
        return mm.className = this.className, this.adjust(mm), mm
      }
      update(mm, Hm) {
        return Hm.className == this.className && (this.adjust(mm), !0)
      }
      adjust(mm) {
        mm.style.left = this.left + "px", mm.style.top = this.top + "px", null != this.width && (mm.style.width = this.width + "px"), mm.style.height = this.height + "px"
      }
      eq(mm) {
        return this.left == mm.left && this.top == mm.top && this.width == mm.width && this.height == mm.height && this.className == mm.className
      }
      static forRange(mm, Hm, Um) {
        if (Um.empty) {
          let dm = mm.coordsAtPos(Um.head, Um.assoc || 1);
          if (!dm) return [];
          let xm = Wx(mm);
          return [new Vx(Hm, dm.left - xm.left, dm.top - xm.top, null, dm.bottom - dm.top)]
        }
        return function(mm, Hm, Um) {
          if (Um.to <= mm.viewport.from || Um.from >= mm.viewport.to) return [];
          let dm = Math.max(Um.from, mm.viewport.from),
            xm = Math.min(Um.to, mm.viewport.to),
            Am = mm.textDirection == FH.LTR,
            Dm = mm.contentDOM,
            Bm = Dm.getBoundingClientRect(),
            Pm = Wx(mm),
            Lm = Dm.querySelector(".cm-line"),
            Fm = Lm && window.getComputedStyle(Lm),
            hm = Bm.left + (Fm ? parseInt(Fm.paddingLeft) + Math.min(0, parseInt(Fm.textIndent)) : 0),
            bm = Bm.right - (Fm ? parseInt(Fm.paddingRight) : 0),
            am = yU(mm, dm, 1),
            km = yU(mm, xm, -1),
            Rm = am.type == Cm.Text ? am : null,
            lm = km.type == Cm.Text ? km : null;
          Rm && (mm.lineWrapping || am.widgetLineBreaks) && (Rm = Ox(mm, dm, 1, Rm));
          lm && (mm.lineWrapping || km.widgetLineBreaks) && (lm = Ox(mm, xm, -1, lm));
          if (Rm && lm && Rm.from == lm.from && Rm.to == lm.to) return Nm(sm(Um.from, Um.to, Rm));
          {
            let Hm = Rm ? sm(Um.from, null, Rm) : pm(am, !1),
              dm = lm ? sm(null, Um.to, lm) : pm(km, !0),
              xm = [];
            return (Rm || am).to < (lm || km).from - (Rm && lm ? 1 : 0) || am.widgetLineBreaks > 1 && Hm.bottom + mm.defaultLineHeight / 2 < dm.top ? xm.push(Im(hm, Hm.bottom, bm, dm.top)) : Hm.bottom < dm.top && mm.elementAtHeight((Hm.bottom + dm.top) / 2).type == Cm.Text && (Hm.bottom = dm.top = (Hm.bottom + dm.top) / 2), Nm(Hm).concat(xm).concat(Nm(dm))
          }

          function Im(mm, Um, dm, xm) {
            return new Vx(Hm, mm - Pm.left, Um - Pm.top, Math.max(0, dm - mm), xm - Um)
          }

          function Nm(mm) {
            let {
              top: Hm,
              bottom: Um,
              horizontal: dm
            } = mm, xm = [];
            for (let Am = 0; Am < dm.length; Am += 2) xm.push(Im(dm[Am], Hm, dm[Am + 1], Um));
            return xm
          }

          function sm(Hm, Um, dm) {
            let xm = 1e9,
              Dm = -1e9,
              Bm = [];

            function Pm(Hm, Um, Pm, Lm, Fm) {
              let am = mm.coordsAtPos(Hm, Hm == dm.to ? -2 : 2),
                km = mm.coordsAtPos(Pm, Pm == dm.from ? 2 : -2);
              am && km && (xm = Math.min(am.top, km.top, xm), Dm = Math.max(am.bottom, km.bottom, Dm), Fm == FH.LTR ? Bm.push(Am && Um ? hm : am.left, Am && Lm ? bm : km.right) : Bm.push(!Am && Lm ? hm : km.left, !Am && Um ? bm : am.right))
            }
            let Lm = null !== Hm && void 0 !== Hm ? Hm : dm.from,
              Fm = null !== Um && void 0 !== Um ? Um : dm.to;
            for (let Am of mm.mUm)
              if (Am.to > Lm && Am.from < Fm)
                for (let dm = Math.max(Am.from, Lm), xm = Math.min(Am.to, Fm);;) {
                  let Am = mm.state.doc.lineAt(dm);
                  for (let Dm of mm.bidiSpans(Am)) {
                    let mm = Dm.from + Am.from,
                      Bm = Dm.to + Am.from;
                    if (mm >= xm) break;
                    Bm > dm && Pm(Math.max(mm, dm), null == Hm && mm <= Lm, Math.min(Bm, xm), null == Um && Bm >= Fm, Dm.dir)
                  }
                  if (dm = Am.to + 1, dm >= xm) break
                }
            return 0 == Bm.length && Pm(Lm, null == Hm, Fm, null == Um, mm.textDirection), {
              top: xm,
              bottom: Dm,
              horizontal: Bm
            }
          }

          function pm(mm, Hm) {
            let Um = Bm.top + (Hm ? mm.top : mm.bottom);
            return {
              top: Um,
              bottom: Um,
              horizontal: []
            }
          }
        }(mm, Hm, Um)
      }
    }

    function Wx(mm) {
      let Hm = mm.scrollDOM.getBoundingClientRect();
      return {
        left: (mm.textDirection == FH.LTR ? Hm.left : Hm.right - mm.scrollDOM.clientWidth * mm.scaleX) - mm.scrollDOM.scrollLeft * mm.scaleX,
        top: Hm.top - mm.scrollDOM.scrollTop * mm.scaleY
      }
    }

    function Ox(mm, Hm, Um, dm) {
      let xm = mm.coordsAtPos(Hm, 2 * Um);
      if (!xm) return dm;
      let Am = mm.dom.getBoundingClientRect(),
        Dm = (xm.top + xm.bottom) / 2,
        Bm = mm.posAtCoords({
          x: Am.left + 1,
          y: Dm
        }),
        Pm = mm.posAtCoords({
          x: Am.right - 1,
          y: Dm
        });
      return null == Bm || null == Pm ? dm : {
        from: Math.max(dm.from, Math.min(Bm, Pm)),
        to: Math.min(dm.to, Math.max(Bm, Pm))
      }
    }
    class fx {
      constructor(mm, Hm) {
        this.view = mm, this.layer = Hm, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = mm.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Hm.above && this.dom.classList.add("cm-layer-above"), Hm.class && this.dom.classList.add(Hm.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(mm.state), mm.requestMeasure(this.measureReq), Hm.mount && Hm.mount(this.dom, mm)
      }
      update(mm) {
        mm.startState.facet(Gx) != mm.state.facet(Gx) && this.setOrder(mm.state), (this.layer.update(mm, this.dom) || mm.geometryChanged) && (this.scale(), mm.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(mm) {
        !1 !== this.layer.updateOnDocViewUpdate && mm.requestMeasure(this.measureReq)
      }
      setOrder(mm) {
        let Hm = 0,
          Um = mm.facet(Gx);
        for (; Hm < Um.length && Um[Hm] != this.layer;) Hm++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Hm)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: mm,
          scaleY: Hm
        } = this.view;
        mm == this.scaleX && Hm == this.scaleY || (this.scaleX = mm, this.scaleY = Hm, this.dom.style.transform = `scale(${1/mm}, ${1/Hm})`)
      }
      draw(mm) {
        if (mm.length != this.drawn.length || mm.some(((mm, Hm) => {
            return Um = mm, dm = this.drawn[Hm], !(Um.constructor == dm.constructor && Um.eq(dm));
            var Um, dm
          }))) {
          let Hm = this.dom.firstChild,
            Um = 0;
          for (let dm of mm) dm.update && Hm && dm.constructor && this.drawn[Um].constructor && dm.update(Hm, this.drawn[Um]) ? (Hm = Hm.nextSibling, Um++) : this.dom.insertBefore(dm.draw(), Hm);
          for (; Hm;) {
            let mm = Hm.nextSibling;
            Hm.remove(), Hm = mm
          }
          this.drawn = mm, Qm.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const Gx = dm.o.define();

    function wx(mm) {
      return [wH.define((Hm => new fx(Hm, mm))), Gx.of(mm)]
    }
    const Yx = dm.o.define({
      combine: mm => (0, dm.V)(mm, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (mm, Hm) => Math.min(mm, Hm),
        drawRangeCursor: (mm, Hm) => mm || Hm
      })
    });

    function ix() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Yx.of(mm), HA, dA, xA, rH.of(!0)]
    }

    function mA(mm) {
      return mm.startState.facet(Yx) != mm.state.facet(Yx)
    }
    const HA = wx({
      above: !0,
      markers(mm) {
        let {
          state: Hm
        } = mm, Um = Hm.facet(Yx), xm = [];
        for (let Am of Hm.selection.ub) {
          let Dm = Am == Hm.selection.main;
          if (Am.empty || Um.drawRangeCursor && !(Dm && Qm.ios && Um.iosSelectionHandles)) {
            let Hm = Dm ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Um = Am.empty ? Am : dm.j.cursor(Am.head, Am.assoc);
            for (let dm of Vx.forRange(mm, Hm, Um)) xm.push(dm)
          }
        }
        return xm
      },
      update(mm, Hm) {
        mm.transactions.some((mm => mm.selection)) && (Hm.style.animationName = "cm-blink" == Hm.style.animationName ? "cm-blink2" : "cm-blink");
        let Um = mA(mm);
        return Um && UA(mm.state, Hm), mm.docChanged || mm.selectionSet || Um
      },
      mount(mm, Hm) {
        UA(Hm.state, mm)
      },
      class: "cm-cursorLayer"
    });

    function UA(mm, Hm) {
      Hm.style.animationDuration = mm.facet(Yx).cursorBlinkRate + "ms"
    }
    const dA = wx({
        above: !1,
        markers(mm) {
          let Hm = [],
            {
              main: Um,
              ub: xm
            } = mm.state.selection;
          for (let dm of xm)
            if (!dm.empty)
              for (let Um of Vx.forRange(mm, "cm-selectionBackground", dm)) Hm.push(Um);
          if (Qm.ios && !Um.empty && mm.state.facet(Yx).iosSelectionHandles) {
            for (let xm of Vx.forRange(mm, "cm-selectionHandle cm-selectionHandle-start", dm.j.cursor(Um.from, 1))) Hm.push(xm);
            for (let xm of Vx.forRange(mm, "cm-selectionHandle cm-selectionHandle-end", dm.j.cursor(Um.to, 1))) Hm.push(xm)
          }
          return Hm
        },
        update: (mm, Hm) => mm.docChanged || mm.selectionSet || mm.viewportChanged || mA(mm),
        class: "cm-selectionLayer"
      }),
      xA = dm.t.highest(tx.theme({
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
      AA = dm.E.define({
        map: (mm, Hm) => null == mm ? null : Hm.mapPos(mm)
      }),
      DA = dm.H.define({
        create: () => null,
        update: (mm, Hm) => (null != mm && (mm = Hm.changes.mapPos(mm)), Hm.effects.reduce(((mm, Hm) => Hm.is(AA) ? Hm.value : mm), mm))
      }),
      BA = wH.fromClass(class {
        constructor(mm) {
          this.view = mm, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(mm) {
          var Hm;
          let Um = mm.state.field(DA);
          null == Um ? null != this.cursor && (null === (Hm = this.cursor) || void 0 === Hm || Hm.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (mm.startState.field(DA) != Um || mm.docChanged || mm.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: mm
          } = this, Hm = mm.state.field(DA), Um = null != Hm && mm.coordsAtPos(Hm);
          if (!Um) return null;
          let dm = mm.scrollDOM.getBoundingClientRect();
          return {
            left: Um.left - dm.left + mm.scrollDOM.scrollLeft * mm.scaleX,
            top: Um.top - dm.top + mm.scrollDOM.scrollTop * mm.scaleY,
            height: Um.bottom - Um.top
          }
        }
        drawCursor(mm) {
          if (this.cursor) {
            let {
              scaleX: Hm,
              scaleY: Um
            } = this.view;
            mm ? (this.cursor.style.left = mm.left / Hm + "px", this.cursor.style.top = mm.top / Um + "px", this.cursor.style.height = mm.height / Um + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(mm) {
          this.view.state.field(DA) != mm && this.view.dispatch({
            effects: AA.of(mm)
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

    function PA() {
      return [DA, BA]
    }

    function LA(mm, Hm, Um, dm, xm) {
      Hm.lastIndex = 0;
      for (let Am, Dm = mm.iterRange(Um, dm), Bm = Um; !Dm.next().done; Bm += Dm.value.length)
        if (!Dm.lineBreak)
          for (; Am = Hm.exec(Dm.value);) xm(Bm + Am.index, Am)
    }
    class FA {
      constructor(mm) {
        const {
          regexp: Hm,
          decoration: Um,
          decorate: dm,
          boundary: xm,
          maxLength: Am = 1e3
        } = mm;
        if (!Hm.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = Hm, dm) this.addMatch = (mm, Hm, Um, xm) => dm(xm, Um, Um + mm[0].length, mm, Hm);
        else if ("function" == typeof Um) this.addMatch = (mm, Hm, dm, xm) => {
          let Am = Um(mm, Hm, dm);
          Am && xm(dm, dm + mm[0].length, Am)
        };
        else {
          if (!Um) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (mm, Hm, dm, xm) => xm(dm, dm + mm[0].length, Um)
        }
        this.boundary = xm, this.maxLength = Am
      }
      createDeco(mm) {
        let Hm = new dm.x,
          Um = Hm.add.bind(Hm);
        for (let {
            from: dm,
            to: xm
          }
          of
          function(mm, Hm) {
            let Um = mm.mUm;
            if (1 == Um.length && Um[0].from == mm.viewport.from && Um[0].to == mm.viewport.to) return Um;
            let dm = [];
            for (let {
                from: xm,
                to: Am
              }
              of Um) xm = Math.max(mm.state.doc.lineAt(xm).from, xm - Hm), Am = Math.min(mm.state.doc.lineAt(Am).to, Am + Hm), dm.length && dm[dm.length - 1].to >= xm ? dm[dm.length - 1].to = Am : dm.push({
              from: xm,
              to: Am
            });
            return dm
          }(mm, this.maxLength)) LA(mm.state.doc, this.regexp, dm, xm, ((Hm, dm) => this.addMatch(dm, mm, Hm, Um)));
        return Hm.finish()
      }
      updateDeco(mm, Hm) {
        let Um = 1e9,
          dm = -1;
        return mm.docChanged && mm.changes.iterChanges(((Hm, xm, Am, Dm) => {
          Dm >= mm.view.viewport.from && Am <= mm.view.viewport.to && (Um = Math.min(Am, Um), dm = Math.max(Dm, dm))
        })), mm.viewportMoved || dm - Um > 1e3 ? this.createDeco(mm.view) : dm > -1 ? this.updateRange(mm.view, Hm.map(mm.changes), Um, dm) : Hm
      }
      updateRange(mm, Hm, Um, dm) {
        for (let xm of mm.mUm) {
          let Am = Math.max(xm.from, Um),
            Dm = Math.min(xm.to, dm);
          if (Dm >= Am) {
            let Um = mm.state.doc.lineAt(Am),
              dm = Um.to < Dm ? mm.state.doc.lineAt(Dm) : Um,
              Bm = Math.max(xm.from, Um.from),
              Pm = Math.min(xm.to, dm.to);
            if (this.boundary) {
              for (; Am > Um.from; Am--)
                if (this.boundary.test(Um.text[Am - 1 - Um.from])) {
                  Bm = Am;
                  break
                } for (; Dm < dm.to; Dm++)
                if (this.boundary.test(dm.text[Dm - dm.from])) {
                  Pm = Dm;
                  break
                }
            }
            let Lm, Fm = [],
              hm = (mm, Hm, Um) => Fm.push(Um.range(mm, Hm));
            if (Um == dm)
              for (this.regexp.lastIndex = Bm - Um.from;
                (Lm = this.regexp.exec(Um.text)) && Lm.index < Pm - Um.from;) this.addMatch(Lm, mm, Lm.index + Um.from, hm);
            else LA(mm.state.doc, this.regexp, Bm, Pm, ((Hm, Um) => this.addMatch(Um, mm, Hm, hm)));
            Hm = Hm.update({
              filterFrom: Bm,
              filterTo: Pm,
              filter: (mm, Hm) => mm < Bm || Hm > Pm,
              add: Fm
            })
          }
        }
        return Hm
      }
    }
    const hA = null != /x/.unicode ? "gu" : "g",
      bA = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", hA),
      aA = {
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
    let kA = null;
    const RA = dm.o.define({
      combine(mm) {
        let Hm = (0, dm.V)(mm, {
          render: null,
          specialChars: bA,
          addSpecialChars: null
        });
        return (Hm.replaceTabs = ! function() {
          var mm;
          if (null == kA && "undefined" != typeof document && document.body) {
            let Hm = document.body.style;
            kA = null != (null !== (mm = Hm.tabSize) && void 0 !== mm ? mm : Hm.MozTabSize)
          }
          return kA || !1
        }()) && (Hm.specialChars = new RegExp("\t|" + Hm.specialChars.source, hA)), Hm.addSpecialChars && (Hm.specialChars = new RegExp(Hm.specialChars.source + "|" + Hm.addSpecialChars.source, hA)), Hm
      }
    });

    function lA() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [RA.of(mm), IA || (IA = wH.fromClass(class {
        constructor(mm) {
          this.view = mm, this.KH = nm.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(mm.state.facet(RA)), this.KH = this.decorator.createDeco(mm)
        }
        makeDecorator(mm) {
          return new FA({
            regexp: mm.specialChars,
            decoration: (Hm, Um, xm) => {
              let {
                doc: Am
              } = Um.state, Dm = (0, dm.N)(Hm[0], 0);
              if (9 == Dm) {
                let mm = Am.lineAt(xm),
                  Hm = Um.state.tabSize,
                  Dm = (0, dm.W)(mm.text, Hm, xm - mm.from);
                return nm.replace({
                  widget: new sA((Hm - Dm % Hm) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Dm] || (this.decorationCache[Dm] = nm.replace({
                widget: new NA(mm, Dm)
              }))
            },
            boundary: mm.replaceTabs ? void 0 : /[^]/
          })
        }
        update(mm) {
          let Hm = mm.state.facet(RA);
          mm.startState.facet(RA) != Hm ? (this.decorator = this.makeDecorator(Hm), this.KH = this.decorator.createDeco(mm.view)) : this.KH = this.decorator.updateDeco(mm, this.KH)
        }
      }, {
        KH: mm => mm.KH
      }))]
    }
    let IA = null;
    class NA extends Zm {
      constructor(mm, Hm) {
        super(), this.options = mm, this.code = Hm
      }
      eq(mm) {
        return mm.code == this.code
      }
      toDOM(mm) {
        let Hm = function(mm) {
            return mm >= 32 ? "\u2022" : 10 == mm ? "\u2424" : String.fromCharCode(9216 + mm)
          }(this.code),
          Um = mm.state.phrase("Control character") + " " + (aA[this.code] || "0x" + this.code.toString(16)),
          dm = this.options.render && this.options.render(this.code, Um, Hm);
        if (dm) return dm;
        let xm = document.createElement("span");
        return xm.textContent = Hm, xm.title = Um, xm.setAttribute("aria-label", Um), xm.className = "cm-specialChar", xm
      }
      ignoreEvent() {
        return !1
      }
    }
    class sA extends Zm {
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

    function pA() {
      return KA
    }
    const MA = nm.line({
        class: "cm-activeLine"
      }),
      KA = wH.fromClass(class {
        constructor(mm) {
          this.KH = this.getDeco(mm)
        }
        update(mm) {
          (mm.docChanged || mm.selectionSet) && (this.KH = this.getDeco(mm.view))
        }
        getDeco(mm) {
          let Hm = -1,
            Um = [];
          for (let dm of mm.state.selection.ub) {
            let xm = mm.lineBlockAt(dm.head);
            xm.from > Hm && (Um.push(MA.range(xm.from)), Hm = xm.from)
          }
          return nm.set(Um)
        }
      }, {
        KH: mm => mm.KH
      });
    class QA extends Zm {
      constructor(mm) {
        super(), this.content = mm
      }
      toDOM(mm) {
        let Hm = document.createElement("span");
        return Hm.className = "cm-placeholder", Hm.style.pointerEvents = "none", Hm.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(mm) : this.content.cloneNode(!0)), Hm.setAttribute("aria-hidden", "true"), Hm
      }
      coordsAt(mm) {
        let Hm = mm.firstChild ? ym(mm.firstChild) : [];
        if (!Hm.length) return null;
        let Um = window.getComputedStyle(mm.parentNode),
          dm = Gm(Hm[0], "rtl" != Um.direction),
          xm = parseInt(Um.lineHeight);
        return dm.bottom - dm.top > 1.5 * xm ? {
          left: dm.left,
          right: dm.right,
          top: dm.top,
          bottom: dm.top + xm
        } : dm
      }
      ignoreEvent() {
        return !1
      }
    }

    function qA(mm) {
      let Hm = wH.fromClass(class {
        constructor(Hm) {
          this.view = Hm, this.placeholder = mm ? nm.set([nm.widget({
            widget: new QA(mm),
            side: 1
          }).range(0)]) : nm.none
        }
        get KH() {
          return this.view.state.doc.length ? nm.none : this.placeholder
        }
      }, {
        KH: mm => mm.KH
      });
      return "string" == typeof mm ? [Hm, tx.contentAttributes.of({
        "aria-placeholder": mm
      })] : Hm
    }
    const cA = 2e3;

    function vA(mm, Hm) {
      let Um = mm.posAtCoords({
          x: Hm.clientX,
          y: Hm.clientY
        }, !1),
        xm = mm.state.doc.lineAt(Um),
        Am = Um - xm.from,
        Dm = Am > cA ? -1 : Am == xm.length ? function(mm, Hm) {
          let Um = mm.coordsAtPos(mm.viewport.from);
          return Um ? Math.round(Math.abs((Um.left - Hm) / mm.defaultCharacterWidth)) : -1
        }(mm, Hm.clientX) : (0, dm.W)(xm.text, mm.state.tabSize, Um - xm.from);
      return {
        line: xm.number,
        col: Dm,
        off: Am
      }
    }

    function XA(mm, Hm) {
      let Um = vA(mm, Hm),
        xm = mm.state.selection;
      return Um ? {
        update(mm) {
          if (mm.docChanged) {
            let Hm = mm.changes.mapPos(mm.startState.doc.line(Um.line).from),
              dm = mm.state.doc.lineAt(Hm);
            Um = {
              line: dm.number,
              col: Um.col,
              off: Math.min(Um.off, dm.length)
            }, xm = xm.map(mm.changes)
          }
        },
        get(Hm, Am, Dm) {
          let Bm = vA(mm, Hm);
          if (!Bm) return xm;
          let Pm = function(mm, Hm, Um) {
            let xm = Math.min(Hm.line, Um.line),
              Am = Math.max(Hm.line, Um.line),
              Dm = [];
            if (Hm.off > cA || Um.off > cA || Hm.col < 0 || Um.col < 0) {
              let Bm = Math.min(Hm.off, Um.off),
                Pm = Math.max(Hm.off, Um.off);
              for (let Hm = xm; Hm <= Am; Hm++) {
                let Um = mm.doc.line(Hm);
                Um.length <= Pm && Dm.push(dm.j.range(Um.from + Bm, Um.to + Pm))
              }
            } else {
              let Bm = Math.min(Hm.col, Um.col),
                Pm = Math.max(Hm.col, Um.col);
              for (let Hm = xm; Hm <= Am; Hm++) {
                let Um = mm.doc.line(Hm),
                  xm = (0, dm.bb)(Um.text, Bm, mm.tabSize, !0);
                if (xm < 0) Dm.push(dm.j.cursor(Um.to));
                else {
                  let Hm = (0, dm.bb)(Um.text, Pm, mm.tabSize);
                  Dm.push(dm.j.range(Um.from + xm, Um.from + Hm))
                }
              }
            }
            return Dm
          }(mm.state, Um, Bm);
          return Pm.length ? Dm ? dm.j.create(Pm.concat(xm.ub)) : dm.j.create(Pm) : xm
        }
      } : null
    }

    function tA(mm) {
      let Hm = (null === mm || void 0 === mm ? void 0 : mm.eventFilter) || (mm => mm.altKey && 0 == mm.button);
      return tx.mouseSelectionStyle.of(((mm, Um) => Hm(Um) ? XA(mm, Um) : null))
    }
    const jA = {
        Alt: [18, mm => !!mm.altKey],
        Control: [17, mm => !!mm.ctrlKey],
        Shift: [16, mm => !!mm.shiftKey],
        Meta: [91, mm => !!mm.metaKey]
      },
      ZA = {
        style: "cursor: crosshair"
      };

    function CA() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [Hm, Um] = jA[mm.key || "Alt"],
        dm = wH.fromClass(class {
          constructor(mm) {
            this.view = mm, this.isDown = !1
          }
          set(mm) {
            this.isDown != mm && (this.isDown = mm, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(mm) {
              this.set(mm.keyCode == Hm || Um(mm))
            },
            keyup(mm) {
              mm.keyCode != Hm && Um(mm) || this.set(!1)
            },
            mousemove(mm) {
              this.set(Um(mm))
            }
          }
        });
      return [dm, tx.contentAttributes.of((mm => {
        var Hm;
        return (null === (Hm = mm.plugin(dm)) || void 0 === Hm ? void 0 : Hm.isDown) ? ZA : null
      }))]
    }
    const nA = "-10000px";
    class oA {
      constructor(mm, Hm, Um, dm) {
        this.facet = Hm, this.createTooltipView = Um, this.removeTooltipView = dm, this.input = mm.state.facet(Hm), this.tooltips = this.input.filter((mm => mm));
        let xm = null;
        this.tooltipViews = this.tooltips.map((mm => xm = Um(mm, xm)))
      }
      update(mm, Hm) {
        var Um;
        let dm = mm.state.facet(this.facet),
          xm = dm.filter((mm => mm));
        if (dm === this.input) {
          for (let Hm of this.tooltipViews) Hm.update && Hm.update(mm);
          return !1
        }
        let Am = [],
          Dm = Hm ? [] : null;
        for (let Bm = 0; Bm < xm.length; Bm++) {
          let Um = xm[Bm],
            dm = -1;
          if (Um) {
            for (let mm = 0; mm < this.tooltips.length; mm++) {
              let Hm = this.tooltips[mm];
              Hm && Hm.create == Um.create && (dm = mm)
            }
            if (dm < 0) Am[Bm] = this.createTooltipView(Um, Bm ? Am[Bm - 1] : null), Dm && (Dm[Bm] = !!Um.above);
            else {
              let Um = Am[Bm] = this.tooltipViews[dm];
              Dm && (Dm[Bm] = Hm[dm]), Um.update && Um.update(mm)
            }
          }
        }
        for (let Bm of this.tooltipViews) Am.indexOf(Bm) < 0 && (this.removeTooltipView(Bm), null === (Um = Bm.destroy) || void 0 === Um || Um.call(Bm));
        return Hm && (Dm.forEach(((mm, Um) => Hm[Um] = mm)), Hm.length = Dm.length), this.input = dm, this.tooltips = xm, this.tooltipViews = Am, !0
      }
    }

    function zA(mm) {
      let Hm = mm.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: Hm.clientHeight,
        right: Hm.clientWidth
      }
    }
    const JA = dm.o.define({
        combine: mm => {
          var Hm, Um, dm;
          return {
            position: Qm.ios ? "absolute" : (null === (Hm = mm.find((mm => mm.position))) || void 0 === Hm ? void 0 : Hm.position) || "fixed",
            parent: (null === (Um = mm.find((mm => mm.parent))) || void 0 === Um ? void 0 : Um.parent) || null,
            tooltipSpace: (null === (dm = mm.find((mm => mm.tooltipSpace))) || void 0 === dm ? void 0 : dm.tooltipSpace) || zA
          }
        }
      }),
      uA = new WeakMap,
      TA = wH.fromClass(class {
        constructor(mm) {
          this.view = mm, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let Hm = mm.state.facet(JA);
          this.position = Hm.position, this.parent = Hm.parent, this.classes = mm.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new oA(mm, gA, ((mm, Hm) => this.createTooltip(mm, Hm)), (mm => {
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
          let Hm = this.manager.update(mm, this.above);
          Hm && this.observeIntersection();
          let Um = Hm || mm.geometryChanged,
            dm = mm.state.facet(JA);
          if (dm.position != this.position && !this.madeAbsolute) {
            this.position = dm.position;
            for (let mm of this.manager.tooltipViews) mm.dom.style.position = this.position;
            Um = !0
          }
          if (dm.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = dm.parent, this.createContainer();
            for (let mm of this.manager.tooltipViews) this.container.appendChild(mm.dom);
            Um = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Um && this.maybeMeasure()
        }
        createTooltip(mm, Hm) {
          let Um = mm.create(this.view),
            dm = Hm ? Hm.dom : null;
          if (Um.dom.classList.add("cm-tooltip"), mm.arrow && !Um.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let mm = document.createElement("div");
            mm.className = "cm-tooltip-arrow", Um.dom.appendChild(mm)
          }
          return Um.dom.style.position = this.position, Um.dom.style.top = nA, Um.dom.style.left = "0px", this.container.insertBefore(Um.dom, dm), Um.mount && Um.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Um.dom), Um
        }
        destroy() {
          var mm, Hm, Um;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let dm of this.manager.tooltipViews) dm.dom.remove(), null === (mm = dm.destroy) || void 0 === mm || mm.call(dm);
          this.parent && this.container.remove(), null === (Hm = this.resizeObserver) || void 0 === Hm || Hm.disconnect(), null === (Um = this.intersectionObserver) || void 0 === Um || Um.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let mm = 1,
            Hm = 1,
            Um = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: mm
            } = this.manager.tooltipViews[0];
            if (Qm.safari) {
              let Hm = mm.getBoundingClientRect();
              Um = Math.abs(Hm.top + 1e4) > 1 || Math.abs(Hm.left) > 1
            } else Um = !!mm.offsetParent && mm.offsetParent != this.container.ownerDocument.body
          }
          if (Um || "absolute" == this.position)
            if (this.parent) {
              let Um = this.parent.getBoundingClientRect();
              Um.width && Um.height && (mm = Um.width / this.parent.offsetWidth, Hm = Um.height / this.parent.offsetHeight)
            } else({
              scaleX: mm,
              scaleY: Hm
            } = this.view.viewState);
          let dm = this.view.scrollDOM.getBoundingClientRect(),
            xm = PU(this.view);
          return {
            visible: {
              left: dm.left + xm.left,
              top: dm.top + xm.top,
              right: dm.right - xm.right,
              bottom: dm.bottom - xm.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((mm, Hm) => {
              let Um = this.manager.tooltipViews[Hm];
              return Um.getCoords ? Um.getCoords(mm.pos) : this.view.coordsAtPos(mm.pos)
            })),
            size: this.manager.tooltipViews.map((mm => {
              let {
                dom: Hm
              } = mm;
              return Hm.getBoundingClientRect()
            })),
            space: this.view.state.facet(JA).tooltipSpace(this.view),
            scaleX: mm,
            scaleY: Hm,
            makeAbsolute: Um
          }
        }
        writeMeasure(mm) {
          var Hm;
          if (mm.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let mm of this.manager.tooltipViews) mm.dom.style.position = "absolute"
          }
          let {
            visible: Um,
            space: dm,
            scaleX: xm,
            scaleY: Am
          } = mm, Dm = [];
          for (let Bm = 0; Bm < this.manager.tooltips.length; Bm++) {
            let Pm = this.manager.tooltips[Bm],
              Lm = this.manager.tooltipViews[Bm],
              {
                dom: Fm
              } = Lm,
              hm = mm.pos[Bm],
              bm = mm.size[Bm];
            if (!hm || !1 !== Pm.clip && (hm.bottom <= Math.max(Um.top, dm.top) || hm.top >= Math.min(Um.bottom, dm.bottom) || hm.right < Math.max(Um.left, dm.left) - .1 || hm.left > Math.min(Um.right, dm.right) + .1)) {
              Fm.style.top = nA;
              continue
            }
            let am = Pm.arrow ? Lm.dom.querySelector(".cm-tooltip-arrow") : null,
              km = am ? 7 : 0,
              Rm = bm.right - bm.left,
              lm = null !== (Hm = uA.get(Lm)) && void 0 !== Hm ? Hm : bm.bottom - bm.top,
              Im = Lm.offset || rA,
              Nm = this.view.textDirection == FH.LTR,
              sm = bm.width > dm.right - dm.left ? Nm ? dm.left : dm.right - bm.width : Nm ? Math.max(dm.left, Math.min(hm.left - (am ? 14 : 0) + Im.x, dm.right - Rm)) : Math.min(Math.max(dm.left, hm.left - Rm + (am ? 14 : 0) - Im.x), dm.right - Rm),
              pm = this.above[Bm];
            !Pm.strictSide && (pm ? hm.top - lm - km - Im.y < dm.top : hm.bottom + lm + km + Im.y > dm.bottom) && pm == dm.bottom - hm.bottom > hm.top - dm.top && (pm = this.above[Bm] = !pm);
            let Mm = (pm ? hm.top - dm.top : dm.bottom - hm.bottom) - km;
            if (Mm < lm && !1 !== Lm.resize) {
              if (Mm < this.view.defaultLineHeight) {
                Fm.style.top = nA;
                continue
              }
              uA.set(Lm, lm), Fm.style.height = (lm = Mm) / Am + "px"
            } else Fm.style.height && (Fm.style.height = "");
            let Km = pm ? hm.top - lm - km - Im.y : hm.bottom + km + Im.y,
              Qm = sm + Rm;
            if (!0 !== Lm.overlap)
              for (let mm of Dm) mm.left < Qm && mm.right > sm && mm.top < Km + lm && mm.bottom > Km && (Km = pm ? mm.top - lm - 2 - km : mm.bottom + km + 2);
            if ("absolute" == this.position ? (Fm.style.top = (Km - mm.parent.top) / Am + "px", eA(Fm, (sm - mm.parent.left) / xm)) : (Fm.style.top = Km / Am + "px", eA(Fm, sm / xm)), am) {
              let mm = hm.left + (Nm ? Im.x : -Im.x) - (sm + 14 - 7);
              am.style.left = mm / xm + "px"
            }!0 !== Lm.overlap && Dm.push({
              left: sm,
              top: Km,
              right: Qm,
              bottom: Km + lm
            }), Fm.classList.toggle("cm-tooltip-above", pm), Fm.classList.toggle("cm-tooltip-below", !pm), Lm.positioned && Lm.positioned(mm.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let mm of this.manager.tooltipViews) mm.dom.style.top = nA
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function eA(mm, Hm) {
      let Um = parseInt(mm.style.left, 10);
      (isNaN(Um) || Math.abs(Hm - Um) > 1) && (mm.style.left = Hm + "px")
    }
    const SA = tx.baseTheme({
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
      rA = {
        x: 0,
        y: 0
      },
      gA = dm.o.define({
        enables: [TA, SA]
      }),
      yA = dm.o.define({
        combine: mm => mm.reduce(((mm, Hm) => mm.concat(Hm)), [])
      });
    class EA {
      static create(mm) {
        return new EA(mm)
      }
      constructor(mm) {
        this.view = mm, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new oA(mm, yA, ((mm, Hm) => this.createHostedView(mm, Hm)), (mm => mm.dom.remove()))
      }
      createHostedView(mm, Hm) {
        let Um = mm.create(this.view);
        return Um.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Um.dom, Hm ? Hm.dom.nextSibling : this.dom.firstChild), this.mounted && Um.mount && Um.mount(this.view), Um
      }
      mount(mm) {
        for (let Hm of this.manager.tooltipViews) Hm.mount && Hm.mount(mm);
        this.mounted = !0
      }
      positioned(mm) {
        for (let Hm of this.manager.tooltipViews) Hm.positioned && Hm.positioned(mm)
      }
      update(mm) {
        this.manager.update(mm)
      }
      destroy() {
        var mm;
        for (let Hm of this.manager.tooltipViews) null === (mm = Hm.destroy) || void 0 === mm || mm.call(Hm)
      }
      passProp(mm) {
        let Hm;
        for (let Um of this.manager.tooltipViews) {
          let dm = Um[mm];
          if (void 0 !== dm)
            if (void 0 === Hm) Hm = dm;
            else if (Hm !== dm) return
        }
        return Hm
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
    const VA = gA.compute([yA], (mm => {
      let Hm = mm.facet(yA);
      return 0 === Hm.length ? null : {
        pos: Math.min(...Hm.map((mm => mm.pos))),
        end: Math.max(...Hm.map((mm => {
          var Hm;
          return null !== (Hm = mm.end) && void 0 !== Hm ? Hm : mm.pos
        }))),
        create: EA.create,
        above: Hm[0].above,
        arrow: Hm.some((mm => mm.arrow))
      }
    }));
    class WA {
      constructor(mm, Hm, Um, dm, xm) {
        this.view = mm, this.source = Hm, this.field = Um, this.setHover = dm, this.hoverTime = xm, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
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
          lastMove: Hm
        } = this, Um = mm.docView.tile.nearest(Hm.target);
        if (!Um) return;
        let dm, xm = 1;
        if (Um.isWidget()) dm = Um.posAtStart;
        else {
          if (dm = mm.posAtCoords(Hm), null == dm) return;
          let Um = mm.coordsAtPos(dm);
          if (!Um || Hm.y < Um.top || Hm.y > Um.bottom || Hm.x < Um.left - mm.defaultCharacterWidth || Hm.x > Um.right + mm.defaultCharacterWidth) return;
          let Am = mm.bidiSpans(mm.state.doc.lineAt(dm)).find((mm => mm.from <= dm && mm.to >= dm)),
            Dm = Am && Am.dir == FH.RTL ? -1 : 1;
          xm = Hm.x < Um.left ? -Dm : Dm
        }
        let Am = this.source(mm, dm, xm);
        if (null === Am || void 0 === Am ? void 0 : Am.then) {
          let Hm = this.pending = {
            pos: dm
          };
          Am.then((Um => {
            this.pending == Hm && (this.pending = null, !Um || Array.isArray(Um) && !Um.length || mm.dispatch({
              effects: this.setHover.of(Array.isArray(Um) ? Um : [Um])
            }))
          }), (Hm => WH(mm.state, Hm, "hover tooltip")))
        } else !Am || Array.isArray(Am) && !Am.length || mm.dispatch({
          effects: this.setHover.of(Array.isArray(Am) ? Am : [Am])
        })
      }
      get tooltip() {
        let mm = this.view.plugin(TA),
          Hm = mm ? mm.manager.tooltips.findIndex((mm => mm.create == EA.create)) : -1;
        return Hm > -1 ? mm.manager.tooltipViews[Hm] : null
      }
      mousemove(mm) {
        var Hm, Um;
        this.lastMove = {
          x: mm.clientX,
          y: mm.clientY,
          target: mm.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: dm,
          tooltip: xm
        } = this;
        if (dm.length && xm && ! function(mm, Hm) {
            let Um, {
              left: dm,
              right: xm,
              top: Am,
              bottom: Dm
            } = mm.getBoundingClientRect();
            if (Um = mm.querySelector(".cm-tooltip-arrow")) {
              let mm = Um.getBoundingClientRect();
              Am = Math.min(mm.top, Am), Dm = Math.max(mm.bottom, Dm)
            }
            return Hm.clientX >= dm - OA && Hm.clientX <= xm + OA && Hm.clientY >= Am - OA && Hm.clientY <= Dm + OA
          }(xm.dom, mm) || this.pending) {
          let {
            pos: xm
          } = dm[0] || this.pending, Am = null !== (Um = null === (Hm = dm[0]) || void 0 === Hm ? void 0 : Hm.end) && void 0 !== Um ? Um : xm;
          (xm == Am ? this.view.posAtCoords(this.lastMove) == xm : function(mm, Hm, Um, dm, xm) {
            let Am = mm.scrollDOM.getBoundingClientRect(),
              Dm = mm.documentTop + mm.documentPadding.top + mm.contentHeight;
            if (Am.left > dm || Am.right < dm || Am.top > xm || Math.min(Am.bottom, Dm) < xm) return !1;
            let Bm = mm.posAtCoords({
              x: dm,
              y: xm
            }, !1);
            return Bm >= Hm && Bm <= Um
          }(this.view, xm, Am, mm.clientX, mm.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(mm) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: Hm
        } = this;
        if (Hm.length) {
          let {
            tooltip: Hm
          } = this;
          Hm && Hm.dom.contains(mm.relatedTarget) ? this.watchTooltipLeave(Hm.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(mm) {
        let Hm = Um => {
          mm.removeEventListener("mouseleave", Hm), this.active.length && !this.view.dom.contains(Um.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        mm.addEventListener("mouseleave", Hm)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const OA = 4;

    function fA(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Um = dm.E.define(),
        xm = dm.H.define({
          create: () => [],
          update(mm, xm) {
            if (mm.length && (Hm.hideOnChange && (xm.docChanged || xm.selection) ? mm = [] : Hm.hideOn && (mm = mm.filter((mm => !Hm.hideOn(xm, mm)))), xm.docChanged)) {
              let Hm = [];
              for (let Um of mm) {
                let mm = xm.changes.mapPos(Um.pos, -1, dm.p.TrackDel);
                if (null != mm) {
                  let dm = Object.assign(Object.create(null), Um);
                  dm.pos = mm, null != dm.end && (dm.end = xm.changes.mapPos(dm.end)), Hm.push(dm)
                }
              }
              mm = Hm
            }
            for (let Hm of xm.effects) Hm.is(Um) && (mm = Hm.value), Hm.is(wA) && (mm = []);
            return mm
          },
          provide: mm => yA.from(mm)
        });
      return {
        active: xm,
        extension: [xm, wH.define((dm => new WA(dm, mm, xm, Um, Hm.hoverTime || 300))), VA]
      }
    }

    function GA(mm, Hm) {
      let Um = mm.plugin(TA);
      if (!Um) return null;
      let dm = Um.manager.tooltips.indexOf(Hm);
      return dm < 0 ? null : Um.manager.tooltipViews[dm]
    }
    const wA = dm.E.define();
    const YA = dm.o.define({
      combine(mm) {
        let Hm, Um;
        for (let dm of mm) Hm = Hm || dm.topContainer, Um = Um || dm.bottomContainer;
        return {
          topContainer: Hm,
          bottomContainer: Um
        }
      }
    });

    function iA(mm, Hm) {
      let Um = mm.plugin(mD),
        dm = Um ? Um.specs.indexOf(Hm) : -1;
      return dm > -1 ? Um.panels[dm] : null
    }
    const mD = wH.fromClass(class {
      constructor(mm) {
        this.input = mm.state.facet(dD), this.specs = this.input.filter((mm => mm)), this.panels = this.specs.map((Hm => Hm(mm)));
        let Hm = mm.state.facet(YA);
        this.top = new HD(mm, !0, Hm.topContainer), this.bottom = new HD(mm, !1, Hm.bottomContainer), this.top.sync(this.panels.filter((mm => mm.top))), this.bottom.sync(this.panels.filter((mm => !mm.top)));
        for (let Um of this.panels) Um.dom.classList.add("cm-panel"), Um.mount && Um.mount()
      }
      update(mm) {
        let Hm = mm.state.facet(YA);
        this.top.container != Hm.topContainer && (this.top.sync([]), this.top = new HD(mm.view, !0, Hm.topContainer)), this.bottom.container != Hm.bottomContainer && (this.bottom.sync([]), this.bottom = new HD(mm.view, !1, Hm.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Um = mm.state.facet(dD);
        if (Um != this.input) {
          let Hm = Um.filter((mm => mm)),
            dm = [],
            xm = [],
            Am = [],
            Dm = [];
          for (let Um of Hm) {
            let Hm, Bm = this.specs.indexOf(Um);
            Bm < 0 ? (Hm = Um(mm.view), Dm.push(Hm)) : (Hm = this.panels[Bm], Hm.update && Hm.update(mm)), dm.push(Hm), (Hm.top ? xm : Am).push(Hm)
          }
          this.specs = Hm, this.panels = dm, this.top.sync(xm), this.bottom.sync(Am);
          for (let mm of Dm) mm.dom.classList.add("cm-panel"), mm.mount && mm.mount()
        } else
          for (let dm of this.panels) dm.update && dm.update(mm)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: mm => tx.scrollMargins.of((Hm => {
        let Um = Hm.plugin(mm);
        return Um && {
          top: Um.top.scrollMargin(),
          bottom: Um.bottom.scrollMargin()
        }
      }))
    });
    class HD {
      constructor(mm, Hm, Um) {
        this.view = mm, this.top = Hm, this.container = Um, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(mm) {
        for (let Hm of this.panels) Hm.destroy && mm.indexOf(Hm) < 0 && Hm.destroy();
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
        for (let Hm of this.panels)
          if (Hm.dom.parentNode == this.dom) {
            for (; mm != Hm.dom;) mm = UD(mm);
            mm = mm.nextSibling
          } else this.dom.insertBefore(Hm.dom, mm);
        for (; mm;) mm = UD(mm)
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

    function UD(mm) {
      let Hm = mm.nextSibling;
      return mm.remove(), Hm
    }
    const dD = dm.o.define({
      enables: mD
    });

    function xD(mm, Hm) {
      let Um, xm = new Promise((mm => Um = mm)),
        Am = mm => function(mm, Hm, Um) {
          let dm = Hm.content ? Hm.content(mm, (() => Dm(null))) : null;
          if (!dm) {
            if (dm = (0, hm.e)("form"), Hm.input) {
              let mm = (0, hm.e)("input", Hm.input);
              /^(text|password|number|email|tel|url)$/.test(mm.type) && mm.classList.add("cm-textfield"), mm.name || (mm.name = "input"), dm.appendChild((0, hm.e)("label", (Hm.label || "") + ": ", mm))
            } else dm.appendChild(document.createTextNode(Hm.label || ""));
            dm.appendChild(document.createTextNode(" ")), dm.appendChild((0, hm.e)("button", {
              class: "cm-button",
              type: "submit"
            }, Hm.submitLabel || "OK"))
          }
          let xm = "FORM" == dm.nodeName ? [dm] : dm.querySelectorAll("form");
          for (let Bm = 0; Bm < xm.length; Bm++) {
            let mm = xm[Bm];
            mm.addEventListener("keydown", (Hm => {
              27 == Hm.keyCode ? (Hm.preventDefault(), Dm(null)) : 13 == Hm.keyCode && (Hm.preventDefault(), Dm(mm))
            })), mm.addEventListener("submit", (Hm => {
              Hm.preventDefault(), Dm(mm)
            }))
          }
          let Am = (0, hm.e)("div", dm, (0, hm.e)("button", {
            onclick: () => Dm(null),
            "aria-label": mm.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          Hm.class && (Am.className = Hm.class);

          function Dm(Hm) {
            Am.contains(Am.ownerDocument.activeElement) && mm.focus(), Um(Hm)
          }
          return Am.classList.add("cm-dialog"), {
            dom: Am,
            top: Hm.top,
            mount: () => {
              if (Hm.focus) {
                let mm;
                mm = "string" == typeof Hm.focus ? dm.querySelector(Hm.focus) : dm.querySelector("input") || dm.querySelector("button"), mm && "select" in mm ? mm.select() : mm && "focus" in mm && mm.focus()
              }
            }
          }
        }(mm, Hm, Um);
      mm.state.field(AD, !1) ? mm.dispatch({
        effects: DD.of(Am)
      }) : mm.dispatch({
        effects: dm.E.appendConfig.of(AD.init((() => [Am])))
      });
      let Dm = BD.of(Am);
      return {
        close: Dm,
        result: xm.then((Hm => ((mm.win.queueMicrotask || (Hm => mm.win.setTimeout(Hm, 10)))((() => {
          mm.state.field(AD).indexOf(Am) > -1 && mm.dispatch({
            effects: Dm
          })
        })), Hm)))
      }
    }
    const AD = dm.H.define({
        create: () => [],
        update(mm, Hm) {
          for (let Um of Hm.effects) Um.is(DD) ? mm = [Um.value].concat(mm) : Um.is(BD) && (mm = mm.filter((mm => mm != Um.value)));
          return mm
        },
        provide: mm => dD.computeN([mm], (Hm => Hm.field(mm)))
      }),
      DD = dm.E.define(),
      BD = dm.E.define();
    class PD extends dm.C {
      compare(mm) {
        return this == mm || this.constructor == mm.constructor && this.eq(mm)
      }
      eq(mm) {
        return !1
      }
      destroy(mm) {}
    }
    PD.prototype.elementClass = "", PD.prototype.toDOM = void 0, PD.prototype.mapMode = dm.p.TrackBefore, PD.prototype.startSide = PD.prototype.endSide = -1, PD.prototype.point = !0;
    const LD = dm.o.define(),
      FD = dm.o.define(),
      hD = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => dm.A.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      bD = dm.o.define();

    function aD(mm) {
      return [RD(), bD.of({
        ...hD,
        ...mm
      })]
    }
    const kD = dm.o.define({
      combine: mm => mm.some((mm => mm))
    });

    function RD(mm) {
      let Hm = [lD];
      return mm && !1 === mm.fixed && Hm.push(kD.of(!0)), Hm
    }
    const lD = wH.fromClass(class {
      constructor(mm) {
        this.view = mm, this.domAfter = null, this.prevViewport = mm.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = mm.state.facet(bD).map((Hm => new pD(mm, Hm))), this.fixed = !mm.state.facet(kD);
        for (let Hm of this.gutters) "after" == Hm.config.side ? this.getDOMAfter().appendChild(Hm.dom) : this.dom.appendChild(Hm.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), mm.scrollDOM.insertBefore(this.dom, mm.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(mm) {
        if (this.updateGutters(mm)) {
          let Hm = this.prevViewport,
            Um = mm.view.viewport,
            dm = Math.min(Hm.to, Um.to) - Math.max(Hm.from, Um.from);
          this.syncGutters(dm < .8 * (Um.to - Um.from))
        }
        if (mm.geometryChanged) {
          let mm = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = mm, this.domAfter && (this.domAfter.style.minHeight = mm)
        }
        this.view.state.facet(kD) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = mm.view.viewport
      }
      syncGutters(mm) {
        let Hm = this.dom.nextSibling;
        mm && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Um = dm.A.iter(this.view.state.facet(LD), this.view.viewport.from),
          xm = [],
          Am = this.gutters.map((mm => new sD(mm, this.view.viewport, -this.view.documentPadding.top)));
        for (let dm of this.view.viewportLineBlocks)
          if (xm.length && (xm = []), Array.isArray(dm.type)) {
            let mm = !0;
            for (let Hm of dm.type)
              if (Hm.type == Cm.Text && mm) {
                ND(Um, xm, Hm.from);
                for (let mm of Am) mm.line(this.view, Hm, xm);
                mm = !1
              } else if (Hm.widget)
              for (let mm of Am) mm.widget(this.view, Hm)
          } else if (dm.type == Cm.Text) {
          ND(Um, xm, dm.from);
          for (let mm of Am) mm.line(this.view, dm, xm)
        } else if (dm.widget)
          for (let mm of Am) mm.widget(this.view, dm);
        for (let dm of Am) dm.finish();
        mm && (this.view.scrollDOM.insertBefore(this.dom, Hm), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(mm) {
        let Hm = mm.startState.facet(bD),
          Um = mm.state.facet(bD),
          xm = mm.docChanged || mm.heightChanged || mm.viewportChanged || !dm.A.eq(mm.startState.facet(LD), mm.state.facet(LD), mm.view.viewport.from, mm.view.viewport.to);
        if (Hm == Um)
          for (let dm of this.gutters) dm.update(mm) && (xm = !0);
        else {
          xm = !0;
          let dm = [];
          for (let xm of Um) {
            let Um = Hm.indexOf(xm);
            Um < 0 ? dm.push(new pD(this.view, xm)) : (this.gutters[Um].update(mm), dm.push(this.gutters[Um]))
          }
          for (let mm of this.gutters) mm.dom.remove(), dm.indexOf(mm) < 0 && mm.destroy();
          for (let mm of dm) "after" == mm.config.side ? this.getDOMAfter().appendChild(mm.dom) : this.dom.appendChild(mm.dom);
          this.gutters = dm
        }
        return xm
      }
      destroy() {
        for (let mm of this.gutters) mm.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: mm => tx.scrollMargins.of((Hm => {
        let Um = Hm.plugin(mm);
        if (!Um || 0 == Um.gutters.length || !Um.fixed) return null;
        let dm = Um.dom.offsetWidth * Hm.scaleX,
          xm = Um.domAfter ? Um.domAfter.offsetWidth * Hm.scaleX : 0;
        return Hm.textDirection == FH.LTR ? {
          left: dm,
          right: xm
        } : {
          right: dm,
          left: xm
        }
      }))
    });

    function ID(mm) {
      return Array.isArray(mm) ? mm : [mm]
    }

    function ND(mm, Hm, Um) {
      for (; mm.value && mm.from <= Um;) mm.from == Um && Hm.push(mm.value), mm.next()
    }
    class sD {
      constructor(mm, Hm, Um) {
        this.gutter = mm, this.height = Um, this.i = 0, this.cursor = dm.A.iter(mm.markers, Hm.from)
      }
      addElement(mm, Hm, Um) {
        let {
          gutter: dm
        } = this, xm = (Hm.top - this.height) / mm.scaleY, Am = Hm.height / mm.scaleY;
        if (this.i == dm.elements.length) {
          let Hm = new MD(mm, Am, xm, Um);
          dm.elements.push(Hm), dm.dom.appendChild(Hm.dom)
        } else dm.elements[this.i].update(mm, Am, xm, Um);
        this.height = Hm.bottom, this.i++
      }
      line(mm, Hm, Um) {
        let dm = [];
        ND(this.cursor, dm, Hm.from), Um.length && (dm = dm.concat(Um));
        let xm = this.gutter.config.lineMarker(mm, Hm, dm);
        xm && dm.unshift(xm);
        let Am = this.gutter;
        (0 != dm.length || Am.config.renderEmptyElements) && this.addElement(mm, Hm, dm)
      }
      widget(mm, Hm) {
        let Um = this.gutter.config.widgetMarker(mm, Hm.widget, Hm),
          dm = Um ? [Um] : null;
        for (let xm of mm.state.facet(FD)) {
          let Um = xm(mm, Hm.widget, Hm);
          Um && (dm || (dm = [])).push(Um)
        }
        dm && this.addElement(mm, Hm, dm)
      }
      finish() {
        let mm = this.gutter;
        for (; mm.elements.length > this.i;) {
          let Hm = mm.elements.pop();
          mm.dom.removeChild(Hm.dom), Hm.destroy()
        }
      }
    }
    class pD {
      constructor(mm, Hm) {
        this.view = mm, this.config = Hm, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Um in Hm.domEventHandlers) this.dom.addEventListener(Um, (dm => {
          let xm, Am = dm.target;
          if (Am != this.dom && this.dom.contains(Am)) {
            for (; Am.parentNode != this.dom;) Am = Am.parentNode;
            let mm = Am.getBoundingClientRect();
            xm = (mm.top + mm.bottom) / 2
          } else xm = dm.clientY;
          let Dm = mm.lineBlockAtHeight(xm - mm.documentTop);
          Hm.domEventHandlers[Um](mm, Dm, dm) && dm.preventDefault()
        }));
        this.markers = ID(Hm.markers(mm)), Hm.initialSpacer && (this.spacer = new MD(mm, 0, 0, [Hm.initialSpacer(mm)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(mm) {
        let Hm = this.markers;
        if (this.markers = ID(this.config.markers(mm.view)), this.spacer && this.config.updateSpacer) {
          let Hm = this.config.updateSpacer(this.spacer.markers[0], mm);
          Hm != this.spacer.markers[0] && this.spacer.update(mm.view, 0, 0, [Hm])
        }
        let Um = mm.view.viewport;
        return !dm.A.eq(this.markers, Hm, Um.from, Um.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(mm)
      }
      destroy() {
        for (let mm of this.elements) mm.destroy()
      }
    }
    class MD {
      constructor(mm, Hm, Um, dm) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(mm, Hm, Um, dm)
      }
      update(mm, Hm, Um, dm) {
        this.height != Hm && (this.height = Hm, this.dom.style.height = Hm + "px"), this.above != Um && (this.dom.style.marginTop = (this.above = Um) ? Um + "px" : ""),
          function(mm, Hm) {
            if (mm.length != Hm.length) return !1;
            for (let Um = 0; Um < mm.length; Um++)
              if (!mm[Um].compare(Hm[Um])) return !1;
            return !0
          }(this.markers, dm) || this.setMarkers(mm, dm)
      }
      setMarkers(mm, Hm) {
        let Um = "cm-gutterElement",
          dm = this.dom.firstChild;
        for (let xm = 0, Am = 0;;) {
          let Dm = Am,
            Bm = xm < Hm.length ? Hm[xm++] : null,
            Pm = !1;
          if (Bm) {
            let mm = Bm.elementClass;
            mm && (Um += " " + mm);
            for (let Hm = Am; Hm < this.markers.length; Hm++)
              if (this.markers[Hm].compare(Bm)) {
                Dm = Hm, Pm = !0;
                break
              }
          } else Dm = this.markers.length;
          for (; Am < Dm;) {
            let mm = this.markers[Am++];
            if (mm.toDOM) {
              mm.destroy(dm);
              let Hm = dm.nextSibling;
              dm.remove(), dm = Hm
            }
          }
          if (!Bm) break;
          Bm.toDOM && (Pm ? dm = dm.nextSibling : this.dom.insertBefore(Bm.toDOM(mm), dm)), Pm && Am++
        }
        this.dom.className = Um, this.markers = Hm
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const KD = dm.o.define(),
      QD = dm.o.define(),
      qD = dm.o.define({
        combine: mm => (0, dm.V)(mm, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(mm, Hm) {
            let Um = Object.assign({}, mm);
            for (let dm in Hm) {
              let mm = Um[dm],
                xm = Hm[dm];
              Um[dm] = mm ? (Hm, Um, dm) => mm(Hm, Um, dm) || xm(Hm, Um, dm) : xm
            }
            return Um
          }
        })
      });
    class cD extends PD {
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

    function vD(mm, Hm) {
      return mm.state.facet(qD).formatNumber(Hm, mm.state)
    }
    const XD = bD.compute([qD], (mm => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: mm => mm.state.facet(KD),
      lineMarker: (mm, Hm, Um) => Um.some((mm => mm.toDOM)) ? null : new cD(vD(mm, mm.state.doc.lineAt(Hm.from).number)),
      widgetMarker: (mm, Hm, Um) => {
        for (let dm of mm.state.facet(QD)) {
          let xm = dm(mm, Hm, Um);
          if (xm) return xm
        }
        return null
      },
      lineMarkerChange: mm => mm.startState.facet(qD) != mm.state.facet(qD),
      initialSpacer: mm => new cD(vD(mm, jD(mm.state.doc.lines))),
      updateSpacer(mm, Hm) {
        let Um = vD(Hm.view, jD(Hm.view.state.doc.lines));
        return Um == mm.number ? mm : new cD(Um)
      },
      domEventHandlers: mm.facet(qD).domEventHandlers,
      side: "before"
    })));

    function tD() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [qD.of(mm), RD(), XD]
    }

    function jD(mm) {
      let Hm = 9;
      for (; Hm < mm;) Hm = 10 * Hm + 9;
      return Hm
    }
    const ZD = new class extends PD {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      CD = LD.compute(["selection"], (mm => {
        let Hm = [],
          Um = -1;
        for (let dm of mm.selection.ub) {
          let xm = mm.doc.lineAt(dm.head).from;
          xm > Um && (Um = xm, Hm.push(ZD.range(xm)))
        }
        return dm.A.of(Hm)
      }));

    function nD() {
      return CD
    }
  },
  55394: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => zm,
      C: () => km,
      c: () => dm,
      g: () => am,
      i: () => Dm,
      m: () => Fm,
      q: () => Lm,
      t: () => om,
      w: () => Jm
    });
    const dm = 1024;
    let xm = 0;
    class Am {
      constructor(mm, Hm) {
        this.from = mm, this.to = Hm
      }
    }
    class Dm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = xm++, this.perNode = !!mm.perNode, this.deserialize = mm.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = mm.combine || null
      }
      add(mm) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof mm && (mm = Lm.match(mm)), Hm => {
          let Um = mm(Hm);
          return void 0 === Um ? null : [this, Um]
        }
      }
    }
    Dm.closedBy = new Dm({
      deserialize: mm => mm.split(" ")
    }), Dm.openedBy = new Dm({
      deserialize: mm => mm.split(" ")
    }), Dm.group = new Dm({
      deserialize: mm => mm.split(" ")
    }), Dm.isolate = new Dm({
      deserialize: mm => {
        if (mm && "rtl" != mm && "ltr" != mm && "auto" != mm) throw new RangeError("Invalid value for isolate: " + mm);
        return mm || "auto"
      }
    }), Dm.contextHash = new Dm({
      perNode: !0
    }), Dm.lookAhead = new Dm({
      perNode: !0
    }), Dm.mounted = new Dm({
      perNode: !0
    });
    class Bm {
      constructor(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = mm, this.overlay = Hm, this.parser = Um, this.bracketed = dm
      }
      static get(mm) {
        return mm && mm.props && mm.props[Dm.mounted.id]
      }
    }
    const Pm = Object.create(null);
    class Lm {
      constructor(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = mm, this.props = Hm, this.id = Um, this.flags = dm
      }
      static define(mm) {
        let Hm = mm.props && mm.props.length ? Object.create(null) : Pm,
          Um = (mm.top ? 1 : 0) | (mm.skipped ? 2 : 0) | (mm.error ? 4 : 0) | (null == mm.name ? 8 : 0),
          dm = new Lm(mm.name || "", Hm, mm.id, Um);
        if (mm.props)
          for (let xm of mm.props)
            if (Array.isArray(xm) || (xm = xm(dm)), xm) {
              if (xm[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              Hm[xm[0].id] = xm[1]
            } return dm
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
          let Hm = this.prop(Dm.group);
          return !!Hm && Hm.indexOf(mm) > -1
        }
        return this.id == mm
      }
      static match(mm) {
        let Hm = Object.create(null);
        for (let Um in mm)
          for (let dm of Um.split(" ")) Hm[dm] = mm[Um];
        return mm => {
          for (let Um = mm.prop(Dm.group), dm = -1; dm < (Um ? Um.length : 0); dm++) {
            let xm = Hm[dm < 0 ? mm.name : Um[dm]];
            if (xm) return xm
          }
        }
      }
    }
    Lm.none = new Lm("", Object.create(null), 0, 8);
    class Fm {
      constructor(mm) {
        this.types = mm;
        for (let Hm = 0; Hm < mm.length; Hm++)
          if (mm[Hm].id != Hm) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let mm = [];
        for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        for (let xm of this.types) {
          let Hm = null;
          for (let mm of Um) {
            let Um = mm(xm);
            if (Um) {
              Hm || (Hm = Object.assign({}, xm.props));
              let mm = Um[1],
                dm = Um[0];
              dm.combine && dm.id in Hm && (mm = dm.combine(Hm[dm.id], mm)), Hm[dm.id] = mm
            }
          }
          mm.push(Hm ? new Lm(xm.name, Hm, xm.id, xm.flags) : xm)
        }
        return new Fm(mm)
      }
    }
    const hm = new WeakMap,
      bm = new WeakMap;
    var am;
    ! function(mm) {
      mm[mm.ExcludeBuffers = 1] = "ExcludeBuffers", mm[mm.IncludeAnonymous = 2] = "IncludeAnonymous", mm[mm.IgnoreMounts = 4] = "IgnoreMounts", mm[mm.IgnoreOverlays = 8] = "IgnoreOverlays", mm[mm.EnterBracketed = 16] = "EnterBracketed"
    }(am || (am = {}));
    class km {
      constructor(mm, Hm, Um, dm, xm) {
        if (this.type = mm, this.children = Hm, this.positions = Um, this.length = dm, this.props = null, xm && xm.length) {
          this.props = Object.create(null);
          for (let [mm, Hm] of xm) this.props["number" == typeof mm ? mm : mm.id] = Hm
        }
      }
      toString() {
        let mm = Bm.get(this);
        if (mm && !mm.overlay) return mm.tree.toString();
        let Hm = "";
        for (let Um of this.children) {
          let mm = Um.toString();
          mm && (Hm && (Hm += ","), Hm += mm)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Hm.length ? "(" + Hm + ")" : "") : Hm
      }
      cursor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new tm(this.topNode, mm)
      }
      cursorAt(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Um = hm.get(this) || this.topNode,
          dm = new tm(Um);
        return dm.moveTo(mm, Hm), hm.set(this, dm._tree), dm
      }
      get topNode() {
        return new pm(this, 0, 0, null)
      }
      resolve(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Um = Nm(hm.get(this) || this.topNode, mm, Hm, !1);
        return hm.set(this, Um), Um
      }
      resolveInner(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Um = Nm(bm.get(this) || this.topNode, mm, Hm, !0);
        return bm.set(this, Um), Um
      }
      resolveStack(mm) {
        return function(mm, Hm, Um) {
          let dm = mm.resolveInner(Hm, Um),
            xm = null;
          for (let Am = dm instanceof pm ? dm : dm.context.parent; Am; Am = Am.parent)
            if (Am.index < 0) {
              let mm = Am.parent;
              (xm || (xm = [dm])).push(mm.resolve(Hm, Um)), Am = mm
            } else {
              let mm = Bm.get(Am.tree);
              if (mm && mm.overlay && mm.overlay[0].from <= Hm && mm.overlay[mm.overlay.length - 1].to >= Hm) {
                let Dm = new pm(mm.tree, mm.overlay[0].from + Am.from, -1, Am);
                (xm || (xm = [dm])).push(Nm(Dm, Hm, Um, !1))
              }
            } return xm ? cm(xm) : dm
        }(this, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(mm) {
        let {
          enter: Hm,
          leave: Um,
          from: dm = 0,
          to: xm = this.length
        } = mm, Am = mm.mode || 0, Dm = (Am & am.IncludeAnonymous) > 0;
        for (let Bm = this.cursor(Am | am.IncludeAnonymous);;) {
          let mm = !1;
          if (Bm.from <= xm && Bm.to >= dm && (!Dm && Bm.type.isAnonymous || !1 !== Hm(Bm))) {
            if (Bm.firstChild()) continue;
            mm = !0
          }
          for (; mm && Um && (Dm || !Bm.type.isAnonymous) && Um(Bm), !Bm.nextSibling();) {
            if (!Bm.parent()) return;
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
          for (let Hm in this.props) mm.push([+Hm, this.props[Hm]]);
        return mm
      }
      balance() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : nm(Lm.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((mm, Hm, Um) => new km(this.type, mm, Hm, Um, this.propValues)), mm.makeTree || ((mm, Hm, Um) => new km(Lm.none, mm, Hm, Um)))
      }
      static build(mm) {
        return function(mm) {
          var Hm;
          let {
            buffer: Um,
            nodeSet: xm,
            maxBufferLength: Am = dm,
            reused: Bm = [],
            minRepeatType: Pm = xm.types.length
          } = mm, Lm = Array.isArray(Um) ? new Rm(Um, Um.length) : Um, Fm = xm.types, hm = 0, bm = 0;

          function am(mm, Hm, Um, dm, Dm, km) {
            let {
              id: Rm,
              start: Qm,
              end: qm,
              size: cm
            } = Lm, Xm = bm, tm = hm;
            if (cm < 0) {
              if (Lm.next(), -1 == cm) {
                let Hm = Bm[Rm];
                return Um.push(Hm), void dm.push(Qm - mm)
              }
              if (-3 == cm) return void(hm = Rm);
              if (-4 == cm) return void(bm = Rm);
              throw new RangeError(`Unrecognized record size: ${cm}`)
            }
            let jm, Zm, Cm = Fm[Rm],
              om = Qm - mm;
            if (qm - Qm <= Am && (Zm = Mm(Lm.pos - Hm, Dm))) {
              let Hm = new Uint16Array(Zm.size - Zm.skip),
                Um = Lm.pos - Zm.size,
                dm = Hm.length;
              for (; Lm.pos > Um;) dm = Km(Zm.start, Hm, dm);
              jm = new lm(Hm, qm - Zm.start, xm), om = Zm.start - mm
            } else {
              let mm = Lm.pos - cm;
              Lm.next();
              let Hm = [],
                Um = [],
                dm = Rm >= Pm ? Rm : -1,
                xm = 0,
                Dm = qm;
              for (; Lm.pos > mm;) dm >= 0 && Lm.id == dm && Lm.size >= 0 ? (Lm.end <= Dm - Am && (sm(Hm, Um, Qm, xm, Lm.end, Dm, dm, Xm, tm), xm = Hm.length, Dm = Lm.end), Lm.next()) : km > 2500 ? Im(Qm, mm, Hm, Um) : am(Qm, mm, Hm, Um, dm, km + 1);
              if (dm >= 0 && xm > 0 && xm < Hm.length && sm(Hm, Um, Qm, xm, Qm, Dm, dm, Xm, tm), Hm.reverse(), Um.reverse(), dm > -1 && xm > 0) {
                let mm = Nm(Cm, tm);
                jm = nm(Cm, Hm, Um, 0, Hm.length, 0, qm - Qm, mm, mm)
              } else jm = pm(Cm, Hm, Um, qm - Qm, Xm - qm, tm)
            }
            Um.push(jm), dm.push(om)
          }

          function Im(mm, Hm, Um, dm) {
            let Dm = [],
              Bm = 0,
              Pm = -1;
            for (; Lm.pos > Hm;) {
              let {
                id: mm,
                start: Hm,
                end: Um,
                size: dm
              } = Lm;
              if (dm > 4) Lm.next();
              else {
                if (Pm > -1 && Hm < Pm) break;
                Pm < 0 && (Pm = Um - Am), Dm.push(mm, Hm, Um), Bm++, Lm.next()
              }
            }
            if (Bm) {
              let Hm = new Uint16Array(4 * Bm),
                Am = Dm[Dm.length - 2];
              for (let mm = Dm.length - 3, Um = 0; mm >= 0; mm -= 3) Hm[Um++] = Dm[mm], Hm[Um++] = Dm[mm + 1] - Am, Hm[Um++] = Dm[mm + 2] - Am, Hm[Um++] = Um;
              Um.push(new lm(Hm, Dm[2] - Am, xm)), dm.push(Am - mm)
            }
          }

          function Nm(mm, Hm) {
            return (Um, dm, xm) => {
              let Am, Bm, Pm = 0,
                Lm = Um.length - 1;
              if (Lm >= 0 && (Am = Um[Lm]) instanceof km) {
                if (!Lm && Am.type == mm && Am.length == xm) return Am;
                (Bm = Am.prop(Dm.lookAhead)) && (Pm = dm[Lm] + Am.length + Bm)
              }
              return pm(mm, Um, dm, xm, Pm, Hm)
            }
          }

          function sm(mm, Hm, Um, dm, Am, Dm, Bm, Pm, Lm) {
            let Fm = [],
              hm = [];
            for (; mm.length > dm;) Fm.push(mm.pop()), hm.push(Hm.pop() + Um - Am);
            mm.push(pm(xm.types[Bm], Fm, hm, Dm - Am, Pm - Dm, Lm)), Hm.push(Am - Um)
          }

          function pm(mm, Hm, Um, dm, xm, Am, Bm) {
            if (Am) {
              let mm = [Dm.contextHash, Am];
              Bm = Bm ? [mm].concat(Bm) : [mm]
            }
            if (xm > 25) {
              let mm = [Dm.lookAhead, xm];
              Bm = Bm ? [mm].concat(Bm) : [mm]
            }
            return new km(mm, Hm, Um, dm, Bm)
          }

          function Mm(mm, Hm) {
            let Um = Lm.fork(),
              dm = 0,
              xm = 0,
              Dm = 0,
              Bm = Um.end - Am,
              Fm = {
                size: 0,
                start: 0,
                skip: 0
              };
            mm: for (let Am = Um.pos - mm; Um.pos > Am;) {
              let mm = Um.size;
              if (Um.id == Hm && mm >= 0) {
                Fm.size = dm, Fm.start = xm, Fm.skip = Dm, Dm += 4, dm += 4, Um.next();
                continue
              }
              let Lm = Um.pos - mm;
              if (mm < 0 || Lm < Am || Um.start < Bm) break;
              let hm = Um.id >= Pm ? 4 : 0,
                bm = Um.start;
              for (Um.next(); Um.pos > Lm;) {
                if (Um.size < 0) {
                  if (-3 != Um.size && -4 != Um.size) break mm;
                  hm += 4
                } else Um.id >= Pm && (hm += 4);
                Um.next()
              }
              xm = bm, dm += mm, Dm += hm
            }
            return (Hm < 0 || dm == mm) && (Fm.size = dm, Fm.start = xm, Fm.skip = Dm), Fm.size > 4 ? Fm : void 0
          }

          function Km(mm, Hm, Um) {
            let {
              id: dm,
              start: xm,
              end: Am,
              size: Dm
            } = Lm;
            if (Lm.next(), Dm >= 0 && dm < Pm) {
              let Bm = Um;
              if (Dm > 4) {
                let dm = Lm.pos - (Dm - 4);
                for (; Lm.pos > dm;) Um = Km(mm, Hm, Um)
              }
              Hm[--Um] = Bm, Hm[--Um] = Am - mm, Hm[--Um] = xm - mm, Hm[--Um] = dm
            } else - 3 == Dm ? hm = dm : -4 == Dm && (bm = dm);
            return Um
          }
          let Qm = [],
            qm = [];
          for (; Lm.pos > 0;) am(mm.start || 0, mm.bufferStart || 0, Qm, qm, -1, 0);
          let cm = null !== (Hm = mm.length) && void 0 !== Hm ? Hm : Qm.length ? qm[0] + Qm[0].length : 0;
          return new km(Fm[mm.topID], Qm.reverse(), qm.reverse(), cm)
        }(mm)
      }
    }
    km.empty = new km(Lm.none, [], [], 0);
    class Rm {
      constructor(mm, Hm) {
        this.buffer = mm, this.index = Hm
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
        return new Rm(this.buffer, this.index)
      }
    }
    class lm {
      constructor(mm, Hm, Um) {
        this.buffer = mm, this.length = Hm, this.set = Um
      }
      get type() {
        return Lm.none
      }
      toString() {
        let mm = [];
        for (let Hm = 0; Hm < this.buffer.length;) mm.push(this.childString(Hm)), Hm = this.buffer[Hm + 3];
        return mm.join(",")
      }
      childString(mm) {
        let Hm = this.buffer[mm],
          Um = this.buffer[mm + 3],
          dm = this.set.types[Hm],
          xm = dm.name;
        if (/\W/.test(xm) && !dm.isError && (xm = JSON.stringify(xm)), Um == (mm += 4)) return xm;
        let Am = [];
        for (; mm < Um;) Am.push(this.childString(mm)), mm = this.buffer[mm + 3];
        return xm + "(" + Am.join(",") + ")"
      }
      findChild(mm, Hm, Um, dm, xm) {
        let {
          buffer: Am
        } = this, Dm = -1;
        for (let Bm = mm; Bm != Hm && !(Im(xm, dm, Am[Bm + 1], Am[Bm + 2]) && (Dm = Bm, Um > 0)); Bm = Am[Bm + 3]);
        return Dm
      }
      slice(mm, Hm, Um) {
        let dm = this.buffer,
          xm = new Uint16Array(Hm - mm),
          Am = 0;
        for (let Dm = mm, Bm = 0; Dm < Hm;) {
          xm[Bm++] = dm[Dm++], xm[Bm++] = dm[Dm++] - Um;
          let Hm = xm[Bm++] = dm[Dm++] - Um;
          xm[Bm++] = dm[Dm++] - mm, Am = Math.max(Am, Hm)
        }
        return new lm(xm, Am, this.set)
      }
    }

    function Im(mm, Hm, Um, dm) {
      switch (mm) {
        case -2:
          return Um < Hm;
        case -1:
          return dm >= Hm && Um < Hm;
        case 0:
          return Um < Hm && dm > Hm;
        case 1:
          return Um <= Hm && dm > Hm;
        case 2:
          return dm > Hm;
        case 4:
          return !0
      }
    }

    function Nm(mm, Hm, Um, dm) {
      for (var xm; mm.from == mm.to || (Um < 1 ? mm.from >= Hm : mm.from > Hm) || (Um > -1 ? mm.to <= Hm : mm.to < Hm);) {
        let Hm = !dm && mm instanceof pm && mm.index < 0 ? null : mm.parent;
        if (!Hm) return mm;
        mm = Hm
      }
      let Am = dm ? 0 : am.IgnoreOverlays;
      if (dm)
        for (let Dm = mm, Bm = Dm.parent; Bm; Dm = Bm, Bm = Dm.parent) Dm instanceof pm && Dm.index < 0 && (null === (xm = Bm.enter(Hm, Um, Am)) || void 0 === xm ? void 0 : xm.from) != Dm.from && (mm = Bm);
      for (;;) {
        let dm = mm.enter(Hm, Um, Am);
        if (!dm) return mm;
        mm = dm
      }
    }
    class sm {
      cursor() {
        return new tm(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(mm) {
        let Hm = Mm(this, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return Hm.length ? Hm[0] : null
      }
      getChildren(mm) {
        return Mm(this, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(mm) {
        return Nm(this, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(mm) {
        return Nm(this, mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(mm) {
        return Km(this.parent, mm)
      }
      enterUnfinishedNodesBefore(mm) {
        let Hm = this.childBefore(mm),
          Um = this;
        for (; Hm;) {
          let mm = Hm.lastChild;
          if (!mm || mm.to != Hm.to) break;
          mm.type.isError && mm.from == mm.to ? (Um = Hm, Hm = mm.prevSibling) : Hm = mm
        }
        return Um
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class pm extends sm {
      constructor(mm, Hm, Um, dm) {
        super(), this._tree = mm, this.from = Hm, this.index = Um, this._parent = dm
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
      nextChild(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Am = this;;) {
          for (let {
              children: Dm,
              positions: Pm
            } = Am._tree, Lm = Hm > 0 ? Dm.length : -1; mm != Lm; mm += Hm) {
            let Lm, Fm = Dm[mm],
              hm = Pm[mm] + Am.from;
            if (xm & am.EnterBracketed && Fm instanceof km && (Lm = Bm.get(Fm)) && !Lm.overlay && Lm.bracketed && Um >= hm && Um <= hm + Fm.length || Im(dm, Um, hm, hm + Fm.length))
              if (Fm instanceof lm) {
                if (xm & am.ExcludeBuffers) continue;
                let Dm = Fm.findChild(0, Fm.buffer.length, Hm, Um - hm, dm);
                if (Dm > -1) return new qm(new Qm(Am, Fm, mm, hm), null, Dm)
              } else if (xm & am.IncludeAnonymous || !Fm.type.isAnonymous || jm(Fm)) {
              let Dm;
              if (!(xm & am.IgnoreMounts) && (Dm = Bm.get(Fm)) && !Dm.overlay) return new pm(Dm.tree, hm, mm, Am);
              let Pm = new pm(Fm, hm, mm, Am);
              return xm & am.IncludeAnonymous || !Pm.type.isAnonymous ? Pm : Pm.nextChild(Hm < 0 ? Fm.children.length - 1 : 0, Hm, Um, dm, xm)
            }
          }
          if (xm & am.IncludeAnonymous || !Am.type.isAnonymous) return null;
          if (mm = Am.index >= 0 ? Am.index + Hm : Hm < 0 ? -1 : Am._parent._tree.children.length, Am = Am._parent, !Am) return null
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
      enter(mm, Hm) {
        let Um, dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(dm & am.IgnoreOverlays) && (Um = Bm.get(this._tree)) && Um.overlay) {
          let xm = mm - this.from,
            Am = dm & am.EnterBracketed && Um.bracketed;
          for (let {
              from: mm,
              to: dm
            }
            of Um.overlay)
            if ((Hm > 0 || Am ? mm <= xm : mm < xm) && (Hm < 0 || Am ? dm >= xm : dm > xm)) return new pm(Um.tree, Um.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, mm, Hm, dm)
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

    function Mm(mm, Hm, Um, dm) {
      let xm = mm.cursor(),
        Am = [];
      if (!xm.firstChild()) return Am;
      if (null != Um)
        for (let Dm = !1; !Dm;)
          if (Dm = xm.type.is(Um), !xm.nextSibling()) return Am;
      for (;;) {
        if (null != dm && xm.type.is(dm)) return Am;
        if (xm.type.is(Hm) && Am.push(xm.node), !xm.nextSibling()) return null == dm ? Am : []
      }
    }

    function Km(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm.length - 1;
      for (let dm = mm; Um >= 0; dm = dm.parent) {
        if (!dm) return !1;
        if (!dm.type.isAnonymous) {
          if (Hm[Um] && Hm[Um] != dm.name) return !1;
          Um--
        }
      }
      return !0
    }
    class Qm {
      constructor(mm, Hm, Um, dm) {
        this.parent = mm, this.buffer = Hm, this.index = Um, this.start = dm
      }
    }
    class qm extends sm {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(mm, Hm, Um) {
        super(), this.context = mm, this._parent = Hm, this.index = Um, this.type = mm.buffer.set.types[mm.buffer.buffer[Um]]
      }
      child(mm, Hm, Um) {
        let {
          buffer: dm
        } = this.context, xm = dm.findChild(this.index + 4, dm.buffer[this.index + 3], mm, Hm - this.context.start, Um);
        return xm < 0 ? null : new qm(this.context, this, xm)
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
      enter(mm, Hm) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & am.ExcludeBuffers) return null;
        let {
          buffer: Um
        } = this.context, dm = Um.findChild(this.index + 4, Um.buffer[this.index + 3], Hm > 0 ? 1 : -1, mm - this.context.start, Hm);
        return dm < 0 ? null : new qm(this.context, this, dm)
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
        } = this.context, Hm = mm.buffer[this.index + 3];
        return Hm < (this._parent ? mm.buffer[this._parent.index + 3] : mm.buffer.length) ? new qm(this.context, this._parent, Hm) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: mm
        } = this.context, Hm = this._parent ? this._parent.index + 4 : 0;
        return this.index == Hm ? this.externalSibling(-1) : new qm(this.context, this._parent, mm.findChild(Hm, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let mm = [],
          Hm = [],
          {
            buffer: Um
          } = this.context,
          dm = this.index + 4,
          xm = Um.buffer[this.index + 3];
        if (xm > dm) {
          let Am = Um.buffer[this.index + 1];
          mm.push(Um.slice(dm, xm, Am)), Hm.push(0)
        }
        return new km(this.type, mm, Hm, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function cm(mm) {
      if (!mm.length) return null;
      let Hm = 0,
        Um = mm[0];
      for (let Am = 1; Am < mm.length; Am++) {
        let dm = mm[Am];
        (dm.from > Um.from || dm.to < Um.to) && (Um = dm, Hm = Am)
      }
      let dm = Um instanceof pm && Um.index < 0 ? null : Um.parent,
        xm = mm.slice();
      return dm ? xm[Hm] = dm : xm.splice(Hm, 1), new Xm(xm, Um)
    }
    class Xm {
      constructor(mm, Hm) {
        this.heads = mm, this.node = Hm
      }
      get next() {
        return cm(this.heads)
      }
    }
    class tm {
      get name() {
        return this.type.name
      }
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Hm & ~am.EnterBracketed, mm instanceof pm) this.yieldNode(mm);
        else {
          this._tree = mm.context.parent, this.buffer = mm.context;
          for (let Hm = mm._parent; Hm; Hm = Hm._parent) this.stack.unshift(Hm.index);
          this.bufferNode = mm, this.yieldBuf(mm.index)
        }
      }
      yieldNode(mm) {
        return !!mm && (this._tree = mm, this.type = mm.type, this.from = mm.from, this.to = mm.to, !0)
      }
      yieldBuf(mm, Hm) {
        this.index = mm;
        let {
          start: Um,
          buffer: dm
        } = this.buffer;
        return this.type = Hm || dm.set.types[dm.buffer[mm]], this.from = Um + dm.buffer[mm + 1], this.to = Um + dm.buffer[mm + 2], !0
      }
      yield(mm) {
        return !!mm && (mm instanceof pm ? (this.buffer = null, this.yieldNode(mm)) : (this.buffer = mm.context, this.yieldBuf(mm.index, mm.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(mm, Hm, Um) {
        if (!this.buffer) return this.yield(this._tree.nextChild(mm < 0 ? this._tree._tree.children.length - 1 : 0, mm, Hm, Um, this.mode));
        let {
          buffer: dm
        } = this.buffer, xm = dm.findChild(this.index + 4, dm.buffer[this.index + 3], mm, Hm - this.buffer.start, Um);
        return !(xm < 0) && (this.stack.push(this.index), this.yieldBuf(xm))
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
      enter(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Um & am.ExcludeBuffers) && this.enterChild(1, mm, Hm) : this.yield(this._tree.enter(mm, Hm, Um))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & am.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let mm = this.mode & am.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(mm)
      }
      sibling(mm) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + mm, mm, 0, 4, this.mode));
        let {
          buffer: Hm
        } = this.buffer, Um = this.stack.length - 1;
        if (mm < 0) {
          let mm = Um < 0 ? 0 : this.stack[Um] + 4;
          if (this.index != mm) return this.yieldBuf(Hm.findChild(mm, this.index, -1, 0, 4))
        } else {
          let mm = Hm.buffer[this.index + 3];
          if (mm < (Um < 0 ? Hm.buffer.length : Hm.buffer[this.stack[Um] + 3])) return this.yieldBuf(mm)
        }
        return Um < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + mm, mm, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(mm) {
        let Hm, Um, {
          buffer: dm
        } = this;
        if (dm) {
          if (mm > 0) {
            if (this.index < dm.buffer.buffer.length) return !1
          } else
            for (let mm = 0; mm < this.index; mm++)
              if (dm.buffer.buffer[mm + 3] < this.index) return !1;
          ({
            index: Hm,
            parent: Um
          } = dm)
        } else({
          index: Hm,
          _parent: Um
        } = this._tree);
        for (; Um;
          ({
            index: Hm,
            _parent: Um
          } = Um))
          if (Hm > -1)
            for (let dm = Hm + mm, xm = mm < 0 ? -1 : Um._tree.children.length; dm != xm; dm += mm) {
              let mm = Um._tree.children[dm];
              if (this.mode & am.IncludeAnonymous || mm instanceof lm || !mm.type.isAnonymous || jm(mm)) return !1
            }
        return !0
      }
      move(mm, Hm) {
        if (Hm && this.enterChild(mm, 0, 4)) return !0;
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
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (Hm < 1 ? this.from >= mm : this.from > mm) || (Hm > -1 ? this.to <= mm : this.to < mm)) && this.parent(););
        for (; this.enterChild(1, mm, Hm););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let mm = this.bufferNode,
          Hm = null,
          Um = 0;
        if (mm && mm.context == this.buffer) mm: for (let dm = this.index, xm = this.stack.length; xm >= 0;) {
          for (let Am = mm; Am; Am = Am._parent)
            if (Am.index == dm) {
              if (dm == this.index) return Am;
              Hm = Am, Um = xm + 1;
              break mm
            } dm = this.stack[--xm]
        }
        for (let dm = Um; dm < this.stack.length; dm++) Hm = new qm(this.buffer, Hm, this.stack[dm]);
        return this.bufferNode = new qm(this.buffer, Hm, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(mm, Hm) {
        for (let Um = 0;;) {
          let dm = !1;
          if (this.type.isAnonymous || !1 !== mm(this)) {
            if (this.firstChild()) {
              Um++;
              continue
            }
            this.type.isAnonymous || (dm = !0)
          }
          for (;;) {
            if (dm && Hm && Hm(this), dm = this.type.isAnonymous, !Um) return;
            if (this.nextSibling()) break;
            this.parent(), Um--, dm = !0
          }
        }
      }
      matchContext(mm) {
        if (!this.buffer) return Km(this.node.parent, mm);
        let {
          buffer: Hm
        } = this.buffer, {
          types: Um
        } = Hm.set;
        for (let dm = mm.length - 1, xm = this.stack.length - 1; dm >= 0; xm--) {
          if (xm < 0) return Km(this._tree, mm, dm);
          let Am = Um[Hm.buffer[this.stack[xm]]];
          if (!Am.isAnonymous) {
            if (mm[dm] && mm[dm] != Am.name) return !1;
            dm--
          }
        }
        return !0
      }
    }

    function jm(mm) {
      return mm.children.some((mm => mm instanceof lm || !mm.type.isAnonymous || jm(mm)))
    }
    const Zm = new WeakMap;

    function Cm(mm, Hm) {
      if (!mm.isAnonymous || Hm instanceof lm || Hm.type != mm) return 1;
      let Um = Zm.get(Hm);
      if (null == Um) {
        Um = 1;
        for (let dm of Hm.children) {
          if (dm.type != mm || !(dm instanceof km)) {
            Um = 1;
            break
          }
          Um += Cm(mm, dm)
        }
        Zm.set(Hm, Um)
      }
      return Um
    }

    function nm(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm) {
      let Lm = 0;
      for (let am = dm; am < xm; am++) Lm += Cm(mm, Hm[am]);
      let Fm = Math.ceil(1.5 * Lm / 8),
        hm = [],
        bm = [];
      return function Hm(Um, dm, xm, Dm, Bm) {
        for (let Lm = xm; Lm < Dm;) {
          let xm = Lm,
            am = dm[Lm],
            km = Cm(mm, Um[Lm]);
          for (Lm++; Lm < Dm; Lm++) {
            let Hm = Cm(mm, Um[Lm]);
            if (km + Hm >= Fm) break;
            km += Hm
          }
          if (Lm == xm + 1) {
            if (km > Fm) {
              let mm = Um[xm];
              Hm(mm.children, mm.positions, 0, mm.children.length, dm[xm] + Bm);
              continue
            }
            hm.push(Um[xm])
          } else {
            let Hm = dm[Lm - 1] + Um[Lm - 1].length - am;
            hm.push(nm(mm, Um, dm, xm, Lm, am, Hm, null, Pm))
          }
          bm.push(am + Bm - Am)
        }
      }(Hm, Um, dm, xm, 0), (Bm || Pm)(hm, bm, Dm)
    }
    class om {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(mm, Hm, Um) {
        let dm = this.map.get(mm);
        dm || this.map.set(mm, dm = new Map), dm.set(Hm, Um)
      }
      getBuffer(mm, Hm) {
        let Um = this.map.get(mm);
        return Um && Um.get(Hm)
      }
      set(mm, Hm) {
        mm instanceof qm ? this.setBuffer(mm.context.buffer, mm.index, Hm) : mm instanceof pm && this.map.set(mm.tree, Hm)
      }
      get(mm) {
        return mm instanceof qm ? this.getBuffer(mm.context.buffer, mm.index) : mm instanceof pm ? this.map.get(mm.tree) : void 0
      }
      cursorSet(mm, Hm) {
        mm.buffer ? this.setBuffer(mm.buffer.buffer, mm.index, Hm) : this.map.set(mm.tree, Hm)
      }
      cursorGet(mm) {
        return mm.buffer ? this.getBuffer(mm.buffer.buffer, mm.index) : this.map.get(mm.tree)
      }
    }
    class zm {
      constructor(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Am = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = mm, this.to = Hm, this.tree = Um, this.offset = dm, this.open = (xm ? 1 : 0) | (Am ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dm = [new zm(0, mm.length, mm, 0, !1, Um)];
        for (let xm of Hm) xm.to > mm.length && dm.push(xm);
        return dm
      }
      static applyChanges(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!Hm.length) return mm;
        let dm = [],
          xm = 1,
          Am = mm.length ? mm[0] : null;
        for (let Dm = 0, Bm = 0, Pm = 0;; Dm++) {
          let Lm = Dm < Hm.length ? Hm[Dm] : null,
            Fm = Lm ? Lm.fromA : 1e9;
          if (Fm - Bm >= Um)
            for (; Am && Am.from < Fm;) {
              let Hm = Am;
              if (Bm >= Hm.from || Fm <= Hm.to || Pm) {
                let mm = Math.max(Hm.from, Bm) - Pm,
                  Um = Math.min(Hm.to, Fm) - Pm;
                Hm = mm >= Um ? null : new zm(mm, Um, Hm.tree, Hm.offset + Pm, Dm > 0, !!Lm)
              }
              if (Hm && dm.push(Hm), Am.to > Fm) break;
              Am = xm < mm.length ? mm[xm++] : null
            }
          if (!Lm) break;
          Bm = Lm.toA, Pm = Lm.toA - Lm.toB
        }
        return dm
      }
    }
    class Jm {
      startParse(mm, Hm, Um) {
        return "string" == typeof mm && (mm = new um(mm)), Um = Um ? Um.length ? Um.map((mm => new Am(mm.from, mm.to))) : [new Am(0, 0)] : [new Am(0, mm.length)], this.createParse(mm, Hm || [], Um)
      }
      parse(mm, Hm, Um) {
        let dm = this.startParse(mm, Hm, Um);
        for (;;) {
          let mm = dm.advance();
          if (mm) return mm
        }
      }
    }
    class um {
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
      read(mm, Hm) {
        return this.string.slice(mm, Hm)
      }
    }
    new Dm({
      perNode: !0
    })
  },
  55401: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => bm,
      e: () => Pm,
      f: () => hm,
      i: () => Zm
    });
    var dm = Um(55394);
    let xm = 0;
    class Am {
      constructor(mm, Hm, Um, dm) {
        this.name = mm, this.set = Hm, this.base = Um, this.modified = dm, this.id = xm++
      }
      toString() {
        let {
          name: mm
        } = this;
        for (let Hm of this.modified) Hm.name && (mm = `${Hm.name}(${mm})`);
        return mm
      }
      static define(mm, Hm) {
        let Um = "string" == typeof mm ? mm : "?";
        if (mm instanceof Am && (Hm = mm), null === Hm || void 0 === Hm ? void 0 : Hm.base) throw new Error("Can not derive from a modified tag");
        let dm = new Am(Um, [], null, []);
        if (dm.set.push(dm), Hm)
          for (let xm of Hm.set) dm.set.push(xm);
        return dm
      }
      static defineModifier(mm) {
        let Hm = new Bm(mm);
        return mm => mm.modified.indexOf(Hm) > -1 ? mm : Bm.get(mm.base || mm, mm.modified.concat(Hm).sort(((mm, Hm) => mm.id - Hm.id)))
      }
    }
    let Dm = 0;
    class Bm {
      constructor(mm) {
        this.name = mm, this.instances = [], this.id = Dm++
      }
      static get(mm, Hm) {
        if (!Hm.length) return mm;
        let Um = Hm[0].instances.find((Um => {
          return Um.base == mm && (dm = Hm, xm = Um.modified, dm.length == xm.length && dm.every(((mm, Hm) => mm == xm[Hm])));
          var dm, xm
        }));
        if (Um) return Um;
        let dm = [],
          xm = new Am(mm.name, dm, mm, Hm);
        for (let Am of Hm) Am.instances.push(xm);
        let Dm = function(mm) {
          let Hm = [
            []
          ];
          for (let Um = 0; Um < mm.length; Um++)
            for (let dm = 0, xm = Hm.length; dm < xm; dm++) Hm.push(Hm[dm].concat(mm[Um]));
          return Hm.sort(((mm, Hm) => Hm.length - mm.length))
        }(Hm);
        for (let Am of mm.set)
          if (!Am.modified.length)
            for (let mm of Dm) dm.push(Bm.get(Am, mm));
        return xm
      }
    }

    function Pm(mm) {
      let Hm = Object.create(null);
      for (let Um in mm) {
        let dm = mm[Um];
        Array.isArray(dm) || (dm = [dm]);
        for (let mm of Um.split(" "))
          if (mm) {
            let Um = [],
              xm = 2,
              Am = mm;
            for (let Hm = 0;;) {
              if ("..." == Am && Hm > 0 && Hm + 3 == mm.length) {
                xm = 1;
                break
              }
              let dm = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Am);
              if (!dm) throw new RangeError("Invalid path: " + mm);
              if (Um.push("*" == dm[0] ? "" : '"' == dm[0][0] ? JSON.parse(dm[0]) : dm[0]), Hm += dm[0].length, Hm == mm.length) break;
              let Dm = mm[Hm++];
              if (Hm == mm.length && "!" == Dm) {
                xm = 0;
                break
              }
              if ("/" != Dm) throw new RangeError("Invalid path: " + mm);
              Am = mm.slice(Hm)
            }
            let Dm = Um.length - 1,
              Bm = Um[Dm];
            if (!Bm) throw new RangeError("Invalid path: " + mm);
            let Pm = new Fm(dm, xm, Dm > 0 ? Um.slice(0, Dm) : null);
            Hm[Bm] = Pm.sort(Hm[Bm])
          }
      }
      return Lm.add(Hm)
    }
    const Lm = new dm.i({
      combine(mm, Hm) {
        let Um, dm, xm;
        for (; mm || Hm;) {
          if (!mm || Hm && mm.depth >= Hm.depth ? (xm = Hm, Hm = Hm.next) : (xm = mm, mm = mm.next), Um && Um.mode == xm.mode && !xm.context && !Um.context) continue;
          let Am = new Fm(xm.tags, xm.mode, xm.context);
          Um ? Um.next = Am : dm = Am, Um = Am
        }
        return dm
      }
    });
    class Fm {
      constructor(mm, Hm, Um, dm) {
        this.tags = mm, this.mode = Hm, this.context = Um, this.next = dm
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

    function hm(mm, Hm) {
      let Um = Object.create(null);
      for (let Am of mm)
        if (Array.isArray(Am.tag))
          for (let mm of Am.tag) Um[mm.id] = Am.class;
        else Um[Am.tag.id] = Am.class;
      let {
        scope: dm,
        all: xm = null
      } = Hm || {};
      return {
        style: mm => {
          let Hm = xm;
          for (let dm of mm)
            for (let mm of dm.set) {
              let dm = Um[mm.id];
              if (dm) {
                Hm = Hm ? Hm + " " + dm : dm;
                break
              }
            }
          return Hm
        },
        scope: dm
      }
    }

    function bm(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mm.length,
        Am = new am(dm, Array.isArray(Hm) ? Hm : [Hm], Um);
      Am.highlightRange(mm.cursor(), dm, xm, "", Am.highlighters), Am.flush(xm)
    }
    Fm.empty = new Fm([], 2, null);
    class am {
      constructor(mm, Hm, Um) {
        this.at = mm, this.highlighters = Hm, this.span = Um, this.class = ""
      }
      startSpan(mm, Hm) {
        Hm != this.class && (this.flush(mm), mm > this.at && (this.at = mm), this.class = Hm)
      }
      flush(mm) {
        mm > this.at && this.class && this.span(this.at, mm, this.class)
      }
      highlightRange(mm, Hm, Um, xm, Am) {
        let {
          type: Dm,
          from: Bm,
          to: Pm
        } = mm;
        if (Bm >= Um || Pm <= Hm) return;
        Dm.isTop && (Am = this.highlighters.filter((mm => !mm.scope || mm.scope(Dm))));
        let hm = xm,
          bm = function(mm) {
            let Hm = mm.type.prop(Lm);
            for (; Hm && Hm.context && !mm.matchContext(Hm.context);) Hm = Hm.next;
            return Hm || null
          }(mm) || Fm.empty,
          am = function(mm, Hm) {
            let Um = null;
            for (let dm of mm) {
              let mm = dm.style(Hm);
              mm && (Um = Um ? Um + " " + mm : mm)
            }
            return Um
          }(Am, bm.tags);
        if (am && (hm && (hm += " "), hm += am, 1 == bm.mode && (xm += (xm ? " " : "") + am)), this.startSpan(Math.max(Hm, Bm), hm), bm.opaque) return;
        let km = mm.tree && mm.tree.prop(dm.i.mounted);
        if (km && km.overlay) {
          let dm = mm.node.enter(km.overlay[0].from + Bm, 1),
            Dm = this.highlighters.filter((mm => !mm.scope || mm.scope(km.tree.type))),
            Lm = mm.firstChild();
          for (let Fm = 0, bm = Bm;; Fm++) {
            let am = Fm < km.overlay.length ? km.overlay[Fm] : null,
              Rm = am ? am.from + Bm : Pm,
              lm = Math.max(Hm, bm),
              Im = Math.min(Um, Rm);
            if (lm < Im && Lm)
              for (; mm.from < Im && (this.highlightRange(mm, lm, Im, xm, Am), this.startSpan(Math.min(Im, mm.to), hm), !(mm.to >= Rm) && mm.nextSibling()););
            if (!am || Rm > Um) break;
            bm = am.to + Bm, bm > Hm && (this.highlightRange(dm.cursor(), Math.max(Hm, am.from + Bm), Math.min(Um, bm), "", Dm), this.startSpan(Math.min(Um, bm), hm))
          }
          Lm && mm.parent()
        } else if (mm.firstChild()) {
          km && (xm = "");
          do {
            if (!(mm.to <= Hm)) {
              if (mm.from >= Um) break;
              this.highlightRange(mm, Hm, Um, xm, Am), this.startSpan(Math.min(Um, mm.to), hm)
            }
          } while (mm.nextSibling());
          mm.parent()
        }
      }
    }
    const km = Am.define,
      Rm = km(),
      lm = km(),
      Im = km(lm),
      Nm = km(lm),
      sm = km(),
      pm = km(sm),
      Mm = km(sm),
      Km = km(),
      Qm = km(Km),
      qm = km(),
      cm = km(),
      Xm = km(),
      tm = km(Xm),
      jm = km(),
      Zm = {
        comment: Rm,
        lineComment: km(Rm),
        blockComment: km(Rm),
        docComment: km(Rm),
        name: lm,
        variableName: km(lm),
        typeName: Im,
        tagName: km(Im),
        propertyName: Nm,
        attributeName: km(Nm),
        className: km(lm),
        labelName: km(lm),
        namespace: km(lm),
        macroName: km(lm),
        literal: sm,
        string: pm,
        docString: km(pm),
        character: km(pm),
        attributeValue: km(pm),
        number: Mm,
        integer: km(Mm),
        float: km(Mm),
        bool: km(sm),
        regexp: km(sm),
        escape: km(sm),
        color: km(sm),
        url: km(sm),
        keyword: qm,
        self: km(qm),
        null: km(qm),
        atom: km(qm),
        unit: km(qm),
        modifier: km(qm),
        operatorKeyword: km(qm),
        controlKeyword: km(qm),
        definitionKeyword: km(qm),
        moduleKeyword: km(qm),
        operator: cm,
        derefOperator: km(cm),
        arithmeticOperator: km(cm),
        logicOperator: km(cm),
        bitwiseOperator: km(cm),
        compareOperator: km(cm),
        updateOperator: km(cm),
        definitionOperator: km(cm),
        typeOperator: km(cm),
        controlOperator: km(cm),
        punctuation: Xm,
        separator: km(Xm),
        bracket: tm,
        angleBracket: km(tm),
        squareBracket: km(tm),
        paren: km(tm),
        brace: km(tm),
        content: Km,
        heading: Qm,
        heading1: km(Qm),
        heading2: km(Qm),
        heading3: km(Qm),
        heading4: km(Qm),
        heading5: km(Qm),
        heading6: km(Qm),
        contentSeparator: km(Km),
        list: km(Km),
        quote: km(Km),
        emphasis: km(Km),
        strong: km(Km),
        link: km(Km),
        monospace: km(Km),
        strikethrough: km(Km),
        inserted: km(),
        deleted: km(),
        changed: km(),
        invalid: km(),
        meta: jm,
        documentMeta: km(jm),
        annotation: km(jm),
        processingInstruction: km(jm),
        definition: Am.defineModifier("definition"),
        constant: Am.defineModifier("constant"),
        function: Am.defineModifier("function"),
        standard: Am.defineModifier("standard"),
        local: Am.defineModifier("local"),
        special: Am.defineModifier("special")
      };
    for (let Cm in Zm) {
      let mm = Zm[Cm];
      mm instanceof Am && (mm.name = Cm)
    }
    hm([{
      tag: Zm.link,
      class: "tok-link"
    }, {
      tag: Zm.heading,
      class: "tok-heading"
    }, {
      tag: Zm.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Zm.strong,
      class: "tok-strong"
    }, {
      tag: Zm.keyword,
      class: "tok-keyword"
    }, {
      tag: Zm.atom,
      class: "tok-atom"
    }, {
      tag: Zm.bool,
      class: "tok-bool"
    }, {
      tag: Zm.url,
      class: "tok-url"
    }, {
      tag: Zm.labelName,
      class: "tok-labelName"
    }, {
      tag: Zm.inserted,
      class: "tok-inserted"
    }, {
      tag: Zm.deleted,
      class: "tok-deleted"
    }, {
      tag: Zm.literal,
      class: "tok-literal"
    }, {
      tag: Zm.string,
      class: "tok-string"
    }, {
      tag: Zm.number,
      class: "tok-number"
    }, {
      tag: [Zm.regexp, Zm.escape, Zm.special(Zm.string)],
      class: "tok-string2"
    }, {
      tag: Zm.variableName,
      class: "tok-variableName"
    }, {
      tag: Zm.local(Zm.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Zm.definition(Zm.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Zm.special(Zm.variableName),
      class: "tok-variableName2"
    }, {
      tag: Zm.definition(Zm.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Zm.typeName,
      class: "tok-typeName"
    }, {
      tag: Zm.namespace,
      class: "tok-namespace"
    }, {
      tag: Zm.className,
      class: "tok-className"
    }, {
      tag: Zm.macroName,
      class: "tok-macroName"
    }, {
      tag: Zm.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Zm.operator,
      class: "tok-operator"
    }, {
      tag: Zm.comment,
      class: "tok-comment"
    }, {
      tag: Zm.meta,
      class: "tok-meta"
    }, {
      tag: Zm.invalid,
      class: "tok-invalid"
    }, {
      tag: Zm.punctuation,
      class: "tok-punctuation"
    }])
  },
  55419: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm.e,
      f: () => Dm.t,
      i: () => Dm.E,
      j: () => Dm.H,
      k: () => Bm.l,
      l: () => qU,
      m: () => Bm.P,
      q: () => Bm.ib
    });
    var dm = Um(1836),
      xm = Um(1833),
      Am = Um(50),
      Dm = Um(55379),
      Bm = Um(55381),
      Pm = Um(55389),
      Lm = Um(55394);

    function Fm(mm, Hm) {
      return Um => {
        let {
          state: dm,
          dispatch: xm
        } = Um;
        if (dm.readOnly) return !1;
        let Am = mm(Hm, dm);
        return !!Am && (xm(dm.update(Am)), !0)
      }
    }
    const hm = Fm(Im, 0),
      bm = Fm(lm, 0),
      am = Fm(((mm, Hm) => lm(mm, Hm, function(mm) {
        let Hm = [];
        for (let Um of mm.selection.ub) {
          let dm = mm.doc.lineAt(Um.from),
            xm = Um.to <= dm.to ? dm : mm.doc.lineAt(Um.to);
          xm.from > dm.from && xm.from == Um.to && (xm = Um.to == dm.to + 1 ? dm : mm.doc.lineAt(Um.to - 1));
          let Am = Hm.length - 1;
          Am >= 0 && Hm[Am].to > dm.from ? Hm[Am].to = xm.to : Hm.push({
            from: dm.from + /^\s*/.exec(dm.text)[0].length,
            to: xm.to
          })
        }
        return Hm
      }(Hm))), 0);

    function km(mm, Hm) {
      let Um = mm.languageDataAt("commentTokens", Hm, 1);
      return Um.length ? Um[0] : {}
    }
    const Rm = 50;

    function lm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm.selection.ub,
        dm = Um.map((mm => km(Hm, mm.from).block));
      if (!dm.every((mm => mm))) return null;
      let xm = Um.map(((mm, Um) => function(mm, Hm, Um, dm) {
        let xm, Am, {
            open: Dm,
            close: Bm
          } = Hm,
          Pm = mm.sliceDoc(Um - Rm, Um),
          Lm = mm.sliceDoc(dm, dm + Rm),
          Fm = /\s*$/.exec(Pm)[0].length,
          hm = /^\s*/.exec(Lm)[0].length,
          bm = Pm.length - Fm;
        if (Pm.slice(bm - Dm.length, bm) == Dm && Lm.slice(hm, hm + Bm.length) == Bm) return {
          open: {
            pos: Um - Fm,
            margin: Fm && 1
          },
          close: {
            pos: dm + hm,
            margin: hm && 1
          }
        };
        dm - Um <= 2 * Rm ? xm = Am = mm.sliceDoc(Um, dm) : (xm = mm.sliceDoc(Um, Um + Rm), Am = mm.sliceDoc(dm - Rm, dm));
        let am = /^\s*/.exec(xm)[0].length,
          km = /\s*$/.exec(Am)[0].length,
          lm = Am.length - km - Bm.length;
        return xm.slice(am, am + Dm.length) == Dm && Am.slice(lm, lm + Bm.length) == Bm ? {
          open: {
            pos: Um + am + Dm.length,
            margin: /\s/.test(xm.charAt(am + Dm.length)) ? 1 : 0
          },
          close: {
            pos: dm - km - Bm.length,
            margin: /\s/.test(Am.charAt(lm - 1)) ? 1 : 0
          }
        } : null
      }(Hm, dm[Um], mm.from, mm.to)));
      if (2 != mm && !xm.every((mm => mm))) return {
        changes: Hm.changes(Um.map(((mm, Hm) => xm[Hm] ? [] : [{
          from: mm.from,
          insert: dm[Hm].open + " "
        }, {
          from: mm.to,
          insert: " " + dm[Hm].close
        }])))
      };
      if (1 != mm && xm.some((mm => mm))) {
        let mm = [];
        for (let Hm, Um = 0; Um < xm.length; Um++)
          if (Hm = xm[Um]) {
            let xm = dm[Um],
              {
                open: Am,
                close: Dm
              } = Hm;
            mm.push({
              from: Am.pos - xm.open.length,
              to: Am.pos + Am.margin
            }, {
              from: Dm.pos - Dm.margin,
              to: Dm.pos + xm.close.length
            })
          } return {
          changes: mm
        }
      }
      return null
    }

    function Im(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm.selection.ub,
        dm = [],
        xm = -1;
      mm: for (let {
          from: Am,
          to: Dm
        }
        of Um) {
        let mm, Um = dm.length,
          Bm = 1e9;
        for (let Pm = Am; Pm <= Dm;) {
          let Um = Hm.doc.lineAt(Pm);
          if (void 0 == mm && (mm = km(Hm, Um.from).line, !mm)) continue mm;
          if (Um.from > xm && (Am == Dm || Dm > Um.from)) {
            xm = Um.from;
            let Hm = /^\s*/.exec(Um.text)[0].length,
              Am = Hm == Um.length,
              Dm = Um.text.slice(Hm, Hm + mm.length) == mm ? Hm : -1;
            Hm < Um.text.length && Hm < Bm && (Bm = Hm), dm.push({
              line: Um,
              comment: Dm,
              token: mm,
              indent: Hm,
              empty: Am,
              single: !1
            })
          }
          Pm = Um.to + 1
        }
        if (Bm < 1e9)
          for (let Hm = Um; Hm < dm.length; Hm++) dm[Hm].indent < dm[Hm].line.text.length && (dm[Hm].indent = Bm);
        dm.length == Um + 1 && (dm[Um].single = !0)
      }
      if (2 != mm && dm.some((mm => mm.comment < 0 && (!mm.empty || mm.single)))) {
        let mm = [];
        for (let {
            line: Hm,
            token: xm,
            indent: Am,
            empty: Dm,
            single: Bm
          }
          of dm) !Bm && Dm || mm.push({
          from: Hm.from + Am,
          insert: xm + " "
        });
        let Um = Hm.changes(mm);
        return {
          changes: Um,
          selection: Hm.selection.map(Um, 1)
        }
      }
      if (1 != mm && dm.some((mm => mm.comment >= 0))) {
        let mm = [];
        for (let {
            line: Hm,
            comment: Um,
            token: xm
          }
          of dm)
          if (Um >= 0) {
            let dm = Hm.from + Um,
              Am = dm + xm.length;
            " " == Hm.text[Am - Hm.from] && Am++, mm.push({
              from: dm,
              to: Am
            })
          } return {
          changes: mm
        }
      }
      return null
    }
    const Nm = Dm.c.define(),
      sm = Dm.c.define(),
      pm = Dm.o.define(),
      Mm = Dm.o.define({
        combine: mm => (0, Dm.V)(mm, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (mm, Hm) => Hm
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (mm, Hm) => (Um, dm) => mm(Um, dm) || Hm(Um, dm)
        })
      }),
      Km = Dm.H.define({
        create: () => Sm.empty,
        update(mm, Hm) {
          let Um = Hm.state.facet(Mm),
            dm = Hm.annotation(Nm);
          if (dm) {
            let xm = jm.fromTransaction(Hm, dm.selection),
              Am = dm.side,
              Dm = 0 == Am ? mm.undone : mm.done;
            return Dm = xm ? Zm(Dm, Dm.length, Um.minDepth, xm) : zm(Dm, Hm.startState.selection), new Sm(0 == Am ? dm.rest : Dm, 0 == Am ? Dm : dm.rest)
          }
          let xm = Hm.annotation(sm);
          if ("full" != xm && "before" != xm || (mm = mm.isolate()), !1 === Hm.annotation(Dm.L.addToHistory)) return Hm.changes.empty ? mm : mm.addMapping(Hm.changes.desc);
          let Am = jm.fromTransaction(Hm),
            Bm = Hm.annotation(Dm.L.time),
            Pm = Hm.annotation(Dm.L.userEvent);
          return Am ? mm = mm.addChanges(Am, Bm, Pm, Um, Hm) : Hm.selection && (mm = mm.addSelection(Hm.startState.selection, Bm, Pm, Um.newGroupDelay)), "full" != xm && "after" != xm || (mm = mm.isolate()), mm
        },
        toJSON: mm => ({
          done: mm.done.map((mm => mm.toJSON())),
          undone: mm.undone.map((mm => mm.toJSON()))
        }),
        fromJSON: mm => new Sm(mm.done.map(jm.fromJSON), mm.undone.map(jm.fromJSON))
      });

    function Qm(mm, Hm) {
      return function(Um) {
        let {
          state: dm,
          dispatch: xm
        } = Um;
        if (!Hm && dm.readOnly) return !1;
        let Am = dm.field(Km, !1);
        if (!Am) return !1;
        let Dm = Am.pop(mm, dm, Hm);
        return !!Dm && (xm(Dm), !0)
      }
    }
    const qm = Qm(0, !1),
      cm = Qm(1, !1),
      Xm = Qm(0, !0),
      tm = Qm(1, !0);
    class jm {
      constructor(mm, Hm, Um, dm, xm) {
        this.changes = mm, this.effects = Hm, this.mapped = Um, this.startSelection = dm, this.selectionsAfter = xm
      }
      setSelAfter(mm) {
        return new jm(this.changes, this.effects, this.mapped, this.startSelection, mm)
      }
      toJSON() {
        var mm, Hm, Um;
        return {
          changes: null === (mm = this.changes) || void 0 === mm ? void 0 : mm.toJSON(),
          mapped: null === (Hm = this.mapped) || void 0 === Hm ? void 0 : Hm.toJSON(),
          startSelection: null === (Um = this.startSelection) || void 0 === Um ? void 0 : Um.toJSON(),
          selectionsAfter: this.selectionsAfter.map((mm => mm.toJSON()))
        }
      }
      static fromJSON(mm) {
        return new jm(mm.changes && Dm.ChangeSet.fromJSON(mm.changes), [], mm.mapped && Dm.e.fromJSON(mm.mapped), mm.startSelection && Dm.j.fromJSON(mm.startSelection), mm.selectionsAfter.map(Dm.j.fromJSON))
      }
      static fromTransaction(mm, Hm) {
        let Um = nm;
        for (let dm of mm.startState.facet(pm)) {
          let Hm = dm(mm);
          Hm.length && (Um = Um.concat(Hm))
        }
        return !Um.length && mm.changes.empty ? null : new jm(mm.changes.invert(mm.startState.doc), Um, void 0, Hm || mm.startState.selection, nm)
      }
      static selection(mm) {
        return new jm(void 0, nm, void 0, void 0, mm)
      }
    }

    function Zm(mm, Hm, Um, dm) {
      let xm = Hm + 1 > Um + 20 ? Hm - Um - 1 : 0,
        Am = mm.slice(xm, Hm);
      return Am.push(dm), Am
    }

    function Cm(mm, Hm) {
      return mm.length ? Hm.length ? mm.concat(Hm) : mm : Hm
    }
    const nm = [],
      om = 200;

    function zm(mm, Hm) {
      if (mm.length) {
        let Um = mm[mm.length - 1],
          dm = Um.selectionsAfter.slice(Math.max(0, Um.selectionsAfter.length - om));
        return dm.length && dm[dm.length - 1].eq(Hm) ? mm : (dm.push(Hm), Zm(mm, mm.length - 1, 1e9, Um.setSelAfter(dm)))
      }
      return [jm.selection([Hm])]
    }

    function Jm(mm) {
      let Hm = mm[mm.length - 1],
        Um = mm.slice();
      return Um[mm.length - 1] = Hm.setSelAfter(Hm.selectionsAfter.slice(0, Hm.selectionsAfter.length - 1)), Um
    }

    function um(mm, Hm) {
      if (!mm.length) return mm;
      let Um = mm.length,
        dm = nm;
      for (; Um;) {
        let xm = Tm(mm[Um - 1], Hm, dm);
        if (xm.changes && !xm.changes.empty || xm.effects.length) {
          let Hm = mm.slice(0, Um);
          return Hm[Um - 1] = xm, Hm
        }
        Hm = xm.mapped, Um--, dm = xm.selectionsAfter
      }
      return dm.length ? [jm.selection(dm)] : nm
    }

    function Tm(mm, Hm, Um) {
      let dm = Cm(mm.selectionsAfter.length ? mm.selectionsAfter.map((mm => mm.map(Hm))) : nm, Um);
      if (!mm.changes) return jm.selection(dm);
      let xm = mm.changes.map(Hm),
        Am = Hm.mapDesc(mm.changes, !0),
        Bm = mm.mapped ? mm.mapped.composeDesc(Am) : Am;
      return new jm(xm, Dm.E.mapEffects(mm.effects, Hm), Bm, mm.startSelection.map(Am), dm)
    }
    const em = /^(input\.type|delete)($|\.)/;
    class Sm {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = mm, this.undone = Hm, this.prevTime = Um, this.prevUserEvent = dm
      }
      isolate() {
        return this.prevTime ? new Sm(this.done, this.undone) : this
      }
      addChanges(mm, Hm, Um, dm, xm) {
        let Am = this.done,
          Bm = Am[Am.length - 1];
        return Am = Bm && Bm.changes && !Bm.changes.empty && mm.changes && (!Um || em.test(Um)) && (!Bm.selectionsAfter.length && Hm - this.prevTime < dm.newGroupDelay && dm.joinToEvent(xm, function(mm, Hm) {
          let Um = [],
            dm = !1;
          return mm.iterChangedRanges(((mm, Hm) => Um.push(mm, Hm))), Hm.iterChangedRanges(((mm, Hm, xm, Am) => {
            for (let Dm = 0; Dm < Um.length;) {
              let mm = Um[Dm++],
                Hm = Um[Dm++];
              Am >= mm && xm <= Hm && (dm = !0)
            }
          })), dm
        }(Bm.changes, mm.changes)) || "input.type.compose" == Um) ? Zm(Am, Am.length - 1, dm.minDepth, new jm(mm.changes.compose(Bm.changes), Cm(Dm.E.mapEffects(mm.effects, Bm.changes), Bm.effects), Bm.mapped, Bm.startSelection, nm)) : Zm(Am, Am.length, dm.minDepth, mm), new Sm(Am, nm, Hm, Um)
      }
      addSelection(mm, Hm, Um, dm) {
        let xm = this.done.length ? this.done[this.done.length - 1].selectionsAfter : nm;
        return xm.length > 0 && Hm - this.prevTime < dm && Um == this.prevUserEvent && Um && /^select($|\.)/.test(Um) && (Am = xm[xm.length - 1], Dm = mm, Am.ub.length == Dm.ub.length && 0 === Am.ub.filter(((mm, Hm) => mm.empty != Dm.ub[Hm].empty)).length) ? this : new Sm(zm(this.done, mm), this.undone, Hm, Um);
        var Am, Dm
      }
      addMapping(mm) {
        return new Sm(um(this.done, mm), um(this.undone, mm), this.prevTime, this.prevUserEvent)
      }
      pop(mm, Hm, Um) {
        let dm = 0 == mm ? this.done : this.undone;
        if (0 == dm.length) return null;
        let xm = dm[dm.length - 1],
          Am = xm.selectionsAfter[0] || (xm.startSelection ? xm.startSelection.map(xm.changes.invertedDesc, 1) : Hm.selection);
        if (Um && xm.selectionsAfter.length) return Hm.update({
          selection: xm.selectionsAfter[xm.selectionsAfter.length - 1],
          annotations: Nm.of({
            side: mm,
            rest: Jm(dm),
            selection: Am
          }),
          userEvent: 0 == mm ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (xm.changes) {
          let Um = 1 == dm.length ? nm : dm.slice(0, dm.length - 1);
          return xm.mapped && (Um = um(Um, xm.mapped)), Hm.update({
            changes: xm.changes,
            selection: xm.startSelection,
            effects: xm.effects,
            annotations: Nm.of({
              side: mm,
              rest: Um,
              selection: Am
            }),
            filter: !1,
            userEvent: 0 == mm ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Sm.empty = new Sm(nm, nm);
    const rm = [{
      key: "Mod-z",
      run: qm,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: cm,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: cm,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Xm,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: tm,
      preventDefault: !0
    }];

    function gm(mm, Hm) {
      return Dm.j.create(mm.ub.map(Hm), mm.mainIndex)
    }

    function ym(mm, Hm) {
      return mm.update({
        selection: Hm,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function Em(mm, Hm) {
      let {
        state: Um,
        dispatch: dm
      } = mm, xm = gm(Um.selection, Hm);
      return !xm.eq(Um.selection, !0) && (dm(ym(Um, xm)), !0)
    }

    function Vm(mm, Hm) {
      return Dm.j.cursor(Hm ? mm.to : mm.from)
    }

    function Wm(mm, Hm) {
      return Em(mm, (Um => Um.empty ? mm.moveByChar(Um, Hm) : Vm(Um, Hm)))
    }

    function Om(mm) {
      return mm.textDirectionAt(mm.state.selection.main.head) == Bm.d.LTR
    }
    const fm = mm => Wm(mm, !Om(mm)),
      Gm = mm => Wm(mm, Om(mm));

    function wm(mm, Hm) {
      return Em(mm, (Um => Um.empty ? mm.moveByGroup(Um, Hm) : Vm(Um, Hm)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Ym(mm, Hm, Um) {
      if (Hm.type.prop(Um)) return !0;
      let dm = Hm.to - Hm.from;
      return dm && (dm > 2 || /[^\s,.;:]/.test(mm.sliceDoc(Hm.from, Hm.to))) || Hm.firstChild
    }

    function im(mm, Hm, Um) {
      let dm, xm, Am = (0, Pm.hb)(mm).resolveInner(Hm.head),
        Bm = Um ? Lm.i.closedBy : Lm.i.openedBy;
      for (let Dm = Hm.head;;) {
        let Hm = Um ? Am.childAfter(Dm) : Am.childBefore(Dm);
        if (!Hm) break;
        Ym(mm, Hm, Bm) ? Am = Hm : Dm = Um ? Hm.to : Hm.from
      }
      return xm = Am.type.prop(Bm) && (dm = Um ? (0, Pm.Z)(mm, Am.from, 1) : (0, Pm.Z)(mm, Am.to, -1)) && dm.matched ? Um ? dm.end.to : dm.end.from : Um ? Am.to : Am.from, Dm.j.cursor(xm, Um ? -1 : 1)
    }

    function mH(mm, Hm) {
      return Em(mm, (Um => {
        if (!Um.empty) return Vm(Um, Hm);
        let dm = mm.moveVertically(Um, Hm);
        return dm.head != Um.head ? dm : mm.moveToLineBoundary(Um, Hm)
      }))
    }
    const HH = mm => mH(mm, !1),
      UH = mm => mH(mm, !0);

    function dH(mm) {
      let Hm, Um = mm.scrollDOM.clientHeight < mm.scrollDOM.scrollHeight - 2,
        dm = 0,
        xm = 0;
      if (Um) {
        for (let Hm of mm.state.facet(Bm.e.scrollMargins)) {
          let Um = Hm(mm);
          (null === Um || void 0 === Um ? void 0 : Um.top) && (dm = Math.max(null === Um || void 0 === Um ? void 0 : Um.top, dm)), (null === Um || void 0 === Um ? void 0 : Um.bottom) && (xm = Math.max(null === Um || void 0 === Um ? void 0 : Um.bottom, xm))
        }
        Hm = mm.scrollDOM.clientHeight - dm - xm
      } else Hm = (mm.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: dm,
        marginBottom: xm,
        selfScroll: Um,
        height: Math.max(mm.defaultLineHeight, Hm - 5)
      }
    }

    function xH(mm, Hm) {
      let Um, dm = dH(mm),
        {
          state: xm
        } = mm,
        Am = gm(xm.selection, (Um => Um.empty ? mm.moveVertically(Um, Hm, dm.height) : Vm(Um, Hm)));
      if (Am.eq(xm.selection)) return !1;
      if (dm.selfScroll) {
        let Hm = mm.coordsAtPos(xm.selection.main.head),
          Dm = mm.scrollDOM.getBoundingClientRect(),
          Pm = Dm.top + dm.marginTop,
          Lm = Dm.bottom - dm.marginBottom;
        Hm && Hm.top > Pm && Hm.bottom < Lm && (Um = Bm.e.scrollIntoView(Am.main.head, {
          y: "start",
          yMargin: Hm.top - Pm
        }))
      }
      return mm.dispatch(ym(xm, Am), {
        effects: Um
      }), !0
    }
    const AH = mm => xH(mm, !1),
      DH = mm => xH(mm, !0);

    function BH(mm, Hm, Um) {
      let dm = mm.lineBlockAt(Hm.head),
        xm = mm.moveToLineBoundary(Hm, Um);
      if (xm.head == Hm.head && xm.head != (Um ? dm.to : dm.from) && (xm = mm.moveToLineBoundary(Hm, Um, !1)), !Um && xm.head == dm.from && dm.length) {
        let Um = /^\s*/.exec(mm.state.sliceDoc(dm.from, Math.min(dm.from + 100, dm.to)))[0].length;
        Um && Hm.head != dm.from + Um && (xm = Dm.j.cursor(dm.from + Um))
      }
      return xm
    }

    function PH(mm, Hm, Um) {
      let dm = !1,
        xm = gm(mm.selection, (Hm => {
          let xm = (0, Pm.Z)(mm, Hm.head, -1) || (0, Pm.Z)(mm, Hm.head, 1) || Hm.head > 0 && (0, Pm.Z)(mm, Hm.head - 1, 1) || Hm.head < mm.doc.length && (0, Pm.Z)(mm, Hm.head + 1, -1);
          if (!xm || !xm.end) return Hm;
          dm = !0;
          let Am = xm.start.from == Hm.head ? xm.end.to : xm.end.from;
          return Um ? Dm.j.range(Hm.anchor, Am) : Dm.j.cursor(Am)
        }));
      return !!dm && (Hm(ym(mm, xm)), !0)
    }

    function LH(mm, Hm) {
      let Um = gm(mm.state.selection, (mm => {
        let Um = Hm(mm);
        return Dm.j.range(mm.anchor, Um.head, Um.goalColumn, Um.bidiLevel || void 0, Um.assoc)
      }));
      return !Um.eq(mm.state.selection) && (mm.dispatch(ym(mm.state, Um)), !0)
    }

    function FH(mm, Hm) {
      return LH(mm, (Um => mm.moveByChar(Um, Hm)))
    }
    const hH = mm => FH(mm, !Om(mm)),
      bH = mm => FH(mm, Om(mm));

    function aH(mm, Hm) {
      return LH(mm, (Um => mm.moveByGroup(Um, Hm)))
    }

    function kH(mm, Hm) {
      return LH(mm, (Um => mm.moveVertically(Um, Hm)))
    }
    const RH = mm => kH(mm, !1),
      lH = mm => kH(mm, !0);

    function IH(mm, Hm) {
      return LH(mm, (Um => mm.moveVertically(Um, Hm, dH(mm).height)))
    }
    const NH = mm => IH(mm, !1),
      sH = mm => IH(mm, !0),
      pH = mm => {
        let {
          state: Hm,
          dispatch: Um
        } = mm;
        return Um(ym(Hm, {
          anchor: 0
        })), !0
      },
      MH = mm => {
        let {
          state: Hm,
          dispatch: Um
        } = mm;
        return Um(ym(Hm, {
          anchor: Hm.doc.length
        })), !0
      },
      KH = mm => {
        let {
          state: Hm,
          dispatch: Um
        } = mm;
        return Um(ym(Hm, {
          anchor: Hm.selection.main.anchor,
          head: 0
        })), !0
      },
      QH = mm => {
        let {
          state: Hm,
          dispatch: Um
        } = mm;
        return Um(ym(Hm, {
          anchor: Hm.selection.main.anchor,
          head: Hm.doc.length
        })), !0
      };

    function qH(mm, Hm) {
      let {
        state: Um
      } = mm, dm = Um.selection, xm = Um.selection.ub.slice();
      for (let Am of Um.selection.ub) {
        let dm = Um.doc.lineAt(Am.head);
        if (Hm ? dm.to < mm.state.doc.length : dm.from > 0)
          for (let Um = Am;;) {
            let Am = mm.moveVertically(Um, Hm);
            if (Am.head < dm.from || Am.head > dm.to) {
              xm.some((mm => mm.head == Am.head)) || xm.push(Am);
              break
            }
            if (Am.head == Um.head) break;
            Um = Am
          }
      }
      return xm.length != dm.ub.length && (mm.dispatch(ym(Um, Dm.j.create(xm, xm.length - 1))), !0)
    }

    function cH(mm, Hm) {
      if (mm.state.readOnly) return !1;
      let Um = "delete.selection",
        {
          state: dm
        } = mm,
        xm = dm.changeByRange((dm => {
          let {
            from: xm,
            to: Am
          } = dm;
          if (xm == Am) {
            let Dm = Hm(dm);
            Dm < xm ? (Um = "delete.backward", Dm = vH(mm, Dm, !1)) : Dm > xm && (Um = "delete.forward", Dm = vH(mm, Dm, !0)), xm = Math.min(xm, Dm), Am = Math.max(Am, Dm)
          } else xm = vH(mm, xm, !1), Am = vH(mm, Am, !0);
          return xm == Am ? {
            range: dm
          } : {
            changes: {
              from: xm,
              to: Am
            },
            range: Dm.j.cursor(xm, xm < dm.head ? -1 : 1)
          }
        }));
      return !xm.changes.empty && (mm.dispatch(dm.update(xm, {
        scrollIntoView: !0,
        userEvent: Um,
        effects: "delete.selection" == Um ? Bm.e.announce.of(dm.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function vH(mm, Hm, Um) {
      if (mm instanceof Bm.e)
        for (let dm of mm.state.facet(Bm.e.atomicRanges).map((Hm => Hm(mm)))) dm.between(Hm, Hm, ((mm, dm) => {
          mm < Hm && dm > Hm && (Hm = Um ? dm : mm)
        }));
      return Hm
    }
    const XH = (mm, Hm, Um) => cH(mm, (dm => {
        let xm, Am, Bm = dm.from,
          {
            state: Lm
          } = mm,
          Fm = Lm.doc.lineAt(Bm);
        if (Um && !Hm && Bm > Fm.from && Bm < Fm.from + 200 && !/[^ \t]/.test(xm = Fm.text.slice(0, Bm - Fm.from))) {
          if ("\t" == xm[xm.length - 1]) return Bm - 1;
          let mm = (0, Dm.W)(xm, Lm.tabSize) % (0, Pm.I)(Lm) || (0, Pm.I)(Lm);
          for (let Hm = 0; Hm < mm && " " == xm[xm.length - 1 - Hm]; Hm++) Bm--;
          Am = Bm
        } else Am = (0, Dm._)(Fm.text, Bm - Fm.from, Hm, Hm) + Fm.from, Am == Bm && Fm.number != (Hm ? Lm.doc.lines : 1) ? Am += Hm ? 1 : -1 : !Hm && /[\ufe00-\ufe0f]/.test(Fm.text.slice(Am - Fm.from, Bm - Fm.from)) && (Am = (0, Dm._)(Fm.text, Am - Fm.from, !1, !1) + Fm.from);
        return Am
      })),
      tH = mm => XH(mm, !1, !0),
      jH = mm => XH(mm, !0, !1),
      ZH = (mm, Hm) => cH(mm, (Um => {
        let dm = Um.head,
          {
            state: xm
          } = mm,
          Am = xm.doc.lineAt(dm),
          Bm = xm.charCategorizer(dm);
        for (let mm = null;;) {
          if (dm == (Hm ? Am.to : Am.from)) {
            dm == Um.head && Am.number != (Hm ? xm.doc.lines : 1) && (dm += Hm ? 1 : -1);
            break
          }
          let Pm = (0, Dm._)(Am.text, dm - Am.from, Hm) + Am.from,
            Lm = Am.text.slice(Math.min(dm, Pm) - Am.from, Math.max(dm, Pm) - Am.from),
            Fm = Bm(Lm);
          if (null != mm && Fm != mm) break;
          " " == Lm && dm == Um.head || (mm = Fm), dm = Pm
        }
        return dm
      })),
      CH = mm => ZH(mm, !1);

    function nH(mm) {
      let Hm = [],
        Um = -1;
      for (let dm of mm.selection.ub) {
        let xm = mm.doc.lineAt(dm.from),
          Am = mm.doc.lineAt(dm.to);
        if (dm.empty || dm.to != Am.from || (Am = mm.doc.lineAt(dm.to - 1)), Um >= xm.number) {
          let mm = Hm[Hm.length - 1];
          mm.to = Am.to, mm.ub.push(dm)
        } else Hm.push({
          from: xm.from,
          to: Am.to,
          ub: [dm]
        });
        Um = Am.number + 1
      }
      return Hm
    }

    function oH(mm, Hm, Um) {
      if (mm.readOnly) return !1;
      let dm = [],
        xm = [];
      for (let Am of nH(mm)) {
        if (Um ? Am.to == mm.doc.length : 0 == Am.from) continue;
        let Hm = mm.doc.lineAt(Um ? Am.to + 1 : Am.from - 1),
          Bm = Hm.length + 1;
        if (Um) {
          dm.push({
            from: Am.to,
            to: Hm.to
          }, {
            from: Am.from,
            insert: Hm.text + mm.lineBreak
          });
          for (let Hm of Am.ub) xm.push(Dm.j.range(Math.min(mm.doc.length, Hm.anchor + Bm), Math.min(mm.doc.length, Hm.head + Bm)))
        } else {
          dm.push({
            from: Hm.from,
            to: Am.from
          }, {
            from: Am.to,
            insert: mm.lineBreak + Hm.text
          });
          for (let mm of Am.ub) xm.push(Dm.j.range(mm.anchor - Bm, mm.head - Bm))
        }
      }
      return !!dm.length && (Hm(mm.update({
        changes: dm,
        scrollIntoView: !0,
        selection: Dm.j.create(xm, mm.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function zH(mm, Hm, Um) {
      if (mm.readOnly) return !1;
      let dm = [];
      for (let Am of nH(mm)) Um ? dm.push({
        from: Am.from,
        insert: mm.doc.slice(Am.from, Am.to) + mm.lineBreak
      }) : dm.push({
        from: Am.to,
        insert: mm.lineBreak + mm.doc.slice(Am.from, Am.to)
      });
      let xm = mm.changes(dm);
      return Hm(mm.update({
        changes: xm,
        selection: mm.selection.map(xm, Um ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const JH = uH(!1);

    function uH(mm) {
      return Hm => {
        let {
          state: Um,
          dispatch: dm
        } = Hm;
        if (Um.readOnly) return !1;
        let xm = Um.changeByRange((Hm => {
          let {
            from: dm,
            to: xm
          } = Hm, Am = Um.doc.lineAt(dm), Bm = !mm && dm == xm && function(mm, Hm) {
            if (/\(\)|\[\]|\{\}/.test(mm.sliceDoc(Hm - 1, Hm + 1))) return {
              from: Hm,
              to: Hm
            };
            let Um, dm = (0, Pm.hb)(mm).resolveInner(Hm),
              xm = dm.childBefore(Hm),
              Am = dm.childAfter(Hm);
            return xm && Am && xm.to <= Hm && Am.from >= Hm && (Um = xm.type.prop(Lm.i.closedBy)) && Um.indexOf(Am.name) > -1 && mm.doc.lineAt(xm.to).from == mm.doc.lineAt(Am.from).from && !/\S/.test(mm.sliceDoc(xm.to, Am.from)) ? {
              from: xm.to,
              to: Am.from
            } : null
          }(Um, dm);
          mm && (dm = xm = (xm <= Am.to ? Am : Um.doc.lineAt(xm)).to);
          let Fm = new Pm.e(Um, {
              simulateBreak: dm,
              simulateDoubleBreak: !!Bm
            }),
            hm = (0, Pm.K)(Fm, dm);
          for (null == hm && (hm = (0, Dm.W)(/^\s*/.exec(Um.doc.lineAt(dm).text)[0], Um.tabSize)); xm < Am.to && /\s/.test(Am.text[xm - Am.from]);) xm++;
          Bm ? ({
            from: dm,
            to: xm
          } = Bm) : dm > Am.from && dm < Am.from + 100 && !/\S/.test(Am.text.slice(0, dm)) && (dm = Am.from);
          let bm = ["", (0, Pm.V)(Um, hm)];
          return Bm && bm.push((0, Pm.V)(Um, Fm.lineIndent(Am.from, -1))), {
            changes: {
              from: dm,
              to: xm,
              insert: Dm.I.of(bm)
            },
            range: Dm.j.cursor(dm + 1 + bm[1].length)
          }
        }));
        return dm(Um.update(xm, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function TH(mm, Hm) {
      let Um = -1;
      return mm.changeByRange((dm => {
        let xm = [];
        for (let Dm = dm.from; Dm <= dm.to;) {
          let Am = mm.doc.lineAt(Dm);
          Am.number > Um && (dm.empty || dm.to > Am.from) && (Hm(Am, xm, dm), Um = Am.number), Dm = Am.to + 1
        }
        let Am = mm.changes(xm);
        return {
          changes: xm,
          range: Dm.j.range(Am.mapPos(dm.anchor, 1), Am.mapPos(dm.head, 1))
        }
      }))
    }
    const eH = mm => {
        let {
          state: Hm,
          dispatch: Um
        } = mm;
        return !Hm.readOnly && (Um(Hm.update(TH(Hm, ((mm, Um) => {
          Um.push({
            from: mm.from,
            insert: Hm.facet(Pm.W)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      SH = mm => {
        let {
          state: Hm,
          dispatch: Um
        } = mm;
        return !Hm.readOnly && (Um(Hm.update(TH(Hm, ((mm, Um) => {
          let dm = /^\s*/.exec(mm.text)[0];
          if (!dm) return;
          let xm = (0, Dm.W)(dm, Hm.tabSize),
            Am = 0,
            Bm = (0, Pm.V)(Hm, Math.max(0, xm - (0, Pm.I)(Hm)));
          for (; Am < dm.length && Am < Bm.length && dm.charCodeAt(Am) == Bm.charCodeAt(Am);) Am++;
          Um.push({
            from: mm.from + Am,
            to: mm.from + dm.length,
            insert: Bm.slice(Am)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      rH = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: mm => Em(mm, (Hm => im(mm.state, Hm, !Om(mm)))),
        shift: mm => LH(mm, (Hm => im(mm.state, Hm, !Om(mm))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: mm => Em(mm, (Hm => im(mm.state, Hm, Om(mm)))),
        shift: mm => LH(mm, (Hm => im(mm.state, Hm, Om(mm))))
      }, {
        key: "Alt-ArrowUp",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm;
          return oH(Hm, Um, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm;
          return zH(Hm, Um, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm;
          return oH(Hm, Um, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm;
          return zH(Hm, Um, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: mm => qH(mm, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: mm => qH(mm, !0)
      }, {
        key: "Escape",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm, dm = Hm.selection, xm = null;
          return dm.ub.length > 1 ? xm = Dm.j.create([dm.main]) : dm.main.empty || (xm = Dm.j.create([Dm.j.cursor(dm.main.head)])), !!xm && (Um(ym(Hm, xm)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: uH(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm, dm = nH(Hm).map((mm => {
            let {
              from: Um,
              to: dm
            } = mm;
            return Dm.j.range(Um, Math.min(dm + 1, Hm.doc.length))
          }));
          return Um(Hm.update({
            selection: Dm.j.create(dm),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm, dm = gm(Hm.selection, (mm => {
            let Um = (0, Pm.hb)(Hm),
              dm = Um.resolveStack(mm.from, 1);
            if (mm.empty) {
              let Hm = Um.resolveStack(mm.from, -1);
              Hm.node.from >= dm.node.from && Hm.node.to <= dm.node.to && (dm = Hm)
            }
            for (let Hm = dm; Hm; Hm = Hm.next) {
              let {
                node: Um
              } = Hm;
              if ((Um.from < mm.from && Um.to >= mm.to || Um.to > mm.to && Um.from <= mm.from) && Hm.next) return Dm.j.range(Um.to, Um.from)
            }
            return mm
          }));
          return !dm.eq(Hm.selection) && (Um(ym(Hm, dm)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: SH
      }, {
        key: "Mod-]",
        run: eH
      }, {
        key: "Mod-Alt-\\",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm;
          if (Hm.readOnly) return !1;
          let dm = Object.create(null),
            xm = new Pm.e(Hm, {
              overrideIndentation: mm => {
                let Hm = dm[mm];
                return null == Hm ? -1 : Hm
              }
            }),
            Am = TH(Hm, ((mm, Um, Am) => {
              let Dm = (0, Pm.K)(xm, mm.from);
              if (null == Dm) return;
              /\S/.test(mm.text) || (Dm = 0);
              let Bm = /^\s*/.exec(mm.text)[0],
                Lm = (0, Pm.V)(Hm, Dm);
              (Bm != Lm || Am.from < mm.from + Bm.length) && (dm[mm.from] = Dm, Um.push({
                from: mm.from,
                to: mm.from + Bm.length,
                insert: Lm
              }))
            }));
          return Am.changes.empty || Um(Hm.update(Am, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: mm => {
          if (mm.state.readOnly) return !1;
          let {
            state: Hm
          } = mm, Um = Hm.changes(nH(Hm).map((mm => {
            let {
              from: Um,
              to: dm
            } = mm;
            return Um > 0 ? Um-- : dm < Hm.doc.length && dm++, {
              from: Um,
              to: dm
            }
          }))), dm = gm(Hm.selection, (Hm => {
            let Um;
            if (mm.lineWrapping) {
              let dm = mm.lineBlockAt(Hm.head),
                xm = mm.coordsAtPos(Hm.head, Hm.assoc || 1);
              xm && (Um = dm.bottom + mm.documentTop - xm.bottom + mm.defaultLineHeight / 2)
            }
            return mm.moveVertically(Hm, !0, Um)
          })).map(Um);
          return mm.dispatch({
            changes: Um,
            selection: dm,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm;
          return PH(Hm, Um, !1)
        }
      }, {
        key: "Mod-/",
        run: mm => {
          let {
            state: Hm
          } = mm, Um = Hm.doc.lineAt(Hm.selection.main.from), dm = km(mm.state, Um.from);
          return dm.line ? hm(mm) : !!dm.block && am(mm)
        }
      }, {
        key: "Alt-A",
        run: bm
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: mm => (mm.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: fm,
        shift: hH,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: mm => wm(mm, !Om(mm)),
        shift: mm => aH(mm, !Om(mm)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: mm => Em(mm, (Hm => BH(mm, Hm, !Om(mm)))),
        shift: mm => LH(mm, (Hm => BH(mm, Hm, !Om(mm)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: Gm,
        shift: bH,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: mm => wm(mm, Om(mm)),
        shift: mm => aH(mm, Om(mm)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: mm => Em(mm, (Hm => BH(mm, Hm, Om(mm)))),
        shift: mm => LH(mm, (Hm => BH(mm, Hm, Om(mm)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: HH,
        shift: RH,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: pH,
        shift: KH
      }, {
        mac: "Ctrl-ArrowUp",
        run: AH,
        shift: NH
      }, {
        key: "ArrowDown",
        run: UH,
        shift: lH,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: MH,
        shift: QH
      }, {
        mac: "Ctrl-ArrowDown",
        run: DH,
        shift: sH
      }, {
        key: "PageUp",
        run: AH,
        shift: NH
      }, {
        key: "PageDown",
        run: DH,
        shift: sH
      }, {
        key: "Home",
        run: mm => Em(mm, (Hm => BH(mm, Hm, !1))),
        shift: mm => LH(mm, (Hm => BH(mm, Hm, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: pH,
        shift: KH
      }, {
        key: "End",
        run: mm => Em(mm, (Hm => BH(mm, Hm, !0))),
        shift: mm => LH(mm, (Hm => BH(mm, Hm, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: MH,
        shift: QH
      }, {
        key: "Enter",
        run: JH,
        shift: JH
      }, {
        key: "Mod-a",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm;
          return Um(Hm.update({
            selection: {
              anchor: 0,
              head: Hm.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: tH,
        shift: tH,
        preventDefault: !0
      }, {
        key: "Delete",
        run: jH,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: CH,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: mm => ZH(mm, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: mm => cH(mm, (Hm => {
          let Um = mm.moveToLineBoundary(Hm, !1).head;
          return Hm.head > Um ? Um : Math.max(0, Hm.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: mm => cH(mm, (Hm => {
          let Um = mm.moveToLineBoundary(Hm, !0).head;
          return Hm.head < Um ? Um : Math.min(mm.state.doc.length, Hm.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: fm,
        shift: hH,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: Gm,
        shift: bH
      }, {
        key: "Ctrl-p",
        run: HH,
        shift: RH
      }, {
        key: "Ctrl-n",
        run: UH,
        shift: lH
      }, {
        key: "Ctrl-a",
        run: mm => Em(mm, (Hm => Dm.j.cursor(mm.lineBlockAt(Hm.head).from, 1))),
        shift: mm => LH(mm, (Hm => Dm.j.cursor(mm.lineBlockAt(Hm.head).from)))
      }, {
        key: "Ctrl-e",
        run: mm => Em(mm, (Hm => Dm.j.cursor(mm.lineBlockAt(Hm.head).to, -1))),
        shift: mm => LH(mm, (Hm => Dm.j.cursor(mm.lineBlockAt(Hm.head).to)))
      }, {
        key: "Ctrl-d",
        run: jH
      }, {
        key: "Ctrl-h",
        run: tH
      }, {
        key: "Ctrl-k",
        run: mm => cH(mm, (Hm => {
          let Um = mm.lineBlockAt(Hm.head).to;
          return Hm.head < Um ? Um : Math.min(mm.state.doc.length, Hm.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: CH
      }, {
        key: "Ctrl-o",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm;
          if (Hm.readOnly) return !1;
          let dm = Hm.changeByRange((mm => ({
            changes: {
              from: mm.from,
              to: mm.to,
              insert: Dm.I.of(["", ""])
            },
            range: Dm.j.cursor(mm.from)
          })));
          return Um(Hm.update(dm, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: mm => {
          let {
            state: Hm,
            dispatch: Um
          } = mm;
          if (Hm.readOnly) return !1;
          let dm = Hm.changeByRange((mm => {
            if (!mm.empty || 0 == mm.from || mm.from == Hm.doc.length) return {
              range: mm
            };
            let Um = mm.from,
              dm = Hm.doc.lineAt(Um),
              xm = Um == dm.from ? Um - 1 : (0, Dm._)(dm.text, Um - dm.from, !1) + dm.from,
              Am = Um == dm.to ? Um + 1 : (0, Dm._)(dm.text, Um - dm.from, !0) + dm.from;
            return {
              changes: {
                from: xm,
                to: Am,
                insert: Hm.doc.slice(Um, Am).append(Hm.doc.slice(xm, Um))
              },
              range: Dm.j.cursor(Am)
            }
          }));
          return !dm.changes.empty && (Um(Hm.update(dm, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: DH
      }].map((mm => ({
        mac: mm.key,
        run: mm.run,
        shift: mm.shift
      }))))),
      gH = {
        key: "Tab",
        run: eH,
        shift: SH
      };
    var yH = Um(55425),
      EH = Um(55374),
      VH = Um(55430),
      WH = function(mm) {
        void 0 === mm && (mm = {});
        var {
          crosshairCursor: Hm = !1
        } = mm, Um = [];
        !1 !== mm.closeBracketsKeymap && (Um = Um.concat(EH.e)), !1 !== mm.defaultKeymap && (Um = Um.concat(rH)), !1 !== mm.searchKeymap && (Um = Um.concat(yH.f)), !1 !== mm.historyKeymap && (Um = Um.concat(rm)), !1 !== mm.foldKeymap && (Um = Um.concat(Pm.C)), !1 !== mm.completionKeymap && (Um = Um.concat(EH.k)), !1 !== mm.lintKeymap && (Um = Um.concat(VH.e));
        var dm = [];
        return !1 !== mm.lineNumbers && dm.push((0, Bm.S)()), !1 !== mm.highlightActiveLineGutter && dm.push((0, Bm.I)()), !1 !== mm.highlightSpecialChars && dm.push((0, Bm.N)()), !1 !== mm.history && dm.push(function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Km, Mm.of(mm), Bm.e.domEventHandlers({
            beforeinput(mm, Hm) {
              let Um = "historyUndo" == mm.inputType ? qm : "historyRedo" == mm.inputType ? cm : null;
              return !!Um && (mm.preventDefault(), Um(Hm))
            }
          })]
        }()), !1 !== mm.foldGutter && dm.push((0, Pm.z)()), !1 !== mm.drawSelection && dm.push((0, Bm.t)()), !1 !== mm.dropCursor && dm.push((0, Bm.x)()), !1 !== mm.allowMultipleSelections && dm.push(Dm.m.allowMultipleSelections.of(!0)), !1 !== mm.indentOnInput && dm.push((0, Pm.R)()), !1 !== mm.syntaxHighlighting && dm.push((0, Pm.bb)(Pm.q, {
          fallback: !0
        })), !1 !== mm.bracketMatching && dm.push((0, Pm.k)()), !1 !== mm.closeBrackets && dm.push((0, EH.f)()), !1 !== mm.autocompletion && dm.push((0, EH.b)()), !1 !== mm.rectangularSelection && dm.push((0, Bm.$)()), !1 !== Hm && dm.push((0, Bm.s)()), !1 !== mm.highlightActiveLine && dm.push((0, Bm.M)()), !1 !== mm.highlightSelectionMatches && dm.push((0, yH.d)()), mm.tabSize && "number" === typeof mm.tabSize && dm.push(Pm.W.of(" ".repeat(mm.tabSize))), dm.concat([Bm.Q.of(Um.flat())]).filter(Boolean)
      },
      OH = Um(55401);
    const fH = "#e5c07b",
      GH = "#e06c75",
      wH = "#56b6c2",
      YH = "#ffffff",
      iH = "#abb2bf",
      mU = "#7d8799",
      HU = "#61afef",
      UU = "#98c379",
      dU = "#d19a66",
      xU = "#c678dd",
      AU = "#21252b",
      DU = "#2c313a",
      BU = "#282c34",
      PU = "#353a42",
      LU = "#3E4451",
      FU = "#528bff",
      hU = Bm.e.theme({
        "&": {
          color: iH,
          backgroundColor: BU
        },
        ".cm-content": {
          caretColor: FU
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: FU
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: LU
        },
        ".cm-panels": {
          backgroundColor: AU,
          color: iH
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
          backgroundColor: BU,
          color: mU,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: DU
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: PU
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: PU,
          borderBottomColor: PU
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: DU,
            color: iH
          }
        }
      }, {
        dark: !0
      }),
      bU = Pm.b.define([{
        tag: OH.i.keyword,
        color: xU
      }, {
        tag: [OH.i.name, OH.i.deleted, OH.i.character, OH.i.propertyName, OH.i.macroName],
        color: GH
      }, {
        tag: [OH.i.function(OH.i.variableName), OH.i.labelName],
        color: HU
      }, {
        tag: [OH.i.color, OH.i.constant(OH.i.name), OH.i.standard(OH.i.name)],
        color: dU
      }, {
        tag: [OH.i.definition(OH.i.name), OH.i.separator],
        color: iH
      }, {
        tag: [OH.i.typeName, OH.i.className, OH.i.number, OH.i.changed, OH.i.annotation, OH.i.modifier, OH.i.self, OH.i.namespace],
        color: fH
      }, {
        tag: [OH.i.operator, OH.i.operatorKeyword, OH.i.url, OH.i.escape, OH.i.regexp, OH.i.link, OH.i.special(OH.i.string)],
        color: wH
      }, {
        tag: [OH.i.meta, OH.i.comment],
        color: mU
      }, {
        tag: OH.i.strong,
        fontWeight: "bold"
      }, {
        tag: OH.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: OH.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: OH.i.link,
        color: mU,
        textDecoration: "underline"
      }, {
        tag: OH.i.heading,
        fontWeight: "bold",
        color: GH
      }, {
        tag: [OH.i.atom, OH.i.bool, OH.i.special(OH.i.variableName)],
        color: dU
      }, {
        tag: [OH.i.processingInstruction, OH.i.string, OH.i.inserted],
        color: UU
      }, {
        tag: OH.i.invalid,
        color: YH
      }]),
      aU = [hU, (0, Pm.bb)(bU)];
    var kU = Bm.e.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class RU {
      constructor(mm, Hm) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Hm, this.timeoutMS = Hm, this.callbacks.push(mm)
      }
      Rb() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var mm = this.callbacks.slice();
          this.callbacks.length = 0, mm.forEach((mm => {
            try {
              mm()
            } catch (Hm) {
              console.error("TimeoutLatch callback error:", Hm)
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
    class lU {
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
            mm.Rb(), mm.isDone && this.remove(mm)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var IU = null,
      NU = Dm.c.define(),
      sU = [];

    function pU(mm) {
      var {
        value: Hm,
        selection: Um,
        onChange: dm,
        onStatistics: xm,
        onCreateEditor: Pm,
        onUpdate: Lm,
        extensions: Fm = sU,
        autoFocus: hm,
        theme: bm = "light",
        height: am = null,
        minHeight: km = null,
        maxHeight: Rm = null,
        width: lm = null,
        minWidth: Im = null,
        maxWidth: Nm = null,
        placeholder: sm = "",
        editable: pm = !0,
        readOnly: Mm = !1,
        indentWithTab: Km = !0,
        basicSetup: Qm = !0,
        root: qm,
        initialState: cm
      } = mm, [Xm, tm] = (0, Am.useState)(), [jm, Zm] = (0, Am.useState)(), [Cm, nm] = (0, Am.useState)(), om = (0, Am.useState)((() => ({
        current: null
      })))[0], zm = (0, Am.useState)((() => ({
        current: null
      })))[0], Jm = Bm.e.theme({
        "&": {
          height: am,
          minHeight: km,
          maxHeight: Rm,
          width: lm,
          minWidth: Im,
          maxWidth: Nm
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), um = Bm.e.updateListener.of((mm => {
        if (mm.docChanged && "function" === typeof dm && !mm.transactions.some((mm => mm.annotation(NU)))) {
          om.current ? om.current.reset() : (om.current = new RU((() => {
            if (zm.current) {
              var mm = zm.current;
              zm.current = null, mm()
            }
            om.current = null
          }), 200), ("undefined" === typeof window ? new lU : (IU || (IU = new lU), IU)).add(om.current));
          var Hm = mm.state.doc.toString();
          dm(Hm, mm)
        }
        xm && xm((mm => ({
          line: mm.state.doc.lineAt(mm.state.selection.main.from),
          lineCount: mm.state.doc.lines,
          lineBreak: mm.state.lineBreak,
          length: mm.state.doc.length,
          readOnly: mm.state.readOnly,
          tabSize: mm.state.tabSize,
          selection: mm.state.selection,
          selectionAsSingle: mm.state.selection.asSingle().main,
          ub: mm.state.selection.ub,
          selectionCode: mm.state.sliceDoc(mm.state.selection.main.from, mm.state.selection.main.to),
          selections: mm.state.selection.ub.map((Hm => mm.state.sliceDoc(Hm.from, Hm.to))),
          selectedText: mm.state.selection.ub.some((mm => !mm.empty))
        }))(mm))
      })), Tm = function(mm) {
        void 0 === mm && (mm = {});
        var {
          indentWithTab: Hm = !0,
          editable: Um = !0,
          readOnly: dm = !1,
          theme: xm = "light",
          placeholder: Am = "",
          basicSetup: Pm = !0
        } = mm, Lm = [];
        switch (Hm && Lm.unshift(Bm.Q.of([gH])), Pm && ("boolean" === typeof Pm ? Lm.unshift(WH()) : Lm.unshift(WH(Pm))), Am && Lm.unshift((0, Bm.Y)(Am)), xm) {
          case "light":
            Lm.push(kU);
            break;
          case "dark":
            Lm.push(aU);
            break;
          case "none":
            break;
          default:
            Lm.push(xm)
        }
        return !1 === Um && Lm.push(Bm.e.editable.of(!1)), dm && Lm.push(Dm.m.readOnly.of(!0)), [...Lm]
      }({
        theme: bm,
        editable: pm,
        readOnly: Mm,
        placeholder: sm,
        indentWithTab: Km,
        basicSetup: Qm
      }), em = [um, Jm, ...Tm];
      return Lm && "function" === typeof Lm && em.push(Bm.e.updateListener.of(Lm)), em = em.concat(Fm), (0, Am.useLayoutEffect)((() => {
        if (Xm && !Cm) {
          var mm = {
              doc: Hm,
              selection: Um,
              extensions: em
            },
            dm = cm ? Dm.m.fromJSON(cm.json, mm, cm.fields) : Dm.m.create(mm);
          if (nm(dm), !jm) {
            var xm = new Bm.e({
              state: dm,
              parent: Xm,
              root: qm
            });
            Zm(xm), Pm && Pm(xm, dm)
          }
        }
        return () => {
          jm && (nm(void 0), Zm(void 0))
        }
      }), [Xm, Cm]), (0, Am.useEffect)((() => {
        mm.container && tm(mm.container)
      }), [mm.container]), (0, Am.useEffect)((() => () => {
        jm && (jm.destroy(), Zm(void 0)), om.current && (om.current.cancel(), om.current = null)
      }), [jm]), (0, Am.useEffect)((() => {
        hm && jm && jm.focus()
      }), [hm, jm]), (0, Am.useEffect)((() => {
        jm && jm.dispatch({
          effects: Dm.E.reconfigure.of(em)
        })
      }), [bm, Fm, am, km, Rm, lm, Im, Nm, sm, pm, Mm, Km, Qm, dm, Lm]), (0, Am.useEffect)((() => {
        if (void 0 !== Hm) {
          var mm = jm ? jm.state.doc.toString() : "";
          if (jm && Hm !== mm) {
            var Um = () => {
              jm && Hm !== jm.state.doc.toString() && jm.dispatch({
                changes: {
                  from: 0,
                  to: jm.state.doc.toString().length,
                  insert: Hm || ""
                },
                annotations: [NU.of(!0)]
              })
            };
            om.current && !om.current.isDone ? zm.current = Um : Um()
          }
        }
      }), [Hm, jm]), {
        state: Cm,
        setState: nm,
        view: jm,
        setView: Zm,
        container: Xm,
        setContainer: tm
      }
    }
    var MU = Um(1361),
      KU = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      QU = (0, Am.forwardRef)(((mm, Hm) => {
        var {
          className: Um,
          value: Dm = "",
          selection: Bm,
          extensions: Pm = [],
          onChange: Lm,
          onStatistics: Fm,
          onCreateEditor: hm,
          onUpdate: bm,
          autoFocus: am,
          theme: km = "light",
          height: Rm,
          minHeight: lm,
          maxHeight: Im,
          width: Nm,
          minWidth: sm,
          maxWidth: pm,
          basicSetup: Mm,
          placeholder: Km,
          indentWithTab: Qm,
          editable: qm,
          readOnly: cm,
          root: Xm,
          initialState: tm
        } = mm, jm = (0, xm.e)(mm, KU), Zm = (0, Am.useRef)(null), {
          state: Cm,
          view: nm,
          container: om,
          setContainer: zm
        } = pU({
          root: Xm,
          value: Dm,
          autoFocus: am,
          theme: km,
          height: Rm,
          minHeight: lm,
          maxHeight: Im,
          width: Nm,
          minWidth: sm,
          maxWidth: pm,
          basicSetup: Mm,
          placeholder: Km,
          indentWithTab: Qm,
          editable: qm,
          readOnly: cm,
          selection: Bm,
          onChange: Lm,
          onStatistics: Fm,
          onCreateEditor: hm,
          onUpdate: bm,
          extensions: Pm,
          initialState: tm
        });
        (0, Am.useImperativeHandle)(Hm, (() => ({
          editor: Zm.current,
          state: Cm,
          view: nm
        })), [Zm, om, Cm, nm]);
        var Jm = (0, Am.useCallback)((mm => {
          Zm.current = mm, zm(mm)
        }), [zm]);
        if ("string" !== typeof Dm) throw new Error("value must be typeof string but got " + typeof Dm);
        var um = "string" === typeof km ? "cm-theme-" + km : "cm-theme";
        return (0, MU.jsx)("div", (0, dm.e)({
          ref: Jm,
          className: um + (Um ? " " + Um : "")
        }, jm))
      }));
    QU.displayName = "CodeMirror";
    const qU = QU
  },
  55386: (mm, Hm, Um) => {
    function dm() {
      var mm = arguments[0];
      "string" == typeof mm && (mm = document.createElement(mm));
      var Hm = 1,
        Um = arguments[1];
      if (Um && "object" == typeof Um && null == Um.nodeType && !Array.isArray(Um)) {
        for (var dm in Um)
          if (Object.prototype.hasOwnProperty.call(Um, dm)) {
            var Am = Um[dm];
            "string" == typeof Am ? mm.setAttribute(dm, Am) : null != Am && (mm[dm] = Am)
          } Hm++
      }
      for (; Hm < arguments.length; Hm++) xm(mm, arguments[Hm]);
      return mm
    }

    function xm(mm, Hm) {
      if ("string" == typeof Hm) mm.appendChild(document.createTextNode(Hm));
      else if (null == Hm);
      else if (null != Hm.nodeType) mm.appendChild(Hm);
      else {
        if (!Array.isArray(Hm)) throw new RangeError("Unsupported child node: " + Hm);
        for (var Um = 0; Um < Hm.length; Um++) xm(mm, Hm[Um])
      }
    }
    Um.d(Hm, {
      e: () => dm
    })
  },
  55383: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm
    });
    const dm = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      xm = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Am = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Dm {
      constructor(mm, Hm) {
        this.rules = [];
        let {
          finish: Um
        } = Hm || {};

        function dm(mm) {
          return /^@/.test(mm) ? [mm] : mm.split(/,\s*/)
        }

        function xm(mm, Hm, Am, Dm) {
          let Bm = [],
            Pm = /^@(\w+)\b/.exec(mm[0]),
            Lm = Pm && "keyframes" == Pm[1];
          if (Pm && null == Hm) return Am.push(mm[0] + ";");
          for (let Um in Hm) {
            let Dm = Hm[Um];
            if (/&/.test(Um)) xm(Um.split(/,\s*/).map((Hm => mm.map((mm => Hm.replace(/&/, mm))))).reduce(((mm, Hm) => mm.concat(Hm))), Dm, Am);
            else if (Dm && "object" == typeof Dm) {
              if (!Pm) throw new RangeError("The value of a property (" + Um + ") should be a primitive value.");
              xm(dm(Um), Dm, Bm, Lm)
            } else null != Dm && Bm.push(Um.replace(/_.*/, "").replace(/[A-Z]/g, (mm => "-" + mm.toLowerCase())) + ": " + Dm + ";")
          }(Bm.length || Lm) && Am.push((!Um || Pm || Dm ? mm : mm.map(Um)).join(", ") + " {" + Bm.join(" ") + "}")
        }
        for (let Am in mm) xm(dm(Am), mm[Am], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let mm = Am[dm] || 1;
        return Am[dm] = mm + 1, "\u037c" + mm.toString(36)
      }
      static mount(mm, Hm, Um) {
        let dm = mm[xm],
          Am = Um && Um.nonce;
        dm ? Am && dm.setNonce(Am) : dm = new Pm(mm, Am), dm.mount(Array.isArray(Hm) ? Hm : [Hm], mm)
      }
    }
    let Bm = new Map;
    class Pm {
      constructor(mm, Hm) {
        let Um = mm.ownerDocument || mm,
          dm = Um.defaultView;
        if (!mm.head && mm.adoptedStyleSheets && dm.CSSStyleSheet) {
          let Hm = Bm.get(Um);
          if (Hm) return mm[xm] = Hm;
          this.sheet = new dm.CSSStyleSheet, Bm.set(Um, this)
        } else this.styleTag = Um.createElement("style"), Hm && this.styleTag.setAttribute("nonce", Hm);
        this.modules = [], mm[xm] = this
      }
      mount(mm, Hm) {
        let Um = this.sheet,
          dm = 0,
          xm = 0;
        for (let Am = 0; Am < mm.length; Am++) {
          let Hm = mm[Am],
            Dm = this.modules.indexOf(Hm);
          if (Dm < xm && Dm > -1 && (this.modules.splice(Dm, 1), xm--, Dm = -1), -1 == Dm) {
            if (this.modules.splice(xm++, 0, Hm), Um)
              for (let mm = 0; mm < Hm.rules.length; mm++) Um.insertRule(Hm.rules[mm], dm++)
          } else {
            for (; xm < Dm;) dm += this.modules[xm++].rules.length;
            dm += Hm.rules.length, xm++
          }
        }
        if (Um) Hm.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Hm.adoptedStyleSheets = [this.sheet, ...Hm.adoptedStyleSheets]);
        else {
          let mm = "";
          for (let Hm = 0; Hm < this.modules.length; Hm++) mm += this.modules[Hm].getRules() + "\n";
          this.styleTag.textContent = mm;
          let Um = Hm.head || Hm;
          this.styleTag.parentNode != Um && Um.insertBefore(this.styleTag, Um.firstChild)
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