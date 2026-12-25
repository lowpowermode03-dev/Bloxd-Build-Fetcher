export const id = 359;
export const ids = [359];
export const modules = {
  54589: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => ar,
      e: () => jr,
      h: () => Zr,
      j: () => Yt,
      m: () => sr,
      q: () => Dt,
      r: () => Ur
    });
    var kt = Bt(54598),
      St = Bt(54607),
      Nt = Bt(54624);
    class gt {
      constructor(tt, rt, Bt, kt) {
        this.state = tt, this.pos = rt, this.explicit = Bt, this.view = kt, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(tt) {
        let rt = (0, Nt.pb)(this.state).resolveInner(this.pos, -1);
        for (; rt && tt.indexOf(rt.name) < 0;) rt = rt.parent;
        return rt ? {
          from: rt.from,
          to: this.pos,
          text: this.state.sliceDoc(rt.from, this.pos),
          type: rt.type
        } : null
      }
      matchBefore(tt) {
        let rt = this.state.doc.lineAt(this.pos),
          Bt = Math.max(rt.from, this.pos - 250),
          kt = rt.text.slice(Bt - rt.from, this.pos - rt.from),
          St = kt.search(nt(tt, !1));
        return St < 0 ? null : {
          from: Bt + St,
          to: this.pos,
          text: kt.slice(St)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(tt, rt, Bt) {
        "abort" == tt && this.abortListeners && (this.abortListeners.push(rt), Bt && Bt.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Lt(tt) {
      let rt = Object.keys(tt).join(""),
        Bt = /\w/.test(rt);
      return Bt && (rt = rt.replace(/\w/g, "")), `[${Bt?"\\w":""}${rt.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Yt(tt) {
      let rt = tt.map((tt => "string" == typeof tt ? {
          label: tt
        } : tt)),
        [Bt, kt] = rt.every((tt => /^\w+$/.test(tt.label))) ? [/\w*$/, /\w+$/] : function(tt) {
          let rt = Object.create(null),
            Bt = Object.create(null);
          for (let {
              label: St
            }
            of tt) {
            rt[St[0]] = !0;
            for (let tt = 1; tt < St.length; tt++) Bt[St[tt]] = !0
          }
          let kt = Lt(rt) + Lt(Bt) + "*$";
          return [new RegExp("^" + kt), new RegExp(kt)]
        }(rt);
      return tt => {
        let St = tt.matchBefore(kt);
        return St || tt.explicit ? {
          from: St ? St.from : tt.pos,
          options: rt,
          validFor: Bt
        } : null
      }
    }

    function Dt(tt, rt) {
      return Bt => {
        for (let rt = (0, Nt.pb)(Bt.state).resolveInner(Bt.pos, -1); rt; rt = rt.parent) {
          if (tt.indexOf(rt.name) > -1) return null;
          if (rt.type.isTop) break
        }
        return rt(Bt)
      }
    }
    class dt {
      constructor(tt, rt, Bt, kt) {
        this.completion = tt, this.source = rt, this.match = Bt, this.score = kt
      }
    }

    function xt(tt) {
      return tt.selection.main.from
    }

    function nt(tt, rt) {
      var Bt;
      let {
        source: kt
      } = tt, St = rt && "^" != kt[0], Nt = "$" != kt[kt.length - 1];
      return St || Nt ? new RegExp(`${St?"^":""}(?:${kt})${Nt?"$":""}`, null !== (Bt = tt.flags) && void 0 !== Bt ? Bt : tt.ignoreCase ? "i" : "") : tt
    }
    const Ut = kt.b.define();

    function Mt(tt, rt, Bt, St) {
      let {
        main: Nt
      } = tt.selection, gt = Bt - Nt.from, Lt = St - Nt.from;
      return {
        ...tt.changeByRange((Yt => {
          if (Yt != Nt && Bt != St && tt.sliceDoc(Yt.from + gt, Yt.from + Lt) != tt.sliceDoc(Bt, St)) return {
            range: Yt
          };
          let Dt = tt.toText(rt);
          return {
            changes: {
              from: Yt.from + gt,
              to: St == Nt.from ? Yt.to : Yt.from + Lt,
              insert: Dt
            },
            range: kt.m.cursor(Yt.from + gt + Dt.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const it = new WeakMap;

    function Wt(tt) {
      if (!Array.isArray(tt)) return tt;
      let rt = it.get(tt);
      return rt || it.set(tt, rt = Yt(tt)), rt
    }
    const ft = kt.I.define(),
      Kt = kt.I.define();
    class Zt {
      constructor(tt) {
        this.pattern = tt, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let rt = 0; rt < tt.length;) {
          let Bt = (0, kt.S)(tt, rt),
            St = (0, kt.T)(Bt);
          this.chars.push(Bt);
          let Nt = tt.slice(rt, rt + St),
            gt = Nt.toUpperCase();
          this.folded.push((0, kt.S)(gt == Nt ? Nt.toLowerCase() : gt, 0)), rt += St
        }
        this.astral = tt.length != this.chars.length
      }
      ret(tt, rt) {
        return this.score = tt, this.matched = rt, this
      }
      match(tt) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (tt.length < this.pattern.length) return null;
        let {
          chars: rt,
          folded: Bt,
          any: St,
          precise: Nt,
          byWord: gt
        } = this;
        if (1 == rt.length) {
          let St = (0, kt.S)(tt, 0),
            Nt = (0, kt.T)(St),
            gt = Nt == tt.length ? 0 : -100;
          if (St == rt[0]);
          else {
            if (St != Bt[0]) return null;
            gt += -200
          }
          return this.ret(gt, [0, Nt])
        }
        let Lt = tt.indexOf(this.pattern);
        if (0 == Lt) return this.ret(tt.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Yt = rt.length,
          Dt = 0;
        if (Lt < 0) {
          for (let Nt = 0, gt = Math.min(tt.length, 200); Nt < gt && Dt < Yt;) {
            let gt = (0, kt.S)(tt, Nt);
            gt != rt[Dt] && gt != Bt[Dt] || (St[Dt++] = Nt), Nt += (0, kt.T)(gt)
          }
          if (Dt < Yt) return null
        }
        let dt = 0,
          xt = 0,
          nt = !1,
          Ut = 0,
          Mt = -1,
          it = -1,
          Wt = /[a-z]/.test(tt),
          ft = !0;
        for (let Kt = 0, Zt = Math.min(tt.length, 200), Xt = 0; Kt < Zt && xt < Yt;) {
          let St = (0, kt.S)(tt, Kt);
          Lt < 0 && (dt < Yt && St == rt[dt] && (Nt[dt++] = Kt), Ut < Yt && (St == rt[Ut] || St == Bt[Ut] ? (0 == Ut && (Mt = Kt), it = Kt + 1, Ut++) : Ut = 0));
          let Dt, Zt = St < 255 ? St >= 48 && St <= 57 || St >= 97 && St <= 122 ? 2 : St >= 65 && St <= 90 ? 1 : 0 : (Dt = (0, kt.bb)(St)) != Dt.toLowerCase() ? 1 : Dt != Dt.toUpperCase() ? 2 : 0;
          (!Kt || 1 == Zt && Wt || 0 == Xt && 0 != Zt) && (rt[xt] == St || Bt[xt] == St && (nt = !0) ? gt[xt++] = Kt : gt.length && (ft = !1)), Xt = Zt, Kt += (0, kt.T)(St)
        }
        return xt == Yt && 0 == gt[0] && ft ? this.result((nt ? -200 : 0) - 100, gt, tt) : Ut == Yt && 0 == Mt ? this.ret(-200 - tt.length + (it == tt.length ? 0 : -100), [0, it]) : Lt > -1 ? this.ret(-700 - tt.length, [Lt, Lt + this.pattern.length]) : Ut == Yt ? this.ret(-900 - tt.length, [Mt, it]) : xt == Yt ? this.result((nt ? -200 : 0) - 100 - 700 + (ft ? 0 : -1100), gt, tt) : 2 == rt.length ? null : this.result((St[0] ? -700 : 0) - 200 - 1100, St, tt)
      }
      result(tt, rt, Bt) {
        let St = [],
          Nt = 0;
        for (let gt of rt) {
          let tt = gt + (this.astral ? (0, kt.T)((0, kt.S)(Bt, gt)) : 1);
          Nt && St[Nt - 1] == gt ? St[Nt - 1] = tt : (St[Nt++] = gt, St[Nt++] = tt)
        }
        return this.ret(tt - Bt.length, St)
      }
    }
    class Xt {
      constructor(tt) {
        this.pattern = tt, this.matched = [], this.score = 0, this.folded = tt.toLowerCase()
      }
      match(tt) {
        if (tt.length < this.pattern.length) return null;
        let rt = tt.slice(0, this.pattern.length),
          Bt = rt == this.pattern ? 0 : rt.toLowerCase() == this.folded ? -200 : null;
        return null == Bt ? null : (this.matched = [0, rt.length], this.score = Bt + (tt.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Qt = kt.r.define({
      combine: tt => (0, kt.U)(tt, {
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
        positionInfo: ht,
        filterStrict: !1,
        compareCompletions: (tt, rt) => (tt.sortText || tt.label).localeCompare(rt.sortText || rt.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (tt, rt) => tt && rt,
        closeOnBlur: (tt, rt) => tt && rt,
        icons: (tt, rt) => tt && rt,
        tooltipClass: (tt, rt) => Bt => wt(tt(Bt), rt(Bt)),
        optionClass: (tt, rt) => Bt => wt(tt(Bt), rt(Bt)),
        addToOptions: (tt, rt) => tt.concat(rt),
        filterStrict: (tt, rt) => tt || rt
      })
    });

    function wt(tt, rt) {
      return tt ? rt ? tt + " " + rt : tt : rt
    }

    function ht(tt, rt, Bt, kt, Nt, gt) {
      let Lt, Yt, Dt = tt.textDirection == St.g.RTL,
        dt = Dt,
        xt = !1,
        nt = "top",
        Ut = rt.left - Nt.left,
        Mt = Nt.right - rt.right,
        it = kt.right - kt.left,
        Wt = kt.bottom - kt.top;
      if (dt && Ut < Math.min(it, Mt) ? dt = !1 : !dt && Mt < Math.min(it, Ut) && (dt = !0), it <= (dt ? Ut : Mt)) Lt = Math.max(Nt.top, Math.min(Bt.top, Nt.bottom - Wt)) - rt.top, Yt = Math.min(400, dt ? Ut : Mt);
      else {
        xt = !0, Yt = Math.min(400, (Dt ? rt.right : Nt.right - rt.left) - 30);
        let tt = Nt.bottom - rt.bottom;
        tt >= Wt || tt > rt.top ? Lt = Bt.bottom - rt.top : (nt = "bottom", Lt = rt.bottom - Bt.top)
      }
      return {
        style: `${nt}: ${Lt/((rt.bottom-rt.top)/gt.offsetHeight)}px; max-width: ${Yt/((rt.right-rt.left)/gt.offsetWidth)}px`,
        class: "cm-completionInfo-" + (xt ? Dt ? "left-narrow" : "right-narrow" : dt ? "left" : "right")
      }
    }
    const Ot = kt.I.define();

    function jt(tt, rt, Bt) {
      if (tt <= Bt) return {
        from: 0,
        to: tt
      };
      if (rt < 0 && (rt = 0), rt <= tt >> 1) {
        let tt = Math.floor(rt / Bt);
        return {
          from: tt * Bt,
          to: (tt + 1) * Bt
        }
      }
      let kt = Math.floor((tt - rt) / Bt);
      return {
        from: tt - (kt + 1) * Bt,
        to: tt - kt * Bt
      }
    }
    class Pt {
      constructor(tt, rt, Bt) {
        this.view = tt, this.stateField = rt, this.applyCompletion = Bt, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: tt => this.placeInfo(tt),
          key: this
        }, this.space = null, this.currentClass = "";
        let kt = tt.state.field(rt),
          {
            options: St,
            selected: Nt
          } = kt.open,
          gt = tt.state.facet(Qt);
        this.optionContent = function(tt) {
          let rt = tt.addToOptions.slice();
          return tt.icons && rt.push({
            render(tt) {
              let rt = document.createElement("div");
              return rt.classList.add("cm-completionIcon"), tt.type && rt.classList.add(...tt.type.split(/\s+/g).map((tt => "cm-completionIcon-" + tt))), rt.setAttribute("aria-hidden", "true"), rt
            },
            position: 20
          }), rt.push({
            render(tt, rt, Bt, kt) {
              let St = document.createElement("span");
              St.className = "cm-completionLabel";
              let Nt = tt.displayLabel || tt.label,
                gt = 0;
              for (let Lt = 0; Lt < kt.length;) {
                let tt = kt[Lt++],
                  rt = kt[Lt++];
                tt > gt && St.appendChild(document.createTextNode(Nt.slice(gt, tt)));
                let Bt = St.appendChild(document.createElement("span"));
                Bt.appendChild(document.createTextNode(Nt.slice(tt, rt))), Bt.className = "cm-completionMatchedText", gt = rt
              }
              return gt < Nt.length && St.appendChild(document.createTextNode(Nt.slice(gt))), St
            },
            position: 50
          }, {
            render(tt) {
              if (!tt.detail) return null;
              let rt = document.createElement("span");
              return rt.className = "cm-completionDetail", rt.textContent = tt.detail, rt
            },
            position: 80
          }), rt.sort(((tt, rt) => tt.position - rt.position)).map((tt => tt.render))
        }(gt), this.optionClass = gt.optionClass, this.tooltipClass = gt.tooltipClass, this.range = jt(St.length, Nt, gt.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(tt.state), this.dom.addEventListener("mousedown", (Bt => {
          let {
            options: kt
          } = tt.state.field(rt).open;
          for (let rt, St = Bt.target; St && St != this.dom; St = St.parentNode)
            if ("LI" == St.nodeName && (rt = /-(\d+)$/.exec(St.id)) && +rt[1] < kt.length) return this.applyCompletion(tt, kt[+rt[1]]), void Bt.preventDefault();
          if (Bt.target == this.list) {
            let rt = this.list.classList.contains("cm-completionListIncompleteTop") && Bt.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Bt.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != rt && (tt.dispatch({
              effects: Ot.of(rt)
            }), Bt.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (rt => {
          let Bt = tt.state.field(this.stateField, !1);
          Bt && Bt.tooltip && tt.state.facet(Qt).closeOnBlur && rt.relatedTarget != tt.contentDOM && tt.dispatch({
            effects: Kt.of(null)
          })
        })), this.showOptions(St, kt.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(tt, rt) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(tt, rt, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(tt) {
        var rt;
        let Bt = tt.state.field(this.stateField),
          kt = tt.startState.field(this.stateField);
        if (this.updateTooltipClass(tt.state), Bt != kt) {
          let {
            options: St,
            selected: Nt,
            disabled: gt
          } = Bt.open;
          kt.open && kt.open.options == St || (this.range = jt(St.length, Nt, tt.state.facet(Qt).maxRenderedOptions), this.showOptions(St, Bt.id)), this.updateSel(), gt != (null === (rt = kt.open) || void 0 === rt ? void 0 : rt.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!gt)
        }
      }
      updateTooltipClass(tt) {
        let rt = this.tooltipClass(tt);
        if (rt != this.currentClass) {
          for (let tt of this.currentClass.split(" ")) tt && this.dom.classList.remove(tt);
          for (let tt of rt.split(" ")) tt && this.dom.classList.add(tt);
          this.currentClass = rt
        }
      }
      positioned(tt) {
        this.space = tt, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let tt = this.view.state.field(this.stateField),
          rt = tt.open;
        (rt.selected > -1 && rt.selected < this.range.from || rt.selected >= this.range.to) && (this.range = jt(rt.options.length, rt.selected, this.view.state.facet(Qt).maxRenderedOptions), this.showOptions(rt.options, tt.id));
        let Bt = this.updateSelectedOption(rt.selected);
        if (Bt) {
          this.destroyInfo();
          let {
            completion: kt
          } = rt.options[rt.selected], {
            info: Nt
          } = kt;
          if (!Nt) return;
          let gt = "string" === typeof Nt ? document.createTextNode(Nt) : Nt(kt);
          if (!gt) return;
          "then" in gt ? gt.then((rt => {
            rt && this.view.state.field(this.stateField, !1) == tt && this.addInfoPane(rt, kt)
          })).catch((tt => (0, St.X)(this.view.state, tt, "completion info"))) : (this.addInfoPane(gt, kt), Bt.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(tt, rt) {
        this.destroyInfo();
        let Bt = this.info = document.createElement("div");
        if (Bt.className = "cm-tooltip cm-completionInfo", Bt.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != tt.nodeType) Bt.appendChild(tt), this.infoDestroy = null;
        else {
          let {
            dom: rt,
            destroy: kt
          } = tt;
          Bt.appendChild(rt), this.infoDestroy = kt || null
        }
        this.dom.appendChild(Bt), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(tt) {
        let rt = null;
        for (let Bt = this.list.firstChild, kt = this.range.from; Bt; Bt = Bt.nextSibling, kt++) "LI" == Bt.nodeName && Bt.id ? kt == tt ? Bt.hasAttribute("aria-selected") || (Bt.setAttribute("aria-selected", "true"), rt = Bt) : Bt.hasAttribute("aria-selected") && (Bt.removeAttribute("aria-selected"), Bt.removeAttribute("aria-describedby")) : kt--;
        return rt && function(tt, rt) {
          let Bt = tt.getBoundingClientRect(),
            kt = rt.getBoundingClientRect(),
            St = Bt.height / tt.offsetHeight;
          kt.top < Bt.top ? tt.scrollTop -= (Bt.top - kt.top) / St : kt.bottom > Bt.bottom && (tt.scrollTop += (kt.bottom - Bt.bottom) / St)
        }(this.list, rt), rt
      }
      measureInfo() {
        let tt = this.dom.querySelector("[aria-selected]");
        if (!tt || !this.info) return null;
        let rt = this.dom.getBoundingClientRect(),
          Bt = this.info.getBoundingClientRect(),
          kt = tt.getBoundingClientRect(),
          St = this.space;
        if (!St) {
          let tt = this.dom.ownerDocument.documentElement;
          St = {
            left: 0,
            top: 0,
            right: tt.clientWidth,
            bottom: tt.clientHeight
          }
        }
        return kt.top > Math.min(St.bottom, rt.bottom) - 10 || kt.bottom < Math.max(St.top, rt.top) + 10 ? null : this.view.state.facet(Qt).positionInfo(this.view, rt, kt, Bt, St, this.dom)
      }
      placeInfo(tt) {
        this.info && (tt ? (tt.style && (this.info.style.cssText = tt.style), this.info.className = "cm-tooltip cm-completionInfo " + (tt.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(tt, rt, Bt) {
        const kt = document.createElement("ul");
        kt.id = rt, kt.setAttribute("role", "listbox"), kt.setAttribute("aria-expanded", "true"), kt.setAttribute("aria-label", this.view.state.phrase("Completions")), kt.addEventListener("mousedown", (tt => {
          tt.target == kt && tt.preventDefault()
        }));
        let St = null;
        for (let Nt = Bt.from; Nt < Bt.to; Nt++) {
          let {
            completion: gt,
            match: Lt
          } = tt[Nt], {
            section: Yt
          } = gt;
          if (Yt) {
            let tt = "string" == typeof Yt ? Yt : Yt.name;
            if (tt != St && (Nt > Bt.from || 0 == Bt.from))
              if (St = tt, "string" != typeof Yt && Yt.header) kt.appendChild(Yt.header(Yt));
              else {
                kt.appendChild(document.createElement("completion-section")).textContent = tt
              }
          }
          const Dt = kt.appendChild(document.createElement("li"));
          Dt.id = rt + "-" + Nt, Dt.setAttribute("role", "option");
          let dt = this.optionClass(gt);
          dt && (Dt.className = dt);
          for (let tt of this.optionContent) {
            let rt = tt(gt, this.view.state, this.view, Lt);
            rt && Dt.appendChild(rt)
          }
        }
        return Bt.from && kt.classList.add("cm-completionListIncompleteTop"), Bt.to < tt.length && kt.classList.add("cm-completionListIncompleteBottom"), kt
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function ct(tt, rt) {
      return Bt => new Pt(Bt, tt, rt)
    }

    function bt(tt) {
      return 100 * (tt.boost || 0) + (tt.apply ? 10 : 0) + (tt.info ? 5 : 0) + (tt.type ? 1 : 0)
    }
    class mt {
      constructor(tt, rt, Bt, kt, St, Nt) {
        this.options = tt, this.attrs = rt, this.tooltip = Bt, this.timestamp = kt, this.selected = St, this.disabled = Nt
      }
      setSelected(tt, rt) {
        return tt == this.selected || tt >= this.options.length ? this : new mt(this.options, st(rt, tt), this.tooltip, this.timestamp, tt, this.disabled)
      }
      static build(tt, rt, Bt, kt, St, Nt) {
        if (kt && !Nt && tt.some((tt => tt.isPending))) return kt.setDisabled();
        let gt = function(tt, rt) {
          let Bt = [],
            kt = null,
            St = null,
            Nt = tt => {
              Bt.push(tt);
              let {
                section: rt
              } = tt.completion;
              if (rt) {
                kt || (kt = []);
                let tt = "string" == typeof rt ? rt : rt.name;
                kt.some((rt => rt.name == tt)) || kt.push("string" == typeof rt ? {
                  name: tt
                } : rt)
              }
            },
            gt = rt.facet(Qt);
          for (let xt of tt)
            if (xt.hasResult()) {
              let tt = xt.result.getMatch;
              if (!1 === xt.result.filter)
                for (let rt of xt.result.options) Nt(new dt(rt, xt.source, tt ? tt(rt) : [], 1e9 - Bt.length));
              else {
                let Bt, kt = rt.sliceDoc(xt.from, xt.to),
                  Lt = gt.filterStrict ? new Xt(kt) : new Zt(kt);
                for (let rt of xt.result.options)
                  if (Bt = Lt.match(rt.label)) {
                    let kt = rt.displayLabel ? tt ? tt(rt, Bt.matched) : [] : Bt.matched,
                      gt = Bt.score + (rt.boost || 0);
                    if (Nt(new dt(rt, xt.source, kt, gt)), "object" == typeof rt.section && "dynamic" === rt.section.rank) {
                      let {
                        name: tt
                      } = rt.section;
                      St || (St = Object.create(null)), St[tt] = Math.max(gt, St[tt] || -1e9)
                    }
                  }
              }
            } if (kt) {
            let tt = Object.create(null),
              rt = 0,
              Nt = (tt, rt) => ("dynamic" === tt.rank && "dynamic" === rt.rank ? St[rt.name] - St[tt.name] : 0) || ("number" == typeof tt.rank ? tt.rank : 1e9) - ("number" == typeof rt.rank ? rt.rank : 1e9) || (tt.name < rt.name ? -1 : 1);
            for (let Bt of kt.sort(Nt)) rt -= 1e5, tt[Bt.name] = rt;
            for (let kt of Bt) {
              let {
                section: rt
              } = kt.completion;
              rt && (kt.score += tt["string" == typeof rt ? rt : rt.name])
            }
          }
          let Lt = [],
            Yt = null,
            Dt = gt.compareCompletions;
          for (let dt of Bt.sort(((tt, rt) => rt.score - tt.score || Dt(tt.completion, rt.completion)))) {
            let tt = dt.completion;
            !Yt || Yt.label != tt.label || Yt.detail != tt.detail || null != Yt.type && null != tt.type && Yt.type != tt.type || Yt.apply != tt.apply || Yt.boost != tt.boost ? Lt.push(dt) : bt(dt.completion) > bt(Yt) && (Lt[Lt.length - 1] = dt), Yt = dt.completion
          }
          return Lt
        }(tt, rt);
        if (!gt.length) return kt && tt.some((tt => tt.isPending)) ? kt.setDisabled() : null;
        let Lt = rt.facet(Qt).selectOnOpen ? 0 : -1;
        if (kt && kt.selected != Lt && -1 != kt.selected) {
          let tt = kt.options[kt.selected].completion;
          for (let rt = 0; rt < gt.length; rt++)
            if (gt[rt].completion == tt) {
              Lt = rt;
              break
            }
        }
        return new mt(gt, st(Bt, Lt), {
          pos: tt.reduce(((tt, rt) => rt.hasResult() ? Math.min(tt, rt.from) : tt), 1e8),
          create: zt,
          above: St.aboveCursor
        }, kt ? kt.timestamp : Date.now(), Lt, !1)
      }
      map(tt) {
        return new mt(this.options, this.attrs, {
          ...this.tooltip,
          pos: tt.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new mt(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class yt {
      constructor(tt, rt, Bt) {
        this.active = tt, this.id = rt, this.open = Bt
      }
      static start() {
        return new yt(Ct, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(tt) {
        let {
          state: rt
        } = tt, Bt = rt.facet(Qt), kt = (Bt.override || rt.languageDataAt("autocomplete", xt(rt)).map(Wt)).map((rt => (this.active.find((tt => tt.source == rt)) || new Tt(rt, this.active.some((tt => 0 != tt.state)) ? 1 : 0)).update(tt, Bt)));
        kt.length == this.active.length && kt.every(((tt, rt) => tt == this.active[rt])) && (kt = this.active);
        let St = this.open,
          Nt = tt.effects.some((tt => tt.is(Jt)));
        St && tt.docChanged && (St = St.map(tt.changes)), tt.selection || kt.some((rt => rt.hasResult() && tt.changes.touchesRange(rt.from, rt.to))) || ! function(tt, rt) {
          if (tt == rt) return !0;
          for (let Bt = 0, kt = 0;;) {
            for (; Bt < tt.length && !tt[Bt].hasResult();) Bt++;
            for (; kt < rt.length && !rt[kt].hasResult();) kt++;
            let St = Bt == tt.length,
              Nt = kt == rt.length;
            if (St || Nt) return St == Nt;
            if (tt[Bt++].result != rt[kt++].result) return !1
          }
        }(kt, this.active) || Nt ? St = mt.build(kt, rt, this.id, St, Bt, Nt) : St && St.disabled && !kt.some((tt => tt.isPending)) && (St = null), !St && kt.every((tt => !tt.isPending)) && kt.some((tt => tt.hasResult())) && (kt = kt.map((tt => tt.hasResult() ? new Tt(tt.source, 0) : tt)));
        for (let gt of tt.effects) gt.is(Ot) && (St = St && St.setSelected(gt.value, this.id));
        return kt == this.active && St == this.open ? this : new yt(kt, this.id, St)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Ft : pt
      }
    }
    const Ft = {
        "aria-autocomplete": "list"
      },
      pt = {};

    function st(tt, rt) {
      let Bt = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": tt
      };
      return rt > -1 && (Bt["aria-activedescendant"] = tt + "-" + rt), Bt
    }
    const Ct = [];

    function Vt(tt, rt) {
      if (tt.isUserEvent("input.complete")) {
        let Bt = tt.annotation(Ut);
        if (Bt && rt.activateOnCompletion(Bt)) return 12
      }
      let Bt = tt.isUserEvent("input.type");
      return Bt && rt.activateOnTyping ? 5 : Bt ? 1 : tt.isUserEvent("delete.backward") ? 2 : tt.selection ? 8 : tt.docChanged ? 16 : 0
    }
    class Tt {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = tt, this.state = rt, this.explicit = Bt
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(tt, rt) {
        let Bt = Vt(tt, rt),
          kt = this;
        (8 & Bt || 16 & Bt && this.touches(tt)) && (kt = new Tt(kt.source, 0)), 4 & Bt && 0 == kt.state && (kt = new Tt(this.source, 1)), kt = kt.updateFor(tt, Bt);
        for (let St of tt.effects)
          if (St.is(ft)) kt = new Tt(kt.source, 1, St.value);
          else if (St.is(Kt)) kt = new Tt(kt.source, 0);
        else if (St.is(Jt))
          for (let tt of St.value) tt.source == kt.source && (kt = tt);
        return kt
      }
      updateFor(tt, rt) {
        return this.map(tt.changes)
      }
      map(tt) {
        return this
      }
      touches(tt) {
        return tt.changes.touchesRange(xt(tt.state))
      }
    }
    class ut extends Tt {
      constructor(tt, rt, Bt, kt, St, Nt) {
        super(tt, 3, rt), this.limit = Bt, this.result = kt, this.from = St, this.to = Nt
      }
      hasResult() {
        return !0
      }
      updateFor(tt, rt) {
        var Bt;
        if (!(3 & rt)) return this.map(tt.changes);
        let kt = this.result;
        kt.map && !tt.changes.empty && (kt = kt.map(kt, tt.changes));
        let St = tt.changes.mapPos(this.from),
          Nt = tt.changes.mapPos(this.to, 1),
          Lt = xt(tt.state);
        if (Lt > Nt || !kt || 2 & rt && (xt(tt.startState) == this.from || Lt < this.limit)) return new Tt(this.source, 4 & rt ? 1 : 0);
        let Yt = tt.changes.mapPos(this.limit);
        return function(tt, rt, Bt, kt) {
          if (!tt) return !1;
          let St = rt.sliceDoc(Bt, kt);
          return "function" == typeof tt ? tt(St, Bt, kt, rt) : nt(tt, !0).test(St)
        }(kt.validFor, tt.state, St, Nt) ? new ut(this.source, this.explicit, Yt, kt, St, Nt) : kt.update && (kt = kt.update(kt, St, Nt, new gt(tt.state, Lt, !1))) ? new ut(this.source, this.explicit, Yt, kt, kt.from, null !== (Bt = kt.to) && void 0 !== Bt ? Bt : xt(tt.state)) : new Tt(this.source, 1, this.explicit)
      }
      map(tt) {
        if (tt.empty) return this;
        return (this.result.map ? this.result.map(this.result, tt) : this.result) ? new ut(this.source, this.explicit, tt.mapPos(this.limit), this.result, tt.mapPos(this.from), tt.mapPos(this.to, 1)) : new Tt(this.source, 0)
      }
      touches(tt) {
        return tt.changes.touchesRange(this.from, this.to)
      }
    }
    const Jt = kt.I.define({
        map: (tt, rt) => tt.map((tt => tt.map(rt)))
      }),
      At = kt.M.define({
        create: () => yt.start(),
        update: (tt, rt) => tt.update(rt),
        provide: tt => [St.hb.from(tt, (tt => tt.tooltip)), St.h.contentAttributes.from(tt, (tt => tt.attrs))]
      });

    function qt(tt, rt) {
      const Bt = rt.completion.apply || rt.completion.label;
      let kt = tt.state.field(At).active.find((tt => tt.source == rt.source));
      return kt instanceof ut && ("string" == typeof Bt ? tt.dispatch({
        ...Mt(tt.state, Bt, kt.from, kt.to),
        annotations: Ut.of(rt.completion)
      }) : Bt(tt, rt.completion, kt.from, kt.to), !0)
    }
    const zt = ct(At, qt);

    function lt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Bt => {
        let kt = Bt.state.field(At, !1);
        if (!kt || !kt.open || kt.open.disabled || Date.now() - kt.open.timestamp < Bt.state.facet(Qt).interactionDelay) return !1;
        let Nt, gt = 1;
        "page" == rt && (Nt = (0, St.A)(Bt, kt.open.tooltip)) && (gt = Math.max(2, Math.floor(Nt.dom.offsetHeight / Nt.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Lt
        } = kt.open.options, Yt = kt.open.selected > -1 ? kt.open.selected + gt * (tt ? 1 : -1) : tt ? 0 : Lt - 1;
        return Yt < 0 ? Yt = "page" == rt ? 0 : Lt - 1 : Yt >= Lt && (Yt = "page" == rt ? Lt - 1 : 0), Bt.dispatch({
          effects: Ot.of(Yt)
        }), !0
      }
    }
    const ot = tt => !!tt.state.field(At, !1) && (tt.dispatch({
      effects: ft.of(!0)
    }), !0);
    class et {
      constructor(tt, rt) {
        this.active = tt, this.context = rt, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Ht = St.o.fromClass(class {
        constructor(tt) {
          this.view = tt, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let rt of tt.state.field(At).active) rt.isPending && this.startQuery(rt)
        }
        update(tt) {
          let rt = tt.state.field(At),
            Bt = tt.state.facet(Qt);
          if (!tt.selectionSet && !tt.docChanged && tt.startState.field(At) == rt) return;
          let kt = tt.transactions.some((tt => {
            let rt = Vt(tt, Bt);
            return 8 & rt || (tt.selection || tt.docChanged) && !(3 & rt)
          }));
          for (let Lt = 0; Lt < this.running.length; Lt++) {
            let rt = this.running[Lt];
            if (kt || rt.context.abortOnDocChange && tt.docChanged || rt.updates.length + tt.transactions.length > 50 && Date.now() - rt.time > 1e3) {
              for (let tt of rt.context.abortListeners) try {
                tt()
              } catch (gt) {
                (0, St.X)(this.view.state, gt)
              }
              rt.context.abortListeners = null, this.running.splice(Lt--, 1)
            } else rt.updates.push(...tt.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), tt.transactions.some((tt => tt.effects.some((tt => tt.is(ft))))) && (this.pendingStart = !0);
          let Nt = this.pendingStart ? 50 : Bt.activateOnTypingDelay;
          if (this.debounceUpdate = rt.active.some((tt => tt.isPending && !this.running.some((rt => rt.active.source == tt.source)))) ? setTimeout((() => this.startUpdate()), Nt) : -1, 0 != this.composing)
            for (let St of tt.transactions) St.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && St.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: tt
          } = this.view, rt = tt.field(At);
          for (let Bt of rt.active) Bt.isPending && !this.running.some((tt => tt.active.source == Bt.source)) && this.startQuery(Bt);
          this.running.length && rt.open && rt.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Qt).updateSyncTime))
        }
        startQuery(tt) {
          let {
            state: rt
          } = this.view, Bt = xt(rt), kt = new gt(rt, Bt, tt.explicit, this.view), Nt = new et(tt, kt);
          this.running.push(Nt), Promise.resolve(tt.source(kt)).then((tt => {
            Nt.context.aborted || (Nt.done = tt || null, this.scheduleAccept())
          }), (tt => {
            this.view.dispatch({
              effects: Kt.of(null)
            }), (0, St.X)(this.view.state, tt)
          }))
        }
        scheduleAccept() {
          this.running.every((tt => void 0 !== tt.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Qt).updateSyncTime))
        }
        accept() {
          var tt;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let rt = [],
            Bt = this.view.state.facet(Qt),
            kt = this.view.state.field(At);
          for (let St = 0; St < this.running.length; St++) {
            let Nt = this.running[St];
            if (void 0 === Nt.done) continue;
            if (this.running.splice(St--, 1), Nt.done) {
              let kt = xt(Nt.updates.length ? Nt.updates[0].startState : this.view.state),
                St = Math.min(kt, Nt.done.from + (Nt.active.explicit ? 0 : 1)),
                gt = new ut(Nt.active.source, Nt.active.explicit, St, Nt.done, Nt.done.from, null !== (tt = Nt.done.to) && void 0 !== tt ? tt : kt);
              for (let tt of Nt.updates) gt = gt.update(tt, Bt);
              if (gt.hasResult()) {
                rt.push(gt);
                continue
              }
            }
            let gt = kt.active.find((tt => tt.source == Nt.active.source));
            if (gt && gt.isPending)
              if (null == Nt.done) {
                let tt = new Tt(Nt.active.source, 0);
                for (let rt of Nt.updates) tt = tt.update(rt, Bt);
                tt.isPending || rt.push(tt)
              } else this.startQuery(gt)
          }(rt.length || kt.open && kt.open.disabled) && this.view.dispatch({
            effects: Jt.of(rt)
          })
        }
      }, {
        eventHandlers: {
          blur(tt) {
            let rt = this.view.state.field(At, !1);
            if (rt && rt.tooltip && this.view.state.facet(Qt).closeOnBlur) {
              let Bt = rt.open && (0, St.A)(this.view, rt.open.tooltip);
              Bt && Bt.dom.contains(tt.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: Kt.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: ft.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      vt = "object" == typeof navigator && /Win/.test(navigator.platform),
      It = kt.y.highest(St.h.domEventHandlers({
        keydown(tt, rt) {
          let Bt = rt.state.field(At, !1);
          if (!Bt || !Bt.open || Bt.open.disabled || Bt.open.selected < 0 || tt.key.length > 1 || tt.ctrlKey && (!vt || !tt.altKey) || tt.metaKey) return !1;
          let kt = Bt.open.options[Bt.open.selected],
            St = Bt.active.find((tt => tt.source == kt.source)),
            Nt = kt.completion.commitCharacters || St.result.commitCharacters;
          return Nt && Nt.indexOf(tt.key) > -1 && qt(rt, kt), !1
        }
      })),
      Gt = St.h.baseTheme({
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
    class Rt {
      constructor(tt, rt, Bt, kt) {
        this.field = tt, this.line = rt, this.from = Bt, this.to = kt
      }
    }
    class Et {
      constructor(tt, rt, Bt) {
        this.field = tt, this.from = rt, this.to = Bt
      }
      map(tt) {
        let rt = tt.mapPos(this.from, -1, kt.v.TrackDel),
          Bt = tt.mapPos(this.to, 1, kt.v.TrackDel);
        return null == rt || null == Bt ? null : new Et(this.field, rt, Bt)
      }
    }
    class tr {
      constructor(tt, rt) {
        this.lines = tt, this.fieldPositions = rt
      }
      instantiate(tt, rt) {
        let Bt = [],
          kt = [rt],
          St = tt.doc.lineAt(rt),
          gt = /^\s*/.exec(St.text)[0];
        for (let Yt of this.lines) {
          if (Bt.length) {
            let Bt = gt,
              St = /^\t*/.exec(Yt)[0].length;
            for (let rt = 0; rt < St; rt++) Bt += tt.facet(Nt.$);
            kt.push(rt + Bt.length - St), Yt = Bt + Yt.slice(St)
          }
          Bt.push(Yt), rt += Yt.length + 1
        }
        let Lt = this.fieldPositions.map((tt => new Et(tt.field, kt[tt.line] + tt.from, kt[tt.line] + tt.to)));
        return {
          text: Bt,
          Kn: Lt
        }
      }
      static parse(tt) {
        let rt, Bt = [],
          kt = [],
          St = [];
        for (let Nt of tt.split(/\r\n?|\n/)) {
          for (; rt = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Nt);) {
            let tt = rt[1] ? +rt[1] : null,
              gt = rt[2] || rt[3] || "",
              Lt = -1,
              Yt = gt.replace(/\\[{}]/g, (tt => tt[1]));
            for (let rt = 0; rt < Bt.length; rt++)(null != tt ? Bt[rt].seq == tt : Yt && Bt[rt].name == Yt) && (Lt = rt);
            if (Lt < 0) {
              let rt = 0;
              for (; rt < Bt.length && (null == tt || null != Bt[rt].seq && Bt[rt].seq < tt);) rt++;
              Bt.splice(rt, 0, {
                seq: tt,
                name: Yt
              }), Lt = rt;
              for (let tt of St) tt.field >= Lt && tt.field++
            }
            for (let Bt of St)
              if (Bt.line == kt.length && Bt.from > rt.index) {
                let tt = rt[2] ? 3 + (rt[1] || "").length : 2;
                Bt.from -= tt, Bt.to -= tt
              } St.push(new Rt(Lt, kt.length, rt.index, rt.index + Yt.length)), Nt = Nt.slice(0, rt.index) + gt + Nt.slice(rt.index + rt[0].length)
          }
          Nt = Nt.replace(/\\([{}])/g, ((tt, rt, Bt) => {
            for (let Nt of St) Nt.line == kt.length && Nt.from > Bt && (Nt.from--, Nt.to--);
            return rt
          })), kt.push(Nt)
        }
        return new tr(kt, St)
      }
    }
    let rr = St.c.widget({
        widget: new class extends St.r {
          toDOM() {
            let tt = document.createElement("span");
            return tt.className = "cm-snippetFieldPosition", tt
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      Br = St.c.mark({
        class: "cm-snippetField"
      });
    class kr {
      constructor(tt, rt) {
        this.Kn = tt, this.active = rt, this.deco = St.c.set(tt.map((tt => (tt.from == tt.to ? rr : Br).range(tt.from, tt.to))), !0)
      }
      map(tt) {
        let rt = [];
        for (let Bt of this.Kn) {
          let kt = Bt.map(tt);
          if (!kt) return null;
          rt.push(kt)
        }
        return new kr(rt, this.active)
      }
      selectionInsideField(tt) {
        return tt.Kn.every((tt => this.Kn.some((rt => rt.field == this.active && rt.from <= tt.from && rt.to >= tt.to))))
      }
    }
    const Sr = kt.I.define({
        map: (tt, rt) => tt && tt.map(rt)
      }),
      Nr = kt.I.define(),
      gr = kt.M.define({
        create: () => null,
        update(tt, rt) {
          for (let Bt of rt.effects) {
            if (Bt.is(Sr)) return Bt.value;
            if (Bt.is(Nr) && tt) return new kr(tt.Kn, Bt.value)
          }
          return tt && rt.docChanged && (tt = tt.map(rt.changes)), tt && rt.selection && !tt.selectionInsideField(rt.selection) && (tt = null), tt
        },
        provide: tt => St.h.dr.from(tt, (tt => tt ? tt.deco : St.c.none))
      });

    function Lr(tt, rt) {
      return kt.m.create(tt.filter((tt => tt.field == rt)).map((tt => kt.m.range(tt.from, tt.to))))
    }

    function Yr(tt) {
      let rt = tr.parse(tt);
      return (tt, Bt, St, Nt) => {
        let {
          text: gt,
          Kn: Lt
        } = rt.instantiate(tt.state, St), {
          main: Yt
        } = tt.state.selection, Dt = {
          changes: {
            from: St,
            to: Nt == Yt.from ? Yt.to : Nt,
            insert: kt.O.of(gt)
          },
          scrollIntoView: !0,
          annotations: Bt ? [Ut.of(Bt), kt.Q.userEvent.of("input.complete")] : void 0
        };
        if (Lt.length && (Dt.selection = Lr(Lt, 0)), Lt.some((tt => tt.field > 0))) {
          let rt = new kr(Lt, 0),
            Bt = Dt.effects = [Sr.of(rt)];
          void 0 === tt.state.field(gr, !1) && Bt.push(kt.I.appendConfig.of([gr, nr, Mr, Gt]))
        }
        tt.dispatch(tt.state.update(Dt))
      }
    }

    function Dr(tt) {
      return rt => {
        let {
          state: Bt,
          dispatch: kt
        } = rt, St = Bt.field(gr, !1);
        if (!St || tt < 0 && 0 == St.active) return !1;
        let Nt = St.active + tt,
          gt = tt > 0 && !St.Kn.some((rt => rt.field == Nt + tt));
        return kt(Bt.update({
          selection: Lr(St.Kn, Nt),
          effects: Sr.of(gt ? null : new kr(St.Kn, Nt)),
          scrollIntoView: !0
        })), !0
      }
    }
    const dr = [{
        key: "Tab",
        run: Dr(1),
        shift: Dr(-1)
      }, {
        key: "Escape",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt;
          return !!rt.field(gr, !1) && (Bt(rt.update({
            effects: Sr.of(null)
          })), !0)
        }
      }],
      xr = kt.r.define({
        combine: tt => tt.length ? tt[0] : dr
      }),
      nr = kt.y.highest(St.P.compute([xr], (tt => tt.facet(xr))));

    function Ur(tt, rt) {
      return {
        ...rt,
        apply: Yr(tt)
      }
    }
    const Mr = St.h.domEventHandlers({
      mousedown(tt, rt) {
        let Bt, kt = rt.state.field(gr, !1);
        if (!kt || null == (Bt = rt.posAtCoords({
            x: tt.clientX,
            y: tt.clientY
          }))) return !1;
        let St = kt.Kn.find((tt => tt.from <= Bt && tt.to >= Bt));
        return !(!St || St.field == kt.active) && (rt.dispatch({
          selection: Lr(kt.Kn, St.field),
          effects: Sr.of(kt.Kn.some((tt => tt.field > St.field)) ? new kr(kt.Kn, St.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const ir = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      Wr = kt.I.define({
        map(tt, rt) {
          let Bt = rt.mapPos(tt, -1, kt.v.TrackAfter);
          return null == Bt ? void 0 : Bt
        }
      }),
      fr = new class extends kt.H {};
    fr.startSide = 1, fr.endSide = -1;
    const Kr = kt.M.define({
      create: () => kt.F.empty,
      update(tt, rt) {
        if (tt = tt.map(rt.changes), rt.selection) {
          let Bt = rt.state.doc.lineAt(rt.selection.main.head);
          tt = tt.update({
            filter: tt => tt >= Bt.from && tt <= Bt.to
          })
        }
        for (let Bt of rt.effects) Bt.is(Wr) && (tt = tt.update({
          add: [fr.range(Bt.value, Bt.value + 1)]
        }));
        return tt
      }
    });

    function Zr() {
      return [Or, Kr]
    }
    const Xr = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Qr(tt) {
      for (let rt = 0; rt < 16; rt += 2)
        if (Xr.charCodeAt(rt) == tt) return Xr.charAt(rt + 1);
      return (0, kt.bb)(tt < 128 ? tt : tt + 1)
    }

    function wr(tt, rt) {
      return tt.languageDataAt("closeBrackets", rt)[0] || ir
    }
    const hr = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Or = St.h.inputHandler.of(((tt, rt, Bt, St) => {
        if ((hr ? tt.composing : tt.compositionStarted) || tt.state.readOnly) return !1;
        let Nt = tt.state.selection.main;
        if (St.length > 2 || 2 == St.length && 1 == (0, kt.T)((0, kt.S)(St, 0)) || rt != Nt.from || Bt != Nt.to) return !1;
        let gt = function(tt, rt) {
          let Bt = wr(tt, tt.selection.main.head),
            St = Bt.brackets || ir.brackets;
          for (let Nt of St) {
            let gt = Qr((0, kt.S)(Nt, 0));
            if (rt == Nt) return gt == Nt ? yr(tt, Nt, St.indexOf(Nt + Nt + Nt) > -1, Bt) : br(tt, Nt, gt, Bt.before || ir.before);
            if (rt == gt && Pr(tt, tt.selection.main.from)) return mr(tt, Nt, gt)
          }
          return null
        }(tt.state, St);
        return !!gt && (tt.dispatch(gt), !0)
      })),
      jr = [{
        key: "Backspace",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt;
          if (rt.readOnly) return !1;
          let St = wr(rt, rt.selection.main.head).brackets || ir.brackets,
            Nt = null,
            gt = rt.changeByRange((tt => {
              if (tt.empty) {
                let Bt = function(tt, rt) {
                  let Bt = tt.sliceString(rt - 2, rt);
                  return (0, kt.T)((0, kt.S)(Bt, 0)) == Bt.length ? Bt : Bt.slice(1)
                }(rt.doc, tt.head);
                for (let Nt of St)
                  if (Nt == Bt && cr(rt.doc, tt.head) == Qr((0, kt.S)(Nt, 0))) return {
                    changes: {
                      from: tt.head - Nt.length,
                      to: tt.head + Nt.length
                    },
                    range: kt.m.cursor(tt.head - Nt.length)
                  }
              }
              return {
                range: Nt = tt
              }
            }));
          return Nt || Bt(rt.update(gt, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !Nt
        }
      }];

    function Pr(tt, rt) {
      let Bt = !1;
      return tt.field(Kr).between(0, tt.doc.length, (tt => {
        tt == rt && (Bt = !0)
      })), Bt
    }

    function cr(tt, rt) {
      let Bt = tt.sliceString(rt, rt + 2);
      return Bt.slice(0, (0, kt.T)((0, kt.S)(Bt, 0)))
    }

    function br(tt, rt, Bt, St) {
      let Nt = null,
        gt = tt.changeByRange((gt => {
          if (!gt.empty) return {
            changes: [{
              insert: rt,
              from: gt.from
            }, {
              insert: Bt,
              from: gt.to
            }],
            effects: Wr.of(gt.to + rt.length),
            range: kt.m.range(gt.anchor + rt.length, gt.head + rt.length)
          };
          let Lt = cr(tt.doc, gt.head);
          return !Lt || /\s/.test(Lt) || St.indexOf(Lt) > -1 ? {
            changes: {
              insert: rt + Bt,
              from: gt.head
            },
            effects: Wr.of(gt.head + rt.length),
            range: kt.m.cursor(gt.head + rt.length)
          } : {
            range: Nt = gt
          }
        }));
      return Nt ? null : tt.update(gt, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function mr(tt, rt, Bt) {
      let St = null,
        Nt = tt.changeByRange((rt => rt.empty && cr(tt.doc, rt.head) == Bt ? {
          changes: {
            from: rt.head,
            to: rt.head + Bt.length,
            insert: Bt
          },
          range: kt.m.cursor(rt.head + Bt.length)
        } : St = {
          range: rt
        }));
      return St ? null : tt.update(Nt, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function yr(tt, rt, Bt, St) {
      let gt = St.stringPrefixes || ir.stringPrefixes,
        Lt = null,
        Yt = tt.changeByRange((St => {
          if (!St.empty) return {
            changes: [{
              insert: rt,
              from: St.from
            }, {
              insert: rt,
              from: St.to
            }],
            effects: Wr.of(St.to + rt.length),
            range: kt.m.range(St.anchor + rt.length, St.head + rt.length)
          };
          let Yt, Dt = St.head,
            dt = cr(tt.doc, Dt);
          if (dt == rt) {
            if (Fr(tt, Dt)) return {
              changes: {
                insert: rt + rt,
                from: Dt
              },
              effects: Wr.of(Dt + rt.length),
              range: kt.m.cursor(Dt + rt.length)
            };
            if (Pr(tt, Dt)) {
              let St = Bt && tt.sliceDoc(Dt, Dt + 3 * rt.length) == rt + rt + rt ? rt + rt + rt : rt;
              return {
                changes: {
                  from: Dt,
                  to: Dt + St.length,
                  insert: St
                },
                range: kt.m.cursor(Dt + St.length)
              }
            }
          } else {
            if (Bt && tt.sliceDoc(Dt - 2 * rt.length, Dt) == rt + rt && (Yt = pr(tt, Dt - 2 * rt.length, gt)) > -1 && Fr(tt, Yt)) return {
              changes: {
                insert: rt + rt + rt + rt,
                from: Dt
              },
              effects: Wr.of(Dt + rt.length),
              range: kt.m.cursor(Dt + rt.length)
            };
            if (tt.charCategorizer(Dt)(dt) != kt.j.Word && pr(tt, Dt, gt) > -1 && ! function(tt, rt, Bt, kt) {
                let St = (0, Nt.pb)(tt).resolveInner(rt, -1),
                  gt = kt.reduce(((tt, rt) => Math.max(tt, rt.length)), 0);
                for (let Nt = 0; Nt < 5; Nt++) {
                  let Nt = tt.sliceDoc(St.from, Math.min(St.to, St.from + Bt.length + gt)),
                    Lt = Nt.indexOf(Bt);
                  if (!Lt || Lt > -1 && kt.indexOf(Nt.slice(0, Lt)) > -1) {
                    let rt = St.firstChild;
                    for (; rt && rt.from == St.from && rt.to - rt.from > Bt.length + Lt;) {
                      if (tt.sliceDoc(rt.to - Bt.length, rt.to) == Bt) return !1;
                      rt = rt.firstChild
                    }
                    return !0
                  }
                  let Yt = St.to == rt && St.parent;
                  if (!Yt) break;
                  St = Yt
                }
                return !1
              }(tt, Dt, rt, gt)) return {
              changes: {
                insert: rt + rt,
                from: Dt
              },
              effects: Wr.of(Dt + rt.length),
              range: kt.m.cursor(Dt + rt.length)
            }
          }
          return {
            range: Lt = St
          }
        }));
      return Lt ? null : tt.update(Yt, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Fr(tt, rt) {
      let Bt = (0, Nt.pb)(tt).resolveInner(rt + 1);
      return Bt.parent && Bt.from == rt
    }

    function pr(tt, rt, Bt) {
      let St = tt.charCategorizer(rt);
      if (St(tt.sliceDoc(rt - 1, rt)) != kt.j.Word) return rt;
      for (let Nt of Bt) {
        let Bt = rt - Nt.length;
        if (tt.sliceDoc(Bt, rt) == Nt && St(tt.sliceDoc(Bt - 1, Bt)) != kt.j.Word) return Bt
      }
      return -1
    }

    function ar() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [It, At, Qt.of(tt), Ht, Cr, Gt]
    }
    const sr = [{
        key: "Ctrl-Space",
        run: ot
      }, {
        mac: "Alt-`",
        run: ot
      }, {
        mac: "Alt-i",
        run: ot
      }, {
        key: "Escape",
        run: tt => {
          let rt = tt.state.field(At, !1);
          return !(!rt || !rt.active.some((tt => 0 != tt.state))) && (tt.dispatch({
            effects: Kt.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: lt(!0)
      }, {
        key: "ArrowUp",
        run: lt(!1)
      }, {
        key: "PageDown",
        run: lt(!0, "page")
      }, {
        key: "PageUp",
        run: lt(!1, "page")
      }, {
        key: "Enter",
        run: tt => {
          let rt = tt.state.field(At, !1);
          return !(tt.state.readOnly || !rt || !rt.open || rt.open.selected < 0 || rt.open.disabled || Date.now() - rt.open.timestamp < tt.state.facet(Qt).interactionDelay) && qt(tt, rt.open.options[rt.open.selected])
        }
      }],
      Cr = kt.y.highest(St.P.computeN([Qt], (tt => tt.facet(Qt).defaultKeymap ? [sr] : [])))
  },
  54736: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt,
      h: () => nt,
      j: () => dt,
      k: () => xt
    });
    var kt = Bt(54598);
    class St {
      constructor(tt, rt, Bt, kt) {
        this.origin = tt, this.changes = rt, this.effects = Bt, this.clientID = kt
      }
    }
    class Nt {
      constructor(tt, rt) {
        this.version = tt, this.unconfirmed = rt
      }
    }
    const gt = kt.r.define({
        combine(tt) {
          let rt = (0, kt.U)(tt, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: tt => tt
          });
          return null == rt.clientID && (rt.clientID = tt.length && tt[0].generatedID || ""), rt
        }
      }),
      Lt = kt.b.define(),
      Yt = kt.M.define({
        create: tt => new Nt(tt.facet(gt).startVersion, []),
        update(tt, rt) {
          let Bt = rt.annotation(Lt);
          if (Bt) return Bt;
          let {
            sharedEffects: kt,
            clientID: Yt
          } = rt.startState.facet(gt), Dt = kt(rt);
          return Dt.length || !rt.changes.empty ? new Nt(tt.version, tt.unconfirmed.concat(new St(rt, rt.changes, Dt, Yt))) : tt
        }
      });

    function Dt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Yt, gt.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, tt))]
    }

    function dt(tt, rt) {
      let {
        version: Bt,
        unconfirmed: Dt
      } = tt.field(Yt), {
        clientID: dt
      } = tt.facet(gt);
      Bt += rt.length;
      let xt = [],
        nt = null,
        Ut = 0;
      for (let St of rt) {
        let tt = Ut < Dt.length ? Dt[Ut] : null;
        tt && tt.clientID == St.clientID ? (nt && (nt = nt.map(tt.changes, !0)), xt = kt.I.mapEffects(xt, St.changes), Ut++) : (xt = kt.I.mapEffects(xt, St.changes), St.effects && (xt = xt.concat(St.effects)), nt = nt ? nt.compose(St.changes) : St.changes)
      }
      if (Ut && (Dt = Dt.slice(Ut)), Dt.length && (nt && (Dt = Dt.map((tt => {
          let rt = tt.changes.map(nt);
          return nt = nt.map(tt.changes, !0), new St(tt.origin, rt, kt.I.mapEffects(tt.effects, nt), dt)
        }))), xt.length)) {
        let tt = Dt.reduce(((tt, rt) => tt.compose(rt.changes)), kt.ChangeSet.empty(Dt[0].changes.length));
        xt = kt.I.mapEffects(xt, tt)
      }
      return nt ? tt.update({
        changes: nt,
        effects: xt,
        annotations: [kt.Q.addToHistory.of(!1), kt.Q.remote.of(!0), Lt.of(new Nt(Bt, Dt))],
        filter: !1
      }) : tt.update({
        annotations: [Lt.of(new Nt(Bt, Dt))]
      })
    }

    function xt(tt) {
      return tt.field(Yt).unconfirmed
    }

    function nt(tt) {
      return tt.field(Yt).version
    }
  },
  54636: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Wr
    });
    var kt = Bt(54626);
    class St {
      constructor(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
        let Dt = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          dt = arguments.length > 10 ? arguments[10] : void 0;
        this.p = tt, this.stack = rt, this.state = Bt, this.reducePos = kt, this.pos = St, this.score = Nt, this.buffer = gt, this.bufferBase = Lt, this.curContext = Yt, this.lookAhead = Dt, this.parent = dt
      }
      toString() {
        return `[${this.stack.filter(((tt,rt)=>rt%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kt = tt.parser.context;
        return new St(tt, [], rt, Bt, Bt, 0, [], 0, kt ? new Nt(kt, kt.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(tt, rt) {
        this.stack.push(this.state, rt, this.bufferBase + this.buffer.length), this.state = tt
      }
      reduce(tt) {
        var rt;
        let Bt = tt >> 19,
          kt = 65535 & tt,
          {
            parser: St
          } = this.p,
          Nt = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          gt = St.dynamicPrecedence(kt);
        if (gt && (this.score += gt), 0 == Bt) return this.pushState(St.getGoto(this.state, kt, !0), this.reducePos), kt < St.minRepeatTerm && this.storeNode(kt, this.reducePos, this.reducePos, Nt ? 8 : 4, !0), void this.reduceContext(kt, this.reducePos);
        let Lt = this.stack.length - 3 * (Bt - 1) - (262144 & tt ? 6 : 0),
          Yt = Lt ? this.stack[Lt - 2] : this.p.Kn[0].from,
          Dt = this.reducePos - Yt;
        Dt >= 2e3 && !(null === (rt = this.p.parser.nodeSet.types[kt]) || void 0 === rt ? void 0 : rt.isAnonymous) && (Yt == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Dt) : this.p.lastBigReductionSize < Dt && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Yt, this.p.lastBigReductionSize = Dt));
        let dt = Lt ? this.stack[Lt - 1] : 0,
          xt = this.bufferBase + this.buffer.length - dt;
        if (kt < St.minRepeatTerm || 131072 & tt) {
          let tt = St.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(kt, Yt, tt, xt + 4, !0)
        }
        if (262144 & tt) this.state = this.stack[Lt];
        else {
          let tt = this.stack[Lt - 3];
          this.state = St.getGoto(tt, kt, !0)
        }
        for (; this.stack.length > Lt;) this.stack.pop();
        this.reduceContext(kt, Yt)
      }
      storeNode(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          St = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == tt && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let tt = this,
            kt = this.buffer.length;
          if (0 == kt && tt.parent && (kt = tt.bufferBase - tt.parent.bufferBase, tt = tt.parent), kt > 0 && 0 == tt.buffer[kt - 4] && tt.buffer[kt - 1] > -1) {
            if (rt == Bt) return;
            if (tt.buffer[kt - 2] >= rt) return void(tt.buffer[kt - 2] = Bt)
          }
        }
        if (St && this.pos != Bt) {
          let St = this.buffer.length;
          if (St > 0 && (0 != this.buffer[St - 4] || this.buffer[St - 1] < 0)) {
            let tt = !1;
            for (let rt = St; rt > 0 && this.buffer[rt - 2] > Bt; rt -= 4)
              if (this.buffer[rt - 1] >= 0) {
                tt = !0;
                break
              } if (tt)
              for (; St > 0 && this.buffer[St - 2] > Bt;) this.buffer[St] = this.buffer[St - 4], this.buffer[St + 1] = this.buffer[St - 3], this.buffer[St + 2] = this.buffer[St - 2], this.buffer[St + 3] = this.buffer[St - 1], St -= 4, kt > 4 && (kt -= 4)
          }
          this.buffer[St] = tt, this.buffer[St + 1] = rt, this.buffer[St + 2] = Bt, this.buffer[St + 3] = kt
        } else this.buffer.push(tt, rt, Bt, kt)
      }
      shift(tt, rt, Bt, kt) {
        if (131072 & tt) this.pushState(65535 & tt, this.pos);
        else if (0 == (262144 & tt)) {
          let St = tt,
            {
              parser: Nt
            } = this.p;
          this.pos = kt;
          let gt = Nt.stateFlag(St, 1);
          !gt && (kt > Bt || rt <= Nt.maxNode) && (this.reducePos = kt), this.pushState(St, gt ? Bt : Math.min(Bt, this.reducePos)), this.shiftContext(rt, Bt), rt <= Nt.maxNode && this.buffer.push(rt, Bt, kt, 4)
        } else this.pos = kt, this.shiftContext(rt, Bt), rt <= this.p.parser.maxNode && this.buffer.push(rt, Bt, kt, 4)
      }
      apply(tt, rt, Bt, kt) {
        65536 & tt ? this.reduce(tt) : this.shift(tt, rt, Bt, kt)
      }
      useNode(tt, rt) {
        let Bt = this.p.reused.length - 1;
        (Bt < 0 || this.p.reused[Bt] != tt) && (this.p.reused.push(tt), Bt++);
        let kt = this.pos;
        this.reducePos = this.pos = kt + tt.length, this.pushState(rt, kt), this.buffer.push(Bt, kt, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, tt, this, this.p.stream.reset(this.pos - tt.length)))
      }
      split() {
        let tt = this,
          rt = tt.buffer.length;
        for (; rt > 0 && tt.buffer[rt - 2] > tt.reducePos;) rt -= 4;
        let Bt = tt.buffer.slice(rt),
          kt = tt.bufferBase + rt;
        for (; tt && kt == tt.bufferBase;) tt = tt.parent;
        return new St(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Bt, kt, this.curContext, this.lookAhead, tt)
      }
      recoverByDelete(tt, rt) {
        let Bt = tt <= this.p.parser.maxNode;
        Bt && this.storeNode(tt, this.pos, rt, 4), this.storeNode(0, this.pos, rt, Bt ? 8 : 4), this.pos = this.reducePos = rt, this.score -= 190
      }
      canShift(tt) {
        for (let rt = new gt(this);;) {
          let Bt = this.p.parser.stateSlot(rt.state, 4) || this.p.parser.hasAction(rt.state, tt);
          if (0 == Bt) return !1;
          if (0 == (65536 & Bt)) return !0;
          rt.reduce(Bt)
        }
      }
      recoverByInsert(tt) {
        if (this.stack.length >= 300) return [];
        let rt = this.p.parser.nextStates(this.state);
        if (rt.length > 8 || this.stack.length >= 120) {
          let Bt = [];
          for (let kt, St = 0; St < rt.length; St += 2)(kt = rt[St + 1]) != this.state && this.p.parser.hasAction(kt, tt) && Bt.push(rt[St], kt);
          if (this.stack.length < 120)
            for (let tt = 0; Bt.length < 8 && tt < rt.length; tt += 2) {
              let kt = rt[tt + 1];
              Bt.some(((tt, rt) => 1 & rt && tt == kt)) || Bt.push(rt[tt], kt)
            }
          rt = Bt
        }
        let Bt = [];
        for (let kt = 0; kt < rt.length && Bt.length < 4; kt += 2) {
          let tt = rt[kt + 1];
          if (tt == this.state) continue;
          let St = this.split();
          St.pushState(tt, this.pos), St.storeNode(0, St.pos, St.pos, 4, !0), St.shiftContext(rt[kt], this.pos), St.reducePos = this.pos, St.score -= 200, Bt.push(St)
        }
        return Bt
      }
      forceReduce() {
        let {
          parser: tt
        } = this.p, rt = tt.stateSlot(this.state, 5);
        if (0 == (65536 & rt)) return !1;
        if (!tt.validAction(this.state, rt)) {
          let Bt = rt >> 19,
            kt = 65535 & rt,
            St = this.stack.length - 3 * Bt;
          if (St < 0 || tt.getGoto(this.stack[St], kt, !1) < 0) {
            let tt = this.findForcedReduction();
            if (null == tt) return !1;
            rt = tt
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(rt), !0
      }
      findForcedReduction() {
        let {
          parser: tt
        } = this.p, rt = [], Bt = (kt, St) => {
          if (!rt.includes(kt)) return rt.push(kt), tt.allActions(kt, (rt => {
            if (393216 & rt);
            else if (65536 & rt) {
              let Bt = (rt >> 19) - St;
              if (Bt > 1) {
                let kt = 65535 & rt,
                  St = this.stack.length - 3 * Bt;
                if (St >= 0 && tt.getGoto(this.stack[St], kt, !1) >= 0) return Bt << 19 | 65536 | kt
              }
            } else {
              let tt = Bt(rt, St + 1);
              if (null != tt) return tt
            }
          }))
        };
        return Bt(this.state, 0)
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
          parser: tt
        } = this.p;
        return 65535 == tt.data[tt.stateSlot(this.state, 1)] && !tt.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(tt) {
        if (this.state != tt.state || this.stack.length != tt.stack.length) return !1;
        for (let rt = 0; rt < this.stack.length; rt += 3)
          if (this.stack[rt] != tt.stack[rt]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(tt) {
        return this.p.parser.dialect.flags[tt]
      }
      shiftContext(tt, rt) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, tt, this, this.p.stream.reset(rt)))
      }
      reduceContext(tt, rt) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, tt, this, this.p.stream.reset(rt)))
      }
      emitContext() {
        let tt = this.buffer.length - 1;
        (tt < 0 || -3 != this.buffer[tt]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let tt = this.buffer.length - 1;
        (tt < 0 || -4 != this.buffer[tt]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(tt) {
        if (tt != this.curContext.context) {
          let rt = new Nt(this.curContext.tracker, tt);
          rt.hash != this.curContext.hash && this.emitContext(), this.curContext = rt
        }
      }
      setLookAhead(tt) {
        return !(tt <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = tt, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class Nt {
      constructor(tt, rt) {
        this.tracker = tt, this.context = rt, this.hash = tt.strict ? tt.hash(rt) : 0
      }
    }
    class gt {
      constructor(tt) {
        this.start = tt, this.state = tt.state, this.stack = tt.stack, this.base = this.stack.length
      }
      reduce(tt) {
        let rt = 65535 & tt,
          Bt = tt >> 19;
        0 == Bt ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Bt - 1);
        let kt = this.start.p.parser.getGoto(this.stack[this.base - 3], rt, !0);
        this.state = kt
      }
    }
    class Lt {
      constructor(tt, rt, Bt) {
        this.stack = tt, this.pos = rt, this.index = Bt, this.buffer = tt.buffer, 0 == this.index && this.maybeNext()
      }
      static create(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.bufferBase + tt.buffer.length;
        return new Lt(tt, rt, rt - tt.bufferBase)
      }
      maybeNext() {
        let tt = this.stack.parent;
        null != tt && (this.index = this.stack.bufferBase - tt.bufferBase, this.stack = tt, this.buffer = tt.buffer)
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
        return new Lt(this.stack, this.pos, this.index)
      }
    }

    function Yt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof tt) return tt;
      let Bt = null;
      for (let kt = 0, St = 0; kt < tt.length;) {
        let Nt = 0;
        for (;;) {
          let rt = tt.charCodeAt(kt++),
            Bt = !1;
          if (126 == rt) {
            Nt = 65535;
            break
          }
          rt >= 92 && rt--, rt >= 34 && rt--;
          let St = rt - 32;
          if (St >= 46 && (St -= 46, Bt = !0), Nt += St, Bt) break;
          Nt *= 46
        }
        Bt ? Bt[St++] = Nt : Bt = new rt(Nt)
      }
      return Bt
    }
    class Dt {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const dt = new Dt;
    class xt {
      constructor(tt, rt) {
        this.input = tt, this.Kn = rt, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = dt, this.rangeIndex = 0, this.pos = this.chunkPos = rt[0].from, this.range = rt[0], this.end = rt[rt.length - 1].to, this.readNext()
      }
      resolveOffset(tt, rt) {
        let Bt = this.range,
          kt = this.rangeIndex,
          St = this.pos + tt;
        for (; St < Bt.from;) {
          if (!kt) return null;
          let tt = this.Kn[--kt];
          St -= Bt.from - tt.to, Bt = tt
        }
        for (; rt < 0 ? St > Bt.to : St >= Bt.to;) {
          if (kt == this.Kn.length - 1) return null;
          let tt = this.Kn[++kt];
          St += tt.from - Bt.to, Bt = tt
        }
        return St
      }
      clipPos(tt) {
        if (tt >= this.range.from && tt < this.range.to) return tt;
        for (let rt of this.Kn)
          if (rt.to > tt) return Math.max(tt, rt.from);
        return this.end
      }
      peek(tt) {
        let rt, Bt, kt = this.chunkOff + tt;
        if (kt >= 0 && kt < this.chunk.length) rt = this.pos + tt, Bt = this.chunk.charCodeAt(kt);
        else {
          let kt = this.resolveOffset(tt, 1);
          if (null == kt) return -1;
          if (rt = kt, rt >= this.chunk2Pos && rt < this.chunk2Pos + this.chunk2.length) Bt = this.chunk2.charCodeAt(rt - this.chunk2Pos);
          else {
            let tt = this.rangeIndex,
              kt = this.range;
            for (; kt.to <= rt;) kt = this.Kn[++tt];
            this.chunk2 = this.input.chunk(this.chunk2Pos = rt), rt + this.chunk2.length > kt.to && (this.chunk2 = this.chunk2.slice(0, kt.to - rt)), Bt = this.chunk2.charCodeAt(0)
          }
        }
        return rt >= this.token.lookAhead && (this.token.lookAhead = rt + 1), Bt
      }
      acceptToken(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bt = rt ? this.resolveOffset(rt, -1) : this.pos;
        if (null == Bt || Bt < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = tt, this.token.end = Bt
      }
      acceptTokenTo(tt, rt) {
        this.token.value = tt, this.token.end = rt
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: tt,
            chunkPos: rt
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = tt, this.chunk2Pos = rt, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let tt = this.input.chunk(this.pos),
            rt = this.pos + tt.length;
          this.chunk = rt > this.range.to ? tt.slice(0, this.range.to - this.pos) : tt, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += tt; this.pos + tt >= this.range.to;) {
          if (this.rangeIndex == this.Kn.length - 1) return this.setDone();
          tt -= this.range.to - this.pos, this.range = this.Kn[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += tt, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Kn[this.rangeIndex = this.Kn.length - 1], this.chunk = "", this.next = -1
      }
      reset(tt, rt) {
        if (rt ? (this.token = rt, rt.start = tt, rt.lookAhead = tt + 1, rt.value = rt.extended = -1) : this.token = dt, this.pos != tt) {
          if (this.pos = tt, tt == this.end) return this.setDone(), this;
          for (; tt < this.range.from;) this.range = this.Kn[--this.rangeIndex];
          for (; tt >= this.range.to;) this.range = this.Kn[++this.rangeIndex];
          tt >= this.chunkPos && tt < this.chunkPos + this.chunk.length ? this.chunkOff = tt - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(tt, rt) {
        if (tt >= this.chunkPos && rt <= this.chunkPos + this.chunk.length) return this.chunk.slice(tt - this.chunkPos, rt - this.chunkPos);
        if (tt >= this.chunk2Pos && rt <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(tt - this.chunk2Pos, rt - this.chunk2Pos);
        if (tt >= this.range.from && rt <= this.range.to) return this.input.read(tt, rt);
        let Bt = "";
        for (let kt of this.Kn) {
          if (kt.from >= rt) break;
          kt.to > tt && (Bt += this.input.read(Math.max(kt.from, tt), Math.min(kt.to, rt)))
        }
        return Bt
      }
    }
    class nt {
      constructor(tt, rt) {
        this.data = tt, this.id = rt
      }
      token(tt, rt) {
        let {
          parser: Bt
        } = rt.p;
        it(this.data, tt, rt, this.id, Bt.data, Bt.tokenPrecTable)
      }
    }
    nt.prototype.contextual = nt.prototype.fallback = nt.prototype.extend = !1;
    class Ut {
      constructor(tt, rt, Bt) {
        this.precTable = rt, this.elseToken = Bt, this.data = "string" == typeof tt ? Yt(tt) : tt
      }
      token(tt, rt) {
        let Bt = tt.pos,
          kt = 0;
        for (;;) {
          let Bt = tt.next < 0,
            St = tt.resolveOffset(1, 1);
          if (it(this.data, tt, rt, 0, this.data, this.precTable), tt.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Bt || kt++, null == St) break;
          tt.reset(St, tt.token)
        }
        kt && (tt.reset(Bt, tt.token), tt.acceptToken(this.elseToken, kt))
      }
    }
    Ut.prototype.contextual = nt.prototype.fallback = nt.prototype.extend = !1;
    class Mt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = tt, this.contextual = !!rt.contextual, this.fallback = !!rt.fallback, this.extend = !!rt.extend
      }
    }

    function it(tt, rt, Bt, kt, St, Nt) {
      let gt = 0,
        Lt = 1 << kt,
        {
          dialect: Yt
        } = Bt.p.parser;
      tt: for (; 0 != (Lt & tt[gt]);) {
        let Bt = tt[gt + 1];
        for (let xt = gt + 3; xt < Bt; xt += 2)
          if ((tt[xt + 1] & Lt) > 0) {
            let Bt = tt[xt];
            if (Yt.allows(Bt) && (-1 == rt.token.value || rt.token.value == Bt || ft(Bt, rt.token.value, St, Nt))) {
              rt.acceptToken(Bt);
              break
            }
          } let kt = rt.next,
          Dt = 0,
          dt = tt[gt + 2];
        if (!(rt.next < 0 && dt > Dt && 65535 == tt[Bt + 3 * dt - 3])) {
          for (; Dt < dt;) {
            let St = Dt + dt >> 1,
              Nt = Bt + St + (St << 1),
              Lt = tt[Nt],
              Yt = tt[Nt + 1] || 65536;
            if (kt < Lt) dt = St;
            else {
              if (!(kt >= Yt)) {
                gt = tt[Nt + 2], rt.advance();
                continue tt
              }
              Dt = St + 1
            }
          }
          break
        }
        gt = tt[Bt + 3 * dt - 1]
      }
    }

    function Wt(tt, rt, Bt) {
      for (let kt, St = rt; 65535 != (kt = tt[St]); St++)
        if (kt == Bt) return St - rt;
      return -1
    }

    function ft(tt, rt, Bt, kt) {
      let St = Wt(Bt, kt, rt);
      return St < 0 || Wt(Bt, kt, tt) < St
    }
    const Kt = "undefined" != typeof process && {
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
    let Zt = null;

    function Xt(tt, rt, Bt) {
      let St = tt.cursor(kt.h.IncludeAnonymous);
      for (St.moveTo(rt);;)
        if (!(Bt < 0 ? St.childBefore(rt) : St.childAfter(rt)))
          for (;;) {
            if ((Bt < 0 ? St.to < rt : St.from > rt) && !St.type.isError) return Bt < 0 ? Math.max(0, Math.min(St.to - 1, rt - 25)) : Math.min(tt.length, Math.max(St.from + 1, rt + 25));
            if (Bt < 0 ? St.prevSibling() : St.nextSibling()) break;
            if (!St.parent()) return Bt < 0 ? 0 : tt.length
          }
    }
    class Qt {
      constructor(tt, rt) {
        this.fragments = tt, this.nodeSet = rt, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let tt = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (tt) {
          for (this.safeFrom = tt.openStart ? Xt(tt.tree, tt.from + tt.offset, 1) - tt.offset : tt.from, this.safeTo = tt.openEnd ? Xt(tt.tree, tt.to + tt.offset, -1) - tt.offset : tt.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(tt.tree), this.start.push(-tt.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(tt) {
        if (tt < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= tt;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let rt = this.trees.length - 1;
          if (rt < 0) return this.nextFragment(), null;
          let Bt = this.trees[rt],
            St = this.index[rt];
          if (St == Bt.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let Nt = Bt.children[St],
            gt = this.start[rt] + Bt.positions[St];
          if (gt > tt) return this.nextStart = gt, null;
          if (Nt instanceof kt.B) {
            if (gt == tt) {
              if (gt < this.safeFrom) return null;
              let tt = gt + Nt.length;
              if (tt <= this.safeTo) {
                let rt = Nt.prop(kt.l.lookAhead);
                if (!rt || tt + rt < this.fragment.to) return Nt
              }
            }
            this.index[rt]++, gt + Nt.length >= Math.max(this.safeFrom, tt) && (this.trees.push(Nt), this.start.push(gt), this.index.push(0))
          } else this.index[rt]++, this.nextStart = gt + Nt.length
        }
      }
    }
    class wt {
      constructor(tt, rt) {
        this.stream = rt, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = tt.tokenizers.map((tt => new Dt))
      }
      getActions(tt) {
        let rt = 0,
          Bt = null,
          {
            parser: kt
          } = tt.p,
          {
            tokenizers: St
          } = kt,
          Nt = kt.stateSlot(tt.state, 3),
          gt = tt.curContext ? tt.curContext.hash : 0,
          Lt = 0;
        for (let Yt = 0; Yt < St.length; Yt++) {
          if (0 == (1 << Yt & Nt)) continue;
          let kt = St[Yt],
            Dt = this.tokens[Yt];
          if ((!Bt || kt.fallback) && ((kt.contextual || Dt.start != tt.pos || Dt.mask != Nt || Dt.context != gt) && (this.updateCachedToken(Dt, kt, tt), Dt.mask = Nt, Dt.context = gt), Dt.lookAhead > Dt.end + 25 && (Lt = Math.max(Dt.lookAhead, Lt)), 0 != Dt.value)) {
            let St = rt;
            if (Dt.extended > -1 && (rt = this.addActions(tt, Dt.extended, Dt.end, rt)), rt = this.addActions(tt, Dt.value, Dt.end, rt), !kt.extend && (Bt = Dt, rt > St)) break
          }
        }
        for (; this.actions.length > rt;) this.actions.pop();
        return Lt && tt.setLookAhead(Lt), Bt || tt.pos != this.stream.end || (Bt = new Dt, Bt.value = tt.p.parser.eofTerm, Bt.start = Bt.end = tt.pos, rt = this.addActions(tt, Bt.value, Bt.end, rt)), this.mainToken = Bt, this.actions
      }
      getMainToken(tt) {
        if (this.mainToken) return this.mainToken;
        let rt = new Dt,
          {
            pos: Bt,
            p: kt
          } = tt;
        return rt.start = Bt, rt.end = Math.min(Bt + 1, kt.stream.end), rt.value = Bt == kt.stream.end ? kt.parser.eofTerm : 0, rt
      }
      updateCachedToken(tt, rt, Bt) {
        let kt = this.stream.clipPos(Bt.pos);
        if (rt.token(this.stream.reset(kt, tt), Bt), tt.value > -1) {
          let {
            parser: rt
          } = Bt.p;
          for (let kt = 0; kt < rt.specialized.length; kt++)
            if (rt.specialized[kt] == tt.value) {
              let St = rt.specializers[kt](this.stream.read(tt.start, tt.end), Bt);
              if (St >= 0 && Bt.p.parser.dialect.allows(St >> 1)) {
                0 == (1 & St) ? tt.value = St >> 1 : tt.extended = St >> 1;
                break
              }
            }
        } else tt.value = 0, tt.end = this.stream.clipPos(kt + 1)
      }
      putAction(tt, rt, Bt, kt) {
        for (let St = 0; St < kt; St += 3)
          if (this.actions[St] == tt) return kt;
        return this.actions[kt++] = tt, this.actions[kt++] = rt, this.actions[kt++] = Bt, kt
      }
      addActions(tt, rt, Bt, kt) {
        let {
          state: St
        } = tt, {
          parser: Nt
        } = tt.p, {
          data: gt
        } = Nt;
        for (let Lt = 0; Lt < 2; Lt++)
          for (let tt = Nt.stateSlot(St, Lt ? 2 : 1);; tt += 3) {
            if (65535 == gt[tt]) {
              if (1 != gt[tt + 1]) {
                0 == kt && 2 == gt[tt + 1] && (kt = this.putAction(bt(gt, tt + 2), rt, Bt, kt));
                break
              }
              tt = bt(gt, tt + 2)
            }
            gt[tt] == rt && (kt = this.putAction(bt(gt, tt + 1), rt, Bt, kt))
          }
        return kt
      }
    }
    class ht {
      constructor(tt, rt, Bt, kt) {
        this.parser = tt, this.input = rt, this.Kn = kt, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new xt(rt, kt), this.tokens = new wt(tt, this.stream), this.topTerm = tt.top[1];
        let {
          from: Nt
        } = kt[0];
        this.stacks = [St.start(this, tt.top[0], Nt)], this.fragments = Bt.length && this.stream.end - Nt > 4 * tt.bufferLength ? new Qt(Bt, tt.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let tt, rt, Bt = this.stacks,
          kt = this.minStackPos,
          St = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Bt.length) {
          let [tt] = Bt;
          for (; tt.forceReduce() && tt.stack.length && tt.stack[tt.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let Nt = 0; Nt < Bt.length; Nt++) {
          let gt = Bt[Nt];
          for (;;) {
            if (this.tokens.mainToken = null, gt.pos > kt) St.push(gt);
            else {
              if (this.advanceStack(gt, St, Bt)) continue;
              {
                tt || (tt = [], rt = []), tt.push(gt);
                let Bt = this.tokens.getMainToken(gt);
                rt.push(Bt.value, Bt.end)
              }
            }
            break
          }
        }
        if (!St.length) {
          let rt = tt && function(tt) {
            let rt = null;
            for (let Bt of tt) {
              let tt = Bt.p.stoppedAt;
              (Bt.pos == Bt.p.stream.end || null != tt && Bt.pos > tt) && Bt.p.parser.stateFlag(Bt.state, 2) && (!rt || rt.score < Bt.score) && (rt = Bt)
            }
            return rt
          }(tt);
          if (rt) return Kt && console.log("Finish with " + this.stackID(rt)), this.stackToTree(rt);
          if (this.parser.strict) throw Kt && tt && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + kt);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && tt) {
          let Bt = null != this.stoppedAt && tt[0].pos > this.stoppedAt ? tt[0] : this.runRecovery(tt, rt, St);
          if (Bt) return Kt && console.log("Force-finish " + this.stackID(Bt)), this.stackToTree(Bt.forceAll())
        }
        if (this.recovering) {
          let tt = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (St.length > tt)
            for (St.sort(((tt, rt) => rt.score - tt.score)); St.length > tt;) St.pop();
          St.some((tt => tt.reducePos > kt)) && this.recovering--
        } else if (St.length > 1) {
          tt: for (let tt = 0; tt < St.length - 1; tt++) {
            let rt = St[tt];
            for (let Bt = tt + 1; Bt < St.length; Bt++) {
              let kt = St[Bt];
              if (rt.sameState(kt) || rt.buffer.length > 500 && kt.buffer.length > 500) {
                if (!((rt.score - kt.score || rt.buffer.length - kt.buffer.length) > 0)) {
                  St.splice(tt--, 1);
                  continue tt
                }
                St.splice(Bt--, 1)
              }
            }
          }
          St.length > 12 && (St.sort(((tt, rt) => rt.score - tt.score)), St.splice(12, St.length - 12))
        }
        this.minStackPos = St[0].pos;
        for (let Nt = 1; Nt < St.length; Nt++) St[Nt].pos < this.minStackPos && (this.minStackPos = St[Nt].pos);
        return null
      }
      stopAt(tt) {
        if (null != this.stoppedAt && this.stoppedAt < tt) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = tt
      }
      advanceStack(tt, rt, Bt) {
        let St = tt.pos,
          {
            parser: Nt
          } = this,
          gt = Kt ? this.stackID(tt) + " -> " : "";
        if (null != this.stoppedAt && St > this.stoppedAt) return tt.forceReduce() ? tt : null;
        if (this.fragments) {
          let rt = tt.curContext && tt.curContext.tracker.strict,
            Bt = rt ? tt.curContext.hash : 0;
          for (let Lt = this.fragments.nodeAt(St); Lt;) {
            let St = this.parser.nodeSet.types[Lt.type.id] == Lt.type ? Nt.getGoto(tt.state, Lt.type.id) : -1;
            if (St > -1 && Lt.length && (!rt || (Lt.prop(kt.l.contextHash) || 0) == Bt)) return tt.useNode(Lt, St), Kt && console.log(gt + this.stackID(tt) + ` (via reuse of ${Nt.getName(Lt.type.id)})`), !0;
            if (!(Lt instanceof kt.B) || 0 == Lt.children.length || Lt.positions[0] > 0) break;
            let Yt = Lt.children[0];
            if (!(Yt instanceof kt.B && 0 == Lt.positions[0])) break;
            Lt = Yt
          }
        }
        let Lt = Nt.stateSlot(tt.state, 4);
        if (Lt > 0) return tt.reduce(Lt), Kt && console.log(gt + this.stackID(tt) + ` (via always-reduce ${Nt.getName(65535&Lt)})`), !0;
        if (tt.stack.length >= 8400)
          for (; tt.stack.length > 6e3 && tt.forceReduce(););
        let Yt = this.tokens.getActions(tt);
        for (let kt = 0; kt < Yt.length;) {
          let Lt = Yt[kt++],
            Dt = Yt[kt++],
            dt = Yt[kt++],
            xt = kt == Yt.length || !Bt,
            nt = xt ? tt : tt.split(),
            Ut = this.tokens.mainToken;
          if (nt.apply(Lt, Dt, Ut ? Ut.start : nt.pos, dt), Kt && console.log(gt + this.stackID(nt) + ` (via ${0==(65536&Lt)?"shift":`reduce of ${Nt.getName(65535&Lt)}`} for ${Nt.getName(Dt)} @ ${St}${nt==tt?"":", split"})`), xt) return !0;
          nt.pos > St ? rt.push(nt) : Bt.push(nt)
        }
        return !1
      }
      advanceFully(tt, rt) {
        let Bt = tt.pos;
        for (;;) {
          if (!this.advanceStack(tt, null, null)) return !1;
          if (tt.pos > Bt) return Ot(tt, rt), !0
        }
      }
      runRecovery(tt, rt, Bt) {
        let kt = null,
          St = !1;
        for (let Nt = 0; Nt < tt.length; Nt++) {
          let gt = tt[Nt],
            Lt = rt[Nt << 1],
            Yt = rt[1 + (Nt << 1)],
            Dt = Kt ? this.stackID(gt) + " -> " : "";
          if (gt.deadEnd) {
            if (St) continue;
            if (St = !0, gt.restart(), Kt && console.log(Dt + this.stackID(gt) + " (restarted)"), this.advanceFully(gt, Bt)) continue
          }
          let dt = gt.split(),
            xt = Dt;
          for (let tt = 0; tt < 10 && dt.forceReduce(); tt++) {
            if (Kt && console.log(xt + this.stackID(dt) + " (via force-reduce)"), this.advanceFully(dt, Bt)) break;
            Kt && (xt = this.stackID(dt) + " -> ")
          }
          for (let tt of gt.recoverByInsert(Lt)) Kt && console.log(Dt + this.stackID(tt) + " (via recover-insert)"), this.advanceFully(tt, Bt);
          this.stream.end > gt.pos ? (Yt == gt.pos && (Yt++, Lt = 0), gt.recoverByDelete(Lt, Yt), Kt && console.log(Dt + this.stackID(gt) + ` (via recover-delete ${this.parser.getName(Lt)})`), Ot(gt, Bt)) : (!kt || kt.score < dt.score) && (kt = dt)
        }
        return kt
      }
      stackToTree(tt) {
        return tt.close(), kt.B.build({
          buffer: Lt.create(tt),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Kn[0].from,
          length: tt.pos - this.Kn[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(tt) {
        let rt = (Zt || (Zt = new WeakMap)).get(tt);
        return rt || Zt.set(tt, rt = String.fromCodePoint(this.nextStackID++)), rt + tt
      }
    }

    function Ot(tt, rt) {
      for (let Bt = 0; Bt < rt.length; Bt++) {
        let kt = rt[Bt];
        if (kt.pos == tt.pos && kt.sameState(tt)) return void(rt[Bt].score < tt.score && (rt[Bt] = tt))
      }
      rt.push(tt)
    }
    class jt {
      constructor(tt, rt, Bt) {
        this.source = tt, this.flags = rt, this.disabled = Bt
      }
      allows(tt) {
        return !this.disabled || 0 == this.disabled[tt]
      }
    }
    const Pt = tt => tt;
    class ct extends kt.t {
      constructor(tt) {
        if (super(), this.wrappers = [], 14 != tt.version) throw new RangeError(`Parser version (${tt.version}) doesn't match runtime version (14)`);
        let rt = tt.nodeNames.split(" ");
        this.minRepeatTerm = rt.length;
        for (let kt = 0; kt < tt.repeatNodeCount; kt++) rt.push("");
        let Bt = Object.keys(tt.topRules).map((rt => tt.topRules[rt][1])),
          St = [];
        for (let kt = 0; kt < rt.length; kt++) St.push([]);

        function Nt(tt, rt, Bt) {
          St[tt].push([rt, rt.deserialize(String(Bt))])
        }
        if (tt.nodeProps)
          for (let Lt of tt.nodeProps) {
            let tt = Lt[0];
            "string" == typeof tt && (tt = kt.l[tt]);
            for (let rt = 1; rt < Lt.length;) {
              let Bt = Lt[rt++];
              if (Bt >= 0) Nt(Bt, tt, Lt[rt++]);
              else {
                let kt = Lt[rt + -Bt];
                for (let St = -Bt; St > 0; St--) Nt(Lt[rt++], tt, kt);
                rt++
              }
            }
          }
        this.nodeSet = new kt.o(rt.map(((rt, Nt) => kt.r.define({
          name: Nt >= this.minRepeatTerm ? void 0 : rt,
          id: Nt,
          props: St[Nt],
          top: Bt.indexOf(Nt) > -1,
          error: 0 == Nt,
          skipped: tt.skippedNodes && tt.skippedNodes.indexOf(Nt) > -1
        })))), tt.propSources && (this.nodeSet = this.nodeSet.extend(...tt.propSources)), this.strict = !1, this.bufferLength = kt.d;
        let gt = Yt(tt.tokenData);
        this.context = tt.context, this.specializerSpecs = tt.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let kt = 0; kt < this.specializerSpecs.length; kt++) this.specialized[kt] = this.specializerSpecs[kt].term;
        this.specializers = this.specializerSpecs.map(mt), this.states = Yt(tt.states, Uint32Array), this.data = Yt(tt.stateData), this.goto = Yt(tt.goto), this.maxTerm = tt.maxTerm, this.tokenizers = tt.tokenizers.map((tt => "number" == typeof tt ? new nt(gt, tt) : tt)), this.topRules = tt.topRules, this.dialects = tt.dialects || {}, this.dynamicPrecedences = tt.dynamicPrecedences || null, this.tokenPrecTable = tt.tokenPrec, this.termNames = tt.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(tt, rt, Bt) {
        let kt = new ht(this, tt, rt, Bt);
        for (let St of this.wrappers) kt = St(kt, tt, rt, Bt);
        return kt
      }
      getGoto(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kt = this.goto;
        if (rt >= kt[0]) return -1;
        for (let St = kt[rt + 1];;) {
          let rt = kt[St++],
            Nt = 1 & rt,
            gt = kt[St++];
          if (Nt && Bt) return gt;
          for (let Bt = St + (rt >> 1); St < Bt; St++)
            if (kt[St] == tt) return gt;
          if (Nt) return -1
        }
      }
      hasAction(tt, rt) {
        let Bt = this.data;
        for (let kt = 0; kt < 2; kt++)
          for (let St, Nt = this.stateSlot(tt, kt ? 2 : 1);; Nt += 3) {
            if (65535 == (St = Bt[Nt])) {
              if (1 != Bt[Nt + 1]) {
                if (2 == Bt[Nt + 1]) return bt(Bt, Nt + 2);
                break
              }
              St = Bt[Nt = bt(Bt, Nt + 2)]
            }
            if (St == rt || 0 == St) return bt(Bt, Nt + 1)
          }
        return 0
      }
      stateSlot(tt, rt) {
        return this.states[6 * tt + rt]
      }
      stateFlag(tt, rt) {
        return (this.stateSlot(tt, 0) & rt) > 0
      }
      validAction(tt, rt) {
        return !!this.allActions(tt, (tt => tt == rt || null))
      }
      allActions(tt, rt) {
        let Bt = this.stateSlot(tt, 4),
          kt = Bt ? rt(Bt) : void 0;
        for (let St = this.stateSlot(tt, 1); null == kt; St += 3) {
          if (65535 == this.data[St]) {
            if (1 != this.data[St + 1]) break;
            St = bt(this.data, St + 2)
          }
          kt = rt(bt(this.data, St + 1))
        }
        return kt
      }
      nextStates(tt) {
        let rt = [];
        for (let Bt = this.stateSlot(tt, 1);; Bt += 3) {
          if (65535 == this.data[Bt]) {
            if (1 != this.data[Bt + 1]) break;
            Bt = bt(this.data, Bt + 2)
          }
          if (0 == (1 & this.data[Bt + 2])) {
            let tt = this.data[Bt + 1];
            rt.some(((rt, Bt) => 1 & Bt && rt == tt)) || rt.push(this.data[Bt], tt)
          }
        }
        return rt
      }
      configure(tt) {
        let rt = Object.assign(Object.create(ct.prototype), this);
        if (tt.props && (rt.nodeSet = this.nodeSet.extend(...tt.props)), tt.top) {
          let Bt = this.topRules[tt.top];
          if (!Bt) throw new RangeError(`Invalid top rule name ${tt.top}`);
          rt.top = Bt
        }
        return tt.tokenizers && (rt.tokenizers = this.tokenizers.map((rt => {
          let Bt = tt.tokenizers.find((tt => tt.from == rt));
          return Bt ? Bt.to : rt
        }))), tt.specializers && (rt.specializers = this.specializers.slice(), rt.specializerSpecs = this.specializerSpecs.map(((Bt, kt) => {
          let St = tt.specializers.find((tt => tt.from == Bt.external));
          if (!St) return Bt;
          let Nt = Object.assign(Object.assign({}, Bt), {
            external: St.to
          });
          return rt.specializers[kt] = mt(Nt), Nt
        }))), tt.contextTracker && (rt.context = tt.contextTracker), tt.dialect && (rt.dialect = this.parseDialect(tt.dialect)), null != tt.strict && (rt.strict = tt.strict), tt.wrap && (rt.wrappers = rt.wrappers.concat(tt.wrap)), null != tt.bufferLength && (rt.bufferLength = tt.bufferLength), rt
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(tt) {
        return this.termNames ? this.termNames[tt] : String(tt <= this.maxNode && this.nodeSet.types[tt].name || tt)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(tt) {
        let rt = this.dynamicPrecedences;
        return null == rt ? 0 : rt[tt] || 0
      }
      parseDialect(tt) {
        let rt = Object.keys(this.dialects),
          Bt = rt.map((() => !1));
        if (tt)
          for (let St of tt.split(" ")) {
            let tt = rt.indexOf(St);
            tt >= 0 && (Bt[tt] = !0)
          }
        let kt = null;
        for (let St = 0; St < rt.length; St++)
          if (!Bt[St])
            for (let tt, Bt = this.dialects[rt[St]]; 65535 != (tt = this.data[Bt++]);)(kt || (kt = new Uint8Array(this.maxTerm + 1)))[tt] = 1;
        return new jt(tt, Bt, kt)
      }
      static deserialize(tt) {
        return new ct(tt)
      }
    }

    function bt(tt, rt) {
      return tt[rt] | tt[rt + 1] << 16
    }

    function mt(tt) {
      if (tt.external) {
        let rt = tt.extend ? 1 : 0;
        return (Bt, kt) => tt.external(Bt, kt) << 1 | rt
      }
      return tt.get
    }
    var yt = Bt(54628);
    const Ft = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      pt = new class {
        constructor(tt) {
          this.start = tt.start, this.shift = tt.shift || Pt, this.reduce = tt.reduce || Pt, this.reuse = tt.reuse || Pt, this.hash = tt.hash || (() => 0), this.strict = !1 !== tt.strict
        }
      }({
        start: !1,
        shift: (tt, rt) => 5 == rt || 6 == rt || 320 == rt ? tt : 321 == rt,
        strict: !1
      }),
      st = new Mt(((tt, rt) => {
        let {
          next: Bt
        } = tt;
        (125 == Bt || -1 == Bt || rt.context) && tt.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Ct = new Mt(((tt, rt) => {
        let Bt, {
          next: kt
        } = tt;
        Ft.indexOf(kt) > -1 || (47 != kt || 47 != (Bt = tt.peek(1)) && 42 != Bt) && (125 == kt || 59 == kt || -1 == kt || rt.context || tt.acceptToken(316))
      }), {
        contextual: !0
      }),
      Vt = new Mt(((tt, rt) => {
        91 != tt.next || rt.context || tt.acceptToken(317)
      }), {
        contextual: !0
      }),
      Tt = new Mt(((tt, rt) => {
        let {
          next: Bt
        } = tt;
        if (43 == Bt || 45 == Bt) {
          if (tt.advance(), Bt == tt.next) {
            tt.advance();
            let Bt = !rt.context && rt.canShift(1);
            tt.acceptToken(Bt ? 1 : 2)
          }
        } else 63 == Bt && 46 == tt.peek(1) && (tt.advance(), tt.advance(), (tt.next < 48 || tt.next > 57) && tt.acceptToken(3))
      }), {
        contextual: !0
      });

    function ut(tt, rt) {
      return tt >= 65 && tt <= 90 || tt >= 97 && tt <= 122 || 95 == tt || tt >= 192 || !rt && tt >= 48 && tt <= 57
    }
    const Jt = new Mt(((tt, rt) => {
        if (60 != tt.next || !rt.dialectEnabled(0)) return;
        if (tt.advance(), 47 == tt.next) return;
        let Bt = 0;
        for (; Ft.indexOf(tt.next) > -1;) tt.advance(), Bt++;
        if (ut(tt.next, !0)) {
          for (tt.advance(), Bt++; ut(tt.next, !1);) tt.advance(), Bt++;
          for (; Ft.indexOf(tt.next) > -1;) tt.advance(), Bt++;
          if (44 == tt.next) return;
          for (let rt = 0;; rt++) {
            if (7 == rt) {
              if (!ut(tt.next, !0)) return;
              break
            }
            if (tt.next != "extends".charCodeAt(rt)) break;
            tt.advance(), Bt++
          }
        }
        tt.acceptToken(4, -Bt)
      })),
      At = (0, yt.f)({
        "get set async static": yt.k.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": yt.k.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": yt.k.operatorKeyword,
        "let var const using function class extends": yt.k.definitionKeyword,
        "import export from": yt.k.moduleKeyword,
        "with debugger new": yt.k.keyword,
        TemplateString: yt.k.special(yt.k.string),
        super: yt.k.atom,
        BooleanLiteral: yt.k.bool,
        this: yt.k.self,
        null: yt.k.null,
        Star: yt.k.modifier,
        VariableName: yt.k.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": yt.k.function(yt.k.variableName),
        VariableDefinition: yt.k.definition(yt.k.variableName),
        Label: yt.k.labelName,
        PropertyName: yt.k.propertyName,
        PrivatePropertyName: yt.k.special(yt.k.propertyName),
        "CallExpression/MemberExpression/PropertyName": yt.k.function(yt.k.propertyName),
        "FunctionDeclaration/VariableDefinition": yt.k.function(yt.k.definition(yt.k.variableName)),
        "ClassDeclaration/VariableDefinition": yt.k.definition(yt.k.className),
        "NewExpression/VariableName": yt.k.className,
        PropertyDefinition: yt.k.definition(yt.k.propertyName),
        PrivatePropertyDefinition: yt.k.definition(yt.k.special(yt.k.propertyName)),
        UpdateOp: yt.k.updateOperator,
        "LineComment Hashbang": yt.k.lineComment,
        BlockComment: yt.k.blockComment,
        Number: yt.k.number,
        String: yt.k.string,
        Escape: yt.k.escape,
        ArithOp: yt.k.arithmeticOperator,
        LogicOp: yt.k.logicOperator,
        BitOp: yt.k.bitwiseOperator,
        CompareOp: yt.k.compareOperator,
        RegExp: yt.k.regexp,
        Equals: yt.k.definitionOperator,
        Arrow: yt.k.function(yt.k.punctuation),
        ": Spread": yt.k.punctuation,
        "( )": yt.k.paren,
        "[ ]": yt.k.squareBracket,
        "{ }": yt.k.brace,
        "InterpolationStart InterpolationEnd": yt.k.special(yt.k.brace),
        ".": yt.k.derefOperator,
        ", ;": yt.k.separator,
        "@": yt.k.meta,
        TypeName: yt.k.typeName,
        TypeDefinition: yt.k.definition(yt.k.typeName),
        "type enum interface implements namespace module declare": yt.k.definitionKeyword,
        "abstract global Privacy readonly override": yt.k.modifier,
        "is keyof unique infer asserts": yt.k.operatorKeyword,
        JSXAttributeValue: yt.k.attributeValue,
        JSXText: yt.k.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": yt.k.angleBracket,
        "JSXIdentifier JSXNameSpacedName": yt.k.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": yt.k.attributeName,
        "JSXBuiltin/JSXIdentifier": yt.k.standard(yt.k.tagName)
      }),
      qt = {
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
      zt = {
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
      lt = {
        __proto__: null,
        "<": 193
      },
      ot = ct.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: pt,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [At],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Ct, Vt, Tt, Jt, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, st, new Ut("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Ut("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: tt => qt[tt] || -1
        }, {
          term: 343,
          get: tt => zt[tt] || -1
        }, {
          term: 95,
          get: tt => lt[tt] || -1
        }],
        tokenPrec: 15201
      });
    var et = Bt(54624),
      Ht = Bt(54598),
      vt = Bt(54607),
      It = Bt(54589);
    const Gt = [(0, It.r)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, It.r)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, It.r)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, It.r)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, It.r)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, It.r)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, It.r)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, It.r)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, It.r)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, It.r)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, It.r)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Rt = Gt.concat([(0, It.r)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, It.r)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, It.r)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      Et = new kt.s,
      tr = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function rr(tt) {
      return (rt, Bt) => {
        let kt = rt.node.getChild("VariableDefinition");
        return kt && Bt(kt, tt), !0
      }
    }
    const Br = ["FunctionDeclaration"],
      kr = {
        FunctionDeclaration: rr("function"),
        ClassDeclaration: rr("class"),
        ClassExpression: () => !0,
        EnumDeclaration: rr("constant"),
        TypeAliasDeclaration: rr("type"),
        NamespaceDeclaration: rr("namespace"),
        VariableDefinition(tt, rt) {
          tt.matchContext(Br) || rt(tt, "variable")
        },
        TypeDefinition(tt, rt) {
          rt(tt, "type")
        },
        __proto__: null
      };

    function Sr(tt, rt) {
      let Bt = Et.get(rt);
      if (Bt) return Bt;
      let St = [],
        Nt = !0;

      function gt(rt, Bt) {
        let kt = tt.sliceString(rt.from, rt.to);
        St.push({
          label: kt,
          type: Bt
        })
      }
      return rt.cursor(kt.h.IncludeAnonymous).iterate((rt => {
        if (Nt) Nt = !1;
        else if (rt.name) {
          let tt = kr[rt.name];
          if (tt && tt(rt, gt) || tr.has(rt.name)) return !1
        } else if (rt.to - rt.from > 8192) {
          for (let Bt of Sr(tt, rt.node)) St.push(Bt);
          return !1
        }
      })), Et.set(rt, St), St
    }
    const Nr = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      gr = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function Lr(tt) {
      let rt = (0, et.pb)(tt.state).resolveInner(tt.pos, -1);
      if (gr.indexOf(rt.name) > -1) return null;
      let Bt = "VariableName" == rt.name || rt.to - rt.from < 20 && Nr.test(tt.state.sliceDoc(rt.from, rt.to));
      if (!Bt && !tt.explicit) return null;
      let kt = [];
      for (let St = rt; St; St = St.parent) tr.has(St.name) && (kt = kt.concat(Sr(tt.state.doc, St)));
      return {
        options: kt,
        from: Bt ? rt.from : tt.pos,
        validFor: Nr
      }
    }
    const Yr = et.g.define({
        name: "javascript",
        parser: ot.configure({
          props: [et.R.add({
            IfStatement: (0, et.n)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, et.n)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: et.z,
            SwitchBody: tt => {
              let rt = tt.textAfter,
                Bt = /^\s*\}/.test(rt),
                kt = /^\s*(case|default)\b/.test(rt);
              return tt.baseIndent + (Bt ? 0 : kt ? 1 : 2) * tt.unit
            },
            Block: (0, et.v)({
              closing: "}"
            }),
            ArrowFunction: tt => tt.baseIndent + tt.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, et.n)({
              except: /^\s*{/
            }),
            JSXElement(tt) {
              let rt = /^\s*<\//.test(tt.textAfter);
              return tt.lineIndent(tt.node.from) + (rt ? 0 : tt.unit)
            },
            JSXEscape(tt) {
              let rt = /\s*\}/.test(tt.textAfter);
              return tt.lineIndent(tt.node.from) + (rt ? 0 : tt.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": tt => tt.column(tt.node.from) + tt.unit
          }), et.I.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": et.B,
            BlockComment: tt => ({
              from: tt.from + 2,
              to: tt.to - 2
            }),
            JSXElement(tt) {
              let rt = tt.firstChild;
              if (!rt || "JSXSelfClosingTag" == rt.name) return null;
              let Bt = tt.lastChild;
              return {
                from: rt.to,
                to: Bt.type.isError ? tt.to : Bt.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(tt) {
              var rt;
              let Bt = null === (rt = tt.firstChild) || void 0 === rt ? void 0 : rt.nextSibling,
                kt = tt.lastChild;
              return !Bt || Bt.type.isError ? null : {
                from: Bt.to,
                to: kt.type.isError ? tt.to : kt.from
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
      Dr = {
        test: tt => /^JSX/.test(tt.name),
        facet: (0, et.s)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      dr = Yr.configure({
        dialect: "ts"
      }, "typescript"),
      xr = Yr.configure({
        dialect: "jsx",
        props: [et.fb.add((tt => tt.isTop ? [Dr] : void 0))]
      }),
      nr = Yr.configure({
        dialect: "jsx ts",
        props: [et.fb.add((tt => tt.isTop ? [Dr] : void 0))]
      }, "typescript");
    let Ur = tt => ({
      label: tt,
      type: "keyword"
    });
    const Mr = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(Ur),
      ir = Mr.concat(["declare", "implements", "private", "protected", "public"].map(Ur));

    function Wr() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        rt = tt.jsx ? tt.typescript ? nr : xr : tt.typescript ? dr : Yr,
        Bt = tt.typescript ? Rt.concat(ir) : Gt.concat(Mr);
      return new et.i(rt, [Yr.data.of({
        autocomplete: (0, It.q)(gr, (0, It.j)(Bt))
      }), Yr.data.of({
        autocomplete: Lr
      }), tt.jsx ? Zr : []])
    }

    function fr(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt.length;
      for (let kt = null === rt || void 0 === rt ? void 0 : rt.firstChild; kt; kt = kt.nextSibling)
        if ("JSXIdentifier" == kt.name || "JSXBuiltin" == kt.name || "JSXNamespacedName" == kt.name || "JSXMemberExpression" == kt.name) return tt.sliceString(kt.from, Math.min(kt.to, Bt));
      return ""
    }
    const Kr = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Zr = vt.h.inputHandler.of(((tt, rt, Bt, kt, St) => {
        if ((Kr ? tt.composing : tt.compositionStarted) || tt.state.readOnly || rt != Bt || ">" != kt && "/" != kt || !Yr.isActiveAt(tt.state, rt, -1)) return !1;
        let Nt = St(),
          {
            state: gt
          } = Nt,
          Lt = gt.changeByRange((tt => {
            var rt;
            let Bt, {
                head: St
              } = tt,
              Nt = (0, et.pb)(gt).resolveInner(St - 1, -1);
            if ("JSXStartTag" == Nt.name && (Nt = Nt.parent), gt.doc.sliceString(St - 1, St) != kt || "JSXAttributeValue" == Nt.name && Nt.to > St);
            else {
              if (">" == kt && "JSXFragmentTag" == Nt.name) return {
                range: tt,
                changes: {
                  from: St,
                  insert: "</>"
                }
              };
              if ("/" == kt && "JSXStartCloseTag" == Nt.name) {
                let tt = Nt.parent,
                  kt = tt.parent;
                if (kt && tt.from == St - 2 && ((Bt = fr(gt.doc, kt.firstChild, St)) || "JSXFragmentTag" == (null === (rt = kt.firstChild) || void 0 === rt ? void 0 : rt.name))) {
                  let tt = `${Bt}>`;
                  return {
                    range: Ht.m.cursor(St + tt.length, -1),
                    changes: {
                      from: St,
                      insert: tt
                    }
                  }
                }
              } else if (">" == kt) {
                let rt = function(tt) {
                  for (;;) {
                    if ("JSXOpenTag" == tt.name || "JSXSelfClosingTag" == tt.name || "JSXFragmentTag" == tt.name) return tt;
                    if ("JSXEscape" == tt.name || !tt.parent) return null;
                    tt = tt.parent
                  }
                }(Nt);
                if (rt && "JSXOpenTag" == rt.name && !/^\/?>|^<\//.test(gt.doc.sliceString(St, St + 2)) && (Bt = fr(gt.doc, rt, St))) return {
                  range: tt,
                  changes: {
                    from: St,
                    insert: `</${Bt}>`
                  }
                }
              }
            }
            return {
              range: tt
            }
          }));
        return !Lt.changes.empty && (tt.dispatch([Nt, gt.update(Lt, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54624: (tt, rt, Bt) => {
    Bt.d(rt, {
      $: () => mt,
      A: () => Zr,
      B: () => Gt,
      E: () => dr,
      I: () => It,
      K: () => ft,
      O: () => yt,
      P: () => pt,
      R: () => Ct,
      U: () => Ht,
      Y: () => Ft,
      d: () => Qr,
      db: () => zr,
      f: () => st,
      fb: () => xt,
      g: () => Mt,
      i: () => ct,
      ib: () => jr,
      j: () => ur,
      mb: () => Wt,
      n: () => ot,
      o: () => br,
      pb: () => it,
      s: () => dt,
      v: () => qt,
      z: () => lt
    });
    var kt, St = Bt(54626),
      Nt = Bt(54598),
      gt = Bt(54607),
      Lt = Bt(54628),
      Yt = Bt(54615);
    const Dt = new St.l;

    function dt(tt) {
      return Nt.r.define({
        combine: tt ? rt => rt.concat(tt) : void 0
      })
    }
    const xt = new St.l;
    class nt {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = tt, this.name = kt, Nt.o.prototype.hasOwnProperty("tree") || Object.defineProperty(Nt.o.prototype, "tree", {
          get() {
            return it(this)
          }
        }), this.parser = rt, this.extension = [Pt.of(this), Nt.o.languageData.of(((tt, rt, Bt) => {
          let kt = Ut(tt, rt, Bt),
            St = kt.type.prop(Dt);
          if (!St) return [];
          let Nt = tt.facet(St),
            gt = kt.type.prop(xt);
          if (gt) {
            let St = kt.resolve(rt - kt.from, Bt);
            for (let rt of gt)
              if (rt.test(St, tt)) {
                let Bt = tt.facet(rt.facet);
                return "replace" == rt.type ? Bt : Bt.concat(Nt)
              }
          }
          return Nt
        }))].concat(Bt)
      }
      isActiveAt(tt, rt) {
        return Ut(tt, rt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Dt) == this.data
      }
      findRegions(tt) {
        let rt = tt.facet(Pt);
        if ((null === rt || void 0 === rt ? void 0 : rt.data) == this.data) return [{
          from: 0,
          to: tt.doc.length
        }];
        if (!rt || !rt.allowsNesting) return [];
        let Bt = [],
          kt = (tt, rt) => {
            if (tt.prop(Dt) == this.data) return void Bt.push({
              from: rt,
              to: rt + tt.length
            });
            let Nt = tt.prop(St.l.mounted);
            if (Nt) {
              if (Nt.tree.prop(Dt) == this.data) {
                if (Nt.overlay)
                  for (let tt of Nt.overlay) Bt.push({
                    from: tt.from + rt,
                    to: tt.to + rt
                  });
                else Bt.push({
                  from: rt,
                  to: rt + tt.length
                });
                return
              }
              if (Nt.overlay) {
                let tt = Bt.length;
                if (kt(Nt.tree, Nt.overlay[0].from + rt), Bt.length > tt) return
              }
            }
            for (let Bt = 0; Bt < tt.children.length; Bt++) {
              let Nt = tt.children[Bt];
              Nt instanceof St.B && kt(Nt, tt.positions[Bt] + rt)
            }
          };
        return kt(it(tt), 0), Bt
      }
      get allowsNesting() {
        return !0
      }
    }

    function Ut(tt, rt, Bt) {
      let kt = tt.facet(Pt),
        Nt = it(tt).topNode;
      if (!kt || kt.allowsNesting)
        for (let gt = Nt; gt; gt = gt.enter(rt, Bt, St.h.ExcludeBuffers | St.h.EnterBracketed)) gt.type.isTop && (Nt = gt);
      return Nt
    }
    nt.setState = Nt.I.define();
    class Mt extends nt {
      constructor(tt, rt, Bt) {
        super(tt, rt, [], Bt), this.parser = rt
      }
      static define(tt) {
        let rt = dt(tt.languageData);
        return new Mt(rt, tt.parser.configure({
          props: [Dt.add((tt => tt.isTop ? rt : void 0))]
        }), tt.name)
      }
      configure(tt, rt) {
        return new Mt(this.data, this.parser.configure(tt), rt || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function it(tt) {
      let rt = tt.field(nt.state, !1);
      return rt ? rt.tree : St.B.empty
    }

    function Wt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.doc.length;
      var Bt;
      return (null === (Bt = tt.field(nt.state, !1)) || void 0 === Bt ? void 0 : Bt.context.isDone(rt)) || !1
    }

    function ft(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.viewport.to,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        kt = function(tt, rt) {
          let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var kt;
          let St = null === (kt = tt.field(nt.state, !1)) || void 0 === kt ? void 0 : kt.context;
          if (!St) return null;
          let Nt = St.viewport;
          St.updateViewport({
            from: 0,
            to: rt
          });
          let gt = St.isDone(rt) || St.work(Bt, rt) ? St.tree : null;
          return St.updateViewport(Nt), gt
        }(tt.state, rt, Bt);
      return kt != it(tt.state) && tt.dispatch({}), !!kt
    }
    class Kt {
      constructor(tt) {
        this.doc = tt, this.cursorPos = 0, this.string = "", this.cursor = tt.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(tt) {
        return this.string = this.cursor.next(tt - this.cursorPos).value, this.cursorPos = tt + this.string.length, this.cursorPos - this.string.length
      }
      chunk(tt) {
        return this.syncTo(tt), this.string
      }
      get lineChunks() {
        return !0
      }
      read(tt, rt) {
        let Bt = this.cursorPos - this.string.length;
        return tt < Bt || rt >= this.cursorPos ? this.doc.sliceString(tt, rt) : this.string.slice(tt - Bt, rt - Bt)
      }
    }
    let Zt = null;
    class Xt {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          kt = arguments.length > 3 ? arguments[3] : void 0,
          St = arguments.length > 4 ? arguments[4] : void 0,
          Nt = arguments.length > 5 ? arguments[5] : void 0,
          gt = arguments.length > 6 ? arguments[6] : void 0,
          Lt = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = tt, this.state = rt, this.fragments = Bt, this.tree = kt, this.treeLen = St, this.viewport = Nt, this.skipped = gt, this.scheduleOn = Lt, this.parse = null, this.tempSkipped = []
      }
      static create(tt, rt, Bt) {
        return new Xt(tt, rt, [], St.B.empty, 0, Bt, [], null)
      }
      startParse() {
        return this.parser.startParse(new Kt(this.state.doc), this.fragments)
      }
      work(tt, rt) {
        return null != rt && rt >= this.state.doc.length && (rt = void 0), this.tree != St.B.empty && this.isDone(null !== rt && void 0 !== rt ? rt : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Bt;
          if ("number" == typeof tt) {
            let rt = Date.now() + tt;
            tt = () => Date.now() > rt
          }
          for (this.parse || (this.parse = this.startParse()), null != rt && (null == this.parse.stoppedAt || this.parse.stoppedAt > rt) && rt < this.state.doc.length && this.parse.stopAt(rt);;) {
            let kt = this.parse.advance();
            if (kt) {
              if (this.fragments = this.withoutTempSkipped(St.x.addTree(kt, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Bt = this.parse.stoppedAt) && void 0 !== Bt ? Bt : this.state.doc.length, this.tree = kt, this.parse = null, !(this.treeLen < (null !== rt && void 0 !== rt ? rt : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (tt()) return !1
          }
        }))
      }
      takeTree() {
        let tt, rt;
        this.parse && (tt = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > tt) && this.parse.stopAt(tt), this.withContext((() => {
          for (; !(rt = this.parse.advance()););
        })), this.treeLen = tt, this.tree = rt, this.fragments = this.withoutTempSkipped(St.x.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(tt) {
        let rt = Zt;
        Zt = this;
        try {
          return tt()
        } finally {
          Zt = rt
        }
      }
      withoutTempSkipped(tt) {
        for (let rt; rt = this.tempSkipped.pop();) tt = Qt(tt, rt.from, rt.to);
        return tt
      }
      changes(tt, rt) {
        let {
          fragments: Bt,
          tree: kt,
          treeLen: Nt,
          viewport: gt,
          skipped: Lt
        } = this;
        if (this.takeTree(), !tt.empty) {
          let rt = [];
          if (tt.iterChangedRanges(((tt, Bt, kt, St) => rt.push({
              fromA: tt,
              toA: Bt,
              fromB: kt,
              toB: St
            }))), Bt = St.x.applyChanges(Bt, rt), kt = St.B.empty, Nt = 0, gt = {
              from: tt.mapPos(gt.from, -1),
              to: tt.mapPos(gt.to, 1)
            }, this.skipped.length) {
            Lt = [];
            for (let rt of this.skipped) {
              let Bt = tt.mapPos(rt.from, 1),
                kt = tt.mapPos(rt.to, -1);
              Bt < kt && Lt.push({
                from: Bt,
                to: kt
              })
            }
          }
        }
        return new Xt(this.parser, rt, Bt, kt, Nt, gt, Lt, this.scheduleOn)
      }
      updateViewport(tt) {
        if (this.viewport.from == tt.from && this.viewport.to == tt.to) return !1;
        this.viewport = tt;
        let rt = this.skipped.length;
        for (let Bt = 0; Bt < this.skipped.length; Bt++) {
          let {
            from: rt,
            to: kt
          } = this.skipped[Bt];
          rt < tt.to && kt > tt.from && (this.fragments = Qt(this.fragments, rt, kt), this.skipped.splice(Bt--, 1))
        }
        return !(this.skipped.length >= rt) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(tt, rt) {
        this.skipped.push({
          from: tt,
          to: rt
        })
      }
      static getSkippingParser(tt) {
        return new class extends St.t {
          createParse(rt, Bt, kt) {
            let Nt = kt[0].from,
              gt = kt[kt.length - 1].to;
            return {
              parsedPos: Nt,
              advance() {
                let rt = Zt;
                if (rt) {
                  for (let tt of kt) rt.tempSkipped.push(tt);
                  tt && (rt.scheduleOn = rt.scheduleOn ? Promise.all([rt.scheduleOn, tt]) : tt)
                }
                return this.parsedPos = gt, new St.B(St.r.none, [], [], gt - Nt)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(tt) {
        tt = Math.min(tt, this.state.doc.length);
        let rt = this.fragments;
        return this.treeLen >= tt && rt.length && 0 == rt[0].from && rt[0].to >= tt
      }
      static get() {
        return Zt
      }
    }

    function Qt(tt, rt, Bt) {
      return St.x.applyChanges(tt, [{
        fromA: rt,
        toA: Bt,
        fromB: rt,
        toB: Bt
      }])
    }
    class wt {
      constructor(tt) {
        this.context = tt, this.tree = tt.tree
      }
      apply(tt) {
        if (!tt.docChanged && this.tree == this.context.tree) return this;
        let rt = this.context.changes(tt.changes, tt.state),
          Bt = this.context.treeLen == tt.startState.doc.length ? void 0 : Math.max(tt.changes.mapPos(this.context.treeLen), rt.viewport.to);
        return rt.work(20, Bt) || rt.takeTree(), new wt(rt)
      }
      static init(tt) {
        let rt = Math.min(3e3, tt.doc.length),
          Bt = Xt.create(tt.facet(Pt).parser, tt, {
            from: 0,
            to: rt
          });
        return Bt.work(20, rt) || Bt.takeTree(), new wt(Bt)
      }
    }
    nt.state = Nt.M.define({
      create: wt.init,
      update(tt, rt) {
        for (let Bt of rt.effects)
          if (Bt.is(nt.setState)) return Bt.value;
        return rt.startState.facet(Pt) != rt.state.facet(Pt) ? wt.init(rt.state) : tt.apply(rt)
      }
    });
    let ht = tt => {
      let rt = setTimeout((() => tt()), 500);
      return () => clearTimeout(rt)
    };
    "undefined" != typeof requestIdleCallback && (ht = tt => {
      let rt = -1,
        Bt = setTimeout((() => {
          rt = requestIdleCallback(tt, {
            timeout: 400
          })
        }), 100);
      return () => rt < 0 ? clearTimeout(Bt) : cancelIdleCallback(rt)
    });
    const Ot = "undefined" != typeof navigator && (null === (kt = navigator.scheduling) || void 0 === kt ? void 0 : kt.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      jt = gt.o.fromClass(class {
        constructor(tt) {
          this.view = tt, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(tt) {
          let rt = this.view.state.field(nt.state).context;
          (rt.updateViewport(tt.view.viewport) || this.view.viewport.to > rt.treeLen) && this.scheduleWork(), (tt.docChanged || tt.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(rt)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: tt
          } = this.view, rt = tt.field(nt.state);
          rt.tree == rt.context.tree && rt.context.isDone(tt.doc.length) || (this.working = ht(this.work))
        }
        work(tt) {
          this.working = null;
          let rt = Date.now();
          if (this.chunkEnd < rt && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = rt + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Bt,
            viewport: {
              to: kt
            }
          } = this.view, St = Bt.field(nt.state);
          if (St.tree == St.context.tree && St.context.isDone(kt + 1e5)) return;
          let Nt = Date.now() + Math.min(this.chunkBudget, 100, tt && !Ot ? Math.max(25, tt.timeRemaining() - 5) : 1e9),
            gt = St.context.treeLen < kt && Bt.doc.length > kt + 1e3,
            Lt = St.context.work((() => Ot && Ot() || Date.now() > Nt), kt + (gt ? 0 : 1e5));
          this.chunkBudget -= Date.now() - rt, (Lt || this.chunkBudget <= 0) && (St.context.takeTree(), this.view.dispatch({
            effects: nt.setState.of(new wt(St.context))
          })), this.chunkBudget > 0 && (!Lt || gt) && this.scheduleWork(), this.checkAsyncSchedule(St.context)
        }
        checkAsyncSchedule(tt) {
          tt.scheduleOn && (this.workScheduled++, tt.scheduleOn.then((() => this.scheduleWork())).catch((tt => (0, gt.X)(this.view.state, tt))).then((() => this.workScheduled--)), tt.scheduleOn = null)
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
      Pt = Nt.r.define({
        combine: tt => tt.length ? tt[0] : null,
        enables: tt => [nt.state, jt, gt.h.contentAttributes.compute([tt], (rt => {
          let Bt = rt.facet(tt);
          return Bt && Bt.name ? {
            "data-language": Bt.name
          } : {}
        }))]
      });
    class ct {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = tt, this.support = rt, this.extension = [tt, rt]
      }
    }
    const bt = Nt.r.define(),
      mt = Nt.r.define({
        combine: tt => {
          if (!tt.length) return "  ";
          let rt = tt[0];
          if (!rt || /\S/.test(rt) || Array.from(rt).some((tt => tt != rt[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(tt[0]));
          return rt
        }
      });

    function yt(tt) {
      let rt = tt.facet(mt);
      return 9 == rt.charCodeAt(0) ? tt.tabSize * rt.length : rt.length
    }

    function Ft(tt, rt) {
      let Bt = "",
        kt = tt.tabSize,
        St = tt.facet(mt)[0];
      if ("\t" == St) {
        for (; rt >= kt;) Bt += "\t", rt -= kt;
        St = " "
      }
      for (let Nt = 0; Nt < rt; Nt++) Bt += St;
      return Bt
    }

    function pt(tt, rt) {
      tt instanceof Nt.o && (tt = new st(tt));
      for (let kt of tt.state.facet(bt)) {
        let Bt = kt(tt, rt);
        if (void 0 !== Bt) return Bt
      }
      let Bt = it(tt.state);
      return Bt.length >= rt ? function(tt, rt, Bt) {
        let kt = rt.resolveStack(Bt),
          St = rt.resolveInner(Bt, -1).resolve(Bt, 0).enterUnfinishedNodesBefore(Bt);
        if (St != kt.node) {
          let tt = [];
          for (let rt = St; rt && !(rt.from < kt.node.from || rt.to > kt.node.to || rt.from == kt.node.from && rt.type == kt.node.type); rt = rt.parent) tt.push(rt);
          for (let rt = tt.length - 1; rt >= 0; rt--) kt = {
            node: tt[rt],
            next: kt
          }
        }
        return Vt(kt, tt, Bt)
      }(tt, Bt, rt) : null
    }
    class st {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = tt, this.options = rt, this.unit = yt(tt)
      }
      lineAt(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Bt = this.state.doc.lineAt(tt),
          {
            simulateBreak: kt,
            simulateDoubleBreak: St
          } = this.options;
        return null != kt && kt >= Bt.from && kt <= Bt.to ? St && kt == tt ? {
          text: "",
          from: tt
        } : (rt < 0 ? kt < tt : kt <= tt) ? {
          text: Bt.text.slice(kt - Bt.from),
          from: kt
        } : {
          text: Bt.text.slice(0, kt - Bt.from),
          from: Bt.from
        } : Bt
      }
      textAfterPos(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && tt == this.options.simulateBreak) return "";
        let {
          text: Bt,
          from: kt
        } = this.lineAt(tt, rt);
        return Bt.slice(tt - kt, Math.min(Bt.length, tt + 100 - kt))
      }
      column(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Bt,
            from: kt
          } = this.lineAt(tt, rt),
          St = this.countColumn(Bt, tt - kt),
          Nt = this.options.overrideIndentation ? this.options.overrideIndentation(kt) : -1;
        return Nt > -1 && (St += Nt - this.countColumn(Bt, Bt.search(/\S|$/))), St
      }
      countColumn(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.length;
        return (0, Nt.V)(tt, this.state.tabSize, rt)
      }
      lineIndent(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Bt,
            from: kt
          } = this.lineAt(tt, rt),
          St = this.options.overrideIndentation;
        if (St) {
          let tt = St(kt);
          if (tt > -1) return tt
        }
        return this.countColumn(Bt, Bt.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Ct = new St.l;

    function Vt(tt, rt, Bt) {
      for (let kt = tt; kt; kt = kt.next) {
        let tt = Tt(kt.node);
        if (tt) return tt(Jt.create(rt, Bt, kt))
      }
      return 0
    }

    function Tt(tt) {
      let rt = tt.type.prop(Ct);
      if (rt) return rt;
      let Bt, kt = tt.firstChild;
      if (kt && (Bt = kt.type.prop(St.l.closedBy))) {
        let rt = tt.lastChild,
          kt = rt && Bt.indexOf(rt.name) > -1;
        return tt => zt(tt, !0, 1, void 0, kt && ! function(tt) {
          return tt.pos == tt.options.simulateBreak && tt.options.simulateDoubleBreak
        }(tt) ? rt.from : void 0)
      }
      return null == tt.parent ? ut : null
    }

    function ut() {
      return 0
    }
    class Jt extends st {
      constructor(tt, rt, Bt) {
        super(tt.state, tt.options), this.base = tt, this.pos = rt, this.context = Bt
      }
      get node() {
        return this.context.node
      }
      static create(tt, rt, Bt) {
        return new Jt(tt, rt, Bt)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(tt) {
        let rt = this.state.doc.lineAt(tt.from);
        for (;;) {
          let Bt = tt.resolve(rt.from);
          for (; Bt.parent && Bt.parent.from == Bt.from;) Bt = Bt.parent;
          if (At(Bt, tt)) break;
          rt = this.state.doc.lineAt(Bt.from)
        }
        return this.lineIndent(rt.from)
      }
      continue () {
        return Vt(this.context.next, this.base, this.pos)
      }
    }

    function At(tt, rt) {
      for (let Bt = rt; Bt; Bt = Bt.parent)
        if (tt == Bt) return !0;
      return !1
    }

    function qt(tt) {
      let {
        closing: rt,
        align: Bt = !0,
        units: kt = 1
      } = tt;
      return tt => zt(tt, Bt, kt, rt)
    }

    function zt(tt, rt, Bt, kt, St) {
      let Nt = tt.textAfter,
        gt = Nt.match(/^\s*/)[0].length,
        Lt = kt && Nt.slice(gt, gt + kt.length) == kt || St == tt.pos + gt,
        Yt = rt ? function(tt) {
          let rt = tt.node,
            Bt = rt.childAfter(rt.from),
            kt = rt.lastChild;
          if (!Bt) return null;
          let St = tt.options.simulateBreak,
            Nt = tt.state.doc.lineAt(Bt.from),
            gt = null == St || St <= Nt.from ? Nt.to : Math.min(Nt.to, St);
          for (let Lt = Bt.to;;) {
            let tt = rt.childAfter(Lt);
            if (!tt || tt == kt) return null;
            if (!tt.type.isSkipped) {
              if (tt.from >= gt) return null;
              let rt = /^ */.exec(Nt.text.slice(Bt.to - Nt.from))[0].length;
              return {
                from: Bt.from,
                to: Bt.to + rt
              }
            }
            Lt = tt.to
          }
        }(tt) : null;
      return Yt ? Lt ? tt.column(Yt.from) : tt.column(Yt.to) : tt.baseIndent + (Lt ? 0 : tt.unit * Bt)
    }
    const lt = tt => tt.baseIndent;

    function ot() {
      let {
        except: tt,
        units: rt = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Bt => {
        let kt = tt && tt.test(Bt.textAfter);
        return Bt.baseIndent + (kt ? 0 : rt * Bt.unit)
      }
    }
    const et = 200;

    function Ht() {
      return Nt.o.transactionFilter.of((tt => {
        if (!tt.docChanged || !tt.isUserEvent("input.type") && !tt.isUserEvent("input.complete")) return tt;
        let rt = tt.startState.languageDataAt("indentOnInput", tt.startState.selection.main.head);
        if (!rt.length) return tt;
        let Bt = tt.newDoc,
          {
            head: kt
          } = tt.newSelection.main,
          St = Bt.lineAt(kt);
        if (kt > St.from + et) return tt;
        let Nt = Bt.sliceString(St.from, kt);
        if (!rt.some((tt => tt.test(Nt)))) return tt;
        let {
          state: gt
        } = tt, Lt = -1, Yt = [];
        for (let {
            head: Dt
          }
          of gt.selection.Kn) {
          let tt = gt.doc.lineAt(Dt);
          if (tt.from == Lt) continue;
          Lt = tt.from;
          let rt = pt(gt, tt.from);
          if (null == rt) continue;
          let Bt = /^\s*/.exec(tt.text)[0],
            kt = Ft(gt, rt);
          Bt != kt && Yt.push({
            from: tt.from,
            to: tt.from + Bt.length,
            insert: kt
          })
        }
        return Yt.length ? [tt, {
          changes: Yt,
          sequential: !0
        }] : tt
      }))
    }
    const vt = Nt.r.define(),
      It = new St.l;

    function Gt(tt) {
      let rt = tt.firstChild,
        Bt = tt.lastChild;
      return rt && rt.to < Bt.from ? {
        from: rt.to,
        to: Bt.type.isError ? tt.to : Bt.from
      } : null
    }

    function Rt(tt) {
      let rt = tt.lastChild;
      return rt && rt.to == tt.to && rt.type.isError
    }

    function Et(tt, rt, Bt) {
      for (let kt of tt.facet(vt)) {
        let St = kt(tt, rt, Bt);
        if (St) return St
      }
      return function(tt, rt, Bt) {
        let kt = it(tt);
        if (kt.length < Bt) return null;
        let St = null;
        for (let Nt = kt.resolveStack(Bt, 1); Nt; Nt = Nt.next) {
          let gt = Nt.node;
          if (gt.to <= Bt || gt.from > Bt) continue;
          if (St && gt.from < rt) break;
          let Lt = gt.type.prop(It);
          if (Lt && (gt.to < kt.length - 50 || kt.length == tt.doc.length || !Rt(gt))) {
            let kt = Lt(gt, tt);
            kt && kt.from <= Bt && kt.from >= rt && kt.to > Bt && (St = kt)
          }
        }
        return St
      }(tt, rt, Bt)
    }

    function tr(tt, rt) {
      let Bt = rt.mapPos(tt.from, 1),
        kt = rt.mapPos(tt.to, -1);
      return Bt >= kt ? void 0 : {
        from: Bt,
        to: kt
      }
    }
    const rr = Nt.I.define({
        map: tr
      }),
      Br = Nt.I.define({
        map: tr
      });

    function kr(tt) {
      let rt = [];
      for (let {
          head: Bt
        }
        of tt.state.selection.Kn) rt.some((tt => tt.from <= Bt && tt.to >= Bt)) || rt.push(tt.lineBlockAt(Bt));
      return rt
    }
    const Sr = Nt.M.define({
      create: () => gt.c.none,
      update(tt, rt) {
        rt.isUserEvent("delete") && rt.changes.iterChangedRanges(((rt, Bt) => tt = Nr(tt, rt, Bt))), tt = tt.map(rt.changes);
        for (let Bt of rt.effects)
          if (Bt.is(rr) && !Lr(tt, Bt.value.from, Bt.value.to)) {
            let {
              preparePlaceholder: kt
            } = rt.state.facet(nr), St = kt ? gt.c.replace({
              widget: new Wr(kt(rt.state, Bt.value))
            }) : ir;
            tt = tt.update({
              add: [St.range(Bt.value.from, Bt.value.to)]
            })
          } else Bt.is(Br) && (tt = tt.update({
            filter: (tt, rt) => Bt.value.from != tt || Bt.value.to != rt,
            filterFrom: Bt.value.from,
            filterTo: Bt.value.to
          }));
        return rt.selection && (tt = Nr(tt, rt.selection.main.head)), tt
      },
      provide: tt => gt.h.dr.from(tt),
      toJSON(tt, rt) {
        let Bt = [];
        return tt.between(0, rt.doc.length, ((tt, rt) => {
          Bt.push(tt, rt)
        })), Bt
      },
      fromJSON(tt) {
        if (!Array.isArray(tt) || tt.length % 2) throw new RangeError("Invalid JSON for fold state");
        let rt = [];
        for (let Bt = 0; Bt < tt.length;) {
          let kt = tt[Bt++],
            St = tt[Bt++];
          if ("number" != typeof kt || "number" != typeof St) throw new RangeError("Invalid JSON for fold state");
          rt.push(ir.range(kt, St))
        }
        return gt.c.set(rt, !0)
      }
    });

    function Nr(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rt,
        kt = !1;
      return tt.between(rt, Bt, ((tt, St) => {
        tt < Bt && St > rt && (kt = !0)
      })), kt ? tt.update({
        filterFrom: rt,
        filterTo: Bt,
        filter: (tt, kt) => tt >= Bt || kt <= rt
      }) : tt
    }

    function gr(tt, rt, Bt) {
      var kt;
      let St = null;
      return null === (kt = tt.field(Sr, !1)) || void 0 === kt || kt.between(rt, Bt, ((tt, rt) => {
        (!St || St.from > tt) && (St = {
          from: tt,
          to: rt
        })
      })), St
    }

    function Lr(tt, rt, Bt) {
      let kt = !1;
      return tt.between(rt, rt, ((tt, St) => {
        tt == rt && St == Bt && (kt = !0)
      })), kt
    }

    function Yr(tt, rt) {
      return tt.field(Sr, !1) ? rt : rt.concat(Nt.I.appendConfig.of(Ur()))
    }

    function Dr(tt, rt) {
      let Bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        kt = tt.state.doc.lineAt(rt.from).number,
        St = tt.state.doc.lineAt(rt.to).number;
      return gt.h.announce.of(`${tt.state.phrase(Bt?"Folded lines":"Unfolded lines")} ${kt} ${tt.state.phrase("to")} ${St}.`)
    }
    const dr = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: tt => {
          for (let rt of kr(tt)) {
            let Bt = Et(tt.state, rt.from, rt.to);
            if (Bt) return tt.dispatch({
              effects: Yr(tt.state, [rr.of(Bt), Dr(tt, Bt)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: tt => {
          if (!tt.state.field(Sr, !1)) return !1;
          let rt = [];
          for (let Bt of kr(tt)) {
            let kt = gr(tt.state, Bt.from, Bt.to);
            kt && rt.push(Br.of(kt), Dr(tt, kt, !1))
          }
          return rt.length && tt.dispatch({
            effects: rt
          }), rt.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: tt => {
          let {
            state: rt
          } = tt, Bt = [];
          for (let kt = 0; kt < rt.doc.length;) {
            let St = tt.lineBlockAt(kt),
              Nt = Et(rt, St.from, St.to);
            Nt && Bt.push(rr.of(Nt)), kt = (Nt ? tt.lineBlockAt(Nt.to) : St).to + 1
          }
          return Bt.length && tt.dispatch({
            effects: Yr(tt.state, Bt)
          }), !!Bt.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: tt => {
          let rt = tt.state.field(Sr, !1);
          if (!rt || !rt.size) return !1;
          let Bt = [];
          return rt.between(0, tt.state.doc.length, ((tt, rt) => {
            Bt.push(Br.of({
              from: tt,
              to: rt
            }))
          })), tt.dispatch({
            effects: Bt
          }), !0
        }
      }],
      xr = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      nr = Nt.r.define({
        combine: tt => (0, Nt.U)(tt, xr)
      });

    function Ur(tt) {
      let rt = [Sr, Xr];
      return tt && rt.push(nr.of(tt)), rt
    }

    function Mr(tt, rt) {
      let {
        state: Bt
      } = tt, kt = Bt.facet(nr), St = rt => {
        let Bt = tt.lineBlockAt(tt.posAtDOM(rt.target)),
          kt = gr(tt.state, Bt.from, Bt.to);
        kt && tt.dispatch({
          effects: Br.of(kt)
        }), rt.preventDefault()
      };
      if (kt.placeholderDOM) return kt.placeholderDOM(tt, St, rt);
      let Nt = document.createElement("span");
      return Nt.textContent = kt.placeholderText, Nt.setAttribute("aria-label", Bt.phrase("folded code")), Nt.title = Bt.phrase("unfold"), Nt.className = "cm-foldPlaceholder", Nt.onclick = St, Nt
    }
    const ir = gt.c.replace({
      widget: new class extends gt.r {
        toDOM(tt) {
          return Mr(tt, null)
        }
      }
    });
    class Wr extends gt.r {
      constructor(tt) {
        super(), this.value = tt
      }
      eq(tt) {
        return this.value == tt.value
      }
      toDOM(tt) {
        return Mr(tt, this.value)
      }
    }
    const fr = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class Kr extends gt.k {
      constructor(tt, rt) {
        super(), this.config = tt, this.open = rt
      }
      eq(tt) {
        return this.config == tt.config && this.open == tt.open
      }
      toDOM(tt) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let rt = document.createElement("span");
        return rt.textContent = this.open ? this.config.openText : this.config.closedText, rt.title = tt.state.phrase(this.open ? "Fold line" : "Unfold line"), rt
      }
    }

    function Zr() {
      let tt = {
          ...fr,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        rt = new Kr(tt, !0),
        Bt = new Kr(tt, !1),
        kt = gt.o.fromClass(class {
          constructor(tt) {
            this.from = tt.viewport.from, this.markers = this.buildMarkers(tt)
          }
          update(rt) {
            (rt.docChanged || rt.viewportChanged || rt.startState.facet(Pt) != rt.state.facet(Pt) || rt.startState.field(Sr, !1) != rt.state.field(Sr, !1) || it(rt.startState) != it(rt.state) || tt.foldingChanged(rt)) && (this.markers = this.buildMarkers(rt.view))
          }
          buildMarkers(tt) {
            let kt = new Nt.B;
            for (let St of tt.viewportLineBlocks) {
              let Nt = gr(tt.state, St.from, St.to) ? Bt : Et(tt.state, St.from, St.to) ? rt : null;
              Nt && kt.add(St.from, St.from, Nt)
            }
            return kt.finish()
          }
        }),
        {
          domEventHandlers: St
        } = tt;
      return [kt, (0, gt.E)({
        class: "cm-foldGutter",
        markers(tt) {
          var rt;
          return (null === (rt = tt.plugin(kt)) || void 0 === rt ? void 0 : rt.markers) || Nt.F.empty
        },
        initialSpacer: () => new Kr(tt, !1),
        domEventHandlers: {
          ...St,
          click: (tt, rt, Bt) => {
            if (St.click && St.click(tt, rt, Bt)) return !0;
            let kt = gr(tt.state, rt.from, rt.to);
            if (kt) return tt.dispatch({
              effects: Br.of(kt)
            }), !0;
            let Nt = Et(tt.state, rt.from, rt.to);
            return !!Nt && (tt.dispatch({
              effects: rr.of(Nt)
            }), !0)
          }
        }
      }), Ur()]
    }
    const Xr = gt.h.baseTheme({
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
    class Qr {
      constructor(tt, rt) {
        let Bt;

        function kt(tt) {
          let rt = Yt.d.newName();
          return (Bt || (Bt = Object.create(null)))["." + rt] = tt, rt
        }
        this.specs = tt;
        const St = "string" == typeof rt.all ? rt.all : rt.all ? kt(rt.all) : void 0,
          Nt = rt.scope;
        this.scope = Nt instanceof nt ? tt => tt.prop(Dt) == Nt.data : Nt ? tt => tt == Nt : void 0, this.style = (0, Lt.g)(tt.map((tt => ({
          tag: tt.tag,
          class: tt.class || kt(Object.assign({}, tt, {
            tag: null
          }))
        }))), {
          all: St
        }).style, this.module = Bt ? new Yt.d(Bt) : null, this.themeType = rt.themeType
      }
      static define(tt, rt) {
        return new Qr(tt, rt || {})
      }
    }
    const wr = Nt.r.define(),
      hr = Nt.r.define({
        combine: tt => tt.length ? [tt[0]] : null
      });

    function Or(tt) {
      let rt = tt.facet(wr);
      return rt.length ? rt : tt.facet(hr)
    }

    function jr(tt, rt) {
      let Bt, kt = [cr];
      return tt instanceof Qr && (tt.module && kt.push(gt.h.styleModule.of(tt.module)), Bt = tt.themeType), (null === rt || void 0 === rt ? void 0 : rt.fallback) ? kt.push(hr.of(tt)) : Bt ? kt.push(wr.computeN([gt.h.darkTheme], (rt => rt.facet(gt.h.darkTheme) == ("dark" == Bt) ? [tt] : []))) : kt.push(wr.of(tt)), kt
    }
    class Pr {
      constructor(tt) {
        this.markCache = Object.create(null), this.tree = it(tt.state), this.dr = this.buildDeco(tt, Or(tt.state)), this.decoratedTo = tt.viewport.to
      }
      update(tt) {
        let rt = it(tt.state),
          Bt = Or(tt.state),
          kt = Bt != Or(tt.startState),
          {
            viewport: St
          } = tt.view,
          Nt = tt.changes.mapPos(this.decoratedTo, 1);
        rt.length < St.to && !kt && rt.type == this.tree.type && Nt >= St.to ? (this.dr = this.dr.map(tt.changes), this.decoratedTo = Nt) : (rt != this.tree || tt.viewportChanged || kt) && (this.tree = rt, this.dr = this.buildDeco(tt.view, Bt), this.decoratedTo = St.to)
      }
      buildDeco(tt, rt) {
        if (!rt || !this.tree.length) return gt.c.none;
        let Bt = new Nt.B;
        for (let {
            from: kt,
            to: St
          }
          of tt.Jrt)(0, Lt.d)(this.tree, rt, ((tt, rt, kt) => {
          Bt.add(tt, rt, this.markCache[kt] || (this.markCache[kt] = gt.c.mark({
            class: kt
          })))
        }), kt, St);
        return Bt.finish()
      }
    }
    const cr = Nt.y.high(gt.o.fromClass(Pr, {
        dr: tt => tt.dr
      })),
      br = Qr.define([{
        tag: Lt.k.meta,
        color: "#404740"
      }, {
        tag: Lt.k.link,
        textDecoration: "underline"
      }, {
        tag: Lt.k.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Lt.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: Lt.k.strong,
        fontWeight: "bold"
      }, {
        tag: Lt.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Lt.k.keyword,
        color: "#708"
      }, {
        tag: [Lt.k.atom, Lt.k.bool, Lt.k.url, Lt.k.contentSeparator, Lt.k.labelName],
        color: "#219"
      }, {
        tag: [Lt.k.literal, Lt.k.inserted],
        color: "#164"
      }, {
        tag: [Lt.k.string, Lt.k.deleted],
        color: "#a11"
      }, {
        tag: [Lt.k.regexp, Lt.k.escape, Lt.k.special(Lt.k.string)],
        color: "#e40"
      }, {
        tag: Lt.k.definition(Lt.k.variableName),
        color: "#00f"
      }, {
        tag: Lt.k.local(Lt.k.variableName),
        color: "#30a"
      }, {
        tag: [Lt.k.typeName, Lt.k.namespace],
        color: "#085"
      }, {
        tag: Lt.k.className,
        color: "#167"
      }, {
        tag: [Lt.k.special(Lt.k.variableName), Lt.k.macroName],
        color: "#256"
      }, {
        tag: Lt.k.definition(Lt.k.propertyName),
        color: "#00c"
      }, {
        tag: Lt.k.comment,
        color: "#940"
      }, {
        tag: Lt.k.invalid,
        color: "#f00"
      }]),
      mr = gt.h.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      yr = 1e4,
      Fr = "()[]{}",
      pr = Nt.r.define({
        combine: tt => (0, Nt.U)(tt, {
          afterCursor: !0,
          brackets: Fr,
          maxScanDistance: yr,
          renderMatch: Cr
        })
      }),
      ar = gt.c.mark({
        class: "cm-matchingBracket"
      }),
      sr = gt.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function Cr(tt) {
      let rt = [],
        Bt = tt.matched ? ar : sr;
      return rt.push(Bt.range(tt.start.from, tt.start.to)), tt.end && rt.push(Bt.range(tt.end.from, tt.end.to)), rt
    }

    function Vr(tt) {
      let rt = [],
        Bt = tt.facet(pr);
      for (let kt of tt.selection.Kn) {
        if (!kt.empty) continue;
        let St = zr(tt, kt.head, -1, Bt) || kt.head > 0 && zr(tt, kt.head - 1, 1, Bt) || Bt.afterCursor && (zr(tt, kt.head, 1, Bt) || kt.head < tt.doc.length && zr(tt, kt.head + 1, -1, Bt));
        St && (rt = rt.concat(Bt.renderMatch(St, tt)))
      }
      return gt.c.set(rt, !0)
    }
    const Tr = [gt.o.fromClass(class {
      constructor(tt) {
        this.paused = !1, this.dr = Vr(tt.state)
      }
      update(tt) {
        (tt.docChanged || tt.selectionSet || this.paused) && (tt.view.composing ? (this.dr = this.dr.map(tt.changes), this.paused = !0) : (this.dr = Vr(tt.state), this.paused = !1))
      }
    }, {
      dr: tt => tt.dr
    }), mr];

    function ur() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [pr.of(tt), Tr]
    }
    const Jr = new St.l;

    function Ar(tt, rt, Bt) {
      let kt = tt.prop(rt < 0 ? St.l.openedBy : St.l.closedBy);
      if (kt) return kt;
      if (1 == tt.name.length) {
        let kt = Bt.indexOf(tt.name);
        if (kt > -1 && kt % 2 == (rt < 0 ? 1 : 0)) return [Bt[kt + rt]]
      }
      return null
    }

    function qr(tt) {
      let rt = tt.type.prop(Jr);
      return rt ? rt(tt.node) : tt
    }

    function zr(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        St = kt.maxScanDistance || yr,
        Nt = kt.brackets || Fr,
        gt = it(tt),
        Lt = gt.resolveInner(rt, Bt);
      for (let Yt = Lt; Yt; Yt = Yt.parent) {
        let kt = Ar(Yt.type, Bt, Nt);
        if (kt && Yt.from < Yt.to) {
          let St = qr(Yt);
          if (St && (Bt > 0 ? rt >= St.from && rt < St.to : rt > St.from && rt <= St.to)) return lr(tt, rt, Bt, Yt, St, kt, Nt)
        }
      }
      return function(tt, rt, Bt, kt, St, Nt, gt) {
        if (Bt < 0 ? !rt : rt == tt.doc.length) return null;
        let Lt = Bt < 0 ? tt.sliceDoc(rt - 1, rt) : tt.sliceDoc(rt, rt + 1),
          Yt = gt.indexOf(Lt);
        if (Yt < 0 || Yt % 2 == 0 != Bt > 0) return null;
        let Dt = {
            from: Bt < 0 ? rt - 1 : rt,
            to: Bt > 0 ? rt + 1 : rt
          },
          dt = tt.doc.iterRange(rt, Bt > 0 ? tt.doc.length : 0),
          xt = 0;
        for (let nt = 0; !dt.next().done && nt <= Nt;) {
          let tt = dt.value;
          Bt < 0 && (nt += tt.length);
          let Nt = rt + nt * Bt;
          for (let rt = Bt > 0 ? 0 : tt.length - 1, Lt = Bt > 0 ? tt.length : -1; rt != Lt; rt += Bt) {
            let Lt = gt.indexOf(tt[rt]);
            if (!(Lt < 0 || kt.resolveInner(Nt + rt, 1).type != St))
              if (Lt % 2 == 0 == Bt > 0) xt++;
              else {
                if (1 == xt) return {
                  start: Dt,
                  end: {
                    from: Nt + rt,
                    to: Nt + rt + 1
                  },
                  matched: Lt >> 1 == Yt >> 1
                };
                xt--
              }
          }
          Bt > 0 && (nt += tt.length)
        }
        return dt.done ? {
          start: Dt,
          matched: !1
        } : null
      }(tt, rt, Bt, gt, Lt.type, St, Nt)
    }

    function lr(tt, rt, Bt, kt, St, Nt, gt) {
      let Lt = kt.parent,
        Yt = {
          from: St.from,
          to: St.to
        },
        Dt = 0,
        dt = null === Lt || void 0 === Lt ? void 0 : Lt.cursor();
      if (dt && (Bt < 0 ? dt.childBefore(kt.from) : dt.childAfter(kt.to)))
        do {
          if (Bt < 0 ? dt.to <= kt.from : dt.from >= kt.to) {
            if (0 == Dt && Nt.indexOf(dt.type.name) > -1 && dt.from < dt.to) {
              let tt = qr(dt);
              return {
                start: Yt,
                end: tt ? {
                  from: tt.from,
                  to: tt.to
                } : void 0,
                matched: !0
              }
            }
            if (Ar(dt.type, Bt, gt)) Dt++;
            else if (Ar(dt.type, -Bt, gt)) {
              if (0 == Dt) {
                let tt = qr(dt);
                return {
                  start: Yt,
                  end: tt && tt.from < tt.to ? {
                    from: tt.from,
                    to: tt.to
                  } : void 0,
                  matched: !1
                }
              }
              Dt--
            }
          }
        } while (Bt < 0 ? dt.prevSibling() : dt.nextSibling());
      return {
        start: Yt,
        matched: !1
      }
    }
    const or = Object.create(null),
      er = [St.r.none],
      Hr = [],
      vr = Object.create(null),
      Ir = Object.create(null);
    for (let [Er, tB] of [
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
      ]) Ir[Er] = Rr(or, tB);

    function Gr(tt, rt) {
      Hr.indexOf(tt) > -1 || (Hr.push(tt), console.warn(rt))
    }

    function Rr(tt, rt) {
      let Bt = [];
      for (let St of rt.split(" ")) {
        let rt = [];
        for (let Bt of St.split(".")) {
          let kt = tt[Bt] || Lt.k[Bt];
          kt ? "function" == typeof kt ? rt.length ? rt = rt.map(kt) : Gr(Bt, `Modifier ${Bt} used at start of tag`) : rt.length ? Gr(Bt, `Tag ${Bt} used as modifier`) : rt = Array.isArray(kt) ? kt : [kt] : Gr(Bt, `Unknown highlighting tag ${Bt}`)
        }
        for (let tt of rt) Bt.push(tt)
      }
      if (!Bt.length) return 0;
      let kt = rt.replace(/ /g, "_"),
        Nt = kt + " " + Bt.map((tt => tt.id)),
        gt = vr[Nt];
      if (gt) return gt.id;
      let Yt = vr[Nt] = St.r.define({
        id: er.length,
        name: kt,
        props: [(0, Lt.f)({
          [kt]: Bt
        })]
      });
      return er.push(Yt), Yt.id
    }
    gt.g.RTL, gt.g.LTR
  },
  54654: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Zt,
      i: () => ht
    });
    var kt = Bt(54607),
      St = Bt(54598),
      Nt = Bt(54618);
    class gt {
      constructor(tt, rt, Bt) {
        this.from = tt, this.to = rt, this.diagnostic = Bt
      }
    }
    class Lt {
      constructor(tt, rt, Bt) {
        this.diagnostics = tt, this.panel = rt, this.selected = Bt
      }
      static init(tt, rt, Bt) {
        let Nt = Bt.facet(Qt).markerFilter;
        Nt && (tt = Nt(tt, Bt));
        let gt = tt.slice().sort(((tt, rt) => tt.from - rt.from || tt.to - rt.to)),
          Dt = new St.B,
          dt = [],
          xt = 0,
          nt = Bt.doc.iter(),
          Ut = 0,
          Mt = Bt.doc.length;
        for (let St = 0;;) {
          let tt, rt, Bt = St == gt.length ? null : gt[St];
          if (!Bt && !dt.length) break;
          if (dt.length) tt = xt, rt = dt.reduce(((tt, rt) => Math.min(tt, rt.to)), Bt && Bt.from > tt ? Bt.from : 1e8);
          else {
            if (tt = Bt.from, tt > Mt) break;
            rt = Bt.to, dt.push(Bt), St++
          }
          for (; St < gt.length;) {
            let Bt = gt[St];
            if (Bt.from != tt || !(Bt.to > Bt.from || Bt.to == tt)) {
              rt = Math.min(Bt.from, rt);
              break
            }
            dt.push(Bt), St++, rt = Math.min(Bt.to, rt)
          }
          rt = Math.min(rt, Mt);
          let Nt = !1;
          if (dt.some((Bt => Bt.from == tt && (Bt.to == rt || rt == Mt))) && (Nt = tt == rt, !Nt && rt - tt < 10)) {
            let Bt = tt - (Ut + nt.value.length);
            Bt > 0 && (nt.next(Bt), Ut = tt);
            for (let kt = tt;;) {
              if (kt >= rt) {
                Nt = !0;
                break
              }
              if (!nt.lineBreak && Ut + nt.value.length > kt) break;
              kt = Ut + nt.value.length, Ut += nt.value.length, nt.next()
            }
          }
          let Lt = st(dt);
          if (Nt) Dt.add(tt, tt, kt.c.widget({
            widget: new Pt(Lt),
            diagnostics: dt.slice()
          }));
          else {
            let Bt = dt.reduce(((tt, rt) => rt.markClass ? tt + " " + rt.markClass : tt), "");
            Dt.add(tt, rt, kt.c.mark({
              class: "cm-lintRange cm-lintRange-" + Lt + Bt,
              diagnostics: dt.slice(),
              inclusiveEnd: dt.some((tt => tt.to > rt))
            }))
          }
          if (xt = rt, xt == Mt) break;
          for (let kt = 0; kt < dt.length; kt++) dt[kt].to <= xt && dt.splice(kt--, 1)
        }
        let it = Dt.finish();
        return new Lt(it, rt, Yt(it))
      }
    }

    function Yt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kt = null;
      return tt.between(Bt, 1e9, ((tt, Bt, St) => {
        let {
          spec: Nt
        } = St;
        if (!(rt && Nt.diagnostics.indexOf(rt) < 0))
          if (kt) {
            if (Nt.diagnostics.indexOf(kt.diagnostic) < 0) return !1;
            kt = new gt(kt.from, Bt, kt.diagnostic)
          } else kt = new gt(tt, Bt, rt || Nt.diagnostics[0])
      })), kt
    }

    function Dt(tt, rt) {
      let Bt = rt.pos,
        kt = rt.end || Bt,
        St = tt.state.facet(Qt).hideOn(tt, Bt, kt);
      if (null != St) return St;
      let Nt = tt.startState.doc.lineAt(rt.pos);
      return !(!tt.effects.some((tt => tt.is(xt))) && !tt.changes.touchesRange(Nt.from, Math.max(Nt.to, kt)))
    }

    function dt(tt, rt) {
      return tt.field(Mt, !1) ? rt : rt.concat(St.I.appendConfig.of(Ct))
    }
    const xt = St.I.define(),
      nt = St.I.define(),
      Ut = St.I.define(),
      Mt = St.M.define({
        create: () => new Lt(kt.c.none, null, null),
        update(tt, rt) {
          if (rt.docChanged && tt.diagnostics.size) {
            let Bt = tt.diagnostics.map(rt.changes),
              kt = null,
              St = tt.panel;
            if (tt.selected) {
              let St = rt.changes.mapPos(tt.selected.from, 1);
              kt = Yt(Bt, tt.selected.diagnostic, St) || Yt(Bt, null, St)
            }!Bt.size && St && rt.state.facet(Qt).autoPanel && (St = null), tt = new Lt(Bt, St, kt)
          }
          for (let Bt of rt.effects)
            if (Bt.is(xt)) {
              let kt = rt.state.facet(Qt).autoPanel ? Bt.value.length ? bt.open : null : tt.panel;
              tt = Lt.init(Bt.value, kt, rt.state)
            } else Bt.is(nt) ? tt = new Lt(tt.diagnostics, Bt.value ? bt.open : null, tt.selected) : Bt.is(Ut) && (tt = new Lt(tt.diagnostics, tt.panel, Bt.value));
          return tt
        },
        provide: tt => [kt.eb.from(tt, (tt => tt.panel)), kt.h.dr.from(tt, (tt => tt.diagnostics))]
      });
    const it = kt.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Wt(tt, rt, Bt) {
      let kt, {
          diagnostics: St
        } = tt.state.field(Mt),
        Nt = -1,
        gt = -1;
      St.between(rt - (Bt < 0 ? 1 : 0), rt + (Bt > 0 ? 1 : 0), ((tt, St, Lt) => {
        let {
          spec: Yt
        } = Lt;
        if (rt >= tt && rt <= St && (tt == St || (rt > tt || Bt > 0) && (rt < St || Bt < 0))) return kt = Yt.diagnostics, Nt = tt, gt = St, !1
      }));
      let Lt = tt.state.facet(Qt).tooltipFilter;
      return kt && Lt && (kt = Lt(kt, tt.state)), kt ? {
        pos: Nt,
        end: gt,
        above: tt.state.doc.lineAt(Nt).to < gt,
        create: () => ({
          dom: ft(tt, kt)
        })
      } : null
    }

    function ft(tt, rt) {
      return (0, Nt.d)("ul", {
        class: "cm-tooltip-lint"
      }, rt.map((rt => jt(tt, rt, !1))))
    }
    const Kt = tt => {
        let rt = tt.state.field(Mt, !1);
        return !(!rt || !rt.panel) && (tt.dispatch({
          effects: nt.of(!1)
        }), !0)
      },
      Zt = [{
        key: "Mod-Shift-m",
        run: tt => {
          let rt = tt.state.field(Mt, !1);
          rt && rt.panel || tt.dispatch({
            effects: dt(tt.state, [nt.of(!0)])
          });
          let Bt = (0, kt.x)(tt, bt.open);
          return Bt && Bt.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: tt => {
          let rt = tt.state.field(Mt, !1);
          if (!rt) return !1;
          let Bt = tt.state.selection.main,
            kt = Yt(rt.diagnostics, null, Bt.to + 1);
          return !(!kt && (kt = Yt(rt.diagnostics, null, 0), !kt || kt.from == Bt.from && kt.to == Bt.to)) && (tt.dispatch({
            selection: {
              anchor: kt.from,
              head: kt.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      Xt = kt.o.fromClass(class {
        constructor(tt) {
          this.view = tt, this.timeout = -1, this.set = !0;
          let {
            delay: rt
          } = tt.state.facet(Qt);
          this.lintTime = Date.now() + rt, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, rt)
        }
        run() {
          clearTimeout(this.timeout);
          let tt = Date.now();
          if (tt < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - tt);
          else {
            this.set = !1;
            let {
              state: tt
            } = this.view, {
              sources: rt
            } = tt.facet(Qt);
            rt.length && function(tt, rt, Bt) {
              let kt = [],
                St = -1;
              for (let Nt of tt) Nt.then((Bt => {
                kt.push(Bt), clearTimeout(St), kt.length == tt.length ? rt(kt) : St = setTimeout((() => rt(kt)), 200)
              }), Bt)
            }(rt.map((tt => Promise.resolve(tt(this.view)))), (rt => {
              this.view.state.doc == tt.doc && this.view.dispatch(function(tt, rt) {
                return {
                  effects: dt(tt, [xt.of(rt)])
                }
              }(this.view.state, rt.reduce(((tt, rt) => tt.concat(rt)))))
            }), (tt => {
              (0, kt.X)(this.view.state, tt)
            }))
          }
        }
        update(tt) {
          let rt = tt.state.facet(Qt);
          (tt.docChanged || rt != tt.startState.facet(Qt) || rt.needsRefresh && rt.needsRefresh(tt)) && (this.lintTime = Date.now() + rt.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, rt.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Qt = St.r.define({
      combine: tt => ({
        sources: tt.map((tt => tt.source)).filter((tt => null != tt)),
        ...(0, St.U)(tt.map((tt => tt.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: wt,
          tooltipFilter: wt,
          needsRefresh: (tt, rt) => tt ? rt ? Bt => tt(Bt) || rt(Bt) : tt : rt,
          hideOn: (tt, rt) => tt ? rt ? (Bt, kt, St) => tt(Bt, kt, St) || rt(Bt, kt, St) : tt : rt,
          autoPanel: (tt, rt) => tt || rt
        })
      })
    });

    function wt(tt, rt) {
      return tt ? rt ? (Bt, kt) => rt(tt(Bt, kt), kt) : tt : rt
    }

    function ht(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Qt.of({
        source: tt,
        config: rt
      }), Xt, Ct]
    }

    function Ot(tt) {
      let rt = [];
      if (tt) tt: for (let {
          name: Bt
        }
        of tt) {
        for (let tt = 0; tt < Bt.length; tt++) {
          let kt = Bt[tt];
          if (/[a-zA-Z]/.test(kt) && !rt.some((tt => tt.toLowerCase() == kt.toLowerCase()))) {
            rt.push(kt);
            continue tt
          }
        }
        rt.push("")
      }
      return rt
    }

    function jt(tt, rt, Bt) {
      var kt;
      let St = Bt ? Ot(rt.actions) : [];
      return (0, Nt.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + rt.severity
      }, (0, Nt.d)("span", {
        class: "cm-diagnosticText"
      }, rt.renderMessage ? rt.renderMessage(tt) : rt.message), null === (kt = rt.actions) || void 0 === kt ? void 0 : kt.map(((Bt, kt) => {
        let gt = !1,
          Lt = kt => {
            if (kt.preventDefault(), gt) return;
            gt = !0;
            let St = Yt(tt.state.field(Mt).diagnostics, rt);
            St && Bt.apply(tt, St.from, St.to)
          },
          {
            name: Dt
          } = Bt,
          dt = St[kt] ? Dt.indexOf(St[kt]) : -1,
          xt = dt < 0 ? Dt : [Dt.slice(0, dt), (0, Nt.d)("u", Dt.slice(dt, dt + 1)), Dt.slice(dt + 1)],
          nt = Bt.markClass ? " " + Bt.markClass : "";
        return (0, Nt.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + nt,
          onclick: Lt,
          onmousedown: Lt,
          "aria-label": ` Action: ${Dt}${dt<0?"":` (access key "${St[kt]})"`}.`
        }, xt)
      })), rt.source && (0, Nt.d)("div", {
        class: "cm-diagnosticSource"
      }, rt.source))
    }
    class Pt extends kt.r {
      constructor(tt) {
        super(), this.sev = tt
      }
      eq(tt) {
        return tt.sev == this.sev
      }
      toDOM() {
        return (0, Nt.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class ct {
      constructor(tt, rt) {
        this.diagnostic = rt, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = jt(tt, rt, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class bt {
      constructor(tt) {
        this.view = tt, this.items = [];
        this.list = (0, Nt.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: rt => {
            if (!(rt.ctrlKey || rt.altKey || rt.metaKey)) {
              if (27 == rt.keyCode) Kt(this.view), this.view.focus();
              else if (38 == rt.keyCode || 33 == rt.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == rt.keyCode || 34 == rt.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == rt.keyCode) this.moveSelection(0);
              else if (35 == rt.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == rt.keyCode) this.view.focus();
              else {
                if (!(rt.keyCode >= 65 && rt.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Bt
                  } = this.items[this.selectedIndex], kt = Ot(Bt.actions);
                  for (let St = 0; St < kt.length; St++)
                    if (kt[St].toUpperCase().charCodeAt(0) == rt.keyCode) {
                      let rt = Yt(this.view.state.field(Mt).diagnostics, Bt);
                      rt && Bt.actions[St].apply(tt, rt.from, rt.to)
                    }
                }
              }
              rt.preventDefault()
            }
          },
          onclick: tt => {
            for (let rt = 0; rt < this.items.length; rt++) this.items[rt].dom.contains(tt.target) && this.moveSelection(rt)
          }
        }), this.dom = (0, Nt.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, Nt.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => Kt(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let tt = this.view.state.field(Mt).selected;
        if (!tt) return -1;
        for (let rt = 0; rt < this.items.length; rt++)
          if (this.items[rt].diagnostic == tt.diagnostic) return rt;
        return -1
      }
      update() {
        let {
          diagnostics: tt,
          selected: rt
        } = this.view.state.field(Mt), Bt = 0, kt = !1, St = null, Nt = new Set;
        for (tt.between(0, this.view.state.doc.length, ((tt, gt, Lt) => {
            let {
              spec: Yt
            } = Lt;
            for (let Dt of Yt.diagnostics) {
              if (Nt.has(Dt)) continue;
              Nt.add(Dt);
              let tt, gt = -1;
              for (let rt = Bt; rt < this.items.length; rt++)
                if (this.items[rt].diagnostic == Dt) {
                  gt = rt;
                  break
                } gt < 0 ? (tt = new ct(this.view, Dt), this.items.splice(Bt, 0, tt), kt = !0) : (tt = this.items[gt], gt > Bt && (this.items.splice(Bt, gt - Bt), kt = !0)), rt && tt.diagnostic == rt.diagnostic ? tt.dom.hasAttribute("aria-selected") || (tt.dom.setAttribute("aria-selected", "true"), St = tt) : tt.dom.hasAttribute("aria-selected") && tt.dom.removeAttribute("aria-selected"), Bt++
            }
          })); Bt < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) kt = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new ct(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), kt = !0), St ? (this.list.setAttribute("aria-activedescendant", St.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: St.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: tt => {
            let {
              sel: rt,
              panel: Bt
            } = tt, kt = Bt.height / this.list.offsetHeight;
            rt.top < Bt.top ? this.list.scrollTop -= (Bt.top - rt.top) / kt : rt.bottom > Bt.bottom && (this.list.scrollTop += (rt.bottom - Bt.bottom) / kt)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), kt && this.sync()
      }
      sync() {
        let tt = this.list.firstChild;

        function rt() {
          let rt = tt;
          tt = rt.nextSibling, rt.remove()
        }
        for (let Bt of this.items)
          if (Bt.dom.parentNode == this.list) {
            for (; tt != Bt.dom;) rt();
            tt = Bt.dom.nextSibling
          } else this.list.insertBefore(Bt.dom, tt);
        for (; tt;) rt()
      }
      moveSelection(tt) {
        if (this.selectedIndex < 0) return;
        let rt = Yt(this.view.state.field(Mt).diagnostics, this.items[tt].diagnostic);
        rt && this.view.dispatch({
          selection: {
            anchor: rt.from,
            head: rt.to
          },
          scrollIntoView: !0,
          effects: Ut.of(rt)
        })
      }
      static open(tt) {
        return new bt(tt)
      }
    }

    function mt(tt) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(tt)}</svg>')`
    }

    function yt(tt) {
      return mt(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${tt}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Ft = kt.h.baseTheme({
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
        backgroundImage: yt("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: yt("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: yt("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: yt("#66d")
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

    function pt(tt) {
      return "error" == tt ? 4 : "warning" == tt ? 3 : "info" == tt ? 2 : 1
    }

    function st(tt) {
      let rt = "hint",
        Bt = 1;
      for (let kt of tt) {
        let tt = pt(kt.severity);
        tt > Bt && (Bt = tt, rt = kt.severity)
      }
      return rt
    }
    kt.k;
    const Ct = [Mt, kt.h.dr.compute([Mt], (tt => {
      let {
        selected: rt,
        panel: Bt
      } = tt.field(Mt);
      return rt && Bt && rt.from != rt.to ? kt.c.set([it.range(rt.from, rt.to)]) : kt.c.none
    })), (0, kt.L)(Wt, {
      hideOn: Dt
    }), Ft]
  },
  54648: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Et,
      e: () => ft,
      h: () => tr
    });
    var kt = Bt(54607),
      St = Bt(54598),
      Nt = Bt(54618);
    const gt = "function" == typeof String.prototype.normalize ? tt => tt.normalize("NFKD") : tt => tt;
    class Lt {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.length,
          St = arguments.length > 4 ? arguments[4] : void 0,
          Nt = arguments.length > 5 ? arguments[5] : void 0;
        this.test = Nt, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = tt.iterRange(Bt, kt), this.bufferStart = Bt, this.normalize = St ? tt => St(gt(tt)) : gt, this.query = this.normalize(rt)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, St.S)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let tt = this.peek();
          if (tt < 0) return this.done = !0, this;
          let rt = (0, St.bb)(tt),
            Bt = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, St.T)(tt);
          let kt = this.normalize(rt);
          if (kt.length)
            for (let St = 0, Nt = Bt;; St++) {
              let tt = kt.charCodeAt(St),
                gt = this.match(tt, Nt, this.bufferPos + this.bufferStart);
              if (St == kt.length - 1) {
                if (gt) return this.value = gt, this;
                break
              }
              Nt == Bt && St < rt.length && rt.charCodeAt(St) == tt && Nt++
            }
        }
      }
      match(tt, rt, Bt) {
        let kt = null;
        for (let St = 0; St < this.matches.length; St += 2) {
          let rt = this.matches[St],
            Nt = !1;
          this.query.charCodeAt(rt) == tt && (rt == this.query.length - 1 ? kt = {
            from: this.matches[St + 1],
            to: Bt
          } : (this.matches[St]++, Nt = !0)), Nt || (this.matches.splice(St, 2), St -= 2)
        }
        return this.query.charCodeAt(0) == tt && (1 == this.query.length ? kt = {
          from: rt,
          to: Bt
        } : this.matches.push(1, rt)), kt && this.test && !this.test(kt.from, kt.to, this.buffer, this.bufferStart) && (kt = null), kt
      }
    }
    "undefined" != typeof Symbol && (Lt.prototype[Symbol.iterator] = function() {
      return this
    });
    const Yt = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Dt = "gm" + (null == /x/.unicode ? "" : "u");
    class dt {
      constructor(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.length;
        if (this.text = tt, this.to = St, this.curLine = "", this.done = !1, this.value = Yt, /\\[sWDnr]|\n|\r|\[\^/.test(rt)) return new Ut(tt, rt, Bt, kt, St);
        this.re = new RegExp(rt, Dt + ((null === Bt || void 0 === Bt ? void 0 : Bt.ignoreCase) ? "i" : "")), this.test = null === Bt || void 0 === Bt ? void 0 : Bt.test, this.iter = tt.iter();
        let Nt = tt.lineAt(kt);
        this.curLineStart = Nt.from, this.matchPos = Mt(tt, kt), this.getLine(this.curLineStart)
      }
      getLine(tt) {
        this.iter.next(tt), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let tt = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = tt;
          let rt = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (rt) {
            let Bt = this.curLineStart + rt.index,
              kt = Bt + rt[0].length;
            if (this.matchPos = Mt(this.text, kt + (Bt == kt ? 1 : 0)), Bt == this.curLineStart + this.curLine.length && this.nextLine(), (Bt < kt || Bt > this.value.to) && (!this.test || this.test(Bt, kt, rt))) return this.value = {
              from: Bt,
              to: kt,
              match: rt
            }, this;
            tt = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), tt = 0
          }
        }
      }
    }
    const xt = new WeakMap;
    class nt {
      constructor(tt, rt) {
        this.from = tt, this.text = rt
      }
      get to() {
        return this.from + this.text.length
      }
      static get(tt, rt, Bt) {
        let kt = xt.get(tt);
        if (!kt || kt.from >= Bt || kt.to <= rt) {
          let kt = new nt(rt, tt.sliceString(rt, Bt));
          return xt.set(tt, kt), kt
        }
        if (kt.from == rt && kt.to == Bt) return kt;
        let {
          text: St,
          from: Nt
        } = kt;
        return Nt > rt && (St = tt.sliceString(rt, Nt) + St, Nt = rt), kt.to < Bt && (St += tt.sliceString(kt.to, Bt)), xt.set(tt, new nt(Nt, St)), new nt(rt, St.slice(rt - Nt, Bt - Nt))
      }
    }
    class Ut {
      constructor(tt, rt, Bt, kt, St) {
        this.text = tt, this.to = St, this.done = !1, this.value = Yt, this.matchPos = Mt(tt, kt), this.re = new RegExp(rt, Dt + ((null === Bt || void 0 === Bt ? void 0 : Bt.ignoreCase) ? "i" : "")), this.test = null === Bt || void 0 === Bt ? void 0 : Bt.test, this.flat = nt.get(tt, kt, this.chunkEnd(kt + 5e3))
      }
      chunkEnd(tt) {
        return tt >= this.to ? this.to : this.text.lineAt(tt).to
      }
      next() {
        for (;;) {
          let tt = this.re.lastIndex = this.matchPos - this.flat.from,
            rt = this.re.exec(this.flat.text);
          if (rt && !rt[0] && rt.index == tt && (this.re.lastIndex = tt + 1, rt = this.re.exec(this.flat.text)), rt) {
            let tt = this.flat.from + rt.index,
              Bt = tt + rt[0].length;
            if ((this.flat.to >= this.to || rt.index + rt[0].length <= this.flat.text.length - 10) && (!this.test || this.test(tt, Bt, rt))) return this.value = {
              from: tt,
              to: Bt,
              match: rt
            }, this.matchPos = Mt(this.text, Bt + (tt == Bt ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = nt.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Mt(tt, rt) {
      if (rt >= tt.length) return rt;
      let Bt, kt = tt.lineAt(rt);
      for (; rt < kt.to && (Bt = kt.text.charCodeAt(rt - kt.from)) >= 56320 && Bt < 57344;) rt++;
      return rt
    }
    "undefined" != typeof Symbol && (dt.prototype[Symbol.iterator] = Ut.prototype[Symbol.iterator] = function() {
      return this
    });
    const it = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Wt = St.r.define({
        combine: tt => (0, St.U)(tt, it, {
          highlightWordAroundCursor: (tt, rt) => tt || rt,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function ft(tt) {
      let rt = [wt, Qt];
      return tt && rt.push(Wt.of(tt)), rt
    }
    const Kt = kt.c.mark({
        class: "cm-selectionMatch"
      }),
      Zt = kt.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function Xt(tt, rt, Bt, kt) {
      return (0 == Bt || tt(rt.sliceDoc(Bt - 1, Bt)) != St.j.Word) && (kt == rt.doc.length || tt(rt.sliceDoc(kt, kt + 1)) != St.j.Word)
    }
    const Qt = kt.o.fromClass(class {
        constructor(tt) {
          this.dr = this.getDeco(tt)
        }
        update(tt) {
          (tt.selectionSet || tt.docChanged || tt.viewportChanged) && (this.dr = this.getDeco(tt.view))
        }
        getDeco(tt) {
          let rt = tt.state.facet(Wt),
            {
              state: Bt
            } = tt,
            Nt = Bt.selection;
          if (Nt.Kn.length > 1) return kt.c.none;
          let gt, Yt = Nt.main,
            Dt = null;
          if (Yt.empty) {
            if (!rt.highlightWordAroundCursor) return kt.c.none;
            let tt = Bt.wordAt(Yt.head);
            if (!tt) return kt.c.none;
            Dt = Bt.charCategorizer(Yt.head), gt = Bt.sliceDoc(tt.from, tt.to)
          } else {
            let tt = Yt.to - Yt.from;
            if (tt < rt.minSelectionLength || tt > 200) return kt.c.none;
            if (rt.wholeWords) {
              if (gt = Bt.sliceDoc(Yt.from, Yt.to), Dt = Bt.charCategorizer(Yt.head), !Xt(Dt, Bt, Yt.from, Yt.to) || ! function(tt, rt, Bt, kt) {
                  return tt(rt.sliceDoc(Bt, Bt + 1)) == St.j.Word && tt(rt.sliceDoc(kt - 1, kt)) == St.j.Word
                }(Dt, Bt, Yt.from, Yt.to)) return kt.c.none
            } else if (gt = Bt.sliceDoc(Yt.from, Yt.to), !gt) return kt.c.none
          }
          let dt = [];
          for (let St of tt.Jrt) {
            let tt = new Lt(Bt.doc, gt, St.from, St.to);
            for (; !tt.next().done;) {
              let {
                from: St,
                to: Nt
              } = tt.value;
              if ((!Dt || Xt(Dt, Bt, St, Nt)) && (Yt.empty && St <= Yt.from && Nt >= Yt.to ? dt.push(Zt.range(St, Nt)) : (St >= Yt.to || Nt <= Yt.from) && dt.push(Kt.range(St, Nt)), dt.length > rt.maxMatches)) return kt.c.none
            }
          }
          return kt.c.set(dt)
        }
      }, {
        dr: tt => tt.dr
      }),
      wt = kt.h.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const ht = St.r.define({
      combine: tt => (0, St.U)(tt, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: tt => new rr(tt),
        scrollToMatch: tt => kt.h.scrollIntoView(tt)
      })
    });
    class Ot {
      constructor(tt) {
        this.search = tt.search, this.caseSensitive = !!tt.caseSensitive, this.literal = !!tt.literal, this.regexp = !!tt.regexp, this.replace = tt.replace || "", this.valid = !!this.search && (!this.regexp || function(tt) {
          try {
            return new RegExp(tt, Dt), !0
          } catch (rt) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!tt.wholeWord, this.test = tt.test
      }
      unquote(tt) {
        return this.literal ? tt : tt.replace(/\\([nrt\\])/g, ((tt, rt) => "n" == rt ? "\n" : "r" == rt ? "\r" : "t" == rt ? "\t" : "\\"))
      }
      eq(tt) {
        return this.search == tt.search && this.replace == tt.replace && this.caseSensitive == tt.caseSensitive && this.regexp == tt.regexp && this.wholeWord == tt.wholeWord && this.test == tt.test
      }
      create() {
        return this.regexp ? new Ft(this) : new ct(this)
      }
      getCursor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bt = arguments.length > 2 ? arguments[2] : void 0,
          kt = tt.doc ? tt : St.o.create({
            doc: tt
          });
        return null == Bt && (Bt = kt.doc.length), this.regexp ? bt(this, kt, rt, Bt) : Pt(this, kt, rt, Bt)
      }
    }
    class jt {
      constructor(tt) {
        this.spec = tt
      }
    }

    function Pt(tt, rt, Bt, kt) {
      let Nt;
      var gt, Yt;
      return tt.wholeWord && (gt = rt.doc, Yt = rt.charCategorizer(rt.selection.main.head), Nt = (tt, rt, Bt, kt) => ((kt > tt || kt + Bt.length < rt) && (kt = Math.max(0, tt - 2), Bt = gt.sliceString(kt, Math.min(gt.length, rt + 2))), (Yt(mt(Bt, tt - kt)) != St.j.Word || Yt(yt(Bt, tt - kt)) != St.j.Word) && (Yt(yt(Bt, rt - kt)) != St.j.Word || Yt(mt(Bt, rt - kt)) != St.j.Word))), tt.test && (Nt = function(tt, rt, Bt) {
        return (kt, St, Nt, gt) => {
          if (Bt && !Bt(kt, St, Nt, gt)) return !1;
          let Lt = kt >= gt && St <= gt + Nt.length ? Nt.slice(kt - gt, St - gt) : rt.doc.sliceString(kt, St);
          return tt(Lt, rt, kt, St)
        }
      }(tt.test, rt, Nt)), new Lt(rt.doc, tt.unquoted, Bt, kt, tt.caseSensitive ? void 0 : tt => tt.toLowerCase(), Nt)
    }
    class ct extends jt {
      constructor(tt) {
        super(tt)
      }
      nextMatch(tt, rt, Bt) {
        let kt = Pt(this.spec, tt, Bt, tt.doc.length).nextOverlapping();
        if (kt.done) {
          let Bt = Math.min(tt.doc.length, rt + this.spec.unquoted.length);
          kt = Pt(this.spec, tt, 0, Bt).nextOverlapping()
        }
        return kt.done || kt.value.from == rt && kt.value.to == Bt ? null : kt.value
      }
      prevMatchInRange(tt, rt, Bt) {
        for (let kt = Bt;;) {
          let Bt = Math.max(rt, kt - 1e4 - this.spec.unquoted.length),
            St = Pt(this.spec, tt, Bt, kt),
            Nt = null;
          for (; !St.nextOverlapping().done;) Nt = St.value;
          if (Nt) return Nt;
          if (Bt == rt) return null;
          kt -= 1e4
        }
      }
      prevMatch(tt, rt, Bt) {
        let kt = this.prevMatchInRange(tt, 0, rt);
        return kt || (kt = this.prevMatchInRange(tt, Math.max(0, Bt - this.spec.unquoted.length), tt.doc.length)), !kt || kt.from == rt && kt.to == Bt ? null : kt
      }
      getReplacement(tt) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(tt, rt) {
        let Bt = Pt(this.spec, tt, 0, tt.doc.length),
          kt = [];
        for (; !Bt.next().done;) {
          if (kt.length >= rt) return null;
          kt.push(Bt.value)
        }
        return kt
      }
      highlight(tt, rt, Bt, kt) {
        let St = Pt(this.spec, tt, Math.max(0, rt - this.spec.unquoted.length), Math.min(Bt + this.spec.unquoted.length, tt.doc.length));
        for (; !St.next().done;) kt(St.value.from, St.value.to)
      }
    }

    function bt(tt, rt, Bt, kt) {
      let Nt;
      var gt;
      return tt.wholeWord && (gt = rt.charCategorizer(rt.selection.main.head), Nt = (tt, rt, Bt) => !Bt[0].length || (gt(mt(Bt.input, Bt.index)) != St.j.Word || gt(yt(Bt.input, Bt.index)) != St.j.Word) && (gt(yt(Bt.input, Bt.index + Bt[0].length)) != St.j.Word || gt(mt(Bt.input, Bt.index + Bt[0].length)) != St.j.Word)), tt.test && (Nt = function(tt, rt, Bt) {
        return (kt, St, Nt) => (!Bt || Bt(kt, St, Nt)) && tt(Nt[0], rt, kt, St)
      }(tt.test, rt, Nt)), new dt(rt.doc, tt.search, {
        ignoreCase: !tt.caseSensitive,
        test: Nt
      }, Bt, kt)
    }

    function mt(tt, rt) {
      return tt.slice((0, St.Z)(tt, rt, !1), rt)
    }

    function yt(tt, rt) {
      return tt.slice(rt, (0, St.Z)(tt, rt))
    }
    class Ft extends jt {
      nextMatch(tt, rt, Bt) {
        let kt = bt(this.spec, tt, Bt, tt.doc.length).next();
        return kt.done && (kt = bt(this.spec, tt, 0, rt).next()), kt.done ? null : kt.value
      }
      prevMatchInRange(tt, rt, Bt) {
        for (let kt = 1;; kt++) {
          let St = Math.max(rt, Bt - 1e4 * kt),
            Nt = bt(this.spec, tt, St, Bt),
            gt = null;
          for (; !Nt.next().done;) gt = Nt.value;
          if (gt && (St == rt || gt.from > St + 10)) return gt;
          if (St == rt) return null
        }
      }
      prevMatch(tt, rt, Bt) {
        return this.prevMatchInRange(tt, 0, rt) || this.prevMatchInRange(tt, Bt, tt.doc.length)
      }
      getReplacement(tt) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((rt, Bt) => {
          if ("&" == Bt) return tt.match[0];
          if ("$" == Bt) return "$";
          for (let kt = Bt.length; kt > 0; kt--) {
            let rt = +Bt.slice(0, kt);
            if (rt > 0 && rt < tt.match.length) return tt.match[rt] + Bt.slice(kt)
          }
          return rt
        }))
      }
      matchAll(tt, rt) {
        let Bt = bt(this.spec, tt, 0, tt.doc.length),
          kt = [];
        for (; !Bt.next().done;) {
          if (kt.length >= rt) return null;
          kt.push(Bt.value)
        }
        return kt
      }
      highlight(tt, rt, Bt, kt) {
        let St = bt(this.spec, tt, Math.max(0, rt - 250), Math.min(Bt + 250, tt.doc.length));
        for (; !St.next().done;) kt(St.value.from, St.value.to)
      }
    }
    const pt = St.I.define(),
      st = St.I.define(),
      Ct = St.M.define({
        create: tt => new Vt(vt(tt).create(), null),
        update(tt, rt) {
          for (let Bt of rt.effects) Bt.is(pt) ? tt = new Vt(Bt.value.create(), tt.panel) : Bt.is(st) && (tt = new Vt(tt.query, Bt.value ? Ht : null));
          return tt
        },
        provide: tt => kt.eb.from(tt, (tt => tt.panel))
      });
    class Vt {
      constructor(tt, rt) {
        this.query = tt, this.panel = rt
      }
    }
    const Tt = kt.c.mark({
        class: "cm-searchMatch"
      }),
      ut = kt.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      Jt = kt.o.fromClass(class {
        constructor(tt) {
          this.view = tt, this.dr = this.highlight(tt.state.field(Ct))
        }
        update(tt) {
          let rt = tt.state.field(Ct);
          (rt != tt.startState.field(Ct) || tt.docChanged || tt.selectionSet || tt.viewportChanged) && (this.dr = this.highlight(rt))
        }
        highlight(tt) {
          let {
            query: rt,
            panel: Bt
          } = tt;
          if (!Bt || !rt.spec.valid) return kt.c.none;
          let {
            view: Nt
          } = this, gt = new St.B;
          for (let kt = 0, St = Nt.Jrt, Lt = St.length; kt < Lt; kt++) {
            let {
              from: tt,
              to: Bt
            } = St[kt];
            for (; kt < Lt - 1 && Bt > St[kt + 1].from - 500;) Bt = St[++kt].to;
            rt.highlight(Nt.state, tt, Bt, ((tt, rt) => {
              let Bt = Nt.state.selection.Kn.some((Bt => Bt.from == tt && Bt.to == rt));
              gt.add(tt, rt, Bt ? ut : Tt)
            }))
          }
          return gt.finish()
        }
      }, {
        dr: tt => tt.dr
      });

    function At(tt) {
      return rt => {
        let Bt = rt.state.field(Ct, !1);
        return Bt && Bt.query.spec.valid ? tt(rt, Bt) : Rt(rt)
      }
    }
    const qt = At(((tt, rt) => {
        let {
          query: Bt
        } = rt, {
          to: kt
        } = tt.state.selection.main, Nt = Bt.nextMatch(tt.state, kt, kt);
        if (!Nt) return !1;
        let gt = St.m.single(Nt.from, Nt.to),
          Lt = tt.state.facet(ht);
        return tt.dispatch({
          selection: gt,
          effects: [Nr(tt, Nt), Lt.scrollToMatch(gt.main, tt)],
          userEvent: "select.search"
        }), Gt(tt), !0
      })),
      zt = At(((tt, rt) => {
        let {
          query: Bt
        } = rt, {
          state: kt
        } = tt, {
          from: Nt
        } = kt.selection.main, gt = Bt.prevMatch(kt, Nt, Nt);
        if (!gt) return !1;
        let Lt = St.m.single(gt.from, gt.to),
          Yt = tt.state.facet(ht);
        return tt.dispatch({
          selection: Lt,
          effects: [Nr(tt, gt), Yt.scrollToMatch(Lt.main, tt)],
          userEvent: "select.search"
        }), Gt(tt), !0
      })),
      lt = At(((tt, rt) => {
        let {
          query: Bt
        } = rt, kt = Bt.matchAll(tt.state, 1e3);
        return !(!kt || !kt.length) && (tt.dispatch({
          selection: St.m.create(kt.map((tt => St.m.range(tt.from, tt.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      ot = At(((tt, rt) => {
        let {
          query: Bt
        } = rt, {
          state: Nt
        } = tt, {
          from: gt,
          to: Lt
        } = Nt.selection.main;
        if (Nt.readOnly) return !1;
        let Yt = Bt.nextMatch(Nt, gt, gt);
        if (!Yt) return !1;
        let Dt, dt, xt = Yt,
          nt = [],
          Ut = [];
        xt.from == gt && xt.to == Lt && (dt = Nt.toText(Bt.getReplacement(xt)), nt.push({
          from: xt.from,
          to: xt.to,
          insert: dt
        }), xt = Bt.nextMatch(Nt, xt.from, xt.to), Ut.push(kt.h.announce.of(Nt.phrase("replaced match on line $", Nt.doc.lineAt(gt).number) + ".")));
        let Mt = tt.state.changes(nt);
        return xt && (Dt = St.m.single(xt.from, xt.to).map(Mt), Ut.push(Nr(tt, xt)), Ut.push(Nt.facet(ht).scrollToMatch(Dt.main, tt))), tt.dispatch({
          changes: Mt,
          selection: Dt,
          effects: Ut,
          userEvent: "input.replace"
        }), !0
      })),
      et = At(((tt, rt) => {
        let {
          query: Bt
        } = rt;
        if (tt.state.readOnly) return !1;
        let St = Bt.matchAll(tt.state, 1e9).map((tt => {
          let {
            from: rt,
            to: kt
          } = tt;
          return {
            from: rt,
            to: kt,
            insert: Bt.getReplacement(tt)
          }
        }));
        if (!St.length) return !1;
        let Nt = tt.state.phrase("replaced $ matches", St.length) + ".";
        return tt.dispatch({
          changes: St,
          effects: kt.h.announce.of(Nt),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Ht(tt) {
      return tt.state.facet(ht).createPanel(tt)
    }

    function vt(tt, rt) {
      var Bt, kt, St, Nt, gt;
      let Lt = tt.selection.main,
        Yt = Lt.empty || Lt.to > Lt.from + 100 ? "" : tt.sliceDoc(Lt.from, Lt.to);
      if (rt && !Yt) return rt;
      let Dt = tt.facet(ht);
      return new Ot({
        search: (null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.literal) && void 0 !== Bt ? Bt : Dt.literal) ? Yt : Yt.replace(/\n/g, "\\n"),
        caseSensitive: null !== (kt = null === rt || void 0 === rt ? void 0 : rt.caseSensitive) && void 0 !== kt ? kt : Dt.caseSensitive,
        literal: null !== (St = null === rt || void 0 === rt ? void 0 : rt.literal) && void 0 !== St ? St : Dt.literal,
        regexp: null !== (Nt = null === rt || void 0 === rt ? void 0 : rt.regexp) && void 0 !== Nt ? Nt : Dt.regexp,
        wholeWord: null !== (gt = null === rt || void 0 === rt ? void 0 : rt.wholeWord) && void 0 !== gt ? gt : Dt.wholeWord
      })
    }

    function It(tt) {
      let rt = (0, kt.x)(tt, Ht);
      return rt && rt.dom.querySelector("[main-field]")
    }

    function Gt(tt) {
      let rt = It(tt);
      rt && rt == tt.root.activeElement && rt.select()
    }
    const Rt = tt => {
        let rt = tt.state.field(Ct, !1);
        if (rt && rt.panel) {
          let Bt = It(tt);
          if (Bt && Bt != tt.root.activeElement) {
            let kt = vt(tt.state, rt.query.spec);
            kt.valid && tt.dispatch({
              effects: pt.of(kt)
            }), Bt.focus(), Bt.select()
          }
        } else tt.dispatch({
          effects: [st.of(!0), rt ? pt.of(vt(tt.state, rt.query.spec)) : St.I.appendConfig.of(Lr)]
        });
        return !0
      },
      Et = tt => {
        let rt = tt.state.field(Ct, !1);
        if (!rt || !rt.panel) return !1;
        let Bt = (0, kt.x)(tt, Ht);
        return Bt && Bt.dom.contains(tt.root.activeElement) && tt.focus(), tt.dispatch({
          effects: st.of(!1)
        }), !0
      },
      tr = [{
        key: "Mod-f",
        run: Rt,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: qt,
        shift: zt,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: qt,
        shift: zt,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: Et,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt, kt = rt.selection;
          if (kt.Kn.length > 1 || kt.main.empty) return !1;
          let {
            from: Nt,
            to: gt
          } = kt.main, Yt = [], Dt = 0;
          for (let dt = new Lt(rt.doc, rt.sliceDoc(Nt, gt)); !dt.next().done;) {
            if (Yt.length > 1e3) return !1;
            dt.value.from == Nt && (Dt = Yt.length), Yt.push(St.m.range(dt.value.from, dt.value.to))
          }
          return Bt(rt.update({
            selection: St.m.create(Yt, Dt),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: tt => {
          let {
            state: rt
          } = tt, Bt = String(rt.doc.lineAt(tt.state.selection.main.head).number), {
            close: Nt,
            result: gt
          } = (0, kt.db)(tt, {
            label: rt.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Bt
            },
            focus: !0,
            submitLabel: rt.phrase("go")
          });
          return gt.then((Bt => {
            let gt = Bt && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Bt.elements.line.value);
            if (!gt) return void tt.dispatch({
              effects: Nt
            });
            let Lt = rt.doc.lineAt(rt.selection.main.head),
              [, Yt, Dt, dt, xt] = gt,
              nt = dt ? +dt.slice(1) : 0,
              Ut = Dt ? +Dt : Lt.number;
            if (Dt && xt) {
              let tt = Ut / 100;
              Yt && (tt = tt * ("-" == Yt ? -1 : 1) + Lt.number / rt.doc.lines), Ut = Math.round(rt.doc.lines * tt)
            } else Dt && Yt && (Ut = Ut * ("-" == Yt ? -1 : 1) + Lt.number);
            let Mt = rt.doc.line(Math.max(1, Math.min(rt.doc.lines, Ut))),
              it = St.m.cursor(Mt.from + Math.max(0, Math.min(nt, Mt.length)));
            tt.dispatch({
              effects: [Nt, kt.h.scrollIntoView(it.from, {
                y: "center"
              })],
              selection: it
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt, {
            Kn: Nt
          } = rt.selection;
          if (Nt.some((tt => tt.from === tt.to))) return (tt => {
            let {
              state: rt,
              dispatch: Bt
            } = tt, {
              selection: kt
            } = rt, Nt = St.m.create(kt.Kn.map((tt => rt.wordAt(tt.head) || St.m.cursor(tt.head))), kt.mainIndex);
            return !Nt.eq(kt) && (Bt(rt.update({
              selection: Nt
            })), !0)
          })({
            state: rt,
            dispatch: Bt
          });
          let gt = rt.sliceDoc(Nt[0].from, Nt[0].to);
          if (rt.selection.Kn.some((tt => rt.sliceDoc(tt.from, tt.to) != gt))) return !1;
          let Yt = function(tt, rt) {
            let {
              main: Bt,
              Kn: kt
            } = tt.selection, St = tt.wordAt(Bt.head), Nt = St && St.from == Bt.from && St.to == Bt.to;
            for (let gt = !1, Yt = new Lt(tt.doc, rt, kt[kt.length - 1].to);;) {
              if (Yt.next(), !Yt.done) {
                if (gt && kt.some((tt => tt.from == Yt.value.from))) continue;
                if (Nt) {
                  let rt = tt.wordAt(Yt.value.from);
                  if (!rt || rt.from != Yt.value.from || rt.to != Yt.value.to) continue
                }
                return Yt.value
              }
              if (gt) return null;
              Yt = new Lt(tt.doc, rt, 0, Math.max(0, kt[kt.length - 1].from - 1)), gt = !0
            }
          }(rt, gt);
          return !!Yt && (Bt(rt.update({
            selection: rt.selection.addRange(St.m.range(Yt.from, Yt.to), !1),
            effects: kt.h.scrollIntoView(Yt.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class rr {
      constructor(tt) {
        this.view = tt;
        let rt = this.query = tt.state.field(Ct).query.spec;

        function Bt(tt, rt, Bt) {
          return (0, Nt.d)("button", {
            class: "cm-button",
            name: tt,
            onclick: rt,
            type: "button"
          }, Bt)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, Nt.d)("input", {
          value: rt.search,
          placeholder: Br(tt, "Find"),
          "aria-label": Br(tt, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, Nt.d)("input", {
          value: rt.replace,
          placeholder: Br(tt, "Replace"),
          "aria-label": Br(tt, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, Nt.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: rt.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, Nt.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: rt.regexp,
          onchange: this.commit
        }), this.wordField = (0, Nt.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: rt.wholeWord,
          onchange: this.commit
        }), this.dom = (0, Nt.d)("div", {
          onkeydown: tt => this.keydown(tt),
          class: "cm-search"
        }, [this.searchField, Bt("next", (() => qt(tt)), [Br(tt, "next")]), Bt("prev", (() => zt(tt)), [Br(tt, "previous")]), Bt("select", (() => lt(tt)), [Br(tt, "all")]), (0, Nt.d)("label", null, [this.caseField, Br(tt, "match case")]), (0, Nt.d)("label", null, [this.reField, Br(tt, "regexp")]), (0, Nt.d)("label", null, [this.wordField, Br(tt, "by word")]), ...tt.state.readOnly ? [] : [(0, Nt.d)("br"), this.replaceField, Bt("replace", (() => ot(tt)), [Br(tt, "replace")]), Bt("replaceAll", (() => et(tt)), [Br(tt, "replace all")])], (0, Nt.d)("button", {
          name: "close",
          onclick: () => Et(tt),
          "aria-label": Br(tt, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let tt = new Ot({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        tt.eq(this.query) || (this.query = tt, this.view.dispatch({
          effects: pt.of(tt)
        }))
      }
      keydown(tt) {
        (0, kt.cb)(this.view, tt, "search-panel") ? tt.preventDefault(): 13 == tt.keyCode && tt.target == this.searchField ? (tt.preventDefault(), (tt.shiftKey ? zt : qt)(this.view)) : 13 == tt.keyCode && tt.target == this.replaceField && (tt.preventDefault(), ot(this.view))
      }
      update(tt) {
        for (let rt of tt.transactions)
          for (let tt of rt.effects) tt.is(pt) && !tt.value.eq(this.query) && this.setQuery(tt.value)
      }
      setQuery(tt) {
        this.query = tt, this.searchField.value = tt.search, this.replaceField.value = tt.replace, this.caseField.checked = tt.caseSensitive, this.reField.checked = tt.regexp, this.wordField.checked = tt.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(ht).top
      }
    }

    function Br(tt, rt) {
      return tt.state.phrase(rt)
    }
    const kr = 30,
      Sr = /[\s\.,:;?!]/;

    function Nr(tt, rt) {
      let {
        from: Bt,
        to: St
      } = rt, Nt = tt.state.doc.lineAt(Bt), gt = tt.state.doc.lineAt(St).to, Lt = Math.max(Nt.from, Bt - kr), Yt = Math.min(gt, St + kr), Dt = tt.state.sliceDoc(Lt, Yt);
      if (Lt != Nt.from)
        for (let kt = 0; kt < kr; kt++)
          if (!Sr.test(Dt[kt + 1]) && Sr.test(Dt[kt])) {
            Dt = Dt.slice(kt);
            break
          } if (Yt != gt)
        for (let kt = Dt.length - 1; kt > Dt.length - kr; kt--)
          if (!Sr.test(Dt[kt - 1]) && Sr.test(Dt[kt])) {
            Dt = Dt.slice(0, kt);
            break
          } return kt.h.announce.of(`${tt.state.phrase("current match")}. ${Dt} ${tt.state.phrase("on line")} ${Nt.number}.`)
    }
    const gr = kt.h.baseTheme({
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
      Lr = [Ct, St.y.low(Jt), gr]
  },
  54607: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Ft,
      g: () => dr,
      h: () => cS,
      k: () => Lg,
      o: () => Gr,
      r: () => mt,
      t: () => yN,
      u: () => RS,
      w: () => LN,
      x: () => RN,
      A: () => vN,
      E: () => ng,
      G: () => ZN,
      F: () => Fg,
      K: () => iN,
      L: () => HN,
      P: () => CS,
      T: () => cg,
      X: () => er,
      Z: () => hN,
      ab: () => cN,
      cb: () => uS,
      db: () => kg,
      eb: () => Bg,
      hb: () => AN
    });
    for (var kt = Bt(54598), St = Bt(54615), Nt = {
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
      }, gt = {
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
      }, Lt = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Yt = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Dt = 0; Dt < 10; Dt++) Nt[48 + Dt] = Nt[96 + Dt] = String(Dt);
    for (Dt = 1; Dt <= 24; Dt++) Nt[Dt + 111] = "F" + Dt;
    for (Dt = 65; Dt <= 90; Dt++) Nt[Dt] = String.fromCharCode(Dt + 32), gt[Dt] = String.fromCharCode(Dt);
    for (var dt in Nt) gt.hasOwnProperty(dt) || (gt[dt] = Nt[dt]);
    var xt = Bt(54618);
    let nt = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Ut = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Mt = /Edge\/(\d+)/.exec(nt.userAgent),
      it = /MSIE \d/.test(nt.userAgent),
      Wt = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(nt.userAgent),
      ft = !!(it || Wt || Mt),
      Kt = !ft && /gecko\/(\d+)/i.test(nt.userAgent),
      Zt = !ft && /Chrome\/(\d+)/.exec(nt.userAgent),
      Xt = "webkitFontSmoothing" in Ut.documentElement.style,
      Qt = !ft && /Apple Computer/.test(nt.vendor),
      wt = Qt && (/Mobile\/\w+/.test(nt.userAgent) || nt.maxTouchPoints > 2);
    var ht = {
      mac: wt || /Mac/.test(nt.platform),
      windows: /Win/.test(nt.platform),
      linux: /Linux|X11/.test(nt.platform),
      ie: ft,
      ie_version: it ? Ut.documentMode || 6 : Wt ? +Wt[1] : Mt ? +Mt[1] : 0,
      gecko: Kt,
      gecko_version: Kt ? +(/Firefox\/(\d+)/.exec(nt.userAgent) || [0, 0])[1] : 0,
      chrome: !!Zt,
      chrome_version: Zt ? +Zt[1] : 0,
      ios: wt,
      android: /Android\b/.test(nt.userAgent),
      webkit: Xt,
      webkit_version: Xt ? +(/\bAppleWebKit\/(\d+)/.exec(nt.userAgent) || [0, 0])[1] : 0,
      safari: Qt,
      safari_version: Qt ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(nt.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Ut.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Ot(tt, rt) {
      for (let Bt in tt) "class" == Bt && rt.class ? rt.class += " " + tt.class : "style" == Bt && rt.style ? rt.style += ";" + tt.style : rt[Bt] = tt[Bt];
      return rt
    }
    const jt = Object.create(null);

    function Pt(tt, rt, Bt) {
      if (tt == rt) return !0;
      tt || (tt = jt), rt || (rt = jt);
      let kt = Object.keys(tt),
        St = Object.keys(rt);
      if (kt.length - (Bt && kt.indexOf(Bt) > -1 ? 1 : 0) != St.length - (Bt && St.indexOf(Bt) > -1 ? 1 : 0)) return !1;
      for (let Nt of kt)
        if (Nt != Bt && (-1 == St.indexOf(Nt) || tt[Nt] !== rt[Nt])) return !1;
      return !0
    }

    function ct(tt, rt, Bt) {
      let kt = !1;
      if (rt)
        for (let St in rt) Bt && St in Bt || (kt = !0, "style" == St ? tt.style.cssText = "" : tt.removeAttribute(St));
      if (Bt)
        for (let St in Bt) rt && rt[St] == Bt[St] || (kt = !0, "style" == St ? tt.style.cssText = Bt[St] : tt.setAttribute(St, Bt[St]));
      return kt
    }

    function bt(tt) {
      let rt = Object.create(null);
      for (let Bt = 0; Bt < tt.attributes.length; Bt++) {
        let kt = tt.attributes[Bt];
        rt[kt.name] = kt.value
      }
      return rt
    }
    class mt {
      eq(tt) {
        return !1
      }
      updateDOM(tt, rt, Bt) {
        return !1
      }
      compare(tt) {
        return this == tt || this.constructor == tt.constructor && this.eq(tt)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(tt) {
        return !0
      }
      coordsAt(tt, rt, Bt) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(tt) {}
    }
    var yt = function(tt) {
      return tt[tt.Text = 0] = "Text", tt[tt.WidgetBefore = 1] = "WidgetBefore", tt[tt.WidgetAfter = 2] = "WidgetAfter", tt[tt.WidgetRange = 3] = "WidgetRange", tt
    }(yt || (yt = {}));
    class Ft extends kt.H {
      constructor(tt, rt, Bt, kt) {
        super(), this.startSide = tt, this.endSide = rt, this.widget = Bt, this.spec = kt
      }
      get heightRelevant() {
        return !1
      }
      static mark(tt) {
        return new pt(tt)
      }
      static widget(tt) {
        let rt = Math.max(-1e4, Math.min(1e4, tt.side || 0)),
          Bt = !!tt.block;
        return rt += Bt && !tt.inlineOrder ? rt > 0 ? 3e8 : -4e8 : rt > 0 ? 1e8 : -1e8, new Ct(tt, rt, rt, Bt, tt.widget || null, !1)
      }
      static replace(tt) {
        let rt, Bt, kt = !!tt.block;
        if (tt.isBlockGap) rt = -5e8, Bt = 4e8;
        else {
          let {
            start: St,
            end: Nt
          } = Vt(tt, kt);
          rt = (St ? kt ? -3e8 : -1 : 5e8) - 1, Bt = 1 + (Nt ? kt ? 2e8 : 1 : -6e8)
        }
        return new Ct(tt, rt, Bt, kt, tt.widget || null, !0)
      }
      static line(tt) {
        return new st(tt)
      }
      static set(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kt.F.of(tt, rt)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Ft.none = kt.F.empty;
    class pt extends Ft {
      constructor(tt) {
        let {
          start: rt,
          end: Bt
        } = Vt(tt);
        super(rt ? -1 : 5e8, Bt ? 1 : -6e8, null, tt), this.tagName = tt.tagName || "span", this.attrs = tt.class && tt.attributes ? Ot(tt.attributes, {
          class: tt.class
        }) : tt.class ? {
          class: tt.class
        } : tt.attributes || jt
      }
      eq(tt) {
        return this == tt || tt instanceof pt && this.tagName == tt.tagName && Pt(this.attrs, tt.attrs)
      }
      range(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        if (tt >= rt) throw new RangeError("Mark decorations may not be empty");
        return super.range(tt, rt)
      }
    }
    pt.prototype.point = !1;
    class st extends Ft {
      constructor(tt) {
        super(-2e8, -2e8, null, tt)
      }
      eq(tt) {
        return tt instanceof st && this.spec.class == tt.spec.class && Pt(this.spec.attributes, tt.spec.attributes)
      }
      range(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        if (rt != tt) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(tt, rt)
      }
    }
    st.prototype.mapMode = kt.v.TrackBefore, st.prototype.point = !0;
    class Ct extends Ft {
      constructor(tt, rt, Bt, St, Nt, gt) {
        super(rt, Bt, Nt, tt), this.block = St, this.isReplace = gt, this.mapMode = St ? rt <= 0 ? kt.v.TrackBefore : kt.v.TrackAfter : kt.v.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? yt.WidgetRange : this.startSide <= 0 ? yt.WidgetBefore : yt.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(tt) {
        return tt instanceof Ct && (rt = this.widget, Bt = tt.widget, rt == Bt || !!(rt && Bt && rt.compare(Bt))) && this.block == tt.block && this.startSide == tt.startSide && this.endSide == tt.endSide;
        var rt, Bt
      }
      range(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        if (this.isReplace && (tt > rt || tt == rt && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && rt != tt) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(tt, rt)
      }
    }

    function Vt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Bt,
          inclusiveEnd: kt
        } = tt;
      return null == Bt && (Bt = tt.inclusive), null == kt && (kt = tt.inclusive), {
        start: null !== Bt && void 0 !== Bt ? Bt : rt,
        end: null !== kt && void 0 !== kt ? kt : rt
      }
    }

    function Tt(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        St = Bt.length - 1;
      St >= 0 && Bt[St] + kt >= tt ? Bt[St] = Math.max(Bt[St], rt) : Bt.push(tt, rt)
    }
    Ct.prototype.point = !0;
    class ut extends kt.H {
      constructor(tt, rt) {
        super(), this.tagName = tt, this.attributes = rt
      }
      eq(tt) {
        return tt == this || tt instanceof ut && this.tagName == tt.tagName && Pt(this.attributes, tt.attributes)
      }
      static create(tt) {
        return new ut(tt.tagName, tt.attributes || jt)
      }
      static set(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kt.F.of(tt, rt)
      }
    }

    function Jt(tt) {
      let rt;
      return rt = 11 == tt.nodeType ? tt.getSelection ? tt : tt.ownerDocument : tt, rt.getSelection()
    }

    function At(tt, rt) {
      return !!rt && (tt == rt || tt.contains(1 != rt.nodeType ? rt.parentNode : rt))
    }

    function qt(tt, rt) {
      if (!rt.anchorNode) return !1;
      try {
        return At(tt, rt.anchorNode)
      } catch (Bt) {
        return !1
      }
    }

    function zt(tt) {
      return 3 == tt.nodeType ? Sr(tt, 0, tt.nodeValue.length).getClientRects() : 1 == tt.nodeType ? tt.getClientRects() : []
    }

    function lt(tt, rt, Bt, kt) {
      return !!Bt && (Ht(tt, rt, Bt, kt, -1) || Ht(tt, rt, Bt, kt, 1))
    }

    function ot(tt) {
      for (var rt = 0;; rt++)
        if (!(tt = tt.previousSibling)) return rt
    }

    function et(tt) {
      return 1 == tt.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(tt.nodeName)
    }

    function Ht(tt, rt, Bt, kt, St) {
      for (;;) {
        if (tt == Bt && rt == kt) return !0;
        if (rt == (St < 0 ? 0 : vt(tt))) {
          if ("DIV" == tt.nodeName) return !1;
          let Bt = tt.parentNode;
          if (!Bt || 1 != Bt.nodeType) return !1;
          rt = ot(tt) + (St < 0 ? 0 : 1), tt = Bt
        } else {
          if (1 != tt.nodeType) return !1;
          if (1 == (tt = tt.childNodes[rt + (St < 0 ? -1 : 0)]).nodeType && "false" == tt.contentEditable) return !1;
          rt = St < 0 ? vt(tt) : 0
        }
      }
    }

    function vt(tt) {
      return 3 == tt.nodeType ? tt.nodeValue.length : tt.childNodes.length
    }

    function It(tt, rt) {
      let Bt = rt ? tt.left : tt.right;
      return {
        left: Bt,
        right: Bt,
        top: tt.top,
        bottom: tt.bottom
      }
    }

    function Gt(tt) {
      let rt = tt.visualViewport;
      return rt ? {
        left: 0,
        right: rt.width,
        top: 0,
        bottom: rt.height
      } : {
        left: 0,
        right: tt.innerWidth,
        top: 0,
        bottom: tt.innerHeight
      }
    }

    function Rt(tt, rt) {
      let Bt = rt.width / tt.offsetWidth,
        kt = rt.height / tt.offsetHeight;
      return (Bt > .995 && Bt < 1.005 || !isFinite(Bt) || Math.abs(rt.width - tt.offsetWidth) < 1) && (Bt = 1), (kt > .995 && kt < 1.005 || !isFinite(kt) || Math.abs(rt.height - tt.offsetHeight) < 1) && (kt = 1), {
        scaleX: Bt,
        scaleY: kt
      }
    }

    function Et(tt) {
      let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Bt = tt.ownerDocument,
        kt = null,
        St = null;
      for (let Nt = tt.parentNode; Nt && (Nt != Bt.body && (rt && !kt || !St));)
        if (1 == Nt.nodeType) !St && Nt.scrollHeight > Nt.clientHeight && (St = Nt), rt && !kt && Nt.scrollWidth > Nt.clientWidth && (kt = Nt), Nt = Nt.assignedSlot || Nt.parentNode;
        else {
          if (11 != Nt.nodeType) break;
          Nt = Nt.host
        } return {
        x: kt,
        y: St
      }
    }
    ut.prototype.startSide = ut.prototype.endSide = -1;
    class tr {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(tt) {
        return this.anchorNode == tt.anchorNode && this.anchorOffset == tt.anchorOffset && this.focusNode == tt.focusNode && this.focusOffset == tt.focusOffset
      }
      setRange(tt) {
        let {
          anchorNode: rt,
          focusNode: Bt
        } = tt;
        this.set(rt, Math.min(tt.anchorOffset, rt ? vt(rt) : 0), Bt, Math.min(tt.focusOffset, Bt ? vt(Bt) : 0))
      }
      set(tt, rt, Bt, kt) {
        this.anchorNode = tt, this.anchorOffset = rt, this.focusNode = Bt, this.focusOffset = kt
      }
    }
    let rr, Br = null;

    function kr(tt) {
      if (tt.setActive) return tt.setActive();
      if (Br) return tt.focus(Br);
      let rt = [];
      for (let Bt = tt; Bt && (rt.push(Bt, Bt.scrollTop, Bt.scrollLeft), Bt != Bt.ownerDocument); Bt = Bt.parentNode);
      if (tt.focus(null == Br ? {
          get preventScroll() {
            return Br = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !Br) {
        Br = !1;
        for (let tt = 0; tt < rt.length;) {
          let Bt = rt[tt++],
            kt = rt[tt++],
            St = rt[tt++];
          Bt.scrollTop != kt && (Bt.scrollTop = kt), Bt.scrollLeft != St && (Bt.scrollLeft = St)
        }
      }
    }

    function Sr(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rt,
        kt = rr || (rr = document.createRange());
      return kt.setEnd(tt, Bt), kt.setStart(tt, rt), kt
    }

    function Nr(tt, rt, Bt, kt) {
      let St = {
        key: rt,
        code: rt,
        keyCode: Bt,
        which: Bt,
        cancelable: !0
      };
      kt && ({
        altKey: St.altKey,
        ctrlKey: St.ctrlKey,
        shiftKey: St.shiftKey,
        metaKey: St.metaKey
      } = kt);
      let Nt = new KeyboardEvent("keydown", St);
      Nt.synthetic = !0, tt.dispatchEvent(Nt);
      let gt = new KeyboardEvent("keyup", St);
      return gt.synthetic = !0, tt.dispatchEvent(gt), Nt.defaultPrevented || gt.defaultPrevented
    }

    function gr(tt) {
      return tt instanceof Window ? tt.pageYOffset > Math.max(0, tt.document.documentElement.scrollHeight - tt.innerHeight - 4) : tt.scrollTop > Math.max(1, tt.scrollHeight - tt.clientHeight - 4)
    }

    function Lr(tt, rt) {
      for (let Bt = tt, kt = rt;;) {
        if (3 == Bt.nodeType && kt > 0) return {
          node: Bt,
          offset: kt
        };
        if (1 == Bt.nodeType && kt > 0) {
          if ("false" == Bt.contentEditable) return null;
          Bt = Bt.childNodes[kt - 1], kt = vt(Bt)
        } else {
          if (!Bt.parentNode || et(Bt)) return null;
          kt = ot(Bt), Bt = Bt.parentNode
        }
      }
    }

    function Yr(tt, rt) {
      for (let Bt = tt, kt = rt;;) {
        if (3 == Bt.nodeType && kt < Bt.nodeValue.length) return {
          node: Bt,
          offset: kt
        };
        if (1 == Bt.nodeType && kt < Bt.childNodes.length) {
          if ("false" == Bt.contentEditable) return null;
          Bt = Bt.childNodes[kt], kt = 0
        } else {
          if (!Bt.parentNode || et(Bt)) return null;
          kt = ot(Bt) + 1, Bt = Bt.parentNode
        }
      }
    }
    ht.safari && ht.safari_version >= 26 && (Br = !1);
    class Dr {
      constructor(tt, rt) {
        let Bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = tt, this.offset = rt, this.precise = Bt
      }
      static before(tt, rt) {
        return new Dr(tt.parentNode, ot(tt), rt)
      }
      static after(tt, rt) {
        return new Dr(tt.parentNode, ot(tt) + 1, rt)
      }
    }
    var dr = function(tt) {
      return tt[tt.LTR = 0] = "LTR", tt[tt.RTL = 1] = "RTL", tt
    }(dr || (dr = {}));
    const xr = dr.LTR,
      nr = dr.RTL;

    function Ur(tt) {
      let rt = [];
      for (let Bt = 0; Bt < tt.length; Bt++) rt.push(1 << +tt[Bt]);
      return rt
    }
    const Mr = Ur("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      ir = Ur("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      Wr = Object.create(null),
      fr = [];
    for (let pg of ["()", "[]", "{}"]) {
      let tt = pg.charCodeAt(0),
        rt = pg.charCodeAt(1);
      Wr[tt] = rt, Wr[rt] = -tt
    }

    function Kr(tt) {
      return tt <= 247 ? Mr[tt] : 1424 <= tt && tt <= 1524 ? 2 : 1536 <= tt && tt <= 1785 ? ir[tt - 1536] : 1774 <= tt && tt <= 2220 ? 4 : 8192 <= tt && tt <= 8204 ? 256 : 64336 <= tt && tt <= 65023 ? 4 : 1
    }
    const Zr = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Xr {
      get dir() {
        return this.level % 2 ? nr : xr
      }
      constructor(tt, rt, Bt) {
        this.from = tt, this.to = rt, this.level = Bt
      }
      side(tt, rt) {
        return this.dir == rt == tt ? this.to : this.from
      }
      forward(tt, rt) {
        return tt == (this.dir == rt)
      }
      static find(tt, rt, Bt, kt) {
        let St = -1;
        for (let Nt = 0; Nt < tt.length; Nt++) {
          let gt = tt[Nt];
          if (gt.from <= rt && gt.to >= rt) {
            if (gt.level == Bt) return Nt;
            (St < 0 || (0 != kt ? kt < 0 ? gt.from < rt : gt.to > rt : tt[St].level > gt.level)) && (St = Nt)
          }
        }
        if (St < 0) throw new RangeError("Index out of range");
        return St
      }
    }

    function Qr(tt, rt) {
      if (tt.length != rt.length) return !1;
      for (let Bt = 0; Bt < tt.length; Bt++) {
        let kt = tt[Bt],
          St = rt[Bt];
        if (kt.from != St.from || kt.to != St.to || kt.direction != St.direction || !Qr(kt.inner, St.inner)) return !1
      }
      return !0
    }
    const wr = [];

    function hr(tt, rt, Bt, kt, St, Nt, gt) {
      let Lt = kt % 2 ? 2 : 1;
      if (kt % 2 == St % 2)
        for (let Yt = rt, Dt = 0; Yt < Bt;) {
          let rt = !0,
            dt = !1;
          if (Dt == Nt.length || Yt < Nt[Dt].from) {
            let tt = wr[Yt];
            tt != Lt && (rt = !1, dt = 16 == tt)
          }
          let xt = rt || 1 != Lt ? null : [],
            nt = rt ? kt : kt + 1,
            Ut = Yt;
          tt: for (;;)
            if (Dt < Nt.length && Ut == Nt[Dt].from) {
              if (dt) break tt;
              let Mt = Nt[Dt];
              if (!rt)
                for (let tt = Mt.to, rt = Dt + 1;;) {
                  if (tt == Bt) break tt;
                  if (!(rt < Nt.length && Nt[rt].from == tt)) {
                    if (wr[tt] == Lt) break tt;
                    break
                  }
                  tt = Nt[rt++].to
                }
              if (Dt++, xt) xt.push(Mt);
              else {
                Mt.from > Yt && gt.push(new Xr(Yt, Mt.from, nt)), Or(tt, Mt.direction == xr != !(nt % 2) ? kt + 1 : kt, St, Mt.inner, Mt.from, Mt.to, gt), Yt = Mt.to
              }
              Ut = Mt.to
            } else {
              if (Ut == Bt || (rt ? wr[Ut] != Lt : wr[Ut] == Lt)) break;
              Ut++
            } xt ? hr(tt, Yt, Ut, kt + 1, St, xt, gt) : Yt < Ut && gt.push(new Xr(Yt, Ut, nt)), Yt = Ut
        } else
          for (let Yt = Bt, Dt = Nt.length; Yt > rt;) {
            let Bt = !0,
              dt = !1;
            if (!Dt || Yt > Nt[Dt - 1].to) {
              let tt = wr[Yt - 1];
              tt != Lt && (Bt = !1, dt = 16 == tt)
            }
            let xt = Bt || 1 != Lt ? null : [],
              nt = Bt ? kt : kt + 1,
              Ut = Yt;
            tt: for (;;)
              if (Dt && Ut == Nt[Dt - 1].to) {
                if (dt) break tt;
                let Mt = Nt[--Dt];
                if (!Bt)
                  for (let tt = Mt.from, Bt = Dt;;) {
                    if (tt == rt) break tt;
                    if (!Bt || Nt[Bt - 1].to != tt) {
                      if (wr[tt - 1] == Lt) break tt;
                      break
                    }
                    tt = Nt[--Bt].from
                  }
                if (xt) xt.push(Mt);
                else {
                  Mt.to < Yt && gt.push(new Xr(Mt.to, Yt, nt)), Or(tt, Mt.direction == xr != !(nt % 2) ? kt + 1 : kt, St, Mt.inner, Mt.from, Mt.to, gt), Yt = Mt.from
                }
                Ut = Mt.from
              } else {
                if (Ut == rt || (Bt ? wr[Ut - 1] != Lt : wr[Ut - 1] == Lt)) break;
                Ut--
              } xt ? hr(tt, Ut, Yt, kt + 1, St, xt, gt) : Ut < Yt && gt.push(new Xr(Ut, Yt, nt)), Yt = Ut
          }
    }

    function Or(tt, rt, Bt, kt, St, Nt, gt) {
      let Lt = rt % 2 ? 2 : 1;
      ! function(tt, rt, Bt, kt, St) {
        for (let Nt = 0; Nt <= kt.length; Nt++) {
          let gt = Nt ? kt[Nt - 1].to : rt,
            Lt = Nt < kt.length ? kt[Nt].from : Bt,
            Yt = Nt ? 256 : St;
          for (let rt = gt, Bt = Yt, kt = Yt; rt < Lt; rt++) {
            let St = Kr(tt.charCodeAt(rt));
            512 == St ? St = Bt : 8 == St && 4 == kt && (St = 16), wr[rt] = 4 == St ? 2 : St, 7 & St && (kt = St), Bt = St
          }
          for (let tt = gt, rt = Yt, kt = Yt; tt < Lt; tt++) {
            let St = wr[tt];
            if (128 == St) tt < Lt - 1 && rt == wr[tt + 1] && 24 & rt ? St = wr[tt] = rt : wr[tt] = 256;
            else if (64 == St) {
              let St = tt + 1;
              for (; St < Lt && 64 == wr[St];) St++;
              let Nt = tt && 8 == rt || St < Bt && 8 == wr[St] ? 1 == kt ? 1 : 8 : 256;
              for (let rt = tt; rt < St; rt++) wr[rt] = Nt;
              tt = St - 1
            } else 8 == St && 1 == kt && (wr[tt] = 1);
            rt = St, 7 & St && (kt = St)
          }
        }
      }(tt, St, Nt, kt, Lt),
      function(tt, rt, Bt, kt, St) {
        let Nt = 1 == St ? 2 : 1;
        for (let gt = 0, Lt = 0, Yt = 0; gt <= kt.length; gt++) {
          let Dt = gt ? kt[gt - 1].to : rt,
            dt = gt < kt.length ? kt[gt].from : Bt;
          for (let rt, Bt, kt, gt = Dt; gt < dt; gt++)
            if (Bt = Wr[rt = tt.charCodeAt(gt)])
              if (Bt < 0) {
                for (let tt = Lt - 3; tt >= 0; tt -= 3)
                  if (fr[tt + 1] == -Bt) {
                    let rt = fr[tt + 2],
                      Bt = 2 & rt ? St : 4 & rt ? 1 & rt ? Nt : St : 0;
                    Bt && (wr[gt] = wr[fr[tt]] = Bt), Lt = tt;
                    break
                  }
              } else {
                if (189 == fr.length) break;
                fr[Lt++] = gt, fr[Lt++] = rt, fr[Lt++] = Yt
              }
          else if (2 == (kt = wr[gt]) || 1 == kt) {
            let tt = kt == St;
            Yt = tt ? 0 : 1;
            for (let rt = Lt - 3; rt >= 0; rt -= 3) {
              let Bt = fr[rt + 2];
              if (2 & Bt) break;
              if (tt) fr[rt + 2] |= 2;
              else {
                if (4 & Bt) break;
                fr[rt + 2] |= 4
              }
            }
          }
        }
      }(tt, St, Nt, kt, Lt),
      function(tt, rt, Bt, kt) {
        for (let St = 0, Nt = kt; St <= Bt.length; St++) {
          let gt = St ? Bt[St - 1].to : tt,
            Lt = St < Bt.length ? Bt[St].from : rt;
          for (let Yt = gt; Yt < Lt;) {
            let gt = wr[Yt];
            if (256 == gt) {
              let gt = Yt + 1;
              for (;;)
                if (gt == Lt) {
                  if (St == Bt.length) break;
                  gt = Bt[St++].to, Lt = St < Bt.length ? Bt[St].from : rt
                } else {
                  if (256 != wr[gt]) break;
                  gt++
                } let Dt = 1 == Nt,
                dt = Dt == (1 == (gt < rt ? wr[gt] : kt)) ? Dt ? 1 : 2 : kt;
              for (let rt = gt, kt = St, Nt = kt ? Bt[kt - 1].to : tt; rt > Yt;) rt == Nt && (rt = Bt[--kt].from, Nt = kt ? Bt[kt - 1].to : tt), wr[--rt] = dt;
              Yt = gt
            } else Nt = gt, Yt++
          }
        }
      }(St, Nt, kt, Lt), hr(tt, St, Nt, rt, Bt, kt, gt)
    }

    function jr(tt, rt, Bt) {
      if (!tt) return [new Xr(0, 0, rt == nr ? 1 : 0)];
      if (rt == xr && !Bt.length && !Zr.test(tt)) return Pr(tt.length);
      if (Bt.length)
        for (; tt.length > wr.length;) wr[wr.length] = 256;
      let kt = [],
        St = rt == xr ? 0 : 1;
      return Or(tt, St, St, Bt, 0, tt.length, kt), kt
    }

    function Pr(tt) {
      return [new Xr(0, tt, 0)]
    }
    let cr = "";

    function br(tt, rt, Bt, St, Nt) {
      var gt;
      let Lt = St.head - tt.from,
        Yt = Xr.find(rt, Lt, null !== (gt = St.bidiLevel) && void 0 !== gt ? gt : -1, St.assoc),
        Dt = rt[Yt],
        dt = Dt.side(Nt, Bt);
      if (Lt == dt) {
        let tt = Yt += Nt ? 1 : -1;
        if (tt < 0 || tt >= rt.length) return null;
        Dt = rt[Yt = tt], Lt = Dt.side(!Nt, Bt), dt = Dt.side(Nt, Bt)
      }
      let xt = (0, kt.Z)(tt.text, Lt, Dt.forward(Nt, Bt));
      (xt < Dt.from || xt > Dt.to) && (xt = dt), cr = tt.text.slice(Math.min(Lt, xt), Math.max(Lt, xt));
      let nt = Yt == (Nt ? rt.length - 1 : 0) ? null : rt[Yt + (Nt ? 1 : -1)];
      return nt && xt == dt && nt.level + (Nt ? 0 : 1) < Dt.level ? kt.m.cursor(nt.side(!Nt, Bt) + tt.from, nt.forward(Nt, Bt) ? 1 : -1, nt.level) : kt.m.cursor(xt + tt.from, Dt.forward(Nt, Bt) ? -1 : 1, Dt.level)
    }

    function mr(tt, rt, Bt) {
      for (let kt = rt; kt < Bt; kt++) {
        let rt = Kr(tt.charCodeAt(kt));
        if (1 == rt) return xr;
        if (2 == rt || 4 == rt) return nr
      }
      return xr
    }
    const yr = kt.r.define(),
      Fr = kt.r.define(),
      pr = kt.r.define(),
      ar = kt.r.define(),
      sr = kt.r.define(),
      Cr = kt.r.define(),
      Vr = kt.r.define(),
      Tr = kt.r.define(),
      ur = kt.r.define(),
      Jr = kt.r.define({
        combine: tt => tt.some((tt => tt))
      }),
      Ar = kt.r.define({
        combine: tt => tt.some((tt => tt))
      }),
      qr = kt.r.define();
    class zr {
      constructor(tt, rt, Bt, kt, St) {
        let Nt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = tt, this.y = rt, this.x = Bt, this.yMargin = kt, this.xMargin = St, this.isSnapshot = Nt
      }
      map(tt) {
        return tt.empty ? this : new zr(this.range.map(tt), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(tt) {
        return this.range.to <= tt.doc.length ? this : new zr(kt.m.cursor(tt.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const lr = kt.I.define({
        map: (tt, rt) => tt.map(rt)
      }),
      or = kt.I.define();

    function er(tt, rt, Bt) {
      let kt = tt.facet(ar);
      kt.length ? kt[0](rt) : window.onerror && window.onerror(String(rt), Bt, void 0, void 0, rt) || (Bt ? console.error(Bt + ":", rt) : console.error(rt))
    }
    const Hr = kt.r.define({
      combine: tt => !tt.length || tt[0]
    });
    let vr = 0;
    const Ir = kt.r.define({
      combine: tt => tt.filter(((rt, Bt) => {
        for (let kt = 0; kt < Bt; kt++)
          if (tt[kt].plugin == rt.plugin) return !1;
        return !0
      }))
    });
    class Gr {
      constructor(tt, rt, Bt, kt, St) {
        this.id = tt, this.create = rt, this.domEventHandlers = Bt, this.domEventObservers = kt, this.baseExtensions = St(this), this.extension = this.baseExtensions.concat(Ir.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(tt) {
        return this.baseExtensions.concat(Ir.of({
          plugin: this,
          arg: tt
        }))
      }
      static define(tt, rt) {
        const {
          eventHandlers: Bt,
          eventObservers: kt,
          provide: St,
          dr: Nt
        } = rt || {};
        return new Gr(vr++, tt, Bt, kt, (tt => {
          let rt = [];
          return Nt && rt.push(rB.of((rt => {
            let Bt = rt.plugin(tt);
            return Bt ? Nt(Bt) : Ft.none
          }))), St && rt.push(St(tt)), rt
        }))
      }
      static fromClass(tt, rt) {
        return Gr.define(((rt, Bt) => new tt(rt, Bt)), rt)
      }
    }
    class Rr {
      constructor(tt) {
        this.spec = tt, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(tt) {
        if (this.value) {
          if (this.mustUpdate) {
            let tt = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(tt)
            } catch (rt) {
              if (er(tt.state, rt, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Bt) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(tt, this.spec.arg)
        } catch (rt) {
          er(tt.state, rt, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(tt) {
        var rt;
        if (null === (rt = this.value) || void 0 === rt ? void 0 : rt.destroy) try {
          this.value.destroy()
        } catch (Bt) {
          er(tt.state, Bt, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Er = kt.r.define(),
      tB = kt.r.define(),
      rB = kt.r.define(),
      BB = kt.r.define(),
      kB = kt.r.define(),
      SB = kt.r.define(),
      NB = kt.r.define();

    function gB(tt, rt) {
      let Bt = tt.state.facet(NB);
      if (!Bt.length) return Bt;
      let St = Bt.map((rt => rt instanceof Function ? rt(tt) : rt)),
        Nt = [];
      return kt.F.spans(St, rt.from, rt.to, {
        point() {},
        span(tt, Bt, kt, St) {
          let gt = tt - rt.from,
            Lt = Bt - rt.from,
            Yt = Nt;
          for (let Nt = kt.length - 1; Nt >= 0; Nt--, St--) {
            let tt, Bt = kt[Nt].spec.bidiIsolate;
            if (null == Bt && (Bt = mr(rt.text, gt, Lt)), St > 0 && Yt.length && (tt = Yt[Yt.length - 1]).to == gt && tt.direction == Bt) tt.to = Lt, Yt = tt.inner;
            else {
              let tt = {
                from: gt,
                to: Lt,
                direction: Bt,
                inner: []
              };
              Yt.push(tt), Yt = tt.inner
            }
          }
        }
      }), Nt
    }
    const LB = kt.r.define();

    function YB(tt) {
      let rt = 0,
        Bt = 0,
        kt = 0,
        St = 0;
      for (let Nt of tt.state.facet(LB)) {
        let gt = Nt(tt);
        gt && (null != gt.left && (rt = Math.max(rt, gt.left)), null != gt.right && (Bt = Math.max(Bt, gt.right)), null != gt.top && (kt = Math.max(kt, gt.top)), null != gt.bottom && (St = Math.max(St, gt.bottom)))
      }
      return {
        left: rt,
        right: Bt,
        top: kt,
        bottom: St
      }
    }
    const DB = kt.r.define();
    class dB {
      constructor(tt, rt, Bt, kt) {
        this.fromA = tt, this.toA = rt, this.fromB = Bt, this.toB = kt
      }
      join(tt) {
        return new dB(Math.min(this.fromA, tt.fromA), Math.max(this.toA, tt.toA), Math.min(this.fromB, tt.fromB), Math.max(this.toB, tt.toB))
      }
      addToSet(tt) {
        let rt = tt.length,
          Bt = this;
        for (; rt > 0; rt--) {
          let kt = tt[rt - 1];
          if (!(kt.fromA > Bt.toA)) {
            if (kt.toA < Bt.fromA) break;
            Bt = Bt.join(kt), tt.splice(rt - 1, 1)
          }
        }
        return tt.splice(rt, 0, Bt), tt
      }
      static extendWithRanges(tt, rt) {
        if (0 == rt.length) return tt;
        let Bt = [];
        for (let kt = 0, St = 0, Nt = 0;;) {
          let gt = kt < tt.length ? tt[kt].fromB : 1e9,
            Lt = St < rt.length ? rt[St] : 1e9,
            Yt = Math.min(gt, Lt);
          if (1e9 == Yt) break;
          let Dt = Yt + Nt,
            dt = Yt,
            xt = Dt;
          for (;;)
            if (St < rt.length && rt[St] <= dt) {
              let Bt = rt[St + 1];
              St += 2, dt = Math.max(dt, Bt);
              for (let rt = kt; rt < tt.length && tt[rt].fromB <= dt; rt++) Nt = tt[rt].toA - tt[rt].toB;
              xt = Math.max(xt, Bt + Nt)
            } else {
              if (!(kt < tt.length && tt[kt].fromB <= dt)) break;
              {
                let rt = tt[kt++];
                dt = Math.max(dt, rt.toB), xt = Math.max(xt, rt.toA), Nt = rt.toA - rt.toB
              }
            } Bt.push(new dB(Dt, xt, Yt, dt))
        }
        return Bt
      }
    }
    class xB {
      constructor(tt, rt, Bt) {
        this.view = tt, this.state = rt, this.transactions = Bt, this.flags = 0, this.startState = tt.state, this.changes = kt.ChangeSet.empty(this.startState.doc.length);
        for (let kt of Bt) this.changes = this.changes.compose(kt.changes);
        let St = [];
        this.changes.iterChangedRanges(((tt, rt, Bt, kt) => St.push(new dB(tt, rt, Bt, kt)))), this.changedRanges = St
      }
      static create(tt, rt, Bt) {
        return new xB(tt, rt, Bt)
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
        return this.transactions.some((tt => tt.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const nB = [];
    class UB {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = tt, this.length = rt, this.flags = Bt, this.parent = null, tt.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return nB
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
      sync(tt) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let tt = this.domAttrs;
          tt && function(tt, rt) {
            for (let Bt = tt.attributes.length - 1; Bt >= 0; Bt--) {
              let kt = tt.attributes[Bt].name;
              null == rt[kt] && tt.removeAttribute(kt)
            }
            for (let Bt in rt) {
              let kt = rt[Bt];
              "style" == Bt ? tt.style.cssText = kt : tt.getAttribute(Bt) != kt && tt.setAttribute(Bt, kt)
            }
          }(this.dom, tt)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(tt) {
        this.dom = tt, tt.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Bt of this.children) {
          if (Bt == tt) return rt;
          rt += Bt.length + Bt.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(tt) {
        return this.posBefore(tt) + tt.length
      }
      covers(tt) {
        return !0
      }
      coordsIn(tt, rt) {
        return null
      }
      domPosFor(tt, rt) {
        let Bt = ot(this.dom),
          kt = this.length ? tt > 0 : rt > 0;
        return new Dr(this.parent.dom, Bt + (kt ? 1 : 0), 0 == tt || tt == this.length)
      }
      markDirty(tt) {
        this.flags &= -3, tt && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let tt = this; tt; tt = tt.parent)
          if (tt instanceof WB) return tt;
        return null
      }
      static get(tt) {
        return tt.cmTile
      }
    }
    class MB extends UB {
      constructor(tt) {
        super(tt, 0), this._children = []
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
      append(tt) {
        this.children.push(tt), tt.parent = this
      }
      sync(tt) {
        if (2 & this.flags) return;
        super.sync(tt);
        let rt, Bt = this.dom,
          kt = null,
          St = (null === tt || void 0 === tt ? void 0 : tt.node) == Bt ? tt : null,
          Nt = 0;
        for (let gt of this.children) {
          if (gt.sync(tt), Nt += gt.length + gt.breakAfter, rt = kt ? kt.nextSibling : Bt.firstChild, St && rt != gt.dom && (St.written = !0), gt.dom.parentNode == Bt)
            for (; rt && rt != gt.dom;) rt = iB(rt);
          else Bt.insertBefore(gt.dom, rt);
          kt = gt.dom
        }
        for (rt = kt ? kt.nextSibling : Bt.firstChild, St && rt && (St.written = !0); rt;) rt = iB(rt);
        this.length = Nt
      }
    }

    function iB(tt) {
      let rt = tt.nextSibling;
      return tt.parentNode.removeChild(tt), rt
    }
    class WB extends MB {
      constructor(tt, rt) {
        super(rt), this.view = tt
      }
      owns(tt) {
        for (; tt; tt = tt.parent)
          if (tt == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(tt) {
        for (;;) {
          if (!tt) return null;
          let rt = UB.get(tt);
          if (rt && this.owns(rt)) return rt;
          tt = tt.parentNode
        }
      }
      blockTiles(tt) {
        for (let rt = [], Bt = this, kt = 0, St = 0;;)
          if (kt == Bt.children.length) {
            if (!rt.length) return;
            Bt = Bt.parent, Bt.breakAfter && St++, kt = rt.pop()
          } else {
            let Nt = Bt.children[kt++];
            if (Nt instanceof fB) rt.push(kt), Bt = Nt, kt = 0;
            else {
              let rt = St + Nt.length,
                Bt = tt(Nt, St);
              if (void 0 !== Bt) return Bt;
              St = rt + Nt.breakAfter
            }
          }
      }
      resolveBlock(tt, rt) {
        let Bt, kt, St = -1,
          Nt = -1;
        if (this.blockTiles(((gt, Lt) => {
            let Yt = Lt + gt.length;
            if (tt >= Lt && tt <= Yt) {
              if (gt.isWidget() && rt >= -1 && rt <= 1) {
                if (32 & gt.flags) return !0;
                16 & gt.flags && (Bt = void 0)
              }(Lt < tt || tt == Yt && (rt < -1 ? gt.length : gt.covers(1))) && (!Bt || !gt.isWidget() && Bt.isWidget()) && (Bt = gt, St = tt - Lt), (Yt > tt || tt == Lt && (rt > 1 ? gt.length : gt.covers(-1))) && (!kt || !gt.isWidget() && kt.isWidget()) && (kt = gt, Nt = tt - Lt)
            }
          })), !Bt && !kt) throw new Error("No tile at position " + tt);
        return Bt && rt < 0 || !kt ? {
          tile: Bt,
          offset: St
        } : {
          tile: kt,
          offset: Nt
        }
      }
    }
    class fB extends MB {
      constructor(tt, rt) {
        super(tt), this.wrapper = rt
      }
      isBlock() {
        return !0
      }
      covers(tt) {
        return !!this.children.length && (tt < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (tt, rt) {
        let Bt = new fB(rt || document.createElement(tt.tagName), tt);
        return rt || (Bt.flags |= 4), Bt
      }
    }
    class KB extends MB {
      constructor(tt, rt) {
        super(tt), this.attrs = rt
      }
      isLine() {
        return !0
      }
      static start(tt, rt, Bt) {
        let kt = new KB(rt || document.createElement("div"), tt);
        return rt && Bt || (kt.flags |= 4), kt
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(tt, rt, Bt) {
        let kt = null,
          St = -1,
          Nt = null,
          gt = -1;
        ! function tt(Lt, Yt) {
          for (let Dt = 0, dt = 0; Dt < Lt.children.length && dt <= Yt; Dt++) {
            let xt = Lt.children[Dt],
              nt = dt + xt.length;
            nt >= Yt && (xt.isComposite() ? tt(xt, Yt - dt) : (!Nt || Nt.isHidden && (rt > 0 || Bt && ZB(Nt, xt))) && (nt > Yt || 32 & xt.flags) ? (Nt = xt, gt = Yt - dt) : (dt < Yt || 16 & xt.flags && !xt.isHidden) && (kt = xt, St = Yt - dt)), dt = nt
          }
        }(this, tt);
        let Lt = (rt < 0 ? kt : Nt) || kt || Nt;
        return Lt ? {
          tile: Lt,
          offset: Lt == kt ? St : gt
        } : null
      }
      coordsIn(tt, rt) {
        let Bt = this.resolveInline(tt, rt, !0);
        return Bt ? Bt.tile.coordsIn(Math.max(0, Bt.offset), rt) : function(tt) {
          let rt = tt.dom.lastChild;
          if (!rt) return tt.dom.getBoundingClientRect();
          let Bt = zt(rt);
          return Bt[Bt.length - 1] || null
        }(this)
      }
      domIn(tt, rt) {
        let Bt = this.resolveInline(tt, rt);
        if (Bt) {
          let {
            tile: tt,
            offset: kt
          } = Bt;
          if (this.dom.contains(tt.dom)) return tt.isText() ? new Dr(tt.dom, Math.min(tt.dom.nodeValue.length, kt)) : tt.domPosFor(kt, 16 & tt.flags ? 1 : 32 & tt.flags ? -1 : rt);
          let St = Bt.tile.parent,
            Nt = !1;
          for (let rt of St.children) {
            if (Nt) return new Dr(rt.dom, 0);
            rt == Bt.tile && (Nt = !0)
          }
        }
        return new Dr(this.dom, 0)
      }
    }

    function ZB(tt, rt) {
      let Bt = tt.coordsIn(0, 1),
        kt = rt.coordsIn(0, 1);
      return Bt && kt && kt.top < Bt.bottom
    }
    class XB extends MB {
      constructor(tt, rt) {
        super(tt), this.mark = rt
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (tt, rt) {
        let Bt = new XB(rt || document.createElement(tt.tagName), tt);
        return rt || (Bt.flags |= 4), Bt
      }
    }
    class QB extends UB {
      constructor(tt, rt) {
        super(tt, rt.length), this.text = rt
      }
      sync(tt) {
        2 & this.flags || (super.sync(tt), this.dom.nodeValue != this.text && (tt && tt.node == this.dom && (tt.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(tt, rt) {
        let Bt = this.dom.nodeValue.length;
        tt > Bt && (tt = Bt);
        let kt = tt,
          St = tt,
          Nt = 0;
        0 == tt && rt < 0 || tt == Bt && rt >= 0 ? ht.chrome || ht.gecko || (tt ? (kt--, Nt = 1) : St < Bt && (St++, Nt = -1)) : rt < 0 ? kt-- : St < Bt && St++;
        let gt = Sr(this.dom, kt, St).getClientRects();
        if (!gt.length) return null;
        let Lt = gt[(Nt ? Nt < 0 : rt >= 0) ? 0 : gt.length - 1];
        return ht.safari && !Nt && 0 == Lt.width && (Lt = Array.prototype.find.call(gt, (tt => tt.width)) || Lt), Nt ? It(Lt, Nt < 0) : Lt || null
      }
      static of (tt, rt) {
        let Bt = new QB(rt || document.createTextNode(tt), tt);
        return rt || (Bt.flags |= 2), Bt
      }
    }
    class wB extends UB {
      constructor(tt, rt, Bt, kt) {
        super(tt, rt, kt), this.widget = Bt
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(tt) {
        return !(48 & this.flags) && (this.flags & (tt < 0 ? 64 : 128)) > 0
      }
      coordsIn(tt, rt) {
        return this.coordsInWidget(tt, rt, !1)
      }
      coordsInWidget(tt, rt, Bt) {
        let kt = this.widget.coordsAt(this.dom, tt, rt);
        if (kt) return kt;
        if (Bt) return It(this.dom.getBoundingClientRect(), this.length ? 0 == tt : rt <= 0);
        {
          let rt = this.dom.getClientRects(),
            Bt = null;
          if (!rt.length) return null;
          let kt = !!(16 & this.flags) || !(32 & this.flags) && tt > 0;
          for (let St = kt ? rt.length - 1 : 0; Bt = rt[St], !(tt > 0 ? 0 == St : St == rt.length - 1 || Bt.top < Bt.bottom); St += kt ? -1 : 1);
          return It(Bt, !kt)
        }
      }
      get overrideDOMText() {
        if (!this.length) return kt.O.empty;
        let {
          root: tt
        } = this;
        if (!tt) return kt.O.empty;
        let rt = this.posAtStart;
        return tt.view.state.doc.slice(rt, rt + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (tt, rt, Bt, kt, St) {
        return St || (St = tt.toDOM(rt), tt.editable || (St.contentEditable = "false")), new wB(St, Bt, tt, kt)
      }
    }
    class hB extends UB {
      constructor(tt) {
        let rt = document.createElement("img");
        rt.className = "cm-widgetBuffer", rt.setAttribute("aria-hidden", "true"), super(rt, 0, tt)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return kt.O.empty
      }
      coordsIn(tt) {
        return this.dom.getBoundingClientRect()
      }
    }
    class OB {
      constructor(tt) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = tt
      }
      advance(tt, rt, Bt) {
        let {
          tile: kt,
          index: St,
          beforeBreak: Nt,
          parents: gt
        } = this;
        for (; tt || rt > 0;)
          if (kt.isComposite())
            if (Nt) {
              if (!tt) break;
              Bt && Bt.break(), tt--, Nt = !1
            } else if (St == kt.children.length) {
          if (!tt && !gt.length) break;
          Bt && Bt.leave(kt), Nt = !!kt.breakAfter, ({
            tile: kt,
            index: St
          } = gt.pop()), St++
        } else {
          let Lt = kt.children[St],
            Yt = Lt.breakAfter;
          !(rt > 0 ? Lt.length <= tt : Lt.length < tt) || Bt && !1 === Bt.skip(Lt, 0, Lt.length) && Lt.isComposite ? (gt.push({
            tile: kt,
            index: St
          }), kt = Lt, St = 0, Bt && Lt.isComposite() && Bt.enter(Lt)) : (Nt = !!Yt, St++, tt -= Lt.length)
        } else if (St == kt.length) Nt = !!kt.breakAfter, ({
          tile: kt,
          index: St
        } = gt.pop()), St++;
        else {
          if (!tt) break;
          {
            let rt = Math.min(tt, kt.length - St);
            Bt && Bt.skip(kt, St, St + rt), tt -= rt, St += rt
          }
        }
        return this.tile = kt, this.index = St, this.beforeBreak = Nt, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class jB {
      constructor(tt, rt, Bt, kt) {
        this.from = tt, this.to = rt, this.wrapper = Bt, this.rank = kt
      }
    }
    class PB {
      constructor(tt, rt, Bt) {
        this.cache = tt, this.root = rt, this.blockWrappers = Bt, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(tt, rt, Bt, kt) {
        var St;
        this.flushBuffer();
        let Nt = this.ensureMarks(rt, Bt),
          gt = Nt.lastChild;
        if (gt && gt.isText() && !(8 & gt.flags) && gt.length + tt.length < 512) {
          this.cache.reused.set(gt, 2), (Nt.children[Nt.children.length - 1] = new QB(gt.dom, gt.text + tt)).parent = Nt
        } else Nt.append(kt || QB.of(tt, null === (St = this.cache.find(QB)) || void 0 === St ? void 0 : St.dom));
        this.pos += tt.length, this.afterWidget = null
      }
      addComposition(tt, rt) {
        let Bt = this.curLine;
        Bt.dom != rt.line.dom && (Bt.setDOM(this.cache.reused.has(rt.line) ? aB(rt.line.dom) : rt.line.dom), this.cache.reused.set(rt.line, 2));
        let kt = Bt;
        for (let gt = rt.marks.length - 1; gt >= 0; gt--) {
          let tt = rt.marks[gt],
            Bt = kt.lastChild;
          if (Bt instanceof XB && Bt.mark.eq(tt.mark)) Bt.dom != tt.dom && Bt.setDOM(aB(tt.dom)), kt = Bt;
          else {
            if (this.cache.reused.get(tt)) {
              let rt = UB.get(tt.dom);
              rt && rt.setDOM(aB(tt.dom))
            }
            let rt = XB.of(tt.mark, tt.dom);
            kt.append(rt), kt = rt
          }
          this.cache.reused.set(tt, 2)
        }
        let St = UB.get(tt.text);
        St && this.cache.reused.set(St, 2);
        let Nt = new QB(tt.text, tt.text.nodeValue);
        Nt.flags |= 8, kt.append(Nt)
      }
      addInlineWidget(tt, rt, Bt) {
        let kt = this.afterWidget && 48 & tt.flags && (48 & this.afterWidget.flags) == (48 & tt.flags);
        kt || this.flushBuffer();
        let St = this.ensureMarks(rt, Bt);
        kt || 16 & tt.flags || St.append(this.getBuffer(1)), St.append(tt), this.pos += tt.length, this.afterWidget = tt
      }
      addMark(tt, rt, Bt) {
        this.flushBuffer(), this.ensureMarks(rt, Bt).append(tt), this.pos += tt.length, this.afterWidget = null
      }
      addBlockWidget(tt) {
        this.getBlockPos().append(tt), this.pos += tt.length, this.lastBlock = tt, this.endLine()
      }
      continueWidget(tt) {
        (this.afterWidget || this.lastBlock).length += tt, this.pos += tt
      }
      addLineStart(tt, rt) {
        var Bt;
        tt || (tt = pB);
        let kt = KB.start(tt, rt || (null === (Bt = this.cache.find(KB)) || void 0 === Bt ? void 0 : Bt.dom), !!rt);
        this.getBlockPos().append(this.lastBlock = this.curLine = kt)
      }
      addLine(tt) {
        this.getBlockPos().append(tt), this.pos += tt.length, this.lastBlock = tt, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(tt) {
        this.blockPosCovered() || this.addLineStart(tt)
      }
      ensureLine(tt) {
        this.curLine || this.addLineStart(tt)
      }
      ensureMarks(tt, rt) {
        var Bt;
        let kt = this.curLine;
        for (let St = tt.length - 1; St >= 0; St--) {
          let Nt, gt = tt[St];
          if (rt > 0 && (Nt = kt.lastChild) && Nt instanceof XB && Nt.mark.eq(gt)) kt = Nt, rt--;
          else {
            let tt = XB.of(gt, null === (Bt = this.cache.find(XB, (tt => tt.mark.eq(gt)))) || void 0 === Bt ? void 0 : Bt.dom);
            kt.append(tt), kt = tt, rt = 0
          }
        }
        return kt
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let tt = this.curLine.lastChild;
          tt && FB(this.curLine, !1) && ("BR" == tt.dom.nodeName || !tt.isWidget() || ht.ios && FB(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(CB, 0, 32) || new wB(CB.toDOM(), 0, CB, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let tt = this.wrappers.length - 1; tt >= 0; tt--) this.wrappers[tt].to < this.pos && this.wrappers.splice(tt, 1);
        for (let tt = this.blockWrappers; tt.value && tt.from <= this.pos; tt.next())
          if (tt.to >= this.pos) {
            let rt = new jB(tt.from, tt.to, tt.value, tt.rank),
              Bt = this.wrappers.length;
            for (; Bt > 0 && (this.wrappers[Bt - 1].rank - rt.rank || this.wrappers[Bt - 1].to - rt.to) < 0;) Bt--;
            this.wrappers.splice(Bt, 0, rt)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var tt;
        this.updateBlockWrappers();
        let rt = this.root;
        for (let Bt of this.wrappers) {
          let kt = rt.lastChild;
          if (Bt.from < this.pos && kt instanceof fB && kt.wrapper.eq(Bt.wrapper)) rt = kt;
          else {
            let kt = fB.of(Bt.wrapper, null === (tt = this.cache.find(fB, (tt => tt.wrapper.eq(Bt.wrapper)))) || void 0 === tt ? void 0 : tt.dom);
            rt.append(kt), rt = kt
          }
        }
        return rt
      }
      blockPosCovered() {
        let tt = this.lastBlock;
        return null != tt && !tt.breakAfter && (!tt.isWidget() || (160 & tt.flags) > 0)
      }
      getBuffer(tt) {
        let rt = 2 | (tt < 0 ? 16 : 32),
          Bt = this.cache.find(hB, void 0, 1);
        return Bt && (Bt.flags = rt), Bt || new hB(rt)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class cB {
      constructor(tt) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = tt.iter()
      }
      skip(tt) {
        this.textOff + tt <= this.text.length ? this.textOff += tt : (this.skipCount += tt - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(tt) {
        if (this.textOff == this.text.length) {
          let {
            value: rt,
            lineBreak: Bt,
            done: kt
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, kt) throw new Error("Ran out of text content when drawing inline views");
          this.text = rt;
          let St = this.textOff = Math.min(tt, rt.length);
          return Bt ? null : rt.slice(0, St)
        }
        let rt = Math.min(this.text.length, this.textOff + tt),
          Bt = this.text.slice(this.textOff, rt);
        return this.textOff = rt, Bt
      }
    }
    const bB = [wB, KB, QB, XB, hB, fB, WB];
    for (let pg = 0; pg < bB.length; pg++) bB[pg].bucket = pg;
    class mB {
      constructor(tt) {
        this.view = tt, this.buckets = bB.map((() => [])), this.index = bB.map((() => 0)), this.reused = new Map
      }
      add(tt) {
        let rt = tt.constructor.bucket,
          Bt = this.buckets[rt];
        Bt.length < 6 ? Bt.push(tt) : Bt[this.index[rt] = (this.index[rt] + 1) % 6] = tt
      }
      find(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          kt = tt.bucket,
          St = this.buckets[kt],
          Nt = this.index[kt];
        for (let gt = St.length - 1; gt >= 0; gt--) {
          let tt = (gt + Nt) % St.length,
            Lt = St[tt];
          if ((!rt || rt(Lt)) && !this.reused.has(Lt)) return St.splice(tt, 1), tt < Nt && this.index[kt]--, this.reused.set(Lt, Bt), Lt
        }
        return null
      }
      findWidget(tt, rt, Bt) {
        let kt = this.buckets[0];
        if (kt.length)
          for (let St = 0, Nt = 0;; St++) {
            if (St == kt.length) {
              if (Nt) return null;
              Nt = 1, St = 0
            }
            let gt = kt[St];
            if (!this.reused.has(gt) && (0 == Nt ? gt.widget.compare(tt) : gt.widget.constructor == tt.constructor && tt.updateDOM(gt.dom, this.view, gt.widget))) return kt.splice(St, 1), St < this.index[0] && this.index[0]--, gt.widget == tt && gt.length == rt && (497 & gt.flags) == Bt ? (this.reused.set(gt, 1), gt) : (this.reused.set(gt, 2), new wB(gt.dom, rt, tt, -498 & gt.flags | Bt))
          }
      }
      reuse(tt) {
        return this.reused.set(tt, 1), tt
      }
      maybeReuse(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(tt)) return this.reused.set(tt, rt), tt.dom
      }
      clear() {
        for (let tt = 0; tt < this.buckets.length; tt++) this.buckets[tt].length = this.index[tt] = 0
      }
    }
    class yB {
      constructor(tt, rt, Bt, St, Nt) {
        this.view = tt, this.dr = St, this.disallowBlockEffectsFor = Nt, this.openWidget = !1, this.openMarks = 0, this.cache = new mB(tt), this.text = new cB(tt.state.doc), this.builder = new PB(this.cache, new WB(tt, tt.contentDOM), kt.F.iter(Bt)), this.cache.reused.set(rt, 2), this.old = new OB(rt), this.reuseWalker = {
          skip: (tt, rt, Bt) => {
            if (this.cache.add(tt), tt.isComposite()) return !1
          },
          enter: tt => this.cache.add(tt),
          leave: () => {},
          break: () => {}
        }
      }
      run(tt, rt) {
        let Bt = rt && this.getCompositionContext(rt.text);
        for (let kt = 0, St = 0, Nt = 0;;) {
          let gt = Nt < tt.length ? tt[Nt++] : null,
            Lt = gt ? gt.fromA : this.old.root.length;
          if (Lt > kt) {
            let tt = Lt - kt;
            this.preserve(tt, !Nt, !gt), kt = Lt, St += tt
          }
          if (!gt) break;
          rt && gt.fromA <= rt.range.fromA && gt.toA >= rt.range.toA ? (this.forward(gt.fromA, rt.range.fromA, rt.range.fromA < rt.range.toA ? 1 : -1), this.emit(St, rt.range.fromB), this.cache.clear(), this.builder.addComposition(rt, Bt), this.text.skip(rt.range.toB - rt.range.fromB), this.forward(rt.range.fromA, gt.toA), this.emit(rt.range.toB, gt.toB)) : (this.forward(gt.fromA, gt.toA), this.emit(St, gt.toB)), St = gt.toB, kt = gt.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(tt, rt, Bt) {
        let kt = function(tt) {
            let rt = [];
            for (let Bt = tt.parents.length; Bt > 1; Bt--) {
              let kt = Bt == tt.parents.length ? tt.tile : tt.parents[Bt].tile;
              kt instanceof XB && rt.push(kt.mark)
            }
            return rt
          }(this.old),
          St = this.openMarks;
        this.old.advance(tt, Bt ? 1 : -1, {
          skip: (tt, rt, Bt) => {
            if (tt.isWidget())
              if (this.openWidget) this.builder.continueWidget(Bt - rt);
              else {
                let Nt = Bt > 0 || rt < tt.length ? wB.of(tt.widget, this.view, Bt - rt, 496 & tt.flags, this.cache.maybeReuse(tt)) : this.cache.reuse(tt);
                256 & Nt.flags ? (Nt.flags &= -2, this.builder.addBlockWidget(Nt)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(Nt, kt, St), St = kt.length)
              }
            else if (tt.isText()) this.builder.ensureLine(null), rt || Bt != tt.length || this.cache.reused.has(tt) ? (this.cache.add(tt), this.builder.addText(tt.text.slice(rt, Bt), kt, St)) : this.builder.addText(tt.text, kt, St, this.cache.reuse(tt)), St = kt.length;
            else if (tt.isLine()) tt.flags &= -2, this.cache.reused.set(tt, 1), this.builder.addLine(tt);
            else if (tt instanceof hB) this.cache.add(tt);
            else {
              if (!(tt instanceof XB)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(tt, kt, St), this.cache.reused.set(tt, 1), St = kt.length
            }
            this.openWidget = !1
          },
          enter: tt => {
            tt.isLine() ? this.builder.addLineStart(tt.attrs, this.cache.maybeReuse(tt)) : (this.cache.add(tt), tt instanceof XB && kt.unshift(tt.mark)), this.openWidget = !1
          },
          leave: tt => {
            tt.isLine() ? kt.length && (kt.length = St = 0) : tt instanceof XB && (kt.shift(), St = Math.min(St, kt.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(tt)
      }
      emit(tt, rt) {
        let Bt = null,
          St = this.builder,
          Nt = 0,
          gt = kt.F.spans(this.dr, tt, rt, {
            point: (tt, rt, kt, gt, Lt, Yt) => {
              if (kt instanceof Ct) {
                if (this.disallowBlockEffectsFor[Yt]) {
                  if (kt.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (rt > this.view.state.doc.lineAt(tt).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (Nt = gt.length, Lt > gt.length) St.continueWidget(rt - tt);
                else {
                  let Nt = kt.widget || (kt.block ? sB.block : sB.inline),
                    Yt = function(tt) {
                      let rt = tt.isReplace ? (tt.startSide < 0 ? 64 : 0) | (tt.endSide > 0 ? 128 : 0) : tt.startSide > 0 ? 32 : 16;
                      tt.block && (rt |= 256);
                      return rt
                    }(kt),
                    Dt = this.cache.findWidget(Nt, rt - tt, Yt) || wB.of(Nt, this.view, rt - tt, Yt);
                  kt.block ? (kt.startSide > 0 && St.addLineStartIfNotCovered(Bt), St.addBlockWidget(Dt)) : (St.ensureLine(Bt), St.addInlineWidget(Dt, gt, Lt))
                }
                Bt = null
              } else Bt = function(tt, rt) {
                let Bt = rt.spec.attributes,
                  kt = rt.spec.class;
                if (!Bt && !kt) return tt;
                tt || (tt = {
                  class: "cm-line"
                });
                Bt && Ot(Bt, tt);
                kt && (tt.class += " " + kt);
                return tt
              }(Bt, kt);
              rt > tt && this.text.skip(rt - tt)
            },
            span: (tt, rt, kt, Nt) => {
              for (let gt = tt; gt < rt;) {
                let Lt = this.text.next(Math.min(512, rt - gt));
                null == Lt ? (St.addLineStartIfNotCovered(Bt), St.addBreak(), gt++) : (St.ensureLine(Bt), St.addText(Lt, kt, gt == tt ? Nt : kt.length), gt += Lt.length), Bt = null
              }
            }
          });
        St.addLineStartIfNotCovered(Bt), this.openWidget = gt > Nt, this.openMarks = gt
      }
      forward(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        rt - tt <= 10 ? this.old.advance(rt - tt, Bt, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(rt - tt - 10, -1), this.old.advance(5, Bt, this.reuseWalker))
      }
      getCompositionContext(tt) {
        let rt = [],
          Bt = null;
        for (let kt = tt.parentNode;; kt = kt.parentNode) {
          let tt = UB.get(kt);
          if (kt == this.view.contentDOM) break;
          tt instanceof XB ? rt.push(tt) : (null === tt || void 0 === tt ? void 0 : tt.isLine()) ? Bt = tt : tt instanceof fB || ("DIV" != kt.nodeName || Bt || kt == this.view.contentDOM ? Bt || rt.push(XB.of(new pt({
            tagName: kt.nodeName.toLowerCase(),
            attributes: bt(kt)
          }), kt)) : Bt = new KB(kt, pB))
        }
        return {
          line: Bt,
          marks: rt
        }
      }
    }

    function FB(tt, rt) {
      let Bt = tt => {
        for (let kt of tt.children)
          if ((rt ? kt.isText() : kt.length) || Bt(kt)) return !0;
        return !1
      };
      return Bt(tt)
    }
    const pB = {
      class: "cm-line"
    };

    function aB(tt) {
      let rt = UB.get(tt);
      return rt && rt.setDOM(tt.cloneNode()), tt
    }
    class sB extends mt {
      constructor(tt) {
        super(), this.tag = tt
      }
      eq(tt) {
        return tt.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(tt) {
        return tt.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    sB.inline = new sB("span"), sB.block = new sB("div");
    const CB = new class extends mt {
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
    class VB {
      constructor(tt) {
        this.view = tt, this.dr = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Ft.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new WB(tt, tt.contentDOM), this.updateInner([new dB(0, 0, 0, tt.state.doc.length)], null)
      }
      update(tt) {
        var rt;
        let Bt = tt.changedRanges;
        this.minWidth > 0 && Bt.length && (Bt.every((tt => {
          let {
            fromA: rt,
            toA: Bt
          } = tt;
          return Bt < this.minWidthFrom || rt > this.minWidthTo
        })) ? (this.minWidthFrom = tt.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = tt.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(tt);
        let St = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (rt = this.domChanged) || void 0 === rt ? void 0 : rt.newSel) ? St = this.domChanged.newSel.head : function(tt, rt) {
          let Bt = !1;
          rt && tt.iterChangedRanges(((tt, kt) => {
            tt < rt.to && kt > rt.from && (Bt = !0)
          }));
          return Bt
        }(tt.changes, this.hasComposition) || tt.selectionSet || (St = tt.state.selection.main.head));
        let Nt = St > -1 ? function(tt, rt, Bt) {
          let kt = uB(tt, Bt);
          if (!kt) return null;
          let {
            node: St,
            from: Nt,
            to: gt
          } = kt, Lt = St.nodeValue;
          if (/[\n\r]/.test(Lt)) return null;
          if (tt.state.doc.sliceString(kt.from, kt.to) != Lt) return null;
          let Yt = rt.invertedDesc;
          return {
            range: new dB(Yt.mapPos(Nt), Yt.mapPos(gt), Nt, gt),
            text: St
          }
        }(this.view, tt.changes, St) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: rt,
            to: kt
          } = this.hasComposition;
          Bt = new dB(rt, kt, tt.changes.mapPos(rt, -1), tt.changes.mapPos(kt, 1)).addToSet(Bt.slice())
        }
        this.hasComposition = Nt ? {
          from: Nt.range.fromB,
          to: Nt.range.toB
        } : null, (ht.ie || ht.chrome) && !Nt && tt && tt.state.doc.lines != tt.startState.doc.lines && (this.forceSelection = !0);
        let gt = this.dr,
          Lt = this.blockWrappers;
        this.updateDeco();
        let Yt = function(tt, rt, Bt) {
          let St = new JB;
          return kt.F.compare(tt, rt, Bt, St), St.changes
        }(gt, this.dr, tt.changes);
        Yt.length && (Bt = dB.extendWithRanges(Bt, Yt));
        let Dt = function(tt, rt, Bt) {
          let St = new AB;
          return kt.F.compare(tt, rt, Bt, St), St.changes
        }(Lt, this.blockWrappers, tt.changes);
        return Dt.length && (Bt = dB.extendWithRanges(Bt, Dt)), Nt && !Bt.some((tt => tt.fromA <= Nt.range.fromA && tt.toA >= Nt.range.toA)) && (Bt = Nt.range.addToSet(Bt.slice())), !(2 & this.tile.flags && 0 == Bt.length) && (this.updateInner(Bt, Nt), tt.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(tt, rt) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Bt
        } = this.view;
        Bt.ignore((() => {
          if (rt || tt.length) {
            let Bt = this.tile,
              kt = new yB(this.view, Bt, this.blockWrappers, this.dr, this.dynamicDecorationMap);
            rt && UB.get(rt.text) && kt.cache.reused.set(UB.get(rt.text), 2), this.tile = kt.run(tt, rt), TB(Bt, kt.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let kt = ht.chrome || ht.ios ? {
            node: Bt.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(kt), !kt || !kt.written && Bt.selectionRange.focusNode == kt.node && this.tile.dom.contains(kt.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let kt = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let St of this.tile.children) St.isWidget() && St.widget instanceof qB && kt.push(St.dom);
        Bt.updateGaps(kt)
      }
      updateEditContextFormatting(tt) {
        this.editContextFormatting = this.editContextFormatting.map(tt.changes);
        for (let rt of tt.transactions)
          for (let tt of rt.effects) tt.is(or) && (this.editContextFormatting = tt.value)
      }
      updateSelection() {
        let tt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: rt
        } = this.tile, Bt = this.view.root.activeElement, kt = Bt == rt, St = !kt && !(this.view.state.facet(Hr) || rt.tabIndex > -1) && qt(rt, this.view.observer.selectionRange) && !(Bt && rt.contains(Bt));
        if (!(kt || tt || St)) return;
        let Nt = this.forceSelection;
        this.forceSelection = !1;
        let gt, Lt, Yt = this.view.state.selection.main;
        if (Yt.empty ? Lt = gt = this.inlineDOMNearPos(Yt.anchor, Yt.assoc || 1) : (Lt = this.inlineDOMNearPos(Yt.head, Yt.head == Yt.from ? 1 : -1), gt = this.inlineDOMNearPos(Yt.anchor, Yt.anchor == Yt.from ? 1 : -1)), ht.gecko && Yt.empty && !this.hasComposition && (1 == (Dt = gt).node.nodeType && Dt.node.firstChild && (0 == Dt.offset || "false" == Dt.node.childNodes[Dt.offset - 1].contentEditable) && (Dt.offset == Dt.node.childNodes.length || "false" == Dt.node.childNodes[Dt.offset].contentEditable))) {
          let tt = document.createTextNode("");
          this.view.observer.ignore((() => gt.node.insertBefore(tt, gt.node.childNodes[gt.offset] || null))), gt = Lt = new Dr(tt, 0), Nt = !0
        }
        var Dt;
        let dt = this.view.observer.selectionRange;
        !Nt && dt.focusNode && (lt(gt.node, gt.offset, dt.anchorNode, dt.anchorOffset) && lt(Lt.node, Lt.offset, dt.focusNode, dt.focusOffset) || this.suppressWidgetCursorChange(dt, Yt)) || (this.view.observer.ignore((() => {
          ht.android && ht.chrome && rt.contains(dt.focusNode) && function(tt, rt) {
            for (let Bt = tt; Bt && Bt != rt; Bt = Bt.assignedSlot || Bt.parentNode)
              if (1 == Bt.nodeType && "false" == Bt.contentEditable) return !0;
            return !1
          }(dt.focusNode, rt) && (rt.blur(), rt.focus({
            preventScroll: !0
          }));
          let tt = Jt(this.view.root);
          if (tt)
            if (Yt.empty) {
              if (ht.gecko) {
                let tt = (kt = gt.node, Nt = gt.offset, 1 != kt.nodeType ? 0 : (Nt && "false" == kt.childNodes[Nt - 1].contentEditable ? 1 : 0) | (Nt < kt.childNodes.length && "false" == kt.childNodes[Nt].contentEditable ? 2 : 0));
                if (tt && 3 != tt) {
                  let rt = (1 == tt ? Lr : Yr)(gt.node, gt.offset);
                  rt && (gt = new Dr(rt.node, rt.offset))
                }
              }
              tt.collapse(gt.node, gt.offset), null != Yt.bidiLevel && void 0 !== tt.caretBidiLevel && (tt.caretBidiLevel = Yt.bidiLevel)
            } else if (tt.extend) {
            tt.collapse(gt.node, gt.offset);
            try {
              tt.extend(Lt.node, Lt.offset)
            } catch (Dt) {}
          } else {
            let rt = document.createRange();
            Yt.anchor > Yt.head && ([gt, Lt] = [Lt, gt]), rt.setEnd(Lt.node, Lt.offset), rt.setStart(gt.node, gt.offset), tt.removeAllRanges(), tt.addRange(rt)
          } else;
          var kt, Nt;
          St && this.view.root.activeElement == rt && (rt.blur(), Bt && Bt.focus())
        })), this.view.observer.setSelectionRange(gt, Lt)), this.impreciseAnchor = gt.precise ? null : new Dr(dt.anchorNode, dt.anchorOffset), this.impreciseHead = Lt.precise ? null : new Dr(dt.focusNode, dt.focusOffset)
      }
      suppressWidgetCursorChange(tt, rt) {
        return this.hasComposition && rt.empty && lt(tt.focusNode, tt.focusOffset, tt.anchorNode, tt.anchorOffset) && this.posFromDOM(tt.focusNode, tt.focusOffset) == rt.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: tt
        } = this, rt = tt.state.selection.main, Bt = Jt(tt.root), {
          anchorNode: kt,
          anchorOffset: St
        } = tt.observer.selectionRange;
        if (!Bt || !rt.empty || !rt.assoc || !Bt.modify) return;
        let Nt = this.lineAt(rt.head, rt.assoc);
        if (!Nt) return;
        let gt = Nt.posAtStart;
        if (rt.head == gt || rt.head == gt + Nt.length) return;
        let Lt = this.coordsAt(rt.head, -1),
          Yt = this.coordsAt(rt.head, 1);
        if (!Lt || !Yt || Lt.bottom > Yt.top) return;
        let Dt = this.domAtPos(rt.head + rt.assoc, rt.assoc);
        Bt.collapse(Dt.node, Dt.offset), Bt.modify("move", rt.assoc < 0 ? "forward" : "backward", "lineboundary"), tt.observer.readSelectionRange();
        let dt = tt.observer.selectionRange;
        tt.docView.posFromDOM(dt.anchorNode, dt.anchorOffset) != rt.from && Bt.collapse(kt, St)
      }
      posFromDOM(tt, rt) {
        let Bt = this.tile.nearest(tt);
        if (!Bt) return 2 & this.tile.dom.compareDocumentPosition(tt) ? 0 : this.view.state.doc.length;
        let kt = Bt.posAtStart;
        if (!Bt.isComposite()) return Bt.isText() ? tt == Bt.dom ? kt + rt : kt + (rt ? Bt.length : 0) : kt;
        {
          let St;
          if (tt == Bt.dom) St = Bt.dom.childNodes[rt];
          else {
            let kt = 0 == vt(tt) ? 0 : 0 == rt ? -1 : 1;
            for (;;) {
              let rt = tt.parentNode;
              if (rt == Bt.dom) break;
              0 == kt && rt.firstChild != rt.lastChild && (kt = tt == rt.firstChild ? -1 : 1), tt = rt
            }
            St = kt < 0 ? tt : tt.nextSibling
          }
          if (St == Bt.dom.firstChild) return kt;
          for (; St && !UB.get(St);) St = St.nextSibling;
          if (!St) return kt + Bt.length;
          for (let tt = 0, rt = kt;; tt++) {
            let kt = Bt.children[tt];
            if (kt.dom == St) return rt;
            rt += kt.length + kt.breakAfter
          }
        }
      }
      domAtPos(tt, rt) {
        let {
          tile: Bt,
          offset: kt
        } = this.tile.resolveBlock(tt, rt);
        return Bt.isWidget() ? Bt.domPosFor(tt, rt) : Bt.domIn(kt, rt)
      }
      inlineDOMNearPos(tt, rt) {
        let Bt, kt, St = -1,
          Nt = !1,
          gt = -1,
          Lt = !1;
        return this.tile.blockTiles(((rt, Yt) => {
          if (rt.isWidget()) {
            if (32 & rt.flags && Yt >= tt) return !0;
            16 & rt.flags && (Nt = !0)
          } else {
            let Dt = Yt + rt.length;
            if (Yt <= tt && (Bt = rt, St = tt - Yt, Nt = Dt < tt), Dt >= tt && !kt && (kt = rt, gt = tt - Yt, Lt = Yt > tt), Yt > tt && kt) return !0
          }
        })), Bt || kt ? (Nt && kt ? Bt = null : Lt && Bt && (kt = null), Bt && rt < 0 || !kt ? Bt.domIn(St, rt) : kt.domIn(gt, rt)) : this.domAtPos(tt, rt)
      }
      coordsAt(tt, rt) {
        let {
          tile: Bt,
          offset: kt
        } = this.tile.resolveBlock(tt, rt);
        return Bt.isWidget() ? Bt.widget instanceof qB ? null : Bt.coordsInWidget(kt, rt, !0) : Bt.coordsIn(kt, rt)
      }
      lineAt(tt, rt) {
        let {
          tile: Bt
        } = this.tile.resolveBlock(tt, rt);
        return Bt.isLine() ? Bt : null
      }
      coordsForChar(tt) {
        let {
          tile: rt,
          offset: Bt
        } = this.tile.resolveBlock(tt, 1);
        if (!rt.isLine()) return null;
        return function tt(rt, Bt) {
          if (rt.isComposite())
            for (let kt of rt.children) {
              if (kt.length >= Bt) {
                let rt = tt(kt, Bt);
                if (rt) return rt
              }
              if ((Bt -= kt.length) < 0) break
            } else if (rt.isText() && Bt < rt.length) {
              let tt = (0, kt.Z)(rt.text, Bt);
              if (tt == Bt) return null;
              let St = Sr(rt.dom, Bt, tt).getClientRects();
              for (let rt = 0; rt < St.length; rt++) {
                let tt = St[rt];
                if (rt == St.length - 1 || tt.top < tt.bottom && tt.left < tt.right) return tt
              }
            } return null
        }(rt, Bt)
      }
      measureVisibleLineHeights(tt) {
        let rt = [],
          {
            from: Bt,
            to: kt
          } = tt,
          St = this.view.contentDOM.clientWidth,
          Nt = St > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          gt = -1,
          Lt = this.view.textDirection == dr.LTR,
          Yt = 0,
          Dt = (tt, dt, xt) => {
            for (let nt = 0; nt < tt.children.length && !(dt > kt); nt++) {
              let kt = tt.children[nt],
                Ut = dt + kt.length,
                Mt = kt.dom.getBoundingClientRect(),
                {
                  height: it
                } = Mt;
              if (xt && !nt && (Yt += Mt.top - xt.top), kt instanceof fB) Ut > Bt && Dt(kt, dt, Mt);
              else if (dt >= Bt && (Yt > 0 && rt.push(-Yt), rt.push(it + Yt), Yt = 0, Nt)) {
                let tt = kt.dom.lastChild,
                  rt = tt ? zt(tt) : [];
                if (rt.length) {
                  let tt = rt[rt.length - 1],
                    Bt = Lt ? tt.right - Mt.left : Mt.right - tt.left;
                  Bt > gt && (gt = Bt, this.minWidth = St, this.minWidthFrom = dt, this.minWidthTo = Ut)
                }
              }
              xt && nt == tt.children.length - 1 && (Yt += xt.bottom - Mt.bottom), dt = Ut + kt.breakAfter
            }
          };
        return Dt(this.tile, 0, null), rt
      }
      textDirectionAt(tt) {
        let {
          tile: rt
        } = this.tile.resolveBlock(tt, 1);
        return "rtl" == getComputedStyle(rt.dom).direction ? dr.RTL : dr.LTR
      }
      measureTextSize() {
        let tt = this.tile.blockTiles((tt => {
          if (tt.isLine() && tt.children.length && tt.length <= 20) {
            let rt, Bt = 0;
            for (let kt of tt.children) {
              if (!kt.isText() || /[^ -~]/.test(kt.text)) return;
              let tt = zt(kt.dom);
              if (1 != tt.length) return;
              Bt += tt[0].width, rt = tt[0].height
            }
            if (Bt) return {
              lineHeight: tt.dom.getBoundingClientRect().height,
              charWidth: Bt / tt.length,
              textHeight: rt
            }
          }
        }));
        if (tt) return tt;
        let rt, Bt, kt, St = document.createElement("div");
        return St.className = "cm-line", St.style.width = "99999px", St.style.position = "absolute", St.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(St);
          let tt = zt(St.firstChild)[0];
          rt = St.getBoundingClientRect().height, Bt = tt && tt.width ? tt.width / 27 : 7, kt = tt && tt.height ? tt.height : rt, St.remove()
        })), {
          lineHeight: rt,
          charWidth: Bt,
          textHeight: kt
        }
      }
      computeBlockGapDeco() {
        let tt = [],
          rt = this.view.viewState;
        for (let Bt = 0, kt = 0;; kt++) {
          let St = kt == rt.viewports.length ? null : rt.viewports[kt],
            Nt = St ? St.from - 1 : this.view.state.doc.length;
          if (Nt > Bt) {
            let kt = (rt.lineBlockAt(Nt).bottom - rt.lineBlockAt(Bt).top) / this.view.scaleY;
            tt.push(Ft.replace({
              widget: new qB(kt),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Bt, Nt))
          }
          if (!St) break;
          Bt = St.to + 1
        }
        return Ft.set(tt)
      }
      updateDeco() {
        let tt = 1,
          rt = this.view.state.facet(rB).map((rt => (this.dynamicDecorationMap[tt++] = "function" == typeof rt) ? rt(this.view) : rt)),
          Bt = !1,
          St = this.view.state.facet(kB).map(((tt, rt) => {
            let kt = "function" == typeof tt;
            return kt && (Bt = !0), kt ? tt(this.view) : tt
          }));
        for (St.length && (this.dynamicDecorationMap[tt++] = Bt, rt.push(kt.F.join(St))), this.dr = [this.editContextFormatting, ...rt, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; tt < this.dr.length;) this.dynamicDecorationMap[tt++] = !1;
        this.blockWrappers = this.view.state.facet(BB).map((tt => "function" == typeof tt ? tt(this.view) : tt))
      }
      scrollIntoView(tt) {
        var rt;
        if (tt.isSnapshot) {
          let rt = this.view.viewState.lineBlockAt(tt.range.head);
          return this.view.scrollDOM.scrollTop = rt.top - tt.yMargin, void(this.view.scrollDOM.scrollLeft = tt.xMargin)
        }
        for (let dt of this.view.state.facet(qr)) try {
          if (dt(this.view, tt.range, tt)) return !0
        } catch (Dt) {
          er(this.view.state, Dt, "scroll handler")
        }
        let Bt, {
            range: kt
          } = tt,
          St = this.coordsAt(kt.head, null !== (rt = kt.assoc) && void 0 !== rt ? rt : kt.empty ? 0 : kt.head > kt.anchor ? -1 : 1);
        if (!St) return;
        !kt.empty && (Bt = this.coordsAt(kt.anchor, kt.anchor > kt.head ? -1 : 1)) && (St = {
          left: Math.min(St.left, Bt.left),
          top: Math.min(St.top, Bt.top),
          right: Math.max(St.right, Bt.right),
          bottom: Math.max(St.bottom, Bt.bottom)
        });
        let Nt = YB(this.view),
          gt = {
            left: St.left - Nt.left,
            top: St.top - Nt.top,
            right: St.right + Nt.right,
            bottom: St.bottom + Nt.bottom
          },
          {
            offsetWidth: Lt,
            offsetHeight: Yt
          } = this.view.scrollDOM;
        if (function(tt, rt, Bt, kt, St, Nt, gt, Lt) {
            let Yt = tt.ownerDocument,
              Dt = Yt.defaultView || window;
            for (let dt = tt, xt = !1; dt && !xt;)
              if (1 == dt.nodeType) {
                let tt, nt = dt == Yt.body,
                  Ut = 1,
                  Mt = 1;
                if (nt) tt = Gt(Dt);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(dt).position) && (xt = !0), dt.scrollHeight <= dt.clientHeight && dt.scrollWidth <= dt.clientWidth) {
                    dt = dt.assignedSlot || dt.parentNode;
                    continue
                  }
                  let rt = dt.getBoundingClientRect();
                  ({
                    scaleX: Ut,
                    scaleY: Mt
                  } = Rt(dt, rt)), tt = {
                    left: rt.left,
                    right: rt.left + dt.clientWidth * Ut,
                    top: rt.top,
                    bottom: rt.top + dt.clientHeight * Mt
                  }
                }
                let it = 0,
                  Wt = 0;
                if ("nearest" == St) rt.top < tt.top + gt ? (Wt = rt.top - (tt.top + gt), Bt > 0 && rt.bottom > tt.bottom + Wt && (Wt = rt.bottom - tt.bottom + gt)) : rt.bottom > tt.bottom - gt && (Wt = rt.bottom - tt.bottom + gt, Bt < 0 && rt.top - Wt < tt.top && (Wt = rt.top - (tt.top + gt)));
                else {
                  let kt = rt.bottom - rt.top,
                    Nt = tt.bottom - tt.top;
                  Wt = ("center" == St && kt <= Nt ? rt.top + kt / 2 - Nt / 2 : "start" == St || "center" == St && Bt < 0 ? rt.top - gt : rt.bottom - Nt + gt) - tt.top
                }
                if ("nearest" == kt ? rt.left < tt.left + Nt ? (it = rt.left - (tt.left + Nt), Bt > 0 && rt.right > tt.right + it && (it = rt.right - tt.right + Nt)) : rt.right > tt.right - Nt && (it = rt.right - tt.right + Nt, Bt < 0 && rt.left < tt.left + it && (it = rt.left - (tt.left + Nt))) : it = ("center" == kt ? rt.left + (rt.right - rt.left) / 2 - (tt.right - tt.left) / 2 : "start" == kt == Lt ? rt.left - Nt : rt.right - (tt.right - tt.left) + Nt) - tt.left, it || Wt)
                  if (nt) Dt.scrollBy(it, Wt);
                  else {
                    let tt = 0,
                      Bt = 0;
                    if (Wt) {
                      let tt = dt.scrollTop;
                      dt.scrollTop += Wt / Mt, Bt = (dt.scrollTop - tt) * Mt
                    }
                    if (it) {
                      let rt = dt.scrollLeft;
                      dt.scrollLeft += it / Ut, tt = (dt.scrollLeft - rt) * Ut
                    }
                    rt = {
                      left: rt.left - tt,
                      top: rt.top - Bt,
                      right: rt.right - tt,
                      bottom: rt.bottom - Bt
                    }, tt && Math.abs(tt - it) < 1 && (kt = "nearest"), Bt && Math.abs(Bt - Wt) < 1 && (St = "nearest")
                  } if (nt) break;
                (rt.top < tt.top || rt.bottom > tt.bottom || rt.left < tt.left || rt.right > tt.right) && (rt = {
                  left: Math.max(rt.left, tt.left),
                  right: Math.min(rt.right, tt.right),
                  top: Math.max(rt.top, tt.top),
                  bottom: Math.min(rt.bottom, tt.bottom)
                }), dt = dt.assignedSlot || dt.parentNode
              } else {
                if (11 != dt.nodeType) break;
                dt = dt.host
              }
          }(this.view.scrollDOM, gt, kt.head < kt.anchor ? -1 : 1, tt.x, tt.y, Math.max(Math.min(tt.xMargin, Lt), -Lt), Math.max(Math.min(tt.yMargin, Yt), -Yt), this.view.textDirection == dr.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (St.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || St.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let tt = this.view.docView.lineAt(kt.head, 1);
          tt && tt.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(tt) {
        let rt = tt => tt.isWidget() || tt.children.some(rt);
        return rt(this.tile.resolveBlock(tt, 1).tile)
      }
      destroy() {
        TB(this.tile)
      }
    }

    function TB(tt, rt) {
      let Bt = null === rt || void 0 === rt ? void 0 : rt.get(tt);
      if (1 != Bt) {
        null == Bt && tt.destroy();
        for (let Bt of tt.children) TB(Bt, rt)
      }
    }

    function uB(tt, rt) {
      let Bt = tt.observer.selectionRange;
      if (!Bt.focusNode) return null;
      let kt = Lr(Bt.focusNode, Bt.focusOffset),
        St = Yr(Bt.focusNode, Bt.focusOffset),
        Nt = kt || St;
      if (St && kt && St.node != kt.node) {
        let rt = UB.get(St.node);
        if (!rt || rt.isText() && rt.text != St.node.nodeValue) Nt = St;
        else if (tt.docView.lastCompositionAfterCursor) {
          let tt = UB.get(kt.node);
          !tt || tt.isText() && tt.text != kt.node.nodeValue || (Nt = St)
        }
      }
      if (tt.docView.lastCompositionAfterCursor = Nt != kt, !Nt) return null;
      let gt = rt - Nt.offset;
      return {
        from: gt,
        to: gt + Nt.node.nodeValue.length,
        node: Nt.node
      }
    }
    let JB = class {
      constructor() {
        this.changes = []
      }
      compareRange(tt, rt) {
        Tt(tt, rt, this.changes)
      }
      comparePoint(tt, rt) {
        Tt(tt, rt, this.changes)
      }
      boundChange(tt) {
        Tt(tt, tt, this.changes)
      }
    };
    class AB {
      constructor() {
        this.changes = []
      }
      compareRange(tt, rt) {
        Tt(tt, rt, this.changes)
      }
      comparePoint() {}
      boundChange(tt) {
        Tt(tt, tt, this.changes)
      }
    }
    class qB extends mt {
      constructor(tt) {
        super(), this.height = tt
      }
      toDOM() {
        let tt = document.createElement("div");
        return tt.className = "cm-gap", this.updateDOM(tt), tt
      }
      eq(tt) {
        return tt.height == this.height
      }
      updateDOM(tt) {
        return tt.style.height = this.height + "px", !0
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

    function zB(tt, rt, Bt) {
      let kt = tt.lineBlockAt(rt);
      if (Array.isArray(kt.type)) {
        let tt;
        for (let St of kt.type) {
          if (St.from > rt) break;
          if (!(St.to < rt)) {
            if (St.from < rt && St.to > rt) return St;
            tt && (St.type != yt.Text || tt.type == St.type && !(Bt < 0 ? St.from < rt : St.to > rt)) || (tt = St)
          }
        }
        return tt || kt
      }
      return kt
    }

    function lB(tt, rt, Bt, kt) {
      let St = tt.state.doc.lineAt(rt.head),
        Nt = tt.bidiSpans(St),
        gt = tt.textDirectionAt(St.from);
      for (let Lt = rt, Yt = null;;) {
        let rt = br(St, Nt, gt, Lt, Bt),
          Dt = cr;
        if (!rt) {
          if (St.number == (Bt ? tt.state.doc.lines : 1)) return Lt;
          Dt = "\n", St = tt.state.doc.line(St.number + (Bt ? 1 : -1)), Nt = tt.bidiSpans(St), rt = tt.visualLineSide(St, !Bt)
        }
        if (Yt) {
          if (!Yt(Dt)) return Lt
        } else {
          if (!kt) return rt;
          Yt = kt(Dt)
        }
        Lt = rt
      }
    }

    function oB(tt, rt, Bt) {
      for (;;) {
        let kt = 0;
        for (let St of tt) St.between(rt - 1, rt + 1, ((tt, St, Nt) => {
          if (rt > tt && rt < St) {
            let Nt = kt || Bt || (rt - tt < St - rt ? -1 : 1);
            rt = Nt < 0 ? tt : St, kt = Nt
          }
        }));
        if (!kt) return rt
      }
    }

    function eB(tt, rt) {
      let Bt = null;
      for (let St = 0; St < rt.Kn.length; St++) {
        let Nt = rt.Kn[St],
          gt = null;
        if (Nt.empty) {
          let rt = oB(tt, Nt.from, 0);
          rt != Nt.from && (gt = kt.m.cursor(rt, -1))
        } else {
          let rt = oB(tt, Nt.from, -1),
            Bt = oB(tt, Nt.to, 1);
          rt == Nt.from && Bt == Nt.to || (gt = kt.m.range(Nt.from == Nt.anchor ? rt : Bt, Nt.from == Nt.head ? rt : Bt))
        }
        gt && (Bt || (Bt = rt.Kn.slice()), Bt[St] = gt)
      }
      return Bt ? kt.m.create(Bt, rt.mainIndex) : rt
    }

    function HB(tt, rt, Bt) {
      let St = oB(tt.state.facet(SB).map((rt => rt(tt))), Bt.from, rt.head > Bt.from ? -1 : 1);
      return St == Bt.from ? Bt : kt.m.cursor(St, St < Bt.from ? 1 : -1)
    }
    class vB {
      constructor(tt, rt) {
        this.pos = tt, this.assoc = rt
      }
    }

    function IB(tt, rt, Bt, St) {
      let Nt, gt = tt.contentDOM.getBoundingClientRect(),
        Lt = gt.top + tt.viewState.paddingTop,
        {
          x: Yt,
          y: Dt
        } = rt,
        dt = Dt - Lt;
      for (;;) {
        if (dt < 0) return new vB(0, 1);
        if (dt > tt.viewState.docHeight) return new vB(tt.state.doc.length, -1);
        if (Nt = tt.elementAtHeight(dt), null == St) break;
        if (Nt.type == yt.Text) {
          if (St < 0 ? Nt.to < tt.viewport.from : Nt.from > tt.viewport.to) break;
          let rt = tt.docView.coordsAt(St < 0 ? Nt.from : Nt.to, St > 0 ? -1 : 1);
          if (rt && (St < 0 ? rt.top <= dt + Lt : rt.bottom >= dt + Lt)) break
        }
        let rt = tt.viewState.heightOracle.textHeight / 2;
        dt = St > 0 ? Nt.bottom + rt : Nt.top - rt
      }
      if (tt.viewport.from >= Nt.to || tt.viewport.to <= Nt.from) {
        if (Bt) return null;
        if (Nt.type == yt.Text) {
          let rt = function(tt, rt, Bt, St, Nt) {
            let gt = Math.round((St - rt.left) * tt.defaultCharacterWidth);
            if (tt.lineWrapping && Bt.height > 1.5 * tt.defaultLineHeight) {
              let rt = tt.viewState.heightOracle.textHeight;
              gt += Math.floor((Nt - Bt.top - .5 * (tt.defaultLineHeight - rt)) / rt) * tt.viewState.heightOracle.lineLength
            }
            let Lt = tt.state.sliceDoc(Bt.from, Bt.to);
            return Bt.from + (0, kt._)(Lt, gt, tt.state.tabSize)
          }(tt, gt, Nt, Yt, Dt);
          return new vB(rt, rt == Nt.from ? 1 : -1)
        }
      }
      if (Nt.type != yt.Text) return dt < (Nt.top + Nt.bottom) / 2 ? new vB(Nt.from, 1) : new vB(Nt.to, -1);
      let xt = tt.docView.lineAt(Nt.from, 2);
      return xt && xt.length == Nt.length || (xt = tt.docView.lineAt(Nt.from, -2)), new GB(tt, Yt, Dt, tt.textDirectionAt(Nt.from)).scanTile(xt, Nt.from)
    }
    class GB {
      constructor(tt, rt, Bt, kt) {
        this.view = tt, this.x = rt, this.y = Bt, this.baseDir = kt, this.line = null, this.spans = null
      }
      bidiSpansAt(tt) {
        return (!this.line || this.line.from > tt || this.line.to < tt) && (this.line = this.view.state.doc.lineAt(tt), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(tt, rt) {
        let {
          line: Bt,
          spans: kt
        } = this.bidiSpansAt(tt);
        return kt[Xr.find(kt, tt - Bt.from, -1, rt)].level == this.baseDir
      }
      dirAt(tt, rt) {
        let {
          line: Bt,
          spans: kt
        } = this.bidiSpansAt(tt);
        return kt[Xr.find(kt, tt - Bt.from, -1, rt)].dir
      }
      bidiIn(tt, rt) {
        let {
          spans: Bt,
          line: kt
        } = this.bidiSpansAt(tt);
        return Bt.length > 1 || Bt.length && (Bt[0].level != this.baseDir || Bt[0].to + kt.from < rt)
      }
      scan(tt, rt) {
        let Bt, kt, St, Nt = 0,
          gt = tt.length - 1,
          Lt = new Set,
          Yt = this.bidiIn(tt[0], tt[gt]),
          Dt = -1,
          dt = 1e9;
        tt: for (; Nt < gt;) {
          let xt = gt - Nt,
            nt = Nt + gt >> 1;
          rt: if (Lt.has(nt)) {
            let tt = Nt + Math.floor(Math.random() * xt);
            for (let rt = 0; rt < xt; rt++) {
              if (!Lt.has(tt)) {
                nt = tt;
                break rt
              }
              tt++, tt == gt && (tt = Nt)
            }
            break tt
          } Lt.add(nt);
          let Ut = rt(nt);
          if (Ut)
            for (let rt = 0; rt < Ut.length; rt++) {
              let Lt = Ut[rt],
                xt = 0;
              if (!(0 == Lt.width && Ut.length > 1)) {
                if (Lt.bottom < this.y)(!Bt || Bt.bottom < Lt.bottom) && (Bt = Lt), xt = 1;
                else if (Lt.top > this.y)(!kt || kt.top > Lt.top) && (kt = Lt), xt = -1;
                else {
                  let tt = Lt.left > this.x ? this.x - Lt.left : Lt.right < this.x ? this.x - Lt.right : 0,
                    rt = Math.abs(tt);
                  rt < dt && (Dt = nt, dt = rt, St = Lt), tt && (xt = tt < 0 == (this.baseDir == dr.LTR) ? -1 : 1)
                } - 1 != xt || Yt && !this.baseDirAt(tt[nt], 1) ? 1 != xt || Yt && !this.baseDirAt(tt[nt + 1], -1) || (Nt = nt + 1) : gt = nt
              }
            }
        }
        if (!St) {
          let St = Bt && (!kt || this.y - Bt.bottom < kt.top - this.y) ? Bt : kt;
          return this.y = (St.top + St.bottom) / 2, this.scan(tt, rt)
        }
        if (dt) {
          if (Bt && Bt.bottom > St.top) return this.y = Bt.bottom - 1, this.scan(tt, rt);
          if (kt && kt.top < St.bottom) return this.y = kt.top + 1, this.scan(tt, rt)
        }
        let xt = (Yt ? this.dirAt(tt[Dt], 1) : this.baseDir) == dr.LTR;
        return {
          i: Dt,
          after: this.x > (St.left + St.right) / 2 == xt
        }
      }
      scanText(tt, rt) {
        let Bt = [];
        for (let Nt = 0; Nt < tt.length; Nt = (0, kt.Z)(tt.text, Nt)) Bt.push(rt + Nt);
        Bt.push(rt + tt.length);
        let St = this.scan(Bt, (kt => {
          let St = Bt[kt] - rt,
            Nt = Bt[kt + 1] - rt;
          return Sr(tt.dom, St, Nt).getClientRects()
        }));
        return St.after ? new vB(Bt[St.i + 1], -1) : new vB(Bt[St.i], 1)
      }
      scanTile(tt, rt) {
        if (!tt.length) return new vB(rt, 1);
        if (1 == tt.children.length) {
          let Bt = tt.children[0];
          if (Bt.isText()) return this.scanText(Bt, rt);
          if (Bt.isComposite()) return this.scanTile(Bt, rt)
        }
        let Bt = [rt];
        for (let gt = 0, Lt = rt; gt < tt.children.length; gt++) Bt.push(Lt += tt.children[gt].length);
        let kt = this.scan(Bt, (rt => {
            let Bt = tt.children[rt];
            return 48 & Bt.flags ? null : (1 == Bt.dom.nodeType ? Bt.dom : Sr(Bt.dom, 0, Bt.length)).getClientRects()
          })),
          St = tt.children[kt.i],
          Nt = Bt[kt.i];
        return St.isText() ? this.scanText(St, Nt) : St.isComposite() ? this.scanTile(St, Nt) : kt.after ? new vB(Bt[kt.i + 1], -1) : new vB(Nt, 1)
      }
    }
    const RB = "\uffff";
    class EB {
      constructor(tt, rt) {
        this.points = tt, this.view = rt, this.text = "", this.lineSeparator = rt.state.facet(kt.o.lineSeparator)
      }
      append(tt) {
        this.text += tt
      }
      lineBreak() {
        this.text += RB
      }
      readRange(tt, rt) {
        if (!tt) return this;
        let Bt = tt.parentNode;
        for (let kt = tt;;) {
          this.findPointBefore(Bt, kt);
          let tt = this.text.length;
          this.readNode(kt);
          let St = UB.get(kt),
            Nt = kt.nextSibling;
          if (Nt == rt) {
            (null === St || void 0 === St ? void 0 : St.breakAfter) && !Nt && Bt != this.view.contentDOM && this.lineBreak();
            break
          }
          let gt = UB.get(Nt);
          (St && gt ? St.breakAfter : (St ? St.breakAfter : et(kt)) || et(Nt) && ("BR" != kt.nodeName || (null === St || void 0 === St ? void 0 : St.isWidget())) && this.text.length > tt) && !rk(Nt, rt) && this.lineBreak(), kt = Nt
        }
        return this.findPointBefore(Bt, rt), this
      }
      readTextNode(tt) {
        let rt = tt.nodeValue;
        for (let Bt of this.points) Bt.node == tt && (Bt.pos = this.text.length + Math.min(Bt.offset, rt.length));
        for (let Bt = 0, kt = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let St, Nt = -1,
            gt = 1;
          if (this.lineSeparator ? (Nt = rt.indexOf(this.lineSeparator, Bt), gt = this.lineSeparator.length) : (St = kt.exec(rt)) && (Nt = St.index, gt = St[0].length), this.append(rt.slice(Bt, Nt < 0 ? rt.length : Nt)), Nt < 0) break;
          if (this.lineBreak(), gt > 1)
            for (let rt of this.points) rt.node == tt && rt.pos > this.text.length && (rt.pos -= gt - 1);
          Bt = Nt + gt
        }
      }
      readNode(tt) {
        let rt = UB.get(tt),
          Bt = rt && rt.overrideDOMText;
        if (null != Bt) {
          this.findPointInside(tt, Bt.length);
          for (let tt = Bt.iter(); !tt.next().done;) tt.lineBreak ? this.lineBreak() : this.append(tt.value)
        } else 3 == tt.nodeType ? this.readTextNode(tt) : "BR" == tt.nodeName ? tt.nextSibling && this.lineBreak() : 1 == tt.nodeType && this.readRange(tt.firstChild, null)
      }
      findPointBefore(tt, rt) {
        for (let Bt of this.points) Bt.node == tt && tt.childNodes[Bt.offset] == rt && (Bt.pos = this.text.length)
      }
      findPointInside(tt, rt) {
        for (let Bt of this.points)(3 == tt.nodeType ? Bt.node == tt : tt.contains(Bt.node)) && (Bt.pos = this.text.length + (tk(tt, Bt.node, Bt.offset) ? rt : 0))
      }
    }

    function tk(tt, rt, Bt) {
      for (;;) {
        if (!rt || Bt < vt(rt)) return !1;
        if (rt == tt) return !0;
        Bt = ot(rt) + 1, rt = rt.parentNode
      }
    }

    function rk(tt, rt) {
      let Bt;
      for (; tt != rt && tt; tt = tt.nextSibling) {
        let rt = UB.get(tt);
        if (!(null === rt || void 0 === rt ? void 0 : rt.isWidget())) return !1;
        rt && (Bt || (Bt = [])).push(rt)
      }
      if (Bt)
        for (let kt of Bt) {
          let tt = kt.overrideDOMText;
          if (null === tt || void 0 === tt ? void 0 : tt.length) return !1
        }
      return !0
    }
    class Bk {
      constructor(tt, rt) {
        this.node = tt, this.offset = rt, this.pos = -1
      }
    }
    class kk {
      constructor(tt, rt, Bt, St) {
        this.typeOver = St, this.bounds = null, this.text = "", this.domChanged = rt > -1;
        let {
          impreciseHead: Nt,
          impreciseAnchor: gt
        } = tt.docView, Lt = tt.state.selection;
        if (tt.state.readOnly && rt > -1) this.newSel = null;
        else if (rt > -1 && (this.bounds = Sk(tt.docView.tile, rt, Bt, 0))) {
          let rt = Nt || gt ? [] : function(tt) {
              let rt = [];
              if (tt.root.activeElement != tt.contentDOM) return rt;
              let {
                anchorNode: Bt,
                anchorOffset: kt,
                focusNode: St,
                focusOffset: Nt
              } = tt.observer.selectionRange;
              Bt && (rt.push(new Bk(Bt, kt)), St == Bt && Nt == kt || rt.push(new Bk(St, Nt)));
              return rt
            }(tt),
            Bt = new EB(rt, tt);
          Bt.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Bt.text, this.newSel = function(tt, rt) {
            if (0 == tt.length) return null;
            let Bt = tt[0].pos,
              St = 2 == tt.length ? tt[1].pos : Bt;
            return Bt > -1 && St > -1 ? kt.m.single(Bt + rt, St + rt) : null
          }(rt, this.bounds.from)
        } else {
          let rt = tt.observer.selectionRange,
            Bt = Nt && Nt.node == rt.focusNode && Nt.offset == rt.focusOffset || !At(tt.contentDOM, rt.focusNode) ? Lt.main.head : tt.docView.posFromDOM(rt.focusNode, rt.focusOffset),
            St = gt && gt.node == rt.anchorNode && gt.offset == rt.anchorOffset || !At(tt.contentDOM, rt.anchorNode) ? Lt.main.anchor : tt.docView.posFromDOM(rt.anchorNode, rt.anchorOffset),
            Yt = tt.viewport;
          if ((ht.ios || ht.chrome) && Lt.main.empty && Bt != St && (Yt.from > 0 || Yt.to < tt.state.doc.length)) {
            let rt = Math.min(Bt, St),
              kt = Math.max(Bt, St),
              Nt = Yt.from - rt,
              gt = Yt.to - kt;
            0 != Nt && 1 != Nt && 0 != rt || 0 != gt && -1 != gt && kt != tt.state.doc.length || (Bt = 0, St = tt.state.doc.length)
          }
          if (tt.inputState.composing > -1 && Lt.Kn.length > 1) this.newSel = Lt.replaceRange(kt.m.range(St, Bt));
          else if (tt.lineWrapping && St == Bt && (!Lt.main.empty || Lt.main.head != Bt) && tt.inputState.lastTouchTime > Date.now() - 100) {
            let rt = tt.coordsAtPos(Bt, -1),
              St = 0;
            rt && (St = tt.inputState.lastTouchY <= rt.bottom ? -1 : 1), this.newSel = kt.m.create([kt.m.cursor(Bt, St)])
          } else this.newSel = kt.m.single(St, Bt)
        }
      }
    }

    function Sk(tt, rt, Bt, kt) {
      if (tt.isComposite()) {
        let St = -1,
          Nt = -1,
          gt = -1,
          Lt = -1;
        for (let Yt = 0, Dt = kt, dt = kt; Yt < tt.children.length; Yt++) {
          let kt = tt.children[Yt],
            xt = Dt + kt.length;
          if (Dt < rt && xt > Bt) return Sk(kt, rt, Bt, Dt);
          if (xt >= rt && -1 == St && (St = Yt, Nt = Dt), Dt > Bt && kt.dom.parentNode == tt.dom) {
            gt = Yt, Lt = dt;
            break
          }
          dt = xt, Dt = xt + kt.breakAfter
        }
        return {
          from: Nt,
          to: Lt < 0 ? kt + tt.length : Lt,
          startDOM: (St ? tt.children[St - 1].dom.nextSibling : null) || tt.dom.firstChild,
          endDOM: gt < tt.children.length && gt >= 0 ? tt.children[gt].dom : null
        }
      }
      return tt.isText() ? {
        from: kt,
        to: kt + tt.length,
        startDOM: tt.dom,
        endDOM: tt.dom.nextSibling
      } : null
    }

    function Nk(tt, rt) {
      let Bt, {
          newSel: St
        } = rt,
        {
          state: Nt
        } = tt,
        gt = Nt.selection.main,
        Lt = tt.inputState.lastKeyTime > Date.now() - 100 ? tt.inputState.lastKeyCode : -1;
      if (rt.bounds) {
        let {
          from: tt,
          to: St
        } = rt.bounds, Yt = gt.from, Dt = null;
        (8 === Lt || ht.android && rt.text.length < St - tt) && (Yt = gt.to, Dt = "end");
        let dt, xt, nt = Nt.doc.sliceString(tt, St, RB);
        !gt.empty && gt.from >= tt && gt.to <= St && (rt.typeOver || nt != rt.text) && nt.slice(0, gt.from - tt) == rt.text.slice(0, gt.from - tt) && nt.slice(gt.to - tt) == rt.text.slice(dt = rt.text.length - (nt.length - (gt.to - tt))) ? Bt = {
          from: gt.from,
          to: gt.to,
          insert: kt.O.of(rt.text.slice(gt.from - tt, dt).split(RB))
        } : (xt = Lk(nt, rt.text, Yt - tt, Dt)) && (ht.chrome && 13 == Lt && xt.toB == xt.from + 2 && rt.text.slice(xt.from, xt.toB) == RB + RB && xt.toB--, Bt = {
          from: tt + xt.from,
          to: tt + xt.toA,
          insert: kt.O.of(rt.text.slice(xt.from, xt.toB).split(RB))
        })
      } else St && (!tt.hasFocus && Nt.facet(Hr) || Yk(St, gt)) && (St = null);
      if (!Bt && !St) return !1;
      if ((ht.mac || ht.android) && Bt && Bt.from == Bt.to && Bt.from == gt.head - 1 && /^\. ?$/.test(Bt.insert.toString()) && "off" == tt.contentDOM.getAttribute("autocorrect") ? (St && 2 == Bt.insert.length && (St = kt.m.single(St.main.anchor - 1, St.main.head - 1)), Bt = {
          from: Bt.from,
          to: Bt.to,
          insert: kt.O.of([Bt.insert.toString().replace(".", " ")])
        }) : Nt.doc.lineAt(gt.from).to < gt.to && tt.docView.lineHasWidget(gt.to) && tt.inputState.insertingTextAt > Date.now() - 50 ? Bt = {
          from: gt.from,
          to: gt.to,
          insert: Nt.toText(tt.inputState.insertingText)
        } : ht.chrome && Bt && Bt.from == Bt.to && Bt.from == gt.head && "\n " == Bt.insert.toString() && tt.lineWrapping && (St && (St = kt.m.single(St.main.anchor - 1, St.main.head - 1)), Bt = {
          from: gt.from,
          to: gt.to,
          insert: kt.O.of([" "])
        }), Bt) return gk(tt, Bt, St, Lt);
      if (St && !Yk(St, gt)) {
        let rt = !1,
          Bt = "select";
        return tt.inputState.lastSelectionTime > Date.now() - 50 && ("select" == tt.inputState.lastSelectionOrigin && (rt = !0), Bt = tt.inputState.lastSelectionOrigin, "select.pointer" == Bt && (St = eB(Nt.facet(SB).map((rt => rt(tt))), St))), tt.dispatch({
          selection: St,
          scrollIntoView: rt,
          userEvent: Bt
        }), !0
      }
      return !1
    }

    function gk(tt, rt, Bt) {
      let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (ht.ios && tt.inputState.flushIOSKey(rt)) return !0;
      let Nt = tt.state.selection.main;
      if (ht.android && (rt.to == Nt.to && (rt.from == Nt.from || rt.from == Nt.from - 1 && " " == tt.state.sliceDoc(rt.from, Nt.from)) && 1 == rt.insert.length && 2 == rt.insert.lines && Nr(tt.contentDOM, "Enter", 13) || (rt.from == Nt.from - 1 && rt.to == Nt.to && 0 == rt.insert.length || 8 == St && rt.insert.length < rt.to - rt.from && rt.to > Nt.head) && Nr(tt.contentDOM, "Backspace", 8) || rt.from == Nt.from && rt.to == Nt.to + 1 && 0 == rt.insert.length && Nr(tt.contentDOM, "Delete", 46))) return !0;
      let gt, Lt = rt.insert.toString();
      tt.inputState.composing >= 0 && tt.inputState.composing++;
      let Yt = () => gt || (gt = function(tt, rt, Bt) {
        let St, Nt = tt.state,
          gt = Nt.selection.main,
          Lt = -1;
        if (rt.from == rt.to && rt.from < gt.from || rt.from > gt.to) {
          let Bt = rt.from < gt.from ? -1 : 1,
            kt = Bt < 0 ? gt.from : gt.to,
            St = oB(Nt.facet(SB).map((rt => rt(tt))), kt, Bt);
          rt.from == St && (Lt = St)
        }
        if (Lt > -1) St = {
          changes: rt,
          selection: kt.m.cursor(rt.from + rt.insert.length, -1)
        };
        else if (rt.from >= gt.from && rt.to <= gt.to && rt.to - rt.from >= (gt.to - gt.from) / 3 && (!Bt || Bt.main.empty && Bt.main.from == rt.from + rt.insert.length) && tt.inputState.composing < 0) {
          let Bt = gt.from < rt.from ? Nt.sliceDoc(gt.from, rt.from) : "",
            kt = gt.to > rt.to ? Nt.sliceDoc(rt.to, gt.to) : "";
          St = Nt.replaceSelection(tt.state.toText(Bt + rt.insert.sliceString(0, void 0, tt.state.lineBreak) + kt))
        } else {
          let Lt = Nt.changes(rt),
            Yt = Bt && Bt.main.to <= Lt.newLength ? Bt.main : void 0;
          if (Nt.selection.Kn.length > 1 && (tt.inputState.composing >= 0 || tt.inputState.compositionPendingChange) && rt.to <= gt.to + 10 && rt.to >= gt.to - 10) {
            let Dt, dt = tt.state.sliceDoc(rt.from, rt.to),
              xt = Bt && uB(tt, Bt.main.head);
            if (xt) {
              let tt = rt.insert.length - (rt.to - rt.from);
              Dt = {
                from: xt.from,
                to: xt.to - tt
              }
            } else Dt = tt.state.doc.lineAt(gt.head);
            let nt = gt.to - rt.to;
            St = Nt.changeByRange((Bt => {
              if (Bt.from == gt.from && Bt.to == gt.to) return {
                changes: Lt,
                range: Yt || Bt.map(Lt)
              };
              let St = Bt.to - nt,
                xt = St - dt.length;
              if (tt.state.sliceDoc(xt, St) != dt || St >= Dt.from && xt <= Dt.to) return {
                range: Bt
              };
              let Ut = Nt.changes({
                  from: xt,
                  to: St,
                  insert: rt.insert
                }),
                Mt = Bt.to - gt.to;
              return {
                changes: Ut,
                range: Yt ? kt.m.range(Math.max(0, Yt.anchor + Mt), Math.max(0, Yt.head + Mt)) : Bt.map(Ut)
              }
            }))
          } else St = {
            changes: Lt,
            selection: Yt && Nt.selection.replaceRange(Yt)
          }
        }
        let Yt = "input.type";
        (tt.composing || tt.inputState.compositionPendingChange && tt.inputState.compositionEndedAt > Date.now() - 50) && (tt.inputState.compositionPendingChange = !1, Yt += ".compose", tt.inputState.compositionFirstChange && (Yt += ".start", tt.inputState.compositionFirstChange = !1));
        return Nt.update(St, {
          userEvent: Yt,
          scrollIntoView: !0
        })
      }(tt, rt, Bt));
      return tt.state.facet(Cr).some((Bt => Bt(tt, rt.from, rt.to, Lt, Yt))) || tt.dispatch(Yt()), !0
    }

    function Lk(tt, rt, Bt, kt) {
      let St = Math.min(tt.length, rt.length),
        Nt = 0;
      for (; Nt < St && tt.charCodeAt(Nt) == rt.charCodeAt(Nt);) Nt++;
      if (Nt == St && tt.length == rt.length) return null;
      let gt = tt.length,
        Lt = rt.length;
      for (; gt > 0 && Lt > 0 && tt.charCodeAt(gt - 1) == rt.charCodeAt(Lt - 1);) gt--, Lt--;
      if ("end" == kt) {
        Bt -= gt + Math.max(0, Nt - Math.min(gt, Lt)) - Nt
      }
      if (gt < Nt && tt.length < rt.length) {
        Nt -= Bt <= Nt && Bt >= gt ? Nt - Bt : 0, Lt = Nt + (Lt - gt), gt = Nt
      } else if (Lt < Nt) {
        Nt -= Bt <= Nt && Bt >= Lt ? Nt - Bt : 0, gt = Nt + (gt - Lt), Lt = Nt
      }
      return {
        from: Nt,
        toA: gt,
        toB: Lt
      }
    }

    function Yk(tt, rt) {
      return rt.head == tt.main.head && rt.anchor == tt.main.anchor
    }
    class Dk {
      setSelectionOrigin(tt) {
        this.lastSelectionOrigin = tt, this.lastSelectionTime = Date.now()
      }
      constructor(tt) {
        this.view = tt, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = tt.hasFocus, ht.safari && tt.contentDOM.addEventListener("input", (() => null)), ht.gecko && function(tt) {
          ak.has(tt) || (ak.add(tt), tt.addEventListener("copy", (() => {})), tt.addEventListener("cut", (() => {})))
        }(tt.contentDOM.ownerDocument)
      }
      handleEvent(tt) {
        (function(tt, rt) {
          if (!rt.bubbles) return !0;
          if (rt.defaultPrevented) return !1;
          for (let Bt, kt = rt.target; kt != tt.contentDOM; kt = kt.parentNode)
            if (!kt || 11 == kt.nodeType || (Bt = UB.get(kt)) && Bt.isWidget() && !Bt.isHidden && Bt.widget.ignoreEvent(rt)) return !1;
          return !0
        })(this.view, tt) && !this.ignoreDuringComposition(tt) && ("keydown" == tt.type && this.keydown(tt) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(tt.type, tt))) : this.runHandlers(tt.type, tt)))
      }
      runHandlers(tt, rt) {
        let Bt = this.handlers[tt];
        if (Bt) {
          for (let tt of Bt.observers) tt(this.view, rt);
          for (let tt of Bt.handlers) {
            if (rt.defaultPrevented) break;
            if (tt(this.view, rt)) {
              rt.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(tt) {
        let rt = xk(tt),
          Bt = this.handlers,
          kt = this.view.contentDOM;
        for (let St in rt)
          if ("scroll" != St) {
            let tt = !rt[St].handlers.length,
              Nt = Bt[St];
            Nt && tt != !Nt.handlers.length && (kt.removeEventListener(St, this.handleEvent), Nt = null), Nt || kt.addEventListener(St, this.handleEvent, {
              passive: tt
            })
          } for (let St in Bt) "scroll" == St || rt[St] || kt.removeEventListener(St, this.handleEvent);
        this.handlers = rt
      }
      keydown(tt) {
        if (this.lastKeyCode = tt.keyCode, this.lastKeyTime = Date.now(), 9 == tt.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != tt.keyCode && Mk.indexOf(tt.keyCode) < 0 && (this.tabFocusMode = -1), ht.android && ht.chrome && !tt.synthetic && (13 == tt.keyCode || 8 == tt.keyCode)) return this.view.observer.delayAndroidKey(tt.key, tt.keyCode), !0;
        let rt;
        return !ht.ios || tt.synthetic || tt.altKey || tt.metaKey || tt.shiftKey || !((rt = nk.find((rt => rt.keyCode == tt.keyCode))) && !tt.ctrlKey || Uk.indexOf(tt.key) > -1 && tt.ctrlKey) ? (229 != tt.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = rt || tt, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(tt) {
        let rt = this.pendingIOSKey;
        return !!rt && (!("Enter" == rt.key && tt && tt.from < tt.to && /^\S+$/.test(tt.insert.toString())) && (this.pendingIOSKey = void 0, Nr(this.view.contentDOM, rt.key, rt.keyCode, rt instanceof KeyboardEvent ? rt : void 0)))
      }
      ignoreDuringComposition(tt) {
        return !(!/^key/.test(tt.type) || tt.synthetic) && (this.composing > 0 || !!(ht.safari && !ht.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(tt) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = tt
      }
      update(tt) {
        this.view.observer.update(tt), this.mouseSelection && this.mouseSelection.update(tt), this.draggedContent && tt.docChanged && (this.draggedContent = this.draggedContent.map(tt.changes)), tt.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function dk(tt, rt) {
      return (Bt, kt) => {
        try {
          return rt.call(tt, kt, Bt)
        } catch (St) {
          er(Bt.state, St)
        }
      }
    }

    function xk(tt) {
      let rt = Object.create(null);

      function Bt(tt) {
        return rt[tt] || (rt[tt] = {
          observers: [],
          handlers: []
        })
      }
      for (let kt of tt) {
        let tt = kt.spec,
          rt = tt && tt.plugin.domEventHandlers,
          St = tt && tt.plugin.domEventObservers;
        if (rt)
          for (let Nt in rt) {
            let tt = rt[Nt];
            tt && Bt(Nt).handlers.push(dk(kt.value, tt))
          }
        if (St)
          for (let Nt in St) {
            let tt = St[Nt];
            tt && Bt(Nt).observers.push(dk(kt.value, tt))
          }
      }
      for (let kt in fk) Bt(kt).handlers.push(fk[kt]);
      for (let kt in Kk) Bt(kt).observers.push(Kk[kt]);
      return rt
    }
    const nk = [{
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
      Uk = "dthko",
      Mk = [16, 17, 18, 20, 91, 92, 224, 225];

    function ik(tt) {
      return .7 * Math.max(0, tt) + 8
    }
    class Wk {
      constructor(tt, rt, Bt, St) {
        this.view = tt, this.startEvent = rt, this.style = Bt, this.mustSelect = St, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = rt, this.scrollParents = Et(tt.contentDOM), this.atoms = tt.state.facet(SB).map((rt => rt(tt)));
        let Nt = tt.contentDOM.ownerDocument;
        Nt.addEventListener("mousemove", this.move = this.move.bind(this)), Nt.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = rt.shiftKey, this.multiple = tt.state.facet(kt.o.allowMultipleSelections) && function(tt, rt) {
          let Bt = tt.state.facet(yr);
          return Bt.length ? Bt[0](rt) : ht.mac ? rt.metaKey : rt.ctrlKey
        }(tt, rt), this.dragging = !(! function(tt, rt) {
          let {
            main: Bt
          } = tt.state.selection;
          if (Bt.empty) return !1;
          let kt = Jt(tt.root);
          if (!kt || 0 == kt.rangeCount) return !0;
          let St = kt.getRangeAt(0).getClientRects();
          for (let Nt = 0; Nt < St.length; Nt++) {
            let tt = St[Nt];
            if (tt.left <= rt.clientX && tt.right >= rt.clientX && tt.top <= rt.clientY && tt.bottom >= rt.clientY) return !0
          }
          return !1
        }(tt, rt) || 1 != ck(rt)) && null
      }
      start(tt) {
        !1 === this.dragging && this.select(tt)
      }
      move(tt) {
        if (0 == tt.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (rt = this.startEvent, Bt = tt, Math.max(Math.abs(rt.clientX - Bt.clientX), Math.abs(rt.clientY - Bt.clientY)) < 10)) return;
        var rt, Bt;
        this.select(this.lastEvent = tt);
        let kt = 0,
          St = 0,
          Nt = 0,
          gt = 0,
          Lt = this.view.win.innerWidth,
          Yt = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: Nt,
          right: Lt
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: gt,
          bottom: Yt
        } = this.scrollParents.y.getBoundingClientRect());
        let Dt = YB(this.view);
        tt.clientX - Dt.left <= Nt + 6 ? kt = -ik(Nt - tt.clientX) : tt.clientX + Dt.right >= Lt - 6 && (kt = ik(tt.clientX - Lt)), tt.clientY - Dt.top <= gt + 6 ? St = -ik(gt - tt.clientY) : tt.clientY + Dt.bottom >= Yt - 6 && (St = ik(tt.clientY - Yt)), this.setScrollSpeed(kt, St)
      }
      up(tt) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || tt.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let tt = this.view.contentDOM.ownerDocument;
        tt.removeEventListener("mousemove", this.move), tt.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(tt, rt) {
        this.scrollSpeed = {
          x: tt,
          y: rt
        }, tt || rt ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: tt,
          y: rt
        } = this.scrollSpeed;
        tt && this.scrollParents.x && (this.scrollParents.x.scrollLeft += tt, tt = 0), rt && this.scrollParents.y && (this.scrollParents.y.scrollTop += rt, rt = 0), (tt || rt) && this.view.win.scrollBy(tt, rt), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(tt) {
        let {
          view: rt
        } = this, Bt = eB(this.atoms, this.style.get(tt, this.extend, this.multiple));
        !this.mustSelect && Bt.eq(rt.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Bt,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(tt) {
        tt.transactions.some((tt => tt.isUserEvent("input.type"))) ? this.destroy() : this.style.update(tt) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const fk = Object.create(null),
      Kk = Object.create(null),
      Zk = ht.ie && ht.ie_version < 15 || ht.ios && ht.webkit_version < 604;

    function Xk(tt, rt, Bt) {
      for (let kt of tt.facet(rt)) Bt = kt(Bt, tt);
      return Bt
    }

    function Qk(tt, rt) {
      rt = Xk(tt.state, Tr, rt);
      let Bt, {
          state: St
        } = tt,
        Nt = 1,
        gt = St.toText(rt),
        Lt = gt.lines == St.selection.Kn.length;
      if (null != mk && St.selection.Kn.every((tt => tt.empty)) && mk == gt.toString()) {
        let tt = -1;
        Bt = St.changeByRange((Bt => {
          let Yt = St.doc.lineAt(Bt.from);
          if (Yt.from == tt) return {
            range: Bt
          };
          tt = Yt.from;
          let Dt = St.toText((Lt ? gt.line(Nt++).text : rt) + St.lineBreak);
          return {
            changes: {
              from: Yt.from,
              insert: Dt
            },
            range: kt.m.cursor(Bt.from + Dt.length)
          }
        }))
      } else Bt = Lt ? St.changeByRange((tt => {
        let rt = gt.line(Nt++);
        return {
          changes: {
            from: tt.from,
            to: tt.to,
            insert: rt.text
          },
          range: kt.m.cursor(tt.from + rt.length)
        }
      })) : St.replaceSelection(gt);
      tt.dispatch(Bt, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function wk(tt, rt, Bt, St) {
      if (1 == St) return kt.m.cursor(rt, Bt);
      if (2 == St) return function(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          St = tt.charCategorizer(rt),
          Nt = tt.doc.lineAt(rt),
          gt = rt - Nt.from;
        if (0 == Nt.length) return kt.m.cursor(rt);
        0 == gt ? Bt = 1 : gt == Nt.length && (Bt = -1);
        let Lt = gt,
          Yt = gt;
        Bt < 0 ? Lt = (0, kt.Z)(Nt.text, gt, !1) : Yt = (0, kt.Z)(Nt.text, gt);
        let Dt = St(Nt.text.slice(Lt, Yt));
        for (; Lt > 0;) {
          let tt = (0, kt.Z)(Nt.text, Lt, !1);
          if (St(Nt.text.slice(tt, Lt)) != Dt) break;
          Lt = tt
        }
        for (; Yt < Nt.length;) {
          let tt = (0, kt.Z)(Nt.text, Yt);
          if (St(Nt.text.slice(Yt, tt)) != Dt) break;
          Yt = tt
        }
        return kt.m.range(Lt + Nt.from, Yt + Nt.from)
      }(tt.state, rt, Bt);
      {
        let St = tt.docView.lineAt(rt, Bt),
          Nt = tt.state.doc.lineAt(St ? St.posAtEnd : rt),
          gt = St ? St.posAtStart : Nt.from,
          Lt = St ? St.posAtEnd : Nt.to;
        return Lt < tt.state.doc.length && Lt == Nt.to && Lt++, kt.m.range(gt, Lt)
      }
    }
    Kk.scroll = tt => {
      tt.inputState.lastScrollTop = tt.scrollDOM.scrollTop, tt.inputState.lastScrollLeft = tt.scrollDOM.scrollLeft
    }, Kk.wheel = Kk.mousewheel = tt => {
      tt.inputState.lastWheelEvent = Date.now()
    }, fk.keydown = (tt, rt) => (tt.inputState.setSelectionOrigin("select"), 27 == rt.keyCode && 0 != tt.inputState.tabFocusMode && (tt.inputState.tabFocusMode = Date.now() + 2e3), !1), Kk.touchstart = (tt, rt) => {
      let Bt = tt.inputState,
        kt = rt.targetTouches[0];
      Bt.lastTouchTime = Date.now(), kt && (Bt.lastTouchX = kt.clientX, Bt.lastTouchY = kt.clientY), Bt.setSelectionOrigin("select.pointer")
    }, Kk.touchmove = tt => {
      tt.inputState.setSelectionOrigin("select.pointer")
    }, fk.mousedown = (tt, rt) => {
      if (tt.observer.flush(), tt.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Bt = null;
      for (let kt of tt.state.facet(pr))
        if (Bt = kt(tt, rt), Bt) break;
      if (Bt || 0 != rt.button || (Bt = function(tt, rt) {
          let Bt = tt.posAndSideAtCoords({
              x: rt.clientX,
              y: rt.clientY
            }, !1),
            St = ck(rt),
            Nt = tt.state.selection;
          return {
            update(tt) {
              tt.docChanged && (Bt.pos = tt.changes.mapPos(Bt.pos), Nt = Nt.map(tt.changes))
            },
            get(rt, gt, Lt) {
              let Yt, Dt = tt.posAndSideAtCoords({
                  x: rt.clientX,
                  y: rt.clientY
                }, !1),
                dt = wk(tt, Dt.pos, Dt.assoc, St);
              if (Bt.pos != Dt.pos && !gt) {
                let rt = wk(tt, Bt.pos, Bt.assoc, St),
                  Nt = Math.min(rt.from, dt.from),
                  gt = Math.max(rt.to, dt.to);
                dt = Nt < dt.from ? kt.m.range(Nt, gt, dt.assoc) : kt.m.range(gt, Nt, dt.assoc)
              }
              return gt ? Nt.replaceRange(Nt.main.extend(dt.from, dt.to, dt.assoc)) : Lt && 1 == St && Nt.Kn.length > 1 && (Yt = function(tt, rt) {
                for (let Bt = 0; Bt < tt.Kn.length; Bt++) {
                  let {
                    from: St,
                    to: Nt
                  } = tt.Kn[Bt];
                  if (St <= rt && Nt >= rt) return kt.m.create(tt.Kn.slice(0, Bt).concat(tt.Kn.slice(Bt + 1)), tt.mainIndex == Bt ? 0 : tt.mainIndex - (tt.mainIndex > Bt ? 1 : 0))
                }
                return null
              }(Nt, Dt.pos)) ? Yt : Lt ? Nt.addRange(dt) : kt.m.create([dt])
            }
          }
        }(tt, rt)), Bt) {
        let kt = !tt.hasFocus;
        tt.inputState.startMouseSelection(new Wk(tt, rt, Bt, kt)), kt && tt.observer.ignore((() => {
          kr(tt.contentDOM);
          let rt = tt.root.activeElement;
          rt && !rt.contains(tt.contentDOM) && rt.blur()
        }));
        let St = tt.inputState.mouseSelection;
        if (St) return St.start(rt), !1 === St.dragging
      } else tt.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const hk = ht.ie && ht.ie_version <= 11;
    let Ok = null,
      jk = 0,
      Pk = 0;

    function ck(tt) {
      if (!hk) return tt.detail;
      let rt = Ok,
        Bt = Pk;
      return Ok = tt, Pk = Date.now(), jk = !rt || Bt > Date.now() - 400 && Math.abs(rt.clientX - tt.clientX) < 2 && Math.abs(rt.clientY - tt.clientY) < 2 ? (jk + 1) % 3 : 1
    }

    function bk(tt, rt, Bt, kt) {
      if (!(Bt = Xk(tt.state, Tr, Bt))) return;
      let St = tt.posAtCoords({
          x: rt.clientX,
          y: rt.clientY
        }, !1),
        {
          draggedContent: Nt
        } = tt.inputState,
        gt = kt && Nt && function(tt, rt) {
          let Bt = tt.state.facet(Fr);
          return Bt.length ? Bt[0](rt) : ht.mac ? !rt.altKey : !rt.ctrlKey
        }(tt, rt) ? {
          from: Nt.from,
          to: Nt.to
        } : null,
        Lt = {
          from: St,
          insert: Bt
        },
        Yt = tt.state.changes(gt ? [gt, Lt] : Lt);
      tt.focus(), tt.dispatch({
        changes: Yt,
        selection: {
          anchor: Yt.mapPos(St, -1),
          head: Yt.mapPos(St, 1)
        },
        userEvent: gt ? "move.drop" : "input.drop"
      }), tt.inputState.draggedContent = null
    }
    fk.dragstart = (tt, rt) => {
      let {
        selection: {
          main: Bt
        }
      } = tt.state;
      if (rt.target.draggable) {
        let St = tt.docView.tile.nearest(rt.target);
        if (St && St.isWidget()) {
          let tt = St.posAtStart,
            rt = tt + St.length;
          (tt >= Bt.to || rt <= Bt.from) && (Bt = kt.m.range(tt, rt))
        }
      }
      let {
        inputState: St
      } = tt;
      return St.mouseSelection && (St.mouseSelection.dragging = !0), St.draggedContent = Bt, rt.dataTransfer && (rt.dataTransfer.setData("Text", Xk(tt.state, ur, tt.state.sliceDoc(Bt.from, Bt.to))), rt.dataTransfer.effectAllowed = "copyMove"), !1
    }, fk.dragend = tt => (tt.inputState.draggedContent = null, !1), fk.drop = (tt, rt) => {
      if (!rt.dataTransfer) return !1;
      if (tt.state.readOnly) return !0;
      let Bt = rt.dataTransfer.files;
      if (Bt && Bt.length) {
        let kt = Array(Bt.length),
          St = 0,
          Nt = () => {
            ++St == Bt.length && bk(tt, rt, kt.filter((tt => null != tt)).join(tt.state.lineBreak), !1)
          };
        for (let tt = 0; tt < Bt.length; tt++) {
          let rt = new FileReader;
          rt.onerror = Nt, rt.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(rt.result) || (kt[tt] = rt.result), Nt()
          }, rt.readAsText(Bt[tt])
        }
        return !0
      } {
        let Bt = rt.dataTransfer.getData("Text");
        if (Bt) return bk(tt, rt, Bt, !0), !0
      }
      return !1
    }, fk.paste = (tt, rt) => {
      if (tt.state.readOnly) return !0;
      tt.observer.flush();
      let Bt = Zk ? null : rt.clipboardData;
      return Bt ? (Qk(tt, Bt.getData("text/plain") || Bt.getData("text/uri-list")), !0) : (function(tt) {
        let rt = tt.dom.parentNode;
        if (!rt) return;
        let Bt = rt.appendChild(document.createElement("textarea"));
        Bt.style.cssText = "position: fixed; left: -10000px; top: 10px", Bt.focus(), setTimeout((() => {
          tt.focus(), Bt.remove(), Qk(tt, Bt.value)
        }), 50)
      }(tt), !1)
    };
    let mk = null;
    fk.copy = fk.cut = (tt, rt) => {
      if (!qt(tt.contentDOM, tt.observer.selectionRange)) return !1;
      let {
        text: Bt,
        Kn: kt,
        linewise: St
      } = function(tt) {
        let rt = [],
          Bt = [],
          kt = !1;
        for (let St of tt.selection.Kn) St.empty || (rt.push(tt.sliceDoc(St.from, St.to)), Bt.push(St));
        if (!rt.length) {
          let St = -1;
          for (let {
              from: kt
            }
            of tt.selection.Kn) {
            let Nt = tt.doc.lineAt(kt);
            Nt.number > St && (rt.push(Nt.text), Bt.push({
              from: Nt.from,
              to: Math.min(tt.doc.length, Nt.to + 1)
            })), St = Nt.number
          }
          kt = !0
        }
        return {
          text: Xk(tt, ur, rt.join(tt.lineBreak)),
          Kn: Bt,
          linewise: kt
        }
      }(tt.state);
      if (!Bt && !St) return !1;
      mk = St ? Bt : null, "cut" != rt.type || tt.state.readOnly || tt.dispatch({
        changes: kt,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let Nt = Zk ? null : rt.clipboardData;
      return Nt ? (Nt.clearData(), Nt.setData("text/plain", Bt), !0) : (function(tt, rt) {
        let Bt = tt.dom.parentNode;
        if (!Bt) return;
        let kt = Bt.appendChild(document.createElement("textarea"));
        kt.style.cssText = "position: fixed; left: -10000px; top: 10px", kt.value = rt, kt.focus(), kt.selectionEnd = rt.length, kt.selectionStart = 0, setTimeout((() => {
          kt.remove(), tt.focus()
        }), 50)
      }(tt, Bt), !1)
    };
    const yk = kt.b.define();

    function Fk(tt, rt) {
      let Bt = [];
      for (let kt of tt.facet(Vr)) {
        let St = kt(tt, rt);
        St && Bt.push(St)
      }
      return Bt.length ? tt.update({
        effects: Bt,
        annotations: yk.of(!0)
      }) : null
    }

    function pk(tt) {
      setTimeout((() => {
        let rt = tt.hasFocus;
        if (rt != tt.inputState.notifiedFocused) {
          let Bt = Fk(tt.state, rt);
          Bt ? tt.dispatch(Bt) : tt.update([])
        }
      }), 10)
    }
    Kk.focus = tt => {
      tt.inputState.lastFocusTime = Date.now(), tt.scrollDOM.scrollTop || !tt.inputState.lastScrollTop && !tt.inputState.lastScrollLeft || (tt.scrollDOM.scrollTop = tt.inputState.lastScrollTop, tt.scrollDOM.scrollLeft = tt.inputState.lastScrollLeft), pk(tt)
    }, Kk.blur = tt => {
      tt.observer.clearSelectionRange(), pk(tt)
    }, Kk.compositionstart = Kk.compositionupdate = tt => {
      tt.observer.editContext || (null == tt.inputState.compositionFirstChange && (tt.inputState.compositionFirstChange = !0), tt.inputState.composing < 0 && (tt.inputState.composing = 0))
    }, Kk.compositionend = tt => {
      tt.observer.editContext || (tt.inputState.composing = -1, tt.inputState.compositionEndedAt = Date.now(), tt.inputState.compositionPendingKey = !0, tt.inputState.compositionPendingChange = tt.observer.pendingRecords().length > 0, tt.inputState.compositionFirstChange = null, ht.chrome && ht.android ? tt.observer.flushSoon() : tt.inputState.compositionPendingChange ? Promise.resolve().then((() => tt.observer.flush())) : setTimeout((() => {
        tt.inputState.composing < 0 && tt.docView.hasComposition && tt.update([])
      }), 50))
    }, Kk.contextmenu = tt => {
      tt.inputState.lastContextMenu = Date.now()
    }, fk.beforeinput = (tt, rt) => {
      var Bt, kt;
      if ("insertText" != rt.inputType && "insertCompositionText" != rt.inputType || (tt.inputState.insertingText = rt.data, tt.inputState.insertingTextAt = Date.now()), "insertReplacementText" == rt.inputType && tt.observer.editContext) {
        let kt = null === (Bt = rt.dataTransfer) || void 0 === Bt ? void 0 : Bt.getData("text/plain"),
          St = rt.getTargetRanges();
        if (kt && St.length) {
          let rt = St[0],
            Bt = tt.posAtDOM(rt.startContainer, rt.startOffset),
            Nt = tt.posAtDOM(rt.endContainer, rt.endOffset);
          return gk(tt, {
            from: Bt,
            to: Nt,
            insert: tt.state.toText(kt)
          }, null), !0
        }
      }
      let St;
      if (ht.chrome && ht.android && (St = nk.find((tt => tt.inputType == rt.inputType))) && (tt.observer.delayAndroidKey(St.key, St.keyCode), "Backspace" == St.key || "Delete" == St.key)) {
        let rt = (null === (kt = window.visualViewport) || void 0 === kt ? void 0 : kt.height) || 0;
        setTimeout((() => {
          var Bt;
          ((null === (Bt = window.visualViewport) || void 0 === Bt ? void 0 : Bt.height) || 0) > rt + 10 && tt.hasFocus && (tt.contentDOM.blur(), tt.focus())
        }), 100)
      }
      return ht.ios && "deleteContentForward" == rt.inputType && tt.observer.flushSoon(), ht.safari && "insertText" == rt.inputType && tt.inputState.composing >= 0 && setTimeout((() => Kk.compositionend(tt, rt)), 20), !1
    };
    const ak = new Set;
    const sk = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let Ck = !1;

    function Vk() {
      Ck = !1
    }
    class Tk {
      constructor(tt) {
        this.lineWrapping = tt, this.doc = kt.O.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(tt, rt) {
        let Bt = this.doc.lineAt(rt).number - this.doc.lineAt(tt).number + 1;
        return this.lineWrapping && (Bt += Math.max(0, Math.ceil((rt - tt - Bt * this.lineLength * .5) / this.lineLength))), this.lineHeight * Bt
      }
      heightForLine(tt) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((tt - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(tt) {
        return this.doc = tt, this
      }
      mustRefreshForWrapping(tt) {
        return sk.indexOf(tt) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(tt) {
        let rt = !1;
        for (let Bt = 0; Bt < tt.length; Bt++) {
          let kt = tt[Bt];
          kt < 0 ? Bt++ : this.heightSamples[Math.floor(10 * kt)] || (rt = !0, this.heightSamples[Math.floor(10 * kt)] = !0)
        }
        return rt
      }
      refresh(tt, rt, Bt, kt, St, Nt) {
        let gt = sk.indexOf(tt) > -1,
          Lt = Math.abs(rt - this.lineHeight) > .3 || this.lineWrapping != gt || Math.abs(Bt - this.charWidth) > .1;
        if (this.lineWrapping = gt, this.lineHeight = rt, this.charWidth = Bt, this.textHeight = kt, this.lineLength = St, Lt) {
          this.heightSamples = {};
          for (let tt = 0; tt < Nt.length; tt++) {
            let rt = Nt[tt];
            rt < 0 ? tt++ : this.heightSamples[Math.floor(10 * rt)] = !0
          }
        }
        return Lt
      }
    }
    class uk {
      constructor(tt, rt) {
        this.from = tt, this.heights = rt, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Jk {
      constructor(tt, rt, Bt, kt, St) {
        this.from = tt, this.length = rt, this.top = Bt, this.height = kt, this._content = St
      }
      get type() {
        return "number" == typeof this._content ? yt.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Ct ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(tt) {
        let rt = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(tt._content) ? tt._content : [tt]);
        return new Jk(this.from, this.length + tt.length, this.top, this.height + tt.height, rt)
      }
    }
    var Ak = function(tt) {
      return tt[tt.ByPos = 0] = "ByPos", tt[tt.ByHeight = 1] = "ByHeight", tt[tt.ByPosNoHeight = 2] = "ByPosNoHeight", tt
    }(Ak || (Ak = {}));
    const qk = .001;
    class zk {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = tt, this.height = rt, this.flags = Bt
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(tt) {
        this.flags = (tt ? 2 : 0) | -3 & this.flags
      }
      setHeight(tt) {
        this.height != tt && (Math.abs(this.height - tt) > qk && (Ck = !0), this.height = tt)
      }
      replace(tt, rt, Bt) {
        return zk.of(Bt)
      }
      decomposeLeft(tt, rt) {
        rt.push(this)
      }
      decomposeRight(tt, rt) {
        rt.push(this)
      }
      applyChanges(tt, rt, Bt, kt) {
        let St = this,
          Nt = Bt.doc;
        for (let gt = kt.length - 1; gt >= 0; gt--) {
          let {
            fromA: Lt,
            toA: Yt,
            fromB: Dt,
            toB: dt
          } = kt[gt], xt = St.lineAt(Lt, Ak.ByPosNoHeight, Bt.setDoc(rt), 0, 0), nt = xt.to >= Yt ? xt : St.lineAt(Yt, Ak.ByPosNoHeight, Bt, 0, 0);
          for (dt += nt.to - Yt, Yt = nt.to; gt > 0 && xt.from <= kt[gt - 1].toA;) Lt = kt[gt - 1].fromA, Dt = kt[gt - 1].fromB, gt--, Lt < xt.from && (xt = St.lineAt(Lt, Ak.ByPosNoHeight, Bt, 0, 0));
          Dt += xt.from - Lt, Lt = xt.from;
          let Ut = Ek.build(Bt.setDoc(Nt), tt, Dt, dt);
          St = lk(St, St.replace(Lt, Yt, Ut))
        }
        return St.updateHeight(Bt, 0)
      }
      static empty() {
        return new vk(0, 0, 0)
      }
      static of (tt) {
        if (1 == tt.length) return tt[0];
        let rt = 0,
          Bt = tt.length,
          kt = 0,
          St = 0;
        for (;;)
          if (rt == Bt)
            if (kt > 2 * St) {
              let St = tt[rt - 1];
              St.break ? tt.splice(--rt, 1, St.left, null, St.right) : tt.splice(--rt, 1, St.left, St.right), Bt += 1 + St.break, kt -= St.size
            } else {
              if (!(St > 2 * kt)) break;
              {
                let rt = tt[Bt];
                rt.break ? tt.splice(Bt, 1, rt.left, null, rt.right) : tt.splice(Bt, 1, rt.left, rt.right), Bt += 2 + rt.break, St -= rt.size
              }
            }
        else if (kt < St) {
          let Bt = tt[rt++];
          Bt && (kt += Bt.size)
        } else {
          let rt = tt[--Bt];
          rt && (St += rt.size)
        }
        let Nt = 0;
        return null == tt[rt - 1] ? (Nt = 1, rt--) : null == tt[rt] && (Nt = 1, Bt++), new Gk(zk.of(tt.slice(0, rt)), Nt, zk.of(tt.slice(Bt)))
      }
    }

    function lk(tt, rt) {
      return tt == rt ? tt : (tt.constructor != rt.constructor && (Ck = !0), rt)
    }
    zk.prototype.size = 1;
    const ek = Ft.replace({});
    class Hk extends zk {
      constructor(tt, rt, Bt) {
        super(tt, rt), this.deco = Bt, this.spaceAbove = 0
      }
      mainBlock(tt, rt) {
        return new Jk(rt, this.length, tt + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(tt, rt, Bt, kt) {
        return this.spaceAbove && tt < Bt + this.spaceAbove ? new Jk(kt, 0, Bt, this.spaceAbove, ek) : this.mainBlock(Bt, kt)
      }
      lineAt(tt, rt, Bt, kt, St) {
        let Nt = this.mainBlock(kt, St);
        return this.spaceAbove ? this.blockAt(0, Bt, kt, St).join(Nt) : Nt
      }
      forEachLine(tt, rt, Bt, kt, St, Nt) {
        tt <= St + this.length && rt >= St && Nt(this.lineAt(0, Ak.ByPos, Bt, kt, St))
      }
      setMeasuredHeight(tt) {
        let rt = tt.heights[tt.index++];
        rt < 0 ? (this.spaceAbove = -rt, rt = tt.heights[tt.index++]) : this.spaceAbove = 0, this.setHeight(rt)
      }
      updateHeight(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bt = arguments.length > 3 ? arguments[3] : void 0;
        return Bt && Bt.from <= rt && Bt.more && this.setMeasuredHeight(Bt), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class vk extends Hk {
      constructor(tt, rt, Bt) {
        super(tt, rt, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Bt
      }
      mainBlock(tt, rt) {
        return new Jk(rt, this.length, tt + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(tt, rt, Bt) {
        let kt = Bt[0];
        return 1 == Bt.length && (kt instanceof vk || kt instanceof Ik && 4 & kt.flags) && Math.abs(this.length - kt.length) < 10 ? (kt instanceof Ik ? kt = new vk(kt.length, this.height, this.spaceAbove) : kt.height = this.height, this.outdated || (kt.outdated = !1), kt) : zk.of(Bt)
      }
      updateHeight(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kt = arguments.length > 3 ? arguments[3] : void 0;
        return kt && kt.from <= rt && kt.more ? this.setMeasuredHeight(kt) : (Bt || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, tt.heightForLine(this.length - this.collapsed)) + this.breaks * tt.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class Ik extends zk {
      constructor(tt) {
        super(tt, 0)
      }
      heightMetrics(tt, rt) {
        let Bt, kt = tt.doc.lineAt(rt).number,
          St = tt.doc.lineAt(rt + this.length).number,
          Nt = St - kt + 1,
          gt = 0;
        if (tt.lineWrapping) {
          let rt = Math.min(this.height, tt.lineHeight * Nt);
          Bt = rt / Nt, this.length > Nt + 1 && (gt = (this.height - rt) / (this.length - Nt - 1))
        } else Bt = this.height / Nt;
        return {
          firstLine: kt,
          lastLine: St,
          perLine: Bt,
          perChar: gt
        }
      }
      blockAt(tt, rt, Bt, kt) {
        let {
          firstLine: St,
          lastLine: Nt,
          perLine: gt,
          perChar: Lt
        } = this.heightMetrics(rt, kt);
        if (rt.lineWrapping) {
          let St = kt + (tt < rt.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (tt - Bt) / this.height)) * this.length)),
            Nt = rt.doc.lineAt(St),
            Yt = gt + Nt.length * Lt,
            Dt = Math.max(Bt, tt - Yt / 2);
          return new Jk(Nt.from, Nt.length, Dt, Yt, 0)
        } {
          let kt = Math.max(0, Math.min(Nt - St, Math.floor((tt - Bt) / gt))),
            {
              from: Lt,
              length: Yt
            } = rt.doc.line(St + kt);
          return new Jk(Lt, Yt, Bt + gt * kt, gt, 0)
        }
      }
      lineAt(tt, rt, Bt, kt, St) {
        if (rt == Ak.ByHeight) return this.blockAt(tt, Bt, kt, St);
        if (rt == Ak.ByPosNoHeight) {
          let {
            from: rt,
            to: kt
          } = Bt.doc.lineAt(tt);
          return new Jk(rt, kt - rt, 0, 0, 0)
        }
        let {
          firstLine: Nt,
          perLine: gt,
          perChar: Lt
        } = this.heightMetrics(Bt, St), Yt = Bt.doc.lineAt(tt), Dt = gt + Yt.length * Lt, dt = Yt.number - Nt, xt = kt + gt * dt + Lt * (Yt.from - St - dt);
        return new Jk(Yt.from, Yt.length, Math.max(kt, Math.min(xt, kt + this.height - Dt)), Dt, 0)
      }
      forEachLine(tt, rt, Bt, kt, St, Nt) {
        tt = Math.max(tt, St), rt = Math.min(rt, St + this.length);
        let {
          firstLine: gt,
          perLine: Lt,
          perChar: Yt
        } = this.heightMetrics(Bt, St);
        for (let Dt = tt, dt = kt; Dt <= rt;) {
          let rt = Bt.doc.lineAt(Dt);
          if (Dt == tt) {
            let Bt = rt.number - gt;
            dt += Lt * Bt + Yt * (tt - St - Bt)
          }
          let kt = Lt + Yt * rt.length;
          Nt(new Jk(rt.from, rt.length, dt, kt, 0)), dt += kt, Dt = rt.to + 1
        }
      }
      replace(tt, rt, Bt) {
        let kt = this.length - rt;
        if (kt > 0) {
          let tt = Bt[Bt.length - 1];
          tt instanceof Ik ? Bt[Bt.length - 1] = new Ik(tt.length + kt) : Bt.push(null, new Ik(kt - 1))
        }
        if (tt > 0) {
          let rt = Bt[0];
          rt instanceof Ik ? Bt[0] = new Ik(tt + rt.length) : Bt.unshift(new Ik(tt - 1), null)
        }
        return zk.of(Bt)
      }
      decomposeLeft(tt, rt) {
        rt.push(new Ik(tt - 1), null)
      }
      decomposeRight(tt, rt) {
        rt.push(null, new Ik(this.length - tt - 1))
      }
      updateHeight(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kt = arguments.length > 3 ? arguments[3] : void 0,
          St = rt + this.length;
        if (kt && kt.from <= rt + this.length && kt.more) {
          let Bt = [],
            Nt = Math.max(rt, kt.from),
            gt = -1;
          for (kt.from > rt && Bt.push(new Ik(kt.from - rt - 1).updateHeight(tt, rt)); Nt <= St && kt.more;) {
            let rt = tt.doc.lineAt(Nt).length;
            Bt.length && Bt.push(null);
            let St = kt.heights[kt.index++],
              Lt = 0;
            St < 0 && (Lt = -St, St = kt.heights[kt.index++]), -1 == gt ? gt = St : Math.abs(St - gt) >= qk && (gt = -2);
            let Yt = new vk(rt, St, Lt);
            Yt.outdated = !1, Bt.push(Yt), Nt += rt + 1
          }
          Nt <= St && Bt.push(null, new Ik(St - Nt).updateHeight(tt, Nt));
          let Lt = zk.of(Bt);
          return (gt < 0 || Math.abs(Lt.height - this.height) >= qk || Math.abs(gt - this.heightMetrics(tt, rt).perLine) >= qk) && (Ck = !0), lk(this, Lt)
        }
        return (Bt || this.outdated) && (this.setHeight(tt.heightForGap(rt, rt + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Gk extends zk {
      constructor(tt, rt, Bt) {
        super(tt.length + rt + Bt.length, tt.height + Bt.height, rt | (tt.outdated || Bt.outdated ? 2 : 0)), this.left = tt, this.right = Bt, this.size = tt.size + Bt.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(tt, rt, Bt, kt) {
        let St = Bt + this.left.height;
        return tt < St ? this.left.blockAt(tt, rt, Bt, kt) : this.right.blockAt(tt, rt, St, kt + this.left.length + this.break)
      }
      lineAt(tt, rt, Bt, kt, St) {
        let Nt = kt + this.left.height,
          gt = St + this.left.length + this.break,
          Lt = rt == Ak.ByHeight ? tt < Nt : tt < gt,
          Yt = Lt ? this.left.lineAt(tt, rt, Bt, kt, St) : this.right.lineAt(tt, rt, Bt, Nt, gt);
        if (this.break || (Lt ? Yt.to < gt : Yt.from > gt)) return Yt;
        let Dt = rt == Ak.ByPosNoHeight ? Ak.ByPosNoHeight : Ak.ByPos;
        return Lt ? Yt.join(this.right.lineAt(gt, Dt, Bt, Nt, gt)) : this.left.lineAt(gt, Dt, Bt, kt, St).join(Yt)
      }
      forEachLine(tt, rt, Bt, kt, St, Nt) {
        let gt = kt + this.left.height,
          Lt = St + this.left.length + this.break;
        if (this.break) tt < Lt && this.left.forEachLine(tt, rt, Bt, kt, St, Nt), rt >= Lt && this.right.forEachLine(tt, rt, Bt, gt, Lt, Nt);
        else {
          let Yt = this.lineAt(Lt, Ak.ByPos, Bt, kt, St);
          tt < Yt.from && this.left.forEachLine(tt, Yt.from - 1, Bt, kt, St, Nt), Yt.to >= tt && Yt.from <= rt && Nt(Yt), rt > Yt.to && this.right.forEachLine(Yt.to + 1, rt, Bt, gt, Lt, Nt)
        }
      }
      replace(tt, rt, Bt) {
        let kt = this.left.length + this.break;
        if (rt < kt) return this.balanced(this.left.replace(tt, rt, Bt), this.right);
        if (tt > this.left.length) return this.balanced(this.left, this.right.replace(tt - kt, rt - kt, Bt));
        let St = [];
        tt > 0 && this.decomposeLeft(tt, St);
        let Nt = St.length;
        for (let gt of Bt) St.push(gt);
        if (tt > 0 && Rk(St, Nt - 1), rt < this.length) {
          let tt = St.length;
          this.decomposeRight(rt, St), Rk(St, tt)
        }
        return zk.of(St)
      }
      decomposeLeft(tt, rt) {
        let Bt = this.left.length;
        if (tt <= Bt) return this.left.decomposeLeft(tt, rt);
        rt.push(this.left), this.break && (Bt++, tt >= Bt && rt.push(null)), tt > Bt && this.right.decomposeLeft(tt - Bt, rt)
      }
      decomposeRight(tt, rt) {
        let Bt = this.left.length,
          kt = Bt + this.break;
        if (tt >= kt) return this.right.decomposeRight(tt - kt, rt);
        tt < Bt && this.left.decomposeRight(tt, rt), this.break && tt < kt && rt.push(null), rt.push(this.right)
      }
      balanced(tt, rt) {
        return tt.size > 2 * rt.size || rt.size > 2 * tt.size ? zk.of(this.break ? [tt, null, rt] : [tt, rt]) : (this.left = lk(this.left, tt), this.right = lk(this.right, rt), this.setHeight(tt.height + rt.height), this.outdated = tt.outdated || rt.outdated, this.size = tt.size + rt.size, this.length = tt.length + this.break+rt.length, this)
      }
      updateHeight(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kt = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: St,
            right: Nt
          } = this,
          gt = rt + St.length + this.break,
          Lt = null;
        return kt && kt.from <= rt + St.length && kt.more ? Lt = St = St.updateHeight(tt, rt, Bt, kt) : St.updateHeight(tt, rt, Bt), kt && kt.from <= gt + Nt.length && kt.more ? Lt = Nt = Nt.updateHeight(tt, gt, Bt, kt) : Nt.updateHeight(tt, gt, Bt), Lt ? this.balanced(St, Nt) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Rk(tt, rt) {
      let Bt, kt;
      null == tt[rt] && (Bt = tt[rt - 1]) instanceof Ik && (kt = tt[rt + 1]) instanceof Ik && tt.splice(rt - 1, 3, new Ik(Bt.length + 1 + kt.length))
    }
    class Ek {
      constructor(tt, rt) {
        this.pos = tt, this.oracle = rt, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = tt
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(tt, rt) {
        if (this.lineStart > -1) {
          let tt = Math.min(rt, this.lineEnd),
            Bt = this.nodes[this.nodes.length - 1];
          Bt instanceof vk ? Bt.length += tt - this.pos : (tt > this.pos || !this.isCovered) && this.nodes.push(new vk(tt - this.pos, -1, 0)), this.writtenTo = tt, rt > tt && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = rt
      }
      point(tt, rt, Bt) {
        if (tt < rt || Bt.heightRelevant) {
          let kt = Bt.widget ? Bt.widget.estimatedHeight : 0,
            St = Bt.widget ? Bt.widget.lineBreaks : 0;
          kt < 0 && (kt = this.oracle.lineHeight);
          let Nt = rt - tt;
          Bt.block ? this.addBlock(new Hk(Nt, kt, Bt)) : (Nt || St || kt >= 5) && this.addLineDeco(kt, St, Nt)
        } else rt > tt && this.span(tt, rt);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: tt,
          to: rt
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = tt, this.lineEnd = rt, this.writtenTo < tt && ((this.writtenTo < tt - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, tt - 1)), this.nodes.push(null)), this.pos > tt && this.nodes.push(new vk(this.pos - tt, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(tt, rt) {
        let Bt = new Ik(rt - tt);
        return this.oracle.doc.lineAt(tt).to == rt && (Bt.flags |= 4), Bt
      }
      ensureLine() {
        this.enterLine();
        let tt = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (tt instanceof vk) return tt;
        let rt = new vk(0, -1, 0);
        return this.nodes.push(rt), rt
      }
      addBlock(tt) {
        this.enterLine();
        let rt = tt.deco;
        rt && rt.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(tt), this.writtenTo = this.pos = this.pos + tt.length, rt && rt.endSide > 0 && (this.covering = tt)
      }
      addLineDeco(tt, rt, Bt) {
        let kt = this.ensureLine();
        kt.length += Bt, kt.collapsed += Bt, kt.widgetHeight = Math.max(kt.widgetHeight, tt), kt.breaks += rt, this.writtenTo = this.pos = this.pos + Bt
      }
      finish(tt) {
        let rt = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || rt instanceof vk || this.isCovered ? (this.writtenTo < this.pos || null == rt) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new vk(0, -1, 0));
        let Bt = tt;
        for (let kt of this.nodes) kt instanceof vk && kt.updateHeight(this.oracle, Bt), Bt += kt ? kt.length : 1;
        return this.nodes
      }
      static build(tt, rt, Bt, St) {
        let Nt = new Ek(Bt, tt);
        return kt.F.spans(rt, Bt, St, Nt, 0), Nt.finish(Bt)
      }
    }
    class tS {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(tt, rt, Bt, kt) {
        (tt < rt || Bt && Bt.heightRelevant || kt && kt.heightRelevant) && Tt(tt, rt, this.changes, 5)
      }
    }

    function rS(tt, rt) {
      let Bt = tt.getBoundingClientRect(),
        kt = tt.ownerDocument,
        St = kt.defaultView || window,
        Nt = Math.max(0, Bt.left),
        gt = Math.min(St.innerWidth, Bt.right),
        Lt = Math.max(0, Bt.top),
        Yt = Math.min(St.innerHeight, Bt.bottom);
      for (let Dt = tt.parentNode; Dt && Dt != kt.body;)
        if (1 == Dt.nodeType) {
          let rt = Dt,
            Bt = window.getComputedStyle(rt);
          if ((rt.scrollHeight > rt.clientHeight || rt.scrollWidth > rt.clientWidth) && "visible" != Bt.overflow) {
            let Bt = rt.getBoundingClientRect();
            Nt = Math.max(Nt, Bt.left), gt = Math.min(gt, Bt.right), Lt = Math.max(Lt, Bt.top), Yt = Math.min(Dt == tt.parentNode ? St.innerHeight : Yt, Bt.bottom)
          }
          Dt = "absolute" == Bt.position || "fixed" == Bt.position ? rt.offsetParent : rt.parentNode
        } else {
          if (11 != Dt.nodeType) break;
          Dt = Dt.host
        } return {
        left: Nt - Bt.left,
        right: Math.max(Nt, gt) - Bt.left,
        top: Lt - (Bt.top + rt),
        bottom: Math.max(Lt, Yt) - (Bt.top + rt)
      }
    }

    function BS(tt, rt) {
      let Bt = tt.getBoundingClientRect();
      return {
        left: 0,
        right: Bt.right - Bt.left,
        top: rt,
        bottom: Bt.bottom - (Bt.top + rt)
      }
    }
    class kS {
      constructor(tt, rt, Bt, kt) {
        this.from = tt, this.to = rt, this.size = Bt, this.displaySize = kt
      }
      static same(tt, rt) {
        if (tt.length != rt.length) return !1;
        for (let Bt = 0; Bt < tt.length; Bt++) {
          let kt = tt[Bt],
            St = rt[Bt];
          if (kt.from != St.from || kt.to != St.to || kt.size != St.size) return !1
        }
        return !0
      }
      draw(tt, rt) {
        return Ft.replace({
          widget: new SS(this.displaySize * (rt ? tt.scaleY : tt.scaleX), rt)
        }).range(this.from, this.to)
      }
    }
    class SS extends mt {
      constructor(tt, rt) {
        super(), this.size = tt, this.vertical = rt
      }
      eq(tt) {
        return tt.size == this.size && tt.vertical == this.vertical
      }
      toDOM() {
        let tt = document.createElement("div");
        return this.vertical ? tt.style.height = this.size + "px" : (tt.style.width = this.size + "px", tt.style.height = "2px", tt.style.display = "inline-block"), tt
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class NS {
      constructor(tt, rt) {
        this.view = tt, this.state = rt, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = DS, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = dr.LTR, this.Jrt = [], this.mustEnforceCursorAssoc = !1;
        let Bt = rt.facet(tB).some((tt => "function" != typeof tt && "cm-lineWrapping" == tt.class));
        this.heightOracle = new Tk(Bt), this.stateDeco = dS(rt), this.heightMap = zk.empty().applyChanges(this.stateDeco, kt.O.empty, this.heightOracle.setDoc(rt.doc), [new dB(0, 0, 0, rt.doc.length)]);
        for (let kt = 0; kt < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); kt++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Ft.set(this.lineGaps.map((tt => tt.draw(this, !1)))), this.scrollParent = tt.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let tt = [this.viewport],
          {
            main: rt
          } = this.state.selection;
        for (let Bt = 0; Bt <= 1; Bt++) {
          let kt = Bt ? rt.head : rt.anchor;
          if (!tt.some((tt => {
              let {
                from: rt,
                to: Bt
              } = tt;
              return kt >= rt && kt <= Bt
            }))) {
            let {
              from: rt,
              to: Bt
            } = this.lineBlockAt(kt);
            tt.push(new gS(rt, Bt))
          }
        }
        return this.viewports = tt.sort(((tt, rt) => tt.from - rt.from)), this.updateScaler()
      }
      updateScaler() {
        let tt = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? DS : new xS(this.heightOracle, this.heightMap, this.viewports), tt.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (tt => {
          this.viewportLines.push(nS(tt, this.scaler))
        }))
      }
      update(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = tt.state;
        let Bt = this.stateDeco;
        this.stateDeco = dS(this.state);
        let St = tt.changedRanges,
          Nt = dB.extendWithRanges(St, function(tt, rt, Bt) {
            let St = new tS;
            return kt.F.compare(tt, rt, Bt, St, 0), St.changes
          }(Bt, this.stateDeco, tt ? tt.changes : kt.ChangeSet.empty(this.state.doc.length))),
          gt = this.heightMap.height,
          Lt = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Vk(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, tt.startState.doc, this.heightOracle.setDoc(this.state.doc), Nt), (this.heightMap.height != gt || Ck) && (tt.flags |= 2), Lt ? (this.scrollAnchorPos = tt.changes.mapPos(Lt.from, -1), this.scrollAnchorHeight = Lt.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = gt);
        let Yt = Nt.length ? this.mapViewport(this.viewport, tt.changes) : this.viewport;
        (rt && (rt.range.head < Yt.from || rt.range.head > Yt.to) || !this.viewportIsAppropriate(Yt)) && (Yt = this.getViewport(0, rt));
        let Dt = Yt.from != this.viewport.from || Yt.to != this.viewport.to;
        this.viewport = Yt, tt.flags |= this.updateForViewport(), (Dt || !tt.changes.empty || 2 & tt.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, tt.changes))), tt.flags |= this.computeVisibleRanges(tt.changes), rt && (this.scrollTarget = rt), !this.mustEnforceCursorAssoc && (tt.selectionSet || tt.focusChanged) && tt.view.lineWrapping && tt.state.selection.main.empty && tt.state.selection.main.assoc && !tt.state.facet(Ar) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: tt
        } = this, rt = tt.contentDOM, Bt = window.getComputedStyle(rt), St = this.heightOracle, Nt = Bt.whiteSpace;
        this.defaultTextDirection = "rtl" == Bt.direction ? dr.RTL : dr.LTR;
        let gt = this.heightOracle.mustRefreshForWrapping(Nt) || "refresh" === this.mustMeasureContent,
          Lt = rt.getBoundingClientRect(),
          Yt = gt || this.mustMeasureContent || this.contentDOMHeight != Lt.height;
        this.contentDOMHeight = Lt.height, this.mustMeasureContent = !1;
        let Dt = 0,
          dt = 0;
        if (Lt.width && Lt.height) {
          let {
            scaleX: tt,
            scaleY: Bt
          } = Rt(rt, Lt);
          (tt > .005 && Math.abs(this.scaleX - tt) > .005 || Bt > .005 && Math.abs(this.scaleY - Bt) > .005) && (this.scaleX = tt, this.scaleY = Bt, Dt |= 16, gt = Yt = !0)
        }
        let xt = (parseInt(Bt.paddingTop) || 0) * this.scaleY,
          nt = (parseInt(Bt.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == xt && this.paddingBottom == nt || (this.paddingTop = xt, this.paddingBottom = nt, Dt |= 18), this.editorWidth != tt.scrollDOM.clientWidth && (St.lineWrapping && (Yt = !0), this.editorWidth = tt.scrollDOM.clientWidth, Dt |= 16);
        let Ut = Et(this.view.contentDOM, !1).y;
        Ut != this.scrollParent && (this.scrollParent = Ut, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Mt = this.getScrollOffset();
        this.scrollOffset != Mt && (this.scrollAnchorHeight = -1, this.scrollOffset = Mt), this.scrolledToBottom = gr(this.scrollParent || tt.win);
        let it = (this.printing ? BS : rS)(rt, this.paddingTop),
          Wt = it.top - this.pixelViewport.top,
          ft = it.bottom - this.pixelViewport.bottom;
        this.pixelViewport = it;
        let Kt = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (Kt != this.inView && (this.inView = Kt, Kt && (Yt = !0)), !this.inView && !this.scrollTarget && ! function(tt) {
            let rt = tt.getBoundingClientRect(),
              Bt = tt.ownerDocument.defaultView || window;
            return rt.left < Bt.innerWidth && rt.right > 0 && rt.top < Bt.innerHeight && rt.bottom > 0
          }(tt.dom)) return 0;
        let Zt = Lt.width;
        if (this.contentDOMWidth == Zt && this.editorHeight == tt.scrollDOM.clientHeight || (this.contentDOMWidth = Lt.width, this.editorHeight = tt.scrollDOM.clientHeight, Dt |= 16), Yt) {
          let rt = tt.docView.measureVisibleLineHeights(this.viewport);
          if (St.mustRefreshForHeights(rt) && (gt = !0), gt || St.lineWrapping && Math.abs(Zt - this.contentDOMWidth) > St.charWidth) {
            let {
              lineHeight: Bt,
              charWidth: kt,
              textHeight: Lt
            } = tt.docView.measureTextSize();
            gt = Bt > 0 && St.refresh(Nt, Bt, kt, Lt, Math.max(5, Zt / kt), rt), gt && (tt.docView.minWidth = 0, Dt |= 16)
          }
          Wt > 0 && ft > 0 ? dt = Math.max(Wt, ft) : Wt < 0 && ft < 0 && (dt = Math.min(Wt, ft)), Vk();
          for (let Bt of this.viewports) {
            let Nt = Bt.from == this.viewport.from ? rt : tt.docView.measureVisibleLineHeights(Bt);
            this.heightMap = (gt ? zk.empty().applyChanges(this.stateDeco, kt.O.empty, this.heightOracle, [new dB(0, 0, 0, tt.state.doc.length)]) : this.heightMap).updateHeight(St, 0, gt, new uk(Bt.from, Nt))
          }
          Ck && (Dt |= 2)
        }
        let Xt = !this.viewportIsAppropriate(this.viewport, dt) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return Xt && (2 & Dt && (Dt |= this.updateScaler()), this.viewport = this.getViewport(dt, this.scrollTarget), Dt |= this.updateForViewport()), (2 & Dt || Xt) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(gt ? [] : this.lineGaps, tt)), Dt |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, tt.docView.enforceCursorAssoc()), Dt
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(tt, rt) {
        let Bt = .5 - Math.max(-.5, Math.min(.5, tt / 1e3 / 2)),
          kt = this.heightMap,
          St = this.heightOracle,
          {
            visibleTop: Nt,
            visibleBottom: gt
          } = this,
          Lt = new gS(kt.lineAt(Nt - 1e3 * Bt, Ak.ByHeight, St, 0, 0).from, kt.lineAt(gt + 1e3 * (1 - Bt), Ak.ByHeight, St, 0, 0).to);
        if (rt) {
          let {
            head: tt
          } = rt.range;
          if (tt < Lt.from || tt > Lt.to) {
            let Bt, Nt = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              gt = kt.lineAt(tt, Ak.ByPos, St, 0, 0);
            Bt = "center" == rt.y ? (gt.top + gt.bottom) / 2 - Nt / 2 : "start" == rt.y || "nearest" == rt.y && tt < Lt.from ? gt.top : gt.bottom - Nt, Lt = new gS(kt.lineAt(Bt - 500, Ak.ByHeight, St, 0, 0).from, kt.lineAt(Bt + Nt + 500, Ak.ByHeight, St, 0, 0).to)
          }
        }
        return Lt
      }
      mapViewport(tt, rt) {
        let Bt = rt.mapPos(tt.from, -1),
          kt = rt.mapPos(tt.to, 1);
        return new gS(this.heightMap.lineAt(Bt, Ak.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(kt, Ak.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(tt) {
        let {
          from: rt,
          to: Bt
        } = tt, kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: St
        } = this.heightMap.lineAt(rt, Ak.ByPos, this.heightOracle, 0, 0), {
          bottom: Nt
        } = this.heightMap.lineAt(Bt, Ak.ByPos, this.heightOracle, 0, 0), {
          visibleTop: gt,
          visibleBottom: Lt
        } = this;
        return (0 == rt || St <= gt - Math.max(10, Math.min(-kt, 250))) && (Bt == this.state.doc.length || Nt >= Lt + Math.max(10, Math.min(kt, 250))) && St > gt - 2e3 && Nt < Lt + 2e3
      }
      mapLineGaps(tt, rt) {
        if (!tt.length || rt.empty) return tt;
        let Bt = [];
        for (let kt of tt) rt.touchesRange(kt.from, kt.to) || Bt.push(new kS(rt.mapPos(kt.from), rt.mapPos(kt.to), kt.size, kt.displaySize));
        return Bt
      }
      ensureLineGaps(tt, rt) {
        let Bt = this.heightOracle.lineWrapping,
          St = Bt ? 1e4 : 2e3,
          Nt = St >> 1,
          gt = St << 1;
        if (this.defaultTextDirection != dr.LTR && !Bt) return [];
        let Lt = [],
          Yt = (St, gt, Dt, dt) => {
            if (gt - St < Nt) return;
            let xt = this.state.selection.main,
              nt = [xt.from];
            xt.empty || nt.push(xt.to);
            for (let tt of nt)
              if (tt > St && tt < gt) return Yt(St, tt - 10, Dt, dt), void Yt(tt + 10, gt, Dt, dt);
            let Ut = function(tt, rt) {
              for (let Bt of tt)
                if (rt(Bt)) return Bt;
              return
            }(tt, (tt => tt.from >= Dt.from && tt.to <= Dt.to && Math.abs(tt.from - St) < Nt && Math.abs(tt.to - gt) < Nt && !nt.some((rt => tt.from < rt && tt.to > rt))));
            if (!Ut) {
              if (gt < Dt.to && rt && Bt && rt.Jrt.some((tt => tt.from <= gt && tt.to >= gt))) {
                let tt = rt.moveToLineBoundary(kt.m.cursor(gt), !1, !0).head;
                tt > St && (gt = tt)
              }
              let tt = this.gapSize(Dt, St, gt, dt);
              Ut = new kS(St, gt, tt, Bt || tt < 2e6 ? tt : 2e6)
            }
            Lt.push(Ut)
          },
          Dt = rt => {
            if (rt.length < gt || rt.type != yt.Text) return;
            let Nt = function(tt, rt, Bt) {
              let St = [],
                Nt = tt,
                gt = 0;
              kt.F.spans(Bt, tt, rt, {
                span() {},
                point(tt, rt) {
                  tt > Nt && (St.push({
                    from: Nt,
                    to: tt
                  }), gt += tt - Nt), Nt = rt
                }
              }, 20), Nt < rt && (St.push({
                from: Nt,
                to: rt
              }), gt += rt - Nt);
              return {
                total: gt,
                Kn: St
              }
            }(rt.from, rt.to, this.stateDeco);
            if (Nt.total < gt) return;
            let Lt, Dt, dt = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Bt) {
              let tt, Bt, kt = St / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != dt) {
                let St = YS(Nt, dt),
                  gt = ((this.visibleBottom - this.visibleTop) / 2 + kt) / rt.height;
                tt = St - gt, Bt = St + gt
              } else tt = (this.visibleTop - rt.top - kt) / rt.height, Bt = (this.visibleBottom - rt.top + kt) / rt.height;
              Lt = LS(Nt, tt), Dt = LS(Nt, Bt)
            } else {
              let Bt = Nt.total * this.heightOracle.charWidth,
                kt = St * this.heightOracle.charWidth,
                gt = 0;
              if (Bt > 2e6)
                for (let St of tt) St.from >= rt.from && St.from < rt.to && St.size != St.displaySize && St.from * this.heightOracle.charWidth + gt < this.pixelViewport.left && (gt = St.size - St.displaySize);
              let Yt, xt, nt = this.pixelViewport.left + gt,
                Ut = this.pixelViewport.right + gt;
              if (null != dt) {
                let tt = YS(Nt, dt),
                  rt = ((Ut - nt) / 2 + kt) / Bt;
                Yt = tt - rt, xt = tt + rt
              } else Yt = (nt - kt) / Bt, xt = (Ut + kt) / Bt;
              Lt = LS(Nt, Yt), Dt = LS(Nt, xt)
            }
            Lt > rt.from && Yt(rt.from, Lt, rt, Nt), Dt < rt.to && Yt(Dt, rt.to, rt, Nt)
          };
        for (let kt of this.viewportLines) Array.isArray(kt.type) ? kt.type.forEach(Dt) : Dt(kt);
        return Lt
      }
      gapSize(tt, rt, Bt, kt) {
        let St = YS(kt, Bt) - YS(kt, rt);
        return this.heightOracle.lineWrapping ? tt.height * St : kt.total * this.heightOracle.charWidth * St
      }
      updateLineGaps(tt) {
        kS.same(tt, this.lineGaps) || (this.lineGaps = tt, this.lineGapDeco = Ft.set(tt.map((tt => tt.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(tt) {
        let rt = this.stateDeco;
        this.lineGaps.length && (rt = rt.concat(this.lineGapDeco));
        let Bt = [];
        kt.F.spans(rt, this.viewport.from, this.viewport.to, {
          span(tt, rt) {
            Bt.push({
              from: tt,
              to: rt
            })
          },
          point() {}
        }, 20);
        let St = 0;
        if (Bt.length != this.Jrt.length) St = 12;
        else
          for (let kt = 0; kt < Bt.length && !(8 & St); kt++) {
            let rt = this.Jrt[kt],
              Nt = Bt[kt];
            rt.from == Nt.from && rt.to == Nt.to || (St |= 4, tt && tt.mapPos(rt.from, -1) == Nt.from && tt.mapPos(rt.to, 1) == Nt.to || (St |= 8))
          }
        return this.Jrt = Bt, St
      }
      lineBlockAt(tt) {
        return tt >= this.viewport.from && tt <= this.viewport.to && this.viewportLines.find((rt => rt.from <= tt && rt.to >= tt)) || nS(this.heightMap.lineAt(tt, Ak.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(tt) {
        return tt >= this.viewportLines[0].top && tt <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((rt => rt.top <= tt && rt.bottom >= tt)) || nS(this.heightMap.lineAt(this.scaler.fromDOM(tt), Ak.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(tt) {
        let rt = this.lineBlockAtHeight(tt + 8);
        return rt.from >= this.viewport.from || this.viewportLines[0].top - tt > 200 ? rt : this.viewportLines[0]
      }
      elementAtHeight(tt) {
        return nS(this.heightMap.blockAt(this.scaler.fromDOM(tt), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class gS {
      constructor(tt, rt) {
        this.from = tt, this.to = rt
      }
    }

    function LS(tt, rt) {
      let {
        total: Bt,
        Kn: kt
      } = tt;
      if (rt <= 0) return kt[0].from;
      if (rt >= 1) return kt[kt.length - 1].to;
      let St = Math.floor(Bt * rt);
      for (let Nt = 0;; Nt++) {
        let {
          from: tt,
          to: rt
        } = kt[Nt], Bt = rt - tt;
        if (St <= Bt) return tt + St;
        St -= Bt
      }
    }

    function YS(tt, rt) {
      let Bt = 0;
      for (let {
          from: kt,
          to: St
        }
        of tt.Kn) {
        if (rt <= St) {
          Bt += rt - kt;
          break
        }
        Bt += St - kt
      }
      return Bt / tt.total
    }
    const DS = {
      toDOM: tt => tt,
      fromDOM: tt => tt,
      scale: 1,
      eq(tt) {
        return tt == this
      }
    };

    function dS(tt) {
      let rt = tt.facet(rB).filter((tt => "function" != typeof tt)),
        Bt = tt.facet(kB).filter((tt => "function" != typeof tt));
      return Bt.length && rt.push(kt.F.join(Bt)), rt
    }
    class xS {
      constructor(tt, rt, Bt) {
        let kt = 0,
          St = 0,
          Nt = 0;
        this.viewports = Bt.map((Bt => {
          let {
            from: St,
            to: Nt
          } = Bt, gt = rt.lineAt(St, Ak.ByPos, tt, 0, 0).top, Lt = rt.lineAt(Nt, Ak.ByPos, tt, 0, 0).bottom;
          return kt += Lt - gt, {
            from: St,
            to: Nt,
            top: gt,
            bottom: Lt,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - kt) / (rt.height - kt);
        for (let gt of this.viewports) gt.domTop = Nt + (gt.top - St) * this.scale, Nt = gt.domBottom = gt.domTop + (gt.bottom - gt.top), St = gt.bottom
      }
      toDOM(tt) {
        for (let rt = 0, Bt = 0, kt = 0;; rt++) {
          let St = rt < this.viewports.length ? this.viewports[rt] : null;
          if (!St || tt < St.top) return kt + (tt - Bt) * this.scale;
          if (tt <= St.bottom) return St.domTop + (tt - St.top);
          Bt = St.bottom, kt = St.domBottom
        }
      }
      fromDOM(tt) {
        for (let rt = 0, Bt = 0, kt = 0;; rt++) {
          let St = rt < this.viewports.length ? this.viewports[rt] : null;
          if (!St || tt < St.domTop) return Bt + (tt - kt) / this.scale;
          if (tt <= St.domBottom) return St.top + (tt - St.domTop);
          Bt = St.bottom, kt = St.domBottom
        }
      }
      eq(tt) {
        return tt instanceof xS && (this.scale == tt.scale && this.viewports.length == tt.viewports.length && this.viewports.every(((rt, Bt) => rt.from == tt.viewports[Bt].from && rt.to == tt.viewports[Bt].to)))
      }
    }

    function nS(tt, rt) {
      if (1 == rt.scale) return tt;
      let Bt = rt.toDOM(tt.top),
        kt = rt.toDOM(tt.bottom);
      return new Jk(tt.from, tt.length, Bt, kt - Bt, Array.isArray(tt._content) ? tt._content.map((tt => nS(tt, rt))) : tt._content)
    }
    const US = kt.r.define({
        combine: tt => tt.join(" ")
      }),
      MS = kt.r.define({
        combine: tt => tt.indexOf(!0) > -1
      }),
      iS = St.d.newName(),
      WS = St.d.newName(),
      fS = St.d.newName(),
      KS = {
        "&light": "." + WS,
        "&dark": "." + fS
      };

    function ZS(tt, rt, Bt) {
      return new St.d(rt, {
        finish: rt => /&/.test(rt) ? rt.replace(/&\w*/, (rt => {
          if ("&" == rt) return tt;
          if (!Bt || !Bt[rt]) throw new RangeError(`Unsupported selector: ${rt}`);
          return Bt[rt]
        })) : tt + " " + rt
      })
    }
    const XS = ZS("." + iS, {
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
      }, KS),
      QS = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      wS = ht.ie && ht.ie_version <= 11;
    class hS {
      constructor(tt) {
        this.view = tt, this.active = !1, this.editContext = null, this.selectionRange = new tr, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = tt.contentDOM, this.observer = new MutationObserver((rt => {
          for (let tt of rt) this.queue.push(tt);
          (ht.ie && ht.ie_version <= 11 || ht.ios && tt.composing) && rt.some((tt => "childList" == tt.type && tt.removedNodes.length || "characterData" == tt.type && tt.oldValue.length > tt.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !ht.android || !1 === tt.constructor.EDIT_CONTEXT || ht.chrome && ht.chrome_version < 126 || (this.editContext = new PS(tt), tt.state.facet(Hr) && (tt.contentDOM.editContext = this.editContext.editContext)), wS && (this.onCharData = tt => {
          this.queue.push({
            target: tt.target,
            type: "characterData",
            oldValue: tt.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.jK = this.jK.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var tt;
          (null === (tt = this.view.docView) || void 0 === tt ? void 0 : tt.lastUpdate) < Date.now() - 75 && this.jK()
        })), this.resizeScroll.observe(tt.scrollDOM)), this.addWindowListeners(this.win = tt.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((tt => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), tt.length > 0 && tt[tt.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((tt => {
          tt.length > 0 && tt[tt.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(tt) {
        this.view.inputState.runHandlers("scroll", tt), this.intersecting && this.view.measure()
      }
      onScroll(tt) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(tt)
      }
      jK() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(tt) {
        ("change" != tt.type && tt.type || tt.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(tt) {
        if (this.gapIntersection && (tt.length != this.gaps.length || this.gaps.some(((rt, Bt) => rt != tt[Bt])))) {
          this.gapIntersection.disconnect();
          for (let rt of tt) this.gapIntersection.observe(rt);
          this.gaps = tt
        }
      }
      onSelectionChange(tt) {
        let rt = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Bt
        } = this, kt = this.selectionRange;
        if (Bt.state.facet(Hr) ? Bt.root.activeElement != this.dom : !qt(this.dom, kt)) return;
        let St = kt.anchorNode && Bt.docView.tile.nearest(kt.anchorNode);
        St && St.isWidget() && St.widget.ignoreEvent(tt) ? rt || (this.selectionChanged = !1) : (ht.ie && ht.ie_version <= 11 || ht.android && ht.chrome) && !Bt.state.selection.main.empty && kt.focusNode && lt(kt.focusNode, kt.focusOffset, kt.anchorNode, kt.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: tt
        } = this, rt = Jt(tt.root);
        if (!rt) return !1;
        let Bt = ht.safari && 11 == tt.root.nodeType && tt.root.activeElement == this.dom && function(tt, rt) {
          if (rt.getComposedRanges) {
            let Bt = rt.getComposedRanges(tt.root)[0];
            if (Bt) return jS(tt, Bt)
          }
          let Bt = null;

          function kt(tt) {
            tt.preventDefault(), tt.stopImmediatePropagation(), Bt = tt.getTargetRanges()[0]
          }
          return tt.contentDOM.addEventListener("beforeinput", kt, !0), tt.dom.ownerDocument.execCommand("indent"), tt.contentDOM.removeEventListener("beforeinput", kt, !0), Bt ? jS(tt, Bt) : null
        }(this.view, rt) || rt;
        if (!Bt || this.selectionRange.eq(Bt)) return !1;
        let kt = qt(this.dom, Bt);
        return kt && !this.selectionChanged && tt.inputState.lastFocusTime > Date.now() - 200 && tt.inputState.lastTouchTime < Date.now() - 300 && function(tt, rt) {
          let Bt = rt.focusNode,
            kt = rt.focusOffset;
          if (!Bt || rt.anchorNode != Bt || rt.anchorOffset != kt) return !1;
          for (kt = Math.min(kt, vt(Bt));;)
            if (kt) {
              if (1 != Bt.nodeType) return !1;
              let tt = Bt.childNodes[kt - 1];
              "false" == tt.contentEditable ? kt-- : (Bt = tt, kt = vt(Bt))
            } else {
              if (Bt == tt) return !0;
              kt = ot(Bt), Bt = Bt.parentNode
            }
        }(this.dom, Bt) ? (this.view.inputState.lastFocusTime = 0, tt.docView.updateSelection(), !1) : (this.selectionRange.setRange(Bt), kt && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(tt, rt) {
        this.selectionRange.set(tt.node, tt.offset, rt.node, rt.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let tt = 0,
          rt = null;
        for (let Bt = this.dom; Bt;)
          if (1 == Bt.nodeType) !rt && tt < this.scrollTargets.length && this.scrollTargets[tt] == Bt ? tt++ : rt || (rt = this.scrollTargets.slice(0, tt)), rt && rt.push(Bt), Bt = Bt.assignedSlot || Bt.parentNode;
          else {
            if (11 != Bt.nodeType) break;
            Bt = Bt.host
          } if (tt < this.scrollTargets.length && !rt && (rt = this.scrollTargets.slice(0, tt)), rt) {
          for (let tt of this.scrollTargets) tt.removeEventListener("scroll", this.onScroll);
          for (let tt of this.scrollTargets = rt) tt.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(tt) {
        if (!this.active) return tt();
        try {
          return this.stop(), tt()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, QS), wS && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), wS && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(tt, rt) {
        var Bt;
        if (!this.delayedAndroidKey) {
          let tt = () => {
            let tt = this.delayedAndroidKey;
            if (tt) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = tt.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && tt.force && Nr(this.dom, tt.key, tt.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(tt)
        }
        this.delayedAndroidKey && "Enter" != tt || (this.delayedAndroidKey = {
          key: tt,
          keyCode: rt,
          force: this.lastChange < Date.now() - 50 || !!(null === (Bt = this.delayedAndroidKey) || void 0 === Bt ? void 0 : Bt.force)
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
        for (let tt of this.observer.takeRecords()) this.queue.push(tt);
        return this.queue
      }
      processRecords() {
        let tt = this.pendingRecords();
        tt.length && (this.queue = []);
        let rt = -1,
          Bt = -1,
          kt = !1;
        for (let St of tt) {
          let tt = this.readMutation(St);
          tt && (tt.typeOver && (kt = !0), -1 == rt ? ({
            from: rt,
            to: Bt
          } = tt) : (rt = Math.min(tt.from, rt), Bt = Math.max(tt.to, Bt)))
        }
        return {
          from: rt,
          to: Bt,
          typeOver: kt
        }
      }
      readChange() {
        let {
          from: tt,
          to: rt,
          typeOver: Bt
        } = this.processRecords(), kt = this.selectionChanged && qt(this.dom, this.selectionRange);
        if (tt < 0 && !kt) return null;
        tt > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let St = new kk(this.view, tt, rt, Bt);
        return this.view.docView.domChanged = {
          newSel: St.newSel ? St.newSel.main : null
        }, St
      }
      flush() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        tt && this.readSelectionRange();
        let rt = this.readChange();
        if (!rt) return this.view.requestMeasure(), !1;
        let Bt = this.view.state,
          kt = Nk(this.view, rt);
        return this.view.state == Bt && (rt.domChanged || rt.newSel && !Yk(this.view.state.selection, rt.newSel.main)) && this.view.update([]), kt
      }
      readMutation(tt) {
        let rt = this.view.docView.tile.nearest(tt.target);
        if (!rt || rt.isWidget()) return null;
        if (rt.markDirty("attributes" == tt.type), "childList" == tt.type) {
          let Bt = OS(rt, tt.previousSibling || tt.target.previousSibling, -1),
            kt = OS(rt, tt.nextSibling || tt.target.nextSibling, 1);
          return {
            from: Bt ? rt.posAfter(Bt) : rt.posAtStart,
            to: kt ? rt.posBefore(kt) : rt.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == tt.type ? {
          from: rt.posAtStart,
          to: rt.posAtEnd,
          typeOver: tt.target.nodeValue == tt.oldValue
        } : null
      }
      setWindow(tt) {
        tt != this.win && (this.removeWindowListeners(this.win), this.win = tt, this.addWindowListeners(this.win))
      }
      addWindowListeners(tt) {
        tt.addEventListener("resize", this.jK), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : tt.addEventListener("beforeprint", this.onPrint), tt.addEventListener("scroll", this.onScroll), tt.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(tt) {
        tt.removeEventListener("scroll", this.onScroll), tt.removeEventListener("resize", this.jK), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : tt.removeEventListener("beforeprint", this.onPrint), tt.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(tt) {
        this.editContext && (this.editContext.update(tt), tt.startState.facet(Hr) != tt.state.facet(Hr) && (tt.view.contentDOM.editContext = tt.state.facet(Hr) ? this.editContext.editContext : null))
      }
      destroy() {
        var tt, rt, Bt;
        this.stop(), null === (tt = this.intersection) || void 0 === tt || tt.disconnect(), null === (rt = this.gapIntersection) || void 0 === rt || rt.disconnect(), null === (Bt = this.resizeScroll) || void 0 === Bt || Bt.disconnect();
        for (let kt of this.scrollTargets) kt.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function OS(tt, rt, Bt) {
      for (; rt;) {
        let kt = UB.get(rt);
        if (kt && kt.parent == tt) return kt;
        let St = rt.parentNode;
        rt = St != tt.dom ? St : Bt > 0 ? rt.nextSibling : rt.previousSibling
      }
      return null
    }

    function jS(tt, rt) {
      let Bt = rt.startContainer,
        kt = rt.startOffset,
        St = rt.endContainer,
        Nt = rt.endOffset,
        gt = tt.docView.domAtPos(tt.state.selection.main.anchor, 1);
      return lt(gt.node, gt.offset, St, Nt) && ([Bt, kt, St, Nt] = [St, Nt, Bt, kt]), {
        anchorNode: Bt,
        anchorOffset: kt,
        focusNode: St,
        focusOffset: Nt
      }
    }
    class PS {
      constructor(tt) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(tt.state);
        let rt = this.editContext = new window.EditContext({
          text: tt.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, tt.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(tt.state.selection.main.head)
        });
        this.handlers.textupdate = Bt => {
          let St = tt.state.selection.main,
            {
              anchor: Nt,
              head: gt
            } = St,
            Lt = this.toEditorPos(Bt.updateRangeStart),
            Yt = this.toEditorPos(Bt.updateRangeEnd);
          tt.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Bt.updateRangeStart,
            editorBase: Lt,
            drifted: !1
          });
          let Dt = Yt - Lt > Bt.text.length;
          Lt == this.from && Nt < this.from ? Lt = Nt : Yt == this.to && Nt > this.to && (Yt = Nt);
          let dt = Lk(tt.state.sliceDoc(Lt, Yt), Bt.text, (Dt ? St.from : St.to) - Lt, Dt ? "end" : null);
          if (!dt) {
            let rt = kt.m.single(this.toEditorPos(Bt.selectionStart), this.toEditorPos(Bt.selectionEnd));
            return void(Yk(rt, St) || tt.dispatch({
              selection: rt,
              userEvent: "select"
            }))
          }
          let xt = {
            from: dt.from + Lt,
            to: dt.toA + Lt,
            insert: kt.O.of(Bt.text.slice(dt.from, dt.toB).split("\n"))
          };
          if ((ht.mac || ht.android) && xt.from == gt - 1 && /^\. ?$/.test(Bt.text) && "off" == tt.contentDOM.getAttribute("autocorrect") && (xt = {
              from: Lt,
              to: Yt,
              insert: kt.O.of([Bt.text.replace(".", " ")])
            }), this.pendingContextChange = xt, !tt.state.readOnly) {
            let rt = this.to - this.from + (xt.to - xt.from + xt.insert.length);
            gk(tt, xt, kt.m.single(this.toEditorPos(Bt.selectionStart, rt), this.toEditorPos(Bt.selectionEnd, rt)))
          }
          this.pendingContextChange && (this.revertPending(tt.state), this.setSelection(tt.state)), xt.from < xt.to && !xt.insert.length && tt.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(rt.text.slice(Math.max(0, Bt.updateRangeStart - 1), Math.min(rt.text.length, Bt.updateRangeStart + 1))) && this.handlers.compositionend(Bt)
        }, this.handlers.characterboundsupdate = Bt => {
          let kt = [],
            St = null;
          for (let rt = this.toEditorPos(Bt.rangeStart), Nt = this.toEditorPos(Bt.rangeEnd); rt < Nt; rt++) {
            let Bt = tt.coordsForChar(rt);
            St = Bt && new DOMRect(Bt.left, Bt.top, Bt.right - Bt.left, Bt.bottom - Bt.top) || St || new DOMRect, kt.push(St)
          }
          rt.updateCharacterBounds(Bt.rangeStart, kt)
        }, this.handlers.textformatupdate = rt => {
          let Bt = [];
          for (let tt of rt.getTextFormats()) {
            let rt = tt.underlineStyle,
              kt = tt.underlineThickness;
            if (!/none/i.test(rt) && !/none/i.test(kt)) {
              let St = this.toEditorPos(tt.rangeStart),
                Nt = this.toEditorPos(tt.rangeEnd);
              if (St < Nt) {
                let tt = `text-decoration: underline ${/^[a-z]/.test(rt)?rt+" ":"Dashed"==rt?"dashed ":"Squiggle"==rt?"wavy ":""}${/thin/i.test(kt)?1:2}px`;
                Bt.push(Ft.mark({
                  attributes: {
                    style: tt
                  }
                }).range(St, Nt))
              }
            }
          }
          tt.dispatch({
            effects: or.of(Ft.set(Bt))
          })
        }, this.handlers.compositionstart = () => {
          tt.inputState.composing < 0 && (tt.inputState.composing = 0, tt.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (tt.inputState.composing = -1, tt.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: rt
            } = this.composing;
            this.composing = null, rt && this.reset(tt.state)
          }
        };
        for (let Bt in this.handlers) rt.addEventListener(Bt, this.handlers[Bt]);
        this.measureReq = {
          read: tt => {
            this.editContext.updateControlBounds(tt.contentDOM.getBoundingClientRect());
            let rt = Jt(tt.root);
            rt && rt.rangeCount && this.editContext.updateSelectionBounds(rt.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(tt) {
        let rt = 0,
          Bt = !1,
          kt = this.pendingContextChange;
        return tt.changes.iterChanges(((St, Nt, gt, Lt, Yt) => {
          if (Bt) return;
          let Dt = Yt.length - (Nt - St);
          if (kt && Nt >= kt.to) {
            if (kt.from == St && kt.to == Nt && kt.insert.eq(Yt)) return kt = this.pendingContextChange = null, rt += Dt, void(this.to += Dt);
            kt = null, this.revertPending(tt.state)
          }
          if (St += rt, (Nt += rt) <= this.from) this.from += Dt, this.to += Dt;
          else if (St < this.to) {
            if (St < this.from || Nt > this.to || this.to - this.from + Yt.length > 3e4) return void(Bt = !0);
            this.editContext.updateText(this.toContextPos(St), this.toContextPos(Nt), Yt.toString()), this.to += Dt
          }
          rt += Dt
        })), kt && !Bt && this.revertPending(tt.state), !Bt
      }
      update(tt) {
        let rt = this.pendingContextChange,
          Bt = tt.startState.selection.main;
        this.composing && (this.composing.drifted || !tt.changes.touchesRange(Bt.from, Bt.to) && tt.transactions.some((tt => !tt.isUserEvent("input.type") && tt.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = tt.changes.mapPos(this.composing.editorBase)) : this.applyEdits(tt) && this.rangeIsValid(tt.state) ? (tt.docChanged || tt.selectionSet || rt) && this.setSelection(tt.state) : (this.pendingContextChange = null, this.reset(tt.state)), (tt.geometryChanged || tt.docChanged || tt.selectionSet) && tt.view.requestMeasure(this.measureReq)
      }
      resetRange(tt) {
        let {
          head: rt
        } = tt.selection.main;
        this.from = Math.max(0, rt - 1e4), this.to = Math.min(tt.doc.length, rt + 1e4)
      }
      reset(tt) {
        this.resetRange(tt), this.editContext.updateText(0, this.editContext.text.length, tt.doc.sliceString(this.from, this.to)), this.setSelection(tt)
      }
      revertPending(tt) {
        let rt = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(rt.from), this.toContextPos(rt.from + rt.insert.length), tt.doc.sliceString(rt.from, rt.to))
      }
      setSelection(tt) {
        let {
          main: rt
        } = tt.selection, Bt = this.toContextPos(Math.max(this.from, Math.min(this.to, rt.anchor))), kt = this.toContextPos(rt.head);
        this.editContext.selectionStart == Bt && this.editContext.selectionEnd == kt || this.editContext.updateSelection(Bt, kt)
      }
      rangeIsValid(tt) {
        let {
          head: rt
        } = tt.selection.main;
        return !(this.from > 0 && rt - this.from < 500 || this.to < tt.doc.length && this.to - rt < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        tt = Math.min(tt, rt);
        let Bt = this.composing;
        return Bt && Bt.drifted ? Bt.editorBase + (tt - Bt.contextBase) : tt + this.from
      }
      toContextPos(tt) {
        let rt = this.composing;
        return rt && rt.drifted ? rt.contextBase + (tt - rt.editorBase) : tt - this.from
      }
      destroy() {
        for (let tt in this.handlers) this.editContext.removeEventListener(tt, this.handlers[tt])
      }
    }
    class cS {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get Jrt() {
        return this.viewState.Jrt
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
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var rt;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), tt.parent && tt.parent.appendChild(this.dom);
        let {
          dispatch: Bt
        } = tt;
        this.dispatchTransactions = tt.dispatchTransactions || Bt && (tt => tt.forEach((tt => Bt(tt, this)))) || (tt => this.update(tt)), this.dispatch = this.dispatch.bind(this), this._root = tt.root || function(tt) {
          for (; tt;) {
            if (tt && (9 == tt.nodeType || 11 == tt.nodeType && tt.host)) return tt;
            tt = tt.assignedSlot || tt.parentNode
          }
          return null
        }(tt.parent) || document, this.viewState = new NS(this, tt.state || kt.o.create(tt)), tt.scrollTo && tt.scrollTo.is(lr) && (this.viewState.scrollTarget = tt.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Ir).map((tt => new Rr(tt)));
        for (let kt of this.plugins) kt.update(this);
        this.observer = new hS(this), this.inputState = new Dk(this), this.inputState.ensureHandlers(this.plugins), this.docView = new VB(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (rt = document.fonts) || void 0 === rt ? void 0 : rt.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        let St = 1 == rt.length && rt[0] instanceof kt.Q ? rt : 1 == rt.length && Array.isArray(rt[0]) ? rt[0] : [this.state.update(...rt)];
        this.dispatchTransactions(St, this)
      }
      update(tt) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let rt, Bt = !1,
          St = !1,
          Nt = this.state;
        for (let kt of tt) {
          if (kt.startState != Nt) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          Nt = kt.state
        }
        if (this.destroyed) return void(this.viewState.state = Nt);
        let gt = this.hasFocus,
          Lt = 0,
          Yt = null;
        tt.some((tt => tt.annotation(yk))) ? (this.inputState.notifiedFocused = gt, Lt = 1) : gt != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = gt, Yt = Fk(Nt, gt), Yt || (Lt = 1));
        let Dt = this.observer.delayedAndroidKey,
          dt = null;
        if (Dt ? (this.observer.clearDelayedAndroidKey(), dt = this.observer.readChange(), (dt && !this.state.doc.eq(Nt.doc) || !this.state.selection.eq(Nt.selection)) && (dt = null)) : this.observer.clear(), Nt.facet(kt.o.phrases) != this.state.facet(kt.o.phrases)) return this.setState(Nt);
        rt = xB.create(this, Nt, tt), rt.flags |= Lt;
        let xt = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let rt of tt) {
            if (xt && (xt = xt.map(rt.changes)), rt.scrollIntoView) {
              let {
                main: tt
              } = rt.state.selection, {
                x: Bt,
                y: St
              } = this.state.facet(cS.cursorScrollMargin);
              xt = new zr(tt.empty ? tt : kt.m.cursor(tt.head, tt.head > tt.anchor ? -1 : 1), "nearest", "nearest", St, Bt)
            }
            for (let tt of rt.effects) tt.is(lr) && (xt = tt.value.clip(this.state))
          }
          this.viewState.update(rt, xt), this.bidiCache = yS.update(this.bidiCache, rt.changes), rt.empty || (this.updatePlugins(rt), this.inputState.update(rt)), Bt = this.docView.update(rt), this.state.facet(DB) != this.styleModules && this.mountStyles(), St = this.updateAttrs(), this.showAnnouncements(tt), this.docView.updateSelection(Bt, tt.some((tt => tt.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (rt.startState.facet(US) != rt.state.facet(US) && (this.viewState.mustMeasureContent = !0), (Bt || St || xt || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Bt && this.docViewUpdate(), !rt.empty)
          for (let kt of this.state.facet(sr)) try {
            kt(rt)
          } catch (nt) {
            er(this.state, nt, "update listener")
          }(Yt || dt) && Promise.resolve().then((() => {
            Yt && this.state == Yt.startState && this.dispatch(Yt), dt && !Nk(this, dt) && Dt.force && Nr(this.contentDOM, Dt.key, Dt.keyCode)
          }))
      }
      setState(tt) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = tt);
        this.updateState = 2;
        let rt = this.hasFocus;
        try {
          for (let tt of this.plugins) tt.destroy(this);
          this.viewState = new NS(this, tt), this.plugins = tt.facet(Ir).map((tt => new Rr(tt))), this.pluginMap.clear();
          for (let tt of this.plugins) tt.update(this);
          this.docView.destroy(), this.docView = new VB(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        rt && this.focus(), this.requestMeasure()
      }
      updatePlugins(tt) {
        let rt = tt.startState.facet(Ir),
          Bt = tt.state.facet(Ir);
        if (rt != Bt) {
          let kt = [];
          for (let St of Bt) {
            let Bt = rt.indexOf(St);
            if (Bt < 0) kt.push(new Rr(St));
            else {
              let rt = this.plugins[Bt];
              rt.mustUpdate = tt, kt.push(rt)
            }
          }
          for (let rt of this.plugins) rt.mustUpdate != tt && rt.destroy(this);
          this.plugins = kt, this.pluginMap.clear()
        } else
          for (let kt of this.plugins) kt.mustUpdate = tt;
        for (let kt = 0; kt < this.plugins.length; kt++) this.plugins[kt].update(this);
        rt != Bt && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let rt of this.plugins) {
          let Bt = rt.value;
          if (Bt && Bt.docViewUpdate) try {
            Bt.docViewUpdate(this)
          } catch (tt) {
            er(this.state, tt, "doc view update listener")
          }
        }
      }
      measure() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, tt && this.observer.forceFlush();
        let rt = null,
          Bt = this.viewState.scrollParent,
          kt = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: St,
            scrollAnchorHeight: Nt
          } = this.viewState;
        Math.abs(kt - this.viewState.scrollOffset) > 1 && (Nt = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let tt = 0;; tt++) {
            if (Nt < 0)
              if (gr(Bt || this.win)) St = -1, Nt = this.viewState.heightMap.height;
              else {
                let tt = this.viewState.scrollAnchorAt(kt);
                St = tt.from, Nt = tt.top
              } this.updateState = 1;
            let Lt = this.viewState.measure();
            if (!Lt && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (tt > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Yt = [];
            4 & Lt || ([this.measureRequests, Yt] = [Yt, this.measureRequests]);
            let Dt = Yt.map((tt => {
                try {
                  return tt.read(this)
                } catch (rt) {
                  return er(this.state, rt), mS
                }
              })),
              dt = xB.create(this, this.state, []),
              xt = !1;
            dt.flags |= Lt, rt ? rt.flags |= Lt : rt = dt, this.updateState = 2, dt.empty || (this.updatePlugins(dt), this.inputState.update(dt), this.updateAttrs(), xt = this.docView.update(dt), xt && this.docViewUpdate());
            for (let tt = 0; tt < Yt.length; tt++)
              if (Dt[tt] != mS) try {
                let rt = Yt[tt];
                rt.write && rt.write(Dt[tt], this)
              } catch (gt) {
                er(this.state, gt)
              }
            if (xt && this.docView.updateSelection(!0), !dt.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, Nt = -1;
                  continue
                } {
                  let tt = ((St < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(St).top) - Nt) / this.scaleY;
                  if ((tt > 1 || tt < -1) && (Bt == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    kt += tt, Bt ? Bt.scrollTop += tt : this.win.scrollBy(0, tt), Nt = -1;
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
        if (rt && !rt.empty)
          for (let Lt of this.state.facet(sr)) Lt(rt)
      }
      get themeClasses() {
        return iS + " " + (this.state.facet(MS) ? fS : WS) + " " + this.state.facet(US)
      }
      updateAttrs() {
        let tt = FS(this, Er, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          rt = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(Hr) ? "true" : "false",
            class: "cm-content",
            style: `${ht.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (rt["aria-readonly"] = "true"), FS(this, tB, rt);
        let Bt = this.observer.ignore((() => {
          let Bt = ct(this.contentDOM, this.contentAttrs, rt),
            kt = ct(this.dom, this.editorAttrs, tt);
          return Bt || kt
        }));
        return this.editorAttrs = tt, this.contentAttrs = rt, Bt
      }
      showAnnouncements(tt) {
        let rt = !0;
        for (let Bt of tt)
          for (let tt of Bt.effects)
            if (tt.is(cS.announce)) {
              rt && (this.announceDOM.textContent = ""), rt = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = tt.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(DB);
        let tt = this.state.facet(cS.cspNonce);
        St.d.mount(this.root, this.styleModules.concat(XS).reverse(), tt ? {
          nonce: tt
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(tt) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), tt) {
          if (this.measureRequests.indexOf(tt) > -1) return;
          if (null != tt.key)
            for (let rt = 0; rt < this.measureRequests.length; rt++)
              if (this.measureRequests[rt].key === tt.key) return void(this.measureRequests[rt] = tt);
          this.measureRequests.push(tt)
        }
      }
      plugin(tt) {
        let rt = this.pluginMap.get(tt);
        return (void 0 === rt || rt && rt.plugin != tt) && this.pluginMap.set(tt, rt = this.plugins.find((rt => rt.plugin == tt)) || null), rt && rt.update(this).value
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
      elementAtHeight(tt) {
        return this.readMeasured(), this.viewState.elementAtHeight(tt)
      }
      lineBlockAtHeight(tt) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(tt)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(tt) {
        return this.viewState.lineBlockAt(tt)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(tt, rt, Bt) {
        return HB(this, tt, lB(this, tt, rt, Bt))
      }
      moveByGroup(tt, rt) {
        return HB(this, tt, lB(this, tt, rt, (rt => function(tt, rt, Bt) {
          let St = tt.state.charCategorizer(rt),
            Nt = St(Bt);
          return tt => {
            let rt = St(tt);
            return Nt == kt.j.Space && (Nt = rt), Nt == rt
          }
        }(this, tt.head, rt))))
      }
      visualLineSide(tt, rt) {
        let Bt = this.bidiSpans(tt),
          St = this.textDirectionAt(tt.from),
          Nt = Bt[rt ? Bt.length - 1 : 0];
        return kt.m.cursor(Nt.side(rt, St) + tt.from, Nt.forward(!rt, St) ? 1 : -1)
      }
      moveToLineBoundary(tt, rt) {
        return function(tt, rt, Bt, St) {
          let Nt = zB(tt, rt.head, rt.assoc || -1),
            gt = St && Nt.type == yt.Text && (tt.lineWrapping || Nt.widgetLineBreaks) ? tt.coordsAtPos(rt.assoc < 0 && rt.head > Nt.from ? rt.head - 1 : rt.head) : null;
          if (gt) {
            let rt = tt.dom.getBoundingClientRect(),
              St = tt.textDirectionAt(Nt.from),
              Lt = tt.posAtCoords({
                x: Bt == (St == dr.LTR) ? rt.right - 1 : rt.left + 1,
                y: (gt.top + gt.bottom) / 2
              });
            if (null != Lt) return kt.m.cursor(Lt, Bt ? -1 : 1)
          }
          return kt.m.cursor(Bt ? Nt.to : Nt.from, Bt ? -1 : 1)
        }(this, tt, rt, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(tt, rt, Bt) {
        return HB(this, tt, function(tt, rt, Bt, St) {
          let Nt = rt.head,
            gt = Bt ? 1 : -1;
          if (Nt == (Bt ? tt.state.doc.length : 0)) return kt.m.cursor(Nt, rt.assoc);
          let Lt, Yt = rt.goalColumn,
            Dt = tt.contentDOM.getBoundingClientRect(),
            dt = tt.coordsAtPos(Nt, rt.assoc || ((rt.empty ? Bt : rt.head == rt.from) ? 1 : -1)),
            xt = tt.documentTop;
          if (dt) null == Yt && (Yt = dt.left - Dt.left), Lt = gt < 0 ? dt.top : dt.bottom;
          else {
            let rt = tt.viewState.lineBlockAt(Nt);
            null == Yt && (Yt = Math.min(Dt.right - Dt.left, tt.defaultCharacterWidth * (Nt - rt.from))), Lt = (gt < 0 ? rt.top : rt.bottom) + xt
          }
          let nt = Dt.left + Yt,
            Ut = tt.viewState.heightOracle.textHeight >> 1,
            Mt = null !== St && void 0 !== St ? St : Ut;
          for (let it = 0;; it += Ut) {
            let rt = Lt + (Mt + it) * gt,
              St = IB(tt, {
                x: nt,
                y: rt
              }, !1, gt);
            if (Bt ? rt > Dt.bottom : rt < Dt.top) return kt.m.cursor(St.pos, St.assoc);
            let Nt = tt.coordsAtPos(St.pos, St.assoc),
              dt = Nt ? (Nt.top + Nt.bottom) / 2 : 0;
            if (!Nt || (Bt ? dt > Lt : dt < Lt)) return kt.m.cursor(St.pos, St.assoc, void 0, Yt)
          }
        }(this, tt, rt, Bt))
      }
      domAtPos(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(tt, rt)
      }
      posAtDOM(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(tt, rt)
      }
      posAtCoords(tt) {
        let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Bt = IB(this, tt, rt);
        return Bt && Bt.pos
      }
      posAndSideAtCoords(tt) {
        let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), IB(this, tt, rt)
      }
      coordsAtPos(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Bt = this.docView.coordsAt(tt, rt);
        if (!Bt || Bt.left == Bt.right) return Bt;
        let kt = this.state.doc.lineAt(tt),
          St = this.bidiSpans(kt);
        return It(Bt, St[Xr.find(St, tt - kt.from, -1, rt)].dir == dr.LTR == rt > 0)
      }
      coordsForChar(tt) {
        return this.readMeasured(), this.docView.coordsForChar(tt)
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
      textDirectionAt(tt) {
        return !this.state.facet(Jr) || tt < this.viewport.from || tt > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(tt))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(tt) {
        if (tt.length > bS) return Pr(tt.length);
        let rt, Bt = this.textDirectionAt(tt.from);
        for (let St of this.bidiCache)
          if (St.from == tt.from && St.dir == Bt && (St.fresh || Qr(St.isolates, rt = gB(this, tt)))) return St.order;
        rt || (rt = gB(this, tt));
        let kt = jr(tt.text, Bt, rt);
        return this.bidiCache.push(new yS(tt.from, tt.to, Bt, rt, !0, kt)), kt
      }
      get hasFocus() {
        var tt;
        return (this.dom.ownerDocument.hasFocus() || ht.safari && (null === (tt = this.inputState) || void 0 === tt ? void 0 : tt.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          kr(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(tt) {
        this._root != tt && (this._root = tt, this.observer.setWindow((9 == tt.nodeType ? tt : tt.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let tt of this.plugins) tt.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Bt, St, Nt, gt;
        return lr.of(new zr("number" == typeof tt ? kt.m.cursor(tt) : tt, null !== (Bt = rt.y) && void 0 !== Bt ? Bt : "nearest", null !== (St = rt.x) && void 0 !== St ? St : "nearest", null !== (Nt = rt.yMargin) && void 0 !== Nt ? Nt : 5, null !== (gt = rt.xMargin) && void 0 !== gt ? gt : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: tt,
          scrollLeft: rt
        } = this.scrollDOM, Bt = this.viewState.scrollAnchorAt(tt);
        return lr.of(new zr(kt.m.cursor(Bt.from), "start", "start", Bt.top - tt, rt, !0))
      }
      setTabFocusMode(tt) {
        null == tt ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof tt ? this.inputState.tabFocusMode = tt ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + tt)
      }
      static domEventHandlers(tt) {
        return Gr.define((() => ({})), {
          eventHandlers: tt
        })
      }
      static domEventObservers(tt) {
        return Gr.define((() => ({})), {
          eventObservers: tt
        })
      }
      static theme(tt, rt) {
        let Bt = St.d.newName(),
          kt = [US.of(Bt), DB.of(ZS(`.${Bt}`, tt))];
        return rt && rt.dark && kt.push(MS.of(!0)), kt
      }
      static baseTheme(tt) {
        return kt.y.lowest(DB.of(ZS("." + iS, tt, KS)))
      }
      static findFromDOM(tt) {
        var rt;
        let Bt = tt.querySelector(".cm-content"),
          kt = Bt && UB.get(Bt) || UB.get(tt);
        return (null === (rt = null === kt || void 0 === kt ? void 0 : kt.root) || void 0 === rt ? void 0 : rt.view) || null
      }
    }
    cS.styleModule = DB, cS.inputHandler = Cr, cS.clipboardInputFilter = Tr, cS.clipboardOutputFilter = ur, cS.scrollHandler = qr, cS.focusChangeEffect = Vr, cS.perLineTextDirection = Jr, cS.exceptionSink = ar, cS.updateListener = sr, cS.editable = Hr, cS.mouseSelectionStyle = pr, cS.dragMovesSelection = Fr, cS.clickAddsSelectionRange = yr, cS.dr = rB, cS.blockWrappers = BB, cS.outerDecorations = kB, cS.atomicRanges = SB, cS.bidiIsolatedRanges = NB, cS.cursorScrollMargin = kt.r.define({
      combine: tt => {
        let rt = 5,
          Bt = 5;
        for (let kt of tt) "number" == typeof kt ? rt = Bt = kt : ({
          x: rt,
          y: Bt
        } = kt);
        return {
          x: rt,
          y: Bt
        }
      }
    }), cS.scrollMargins = LB, cS.darkTheme = MS, cS.cspNonce = kt.r.define({
      combine: tt => tt.length ? tt[0] : ""
    }), cS.contentAttributes = tB, cS.editorAttributes = Er, cS.lineWrapping = cS.contentAttributes.of({
      class: "cm-lineWrapping"
    }), cS.announce = kt.I.define();
    const bS = 4096,
      mS = {};
    class yS {
      constructor(tt, rt, Bt, kt, St, Nt) {
        this.from = tt, this.to = rt, this.dir = Bt, this.isolates = kt, this.fresh = St, this.order = Nt
      }
      static update(tt, rt) {
        if (rt.empty && !tt.some((tt => tt.fresh))) return tt;
        let Bt = [],
          kt = tt.length ? tt[tt.length - 1].dir : dr.LTR;
        for (let St = Math.max(0, tt.length - 10); St < tt.length; St++) {
          let Nt = tt[St];
          Nt.dir != kt || rt.touchesRange(Nt.from, Nt.to) || Bt.push(new yS(rt.mapPos(Nt.from, 1), rt.mapPos(Nt.to, -1), Nt.dir, Nt.isolates, !1, Nt.order))
        }
        return Bt
      }
    }

    function FS(tt, rt, Bt) {
      for (let kt = tt.state.facet(rt), St = kt.length - 1; St >= 0; St--) {
        let rt = kt[St],
          Nt = "function" == typeof rt ? rt(tt) : rt;
        Nt && Ot(Nt, Bt)
      }
      return Bt
    }
    const pS = ht.mac ? "mac" : ht.windows ? "win" : ht.linux ? "linux" : "key";

    function aS(tt, rt, Bt) {
      return rt.altKey && (tt = "Alt-" + tt), rt.ctrlKey && (tt = "Ctrl-" + tt), rt.metaKey && (tt = "Meta-" + tt), !1 !== Bt && rt.shiftKey && (tt = "Shift-" + tt), tt
    }
    const sS = kt.y.default(cS.domEventHandlers({
        keydown: (tt, rt) => zS(TS(rt.state), tt, rt, "editor")
      })),
      CS = kt.r.define({
        enables: sS
      }),
      VS = new WeakMap;

    function TS(tt) {
      let rt = tt.facet(CS),
        Bt = VS.get(rt);
      return Bt || VS.set(rt, Bt = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pS,
          Bt = Object.create(null),
          kt = Object.create(null),
          St = (tt, rt) => {
            let Bt = kt[tt];
            if (null == Bt) kt[tt] = rt;
            else if (Bt != rt) throw new Error("Key binding " + tt + " is used both as a regular binding and as a multi-stroke prefix")
          },
          Nt = (tt, kt, Nt, gt, Lt) => {
            var Yt, Dt;
            let dt = Bt[tt] || (Bt[tt] = Object.create(null)),
              xt = kt.split(/ (?!$)/).map((tt => function(tt, rt) {
                const Bt = tt.split(/-(?!$)/);
                let kt, St, Nt, gt, Lt = Bt[Bt.length - 1];
                "Space" == Lt && (Lt = " ");
                for (let Yt = 0; Yt < Bt.length - 1; ++Yt) {
                  const tt = Bt[Yt];
                  if (/^(cmd|meta|m)$/i.test(tt)) gt = !0;
                  else if (/^a(lt)?$/i.test(tt)) kt = !0;
                  else if (/^(c|ctrl|control)$/i.test(tt)) St = !0;
                  else if (/^s(hift)?$/i.test(tt)) Nt = !0;
                  else {
                    if (!/^mod$/i.test(tt)) throw new Error("Unrecognized modifier name: " + tt);
                    "mac" == rt ? gt = !0 : St = !0
                  }
                }
                return kt && (Lt = "Alt-" + Lt), St && (Lt = "Ctrl-" + Lt), gt && (Lt = "Meta-" + Lt), Nt && (Lt = "Shift-" + Lt), Lt
              }(tt, rt)));
            for (let rt = 1; rt < xt.length; rt++) {
              let Bt = xt.slice(0, rt).join(" ");
              St(Bt, !0), dt[Bt] || (dt[Bt] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [rt => {
                  let kt = JS = {
                    view: rt,
                    prefix: Bt,
                    scope: tt
                  };
                  return setTimeout((() => {
                    JS == kt && (JS = null)
                  }), AS), !0
                }]
              })
            }
            let nt = xt.join(" ");
            St(nt, !1);
            let Ut = dt[nt] || (dt[nt] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Dt = null === (Yt = dt._any) || void 0 === Yt ? void 0 : Yt.run) || void 0 === Dt ? void 0 : Dt.slice()) || []
            });
            Nt && Ut.run.push(Nt), gt && (Ut.preventDefault = !0), Lt && (Ut.stopPropagation = !0)
          };
        for (let gt of tt) {
          let tt = gt.scope ? gt.scope.split(" ") : ["editor"];
          if (gt.any)
            for (let rt of tt) {
              let tt = Bt[rt] || (Bt[rt] = Object.create(null));
              tt._any || (tt._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: kt
              } = gt;
              for (let rt in tt) tt[rt].run.push((tt => kt(tt, qS)))
            }
          let kt = gt[rt] || gt.key;
          if (kt)
            for (let rt of tt) Nt(rt, kt, gt.run, gt.preventDefault, gt.stopPropagation), gt.shift && Nt(rt, "Shift-" + kt, gt.shift, gt.preventDefault, gt.stopPropagation)
        }
        return Bt
      }(rt.reduce(((tt, rt) => tt.concat(rt)), []))), Bt
    }

    function uS(tt, rt, Bt) {
      return zS(TS(tt.state), rt, tt, Bt)
    }
    let JS = null;
    const AS = 4e3;
    let qS = null;

    function zS(tt, rt, Bt, St) {
      qS = rt;
      let Dt = function(tt) {
          var rt = !(Lt && tt.metaKey && tt.shiftKey && !tt.ctrlKey && !tt.altKey || Yt && tt.shiftKey && tt.key && 1 == tt.key.length || "Unidentified" == tt.key) && tt.key || (tt.shiftKey ? gt : Nt)[tt.keyCode] || tt.key || "Unidentified";
          return "Esc" == rt && (rt = "Escape"), "Del" == rt && (rt = "Delete"), "Left" == rt && (rt = "ArrowLeft"), "Up" == rt && (rt = "ArrowUp"), "Right" == rt && (rt = "ArrowRight"), "Down" == rt && (rt = "ArrowDown"), rt
        }(rt),
        dt = (0, kt.S)(Dt, 0),
        xt = (0, kt.T)(dt) == Dt.length && " " != Dt,
        nt = "",
        Ut = !1,
        Mt = !1,
        it = !1;
      JS && JS.view == Bt && JS.scope == St && (nt = JS.prefix + " ", Mk.indexOf(rt.keyCode) < 0 && (Mt = !0, JS = null));
      let Wt, ft, Kt = new Set,
        Zt = tt => {
          if (tt) {
            for (let rt of tt.run)
              if (!Kt.has(rt) && (Kt.add(rt), rt(Bt))) return tt.stopPropagation && (it = !0), !0;
            tt.preventDefault && (tt.stopPropagation && (it = !0), Mt = !0)
          }
          return !1
        },
        Xt = tt[St];
      return Xt && (Zt(Xt[nt + aS(Dt, rt, !xt)]) ? Ut = !0 : !xt || !(rt.altKey || rt.metaKey || rt.ctrlKey) || ht.windows && rt.ctrlKey && rt.altKey || ht.mac && rt.altKey && !rt.ctrlKey && !rt.metaKey || !(Wt = Nt[rt.keyCode]) || Wt == Dt ? xt && rt.shiftKey && Zt(Xt[nt + aS(Dt, rt, !0)]) && (Ut = !0) : (Zt(Xt[nt + aS(Wt, rt, !0)]) || rt.shiftKey && (ft = gt[rt.keyCode]) != Dt && ft != Wt && Zt(Xt[nt + aS(ft, rt, !1)])) && (Ut = !0), !Ut && Zt(Xt._any) && (Ut = !0)), Mt && (Ut = !0), Ut && it && rt.stopPropagation(), qS = null, Ut
    }
    class lS {
      constructor(tt, rt, Bt, kt, St) {
        this.className = tt, this.left = rt, this.top = Bt, this.width = kt, this.height = St
      }
      draw() {
        let tt = document.createElement("div");
        return tt.className = this.className, this.adjust(tt), tt
      }
      update(tt, rt) {
        return rt.className == this.className && (this.adjust(tt), !0)
      }
      adjust(tt) {
        tt.style.left = this.left + "px", tt.style.top = this.top + "px", null != this.width && (tt.style.width = this.width + "px"), tt.style.height = this.height + "px"
      }
      eq(tt) {
        return this.left == tt.left && this.top == tt.top && this.width == tt.width && this.height == tt.height && this.className == tt.className
      }
      static forRange(tt, rt, Bt) {
        if (Bt.empty) {
          let kt = tt.coordsAtPos(Bt.head, Bt.assoc || 1);
          if (!kt) return [];
          let St = oS(tt);
          return [new lS(rt, kt.left - St.left, kt.top - St.top, null, kt.bottom - kt.top)]
        }
        return function(tt, rt, Bt) {
          if (Bt.to <= tt.viewport.from || Bt.from >= tt.viewport.to) return [];
          let kt = Math.max(Bt.from, tt.viewport.from),
            St = Math.min(Bt.to, tt.viewport.to),
            Nt = tt.textDirection == dr.LTR,
            gt = tt.contentDOM,
            Lt = gt.getBoundingClientRect(),
            Yt = oS(tt),
            Dt = gt.querySelector(".cm-line"),
            dt = Dt && window.getComputedStyle(Dt),
            xt = Lt.left + (dt ? parseInt(dt.paddingLeft) + Math.min(0, parseInt(dt.textIndent)) : 0),
            nt = Lt.right - (dt ? parseInt(dt.paddingRight) : 0),
            Ut = zB(tt, kt, 1),
            Mt = zB(tt, St, -1),
            it = Ut.type == yt.Text ? Ut : null,
            Wt = Mt.type == yt.Text ? Mt : null;
          it && (tt.lineWrapping || Ut.widgetLineBreaks) && (it = eS(tt, kt, 1, it));
          Wt && (tt.lineWrapping || Mt.widgetLineBreaks) && (Wt = eS(tt, St, -1, Wt));
          if (it && Wt && it.from == Wt.from && it.to == Wt.to) return Kt(Zt(Bt.from, Bt.to, it));
          {
            let rt = it ? Zt(Bt.from, null, it) : Xt(Ut, !1),
              kt = Wt ? Zt(null, Bt.to, Wt) : Xt(Mt, !0),
              St = [];
            return (it || Ut).to < (Wt || Mt).from - (it && Wt ? 1 : 0) || Ut.widgetLineBreaks > 1 && rt.bottom + tt.defaultLineHeight / 2 < kt.top ? St.push(ft(xt, rt.bottom, nt, kt.top)) : rt.bottom < kt.top && tt.elementAtHeight((rt.bottom + kt.top) / 2).type == yt.Text && (rt.bottom = kt.top = (rt.bottom + kt.top) / 2), Kt(rt).concat(St).concat(Kt(kt))
          }

          function ft(tt, Bt, kt, St) {
            return new lS(rt, tt - Yt.left, Bt - Yt.top, Math.max(0, kt - tt), St - Bt)
          }

          function Kt(tt) {
            let {
              top: rt,
              bottom: Bt,
              horizontal: kt
            } = tt, St = [];
            for (let Nt = 0; Nt < kt.length; Nt += 2) St.push(ft(kt[Nt], rt, kt[Nt + 1], Bt));
            return St
          }

          function Zt(rt, Bt, kt) {
            let St = 1e9,
              gt = -1e9,
              Lt = [];

            function Yt(rt, Bt, Yt, Dt, dt) {
              let Ut = tt.coordsAtPos(rt, rt == kt.to ? -2 : 2),
                Mt = tt.coordsAtPos(Yt, Yt == kt.from ? 2 : -2);
              Ut && Mt && (St = Math.min(Ut.top, Mt.top, St), gt = Math.max(Ut.bottom, Mt.bottom, gt), dt == dr.LTR ? Lt.push(Nt && Bt ? xt : Ut.left, Nt && Dt ? nt : Mt.right) : Lt.push(!Nt && Dt ? xt : Mt.left, !Nt && Bt ? nt : Ut.right))
            }
            let Dt = null !== rt && void 0 !== rt ? rt : kt.from,
              dt = null !== Bt && void 0 !== Bt ? Bt : kt.to;
            for (let Nt of tt.Jrt)
              if (Nt.to > Dt && Nt.from < dt)
                for (let kt = Math.max(Nt.from, Dt), St = Math.min(Nt.to, dt);;) {
                  let Nt = tt.state.doc.lineAt(kt);
                  for (let gt of tt.bidiSpans(Nt)) {
                    let tt = gt.from + Nt.from,
                      Lt = gt.to + Nt.from;
                    if (tt >= St) break;
                    Lt > kt && Yt(Math.max(tt, kt), null == rt && tt <= Dt, Math.min(Lt, St), null == Bt && Lt >= dt, gt.dir)
                  }
                  if (kt = Nt.to + 1, kt >= St) break
                }
            return 0 == Lt.length && Yt(Dt, null == rt, dt, null == Bt, tt.textDirection), {
              top: St,
              bottom: gt,
              horizontal: Lt
            }
          }

          function Xt(tt, rt) {
            let Bt = Lt.top + (rt ? tt.top : tt.bottom);
            return {
              top: Bt,
              bottom: Bt,
              horizontal: []
            }
          }
        }(tt, rt, Bt)
      }
    }

    function oS(tt) {
      let rt = tt.scrollDOM.getBoundingClientRect();
      return {
        left: (tt.textDirection == dr.LTR ? rt.left : rt.right - tt.scrollDOM.clientWidth * tt.scaleX) - tt.scrollDOM.scrollLeft * tt.scaleX,
        top: rt.top - tt.scrollDOM.scrollTop * tt.scaleY
      }
    }

    function eS(tt, rt, Bt, kt) {
      let St = tt.coordsAtPos(rt, 2 * Bt);
      if (!St) return kt;
      let Nt = tt.dom.getBoundingClientRect(),
        gt = (St.top + St.bottom) / 2,
        Lt = tt.posAtCoords({
          x: Nt.left + 1,
          y: gt
        }),
        Yt = tt.posAtCoords({
          x: Nt.right - 1,
          y: gt
        });
      return null == Lt || null == Yt ? kt : {
        from: Math.max(kt.from, Math.min(Lt, Yt)),
        to: Math.min(kt.to, Math.max(Lt, Yt))
      }
    }
    class HS {
      constructor(tt, rt) {
        this.view = tt, this.layer = rt, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = tt.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), rt.above && this.dom.classList.add("cm-layer-above"), rt.class && this.dom.classList.add(rt.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(tt.state), tt.requestMeasure(this.measureReq), rt.mount && rt.mount(this.dom, tt)
      }
      update(tt) {
        tt.startState.facet(vS) != tt.state.facet(vS) && this.setOrder(tt.state), (this.layer.update(tt, this.dom) || tt.geometryChanged) && (this.scale(), tt.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(tt) {
        !1 !== this.layer.updateOnDocViewUpdate && tt.requestMeasure(this.measureReq)
      }
      setOrder(tt) {
        let rt = 0,
          Bt = tt.facet(vS);
        for (; rt < Bt.length && Bt[rt] != this.layer;) rt++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - rt)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: tt,
          scaleY: rt
        } = this.view;
        tt == this.scaleX && rt == this.scaleY || (this.scaleX = tt, this.scaleY = rt, this.dom.style.transform = `scale(${1/tt}, ${1/rt})`)
      }
      draw(tt) {
        if (tt.length != this.drawn.length || tt.some(((tt, rt) => {
            return Bt = tt, kt = this.drawn[rt], !(Bt.constructor == kt.constructor && Bt.eq(kt));
            var Bt, kt
          }))) {
          let rt = this.dom.firstChild,
            Bt = 0;
          for (let kt of tt) kt.update && rt && kt.constructor && this.drawn[Bt].constructor && kt.update(rt, this.drawn[Bt]) ? (rt = rt.nextSibling, Bt++) : this.dom.insertBefore(kt.draw(), rt);
          for (; rt;) {
            let tt = rt.nextSibling;
            rt.remove(), rt = tt
          }
          this.drawn = tt, ht.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const vS = kt.r.define();

    function IS(tt) {
      return [Gr.define((rt => new HS(rt, tt))), vS.of(tt)]
    }
    const GS = kt.r.define({
      combine: tt => (0, kt.U)(tt, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (tt, rt) => Math.min(tt, rt),
        drawRangeCursor: (tt, rt) => tt || rt
      })
    });

    function RS() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [GS.of(tt), tN, BN, kN, Ar.of(!0)]
    }

    function ES(tt) {
      return tt.startState.facet(GS) != tt.state.facet(GS)
    }
    const tN = IS({
      above: !0,
      markers(tt) {
        let {
          state: rt
        } = tt, Bt = rt.facet(GS), St = [];
        for (let Nt of rt.selection.Kn) {
          let gt = Nt == rt.selection.main;
          if (Nt.empty || Bt.drawRangeCursor && !(gt && ht.ios && Bt.iosSelectionHandles)) {
            let rt = gt ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Bt = Nt.empty ? Nt : kt.m.cursor(Nt.head, Nt.assoc);
            for (let kt of lS.forRange(tt, rt, Bt)) St.push(kt)
          }
        }
        return St
      },
      update(tt, rt) {
        tt.transactions.some((tt => tt.selection)) && (rt.style.animationName = "cm-blink" == rt.style.animationName ? "cm-blink2" : "cm-blink");
        let Bt = ES(tt);
        return Bt && rN(tt.state, rt), tt.docChanged || tt.selectionSet || Bt
      },
      mount(tt, rt) {
        rN(rt.state, tt)
      },
      class: "cm-cursorLayer"
    });

    function rN(tt, rt) {
      rt.style.animationDuration = tt.facet(GS).cursorBlinkRate + "ms"
    }
    const BN = IS({
        above: !1,
        markers(tt) {
          let rt = [],
            {
              main: Bt,
              Kn: St
            } = tt.state.selection;
          for (let kt of St)
            if (!kt.empty)
              for (let Bt of lS.forRange(tt, "cm-selectionBackground", kt)) rt.push(Bt);
          if (ht.ios && !Bt.empty && tt.state.facet(GS).iosSelectionHandles) {
            for (let St of lS.forRange(tt, "cm-selectionHandle cm-selectionHandle-start", kt.m.cursor(Bt.from, 1))) rt.push(St);
            for (let St of lS.forRange(tt, "cm-selectionHandle cm-selectionHandle-end", kt.m.cursor(Bt.to, 1))) rt.push(St)
          }
          return rt
        },
        update: (tt, rt) => tt.docChanged || tt.selectionSet || tt.viewportChanged || ES(tt),
        class: "cm-selectionLayer"
      }),
      kN = kt.y.highest(cS.theme({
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
      SN = kt.I.define({
        map: (tt, rt) => null == tt ? null : rt.mapPos(tt)
      }),
      NN = kt.M.define({
        create: () => null,
        update: (tt, rt) => (null != tt && (tt = rt.changes.mapPos(tt)), rt.effects.reduce(((tt, rt) => rt.is(SN) ? rt.value : tt), tt))
      }),
      gN = Gr.fromClass(class {
        constructor(tt) {
          this.view = tt, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(tt) {
          var rt;
          let Bt = tt.state.field(NN);
          null == Bt ? null != this.cursor && (null === (rt = this.cursor) || void 0 === rt || rt.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (tt.startState.field(NN) != Bt || tt.docChanged || tt.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: tt
          } = this, rt = tt.state.field(NN), Bt = null != rt && tt.coordsAtPos(rt);
          if (!Bt) return null;
          let kt = tt.scrollDOM.getBoundingClientRect();
          return {
            left: Bt.left - kt.left + tt.scrollDOM.scrollLeft * tt.scaleX,
            top: Bt.top - kt.top + tt.scrollDOM.scrollTop * tt.scaleY,
            height: Bt.bottom - Bt.top
          }
        }
        drawCursor(tt) {
          if (this.cursor) {
            let {
              scaleX: rt,
              scaleY: Bt
            } = this.view;
            tt ? (this.cursor.style.left = tt.left / rt + "px", this.cursor.style.top = tt.top / Bt + "px", this.cursor.style.height = tt.height / Bt + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(tt) {
          this.view.state.field(NN) != tt && this.view.dispatch({
            effects: SN.of(tt)
          })
        }
      }, {
        eventObservers: {
          dragover(tt) {
            this.setDropPos(this.view.posAtCoords({
              x: tt.clientX,
              y: tt.clientY
            }))
          },
          dragleave(tt) {
            tt.target != this.view.contentDOM && this.view.contentDOM.contains(tt.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function LN() {
      return [NN, gN]
    }

    function YN(tt, rt, Bt, kt, St) {
      rt.lastIndex = 0;
      for (let Nt, gt = tt.iterRange(Bt, kt), Lt = Bt; !gt.next().done; Lt += gt.value.length)
        if (!gt.lineBreak)
          for (; Nt = rt.exec(gt.value);) St(Lt + Nt.index, Nt)
    }
    class DN {
      constructor(tt) {
        const {
          regexp: rt,
          decoration: Bt,
          decorate: kt,
          boundary: St,
          maxLength: Nt = 1e3
        } = tt;
        if (!rt.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = rt, kt) this.addMatch = (tt, rt, Bt, St) => kt(St, Bt, Bt + tt[0].length, tt, rt);
        else if ("function" == typeof Bt) this.addMatch = (tt, rt, kt, St) => {
          let Nt = Bt(tt, rt, kt);
          Nt && St(kt, kt + tt[0].length, Nt)
        };
        else {
          if (!Bt) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (tt, rt, kt, St) => St(kt, kt + tt[0].length, Bt)
        }
        this.boundary = St, this.maxLength = Nt
      }
      createDeco(tt) {
        let rt = new kt.B,
          Bt = rt.add.bind(rt);
        for (let {
            from: kt,
            to: St
          }
          of
          function(tt, rt) {
            let Bt = tt.Jrt;
            if (1 == Bt.length && Bt[0].from == tt.viewport.from && Bt[0].to == tt.viewport.to) return Bt;
            let kt = [];
            for (let {
                from: St,
                to: Nt
              }
              of Bt) St = Math.max(tt.state.doc.lineAt(St).from, St - rt), Nt = Math.min(tt.state.doc.lineAt(Nt).to, Nt + rt), kt.length && kt[kt.length - 1].to >= St ? kt[kt.length - 1].to = Nt : kt.push({
              from: St,
              to: Nt
            });
            return kt
          }(tt, this.maxLength)) YN(tt.state.doc, this.regexp, kt, St, ((rt, kt) => this.addMatch(kt, tt, rt, Bt)));
        return rt.finish()
      }
      updateDeco(tt, rt) {
        let Bt = 1e9,
          kt = -1;
        return tt.docChanged && tt.changes.iterChanges(((rt, St, Nt, gt) => {
          gt >= tt.view.viewport.from && Nt <= tt.view.viewport.to && (Bt = Math.min(Nt, Bt), kt = Math.max(gt, kt))
        })), tt.viewportMoved || kt - Bt > 1e3 ? this.createDeco(tt.view) : kt > -1 ? this.updateRange(tt.view, rt.map(tt.changes), Bt, kt) : rt
      }
      updateRange(tt, rt, Bt, kt) {
        for (let St of tt.Jrt) {
          let Nt = Math.max(St.from, Bt),
            gt = Math.min(St.to, kt);
          if (gt >= Nt) {
            let Bt = tt.state.doc.lineAt(Nt),
              kt = Bt.to < gt ? tt.state.doc.lineAt(gt) : Bt,
              Lt = Math.max(St.from, Bt.from),
              Yt = Math.min(St.to, kt.to);
            if (this.boundary) {
              for (; Nt > Bt.from; Nt--)
                if (this.boundary.test(Bt.text[Nt - 1 - Bt.from])) {
                  Lt = Nt;
                  break
                } for (; gt < kt.to; gt++)
                if (this.boundary.test(kt.text[gt - kt.from])) {
                  Yt = gt;
                  break
                }
            }
            let Dt, dt = [],
              xt = (tt, rt, Bt) => dt.push(Bt.range(tt, rt));
            if (Bt == kt)
              for (this.regexp.lastIndex = Lt - Bt.from;
                (Dt = this.regexp.exec(Bt.text)) && Dt.index < Yt - Bt.from;) this.addMatch(Dt, tt, Dt.index + Bt.from, xt);
            else YN(tt.state.doc, this.regexp, Lt, Yt, ((rt, Bt) => this.addMatch(Bt, tt, rt, xt)));
            rt = rt.update({
              filterFrom: Lt,
              filterTo: Yt,
              filter: (tt, rt) => tt < Lt || rt > Yt,
              add: dt
            })
          }
        }
        return rt
      }
    }
    const dN = null != /x/.unicode ? "gu" : "g",
      xN = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", dN),
      nN = {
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
    let UN = null;
    const MN = kt.r.define({
      combine(tt) {
        let rt = (0, kt.U)(tt, {
          render: null,
          specialChars: xN,
          addSpecialChars: null
        });
        return (rt.replaceTabs = ! function() {
          var tt;
          if (null == UN && "undefined" != typeof document && document.body) {
            let rt = document.body.style;
            UN = null != (null !== (tt = rt.tabSize) && void 0 !== tt ? tt : rt.MozTabSize)
          }
          return UN || !1
        }()) && (rt.specialChars = new RegExp("\t|" + rt.specialChars.source, dN)), rt.addSpecialChars && (rt.specialChars = new RegExp(rt.specialChars.source + "|" + rt.addSpecialChars.source, dN)), rt
      }
    });

    function iN() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [MN.of(tt), WN || (WN = Gr.fromClass(class {
        constructor(tt) {
          this.view = tt, this.dr = Ft.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(tt.state.facet(MN)), this.dr = this.decorator.createDeco(tt)
        }
        makeDecorator(tt) {
          return new DN({
            regexp: tt.specialChars,
            decoration: (rt, Bt, St) => {
              let {
                doc: Nt
              } = Bt.state, gt = (0, kt.S)(rt[0], 0);
              if (9 == gt) {
                let tt = Nt.lineAt(St),
                  rt = Bt.state.tabSize,
                  gt = (0, kt.V)(tt.text, rt, St - tt.from);
                return Ft.replace({
                  widget: new KN((rt - gt % rt) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[gt] || (this.decorationCache[gt] = Ft.replace({
                widget: new fN(tt, gt)
              }))
            },
            boundary: tt.replaceTabs ? void 0 : /[^]/
          })
        }
        update(tt) {
          let rt = tt.state.facet(MN);
          tt.startState.facet(MN) != rt ? (this.decorator = this.makeDecorator(rt), this.dr = this.decorator.createDeco(tt.view)) : this.dr = this.decorator.updateDeco(tt, this.dr)
        }
      }, {
        dr: tt => tt.dr
      }))]
    }
    let WN = null;
    class fN extends mt {
      constructor(tt, rt) {
        super(), this.options = tt, this.code = rt
      }
      eq(tt) {
        return tt.code == this.code
      }
      toDOM(tt) {
        let rt = function(tt) {
            return tt >= 32 ? "\u2022" : 10 == tt ? "\u2424" : String.fromCharCode(9216 + tt)
          }(this.code),
          Bt = tt.state.phrase("Control character") + " " + (nN[this.code] || "0x" + this.code.toString(16)),
          kt = this.options.render && this.options.render(this.code, Bt, rt);
        if (kt) return kt;
        let St = document.createElement("span");
        return St.textContent = rt, St.title = Bt, St.setAttribute("aria-label", Bt), St.className = "cm-specialChar", St
      }
      ignoreEvent() {
        return !1
      }
    }
    class KN extends mt {
      constructor(tt) {
        super(), this.width = tt
      }
      eq(tt) {
        return tt.width == this.width
      }
      toDOM() {
        let tt = document.createElement("span");
        return tt.textContent = "\t", tt.className = "cm-tab", tt.style.width = this.width + "px", tt
      }
      ignoreEvent() {
        return !1
      }
    }

    function ZN() {
      return QN
    }
    const XN = Ft.line({
        class: "cm-activeLine"
      }),
      QN = Gr.fromClass(class {
        constructor(tt) {
          this.dr = this.getDeco(tt)
        }
        update(tt) {
          (tt.docChanged || tt.selectionSet) && (this.dr = this.getDeco(tt.view))
        }
        getDeco(tt) {
          let rt = -1,
            Bt = [];
          for (let kt of tt.state.selection.Kn) {
            let St = tt.lineBlockAt(kt.head);
            St.from > rt && (Bt.push(XN.range(St.from)), rt = St.from)
          }
          return Ft.set(Bt)
        }
      }, {
        dr: tt => tt.dr
      });
    class wN extends mt {
      constructor(tt) {
        super(), this.content = tt
      }
      toDOM(tt) {
        let rt = document.createElement("span");
        return rt.className = "cm-placeholder", rt.style.pointerEvents = "none", rt.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(tt) : this.content.cloneNode(!0)), rt.setAttribute("aria-hidden", "true"), rt
      }
      coordsAt(tt) {
        let rt = tt.firstChild ? zt(tt.firstChild) : [];
        if (!rt.length) return null;
        let Bt = window.getComputedStyle(tt.parentNode),
          kt = It(rt[0], "rtl" != Bt.direction),
          St = parseInt(Bt.lineHeight);
        return kt.bottom - kt.top > 1.5 * St ? {
          left: kt.left,
          right: kt.right,
          top: kt.top,
          bottom: kt.top + St
        } : kt
      }
      ignoreEvent() {
        return !1
      }
    }

    function hN(tt) {
      let rt = Gr.fromClass(class {
        constructor(rt) {
          this.view = rt, this.placeholder = tt ? Ft.set([Ft.widget({
            widget: new wN(tt),
            side: 1
          }).range(0)]) : Ft.none
        }
        get dr() {
          return this.view.state.doc.length ? Ft.none : this.placeholder
        }
      }, {
        dr: tt => tt.dr
      });
      return "string" == typeof tt ? [rt, cS.contentAttributes.of({
        "aria-placeholder": tt
      })] : rt
    }
    const ON = 2e3;

    function jN(tt, rt) {
      let Bt = tt.posAtCoords({
          x: rt.clientX,
          y: rt.clientY
        }, !1),
        St = tt.state.doc.lineAt(Bt),
        Nt = Bt - St.from,
        gt = Nt > ON ? -1 : Nt == St.length ? function(tt, rt) {
          let Bt = tt.coordsAtPos(tt.viewport.from);
          return Bt ? Math.round(Math.abs((Bt.left - rt) / tt.defaultCharacterWidth)) : -1
        }(tt, rt.clientX) : (0, kt.V)(St.text, tt.state.tabSize, Bt - St.from);
      return {
        line: St.number,
        col: gt,
        off: Nt
      }
    }

    function PN(tt, rt) {
      let Bt = jN(tt, rt),
        St = tt.state.selection;
      return Bt ? {
        update(tt) {
          if (tt.docChanged) {
            let rt = tt.changes.mapPos(tt.startState.doc.line(Bt.line).from),
              kt = tt.state.doc.lineAt(rt);
            Bt = {
              line: kt.number,
              col: Bt.col,
              off: Math.min(Bt.off, kt.length)
            }, St = St.map(tt.changes)
          }
        },
        get(rt, Nt, gt) {
          let Lt = jN(tt, rt);
          if (!Lt) return St;
          let Yt = function(tt, rt, Bt) {
            let St = Math.min(rt.line, Bt.line),
              Nt = Math.max(rt.line, Bt.line),
              gt = [];
            if (rt.off > ON || Bt.off > ON || rt.col < 0 || Bt.col < 0) {
              let Lt = Math.min(rt.off, Bt.off),
                Yt = Math.max(rt.off, Bt.off);
              for (let rt = St; rt <= Nt; rt++) {
                let Bt = tt.doc.line(rt);
                Bt.length <= Yt && gt.push(kt.m.range(Bt.from + Lt, Bt.to + Yt))
              }
            } else {
              let Lt = Math.min(rt.col, Bt.col),
                Yt = Math.max(rt.col, Bt.col);
              for (let rt = St; rt <= Nt; rt++) {
                let Bt = tt.doc.line(rt),
                  St = (0, kt._)(Bt.text, Lt, tt.tabSize, !0);
                if (St < 0) gt.push(kt.m.cursor(Bt.to));
                else {
                  let rt = (0, kt._)(Bt.text, Yt, tt.tabSize);
                  gt.push(kt.m.range(Bt.from + St, Bt.from + rt))
                }
              }
            }
            return gt
          }(tt.state, Bt, Lt);
          return Yt.length ? gt ? kt.m.create(Yt.concat(St.Kn)) : kt.m.create(Yt) : St
        }
      } : null
    }

    function cN(tt) {
      let rt = (null === tt || void 0 === tt ? void 0 : tt.eventFilter) || (tt => tt.altKey && 0 == tt.button);
      return cS.mouseSelectionStyle.of(((tt, Bt) => rt(Bt) ? PN(tt, Bt) : null))
    }
    const bN = {
        Alt: [18, tt => !!tt.altKey],
        Control: [17, tt => !!tt.ctrlKey],
        Shift: [16, tt => !!tt.shiftKey],
        Meta: [91, tt => !!tt.metaKey]
      },
      mN = {
        style: "cursor: crosshair"
      };

    function yN() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [rt, Bt] = bN[tt.key || "Alt"],
        kt = Gr.fromClass(class {
          constructor(tt) {
            this.view = tt, this.isDown = !1
          }
          set(tt) {
            this.isDown != tt && (this.isDown = tt, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(tt) {
              this.set(tt.keyCode == rt || Bt(tt))
            },
            keyup(tt) {
              tt.keyCode != rt && Bt(tt) || this.set(!1)
            },
            mousemove(tt) {
              this.set(Bt(tt))
            }
          }
        });
      return [kt, cS.contentAttributes.of((tt => {
        var rt;
        return (null === (rt = tt.plugin(kt)) || void 0 === rt ? void 0 : rt.isDown) ? mN : null
      }))]
    }
    const FN = "-10000px";
    class pN {
      constructor(tt, rt, Bt, kt) {
        this.facet = rt, this.createTooltipView = Bt, this.removeTooltipView = kt, this.input = tt.state.facet(rt), this.tooltips = this.input.filter((tt => tt));
        let St = null;
        this.tooltipViews = this.tooltips.map((tt => St = Bt(tt, St)))
      }
      update(tt, rt) {
        var Bt;
        let kt = tt.state.facet(this.facet),
          St = kt.filter((tt => tt));
        if (kt === this.input) {
          for (let rt of this.tooltipViews) rt.update && rt.update(tt);
          return !1
        }
        let Nt = [],
          gt = rt ? [] : null;
        for (let Lt = 0; Lt < St.length; Lt++) {
          let Bt = St[Lt],
            kt = -1;
          if (Bt) {
            for (let tt = 0; tt < this.tooltips.length; tt++) {
              let rt = this.tooltips[tt];
              rt && rt.create == Bt.create && (kt = tt)
            }
            if (kt < 0) Nt[Lt] = this.createTooltipView(Bt, Lt ? Nt[Lt - 1] : null), gt && (gt[Lt] = !!Bt.above);
            else {
              let Bt = Nt[Lt] = this.tooltipViews[kt];
              gt && (gt[Lt] = rt[kt]), Bt.update && Bt.update(tt)
            }
          }
        }
        for (let Lt of this.tooltipViews) Nt.indexOf(Lt) < 0 && (this.removeTooltipView(Lt), null === (Bt = Lt.destroy) || void 0 === Bt || Bt.call(Lt));
        return rt && (gt.forEach(((tt, Bt) => rt[Bt] = tt)), rt.length = gt.length), this.input = kt, this.tooltips = St, this.tooltipViews = Nt, !0
      }
    }

    function aN(tt) {
      let rt = tt.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: rt.clientHeight,
        right: rt.clientWidth
      }
    }
    const sN = kt.r.define({
        combine: tt => {
          var rt, Bt, kt;
          return {
            position: ht.ios ? "absolute" : (null === (rt = tt.find((tt => tt.position))) || void 0 === rt ? void 0 : rt.position) || "fixed",
            parent: (null === (Bt = tt.find((tt => tt.parent))) || void 0 === Bt ? void 0 : Bt.parent) || null,
            tooltipSpace: (null === (kt = tt.find((tt => tt.tooltipSpace))) || void 0 === kt ? void 0 : kt.tooltipSpace) || aN
          }
        }
      }),
      CN = new WeakMap,
      VN = Gr.fromClass(class {
        constructor(tt) {
          this.view = tt, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let rt = tt.state.facet(sN);
          this.position = rt.position, this.parent = rt.parent, this.classes = tt.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new pN(tt, AN, ((tt, rt) => this.createTooltip(tt, rt)), (tt => {
            this.resizeObserver && this.resizeObserver.unobserve(tt.dom), tt.dom.remove()
          })), this.above = this.manager.tooltips.map((tt => !!tt.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((tt => {
            Date.now() > this.lastTransaction - 50 && tt.length > 0 && tt[tt.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), tt.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let tt of this.manager.tooltipViews) this.intersectionObserver.observe(tt.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(tt) {
          tt.transactions.length && (this.lastTransaction = Date.now());
          let rt = this.manager.update(tt, this.above);
          rt && this.observeIntersection();
          let Bt = rt || tt.geometryChanged,
            kt = tt.state.facet(sN);
          if (kt.position != this.position && !this.madeAbsolute) {
            this.position = kt.position;
            for (let tt of this.manager.tooltipViews) tt.dom.style.position = this.position;
            Bt = !0
          }
          if (kt.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = kt.parent, this.createContainer();
            for (let tt of this.manager.tooltipViews) this.container.appendChild(tt.dom);
            Bt = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Bt && this.maybeMeasure()
        }
        createTooltip(tt, rt) {
          let Bt = tt.create(this.view),
            kt = rt ? rt.dom : null;
          if (Bt.dom.classList.add("cm-tooltip"), tt.arrow && !Bt.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let tt = document.createElement("div");
            tt.className = "cm-tooltip-arrow", Bt.dom.appendChild(tt)
          }
          return Bt.dom.style.position = this.position, Bt.dom.style.top = FN, Bt.dom.style.left = "0px", this.container.insertBefore(Bt.dom, kt), Bt.mount && Bt.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Bt.dom), Bt
        }
        destroy() {
          var tt, rt, Bt;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let kt of this.manager.tooltipViews) kt.dom.remove(), null === (tt = kt.destroy) || void 0 === tt || tt.call(kt);
          this.parent && this.container.remove(), null === (rt = this.resizeObserver) || void 0 === rt || rt.disconnect(), null === (Bt = this.intersectionObserver) || void 0 === Bt || Bt.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let tt = 1,
            rt = 1,
            Bt = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: tt
            } = this.manager.tooltipViews[0];
            if (ht.safari) {
              let rt = tt.getBoundingClientRect();
              Bt = Math.abs(rt.top + 1e4) > 1 || Math.abs(rt.left) > 1
            } else Bt = !!tt.offsetParent && tt.offsetParent != this.container.ownerDocument.body
          }
          if (Bt || "absolute" == this.position)
            if (this.parent) {
              let Bt = this.parent.getBoundingClientRect();
              Bt.width && Bt.height && (tt = Bt.width / this.parent.offsetWidth, rt = Bt.height / this.parent.offsetHeight)
            } else({
              scaleX: tt,
              scaleY: rt
            } = this.view.viewState);
          let kt = this.view.scrollDOM.getBoundingClientRect(),
            St = YB(this.view);
          return {
            visible: {
              left: kt.left + St.left,
              top: kt.top + St.top,
              right: kt.right - St.right,
              bottom: kt.bottom - St.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((tt, rt) => {
              let Bt = this.manager.tooltipViews[rt];
              return Bt.getCoords ? Bt.getCoords(tt.pos) : this.view.coordsAtPos(tt.pos)
            })),
            size: this.manager.tooltipViews.map((tt => {
              let {
                dom: rt
              } = tt;
              return rt.getBoundingClientRect()
            })),
            space: this.view.state.facet(sN).tooltipSpace(this.view),
            scaleX: tt,
            scaleY: rt,
            makeAbsolute: Bt
          }
        }
        writeMeasure(tt) {
          var rt;
          if (tt.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let tt of this.manager.tooltipViews) tt.dom.style.position = "absolute"
          }
          let {
            visible: Bt,
            space: kt,
            scaleX: St,
            scaleY: Nt
          } = tt, gt = [];
          for (let Lt = 0; Lt < this.manager.tooltips.length; Lt++) {
            let Yt = this.manager.tooltips[Lt],
              Dt = this.manager.tooltipViews[Lt],
              {
                dom: dt
              } = Dt,
              xt = tt.pos[Lt],
              nt = tt.size[Lt];
            if (!xt || !1 !== Yt.clip && (xt.bottom <= Math.max(Bt.top, kt.top) || xt.top >= Math.min(Bt.bottom, kt.bottom) || xt.right < Math.max(Bt.left, kt.left) - .1 || xt.left > Math.min(Bt.right, kt.right) + .1)) {
              dt.style.top = FN;
              continue
            }
            let Ut = Yt.arrow ? Dt.dom.querySelector(".cm-tooltip-arrow") : null,
              Mt = Ut ? 7 : 0,
              it = nt.right - nt.left,
              Wt = null !== (rt = CN.get(Dt)) && void 0 !== rt ? rt : nt.bottom - nt.top,
              ft = Dt.offset || JN,
              Kt = this.view.textDirection == dr.LTR,
              Zt = nt.width > kt.right - kt.left ? Kt ? kt.left : kt.right - nt.width : Kt ? Math.max(kt.left, Math.min(xt.left - (Ut ? 14 : 0) + ft.x, kt.right - it)) : Math.min(Math.max(kt.left, xt.left - it + (Ut ? 14 : 0) - ft.x), kt.right - it),
              Xt = this.above[Lt];
            !Yt.strictSide && (Xt ? xt.top - Wt - Mt - ft.y < kt.top : xt.bottom + Wt + Mt + ft.y > kt.bottom) && Xt == kt.bottom - xt.bottom > xt.top - kt.top && (Xt = this.above[Lt] = !Xt);
            let Qt = (Xt ? xt.top - kt.top : kt.bottom - xt.bottom) - Mt;
            if (Qt < Wt && !1 !== Dt.resize) {
              if (Qt < this.view.defaultLineHeight) {
                dt.style.top = FN;
                continue
              }
              CN.set(Dt, Wt), dt.style.height = (Wt = Qt) / Nt + "px"
            } else dt.style.height && (dt.style.height = "");
            let wt = Xt ? xt.top - Wt - Mt - ft.y : xt.bottom + Mt + ft.y,
              ht = Zt + it;
            if (!0 !== Dt.overlap)
              for (let tt of gt) tt.left < ht && tt.right > Zt && tt.top < wt + Wt && tt.bottom > wt && (wt = Xt ? tt.top - Wt - 2 - Mt : tt.bottom + Mt + 2);
            if ("absolute" == this.position ? (dt.style.top = (wt - tt.parent.top) / Nt + "px", TN(dt, (Zt - tt.parent.left) / St)) : (dt.style.top = wt / Nt + "px", TN(dt, Zt / St)), Ut) {
              let tt = xt.left + (Kt ? ft.x : -ft.x) - (Zt + 14 - 7);
              Ut.style.left = tt / St + "px"
            }!0 !== Dt.overlap && gt.push({
              left: Zt,
              top: wt,
              right: ht,
              bottom: wt + Wt
            }), dt.classList.toggle("cm-tooltip-above", Xt), dt.classList.toggle("cm-tooltip-below", !Xt), Dt.positioned && Dt.positioned(tt.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let tt of this.manager.tooltipViews) tt.dom.style.top = FN
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function TN(tt, rt) {
      let Bt = parseInt(tt.style.left, 10);
      (isNaN(Bt) || Math.abs(rt - Bt) > 1) && (tt.style.left = rt + "px")
    }
    const uN = cS.baseTheme({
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
      JN = {
        x: 0,
        y: 0
      },
      AN = kt.r.define({
        enables: [VN, uN]
      }),
      qN = kt.r.define({
        combine: tt => tt.reduce(((tt, rt) => tt.concat(rt)), [])
      });
    class zN {
      static create(tt) {
        return new zN(tt)
      }
      constructor(tt) {
        this.view = tt, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new pN(tt, qN, ((tt, rt) => this.createHostedView(tt, rt)), (tt => tt.dom.remove()))
      }
      createHostedView(tt, rt) {
        let Bt = tt.create(this.view);
        return Bt.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Bt.dom, rt ? rt.dom.nextSibling : this.dom.firstChild), this.mounted && Bt.mount && Bt.mount(this.view), Bt
      }
      mount(tt) {
        for (let rt of this.manager.tooltipViews) rt.mount && rt.mount(tt);
        this.mounted = !0
      }
      positioned(tt) {
        for (let rt of this.manager.tooltipViews) rt.positioned && rt.positioned(tt)
      }
      update(tt) {
        this.manager.update(tt)
      }
      destroy() {
        var tt;
        for (let rt of this.manager.tooltipViews) null === (tt = rt.destroy) || void 0 === tt || tt.call(rt)
      }
      passProp(tt) {
        let rt;
        for (let Bt of this.manager.tooltipViews) {
          let kt = Bt[tt];
          if (void 0 !== kt)
            if (void 0 === rt) rt = kt;
            else if (rt !== kt) return
        }
        return rt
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
    const lN = AN.compute([qN], (tt => {
      let rt = tt.facet(qN);
      return 0 === rt.length ? null : {
        pos: Math.min(...rt.map((tt => tt.pos))),
        end: Math.max(...rt.map((tt => {
          var rt;
          return null !== (rt = tt.end) && void 0 !== rt ? rt : tt.pos
        }))),
        create: zN.create,
        above: rt[0].above,
        arrow: rt.some((tt => tt.arrow))
      }
    }));
    class oN {
      constructor(tt, rt, Bt, kt, St) {
        this.view = tt, this.source = rt, this.field = Bt, this.setHover = kt, this.hoverTime = St, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: tt.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), tt.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), tt.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let tt = Date.now() - this.lastMove.time;
        tt < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - tt) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: tt,
          lastMove: rt
        } = this, Bt = tt.docView.tile.nearest(rt.target);
        if (!Bt) return;
        let kt, St = 1;
        if (Bt.isWidget()) kt = Bt.posAtStart;
        else {
          if (kt = tt.posAtCoords(rt), null == kt) return;
          let Bt = tt.coordsAtPos(kt);
          if (!Bt || rt.y < Bt.top || rt.y > Bt.bottom || rt.x < Bt.left - tt.defaultCharacterWidth || rt.x > Bt.right + tt.defaultCharacterWidth) return;
          let Nt = tt.bidiSpans(tt.state.doc.lineAt(kt)).find((tt => tt.from <= kt && tt.to >= kt)),
            gt = Nt && Nt.dir == dr.RTL ? -1 : 1;
          St = rt.x < Bt.left ? -gt : gt
        }
        let Nt = this.source(tt, kt, St);
        if (null === Nt || void 0 === Nt ? void 0 : Nt.then) {
          let rt = this.pending = {
            pos: kt
          };
          Nt.then((Bt => {
            this.pending == rt && (this.pending = null, !Bt || Array.isArray(Bt) && !Bt.length || tt.dispatch({
              effects: this.setHover.of(Array.isArray(Bt) ? Bt : [Bt])
            }))
          }), (rt => er(tt.state, rt, "hover tooltip")))
        } else !Nt || Array.isArray(Nt) && !Nt.length || tt.dispatch({
          effects: this.setHover.of(Array.isArray(Nt) ? Nt : [Nt])
        })
      }
      get tooltip() {
        let tt = this.view.plugin(VN),
          rt = tt ? tt.manager.tooltips.findIndex((tt => tt.create == zN.create)) : -1;
        return rt > -1 ? tt.manager.tooltipViews[rt] : null
      }
      mousemove(tt) {
        var rt, Bt;
        this.lastMove = {
          x: tt.clientX,
          y: tt.clientY,
          target: tt.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: kt,
          tooltip: St
        } = this;
        if (kt.length && St && ! function(tt, rt) {
            let Bt, {
              left: kt,
              right: St,
              top: Nt,
              bottom: gt
            } = tt.getBoundingClientRect();
            if (Bt = tt.querySelector(".cm-tooltip-arrow")) {
              let tt = Bt.getBoundingClientRect();
              Nt = Math.min(tt.top, Nt), gt = Math.max(tt.bottom, gt)
            }
            return rt.clientX >= kt - eN && rt.clientX <= St + eN && rt.clientY >= Nt - eN && rt.clientY <= gt + eN
          }(St.dom, tt) || this.pending) {
          let {
            pos: St
          } = kt[0] || this.pending, Nt = null !== (Bt = null === (rt = kt[0]) || void 0 === rt ? void 0 : rt.end) && void 0 !== Bt ? Bt : St;
          (St == Nt ? this.view.posAtCoords(this.lastMove) == St : function(tt, rt, Bt, kt, St) {
            let Nt = tt.scrollDOM.getBoundingClientRect(),
              gt = tt.documentTop + tt.documentPadding.top + tt.contentHeight;
            if (Nt.left > kt || Nt.right < kt || Nt.top > St || Math.min(Nt.bottom, gt) < St) return !1;
            let Lt = tt.posAtCoords({
              x: kt,
              y: St
            }, !1);
            return Lt >= rt && Lt <= Bt
          }(this.view, St, Nt, tt.clientX, tt.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(tt) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: rt
        } = this;
        if (rt.length) {
          let {
            tooltip: rt
          } = this;
          rt && rt.dom.contains(tt.relatedTarget) ? this.watchTooltipLeave(rt.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(tt) {
        let rt = Bt => {
          tt.removeEventListener("mouseleave", rt), this.active.length && !this.view.dom.contains(Bt.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        tt.addEventListener("mouseleave", rt)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const eN = 4;

    function HN(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Bt = kt.I.define(),
        St = kt.M.define({
          create: () => [],
          update(tt, St) {
            if (tt.length && (rt.hideOnChange && (St.docChanged || St.selection) ? tt = [] : rt.hideOn && (tt = tt.filter((tt => !rt.hideOn(St, tt)))), St.docChanged)) {
              let rt = [];
              for (let Bt of tt) {
                let tt = St.changes.mapPos(Bt.pos, -1, kt.v.TrackDel);
                if (null != tt) {
                  let kt = Object.assign(Object.create(null), Bt);
                  kt.pos = tt, null != kt.end && (kt.end = St.changes.mapPos(kt.end)), rt.push(kt)
                }
              }
              tt = rt
            }
            for (let rt of St.effects) rt.is(Bt) && (tt = rt.value), rt.is(IN) && (tt = []);
            return tt
          },
          provide: tt => qN.from(tt)
        });
      return {
        active: St,
        extension: [St, Gr.define((kt => new oN(kt, tt, St, Bt, rt.hoverTime || 300))), lN]
      }
    }

    function vN(tt, rt) {
      let Bt = tt.plugin(VN);
      if (!Bt) return null;
      let kt = Bt.manager.tooltips.indexOf(rt);
      return kt < 0 ? null : Bt.manager.tooltipViews[kt]
    }
    const IN = kt.I.define();
    const GN = kt.r.define({
      combine(tt) {
        let rt, Bt;
        for (let kt of tt) rt = rt || kt.topContainer, Bt = Bt || kt.bottomContainer;
        return {
          topContainer: rt,
          bottomContainer: Bt
        }
      }
    });

    function RN(tt, rt) {
      let Bt = tt.plugin(EN),
        kt = Bt ? Bt.specs.indexOf(rt) : -1;
      return kt > -1 ? Bt.panels[kt] : null
    }
    const EN = Gr.fromClass(class {
      constructor(tt) {
        this.input = tt.state.facet(Bg), this.specs = this.input.filter((tt => tt)), this.panels = this.specs.map((rt => rt(tt)));
        let rt = tt.state.facet(GN);
        this.top = new tg(tt, !0, rt.topContainer), this.bottom = new tg(tt, !1, rt.bottomContainer), this.top.sync(this.panels.filter((tt => tt.top))), this.bottom.sync(this.panels.filter((tt => !tt.top)));
        for (let Bt of this.panels) Bt.dom.classList.add("cm-panel"), Bt.mount && Bt.mount()
      }
      update(tt) {
        let rt = tt.state.facet(GN);
        this.top.container != rt.topContainer && (this.top.sync([]), this.top = new tg(tt.view, !0, rt.topContainer)), this.bottom.container != rt.bottomContainer && (this.bottom.sync([]), this.bottom = new tg(tt.view, !1, rt.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Bt = tt.state.facet(Bg);
        if (Bt != this.input) {
          let rt = Bt.filter((tt => tt)),
            kt = [],
            St = [],
            Nt = [],
            gt = [];
          for (let Bt of rt) {
            let rt, Lt = this.specs.indexOf(Bt);
            Lt < 0 ? (rt = Bt(tt.view), gt.push(rt)) : (rt = this.panels[Lt], rt.update && rt.update(tt)), kt.push(rt), (rt.top ? St : Nt).push(rt)
          }
          this.specs = rt, this.panels = kt, this.top.sync(St), this.bottom.sync(Nt);
          for (let tt of gt) tt.dom.classList.add("cm-panel"), tt.mount && tt.mount()
        } else
          for (let kt of this.panels) kt.update && kt.update(tt)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: tt => cS.scrollMargins.of((rt => {
        let Bt = rt.plugin(tt);
        return Bt && {
          top: Bt.top.scrollMargin(),
          bottom: Bt.bottom.scrollMargin()
        }
      }))
    });
    class tg {
      constructor(tt, rt, Bt) {
        this.view = tt, this.top = rt, this.container = Bt, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(tt) {
        for (let rt of this.panels) rt.destroy && tt.indexOf(rt) < 0 && rt.destroy();
        this.panels = tt, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let tt = this.container || this.view.dom;
          tt.insertBefore(this.dom, this.top ? tt.firstChild : null)
        }
        let tt = this.dom.firstChild;
        for (let rt of this.panels)
          if (rt.dom.parentNode == this.dom) {
            for (; tt != rt.dom;) tt = rg(tt);
            tt = tt.nextSibling
          } else this.dom.insertBefore(rt.dom, tt);
        for (; tt;) tt = rg(tt)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let tt of this.classes.split(" ")) tt && this.container.classList.remove(tt);
          for (let tt of (this.classes = this.view.themeClasses).split(" ")) tt && this.container.classList.add(tt)
        }
      }
    }

    function rg(tt) {
      let rt = tt.nextSibling;
      return tt.remove(), rt
    }
    const Bg = kt.r.define({
      enables: EN
    });

    function kg(tt, rt) {
      let Bt, St = new Promise((tt => Bt = tt)),
        Nt = tt => function(tt, rt, Bt) {
          let kt = rt.content ? rt.content(tt, (() => gt(null))) : null;
          if (!kt) {
            if (kt = (0, xt.d)("form"), rt.input) {
              let tt = (0, xt.d)("input", rt.input);
              /^(text|password|number|email|tel|url)$/.test(tt.type) && tt.classList.add("cm-textfield"), tt.name || (tt.name = "input"), kt.appendChild((0, xt.d)("label", (rt.label || "") + ": ", tt))
            } else kt.appendChild(document.createTextNode(rt.label || ""));
            kt.appendChild(document.createTextNode(" ")), kt.appendChild((0, xt.d)("button", {
              class: "cm-button",
              type: "submit"
            }, rt.submitLabel || "OK"))
          }
          let St = "FORM" == kt.nodeName ? [kt] : kt.querySelectorAll("form");
          for (let Lt = 0; Lt < St.length; Lt++) {
            let tt = St[Lt];
            tt.addEventListener("keydown", (rt => {
              27 == rt.keyCode ? (rt.preventDefault(), gt(null)) : 13 == rt.keyCode && (rt.preventDefault(), gt(tt))
            })), tt.addEventListener("submit", (rt => {
              rt.preventDefault(), gt(tt)
            }))
          }
          let Nt = (0, xt.d)("div", kt, (0, xt.d)("button", {
            onclick: () => gt(null),
            "aria-label": tt.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          rt.class && (Nt.className = rt.class);

          function gt(rt) {
            Nt.contains(Nt.ownerDocument.activeElement) && tt.focus(), Bt(rt)
          }
          return Nt.classList.add("cm-dialog"), {
            dom: Nt,
            top: rt.top,
            mount: () => {
              if (rt.focus) {
                let tt;
                tt = "string" == typeof rt.focus ? kt.querySelector(rt.focus) : kt.querySelector("input") || kt.querySelector("button"), tt && "select" in tt ? tt.select() : tt && "focus" in tt && tt.focus()
              }
            }
          }
        }(tt, rt, Bt);
      tt.state.field(Sg, !1) ? tt.dispatch({
        effects: Ng.of(Nt)
      }) : tt.dispatch({
        effects: kt.I.appendConfig.of(Sg.init((() => [Nt])))
      });
      let gt = gg.of(Nt);
      return {
        close: gt,
        result: St.then((rt => ((tt.win.queueMicrotask || (rt => tt.win.setTimeout(rt, 10)))((() => {
          tt.state.field(Sg).indexOf(Nt) > -1 && tt.dispatch({
            effects: gt
          })
        })), rt)))
      }
    }
    const Sg = kt.M.define({
        create: () => [],
        update(tt, rt) {
          for (let Bt of rt.effects) Bt.is(Ng) ? tt = [Bt.value].concat(tt) : Bt.is(gg) && (tt = tt.filter((tt => tt != Bt.value)));
          return tt
        },
        provide: tt => Bg.computeN([tt], (rt => rt.field(tt)))
      }),
      Ng = kt.I.define(),
      gg = kt.I.define();
    class Lg extends kt.H {
      compare(tt) {
        return this == tt || this.constructor == tt.constructor && this.eq(tt)
      }
      eq(tt) {
        return !1
      }
      destroy(tt) {}
    }
    Lg.prototype.elementClass = "", Lg.prototype.toDOM = void 0, Lg.prototype.mapMode = kt.v.TrackBefore, Lg.prototype.startSide = Lg.prototype.endSide = -1, Lg.prototype.point = !0;
    const Yg = kt.r.define(),
      Dg = kt.r.define(),
      dg = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => kt.F.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      xg = kt.r.define();

    function ng(tt) {
      return [Mg(), xg.of({
        ...dg,
        ...tt
      })]
    }
    const Ug = kt.r.define({
      combine: tt => tt.some((tt => tt))
    });

    function Mg(tt) {
      let rt = [ig];
      return tt && !1 === tt.fixed && rt.push(Ug.of(!0)), rt
    }
    const ig = Gr.fromClass(class {
      constructor(tt) {
        this.view = tt, this.domAfter = null, this.prevViewport = tt.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = tt.state.facet(xg).map((rt => new Zg(tt, rt))), this.fixed = !tt.state.facet(Ug);
        for (let rt of this.gutters) "after" == rt.config.side ? this.getDOMAfter().appendChild(rt.dom) : this.dom.appendChild(rt.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), tt.scrollDOM.insertBefore(this.dom, tt.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(tt) {
        if (this.updateGutters(tt)) {
          let rt = this.prevViewport,
            Bt = tt.view.viewport,
            kt = Math.min(rt.to, Bt.to) - Math.max(rt.from, Bt.from);
          this.syncGutters(kt < .8 * (Bt.to - Bt.from))
        }
        if (tt.geometryChanged) {
          let tt = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = tt, this.domAfter && (this.domAfter.style.minHeight = tt)
        }
        this.view.state.facet(Ug) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = tt.view.viewport
      }
      syncGutters(tt) {
        let rt = this.dom.nextSibling;
        tt && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Bt = kt.F.iter(this.view.state.facet(Yg), this.view.viewport.from),
          St = [],
          Nt = this.gutters.map((tt => new Kg(tt, this.view.viewport, -this.view.documentPadding.top)));
        for (let kt of this.view.viewportLineBlocks)
          if (St.length && (St = []), Array.isArray(kt.type)) {
            let tt = !0;
            for (let rt of kt.type)
              if (rt.type == yt.Text && tt) {
                fg(Bt, St, rt.from);
                for (let tt of Nt) tt.line(this.view, rt, St);
                tt = !1
              } else if (rt.widget)
              for (let tt of Nt) tt.widget(this.view, rt)
          } else if (kt.type == yt.Text) {
          fg(Bt, St, kt.from);
          for (let tt of Nt) tt.line(this.view, kt, St)
        } else if (kt.widget)
          for (let tt of Nt) tt.widget(this.view, kt);
        for (let kt of Nt) kt.finish();
        tt && (this.view.scrollDOM.insertBefore(this.dom, rt), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(tt) {
        let rt = tt.startState.facet(xg),
          Bt = tt.state.facet(xg),
          St = tt.docChanged || tt.heightChanged || tt.viewportChanged || !kt.F.eq(tt.startState.facet(Yg), tt.state.facet(Yg), tt.view.viewport.from, tt.view.viewport.to);
        if (rt == Bt)
          for (let kt of this.gutters) kt.update(tt) && (St = !0);
        else {
          St = !0;
          let kt = [];
          for (let St of Bt) {
            let Bt = rt.indexOf(St);
            Bt < 0 ? kt.push(new Zg(this.view, St)) : (this.gutters[Bt].update(tt), kt.push(this.gutters[Bt]))
          }
          for (let tt of this.gutters) tt.dom.remove(), kt.indexOf(tt) < 0 && tt.destroy();
          for (let tt of kt) "after" == tt.config.side ? this.getDOMAfter().appendChild(tt.dom) : this.dom.appendChild(tt.dom);
          this.gutters = kt
        }
        return St
      }
      destroy() {
        for (let tt of this.gutters) tt.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: tt => cS.scrollMargins.of((rt => {
        let Bt = rt.plugin(tt);
        if (!Bt || 0 == Bt.gutters.length || !Bt.fixed) return null;
        let kt = Bt.dom.offsetWidth * rt.scaleX,
          St = Bt.domAfter ? Bt.domAfter.offsetWidth * rt.scaleX : 0;
        return rt.textDirection == dr.LTR ? {
          left: kt,
          right: St
        } : {
          right: kt,
          left: St
        }
      }))
    });

    function Wg(tt) {
      return Array.isArray(tt) ? tt : [tt]
    }

    function fg(tt, rt, Bt) {
      for (; tt.value && tt.from <= Bt;) tt.from == Bt && rt.push(tt.value), tt.next()
    }
    class Kg {
      constructor(tt, rt, Bt) {
        this.gutter = tt, this.height = Bt, this.i = 0, this.cursor = kt.F.iter(tt.markers, rt.from)
      }
      addElement(tt, rt, Bt) {
        let {
          gutter: kt
        } = this, St = (rt.top - this.height) / tt.scaleY, Nt = rt.height / tt.scaleY;
        if (this.i == kt.elements.length) {
          let rt = new Xg(tt, Nt, St, Bt);
          kt.elements.push(rt), kt.dom.appendChild(rt.dom)
        } else kt.elements[this.i].update(tt, Nt, St, Bt);
        this.height = rt.bottom, this.i++
      }
      line(tt, rt, Bt) {
        let kt = [];
        fg(this.cursor, kt, rt.from), Bt.length && (kt = kt.concat(Bt));
        let St = this.gutter.config.lineMarker(tt, rt, kt);
        St && kt.unshift(St);
        let Nt = this.gutter;
        (0 != kt.length || Nt.config.renderEmptyElements) && this.addElement(tt, rt, kt)
      }
      widget(tt, rt) {
        let Bt = this.gutter.config.widgetMarker(tt, rt.widget, rt),
          kt = Bt ? [Bt] : null;
        for (let St of tt.state.facet(Dg)) {
          let Bt = St(tt, rt.widget, rt);
          Bt && (kt || (kt = [])).push(Bt)
        }
        kt && this.addElement(tt, rt, kt)
      }
      finish() {
        let tt = this.gutter;
        for (; tt.elements.length > this.i;) {
          let rt = tt.elements.pop();
          tt.dom.removeChild(rt.dom), rt.destroy()
        }
      }
    }
    class Zg {
      constructor(tt, rt) {
        this.view = tt, this.config = rt, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Bt in rt.domEventHandlers) this.dom.addEventListener(Bt, (kt => {
          let St, Nt = kt.target;
          if (Nt != this.dom && this.dom.contains(Nt)) {
            for (; Nt.parentNode != this.dom;) Nt = Nt.parentNode;
            let tt = Nt.getBoundingClientRect();
            St = (tt.top + tt.bottom) / 2
          } else St = kt.clientY;
          let gt = tt.lineBlockAtHeight(St - tt.documentTop);
          rt.domEventHandlers[Bt](tt, gt, kt) && kt.preventDefault()
        }));
        this.markers = Wg(rt.markers(tt)), rt.initialSpacer && (this.spacer = new Xg(tt, 0, 0, [rt.initialSpacer(tt)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(tt) {
        let rt = this.markers;
        if (this.markers = Wg(this.config.markers(tt.view)), this.spacer && this.config.updateSpacer) {
          let rt = this.config.updateSpacer(this.spacer.markers[0], tt);
          rt != this.spacer.markers[0] && this.spacer.update(tt.view, 0, 0, [rt])
        }
        let Bt = tt.view.viewport;
        return !kt.F.eq(this.markers, rt, Bt.from, Bt.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(tt)
      }
      destroy() {
        for (let tt of this.elements) tt.destroy()
      }
    }
    class Xg {
      constructor(tt, rt, Bt, kt) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(tt, rt, Bt, kt)
      }
      update(tt, rt, Bt, kt) {
        this.height != rt && (this.height = rt, this.dom.style.height = rt + "px"), this.above != Bt && (this.dom.style.marginTop = (this.above = Bt) ? Bt + "px" : ""),
          function(tt, rt) {
            if (tt.length != rt.length) return !1;
            for (let Bt = 0; Bt < tt.length; Bt++)
              if (!tt[Bt].compare(rt[Bt])) return !1;
            return !0
          }(this.markers, kt) || this.setMarkers(tt, kt)
      }
      setMarkers(tt, rt) {
        let Bt = "cm-gutterElement",
          kt = this.dom.firstChild;
        for (let St = 0, Nt = 0;;) {
          let gt = Nt,
            Lt = St < rt.length ? rt[St++] : null,
            Yt = !1;
          if (Lt) {
            let tt = Lt.elementClass;
            tt && (Bt += " " + tt);
            for (let rt = Nt; rt < this.markers.length; rt++)
              if (this.markers[rt].compare(Lt)) {
                gt = rt, Yt = !0;
                break
              }
          } else gt = this.markers.length;
          for (; Nt < gt;) {
            let tt = this.markers[Nt++];
            if (tt.toDOM) {
              tt.destroy(kt);
              let rt = kt.nextSibling;
              kt.remove(), kt = rt
            }
          }
          if (!Lt) break;
          Lt.toDOM && (Yt ? kt = kt.nextSibling : this.dom.insertBefore(Lt.toDOM(tt), kt)), Yt && Nt++
        }
        this.dom.className = Bt, this.markers = rt
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const Qg = kt.r.define(),
      wg = kt.r.define(),
      hg = kt.r.define({
        combine: tt => (0, kt.U)(tt, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(tt, rt) {
            let Bt = Object.assign({}, tt);
            for (let kt in rt) {
              let tt = Bt[kt],
                St = rt[kt];
              Bt[kt] = tt ? (rt, Bt, kt) => tt(rt, Bt, kt) || St(rt, Bt, kt) : St
            }
            return Bt
          }
        })
      });
    class Og extends Lg {
      constructor(tt) {
        super(), this.number = tt
      }
      eq(tt) {
        return this.number == tt.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function jg(tt, rt) {
      return tt.state.facet(hg).formatNumber(rt, tt.state)
    }
    const Pg = xg.compute([hg], (tt => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: tt => tt.state.facet(Qg),
      lineMarker: (tt, rt, Bt) => Bt.some((tt => tt.toDOM)) ? null : new Og(jg(tt, tt.state.doc.lineAt(rt.from).number)),
      widgetMarker: (tt, rt, Bt) => {
        for (let kt of tt.state.facet(wg)) {
          let St = kt(tt, rt, Bt);
          if (St) return St
        }
        return null
      },
      lineMarkerChange: tt => tt.startState.facet(hg) != tt.state.facet(hg),
      initialSpacer: tt => new Og(jg(tt, bg(tt.state.doc.lines))),
      updateSpacer(tt, rt) {
        let Bt = jg(rt.view, bg(rt.view.state.doc.lines));
        return Bt == tt.number ? tt : new Og(Bt)
      },
      domEventHandlers: tt.facet(hg).domEventHandlers,
      side: "before"
    })));

    function cg() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [hg.of(tt), Mg(), Pg]
    }

    function bg(tt) {
      let rt = 9;
      for (; rt < tt;) rt = 10 * rt + 9;
      return rt
    }
    const mg = new class extends Lg {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      yg = Yg.compute(["selection"], (tt => {
        let rt = [],
          Bt = -1;
        for (let kt of tt.selection.Kn) {
          let St = tt.doc.lineAt(kt.head).from;
          St > Bt && (Bt = St, rt.push(mg.range(St)))
        }
        return kt.F.of(rt)
      }));

    function Fg() {
      return yg
    }
  },
  54626: (tt, rt, Bt) => {
    Bt.d(rt, {
      B: () => Mt,
      d: () => kt,
      h: () => Ut,
      l: () => gt,
      o: () => dt,
      r: () => Dt,
      s: () => pt,
      t: () => Ct,
      x: () => st
    });
    const kt = 1024;
    let St = 0;
    class Nt {
      constructor(tt, rt) {
        this.from = tt, this.to = rt
      }
    }
    class gt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = St++, this.perNode = !!tt.perNode, this.deserialize = tt.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = tt.combine || null
      }
      add(tt) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof tt && (tt = Dt.match(tt)), rt => {
          let Bt = tt(rt);
          return void 0 === Bt ? null : [this, Bt]
        }
      }
    }
    gt.closedBy = new gt({
      deserialize: tt => tt.split(" ")
    }), gt.openedBy = new gt({
      deserialize: tt => tt.split(" ")
    }), gt.group = new gt({
      deserialize: tt => tt.split(" ")
    }), gt.isolate = new gt({
      deserialize: tt => {
        if (tt && "rtl" != tt && "ltr" != tt && "auto" != tt) throw new RangeError("Invalid value for isolate: " + tt);
        return tt || "auto"
      }
    }), gt.contextHash = new gt({
      perNode: !0
    }), gt.lookAhead = new gt({
      perNode: !0
    }), gt.mounted = new gt({
      perNode: !0
    });
    class Lt {
      constructor(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = tt, this.overlay = rt, this.parser = Bt, this.bracketed = kt
      }
      static get(tt) {
        return tt && tt.props && tt.props[gt.mounted.id]
      }
    }
    const Yt = Object.create(null);
    class Dt {
      constructor(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = tt, this.props = rt, this.id = Bt, this.flags = kt
      }
      static define(tt) {
        let rt = tt.props && tt.props.length ? Object.create(null) : Yt,
          Bt = (tt.top ? 1 : 0) | (tt.skipped ? 2 : 0) | (tt.error ? 4 : 0) | (null == tt.name ? 8 : 0),
          kt = new Dt(tt.name || "", rt, tt.id, Bt);
        if (tt.props)
          for (let St of tt.props)
            if (Array.isArray(St) || (St = St(kt)), St) {
              if (St[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              rt[St[0].id] = St[1]
            } return kt
      }
      prop(tt) {
        return this.props[tt.id]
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
      is(tt) {
        if ("string" == typeof tt) {
          if (this.name == tt) return !0;
          let rt = this.prop(gt.group);
          return !!rt && rt.indexOf(tt) > -1
        }
        return this.id == tt
      }
      static match(tt) {
        let rt = Object.create(null);
        for (let Bt in tt)
          for (let kt of Bt.split(" ")) rt[kt] = tt[Bt];
        return tt => {
          for (let Bt = tt.prop(gt.group), kt = -1; kt < (Bt ? Bt.length : 0); kt++) {
            let St = rt[kt < 0 ? tt.name : Bt[kt]];
            if (St) return St
          }
        }
      }
    }
    Dt.none = new Dt("", Object.create(null), 0, 8);
    class dt {
      constructor(tt) {
        this.types = tt;
        for (let rt = 0; rt < tt.length; rt++)
          if (tt[rt].id != rt) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let tt = [];
        for (var rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        for (let St of this.types) {
          let rt = null;
          for (let tt of Bt) {
            let Bt = tt(St);
            if (Bt) {
              rt || (rt = Object.assign({}, St.props));
              let tt = Bt[1],
                kt = Bt[0];
              kt.combine && kt.id in rt && (tt = kt.combine(rt[kt.id], tt)), rt[kt.id] = tt
            }
          }
          tt.push(rt ? new Dt(St.name, rt, St.id, St.flags) : St)
        }
        return new dt(tt)
      }
    }
    const xt = new WeakMap,
      nt = new WeakMap;
    var Ut;
    ! function(tt) {
      tt[tt.ExcludeBuffers = 1] = "ExcludeBuffers", tt[tt.IncludeAnonymous = 2] = "IncludeAnonymous", tt[tt.IgnoreMounts = 4] = "IgnoreMounts", tt[tt.IgnoreOverlays = 8] = "IgnoreOverlays", tt[tt.EnterBracketed = 16] = "EnterBracketed"
    }(Ut || (Ut = {}));
    class Mt {
      constructor(tt, rt, Bt, kt, St) {
        if (this.type = tt, this.children = rt, this.positions = Bt, this.length = kt, this.props = null, St && St.length) {
          this.props = Object.create(null);
          for (let [tt, rt] of St) this.props["number" == typeof tt ? tt : tt.id] = rt
        }
      }
      toString() {
        let tt = Lt.get(this);
        if (tt && !tt.overlay) return tt.tree.toString();
        let rt = "";
        for (let Bt of this.children) {
          let tt = Bt.toString();
          tt && (rt && (rt += ","), rt += tt)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (rt.length ? "(" + rt + ")" : "") : rt
      }
      cursor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new ct(this.topNode, tt)
      }
      cursorAt(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bt = xt.get(this) || this.topNode,
          kt = new ct(Bt);
        return kt.moveTo(tt, rt), xt.set(this, kt._tree), kt
      }
      get topNode() {
        return new Xt(this, 0, 0, null)
      }
      resolve(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bt = Kt(xt.get(this) || this.topNode, tt, rt, !1);
        return xt.set(this, Bt), Bt
      }
      resolveInner(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bt = Kt(nt.get(this) || this.topNode, tt, rt, !0);
        return nt.set(this, Bt), Bt
      }
      resolveStack(tt) {
        return function(tt, rt, Bt) {
          let kt = tt.resolveInner(rt, Bt),
            St = null;
          for (let Nt = kt instanceof Xt ? kt : kt.context.parent; Nt; Nt = Nt.parent)
            if (Nt.index < 0) {
              let tt = Nt.parent;
              (St || (St = [kt])).push(tt.resolve(rt, Bt)), Nt = tt
            } else {
              let tt = Lt.get(Nt.tree);
              if (tt && tt.overlay && tt.overlay[0].from <= rt && tt.overlay[tt.overlay.length - 1].to >= rt) {
                let gt = new Xt(tt.tree, tt.overlay[0].from + Nt.from, -1, Nt);
                (St || (St = [kt])).push(Kt(gt, rt, Bt, !1))
              }
            } return St ? jt(St) : kt
        }(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(tt) {
        let {
          enter: rt,
          leave: Bt,
          from: kt = 0,
          to: St = this.length
        } = tt, Nt = tt.mode || 0, gt = (Nt & Ut.IncludeAnonymous) > 0;
        for (let Lt = this.cursor(Nt | Ut.IncludeAnonymous);;) {
          let tt = !1;
          if (Lt.from <= St && Lt.to >= kt && (!gt && Lt.type.isAnonymous || !1 !== rt(Lt))) {
            if (Lt.firstChild()) continue;
            tt = !0
          }
          for (; tt && Bt && (gt || !Lt.type.isAnonymous) && Bt(Lt), !Lt.nextSibling();) {
            if (!Lt.parent()) return;
            tt = !0
          }
        }
      }
      prop(tt) {
        return tt.perNode ? this.props ? this.props[tt.id] : void 0 : this.type.prop(tt)
      }
      get propValues() {
        let tt = [];
        if (this.props)
          for (let rt in this.props) tt.push([+rt, this.props[rt]]);
        return tt
      }
      balance() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Ft(Dt.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((tt, rt, Bt) => new Mt(this.type, tt, rt, Bt, this.propValues)), tt.makeTree || ((tt, rt, Bt) => new Mt(Dt.none, tt, rt, Bt)))
      }
      static build(tt) {
        return function(tt) {
          var rt;
          let {
            buffer: Bt,
            nodeSet: St,
            maxBufferLength: Nt = kt,
            reused: Lt = [],
            minRepeatType: Yt = St.types.length
          } = tt, Dt = Array.isArray(Bt) ? new it(Bt, Bt.length) : Bt, dt = St.types, xt = 0, nt = 0;

          function Ut(tt, rt, Bt, kt, gt, Mt) {
            let {
              id: it,
              start: ht,
              end: Ot,
              size: jt
            } = Dt, Pt = nt, ct = xt;
            if (jt < 0) {
              if (Dt.next(), -1 == jt) {
                let rt = Lt[it];
                return Bt.push(rt), void kt.push(ht - tt)
              }
              if (-3 == jt) return void(xt = it);
              if (-4 == jt) return void(nt = it);
              throw new RangeError(`Unrecognized record size: ${jt}`)
            }
            let bt, mt, yt = dt[it],
              pt = ht - tt;
            if (Ot - ht <= Nt && (mt = Qt(Dt.pos - rt, gt))) {
              let rt = new Uint16Array(mt.size - mt.skip),
                Bt = Dt.pos - mt.size,
                kt = rt.length;
              for (; Dt.pos > Bt;) kt = wt(mt.start, rt, kt);
              bt = new Wt(rt, Ot - mt.start, St), pt = mt.start - tt
            } else {
              let tt = Dt.pos - jt;
              Dt.next();
              let rt = [],
                Bt = [],
                kt = it >= Yt ? it : -1,
                St = 0,
                gt = Ot;
              for (; Dt.pos > tt;) kt >= 0 && Dt.id == kt && Dt.size >= 0 ? (Dt.end <= gt - Nt && (Zt(rt, Bt, ht, St, Dt.end, gt, kt, Pt, ct), St = rt.length, gt = Dt.end), Dt.next()) : Mt > 2500 ? ft(ht, tt, rt, Bt) : Ut(ht, tt, rt, Bt, kt, Mt + 1);
              if (kt >= 0 && St > 0 && St < rt.length && Zt(rt, Bt, ht, St, ht, gt, kt, Pt, ct), rt.reverse(), Bt.reverse(), kt > -1 && St > 0) {
                let tt = Kt(yt, ct);
                bt = Ft(yt, rt, Bt, 0, rt.length, 0, Ot - ht, tt, tt)
              } else bt = Xt(yt, rt, Bt, Ot - ht, Pt - Ot, ct)
            }
            Bt.push(bt), kt.push(pt)
          }

          function ft(tt, rt, Bt, kt) {
            let gt = [],
              Lt = 0,
              Yt = -1;
            for (; Dt.pos > rt;) {
              let {
                id: tt,
                start: rt,
                end: Bt,
                size: kt
              } = Dt;
              if (kt > 4) Dt.next();
              else {
                if (Yt > -1 && rt < Yt) break;
                Yt < 0 && (Yt = Bt - Nt), gt.push(tt, rt, Bt), Lt++, Dt.next()
              }
            }
            if (Lt) {
              let rt = new Uint16Array(4 * Lt),
                Nt = gt[gt.length - 2];
              for (let tt = gt.length - 3, Bt = 0; tt >= 0; tt -= 3) rt[Bt++] = gt[tt], rt[Bt++] = gt[tt + 1] - Nt, rt[Bt++] = gt[tt + 2] - Nt, rt[Bt++] = Bt;
              Bt.push(new Wt(rt, gt[2] - Nt, St)), kt.push(Nt - tt)
            }
          }

          function Kt(tt, rt) {
            return (Bt, kt, St) => {
              let Nt, Lt, Yt = 0,
                Dt = Bt.length - 1;
              if (Dt >= 0 && (Nt = Bt[Dt]) instanceof Mt) {
                if (!Dt && Nt.type == tt && Nt.length == St) return Nt;
                (Lt = Nt.prop(gt.lookAhead)) && (Yt = kt[Dt] + Nt.length + Lt)
              }
              return Xt(tt, Bt, kt, St, Yt, rt)
            }
          }

          function Zt(tt, rt, Bt, kt, Nt, gt, Lt, Yt, Dt) {
            let dt = [],
              xt = [];
            for (; tt.length > kt;) dt.push(tt.pop()), xt.push(rt.pop() + Bt - Nt);
            tt.push(Xt(St.types[Lt], dt, xt, gt - Nt, Yt - gt, Dt)), rt.push(Nt - Bt)
          }

          function Xt(tt, rt, Bt, kt, St, Nt, Lt) {
            if (Nt) {
              let tt = [gt.contextHash, Nt];
              Lt = Lt ? [tt].concat(Lt) : [tt]
            }
            if (St > 25) {
              let tt = [gt.lookAhead, St];
              Lt = Lt ? [tt].concat(Lt) : [tt]
            }
            return new Mt(tt, rt, Bt, kt, Lt)
          }

          function Qt(tt, rt) {
            let Bt = Dt.fork(),
              kt = 0,
              St = 0,
              gt = 0,
              Lt = Bt.end - Nt,
              dt = {
                size: 0,
                start: 0,
                skip: 0
              };
            tt: for (let Nt = Bt.pos - tt; Bt.pos > Nt;) {
              let tt = Bt.size;
              if (Bt.id == rt && tt >= 0) {
                dt.size = kt, dt.start = St, dt.skip = gt, gt += 4, kt += 4, Bt.next();
                continue
              }
              let Dt = Bt.pos - tt;
              if (tt < 0 || Dt < Nt || Bt.start < Lt) break;
              let xt = Bt.id >= Yt ? 4 : 0,
                nt = Bt.start;
              for (Bt.next(); Bt.pos > Dt;) {
                if (Bt.size < 0) {
                  if (-3 != Bt.size && -4 != Bt.size) break tt;
                  xt += 4
                } else Bt.id >= Yt && (xt += 4);
                Bt.next()
              }
              St = nt, kt += tt, gt += xt
            }
            return (rt < 0 || kt == tt) && (dt.size = kt, dt.start = St, dt.skip = gt), dt.size > 4 ? dt : void 0
          }

          function wt(tt, rt, Bt) {
            let {
              id: kt,
              start: St,
              end: Nt,
              size: gt
            } = Dt;
            if (Dt.next(), gt >= 0 && kt < Yt) {
              let Lt = Bt;
              if (gt > 4) {
                let kt = Dt.pos - (gt - 4);
                for (; Dt.pos > kt;) Bt = wt(tt, rt, Bt)
              }
              rt[--Bt] = Lt, rt[--Bt] = Nt - tt, rt[--Bt] = St - tt, rt[--Bt] = kt
            } else - 3 == gt ? xt = kt : -4 == gt && (nt = kt);
            return Bt
          }
          let ht = [],
            Ot = [];
          for (; Dt.pos > 0;) Ut(tt.start || 0, tt.bufferStart || 0, ht, Ot, -1, 0);
          let jt = null !== (rt = tt.length) && void 0 !== rt ? rt : ht.length ? Ot[0] + ht[0].length : 0;
          return new Mt(dt[tt.topID], ht.reverse(), Ot.reverse(), jt)
        }(tt)
      }
    }
    Mt.empty = new Mt(Dt.none, [], [], 0);
    class it {
      constructor(tt, rt) {
        this.buffer = tt, this.index = rt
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
        return new it(this.buffer, this.index)
      }
    }
    class Wt {
      constructor(tt, rt, Bt) {
        this.buffer = tt, this.length = rt, this.set = Bt
      }
      get type() {
        return Dt.none
      }
      toString() {
        let tt = [];
        for (let rt = 0; rt < this.buffer.length;) tt.push(this.childString(rt)), rt = this.buffer[rt + 3];
        return tt.join(",")
      }
      childString(tt) {
        let rt = this.buffer[tt],
          Bt = this.buffer[tt + 3],
          kt = this.set.types[rt],
          St = kt.name;
        if (/\W/.test(St) && !kt.isError && (St = JSON.stringify(St)), Bt == (tt += 4)) return St;
        let Nt = [];
        for (; tt < Bt;) Nt.push(this.childString(tt)), tt = this.buffer[tt + 3];
        return St + "(" + Nt.join(",") + ")"
      }
      findChild(tt, rt, Bt, kt, St) {
        let {
          buffer: Nt
        } = this, gt = -1;
        for (let Lt = tt; Lt != rt && !(ft(St, kt, Nt[Lt + 1], Nt[Lt + 2]) && (gt = Lt, Bt > 0)); Lt = Nt[Lt + 3]);
        return gt
      }
      slice(tt, rt, Bt) {
        let kt = this.buffer,
          St = new Uint16Array(rt - tt),
          Nt = 0;
        for (let gt = tt, Lt = 0; gt < rt;) {
          St[Lt++] = kt[gt++], St[Lt++] = kt[gt++] - Bt;
          let rt = St[Lt++] = kt[gt++] - Bt;
          St[Lt++] = kt[gt++] - tt, Nt = Math.max(Nt, rt)
        }
        return new Wt(St, Nt, this.set)
      }
    }

    function ft(tt, rt, Bt, kt) {
      switch (tt) {
        case -2:
          return Bt < rt;
        case -1:
          return kt >= rt && Bt < rt;
        case 0:
          return Bt < rt && kt > rt;
        case 1:
          return Bt <= rt && kt > rt;
        case 2:
          return kt > rt;
        case 4:
          return !0
      }
    }

    function Kt(tt, rt, Bt, kt) {
      for (var St; tt.from == tt.to || (Bt < 1 ? tt.from >= rt : tt.from > rt) || (Bt > -1 ? tt.to <= rt : tt.to < rt);) {
        let rt = !kt && tt instanceof Xt && tt.index < 0 ? null : tt.parent;
        if (!rt) return tt;
        tt = rt
      }
      let Nt = kt ? 0 : Ut.IgnoreOverlays;
      if (kt)
        for (let gt = tt, Lt = gt.parent; Lt; gt = Lt, Lt = gt.parent) gt instanceof Xt && gt.index < 0 && (null === (St = Lt.enter(rt, Bt, Nt)) || void 0 === St ? void 0 : St.from) != gt.from && (tt = Lt);
      for (;;) {
        let kt = tt.enter(rt, Bt, Nt);
        if (!kt) return tt;
        tt = kt
      }
    }
    class Zt {
      cursor() {
        return new ct(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(tt) {
        let rt = Qt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return rt.length ? rt[0] : null
      }
      getChildren(tt) {
        return Qt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(tt) {
        return Kt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(tt) {
        return Kt(this, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(tt) {
        return wt(this.parent, tt)
      }
      enterUnfinishedNodesBefore(tt) {
        let rt = this.childBefore(tt),
          Bt = this;
        for (; rt;) {
          let tt = rt.lastChild;
          if (!tt || tt.to != rt.to) break;
          tt.type.isError && tt.from == tt.to ? (Bt = rt, rt = tt.prevSibling) : rt = tt
        }
        return Bt
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class Xt extends Zt {
      constructor(tt, rt, Bt, kt) {
        super(), this._tree = tt, this.from = rt, this.index = Bt, this._parent = kt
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
      nextChild(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let Nt = this;;) {
          for (let {
              children: gt,
              positions: Yt
            } = Nt._tree, Dt = rt > 0 ? gt.length : -1; tt != Dt; tt += rt) {
            let Dt, dt = gt[tt],
              xt = Yt[tt] + Nt.from;
            if (St & Ut.EnterBracketed && dt instanceof Mt && (Dt = Lt.get(dt)) && !Dt.overlay && Dt.bracketed && Bt >= xt && Bt <= xt + dt.length || ft(kt, Bt, xt, xt + dt.length))
              if (dt instanceof Wt) {
                if (St & Ut.ExcludeBuffers) continue;
                let gt = dt.findChild(0, dt.buffer.length, rt, Bt - xt, kt);
                if (gt > -1) return new Ot(new ht(Nt, dt, tt, xt), null, gt)
              } else if (St & Ut.IncludeAnonymous || !dt.type.isAnonymous || bt(dt)) {
              let gt;
              if (!(St & Ut.IgnoreMounts) && (gt = Lt.get(dt)) && !gt.overlay) return new Xt(gt.tree, xt, tt, Nt);
              let Yt = new Xt(dt, xt, tt, Nt);
              return St & Ut.IncludeAnonymous || !Yt.type.isAnonymous ? Yt : Yt.nextChild(rt < 0 ? dt.children.length - 1 : 0, rt, Bt, kt, St)
            }
          }
          if (St & Ut.IncludeAnonymous || !Nt.type.isAnonymous) return null;
          if (tt = Nt.index >= 0 ? Nt.index + rt : rt < 0 ? -1 : Nt._parent._tree.children.length, Nt = Nt._parent, !Nt) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(tt) {
        return this.nextChild(0, 1, tt, 2)
      }
      childBefore(tt) {
        return this.nextChild(this._tree.children.length - 1, -1, tt, -2)
      }
      prop(tt) {
        return this._tree.prop(tt)
      }
      enter(tt, rt) {
        let Bt, kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(kt & Ut.IgnoreOverlays) && (Bt = Lt.get(this._tree)) && Bt.overlay) {
          let St = tt - this.from,
            Nt = kt & Ut.EnterBracketed && Bt.bracketed;
          for (let {
              from: tt,
              to: kt
            }
            of Bt.overlay)
            if ((rt > 0 || Nt ? tt <= St : tt < St) && (rt < 0 || Nt ? kt >= St : kt > St)) return new Xt(Bt.tree, Bt.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, tt, rt, kt)
      }
      nextSignificantParent() {
        let tt = this;
        for (; tt.type.isAnonymous && tt._parent;) tt = tt._parent;
        return tt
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

    function Qt(tt, rt, Bt, kt) {
      let St = tt.cursor(),
        Nt = [];
      if (!St.firstChild()) return Nt;
      if (null != Bt)
        for (let gt = !1; !gt;)
          if (gt = St.type.is(Bt), !St.nextSibling()) return Nt;
      for (;;) {
        if (null != kt && St.type.is(kt)) return Nt;
        if (St.type.is(rt) && Nt.push(St.node), !St.nextSibling()) return null == kt ? Nt : []
      }
    }

    function wt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rt.length - 1;
      for (let kt = tt; Bt >= 0; kt = kt.parent) {
        if (!kt) return !1;
        if (!kt.type.isAnonymous) {
          if (rt[Bt] && rt[Bt] != kt.name) return !1;
          Bt--
        }
      }
      return !0
    }
    class ht {
      constructor(tt, rt, Bt, kt) {
        this.parent = tt, this.buffer = rt, this.index = Bt, this.start = kt
      }
    }
    class Ot extends Zt {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(tt, rt, Bt) {
        super(), this.context = tt, this._parent = rt, this.index = Bt, this.type = tt.buffer.set.types[tt.buffer.buffer[Bt]]
      }
      child(tt, rt, Bt) {
        let {
          buffer: kt
        } = this.context, St = kt.findChild(this.index + 4, kt.buffer[this.index + 3], tt, rt - this.context.start, Bt);
        return St < 0 ? null : new Ot(this.context, this, St)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(tt) {
        return this.child(1, tt, 2)
      }
      childBefore(tt) {
        return this.child(-1, tt, -2)
      }
      prop(tt) {
        return this.type.prop(tt)
      }
      enter(tt, rt) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Ut.ExcludeBuffers) return null;
        let {
          buffer: Bt
        } = this.context, kt = Bt.findChild(this.index + 4, Bt.buffer[this.index + 3], rt > 0 ? 1 : -1, tt - this.context.start, rt);
        return kt < 0 ? null : new Ot(this.context, this, kt)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(tt) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + tt, tt, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: tt
        } = this.context, rt = tt.buffer[this.index + 3];
        return rt < (this._parent ? tt.buffer[this._parent.index + 3] : tt.buffer.length) ? new Ot(this.context, this._parent, rt) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: tt
        } = this.context, rt = this._parent ? this._parent.index + 4 : 0;
        return this.index == rt ? this.externalSibling(-1) : new Ot(this.context, this._parent, tt.findChild(rt, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let tt = [],
          rt = [],
          {
            buffer: Bt
          } = this.context,
          kt = this.index + 4,
          St = Bt.buffer[this.index + 3];
        if (St > kt) {
          let Nt = Bt.buffer[this.index + 1];
          tt.push(Bt.slice(kt, St, Nt)), rt.push(0)
        }
        return new Mt(this.type, tt, rt, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function jt(tt) {
      if (!tt.length) return null;
      let rt = 0,
        Bt = tt[0];
      for (let Nt = 1; Nt < tt.length; Nt++) {
        let kt = tt[Nt];
        (kt.from > Bt.from || kt.to < Bt.to) && (Bt = kt, rt = Nt)
      }
      let kt = Bt instanceof Xt && Bt.index < 0 ? null : Bt.parent,
        St = tt.slice();
      return kt ? St[rt] = kt : St.splice(rt, 1), new Pt(St, Bt)
    }
    class Pt {
      constructor(tt, rt) {
        this.heads = tt, this.node = rt
      }
      get next() {
        return jt(this.heads)
      }
    }
    class ct {
      get name() {
        return this.type.name
      }
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = rt & ~Ut.EnterBracketed, tt instanceof Xt) this.yieldNode(tt);
        else {
          this._tree = tt.context.parent, this.buffer = tt.context;
          for (let rt = tt._parent; rt; rt = rt._parent) this.stack.unshift(rt.index);
          this.bufferNode = tt, this.yieldBuf(tt.index)
        }
      }
      yieldNode(tt) {
        return !!tt && (this._tree = tt, this.type = tt.type, this.from = tt.from, this.to = tt.to, !0)
      }
      yieldBuf(tt, rt) {
        this.index = tt;
        let {
          start: Bt,
          buffer: kt
        } = this.buffer;
        return this.type = rt || kt.set.types[kt.buffer[tt]], this.from = Bt + kt.buffer[tt + 1], this.to = Bt + kt.buffer[tt + 2], !0
      }
      yield(tt) {
        return !!tt && (tt instanceof Xt ? (this.buffer = null, this.yieldNode(tt)) : (this.buffer = tt.context, this.yieldBuf(tt.index, tt.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(tt, rt, Bt) {
        if (!this.buffer) return this.yield(this._tree.nextChild(tt < 0 ? this._tree._tree.children.length - 1 : 0, tt, rt, Bt, this.mode));
        let {
          buffer: kt
        } = this.buffer, St = kt.findChild(this.index + 4, kt.buffer[this.index + 3], tt, rt - this.buffer.start, Bt);
        return !(St < 0) && (this.stack.push(this.index), this.yieldBuf(St))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(tt) {
        return this.enterChild(1, tt, 2)
      }
      childBefore(tt) {
        return this.enterChild(-1, tt, -2)
      }
      enter(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Bt & Ut.ExcludeBuffers) && this.enterChild(1, tt, rt) : this.yield(this._tree.enter(tt, rt, Bt))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Ut.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let tt = this.mode & Ut.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(tt)
      }
      sibling(tt) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + tt, tt, 0, 4, this.mode));
        let {
          buffer: rt
        } = this.buffer, Bt = this.stack.length - 1;
        if (tt < 0) {
          let tt = Bt < 0 ? 0 : this.stack[Bt] + 4;
          if (this.index != tt) return this.yieldBuf(rt.findChild(tt, this.index, -1, 0, 4))
        } else {
          let tt = rt.buffer[this.index + 3];
          if (tt < (Bt < 0 ? rt.buffer.length : rt.buffer[this.stack[Bt] + 3])) return this.yieldBuf(tt)
        }
        return Bt < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + tt, tt, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(tt) {
        let rt, Bt, {
          buffer: kt
        } = this;
        if (kt) {
          if (tt > 0) {
            if (this.index < kt.buffer.buffer.length) return !1
          } else
            for (let tt = 0; tt < this.index; tt++)
              if (kt.buffer.buffer[tt + 3] < this.index) return !1;
          ({
            index: rt,
            parent: Bt
          } = kt)
        } else({
          index: rt,
          _parent: Bt
        } = this._tree);
        for (; Bt;
          ({
            index: rt,
            _parent: Bt
          } = Bt))
          if (rt > -1)
            for (let kt = rt + tt, St = tt < 0 ? -1 : Bt._tree.children.length; kt != St; kt += tt) {
              let tt = Bt._tree.children[kt];
              if (this.mode & Ut.IncludeAnonymous || tt instanceof Wt || !tt.type.isAnonymous || bt(tt)) return !1
            }
        return !0
      }
      move(tt, rt) {
        if (rt && this.enterChild(tt, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(tt)) return !0;
          if (this.atLastNode(tt) || !this.parent()) return !1
        }
      }
      next() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, tt)
      }
      prev() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, tt)
      }
      moveTo(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (rt < 1 ? this.from >= tt : this.from > tt) || (rt > -1 ? this.to <= tt : this.to < tt)) && this.parent(););
        for (; this.enterChild(1, tt, rt););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let tt = this.bufferNode,
          rt = null,
          Bt = 0;
        if (tt && tt.context == this.buffer) tt: for (let kt = this.index, St = this.stack.length; St >= 0;) {
          for (let Nt = tt; Nt; Nt = Nt._parent)
            if (Nt.index == kt) {
              if (kt == this.index) return Nt;
              rt = Nt, Bt = St + 1;
              break tt
            } kt = this.stack[--St]
        }
        for (let kt = Bt; kt < this.stack.length; kt++) rt = new Ot(this.buffer, rt, this.stack[kt]);
        return this.bufferNode = new Ot(this.buffer, rt, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(tt, rt) {
        for (let Bt = 0;;) {
          let kt = !1;
          if (this.type.isAnonymous || !1 !== tt(this)) {
            if (this.firstChild()) {
              Bt++;
              continue
            }
            this.type.isAnonymous || (kt = !0)
          }
          for (;;) {
            if (kt && rt && rt(this), kt = this.type.isAnonymous, !Bt) return;
            if (this.nextSibling()) break;
            this.parent(), Bt--, kt = !0
          }
        }
      }
      matchContext(tt) {
        if (!this.buffer) return wt(this.node.parent, tt);
        let {
          buffer: rt
        } = this.buffer, {
          types: Bt
        } = rt.set;
        for (let kt = tt.length - 1, St = this.stack.length - 1; kt >= 0; St--) {
          if (St < 0) return wt(this._tree, tt, kt);
          let Nt = Bt[rt.buffer[this.stack[St]]];
          if (!Nt.isAnonymous) {
            if (tt[kt] && tt[kt] != Nt.name) return !1;
            kt--
          }
        }
        return !0
      }
    }

    function bt(tt) {
      return tt.children.some((tt => tt instanceof Wt || !tt.type.isAnonymous || bt(tt)))
    }
    const mt = new WeakMap;

    function yt(tt, rt) {
      if (!tt.isAnonymous || rt instanceof Wt || rt.type != tt) return 1;
      let Bt = mt.get(rt);
      if (null == Bt) {
        Bt = 1;
        for (let kt of rt.children) {
          if (kt.type != tt || !(kt instanceof Mt)) {
            Bt = 1;
            break
          }
          Bt += yt(tt, kt)
        }
        mt.set(rt, Bt)
      }
      return Bt
    }

    function Ft(tt, rt, Bt, kt, St, Nt, gt, Lt, Yt) {
      let Dt = 0;
      for (let Ut = kt; Ut < St; Ut++) Dt += yt(tt, rt[Ut]);
      let dt = Math.ceil(1.5 * Dt / 8),
        xt = [],
        nt = [];
      return function rt(Bt, kt, St, gt, Lt) {
        for (let Dt = St; Dt < gt;) {
          let St = Dt,
            Ut = kt[Dt],
            Mt = yt(tt, Bt[Dt]);
          for (Dt++; Dt < gt; Dt++) {
            let rt = yt(tt, Bt[Dt]);
            if (Mt + rt >= dt) break;
            Mt += rt
          }
          if (Dt == St + 1) {
            if (Mt > dt) {
              let tt = Bt[St];
              rt(tt.children, tt.positions, 0, tt.children.length, kt[St] + Lt);
              continue
            }
            xt.push(Bt[St])
          } else {
            let rt = kt[Dt - 1] + Bt[Dt - 1].length - Ut;
            xt.push(Ft(tt, Bt, kt, St, Dt, Ut, rt, null, Yt))
          }
          nt.push(Ut + Lt - Nt)
        }
      }(rt, Bt, kt, St, 0), (Lt || Yt)(xt, nt, gt)
    }
    class pt {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(tt, rt, Bt) {
        let kt = this.map.get(tt);
        kt || this.map.set(tt, kt = new Map), kt.set(rt, Bt)
      }
      getBuffer(tt, rt) {
        let Bt = this.map.get(tt);
        return Bt && Bt.get(rt)
      }
      set(tt, rt) {
        tt instanceof Ot ? this.setBuffer(tt.context.buffer, tt.index, rt) : tt instanceof Xt && this.map.set(tt.tree, rt)
      }
      get(tt) {
        return tt instanceof Ot ? this.getBuffer(tt.context.buffer, tt.index) : tt instanceof Xt ? this.map.get(tt.tree) : void 0
      }
      cursorSet(tt, rt) {
        tt.buffer ? this.setBuffer(tt.buffer.buffer, tt.index, rt) : this.map.set(tt.tree, rt)
      }
      cursorGet(tt) {
        return tt.buffer ? this.getBuffer(tt.buffer.buffer, tt.index) : this.map.get(tt.tree)
      }
    }
    class st {
      constructor(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Nt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = tt, this.to = rt, this.tree = Bt, this.offset = kt, this.open = (St ? 1 : 0) | (Nt ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          kt = [new st(0, tt.length, tt, 0, !1, Bt)];
        for (let St of rt) St.to > tt.length && kt.push(St);
        return kt
      }
      static applyChanges(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!rt.length) return tt;
        let kt = [],
          St = 1,
          Nt = tt.length ? tt[0] : null;
        for (let gt = 0, Lt = 0, Yt = 0;; gt++) {
          let Dt = gt < rt.length ? rt[gt] : null,
            dt = Dt ? Dt.fromA : 1e9;
          if (dt - Lt >= Bt)
            for (; Nt && Nt.from < dt;) {
              let rt = Nt;
              if (Lt >= rt.from || dt <= rt.to || Yt) {
                let tt = Math.max(rt.from, Lt) - Yt,
                  Bt = Math.min(rt.to, dt) - Yt;
                rt = tt >= Bt ? null : new st(tt, Bt, rt.tree, rt.offset + Yt, gt > 0, !!Dt)
              }
              if (rt && kt.push(rt), Nt.to > dt) break;
              Nt = St < tt.length ? tt[St++] : null
            }
          if (!Dt) break;
          Lt = Dt.toA, Yt = Dt.toA - Dt.toB
        }
        return kt
      }
    }
    class Ct {
      startParse(tt, rt, Bt) {
        return "string" == typeof tt && (tt = new Vt(tt)), Bt = Bt ? Bt.length ? Bt.map((tt => new Nt(tt.from, tt.to))) : [new Nt(0, 0)] : [new Nt(0, tt.length)], this.createParse(tt, rt || [], Bt)
      }
      parse(tt, rt, Bt) {
        let kt = this.startParse(tt, rt, Bt);
        for (;;) {
          let tt = kt.advance();
          if (tt) return tt
        }
      }
    }
    class Vt {
      constructor(tt) {
        this.string = tt
      }
      get length() {
        return this.string.length
      }
      chunk(tt) {
        return this.string.slice(tt)
      }
      get lineChunks() {
        return !1
      }
      read(tt, rt) {
        return this.string.slice(tt, rt)
      }
    }
    new gt({
      perNode: !0
    })
  },
  54628: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt,
      f: () => Yt,
      g: () => xt,
      k: () => mt
    });
    var kt = Bt(54626);
    let St = 0;
    class Nt {
      constructor(tt, rt, Bt, kt) {
        this.name = tt, this.set = rt, this.base = Bt, this.modified = kt, this.id = St++
      }
      toString() {
        let {
          name: tt
        } = this;
        for (let rt of this.modified) rt.name && (tt = `${rt.name}(${tt})`);
        return tt
      }
      static define(tt, rt) {
        let Bt = "string" == typeof tt ? tt : "?";
        if (tt instanceof Nt && (rt = tt), null === rt || void 0 === rt ? void 0 : rt.base) throw new Error("Can not derive from a modified tag");
        let kt = new Nt(Bt, [], null, []);
        if (kt.set.push(kt), rt)
          for (let St of rt.set) kt.set.push(St);
        return kt
      }
      static defineModifier(tt) {
        let rt = new Lt(tt);
        return tt => tt.modified.indexOf(rt) > -1 ? tt : Lt.get(tt.base || tt, tt.modified.concat(rt).sort(((tt, rt) => tt.id - rt.id)))
      }
    }
    let gt = 0;
    class Lt {
      constructor(tt) {
        this.name = tt, this.instances = [], this.id = gt++
      }
      static get(tt, rt) {
        if (!rt.length) return tt;
        let Bt = rt[0].instances.find((Bt => {
          return Bt.base == tt && (kt = rt, St = Bt.modified, kt.length == St.length && kt.every(((tt, rt) => tt == St[rt])));
          var kt, St
        }));
        if (Bt) return Bt;
        let kt = [],
          St = new Nt(tt.name, kt, tt, rt);
        for (let Nt of rt) Nt.instances.push(St);
        let gt = function(tt) {
          let rt = [
            []
          ];
          for (let Bt = 0; Bt < tt.length; Bt++)
            for (let kt = 0, St = rt.length; kt < St; kt++) rt.push(rt[kt].concat(tt[Bt]));
          return rt.sort(((tt, rt) => rt.length - tt.length))
        }(rt);
        for (let Nt of tt.set)
          if (!Nt.modified.length)
            for (let tt of gt) kt.push(Lt.get(Nt, tt));
        return St
      }
    }

    function Yt(tt) {
      let rt = Object.create(null);
      for (let Bt in tt) {
        let kt = tt[Bt];
        Array.isArray(kt) || (kt = [kt]);
        for (let tt of Bt.split(" "))
          if (tt) {
            let Bt = [],
              St = 2,
              Nt = tt;
            for (let rt = 0;;) {
              if ("..." == Nt && rt > 0 && rt + 3 == tt.length) {
                St = 1;
                break
              }
              let kt = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Nt);
              if (!kt) throw new RangeError("Invalid path: " + tt);
              if (Bt.push("*" == kt[0] ? "" : '"' == kt[0][0] ? JSON.parse(kt[0]) : kt[0]), rt += kt[0].length, rt == tt.length) break;
              let gt = tt[rt++];
              if (rt == tt.length && "!" == gt) {
                St = 0;
                break
              }
              if ("/" != gt) throw new RangeError("Invalid path: " + tt);
              Nt = tt.slice(rt)
            }
            let gt = Bt.length - 1,
              Lt = Bt[gt];
            if (!Lt) throw new RangeError("Invalid path: " + tt);
            let Yt = new dt(kt, St, gt > 0 ? Bt.slice(0, gt) : null);
            rt[Lt] = Yt.sort(rt[Lt])
          }
      }
      return Dt.add(rt)
    }
    const Dt = new kt.l({
      combine(tt, rt) {
        let Bt, kt, St;
        for (; tt || rt;) {
          if (!tt || rt && tt.depth >= rt.depth ? (St = rt, rt = rt.next) : (St = tt, tt = tt.next), Bt && Bt.mode == St.mode && !St.context && !Bt.context) continue;
          let Nt = new dt(St.tags, St.mode, St.context);
          Bt ? Bt.next = Nt : kt = Nt, Bt = Nt
        }
        return kt
      }
    });
    class dt {
      constructor(tt, rt, Bt, kt) {
        this.tags = tt, this.mode = rt, this.context = Bt, this.next = kt
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(tt) {
        return !tt || tt.depth < this.depth ? (this.next = tt, this) : (tt.next = this.sort(tt.next), tt)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function xt(tt, rt) {
      let Bt = Object.create(null);
      for (let Nt of tt)
        if (Array.isArray(Nt.tag))
          for (let tt of Nt.tag) Bt[tt.id] = Nt.class;
        else Bt[Nt.tag.id] = Nt.class;
      let {
        scope: kt,
        all: St = null
      } = rt || {};
      return {
        style: tt => {
          let rt = St;
          for (let kt of tt)
            for (let tt of kt.set) {
              let kt = Bt[tt.id];
              if (kt) {
                rt = rt ? rt + " " + kt : kt;
                break
              }
            }
          return rt
        },
        scope: kt
      }
    }

    function nt(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.length,
        Nt = new Ut(kt, Array.isArray(rt) ? rt : [rt], Bt);
      Nt.highlightRange(tt.cursor(), kt, St, "", Nt.highlighters), Nt.flush(St)
    }
    dt.empty = new dt([], 2, null);
    class Ut {
      constructor(tt, rt, Bt) {
        this.at = tt, this.highlighters = rt, this.span = Bt, this.class = ""
      }
      startSpan(tt, rt) {
        rt != this.class && (this.flush(tt), tt > this.at && (this.at = tt), this.class = rt)
      }
      flush(tt) {
        tt > this.at && this.class && this.span(this.at, tt, this.class)
      }
      highlightRange(tt, rt, Bt, St, Nt) {
        let {
          type: gt,
          from: Lt,
          to: Yt
        } = tt;
        if (Lt >= Bt || Yt <= rt) return;
        gt.isTop && (Nt = this.highlighters.filter((tt => !tt.scope || tt.scope(gt))));
        let xt = St,
          nt = function(tt) {
            let rt = tt.type.prop(Dt);
            for (; rt && rt.context && !tt.matchContext(rt.context);) rt = rt.next;
            return rt || null
          }(tt) || dt.empty,
          Ut = function(tt, rt) {
            let Bt = null;
            for (let kt of tt) {
              let tt = kt.style(rt);
              tt && (Bt = Bt ? Bt + " " + tt : tt)
            }
            return Bt
          }(Nt, nt.tags);
        if (Ut && (xt && (xt += " "), xt += Ut, 1 == nt.mode && (St += (St ? " " : "") + Ut)), this.startSpan(Math.max(rt, Lt), xt), nt.opaque) return;
        let Mt = tt.tree && tt.tree.prop(kt.l.mounted);
        if (Mt && Mt.overlay) {
          let kt = tt.node.enter(Mt.overlay[0].from + Lt, 1),
            gt = this.highlighters.filter((tt => !tt.scope || tt.scope(Mt.tree.type))),
            Dt = tt.firstChild();
          for (let dt = 0, nt = Lt;; dt++) {
            let Ut = dt < Mt.overlay.length ? Mt.overlay[dt] : null,
              it = Ut ? Ut.from + Lt : Yt,
              Wt = Math.max(rt, nt),
              ft = Math.min(Bt, it);
            if (Wt < ft && Dt)
              for (; tt.from < ft && (this.highlightRange(tt, Wt, ft, St, Nt), this.startSpan(Math.min(ft, tt.to), xt), !(tt.to >= it) && tt.nextSibling()););
            if (!Ut || it > Bt) break;
            nt = Ut.to + Lt, nt > rt && (this.highlightRange(kt.cursor(), Math.max(rt, Ut.from + Lt), Math.min(Bt, nt), "", gt), this.startSpan(Math.min(Bt, nt), xt))
          }
          Dt && tt.parent()
        } else if (tt.firstChild()) {
          Mt && (St = "");
          do {
            if (!(tt.to <= rt)) {
              if (tt.from >= Bt) break;
              this.highlightRange(tt, rt, Bt, St, Nt), this.startSpan(Math.min(Bt, tt.to), xt)
            }
          } while (tt.nextSibling());
          tt.parent()
        }
      }
    }
    const Mt = Nt.define,
      it = Mt(),
      Wt = Mt(),
      ft = Mt(Wt),
      Kt = Mt(Wt),
      Zt = Mt(),
      Xt = Mt(Zt),
      Qt = Mt(Zt),
      wt = Mt(),
      ht = Mt(wt),
      Ot = Mt(),
      jt = Mt(),
      Pt = Mt(),
      ct = Mt(Pt),
      bt = Mt(),
      mt = {
        comment: it,
        lineComment: Mt(it),
        blockComment: Mt(it),
        docComment: Mt(it),
        name: Wt,
        variableName: Mt(Wt),
        typeName: ft,
        tagName: Mt(ft),
        propertyName: Kt,
        attributeName: Mt(Kt),
        className: Mt(Wt),
        labelName: Mt(Wt),
        namespace: Mt(Wt),
        macroName: Mt(Wt),
        literal: Zt,
        string: Xt,
        docString: Mt(Xt),
        character: Mt(Xt),
        attributeValue: Mt(Xt),
        number: Qt,
        integer: Mt(Qt),
        float: Mt(Qt),
        bool: Mt(Zt),
        regexp: Mt(Zt),
        escape: Mt(Zt),
        color: Mt(Zt),
        url: Mt(Zt),
        keyword: Ot,
        self: Mt(Ot),
        null: Mt(Ot),
        atom: Mt(Ot),
        unit: Mt(Ot),
        modifier: Mt(Ot),
        operatorKeyword: Mt(Ot),
        controlKeyword: Mt(Ot),
        definitionKeyword: Mt(Ot),
        moduleKeyword: Mt(Ot),
        operator: jt,
        derefOperator: Mt(jt),
        arithmeticOperator: Mt(jt),
        logicOperator: Mt(jt),
        bitwiseOperator: Mt(jt),
        compareOperator: Mt(jt),
        updateOperator: Mt(jt),
        definitionOperator: Mt(jt),
        typeOperator: Mt(jt),
        controlOperator: Mt(jt),
        punctuation: Pt,
        separator: Mt(Pt),
        bracket: ct,
        angleBracket: Mt(ct),
        squareBracket: Mt(ct),
        paren: Mt(ct),
        brace: Mt(ct),
        content: wt,
        heading: ht,
        heading1: Mt(ht),
        heading2: Mt(ht),
        heading3: Mt(ht),
        heading4: Mt(ht),
        heading5: Mt(ht),
        heading6: Mt(ht),
        contentSeparator: Mt(wt),
        list: Mt(wt),
        quote: Mt(wt),
        emphasis: Mt(wt),
        strong: Mt(wt),
        link: Mt(wt),
        monospace: Mt(wt),
        strikethrough: Mt(wt),
        inserted: Mt(),
        deleted: Mt(),
        changed: Mt(),
        invalid: Mt(),
        meta: bt,
        documentMeta: Mt(bt),
        annotation: Mt(bt),
        processingInstruction: Mt(bt),
        definition: Nt.defineModifier("definition"),
        constant: Nt.defineModifier("constant"),
        function: Nt.defineModifier("function"),
        standard: Nt.defineModifier("standard"),
        local: Nt.defineModifier("local"),
        special: Nt.defineModifier("special")
      };
    for (let yt in mt) {
      let tt = mt[yt];
      tt instanceof Nt && (tt.name = yt)
    }
    xt([{
      tag: mt.link,
      class: "tok-link"
    }, {
      tag: mt.heading,
      class: "tok-heading"
    }, {
      tag: mt.emphasis,
      class: "tok-emphasis"
    }, {
      tag: mt.strong,
      class: "tok-strong"
    }, {
      tag: mt.keyword,
      class: "tok-keyword"
    }, {
      tag: mt.atom,
      class: "tok-atom"
    }, {
      tag: mt.bool,
      class: "tok-bool"
    }, {
      tag: mt.url,
      class: "tok-url"
    }, {
      tag: mt.labelName,
      class: "tok-labelName"
    }, {
      tag: mt.inserted,
      class: "tok-inserted"
    }, {
      tag: mt.deleted,
      class: "tok-deleted"
    }, {
      tag: mt.literal,
      class: "tok-literal"
    }, {
      tag: mt.string,
      class: "tok-string"
    }, {
      tag: mt.number,
      class: "tok-number"
    }, {
      tag: [mt.regexp, mt.escape, mt.special(mt.string)],
      class: "tok-string2"
    }, {
      tag: mt.variableName,
      class: "tok-variableName"
    }, {
      tag: mt.local(mt.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: mt.definition(mt.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: mt.special(mt.variableName),
      class: "tok-variableName2"
    }, {
      tag: mt.definition(mt.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: mt.typeName,
      class: "tok-typeName"
    }, {
      tag: mt.namespace,
      class: "tok-namespace"
    }, {
      tag: mt.className,
      class: "tok-className"
    }, {
      tag: mt.macroName,
      class: "tok-macroName"
    }, {
      tag: mt.propertyName,
      class: "tok-propertyName"
    }, {
      tag: mt.operator,
      class: "tok-operator"
    }, {
      tag: mt.comment,
      class: "tok-comment"
    }, {
      tag: mt.meta,
      class: "tok-meta"
    }, {
      tag: mt.invalid,
      class: "tok-invalid"
    }, {
      tag: mt.punctuation,
      class: "tok-punctuation"
    }])
  },
  54640: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt.h,
      f: () => gt.y,
      i: () => gt.I,
      l: () => gt.M,
      n: () => Lt.o,
      p: () => OB,
      q: () => Lt.L,
      t: () => Lt.hb
    });
    var kt = Bt(1806),
      St = Bt(1800),
      Nt = Bt(69),
      gt = Bt(54598),
      Lt = Bt(54607),
      Yt = Bt(54624),
      Dt = Bt(54626);

    function dt(tt, rt) {
      return Bt => {
        let {
          state: kt,
          dispatch: St
        } = Bt;
        if (kt.readOnly) return !1;
        let Nt = tt(rt, kt);
        return !!Nt && (St(kt.update(Nt)), !0)
      }
    }
    const xt = dt(ft, 0),
      nt = dt(Wt, 0),
      Ut = dt(((tt, rt) => Wt(tt, rt, function(tt) {
        let rt = [];
        for (let Bt of tt.selection.Kn) {
          let kt = tt.doc.lineAt(Bt.from),
            St = Bt.to <= kt.to ? kt : tt.doc.lineAt(Bt.to);
          St.from > kt.from && St.from == Bt.to && (St = Bt.to == kt.to + 1 ? kt : tt.doc.lineAt(Bt.to - 1));
          let Nt = rt.length - 1;
          Nt >= 0 && rt[Nt].to > kt.from ? rt[Nt].to = St.to : rt.push({
            from: kt.from + /^\s*/.exec(kt.text)[0].length,
            to: St.to
          })
        }
        return rt
      }(rt))), 0);

    function Mt(tt, rt) {
      let Bt = tt.languageDataAt("commentTokens", rt, 1);
      return Bt.length ? Bt[0] : {}
    }
    const it = 50;

    function Wt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rt.selection.Kn,
        kt = Bt.map((tt => Mt(rt, tt.from).block));
      if (!kt.every((tt => tt))) return null;
      let St = Bt.map(((tt, Bt) => function(tt, rt, Bt, kt) {
        let St, Nt, {
            open: gt,
            close: Lt
          } = rt,
          Yt = tt.sliceDoc(Bt - it, Bt),
          Dt = tt.sliceDoc(kt, kt + it),
          dt = /\s*$/.exec(Yt)[0].length,
          xt = /^\s*/.exec(Dt)[0].length,
          nt = Yt.length - dt;
        if (Yt.slice(nt - gt.length, nt) == gt && Dt.slice(xt, xt + Lt.length) == Lt) return {
          open: {
            pos: Bt - dt,
            margin: dt && 1
          },
          close: {
            pos: kt + xt,
            margin: xt && 1
          }
        };
        kt - Bt <= 2 * it ? St = Nt = tt.sliceDoc(Bt, kt) : (St = tt.sliceDoc(Bt, Bt + it), Nt = tt.sliceDoc(kt - it, kt));
        let Ut = /^\s*/.exec(St)[0].length,
          Mt = /\s*$/.exec(Nt)[0].length,
          Wt = Nt.length - Mt - Lt.length;
        return St.slice(Ut, Ut + gt.length) == gt && Nt.slice(Wt, Wt + Lt.length) == Lt ? {
          open: {
            pos: Bt + Ut + gt.length,
            margin: /\s/.test(St.charAt(Ut + gt.length)) ? 1 : 0
          },
          close: {
            pos: kt - Mt - Lt.length,
            margin: /\s/.test(Nt.charAt(Wt - 1)) ? 1 : 0
          }
        } : null
      }(rt, kt[Bt], tt.from, tt.to)));
      if (2 != tt && !St.every((tt => tt))) return {
        changes: rt.changes(Bt.map(((tt, rt) => St[rt] ? [] : [{
          from: tt.from,
          insert: kt[rt].open + " "
        }, {
          from: tt.to,
          insert: " " + kt[rt].close
        }])))
      };
      if (1 != tt && St.some((tt => tt))) {
        let tt = [];
        for (let rt, Bt = 0; Bt < St.length; Bt++)
          if (rt = St[Bt]) {
            let St = kt[Bt],
              {
                open: Nt,
                close: gt
              } = rt;
            tt.push({
              from: Nt.pos - St.open.length,
              to: Nt.pos + Nt.margin
            }, {
              from: gt.pos - gt.margin,
              to: gt.pos + St.close.length
            })
          } return {
          changes: tt
        }
      }
      return null
    }

    function ft(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rt.selection.Kn,
        kt = [],
        St = -1;
      tt: for (let {
          from: Nt,
          to: gt
        }
        of Bt) {
        let tt, Bt = kt.length,
          Lt = 1e9;
        for (let Yt = Nt; Yt <= gt;) {
          let Bt = rt.doc.lineAt(Yt);
          if (void 0 == tt && (tt = Mt(rt, Bt.from).line, !tt)) continue tt;
          if (Bt.from > St && (Nt == gt || gt > Bt.from)) {
            St = Bt.from;
            let rt = /^\s*/.exec(Bt.text)[0].length,
              Nt = rt == Bt.length,
              gt = Bt.text.slice(rt, rt + tt.length) == tt ? rt : -1;
            rt < Bt.text.length && rt < Lt && (Lt = rt), kt.push({
              line: Bt,
              comment: gt,
              token: tt,
              indent: rt,
              empty: Nt,
              single: !1
            })
          }
          Yt = Bt.to + 1
        }
        if (Lt < 1e9)
          for (let rt = Bt; rt < kt.length; rt++) kt[rt].indent < kt[rt].line.text.length && (kt[rt].indent = Lt);
        kt.length == Bt + 1 && (kt[Bt].single = !0)
      }
      if (2 != tt && kt.some((tt => tt.comment < 0 && (!tt.empty || tt.single)))) {
        let tt = [];
        for (let {
            line: rt,
            token: St,
            indent: Nt,
            empty: gt,
            single: Lt
          }
          of kt) !Lt && gt || tt.push({
          from: rt.from + Nt,
          insert: St + " "
        });
        let Bt = rt.changes(tt);
        return {
          changes: Bt,
          selection: rt.selection.map(Bt, 1)
        }
      }
      if (1 != tt && kt.some((tt => tt.comment >= 0))) {
        let tt = [];
        for (let {
            line: rt,
            comment: Bt,
            token: St
          }
          of kt)
          if (Bt >= 0) {
            let kt = rt.from + Bt,
              Nt = kt + St.length;
            " " == rt.text[Nt - rt.from] && Nt++, tt.push({
              from: kt,
              to: Nt
            })
          } return {
          changes: tt
        }
      }
      return null
    }
    const Kt = gt.b.define(),
      Zt = gt.b.define(),
      Xt = gt.r.define(),
      Qt = gt.r.define({
        combine: tt => (0, gt.U)(tt, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (tt, rt) => rt
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (tt, rt) => (Bt, kt) => tt(Bt, kt) || rt(Bt, kt)
        })
      }),
      wt = gt.M.define({
        create: () => Jt.empty,
        update(tt, rt) {
          let Bt = rt.state.facet(Qt),
            kt = rt.annotation(Kt);
          if (kt) {
            let St = bt.fromTransaction(rt, kt.selection),
              Nt = kt.side,
              gt = 0 == Nt ? tt.undone : tt.done;
            return gt = St ? mt(gt, gt.length, Bt.minDepth, St) : st(gt, rt.startState.selection), new Jt(0 == Nt ? kt.rest : gt, 0 == Nt ? gt : kt.rest)
          }
          let St = rt.annotation(Zt);
          if ("full" != St && "before" != St || (tt = tt.isolate()), !1 === rt.annotation(gt.Q.addToHistory)) return rt.changes.empty ? tt : tt.addMapping(rt.changes.desc);
          let Nt = bt.fromTransaction(rt),
            Lt = rt.annotation(gt.Q.time),
            Yt = rt.annotation(gt.Q.userEvent);
          return Nt ? tt = tt.addChanges(Nt, Lt, Yt, Bt, rt) : rt.selection && (tt = tt.addSelection(rt.startState.selection, Lt, Yt, Bt.newGroupDelay)), "full" != St && "after" != St || (tt = tt.isolate()), tt
        },
        toJSON: tt => ({
          done: tt.done.map((tt => tt.toJSON())),
          undone: tt.undone.map((tt => tt.toJSON()))
        }),
        fromJSON: tt => new Jt(tt.done.map(bt.fromJSON), tt.undone.map(bt.fromJSON))
      });

    function ht(tt, rt) {
      return function(Bt) {
        let {
          state: kt,
          dispatch: St
        } = Bt;
        if (!rt && kt.readOnly) return !1;
        let Nt = kt.field(wt, !1);
        if (!Nt) return !1;
        let gt = Nt.pop(tt, kt, rt);
        return !!gt && (St(gt), !0)
      }
    }
    const Ot = ht(0, !1),
      jt = ht(1, !1),
      Pt = ht(0, !0),
      ct = ht(1, !0);
    class bt {
      constructor(tt, rt, Bt, kt, St) {
        this.changes = tt, this.effects = rt, this.mapped = Bt, this.startSelection = kt, this.selectionsAfter = St
      }
      setSelAfter(tt) {
        return new bt(this.changes, this.effects, this.mapped, this.startSelection, tt)
      }
      toJSON() {
        var tt, rt, Bt;
        return {
          changes: null === (tt = this.changes) || void 0 === tt ? void 0 : tt.toJSON(),
          mapped: null === (rt = this.mapped) || void 0 === rt ? void 0 : rt.toJSON(),
          startSelection: null === (Bt = this.startSelection) || void 0 === Bt ? void 0 : Bt.toJSON(),
          selectionsAfter: this.selectionsAfter.map((tt => tt.toJSON()))
        }
      }
      static fromJSON(tt) {
        return new bt(tt.changes && gt.ChangeSet.fromJSON(tt.changes), [], tt.mapped && gt.f.fromJSON(tt.mapped), tt.startSelection && gt.m.fromJSON(tt.startSelection), tt.selectionsAfter.map(gt.m.fromJSON))
      }
      static fromTransaction(tt, rt) {
        let Bt = Ft;
        for (let kt of tt.startState.facet(Xt)) {
          let rt = kt(tt);
          rt.length && (Bt = Bt.concat(rt))
        }
        return !Bt.length && tt.changes.empty ? null : new bt(tt.changes.invert(tt.startState.doc), Bt, void 0, rt || tt.startState.selection, Ft)
      }
      static selection(tt) {
        return new bt(void 0, Ft, void 0, void 0, tt)
      }
    }

    function mt(tt, rt, Bt, kt) {
      let St = rt + 1 > Bt + 20 ? rt - Bt - 1 : 0,
        Nt = tt.slice(St, rt);
      return Nt.push(kt), Nt
    }

    function yt(tt, rt) {
      return tt.length ? rt.length ? tt.concat(rt) : tt : rt
    }
    const Ft = [],
      pt = 200;

    function st(tt, rt) {
      if (tt.length) {
        let Bt = tt[tt.length - 1],
          kt = Bt.selectionsAfter.slice(Math.max(0, Bt.selectionsAfter.length - pt));
        return kt.length && kt[kt.length - 1].eq(rt) ? tt : (kt.push(rt), mt(tt, tt.length - 1, 1e9, Bt.setSelAfter(kt)))
      }
      return [bt.selection([rt])]
    }

    function Ct(tt) {
      let rt = tt[tt.length - 1],
        Bt = tt.slice();
      return Bt[tt.length - 1] = rt.setSelAfter(rt.selectionsAfter.slice(0, rt.selectionsAfter.length - 1)), Bt
    }

    function Vt(tt, rt) {
      if (!tt.length) return tt;
      let Bt = tt.length,
        kt = Ft;
      for (; Bt;) {
        let St = Tt(tt[Bt - 1], rt, kt);
        if (St.changes && !St.changes.empty || St.effects.length) {
          let rt = tt.slice(0, Bt);
          return rt[Bt - 1] = St, rt
        }
        rt = St.mapped, Bt--, kt = St.selectionsAfter
      }
      return kt.length ? [bt.selection(kt)] : Ft
    }

    function Tt(tt, rt, Bt) {
      let kt = yt(tt.selectionsAfter.length ? tt.selectionsAfter.map((tt => tt.map(rt))) : Ft, Bt);
      if (!tt.changes) return bt.selection(kt);
      let St = tt.changes.map(rt),
        Nt = rt.mapDesc(tt.changes, !0),
        Lt = tt.mapped ? tt.mapped.composeDesc(Nt) : Nt;
      return new bt(St, gt.I.mapEffects(tt.effects, rt), Lt, tt.startSelection.map(Nt), kt)
    }
    const ut = /^(input\.type|delete)($|\.)/;
    class Jt {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = tt, this.undone = rt, this.prevTime = Bt, this.prevUserEvent = kt
      }
      isolate() {
        return this.prevTime ? new Jt(this.done, this.undone) : this
      }
      addChanges(tt, rt, Bt, kt, St) {
        let Nt = this.done,
          Lt = Nt[Nt.length - 1];
        return Nt = Lt && Lt.changes && !Lt.changes.empty && tt.changes && (!Bt || ut.test(Bt)) && (!Lt.selectionsAfter.length && rt - this.prevTime < kt.newGroupDelay && kt.joinToEvent(St, function(tt, rt) {
          let Bt = [],
            kt = !1;
          return tt.iterChangedRanges(((tt, rt) => Bt.push(tt, rt))), rt.iterChangedRanges(((tt, rt, St, Nt) => {
            for (let gt = 0; gt < Bt.length;) {
              let tt = Bt[gt++],
                rt = Bt[gt++];
              Nt >= tt && St <= rt && (kt = !0)
            }
          })), kt
        }(Lt.changes, tt.changes)) || "input.type.compose" == Bt) ? mt(Nt, Nt.length - 1, kt.minDepth, new bt(tt.changes.compose(Lt.changes), yt(gt.I.mapEffects(tt.effects, Lt.changes), Lt.effects), Lt.mapped, Lt.startSelection, Ft)) : mt(Nt, Nt.length, kt.minDepth, tt), new Jt(Nt, Ft, rt, Bt)
      }
      addSelection(tt, rt, Bt, kt) {
        let St = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Ft;
        return St.length > 0 && rt - this.prevTime < kt && Bt == this.prevUserEvent && Bt && /^select($|\.)/.test(Bt) && (Nt = St[St.length - 1], gt = tt, Nt.Kn.length == gt.Kn.length && 0 === Nt.Kn.filter(((tt, rt) => tt.empty != gt.Kn[rt].empty)).length) ? this : new Jt(st(this.done, tt), this.undone, rt, Bt);
        var Nt, gt
      }
      addMapping(tt) {
        return new Jt(Vt(this.done, tt), Vt(this.undone, tt), this.prevTime, this.prevUserEvent)
      }
      pop(tt, rt, Bt) {
        let kt = 0 == tt ? this.done : this.undone;
        if (0 == kt.length) return null;
        let St = kt[kt.length - 1],
          Nt = St.selectionsAfter[0] || (St.startSelection ? St.startSelection.map(St.changes.invertedDesc, 1) : rt.selection);
        if (Bt && St.selectionsAfter.length) return rt.update({
          selection: St.selectionsAfter[St.selectionsAfter.length - 1],
          annotations: Kt.of({
            side: tt,
            rest: Ct(kt),
            selection: Nt
          }),
          userEvent: 0 == tt ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (St.changes) {
          let Bt = 1 == kt.length ? Ft : kt.slice(0, kt.length - 1);
          return St.mapped && (Bt = Vt(Bt, St.mapped)), rt.update({
            changes: St.changes,
            selection: St.startSelection,
            effects: St.effects,
            annotations: Kt.of({
              side: tt,
              rest: Bt,
              selection: Nt
            }),
            filter: !1,
            userEvent: 0 == tt ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    Jt.empty = new Jt(Ft, Ft);
    const At = [{
      key: "Mod-z",
      run: Ot,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: jt,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: jt,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Pt,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: ct,
      preventDefault: !0
    }];

    function qt(tt, rt) {
      return gt.m.create(tt.Kn.map(rt), tt.mainIndex)
    }

    function zt(tt, rt) {
      return tt.update({
        selection: rt,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function lt(tt, rt) {
      let {
        state: Bt,
        dispatch: kt
      } = tt, St = qt(Bt.selection, rt);
      return !St.eq(Bt.selection, !0) && (kt(zt(Bt, St)), !0)
    }

    function ot(tt, rt) {
      return gt.m.cursor(rt ? tt.to : tt.from)
    }

    function et(tt, rt) {
      return lt(tt, (Bt => Bt.empty ? tt.moveByChar(Bt, rt) : ot(Bt, rt)))
    }

    function Ht(tt) {
      return tt.textDirectionAt(tt.state.selection.main.head) == Lt.g.LTR
    }
    const vt = tt => et(tt, !Ht(tt)),
      It = tt => et(tt, Ht(tt));

    function Gt(tt, rt) {
      return lt(tt, (Bt => Bt.empty ? tt.moveByGroup(Bt, rt) : ot(Bt, rt)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Rt(tt, rt, Bt) {
      if (rt.type.prop(Bt)) return !0;
      let kt = rt.to - rt.from;
      return kt && (kt > 2 || /[^\s,.;:]/.test(tt.sliceDoc(rt.from, rt.to))) || rt.firstChild
    }

    function Et(tt, rt, Bt) {
      let kt, St, Nt = (0, Yt.pb)(tt).resolveInner(rt.head),
        Lt = Bt ? Dt.l.closedBy : Dt.l.openedBy;
      for (let gt = rt.head;;) {
        let rt = Bt ? Nt.childAfter(gt) : Nt.childBefore(gt);
        if (!rt) break;
        Rt(tt, rt, Lt) ? Nt = rt : gt = Bt ? rt.to : rt.from
      }
      return St = Nt.type.prop(Lt) && (kt = Bt ? (0, Yt.db)(tt, Nt.from, 1) : (0, Yt.db)(tt, Nt.to, -1)) && kt.matched ? Bt ? kt.end.to : kt.end.from : Bt ? Nt.to : Nt.from, gt.m.cursor(St, Bt ? -1 : 1)
    }

    function tr(tt, rt) {
      return lt(tt, (Bt => {
        if (!Bt.empty) return ot(Bt, rt);
        let kt = tt.moveVertically(Bt, rt);
        return kt.head != Bt.head ? kt : tt.moveToLineBoundary(Bt, rt)
      }))
    }
    const rr = tt => tr(tt, !1),
      Br = tt => tr(tt, !0);

    function kr(tt) {
      let rt, Bt = tt.scrollDOM.clientHeight < tt.scrollDOM.scrollHeight - 2,
        kt = 0,
        St = 0;
      if (Bt) {
        for (let rt of tt.state.facet(Lt.h.scrollMargins)) {
          let Bt = rt(tt);
          (null === Bt || void 0 === Bt ? void 0 : Bt.top) && (kt = Math.max(null === Bt || void 0 === Bt ? void 0 : Bt.top, kt)), (null === Bt || void 0 === Bt ? void 0 : Bt.bottom) && (St = Math.max(null === Bt || void 0 === Bt ? void 0 : Bt.bottom, St))
        }
        rt = tt.scrollDOM.clientHeight - kt - St
      } else rt = (tt.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: kt,
        marginBottom: St,
        selfScroll: Bt,
        height: Math.max(tt.defaultLineHeight, rt - 5)
      }
    }

    function Sr(tt, rt) {
      let Bt, kt = kr(tt),
        {
          state: St
        } = tt,
        Nt = qt(St.selection, (Bt => Bt.empty ? tt.moveVertically(Bt, rt, kt.height) : ot(Bt, rt)));
      if (Nt.eq(St.selection)) return !1;
      if (kt.selfScroll) {
        let rt = tt.coordsAtPos(St.selection.main.head),
          gt = tt.scrollDOM.getBoundingClientRect(),
          Yt = gt.top + kt.marginTop,
          Dt = gt.bottom - kt.marginBottom;
        rt && rt.top > Yt && rt.bottom < Dt && (Bt = Lt.h.scrollIntoView(Nt.main.head, {
          y: "start",
          yMargin: rt.top - Yt
        }))
      }
      return tt.dispatch(zt(St, Nt), {
        effects: Bt
      }), !0
    }
    const Nr = tt => Sr(tt, !1),
      gr = tt => Sr(tt, !0);

    function Lr(tt, rt, Bt) {
      let kt = tt.lineBlockAt(rt.head),
        St = tt.moveToLineBoundary(rt, Bt);
      if (St.head == rt.head && St.head != (Bt ? kt.to : kt.from) && (St = tt.moveToLineBoundary(rt, Bt, !1)), !Bt && St.head == kt.from && kt.length) {
        let Bt = /^\s*/.exec(tt.state.sliceDoc(kt.from, Math.min(kt.from + 100, kt.to)))[0].length;
        Bt && rt.head != kt.from + Bt && (St = gt.m.cursor(kt.from + Bt))
      }
      return St
    }

    function Yr(tt, rt, Bt) {
      let kt = !1,
        St = qt(tt.selection, (rt => {
          let St = (0, Yt.db)(tt, rt.head, -1) || (0, Yt.db)(tt, rt.head, 1) || rt.head > 0 && (0, Yt.db)(tt, rt.head - 1, 1) || rt.head < tt.doc.length && (0, Yt.db)(tt, rt.head + 1, -1);
          if (!St || !St.end) return rt;
          kt = !0;
          let Nt = St.start.from == rt.head ? St.end.to : St.end.from;
          return Bt ? gt.m.range(rt.anchor, Nt) : gt.m.cursor(Nt)
        }));
      return !!kt && (rt(zt(tt, St)), !0)
    }

    function Dr(tt, rt) {
      let Bt = qt(tt.state.selection, (tt => {
        let Bt = rt(tt);
        return gt.m.range(tt.anchor, Bt.head, Bt.goalColumn, Bt.bidiLevel || void 0, Bt.assoc)
      }));
      return !Bt.eq(tt.state.selection) && (tt.dispatch(zt(tt.state, Bt)), !0)
    }

    function dr(tt, rt) {
      return Dr(tt, (Bt => tt.moveByChar(Bt, rt)))
    }
    const xr = tt => dr(tt, !Ht(tt)),
      nr = tt => dr(tt, Ht(tt));

    function Ur(tt, rt) {
      return Dr(tt, (Bt => tt.moveByGroup(Bt, rt)))
    }

    function Mr(tt, rt) {
      return Dr(tt, (Bt => tt.moveVertically(Bt, rt)))
    }
    const ir = tt => Mr(tt, !1),
      Wr = tt => Mr(tt, !0);

    function fr(tt, rt) {
      return Dr(tt, (Bt => tt.moveVertically(Bt, rt, kr(tt).height)))
    }
    const Kr = tt => fr(tt, !1),
      Zr = tt => fr(tt, !0),
      Xr = tt => {
        let {
          state: rt,
          dispatch: Bt
        } = tt;
        return Bt(zt(rt, {
          anchor: 0
        })), !0
      },
      Qr = tt => {
        let {
          state: rt,
          dispatch: Bt
        } = tt;
        return Bt(zt(rt, {
          anchor: rt.doc.length
        })), !0
      },
      wr = tt => {
        let {
          state: rt,
          dispatch: Bt
        } = tt;
        return Bt(zt(rt, {
          anchor: rt.selection.main.anchor,
          head: 0
        })), !0
      },
      hr = tt => {
        let {
          state: rt,
          dispatch: Bt
        } = tt;
        return Bt(zt(rt, {
          anchor: rt.selection.main.anchor,
          head: rt.doc.length
        })), !0
      };

    function Or(tt, rt) {
      let {
        state: Bt
      } = tt, kt = Bt.selection, St = Bt.selection.Kn.slice();
      for (let Nt of Bt.selection.Kn) {
        let kt = Bt.doc.lineAt(Nt.head);
        if (rt ? kt.to < tt.state.doc.length : kt.from > 0)
          for (let Bt = Nt;;) {
            let Nt = tt.moveVertically(Bt, rt);
            if (Nt.head < kt.from || Nt.head > kt.to) {
              St.some((tt => tt.head == Nt.head)) || St.push(Nt);
              break
            }
            if (Nt.head == Bt.head) break;
            Bt = Nt
          }
      }
      return St.length != kt.Kn.length && (tt.dispatch(zt(Bt, gt.m.create(St, St.length - 1))), !0)
    }

    function jr(tt, rt) {
      if (tt.state.readOnly) return !1;
      let Bt = "delete.selection",
        {
          state: kt
        } = tt,
        St = kt.changeByRange((kt => {
          let {
            from: St,
            to: Nt
          } = kt;
          if (St == Nt) {
            let gt = rt(kt);
            gt < St ? (Bt = "delete.backward", gt = Pr(tt, gt, !1)) : gt > St && (Bt = "delete.forward", gt = Pr(tt, gt, !0)), St = Math.min(St, gt), Nt = Math.max(Nt, gt)
          } else St = Pr(tt, St, !1), Nt = Pr(tt, Nt, !0);
          return St == Nt ? {
            range: kt
          } : {
            changes: {
              from: St,
              to: Nt
            },
            range: gt.m.cursor(St, St < kt.head ? -1 : 1)
          }
        }));
      return !St.changes.empty && (tt.dispatch(kt.update(St, {
        scrollIntoView: !0,
        userEvent: Bt,
        effects: "delete.selection" == Bt ? Lt.h.announce.of(kt.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function Pr(tt, rt, Bt) {
      if (tt instanceof Lt.h)
        for (let kt of tt.state.facet(Lt.h.atomicRanges).map((rt => rt(tt)))) kt.between(rt, rt, ((tt, kt) => {
          tt < rt && kt > rt && (rt = Bt ? kt : tt)
        }));
      return rt
    }
    const cr = (tt, rt, Bt) => jr(tt, (kt => {
        let St, Nt, Lt = kt.from,
          {
            state: Dt
          } = tt,
          dt = Dt.doc.lineAt(Lt);
        if (Bt && !rt && Lt > dt.from && Lt < dt.from + 200 && !/[^ \t]/.test(St = dt.text.slice(0, Lt - dt.from))) {
          if ("\t" == St[St.length - 1]) return Lt - 1;
          let tt = (0, gt.V)(St, Dt.tabSize) % (0, Yt.O)(Dt) || (0, Yt.O)(Dt);
          for (let rt = 0; rt < tt && " " == St[St.length - 1 - rt]; rt++) Lt--;
          Nt = Lt
        } else Nt = (0, gt.Z)(dt.text, Lt - dt.from, rt, rt) + dt.from, Nt == Lt && dt.number != (rt ? Dt.doc.lines : 1) ? Nt += rt ? 1 : -1 : !rt && /[\ufe00-\ufe0f]/.test(dt.text.slice(Nt - dt.from, Lt - dt.from)) && (Nt = (0, gt.Z)(dt.text, Nt - dt.from, !1, !1) + dt.from);
        return Nt
      })),
      br = tt => cr(tt, !1, !0),
      mr = tt => cr(tt, !0, !1),
      yr = (tt, rt) => jr(tt, (Bt => {
        let kt = Bt.head,
          {
            state: St
          } = tt,
          Nt = St.doc.lineAt(kt),
          Lt = St.charCategorizer(kt);
        for (let tt = null;;) {
          if (kt == (rt ? Nt.to : Nt.from)) {
            kt == Bt.head && Nt.number != (rt ? St.doc.lines : 1) && (kt += rt ? 1 : -1);
            break
          }
          let Yt = (0, gt.Z)(Nt.text, kt - Nt.from, rt) + Nt.from,
            Dt = Nt.text.slice(Math.min(kt, Yt) - Nt.from, Math.max(kt, Yt) - Nt.from),
            dt = Lt(Dt);
          if (null != tt && dt != tt) break;
          " " == Dt && kt == Bt.head || (tt = dt), kt = Yt
        }
        return kt
      })),
      Fr = tt => yr(tt, !1);

    function pr(tt) {
      let rt = [],
        Bt = -1;
      for (let kt of tt.selection.Kn) {
        let St = tt.doc.lineAt(kt.from),
          Nt = tt.doc.lineAt(kt.to);
        if (kt.empty || kt.to != Nt.from || (Nt = tt.doc.lineAt(kt.to - 1)), Bt >= St.number) {
          let tt = rt[rt.length - 1];
          tt.to = Nt.to, tt.Kn.push(kt)
        } else rt.push({
          from: St.from,
          to: Nt.to,
          Kn: [kt]
        });
        Bt = Nt.number + 1
      }
      return rt
    }

    function ar(tt, rt, Bt) {
      if (tt.readOnly) return !1;
      let kt = [],
        St = [];
      for (let Nt of pr(tt)) {
        if (Bt ? Nt.to == tt.doc.length : 0 == Nt.from) continue;
        let rt = tt.doc.lineAt(Bt ? Nt.to + 1 : Nt.from - 1),
          Lt = rt.length + 1;
        if (Bt) {
          kt.push({
            from: Nt.to,
            to: rt.to
          }, {
            from: Nt.from,
            insert: rt.text + tt.lineBreak
          });
          for (let rt of Nt.Kn) St.push(gt.m.range(Math.min(tt.doc.length, rt.anchor + Lt), Math.min(tt.doc.length, rt.head + Lt)))
        } else {
          kt.push({
            from: rt.from,
            to: Nt.from
          }, {
            from: Nt.to,
            insert: tt.lineBreak + rt.text
          });
          for (let tt of Nt.Kn) St.push(gt.m.range(tt.anchor - Lt, tt.head - Lt))
        }
      }
      return !!kt.length && (rt(tt.update({
        changes: kt,
        scrollIntoView: !0,
        selection: gt.m.create(St, tt.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function sr(tt, rt, Bt) {
      if (tt.readOnly) return !1;
      let kt = [];
      for (let Nt of pr(tt)) Bt ? kt.push({
        from: Nt.from,
        insert: tt.doc.slice(Nt.from, Nt.to) + tt.lineBreak
      }) : kt.push({
        from: Nt.to,
        insert: tt.lineBreak + tt.doc.slice(Nt.from, Nt.to)
      });
      let St = tt.changes(kt);
      return rt(tt.update({
        changes: St,
        selection: tt.selection.map(St, Bt ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Cr = Vr(!1);

    function Vr(tt) {
      return rt => {
        let {
          state: Bt,
          dispatch: kt
        } = rt;
        if (Bt.readOnly) return !1;
        let St = Bt.changeByRange((rt => {
          let {
            from: kt,
            to: St
          } = rt, Nt = Bt.doc.lineAt(kt), Lt = !tt && kt == St && function(tt, rt) {
            if (/\(\)|\[\]|\{\}/.test(tt.sliceDoc(rt - 1, rt + 1))) return {
              from: rt,
              to: rt
            };
            let Bt, kt = (0, Yt.pb)(tt).resolveInner(rt),
              St = kt.childBefore(rt),
              Nt = kt.childAfter(rt);
            return St && Nt && St.to <= rt && Nt.from >= rt && (Bt = St.type.prop(Dt.l.closedBy)) && Bt.indexOf(Nt.name) > -1 && tt.doc.lineAt(St.to).from == tt.doc.lineAt(Nt.from).from && !/\S/.test(tt.sliceDoc(St.to, Nt.from)) ? {
              from: St.to,
              to: Nt.from
            } : null
          }(Bt, kt);
          tt && (kt = St = (St <= Nt.to ? Nt : Bt.doc.lineAt(St)).to);
          let dt = new Yt.f(Bt, {
              simulateBreak: kt,
              simulateDoubleBreak: !!Lt
            }),
            xt = (0, Yt.P)(dt, kt);
          for (null == xt && (xt = (0, gt.V)(/^\s*/.exec(Bt.doc.lineAt(kt).text)[0], Bt.tabSize)); St < Nt.to && /\s/.test(Nt.text[St - Nt.from]);) St++;
          Lt ? ({
            from: kt,
            to: St
          } = Lt) : kt > Nt.from && kt < Nt.from + 100 && !/\S/.test(Nt.text.slice(0, kt)) && (kt = Nt.from);
          let nt = ["", (0, Yt.Y)(Bt, xt)];
          return Lt && nt.push((0, Yt.Y)(Bt, dt.lineIndent(Nt.from, -1))), {
            changes: {
              from: kt,
              to: St,
              insert: gt.O.of(nt)
            },
            range: gt.m.cursor(kt + 1 + nt[1].length)
          }
        }));
        return kt(Bt.update(St, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function Tr(tt, rt) {
      let Bt = -1;
      return tt.changeByRange((kt => {
        let St = [];
        for (let gt = kt.from; gt <= kt.to;) {
          let Nt = tt.doc.lineAt(gt);
          Nt.number > Bt && (kt.empty || kt.to > Nt.from) && (rt(Nt, St, kt), Bt = Nt.number), gt = Nt.to + 1
        }
        let Nt = tt.changes(St);
        return {
          changes: St,
          range: gt.m.range(Nt.mapPos(kt.anchor, 1), Nt.mapPos(kt.head, 1))
        }
      }))
    }
    const ur = tt => {
        let {
          state: rt,
          dispatch: Bt
        } = tt;
        return !rt.readOnly && (Bt(rt.update(Tr(rt, ((tt, Bt) => {
          Bt.push({
            from: tt.from,
            insert: rt.facet(Yt.$)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Jr = tt => {
        let {
          state: rt,
          dispatch: Bt
        } = tt;
        return !rt.readOnly && (Bt(rt.update(Tr(rt, ((tt, Bt) => {
          let kt = /^\s*/.exec(tt.text)[0];
          if (!kt) return;
          let St = (0, gt.V)(kt, rt.tabSize),
            Nt = 0,
            Lt = (0, Yt.Y)(rt, Math.max(0, St - (0, Yt.O)(rt)));
          for (; Nt < kt.length && Nt < Lt.length && kt.charCodeAt(Nt) == Lt.charCodeAt(Nt);) Nt++;
          Bt.push({
            from: tt.from + Nt,
            to: tt.from + kt.length,
            insert: Lt.slice(Nt)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Ar = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: tt => lt(tt, (rt => Et(tt.state, rt, !Ht(tt)))),
        shift: tt => Dr(tt, (rt => Et(tt.state, rt, !Ht(tt))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: tt => lt(tt, (rt => Et(tt.state, rt, Ht(tt)))),
        shift: tt => Dr(tt, (rt => Et(tt.state, rt, Ht(tt))))
      }, {
        key: "Alt-ArrowUp",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt;
          return ar(rt, Bt, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt;
          return sr(rt, Bt, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt;
          return ar(rt, Bt, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt;
          return sr(rt, Bt, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: tt => Or(tt, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: tt => Or(tt, !0)
      }, {
        key: "Escape",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt, kt = rt.selection, St = null;
          return kt.Kn.length > 1 ? St = gt.m.create([kt.main]) : kt.main.empty || (St = gt.m.create([gt.m.cursor(kt.main.head)])), !!St && (Bt(zt(rt, St)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Vr(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt, kt = pr(rt).map((tt => {
            let {
              from: Bt,
              to: kt
            } = tt;
            return gt.m.range(Bt, Math.min(kt + 1, rt.doc.length))
          }));
          return Bt(rt.update({
            selection: gt.m.create(kt),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt, kt = qt(rt.selection, (tt => {
            let Bt = (0, Yt.pb)(rt),
              kt = Bt.resolveStack(tt.from, 1);
            if (tt.empty) {
              let rt = Bt.resolveStack(tt.from, -1);
              rt.node.from >= kt.node.from && rt.node.to <= kt.node.to && (kt = rt)
            }
            for (let rt = kt; rt; rt = rt.next) {
              let {
                node: Bt
              } = rt;
              if ((Bt.from < tt.from && Bt.to >= tt.to || Bt.to > tt.to && Bt.from <= tt.from) && rt.next) return gt.m.range(Bt.to, Bt.from)
            }
            return tt
          }));
          return !kt.eq(rt.selection) && (Bt(zt(rt, kt)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Jr
      }, {
        key: "Mod-]",
        run: ur
      }, {
        key: "Mod-Alt-\\",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt;
          if (rt.readOnly) return !1;
          let kt = Object.create(null),
            St = new Yt.f(rt, {
              overrideIndentation: tt => {
                let rt = kt[tt];
                return null == rt ? -1 : rt
              }
            }),
            Nt = Tr(rt, ((tt, Bt, Nt) => {
              let gt = (0, Yt.P)(St, tt.from);
              if (null == gt) return;
              /\S/.test(tt.text) || (gt = 0);
              let Lt = /^\s*/.exec(tt.text)[0],
                Dt = (0, Yt.Y)(rt, gt);
              (Lt != Dt || Nt.from < tt.from + Lt.length) && (kt[tt.from] = gt, Bt.push({
                from: tt.from,
                to: tt.from + Lt.length,
                insert: Dt
              }))
            }));
          return Nt.changes.empty || Bt(rt.update(Nt, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: tt => {
          if (tt.state.readOnly) return !1;
          let {
            state: rt
          } = tt, Bt = rt.changes(pr(rt).map((tt => {
            let {
              from: Bt,
              to: kt
            } = tt;
            return Bt > 0 ? Bt-- : kt < rt.doc.length && kt++, {
              from: Bt,
              to: kt
            }
          }))), kt = qt(rt.selection, (rt => {
            let Bt;
            if (tt.lineWrapping) {
              let kt = tt.lineBlockAt(rt.head),
                St = tt.coordsAtPos(rt.head, rt.assoc || 1);
              St && (Bt = kt.bottom + tt.documentTop - St.bottom + tt.defaultLineHeight / 2)
            }
            return tt.moveVertically(rt, !0, Bt)
          })).map(Bt);
          return tt.dispatch({
            changes: Bt,
            selection: kt,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt;
          return Yr(rt, Bt, !1)
        }
      }, {
        key: "Mod-/",
        run: tt => {
          let {
            state: rt
          } = tt, Bt = rt.doc.lineAt(rt.selection.main.from), kt = Mt(tt.state, Bt.from);
          return kt.line ? xt(tt) : !!kt.block && Ut(tt)
        }
      }, {
        key: "Alt-A",
        run: nt
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: tt => (tt.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: vt,
        shift: xr,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: tt => Gt(tt, !Ht(tt)),
        shift: tt => Ur(tt, !Ht(tt)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: tt => lt(tt, (rt => Lr(tt, rt, !Ht(tt)))),
        shift: tt => Dr(tt, (rt => Lr(tt, rt, !Ht(tt)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: It,
        shift: nr,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: tt => Gt(tt, Ht(tt)),
        shift: tt => Ur(tt, Ht(tt)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: tt => lt(tt, (rt => Lr(tt, rt, Ht(tt)))),
        shift: tt => Dr(tt, (rt => Lr(tt, rt, Ht(tt)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: rr,
        shift: ir,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Xr,
        shift: wr
      }, {
        mac: "Ctrl-ArrowUp",
        run: Nr,
        shift: Kr
      }, {
        key: "ArrowDown",
        run: Br,
        shift: Wr,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Qr,
        shift: hr
      }, {
        mac: "Ctrl-ArrowDown",
        run: gr,
        shift: Zr
      }, {
        key: "PageUp",
        run: Nr,
        shift: Kr
      }, {
        key: "PageDown",
        run: gr,
        shift: Zr
      }, {
        key: "Home",
        run: tt => lt(tt, (rt => Lr(tt, rt, !1))),
        shift: tt => Dr(tt, (rt => Lr(tt, rt, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Xr,
        shift: wr
      }, {
        key: "End",
        run: tt => lt(tt, (rt => Lr(tt, rt, !0))),
        shift: tt => Dr(tt, (rt => Lr(tt, rt, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Qr,
        shift: hr
      }, {
        key: "Enter",
        run: Cr,
        shift: Cr
      }, {
        key: "Mod-a",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt;
          return Bt(rt.update({
            selection: {
              anchor: 0,
              head: rt.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: br,
        shift: br,
        preventDefault: !0
      }, {
        key: "Delete",
        run: mr,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Fr,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: tt => yr(tt, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: tt => jr(tt, (rt => {
          let Bt = tt.moveToLineBoundary(rt, !1).head;
          return rt.head > Bt ? Bt : Math.max(0, rt.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: tt => jr(tt, (rt => {
          let Bt = tt.moveToLineBoundary(rt, !0).head;
          return rt.head < Bt ? Bt : Math.min(tt.state.doc.length, rt.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: vt,
        shift: xr,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: It,
        shift: nr
      }, {
        key: "Ctrl-p",
        run: rr,
        shift: ir
      }, {
        key: "Ctrl-n",
        run: Br,
        shift: Wr
      }, {
        key: "Ctrl-a",
        run: tt => lt(tt, (rt => gt.m.cursor(tt.lineBlockAt(rt.head).from, 1))),
        shift: tt => Dr(tt, (rt => gt.m.cursor(tt.lineBlockAt(rt.head).from)))
      }, {
        key: "Ctrl-e",
        run: tt => lt(tt, (rt => gt.m.cursor(tt.lineBlockAt(rt.head).to, -1))),
        shift: tt => Dr(tt, (rt => gt.m.cursor(tt.lineBlockAt(rt.head).to)))
      }, {
        key: "Ctrl-d",
        run: mr
      }, {
        key: "Ctrl-h",
        run: br
      }, {
        key: "Ctrl-k",
        run: tt => jr(tt, (rt => {
          let Bt = tt.lineBlockAt(rt.head).to;
          return rt.head < Bt ? Bt : Math.min(tt.state.doc.length, rt.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Fr
      }, {
        key: "Ctrl-o",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt;
          if (rt.readOnly) return !1;
          let kt = rt.changeByRange((tt => ({
            changes: {
              from: tt.from,
              to: tt.to,
              insert: gt.O.of(["", ""])
            },
            range: gt.m.cursor(tt.from)
          })));
          return Bt(rt.update(kt, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: tt => {
          let {
            state: rt,
            dispatch: Bt
          } = tt;
          if (rt.readOnly) return !1;
          let kt = rt.changeByRange((tt => {
            if (!tt.empty || 0 == tt.from || tt.from == rt.doc.length) return {
              range: tt
            };
            let Bt = tt.from,
              kt = rt.doc.lineAt(Bt),
              St = Bt == kt.from ? Bt - 1 : (0, gt.Z)(kt.text, Bt - kt.from, !1) + kt.from,
              Nt = Bt == kt.to ? Bt + 1 : (0, gt.Z)(kt.text, Bt - kt.from, !0) + kt.from;
            return {
              changes: {
                from: St,
                to: Nt,
                insert: rt.doc.slice(Bt, Nt).append(rt.doc.slice(St, Bt))
              },
              range: gt.m.cursor(Nt)
            }
          }));
          return !kt.changes.empty && (Bt(rt.update(kt, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: gr
      }].map((tt => ({
        mac: tt.key,
        run: tt.run,
        shift: tt.shift
      }))))),
      qr = {
        key: "Tab",
        run: ur,
        shift: Jr
      };
    var zr = Bt(54648),
      lr = Bt(54589),
      or = Bt(54654),
      er = function(tt) {
        void 0 === tt && (tt = {});
        var {
          crosshairCursor: rt = !1
        } = tt, Bt = [];
        !1 !== tt.closeBracketsKeymap && (Bt = Bt.concat(lr.e)), !1 !== tt.defaultKeymap && (Bt = Bt.concat(Ar)), !1 !== tt.searchKeymap && (Bt = Bt.concat(zr.h)), !1 !== tt.historyKeymap && (Bt = Bt.concat(At)), !1 !== tt.foldKeymap && (Bt = Bt.concat(Yt.E)), !1 !== tt.completionKeymap && (Bt = Bt.concat(lr.m)), !1 !== tt.lintKeymap && (Bt = Bt.concat(or.e));
        var kt = [];
        return !1 !== tt.lineNumbers && kt.push((0, Lt.T)()), !1 !== tt.highlightActiveLineGutter && kt.push((0, Lt.F)()), !1 !== tt.highlightSpecialChars && kt.push((0, Lt.K)()), !1 !== tt.history && kt.push(function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [wt, Qt.of(tt), Lt.h.domEventHandlers({
            beforeinput(tt, rt) {
              let Bt = "historyUndo" == tt.inputType ? Ot : "historyRedo" == tt.inputType ? jt : null;
              return !!Bt && (tt.preventDefault(), Bt(rt))
            }
          })]
        }()), !1 !== tt.foldGutter && kt.push((0, Yt.A)()), !1 !== tt.drawSelection && kt.push((0, Lt.u)()), !1 !== tt.dropCursor && kt.push((0, Lt.w)()), !1 !== tt.allowMultipleSelections && kt.push(gt.o.allowMultipleSelections.of(!0)), !1 !== tt.indentOnInput && kt.push((0, Yt.U)()), !1 !== tt.syntaxHighlighting && kt.push((0, Yt.ib)(Yt.o, {
          fallback: !0
        })), !1 !== tt.bracketMatching && kt.push((0, Yt.j)()), !1 !== tt.closeBrackets && kt.push((0, lr.h)()), !1 !== tt.autocompletion && kt.push((0, lr.c)()), !1 !== tt.rectangularSelection && kt.push((0, Lt.ab)()), !1 !== rt && kt.push((0, Lt.t)()), !1 !== tt.highlightActiveLine && kt.push((0, Lt.G)()), !1 !== tt.highlightSelectionMatches && kt.push((0, zr.e)()), tt.tabSize && "number" === typeof tt.tabSize && kt.push(Yt.$.of(" ".repeat(tt.tabSize))), kt.concat([Lt.P.of(Bt.flat())]).filter(Boolean)
      },
      Hr = Bt(54628);
    const vr = "#e5c07b",
      Ir = "#e06c75",
      Gr = "#56b6c2",
      Rr = "#ffffff",
      Er = "#abb2bf",
      tB = "#7d8799",
      rB = "#61afef",
      BB = "#98c379",
      kB = "#d19a66",
      SB = "#c678dd",
      NB = "#21252b",
      gB = "#2c313a",
      LB = "#282c34",
      YB = "#353a42",
      DB = "#3E4451",
      dB = "#528bff",
      xB = Lt.h.theme({
        "&": {
          color: Er,
          backgroundColor: LB
        },
        ".cm-content": {
          caretColor: dB
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: dB
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: DB
        },
        ".cm-panels": {
          backgroundColor: NB,
          color: Er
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
          backgroundColor: LB,
          color: tB,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: gB
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: YB
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: YB,
          borderBottomColor: YB
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: gB,
            color: Er
          }
        }
      }, {
        dark: !0
      }),
      nB = Yt.d.define([{
        tag: Hr.k.keyword,
        color: SB
      }, {
        tag: [Hr.k.name, Hr.k.deleted, Hr.k.character, Hr.k.propertyName, Hr.k.macroName],
        color: Ir
      }, {
        tag: [Hr.k.function(Hr.k.variableName), Hr.k.labelName],
        color: rB
      }, {
        tag: [Hr.k.color, Hr.k.constant(Hr.k.name), Hr.k.standard(Hr.k.name)],
        color: kB
      }, {
        tag: [Hr.k.definition(Hr.k.name), Hr.k.separator],
        color: Er
      }, {
        tag: [Hr.k.typeName, Hr.k.className, Hr.k.number, Hr.k.changed, Hr.k.annotation, Hr.k.modifier, Hr.k.self, Hr.k.namespace],
        color: vr
      }, {
        tag: [Hr.k.operator, Hr.k.operatorKeyword, Hr.k.url, Hr.k.escape, Hr.k.regexp, Hr.k.link, Hr.k.special(Hr.k.string)],
        color: Gr
      }, {
        tag: [Hr.k.meta, Hr.k.comment],
        color: tB
      }, {
        tag: Hr.k.strong,
        fontWeight: "bold"
      }, {
        tag: Hr.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: Hr.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Hr.k.link,
        color: tB,
        textDecoration: "underline"
      }, {
        tag: Hr.k.heading,
        fontWeight: "bold",
        color: Ir
      }, {
        tag: [Hr.k.atom, Hr.k.bool, Hr.k.special(Hr.k.variableName)],
        color: kB
      }, {
        tag: [Hr.k.processingInstruction, Hr.k.string, Hr.k.inserted],
        color: BB
      }, {
        tag: Hr.k.invalid,
        color: Rr
      }]),
      UB = [xB, (0, Yt.ib)(nB)];
    var MB = Lt.h.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class iB {
      constructor(tt, rt) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = rt, this.timeoutMS = rt, this.callbacks.push(tt)
      }
      kn() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var tt = this.callbacks.slice();
          this.callbacks.length = 0, tt.forEach((tt => {
            try {
              tt()
            } catch (rt) {
              console.error("TimeoutLatch callback error:", rt)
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
    class WB {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(tt) {
        this.latches.add(tt), this.start()
      }
      remove(tt) {
        this.latches.delete(tt), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((tt => {
            tt.kn(), tt.isDone && this.remove(tt)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var fB = null,
      KB = gt.b.define(),
      ZB = [];

    function XB(tt) {
      var {
        value: rt,
        selection: Bt,
        onChange: kt,
        onStatistics: St,
        onCreateEditor: Yt,
        onUpdate: Dt,
        extensions: dt = ZB,
        autoFocus: xt,
        theme: nt = "light",
        height: Ut = null,
        minHeight: Mt = null,
        maxHeight: it = null,
        width: Wt = null,
        minWidth: ft = null,
        maxWidth: Kt = null,
        placeholder: Zt = "",
        editable: Xt = !0,
        readOnly: Qt = !1,
        indentWithTab: wt = !0,
        basicSetup: ht = !0,
        root: Ot,
        initialState: jt
      } = tt, [Pt, ct] = (0, Nt.useState)(), [bt, mt] = (0, Nt.useState)(), [yt, Ft] = (0, Nt.useState)(), pt = (0, Nt.useState)((() => ({
        current: null
      })))[0], st = (0, Nt.useState)((() => ({
        current: null
      })))[0], Ct = Lt.h.theme({
        "&": {
          height: Ut,
          minHeight: Mt,
          maxHeight: it,
          width: Wt,
          minWidth: ft,
          maxWidth: Kt
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Vt = Lt.h.updateListener.of((tt => {
        if (tt.docChanged && "function" === typeof kt && !tt.transactions.some((tt => tt.annotation(KB)))) {
          pt.current ? pt.current.reset() : (pt.current = new iB((() => {
            if (st.current) {
              var tt = st.current;
              st.current = null, tt()
            }
            pt.current = null
          }), 200), ("undefined" === typeof window ? new WB : (fB || (fB = new WB), fB)).add(pt.current));
          var rt = tt.state.doc.toString();
          kt(rt, tt)
        }
        St && St((tt => ({
          line: tt.state.doc.lineAt(tt.state.selection.main.from),
          lineCount: tt.state.doc.lines,
          lineBreak: tt.state.lineBreak,
          length: tt.state.doc.length,
          readOnly: tt.state.readOnly,
          tabSize: tt.state.tabSize,
          selection: tt.state.selection,
          selectionAsSingle: tt.state.selection.asSingle().main,
          Kn: tt.state.selection.Kn,
          selectionCode: tt.state.sliceDoc(tt.state.selection.main.from, tt.state.selection.main.to),
          selections: tt.state.selection.Kn.map((rt => tt.state.sliceDoc(rt.from, rt.to))),
          selectedText: tt.state.selection.Kn.some((tt => !tt.empty))
        }))(tt))
      })), Tt = function(tt) {
        void 0 === tt && (tt = {});
        var {
          indentWithTab: rt = !0,
          editable: Bt = !0,
          readOnly: kt = !1,
          theme: St = "light",
          placeholder: Nt = "",
          basicSetup: Yt = !0
        } = tt, Dt = [];
        switch (rt && Dt.unshift(Lt.P.of([qr])), Yt && ("boolean" === typeof Yt ? Dt.unshift(er()) : Dt.unshift(er(Yt))), Nt && Dt.unshift((0, Lt.Z)(Nt)), St) {
          case "light":
            Dt.push(MB);
            break;
          case "dark":
            Dt.push(UB);
            break;
          case "none":
            break;
          default:
            Dt.push(St)
        }
        return !1 === Bt && Dt.push(Lt.h.editable.of(!1)), kt && Dt.push(gt.o.readOnly.of(!0)), [...Dt]
      }({
        theme: nt,
        editable: Xt,
        readOnly: Qt,
        placeholder: Zt,
        indentWithTab: wt,
        basicSetup: ht
      }), ut = [Vt, Ct, ...Tt];
      return Dt && "function" === typeof Dt && ut.push(Lt.h.updateListener.of(Dt)), ut = ut.concat(dt), (0, Nt.useLayoutEffect)((() => {
        if (Pt && !yt) {
          var tt = {
              doc: rt,
              selection: Bt,
              extensions: ut
            },
            kt = jt ? gt.o.fromJSON(jt.json, tt, jt.fields) : gt.o.create(tt);
          if (Ft(kt), !bt) {
            var St = new Lt.h({
              state: kt,
              parent: Pt,
              root: Ot
            });
            mt(St), Yt && Yt(St, kt)
          }
        }
        return () => {
          bt && (Ft(void 0), mt(void 0))
        }
      }), [Pt, yt]), (0, Nt.useEffect)((() => {
        tt.container && ct(tt.container)
      }), [tt.container]), (0, Nt.useEffect)((() => () => {
        bt && (bt.destroy(), mt(void 0)), pt.current && (pt.current.cancel(), pt.current = null)
      }), [bt]), (0, Nt.useEffect)((() => {
        xt && bt && bt.focus()
      }), [xt, bt]), (0, Nt.useEffect)((() => {
        bt && bt.dispatch({
          effects: gt.I.reconfigure.of(ut)
        })
      }), [nt, dt, Ut, Mt, it, Wt, ft, Kt, Zt, Xt, Qt, wt, ht, kt, Dt]), (0, Nt.useEffect)((() => {
        if (void 0 !== rt) {
          var tt = bt ? bt.state.doc.toString() : "";
          if (bt && rt !== tt) {
            var Bt = () => {
              bt && rt !== bt.state.doc.toString() && bt.dispatch({
                changes: {
                  from: 0,
                  to: bt.state.doc.toString().length,
                  insert: rt || ""
                },
                annotations: [KB.of(!0)]
              })
            };
            pt.current && !pt.current.isDone ? st.current = Bt : Bt()
          }
        }
      }), [rt, bt]), {
        state: yt,
        setState: Ft,
        view: bt,
        setView: mt,
        container: Pt,
        setContainer: ct
      }
    }
    var QB = Bt(1338),
      wB = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      hB = (0, Nt.forwardRef)(((tt, rt) => {
        var {
          className: Bt,
          value: gt = "",
          selection: Lt,
          extensions: Yt = [],
          onChange: Dt,
          onStatistics: dt,
          onCreateEditor: xt,
          onUpdate: nt,
          autoFocus: Ut,
          theme: Mt = "light",
          height: it,
          minHeight: Wt,
          maxHeight: ft,
          width: Kt,
          minWidth: Zt,
          maxWidth: Xt,
          basicSetup: Qt,
          placeholder: wt,
          indentWithTab: ht,
          editable: Ot,
          readOnly: jt,
          root: Pt,
          initialState: ct
        } = tt, bt = (0, St.c)(tt, wB), mt = (0, Nt.useRef)(null), {
          state: yt,
          view: Ft,
          container: pt,
          setContainer: st
        } = XB({
          root: Pt,
          value: gt,
          autoFocus: Ut,
          theme: Mt,
          height: it,
          minHeight: Wt,
          maxHeight: ft,
          width: Kt,
          minWidth: Zt,
          maxWidth: Xt,
          basicSetup: Qt,
          placeholder: wt,
          indentWithTab: ht,
          editable: Ot,
          readOnly: jt,
          selection: Lt,
          onChange: Dt,
          onStatistics: dt,
          onCreateEditor: xt,
          onUpdate: nt,
          extensions: Yt,
          initialState: ct
        });
        (0, Nt.useImperativeHandle)(rt, (() => ({
          editor: mt.current,
          state: yt,
          view: Ft
        })), [mt, pt, yt, Ft]);
        var Ct = (0, Nt.useCallback)((tt => {
          mt.current = tt, st(tt)
        }), [st]);
        if ("string" !== typeof gt) throw new Error("value must be typeof string but got " + typeof gt);
        var Vt = "string" === typeof Mt ? "cm-theme-" + Mt : "cm-theme";
        return (0, QB.jsx)("div", (0, kt.c)({
          ref: Ct,
          className: Vt + (Bt ? " " + Bt : "")
        }, bt))
      }));
    hB.displayName = "CodeMirror";
    const OB = hB
  },
  54618: (tt, rt, Bt) => {
    function kt() {
      var tt = arguments[0];
      "string" == typeof tt && (tt = document.createElement(tt));
      var rt = 1,
        Bt = arguments[1];
      if (Bt && "object" == typeof Bt && null == Bt.nodeType && !Array.isArray(Bt)) {
        for (var kt in Bt)
          if (Object.prototype.hasOwnProperty.call(Bt, kt)) {
            var Nt = Bt[kt];
            "string" == typeof Nt ? tt.setAttribute(kt, Nt) : null != Nt && (tt[kt] = Nt)
          } rt++
      }
      for (; rt < arguments.length; rt++) St(tt, arguments[rt]);
      return tt
    }

    function St(tt, rt) {
      if ("string" == typeof rt) tt.appendChild(document.createTextNode(rt));
      else if (null == rt);
      else if (null != rt.nodeType) tt.appendChild(rt);
      else {
        if (!Array.isArray(rt)) throw new RangeError("Unsupported child node: " + rt);
        for (var Bt = 0; Bt < rt.length; Bt++) St(tt, rt[Bt])
      }
    }
    Bt.d(rt, {
      d: () => kt
    })
  },
  54615: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt
    });
    const kt = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      St = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      Nt = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class gt {
      constructor(tt, rt) {
        this.rules = [];
        let {
          finish: Bt
        } = rt || {};

        function kt(tt) {
          return /^@/.test(tt) ? [tt] : tt.split(/,\s*/)
        }

        function St(tt, rt, Nt, gt) {
          let Lt = [],
            Yt = /^@(\w+)\b/.exec(tt[0]),
            Dt = Yt && "keyframes" == Yt[1];
          if (Yt && null == rt) return Nt.push(tt[0] + ";");
          for (let Bt in rt) {
            let gt = rt[Bt];
            if (/&/.test(Bt)) St(Bt.split(/,\s*/).map((rt => tt.map((tt => rt.replace(/&/, tt))))).reduce(((tt, rt) => tt.concat(rt))), gt, Nt);
            else if (gt && "object" == typeof gt) {
              if (!Yt) throw new RangeError("The value of a property (" + Bt + ") should be a primitive value.");
              St(kt(Bt), gt, Lt, Dt)
            } else null != gt && Lt.push(Bt.replace(/_.*/, "").replace(/[A-Z]/g, (tt => "-" + tt.toLowerCase())) + ": " + gt + ";")
          }(Lt.length || Dt) && Nt.push((!Bt || Yt || gt ? tt : tt.map(Bt)).join(", ") + " {" + Lt.join(" ") + "}")
        }
        for (let Nt in tt) St(kt(Nt), tt[Nt], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let tt = Nt[kt] || 1;
        return Nt[kt] = tt + 1, "\u037c" + tt.toString(36)
      }
      static mount(tt, rt, Bt) {
        let kt = tt[St],
          Nt = Bt && Bt.nonce;
        kt ? Nt && kt.setNonce(Nt) : kt = new Yt(tt, Nt), kt.mount(Array.isArray(rt) ? rt : [rt], tt)
      }
    }
    let Lt = new Map;
    class Yt {
      constructor(tt, rt) {
        let Bt = tt.ownerDocument || tt,
          kt = Bt.defaultView;
        if (!tt.head && tt.adoptedStyleSheets && kt.CSSStyleSheet) {
          let rt = Lt.get(Bt);
          if (rt) return tt[St] = rt;
          this.sheet = new kt.CSSStyleSheet, Lt.set(Bt, this)
        } else this.styleTag = Bt.createElement("style"), rt && this.styleTag.setAttribute("nonce", rt);
        this.modules = [], tt[St] = this
      }
      mount(tt, rt) {
        let Bt = this.sheet,
          kt = 0,
          St = 0;
        for (let Nt = 0; Nt < tt.length; Nt++) {
          let rt = tt[Nt],
            gt = this.modules.indexOf(rt);
          if (gt < St && gt > -1 && (this.modules.splice(gt, 1), St--, gt = -1), -1 == gt) {
            if (this.modules.splice(St++, 0, rt), Bt)
              for (let tt = 0; tt < rt.rules.length; tt++) Bt.insertRule(rt.rules[tt], kt++)
          } else {
            for (; St < gt;) kt += this.modules[St++].rules.length;
            kt += rt.rules.length, St++
          }
        }
        if (Bt) rt.adoptedStyleSheets.indexOf(this.sheet) < 0 && (rt.adoptedStyleSheets = [this.sheet, ...rt.adoptedStyleSheets]);
        else {
          let tt = "";
          for (let rt = 0; rt < this.modules.length; rt++) tt += this.modules[rt].getRules() + "\n";
          this.styleTag.textContent = tt;
          let Bt = rt.head || rt;
          this.styleTag.parentNode != Bt && Bt.insertBefore(this.styleTag, Bt.firstChild)
        }
      }
      setNonce(tt) {
        this.styleTag && this.styleTag.getAttribute("nonce") != tt && this.styleTag.setAttribute("nonce", tt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);