export const id = 358;
export const ids = [358];
export const modules = {
  54582: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => wm,
      f: () => Lm,
      j: () => pm,
      l: () => Jk,
      p: () => Em,
      s: () => dk,
      w: () => nm
    });
    var Qk = Gk(54586),
      hk = Gk(54588),
      ck = Gk(54607);
    class xk {
      constructor(kk, mk, Gk, Qk) {
        this.state = kk, this.pos = mk, this.explicit = Gk, this.view = Qk, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(kk) {
        let mk = (0, ck.jb)(this.state).resolveInner(this.pos, -1);
        for (; mk && kk.indexOf(mk.name) < 0;) mk = mk.parent;
        return mk ? {
          from: mk.from,
          to: this.pos,
          text: this.state.sliceDoc(mk.from, this.pos),
          type: mk.type
        } : null
      }
      matchBefore(kk) {
        let mk = this.state.doc.lineAt(this.pos),
          Gk = Math.max(mk.from, this.pos - 250),
          Qk = mk.text.slice(Gk - mk.from, this.pos - mk.from),
          hk = Qk.search(Mk(kk, !1));
        return hk < 0 ? null : {
          from: Gk + hk,
          to: this.pos,
          text: Qk.slice(hk)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(kk, mk, Gk) {
        "abort" == kk && this.abortListeners && (this.abortListeners.push(mk), Gk && Gk.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function Hk(kk) {
      let mk = Object.keys(kk).join(""),
        Gk = /\w/.test(mk);
      return Gk && (mk = mk.replace(/\w/g, "")), `[${Gk?"\\w":""}${mk.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Jk(kk) {
      let mk = kk.map((kk => "string" == typeof kk ? {
          label: kk
        } : kk)),
        [Gk, Qk] = mk.every((kk => /^\w+$/.test(kk.label))) ? [/\w*$/, /\w+$/] : function(kk) {
          let mk = Object.create(null),
            Gk = Object.create(null);
          for (let {
              label: hk
            }
            of kk) {
            mk[hk[0]] = !0;
            for (let kk = 1; kk < hk.length; kk++) Gk[hk[kk]] = !0
          }
          let Qk = Hk(mk) + Hk(Gk) + "*$";
          return [new RegExp("^" + Qk), new RegExp(Qk)]
        }(mk);
      return kk => {
        let hk = kk.matchBefore(Qk);
        return hk || kk.explicit ? {
          from: hk ? hk.from : kk.pos,
          options: mk,
          validFor: Gk
        } : null
      }
    }

    function dk(kk, mk) {
      return Gk => {
        for (let mk = (0, ck.jb)(Gk.state).resolveInner(Gk.pos, -1); mk; mk = mk.parent) {
          if (kk.indexOf(mk.name) > -1) return null;
          if (mk.type.isTop) break
        }
        return mk(Gk)
      }
    }
    class Zk {
      constructor(kk, mk, Gk, Qk) {
        this.completion = kk, this.source = mk, this.match = Gk, this.score = Qk
      }
    }

    function jk(kk) {
      return kk.selection.main.from
    }

    function Mk(kk, mk) {
      var Gk;
      let {
        source: Qk
      } = kk, hk = mk && "^" != Qk[0], ck = "$" != Qk[Qk.length - 1];
      return hk || ck ? new RegExp(`${hk?"^":""}(?:${Qk})${ck?"$":""}`, null !== (Gk = kk.flags) && void 0 !== Gk ? Gk : kk.ignoreCase ? "i" : "") : kk
    }
    const nk = Qk.b.define();

    function ek(kk, mk, Gk, hk) {
      let {
        main: ck
      } = kk.selection, xk = Gk - ck.from, Hk = hk - ck.from;
      return {
        ...kk.changeByRange((Jk => {
          if (Jk != ck && Gk != hk && kk.sliceDoc(Jk.from + xk, Jk.from + Hk) != kk.sliceDoc(Gk, hk)) return {
            range: Jk
          };
          let dk = kk.toText(mk);
          return {
            changes: {
              from: Jk.from + xk,
              to: hk == ck.from ? Jk.to : Jk.from + Hk,
              insert: dk
            },
            range: Qk.k.cursor(Jk.from + xk + dk.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const Xk = new WeakMap;

    function Uk(kk) {
      if (!Array.isArray(kk)) return kk;
      let mk = Xk.get(kk);
      return mk || Xk.set(kk, mk = Jk(kk)), mk
    }
    const gk = Qk.C.define(),
      lk = Qk.C.define();
    class pk {
      constructor(kk) {
        this.pattern = kk, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let mk = 0; mk < kk.length;) {
          let Gk = (0, Qk.O)(kk, mk),
            hk = (0, Qk.S)(Gk);
          this.chars.push(Gk);
          let ck = kk.slice(mk, mk + hk),
            xk = ck.toUpperCase();
          this.folded.push((0, Qk.O)(xk == ck ? ck.toLowerCase() : xk, 0)), mk += hk
        }
        this.astral = kk.length != this.chars.length
      }
      ret(kk, mk) {
        return this.score = kk, this.matched = mk, this
      }
      match(kk) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (kk.length < this.pattern.length) return null;
        let {
          chars: mk,
          folded: Gk,
          any: hk,
          precise: ck,
          byWord: xk
        } = this;
        if (1 == mk.length) {
          let hk = (0, Qk.O)(kk, 0),
            ck = (0, Qk.S)(hk),
            xk = ck == kk.length ? 0 : -100;
          if (hk == mk[0]);
          else {
            if (hk != Gk[0]) return null;
            xk += -200
          }
          return this.ret(xk, [0, ck])
        }
        let Hk = kk.indexOf(this.pattern);
        if (0 == Hk) return this.ret(kk.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Jk = mk.length,
          dk = 0;
        if (Hk < 0) {
          for (let ck = 0, xk = Math.min(kk.length, 200); ck < xk && dk < Jk;) {
            let xk = (0, Qk.O)(kk, ck);
            xk != mk[dk] && xk != Gk[dk] || (hk[dk++] = ck), ck += (0, Qk.S)(xk)
          }
          if (dk < Jk) return null
        }
        let Zk = 0,
          jk = 0,
          Mk = !1,
          nk = 0,
          ek = -1,
          Xk = -1,
          Uk = /[a-z]/.test(kk),
          gk = !0;
        for (let lk = 0, pk = Math.min(kk.length, 200), qk = 0; lk < pk && jk < Jk;) {
          let hk = (0, Qk.O)(kk, lk);
          Hk < 0 && (Zk < Jk && hk == mk[Zk] && (ck[Zk++] = lk), nk < Jk && (hk == mk[nk] || hk == Gk[nk] ? (0 == nk && (ek = lk), Xk = lk + 1, nk++) : nk = 0));
          let dk, pk = hk < 255 ? hk >= 48 && hk <= 57 || hk >= 97 && hk <= 122 ? 2 : hk >= 65 && hk <= 90 ? 1 : 0 : (dk = (0, Qk._)(hk)) != dk.toLowerCase() ? 1 : dk != dk.toUpperCase() ? 2 : 0;
          (!lk || 1 == pk && Uk || 0 == qk && 0 != pk) && (mk[jk] == hk || Gk[jk] == hk && (Mk = !0) ? xk[jk++] = lk : xk.length && (gk = !1)), qk = pk, lk += (0, Qk.S)(hk)
        }
        return jk == Jk && 0 == xk[0] && gk ? this.result((Mk ? -200 : 0) - 100, xk, kk) : nk == Jk && 0 == ek ? this.ret(-200 - kk.length + (Xk == kk.length ? 0 : -100), [0, Xk]) : Hk > -1 ? this.ret(-700 - kk.length, [Hk, Hk + this.pattern.length]) : nk == Jk ? this.ret(-900 - kk.length, [ek, Xk]) : jk == Jk ? this.result((Mk ? -200 : 0) - 100 - 700 + (gk ? 0 : -1100), xk, kk) : 2 == mk.length ? null : this.result((hk[0] ? -700 : 0) - 200 - 1100, hk, kk)
      }
      result(kk, mk, Gk) {
        let hk = [],
          ck = 0;
        for (let xk of mk) {
          let kk = xk + (this.astral ? (0, Qk.S)((0, Qk.O)(Gk, xk)) : 1);
          ck && hk[ck - 1] == xk ? hk[ck - 1] = kk : (hk[ck++] = xk, hk[ck++] = kk)
        }
        return this.ret(kk - Gk.length, hk)
      }
    }
    class qk {
      constructor(kk) {
        this.pattern = kk, this.matched = [], this.score = 0, this.folded = kk.toLowerCase()
      }
      match(kk) {
        if (kk.length < this.pattern.length) return null;
        let mk = kk.slice(0, this.pattern.length),
          Gk = mk == this.pattern ? 0 : mk.toLowerCase() == this.folded ? -200 : null;
        return null == Gk ? null : (this.matched = [0, mk.length], this.score = Gk + (kk.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const Ck = Qk.o.define({
      combine: kk => (0, Qk.U)(kk, {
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
        positionInfo: Pk,
        filterStrict: !1,
        compareCompletions: (kk, mk) => (kk.sortText || kk.label).localeCompare(mk.sortText || mk.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (kk, mk) => kk && mk,
        closeOnBlur: (kk, mk) => kk && mk,
        icons: (kk, mk) => kk && mk,
        tooltipClass: (kk, mk) => Gk => Rk(kk(Gk), mk(Gk)),
        optionClass: (kk, mk) => Gk => Rk(kk(Gk), mk(Gk)),
        addToOptions: (kk, mk) => kk.concat(mk),
        filterStrict: (kk, mk) => kk || mk
      })
    });

    function Rk(kk, mk) {
      return kk ? mk ? kk + " " + mk : kk : mk
    }

    function Pk(kk, mk, Gk, Qk, ck, xk) {
      let Hk, Jk, dk = kk.textDirection == hk.c.RTL,
        Zk = dk,
        jk = !1,
        Mk = "top",
        nk = mk.left - ck.left,
        ek = ck.right - mk.right,
        Xk = Qk.right - Qk.left,
        Uk = Qk.bottom - Qk.top;
      if (Zk && nk < Math.min(Xk, ek) ? Zk = !1 : !Zk && ek < Math.min(Xk, nk) && (Zk = !0), Xk <= (Zk ? nk : ek)) Hk = Math.max(ck.top, Math.min(Gk.top, ck.bottom - Uk)) - mk.top, Jk = Math.min(400, Zk ? nk : ek);
      else {
        jk = !0, Jk = Math.min(400, (dk ? mk.right : ck.right - mk.left) - 30);
        let kk = ck.bottom - mk.bottom;
        kk >= Uk || kk > mk.top ? Hk = Gk.bottom - mk.top : (Mk = "bottom", Hk = mk.bottom - Gk.top)
      }
      return {
        style: `${Mk}: ${Hk/((mk.bottom-mk.top)/xk.offsetHeight)}px; max-width: ${Jk/((mk.right-mk.left)/xk.offsetWidth)}px`,
        class: "cm-completionInfo-" + (jk ? dk ? "left-narrow" : "right-narrow" : Zk ? "left" : "right")
      }
    }
    const Lk = Qk.C.define();

    function ik(kk, mk, Gk) {
      if (kk <= Gk) return {
        from: 0,
        to: kk
      };
      if (mk < 0 && (mk = 0), mk <= kk >> 1) {
        let kk = Math.floor(mk / Gk);
        return {
          from: kk * Gk,
          to: (kk + 1) * Gk
        }
      }
      let Qk = Math.floor((kk - mk) / Gk);
      return {
        from: kk - (Qk + 1) * Gk,
        to: kk - Qk * Gk
      }
    }
    class Ik {
      constructor(kk, mk, Gk) {
        this.view = kk, this.stateField = mk, this.applyCompletion = Gk, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: kk => this.placeInfo(kk),
          key: this
        }, this.space = null, this.currentClass = "";
        let Qk = kk.state.field(mk),
          {
            options: hk,
            selected: ck
          } = Qk.open,
          xk = kk.state.facet(Ck);
        this.optionContent = function(kk) {
          let mk = kk.addToOptions.slice();
          return kk.icons && mk.push({
            render(kk) {
              let mk = document.createElement("div");
              return mk.classList.add("cm-completionIcon"), kk.type && mk.classList.add(...kk.type.split(/\s+/g).map((kk => "cm-completionIcon-" + kk))), mk.setAttribute("aria-hidden", "true"), mk
            },
            position: 20
          }), mk.push({
            render(kk, mk, Gk, Qk) {
              let hk = document.createElement("span");
              hk.className = "cm-completionLabel";
              let ck = kk.displayLabel || kk.label,
                xk = 0;
              for (let Hk = 0; Hk < Qk.length;) {
                let kk = Qk[Hk++],
                  mk = Qk[Hk++];
                kk > xk && hk.appendChild(document.createTextNode(ck.slice(xk, kk)));
                let Gk = hk.appendChild(document.createElement("span"));
                Gk.appendChild(document.createTextNode(ck.slice(kk, mk))), Gk.className = "cm-completionMatchedText", xk = mk
              }
              return xk < ck.length && hk.appendChild(document.createTextNode(ck.slice(xk))), hk
            },
            position: 50
          }, {
            render(kk) {
              if (!kk.detail) return null;
              let mk = document.createElement("span");
              return mk.className = "cm-completionDetail", mk.textContent = kk.detail, mk
            },
            position: 80
          }), mk.sort(((kk, mk) => kk.position - mk.position)).map((kk => kk.render))
        }(xk), this.optionClass = xk.optionClass, this.tooltipClass = xk.tooltipClass, this.range = ik(hk.length, ck, xk.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(kk.state), this.dom.addEventListener("mousedown", (Gk => {
          let {
            options: Qk
          } = kk.state.field(mk).open;
          for (let mk, hk = Gk.target; hk && hk != this.dom; hk = hk.parentNode)
            if ("LI" == hk.nodeName && (mk = /-(\d+)$/.exec(hk.id)) && +mk[1] < Qk.length) return this.applyCompletion(kk, Qk[+mk[1]]), void Gk.preventDefault();
          if (Gk.target == this.list) {
            let mk = this.list.classList.contains("cm-completionListIncompleteTop") && Gk.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Gk.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != mk && (kk.dispatch({
              effects: Lk.of(mk)
            }), Gk.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (mk => {
          let Gk = kk.state.field(this.stateField, !1);
          Gk && Gk.tooltip && kk.state.facet(Ck).closeOnBlur && mk.relatedTarget != kk.contentDOM && kk.dispatch({
            effects: lk.of(null)
          })
        })), this.showOptions(hk, Qk.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(kk, mk) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(kk, mk, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(kk) {
        var mk;
        let Gk = kk.state.field(this.stateField),
          Qk = kk.startState.field(this.stateField);
        if (this.updateTooltipClass(kk.state), Gk != Qk) {
          let {
            options: hk,
            selected: ck,
            disabled: xk
          } = Gk.open;
          Qk.open && Qk.open.options == hk || (this.range = ik(hk.length, ck, kk.state.facet(Ck).maxRenderedOptions), this.showOptions(hk, Gk.id)), this.updateSel(), xk != (null === (mk = Qk.open) || void 0 === mk ? void 0 : mk.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!xk)
        }
      }
      updateTooltipClass(kk) {
        let mk = this.tooltipClass(kk);
        if (mk != this.currentClass) {
          for (let kk of this.currentClass.split(" ")) kk && this.dom.classList.remove(kk);
          for (let kk of mk.split(" ")) kk && this.dom.classList.add(kk);
          this.currentClass = mk
        }
      }
      positioned(kk) {
        this.space = kk, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let kk = this.view.state.field(this.stateField),
          mk = kk.open;
        (mk.selected > -1 && mk.selected < this.range.from || mk.selected >= this.range.to) && (this.range = ik(mk.options.length, mk.selected, this.view.state.facet(Ck).maxRenderedOptions), this.showOptions(mk.options, kk.id));
        let Gk = this.updateSelectedOption(mk.selected);
        if (Gk) {
          this.destroyInfo();
          let {
            completion: Qk
          } = mk.options[mk.selected], {
            info: ck
          } = Qk;
          if (!ck) return;
          let xk = "string" === typeof ck ? document.createTextNode(ck) : ck(Qk);
          if (!xk) return;
          "then" in xk ? xk.then((mk => {
            mk && this.view.state.field(this.stateField, !1) == kk && this.addInfoPane(mk, Qk)
          })).catch((kk => (0, hk.O)(this.view.state, kk, "completion info"))) : (this.addInfoPane(xk, Qk), Gk.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(kk, mk) {
        this.destroyInfo();
        let Gk = this.info = document.createElement("div");
        if (Gk.className = "cm-tooltip cm-completionInfo", Gk.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != kk.nodeType) Gk.appendChild(kk), this.infoDestroy = null;
        else {
          let {
            dom: mk,
            destroy: Qk
          } = kk;
          Gk.appendChild(mk), this.infoDestroy = Qk || null
        }
        this.dom.appendChild(Gk), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(kk) {
        let mk = null;
        for (let Gk = this.list.firstChild, Qk = this.range.from; Gk; Gk = Gk.nextSibling, Qk++) "LI" == Gk.nodeName && Gk.id ? Qk == kk ? Gk.hasAttribute("aria-selected") || (Gk.setAttribute("aria-selected", "true"), mk = Gk) : Gk.hasAttribute("aria-selected") && (Gk.removeAttribute("aria-selected"), Gk.removeAttribute("aria-describedby")) : Qk--;
        return mk && function(kk, mk) {
          let Gk = kk.getBoundingClientRect(),
            Qk = mk.getBoundingClientRect(),
            hk = Gk.height / kk.offsetHeight;
          Qk.top < Gk.top ? kk.scrollTop -= (Gk.top - Qk.top) / hk : Qk.bottom > Gk.bottom && (kk.scrollTop += (Qk.bottom - Gk.bottom) / hk)
        }(this.list, mk), mk
      }
      measureInfo() {
        let kk = this.dom.querySelector("[aria-selected]");
        if (!kk || !this.info) return null;
        let mk = this.dom.getBoundingClientRect(),
          Gk = this.info.getBoundingClientRect(),
          Qk = kk.getBoundingClientRect(),
          hk = this.space;
        if (!hk) {
          let kk = this.dom.ownerDocument.documentElement;
          hk = {
            left: 0,
            top: 0,
            right: kk.clientWidth,
            bottom: kk.clientHeight
          }
        }
        return Qk.top > Math.min(hk.bottom, mk.bottom) - 10 || Qk.bottom < Math.max(hk.top, mk.top) + 10 ? null : this.view.state.facet(Ck).positionInfo(this.view, mk, Qk, Gk, hk, this.dom)
      }
      placeInfo(kk) {
        this.info && (kk ? (kk.style && (this.info.style.cssText = kk.style), this.info.className = "cm-tooltip cm-completionInfo " + (kk.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(kk, mk, Gk) {
        const Qk = document.createElement("ul");
        Qk.id = mk, Qk.setAttribute("role", "listbox"), Qk.setAttribute("aria-expanded", "true"), Qk.setAttribute("aria-label", this.view.state.phrase("Completions")), Qk.addEventListener("mousedown", (kk => {
          kk.target == Qk && kk.preventDefault()
        }));
        let hk = null;
        for (let ck = Gk.from; ck < Gk.to; ck++) {
          let {
            completion: xk,
            match: Hk
          } = kk[ck], {
            section: Jk
          } = xk;
          if (Jk) {
            let kk = "string" == typeof Jk ? Jk : Jk.name;
            if (kk != hk && (ck > Gk.from || 0 == Gk.from))
              if (hk = kk, "string" != typeof Jk && Jk.header) Qk.appendChild(Jk.header(Jk));
              else {
                Qk.appendChild(document.createElement("completion-section")).textContent = kk
              }
          }
          const dk = Qk.appendChild(document.createElement("li"));
          dk.id = mk + "-" + ck, dk.setAttribute("role", "option");
          let Zk = this.optionClass(xk);
          Zk && (dk.className = Zk);
          for (let kk of this.optionContent) {
            let mk = kk(xk, this.view.state, this.view, Hk);
            mk && dk.appendChild(mk)
          }
        }
        return Gk.from && Qk.classList.add("cm-completionListIncompleteTop"), Gk.to < kk.length && Qk.classList.add("cm-completionListIncompleteBottom"), Qk
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function Tk(kk, mk) {
      return Gk => new Ik(Gk, kk, mk)
    }

    function vk(kk) {
      return 100 * (kk.boost || 0) + (kk.apply ? 10 : 0) + (kk.info ? 5 : 0) + (kk.type ? 1 : 0)
    }
    class Sk {
      constructor(kk, mk, Gk, Qk, hk, ck) {
        this.options = kk, this.attrs = mk, this.tooltip = Gk, this.timestamp = Qk, this.selected = hk, this.disabled = ck
      }
      setSelected(kk, mk) {
        return kk == this.selected || kk >= this.options.length ? this : new Sk(this.options, wk(mk, kk), this.tooltip, this.timestamp, kk, this.disabled)
      }
      static build(kk, mk, Gk, Qk, hk, ck) {
        if (Qk && !ck && kk.some((kk => kk.isPending))) return Qk.setDisabled();
        let xk = function(kk, mk) {
          let Gk = [],
            Qk = null,
            hk = null,
            ck = kk => {
              Gk.push(kk);
              let {
                section: mk
              } = kk.completion;
              if (mk) {
                Qk || (Qk = []);
                let kk = "string" == typeof mk ? mk : mk.name;
                Qk.some((mk => mk.name == kk)) || Qk.push("string" == typeof mk ? {
                  name: kk
                } : mk)
              }
            },
            xk = mk.facet(Ck);
          for (let jk of kk)
            if (jk.hasResult()) {
              let kk = jk.result.getMatch;
              if (!1 === jk.result.filter)
                for (let mk of jk.result.options) ck(new Zk(mk, jk.source, kk ? kk(mk) : [], 1e9 - Gk.length));
              else {
                let Gk, Qk = mk.sliceDoc(jk.from, jk.to),
                  Hk = xk.filterStrict ? new qk(Qk) : new pk(Qk);
                for (let mk of jk.result.options)
                  if (Gk = Hk.match(mk.label)) {
                    let Qk = mk.displayLabel ? kk ? kk(mk, Gk.matched) : [] : Gk.matched,
                      xk = Gk.score + (mk.boost || 0);
                    if (ck(new Zk(mk, jk.source, Qk, xk)), "object" == typeof mk.section && "dynamic" === mk.section.rank) {
                      let {
                        name: kk
                      } = mk.section;
                      hk || (hk = Object.create(null)), hk[kk] = Math.max(xk, hk[kk] || -1e9)
                    }
                  }
              }
            } if (Qk) {
            let kk = Object.create(null),
              mk = 0,
              ck = (kk, mk) => ("dynamic" === kk.rank && "dynamic" === mk.rank ? hk[mk.name] - hk[kk.name] : 0) || ("number" == typeof kk.rank ? kk.rank : 1e9) - ("number" == typeof mk.rank ? mk.rank : 1e9) || (kk.name < mk.name ? -1 : 1);
            for (let Gk of Qk.sort(ck)) mk -= 1e5, kk[Gk.name] = mk;
            for (let Qk of Gk) {
              let {
                section: mk
              } = Qk.completion;
              mk && (Qk.score += kk["string" == typeof mk ? mk : mk.name])
            }
          }
          let Hk = [],
            Jk = null,
            dk = xk.compareCompletions;
          for (let Zk of Gk.sort(((kk, mk) => mk.score - kk.score || dk(kk.completion, mk.completion)))) {
            let kk = Zk.completion;
            !Jk || Jk.label != kk.label || Jk.detail != kk.detail || null != Jk.type && null != kk.type && Jk.type != kk.type || Jk.apply != kk.apply || Jk.boost != kk.boost ? Hk.push(Zk) : vk(Zk.completion) > vk(Jk) && (Hk[Hk.length - 1] = Zk), Jk = Zk.completion
          }
          return Hk
        }(kk, mk);
        if (!xk.length) return Qk && kk.some((kk => kk.isPending)) ? Qk.setDisabled() : null;
        let Hk = mk.facet(Ck).selectOnOpen ? 0 : -1;
        if (Qk && Qk.selected != Hk && -1 != Qk.selected) {
          let kk = Qk.options[Qk.selected].completion;
          for (let mk = 0; mk < xk.length; mk++)
            if (xk[mk].completion == kk) {
              Hk = mk;
              break
            }
        }
        return new Sk(xk, wk(Gk, Hk), {
          pos: kk.reduce(((kk, mk) => mk.hasResult() ? Math.min(kk, mk.from) : kk), 1e8),
          create: Nk,
          above: hk.aboveCursor
        }, Qk ? Qk.timestamp : Date.now(), Hk, !1)
      }
      map(kk) {
        return new Sk(this.options, this.attrs, {
          ...this.tooltip,
          pos: kk.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Sk(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class uk {
      constructor(kk, mk, Gk) {
        this.active = kk, this.id = mk, this.open = Gk
      }
      static start() {
        return new uk(Ek, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(kk) {
        let {
          state: mk
        } = kk, Gk = mk.facet(Ck), Qk = (Gk.override || mk.languageDataAt("autocomplete", jk(mk)).map(Uk)).map((mk => (this.active.find((kk => kk.source == mk)) || new Ok(mk, this.active.some((kk => 0 != kk.state)) ? 1 : 0)).update(kk, Gk)));
        Qk.length == this.active.length && Qk.every(((kk, mk) => kk == this.active[mk])) && (Qk = this.active);
        let hk = this.open,
          ck = kk.effects.some((kk => kk.is(bk)));
        hk && kk.docChanged && (hk = hk.map(kk.changes)), kk.selection || Qk.some((mk => mk.hasResult() && kk.changes.touchesRange(mk.from, mk.to))) || ! function(kk, mk) {
          if (kk == mk) return !0;
          for (let Gk = 0, Qk = 0;;) {
            for (; Gk < kk.length && !kk[Gk].hasResult();) Gk++;
            for (; Qk < mk.length && !mk[Qk].hasResult();) Qk++;
            let hk = Gk == kk.length,
              ck = Qk == mk.length;
            if (hk || ck) return hk == ck;
            if (kk[Gk++].result != mk[Qk++].result) return !1
          }
        }(Qk, this.active) || ck ? hk = Sk.build(Qk, mk, this.id, hk, Gk, ck) : hk && hk.disabled && !Qk.some((kk => kk.isPending)) && (hk = null), !hk && Qk.every((kk => !kk.isPending)) && Qk.some((kk => kk.hasResult())) && (Qk = Qk.map((kk => kk.hasResult() ? new Ok(kk.source, 0) : kk)));
        for (let xk of kk.effects) xk.is(Lk) && (hk = hk && hk.setSelected(xk.value, this.id));
        return Qk == this.active && hk == this.open ? this : new uk(Qk, this.id, hk)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Dk : ak
      }
    }
    const Dk = {
        "aria-autocomplete": "list"
      },
      ak = {};

    function wk(kk, mk) {
      let Gk = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": kk
      };
      return mk > -1 && (Gk["aria-activedescendant"] = kk + "-" + mk), Gk
    }
    const Ek = [];

    function Yk(kk, mk) {
      if (kk.isUserEvent("input.complete")) {
        let Gk = kk.annotation(nk);
        if (Gk && mk.activateOnCompletion(Gk)) return 12
      }
      let Gk = kk.isUserEvent("input.type");
      return Gk && mk.activateOnTyping ? 5 : Gk ? 1 : kk.isUserEvent("delete.backward") ? 2 : kk.selection ? 8 : kk.docChanged ? 16 : 0
    }
    class Ok {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = kk, this.state = mk, this.explicit = Gk
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(kk, mk) {
        let Gk = Yk(kk, mk),
          Qk = this;
        (8 & Gk || 16 & Gk && this.touches(kk)) && (Qk = new Ok(Qk.source, 0)), 4 & Gk && 0 == Qk.state && (Qk = new Ok(this.source, 1)), Qk = Qk.updateFor(kk, Gk);
        for (let hk of kk.effects)
          if (hk.is(gk)) Qk = new Ok(Qk.source, 1, hk.value);
          else if (hk.is(lk)) Qk = new Ok(Qk.source, 0);
        else if (hk.is(bk))
          for (let kk of hk.value) kk.source == Qk.source && (Qk = kk);
        return Qk
      }
      updateFor(kk, mk) {
        return this.map(kk.changes)
      }
      map(kk) {
        return this
      }
      touches(kk) {
        return kk.changes.touchesRange(jk(kk.state))
      }
    }
    class Kk extends Ok {
      constructor(kk, mk, Gk, Qk, hk, ck) {
        super(kk, 3, mk), this.limit = Gk, this.result = Qk, this.from = hk, this.to = ck
      }
      hasResult() {
        return !0
      }
      updateFor(kk, mk) {
        var Gk;
        if (!(3 & mk)) return this.map(kk.changes);
        let Qk = this.result;
        Qk.map && !kk.changes.empty && (Qk = Qk.map(Qk, kk.changes));
        let hk = kk.changes.mapPos(this.from),
          ck = kk.changes.mapPos(this.to, 1),
          Hk = jk(kk.state);
        if (Hk > ck || !Qk || 2 & mk && (jk(kk.startState) == this.from || Hk < this.limit)) return new Ok(this.source, 4 & mk ? 1 : 0);
        let Jk = kk.changes.mapPos(this.limit);
        return function(kk, mk, Gk, Qk) {
          if (!kk) return !1;
          let hk = mk.sliceDoc(Gk, Qk);
          return "function" == typeof kk ? kk(hk, Gk, Qk, mk) : Mk(kk, !0).test(hk)
        }(Qk.validFor, kk.state, hk, ck) ? new Kk(this.source, this.explicit, Jk, Qk, hk, ck) : Qk.update && (Qk = Qk.update(Qk, hk, ck, new xk(kk.state, Hk, !1))) ? new Kk(this.source, this.explicit, Jk, Qk, Qk.from, null !== (Gk = Qk.to) && void 0 !== Gk ? Gk : jk(kk.state)) : new Ok(this.source, 1, this.explicit)
      }
      map(kk) {
        if (kk.empty) return this;
        return (this.result.map ? this.result.map(this.result, kk) : this.result) ? new Kk(this.source, this.explicit, kk.mapPos(this.limit), this.result, kk.mapPos(this.from), kk.mapPos(this.to, 1)) : new Ok(this.source, 0)
      }
      touches(kk) {
        return kk.changes.touchesRange(this.from, this.to)
      }
    }
    const bk = Qk.C.define({
        map: (kk, mk) => kk.map((kk => kk.map(mk)))
      }),
      tk = Qk.G.define({
        create: () => uk.start(),
        update: (kk, mk) => kk.update(mk),
        provide: kk => [hk.Z.from(kk, (kk => kk.tooltip)), hk.d.contentAttributes.from(kk, (kk => kk.attrs))]
      });

    function Bk(kk, mk) {
      const Gk = mk.completion.apply || mk.completion.label;
      let Qk = kk.state.field(tk).active.find((kk => kk.source == mk.source));
      return Qk instanceof Kk && ("string" == typeof Gk ? kk.dispatch({
        ...ek(kk.state, Gk, Qk.from, Qk.to),
        annotations: nk.of(mk.completion)
      }) : Gk(kk, mk.completion, Qk.from, Qk.to), !0)
    }
    const Nk = Tk(tk, Bk);

    function Wk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Gk => {
        let Qk = Gk.state.field(tk, !1);
        if (!Qk || !Qk.open || Qk.open.disabled || Date.now() - Qk.open.timestamp < Gk.state.facet(Ck).interactionDelay) return !1;
        let ck, xk = 1;
        "page" == mk && (ck = (0, hk.v)(Gk, Qk.open.tooltip)) && (xk = Math.max(2, Math.floor(ck.dom.offsetHeight / ck.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: Hk
        } = Qk.open.options, Jk = Qk.open.selected > -1 ? Qk.open.selected + xk * (kk ? 1 : -1) : kk ? 0 : Hk - 1;
        return Jk < 0 ? Jk = "page" == mk ? 0 : Hk - 1 : Jk >= Hk && (Jk = "page" == mk ? Hk - 1 : 0), Gk.dispatch({
          effects: Lk.of(Jk)
        }), !0
      }
    }
    const Vk = kk => !!kk.state.field(tk, !1) && (kk.dispatch({
      effects: gk.of(!0)
    }), !0);
    class zk {
      constructor(kk, mk) {
        this.active = kk, this.context = mk, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Ak = hk.h.fromClass(class {
        constructor(kk) {
          this.view = kk, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let mk of kk.state.field(tk).active) mk.isPending && this.startQuery(mk)
        }
        update(kk) {
          let mk = kk.state.field(tk),
            Gk = kk.state.facet(Ck);
          if (!kk.selectionSet && !kk.docChanged && kk.startState.field(tk) == mk) return;
          let Qk = kk.transactions.some((kk => {
            let mk = Yk(kk, Gk);
            return 8 & mk || (kk.selection || kk.docChanged) && !(3 & mk)
          }));
          for (let Hk = 0; Hk < this.running.length; Hk++) {
            let mk = this.running[Hk];
            if (Qk || mk.context.abortOnDocChange && kk.docChanged || mk.updates.length + kk.transactions.length > 50 && Date.now() - mk.time > 1e3) {
              for (let kk of mk.context.abortListeners) try {
                kk()
              } catch (xk) {
                (0, hk.O)(this.view.state, xk)
              }
              mk.context.abortListeners = null, this.running.splice(Hk--, 1)
            } else mk.updates.push(...kk.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), kk.transactions.some((kk => kk.effects.some((kk => kk.is(gk))))) && (this.pendingStart = !0);
          let ck = this.pendingStart ? 50 : Gk.activateOnTypingDelay;
          if (this.debounceUpdate = mk.active.some((kk => kk.isPending && !this.running.some((mk => mk.active.source == kk.source)))) ? setTimeout((() => this.startUpdate()), ck) : -1, 0 != this.composing)
            for (let hk of kk.transactions) hk.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && hk.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: kk
          } = this.view, mk = kk.field(tk);
          for (let Gk of mk.active) Gk.isPending && !this.running.some((kk => kk.active.source == Gk.source)) && this.startQuery(Gk);
          this.running.length && mk.open && mk.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Ck).updateSyncTime))
        }
        startQuery(kk) {
          let {
            state: mk
          } = this.view, Gk = jk(mk), Qk = new xk(mk, Gk, kk.explicit, this.view), ck = new zk(kk, Qk);
          this.running.push(ck), Promise.resolve(kk.source(Qk)).then((kk => {
            ck.context.aborted || (ck.done = kk || null, this.scheduleAccept())
          }), (kk => {
            this.view.dispatch({
              effects: lk.of(null)
            }), (0, hk.O)(this.view.state, kk)
          }))
        }
        scheduleAccept() {
          this.running.every((kk => void 0 !== kk.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(Ck).updateSyncTime))
        }
        accept() {
          var kk;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let mk = [],
            Gk = this.view.state.facet(Ck),
            Qk = this.view.state.field(tk);
          for (let hk = 0; hk < this.running.length; hk++) {
            let ck = this.running[hk];
            if (void 0 === ck.done) continue;
            if (this.running.splice(hk--, 1), ck.done) {
              let Qk = jk(ck.updates.length ? ck.updates[0].startState : this.view.state),
                hk = Math.min(Qk, ck.done.from + (ck.active.explicit ? 0 : 1)),
                xk = new Kk(ck.active.source, ck.active.explicit, hk, ck.done, ck.done.from, null !== (kk = ck.done.to) && void 0 !== kk ? kk : Qk);
              for (let kk of ck.updates) xk = xk.update(kk, Gk);
              if (xk.hasResult()) {
                mk.push(xk);
                continue
              }
            }
            let xk = Qk.active.find((kk => kk.source == ck.active.source));
            if (xk && xk.isPending)
              if (null == ck.done) {
                let kk = new Ok(ck.active.source, 0);
                for (let mk of ck.updates) kk = kk.update(mk, Gk);
                kk.isPending || mk.push(kk)
              } else this.startQuery(xk)
          }(mk.length || Qk.open && Qk.open.disabled) && this.view.dispatch({
            effects: bk.of(mk)
          })
        }
      }, {
        eventHandlers: {
          blur(kk) {
            let mk = this.view.state.field(tk, !1);
            if (mk && mk.tooltip && this.view.state.facet(Ck).closeOnBlur) {
              let Gk = mk.open && (0, hk.v)(this.view, mk.open.tooltip);
              Gk && Gk.dom.contains(kk.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: lk.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: gk.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      yk = "object" == typeof navigator && /Win/.test(navigator.platform),
      Fk = Qk.q.highest(hk.d.domEventHandlers({
        keydown(kk, mk) {
          let Gk = mk.state.field(tk, !1);
          if (!Gk || !Gk.open || Gk.open.disabled || Gk.open.selected < 0 || kk.key.length > 1 || kk.ctrlKey && (!yk || !kk.altKey) || kk.metaKey) return !1;
          let Qk = Gk.open.options[Gk.open.selected],
            hk = Gk.active.find((kk => kk.source == Qk.source)),
            ck = Qk.completion.commitCharacters || hk.result.commitCharacters;
          return ck && ck.indexOf(kk.key) > -1 && Bk(mk, Qk), !1
        }
      })),
      fk = hk.d.baseTheme({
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
    class rk {
      constructor(kk, mk, Gk, Qk) {
        this.field = kk, this.line = mk, this.from = Gk, this.to = Qk
      }
    }
    class sk {
      constructor(kk, mk, Gk) {
        this.field = kk, this.from = mk, this.to = Gk
      }
      map(kk) {
        let mk = kk.mapPos(this.from, -1, Qk.p.TrackDel),
          Gk = kk.mapPos(this.to, 1, Qk.p.TrackDel);
        return null == mk || null == Gk ? null : new sk(this.field, mk, Gk)
      }
    }
    class km {
      constructor(kk, mk) {
        this.lines = kk, this.fieldPositions = mk
      }
      instantiate(kk, mk) {
        let Gk = [],
          Qk = [mk],
          hk = kk.doc.lineAt(mk),
          xk = /^\s*/.exec(hk.text)[0];
        for (let Jk of this.lines) {
          if (Gk.length) {
            let Gk = xk,
              hk = /^\t*/.exec(Jk)[0].length;
            for (let mk = 0; mk < hk; mk++) Gk += kk.facet(ck.Z);
            Qk.push(mk + Gk.length - hk), Jk = Gk + Jk.slice(hk)
          }
          Gk.push(Jk), mk += Jk.length + 1
        }
        let Hk = this.fieldPositions.map((kk => new sk(kk.field, Qk[kk.line] + kk.from, Qk[kk.line] + kk.to)));
        return {
          text: Gk,
          RM: Hk
        }
      }
      static parse(kk) {
        let mk, Gk = [],
          Qk = [],
          hk = [];
        for (let ck of kk.split(/\r\n?|\n/)) {
          for (; mk = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(ck);) {
            let kk = mk[1] ? +mk[1] : null,
              xk = mk[2] || mk[3] || "",
              Hk = -1,
              Jk = xk.replace(/\\[{}]/g, (kk => kk[1]));
            for (let mk = 0; mk < Gk.length; mk++)(null != kk ? Gk[mk].seq == kk : Jk && Gk[mk].name == Jk) && (Hk = mk);
            if (Hk < 0) {
              let mk = 0;
              for (; mk < Gk.length && (null == kk || null != Gk[mk].seq && Gk[mk].seq < kk);) mk++;
              Gk.splice(mk, 0, {
                seq: kk,
                name: Jk
              }), Hk = mk;
              for (let kk of hk) kk.field >= Hk && kk.field++
            }
            for (let Gk of hk)
              if (Gk.line == Qk.length && Gk.from > mk.index) {
                let kk = mk[2] ? 3 + (mk[1] || "").length : 2;
                Gk.from -= kk, Gk.to -= kk
              } hk.push(new rk(Hk, Qk.length, mk.index, mk.index + Jk.length)), ck = ck.slice(0, mk.index) + xk + ck.slice(mk.index + mk[0].length)
          }
          ck = ck.replace(/\\([{}])/g, ((kk, mk, Gk) => {
            for (let ck of hk) ck.line == Qk.length && ck.from > Gk && (ck.from--, ck.to--);
            return mk
          })), Qk.push(ck)
        }
        return new km(Qk, hk)
      }
    }
    let mm = hk.b.widget({
        widget: new class extends hk.k {
          toDOM() {
            let kk = document.createElement("span");
            return kk.className = "cm-snippetFieldPosition", kk
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      Gm = hk.b.mark({
        class: "cm-snippetField"
      });
    class Qm {
      constructor(kk, mk) {
        this.RM = kk, this.active = mk, this.deco = hk.b.set(kk.map((kk => (kk.from == kk.to ? mm : Gm).range(kk.from, kk.to))), !0)
      }
      map(kk) {
        let mk = [];
        for (let Gk of this.RM) {
          let Qk = Gk.map(kk);
          if (!Qk) return null;
          mk.push(Qk)
        }
        return new Qm(mk, this.active)
      }
      selectionInsideField(kk) {
        return kk.RM.every((kk => this.RM.some((mk => mk.field == this.active && mk.from <= kk.from && mk.to >= kk.to))))
      }
    }
    const hm = Qk.C.define({
        map: (kk, mk) => kk && kk.map(mk)
      }),
      cm = Qk.C.define(),
      xm = Qk.G.define({
        create: () => null,
        update(kk, mk) {
          for (let Gk of mk.effects) {
            if (Gk.is(hm)) return Gk.value;
            if (Gk.is(cm) && kk) return new Qm(kk.RM, Gk.value)
          }
          return kk && mk.docChanged && (kk = kk.map(mk.changes)), kk && mk.selection && !kk.selectionInsideField(mk.selection) && (kk = null), kk
        },
        provide: kk => hk.d.uG.from(kk, (kk => kk ? kk.deco : hk.b.none))
      });

    function Hm(kk, mk) {
      return Qk.k.create(kk.filter((kk => kk.field == mk)).map((kk => Qk.k.range(kk.from, kk.to))))
    }

    function Jm(kk) {
      let mk = km.parse(kk);
      return (kk, Gk, hk, ck) => {
        let {
          text: xk,
          RM: Hk
        } = mk.instantiate(kk.state, hk), {
          main: Jk
        } = kk.state.selection, dk = {
          changes: {
            from: hk,
            to: ck == Jk.from ? Jk.to : ck,
            insert: Qk.K.of(xk)
          },
          scrollIntoView: !0,
          annotations: Gk ? [nk.of(Gk), Qk.L.userEvent.of("input.complete")] : void 0
        };
        if (Hk.length && (dk.selection = Hm(Hk, 0)), Hk.some((kk => kk.field > 0))) {
          let mk = new Qm(Hk, 0),
            Gk = dk.effects = [hm.of(mk)];
          void 0 === kk.state.field(xm, !1) && Gk.push(Qk.C.appendConfig.of([xm, Mm, em, fk]))
        }
        kk.dispatch(kk.state.update(dk))
      }
    }

    function dm(kk) {
      return mk => {
        let {
          state: Gk,
          dispatch: Qk
        } = mk, hk = Gk.field(xm, !1);
        if (!hk || kk < 0 && 0 == hk.active) return !1;
        let ck = hk.active + kk,
          xk = kk > 0 && !hk.RM.some((mk => mk.field == ck + kk));
        return Qk(Gk.update({
          selection: Hm(hk.RM, ck),
          effects: hm.of(xk ? null : new Qm(hk.RM, ck)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Zm = [{
        key: "Tab",
        run: dm(1),
        shift: dm(-1)
      }, {
        key: "Escape",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk;
          return !!mk.field(xm, !1) && (Gk(mk.update({
            effects: hm.of(null)
          })), !0)
        }
      }],
      jm = Qk.o.define({
        combine: kk => kk.length ? kk[0] : Zm
      }),
      Mm = Qk.q.highest(hk.I.compute([jm], (kk => kk.facet(jm))));

    function nm(kk, mk) {
      return {
        ...mk,
        apply: Jm(kk)
      }
    }
    const em = hk.d.domEventHandlers({
      mousedown(kk, mk) {
        let Gk, Qk = mk.state.field(xm, !1);
        if (!Qk || null == (Gk = mk.posAtCoords({
            x: kk.clientX,
            y: kk.clientY
          }))) return !1;
        let hk = Qk.RM.find((kk => kk.from <= Gk && kk.to >= Gk));
        return !(!hk || hk.field == Qk.active) && (mk.dispatch({
          selection: Hm(Qk.RM, hk.field),
          effects: hm.of(Qk.RM.some((kk => kk.field > hk.field)) ? new Qm(Qk.RM, hk.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Xm = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      Um = Qk.C.define({
        map(kk, mk) {
          let Gk = mk.mapPos(kk, -1, Qk.p.TrackAfter);
          return null == Gk ? void 0 : Gk
        }
      }),
      gm = new class extends Qk.y {};
    gm.startSide = 1, gm.endSide = -1;
    const lm = Qk.G.define({
      create: () => Qk.w.empty,
      update(kk, mk) {
        if (kk = kk.map(mk.changes), mk.selection) {
          let Gk = mk.state.doc.lineAt(mk.selection.main.head);
          kk = kk.update({
            filter: kk => kk >= Gk.from && kk <= Gk.to
          })
        }
        for (let Gk of mk.effects) Gk.is(Um) && (kk = kk.update({
          add: [gm.range(Gk.value, Gk.value + 1)]
        }));
        return kk
      }
    });

    function pm() {
      return [Pm, lm]
    }
    const qm = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Cm(kk) {
      for (let mk = 0; mk < 16; mk += 2)
        if (qm.charCodeAt(mk) == kk) return qm.charAt(mk + 1);
      return (0, Qk._)(kk < 128 ? kk : kk + 1)
    }

    function om(kk, mk) {
      return kk.languageDataAt("closeBrackets", mk)[0] || Xm
    }
    const Rm = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Pm = hk.d.inputHandler.of(((kk, mk, Gk, hk) => {
        if ((Rm ? kk.composing : kk.compositionStarted) || kk.state.readOnly) return !1;
        let ck = kk.state.selection.main;
        if (hk.length > 2 || 2 == hk.length && 1 == (0, Qk.S)((0, Qk.O)(hk, 0)) || mk != ck.from || Gk != ck.to) return !1;
        let xk = function(kk, mk) {
          let Gk = om(kk, kk.selection.main.head),
            hk = Gk.brackets || Xm.brackets;
          for (let ck of hk) {
            let xk = Cm((0, Qk.O)(ck, 0));
            if (mk == ck) return xk == ck ? um(kk, ck, hk.indexOf(ck + ck + ck) > -1, Gk) : Tm(kk, ck, xk, Gk.before || Xm.before);
            if (mk == xk && im(kk, kk.selection.main.from)) return Sm(kk, ck, xk)
          }
          return null
        }(kk.state, hk);
        return !!xk && (kk.dispatch(xk), !0)
      })),
      Lm = [{
        key: "Backspace",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk;
          if (mk.readOnly) return !1;
          let hk = om(mk, mk.selection.main.head).brackets || Xm.brackets,
            ck = null,
            xk = mk.changeByRange((kk => {
              if (kk.empty) {
                let Gk = function(kk, mk) {
                  let Gk = kk.sliceString(mk - 2, mk);
                  return (0, Qk.S)((0, Qk.O)(Gk, 0)) == Gk.length ? Gk : Gk.slice(1)
                }(mk.doc, kk.head);
                for (let ck of hk)
                  if (ck == Gk && Im(mk.doc, kk.head) == Cm((0, Qk.O)(ck, 0))) return {
                    changes: {
                      from: kk.head - ck.length,
                      to: kk.head + ck.length
                    },
                    range: Qk.k.cursor(kk.head - ck.length)
                  }
              }
              return {
                range: ck = kk
              }
            }));
          return ck || Gk(mk.update(xk, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !ck
        }
      }];

    function im(kk, mk) {
      let Gk = !1;
      return kk.field(lm).between(0, kk.doc.length, (kk => {
        kk == mk && (Gk = !0)
      })), Gk
    }

    function Im(kk, mk) {
      let Gk = kk.sliceString(mk, mk + 2);
      return Gk.slice(0, (0, Qk.S)((0, Qk.O)(Gk, 0)))
    }

    function Tm(kk, mk, Gk, hk) {
      let ck = null,
        xk = kk.changeByRange((xk => {
          if (!xk.empty) return {
            changes: [{
              insert: mk,
              from: xk.from
            }, {
              insert: Gk,
              from: xk.to
            }],
            effects: Um.of(xk.to + mk.length),
            range: Qk.k.range(xk.anchor + mk.length, xk.head + mk.length)
          };
          let Hk = Im(kk.doc, xk.head);
          return !Hk || /\s/.test(Hk) || hk.indexOf(Hk) > -1 ? {
            changes: {
              insert: mk + Gk,
              from: xk.head
            },
            effects: Um.of(xk.head + mk.length),
            range: Qk.k.cursor(xk.head + mk.length)
          } : {
            range: ck = xk
          }
        }));
      return ck ? null : kk.update(xk, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Sm(kk, mk, Gk) {
      let hk = null,
        ck = kk.changeByRange((mk => mk.empty && Im(kk.doc, mk.head) == Gk ? {
          changes: {
            from: mk.head,
            to: mk.head + Gk.length,
            insert: Gk
          },
          range: Qk.k.cursor(mk.head + Gk.length)
        } : hk = {
          range: mk
        }));
      return hk ? null : kk.update(ck, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function um(kk, mk, Gk, hk) {
      let xk = hk.stringPrefixes || Xm.stringPrefixes,
        Hk = null,
        Jk = kk.changeByRange((hk => {
          if (!hk.empty) return {
            changes: [{
              insert: mk,
              from: hk.from
            }, {
              insert: mk,
              from: hk.to
            }],
            effects: Um.of(hk.to + mk.length),
            range: Qk.k.range(hk.anchor + mk.length, hk.head + mk.length)
          };
          let Jk, dk = hk.head,
            Zk = Im(kk.doc, dk);
          if (Zk == mk) {
            if (Dm(kk, dk)) return {
              changes: {
                insert: mk + mk,
                from: dk
              },
              effects: Um.of(dk + mk.length),
              range: Qk.k.cursor(dk + mk.length)
            };
            if (im(kk, dk)) {
              let hk = Gk && kk.sliceDoc(dk, dk + 3 * mk.length) == mk + mk + mk ? mk + mk + mk : mk;
              return {
                changes: {
                  from: dk,
                  to: dk + hk.length,
                  insert: hk
                },
                range: Qk.k.cursor(dk + hk.length)
              }
            }
          } else {
            if (Gk && kk.sliceDoc(dk - 2 * mk.length, dk) == mk + mk && (Jk = am(kk, dk - 2 * mk.length, xk)) > -1 && Dm(kk, Jk)) return {
              changes: {
                insert: mk + mk + mk + mk,
                from: dk
              },
              effects: Um.of(dk + mk.length),
              range: Qk.k.cursor(dk + mk.length)
            };
            if (kk.charCategorizer(dk)(Zk) != Qk.g.Word && am(kk, dk, xk) > -1 && ! function(kk, mk, Gk, Qk) {
                let hk = (0, ck.jb)(kk).resolveInner(mk, -1),
                  xk = Qk.reduce(((kk, mk) => Math.max(kk, mk.length)), 0);
                for (let ck = 0; ck < 5; ck++) {
                  let ck = kk.sliceDoc(hk.from, Math.min(hk.to, hk.from + Gk.length + xk)),
                    Hk = ck.indexOf(Gk);
                  if (!Hk || Hk > -1 && Qk.indexOf(ck.slice(0, Hk)) > -1) {
                    let mk = hk.firstChild;
                    for (; mk && mk.from == hk.from && mk.to - mk.from > Gk.length + Hk;) {
                      if (kk.sliceDoc(mk.to - Gk.length, mk.to) == Gk) return !1;
                      mk = mk.firstChild
                    }
                    return !0
                  }
                  let Jk = hk.to == mk && hk.parent;
                  if (!Jk) break;
                  hk = Jk
                }
                return !1
              }(kk, dk, mk, xk)) return {
              changes: {
                insert: mk + mk,
                from: dk
              },
              effects: Um.of(dk + mk.length),
              range: Qk.k.cursor(dk + mk.length)
            }
          }
          return {
            range: Hk = hk
          }
        }));
      return Hk ? null : kk.update(Jk, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Dm(kk, mk) {
      let Gk = (0, ck.jb)(kk).resolveInner(mk + 1);
      return Gk.parent && Gk.from == mk
    }

    function am(kk, mk, Gk) {
      let hk = kk.charCategorizer(mk);
      if (hk(kk.sliceDoc(mk - 1, mk)) != Qk.g.Word) return mk;
      for (let ck of Gk) {
        let Gk = mk - ck.length;
        if (kk.sliceDoc(Gk, mk) == ck && hk(kk.sliceDoc(Gk - 1, Gk)) != Qk.g.Word) return Gk
      }
      return -1
    }

    function wm() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Fk, tk, Ck.of(kk), Ak, Ym, fk]
    }
    const Em = [{
        key: "Ctrl-Space",
        run: Vk
      }, {
        mac: "Alt-`",
        run: Vk
      }, {
        mac: "Alt-i",
        run: Vk
      }, {
        key: "Escape",
        run: kk => {
          let mk = kk.state.field(tk, !1);
          return !(!mk || !mk.active.some((kk => 0 != kk.state))) && (kk.dispatch({
            effects: lk.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: Wk(!0)
      }, {
        key: "ArrowUp",
        run: Wk(!1)
      }, {
        key: "PageDown",
        run: Wk(!0, "page")
      }, {
        key: "PageUp",
        run: Wk(!1, "page")
      }, {
        key: "Enter",
        run: kk => {
          let mk = kk.state.field(tk, !1);
          return !(kk.state.readOnly || !mk || !mk.open || mk.open.selected < 0 || mk.open.disabled || Date.now() - mk.open.timestamp < kk.state.facet(Ck).interactionDelay) && Bk(kk, mk.open.options[mk.open.selected])
        }
      }],
      Ym = Qk.q.highest(hk.I.computeN([Ck], (kk => kk.facet(Ck).defaultKeymap ? [Em] : [])))
  },
  54717: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => dk,
      d: () => Mk,
      e: () => Zk,
      g: () => jk
    });
    var Qk = Gk(54586);
    class hk {
      constructor(kk, mk, Gk, Qk) {
        this.origin = kk, this.changes = mk, this.effects = Gk, this.clientID = Qk
      }
    }
    class ck {
      constructor(kk, mk) {
        this.version = kk, this.unconfirmed = mk
      }
    }
    const xk = Qk.o.define({
        combine(kk) {
          let mk = (0, Qk.U)(kk, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: kk => kk
          });
          return null == mk.clientID && (mk.clientID = kk.length && kk[0].generatedID || ""), mk
        }
      }),
      Hk = Qk.b.define(),
      Jk = Qk.G.define({
        create: kk => new ck(kk.facet(xk).startVersion, []),
        update(kk, mk) {
          let Gk = mk.annotation(Hk);
          if (Gk) return Gk;
          let {
            sharedEffects: Qk,
            clientID: Jk
          } = mk.startState.facet(xk), dk = Qk(mk);
          return dk.length || !mk.changes.empty ? new ck(kk.version, kk.unconfirmed.concat(new hk(mk, mk.changes, dk, Jk))) : kk
        }
      });

    function dk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Jk, xk.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, kk))]
    }

    function Zk(kk, mk) {
      let {
        version: Gk,
        unconfirmed: dk
      } = kk.field(Jk), {
        clientID: Zk
      } = kk.facet(xk);
      Gk += mk.length;
      let jk = [],
        Mk = null,
        nk = 0;
      for (let hk of mk) {
        let kk = nk < dk.length ? dk[nk] : null;
        kk && kk.clientID == hk.clientID ? (Mk && (Mk = Mk.map(kk.changes, !0)), jk = Qk.C.mapEffects(jk, hk.changes), nk++) : (jk = Qk.C.mapEffects(jk, hk.changes), hk.effects && (jk = jk.concat(hk.effects)), Mk = Mk ? Mk.compose(hk.changes) : hk.changes)
      }
      if (nk && (dk = dk.slice(nk)), dk.length && (Mk && (dk = dk.map((kk => {
          let mk = kk.changes.map(Mk);
          return Mk = Mk.map(kk.changes, !0), new hk(kk.origin, mk, Qk.C.mapEffects(kk.effects, Mk), Zk)
        }))), jk.length)) {
        let kk = dk.reduce(((kk, mk) => kk.compose(mk.changes)), Qk.ChangeSet.empty(dk[0].changes.length));
        jk = Qk.C.mapEffects(jk, kk)
      }
      return Mk ? kk.update({
        changes: Mk,
        effects: jk,
        annotations: [Qk.L.addToHistory.of(!1), Qk.L.remote.of(!0), Hk.of(new ck(Gk, dk))],
        filter: !1
      }) : kk.update({
        annotations: [Hk.of(new ck(Gk, dk))]
      })
    }

    function jk(kk) {
      return kk.field(Jk).unconfirmed
    }

    function Mk(kk) {
      return kk.field(Jk).version
    }
  },
  54614: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Um
    });
    var Qk = Gk(54609);
    class hk {
      constructor(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
        let dk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          Zk = arguments.length > 10 ? arguments[10] : void 0;
        this.p = kk, this.stack = mk, this.state = Gk, this.reducePos = Qk, this.pos = hk, this.score = ck, this.buffer = xk, this.bufferBase = Hk, this.curContext = Jk, this.lookAhead = dk, this.parent = Zk
      }
      toString() {
        return `[${this.stack.filter(((kk,mk)=>mk%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Qk = kk.parser.context;
        return new hk(kk, [], mk, Gk, Gk, 0, [], 0, Qk ? new ck(Qk, Qk.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(kk, mk) {
        this.stack.push(this.state, mk, this.bufferBase + this.buffer.length), this.state = kk
      }
      reduce(kk) {
        var mk;
        let Gk = kk >> 19,
          Qk = 65535 & kk,
          {
            parser: hk
          } = this.p,
          ck = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          xk = hk.dynamicPrecedence(Qk);
        if (xk && (this.score += xk), 0 == Gk) return this.pushState(hk.getGoto(this.state, Qk, !0), this.reducePos), Qk < hk.minRepeatTerm && this.storeNode(Qk, this.reducePos, this.reducePos, ck ? 8 : 4, !0), void this.reduceContext(Qk, this.reducePos);
        let Hk = this.stack.length - 3 * (Gk - 1) - (262144 & kk ? 6 : 0),
          Jk = Hk ? this.stack[Hk - 2] : this.p.RM[0].from,
          dk = this.reducePos - Jk;
        dk >= 2e3 && !(null === (mk = this.p.parser.nodeSet.types[Qk]) || void 0 === mk ? void 0 : mk.isAnonymous) && (Jk == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = dk) : this.p.lastBigReductionSize < dk && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Jk, this.p.lastBigReductionSize = dk));
        let Zk = Hk ? this.stack[Hk - 1] : 0,
          jk = this.bufferBase + this.buffer.length - Zk;
        if (Qk < hk.minRepeatTerm || 131072 & kk) {
          let kk = hk.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(Qk, Jk, kk, jk + 4, !0)
        }
        if (262144 & kk) this.state = this.stack[Hk];
        else {
          let kk = this.stack[Hk - 3];
          this.state = hk.getGoto(kk, Qk, !0)
        }
        for (; this.stack.length > Hk;) this.stack.pop();
        this.reduceContext(Qk, Jk)
      }
      storeNode(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == kk && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let kk = this,
            Qk = this.buffer.length;
          if (0 == Qk && kk.parent && (Qk = kk.bufferBase - kk.parent.bufferBase, kk = kk.parent), Qk > 0 && 0 == kk.buffer[Qk - 4] && kk.buffer[Qk - 1] > -1) {
            if (mk == Gk) return;
            if (kk.buffer[Qk - 2] >= mk) return void(kk.buffer[Qk - 2] = Gk)
          }
        }
        if (hk && this.pos != Gk) {
          let hk = this.buffer.length;
          if (hk > 0 && (0 != this.buffer[hk - 4] || this.buffer[hk - 1] < 0)) {
            let kk = !1;
            for (let mk = hk; mk > 0 && this.buffer[mk - 2] > Gk; mk -= 4)
              if (this.buffer[mk - 1] >= 0) {
                kk = !0;
                break
              } if (kk)
              for (; hk > 0 && this.buffer[hk - 2] > Gk;) this.buffer[hk] = this.buffer[hk - 4], this.buffer[hk + 1] = this.buffer[hk - 3], this.buffer[hk + 2] = this.buffer[hk - 2], this.buffer[hk + 3] = this.buffer[hk - 1], hk -= 4, Qk > 4 && (Qk -= 4)
          }
          this.buffer[hk] = kk, this.buffer[hk + 1] = mk, this.buffer[hk + 2] = Gk, this.buffer[hk + 3] = Qk
        } else this.buffer.push(kk, mk, Gk, Qk)
      }
      shift(kk, mk, Gk, Qk) {
        if (131072 & kk) this.pushState(65535 & kk, this.pos);
        else if (0 == (262144 & kk)) {
          let hk = kk,
            {
              parser: ck
            } = this.p;
          this.pos = Qk;
          let xk = ck.stateFlag(hk, 1);
          !xk && (Qk > Gk || mk <= ck.maxNode) && (this.reducePos = Qk), this.pushState(hk, xk ? Gk : Math.min(Gk, this.reducePos)), this.shiftContext(mk, Gk), mk <= ck.maxNode && this.buffer.push(mk, Gk, Qk, 4)
        } else this.pos = Qk, this.shiftContext(mk, Gk), mk <= this.p.parser.maxNode && this.buffer.push(mk, Gk, Qk, 4)
      }
      apply(kk, mk, Gk, Qk) {
        65536 & kk ? this.reduce(kk) : this.shift(kk, mk, Gk, Qk)
      }
      useNode(kk, mk) {
        let Gk = this.p.reused.length - 1;
        (Gk < 0 || this.p.reused[Gk] != kk) && (this.p.reused.push(kk), Gk++);
        let Qk = this.pos;
        this.reducePos = this.pos = Qk + kk.length, this.pushState(mk, Qk), this.buffer.push(Gk, Qk, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, kk, this, this.p.stream.reset(this.pos - kk.length)))
      }
      split() {
        let kk = this,
          mk = kk.buffer.length;
        for (; mk > 0 && kk.buffer[mk - 2] > kk.reducePos;) mk -= 4;
        let Gk = kk.buffer.slice(mk),
          Qk = kk.bufferBase + mk;
        for (; kk && Qk == kk.bufferBase;) kk = kk.parent;
        return new hk(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Gk, Qk, this.curContext, this.lookAhead, kk)
      }
      recoverByDelete(kk, mk) {
        let Gk = kk <= this.p.parser.maxNode;
        Gk && this.storeNode(kk, this.pos, mk, 4), this.storeNode(0, this.pos, mk, Gk ? 8 : 4), this.pos = this.reducePos = mk, this.score -= 190
      }
      canShift(kk) {
        for (let mk = new xk(this);;) {
          let Gk = this.p.parser.stateSlot(mk.state, 4) || this.p.parser.hasAction(mk.state, kk);
          if (0 == Gk) return !1;
          if (0 == (65536 & Gk)) return !0;
          mk.reduce(Gk)
        }
      }
      recoverByInsert(kk) {
        if (this.stack.length >= 300) return [];
        let mk = this.p.parser.nextStates(this.state);
        if (mk.length > 8 || this.stack.length >= 120) {
          let Gk = [];
          for (let Qk, hk = 0; hk < mk.length; hk += 2)(Qk = mk[hk + 1]) != this.state && this.p.parser.hasAction(Qk, kk) && Gk.push(mk[hk], Qk);
          if (this.stack.length < 120)
            for (let kk = 0; Gk.length < 8 && kk < mk.length; kk += 2) {
              let Qk = mk[kk + 1];
              Gk.some(((kk, mk) => 1 & mk && kk == Qk)) || Gk.push(mk[kk], Qk)
            }
          mk = Gk
        }
        let Gk = [];
        for (let Qk = 0; Qk < mk.length && Gk.length < 4; Qk += 2) {
          let kk = mk[Qk + 1];
          if (kk == this.state) continue;
          let hk = this.split();
          hk.pushState(kk, this.pos), hk.storeNode(0, hk.pos, hk.pos, 4, !0), hk.shiftContext(mk[Qk], this.pos), hk.reducePos = this.pos, hk.score -= 200, Gk.push(hk)
        }
        return Gk
      }
      forceReduce() {
        let {
          parser: kk
        } = this.p, mk = kk.stateSlot(this.state, 5);
        if (0 == (65536 & mk)) return !1;
        if (!kk.validAction(this.state, mk)) {
          let Gk = mk >> 19,
            Qk = 65535 & mk,
            hk = this.stack.length - 3 * Gk;
          if (hk < 0 || kk.getGoto(this.stack[hk], Qk, !1) < 0) {
            let kk = this.findForcedReduction();
            if (null == kk) return !1;
            mk = kk
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(mk), !0
      }
      findForcedReduction() {
        let {
          parser: kk
        } = this.p, mk = [], Gk = (Qk, hk) => {
          if (!mk.includes(Qk)) return mk.push(Qk), kk.allActions(Qk, (mk => {
            if (393216 & mk);
            else if (65536 & mk) {
              let Gk = (mk >> 19) - hk;
              if (Gk > 1) {
                let Qk = 65535 & mk,
                  hk = this.stack.length - 3 * Gk;
                if (hk >= 0 && kk.getGoto(this.stack[hk], Qk, !1) >= 0) return Gk << 19 | 65536 | Qk
              }
            } else {
              let kk = Gk(mk, hk + 1);
              if (null != kk) return kk
            }
          }))
        };
        return Gk(this.state, 0)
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
          parser: kk
        } = this.p;
        return 65535 == kk.data[kk.stateSlot(this.state, 1)] && !kk.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(kk) {
        if (this.state != kk.state || this.stack.length != kk.stack.length) return !1;
        for (let mk = 0; mk < this.stack.length; mk += 3)
          if (this.stack[mk] != kk.stack[mk]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(kk) {
        return this.p.parser.dialect.flags[kk]
      }
      shiftContext(kk, mk) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, kk, this, this.p.stream.reset(mk)))
      }
      reduceContext(kk, mk) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, kk, this, this.p.stream.reset(mk)))
      }
      emitContext() {
        let kk = this.buffer.length - 1;
        (kk < 0 || -3 != this.buffer[kk]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let kk = this.buffer.length - 1;
        (kk < 0 || -4 != this.buffer[kk]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(kk) {
        if (kk != this.curContext.context) {
          let mk = new ck(this.curContext.tracker, kk);
          mk.hash != this.curContext.hash && this.emitContext(), this.curContext = mk
        }
      }
      setLookAhead(kk) {
        return !(kk <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = kk, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class ck {
      constructor(kk, mk) {
        this.tracker = kk, this.context = mk, this.hash = kk.strict ? kk.hash(mk) : 0
      }
    }
    class xk {
      constructor(kk) {
        this.start = kk, this.state = kk.state, this.stack = kk.stack, this.base = this.stack.length
      }
      reduce(kk) {
        let mk = 65535 & kk,
          Gk = kk >> 19;
        0 == Gk ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Gk - 1);
        let Qk = this.start.p.parser.getGoto(this.stack[this.base - 3], mk, !0);
        this.state = Qk
      }
    }
    class Hk {
      constructor(kk, mk, Gk) {
        this.stack = kk, this.pos = mk, this.index = Gk, this.buffer = kk.buffer, 0 == this.index && this.maybeNext()
      }
      static create(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.bufferBase + kk.buffer.length;
        return new Hk(kk, mk, mk - kk.bufferBase)
      }
      maybeNext() {
        let kk = this.stack.parent;
        null != kk && (this.index = this.stack.bufferBase - kk.bufferBase, this.stack = kk, this.buffer = kk.buffer)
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
        return new Hk(this.stack, this.pos, this.index)
      }
    }

    function Jk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof kk) return kk;
      let Gk = null;
      for (let Qk = 0, hk = 0; Qk < kk.length;) {
        let ck = 0;
        for (;;) {
          let mk = kk.charCodeAt(Qk++),
            Gk = !1;
          if (126 == mk) {
            ck = 65535;
            break
          }
          mk >= 92 && mk--, mk >= 34 && mk--;
          let hk = mk - 32;
          if (hk >= 46 && (hk -= 46, Gk = !0), ck += hk, Gk) break;
          ck *= 46
        }
        Gk ? Gk[hk++] = ck : Gk = new mk(ck)
      }
      return Gk
    }
    class dk {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const Zk = new dk;
    class jk {
      constructor(kk, mk) {
        this.input = kk, this.RM = mk, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = Zk, this.rangeIndex = 0, this.pos = this.chunkPos = mk[0].from, this.range = mk[0], this.end = mk[mk.length - 1].to, this.readNext()
      }
      resolveOffset(kk, mk) {
        let Gk = this.range,
          Qk = this.rangeIndex,
          hk = this.pos + kk;
        for (; hk < Gk.from;) {
          if (!Qk) return null;
          let kk = this.RM[--Qk];
          hk -= Gk.from - kk.to, Gk = kk
        }
        for (; mk < 0 ? hk > Gk.to : hk >= Gk.to;) {
          if (Qk == this.RM.length - 1) return null;
          let kk = this.RM[++Qk];
          hk += kk.from - Gk.to, Gk = kk
        }
        return hk
      }
      clipPos(kk) {
        if (kk >= this.range.from && kk < this.range.to) return kk;
        for (let mk of this.RM)
          if (mk.to > kk) return Math.max(kk, mk.from);
        return this.end
      }
      peek(kk) {
        let mk, Gk, Qk = this.chunkOff + kk;
        if (Qk >= 0 && Qk < this.chunk.length) mk = this.pos + kk, Gk = this.chunk.charCodeAt(Qk);
        else {
          let Qk = this.resolveOffset(kk, 1);
          if (null == Qk) return -1;
          if (mk = Qk, mk >= this.chunk2Pos && mk < this.chunk2Pos + this.chunk2.length) Gk = this.chunk2.charCodeAt(mk - this.chunk2Pos);
          else {
            let kk = this.rangeIndex,
              Qk = this.range;
            for (; Qk.to <= mk;) Qk = this.RM[++kk];
            this.chunk2 = this.input.chunk(this.chunk2Pos = mk), mk + this.chunk2.length > Qk.to && (this.chunk2 = this.chunk2.slice(0, Qk.to - mk)), Gk = this.chunk2.charCodeAt(0)
          }
        }
        return mk >= this.token.lookAhead && (this.token.lookAhead = mk + 1), Gk
      }
      acceptToken(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gk = mk ? this.resolveOffset(mk, -1) : this.pos;
        if (null == Gk || Gk < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = kk, this.token.end = Gk
      }
      acceptTokenTo(kk, mk) {
        this.token.value = kk, this.token.end = mk
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: kk,
            chunkPos: mk
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = kk, this.chunk2Pos = mk, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let kk = this.input.chunk(this.pos),
            mk = this.pos + kk.length;
          this.chunk = mk > this.range.to ? kk.slice(0, this.range.to - this.pos) : kk, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += kk; this.pos + kk >= this.range.to;) {
          if (this.rangeIndex == this.RM.length - 1) return this.setDone();
          kk -= this.range.to - this.pos, this.range = this.RM[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += kk, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.RM[this.rangeIndex = this.RM.length - 1], this.chunk = "", this.next = -1
      }
      reset(kk, mk) {
        if (mk ? (this.token = mk, mk.start = kk, mk.lookAhead = kk + 1, mk.value = mk.extended = -1) : this.token = Zk, this.pos != kk) {
          if (this.pos = kk, kk == this.end) return this.setDone(), this;
          for (; kk < this.range.from;) this.range = this.RM[--this.rangeIndex];
          for (; kk >= this.range.to;) this.range = this.RM[++this.rangeIndex];
          kk >= this.chunkPos && kk < this.chunkPos + this.chunk.length ? this.chunkOff = kk - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(kk, mk) {
        if (kk >= this.chunkPos && mk <= this.chunkPos + this.chunk.length) return this.chunk.slice(kk - this.chunkPos, mk - this.chunkPos);
        if (kk >= this.chunk2Pos && mk <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(kk - this.chunk2Pos, mk - this.chunk2Pos);
        if (kk >= this.range.from && mk <= this.range.to) return this.input.read(kk, mk);
        let Gk = "";
        for (let Qk of this.RM) {
          if (Qk.from >= mk) break;
          Qk.to > kk && (Gk += this.input.read(Math.max(Qk.from, kk), Math.min(Qk.to, mk)))
        }
        return Gk
      }
    }
    class Mk {
      constructor(kk, mk) {
        this.data = kk, this.id = mk
      }
      token(kk, mk) {
        let {
          parser: Gk
        } = mk.p;
        Xk(this.data, kk, mk, this.id, Gk.data, Gk.tokenPrecTable)
      }
    }
    Mk.prototype.contextual = Mk.prototype.fallback = Mk.prototype.extend = !1;
    class nk {
      constructor(kk, mk, Gk) {
        this.precTable = mk, this.elseToken = Gk, this.data = "string" == typeof kk ? Jk(kk) : kk
      }
      token(kk, mk) {
        let Gk = kk.pos,
          Qk = 0;
        for (;;) {
          let Gk = kk.next < 0,
            hk = kk.resolveOffset(1, 1);
          if (Xk(this.data, kk, mk, 0, this.data, this.precTable), kk.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Gk || Qk++, null == hk) break;
          kk.reset(hk, kk.token)
        }
        Qk && (kk.reset(Gk, kk.token), kk.acceptToken(this.elseToken, Qk))
      }
    }
    nk.prototype.contextual = Mk.prototype.fallback = Mk.prototype.extend = !1;
    class ek {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = kk, this.contextual = !!mk.contextual, this.fallback = !!mk.fallback, this.extend = !!mk.extend
      }
    }

    function Xk(kk, mk, Gk, Qk, hk, ck) {
      let xk = 0,
        Hk = 1 << Qk,
        {
          dialect: Jk
        } = Gk.p.parser;
      kk: for (; 0 != (Hk & kk[xk]);) {
        let Gk = kk[xk + 1];
        for (let jk = xk + 3; jk < Gk; jk += 2)
          if ((kk[jk + 1] & Hk) > 0) {
            let Gk = kk[jk];
            if (Jk.allows(Gk) && (-1 == mk.token.value || mk.token.value == Gk || gk(Gk, mk.token.value, hk, ck))) {
              mk.acceptToken(Gk);
              break
            }
          } let Qk = mk.next,
          dk = 0,
          Zk = kk[xk + 2];
        if (!(mk.next < 0 && Zk > dk && 65535 == kk[Gk + 3 * Zk - 3])) {
          for (; dk < Zk;) {
            let hk = dk + Zk >> 1,
              ck = Gk + hk + (hk << 1),
              Hk = kk[ck],
              Jk = kk[ck + 1] || 65536;
            if (Qk < Hk) Zk = hk;
            else {
              if (!(Qk >= Jk)) {
                xk = kk[ck + 2], mk.advance();
                continue kk
              }
              dk = hk + 1
            }
          }
          break
        }
        xk = kk[Gk + 3 * Zk - 1]
      }
    }

    function Uk(kk, mk, Gk) {
      for (let Qk, hk = mk; 65535 != (Qk = kk[hk]); hk++)
        if (Qk == Gk) return hk - mk;
      return -1
    }

    function gk(kk, mk, Gk, Qk) {
      let hk = Uk(Gk, Qk, mk);
      return hk < 0 || Uk(Gk, Qk, kk) < hk
    }
    const lk = "undefined" != typeof process && {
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
    let pk = null;

    function qk(kk, mk, Gk) {
      let hk = kk.cursor(Qk.f.IncludeAnonymous);
      for (hk.moveTo(mk);;)
        if (!(Gk < 0 ? hk.childBefore(mk) : hk.childAfter(mk)))
          for (;;) {
            if ((Gk < 0 ? hk.to < mk : hk.from > mk) && !hk.type.isError) return Gk < 0 ? Math.max(0, Math.min(hk.to - 1, mk - 25)) : Math.min(kk.length, Math.max(hk.from + 1, mk + 25));
            if (Gk < 0 ? hk.prevSibling() : hk.nextSibling()) break;
            if (!hk.parent()) return Gk < 0 ? 0 : kk.length
          }
    }
    class Ck {
      constructor(kk, mk) {
        this.fragments = kk, this.nodeSet = mk, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let kk = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (kk) {
          for (this.safeFrom = kk.openStart ? qk(kk.tree, kk.from + kk.offset, 1) - kk.offset : kk.from, this.safeTo = kk.openEnd ? qk(kk.tree, kk.to + kk.offset, -1) - kk.offset : kk.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(kk.tree), this.start.push(-kk.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(kk) {
        if (kk < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= kk;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let mk = this.trees.length - 1;
          if (mk < 0) return this.nextFragment(), null;
          let Gk = this.trees[mk],
            hk = this.index[mk];
          if (hk == Gk.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let ck = Gk.children[hk],
            xk = this.start[mk] + Gk.positions[hk];
          if (xk > kk) return this.nextStart = xk, null;
          if (ck instanceof Qk.A) {
            if (xk == kk) {
              if (xk < this.safeFrom) return null;
              let kk = xk + ck.length;
              if (kk <= this.safeTo) {
                let mk = ck.prop(Qk.h.lookAhead);
                if (!mk || kk + mk < this.fragment.to) return ck
              }
            }
            this.index[mk]++, xk + ck.length >= Math.max(this.safeFrom, kk) && (this.trees.push(ck), this.start.push(xk), this.index.push(0))
          } else this.index[mk]++, this.nextStart = xk + ck.length
        }
      }
    }
    class Rk {
      constructor(kk, mk) {
        this.stream = mk, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = kk.tokenizers.map((kk => new dk))
      }
      getActions(kk) {
        let mk = 0,
          Gk = null,
          {
            parser: Qk
          } = kk.p,
          {
            tokenizers: hk
          } = Qk,
          ck = Qk.stateSlot(kk.state, 3),
          xk = kk.curContext ? kk.curContext.hash : 0,
          Hk = 0;
        for (let Jk = 0; Jk < hk.length; Jk++) {
          if (0 == (1 << Jk & ck)) continue;
          let Qk = hk[Jk],
            dk = this.tokens[Jk];
          if ((!Gk || Qk.fallback) && ((Qk.contextual || dk.start != kk.pos || dk.mask != ck || dk.context != xk) && (this.updateCachedToken(dk, Qk, kk), dk.mask = ck, dk.context = xk), dk.lookAhead > dk.end + 25 && (Hk = Math.max(dk.lookAhead, Hk)), 0 != dk.value)) {
            let hk = mk;
            if (dk.extended > -1 && (mk = this.addActions(kk, dk.extended, dk.end, mk)), mk = this.addActions(kk, dk.value, dk.end, mk), !Qk.extend && (Gk = dk, mk > hk)) break
          }
        }
        for (; this.actions.length > mk;) this.actions.pop();
        return Hk && kk.setLookAhead(Hk), Gk || kk.pos != this.stream.end || (Gk = new dk, Gk.value = kk.p.parser.eofTerm, Gk.start = Gk.end = kk.pos, mk = this.addActions(kk, Gk.value, Gk.end, mk)), this.mainToken = Gk, this.actions
      }
      getMainToken(kk) {
        if (this.mainToken) return this.mainToken;
        let mk = new dk,
          {
            pos: Gk,
            p: Qk
          } = kk;
        return mk.start = Gk, mk.end = Math.min(Gk + 1, Qk.stream.end), mk.value = Gk == Qk.stream.end ? Qk.parser.eofTerm : 0, mk
      }
      updateCachedToken(kk, mk, Gk) {
        let Qk = this.stream.clipPos(Gk.pos);
        if (mk.token(this.stream.reset(Qk, kk), Gk), kk.value > -1) {
          let {
            parser: mk
          } = Gk.p;
          for (let Qk = 0; Qk < mk.specialized.length; Qk++)
            if (mk.specialized[Qk] == kk.value) {
              let hk = mk.specializers[Qk](this.stream.read(kk.start, kk.end), Gk);
              if (hk >= 0 && Gk.p.parser.dialect.allows(hk >> 1)) {
                0 == (1 & hk) ? kk.value = hk >> 1 : kk.extended = hk >> 1;
                break
              }
            }
        } else kk.value = 0, kk.end = this.stream.clipPos(Qk + 1)
      }
      putAction(kk, mk, Gk, Qk) {
        for (let hk = 0; hk < Qk; hk += 3)
          if (this.actions[hk] == kk) return Qk;
        return this.actions[Qk++] = kk, this.actions[Qk++] = mk, this.actions[Qk++] = Gk, Qk
      }
      addActions(kk, mk, Gk, Qk) {
        let {
          state: hk
        } = kk, {
          parser: ck
        } = kk.p, {
          data: xk
        } = ck;
        for (let Hk = 0; Hk < 2; Hk++)
          for (let kk = ck.stateSlot(hk, Hk ? 2 : 1);; kk += 3) {
            if (65535 == xk[kk]) {
              if (1 != xk[kk + 1]) {
                0 == Qk && 2 == xk[kk + 1] && (Qk = this.putAction(vk(xk, kk + 2), mk, Gk, Qk));
                break
              }
              kk = vk(xk, kk + 2)
            }
            xk[kk] == mk && (Qk = this.putAction(vk(xk, kk + 1), mk, Gk, Qk))
          }
        return Qk
      }
    }
    class Pk {
      constructor(kk, mk, Gk, Qk) {
        this.parser = kk, this.input = mk, this.RM = Qk, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new jk(mk, Qk), this.tokens = new Rk(kk, this.stream), this.topTerm = kk.top[1];
        let {
          from: ck
        } = Qk[0];
        this.stacks = [hk.start(this, kk.top[0], ck)], this.fragments = Gk.length && this.stream.end - ck > 4 * kk.bufferLength ? new Ck(Gk, kk.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let kk, mk, Gk = this.stacks,
          Qk = this.minStackPos,
          hk = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Gk.length) {
          let [kk] = Gk;
          for (; kk.forceReduce() && kk.stack.length && kk.stack[kk.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let ck = 0; ck < Gk.length; ck++) {
          let xk = Gk[ck];
          for (;;) {
            if (this.tokens.mainToken = null, xk.pos > Qk) hk.push(xk);
            else {
              if (this.advanceStack(xk, hk, Gk)) continue;
              {
                kk || (kk = [], mk = []), kk.push(xk);
                let Gk = this.tokens.getMainToken(xk);
                mk.push(Gk.value, Gk.end)
              }
            }
            break
          }
        }
        if (!hk.length) {
          let mk = kk && function(kk) {
            let mk = null;
            for (let Gk of kk) {
              let kk = Gk.p.stoppedAt;
              (Gk.pos == Gk.p.stream.end || null != kk && Gk.pos > kk) && Gk.p.parser.stateFlag(Gk.state, 2) && (!mk || mk.score < Gk.score) && (mk = Gk)
            }
            return mk
          }(kk);
          if (mk) return lk && console.log("Finish with " + this.stackID(mk)), this.stackToTree(mk);
          if (this.parser.strict) throw lk && kk && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Qk);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && kk) {
          let Gk = null != this.stoppedAt && kk[0].pos > this.stoppedAt ? kk[0] : this.runRecovery(kk, mk, hk);
          if (Gk) return lk && console.log("Force-finish " + this.stackID(Gk)), this.stackToTree(Gk.forceAll())
        }
        if (this.recovering) {
          let kk = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (hk.length > kk)
            for (hk.sort(((kk, mk) => mk.score - kk.score)); hk.length > kk;) hk.pop();
          hk.some((kk => kk.reducePos > Qk)) && this.recovering--
        } else if (hk.length > 1) {
          kk: for (let kk = 0; kk < hk.length - 1; kk++) {
            let mk = hk[kk];
            for (let Gk = kk + 1; Gk < hk.length; Gk++) {
              let Qk = hk[Gk];
              if (mk.sameState(Qk) || mk.buffer.length > 500 && Qk.buffer.length > 500) {
                if (!((mk.score - Qk.score || mk.buffer.length - Qk.buffer.length) > 0)) {
                  hk.splice(kk--, 1);
                  continue kk
                }
                hk.splice(Gk--, 1)
              }
            }
          }
          hk.length > 12 && (hk.sort(((kk, mk) => mk.score - kk.score)), hk.splice(12, hk.length - 12))
        }
        this.minStackPos = hk[0].pos;
        for (let ck = 1; ck < hk.length; ck++) hk[ck].pos < this.minStackPos && (this.minStackPos = hk[ck].pos);
        return null
      }
      stopAt(kk) {
        if (null != this.stoppedAt && this.stoppedAt < kk) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = kk
      }
      advanceStack(kk, mk, Gk) {
        let hk = kk.pos,
          {
            parser: ck
          } = this,
          xk = lk ? this.stackID(kk) + " -> " : "";
        if (null != this.stoppedAt && hk > this.stoppedAt) return kk.forceReduce() ? kk : null;
        if (this.fragments) {
          let mk = kk.curContext && kk.curContext.tracker.strict,
            Gk = mk ? kk.curContext.hash : 0;
          for (let Hk = this.fragments.nodeAt(hk); Hk;) {
            let hk = this.parser.nodeSet.types[Hk.type.id] == Hk.type ? ck.getGoto(kk.state, Hk.type.id) : -1;
            if (hk > -1 && Hk.length && (!mk || (Hk.prop(Qk.h.contextHash) || 0) == Gk)) return kk.useNode(Hk, hk), lk && console.log(xk + this.stackID(kk) + ` (via reuse of ${ck.getName(Hk.type.id)})`), !0;
            if (!(Hk instanceof Qk.A) || 0 == Hk.children.length || Hk.positions[0] > 0) break;
            let Jk = Hk.children[0];
            if (!(Jk instanceof Qk.A && 0 == Hk.positions[0])) break;
            Hk = Jk
          }
        }
        let Hk = ck.stateSlot(kk.state, 4);
        if (Hk > 0) return kk.reduce(Hk), lk && console.log(xk + this.stackID(kk) + ` (via always-reduce ${ck.getName(65535&Hk)})`), !0;
        if (kk.stack.length >= 8400)
          for (; kk.stack.length > 6e3 && kk.forceReduce(););
        let Jk = this.tokens.getActions(kk);
        for (let Qk = 0; Qk < Jk.length;) {
          let Hk = Jk[Qk++],
            dk = Jk[Qk++],
            Zk = Jk[Qk++],
            jk = Qk == Jk.length || !Gk,
            Mk = jk ? kk : kk.split(),
            nk = this.tokens.mainToken;
          if (Mk.apply(Hk, dk, nk ? nk.start : Mk.pos, Zk), lk && console.log(xk + this.stackID(Mk) + ` (via ${0==(65536&Hk)?"shift":`reduce of ${ck.getName(65535&Hk)}`} for ${ck.getName(dk)} @ ${hk}${Mk==kk?"":", split"})`), jk) return !0;
          Mk.pos > hk ? mk.push(Mk) : Gk.push(Mk)
        }
        return !1
      }
      advanceFully(kk, mk) {
        let Gk = kk.pos;
        for (;;) {
          if (!this.advanceStack(kk, null, null)) return !1;
          if (kk.pos > Gk) return Lk(kk, mk), !0
        }
      }
      runRecovery(kk, mk, Gk) {
        let Qk = null,
          hk = !1;
        for (let ck = 0; ck < kk.length; ck++) {
          let xk = kk[ck],
            Hk = mk[ck << 1],
            Jk = mk[1 + (ck << 1)],
            dk = lk ? this.stackID(xk) + " -> " : "";
          if (xk.deadEnd) {
            if (hk) continue;
            if (hk = !0, xk.restart(), lk && console.log(dk + this.stackID(xk) + " (restarted)"), this.advanceFully(xk, Gk)) continue
          }
          let Zk = xk.split(),
            jk = dk;
          for (let kk = 0; kk < 10 && Zk.forceReduce(); kk++) {
            if (lk && console.log(jk + this.stackID(Zk) + " (via force-reduce)"), this.advanceFully(Zk, Gk)) break;
            lk && (jk = this.stackID(Zk) + " -> ")
          }
          for (let kk of xk.recoverByInsert(Hk)) lk && console.log(dk + this.stackID(kk) + " (via recover-insert)"), this.advanceFully(kk, Gk);
          this.stream.end > xk.pos ? (Jk == xk.pos && (Jk++, Hk = 0), xk.recoverByDelete(Hk, Jk), lk && console.log(dk + this.stackID(xk) + ` (via recover-delete ${this.parser.getName(Hk)})`), Lk(xk, Gk)) : (!Qk || Qk.score < Zk.score) && (Qk = Zk)
        }
        return Qk
      }
      stackToTree(kk) {
        return kk.close(), Qk.A.build({
          buffer: Hk.create(kk),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.RM[0].from,
          length: kk.pos - this.RM[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(kk) {
        let mk = (pk || (pk = new WeakMap)).get(kk);
        return mk || pk.set(kk, mk = String.fromCodePoint(this.nextStackID++)), mk + kk
      }
    }

    function Lk(kk, mk) {
      for (let Gk = 0; Gk < mk.length; Gk++) {
        let Qk = mk[Gk];
        if (Qk.pos == kk.pos && Qk.sameState(kk)) return void(mk[Gk].score < kk.score && (mk[Gk] = kk))
      }
      mk.push(kk)
    }
    class ik {
      constructor(kk, mk, Gk) {
        this.source = kk, this.flags = mk, this.disabled = Gk
      }
      allows(kk) {
        return !this.disabled || 0 == this.disabled[kk]
      }
    }
    const Ik = kk => kk;
    class Tk extends Qk.t {
      constructor(kk) {
        if (super(), this.wrappers = [], 14 != kk.version) throw new RangeError(`Parser version (${kk.version}) doesn't match runtime version (14)`);
        let mk = kk.nodeNames.split(" ");
        this.minRepeatTerm = mk.length;
        for (let Qk = 0; Qk < kk.repeatNodeCount; Qk++) mk.push("");
        let Gk = Object.keys(kk.topRules).map((mk => kk.topRules[mk][1])),
          hk = [];
        for (let Qk = 0; Qk < mk.length; Qk++) hk.push([]);

        function ck(kk, mk, Gk) {
          hk[kk].push([mk, mk.deserialize(String(Gk))])
        }
        if (kk.nodeProps)
          for (let Hk of kk.nodeProps) {
            let kk = Hk[0];
            "string" == typeof kk && (kk = Qk.h[kk]);
            for (let mk = 1; mk < Hk.length;) {
              let Gk = Hk[mk++];
              if (Gk >= 0) ck(Gk, kk, Hk[mk++]);
              else {
                let Qk = Hk[mk + -Gk];
                for (let hk = -Gk; hk > 0; hk--) ck(Hk[mk++], kk, Qk);
                mk++
              }
            }
          }
        this.nodeSet = new Qk.j(mk.map(((mk, ck) => Qk.n.define({
          name: ck >= this.minRepeatTerm ? void 0 : mk,
          id: ck,
          props: hk[ck],
          top: Gk.indexOf(ck) > -1,
          error: 0 == ck,
          skipped: kk.skippedNodes && kk.skippedNodes.indexOf(ck) > -1
        })))), kk.propSources && (this.nodeSet = this.nodeSet.extend(...kk.propSources)), this.strict = !1, this.bufferLength = Qk.c;
        let xk = Jk(kk.tokenData);
        this.context = kk.context, this.specializerSpecs = kk.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let Qk = 0; Qk < this.specializerSpecs.length; Qk++) this.specialized[Qk] = this.specializerSpecs[Qk].term;
        this.specializers = this.specializerSpecs.map(Sk), this.states = Jk(kk.states, Uint32Array), this.data = Jk(kk.stateData), this.goto = Jk(kk.goto), this.maxTerm = kk.maxTerm, this.tokenizers = kk.tokenizers.map((kk => "number" == typeof kk ? new Mk(xk, kk) : kk)), this.topRules = kk.topRules, this.dialects = kk.dialects || {}, this.dynamicPrecedences = kk.dynamicPrecedences || null, this.tokenPrecTable = kk.tokenPrec, this.termNames = kk.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(kk, mk, Gk) {
        let Qk = new Pk(this, kk, mk, Gk);
        for (let hk of this.wrappers) Qk = hk(Qk, kk, mk, Gk);
        return Qk
      }
      getGoto(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Qk = this.goto;
        if (mk >= Qk[0]) return -1;
        for (let hk = Qk[mk + 1];;) {
          let mk = Qk[hk++],
            ck = 1 & mk,
            xk = Qk[hk++];
          if (ck && Gk) return xk;
          for (let Gk = hk + (mk >> 1); hk < Gk; hk++)
            if (Qk[hk] == kk) return xk;
          if (ck) return -1
        }
      }
      hasAction(kk, mk) {
        let Gk = this.data;
        for (let Qk = 0; Qk < 2; Qk++)
          for (let hk, ck = this.stateSlot(kk, Qk ? 2 : 1);; ck += 3) {
            if (65535 == (hk = Gk[ck])) {
              if (1 != Gk[ck + 1]) {
                if (2 == Gk[ck + 1]) return vk(Gk, ck + 2);
                break
              }
              hk = Gk[ck = vk(Gk, ck + 2)]
            }
            if (hk == mk || 0 == hk) return vk(Gk, ck + 1)
          }
        return 0
      }
      stateSlot(kk, mk) {
        return this.states[6 * kk + mk]
      }
      stateFlag(kk, mk) {
        return (this.stateSlot(kk, 0) & mk) > 0
      }
      validAction(kk, mk) {
        return !!this.allActions(kk, (kk => kk == mk || null))
      }
      allActions(kk, mk) {
        let Gk = this.stateSlot(kk, 4),
          Qk = Gk ? mk(Gk) : void 0;
        for (let hk = this.stateSlot(kk, 1); null == Qk; hk += 3) {
          if (65535 == this.data[hk]) {
            if (1 != this.data[hk + 1]) break;
            hk = vk(this.data, hk + 2)
          }
          Qk = mk(vk(this.data, hk + 1))
        }
        return Qk
      }
      nextStates(kk) {
        let mk = [];
        for (let Gk = this.stateSlot(kk, 1);; Gk += 3) {
          if (65535 == this.data[Gk]) {
            if (1 != this.data[Gk + 1]) break;
            Gk = vk(this.data, Gk + 2)
          }
          if (0 == (1 & this.data[Gk + 2])) {
            let kk = this.data[Gk + 1];
            mk.some(((mk, Gk) => 1 & Gk && mk == kk)) || mk.push(this.data[Gk], kk)
          }
        }
        return mk
      }
      configure(kk) {
        let mk = Object.assign(Object.create(Tk.prototype), this);
        if (kk.props && (mk.nodeSet = this.nodeSet.extend(...kk.props)), kk.top) {
          let Gk = this.topRules[kk.top];
          if (!Gk) throw new RangeError(`Invalid top rule name ${kk.top}`);
          mk.top = Gk
        }
        return kk.tokenizers && (mk.tokenizers = this.tokenizers.map((mk => {
          let Gk = kk.tokenizers.find((kk => kk.from == mk));
          return Gk ? Gk.to : mk
        }))), kk.specializers && (mk.specializers = this.specializers.slice(), mk.specializerSpecs = this.specializerSpecs.map(((Gk, Qk) => {
          let hk = kk.specializers.find((kk => kk.from == Gk.external));
          if (!hk) return Gk;
          let ck = Object.assign(Object.assign({}, Gk), {
            external: hk.to
          });
          return mk.specializers[Qk] = Sk(ck), ck
        }))), kk.contextTracker && (mk.context = kk.contextTracker), kk.dialect && (mk.dialect = this.parseDialect(kk.dialect)), null != kk.strict && (mk.strict = kk.strict), kk.wrap && (mk.wrappers = mk.wrappers.concat(kk.wrap)), null != kk.bufferLength && (mk.bufferLength = kk.bufferLength), mk
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(kk) {
        return this.termNames ? this.termNames[kk] : String(kk <= this.maxNode && this.nodeSet.types[kk].name || kk)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(kk) {
        let mk = this.dynamicPrecedences;
        return null == mk ? 0 : mk[kk] || 0
      }
      parseDialect(kk) {
        let mk = Object.keys(this.dialects),
          Gk = mk.map((() => !1));
        if (kk)
          for (let hk of kk.split(" ")) {
            let kk = mk.indexOf(hk);
            kk >= 0 && (Gk[kk] = !0)
          }
        let Qk = null;
        for (let hk = 0; hk < mk.length; hk++)
          if (!Gk[hk])
            for (let kk, Gk = this.dialects[mk[hk]]; 65535 != (kk = this.data[Gk++]);)(Qk || (Qk = new Uint8Array(this.maxTerm + 1)))[kk] = 1;
        return new ik(kk, Gk, Qk)
      }
      static deserialize(kk) {
        return new Tk(kk)
      }
    }

    function vk(kk, mk) {
      return kk[mk] | kk[mk + 1] << 16
    }

    function Sk(kk) {
      if (kk.external) {
        let mk = kk.extend ? 1 : 0;
        return (Gk, Qk) => kk.external(Gk, Qk) << 1 | mk
      }
      return kk.get
    }
    var uk = Gk(54611);
    const Dk = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      ak = new class {
        constructor(kk) {
          this.start = kk.start, this.shift = kk.shift || Ik, this.reduce = kk.reduce || Ik, this.reuse = kk.reuse || Ik, this.hash = kk.hash || (() => 0), this.strict = !1 !== kk.strict
        }
      }({
        start: !1,
        shift: (kk, mk) => 5 == mk || 6 == mk || 320 == mk ? kk : 321 == mk,
        strict: !1
      }),
      wk = new ek(((kk, mk) => {
        let {
          next: Gk
        } = kk;
        (125 == Gk || -1 == Gk || mk.context) && kk.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      Ek = new ek(((kk, mk) => {
        let Gk, {
          next: Qk
        } = kk;
        Dk.indexOf(Qk) > -1 || (47 != Qk || 47 != (Gk = kk.peek(1)) && 42 != Gk) && (125 == Qk || 59 == Qk || -1 == Qk || mk.context || kk.acceptToken(316))
      }), {
        contextual: !0
      }),
      Yk = new ek(((kk, mk) => {
        91 != kk.next || mk.context || kk.acceptToken(317)
      }), {
        contextual: !0
      }),
      Ok = new ek(((kk, mk) => {
        let {
          next: Gk
        } = kk;
        if (43 == Gk || 45 == Gk) {
          if (kk.advance(), Gk == kk.next) {
            kk.advance();
            let Gk = !mk.context && mk.canShift(1);
            kk.acceptToken(Gk ? 1 : 2)
          }
        } else 63 == Gk && 46 == kk.peek(1) && (kk.advance(), kk.advance(), (kk.next < 48 || kk.next > 57) && kk.acceptToken(3))
      }), {
        contextual: !0
      });

    function Kk(kk, mk) {
      return kk >= 65 && kk <= 90 || kk >= 97 && kk <= 122 || 95 == kk || kk >= 192 || !mk && kk >= 48 && kk <= 57
    }
    const bk = new ek(((kk, mk) => {
        if (60 != kk.next || !mk.dialectEnabled(0)) return;
        if (kk.advance(), 47 == kk.next) return;
        let Gk = 0;
        for (; Dk.indexOf(kk.next) > -1;) kk.advance(), Gk++;
        if (Kk(kk.next, !0)) {
          for (kk.advance(), Gk++; Kk(kk.next, !1);) kk.advance(), Gk++;
          for (; Dk.indexOf(kk.next) > -1;) kk.advance(), Gk++;
          if (44 == kk.next) return;
          for (let mk = 0;; mk++) {
            if (7 == mk) {
              if (!Kk(kk.next, !0)) return;
              break
            }
            if (kk.next != "extends".charCodeAt(mk)) break;
            kk.advance(), Gk++
          }
        }
        kk.acceptToken(4, -Gk)
      })),
      tk = (0, uk.f)({
        "get set async static": uk.h.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": uk.h.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": uk.h.operatorKeyword,
        "let var const using function class extends": uk.h.definitionKeyword,
        "import export from": uk.h.moduleKeyword,
        "with debugger new": uk.h.keyword,
        TemplateString: uk.h.special(uk.h.string),
        super: uk.h.atom,
        BooleanLiteral: uk.h.bool,
        this: uk.h.self,
        null: uk.h.null,
        Star: uk.h.modifier,
        VariableName: uk.h.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": uk.h.function(uk.h.variableName),
        VariableDefinition: uk.h.definition(uk.h.variableName),
        Label: uk.h.labelName,
        PropertyName: uk.h.propertyName,
        PrivatePropertyName: uk.h.special(uk.h.propertyName),
        "CallExpression/MemberExpression/PropertyName": uk.h.function(uk.h.propertyName),
        "FunctionDeclaration/VariableDefinition": uk.h.function(uk.h.definition(uk.h.variableName)),
        "ClassDeclaration/VariableDefinition": uk.h.definition(uk.h.className),
        "NewExpression/VariableName": uk.h.className,
        PropertyDefinition: uk.h.definition(uk.h.propertyName),
        PrivatePropertyDefinition: uk.h.definition(uk.h.special(uk.h.propertyName)),
        UpdateOp: uk.h.updateOperator,
        "LineComment Hashbang": uk.h.lineComment,
        BlockComment: uk.h.blockComment,
        Number: uk.h.number,
        String: uk.h.string,
        Escape: uk.h.escape,
        ArithOp: uk.h.arithmeticOperator,
        LogicOp: uk.h.logicOperator,
        BitOp: uk.h.bitwiseOperator,
        CompareOp: uk.h.compareOperator,
        RegExp: uk.h.regexp,
        Equals: uk.h.definitionOperator,
        Arrow: uk.h.function(uk.h.punctuation),
        ": Spread": uk.h.punctuation,
        "( )": uk.h.paren,
        "[ ]": uk.h.squareBracket,
        "{ }": uk.h.brace,
        "InterpolationStart InterpolationEnd": uk.h.special(uk.h.brace),
        ".": uk.h.derefOperator,
        ", ;": uk.h.separator,
        "@": uk.h.meta,
        TypeName: uk.h.typeName,
        TypeDefinition: uk.h.definition(uk.h.typeName),
        "type enum interface implements namespace module declare": uk.h.definitionKeyword,
        "abstract global Privacy readonly override": uk.h.modifier,
        "is keyof unique infer asserts": uk.h.operatorKeyword,
        JSXAttributeValue: uk.h.attributeValue,
        JSXText: uk.h.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": uk.h.angleBracket,
        "JSXIdentifier JSXNameSpacedName": uk.h.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": uk.h.attributeName,
        "JSXBuiltin/JSXIdentifier": uk.h.standard(uk.h.tagName)
      }),
      Bk = {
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
      Nk = {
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
      Wk = {
        __proto__: null,
        "<": 193
      },
      Vk = Tk.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: ak,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [tk],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [Ek, Yk, Ok, bk, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, wk, new nk("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new nk("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: kk => Bk[kk] || -1
        }, {
          term: 343,
          get: kk => Nk[kk] || -1
        }, {
          term: 95,
          get: kk => Wk[kk] || -1
        }],
        tokenPrec: 15201
      });
    var zk = Gk(54607),
      Ak = Gk(54586),
      yk = Gk(54588),
      Fk = Gk(54582);
    const fk = [(0, Fk.w)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, Fk.w)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, Fk.w)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, Fk.w)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, Fk.w)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, Fk.w)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, Fk.w)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, Fk.w)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, Fk.w)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, Fk.w)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, Fk.w)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      rk = fk.concat([(0, Fk.w)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, Fk.w)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, Fk.w)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      sk = new Qk.q,
      km = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function mm(kk) {
      return (mk, Gk) => {
        let Qk = mk.node.getChild("VariableDefinition");
        return Qk && Gk(Qk, kk), !0
      }
    }
    const Gm = ["FunctionDeclaration"],
      Qm = {
        FunctionDeclaration: mm("function"),
        ClassDeclaration: mm("class"),
        ClassExpression: () => !0,
        EnumDeclaration: mm("constant"),
        TypeAliasDeclaration: mm("type"),
        NamespaceDeclaration: mm("namespace"),
        VariableDefinition(kk, mk) {
          kk.matchContext(Gm) || mk(kk, "variable")
        },
        TypeDefinition(kk, mk) {
          mk(kk, "type")
        },
        __proto__: null
      };

    function hm(kk, mk) {
      let Gk = sk.get(mk);
      if (Gk) return Gk;
      let hk = [],
        ck = !0;

      function xk(mk, Gk) {
        let Qk = kk.sliceString(mk.from, mk.to);
        hk.push({
          label: Qk,
          type: Gk
        })
      }
      return mk.cursor(Qk.f.IncludeAnonymous).iterate((mk => {
        if (ck) ck = !1;
        else if (mk.name) {
          let kk = Qm[mk.name];
          if (kk && kk(mk, xk) || km.has(mk.name)) return !1
        } else if (mk.to - mk.from > 8192) {
          for (let Gk of hm(kk, mk.node)) hk.push(Gk);
          return !1
        }
      })), sk.set(mk, hk), hk
    }
    const cm = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      xm = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function Hm(kk) {
      let mk = (0, zk.jb)(kk.state).resolveInner(kk.pos, -1);
      if (xm.indexOf(mk.name) > -1) return null;
      let Gk = "VariableName" == mk.name || mk.to - mk.from < 20 && cm.test(kk.state.sliceDoc(mk.from, mk.to));
      if (!Gk && !kk.explicit) return null;
      let Qk = [];
      for (let hk = mk; hk; hk = hk.parent) km.has(hk.name) && (Qk = Qk.concat(hm(kk.state.doc, hk)));
      return {
        options: Qk,
        from: Gk ? mk.from : kk.pos,
        validFor: cm
      }
    }
    const Jm = zk.l.define({
        name: "javascript",
        parser: Vk.configure({
          props: [zk.V.add({
            IfStatement: (0, zk.u)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, zk.u)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: zk.B,
            SwitchBody: kk => {
              let mk = kk.textAfter,
                Gk = /^\s*\}/.test(mk),
                Qk = /^\s*(case|default)\b/.test(mk);
              return kk.baseIndent + (Gk ? 0 : Qk ? 1 : 2) * kk.unit
            },
            Block: (0, zk.z)({
              closing: "}"
            }),
            ArrowFunction: kk => kk.baseIndent + kk.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, zk.u)({
              except: /^\s*{/
            }),
            JSXElement(kk) {
              let mk = /^\s*<\//.test(kk.textAfter);
              return kk.lineIndent(kk.node.from) + (mk ? 0 : kk.unit)
            },
            JSXEscape(kk) {
              let mk = /\s*\}/.test(kk.textAfter);
              return kk.lineIndent(kk.node.from) + (mk ? 0 : kk.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": kk => kk.column(kk.node.from) + kk.unit
          }), zk.M.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": zk.G,
            BlockComment: kk => ({
              from: kk.from + 2,
              to: kk.to - 2
            }),
            JSXElement(kk) {
              let mk = kk.firstChild;
              if (!mk || "JSXSelfClosingTag" == mk.name) return null;
              let Gk = kk.lastChild;
              return {
                from: mk.to,
                to: Gk.type.isError ? kk.to : Gk.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(kk) {
              var mk;
              let Gk = null === (mk = kk.firstChild) || void 0 === mk ? void 0 : mk.nextSibling,
                Qk = kk.lastChild;
              return !Gk || Gk.type.isError ? null : {
                from: Gk.to,
                to: Qk.type.isError ? kk.to : Qk.from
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
      dm = {
        test: kk => /^JSX/.test(kk.name),
        facet: (0, zk.w)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Zm = Jm.configure({
        dialect: "ts"
      }, "typescript"),
      jm = Jm.configure({
        dialect: "jsx",
        props: [zk.cb.add((kk => kk.isTop ? [dm] : void 0))]
      }),
      Mm = Jm.configure({
        dialect: "jsx ts",
        props: [zk.cb.add((kk => kk.isTop ? [dm] : void 0))]
      }, "typescript");
    let nm = kk => ({
      label: kk,
      type: "keyword"
    });
    const em = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(nm),
      Xm = em.concat(["declare", "implements", "private", "protected", "public"].map(nm));

    function Um() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        mk = kk.jsx ? kk.typescript ? Mm : jm : kk.typescript ? Zm : Jm,
        Gk = kk.typescript ? rk.concat(Xm) : fk.concat(em);
      return new zk.n(mk, [Jm.data.of({
        autocomplete: (0, Fk.s)(xm, (0, Fk.l)(Gk))
      }), Jm.data.of({
        autocomplete: Hm
      }), kk.jsx ? pm : []])
    }

    function gm(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kk.length;
      for (let Qk = null === mk || void 0 === mk ? void 0 : mk.firstChild; Qk; Qk = Qk.nextSibling)
        if ("JSXIdentifier" == Qk.name || "JSXBuiltin" == Qk.name || "JSXNamespacedName" == Qk.name || "JSXMemberExpression" == Qk.name) return kk.sliceString(Qk.from, Math.min(Qk.to, Gk));
      return ""
    }
    const lm = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      pm = yk.d.inputHandler.of(((kk, mk, Gk, Qk, hk) => {
        if ((lm ? kk.composing : kk.compositionStarted) || kk.state.readOnly || mk != Gk || ">" != Qk && "/" != Qk || !Jm.isActiveAt(kk.state, mk, -1)) return !1;
        let ck = hk(),
          {
            state: xk
          } = ck,
          Hk = xk.changeByRange((kk => {
            var mk;
            let Gk, {
                head: hk
              } = kk,
              ck = (0, zk.jb)(xk).resolveInner(hk - 1, -1);
            if ("JSXStartTag" == ck.name && (ck = ck.parent), xk.doc.sliceString(hk - 1, hk) != Qk || "JSXAttributeValue" == ck.name && ck.to > hk);
            else {
              if (">" == Qk && "JSXFragmentTag" == ck.name) return {
                range: kk,
                changes: {
                  from: hk,
                  insert: "</>"
                }
              };
              if ("/" == Qk && "JSXStartCloseTag" == ck.name) {
                let kk = ck.parent,
                  Qk = kk.parent;
                if (Qk && kk.from == hk - 2 && ((Gk = gm(xk.doc, Qk.firstChild, hk)) || "JSXFragmentTag" == (null === (mk = Qk.firstChild) || void 0 === mk ? void 0 : mk.name))) {
                  let kk = `${Gk}>`;
                  return {
                    range: Ak.k.cursor(hk + kk.length, -1),
                    changes: {
                      from: hk,
                      insert: kk
                    }
                  }
                }
              } else if (">" == Qk) {
                let mk = function(kk) {
                  for (;;) {
                    if ("JSXOpenTag" == kk.name || "JSXSelfClosingTag" == kk.name || "JSXFragmentTag" == kk.name) return kk;
                    if ("JSXEscape" == kk.name || !kk.parent) return null;
                    kk = kk.parent
                  }
                }(ck);
                if (mk && "JSXOpenTag" == mk.name && !/^\/?>|^<\//.test(xk.doc.sliceString(hk, hk + 2)) && (Gk = gm(xk.doc, mk, hk))) return {
                  range: kk,
                  changes: {
                    from: hk,
                    insert: `</${Gk}>`
                  }
                }
              }
            }
            return {
              range: kk
            }
          }));
        return !Hk.changes.empty && (kk.dispatch([ck, xk.update(Hk, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54607: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => Wk,
      E: () => pm,
      G: () => fk,
      I: () => Zm,
      M: () => Fk,
      O: () => gk,
      R: () => uk,
      T: () => ak,
      V: () => Ek,
      X: () => Ak,
      Y: () => Dk,
      Z: () => Sk,
      ab: () => Wm,
      cb: () => jk,
      db: () => Lm,
      e: () => Cm,
      gb: () => Uk,
      i: () => wk,
      jb: () => Xk,
      l: () => ek,
      n: () => Tk,
      q: () => bm,
      u: () => Vk,
      v: () => Tm,
      w: () => Zk,
      z: () => Bk
    });
    var Qk, hk = Gk(54609),
      ck = Gk(54586),
      xk = Gk(54588),
      Hk = Gk(54611),
      Jk = Gk(54596);
    const dk = new hk.h;

    function Zk(kk) {
      return ck.o.define({
        combine: kk ? mk => mk.concat(kk) : void 0
      })
    }
    const jk = new hk.h;
    class Mk {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = kk, this.name = Qk, ck.l.prototype.hasOwnProperty("tree") || Object.defineProperty(ck.l.prototype, "tree", {
          get() {
            return Xk(this)
          }
        }), this.parser = mk, this.extension = [Ik.of(this), ck.l.languageData.of(((kk, mk, Gk) => {
          let Qk = nk(kk, mk, Gk),
            hk = Qk.type.prop(dk);
          if (!hk) return [];
          let ck = kk.facet(hk),
            xk = Qk.type.prop(jk);
          if (xk) {
            let hk = Qk.resolve(mk - Qk.from, Gk);
            for (let mk of xk)
              if (mk.test(hk, kk)) {
                let Gk = kk.facet(mk.facet);
                return "replace" == mk.type ? Gk : Gk.concat(ck)
              }
          }
          return ck
        }))].concat(Gk)
      }
      isActiveAt(kk, mk) {
        return nk(kk, mk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(dk) == this.data
      }
      findRegions(kk) {
        let mk = kk.facet(Ik);
        if ((null === mk || void 0 === mk ? void 0 : mk.data) == this.data) return [{
          from: 0,
          to: kk.doc.length
        }];
        if (!mk || !mk.allowsNesting) return [];
        let Gk = [],
          Qk = (kk, mk) => {
            if (kk.prop(dk) == this.data) return void Gk.push({
              from: mk,
              to: mk + kk.length
            });
            let ck = kk.prop(hk.h.mounted);
            if (ck) {
              if (ck.tree.prop(dk) == this.data) {
                if (ck.overlay)
                  for (let kk of ck.overlay) Gk.push({
                    from: kk.from + mk,
                    to: kk.to + mk
                  });
                else Gk.push({
                  from: mk,
                  to: mk + kk.length
                });
                return
              }
              if (ck.overlay) {
                let kk = Gk.length;
                if (Qk(ck.tree, ck.overlay[0].from + mk), Gk.length > kk) return
              }
            }
            for (let Gk = 0; Gk < kk.children.length; Gk++) {
              let ck = kk.children[Gk];
              ck instanceof hk.A && Qk(ck, kk.positions[Gk] + mk)
            }
          };
        return Qk(Xk(kk), 0), Gk
      }
      get allowsNesting() {
        return !0
      }
    }

    function nk(kk, mk, Gk) {
      let Qk = kk.facet(Ik),
        ck = Xk(kk).topNode;
      if (!Qk || Qk.allowsNesting)
        for (let xk = ck; xk; xk = xk.enter(mk, Gk, hk.f.ExcludeBuffers | hk.f.EnterBracketed)) xk.type.isTop && (ck = xk);
      return ck
    }
    Mk.setState = ck.C.define();
    class ek extends Mk {
      constructor(kk, mk, Gk) {
        super(kk, mk, [], Gk), this.parser = mk
      }
      static define(kk) {
        let mk = Zk(kk.languageData);
        return new ek(mk, kk.parser.configure({
          props: [dk.add((kk => kk.isTop ? mk : void 0))]
        }), kk.name)
      }
      configure(kk, mk) {
        return new ek(this.data, this.parser.configure(kk), mk || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function Xk(kk) {
      let mk = kk.field(Mk.state, !1);
      return mk ? mk.tree : hk.A.empty
    }

    function Uk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.doc.length;
      var Gk;
      return (null === (Gk = kk.field(Mk.state, !1)) || void 0 === Gk ? void 0 : Gk.context.isDone(mk)) || !1
    }

    function gk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.viewport.to,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Qk = function(kk, mk) {
          let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var Qk;
          let hk = null === (Qk = kk.field(Mk.state, !1)) || void 0 === Qk ? void 0 : Qk.context;
          if (!hk) return null;
          let ck = hk.viewport;
          hk.updateViewport({
            from: 0,
            to: mk
          });
          let xk = hk.isDone(mk) || hk.work(Gk, mk) ? hk.tree : null;
          return hk.updateViewport(ck), xk
        }(kk.state, mk, Gk);
      return Qk != Xk(kk.state) && kk.dispatch({}), !!Qk
    }
    class lk {
      constructor(kk) {
        this.doc = kk, this.cursorPos = 0, this.string = "", this.cursor = kk.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(kk) {
        return this.string = this.cursor.next(kk - this.cursorPos).value, this.cursorPos = kk + this.string.length, this.cursorPos - this.string.length
      }
      chunk(kk) {
        return this.syncTo(kk), this.string
      }
      get lineChunks() {
        return !0
      }
      read(kk, mk) {
        let Gk = this.cursorPos - this.string.length;
        return kk < Gk || mk >= this.cursorPos ? this.doc.sliceString(kk, mk) : this.string.slice(kk - Gk, mk - Gk)
      }
    }
    let pk = null;
    class qk {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          Qk = arguments.length > 3 ? arguments[3] : void 0,
          hk = arguments.length > 4 ? arguments[4] : void 0,
          ck = arguments.length > 5 ? arguments[5] : void 0,
          xk = arguments.length > 6 ? arguments[6] : void 0,
          Hk = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = kk, this.state = mk, this.fragments = Gk, this.tree = Qk, this.treeLen = hk, this.viewport = ck, this.skipped = xk, this.scheduleOn = Hk, this.parse = null, this.tempSkipped = []
      }
      static create(kk, mk, Gk) {
        return new qk(kk, mk, [], hk.A.empty, 0, Gk, [], null)
      }
      startParse() {
        return this.parser.startParse(new lk(this.state.doc), this.fragments)
      }
      work(kk, mk) {
        return null != mk && mk >= this.state.doc.length && (mk = void 0), this.tree != hk.A.empty && this.isDone(null !== mk && void 0 !== mk ? mk : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Gk;
          if ("number" == typeof kk) {
            let mk = Date.now() + kk;
            kk = () => Date.now() > mk
          }
          for (this.parse || (this.parse = this.startParse()), null != mk && (null == this.parse.stoppedAt || this.parse.stoppedAt > mk) && mk < this.state.doc.length && this.parse.stopAt(mk);;) {
            let Qk = this.parse.advance();
            if (Qk) {
              if (this.fragments = this.withoutTempSkipped(hk.w.addTree(Qk, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Gk = this.parse.stoppedAt) && void 0 !== Gk ? Gk : this.state.doc.length, this.tree = Qk, this.parse = null, !(this.treeLen < (null !== mk && void 0 !== mk ? mk : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (kk()) return !1
          }
        }))
      }
      takeTree() {
        let kk, mk;
        this.parse && (kk = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > kk) && this.parse.stopAt(kk), this.withContext((() => {
          for (; !(mk = this.parse.advance()););
        })), this.treeLen = kk, this.tree = mk, this.fragments = this.withoutTempSkipped(hk.w.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(kk) {
        let mk = pk;
        pk = this;
        try {
          return kk()
        } finally {
          pk = mk
        }
      }
      withoutTempSkipped(kk) {
        for (let mk; mk = this.tempSkipped.pop();) kk = Ck(kk, mk.from, mk.to);
        return kk
      }
      changes(kk, mk) {
        let {
          fragments: Gk,
          tree: Qk,
          treeLen: ck,
          viewport: xk,
          skipped: Hk
        } = this;
        if (this.takeTree(), !kk.empty) {
          let mk = [];
          if (kk.iterChangedRanges(((kk, Gk, Qk, hk) => mk.push({
              fromA: kk,
              toA: Gk,
              fromB: Qk,
              toB: hk
            }))), Gk = hk.w.applyChanges(Gk, mk), Qk = hk.A.empty, ck = 0, xk = {
              from: kk.mapPos(xk.from, -1),
              to: kk.mapPos(xk.to, 1)
            }, this.skipped.length) {
            Hk = [];
            for (let mk of this.skipped) {
              let Gk = kk.mapPos(mk.from, 1),
                Qk = kk.mapPos(mk.to, -1);
              Gk < Qk && Hk.push({
                from: Gk,
                to: Qk
              })
            }
          }
        }
        return new qk(this.parser, mk, Gk, Qk, ck, xk, Hk, this.scheduleOn)
      }
      updateViewport(kk) {
        if (this.viewport.from == kk.from && this.viewport.to == kk.to) return !1;
        this.viewport = kk;
        let mk = this.skipped.length;
        for (let Gk = 0; Gk < this.skipped.length; Gk++) {
          let {
            from: mk,
            to: Qk
          } = this.skipped[Gk];
          mk < kk.to && Qk > kk.from && (this.fragments = Ck(this.fragments, mk, Qk), this.skipped.splice(Gk--, 1))
        }
        return !(this.skipped.length >= mk) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(kk, mk) {
        this.skipped.push({
          from: kk,
          to: mk
        })
      }
      static getSkippingParser(kk) {
        return new class extends hk.t {
          createParse(mk, Gk, Qk) {
            let ck = Qk[0].from,
              xk = Qk[Qk.length - 1].to;
            return {
              parsedPos: ck,
              advance() {
                let mk = pk;
                if (mk) {
                  for (let kk of Qk) mk.tempSkipped.push(kk);
                  kk && (mk.scheduleOn = mk.scheduleOn ? Promise.all([mk.scheduleOn, kk]) : kk)
                }
                return this.parsedPos = xk, new hk.A(hk.n.none, [], [], xk - ck)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(kk) {
        kk = Math.min(kk, this.state.doc.length);
        let mk = this.fragments;
        return this.treeLen >= kk && mk.length && 0 == mk[0].from && mk[0].to >= kk
      }
      static get() {
        return pk
      }
    }

    function Ck(kk, mk, Gk) {
      return hk.w.applyChanges(kk, [{
        fromA: mk,
        toA: Gk,
        fromB: mk,
        toB: Gk
      }])
    }
    class Rk {
      constructor(kk) {
        this.context = kk, this.tree = kk.tree
      }
      apply(kk) {
        if (!kk.docChanged && this.tree == this.context.tree) return this;
        let mk = this.context.changes(kk.changes, kk.state),
          Gk = this.context.treeLen == kk.startState.doc.length ? void 0 : Math.max(kk.changes.mapPos(this.context.treeLen), mk.viewport.to);
        return mk.work(20, Gk) || mk.takeTree(), new Rk(mk)
      }
      static init(kk) {
        let mk = Math.min(3e3, kk.doc.length),
          Gk = qk.create(kk.facet(Ik).parser, kk, {
            from: 0,
            to: mk
          });
        return Gk.work(20, mk) || Gk.takeTree(), new Rk(Gk)
      }
    }
    Mk.state = ck.G.define({
      create: Rk.init,
      update(kk, mk) {
        for (let Gk of mk.effects)
          if (Gk.is(Mk.setState)) return Gk.value;
        return mk.startState.facet(Ik) != mk.state.facet(Ik) ? Rk.init(mk.state) : kk.apply(mk)
      }
    });
    let Pk = kk => {
      let mk = setTimeout((() => kk()), 500);
      return () => clearTimeout(mk)
    };
    "undefined" != typeof requestIdleCallback && (Pk = kk => {
      let mk = -1,
        Gk = setTimeout((() => {
          mk = requestIdleCallback(kk, {
            timeout: 400
          })
        }), 100);
      return () => mk < 0 ? clearTimeout(Gk) : cancelIdleCallback(mk)
    });
    const Lk = "undefined" != typeof navigator && (null === (Qk = navigator.scheduling) || void 0 === Qk ? void 0 : Qk.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      ik = xk.h.fromClass(class {
        constructor(kk) {
          this.view = kk, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(kk) {
          let mk = this.view.state.field(Mk.state).context;
          (mk.updateViewport(kk.view.viewport) || this.view.viewport.to > mk.treeLen) && this.scheduleWork(), (kk.docChanged || kk.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(mk)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: kk
          } = this.view, mk = kk.field(Mk.state);
          mk.tree == mk.context.tree && mk.context.isDone(kk.doc.length) || (this.working = Pk(this.work))
        }
        work(kk) {
          this.working = null;
          let mk = Date.now();
          if (this.chunkEnd < mk && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = mk + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Gk,
            viewport: {
              to: Qk
            }
          } = this.view, hk = Gk.field(Mk.state);
          if (hk.tree == hk.context.tree && hk.context.isDone(Qk + 1e5)) return;
          let ck = Date.now() + Math.min(this.chunkBudget, 100, kk && !Lk ? Math.max(25, kk.timeRemaining() - 5) : 1e9),
            xk = hk.context.treeLen < Qk && Gk.doc.length > Qk + 1e3,
            Hk = hk.context.work((() => Lk && Lk() || Date.now() > ck), Qk + (xk ? 0 : 1e5));
          this.chunkBudget -= Date.now() - mk, (Hk || this.chunkBudget <= 0) && (hk.context.takeTree(), this.view.dispatch({
            effects: Mk.setState.of(new Rk(hk.context))
          })), this.chunkBudget > 0 && (!Hk || xk) && this.scheduleWork(), this.checkAsyncSchedule(hk.context)
        }
        checkAsyncSchedule(kk) {
          kk.scheduleOn && (this.workScheduled++, kk.scheduleOn.then((() => this.scheduleWork())).catch((kk => (0, xk.O)(this.view.state, kk))).then((() => this.workScheduled--)), kk.scheduleOn = null)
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
      Ik = ck.o.define({
        combine: kk => kk.length ? kk[0] : null,
        enables: kk => [Mk.state, ik, xk.d.contentAttributes.compute([kk], (mk => {
          let Gk = mk.facet(kk);
          return Gk && Gk.name ? {
            "data-language": Gk.name
          } : {}
        }))]
      });
    class Tk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = kk, this.support = mk, this.extension = [kk, mk]
      }
    }
    const vk = ck.o.define(),
      Sk = ck.o.define({
        combine: kk => {
          if (!kk.length) return "  ";
          let mk = kk[0];
          if (!mk || /\S/.test(mk) || Array.from(mk).some((kk => kk != mk[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(kk[0]));
          return mk
        }
      });

    function uk(kk) {
      let mk = kk.facet(Sk);
      return 9 == mk.charCodeAt(0) ? kk.tabSize * mk.length : mk.length
    }

    function Dk(kk, mk) {
      let Gk = "",
        Qk = kk.tabSize,
        hk = kk.facet(Sk)[0];
      if ("\t" == hk) {
        for (; mk >= Qk;) Gk += "\t", mk -= Qk;
        hk = " "
      }
      for (let ck = 0; ck < mk; ck++) Gk += hk;
      return Gk
    }

    function ak(kk, mk) {
      kk instanceof ck.l && (kk = new wk(kk));
      for (let Qk of kk.state.facet(vk)) {
        let Gk = Qk(kk, mk);
        if (void 0 !== Gk) return Gk
      }
      let Gk = Xk(kk.state);
      return Gk.length >= mk ? function(kk, mk, Gk) {
        let Qk = mk.resolveStack(Gk),
          hk = mk.resolveInner(Gk, -1).resolve(Gk, 0).enterUnfinishedNodesBefore(Gk);
        if (hk != Qk.node) {
          let kk = [];
          for (let mk = hk; mk && !(mk.from < Qk.node.from || mk.to > Qk.node.to || mk.from == Qk.node.from && mk.type == Qk.node.type); mk = mk.parent) kk.push(mk);
          for (let mk = kk.length - 1; mk >= 0; mk--) Qk = {
            node: kk[mk],
            next: Qk
          }
        }
        return Yk(Qk, kk, Gk)
      }(kk, Gk, mk) : null
    }
    class wk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = kk, this.options = mk, this.unit = uk(kk)
      }
      lineAt(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gk = this.state.doc.lineAt(kk),
          {
            simulateBreak: Qk,
            simulateDoubleBreak: hk
          } = this.options;
        return null != Qk && Qk >= Gk.from && Qk <= Gk.to ? hk && Qk == kk ? {
          text: "",
          from: kk
        } : (mk < 0 ? Qk < kk : Qk <= kk) ? {
          text: Gk.text.slice(Qk - Gk.from),
          from: Qk
        } : {
          text: Gk.text.slice(0, Qk - Gk.from),
          from: Gk.from
        } : Gk
      }
      textAfterPos(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && kk == this.options.simulateBreak) return "";
        let {
          text: Gk,
          from: Qk
        } = this.lineAt(kk, mk);
        return Gk.slice(kk - Qk, Math.min(Gk.length, kk + 100 - Qk))
      }
      column(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Gk,
            from: Qk
          } = this.lineAt(kk, mk),
          hk = this.countColumn(Gk, kk - Qk),
          ck = this.options.overrideIndentation ? this.options.overrideIndentation(Qk) : -1;
        return ck > -1 && (hk += ck - this.countColumn(Gk, Gk.search(/\S|$/))), hk
      }
      countColumn(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.length;
        return (0, ck.W)(kk, this.state.tabSize, mk)
      }
      lineIndent(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Gk,
            from: Qk
          } = this.lineAt(kk, mk),
          hk = this.options.overrideIndentation;
        if (hk) {
          let kk = hk(Qk);
          if (kk > -1) return kk
        }
        return this.countColumn(Gk, Gk.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const Ek = new hk.h;

    function Yk(kk, mk, Gk) {
      for (let Qk = kk; Qk; Qk = Qk.next) {
        let kk = Ok(Qk.node);
        if (kk) return kk(bk.create(mk, Gk, Qk))
      }
      return 0
    }

    function Ok(kk) {
      let mk = kk.type.prop(Ek);
      if (mk) return mk;
      let Gk, Qk = kk.firstChild;
      if (Qk && (Gk = Qk.type.prop(hk.h.closedBy))) {
        let mk = kk.lastChild,
          Qk = mk && Gk.indexOf(mk.name) > -1;
        return kk => Nk(kk, !0, 1, void 0, Qk && ! function(kk) {
          return kk.pos == kk.options.simulateBreak && kk.options.simulateDoubleBreak
        }(kk) ? mk.from : void 0)
      }
      return null == kk.parent ? Kk : null
    }

    function Kk() {
      return 0
    }
    class bk extends wk {
      constructor(kk, mk, Gk) {
        super(kk.state, kk.options), this.base = kk, this.pos = mk, this.context = Gk
      }
      get node() {
        return this.context.node
      }
      static create(kk, mk, Gk) {
        return new bk(kk, mk, Gk)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(kk) {
        let mk = this.state.doc.lineAt(kk.from);
        for (;;) {
          let Gk = kk.resolve(mk.from);
          for (; Gk.parent && Gk.parent.from == Gk.from;) Gk = Gk.parent;
          if (tk(Gk, kk)) break;
          mk = this.state.doc.lineAt(Gk.from)
        }
        return this.lineIndent(mk.from)
      }
      continue () {
        return Yk(this.context.next, this.base, this.pos)
      }
    }

    function tk(kk, mk) {
      for (let Gk = mk; Gk; Gk = Gk.parent)
        if (kk == Gk) return !0;
      return !1
    }

    function Bk(kk) {
      let {
        closing: mk,
        align: Gk = !0,
        units: Qk = 1
      } = kk;
      return kk => Nk(kk, Gk, Qk, mk)
    }

    function Nk(kk, mk, Gk, Qk, hk) {
      let ck = kk.textAfter,
        xk = ck.match(/^\s*/)[0].length,
        Hk = Qk && ck.slice(xk, xk + Qk.length) == Qk || hk == kk.pos + xk,
        Jk = mk ? function(kk) {
          let mk = kk.node,
            Gk = mk.childAfter(mk.from),
            Qk = mk.lastChild;
          if (!Gk) return null;
          let hk = kk.options.simulateBreak,
            ck = kk.state.doc.lineAt(Gk.from),
            xk = null == hk || hk <= ck.from ? ck.to : Math.min(ck.to, hk);
          for (let Hk = Gk.to;;) {
            let kk = mk.childAfter(Hk);
            if (!kk || kk == Qk) return null;
            if (!kk.type.isSkipped) {
              if (kk.from >= xk) return null;
              let mk = /^ */.exec(ck.text.slice(Gk.to - ck.from))[0].length;
              return {
                from: Gk.from,
                to: Gk.to + mk
              }
            }
            Hk = kk.to
          }
        }(kk) : null;
      return Jk ? Hk ? kk.column(Jk.from) : kk.column(Jk.to) : kk.baseIndent + (Hk ? 0 : kk.unit * Gk)
    }
    const Wk = kk => kk.baseIndent;

    function Vk() {
      let {
        except: kk,
        units: mk = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Gk => {
        let Qk = kk && kk.test(Gk.textAfter);
        return Gk.baseIndent + (Qk ? 0 : mk * Gk.unit)
      }
    }
    const zk = 200;

    function Ak() {
      return ck.l.transactionFilter.of((kk => {
        if (!kk.docChanged || !kk.isUserEvent("input.type") && !kk.isUserEvent("input.complete")) return kk;
        let mk = kk.startState.languageDataAt("indentOnInput", kk.startState.selection.main.head);
        if (!mk.length) return kk;
        let Gk = kk.newDoc,
          {
            head: Qk
          } = kk.newSelection.main,
          hk = Gk.lineAt(Qk);
        if (Qk > hk.from + zk) return kk;
        let ck = Gk.sliceString(hk.from, Qk);
        if (!mk.some((kk => kk.test(ck)))) return kk;
        let {
          state: xk
        } = kk, Hk = -1, Jk = [];
        for (let {
            head: dk
          }
          of xk.selection.RM) {
          let kk = xk.doc.lineAt(dk);
          if (kk.from == Hk) continue;
          Hk = kk.from;
          let mk = ak(xk, kk.from);
          if (null == mk) continue;
          let Gk = /^\s*/.exec(kk.text)[0],
            Qk = Dk(xk, mk);
          Gk != Qk && Jk.push({
            from: kk.from,
            to: kk.from + Gk.length,
            insert: Qk
          })
        }
        return Jk.length ? [kk, {
          changes: Jk,
          sequential: !0
        }] : kk
      }))
    }
    const yk = ck.o.define(),
      Fk = new hk.h;

    function fk(kk) {
      let mk = kk.firstChild,
        Gk = kk.lastChild;
      return mk && mk.to < Gk.from ? {
        from: mk.to,
        to: Gk.type.isError ? kk.to : Gk.from
      } : null
    }

    function rk(kk) {
      let mk = kk.lastChild;
      return mk && mk.to == kk.to && mk.type.isError
    }

    function sk(kk, mk, Gk) {
      for (let Qk of kk.facet(yk)) {
        let hk = Qk(kk, mk, Gk);
        if (hk) return hk
      }
      return function(kk, mk, Gk) {
        let Qk = Xk(kk);
        if (Qk.length < Gk) return null;
        let hk = null;
        for (let ck = Qk.resolveStack(Gk, 1); ck; ck = ck.next) {
          let xk = ck.node;
          if (xk.to <= Gk || xk.from > Gk) continue;
          if (hk && xk.from < mk) break;
          let Hk = xk.type.prop(Fk);
          if (Hk && (xk.to < Qk.length - 50 || Qk.length == kk.doc.length || !rk(xk))) {
            let Qk = Hk(xk, kk);
            Qk && Qk.from <= Gk && Qk.from >= mk && Qk.to > Gk && (hk = Qk)
          }
        }
        return hk
      }(kk, mk, Gk)
    }

    function km(kk, mk) {
      let Gk = mk.mapPos(kk.from, 1),
        Qk = mk.mapPos(kk.to, -1);
      return Gk >= Qk ? void 0 : {
        from: Gk,
        to: Qk
      }
    }
    const mm = ck.C.define({
        map: km
      }),
      Gm = ck.C.define({
        map: km
      });

    function Qm(kk) {
      let mk = [];
      for (let {
          head: Gk
        }
        of kk.state.selection.RM) mk.some((kk => kk.from <= Gk && kk.to >= Gk)) || mk.push(kk.lineBlockAt(Gk));
      return mk
    }
    const hm = ck.G.define({
      create: () => xk.b.none,
      update(kk, mk) {
        mk.isUserEvent("delete") && mk.changes.iterChangedRanges(((mk, Gk) => kk = cm(kk, mk, Gk))), kk = kk.map(mk.changes);
        for (let Gk of mk.effects)
          if (Gk.is(mm) && !Hm(kk, Gk.value.from, Gk.value.to)) {
            let {
              preparePlaceholder: Qk
            } = mk.state.facet(Mm), hk = Qk ? xk.b.replace({
              widget: new Um(Qk(mk.state, Gk.value))
            }) : Xm;
            kk = kk.update({
              add: [hk.range(Gk.value.from, Gk.value.to)]
            })
          } else Gk.is(Gm) && (kk = kk.update({
            filter: (kk, mk) => Gk.value.from != kk || Gk.value.to != mk,
            filterFrom: Gk.value.from,
            filterTo: Gk.value.to
          }));
        return mk.selection && (kk = cm(kk, mk.selection.main.head)), kk
      },
      provide: kk => xk.d.uG.from(kk),
      toJSON(kk, mk) {
        let Gk = [];
        return kk.between(0, mk.doc.length, ((kk, mk) => {
          Gk.push(kk, mk)
        })), Gk
      },
      fromJSON(kk) {
        if (!Array.isArray(kk) || kk.length % 2) throw new RangeError("Invalid JSON for fold state");
        let mk = [];
        for (let Gk = 0; Gk < kk.length;) {
          let Qk = kk[Gk++],
            hk = kk[Gk++];
          if ("number" != typeof Qk || "number" != typeof hk) throw new RangeError("Invalid JSON for fold state");
          mk.push(Xm.range(Qk, hk))
        }
        return xk.b.set(mk, !0)
      }
    });

    function cm(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk,
        Qk = !1;
      return kk.between(mk, Gk, ((kk, hk) => {
        kk < Gk && hk > mk && (Qk = !0)
      })), Qk ? kk.update({
        filterFrom: mk,
        filterTo: Gk,
        filter: (kk, Qk) => kk >= Gk || Qk <= mk
      }) : kk
    }

    function xm(kk, mk, Gk) {
      var Qk;
      let hk = null;
      return null === (Qk = kk.field(hm, !1)) || void 0 === Qk || Qk.between(mk, Gk, ((kk, mk) => {
        (!hk || hk.from > kk) && (hk = {
          from: kk,
          to: mk
        })
      })), hk
    }

    function Hm(kk, mk, Gk) {
      let Qk = !1;
      return kk.between(mk, mk, ((kk, hk) => {
        kk == mk && hk == Gk && (Qk = !0)
      })), Qk
    }

    function Jm(kk, mk) {
      return kk.field(hm, !1) ? mk : mk.concat(ck.C.appendConfig.of(nm()))
    }

    function dm(kk, mk) {
      let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        Qk = kk.state.doc.lineAt(mk.from).number,
        hk = kk.state.doc.lineAt(mk.to).number;
      return xk.d.announce.of(`${kk.state.phrase(Gk?"Folded lines":"Unfolded lines")} ${Qk} ${kk.state.phrase("to")} ${hk}.`)
    }
    const Zm = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: kk => {
          for (let mk of Qm(kk)) {
            let Gk = sk(kk.state, mk.from, mk.to);
            if (Gk) return kk.dispatch({
              effects: Jm(kk.state, [mm.of(Gk), dm(kk, Gk)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: kk => {
          if (!kk.state.field(hm, !1)) return !1;
          let mk = [];
          for (let Gk of Qm(kk)) {
            let Qk = xm(kk.state, Gk.from, Gk.to);
            Qk && mk.push(Gm.of(Qk), dm(kk, Qk, !1))
          }
          return mk.length && kk.dispatch({
            effects: mk
          }), mk.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: kk => {
          let {
            state: mk
          } = kk, Gk = [];
          for (let Qk = 0; Qk < mk.doc.length;) {
            let hk = kk.lineBlockAt(Qk),
              ck = sk(mk, hk.from, hk.to);
            ck && Gk.push(mm.of(ck)), Qk = (ck ? kk.lineBlockAt(ck.to) : hk).to + 1
          }
          return Gk.length && kk.dispatch({
            effects: Jm(kk.state, Gk)
          }), !!Gk.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: kk => {
          let mk = kk.state.field(hm, !1);
          if (!mk || !mk.size) return !1;
          let Gk = [];
          return mk.between(0, kk.state.doc.length, ((kk, mk) => {
            Gk.push(Gm.of({
              from: kk,
              to: mk
            }))
          })), kk.dispatch({
            effects: Gk
          }), !0
        }
      }],
      jm = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      Mm = ck.o.define({
        combine: kk => (0, ck.U)(kk, jm)
      });

    function nm(kk) {
      let mk = [hm, qm];
      return kk && mk.push(Mm.of(kk)), mk
    }

    function em(kk, mk) {
      let {
        state: Gk
      } = kk, Qk = Gk.facet(Mm), hk = mk => {
        let Gk = kk.lineBlockAt(kk.posAtDOM(mk.target)),
          Qk = xm(kk.state, Gk.from, Gk.to);
        Qk && kk.dispatch({
          effects: Gm.of(Qk)
        }), mk.preventDefault()
      };
      if (Qk.placeholderDOM) return Qk.placeholderDOM(kk, hk, mk);
      let ck = document.createElement("span");
      return ck.textContent = Qk.placeholderText, ck.setAttribute("aria-label", Gk.phrase("folded code")), ck.title = Gk.phrase("unfold"), ck.className = "cm-foldPlaceholder", ck.onclick = hk, ck
    }
    const Xm = xk.b.replace({
      widget: new class extends xk.k {
        toDOM(kk) {
          return em(kk, null)
        }
      }
    });
    class Um extends xk.k {
      constructor(kk) {
        super(), this.value = kk
      }
      eq(kk) {
        return this.value == kk.value
      }
      toDOM(kk) {
        return em(kk, this.value)
      }
    }
    const gm = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class lm extends xk.f {
      constructor(kk, mk) {
        super(), this.config = kk, this.open = mk
      }
      eq(kk) {
        return this.config == kk.config && this.open == kk.open
      }
      toDOM(kk) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let mk = document.createElement("span");
        return mk.textContent = this.open ? this.config.openText : this.config.closedText, mk.title = kk.state.phrase(this.open ? "Fold line" : "Unfold line"), mk
      }
    }

    function pm() {
      let kk = {
          ...gm,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        mk = new lm(kk, !0),
        Gk = new lm(kk, !1),
        Qk = xk.h.fromClass(class {
          constructor(kk) {
            this.from = kk.viewport.from, this.markers = this.buildMarkers(kk)
          }
          update(mk) {
            (mk.docChanged || mk.viewportChanged || mk.startState.facet(Ik) != mk.state.facet(Ik) || mk.startState.field(hm, !1) != mk.state.field(hm, !1) || Xk(mk.startState) != Xk(mk.state) || kk.foldingChanged(mk)) && (this.markers = this.buildMarkers(mk.view))
          }
          buildMarkers(kk) {
            let Qk = new ck.u;
            for (let hk of kk.viewportLineBlocks) {
              let ck = xm(kk.state, hk.from, hk.to) ? Gk : sk(kk.state, hk.from, hk.to) ? mk : null;
              ck && Qk.add(hk.from, hk.from, ck)
            }
            return Qk.finish()
          }
        }),
        {
          domEventHandlers: hk
        } = kk;
      return [Qk, (0, xk.x)({
        class: "cm-foldGutter",
        markers(kk) {
          var mk;
          return (null === (mk = kk.plugin(Qk)) || void 0 === mk ? void 0 : mk.markers) || ck.w.empty
        },
        initialSpacer: () => new lm(kk, !1),
        domEventHandlers: {
          ...hk,
          click: (kk, mk, Gk) => {
            if (hk.click && hk.click(kk, mk, Gk)) return !0;
            let Qk = xm(kk.state, mk.from, mk.to);
            if (Qk) return kk.dispatch({
              effects: Gm.of(Qk)
            }), !0;
            let ck = sk(kk.state, mk.from, mk.to);
            return !!ck && (kk.dispatch({
              effects: mm.of(ck)
            }), !0)
          }
        }
      }), nm()]
    }
    const qm = xk.d.baseTheme({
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
    class Cm {
      constructor(kk, mk) {
        let Gk;

        function Qk(kk) {
          let mk = Jk.d.newName();
          return (Gk || (Gk = Object.create(null)))["." + mk] = kk, mk
        }
        this.specs = kk;
        const hk = "string" == typeof mk.all ? mk.all : mk.all ? Qk(mk.all) : void 0,
          ck = mk.scope;
        this.scope = ck instanceof Mk ? kk => kk.prop(dk) == ck.data : ck ? kk => kk == ck : void 0, this.style = (0, Hk.g)(kk.map((kk => ({
          tag: kk.tag,
          class: kk.class || Qk(Object.assign({}, kk, {
            tag: null
          }))
        }))), {
          all: hk
        }).style, this.module = Gk ? new Jk.d(Gk) : null, this.themeType = mk.themeType
      }
      static define(kk, mk) {
        return new Cm(kk, mk || {})
      }
    }
    const om = ck.o.define(),
      Rm = ck.o.define({
        combine: kk => kk.length ? [kk[0]] : null
      });

    function Pm(kk) {
      let mk = kk.facet(om);
      return mk.length ? mk : kk.facet(Rm)
    }

    function Lm(kk, mk) {
      let Gk, Qk = [Im];
      return kk instanceof Cm && (kk.module && Qk.push(xk.d.styleModule.of(kk.module)), Gk = kk.themeType), (null === mk || void 0 === mk ? void 0 : mk.fallback) ? Qk.push(Rm.of(kk)) : Gk ? Qk.push(om.computeN([xk.d.darkTheme], (mk => mk.facet(xk.d.darkTheme) == ("dark" == Gk) ? [kk] : []))) : Qk.push(om.of(kk)), Qk
    }
    class im {
      constructor(kk) {
        this.markCache = Object.create(null), this.tree = Xk(kk.state), this.uG = this.buildDeco(kk, Pm(kk.state)), this.decoratedTo = kk.viewport.to
      }
      update(kk) {
        let mk = Xk(kk.state),
          Gk = Pm(kk.state),
          Qk = Gk != Pm(kk.startState),
          {
            viewport: hk
          } = kk.view,
          ck = kk.changes.mapPos(this.decoratedTo, 1);
        mk.length < hk.to && !Qk && mk.type == this.tree.type && ck >= hk.to ? (this.uG = this.uG.map(kk.changes), this.decoratedTo = ck) : (mk != this.tree || kk.viewportChanged || Qk) && (this.tree = mk, this.uG = this.buildDeco(kk.view, Gk), this.decoratedTo = hk.to)
      }
      buildDeco(kk, mk) {
        if (!mk || !this.tree.length) return xk.b.none;
        let Gk = new ck.u;
        for (let {
            from: Qk,
            to: hk
          }
          of kk.mGk)(0, Hk.d)(this.tree, mk, ((kk, mk, Qk) => {
          Gk.add(kk, mk, this.markCache[Qk] || (this.markCache[Qk] = xk.b.mark({
            class: Qk
          })))
        }), Qk, hk);
        return Gk.finish()
      }
    }
    const Im = ck.q.high(xk.h.fromClass(im, {
        uG: kk => kk.uG
      })),
      Tm = Cm.define([{
        tag: Hk.h.meta,
        color: "#404740"
      }, {
        tag: Hk.h.link,
        textDecoration: "underline"
      }, {
        tag: Hk.h.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: Hk.h.emphasis,
        fontStyle: "italic"
      }, {
        tag: Hk.h.strong,
        fontWeight: "bold"
      }, {
        tag: Hk.h.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Hk.h.keyword,
        color: "#708"
      }, {
        tag: [Hk.h.atom, Hk.h.bool, Hk.h.url, Hk.h.contentSeparator, Hk.h.labelName],
        color: "#219"
      }, {
        tag: [Hk.h.literal, Hk.h.inserted],
        color: "#164"
      }, {
        tag: [Hk.h.string, Hk.h.deleted],
        color: "#a11"
      }, {
        tag: [Hk.h.regexp, Hk.h.escape, Hk.h.special(Hk.h.string)],
        color: "#e40"
      }, {
        tag: Hk.h.definition(Hk.h.variableName),
        color: "#00f"
      }, {
        tag: Hk.h.local(Hk.h.variableName),
        color: "#30a"
      }, {
        tag: [Hk.h.typeName, Hk.h.namespace],
        color: "#085"
      }, {
        tag: Hk.h.className,
        color: "#167"
      }, {
        tag: [Hk.h.special(Hk.h.variableName), Hk.h.macroName],
        color: "#256"
      }, {
        tag: Hk.h.definition(Hk.h.propertyName),
        color: "#00c"
      }, {
        tag: Hk.h.comment,
        color: "#940"
      }, {
        tag: Hk.h.invalid,
        color: "#f00"
      }]),
      Sm = xk.d.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      um = 1e4,
      Dm = "()[]{}",
      am = ck.o.define({
        combine: kk => (0, ck.U)(kk, {
          afterCursor: !0,
          brackets: Dm,
          maxScanDistance: um,
          renderMatch: Ym
        })
      }),
      wm = xk.b.mark({
        class: "cm-matchingBracket"
      }),
      Em = xk.b.mark({
        class: "cm-nonmatchingBracket"
      });

    function Ym(kk) {
      let mk = [],
        Gk = kk.matched ? wm : Em;
      return mk.push(Gk.range(kk.start.from, kk.start.to)), kk.end && mk.push(Gk.range(kk.end.from, kk.end.to)), mk
    }

    function Om(kk) {
      let mk = [],
        Gk = kk.facet(am);
      for (let Qk of kk.selection.RM) {
        if (!Qk.empty) continue;
        let hk = Wm(kk, Qk.head, -1, Gk) || Qk.head > 0 && Wm(kk, Qk.head - 1, 1, Gk) || Gk.afterCursor && (Wm(kk, Qk.head, 1, Gk) || Qk.head < kk.doc.length && Wm(kk, Qk.head + 1, -1, Gk));
        hk && (mk = mk.concat(Gk.renderMatch(hk, kk)))
      }
      return xk.b.set(mk, !0)
    }
    const Km = [xk.h.fromClass(class {
      constructor(kk) {
        this.paused = !1, this.uG = Om(kk.state)
      }
      update(kk) {
        (kk.docChanged || kk.selectionSet || this.paused) && (kk.view.composing ? (this.uG = this.uG.map(kk.changes), this.paused = !0) : (this.uG = Om(kk.state), this.paused = !1))
      }
    }, {
      uG: kk => kk.uG
    }), Sm];

    function bm() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [am.of(kk), Km]
    }
    const tm = new hk.h;

    function Bm(kk, mk, Gk) {
      let Qk = kk.prop(mk < 0 ? hk.h.openedBy : hk.h.closedBy);
      if (Qk) return Qk;
      if (1 == kk.name.length) {
        let Qk = Gk.indexOf(kk.name);
        if (Qk > -1 && Qk % 2 == (mk < 0 ? 1 : 0)) return [Gk[Qk + mk]]
      }
      return null
    }

    function Nm(kk) {
      let mk = kk.type.prop(tm);
      return mk ? mk(kk.node) : kk
    }

    function Wm(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        hk = Qk.maxScanDistance || um,
        ck = Qk.brackets || Dm,
        xk = Xk(kk),
        Hk = xk.resolveInner(mk, Gk);
      for (let Jk = Hk; Jk; Jk = Jk.parent) {
        let Qk = Bm(Jk.type, Gk, ck);
        if (Qk && Jk.from < Jk.to) {
          let hk = Nm(Jk);
          if (hk && (Gk > 0 ? mk >= hk.from && mk < hk.to : mk > hk.from && mk <= hk.to)) return Vm(kk, mk, Gk, Jk, hk, Qk, ck)
        }
      }
      return function(kk, mk, Gk, Qk, hk, ck, xk) {
        if (Gk < 0 ? !mk : mk == kk.doc.length) return null;
        let Hk = Gk < 0 ? kk.sliceDoc(mk - 1, mk) : kk.sliceDoc(mk, mk + 1),
          Jk = xk.indexOf(Hk);
        if (Jk < 0 || Jk % 2 == 0 != Gk > 0) return null;
        let dk = {
            from: Gk < 0 ? mk - 1 : mk,
            to: Gk > 0 ? mk + 1 : mk
          },
          Zk = kk.doc.iterRange(mk, Gk > 0 ? kk.doc.length : 0),
          jk = 0;
        for (let Mk = 0; !Zk.next().done && Mk <= ck;) {
          let kk = Zk.value;
          Gk < 0 && (Mk += kk.length);
          let ck = mk + Mk * Gk;
          for (let mk = Gk > 0 ? 0 : kk.length - 1, Hk = Gk > 0 ? kk.length : -1; mk != Hk; mk += Gk) {
            let Hk = xk.indexOf(kk[mk]);
            if (!(Hk < 0 || Qk.resolveInner(ck + mk, 1).type != hk))
              if (Hk % 2 == 0 == Gk > 0) jk++;
              else {
                if (1 == jk) return {
                  start: dk,
                  end: {
                    from: ck + mk,
                    to: ck + mk + 1
                  },
                  matched: Hk >> 1 == Jk >> 1
                };
                jk--
              }
          }
          Gk > 0 && (Mk += kk.length)
        }
        return Zk.done ? {
          start: dk,
          matched: !1
        } : null
      }(kk, mk, Gk, xk, Hk.type, hk, ck)
    }

    function Vm(kk, mk, Gk, Qk, hk, ck, xk) {
      let Hk = Qk.parent,
        Jk = {
          from: hk.from,
          to: hk.to
        },
        dk = 0,
        Zk = null === Hk || void 0 === Hk ? void 0 : Hk.cursor();
      if (Zk && (Gk < 0 ? Zk.childBefore(Qk.from) : Zk.childAfter(Qk.to)))
        do {
          if (Gk < 0 ? Zk.to <= Qk.from : Zk.from >= Qk.to) {
            if (0 == dk && ck.indexOf(Zk.type.name) > -1 && Zk.from < Zk.to) {
              let kk = Nm(Zk);
              return {
                start: Jk,
                end: kk ? {
                  from: kk.from,
                  to: kk.to
                } : void 0,
                matched: !0
              }
            }
            if (Bm(Zk.type, Gk, xk)) dk++;
            else if (Bm(Zk.type, -Gk, xk)) {
              if (0 == dk) {
                let kk = Nm(Zk);
                return {
                  start: Jk,
                  end: kk && kk.from < kk.to ? {
                    from: kk.from,
                    to: kk.to
                  } : void 0,
                  matched: !1
                }
              }
              dk--
            }
          }
        } while (Gk < 0 ? Zk.prevSibling() : Zk.nextSibling());
      return {
        start: Jk,
        matched: !1
      }
    }
    const zm = Object.create(null),
      Am = [hk.n.none],
      ym = [],
      Fm = Object.create(null),
      fm = Object.create(null);
    for (let [kG, mG] of [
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
      ]) fm[kG] = sm(zm, mG);

    function rm(kk, mk) {
      ym.indexOf(kk) > -1 || (ym.push(kk), console.warn(mk))
    }

    function sm(kk, mk) {
      let Gk = [];
      for (let hk of mk.split(" ")) {
        let mk = [];
        for (let Gk of hk.split(".")) {
          let Qk = kk[Gk] || Hk.h[Gk];
          Qk ? "function" == typeof Qk ? mk.length ? mk = mk.map(Qk) : rm(Gk, `Modifier ${Gk} used at start of tag`) : mk.length ? rm(Gk, `Tag ${Gk} used as modifier`) : mk = Array.isArray(Qk) ? Qk : [Qk] : rm(Gk, `Unknown highlighting tag ${Gk}`)
        }
        for (let kk of mk) Gk.push(kk)
      }
      if (!Gk.length) return 0;
      let Qk = mk.replace(/ /g, "_"),
        ck = Qk + " " + Gk.map((kk => kk.id)),
        xk = Fm[ck];
      if (xk) return xk.id;
      let Jk = Fm[ck] = hk.n.define({
        id: Am.length,
        name: Qk,
        props: [(0, Hk.f)({
          [Qk]: Gk
        })]
      });
      return Am.push(Jk), Jk.id
    }
    xk.c.RTL, xk.c.LTR
  },
  54629: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => pk,
      i: () => Pk
    });
    var Qk = Gk(54588),
      hk = Gk(54586),
      ck = Gk(54598);
    class xk {
      constructor(kk, mk, Gk) {
        this.from = kk, this.to = mk, this.diagnostic = Gk
      }
    }
    class Hk {
      constructor(kk, mk, Gk) {
        this.diagnostics = kk, this.panel = mk, this.selected = Gk
      }
      static init(kk, mk, Gk) {
        let ck = Gk.facet(Ck).markerFilter;
        ck && (kk = ck(kk, Gk));
        let xk = kk.slice().sort(((kk, mk) => kk.from - mk.from || kk.to - mk.to)),
          dk = new hk.u,
          Zk = [],
          jk = 0,
          Mk = Gk.doc.iter(),
          nk = 0,
          ek = Gk.doc.length;
        for (let hk = 0;;) {
          let kk, mk, Gk = hk == xk.length ? null : xk[hk];
          if (!Gk && !Zk.length) break;
          if (Zk.length) kk = jk, mk = Zk.reduce(((kk, mk) => Math.min(kk, mk.to)), Gk && Gk.from > kk ? Gk.from : 1e8);
          else {
            if (kk = Gk.from, kk > ek) break;
            mk = Gk.to, Zk.push(Gk), hk++
          }
          for (; hk < xk.length;) {
            let Gk = xk[hk];
            if (Gk.from != kk || !(Gk.to > Gk.from || Gk.to == kk)) {
              mk = Math.min(Gk.from, mk);
              break
            }
            Zk.push(Gk), hk++, mk = Math.min(Gk.to, mk)
          }
          mk = Math.min(mk, ek);
          let ck = !1;
          if (Zk.some((Gk => Gk.from == kk && (Gk.to == mk || mk == ek))) && (ck = kk == mk, !ck && mk - kk < 10)) {
            let Gk = kk - (nk + Mk.value.length);
            Gk > 0 && (Mk.next(Gk), nk = kk);
            for (let Qk = kk;;) {
              if (Qk >= mk) {
                ck = !0;
                break
              }
              if (!Mk.lineBreak && nk + Mk.value.length > Qk) break;
              Qk = nk + Mk.value.length, nk += Mk.value.length, Mk.next()
            }
          }
          let Hk = wk(Zk);
          if (ck) dk.add(kk, kk, Qk.b.widget({
            widget: new Ik(Hk),
            diagnostics: Zk.slice()
          }));
          else {
            let Gk = Zk.reduce(((kk, mk) => mk.markClass ? kk + " " + mk.markClass : kk), "");
            dk.add(kk, mk, Qk.b.mark({
              class: "cm-lintRange cm-lintRange-" + Hk + Gk,
              diagnostics: Zk.slice(),
              inclusiveEnd: Zk.some((kk => kk.to > mk))
            }))
          }
          if (jk = mk, jk == ek) break;
          for (let Qk = 0; Qk < Zk.length; Qk++) Zk[Qk].to <= jk && Zk.splice(Qk--, 1)
        }
        let Xk = dk.finish();
        return new Hk(Xk, mk, Jk(Xk))
      }
    }

    function Jk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Qk = null;
      return kk.between(Gk, 1e9, ((kk, Gk, hk) => {
        let {
          spec: ck
        } = hk;
        if (!(mk && ck.diagnostics.indexOf(mk) < 0))
          if (Qk) {
            if (ck.diagnostics.indexOf(Qk.diagnostic) < 0) return !1;
            Qk = new xk(Qk.from, Gk, Qk.diagnostic)
          } else Qk = new xk(kk, Gk, mk || ck.diagnostics[0])
      })), Qk
    }

    function dk(kk, mk) {
      let Gk = mk.pos,
        Qk = mk.end || Gk,
        hk = kk.state.facet(Ck).hideOn(kk, Gk, Qk);
      if (null != hk) return hk;
      let ck = kk.startState.doc.lineAt(mk.pos);
      return !(!kk.effects.some((kk => kk.is(jk))) && !kk.changes.touchesRange(ck.from, Math.max(ck.to, Qk)))
    }

    function Zk(kk, mk) {
      return kk.field(ek, !1) ? mk : mk.concat(hk.C.appendConfig.of(Ek))
    }
    const jk = hk.C.define(),
      Mk = hk.C.define(),
      nk = hk.C.define(),
      ek = hk.G.define({
        create: () => new Hk(Qk.b.none, null, null),
        update(kk, mk) {
          if (mk.docChanged && kk.diagnostics.size) {
            let Gk = kk.diagnostics.map(mk.changes),
              Qk = null,
              hk = kk.panel;
            if (kk.selected) {
              let hk = mk.changes.mapPos(kk.selected.from, 1);
              Qk = Jk(Gk, kk.selected.diagnostic, hk) || Jk(Gk, null, hk)
            }!Gk.size && hk && mk.state.facet(Ck).autoPanel && (hk = null), kk = new Hk(Gk, hk, Qk)
          }
          for (let Gk of mk.effects)
            if (Gk.is(jk)) {
              let Qk = mk.state.facet(Ck).autoPanel ? Gk.value.length ? vk.open : null : kk.panel;
              kk = Hk.init(Gk.value, Qk, mk.state)
            } else Gk.is(Mk) ? kk = new Hk(kk.diagnostics, Gk.value ? vk.open : null, kk.selected) : Gk.is(nk) && (kk = new Hk(kk.diagnostics, kk.panel, Gk.value));
          return kk
        },
        provide: kk => [Qk.X.from(kk, (kk => kk.panel)), Qk.d.uG.from(kk, (kk => kk.diagnostics))]
      });
    const Xk = Qk.b.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function Uk(kk, mk, Gk) {
      let Qk, {
          diagnostics: hk
        } = kk.state.field(ek),
        ck = -1,
        xk = -1;
      hk.between(mk - (Gk < 0 ? 1 : 0), mk + (Gk > 0 ? 1 : 0), ((kk, hk, Hk) => {
        let {
          spec: Jk
        } = Hk;
        if (mk >= kk && mk <= hk && (kk == hk || (mk > kk || Gk > 0) && (mk < hk || Gk < 0))) return Qk = Jk.diagnostics, ck = kk, xk = hk, !1
      }));
      let Hk = kk.state.facet(Ck).tooltipFilter;
      return Qk && Hk && (Qk = Hk(Qk, kk.state)), Qk ? {
        pos: ck,
        end: xk,
        above: kk.state.doc.lineAt(ck).to < xk,
        create: () => ({
          dom: gk(kk, Qk)
        })
      } : null
    }

    function gk(kk, mk) {
      return (0, ck.b)("ul", {
        class: "cm-tooltip-lint"
      }, mk.map((mk => ik(kk, mk, !1))))
    }
    const lk = kk => {
        let mk = kk.state.field(ek, !1);
        return !(!mk || !mk.panel) && (kk.dispatch({
          effects: Mk.of(!1)
        }), !0)
      },
      pk = [{
        key: "Mod-Shift-m",
        run: kk => {
          let mk = kk.state.field(ek, !1);
          mk && mk.panel || kk.dispatch({
            effects: Zk(kk.state, [Mk.of(!0)])
          });
          let Gk = (0, Qk.r)(kk, vk.open);
          return Gk && Gk.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: kk => {
          let mk = kk.state.field(ek, !1);
          if (!mk) return !1;
          let Gk = kk.state.selection.main,
            Qk = Jk(mk.diagnostics, null, Gk.to + 1);
          return !(!Qk && (Qk = Jk(mk.diagnostics, null, 0), !Qk || Qk.from == Gk.from && Qk.to == Gk.to)) && (kk.dispatch({
            selection: {
              anchor: Qk.from,
              head: Qk.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      qk = Qk.h.fromClass(class {
        constructor(kk) {
          this.view = kk, this.timeout = -1, this.set = !0;
          let {
            delay: mk
          } = kk.state.facet(Ck);
          this.lintTime = Date.now() + mk, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, mk)
        }
        run() {
          clearTimeout(this.timeout);
          let kk = Date.now();
          if (kk < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - kk);
          else {
            this.set = !1;
            let {
              state: kk
            } = this.view, {
              sources: mk
            } = kk.facet(Ck);
            mk.length && function(kk, mk, Gk) {
              let Qk = [],
                hk = -1;
              for (let ck of kk) ck.then((Gk => {
                Qk.push(Gk), clearTimeout(hk), Qk.length == kk.length ? mk(Qk) : hk = setTimeout((() => mk(Qk)), 200)
              }), Gk)
            }(mk.map((kk => Promise.resolve(kk(this.view)))), (mk => {
              this.view.state.doc == kk.doc && this.view.dispatch(function(kk, mk) {
                return {
                  effects: Zk(kk, [jk.of(mk)])
                }
              }(this.view.state, mk.reduce(((kk, mk) => kk.concat(mk)))))
            }), (kk => {
              (0, Qk.O)(this.view.state, kk)
            }))
          }
        }
        update(kk) {
          let mk = kk.state.facet(Ck);
          (kk.docChanged || mk != kk.startState.facet(Ck) || mk.needsRefresh && mk.needsRefresh(kk)) && (this.lintTime = Date.now() + mk.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, mk.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const Ck = hk.o.define({
      combine: kk => ({
        sources: kk.map((kk => kk.source)).filter((kk => null != kk)),
        ...(0, hk.U)(kk.map((kk => kk.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Rk,
          tooltipFilter: Rk,
          needsRefresh: (kk, mk) => kk ? mk ? Gk => kk(Gk) || mk(Gk) : kk : mk,
          hideOn: (kk, mk) => kk ? mk ? (Gk, Qk, hk) => kk(Gk, Qk, hk) || mk(Gk, Qk, hk) : kk : mk,
          autoPanel: (kk, mk) => kk || mk
        })
      })
    });

    function Rk(kk, mk) {
      return kk ? mk ? (Gk, Qk) => mk(kk(Gk, Qk), Qk) : kk : mk
    }

    function Pk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [Ck.of({
        source: kk,
        config: mk
      }), qk, Ek]
    }

    function Lk(kk) {
      let mk = [];
      if (kk) kk: for (let {
          name: Gk
        }
        of kk) {
        for (let kk = 0; kk < Gk.length; kk++) {
          let Qk = Gk[kk];
          if (/[a-zA-Z]/.test(Qk) && !mk.some((kk => kk.toLowerCase() == Qk.toLowerCase()))) {
            mk.push(Qk);
            continue kk
          }
        }
        mk.push("")
      }
      return mk
    }

    function ik(kk, mk, Gk) {
      var Qk;
      let hk = Gk ? Lk(mk.actions) : [];
      return (0, ck.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + mk.severity
      }, (0, ck.b)("span", {
        class: "cm-diagnosticText"
      }, mk.renderMessage ? mk.renderMessage(kk) : mk.message), null === (Qk = mk.actions) || void 0 === Qk ? void 0 : Qk.map(((Gk, Qk) => {
        let xk = !1,
          Hk = Qk => {
            if (Qk.preventDefault(), xk) return;
            xk = !0;
            let hk = Jk(kk.state.field(ek).diagnostics, mk);
            hk && Gk.apply(kk, hk.from, hk.to)
          },
          {
            name: dk
          } = Gk,
          Zk = hk[Qk] ? dk.indexOf(hk[Qk]) : -1,
          jk = Zk < 0 ? dk : [dk.slice(0, Zk), (0, ck.b)("u", dk.slice(Zk, Zk + 1)), dk.slice(Zk + 1)],
          Mk = Gk.markClass ? " " + Gk.markClass : "";
        return (0, ck.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + Mk,
          onclick: Hk,
          onmousedown: Hk,
          "aria-label": ` Action: ${dk}${Zk<0?"":` (access key "${hk[Qk]})"`}.`
        }, jk)
      })), mk.source && (0, ck.b)("div", {
        class: "cm-diagnosticSource"
      }, mk.source))
    }
    class Ik extends Qk.k {
      constructor(kk) {
        super(), this.sev = kk
      }
      eq(kk) {
        return kk.sev == this.sev
      }
      toDOM() {
        return (0, ck.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class Tk {
      constructor(kk, mk) {
        this.diagnostic = mk, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = ik(kk, mk, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class vk {
      constructor(kk) {
        this.view = kk, this.items = [];
        this.list = (0, ck.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: mk => {
            if (!(mk.ctrlKey || mk.altKey || mk.metaKey)) {
              if (27 == mk.keyCode) lk(this.view), this.view.focus();
              else if (38 == mk.keyCode || 33 == mk.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == mk.keyCode || 34 == mk.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == mk.keyCode) this.moveSelection(0);
              else if (35 == mk.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == mk.keyCode) this.view.focus();
              else {
                if (!(mk.keyCode >= 65 && mk.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Gk
                  } = this.items[this.selectedIndex], Qk = Lk(Gk.actions);
                  for (let hk = 0; hk < Qk.length; hk++)
                    if (Qk[hk].toUpperCase().charCodeAt(0) == mk.keyCode) {
                      let mk = Jk(this.view.state.field(ek).diagnostics, Gk);
                      mk && Gk.actions[hk].apply(kk, mk.from, mk.to)
                    }
                }
              }
              mk.preventDefault()
            }
          },
          onclick: kk => {
            for (let mk = 0; mk < this.items.length; mk++) this.items[mk].dom.contains(kk.target) && this.moveSelection(mk)
          }
        }), this.dom = (0, ck.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, ck.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => lk(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let kk = this.view.state.field(ek).selected;
        if (!kk) return -1;
        for (let mk = 0; mk < this.items.length; mk++)
          if (this.items[mk].diagnostic == kk.diagnostic) return mk;
        return -1
      }
      update() {
        let {
          diagnostics: kk,
          selected: mk
        } = this.view.state.field(ek), Gk = 0, Qk = !1, hk = null, ck = new Set;
        for (kk.between(0, this.view.state.doc.length, ((kk, xk, Hk) => {
            let {
              spec: Jk
            } = Hk;
            for (let dk of Jk.diagnostics) {
              if (ck.has(dk)) continue;
              ck.add(dk);
              let kk, xk = -1;
              for (let mk = Gk; mk < this.items.length; mk++)
                if (this.items[mk].diagnostic == dk) {
                  xk = mk;
                  break
                } xk < 0 ? (kk = new Tk(this.view, dk), this.items.splice(Gk, 0, kk), Qk = !0) : (kk = this.items[xk], xk > Gk && (this.items.splice(Gk, xk - Gk), Qk = !0)), mk && kk.diagnostic == mk.diagnostic ? kk.dom.hasAttribute("aria-selected") || (kk.dom.setAttribute("aria-selected", "true"), hk = kk) : kk.dom.hasAttribute("aria-selected") && kk.dom.removeAttribute("aria-selected"), Gk++
            }
          })); Gk < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) Qk = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new Tk(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), Qk = !0), hk ? (this.list.setAttribute("aria-activedescendant", hk.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: hk.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: kk => {
            let {
              sel: mk,
              panel: Gk
            } = kk, Qk = Gk.height / this.list.offsetHeight;
            mk.top < Gk.top ? this.list.scrollTop -= (Gk.top - mk.top) / Qk : mk.bottom > Gk.bottom && (this.list.scrollTop += (mk.bottom - Gk.bottom) / Qk)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), Qk && this.sync()
      }
      sync() {
        let kk = this.list.firstChild;

        function mk() {
          let mk = kk;
          kk = mk.nextSibling, mk.remove()
        }
        for (let Gk of this.items)
          if (Gk.dom.parentNode == this.list) {
            for (; kk != Gk.dom;) mk();
            kk = Gk.dom.nextSibling
          } else this.list.insertBefore(Gk.dom, kk);
        for (; kk;) mk()
      }
      moveSelection(kk) {
        if (this.selectedIndex < 0) return;
        let mk = Jk(this.view.state.field(ek).diagnostics, this.items[kk].diagnostic);
        mk && this.view.dispatch({
          selection: {
            anchor: mk.from,
            head: mk.to
          },
          scrollIntoView: !0,
          effects: nk.of(mk)
        })
      }
      static open(kk) {
        return new vk(kk)
      }
    }

    function Sk(kk) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(kk)}</svg>')`
    }

    function uk(kk) {
      return Sk(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${kk}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Dk = Qk.d.baseTheme({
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
        backgroundImage: uk("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: uk("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: uk("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: uk("#66d")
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

    function ak(kk) {
      return "error" == kk ? 4 : "warning" == kk ? 3 : "info" == kk ? 2 : 1
    }

    function wk(kk) {
      let mk = "hint",
        Gk = 1;
      for (let Qk of kk) {
        let kk = ak(Qk.severity);
        kk > Gk && (Gk = kk, mk = Qk.severity)
      }
      return mk
    }
    Qk.f;
    const Ek = [ek, Qk.d.uG.compute([ek], (kk => {
      let {
        selected: mk,
        panel: Gk
      } = kk.field(ek);
      return mk && Gk && mk.from != mk.to ? Qk.b.set([Xk.range(mk.from, mk.to)]) : Qk.b.none
    })), (0, Qk.G)(Uk, {
      hideOn: dk
    }), Dk]
  },
  54626: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => sk,
      g: () => gk,
      i: () => km
    });
    var Qk = Gk(54588),
      hk = Gk(54586),
      ck = Gk(54598);
    const xk = "function" == typeof String.prototype.normalize ? kk => kk.normalize("NFKD") : kk => kk;
    class Hk {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk.length,
          hk = arguments.length > 4 ? arguments[4] : void 0,
          ck = arguments.length > 5 ? arguments[5] : void 0;
        this.test = ck, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = kk.iterRange(Gk, Qk), this.bufferStart = Gk, this.normalize = hk ? kk => hk(xk(kk)) : xk, this.query = this.normalize(mk)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, hk.O)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let kk = this.peek();
          if (kk < 0) return this.done = !0, this;
          let mk = (0, hk._)(kk),
            Gk = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, hk.S)(kk);
          let Qk = this.normalize(mk);
          if (Qk.length)
            for (let hk = 0, ck = Gk;; hk++) {
              let kk = Qk.charCodeAt(hk),
                xk = this.match(kk, ck, this.bufferPos + this.bufferStart);
              if (hk == Qk.length - 1) {
                if (xk) return this.value = xk, this;
                break
              }
              ck == Gk && hk < mk.length && mk.charCodeAt(hk) == kk && ck++
            }
        }
      }
      match(kk, mk, Gk) {
        let Qk = null;
        for (let hk = 0; hk < this.matches.length; hk += 2) {
          let mk = this.matches[hk],
            ck = !1;
          this.query.charCodeAt(mk) == kk && (mk == this.query.length - 1 ? Qk = {
            from: this.matches[hk + 1],
            to: Gk
          } : (this.matches[hk]++, ck = !0)), ck || (this.matches.splice(hk, 2), hk -= 2)
        }
        return this.query.charCodeAt(0) == kk && (1 == this.query.length ? Qk = {
          from: mk,
          to: Gk
        } : this.matches.push(1, mk)), Qk && this.test && !this.test(Qk.from, Qk.to, this.buffer, this.bufferStart) && (Qk = null), Qk
      }
    }
    "undefined" != typeof Symbol && (Hk.prototype[Symbol.iterator] = function() {
      return this
    });
    const Jk = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      dk = "gm" + (null == /x/.unicode ? "" : "u");
    class Zk {
      constructor(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.length;
        if (this.text = kk, this.to = hk, this.curLine = "", this.done = !1, this.value = Jk, /\\[sWDnr]|\n|\r|\[\^/.test(mk)) return new nk(kk, mk, Gk, Qk, hk);
        this.re = new RegExp(mk, dk + ((null === Gk || void 0 === Gk ? void 0 : Gk.ignoreCase) ? "i" : "")), this.test = null === Gk || void 0 === Gk ? void 0 : Gk.test, this.iter = kk.iter();
        let ck = kk.lineAt(Qk);
        this.curLineStart = ck.from, this.matchPos = ek(kk, Qk), this.getLine(this.curLineStart)
      }
      getLine(kk) {
        this.iter.next(kk), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let kk = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = kk;
          let mk = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (mk) {
            let Gk = this.curLineStart + mk.index,
              Qk = Gk + mk[0].length;
            if (this.matchPos = ek(this.text, Qk + (Gk == Qk ? 1 : 0)), Gk == this.curLineStart + this.curLine.length && this.nextLine(), (Gk < Qk || Gk > this.value.to) && (!this.test || this.test(Gk, Qk, mk))) return this.value = {
              from: Gk,
              to: Qk,
              match: mk
            }, this;
            kk = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), kk = 0
          }
        }
      }
    }
    const jk = new WeakMap;
    class Mk {
      constructor(kk, mk) {
        this.from = kk, this.text = mk
      }
      get to() {
        return this.from + this.text.length
      }
      static get(kk, mk, Gk) {
        let Qk = jk.get(kk);
        if (!Qk || Qk.from >= Gk || Qk.to <= mk) {
          let Qk = new Mk(mk, kk.sliceString(mk, Gk));
          return jk.set(kk, Qk), Qk
        }
        if (Qk.from == mk && Qk.to == Gk) return Qk;
        let {
          text: hk,
          from: ck
        } = Qk;
        return ck > mk && (hk = kk.sliceString(mk, ck) + hk, ck = mk), Qk.to < Gk && (hk += kk.sliceString(Qk.to, Gk)), jk.set(kk, new Mk(ck, hk)), new Mk(mk, hk.slice(mk - ck, Gk - ck))
      }
    }
    class nk {
      constructor(kk, mk, Gk, Qk, hk) {
        this.text = kk, this.to = hk, this.done = !1, this.value = Jk, this.matchPos = ek(kk, Qk), this.re = new RegExp(mk, dk + ((null === Gk || void 0 === Gk ? void 0 : Gk.ignoreCase) ? "i" : "")), this.test = null === Gk || void 0 === Gk ? void 0 : Gk.test, this.flat = Mk.get(kk, Qk, this.chunkEnd(Qk + 5e3))
      }
      chunkEnd(kk) {
        return kk >= this.to ? this.to : this.text.lineAt(kk).to
      }
      next() {
        for (;;) {
          let kk = this.re.lastIndex = this.matchPos - this.flat.from,
            mk = this.re.exec(this.flat.text);
          if (mk && !mk[0] && mk.index == kk && (this.re.lastIndex = kk + 1, mk = this.re.exec(this.flat.text)), mk) {
            let kk = this.flat.from + mk.index,
              Gk = kk + mk[0].length;
            if ((this.flat.to >= this.to || mk.index + mk[0].length <= this.flat.text.length - 10) && (!this.test || this.test(kk, Gk, mk))) return this.value = {
              from: kk,
              to: Gk,
              match: mk
            }, this.matchPos = ek(this.text, Gk + (kk == Gk ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = Mk.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function ek(kk, mk) {
      if (mk >= kk.length) return mk;
      let Gk, Qk = kk.lineAt(mk);
      for (; mk < Qk.to && (Gk = Qk.text.charCodeAt(mk - Qk.from)) >= 56320 && Gk < 57344;) mk++;
      return mk
    }
    "undefined" != typeof Symbol && (Zk.prototype[Symbol.iterator] = nk.prototype[Symbol.iterator] = function() {
      return this
    });
    const Xk = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      Uk = hk.o.define({
        combine: kk => (0, hk.U)(kk, Xk, {
          highlightWordAroundCursor: (kk, mk) => kk || mk,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function gk(kk) {
      let mk = [Rk, Ck];
      return kk && mk.push(Uk.of(kk)), mk
    }
    const lk = Qk.b.mark({
        class: "cm-selectionMatch"
      }),
      pk = Qk.b.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function qk(kk, mk, Gk, Qk) {
      return (0 == Gk || kk(mk.sliceDoc(Gk - 1, Gk)) != hk.g.Word) && (Qk == mk.doc.length || kk(mk.sliceDoc(Qk, Qk + 1)) != hk.g.Word)
    }
    const Ck = Qk.h.fromClass(class {
        constructor(kk) {
          this.uG = this.getDeco(kk)
        }
        update(kk) {
          (kk.selectionSet || kk.docChanged || kk.viewportChanged) && (this.uG = this.getDeco(kk.view))
        }
        getDeco(kk) {
          let mk = kk.state.facet(Uk),
            {
              state: Gk
            } = kk,
            ck = Gk.selection;
          if (ck.RM.length > 1) return Qk.b.none;
          let xk, Jk = ck.main,
            dk = null;
          if (Jk.empty) {
            if (!mk.highlightWordAroundCursor) return Qk.b.none;
            let kk = Gk.wordAt(Jk.head);
            if (!kk) return Qk.b.none;
            dk = Gk.charCategorizer(Jk.head), xk = Gk.sliceDoc(kk.from, kk.to)
          } else {
            let kk = Jk.to - Jk.from;
            if (kk < mk.minSelectionLength || kk > 200) return Qk.b.none;
            if (mk.wholeWords) {
              if (xk = Gk.sliceDoc(Jk.from, Jk.to), dk = Gk.charCategorizer(Jk.head), !qk(dk, Gk, Jk.from, Jk.to) || ! function(kk, mk, Gk, Qk) {
                  return kk(mk.sliceDoc(Gk, Gk + 1)) == hk.g.Word && kk(mk.sliceDoc(Qk - 1, Qk)) == hk.g.Word
                }(dk, Gk, Jk.from, Jk.to)) return Qk.b.none
            } else if (xk = Gk.sliceDoc(Jk.from, Jk.to), !xk) return Qk.b.none
          }
          let Zk = [];
          for (let hk of kk.mGk) {
            let kk = new Hk(Gk.doc, xk, hk.from, hk.to);
            for (; !kk.next().done;) {
              let {
                from: hk,
                to: ck
              } = kk.value;
              if ((!dk || qk(dk, Gk, hk, ck)) && (Jk.empty && hk <= Jk.from && ck >= Jk.to ? Zk.push(pk.range(hk, ck)) : (hk >= Jk.to || ck <= Jk.from) && Zk.push(lk.range(hk, ck)), Zk.length > mk.maxMatches)) return Qk.b.none
            }
          }
          return Qk.b.set(Zk)
        }
      }, {
        uG: kk => kk.uG
      }),
      Rk = Qk.d.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const Pk = hk.o.define({
      combine: kk => (0, hk.U)(kk, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: kk => new mm(kk),
        scrollToMatch: kk => Qk.d.scrollIntoView(kk)
      })
    });
    class Lk {
      constructor(kk) {
        this.search = kk.search, this.caseSensitive = !!kk.caseSensitive, this.literal = !!kk.literal, this.regexp = !!kk.regexp, this.replace = kk.replace || "", this.valid = !!this.search && (!this.regexp || function(kk) {
          try {
            return new RegExp(kk, dk), !0
          } catch (mk) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!kk.wholeWord, this.test = kk.test
      }
      unquote(kk) {
        return this.literal ? kk : kk.replace(/\\([nrt\\])/g, ((kk, mk) => "n" == mk ? "\n" : "r" == mk ? "\r" : "t" == mk ? "\t" : "\\"))
      }
      eq(kk) {
        return this.search == kk.search && this.replace == kk.replace && this.caseSensitive == kk.caseSensitive && this.regexp == kk.regexp && this.wholeWord == kk.wholeWord && this.test == kk.test
      }
      create() {
        return this.regexp ? new Dk(this) : new Tk(this)
      }
      getCursor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gk = arguments.length > 2 ? arguments[2] : void 0,
          Qk = kk.doc ? kk : hk.l.create({
            doc: kk
          });
        return null == Gk && (Gk = Qk.doc.length), this.regexp ? vk(this, Qk, mk, Gk) : Ik(this, Qk, mk, Gk)
      }
    }
    class ik {
      constructor(kk) {
        this.spec = kk
      }
    }

    function Ik(kk, mk, Gk, Qk) {
      let ck;
      var xk, Jk;
      return kk.wholeWord && (xk = mk.doc, Jk = mk.charCategorizer(mk.selection.main.head), ck = (kk, mk, Gk, Qk) => ((Qk > kk || Qk + Gk.length < mk) && (Qk = Math.max(0, kk - 2), Gk = xk.sliceString(Qk, Math.min(xk.length, mk + 2))), (Jk(Sk(Gk, kk - Qk)) != hk.g.Word || Jk(uk(Gk, kk - Qk)) != hk.g.Word) && (Jk(uk(Gk, mk - Qk)) != hk.g.Word || Jk(Sk(Gk, mk - Qk)) != hk.g.Word))), kk.test && (ck = function(kk, mk, Gk) {
        return (Qk, hk, ck, xk) => {
          if (Gk && !Gk(Qk, hk, ck, xk)) return !1;
          let Hk = Qk >= xk && hk <= xk + ck.length ? ck.slice(Qk - xk, hk - xk) : mk.doc.sliceString(Qk, hk);
          return kk(Hk, mk, Qk, hk)
        }
      }(kk.test, mk, ck)), new Hk(mk.doc, kk.unquoted, Gk, Qk, kk.caseSensitive ? void 0 : kk => kk.toLowerCase(), ck)
    }
    class Tk extends ik {
      constructor(kk) {
        super(kk)
      }
      nextMatch(kk, mk, Gk) {
        let Qk = Ik(this.spec, kk, Gk, kk.doc.length).nextOverlapping();
        if (Qk.done) {
          let Gk = Math.min(kk.doc.length, mk + this.spec.unquoted.length);
          Qk = Ik(this.spec, kk, 0, Gk).nextOverlapping()
        }
        return Qk.done || Qk.value.from == mk && Qk.value.to == Gk ? null : Qk.value
      }
      prevMatchInRange(kk, mk, Gk) {
        for (let Qk = Gk;;) {
          let Gk = Math.max(mk, Qk - 1e4 - this.spec.unquoted.length),
            hk = Ik(this.spec, kk, Gk, Qk),
            ck = null;
          for (; !hk.nextOverlapping().done;) ck = hk.value;
          if (ck) return ck;
          if (Gk == mk) return null;
          Qk -= 1e4
        }
      }
      prevMatch(kk, mk, Gk) {
        let Qk = this.prevMatchInRange(kk, 0, mk);
        return Qk || (Qk = this.prevMatchInRange(kk, Math.max(0, Gk - this.spec.unquoted.length), kk.doc.length)), !Qk || Qk.from == mk && Qk.to == Gk ? null : Qk
      }
      getReplacement(kk) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(kk, mk) {
        let Gk = Ik(this.spec, kk, 0, kk.doc.length),
          Qk = [];
        for (; !Gk.next().done;) {
          if (Qk.length >= mk) return null;
          Qk.push(Gk.value)
        }
        return Qk
      }
      highlight(kk, mk, Gk, Qk) {
        let hk = Ik(this.spec, kk, Math.max(0, mk - this.spec.unquoted.length), Math.min(Gk + this.spec.unquoted.length, kk.doc.length));
        for (; !hk.next().done;) Qk(hk.value.from, hk.value.to)
      }
    }

    function vk(kk, mk, Gk, Qk) {
      let ck;
      var xk;
      return kk.wholeWord && (xk = mk.charCategorizer(mk.selection.main.head), ck = (kk, mk, Gk) => !Gk[0].length || (xk(Sk(Gk.input, Gk.index)) != hk.g.Word || xk(uk(Gk.input, Gk.index)) != hk.g.Word) && (xk(uk(Gk.input, Gk.index + Gk[0].length)) != hk.g.Word || xk(Sk(Gk.input, Gk.index + Gk[0].length)) != hk.g.Word)), kk.test && (ck = function(kk, mk, Gk) {
        return (Qk, hk, ck) => (!Gk || Gk(Qk, hk, ck)) && kk(ck[0], mk, Qk, hk)
      }(kk.test, mk, ck)), new Zk(mk.doc, kk.search, {
        ignoreCase: !kk.caseSensitive,
        test: ck
      }, Gk, Qk)
    }

    function Sk(kk, mk) {
      return kk.slice((0, hk.X)(kk, mk, !1), mk)
    }

    function uk(kk, mk) {
      return kk.slice(mk, (0, hk.X)(kk, mk))
    }
    class Dk extends ik {
      nextMatch(kk, mk, Gk) {
        let Qk = vk(this.spec, kk, Gk, kk.doc.length).next();
        return Qk.done && (Qk = vk(this.spec, kk, 0, mk).next()), Qk.done ? null : Qk.value
      }
      prevMatchInRange(kk, mk, Gk) {
        for (let Qk = 1;; Qk++) {
          let hk = Math.max(mk, Gk - 1e4 * Qk),
            ck = vk(this.spec, kk, hk, Gk),
            xk = null;
          for (; !ck.next().done;) xk = ck.value;
          if (xk && (hk == mk || xk.from > hk + 10)) return xk;
          if (hk == mk) return null
        }
      }
      prevMatch(kk, mk, Gk) {
        return this.prevMatchInRange(kk, 0, mk) || this.prevMatchInRange(kk, Gk, kk.doc.length)
      }
      getReplacement(kk) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((mk, Gk) => {
          if ("&" == Gk) return kk.match[0];
          if ("$" == Gk) return "$";
          for (let Qk = Gk.length; Qk > 0; Qk--) {
            let mk = +Gk.slice(0, Qk);
            if (mk > 0 && mk < kk.match.length) return kk.match[mk] + Gk.slice(Qk)
          }
          return mk
        }))
      }
      matchAll(kk, mk) {
        let Gk = vk(this.spec, kk, 0, kk.doc.length),
          Qk = [];
        for (; !Gk.next().done;) {
          if (Qk.length >= mk) return null;
          Qk.push(Gk.value)
        }
        return Qk
      }
      highlight(kk, mk, Gk, Qk) {
        let hk = vk(this.spec, kk, Math.max(0, mk - 250), Math.min(Gk + 250, kk.doc.length));
        for (; !hk.next().done;) Qk(hk.value.from, hk.value.to)
      }
    }
    const ak = hk.C.define(),
      wk = hk.C.define(),
      Ek = hk.G.define({
        create: kk => new Yk(yk(kk).create(), null),
        update(kk, mk) {
          for (let Gk of mk.effects) Gk.is(ak) ? kk = new Yk(Gk.value.create(), kk.panel) : Gk.is(wk) && (kk = new Yk(kk.query, Gk.value ? Ak : null));
          return kk
        },
        provide: kk => Qk.X.from(kk, (kk => kk.panel))
      });
    class Yk {
      constructor(kk, mk) {
        this.query = kk, this.panel = mk
      }
    }
    const Ok = Qk.b.mark({
        class: "cm-searchMatch"
      }),
      Kk = Qk.b.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      bk = Qk.h.fromClass(class {
        constructor(kk) {
          this.view = kk, this.uG = this.highlight(kk.state.field(Ek))
        }
        update(kk) {
          let mk = kk.state.field(Ek);
          (mk != kk.startState.field(Ek) || kk.docChanged || kk.selectionSet || kk.viewportChanged) && (this.uG = this.highlight(mk))
        }
        highlight(kk) {
          let {
            query: mk,
            panel: Gk
          } = kk;
          if (!Gk || !mk.spec.valid) return Qk.b.none;
          let {
            view: ck
          } = this, xk = new hk.u;
          for (let Qk = 0, hk = ck.mGk, Hk = hk.length; Qk < Hk; Qk++) {
            let {
              from: kk,
              to: Gk
            } = hk[Qk];
            for (; Qk < Hk - 1 && Gk > hk[Qk + 1].from - 500;) Gk = hk[++Qk].to;
            mk.highlight(ck.state, kk, Gk, ((kk, mk) => {
              let Gk = ck.state.selection.RM.some((Gk => Gk.from == kk && Gk.to == mk));
              xk.add(kk, mk, Gk ? Kk : Ok)
            }))
          }
          return xk.finish()
        }
      }, {
        uG: kk => kk.uG
      });

    function tk(kk) {
      return mk => {
        let Gk = mk.state.field(Ek, !1);
        return Gk && Gk.query.spec.valid ? kk(mk, Gk) : rk(mk)
      }
    }
    const Bk = tk(((kk, mk) => {
        let {
          query: Gk
        } = mk, {
          to: Qk
        } = kk.state.selection.main, ck = Gk.nextMatch(kk.state, Qk, Qk);
        if (!ck) return !1;
        let xk = hk.k.single(ck.from, ck.to),
          Hk = kk.state.facet(Pk);
        return kk.dispatch({
          selection: xk,
          effects: [cm(kk, ck), Hk.scrollToMatch(xk.main, kk)],
          userEvent: "select.search"
        }), fk(kk), !0
      })),
      Nk = tk(((kk, mk) => {
        let {
          query: Gk
        } = mk, {
          state: Qk
        } = kk, {
          from: ck
        } = Qk.selection.main, xk = Gk.prevMatch(Qk, ck, ck);
        if (!xk) return !1;
        let Hk = hk.k.single(xk.from, xk.to),
          Jk = kk.state.facet(Pk);
        return kk.dispatch({
          selection: Hk,
          effects: [cm(kk, xk), Jk.scrollToMatch(Hk.main, kk)],
          userEvent: "select.search"
        }), fk(kk), !0
      })),
      Wk = tk(((kk, mk) => {
        let {
          query: Gk
        } = mk, Qk = Gk.matchAll(kk.state, 1e3);
        return !(!Qk || !Qk.length) && (kk.dispatch({
          selection: hk.k.create(Qk.map((kk => hk.k.range(kk.from, kk.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Vk = tk(((kk, mk) => {
        let {
          query: Gk
        } = mk, {
          state: ck
        } = kk, {
          from: xk,
          to: Hk
        } = ck.selection.main;
        if (ck.readOnly) return !1;
        let Jk = Gk.nextMatch(ck, xk, xk);
        if (!Jk) return !1;
        let dk, Zk, jk = Jk,
          Mk = [],
          nk = [];
        jk.from == xk && jk.to == Hk && (Zk = ck.toText(Gk.getReplacement(jk)), Mk.push({
          from: jk.from,
          to: jk.to,
          insert: Zk
        }), jk = Gk.nextMatch(ck, jk.from, jk.to), nk.push(Qk.d.announce.of(ck.phrase("replaced match on line $", ck.doc.lineAt(xk).number) + ".")));
        let ek = kk.state.changes(Mk);
        return jk && (dk = hk.k.single(jk.from, jk.to).map(ek), nk.push(cm(kk, jk)), nk.push(ck.facet(Pk).scrollToMatch(dk.main, kk))), kk.dispatch({
          changes: ek,
          selection: dk,
          effects: nk,
          userEvent: "input.replace"
        }), !0
      })),
      zk = tk(((kk, mk) => {
        let {
          query: Gk
        } = mk;
        if (kk.state.readOnly) return !1;
        let hk = Gk.matchAll(kk.state, 1e9).map((kk => {
          let {
            from: mk,
            to: Qk
          } = kk;
          return {
            from: mk,
            to: Qk,
            insert: Gk.getReplacement(kk)
          }
        }));
        if (!hk.length) return !1;
        let ck = kk.state.phrase("replaced $ matches", hk.length) + ".";
        return kk.dispatch({
          changes: hk,
          effects: Qk.d.announce.of(ck),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Ak(kk) {
      return kk.state.facet(Pk).createPanel(kk)
    }

    function yk(kk, mk) {
      var Gk, Qk, hk, ck, xk;
      let Hk = kk.selection.main,
        Jk = Hk.empty || Hk.to > Hk.from + 100 ? "" : kk.sliceDoc(Hk.from, Hk.to);
      if (mk && !Jk) return mk;
      let dk = kk.facet(Pk);
      return new Lk({
        search: (null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.literal) && void 0 !== Gk ? Gk : dk.literal) ? Jk : Jk.replace(/\n/g, "\\n"),
        caseSensitive: null !== (Qk = null === mk || void 0 === mk ? void 0 : mk.caseSensitive) && void 0 !== Qk ? Qk : dk.caseSensitive,
        literal: null !== (hk = null === mk || void 0 === mk ? void 0 : mk.literal) && void 0 !== hk ? hk : dk.literal,
        regexp: null !== (ck = null === mk || void 0 === mk ? void 0 : mk.regexp) && void 0 !== ck ? ck : dk.regexp,
        wholeWord: null !== (xk = null === mk || void 0 === mk ? void 0 : mk.wholeWord) && void 0 !== xk ? xk : dk.wholeWord
      })
    }

    function Fk(kk) {
      let mk = (0, Qk.r)(kk, Ak);
      return mk && mk.dom.querySelector("[main-field]")
    }

    function fk(kk) {
      let mk = Fk(kk);
      mk && mk == kk.root.activeElement && mk.select()
    }
    const rk = kk => {
        let mk = kk.state.field(Ek, !1);
        if (mk && mk.panel) {
          let Gk = Fk(kk);
          if (Gk && Gk != kk.root.activeElement) {
            let Qk = yk(kk.state, mk.query.spec);
            Qk.valid && kk.dispatch({
              effects: ak.of(Qk)
            }), Gk.focus(), Gk.select()
          }
        } else kk.dispatch({
          effects: [wk.of(!0), mk ? ak.of(yk(kk.state, mk.query.spec)) : hk.C.appendConfig.of(Hm)]
        });
        return !0
      },
      sk = kk => {
        let mk = kk.state.field(Ek, !1);
        if (!mk || !mk.panel) return !1;
        let Gk = (0, Qk.r)(kk, Ak);
        return Gk && Gk.dom.contains(kk.root.activeElement) && kk.focus(), kk.dispatch({
          effects: wk.of(!1)
        }), !0
      },
      km = [{
        key: "Mod-f",
        run: rk,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Bk,
        shift: Nk,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Bk,
        shift: Nk,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: sk,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk, Qk = mk.selection;
          if (Qk.RM.length > 1 || Qk.main.empty) return !1;
          let {
            from: ck,
            to: xk
          } = Qk.main, Jk = [], dk = 0;
          for (let Zk = new Hk(mk.doc, mk.sliceDoc(ck, xk)); !Zk.next().done;) {
            if (Jk.length > 1e3) return !1;
            Zk.value.from == ck && (dk = Jk.length), Jk.push(hk.k.range(Zk.value.from, Zk.value.to))
          }
          return Gk(mk.update({
            selection: hk.k.create(Jk, dk),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: kk => {
          let {
            state: mk
          } = kk, Gk = String(mk.doc.lineAt(kk.state.selection.main.head).number), {
            close: ck,
            result: xk
          } = (0, Qk.W)(kk, {
            label: mk.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Gk
            },
            focus: !0,
            submitLabel: mk.phrase("go")
          });
          return xk.then((Gk => {
            let xk = Gk && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Gk.elements.line.value);
            if (!xk) return void kk.dispatch({
              effects: ck
            });
            let Hk = mk.doc.lineAt(mk.selection.main.head),
              [, Jk, dk, Zk, jk] = xk,
              Mk = Zk ? +Zk.slice(1) : 0,
              nk = dk ? +dk : Hk.number;
            if (dk && jk) {
              let kk = nk / 100;
              Jk && (kk = kk * ("-" == Jk ? -1 : 1) + Hk.number / mk.doc.lines), nk = Math.round(mk.doc.lines * kk)
            } else dk && Jk && (nk = nk * ("-" == Jk ? -1 : 1) + Hk.number);
            let ek = mk.doc.line(Math.max(1, Math.min(mk.doc.lines, nk))),
              Xk = hk.k.cursor(ek.from + Math.max(0, Math.min(Mk, ek.length)));
            kk.dispatch({
              effects: [ck, Qk.d.scrollIntoView(Xk.from, {
                y: "center"
              })],
              selection: Xk
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk, {
            RM: ck
          } = mk.selection;
          if (ck.some((kk => kk.from === kk.to))) return (kk => {
            let {
              state: mk,
              dispatch: Gk
            } = kk, {
              selection: Qk
            } = mk, ck = hk.k.create(Qk.RM.map((kk => mk.wordAt(kk.head) || hk.k.cursor(kk.head))), Qk.mainIndex);
            return !ck.eq(Qk) && (Gk(mk.update({
              selection: ck
            })), !0)
          })({
            state: mk,
            dispatch: Gk
          });
          let xk = mk.sliceDoc(ck[0].from, ck[0].to);
          if (mk.selection.RM.some((kk => mk.sliceDoc(kk.from, kk.to) != xk))) return !1;
          let Jk = function(kk, mk) {
            let {
              main: Gk,
              RM: Qk
            } = kk.selection, hk = kk.wordAt(Gk.head), ck = hk && hk.from == Gk.from && hk.to == Gk.to;
            for (let xk = !1, Jk = new Hk(kk.doc, mk, Qk[Qk.length - 1].to);;) {
              if (Jk.next(), !Jk.done) {
                if (xk && Qk.some((kk => kk.from == Jk.value.from))) continue;
                if (ck) {
                  let mk = kk.wordAt(Jk.value.from);
                  if (!mk || mk.from != Jk.value.from || mk.to != Jk.value.to) continue
                }
                return Jk.value
              }
              if (xk) return null;
              Jk = new Hk(kk.doc, mk, 0, Math.max(0, Qk[Qk.length - 1].from - 1)), xk = !0
            }
          }(mk, xk);
          return !!Jk && (Gk(mk.update({
            selection: mk.selection.addRange(hk.k.range(Jk.from, Jk.to), !1),
            effects: Qk.d.scrollIntoView(Jk.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class mm {
      constructor(kk) {
        this.view = kk;
        let mk = this.query = kk.state.field(Ek).query.spec;

        function Gk(kk, mk, Gk) {
          return (0, ck.b)("button", {
            class: "cm-button",
            name: kk,
            onclick: mk,
            type: "button"
          }, Gk)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, ck.b)("input", {
          value: mk.search,
          placeholder: Gm(kk, "Find"),
          "aria-label": Gm(kk, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, ck.b)("input", {
          value: mk.replace,
          placeholder: Gm(kk, "Replace"),
          "aria-label": Gm(kk, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, ck.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: mk.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, ck.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: mk.regexp,
          onchange: this.commit
        }), this.wordField = (0, ck.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: mk.wholeWord,
          onchange: this.commit
        }), this.dom = (0, ck.b)("div", {
          onkeydown: kk => this.keydown(kk),
          class: "cm-search"
        }, [this.searchField, Gk("next", (() => Bk(kk)), [Gm(kk, "next")]), Gk("prev", (() => Nk(kk)), [Gm(kk, "previous")]), Gk("select", (() => Wk(kk)), [Gm(kk, "all")]), (0, ck.b)("label", null, [this.caseField, Gm(kk, "match case")]), (0, ck.b)("label", null, [this.reField, Gm(kk, "regexp")]), (0, ck.b)("label", null, [this.wordField, Gm(kk, "by word")]), ...kk.state.readOnly ? [] : [(0, ck.b)("br"), this.replaceField, Gk("replace", (() => Vk(kk)), [Gm(kk, "replace")]), Gk("replaceAll", (() => zk(kk)), [Gm(kk, "replace all")])], (0, ck.b)("button", {
          name: "close",
          onclick: () => sk(kk),
          "aria-label": Gm(kk, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let kk = new Lk({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        kk.eq(this.query) || (this.query = kk, this.view.dispatch({
          effects: ak.of(kk)
        }))
      }
      keydown(kk) {
        (0, Qk.U)(this.view, kk, "search-panel") ? kk.preventDefault(): 13 == kk.keyCode && kk.target == this.searchField ? (kk.preventDefault(), (kk.shiftKey ? Nk : Bk)(this.view)) : 13 == kk.keyCode && kk.target == this.replaceField && (kk.preventDefault(), Vk(this.view))
      }
      update(kk) {
        for (let mk of kk.transactions)
          for (let kk of mk.effects) kk.is(ak) && !kk.value.eq(this.query) && this.setQuery(kk.value)
      }
      setQuery(kk) {
        this.query = kk, this.searchField.value = kk.search, this.replaceField.value = kk.replace, this.caseField.checked = kk.caseSensitive, this.reField.checked = kk.regexp, this.wordField.checked = kk.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(Pk).top
      }
    }

    function Gm(kk, mk) {
      return kk.state.phrase(mk)
    }
    const Qm = 30,
      hm = /[\s\.,:;?!]/;

    function cm(kk, mk) {
      let {
        from: Gk,
        to: hk
      } = mk, ck = kk.state.doc.lineAt(Gk), xk = kk.state.doc.lineAt(hk).to, Hk = Math.max(ck.from, Gk - Qm), Jk = Math.min(xk, hk + Qm), dk = kk.state.sliceDoc(Hk, Jk);
      if (Hk != ck.from)
        for (let Qk = 0; Qk < Qm; Qk++)
          if (!hm.test(dk[Qk + 1]) && hm.test(dk[Qk])) {
            dk = dk.slice(Qk);
            break
          } if (Jk != xk)
        for (let Qk = dk.length - 1; Qk > dk.length - Qm; Qk--)
          if (!hm.test(dk[Qk - 1]) && hm.test(dk[Qk])) {
            dk = dk.slice(0, Qk);
            break
          } return Qk.d.announce.of(`${kk.state.phrase("current match")}. ${dk} ${kk.state.phrase("on line")} ${ck.number}.`)
    }
    const xm = Qk.d.baseTheme({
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
      Hm = [Ek, hk.q.low(bk), xm]
  },
  54588: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Dk,
      c: () => Zm,
      d: () => Ih,
      f: () => Hx,
      h: () => rm,
      k: () => Sk,
      m: () => Sc,
      o: () => rh,
      p: () => Hc,
      r: () => rc,
      v: () => yc,
      x: () => Mx,
      C: () => pc,
      y: () => ux,
      E: () => Xc,
      G: () => Ac,
      I: () => Eh,
      M: () => Ix,
      O: () => Am,
      R: () => Rc,
      S: () => Ic,
      U: () => Kh,
      W: () => Qx,
      X: () => Gx,
      Z: () => tc
    });
    for (var Qk = Gk(54586), hk = Gk(54596), ck = {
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
      }, xk = {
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
      }, Hk = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Jk = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), dk = 0; dk < 10; dk++) ck[48 + dk] = ck[96 + dk] = String(dk);
    for (dk = 1; dk <= 24; dk++) ck[dk + 111] = "F" + dk;
    for (dk = 65; dk <= 90; dk++) ck[dk] = String.fromCharCode(dk + 32), xk[dk] = String.fromCharCode(dk);
    for (var Zk in ck) xk.hasOwnProperty(Zk) || (xk[Zk] = ck[Zk]);
    var jk = Gk(54598);
    let Mk = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      nk = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const ek = /Edge\/(\d+)/.exec(Mk.userAgent),
      Xk = /MSIE \d/.test(Mk.userAgent),
      Uk = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Mk.userAgent),
      gk = !!(Xk || Uk || ek),
      lk = !gk && /gecko\/(\d+)/i.test(Mk.userAgent),
      pk = !gk && /Chrome\/(\d+)/.exec(Mk.userAgent),
      qk = "webkitFontSmoothing" in nk.documentElement.style,
      Ck = !gk && /Apple Computer/.test(Mk.vendor),
      Rk = Ck && (/Mobile\/\w+/.test(Mk.userAgent) || Mk.maxTouchPoints > 2);
    var Pk = {
      mac: Rk || /Mac/.test(Mk.platform),
      windows: /Win/.test(Mk.platform),
      linux: /Linux|X11/.test(Mk.platform),
      ie: gk,
      ie_version: Xk ? nk.documentMode || 6 : Uk ? +Uk[1] : ek ? +ek[1] : 0,
      gecko: lk,
      gecko_version: lk ? +(/Firefox\/(\d+)/.exec(Mk.userAgent) || [0, 0])[1] : 0,
      chrome: !!pk,
      chrome_version: pk ? +pk[1] : 0,
      ios: Rk,
      android: /Android\b/.test(Mk.userAgent),
      webkit: qk,
      webkit_version: qk ? +(/\bAppleWebKit\/(\d+)/.exec(Mk.userAgent) || [0, 0])[1] : 0,
      safari: Ck,
      safari_version: Ck ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(Mk.userAgent) || [0, 0])[1] : 0,
      tabSize: null != nk.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Lk(kk, mk) {
      for (let Gk in kk) "class" == Gk && mk.class ? mk.class += " " + kk.class : "style" == Gk && mk.style ? mk.style += ";" + kk.style : mk[Gk] = kk[Gk];
      return mk
    }
    const ik = Object.create(null);

    function Ik(kk, mk, Gk) {
      if (kk == mk) return !0;
      kk || (kk = ik), mk || (mk = ik);
      let Qk = Object.keys(kk),
        hk = Object.keys(mk);
      if (Qk.length - (Gk && Qk.indexOf(Gk) > -1 ? 1 : 0) != hk.length - (Gk && hk.indexOf(Gk) > -1 ? 1 : 0)) return !1;
      for (let ck of Qk)
        if (ck != Gk && (-1 == hk.indexOf(ck) || kk[ck] !== mk[ck])) return !1;
      return !0
    }

    function Tk(kk, mk, Gk) {
      let Qk = !1;
      if (mk)
        for (let hk in mk) Gk && hk in Gk || (Qk = !0, "style" == hk ? kk.style.cssText = "" : kk.removeAttribute(hk));
      if (Gk)
        for (let hk in Gk) mk && mk[hk] == Gk[hk] || (Qk = !0, "style" == hk ? kk.style.cssText = Gk[hk] : kk.setAttribute(hk, Gk[hk]));
      return Qk
    }

    function vk(kk) {
      let mk = Object.create(null);
      for (let Gk = 0; Gk < kk.attributes.length; Gk++) {
        let Qk = kk.attributes[Gk];
        mk[Qk.name] = Qk.value
      }
      return mk
    }
    class Sk {
      eq(kk) {
        return !1
      }
      updateDOM(kk, mk, Gk) {
        return !1
      }
      compare(kk) {
        return this == kk || this.constructor == kk.constructor && this.eq(kk)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(kk) {
        return !0
      }
      coordsAt(kk, mk, Gk) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(kk) {}
    }
    var uk = function(kk) {
      return kk[kk.Text = 0] = "Text", kk[kk.WidgetBefore = 1] = "WidgetBefore", kk[kk.WidgetAfter = 2] = "WidgetAfter", kk[kk.WidgetRange = 3] = "WidgetRange", kk
    }(uk || (uk = {}));
    class Dk extends Qk.y {
      constructor(kk, mk, Gk, Qk) {
        super(), this.startSide = kk, this.endSide = mk, this.widget = Gk, this.spec = Qk
      }
      get heightRelevant() {
        return !1
      }
      static mark(kk) {
        return new ak(kk)
      }
      static widget(kk) {
        let mk = Math.max(-1e4, Math.min(1e4, kk.side || 0)),
          Gk = !!kk.block;
        return mk += Gk && !kk.inlineOrder ? mk > 0 ? 3e8 : -4e8 : mk > 0 ? 1e8 : -1e8, new Ek(kk, mk, mk, Gk, kk.widget || null, !1)
      }
      static replace(kk) {
        let mk, Gk, Qk = !!kk.block;
        if (kk.isBlockGap) mk = -5e8, Gk = 4e8;
        else {
          let {
            start: hk,
            end: ck
          } = Yk(kk, Qk);
          mk = (hk ? Qk ? -3e8 : -1 : 5e8) - 1, Gk = 1 + (ck ? Qk ? 2e8 : 1 : -6e8)
        }
        return new Ek(kk, mk, Gk, Qk, kk.widget || null, !0)
      }
      static line(kk) {
        return new wk(kk)
      }
      static set(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Qk.w.of(kk, mk)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Dk.none = Qk.w.empty;
    class ak extends Dk {
      constructor(kk) {
        let {
          start: mk,
          end: Gk
        } = Yk(kk);
        super(mk ? -1 : 5e8, Gk ? 1 : -6e8, null, kk), this.tagName = kk.tagName || "span", this.attrs = kk.class && kk.attributes ? Lk(kk.attributes, {
          class: kk.class
        }) : kk.class ? {
          class: kk.class
        } : kk.attributes || ik
      }
      eq(kk) {
        return this == kk || kk instanceof ak && this.tagName == kk.tagName && Ik(this.attrs, kk.attrs)
      }
      range(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        if (kk >= mk) throw new RangeError("Mark decorations may not be empty");
        return super.range(kk, mk)
      }
    }
    ak.prototype.point = !1;
    class wk extends Dk {
      constructor(kk) {
        super(-2e8, -2e8, null, kk)
      }
      eq(kk) {
        return kk instanceof wk && this.spec.class == kk.spec.class && Ik(this.spec.attributes, kk.spec.attributes)
      }
      range(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        if (mk != kk) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(kk, mk)
      }
    }
    wk.prototype.mapMode = Qk.p.TrackBefore, wk.prototype.point = !0;
    class Ek extends Dk {
      constructor(kk, mk, Gk, hk, ck, xk) {
        super(mk, Gk, ck, kk), this.block = hk, this.isReplace = xk, this.mapMode = hk ? mk <= 0 ? Qk.p.TrackBefore : Qk.p.TrackAfter : Qk.p.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? uk.WidgetRange : this.startSide <= 0 ? uk.WidgetBefore : uk.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(kk) {
        return kk instanceof Ek && (mk = this.widget, Gk = kk.widget, mk == Gk || !!(mk && Gk && mk.compare(Gk))) && this.block == kk.block && this.startSide == kk.startSide && this.endSide == kk.endSide;
        var mk, Gk
      }
      range(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        if (this.isReplace && (kk > mk || kk == mk && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && mk != kk) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(kk, mk)
      }
    }

    function Yk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Gk,
          inclusiveEnd: Qk
        } = kk;
      return null == Gk && (Gk = kk.inclusive), null == Qk && (Qk = kk.inclusive), {
        start: null !== Gk && void 0 !== Gk ? Gk : mk,
        end: null !== Qk && void 0 !== Qk ? Qk : mk
      }
    }

    function Ok(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        hk = Gk.length - 1;
      hk >= 0 && Gk[hk] + Qk >= kk ? Gk[hk] = Math.max(Gk[hk], mk) : Gk.push(kk, mk)
    }
    Ek.prototype.point = !0;
    class Kk extends Qk.y {
      constructor(kk, mk) {
        super(), this.tagName = kk, this.attributes = mk
      }
      eq(kk) {
        return kk == this || kk instanceof Kk && this.tagName == kk.tagName && Ik(this.attributes, kk.attributes)
      }
      static create(kk) {
        return new Kk(kk.tagName, kk.attributes || ik)
      }
      static set(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return Qk.w.of(kk, mk)
      }
    }

    function bk(kk) {
      let mk;
      return mk = 11 == kk.nodeType ? kk.getSelection ? kk : kk.ownerDocument : kk, mk.getSelection()
    }

    function tk(kk, mk) {
      return !!mk && (kk == mk || kk.contains(1 != mk.nodeType ? mk.parentNode : mk))
    }

    function Bk(kk, mk) {
      if (!mk.anchorNode) return !1;
      try {
        return tk(kk, mk.anchorNode)
      } catch (Gk) {
        return !1
      }
    }

    function Nk(kk) {
      return 3 == kk.nodeType ? hm(kk, 0, kk.nodeValue.length).getClientRects() : 1 == kk.nodeType ? kk.getClientRects() : []
    }

    function Wk(kk, mk, Gk, Qk) {
      return !!Gk && (Ak(kk, mk, Gk, Qk, -1) || Ak(kk, mk, Gk, Qk, 1))
    }

    function Vk(kk) {
      for (var mk = 0;; mk++)
        if (!(kk = kk.previousSibling)) return mk
    }

    function zk(kk) {
      return 1 == kk.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(kk.nodeName)
    }

    function Ak(kk, mk, Gk, Qk, hk) {
      for (;;) {
        if (kk == Gk && mk == Qk) return !0;
        if (mk == (hk < 0 ? 0 : yk(kk))) {
          if ("DIV" == kk.nodeName) return !1;
          let Gk = kk.parentNode;
          if (!Gk || 1 != Gk.nodeType) return !1;
          mk = Vk(kk) + (hk < 0 ? 0 : 1), kk = Gk
        } else {
          if (1 != kk.nodeType) return !1;
          if (1 == (kk = kk.childNodes[mk + (hk < 0 ? -1 : 0)]).nodeType && "false" == kk.contentEditable) return !1;
          mk = hk < 0 ? yk(kk) : 0
        }
      }
    }

    function yk(kk) {
      return 3 == kk.nodeType ? kk.nodeValue.length : kk.childNodes.length
    }

    function Fk(kk, mk) {
      let Gk = mk ? kk.left : kk.right;
      return {
        left: Gk,
        right: Gk,
        top: kk.top,
        bottom: kk.bottom
      }
    }

    function fk(kk) {
      let mk = kk.visualViewport;
      return mk ? {
        left: 0,
        right: mk.width,
        top: 0,
        bottom: mk.height
      } : {
        left: 0,
        right: kk.innerWidth,
        top: 0,
        bottom: kk.innerHeight
      }
    }

    function rk(kk, mk) {
      let Gk = mk.width / kk.offsetWidth,
        Qk = mk.height / kk.offsetHeight;
      return (Gk > .995 && Gk < 1.005 || !isFinite(Gk) || Math.abs(mk.width - kk.offsetWidth) < 1) && (Gk = 1), (Qk > .995 && Qk < 1.005 || !isFinite(Qk) || Math.abs(mk.height - kk.offsetHeight) < 1) && (Qk = 1), {
        scaleX: Gk,
        scaleY: Qk
      }
    }

    function sk(kk) {
      let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Gk = kk.ownerDocument,
        Qk = null,
        hk = null;
      for (let ck = kk.parentNode; ck && (ck != Gk.body && (mk && !Qk || !hk));)
        if (1 == ck.nodeType) !hk && ck.scrollHeight > ck.clientHeight && (hk = ck), mk && !Qk && ck.scrollWidth > ck.clientWidth && (Qk = ck), ck = ck.assignedSlot || ck.parentNode;
        else {
          if (11 != ck.nodeType) break;
          ck = ck.host
        } return {
        x: Qk,
        y: hk
      }
    }
    Kk.prototype.startSide = Kk.prototype.endSide = -1;
    class km {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(kk) {
        return this.anchorNode == kk.anchorNode && this.anchorOffset == kk.anchorOffset && this.focusNode == kk.focusNode && this.focusOffset == kk.focusOffset
      }
      setRange(kk) {
        let {
          anchorNode: mk,
          focusNode: Gk
        } = kk;
        this.set(mk, Math.min(kk.anchorOffset, mk ? yk(mk) : 0), Gk, Math.min(kk.focusOffset, Gk ? yk(Gk) : 0))
      }
      set(kk, mk, Gk, Qk) {
        this.anchorNode = kk, this.anchorOffset = mk, this.focusNode = Gk, this.focusOffset = Qk
      }
    }
    let mm, Gm = null;

    function Qm(kk) {
      if (kk.setActive) return kk.setActive();
      if (Gm) return kk.focus(Gm);
      let mk = [];
      for (let Gk = kk; Gk && (mk.push(Gk, Gk.scrollTop, Gk.scrollLeft), Gk != Gk.ownerDocument); Gk = Gk.parentNode);
      if (kk.focus(null == Gm ? {
          get preventScroll() {
            return Gm = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !Gm) {
        Gm = !1;
        for (let kk = 0; kk < mk.length;) {
          let Gk = mk[kk++],
            Qk = mk[kk++],
            hk = mk[kk++];
          Gk.scrollTop != Qk && (Gk.scrollTop = Qk), Gk.scrollLeft != hk && (Gk.scrollLeft = hk)
        }
      }
    }

    function hm(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk,
        Qk = mm || (mm = document.createRange());
      return Qk.setEnd(kk, Gk), Qk.setStart(kk, mk), Qk
    }

    function cm(kk, mk, Gk, Qk) {
      let hk = {
        key: mk,
        code: mk,
        keyCode: Gk,
        which: Gk,
        cancelable: !0
      };
      Qk && ({
        altKey: hk.altKey,
        ctrlKey: hk.ctrlKey,
        shiftKey: hk.shiftKey,
        metaKey: hk.metaKey
      } = Qk);
      let ck = new KeyboardEvent("keydown", hk);
      ck.synthetic = !0, kk.dispatchEvent(ck);
      let xk = new KeyboardEvent("keyup", hk);
      return xk.synthetic = !0, kk.dispatchEvent(xk), ck.defaultPrevented || xk.defaultPrevented
    }

    function xm(kk) {
      return kk instanceof Window ? kk.pageYOffset > Math.max(0, kk.document.documentElement.scrollHeight - kk.innerHeight - 4) : kk.scrollTop > Math.max(1, kk.scrollHeight - kk.clientHeight - 4)
    }

    function Hm(kk, mk) {
      for (let Gk = kk, Qk = mk;;) {
        if (3 == Gk.nodeType && Qk > 0) return {
          node: Gk,
          offset: Qk
        };
        if (1 == Gk.nodeType && Qk > 0) {
          if ("false" == Gk.contentEditable) return null;
          Gk = Gk.childNodes[Qk - 1], Qk = yk(Gk)
        } else {
          if (!Gk.parentNode || zk(Gk)) return null;
          Qk = Vk(Gk), Gk = Gk.parentNode
        }
      }
    }

    function Jm(kk, mk) {
      for (let Gk = kk, Qk = mk;;) {
        if (3 == Gk.nodeType && Qk < Gk.nodeValue.length) return {
          node: Gk,
          offset: Qk
        };
        if (1 == Gk.nodeType && Qk < Gk.childNodes.length) {
          if ("false" == Gk.contentEditable) return null;
          Gk = Gk.childNodes[Qk], Qk = 0
        } else {
          if (!Gk.parentNode || zk(Gk)) return null;
          Qk = Vk(Gk) + 1, Gk = Gk.parentNode
        }
      }
    }
    Pk.safari && Pk.safari_version >= 26 && (Gm = !1);
    class dm {
      constructor(kk, mk) {
        let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = kk, this.offset = mk, this.precise = Gk
      }
      static before(kk, mk) {
        return new dm(kk.parentNode, Vk(kk), mk)
      }
      static after(kk, mk) {
        return new dm(kk.parentNode, Vk(kk) + 1, mk)
      }
    }
    var Zm = function(kk) {
      return kk[kk.LTR = 0] = "LTR", kk[kk.RTL = 1] = "RTL", kk
    }(Zm || (Zm = {}));
    const jm = Zm.LTR,
      Mm = Zm.RTL;

    function nm(kk) {
      let mk = [];
      for (let Gk = 0; Gk < kk.length; Gk++) mk.push(1 << +kk[Gk]);
      return mk
    }
    const em = nm("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Xm = nm("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      Um = Object.create(null),
      gm = [];
    for (let Dx of ["()", "[]", "{}"]) {
      let kk = Dx.charCodeAt(0),
        mk = Dx.charCodeAt(1);
      Um[kk] = mk, Um[mk] = -kk
    }

    function lm(kk) {
      return kk <= 247 ? em[kk] : 1424 <= kk && kk <= 1524 ? 2 : 1536 <= kk && kk <= 1785 ? Xm[kk - 1536] : 1774 <= kk && kk <= 2220 ? 4 : 8192 <= kk && kk <= 8204 ? 256 : 64336 <= kk && kk <= 65023 ? 4 : 1
    }
    const pm = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class qm {
      get dir() {
        return this.level % 2 ? Mm : jm
      }
      constructor(kk, mk, Gk) {
        this.from = kk, this.to = mk, this.level = Gk
      }
      side(kk, mk) {
        return this.dir == mk == kk ? this.to : this.from
      }
      forward(kk, mk) {
        return kk == (this.dir == mk)
      }
      static find(kk, mk, Gk, Qk) {
        let hk = -1;
        for (let ck = 0; ck < kk.length; ck++) {
          let xk = kk[ck];
          if (xk.from <= mk && xk.to >= mk) {
            if (xk.level == Gk) return ck;
            (hk < 0 || (0 != Qk ? Qk < 0 ? xk.from < mk : xk.to > mk : kk[hk].level > xk.level)) && (hk = ck)
          }
        }
        if (hk < 0) throw new RangeError("Index out of range");
        return hk
      }
    }

    function Cm(kk, mk) {
      if (kk.length != mk.length) return !1;
      for (let Gk = 0; Gk < kk.length; Gk++) {
        let Qk = kk[Gk],
          hk = mk[Gk];
        if (Qk.from != hk.from || Qk.to != hk.to || Qk.direction != hk.direction || !Cm(Qk.inner, hk.inner)) return !1
      }
      return !0
    }
    const om = [];

    function Rm(kk, mk, Gk, Qk, hk, ck, xk) {
      let Hk = Qk % 2 ? 2 : 1;
      if (Qk % 2 == hk % 2)
        for (let Jk = mk, dk = 0; Jk < Gk;) {
          let mk = !0,
            Zk = !1;
          if (dk == ck.length || Jk < ck[dk].from) {
            let kk = om[Jk];
            kk != Hk && (mk = !1, Zk = 16 == kk)
          }
          let jk = mk || 1 != Hk ? null : [],
            Mk = mk ? Qk : Qk + 1,
            nk = Jk;
          kk: for (;;)
            if (dk < ck.length && nk == ck[dk].from) {
              if (Zk) break kk;
              let ek = ck[dk];
              if (!mk)
                for (let kk = ek.to, mk = dk + 1;;) {
                  if (kk == Gk) break kk;
                  if (!(mk < ck.length && ck[mk].from == kk)) {
                    if (om[kk] == Hk) break kk;
                    break
                  }
                  kk = ck[mk++].to
                }
              if (dk++, jk) jk.push(ek);
              else {
                ek.from > Jk && xk.push(new qm(Jk, ek.from, Mk)), Pm(kk, ek.direction == jm != !(Mk % 2) ? Qk + 1 : Qk, hk, ek.inner, ek.from, ek.to, xk), Jk = ek.to
              }
              nk = ek.to
            } else {
              if (nk == Gk || (mk ? om[nk] != Hk : om[nk] == Hk)) break;
              nk++
            } jk ? Rm(kk, Jk, nk, Qk + 1, hk, jk, xk) : Jk < nk && xk.push(new qm(Jk, nk, Mk)), Jk = nk
        } else
          for (let Jk = Gk, dk = ck.length; Jk > mk;) {
            let Gk = !0,
              Zk = !1;
            if (!dk || Jk > ck[dk - 1].to) {
              let kk = om[Jk - 1];
              kk != Hk && (Gk = !1, Zk = 16 == kk)
            }
            let jk = Gk || 1 != Hk ? null : [],
              Mk = Gk ? Qk : Qk + 1,
              nk = Jk;
            kk: for (;;)
              if (dk && nk == ck[dk - 1].to) {
                if (Zk) break kk;
                let ek = ck[--dk];
                if (!Gk)
                  for (let kk = ek.from, Gk = dk;;) {
                    if (kk == mk) break kk;
                    if (!Gk || ck[Gk - 1].to != kk) {
                      if (om[kk - 1] == Hk) break kk;
                      break
                    }
                    kk = ck[--Gk].from
                  }
                if (jk) jk.push(ek);
                else {
                  ek.to < Jk && xk.push(new qm(ek.to, Jk, Mk)), Pm(kk, ek.direction == jm != !(Mk % 2) ? Qk + 1 : Qk, hk, ek.inner, ek.from, ek.to, xk), Jk = ek.from
                }
                nk = ek.from
              } else {
                if (nk == mk || (Gk ? om[nk - 1] != Hk : om[nk - 1] == Hk)) break;
                nk--
              } jk ? Rm(kk, nk, Jk, Qk + 1, hk, jk, xk) : nk < Jk && xk.push(new qm(nk, Jk, Mk)), Jk = nk
          }
    }

    function Pm(kk, mk, Gk, Qk, hk, ck, xk) {
      let Hk = mk % 2 ? 2 : 1;
      ! function(kk, mk, Gk, Qk, hk) {
        for (let ck = 0; ck <= Qk.length; ck++) {
          let xk = ck ? Qk[ck - 1].to : mk,
            Hk = ck < Qk.length ? Qk[ck].from : Gk,
            Jk = ck ? 256 : hk;
          for (let mk = xk, Gk = Jk, Qk = Jk; mk < Hk; mk++) {
            let hk = lm(kk.charCodeAt(mk));
            512 == hk ? hk = Gk : 8 == hk && 4 == Qk && (hk = 16), om[mk] = 4 == hk ? 2 : hk, 7 & hk && (Qk = hk), Gk = hk
          }
          for (let kk = xk, mk = Jk, Qk = Jk; kk < Hk; kk++) {
            let hk = om[kk];
            if (128 == hk) kk < Hk - 1 && mk == om[kk + 1] && 24 & mk ? hk = om[kk] = mk : om[kk] = 256;
            else if (64 == hk) {
              let hk = kk + 1;
              for (; hk < Hk && 64 == om[hk];) hk++;
              let ck = kk && 8 == mk || hk < Gk && 8 == om[hk] ? 1 == Qk ? 1 : 8 : 256;
              for (let mk = kk; mk < hk; mk++) om[mk] = ck;
              kk = hk - 1
            } else 8 == hk && 1 == Qk && (om[kk] = 1);
            mk = hk, 7 & hk && (Qk = hk)
          }
        }
      }(kk, hk, ck, Qk, Hk),
      function(kk, mk, Gk, Qk, hk) {
        let ck = 1 == hk ? 2 : 1;
        for (let xk = 0, Hk = 0, Jk = 0; xk <= Qk.length; xk++) {
          let dk = xk ? Qk[xk - 1].to : mk,
            Zk = xk < Qk.length ? Qk[xk].from : Gk;
          for (let mk, Gk, Qk, xk = dk; xk < Zk; xk++)
            if (Gk = Um[mk = kk.charCodeAt(xk)])
              if (Gk < 0) {
                for (let kk = Hk - 3; kk >= 0; kk -= 3)
                  if (gm[kk + 1] == -Gk) {
                    let mk = gm[kk + 2],
                      Gk = 2 & mk ? hk : 4 & mk ? 1 & mk ? ck : hk : 0;
                    Gk && (om[xk] = om[gm[kk]] = Gk), Hk = kk;
                    break
                  }
              } else {
                if (189 == gm.length) break;
                gm[Hk++] = xk, gm[Hk++] = mk, gm[Hk++] = Jk
              }
          else if (2 == (Qk = om[xk]) || 1 == Qk) {
            let kk = Qk == hk;
            Jk = kk ? 0 : 1;
            for (let mk = Hk - 3; mk >= 0; mk -= 3) {
              let Gk = gm[mk + 2];
              if (2 & Gk) break;
              if (kk) gm[mk + 2] |= 2;
              else {
                if (4 & Gk) break;
                gm[mk + 2] |= 4
              }
            }
          }
        }
      }(kk, hk, ck, Qk, Hk),
      function(kk, mk, Gk, Qk) {
        for (let hk = 0, ck = Qk; hk <= Gk.length; hk++) {
          let xk = hk ? Gk[hk - 1].to : kk,
            Hk = hk < Gk.length ? Gk[hk].from : mk;
          for (let Jk = xk; Jk < Hk;) {
            let xk = om[Jk];
            if (256 == xk) {
              let xk = Jk + 1;
              for (;;)
                if (xk == Hk) {
                  if (hk == Gk.length) break;
                  xk = Gk[hk++].to, Hk = hk < Gk.length ? Gk[hk].from : mk
                } else {
                  if (256 != om[xk]) break;
                  xk++
                } let dk = 1 == ck,
                Zk = dk == (1 == (xk < mk ? om[xk] : Qk)) ? dk ? 1 : 2 : Qk;
              for (let mk = xk, Qk = hk, ck = Qk ? Gk[Qk - 1].to : kk; mk > Jk;) mk == ck && (mk = Gk[--Qk].from, ck = Qk ? Gk[Qk - 1].to : kk), om[--mk] = Zk;
              Jk = xk
            } else ck = xk, Jk++
          }
        }
      }(hk, ck, Qk, Hk), Rm(kk, hk, ck, mk, Gk, Qk, xk)
    }

    function Lm(kk, mk, Gk) {
      if (!kk) return [new qm(0, 0, mk == Mm ? 1 : 0)];
      if (mk == jm && !Gk.length && !pm.test(kk)) return im(kk.length);
      if (Gk.length)
        for (; kk.length > om.length;) om[om.length] = 256;
      let Qk = [],
        hk = mk == jm ? 0 : 1;
      return Pm(kk, hk, hk, Gk, 0, kk.length, Qk), Qk
    }

    function im(kk) {
      return [new qm(0, kk, 0)]
    }
    let Im = "";

    function Tm(kk, mk, Gk, hk, ck) {
      var xk;
      let Hk = hk.head - kk.from,
        Jk = qm.find(mk, Hk, null !== (xk = hk.bidiLevel) && void 0 !== xk ? xk : -1, hk.assoc),
        dk = mk[Jk],
        Zk = dk.side(ck, Gk);
      if (Hk == Zk) {
        let kk = Jk += ck ? 1 : -1;
        if (kk < 0 || kk >= mk.length) return null;
        dk = mk[Jk = kk], Hk = dk.side(!ck, Gk), Zk = dk.side(ck, Gk)
      }
      let jk = (0, Qk.X)(kk.text, Hk, dk.forward(ck, Gk));
      (jk < dk.from || jk > dk.to) && (jk = Zk), Im = kk.text.slice(Math.min(Hk, jk), Math.max(Hk, jk));
      let Mk = Jk == (ck ? mk.length - 1 : 0) ? null : mk[Jk + (ck ? 1 : -1)];
      return Mk && jk == Zk && Mk.level + (ck ? 0 : 1) < dk.level ? Qk.k.cursor(Mk.side(!ck, Gk) + kk.from, Mk.forward(ck, Gk) ? 1 : -1, Mk.level) : Qk.k.cursor(jk + kk.from, dk.forward(ck, Gk) ? -1 : 1, dk.level)
    }

    function Sm(kk, mk, Gk) {
      for (let Qk = mk; Qk < Gk; Qk++) {
        let mk = lm(kk.charCodeAt(Qk));
        if (1 == mk) return jm;
        if (2 == mk || 4 == mk) return Mm
      }
      return jm
    }
    const um = Qk.o.define(),
      Dm = Qk.o.define(),
      am = Qk.o.define(),
      wm = Qk.o.define(),
      Em = Qk.o.define(),
      Ym = Qk.o.define(),
      Om = Qk.o.define(),
      Km = Qk.o.define(),
      bm = Qk.o.define(),
      tm = Qk.o.define({
        combine: kk => kk.some((kk => kk))
      }),
      Bm = Qk.o.define({
        combine: kk => kk.some((kk => kk))
      }),
      Nm = Qk.o.define();
    class Wm {
      constructor(kk, mk, Gk, Qk, hk) {
        let ck = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = kk, this.y = mk, this.x = Gk, this.yMargin = Qk, this.xMargin = hk, this.isSnapshot = ck
      }
      map(kk) {
        return kk.empty ? this : new Wm(this.range.map(kk), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(kk) {
        return this.range.to <= kk.doc.length ? this : new Wm(Qk.k.cursor(kk.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Vm = Qk.C.define({
        map: (kk, mk) => kk.map(mk)
      }),
      zm = Qk.C.define();

    function Am(kk, mk, Gk) {
      let Qk = kk.facet(wm);
      Qk.length ? Qk[0](mk) : window.onerror && window.onerror(String(mk), Gk, void 0, void 0, mk) || (Gk ? console.error(Gk + ":", mk) : console.error(mk))
    }
    const ym = Qk.o.define({
      combine: kk => !kk.length || kk[0]
    });
    let Fm = 0;
    const fm = Qk.o.define({
      combine: kk => kk.filter(((mk, Gk) => {
        for (let Qk = 0; Qk < Gk; Qk++)
          if (kk[Qk].plugin == mk.plugin) return !1;
        return !0
      }))
    });
    class rm {
      constructor(kk, mk, Gk, Qk, hk) {
        this.id = kk, this.create = mk, this.domEventHandlers = Gk, this.domEventObservers = Qk, this.baseExtensions = hk(this), this.extension = this.baseExtensions.concat(fm.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(kk) {
        return this.baseExtensions.concat(fm.of({
          plugin: this,
          arg: kk
        }))
      }
      static define(kk, mk) {
        const {
          eventHandlers: Gk,
          eventObservers: Qk,
          provide: hk,
          uG: ck
        } = mk || {};
        return new rm(Fm++, kk, Gk, Qk, (kk => {
          let mk = [];
          return ck && mk.push(GG.of((mk => {
            let Gk = mk.plugin(kk);
            return Gk ? ck(Gk) : Dk.none
          }))), hk && mk.push(hk(kk)), mk
        }))
      }
      static fromClass(kk, mk) {
        return rm.define(((mk, Gk) => new kk(mk, Gk)), mk)
      }
    }
    class sm {
      constructor(kk) {
        this.spec = kk, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(kk) {
        if (this.value) {
          if (this.mustUpdate) {
            let kk = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(kk)
            } catch (mk) {
              if (Am(kk.state, mk, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Gk) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(kk, this.spec.arg)
        } catch (mk) {
          Am(kk.state, mk, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(kk) {
        var mk;
        if (null === (mk = this.value) || void 0 === mk ? void 0 : mk.destroy) try {
          this.value.destroy()
        } catch (Gk) {
          Am(kk.state, Gk, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const kG = Qk.o.define(),
      mG = Qk.o.define(),
      GG = Qk.o.define(),
      QG = Qk.o.define(),
      hG = Qk.o.define(),
      cG = Qk.o.define(),
      xG = Qk.o.define();

    function HG(kk, mk) {
      let Gk = kk.state.facet(xG);
      if (!Gk.length) return Gk;
      let hk = Gk.map((mk => mk instanceof Function ? mk(kk) : mk)),
        ck = [];
      return Qk.w.spans(hk, mk.from, mk.to, {
        point() {},
        span(kk, Gk, Qk, hk) {
          let xk = kk - mk.from,
            Hk = Gk - mk.from,
            Jk = ck;
          for (let ck = Qk.length - 1; ck >= 0; ck--, hk--) {
            let kk, Gk = Qk[ck].spec.bidiIsolate;
            if (null == Gk && (Gk = Sm(mk.text, xk, Hk)), hk > 0 && Jk.length && (kk = Jk[Jk.length - 1]).to == xk && kk.direction == Gk) kk.to = Hk, Jk = kk.inner;
            else {
              let kk = {
                from: xk,
                to: Hk,
                direction: Gk,
                inner: []
              };
              Jk.push(kk), Jk = kk.inner
            }
          }
        }
      }), ck
    }
    const JG = Qk.o.define();

    function dG(kk) {
      let mk = 0,
        Gk = 0,
        Qk = 0,
        hk = 0;
      for (let ck of kk.state.facet(JG)) {
        let xk = ck(kk);
        xk && (null != xk.left && (mk = Math.max(mk, xk.left)), null != xk.right && (Gk = Math.max(Gk, xk.right)), null != xk.top && (Qk = Math.max(Qk, xk.top)), null != xk.bottom && (hk = Math.max(hk, xk.bottom)))
      }
      return {
        left: mk,
        right: Gk,
        top: Qk,
        bottom: hk
      }
    }
    const ZG = Qk.o.define();
    class jG {
      constructor(kk, mk, Gk, Qk) {
        this.fromA = kk, this.toA = mk, this.fromB = Gk, this.toB = Qk
      }
      join(kk) {
        return new jG(Math.min(this.fromA, kk.fromA), Math.max(this.toA, kk.toA), Math.min(this.fromB, kk.fromB), Math.max(this.toB, kk.toB))
      }
      addToSet(kk) {
        let mk = kk.length,
          Gk = this;
        for (; mk > 0; mk--) {
          let Qk = kk[mk - 1];
          if (!(Qk.fromA > Gk.toA)) {
            if (Qk.toA < Gk.fromA) break;
            Gk = Gk.join(Qk), kk.splice(mk - 1, 1)
          }
        }
        return kk.splice(mk, 0, Gk), kk
      }
      static extendWithRanges(kk, mk) {
        if (0 == mk.length) return kk;
        let Gk = [];
        for (let Qk = 0, hk = 0, ck = 0;;) {
          let xk = Qk < kk.length ? kk[Qk].fromB : 1e9,
            Hk = hk < mk.length ? mk[hk] : 1e9,
            Jk = Math.min(xk, Hk);
          if (1e9 == Jk) break;
          let dk = Jk + ck,
            Zk = Jk,
            jk = dk;
          for (;;)
            if (hk < mk.length && mk[hk] <= Zk) {
              let Gk = mk[hk + 1];
              hk += 2, Zk = Math.max(Zk, Gk);
              for (let mk = Qk; mk < kk.length && kk[mk].fromB <= Zk; mk++) ck = kk[mk].toA - kk[mk].toB;
              jk = Math.max(jk, Gk + ck)
            } else {
              if (!(Qk < kk.length && kk[Qk].fromB <= Zk)) break;
              {
                let mk = kk[Qk++];
                Zk = Math.max(Zk, mk.toB), jk = Math.max(jk, mk.toA), ck = mk.toA - mk.toB
              }
            } Gk.push(new jG(dk, jk, Jk, Zk))
        }
        return Gk
      }
    }
    class MG {
      constructor(kk, mk, Gk) {
        this.view = kk, this.state = mk, this.transactions = Gk, this.flags = 0, this.startState = kk.state, this.changes = Qk.ChangeSet.empty(this.startState.doc.length);
        for (let Qk of Gk) this.changes = this.changes.compose(Qk.changes);
        let hk = [];
        this.changes.iterChangedRanges(((kk, mk, Gk, Qk) => hk.push(new jG(kk, mk, Gk, Qk)))), this.changedRanges = hk
      }
      static create(kk, mk, Gk) {
        return new MG(kk, mk, Gk)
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
        return this.transactions.some((kk => kk.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const nG = [];
    class eG {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = kk, this.length = mk, this.flags = Gk, this.parent = null, kk.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return nG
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
      sync(kk) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let kk = this.domAttrs;
          kk && function(kk, mk) {
            for (let Gk = kk.attributes.length - 1; Gk >= 0; Gk--) {
              let Qk = kk.attributes[Gk].name;
              null == mk[Qk] && kk.removeAttribute(Qk)
            }
            for (let Gk in mk) {
              let Qk = mk[Gk];
              "style" == Gk ? kk.style.cssText = Qk : kk.getAttribute(Gk) != Qk && kk.setAttribute(Gk, Qk)
            }
          }(this.dom, kk)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(kk) {
        this.dom = kk, kk.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Gk of this.children) {
          if (Gk == kk) return mk;
          mk += Gk.length + Gk.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(kk) {
        return this.posBefore(kk) + kk.length
      }
      covers(kk) {
        return !0
      }
      coordsIn(kk, mk) {
        return null
      }
      domPosFor(kk, mk) {
        let Gk = Vk(this.dom),
          Qk = this.length ? kk > 0 : mk > 0;
        return new dm(this.parent.dom, Gk + (Qk ? 1 : 0), 0 == kk || kk == this.length)
      }
      markDirty(kk) {
        this.flags &= -3, kk && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let kk = this; kk; kk = kk.parent)
          if (kk instanceof gG) return kk;
        return null
      }
      static get(kk) {
        return kk.cmTile
      }
    }
    class XG extends eG {
      constructor(kk) {
        super(kk, 0), this._children = []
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
      append(kk) {
        this.children.push(kk), kk.parent = this
      }
      sync(kk) {
        if (2 & this.flags) return;
        super.sync(kk);
        let mk, Gk = this.dom,
          Qk = null,
          hk = (null === kk || void 0 === kk ? void 0 : kk.node) == Gk ? kk : null,
          ck = 0;
        for (let xk of this.children) {
          if (xk.sync(kk), ck += xk.length + xk.breakAfter, mk = Qk ? Qk.nextSibling : Gk.firstChild, hk && mk != xk.dom && (hk.written = !0), xk.dom.parentNode == Gk)
            for (; mk && mk != xk.dom;) mk = UG(mk);
          else Gk.insertBefore(xk.dom, mk);
          Qk = xk.dom
        }
        for (mk = Qk ? Qk.nextSibling : Gk.firstChild, hk && mk && (hk.written = !0); mk;) mk = UG(mk);
        this.length = ck
      }
    }

    function UG(kk) {
      let mk = kk.nextSibling;
      return kk.parentNode.removeChild(kk), mk
    }
    class gG extends XG {
      constructor(kk, mk) {
        super(mk), this.view = kk
      }
      owns(kk) {
        for (; kk; kk = kk.parent)
          if (kk == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(kk) {
        for (;;) {
          if (!kk) return null;
          let mk = eG.get(kk);
          if (mk && this.owns(mk)) return mk;
          kk = kk.parentNode
        }
      }
      blockTiles(kk) {
        for (let mk = [], Gk = this, Qk = 0, hk = 0;;)
          if (Qk == Gk.children.length) {
            if (!mk.length) return;
            Gk = Gk.parent, Gk.breakAfter && hk++, Qk = mk.pop()
          } else {
            let ck = Gk.children[Qk++];
            if (ck instanceof lG) mk.push(Qk), Gk = ck, Qk = 0;
            else {
              let mk = hk + ck.length,
                Gk = kk(ck, hk);
              if (void 0 !== Gk) return Gk;
              hk = mk + ck.breakAfter
            }
          }
      }
      resolveBlock(kk, mk) {
        let Gk, Qk, hk = -1,
          ck = -1;
        if (this.blockTiles(((xk, Hk) => {
            let Jk = Hk + xk.length;
            if (kk >= Hk && kk <= Jk) {
              if (xk.isWidget() && mk >= -1 && mk <= 1) {
                if (32 & xk.flags) return !0;
                16 & xk.flags && (Gk = void 0)
              }(Hk < kk || kk == Jk && (mk < -1 ? xk.length : xk.covers(1))) && (!Gk || !xk.isWidget() && Gk.isWidget()) && (Gk = xk, hk = kk - Hk), (Jk > kk || kk == Hk && (mk > 1 ? xk.length : xk.covers(-1))) && (!Qk || !xk.isWidget() && Qk.isWidget()) && (Qk = xk, ck = kk - Hk)
            }
          })), !Gk && !Qk) throw new Error("No tile at position " + kk);
        return Gk && mk < 0 || !Qk ? {
          tile: Gk,
          offset: hk
        } : {
          tile: Qk,
          offset: ck
        }
      }
    }
    class lG extends XG {
      constructor(kk, mk) {
        super(kk), this.wrapper = mk
      }
      isBlock() {
        return !0
      }
      covers(kk) {
        return !!this.children.length && (kk < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (kk, mk) {
        let Gk = new lG(mk || document.createElement(kk.tagName), kk);
        return mk || (Gk.flags |= 4), Gk
      }
    }
    class pG extends XG {
      constructor(kk, mk) {
        super(kk), this.attrs = mk
      }
      isLine() {
        return !0
      }
      static start(kk, mk, Gk) {
        let Qk = new pG(mk || document.createElement("div"), kk);
        return mk && Gk || (Qk.flags |= 4), Qk
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(kk, mk, Gk) {
        let Qk = null,
          hk = -1,
          ck = null,
          xk = -1;
        ! function kk(Hk, Jk) {
          for (let dk = 0, Zk = 0; dk < Hk.children.length && Zk <= Jk; dk++) {
            let jk = Hk.children[dk],
              Mk = Zk + jk.length;
            Mk >= Jk && (jk.isComposite() ? kk(jk, Jk - Zk) : (!ck || ck.isHidden && (mk > 0 || Gk && qG(ck, jk))) && (Mk > Jk || 32 & jk.flags) ? (ck = jk, xk = Jk - Zk) : (Zk < Jk || 16 & jk.flags && !jk.isHidden) && (Qk = jk, hk = Jk - Zk)), Zk = Mk
          }
        }(this, kk);
        let Hk = (mk < 0 ? Qk : ck) || Qk || ck;
        return Hk ? {
          tile: Hk,
          offset: Hk == Qk ? hk : xk
        } : null
      }
      coordsIn(kk, mk) {
        let Gk = this.resolveInline(kk, mk, !0);
        return Gk ? Gk.tile.coordsIn(Math.max(0, Gk.offset), mk) : function(kk) {
          let mk = kk.dom.lastChild;
          if (!mk) return kk.dom.getBoundingClientRect();
          let Gk = Nk(mk);
          return Gk[Gk.length - 1] || null
        }(this)
      }
      domIn(kk, mk) {
        let Gk = this.resolveInline(kk, mk);
        if (Gk) {
          let {
            tile: kk,
            offset: Qk
          } = Gk;
          if (this.dom.contains(kk.dom)) return kk.isText() ? new dm(kk.dom, Math.min(kk.dom.nodeValue.length, Qk)) : kk.domPosFor(Qk, 16 & kk.flags ? 1 : 32 & kk.flags ? -1 : mk);
          let hk = Gk.tile.parent,
            ck = !1;
          for (let mk of hk.children) {
            if (ck) return new dm(mk.dom, 0);
            mk == Gk.tile && (ck = !0)
          }
        }
        return new dm(this.dom, 0)
      }
    }

    function qG(kk, mk) {
      let Gk = kk.coordsIn(0, 1),
        Qk = mk.coordsIn(0, 1);
      return Gk && Qk && Qk.top < Gk.bottom
    }
    class CG extends XG {
      constructor(kk, mk) {
        super(kk), this.mark = mk
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (kk, mk) {
        let Gk = new CG(mk || document.createElement(kk.tagName), kk);
        return mk || (Gk.flags |= 4), Gk
      }
    }
    class oG extends eG {
      constructor(kk, mk) {
        super(kk, mk.length), this.text = mk
      }
      sync(kk) {
        2 & this.flags || (super.sync(kk), this.dom.nodeValue != this.text && (kk && kk.node == this.dom && (kk.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(kk, mk) {
        let Gk = this.dom.nodeValue.length;
        kk > Gk && (kk = Gk);
        let Qk = kk,
          hk = kk,
          ck = 0;
        0 == kk && mk < 0 || kk == Gk && mk >= 0 ? Pk.chrome || Pk.gecko || (kk ? (Qk--, ck = 1) : hk < Gk && (hk++, ck = -1)) : mk < 0 ? Qk-- : hk < Gk && hk++;
        let xk = hm(this.dom, Qk, hk).getClientRects();
        if (!xk.length) return null;
        let Hk = xk[(ck ? ck < 0 : mk >= 0) ? 0 : xk.length - 1];
        return Pk.safari && !ck && 0 == Hk.width && (Hk = Array.prototype.find.call(xk, (kk => kk.width)) || Hk), ck ? Fk(Hk, ck < 0) : Hk || null
      }
      static of (kk, mk) {
        let Gk = new oG(mk || document.createTextNode(kk), kk);
        return mk || (Gk.flags |= 2), Gk
      }
    }
    class RG extends eG {
      constructor(kk, mk, Gk, Qk) {
        super(kk, mk, Qk), this.widget = Gk
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(kk) {
        return !(48 & this.flags) && (this.flags & (kk < 0 ? 64 : 128)) > 0
      }
      coordsIn(kk, mk) {
        return this.coordsInWidget(kk, mk, !1)
      }
      coordsInWidget(kk, mk, Gk) {
        let Qk = this.widget.coordsAt(this.dom, kk, mk);
        if (Qk) return Qk;
        if (Gk) return Fk(this.dom.getBoundingClientRect(), this.length ? 0 == kk : mk <= 0);
        {
          let mk = this.dom.getClientRects(),
            Gk = null;
          if (!mk.length) return null;
          let Qk = !!(16 & this.flags) || !(32 & this.flags) && kk > 0;
          for (let hk = Qk ? mk.length - 1 : 0; Gk = mk[hk], !(kk > 0 ? 0 == hk : hk == mk.length - 1 || Gk.top < Gk.bottom); hk += Qk ? -1 : 1);
          return Fk(Gk, !Qk)
        }
      }
      get overrideDOMText() {
        if (!this.length) return Qk.K.empty;
        let {
          root: kk
        } = this;
        if (!kk) return Qk.K.empty;
        let mk = this.posAtStart;
        return kk.view.state.doc.slice(mk, mk + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (kk, mk, Gk, Qk, hk) {
        return hk || (hk = kk.toDOM(mk), kk.editable || (hk.contentEditable = "false")), new RG(hk, Gk, kk, Qk)
      }
    }
    class PG extends eG {
      constructor(kk) {
        let mk = document.createElement("img");
        mk.className = "cm-widgetBuffer", mk.setAttribute("aria-hidden", "true"), super(mk, 0, kk)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return Qk.K.empty
      }
      coordsIn(kk) {
        return this.dom.getBoundingClientRect()
      }
    }
    class LG {
      constructor(kk) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = kk
      }
      advance(kk, mk, Gk) {
        let {
          tile: Qk,
          index: hk,
          beforeBreak: ck,
          parents: xk
        } = this;
        for (; kk || mk > 0;)
          if (Qk.isComposite())
            if (ck) {
              if (!kk) break;
              Gk && Gk.break(), kk--, ck = !1
            } else if (hk == Qk.children.length) {
          if (!kk && !xk.length) break;
          Gk && Gk.leave(Qk), ck = !!Qk.breakAfter, ({
            tile: Qk,
            index: hk
          } = xk.pop()), hk++
        } else {
          let Hk = Qk.children[hk],
            Jk = Hk.breakAfter;
          !(mk > 0 ? Hk.length <= kk : Hk.length < kk) || Gk && !1 === Gk.skip(Hk, 0, Hk.length) && Hk.isComposite ? (xk.push({
            tile: Qk,
            index: hk
          }), Qk = Hk, hk = 0, Gk && Hk.isComposite() && Gk.enter(Hk)) : (ck = !!Jk, hk++, kk -= Hk.length)
        } else if (hk == Qk.length) ck = !!Qk.breakAfter, ({
          tile: Qk,
          index: hk
        } = xk.pop()), hk++;
        else {
          if (!kk) break;
          {
            let mk = Math.min(kk, Qk.length - hk);
            Gk && Gk.skip(Qk, hk, hk + mk), kk -= mk, hk += mk
          }
        }
        return this.tile = Qk, this.index = hk, this.beforeBreak = ck, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class iG {
      constructor(kk, mk, Gk, Qk) {
        this.from = kk, this.to = mk, this.wrapper = Gk, this.rank = Qk
      }
    }
    class IG {
      constructor(kk, mk, Gk) {
        this.cache = kk, this.root = mk, this.blockWrappers = Gk, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(kk, mk, Gk, Qk) {
        var hk;
        this.flushBuffer();
        let ck = this.ensureMarks(mk, Gk),
          xk = ck.lastChild;
        if (xk && xk.isText() && !(8 & xk.flags) && xk.length + kk.length < 512) {
          this.cache.reused.set(xk, 2), (ck.children[ck.children.length - 1] = new oG(xk.dom, xk.text + kk)).parent = ck
        } else ck.append(Qk || oG.of(kk, null === (hk = this.cache.find(oG)) || void 0 === hk ? void 0 : hk.dom));
        this.pos += kk.length, this.afterWidget = null
      }
      addComposition(kk, mk) {
        let Gk = this.curLine;
        Gk.dom != mk.line.dom && (Gk.setDOM(this.cache.reused.has(mk.line) ? wG(mk.line.dom) : mk.line.dom), this.cache.reused.set(mk.line, 2));
        let Qk = Gk;
        for (let xk = mk.marks.length - 1; xk >= 0; xk--) {
          let kk = mk.marks[xk],
            Gk = Qk.lastChild;
          if (Gk instanceof CG && Gk.mark.eq(kk.mark)) Gk.dom != kk.dom && Gk.setDOM(wG(kk.dom)), Qk = Gk;
          else {
            if (this.cache.reused.get(kk)) {
              let mk = eG.get(kk.dom);
              mk && mk.setDOM(wG(kk.dom))
            }
            let mk = CG.of(kk.mark, kk.dom);
            Qk.append(mk), Qk = mk
          }
          this.cache.reused.set(kk, 2)
        }
        let hk = eG.get(kk.text);
        hk && this.cache.reused.set(hk, 2);
        let ck = new oG(kk.text, kk.text.nodeValue);
        ck.flags |= 8, Qk.append(ck)
      }
      addInlineWidget(kk, mk, Gk) {
        let Qk = this.afterWidget && 48 & kk.flags && (48 & this.afterWidget.flags) == (48 & kk.flags);
        Qk || this.flushBuffer();
        let hk = this.ensureMarks(mk, Gk);
        Qk || 16 & kk.flags || hk.append(this.getBuffer(1)), hk.append(kk), this.pos += kk.length, this.afterWidget = kk
      }
      addMark(kk, mk, Gk) {
        this.flushBuffer(), this.ensureMarks(mk, Gk).append(kk), this.pos += kk.length, this.afterWidget = null
      }
      addBlockWidget(kk) {
        this.getBlockPos().append(kk), this.pos += kk.length, this.lastBlock = kk, this.endLine()
      }
      continueWidget(kk) {
        (this.afterWidget || this.lastBlock).length += kk, this.pos += kk
      }
      addLineStart(kk, mk) {
        var Gk;
        kk || (kk = aG);
        let Qk = pG.start(kk, mk || (null === (Gk = this.cache.find(pG)) || void 0 === Gk ? void 0 : Gk.dom), !!mk);
        this.getBlockPos().append(this.lastBlock = this.curLine = Qk)
      }
      addLine(kk) {
        this.getBlockPos().append(kk), this.pos += kk.length, this.lastBlock = kk, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(kk) {
        this.blockPosCovered() || this.addLineStart(kk)
      }
      ensureLine(kk) {
        this.curLine || this.addLineStart(kk)
      }
      ensureMarks(kk, mk) {
        var Gk;
        let Qk = this.curLine;
        for (let hk = kk.length - 1; hk >= 0; hk--) {
          let ck, xk = kk[hk];
          if (mk > 0 && (ck = Qk.lastChild) && ck instanceof CG && ck.mark.eq(xk)) Qk = ck, mk--;
          else {
            let kk = CG.of(xk, null === (Gk = this.cache.find(CG, (kk => kk.mark.eq(xk)))) || void 0 === Gk ? void 0 : Gk.dom);
            Qk.append(kk), Qk = kk, mk = 0
          }
        }
        return Qk
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let kk = this.curLine.lastChild;
          kk && DG(this.curLine, !1) && ("BR" == kk.dom.nodeName || !kk.isWidget() || Pk.ios && DG(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(YG, 0, 32) || new RG(YG.toDOM(), 0, YG, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let kk = this.wrappers.length - 1; kk >= 0; kk--) this.wrappers[kk].to < this.pos && this.wrappers.splice(kk, 1);
        for (let kk = this.blockWrappers; kk.value && kk.from <= this.pos; kk.next())
          if (kk.to >= this.pos) {
            let mk = new iG(kk.from, kk.to, kk.value, kk.rank),
              Gk = this.wrappers.length;
            for (; Gk > 0 && (this.wrappers[Gk - 1].rank - mk.rank || this.wrappers[Gk - 1].to - mk.to) < 0;) Gk--;
            this.wrappers.splice(Gk, 0, mk)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var kk;
        this.updateBlockWrappers();
        let mk = this.root;
        for (let Gk of this.wrappers) {
          let Qk = mk.lastChild;
          if (Gk.from < this.pos && Qk instanceof lG && Qk.wrapper.eq(Gk.wrapper)) mk = Qk;
          else {
            let Qk = lG.of(Gk.wrapper, null === (kk = this.cache.find(lG, (kk => kk.wrapper.eq(Gk.wrapper)))) || void 0 === kk ? void 0 : kk.dom);
            mk.append(Qk), mk = Qk
          }
        }
        return mk
      }
      blockPosCovered() {
        let kk = this.lastBlock;
        return null != kk && !kk.breakAfter && (!kk.isWidget() || (160 & kk.flags) > 0)
      }
      getBuffer(kk) {
        let mk = 2 | (kk < 0 ? 16 : 32),
          Gk = this.cache.find(PG, void 0, 1);
        return Gk && (Gk.flags = mk), Gk || new PG(mk)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class TG {
      constructor(kk) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = kk.iter()
      }
      skip(kk) {
        this.textOff + kk <= this.text.length ? this.textOff += kk : (this.skipCount += kk - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(kk) {
        if (this.textOff == this.text.length) {
          let {
            value: mk,
            lineBreak: Gk,
            done: Qk
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, Qk) throw new Error("Ran out of text content when drawing inline views");
          this.text = mk;
          let hk = this.textOff = Math.min(kk, mk.length);
          return Gk ? null : mk.slice(0, hk)
        }
        let mk = Math.min(this.text.length, this.textOff + kk),
          Gk = this.text.slice(this.textOff, mk);
        return this.textOff = mk, Gk
      }
    }
    const vG = [RG, pG, oG, CG, PG, lG, gG];
    for (let Dx = 0; Dx < vG.length; Dx++) vG[Dx].bucket = Dx;
    class SG {
      constructor(kk) {
        this.view = kk, this.buckets = vG.map((() => [])), this.index = vG.map((() => 0)), this.reused = new Map
      }
      add(kk) {
        let mk = kk.constructor.bucket,
          Gk = this.buckets[mk];
        Gk.length < 6 ? Gk.push(kk) : Gk[this.index[mk] = (this.index[mk] + 1) % 6] = kk
      }
      find(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          Qk = kk.bucket,
          hk = this.buckets[Qk],
          ck = this.index[Qk];
        for (let xk = hk.length - 1; xk >= 0; xk--) {
          let kk = (xk + ck) % hk.length,
            Hk = hk[kk];
          if ((!mk || mk(Hk)) && !this.reused.has(Hk)) return hk.splice(kk, 1), kk < ck && this.index[Qk]--, this.reused.set(Hk, Gk), Hk
        }
        return null
      }
      findWidget(kk, mk, Gk) {
        let Qk = this.buckets[0];
        if (Qk.length)
          for (let hk = 0, ck = 0;; hk++) {
            if (hk == Qk.length) {
              if (ck) return null;
              ck = 1, hk = 0
            }
            let xk = Qk[hk];
            if (!this.reused.has(xk) && (0 == ck ? xk.widget.compare(kk) : xk.widget.constructor == kk.constructor && kk.updateDOM(xk.dom, this.view, xk.widget))) return Qk.splice(hk, 1), hk < this.index[0] && this.index[0]--, xk.widget == kk && xk.length == mk && (497 & xk.flags) == Gk ? (this.reused.set(xk, 1), xk) : (this.reused.set(xk, 2), new RG(xk.dom, mk, kk, -498 & xk.flags | Gk))
          }
      }
      reuse(kk) {
        return this.reused.set(kk, 1), kk
      }
      maybeReuse(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(kk)) return this.reused.set(kk, mk), kk.dom
      }
      clear() {
        for (let kk = 0; kk < this.buckets.length; kk++) this.buckets[kk].length = this.index[kk] = 0
      }
    }
    class uG {
      constructor(kk, mk, Gk, hk, ck) {
        this.view = kk, this.uG = hk, this.disallowBlockEffectsFor = ck, this.openWidget = !1, this.openMarks = 0, this.cache = new SG(kk), this.text = new TG(kk.state.doc), this.builder = new IG(this.cache, new gG(kk, kk.contentDOM), Qk.w.iter(Gk)), this.cache.reused.set(mk, 2), this.old = new LG(mk), this.reuseWalker = {
          skip: (kk, mk, Gk) => {
            if (this.cache.add(kk), kk.isComposite()) return !1
          },
          enter: kk => this.cache.add(kk),
          leave: () => {},
          break: () => {}
        }
      }
      run(kk, mk) {
        let Gk = mk && this.getCompositionContext(mk.text);
        for (let Qk = 0, hk = 0, ck = 0;;) {
          let xk = ck < kk.length ? kk[ck++] : null,
            Hk = xk ? xk.fromA : this.old.root.length;
          if (Hk > Qk) {
            let kk = Hk - Qk;
            this.preserve(kk, !ck, !xk), Qk = Hk, hk += kk
          }
          if (!xk) break;
          mk && xk.fromA <= mk.range.fromA && xk.toA >= mk.range.toA ? (this.forward(xk.fromA, mk.range.fromA, mk.range.fromA < mk.range.toA ? 1 : -1), this.emit(hk, mk.range.fromB), this.cache.clear(), this.builder.addComposition(mk, Gk), this.text.skip(mk.range.toB - mk.range.fromB), this.forward(mk.range.fromA, xk.toA), this.emit(mk.range.toB, xk.toB)) : (this.forward(xk.fromA, xk.toA), this.emit(hk, xk.toB)), hk = xk.toB, Qk = xk.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(kk, mk, Gk) {
        let Qk = function(kk) {
            let mk = [];
            for (let Gk = kk.parents.length; Gk > 1; Gk--) {
              let Qk = Gk == kk.parents.length ? kk.tile : kk.parents[Gk].tile;
              Qk instanceof CG && mk.push(Qk.mark)
            }
            return mk
          }(this.old),
          hk = this.openMarks;
        this.old.advance(kk, Gk ? 1 : -1, {
          skip: (kk, mk, Gk) => {
            if (kk.isWidget())
              if (this.openWidget) this.builder.continueWidget(Gk - mk);
              else {
                let ck = Gk > 0 || mk < kk.length ? RG.of(kk.widget, this.view, Gk - mk, 496 & kk.flags, this.cache.maybeReuse(kk)) : this.cache.reuse(kk);
                256 & ck.flags ? (ck.flags &= -2, this.builder.addBlockWidget(ck)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(ck, Qk, hk), hk = Qk.length)
              }
            else if (kk.isText()) this.builder.ensureLine(null), mk || Gk != kk.length || this.cache.reused.has(kk) ? (this.cache.add(kk), this.builder.addText(kk.text.slice(mk, Gk), Qk, hk)) : this.builder.addText(kk.text, Qk, hk, this.cache.reuse(kk)), hk = Qk.length;
            else if (kk.isLine()) kk.flags &= -2, this.cache.reused.set(kk, 1), this.builder.addLine(kk);
            else if (kk instanceof PG) this.cache.add(kk);
            else {
              if (!(kk instanceof CG)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(kk, Qk, hk), this.cache.reused.set(kk, 1), hk = Qk.length
            }
            this.openWidget = !1
          },
          enter: kk => {
            kk.isLine() ? this.builder.addLineStart(kk.attrs, this.cache.maybeReuse(kk)) : (this.cache.add(kk), kk instanceof CG && Qk.unshift(kk.mark)), this.openWidget = !1
          },
          leave: kk => {
            kk.isLine() ? Qk.length && (Qk.length = hk = 0) : kk instanceof CG && (Qk.shift(), hk = Math.min(hk, Qk.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(kk)
      }
      emit(kk, mk) {
        let Gk = null,
          hk = this.builder,
          ck = 0,
          xk = Qk.w.spans(this.uG, kk, mk, {
            point: (kk, mk, Qk, xk, Hk, Jk) => {
              if (Qk instanceof Ek) {
                if (this.disallowBlockEffectsFor[Jk]) {
                  if (Qk.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (mk > this.view.state.doc.lineAt(kk).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (ck = xk.length, Hk > xk.length) hk.continueWidget(mk - kk);
                else {
                  let ck = Qk.widget || (Qk.block ? EG.block : EG.inline),
                    Jk = function(kk) {
                      let mk = kk.isReplace ? (kk.startSide < 0 ? 64 : 0) | (kk.endSide > 0 ? 128 : 0) : kk.startSide > 0 ? 32 : 16;
                      kk.block && (mk |= 256);
                      return mk
                    }(Qk),
                    dk = this.cache.findWidget(ck, mk - kk, Jk) || RG.of(ck, this.view, mk - kk, Jk);
                  Qk.block ? (Qk.startSide > 0 && hk.addLineStartIfNotCovered(Gk), hk.addBlockWidget(dk)) : (hk.ensureLine(Gk), hk.addInlineWidget(dk, xk, Hk))
                }
                Gk = null
              } else Gk = function(kk, mk) {
                let Gk = mk.spec.attributes,
                  Qk = mk.spec.class;
                if (!Gk && !Qk) return kk;
                kk || (kk = {
                  class: "cm-line"
                });
                Gk && Lk(Gk, kk);
                Qk && (kk.class += " " + Qk);
                return kk
              }(Gk, Qk);
              mk > kk && this.text.skip(mk - kk)
            },
            span: (kk, mk, Qk, ck) => {
              for (let xk = kk; xk < mk;) {
                let Hk = this.text.next(Math.min(512, mk - xk));
                null == Hk ? (hk.addLineStartIfNotCovered(Gk), hk.addBreak(), xk++) : (hk.ensureLine(Gk), hk.addText(Hk, Qk, xk == kk ? ck : Qk.length), xk += Hk.length), Gk = null
              }
            }
          });
        hk.addLineStartIfNotCovered(Gk), this.openWidget = xk > ck, this.openMarks = xk
      }
      forward(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        mk - kk <= 10 ? this.old.advance(mk - kk, Gk, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(mk - kk - 10, -1), this.old.advance(5, Gk, this.reuseWalker))
      }
      getCompositionContext(kk) {
        let mk = [],
          Gk = null;
        for (let Qk = kk.parentNode;; Qk = Qk.parentNode) {
          let kk = eG.get(Qk);
          if (Qk == this.view.contentDOM) break;
          kk instanceof CG ? mk.push(kk) : (null === kk || void 0 === kk ? void 0 : kk.isLine()) ? Gk = kk : kk instanceof lG || ("DIV" != Qk.nodeName || Gk || Qk == this.view.contentDOM ? Gk || mk.push(CG.of(new ak({
            tagName: Qk.nodeName.toLowerCase(),
            attributes: vk(Qk)
          }), Qk)) : Gk = new pG(Qk, aG))
        }
        return {
          line: Gk,
          marks: mk
        }
      }
    }

    function DG(kk, mk) {
      let Gk = kk => {
        for (let Qk of kk.children)
          if ((mk ? Qk.isText() : Qk.length) || Gk(Qk)) return !0;
        return !1
      };
      return Gk(kk)
    }
    const aG = {
      class: "cm-line"
    };

    function wG(kk) {
      let mk = eG.get(kk);
      return mk && mk.setDOM(kk.cloneNode()), kk
    }
    class EG extends Sk {
      constructor(kk) {
        super(), this.tag = kk
      }
      eq(kk) {
        return kk.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(kk) {
        return kk.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    EG.inline = new EG("span"), EG.block = new EG("div");
    const YG = new class extends Sk {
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
    class OG {
      constructor(kk) {
        this.view = kk, this.uG = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Dk.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new gG(kk, kk.contentDOM), this.updateInner([new jG(0, 0, 0, kk.state.doc.length)], null)
      }
      update(kk) {
        var mk;
        let Gk = kk.changedRanges;
        this.minWidth > 0 && Gk.length && (Gk.every((kk => {
          let {
            fromA: mk,
            toA: Gk
          } = kk;
          return Gk < this.minWidthFrom || mk > this.minWidthTo
        })) ? (this.minWidthFrom = kk.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = kk.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(kk);
        let hk = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (mk = this.domChanged) || void 0 === mk ? void 0 : mk.newSel) ? hk = this.domChanged.newSel.head : function(kk, mk) {
          let Gk = !1;
          mk && kk.iterChangedRanges(((kk, Qk) => {
            kk < mk.to && Qk > mk.from && (Gk = !0)
          }));
          return Gk
        }(kk.changes, this.hasComposition) || kk.selectionSet || (hk = kk.state.selection.main.head));
        let ck = hk > -1 ? function(kk, mk, Gk) {
          let Qk = bG(kk, Gk);
          if (!Qk) return null;
          let {
            node: hk,
            from: ck,
            to: xk
          } = Qk, Hk = hk.nodeValue;
          if (/[\n\r]/.test(Hk)) return null;
          if (kk.state.doc.sliceString(Qk.from, Qk.to) != Hk) return null;
          let Jk = mk.invertedDesc;
          return {
            range: new jG(Jk.mapPos(ck), Jk.mapPos(xk), ck, xk),
            text: hk
          }
        }(this.view, kk.changes, hk) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: mk,
            to: Qk
          } = this.hasComposition;
          Gk = new jG(mk, Qk, kk.changes.mapPos(mk, -1), kk.changes.mapPos(Qk, 1)).addToSet(Gk.slice())
        }
        this.hasComposition = ck ? {
          from: ck.range.fromB,
          to: ck.range.toB
        } : null, (Pk.ie || Pk.chrome) && !ck && kk && kk.state.doc.lines != kk.startState.doc.lines && (this.forceSelection = !0);
        let xk = this.uG,
          Hk = this.blockWrappers;
        this.updateDeco();
        let Jk = function(kk, mk, Gk) {
          let hk = new tG;
          return Qk.w.compare(kk, mk, Gk, hk), hk.changes
        }(xk, this.uG, kk.changes);
        Jk.length && (Gk = jG.extendWithRanges(Gk, Jk));
        let dk = function(kk, mk, Gk) {
          let hk = new BG;
          return Qk.w.compare(kk, mk, Gk, hk), hk.changes
        }(Hk, this.blockWrappers, kk.changes);
        return dk.length && (Gk = jG.extendWithRanges(Gk, dk)), ck && !Gk.some((kk => kk.fromA <= ck.range.fromA && kk.toA >= ck.range.toA)) && (Gk = ck.range.addToSet(Gk.slice())), !(2 & this.tile.flags && 0 == Gk.length) && (this.updateInner(Gk, ck), kk.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(kk, mk) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Gk
        } = this.view;
        Gk.ignore((() => {
          if (mk || kk.length) {
            let Gk = this.tile,
              Qk = new uG(this.view, Gk, this.blockWrappers, this.uG, this.dynamicDecorationMap);
            mk && eG.get(mk.text) && Qk.cache.reused.set(eG.get(mk.text), 2), this.tile = Qk.run(kk, mk), KG(Gk, Qk.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let Qk = Pk.chrome || Pk.ios ? {
            node: Gk.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(Qk), !Qk || !Qk.written && Gk.selectionRange.focusNode == Qk.node && this.tile.dom.contains(Qk.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let Qk = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let hk of this.tile.children) hk.isWidget() && hk.widget instanceof NG && Qk.push(hk.dom);
        Gk.updateGaps(Qk)
      }
      updateEditContextFormatting(kk) {
        this.editContextFormatting = this.editContextFormatting.map(kk.changes);
        for (let mk of kk.transactions)
          for (let kk of mk.effects) kk.is(zm) && (this.editContextFormatting = kk.value)
      }
      updateSelection() {
        let kk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: mk
        } = this.tile, Gk = this.view.root.activeElement, Qk = Gk == mk, hk = !Qk && !(this.view.state.facet(ym) || mk.tabIndex > -1) && Bk(mk, this.view.observer.selectionRange) && !(Gk && mk.contains(Gk));
        if (!(Qk || kk || hk)) return;
        let ck = this.forceSelection;
        this.forceSelection = !1;
        let xk, Hk, Jk = this.view.state.selection.main;
        if (Jk.empty ? Hk = xk = this.inlineDOMNearPos(Jk.anchor, Jk.assoc || 1) : (Hk = this.inlineDOMNearPos(Jk.head, Jk.head == Jk.from ? 1 : -1), xk = this.inlineDOMNearPos(Jk.anchor, Jk.anchor == Jk.from ? 1 : -1)), Pk.gecko && Jk.empty && !this.hasComposition && (1 == (dk = xk).node.nodeType && dk.node.firstChild && (0 == dk.offset || "false" == dk.node.childNodes[dk.offset - 1].contentEditable) && (dk.offset == dk.node.childNodes.length || "false" == dk.node.childNodes[dk.offset].contentEditable))) {
          let kk = document.createTextNode("");
          this.view.observer.ignore((() => xk.node.insertBefore(kk, xk.node.childNodes[xk.offset] || null))), xk = Hk = new dm(kk, 0), ck = !0
        }
        var dk;
        let Zk = this.view.observer.selectionRange;
        !ck && Zk.focusNode && (Wk(xk.node, xk.offset, Zk.anchorNode, Zk.anchorOffset) && Wk(Hk.node, Hk.offset, Zk.focusNode, Zk.focusOffset) || this.suppressWidgetCursorChange(Zk, Jk)) || (this.view.observer.ignore((() => {
          Pk.android && Pk.chrome && mk.contains(Zk.focusNode) && function(kk, mk) {
            for (let Gk = kk; Gk && Gk != mk; Gk = Gk.assignedSlot || Gk.parentNode)
              if (1 == Gk.nodeType && "false" == Gk.contentEditable) return !0;
            return !1
          }(Zk.focusNode, mk) && (mk.blur(), mk.focus({
            preventScroll: !0
          }));
          let kk = bk(this.view.root);
          if (kk)
            if (Jk.empty) {
              if (Pk.gecko) {
                let kk = (Qk = xk.node, ck = xk.offset, 1 != Qk.nodeType ? 0 : (ck && "false" == Qk.childNodes[ck - 1].contentEditable ? 1 : 0) | (ck < Qk.childNodes.length && "false" == Qk.childNodes[ck].contentEditable ? 2 : 0));
                if (kk && 3 != kk) {
                  let mk = (1 == kk ? Hm : Jm)(xk.node, xk.offset);
                  mk && (xk = new dm(mk.node, mk.offset))
                }
              }
              kk.collapse(xk.node, xk.offset), null != Jk.bidiLevel && void 0 !== kk.caretBidiLevel && (kk.caretBidiLevel = Jk.bidiLevel)
            } else if (kk.extend) {
            kk.collapse(xk.node, xk.offset);
            try {
              kk.extend(Hk.node, Hk.offset)
            } catch (dk) {}
          } else {
            let mk = document.createRange();
            Jk.anchor > Jk.head && ([xk, Hk] = [Hk, xk]), mk.setEnd(Hk.node, Hk.offset), mk.setStart(xk.node, xk.offset), kk.removeAllRanges(), kk.addRange(mk)
          } else;
          var Qk, ck;
          hk && this.view.root.activeElement == mk && (mk.blur(), Gk && Gk.focus())
        })), this.view.observer.setSelectionRange(xk, Hk)), this.impreciseAnchor = xk.precise ? null : new dm(Zk.anchorNode, Zk.anchorOffset), this.impreciseHead = Hk.precise ? null : new dm(Zk.focusNode, Zk.focusOffset)
      }
      suppressWidgetCursorChange(kk, mk) {
        return this.hasComposition && mk.empty && Wk(kk.focusNode, kk.focusOffset, kk.anchorNode, kk.anchorOffset) && this.posFromDOM(kk.focusNode, kk.focusOffset) == mk.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: kk
        } = this, mk = kk.state.selection.main, Gk = bk(kk.root), {
          anchorNode: Qk,
          anchorOffset: hk
        } = kk.observer.selectionRange;
        if (!Gk || !mk.empty || !mk.assoc || !Gk.modify) return;
        let ck = this.lineAt(mk.head, mk.assoc);
        if (!ck) return;
        let xk = ck.posAtStart;
        if (mk.head == xk || mk.head == xk + ck.length) return;
        let Hk = this.coordsAt(mk.head, -1),
          Jk = this.coordsAt(mk.head, 1);
        if (!Hk || !Jk || Hk.bottom > Jk.top) return;
        let dk = this.domAtPos(mk.head + mk.assoc, mk.assoc);
        Gk.collapse(dk.node, dk.offset), Gk.modify("move", mk.assoc < 0 ? "forward" : "backward", "lineboundary"), kk.observer.readSelectionRange();
        let Zk = kk.observer.selectionRange;
        kk.docView.posFromDOM(Zk.anchorNode, Zk.anchorOffset) != mk.from && Gk.collapse(Qk, hk)
      }
      posFromDOM(kk, mk) {
        let Gk = this.tile.nearest(kk);
        if (!Gk) return 2 & this.tile.dom.compareDocumentPosition(kk) ? 0 : this.view.state.doc.length;
        let Qk = Gk.posAtStart;
        if (!Gk.isComposite()) return Gk.isText() ? kk == Gk.dom ? Qk + mk : Qk + (mk ? Gk.length : 0) : Qk;
        {
          let hk;
          if (kk == Gk.dom) hk = Gk.dom.childNodes[mk];
          else {
            let Qk = 0 == yk(kk) ? 0 : 0 == mk ? -1 : 1;
            for (;;) {
              let mk = kk.parentNode;
              if (mk == Gk.dom) break;
              0 == Qk && mk.firstChild != mk.lastChild && (Qk = kk == mk.firstChild ? -1 : 1), kk = mk
            }
            hk = Qk < 0 ? kk : kk.nextSibling
          }
          if (hk == Gk.dom.firstChild) return Qk;
          for (; hk && !eG.get(hk);) hk = hk.nextSibling;
          if (!hk) return Qk + Gk.length;
          for (let kk = 0, mk = Qk;; kk++) {
            let Qk = Gk.children[kk];
            if (Qk.dom == hk) return mk;
            mk += Qk.length + Qk.breakAfter
          }
        }
      }
      domAtPos(kk, mk) {
        let {
          tile: Gk,
          offset: Qk
        } = this.tile.resolveBlock(kk, mk);
        return Gk.isWidget() ? Gk.domPosFor(kk, mk) : Gk.domIn(Qk, mk)
      }
      inlineDOMNearPos(kk, mk) {
        let Gk, Qk, hk = -1,
          ck = !1,
          xk = -1,
          Hk = !1;
        return this.tile.blockTiles(((mk, Jk) => {
          if (mk.isWidget()) {
            if (32 & mk.flags && Jk >= kk) return !0;
            16 & mk.flags && (ck = !0)
          } else {
            let dk = Jk + mk.length;
            if (Jk <= kk && (Gk = mk, hk = kk - Jk, ck = dk < kk), dk >= kk && !Qk && (Qk = mk, xk = kk - Jk, Hk = Jk > kk), Jk > kk && Qk) return !0
          }
        })), Gk || Qk ? (ck && Qk ? Gk = null : Hk && Gk && (Qk = null), Gk && mk < 0 || !Qk ? Gk.domIn(hk, mk) : Qk.domIn(xk, mk)) : this.domAtPos(kk, mk)
      }
      coordsAt(kk, mk) {
        let {
          tile: Gk,
          offset: Qk
        } = this.tile.resolveBlock(kk, mk);
        return Gk.isWidget() ? Gk.widget instanceof NG ? null : Gk.coordsInWidget(Qk, mk, !0) : Gk.coordsIn(Qk, mk)
      }
      lineAt(kk, mk) {
        let {
          tile: Gk
        } = this.tile.resolveBlock(kk, mk);
        return Gk.isLine() ? Gk : null
      }
      coordsForChar(kk) {
        let {
          tile: mk,
          offset: Gk
        } = this.tile.resolveBlock(kk, 1);
        if (!mk.isLine()) return null;
        return function kk(mk, Gk) {
          if (mk.isComposite())
            for (let Qk of mk.children) {
              if (Qk.length >= Gk) {
                let mk = kk(Qk, Gk);
                if (mk) return mk
              }
              if ((Gk -= Qk.length) < 0) break
            } else if (mk.isText() && Gk < mk.length) {
              let kk = (0, Qk.X)(mk.text, Gk);
              if (kk == Gk) return null;
              let hk = hm(mk.dom, Gk, kk).getClientRects();
              for (let mk = 0; mk < hk.length; mk++) {
                let kk = hk[mk];
                if (mk == hk.length - 1 || kk.top < kk.bottom && kk.left < kk.right) return kk
              }
            } return null
        }(mk, Gk)
      }
      measureVisibleLineHeights(kk) {
        let mk = [],
          {
            from: Gk,
            to: Qk
          } = kk,
          hk = this.view.contentDOM.clientWidth,
          ck = hk > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          xk = -1,
          Hk = this.view.textDirection == Zm.LTR,
          Jk = 0,
          dk = (kk, Zk, jk) => {
            for (let Mk = 0; Mk < kk.children.length && !(Zk > Qk); Mk++) {
              let Qk = kk.children[Mk],
                nk = Zk + Qk.length,
                ek = Qk.dom.getBoundingClientRect(),
                {
                  height: Xk
                } = ek;
              if (jk && !Mk && (Jk += ek.top - jk.top), Qk instanceof lG) nk > Gk && dk(Qk, Zk, ek);
              else if (Zk >= Gk && (Jk > 0 && mk.push(-Jk), mk.push(Xk + Jk), Jk = 0, ck)) {
                let kk = Qk.dom.lastChild,
                  mk = kk ? Nk(kk) : [];
                if (mk.length) {
                  let kk = mk[mk.length - 1],
                    Gk = Hk ? kk.right - ek.left : ek.right - kk.left;
                  Gk > xk && (xk = Gk, this.minWidth = hk, this.minWidthFrom = Zk, this.minWidthTo = nk)
                }
              }
              jk && Mk == kk.children.length - 1 && (Jk += jk.bottom - ek.bottom), Zk = nk + Qk.breakAfter
            }
          };
        return dk(this.tile, 0, null), mk
      }
      textDirectionAt(kk) {
        let {
          tile: mk
        } = this.tile.resolveBlock(kk, 1);
        return "rtl" == getComputedStyle(mk.dom).direction ? Zm.RTL : Zm.LTR
      }
      measureTextSize() {
        let kk = this.tile.blockTiles((kk => {
          if (kk.isLine() && kk.children.length && kk.length <= 20) {
            let mk, Gk = 0;
            for (let Qk of kk.children) {
              if (!Qk.isText() || /[^ -~]/.test(Qk.text)) return;
              let kk = Nk(Qk.dom);
              if (1 != kk.length) return;
              Gk += kk[0].width, mk = kk[0].height
            }
            if (Gk) return {
              lineHeight: kk.dom.getBoundingClientRect().height,
              charWidth: Gk / kk.length,
              textHeight: mk
            }
          }
        }));
        if (kk) return kk;
        let mk, Gk, Qk, hk = document.createElement("div");
        return hk.className = "cm-line", hk.style.width = "99999px", hk.style.position = "absolute", hk.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(hk);
          let kk = Nk(hk.firstChild)[0];
          mk = hk.getBoundingClientRect().height, Gk = kk && kk.width ? kk.width / 27 : 7, Qk = kk && kk.height ? kk.height : mk, hk.remove()
        })), {
          lineHeight: mk,
          charWidth: Gk,
          textHeight: Qk
        }
      }
      computeBlockGapDeco() {
        let kk = [],
          mk = this.view.viewState;
        for (let Gk = 0, Qk = 0;; Qk++) {
          let hk = Qk == mk.viewports.length ? null : mk.viewports[Qk],
            ck = hk ? hk.from - 1 : this.view.state.doc.length;
          if (ck > Gk) {
            let Qk = (mk.lineBlockAt(ck).bottom - mk.lineBlockAt(Gk).top) / this.view.scaleY;
            kk.push(Dk.replace({
              widget: new NG(Qk),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Gk, ck))
          }
          if (!hk) break;
          Gk = hk.to + 1
        }
        return Dk.set(kk)
      }
      updateDeco() {
        let kk = 1,
          mk = this.view.state.facet(GG).map((mk => (this.dynamicDecorationMap[kk++] = "function" == typeof mk) ? mk(this.view) : mk)),
          Gk = !1,
          hk = this.view.state.facet(hG).map(((kk, mk) => {
            let Qk = "function" == typeof kk;
            return Qk && (Gk = !0), Qk ? kk(this.view) : kk
          }));
        for (hk.length && (this.dynamicDecorationMap[kk++] = Gk, mk.push(Qk.w.join(hk))), this.uG = [this.editContextFormatting, ...mk, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; kk < this.uG.length;) this.dynamicDecorationMap[kk++] = !1;
        this.blockWrappers = this.view.state.facet(QG).map((kk => "function" == typeof kk ? kk(this.view) : kk))
      }
      scrollIntoView(kk) {
        var mk;
        if (kk.isSnapshot) {
          let mk = this.view.viewState.lineBlockAt(kk.range.head);
          return this.view.scrollDOM.scrollTop = mk.top - kk.yMargin, void(this.view.scrollDOM.scrollLeft = kk.xMargin)
        }
        for (let Zk of this.view.state.facet(Nm)) try {
          if (Zk(this.view, kk.range, kk)) return !0
        } catch (dk) {
          Am(this.view.state, dk, "scroll handler")
        }
        let Gk, {
            range: Qk
          } = kk,
          hk = this.coordsAt(Qk.head, null !== (mk = Qk.assoc) && void 0 !== mk ? mk : Qk.empty ? 0 : Qk.head > Qk.anchor ? -1 : 1);
        if (!hk) return;
        !Qk.empty && (Gk = this.coordsAt(Qk.anchor, Qk.anchor > Qk.head ? -1 : 1)) && (hk = {
          left: Math.min(hk.left, Gk.left),
          top: Math.min(hk.top, Gk.top),
          right: Math.max(hk.right, Gk.right),
          bottom: Math.max(hk.bottom, Gk.bottom)
        });
        let ck = dG(this.view),
          xk = {
            left: hk.left - ck.left,
            top: hk.top - ck.top,
            right: hk.right + ck.right,
            bottom: hk.bottom + ck.bottom
          },
          {
            offsetWidth: Hk,
            offsetHeight: Jk
          } = this.view.scrollDOM;
        if (function(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
            let Jk = kk.ownerDocument,
              dk = Jk.defaultView || window;
            for (let Zk = kk, jk = !1; Zk && !jk;)
              if (1 == Zk.nodeType) {
                let kk, Mk = Zk == Jk.body,
                  nk = 1,
                  ek = 1;
                if (Mk) kk = fk(dk);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(Zk).position) && (jk = !0), Zk.scrollHeight <= Zk.clientHeight && Zk.scrollWidth <= Zk.clientWidth) {
                    Zk = Zk.assignedSlot || Zk.parentNode;
                    continue
                  }
                  let mk = Zk.getBoundingClientRect();
                  ({
                    scaleX: nk,
                    scaleY: ek
                  } = rk(Zk, mk)), kk = {
                    left: mk.left,
                    right: mk.left + Zk.clientWidth * nk,
                    top: mk.top,
                    bottom: mk.top + Zk.clientHeight * ek
                  }
                }
                let Xk = 0,
                  Uk = 0;
                if ("nearest" == hk) mk.top < kk.top + xk ? (Uk = mk.top - (kk.top + xk), Gk > 0 && mk.bottom > kk.bottom + Uk && (Uk = mk.bottom - kk.bottom + xk)) : mk.bottom > kk.bottom - xk && (Uk = mk.bottom - kk.bottom + xk, Gk < 0 && mk.top - Uk < kk.top && (Uk = mk.top - (kk.top + xk)));
                else {
                  let Qk = mk.bottom - mk.top,
                    ck = kk.bottom - kk.top;
                  Uk = ("center" == hk && Qk <= ck ? mk.top + Qk / 2 - ck / 2 : "start" == hk || "center" == hk && Gk < 0 ? mk.top - xk : mk.bottom - ck + xk) - kk.top
                }
                if ("nearest" == Qk ? mk.left < kk.left + ck ? (Xk = mk.left - (kk.left + ck), Gk > 0 && mk.right > kk.right + Xk && (Xk = mk.right - kk.right + ck)) : mk.right > kk.right - ck && (Xk = mk.right - kk.right + ck, Gk < 0 && mk.left < kk.left + Xk && (Xk = mk.left - (kk.left + ck))) : Xk = ("center" == Qk ? mk.left + (mk.right - mk.left) / 2 - (kk.right - kk.left) / 2 : "start" == Qk == Hk ? mk.left - ck : mk.right - (kk.right - kk.left) + ck) - kk.left, Xk || Uk)
                  if (Mk) dk.scrollBy(Xk, Uk);
                  else {
                    let kk = 0,
                      Gk = 0;
                    if (Uk) {
                      let kk = Zk.scrollTop;
                      Zk.scrollTop += Uk / ek, Gk = (Zk.scrollTop - kk) * ek
                    }
                    if (Xk) {
                      let mk = Zk.scrollLeft;
                      Zk.scrollLeft += Xk / nk, kk = (Zk.scrollLeft - mk) * nk
                    }
                    mk = {
                      left: mk.left - kk,
                      top: mk.top - Gk,
                      right: mk.right - kk,
                      bottom: mk.bottom - Gk
                    }, kk && Math.abs(kk - Xk) < 1 && (Qk = "nearest"), Gk && Math.abs(Gk - Uk) < 1 && (hk = "nearest")
                  } if (Mk) break;
                (mk.top < kk.top || mk.bottom > kk.bottom || mk.left < kk.left || mk.right > kk.right) && (mk = {
                  left: Math.max(mk.left, kk.left),
                  right: Math.min(mk.right, kk.right),
                  top: Math.max(mk.top, kk.top),
                  bottom: Math.min(mk.bottom, kk.bottom)
                }), Zk = Zk.assignedSlot || Zk.parentNode
              } else {
                if (11 != Zk.nodeType) break;
                Zk = Zk.host
              }
          }(this.view.scrollDOM, xk, Qk.head < Qk.anchor ? -1 : 1, kk.x, kk.y, Math.max(Math.min(kk.xMargin, Hk), -Hk), Math.max(Math.min(kk.yMargin, Jk), -Jk), this.view.textDirection == Zm.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (hk.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || hk.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let kk = this.view.docView.lineAt(Qk.head, 1);
          kk && kk.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(kk) {
        let mk = kk => kk.isWidget() || kk.children.some(mk);
        return mk(this.tile.resolveBlock(kk, 1).tile)
      }
      destroy() {
        KG(this.tile)
      }
    }

    function KG(kk, mk) {
      let Gk = null === mk || void 0 === mk ? void 0 : mk.get(kk);
      if (1 != Gk) {
        null == Gk && kk.destroy();
        for (let Gk of kk.children) KG(Gk, mk)
      }
    }

    function bG(kk, mk) {
      let Gk = kk.observer.selectionRange;
      if (!Gk.focusNode) return null;
      let Qk = Hm(Gk.focusNode, Gk.focusOffset),
        hk = Jm(Gk.focusNode, Gk.focusOffset),
        ck = Qk || hk;
      if (hk && Qk && hk.node != Qk.node) {
        let mk = eG.get(hk.node);
        if (!mk || mk.isText() && mk.text != hk.node.nodeValue) ck = hk;
        else if (kk.docView.lastCompositionAfterCursor) {
          let kk = eG.get(Qk.node);
          !kk || kk.isText() && kk.text != Qk.node.nodeValue || (ck = hk)
        }
      }
      if (kk.docView.lastCompositionAfterCursor = ck != Qk, !ck) return null;
      let xk = mk - ck.offset;
      return {
        from: xk,
        to: xk + ck.node.nodeValue.length,
        node: ck.node
      }
    }
    let tG = class {
      constructor() {
        this.changes = []
      }
      compareRange(kk, mk) {
        Ok(kk, mk, this.changes)
      }
      comparePoint(kk, mk) {
        Ok(kk, mk, this.changes)
      }
      boundChange(kk) {
        Ok(kk, kk, this.changes)
      }
    };
    class BG {
      constructor() {
        this.changes = []
      }
      compareRange(kk, mk) {
        Ok(kk, mk, this.changes)
      }
      comparePoint() {}
      boundChange(kk) {
        Ok(kk, kk, this.changes)
      }
    }
    class NG extends Sk {
      constructor(kk) {
        super(), this.height = kk
      }
      toDOM() {
        let kk = document.createElement("div");
        return kk.className = "cm-gap", this.updateDOM(kk), kk
      }
      eq(kk) {
        return kk.height == this.height
      }
      updateDOM(kk) {
        return kk.style.height = this.height + "px", !0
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

    function WG(kk, mk, Gk) {
      let Qk = kk.lineBlockAt(mk);
      if (Array.isArray(Qk.type)) {
        let kk;
        for (let hk of Qk.type) {
          if (hk.from > mk) break;
          if (!(hk.to < mk)) {
            if (hk.from < mk && hk.to > mk) return hk;
            kk && (hk.type != uk.Text || kk.type == hk.type && !(Gk < 0 ? hk.from < mk : hk.to > mk)) || (kk = hk)
          }
        }
        return kk || Qk
      }
      return Qk
    }

    function VG(kk, mk, Gk, Qk) {
      let hk = kk.state.doc.lineAt(mk.head),
        ck = kk.bidiSpans(hk),
        xk = kk.textDirectionAt(hk.from);
      for (let Hk = mk, Jk = null;;) {
        let mk = Tm(hk, ck, xk, Hk, Gk),
          dk = Im;
        if (!mk) {
          if (hk.number == (Gk ? kk.state.doc.lines : 1)) return Hk;
          dk = "\n", hk = kk.state.doc.line(hk.number + (Gk ? 1 : -1)), ck = kk.bidiSpans(hk), mk = kk.visualLineSide(hk, !Gk)
        }
        if (Jk) {
          if (!Jk(dk)) return Hk
        } else {
          if (!Qk) return mk;
          Jk = Qk(dk)
        }
        Hk = mk
      }
    }

    function zG(kk, mk, Gk) {
      for (;;) {
        let Qk = 0;
        for (let hk of kk) hk.between(mk - 1, mk + 1, ((kk, hk, ck) => {
          if (mk > kk && mk < hk) {
            let ck = Qk || Gk || (mk - kk < hk - mk ? -1 : 1);
            mk = ck < 0 ? kk : hk, Qk = ck
          }
        }));
        if (!Qk) return mk
      }
    }

    function AG(kk, mk) {
      let Gk = null;
      for (let hk = 0; hk < mk.RM.length; hk++) {
        let ck = mk.RM[hk],
          xk = null;
        if (ck.empty) {
          let mk = zG(kk, ck.from, 0);
          mk != ck.from && (xk = Qk.k.cursor(mk, -1))
        } else {
          let mk = zG(kk, ck.from, -1),
            Gk = zG(kk, ck.to, 1);
          mk == ck.from && Gk == ck.to || (xk = Qk.k.range(ck.from == ck.anchor ? mk : Gk, ck.from == ck.head ? mk : Gk))
        }
        xk && (Gk || (Gk = mk.RM.slice()), Gk[hk] = xk)
      }
      return Gk ? Qk.k.create(Gk, mk.mainIndex) : mk
    }

    function yG(kk, mk, Gk) {
      let hk = zG(kk.state.facet(cG).map((mk => mk(kk))), Gk.from, mk.head > Gk.from ? -1 : 1);
      return hk == Gk.from ? Gk : Qk.k.cursor(hk, hk < Gk.from ? 1 : -1)
    }
    class FG {
      constructor(kk, mk) {
        this.pos = kk, this.assoc = mk
      }
    }

    function fG(kk, mk, Gk, hk) {
      let ck, xk = kk.contentDOM.getBoundingClientRect(),
        Hk = xk.top + kk.viewState.paddingTop,
        {
          x: Jk,
          y: dk
        } = mk,
        Zk = dk - Hk;
      for (;;) {
        if (Zk < 0) return new FG(0, 1);
        if (Zk > kk.viewState.docHeight) return new FG(kk.state.doc.length, -1);
        if (ck = kk.elementAtHeight(Zk), null == hk) break;
        if (ck.type == uk.Text) {
          if (hk < 0 ? ck.to < kk.viewport.from : ck.from > kk.viewport.to) break;
          let mk = kk.docView.coordsAt(hk < 0 ? ck.from : ck.to, hk > 0 ? -1 : 1);
          if (mk && (hk < 0 ? mk.top <= Zk + Hk : mk.bottom >= Zk + Hk)) break
        }
        let mk = kk.viewState.heightOracle.textHeight / 2;
        Zk = hk > 0 ? ck.bottom + mk : ck.top - mk
      }
      if (kk.viewport.from >= ck.to || kk.viewport.to <= ck.from) {
        if (Gk) return null;
        if (ck.type == uk.Text) {
          let mk = function(kk, mk, Gk, hk, ck) {
            let xk = Math.round((hk - mk.left) * kk.defaultCharacterWidth);
            if (kk.lineWrapping && Gk.height > 1.5 * kk.defaultLineHeight) {
              let mk = kk.viewState.heightOracle.textHeight;
              xk += Math.floor((ck - Gk.top - .5 * (kk.defaultLineHeight - mk)) / mk) * kk.viewState.heightOracle.lineLength
            }
            let Hk = kk.state.sliceDoc(Gk.from, Gk.to);
            return Gk.from + (0, Qk.Z)(Hk, xk, kk.state.tabSize)
          }(kk, xk, ck, Jk, dk);
          return new FG(mk, mk == ck.from ? 1 : -1)
        }
      }
      if (ck.type != uk.Text) return Zk < (ck.top + ck.bottom) / 2 ? new FG(ck.from, 1) : new FG(ck.to, -1);
      let jk = kk.docView.lineAt(ck.from, 2);
      return jk && jk.length == ck.length || (jk = kk.docView.lineAt(ck.from, -2)), new rG(kk, Jk, dk, kk.textDirectionAt(ck.from)).scanTile(jk, ck.from)
    }
    class rG {
      constructor(kk, mk, Gk, Qk) {
        this.view = kk, this.x = mk, this.y = Gk, this.baseDir = Qk, this.line = null, this.spans = null
      }
      bidiSpansAt(kk) {
        return (!this.line || this.line.from > kk || this.line.to < kk) && (this.line = this.view.state.doc.lineAt(kk), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(kk, mk) {
        let {
          line: Gk,
          spans: Qk
        } = this.bidiSpansAt(kk);
        return Qk[qm.find(Qk, kk - Gk.from, -1, mk)].level == this.baseDir
      }
      dirAt(kk, mk) {
        let {
          line: Gk,
          spans: Qk
        } = this.bidiSpansAt(kk);
        return Qk[qm.find(Qk, kk - Gk.from, -1, mk)].dir
      }
      bidiIn(kk, mk) {
        let {
          spans: Gk,
          line: Qk
        } = this.bidiSpansAt(kk);
        return Gk.length > 1 || Gk.length && (Gk[0].level != this.baseDir || Gk[0].to + Qk.from < mk)
      }
      scan(kk, mk) {
        let Gk, Qk, hk, ck = 0,
          xk = kk.length - 1,
          Hk = new Set,
          Jk = this.bidiIn(kk[0], kk[xk]),
          dk = -1,
          Zk = 1e9;
        kk: for (; ck < xk;) {
          let jk = xk - ck,
            Mk = ck + xk >> 1;
          mk: if (Hk.has(Mk)) {
            let kk = ck + Math.floor(Math.random() * jk);
            for (let mk = 0; mk < jk; mk++) {
              if (!Hk.has(kk)) {
                Mk = kk;
                break mk
              }
              kk++, kk == xk && (kk = ck)
            }
            break kk
          } Hk.add(Mk);
          let nk = mk(Mk);
          if (nk)
            for (let mk = 0; mk < nk.length; mk++) {
              let Hk = nk[mk],
                jk = 0;
              if (!(0 == Hk.width && nk.length > 1)) {
                if (Hk.bottom < this.y)(!Gk || Gk.bottom < Hk.bottom) && (Gk = Hk), jk = 1;
                else if (Hk.top > this.y)(!Qk || Qk.top > Hk.top) && (Qk = Hk), jk = -1;
                else {
                  let kk = Hk.left > this.x ? this.x - Hk.left : Hk.right < this.x ? this.x - Hk.right : 0,
                    mk = Math.abs(kk);
                  mk < Zk && (dk = Mk, Zk = mk, hk = Hk), kk && (jk = kk < 0 == (this.baseDir == Zm.LTR) ? -1 : 1)
                } - 1 != jk || Jk && !this.baseDirAt(kk[Mk], 1) ? 1 != jk || Jk && !this.baseDirAt(kk[Mk + 1], -1) || (ck = Mk + 1) : xk = Mk
              }
            }
        }
        if (!hk) {
          let hk = Gk && (!Qk || this.y - Gk.bottom < Qk.top - this.y) ? Gk : Qk;
          return this.y = (hk.top + hk.bottom) / 2, this.scan(kk, mk)
        }
        if (Zk) {
          if (Gk && Gk.bottom > hk.top) return this.y = Gk.bottom - 1, this.scan(kk, mk);
          if (Qk && Qk.top < hk.bottom) return this.y = Qk.top + 1, this.scan(kk, mk)
        }
        let jk = (Jk ? this.dirAt(kk[dk], 1) : this.baseDir) == Zm.LTR;
        return {
          i: dk,
          after: this.x > (hk.left + hk.right) / 2 == jk
        }
      }
      scanText(kk, mk) {
        let Gk = [];
        for (let ck = 0; ck < kk.length; ck = (0, Qk.X)(kk.text, ck)) Gk.push(mk + ck);
        Gk.push(mk + kk.length);
        let hk = this.scan(Gk, (Qk => {
          let hk = Gk[Qk] - mk,
            ck = Gk[Qk + 1] - mk;
          return hm(kk.dom, hk, ck).getClientRects()
        }));
        return hk.after ? new FG(Gk[hk.i + 1], -1) : new FG(Gk[hk.i], 1)
      }
      scanTile(kk, mk) {
        if (!kk.length) return new FG(mk, 1);
        if (1 == kk.children.length) {
          let Gk = kk.children[0];
          if (Gk.isText()) return this.scanText(Gk, mk);
          if (Gk.isComposite()) return this.scanTile(Gk, mk)
        }
        let Gk = [mk];
        for (let xk = 0, Hk = mk; xk < kk.children.length; xk++) Gk.push(Hk += kk.children[xk].length);
        let Qk = this.scan(Gk, (mk => {
            let Gk = kk.children[mk];
            return 48 & Gk.flags ? null : (1 == Gk.dom.nodeType ? Gk.dom : hm(Gk.dom, 0, Gk.length)).getClientRects()
          })),
          hk = kk.children[Qk.i],
          ck = Gk[Qk.i];
        return hk.isText() ? this.scanText(hk, ck) : hk.isComposite() ? this.scanTile(hk, ck) : Qk.after ? new FG(Gk[Qk.i + 1], -1) : new FG(ck, 1)
      }
    }
    const sG = "\uffff";
    class kQ {
      constructor(kk, mk) {
        this.points = kk, this.view = mk, this.text = "", this.lineSeparator = mk.state.facet(Qk.l.lineSeparator)
      }
      append(kk) {
        this.text += kk
      }
      lineBreak() {
        this.text += sG
      }
      readRange(kk, mk) {
        if (!kk) return this;
        let Gk = kk.parentNode;
        for (let Qk = kk;;) {
          this.findPointBefore(Gk, Qk);
          let kk = this.text.length;
          this.readNode(Qk);
          let hk = eG.get(Qk),
            ck = Qk.nextSibling;
          if (ck == mk) {
            (null === hk || void 0 === hk ? void 0 : hk.breakAfter) && !ck && Gk != this.view.contentDOM && this.lineBreak();
            break
          }
          let xk = eG.get(ck);
          (hk && xk ? hk.breakAfter : (hk ? hk.breakAfter : zk(Qk)) || zk(ck) && ("BR" != Qk.nodeName || (null === hk || void 0 === hk ? void 0 : hk.isWidget())) && this.text.length > kk) && !GQ(ck, mk) && this.lineBreak(), Qk = ck
        }
        return this.findPointBefore(Gk, mk), this
      }
      readTextNode(kk) {
        let mk = kk.nodeValue;
        for (let Gk of this.points) Gk.node == kk && (Gk.pos = this.text.length + Math.min(Gk.offset, mk.length));
        for (let Gk = 0, Qk = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let hk, ck = -1,
            xk = 1;
          if (this.lineSeparator ? (ck = mk.indexOf(this.lineSeparator, Gk), xk = this.lineSeparator.length) : (hk = Qk.exec(mk)) && (ck = hk.index, xk = hk[0].length), this.append(mk.slice(Gk, ck < 0 ? mk.length : ck)), ck < 0) break;
          if (this.lineBreak(), xk > 1)
            for (let mk of this.points) mk.node == kk && mk.pos > this.text.length && (mk.pos -= xk - 1);
          Gk = ck + xk
        }
      }
      readNode(kk) {
        let mk = eG.get(kk),
          Gk = mk && mk.overrideDOMText;
        if (null != Gk) {
          this.findPointInside(kk, Gk.length);
          for (let kk = Gk.iter(); !kk.next().done;) kk.lineBreak ? this.lineBreak() : this.append(kk.value)
        } else 3 == kk.nodeType ? this.readTextNode(kk) : "BR" == kk.nodeName ? kk.nextSibling && this.lineBreak() : 1 == kk.nodeType && this.readRange(kk.firstChild, null)
      }
      findPointBefore(kk, mk) {
        for (let Gk of this.points) Gk.node == kk && kk.childNodes[Gk.offset] == mk && (Gk.pos = this.text.length)
      }
      findPointInside(kk, mk) {
        for (let Gk of this.points)(3 == kk.nodeType ? Gk.node == kk : kk.contains(Gk.node)) && (Gk.pos = this.text.length + (mQ(kk, Gk.node, Gk.offset) ? mk : 0))
      }
    }

    function mQ(kk, mk, Gk) {
      for (;;) {
        if (!mk || Gk < yk(mk)) return !1;
        if (mk == kk) return !0;
        Gk = Vk(mk) + 1, mk = mk.parentNode
      }
    }

    function GQ(kk, mk) {
      let Gk;
      for (; kk != mk && kk; kk = kk.nextSibling) {
        let mk = eG.get(kk);
        if (!(null === mk || void 0 === mk ? void 0 : mk.isWidget())) return !1;
        mk && (Gk || (Gk = [])).push(mk)
      }
      if (Gk)
        for (let Qk of Gk) {
          let kk = Qk.overrideDOMText;
          if (null === kk || void 0 === kk ? void 0 : kk.length) return !1
        }
      return !0
    }
    class QQ {
      constructor(kk, mk) {
        this.node = kk, this.offset = mk, this.pos = -1
      }
    }
    class hQ {
      constructor(kk, mk, Gk, hk) {
        this.typeOver = hk, this.bounds = null, this.text = "", this.domChanged = mk > -1;
        let {
          impreciseHead: ck,
          impreciseAnchor: xk
        } = kk.docView, Hk = kk.state.selection;
        if (kk.state.readOnly && mk > -1) this.newSel = null;
        else if (mk > -1 && (this.bounds = cQ(kk.docView.tile, mk, Gk, 0))) {
          let mk = ck || xk ? [] : function(kk) {
              let mk = [];
              if (kk.root.activeElement != kk.contentDOM) return mk;
              let {
                anchorNode: Gk,
                anchorOffset: Qk,
                focusNode: hk,
                focusOffset: ck
              } = kk.observer.selectionRange;
              Gk && (mk.push(new QQ(Gk, Qk)), hk == Gk && ck == Qk || mk.push(new QQ(hk, ck)));
              return mk
            }(kk),
            Gk = new kQ(mk, kk);
          Gk.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Gk.text, this.newSel = function(kk, mk) {
            if (0 == kk.length) return null;
            let Gk = kk[0].pos,
              hk = 2 == kk.length ? kk[1].pos : Gk;
            return Gk > -1 && hk > -1 ? Qk.k.single(Gk + mk, hk + mk) : null
          }(mk, this.bounds.from)
        } else {
          let mk = kk.observer.selectionRange,
            Gk = ck && ck.node == mk.focusNode && ck.offset == mk.focusOffset || !tk(kk.contentDOM, mk.focusNode) ? Hk.main.head : kk.docView.posFromDOM(mk.focusNode, mk.focusOffset),
            hk = xk && xk.node == mk.anchorNode && xk.offset == mk.anchorOffset || !tk(kk.contentDOM, mk.anchorNode) ? Hk.main.anchor : kk.docView.posFromDOM(mk.anchorNode, mk.anchorOffset),
            Jk = kk.viewport;
          if ((Pk.ios || Pk.chrome) && Hk.main.empty && Gk != hk && (Jk.from > 0 || Jk.to < kk.state.doc.length)) {
            let mk = Math.min(Gk, hk),
              Qk = Math.max(Gk, hk),
              ck = Jk.from - mk,
              xk = Jk.to - Qk;
            0 != ck && 1 != ck && 0 != mk || 0 != xk && -1 != xk && Qk != kk.state.doc.length || (Gk = 0, hk = kk.state.doc.length)
          }
          if (kk.inputState.composing > -1 && Hk.RM.length > 1) this.newSel = Hk.replaceRange(Qk.k.range(hk, Gk));
          else if (kk.lineWrapping && hk == Gk && (!Hk.main.empty || Hk.main.head != Gk) && kk.inputState.lastTouchTime > Date.now() - 100) {
            let mk = kk.coordsAtPos(Gk, -1),
              hk = 0;
            mk && (hk = kk.inputState.lastTouchY <= mk.bottom ? -1 : 1), this.newSel = Qk.k.create([Qk.k.cursor(Gk, hk)])
          } else this.newSel = Qk.k.single(hk, Gk)
        }
      }
    }

    function cQ(kk, mk, Gk, Qk) {
      if (kk.isComposite()) {
        let hk = -1,
          ck = -1,
          xk = -1,
          Hk = -1;
        for (let Jk = 0, dk = Qk, Zk = Qk; Jk < kk.children.length; Jk++) {
          let Qk = kk.children[Jk],
            jk = dk + Qk.length;
          if (dk < mk && jk > Gk) return cQ(Qk, mk, Gk, dk);
          if (jk >= mk && -1 == hk && (hk = Jk, ck = dk), dk > Gk && Qk.dom.parentNode == kk.dom) {
            xk = Jk, Hk = Zk;
            break
          }
          Zk = jk, dk = jk + Qk.breakAfter
        }
        return {
          from: ck,
          to: Hk < 0 ? Qk + kk.length : Hk,
          startDOM: (hk ? kk.children[hk - 1].dom.nextSibling : null) || kk.dom.firstChild,
          endDOM: xk < kk.children.length && xk >= 0 ? kk.children[xk].dom : null
        }
      }
      return kk.isText() ? {
        from: Qk,
        to: Qk + kk.length,
        startDOM: kk.dom,
        endDOM: kk.dom.nextSibling
      } : null
    }

    function xQ(kk, mk) {
      let Gk, {
          newSel: hk
        } = mk,
        {
          state: ck
        } = kk,
        xk = ck.selection.main,
        Hk = kk.inputState.lastKeyTime > Date.now() - 100 ? kk.inputState.lastKeyCode : -1;
      if (mk.bounds) {
        let {
          from: kk,
          to: hk
        } = mk.bounds, Jk = xk.from, dk = null;
        (8 === Hk || Pk.android && mk.text.length < hk - kk) && (Jk = xk.to, dk = "end");
        let Zk, jk, Mk = ck.doc.sliceString(kk, hk, sG);
        !xk.empty && xk.from >= kk && xk.to <= hk && (mk.typeOver || Mk != mk.text) && Mk.slice(0, xk.from - kk) == mk.text.slice(0, xk.from - kk) && Mk.slice(xk.to - kk) == mk.text.slice(Zk = mk.text.length - (Mk.length - (xk.to - kk))) ? Gk = {
          from: xk.from,
          to: xk.to,
          insert: Qk.K.of(mk.text.slice(xk.from - kk, Zk).split(sG))
        } : (jk = JQ(Mk, mk.text, Jk - kk, dk)) && (Pk.chrome && 13 == Hk && jk.toB == jk.from + 2 && mk.text.slice(jk.from, jk.toB) == sG + sG && jk.toB--, Gk = {
          from: kk + jk.from,
          to: kk + jk.toA,
          insert: Qk.K.of(mk.text.slice(jk.from, jk.toB).split(sG))
        })
      } else hk && (!kk.hasFocus && ck.facet(ym) || dQ(hk, xk)) && (hk = null);
      if (!Gk && !hk) return !1;
      if ((Pk.mac || Pk.android) && Gk && Gk.from == Gk.to && Gk.from == xk.head - 1 && /^\. ?$/.test(Gk.insert.toString()) && "off" == kk.contentDOM.getAttribute("autocorrect") ? (hk && 2 == Gk.insert.length && (hk = Qk.k.single(hk.main.anchor - 1, hk.main.head - 1)), Gk = {
          from: Gk.from,
          to: Gk.to,
          insert: Qk.K.of([Gk.insert.toString().replace(".", " ")])
        }) : ck.doc.lineAt(xk.from).to < xk.to && kk.docView.lineHasWidget(xk.to) && kk.inputState.insertingTextAt > Date.now() - 50 ? Gk = {
          from: xk.from,
          to: xk.to,
          insert: ck.toText(kk.inputState.insertingText)
        } : Pk.chrome && Gk && Gk.from == Gk.to && Gk.from == xk.head && "\n " == Gk.insert.toString() && kk.lineWrapping && (hk && (hk = Qk.k.single(hk.main.anchor - 1, hk.main.head - 1)), Gk = {
          from: xk.from,
          to: xk.to,
          insert: Qk.K.of([" "])
        }), Gk) return HQ(kk, Gk, hk, Hk);
      if (hk && !dQ(hk, xk)) {
        let mk = !1,
          Gk = "select";
        return kk.inputState.lastSelectionTime > Date.now() - 50 && ("select" == kk.inputState.lastSelectionOrigin && (mk = !0), Gk = kk.inputState.lastSelectionOrigin, "select.pointer" == Gk && (hk = AG(ck.facet(cG).map((mk => mk(kk))), hk))), kk.dispatch({
          selection: hk,
          scrollIntoView: mk,
          userEvent: Gk
        }), !0
      }
      return !1
    }

    function HQ(kk, mk, Gk) {
      let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (Pk.ios && kk.inputState.flushIOSKey(mk)) return !0;
      let ck = kk.state.selection.main;
      if (Pk.android && (mk.to == ck.to && (mk.from == ck.from || mk.from == ck.from - 1 && " " == kk.state.sliceDoc(mk.from, ck.from)) && 1 == mk.insert.length && 2 == mk.insert.lines && cm(kk.contentDOM, "Enter", 13) || (mk.from == ck.from - 1 && mk.to == ck.to && 0 == mk.insert.length || 8 == hk && mk.insert.length < mk.to - mk.from && mk.to > ck.head) && cm(kk.contentDOM, "Backspace", 8) || mk.from == ck.from && mk.to == ck.to + 1 && 0 == mk.insert.length && cm(kk.contentDOM, "Delete", 46))) return !0;
      let xk, Hk = mk.insert.toString();
      kk.inputState.composing >= 0 && kk.inputState.composing++;
      let Jk = () => xk || (xk = function(kk, mk, Gk) {
        let hk, ck = kk.state,
          xk = ck.selection.main,
          Hk = -1;
        if (mk.from == mk.to && mk.from < xk.from || mk.from > xk.to) {
          let Gk = mk.from < xk.from ? -1 : 1,
            Qk = Gk < 0 ? xk.from : xk.to,
            hk = zG(ck.facet(cG).map((mk => mk(kk))), Qk, Gk);
          mk.from == hk && (Hk = hk)
        }
        if (Hk > -1) hk = {
          changes: mk,
          selection: Qk.k.cursor(mk.from + mk.insert.length, -1)
        };
        else if (mk.from >= xk.from && mk.to <= xk.to && mk.to - mk.from >= (xk.to - xk.from) / 3 && (!Gk || Gk.main.empty && Gk.main.from == mk.from + mk.insert.length) && kk.inputState.composing < 0) {
          let Gk = xk.from < mk.from ? ck.sliceDoc(xk.from, mk.from) : "",
            Qk = xk.to > mk.to ? ck.sliceDoc(mk.to, xk.to) : "";
          hk = ck.replaceSelection(kk.state.toText(Gk + mk.insert.sliceString(0, void 0, kk.state.lineBreak) + Qk))
        } else {
          let Hk = ck.changes(mk),
            Jk = Gk && Gk.main.to <= Hk.newLength ? Gk.main : void 0;
          if (ck.selection.RM.length > 1 && (kk.inputState.composing >= 0 || kk.inputState.compositionPendingChange) && mk.to <= xk.to + 10 && mk.to >= xk.to - 10) {
            let dk, Zk = kk.state.sliceDoc(mk.from, mk.to),
              jk = Gk && bG(kk, Gk.main.head);
            if (jk) {
              let kk = mk.insert.length - (mk.to - mk.from);
              dk = {
                from: jk.from,
                to: jk.to - kk
              }
            } else dk = kk.state.doc.lineAt(xk.head);
            let Mk = xk.to - mk.to;
            hk = ck.changeByRange((Gk => {
              if (Gk.from == xk.from && Gk.to == xk.to) return {
                changes: Hk,
                range: Jk || Gk.map(Hk)
              };
              let hk = Gk.to - Mk,
                jk = hk - Zk.length;
              if (kk.state.sliceDoc(jk, hk) != Zk || hk >= dk.from && jk <= dk.to) return {
                range: Gk
              };
              let nk = ck.changes({
                  from: jk,
                  to: hk,
                  insert: mk.insert
                }),
                ek = Gk.to - xk.to;
              return {
                changes: nk,
                range: Jk ? Qk.k.range(Math.max(0, Jk.anchor + ek), Math.max(0, Jk.head + ek)) : Gk.map(nk)
              }
            }))
          } else hk = {
            changes: Hk,
            selection: Jk && ck.selection.replaceRange(Jk)
          }
        }
        let Jk = "input.type";
        (kk.composing || kk.inputState.compositionPendingChange && kk.inputState.compositionEndedAt > Date.now() - 50) && (kk.inputState.compositionPendingChange = !1, Jk += ".compose", kk.inputState.compositionFirstChange && (Jk += ".start", kk.inputState.compositionFirstChange = !1));
        return ck.update(hk, {
          userEvent: Jk,
          scrollIntoView: !0
        })
      }(kk, mk, Gk));
      return kk.state.facet(Ym).some((Gk => Gk(kk, mk.from, mk.to, Hk, Jk))) || kk.dispatch(Jk()), !0
    }

    function JQ(kk, mk, Gk, Qk) {
      let hk = Math.min(kk.length, mk.length),
        ck = 0;
      for (; ck < hk && kk.charCodeAt(ck) == mk.charCodeAt(ck);) ck++;
      if (ck == hk && kk.length == mk.length) return null;
      let xk = kk.length,
        Hk = mk.length;
      for (; xk > 0 && Hk > 0 && kk.charCodeAt(xk - 1) == mk.charCodeAt(Hk - 1);) xk--, Hk--;
      if ("end" == Qk) {
        Gk -= xk + Math.max(0, ck - Math.min(xk, Hk)) - ck
      }
      if (xk < ck && kk.length < mk.length) {
        ck -= Gk <= ck && Gk >= xk ? ck - Gk : 0, Hk = ck + (Hk - xk), xk = ck
      } else if (Hk < ck) {
        ck -= Gk <= ck && Gk >= Hk ? ck - Gk : 0, xk = ck + (xk - Hk), Hk = ck
      }
      return {
        from: ck,
        toA: xk,
        toB: Hk
      }
    }

    function dQ(kk, mk) {
      return mk.head == kk.main.head && mk.anchor == kk.main.anchor
    }
    class ZQ {
      setSelectionOrigin(kk) {
        this.lastSelectionOrigin = kk, this.lastSelectionTime = Date.now()
      }
      constructor(kk) {
        this.view = kk, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = kk.hasFocus, Pk.safari && kk.contentDOM.addEventListener("input", (() => null)), Pk.gecko && function(kk) {
          wQ.has(kk) || (wQ.add(kk), kk.addEventListener("copy", (() => {})), kk.addEventListener("cut", (() => {})))
        }(kk.contentDOM.ownerDocument)
      }
      handleEvent(kk) {
        (function(kk, mk) {
          if (!mk.bubbles) return !0;
          if (mk.defaultPrevented) return !1;
          for (let Gk, Qk = mk.target; Qk != kk.contentDOM; Qk = Qk.parentNode)
            if (!Qk || 11 == Qk.nodeType || (Gk = eG.get(Qk)) && Gk.isWidget() && !Gk.isHidden && Gk.widget.ignoreEvent(mk)) return !1;
          return !0
        })(this.view, kk) && !this.ignoreDuringComposition(kk) && ("keydown" == kk.type && this.keydown(kk) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(kk.type, kk))) : this.runHandlers(kk.type, kk)))
      }
      runHandlers(kk, mk) {
        let Gk = this.handlers[kk];
        if (Gk) {
          for (let kk of Gk.observers) kk(this.view, mk);
          for (let kk of Gk.handlers) {
            if (mk.defaultPrevented) break;
            if (kk(this.view, mk)) {
              mk.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(kk) {
        let mk = MQ(kk),
          Gk = this.handlers,
          Qk = this.view.contentDOM;
        for (let hk in mk)
          if ("scroll" != hk) {
            let kk = !mk[hk].handlers.length,
              ck = Gk[hk];
            ck && kk != !ck.handlers.length && (Qk.removeEventListener(hk, this.handleEvent), ck = null), ck || Qk.addEventListener(hk, this.handleEvent, {
              passive: kk
            })
          } for (let hk in Gk) "scroll" == hk || mk[hk] || Qk.removeEventListener(hk, this.handleEvent);
        this.handlers = mk
      }
      keydown(kk) {
        if (this.lastKeyCode = kk.keyCode, this.lastKeyTime = Date.now(), 9 == kk.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != kk.keyCode && XQ.indexOf(kk.keyCode) < 0 && (this.tabFocusMode = -1), Pk.android && Pk.chrome && !kk.synthetic && (13 == kk.keyCode || 8 == kk.keyCode)) return this.view.observer.delayAndroidKey(kk.key, kk.keyCode), !0;
        let mk;
        return !Pk.ios || kk.synthetic || kk.altKey || kk.metaKey || kk.shiftKey || !((mk = nQ.find((mk => mk.keyCode == kk.keyCode))) && !kk.ctrlKey || eQ.indexOf(kk.key) > -1 && kk.ctrlKey) ? (229 != kk.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = mk || kk, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(kk) {
        let mk = this.pendingIOSKey;
        return !!mk && (!("Enter" == mk.key && kk && kk.from < kk.to && /^\S+$/.test(kk.insert.toString())) && (this.pendingIOSKey = void 0, cm(this.view.contentDOM, mk.key, mk.keyCode, mk instanceof KeyboardEvent ? mk : void 0)))
      }
      ignoreDuringComposition(kk) {
        return !(!/^key/.test(kk.type) || kk.synthetic) && (this.composing > 0 || !!(Pk.safari && !Pk.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(kk) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = kk
      }
      update(kk) {
        this.view.observer.update(kk), this.mouseSelection && this.mouseSelection.update(kk), this.draggedContent && kk.docChanged && (this.draggedContent = this.draggedContent.map(kk.changes)), kk.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function jQ(kk, mk) {
      return (Gk, Qk) => {
        try {
          return mk.call(kk, Qk, Gk)
        } catch (hk) {
          Am(Gk.state, hk)
        }
      }
    }

    function MQ(kk) {
      let mk = Object.create(null);

      function Gk(kk) {
        return mk[kk] || (mk[kk] = {
          observers: [],
          handlers: []
        })
      }
      for (let Qk of kk) {
        let kk = Qk.spec,
          mk = kk && kk.plugin.domEventHandlers,
          hk = kk && kk.plugin.domEventObservers;
        if (mk)
          for (let ck in mk) {
            let kk = mk[ck];
            kk && Gk(ck).handlers.push(jQ(Qk.value, kk))
          }
        if (hk)
          for (let ck in hk) {
            let kk = hk[ck];
            kk && Gk(ck).observers.push(jQ(Qk.value, kk))
          }
      }
      for (let Qk in lQ) Gk(Qk).handlers.push(lQ[Qk]);
      for (let Qk in pQ) Gk(Qk).observers.push(pQ[Qk]);
      return mk
    }
    const nQ = [{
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
      eQ = "dthko",
      XQ = [16, 17, 18, 20, 91, 92, 224, 225];

    function UQ(kk) {
      return .7 * Math.max(0, kk) + 8
    }
    class gQ {
      constructor(kk, mk, Gk, hk) {
        this.view = kk, this.startEvent = mk, this.style = Gk, this.mustSelect = hk, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = mk, this.scrollParents = sk(kk.contentDOM), this.atoms = kk.state.facet(cG).map((mk => mk(kk)));
        let ck = kk.contentDOM.ownerDocument;
        ck.addEventListener("mousemove", this.move = this.move.bind(this)), ck.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = mk.shiftKey, this.multiple = kk.state.facet(Qk.l.allowMultipleSelections) && function(kk, mk) {
          let Gk = kk.state.facet(um);
          return Gk.length ? Gk[0](mk) : Pk.mac ? mk.metaKey : mk.ctrlKey
        }(kk, mk), this.dragging = !(! function(kk, mk) {
          let {
            main: Gk
          } = kk.state.selection;
          if (Gk.empty) return !1;
          let Qk = bk(kk.root);
          if (!Qk || 0 == Qk.rangeCount) return !0;
          let hk = Qk.getRangeAt(0).getClientRects();
          for (let ck = 0; ck < hk.length; ck++) {
            let kk = hk[ck];
            if (kk.left <= mk.clientX && kk.right >= mk.clientX && kk.top <= mk.clientY && kk.bottom >= mk.clientY) return !0
          }
          return !1
        }(kk, mk) || 1 != TQ(mk)) && null
      }
      start(kk) {
        !1 === this.dragging && this.select(kk)
      }
      move(kk) {
        if (0 == kk.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (mk = this.startEvent, Gk = kk, Math.max(Math.abs(mk.clientX - Gk.clientX), Math.abs(mk.clientY - Gk.clientY)) < 10)) return;
        var mk, Gk;
        this.select(this.lastEvent = kk);
        let Qk = 0,
          hk = 0,
          ck = 0,
          xk = 0,
          Hk = this.view.win.innerWidth,
          Jk = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: ck,
          right: Hk
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: xk,
          bottom: Jk
        } = this.scrollParents.y.getBoundingClientRect());
        let dk = dG(this.view);
        kk.clientX - dk.left <= ck + 6 ? Qk = -UQ(ck - kk.clientX) : kk.clientX + dk.right >= Hk - 6 && (Qk = UQ(kk.clientX - Hk)), kk.clientY - dk.top <= xk + 6 ? hk = -UQ(xk - kk.clientY) : kk.clientY + dk.bottom >= Jk - 6 && (hk = UQ(kk.clientY - Jk)), this.setScrollSpeed(Qk, hk)
      }
      up(kk) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || kk.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let kk = this.view.contentDOM.ownerDocument;
        kk.removeEventListener("mousemove", this.move), kk.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(kk, mk) {
        this.scrollSpeed = {
          x: kk,
          y: mk
        }, kk || mk ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: kk,
          y: mk
        } = this.scrollSpeed;
        kk && this.scrollParents.x && (this.scrollParents.x.scrollLeft += kk, kk = 0), mk && this.scrollParents.y && (this.scrollParents.y.scrollTop += mk, mk = 0), (kk || mk) && this.view.win.scrollBy(kk, mk), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(kk) {
        let {
          view: mk
        } = this, Gk = AG(this.atoms, this.style.get(kk, this.extend, this.multiple));
        !this.mustSelect && Gk.eq(mk.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Gk,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(kk) {
        kk.transactions.some((kk => kk.isUserEvent("input.type"))) ? this.destroy() : this.style.update(kk) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const lQ = Object.create(null),
      pQ = Object.create(null),
      qQ = Pk.ie && Pk.ie_version < 15 || Pk.ios && Pk.webkit_version < 604;

    function CQ(kk, mk, Gk) {
      for (let Qk of kk.facet(mk)) Gk = Qk(Gk, kk);
      return Gk
    }

    function oQ(kk, mk) {
      mk = CQ(kk.state, Km, mk);
      let Gk, {
          state: hk
        } = kk,
        ck = 1,
        xk = hk.toText(mk),
        Hk = xk.lines == hk.selection.RM.length;
      if (null != SQ && hk.selection.RM.every((kk => kk.empty)) && SQ == xk.toString()) {
        let kk = -1;
        Gk = hk.changeByRange((Gk => {
          let Jk = hk.doc.lineAt(Gk.from);
          if (Jk.from == kk) return {
            range: Gk
          };
          kk = Jk.from;
          let dk = hk.toText((Hk ? xk.line(ck++).text : mk) + hk.lineBreak);
          return {
            changes: {
              from: Jk.from,
              insert: dk
            },
            range: Qk.k.cursor(Gk.from + dk.length)
          }
        }))
      } else Gk = Hk ? hk.changeByRange((kk => {
        let mk = xk.line(ck++);
        return {
          changes: {
            from: kk.from,
            to: kk.to,
            insert: mk.text
          },
          range: Qk.k.cursor(kk.from + mk.length)
        }
      })) : hk.replaceSelection(xk);
      kk.dispatch(Gk, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function RQ(kk, mk, Gk, hk) {
      if (1 == hk) return Qk.k.cursor(mk, Gk);
      if (2 == hk) return function(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          hk = kk.charCategorizer(mk),
          ck = kk.doc.lineAt(mk),
          xk = mk - ck.from;
        if (0 == ck.length) return Qk.k.cursor(mk);
        0 == xk ? Gk = 1 : xk == ck.length && (Gk = -1);
        let Hk = xk,
          Jk = xk;
        Gk < 0 ? Hk = (0, Qk.X)(ck.text, xk, !1) : Jk = (0, Qk.X)(ck.text, xk);
        let dk = hk(ck.text.slice(Hk, Jk));
        for (; Hk > 0;) {
          let kk = (0, Qk.X)(ck.text, Hk, !1);
          if (hk(ck.text.slice(kk, Hk)) != dk) break;
          Hk = kk
        }
        for (; Jk < ck.length;) {
          let kk = (0, Qk.X)(ck.text, Jk);
          if (hk(ck.text.slice(Jk, kk)) != dk) break;
          Jk = kk
        }
        return Qk.k.range(Hk + ck.from, Jk + ck.from)
      }(kk.state, mk, Gk);
      {
        let hk = kk.docView.lineAt(mk, Gk),
          ck = kk.state.doc.lineAt(hk ? hk.posAtEnd : mk),
          xk = hk ? hk.posAtStart : ck.from,
          Hk = hk ? hk.posAtEnd : ck.to;
        return Hk < kk.state.doc.length && Hk == ck.to && Hk++, Qk.k.range(xk, Hk)
      }
    }
    pQ.scroll = kk => {
      kk.inputState.lastScrollTop = kk.scrollDOM.scrollTop, kk.inputState.lastScrollLeft = kk.scrollDOM.scrollLeft
    }, pQ.wheel = pQ.mousewheel = kk => {
      kk.inputState.lastWheelEvent = Date.now()
    }, lQ.keydown = (kk, mk) => (kk.inputState.setSelectionOrigin("select"), 27 == mk.keyCode && 0 != kk.inputState.tabFocusMode && (kk.inputState.tabFocusMode = Date.now() + 2e3), !1), pQ.touchstart = (kk, mk) => {
      let Gk = kk.inputState,
        Qk = mk.targetTouches[0];
      Gk.lastTouchTime = Date.now(), Qk && (Gk.lastTouchX = Qk.clientX, Gk.lastTouchY = Qk.clientY), Gk.setSelectionOrigin("select.pointer")
    }, pQ.touchmove = kk => {
      kk.inputState.setSelectionOrigin("select.pointer")
    }, lQ.mousedown = (kk, mk) => {
      if (kk.observer.flush(), kk.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Gk = null;
      for (let Qk of kk.state.facet(am))
        if (Gk = Qk(kk, mk), Gk) break;
      if (Gk || 0 != mk.button || (Gk = function(kk, mk) {
          let Gk = kk.posAndSideAtCoords({
              x: mk.clientX,
              y: mk.clientY
            }, !1),
            hk = TQ(mk),
            ck = kk.state.selection;
          return {
            update(kk) {
              kk.docChanged && (Gk.pos = kk.changes.mapPos(Gk.pos), ck = ck.map(kk.changes))
            },
            get(mk, xk, Hk) {
              let Jk, dk = kk.posAndSideAtCoords({
                  x: mk.clientX,
                  y: mk.clientY
                }, !1),
                Zk = RQ(kk, dk.pos, dk.assoc, hk);
              if (Gk.pos != dk.pos && !xk) {
                let mk = RQ(kk, Gk.pos, Gk.assoc, hk),
                  ck = Math.min(mk.from, Zk.from),
                  xk = Math.max(mk.to, Zk.to);
                Zk = ck < Zk.from ? Qk.k.range(ck, xk, Zk.assoc) : Qk.k.range(xk, ck, Zk.assoc)
              }
              return xk ? ck.replaceRange(ck.main.extend(Zk.from, Zk.to, Zk.assoc)) : Hk && 1 == hk && ck.RM.length > 1 && (Jk = function(kk, mk) {
                for (let Gk = 0; Gk < kk.RM.length; Gk++) {
                  let {
                    from: hk,
                    to: ck
                  } = kk.RM[Gk];
                  if (hk <= mk && ck >= mk) return Qk.k.create(kk.RM.slice(0, Gk).concat(kk.RM.slice(Gk + 1)), kk.mainIndex == Gk ? 0 : kk.mainIndex - (kk.mainIndex > Gk ? 1 : 0))
                }
                return null
              }(ck, dk.pos)) ? Jk : Hk ? ck.addRange(Zk) : Qk.k.create([Zk])
            }
          }
        }(kk, mk)), Gk) {
        let Qk = !kk.hasFocus;
        kk.inputState.startMouseSelection(new gQ(kk, mk, Gk, Qk)), Qk && kk.observer.ignore((() => {
          Qm(kk.contentDOM);
          let mk = kk.root.activeElement;
          mk && !mk.contains(kk.contentDOM) && mk.blur()
        }));
        let hk = kk.inputState.mouseSelection;
        if (hk) return hk.start(mk), !1 === hk.dragging
      } else kk.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const PQ = Pk.ie && Pk.ie_version <= 11;
    let LQ = null,
      iQ = 0,
      IQ = 0;

    function TQ(kk) {
      if (!PQ) return kk.detail;
      let mk = LQ,
        Gk = IQ;
      return LQ = kk, IQ = Date.now(), iQ = !mk || Gk > Date.now() - 400 && Math.abs(mk.clientX - kk.clientX) < 2 && Math.abs(mk.clientY - kk.clientY) < 2 ? (iQ + 1) % 3 : 1
    }

    function vQ(kk, mk, Gk, Qk) {
      if (!(Gk = CQ(kk.state, Km, Gk))) return;
      let hk = kk.posAtCoords({
          x: mk.clientX,
          y: mk.clientY
        }, !1),
        {
          draggedContent: ck
        } = kk.inputState,
        xk = Qk && ck && function(kk, mk) {
          let Gk = kk.state.facet(Dm);
          return Gk.length ? Gk[0](mk) : Pk.mac ? !mk.altKey : !mk.ctrlKey
        }(kk, mk) ? {
          from: ck.from,
          to: ck.to
        } : null,
        Hk = {
          from: hk,
          insert: Gk
        },
        Jk = kk.state.changes(xk ? [xk, Hk] : Hk);
      kk.focus(), kk.dispatch({
        changes: Jk,
        selection: {
          anchor: Jk.mapPos(hk, -1),
          head: Jk.mapPos(hk, 1)
        },
        userEvent: xk ? "move.drop" : "input.drop"
      }), kk.inputState.draggedContent = null
    }
    lQ.dragstart = (kk, mk) => {
      let {
        selection: {
          main: Gk
        }
      } = kk.state;
      if (mk.target.draggable) {
        let hk = kk.docView.tile.nearest(mk.target);
        if (hk && hk.isWidget()) {
          let kk = hk.posAtStart,
            mk = kk + hk.length;
          (kk >= Gk.to || mk <= Gk.from) && (Gk = Qk.k.range(kk, mk))
        }
      }
      let {
        inputState: hk
      } = kk;
      return hk.mouseSelection && (hk.mouseSelection.dragging = !0), hk.draggedContent = Gk, mk.dataTransfer && (mk.dataTransfer.setData("Text", CQ(kk.state, bm, kk.state.sliceDoc(Gk.from, Gk.to))), mk.dataTransfer.effectAllowed = "copyMove"), !1
    }, lQ.dragend = kk => (kk.inputState.draggedContent = null, !1), lQ.drop = (kk, mk) => {
      if (!mk.dataTransfer) return !1;
      if (kk.state.readOnly) return !0;
      let Gk = mk.dataTransfer.files;
      if (Gk && Gk.length) {
        let Qk = Array(Gk.length),
          hk = 0,
          ck = () => {
            ++hk == Gk.length && vQ(kk, mk, Qk.filter((kk => null != kk)).join(kk.state.lineBreak), !1)
          };
        for (let kk = 0; kk < Gk.length; kk++) {
          let mk = new FileReader;
          mk.onerror = ck, mk.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(mk.result) || (Qk[kk] = mk.result), ck()
          }, mk.readAsText(Gk[kk])
        }
        return !0
      } {
        let Gk = mk.dataTransfer.getData("Text");
        if (Gk) return vQ(kk, mk, Gk, !0), !0
      }
      return !1
    }, lQ.paste = (kk, mk) => {
      if (kk.state.readOnly) return !0;
      kk.observer.flush();
      let Gk = qQ ? null : mk.clipboardData;
      return Gk ? (oQ(kk, Gk.getData("text/plain") || Gk.getData("text/uri-list")), !0) : (function(kk) {
        let mk = kk.dom.parentNode;
        if (!mk) return;
        let Gk = mk.appendChild(document.createElement("textarea"));
        Gk.style.cssText = "position: fixed; left: -10000px; top: 10px", Gk.focus(), setTimeout((() => {
          kk.focus(), Gk.remove(), oQ(kk, Gk.value)
        }), 50)
      }(kk), !1)
    };
    let SQ = null;
    lQ.copy = lQ.cut = (kk, mk) => {
      if (!Bk(kk.contentDOM, kk.observer.selectionRange)) return !1;
      let {
        text: Gk,
        RM: Qk,
        linewise: hk
      } = function(kk) {
        let mk = [],
          Gk = [],
          Qk = !1;
        for (let hk of kk.selection.RM) hk.empty || (mk.push(kk.sliceDoc(hk.from, hk.to)), Gk.push(hk));
        if (!mk.length) {
          let hk = -1;
          for (let {
              from: Qk
            }
            of kk.selection.RM) {
            let ck = kk.doc.lineAt(Qk);
            ck.number > hk && (mk.push(ck.text), Gk.push({
              from: ck.from,
              to: Math.min(kk.doc.length, ck.to + 1)
            })), hk = ck.number
          }
          Qk = !0
        }
        return {
          text: CQ(kk, bm, mk.join(kk.lineBreak)),
          RM: Gk,
          linewise: Qk
        }
      }(kk.state);
      if (!Gk && !hk) return !1;
      SQ = hk ? Gk : null, "cut" != mk.type || kk.state.readOnly || kk.dispatch({
        changes: Qk,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let ck = qQ ? null : mk.clipboardData;
      return ck ? (ck.clearData(), ck.setData("text/plain", Gk), !0) : (function(kk, mk) {
        let Gk = kk.dom.parentNode;
        if (!Gk) return;
        let Qk = Gk.appendChild(document.createElement("textarea"));
        Qk.style.cssText = "position: fixed; left: -10000px; top: 10px", Qk.value = mk, Qk.focus(), Qk.selectionEnd = mk.length, Qk.selectionStart = 0, setTimeout((() => {
          Qk.remove(), kk.focus()
        }), 50)
      }(kk, Gk), !1)
    };
    const uQ = Qk.b.define();

    function DQ(kk, mk) {
      let Gk = [];
      for (let Qk of kk.facet(Om)) {
        let hk = Qk(kk, mk);
        hk && Gk.push(hk)
      }
      return Gk.length ? kk.update({
        effects: Gk,
        annotations: uQ.of(!0)
      }) : null
    }

    function aQ(kk) {
      setTimeout((() => {
        let mk = kk.hasFocus;
        if (mk != kk.inputState.notifiedFocused) {
          let Gk = DQ(kk.state, mk);
          Gk ? kk.dispatch(Gk) : kk.update([])
        }
      }), 10)
    }
    pQ.focus = kk => {
      kk.inputState.lastFocusTime = Date.now(), kk.scrollDOM.scrollTop || !kk.inputState.lastScrollTop && !kk.inputState.lastScrollLeft || (kk.scrollDOM.scrollTop = kk.inputState.lastScrollTop, kk.scrollDOM.scrollLeft = kk.inputState.lastScrollLeft), aQ(kk)
    }, pQ.blur = kk => {
      kk.observer.clearSelectionRange(), aQ(kk)
    }, pQ.compositionstart = pQ.compositionupdate = kk => {
      kk.observer.editContext || (null == kk.inputState.compositionFirstChange && (kk.inputState.compositionFirstChange = !0), kk.inputState.composing < 0 && (kk.inputState.composing = 0))
    }, pQ.compositionend = kk => {
      kk.observer.editContext || (kk.inputState.composing = -1, kk.inputState.compositionEndedAt = Date.now(), kk.inputState.compositionPendingKey = !0, kk.inputState.compositionPendingChange = kk.observer.pendingRecords().length > 0, kk.inputState.compositionFirstChange = null, Pk.chrome && Pk.android ? kk.observer.flushSoon() : kk.inputState.compositionPendingChange ? Promise.resolve().then((() => kk.observer.flush())) : setTimeout((() => {
        kk.inputState.composing < 0 && kk.docView.hasComposition && kk.update([])
      }), 50))
    }, pQ.contextmenu = kk => {
      kk.inputState.lastContextMenu = Date.now()
    }, lQ.beforeinput = (kk, mk) => {
      var Gk, Qk;
      if ("insertText" != mk.inputType && "insertCompositionText" != mk.inputType || (kk.inputState.insertingText = mk.data, kk.inputState.insertingTextAt = Date.now()), "insertReplacementText" == mk.inputType && kk.observer.editContext) {
        let Qk = null === (Gk = mk.dataTransfer) || void 0 === Gk ? void 0 : Gk.getData("text/plain"),
          hk = mk.getTargetRanges();
        if (Qk && hk.length) {
          let mk = hk[0],
            Gk = kk.posAtDOM(mk.startContainer, mk.startOffset),
            ck = kk.posAtDOM(mk.endContainer, mk.endOffset);
          return HQ(kk, {
            from: Gk,
            to: ck,
            insert: kk.state.toText(Qk)
          }, null), !0
        }
      }
      let hk;
      if (Pk.chrome && Pk.android && (hk = nQ.find((kk => kk.inputType == mk.inputType))) && (kk.observer.delayAndroidKey(hk.key, hk.keyCode), "Backspace" == hk.key || "Delete" == hk.key)) {
        let mk = (null === (Qk = window.visualViewport) || void 0 === Qk ? void 0 : Qk.height) || 0;
        setTimeout((() => {
          var Gk;
          ((null === (Gk = window.visualViewport) || void 0 === Gk ? void 0 : Gk.height) || 0) > mk + 10 && kk.hasFocus && (kk.contentDOM.blur(), kk.focus())
        }), 100)
      }
      return Pk.ios && "deleteContentForward" == mk.inputType && kk.observer.flushSoon(), Pk.safari && "insertText" == mk.inputType && kk.inputState.composing >= 0 && setTimeout((() => pQ.compositionend(kk, mk)), 20), !1
    };
    const wQ = new Set;
    const EQ = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let YQ = !1;

    function OQ() {
      YQ = !1
    }
    class KQ {
      constructor(kk) {
        this.lineWrapping = kk, this.doc = Qk.K.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(kk, mk) {
        let Gk = this.doc.lineAt(mk).number - this.doc.lineAt(kk).number + 1;
        return this.lineWrapping && (Gk += Math.max(0, Math.ceil((mk - kk - Gk * this.lineLength * .5) / this.lineLength))), this.lineHeight * Gk
      }
      heightForLine(kk) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((kk - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(kk) {
        return this.doc = kk, this
      }
      mustRefreshForWrapping(kk) {
        return EQ.indexOf(kk) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(kk) {
        let mk = !1;
        for (let Gk = 0; Gk < kk.length; Gk++) {
          let Qk = kk[Gk];
          Qk < 0 ? Gk++ : this.heightSamples[Math.floor(10 * Qk)] || (mk = !0, this.heightSamples[Math.floor(10 * Qk)] = !0)
        }
        return mk
      }
      refresh(kk, mk, Gk, Qk, hk, ck) {
        let xk = EQ.indexOf(kk) > -1,
          Hk = Math.abs(mk - this.lineHeight) > .3 || this.lineWrapping != xk || Math.abs(Gk - this.charWidth) > .1;
        if (this.lineWrapping = xk, this.lineHeight = mk, this.charWidth = Gk, this.textHeight = Qk, this.lineLength = hk, Hk) {
          this.heightSamples = {};
          for (let kk = 0; kk < ck.length; kk++) {
            let mk = ck[kk];
            mk < 0 ? kk++ : this.heightSamples[Math.floor(10 * mk)] = !0
          }
        }
        return Hk
      }
    }
    class bQ {
      constructor(kk, mk) {
        this.from = kk, this.heights = mk, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class tQ {
      constructor(kk, mk, Gk, Qk, hk) {
        this.from = kk, this.length = mk, this.top = Gk, this.height = Qk, this._content = hk
      }
      get type() {
        return "number" == typeof this._content ? uk.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof Ek ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(kk) {
        let mk = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(kk._content) ? kk._content : [kk]);
        return new tQ(this.from, this.length + kk.length, this.top, this.height + kk.height, mk)
      }
    }
    var BQ = function(kk) {
      return kk[kk.ByPos = 0] = "ByPos", kk[kk.ByHeight = 1] = "ByHeight", kk[kk.ByPosNoHeight = 2] = "ByPosNoHeight", kk
    }(BQ || (BQ = {}));
    const NQ = .001;
    class WQ {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = kk, this.height = mk, this.flags = Gk
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(kk) {
        this.flags = (kk ? 2 : 0) | -3 & this.flags
      }
      setHeight(kk) {
        this.height != kk && (Math.abs(this.height - kk) > NQ && (YQ = !0), this.height = kk)
      }
      replace(kk, mk, Gk) {
        return WQ.of(Gk)
      }
      decomposeLeft(kk, mk) {
        mk.push(this)
      }
      decomposeRight(kk, mk) {
        mk.push(this)
      }
      applyChanges(kk, mk, Gk, Qk) {
        let hk = this,
          ck = Gk.doc;
        for (let xk = Qk.length - 1; xk >= 0; xk--) {
          let {
            fromA: Hk,
            toA: Jk,
            fromB: dk,
            toB: Zk
          } = Qk[xk], jk = hk.lineAt(Hk, BQ.ByPosNoHeight, Gk.setDoc(mk), 0, 0), Mk = jk.to >= Jk ? jk : hk.lineAt(Jk, BQ.ByPosNoHeight, Gk, 0, 0);
          for (Zk += Mk.to - Jk, Jk = Mk.to; xk > 0 && jk.from <= Qk[xk - 1].toA;) Hk = Qk[xk - 1].fromA, dk = Qk[xk - 1].fromB, xk--, Hk < jk.from && (jk = hk.lineAt(Hk, BQ.ByPosNoHeight, Gk, 0, 0));
          dk += jk.from - Hk, Hk = jk.from;
          let nk = sQ.build(Gk.setDoc(ck), kk, dk, Zk);
          hk = VQ(hk, hk.replace(Hk, Jk, nk))
        }
        return hk.updateHeight(Gk, 0)
      }
      static empty() {
        return new yQ(0, 0, 0)
      }
      static of (kk) {
        if (1 == kk.length) return kk[0];
        let mk = 0,
          Gk = kk.length,
          Qk = 0,
          hk = 0;
        for (;;)
          if (mk == Gk)
            if (Qk > 2 * hk) {
              let hk = kk[mk - 1];
              hk.break ? kk.splice(--mk, 1, hk.left, null, hk.right) : kk.splice(--mk, 1, hk.left, hk.right), Gk += 1 + hk.break, Qk -= hk.size
            } else {
              if (!(hk > 2 * Qk)) break;
              {
                let mk = kk[Gk];
                mk.break ? kk.splice(Gk, 1, mk.left, null, mk.right) : kk.splice(Gk, 1, mk.left, mk.right), Gk += 2 + mk.break, hk -= mk.size
              }
            }
        else if (Qk < hk) {
          let Gk = kk[mk++];
          Gk && (Qk += Gk.size)
        } else {
          let mk = kk[--Gk];
          mk && (hk += mk.size)
        }
        let ck = 0;
        return null == kk[mk - 1] ? (ck = 1, mk--) : null == kk[mk] && (ck = 1, Gk++), new fQ(WQ.of(kk.slice(0, mk)), ck, WQ.of(kk.slice(Gk)))
      }
    }

    function VQ(kk, mk) {
      return kk == mk ? kk : (kk.constructor != mk.constructor && (YQ = !0), mk)
    }
    WQ.prototype.size = 1;
    const zQ = Dk.replace({});
    class AQ extends WQ {
      constructor(kk, mk, Gk) {
        super(kk, mk), this.deco = Gk, this.spaceAbove = 0
      }
      mainBlock(kk, mk) {
        return new tQ(mk, this.length, kk + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(kk, mk, Gk, Qk) {
        return this.spaceAbove && kk < Gk + this.spaceAbove ? new tQ(Qk, 0, Gk, this.spaceAbove, zQ) : this.mainBlock(Gk, Qk)
      }
      lineAt(kk, mk, Gk, Qk, hk) {
        let ck = this.mainBlock(Qk, hk);
        return this.spaceAbove ? this.blockAt(0, Gk, Qk, hk).join(ck) : ck
      }
      forEachLine(kk, mk, Gk, Qk, hk, ck) {
        kk <= hk + this.length && mk >= hk && ck(this.lineAt(0, BQ.ByPos, Gk, Qk, hk))
      }
      setMeasuredHeight(kk) {
        let mk = kk.heights[kk.index++];
        mk < 0 ? (this.spaceAbove = -mk, mk = kk.heights[kk.index++]) : this.spaceAbove = 0, this.setHeight(mk)
      }
      updateHeight(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gk = arguments.length > 3 ? arguments[3] : void 0;
        return Gk && Gk.from <= mk && Gk.more && this.setMeasuredHeight(Gk), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class yQ extends AQ {
      constructor(kk, mk, Gk) {
        super(kk, mk, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Gk
      }
      mainBlock(kk, mk) {
        return new tQ(mk, this.length, kk + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(kk, mk, Gk) {
        let Qk = Gk[0];
        return 1 == Gk.length && (Qk instanceof yQ || Qk instanceof FQ && 4 & Qk.flags) && Math.abs(this.length - Qk.length) < 10 ? (Qk instanceof FQ ? Qk = new yQ(Qk.length, this.height, this.spaceAbove) : Qk.height = this.height, this.outdated || (Qk.outdated = !1), Qk) : WQ.of(Gk)
      }
      updateHeight(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Qk = arguments.length > 3 ? arguments[3] : void 0;
        return Qk && Qk.from <= mk && Qk.more ? this.setMeasuredHeight(Qk) : (Gk || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, kk.heightForLine(this.length - this.collapsed)) + this.breaks * kk.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class FQ extends WQ {
      constructor(kk) {
        super(kk, 0)
      }
      heightMetrics(kk, mk) {
        let Gk, Qk = kk.doc.lineAt(mk).number,
          hk = kk.doc.lineAt(mk + this.length).number,
          ck = hk - Qk + 1,
          xk = 0;
        if (kk.lineWrapping) {
          let mk = Math.min(this.height, kk.lineHeight * ck);
          Gk = mk / ck, this.length > ck + 1 && (xk = (this.height - mk) / (this.length - ck - 1))
        } else Gk = this.height / ck;
        return {
          firstLine: Qk,
          lastLine: hk,
          perLine: Gk,
          perChar: xk
        }
      }
      blockAt(kk, mk, Gk, Qk) {
        let {
          firstLine: hk,
          lastLine: ck,
          perLine: xk,
          perChar: Hk
        } = this.heightMetrics(mk, Qk);
        if (mk.lineWrapping) {
          let hk = Qk + (kk < mk.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (kk - Gk) / this.height)) * this.length)),
            ck = mk.doc.lineAt(hk),
            Jk = xk + ck.length * Hk,
            dk = Math.max(Gk, kk - Jk / 2);
          return new tQ(ck.from, ck.length, dk, Jk, 0)
        } {
          let Qk = Math.max(0, Math.min(ck - hk, Math.floor((kk - Gk) / xk))),
            {
              from: Hk,
              length: Jk
            } = mk.doc.line(hk + Qk);
          return new tQ(Hk, Jk, Gk + xk * Qk, xk, 0)
        }
      }
      lineAt(kk, mk, Gk, Qk, hk) {
        if (mk == BQ.ByHeight) return this.blockAt(kk, Gk, Qk, hk);
        if (mk == BQ.ByPosNoHeight) {
          let {
            from: mk,
            to: Qk
          } = Gk.doc.lineAt(kk);
          return new tQ(mk, Qk - mk, 0, 0, 0)
        }
        let {
          firstLine: ck,
          perLine: xk,
          perChar: Hk
        } = this.heightMetrics(Gk, hk), Jk = Gk.doc.lineAt(kk), dk = xk + Jk.length * Hk, Zk = Jk.number - ck, jk = Qk + xk * Zk + Hk * (Jk.from - hk - Zk);
        return new tQ(Jk.from, Jk.length, Math.max(Qk, Math.min(jk, Qk + this.height - dk)), dk, 0)
      }
      forEachLine(kk, mk, Gk, Qk, hk, ck) {
        kk = Math.max(kk, hk), mk = Math.min(mk, hk + this.length);
        let {
          firstLine: xk,
          perLine: Hk,
          perChar: Jk
        } = this.heightMetrics(Gk, hk);
        for (let dk = kk, Zk = Qk; dk <= mk;) {
          let mk = Gk.doc.lineAt(dk);
          if (dk == kk) {
            let Gk = mk.number - xk;
            Zk += Hk * Gk + Jk * (kk - hk - Gk)
          }
          let Qk = Hk + Jk * mk.length;
          ck(new tQ(mk.from, mk.length, Zk, Qk, 0)), Zk += Qk, dk = mk.to + 1
        }
      }
      replace(kk, mk, Gk) {
        let Qk = this.length - mk;
        if (Qk > 0) {
          let kk = Gk[Gk.length - 1];
          kk instanceof FQ ? Gk[Gk.length - 1] = new FQ(kk.length + Qk) : Gk.push(null, new FQ(Qk - 1))
        }
        if (kk > 0) {
          let mk = Gk[0];
          mk instanceof FQ ? Gk[0] = new FQ(kk + mk.length) : Gk.unshift(new FQ(kk - 1), null)
        }
        return WQ.of(Gk)
      }
      decomposeLeft(kk, mk) {
        mk.push(new FQ(kk - 1), null)
      }
      decomposeRight(kk, mk) {
        mk.push(null, new FQ(this.length - kk - 1))
      }
      updateHeight(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Qk = arguments.length > 3 ? arguments[3] : void 0,
          hk = mk + this.length;
        if (Qk && Qk.from <= mk + this.length && Qk.more) {
          let Gk = [],
            ck = Math.max(mk, Qk.from),
            xk = -1;
          for (Qk.from > mk && Gk.push(new FQ(Qk.from - mk - 1).updateHeight(kk, mk)); ck <= hk && Qk.more;) {
            let mk = kk.doc.lineAt(ck).length;
            Gk.length && Gk.push(null);
            let hk = Qk.heights[Qk.index++],
              Hk = 0;
            hk < 0 && (Hk = -hk, hk = Qk.heights[Qk.index++]), -1 == xk ? xk = hk : Math.abs(hk - xk) >= NQ && (xk = -2);
            let Jk = new yQ(mk, hk, Hk);
            Jk.outdated = !1, Gk.push(Jk), ck += mk + 1
          }
          ck <= hk && Gk.push(null, new FQ(hk - ck).updateHeight(kk, ck));
          let Hk = WQ.of(Gk);
          return (xk < 0 || Math.abs(Hk.height - this.height) >= NQ || Math.abs(xk - this.heightMetrics(kk, mk).perLine) >= NQ) && (YQ = !0), VQ(this, Hk)
        }
        return (Gk || this.outdated) && (this.setHeight(kk.heightForGap(mk, mk + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class fQ extends WQ {
      constructor(kk, mk, Gk) {
        super(kk.length + mk + Gk.length, kk.height + Gk.height, mk | (kk.outdated || Gk.outdated ? 2 : 0)), this.left = kk, this.right = Gk, this.size = kk.size + Gk.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(kk, mk, Gk, Qk) {
        let hk = Gk + this.left.height;
        return kk < hk ? this.left.blockAt(kk, mk, Gk, Qk) : this.right.blockAt(kk, mk, hk, Qk + this.left.length + this.break)
      }
      lineAt(kk, mk, Gk, Qk, hk) {
        let ck = Qk + this.left.height,
          xk = hk + this.left.length + this.break,
          Hk = mk == BQ.ByHeight ? kk < ck : kk < xk,
          Jk = Hk ? this.left.lineAt(kk, mk, Gk, Qk, hk) : this.right.lineAt(kk, mk, Gk, ck, xk);
        if (this.break || (Hk ? Jk.to < xk : Jk.from > xk)) return Jk;
        let dk = mk == BQ.ByPosNoHeight ? BQ.ByPosNoHeight : BQ.ByPos;
        return Hk ? Jk.join(this.right.lineAt(xk, dk, Gk, ck, xk)) : this.left.lineAt(xk, dk, Gk, Qk, hk).join(Jk)
      }
      forEachLine(kk, mk, Gk, Qk, hk, ck) {
        let xk = Qk + this.left.height,
          Hk = hk + this.left.length + this.break;
        if (this.break) kk < Hk && this.left.forEachLine(kk, mk, Gk, Qk, hk, ck), mk >= Hk && this.right.forEachLine(kk, mk, Gk, xk, Hk, ck);
        else {
          let Jk = this.lineAt(Hk, BQ.ByPos, Gk, Qk, hk);
          kk < Jk.from && this.left.forEachLine(kk, Jk.from - 1, Gk, Qk, hk, ck), Jk.to >= kk && Jk.from <= mk && ck(Jk), mk > Jk.to && this.right.forEachLine(Jk.to + 1, mk, Gk, xk, Hk, ck)
        }
      }
      replace(kk, mk, Gk) {
        let Qk = this.left.length + this.break;
        if (mk < Qk) return this.balanced(this.left.replace(kk, mk, Gk), this.right);
        if (kk > this.left.length) return this.balanced(this.left, this.right.replace(kk - Qk, mk - Qk, Gk));
        let hk = [];
        kk > 0 && this.decomposeLeft(kk, hk);
        let ck = hk.length;
        for (let xk of Gk) hk.push(xk);
        if (kk > 0 && rQ(hk, ck - 1), mk < this.length) {
          let kk = hk.length;
          this.decomposeRight(mk, hk), rQ(hk, kk)
        }
        return WQ.of(hk)
      }
      decomposeLeft(kk, mk) {
        let Gk = this.left.length;
        if (kk <= Gk) return this.left.decomposeLeft(kk, mk);
        mk.push(this.left), this.break && (Gk++, kk >= Gk && mk.push(null)), kk > Gk && this.right.decomposeLeft(kk - Gk, mk)
      }
      decomposeRight(kk, mk) {
        let Gk = this.left.length,
          Qk = Gk + this.break;
        if (kk >= Qk) return this.right.decomposeRight(kk - Qk, mk);
        kk < Gk && this.left.decomposeRight(kk, mk), this.break && kk < Qk && mk.push(null), mk.push(this.right)
      }
      balanced(kk, mk) {
        return kk.size > 2 * mk.size || mk.size > 2 * kk.size ? WQ.of(this.break ? [kk, null, mk] : [kk, mk]) : (this.left = VQ(this.left, kk), this.right = VQ(this.right, mk), this.setHeight(kk.height + mk.height), this.outdated = kk.outdated || mk.outdated, this.size = kk.size + mk.size, this.length = kk.length + this.break+mk.length, this)
      }
      updateHeight(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Qk = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: hk,
            right: ck
          } = this,
          xk = mk + hk.length + this.break,
          Hk = null;
        return Qk && Qk.from <= mk + hk.length && Qk.more ? Hk = hk = hk.updateHeight(kk, mk, Gk, Qk) : hk.updateHeight(kk, mk, Gk), Qk && Qk.from <= xk + ck.length && Qk.more ? Hk = ck = ck.updateHeight(kk, xk, Gk, Qk) : ck.updateHeight(kk, xk, Gk), Hk ? this.balanced(hk, ck) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function rQ(kk, mk) {
      let Gk, Qk;
      null == kk[mk] && (Gk = kk[mk - 1]) instanceof FQ && (Qk = kk[mk + 1]) instanceof FQ && kk.splice(mk - 1, 3, new FQ(Gk.length + 1 + Qk.length))
    }
    class sQ {
      constructor(kk, mk) {
        this.pos = kk, this.oracle = mk, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = kk
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(kk, mk) {
        if (this.lineStart > -1) {
          let kk = Math.min(mk, this.lineEnd),
            Gk = this.nodes[this.nodes.length - 1];
          Gk instanceof yQ ? Gk.length += kk - this.pos : (kk > this.pos || !this.isCovered) && this.nodes.push(new yQ(kk - this.pos, -1, 0)), this.writtenTo = kk, mk > kk && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = mk
      }
      point(kk, mk, Gk) {
        if (kk < mk || Gk.heightRelevant) {
          let Qk = Gk.widget ? Gk.widget.estimatedHeight : 0,
            hk = Gk.widget ? Gk.widget.lineBreaks : 0;
          Qk < 0 && (Qk = this.oracle.lineHeight);
          let ck = mk - kk;
          Gk.block ? this.eQk(new AQ(ck, Qk, Gk)) : (ck || hk || Qk >= 5) && this.addLineDeco(Qk, hk, ck)
        } else mk > kk && this.span(kk, mk);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: kk,
          to: mk
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = kk, this.lineEnd = mk, this.writtenTo < kk && ((this.writtenTo < kk - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, kk - 1)), this.nodes.push(null)), this.pos > kk && this.nodes.push(new yQ(this.pos - kk, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(kk, mk) {
        let Gk = new FQ(mk - kk);
        return this.oracle.doc.lineAt(kk).to == mk && (Gk.flags |= 4), Gk
      }
      ensureLine() {
        this.enterLine();
        let kk = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (kk instanceof yQ) return kk;
        let mk = new yQ(0, -1, 0);
        return this.nodes.push(mk), mk
      }
      eQk(kk) {
        this.enterLine();
        let mk = kk.deco;
        mk && mk.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(kk), this.writtenTo = this.pos = this.pos + kk.length, mk && mk.endSide > 0 && (this.covering = kk)
      }
      addLineDeco(kk, mk, Gk) {
        let Qk = this.ensureLine();
        Qk.length += Gk, Qk.collapsed += Gk, Qk.widgetHeight = Math.max(Qk.widgetHeight, kk), Qk.breaks += mk, this.writtenTo = this.pos = this.pos + Gk
      }
      finish(kk) {
        let mk = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || mk instanceof yQ || this.isCovered ? (this.writtenTo < this.pos || null == mk) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new yQ(0, -1, 0));
        let Gk = kk;
        for (let Qk of this.nodes) Qk instanceof yQ && Qk.updateHeight(this.oracle, Gk), Gk += Qk ? Qk.length : 1;
        return this.nodes
      }
      static build(kk, mk, Gk, hk) {
        let ck = new sQ(Gk, kk);
        return Qk.w.spans(mk, Gk, hk, ck, 0), ck.finish(Gk)
      }
    }
    class kh {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(kk, mk, Gk, Qk) {
        (kk < mk || Gk && Gk.heightRelevant || Qk && Qk.heightRelevant) && Ok(kk, mk, this.changes, 5)
      }
    }

    function mh(kk, mk) {
      let Gk = kk.getBoundingClientRect(),
        Qk = kk.ownerDocument,
        hk = Qk.defaultView || window,
        ck = Math.max(0, Gk.left),
        xk = Math.min(hk.innerWidth, Gk.right),
        Hk = Math.max(0, Gk.top),
        Jk = Math.min(hk.innerHeight, Gk.bottom);
      for (let dk = kk.parentNode; dk && dk != Qk.body;)
        if (1 == dk.nodeType) {
          let mk = dk,
            Gk = window.getComputedStyle(mk);
          if ((mk.scrollHeight > mk.clientHeight || mk.scrollWidth > mk.clientWidth) && "visible" != Gk.overflow) {
            let Gk = mk.getBoundingClientRect();
            ck = Math.max(ck, Gk.left), xk = Math.min(xk, Gk.right), Hk = Math.max(Hk, Gk.top), Jk = Math.min(dk == kk.parentNode ? hk.innerHeight : Jk, Gk.bottom)
          }
          dk = "absolute" == Gk.position || "fixed" == Gk.position ? mk.offsetParent : mk.parentNode
        } else {
          if (11 != dk.nodeType) break;
          dk = dk.host
        } return {
        left: ck - Gk.left,
        right: Math.max(ck, xk) - Gk.left,
        top: Hk - (Gk.top + mk),
        bottom: Math.max(Hk, Jk) - (Gk.top + mk)
      }
    }

    function Gh(kk, mk) {
      let Gk = kk.getBoundingClientRect();
      return {
        left: 0,
        right: Gk.right - Gk.left,
        top: mk,
        bottom: Gk.bottom - (Gk.top + mk)
      }
    }
    class Qh {
      constructor(kk, mk, Gk, Qk) {
        this.from = kk, this.to = mk, this.size = Gk, this.displaySize = Qk
      }
      static same(kk, mk) {
        if (kk.length != mk.length) return !1;
        for (let Gk = 0; Gk < kk.length; Gk++) {
          let Qk = kk[Gk],
            hk = mk[Gk];
          if (Qk.from != hk.from || Qk.to != hk.to || Qk.size != hk.size) return !1
        }
        return !0
      }
      draw(kk, mk) {
        return Dk.replace({
          widget: new hh(this.displaySize * (mk ? kk.scaleY : kk.scaleX), mk)
        }).range(this.from, this.to)
      }
    }
    class hh extends Sk {
      constructor(kk, mk) {
        super(), this.size = kk, this.vertical = mk
      }
      eq(kk) {
        return kk.size == this.size && kk.vertical == this.vertical
      }
      toDOM() {
        let kk = document.createElement("div");
        return this.vertical ? kk.style.height = this.size + "px" : (kk.style.width = this.size + "px", kk.style.height = "2px", kk.style.display = "inline-block"), kk
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class ch {
      constructor(kk, mk) {
        this.view = kk, this.state = mk, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = dh, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Zm.LTR, this.mGk = [], this.mustEnforceCursorAssoc = !1;
        let Gk = mk.facet(mG).some((kk => "function" != typeof kk && "cm-lineWrapping" == kk.class));
        this.heightOracle = new KQ(Gk), this.stateDeco = Zh(mk), this.heightMap = WQ.empty().applyChanges(this.stateDeco, Qk.K.empty, this.heightOracle.setDoc(mk.doc), [new jG(0, 0, 0, mk.doc.length)]);
        for (let Qk = 0; Qk < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); Qk++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Dk.set(this.lineGaps.map((kk => kk.draw(this, !1)))), this.scrollParent = kk.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let kk = [this.viewport],
          {
            main: mk
          } = this.state.selection;
        for (let Gk = 0; Gk <= 1; Gk++) {
          let Qk = Gk ? mk.head : mk.anchor;
          if (!kk.some((kk => {
              let {
                from: mk,
                to: Gk
              } = kk;
              return Qk >= mk && Qk <= Gk
            }))) {
            let {
              from: mk,
              to: Gk
            } = this.lineBlockAt(Qk);
            kk.push(new xh(mk, Gk))
          }
        }
        return this.viewports = kk.sort(((kk, mk) => kk.from - mk.from)), this.updateScaler()
      }
      updateScaler() {
        let kk = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? dh : new jh(this.heightOracle, this.heightMap, this.viewports), kk.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (kk => {
          this.viewportLines.push(Mh(kk, this.scaler))
        }))
      }
      update(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = kk.state;
        let Gk = this.stateDeco;
        this.stateDeco = Zh(this.state);
        let hk = kk.changedRanges,
          ck = jG.extendWithRanges(hk, function(kk, mk, Gk) {
            let hk = new kh;
            return Qk.w.compare(kk, mk, Gk, hk, 0), hk.changes
          }(Gk, this.stateDeco, kk ? kk.changes : Qk.ChangeSet.empty(this.state.doc.length))),
          xk = this.heightMap.height,
          Hk = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        OQ(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, kk.startState.doc, this.heightOracle.setDoc(this.state.doc), ck), (this.heightMap.height != xk || YQ) && (kk.flags |= 2), Hk ? (this.scrollAnchorPos = kk.changes.mapPos(Hk.from, -1), this.scrollAnchorHeight = Hk.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = xk);
        let Jk = ck.length ? this.mapViewport(this.viewport, kk.changes) : this.viewport;
        (mk && (mk.range.head < Jk.from || mk.range.head > Jk.to) || !this.viewportIsAppropriate(Jk)) && (Jk = this.getViewport(0, mk));
        let dk = Jk.from != this.viewport.from || Jk.to != this.viewport.to;
        this.viewport = Jk, kk.flags |= this.updateForViewport(), (dk || !kk.changes.empty || 2 & kk.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, kk.changes))), kk.flags |= this.computeVisibleRanges(kk.changes), mk && (this.scrollTarget = mk), !this.mustEnforceCursorAssoc && (kk.selectionSet || kk.focusChanged) && kk.view.lineWrapping && kk.state.selection.main.empty && kk.state.selection.main.assoc && !kk.state.facet(Bm) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: kk
        } = this, mk = kk.contentDOM, Gk = window.getComputedStyle(mk), hk = this.heightOracle, ck = Gk.whiteSpace;
        this.defaultTextDirection = "rtl" == Gk.direction ? Zm.RTL : Zm.LTR;
        let xk = this.heightOracle.mustRefreshForWrapping(ck) || "refresh" === this.mustMeasureContent,
          Hk = mk.getBoundingClientRect(),
          Jk = xk || this.mustMeasureContent || this.contentDOMHeight != Hk.height;
        this.contentDOMHeight = Hk.height, this.mustMeasureContent = !1;
        let dk = 0,
          Zk = 0;
        if (Hk.width && Hk.height) {
          let {
            scaleX: kk,
            scaleY: Gk
          } = rk(mk, Hk);
          (kk > .005 && Math.abs(this.scaleX - kk) > .005 || Gk > .005 && Math.abs(this.scaleY - Gk) > .005) && (this.scaleX = kk, this.scaleY = Gk, dk |= 16, xk = Jk = !0)
        }
        let jk = (parseInt(Gk.paddingTop) || 0) * this.scaleY,
          Mk = (parseInt(Gk.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == jk && this.paddingBottom == Mk || (this.paddingTop = jk, this.paddingBottom = Mk, dk |= 18), this.editorWidth != kk.scrollDOM.clientWidth && (hk.lineWrapping && (Jk = !0), this.editorWidth = kk.scrollDOM.clientWidth, dk |= 16);
        let nk = sk(this.view.contentDOM, !1).y;
        nk != this.scrollParent && (this.scrollParent = nk, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let ek = this.getScrollOffset();
        this.scrollOffset != ek && (this.scrollAnchorHeight = -1, this.scrollOffset = ek), this.scrolledToBottom = xm(this.scrollParent || kk.win);
        let Xk = (this.printing ? Gh : mh)(mk, this.paddingTop),
          Uk = Xk.top - this.pixelViewport.top,
          gk = Xk.bottom - this.pixelViewport.bottom;
        this.pixelViewport = Xk;
        let lk = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (lk != this.inView && (this.inView = lk, lk && (Jk = !0)), !this.inView && !this.scrollTarget && ! function(kk) {
            let mk = kk.getBoundingClientRect(),
              Gk = kk.ownerDocument.defaultView || window;
            return mk.left < Gk.innerWidth && mk.right > 0 && mk.top < Gk.innerHeight && mk.bottom > 0
          }(kk.dom)) return 0;
        let pk = Hk.width;
        if (this.contentDOMWidth == pk && this.editorHeight == kk.scrollDOM.clientHeight || (this.contentDOMWidth = Hk.width, this.editorHeight = kk.scrollDOM.clientHeight, dk |= 16), Jk) {
          let mk = kk.docView.measureVisibleLineHeights(this.viewport);
          if (hk.mustRefreshForHeights(mk) && (xk = !0), xk || hk.lineWrapping && Math.abs(pk - this.contentDOMWidth) > hk.charWidth) {
            let {
              lineHeight: Gk,
              charWidth: Qk,
              textHeight: Hk
            } = kk.docView.measureTextSize();
            xk = Gk > 0 && hk.refresh(ck, Gk, Qk, Hk, Math.max(5, pk / Qk), mk), xk && (kk.docView.minWidth = 0, dk |= 16)
          }
          Uk > 0 && gk > 0 ? Zk = Math.max(Uk, gk) : Uk < 0 && gk < 0 && (Zk = Math.min(Uk, gk)), OQ();
          for (let Gk of this.viewports) {
            let ck = Gk.from == this.viewport.from ? mk : kk.docView.measureVisibleLineHeights(Gk);
            this.heightMap = (xk ? WQ.empty().applyChanges(this.stateDeco, Qk.K.empty, this.heightOracle, [new jG(0, 0, 0, kk.state.doc.length)]) : this.heightMap).updateHeight(hk, 0, xk, new bQ(Gk.from, ck))
          }
          YQ && (dk |= 2)
        }
        let qk = !this.viewportIsAppropriate(this.viewport, Zk) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return qk && (2 & dk && (dk |= this.updateScaler()), this.viewport = this.getViewport(Zk, this.scrollTarget), dk |= this.updateForViewport()), (2 & dk || qk) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(xk ? [] : this.lineGaps, kk)), dk |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, kk.docView.enforceCursorAssoc()), dk
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(kk, mk) {
        let Gk = .5 - Math.max(-.5, Math.min(.5, kk / 1e3 / 2)),
          Qk = this.heightMap,
          hk = this.heightOracle,
          {
            visibleTop: ck,
            visibleBottom: xk
          } = this,
          Hk = new xh(Qk.lineAt(ck - 1e3 * Gk, BQ.ByHeight, hk, 0, 0).from, Qk.lineAt(xk + 1e3 * (1 - Gk), BQ.ByHeight, hk, 0, 0).to);
        if (mk) {
          let {
            head: kk
          } = mk.range;
          if (kk < Hk.from || kk > Hk.to) {
            let Gk, ck = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              xk = Qk.lineAt(kk, BQ.ByPos, hk, 0, 0);
            Gk = "center" == mk.y ? (xk.top + xk.bottom) / 2 - ck / 2 : "start" == mk.y || "nearest" == mk.y && kk < Hk.from ? xk.top : xk.bottom - ck, Hk = new xh(Qk.lineAt(Gk - 500, BQ.ByHeight, hk, 0, 0).from, Qk.lineAt(Gk + ck + 500, BQ.ByHeight, hk, 0, 0).to)
          }
        }
        return Hk
      }
      mapViewport(kk, mk) {
        let Gk = mk.mapPos(kk.from, -1),
          Qk = mk.mapPos(kk.to, 1);
        return new xh(this.heightMap.lineAt(Gk, BQ.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Qk, BQ.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(kk) {
        let {
          from: mk,
          to: Gk
        } = kk, Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: hk
        } = this.heightMap.lineAt(mk, BQ.ByPos, this.heightOracle, 0, 0), {
          bottom: ck
        } = this.heightMap.lineAt(Gk, BQ.ByPos, this.heightOracle, 0, 0), {
          visibleTop: xk,
          visibleBottom: Hk
        } = this;
        return (0 == mk || hk <= xk - Math.max(10, Math.min(-Qk, 250))) && (Gk == this.state.doc.length || ck >= Hk + Math.max(10, Math.min(Qk, 250))) && hk > xk - 2e3 && ck < Hk + 2e3
      }
      mapLineGaps(kk, mk) {
        if (!kk.length || mk.empty) return kk;
        let Gk = [];
        for (let Qk of kk) mk.touchesRange(Qk.from, Qk.to) || Gk.push(new Qh(mk.mapPos(Qk.from), mk.mapPos(Qk.to), Qk.size, Qk.displaySize));
        return Gk
      }
      ensureLineGaps(kk, mk) {
        let Gk = this.heightOracle.lineWrapping,
          hk = Gk ? 1e4 : 2e3,
          ck = hk >> 1,
          xk = hk << 1;
        if (this.defaultTextDirection != Zm.LTR && !Gk) return [];
        let Hk = [],
          Jk = (hk, xk, dk, Zk) => {
            if (xk - hk < ck) return;
            let jk = this.state.selection.main,
              Mk = [jk.from];
            jk.empty || Mk.push(jk.to);
            for (let kk of Mk)
              if (kk > hk && kk < xk) return Jk(hk, kk - 10, dk, Zk), void Jk(kk + 10, xk, dk, Zk);
            let nk = function(kk, mk) {
              for (let Gk of kk)
                if (mk(Gk)) return Gk;
              return
            }(kk, (kk => kk.from >= dk.from && kk.to <= dk.to && Math.abs(kk.from - hk) < ck && Math.abs(kk.to - xk) < ck && !Mk.some((mk => kk.from < mk && kk.to > mk))));
            if (!nk) {
              if (xk < dk.to && mk && Gk && mk.mGk.some((kk => kk.from <= xk && kk.to >= xk))) {
                let kk = mk.moveToLineBoundary(Qk.k.cursor(xk), !1, !0).head;
                kk > hk && (xk = kk)
              }
              let kk = this.gapSize(dk, hk, xk, Zk);
              nk = new Qh(hk, xk, kk, Gk || kk < 2e6 ? kk : 2e6)
            }
            Hk.push(nk)
          },
          dk = mk => {
            if (mk.length < xk || mk.type != uk.Text) return;
            let ck = function(kk, mk, Gk) {
              let hk = [],
                ck = kk,
                xk = 0;
              Qk.w.spans(Gk, kk, mk, {
                span() {},
                point(kk, mk) {
                  kk > ck && (hk.push({
                    from: ck,
                    to: kk
                  }), xk += kk - ck), ck = mk
                }
              }, 20), ck < mk && (hk.push({
                from: ck,
                to: mk
              }), xk += mk - ck);
              return {
                total: xk,
                RM: hk
              }
            }(mk.from, mk.to, this.stateDeco);
            if (ck.total < xk) return;
            let Hk, dk, Zk = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Gk) {
              let kk, Gk, Qk = hk / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != Zk) {
                let hk = Jh(ck, Zk),
                  xk = ((this.visibleBottom - this.visibleTop) / 2 + Qk) / mk.height;
                kk = hk - xk, Gk = hk + xk
              } else kk = (this.visibleTop - mk.top - Qk) / mk.height, Gk = (this.visibleBottom - mk.top + Qk) / mk.height;
              Hk = Hh(ck, kk), dk = Hh(ck, Gk)
            } else {
              let Gk = ck.total * this.heightOracle.charWidth,
                Qk = hk * this.heightOracle.charWidth,
                xk = 0;
              if (Gk > 2e6)
                for (let hk of kk) hk.from >= mk.from && hk.from < mk.to && hk.size != hk.displaySize && hk.from * this.heightOracle.charWidth + xk < this.pixelViewport.left && (xk = hk.size - hk.displaySize);
              let Jk, jk, Mk = this.pixelViewport.left + xk,
                nk = this.pixelViewport.right + xk;
              if (null != Zk) {
                let kk = Jh(ck, Zk),
                  mk = ((nk - Mk) / 2 + Qk) / Gk;
                Jk = kk - mk, jk = kk + mk
              } else Jk = (Mk - Qk) / Gk, jk = (nk + Qk) / Gk;
              Hk = Hh(ck, Jk), dk = Hh(ck, jk)
            }
            Hk > mk.from && Jk(mk.from, Hk, mk, ck), dk < mk.to && Jk(dk, mk.to, mk, ck)
          };
        for (let Qk of this.viewportLines) Array.isArray(Qk.type) ? Qk.type.forEach(dk) : dk(Qk);
        return Hk
      }
      gapSize(kk, mk, Gk, Qk) {
        let hk = Jh(Qk, Gk) - Jh(Qk, mk);
        return this.heightOracle.lineWrapping ? kk.height * hk : Qk.total * this.heightOracle.charWidth * hk
      }
      updateLineGaps(kk) {
        Qh.same(kk, this.lineGaps) || (this.lineGaps = kk, this.lineGapDeco = Dk.set(kk.map((kk => kk.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(kk) {
        let mk = this.stateDeco;
        this.lineGaps.length && (mk = mk.concat(this.lineGapDeco));
        let Gk = [];
        Qk.w.spans(mk, this.viewport.from, this.viewport.to, {
          span(kk, mk) {
            Gk.push({
              from: kk,
              to: mk
            })
          },
          point() {}
        }, 20);
        let hk = 0;
        if (Gk.length != this.mGk.length) hk = 12;
        else
          for (let Qk = 0; Qk < Gk.length && !(8 & hk); Qk++) {
            let mk = this.mGk[Qk],
              ck = Gk[Qk];
            mk.from == ck.from && mk.to == ck.to || (hk |= 4, kk && kk.mapPos(mk.from, -1) == ck.from && kk.mapPos(mk.to, 1) == ck.to || (hk |= 8))
          }
        return this.mGk = Gk, hk
      }
      lineBlockAt(kk) {
        return kk >= this.viewport.from && kk <= this.viewport.to && this.viewportLines.find((mk => mk.from <= kk && mk.to >= kk)) || Mh(this.heightMap.lineAt(kk, BQ.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(kk) {
        return kk >= this.viewportLines[0].top && kk <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((mk => mk.top <= kk && mk.bottom >= kk)) || Mh(this.heightMap.lineAt(this.scaler.fromDOM(kk), BQ.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(kk) {
        let mk = this.lineBlockAtHeight(kk + 8);
        return mk.from >= this.viewport.from || this.viewportLines[0].top - kk > 200 ? mk : this.viewportLines[0]
      }
      elementAtHeight(kk) {
        return Mh(this.heightMap.blockAt(this.scaler.fromDOM(kk), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class xh {
      constructor(kk, mk) {
        this.from = kk, this.to = mk
      }
    }

    function Hh(kk, mk) {
      let {
        total: Gk,
        RM: Qk
      } = kk;
      if (mk <= 0) return Qk[0].from;
      if (mk >= 1) return Qk[Qk.length - 1].to;
      let hk = Math.floor(Gk * mk);
      for (let ck = 0;; ck++) {
        let {
          from: kk,
          to: mk
        } = Qk[ck], Gk = mk - kk;
        if (hk <= Gk) return kk + hk;
        hk -= Gk
      }
    }

    function Jh(kk, mk) {
      let Gk = 0;
      for (let {
          from: Qk,
          to: hk
        }
        of kk.RM) {
        if (mk <= hk) {
          Gk += mk - Qk;
          break
        }
        Gk += hk - Qk
      }
      return Gk / kk.total
    }
    const dh = {
      toDOM: kk => kk,
      fromDOM: kk => kk,
      scale: 1,
      eq(kk) {
        return kk == this
      }
    };

    function Zh(kk) {
      let mk = kk.facet(GG).filter((kk => "function" != typeof kk)),
        Gk = kk.facet(hG).filter((kk => "function" != typeof kk));
      return Gk.length && mk.push(Qk.w.join(Gk)), mk
    }
    class jh {
      constructor(kk, mk, Gk) {
        let Qk = 0,
          hk = 0,
          ck = 0;
        this.viewports = Gk.map((Gk => {
          let {
            from: hk,
            to: ck
          } = Gk, xk = mk.lineAt(hk, BQ.ByPos, kk, 0, 0).top, Hk = mk.lineAt(ck, BQ.ByPos, kk, 0, 0).bottom;
          return Qk += Hk - xk, {
            from: hk,
            to: ck,
            top: xk,
            bottom: Hk,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - Qk) / (mk.height - Qk);
        for (let xk of this.viewports) xk.domTop = ck + (xk.top - hk) * this.scale, ck = xk.domBottom = xk.domTop + (xk.bottom - xk.top), hk = xk.bottom
      }
      toDOM(kk) {
        for (let mk = 0, Gk = 0, Qk = 0;; mk++) {
          let hk = mk < this.viewports.length ? this.viewports[mk] : null;
          if (!hk || kk < hk.top) return Qk + (kk - Gk) * this.scale;
          if (kk <= hk.bottom) return hk.domTop + (kk - hk.top);
          Gk = hk.bottom, Qk = hk.domBottom
        }
      }
      fromDOM(kk) {
        for (let mk = 0, Gk = 0, Qk = 0;; mk++) {
          let hk = mk < this.viewports.length ? this.viewports[mk] : null;
          if (!hk || kk < hk.domTop) return Gk + (kk - Qk) / this.scale;
          if (kk <= hk.domBottom) return hk.top + (kk - hk.domTop);
          Gk = hk.bottom, Qk = hk.domBottom
        }
      }
      eq(kk) {
        return kk instanceof jh && (this.scale == kk.scale && this.viewports.length == kk.viewports.length && this.viewports.every(((mk, Gk) => mk.from == kk.viewports[Gk].from && mk.to == kk.viewports[Gk].to)))
      }
    }

    function Mh(kk, mk) {
      if (1 == mk.scale) return kk;
      let Gk = mk.toDOM(kk.top),
        Qk = mk.toDOM(kk.bottom);
      return new tQ(kk.from, kk.length, Gk, Qk - Gk, Array.isArray(kk._content) ? kk._content.map((kk => Mh(kk, mk))) : kk._content)
    }
    const nh = Qk.o.define({
        combine: kk => kk.join(" ")
      }),
      eh = Qk.o.define({
        combine: kk => kk.indexOf(!0) > -1
      }),
      Xh = hk.d.newName(),
      Uh = hk.d.newName(),
      gh = hk.d.newName(),
      lh = {
        "&light": "." + Uh,
        "&dark": "." + gh
      };

    function ph(kk, mk, Gk) {
      return new hk.d(mk, {
        finish: mk => /&/.test(mk) ? mk.replace(/&\w*/, (mk => {
          if ("&" == mk) return kk;
          if (!Gk || !Gk[mk]) throw new RangeError(`Unsupported selector: ${mk}`);
          return Gk[mk]
        })) : kk + " " + mk
      })
    }
    const qh = ph("." + Xh, {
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
      }, lh),
      Ch = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      oh = Pk.ie && Pk.ie_version <= 11;
    class Rh {
      constructor(kk) {
        this.view = kk, this.active = !1, this.editContext = null, this.selectionRange = new km, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = kk.contentDOM, this.observer = new MutationObserver((mk => {
          for (let kk of mk) this.queue.push(kk);
          (Pk.ie && Pk.ie_version <= 11 || Pk.ios && kk.composing) && mk.some((kk => "childList" == kk.type && kk.removedNodes.length || "characterData" == kk.type && kk.oldValue.length > kk.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !Pk.android || !1 === kk.constructor.EDIT_CONTEXT || Pk.chrome && Pk.chrome_version < 126 || (this.editContext = new ih(kk), kk.state.facet(ym) && (kk.contentDOM.editContext = this.editContext.editContext)), oh && (this.onCharData = kk => {
          this.queue.push({
            target: kk.target,
            type: "characterData",
            oldValue: kk.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.Aq = this.Aq.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var kk;
          (null === (kk = this.view.docView) || void 0 === kk ? void 0 : kk.lastUpdate) < Date.now() - 75 && this.Aq()
        })), this.resizeScroll.observe(kk.scrollDOM)), this.addWindowListeners(this.win = kk.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((kk => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), kk.length > 0 && kk[kk.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((kk => {
          kk.length > 0 && kk[kk.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(kk) {
        this.view.inputState.runHandlers("scroll", kk), this.intersecting && this.view.measure()
      }
      onScroll(kk) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(kk)
      }
      Aq() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(kk) {
        ("change" != kk.type && kk.type || kk.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(kk) {
        if (this.gapIntersection && (kk.length != this.gaps.length || this.gaps.some(((mk, Gk) => mk != kk[Gk])))) {
          this.gapIntersection.disconnect();
          for (let mk of kk) this.gapIntersection.observe(mk);
          this.gaps = kk
        }
      }
      onSelectionChange(kk) {
        let mk = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Gk
        } = this, Qk = this.selectionRange;
        if (Gk.state.facet(ym) ? Gk.root.activeElement != this.dom : !Bk(this.dom, Qk)) return;
        let hk = Qk.anchorNode && Gk.docView.tile.nearest(Qk.anchorNode);
        hk && hk.isWidget() && hk.widget.ignoreEvent(kk) ? mk || (this.selectionChanged = !1) : (Pk.ie && Pk.ie_version <= 11 || Pk.android && Pk.chrome) && !Gk.state.selection.main.empty && Qk.focusNode && Wk(Qk.focusNode, Qk.focusOffset, Qk.anchorNode, Qk.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: kk
        } = this, mk = bk(kk.root);
        if (!mk) return !1;
        let Gk = Pk.safari && 11 == kk.root.nodeType && kk.root.activeElement == this.dom && function(kk, mk) {
          if (mk.getComposedRanges) {
            let Gk = mk.getComposedRanges(kk.root)[0];
            if (Gk) return Lh(kk, Gk)
          }
          let Gk = null;

          function Qk(kk) {
            kk.preventDefault(), kk.stopImmediatePropagation(), Gk = kk.getTargetRanges()[0]
          }
          return kk.contentDOM.addEventListener("beforeinput", Qk, !0), kk.dom.ownerDocument.execCommand("indent"), kk.contentDOM.removeEventListener("beforeinput", Qk, !0), Gk ? Lh(kk, Gk) : null
        }(this.view, mk) || mk;
        if (!Gk || this.selectionRange.eq(Gk)) return !1;
        let Qk = Bk(this.dom, Gk);
        return Qk && !this.selectionChanged && kk.inputState.lastFocusTime > Date.now() - 200 && kk.inputState.lastTouchTime < Date.now() - 300 && function(kk, mk) {
          let Gk = mk.focusNode,
            Qk = mk.focusOffset;
          if (!Gk || mk.anchorNode != Gk || mk.anchorOffset != Qk) return !1;
          for (Qk = Math.min(Qk, yk(Gk));;)
            if (Qk) {
              if (1 != Gk.nodeType) return !1;
              let kk = Gk.childNodes[Qk - 1];
              "false" == kk.contentEditable ? Qk-- : (Gk = kk, Qk = yk(Gk))
            } else {
              if (Gk == kk) return !0;
              Qk = Vk(Gk), Gk = Gk.parentNode
            }
        }(this.dom, Gk) ? (this.view.inputState.lastFocusTime = 0, kk.docView.updateSelection(), !1) : (this.selectionRange.setRange(Gk), Qk && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(kk, mk) {
        this.selectionRange.set(kk.node, kk.offset, mk.node, mk.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let kk = 0,
          mk = null;
        for (let Gk = this.dom; Gk;)
          if (1 == Gk.nodeType) !mk && kk < this.scrollTargets.length && this.scrollTargets[kk] == Gk ? kk++ : mk || (mk = this.scrollTargets.slice(0, kk)), mk && mk.push(Gk), Gk = Gk.assignedSlot || Gk.parentNode;
          else {
            if (11 != Gk.nodeType) break;
            Gk = Gk.host
          } if (kk < this.scrollTargets.length && !mk && (mk = this.scrollTargets.slice(0, kk)), mk) {
          for (let kk of this.scrollTargets) kk.removeEventListener("scroll", this.onScroll);
          for (let kk of this.scrollTargets = mk) kk.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(kk) {
        if (!this.active) return kk();
        try {
          return this.stop(), kk()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, Ch), oh && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), oh && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(kk, mk) {
        var Gk;
        if (!this.delayedAndroidKey) {
          let kk = () => {
            let kk = this.delayedAndroidKey;
            if (kk) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = kk.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && kk.force && cm(this.dom, kk.key, kk.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(kk)
        }
        this.delayedAndroidKey && "Enter" != kk || (this.delayedAndroidKey = {
          key: kk,
          keyCode: mk,
          force: this.lastChange < Date.now() - 50 || !!(null === (Gk = this.delayedAndroidKey) || void 0 === Gk ? void 0 : Gk.force)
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
        for (let kk of this.observer.takeRecords()) this.queue.push(kk);
        return this.queue
      }
      processRecords() {
        let kk = this.pendingRecords();
        kk.length && (this.queue = []);
        let mk = -1,
          Gk = -1,
          Qk = !1;
        for (let hk of kk) {
          let kk = this.readMutation(hk);
          kk && (kk.typeOver && (Qk = !0), -1 == mk ? ({
            from: mk,
            to: Gk
          } = kk) : (mk = Math.min(kk.from, mk), Gk = Math.max(kk.to, Gk)))
        }
        return {
          from: mk,
          to: Gk,
          typeOver: Qk
        }
      }
      readChange() {
        let {
          from: kk,
          to: mk,
          typeOver: Gk
        } = this.processRecords(), Qk = this.selectionChanged && Bk(this.dom, this.selectionRange);
        if (kk < 0 && !Qk) return null;
        kk > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let hk = new hQ(this.view, kk, mk, Gk);
        return this.view.docView.domChanged = {
          newSel: hk.newSel ? hk.newSel.main : null
        }, hk
      }
      flush() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        kk && this.readSelectionRange();
        let mk = this.readChange();
        if (!mk) return this.view.requestMeasure(), !1;
        let Gk = this.view.state,
          Qk = xQ(this.view, mk);
        return this.view.state == Gk && (mk.domChanged || mk.newSel && !dQ(this.view.state.selection, mk.newSel.main)) && this.view.update([]), Qk
      }
      readMutation(kk) {
        let mk = this.view.docView.tile.nearest(kk.target);
        if (!mk || mk.isWidget()) return null;
        if (mk.markDirty("attributes" == kk.type), "childList" == kk.type) {
          let Gk = Ph(mk, kk.previousSibling || kk.target.previousSibling, -1),
            Qk = Ph(mk, kk.nextSibling || kk.target.nextSibling, 1);
          return {
            from: Gk ? mk.posAfter(Gk) : mk.posAtStart,
            to: Qk ? mk.posBefore(Qk) : mk.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == kk.type ? {
          from: mk.posAtStart,
          to: mk.posAtEnd,
          typeOver: kk.target.nodeValue == kk.oldValue
        } : null
      }
      setWindow(kk) {
        kk != this.win && (this.removeWindowListeners(this.win), this.win = kk, this.addWindowListeners(this.win))
      }
      addWindowListeners(kk) {
        kk.addEventListener("resize", this.Aq), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : kk.addEventListener("beforeprint", this.onPrint), kk.addEventListener("scroll", this.onScroll), kk.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(kk) {
        kk.removeEventListener("scroll", this.onScroll), kk.removeEventListener("resize", this.Aq), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : kk.removeEventListener("beforeprint", this.onPrint), kk.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(kk) {
        this.editContext && (this.editContext.update(kk), kk.startState.facet(ym) != kk.state.facet(ym) && (kk.view.contentDOM.editContext = kk.state.facet(ym) ? this.editContext.editContext : null))
      }
      destroy() {
        var kk, mk, Gk;
        this.stop(), null === (kk = this.intersection) || void 0 === kk || kk.disconnect(), null === (mk = this.gapIntersection) || void 0 === mk || mk.disconnect(), null === (Gk = this.resizeScroll) || void 0 === Gk || Gk.disconnect();
        for (let Qk of this.scrollTargets) Qk.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Ph(kk, mk, Gk) {
      for (; mk;) {
        let Qk = eG.get(mk);
        if (Qk && Qk.parent == kk) return Qk;
        let hk = mk.parentNode;
        mk = hk != kk.dom ? hk : Gk > 0 ? mk.nextSibling : mk.previousSibling
      }
      return null
    }

    function Lh(kk, mk) {
      let Gk = mk.startContainer,
        Qk = mk.startOffset,
        hk = mk.endContainer,
        ck = mk.endOffset,
        xk = kk.docView.domAtPos(kk.state.selection.main.anchor, 1);
      return Wk(xk.node, xk.offset, hk, ck) && ([Gk, Qk, hk, ck] = [hk, ck, Gk, Qk]), {
        anchorNode: Gk,
        anchorOffset: Qk,
        focusNode: hk,
        focusOffset: ck
      }
    }
    class ih {
      constructor(kk) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(kk.state);
        let mk = this.editContext = new window.EditContext({
          text: kk.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, kk.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(kk.state.selection.main.head)
        });
        this.handlers.textupdate = Gk => {
          let hk = kk.state.selection.main,
            {
              anchor: ck,
              head: xk
            } = hk,
            Hk = this.toEditorPos(Gk.updateRangeStart),
            Jk = this.toEditorPos(Gk.updateRangeEnd);
          kk.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Gk.updateRangeStart,
            editorBase: Hk,
            drifted: !1
          });
          let dk = Jk - Hk > Gk.text.length;
          Hk == this.from && ck < this.from ? Hk = ck : Jk == this.to && ck > this.to && (Jk = ck);
          let Zk = JQ(kk.state.sliceDoc(Hk, Jk), Gk.text, (dk ? hk.from : hk.to) - Hk, dk ? "end" : null);
          if (!Zk) {
            let mk = Qk.k.single(this.toEditorPos(Gk.selectionStart), this.toEditorPos(Gk.selectionEnd));
            return void(dQ(mk, hk) || kk.dispatch({
              selection: mk,
              userEvent: "select"
            }))
          }
          let jk = {
            from: Zk.from + Hk,
            to: Zk.toA + Hk,
            insert: Qk.K.of(Gk.text.slice(Zk.from, Zk.toB).split("\n"))
          };
          if ((Pk.mac || Pk.android) && jk.from == xk - 1 && /^\. ?$/.test(Gk.text) && "off" == kk.contentDOM.getAttribute("autocorrect") && (jk = {
              from: Hk,
              to: Jk,
              insert: Qk.K.of([Gk.text.replace(".", " ")])
            }), this.pendingContextChange = jk, !kk.state.readOnly) {
            let mk = this.to - this.from + (jk.to - jk.from + jk.insert.length);
            HQ(kk, jk, Qk.k.single(this.toEditorPos(Gk.selectionStart, mk), this.toEditorPos(Gk.selectionEnd, mk)))
          }
          this.pendingContextChange && (this.revertPending(kk.state), this.setSelection(kk.state)), jk.from < jk.to && !jk.insert.length && kk.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(mk.text.slice(Math.max(0, Gk.updateRangeStart - 1), Math.min(mk.text.length, Gk.updateRangeStart + 1))) && this.handlers.compositionend(Gk)
        }, this.handlers.characterboundsupdate = Gk => {
          let Qk = [],
            hk = null;
          for (let mk = this.toEditorPos(Gk.rangeStart), ck = this.toEditorPos(Gk.rangeEnd); mk < ck; mk++) {
            let Gk = kk.coordsForChar(mk);
            hk = Gk && new DOMRect(Gk.left, Gk.top, Gk.right - Gk.left, Gk.bottom - Gk.top) || hk || new DOMRect, Qk.push(hk)
          }
          mk.updateCharacterBounds(Gk.rangeStart, Qk)
        }, this.handlers.textformatupdate = mk => {
          let Gk = [];
          for (let kk of mk.getTextFormats()) {
            let mk = kk.underlineStyle,
              Qk = kk.underlineThickness;
            if (!/none/i.test(mk) && !/none/i.test(Qk)) {
              let hk = this.toEditorPos(kk.rangeStart),
                ck = this.toEditorPos(kk.rangeEnd);
              if (hk < ck) {
                let kk = `text-decoration: underline ${/^[a-z]/.test(mk)?mk+" ":"Dashed"==mk?"dashed ":"Squiggle"==mk?"wavy ":""}${/thin/i.test(Qk)?1:2}px`;
                Gk.push(Dk.mark({
                  attributes: {
                    style: kk
                  }
                }).range(hk, ck))
              }
            }
          }
          kk.dispatch({
            effects: zm.of(Dk.set(Gk))
          })
        }, this.handlers.compositionstart = () => {
          kk.inputState.composing < 0 && (kk.inputState.composing = 0, kk.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (kk.inputState.composing = -1, kk.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: mk
            } = this.composing;
            this.composing = null, mk && this.reset(kk.state)
          }
        };
        for (let Gk in this.handlers) mk.addEventListener(Gk, this.handlers[Gk]);
        this.measureReq = {
          read: kk => {
            this.editContext.updateControlBounds(kk.contentDOM.getBoundingClientRect());
            let mk = bk(kk.root);
            mk && mk.rangeCount && this.editContext.updateSelectionBounds(mk.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(kk) {
        let mk = 0,
          Gk = !1,
          Qk = this.pendingContextChange;
        return kk.changes.iterChanges(((hk, ck, xk, Hk, Jk) => {
          if (Gk) return;
          let dk = Jk.length - (ck - hk);
          if (Qk && ck >= Qk.to) {
            if (Qk.from == hk && Qk.to == ck && Qk.insert.eq(Jk)) return Qk = this.pendingContextChange = null, mk += dk, void(this.to += dk);
            Qk = null, this.revertPending(kk.state)
          }
          if (hk += mk, (ck += mk) <= this.from) this.from += dk, this.to += dk;
          else if (hk < this.to) {
            if (hk < this.from || ck > this.to || this.to - this.from + Jk.length > 3e4) return void(Gk = !0);
            this.editContext.updateText(this.toContextPos(hk), this.toContextPos(ck), Jk.toString()), this.to += dk
          }
          mk += dk
        })), Qk && !Gk && this.revertPending(kk.state), !Gk
      }
      update(kk) {
        let mk = this.pendingContextChange,
          Gk = kk.startState.selection.main;
        this.composing && (this.composing.drifted || !kk.changes.touchesRange(Gk.from, Gk.to) && kk.transactions.some((kk => !kk.isUserEvent("input.type") && kk.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = kk.changes.mapPos(this.composing.editorBase)) : this.applyEdits(kk) && this.rangeIsValid(kk.state) ? (kk.docChanged || kk.selectionSet || mk) && this.setSelection(kk.state) : (this.pendingContextChange = null, this.reset(kk.state)), (kk.geometryChanged || kk.docChanged || kk.selectionSet) && kk.view.requestMeasure(this.measureReq)
      }
      resetRange(kk) {
        let {
          head: mk
        } = kk.selection.main;
        this.from = Math.max(0, mk - 1e4), this.to = Math.min(kk.doc.length, mk + 1e4)
      }
      reset(kk) {
        this.resetRange(kk), this.editContext.updateText(0, this.editContext.text.length, kk.doc.sliceString(this.from, this.to)), this.setSelection(kk)
      }
      revertPending(kk) {
        let mk = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(mk.from), this.toContextPos(mk.from + mk.insert.length), kk.doc.sliceString(mk.from, mk.to))
      }
      setSelection(kk) {
        let {
          main: mk
        } = kk.selection, Gk = this.toContextPos(Math.max(this.from, Math.min(this.to, mk.anchor))), Qk = this.toContextPos(mk.head);
        this.editContext.selectionStart == Gk && this.editContext.selectionEnd == Qk || this.editContext.updateSelection(Gk, Qk)
      }
      rangeIsValid(kk) {
        let {
          head: mk
        } = kk.selection.main;
        return !(this.from > 0 && mk - this.from < 500 || this.to < kk.doc.length && this.to - mk < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        kk = Math.min(kk, mk);
        let Gk = this.composing;
        return Gk && Gk.drifted ? Gk.editorBase + (kk - Gk.contextBase) : kk + this.from
      }
      toContextPos(kk) {
        let mk = this.composing;
        return mk && mk.drifted ? mk.contextBase + (kk - mk.editorBase) : kk - this.from
      }
      destroy() {
        for (let kk in this.handlers) this.editContext.removeEventListener(kk, this.handlers[kk])
      }
    }
    class Ih {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get mGk() {
        return this.viewState.mGk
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
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var mk;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), kk.parent && kk.parent.appendChild(this.dom);
        let {
          dispatch: Gk
        } = kk;
        this.dispatchTransactions = kk.dispatchTransactions || Gk && (kk => kk.forEach((kk => Gk(kk, this)))) || (kk => this.update(kk)), this.dispatch = this.dispatch.bind(this), this._root = kk.root || function(kk) {
          for (; kk;) {
            if (kk && (9 == kk.nodeType || 11 == kk.nodeType && kk.host)) return kk;
            kk = kk.assignedSlot || kk.parentNode
          }
          return null
        }(kk.parent) || document, this.viewState = new ch(this, kk.state || Qk.l.create(kk)), kk.scrollTo && kk.scrollTo.is(Vm) && (this.viewState.scrollTarget = kk.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(fm).map((kk => new sm(kk)));
        for (let Qk of this.plugins) Qk.update(this);
        this.observer = new Rh(this), this.inputState = new ZQ(this), this.inputState.ensureHandlers(this.plugins), this.docView = new OG(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (mk = document.fonts) || void 0 === mk ? void 0 : mk.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        let hk = 1 == mk.length && mk[0] instanceof Qk.L ? mk : 1 == mk.length && Array.isArray(mk[0]) ? mk[0] : [this.state.update(...mk)];
        this.dispatchTransactions(hk, this)
      }
      update(kk) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let mk, Gk = !1,
          hk = !1,
          ck = this.state;
        for (let Qk of kk) {
          if (Qk.startState != ck) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          ck = Qk.state
        }
        if (this.destroyed) return void(this.viewState.state = ck);
        let xk = this.hasFocus,
          Hk = 0,
          Jk = null;
        kk.some((kk => kk.annotation(uQ))) ? (this.inputState.notifiedFocused = xk, Hk = 1) : xk != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = xk, Jk = DQ(ck, xk), Jk || (Hk = 1));
        let dk = this.observer.delayedAndroidKey,
          Zk = null;
        if (dk ? (this.observer.clearDelayedAndroidKey(), Zk = this.observer.readChange(), (Zk && !this.state.doc.eq(ck.doc) || !this.state.selection.eq(ck.selection)) && (Zk = null)) : this.observer.clear(), ck.facet(Qk.l.phrases) != this.state.facet(Qk.l.phrases)) return this.setState(ck);
        mk = MG.create(this, ck, kk), mk.flags |= Hk;
        let jk = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let mk of kk) {
            if (jk && (jk = jk.map(mk.changes)), mk.scrollIntoView) {
              let {
                main: kk
              } = mk.state.selection, {
                x: Gk,
                y: hk
              } = this.state.facet(Ih.cursorScrollMargin);
              jk = new Wm(kk.empty ? kk : Qk.k.cursor(kk.head, kk.head > kk.anchor ? -1 : 1), "nearest", "nearest", hk, Gk)
            }
            for (let kk of mk.effects) kk.is(Vm) && (jk = kk.value.clip(this.state))
          }
          this.viewState.update(mk, jk), this.bidiCache = Sh.update(this.bidiCache, mk.changes), mk.empty || (this.updatePlugins(mk), this.inputState.update(mk)), Gk = this.docView.update(mk), this.state.facet(ZG) != this.styleModules && this.mountStyles(), hk = this.updateAttrs(), this.showAnnouncements(kk), this.docView.updateSelection(Gk, kk.some((kk => kk.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (mk.startState.facet(nh) != mk.state.facet(nh) && (this.viewState.mustMeasureContent = !0), (Gk || hk || jk || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Gk && this.docViewUpdate(), !mk.empty)
          for (let Qk of this.state.facet(Em)) try {
            Qk(mk)
          } catch (Mk) {
            Am(this.state, Mk, "update listener")
          }(Jk || Zk) && Promise.resolve().then((() => {
            Jk && this.state == Jk.startState && this.dispatch(Jk), Zk && !xQ(this, Zk) && dk.force && cm(this.contentDOM, dk.key, dk.keyCode)
          }))
      }
      setState(kk) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = kk);
        this.updateState = 2;
        let mk = this.hasFocus;
        try {
          for (let kk of this.plugins) kk.destroy(this);
          this.viewState = new ch(this, kk), this.plugins = kk.facet(fm).map((kk => new sm(kk))), this.pluginMap.clear();
          for (let kk of this.plugins) kk.update(this);
          this.docView.destroy(), this.docView = new OG(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        mk && this.focus(), this.requestMeasure()
      }
      updatePlugins(kk) {
        let mk = kk.startState.facet(fm),
          Gk = kk.state.facet(fm);
        if (mk != Gk) {
          let Qk = [];
          for (let hk of Gk) {
            let Gk = mk.indexOf(hk);
            if (Gk < 0) Qk.push(new sm(hk));
            else {
              let mk = this.plugins[Gk];
              mk.mustUpdate = kk, Qk.push(mk)
            }
          }
          for (let mk of this.plugins) mk.mustUpdate != kk && mk.destroy(this);
          this.plugins = Qk, this.pluginMap.clear()
        } else
          for (let Qk of this.plugins) Qk.mustUpdate = kk;
        for (let Qk = 0; Qk < this.plugins.length; Qk++) this.plugins[Qk].update(this);
        mk != Gk && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let mk of this.plugins) {
          let Gk = mk.value;
          if (Gk && Gk.docViewUpdate) try {
            Gk.docViewUpdate(this)
          } catch (kk) {
            Am(this.state, kk, "doc view update listener")
          }
        }
      }
      measure() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, kk && this.observer.forceFlush();
        let mk = null,
          Gk = this.viewState.scrollParent,
          Qk = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: hk,
            scrollAnchorHeight: ck
          } = this.viewState;
        Math.abs(Qk - this.viewState.scrollOffset) > 1 && (ck = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let kk = 0;; kk++) {
            if (ck < 0)
              if (xm(Gk || this.win)) hk = -1, ck = this.viewState.heightMap.height;
              else {
                let kk = this.viewState.scrollAnchorAt(Qk);
                hk = kk.from, ck = kk.top
              } this.updateState = 1;
            let Hk = this.viewState.measure();
            if (!Hk && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (kk > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Jk = [];
            4 & Hk || ([this.measureRequests, Jk] = [Jk, this.measureRequests]);
            let dk = Jk.map((kk => {
                try {
                  return kk.read(this)
                } catch (mk) {
                  return Am(this.state, mk), vh
                }
              })),
              Zk = MG.create(this, this.state, []),
              jk = !1;
            Zk.flags |= Hk, mk ? mk.flags |= Hk : mk = Zk, this.updateState = 2, Zk.empty || (this.updatePlugins(Zk), this.inputState.update(Zk), this.updateAttrs(), jk = this.docView.update(Zk), jk && this.docViewUpdate());
            for (let kk = 0; kk < Jk.length; kk++)
              if (dk[kk] != vh) try {
                let mk = Jk[kk];
                mk.write && mk.write(dk[kk], this)
              } catch (xk) {
                Am(this.state, xk)
              }
            if (jk && this.docView.updateSelection(!0), !Zk.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, ck = -1;
                  continue
                } {
                  let kk = ((hk < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(hk).top) - ck) / this.scaleY;
                  if ((kk > 1 || kk < -1) && (Gk == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    Qk += kk, Gk ? Gk.scrollTop += kk : this.win.scrollBy(0, kk), ck = -1;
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
        if (mk && !mk.empty)
          for (let Hk of this.state.facet(Em)) Hk(mk)
      }
      get themeClasses() {
        return Xh + " " + (this.state.facet(eh) ? gh : Uh) + " " + this.state.facet(nh)
      }
      updateAttrs() {
        let kk = uh(this, kG, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          mk = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(ym) ? "true" : "false",
            class: "cm-content",
            style: `${Pk.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (mk["aria-readonly"] = "true"), uh(this, mG, mk);
        let Gk = this.observer.ignore((() => {
          let Gk = Tk(this.contentDOM, this.contentAttrs, mk),
            Qk = Tk(this.dom, this.editorAttrs, kk);
          return Gk || Qk
        }));
        return this.editorAttrs = kk, this.contentAttrs = mk, Gk
      }
      showAnnouncements(kk) {
        let mk = !0;
        for (let Gk of kk)
          for (let kk of Gk.effects)
            if (kk.is(Ih.announce)) {
              mk && (this.announceDOM.textContent = ""), mk = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = kk.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(ZG);
        let kk = this.state.facet(Ih.cspNonce);
        hk.d.mount(this.root, this.styleModules.concat(qh).reverse(), kk ? {
          nonce: kk
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(kk) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), kk) {
          if (this.measureRequests.indexOf(kk) > -1) return;
          if (null != kk.key)
            for (let mk = 0; mk < this.measureRequests.length; mk++)
              if (this.measureRequests[mk].key === kk.key) return void(this.measureRequests[mk] = kk);
          this.measureRequests.push(kk)
        }
      }
      plugin(kk) {
        let mk = this.pluginMap.get(kk);
        return (void 0 === mk || mk && mk.plugin != kk) && this.pluginMap.set(kk, mk = this.plugins.find((mk => mk.plugin == kk)) || null), mk && mk.update(this).value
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
      elementAtHeight(kk) {
        return this.readMeasured(), this.viewState.elementAtHeight(kk)
      }
      lineBlockAtHeight(kk) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(kk)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(kk) {
        return this.viewState.lineBlockAt(kk)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(kk, mk, Gk) {
        return yG(this, kk, VG(this, kk, mk, Gk))
      }
      moveByGroup(kk, mk) {
        return yG(this, kk, VG(this, kk, mk, (mk => function(kk, mk, Gk) {
          let hk = kk.state.charCategorizer(mk),
            ck = hk(Gk);
          return kk => {
            let mk = hk(kk);
            return ck == Qk.g.Space && (ck = mk), ck == mk
          }
        }(this, kk.head, mk))))
      }
      visualLineSide(kk, mk) {
        let Gk = this.bidiSpans(kk),
          hk = this.textDirectionAt(kk.from),
          ck = Gk[mk ? Gk.length - 1 : 0];
        return Qk.k.cursor(ck.side(mk, hk) + kk.from, ck.forward(!mk, hk) ? 1 : -1)
      }
      moveToLineBoundary(kk, mk) {
        return function(kk, mk, Gk, hk) {
          let ck = WG(kk, mk.head, mk.assoc || -1),
            xk = hk && ck.type == uk.Text && (kk.lineWrapping || ck.widgetLineBreaks) ? kk.coordsAtPos(mk.assoc < 0 && mk.head > ck.from ? mk.head - 1 : mk.head) : null;
          if (xk) {
            let mk = kk.dom.getBoundingClientRect(),
              hk = kk.textDirectionAt(ck.from),
              Hk = kk.posAtCoords({
                x: Gk == (hk == Zm.LTR) ? mk.right - 1 : mk.left + 1,
                y: (xk.top + xk.bottom) / 2
              });
            if (null != Hk) return Qk.k.cursor(Hk, Gk ? -1 : 1)
          }
          return Qk.k.cursor(Gk ? ck.to : ck.from, Gk ? -1 : 1)
        }(this, kk, mk, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(kk, mk, Gk) {
        return yG(this, kk, function(kk, mk, Gk, hk) {
          let ck = mk.head,
            xk = Gk ? 1 : -1;
          if (ck == (Gk ? kk.state.doc.length : 0)) return Qk.k.cursor(ck, mk.assoc);
          let Hk, Jk = mk.goalColumn,
            dk = kk.contentDOM.getBoundingClientRect(),
            Zk = kk.coordsAtPos(ck, mk.assoc || ((mk.empty ? Gk : mk.head == mk.from) ? 1 : -1)),
            jk = kk.documentTop;
          if (Zk) null == Jk && (Jk = Zk.left - dk.left), Hk = xk < 0 ? Zk.top : Zk.bottom;
          else {
            let mk = kk.viewState.lineBlockAt(ck);
            null == Jk && (Jk = Math.min(dk.right - dk.left, kk.defaultCharacterWidth * (ck - mk.from))), Hk = (xk < 0 ? mk.top : mk.bottom) + jk
          }
          let Mk = dk.left + Jk,
            nk = kk.viewState.heightOracle.textHeight >> 1,
            ek = null !== hk && void 0 !== hk ? hk : nk;
          for (let Xk = 0;; Xk += nk) {
            let mk = Hk + (ek + Xk) * xk,
              hk = fG(kk, {
                x: Mk,
                y: mk
              }, !1, xk);
            if (Gk ? mk > dk.bottom : mk < dk.top) return Qk.k.cursor(hk.pos, hk.assoc);
            let ck = kk.coordsAtPos(hk.pos, hk.assoc),
              Zk = ck ? (ck.top + ck.bottom) / 2 : 0;
            if (!ck || (Gk ? Zk > Hk : Zk < Hk)) return Qk.k.cursor(hk.pos, hk.assoc, void 0, Jk)
          }
        }(this, kk, mk, Gk))
      }
      domAtPos(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(kk, mk)
      }
      posAtDOM(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(kk, mk)
      }
      posAtCoords(kk) {
        let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Gk = fG(this, kk, mk);
        return Gk && Gk.pos
      }
      posAndSideAtCoords(kk) {
        let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), fG(this, kk, mk)
      }
      coordsAtPos(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Gk = this.docView.coordsAt(kk, mk);
        if (!Gk || Gk.left == Gk.right) return Gk;
        let Qk = this.state.doc.lineAt(kk),
          hk = this.bidiSpans(Qk);
        return Fk(Gk, hk[qm.find(hk, kk - Qk.from, -1, mk)].dir == Zm.LTR == mk > 0)
      }
      coordsForChar(kk) {
        return this.readMeasured(), this.docView.coordsForChar(kk)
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
      textDirectionAt(kk) {
        return !this.state.facet(tm) || kk < this.viewport.from || kk > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(kk))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(kk) {
        if (kk.length > Th) return im(kk.length);
        let mk, Gk = this.textDirectionAt(kk.from);
        for (let hk of this.bidiCache)
          if (hk.from == kk.from && hk.dir == Gk && (hk.fresh || Cm(hk.isolates, mk = HG(this, kk)))) return hk.order;
        mk || (mk = HG(this, kk));
        let Qk = Lm(kk.text, Gk, mk);
        return this.bidiCache.push(new Sh(kk.from, kk.to, Gk, mk, !0, Qk)), Qk
      }
      get hasFocus() {
        var kk;
        return (this.dom.ownerDocument.hasFocus() || Pk.safari && (null === (kk = this.inputState) || void 0 === kk ? void 0 : kk.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Qm(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(kk) {
        this._root != kk && (this._root = kk, this.observer.setWindow((9 == kk.nodeType ? kk : kk.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let kk of this.plugins) kk.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Gk, hk, ck, xk;
        return Vm.of(new Wm("number" == typeof kk ? Qk.k.cursor(kk) : kk, null !== (Gk = mk.y) && void 0 !== Gk ? Gk : "nearest", null !== (hk = mk.x) && void 0 !== hk ? hk : "nearest", null !== (ck = mk.yMargin) && void 0 !== ck ? ck : 5, null !== (xk = mk.xMargin) && void 0 !== xk ? xk : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: kk,
          scrollLeft: mk
        } = this.scrollDOM, Gk = this.viewState.scrollAnchorAt(kk);
        return Vm.of(new Wm(Qk.k.cursor(Gk.from), "start", "start", Gk.top - kk, mk, !0))
      }
      setTabFocusMode(kk) {
        null == kk ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof kk ? this.inputState.tabFocusMode = kk ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + kk)
      }
      static domEventHandlers(kk) {
        return rm.define((() => ({})), {
          eventHandlers: kk
        })
      }
      static domEventObservers(kk) {
        return rm.define((() => ({})), {
          eventObservers: kk
        })
      }
      static theme(kk, mk) {
        let Gk = hk.d.newName(),
          Qk = [nh.of(Gk), ZG.of(ph(`.${Gk}`, kk))];
        return mk && mk.dark && Qk.push(eh.of(!0)), Qk
      }
      static baseTheme(kk) {
        return Qk.q.lowest(ZG.of(ph("." + Xh, kk, lh)))
      }
      static findFromDOM(kk) {
        var mk;
        let Gk = kk.querySelector(".cm-content"),
          Qk = Gk && eG.get(Gk) || eG.get(kk);
        return (null === (mk = null === Qk || void 0 === Qk ? void 0 : Qk.root) || void 0 === mk ? void 0 : mk.view) || null
      }
    }
    Ih.styleModule = ZG, Ih.inputHandler = Ym, Ih.clipboardInputFilter = Km, Ih.clipboardOutputFilter = bm, Ih.scrollHandler = Nm, Ih.focusChangeEffect = Om, Ih.perLineTextDirection = tm, Ih.exceptionSink = wm, Ih.updateListener = Em, Ih.editable = ym, Ih.mouseSelectionStyle = am, Ih.dragMovesSelection = Dm, Ih.clickAddsSelectionRange = um, Ih.uG = GG, Ih.blockWrappers = QG, Ih.outerDecorations = hG, Ih.atomicRanges = cG, Ih.bidiIsolatedRanges = xG, Ih.cursorScrollMargin = Qk.o.define({
      combine: kk => {
        let mk = 5,
          Gk = 5;
        for (let Qk of kk) "number" == typeof Qk ? mk = Gk = Qk : ({
          x: mk,
          y: Gk
        } = Qk);
        return {
          x: mk,
          y: Gk
        }
      }
    }), Ih.scrollMargins = JG, Ih.darkTheme = eh, Ih.cspNonce = Qk.o.define({
      combine: kk => kk.length ? kk[0] : ""
    }), Ih.contentAttributes = mG, Ih.editorAttributes = kG, Ih.lineWrapping = Ih.contentAttributes.of({
      class: "cm-lineWrapping"
    }), Ih.announce = Qk.C.define();
    const Th = 4096,
      vh = {};
    class Sh {
      constructor(kk, mk, Gk, Qk, hk, ck) {
        this.from = kk, this.to = mk, this.dir = Gk, this.isolates = Qk, this.fresh = hk, this.order = ck
      }
      static update(kk, mk) {
        if (mk.empty && !kk.some((kk => kk.fresh))) return kk;
        let Gk = [],
          Qk = kk.length ? kk[kk.length - 1].dir : Zm.LTR;
        for (let hk = Math.max(0, kk.length - 10); hk < kk.length; hk++) {
          let ck = kk[hk];
          ck.dir != Qk || mk.touchesRange(ck.from, ck.to) || Gk.push(new Sh(mk.mapPos(ck.from, 1), mk.mapPos(ck.to, -1), ck.dir, ck.isolates, !1, ck.order))
        }
        return Gk
      }
    }

    function uh(kk, mk, Gk) {
      for (let Qk = kk.state.facet(mk), hk = Qk.length - 1; hk >= 0; hk--) {
        let mk = Qk[hk],
          ck = "function" == typeof mk ? mk(kk) : mk;
        ck && Lk(ck, Gk)
      }
      return Gk
    }
    const Dh = Pk.mac ? "mac" : Pk.windows ? "win" : Pk.linux ? "linux" : "key";

    function ah(kk, mk, Gk) {
      return mk.altKey && (kk = "Alt-" + kk), mk.ctrlKey && (kk = "Ctrl-" + kk), mk.metaKey && (kk = "Meta-" + kk), !1 !== Gk && mk.shiftKey && (kk = "Shift-" + kk), kk
    }
    const wh = Qk.q.default(Ih.domEventHandlers({
        keydown: (kk, mk) => Nh(Oh(mk.state), kk, mk, "editor")
      })),
      Eh = Qk.o.define({
        enables: wh
      }),
      Yh = new WeakMap;

    function Oh(kk) {
      let mk = kk.facet(Eh),
        Gk = Yh.get(mk);
      return Gk || Yh.set(mk, Gk = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dh,
          Gk = Object.create(null),
          Qk = Object.create(null),
          hk = (kk, mk) => {
            let Gk = Qk[kk];
            if (null == Gk) Qk[kk] = mk;
            else if (Gk != mk) throw new Error("Key binding " + kk + " is used both as a regular binding and as a multi-stroke prefix")
          },
          ck = (kk, Qk, ck, xk, Hk) => {
            var Jk, dk;
            let Zk = Gk[kk] || (Gk[kk] = Object.create(null)),
              jk = Qk.split(/ (?!$)/).map((kk => function(kk, mk) {
                const Gk = kk.split(/-(?!$)/);
                let Qk, hk, ck, xk, Hk = Gk[Gk.length - 1];
                "Space" == Hk && (Hk = " ");
                for (let Jk = 0; Jk < Gk.length - 1; ++Jk) {
                  const kk = Gk[Jk];
                  if (/^(cmd|meta|m)$/i.test(kk)) xk = !0;
                  else if (/^a(lt)?$/i.test(kk)) Qk = !0;
                  else if (/^(c|ctrl|control)$/i.test(kk)) hk = !0;
                  else if (/^s(hift)?$/i.test(kk)) ck = !0;
                  else {
                    if (!/^mod$/i.test(kk)) throw new Error("Unrecognized modifier name: " + kk);
                    "mac" == mk ? xk = !0 : hk = !0
                  }
                }
                return Qk && (Hk = "Alt-" + Hk), hk && (Hk = "Ctrl-" + Hk), xk && (Hk = "Meta-" + Hk), ck && (Hk = "Shift-" + Hk), Hk
              }(kk, mk)));
            for (let mk = 1; mk < jk.length; mk++) {
              let Gk = jk.slice(0, mk).join(" ");
              hk(Gk, !0), Zk[Gk] || (Zk[Gk] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [mk => {
                  let Qk = bh = {
                    view: mk,
                    prefix: Gk,
                    scope: kk
                  };
                  return setTimeout((() => {
                    bh == Qk && (bh = null)
                  }), th), !0
                }]
              })
            }
            let Mk = jk.join(" ");
            hk(Mk, !1);
            let nk = Zk[Mk] || (Zk[Mk] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (dk = null === (Jk = Zk._any) || void 0 === Jk ? void 0 : Jk.run) || void 0 === dk ? void 0 : dk.slice()) || []
            });
            ck && nk.run.push(ck), xk && (nk.preventDefault = !0), Hk && (nk.stopPropagation = !0)
          };
        for (let xk of kk) {
          let kk = xk.scope ? xk.scope.split(" ") : ["editor"];
          if (xk.any)
            for (let mk of kk) {
              let kk = Gk[mk] || (Gk[mk] = Object.create(null));
              kk._any || (kk._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: Qk
              } = xk;
              for (let mk in kk) kk[mk].run.push((kk => Qk(kk, Bh)))
            }
          let Qk = xk[mk] || xk.key;
          if (Qk)
            for (let mk of kk) ck(mk, Qk, xk.run, xk.preventDefault, xk.stopPropagation), xk.shift && ck(mk, "Shift-" + Qk, xk.shift, xk.preventDefault, xk.stopPropagation)
        }
        return Gk
      }(mk.reduce(((kk, mk) => kk.concat(mk)), []))), Gk
    }

    function Kh(kk, mk, Gk) {
      return Nh(Oh(kk.state), mk, kk, Gk)
    }
    let bh = null;
    const th = 4e3;
    let Bh = null;

    function Nh(kk, mk, Gk, hk) {
      Bh = mk;
      let dk = function(kk) {
          var mk = !(Hk && kk.metaKey && kk.shiftKey && !kk.ctrlKey && !kk.altKey || Jk && kk.shiftKey && kk.key && 1 == kk.key.length || "Unidentified" == kk.key) && kk.key || (kk.shiftKey ? xk : ck)[kk.keyCode] || kk.key || "Unidentified";
          return "Esc" == mk && (mk = "Escape"), "Del" == mk && (mk = "Delete"), "Left" == mk && (mk = "ArrowLeft"), "Up" == mk && (mk = "ArrowUp"), "Right" == mk && (mk = "ArrowRight"), "Down" == mk && (mk = "ArrowDown"), mk
        }(mk),
        Zk = (0, Qk.O)(dk, 0),
        jk = (0, Qk.S)(Zk) == dk.length && " " != dk,
        Mk = "",
        nk = !1,
        ek = !1,
        Xk = !1;
      bh && bh.view == Gk && bh.scope == hk && (Mk = bh.prefix + " ", XQ.indexOf(mk.keyCode) < 0 && (ek = !0, bh = null));
      let Uk, gk, lk = new Set,
        pk = kk => {
          if (kk) {
            for (let mk of kk.run)
              if (!lk.has(mk) && (lk.add(mk), mk(Gk))) return kk.stopPropagation && (Xk = !0), !0;
            kk.preventDefault && (kk.stopPropagation && (Xk = !0), ek = !0)
          }
          return !1
        },
        qk = kk[hk];
      return qk && (pk(qk[Mk + ah(dk, mk, !jk)]) ? nk = !0 : !jk || !(mk.altKey || mk.metaKey || mk.ctrlKey) || Pk.windows && mk.ctrlKey && mk.altKey || Pk.mac && mk.altKey && !mk.ctrlKey && !mk.metaKey || !(Uk = ck[mk.keyCode]) || Uk == dk ? jk && mk.shiftKey && pk(qk[Mk + ah(dk, mk, !0)]) && (nk = !0) : (pk(qk[Mk + ah(Uk, mk, !0)]) || mk.shiftKey && (gk = xk[mk.keyCode]) != dk && gk != Uk && pk(qk[Mk + ah(gk, mk, !1)])) && (nk = !0), !nk && pk(qk._any) && (nk = !0)), ek && (nk = !0), nk && Xk && mk.stopPropagation(), Bh = null, nk
    }
    class Wh {
      constructor(kk, mk, Gk, Qk, hk) {
        this.className = kk, this.left = mk, this.top = Gk, this.width = Qk, this.height = hk
      }
      draw() {
        let kk = document.createElement("div");
        return kk.className = this.className, this.adjust(kk), kk
      }
      update(kk, mk) {
        return mk.className == this.className && (this.adjust(kk), !0)
      }
      adjust(kk) {
        kk.style.left = this.left + "px", kk.style.top = this.top + "px", null != this.width && (kk.style.width = this.width + "px"), kk.style.height = this.height + "px"
      }
      eq(kk) {
        return this.left == kk.left && this.top == kk.top && this.width == kk.width && this.height == kk.height && this.className == kk.className
      }
      static forRange(kk, mk, Gk) {
        if (Gk.empty) {
          let Qk = kk.coordsAtPos(Gk.head, Gk.assoc || 1);
          if (!Qk) return [];
          let hk = Vh(kk);
          return [new Wh(mk, Qk.left - hk.left, Qk.top - hk.top, null, Qk.bottom - Qk.top)]
        }
        return function(kk, mk, Gk) {
          if (Gk.to <= kk.viewport.from || Gk.from >= kk.viewport.to) return [];
          let Qk = Math.max(Gk.from, kk.viewport.from),
            hk = Math.min(Gk.to, kk.viewport.to),
            ck = kk.textDirection == Zm.LTR,
            xk = kk.contentDOM,
            Hk = xk.getBoundingClientRect(),
            Jk = Vh(kk),
            dk = xk.querySelector(".cm-line"),
            Zk = dk && window.getComputedStyle(dk),
            jk = Hk.left + (Zk ? parseInt(Zk.paddingLeft) + Math.min(0, parseInt(Zk.textIndent)) : 0),
            Mk = Hk.right - (Zk ? parseInt(Zk.paddingRight) : 0),
            nk = WG(kk, Qk, 1),
            ek = WG(kk, hk, -1),
            Xk = nk.type == uk.Text ? nk : null,
            Uk = ek.type == uk.Text ? ek : null;
          Xk && (kk.lineWrapping || nk.widgetLineBreaks) && (Xk = zh(kk, Qk, 1, Xk));
          Uk && (kk.lineWrapping || ek.widgetLineBreaks) && (Uk = zh(kk, hk, -1, Uk));
          if (Xk && Uk && Xk.from == Uk.from && Xk.to == Uk.to) return lk(pk(Gk.from, Gk.to, Xk));
          {
            let mk = Xk ? pk(Gk.from, null, Xk) : qk(nk, !1),
              Qk = Uk ? pk(null, Gk.to, Uk) : qk(ek, !0),
              hk = [];
            return (Xk || nk).to < (Uk || ek).from - (Xk && Uk ? 1 : 0) || nk.widgetLineBreaks > 1 && mk.bottom + kk.defaultLineHeight / 2 < Qk.top ? hk.push(gk(jk, mk.bottom, Mk, Qk.top)) : mk.bottom < Qk.top && kk.elementAtHeight((mk.bottom + Qk.top) / 2).type == uk.Text && (mk.bottom = Qk.top = (mk.bottom + Qk.top) / 2), lk(mk).concat(hk).concat(lk(Qk))
          }

          function gk(kk, Gk, Qk, hk) {
            return new Wh(mk, kk - Jk.left, Gk - Jk.top, Math.max(0, Qk - kk), hk - Gk)
          }

          function lk(kk) {
            let {
              top: mk,
              bottom: Gk,
              horizontal: Qk
            } = kk, hk = [];
            for (let ck = 0; ck < Qk.length; ck += 2) hk.push(gk(Qk[ck], mk, Qk[ck + 1], Gk));
            return hk
          }

          function pk(mk, Gk, Qk) {
            let hk = 1e9,
              xk = -1e9,
              Hk = [];

            function Jk(mk, Gk, Jk, dk, Zk) {
              let nk = kk.coordsAtPos(mk, mk == Qk.to ? -2 : 2),
                ek = kk.coordsAtPos(Jk, Jk == Qk.from ? 2 : -2);
              nk && ek && (hk = Math.min(nk.top, ek.top, hk), xk = Math.max(nk.bottom, ek.bottom, xk), Zk == Zm.LTR ? Hk.push(ck && Gk ? jk : nk.left, ck && dk ? Mk : ek.right) : Hk.push(!ck && dk ? jk : ek.left, !ck && Gk ? Mk : nk.right))
            }
            let dk = null !== mk && void 0 !== mk ? mk : Qk.from,
              Zk = null !== Gk && void 0 !== Gk ? Gk : Qk.to;
            for (let ck of kk.mGk)
              if (ck.to > dk && ck.from < Zk)
                for (let Qk = Math.max(ck.from, dk), hk = Math.min(ck.to, Zk);;) {
                  let ck = kk.state.doc.lineAt(Qk);
                  for (let xk of kk.bidiSpans(ck)) {
                    let kk = xk.from + ck.from,
                      Hk = xk.to + ck.from;
                    if (kk >= hk) break;
                    Hk > Qk && Jk(Math.max(kk, Qk), null == mk && kk <= dk, Math.min(Hk, hk), null == Gk && Hk >= Zk, xk.dir)
                  }
                  if (Qk = ck.to + 1, Qk >= hk) break
                }
            return 0 == Hk.length && Jk(dk, null == mk, Zk, null == Gk, kk.textDirection), {
              top: hk,
              bottom: xk,
              horizontal: Hk
            }
          }

          function qk(kk, mk) {
            let Gk = Hk.top + (mk ? kk.top : kk.bottom);
            return {
              top: Gk,
              bottom: Gk,
              horizontal: []
            }
          }
        }(kk, mk, Gk)
      }
    }

    function Vh(kk) {
      let mk = kk.scrollDOM.getBoundingClientRect();
      return {
        left: (kk.textDirection == Zm.LTR ? mk.left : mk.right - kk.scrollDOM.clientWidth * kk.scaleX) - kk.scrollDOM.scrollLeft * kk.scaleX,
        top: mk.top - kk.scrollDOM.scrollTop * kk.scaleY
      }
    }

    function zh(kk, mk, Gk, Qk) {
      let hk = kk.coordsAtPos(mk, 2 * Gk);
      if (!hk) return Qk;
      let ck = kk.dom.getBoundingClientRect(),
        xk = (hk.top + hk.bottom) / 2,
        Hk = kk.posAtCoords({
          x: ck.left + 1,
          y: xk
        }),
        Jk = kk.posAtCoords({
          x: ck.right - 1,
          y: xk
        });
      return null == Hk || null == Jk ? Qk : {
        from: Math.max(Qk.from, Math.min(Hk, Jk)),
        to: Math.min(Qk.to, Math.max(Hk, Jk))
      }
    }
    class Ah {
      constructor(kk, mk) {
        this.view = kk, this.layer = mk, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = kk.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), mk.above && this.dom.classList.add("cm-layer-above"), mk.class && this.dom.classList.add(mk.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(kk.state), kk.requestMeasure(this.measureReq), mk.mount && mk.mount(this.dom, kk)
      }
      update(kk) {
        kk.startState.facet(yh) != kk.state.facet(yh) && this.setOrder(kk.state), (this.layer.update(kk, this.dom) || kk.geometryChanged) && (this.scale(), kk.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(kk) {
        !1 !== this.layer.updateOnDocViewUpdate && kk.requestMeasure(this.measureReq)
      }
      setOrder(kk) {
        let mk = 0,
          Gk = kk.facet(yh);
        for (; mk < Gk.length && Gk[mk] != this.layer;) mk++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - mk)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: kk,
          scaleY: mk
        } = this.view;
        kk == this.scaleX && mk == this.scaleY || (this.scaleX = kk, this.scaleY = mk, this.dom.style.transform = `scale(${1/kk}, ${1/mk})`)
      }
      draw(kk) {
        if (kk.length != this.drawn.length || kk.some(((kk, mk) => {
            return Gk = kk, Qk = this.drawn[mk], !(Gk.constructor == Qk.constructor && Gk.eq(Qk));
            var Gk, Qk
          }))) {
          let mk = this.dom.firstChild,
            Gk = 0;
          for (let Qk of kk) Qk.update && mk && Qk.constructor && this.drawn[Gk].constructor && Qk.update(mk, this.drawn[Gk]) ? (mk = mk.nextSibling, Gk++) : this.dom.insertBefore(Qk.draw(), mk);
          for (; mk;) {
            let kk = mk.nextSibling;
            mk.remove(), mk = kk
          }
          this.drawn = kk, Pk.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const yh = Qk.o.define();

    function Fh(kk) {
      return [rm.define((mk => new Ah(mk, kk))), yh.of(kk)]
    }
    const fh = Qk.o.define({
      combine: kk => (0, Qk.U)(kk, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (kk, mk) => Math.min(kk, mk),
        drawRangeCursor: (kk, mk) => kk || mk
      })
    });

    function rh() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [fh.of(kk), kc, Gc, Qc, Bm.of(!0)]
    }

    function sh(kk) {
      return kk.startState.facet(fh) != kk.state.facet(fh)
    }
    const kc = Fh({
      above: !0,
      markers(kk) {
        let {
          state: mk
        } = kk, Gk = mk.facet(fh), hk = [];
        for (let ck of mk.selection.RM) {
          let xk = ck == mk.selection.main;
          if (ck.empty || Gk.drawRangeCursor && !(xk && Pk.ios && Gk.iosSelectionHandles)) {
            let mk = xk ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Gk = ck.empty ? ck : Qk.k.cursor(ck.head, ck.assoc);
            for (let Qk of Wh.forRange(kk, mk, Gk)) hk.push(Qk)
          }
        }
        return hk
      },
      update(kk, mk) {
        kk.transactions.some((kk => kk.selection)) && (mk.style.animationName = "cm-blink" == mk.style.animationName ? "cm-blink2" : "cm-blink");
        let Gk = sh(kk);
        return Gk && mc(kk.state, mk), kk.docChanged || kk.selectionSet || Gk
      },
      mount(kk, mk) {
        mc(mk.state, kk)
      },
      class: "cm-cursorLayer"
    });

    function mc(kk, mk) {
      mk.style.animationDuration = kk.facet(fh).cursorBlinkRate + "ms"
    }
    const Gc = Fh({
        above: !1,
        markers(kk) {
          let mk = [],
            {
              main: Gk,
              RM: hk
            } = kk.state.selection;
          for (let Qk of hk)
            if (!Qk.empty)
              for (let Gk of Wh.forRange(kk, "cm-selectionBackground", Qk)) mk.push(Gk);
          if (Pk.ios && !Gk.empty && kk.state.facet(fh).iosSelectionHandles) {
            for (let hk of Wh.forRange(kk, "cm-selectionHandle cm-selectionHandle-start", Qk.k.cursor(Gk.from, 1))) mk.push(hk);
            for (let hk of Wh.forRange(kk, "cm-selectionHandle cm-selectionHandle-end", Qk.k.cursor(Gk.to, 1))) mk.push(hk)
          }
          return mk
        },
        update: (kk, mk) => kk.docChanged || kk.selectionSet || kk.viewportChanged || sh(kk),
        class: "cm-selectionLayer"
      }),
      Qc = Qk.q.highest(Ih.theme({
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
      hc = Qk.C.define({
        map: (kk, mk) => null == kk ? null : mk.mapPos(kk)
      }),
      cc = Qk.G.define({
        create: () => null,
        update: (kk, mk) => (null != kk && (kk = mk.changes.mapPos(kk)), mk.effects.reduce(((kk, mk) => mk.is(hc) ? mk.value : kk), kk))
      }),
      xc = rm.fromClass(class {
        constructor(kk) {
          this.view = kk, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(kk) {
          var mk;
          let Gk = kk.state.field(cc);
          null == Gk ? null != this.cursor && (null === (mk = this.cursor) || void 0 === mk || mk.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (kk.startState.field(cc) != Gk || kk.docChanged || kk.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: kk
          } = this, mk = kk.state.field(cc), Gk = null != mk && kk.coordsAtPos(mk);
          if (!Gk) return null;
          let Qk = kk.scrollDOM.getBoundingClientRect();
          return {
            left: Gk.left - Qk.left + kk.scrollDOM.scrollLeft * kk.scaleX,
            top: Gk.top - Qk.top + kk.scrollDOM.scrollTop * kk.scaleY,
            height: Gk.bottom - Gk.top
          }
        }
        drawCursor(kk) {
          if (this.cursor) {
            let {
              scaleX: mk,
              scaleY: Gk
            } = this.view;
            kk ? (this.cursor.style.left = kk.left / mk + "px", this.cursor.style.top = kk.top / Gk + "px", this.cursor.style.height = kk.height / Gk + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(kk) {
          this.view.state.field(cc) != kk && this.view.dispatch({
            effects: hc.of(kk)
          })
        }
      }, {
        eventObservers: {
          dragover(kk) {
            this.setDropPos(this.view.posAtCoords({
              x: kk.clientX,
              y: kk.clientY
            }))
          },
          dragleave(kk) {
            kk.target != this.view.contentDOM && this.view.contentDOM.contains(kk.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function Hc() {
      return [cc, xc]
    }

    function Jc(kk, mk, Gk, Qk, hk) {
      mk.lastIndex = 0;
      for (let ck, xk = kk.iterRange(Gk, Qk), Hk = Gk; !xk.next().done; Hk += xk.value.length)
        if (!xk.lineBreak)
          for (; ck = mk.exec(xk.value);) hk(Hk + ck.index, ck)
    }
    class dc {
      constructor(kk) {
        const {
          regexp: mk,
          decoration: Gk,
          decorate: Qk,
          boundary: hk,
          maxLength: ck = 1e3
        } = kk;
        if (!mk.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = mk, Qk) this.addMatch = (kk, mk, Gk, hk) => Qk(hk, Gk, Gk + kk[0].length, kk, mk);
        else if ("function" == typeof Gk) this.addMatch = (kk, mk, Qk, hk) => {
          let ck = Gk(kk, mk, Qk);
          ck && hk(Qk, Qk + kk[0].length, ck)
        };
        else {
          if (!Gk) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (kk, mk, Qk, hk) => hk(Qk, Qk + kk[0].length, Gk)
        }
        this.boundary = hk, this.maxLength = ck
      }
      createDeco(kk) {
        let mk = new Qk.u,
          Gk = mk.add.bind(mk);
        for (let {
            from: Qk,
            to: hk
          }
          of
          function(kk, mk) {
            let Gk = kk.mGk;
            if (1 == Gk.length && Gk[0].from == kk.viewport.from && Gk[0].to == kk.viewport.to) return Gk;
            let Qk = [];
            for (let {
                from: hk,
                to: ck
              }
              of Gk) hk = Math.max(kk.state.doc.lineAt(hk).from, hk - mk), ck = Math.min(kk.state.doc.lineAt(ck).to, ck + mk), Qk.length && Qk[Qk.length - 1].to >= hk ? Qk[Qk.length - 1].to = ck : Qk.push({
              from: hk,
              to: ck
            });
            return Qk
          }(kk, this.maxLength)) Jc(kk.state.doc, this.regexp, Qk, hk, ((mk, Qk) => this.addMatch(Qk, kk, mk, Gk)));
        return mk.finish()
      }
      updateDeco(kk, mk) {
        let Gk = 1e9,
          Qk = -1;
        return kk.docChanged && kk.changes.iterChanges(((mk, hk, ck, xk) => {
          xk >= kk.view.viewport.from && ck <= kk.view.viewport.to && (Gk = Math.min(ck, Gk), Qk = Math.max(xk, Qk))
        })), kk.viewportMoved || Qk - Gk > 1e3 ? this.createDeco(kk.view) : Qk > -1 ? this.updateRange(kk.view, mk.map(kk.changes), Gk, Qk) : mk
      }
      updateRange(kk, mk, Gk, Qk) {
        for (let hk of kk.mGk) {
          let ck = Math.max(hk.from, Gk),
            xk = Math.min(hk.to, Qk);
          if (xk >= ck) {
            let Gk = kk.state.doc.lineAt(ck),
              Qk = Gk.to < xk ? kk.state.doc.lineAt(xk) : Gk,
              Hk = Math.max(hk.from, Gk.from),
              Jk = Math.min(hk.to, Qk.to);
            if (this.boundary) {
              for (; ck > Gk.from; ck--)
                if (this.boundary.test(Gk.text[ck - 1 - Gk.from])) {
                  Hk = ck;
                  break
                } for (; xk < Qk.to; xk++)
                if (this.boundary.test(Qk.text[xk - Qk.from])) {
                  Jk = xk;
                  break
                }
            }
            let dk, Zk = [],
              jk = (kk, mk, Gk) => Zk.push(Gk.range(kk, mk));
            if (Gk == Qk)
              for (this.regexp.lastIndex = Hk - Gk.from;
                (dk = this.regexp.exec(Gk.text)) && dk.index < Jk - Gk.from;) this.addMatch(dk, kk, dk.index + Gk.from, jk);
            else Jc(kk.state.doc, this.regexp, Hk, Jk, ((mk, Gk) => this.addMatch(Gk, kk, mk, jk)));
            mk = mk.update({
              filterFrom: Hk,
              filterTo: Jk,
              filter: (kk, mk) => kk < Hk || mk > Jk,
              add: Zk
            })
          }
        }
        return mk
      }
    }
    const Zc = null != /x/.unicode ? "gu" : "g",
      jc = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Zc),
      Mc = {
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
    let nc = null;
    const ec = Qk.o.define({
      combine(kk) {
        let mk = (0, Qk.U)(kk, {
          render: null,
          specialChars: jc,
          addSpecialChars: null
        });
        return (mk.replaceTabs = ! function() {
          var kk;
          if (null == nc && "undefined" != typeof document && document.body) {
            let mk = document.body.style;
            nc = null != (null !== (kk = mk.tabSize) && void 0 !== kk ? kk : mk.MozTabSize)
          }
          return nc || !1
        }()) && (mk.specialChars = new RegExp("\t|" + mk.specialChars.source, Zc)), mk.addSpecialChars && (mk.specialChars = new RegExp(mk.specialChars.source + "|" + mk.addSpecialChars.source, Zc)), mk
      }
    });

    function Xc() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ec.of(kk), Uc || (Uc = rm.fromClass(class {
        constructor(kk) {
          this.view = kk, this.uG = Dk.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(kk.state.facet(ec)), this.uG = this.decorator.createDeco(kk)
        }
        makeDecorator(kk) {
          return new dc({
            regexp: kk.specialChars,
            decoration: (mk, Gk, hk) => {
              let {
                doc: ck
              } = Gk.state, xk = (0, Qk.O)(mk[0], 0);
              if (9 == xk) {
                let kk = ck.lineAt(hk),
                  mk = Gk.state.tabSize,
                  xk = (0, Qk.W)(kk.text, mk, hk - kk.from);
                return Dk.replace({
                  widget: new lc((mk - xk % mk) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[xk] || (this.decorationCache[xk] = Dk.replace({
                widget: new gc(kk, xk)
              }))
            },
            boundary: kk.replaceTabs ? void 0 : /[^]/
          })
        }
        update(kk) {
          let mk = kk.state.facet(ec);
          kk.startState.facet(ec) != mk ? (this.decorator = this.makeDecorator(mk), this.uG = this.decorator.createDeco(kk.view)) : this.uG = this.decorator.updateDeco(kk, this.uG)
        }
      }, {
        uG: kk => kk.uG
      }))]
    }
    let Uc = null;
    class gc extends Sk {
      constructor(kk, mk) {
        super(), this.options = kk, this.code = mk
      }
      eq(kk) {
        return kk.code == this.code
      }
      toDOM(kk) {
        let mk = function(kk) {
            return kk >= 32 ? "\u2022" : 10 == kk ? "\u2424" : String.fromCharCode(9216 + kk)
          }(this.code),
          Gk = kk.state.phrase("Control character") + " " + (Mc[this.code] || "0x" + this.code.toString(16)),
          Qk = this.options.render && this.options.render(this.code, Gk, mk);
        if (Qk) return Qk;
        let hk = document.createElement("span");
        return hk.textContent = mk, hk.title = Gk, hk.setAttribute("aria-label", Gk), hk.className = "cm-specialChar", hk
      }
      ignoreEvent() {
        return !1
      }
    }
    class lc extends Sk {
      constructor(kk) {
        super(), this.width = kk
      }
      eq(kk) {
        return kk.width == this.width
      }
      toDOM() {
        let kk = document.createElement("span");
        return kk.textContent = "\t", kk.className = "cm-tab", kk.style.width = this.width + "px", kk
      }
      ignoreEvent() {
        return !1
      }
    }

    function pc() {
      return Cc
    }
    const qc = Dk.line({
        class: "cm-activeLine"
      }),
      Cc = rm.fromClass(class {
        constructor(kk) {
          this.uG = this.getDeco(kk)
        }
        update(kk) {
          (kk.docChanged || kk.selectionSet) && (this.uG = this.getDeco(kk.view))
        }
        getDeco(kk) {
          let mk = -1,
            Gk = [];
          for (let Qk of kk.state.selection.RM) {
            let hk = kk.lineBlockAt(Qk.head);
            hk.from > mk && (Gk.push(qc.range(hk.from)), mk = hk.from)
          }
          return Dk.set(Gk)
        }
      }, {
        uG: kk => kk.uG
      });
    class oc extends Sk {
      constructor(kk) {
        super(), this.content = kk
      }
      toDOM(kk) {
        let mk = document.createElement("span");
        return mk.className = "cm-placeholder", mk.style.pointerEvents = "none", mk.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(kk) : this.content.cloneNode(!0)), mk.setAttribute("aria-hidden", "true"), mk
      }
      coordsAt(kk) {
        let mk = kk.firstChild ? Nk(kk.firstChild) : [];
        if (!mk.length) return null;
        let Gk = window.getComputedStyle(kk.parentNode),
          Qk = Fk(mk[0], "rtl" != Gk.direction),
          hk = parseInt(Gk.lineHeight);
        return Qk.bottom - Qk.top > 1.5 * hk ? {
          left: Qk.left,
          right: Qk.right,
          top: Qk.top,
          bottom: Qk.top + hk
        } : Qk
      }
      ignoreEvent() {
        return !1
      }
    }

    function Rc(kk) {
      let mk = rm.fromClass(class {
        constructor(mk) {
          this.view = mk, this.placeholder = kk ? Dk.set([Dk.widget({
            widget: new oc(kk),
            side: 1
          }).range(0)]) : Dk.none
        }
        get uG() {
          return this.view.state.doc.length ? Dk.none : this.placeholder
        }
      }, {
        uG: kk => kk.uG
      });
      return "string" == typeof kk ? [mk, Ih.contentAttributes.of({
        "aria-placeholder": kk
      })] : mk
    }
    const Pc = 2e3;

    function Lc(kk, mk) {
      let Gk = kk.posAtCoords({
          x: mk.clientX,
          y: mk.clientY
        }, !1),
        hk = kk.state.doc.lineAt(Gk),
        ck = Gk - hk.from,
        xk = ck > Pc ? -1 : ck == hk.length ? function(kk, mk) {
          let Gk = kk.coordsAtPos(kk.viewport.from);
          return Gk ? Math.round(Math.abs((Gk.left - mk) / kk.defaultCharacterWidth)) : -1
        }(kk, mk.clientX) : (0, Qk.W)(hk.text, kk.state.tabSize, Gk - hk.from);
      return {
        line: hk.number,
        col: xk,
        off: ck
      }
    }

    function ic(kk, mk) {
      let Gk = Lc(kk, mk),
        hk = kk.state.selection;
      return Gk ? {
        update(kk) {
          if (kk.docChanged) {
            let mk = kk.changes.mapPos(kk.startState.doc.line(Gk.line).from),
              Qk = kk.state.doc.lineAt(mk);
            Gk = {
              line: Qk.number,
              col: Gk.col,
              off: Math.min(Gk.off, Qk.length)
            }, hk = hk.map(kk.changes)
          }
        },
        get(mk, ck, xk) {
          let Hk = Lc(kk, mk);
          if (!Hk) return hk;
          let Jk = function(kk, mk, Gk) {
            let hk = Math.min(mk.line, Gk.line),
              ck = Math.max(mk.line, Gk.line),
              xk = [];
            if (mk.off > Pc || Gk.off > Pc || mk.col < 0 || Gk.col < 0) {
              let Hk = Math.min(mk.off, Gk.off),
                Jk = Math.max(mk.off, Gk.off);
              for (let mk = hk; mk <= ck; mk++) {
                let Gk = kk.doc.line(mk);
                Gk.length <= Jk && xk.push(Qk.k.range(Gk.from + Hk, Gk.to + Jk))
              }
            } else {
              let Hk = Math.min(mk.col, Gk.col),
                Jk = Math.max(mk.col, Gk.col);
              for (let mk = hk; mk <= ck; mk++) {
                let Gk = kk.doc.line(mk),
                  hk = (0, Qk.Z)(Gk.text, Hk, kk.tabSize, !0);
                if (hk < 0) xk.push(Qk.k.cursor(Gk.to));
                else {
                  let mk = (0, Qk.Z)(Gk.text, Jk, kk.tabSize);
                  xk.push(Qk.k.range(Gk.from + hk, Gk.from + mk))
                }
              }
            }
            return xk
          }(kk.state, Gk, Hk);
          return Jk.length ? xk ? Qk.k.create(Jk.concat(hk.RM)) : Qk.k.create(Jk) : hk
        }
      } : null
    }

    function Ic(kk) {
      let mk = (null === kk || void 0 === kk ? void 0 : kk.eventFilter) || (kk => kk.altKey && 0 == kk.button);
      return Ih.mouseSelectionStyle.of(((kk, Gk) => mk(Gk) ? ic(kk, Gk) : null))
    }
    const Tc = {
        Alt: [18, kk => !!kk.altKey],
        Control: [17, kk => !!kk.ctrlKey],
        Shift: [16, kk => !!kk.shiftKey],
        Meta: [91, kk => !!kk.metaKey]
      },
      vc = {
        style: "cursor: crosshair"
      };

    function Sc() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [mk, Gk] = Tc[kk.key || "Alt"],
        Qk = rm.fromClass(class {
          constructor(kk) {
            this.view = kk, this.isDown = !1
          }
          set(kk) {
            this.isDown != kk && (this.isDown = kk, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(kk) {
              this.set(kk.keyCode == mk || Gk(kk))
            },
            keyup(kk) {
              kk.keyCode != mk && Gk(kk) || this.set(!1)
            },
            mousemove(kk) {
              this.set(Gk(kk))
            }
          }
        });
      return [Qk, Ih.contentAttributes.of((kk => {
        var mk;
        return (null === (mk = kk.plugin(Qk)) || void 0 === mk ? void 0 : mk.isDown) ? vc : null
      }))]
    }
    const uc = "-10000px";
    class Dc {
      constructor(kk, mk, Gk, Qk) {
        this.facet = mk, this.createTooltipView = Gk, this.removeTooltipView = Qk, this.input = kk.state.facet(mk), this.tooltips = this.input.filter((kk => kk));
        let hk = null;
        this.tooltipViews = this.tooltips.map((kk => hk = Gk(kk, hk)))
      }
      update(kk, mk) {
        var Gk;
        let Qk = kk.state.facet(this.facet),
          hk = Qk.filter((kk => kk));
        if (Qk === this.input) {
          for (let mk of this.tooltipViews) mk.update && mk.update(kk);
          return !1
        }
        let ck = [],
          xk = mk ? [] : null;
        for (let Hk = 0; Hk < hk.length; Hk++) {
          let Gk = hk[Hk],
            Qk = -1;
          if (Gk) {
            for (let kk = 0; kk < this.tooltips.length; kk++) {
              let mk = this.tooltips[kk];
              mk && mk.create == Gk.create && (Qk = kk)
            }
            if (Qk < 0) ck[Hk] = this.createTooltipView(Gk, Hk ? ck[Hk - 1] : null), xk && (xk[Hk] = !!Gk.above);
            else {
              let Gk = ck[Hk] = this.tooltipViews[Qk];
              xk && (xk[Hk] = mk[Qk]), Gk.update && Gk.update(kk)
            }
          }
        }
        for (let Hk of this.tooltipViews) ck.indexOf(Hk) < 0 && (this.removeTooltipView(Hk), null === (Gk = Hk.destroy) || void 0 === Gk || Gk.call(Hk));
        return mk && (xk.forEach(((kk, Gk) => mk[Gk] = kk)), mk.length = xk.length), this.input = Qk, this.tooltips = hk, this.tooltipViews = ck, !0
      }
    }

    function ac(kk) {
      let mk = kk.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: mk.clientHeight,
        right: mk.clientWidth
      }
    }
    const wc = Qk.o.define({
        combine: kk => {
          var mk, Gk, Qk;
          return {
            position: Pk.ios ? "absolute" : (null === (mk = kk.find((kk => kk.position))) || void 0 === mk ? void 0 : mk.position) || "fixed",
            parent: (null === (Gk = kk.find((kk => kk.parent))) || void 0 === Gk ? void 0 : Gk.parent) || null,
            tooltipSpace: (null === (Qk = kk.find((kk => kk.tooltipSpace))) || void 0 === Qk ? void 0 : Qk.tooltipSpace) || ac
          }
        }
      }),
      Ec = new WeakMap,
      Yc = rm.fromClass(class {
        constructor(kk) {
          this.view = kk, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let mk = kk.state.facet(wc);
          this.position = mk.position, this.parent = mk.parent, this.classes = kk.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Dc(kk, tc, ((kk, mk) => this.createTooltip(kk, mk)), (kk => {
            this.resizeObserver && this.resizeObserver.unobserve(kk.dom), kk.dom.remove()
          })), this.above = this.manager.tooltips.map((kk => !!kk.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((kk => {
            Date.now() > this.lastTransaction - 50 && kk.length > 0 && kk[kk.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), kk.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let kk of this.manager.tooltipViews) this.intersectionObserver.observe(kk.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(kk) {
          kk.transactions.length && (this.lastTransaction = Date.now());
          let mk = this.manager.update(kk, this.above);
          mk && this.observeIntersection();
          let Gk = mk || kk.geometryChanged,
            Qk = kk.state.facet(wc);
          if (Qk.position != this.position && !this.madeAbsolute) {
            this.position = Qk.position;
            for (let kk of this.manager.tooltipViews) kk.dom.style.position = this.position;
            Gk = !0
          }
          if (Qk.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = Qk.parent, this.createContainer();
            for (let kk of this.manager.tooltipViews) this.container.appendChild(kk.dom);
            Gk = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Gk && this.maybeMeasure()
        }
        createTooltip(kk, mk) {
          let Gk = kk.create(this.view),
            Qk = mk ? mk.dom : null;
          if (Gk.dom.classList.add("cm-tooltip"), kk.arrow && !Gk.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let kk = document.createElement("div");
            kk.className = "cm-tooltip-arrow", Gk.dom.appendChild(kk)
          }
          return Gk.dom.style.position = this.position, Gk.dom.style.top = uc, Gk.dom.style.left = "0px", this.container.insertBefore(Gk.dom, Qk), Gk.mount && Gk.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Gk.dom), Gk
        }
        destroy() {
          var kk, mk, Gk;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let Qk of this.manager.tooltipViews) Qk.dom.remove(), null === (kk = Qk.destroy) || void 0 === kk || kk.call(Qk);
          this.parent && this.container.remove(), null === (mk = this.resizeObserver) || void 0 === mk || mk.disconnect(), null === (Gk = this.intersectionObserver) || void 0 === Gk || Gk.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let kk = 1,
            mk = 1,
            Gk = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: kk
            } = this.manager.tooltipViews[0];
            if (Pk.safari) {
              let mk = kk.getBoundingClientRect();
              Gk = Math.abs(mk.top + 1e4) > 1 || Math.abs(mk.left) > 1
            } else Gk = !!kk.offsetParent && kk.offsetParent != this.container.ownerDocument.body
          }
          if (Gk || "absolute" == this.position)
            if (this.parent) {
              let Gk = this.parent.getBoundingClientRect();
              Gk.width && Gk.height && (kk = Gk.width / this.parent.offsetWidth, mk = Gk.height / this.parent.offsetHeight)
            } else({
              scaleX: kk,
              scaleY: mk
            } = this.view.viewState);
          let Qk = this.view.scrollDOM.getBoundingClientRect(),
            hk = dG(this.view);
          return {
            visible: {
              left: Qk.left + hk.left,
              top: Qk.top + hk.top,
              right: Qk.right - hk.right,
              bottom: Qk.bottom - hk.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((kk, mk) => {
              let Gk = this.manager.tooltipViews[mk];
              return Gk.getCoords ? Gk.getCoords(kk.pos) : this.view.coordsAtPos(kk.pos)
            })),
            size: this.manager.tooltipViews.map((kk => {
              let {
                dom: mk
              } = kk;
              return mk.getBoundingClientRect()
            })),
            space: this.view.state.facet(wc).tooltipSpace(this.view),
            scaleX: kk,
            scaleY: mk,
            makeAbsolute: Gk
          }
        }
        writeMeasure(kk) {
          var mk;
          if (kk.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let kk of this.manager.tooltipViews) kk.dom.style.position = "absolute"
          }
          let {
            visible: Gk,
            space: Qk,
            scaleX: hk,
            scaleY: ck
          } = kk, xk = [];
          for (let Hk = 0; Hk < this.manager.tooltips.length; Hk++) {
            let Jk = this.manager.tooltips[Hk],
              dk = this.manager.tooltipViews[Hk],
              {
                dom: Zk
              } = dk,
              jk = kk.pos[Hk],
              Mk = kk.size[Hk];
            if (!jk || !1 !== Jk.clip && (jk.bottom <= Math.max(Gk.top, Qk.top) || jk.top >= Math.min(Gk.bottom, Qk.bottom) || jk.right < Math.max(Gk.left, Qk.left) - .1 || jk.left > Math.min(Gk.right, Qk.right) + .1)) {
              Zk.style.top = uc;
              continue
            }
            let nk = Jk.arrow ? dk.dom.querySelector(".cm-tooltip-arrow") : null,
              ek = nk ? 7 : 0,
              Xk = Mk.right - Mk.left,
              Uk = null !== (mk = Ec.get(dk)) && void 0 !== mk ? mk : Mk.bottom - Mk.top,
              gk = dk.offset || bc,
              lk = this.view.textDirection == Zm.LTR,
              pk = Mk.width > Qk.right - Qk.left ? lk ? Qk.left : Qk.right - Mk.width : lk ? Math.max(Qk.left, Math.min(jk.left - (nk ? 14 : 0) + gk.x, Qk.right - Xk)) : Math.min(Math.max(Qk.left, jk.left - Xk + (nk ? 14 : 0) - gk.x), Qk.right - Xk),
              qk = this.above[Hk];
            !Jk.strictSide && (qk ? jk.top - Uk - ek - gk.y < Qk.top : jk.bottom + Uk + ek + gk.y > Qk.bottom) && qk == Qk.bottom - jk.bottom > jk.top - Qk.top && (qk = this.above[Hk] = !qk);
            let Ck = (qk ? jk.top - Qk.top : Qk.bottom - jk.bottom) - ek;
            if (Ck < Uk && !1 !== dk.resize) {
              if (Ck < this.view.defaultLineHeight) {
                Zk.style.top = uc;
                continue
              }
              Ec.set(dk, Uk), Zk.style.height = (Uk = Ck) / ck + "px"
            } else Zk.style.height && (Zk.style.height = "");
            let Rk = qk ? jk.top - Uk - ek - gk.y : jk.bottom + ek + gk.y,
              Pk = pk + Xk;
            if (!0 !== dk.overlap)
              for (let kk of xk) kk.left < Pk && kk.right > pk && kk.top < Rk + Uk && kk.bottom > Rk && (Rk = qk ? kk.top - Uk - 2 - ek : kk.bottom + ek + 2);
            if ("absolute" == this.position ? (Zk.style.top = (Rk - kk.parent.top) / ck + "px", Oc(Zk, (pk - kk.parent.left) / hk)) : (Zk.style.top = Rk / ck + "px", Oc(Zk, pk / hk)), nk) {
              let kk = jk.left + (lk ? gk.x : -gk.x) - (pk + 14 - 7);
              nk.style.left = kk / hk + "px"
            }!0 !== dk.overlap && xk.push({
              left: pk,
              top: Rk,
              right: Pk,
              bottom: Rk + Uk
            }), Zk.classList.toggle("cm-tooltip-above", qk), Zk.classList.toggle("cm-tooltip-below", !qk), dk.positioned && dk.positioned(kk.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let kk of this.manager.tooltipViews) kk.dom.style.top = uc
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function Oc(kk, mk) {
      let Gk = parseInt(kk.style.left, 10);
      (isNaN(Gk) || Math.abs(mk - Gk) > 1) && (kk.style.left = mk + "px")
    }
    const Kc = Ih.baseTheme({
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
      bc = {
        x: 0,
        y: 0
      },
      tc = Qk.o.define({
        enables: [Yc, Kc]
      }),
      Bc = Qk.o.define({
        combine: kk => kk.reduce(((kk, mk) => kk.concat(mk)), [])
      });
    class Nc {
      static create(kk) {
        return new Nc(kk)
      }
      constructor(kk) {
        this.view = kk, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Dc(kk, Bc, ((kk, mk) => this.createHostedView(kk, mk)), (kk => kk.dom.remove()))
      }
      createHostedView(kk, mk) {
        let Gk = kk.create(this.view);
        return Gk.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Gk.dom, mk ? mk.dom.nextSibling : this.dom.firstChild), this.mounted && Gk.mount && Gk.mount(this.view), Gk
      }
      mount(kk) {
        for (let mk of this.manager.tooltipViews) mk.mount && mk.mount(kk);
        this.mounted = !0
      }
      positioned(kk) {
        for (let mk of this.manager.tooltipViews) mk.positioned && mk.positioned(kk)
      }
      update(kk) {
        this.manager.update(kk)
      }
      destroy() {
        var kk;
        for (let mk of this.manager.tooltipViews) null === (kk = mk.destroy) || void 0 === kk || kk.call(mk)
      }
      passProp(kk) {
        let mk;
        for (let Gk of this.manager.tooltipViews) {
          let Qk = Gk[kk];
          if (void 0 !== Qk)
            if (void 0 === mk) mk = Qk;
            else if (mk !== Qk) return
        }
        return mk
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
    const Wc = tc.compute([Bc], (kk => {
      let mk = kk.facet(Bc);
      return 0 === mk.length ? null : {
        pos: Math.min(...mk.map((kk => kk.pos))),
        end: Math.max(...mk.map((kk => {
          var mk;
          return null !== (mk = kk.end) && void 0 !== mk ? mk : kk.pos
        }))),
        create: Nc.create,
        above: mk[0].above,
        arrow: mk.some((kk => kk.arrow))
      }
    }));
    class Vc {
      constructor(kk, mk, Gk, Qk, hk) {
        this.view = kk, this.source = mk, this.field = Gk, this.setHover = Qk, this.hoverTime = hk, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: kk.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), kk.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), kk.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let kk = Date.now() - this.lastMove.time;
        kk < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - kk) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: kk,
          lastMove: mk
        } = this, Gk = kk.docView.tile.nearest(mk.target);
        if (!Gk) return;
        let Qk, hk = 1;
        if (Gk.isWidget()) Qk = Gk.posAtStart;
        else {
          if (Qk = kk.posAtCoords(mk), null == Qk) return;
          let Gk = kk.coordsAtPos(Qk);
          if (!Gk || mk.y < Gk.top || mk.y > Gk.bottom || mk.x < Gk.left - kk.defaultCharacterWidth || mk.x > Gk.right + kk.defaultCharacterWidth) return;
          let ck = kk.bidiSpans(kk.state.doc.lineAt(Qk)).find((kk => kk.from <= Qk && kk.to >= Qk)),
            xk = ck && ck.dir == Zm.RTL ? -1 : 1;
          hk = mk.x < Gk.left ? -xk : xk
        }
        let ck = this.source(kk, Qk, hk);
        if (null === ck || void 0 === ck ? void 0 : ck.then) {
          let mk = this.pending = {
            pos: Qk
          };
          ck.then((Gk => {
            this.pending == mk && (this.pending = null, !Gk || Array.isArray(Gk) && !Gk.length || kk.dispatch({
              effects: this.setHover.of(Array.isArray(Gk) ? Gk : [Gk])
            }))
          }), (mk => Am(kk.state, mk, "hover tooltip")))
        } else !ck || Array.isArray(ck) && !ck.length || kk.dispatch({
          effects: this.setHover.of(Array.isArray(ck) ? ck : [ck])
        })
      }
      get tooltip() {
        let kk = this.view.plugin(Yc),
          mk = kk ? kk.manager.tooltips.findIndex((kk => kk.create == Nc.create)) : -1;
        return mk > -1 ? kk.manager.tooltipViews[mk] : null
      }
      mousemove(kk) {
        var mk, Gk;
        this.lastMove = {
          x: kk.clientX,
          y: kk.clientY,
          target: kk.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: Qk,
          tooltip: hk
        } = this;
        if (Qk.length && hk && ! function(kk, mk) {
            let Gk, {
              left: Qk,
              right: hk,
              top: ck,
              bottom: xk
            } = kk.getBoundingClientRect();
            if (Gk = kk.querySelector(".cm-tooltip-arrow")) {
              let kk = Gk.getBoundingClientRect();
              ck = Math.min(kk.top, ck), xk = Math.max(kk.bottom, xk)
            }
            return mk.clientX >= Qk - zc && mk.clientX <= hk + zc && mk.clientY >= ck - zc && mk.clientY <= xk + zc
          }(hk.dom, kk) || this.pending) {
          let {
            pos: hk
          } = Qk[0] || this.pending, ck = null !== (Gk = null === (mk = Qk[0]) || void 0 === mk ? void 0 : mk.end) && void 0 !== Gk ? Gk : hk;
          (hk == ck ? this.view.posAtCoords(this.lastMove) == hk : function(kk, mk, Gk, Qk, hk) {
            let ck = kk.scrollDOM.getBoundingClientRect(),
              xk = kk.documentTop + kk.documentPadding.top + kk.contentHeight;
            if (ck.left > Qk || ck.right < Qk || ck.top > hk || Math.min(ck.bottom, xk) < hk) return !1;
            let Hk = kk.posAtCoords({
              x: Qk,
              y: hk
            }, !1);
            return Hk >= mk && Hk <= Gk
          }(this.view, hk, ck, kk.clientX, kk.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(kk) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: mk
        } = this;
        if (mk.length) {
          let {
            tooltip: mk
          } = this;
          mk && mk.dom.contains(kk.relatedTarget) ? this.watchTooltipLeave(mk.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(kk) {
        let mk = Gk => {
          kk.removeEventListener("mouseleave", mk), this.active.length && !this.view.dom.contains(Gk.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        kk.addEventListener("mouseleave", mk)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const zc = 4;

    function Ac(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Gk = Qk.C.define(),
        hk = Qk.G.define({
          create: () => [],
          update(kk, hk) {
            if (kk.length && (mk.hideOnChange && (hk.docChanged || hk.selection) ? kk = [] : mk.hideOn && (kk = kk.filter((kk => !mk.hideOn(hk, kk)))), hk.docChanged)) {
              let mk = [];
              for (let Gk of kk) {
                let kk = hk.changes.mapPos(Gk.pos, -1, Qk.p.TrackDel);
                if (null != kk) {
                  let Qk = Object.assign(Object.create(null), Gk);
                  Qk.pos = kk, null != Qk.end && (Qk.end = hk.changes.mapPos(Qk.end)), mk.push(Qk)
                }
              }
              kk = mk
            }
            for (let mk of hk.effects) mk.is(Gk) && (kk = mk.value), mk.is(Fc) && (kk = []);
            return kk
          },
          provide: kk => Bc.from(kk)
        });
      return {
        active: hk,
        extension: [hk, rm.define((Qk => new Vc(Qk, kk, hk, Gk, mk.hoverTime || 300))), Wc]
      }
    }

    function yc(kk, mk) {
      let Gk = kk.plugin(Yc);
      if (!Gk) return null;
      let Qk = Gk.manager.tooltips.indexOf(mk);
      return Qk < 0 ? null : Gk.manager.tooltipViews[Qk]
    }
    const Fc = Qk.C.define();
    const fc = Qk.o.define({
      combine(kk) {
        let mk, Gk;
        for (let Qk of kk) mk = mk || Qk.topContainer, Gk = Gk || Qk.bottomContainer;
        return {
          topContainer: mk,
          bottomContainer: Gk
        }
      }
    });

    function rc(kk, mk) {
      let Gk = kk.plugin(sc),
        Qk = Gk ? Gk.specs.indexOf(mk) : -1;
      return Qk > -1 ? Gk.panels[Qk] : null
    }
    const sc = rm.fromClass(class {
      constructor(kk) {
        this.input = kk.state.facet(Gx), this.specs = this.input.filter((kk => kk)), this.panels = this.specs.map((mk => mk(kk)));
        let mk = kk.state.facet(fc);
        this.top = new kx(kk, !0, mk.topContainer), this.bottom = new kx(kk, !1, mk.bottomContainer), this.top.sync(this.panels.filter((kk => kk.top))), this.bottom.sync(this.panels.filter((kk => !kk.top)));
        for (let Gk of this.panels) Gk.dom.classList.add("cm-panel"), Gk.mount && Gk.mount()
      }
      update(kk) {
        let mk = kk.state.facet(fc);
        this.top.container != mk.topContainer && (this.top.sync([]), this.top = new kx(kk.view, !0, mk.topContainer)), this.bottom.container != mk.bottomContainer && (this.bottom.sync([]), this.bottom = new kx(kk.view, !1, mk.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Gk = kk.state.facet(Gx);
        if (Gk != this.input) {
          let mk = Gk.filter((kk => kk)),
            Qk = [],
            hk = [],
            ck = [],
            xk = [];
          for (let Gk of mk) {
            let mk, Hk = this.specs.indexOf(Gk);
            Hk < 0 ? (mk = Gk(kk.view), xk.push(mk)) : (mk = this.panels[Hk], mk.update && mk.update(kk)), Qk.push(mk), (mk.top ? hk : ck).push(mk)
          }
          this.specs = mk, this.panels = Qk, this.top.sync(hk), this.bottom.sync(ck);
          for (let kk of xk) kk.dom.classList.add("cm-panel"), kk.mount && kk.mount()
        } else
          for (let Qk of this.panels) Qk.update && Qk.update(kk)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: kk => Ih.scrollMargins.of((mk => {
        let Gk = mk.plugin(kk);
        return Gk && {
          top: Gk.top.scrollMargin(),
          bottom: Gk.bottom.scrollMargin()
        }
      }))
    });
    class kx {
      constructor(kk, mk, Gk) {
        this.view = kk, this.top = mk, this.container = Gk, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(kk) {
        for (let mk of this.panels) mk.destroy && kk.indexOf(mk) < 0 && mk.destroy();
        this.panels = kk, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let kk = this.container || this.view.dom;
          kk.insertBefore(this.dom, this.top ? kk.firstChild : null)
        }
        let kk = this.dom.firstChild;
        for (let mk of this.panels)
          if (mk.dom.parentNode == this.dom) {
            for (; kk != mk.dom;) kk = mx(kk);
            kk = kk.nextSibling
          } else this.dom.insertBefore(mk.dom, kk);
        for (; kk;) kk = mx(kk)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let kk of this.classes.split(" ")) kk && this.container.classList.remove(kk);
          for (let kk of (this.classes = this.view.themeClasses).split(" ")) kk && this.container.classList.add(kk)
        }
      }
    }

    function mx(kk) {
      let mk = kk.nextSibling;
      return kk.remove(), mk
    }
    const Gx = Qk.o.define({
      enables: sc
    });

    function Qx(kk, mk) {
      let Gk, hk = new Promise((kk => Gk = kk)),
        ck = kk => function(kk, mk, Gk) {
          let Qk = mk.content ? mk.content(kk, (() => xk(null))) : null;
          if (!Qk) {
            if (Qk = (0, jk.b)("form"), mk.input) {
              let kk = (0, jk.b)("input", mk.input);
              /^(text|password|number|email|tel|url)$/.test(kk.type) && kk.classList.add("cm-textfield"), kk.name || (kk.name = "input"), Qk.appendChild((0, jk.b)("label", (mk.label || "") + ": ", kk))
            } else Qk.appendChild(document.createTextNode(mk.label || ""));
            Qk.appendChild(document.createTextNode(" ")), Qk.appendChild((0, jk.b)("button", {
              class: "cm-button",
              type: "submit"
            }, mk.submitLabel || "OK"))
          }
          let hk = "FORM" == Qk.nodeName ? [Qk] : Qk.querySelectorAll("form");
          for (let Hk = 0; Hk < hk.length; Hk++) {
            let kk = hk[Hk];
            kk.addEventListener("keydown", (mk => {
              27 == mk.keyCode ? (mk.preventDefault(), xk(null)) : 13 == mk.keyCode && (mk.preventDefault(), xk(kk))
            })), kk.addEventListener("submit", (mk => {
              mk.preventDefault(), xk(kk)
            }))
          }
          let ck = (0, jk.b)("div", Qk, (0, jk.b)("button", {
            onclick: () => xk(null),
            "aria-label": kk.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          mk.class && (ck.className = mk.class);

          function xk(mk) {
            ck.contains(ck.ownerDocument.activeElement) && kk.focus(), Gk(mk)
          }
          return ck.classList.add("cm-dialog"), {
            dom: ck,
            top: mk.top,
            mount: () => {
              if (mk.focus) {
                let kk;
                kk = "string" == typeof mk.focus ? Qk.querySelector(mk.focus) : Qk.querySelector("input") || Qk.querySelector("button"), kk && "select" in kk ? kk.select() : kk && "focus" in kk && kk.focus()
              }
            }
          }
        }(kk, mk, Gk);
      kk.state.field(hx, !1) ? kk.dispatch({
        effects: cx.of(ck)
      }) : kk.dispatch({
        effects: Qk.C.appendConfig.of(hx.init((() => [ck])))
      });
      let xk = xx.of(ck);
      return {
        close: xk,
        result: hk.then((mk => ((kk.win.queueMicrotask || (mk => kk.win.setTimeout(mk, 10)))((() => {
          kk.state.field(hx).indexOf(ck) > -1 && kk.dispatch({
            effects: xk
          })
        })), mk)))
      }
    }
    const hx = Qk.G.define({
        create: () => [],
        update(kk, mk) {
          for (let Gk of mk.effects) Gk.is(cx) ? kk = [Gk.value].concat(kk) : Gk.is(xx) && (kk = kk.filter((kk => kk != Gk.value)));
          return kk
        },
        provide: kk => Gx.computeN([kk], (mk => mk.field(kk)))
      }),
      cx = Qk.C.define(),
      xx = Qk.C.define();
    class Hx extends Qk.y {
      compare(kk) {
        return this == kk || this.constructor == kk.constructor && this.eq(kk)
      }
      eq(kk) {
        return !1
      }
      destroy(kk) {}
    }
    Hx.prototype.elementClass = "", Hx.prototype.toDOM = void 0, Hx.prototype.mapMode = Qk.p.TrackBefore, Hx.prototype.startSide = Hx.prototype.endSide = -1, Hx.prototype.point = !0;
    const Jx = Qk.o.define(),
      dx = Qk.o.define(),
      Zx = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => Qk.w.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      jx = Qk.o.define();

    function Mx(kk) {
      return [ex(), jx.of({
        ...Zx,
        ...kk
      })]
    }
    const nx = Qk.o.define({
      combine: kk => kk.some((kk => kk))
    });

    function ex(kk) {
      let mk = [Xx];
      return kk && !1 === kk.fixed && mk.push(nx.of(!0)), mk
    }
    const Xx = rm.fromClass(class {
      constructor(kk) {
        this.view = kk, this.domAfter = null, this.prevViewport = kk.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = kk.state.facet(jx).map((mk => new px(kk, mk))), this.fixed = !kk.state.facet(nx);
        for (let mk of this.gutters) "after" == mk.config.side ? this.getDOMAfter().appendChild(mk.dom) : this.dom.appendChild(mk.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), kk.scrollDOM.insertBefore(this.dom, kk.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(kk) {
        if (this.updateGutters(kk)) {
          let mk = this.prevViewport,
            Gk = kk.view.viewport,
            Qk = Math.min(mk.to, Gk.to) - Math.max(mk.from, Gk.from);
          this.syncGutters(Qk < .8 * (Gk.to - Gk.from))
        }
        if (kk.geometryChanged) {
          let kk = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = kk, this.domAfter && (this.domAfter.style.minHeight = kk)
        }
        this.view.state.facet(nx) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = kk.view.viewport
      }
      syncGutters(kk) {
        let mk = this.dom.nextSibling;
        kk && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Gk = Qk.w.iter(this.view.state.facet(Jx), this.view.viewport.from),
          hk = [],
          ck = this.gutters.map((kk => new lx(kk, this.view.viewport, -this.view.documentPadding.top)));
        for (let Qk of this.view.viewportLineBlocks)
          if (hk.length && (hk = []), Array.isArray(Qk.type)) {
            let kk = !0;
            for (let mk of Qk.type)
              if (mk.type == uk.Text && kk) {
                gx(Gk, hk, mk.from);
                for (let kk of ck) kk.line(this.view, mk, hk);
                kk = !1
              } else if (mk.widget)
              for (let kk of ck) kk.widget(this.view, mk)
          } else if (Qk.type == uk.Text) {
          gx(Gk, hk, Qk.from);
          for (let kk of ck) kk.line(this.view, Qk, hk)
        } else if (Qk.widget)
          for (let kk of ck) kk.widget(this.view, Qk);
        for (let Qk of ck) Qk.finish();
        kk && (this.view.scrollDOM.insertBefore(this.dom, mk), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(kk) {
        let mk = kk.startState.facet(jx),
          Gk = kk.state.facet(jx),
          hk = kk.docChanged || kk.heightChanged || kk.viewportChanged || !Qk.w.eq(kk.startState.facet(Jx), kk.state.facet(Jx), kk.view.viewport.from, kk.view.viewport.to);
        if (mk == Gk)
          for (let Qk of this.gutters) Qk.update(kk) && (hk = !0);
        else {
          hk = !0;
          let Qk = [];
          for (let hk of Gk) {
            let Gk = mk.indexOf(hk);
            Gk < 0 ? Qk.push(new px(this.view, hk)) : (this.gutters[Gk].update(kk), Qk.push(this.gutters[Gk]))
          }
          for (let kk of this.gutters) kk.dom.remove(), Qk.indexOf(kk) < 0 && kk.destroy();
          for (let kk of Qk) "after" == kk.config.side ? this.getDOMAfter().appendChild(kk.dom) : this.dom.appendChild(kk.dom);
          this.gutters = Qk
        }
        return hk
      }
      destroy() {
        for (let kk of this.gutters) kk.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: kk => Ih.scrollMargins.of((mk => {
        let Gk = mk.plugin(kk);
        if (!Gk || 0 == Gk.gutters.length || !Gk.fixed) return null;
        let Qk = Gk.dom.offsetWidth * mk.scaleX,
          hk = Gk.domAfter ? Gk.domAfter.offsetWidth * mk.scaleX : 0;
        return mk.textDirection == Zm.LTR ? {
          left: Qk,
          right: hk
        } : {
          right: Qk,
          left: hk
        }
      }))
    });

    function Ux(kk) {
      return Array.isArray(kk) ? kk : [kk]
    }

    function gx(kk, mk, Gk) {
      for (; kk.value && kk.from <= Gk;) kk.from == Gk && mk.push(kk.value), kk.next()
    }
    class lx {
      constructor(kk, mk, Gk) {
        this.gutter = kk, this.height = Gk, this.i = 0, this.cursor = Qk.w.iter(kk.markers, mk.from)
      }
      addElement(kk, mk, Gk) {
        let {
          gutter: Qk
        } = this, hk = (mk.top - this.height) / kk.scaleY, ck = mk.height / kk.scaleY;
        if (this.i == Qk.elements.length) {
          let mk = new qx(kk, ck, hk, Gk);
          Qk.elements.push(mk), Qk.dom.appendChild(mk.dom)
        } else Qk.elements[this.i].update(kk, ck, hk, Gk);
        this.height = mk.bottom, this.i++
      }
      line(kk, mk, Gk) {
        let Qk = [];
        gx(this.cursor, Qk, mk.from), Gk.length && (Qk = Qk.concat(Gk));
        let hk = this.gutter.config.lineMarker(kk, mk, Qk);
        hk && Qk.unshift(hk);
        let ck = this.gutter;
        (0 != Qk.length || ck.config.renderEmptyElements) && this.addElement(kk, mk, Qk)
      }
      widget(kk, mk) {
        let Gk = this.gutter.config.widgetMarker(kk, mk.widget, mk),
          Qk = Gk ? [Gk] : null;
        for (let hk of kk.state.facet(dx)) {
          let Gk = hk(kk, mk.widget, mk);
          Gk && (Qk || (Qk = [])).push(Gk)
        }
        Qk && this.addElement(kk, mk, Qk)
      }
      finish() {
        let kk = this.gutter;
        for (; kk.elements.length > this.i;) {
          let mk = kk.elements.pop();
          kk.dom.removeChild(mk.dom), mk.destroy()
        }
      }
    }
    class px {
      constructor(kk, mk) {
        this.view = kk, this.config = mk, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Gk in mk.domEventHandlers) this.dom.addEventListener(Gk, (Qk => {
          let hk, ck = Qk.target;
          if (ck != this.dom && this.dom.contains(ck)) {
            for (; ck.parentNode != this.dom;) ck = ck.parentNode;
            let kk = ck.getBoundingClientRect();
            hk = (kk.top + kk.bottom) / 2
          } else hk = Qk.clientY;
          let xk = kk.lineBlockAtHeight(hk - kk.documentTop);
          mk.domEventHandlers[Gk](kk, xk, Qk) && Qk.preventDefault()
        }));
        this.markers = Ux(mk.markers(kk)), mk.initialSpacer && (this.spacer = new qx(kk, 0, 0, [mk.initialSpacer(kk)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(kk) {
        let mk = this.markers;
        if (this.markers = Ux(this.config.markers(kk.view)), this.spacer && this.config.updateSpacer) {
          let mk = this.config.updateSpacer(this.spacer.markers[0], kk);
          mk != this.spacer.markers[0] && this.spacer.update(kk.view, 0, 0, [mk])
        }
        let Gk = kk.view.viewport;
        return !Qk.w.eq(this.markers, mk, Gk.from, Gk.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(kk)
      }
      destroy() {
        for (let kk of this.elements) kk.destroy()
      }
    }
    class qx {
      constructor(kk, mk, Gk, Qk) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(kk, mk, Gk, Qk)
      }
      update(kk, mk, Gk, Qk) {
        this.height != mk && (this.height = mk, this.dom.style.height = mk + "px"), this.above != Gk && (this.dom.style.marginTop = (this.above = Gk) ? Gk + "px" : ""),
          function(kk, mk) {
            if (kk.length != mk.length) return !1;
            for (let Gk = 0; Gk < kk.length; Gk++)
              if (!kk[Gk].compare(mk[Gk])) return !1;
            return !0
          }(this.markers, Qk) || this.setMarkers(kk, Qk)
      }
      setMarkers(kk, mk) {
        let Gk = "cm-gutterElement",
          Qk = this.dom.firstChild;
        for (let hk = 0, ck = 0;;) {
          let xk = ck,
            Hk = hk < mk.length ? mk[hk++] : null,
            Jk = !1;
          if (Hk) {
            let kk = Hk.elementClass;
            kk && (Gk += " " + kk);
            for (let mk = ck; mk < this.markers.length; mk++)
              if (this.markers[mk].compare(Hk)) {
                xk = mk, Jk = !0;
                break
              }
          } else xk = this.markers.length;
          for (; ck < xk;) {
            let kk = this.markers[ck++];
            if (kk.toDOM) {
              kk.destroy(Qk);
              let mk = Qk.nextSibling;
              Qk.remove(), Qk = mk
            }
          }
          if (!Hk) break;
          Hk.toDOM && (Jk ? Qk = Qk.nextSibling : this.dom.insertBefore(Hk.toDOM(kk), Qk)), Jk && ck++
        }
        this.dom.className = Gk, this.markers = mk
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const Cx = Qk.o.define(),
      ox = Qk.o.define(),
      Rx = Qk.o.define({
        combine: kk => (0, Qk.U)(kk, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(kk, mk) {
            let Gk = Object.assign({}, kk);
            for (let Qk in mk) {
              let kk = Gk[Qk],
                hk = mk[Qk];
              Gk[Qk] = kk ? (mk, Gk, Qk) => kk(mk, Gk, Qk) || hk(mk, Gk, Qk) : hk
            }
            return Gk
          }
        })
      });
    class Px extends Hx {
      constructor(kk) {
        super(), this.number = kk
      }
      eq(kk) {
        return this.number == kk.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function Lx(kk, mk) {
      return kk.state.facet(Rx).formatNumber(mk, kk.state)
    }
    const ix = jx.compute([Rx], (kk => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: kk => kk.state.facet(Cx),
      lineMarker: (kk, mk, Gk) => Gk.some((kk => kk.toDOM)) ? null : new Px(Lx(kk, kk.state.doc.lineAt(mk.from).number)),
      widgetMarker: (kk, mk, Gk) => {
        for (let Qk of kk.state.facet(ox)) {
          let hk = Qk(kk, mk, Gk);
          if (hk) return hk
        }
        return null
      },
      lineMarkerChange: kk => kk.startState.facet(Rx) != kk.state.facet(Rx),
      initialSpacer: kk => new Px(Lx(kk, Tx(kk.state.doc.lines))),
      updateSpacer(kk, mk) {
        let Gk = Lx(mk.view, Tx(mk.view.state.doc.lines));
        return Gk == kk.number ? kk : new Px(Gk)
      },
      domEventHandlers: kk.facet(Rx).domEventHandlers,
      side: "before"
    })));

    function Ix() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Rx.of(kk), ex(), ix]
    }

    function Tx(kk) {
      let mk = 9;
      for (; mk < kk;) mk = 10 * mk + 9;
      return mk
    }
    const vx = new class extends Hx {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      Sx = Jx.compute(["selection"], (kk => {
        let mk = [],
          Gk = -1;
        for (let Qk of kk.selection.RM) {
          let hk = kk.doc.lineAt(Qk.head).from;
          hk > Gk && (Gk = hk, mk.push(vx.range(hk)))
        }
        return Qk.w.of(mk)
      }));

    function ux() {
      return Sx
    }
  },
  54609: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => ek,
      c: () => Qk,
      f: () => nk,
      h: () => xk,
      j: () => Zk,
      n: () => dk,
      q: () => ak,
      t: () => Ek,
      w: () => wk
    });
    const Qk = 1024;
    let hk = 0;
    class ck {
      constructor(kk, mk) {
        this.from = kk, this.to = mk
      }
    }
    class xk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = hk++, this.perNode = !!kk.perNode, this.deserialize = kk.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = kk.combine || null
      }
      add(kk) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof kk && (kk = dk.match(kk)), mk => {
          let Gk = kk(mk);
          return void 0 === Gk ? null : [this, Gk]
        }
      }
    }
    xk.closedBy = new xk({
      deserialize: kk => kk.split(" ")
    }), xk.openedBy = new xk({
      deserialize: kk => kk.split(" ")
    }), xk.group = new xk({
      deserialize: kk => kk.split(" ")
    }), xk.isolate = new xk({
      deserialize: kk => {
        if (kk && "rtl" != kk && "ltr" != kk && "auto" != kk) throw new RangeError("Invalid value for isolate: " + kk);
        return kk || "auto"
      }
    }), xk.contextHash = new xk({
      perNode: !0
    }), xk.lookAhead = new xk({
      perNode: !0
    }), xk.mounted = new xk({
      perNode: !0
    });
    class Hk {
      constructor(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = kk, this.overlay = mk, this.parser = Gk, this.bracketed = Qk
      }
      static get(kk) {
        return kk && kk.props && kk.props[xk.mounted.id]
      }
    }
    const Jk = Object.create(null);
    class dk {
      constructor(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = kk, this.props = mk, this.id = Gk, this.flags = Qk
      }
      static define(kk) {
        let mk = kk.props && kk.props.length ? Object.create(null) : Jk,
          Gk = (kk.top ? 1 : 0) | (kk.skipped ? 2 : 0) | (kk.error ? 4 : 0) | (null == kk.name ? 8 : 0),
          Qk = new dk(kk.name || "", mk, kk.id, Gk);
        if (kk.props)
          for (let hk of kk.props)
            if (Array.isArray(hk) || (hk = hk(Qk)), hk) {
              if (hk[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              mk[hk[0].id] = hk[1]
            } return Qk
      }
      prop(kk) {
        return this.props[kk.id]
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
      is(kk) {
        if ("string" == typeof kk) {
          if (this.name == kk) return !0;
          let mk = this.prop(xk.group);
          return !!mk && mk.indexOf(kk) > -1
        }
        return this.id == kk
      }
      static match(kk) {
        let mk = Object.create(null);
        for (let Gk in kk)
          for (let Qk of Gk.split(" ")) mk[Qk] = kk[Gk];
        return kk => {
          for (let Gk = kk.prop(xk.group), Qk = -1; Qk < (Gk ? Gk.length : 0); Qk++) {
            let hk = mk[Qk < 0 ? kk.name : Gk[Qk]];
            if (hk) return hk
          }
        }
      }
    }
    dk.none = new dk("", Object.create(null), 0, 8);
    class Zk {
      constructor(kk) {
        this.types = kk;
        for (let mk = 0; mk < kk.length; mk++)
          if (kk[mk].id != mk) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let kk = [];
        for (var mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        for (let hk of this.types) {
          let mk = null;
          for (let kk of Gk) {
            let Gk = kk(hk);
            if (Gk) {
              mk || (mk = Object.assign({}, hk.props));
              let kk = Gk[1],
                Qk = Gk[0];
              Qk.combine && Qk.id in mk && (kk = Qk.combine(mk[Qk.id], kk)), mk[Qk.id] = kk
            }
          }
          kk.push(mk ? new dk(hk.name, mk, hk.id, hk.flags) : hk)
        }
        return new Zk(kk)
      }
    }
    const jk = new WeakMap,
      Mk = new WeakMap;
    var nk;
    ! function(kk) {
      kk[kk.ExcludeBuffers = 1] = "ExcludeBuffers", kk[kk.IncludeAnonymous = 2] = "IncludeAnonymous", kk[kk.IgnoreMounts = 4] = "IgnoreMounts", kk[kk.IgnoreOverlays = 8] = "IgnoreOverlays", kk[kk.EnterBracketed = 16] = "EnterBracketed"
    }(nk || (nk = {}));
    class ek {
      constructor(kk, mk, Gk, Qk, hk) {
        if (this.type = kk, this.children = mk, this.positions = Gk, this.length = Qk, this.props = null, hk && hk.length) {
          this.props = Object.create(null);
          for (let [kk, mk] of hk) this.props["number" == typeof kk ? kk : kk.id] = mk
        }
      }
      toString() {
        let kk = Hk.get(this);
        if (kk && !kk.overlay) return kk.tree.toString();
        let mk = "";
        for (let Gk of this.children) {
          let kk = Gk.toString();
          kk && (mk && (mk += ","), mk += kk)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (mk.length ? "(" + mk + ")" : "") : mk
      }
      cursor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new Tk(this.topNode, kk)
      }
      cursorAt(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gk = jk.get(this) || this.topNode,
          Qk = new Tk(Gk);
        return Qk.moveTo(kk, mk), jk.set(this, Qk._tree), Qk
      }
      get topNode() {
        return new qk(this, 0, 0, null)
      }
      resolve(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gk = lk(jk.get(this) || this.topNode, kk, mk, !1);
        return jk.set(this, Gk), Gk
      }
      resolveInner(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gk = lk(Mk.get(this) || this.topNode, kk, mk, !0);
        return Mk.set(this, Gk), Gk
      }
      resolveStack(kk) {
        return function(kk, mk, Gk) {
          let Qk = kk.resolveInner(mk, Gk),
            hk = null;
          for (let ck = Qk instanceof qk ? Qk : Qk.context.parent; ck; ck = ck.parent)
            if (ck.index < 0) {
              let kk = ck.parent;
              (hk || (hk = [Qk])).push(kk.resolve(mk, Gk)), ck = kk
            } else {
              let kk = Hk.get(ck.tree);
              if (kk && kk.overlay && kk.overlay[0].from <= mk && kk.overlay[kk.overlay.length - 1].to >= mk) {
                let xk = new qk(kk.tree, kk.overlay[0].from + ck.from, -1, ck);
                (hk || (hk = [Qk])).push(lk(xk, mk, Gk, !1))
              }
            } return hk ? ik(hk) : Qk
        }(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(kk) {
        let {
          enter: mk,
          leave: Gk,
          from: Qk = 0,
          to: hk = this.length
        } = kk, ck = kk.mode || 0, xk = (ck & nk.IncludeAnonymous) > 0;
        for (let Hk = this.cursor(ck | nk.IncludeAnonymous);;) {
          let kk = !1;
          if (Hk.from <= hk && Hk.to >= Qk && (!xk && Hk.type.isAnonymous || !1 !== mk(Hk))) {
            if (Hk.firstChild()) continue;
            kk = !0
          }
          for (; kk && Gk && (xk || !Hk.type.isAnonymous) && Gk(Hk), !Hk.nextSibling();) {
            if (!Hk.parent()) return;
            kk = !0
          }
        }
      }
      prop(kk) {
        return kk.perNode ? this.props ? this.props[kk.id] : void 0 : this.type.prop(kk)
      }
      get propValues() {
        let kk = [];
        if (this.props)
          for (let mk in this.props) kk.push([+mk, this.props[mk]]);
        return kk
      }
      balance() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Dk(dk.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((kk, mk, Gk) => new ek(this.type, kk, mk, Gk, this.propValues)), kk.makeTree || ((kk, mk, Gk) => new ek(dk.none, kk, mk, Gk)))
      }
      static build(kk) {
        return function(kk) {
          var mk;
          let {
            buffer: Gk,
            nodeSet: hk,
            maxBufferLength: ck = Qk,
            reused: Hk = [],
            minRepeatType: Jk = hk.types.length
          } = kk, dk = Array.isArray(Gk) ? new Xk(Gk, Gk.length) : Gk, Zk = hk.types, jk = 0, Mk = 0;

          function nk(kk, mk, Gk, Qk, xk, ek) {
            let {
              id: Xk,
              start: Pk,
              end: Lk,
              size: ik
            } = dk, Ik = Mk, Tk = jk;
            if (ik < 0) {
              if (dk.next(), -1 == ik) {
                let mk = Hk[Xk];
                return Gk.push(mk), void Qk.push(Pk - kk)
              }
              if (-3 == ik) return void(jk = Xk);
              if (-4 == ik) return void(Mk = Xk);
              throw new RangeError(`Unrecognized record size: ${ik}`)
            }
            let vk, Sk, uk = Zk[Xk],
              ak = Pk - kk;
            if (Lk - Pk <= ck && (Sk = Ck(dk.pos - mk, xk))) {
              let mk = new Uint16Array(Sk.size - Sk.skip),
                Gk = dk.pos - Sk.size,
                Qk = mk.length;
              for (; dk.pos > Gk;) Qk = Rk(Sk.start, mk, Qk);
              vk = new Uk(mk, Lk - Sk.start, hk), ak = Sk.start - kk
            } else {
              let kk = dk.pos - ik;
              dk.next();
              let mk = [],
                Gk = [],
                Qk = Xk >= Jk ? Xk : -1,
                hk = 0,
                xk = Lk;
              for (; dk.pos > kk;) Qk >= 0 && dk.id == Qk && dk.size >= 0 ? (dk.end <= xk - ck && (pk(mk, Gk, Pk, hk, dk.end, xk, Qk, Ik, Tk), hk = mk.length, xk = dk.end), dk.next()) : ek > 2500 ? gk(Pk, kk, mk, Gk) : nk(Pk, kk, mk, Gk, Qk, ek + 1);
              if (Qk >= 0 && hk > 0 && hk < mk.length && pk(mk, Gk, Pk, hk, Pk, xk, Qk, Ik, Tk), mk.reverse(), Gk.reverse(), Qk > -1 && hk > 0) {
                let kk = lk(uk, Tk);
                vk = Dk(uk, mk, Gk, 0, mk.length, 0, Lk - Pk, kk, kk)
              } else vk = qk(uk, mk, Gk, Lk - Pk, Ik - Lk, Tk)
            }
            Gk.push(vk), Qk.push(ak)
          }

          function gk(kk, mk, Gk, Qk) {
            let xk = [],
              Hk = 0,
              Jk = -1;
            for (; dk.pos > mk;) {
              let {
                id: kk,
                start: mk,
                end: Gk,
                size: Qk
              } = dk;
              if (Qk > 4) dk.next();
              else {
                if (Jk > -1 && mk < Jk) break;
                Jk < 0 && (Jk = Gk - ck), xk.push(kk, mk, Gk), Hk++, dk.next()
              }
            }
            if (Hk) {
              let mk = new Uint16Array(4 * Hk),
                ck = xk[xk.length - 2];
              for (let kk = xk.length - 3, Gk = 0; kk >= 0; kk -= 3) mk[Gk++] = xk[kk], mk[Gk++] = xk[kk + 1] - ck, mk[Gk++] = xk[kk + 2] - ck, mk[Gk++] = Gk;
              Gk.push(new Uk(mk, xk[2] - ck, hk)), Qk.push(ck - kk)
            }
          }

          function lk(kk, mk) {
            return (Gk, Qk, hk) => {
              let ck, Hk, Jk = 0,
                dk = Gk.length - 1;
              if (dk >= 0 && (ck = Gk[dk]) instanceof ek) {
                if (!dk && ck.type == kk && ck.length == hk) return ck;
                (Hk = ck.prop(xk.lookAhead)) && (Jk = Qk[dk] + ck.length + Hk)
              }
              return qk(kk, Gk, Qk, hk, Jk, mk)
            }
          }

          function pk(kk, mk, Gk, Qk, ck, xk, Hk, Jk, dk) {
            let Zk = [],
              jk = [];
            for (; kk.length > Qk;) Zk.push(kk.pop()), jk.push(mk.pop() + Gk - ck);
            kk.push(qk(hk.types[Hk], Zk, jk, xk - ck, Jk - xk, dk)), mk.push(ck - Gk)
          }

          function qk(kk, mk, Gk, Qk, hk, ck, Hk) {
            if (ck) {
              let kk = [xk.contextHash, ck];
              Hk = Hk ? [kk].concat(Hk) : [kk]
            }
            if (hk > 25) {
              let kk = [xk.lookAhead, hk];
              Hk = Hk ? [kk].concat(Hk) : [kk]
            }
            return new ek(kk, mk, Gk, Qk, Hk)
          }

          function Ck(kk, mk) {
            let Gk = dk.fork(),
              Qk = 0,
              hk = 0,
              xk = 0,
              Hk = Gk.end - ck,
              Zk = {
                size: 0,
                start: 0,
                skip: 0
              };
            kk: for (let ck = Gk.pos - kk; Gk.pos > ck;) {
              let kk = Gk.size;
              if (Gk.id == mk && kk >= 0) {
                Zk.size = Qk, Zk.start = hk, Zk.skip = xk, xk += 4, Qk += 4, Gk.next();
                continue
              }
              let dk = Gk.pos - kk;
              if (kk < 0 || dk < ck || Gk.start < Hk) break;
              let jk = Gk.id >= Jk ? 4 : 0,
                Mk = Gk.start;
              for (Gk.next(); Gk.pos > dk;) {
                if (Gk.size < 0) {
                  if (-3 != Gk.size && -4 != Gk.size) break kk;
                  jk += 4
                } else Gk.id >= Jk && (jk += 4);
                Gk.next()
              }
              hk = Mk, Qk += kk, xk += jk
            }
            return (mk < 0 || Qk == kk) && (Zk.size = Qk, Zk.start = hk, Zk.skip = xk), Zk.size > 4 ? Zk : void 0
          }

          function Rk(kk, mk, Gk) {
            let {
              id: Qk,
              start: hk,
              end: ck,
              size: xk
            } = dk;
            if (dk.next(), xk >= 0 && Qk < Jk) {
              let Hk = Gk;
              if (xk > 4) {
                let Qk = dk.pos - (xk - 4);
                for (; dk.pos > Qk;) Gk = Rk(kk, mk, Gk)
              }
              mk[--Gk] = Hk, mk[--Gk] = ck - kk, mk[--Gk] = hk - kk, mk[--Gk] = Qk
            } else - 3 == xk ? jk = Qk : -4 == xk && (Mk = Qk);
            return Gk
          }
          let Pk = [],
            Lk = [];
          for (; dk.pos > 0;) nk(kk.start || 0, kk.bufferStart || 0, Pk, Lk, -1, 0);
          let ik = null !== (mk = kk.length) && void 0 !== mk ? mk : Pk.length ? Lk[0] + Pk[0].length : 0;
          return new ek(Zk[kk.topID], Pk.reverse(), Lk.reverse(), ik)
        }(kk)
      }
    }
    ek.empty = new ek(dk.none, [], [], 0);
    class Xk {
      constructor(kk, mk) {
        this.buffer = kk, this.index = mk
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
        return new Xk(this.buffer, this.index)
      }
    }
    class Uk {
      constructor(kk, mk, Gk) {
        this.buffer = kk, this.length = mk, this.set = Gk
      }
      get type() {
        return dk.none
      }
      toString() {
        let kk = [];
        for (let mk = 0; mk < this.buffer.length;) kk.push(this.childString(mk)), mk = this.buffer[mk + 3];
        return kk.join(",")
      }
      childString(kk) {
        let mk = this.buffer[kk],
          Gk = this.buffer[kk + 3],
          Qk = this.set.types[mk],
          hk = Qk.name;
        if (/\W/.test(hk) && !Qk.isError && (hk = JSON.stringify(hk)), Gk == (kk += 4)) return hk;
        let ck = [];
        for (; kk < Gk;) ck.push(this.childString(kk)), kk = this.buffer[kk + 3];
        return hk + "(" + ck.join(",") + ")"
      }
      findChild(kk, mk, Gk, Qk, hk) {
        let {
          buffer: ck
        } = this, xk = -1;
        for (let Hk = kk; Hk != mk && !(gk(hk, Qk, ck[Hk + 1], ck[Hk + 2]) && (xk = Hk, Gk > 0)); Hk = ck[Hk + 3]);
        return xk
      }
      slice(kk, mk, Gk) {
        let Qk = this.buffer,
          hk = new Uint16Array(mk - kk),
          ck = 0;
        for (let xk = kk, Hk = 0; xk < mk;) {
          hk[Hk++] = Qk[xk++], hk[Hk++] = Qk[xk++] - Gk;
          let mk = hk[Hk++] = Qk[xk++] - Gk;
          hk[Hk++] = Qk[xk++] - kk, ck = Math.max(ck, mk)
        }
        return new Uk(hk, ck, this.set)
      }
    }

    function gk(kk, mk, Gk, Qk) {
      switch (kk) {
        case -2:
          return Gk < mk;
        case -1:
          return Qk >= mk && Gk < mk;
        case 0:
          return Gk < mk && Qk > mk;
        case 1:
          return Gk <= mk && Qk > mk;
        case 2:
          return Qk > mk;
        case 4:
          return !0
      }
    }

    function lk(kk, mk, Gk, Qk) {
      for (var hk; kk.from == kk.to || (Gk < 1 ? kk.from >= mk : kk.from > mk) || (Gk > -1 ? kk.to <= mk : kk.to < mk);) {
        let mk = !Qk && kk instanceof qk && kk.index < 0 ? null : kk.parent;
        if (!mk) return kk;
        kk = mk
      }
      let ck = Qk ? 0 : nk.IgnoreOverlays;
      if (Qk)
        for (let xk = kk, Hk = xk.parent; Hk; xk = Hk, Hk = xk.parent) xk instanceof qk && xk.index < 0 && (null === (hk = Hk.enter(mk, Gk, ck)) || void 0 === hk ? void 0 : hk.from) != xk.from && (kk = Hk);
      for (;;) {
        let Qk = kk.enter(mk, Gk, ck);
        if (!Qk) return kk;
        kk = Qk
      }
    }
    class pk {
      cursor() {
        return new Tk(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(kk) {
        let mk = Ck(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return mk.length ? mk[0] : null
      }
      getChildren(kk) {
        return Ck(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(kk) {
        return lk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(kk) {
        return lk(this, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(kk) {
        return Rk(this.parent, kk)
      }
      enterUnfinishedNodesBefore(kk) {
        let mk = this.childBefore(kk),
          Gk = this;
        for (; mk;) {
          let kk = mk.lastChild;
          if (!kk || kk.to != mk.to) break;
          kk.type.isError && kk.from == kk.to ? (Gk = mk, mk = kk.prevSibling) : mk = kk
        }
        return Gk
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class qk extends pk {
      constructor(kk, mk, Gk, Qk) {
        super(), this._tree = kk, this.from = mk, this.index = Gk, this._parent = Qk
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
      nextChild(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let ck = this;;) {
          for (let {
              children: xk,
              positions: Jk
            } = ck._tree, dk = mk > 0 ? xk.length : -1; kk != dk; kk += mk) {
            let dk, Zk = xk[kk],
              jk = Jk[kk] + ck.from;
            if (hk & nk.EnterBracketed && Zk instanceof ek && (dk = Hk.get(Zk)) && !dk.overlay && dk.bracketed && Gk >= jk && Gk <= jk + Zk.length || gk(Qk, Gk, jk, jk + Zk.length))
              if (Zk instanceof Uk) {
                if (hk & nk.ExcludeBuffers) continue;
                let xk = Zk.findChild(0, Zk.buffer.length, mk, Gk - jk, Qk);
                if (xk > -1) return new Lk(new Pk(ck, Zk, kk, jk), null, xk)
              } else if (hk & nk.IncludeAnonymous || !Zk.type.isAnonymous || vk(Zk)) {
              let xk;
              if (!(hk & nk.IgnoreMounts) && (xk = Hk.get(Zk)) && !xk.overlay) return new qk(xk.tree, jk, kk, ck);
              let Jk = new qk(Zk, jk, kk, ck);
              return hk & nk.IncludeAnonymous || !Jk.type.isAnonymous ? Jk : Jk.nextChild(mk < 0 ? Zk.children.length - 1 : 0, mk, Gk, Qk, hk)
            }
          }
          if (hk & nk.IncludeAnonymous || !ck.type.isAnonymous) return null;
          if (kk = ck.index >= 0 ? ck.index + mk : mk < 0 ? -1 : ck._parent._tree.children.length, ck = ck._parent, !ck) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(kk) {
        return this.nextChild(0, 1, kk, 2)
      }
      childBefore(kk) {
        return this.nextChild(this._tree.children.length - 1, -1, kk, -2)
      }
      prop(kk) {
        return this._tree.prop(kk)
      }
      enter(kk, mk) {
        let Gk, Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(Qk & nk.IgnoreOverlays) && (Gk = Hk.get(this._tree)) && Gk.overlay) {
          let hk = kk - this.from,
            ck = Qk & nk.EnterBracketed && Gk.bracketed;
          for (let {
              from: kk,
              to: Qk
            }
            of Gk.overlay)
            if ((mk > 0 || ck ? kk <= hk : kk < hk) && (mk < 0 || ck ? Qk >= hk : Qk > hk)) return new qk(Gk.tree, Gk.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, kk, mk, Qk)
      }
      nextSignificantParent() {
        let kk = this;
        for (; kk.type.isAnonymous && kk._parent;) kk = kk._parent;
        return kk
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

    function Ck(kk, mk, Gk, Qk) {
      let hk = kk.cursor(),
        ck = [];
      if (!hk.firstChild()) return ck;
      if (null != Gk)
        for (let xk = !1; !xk;)
          if (xk = hk.type.is(Gk), !hk.nextSibling()) return ck;
      for (;;) {
        if (null != Qk && hk.type.is(Qk)) return ck;
        if (hk.type.is(mk) && ck.push(hk.node), !hk.nextSibling()) return null == Qk ? ck : []
      }
    }

    function Rk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk.length - 1;
      for (let Qk = kk; Gk >= 0; Qk = Qk.parent) {
        if (!Qk) return !1;
        if (!Qk.type.isAnonymous) {
          if (mk[Gk] && mk[Gk] != Qk.name) return !1;
          Gk--
        }
      }
      return !0
    }
    class Pk {
      constructor(kk, mk, Gk, Qk) {
        this.parent = kk, this.buffer = mk, this.index = Gk, this.start = Qk
      }
    }
    class Lk extends pk {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(kk, mk, Gk) {
        super(), this.context = kk, this._parent = mk, this.index = Gk, this.type = kk.buffer.set.types[kk.buffer.buffer[Gk]]
      }
      child(kk, mk, Gk) {
        let {
          buffer: Qk
        } = this.context, hk = Qk.findChild(this.index + 4, Qk.buffer[this.index + 3], kk, mk - this.context.start, Gk);
        return hk < 0 ? null : new Lk(this.context, this, hk)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(kk) {
        return this.child(1, kk, 2)
      }
      childBefore(kk) {
        return this.child(-1, kk, -2)
      }
      prop(kk) {
        return this.type.prop(kk)
      }
      enter(kk, mk) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & nk.ExcludeBuffers) return null;
        let {
          buffer: Gk
        } = this.context, Qk = Gk.findChild(this.index + 4, Gk.buffer[this.index + 3], mk > 0 ? 1 : -1, kk - this.context.start, mk);
        return Qk < 0 ? null : new Lk(this.context, this, Qk)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(kk) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + kk, kk, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: kk
        } = this.context, mk = kk.buffer[this.index + 3];
        return mk < (this._parent ? kk.buffer[this._parent.index + 3] : kk.buffer.length) ? new Lk(this.context, this._parent, mk) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: kk
        } = this.context, mk = this._parent ? this._parent.index + 4 : 0;
        return this.index == mk ? this.externalSibling(-1) : new Lk(this.context, this._parent, kk.findChild(mk, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let kk = [],
          mk = [],
          {
            buffer: Gk
          } = this.context,
          Qk = this.index + 4,
          hk = Gk.buffer[this.index + 3];
        if (hk > Qk) {
          let ck = Gk.buffer[this.index + 1];
          kk.push(Gk.slice(Qk, hk, ck)), mk.push(0)
        }
        return new ek(this.type, kk, mk, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function ik(kk) {
      if (!kk.length) return null;
      let mk = 0,
        Gk = kk[0];
      for (let ck = 1; ck < kk.length; ck++) {
        let Qk = kk[ck];
        (Qk.from > Gk.from || Qk.to < Gk.to) && (Gk = Qk, mk = ck)
      }
      let Qk = Gk instanceof qk && Gk.index < 0 ? null : Gk.parent,
        hk = kk.slice();
      return Qk ? hk[mk] = Qk : hk.splice(mk, 1), new Ik(hk, Gk)
    }
    class Ik {
      constructor(kk, mk) {
        this.heads = kk, this.node = mk
      }
      get next() {
        return ik(this.heads)
      }
    }
    class Tk {
      get name() {
        return this.type.name
      }
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = mk & ~nk.EnterBracketed, kk instanceof qk) this.yieldNode(kk);
        else {
          this._tree = kk.context.parent, this.buffer = kk.context;
          for (let mk = kk._parent; mk; mk = mk._parent) this.stack.unshift(mk.index);
          this.bufferNode = kk, this.yieldBuf(kk.index)
        }
      }
      yieldNode(kk) {
        return !!kk && (this._tree = kk, this.type = kk.type, this.from = kk.from, this.to = kk.to, !0)
      }
      yieldBuf(kk, mk) {
        this.index = kk;
        let {
          start: Gk,
          buffer: Qk
        } = this.buffer;
        return this.type = mk || Qk.set.types[Qk.buffer[kk]], this.from = Gk + Qk.buffer[kk + 1], this.to = Gk + Qk.buffer[kk + 2], !0
      }
      yield(kk) {
        return !!kk && (kk instanceof qk ? (this.buffer = null, this.yieldNode(kk)) : (this.buffer = kk.context, this.yieldBuf(kk.index, kk.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(kk, mk, Gk) {
        if (!this.buffer) return this.yield(this._tree.nextChild(kk < 0 ? this._tree._tree.children.length - 1 : 0, kk, mk, Gk, this.mode));
        let {
          buffer: Qk
        } = this.buffer, hk = Qk.findChild(this.index + 4, Qk.buffer[this.index + 3], kk, mk - this.buffer.start, Gk);
        return !(hk < 0) && (this.stack.push(this.index), this.yieldBuf(hk))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(kk) {
        return this.enterChild(1, kk, 2)
      }
      childBefore(kk) {
        return this.enterChild(-1, kk, -2)
      }
      enter(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Gk & nk.ExcludeBuffers) && this.enterChild(1, kk, mk) : this.yield(this._tree.enter(kk, mk, Gk))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & nk.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let kk = this.mode & nk.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(kk)
      }
      sibling(kk) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + kk, kk, 0, 4, this.mode));
        let {
          buffer: mk
        } = this.buffer, Gk = this.stack.length - 1;
        if (kk < 0) {
          let kk = Gk < 0 ? 0 : this.stack[Gk] + 4;
          if (this.index != kk) return this.yieldBuf(mk.findChild(kk, this.index, -1, 0, 4))
        } else {
          let kk = mk.buffer[this.index + 3];
          if (kk < (Gk < 0 ? mk.buffer.length : mk.buffer[this.stack[Gk] + 3])) return this.yieldBuf(kk)
        }
        return Gk < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + kk, kk, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(kk) {
        let mk, Gk, {
          buffer: Qk
        } = this;
        if (Qk) {
          if (kk > 0) {
            if (this.index < Qk.buffer.buffer.length) return !1
          } else
            for (let kk = 0; kk < this.index; kk++)
              if (Qk.buffer.buffer[kk + 3] < this.index) return !1;
          ({
            index: mk,
            parent: Gk
          } = Qk)
        } else({
          index: mk,
          _parent: Gk
        } = this._tree);
        for (; Gk;
          ({
            index: mk,
            _parent: Gk
          } = Gk))
          if (mk > -1)
            for (let Qk = mk + kk, hk = kk < 0 ? -1 : Gk._tree.children.length; Qk != hk; Qk += kk) {
              let kk = Gk._tree.children[Qk];
              if (this.mode & nk.IncludeAnonymous || kk instanceof Uk || !kk.type.isAnonymous || vk(kk)) return !1
            }
        return !0
      }
      move(kk, mk) {
        if (mk && this.enterChild(kk, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(kk)) return !0;
          if (this.atLastNode(kk) || !this.parent()) return !1
        }
      }
      next() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, kk)
      }
      prev() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, kk)
      }
      moveTo(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (mk < 1 ? this.from >= kk : this.from > kk) || (mk > -1 ? this.to <= kk : this.to < kk)) && this.parent(););
        for (; this.enterChild(1, kk, mk););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let kk = this.bufferNode,
          mk = null,
          Gk = 0;
        if (kk && kk.context == this.buffer) kk: for (let Qk = this.index, hk = this.stack.length; hk >= 0;) {
          for (let ck = kk; ck; ck = ck._parent)
            if (ck.index == Qk) {
              if (Qk == this.index) return ck;
              mk = ck, Gk = hk + 1;
              break kk
            } Qk = this.stack[--hk]
        }
        for (let Qk = Gk; Qk < this.stack.length; Qk++) mk = new Lk(this.buffer, mk, this.stack[Qk]);
        return this.bufferNode = new Lk(this.buffer, mk, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(kk, mk) {
        for (let Gk = 0;;) {
          let Qk = !1;
          if (this.type.isAnonymous || !1 !== kk(this)) {
            if (this.firstChild()) {
              Gk++;
              continue
            }
            this.type.isAnonymous || (Qk = !0)
          }
          for (;;) {
            if (Qk && mk && mk(this), Qk = this.type.isAnonymous, !Gk) return;
            if (this.nextSibling()) break;
            this.parent(), Gk--, Qk = !0
          }
        }
      }
      matchContext(kk) {
        if (!this.buffer) return Rk(this.node.parent, kk);
        let {
          buffer: mk
        } = this.buffer, {
          types: Gk
        } = mk.set;
        for (let Qk = kk.length - 1, hk = this.stack.length - 1; Qk >= 0; hk--) {
          if (hk < 0) return Rk(this._tree, kk, Qk);
          let ck = Gk[mk.buffer[this.stack[hk]]];
          if (!ck.isAnonymous) {
            if (kk[Qk] && kk[Qk] != ck.name) return !1;
            Qk--
          }
        }
        return !0
      }
    }

    function vk(kk) {
      return kk.children.some((kk => kk instanceof Uk || !kk.type.isAnonymous || vk(kk)))
    }
    const Sk = new WeakMap;

    function uk(kk, mk) {
      if (!kk.isAnonymous || mk instanceof Uk || mk.type != kk) return 1;
      let Gk = Sk.get(mk);
      if (null == Gk) {
        Gk = 1;
        for (let Qk of mk.children) {
          if (Qk.type != kk || !(Qk instanceof ek)) {
            Gk = 1;
            break
          }
          Gk += uk(kk, Qk)
        }
        Sk.set(mk, Gk)
      }
      return Gk
    }

    function Dk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk) {
      let dk = 0;
      for (let nk = Qk; nk < hk; nk++) dk += uk(kk, mk[nk]);
      let Zk = Math.ceil(1.5 * dk / 8),
        jk = [],
        Mk = [];
      return function mk(Gk, Qk, hk, xk, Hk) {
        for (let dk = hk; dk < xk;) {
          let hk = dk,
            nk = Qk[dk],
            ek = uk(kk, Gk[dk]);
          for (dk++; dk < xk; dk++) {
            let mk = uk(kk, Gk[dk]);
            if (ek + mk >= Zk) break;
            ek += mk
          }
          if (dk == hk + 1) {
            if (ek > Zk) {
              let kk = Gk[hk];
              mk(kk.children, kk.positions, 0, kk.children.length, Qk[hk] + Hk);
              continue
            }
            jk.push(Gk[hk])
          } else {
            let mk = Qk[dk - 1] + Gk[dk - 1].length - nk;
            jk.push(Dk(kk, Gk, Qk, hk, dk, nk, mk, null, Jk))
          }
          Mk.push(nk + Hk - ck)
        }
      }(mk, Gk, Qk, hk, 0), (Hk || Jk)(jk, Mk, xk)
    }
    class ak {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(kk, mk, Gk) {
        let Qk = this.map.get(kk);
        Qk || this.map.set(kk, Qk = new Map), Qk.set(mk, Gk)
      }
      getBuffer(kk, mk) {
        let Gk = this.map.get(kk);
        return Gk && Gk.get(mk)
      }
      set(kk, mk) {
        kk instanceof Lk ? this.setBuffer(kk.context.buffer, kk.index, mk) : kk instanceof qk && this.map.set(kk.tree, mk)
      }
      get(kk) {
        return kk instanceof Lk ? this.getBuffer(kk.context.buffer, kk.index) : kk instanceof qk ? this.map.get(kk.tree) : void 0
      }
      cursorSet(kk, mk) {
        kk.buffer ? this.setBuffer(kk.buffer.buffer, kk.index, mk) : this.map.set(kk.tree, mk)
      }
      cursorGet(kk) {
        return kk.buffer ? this.getBuffer(kk.buffer.buffer, kk.index) : this.map.get(kk.tree)
      }
    }
    class wk {
      constructor(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ck = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = kk, this.to = mk, this.tree = Gk, this.offset = Qk, this.open = (hk ? 1 : 0) | (ck ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Qk = [new wk(0, kk.length, kk, 0, !1, Gk)];
        for (let hk of mk) hk.to > kk.length && Qk.push(hk);
        return Qk
      }
      static applyChanges(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!mk.length) return kk;
        let Qk = [],
          hk = 1,
          ck = kk.length ? kk[0] : null;
        for (let xk = 0, Hk = 0, Jk = 0;; xk++) {
          let dk = xk < mk.length ? mk[xk] : null,
            Zk = dk ? dk.fromA : 1e9;
          if (Zk - Hk >= Gk)
            for (; ck && ck.from < Zk;) {
              let mk = ck;
              if (Hk >= mk.from || Zk <= mk.to || Jk) {
                let kk = Math.max(mk.from, Hk) - Jk,
                  Gk = Math.min(mk.to, Zk) - Jk;
                mk = kk >= Gk ? null : new wk(kk, Gk, mk.tree, mk.offset + Jk, xk > 0, !!dk)
              }
              if (mk && Qk.push(mk), ck.to > Zk) break;
              ck = hk < kk.length ? kk[hk++] : null
            }
          if (!dk) break;
          Hk = dk.toA, Jk = dk.toA - dk.toB
        }
        return Qk
      }
    }
    class Ek {
      startParse(kk, mk, Gk) {
        return "string" == typeof kk && (kk = new Yk(kk)), Gk = Gk ? Gk.length ? Gk.map((kk => new ck(kk.from, kk.to))) : [new ck(0, 0)] : [new ck(0, kk.length)], this.createParse(kk, mk || [], Gk)
      }
      parse(kk, mk, Gk) {
        let Qk = this.startParse(kk, mk, Gk);
        for (;;) {
          let kk = Qk.advance();
          if (kk) return kk
        }
      }
    }
    class Yk {
      constructor(kk) {
        this.string = kk
      }
      get length() {
        return this.string.length
      }
      chunk(kk) {
        return this.string.slice(kk)
      }
      get lineChunks() {
        return !1
      }
      read(kk, mk) {
        return this.string.slice(kk, mk)
      }
    }
    new xk({
      perNode: !0
    })
  },
  54611: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      f: () => Jk,
      g: () => jk,
      h: () => Sk
    });
    var Qk = Gk(54609);
    let hk = 0;
    class ck {
      constructor(kk, mk, Gk, Qk) {
        this.name = kk, this.set = mk, this.base = Gk, this.modified = Qk, this.id = hk++
      }
      toString() {
        let {
          name: kk
        } = this;
        for (let mk of this.modified) mk.name && (kk = `${mk.name}(${kk})`);
        return kk
      }
      static define(kk, mk) {
        let Gk = "string" == typeof kk ? kk : "?";
        if (kk instanceof ck && (mk = kk), null === mk || void 0 === mk ? void 0 : mk.base) throw new Error("Can not derive from a modified tag");
        let Qk = new ck(Gk, [], null, []);
        if (Qk.set.push(Qk), mk)
          for (let hk of mk.set) Qk.set.push(hk);
        return Qk
      }
      static defineModifier(kk) {
        let mk = new Hk(kk);
        return kk => kk.modified.indexOf(mk) > -1 ? kk : Hk.get(kk.base || kk, kk.modified.concat(mk).sort(((kk, mk) => kk.id - mk.id)))
      }
    }
    let xk = 0;
    class Hk {
      constructor(kk) {
        this.name = kk, this.instances = [], this.id = xk++
      }
      static get(kk, mk) {
        if (!mk.length) return kk;
        let Gk = mk[0].instances.find((Gk => {
          return Gk.base == kk && (Qk = mk, hk = Gk.modified, Qk.length == hk.length && Qk.every(((kk, mk) => kk == hk[mk])));
          var Qk, hk
        }));
        if (Gk) return Gk;
        let Qk = [],
          hk = new ck(kk.name, Qk, kk, mk);
        for (let ck of mk) ck.instances.push(hk);
        let xk = function(kk) {
          let mk = [
            []
          ];
          for (let Gk = 0; Gk < kk.length; Gk++)
            for (let Qk = 0, hk = mk.length; Qk < hk; Qk++) mk.push(mk[Qk].concat(kk[Gk]));
          return mk.sort(((kk, mk) => mk.length - kk.length))
        }(mk);
        for (let ck of kk.set)
          if (!ck.modified.length)
            for (let kk of xk) Qk.push(Hk.get(ck, kk));
        return hk
      }
    }

    function Jk(kk) {
      let mk = Object.create(null);
      for (let Gk in kk) {
        let Qk = kk[Gk];
        Array.isArray(Qk) || (Qk = [Qk]);
        for (let kk of Gk.split(" "))
          if (kk) {
            let Gk = [],
              hk = 2,
              ck = kk;
            for (let mk = 0;;) {
              if ("..." == ck && mk > 0 && mk + 3 == kk.length) {
                hk = 1;
                break
              }
              let Qk = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(ck);
              if (!Qk) throw new RangeError("Invalid path: " + kk);
              if (Gk.push("*" == Qk[0] ? "" : '"' == Qk[0][0] ? JSON.parse(Qk[0]) : Qk[0]), mk += Qk[0].length, mk == kk.length) break;
              let xk = kk[mk++];
              if (mk == kk.length && "!" == xk) {
                hk = 0;
                break
              }
              if ("/" != xk) throw new RangeError("Invalid path: " + kk);
              ck = kk.slice(mk)
            }
            let xk = Gk.length - 1,
              Hk = Gk[xk];
            if (!Hk) throw new RangeError("Invalid path: " + kk);
            let Jk = new Zk(Qk, hk, xk > 0 ? Gk.slice(0, xk) : null);
            mk[Hk] = Jk.sort(mk[Hk])
          }
      }
      return dk.add(mk)
    }
    const dk = new Qk.h({
      combine(kk, mk) {
        let Gk, Qk, hk;
        for (; kk || mk;) {
          if (!kk || mk && kk.depth >= mk.depth ? (hk = mk, mk = mk.next) : (hk = kk, kk = kk.next), Gk && Gk.mode == hk.mode && !hk.context && !Gk.context) continue;
          let ck = new Zk(hk.tags, hk.mode, hk.context);
          Gk ? Gk.next = ck : Qk = ck, Gk = ck
        }
        return Qk
      }
    });
    class Zk {
      constructor(kk, mk, Gk, Qk) {
        this.tags = kk, this.mode = mk, this.context = Gk, this.next = Qk
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(kk) {
        return !kk || kk.depth < this.depth ? (this.next = kk, this) : (kk.next = this.sort(kk.next), kk)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function jk(kk, mk) {
      let Gk = Object.create(null);
      for (let ck of kk)
        if (Array.isArray(ck.tag))
          for (let kk of ck.tag) Gk[kk.id] = ck.class;
        else Gk[ck.tag.id] = ck.class;
      let {
        scope: Qk,
        all: hk = null
      } = mk || {};
      return {
        style: kk => {
          let mk = hk;
          for (let Qk of kk)
            for (let kk of Qk.set) {
              let Qk = Gk[kk.id];
              if (Qk) {
                mk = mk ? mk + " " + Qk : Qk;
                break
              }
            }
          return mk
        },
        scope: Qk
      }
    }

    function Mk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kk.length,
        ck = new nk(Qk, Array.isArray(mk) ? mk : [mk], Gk);
      ck.highlightRange(kk.cursor(), Qk, hk, "", ck.highlighters), ck.flush(hk)
    }
    Zk.empty = new Zk([], 2, null);
    class nk {
      constructor(kk, mk, Gk) {
        this.at = kk, this.highlighters = mk, this.span = Gk, this.class = ""
      }
      startSpan(kk, mk) {
        mk != this.class && (this.flush(kk), kk > this.at && (this.at = kk), this.class = mk)
      }
      flush(kk) {
        kk > this.at && this.class && this.span(this.at, kk, this.class)
      }
      highlightRange(kk, mk, Gk, hk, ck) {
        let {
          type: xk,
          from: Hk,
          to: Jk
        } = kk;
        if (Hk >= Gk || Jk <= mk) return;
        xk.isTop && (ck = this.highlighters.filter((kk => !kk.scope || kk.scope(xk))));
        let jk = hk,
          Mk = function(kk) {
            let mk = kk.type.prop(dk);
            for (; mk && mk.context && !kk.matchContext(mk.context);) mk = mk.next;
            return mk || null
          }(kk) || Zk.empty,
          nk = function(kk, mk) {
            let Gk = null;
            for (let Qk of kk) {
              let kk = Qk.style(mk);
              kk && (Gk = Gk ? Gk + " " + kk : kk)
            }
            return Gk
          }(ck, Mk.tags);
        if (nk && (jk && (jk += " "), jk += nk, 1 == Mk.mode && (hk += (hk ? " " : "") + nk)), this.startSpan(Math.max(mk, Hk), jk), Mk.opaque) return;
        let ek = kk.tree && kk.tree.prop(Qk.h.mounted);
        if (ek && ek.overlay) {
          let Qk = kk.node.enter(ek.overlay[0].from + Hk, 1),
            xk = this.highlighters.filter((kk => !kk.scope || kk.scope(ek.tree.type))),
            dk = kk.firstChild();
          for (let Zk = 0, Mk = Hk;; Zk++) {
            let nk = Zk < ek.overlay.length ? ek.overlay[Zk] : null,
              Xk = nk ? nk.from + Hk : Jk,
              Uk = Math.max(mk, Mk),
              gk = Math.min(Gk, Xk);
            if (Uk < gk && dk)
              for (; kk.from < gk && (this.highlightRange(kk, Uk, gk, hk, ck), this.startSpan(Math.min(gk, kk.to), jk), !(kk.to >= Xk) && kk.nextSibling()););
            if (!nk || Xk > Gk) break;
            Mk = nk.to + Hk, Mk > mk && (this.highlightRange(Qk.cursor(), Math.max(mk, nk.from + Hk), Math.min(Gk, Mk), "", xk), this.startSpan(Math.min(Gk, Mk), jk))
          }
          dk && kk.parent()
        } else if (kk.firstChild()) {
          ek && (hk = "");
          do {
            if (!(kk.to <= mk)) {
              if (kk.from >= Gk) break;
              this.highlightRange(kk, mk, Gk, hk, ck), this.startSpan(Math.min(Gk, kk.to), jk)
            }
          } while (kk.nextSibling());
          kk.parent()
        }
      }
    }
    const ek = ck.define,
      Xk = ek(),
      Uk = ek(),
      gk = ek(Uk),
      lk = ek(Uk),
      pk = ek(),
      qk = ek(pk),
      Ck = ek(pk),
      Rk = ek(),
      Pk = ek(Rk),
      Lk = ek(),
      ik = ek(),
      Ik = ek(),
      Tk = ek(Ik),
      vk = ek(),
      Sk = {
        comment: Xk,
        lineComment: ek(Xk),
        blockComment: ek(Xk),
        docComment: ek(Xk),
        name: Uk,
        variableName: ek(Uk),
        typeName: gk,
        tagName: ek(gk),
        propertyName: lk,
        attributeName: ek(lk),
        className: ek(Uk),
        labelName: ek(Uk),
        namespace: ek(Uk),
        macroName: ek(Uk),
        literal: pk,
        string: qk,
        docString: ek(qk),
        character: ek(qk),
        attributeValue: ek(qk),
        number: Ck,
        integer: ek(Ck),
        float: ek(Ck),
        bool: ek(pk),
        regexp: ek(pk),
        escape: ek(pk),
        color: ek(pk),
        url: ek(pk),
        keyword: Lk,
        self: ek(Lk),
        null: ek(Lk),
        atom: ek(Lk),
        unit: ek(Lk),
        modifier: ek(Lk),
        operatorKeyword: ek(Lk),
        controlKeyword: ek(Lk),
        definitionKeyword: ek(Lk),
        moduleKeyword: ek(Lk),
        operator: ik,
        derefOperator: ek(ik),
        arithmeticOperator: ek(ik),
        logicOperator: ek(ik),
        bitwiseOperator: ek(ik),
        compareOperator: ek(ik),
        updateOperator: ek(ik),
        definitionOperator: ek(ik),
        typeOperator: ek(ik),
        controlOperator: ek(ik),
        punctuation: Ik,
        separator: ek(Ik),
        bracket: Tk,
        angleBracket: ek(Tk),
        squareBracket: ek(Tk),
        paren: ek(Tk),
        brace: ek(Tk),
        content: Rk,
        heading: Pk,
        heading1: ek(Pk),
        heading2: ek(Pk),
        heading3: ek(Pk),
        heading4: ek(Pk),
        heading5: ek(Pk),
        heading6: ek(Pk),
        contentSeparator: ek(Rk),
        list: ek(Rk),
        quote: ek(Rk),
        emphasis: ek(Rk),
        strong: ek(Rk),
        link: ek(Rk),
        monospace: ek(Rk),
        strikethrough: ek(Rk),
        inserted: ek(),
        deleted: ek(),
        changed: ek(),
        invalid: ek(),
        meta: vk,
        documentMeta: ek(vk),
        annotation: ek(vk),
        processingInstruction: ek(vk),
        definition: ck.defineModifier("definition"),
        constant: ck.defineModifier("constant"),
        function: ck.defineModifier("function"),
        standard: ck.defineModifier("standard"),
        local: ck.defineModifier("local"),
        special: ck.defineModifier("special")
      };
    for (let uk in Sk) {
      let kk = Sk[uk];
      kk instanceof ck && (kk.name = uk)
    }
    jk([{
      tag: Sk.link,
      class: "tok-link"
    }, {
      tag: Sk.heading,
      class: "tok-heading"
    }, {
      tag: Sk.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Sk.strong,
      class: "tok-strong"
    }, {
      tag: Sk.keyword,
      class: "tok-keyword"
    }, {
      tag: Sk.atom,
      class: "tok-atom"
    }, {
      tag: Sk.bool,
      class: "tok-bool"
    }, {
      tag: Sk.url,
      class: "tok-url"
    }, {
      tag: Sk.labelName,
      class: "tok-labelName"
    }, {
      tag: Sk.inserted,
      class: "tok-inserted"
    }, {
      tag: Sk.deleted,
      class: "tok-deleted"
    }, {
      tag: Sk.literal,
      class: "tok-literal"
    }, {
      tag: Sk.string,
      class: "tok-string"
    }, {
      tag: Sk.number,
      class: "tok-number"
    }, {
      tag: [Sk.regexp, Sk.escape, Sk.special(Sk.string)],
      class: "tok-string2"
    }, {
      tag: Sk.variableName,
      class: "tok-variableName"
    }, {
      tag: Sk.local(Sk.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Sk.definition(Sk.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Sk.special(Sk.variableName),
      class: "tok-variableName2"
    }, {
      tag: Sk.definition(Sk.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Sk.typeName,
      class: "tok-typeName"
    }, {
      tag: Sk.namespace,
      class: "tok-namespace"
    }, {
      tag: Sk.className,
      class: "tok-className"
    }, {
      tag: Sk.macroName,
      class: "tok-macroName"
    }, {
      tag: Sk.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Sk.operator,
      class: "tok-operator"
    }, {
      tag: Sk.comment,
      class: "tok-comment"
    }, {
      tag: Sk.meta,
      class: "tok-meta"
    }, {
      tag: Sk.invalid,
      class: "tok-invalid"
    }, {
      tag: Sk.punctuation,
      class: "tok-punctuation"
    }])
  },
  54623: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Hk.d,
      h: () => xk.q,
      k: () => xk.C,
      o: () => xk.G,
      r: () => Hk.h,
      t: () => LG,
      v: () => Hk.G,
      w: () => Hk.Z
    });
    var Qk = Gk(1794),
      hk = Gk(1785),
      ck = Gk(68),
      xk = Gk(54586),
      Hk = Gk(54588),
      Jk = Gk(54607),
      dk = Gk(54609);

    function Zk(kk, mk) {
      return Gk => {
        let {
          state: Qk,
          dispatch: hk
        } = Gk;
        if (Qk.readOnly) return !1;
        let ck = kk(mk, Qk);
        return !!ck && (hk(Qk.update(ck)), !0)
      }
    }
    const jk = Zk(gk, 0),
      Mk = Zk(Uk, 0),
      nk = Zk(((kk, mk) => Uk(kk, mk, function(kk) {
        let mk = [];
        for (let Gk of kk.selection.RM) {
          let Qk = kk.doc.lineAt(Gk.from),
            hk = Gk.to <= Qk.to ? Qk : kk.doc.lineAt(Gk.to);
          hk.from > Qk.from && hk.from == Gk.to && (hk = Gk.to == Qk.to + 1 ? Qk : kk.doc.lineAt(Gk.to - 1));
          let ck = mk.length - 1;
          ck >= 0 && mk[ck].to > Qk.from ? mk[ck].to = hk.to : mk.push({
            from: Qk.from + /^\s*/.exec(Qk.text)[0].length,
            to: hk.to
          })
        }
        return mk
      }(mk))), 0);

    function ek(kk, mk) {
      let Gk = kk.languageDataAt("commentTokens", mk, 1);
      return Gk.length ? Gk[0] : {}
    }
    const Xk = 50;

    function Uk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk.selection.RM,
        Qk = Gk.map((kk => ek(mk, kk.from).block));
      if (!Qk.every((kk => kk))) return null;
      let hk = Gk.map(((kk, Gk) => function(kk, mk, Gk, Qk) {
        let hk, ck, {
            open: xk,
            close: Hk
          } = mk,
          Jk = kk.sliceDoc(Gk - Xk, Gk),
          dk = kk.sliceDoc(Qk, Qk + Xk),
          Zk = /\s*$/.exec(Jk)[0].length,
          jk = /^\s*/.exec(dk)[0].length,
          Mk = Jk.length - Zk;
        if (Jk.slice(Mk - xk.length, Mk) == xk && dk.slice(jk, jk + Hk.length) == Hk) return {
          open: {
            pos: Gk - Zk,
            margin: Zk && 1
          },
          close: {
            pos: Qk + jk,
            margin: jk && 1
          }
        };
        Qk - Gk <= 2 * Xk ? hk = ck = kk.sliceDoc(Gk, Qk) : (hk = kk.sliceDoc(Gk, Gk + Xk), ck = kk.sliceDoc(Qk - Xk, Qk));
        let nk = /^\s*/.exec(hk)[0].length,
          ek = /\s*$/.exec(ck)[0].length,
          Uk = ck.length - ek - Hk.length;
        return hk.slice(nk, nk + xk.length) == xk && ck.slice(Uk, Uk + Hk.length) == Hk ? {
          open: {
            pos: Gk + nk + xk.length,
            margin: /\s/.test(hk.charAt(nk + xk.length)) ? 1 : 0
          },
          close: {
            pos: Qk - ek - Hk.length,
            margin: /\s/.test(ck.charAt(Uk - 1)) ? 1 : 0
          }
        } : null
      }(mk, Qk[Gk], kk.from, kk.to)));
      if (2 != kk && !hk.every((kk => kk))) return {
        changes: mk.changes(Gk.map(((kk, mk) => hk[mk] ? [] : [{
          from: kk.from,
          insert: Qk[mk].open + " "
        }, {
          from: kk.to,
          insert: " " + Qk[mk].close
        }])))
      };
      if (1 != kk && hk.some((kk => kk))) {
        let kk = [];
        for (let mk, Gk = 0; Gk < hk.length; Gk++)
          if (mk = hk[Gk]) {
            let hk = Qk[Gk],
              {
                open: ck,
                close: xk
              } = mk;
            kk.push({
              from: ck.pos - hk.open.length,
              to: ck.pos + ck.margin
            }, {
              from: xk.pos - xk.margin,
              to: xk.pos + hk.close.length
            })
          } return {
          changes: kk
        }
      }
      return null
    }

    function gk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk.selection.RM,
        Qk = [],
        hk = -1;
      kk: for (let {
          from: ck,
          to: xk
        }
        of Gk) {
        let kk, Gk = Qk.length,
          Hk = 1e9;
        for (let Jk = ck; Jk <= xk;) {
          let Gk = mk.doc.lineAt(Jk);
          if (void 0 == kk && (kk = ek(mk, Gk.from).line, !kk)) continue kk;
          if (Gk.from > hk && (ck == xk || xk > Gk.from)) {
            hk = Gk.from;
            let mk = /^\s*/.exec(Gk.text)[0].length,
              ck = mk == Gk.length,
              xk = Gk.text.slice(mk, mk + kk.length) == kk ? mk : -1;
            mk < Gk.text.length && mk < Hk && (Hk = mk), Qk.push({
              line: Gk,
              comment: xk,
              token: kk,
              indent: mk,
              empty: ck,
              single: !1
            })
          }
          Jk = Gk.to + 1
        }
        if (Hk < 1e9)
          for (let mk = Gk; mk < Qk.length; mk++) Qk[mk].indent < Qk[mk].line.text.length && (Qk[mk].indent = Hk);
        Qk.length == Gk + 1 && (Qk[Gk].single = !0)
      }
      if (2 != kk && Qk.some((kk => kk.comment < 0 && (!kk.empty || kk.single)))) {
        let kk = [];
        for (let {
            line: mk,
            token: hk,
            indent: ck,
            empty: xk,
            single: Hk
          }
          of Qk) !Hk && xk || kk.push({
          from: mk.from + ck,
          insert: hk + " "
        });
        let Gk = mk.changes(kk);
        return {
          changes: Gk,
          selection: mk.selection.map(Gk, 1)
        }
      }
      if (1 != kk && Qk.some((kk => kk.comment >= 0))) {
        let kk = [];
        for (let {
            line: mk,
            comment: Gk,
            token: hk
          }
          of Qk)
          if (Gk >= 0) {
            let Qk = mk.from + Gk,
              ck = Qk + hk.length;
            " " == mk.text[ck - mk.from] && ck++, kk.push({
              from: Qk,
              to: ck
            })
          } return {
          changes: kk
        }
      }
      return null
    }
    const lk = xk.b.define(),
      pk = xk.b.define(),
      qk = xk.o.define(),
      Ck = xk.o.define({
        combine: kk => (0, xk.U)(kk, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (kk, mk) => mk
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (kk, mk) => (Gk, Qk) => kk(Gk, Qk) || mk(Gk, Qk)
        })
      }),
      Rk = xk.G.define({
        create: () => bk.empty,
        update(kk, mk) {
          let Gk = mk.state.facet(Ck),
            Qk = mk.annotation(lk);
          if (Qk) {
            let hk = vk.fromTransaction(mk, Qk.selection),
              ck = Qk.side,
              xk = 0 == ck ? kk.undone : kk.done;
            return xk = hk ? Sk(xk, xk.length, Gk.minDepth, hk) : wk(xk, mk.startState.selection), new bk(0 == ck ? Qk.rest : xk, 0 == ck ? xk : Qk.rest)
          }
          let hk = mk.annotation(pk);
          if ("full" != hk && "before" != hk || (kk = kk.isolate()), !1 === mk.annotation(xk.L.addToHistory)) return mk.changes.empty ? kk : kk.addMapping(mk.changes.desc);
          let ck = vk.fromTransaction(mk),
            Hk = mk.annotation(xk.L.time),
            Jk = mk.annotation(xk.L.userEvent);
          return ck ? kk = kk.addChanges(ck, Hk, Jk, Gk, mk) : mk.selection && (kk = kk.addSelection(mk.startState.selection, Hk, Jk, Gk.newGroupDelay)), "full" != hk && "after" != hk || (kk = kk.isolate()), kk
        },
        toJSON: kk => ({
          done: kk.done.map((kk => kk.toJSON())),
          undone: kk.undone.map((kk => kk.toJSON()))
        }),
        fromJSON: kk => new bk(kk.done.map(vk.fromJSON), kk.undone.map(vk.fromJSON))
      });

    function Pk(kk, mk) {
      return function(Gk) {
        let {
          state: Qk,
          dispatch: hk
        } = Gk;
        if (!mk && Qk.readOnly) return !1;
        let ck = Qk.field(Rk, !1);
        if (!ck) return !1;
        let xk = ck.pop(kk, Qk, mk);
        return !!xk && (hk(xk), !0)
      }
    }
    const Lk = Pk(0, !1),
      ik = Pk(1, !1),
      Ik = Pk(0, !0),
      Tk = Pk(1, !0);
    class vk {
      constructor(kk, mk, Gk, Qk, hk) {
        this.changes = kk, this.effects = mk, this.mapped = Gk, this.startSelection = Qk, this.selectionsAfter = hk
      }
      setSelAfter(kk) {
        return new vk(this.changes, this.effects, this.mapped, this.startSelection, kk)
      }
      toJSON() {
        var kk, mk, Gk;
        return {
          changes: null === (kk = this.changes) || void 0 === kk ? void 0 : kk.toJSON(),
          mapped: null === (mk = this.mapped) || void 0 === mk ? void 0 : mk.toJSON(),
          startSelection: null === (Gk = this.startSelection) || void 0 === Gk ? void 0 : Gk.toJSON(),
          selectionsAfter: this.selectionsAfter.map((kk => kk.toJSON()))
        }
      }
      static fromJSON(kk) {
        return new vk(kk.changes && xk.ChangeSet.fromJSON(kk.changes), [], kk.mapped && xk.c.fromJSON(kk.mapped), kk.startSelection && xk.k.fromJSON(kk.startSelection), kk.selectionsAfter.map(xk.k.fromJSON))
      }
      static fromTransaction(kk, mk) {
        let Gk = Dk;
        for (let Qk of kk.startState.facet(qk)) {
          let mk = Qk(kk);
          mk.length && (Gk = Gk.concat(mk))
        }
        return !Gk.length && kk.changes.empty ? null : new vk(kk.changes.invert(kk.startState.doc), Gk, void 0, mk || kk.startState.selection, Dk)
      }
      static selection(kk) {
        return new vk(void 0, Dk, void 0, void 0, kk)
      }
    }

    function Sk(kk, mk, Gk, Qk) {
      let hk = mk + 1 > Gk + 20 ? mk - Gk - 1 : 0,
        ck = kk.slice(hk, mk);
      return ck.push(Qk), ck
    }

    function uk(kk, mk) {
      return kk.length ? mk.length ? kk.concat(mk) : kk : mk
    }
    const Dk = [],
      ak = 200;

    function wk(kk, mk) {
      if (kk.length) {
        let Gk = kk[kk.length - 1],
          Qk = Gk.selectionsAfter.slice(Math.max(0, Gk.selectionsAfter.length - ak));
        return Qk.length && Qk[Qk.length - 1].eq(mk) ? kk : (Qk.push(mk), Sk(kk, kk.length - 1, 1e9, Gk.setSelAfter(Qk)))
      }
      return [vk.selection([mk])]
    }

    function Ek(kk) {
      let mk = kk[kk.length - 1],
        Gk = kk.slice();
      return Gk[kk.length - 1] = mk.setSelAfter(mk.selectionsAfter.slice(0, mk.selectionsAfter.length - 1)), Gk
    }

    function Yk(kk, mk) {
      if (!kk.length) return kk;
      let Gk = kk.length,
        Qk = Dk;
      for (; Gk;) {
        let hk = Ok(kk[Gk - 1], mk, Qk);
        if (hk.changes && !hk.changes.empty || hk.effects.length) {
          let mk = kk.slice(0, Gk);
          return mk[Gk - 1] = hk, mk
        }
        mk = hk.mapped, Gk--, Qk = hk.selectionsAfter
      }
      return Qk.length ? [vk.selection(Qk)] : Dk
    }

    function Ok(kk, mk, Gk) {
      let Qk = uk(kk.selectionsAfter.length ? kk.selectionsAfter.map((kk => kk.map(mk))) : Dk, Gk);
      if (!kk.changes) return vk.selection(Qk);
      let hk = kk.changes.map(mk),
        ck = mk.mapDesc(kk.changes, !0),
        Hk = kk.mapped ? kk.mapped.composeDesc(ck) : ck;
      return new vk(hk, xk.C.mapEffects(kk.effects, mk), Hk, kk.startSelection.map(ck), Qk)
    }
    const Kk = /^(input\.type|delete)($|\.)/;
    class bk {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = kk, this.undone = mk, this.prevTime = Gk, this.prevUserEvent = Qk
      }
      isolate() {
        return this.prevTime ? new bk(this.done, this.undone) : this
      }
      addChanges(kk, mk, Gk, Qk, hk) {
        let ck = this.done,
          Hk = ck[ck.length - 1];
        return ck = Hk && Hk.changes && !Hk.changes.empty && kk.changes && (!Gk || Kk.test(Gk)) && (!Hk.selectionsAfter.length && mk - this.prevTime < Qk.newGroupDelay && Qk.joinToEvent(hk, function(kk, mk) {
          let Gk = [],
            Qk = !1;
          return kk.iterChangedRanges(((kk, mk) => Gk.push(kk, mk))), mk.iterChangedRanges(((kk, mk, hk, ck) => {
            for (let xk = 0; xk < Gk.length;) {
              let kk = Gk[xk++],
                mk = Gk[xk++];
              ck >= kk && hk <= mk && (Qk = !0)
            }
          })), Qk
        }(Hk.changes, kk.changes)) || "input.type.compose" == Gk) ? Sk(ck, ck.length - 1, Qk.minDepth, new vk(kk.changes.compose(Hk.changes), uk(xk.C.mapEffects(kk.effects, Hk.changes), Hk.effects), Hk.mapped, Hk.startSelection, Dk)) : Sk(ck, ck.length, Qk.minDepth, kk), new bk(ck, Dk, mk, Gk)
      }
      addSelection(kk, mk, Gk, Qk) {
        let hk = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Dk;
        return hk.length > 0 && mk - this.prevTime < Qk && Gk == this.prevUserEvent && Gk && /^select($|\.)/.test(Gk) && (ck = hk[hk.length - 1], xk = kk, ck.RM.length == xk.RM.length && 0 === ck.RM.filter(((kk, mk) => kk.empty != xk.RM[mk].empty)).length) ? this : new bk(wk(this.done, kk), this.undone, mk, Gk);
        var ck, xk
      }
      addMapping(kk) {
        return new bk(Yk(this.done, kk), Yk(this.undone, kk), this.prevTime, this.prevUserEvent)
      }
      pop(kk, mk, Gk) {
        let Qk = 0 == kk ? this.done : this.undone;
        if (0 == Qk.length) return null;
        let hk = Qk[Qk.length - 1],
          ck = hk.selectionsAfter[0] || (hk.startSelection ? hk.startSelection.map(hk.changes.invertedDesc, 1) : mk.selection);
        if (Gk && hk.selectionsAfter.length) return mk.update({
          selection: hk.selectionsAfter[hk.selectionsAfter.length - 1],
          annotations: lk.of({
            side: kk,
            rest: Ek(Qk),
            selection: ck
          }),
          userEvent: 0 == kk ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (hk.changes) {
          let Gk = 1 == Qk.length ? Dk : Qk.slice(0, Qk.length - 1);
          return hk.mapped && (Gk = Yk(Gk, hk.mapped)), mk.update({
            changes: hk.changes,
            selection: hk.startSelection,
            effects: hk.effects,
            annotations: lk.of({
              side: kk,
              rest: Gk,
              selection: ck
            }),
            filter: !1,
            userEvent: 0 == kk ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    bk.empty = new bk(Dk, Dk);
    const tk = [{
      key: "Mod-z",
      run: Lk,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: ik,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: ik,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Ik,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: Tk,
      preventDefault: !0
    }];

    function Bk(kk, mk) {
      return xk.k.create(kk.RM.map(mk), kk.mainIndex)
    }

    function Nk(kk, mk) {
      return kk.update({
        selection: mk,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function Wk(kk, mk) {
      let {
        state: Gk,
        dispatch: Qk
      } = kk, hk = Bk(Gk.selection, mk);
      return !hk.eq(Gk.selection, !0) && (Qk(Nk(Gk, hk)), !0)
    }

    function Vk(kk, mk) {
      return xk.k.cursor(mk ? kk.to : kk.from)
    }

    function zk(kk, mk) {
      return Wk(kk, (Gk => Gk.empty ? kk.moveByChar(Gk, mk) : Vk(Gk, mk)))
    }

    function Ak(kk) {
      return kk.textDirectionAt(kk.state.selection.main.head) == Hk.c.LTR
    }
    const yk = kk => zk(kk, !Ak(kk)),
      Fk = kk => zk(kk, Ak(kk));

    function fk(kk, mk) {
      return Wk(kk, (Gk => Gk.empty ? kk.moveByGroup(Gk, mk) : Vk(Gk, mk)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function rk(kk, mk, Gk) {
      if (mk.type.prop(Gk)) return !0;
      let Qk = mk.to - mk.from;
      return Qk && (Qk > 2 || /[^\s,.;:]/.test(kk.sliceDoc(mk.from, mk.to))) || mk.firstChild
    }

    function sk(kk, mk, Gk) {
      let Qk, hk, ck = (0, Jk.jb)(kk).resolveInner(mk.head),
        Hk = Gk ? dk.h.closedBy : dk.h.openedBy;
      for (let xk = mk.head;;) {
        let mk = Gk ? ck.childAfter(xk) : ck.childBefore(xk);
        if (!mk) break;
        rk(kk, mk, Hk) ? ck = mk : xk = Gk ? mk.to : mk.from
      }
      return hk = ck.type.prop(Hk) && (Qk = Gk ? (0, Jk.ab)(kk, ck.from, 1) : (0, Jk.ab)(kk, ck.to, -1)) && Qk.matched ? Gk ? Qk.end.to : Qk.end.from : Gk ? ck.to : ck.from, xk.k.cursor(hk, Gk ? -1 : 1)
    }

    function km(kk, mk) {
      return Wk(kk, (Gk => {
        if (!Gk.empty) return Vk(Gk, mk);
        let Qk = kk.moveVertically(Gk, mk);
        return Qk.head != Gk.head ? Qk : kk.moveToLineBoundary(Gk, mk)
      }))
    }
    const mm = kk => km(kk, !1),
      Gm = kk => km(kk, !0);

    function Qm(kk) {
      let mk, Gk = kk.scrollDOM.clientHeight < kk.scrollDOM.scrollHeight - 2,
        Qk = 0,
        hk = 0;
      if (Gk) {
        for (let mk of kk.state.facet(Hk.d.scrollMargins)) {
          let Gk = mk(kk);
          (null === Gk || void 0 === Gk ? void 0 : Gk.top) && (Qk = Math.max(null === Gk || void 0 === Gk ? void 0 : Gk.top, Qk)), (null === Gk || void 0 === Gk ? void 0 : Gk.bottom) && (hk = Math.max(null === Gk || void 0 === Gk ? void 0 : Gk.bottom, hk))
        }
        mk = kk.scrollDOM.clientHeight - Qk - hk
      } else mk = (kk.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: Qk,
        marginBottom: hk,
        selfScroll: Gk,
        height: Math.max(kk.defaultLineHeight, mk - 5)
      }
    }

    function hm(kk, mk) {
      let Gk, Qk = Qm(kk),
        {
          state: hk
        } = kk,
        ck = Bk(hk.selection, (Gk => Gk.empty ? kk.moveVertically(Gk, mk, Qk.height) : Vk(Gk, mk)));
      if (ck.eq(hk.selection)) return !1;
      if (Qk.selfScroll) {
        let mk = kk.coordsAtPos(hk.selection.main.head),
          xk = kk.scrollDOM.getBoundingClientRect(),
          Jk = xk.top + Qk.marginTop,
          dk = xk.bottom - Qk.marginBottom;
        mk && mk.top > Jk && mk.bottom < dk && (Gk = Hk.d.scrollIntoView(ck.main.head, {
          y: "start",
          yMargin: mk.top - Jk
        }))
      }
      return kk.dispatch(Nk(hk, ck), {
        effects: Gk
      }), !0
    }
    const cm = kk => hm(kk, !1),
      xm = kk => hm(kk, !0);

    function Hm(kk, mk, Gk) {
      let Qk = kk.lineBlockAt(mk.head),
        hk = kk.moveToLineBoundary(mk, Gk);
      if (hk.head == mk.head && hk.head != (Gk ? Qk.to : Qk.from) && (hk = kk.moveToLineBoundary(mk, Gk, !1)), !Gk && hk.head == Qk.from && Qk.length) {
        let Gk = /^\s*/.exec(kk.state.sliceDoc(Qk.from, Math.min(Qk.from + 100, Qk.to)))[0].length;
        Gk && mk.head != Qk.from + Gk && (hk = xk.k.cursor(Qk.from + Gk))
      }
      return hk
    }

    function Jm(kk, mk, Gk) {
      let Qk = !1,
        hk = Bk(kk.selection, (mk => {
          let hk = (0, Jk.ab)(kk, mk.head, -1) || (0, Jk.ab)(kk, mk.head, 1) || mk.head > 0 && (0, Jk.ab)(kk, mk.head - 1, 1) || mk.head < kk.doc.length && (0, Jk.ab)(kk, mk.head + 1, -1);
          if (!hk || !hk.end) return mk;
          Qk = !0;
          let ck = hk.start.from == mk.head ? hk.end.to : hk.end.from;
          return Gk ? xk.k.range(mk.anchor, ck) : xk.k.cursor(ck)
        }));
      return !!Qk && (mk(Nk(kk, hk)), !0)
    }

    function dm(kk, mk) {
      let Gk = Bk(kk.state.selection, (kk => {
        let Gk = mk(kk);
        return xk.k.range(kk.anchor, Gk.head, Gk.goalColumn, Gk.bidiLevel || void 0, Gk.assoc)
      }));
      return !Gk.eq(kk.state.selection) && (kk.dispatch(Nk(kk.state, Gk)), !0)
    }

    function Zm(kk, mk) {
      return dm(kk, (Gk => kk.moveByChar(Gk, mk)))
    }
    const jm = kk => Zm(kk, !Ak(kk)),
      Mm = kk => Zm(kk, Ak(kk));

    function nm(kk, mk) {
      return dm(kk, (Gk => kk.moveByGroup(Gk, mk)))
    }

    function em(kk, mk) {
      return dm(kk, (Gk => kk.moveVertically(Gk, mk)))
    }
    const Xm = kk => em(kk, !1),
      Um = kk => em(kk, !0);

    function gm(kk, mk) {
      return dm(kk, (Gk => kk.moveVertically(Gk, mk, Qm(kk).height)))
    }
    const lm = kk => gm(kk, !1),
      pm = kk => gm(kk, !0),
      qm = kk => {
        let {
          state: mk,
          dispatch: Gk
        } = kk;
        return Gk(Nk(mk, {
          anchor: 0
        })), !0
      },
      Cm = kk => {
        let {
          state: mk,
          dispatch: Gk
        } = kk;
        return Gk(Nk(mk, {
          anchor: mk.doc.length
        })), !0
      },
      om = kk => {
        let {
          state: mk,
          dispatch: Gk
        } = kk;
        return Gk(Nk(mk, {
          anchor: mk.selection.main.anchor,
          head: 0
        })), !0
      },
      Rm = kk => {
        let {
          state: mk,
          dispatch: Gk
        } = kk;
        return Gk(Nk(mk, {
          anchor: mk.selection.main.anchor,
          head: mk.doc.length
        })), !0
      };

    function Pm(kk, mk) {
      let {
        state: Gk
      } = kk, Qk = Gk.selection, hk = Gk.selection.RM.slice();
      for (let ck of Gk.selection.RM) {
        let Qk = Gk.doc.lineAt(ck.head);
        if (mk ? Qk.to < kk.state.doc.length : Qk.from > 0)
          for (let Gk = ck;;) {
            let ck = kk.moveVertically(Gk, mk);
            if (ck.head < Qk.from || ck.head > Qk.to) {
              hk.some((kk => kk.head == ck.head)) || hk.push(ck);
              break
            }
            if (ck.head == Gk.head) break;
            Gk = ck
          }
      }
      return hk.length != Qk.RM.length && (kk.dispatch(Nk(Gk, xk.k.create(hk, hk.length - 1))), !0)
    }

    function Lm(kk, mk) {
      if (kk.state.readOnly) return !1;
      let Gk = "delete.selection",
        {
          state: Qk
        } = kk,
        hk = Qk.changeByRange((Qk => {
          let {
            from: hk,
            to: ck
          } = Qk;
          if (hk == ck) {
            let xk = mk(Qk);
            xk < hk ? (Gk = "delete.backward", xk = im(kk, xk, !1)) : xk > hk && (Gk = "delete.forward", xk = im(kk, xk, !0)), hk = Math.min(hk, xk), ck = Math.max(ck, xk)
          } else hk = im(kk, hk, !1), ck = im(kk, ck, !0);
          return hk == ck ? {
            range: Qk
          } : {
            changes: {
              from: hk,
              to: ck
            },
            range: xk.k.cursor(hk, hk < Qk.head ? -1 : 1)
          }
        }));
      return !hk.changes.empty && (kk.dispatch(Qk.update(hk, {
        scrollIntoView: !0,
        userEvent: Gk,
        effects: "delete.selection" == Gk ? Hk.d.announce.of(Qk.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function im(kk, mk, Gk) {
      if (kk instanceof Hk.d)
        for (let Qk of kk.state.facet(Hk.d.atomicRanges).map((mk => mk(kk)))) Qk.between(mk, mk, ((kk, Qk) => {
          kk < mk && Qk > mk && (mk = Gk ? Qk : kk)
        }));
      return mk
    }
    const Im = (kk, mk, Gk) => Lm(kk, (Qk => {
        let hk, ck, Hk = Qk.from,
          {
            state: dk
          } = kk,
          Zk = dk.doc.lineAt(Hk);
        if (Gk && !mk && Hk > Zk.from && Hk < Zk.from + 200 && !/[^ \t]/.test(hk = Zk.text.slice(0, Hk - Zk.from))) {
          if ("\t" == hk[hk.length - 1]) return Hk - 1;
          let kk = (0, xk.W)(hk, dk.tabSize) % (0, Jk.R)(dk) || (0, Jk.R)(dk);
          for (let mk = 0; mk < kk && " " == hk[hk.length - 1 - mk]; mk++) Hk--;
          ck = Hk
        } else ck = (0, xk.X)(Zk.text, Hk - Zk.from, mk, mk) + Zk.from, ck == Hk && Zk.number != (mk ? dk.doc.lines : 1) ? ck += mk ? 1 : -1 : !mk && /[\ufe00-\ufe0f]/.test(Zk.text.slice(ck - Zk.from, Hk - Zk.from)) && (ck = (0, xk.X)(Zk.text, ck - Zk.from, !1, !1) + Zk.from);
        return ck
      })),
      Tm = kk => Im(kk, !1, !0),
      Sm = kk => Im(kk, !0, !1),
      um = (kk, mk) => Lm(kk, (Gk => {
        let Qk = Gk.head,
          {
            state: hk
          } = kk,
          ck = hk.doc.lineAt(Qk),
          Hk = hk.charCategorizer(Qk);
        for (let kk = null;;) {
          if (Qk == (mk ? ck.to : ck.from)) {
            Qk == Gk.head && ck.number != (mk ? hk.doc.lines : 1) && (Qk += mk ? 1 : -1);
            break
          }
          let Jk = (0, xk.X)(ck.text, Qk - ck.from, mk) + ck.from,
            dk = ck.text.slice(Math.min(Qk, Jk) - ck.from, Math.max(Qk, Jk) - ck.from),
            Zk = Hk(dk);
          if (null != kk && Zk != kk) break;
          " " == dk && Qk == Gk.head || (kk = Zk), Qk = Jk
        }
        return Qk
      })),
      Dm = kk => um(kk, !1);

    function am(kk) {
      let mk = [],
        Gk = -1;
      for (let Qk of kk.selection.RM) {
        let hk = kk.doc.lineAt(Qk.from),
          ck = kk.doc.lineAt(Qk.to);
        if (Qk.empty || Qk.to != ck.from || (ck = kk.doc.lineAt(Qk.to - 1)), Gk >= hk.number) {
          let kk = mk[mk.length - 1];
          kk.to = ck.to, kk.RM.push(Qk)
        } else mk.push({
          from: hk.from,
          to: ck.to,
          RM: [Qk]
        });
        Gk = ck.number + 1
      }
      return mk
    }

    function wm(kk, mk, Gk) {
      if (kk.readOnly) return !1;
      let Qk = [],
        hk = [];
      for (let ck of am(kk)) {
        if (Gk ? ck.to == kk.doc.length : 0 == ck.from) continue;
        let mk = kk.doc.lineAt(Gk ? ck.to + 1 : ck.from - 1),
          Hk = mk.length + 1;
        if (Gk) {
          Qk.push({
            from: ck.to,
            to: mk.to
          }, {
            from: ck.from,
            insert: mk.text + kk.lineBreak
          });
          for (let mk of ck.RM) hk.push(xk.k.range(Math.min(kk.doc.length, mk.anchor + Hk), Math.min(kk.doc.length, mk.head + Hk)))
        } else {
          Qk.push({
            from: mk.from,
            to: ck.from
          }, {
            from: ck.to,
            insert: kk.lineBreak + mk.text
          });
          for (let kk of ck.RM) hk.push(xk.k.range(kk.anchor - Hk, kk.head - Hk))
        }
      }
      return !!Qk.length && (mk(kk.update({
        changes: Qk,
        scrollIntoView: !0,
        selection: xk.k.create(hk, kk.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function Em(kk, mk, Gk) {
      if (kk.readOnly) return !1;
      let Qk = [];
      for (let ck of am(kk)) Gk ? Qk.push({
        from: ck.from,
        insert: kk.doc.slice(ck.from, ck.to) + kk.lineBreak
      }) : Qk.push({
        from: ck.to,
        insert: kk.lineBreak + kk.doc.slice(ck.from, ck.to)
      });
      let hk = kk.changes(Qk);
      return mk(kk.update({
        changes: hk,
        selection: kk.selection.map(hk, Gk ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Ym = Om(!1);

    function Om(kk) {
      return mk => {
        let {
          state: Gk,
          dispatch: Qk
        } = mk;
        if (Gk.readOnly) return !1;
        let hk = Gk.changeByRange((mk => {
          let {
            from: Qk,
            to: hk
          } = mk, ck = Gk.doc.lineAt(Qk), Hk = !kk && Qk == hk && function(kk, mk) {
            if (/\(\)|\[\]|\{\}/.test(kk.sliceDoc(mk - 1, mk + 1))) return {
              from: mk,
              to: mk
            };
            let Gk, Qk = (0, Jk.jb)(kk).resolveInner(mk),
              hk = Qk.childBefore(mk),
              ck = Qk.childAfter(mk);
            return hk && ck && hk.to <= mk && ck.from >= mk && (Gk = hk.type.prop(dk.h.closedBy)) && Gk.indexOf(ck.name) > -1 && kk.doc.lineAt(hk.to).from == kk.doc.lineAt(ck.from).from && !/\S/.test(kk.sliceDoc(hk.to, ck.from)) ? {
              from: hk.to,
              to: ck.from
            } : null
          }(Gk, Qk);
          kk && (Qk = hk = (hk <= ck.to ? ck : Gk.doc.lineAt(hk)).to);
          let Zk = new Jk.i(Gk, {
              simulateBreak: Qk,
              simulateDoubleBreak: !!Hk
            }),
            jk = (0, Jk.T)(Zk, Qk);
          for (null == jk && (jk = (0, xk.W)(/^\s*/.exec(Gk.doc.lineAt(Qk).text)[0], Gk.tabSize)); hk < ck.to && /\s/.test(ck.text[hk - ck.from]);) hk++;
          Hk ? ({
            from: Qk,
            to: hk
          } = Hk) : Qk > ck.from && Qk < ck.from + 100 && !/\S/.test(ck.text.slice(0, Qk)) && (Qk = ck.from);
          let Mk = ["", (0, Jk.Y)(Gk, jk)];
          return Hk && Mk.push((0, Jk.Y)(Gk, Zk.lineIndent(ck.from, -1))), {
            changes: {
              from: Qk,
              to: hk,
              insert: xk.K.of(Mk)
            },
            range: xk.k.cursor(Qk + 1 + Mk[1].length)
          }
        }));
        return Qk(Gk.update(hk, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function Km(kk, mk) {
      let Gk = -1;
      return kk.changeByRange((Qk => {
        let hk = [];
        for (let xk = Qk.from; xk <= Qk.to;) {
          let ck = kk.doc.lineAt(xk);
          ck.number > Gk && (Qk.empty || Qk.to > ck.from) && (mk(ck, hk, Qk), Gk = ck.number), xk = ck.to + 1
        }
        let ck = kk.changes(hk);
        return {
          changes: hk,
          range: xk.k.range(ck.mapPos(Qk.anchor, 1), ck.mapPos(Qk.head, 1))
        }
      }))
    }
    const bm = kk => {
        let {
          state: mk,
          dispatch: Gk
        } = kk;
        return !mk.readOnly && (Gk(mk.update(Km(mk, ((kk, Gk) => {
          Gk.push({
            from: kk.from,
            insert: mk.facet(Jk.Z)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      tm = kk => {
        let {
          state: mk,
          dispatch: Gk
        } = kk;
        return !mk.readOnly && (Gk(mk.update(Km(mk, ((kk, Gk) => {
          let Qk = /^\s*/.exec(kk.text)[0];
          if (!Qk) return;
          let hk = (0, xk.W)(Qk, mk.tabSize),
            ck = 0,
            Hk = (0, Jk.Y)(mk, Math.max(0, hk - (0, Jk.R)(mk)));
          for (; ck < Qk.length && ck < Hk.length && Qk.charCodeAt(ck) == Hk.charCodeAt(ck);) ck++;
          Gk.push({
            from: kk.from + ck,
            to: kk.from + Qk.length,
            insert: Hk.slice(ck)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Bm = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: kk => Wk(kk, (mk => sk(kk.state, mk, !Ak(kk)))),
        shift: kk => dm(kk, (mk => sk(kk.state, mk, !Ak(kk))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: kk => Wk(kk, (mk => sk(kk.state, mk, Ak(kk)))),
        shift: kk => dm(kk, (mk => sk(kk.state, mk, Ak(kk))))
      }, {
        key: "Alt-ArrowUp",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk;
          return wm(mk, Gk, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk;
          return Em(mk, Gk, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk;
          return wm(mk, Gk, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk;
          return Em(mk, Gk, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: kk => Pm(kk, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: kk => Pm(kk, !0)
      }, {
        key: "Escape",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk, Qk = mk.selection, hk = null;
          return Qk.RM.length > 1 ? hk = xk.k.create([Qk.main]) : Qk.main.empty || (hk = xk.k.create([xk.k.cursor(Qk.main.head)])), !!hk && (Gk(Nk(mk, hk)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Om(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk, Qk = am(mk).map((kk => {
            let {
              from: Gk,
              to: Qk
            } = kk;
            return xk.k.range(Gk, Math.min(Qk + 1, mk.doc.length))
          }));
          return Gk(mk.update({
            selection: xk.k.create(Qk),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk, Qk = Bk(mk.selection, (kk => {
            let Gk = (0, Jk.jb)(mk),
              Qk = Gk.resolveStack(kk.from, 1);
            if (kk.empty) {
              let mk = Gk.resolveStack(kk.from, -1);
              mk.node.from >= Qk.node.from && mk.node.to <= Qk.node.to && (Qk = mk)
            }
            for (let mk = Qk; mk; mk = mk.next) {
              let {
                node: Gk
              } = mk;
              if ((Gk.from < kk.from && Gk.to >= kk.to || Gk.to > kk.to && Gk.from <= kk.from) && mk.next) return xk.k.range(Gk.to, Gk.from)
            }
            return kk
          }));
          return !Qk.eq(mk.selection) && (Gk(Nk(mk, Qk)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: tm
      }, {
        key: "Mod-]",
        run: bm
      }, {
        key: "Mod-Alt-\\",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk;
          if (mk.readOnly) return !1;
          let Qk = Object.create(null),
            hk = new Jk.i(mk, {
              overrideIndentation: kk => {
                let mk = Qk[kk];
                return null == mk ? -1 : mk
              }
            }),
            ck = Km(mk, ((kk, Gk, ck) => {
              let xk = (0, Jk.T)(hk, kk.from);
              if (null == xk) return;
              /\S/.test(kk.text) || (xk = 0);
              let Hk = /^\s*/.exec(kk.text)[0],
                dk = (0, Jk.Y)(mk, xk);
              (Hk != dk || ck.from < kk.from + Hk.length) && (Qk[kk.from] = xk, Gk.push({
                from: kk.from,
                to: kk.from + Hk.length,
                insert: dk
              }))
            }));
          return ck.changes.empty || Gk(mk.update(ck, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: kk => {
          if (kk.state.readOnly) return !1;
          let {
            state: mk
          } = kk, Gk = mk.changes(am(mk).map((kk => {
            let {
              from: Gk,
              to: Qk
            } = kk;
            return Gk > 0 ? Gk-- : Qk < mk.doc.length && Qk++, {
              from: Gk,
              to: Qk
            }
          }))), Qk = Bk(mk.selection, (mk => {
            let Gk;
            if (kk.lineWrapping) {
              let Qk = kk.lineBlockAt(mk.head),
                hk = kk.coordsAtPos(mk.head, mk.assoc || 1);
              hk && (Gk = Qk.bottom + kk.documentTop - hk.bottom + kk.defaultLineHeight / 2)
            }
            return kk.moveVertically(mk, !0, Gk)
          })).map(Gk);
          return kk.dispatch({
            changes: Gk,
            selection: Qk,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk;
          return Jm(mk, Gk, !1)
        }
      }, {
        key: "Mod-/",
        run: kk => {
          let {
            state: mk
          } = kk, Gk = mk.doc.lineAt(mk.selection.main.from), Qk = ek(kk.state, Gk.from);
          return Qk.line ? jk(kk) : !!Qk.block && nk(kk)
        }
      }, {
        key: "Alt-A",
        run: Mk
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: kk => (kk.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: yk,
        shift: jm,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: kk => fk(kk, !Ak(kk)),
        shift: kk => nm(kk, !Ak(kk)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: kk => Wk(kk, (mk => Hm(kk, mk, !Ak(kk)))),
        shift: kk => dm(kk, (mk => Hm(kk, mk, !Ak(kk)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: Fk,
        shift: Mm,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: kk => fk(kk, Ak(kk)),
        shift: kk => nm(kk, Ak(kk)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: kk => Wk(kk, (mk => Hm(kk, mk, Ak(kk)))),
        shift: kk => dm(kk, (mk => Hm(kk, mk, Ak(kk)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: mm,
        shift: Xm,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: qm,
        shift: om
      }, {
        mac: "Ctrl-ArrowUp",
        run: cm,
        shift: lm
      }, {
        key: "ArrowDown",
        run: Gm,
        shift: Um,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Cm,
        shift: Rm
      }, {
        mac: "Ctrl-ArrowDown",
        run: xm,
        shift: pm
      }, {
        key: "PageUp",
        run: cm,
        shift: lm
      }, {
        key: "PageDown",
        run: xm,
        shift: pm
      }, {
        key: "Home",
        run: kk => Wk(kk, (mk => Hm(kk, mk, !1))),
        shift: kk => dm(kk, (mk => Hm(kk, mk, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: qm,
        shift: om
      }, {
        key: "End",
        run: kk => Wk(kk, (mk => Hm(kk, mk, !0))),
        shift: kk => dm(kk, (mk => Hm(kk, mk, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Cm,
        shift: Rm
      }, {
        key: "Enter",
        run: Ym,
        shift: Ym
      }, {
        key: "Mod-a",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk;
          return Gk(mk.update({
            selection: {
              anchor: 0,
              head: mk.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: Tm,
        shift: Tm,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Sm,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Dm,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: kk => um(kk, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: kk => Lm(kk, (mk => {
          let Gk = kk.moveToLineBoundary(mk, !1).head;
          return mk.head > Gk ? Gk : Math.max(0, mk.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: kk => Lm(kk, (mk => {
          let Gk = kk.moveToLineBoundary(mk, !0).head;
          return mk.head < Gk ? Gk : Math.min(kk.state.doc.length, mk.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: yk,
        shift: jm,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: Fk,
        shift: Mm
      }, {
        key: "Ctrl-p",
        run: mm,
        shift: Xm
      }, {
        key: "Ctrl-n",
        run: Gm,
        shift: Um
      }, {
        key: "Ctrl-a",
        run: kk => Wk(kk, (mk => xk.k.cursor(kk.lineBlockAt(mk.head).from, 1))),
        shift: kk => dm(kk, (mk => xk.k.cursor(kk.lineBlockAt(mk.head).from)))
      }, {
        key: "Ctrl-e",
        run: kk => Wk(kk, (mk => xk.k.cursor(kk.lineBlockAt(mk.head).to, -1))),
        shift: kk => dm(kk, (mk => xk.k.cursor(kk.lineBlockAt(mk.head).to)))
      }, {
        key: "Ctrl-d",
        run: Sm
      }, {
        key: "Ctrl-h",
        run: Tm
      }, {
        key: "Ctrl-k",
        run: kk => Lm(kk, (mk => {
          let Gk = kk.lineBlockAt(mk.head).to;
          return mk.head < Gk ? Gk : Math.min(kk.state.doc.length, mk.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Dm
      }, {
        key: "Ctrl-o",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk;
          if (mk.readOnly) return !1;
          let Qk = mk.changeByRange((kk => ({
            changes: {
              from: kk.from,
              to: kk.to,
              insert: xk.K.of(["", ""])
            },
            range: xk.k.cursor(kk.from)
          })));
          return Gk(mk.update(Qk, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: kk => {
          let {
            state: mk,
            dispatch: Gk
          } = kk;
          if (mk.readOnly) return !1;
          let Qk = mk.changeByRange((kk => {
            if (!kk.empty || 0 == kk.from || kk.from == mk.doc.length) return {
              range: kk
            };
            let Gk = kk.from,
              Qk = mk.doc.lineAt(Gk),
              hk = Gk == Qk.from ? Gk - 1 : (0, xk.X)(Qk.text, Gk - Qk.from, !1) + Qk.from,
              ck = Gk == Qk.to ? Gk + 1 : (0, xk.X)(Qk.text, Gk - Qk.from, !0) + Qk.from;
            return {
              changes: {
                from: hk,
                to: ck,
                insert: mk.doc.slice(Gk, ck).append(mk.doc.slice(hk, Gk))
              },
              range: xk.k.cursor(ck)
            }
          }));
          return !Qk.changes.empty && (Gk(mk.update(Qk, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: xm
      }].map((kk => ({
        mac: kk.key,
        run: kk.run,
        shift: kk.shift
      }))))),
      Nm = {
        key: "Tab",
        run: bm,
        shift: tm
      };
    var Wm = Gk(54626),
      Vm = Gk(54582),
      zm = Gk(54629),
      Am = function(kk) {
        void 0 === kk && (kk = {});
        var {
          crosshairCursor: mk = !1
        } = kk, Gk = [];
        !1 !== kk.closeBracketsKeymap && (Gk = Gk.concat(Vm.f)), !1 !== kk.defaultKeymap && (Gk = Gk.concat(Bm)), !1 !== kk.searchKeymap && (Gk = Gk.concat(Wm.i)), !1 !== kk.historyKeymap && (Gk = Gk.concat(tk)), !1 !== kk.foldKeymap && (Gk = Gk.concat(Jk.I)), !1 !== kk.completionKeymap && (Gk = Gk.concat(Vm.p)), !1 !== kk.lintKeymap && (Gk = Gk.concat(zm.e));
        var Qk = [];
        return !1 !== kk.lineNumbers && Qk.push((0, Hk.M)()), !1 !== kk.highlightActiveLineGutter && Qk.push((0, Hk.y)()), !1 !== kk.highlightSpecialChars && Qk.push((0, Hk.E)()), !1 !== kk.history && Qk.push(function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Rk, Ck.of(kk), Hk.d.domEventHandlers({
            beforeinput(kk, mk) {
              let Gk = "historyUndo" == kk.inputType ? Lk : "historyRedo" == kk.inputType ? ik : null;
              return !!Gk && (kk.preventDefault(), Gk(mk))
            }
          })]
        }()), !1 !== kk.foldGutter && Qk.push((0, Jk.E)()), !1 !== kk.drawSelection && Qk.push((0, Hk.o)()), !1 !== kk.dropCursor && Qk.push((0, Hk.p)()), !1 !== kk.allowMultipleSelections && Qk.push(xk.l.allowMultipleSelections.of(!0)), !1 !== kk.indentOnInput && Qk.push((0, Jk.X)()), !1 !== kk.syntaxHighlighting && Qk.push((0, Jk.db)(Jk.v, {
          fallback: !0
        })), !1 !== kk.bracketMatching && Qk.push((0, Jk.q)()), !1 !== kk.closeBrackets && Qk.push((0, Vm.j)()), !1 !== kk.autocompletion && Qk.push((0, Vm.e)()), !1 !== kk.rectangularSelection && Qk.push((0, Hk.S)()), !1 !== mk && Qk.push((0, Hk.m)()), !1 !== kk.highlightActiveLine && Qk.push((0, Hk.C)()), !1 !== kk.highlightSelectionMatches && Qk.push((0, Wm.g)()), kk.tabSize && "number" === typeof kk.tabSize && Qk.push(Jk.Z.of(" ".repeat(kk.tabSize))), Qk.concat([Hk.I.of(Gk.flat())]).filter(Boolean)
      },
      ym = Gk(54611);
    const Fm = "#e5c07b",
      fm = "#e06c75",
      rm = "#56b6c2",
      sm = "#ffffff",
      kG = "#abb2bf",
      mG = "#7d8799",
      GG = "#61afef",
      QG = "#98c379",
      hG = "#d19a66",
      cG = "#c678dd",
      xG = "#21252b",
      HG = "#2c313a",
      JG = "#282c34",
      dG = "#353a42",
      ZG = "#3E4451",
      jG = "#528bff",
      MG = Hk.d.theme({
        "&": {
          color: kG,
          backgroundColor: JG
        },
        ".cm-content": {
          caretColor: jG
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: jG
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: ZG
        },
        ".cm-panels": {
          backgroundColor: xG,
          color: kG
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
          backgroundColor: JG,
          color: mG,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: HG
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: dG
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: dG,
          borderBottomColor: dG
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: HG,
            color: kG
          }
        }
      }, {
        dark: !0
      }),
      nG = Jk.e.define([{
        tag: ym.h.keyword,
        color: cG
      }, {
        tag: [ym.h.name, ym.h.deleted, ym.h.character, ym.h.propertyName, ym.h.macroName],
        color: fm
      }, {
        tag: [ym.h.function(ym.h.variableName), ym.h.labelName],
        color: GG
      }, {
        tag: [ym.h.color, ym.h.constant(ym.h.name), ym.h.standard(ym.h.name)],
        color: hG
      }, {
        tag: [ym.h.definition(ym.h.name), ym.h.separator],
        color: kG
      }, {
        tag: [ym.h.typeName, ym.h.className, ym.h.number, ym.h.changed, ym.h.annotation, ym.h.modifier, ym.h.self, ym.h.namespace],
        color: Fm
      }, {
        tag: [ym.h.operator, ym.h.operatorKeyword, ym.h.url, ym.h.escape, ym.h.regexp, ym.h.link, ym.h.special(ym.h.string)],
        color: rm
      }, {
        tag: [ym.h.meta, ym.h.comment],
        color: mG
      }, {
        tag: ym.h.strong,
        fontWeight: "bold"
      }, {
        tag: ym.h.emphasis,
        fontStyle: "italic"
      }, {
        tag: ym.h.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: ym.h.link,
        color: mG,
        textDecoration: "underline"
      }, {
        tag: ym.h.heading,
        fontWeight: "bold",
        color: fm
      }, {
        tag: [ym.h.atom, ym.h.bool, ym.h.special(ym.h.variableName)],
        color: hG
      }, {
        tag: [ym.h.processingInstruction, ym.h.string, ym.h.inserted],
        color: QG
      }, {
        tag: ym.h.invalid,
        color: sm
      }]),
      eG = [MG, (0, Jk.db)(nG)];
    var XG = Hk.d.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class UG {
      constructor(kk, mk) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = mk, this.timeoutMS = mk, this.callbacks.push(kk)
      }
      kM() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var kk = this.callbacks.slice();
          this.callbacks.length = 0, kk.forEach((kk => {
            try {
              kk()
            } catch (mk) {
              console.error("TimeoutLatch callback error:", mk)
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
    class gG {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(kk) {
        this.latches.add(kk), this.start()
      }
      remove(kk) {
        this.latches.delete(kk), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((kk => {
            kk.kM(), kk.isDone && this.remove(kk)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var lG = null,
      pG = xk.b.define(),
      qG = [];

    function CG(kk) {
      var {
        value: mk,
        selection: Gk,
        onChange: Qk,
        onStatistics: hk,
        onCreateEditor: Jk,
        onUpdate: dk,
        extensions: Zk = qG,
        autoFocus: jk,
        theme: Mk = "light",
        height: nk = null,
        minHeight: ek = null,
        maxHeight: Xk = null,
        width: Uk = null,
        minWidth: gk = null,
        maxWidth: lk = null,
        placeholder: pk = "",
        editable: qk = !0,
        readOnly: Ck = !1,
        indentWithTab: Rk = !0,
        basicSetup: Pk = !0,
        root: Lk,
        initialState: ik
      } = kk, [Ik, Tk] = (0, ck.useState)(), [vk, Sk] = (0, ck.useState)(), [uk, Dk] = (0, ck.useState)(), ak = (0, ck.useState)((() => ({
        current: null
      })))[0], wk = (0, ck.useState)((() => ({
        current: null
      })))[0], Ek = Hk.d.theme({
        "&": {
          height: nk,
          minHeight: ek,
          maxHeight: Xk,
          width: Uk,
          minWidth: gk,
          maxWidth: lk
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Yk = Hk.d.updateListener.of((kk => {
        if (kk.docChanged && "function" === typeof Qk && !kk.transactions.some((kk => kk.annotation(pG)))) {
          ak.current ? ak.current.reset() : (ak.current = new UG((() => {
            if (wk.current) {
              var kk = wk.current;
              wk.current = null, kk()
            }
            ak.current = null
          }), 200), ("undefined" === typeof window ? new gG : (lG || (lG = new gG), lG)).add(ak.current));
          var mk = kk.state.doc.toString();
          Qk(mk, kk)
        }
        hk && hk((kk => ({
          line: kk.state.doc.lineAt(kk.state.selection.main.from),
          lineCount: kk.state.doc.lines,
          lineBreak: kk.state.lineBreak,
          length: kk.state.doc.length,
          readOnly: kk.state.readOnly,
          tabSize: kk.state.tabSize,
          selection: kk.state.selection,
          selectionAsSingle: kk.state.selection.asSingle().main,
          RM: kk.state.selection.RM,
          selectionCode: kk.state.sliceDoc(kk.state.selection.main.from, kk.state.selection.main.to),
          selections: kk.state.selection.RM.map((mk => kk.state.sliceDoc(mk.from, mk.to))),
          selectedText: kk.state.selection.RM.some((kk => !kk.empty))
        }))(kk))
      })), Ok = function(kk) {
        void 0 === kk && (kk = {});
        var {
          indentWithTab: mk = !0,
          editable: Gk = !0,
          readOnly: Qk = !1,
          theme: hk = "light",
          placeholder: ck = "",
          basicSetup: Jk = !0
        } = kk, dk = [];
        switch (mk && dk.unshift(Hk.I.of([Nm])), Jk && ("boolean" === typeof Jk ? dk.unshift(Am()) : dk.unshift(Am(Jk))), ck && dk.unshift((0, Hk.R)(ck)), hk) {
          case "light":
            dk.push(XG);
            break;
          case "dark":
            dk.push(eG);
            break;
          case "none":
            break;
          default:
            dk.push(hk)
        }
        return !1 === Gk && dk.push(Hk.d.editable.of(!1)), Qk && dk.push(xk.l.readOnly.of(!0)), [...dk]
      }({
        theme: Mk,
        editable: qk,
        readOnly: Ck,
        placeholder: pk,
        indentWithTab: Rk,
        basicSetup: Pk
      }), Kk = [Yk, Ek, ...Ok];
      return dk && "function" === typeof dk && Kk.push(Hk.d.updateListener.of(dk)), Kk = Kk.concat(Zk), (0, ck.useLayoutEffect)((() => {
        if (Ik && !uk) {
          var kk = {
              doc: mk,
              selection: Gk,
              extensions: Kk
            },
            Qk = ik ? xk.l.fromJSON(ik.json, kk, ik.fields) : xk.l.create(kk);
          if (Dk(Qk), !vk) {
            var hk = new Hk.d({
              state: Qk,
              parent: Ik,
              root: Lk
            });
            Sk(hk), Jk && Jk(hk, Qk)
          }
        }
        return () => {
          vk && (Dk(void 0), Sk(void 0))
        }
      }), [Ik, uk]), (0, ck.useEffect)((() => {
        kk.container && Tk(kk.container)
      }), [kk.container]), (0, ck.useEffect)((() => () => {
        vk && (vk.destroy(), Sk(void 0)), ak.current && (ak.current.cancel(), ak.current = null)
      }), [vk]), (0, ck.useEffect)((() => {
        jk && vk && vk.focus()
      }), [jk, vk]), (0, ck.useEffect)((() => {
        vk && vk.dispatch({
          effects: xk.C.reconfigure.of(Kk)
        })
      }), [Mk, Zk, nk, ek, Xk, Uk, gk, lk, pk, qk, Ck, Rk, Pk, Qk, dk]), (0, ck.useEffect)((() => {
        if (void 0 !== mk) {
          var kk = vk ? vk.state.doc.toString() : "";
          if (vk && mk !== kk) {
            var Gk = () => {
              vk && mk !== vk.state.doc.toString() && vk.dispatch({
                changes: {
                  from: 0,
                  to: vk.state.doc.toString().length,
                  insert: mk || ""
                },
                annotations: [pG.of(!0)]
              })
            };
            ak.current && !ak.current.isDone ? wk.current = Gk : Gk()
          }
        }
      }), [mk, vk]), {
        state: uk,
        setState: Dk,
        view: vk,
        setView: Sk,
        container: Ik,
        setContainer: Tk
      }
    }
    var oG = Gk(1322),
      RG = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      PG = (0, ck.forwardRef)(((kk, mk) => {
        var {
          className: Gk,
          value: xk = "",
          selection: Hk,
          extensions: Jk = [],
          onChange: dk,
          onStatistics: Zk,
          onCreateEditor: jk,
          onUpdate: Mk,
          autoFocus: nk,
          theme: ek = "light",
          height: Xk,
          minHeight: Uk,
          maxHeight: gk,
          width: lk,
          minWidth: pk,
          maxWidth: qk,
          basicSetup: Ck,
          placeholder: Rk,
          indentWithTab: Pk,
          editable: Lk,
          readOnly: ik,
          root: Ik,
          initialState: Tk
        } = kk, vk = (0, hk.d)(kk, RG), Sk = (0, ck.useRef)(null), {
          state: uk,
          view: Dk,
          container: ak,
          setContainer: wk
        } = CG({
          root: Ik,
          value: xk,
          autoFocus: nk,
          theme: ek,
          height: Xk,
          minHeight: Uk,
          maxHeight: gk,
          width: lk,
          minWidth: pk,
          maxWidth: qk,
          basicSetup: Ck,
          placeholder: Rk,
          indentWithTab: Pk,
          editable: Lk,
          readOnly: ik,
          selection: Hk,
          onChange: dk,
          onStatistics: Zk,
          onCreateEditor: jk,
          onUpdate: Mk,
          extensions: Jk,
          initialState: Tk
        });
        (0, ck.useImperativeHandle)(mk, (() => ({
          editor: Sk.current,
          state: uk,
          view: Dk
        })), [Sk, ak, uk, Dk]);
        var Ek = (0, ck.useCallback)((kk => {
          Sk.current = kk, wk(kk)
        }), [wk]);
        if ("string" !== typeof xk) throw new Error("value must be typeof string but got " + typeof xk);
        var Yk = "string" === typeof ek ? "cm-theme-" + ek : "cm-theme";
        return (0, oG.jsx)("div", (0, Qk.c)({
          ref: Ek,
          className: Yk + (Gk ? " " + Gk : "")
        }, vk))
      }));
    PG.displayName = "CodeMirror";
    const LG = PG
  },
  54598: (kk, mk, Gk) => {
    function Qk() {
      var kk = arguments[0];
      "string" == typeof kk && (kk = document.createElement(kk));
      var mk = 1,
        Gk = arguments[1];
      if (Gk && "object" == typeof Gk && null == Gk.nodeType && !Array.isArray(Gk)) {
        for (var Qk in Gk)
          if (Object.prototype.hasOwnProperty.call(Gk, Qk)) {
            var ck = Gk[Qk];
            "string" == typeof ck ? kk.setAttribute(Qk, ck) : null != ck && (kk[Qk] = ck)
          } mk++
      }
      for (; mk < arguments.length; mk++) hk(kk, arguments[mk]);
      return kk
    }

    function hk(kk, mk) {
      if ("string" == typeof mk) kk.appendChild(document.createTextNode(mk));
      else if (null == mk);
      else if (null != mk.nodeType) kk.appendChild(mk);
      else {
        if (!Array.isArray(mk)) throw new RangeError("Unsupported child node: " + mk);
        for (var Gk = 0; Gk < mk.length; Gk++) hk(kk, mk[Gk])
      }
    }
    Gk.d(mk, {
      b: () => Qk
    })
  },
  54596: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk
    });
    const Qk = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      hk = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      ck = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class xk {
      constructor(kk, mk) {
        this.rules = [];
        let {
          finish: Gk
        } = mk || {};

        function Qk(kk) {
          return /^@/.test(kk) ? [kk] : kk.split(/,\s*/)
        }

        function hk(kk, mk, ck, xk) {
          let Hk = [],
            Jk = /^@(\w+)\b/.exec(kk[0]),
            dk = Jk && "keyframes" == Jk[1];
          if (Jk && null == mk) return ck.push(kk[0] + ";");
          for (let Gk in mk) {
            let xk = mk[Gk];
            if (/&/.test(Gk)) hk(Gk.split(/,\s*/).map((mk => kk.map((kk => mk.replace(/&/, kk))))).reduce(((kk, mk) => kk.concat(mk))), xk, ck);
            else if (xk && "object" == typeof xk) {
              if (!Jk) throw new RangeError("The value of a property (" + Gk + ") should be a primitive value.");
              hk(Qk(Gk), xk, Hk, dk)
            } else null != xk && Hk.push(Gk.replace(/_.*/, "").replace(/[A-Z]/g, (kk => "-" + kk.toLowerCase())) + ": " + xk + ";")
          }(Hk.length || dk) && ck.push((!Gk || Jk || xk ? kk : kk.map(Gk)).join(", ") + " {" + Hk.join(" ") + "}")
        }
        for (let ck in kk) hk(Qk(ck), kk[ck], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let kk = ck[Qk] || 1;
        return ck[Qk] = kk + 1, "\u037c" + kk.toString(36)
      }
      static mount(kk, mk, Gk) {
        let Qk = kk[hk],
          ck = Gk && Gk.nonce;
        Qk ? ck && Qk.setNonce(ck) : Qk = new Jk(kk, ck), Qk.mount(Array.isArray(mk) ? mk : [mk], kk)
      }
    }
    let Hk = new Map;
    class Jk {
      constructor(kk, mk) {
        let Gk = kk.ownerDocument || kk,
          Qk = Gk.defaultView;
        if (!kk.head && kk.adoptedStyleSheets && Qk.CSSStyleSheet) {
          let mk = Hk.get(Gk);
          if (mk) return kk[hk] = mk;
          this.sheet = new Qk.CSSStyleSheet, Hk.set(Gk, this)
        } else this.styleTag = Gk.createElement("style"), mk && this.styleTag.setAttribute("nonce", mk);
        this.modules = [], kk[hk] = this
      }
      mount(kk, mk) {
        let Gk = this.sheet,
          Qk = 0,
          hk = 0;
        for (let ck = 0; ck < kk.length; ck++) {
          let mk = kk[ck],
            xk = this.modules.indexOf(mk);
          if (xk < hk && xk > -1 && (this.modules.splice(xk, 1), hk--, xk = -1), -1 == xk) {
            if (this.modules.splice(hk++, 0, mk), Gk)
              for (let kk = 0; kk < mk.rules.length; kk++) Gk.insertRule(mk.rules[kk], Qk++)
          } else {
            for (; hk < xk;) Qk += this.modules[hk++].rules.length;
            Qk += mk.rules.length, hk++
          }
        }
        if (Gk) mk.adoptedStyleSheets.indexOf(this.sheet) < 0 && (mk.adoptedStyleSheets = [this.sheet, ...mk.adoptedStyleSheets]);
        else {
          let kk = "";
          for (let mk = 0; mk < this.modules.length; mk++) kk += this.modules[mk].getRules() + "\n";
          this.styleTag.textContent = kk;
          let Gk = mk.head || mk;
          this.styleTag.parentNode != Gk && Gk.insertBefore(this.styleTag, Gk.firstChild)
        }
      }
      setNonce(kk) {
        this.styleTag && this.styleTag.getAttribute("nonce") != kk && this.styleTag.setAttribute("nonce", kk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);