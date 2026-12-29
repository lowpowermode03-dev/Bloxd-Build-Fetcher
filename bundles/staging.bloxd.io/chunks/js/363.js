export const id = 363;
export const ids = [363];
export const modules = {
  55242: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => ab,
      c: () => Yb,
      e: () => Kb,
      i: () => Zh,
      k: () => Nb,
      l: () => Rh,
      m: () => Wb
    });
    var xh = Bh(55245),
      Vh = Bh(55253),
      kh = Bh(55272);
    class Oh {
      constructor(hh, bh, Bh, xh) {
        this.state = hh, this.pos = bh, this.explicit = Bh, this.view = xh, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(hh) {
        let bh = (0, kh.qb)(this.state).resolveInner(this.pos, -1);
        for (; bh && hh.indexOf(bh.name) < 0;) bh = bh.parent;
        return bh ? {
          from: bh.from,
          to: this.pos,
          text: this.state.sliceDoc(bh.from, this.pos),
          type: bh.type
        } : null
      }
      matchBefore(hh) {
        let bh = this.state.doc.lineAt(this.pos),
          Bh = Math.max(bh.from, this.pos - 250),
          xh = bh.text.slice(Bh - bh.from, this.pos - bh.from),
          Vh = xh.search(Wh(hh, !1));
        return Vh < 0 ? null : {
          from: Bh + Vh,
          to: this.pos,
          text: xh.slice(Vh)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(hh, bh, Bh) {
        "abort" == hh && this.abortListeners && (this.abortListeners.push(bh), Bh && Bh.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function vh(hh) {
      let bh = Object.keys(hh).join(""),
        Bh = /\w/.test(bh);
      return Bh && (bh = bh.replace(/\w/g, "")), `[${Bh?"\\w":""}${bh.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function Zh(hh) {
      let bh = hh.map((hh => "string" == typeof hh ? {
          label: hh
        } : hh)),
        [Bh, xh] = bh.every((hh => /^\w+$/.test(hh.label))) ? [/\w*$/, /\w+$/] : function(hh) {
          let bh = Object.create(null),
            Bh = Object.create(null);
          for (let {
              label: Vh
            }
            of hh) {
            bh[Vh[0]] = !0;
            for (let hh = 1; hh < Vh.length; hh++) Bh[Vh[hh]] = !0
          }
          let xh = vh(bh) + vh(Bh) + "*$";
          return [new RegExp("^" + xh), new RegExp(xh)]
        }(bh);
      return hh => {
        let Vh = hh.matchBefore(xh);
        return Vh || hh.explicit ? {
          from: Vh ? Vh.from : hh.pos,
          options: bh,
          validFor: Bh
        } : null
      }
    }

    function Rh(hh, bh) {
      return Bh => {
        for (let bh = (0, kh.qb)(Bh.state).resolveInner(Bh.pos, -1); bh; bh = bh.parent) {
          if (hh.indexOf(bh.name) > -1) return null;
          if (bh.type.isTop) break
        }
        return bh(Bh)
      }
    }
    class nh {
      constructor(hh, bh, Bh, xh) {
        this.completion = hh, this.source = bh, this.match = Bh, this.score = xh
      }
    }

    function oh(hh) {
      return hh.selection.main.from
    }

    function Wh(hh, bh) {
      var Bh;
      let {
        source: xh
      } = hh, Vh = bh && "^" != xh[0], kh = "$" != xh[xh.length - 1];
      return Vh || kh ? new RegExp(`${Vh?"^":""}(?:${xh})${kh?"$":""}`, null !== (Bh = hh.flags) && void 0 !== Bh ? Bh : hh.ignoreCase ? "i" : "") : hh
    }
    const Th = xh.e.define();

    function Hh(hh, bh, Bh, Vh) {
      let {
        main: kh
      } = hh.selection, Oh = Bh - kh.from, vh = Vh - kh.from;
      return {
        ...hh.changeByRange((Zh => {
          if (Zh != kh && Bh != Vh && hh.sliceDoc(Zh.from + Oh, Zh.from + vh) != hh.sliceDoc(Bh, Vh)) return {
            range: Zh
          };
          let Rh = hh.toText(bh);
          return {
            changes: {
              from: Zh.from + Oh,
              to: Vh == kh.from ? Zh.to : Zh.from + vh,
              insert: Rh
            },
            range: xh.j.cursor(Zh.from + Oh + Rh.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const th = new WeakMap;

    function fh(hh) {
      if (!Array.isArray(hh)) return hh;
      let bh = th.get(hh);
      return bh || th.set(hh, bh = Zh(hh)), bh
    }
    const Xh = xh.z.define(),
      Kh = xh.z.define();
    class mh {
      constructor(hh) {
        this.pattern = hh, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let bh = 0; bh < hh.length;) {
          let Bh = (0, xh.H)(hh, bh),
            Vh = (0, xh.K)(Bh);
          this.chars.push(Bh);
          let kh = hh.slice(bh, bh + Vh),
            Oh = kh.toUpperCase();
          this.folded.push((0, xh.H)(Oh == kh ? kh.toLowerCase() : Oh, 0)), bh += Vh
        }
        this.astral = hh.length != this.chars.length
      }
      ret(hh, bh) {
        return this.score = hh, this.matched = bh, this
      }
      match(hh) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (hh.length < this.pattern.length) return null;
        let {
          chars: bh,
          folded: Bh,
          any: Vh,
          precise: kh,
          byWord: Oh
        } = this;
        if (1 == bh.length) {
          let Vh = (0, xh.H)(hh, 0),
            kh = (0, xh.K)(Vh),
            Oh = kh == hh.length ? 0 : -100;
          if (Vh == bh[0]);
          else {
            if (Vh != Bh[0]) return null;
            Oh += -200
          }
          return this.ret(Oh, [0, kh])
        }
        let vh = hh.indexOf(this.pattern);
        if (0 == vh) return this.ret(hh.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let Zh = bh.length,
          Rh = 0;
        if (vh < 0) {
          for (let kh = 0, Oh = Math.min(hh.length, 200); kh < Oh && Rh < Zh;) {
            let Oh = (0, xh.H)(hh, kh);
            Oh != bh[Rh] && Oh != Bh[Rh] || (Vh[Rh++] = kh), kh += (0, xh.K)(Oh)
          }
          if (Rh < Zh) return null
        }
        let nh = 0,
          oh = 0,
          Wh = !1,
          Th = 0,
          Hh = -1,
          th = -1,
          fh = /[a-z]/.test(hh),
          Xh = !0;
        for (let Kh = 0, mh = Math.min(hh.length, 200), wh = 0; Kh < mh && oh < Zh;) {
          let Vh = (0, xh.H)(hh, Kh);
          vh < 0 && (nh < Zh && Vh == bh[nh] && (kh[nh++] = Kh), Th < Zh && (Vh == bh[Th] || Vh == Bh[Th] ? (0 == Th && (Hh = Kh), th = Kh + 1, Th++) : Th = 0));
          let Rh, mh = Vh < 255 ? Vh >= 48 && Vh <= 57 || Vh >= 97 && Vh <= 122 ? 2 : Vh >= 65 && Vh <= 90 ? 1 : 0 : (Rh = (0, xh.X)(Vh)) != Rh.toLowerCase() ? 1 : Rh != Rh.toUpperCase() ? 2 : 0;
          (!Kh || 1 == mh && fh || 0 == wh && 0 != mh) && (bh[oh] == Vh || Bh[oh] == Vh && (Wh = !0) ? Oh[oh++] = Kh : Oh.length && (Xh = !1)), wh = mh, Kh += (0, xh.K)(Vh)
        }
        return oh == Zh && 0 == Oh[0] && Xh ? this.result((Wh ? -200 : 0) - 100, Oh, hh) : Th == Zh && 0 == Hh ? this.ret(-200 - hh.length + (th == hh.length ? 0 : -100), [0, th]) : vh > -1 ? this.ret(-700 - hh.length, [vh, vh + this.pattern.length]) : Th == Zh ? this.ret(-900 - hh.length, [Hh, th]) : oh == Zh ? this.result((Wh ? -200 : 0) - 100 - 700 + (Xh ? 0 : -1100), Oh, hh) : 2 == bh.length ? null : this.result((Vh[0] ? -700 : 0) - 200 - 1100, Vh, hh)
      }
      result(hh, bh, Bh) {
        let Vh = [],
          kh = 0;
        for (let Oh of bh) {
          let hh = Oh + (this.astral ? (0, xh.K)((0, xh.H)(Bh, Oh)) : 1);
          kh && Vh[kh - 1] == Oh ? Vh[kh - 1] = hh : (Vh[kh++] = Oh, Vh[kh++] = hh)
        }
        return this.ret(hh - Bh.length, Vh)
      }
    }
    class wh {
      constructor(hh) {
        this.pattern = hh, this.matched = [], this.score = 0, this.folded = hh.toLowerCase()
      }
      match(hh) {
        if (hh.length < this.pattern.length) return null;
        let bh = hh.slice(0, this.pattern.length),
          Bh = bh == this.pattern ? 0 : bh.toLowerCase() == this.folded ? -200 : null;
        return null == Bh ? null : (this.matched = [0, bh.length], this.score = Bh + (hh.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const lh = xh.m.define({
      combine: hh => (0, xh.N)(hh, {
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
        positionInfo: ih,
        filterStrict: !1,
        compareCompletions: (hh, bh) => (hh.sortText || hh.label).localeCompare(bh.sortText || bh.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (hh, bh) => hh && bh,
        closeOnBlur: (hh, bh) => hh && bh,
        icons: (hh, bh) => hh && bh,
        tooltipClass: (hh, bh) => Bh => Ch(hh(Bh), bh(Bh)),
        optionClass: (hh, bh) => Bh => Ch(hh(Bh), bh(Bh)),
        addToOptions: (hh, bh) => hh.concat(bh),
        filterStrict: (hh, bh) => hh || bh
      })
    });

    function Ch(hh, bh) {
      return hh ? bh ? hh + " " + bh : hh : bh
    }

    function ih(hh, bh, Bh, xh, kh, Oh) {
      let vh, Zh, Rh = hh.textDirection == Vh.h.RTL,
        nh = Rh,
        oh = !1,
        Wh = "top",
        Th = bh.left - kh.left,
        Hh = kh.right - bh.right,
        th = xh.right - xh.left,
        fh = xh.bottom - xh.top;
      if (nh && Th < Math.min(th, Hh) ? nh = !1 : !nh && Hh < Math.min(th, Th) && (nh = !0), th <= (nh ? Th : Hh)) vh = Math.max(kh.top, Math.min(Bh.top, kh.bottom - fh)) - bh.top, Zh = Math.min(400, nh ? Th : Hh);
      else {
        oh = !0, Zh = Math.min(400, (Rh ? bh.right : kh.right - bh.left) - 30);
        let hh = kh.bottom - bh.bottom;
        hh >= fh || hh > bh.top ? vh = Bh.bottom - bh.top : (Wh = "bottom", vh = bh.bottom - Bh.top)
      }
      return {
        style: `${Wh}: ${vh/((bh.bottom-bh.top)/Oh.offsetHeight)}px; max-width: ${Zh/((bh.right-bh.left)/Oh.offsetWidth)}px`,
        class: "cm-completionInfo-" + (oh ? Rh ? "left-narrow" : "right-narrow" : nh ? "left" : "right")
      }
    }
    const Yh = xh.z.define();

    function Qh(hh, bh, Bh) {
      if (hh <= Bh) return {
        from: 0,
        to: hh
      };
      if (bh < 0 && (bh = 0), bh <= hh >> 1) {
        let hh = Math.floor(bh / Bh);
        return {
          from: hh * Bh,
          to: (hh + 1) * Bh
        }
      }
      let xh = Math.floor((hh - bh) / Bh);
      return {
        from: hh - (xh + 1) * Bh,
        to: hh - xh * Bh
      }
    }
    class Lh {
      constructor(hh, bh, Bh) {
        this.view = hh, this.stateField = bh, this.applyCompletion = Bh, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: hh => this.placeInfo(hh),
          key: this
        }, this.space = null, this.currentClass = "";
        let xh = hh.state.field(bh),
          {
            options: Vh,
            selected: kh
          } = xh.open,
          Oh = hh.state.facet(lh);
        this.optionContent = function(hh) {
          let bh = hh.addToOptions.slice();
          return hh.icons && bh.push({
            render(hh) {
              let bh = document.createElement("div");
              return bh.classList.add("cm-completionIcon"), hh.type && bh.classList.add(...hh.type.split(/\s+/g).map((hh => "cm-completionIcon-" + hh))), bh.setAttribute("aria-hidden", "true"), bh
            },
            position: 20
          }), bh.push({
            render(hh, bh, Bh, xh) {
              let Vh = document.createElement("span");
              Vh.className = "cm-completionLabel";
              let kh = hh.displayLabel || hh.label,
                Oh = 0;
              for (let vh = 0; vh < xh.length;) {
                let hh = xh[vh++],
                  bh = xh[vh++];
                hh > Oh && Vh.appendChild(document.createTextNode(kh.slice(Oh, hh)));
                let Bh = Vh.appendChild(document.createElement("span"));
                Bh.appendChild(document.createTextNode(kh.slice(hh, bh))), Bh.className = "cm-completionMatchedText", Oh = bh
              }
              return Oh < kh.length && Vh.appendChild(document.createTextNode(kh.slice(Oh))), Vh
            },
            position: 50
          }, {
            render(hh) {
              if (!hh.detail) return null;
              let bh = document.createElement("span");
              return bh.className = "cm-completionDetail", bh.textContent = hh.detail, bh
            },
            position: 80
          }), bh.sort(((hh, bh) => hh.position - bh.position)).map((hh => hh.render))
        }(Oh), this.optionClass = Oh.optionClass, this.tooltipClass = Oh.tooltipClass, this.range = Qh(Vh.length, kh, Oh.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(hh.state), this.dom.addEventListener("mousedown", (Bh => {
          let {
            options: xh
          } = hh.state.field(bh).open;
          for (let bh, Vh = Bh.target; Vh && Vh != this.dom; Vh = Vh.parentNode)
            if ("LI" == Vh.nodeName && (bh = /-(\d+)$/.exec(Vh.id)) && +bh[1] < xh.length) return this.applyCompletion(hh, xh[+bh[1]]), void Bh.preventDefault();
          if (Bh.target == this.list) {
            let bh = this.list.classList.contains("cm-completionListIncompleteTop") && Bh.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && Bh.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != bh && (hh.dispatch({
              effects: Yh.of(bh)
            }), Bh.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (bh => {
          let Bh = hh.state.field(this.stateField, !1);
          Bh && Bh.tooltip && hh.state.facet(lh).closeOnBlur && bh.relatedTarget != hh.contentDOM && hh.dispatch({
            effects: Kh.of(null)
          })
        })), this.showOptions(Vh, xh.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(hh, bh) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(hh, bh, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(hh) {
        var bh;
        let Bh = hh.state.field(this.stateField),
          xh = hh.startState.field(this.stateField);
        if (this.updateTooltipClass(hh.state), Bh != xh) {
          let {
            options: Vh,
            selected: kh,
            disabled: Oh
          } = Bh.open;
          xh.open && xh.open.options == Vh || (this.range = Qh(Vh.length, kh, hh.state.facet(lh).maxRenderedOptions), this.showOptions(Vh, Bh.id)), this.updateSel(), Oh != (null === (bh = xh.open) || void 0 === bh ? void 0 : bh.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!Oh)
        }
      }
      updateTooltipClass(hh) {
        let bh = this.tooltipClass(hh);
        if (bh != this.currentClass) {
          for (let hh of this.currentClass.split(" ")) hh && this.dom.classList.remove(hh);
          for (let hh of bh.split(" ")) hh && this.dom.classList.add(hh);
          this.currentClass = bh
        }
      }
      positioned(hh) {
        this.space = hh, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let hh = this.view.state.field(this.stateField),
          bh = hh.open;
        (bh.selected > -1 && bh.selected < this.range.from || bh.selected >= this.range.to) && (this.range = Qh(bh.options.length, bh.selected, this.view.state.facet(lh).maxRenderedOptions), this.showOptions(bh.options, hh.id));
        let Bh = this.updateSelectedOption(bh.selected);
        if (Bh) {
          this.destroyInfo();
          let {
            completion: xh
          } = bh.options[bh.selected], {
            info: kh
          } = xh;
          if (!kh) return;
          let Oh = "string" === typeof kh ? document.createTextNode(kh) : kh(xh);
          if (!Oh) return;
          "then" in Oh ? Oh.then((bh => {
            bh && this.view.state.field(this.stateField, !1) == hh && this.addInfoPane(bh, xh)
          })).catch((hh => (0, Vh.X)(this.view.state, hh, "completion info"))) : (this.addInfoPane(Oh, xh), Bh.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(hh, bh) {
        this.destroyInfo();
        let Bh = this.info = document.createElement("div");
        if (Bh.className = "cm-tooltip cm-completionInfo", Bh.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != hh.nodeType) Bh.appendChild(hh), this.infoDestroy = null;
        else {
          let {
            dom: bh,
            destroy: xh
          } = hh;
          Bh.appendChild(bh), this.infoDestroy = xh || null
        }
        this.dom.appendChild(Bh), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(hh) {
        let bh = null;
        for (let Bh = this.list.firstChild, xh = this.range.from; Bh; Bh = Bh.nextSibling, xh++) "LI" == Bh.nodeName && Bh.id ? xh == hh ? Bh.hasAttribute("aria-selected") || (Bh.setAttribute("aria-selected", "true"), bh = Bh) : Bh.hasAttribute("aria-selected") && (Bh.removeAttribute("aria-selected"), Bh.removeAttribute("aria-describedby")) : xh--;
        return bh && function(hh, bh) {
          let Bh = hh.getBoundingClientRect(),
            xh = bh.getBoundingClientRect(),
            Vh = Bh.height / hh.offsetHeight;
          xh.top < Bh.top ? hh.scrollTop -= (Bh.top - xh.top) / Vh : xh.bottom > Bh.bottom && (hh.scrollTop += (xh.bottom - Bh.bottom) / Vh)
        }(this.list, bh), bh
      }
      measureInfo() {
        let hh = this.dom.querySelector("[aria-selected]");
        if (!hh || !this.info) return null;
        let bh = this.dom.getBoundingClientRect(),
          Bh = this.info.getBoundingClientRect(),
          xh = hh.getBoundingClientRect(),
          Vh = this.space;
        if (!Vh) {
          let hh = this.dom.ownerDocument.documentElement;
          Vh = {
            left: 0,
            top: 0,
            right: hh.clientWidth,
            bottom: hh.clientHeight
          }
        }
        return xh.top > Math.min(Vh.bottom, bh.bottom) - 10 || xh.bottom < Math.max(Vh.top, bh.top) + 10 ? null : this.view.state.facet(lh).positionInfo(this.view, bh, xh, Bh, Vh, this.dom)
      }
      placeInfo(hh) {
        this.info && (hh ? (hh.style && (this.info.style.cssText = hh.style), this.info.className = "cm-tooltip cm-completionInfo " + (hh.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(hh, bh, Bh) {
        const xh = document.createElement("ul");
        xh.id = bh, xh.setAttribute("role", "listbox"), xh.setAttribute("aria-expanded", "true"), xh.setAttribute("aria-label", this.view.state.phrase("Completions")), xh.addEventListener("mousedown", (hh => {
          hh.target == xh && hh.preventDefault()
        }));
        let Vh = null;
        for (let kh = Bh.from; kh < Bh.to; kh++) {
          let {
            completion: Oh,
            match: vh
          } = hh[kh], {
            section: Zh
          } = Oh;
          if (Zh) {
            let hh = "string" == typeof Zh ? Zh : Zh.name;
            if (hh != Vh && (kh > Bh.from || 0 == Bh.from))
              if (Vh = hh, "string" != typeof Zh && Zh.header) xh.appendChild(Zh.header(Zh));
              else {
                xh.appendChild(document.createElement("completion-section")).textContent = hh
              }
          }
          const Rh = xh.appendChild(document.createElement("li"));
          Rh.id = bh + "-" + kh, Rh.setAttribute("role", "option");
          let nh = this.optionClass(Oh);
          nh && (Rh.className = nh);
          for (let hh of this.optionContent) {
            let bh = hh(Oh, this.view.state, this.view, vh);
            bh && Rh.appendChild(bh)
          }
        }
        return Bh.from && xh.classList.add("cm-completionListIncompleteTop"), Bh.to < hh.length && xh.classList.add("cm-completionListIncompleteBottom"), xh
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function ph(hh, bh) {
      return Bh => new Lh(Bh, hh, bh)
    }

    function dh(hh) {
      return 100 * (hh.boost || 0) + (hh.apply ? 10 : 0) + (hh.info ? 5 : 0) + (hh.type ? 1 : 0)
    }
    class Ih {
      constructor(hh, bh, Bh, xh, Vh, kh) {
        this.options = hh, this.attrs = bh, this.tooltip = Bh, this.timestamp = xh, this.selected = Vh, this.disabled = kh
      }
      setSelected(hh, bh) {
        return hh == this.selected || hh >= this.options.length ? this : new Ih(this.options, Nh(bh, hh), this.tooltip, this.timestamp, hh, this.disabled)
      }
      static build(hh, bh, Bh, xh, Vh, kh) {
        if (xh && !kh && hh.some((hh => hh.isPending))) return xh.setDisabled();
        let Oh = function(hh, bh) {
          let Bh = [],
            xh = null,
            Vh = null,
            kh = hh => {
              Bh.push(hh);
              let {
                section: bh
              } = hh.completion;
              if (bh) {
                xh || (xh = []);
                let hh = "string" == typeof bh ? bh : bh.name;
                xh.some((bh => bh.name == hh)) || xh.push("string" == typeof bh ? {
                  name: hh
                } : bh)
              }
            },
            Oh = bh.facet(lh);
          for (let oh of hh)
            if (oh.hasResult()) {
              let hh = oh.result.getMatch;
              if (!1 === oh.result.filter)
                for (let bh of oh.result.options) kh(new nh(bh, oh.source, hh ? hh(bh) : [], 1e9 - Bh.length));
              else {
                let Bh, xh = bh.sliceDoc(oh.from, oh.to),
                  vh = Oh.filterStrict ? new wh(xh) : new mh(xh);
                for (let bh of oh.result.options)
                  if (Bh = vh.match(bh.label)) {
                    let xh = bh.displayLabel ? hh ? hh(bh, Bh.matched) : [] : Bh.matched,
                      Oh = Bh.score + (bh.boost || 0);
                    if (kh(new nh(bh, oh.source, xh, Oh)), "object" == typeof bh.section && "dynamic" === bh.section.rank) {
                      let {
                        name: hh
                      } = bh.section;
                      Vh || (Vh = Object.create(null)), Vh[hh] = Math.max(Oh, Vh[hh] || -1e9)
                    }
                  }
              }
            } if (xh) {
            let hh = Object.create(null),
              bh = 0,
              kh = (hh, bh) => ("dynamic" === hh.rank && "dynamic" === bh.rank ? Vh[bh.name] - Vh[hh.name] : 0) || ("number" == typeof hh.rank ? hh.rank : 1e9) - ("number" == typeof bh.rank ? bh.rank : 1e9) || (hh.name < bh.name ? -1 : 1);
            for (let Bh of xh.sort(kh)) bh -= 1e5, hh[Bh.name] = bh;
            for (let xh of Bh) {
              let {
                section: bh
              } = xh.completion;
              bh && (xh.score += hh["string" == typeof bh ? bh : bh.name])
            }
          }
          let vh = [],
            Zh = null,
            Rh = Oh.compareCompletions;
          for (let nh of Bh.sort(((hh, bh) => bh.score - hh.score || Rh(hh.completion, bh.completion)))) {
            let hh = nh.completion;
            !Zh || Zh.label != hh.label || Zh.detail != hh.detail || null != Zh.type && null != hh.type && Zh.type != hh.type || Zh.apply != hh.apply || Zh.boost != hh.boost ? vh.push(nh) : dh(nh.completion) > dh(Zh) && (vh[vh.length - 1] = nh), Zh = nh.completion
          }
          return vh
        }(hh, bh);
        if (!Oh.length) return xh && hh.some((hh => hh.isPending)) ? xh.setDisabled() : null;
        let vh = bh.facet(lh).selectOnOpen ? 0 : -1;
        if (xh && xh.selected != vh && -1 != xh.selected) {
          let hh = xh.options[xh.selected].completion;
          for (let bh = 0; bh < Oh.length; bh++)
            if (Oh[bh].completion == hh) {
              vh = bh;
              break
            }
        }
        return new Ih(Oh, Nh(Bh, vh), {
          pos: hh.reduce(((hh, bh) => bh.hasResult() ? Math.min(hh, bh.from) : hh), 1e8),
          create: jh,
          above: Vh.aboveCursor
        }, xh ? xh.timestamp : Date.now(), vh, !1)
      }
      map(hh) {
        return new Ih(this.options, this.attrs, {
          ...this.tooltip,
          pos: hh.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new Ih(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class Jh {
      constructor(hh, bh, Bh) {
        this.active = hh, this.id = bh, this.open = Bh
      }
      static start() {
        return new Jh(gh, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(hh) {
        let {
          state: bh
        } = hh, Bh = bh.facet(lh), xh = (Bh.override || bh.languageDataAt("autocomplete", oh(bh)).map(fh)).map((bh => (this.active.find((hh => hh.source == bh)) || new sh(bh, this.active.some((hh => 0 != hh.state)) ? 1 : 0)).update(hh, Bh)));
        xh.length == this.active.length && xh.every(((hh, bh) => hh == this.active[bh])) && (xh = this.active);
        let Vh = this.open,
          kh = hh.effects.some((hh => hh.is(zh)));
        Vh && hh.docChanged && (Vh = Vh.map(hh.changes)), hh.selection || xh.some((bh => bh.hasResult() && hh.changes.touchesRange(bh.from, bh.to))) || ! function(hh, bh) {
          if (hh == bh) return !0;
          for (let Bh = 0, xh = 0;;) {
            for (; Bh < hh.length && !hh[Bh].hasResult();) Bh++;
            for (; xh < bh.length && !bh[xh].hasResult();) xh++;
            let Vh = Bh == hh.length,
              kh = xh == bh.length;
            if (Vh || kh) return Vh == kh;
            if (hh[Bh++].result != bh[xh++].result) return !1
          }
        }(xh, this.active) || kh ? Vh = Ih.build(xh, bh, this.id, Vh, Bh, kh) : Vh && Vh.disabled && !xh.some((hh => hh.isPending)) && (Vh = null), !Vh && xh.every((hh => !hh.isPending)) && xh.some((hh => hh.hasResult())) && (xh = xh.map((hh => hh.hasResult() ? new sh(hh.source, 0) : hh)));
        for (let Oh of hh.effects) Oh.is(Yh) && (Vh = Vh && Vh.setSelected(Oh.value, this.id));
        return xh == this.active && Vh == this.open ? this : new Jh(xh, this.id, Vh)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? Sh : ah
      }
    }
    const Sh = {
        "aria-autocomplete": "list"
      },
      ah = {};

    function Nh(hh, bh) {
      let Bh = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": hh
      };
      return bh > -1 && (Bh["aria-activedescendant"] = hh + "-" + bh), Bh
    }
    const gh = [];

    function Fh(hh, bh) {
      if (hh.isUserEvent("input.complete")) {
        let Bh = hh.annotation(Th);
        if (Bh && bh.activateOnCompletion(Bh)) return 12
      }
      let Bh = hh.isUserEvent("input.type");
      return Bh && bh.activateOnTyping ? 5 : Bh ? 1 : hh.isUserEvent("delete.backward") ? 2 : hh.selection ? 8 : hh.docChanged ? 16 : 0
    }
    class sh {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = hh, this.state = bh, this.explicit = Bh
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(hh, bh) {
        let Bh = Fh(hh, bh),
          xh = this;
        (8 & Bh || 16 & Bh && this.touches(hh)) && (xh = new sh(xh.source, 0)), 4 & Bh && 0 == xh.state && (xh = new sh(this.source, 1)), xh = xh.updateFor(hh, Bh);
        for (let Vh of hh.effects)
          if (Vh.is(Xh)) xh = new sh(xh.source, 1, Vh.value);
          else if (Vh.is(Kh)) xh = new sh(xh.source, 0);
        else if (Vh.is(zh))
          for (let hh of Vh.value) hh.source == xh.source && (xh = hh);
        return xh
      }
      updateFor(hh, bh) {
        return this.map(hh.changes)
      }
      map(hh) {
        return this
      }
      touches(hh) {
        return hh.changes.touchesRange(oh(hh.state))
      }
    }
    class qh extends sh {
      constructor(hh, bh, Bh, xh, Vh, kh) {
        super(hh, 3, bh), this.limit = Bh, this.result = xh, this.from = Vh, this.to = kh
      }
      hasResult() {
        return !0
      }
      updateFor(hh, bh) {
        var Bh;
        if (!(3 & bh)) return this.map(hh.changes);
        let xh = this.result;
        xh.map && !hh.changes.empty && (xh = xh.map(xh, hh.changes));
        let Vh = hh.changes.mapPos(this.from),
          kh = hh.changes.mapPos(this.to, 1),
          vh = oh(hh.state);
        if (vh > kh || !xh || 2 & bh && (oh(hh.startState) == this.from || vh < this.limit)) return new sh(this.source, 4 & bh ? 1 : 0);
        let Zh = hh.changes.mapPos(this.limit);
        return function(hh, bh, Bh, xh) {
          if (!hh) return !1;
          let Vh = bh.sliceDoc(Bh, xh);
          return "function" == typeof hh ? hh(Vh, Bh, xh, bh) : Wh(hh, !0).test(Vh)
        }(xh.validFor, hh.state, Vh, kh) ? new qh(this.source, this.explicit, Zh, xh, Vh, kh) : xh.update && (xh = xh.update(xh, Vh, kh, new Oh(hh.state, vh, !1))) ? new qh(this.source, this.explicit, Zh, xh, xh.from, null !== (Bh = xh.to) && void 0 !== Bh ? Bh : oh(hh.state)) : new sh(this.source, 1, this.explicit)
      }
      map(hh) {
        if (hh.empty) return this;
        return (this.result.map ? this.result.map(this.result, hh) : this.result) ? new qh(this.source, this.explicit, hh.mapPos(this.limit), this.result, hh.mapPos(this.from), hh.mapPos(this.to, 1)) : new sh(this.source, 0)
      }
      touches(hh) {
        return hh.changes.touchesRange(this.from, this.to)
      }
    }
    const zh = xh.z.define({
        map: (hh, bh) => hh.map((hh => hh.map(bh)))
      }),
      ch = xh.B.define({
        create: () => Jh.start(),
        update: (hh, bh) => hh.update(bh),
        provide: hh => [Vh.ob.from(hh, (hh => hh.tooltip)), Vh.j.contentAttributes.from(hh, (hh => hh.attrs))]
      });

    function Dh(hh, bh) {
      const Bh = bh.completion.apply || bh.completion.label;
      let xh = hh.state.field(ch).active.find((hh => hh.source == bh.source));
      return xh instanceof qh && ("string" == typeof Bh ? hh.dispatch({
        ...Hh(hh.state, Bh, xh.from, xh.to),
        annotations: Th.of(bh.completion)
      }) : Bh(hh, bh.completion, xh.from, xh.to), !0)
    }
    const jh = ph(ch, Dh);

    function eh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return Bh => {
        let xh = Bh.state.field(ch, !1);
        if (!xh || !xh.open || xh.open.disabled || Date.now() - xh.open.timestamp < Bh.state.facet(lh).interactionDelay) return !1;
        let kh, Oh = 1;
        "page" == bh && (kh = (0, Vh.F)(Bh, xh.open.tooltip)) && (Oh = Math.max(2, Math.floor(kh.dom.offsetHeight / kh.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: vh
        } = xh.open.options, Zh = xh.open.selected > -1 ? xh.open.selected + Oh * (hh ? 1 : -1) : hh ? 0 : vh - 1;
        return Zh < 0 ? Zh = "page" == bh ? 0 : vh - 1 : Zh >= vh && (Zh = "page" == bh ? vh - 1 : 0), Bh.dispatch({
          effects: Yh.of(Zh)
        }), !0
      }
    }
    const Gh = hh => !!hh.state.field(ch, !1) && (hh.dispatch({
      effects: Xh.of(!0)
    }), !0);
    class yh {
      constructor(hh, bh) {
        this.active = hh, this.context = bh, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const Ph = Vh.r.fromClass(class {
        constructor(hh) {
          this.view = hh, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let bh of hh.state.field(ch).active) bh.isPending && this.startQuery(bh)
        }
        update(hh) {
          let bh = hh.state.field(ch),
            Bh = hh.state.facet(lh);
          if (!hh.selectionSet && !hh.docChanged && hh.startState.field(ch) == bh) return;
          let xh = hh.transactions.some((hh => {
            let bh = Fh(hh, Bh);
            return 8 & bh || (hh.selection || hh.docChanged) && !(3 & bh)
          }));
          for (let vh = 0; vh < this.running.length; vh++) {
            let bh = this.running[vh];
            if (xh || bh.context.abortOnDocChange && hh.docChanged || bh.updates.length + hh.transactions.length > 50 && Date.now() - bh.time > 1e3) {
              for (let hh of bh.context.abortListeners) try {
                hh()
              } catch (Oh) {
                (0, Vh.X)(this.view.state, Oh)
              }
              bh.context.abortListeners = null, this.running.splice(vh--, 1)
            } else bh.updates.push(...hh.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), hh.transactions.some((hh => hh.effects.some((hh => hh.is(Xh))))) && (this.pendingStart = !0);
          let kh = this.pendingStart ? 50 : Bh.activateOnTypingDelay;
          if (this.debounceUpdate = bh.active.some((hh => hh.isPending && !this.running.some((bh => bh.active.source == hh.source)))) ? setTimeout((() => this.startUpdate()), kh) : -1, 0 != this.composing)
            for (let Vh of hh.transactions) Vh.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && Vh.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: hh
          } = this.view, bh = hh.field(ch);
          for (let Bh of bh.active) Bh.isPending && !this.running.some((hh => hh.active.source == Bh.source)) && this.startQuery(Bh);
          this.running.length && bh.open && bh.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(lh).updateSyncTime))
        }
        startQuery(hh) {
          let {
            state: bh
          } = this.view, Bh = oh(bh), xh = new Oh(bh, Bh, hh.explicit, this.view), kh = new yh(hh, xh);
          this.running.push(kh), Promise.resolve(hh.source(xh)).then((hh => {
            kh.context.aborted || (kh.done = hh || null, this.scheduleAccept())
          }), (hh => {
            this.view.dispatch({
              effects: Kh.of(null)
            }), (0, Vh.X)(this.view.state, hh)
          }))
        }
        scheduleAccept() {
          this.running.every((hh => void 0 !== hh.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(lh).updateSyncTime))
        }
        accept() {
          var hh;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let bh = [],
            Bh = this.view.state.facet(lh),
            xh = this.view.state.field(ch);
          for (let Vh = 0; Vh < this.running.length; Vh++) {
            let kh = this.running[Vh];
            if (void 0 === kh.done) continue;
            if (this.running.splice(Vh--, 1), kh.done) {
              let xh = oh(kh.updates.length ? kh.updates[0].startState : this.view.state),
                Vh = Math.min(xh, kh.done.from + (kh.active.explicit ? 0 : 1)),
                Oh = new qh(kh.active.source, kh.active.explicit, Vh, kh.done, kh.done.from, null !== (hh = kh.done.to) && void 0 !== hh ? hh : xh);
              for (let hh of kh.updates) Oh = Oh.update(hh, Bh);
              if (Oh.hasResult()) {
                bh.push(Oh);
                continue
              }
            }
            let Oh = xh.active.find((hh => hh.source == kh.active.source));
            if (Oh && Oh.isPending)
              if (null == kh.done) {
                let hh = new sh(kh.active.source, 0);
                for (let bh of kh.updates) hh = hh.update(bh, Bh);
                hh.isPending || bh.push(hh)
              } else this.startQuery(Oh)
          }(bh.length || xh.open && xh.open.disabled) && this.view.dispatch({
            effects: zh.of(bh)
          })
        }
      }, {
        eventHandlers: {
          blur(hh) {
            let bh = this.view.state.field(ch, !1);
            if (bh && bh.tooltip && this.view.state.facet(lh).closeOnBlur) {
              let Bh = bh.open && (0, Vh.F)(this.view, bh.open.tooltip);
              Bh && Bh.dom.contains(hh.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: Kh.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: Xh.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      rh = "object" == typeof navigator && /Win/.test(navigator.platform),
      Uh = xh.q.highest(Vh.j.domEventHandlers({
        keydown(hh, bh) {
          let Bh = bh.state.field(ch, !1);
          if (!Bh || !Bh.open || Bh.open.disabled || Bh.open.selected < 0 || hh.key.length > 1 || hh.ctrlKey && (!rh || !hh.altKey) || hh.metaKey) return !1;
          let xh = Bh.open.options[Bh.open.selected],
            Vh = Bh.active.find((hh => hh.source == xh.source)),
            kh = xh.completion.commitCharacters || Vh.result.commitCharacters;
          return kh && kh.indexOf(hh.key) > -1 && Dh(bh, xh), !1
        }
      })),
      Ah = Vh.j.baseTheme({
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
    class Mh {
      constructor(hh, bh, Bh, xh) {
        this.field = hh, this.line = bh, this.from = Bh, this.to = xh
      }
    }
    class Eh {
      constructor(hh, bh, Bh) {
        this.field = hh, this.from = bh, this.to = Bh
      }
      map(hh) {
        let bh = hh.mapPos(this.from, -1, xh.p.TrackDel),
          Bh = hh.mapPos(this.to, 1, xh.p.TrackDel);
        return null == bh || null == Bh ? null : new Eh(this.field, bh, Bh)
      }
    }
    class uh {
      constructor(hh, bh) {
        this.lines = hh, this.fieldPositions = bh
      }
      instantiate(hh, bh) {
        let Bh = [],
          xh = [bh],
          Vh = hh.doc.lineAt(bh),
          Oh = /^\s*/.exec(Vh.text)[0];
        for (let Zh of this.lines) {
          if (Bh.length) {
            let Bh = Oh,
              Vh = /^\t*/.exec(Zh)[0].length;
            for (let bh = 0; bh < Vh; bh++) Bh += hh.facet(kh.ab);
            xh.push(bh + Bh.length - Vh), Zh = Bh + Zh.slice(Vh)
          }
          Bh.push(Zh), bh += Zh.length + 1
        }
        let vh = this.fieldPositions.map((hh => new Eh(hh.field, xh[hh.line] + hh.from, xh[hh.line] + hh.to)));
        return {
          text: Bh,
          eW: vh
        }
      }
      static parse(hh) {
        let bh, Bh = [],
          xh = [],
          Vh = [];
        for (let kh of hh.split(/\r\n?|\n/)) {
          for (; bh = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(kh);) {
            let hh = bh[1] ? +bh[1] : null,
              Oh = bh[2] || bh[3] || "",
              vh = -1,
              Zh = Oh.replace(/\\[{}]/g, (hh => hh[1]));
            for (let bh = 0; bh < Bh.length; bh++)(null != hh ? Bh[bh].seq == hh : Zh && Bh[bh].name == Zh) && (vh = bh);
            if (vh < 0) {
              let bh = 0;
              for (; bh < Bh.length && (null == hh || null != Bh[bh].seq && Bh[bh].seq < hh);) bh++;
              Bh.splice(bh, 0, {
                seq: hh,
                name: Zh
              }), vh = bh;
              for (let hh of Vh) hh.field >= vh && hh.field++
            }
            for (let Bh of Vh)
              if (Bh.line == xh.length && Bh.from > bh.index) {
                let hh = bh[2] ? 3 + (bh[1] || "").length : 2;
                Bh.from -= hh, Bh.to -= hh
              } Vh.push(new Mh(vh, xh.length, bh.index, bh.index + Zh.length)), kh = kh.slice(0, bh.index) + Oh + kh.slice(bh.index + bh[0].length)
          }
          kh = kh.replace(/\\([{}])/g, ((hh, bh, Bh) => {
            for (let kh of Vh) kh.line == xh.length && kh.from > Bh && (kh.from--, kh.to--);
            return bh
          })), xh.push(kh)
        }
        return new uh(xh, Vh)
      }
    }
    let hb = Vh.e.widget({
        widget: new class extends Vh.t {
          toDOM() {
            let hh = document.createElement("span");
            return hh.className = "cm-snippetFieldPosition", hh
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      bb = Vh.e.mark({
        class: "cm-snippetField"
      });
    class Bb {
      constructor(hh, bh) {
        this.eW = hh, this.active = bh, this.deco = Vh.e.set(hh.map((hh => (hh.from == hh.to ? hb : bb).range(hh.from, hh.to))), !0)
      }
      map(hh) {
        let bh = [];
        for (let Bh of this.eW) {
          let xh = Bh.map(hh);
          if (!xh) return null;
          bh.push(xh)
        }
        return new Bb(bh, this.active)
      }
      selectionInsideField(hh) {
        return hh.eW.every((hh => this.eW.some((bh => bh.field == this.active && bh.from <= hh.from && bh.to >= hh.to))))
      }
    }
    const xb = xh.z.define({
        map: (hh, bh) => hh && hh.map(bh)
      }),
      Vb = xh.z.define(),
      kb = xh.B.define({
        create: () => null,
        update(hh, bh) {
          for (let Bh of bh.effects) {
            if (Bh.is(xb)) return Bh.value;
            if (Bh.is(Vb) && hh) return new Bb(hh.eW, Bh.value)
          }
          return hh && bh.docChanged && (hh = hh.map(bh.changes)), hh && bh.selection && !hh.selectionInsideField(bh.selection) && (hh = null), hh
        },
        provide: hh => Vh.j.Cb.from(hh, (hh => hh ? hh.deco : Vh.e.none))
      });

    function Ob(hh, bh) {
      return xh.j.create(hh.filter((hh => hh.field == bh)).map((hh => xh.j.range(hh.from, hh.to))))
    }

    function vb(hh) {
      let bh = uh.parse(hh);
      return (hh, Bh, Vh, kh) => {
        let {
          text: Oh,
          eW: vh
        } = bh.instantiate(hh.state, Vh), {
          main: Zh
        } = hh.state.selection, Rh = {
          changes: {
            from: Vh,
            to: kh == Zh.from ? Zh.to : kh,
            insert: xh.C.of(Oh)
          },
          scrollIntoView: !0,
          annotations: Bh ? [Th.of(Bh), xh.F.userEvent.of("input.complete")] : void 0
        };
        if (vh.length && (Rh.selection = Ob(vh, 0)), vh.some((hh => hh.field > 0))) {
          let bh = new Bb(vh, 0),
            Bh = Rh.effects = [xb.of(bh)];
          void 0 === hh.state.field(kb, !1) && Bh.push(xh.z.appendConfig.of([kb, ob, Tb, Ah]))
        }
        hh.dispatch(hh.state.update(Rh))
      }
    }

    function Zb(hh) {
      return bh => {
        let {
          state: Bh,
          dispatch: xh
        } = bh, Vh = Bh.field(kb, !1);
        if (!Vh || hh < 0 && 0 == Vh.active) return !1;
        let kh = Vh.active + hh,
          Oh = hh > 0 && !Vh.eW.some((bh => bh.field == kh + hh));
        return xh(Bh.update({
          selection: Ob(Vh.eW, kh),
          effects: xb.of(Oh ? null : new Bb(Vh.eW, kh)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Rb = [{
        key: "Tab",
        run: Zb(1),
        shift: Zb(-1)
      }, {
        key: "Escape",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh;
          return !!bh.field(kb, !1) && (Bh(bh.update({
            effects: xb.of(null)
          })), !0)
        }
      }],
      nb = xh.m.define({
        combine: hh => hh.length ? hh[0] : Rb
      }),
      ob = xh.q.highest(Vh.U.compute([nb], (hh => hh.facet(nb))));

    function Wb(hh, bh) {
      return {
        ...bh,
        apply: vb(hh)
      }
    }
    const Tb = Vh.j.domEventHandlers({
      mousedown(hh, bh) {
        let Bh, xh = bh.state.field(kb, !1);
        if (!xh || null == (Bh = bh.posAtCoords({
            x: hh.clientX,
            y: hh.clientY
          }))) return !1;
        let Vh = xh.eW.find((hh => hh.from <= Bh && hh.to >= Bh));
        return !(!Vh || Vh.field == xh.active) && (bh.dispatch({
          selection: Ob(xh.eW, Vh.field),
          effects: xb.of(xh.eW.some((hh => hh.field > Vh.field)) ? new Bb(xh.eW, Vh.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Hb = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      tb = xh.z.define({
        map(hh, bh) {
          let Bh = bh.mapPos(hh, -1, xh.p.TrackAfter);
          return null == Bh ? void 0 : Bh
        }
      }),
      fb = new class extends xh.v {};
    fb.startSide = 1, fb.endSide = -1;
    const Xb = xh.B.define({
      create: () => xh.t.empty,
      update(hh, bh) {
        if (hh = hh.map(bh.changes), bh.selection) {
          let Bh = bh.state.doc.lineAt(bh.selection.main.head);
          hh = hh.update({
            filter: hh => hh >= Bh.from && hh <= Bh.to
          })
        }
        for (let Bh of bh.effects) Bh.is(tb) && (hh = hh.update({
          add: [fb.range(Bh.value, Bh.value + 1)]
        }));
        return hh
      }
    });

    function Kb() {
      return [ib, Xb]
    }
    const mb = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function wb(hh) {
      for (let bh = 0; bh < 16; bh += 2)
        if (mb.charCodeAt(bh) == hh) return mb.charAt(bh + 1);
      return (0, xh.X)(hh < 128 ? hh : hh + 1)
    }

    function lb(hh, bh) {
      return hh.languageDataAt("closeBrackets", bh)[0] || Hb
    }
    const Cb = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      ib = Vh.j.inputHandler.of(((hh, bh, Bh, Vh) => {
        if ((Cb ? hh.composing : hh.compositionStarted) || hh.state.readOnly) return !1;
        let kh = hh.state.selection.main;
        if (Vh.length > 2 || 2 == Vh.length && 1 == (0, xh.K)((0, xh.H)(Vh, 0)) || bh != kh.from || Bh != kh.to) return !1;
        let Oh = function(hh, bh) {
          let Bh = lb(hh, hh.selection.main.head),
            Vh = Bh.brackets || Hb.brackets;
          for (let kh of Vh) {
            let Oh = wb((0, xh.H)(kh, 0));
            if (bh == kh) return Oh == kh ? Ib(hh, kh, Vh.indexOf(kh + kh + kh) > -1, Bh) : pb(hh, kh, Oh, Bh.before || Hb.before);
            if (bh == Oh && Qb(hh, hh.selection.main.from)) return db(hh, kh, Oh)
          }
          return null
        }(hh.state, Vh);
        return !!Oh && (hh.dispatch(Oh), !0)
      })),
      Yb = [{
        key: "Backspace",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh;
          if (bh.readOnly) return !1;
          let Vh = lb(bh, bh.selection.main.head).brackets || Hb.brackets,
            kh = null,
            Oh = bh.changeByRange((hh => {
              if (hh.empty) {
                let Bh = function(hh, bh) {
                  let Bh = hh.sliceString(bh - 2, bh);
                  return (0, xh.K)((0, xh.H)(Bh, 0)) == Bh.length ? Bh : Bh.slice(1)
                }(bh.doc, hh.head);
                for (let kh of Vh)
                  if (kh == Bh && Lb(bh.doc, hh.head) == wb((0, xh.H)(kh, 0))) return {
                    changes: {
                      from: hh.head - kh.length,
                      to: hh.head + kh.length
                    },
                    range: xh.j.cursor(hh.head - kh.length)
                  }
              }
              return {
                range: kh = hh
              }
            }));
          return kh || Bh(bh.update(Oh, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !kh
        }
      }];

    function Qb(hh, bh) {
      let Bh = !1;
      return hh.field(Xb).between(0, hh.doc.length, (hh => {
        hh == bh && (Bh = !0)
      })), Bh
    }

    function Lb(hh, bh) {
      let Bh = hh.sliceString(bh, bh + 2);
      return Bh.slice(0, (0, xh.K)((0, xh.H)(Bh, 0)))
    }

    function pb(hh, bh, Bh, Vh) {
      let kh = null,
        Oh = hh.changeByRange((Oh => {
          if (!Oh.empty) return {
            changes: [{
              insert: bh,
              from: Oh.from
            }, {
              insert: Bh,
              from: Oh.to
            }],
            effects: tb.of(Oh.to + bh.length),
            range: xh.j.range(Oh.anchor + bh.length, Oh.head + bh.length)
          };
          let vh = Lb(hh.doc, Oh.head);
          return !vh || /\s/.test(vh) || Vh.indexOf(vh) > -1 ? {
            changes: {
              insert: bh + Bh,
              from: Oh.head
            },
            effects: tb.of(Oh.head + bh.length),
            range: xh.j.cursor(Oh.head + bh.length)
          } : {
            range: kh = Oh
          }
        }));
      return kh ? null : hh.update(Oh, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function db(hh, bh, Bh) {
      let Vh = null,
        kh = hh.changeByRange((bh => bh.empty && Lb(hh.doc, bh.head) == Bh ? {
          changes: {
            from: bh.head,
            to: bh.head + Bh.length,
            insert: Bh
          },
          range: xh.j.cursor(bh.head + Bh.length)
        } : Vh = {
          range: bh
        }));
      return Vh ? null : hh.update(kh, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Ib(hh, bh, Bh, Vh) {
      let Oh = Vh.stringPrefixes || Hb.stringPrefixes,
        vh = null,
        Zh = hh.changeByRange((Vh => {
          if (!Vh.empty) return {
            changes: [{
              insert: bh,
              from: Vh.from
            }, {
              insert: bh,
              from: Vh.to
            }],
            effects: tb.of(Vh.to + bh.length),
            range: xh.j.range(Vh.anchor + bh.length, Vh.head + bh.length)
          };
          let Zh, Rh = Vh.head,
            nh = Lb(hh.doc, Rh);
          if (nh == bh) {
            if (Jb(hh, Rh)) return {
              changes: {
                insert: bh + bh,
                from: Rh
              },
              effects: tb.of(Rh + bh.length),
              range: xh.j.cursor(Rh + bh.length)
            };
            if (Qb(hh, Rh)) {
              let Vh = Bh && hh.sliceDoc(Rh, Rh + 3 * bh.length) == bh + bh + bh ? bh + bh + bh : bh;
              return {
                changes: {
                  from: Rh,
                  to: Rh + Vh.length,
                  insert: Vh
                },
                range: xh.j.cursor(Rh + Vh.length)
              }
            }
          } else {
            if (Bh && hh.sliceDoc(Rh - 2 * bh.length, Rh) == bh + bh && (Zh = Sb(hh, Rh - 2 * bh.length, Oh)) > -1 && Jb(hh, Zh)) return {
              changes: {
                insert: bh + bh + bh + bh,
                from: Rh
              },
              effects: tb.of(Rh + bh.length),
              range: xh.j.cursor(Rh + bh.length)
            };
            if (hh.charCategorizer(Rh)(nh) != xh.g.Word && Sb(hh, Rh, Oh) > -1 && ! function(hh, bh, Bh, xh) {
                let Vh = (0, kh.qb)(hh).resolveInner(bh, -1),
                  Oh = xh.reduce(((hh, bh) => Math.max(hh, bh.length)), 0);
                for (let kh = 0; kh < 5; kh++) {
                  let kh = hh.sliceDoc(Vh.from, Math.min(Vh.to, Vh.from + Bh.length + Oh)),
                    vh = kh.indexOf(Bh);
                  if (!vh || vh > -1 && xh.indexOf(kh.slice(0, vh)) > -1) {
                    let bh = Vh.firstChild;
                    for (; bh && bh.from == Vh.from && bh.to - bh.from > Bh.length + vh;) {
                      if (hh.sliceDoc(bh.to - Bh.length, bh.to) == Bh) return !1;
                      bh = bh.firstChild
                    }
                    return !0
                  }
                  let Zh = Vh.to == bh && Vh.parent;
                  if (!Zh) break;
                  Vh = Zh
                }
                return !1
              }(hh, Rh, bh, Oh)) return {
              changes: {
                insert: bh + bh,
                from: Rh
              },
              effects: tb.of(Rh + bh.length),
              range: xh.j.cursor(Rh + bh.length)
            }
          }
          return {
            range: vh = Vh
          }
        }));
      return vh ? null : hh.update(Zh, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Jb(hh, bh) {
      let Bh = (0, kh.qb)(hh).resolveInner(bh + 1);
      return Bh.parent && Bh.from == bh
    }

    function Sb(hh, bh, Bh) {
      let Vh = hh.charCategorizer(bh);
      if (Vh(hh.sliceDoc(bh - 1, bh)) != xh.g.Word) return bh;
      for (let kh of Bh) {
        let Bh = bh - kh.length;
        if (hh.sliceDoc(Bh, bh) == kh && Vh(hh.sliceDoc(Bh - 1, Bh)) != xh.g.Word) return Bh
      }
      return -1
    }

    function ab() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Uh, ch, lh.of(hh), Ph, gb, Ah]
    }
    const Nb = [{
        key: "Ctrl-Space",
        run: Gh
      }, {
        mac: "Alt-`",
        run: Gh
      }, {
        mac: "Alt-i",
        run: Gh
      }, {
        key: "Escape",
        run: hh => {
          let bh = hh.state.field(ch, !1);
          return !(!bh || !bh.active.some((hh => 0 != hh.state))) && (hh.dispatch({
            effects: Kh.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: eh(!0)
      }, {
        key: "ArrowUp",
        run: eh(!1)
      }, {
        key: "PageDown",
        run: eh(!0, "page")
      }, {
        key: "PageUp",
        run: eh(!1, "page")
      }, {
        key: "Enter",
        run: hh => {
          let bh = hh.state.field(ch, !1);
          return !(hh.state.readOnly || !bh || !bh.open || bh.open.selected < 0 || bh.open.disabled || Date.now() - bh.open.timestamp < hh.state.facet(lh).interactionDelay) && Dh(hh, bh.open.options[bh.open.selected])
        }
      }],
      gb = xh.q.highest(Vh.U.computeN([lh], (hh => hh.facet(lh).defaultKeymap ? [Nb] : [])))
  },
  55383: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Rh,
      d: () => Wh,
      g: () => nh,
      k: () => oh
    });
    var xh = Bh(55245);
    class Vh {
      constructor(hh, bh, Bh, xh) {
        this.origin = hh, this.changes = bh, this.effects = Bh, this.clientID = xh
      }
    }
    class kh {
      constructor(hh, bh) {
        this.version = hh, this.unconfirmed = bh
      }
    }
    const Oh = xh.m.define({
        combine(hh) {
          let bh = (0, xh.N)(hh, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: hh => hh
          });
          return null == bh.clientID && (bh.clientID = hh.length && hh[0].generatedID || ""), bh
        }
      }),
      vh = xh.e.define(),
      Zh = xh.B.define({
        create: hh => new kh(hh.facet(Oh).startVersion, []),
        update(hh, bh) {
          let Bh = bh.annotation(vh);
          if (Bh) return Bh;
          let {
            sharedEffects: xh,
            clientID: Zh
          } = bh.startState.facet(Oh), Rh = xh(bh);
          return Rh.length || !bh.changes.empty ? new kh(hh.version, hh.unconfirmed.concat(new Vh(bh, bh.changes, Rh, Zh))) : hh
        }
      });

    function Rh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Zh, Oh.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, hh))]
    }

    function nh(hh, bh) {
      let {
        version: Bh,
        unconfirmed: Rh
      } = hh.field(Zh), {
        clientID: nh
      } = hh.facet(Oh);
      Bh += bh.length;
      let oh = [],
        Wh = null,
        Th = 0;
      for (let Vh of bh) {
        let hh = Th < Rh.length ? Rh[Th] : null;
        hh && hh.clientID == Vh.clientID ? (Wh && (Wh = Wh.map(hh.changes, !0)), oh = xh.z.mapEffects(oh, Vh.changes), Th++) : (oh = xh.z.mapEffects(oh, Vh.changes), Vh.effects && (oh = oh.concat(Vh.effects)), Wh = Wh ? Wh.compose(Vh.changes) : Vh.changes)
      }
      if (Th && (Rh = Rh.slice(Th)), Rh.length && (Wh && (Rh = Rh.map((hh => {
          let bh = hh.changes.map(Wh);
          return Wh = Wh.map(hh.changes, !0), new Vh(hh.origin, bh, xh.z.mapEffects(hh.effects, Wh), nh)
        }))), oh.length)) {
        let hh = Rh.reduce(((hh, bh) => hh.compose(bh.changes)), xh.ChangeSet.empty(Rh[0].changes.length));
        oh = xh.z.mapEffects(oh, hh)
      }
      return Wh ? hh.update({
        changes: Wh,
        effects: oh,
        annotations: [xh.F.addToHistory.of(!1), xh.F.remote.of(!0), vh.of(new kh(Bh, Rh))],
        filter: !1
      }) : hh.update({
        annotations: [vh.of(new kh(Bh, Rh))]
      })
    }

    function oh(hh) {
      return hh.field(Zh).unconfirmed
    }

    function Wh(hh) {
      return hh.field(Zh).version
    }
  },
  55287: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => tb
    });
    var xh = Bh(55280);
    class Vh {
      constructor(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
        let Rh = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          nh = arguments.length > 10 ? arguments[10] : void 0;
        this.p = hh, this.stack = bh, this.state = Bh, this.reducePos = xh, this.pos = Vh, this.score = kh, this.buffer = Oh, this.bufferBase = vh, this.curContext = Zh, this.lookAhead = Rh, this.parent = nh
      }
      toString() {
        return `[${this.stack.filter(((hh,bh)=>bh%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          xh = hh.parser.context;
        return new Vh(hh, [], bh, Bh, Bh, 0, [], 0, xh ? new kh(xh, xh.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(hh, bh) {
        this.stack.push(this.state, bh, this.bufferBase + this.buffer.length), this.state = hh
      }
      reduce(hh) {
        var bh;
        let Bh = hh >> 19,
          xh = 65535 & hh,
          {
            parser: Vh
          } = this.p,
          kh = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          Oh = Vh.dynamicPrecedence(xh);
        if (Oh && (this.score += Oh), 0 == Bh) return this.pushState(Vh.getGoto(this.state, xh, !0), this.reducePos), xh < Vh.minRepeatTerm && this.storeNode(xh, this.reducePos, this.reducePos, kh ? 8 : 4, !0), void this.reduceContext(xh, this.reducePos);
        let vh = this.stack.length - 3 * (Bh - 1) - (262144 & hh ? 6 : 0),
          Zh = vh ? this.stack[vh - 2] : this.p.eW[0].from,
          Rh = this.reducePos - Zh;
        Rh >= 2e3 && !(null === (bh = this.p.parser.nodeSet.types[xh]) || void 0 === bh ? void 0 : bh.isAnonymous) && (Zh == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Rh) : this.p.lastBigReductionSize < Rh && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = Zh, this.p.lastBigReductionSize = Rh));
        let nh = vh ? this.stack[vh - 1] : 0,
          oh = this.bufferBase + this.buffer.length - nh;
        if (xh < Vh.minRepeatTerm || 131072 & hh) {
          let hh = Vh.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(xh, Zh, hh, oh + 4, !0)
        }
        if (262144 & hh) this.state = this.stack[vh];
        else {
          let hh = this.stack[vh - 3];
          this.state = Vh.getGoto(hh, xh, !0)
        }
        for (; this.stack.length > vh;) this.stack.pop();
        this.reduceContext(xh, Zh)
      }
      storeNode(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == hh && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let hh = this,
            xh = this.buffer.length;
          if (0 == xh && hh.parent && (xh = hh.bufferBase - hh.parent.bufferBase, hh = hh.parent), xh > 0 && 0 == hh.buffer[xh - 4] && hh.buffer[xh - 1] > -1) {
            if (bh == Bh) return;
            if (hh.buffer[xh - 2] >= bh) return void(hh.buffer[xh - 2] = Bh)
          }
        }
        if (Vh && this.pos != Bh) {
          let Vh = this.buffer.length;
          if (Vh > 0 && (0 != this.buffer[Vh - 4] || this.buffer[Vh - 1] < 0)) {
            let hh = !1;
            for (let bh = Vh; bh > 0 && this.buffer[bh - 2] > Bh; bh -= 4)
              if (this.buffer[bh - 1] >= 0) {
                hh = !0;
                break
              } if (hh)
              for (; Vh > 0 && this.buffer[Vh - 2] > Bh;) this.buffer[Vh] = this.buffer[Vh - 4], this.buffer[Vh + 1] = this.buffer[Vh - 3], this.buffer[Vh + 2] = this.buffer[Vh - 2], this.buffer[Vh + 3] = this.buffer[Vh - 1], Vh -= 4, xh > 4 && (xh -= 4)
          }
          this.buffer[Vh] = hh, this.buffer[Vh + 1] = bh, this.buffer[Vh + 2] = Bh, this.buffer[Vh + 3] = xh
        } else this.buffer.push(hh, bh, Bh, xh)
      }
      shift(hh, bh, Bh, xh) {
        if (131072 & hh) this.pushState(65535 & hh, this.pos);
        else if (0 == (262144 & hh)) {
          let Vh = hh,
            {
              parser: kh
            } = this.p;
          this.pos = xh;
          let Oh = kh.stateFlag(Vh, 1);
          !Oh && (xh > Bh || bh <= kh.maxNode) && (this.reducePos = xh), this.pushState(Vh, Oh ? Bh : Math.min(Bh, this.reducePos)), this.shiftContext(bh, Bh), bh <= kh.maxNode && this.buffer.push(bh, Bh, xh, 4)
        } else this.pos = xh, this.shiftContext(bh, Bh), bh <= this.p.parser.maxNode && this.buffer.push(bh, Bh, xh, 4)
      }
      apply(hh, bh, Bh, xh) {
        65536 & hh ? this.reduce(hh) : this.shift(hh, bh, Bh, xh)
      }
      useNode(hh, bh) {
        let Bh = this.p.reused.length - 1;
        (Bh < 0 || this.p.reused[Bh] != hh) && (this.p.reused.push(hh), Bh++);
        let xh = this.pos;
        this.reducePos = this.pos = xh + hh.length, this.pushState(bh, xh), this.buffer.push(Bh, xh, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, hh, this, this.p.stream.reset(this.pos - hh.length)))
      }
      split() {
        let hh = this,
          bh = hh.buffer.length;
        for (; bh > 0 && hh.buffer[bh - 2] > hh.reducePos;) bh -= 4;
        let Bh = hh.buffer.slice(bh),
          xh = hh.bufferBase + bh;
        for (; hh && xh == hh.bufferBase;) hh = hh.parent;
        return new Vh(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, Bh, xh, this.curContext, this.lookAhead, hh)
      }
      recoverByDelete(hh, bh) {
        let Bh = hh <= this.p.parser.maxNode;
        Bh && this.storeNode(hh, this.pos, bh, 4), this.storeNode(0, this.pos, bh, Bh ? 8 : 4), this.pos = this.reducePos = bh, this.score -= 190
      }
      canShift(hh) {
        for (let bh = new Oh(this);;) {
          let Bh = this.p.parser.stateSlot(bh.state, 4) || this.p.parser.hasAction(bh.state, hh);
          if (0 == Bh) return !1;
          if (0 == (65536 & Bh)) return !0;
          bh.reduce(Bh)
        }
      }
      recoverByInsert(hh) {
        if (this.stack.length >= 300) return [];
        let bh = this.p.parser.nextStates(this.state);
        if (bh.length > 8 || this.stack.length >= 120) {
          let Bh = [];
          for (let xh, Vh = 0; Vh < bh.length; Vh += 2)(xh = bh[Vh + 1]) != this.state && this.p.parser.hasAction(xh, hh) && Bh.push(bh[Vh], xh);
          if (this.stack.length < 120)
            for (let hh = 0; Bh.length < 8 && hh < bh.length; hh += 2) {
              let xh = bh[hh + 1];
              Bh.some(((hh, bh) => 1 & bh && hh == xh)) || Bh.push(bh[hh], xh)
            }
          bh = Bh
        }
        let Bh = [];
        for (let xh = 0; xh < bh.length && Bh.length < 4; xh += 2) {
          let hh = bh[xh + 1];
          if (hh == this.state) continue;
          let Vh = this.split();
          Vh.pushState(hh, this.pos), Vh.storeNode(0, Vh.pos, Vh.pos, 4, !0), Vh.shiftContext(bh[xh], this.pos), Vh.reducePos = this.pos, Vh.score -= 200, Bh.push(Vh)
        }
        return Bh
      }
      forceReduce() {
        let {
          parser: hh
        } = this.p, bh = hh.stateSlot(this.state, 5);
        if (0 == (65536 & bh)) return !1;
        if (!hh.validAction(this.state, bh)) {
          let Bh = bh >> 19,
            xh = 65535 & bh,
            Vh = this.stack.length - 3 * Bh;
          if (Vh < 0 || hh.getGoto(this.stack[Vh], xh, !1) < 0) {
            let hh = this.findForcedReduction();
            if (null == hh) return !1;
            bh = hh
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(bh), !0
      }
      findForcedReduction() {
        let {
          parser: hh
        } = this.p, bh = [], Bh = (xh, Vh) => {
          if (!bh.includes(xh)) return bh.push(xh), hh.allActions(xh, (bh => {
            if (393216 & bh);
            else if (65536 & bh) {
              let Bh = (bh >> 19) - Vh;
              if (Bh > 1) {
                let xh = 65535 & bh,
                  Vh = this.stack.length - 3 * Bh;
                if (Vh >= 0 && hh.getGoto(this.stack[Vh], xh, !1) >= 0) return Bh << 19 | 65536 | xh
              }
            } else {
              let hh = Bh(bh, Vh + 1);
              if (null != hh) return hh
            }
          }))
        };
        return Bh(this.state, 0)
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
          parser: hh
        } = this.p;
        return 65535 == hh.data[hh.stateSlot(this.state, 1)] && !hh.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(hh) {
        if (this.state != hh.state || this.stack.length != hh.stack.length) return !1;
        for (let bh = 0; bh < this.stack.length; bh += 3)
          if (this.stack[bh] != hh.stack[bh]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(hh) {
        return this.p.parser.dialect.flags[hh]
      }
      shiftContext(hh, bh) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, hh, this, this.p.stream.reset(bh)))
      }
      reduceContext(hh, bh) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, hh, this, this.p.stream.reset(bh)))
      }
      emitContext() {
        let hh = this.buffer.length - 1;
        (hh < 0 || -3 != this.buffer[hh]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let hh = this.buffer.length - 1;
        (hh < 0 || -4 != this.buffer[hh]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(hh) {
        if (hh != this.curContext.context) {
          let bh = new kh(this.curContext.tracker, hh);
          bh.hash != this.curContext.hash && this.emitContext(), this.curContext = bh
        }
      }
      setLookAhead(hh) {
        return !(hh <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = hh, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class kh {
      constructor(hh, bh) {
        this.tracker = hh, this.context = bh, this.hash = hh.strict ? hh.hash(bh) : 0
      }
    }
    class Oh {
      constructor(hh) {
        this.start = hh, this.state = hh.state, this.stack = hh.stack, this.base = this.stack.length
      }
      reduce(hh) {
        let bh = 65535 & hh,
          Bh = hh >> 19;
        0 == Bh ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Bh - 1);
        let xh = this.start.p.parser.getGoto(this.stack[this.base - 3], bh, !0);
        this.state = xh
      }
    }
    class vh {
      constructor(hh, bh, Bh) {
        this.stack = hh, this.pos = bh, this.index = Bh, this.buffer = hh.buffer, 0 == this.index && this.maybeNext()
      }
      static create(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh.bufferBase + hh.buffer.length;
        return new vh(hh, bh, bh - hh.bufferBase)
      }
      maybeNext() {
        let hh = this.stack.parent;
        null != hh && (this.index = this.stack.bufferBase - hh.bufferBase, this.stack = hh, this.buffer = hh.buffer)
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
        return new vh(this.stack, this.pos, this.index)
      }
    }

    function Zh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof hh) return hh;
      let Bh = null;
      for (let xh = 0, Vh = 0; xh < hh.length;) {
        let kh = 0;
        for (;;) {
          let bh = hh.charCodeAt(xh++),
            Bh = !1;
          if (126 == bh) {
            kh = 65535;
            break
          }
          bh >= 92 && bh--, bh >= 34 && bh--;
          let Vh = bh - 32;
          if (Vh >= 46 && (Vh -= 46, Bh = !0), kh += Vh, Bh) break;
          kh *= 46
        }
        Bh ? Bh[Vh++] = kh : Bh = new bh(kh)
      }
      return Bh
    }
    class Rh {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const nh = new Rh;
    class oh {
      constructor(hh, bh) {
        this.input = hh, this.eW = bh, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = nh, this.rangeIndex = 0, this.pos = this.chunkPos = bh[0].from, this.range = bh[0], this.end = bh[bh.length - 1].to, this.readNext()
      }
      resolveOffset(hh, bh) {
        let Bh = this.range,
          xh = this.rangeIndex,
          Vh = this.pos + hh;
        for (; Vh < Bh.from;) {
          if (!xh) return null;
          let hh = this.eW[--xh];
          Vh -= Bh.from - hh.to, Bh = hh
        }
        for (; bh < 0 ? Vh > Bh.to : Vh >= Bh.to;) {
          if (xh == this.eW.length - 1) return null;
          let hh = this.eW[++xh];
          Vh += hh.from - Bh.to, Bh = hh
        }
        return Vh
      }
      clipPos(hh) {
        if (hh >= this.range.from && hh < this.range.to) return hh;
        for (let bh of this.eW)
          if (bh.to > hh) return Math.max(hh, bh.from);
        return this.end
      }
      peek(hh) {
        let bh, Bh, xh = this.chunkOff + hh;
        if (xh >= 0 && xh < this.chunk.length) bh = this.pos + hh, Bh = this.chunk.charCodeAt(xh);
        else {
          let xh = this.resolveOffset(hh, 1);
          if (null == xh) return -1;
          if (bh = xh, bh >= this.chunk2Pos && bh < this.chunk2Pos + this.chunk2.length) Bh = this.chunk2.charCodeAt(bh - this.chunk2Pos);
          else {
            let hh = this.rangeIndex,
              xh = this.range;
            for (; xh.to <= bh;) xh = this.eW[++hh];
            this.chunk2 = this.input.chunk(this.chunk2Pos = bh), bh + this.chunk2.length > xh.to && (this.chunk2 = this.chunk2.slice(0, xh.to - bh)), Bh = this.chunk2.charCodeAt(0)
          }
        }
        return bh >= this.token.lookAhead && (this.token.lookAhead = bh + 1), Bh
      }
      acceptToken(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bh = bh ? this.resolveOffset(bh, -1) : this.pos;
        if (null == Bh || Bh < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = hh, this.token.end = Bh
      }
      acceptTokenTo(hh, bh) {
        this.token.value = hh, this.token.end = bh
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: hh,
            chunkPos: bh
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = hh, this.chunk2Pos = bh, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let hh = this.input.chunk(this.pos),
            bh = this.pos + hh.length;
          this.chunk = bh > this.range.to ? hh.slice(0, this.range.to - this.pos) : hh, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += hh; this.pos + hh >= this.range.to;) {
          if (this.rangeIndex == this.eW.length - 1) return this.setDone();
          hh -= this.range.to - this.pos, this.range = this.eW[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += hh, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.eW[this.rangeIndex = this.eW.length - 1], this.chunk = "", this.next = -1
      }
      reset(hh, bh) {
        if (bh ? (this.token = bh, bh.start = hh, bh.lookAhead = hh + 1, bh.value = bh.extended = -1) : this.token = nh, this.pos != hh) {
          if (this.pos = hh, hh == this.end) return this.setDone(), this;
          for (; hh < this.range.from;) this.range = this.eW[--this.rangeIndex];
          for (; hh >= this.range.to;) this.range = this.eW[++this.rangeIndex];
          hh >= this.chunkPos && hh < this.chunkPos + this.chunk.length ? this.chunkOff = hh - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(hh, bh) {
        if (hh >= this.chunkPos && bh <= this.chunkPos + this.chunk.length) return this.chunk.slice(hh - this.chunkPos, bh - this.chunkPos);
        if (hh >= this.chunk2Pos && bh <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(hh - this.chunk2Pos, bh - this.chunk2Pos);
        if (hh >= this.range.from && bh <= this.range.to) return this.input.read(hh, bh);
        let Bh = "";
        for (let xh of this.eW) {
          if (xh.from >= bh) break;
          xh.to > hh && (Bh += this.input.read(Math.max(xh.from, hh), Math.min(xh.to, bh)))
        }
        return Bh
      }
    }
    class Wh {
      constructor(hh, bh) {
        this.data = hh, this.id = bh
      }
      token(hh, bh) {
        let {
          parser: Bh
        } = bh.p;
        th(this.data, hh, bh, this.id, Bh.data, Bh.tokenPrecTable)
      }
    }
    Wh.prototype.contextual = Wh.prototype.fallback = Wh.prototype.extend = !1;
    class Th {
      constructor(hh, bh, Bh) {
        this.precTable = bh, this.elseToken = Bh, this.data = "string" == typeof hh ? Zh(hh) : hh
      }
      token(hh, bh) {
        let Bh = hh.pos,
          xh = 0;
        for (;;) {
          let Bh = hh.next < 0,
            Vh = hh.resolveOffset(1, 1);
          if (th(this.data, hh, bh, 0, this.data, this.precTable), hh.token.value > -1) break;
          if (null == this.elseToken) return;
          if (Bh || xh++, null == Vh) break;
          hh.reset(Vh, hh.token)
        }
        xh && (hh.reset(Bh, hh.token), hh.acceptToken(this.elseToken, xh))
      }
    }
    Th.prototype.contextual = Wh.prototype.fallback = Wh.prototype.extend = !1;
    class Hh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = hh, this.contextual = !!bh.contextual, this.fallback = !!bh.fallback, this.extend = !!bh.extend
      }
    }

    function th(hh, bh, Bh, xh, Vh, kh) {
      let Oh = 0,
        vh = 1 << xh,
        {
          dialect: Zh
        } = Bh.p.parser;
      hh: for (; 0 != (vh & hh[Oh]);) {
        let Bh = hh[Oh + 1];
        for (let oh = Oh + 3; oh < Bh; oh += 2)
          if ((hh[oh + 1] & vh) > 0) {
            let Bh = hh[oh];
            if (Zh.allows(Bh) && (-1 == bh.token.value || bh.token.value == Bh || Xh(Bh, bh.token.value, Vh, kh))) {
              bh.acceptToken(Bh);
              break
            }
          } let xh = bh.next,
          Rh = 0,
          nh = hh[Oh + 2];
        if (!(bh.next < 0 && nh > Rh && 65535 == hh[Bh + 3 * nh - 3])) {
          for (; Rh < nh;) {
            let Vh = Rh + nh >> 1,
              kh = Bh + Vh + (Vh << 1),
              vh = hh[kh],
              Zh = hh[kh + 1] || 65536;
            if (xh < vh) nh = Vh;
            else {
              if (!(xh >= Zh)) {
                Oh = hh[kh + 2], bh.advance();
                continue hh
              }
              Rh = Vh + 1
            }
          }
          break
        }
        Oh = hh[Bh + 3 * nh - 1]
      }
    }

    function fh(hh, bh, Bh) {
      for (let xh, Vh = bh; 65535 != (xh = hh[Vh]); Vh++)
        if (xh == Bh) return Vh - bh;
      return -1
    }

    function Xh(hh, bh, Bh, xh) {
      let Vh = fh(Bh, xh, bh);
      return Vh < 0 || fh(Bh, xh, hh) < Vh
    }
    const Kh = "undefined" != typeof process && {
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
    let mh = null;

    function wh(hh, bh, Bh) {
      let Vh = hh.cursor(xh.d.IncludeAnonymous);
      for (Vh.moveTo(bh);;)
        if (!(Bh < 0 ? Vh.childBefore(bh) : Vh.childAfter(bh)))
          for (;;) {
            if ((Bh < 0 ? Vh.to < bh : Vh.from > bh) && !Vh.type.isError) return Bh < 0 ? Math.max(0, Math.min(Vh.to - 1, bh - 25)) : Math.min(hh.length, Math.max(Vh.from + 1, bh + 25));
            if (Bh < 0 ? Vh.prevSibling() : Vh.nextSibling()) break;
            if (!Vh.parent()) return Bh < 0 ? 0 : hh.length
          }
    }
    class lh {
      constructor(hh, bh) {
        this.fragments = hh, this.nodeSet = bh, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let hh = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (hh) {
          for (this.safeFrom = hh.openStart ? wh(hh.tree, hh.from + hh.offset, 1) - hh.offset : hh.from, this.safeTo = hh.openEnd ? wh(hh.tree, hh.to + hh.offset, -1) - hh.offset : hh.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(hh.tree), this.start.push(-hh.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(hh) {
        if (hh < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= hh;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let bh = this.trees.length - 1;
          if (bh < 0) return this.nextFragment(), null;
          let Bh = this.trees[bh],
            Vh = this.index[bh];
          if (Vh == Bh.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let kh = Bh.children[Vh],
            Oh = this.start[bh] + Bh.positions[Vh];
          if (Oh > hh) return this.nextStart = Oh, null;
          if (kh instanceof xh.v) {
            if (Oh == hh) {
              if (Oh < this.safeFrom) return null;
              let hh = Oh + kh.length;
              if (hh <= this.safeTo) {
                let bh = kh.prop(xh.e.lookAhead);
                if (!bh || hh + bh < this.fragment.to) return kh
              }
            }
            this.index[bh]++, Oh + kh.length >= Math.max(this.safeFrom, hh) && (this.trees.push(kh), this.start.push(Oh), this.index.push(0))
          } else this.index[bh]++, this.nextStart = Oh + kh.length
        }
      }
    }
    class Ch {
      constructor(hh, bh) {
        this.stream = bh, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = hh.tokenizers.map((hh => new Rh))
      }
      getActions(hh) {
        let bh = 0,
          Bh = null,
          {
            parser: xh
          } = hh.p,
          {
            tokenizers: Vh
          } = xh,
          kh = xh.stateSlot(hh.state, 3),
          Oh = hh.curContext ? hh.curContext.hash : 0,
          vh = 0;
        for (let Zh = 0; Zh < Vh.length; Zh++) {
          if (0 == (1 << Zh & kh)) continue;
          let xh = Vh[Zh],
            Rh = this.tokens[Zh];
          if ((!Bh || xh.fallback) && ((xh.contextual || Rh.start != hh.pos || Rh.mask != kh || Rh.context != Oh) && (this.updateCachedToken(Rh, xh, hh), Rh.mask = kh, Rh.context = Oh), Rh.lookAhead > Rh.end + 25 && (vh = Math.max(Rh.lookAhead, vh)), 0 != Rh.value)) {
            let Vh = bh;
            if (Rh.extended > -1 && (bh = this.addActions(hh, Rh.extended, Rh.end, bh)), bh = this.addActions(hh, Rh.value, Rh.end, bh), !xh.extend && (Bh = Rh, bh > Vh)) break
          }
        }
        for (; this.actions.length > bh;) this.actions.pop();
        return vh && hh.setLookAhead(vh), Bh || hh.pos != this.stream.end || (Bh = new Rh, Bh.value = hh.p.parser.eofTerm, Bh.start = Bh.end = hh.pos, bh = this.addActions(hh, Bh.value, Bh.end, bh)), this.mainToken = Bh, this.actions
      }
      getMainToken(hh) {
        if (this.mainToken) return this.mainToken;
        let bh = new Rh,
          {
            pos: Bh,
            p: xh
          } = hh;
        return bh.start = Bh, bh.end = Math.min(Bh + 1, xh.stream.end), bh.value = Bh == xh.stream.end ? xh.parser.eofTerm : 0, bh
      }
      updateCachedToken(hh, bh, Bh) {
        let xh = this.stream.clipPos(Bh.pos);
        if (bh.token(this.stream.reset(xh, hh), Bh), hh.value > -1) {
          let {
            parser: bh
          } = Bh.p;
          for (let xh = 0; xh < bh.specialized.length; xh++)
            if (bh.specialized[xh] == hh.value) {
              let Vh = bh.specializers[xh](this.stream.read(hh.start, hh.end), Bh);
              if (Vh >= 0 && Bh.p.parser.dialect.allows(Vh >> 1)) {
                0 == (1 & Vh) ? hh.value = Vh >> 1 : hh.extended = Vh >> 1;
                break
              }
            }
        } else hh.value = 0, hh.end = this.stream.clipPos(xh + 1)
      }
      putAction(hh, bh, Bh, xh) {
        for (let Vh = 0; Vh < xh; Vh += 3)
          if (this.actions[Vh] == hh) return xh;
        return this.actions[xh++] = hh, this.actions[xh++] = bh, this.actions[xh++] = Bh, xh
      }
      addActions(hh, bh, Bh, xh) {
        let {
          state: Vh
        } = hh, {
          parser: kh
        } = hh.p, {
          data: Oh
        } = kh;
        for (let vh = 0; vh < 2; vh++)
          for (let hh = kh.stateSlot(Vh, vh ? 2 : 1);; hh += 3) {
            if (65535 == Oh[hh]) {
              if (1 != Oh[hh + 1]) {
                0 == xh && 2 == Oh[hh + 1] && (xh = this.putAction(dh(Oh, hh + 2), bh, Bh, xh));
                break
              }
              hh = dh(Oh, hh + 2)
            }
            Oh[hh] == bh && (xh = this.putAction(dh(Oh, hh + 1), bh, Bh, xh))
          }
        return xh
      }
    }
    class ih {
      constructor(hh, bh, Bh, xh) {
        this.parser = hh, this.input = bh, this.eW = xh, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new oh(bh, xh), this.tokens = new Ch(hh, this.stream), this.topTerm = hh.top[1];
        let {
          from: kh
        } = xh[0];
        this.stacks = [Vh.start(this, hh.top[0], kh)], this.fragments = Bh.length && this.stream.end - kh > 4 * hh.bufferLength ? new lh(Bh, hh.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let hh, bh, Bh = this.stacks,
          xh = this.minStackPos,
          Vh = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == Bh.length) {
          let [hh] = Bh;
          for (; hh.forceReduce() && hh.stack.length && hh.stack[hh.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let kh = 0; kh < Bh.length; kh++) {
          let Oh = Bh[kh];
          for (;;) {
            if (this.tokens.mainToken = null, Oh.pos > xh) Vh.push(Oh);
            else {
              if (this.advanceStack(Oh, Vh, Bh)) continue;
              {
                hh || (hh = [], bh = []), hh.push(Oh);
                let Bh = this.tokens.getMainToken(Oh);
                bh.push(Bh.value, Bh.end)
              }
            }
            break
          }
        }
        if (!Vh.length) {
          let bh = hh && function(hh) {
            let bh = null;
            for (let Bh of hh) {
              let hh = Bh.p.stoppedAt;
              (Bh.pos == Bh.p.stream.end || null != hh && Bh.pos > hh) && Bh.p.parser.stateFlag(Bh.state, 2) && (!bh || bh.score < Bh.score) && (bh = Bh)
            }
            return bh
          }(hh);
          if (bh) return Kh && console.log("Finish with " + this.stackID(bh)), this.stackToTree(bh);
          if (this.parser.strict) throw Kh && hh && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + xh);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && hh) {
          let Bh = null != this.stoppedAt && hh[0].pos > this.stoppedAt ? hh[0] : this.runRecovery(hh, bh, Vh);
          if (Bh) return Kh && console.log("Force-finish " + this.stackID(Bh)), this.stackToTree(Bh.forceAll())
        }
        if (this.recovering) {
          let hh = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (Vh.length > hh)
            for (Vh.sort(((hh, bh) => bh.score - hh.score)); Vh.length > hh;) Vh.pop();
          Vh.some((hh => hh.reducePos > xh)) && this.recovering--
        } else if (Vh.length > 1) {
          hh: for (let hh = 0; hh < Vh.length - 1; hh++) {
            let bh = Vh[hh];
            for (let Bh = hh + 1; Bh < Vh.length; Bh++) {
              let xh = Vh[Bh];
              if (bh.sameState(xh) || bh.buffer.length > 500 && xh.buffer.length > 500) {
                if (!((bh.score - xh.score || bh.buffer.length - xh.buffer.length) > 0)) {
                  Vh.splice(hh--, 1);
                  continue hh
                }
                Vh.splice(Bh--, 1)
              }
            }
          }
          Vh.length > 12 && (Vh.sort(((hh, bh) => bh.score - hh.score)), Vh.splice(12, Vh.length - 12))
        }
        this.minStackPos = Vh[0].pos;
        for (let kh = 1; kh < Vh.length; kh++) Vh[kh].pos < this.minStackPos && (this.minStackPos = Vh[kh].pos);
        return null
      }
      stopAt(hh) {
        if (null != this.stoppedAt && this.stoppedAt < hh) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = hh
      }
      advanceStack(hh, bh, Bh) {
        let Vh = hh.pos,
          {
            parser: kh
          } = this,
          Oh = Kh ? this.stackID(hh) + " -> " : "";
        if (null != this.stoppedAt && Vh > this.stoppedAt) return hh.forceReduce() ? hh : null;
        if (this.fragments) {
          let bh = hh.curContext && hh.curContext.tracker.strict,
            Bh = bh ? hh.curContext.hash : 0;
          for (let vh = this.fragments.nodeAt(Vh); vh;) {
            let Vh = this.parser.nodeSet.types[vh.type.id] == vh.type ? kh.getGoto(hh.state, vh.type.id) : -1;
            if (Vh > -1 && vh.length && (!bh || (vh.prop(xh.e.contextHash) || 0) == Bh)) return hh.useNode(vh, Vh), Kh && console.log(Oh + this.stackID(hh) + ` (via reuse of ${kh.getName(vh.type.id)})`), !0;
            if (!(vh instanceof xh.v) || 0 == vh.children.length || vh.positions[0] > 0) break;
            let Zh = vh.children[0];
            if (!(Zh instanceof xh.v && 0 == vh.positions[0])) break;
            vh = Zh
          }
        }
        let vh = kh.stateSlot(hh.state, 4);
        if (vh > 0) return hh.reduce(vh), Kh && console.log(Oh + this.stackID(hh) + ` (via always-reduce ${kh.getName(65535&vh)})`), !0;
        if (hh.stack.length >= 8400)
          for (; hh.stack.length > 6e3 && hh.forceReduce(););
        let Zh = this.tokens.getActions(hh);
        for (let xh = 0; xh < Zh.length;) {
          let vh = Zh[xh++],
            Rh = Zh[xh++],
            nh = Zh[xh++],
            oh = xh == Zh.length || !Bh,
            Wh = oh ? hh : hh.split(),
            Th = this.tokens.mainToken;
          if (Wh.apply(vh, Rh, Th ? Th.start : Wh.pos, nh), Kh && console.log(Oh + this.stackID(Wh) + ` (via ${0==(65536&vh)?"shift":`reduce of ${kh.getName(65535&vh)}`} for ${kh.getName(Rh)} @ ${Vh}${Wh==hh?"":", split"})`), oh) return !0;
          Wh.pos > Vh ? bh.push(Wh) : Bh.push(Wh)
        }
        return !1
      }
      advanceFully(hh, bh) {
        let Bh = hh.pos;
        for (;;) {
          if (!this.advanceStack(hh, null, null)) return !1;
          if (hh.pos > Bh) return Yh(hh, bh), !0
        }
      }
      runRecovery(hh, bh, Bh) {
        let xh = null,
          Vh = !1;
        for (let kh = 0; kh < hh.length; kh++) {
          let Oh = hh[kh],
            vh = bh[kh << 1],
            Zh = bh[1 + (kh << 1)],
            Rh = Kh ? this.stackID(Oh) + " -> " : "";
          if (Oh.deadEnd) {
            if (Vh) continue;
            if (Vh = !0, Oh.restart(), Kh && console.log(Rh + this.stackID(Oh) + " (restarted)"), this.advanceFully(Oh, Bh)) continue
          }
          let nh = Oh.split(),
            oh = Rh;
          for (let hh = 0; hh < 10 && nh.forceReduce(); hh++) {
            if (Kh && console.log(oh + this.stackID(nh) + " (via force-reduce)"), this.advanceFully(nh, Bh)) break;
            Kh && (oh = this.stackID(nh) + " -> ")
          }
          for (let hh of Oh.recoverByInsert(vh)) Kh && console.log(Rh + this.stackID(hh) + " (via recover-insert)"), this.advanceFully(hh, Bh);
          this.stream.end > Oh.pos ? (Zh == Oh.pos && (Zh++, vh = 0), Oh.recoverByDelete(vh, Zh), Kh && console.log(Rh + this.stackID(Oh) + ` (via recover-delete ${this.parser.getName(vh)})`), Yh(Oh, Bh)) : (!xh || xh.score < nh.score) && (xh = nh)
        }
        return xh
      }
      stackToTree(hh) {
        return hh.close(), xh.v.build({
          buffer: vh.create(hh),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.eW[0].from,
          length: hh.pos - this.eW[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(hh) {
        let bh = (mh || (mh = new WeakMap)).get(hh);
        return bh || mh.set(hh, bh = String.fromCodePoint(this.nextStackID++)), bh + hh
      }
    }

    function Yh(hh, bh) {
      for (let Bh = 0; Bh < bh.length; Bh++) {
        let xh = bh[Bh];
        if (xh.pos == hh.pos && xh.sameState(hh)) return void(bh[Bh].score < hh.score && (bh[Bh] = hh))
      }
      bh.push(hh)
    }
    class Qh {
      constructor(hh, bh, Bh) {
        this.source = hh, this.flags = bh, this.disabled = Bh
      }
      allows(hh) {
        return !this.disabled || 0 == this.disabled[hh]
      }
    }
    const Lh = hh => hh;
    class ph extends xh.r {
      constructor(hh) {
        if (super(), this.wrappers = [], 14 != hh.version) throw new RangeError(`Parser version (${hh.version}) doesn't match runtime version (14)`);
        let bh = hh.nodeNames.split(" ");
        this.minRepeatTerm = bh.length;
        for (let xh = 0; xh < hh.repeatNodeCount; xh++) bh.push("");
        let Bh = Object.keys(hh.topRules).map((bh => hh.topRules[bh][1])),
          Vh = [];
        for (let xh = 0; xh < bh.length; xh++) Vh.push([]);

        function kh(hh, bh, Bh) {
          Vh[hh].push([bh, bh.deserialize(String(Bh))])
        }
        if (hh.nodeProps)
          for (let vh of hh.nodeProps) {
            let hh = vh[0];
            "string" == typeof hh && (hh = xh.e[hh]);
            for (let bh = 1; bh < vh.length;) {
              let Bh = vh[bh++];
              if (Bh >= 0) kh(Bh, hh, vh[bh++]);
              else {
                let xh = vh[bh + -Bh];
                for (let Vh = -Bh; Vh > 0; Vh--) kh(vh[bh++], hh, xh);
                bh++
              }
            }
          }
        this.nodeSet = new xh.i(bh.map(((bh, kh) => xh.m.define({
          name: kh >= this.minRepeatTerm ? void 0 : bh,
          id: kh,
          props: Vh[kh],
          top: Bh.indexOf(kh) > -1,
          error: 0 == kh,
          skipped: hh.skippedNodes && hh.skippedNodes.indexOf(kh) > -1
        })))), hh.propSources && (this.nodeSet = this.nodeSet.extend(...hh.propSources)), this.strict = !1, this.bufferLength = xh.b;
        let Oh = Zh(hh.tokenData);
        this.context = hh.context, this.specializerSpecs = hh.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let xh = 0; xh < this.specializerSpecs.length; xh++) this.specialized[xh] = this.specializerSpecs[xh].term;
        this.specializers = this.specializerSpecs.map(Ih), this.states = Zh(hh.states, Uint32Array), this.data = Zh(hh.stateData), this.goto = Zh(hh.goto), this.maxTerm = hh.maxTerm, this.tokenizers = hh.tokenizers.map((hh => "number" == typeof hh ? new Wh(Oh, hh) : hh)), this.topRules = hh.topRules, this.dialects = hh.dialects || {}, this.dynamicPrecedences = hh.dynamicPrecedences || null, this.tokenPrecTable = hh.tokenPrec, this.termNames = hh.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(hh, bh, Bh) {
        let xh = new ih(this, hh, bh, Bh);
        for (let Vh of this.wrappers) xh = Vh(xh, hh, bh, Bh);
        return xh
      }
      getGoto(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          xh = this.goto;
        if (bh >= xh[0]) return -1;
        for (let Vh = xh[bh + 1];;) {
          let bh = xh[Vh++],
            kh = 1 & bh,
            Oh = xh[Vh++];
          if (kh && Bh) return Oh;
          for (let Bh = Vh + (bh >> 1); Vh < Bh; Vh++)
            if (xh[Vh] == hh) return Oh;
          if (kh) return -1
        }
      }
      hasAction(hh, bh) {
        let Bh = this.data;
        for (let xh = 0; xh < 2; xh++)
          for (let Vh, kh = this.stateSlot(hh, xh ? 2 : 1);; kh += 3) {
            if (65535 == (Vh = Bh[kh])) {
              if (1 != Bh[kh + 1]) {
                if (2 == Bh[kh + 1]) return dh(Bh, kh + 2);
                break
              }
              Vh = Bh[kh = dh(Bh, kh + 2)]
            }
            if (Vh == bh || 0 == Vh) return dh(Bh, kh + 1)
          }
        return 0
      }
      stateSlot(hh, bh) {
        return this.states[6 * hh + bh]
      }
      stateFlag(hh, bh) {
        return (this.stateSlot(hh, 0) & bh) > 0
      }
      validAction(hh, bh) {
        return !!this.allActions(hh, (hh => hh == bh || null))
      }
      allActions(hh, bh) {
        let Bh = this.stateSlot(hh, 4),
          xh = Bh ? bh(Bh) : void 0;
        for (let Vh = this.stateSlot(hh, 1); null == xh; Vh += 3) {
          if (65535 == this.data[Vh]) {
            if (1 != this.data[Vh + 1]) break;
            Vh = dh(this.data, Vh + 2)
          }
          xh = bh(dh(this.data, Vh + 1))
        }
        return xh
      }
      nextStates(hh) {
        let bh = [];
        for (let Bh = this.stateSlot(hh, 1);; Bh += 3) {
          if (65535 == this.data[Bh]) {
            if (1 != this.data[Bh + 1]) break;
            Bh = dh(this.data, Bh + 2)
          }
          if (0 == (1 & this.data[Bh + 2])) {
            let hh = this.data[Bh + 1];
            bh.some(((bh, Bh) => 1 & Bh && bh == hh)) || bh.push(this.data[Bh], hh)
          }
        }
        return bh
      }
      configure(hh) {
        let bh = Object.assign(Object.create(ph.prototype), this);
        if (hh.props && (bh.nodeSet = this.nodeSet.extend(...hh.props)), hh.top) {
          let Bh = this.topRules[hh.top];
          if (!Bh) throw new RangeError(`Invalid top rule name ${hh.top}`);
          bh.top = Bh
        }
        return hh.tokenizers && (bh.tokenizers = this.tokenizers.map((bh => {
          let Bh = hh.tokenizers.find((hh => hh.from == bh));
          return Bh ? Bh.to : bh
        }))), hh.specializers && (bh.specializers = this.specializers.slice(), bh.specializerSpecs = this.specializerSpecs.map(((Bh, xh) => {
          let Vh = hh.specializers.find((hh => hh.from == Bh.external));
          if (!Vh) return Bh;
          let kh = Object.assign(Object.assign({}, Bh), {
            external: Vh.to
          });
          return bh.specializers[xh] = Ih(kh), kh
        }))), hh.contextTracker && (bh.context = hh.contextTracker), hh.dialect && (bh.dialect = this.parseDialect(hh.dialect)), null != hh.strict && (bh.strict = hh.strict), hh.wrap && (bh.wrappers = bh.wrappers.concat(hh.wrap)), null != hh.bufferLength && (bh.bufferLength = hh.bufferLength), bh
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(hh) {
        return this.termNames ? this.termNames[hh] : String(hh <= this.maxNode && this.nodeSet.types[hh].name || hh)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(hh) {
        let bh = this.dynamicPrecedences;
        return null == bh ? 0 : bh[hh] || 0
      }
      parseDialect(hh) {
        let bh = Object.keys(this.dialects),
          Bh = bh.map((() => !1));
        if (hh)
          for (let Vh of hh.split(" ")) {
            let hh = bh.indexOf(Vh);
            hh >= 0 && (Bh[hh] = !0)
          }
        let xh = null;
        for (let Vh = 0; Vh < bh.length; Vh++)
          if (!Bh[Vh])
            for (let hh, Bh = this.dialects[bh[Vh]]; 65535 != (hh = this.data[Bh++]);)(xh || (xh = new Uint8Array(this.maxTerm + 1)))[hh] = 1;
        return new Qh(hh, Bh, xh)
      }
      static deserialize(hh) {
        return new ph(hh)
      }
    }

    function dh(hh, bh) {
      return hh[bh] | hh[bh + 1] << 16
    }

    function Ih(hh) {
      if (hh.external) {
        let bh = hh.extend ? 1 : 0;
        return (Bh, xh) => hh.external(Bh, xh) << 1 | bh
      }
      return hh.get
    }
    var Jh = Bh(55284);
    const Sh = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      ah = new class {
        constructor(hh) {
          this.start = hh.start, this.shift = hh.shift || Lh, this.reduce = hh.reduce || Lh, this.reuse = hh.reuse || Lh, this.hash = hh.hash || (() => 0), this.strict = !1 !== hh.strict
        }
      }({
        start: !1,
        shift: (hh, bh) => 5 == bh || 6 == bh || 320 == bh ? hh : 321 == bh,
        strict: !1
      }),
      Nh = new Hh(((hh, bh) => {
        let {
          next: Bh
        } = hh;
        (125 == Bh || -1 == Bh || bh.context) && hh.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      gh = new Hh(((hh, bh) => {
        let Bh, {
          next: xh
        } = hh;
        Sh.indexOf(xh) > -1 || (47 != xh || 47 != (Bh = hh.peek(1)) && 42 != Bh) && (125 == xh || 59 == xh || -1 == xh || bh.context || hh.acceptToken(316))
      }), {
        contextual: !0
      }),
      Fh = new Hh(((hh, bh) => {
        91 != hh.next || bh.context || hh.acceptToken(317)
      }), {
        contextual: !0
      }),
      sh = new Hh(((hh, bh) => {
        let {
          next: Bh
        } = hh;
        if (43 == Bh || 45 == Bh) {
          if (hh.advance(), Bh == hh.next) {
            hh.advance();
            let Bh = !bh.context && bh.canShift(1);
            hh.acceptToken(Bh ? 1 : 2)
          }
        } else 63 == Bh && 46 == hh.peek(1) && (hh.advance(), hh.advance(), (hh.next < 48 || hh.next > 57) && hh.acceptToken(3))
      }), {
        contextual: !0
      });

    function qh(hh, bh) {
      return hh >= 65 && hh <= 90 || hh >= 97 && hh <= 122 || 95 == hh || hh >= 192 || !bh && hh >= 48 && hh <= 57
    }
    const zh = new Hh(((hh, bh) => {
        if (60 != hh.next || !bh.dialectEnabled(0)) return;
        if (hh.advance(), 47 == hh.next) return;
        let Bh = 0;
        for (; Sh.indexOf(hh.next) > -1;) hh.advance(), Bh++;
        if (qh(hh.next, !0)) {
          for (hh.advance(), Bh++; qh(hh.next, !1);) hh.advance(), Bh++;
          for (; Sh.indexOf(hh.next) > -1;) hh.advance(), Bh++;
          if (44 == hh.next) return;
          for (let bh = 0;; bh++) {
            if (7 == bh) {
              if (!qh(hh.next, !0)) return;
              break
            }
            if (hh.next != "extends".charCodeAt(bh)) break;
            hh.advance(), Bh++
          }
        }
        hh.acceptToken(4, -Bh)
      })),
      ch = (0, Jh.e)({
        "get set async static": Jh.k.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": Jh.k.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": Jh.k.operatorKeyword,
        "let var const using function class extends": Jh.k.definitionKeyword,
        "import export from": Jh.k.moduleKeyword,
        "with debugger new": Jh.k.keyword,
        TemplateString: Jh.k.special(Jh.k.string),
        super: Jh.k.atom,
        BooleanLiteral: Jh.k.bool,
        this: Jh.k.self,
        null: Jh.k.null,
        Star: Jh.k.modifier,
        VariableName: Jh.k.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": Jh.k.function(Jh.k.variableName),
        VariableDefinition: Jh.k.definition(Jh.k.variableName),
        Label: Jh.k.labelName,
        PropertyName: Jh.k.propertyName,
        PrivatePropertyName: Jh.k.special(Jh.k.propertyName),
        "CallExpression/MemberExpression/PropertyName": Jh.k.function(Jh.k.propertyName),
        "FunctionDeclaration/VariableDefinition": Jh.k.function(Jh.k.definition(Jh.k.variableName)),
        "ClassDeclaration/VariableDefinition": Jh.k.definition(Jh.k.className),
        "NewExpression/VariableName": Jh.k.className,
        PropertyDefinition: Jh.k.definition(Jh.k.propertyName),
        PrivatePropertyDefinition: Jh.k.definition(Jh.k.special(Jh.k.propertyName)),
        UpdateOp: Jh.k.updateOperator,
        "LineComment Hashbang": Jh.k.lineComment,
        BlockComment: Jh.k.blockComment,
        Number: Jh.k.number,
        String: Jh.k.string,
        Escape: Jh.k.escape,
        ArithOp: Jh.k.arithmeticOperator,
        LogicOp: Jh.k.logicOperator,
        BitOp: Jh.k.bitwiseOperator,
        CompareOp: Jh.k.compareOperator,
        RegExp: Jh.k.regexp,
        Equals: Jh.k.definitionOperator,
        Arrow: Jh.k.function(Jh.k.punctuation),
        ": Spread": Jh.k.punctuation,
        "( )": Jh.k.paren,
        "[ ]": Jh.k.squareBracket,
        "{ }": Jh.k.brace,
        "InterpolationStart InterpolationEnd": Jh.k.special(Jh.k.brace),
        ".": Jh.k.derefOperator,
        ", ;": Jh.k.separator,
        "@": Jh.k.meta,
        TypeName: Jh.k.typeName,
        TypeDefinition: Jh.k.definition(Jh.k.typeName),
        "type enum interface implements namespace module declare": Jh.k.definitionKeyword,
        "abstract global Privacy readonly override": Jh.k.modifier,
        "is keyof unique infer asserts": Jh.k.operatorKeyword,
        JSXAttributeValue: Jh.k.attributeValue,
        JSXText: Jh.k.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": Jh.k.angleBracket,
        "JSXIdentifier JSXNameSpacedName": Jh.k.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": Jh.k.attributeName,
        "JSXBuiltin/JSXIdentifier": Jh.k.standard(Jh.k.tagName)
      }),
      Dh = {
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
      jh = {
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
      eh = {
        __proto__: null,
        "<": 193
      },
      Gh = ph.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: ah,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [ch],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [gh, Fh, sh, zh, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, Nh, new Th("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new Th("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: hh => Dh[hh] || -1
        }, {
          term: 343,
          get: hh => jh[hh] || -1
        }, {
          term: 95,
          get: hh => eh[hh] || -1
        }],
        tokenPrec: 15201
      });
    var yh = Bh(55272),
      Ph = Bh(55245),
      rh = Bh(55253),
      Uh = Bh(55242);
    const Ah = [(0, Uh.m)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, Uh.m)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, Uh.m)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, Uh.m)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, Uh.m)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, Uh.m)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, Uh.m)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, Uh.m)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, Uh.m)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, Uh.m)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, Uh.m)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      Mh = Ah.concat([(0, Uh.m)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, Uh.m)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, Uh.m)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      Eh = new xh.o,
      uh = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function hb(hh) {
      return (bh, Bh) => {
        let xh = bh.node.getChild("VariableDefinition");
        return xh && Bh(xh, hh), !0
      }
    }
    const bb = ["FunctionDeclaration"],
      Bb = {
        FunctionDeclaration: hb("function"),
        ClassDeclaration: hb("class"),
        ClassExpression: () => !0,
        EnumDeclaration: hb("constant"),
        TypeAliasDeclaration: hb("type"),
        NamespaceDeclaration: hb("namespace"),
        VariableDefinition(hh, bh) {
          hh.matchContext(bb) || bh(hh, "variable")
        },
        TypeDefinition(hh, bh) {
          bh(hh, "type")
        },
        __proto__: null
      };

    function xb(hh, bh) {
      let Bh = Eh.get(bh);
      if (Bh) return Bh;
      let Vh = [],
        kh = !0;

      function Oh(bh, Bh) {
        let xh = hh.sliceString(bh.from, bh.to);
        Vh.push({
          label: xh,
          type: Bh
        })
      }
      return bh.cursor(xh.d.IncludeAnonymous).iterate((bh => {
        if (kh) kh = !1;
        else if (bh.name) {
          let hh = Bb[bh.name];
          if (hh && hh(bh, Oh) || uh.has(bh.name)) return !1
        } else if (bh.to - bh.from > 8192) {
          for (let Bh of xb(hh, bh.node)) Vh.push(Bh);
          return !1
        }
      })), Eh.set(bh, Vh), Vh
    }
    const Vb = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      kb = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function Ob(hh) {
      let bh = (0, yh.qb)(hh.state).resolveInner(hh.pos, -1);
      if (kb.indexOf(bh.name) > -1) return null;
      let Bh = "VariableName" == bh.name || bh.to - bh.from < 20 && Vb.test(hh.state.sliceDoc(bh.from, bh.to));
      if (!Bh && !hh.explicit) return null;
      let xh = [];
      for (let Vh = bh; Vh; Vh = Vh.parent) uh.has(Vh.name) && (xh = xh.concat(xb(hh.state.doc, Vh)));
      return {
        options: xh,
        from: Bh ? bh.from : hh.pos,
        validFor: Vb
      }
    }
    const vb = yh.j.define({
        name: "javascript",
        parser: Gh.configure({
          props: [yh.W.add({
            IfStatement: (0, yh.p)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, yh.p)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: yh.y,
            SwitchBody: hh => {
              let bh = hh.textAfter,
                Bh = /^\s*\}/.test(bh),
                xh = /^\s*(case|default)\b/.test(bh);
              return hh.baseIndent + (Bh ? 0 : xh ? 1 : 2) * hh.unit
            },
            Block: (0, yh.v)({
              closing: "}"
            }),
            ArrowFunction: hh => hh.baseIndent + hh.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, yh.p)({
              except: /^\s*{/
            }),
            JSXElement(hh) {
              let bh = /^\s*<\//.test(hh.textAfter);
              return hh.lineIndent(hh.node.from) + (bh ? 0 : hh.unit)
            },
            JSXEscape(hh) {
              let bh = /\s*\}/.test(hh.textAfter);
              return hh.lineIndent(hh.node.from) + (bh ? 0 : hh.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": hh => hh.column(hh.node.from) + hh.unit
          }), yh.J.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": yh.E,
            BlockComment: hh => ({
              from: hh.from + 2,
              to: hh.to - 2
            }),
            JSXElement(hh) {
              let bh = hh.firstChild;
              if (!bh || "JSXSelfClosingTag" == bh.name) return null;
              let Bh = hh.lastChild;
              return {
                from: bh.to,
                to: Bh.type.isError ? hh.to : Bh.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(hh) {
              var bh;
              let Bh = null === (bh = hh.firstChild) || void 0 === bh ? void 0 : bh.nextSibling,
                xh = hh.lastChild;
              return !Bh || Bh.type.isError ? null : {
                from: Bh.to,
                to: xh.type.isError ? hh.to : xh.from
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
      Zb = {
        test: hh => /^JSX/.test(hh.name),
        facet: (0, yh.u)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Rb = vb.configure({
        dialect: "ts"
      }, "typescript"),
      nb = vb.configure({
        dialect: "jsx",
        props: [yh.fb.add((hh => hh.isTop ? [Zb] : void 0))]
      }),
      ob = vb.configure({
        dialect: "jsx ts",
        props: [yh.fb.add((hh => hh.isTop ? [Zb] : void 0))]
      }, "typescript");
    let Wb = hh => ({
      label: hh,
      type: "keyword"
    });
    const Tb = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(Wb),
      Hb = Tb.concat(["declare", "implements", "private", "protected", "public"].map(Wb));

    function tb() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        bh = hh.jsx ? hh.typescript ? ob : nb : hh.typescript ? Rb : vb,
        Bh = hh.typescript ? Mh.concat(Hb) : Ah.concat(Tb);
      return new yh.k(bh, [vb.data.of({
        autocomplete: (0, Uh.l)(kb, (0, Uh.i)(Bh))
      }), vb.data.of({
        autocomplete: Ob
      }), hh.jsx ? Kb : []])
    }

    function fb(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hh.length;
      for (let xh = null === bh || void 0 === bh ? void 0 : bh.firstChild; xh; xh = xh.nextSibling)
        if ("JSXIdentifier" == xh.name || "JSXBuiltin" == xh.name || "JSXNamespacedName" == xh.name || "JSXMemberExpression" == xh.name) return hh.sliceString(xh.from, Math.min(xh.to, Bh));
      return ""
    }
    const Xb = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Kb = rh.j.inputHandler.of(((hh, bh, Bh, xh, Vh) => {
        if ((Xb ? hh.composing : hh.compositionStarted) || hh.state.readOnly || bh != Bh || ">" != xh && "/" != xh || !vb.isActiveAt(hh.state, bh, -1)) return !1;
        let kh = Vh(),
          {
            state: Oh
          } = kh,
          vh = Oh.changeByRange((hh => {
            var bh;
            let Bh, {
                head: Vh
              } = hh,
              kh = (0, yh.qb)(Oh).resolveInner(Vh - 1, -1);
            if ("JSXStartTag" == kh.name && (kh = kh.parent), Oh.doc.sliceString(Vh - 1, Vh) != xh || "JSXAttributeValue" == kh.name && kh.to > Vh);
            else {
              if (">" == xh && "JSXFragmentTag" == kh.name) return {
                range: hh,
                changes: {
                  from: Vh,
                  insert: "</>"
                }
              };
              if ("/" == xh && "JSXStartCloseTag" == kh.name) {
                let hh = kh.parent,
                  xh = hh.parent;
                if (xh && hh.from == Vh - 2 && ((Bh = fb(Oh.doc, xh.firstChild, Vh)) || "JSXFragmentTag" == (null === (bh = xh.firstChild) || void 0 === bh ? void 0 : bh.name))) {
                  let hh = `${Bh}>`;
                  return {
                    range: Ph.j.cursor(Vh + hh.length, -1),
                    changes: {
                      from: Vh,
                      insert: hh
                    }
                  }
                }
              } else if (">" == xh) {
                let bh = function(hh) {
                  for (;;) {
                    if ("JSXOpenTag" == hh.name || "JSXSelfClosingTag" == hh.name || "JSXFragmentTag" == hh.name) return hh;
                    if ("JSXEscape" == hh.name || !hh.parent) return null;
                    hh = hh.parent
                  }
                }(kh);
                if (bh && "JSXOpenTag" == bh.name && !/^\/?>|^<\//.test(Oh.doc.sliceString(Vh, Vh + 2)) && (Bh = fb(Oh.doc, bh, Vh))) return {
                  range: hh,
                  changes: {
                    from: Vh,
                    insert: `</${Bh}>`
                  }
                }
              }
            }
            return {
              range: hh
            }
          }));
        return !vh.changes.empty && (hh.dispatch([kh, Oh.update(vh, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55272: (hh, bh, Bh) => {
    Bh.d(bh, {
      $: () => Sh,
      A: () => Kb,
      E: () => Ah,
      I: () => Rb,
      J: () => Uh,
      L: () => Xh,
      P: () => Jh,
      S: () => ah,
      W: () => gh,
      X: () => Ph,
      ab: () => Ih,
      bb: () => jb,
      e: () => wb,
      fb: () => oh,
      i: () => Nh,
      ib: () => Yb,
      j: () => Hh,
      k: () => ph,
      mb: () => fh,
      o: () => qb,
      p: () => Gh,
      qb: () => th,
      r: () => pb,
      u: () => nh,
      v: () => Dh,
      y: () => eh
    });
    var xh, Vh = Bh(55280),
      kh = Bh(55245),
      Oh = Bh(55253),
      vh = Bh(55284),
      Zh = Bh(55261);
    const Rh = new Vh.e;

    function nh(hh) {
      return kh.m.define({
        combine: hh ? bh => bh.concat(hh) : void 0
      })
    }
    const oh = new Vh.e;
    class Wh {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = hh, this.name = xh, kh.k.prototype.hasOwnProperty("tree") || Object.defineProperty(kh.k.prototype, "tree", {
          get() {
            return th(this)
          }
        }), this.parser = bh, this.extension = [Lh.of(this), kh.k.languageData.of(((hh, bh, Bh) => {
          let xh = Th(hh, bh, Bh),
            Vh = xh.type.prop(Rh);
          if (!Vh) return [];
          let kh = hh.facet(Vh),
            Oh = xh.type.prop(oh);
          if (Oh) {
            let Vh = xh.resolve(bh - xh.from, Bh);
            for (let bh of Oh)
              if (bh.test(Vh, hh)) {
                let Bh = hh.facet(bh.facet);
                return "replace" == bh.type ? Bh : Bh.concat(kh)
              }
          }
          return kh
        }))].concat(Bh)
      }
      isActiveAt(hh, bh) {
        return Th(hh, bh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Rh) == this.data
      }
      findRegions(hh) {
        let bh = hh.facet(Lh);
        if ((null === bh || void 0 === bh ? void 0 : bh.data) == this.data) return [{
          from: 0,
          to: hh.doc.length
        }];
        if (!bh || !bh.allowsNesting) return [];
        let Bh = [],
          xh = (hh, bh) => {
            if (hh.prop(Rh) == this.data) return void Bh.push({
              from: bh,
              to: bh + hh.length
            });
            let kh = hh.prop(Vh.e.mounted);
            if (kh) {
              if (kh.tree.prop(Rh) == this.data) {
                if (kh.overlay)
                  for (let hh of kh.overlay) Bh.push({
                    from: hh.from + bh,
                    to: hh.to + bh
                  });
                else Bh.push({
                  from: bh,
                  to: bh + hh.length
                });
                return
              }
              if (kh.overlay) {
                let hh = Bh.length;
                if (xh(kh.tree, kh.overlay[0].from + bh), Bh.length > hh) return
              }
            }
            for (let Bh = 0; Bh < hh.children.length; Bh++) {
              let kh = hh.children[Bh];
              kh instanceof Vh.v && xh(kh, hh.positions[Bh] + bh)
            }
          };
        return xh(th(hh), 0), Bh
      }
      get allowsNesting() {
        return !0
      }
    }

    function Th(hh, bh, Bh) {
      let xh = hh.facet(Lh),
        kh = th(hh).topNode;
      if (!xh || xh.allowsNesting)
        for (let Oh = kh; Oh; Oh = Oh.enter(bh, Bh, Vh.d.ExcludeBuffers | Vh.d.EnterBracketed)) Oh.type.isTop && (kh = Oh);
      return kh
    }
    Wh.setState = kh.z.define();
    class Hh extends Wh {
      constructor(hh, bh, Bh) {
        super(hh, bh, [], Bh), this.parser = bh
      }
      static define(hh) {
        let bh = nh(hh.languageData);
        return new Hh(bh, hh.parser.configure({
          props: [Rh.add((hh => hh.isTop ? bh : void 0))]
        }), hh.name)
      }
      configure(hh, bh) {
        return new Hh(this.data, this.parser.configure(hh), bh || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function th(hh) {
      let bh = hh.field(Wh.state, !1);
      return bh ? bh.tree : Vh.v.empty
    }

    function fh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh.doc.length;
      var Bh;
      return (null === (Bh = hh.field(Wh.state, !1)) || void 0 === Bh ? void 0 : Bh.context.isDone(bh)) || !1
    }

    function Xh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh.viewport.to,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        xh = function(hh, bh) {
          let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var xh;
          let Vh = null === (xh = hh.field(Wh.state, !1)) || void 0 === xh ? void 0 : xh.context;
          if (!Vh) return null;
          let kh = Vh.viewport;
          Vh.updateViewport({
            from: 0,
            to: bh
          });
          let Oh = Vh.isDone(bh) || Vh.work(Bh, bh) ? Vh.tree : null;
          return Vh.updateViewport(kh), Oh
        }(hh.state, bh, Bh);
      return xh != th(hh.state) && hh.dispatch({}), !!xh
    }
    class Kh {
      constructor(hh) {
        this.doc = hh, this.cursorPos = 0, this.string = "", this.cursor = hh.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(hh) {
        return this.string = this.cursor.next(hh - this.cursorPos).value, this.cursorPos = hh + this.string.length, this.cursorPos - this.string.length
      }
      chunk(hh) {
        return this.syncTo(hh), this.string
      }
      get lineChunks() {
        return !0
      }
      read(hh, bh) {
        let Bh = this.cursorPos - this.string.length;
        return hh < Bh || bh >= this.cursorPos ? this.doc.sliceString(hh, bh) : this.string.slice(hh - Bh, bh - Bh)
      }
    }
    let mh = null;
    class wh {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          xh = arguments.length > 3 ? arguments[3] : void 0,
          Vh = arguments.length > 4 ? arguments[4] : void 0,
          kh = arguments.length > 5 ? arguments[5] : void 0,
          Oh = arguments.length > 6 ? arguments[6] : void 0,
          vh = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = hh, this.state = bh, this.fragments = Bh, this.tree = xh, this.treeLen = Vh, this.viewport = kh, this.skipped = Oh, this.scheduleOn = vh, this.parse = null, this.tempSkipped = []
      }
      static create(hh, bh, Bh) {
        return new wh(hh, bh, [], Vh.v.empty, 0, Bh, [], null)
      }
      startParse() {
        return this.parser.startParse(new Kh(this.state.doc), this.fragments)
      }
      work(hh, bh) {
        return null != bh && bh >= this.state.doc.length && (bh = void 0), this.tree != Vh.v.empty && this.isDone(null !== bh && void 0 !== bh ? bh : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var Bh;
          if ("number" == typeof hh) {
            let bh = Date.now() + hh;
            hh = () => Date.now() > bh
          }
          for (this.parse || (this.parse = this.startParse()), null != bh && (null == this.parse.stoppedAt || this.parse.stoppedAt > bh) && bh < this.state.doc.length && this.parse.stopAt(bh);;) {
            let xh = this.parse.advance();
            if (xh) {
              if (this.fragments = this.withoutTempSkipped(Vh.t.addTree(xh, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (Bh = this.parse.stoppedAt) && void 0 !== Bh ? Bh : this.state.doc.length, this.tree = xh, this.parse = null, !(this.treeLen < (null !== bh && void 0 !== bh ? bh : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (hh()) return !1
          }
        }))
      }
      takeTree() {
        let hh, bh;
        this.parse && (hh = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > hh) && this.parse.stopAt(hh), this.withContext((() => {
          for (; !(bh = this.parse.advance()););
        })), this.treeLen = hh, this.tree = bh, this.fragments = this.withoutTempSkipped(Vh.t.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(hh) {
        let bh = mh;
        mh = this;
        try {
          return hh()
        } finally {
          mh = bh
        }
      }
      withoutTempSkipped(hh) {
        for (let bh; bh = this.tempSkipped.pop();) hh = lh(hh, bh.from, bh.to);
        return hh
      }
      changes(hh, bh) {
        let {
          fragments: Bh,
          tree: xh,
          treeLen: kh,
          viewport: Oh,
          skipped: vh
        } = this;
        if (this.takeTree(), !hh.empty) {
          let bh = [];
          if (hh.iterChangedRanges(((hh, Bh, xh, Vh) => bh.push({
              fromA: hh,
              toA: Bh,
              fromB: xh,
              toB: Vh
            }))), Bh = Vh.t.applyChanges(Bh, bh), xh = Vh.v.empty, kh = 0, Oh = {
              from: hh.mapPos(Oh.from, -1),
              to: hh.mapPos(Oh.to, 1)
            }, this.skipped.length) {
            vh = [];
            for (let bh of this.skipped) {
              let Bh = hh.mapPos(bh.from, 1),
                xh = hh.mapPos(bh.to, -1);
              Bh < xh && vh.push({
                from: Bh,
                to: xh
              })
            }
          }
        }
        return new wh(this.parser, bh, Bh, xh, kh, Oh, vh, this.scheduleOn)
      }
      updateViewport(hh) {
        if (this.viewport.from == hh.from && this.viewport.to == hh.to) return !1;
        this.viewport = hh;
        let bh = this.skipped.length;
        for (let Bh = 0; Bh < this.skipped.length; Bh++) {
          let {
            from: bh,
            to: xh
          } = this.skipped[Bh];
          bh < hh.to && xh > hh.from && (this.fragments = lh(this.fragments, bh, xh), this.skipped.splice(Bh--, 1))
        }
        return !(this.skipped.length >= bh) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(hh, bh) {
        this.skipped.push({
          from: hh,
          to: bh
        })
      }
      static getSkippingParser(hh) {
        return new class extends Vh.r {
          createParse(bh, Bh, xh) {
            let kh = xh[0].from,
              Oh = xh[xh.length - 1].to;
            return {
              parsedPos: kh,
              advance() {
                let bh = mh;
                if (bh) {
                  for (let hh of xh) bh.tempSkipped.push(hh);
                  hh && (bh.scheduleOn = bh.scheduleOn ? Promise.all([bh.scheduleOn, hh]) : hh)
                }
                return this.parsedPos = Oh, new Vh.v(Vh.m.none, [], [], Oh - kh)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(hh) {
        hh = Math.min(hh, this.state.doc.length);
        let bh = this.fragments;
        return this.treeLen >= hh && bh.length && 0 == bh[0].from && bh[0].to >= hh
      }
      static get() {
        return mh
      }
    }

    function lh(hh, bh, Bh) {
      return Vh.t.applyChanges(hh, [{
        fromA: bh,
        toA: Bh,
        fromB: bh,
        toB: Bh
      }])
    }
    class Ch {
      constructor(hh) {
        this.context = hh, this.tree = hh.tree
      }
      apply(hh) {
        if (!hh.docChanged && this.tree == this.context.tree) return this;
        let bh = this.context.changes(hh.changes, hh.state),
          Bh = this.context.treeLen == hh.startState.doc.length ? void 0 : Math.max(hh.changes.mapPos(this.context.treeLen), bh.viewport.to);
        return bh.work(20, Bh) || bh.takeTree(), new Ch(bh)
      }
      static init(hh) {
        let bh = Math.min(3e3, hh.doc.length),
          Bh = wh.create(hh.facet(Lh).parser, hh, {
            from: 0,
            to: bh
          });
        return Bh.work(20, bh) || Bh.takeTree(), new Ch(Bh)
      }
    }
    Wh.state = kh.B.define({
      create: Ch.init,
      update(hh, bh) {
        for (let Bh of bh.effects)
          if (Bh.is(Wh.setState)) return Bh.value;
        return bh.startState.facet(Lh) != bh.state.facet(Lh) ? Ch.init(bh.state) : hh.apply(bh)
      }
    });
    let ih = hh => {
      let bh = setTimeout((() => hh()), 500);
      return () => clearTimeout(bh)
    };
    "undefined" != typeof requestIdleCallback && (ih = hh => {
      let bh = -1,
        Bh = setTimeout((() => {
          bh = requestIdleCallback(hh, {
            timeout: 400
          })
        }), 100);
      return () => bh < 0 ? clearTimeout(Bh) : cancelIdleCallback(bh)
    });
    const Yh = "undefined" != typeof navigator && (null === (xh = navigator.scheduling) || void 0 === xh ? void 0 : xh.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      Qh = Oh.r.fromClass(class {
        constructor(hh) {
          this.view = hh, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(hh) {
          let bh = this.view.state.field(Wh.state).context;
          (bh.updateViewport(hh.view.viewport) || this.view.viewport.to > bh.treeLen) && this.scheduleWork(), (hh.docChanged || hh.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(bh)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: hh
          } = this.view, bh = hh.field(Wh.state);
          bh.tree == bh.context.tree && bh.context.isDone(hh.doc.length) || (this.working = ih(this.work))
        }
        work(hh) {
          this.working = null;
          let bh = Date.now();
          if (this.chunkEnd < bh && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = bh + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: Bh,
            viewport: {
              to: xh
            }
          } = this.view, Vh = Bh.field(Wh.state);
          if (Vh.tree == Vh.context.tree && Vh.context.isDone(xh + 1e5)) return;
          let kh = Date.now() + Math.min(this.chunkBudget, 100, hh && !Yh ? Math.max(25, hh.timeRemaining() - 5) : 1e9),
            Oh = Vh.context.treeLen < xh && Bh.doc.length > xh + 1e3,
            vh = Vh.context.work((() => Yh && Yh() || Date.now() > kh), xh + (Oh ? 0 : 1e5));
          this.chunkBudget -= Date.now() - bh, (vh || this.chunkBudget <= 0) && (Vh.context.takeTree(), this.view.dispatch({
            effects: Wh.setState.of(new Ch(Vh.context))
          })), this.chunkBudget > 0 && (!vh || Oh) && this.scheduleWork(), this.checkAsyncSchedule(Vh.context)
        }
        checkAsyncSchedule(hh) {
          hh.scheduleOn && (this.workScheduled++, hh.scheduleOn.then((() => this.scheduleWork())).catch((hh => (0, Oh.X)(this.view.state, hh))).then((() => this.workScheduled--)), hh.scheduleOn = null)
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
      Lh = kh.m.define({
        combine: hh => hh.length ? hh[0] : null,
        enables: hh => [Wh.state, Qh, Oh.j.contentAttributes.compute([hh], (bh => {
          let Bh = bh.facet(hh);
          return Bh && Bh.name ? {
            "data-language": Bh.name
          } : {}
        }))]
      });
    class ph {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = hh, this.support = bh, this.extension = [hh, bh]
      }
    }
    const dh = kh.m.define(),
      Ih = kh.m.define({
        combine: hh => {
          if (!hh.length) return "  ";
          let bh = hh[0];
          if (!bh || /\S/.test(bh) || Array.from(bh).some((hh => hh != bh[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(hh[0]));
          return bh
        }
      });

    function Jh(hh) {
      let bh = hh.facet(Ih);
      return 9 == bh.charCodeAt(0) ? hh.tabSize * bh.length : bh.length
    }

    function Sh(hh, bh) {
      let Bh = "",
        xh = hh.tabSize,
        Vh = hh.facet(Ih)[0];
      if ("\t" == Vh) {
        for (; bh >= xh;) Bh += "\t", bh -= xh;
        Vh = " "
      }
      for (let kh = 0; kh < bh; kh++) Bh += Vh;
      return Bh
    }

    function ah(hh, bh) {
      hh instanceof kh.k && (hh = new Nh(hh));
      for (let xh of hh.state.facet(dh)) {
        let Bh = xh(hh, bh);
        if (void 0 !== Bh) return Bh
      }
      let Bh = th(hh.state);
      return Bh.length >= bh ? function(hh, bh, Bh) {
        let xh = bh.resolveStack(Bh),
          Vh = bh.resolveInner(Bh, -1).resolve(Bh, 0).enterUnfinishedNodesBefore(Bh);
        if (Vh != xh.node) {
          let hh = [];
          for (let bh = Vh; bh && !(bh.from < xh.node.from || bh.to > xh.node.to || bh.from == xh.node.from && bh.type == xh.node.type); bh = bh.parent) hh.push(bh);
          for (let bh = hh.length - 1; bh >= 0; bh--) xh = {
            node: hh[bh],
            next: xh
          }
        }
        return Fh(xh, hh, Bh)
      }(hh, Bh, bh) : null
    }
    class Nh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = hh, this.options = bh, this.unit = Jh(hh)
      }
      lineAt(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Bh = this.state.doc.lineAt(hh),
          {
            simulateBreak: xh,
            simulateDoubleBreak: Vh
          } = this.options;
        return null != xh && xh >= Bh.from && xh <= Bh.to ? Vh && xh == hh ? {
          text: "",
          from: hh
        } : (bh < 0 ? xh < hh : xh <= hh) ? {
          text: Bh.text.slice(xh - Bh.from),
          from: xh
        } : {
          text: Bh.text.slice(0, xh - Bh.from),
          from: Bh.from
        } : Bh
      }
      textAfterPos(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && hh == this.options.simulateBreak) return "";
        let {
          text: Bh,
          from: xh
        } = this.lineAt(hh, bh);
        return Bh.slice(hh - xh, Math.min(Bh.length, hh + 100 - xh))
      }
      column(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Bh,
            from: xh
          } = this.lineAt(hh, bh),
          Vh = this.countColumn(Bh, hh - xh),
          kh = this.options.overrideIndentation ? this.options.overrideIndentation(xh) : -1;
        return kh > -1 && (Vh += kh - this.countColumn(Bh, Bh.search(/\S|$/))), Vh
      }
      countColumn(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh.length;
        return (0, kh.Q)(hh, this.state.tabSize, bh)
      }
      lineIndent(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: Bh,
            from: xh
          } = this.lineAt(hh, bh),
          Vh = this.options.overrideIndentation;
        if (Vh) {
          let hh = Vh(xh);
          if (hh > -1) return hh
        }
        return this.countColumn(Bh, Bh.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const gh = new Vh.e;

    function Fh(hh, bh, Bh) {
      for (let xh = hh; xh; xh = xh.next) {
        let hh = sh(xh.node);
        if (hh) return hh(zh.create(bh, Bh, xh))
      }
      return 0
    }

    function sh(hh) {
      let bh = hh.type.prop(gh);
      if (bh) return bh;
      let Bh, xh = hh.firstChild;
      if (xh && (Bh = xh.type.prop(Vh.e.closedBy))) {
        let bh = hh.lastChild,
          xh = bh && Bh.indexOf(bh.name) > -1;
        return hh => jh(hh, !0, 1, void 0, xh && ! function(hh) {
          return hh.pos == hh.options.simulateBreak && hh.options.simulateDoubleBreak
        }(hh) ? bh.from : void 0)
      }
      return null == hh.parent ? qh : null
    }

    function qh() {
      return 0
    }
    class zh extends Nh {
      constructor(hh, bh, Bh) {
        super(hh.state, hh.options), this.base = hh, this.pos = bh, this.context = Bh
      }
      get node() {
        return this.context.node
      }
      static create(hh, bh, Bh) {
        return new zh(hh, bh, Bh)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(hh) {
        let bh = this.state.doc.lineAt(hh.from);
        for (;;) {
          let Bh = hh.resolve(bh.from);
          for (; Bh.parent && Bh.parent.from == Bh.from;) Bh = Bh.parent;
          if (ch(Bh, hh)) break;
          bh = this.state.doc.lineAt(Bh.from)
        }
        return this.lineIndent(bh.from)
      }
      continue () {
        return Fh(this.context.next, this.base, this.pos)
      }
    }

    function ch(hh, bh) {
      for (let Bh = bh; Bh; Bh = Bh.parent)
        if (hh == Bh) return !0;
      return !1
    }

    function Dh(hh) {
      let {
        closing: bh,
        align: Bh = !0,
        units: xh = 1
      } = hh;
      return hh => jh(hh, Bh, xh, bh)
    }

    function jh(hh, bh, Bh, xh, Vh) {
      let kh = hh.textAfter,
        Oh = kh.match(/^\s*/)[0].length,
        vh = xh && kh.slice(Oh, Oh + xh.length) == xh || Vh == hh.pos + Oh,
        Zh = bh ? function(hh) {
          let bh = hh.node,
            Bh = bh.childAfter(bh.from),
            xh = bh.lastChild;
          if (!Bh) return null;
          let Vh = hh.options.simulateBreak,
            kh = hh.state.doc.lineAt(Bh.from),
            Oh = null == Vh || Vh <= kh.from ? kh.to : Math.min(kh.to, Vh);
          for (let vh = Bh.to;;) {
            let hh = bh.childAfter(vh);
            if (!hh || hh == xh) return null;
            if (!hh.type.isSkipped) {
              if (hh.from >= Oh) return null;
              let bh = /^ */.exec(kh.text.slice(Bh.to - kh.from))[0].length;
              return {
                from: Bh.from,
                to: Bh.to + bh
              }
            }
            vh = hh.to
          }
        }(hh) : null;
      return Zh ? vh ? hh.column(Zh.from) : hh.column(Zh.to) : hh.baseIndent + (vh ? 0 : hh.unit * Bh)
    }
    const eh = hh => hh.baseIndent;

    function Gh() {
      let {
        except: hh,
        units: bh = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Bh => {
        let xh = hh && hh.test(Bh.textAfter);
        return Bh.baseIndent + (xh ? 0 : bh * Bh.unit)
      }
    }
    const yh = 200;

    function Ph() {
      return kh.k.transactionFilter.of((hh => {
        if (!hh.docChanged || !hh.isUserEvent("input.type") && !hh.isUserEvent("input.complete")) return hh;
        let bh = hh.startState.languageDataAt("indentOnInput", hh.startState.selection.main.head);
        if (!bh.length) return hh;
        let Bh = hh.newDoc,
          {
            head: xh
          } = hh.newSelection.main,
          Vh = Bh.lineAt(xh);
        if (xh > Vh.from + yh) return hh;
        let kh = Bh.sliceString(Vh.from, xh);
        if (!bh.some((hh => hh.test(kh)))) return hh;
        let {
          state: Oh
        } = hh, vh = -1, Zh = [];
        for (let {
            head: Rh
          }
          of Oh.selection.eW) {
          let hh = Oh.doc.lineAt(Rh);
          if (hh.from == vh) continue;
          vh = hh.from;
          let bh = ah(Oh, hh.from);
          if (null == bh) continue;
          let Bh = /^\s*/.exec(hh.text)[0],
            xh = Sh(Oh, bh);
          Bh != xh && Zh.push({
            from: hh.from,
            to: hh.from + Bh.length,
            insert: xh
          })
        }
        return Zh.length ? [hh, {
          changes: Zh,
          sequential: !0
        }] : hh
      }))
    }
    const rh = kh.m.define(),
      Uh = new Vh.e;

    function Ah(hh) {
      let bh = hh.firstChild,
        Bh = hh.lastChild;
      return bh && bh.to < Bh.from ? {
        from: bh.to,
        to: Bh.type.isError ? hh.to : Bh.from
      } : null
    }

    function Mh(hh) {
      let bh = hh.lastChild;
      return bh && bh.to == hh.to && bh.type.isError
    }

    function Eh(hh, bh, Bh) {
      for (let xh of hh.facet(rh)) {
        let Vh = xh(hh, bh, Bh);
        if (Vh) return Vh
      }
      return function(hh, bh, Bh) {
        let xh = th(hh);
        if (xh.length < Bh) return null;
        let Vh = null;
        for (let kh = xh.resolveStack(Bh, 1); kh; kh = kh.next) {
          let Oh = kh.node;
          if (Oh.to <= Bh || Oh.from > Bh) continue;
          if (Vh && Oh.from < bh) break;
          let vh = Oh.type.prop(Uh);
          if (vh && (Oh.to < xh.length - 50 || xh.length == hh.doc.length || !Mh(Oh))) {
            let xh = vh(Oh, hh);
            xh && xh.from <= Bh && xh.from >= bh && xh.to > Bh && (Vh = xh)
          }
        }
        return Vh
      }(hh, bh, Bh)
    }

    function uh(hh, bh) {
      let Bh = bh.mapPos(hh.from, 1),
        xh = bh.mapPos(hh.to, -1);
      return Bh >= xh ? void 0 : {
        from: Bh,
        to: xh
      }
    }
    const hb = kh.z.define({
        map: uh
      }),
      bb = kh.z.define({
        map: uh
      });

    function Bb(hh) {
      let bh = [];
      for (let {
          head: Bh
        }
        of hh.state.selection.eW) bh.some((hh => hh.from <= Bh && hh.to >= Bh)) || bh.push(hh.lineBlockAt(Bh));
      return bh
    }
    const xb = kh.B.define({
      create: () => Oh.e.none,
      update(hh, bh) {
        bh.isUserEvent("delete") && bh.changes.iterChangedRanges(((bh, Bh) => hh = Vb(hh, bh, Bh))), hh = hh.map(bh.changes);
        for (let Bh of bh.effects)
          if (Bh.is(hb) && !Ob(hh, Bh.value.from, Bh.value.to)) {
            let {
              preparePlaceholder: xh
            } = bh.state.facet(ob), Vh = xh ? Oh.e.replace({
              widget: new tb(xh(bh.state, Bh.value))
            }) : Hb;
            hh = hh.update({
              add: [Vh.range(Bh.value.from, Bh.value.to)]
            })
          } else Bh.is(bb) && (hh = hh.update({
            filter: (hh, bh) => Bh.value.from != hh || Bh.value.to != bh,
            filterFrom: Bh.value.from,
            filterTo: Bh.value.to
          }));
        return bh.selection && (hh = Vb(hh, bh.selection.main.head)), hh
      },
      provide: hh => Oh.j.Cb.from(hh),
      toJSON(hh, bh) {
        let Bh = [];
        return hh.between(0, bh.doc.length, ((hh, bh) => {
          Bh.push(hh, bh)
        })), Bh
      },
      fromJSON(hh) {
        if (!Array.isArray(hh) || hh.length % 2) throw new RangeError("Invalid JSON for fold state");
        let bh = [];
        for (let Bh = 0; Bh < hh.length;) {
          let xh = hh[Bh++],
            Vh = hh[Bh++];
          if ("number" != typeof xh || "number" != typeof Vh) throw new RangeError("Invalid JSON for fold state");
          bh.push(Hb.range(xh, Vh))
        }
        return Oh.e.set(bh, !0)
      }
    });

    function Vb(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh,
        xh = !1;
      return hh.between(bh, Bh, ((hh, Vh) => {
        hh < Bh && Vh > bh && (xh = !0)
      })), xh ? hh.update({
        filterFrom: bh,
        filterTo: Bh,
        filter: (hh, xh) => hh >= Bh || xh <= bh
      }) : hh
    }

    function kb(hh, bh, Bh) {
      var xh;
      let Vh = null;
      return null === (xh = hh.field(xb, !1)) || void 0 === xh || xh.between(bh, Bh, ((hh, bh) => {
        (!Vh || Vh.from > hh) && (Vh = {
          from: hh,
          to: bh
        })
      })), Vh
    }

    function Ob(hh, bh, Bh) {
      let xh = !1;
      return hh.between(bh, bh, ((hh, Vh) => {
        hh == bh && Vh == Bh && (xh = !0)
      })), xh
    }

    function vb(hh, bh) {
      return hh.field(xb, !1) ? bh : bh.concat(kh.z.appendConfig.of(Wb()))
    }

    function Zb(hh, bh) {
      let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        xh = hh.state.doc.lineAt(bh.from).number,
        Vh = hh.state.doc.lineAt(bh.to).number;
      return Oh.j.announce.of(`${hh.state.phrase(Bh?"Folded lines":"Unfolded lines")} ${xh} ${hh.state.phrase("to")} ${Vh}.`)
    }
    const Rb = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: hh => {
          for (let bh of Bb(hh)) {
            let Bh = Eh(hh.state, bh.from, bh.to);
            if (Bh) return hh.dispatch({
              effects: vb(hh.state, [hb.of(Bh), Zb(hh, Bh)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: hh => {
          if (!hh.state.field(xb, !1)) return !1;
          let bh = [];
          for (let Bh of Bb(hh)) {
            let xh = kb(hh.state, Bh.from, Bh.to);
            xh && bh.push(bb.of(xh), Zb(hh, xh, !1))
          }
          return bh.length && hh.dispatch({
            effects: bh
          }), bh.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: hh => {
          let {
            state: bh
          } = hh, Bh = [];
          for (let xh = 0; xh < bh.doc.length;) {
            let Vh = hh.lineBlockAt(xh),
              kh = Eh(bh, Vh.from, Vh.to);
            kh && Bh.push(hb.of(kh)), xh = (kh ? hh.lineBlockAt(kh.to) : Vh).to + 1
          }
          return Bh.length && hh.dispatch({
            effects: vb(hh.state, Bh)
          }), !!Bh.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: hh => {
          let bh = hh.state.field(xb, !1);
          if (!bh || !bh.size) return !1;
          let Bh = [];
          return bh.between(0, hh.state.doc.length, ((hh, bh) => {
            Bh.push(bb.of({
              from: hh,
              to: bh
            }))
          })), hh.dispatch({
            effects: Bh
          }), !0
        }
      }],
      nb = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      ob = kh.m.define({
        combine: hh => (0, kh.N)(hh, nb)
      });

    function Wb(hh) {
      let bh = [xb, mb];
      return hh && bh.push(ob.of(hh)), bh
    }

    function Tb(hh, bh) {
      let {
        state: Bh
      } = hh, xh = Bh.facet(ob), Vh = bh => {
        let Bh = hh.lineBlockAt(hh.posAtDOM(bh.target)),
          xh = kb(hh.state, Bh.from, Bh.to);
        xh && hh.dispatch({
          effects: bb.of(xh)
        }), bh.preventDefault()
      };
      if (xh.placeholderDOM) return xh.placeholderDOM(hh, Vh, bh);
      let kh = document.createElement("span");
      return kh.textContent = xh.placeholderText, kh.setAttribute("aria-label", Bh.phrase("folded code")), kh.title = Bh.phrase("unfold"), kh.className = "cm-foldPlaceholder", kh.onclick = Vh, kh
    }
    const Hb = Oh.e.replace({
      widget: new class extends Oh.t {
        toDOM(hh) {
          return Tb(hh, null)
        }
      }
    });
    class tb extends Oh.t {
      constructor(hh) {
        super(), this.value = hh
      }
      eq(hh) {
        return this.value == hh.value
      }
      toDOM(hh) {
        return Tb(hh, this.value)
      }
    }
    const fb = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class Xb extends Oh.n {
      constructor(hh, bh) {
        super(), this.config = hh, this.open = bh
      }
      eq(hh) {
        return this.config == hh.config && this.open == hh.open
      }
      toDOM(hh) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let bh = document.createElement("span");
        return bh.textContent = this.open ? this.config.openText : this.config.closedText, bh.title = hh.state.phrase(this.open ? "Fold line" : "Unfold line"), bh
      }
    }

    function Kb() {
      let hh = {
          ...fb,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        bh = new Xb(hh, !0),
        Bh = new Xb(hh, !1),
        xh = Oh.r.fromClass(class {
          constructor(hh) {
            this.from = hh.viewport.from, this.markers = this.buildMarkers(hh)
          }
          update(bh) {
            (bh.docChanged || bh.viewportChanged || bh.startState.facet(Lh) != bh.state.facet(Lh) || bh.startState.field(xb, !1) != bh.state.field(xb, !1) || th(bh.startState) != th(bh.state) || hh.foldingChanged(bh)) && (this.markers = this.buildMarkers(bh.view))
          }
          buildMarkers(hh) {
            let xh = new kh.s;
            for (let Vh of hh.viewportLineBlocks) {
              let kh = kb(hh.state, Vh.from, Vh.to) ? Bh : Eh(hh.state, Vh.from, Vh.to) ? bh : null;
              kh && xh.add(Vh.from, Vh.from, kh)
            }
            return xh.finish()
          }
        }),
        {
          domEventHandlers: Vh
        } = hh;
      return [xh, (0, Oh.H)({
        class: "cm-foldGutter",
        markers(hh) {
          var bh;
          return (null === (bh = hh.plugin(xh)) || void 0 === bh ? void 0 : bh.markers) || kh.t.empty
        },
        initialSpacer: () => new Xb(hh, !1),
        domEventHandlers: {
          ...Vh,
          click: (hh, bh, Bh) => {
            if (Vh.click && Vh.click(hh, bh, Bh)) return !0;
            let xh = kb(hh.state, bh.from, bh.to);
            if (xh) return hh.dispatch({
              effects: bb.of(xh)
            }), !0;
            let kh = Eh(hh.state, bh.from, bh.to);
            return !!kh && (hh.dispatch({
              effects: hb.of(kh)
            }), !0)
          }
        }
      }), Wb()]
    }
    const mb = Oh.j.baseTheme({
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
    class wb {
      constructor(hh, bh) {
        let Bh;

        function xh(hh) {
          let bh = Zh.c.newName();
          return (Bh || (Bh = Object.create(null)))["." + bh] = hh, bh
        }
        this.specs = hh;
        const Vh = "string" == typeof bh.all ? bh.all : bh.all ? xh(bh.all) : void 0,
          kh = bh.scope;
        this.scope = kh instanceof Wh ? hh => hh.prop(Rh) == kh.data : kh ? hh => hh == kh : void 0, this.style = (0, vh.h)(hh.map((hh => ({
          tag: hh.tag,
          class: hh.class || xh(Object.assign({}, hh, {
            tag: null
          }))
        }))), {
          all: Vh
        }).style, this.module = Bh ? new Zh.c(Bh) : null, this.themeType = bh.themeType
      }
      static define(hh, bh) {
        return new wb(hh, bh || {})
      }
    }
    const lb = kh.m.define(),
      Cb = kh.m.define({
        combine: hh => hh.length ? [hh[0]] : null
      });

    function ib(hh) {
      let bh = hh.facet(lb);
      return bh.length ? bh : hh.facet(Cb)
    }

    function Yb(hh, bh) {
      let Bh, xh = [Lb];
      return hh instanceof wb && (hh.module && xh.push(Oh.j.styleModule.of(hh.module)), Bh = hh.themeType), (null === bh || void 0 === bh ? void 0 : bh.fallback) ? xh.push(Cb.of(hh)) : Bh ? xh.push(lb.computeN([Oh.j.darkTheme], (bh => bh.facet(Oh.j.darkTheme) == ("dark" == Bh) ? [hh] : []))) : xh.push(lb.of(hh)), xh
    }
    class Qb {
      constructor(hh) {
        this.markCache = Object.create(null), this.tree = th(hh.state), this.Cb = this.buildDeco(hh, ib(hh.state)), this.decoratedTo = hh.viewport.to
      }
      update(hh) {
        let bh = th(hh.state),
          Bh = ib(hh.state),
          xh = Bh != ib(hh.startState),
          {
            viewport: Vh
          } = hh.view,
          kh = hh.changes.mapPos(this.decoratedTo, 1);
        bh.length < Vh.to && !xh && bh.type == this.tree.type && kh >= Vh.to ? (this.Cb = this.Cb.map(hh.changes), this.decoratedTo = kh) : (bh != this.tree || hh.viewportChanged || xh) && (this.tree = bh, this.Cb = this.buildDeco(hh.view, Bh), this.decoratedTo = Vh.to)
      }
      buildDeco(hh, bh) {
        if (!bh || !this.tree.length) return Oh.e.none;
        let Bh = new kh.s;
        for (let {
            from: xh,
            to: Vh
          }
          of hh.HBh)(0, vh.d)(this.tree, bh, ((hh, bh, xh) => {
          Bh.add(hh, bh, this.markCache[xh] || (this.markCache[xh] = Oh.e.mark({
            class: xh
          })))
        }), xh, Vh);
        return Bh.finish()
      }
    }
    const Lb = kh.q.high(Oh.r.fromClass(Qb, {
        Cb: hh => hh.Cb
      })),
      pb = wb.define([{
        tag: vh.k.meta,
        color: "#404740"
      }, {
        tag: vh.k.link,
        textDecoration: "underline"
      }, {
        tag: vh.k.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: vh.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: vh.k.strong,
        fontWeight: "bold"
      }, {
        tag: vh.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: vh.k.keyword,
        color: "#708"
      }, {
        tag: [vh.k.atom, vh.k.bool, vh.k.url, vh.k.contentSeparator, vh.k.labelName],
        color: "#219"
      }, {
        tag: [vh.k.literal, vh.k.inserted],
        color: "#164"
      }, {
        tag: [vh.k.string, vh.k.deleted],
        color: "#a11"
      }, {
        tag: [vh.k.regexp, vh.k.escape, vh.k.special(vh.k.string)],
        color: "#e40"
      }, {
        tag: vh.k.definition(vh.k.variableName),
        color: "#00f"
      }, {
        tag: vh.k.local(vh.k.variableName),
        color: "#30a"
      }, {
        tag: [vh.k.typeName, vh.k.namespace],
        color: "#085"
      }, {
        tag: vh.k.className,
        color: "#167"
      }, {
        tag: [vh.k.special(vh.k.variableName), vh.k.macroName],
        color: "#256"
      }, {
        tag: vh.k.definition(vh.k.propertyName),
        color: "#00c"
      }, {
        tag: vh.k.comment,
        color: "#940"
      }, {
        tag: vh.k.invalid,
        color: "#f00"
      }]),
      db = Oh.j.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      Ib = 1e4,
      Jb = "()[]{}",
      Sb = kh.m.define({
        combine: hh => (0, kh.N)(hh, {
          afterCursor: !0,
          brackets: Jb,
          maxScanDistance: Ib,
          renderMatch: gb
        })
      }),
      ab = Oh.e.mark({
        class: "cm-matchingBracket"
      }),
      Nb = Oh.e.mark({
        class: "cm-nonmatchingBracket"
      });

    function gb(hh) {
      let bh = [],
        Bh = hh.matched ? ab : Nb;
      return bh.push(Bh.range(hh.start.from, hh.start.to)), hh.end && bh.push(Bh.range(hh.end.from, hh.end.to)), bh
    }

    function Fb(hh) {
      let bh = [],
        Bh = hh.facet(Sb);
      for (let xh of hh.selection.eW) {
        if (!xh.empty) continue;
        let Vh = jb(hh, xh.head, -1, Bh) || xh.head > 0 && jb(hh, xh.head - 1, 1, Bh) || Bh.afterCursor && (jb(hh, xh.head, 1, Bh) || xh.head < hh.doc.length && jb(hh, xh.head + 1, -1, Bh));
        Vh && (bh = bh.concat(Bh.renderMatch(Vh, hh)))
      }
      return Oh.e.set(bh, !0)
    }
    const sb = [Oh.r.fromClass(class {
      constructor(hh) {
        this.paused = !1, this.Cb = Fb(hh.state)
      }
      update(hh) {
        (hh.docChanged || hh.selectionSet || this.paused) && (hh.view.composing ? (this.Cb = this.Cb.map(hh.changes), this.paused = !0) : (this.Cb = Fb(hh.state), this.paused = !1))
      }
    }, {
      Cb: hh => hh.Cb
    }), db];

    function qb() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Sb.of(hh), sb]
    }
    const zb = new Vh.e;

    function cb(hh, bh, Bh) {
      let xh = hh.prop(bh < 0 ? Vh.e.openedBy : Vh.e.closedBy);
      if (xh) return xh;
      if (1 == hh.name.length) {
        let xh = Bh.indexOf(hh.name);
        if (xh > -1 && xh % 2 == (bh < 0 ? 1 : 0)) return [Bh[xh + bh]]
      }
      return null
    }

    function Db(hh) {
      let bh = hh.type.prop(zb);
      return bh ? bh(hh.node) : hh
    }

    function jb(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        Vh = xh.maxScanDistance || Ib,
        kh = xh.brackets || Jb,
        Oh = th(hh),
        vh = Oh.resolveInner(bh, Bh);
      for (let Zh = vh; Zh; Zh = Zh.parent) {
        let xh = cb(Zh.type, Bh, kh);
        if (xh && Zh.from < Zh.to) {
          let Vh = Db(Zh);
          if (Vh && (Bh > 0 ? bh >= Vh.from && bh < Vh.to : bh > Vh.from && bh <= Vh.to)) return eb(hh, bh, Bh, Zh, Vh, xh, kh)
        }
      }
      return function(hh, bh, Bh, xh, Vh, kh, Oh) {
        if (Bh < 0 ? !bh : bh == hh.doc.length) return null;
        let vh = Bh < 0 ? hh.sliceDoc(bh - 1, bh) : hh.sliceDoc(bh, bh + 1),
          Zh = Oh.indexOf(vh);
        if (Zh < 0 || Zh % 2 == 0 != Bh > 0) return null;
        let Rh = {
            from: Bh < 0 ? bh - 1 : bh,
            to: Bh > 0 ? bh + 1 : bh
          },
          nh = hh.doc.iterRange(bh, Bh > 0 ? hh.doc.length : 0),
          oh = 0;
        for (let Wh = 0; !nh.next().done && Wh <= kh;) {
          let hh = nh.value;
          Bh < 0 && (Wh += hh.length);
          let kh = bh + Wh * Bh;
          for (let bh = Bh > 0 ? 0 : hh.length - 1, vh = Bh > 0 ? hh.length : -1; bh != vh; bh += Bh) {
            let vh = Oh.indexOf(hh[bh]);
            if (!(vh < 0 || xh.resolveInner(kh + bh, 1).type != Vh))
              if (vh % 2 == 0 == Bh > 0) oh++;
              else {
                if (1 == oh) return {
                  start: Rh,
                  end: {
                    from: kh + bh,
                    to: kh + bh + 1
                  },
                  matched: vh >> 1 == Zh >> 1
                };
                oh--
              }
          }
          Bh > 0 && (Wh += hh.length)
        }
        return nh.done ? {
          start: Rh,
          matched: !1
        } : null
      }(hh, bh, Bh, Oh, vh.type, Vh, kh)
    }

    function eb(hh, bh, Bh, xh, Vh, kh, Oh) {
      let vh = xh.parent,
        Zh = {
          from: Vh.from,
          to: Vh.to
        },
        Rh = 0,
        nh = null === vh || void 0 === vh ? void 0 : vh.cursor();
      if (nh && (Bh < 0 ? nh.childBefore(xh.from) : nh.childAfter(xh.to)))
        do {
          if (Bh < 0 ? nh.to <= xh.from : nh.from >= xh.to) {
            if (0 == Rh && kh.indexOf(nh.type.name) > -1 && nh.from < nh.to) {
              let hh = Db(nh);
              return {
                start: Zh,
                end: hh ? {
                  from: hh.from,
                  to: hh.to
                } : void 0,
                matched: !0
              }
            }
            if (cb(nh.type, Bh, Oh)) Rh++;
            else if (cb(nh.type, -Bh, Oh)) {
              if (0 == Rh) {
                let hh = Db(nh);
                return {
                  start: Zh,
                  end: hh && hh.from < hh.to ? {
                    from: hh.from,
                    to: hh.to
                  } : void 0,
                  matched: !1
                }
              }
              Rh--
            }
          }
        } while (Bh < 0 ? nh.prevSibling() : nh.nextSibling());
      return {
        start: Zh,
        matched: !1
      }
    }
    const Gb = Object.create(null),
      yb = [Vh.m.none],
      Pb = [],
      rb = Object.create(null),
      Ub = Object.create(null);
    for (let [Eb, ub] of [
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
      ]) Ub[Eb] = Mb(Gb, ub);

    function Ab(hh, bh) {
      Pb.indexOf(hh) > -1 || (Pb.push(hh), console.warn(bh))
    }

    function Mb(hh, bh) {
      let Bh = [];
      for (let Vh of bh.split(" ")) {
        let bh = [];
        for (let Bh of Vh.split(".")) {
          let xh = hh[Bh] || vh.k[Bh];
          xh ? "function" == typeof xh ? bh.length ? bh = bh.map(xh) : Ab(Bh, `Modifier ${Bh} used at start of tag`) : bh.length ? Ab(Bh, `Tag ${Bh} used as modifier`) : bh = Array.isArray(xh) ? xh : [xh] : Ab(Bh, `Unknown highlighting tag ${Bh}`)
        }
        for (let hh of bh) Bh.push(hh)
      }
      if (!Bh.length) return 0;
      let xh = bh.replace(/ /g, "_"),
        kh = xh + " " + Bh.map((hh => hh.id)),
        Oh = rb[kh];
      if (Oh) return Oh.id;
      let Zh = rb[kh] = Vh.m.define({
        id: yb.length,
        name: xh,
        props: [(0, vh.e)({
          [xh]: Bh
        })]
      });
      return yb.push(Zh), Zh.id
    }
    Oh.h.RTL, Oh.h.LTR
  },
  55297: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => mh,
      g: () => ih
    });
    var xh = Bh(55253),
      Vh = Bh(55245),
      kh = Bh(55266);
    class Oh {
      constructor(hh, bh, Bh) {
        this.from = hh, this.to = bh, this.diagnostic = Bh
      }
    }
    class vh {
      constructor(hh, bh, Bh) {
        this.diagnostics = hh, this.panel = bh, this.selected = Bh
      }
      static init(hh, bh, Bh) {
        let kh = Bh.facet(lh).markerFilter;
        kh && (hh = kh(hh, Bh));
        let Oh = hh.slice().sort(((hh, bh) => hh.from - bh.from || hh.to - bh.to)),
          Rh = new Vh.s,
          nh = [],
          oh = 0,
          Wh = Bh.doc.iter(),
          Th = 0,
          Hh = Bh.doc.length;
        for (let Vh = 0;;) {
          let hh, bh, Bh = Vh == Oh.length ? null : Oh[Vh];
          if (!Bh && !nh.length) break;
          if (nh.length) hh = oh, bh = nh.reduce(((hh, bh) => Math.min(hh, bh.to)), Bh && Bh.from > hh ? Bh.from : 1e8);
          else {
            if (hh = Bh.from, hh > Hh) break;
            bh = Bh.to, nh.push(Bh), Vh++
          }
          for (; Vh < Oh.length;) {
            let Bh = Oh[Vh];
            if (Bh.from != hh || !(Bh.to > Bh.from || Bh.to == hh)) {
              bh = Math.min(Bh.from, bh);
              break
            }
            nh.push(Bh), Vh++, bh = Math.min(Bh.to, bh)
          }
          bh = Math.min(bh, Hh);
          let kh = !1;
          if (nh.some((Bh => Bh.from == hh && (Bh.to == bh || bh == Hh))) && (kh = hh == bh, !kh && bh - hh < 10)) {
            let Bh = hh - (Th + Wh.value.length);
            Bh > 0 && (Wh.next(Bh), Th = hh);
            for (let xh = hh;;) {
              if (xh >= bh) {
                kh = !0;
                break
              }
              if (!Wh.lineBreak && Th + Wh.value.length > xh) break;
              xh = Th + Wh.value.length, Th += Wh.value.length, Wh.next()
            }
          }
          let vh = Nh(nh);
          if (kh) Rh.add(hh, hh, xh.e.widget({
            widget: new Lh(vh),
            diagnostics: nh.slice()
          }));
          else {
            let Bh = nh.reduce(((hh, bh) => bh.markClass ? hh + " " + bh.markClass : hh), "");
            Rh.add(hh, bh, xh.e.mark({
              class: "cm-lintRange cm-lintRange-" + vh + Bh,
              diagnostics: nh.slice(),
              inclusiveEnd: nh.some((hh => hh.to > bh))
            }))
          }
          if (oh = bh, oh == Hh) break;
          for (let xh = 0; xh < nh.length; xh++) nh[xh].to <= oh && nh.splice(xh--, 1)
        }
        let th = Rh.finish();
        return new vh(th, bh, Zh(th))
      }
    }

    function Zh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        xh = null;
      return hh.between(Bh, 1e9, ((hh, Bh, Vh) => {
        let {
          spec: kh
        } = Vh;
        if (!(bh && kh.diagnostics.indexOf(bh) < 0))
          if (xh) {
            if (kh.diagnostics.indexOf(xh.diagnostic) < 0) return !1;
            xh = new Oh(xh.from, Bh, xh.diagnostic)
          } else xh = new Oh(hh, Bh, bh || kh.diagnostics[0])
      })), xh
    }

    function Rh(hh, bh) {
      let Bh = bh.pos,
        xh = bh.end || Bh,
        Vh = hh.state.facet(lh).hideOn(hh, Bh, xh);
      if (null != Vh) return Vh;
      let kh = hh.startState.doc.lineAt(bh.pos);
      return !(!hh.effects.some((hh => hh.is(oh))) && !hh.changes.touchesRange(kh.from, Math.max(kh.to, xh)))
    }

    function nh(hh, bh) {
      return hh.field(Hh, !1) ? bh : bh.concat(Vh.z.appendConfig.of(gh))
    }
    const oh = Vh.z.define(),
      Wh = Vh.z.define(),
      Th = Vh.z.define(),
      Hh = Vh.B.define({
        create: () => new vh(xh.e.none, null, null),
        update(hh, bh) {
          if (bh.docChanged && hh.diagnostics.size) {
            let Bh = hh.diagnostics.map(bh.changes),
              xh = null,
              Vh = hh.panel;
            if (hh.selected) {
              let Vh = bh.changes.mapPos(hh.selected.from, 1);
              xh = Zh(Bh, hh.selected.diagnostic, Vh) || Zh(Bh, null, Vh)
            }!Bh.size && Vh && bh.state.facet(lh).autoPanel && (Vh = null), hh = new vh(Bh, Vh, xh)
          }
          for (let Bh of bh.effects)
            if (Bh.is(oh)) {
              let xh = bh.state.facet(lh).autoPanel ? Bh.value.length ? dh.open : null : hh.panel;
              hh = vh.init(Bh.value, xh, bh.state)
            } else Bh.is(Wh) ? hh = new vh(hh.diagnostics, Bh.value ? dh.open : null, hh.selected) : Bh.is(Th) && (hh = new vh(hh.diagnostics, hh.panel, Bh.value));
          return hh
        },
        provide: hh => [xh.lb.from(hh, (hh => hh.panel)), xh.j.Cb.from(hh, (hh => hh.diagnostics))]
      });
    const th = xh.e.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function fh(hh, bh, Bh) {
      let xh, {
          diagnostics: Vh
        } = hh.state.field(Hh),
        kh = -1,
        Oh = -1;
      Vh.between(bh - (Bh < 0 ? 1 : 0), bh + (Bh > 0 ? 1 : 0), ((hh, Vh, vh) => {
        let {
          spec: Zh
        } = vh;
        if (bh >= hh && bh <= Vh && (hh == Vh || (bh > hh || Bh > 0) && (bh < Vh || Bh < 0))) return xh = Zh.diagnostics, kh = hh, Oh = Vh, !1
      }));
      let vh = hh.state.facet(lh).tooltipFilter;
      return xh && vh && (xh = vh(xh, hh.state)), xh ? {
        pos: kh,
        end: Oh,
        above: hh.state.doc.lineAt(kh).to < Oh,
        create: () => ({
          dom: Xh(hh, xh)
        })
      } : null
    }

    function Xh(hh, bh) {
      return (0, kh.b)("ul", {
        class: "cm-tooltip-lint"
      }, bh.map((bh => Qh(hh, bh, !1))))
    }
    const Kh = hh => {
        let bh = hh.state.field(Hh, !1);
        return !(!bh || !bh.panel) && (hh.dispatch({
          effects: Wh.of(!1)
        }), !0)
      },
      mh = [{
        key: "Mod-Shift-m",
        run: hh => {
          let bh = hh.state.field(Hh, !1);
          bh && bh.panel || hh.dispatch({
            effects: nh(hh.state, [Wh.of(!0)])
          });
          let Bh = (0, xh.E)(hh, dh.open);
          return Bh && Bh.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: hh => {
          let bh = hh.state.field(Hh, !1);
          if (!bh) return !1;
          let Bh = hh.state.selection.main,
            xh = Zh(bh.diagnostics, null, Bh.to + 1);
          return !(!xh && (xh = Zh(bh.diagnostics, null, 0), !xh || xh.from == Bh.from && xh.to == Bh.to)) && (hh.dispatch({
            selection: {
              anchor: xh.from,
              head: xh.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      wh = xh.r.fromClass(class {
        constructor(hh) {
          this.view = hh, this.timeout = -1, this.set = !0;
          let {
            delay: bh
          } = hh.state.facet(lh);
          this.lintTime = Date.now() + bh, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, bh)
        }
        run() {
          clearTimeout(this.timeout);
          let hh = Date.now();
          if (hh < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - hh);
          else {
            this.set = !1;
            let {
              state: hh
            } = this.view, {
              sources: bh
            } = hh.facet(lh);
            bh.length && function(hh, bh, Bh) {
              let xh = [],
                Vh = -1;
              for (let kh of hh) kh.then((Bh => {
                xh.push(Bh), clearTimeout(Vh), xh.length == hh.length ? bh(xh) : Vh = setTimeout((() => bh(xh)), 200)
              }), Bh)
            }(bh.map((hh => Promise.resolve(hh(this.view)))), (bh => {
              this.view.state.doc == hh.doc && this.view.dispatch(function(hh, bh) {
                return {
                  effects: nh(hh, [oh.of(bh)])
                }
              }(this.view.state, bh.reduce(((hh, bh) => hh.concat(bh)))))
            }), (hh => {
              (0, xh.X)(this.view.state, hh)
            }))
          }
        }
        update(hh) {
          let bh = hh.state.facet(lh);
          (hh.docChanged || bh != hh.startState.facet(lh) || bh.needsRefresh && bh.needsRefresh(hh)) && (this.lintTime = Date.now() + bh.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, bh.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const lh = Vh.m.define({
      combine: hh => ({
        sources: hh.map((hh => hh.source)).filter((hh => null != hh)),
        ...(0, Vh.N)(hh.map((hh => hh.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: Ch,
          tooltipFilter: Ch,
          needsRefresh: (hh, bh) => hh ? bh ? Bh => hh(Bh) || bh(Bh) : hh : bh,
          hideOn: (hh, bh) => hh ? bh ? (Bh, xh, Vh) => hh(Bh, xh, Vh) || bh(Bh, xh, Vh) : hh : bh,
          autoPanel: (hh, bh) => hh || bh
        })
      })
    });

    function Ch(hh, bh) {
      return hh ? bh ? (Bh, xh) => bh(hh(Bh, xh), xh) : hh : bh
    }

    function ih(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [lh.of({
        source: hh,
        config: bh
      }), wh, gh]
    }

    function Yh(hh) {
      let bh = [];
      if (hh) hh: for (let {
          name: Bh
        }
        of hh) {
        for (let hh = 0; hh < Bh.length; hh++) {
          let xh = Bh[hh];
          if (/[a-zA-Z]/.test(xh) && !bh.some((hh => hh.toLowerCase() == xh.toLowerCase()))) {
            bh.push(xh);
            continue hh
          }
        }
        bh.push("")
      }
      return bh
    }

    function Qh(hh, bh, Bh) {
      var xh;
      let Vh = Bh ? Yh(bh.actions) : [];
      return (0, kh.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + bh.severity
      }, (0, kh.b)("span", {
        class: "cm-diagnosticText"
      }, bh.renderMessage ? bh.renderMessage(hh) : bh.message), null === (xh = bh.actions) || void 0 === xh ? void 0 : xh.map(((Bh, xh) => {
        let Oh = !1,
          vh = xh => {
            if (xh.preventDefault(), Oh) return;
            Oh = !0;
            let Vh = Zh(hh.state.field(Hh).diagnostics, bh);
            Vh && Bh.apply(hh, Vh.from, Vh.to)
          },
          {
            name: Rh
          } = Bh,
          nh = Vh[xh] ? Rh.indexOf(Vh[xh]) : -1,
          oh = nh < 0 ? Rh : [Rh.slice(0, nh), (0, kh.b)("u", Rh.slice(nh, nh + 1)), Rh.slice(nh + 1)],
          Wh = Bh.markClass ? " " + Bh.markClass : "";
        return (0, kh.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + Wh,
          onclick: vh,
          onmousedown: vh,
          "aria-label": ` Action: ${Rh}${nh<0?"":` (access key "${Vh[xh]})"`}.`
        }, oh)
      })), bh.source && (0, kh.b)("div", {
        class: "cm-diagnosticSource"
      }, bh.source))
    }
    class Lh extends xh.t {
      constructor(hh) {
        super(), this.sev = hh
      }
      eq(hh) {
        return hh.sev == this.sev
      }
      toDOM() {
        return (0, kh.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class ph {
      constructor(hh, bh) {
        this.diagnostic = bh, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = Qh(hh, bh, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class dh {
      constructor(hh) {
        this.view = hh, this.items = [];
        this.list = (0, kh.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: bh => {
            if (!(bh.ctrlKey || bh.altKey || bh.metaKey)) {
              if (27 == bh.keyCode) Kh(this.view), this.view.focus();
              else if (38 == bh.keyCode || 33 == bh.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == bh.keyCode || 34 == bh.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == bh.keyCode) this.moveSelection(0);
              else if (35 == bh.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == bh.keyCode) this.view.focus();
              else {
                if (!(bh.keyCode >= 65 && bh.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: Bh
                  } = this.items[this.selectedIndex], xh = Yh(Bh.actions);
                  for (let Vh = 0; Vh < xh.length; Vh++)
                    if (xh[Vh].toUpperCase().charCodeAt(0) == bh.keyCode) {
                      let bh = Zh(this.view.state.field(Hh).diagnostics, Bh);
                      bh && Bh.actions[Vh].apply(hh, bh.from, bh.to)
                    }
                }
              }
              bh.preventDefault()
            }
          },
          onclick: hh => {
            for (let bh = 0; bh < this.items.length; bh++) this.items[bh].dom.contains(hh.target) && this.moveSelection(bh)
          }
        }), this.dom = (0, kh.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, kh.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => Kh(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let hh = this.view.state.field(Hh).selected;
        if (!hh) return -1;
        for (let bh = 0; bh < this.items.length; bh++)
          if (this.items[bh].diagnostic == hh.diagnostic) return bh;
        return -1
      }
      update() {
        let {
          diagnostics: hh,
          selected: bh
        } = this.view.state.field(Hh), Bh = 0, xh = !1, Vh = null, kh = new Set;
        for (hh.between(0, this.view.state.doc.length, ((hh, Oh, vh) => {
            let {
              spec: Zh
            } = vh;
            for (let Rh of Zh.diagnostics) {
              if (kh.has(Rh)) continue;
              kh.add(Rh);
              let hh, Oh = -1;
              for (let bh = Bh; bh < this.items.length; bh++)
                if (this.items[bh].diagnostic == Rh) {
                  Oh = bh;
                  break
                } Oh < 0 ? (hh = new ph(this.view, Rh), this.items.splice(Bh, 0, hh), xh = !0) : (hh = this.items[Oh], Oh > Bh && (this.items.splice(Bh, Oh - Bh), xh = !0)), bh && hh.diagnostic == bh.diagnostic ? hh.dom.hasAttribute("aria-selected") || (hh.dom.setAttribute("aria-selected", "true"), Vh = hh) : hh.dom.hasAttribute("aria-selected") && hh.dom.removeAttribute("aria-selected"), Bh++
            }
          })); Bh < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) xh = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new ph(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), xh = !0), Vh ? (this.list.setAttribute("aria-activedescendant", Vh.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: Vh.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: hh => {
            let {
              sel: bh,
              panel: Bh
            } = hh, xh = Bh.height / this.list.offsetHeight;
            bh.top < Bh.top ? this.list.scrollTop -= (Bh.top - bh.top) / xh : bh.bottom > Bh.bottom && (this.list.scrollTop += (bh.bottom - Bh.bottom) / xh)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), xh && this.sync()
      }
      sync() {
        let hh = this.list.firstChild;

        function bh() {
          let bh = hh;
          hh = bh.nextSibling, bh.remove()
        }
        for (let Bh of this.items)
          if (Bh.dom.parentNode == this.list) {
            for (; hh != Bh.dom;) bh();
            hh = Bh.dom.nextSibling
          } else this.list.insertBefore(Bh.dom, hh);
        for (; hh;) bh()
      }
      moveSelection(hh) {
        if (this.selectedIndex < 0) return;
        let bh = Zh(this.view.state.field(Hh).diagnostics, this.items[hh].diagnostic);
        bh && this.view.dispatch({
          selection: {
            anchor: bh.from,
            head: bh.to
          },
          scrollIntoView: !0,
          effects: Th.of(bh)
        })
      }
      static open(hh) {
        return new dh(hh)
      }
    }

    function Ih(hh) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(hh)}</svg>')`
    }

    function Jh(hh) {
      return Ih(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${hh}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const Sh = xh.j.baseTheme({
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
        backgroundImage: Jh("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: Jh("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: Jh("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: Jh("#66d")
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

    function ah(hh) {
      return "error" == hh ? 4 : "warning" == hh ? 3 : "info" == hh ? 2 : 1
    }

    function Nh(hh) {
      let bh = "hint",
        Bh = 1;
      for (let xh of hh) {
        let hh = ah(xh.severity);
        hh > Bh && (Bh = hh, bh = xh.severity)
      }
      return bh
    }
    xh.n;
    const gh = [Hh, xh.j.Cb.compute([Hh], (hh => {
      let {
        selected: bh,
        panel: Bh
      } = hh.field(Hh);
      return bh && Bh && bh.from != bh.to ? xh.e.set([th.range(bh.from, bh.to)]) : xh.e.none
    })), (0, xh.S)(fh, {
      hideOn: Rh
    }), Sh]
  },
  55293: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Eh,
      f: () => Xh,
      h: () => uh
    });
    var xh = Bh(55253),
      Vh = Bh(55245),
      kh = Bh(55266);
    const Oh = "function" == typeof String.prototype.normalize ? hh => hh.normalize("NFKD") : hh => hh;
    class vh {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hh.length,
          Vh = arguments.length > 4 ? arguments[4] : void 0,
          kh = arguments.length > 5 ? arguments[5] : void 0;
        this.test = kh, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = hh.iterRange(Bh, xh), this.bufferStart = Bh, this.normalize = Vh ? hh => Vh(Oh(hh)) : Oh, this.query = this.normalize(bh)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, Vh.H)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let hh = this.peek();
          if (hh < 0) return this.done = !0, this;
          let bh = (0, Vh.X)(hh),
            Bh = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, Vh.K)(hh);
          let xh = this.normalize(bh);
          if (xh.length)
            for (let Vh = 0, kh = Bh;; Vh++) {
              let hh = xh.charCodeAt(Vh),
                Oh = this.match(hh, kh, this.bufferPos + this.bufferStart);
              if (Vh == xh.length - 1) {
                if (Oh) return this.value = Oh, this;
                break
              }
              kh == Bh && Vh < bh.length && bh.charCodeAt(Vh) == hh && kh++
            }
        }
      }
      match(hh, bh, Bh) {
        let xh = null;
        for (let Vh = 0; Vh < this.matches.length; Vh += 2) {
          let bh = this.matches[Vh],
            kh = !1;
          this.query.charCodeAt(bh) == hh && (bh == this.query.length - 1 ? xh = {
            from: this.matches[Vh + 1],
            to: Bh
          } : (this.matches[Vh]++, kh = !0)), kh || (this.matches.splice(Vh, 2), Vh -= 2)
        }
        return this.query.charCodeAt(0) == hh && (1 == this.query.length ? xh = {
          from: bh,
          to: Bh
        } : this.matches.push(1, bh)), xh && this.test && !this.test(xh.from, xh.to, this.buffer, this.bufferStart) && (xh = null), xh
      }
    }
    "undefined" != typeof Symbol && (vh.prototype[Symbol.iterator] = function() {
      return this
    });
    const Zh = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      Rh = "gm" + (null == /x/.unicode ? "" : "u");
    class nh {
      constructor(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : hh.length;
        if (this.text = hh, this.to = Vh, this.curLine = "", this.done = !1, this.value = Zh, /\\[sWDnr]|\n|\r|\[\^/.test(bh)) return new Th(hh, bh, Bh, xh, Vh);
        this.re = new RegExp(bh, Rh + ((null === Bh || void 0 === Bh ? void 0 : Bh.ignoreCase) ? "i" : "")), this.test = null === Bh || void 0 === Bh ? void 0 : Bh.test, this.iter = hh.iter();
        let kh = hh.lineAt(xh);
        this.curLineStart = kh.from, this.matchPos = Hh(hh, xh), this.getLine(this.curLineStart)
      }
      getLine(hh) {
        this.iter.next(hh), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let hh = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = hh;
          let bh = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (bh) {
            let Bh = this.curLineStart + bh.index,
              xh = Bh + bh[0].length;
            if (this.matchPos = Hh(this.text, xh + (Bh == xh ? 1 : 0)), Bh == this.curLineStart + this.curLine.length && this.nextLine(), (Bh < xh || Bh > this.value.to) && (!this.test || this.test(Bh, xh, bh))) return this.value = {
              from: Bh,
              to: xh,
              match: bh
            }, this;
            hh = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), hh = 0
          }
        }
      }
    }
    const oh = new WeakMap;
    class Wh {
      constructor(hh, bh) {
        this.from = hh, this.text = bh
      }
      get to() {
        return this.from + this.text.length
      }
      static get(hh, bh, Bh) {
        let xh = oh.get(hh);
        if (!xh || xh.from >= Bh || xh.to <= bh) {
          let xh = new Wh(bh, hh.sliceString(bh, Bh));
          return oh.set(hh, xh), xh
        }
        if (xh.from == bh && xh.to == Bh) return xh;
        let {
          text: Vh,
          from: kh
        } = xh;
        return kh > bh && (Vh = hh.sliceString(bh, kh) + Vh, kh = bh), xh.to < Bh && (Vh += hh.sliceString(xh.to, Bh)), oh.set(hh, new Wh(kh, Vh)), new Wh(bh, Vh.slice(bh - kh, Bh - kh))
      }
    }
    class Th {
      constructor(hh, bh, Bh, xh, Vh) {
        this.text = hh, this.to = Vh, this.done = !1, this.value = Zh, this.matchPos = Hh(hh, xh), this.re = new RegExp(bh, Rh + ((null === Bh || void 0 === Bh ? void 0 : Bh.ignoreCase) ? "i" : "")), this.test = null === Bh || void 0 === Bh ? void 0 : Bh.test, this.flat = Wh.get(hh, xh, this.chunkEnd(xh + 5e3))
      }
      chunkEnd(hh) {
        return hh >= this.to ? this.to : this.text.lineAt(hh).to
      }
      next() {
        for (;;) {
          let hh = this.re.lastIndex = this.matchPos - this.flat.from,
            bh = this.re.exec(this.flat.text);
          if (bh && !bh[0] && bh.index == hh && (this.re.lastIndex = hh + 1, bh = this.re.exec(this.flat.text)), bh) {
            let hh = this.flat.from + bh.index,
              Bh = hh + bh[0].length;
            if ((this.flat.to >= this.to || bh.index + bh[0].length <= this.flat.text.length - 10) && (!this.test || this.test(hh, Bh, bh))) return this.value = {
              from: hh,
              to: Bh,
              match: bh
            }, this.matchPos = Hh(this.text, Bh + (hh == Bh ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = Wh.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function Hh(hh, bh) {
      if (bh >= hh.length) return bh;
      let Bh, xh = hh.lineAt(bh);
      for (; bh < xh.to && (Bh = xh.text.charCodeAt(bh - xh.from)) >= 56320 && Bh < 57344;) bh++;
      return bh
    }
    "undefined" != typeof Symbol && (nh.prototype[Symbol.iterator] = Th.prototype[Symbol.iterator] = function() {
      return this
    });
    const th = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      fh = Vh.m.define({
        combine: hh => (0, Vh.N)(hh, th, {
          highlightWordAroundCursor: (hh, bh) => hh || bh,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function Xh(hh) {
      let bh = [Ch, lh];
      return hh && bh.push(fh.of(hh)), bh
    }
    const Kh = xh.e.mark({
        class: "cm-selectionMatch"
      }),
      mh = xh.e.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function wh(hh, bh, Bh, xh) {
      return (0 == Bh || hh(bh.sliceDoc(Bh - 1, Bh)) != Vh.g.Word) && (xh == bh.doc.length || hh(bh.sliceDoc(xh, xh + 1)) != Vh.g.Word)
    }
    const lh = xh.r.fromClass(class {
        constructor(hh) {
          this.Cb = this.getDeco(hh)
        }
        update(hh) {
          (hh.selectionSet || hh.docChanged || hh.viewportChanged) && (this.Cb = this.getDeco(hh.view))
        }
        getDeco(hh) {
          let bh = hh.state.facet(fh),
            {
              state: Bh
            } = hh,
            kh = Bh.selection;
          if (kh.eW.length > 1) return xh.e.none;
          let Oh, Zh = kh.main,
            Rh = null;
          if (Zh.empty) {
            if (!bh.highlightWordAroundCursor) return xh.e.none;
            let hh = Bh.wordAt(Zh.head);
            if (!hh) return xh.e.none;
            Rh = Bh.charCategorizer(Zh.head), Oh = Bh.sliceDoc(hh.from, hh.to)
          } else {
            let hh = Zh.to - Zh.from;
            if (hh < bh.minSelectionLength || hh > 200) return xh.e.none;
            if (bh.wholeWords) {
              if (Oh = Bh.sliceDoc(Zh.from, Zh.to), Rh = Bh.charCategorizer(Zh.head), !wh(Rh, Bh, Zh.from, Zh.to) || ! function(hh, bh, Bh, xh) {
                  return hh(bh.sliceDoc(Bh, Bh + 1)) == Vh.g.Word && hh(bh.sliceDoc(xh - 1, xh)) == Vh.g.Word
                }(Rh, Bh, Zh.from, Zh.to)) return xh.e.none
            } else if (Oh = Bh.sliceDoc(Zh.from, Zh.to), !Oh) return xh.e.none
          }
          let nh = [];
          for (let Vh of hh.HBh) {
            let hh = new vh(Bh.doc, Oh, Vh.from, Vh.to);
            for (; !hh.next().done;) {
              let {
                from: Vh,
                to: kh
              } = hh.value;
              if ((!Rh || wh(Rh, Bh, Vh, kh)) && (Zh.empty && Vh <= Zh.from && kh >= Zh.to ? nh.push(mh.range(Vh, kh)) : (Vh >= Zh.to || kh <= Zh.from) && nh.push(Kh.range(Vh, kh)), nh.length > bh.maxMatches)) return xh.e.none
            }
          }
          return xh.e.set(nh)
        }
      }, {
        Cb: hh => hh.Cb
      }),
      Ch = xh.j.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const ih = Vh.m.define({
      combine: hh => (0, Vh.N)(hh, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: hh => new hb(hh),
        scrollToMatch: hh => xh.j.scrollIntoView(hh)
      })
    });
    class Yh {
      constructor(hh) {
        this.search = hh.search, this.caseSensitive = !!hh.caseSensitive, this.literal = !!hh.literal, this.regexp = !!hh.regexp, this.replace = hh.replace || "", this.valid = !!this.search && (!this.regexp || function(hh) {
          try {
            return new RegExp(hh, Rh), !0
          } catch (bh) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!hh.wholeWord, this.test = hh.test
      }
      unquote(hh) {
        return this.literal ? hh : hh.replace(/\\([nrt\\])/g, ((hh, bh) => "n" == bh ? "\n" : "r" == bh ? "\r" : "t" == bh ? "\t" : "\\"))
      }
      eq(hh) {
        return this.search == hh.search && this.replace == hh.replace && this.caseSensitive == hh.caseSensitive && this.regexp == hh.regexp && this.wholeWord == hh.wholeWord && this.test == hh.test
      }
      create() {
        return this.regexp ? new Sh(this) : new ph(this)
      }
      getCursor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bh = arguments.length > 2 ? arguments[2] : void 0,
          xh = hh.doc ? hh : Vh.k.create({
            doc: hh
          });
        return null == Bh && (Bh = xh.doc.length), this.regexp ? dh(this, xh, bh, Bh) : Lh(this, xh, bh, Bh)
      }
    }
    class Qh {
      constructor(hh) {
        this.spec = hh
      }
    }

    function Lh(hh, bh, Bh, xh) {
      let kh;
      var Oh, Zh;
      return hh.wholeWord && (Oh = bh.doc, Zh = bh.charCategorizer(bh.selection.main.head), kh = (hh, bh, Bh, xh) => ((xh > hh || xh + Bh.length < bh) && (xh = Math.max(0, hh - 2), Bh = Oh.sliceString(xh, Math.min(Oh.length, bh + 2))), (Zh(Ih(Bh, hh - xh)) != Vh.g.Word || Zh(Jh(Bh, hh - xh)) != Vh.g.Word) && (Zh(Jh(Bh, bh - xh)) != Vh.g.Word || Zh(Ih(Bh, bh - xh)) != Vh.g.Word))), hh.test && (kh = function(hh, bh, Bh) {
        return (xh, Vh, kh, Oh) => {
          if (Bh && !Bh(xh, Vh, kh, Oh)) return !1;
          let vh = xh >= Oh && Vh <= Oh + kh.length ? kh.slice(xh - Oh, Vh - Oh) : bh.doc.sliceString(xh, Vh);
          return hh(vh, bh, xh, Vh)
        }
      }(hh.test, bh, kh)), new vh(bh.doc, hh.unquoted, Bh, xh, hh.caseSensitive ? void 0 : hh => hh.toLowerCase(), kh)
    }
    class ph extends Qh {
      constructor(hh) {
        super(hh)
      }
      nextMatch(hh, bh, Bh) {
        let xh = Lh(this.spec, hh, Bh, hh.doc.length).nextOverlapping();
        if (xh.done) {
          let Bh = Math.min(hh.doc.length, bh + this.spec.unquoted.length);
          xh = Lh(this.spec, hh, 0, Bh).nextOverlapping()
        }
        return xh.done || xh.value.from == bh && xh.value.to == Bh ? null : xh.value
      }
      prevMatchInRange(hh, bh, Bh) {
        for (let xh = Bh;;) {
          let Bh = Math.max(bh, xh - 1e4 - this.spec.unquoted.length),
            Vh = Lh(this.spec, hh, Bh, xh),
            kh = null;
          for (; !Vh.nextOverlapping().done;) kh = Vh.value;
          if (kh) return kh;
          if (Bh == bh) return null;
          xh -= 1e4
        }
      }
      prevMatch(hh, bh, Bh) {
        let xh = this.prevMatchInRange(hh, 0, bh);
        return xh || (xh = this.prevMatchInRange(hh, Math.max(0, Bh - this.spec.unquoted.length), hh.doc.length)), !xh || xh.from == bh && xh.to == Bh ? null : xh
      }
      getReplacement(hh) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(hh, bh) {
        let Bh = Lh(this.spec, hh, 0, hh.doc.length),
          xh = [];
        for (; !Bh.next().done;) {
          if (xh.length >= bh) return null;
          xh.push(Bh.value)
        }
        return xh
      }
      highlight(hh, bh, Bh, xh) {
        let Vh = Lh(this.spec, hh, Math.max(0, bh - this.spec.unquoted.length), Math.min(Bh + this.spec.unquoted.length, hh.doc.length));
        for (; !Vh.next().done;) xh(Vh.value.from, Vh.value.to)
      }
    }

    function dh(hh, bh, Bh, xh) {
      let kh;
      var Oh;
      return hh.wholeWord && (Oh = bh.charCategorizer(bh.selection.main.head), kh = (hh, bh, Bh) => !Bh[0].length || (Oh(Ih(Bh.input, Bh.index)) != Vh.g.Word || Oh(Jh(Bh.input, Bh.index)) != Vh.g.Word) && (Oh(Jh(Bh.input, Bh.index + Bh[0].length)) != Vh.g.Word || Oh(Ih(Bh.input, Bh.index + Bh[0].length)) != Vh.g.Word)), hh.test && (kh = function(hh, bh, Bh) {
        return (xh, Vh, kh) => (!Bh || Bh(xh, Vh, kh)) && hh(kh[0], bh, xh, Vh)
      }(hh.test, bh, kh)), new nh(bh.doc, hh.search, {
        ignoreCase: !hh.caseSensitive,
        test: kh
      }, Bh, xh)
    }

    function Ih(hh, bh) {
      return hh.slice((0, Vh.T)(hh, bh, !1), bh)
    }

    function Jh(hh, bh) {
      return hh.slice(bh, (0, Vh.T)(hh, bh))
    }
    class Sh extends Qh {
      nextMatch(hh, bh, Bh) {
        let xh = dh(this.spec, hh, Bh, hh.doc.length).next();
        return xh.done && (xh = dh(this.spec, hh, 0, bh).next()), xh.done ? null : xh.value
      }
      prevMatchInRange(hh, bh, Bh) {
        for (let xh = 1;; xh++) {
          let Vh = Math.max(bh, Bh - 1e4 * xh),
            kh = dh(this.spec, hh, Vh, Bh),
            Oh = null;
          for (; !kh.next().done;) Oh = kh.value;
          if (Oh && (Vh == bh || Oh.from > Vh + 10)) return Oh;
          if (Vh == bh) return null
        }
      }
      prevMatch(hh, bh, Bh) {
        return this.prevMatchInRange(hh, 0, bh) || this.prevMatchInRange(hh, Bh, hh.doc.length)
      }
      getReplacement(hh) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((bh, Bh) => {
          if ("&" == Bh) return hh.match[0];
          if ("$" == Bh) return "$";
          for (let xh = Bh.length; xh > 0; xh--) {
            let bh = +Bh.slice(0, xh);
            if (bh > 0 && bh < hh.match.length) return hh.match[bh] + Bh.slice(xh)
          }
          return bh
        }))
      }
      matchAll(hh, bh) {
        let Bh = dh(this.spec, hh, 0, hh.doc.length),
          xh = [];
        for (; !Bh.next().done;) {
          if (xh.length >= bh) return null;
          xh.push(Bh.value)
        }
        return xh
      }
      highlight(hh, bh, Bh, xh) {
        let Vh = dh(this.spec, hh, Math.max(0, bh - 250), Math.min(Bh + 250, hh.doc.length));
        for (; !Vh.next().done;) xh(Vh.value.from, Vh.value.to)
      }
    }
    const ah = Vh.z.define(),
      Nh = Vh.z.define(),
      gh = Vh.B.define({
        create: hh => new Fh(rh(hh).create(), null),
        update(hh, bh) {
          for (let Bh of bh.effects) Bh.is(ah) ? hh = new Fh(Bh.value.create(), hh.panel) : Bh.is(Nh) && (hh = new Fh(hh.query, Bh.value ? Ph : null));
          return hh
        },
        provide: hh => xh.lb.from(hh, (hh => hh.panel))
      });
    class Fh {
      constructor(hh, bh) {
        this.query = hh, this.panel = bh
      }
    }
    const sh = xh.e.mark({
        class: "cm-searchMatch"
      }),
      qh = xh.e.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      zh = xh.r.fromClass(class {
        constructor(hh) {
          this.view = hh, this.Cb = this.highlight(hh.state.field(gh))
        }
        update(hh) {
          let bh = hh.state.field(gh);
          (bh != hh.startState.field(gh) || hh.docChanged || hh.selectionSet || hh.viewportChanged) && (this.Cb = this.highlight(bh))
        }
        highlight(hh) {
          let {
            query: bh,
            panel: Bh
          } = hh;
          if (!Bh || !bh.spec.valid) return xh.e.none;
          let {
            view: kh
          } = this, Oh = new Vh.s;
          for (let xh = 0, Vh = kh.HBh, vh = Vh.length; xh < vh; xh++) {
            let {
              from: hh,
              to: Bh
            } = Vh[xh];
            for (; xh < vh - 1 && Bh > Vh[xh + 1].from - 500;) Bh = Vh[++xh].to;
            bh.highlight(kh.state, hh, Bh, ((hh, bh) => {
              let Bh = kh.state.selection.eW.some((Bh => Bh.from == hh && Bh.to == bh));
              Oh.add(hh, bh, Bh ? qh : sh)
            }))
          }
          return Oh.finish()
        }
      }, {
        Cb: hh => hh.Cb
      });

    function ch(hh) {
      return bh => {
        let Bh = bh.state.field(gh, !1);
        return Bh && Bh.query.spec.valid ? hh(bh, Bh) : Mh(bh)
      }
    }
    const Dh = ch(((hh, bh) => {
        let {
          query: Bh
        } = bh, {
          to: xh
        } = hh.state.selection.main, kh = Bh.nextMatch(hh.state, xh, xh);
        if (!kh) return !1;
        let Oh = Vh.j.single(kh.from, kh.to),
          vh = hh.state.facet(ih);
        return hh.dispatch({
          selection: Oh,
          effects: [Vb(hh, kh), vh.scrollToMatch(Oh.main, hh)],
          userEvent: "select.search"
        }), Ah(hh), !0
      })),
      jh = ch(((hh, bh) => {
        let {
          query: Bh
        } = bh, {
          state: xh
        } = hh, {
          from: kh
        } = xh.selection.main, Oh = Bh.prevMatch(xh, kh, kh);
        if (!Oh) return !1;
        let vh = Vh.j.single(Oh.from, Oh.to),
          Zh = hh.state.facet(ih);
        return hh.dispatch({
          selection: vh,
          effects: [Vb(hh, Oh), Zh.scrollToMatch(vh.main, hh)],
          userEvent: "select.search"
        }), Ah(hh), !0
      })),
      eh = ch(((hh, bh) => {
        let {
          query: Bh
        } = bh, xh = Bh.matchAll(hh.state, 1e3);
        return !(!xh || !xh.length) && (hh.dispatch({
          selection: Vh.j.create(xh.map((hh => Vh.j.range(hh.from, hh.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      Gh = ch(((hh, bh) => {
        let {
          query: Bh
        } = bh, {
          state: kh
        } = hh, {
          from: Oh,
          to: vh
        } = kh.selection.main;
        if (kh.readOnly) return !1;
        let Zh = Bh.nextMatch(kh, Oh, Oh);
        if (!Zh) return !1;
        let Rh, nh, oh = Zh,
          Wh = [],
          Th = [];
        oh.from == Oh && oh.to == vh && (nh = kh.toText(Bh.getReplacement(oh)), Wh.push({
          from: oh.from,
          to: oh.to,
          insert: nh
        }), oh = Bh.nextMatch(kh, oh.from, oh.to), Th.push(xh.j.announce.of(kh.phrase("replaced match on line $", kh.doc.lineAt(Oh).number) + ".")));
        let Hh = hh.state.changes(Wh);
        return oh && (Rh = Vh.j.single(oh.from, oh.to).map(Hh), Th.push(Vb(hh, oh)), Th.push(kh.facet(ih).scrollToMatch(Rh.main, hh))), hh.dispatch({
          changes: Hh,
          selection: Rh,
          effects: Th,
          userEvent: "input.replace"
        }), !0
      })),
      yh = ch(((hh, bh) => {
        let {
          query: Bh
        } = bh;
        if (hh.state.readOnly) return !1;
        let Vh = Bh.matchAll(hh.state, 1e9).map((hh => {
          let {
            from: bh,
            to: xh
          } = hh;
          return {
            from: bh,
            to: xh,
            insert: Bh.getReplacement(hh)
          }
        }));
        if (!Vh.length) return !1;
        let kh = hh.state.phrase("replaced $ matches", Vh.length) + ".";
        return hh.dispatch({
          changes: Vh,
          effects: xh.j.announce.of(kh),
          userEvent: "input.replace.all"
        }), !0
      }));

    function Ph(hh) {
      return hh.state.facet(ih).createPanel(hh)
    }

    function rh(hh, bh) {
      var Bh, xh, Vh, kh, Oh;
      let vh = hh.selection.main,
        Zh = vh.empty || vh.to > vh.from + 100 ? "" : hh.sliceDoc(vh.from, vh.to);
      if (bh && !Zh) return bh;
      let Rh = hh.facet(ih);
      return new Yh({
        search: (null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.literal) && void 0 !== Bh ? Bh : Rh.literal) ? Zh : Zh.replace(/\n/g, "\\n"),
        caseSensitive: null !== (xh = null === bh || void 0 === bh ? void 0 : bh.caseSensitive) && void 0 !== xh ? xh : Rh.caseSensitive,
        literal: null !== (Vh = null === bh || void 0 === bh ? void 0 : bh.literal) && void 0 !== Vh ? Vh : Rh.literal,
        regexp: null !== (kh = null === bh || void 0 === bh ? void 0 : bh.regexp) && void 0 !== kh ? kh : Rh.regexp,
        wholeWord: null !== (Oh = null === bh || void 0 === bh ? void 0 : bh.wholeWord) && void 0 !== Oh ? Oh : Rh.wholeWord
      })
    }

    function Uh(hh) {
      let bh = (0, xh.E)(hh, Ph);
      return bh && bh.dom.querySelector("[main-field]")
    }

    function Ah(hh) {
      let bh = Uh(hh);
      bh && bh == hh.root.activeElement && bh.select()
    }
    const Mh = hh => {
        let bh = hh.state.field(gh, !1);
        if (bh && bh.panel) {
          let Bh = Uh(hh);
          if (Bh && Bh != hh.root.activeElement) {
            let xh = rh(hh.state, bh.query.spec);
            xh.valid && hh.dispatch({
              effects: ah.of(xh)
            }), Bh.focus(), Bh.select()
          }
        } else hh.dispatch({
          effects: [Nh.of(!0), bh ? ah.of(rh(hh.state, bh.query.spec)) : Vh.z.appendConfig.of(Ob)]
        });
        return !0
      },
      Eh = hh => {
        let bh = hh.state.field(gh, !1);
        if (!bh || !bh.panel) return !1;
        let Bh = (0, xh.E)(hh, Ph);
        return Bh && Bh.dom.contains(hh.root.activeElement) && hh.focus(), hh.dispatch({
          effects: Nh.of(!1)
        }), !0
      },
      uh = [{
        key: "Mod-f",
        run: Mh,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: Dh,
        shift: jh,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: Dh,
        shift: jh,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: Eh,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh, xh = bh.selection;
          if (xh.eW.length > 1 || xh.main.empty) return !1;
          let {
            from: kh,
            to: Oh
          } = xh.main, Zh = [], Rh = 0;
          for (let nh = new vh(bh.doc, bh.sliceDoc(kh, Oh)); !nh.next().done;) {
            if (Zh.length > 1e3) return !1;
            nh.value.from == kh && (Rh = Zh.length), Zh.push(Vh.j.range(nh.value.from, nh.value.to))
          }
          return Bh(bh.update({
            selection: Vh.j.create(Zh, Rh),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: hh => {
          let {
            state: bh
          } = hh, Bh = String(bh.doc.lineAt(hh.state.selection.main.head).number), {
            close: kh,
            result: Oh
          } = (0, xh.jb)(hh, {
            label: bh.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: Bh
            },
            focus: !0,
            submitLabel: bh.phrase("go")
          });
          return Oh.then((Bh => {
            let Oh = Bh && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(Bh.elements.line.value);
            if (!Oh) return void hh.dispatch({
              effects: kh
            });
            let vh = bh.doc.lineAt(bh.selection.main.head),
              [, Zh, Rh, nh, oh] = Oh,
              Wh = nh ? +nh.slice(1) : 0,
              Th = Rh ? +Rh : vh.number;
            if (Rh && oh) {
              let hh = Th / 100;
              Zh && (hh = hh * ("-" == Zh ? -1 : 1) + vh.number / bh.doc.lines), Th = Math.round(bh.doc.lines * hh)
            } else Rh && Zh && (Th = Th * ("-" == Zh ? -1 : 1) + vh.number);
            let Hh = bh.doc.line(Math.max(1, Math.min(bh.doc.lines, Th))),
              th = Vh.j.cursor(Hh.from + Math.max(0, Math.min(Wh, Hh.length)));
            hh.dispatch({
              effects: [kh, xh.j.scrollIntoView(th.from, {
                y: "center"
              })],
              selection: th
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh, {
            eW: kh
          } = bh.selection;
          if (kh.some((hh => hh.from === hh.to))) return (hh => {
            let {
              state: bh,
              dispatch: Bh
            } = hh, {
              selection: xh
            } = bh, kh = Vh.j.create(xh.eW.map((hh => bh.wordAt(hh.head) || Vh.j.cursor(hh.head))), xh.mainIndex);
            return !kh.eq(xh) && (Bh(bh.update({
              selection: kh
            })), !0)
          })({
            state: bh,
            dispatch: Bh
          });
          let Oh = bh.sliceDoc(kh[0].from, kh[0].to);
          if (bh.selection.eW.some((hh => bh.sliceDoc(hh.from, hh.to) != Oh))) return !1;
          let Zh = function(hh, bh) {
            let {
              main: Bh,
              eW: xh
            } = hh.selection, Vh = hh.wordAt(Bh.head), kh = Vh && Vh.from == Bh.from && Vh.to == Bh.to;
            for (let Oh = !1, Zh = new vh(hh.doc, bh, xh[xh.length - 1].to);;) {
              if (Zh.next(), !Zh.done) {
                if (Oh && xh.some((hh => hh.from == Zh.value.from))) continue;
                if (kh) {
                  let bh = hh.wordAt(Zh.value.from);
                  if (!bh || bh.from != Zh.value.from || bh.to != Zh.value.to) continue
                }
                return Zh.value
              }
              if (Oh) return null;
              Zh = new vh(hh.doc, bh, 0, Math.max(0, xh[xh.length - 1].from - 1)), Oh = !0
            }
          }(bh, Oh);
          return !!Zh && (Bh(bh.update({
            selection: bh.selection.addRange(Vh.j.range(Zh.from, Zh.to), !1),
            effects: xh.j.scrollIntoView(Zh.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class hb {
      constructor(hh) {
        this.view = hh;
        let bh = this.query = hh.state.field(gh).query.spec;

        function Bh(hh, bh, Bh) {
          return (0, kh.b)("button", {
            class: "cm-button",
            name: hh,
            onclick: bh,
            type: "button"
          }, Bh)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, kh.b)("input", {
          value: bh.search,
          placeholder: bb(hh, "Find"),
          "aria-label": bb(hh, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, kh.b)("input", {
          value: bh.replace,
          placeholder: bb(hh, "Replace"),
          "aria-label": bb(hh, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, kh.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: bh.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, kh.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: bh.regexp,
          onchange: this.commit
        }), this.wordField = (0, kh.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: bh.wholeWord,
          onchange: this.commit
        }), this.dom = (0, kh.b)("div", {
          onkeydown: hh => this.keydown(hh),
          class: "cm-search"
        }, [this.searchField, Bh("next", (() => Dh(hh)), [bb(hh, "next")]), Bh("prev", (() => jh(hh)), [bb(hh, "previous")]), Bh("select", (() => eh(hh)), [bb(hh, "all")]), (0, kh.b)("label", null, [this.caseField, bb(hh, "match case")]), (0, kh.b)("label", null, [this.reField, bb(hh, "regexp")]), (0, kh.b)("label", null, [this.wordField, bb(hh, "by word")]), ...hh.state.readOnly ? [] : [(0, kh.b)("br"), this.replaceField, Bh("replace", (() => Gh(hh)), [bb(hh, "replace")]), Bh("replaceAll", (() => yh(hh)), [bb(hh, "replace all")])], (0, kh.b)("button", {
          name: "close",
          onclick: () => Eh(hh),
          "aria-label": bb(hh, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let hh = new Yh({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        hh.eq(this.query) || (this.query = hh, this.view.dispatch({
          effects: ah.of(hh)
        }))
      }
      keydown(hh) {
        (0, xh.fb)(this.view, hh, "search-panel") ? hh.preventDefault(): 13 == hh.keyCode && hh.target == this.searchField ? (hh.preventDefault(), (hh.shiftKey ? jh : Dh)(this.view)) : 13 == hh.keyCode && hh.target == this.replaceField && (hh.preventDefault(), Gh(this.view))
      }
      update(hh) {
        for (let bh of hh.transactions)
          for (let hh of bh.effects) hh.is(ah) && !hh.value.eq(this.query) && this.setQuery(hh.value)
      }
      setQuery(hh) {
        this.query = hh, this.searchField.value = hh.search, this.replaceField.value = hh.replace, this.caseField.checked = hh.caseSensitive, this.reField.checked = hh.regexp, this.wordField.checked = hh.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(ih).top
      }
    }

    function bb(hh, bh) {
      return hh.state.phrase(bh)
    }
    const Bb = 30,
      xb = /[\s\.,:;?!]/;

    function Vb(hh, bh) {
      let {
        from: Bh,
        to: Vh
      } = bh, kh = hh.state.doc.lineAt(Bh), Oh = hh.state.doc.lineAt(Vh).to, vh = Math.max(kh.from, Bh - Bb), Zh = Math.min(Oh, Vh + Bb), Rh = hh.state.sliceDoc(vh, Zh);
      if (vh != kh.from)
        for (let xh = 0; xh < Bb; xh++)
          if (!xb.test(Rh[xh + 1]) && xb.test(Rh[xh])) {
            Rh = Rh.slice(xh);
            break
          } if (Zh != Oh)
        for (let xh = Rh.length - 1; xh > Rh.length - Bb; xh--)
          if (!xb.test(Rh[xh - 1]) && xb.test(Rh[xh])) {
            Rh = Rh.slice(0, xh);
            break
          } return xh.j.announce.of(`${hh.state.phrase("current match")}. ${Rh} ${hh.state.phrase("on line")} ${kh.number}.`)
    }
    const kb = xh.j.baseTheme({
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
      Ob = [gh, Vh.q.low(zh), kb]
  },
  55253: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Sh,
      h: () => Rb,
      j: () => QV,
      n: () => OO,
      r: () => Ab,
      t: () => Ih,
      v: () => Ik,
      y: () => AV,
      A: () => kk,
      E: () => Mk,
      F: () => rk,
      H: () => oO,
      O: () => Kk,
      K: () => JO,
      R: () => Hk,
      S: () => Pk,
      U: () => NV,
      W: () => LO,
      X: () => yb,
      $: () => Ck,
      bb: () => Lk,
      fb: () => sV,
      jb: () => BO,
      lb: () => bO,
      ob: () => ck
    });
    for (var xh = Bh(55245), Vh = Bh(55261), kh = {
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
      }, Oh = {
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
      }, vh = "undefined" != typeof navigator && /Mac/.test(navigator.platform), Zh = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), Rh = 0; Rh < 10; Rh++) kh[48 + Rh] = kh[96 + Rh] = String(Rh);
    for (Rh = 1; Rh <= 24; Rh++) kh[Rh + 111] = "F" + Rh;
    for (Rh = 65; Rh <= 90; Rh++) kh[Rh] = String.fromCharCode(Rh + 32), Oh[Rh] = String.fromCharCode(Rh);
    for (var nh in kh) Oh.hasOwnProperty(nh) || (Oh[nh] = kh[nh]);
    var oh = Bh(55266);
    let Wh = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      Th = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const Hh = /Edge\/(\d+)/.exec(Wh.userAgent),
      th = /MSIE \d/.test(Wh.userAgent),
      fh = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Wh.userAgent),
      Xh = !!(th || fh || Hh),
      Kh = !Xh && /gecko\/(\d+)/i.test(Wh.userAgent),
      mh = !Xh && /Chrome\/(\d+)/.exec(Wh.userAgent),
      wh = "webkitFontSmoothing" in Th.documentElement.style,
      lh = !Xh && /Apple Computer/.test(Wh.vendor),
      Ch = lh && (/Mobile\/\w+/.test(Wh.userAgent) || Wh.maxTouchPoints > 2);
    var ih = {
      mac: Ch || /Mac/.test(Wh.platform),
      windows: /Win/.test(Wh.platform),
      linux: /Linux|X11/.test(Wh.platform),
      ie: Xh,
      ie_version: th ? Th.documentMode || 6 : fh ? +fh[1] : Hh ? +Hh[1] : 0,
      gecko: Kh,
      gecko_version: Kh ? +(/Firefox\/(\d+)/.exec(Wh.userAgent) || [0, 0])[1] : 0,
      chrome: !!mh,
      chrome_version: mh ? +mh[1] : 0,
      ios: Ch,
      android: /Android\b/.test(Wh.userAgent),
      webkit: wh,
      webkit_version: wh ? +(/\bAppleWebKit\/(\d+)/.exec(Wh.userAgent) || [0, 0])[1] : 0,
      safari: lh,
      safari_version: lh ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(Wh.userAgent) || [0, 0])[1] : 0,
      tabSize: null != Th.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function Yh(hh, bh) {
      for (let Bh in hh) "class" == Bh && bh.class ? bh.class += " " + hh.class : "style" == Bh && bh.style ? bh.style += ";" + hh.style : bh[Bh] = hh[Bh];
      return bh
    }
    const Qh = Object.create(null);

    function Lh(hh, bh, Bh) {
      if (hh == bh) return !0;
      hh || (hh = Qh), bh || (bh = Qh);
      let xh = Object.keys(hh),
        Vh = Object.keys(bh);
      if (xh.length - (Bh && xh.indexOf(Bh) > -1 ? 1 : 0) != Vh.length - (Bh && Vh.indexOf(Bh) > -1 ? 1 : 0)) return !1;
      for (let kh of xh)
        if (kh != Bh && (-1 == Vh.indexOf(kh) || hh[kh] !== bh[kh])) return !1;
      return !0
    }

    function ph(hh, bh, Bh) {
      let xh = !1;
      if (bh)
        for (let Vh in bh) Bh && Vh in Bh || (xh = !0, "style" == Vh ? hh.style.cssText = "" : hh.removeAttribute(Vh));
      if (Bh)
        for (let Vh in Bh) bh && bh[Vh] == Bh[Vh] || (xh = !0, "style" == Vh ? hh.style.cssText = Bh[Vh] : hh.setAttribute(Vh, Bh[Vh]));
      return xh
    }

    function dh(hh) {
      let bh = Object.create(null);
      for (let Bh = 0; Bh < hh.attributes.length; Bh++) {
        let xh = hh.attributes[Bh];
        bh[xh.name] = xh.value
      }
      return bh
    }
    class Ih {
      eq(hh) {
        return !1
      }
      updateDOM(hh, bh, Bh) {
        return !1
      }
      compare(hh) {
        return this == hh || this.constructor == hh.constructor && this.eq(hh)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(hh) {
        return !0
      }
      coordsAt(hh, bh, Bh) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(hh) {}
    }
    var Jh = function(hh) {
      return hh[hh.Text = 0] = "Text", hh[hh.WidgetBefore = 1] = "WidgetBefore", hh[hh.WidgetAfter = 2] = "WidgetAfter", hh[hh.WidgetRange = 3] = "WidgetRange", hh
    }(Jh || (Jh = {}));
    class Sh extends xh.v {
      constructor(hh, bh, Bh, xh) {
        super(), this.startSide = hh, this.endSide = bh, this.widget = Bh, this.spec = xh
      }
      get heightRelevant() {
        return !1
      }
      static mark(hh) {
        return new ah(hh)
      }
      static widget(hh) {
        let bh = Math.max(-1e4, Math.min(1e4, hh.side || 0)),
          Bh = !!hh.block;
        return bh += Bh && !hh.inlineOrder ? bh > 0 ? 3e8 : -4e8 : bh > 0 ? 1e8 : -1e8, new gh(hh, bh, bh, Bh, hh.widget || null, !1)
      }
      static replace(hh) {
        let bh, Bh, xh = !!hh.block;
        if (hh.isBlockGap) bh = -5e8, Bh = 4e8;
        else {
          let {
            start: Vh,
            end: kh
          } = Fh(hh, xh);
          bh = (Vh ? xh ? -3e8 : -1 : 5e8) - 1, Bh = 1 + (kh ? xh ? 2e8 : 1 : -6e8)
        }
        return new gh(hh, bh, Bh, xh, hh.widget || null, !0)
      }
      static line(hh) {
        return new Nh(hh)
      }
      static set(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return xh.t.of(hh, bh)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    Sh.none = xh.t.empty;
    class ah extends Sh {
      constructor(hh) {
        let {
          start: bh,
          end: Bh
        } = Fh(hh);
        super(bh ? -1 : 5e8, Bh ? 1 : -6e8, null, hh), this.tagName = hh.tagName || "span", this.attrs = hh.class && hh.attributes ? Yh(hh.attributes, {
          class: hh.class
        }) : hh.class ? {
          class: hh.class
        } : hh.attributes || Qh
      }
      eq(hh) {
        return this == hh || hh instanceof ah && this.tagName == hh.tagName && Lh(this.attrs, hh.attrs)
      }
      range(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh;
        if (hh >= bh) throw new RangeError("Mark decorations may not be empty");
        return super.range(hh, bh)
      }
    }
    ah.prototype.point = !1;
    class Nh extends Sh {
      constructor(hh) {
        super(-2e8, -2e8, null, hh)
      }
      eq(hh) {
        return hh instanceof Nh && this.spec.class == hh.spec.class && Lh(this.spec.attributes, hh.spec.attributes)
      }
      range(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh;
        if (bh != hh) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(hh, bh)
      }
    }
    Nh.prototype.mapMode = xh.p.TrackBefore, Nh.prototype.point = !0;
    class gh extends Sh {
      constructor(hh, bh, Bh, Vh, kh, Oh) {
        super(bh, Bh, kh, hh), this.block = Vh, this.isReplace = Oh, this.mapMode = Vh ? bh <= 0 ? xh.p.TrackBefore : xh.p.TrackAfter : xh.p.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? Jh.WidgetRange : this.startSide <= 0 ? Jh.WidgetBefore : Jh.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(hh) {
        return hh instanceof gh && (bh = this.widget, Bh = hh.widget, bh == Bh || !!(bh && Bh && bh.compare(Bh))) && this.block == hh.block && this.startSide == hh.startSide && this.endSide == hh.endSide;
        var bh, Bh
      }
      range(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh;
        if (this.isReplace && (hh > bh || hh == bh && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && bh != hh) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(hh, bh)
      }
    }

    function Fh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: Bh,
          inclusiveEnd: xh
        } = hh;
      return null == Bh && (Bh = hh.inclusive), null == xh && (xh = hh.inclusive), {
        start: null !== Bh && void 0 !== Bh ? Bh : bh,
        end: null !== xh && void 0 !== xh ? xh : bh
      }
    }

    function sh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Vh = Bh.length - 1;
      Vh >= 0 && Bh[Vh] + xh >= hh ? Bh[Vh] = Math.max(Bh[Vh], bh) : Bh.push(hh, bh)
    }
    gh.prototype.point = !0;
    class qh extends xh.v {
      constructor(hh, bh) {
        super(), this.tagName = hh, this.attributes = bh
      }
      eq(hh) {
        return hh == this || hh instanceof qh && this.tagName == hh.tagName && Lh(this.attributes, hh.attributes)
      }
      static create(hh) {
        return new qh(hh.tagName, hh.attributes || Qh)
      }
      static set(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return xh.t.of(hh, bh)
      }
    }

    function zh(hh) {
      let bh;
      return bh = 11 == hh.nodeType ? hh.getSelection ? hh : hh.ownerDocument : hh, bh.getSelection()
    }

    function ch(hh, bh) {
      return !!bh && (hh == bh || hh.contains(1 != bh.nodeType ? bh.parentNode : bh))
    }

    function Dh(hh, bh) {
      if (!bh.anchorNode) return !1;
      try {
        return ch(hh, bh.anchorNode)
      } catch (Bh) {
        return !1
      }
    }

    function jh(hh) {
      return 3 == hh.nodeType ? xb(hh, 0, hh.nodeValue.length).getClientRects() : 1 == hh.nodeType ? hh.getClientRects() : []
    }

    function eh(hh, bh, Bh, xh) {
      return !!Bh && (Ph(hh, bh, Bh, xh, -1) || Ph(hh, bh, Bh, xh, 1))
    }

    function Gh(hh) {
      for (var bh = 0;; bh++)
        if (!(hh = hh.previousSibling)) return bh
    }

    function yh(hh) {
      return 1 == hh.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(hh.nodeName)
    }

    function Ph(hh, bh, Bh, xh, Vh) {
      for (;;) {
        if (hh == Bh && bh == xh) return !0;
        if (bh == (Vh < 0 ? 0 : rh(hh))) {
          if ("DIV" == hh.nodeName) return !1;
          let Bh = hh.parentNode;
          if (!Bh || 1 != Bh.nodeType) return !1;
          bh = Gh(hh) + (Vh < 0 ? 0 : 1), hh = Bh
        } else {
          if (1 != hh.nodeType) return !1;
          if (1 == (hh = hh.childNodes[bh + (Vh < 0 ? -1 : 0)]).nodeType && "false" == hh.contentEditable) return !1;
          bh = Vh < 0 ? rh(hh) : 0
        }
      }
    }

    function rh(hh) {
      return 3 == hh.nodeType ? hh.nodeValue.length : hh.childNodes.length
    }

    function Uh(hh, bh) {
      let Bh = bh ? hh.left : hh.right;
      return {
        left: Bh,
        right: Bh,
        top: hh.top,
        bottom: hh.bottom
      }
    }

    function Ah(hh) {
      let bh = hh.visualViewport;
      return bh ? {
        left: 0,
        right: bh.width,
        top: 0,
        bottom: bh.height
      } : {
        left: 0,
        right: hh.innerWidth,
        top: 0,
        bottom: hh.innerHeight
      }
    }

    function Mh(hh, bh) {
      let Bh = bh.width / hh.offsetWidth,
        xh = bh.height / hh.offsetHeight;
      return (Bh > .995 && Bh < 1.005 || !isFinite(Bh) || Math.abs(bh.width - hh.offsetWidth) < 1) && (Bh = 1), (xh > .995 && xh < 1.005 || !isFinite(xh) || Math.abs(bh.height - hh.offsetHeight) < 1) && (xh = 1), {
        scaleX: Bh,
        scaleY: xh
      }
    }

    function Eh(hh) {
      let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        Bh = hh.ownerDocument,
        xh = null,
        Vh = null;
      for (let kh = hh.parentNode; kh && (kh != Bh.body && (bh && !xh || !Vh));)
        if (1 == kh.nodeType) !Vh && kh.scrollHeight > kh.clientHeight && (Vh = kh), bh && !xh && kh.scrollWidth > kh.clientWidth && (xh = kh), kh = kh.assignedSlot || kh.parentNode;
        else {
          if (11 != kh.nodeType) break;
          kh = kh.host
        } return {
        x: xh,
        y: Vh
      }
    }
    qh.prototype.startSide = qh.prototype.endSide = -1;
    class uh {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(hh) {
        return this.anchorNode == hh.anchorNode && this.anchorOffset == hh.anchorOffset && this.focusNode == hh.focusNode && this.focusOffset == hh.focusOffset
      }
      setRange(hh) {
        let {
          anchorNode: bh,
          focusNode: Bh
        } = hh;
        this.set(bh, Math.min(hh.anchorOffset, bh ? rh(bh) : 0), Bh, Math.min(hh.focusOffset, Bh ? rh(Bh) : 0))
      }
      set(hh, bh, Bh, xh) {
        this.anchorNode = hh, this.anchorOffset = bh, this.focusNode = Bh, this.focusOffset = xh
      }
    }
    let hb, bb = null;

    function Bb(hh) {
      if (hh.setActive) return hh.setActive();
      if (bb) return hh.focus(bb);
      let bh = [];
      for (let Bh = hh; Bh && (bh.push(Bh, Bh.scrollTop, Bh.scrollLeft), Bh != Bh.ownerDocument); Bh = Bh.parentNode);
      if (hh.focus(null == bb ? {
          get preventScroll() {
            return bb = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !bb) {
        bb = !1;
        for (let hh = 0; hh < bh.length;) {
          let Bh = bh[hh++],
            xh = bh[hh++],
            Vh = bh[hh++];
          Bh.scrollTop != xh && (Bh.scrollTop = xh), Bh.scrollLeft != Vh && (Bh.scrollLeft = Vh)
        }
      }
    }

    function xb(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh,
        xh = hb || (hb = document.createRange());
      return xh.setEnd(hh, Bh), xh.setStart(hh, bh), xh
    }

    function Vb(hh, bh, Bh, xh) {
      let Vh = {
        key: bh,
        code: bh,
        keyCode: Bh,
        which: Bh,
        cancelable: !0
      };
      xh && ({
        altKey: Vh.altKey,
        ctrlKey: Vh.ctrlKey,
        shiftKey: Vh.shiftKey,
        metaKey: Vh.metaKey
      } = xh);
      let kh = new KeyboardEvent("keydown", Vh);
      kh.synthetic = !0, hh.dispatchEvent(kh);
      let Oh = new KeyboardEvent("keyup", Vh);
      return Oh.synthetic = !0, hh.dispatchEvent(Oh), kh.defaultPrevented || Oh.defaultPrevented
    }

    function kb(hh) {
      return hh instanceof Window ? hh.pageYOffset > Math.max(0, hh.document.documentElement.scrollHeight - hh.innerHeight - 4) : hh.scrollTop > Math.max(1, hh.scrollHeight - hh.clientHeight - 4)
    }

    function Ob(hh, bh) {
      for (let Bh = hh, xh = bh;;) {
        if (3 == Bh.nodeType && xh > 0) return {
          node: Bh,
          offset: xh
        };
        if (1 == Bh.nodeType && xh > 0) {
          if ("false" == Bh.contentEditable) return null;
          Bh = Bh.childNodes[xh - 1], xh = rh(Bh)
        } else {
          if (!Bh.parentNode || yh(Bh)) return null;
          xh = Gh(Bh), Bh = Bh.parentNode
        }
      }
    }

    function vb(hh, bh) {
      for (let Bh = hh, xh = bh;;) {
        if (3 == Bh.nodeType && xh < Bh.nodeValue.length) return {
          node: Bh,
          offset: xh
        };
        if (1 == Bh.nodeType && xh < Bh.childNodes.length) {
          if ("false" == Bh.contentEditable) return null;
          Bh = Bh.childNodes[xh], xh = 0
        } else {
          if (!Bh.parentNode || yh(Bh)) return null;
          xh = Gh(Bh) + 1, Bh = Bh.parentNode
        }
      }
    }
    ih.safari && ih.safari_version >= 26 && (bb = !1);
    class Zb {
      constructor(hh, bh) {
        let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = hh, this.offset = bh, this.precise = Bh
      }
      static before(hh, bh) {
        return new Zb(hh.parentNode, Gh(hh), bh)
      }
      static after(hh, bh) {
        return new Zb(hh.parentNode, Gh(hh) + 1, bh)
      }
    }
    var Rb = function(hh) {
      return hh[hh.LTR = 0] = "LTR", hh[hh.RTL = 1] = "RTL", hh
    }(Rb || (Rb = {}));
    const nb = Rb.LTR,
      ob = Rb.RTL;

    function Wb(hh) {
      let bh = [];
      for (let Bh = 0; Bh < hh.length; Bh++) bh.push(1 << +hh[Bh]);
      return bh
    }
    const Tb = Wb("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Hb = Wb("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      tb = Object.create(null),
      fb = [];
    for (let SO of ["()", "[]", "{}"]) {
      let hh = SO.charCodeAt(0),
        bh = SO.charCodeAt(1);
      tb[hh] = bh, tb[bh] = -hh
    }

    function Xb(hh) {
      return hh <= 247 ? Tb[hh] : 1424 <= hh && hh <= 1524 ? 2 : 1536 <= hh && hh <= 1785 ? Hb[hh - 1536] : 1774 <= hh && hh <= 2220 ? 4 : 8192 <= hh && hh <= 8204 ? 256 : 64336 <= hh && hh <= 65023 ? 4 : 1
    }
    const Kb = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class mb {
      get dir() {
        return this.level % 2 ? ob : nb
      }
      constructor(hh, bh, Bh) {
        this.from = hh, this.to = bh, this.level = Bh
      }
      side(hh, bh) {
        return this.dir == bh == hh ? this.to : this.from
      }
      forward(hh, bh) {
        return hh == (this.dir == bh)
      }
      static find(hh, bh, Bh, xh) {
        let Vh = -1;
        for (let kh = 0; kh < hh.length; kh++) {
          let Oh = hh[kh];
          if (Oh.from <= bh && Oh.to >= bh) {
            if (Oh.level == Bh) return kh;
            (Vh < 0 || (0 != xh ? xh < 0 ? Oh.from < bh : Oh.to > bh : hh[Vh].level > Oh.level)) && (Vh = kh)
          }
        }
        if (Vh < 0) throw new RangeError("Index out of range");
        return Vh
      }
    }

    function wb(hh, bh) {
      if (hh.length != bh.length) return !1;
      for (let Bh = 0; Bh < hh.length; Bh++) {
        let xh = hh[Bh],
          Vh = bh[Bh];
        if (xh.from != Vh.from || xh.to != Vh.to || xh.direction != Vh.direction || !wb(xh.inner, Vh.inner)) return !1
      }
      return !0
    }
    const lb = [];

    function Cb(hh, bh, Bh, xh, Vh, kh, Oh) {
      let vh = xh % 2 ? 2 : 1;
      if (xh % 2 == Vh % 2)
        for (let Zh = bh, Rh = 0; Zh < Bh;) {
          let bh = !0,
            nh = !1;
          if (Rh == kh.length || Zh < kh[Rh].from) {
            let hh = lb[Zh];
            hh != vh && (bh = !1, nh = 16 == hh)
          }
          let oh = bh || 1 != vh ? null : [],
            Wh = bh ? xh : xh + 1,
            Th = Zh;
          hh: for (;;)
            if (Rh < kh.length && Th == kh[Rh].from) {
              if (nh) break hh;
              let Hh = kh[Rh];
              if (!bh)
                for (let hh = Hh.to, bh = Rh + 1;;) {
                  if (hh == Bh) break hh;
                  if (!(bh < kh.length && kh[bh].from == hh)) {
                    if (lb[hh] == vh) break hh;
                    break
                  }
                  hh = kh[bh++].to
                }
              if (Rh++, oh) oh.push(Hh);
              else {
                Hh.from > Zh && Oh.push(new mb(Zh, Hh.from, Wh)), ib(hh, Hh.direction == nb != !(Wh % 2) ? xh + 1 : xh, Vh, Hh.inner, Hh.from, Hh.to, Oh), Zh = Hh.to
              }
              Th = Hh.to
            } else {
              if (Th == Bh || (bh ? lb[Th] != vh : lb[Th] == vh)) break;
              Th++
            } oh ? Cb(hh, Zh, Th, xh + 1, Vh, oh, Oh) : Zh < Th && Oh.push(new mb(Zh, Th, Wh)), Zh = Th
        } else
          for (let Zh = Bh, Rh = kh.length; Zh > bh;) {
            let Bh = !0,
              nh = !1;
            if (!Rh || Zh > kh[Rh - 1].to) {
              let hh = lb[Zh - 1];
              hh != vh && (Bh = !1, nh = 16 == hh)
            }
            let oh = Bh || 1 != vh ? null : [],
              Wh = Bh ? xh : xh + 1,
              Th = Zh;
            hh: for (;;)
              if (Rh && Th == kh[Rh - 1].to) {
                if (nh) break hh;
                let Hh = kh[--Rh];
                if (!Bh)
                  for (let hh = Hh.from, Bh = Rh;;) {
                    if (hh == bh) break hh;
                    if (!Bh || kh[Bh - 1].to != hh) {
                      if (lb[hh - 1] == vh) break hh;
                      break
                    }
                    hh = kh[--Bh].from
                  }
                if (oh) oh.push(Hh);
                else {
                  Hh.to < Zh && Oh.push(new mb(Hh.to, Zh, Wh)), ib(hh, Hh.direction == nb != !(Wh % 2) ? xh + 1 : xh, Vh, Hh.inner, Hh.from, Hh.to, Oh), Zh = Hh.from
                }
                Th = Hh.from
              } else {
                if (Th == bh || (Bh ? lb[Th - 1] != vh : lb[Th - 1] == vh)) break;
                Th--
              } oh ? Cb(hh, Th, Zh, xh + 1, Vh, oh, Oh) : Th < Zh && Oh.push(new mb(Th, Zh, Wh)), Zh = Th
          }
    }

    function ib(hh, bh, Bh, xh, Vh, kh, Oh) {
      let vh = bh % 2 ? 2 : 1;
      ! function(hh, bh, Bh, xh, Vh) {
        for (let kh = 0; kh <= xh.length; kh++) {
          let Oh = kh ? xh[kh - 1].to : bh,
            vh = kh < xh.length ? xh[kh].from : Bh,
            Zh = kh ? 256 : Vh;
          for (let bh = Oh, Bh = Zh, xh = Zh; bh < vh; bh++) {
            let Vh = Xb(hh.charCodeAt(bh));
            512 == Vh ? Vh = Bh : 8 == Vh && 4 == xh && (Vh = 16), lb[bh] = 4 == Vh ? 2 : Vh, 7 & Vh && (xh = Vh), Bh = Vh
          }
          for (let hh = Oh, bh = Zh, xh = Zh; hh < vh; hh++) {
            let Vh = lb[hh];
            if (128 == Vh) hh < vh - 1 && bh == lb[hh + 1] && 24 & bh ? Vh = lb[hh] = bh : lb[hh] = 256;
            else if (64 == Vh) {
              let Vh = hh + 1;
              for (; Vh < vh && 64 == lb[Vh];) Vh++;
              let kh = hh && 8 == bh || Vh < Bh && 8 == lb[Vh] ? 1 == xh ? 1 : 8 : 256;
              for (let bh = hh; bh < Vh; bh++) lb[bh] = kh;
              hh = Vh - 1
            } else 8 == Vh && 1 == xh && (lb[hh] = 1);
            bh = Vh, 7 & Vh && (xh = Vh)
          }
        }
      }(hh, Vh, kh, xh, vh),
      function(hh, bh, Bh, xh, Vh) {
        let kh = 1 == Vh ? 2 : 1;
        for (let Oh = 0, vh = 0, Zh = 0; Oh <= xh.length; Oh++) {
          let Rh = Oh ? xh[Oh - 1].to : bh,
            nh = Oh < xh.length ? xh[Oh].from : Bh;
          for (let bh, Bh, xh, Oh = Rh; Oh < nh; Oh++)
            if (Bh = tb[bh = hh.charCodeAt(Oh)])
              if (Bh < 0) {
                for (let hh = vh - 3; hh >= 0; hh -= 3)
                  if (fb[hh + 1] == -Bh) {
                    let bh = fb[hh + 2],
                      Bh = 2 & bh ? Vh : 4 & bh ? 1 & bh ? kh : Vh : 0;
                    Bh && (lb[Oh] = lb[fb[hh]] = Bh), vh = hh;
                    break
                  }
              } else {
                if (189 == fb.length) break;
                fb[vh++] = Oh, fb[vh++] = bh, fb[vh++] = Zh
              }
          else if (2 == (xh = lb[Oh]) || 1 == xh) {
            let hh = xh == Vh;
            Zh = hh ? 0 : 1;
            for (let bh = vh - 3; bh >= 0; bh -= 3) {
              let Bh = fb[bh + 2];
              if (2 & Bh) break;
              if (hh) fb[bh + 2] |= 2;
              else {
                if (4 & Bh) break;
                fb[bh + 2] |= 4
              }
            }
          }
        }
      }(hh, Vh, kh, xh, vh),
      function(hh, bh, Bh, xh) {
        for (let Vh = 0, kh = xh; Vh <= Bh.length; Vh++) {
          let Oh = Vh ? Bh[Vh - 1].to : hh,
            vh = Vh < Bh.length ? Bh[Vh].from : bh;
          for (let Zh = Oh; Zh < vh;) {
            let Oh = lb[Zh];
            if (256 == Oh) {
              let Oh = Zh + 1;
              for (;;)
                if (Oh == vh) {
                  if (Vh == Bh.length) break;
                  Oh = Bh[Vh++].to, vh = Vh < Bh.length ? Bh[Vh].from : bh
                } else {
                  if (256 != lb[Oh]) break;
                  Oh++
                } let Rh = 1 == kh,
                nh = Rh == (1 == (Oh < bh ? lb[Oh] : xh)) ? Rh ? 1 : 2 : xh;
              for (let bh = Oh, xh = Vh, kh = xh ? Bh[xh - 1].to : hh; bh > Zh;) bh == kh && (bh = Bh[--xh].from, kh = xh ? Bh[xh - 1].to : hh), lb[--bh] = nh;
              Zh = Oh
            } else kh = Oh, Zh++
          }
        }
      }(Vh, kh, xh, vh), Cb(hh, Vh, kh, bh, Bh, xh, Oh)
    }

    function Yb(hh, bh, Bh) {
      if (!hh) return [new mb(0, 0, bh == ob ? 1 : 0)];
      if (bh == nb && !Bh.length && !Kb.test(hh)) return Qb(hh.length);
      if (Bh.length)
        for (; hh.length > lb.length;) lb[lb.length] = 256;
      let xh = [],
        Vh = bh == nb ? 0 : 1;
      return ib(hh, Vh, Vh, Bh, 0, hh.length, xh), xh
    }

    function Qb(hh) {
      return [new mb(0, hh, 0)]
    }
    let Lb = "";

    function pb(hh, bh, Bh, Vh, kh) {
      var Oh;
      let vh = Vh.head - hh.from,
        Zh = mb.find(bh, vh, null !== (Oh = Vh.bidiLevel) && void 0 !== Oh ? Oh : -1, Vh.assoc),
        Rh = bh[Zh],
        nh = Rh.side(kh, Bh);
      if (vh == nh) {
        let hh = Zh += kh ? 1 : -1;
        if (hh < 0 || hh >= bh.length) return null;
        Rh = bh[Zh = hh], vh = Rh.side(!kh, Bh), nh = Rh.side(kh, Bh)
      }
      let oh = (0, xh.T)(hh.text, vh, Rh.forward(kh, Bh));
      (oh < Rh.from || oh > Rh.to) && (oh = nh), Lb = hh.text.slice(Math.min(vh, oh), Math.max(vh, oh));
      let Wh = Zh == (kh ? bh.length - 1 : 0) ? null : bh[Zh + (kh ? 1 : -1)];
      return Wh && oh == nh && Wh.level + (kh ? 0 : 1) < Rh.level ? xh.j.cursor(Wh.side(!kh, Bh) + hh.from, Wh.forward(kh, Bh) ? 1 : -1, Wh.level) : xh.j.cursor(oh + hh.from, Rh.forward(kh, Bh) ? -1 : 1, Rh.level)
    }

    function db(hh, bh, Bh) {
      for (let xh = bh; xh < Bh; xh++) {
        let bh = Xb(hh.charCodeAt(xh));
        if (1 == bh) return nb;
        if (2 == bh || 4 == bh) return ob
      }
      return nb
    }
    const Ib = xh.m.define(),
      Jb = xh.m.define(),
      Sb = xh.m.define(),
      ab = xh.m.define(),
      Nb = xh.m.define(),
      gb = xh.m.define(),
      Fb = xh.m.define(),
      sb = xh.m.define(),
      qb = xh.m.define(),
      zb = xh.m.define({
        combine: hh => hh.some((hh => hh))
      }),
      cb = xh.m.define({
        combine: hh => hh.some((hh => hh))
      }),
      Db = xh.m.define();
    class jb {
      constructor(hh, bh, Bh, xh, Vh) {
        let kh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = hh, this.y = bh, this.x = Bh, this.yMargin = xh, this.xMargin = Vh, this.isSnapshot = kh
      }
      map(hh) {
        return hh.empty ? this : new jb(this.range.map(hh), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(hh) {
        return this.range.to <= hh.doc.length ? this : new jb(xh.j.cursor(hh.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const eb = xh.z.define({
        map: (hh, bh) => hh.map(bh)
      }),
      Gb = xh.z.define();

    function yb(hh, bh, Bh) {
      let xh = hh.facet(ab);
      xh.length ? xh[0](bh) : window.onerror && window.onerror(String(bh), Bh, void 0, void 0, bh) || (Bh ? console.error(Bh + ":", bh) : console.error(bh))
    }
    const Pb = xh.m.define({
      combine: hh => !hh.length || hh[0]
    });
    let rb = 0;
    const Ub = xh.m.define({
      combine: hh => hh.filter(((bh, Bh) => {
        for (let xh = 0; xh < Bh; xh++)
          if (hh[xh].plugin == bh.plugin) return !1;
        return !0
      }))
    });
    class Ab {
      constructor(hh, bh, Bh, xh, Vh) {
        this.id = hh, this.create = bh, this.domEventHandlers = Bh, this.domEventObservers = xh, this.baseExtensions = Vh(this), this.extension = this.baseExtensions.concat(Ub.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(hh) {
        return this.baseExtensions.concat(Ub.of({
          plugin: this,
          arg: hh
        }))
      }
      static define(hh, bh) {
        const {
          eventHandlers: Bh,
          eventObservers: xh,
          provide: Vh,
          Cb: kh
        } = bh || {};
        return new Ab(rb++, hh, Bh, xh, (hh => {
          let bh = [];
          return kh && bh.push(hB.of((bh => {
            let Bh = bh.plugin(hh);
            return Bh ? kh(Bh) : Sh.none
          }))), Vh && bh.push(Vh(hh)), bh
        }))
      }
      static fromClass(hh, bh) {
        return Ab.define(((bh, Bh) => new hh(bh, Bh)), bh)
      }
    }
    class Mb {
      constructor(hh) {
        this.spec = hh, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(hh) {
        if (this.value) {
          if (this.mustUpdate) {
            let hh = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(hh)
            } catch (bh) {
              if (yb(hh.state, bh, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (Bh) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(hh, this.spec.arg)
        } catch (bh) {
          yb(hh.state, bh, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(hh) {
        var bh;
        if (null === (bh = this.value) || void 0 === bh ? void 0 : bh.destroy) try {
          this.value.destroy()
        } catch (Bh) {
          yb(hh.state, Bh, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const Eb = xh.m.define(),
      ub = xh.m.define(),
      hB = xh.m.define(),
      bB = xh.m.define(),
      BB = xh.m.define(),
      xB = xh.m.define(),
      VB = xh.m.define();

    function kB(hh, bh) {
      let Bh = hh.state.facet(VB);
      if (!Bh.length) return Bh;
      let Vh = Bh.map((bh => bh instanceof Function ? bh(hh) : bh)),
        kh = [];
      return xh.t.spans(Vh, bh.from, bh.to, {
        point() {},
        span(hh, Bh, xh, Vh) {
          let Oh = hh - bh.from,
            vh = Bh - bh.from,
            Zh = kh;
          for (let kh = xh.length - 1; kh >= 0; kh--, Vh--) {
            let hh, Bh = xh[kh].spec.bidiIsolate;
            if (null == Bh && (Bh = db(bh.text, Oh, vh)), Vh > 0 && Zh.length && (hh = Zh[Zh.length - 1]).to == Oh && hh.direction == Bh) hh.to = vh, Zh = hh.inner;
            else {
              let hh = {
                from: Oh,
                to: vh,
                direction: Bh,
                inner: []
              };
              Zh.push(hh), Zh = hh.inner
            }
          }
        }
      }), kh
    }
    const OB = xh.m.define();

    function vB(hh) {
      let bh = 0,
        Bh = 0,
        xh = 0,
        Vh = 0;
      for (let kh of hh.state.facet(OB)) {
        let Oh = kh(hh);
        Oh && (null != Oh.left && (bh = Math.max(bh, Oh.left)), null != Oh.right && (Bh = Math.max(Bh, Oh.right)), null != Oh.top && (xh = Math.max(xh, Oh.top)), null != Oh.bottom && (Vh = Math.max(Vh, Oh.bottom)))
      }
      return {
        left: bh,
        right: Bh,
        top: xh,
        bottom: Vh
      }
    }
    const ZB = xh.m.define();
    class RB {
      constructor(hh, bh, Bh, xh) {
        this.fromA = hh, this.toA = bh, this.fromB = Bh, this.toB = xh
      }
      join(hh) {
        return new RB(Math.min(this.fromA, hh.fromA), Math.max(this.toA, hh.toA), Math.min(this.fromB, hh.fromB), Math.max(this.toB, hh.toB))
      }
      addToSet(hh) {
        let bh = hh.length,
          Bh = this;
        for (; bh > 0; bh--) {
          let xh = hh[bh - 1];
          if (!(xh.fromA > Bh.toA)) {
            if (xh.toA < Bh.fromA) break;
            Bh = Bh.join(xh), hh.splice(bh - 1, 1)
          }
        }
        return hh.splice(bh, 0, Bh), hh
      }
      static extendWithRanges(hh, bh) {
        if (0 == bh.length) return hh;
        let Bh = [];
        for (let xh = 0, Vh = 0, kh = 0;;) {
          let Oh = xh < hh.length ? hh[xh].fromB : 1e9,
            vh = Vh < bh.length ? bh[Vh] : 1e9,
            Zh = Math.min(Oh, vh);
          if (1e9 == Zh) break;
          let Rh = Zh + kh,
            nh = Zh,
            oh = Rh;
          for (;;)
            if (Vh < bh.length && bh[Vh] <= nh) {
              let Bh = bh[Vh + 1];
              Vh += 2, nh = Math.max(nh, Bh);
              for (let bh = xh; bh < hh.length && hh[bh].fromB <= nh; bh++) kh = hh[bh].toA - hh[bh].toB;
              oh = Math.max(oh, Bh + kh)
            } else {
              if (!(xh < hh.length && hh[xh].fromB <= nh)) break;
              {
                let bh = hh[xh++];
                nh = Math.max(nh, bh.toB), oh = Math.max(oh, bh.toA), kh = bh.toA - bh.toB
              }
            } Bh.push(new RB(Rh, oh, Zh, nh))
        }
        return Bh
      }
    }
    class nB {
      constructor(hh, bh, Bh) {
        this.view = hh, this.state = bh, this.transactions = Bh, this.flags = 0, this.startState = hh.state, this.changes = xh.ChangeSet.empty(this.startState.doc.length);
        for (let xh of Bh) this.changes = this.changes.compose(xh.changes);
        let Vh = [];
        this.changes.iterChangedRanges(((hh, bh, Bh, xh) => Vh.push(new RB(hh, bh, Bh, xh)))), this.changedRanges = Vh
      }
      static create(hh, bh, Bh) {
        return new nB(hh, bh, Bh)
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
        return this.transactions.some((hh => hh.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const oB = [];
    class WB {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = hh, this.length = bh, this.flags = Bh, this.parent = null, hh.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return oB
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
      sync(hh) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let hh = this.domAttrs;
          hh && function(hh, bh) {
            for (let Bh = hh.attributes.length - 1; Bh >= 0; Bh--) {
              let xh = hh.attributes[Bh].name;
              null == bh[xh] && hh.removeAttribute(xh)
            }
            for (let Bh in bh) {
              let xh = bh[Bh];
              "style" == Bh ? hh.style.cssText = xh : hh.getAttribute(Bh) != xh && hh.setAttribute(Bh, xh)
            }
          }(this.dom, hh)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(hh) {
        this.dom = hh, hh.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let Bh of this.children) {
          if (Bh == hh) return bh;
          bh += Bh.length + Bh.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(hh) {
        return this.posBefore(hh) + hh.length
      }
      covers(hh) {
        return !0
      }
      coordsIn(hh, bh) {
        return null
      }
      domPosFor(hh, bh) {
        let Bh = Gh(this.dom),
          xh = this.length ? hh > 0 : bh > 0;
        return new Zb(this.parent.dom, Bh + (xh ? 1 : 0), 0 == hh || hh == this.length)
      }
      markDirty(hh) {
        this.flags &= -3, hh && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let hh = this; hh; hh = hh.parent)
          if (hh instanceof tB) return hh;
        return null
      }
      static get(hh) {
        return hh.cmTile
      }
    }
    class TB extends WB {
      constructor(hh) {
        super(hh, 0), this._children = []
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
      append(hh) {
        this.children.push(hh), hh.parent = this
      }
      sync(hh) {
        if (2 & this.flags) return;
        super.sync(hh);
        let bh, Bh = this.dom,
          xh = null,
          Vh = (null === hh || void 0 === hh ? void 0 : hh.node) == Bh ? hh : null,
          kh = 0;
        for (let Oh of this.children) {
          if (Oh.sync(hh), kh += Oh.length + Oh.breakAfter, bh = xh ? xh.nextSibling : Bh.firstChild, Vh && bh != Oh.dom && (Vh.written = !0), Oh.dom.parentNode == Bh)
            for (; bh && bh != Oh.dom;) bh = HB(bh);
          else Bh.insertBefore(Oh.dom, bh);
          xh = Oh.dom
        }
        for (bh = xh ? xh.nextSibling : Bh.firstChild, Vh && bh && (Vh.written = !0); bh;) bh = HB(bh);
        this.length = kh
      }
    }

    function HB(hh) {
      let bh = hh.nextSibling;
      return hh.parentNode.removeChild(hh), bh
    }
    class tB extends TB {
      constructor(hh, bh) {
        super(bh), this.view = hh
      }
      owns(hh) {
        for (; hh; hh = hh.parent)
          if (hh == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(hh) {
        for (;;) {
          if (!hh) return null;
          let bh = WB.get(hh);
          if (bh && this.owns(bh)) return bh;
          hh = hh.parentNode
        }
      }
      blockTiles(hh) {
        for (let bh = [], Bh = this, xh = 0, Vh = 0;;)
          if (xh == Bh.children.length) {
            if (!bh.length) return;
            Bh = Bh.parent, Bh.breakAfter && Vh++, xh = bh.pop()
          } else {
            let kh = Bh.children[xh++];
            if (kh instanceof fB) bh.push(xh), Bh = kh, xh = 0;
            else {
              let bh = Vh + kh.length,
                Bh = hh(kh, Vh);
              if (void 0 !== Bh) return Bh;
              Vh = bh + kh.breakAfter
            }
          }
      }
      resolveBlock(hh, bh) {
        let Bh, xh, Vh = -1,
          kh = -1;
        if (this.blockTiles(((Oh, vh) => {
            let Zh = vh + Oh.length;
            if (hh >= vh && hh <= Zh) {
              if (Oh.isWidget() && bh >= -1 && bh <= 1) {
                if (32 & Oh.flags) return !0;
                16 & Oh.flags && (Bh = void 0)
              }(vh < hh || hh == Zh && (bh < -1 ? Oh.length : Oh.covers(1))) && (!Bh || !Oh.isWidget() && Bh.isWidget()) && (Bh = Oh, Vh = hh - vh), (Zh > hh || hh == vh && (bh > 1 ? Oh.length : Oh.covers(-1))) && (!xh || !Oh.isWidget() && xh.isWidget()) && (xh = Oh, kh = hh - vh)
            }
          })), !Bh && !xh) throw new Error("No tile at position " + hh);
        return Bh && bh < 0 || !xh ? {
          tile: Bh,
          offset: Vh
        } : {
          tile: xh,
          offset: kh
        }
      }
    }
    class fB extends TB {
      constructor(hh, bh) {
        super(hh), this.wrapper = bh
      }
      isBlock() {
        return !0
      }
      covers(hh) {
        return !!this.children.length && (hh < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (hh, bh) {
        let Bh = new fB(bh || document.createElement(hh.tagName), hh);
        return bh || (Bh.flags |= 4), Bh
      }
    }
    class XB extends TB {
      constructor(hh, bh) {
        super(hh), this.attrs = bh
      }
      isLine() {
        return !0
      }
      static start(hh, bh, Bh) {
        let xh = new XB(bh || document.createElement("div"), hh);
        return bh && Bh || (xh.flags |= 4), xh
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(hh, bh, Bh) {
        let xh = null,
          Vh = -1,
          kh = null,
          Oh = -1;
        ! function hh(vh, Zh) {
          for (let Rh = 0, nh = 0; Rh < vh.children.length && nh <= Zh; Rh++) {
            let oh = vh.children[Rh],
              Wh = nh + oh.length;
            Wh >= Zh && (oh.isComposite() ? hh(oh, Zh - nh) : (!kh || kh.isHidden && (bh > 0 || Bh && KB(kh, oh))) && (Wh > Zh || 32 & oh.flags) ? (kh = oh, Oh = Zh - nh) : (nh < Zh || 16 & oh.flags && !oh.isHidden) && (xh = oh, Vh = Zh - nh)), nh = Wh
          }
        }(this, hh);
        let vh = (bh < 0 ? xh : kh) || xh || kh;
        return vh ? {
          tile: vh,
          offset: vh == xh ? Vh : Oh
        } : null
      }
      coordsIn(hh, bh) {
        let Bh = this.resolveInline(hh, bh, !0);
        return Bh ? Bh.tile.coordsIn(Math.max(0, Bh.offset), bh) : function(hh) {
          let bh = hh.dom.lastChild;
          if (!bh) return hh.dom.getBoundingClientRect();
          let Bh = jh(bh);
          return Bh[Bh.length - 1] || null
        }(this)
      }
      domIn(hh, bh) {
        let Bh = this.resolveInline(hh, bh);
        if (Bh) {
          let {
            tile: hh,
            offset: xh
          } = Bh;
          if (this.dom.contains(hh.dom)) return hh.isText() ? new Zb(hh.dom, Math.min(hh.dom.nodeValue.length, xh)) : hh.domPosFor(xh, 16 & hh.flags ? 1 : 32 & hh.flags ? -1 : bh);
          let Vh = Bh.tile.parent,
            kh = !1;
          for (let bh of Vh.children) {
            if (kh) return new Zb(bh.dom, 0);
            bh == Bh.tile && (kh = !0)
          }
        }
        return new Zb(this.dom, 0)
      }
    }

    function KB(hh, bh) {
      let Bh = hh.coordsIn(0, 1),
        xh = bh.coordsIn(0, 1);
      return Bh && xh && xh.top < Bh.bottom
    }
    class mB extends TB {
      constructor(hh, bh) {
        super(hh), this.mark = bh
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (hh, bh) {
        let Bh = new mB(bh || document.createElement(hh.tagName), hh);
        return bh || (Bh.flags |= 4), Bh
      }
    }
    class wB extends WB {
      constructor(hh, bh) {
        super(hh, bh.length), this.text = bh
      }
      sync(hh) {
        2 & this.flags || (super.sync(hh), this.dom.nodeValue != this.text && (hh && hh.node == this.dom && (hh.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(hh, bh) {
        let Bh = this.dom.nodeValue.length;
        hh > Bh && (hh = Bh);
        let xh = hh,
          Vh = hh,
          kh = 0;
        0 == hh && bh < 0 || hh == Bh && bh >= 0 ? ih.chrome || ih.gecko || (hh ? (xh--, kh = 1) : Vh < Bh && (Vh++, kh = -1)) : bh < 0 ? xh-- : Vh < Bh && Vh++;
        let Oh = xb(this.dom, xh, Vh).getClientRects();
        if (!Oh.length) return null;
        let vh = Oh[(kh ? kh < 0 : bh >= 0) ? 0 : Oh.length - 1];
        return ih.safari && !kh && 0 == vh.width && (vh = Array.prototype.find.call(Oh, (hh => hh.width)) || vh), kh ? Uh(vh, kh < 0) : vh || null
      }
      static of (hh, bh) {
        let Bh = new wB(bh || document.createTextNode(hh), hh);
        return bh || (Bh.flags |= 2), Bh
      }
    }
    class lB extends WB {
      constructor(hh, bh, Bh, xh) {
        super(hh, bh, xh), this.widget = Bh
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(hh) {
        return !(48 & this.flags) && (this.flags & (hh < 0 ? 64 : 128)) > 0
      }
      coordsIn(hh, bh) {
        return this.coordsInWidget(hh, bh, !1)
      }
      coordsInWidget(hh, bh, Bh) {
        let xh = this.widget.coordsAt(this.dom, hh, bh);
        if (xh) return xh;
        if (Bh) return Uh(this.dom.getBoundingClientRect(), this.length ? 0 == hh : bh <= 0);
        {
          let bh = this.dom.getClientRects(),
            Bh = null;
          if (!bh.length) return null;
          let xh = !!(16 & this.flags) || !(32 & this.flags) && hh > 0;
          for (let Vh = xh ? bh.length - 1 : 0; Bh = bh[Vh], !(hh > 0 ? 0 == Vh : Vh == bh.length - 1 || Bh.top < Bh.bottom); Vh += xh ? -1 : 1);
          return Uh(Bh, !xh)
        }
      }
      get overrideDOMText() {
        if (!this.length) return xh.C.empty;
        let {
          root: hh
        } = this;
        if (!hh) return xh.C.empty;
        let bh = this.posAtStart;
        return hh.view.state.doc.slice(bh, bh + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (hh, bh, Bh, xh, Vh) {
        return Vh || (Vh = hh.toDOM(bh), hh.editable || (Vh.contentEditable = "false")), new lB(Vh, Bh, hh, xh)
      }
    }
    class CB extends WB {
      constructor(hh) {
        let bh = document.createElement("img");
        bh.className = "cm-widgetBuffer", bh.setAttribute("aria-hidden", "true"), super(bh, 0, hh)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return xh.C.empty
      }
      coordsIn(hh) {
        return this.dom.getBoundingClientRect()
      }
    }
    class iB {
      constructor(hh) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = hh
      }
      advance(hh, bh, Bh) {
        let {
          tile: xh,
          index: Vh,
          beforeBreak: kh,
          parents: Oh
        } = this;
        for (; hh || bh > 0;)
          if (xh.isComposite())
            if (kh) {
              if (!hh) break;
              Bh && Bh.break(), hh--, kh = !1
            } else if (Vh == xh.children.length) {
          if (!hh && !Oh.length) break;
          Bh && Bh.leave(xh), kh = !!xh.breakAfter, ({
            tile: xh,
            index: Vh
          } = Oh.pop()), Vh++
        } else {
          let vh = xh.children[Vh],
            Zh = vh.breakAfter;
          !(bh > 0 ? vh.length <= hh : vh.length < hh) || Bh && !1 === Bh.skip(vh, 0, vh.length) && vh.isComposite ? (Oh.push({
            tile: xh,
            index: Vh
          }), xh = vh, Vh = 0, Bh && vh.isComposite() && Bh.enter(vh)) : (kh = !!Zh, Vh++, hh -= vh.length)
        } else if (Vh == xh.length) kh = !!xh.breakAfter, ({
          tile: xh,
          index: Vh
        } = Oh.pop()), Vh++;
        else {
          if (!hh) break;
          {
            let bh = Math.min(hh, xh.length - Vh);
            Bh && Bh.skip(xh, Vh, Vh + bh), hh -= bh, Vh += bh
          }
        }
        return this.tile = xh, this.index = Vh, this.beforeBreak = kh, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class YB {
      constructor(hh, bh, Bh, xh) {
        this.from = hh, this.to = bh, this.wrapper = Bh, this.rank = xh
      }
    }
    class QB {
      constructor(hh, bh, Bh) {
        this.cache = hh, this.root = bh, this.blockWrappers = Bh, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(hh, bh, Bh, xh) {
        var Vh;
        this.flushBuffer();
        let kh = this.ensureMarks(bh, Bh),
          Oh = kh.lastChild;
        if (Oh && Oh.isText() && !(8 & Oh.flags) && Oh.length + hh.length < 512) {
          this.cache.reused.set(Oh, 2), (kh.children[kh.children.length - 1] = new wB(Oh.dom, Oh.text + hh)).parent = kh
        } else kh.append(xh || wB.of(hh, null === (Vh = this.cache.find(wB)) || void 0 === Vh ? void 0 : Vh.dom));
        this.pos += hh.length, this.afterWidget = null
      }
      addComposition(hh, bh) {
        let Bh = this.curLine;
        Bh.dom != bh.line.dom && (Bh.setDOM(this.cache.reused.has(bh.line) ? aB(bh.line.dom) : bh.line.dom), this.cache.reused.set(bh.line, 2));
        let xh = Bh;
        for (let Oh = bh.marks.length - 1; Oh >= 0; Oh--) {
          let hh = bh.marks[Oh],
            Bh = xh.lastChild;
          if (Bh instanceof mB && Bh.mark.eq(hh.mark)) Bh.dom != hh.dom && Bh.setDOM(aB(hh.dom)), xh = Bh;
          else {
            if (this.cache.reused.get(hh)) {
              let bh = WB.get(hh.dom);
              bh && bh.setDOM(aB(hh.dom))
            }
            let bh = mB.of(hh.mark, hh.dom);
            xh.append(bh), xh = bh
          }
          this.cache.reused.set(hh, 2)
        }
        let Vh = WB.get(hh.text);
        Vh && this.cache.reused.set(Vh, 2);
        let kh = new wB(hh.text, hh.text.nodeValue);
        kh.flags |= 8, xh.append(kh)
      }
      addInlineWidget(hh, bh, Bh) {
        let xh = this.afterWidget && 48 & hh.flags && (48 & this.afterWidget.flags) == (48 & hh.flags);
        xh || this.flushBuffer();
        let Vh = this.ensureMarks(bh, Bh);
        xh || 16 & hh.flags || Vh.append(this.getBuffer(1)), Vh.append(hh), this.pos += hh.length, this.afterWidget = hh
      }
      addMark(hh, bh, Bh) {
        this.flushBuffer(), this.ensureMarks(bh, Bh).append(hh), this.pos += hh.length, this.afterWidget = null
      }
      addBlockWidget(hh) {
        this.getBlockPos().append(hh), this.pos += hh.length, this.lastBlock = hh, this.endLine()
      }
      continueWidget(hh) {
        (this.afterWidget || this.lastBlock).length += hh, this.pos += hh
      }
      addLineStart(hh, bh) {
        var Bh;
        hh || (hh = SB);
        let xh = XB.start(hh, bh || (null === (Bh = this.cache.find(XB)) || void 0 === Bh ? void 0 : Bh.dom), !!bh);
        this.getBlockPos().append(this.lastBlock = this.curLine = xh)
      }
      addLine(hh) {
        this.getBlockPos().append(hh), this.pos += hh.length, this.lastBlock = hh, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(hh) {
        this.blockPosCovered() || this.addLineStart(hh)
      }
      ensureLine(hh) {
        this.curLine || this.addLineStart(hh)
      }
      ensureMarks(hh, bh) {
        var Bh;
        let xh = this.curLine;
        for (let Vh = hh.length - 1; Vh >= 0; Vh--) {
          let kh, Oh = hh[Vh];
          if (bh > 0 && (kh = xh.lastChild) && kh instanceof mB && kh.mark.eq(Oh)) xh = kh, bh--;
          else {
            let hh = mB.of(Oh, null === (Bh = this.cache.find(mB, (hh => hh.mark.eq(Oh)))) || void 0 === Bh ? void 0 : Bh.dom);
            xh.append(hh), xh = hh, bh = 0
          }
        }
        return xh
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let hh = this.curLine.lastChild;
          hh && JB(this.curLine, !1) && ("BR" == hh.dom.nodeName || !hh.isWidget() || ih.ios && JB(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(gB, 0, 32) || new lB(gB.toDOM(), 0, gB, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let hh = this.wrappers.length - 1; hh >= 0; hh--) this.wrappers[hh].to < this.pos && this.wrappers.splice(hh, 1);
        for (let hh = this.blockWrappers; hh.value && hh.from <= this.pos; hh.next())
          if (hh.to >= this.pos) {
            let bh = new YB(hh.from, hh.to, hh.value, hh.rank),
              Bh = this.wrappers.length;
            for (; Bh > 0 && (this.wrappers[Bh - 1].rank - bh.rank || this.wrappers[Bh - 1].to - bh.to) < 0;) Bh--;
            this.wrappers.splice(Bh, 0, bh)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var hh;
        this.updateBlockWrappers();
        let bh = this.root;
        for (let Bh of this.wrappers) {
          let xh = bh.lastChild;
          if (Bh.from < this.pos && xh instanceof fB && xh.wrapper.eq(Bh.wrapper)) bh = xh;
          else {
            let xh = fB.of(Bh.wrapper, null === (hh = this.cache.find(fB, (hh => hh.wrapper.eq(Bh.wrapper)))) || void 0 === hh ? void 0 : hh.dom);
            bh.append(xh), bh = xh
          }
        }
        return bh
      }
      blockPosCovered() {
        let hh = this.lastBlock;
        return null != hh && !hh.breakAfter && (!hh.isWidget() || (160 & hh.flags) > 0)
      }
      getBuffer(hh) {
        let bh = 2 | (hh < 0 ? 16 : 32),
          Bh = this.cache.find(CB, void 0, 1);
        return Bh && (Bh.flags = bh), Bh || new CB(bh)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class LB {
      constructor(hh) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = hh.iter()
      }
      skip(hh) {
        this.textOff + hh <= this.text.length ? this.textOff += hh : (this.skipCount += hh - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(hh) {
        if (this.textOff == this.text.length) {
          let {
            value: bh,
            lineBreak: Bh,
            done: xh
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, xh) throw new Error("Ran out of text content when drawing inline views");
          this.text = bh;
          let Vh = this.textOff = Math.min(hh, bh.length);
          return Bh ? null : bh.slice(0, Vh)
        }
        let bh = Math.min(this.text.length, this.textOff + hh),
          Bh = this.text.slice(this.textOff, bh);
        return this.textOff = bh, Bh
      }
    }
    const pB = [lB, XB, wB, mB, CB, fB, tB];
    for (let SO = 0; SO < pB.length; SO++) pB[SO].bucket = SO;
    class dB {
      constructor(hh) {
        this.view = hh, this.buckets = pB.map((() => [])), this.index = pB.map((() => 0)), this.reused = new Map
      }
      add(hh) {
        let bh = hh.constructor.bucket,
          Bh = this.buckets[bh];
        Bh.length < 6 ? Bh.push(hh) : Bh[this.index[bh] = (this.index[bh] + 1) % 6] = hh
      }
      find(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          xh = hh.bucket,
          Vh = this.buckets[xh],
          kh = this.index[xh];
        for (let Oh = Vh.length - 1; Oh >= 0; Oh--) {
          let hh = (Oh + kh) % Vh.length,
            vh = Vh[hh];
          if ((!bh || bh(vh)) && !this.reused.has(vh)) return Vh.splice(hh, 1), hh < kh && this.index[xh]--, this.reused.set(vh, Bh), vh
        }
        return null
      }
      findWidget(hh, bh, Bh) {
        let xh = this.buckets[0];
        if (xh.length)
          for (let Vh = 0, kh = 0;; Vh++) {
            if (Vh == xh.length) {
              if (kh) return null;
              kh = 1, Vh = 0
            }
            let Oh = xh[Vh];
            if (!this.reused.has(Oh) && (0 == kh ? Oh.widget.compare(hh) : Oh.widget.constructor == hh.constructor && hh.updateDOM(Oh.dom, this.view, Oh.widget))) return xh.splice(Vh, 1), Vh < this.index[0] && this.index[0]--, Oh.widget == hh && Oh.length == bh && (497 & Oh.flags) == Bh ? (this.reused.set(Oh, 1), Oh) : (this.reused.set(Oh, 2), new lB(Oh.dom, bh, hh, -498 & Oh.flags | Bh))
          }
      }
      reuse(hh) {
        return this.reused.set(hh, 1), hh
      }
      maybeReuse(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(hh)) return this.reused.set(hh, bh), hh.dom
      }
      clear() {
        for (let hh = 0; hh < this.buckets.length; hh++) this.buckets[hh].length = this.index[hh] = 0
      }
    }
    class IB {
      constructor(hh, bh, Bh, Vh, kh) {
        this.view = hh, this.Cb = Vh, this.disallowBlockEffectsFor = kh, this.openWidget = !1, this.openMarks = 0, this.cache = new dB(hh), this.text = new LB(hh.state.doc), this.builder = new QB(this.cache, new tB(hh, hh.contentDOM), xh.t.iter(Bh)), this.cache.reused.set(bh, 2), this.old = new iB(bh), this.reuseWalker = {
          skip: (hh, bh, Bh) => {
            if (this.cache.add(hh), hh.isComposite()) return !1
          },
          enter: hh => this.cache.add(hh),
          leave: () => {},
          break: () => {}
        }
      }
      run(hh, bh) {
        let Bh = bh && this.getCompositionContext(bh.text);
        for (let xh = 0, Vh = 0, kh = 0;;) {
          let Oh = kh < hh.length ? hh[kh++] : null,
            vh = Oh ? Oh.fromA : this.old.root.length;
          if (vh > xh) {
            let hh = vh - xh;
            this.preserve(hh, !kh, !Oh), xh = vh, Vh += hh
          }
          if (!Oh) break;
          bh && Oh.fromA <= bh.range.fromA && Oh.toA >= bh.range.toA ? (this.forward(Oh.fromA, bh.range.fromA, bh.range.fromA < bh.range.toA ? 1 : -1), this.emit(Vh, bh.range.fromB), this.cache.clear(), this.builder.addComposition(bh, Bh), this.text.skip(bh.range.toB - bh.range.fromB), this.forward(bh.range.fromA, Oh.toA), this.emit(bh.range.toB, Oh.toB)) : (this.forward(Oh.fromA, Oh.toA), this.emit(Vh, Oh.toB)), Vh = Oh.toB, xh = Oh.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(hh, bh, Bh) {
        let xh = function(hh) {
            let bh = [];
            for (let Bh = hh.parents.length; Bh > 1; Bh--) {
              let xh = Bh == hh.parents.length ? hh.tile : hh.parents[Bh].tile;
              xh instanceof mB && bh.push(xh.mark)
            }
            return bh
          }(this.old),
          Vh = this.openMarks;
        this.old.advance(hh, Bh ? 1 : -1, {
          skip: (hh, bh, Bh) => {
            if (hh.isWidget())
              if (this.openWidget) this.builder.continueWidget(Bh - bh);
              else {
                let kh = Bh > 0 || bh < hh.length ? lB.of(hh.widget, this.view, Bh - bh, 496 & hh.flags, this.cache.maybeReuse(hh)) : this.cache.reuse(hh);
                256 & kh.flags ? (kh.flags &= -2, this.builder.addBlockWidget(kh)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(kh, xh, Vh), Vh = xh.length)
              }
            else if (hh.isText()) this.builder.ensureLine(null), bh || Bh != hh.length || this.cache.reused.has(hh) ? (this.cache.add(hh), this.builder.addText(hh.text.slice(bh, Bh), xh, Vh)) : this.builder.addText(hh.text, xh, Vh, this.cache.reuse(hh)), Vh = xh.length;
            else if (hh.isLine()) hh.flags &= -2, this.cache.reused.set(hh, 1), this.builder.addLine(hh);
            else if (hh instanceof CB) this.cache.add(hh);
            else {
              if (!(hh instanceof mB)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(hh, xh, Vh), this.cache.reused.set(hh, 1), Vh = xh.length
            }
            this.openWidget = !1
          },
          enter: hh => {
            hh.isLine() ? this.builder.addLineStart(hh.attrs, this.cache.maybeReuse(hh)) : (this.cache.add(hh), hh instanceof mB && xh.unshift(hh.mark)), this.openWidget = !1
          },
          leave: hh => {
            hh.isLine() ? xh.length && (xh.length = Vh = 0) : hh instanceof mB && (xh.shift(), Vh = Math.min(Vh, xh.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(hh)
      }
      emit(hh, bh) {
        let Bh = null,
          Vh = this.builder,
          kh = 0,
          Oh = xh.t.spans(this.Cb, hh, bh, {
            point: (hh, bh, xh, Oh, vh, Zh) => {
              if (xh instanceof gh) {
                if (this.disallowBlockEffectsFor[Zh]) {
                  if (xh.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (bh > this.view.state.doc.lineAt(hh).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (kh = Oh.length, vh > Oh.length) Vh.continueWidget(bh - hh);
                else {
                  let kh = xh.widget || (xh.block ? NB.block : NB.inline),
                    Zh = function(hh) {
                      let bh = hh.isReplace ? (hh.startSide < 0 ? 64 : 0) | (hh.endSide > 0 ? 128 : 0) : hh.startSide > 0 ? 32 : 16;
                      hh.block && (bh |= 256);
                      return bh
                    }(xh),
                    Rh = this.cache.findWidget(kh, bh - hh, Zh) || lB.of(kh, this.view, bh - hh, Zh);
                  xh.block ? (xh.startSide > 0 && Vh.addLineStartIfNotCovered(Bh), Vh.addBlockWidget(Rh)) : (Vh.ensureLine(Bh), Vh.addInlineWidget(Rh, Oh, vh))
                }
                Bh = null
              } else Bh = function(hh, bh) {
                let Bh = bh.spec.attributes,
                  xh = bh.spec.class;
                if (!Bh && !xh) return hh;
                hh || (hh = {
                  class: "cm-line"
                });
                Bh && Yh(Bh, hh);
                xh && (hh.class += " " + xh);
                return hh
              }(Bh, xh);
              bh > hh && this.text.skip(bh - hh)
            },
            span: (hh, bh, xh, kh) => {
              for (let Oh = hh; Oh < bh;) {
                let vh = this.text.next(Math.min(512, bh - Oh));
                null == vh ? (Vh.addLineStartIfNotCovered(Bh), Vh.addBreak(), Oh++) : (Vh.ensureLine(Bh), Vh.addText(vh, xh, Oh == hh ? kh : xh.length), Oh += vh.length), Bh = null
              }
            }
          });
        Vh.addLineStartIfNotCovered(Bh), this.openWidget = Oh > kh, this.openMarks = Oh
      }
      forward(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        bh - hh <= 10 ? this.old.advance(bh - hh, Bh, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(bh - hh - 10, -1), this.old.advance(5, Bh, this.reuseWalker))
      }
      getCompositionContext(hh) {
        let bh = [],
          Bh = null;
        for (let xh = hh.parentNode;; xh = xh.parentNode) {
          let hh = WB.get(xh);
          if (xh == this.view.contentDOM) break;
          hh instanceof mB ? bh.push(hh) : (null === hh || void 0 === hh ? void 0 : hh.isLine()) ? Bh = hh : hh instanceof fB || ("DIV" != xh.nodeName || Bh || xh == this.view.contentDOM ? Bh || bh.push(mB.of(new ah({
            tagName: xh.nodeName.toLowerCase(),
            attributes: dh(xh)
          }), xh)) : Bh = new XB(xh, SB))
        }
        return {
          line: Bh,
          marks: bh
        }
      }
    }

    function JB(hh, bh) {
      let Bh = hh => {
        for (let xh of hh.children)
          if ((bh ? xh.isText() : xh.length) || Bh(xh)) return !0;
        return !1
      };
      return Bh(hh)
    }
    const SB = {
      class: "cm-line"
    };

    function aB(hh) {
      let bh = WB.get(hh);
      return bh && bh.setDOM(hh.cloneNode()), hh
    }
    class NB extends Ih {
      constructor(hh) {
        super(), this.tag = hh
      }
      eq(hh) {
        return hh.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(hh) {
        return hh.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    NB.inline = new NB("span"), NB.block = new NB("div");
    const gB = new class extends Ih {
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
    class FB {
      constructor(hh) {
        this.view = hh, this.Cb = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Sh.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new tB(hh, hh.contentDOM), this.updateInner([new RB(0, 0, 0, hh.state.doc.length)], null)
      }
      update(hh) {
        var bh;
        let Bh = hh.changedRanges;
        this.minWidth > 0 && Bh.length && (Bh.every((hh => {
          let {
            fromA: bh,
            toA: Bh
          } = hh;
          return Bh < this.minWidthFrom || bh > this.minWidthTo
        })) ? (this.minWidthFrom = hh.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = hh.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(hh);
        let Vh = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (bh = this.domChanged) || void 0 === bh ? void 0 : bh.newSel) ? Vh = this.domChanged.newSel.head : function(hh, bh) {
          let Bh = !1;
          bh && hh.iterChangedRanges(((hh, xh) => {
            hh < bh.to && xh > bh.from && (Bh = !0)
          }));
          return Bh
        }(hh.changes, this.hasComposition) || hh.selectionSet || (Vh = hh.state.selection.main.head));
        let kh = Vh > -1 ? function(hh, bh, Bh) {
          let xh = qB(hh, Bh);
          if (!xh) return null;
          let {
            node: Vh,
            from: kh,
            to: Oh
          } = xh, vh = Vh.nodeValue;
          if (/[\n\r]/.test(vh)) return null;
          if (hh.state.doc.sliceString(xh.from, xh.to) != vh) return null;
          let Zh = bh.invertedDesc;
          return {
            range: new RB(Zh.mapPos(kh), Zh.mapPos(Oh), kh, Oh),
            text: Vh
          }
        }(this.view, hh.changes, Vh) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: bh,
            to: xh
          } = this.hasComposition;
          Bh = new RB(bh, xh, hh.changes.mapPos(bh, -1), hh.changes.mapPos(xh, 1)).addToSet(Bh.slice())
        }
        this.hasComposition = kh ? {
          from: kh.range.fromB,
          to: kh.range.toB
        } : null, (ih.ie || ih.chrome) && !kh && hh && hh.state.doc.lines != hh.startState.doc.lines && (this.forceSelection = !0);
        let Oh = this.Cb,
          vh = this.blockWrappers;
        this.updateDeco();
        let Zh = function(hh, bh, Bh) {
          let Vh = new zB;
          return xh.t.compare(hh, bh, Bh, Vh), Vh.changes
        }(Oh, this.Cb, hh.changes);
        Zh.length && (Bh = RB.extendWithRanges(Bh, Zh));
        let Rh = function(hh, bh, Bh) {
          let Vh = new cB;
          return xh.t.compare(hh, bh, Bh, Vh), Vh.changes
        }(vh, this.blockWrappers, hh.changes);
        return Rh.length && (Bh = RB.extendWithRanges(Bh, Rh)), kh && !Bh.some((hh => hh.fromA <= kh.range.fromA && hh.toA >= kh.range.toA)) && (Bh = kh.range.addToSet(Bh.slice())), !(2 & this.tile.flags && 0 == Bh.length) && (this.updateInner(Bh, kh), hh.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(hh, bh) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: Bh
        } = this.view;
        Bh.ignore((() => {
          if (bh || hh.length) {
            let Bh = this.tile,
              xh = new IB(this.view, Bh, this.blockWrappers, this.Cb, this.dynamicDecorationMap);
            bh && WB.get(bh.text) && xh.cache.reused.set(WB.get(bh.text), 2), this.tile = xh.run(hh, bh), sB(Bh, xh.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let xh = ih.chrome || ih.ios ? {
            node: Bh.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(xh), !xh || !xh.written && Bh.selectionRange.focusNode == xh.node && this.tile.dom.contains(xh.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let xh = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let Vh of this.tile.children) Vh.isWidget() && Vh.widget instanceof DB && xh.push(Vh.dom);
        Bh.updateGaps(xh)
      }
      updateEditContextFormatting(hh) {
        this.editContextFormatting = this.editContextFormatting.map(hh.changes);
        for (let bh of hh.transactions)
          for (let hh of bh.effects) hh.is(Gb) && (this.editContextFormatting = hh.value)
      }
      updateSelection() {
        let hh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: bh
        } = this.tile, Bh = this.view.root.activeElement, xh = Bh == bh, Vh = !xh && !(this.view.state.facet(Pb) || bh.tabIndex > -1) && Dh(bh, this.view.observer.selectionRange) && !(Bh && bh.contains(Bh));
        if (!(xh || hh || Vh)) return;
        let kh = this.forceSelection;
        this.forceSelection = !1;
        let Oh, vh, Zh = this.view.state.selection.main;
        if (Zh.empty ? vh = Oh = this.inlineDOMNearPos(Zh.anchor, Zh.assoc || 1) : (vh = this.inlineDOMNearPos(Zh.head, Zh.head == Zh.from ? 1 : -1), Oh = this.inlineDOMNearPos(Zh.anchor, Zh.anchor == Zh.from ? 1 : -1)), ih.gecko && Zh.empty && !this.hasComposition && (1 == (Rh = Oh).node.nodeType && Rh.node.firstChild && (0 == Rh.offset || "false" == Rh.node.childNodes[Rh.offset - 1].contentEditable) && (Rh.offset == Rh.node.childNodes.length || "false" == Rh.node.childNodes[Rh.offset].contentEditable))) {
          let hh = document.createTextNode("");
          this.view.observer.ignore((() => Oh.node.insertBefore(hh, Oh.node.childNodes[Oh.offset] || null))), Oh = vh = new Zb(hh, 0), kh = !0
        }
        var Rh;
        let nh = this.view.observer.selectionRange;
        !kh && nh.focusNode && (eh(Oh.node, Oh.offset, nh.anchorNode, nh.anchorOffset) && eh(vh.node, vh.offset, nh.focusNode, nh.focusOffset) || this.suppressWidgetCursorChange(nh, Zh)) || (this.view.observer.ignore((() => {
          ih.android && ih.chrome && bh.contains(nh.focusNode) && function(hh, bh) {
            for (let Bh = hh; Bh && Bh != bh; Bh = Bh.assignedSlot || Bh.parentNode)
              if (1 == Bh.nodeType && "false" == Bh.contentEditable) return !0;
            return !1
          }(nh.focusNode, bh) && (bh.blur(), bh.focus({
            preventScroll: !0
          }));
          let hh = zh(this.view.root);
          if (hh)
            if (Zh.empty) {
              if (ih.gecko) {
                let hh = (xh = Oh.node, kh = Oh.offset, 1 != xh.nodeType ? 0 : (kh && "false" == xh.childNodes[kh - 1].contentEditable ? 1 : 0) | (kh < xh.childNodes.length && "false" == xh.childNodes[kh].contentEditable ? 2 : 0));
                if (hh && 3 != hh) {
                  let bh = (1 == hh ? Ob : vb)(Oh.node, Oh.offset);
                  bh && (Oh = new Zb(bh.node, bh.offset))
                }
              }
              hh.collapse(Oh.node, Oh.offset), null != Zh.bidiLevel && void 0 !== hh.caretBidiLevel && (hh.caretBidiLevel = Zh.bidiLevel)
            } else if (hh.extend) {
            hh.collapse(Oh.node, Oh.offset);
            try {
              hh.extend(vh.node, vh.offset)
            } catch (Rh) {}
          } else {
            let bh = document.createRange();
            Zh.anchor > Zh.head && ([Oh, vh] = [vh, Oh]), bh.setEnd(vh.node, vh.offset), bh.setStart(Oh.node, Oh.offset), hh.removeAllRanges(), hh.addRange(bh)
          } else;
          var xh, kh;
          Vh && this.view.root.activeElement == bh && (bh.blur(), Bh && Bh.focus())
        })), this.view.observer.setSelectionRange(Oh, vh)), this.impreciseAnchor = Oh.precise ? null : new Zb(nh.anchorNode, nh.anchorOffset), this.impreciseHead = vh.precise ? null : new Zb(nh.focusNode, nh.focusOffset)
      }
      suppressWidgetCursorChange(hh, bh) {
        return this.hasComposition && bh.empty && eh(hh.focusNode, hh.focusOffset, hh.anchorNode, hh.anchorOffset) && this.posFromDOM(hh.focusNode, hh.focusOffset) == bh.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: hh
        } = this, bh = hh.state.selection.main, Bh = zh(hh.root), {
          anchorNode: xh,
          anchorOffset: Vh
        } = hh.observer.selectionRange;
        if (!Bh || !bh.empty || !bh.assoc || !Bh.modify) return;
        let kh = this.lineAt(bh.head, bh.assoc);
        if (!kh) return;
        let Oh = kh.posAtStart;
        if (bh.head == Oh || bh.head == Oh + kh.length) return;
        let vh = this.coordsAt(bh.head, -1),
          Zh = this.coordsAt(bh.head, 1);
        if (!vh || !Zh || vh.bottom > Zh.top) return;
        let Rh = this.domAtPos(bh.head + bh.assoc, bh.assoc);
        Bh.collapse(Rh.node, Rh.offset), Bh.modify("move", bh.assoc < 0 ? "forward" : "backward", "lineboundary"), hh.observer.readSelectionRange();
        let nh = hh.observer.selectionRange;
        hh.docView.posFromDOM(nh.anchorNode, nh.anchorOffset) != bh.from && Bh.collapse(xh, Vh)
      }
      posFromDOM(hh, bh) {
        let Bh = this.tile.nearest(hh);
        if (!Bh) return 2 & this.tile.dom.compareDocumentPosition(hh) ? 0 : this.view.state.doc.length;
        let xh = Bh.posAtStart;
        if (!Bh.isComposite()) return Bh.isText() ? hh == Bh.dom ? xh + bh : xh + (bh ? Bh.length : 0) : xh;
        {
          let Vh;
          if (hh == Bh.dom) Vh = Bh.dom.childNodes[bh];
          else {
            let xh = 0 == rh(hh) ? 0 : 0 == bh ? -1 : 1;
            for (;;) {
              let bh = hh.parentNode;
              if (bh == Bh.dom) break;
              0 == xh && bh.firstChild != bh.lastChild && (xh = hh == bh.firstChild ? -1 : 1), hh = bh
            }
            Vh = xh < 0 ? hh : hh.nextSibling
          }
          if (Vh == Bh.dom.firstChild) return xh;
          for (; Vh && !WB.get(Vh);) Vh = Vh.nextSibling;
          if (!Vh) return xh + Bh.length;
          for (let hh = 0, bh = xh;; hh++) {
            let xh = Bh.children[hh];
            if (xh.dom == Vh) return bh;
            bh += xh.length + xh.breakAfter
          }
        }
      }
      domAtPos(hh, bh) {
        let {
          tile: Bh,
          offset: xh
        } = this.tile.resolveBlock(hh, bh);
        return Bh.isWidget() ? Bh.domPosFor(hh, bh) : Bh.domIn(xh, bh)
      }
      inlineDOMNearPos(hh, bh) {
        let Bh, xh, Vh = -1,
          kh = !1,
          Oh = -1,
          vh = !1;
        return this.tile.blockTiles(((bh, Zh) => {
          if (bh.isWidget()) {
            if (32 & bh.flags && Zh >= hh) return !0;
            16 & bh.flags && (kh = !0)
          } else {
            let Rh = Zh + bh.length;
            if (Zh <= hh && (Bh = bh, Vh = hh - Zh, kh = Rh < hh), Rh >= hh && !xh && (xh = bh, Oh = hh - Zh, vh = Zh > hh), Zh > hh && xh) return !0
          }
        })), Bh || xh ? (kh && xh ? Bh = null : vh && Bh && (xh = null), Bh && bh < 0 || !xh ? Bh.domIn(Vh, bh) : xh.domIn(Oh, bh)) : this.domAtPos(hh, bh)
      }
      coordsAt(hh, bh) {
        let {
          tile: Bh,
          offset: xh
        } = this.tile.resolveBlock(hh, bh);
        return Bh.isWidget() ? Bh.widget instanceof DB ? null : Bh.coordsInWidget(xh, bh, !0) : Bh.coordsIn(xh, bh)
      }
      lineAt(hh, bh) {
        let {
          tile: Bh
        } = this.tile.resolveBlock(hh, bh);
        return Bh.isLine() ? Bh : null
      }
      coordsForChar(hh) {
        let {
          tile: bh,
          offset: Bh
        } = this.tile.resolveBlock(hh, 1);
        if (!bh.isLine()) return null;
        return function hh(bh, Bh) {
          if (bh.isComposite())
            for (let xh of bh.children) {
              if (xh.length >= Bh) {
                let bh = hh(xh, Bh);
                if (bh) return bh
              }
              if ((Bh -= xh.length) < 0) break
            } else if (bh.isText() && Bh < bh.length) {
              let hh = (0, xh.T)(bh.text, Bh);
              if (hh == Bh) return null;
              let Vh = xb(bh.dom, Bh, hh).getClientRects();
              for (let bh = 0; bh < Vh.length; bh++) {
                let hh = Vh[bh];
                if (bh == Vh.length - 1 || hh.top < hh.bottom && hh.left < hh.right) return hh
              }
            } return null
        }(bh, Bh)
      }
      measureVisibleLineHeights(hh) {
        let bh = [],
          {
            from: Bh,
            to: xh
          } = hh,
          Vh = this.view.contentDOM.clientWidth,
          kh = Vh > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          Oh = -1,
          vh = this.view.textDirection == Rb.LTR,
          Zh = 0,
          Rh = (hh, nh, oh) => {
            for (let Wh = 0; Wh < hh.children.length && !(nh > xh); Wh++) {
              let xh = hh.children[Wh],
                Th = nh + xh.length,
                Hh = xh.dom.getBoundingClientRect(),
                {
                  height: th
                } = Hh;
              if (oh && !Wh && (Zh += Hh.top - oh.top), xh instanceof fB) Th > Bh && Rh(xh, nh, Hh);
              else if (nh >= Bh && (Zh > 0 && bh.push(-Zh), bh.push(th + Zh), Zh = 0, kh)) {
                let hh = xh.dom.lastChild,
                  bh = hh ? jh(hh) : [];
                if (bh.length) {
                  let hh = bh[bh.length - 1],
                    Bh = vh ? hh.right - Hh.left : Hh.right - hh.left;
                  Bh > Oh && (Oh = Bh, this.minWidth = Vh, this.minWidthFrom = nh, this.minWidthTo = Th)
                }
              }
              oh && Wh == hh.children.length - 1 && (Zh += oh.bottom - Hh.bottom), nh = Th + xh.breakAfter
            }
          };
        return Rh(this.tile, 0, null), bh
      }
      textDirectionAt(hh) {
        let {
          tile: bh
        } = this.tile.resolveBlock(hh, 1);
        return "rtl" == getComputedStyle(bh.dom).direction ? Rb.RTL : Rb.LTR
      }
      measureTextSize() {
        let hh = this.tile.blockTiles((hh => {
          if (hh.isLine() && hh.children.length && hh.length <= 20) {
            let bh, Bh = 0;
            for (let xh of hh.children) {
              if (!xh.isText() || /[^ -~]/.test(xh.text)) return;
              let hh = jh(xh.dom);
              if (1 != hh.length) return;
              Bh += hh[0].width, bh = hh[0].height
            }
            if (Bh) return {
              lineHeight: hh.dom.getBoundingClientRect().height,
              charWidth: Bh / hh.length,
              textHeight: bh
            }
          }
        }));
        if (hh) return hh;
        let bh, Bh, xh, Vh = document.createElement("div");
        return Vh.className = "cm-line", Vh.style.width = "99999px", Vh.style.position = "absolute", Vh.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(Vh);
          let hh = jh(Vh.firstChild)[0];
          bh = Vh.getBoundingClientRect().height, Bh = hh && hh.width ? hh.width / 27 : 7, xh = hh && hh.height ? hh.height : bh, Vh.remove()
        })), {
          lineHeight: bh,
          charWidth: Bh,
          textHeight: xh
        }
      }
      computeBlockGapDeco() {
        let hh = [],
          bh = this.view.viewState;
        for (let Bh = 0, xh = 0;; xh++) {
          let Vh = xh == bh.viewports.length ? null : bh.viewports[xh],
            kh = Vh ? Vh.from - 1 : this.view.state.doc.length;
          if (kh > Bh) {
            let xh = (bh.lineBlockAt(kh).bottom - bh.lineBlockAt(Bh).top) / this.view.scaleY;
            hh.push(Sh.replace({
              widget: new DB(xh),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(Bh, kh))
          }
          if (!Vh) break;
          Bh = Vh.to + 1
        }
        return Sh.set(hh)
      }
      updateDeco() {
        let hh = 1,
          bh = this.view.state.facet(hB).map((bh => (this.dynamicDecorationMap[hh++] = "function" == typeof bh) ? bh(this.view) : bh)),
          Bh = !1,
          Vh = this.view.state.facet(BB).map(((hh, bh) => {
            let xh = "function" == typeof hh;
            return xh && (Bh = !0), xh ? hh(this.view) : hh
          }));
        for (Vh.length && (this.dynamicDecorationMap[hh++] = Bh, bh.push(xh.t.join(Vh))), this.Cb = [this.editContextFormatting, ...bh, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; hh < this.Cb.length;) this.dynamicDecorationMap[hh++] = !1;
        this.blockWrappers = this.view.state.facet(bB).map((hh => "function" == typeof hh ? hh(this.view) : hh))
      }
      scrollIntoView(hh) {
        var bh;
        if (hh.isSnapshot) {
          let bh = this.view.viewState.lineBlockAt(hh.range.head);
          return this.view.scrollDOM.scrollTop = bh.top - hh.yMargin, void(this.view.scrollDOM.scrollLeft = hh.xMargin)
        }
        for (let nh of this.view.state.facet(Db)) try {
          if (nh(this.view, hh.range, hh)) return !0
        } catch (Rh) {
          yb(this.view.state, Rh, "scroll handler")
        }
        let Bh, {
            range: xh
          } = hh,
          Vh = this.coordsAt(xh.head, null !== (bh = xh.assoc) && void 0 !== bh ? bh : xh.empty ? 0 : xh.head > xh.anchor ? -1 : 1);
        if (!Vh) return;
        !xh.empty && (Bh = this.coordsAt(xh.anchor, xh.anchor > xh.head ? -1 : 1)) && (Vh = {
          left: Math.min(Vh.left, Bh.left),
          top: Math.min(Vh.top, Bh.top),
          right: Math.max(Vh.right, Bh.right),
          bottom: Math.max(Vh.bottom, Bh.bottom)
        });
        let kh = vB(this.view),
          Oh = {
            left: Vh.left - kh.left,
            top: Vh.top - kh.top,
            right: Vh.right + kh.right,
            bottom: Vh.bottom + kh.bottom
          },
          {
            offsetWidth: vh,
            offsetHeight: Zh
          } = this.view.scrollDOM;
        if (function(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
            let Zh = hh.ownerDocument,
              Rh = Zh.defaultView || window;
            for (let nh = hh, oh = !1; nh && !oh;)
              if (1 == nh.nodeType) {
                let hh, Wh = nh == Zh.body,
                  Th = 1,
                  Hh = 1;
                if (Wh) hh = Ah(Rh);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(nh).position) && (oh = !0), nh.scrollHeight <= nh.clientHeight && nh.scrollWidth <= nh.clientWidth) {
                    nh = nh.assignedSlot || nh.parentNode;
                    continue
                  }
                  let bh = nh.getBoundingClientRect();
                  ({
                    scaleX: Th,
                    scaleY: Hh
                  } = Mh(nh, bh)), hh = {
                    left: bh.left,
                    right: bh.left + nh.clientWidth * Th,
                    top: bh.top,
                    bottom: bh.top + nh.clientHeight * Hh
                  }
                }
                let th = 0,
                  fh = 0;
                if ("nearest" == Vh) bh.top < hh.top + Oh ? (fh = bh.top - (hh.top + Oh), Bh > 0 && bh.bottom > hh.bottom + fh && (fh = bh.bottom - hh.bottom + Oh)) : bh.bottom > hh.bottom - Oh && (fh = bh.bottom - hh.bottom + Oh, Bh < 0 && bh.top - fh < hh.top && (fh = bh.top - (hh.top + Oh)));
                else {
                  let xh = bh.bottom - bh.top,
                    kh = hh.bottom - hh.top;
                  fh = ("center" == Vh && xh <= kh ? bh.top + xh / 2 - kh / 2 : "start" == Vh || "center" == Vh && Bh < 0 ? bh.top - Oh : bh.bottom - kh + Oh) - hh.top
                }
                if ("nearest" == xh ? bh.left < hh.left + kh ? (th = bh.left - (hh.left + kh), Bh > 0 && bh.right > hh.right + th && (th = bh.right - hh.right + kh)) : bh.right > hh.right - kh && (th = bh.right - hh.right + kh, Bh < 0 && bh.left < hh.left + th && (th = bh.left - (hh.left + kh))) : th = ("center" == xh ? bh.left + (bh.right - bh.left) / 2 - (hh.right - hh.left) / 2 : "start" == xh == vh ? bh.left - kh : bh.right - (hh.right - hh.left) + kh) - hh.left, th || fh)
                  if (Wh) Rh.scrollBy(th, fh);
                  else {
                    let hh = 0,
                      Bh = 0;
                    if (fh) {
                      let hh = nh.scrollTop;
                      nh.scrollTop += fh / Hh, Bh = (nh.scrollTop - hh) * Hh
                    }
                    if (th) {
                      let bh = nh.scrollLeft;
                      nh.scrollLeft += th / Th, hh = (nh.scrollLeft - bh) * Th
                    }
                    bh = {
                      left: bh.left - hh,
                      top: bh.top - Bh,
                      right: bh.right - hh,
                      bottom: bh.bottom - Bh
                    }, hh && Math.abs(hh - th) < 1 && (xh = "nearest"), Bh && Math.abs(Bh - fh) < 1 && (Vh = "nearest")
                  } if (Wh) break;
                (bh.top < hh.top || bh.bottom > hh.bottom || bh.left < hh.left || bh.right > hh.right) && (bh = {
                  left: Math.max(bh.left, hh.left),
                  right: Math.min(bh.right, hh.right),
                  top: Math.max(bh.top, hh.top),
                  bottom: Math.min(bh.bottom, hh.bottom)
                }), nh = nh.assignedSlot || nh.parentNode
              } else {
                if (11 != nh.nodeType) break;
                nh = nh.host
              }
          }(this.view.scrollDOM, Oh, xh.head < xh.anchor ? -1 : 1, hh.x, hh.y, Math.max(Math.min(hh.xMargin, vh), -vh), Math.max(Math.min(hh.yMargin, Zh), -Zh), this.view.textDirection == Rb.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (Vh.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || Vh.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let hh = this.view.docView.lineAt(xh.head, 1);
          hh && hh.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(hh) {
        let bh = hh => hh.isWidget() || hh.children.some(bh);
        return bh(this.tile.resolveBlock(hh, 1).tile)
      }
      destroy() {
        sB(this.tile)
      }
    }

    function sB(hh, bh) {
      let Bh = null === bh || void 0 === bh ? void 0 : bh.get(hh);
      if (1 != Bh) {
        null == Bh && hh.destroy();
        for (let Bh of hh.children) sB(Bh, bh)
      }
    }

    function qB(hh, bh) {
      let Bh = hh.observer.selectionRange;
      if (!Bh.focusNode) return null;
      let xh = Ob(Bh.focusNode, Bh.focusOffset),
        Vh = vb(Bh.focusNode, Bh.focusOffset),
        kh = xh || Vh;
      if (Vh && xh && Vh.node != xh.node) {
        let bh = WB.get(Vh.node);
        if (!bh || bh.isText() && bh.text != Vh.node.nodeValue) kh = Vh;
        else if (hh.docView.lastCompositionAfterCursor) {
          let hh = WB.get(xh.node);
          !hh || hh.isText() && hh.text != xh.node.nodeValue || (kh = Vh)
        }
      }
      if (hh.docView.lastCompositionAfterCursor = kh != xh, !kh) return null;
      let Oh = bh - kh.offset;
      return {
        from: Oh,
        to: Oh + kh.node.nodeValue.length,
        node: kh.node
      }
    }
    let zB = class {
      constructor() {
        this.changes = []
      }
      compareRange(hh, bh) {
        sh(hh, bh, this.changes)
      }
      comparePoint(hh, bh) {
        sh(hh, bh, this.changes)
      }
      boundChange(hh) {
        sh(hh, hh, this.changes)
      }
    };
    class cB {
      constructor() {
        this.changes = []
      }
      compareRange(hh, bh) {
        sh(hh, bh, this.changes)
      }
      comparePoint() {}
      boundChange(hh) {
        sh(hh, hh, this.changes)
      }
    }
    class DB extends Ih {
      constructor(hh) {
        super(), this.height = hh
      }
      toDOM() {
        let hh = document.createElement("div");
        return hh.className = "cm-gap", this.updateDOM(hh), hh
      }
      eq(hh) {
        return hh.height == this.height
      }
      updateDOM(hh) {
        return hh.style.height = this.height + "px", !0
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

    function jB(hh, bh, Bh) {
      let xh = hh.lineBlockAt(bh);
      if (Array.isArray(xh.type)) {
        let hh;
        for (let Vh of xh.type) {
          if (Vh.from > bh) break;
          if (!(Vh.to < bh)) {
            if (Vh.from < bh && Vh.to > bh) return Vh;
            hh && (Vh.type != Jh.Text || hh.type == Vh.type && !(Bh < 0 ? Vh.from < bh : Vh.to > bh)) || (hh = Vh)
          }
        }
        return hh || xh
      }
      return xh
    }

    function eB(hh, bh, Bh, xh) {
      let Vh = hh.state.doc.lineAt(bh.head),
        kh = hh.bidiSpans(Vh),
        Oh = hh.textDirectionAt(Vh.from);
      for (let vh = bh, Zh = null;;) {
        let bh = pb(Vh, kh, Oh, vh, Bh),
          Rh = Lb;
        if (!bh) {
          if (Vh.number == (Bh ? hh.state.doc.lines : 1)) return vh;
          Rh = "\n", Vh = hh.state.doc.line(Vh.number + (Bh ? 1 : -1)), kh = hh.bidiSpans(Vh), bh = hh.visualLineSide(Vh, !Bh)
        }
        if (Zh) {
          if (!Zh(Rh)) return vh
        } else {
          if (!xh) return bh;
          Zh = xh(Rh)
        }
        vh = bh
      }
    }

    function GB(hh, bh, Bh) {
      for (;;) {
        let xh = 0;
        for (let Vh of hh) Vh.between(bh - 1, bh + 1, ((hh, Vh, kh) => {
          if (bh > hh && bh < Vh) {
            let kh = xh || Bh || (bh - hh < Vh - bh ? -1 : 1);
            bh = kh < 0 ? hh : Vh, xh = kh
          }
        }));
        if (!xh) return bh
      }
    }

    function yB(hh, bh) {
      let Bh = null;
      for (let Vh = 0; Vh < bh.eW.length; Vh++) {
        let kh = bh.eW[Vh],
          Oh = null;
        if (kh.empty) {
          let bh = GB(hh, kh.from, 0);
          bh != kh.from && (Oh = xh.j.cursor(bh, -1))
        } else {
          let bh = GB(hh, kh.from, -1),
            Bh = GB(hh, kh.to, 1);
          bh == kh.from && Bh == kh.to || (Oh = xh.j.range(kh.from == kh.anchor ? bh : Bh, kh.from == kh.head ? bh : Bh))
        }
        Oh && (Bh || (Bh = bh.eW.slice()), Bh[Vh] = Oh)
      }
      return Bh ? xh.j.create(Bh, bh.mainIndex) : bh
    }

    function PB(hh, bh, Bh) {
      let Vh = GB(hh.state.facet(xB).map((bh => bh(hh))), Bh.from, bh.head > Bh.from ? -1 : 1);
      return Vh == Bh.from ? Bh : xh.j.cursor(Vh, Vh < Bh.from ? 1 : -1)
    }
    class rB {
      constructor(hh, bh) {
        this.pos = hh, this.assoc = bh
      }
    }

    function UB(hh, bh, Bh, Vh) {
      let kh, Oh = hh.contentDOM.getBoundingClientRect(),
        vh = Oh.top + hh.viewState.paddingTop,
        {
          x: Zh,
          y: Rh
        } = bh,
        nh = Rh - vh;
      for (;;) {
        if (nh < 0) return new rB(0, 1);
        if (nh > hh.viewState.docHeight) return new rB(hh.state.doc.length, -1);
        if (kh = hh.elementAtHeight(nh), null == Vh) break;
        if (kh.type == Jh.Text) {
          if (Vh < 0 ? kh.to < hh.viewport.from : kh.from > hh.viewport.to) break;
          let bh = hh.docView.coordsAt(Vh < 0 ? kh.from : kh.to, Vh > 0 ? -1 : 1);
          if (bh && (Vh < 0 ? bh.top <= nh + vh : bh.bottom >= nh + vh)) break
        }
        let bh = hh.viewState.heightOracle.textHeight / 2;
        nh = Vh > 0 ? kh.bottom + bh : kh.top - bh
      }
      if (hh.viewport.from >= kh.to || hh.viewport.to <= kh.from) {
        if (Bh) return null;
        if (kh.type == Jh.Text) {
          let bh = function(hh, bh, Bh, Vh, kh) {
            let Oh = Math.round((Vh - bh.left) * hh.defaultCharacterWidth);
            if (hh.lineWrapping && Bh.height > 1.5 * hh.defaultLineHeight) {
              let bh = hh.viewState.heightOracle.textHeight;
              Oh += Math.floor((kh - Bh.top - .5 * (hh.defaultLineHeight - bh)) / bh) * hh.viewState.heightOracle.lineLength
            }
            let vh = hh.state.sliceDoc(Bh.from, Bh.to);
            return Bh.from + (0, xh.W)(vh, Oh, hh.state.tabSize)
          }(hh, Oh, kh, Zh, Rh);
          return new rB(bh, bh == kh.from ? 1 : -1)
        }
      }
      if (kh.type != Jh.Text) return nh < (kh.top + kh.bottom) / 2 ? new rB(kh.from, 1) : new rB(kh.to, -1);
      let oh = hh.docView.lineAt(kh.from, 2);
      return oh && oh.length == kh.length || (oh = hh.docView.lineAt(kh.from, -2)), new AB(hh, Zh, Rh, hh.textDirectionAt(kh.from)).scanTile(oh, kh.from)
    }
    class AB {
      constructor(hh, bh, Bh, xh) {
        this.view = hh, this.x = bh, this.y = Bh, this.baseDir = xh, this.line = null, this.spans = null
      }
      bidiSpansAt(hh) {
        return (!this.line || this.line.from > hh || this.line.to < hh) && (this.line = this.view.state.doc.lineAt(hh), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(hh, bh) {
        let {
          line: Bh,
          spans: xh
        } = this.bidiSpansAt(hh);
        return xh[mb.find(xh, hh - Bh.from, -1, bh)].level == this.baseDir
      }
      dirAt(hh, bh) {
        let {
          line: Bh,
          spans: xh
        } = this.bidiSpansAt(hh);
        return xh[mb.find(xh, hh - Bh.from, -1, bh)].dir
      }
      bidiIn(hh, bh) {
        let {
          spans: Bh,
          line: xh
        } = this.bidiSpansAt(hh);
        return Bh.length > 1 || Bh.length && (Bh[0].level != this.baseDir || Bh[0].to + xh.from < bh)
      }
      scan(hh, bh) {
        let Bh, xh, Vh, kh = 0,
          Oh = hh.length - 1,
          vh = new Set,
          Zh = this.bidiIn(hh[0], hh[Oh]),
          Rh = -1,
          nh = 1e9;
        hh: for (; kh < Oh;) {
          let oh = Oh - kh,
            Wh = kh + Oh >> 1;
          bh: if (vh.has(Wh)) {
            let hh = kh + Math.floor(Math.random() * oh);
            for (let bh = 0; bh < oh; bh++) {
              if (!vh.has(hh)) {
                Wh = hh;
                break bh
              }
              hh++, hh == Oh && (hh = kh)
            }
            break hh
          } vh.add(Wh);
          let Th = bh(Wh);
          if (Th)
            for (let bh = 0; bh < Th.length; bh++) {
              let vh = Th[bh],
                oh = 0;
              if (!(0 == vh.width && Th.length > 1)) {
                if (vh.bottom < this.y)(!Bh || Bh.bottom < vh.bottom) && (Bh = vh), oh = 1;
                else if (vh.top > this.y)(!xh || xh.top > vh.top) && (xh = vh), oh = -1;
                else {
                  let hh = vh.left > this.x ? this.x - vh.left : vh.right < this.x ? this.x - vh.right : 0,
                    bh = Math.abs(hh);
                  bh < nh && (Rh = Wh, nh = bh, Vh = vh), hh && (oh = hh < 0 == (this.baseDir == Rb.LTR) ? -1 : 1)
                } - 1 != oh || Zh && !this.baseDirAt(hh[Wh], 1) ? 1 != oh || Zh && !this.baseDirAt(hh[Wh + 1], -1) || (kh = Wh + 1) : Oh = Wh
              }
            }
        }
        if (!Vh) {
          let Vh = Bh && (!xh || this.y - Bh.bottom < xh.top - this.y) ? Bh : xh;
          return this.y = (Vh.top + Vh.bottom) / 2, this.scan(hh, bh)
        }
        if (nh) {
          if (Bh && Bh.bottom > Vh.top) return this.y = Bh.bottom - 1, this.scan(hh, bh);
          if (xh && xh.top < Vh.bottom) return this.y = xh.top + 1, this.scan(hh, bh)
        }
        let oh = (Zh ? this.dirAt(hh[Rh], 1) : this.baseDir) == Rb.LTR;
        return {
          i: Rh,
          after: this.x > (Vh.left + Vh.right) / 2 == oh
        }
      }
      scanText(hh, bh) {
        let Bh = [];
        for (let kh = 0; kh < hh.length; kh = (0, xh.T)(hh.text, kh)) Bh.push(bh + kh);
        Bh.push(bh + hh.length);
        let Vh = this.scan(Bh, (xh => {
          let Vh = Bh[xh] - bh,
            kh = Bh[xh + 1] - bh;
          return xb(hh.dom, Vh, kh).getClientRects()
        }));
        return Vh.after ? new rB(Bh[Vh.i + 1], -1) : new rB(Bh[Vh.i], 1)
      }
      scanTile(hh, bh) {
        if (!hh.length) return new rB(bh, 1);
        if (1 == hh.children.length) {
          let Bh = hh.children[0];
          if (Bh.isText()) return this.scanText(Bh, bh);
          if (Bh.isComposite()) return this.scanTile(Bh, bh)
        }
        let Bh = [bh];
        for (let Oh = 0, vh = bh; Oh < hh.children.length; Oh++) Bh.push(vh += hh.children[Oh].length);
        let xh = this.scan(Bh, (bh => {
            let Bh = hh.children[bh];
            return 48 & Bh.flags ? null : (1 == Bh.dom.nodeType ? Bh.dom : xb(Bh.dom, 0, Bh.length)).getClientRects()
          })),
          Vh = hh.children[xh.i],
          kh = Bh[xh.i];
        return Vh.isText() ? this.scanText(Vh, kh) : Vh.isComposite() ? this.scanTile(Vh, kh) : xh.after ? new rB(Bh[xh.i + 1], -1) : new rB(kh, 1)
      }
    }
    const MB = "\uffff";
    class EB {
      constructor(hh, bh) {
        this.points = hh, this.view = bh, this.text = "", this.lineSeparator = bh.state.facet(xh.k.lineSeparator)
      }
      append(hh) {
        this.text += hh
      }
      lineBreak() {
        this.text += MB
      }
      readRange(hh, bh) {
        if (!hh) return this;
        let Bh = hh.parentNode;
        for (let xh = hh;;) {
          this.findPointBefore(Bh, xh);
          let hh = this.text.length;
          this.readNode(xh);
          let Vh = WB.get(xh),
            kh = xh.nextSibling;
          if (kh == bh) {
            (null === Vh || void 0 === Vh ? void 0 : Vh.breakAfter) && !kh && Bh != this.view.contentDOM && this.lineBreak();
            break
          }
          let Oh = WB.get(kh);
          (Vh && Oh ? Vh.breakAfter : (Vh ? Vh.breakAfter : yh(xh)) || yh(kh) && ("BR" != xh.nodeName || (null === Vh || void 0 === Vh ? void 0 : Vh.isWidget())) && this.text.length > hh) && !hx(kh, bh) && this.lineBreak(), xh = kh
        }
        return this.findPointBefore(Bh, bh), this
      }
      readTextNode(hh) {
        let bh = hh.nodeValue;
        for (let Bh of this.points) Bh.node == hh && (Bh.pos = this.text.length + Math.min(Bh.offset, bh.length));
        for (let Bh = 0, xh = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let Vh, kh = -1,
            Oh = 1;
          if (this.lineSeparator ? (kh = bh.indexOf(this.lineSeparator, Bh), Oh = this.lineSeparator.length) : (Vh = xh.exec(bh)) && (kh = Vh.index, Oh = Vh[0].length), this.append(bh.slice(Bh, kh < 0 ? bh.length : kh)), kh < 0) break;
          if (this.lineBreak(), Oh > 1)
            for (let bh of this.points) bh.node == hh && bh.pos > this.text.length && (bh.pos -= Oh - 1);
          Bh = kh + Oh
        }
      }
      readNode(hh) {
        let bh = WB.get(hh),
          Bh = bh && bh.overrideDOMText;
        if (null != Bh) {
          this.findPointInside(hh, Bh.length);
          for (let hh = Bh.iter(); !hh.next().done;) hh.lineBreak ? this.lineBreak() : this.append(hh.value)
        } else 3 == hh.nodeType ? this.readTextNode(hh) : "BR" == hh.nodeName ? hh.nextSibling && this.lineBreak() : 1 == hh.nodeType && this.readRange(hh.firstChild, null)
      }
      findPointBefore(hh, bh) {
        for (let Bh of this.points) Bh.node == hh && hh.childNodes[Bh.offset] == bh && (Bh.pos = this.text.length)
      }
      findPointInside(hh, bh) {
        for (let Bh of this.points)(3 == hh.nodeType ? Bh.node == hh : hh.contains(Bh.node)) && (Bh.pos = this.text.length + (uB(hh, Bh.node, Bh.offset) ? bh : 0))
      }
    }

    function uB(hh, bh, Bh) {
      for (;;) {
        if (!bh || Bh < rh(bh)) return !1;
        if (bh == hh) return !0;
        Bh = Gh(bh) + 1, bh = bh.parentNode
      }
    }

    function hx(hh, bh) {
      let Bh;
      for (; hh != bh && hh; hh = hh.nextSibling) {
        let bh = WB.get(hh);
        if (!(null === bh || void 0 === bh ? void 0 : bh.isWidget())) return !1;
        bh && (Bh || (Bh = [])).push(bh)
      }
      if (Bh)
        for (let xh of Bh) {
          let hh = xh.overrideDOMText;
          if (null === hh || void 0 === hh ? void 0 : hh.length) return !1
        }
      return !0
    }
    class bx {
      constructor(hh, bh) {
        this.node = hh, this.offset = bh, this.pos = -1
      }
    }
    class Bx {
      constructor(hh, bh, Bh, Vh) {
        this.typeOver = Vh, this.bounds = null, this.text = "", this.domChanged = bh > -1;
        let {
          impreciseHead: kh,
          impreciseAnchor: Oh
        } = hh.docView, vh = hh.state.selection;
        if (hh.state.readOnly && bh > -1) this.newSel = null;
        else if (bh > -1 && (this.bounds = xx(hh.docView.tile, bh, Bh, 0))) {
          let bh = kh || Oh ? [] : function(hh) {
              let bh = [];
              if (hh.root.activeElement != hh.contentDOM) return bh;
              let {
                anchorNode: Bh,
                anchorOffset: xh,
                focusNode: Vh,
                focusOffset: kh
              } = hh.observer.selectionRange;
              Bh && (bh.push(new bx(Bh, xh)), Vh == Bh && kh == xh || bh.push(new bx(Vh, kh)));
              return bh
            }(hh),
            Bh = new EB(bh, hh);
          Bh.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = Bh.text, this.newSel = function(hh, bh) {
            if (0 == hh.length) return null;
            let Bh = hh[0].pos,
              Vh = 2 == hh.length ? hh[1].pos : Bh;
            return Bh > -1 && Vh > -1 ? xh.j.single(Bh + bh, Vh + bh) : null
          }(bh, this.bounds.from)
        } else {
          let bh = hh.observer.selectionRange,
            Bh = kh && kh.node == bh.focusNode && kh.offset == bh.focusOffset || !ch(hh.contentDOM, bh.focusNode) ? vh.main.head : hh.docView.posFromDOM(bh.focusNode, bh.focusOffset),
            Vh = Oh && Oh.node == bh.anchorNode && Oh.offset == bh.anchorOffset || !ch(hh.contentDOM, bh.anchorNode) ? vh.main.anchor : hh.docView.posFromDOM(bh.anchorNode, bh.anchorOffset),
            Zh = hh.viewport;
          if ((ih.ios || ih.chrome) && vh.main.empty && Bh != Vh && (Zh.from > 0 || Zh.to < hh.state.doc.length)) {
            let bh = Math.min(Bh, Vh),
              xh = Math.max(Bh, Vh),
              kh = Zh.from - bh,
              Oh = Zh.to - xh;
            0 != kh && 1 != kh && 0 != bh || 0 != Oh && -1 != Oh && xh != hh.state.doc.length || (Bh = 0, Vh = hh.state.doc.length)
          }
          if (hh.inputState.composing > -1 && vh.eW.length > 1) this.newSel = vh.replaceRange(xh.j.range(Vh, Bh));
          else if (hh.lineWrapping && Vh == Bh && (!vh.main.empty || vh.main.head != Bh) && hh.inputState.lastTouchTime > Date.now() - 100) {
            let bh = hh.coordsAtPos(Bh, -1),
              Vh = 0;
            bh && (Vh = hh.inputState.lastTouchY <= bh.bottom ? -1 : 1), this.newSel = xh.j.create([xh.j.cursor(Bh, Vh)])
          } else this.newSel = xh.j.single(Vh, Bh)
        }
      }
    }

    function xx(hh, bh, Bh, xh) {
      if (hh.isComposite()) {
        let Vh = -1,
          kh = -1,
          Oh = -1,
          vh = -1;
        for (let Zh = 0, Rh = xh, nh = xh; Zh < hh.children.length; Zh++) {
          let xh = hh.children[Zh],
            oh = Rh + xh.length;
          if (Rh < bh && oh > Bh) return xx(xh, bh, Bh, Rh);
          if (oh >= bh && -1 == Vh && (Vh = Zh, kh = Rh), Rh > Bh && xh.dom.parentNode == hh.dom) {
            Oh = Zh, vh = nh;
            break
          }
          nh = oh, Rh = oh + xh.breakAfter
        }
        return {
          from: kh,
          to: vh < 0 ? xh + hh.length : vh,
          startDOM: (Vh ? hh.children[Vh - 1].dom.nextSibling : null) || hh.dom.firstChild,
          endDOM: Oh < hh.children.length && Oh >= 0 ? hh.children[Oh].dom : null
        }
      }
      return hh.isText() ? {
        from: xh,
        to: xh + hh.length,
        startDOM: hh.dom,
        endDOM: hh.dom.nextSibling
      } : null
    }

    function Vx(hh, bh) {
      let Bh, {
          newSel: Vh
        } = bh,
        {
          state: kh
        } = hh,
        Oh = kh.selection.main,
        vh = hh.inputState.lastKeyTime > Date.now() - 100 ? hh.inputState.lastKeyCode : -1;
      if (bh.bounds) {
        let {
          from: hh,
          to: Vh
        } = bh.bounds, Zh = Oh.from, Rh = null;
        (8 === vh || ih.android && bh.text.length < Vh - hh) && (Zh = Oh.to, Rh = "end");
        let nh, oh, Wh = kh.doc.sliceString(hh, Vh, MB);
        !Oh.empty && Oh.from >= hh && Oh.to <= Vh && (bh.typeOver || Wh != bh.text) && Wh.slice(0, Oh.from - hh) == bh.text.slice(0, Oh.from - hh) && Wh.slice(Oh.to - hh) == bh.text.slice(nh = bh.text.length - (Wh.length - (Oh.to - hh))) ? Bh = {
          from: Oh.from,
          to: Oh.to,
          insert: xh.C.of(bh.text.slice(Oh.from - hh, nh).split(MB))
        } : (oh = Ox(Wh, bh.text, Zh - hh, Rh)) && (ih.chrome && 13 == vh && oh.toB == oh.from + 2 && bh.text.slice(oh.from, oh.toB) == MB + MB && oh.toB--, Bh = {
          from: hh + oh.from,
          to: hh + oh.toA,
          insert: xh.C.of(bh.text.slice(oh.from, oh.toB).split(MB))
        })
      } else Vh && (!hh.hasFocus && kh.facet(Pb) || vx(Vh, Oh)) && (Vh = null);
      if (!Bh && !Vh) return !1;
      if ((ih.mac || ih.android) && Bh && Bh.from == Bh.to && Bh.from == Oh.head - 1 && /^\. ?$/.test(Bh.insert.toString()) && "off" == hh.contentDOM.getAttribute("autocorrect") ? (Vh && 2 == Bh.insert.length && (Vh = xh.j.single(Vh.main.anchor - 1, Vh.main.head - 1)), Bh = {
          from: Bh.from,
          to: Bh.to,
          insert: xh.C.of([Bh.insert.toString().replace(".", " ")])
        }) : kh.doc.lineAt(Oh.from).to < Oh.to && hh.docView.lineHasWidget(Oh.to) && hh.inputState.insertingTextAt > Date.now() - 50 ? Bh = {
          from: Oh.from,
          to: Oh.to,
          insert: kh.toText(hh.inputState.insertingText)
        } : ih.chrome && Bh && Bh.from == Bh.to && Bh.from == Oh.head && "\n " == Bh.insert.toString() && hh.lineWrapping && (Vh && (Vh = xh.j.single(Vh.main.anchor - 1, Vh.main.head - 1)), Bh = {
          from: Oh.from,
          to: Oh.to,
          insert: xh.C.of([" "])
        }), Bh) return kx(hh, Bh, Vh, vh);
      if (Vh && !vx(Vh, Oh)) {
        let bh = !1,
          Bh = "select";
        return hh.inputState.lastSelectionTime > Date.now() - 50 && ("select" == hh.inputState.lastSelectionOrigin && (bh = !0), Bh = hh.inputState.lastSelectionOrigin, "select.pointer" == Bh && (Vh = yB(kh.facet(xB).map((bh => bh(hh))), Vh))), hh.dispatch({
          selection: Vh,
          scrollIntoView: bh,
          userEvent: Bh
        }), !0
      }
      return !1
    }

    function kx(hh, bh, Bh) {
      let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (ih.ios && hh.inputState.flushIOSKey(bh)) return !0;
      let kh = hh.state.selection.main;
      if (ih.android && (bh.to == kh.to && (bh.from == kh.from || bh.from == kh.from - 1 && " " == hh.state.sliceDoc(bh.from, kh.from)) && 1 == bh.insert.length && 2 == bh.insert.lines && Vb(hh.contentDOM, "Enter", 13) || (bh.from == kh.from - 1 && bh.to == kh.to && 0 == bh.insert.length || 8 == Vh && bh.insert.length < bh.to - bh.from && bh.to > kh.head) && Vb(hh.contentDOM, "Backspace", 8) || bh.from == kh.from && bh.to == kh.to + 1 && 0 == bh.insert.length && Vb(hh.contentDOM, "Delete", 46))) return !0;
      let Oh, vh = bh.insert.toString();
      hh.inputState.composing >= 0 && hh.inputState.composing++;
      let Zh = () => Oh || (Oh = function(hh, bh, Bh) {
        let Vh, kh = hh.state,
          Oh = kh.selection.main,
          vh = -1;
        if (bh.from == bh.to && bh.from < Oh.from || bh.from > Oh.to) {
          let Bh = bh.from < Oh.from ? -1 : 1,
            xh = Bh < 0 ? Oh.from : Oh.to,
            Vh = GB(kh.facet(xB).map((bh => bh(hh))), xh, Bh);
          bh.from == Vh && (vh = Vh)
        }
        if (vh > -1) Vh = {
          changes: bh,
          selection: xh.j.cursor(bh.from + bh.insert.length, -1)
        };
        else if (bh.from >= Oh.from && bh.to <= Oh.to && bh.to - bh.from >= (Oh.to - Oh.from) / 3 && (!Bh || Bh.main.empty && Bh.main.from == bh.from + bh.insert.length) && hh.inputState.composing < 0) {
          let Bh = Oh.from < bh.from ? kh.sliceDoc(Oh.from, bh.from) : "",
            xh = Oh.to > bh.to ? kh.sliceDoc(bh.to, Oh.to) : "";
          Vh = kh.replaceSelection(hh.state.toText(Bh + bh.insert.sliceString(0, void 0, hh.state.lineBreak) + xh))
        } else {
          let vh = kh.changes(bh),
            Zh = Bh && Bh.main.to <= vh.newLength ? Bh.main : void 0;
          if (kh.selection.eW.length > 1 && (hh.inputState.composing >= 0 || hh.inputState.compositionPendingChange) && bh.to <= Oh.to + 10 && bh.to >= Oh.to - 10) {
            let Rh, nh = hh.state.sliceDoc(bh.from, bh.to),
              oh = Bh && qB(hh, Bh.main.head);
            if (oh) {
              let hh = bh.insert.length - (bh.to - bh.from);
              Rh = {
                from: oh.from,
                to: oh.to - hh
              }
            } else Rh = hh.state.doc.lineAt(Oh.head);
            let Wh = Oh.to - bh.to;
            Vh = kh.changeByRange((Bh => {
              if (Bh.from == Oh.from && Bh.to == Oh.to) return {
                changes: vh,
                range: Zh || Bh.map(vh)
              };
              let Vh = Bh.to - Wh,
                oh = Vh - nh.length;
              if (hh.state.sliceDoc(oh, Vh) != nh || Vh >= Rh.from && oh <= Rh.to) return {
                range: Bh
              };
              let Th = kh.changes({
                  from: oh,
                  to: Vh,
                  insert: bh.insert
                }),
                Hh = Bh.to - Oh.to;
              return {
                changes: Th,
                range: Zh ? xh.j.range(Math.max(0, Zh.anchor + Hh), Math.max(0, Zh.head + Hh)) : Bh.map(Th)
              }
            }))
          } else Vh = {
            changes: vh,
            selection: Zh && kh.selection.replaceRange(Zh)
          }
        }
        let Zh = "input.type";
        (hh.composing || hh.inputState.compositionPendingChange && hh.inputState.compositionEndedAt > Date.now() - 50) && (hh.inputState.compositionPendingChange = !1, Zh += ".compose", hh.inputState.compositionFirstChange && (Zh += ".start", hh.inputState.compositionFirstChange = !1));
        return kh.update(Vh, {
          userEvent: Zh,
          scrollIntoView: !0
        })
      }(hh, bh, Bh));
      return hh.state.facet(gb).some((Bh => Bh(hh, bh.from, bh.to, vh, Zh))) || hh.dispatch(Zh()), !0
    }

    function Ox(hh, bh, Bh, xh) {
      let Vh = Math.min(hh.length, bh.length),
        kh = 0;
      for (; kh < Vh && hh.charCodeAt(kh) == bh.charCodeAt(kh);) kh++;
      if (kh == Vh && hh.length == bh.length) return null;
      let Oh = hh.length,
        vh = bh.length;
      for (; Oh > 0 && vh > 0 && hh.charCodeAt(Oh - 1) == bh.charCodeAt(vh - 1);) Oh--, vh--;
      if ("end" == xh) {
        Bh -= Oh + Math.max(0, kh - Math.min(Oh, vh)) - kh
      }
      if (Oh < kh && hh.length < bh.length) {
        kh -= Bh <= kh && Bh >= Oh ? kh - Bh : 0, vh = kh + (vh - Oh), Oh = kh
      } else if (vh < kh) {
        kh -= Bh <= kh && Bh >= vh ? kh - Bh : 0, Oh = kh + (Oh - vh), vh = kh
      }
      return {
        from: kh,
        toA: Oh,
        toB: vh
      }
    }

    function vx(hh, bh) {
      return bh.head == hh.main.head && bh.anchor == hh.main.anchor
    }
    class Zx {
      setSelectionOrigin(hh) {
        this.lastSelectionOrigin = hh, this.lastSelectionTime = Date.now()
      }
      constructor(hh) {
        this.view = hh, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = hh.hasFocus, ih.safari && hh.contentDOM.addEventListener("input", (() => null)), ih.gecko && function(hh) {
          ax.has(hh) || (ax.add(hh), hh.addEventListener("copy", (() => {})), hh.addEventListener("cut", (() => {})))
        }(hh.contentDOM.ownerDocument)
      }
      handleEvent(hh) {
        (function(hh, bh) {
          if (!bh.bubbles) return !0;
          if (bh.defaultPrevented) return !1;
          for (let Bh, xh = bh.target; xh != hh.contentDOM; xh = xh.parentNode)
            if (!xh || 11 == xh.nodeType || (Bh = WB.get(xh)) && Bh.isWidget() && !Bh.isHidden && Bh.widget.ignoreEvent(bh)) return !1;
          return !0
        })(this.view, hh) && !this.ignoreDuringComposition(hh) && ("keydown" == hh.type && this.keydown(hh) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(hh.type, hh))) : this.runHandlers(hh.type, hh)))
      }
      runHandlers(hh, bh) {
        let Bh = this.handlers[hh];
        if (Bh) {
          for (let hh of Bh.observers) hh(this.view, bh);
          for (let hh of Bh.handlers) {
            if (bh.defaultPrevented) break;
            if (hh(this.view, bh)) {
              bh.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(hh) {
        let bh = nx(hh),
          Bh = this.handlers,
          xh = this.view.contentDOM;
        for (let Vh in bh)
          if ("scroll" != Vh) {
            let hh = !bh[Vh].handlers.length,
              kh = Bh[Vh];
            kh && hh != !kh.handlers.length && (xh.removeEventListener(Vh, this.handleEvent), kh = null), kh || xh.addEventListener(Vh, this.handleEvent, {
              passive: hh
            })
          } for (let Vh in Bh) "scroll" == Vh || bh[Vh] || xh.removeEventListener(Vh, this.handleEvent);
        this.handlers = bh
      }
      keydown(hh) {
        if (this.lastKeyCode = hh.keyCode, this.lastKeyTime = Date.now(), 9 == hh.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != hh.keyCode && Tx.indexOf(hh.keyCode) < 0 && (this.tabFocusMode = -1), ih.android && ih.chrome && !hh.synthetic && (13 == hh.keyCode || 8 == hh.keyCode)) return this.view.observer.delayAndroidKey(hh.key, hh.keyCode), !0;
        let bh;
        return !ih.ios || hh.synthetic || hh.altKey || hh.metaKey || hh.shiftKey || !((bh = ox.find((bh => bh.keyCode == hh.keyCode))) && !hh.ctrlKey || Wx.indexOf(hh.key) > -1 && hh.ctrlKey) ? (229 != hh.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = bh || hh, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(hh) {
        let bh = this.pendingIOSKey;
        return !!bh && (!("Enter" == bh.key && hh && hh.from < hh.to && /^\S+$/.test(hh.insert.toString())) && (this.pendingIOSKey = void 0, Vb(this.view.contentDOM, bh.key, bh.keyCode, bh instanceof KeyboardEvent ? bh : void 0)))
      }
      ignoreDuringComposition(hh) {
        return !(!/^key/.test(hh.type) || hh.synthetic) && (this.composing > 0 || !!(ih.safari && !ih.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(hh) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = hh
      }
      update(hh) {
        this.view.observer.update(hh), this.mouseSelection && this.mouseSelection.update(hh), this.draggedContent && hh.docChanged && (this.draggedContent = this.draggedContent.map(hh.changes)), hh.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function Rx(hh, bh) {
      return (Bh, xh) => {
        try {
          return bh.call(hh, xh, Bh)
        } catch (Vh) {
          yb(Bh.state, Vh)
        }
      }
    }

    function nx(hh) {
      let bh = Object.create(null);

      function Bh(hh) {
        return bh[hh] || (bh[hh] = {
          observers: [],
          handlers: []
        })
      }
      for (let xh of hh) {
        let hh = xh.spec,
          bh = hh && hh.plugin.domEventHandlers,
          Vh = hh && hh.plugin.domEventObservers;
        if (bh)
          for (let kh in bh) {
            let hh = bh[kh];
            hh && Bh(kh).handlers.push(Rx(xh.value, hh))
          }
        if (Vh)
          for (let kh in Vh) {
            let hh = Vh[kh];
            hh && Bh(kh).observers.push(Rx(xh.value, hh))
          }
      }
      for (let xh in fx) Bh(xh).handlers.push(fx[xh]);
      for (let xh in Xx) Bh(xh).observers.push(Xx[xh]);
      return bh
    }
    const ox = [{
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
      Wx = "dthko",
      Tx = [16, 17, 18, 20, 91, 92, 224, 225];

    function Hx(hh) {
      return .7 * Math.max(0, hh) + 8
    }
    class tx {
      constructor(hh, bh, Bh, Vh) {
        this.view = hh, this.startEvent = bh, this.style = Bh, this.mustSelect = Vh, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = bh, this.scrollParents = Eh(hh.contentDOM), this.atoms = hh.state.facet(xB).map((bh => bh(hh)));
        let kh = hh.contentDOM.ownerDocument;
        kh.addEventListener("mousemove", this.move = this.move.bind(this)), kh.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = bh.shiftKey, this.multiple = hh.state.facet(xh.k.allowMultipleSelections) && function(hh, bh) {
          let Bh = hh.state.facet(Ib);
          return Bh.length ? Bh[0](bh) : ih.mac ? bh.metaKey : bh.ctrlKey
        }(hh, bh), this.dragging = !(! function(hh, bh) {
          let {
            main: Bh
          } = hh.state.selection;
          if (Bh.empty) return !1;
          let xh = zh(hh.root);
          if (!xh || 0 == xh.rangeCount) return !0;
          let Vh = xh.getRangeAt(0).getClientRects();
          for (let kh = 0; kh < Vh.length; kh++) {
            let hh = Vh[kh];
            if (hh.left <= bh.clientX && hh.right >= bh.clientX && hh.top <= bh.clientY && hh.bottom >= bh.clientY) return !0
          }
          return !1
        }(hh, bh) || 1 != Lx(bh)) && null
      }
      start(hh) {
        !1 === this.dragging && this.select(hh)
      }
      move(hh) {
        if (0 == hh.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (bh = this.startEvent, Bh = hh, Math.max(Math.abs(bh.clientX - Bh.clientX), Math.abs(bh.clientY - Bh.clientY)) < 10)) return;
        var bh, Bh;
        this.select(this.lastEvent = hh);
        let xh = 0,
          Vh = 0,
          kh = 0,
          Oh = 0,
          vh = this.view.win.innerWidth,
          Zh = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: kh,
          right: vh
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: Oh,
          bottom: Zh
        } = this.scrollParents.y.getBoundingClientRect());
        let Rh = vB(this.view);
        hh.clientX - Rh.left <= kh + 6 ? xh = -Hx(kh - hh.clientX) : hh.clientX + Rh.right >= vh - 6 && (xh = Hx(hh.clientX - vh)), hh.clientY - Rh.top <= Oh + 6 ? Vh = -Hx(Oh - hh.clientY) : hh.clientY + Rh.bottom >= Zh - 6 && (Vh = Hx(hh.clientY - Zh)), this.setScrollSpeed(xh, Vh)
      }
      up(hh) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || hh.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let hh = this.view.contentDOM.ownerDocument;
        hh.removeEventListener("mousemove", this.move), hh.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(hh, bh) {
        this.scrollSpeed = {
          x: hh,
          y: bh
        }, hh || bh ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: hh,
          y: bh
        } = this.scrollSpeed;
        hh && this.scrollParents.x && (this.scrollParents.x.scrollLeft += hh, hh = 0), bh && this.scrollParents.y && (this.scrollParents.y.scrollTop += bh, bh = 0), (hh || bh) && this.view.win.scrollBy(hh, bh), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(hh) {
        let {
          view: bh
        } = this, Bh = yB(this.atoms, this.style.get(hh, this.extend, this.multiple));
        !this.mustSelect && Bh.eq(bh.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: Bh,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(hh) {
        hh.transactions.some((hh => hh.isUserEvent("input.type"))) ? this.destroy() : this.style.update(hh) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const fx = Object.create(null),
      Xx = Object.create(null),
      Kx = ih.ie && ih.ie_version < 15 || ih.ios && ih.webkit_version < 604;

    function mx(hh, bh, Bh) {
      for (let xh of hh.facet(bh)) Bh = xh(Bh, hh);
      return Bh
    }

    function wx(hh, bh) {
      bh = mx(hh.state, sb, bh);
      let Bh, {
          state: Vh
        } = hh,
        kh = 1,
        Oh = Vh.toText(bh),
        vh = Oh.lines == Vh.selection.eW.length;
      if (null != dx && Vh.selection.eW.every((hh => hh.empty)) && dx == Oh.toString()) {
        let hh = -1;
        Bh = Vh.changeByRange((Bh => {
          let Zh = Vh.doc.lineAt(Bh.from);
          if (Zh.from == hh) return {
            range: Bh
          };
          hh = Zh.from;
          let Rh = Vh.toText((vh ? Oh.line(kh++).text : bh) + Vh.lineBreak);
          return {
            changes: {
              from: Zh.from,
              insert: Rh
            },
            range: xh.j.cursor(Bh.from + Rh.length)
          }
        }))
      } else Bh = vh ? Vh.changeByRange((hh => {
        let bh = Oh.line(kh++);
        return {
          changes: {
            from: hh.from,
            to: hh.to,
            insert: bh.text
          },
          range: xh.j.cursor(hh.from + bh.length)
        }
      })) : Vh.replaceSelection(Oh);
      hh.dispatch(Bh, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function lx(hh, bh, Bh, Vh) {
      if (1 == Vh) return xh.j.cursor(bh, Bh);
      if (2 == Vh) return function(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Vh = hh.charCategorizer(bh),
          kh = hh.doc.lineAt(bh),
          Oh = bh - kh.from;
        if (0 == kh.length) return xh.j.cursor(bh);
        0 == Oh ? Bh = 1 : Oh == kh.length && (Bh = -1);
        let vh = Oh,
          Zh = Oh;
        Bh < 0 ? vh = (0, xh.T)(kh.text, Oh, !1) : Zh = (0, xh.T)(kh.text, Oh);
        let Rh = Vh(kh.text.slice(vh, Zh));
        for (; vh > 0;) {
          let hh = (0, xh.T)(kh.text, vh, !1);
          if (Vh(kh.text.slice(hh, vh)) != Rh) break;
          vh = hh
        }
        for (; Zh < kh.length;) {
          let hh = (0, xh.T)(kh.text, Zh);
          if (Vh(kh.text.slice(Zh, hh)) != Rh) break;
          Zh = hh
        }
        return xh.j.range(vh + kh.from, Zh + kh.from)
      }(hh.state, bh, Bh);
      {
        let Vh = hh.docView.lineAt(bh, Bh),
          kh = hh.state.doc.lineAt(Vh ? Vh.posAtEnd : bh),
          Oh = Vh ? Vh.posAtStart : kh.from,
          vh = Vh ? Vh.posAtEnd : kh.to;
        return vh < hh.state.doc.length && vh == kh.to && vh++, xh.j.range(Oh, vh)
      }
    }
    Xx.scroll = hh => {
      hh.inputState.lastScrollTop = hh.scrollDOM.scrollTop, hh.inputState.lastScrollLeft = hh.scrollDOM.scrollLeft
    }, Xx.wheel = Xx.mousewheel = hh => {
      hh.inputState.lastWheelEvent = Date.now()
    }, fx.keydown = (hh, bh) => (hh.inputState.setSelectionOrigin("select"), 27 == bh.keyCode && 0 != hh.inputState.tabFocusMode && (hh.inputState.tabFocusMode = Date.now() + 2e3), !1), Xx.touchstart = (hh, bh) => {
      let Bh = hh.inputState,
        xh = bh.targetTouches[0];
      Bh.lastTouchTime = Date.now(), xh && (Bh.lastTouchX = xh.clientX, Bh.lastTouchY = xh.clientY), Bh.setSelectionOrigin("select.pointer")
    }, Xx.touchmove = hh => {
      hh.inputState.setSelectionOrigin("select.pointer")
    }, fx.mousedown = (hh, bh) => {
      if (hh.observer.flush(), hh.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let Bh = null;
      for (let xh of hh.state.facet(Sb))
        if (Bh = xh(hh, bh), Bh) break;
      if (Bh || 0 != bh.button || (Bh = function(hh, bh) {
          let Bh = hh.posAndSideAtCoords({
              x: bh.clientX,
              y: bh.clientY
            }, !1),
            Vh = Lx(bh),
            kh = hh.state.selection;
          return {
            update(hh) {
              hh.docChanged && (Bh.pos = hh.changes.mapPos(Bh.pos), kh = kh.map(hh.changes))
            },
            get(bh, Oh, vh) {
              let Zh, Rh = hh.posAndSideAtCoords({
                  x: bh.clientX,
                  y: bh.clientY
                }, !1),
                nh = lx(hh, Rh.pos, Rh.assoc, Vh);
              if (Bh.pos != Rh.pos && !Oh) {
                let bh = lx(hh, Bh.pos, Bh.assoc, Vh),
                  kh = Math.min(bh.from, nh.from),
                  Oh = Math.max(bh.to, nh.to);
                nh = kh < nh.from ? xh.j.range(kh, Oh, nh.assoc) : xh.j.range(Oh, kh, nh.assoc)
              }
              return Oh ? kh.replaceRange(kh.main.extend(nh.from, nh.to, nh.assoc)) : vh && 1 == Vh && kh.eW.length > 1 && (Zh = function(hh, bh) {
                for (let Bh = 0; Bh < hh.eW.length; Bh++) {
                  let {
                    from: Vh,
                    to: kh
                  } = hh.eW[Bh];
                  if (Vh <= bh && kh >= bh) return xh.j.create(hh.eW.slice(0, Bh).concat(hh.eW.slice(Bh + 1)), hh.mainIndex == Bh ? 0 : hh.mainIndex - (hh.mainIndex > Bh ? 1 : 0))
                }
                return null
              }(kh, Rh.pos)) ? Zh : vh ? kh.addRange(nh) : xh.j.create([nh])
            }
          }
        }(hh, bh)), Bh) {
        let xh = !hh.hasFocus;
        hh.inputState.startMouseSelection(new tx(hh, bh, Bh, xh)), xh && hh.observer.ignore((() => {
          Bb(hh.contentDOM);
          let bh = hh.root.activeElement;
          bh && !bh.contains(hh.contentDOM) && bh.blur()
        }));
        let Vh = hh.inputState.mouseSelection;
        if (Vh) return Vh.start(bh), !1 === Vh.dragging
      } else hh.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Cx = ih.ie && ih.ie_version <= 11;
    let ix = null,
      Yx = 0,
      Qx = 0;

    function Lx(hh) {
      if (!Cx) return hh.detail;
      let bh = ix,
        Bh = Qx;
      return ix = hh, Qx = Date.now(), Yx = !bh || Bh > Date.now() - 400 && Math.abs(bh.clientX - hh.clientX) < 2 && Math.abs(bh.clientY - hh.clientY) < 2 ? (Yx + 1) % 3 : 1
    }

    function px(hh, bh, Bh, xh) {
      if (!(Bh = mx(hh.state, sb, Bh))) return;
      let Vh = hh.posAtCoords({
          x: bh.clientX,
          y: bh.clientY
        }, !1),
        {
          draggedContent: kh
        } = hh.inputState,
        Oh = xh && kh && function(hh, bh) {
          let Bh = hh.state.facet(Jb);
          return Bh.length ? Bh[0](bh) : ih.mac ? !bh.altKey : !bh.ctrlKey
        }(hh, bh) ? {
          from: kh.from,
          to: kh.to
        } : null,
        vh = {
          from: Vh,
          insert: Bh
        },
        Zh = hh.state.changes(Oh ? [Oh, vh] : vh);
      hh.focus(), hh.dispatch({
        changes: Zh,
        selection: {
          anchor: Zh.mapPos(Vh, -1),
          head: Zh.mapPos(Vh, 1)
        },
        userEvent: Oh ? "move.drop" : "input.drop"
      }), hh.inputState.draggedContent = null
    }
    fx.dragstart = (hh, bh) => {
      let {
        selection: {
          main: Bh
        }
      } = hh.state;
      if (bh.target.draggable) {
        let Vh = hh.docView.tile.nearest(bh.target);
        if (Vh && Vh.isWidget()) {
          let hh = Vh.posAtStart,
            bh = hh + Vh.length;
          (hh >= Bh.to || bh <= Bh.from) && (Bh = xh.j.range(hh, bh))
        }
      }
      let {
        inputState: Vh
      } = hh;
      return Vh.mouseSelection && (Vh.mouseSelection.dragging = !0), Vh.draggedContent = Bh, bh.dataTransfer && (bh.dataTransfer.setData("Text", mx(hh.state, qb, hh.state.sliceDoc(Bh.from, Bh.to))), bh.dataTransfer.effectAllowed = "copyMove"), !1
    }, fx.dragend = hh => (hh.inputState.draggedContent = null, !1), fx.drop = (hh, bh) => {
      if (!bh.dataTransfer) return !1;
      if (hh.state.readOnly) return !0;
      let Bh = bh.dataTransfer.files;
      if (Bh && Bh.length) {
        let xh = Array(Bh.length),
          Vh = 0,
          kh = () => {
            ++Vh == Bh.length && px(hh, bh, xh.filter((hh => null != hh)).join(hh.state.lineBreak), !1)
          };
        for (let hh = 0; hh < Bh.length; hh++) {
          let bh = new FileReader;
          bh.onerror = kh, bh.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(bh.result) || (xh[hh] = bh.result), kh()
          }, bh.readAsText(Bh[hh])
        }
        return !0
      } {
        let Bh = bh.dataTransfer.getData("Text");
        if (Bh) return px(hh, bh, Bh, !0), !0
      }
      return !1
    }, fx.paste = (hh, bh) => {
      if (hh.state.readOnly) return !0;
      hh.observer.flush();
      let Bh = Kx ? null : bh.clipboardData;
      return Bh ? (wx(hh, Bh.getData("text/plain") || Bh.getData("text/uri-list")), !0) : (function(hh) {
        let bh = hh.dom.parentNode;
        if (!bh) return;
        let Bh = bh.appendChild(document.createElement("textarea"));
        Bh.style.cssText = "position: fixed; left: -10000px; top: 10px", Bh.focus(), setTimeout((() => {
          hh.focus(), Bh.remove(), wx(hh, Bh.value)
        }), 50)
      }(hh), !1)
    };
    let dx = null;
    fx.copy = fx.cut = (hh, bh) => {
      if (!Dh(hh.contentDOM, hh.observer.selectionRange)) return !1;
      let {
        text: Bh,
        eW: xh,
        linewise: Vh
      } = function(hh) {
        let bh = [],
          Bh = [],
          xh = !1;
        for (let Vh of hh.selection.eW) Vh.empty || (bh.push(hh.sliceDoc(Vh.from, Vh.to)), Bh.push(Vh));
        if (!bh.length) {
          let Vh = -1;
          for (let {
              from: xh
            }
            of hh.selection.eW) {
            let kh = hh.doc.lineAt(xh);
            kh.number > Vh && (bh.push(kh.text), Bh.push({
              from: kh.from,
              to: Math.min(hh.doc.length, kh.to + 1)
            })), Vh = kh.number
          }
          xh = !0
        }
        return {
          text: mx(hh, qb, bh.join(hh.lineBreak)),
          eW: Bh,
          linewise: xh
        }
      }(hh.state);
      if (!Bh && !Vh) return !1;
      dx = Vh ? Bh : null, "cut" != bh.type || hh.state.readOnly || hh.dispatch({
        changes: xh,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let kh = Kx ? null : bh.clipboardData;
      return kh ? (kh.clearData(), kh.setData("text/plain", Bh), !0) : (function(hh, bh) {
        let Bh = hh.dom.parentNode;
        if (!Bh) return;
        let xh = Bh.appendChild(document.createElement("textarea"));
        xh.style.cssText = "position: fixed; left: -10000px; top: 10px", xh.value = bh, xh.focus(), xh.selectionEnd = bh.length, xh.selectionStart = 0, setTimeout((() => {
          xh.remove(), hh.focus()
        }), 50)
      }(hh, Bh), !1)
    };
    const Ix = xh.e.define();

    function Jx(hh, bh) {
      let Bh = [];
      for (let xh of hh.facet(Fb)) {
        let Vh = xh(hh, bh);
        Vh && Bh.push(Vh)
      }
      return Bh.length ? hh.update({
        effects: Bh,
        annotations: Ix.of(!0)
      }) : null
    }

    function Sx(hh) {
      setTimeout((() => {
        let bh = hh.hasFocus;
        if (bh != hh.inputState.notifiedFocused) {
          let Bh = Jx(hh.state, bh);
          Bh ? hh.dispatch(Bh) : hh.update([])
        }
      }), 10)
    }
    Xx.focus = hh => {
      hh.inputState.lastFocusTime = Date.now(), hh.scrollDOM.scrollTop || !hh.inputState.lastScrollTop && !hh.inputState.lastScrollLeft || (hh.scrollDOM.scrollTop = hh.inputState.lastScrollTop, hh.scrollDOM.scrollLeft = hh.inputState.lastScrollLeft), Sx(hh)
    }, Xx.blur = hh => {
      hh.observer.clearSelectionRange(), Sx(hh)
    }, Xx.compositionstart = Xx.compositionupdate = hh => {
      hh.observer.editContext || (null == hh.inputState.compositionFirstChange && (hh.inputState.compositionFirstChange = !0), hh.inputState.composing < 0 && (hh.inputState.composing = 0))
    }, Xx.compositionend = hh => {
      hh.observer.editContext || (hh.inputState.composing = -1, hh.inputState.compositionEndedAt = Date.now(), hh.inputState.compositionPendingKey = !0, hh.inputState.compositionPendingChange = hh.observer.pendingRecords().length > 0, hh.inputState.compositionFirstChange = null, ih.chrome && ih.android ? hh.observer.flushSoon() : hh.inputState.compositionPendingChange ? Promise.resolve().then((() => hh.observer.flush())) : setTimeout((() => {
        hh.inputState.composing < 0 && hh.docView.hasComposition && hh.update([])
      }), 50))
    }, Xx.contextmenu = hh => {
      hh.inputState.lastContextMenu = Date.now()
    }, fx.beforeinput = (hh, bh) => {
      var Bh, xh;
      if ("insertText" != bh.inputType && "insertCompositionText" != bh.inputType || (hh.inputState.insertingText = bh.data, hh.inputState.insertingTextAt = Date.now()), "insertReplacementText" == bh.inputType && hh.observer.editContext) {
        let xh = null === (Bh = bh.dataTransfer) || void 0 === Bh ? void 0 : Bh.getData("text/plain"),
          Vh = bh.getTargetRanges();
        if (xh && Vh.length) {
          let bh = Vh[0],
            Bh = hh.posAtDOM(bh.startContainer, bh.startOffset),
            kh = hh.posAtDOM(bh.endContainer, bh.endOffset);
          return kx(hh, {
            from: Bh,
            to: kh,
            insert: hh.state.toText(xh)
          }, null), !0
        }
      }
      let Vh;
      if (ih.chrome && ih.android && (Vh = ox.find((hh => hh.inputType == bh.inputType))) && (hh.observer.delayAndroidKey(Vh.key, Vh.keyCode), "Backspace" == Vh.key || "Delete" == Vh.key)) {
        let bh = (null === (xh = window.visualViewport) || void 0 === xh ? void 0 : xh.height) || 0;
        setTimeout((() => {
          var Bh;
          ((null === (Bh = window.visualViewport) || void 0 === Bh ? void 0 : Bh.height) || 0) > bh + 10 && hh.hasFocus && (hh.contentDOM.blur(), hh.focus())
        }), 100)
      }
      return ih.ios && "deleteContentForward" == bh.inputType && hh.observer.flushSoon(), ih.safari && "insertText" == bh.inputType && hh.inputState.composing >= 0 && setTimeout((() => Xx.compositionend(hh, bh)), 20), !1
    };
    const ax = new Set;
    const Nx = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let gx = !1;

    function Fx() {
      gx = !1
    }
    class sx {
      constructor(hh) {
        this.lineWrapping = hh, this.doc = xh.C.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(hh, bh) {
        let Bh = this.doc.lineAt(bh).number - this.doc.lineAt(hh).number + 1;
        return this.lineWrapping && (Bh += Math.max(0, Math.ceil((bh - hh - Bh * this.lineLength * .5) / this.lineLength))), this.lineHeight * Bh
      }
      heightForLine(hh) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((hh - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(hh) {
        return this.doc = hh, this
      }
      mustRefreshForWrapping(hh) {
        return Nx.indexOf(hh) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(hh) {
        let bh = !1;
        for (let Bh = 0; Bh < hh.length; Bh++) {
          let xh = hh[Bh];
          xh < 0 ? Bh++ : this.heightSamples[Math.floor(10 * xh)] || (bh = !0, this.heightSamples[Math.floor(10 * xh)] = !0)
        }
        return bh
      }
      refresh(hh, bh, Bh, xh, Vh, kh) {
        let Oh = Nx.indexOf(hh) > -1,
          vh = Math.abs(bh - this.lineHeight) > .3 || this.lineWrapping != Oh || Math.abs(Bh - this.charWidth) > .1;
        if (this.lineWrapping = Oh, this.lineHeight = bh, this.charWidth = Bh, this.textHeight = xh, this.lineLength = Vh, vh) {
          this.heightSamples = {};
          for (let hh = 0; hh < kh.length; hh++) {
            let bh = kh[hh];
            bh < 0 ? hh++ : this.heightSamples[Math.floor(10 * bh)] = !0
          }
        }
        return vh
      }
    }
    class qx {
      constructor(hh, bh) {
        this.from = hh, this.heights = bh, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class zx {
      constructor(hh, bh, Bh, xh, Vh) {
        this.from = hh, this.length = bh, this.top = Bh, this.height = xh, this._content = Vh
      }
      get type() {
        return "number" == typeof this._content ? Jh.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof gh ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(hh) {
        let bh = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(hh._content) ? hh._content : [hh]);
        return new zx(this.from, this.length + hh.length, this.top, this.height + hh.height, bh)
      }
    }
    var cx = function(hh) {
      return hh[hh.ByPos = 0] = "ByPos", hh[hh.ByHeight = 1] = "ByHeight", hh[hh.ByPosNoHeight = 2] = "ByPosNoHeight", hh
    }(cx || (cx = {}));
    const Dx = .001;
    class jx {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = hh, this.height = bh, this.flags = Bh
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(hh) {
        this.flags = (hh ? 2 : 0) | -3 & this.flags
      }
      setHeight(hh) {
        this.height != hh && (Math.abs(this.height - hh) > Dx && (gx = !0), this.height = hh)
      }
      replace(hh, bh, Bh) {
        return jx.of(Bh)
      }
      decomposeLeft(hh, bh) {
        bh.push(this)
      }
      decomposeRight(hh, bh) {
        bh.push(this)
      }
      applyChanges(hh, bh, Bh, xh) {
        let Vh = this,
          kh = Bh.doc;
        for (let Oh = xh.length - 1; Oh >= 0; Oh--) {
          let {
            fromA: vh,
            toA: Zh,
            fromB: Rh,
            toB: nh
          } = xh[Oh], oh = Vh.lineAt(vh, cx.ByPosNoHeight, Bh.setDoc(bh), 0, 0), Wh = oh.to >= Zh ? oh : Vh.lineAt(Zh, cx.ByPosNoHeight, Bh, 0, 0);
          for (nh += Wh.to - Zh, Zh = Wh.to; Oh > 0 && oh.from <= xh[Oh - 1].toA;) vh = xh[Oh - 1].fromA, Rh = xh[Oh - 1].fromB, Oh--, vh < oh.from && (oh = Vh.lineAt(vh, cx.ByPosNoHeight, Bh, 0, 0));
          Rh += oh.from - vh, vh = oh.from;
          let Th = Mx.build(Bh.setDoc(kh), hh, Rh, nh);
          Vh = ex(Vh, Vh.replace(vh, Zh, Th))
        }
        return Vh.updateHeight(Bh, 0)
      }
      static empty() {
        return new Px(0, 0, 0)
      }
      static of (hh) {
        if (1 == hh.length) return hh[0];
        let bh = 0,
          Bh = hh.length,
          xh = 0,
          Vh = 0;
        for (;;)
          if (bh == Bh)
            if (xh > 2 * Vh) {
              let Vh = hh[bh - 1];
              Vh.break ? hh.splice(--bh, 1, Vh.left, null, Vh.right) : hh.splice(--bh, 1, Vh.left, Vh.right), Bh += 1 + Vh.break, xh -= Vh.size
            } else {
              if (!(Vh > 2 * xh)) break;
              {
                let bh = hh[Bh];
                bh.break ? hh.splice(Bh, 1, bh.left, null, bh.right) : hh.splice(Bh, 1, bh.left, bh.right), Bh += 2 + bh.break, Vh -= bh.size
              }
            }
        else if (xh < Vh) {
          let Bh = hh[bh++];
          Bh && (xh += Bh.size)
        } else {
          let bh = hh[--Bh];
          bh && (Vh += bh.size)
        }
        let kh = 0;
        return null == hh[bh - 1] ? (kh = 1, bh--) : null == hh[bh] && (kh = 1, Bh++), new Ux(jx.of(hh.slice(0, bh)), kh, jx.of(hh.slice(Bh)))
      }
    }

    function ex(hh, bh) {
      return hh == bh ? hh : (hh.constructor != bh.constructor && (gx = !0), bh)
    }
    jx.prototype.size = 1;
    const Gx = Sh.replace({});
    class yx extends jx {
      constructor(hh, bh, Bh) {
        super(hh, bh), this.deco = Bh, this.spaceAbove = 0
      }
      mainBlock(hh, bh) {
        return new zx(bh, this.length, hh + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(hh, bh, Bh, xh) {
        return this.spaceAbove && hh < Bh + this.spaceAbove ? new zx(xh, 0, Bh, this.spaceAbove, Gx) : this.mainBlock(Bh, xh)
      }
      lineAt(hh, bh, Bh, xh, Vh) {
        let kh = this.mainBlock(xh, Vh);
        return this.spaceAbove ? this.blockAt(0, Bh, xh, Vh).join(kh) : kh
      }
      forEachLine(hh, bh, Bh, xh, Vh, kh) {
        hh <= Vh + this.length && bh >= Vh && kh(this.lineAt(0, cx.ByPos, Bh, xh, Vh))
      }
      setMeasuredHeight(hh) {
        let bh = hh.heights[hh.index++];
        bh < 0 ? (this.spaceAbove = -bh, bh = hh.heights[hh.index++]) : this.spaceAbove = 0, this.setHeight(bh)
      }
      updateHeight(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bh = arguments.length > 3 ? arguments[3] : void 0;
        return Bh && Bh.from <= bh && Bh.more && this.setMeasuredHeight(Bh), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class Px extends yx {
      constructor(hh, bh, Bh) {
        super(hh, bh, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Bh
      }
      mainBlock(hh, bh) {
        return new zx(bh, this.length, hh + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(hh, bh, Bh) {
        let xh = Bh[0];
        return 1 == Bh.length && (xh instanceof Px || xh instanceof rx && 4 & xh.flags) && Math.abs(this.length - xh.length) < 10 ? (xh instanceof rx ? xh = new Px(xh.length, this.height, this.spaceAbove) : xh.height = this.height, this.outdated || (xh.outdated = !1), xh) : jx.of(Bh)
      }
      updateHeight(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          xh = arguments.length > 3 ? arguments[3] : void 0;
        return xh && xh.from <= bh && xh.more ? this.setMeasuredHeight(xh) : (Bh || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, hh.heightForLine(this.length - this.collapsed)) + this.breaks * hh.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class rx extends jx {
      constructor(hh) {
        super(hh, 0)
      }
      heightMetrics(hh, bh) {
        let Bh, xh = hh.doc.lineAt(bh).number,
          Vh = hh.doc.lineAt(bh + this.length).number,
          kh = Vh - xh + 1,
          Oh = 0;
        if (hh.lineWrapping) {
          let bh = Math.min(this.height, hh.lineHeight * kh);
          Bh = bh / kh, this.length > kh + 1 && (Oh = (this.height - bh) / (this.length - kh - 1))
        } else Bh = this.height / kh;
        return {
          firstLine: xh,
          lastLine: Vh,
          perLine: Bh,
          perChar: Oh
        }
      }
      blockAt(hh, bh, Bh, xh) {
        let {
          firstLine: Vh,
          lastLine: kh,
          perLine: Oh,
          perChar: vh
        } = this.heightMetrics(bh, xh);
        if (bh.lineWrapping) {
          let Vh = xh + (hh < bh.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (hh - Bh) / this.height)) * this.length)),
            kh = bh.doc.lineAt(Vh),
            Zh = Oh + kh.length * vh,
            Rh = Math.max(Bh, hh - Zh / 2);
          return new zx(kh.from, kh.length, Rh, Zh, 0)
        } {
          let xh = Math.max(0, Math.min(kh - Vh, Math.floor((hh - Bh) / Oh))),
            {
              from: vh,
              length: Zh
            } = bh.doc.line(Vh + xh);
          return new zx(vh, Zh, Bh + Oh * xh, Oh, 0)
        }
      }
      lineAt(hh, bh, Bh, xh, Vh) {
        if (bh == cx.ByHeight) return this.blockAt(hh, Bh, xh, Vh);
        if (bh == cx.ByPosNoHeight) {
          let {
            from: bh,
            to: xh
          } = Bh.doc.lineAt(hh);
          return new zx(bh, xh - bh, 0, 0, 0)
        }
        let {
          firstLine: kh,
          perLine: Oh,
          perChar: vh
        } = this.heightMetrics(Bh, Vh), Zh = Bh.doc.lineAt(hh), Rh = Oh + Zh.length * vh, nh = Zh.number - kh, oh = xh + Oh * nh + vh * (Zh.from - Vh - nh);
        return new zx(Zh.from, Zh.length, Math.max(xh, Math.min(oh, xh + this.height - Rh)), Rh, 0)
      }
      forEachLine(hh, bh, Bh, xh, Vh, kh) {
        hh = Math.max(hh, Vh), bh = Math.min(bh, Vh + this.length);
        let {
          firstLine: Oh,
          perLine: vh,
          perChar: Zh
        } = this.heightMetrics(Bh, Vh);
        for (let Rh = hh, nh = xh; Rh <= bh;) {
          let bh = Bh.doc.lineAt(Rh);
          if (Rh == hh) {
            let Bh = bh.number - Oh;
            nh += vh * Bh + Zh * (hh - Vh - Bh)
          }
          let xh = vh + Zh * bh.length;
          kh(new zx(bh.from, bh.length, nh, xh, 0)), nh += xh, Rh = bh.to + 1
        }
      }
      replace(hh, bh, Bh) {
        let xh = this.length - bh;
        if (xh > 0) {
          let hh = Bh[Bh.length - 1];
          hh instanceof rx ? Bh[Bh.length - 1] = new rx(hh.length + xh) : Bh.push(null, new rx(xh - 1))
        }
        if (hh > 0) {
          let bh = Bh[0];
          bh instanceof rx ? Bh[0] = new rx(hh + bh.length) : Bh.unshift(new rx(hh - 1), null)
        }
        return jx.of(Bh)
      }
      decomposeLeft(hh, bh) {
        bh.push(new rx(hh - 1), null)
      }
      decomposeRight(hh, bh) {
        bh.push(null, new rx(this.length - hh - 1))
      }
      updateHeight(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          xh = arguments.length > 3 ? arguments[3] : void 0,
          Vh = bh + this.length;
        if (xh && xh.from <= bh + this.length && xh.more) {
          let Bh = [],
            kh = Math.max(bh, xh.from),
            Oh = -1;
          for (xh.from > bh && Bh.push(new rx(xh.from - bh - 1).updateHeight(hh, bh)); kh <= Vh && xh.more;) {
            let bh = hh.doc.lineAt(kh).length;
            Bh.length && Bh.push(null);
            let Vh = xh.heights[xh.index++],
              vh = 0;
            Vh < 0 && (vh = -Vh, Vh = xh.heights[xh.index++]), -1 == Oh ? Oh = Vh : Math.abs(Vh - Oh) >= Dx && (Oh = -2);
            let Zh = new Px(bh, Vh, vh);
            Zh.outdated = !1, Bh.push(Zh), kh += bh + 1
          }
          kh <= Vh && Bh.push(null, new rx(Vh - kh).updateHeight(hh, kh));
          let vh = jx.of(Bh);
          return (Oh < 0 || Math.abs(vh.height - this.height) >= Dx || Math.abs(Oh - this.heightMetrics(hh, bh).perLine) >= Dx) && (gx = !0), ex(this, vh)
        }
        return (Bh || this.outdated) && (this.setHeight(hh.heightForGap(bh, bh + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Ux extends jx {
      constructor(hh, bh, Bh) {
        super(hh.length + bh + Bh.length, hh.height + Bh.height, bh | (hh.outdated || Bh.outdated ? 2 : 0)), this.left = hh, this.right = Bh, this.size = hh.size + Bh.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(hh, bh, Bh, xh) {
        let Vh = Bh + this.left.height;
        return hh < Vh ? this.left.blockAt(hh, bh, Bh, xh) : this.right.blockAt(hh, bh, Vh, xh + this.left.length + this.break)
      }
      lineAt(hh, bh, Bh, xh, Vh) {
        let kh = xh + this.left.height,
          Oh = Vh + this.left.length + this.break,
          vh = bh == cx.ByHeight ? hh < kh : hh < Oh,
          Zh = vh ? this.left.lineAt(hh, bh, Bh, xh, Vh) : this.right.lineAt(hh, bh, Bh, kh, Oh);
        if (this.break || (vh ? Zh.to < Oh : Zh.from > Oh)) return Zh;
        let Rh = bh == cx.ByPosNoHeight ? cx.ByPosNoHeight : cx.ByPos;
        return vh ? Zh.join(this.right.lineAt(Oh, Rh, Bh, kh, Oh)) : this.left.lineAt(Oh, Rh, Bh, xh, Vh).join(Zh)
      }
      forEachLine(hh, bh, Bh, xh, Vh, kh) {
        let Oh = xh + this.left.height,
          vh = Vh + this.left.length + this.break;
        if (this.break) hh < vh && this.left.forEachLine(hh, bh, Bh, xh, Vh, kh), bh >= vh && this.right.forEachLine(hh, bh, Bh, Oh, vh, kh);
        else {
          let Zh = this.lineAt(vh, cx.ByPos, Bh, xh, Vh);
          hh < Zh.from && this.left.forEachLine(hh, Zh.from - 1, Bh, xh, Vh, kh), Zh.to >= hh && Zh.from <= bh && kh(Zh), bh > Zh.to && this.right.forEachLine(Zh.to + 1, bh, Bh, Oh, vh, kh)
        }
      }
      replace(hh, bh, Bh) {
        let xh = this.left.length + this.break;
        if (bh < xh) return this.balanced(this.left.replace(hh, bh, Bh), this.right);
        if (hh > this.left.length) return this.balanced(this.left, this.right.replace(hh - xh, bh - xh, Bh));
        let Vh = [];
        hh > 0 && this.decomposeLeft(hh, Vh);
        let kh = Vh.length;
        for (let Oh of Bh) Vh.push(Oh);
        if (hh > 0 && Ax(Vh, kh - 1), bh < this.length) {
          let hh = Vh.length;
          this.decomposeRight(bh, Vh), Ax(Vh, hh)
        }
        return jx.of(Vh)
      }
      decomposeLeft(hh, bh) {
        let Bh = this.left.length;
        if (hh <= Bh) return this.left.decomposeLeft(hh, bh);
        bh.push(this.left), this.break && (Bh++, hh >= Bh && bh.push(null)), hh > Bh && this.right.decomposeLeft(hh - Bh, bh)
      }
      decomposeRight(hh, bh) {
        let Bh = this.left.length,
          xh = Bh + this.break;
        if (hh >= xh) return this.right.decomposeRight(hh - xh, bh);
        hh < Bh && this.left.decomposeRight(hh, bh), this.break && hh < xh && bh.push(null), bh.push(this.right)
      }
      balanced(hh, bh) {
        return hh.size > 2 * bh.size || bh.size > 2 * hh.size ? jx.of(this.break ? [hh, null, bh] : [hh, bh]) : (this.left = ex(this.left, hh), this.right = ex(this.right, bh), this.setHeight(hh.height + bh.height), this.outdated = hh.outdated || bh.outdated, this.size = hh.size + bh.size, this.length = hh.length + this.break+bh.length, this)
      }
      updateHeight(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          xh = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: Vh,
            right: kh
          } = this,
          Oh = bh + Vh.length + this.break,
          vh = null;
        return xh && xh.from <= bh + Vh.length && xh.more ? vh = Vh = Vh.updateHeight(hh, bh, Bh, xh) : Vh.updateHeight(hh, bh, Bh), xh && xh.from <= Oh + kh.length && xh.more ? vh = kh = kh.updateHeight(hh, Oh, Bh, xh) : kh.updateHeight(hh, Oh, Bh), vh ? this.balanced(Vh, kh) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function Ax(hh, bh) {
      let Bh, xh;
      null == hh[bh] && (Bh = hh[bh - 1]) instanceof rx && (xh = hh[bh + 1]) instanceof rx && hh.splice(bh - 1, 3, new rx(Bh.length + 1 + xh.length))
    }
    class Mx {
      constructor(hh, bh) {
        this.pos = hh, this.oracle = bh, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = hh
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(hh, bh) {
        if (this.lineStart > -1) {
          let hh = Math.min(bh, this.lineEnd),
            Bh = this.nodes[this.nodes.length - 1];
          Bh instanceof Px ? Bh.length += hh - this.pos : (hh > this.pos || !this.isCovered) && this.nodes.push(new Px(hh - this.pos, -1, 0)), this.writtenTo = hh, bh > hh && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = bh
      }
      point(hh, bh, Bh) {
        if (hh < bh || Bh.heightRelevant) {
          let xh = Bh.widget ? Bh.widget.estimatedHeight : 0,
            Vh = Bh.widget ? Bh.widget.lineBreaks : 0;
          xh < 0 && (xh = this.oracle.lineHeight);
          let kh = bh - hh;
          Bh.block ? this.addBlock(new yx(kh, xh, Bh)) : (kh || Vh || xh >= 5) && this.addLineDeco(xh, Vh, kh)
        } else bh > hh && this.span(hh, bh);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: hh,
          to: bh
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = hh, this.lineEnd = bh, this.writtenTo < hh && ((this.writtenTo < hh - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, hh - 1)), this.nodes.push(null)), this.pos > hh && this.nodes.push(new Px(this.pos - hh, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(hh, bh) {
        let Bh = new rx(bh - hh);
        return this.oracle.doc.lineAt(hh).to == bh && (Bh.flags |= 4), Bh
      }
      ensureLine() {
        this.enterLine();
        let hh = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (hh instanceof Px) return hh;
        let bh = new Px(0, -1, 0);
        return this.nodes.push(bh), bh
      }
      addBlock(hh) {
        this.enterLine();
        let bh = hh.deco;
        bh && bh.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(hh), this.writtenTo = this.pos = this.pos + hh.length, bh && bh.endSide > 0 && (this.covering = hh)
      }
      addLineDeco(hh, bh, Bh) {
        let xh = this.ensureLine();
        xh.length += Bh, xh.collapsed += Bh, xh.widgetHeight = Math.max(xh.widgetHeight, hh), xh.breaks += bh, this.writtenTo = this.pos = this.pos + Bh
      }
      finish(hh) {
        let bh = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || bh instanceof Px || this.isCovered ? (this.writtenTo < this.pos || null == bh) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new Px(0, -1, 0));
        let Bh = hh;
        for (let xh of this.nodes) xh instanceof Px && xh.updateHeight(this.oracle, Bh), Bh += xh ? xh.length : 1;
        return this.nodes
      }
      static build(hh, bh, Bh, Vh) {
        let kh = new Mx(Bh, hh);
        return xh.t.spans(bh, Bh, Vh, kh, 0), kh.finish(Bh)
      }
    }
    class Ex {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(hh, bh, Bh, xh) {
        (hh < bh || Bh && Bh.heightRelevant || xh && xh.heightRelevant) && sh(hh, bh, this.changes, 5)
      }
    }

    function ux(hh, bh) {
      let Bh = hh.getBoundingClientRect(),
        xh = hh.ownerDocument,
        Vh = xh.defaultView || window,
        kh = Math.max(0, Bh.left),
        Oh = Math.min(Vh.innerWidth, Bh.right),
        vh = Math.max(0, Bh.top),
        Zh = Math.min(Vh.innerHeight, Bh.bottom);
      for (let Rh = hh.parentNode; Rh && Rh != xh.body;)
        if (1 == Rh.nodeType) {
          let bh = Rh,
            Bh = window.getComputedStyle(bh);
          if ((bh.scrollHeight > bh.clientHeight || bh.scrollWidth > bh.clientWidth) && "visible" != Bh.overflow) {
            let Bh = bh.getBoundingClientRect();
            kh = Math.max(kh, Bh.left), Oh = Math.min(Oh, Bh.right), vh = Math.max(vh, Bh.top), Zh = Math.min(Rh == hh.parentNode ? Vh.innerHeight : Zh, Bh.bottom)
          }
          Rh = "absolute" == Bh.position || "fixed" == Bh.position ? bh.offsetParent : bh.parentNode
        } else {
          if (11 != Rh.nodeType) break;
          Rh = Rh.host
        } return {
        left: kh - Bh.left,
        right: Math.max(kh, Oh) - Bh.left,
        top: vh - (Bh.top + bh),
        bottom: Math.max(vh, Zh) - (Bh.top + bh)
      }
    }

    function hV(hh, bh) {
      let Bh = hh.getBoundingClientRect();
      return {
        left: 0,
        right: Bh.right - Bh.left,
        top: bh,
        bottom: Bh.bottom - (Bh.top + bh)
      }
    }
    class bV {
      constructor(hh, bh, Bh, xh) {
        this.from = hh, this.to = bh, this.size = Bh, this.displaySize = xh
      }
      static same(hh, bh) {
        if (hh.length != bh.length) return !1;
        for (let Bh = 0; Bh < hh.length; Bh++) {
          let xh = hh[Bh],
            Vh = bh[Bh];
          if (xh.from != Vh.from || xh.to != Vh.to || xh.size != Vh.size) return !1
        }
        return !0
      }
      draw(hh, bh) {
        return Sh.replace({
          widget: new BV(this.displaySize * (bh ? hh.scaleY : hh.scaleX), bh)
        }).range(this.from, this.to)
      }
    }
    class BV extends Ih {
      constructor(hh, bh) {
        super(), this.size = hh, this.vertical = bh
      }
      eq(hh) {
        return hh.size == this.size && hh.vertical == this.vertical
      }
      toDOM() {
        let hh = document.createElement("div");
        return this.vertical ? hh.style.height = this.size + "px" : (hh.style.width = this.size + "px", hh.style.height = "2px", hh.style.display = "inline-block"), hh
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class xV {
      constructor(hh, bh) {
        this.view = hh, this.state = bh, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = vV, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Rb.LTR, this.HBh = [], this.mustEnforceCursorAssoc = !1;
        let Bh = bh.facet(ub).some((hh => "function" != typeof hh && "cm-lineWrapping" == hh.class));
        this.heightOracle = new sx(Bh), this.stateDeco = ZV(bh), this.heightMap = jx.empty().applyChanges(this.stateDeco, xh.C.empty, this.heightOracle.setDoc(bh.doc), [new RB(0, 0, 0, bh.doc.length)]);
        for (let xh = 0; xh < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); xh++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = Sh.set(this.lineGaps.map((hh => hh.draw(this, !1)))), this.scrollParent = hh.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let hh = [this.viewport],
          {
            main: bh
          } = this.state.selection;
        for (let Bh = 0; Bh <= 1; Bh++) {
          let xh = Bh ? bh.head : bh.anchor;
          if (!hh.some((hh => {
              let {
                from: bh,
                to: Bh
              } = hh;
              return xh >= bh && xh <= Bh
            }))) {
            let {
              from: bh,
              to: Bh
            } = this.lineBlockAt(xh);
            hh.push(new VV(bh, Bh))
          }
        }
        return this.viewports = hh.sort(((hh, bh) => hh.from - bh.from)), this.updateScaler()
      }
      updateScaler() {
        let hh = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? vV : new RV(this.heightOracle, this.heightMap, this.viewports), hh.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (hh => {
          this.viewportLines.push(nV(hh, this.scaler))
        }))
      }
      update(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = hh.state;
        let Bh = this.stateDeco;
        this.stateDeco = ZV(this.state);
        let Vh = hh.changedRanges,
          kh = RB.extendWithRanges(Vh, function(hh, bh, Bh) {
            let Vh = new Ex;
            return xh.t.compare(hh, bh, Bh, Vh, 0), Vh.changes
          }(Bh, this.stateDeco, hh ? hh.changes : xh.ChangeSet.empty(this.state.doc.length))),
          Oh = this.heightMap.height,
          vh = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Fx(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, hh.startState.doc, this.heightOracle.setDoc(this.state.doc), kh), (this.heightMap.height != Oh || gx) && (hh.flags |= 2), vh ? (this.scrollAnchorPos = hh.changes.mapPos(vh.from, -1), this.scrollAnchorHeight = vh.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = Oh);
        let Zh = kh.length ? this.mapViewport(this.viewport, hh.changes) : this.viewport;
        (bh && (bh.range.head < Zh.from || bh.range.head > Zh.to) || !this.viewportIsAppropriate(Zh)) && (Zh = this.getViewport(0, bh));
        let Rh = Zh.from != this.viewport.from || Zh.to != this.viewport.to;
        this.viewport = Zh, hh.flags |= this.updateForViewport(), (Rh || !hh.changes.empty || 2 & hh.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, hh.changes))), hh.flags |= this.computeVisibleRanges(hh.changes), bh && (this.scrollTarget = bh), !this.mustEnforceCursorAssoc && (hh.selectionSet || hh.focusChanged) && hh.view.lineWrapping && hh.state.selection.main.empty && hh.state.selection.main.assoc && !hh.state.facet(cb) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: hh
        } = this, bh = hh.contentDOM, Bh = window.getComputedStyle(bh), Vh = this.heightOracle, kh = Bh.whiteSpace;
        this.defaultTextDirection = "rtl" == Bh.direction ? Rb.RTL : Rb.LTR;
        let Oh = this.heightOracle.mustRefreshForWrapping(kh) || "refresh" === this.mustMeasureContent,
          vh = bh.getBoundingClientRect(),
          Zh = Oh || this.mustMeasureContent || this.contentDOMHeight != vh.height;
        this.contentDOMHeight = vh.height, this.mustMeasureContent = !1;
        let Rh = 0,
          nh = 0;
        if (vh.width && vh.height) {
          let {
            scaleX: hh,
            scaleY: Bh
          } = Mh(bh, vh);
          (hh > .005 && Math.abs(this.scaleX - hh) > .005 || Bh > .005 && Math.abs(this.scaleY - Bh) > .005) && (this.scaleX = hh, this.scaleY = Bh, Rh |= 16, Oh = Zh = !0)
        }
        let oh = (parseInt(Bh.paddingTop) || 0) * this.scaleY,
          Wh = (parseInt(Bh.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == oh && this.paddingBottom == Wh || (this.paddingTop = oh, this.paddingBottom = Wh, Rh |= 18), this.editorWidth != hh.scrollDOM.clientWidth && (Vh.lineWrapping && (Zh = !0), this.editorWidth = hh.scrollDOM.clientWidth, Rh |= 16);
        let Th = Eh(this.view.contentDOM, !1).y;
        Th != this.scrollParent && (this.scrollParent = Th, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let Hh = this.getScrollOffset();
        this.scrollOffset != Hh && (this.scrollAnchorHeight = -1, this.scrollOffset = Hh), this.scrolledToBottom = kb(this.scrollParent || hh.win);
        let th = (this.printing ? hV : ux)(bh, this.paddingTop),
          fh = th.top - this.pixelViewport.top,
          Xh = th.bottom - this.pixelViewport.bottom;
        this.pixelViewport = th;
        let Kh = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (Kh != this.inView && (this.inView = Kh, Kh && (Zh = !0)), !this.inView && !this.scrollTarget && ! function(hh) {
            let bh = hh.getBoundingClientRect(),
              Bh = hh.ownerDocument.defaultView || window;
            return bh.left < Bh.innerWidth && bh.right > 0 && bh.top < Bh.innerHeight && bh.bottom > 0
          }(hh.dom)) return 0;
        let mh = vh.width;
        if (this.contentDOMWidth == mh && this.editorHeight == hh.scrollDOM.clientHeight || (this.contentDOMWidth = vh.width, this.editorHeight = hh.scrollDOM.clientHeight, Rh |= 16), Zh) {
          let bh = hh.docView.measureVisibleLineHeights(this.viewport);
          if (Vh.mustRefreshForHeights(bh) && (Oh = !0), Oh || Vh.lineWrapping && Math.abs(mh - this.contentDOMWidth) > Vh.charWidth) {
            let {
              lineHeight: Bh,
              charWidth: xh,
              textHeight: vh
            } = hh.docView.measureTextSize();
            Oh = Bh > 0 && Vh.refresh(kh, Bh, xh, vh, Math.max(5, mh / xh), bh), Oh && (hh.docView.minWidth = 0, Rh |= 16)
          }
          fh > 0 && Xh > 0 ? nh = Math.max(fh, Xh) : fh < 0 && Xh < 0 && (nh = Math.min(fh, Xh)), Fx();
          for (let Bh of this.viewports) {
            let kh = Bh.from == this.viewport.from ? bh : hh.docView.measureVisibleLineHeights(Bh);
            this.heightMap = (Oh ? jx.empty().applyChanges(this.stateDeco, xh.C.empty, this.heightOracle, [new RB(0, 0, 0, hh.state.doc.length)]) : this.heightMap).updateHeight(Vh, 0, Oh, new qx(Bh.from, kh))
          }
          gx && (Rh |= 2)
        }
        let wh = !this.viewportIsAppropriate(this.viewport, nh) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return wh && (2 & Rh && (Rh |= this.updateScaler()), this.viewport = this.getViewport(nh, this.scrollTarget), Rh |= this.updateForViewport()), (2 & Rh || wh) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(Oh ? [] : this.lineGaps, hh)), Rh |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, hh.docView.enforceCursorAssoc()), Rh
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(hh, bh) {
        let Bh = .5 - Math.max(-.5, Math.min(.5, hh / 1e3 / 2)),
          xh = this.heightMap,
          Vh = this.heightOracle,
          {
            visibleTop: kh,
            visibleBottom: Oh
          } = this,
          vh = new VV(xh.lineAt(kh - 1e3 * Bh, cx.ByHeight, Vh, 0, 0).from, xh.lineAt(Oh + 1e3 * (1 - Bh), cx.ByHeight, Vh, 0, 0).to);
        if (bh) {
          let {
            head: hh
          } = bh.range;
          if (hh < vh.from || hh > vh.to) {
            let Bh, kh = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              Oh = xh.lineAt(hh, cx.ByPos, Vh, 0, 0);
            Bh = "center" == bh.y ? (Oh.top + Oh.bottom) / 2 - kh / 2 : "start" == bh.y || "nearest" == bh.y && hh < vh.from ? Oh.top : Oh.bottom - kh, vh = new VV(xh.lineAt(Bh - 500, cx.ByHeight, Vh, 0, 0).from, xh.lineAt(Bh + kh + 500, cx.ByHeight, Vh, 0, 0).to)
          }
        }
        return vh
      }
      mapViewport(hh, bh) {
        let Bh = bh.mapPos(hh.from, -1),
          xh = bh.mapPos(hh.to, 1);
        return new VV(this.heightMap.lineAt(Bh, cx.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(xh, cx.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(hh) {
        let {
          from: bh,
          to: Bh
        } = hh, xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: Vh
        } = this.heightMap.lineAt(bh, cx.ByPos, this.heightOracle, 0, 0), {
          bottom: kh
        } = this.heightMap.lineAt(Bh, cx.ByPos, this.heightOracle, 0, 0), {
          visibleTop: Oh,
          visibleBottom: vh
        } = this;
        return (0 == bh || Vh <= Oh - Math.max(10, Math.min(-xh, 250))) && (Bh == this.state.doc.length || kh >= vh + Math.max(10, Math.min(xh, 250))) && Vh > Oh - 2e3 && kh < vh + 2e3
      }
      mapLineGaps(hh, bh) {
        if (!hh.length || bh.empty) return hh;
        let Bh = [];
        for (let xh of hh) bh.touchesRange(xh.from, xh.to) || Bh.push(new bV(bh.mapPos(xh.from), bh.mapPos(xh.to), xh.size, xh.displaySize));
        return Bh
      }
      ensureLineGaps(hh, bh) {
        let Bh = this.heightOracle.lineWrapping,
          Vh = Bh ? 1e4 : 2e3,
          kh = Vh >> 1,
          Oh = Vh << 1;
        if (this.defaultTextDirection != Rb.LTR && !Bh) return [];
        let vh = [],
          Zh = (Vh, Oh, Rh, nh) => {
            if (Oh - Vh < kh) return;
            let oh = this.state.selection.main,
              Wh = [oh.from];
            oh.empty || Wh.push(oh.to);
            for (let hh of Wh)
              if (hh > Vh && hh < Oh) return Zh(Vh, hh - 10, Rh, nh), void Zh(hh + 10, Oh, Rh, nh);
            let Th = function(hh, bh) {
              for (let Bh of hh)
                if (bh(Bh)) return Bh;
              return
            }(hh, (hh => hh.from >= Rh.from && hh.to <= Rh.to && Math.abs(hh.from - Vh) < kh && Math.abs(hh.to - Oh) < kh && !Wh.some((bh => hh.from < bh && hh.to > bh))));
            if (!Th) {
              if (Oh < Rh.to && bh && Bh && bh.HBh.some((hh => hh.from <= Oh && hh.to >= Oh))) {
                let hh = bh.moveToLineBoundary(xh.j.cursor(Oh), !1, !0).head;
                hh > Vh && (Oh = hh)
              }
              let hh = this.gapSize(Rh, Vh, Oh, nh);
              Th = new bV(Vh, Oh, hh, Bh || hh < 2e6 ? hh : 2e6)
            }
            vh.push(Th)
          },
          Rh = bh => {
            if (bh.length < Oh || bh.type != Jh.Text) return;
            let kh = function(hh, bh, Bh) {
              let Vh = [],
                kh = hh,
                Oh = 0;
              xh.t.spans(Bh, hh, bh, {
                span() {},
                point(hh, bh) {
                  hh > kh && (Vh.push({
                    from: kh,
                    to: hh
                  }), Oh += hh - kh), kh = bh
                }
              }, 20), kh < bh && (Vh.push({
                from: kh,
                to: bh
              }), Oh += bh - kh);
              return {
                total: Oh,
                eW: Vh
              }
            }(bh.from, bh.to, this.stateDeco);
            if (kh.total < Oh) return;
            let vh, Rh, nh = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (Bh) {
              let hh, Bh, xh = Vh / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != nh) {
                let Vh = OV(kh, nh),
                  Oh = ((this.visibleBottom - this.visibleTop) / 2 + xh) / bh.height;
                hh = Vh - Oh, Bh = Vh + Oh
              } else hh = (this.visibleTop - bh.top - xh) / bh.height, Bh = (this.visibleBottom - bh.top + xh) / bh.height;
              vh = kV(kh, hh), Rh = kV(kh, Bh)
            } else {
              let Bh = kh.total * this.heightOracle.charWidth,
                xh = Vh * this.heightOracle.charWidth,
                Oh = 0;
              if (Bh > 2e6)
                for (let Vh of hh) Vh.from >= bh.from && Vh.from < bh.to && Vh.size != Vh.displaySize && Vh.from * this.heightOracle.charWidth + Oh < this.pixelViewport.left && (Oh = Vh.size - Vh.displaySize);
              let Zh, oh, Wh = this.pixelViewport.left + Oh,
                Th = this.pixelViewport.right + Oh;
              if (null != nh) {
                let hh = OV(kh, nh),
                  bh = ((Th - Wh) / 2 + xh) / Bh;
                Zh = hh - bh, oh = hh + bh
              } else Zh = (Wh - xh) / Bh, oh = (Th + xh) / Bh;
              vh = kV(kh, Zh), Rh = kV(kh, oh)
            }
            vh > bh.from && Zh(bh.from, vh, bh, kh), Rh < bh.to && Zh(Rh, bh.to, bh, kh)
          };
        for (let xh of this.viewportLines) Array.isArray(xh.type) ? xh.type.forEach(Rh) : Rh(xh);
        return vh
      }
      gapSize(hh, bh, Bh, xh) {
        let Vh = OV(xh, Bh) - OV(xh, bh);
        return this.heightOracle.lineWrapping ? hh.height * Vh : xh.total * this.heightOracle.charWidth * Vh
      }
      updateLineGaps(hh) {
        bV.same(hh, this.lineGaps) || (this.lineGaps = hh, this.lineGapDeco = Sh.set(hh.map((hh => hh.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(hh) {
        let bh = this.stateDeco;
        this.lineGaps.length && (bh = bh.concat(this.lineGapDeco));
        let Bh = [];
        xh.t.spans(bh, this.viewport.from, this.viewport.to, {
          span(hh, bh) {
            Bh.push({
              from: hh,
              to: bh
            })
          },
          point() {}
        }, 20);
        let Vh = 0;
        if (Bh.length != this.HBh.length) Vh = 12;
        else
          for (let xh = 0; xh < Bh.length && !(8 & Vh); xh++) {
            let bh = this.HBh[xh],
              kh = Bh[xh];
            bh.from == kh.from && bh.to == kh.to || (Vh |= 4, hh && hh.mapPos(bh.from, -1) == kh.from && hh.mapPos(bh.to, 1) == kh.to || (Vh |= 8))
          }
        return this.HBh = Bh, Vh
      }
      lineBlockAt(hh) {
        return hh >= this.viewport.from && hh <= this.viewport.to && this.viewportLines.find((bh => bh.from <= hh && bh.to >= hh)) || nV(this.heightMap.lineAt(hh, cx.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(hh) {
        return hh >= this.viewportLines[0].top && hh <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((bh => bh.top <= hh && bh.bottom >= hh)) || nV(this.heightMap.lineAt(this.scaler.fromDOM(hh), cx.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(hh) {
        let bh = this.lineBlockAtHeight(hh + 8);
        return bh.from >= this.viewport.from || this.viewportLines[0].top - hh > 200 ? bh : this.viewportLines[0]
      }
      elementAtHeight(hh) {
        return nV(this.heightMap.blockAt(this.scaler.fromDOM(hh), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class VV {
      constructor(hh, bh) {
        this.from = hh, this.to = bh
      }
    }

    function kV(hh, bh) {
      let {
        total: Bh,
        eW: xh
      } = hh;
      if (bh <= 0) return xh[0].from;
      if (bh >= 1) return xh[xh.length - 1].to;
      let Vh = Math.floor(Bh * bh);
      for (let kh = 0;; kh++) {
        let {
          from: hh,
          to: bh
        } = xh[kh], Bh = bh - hh;
        if (Vh <= Bh) return hh + Vh;
        Vh -= Bh
      }
    }

    function OV(hh, bh) {
      let Bh = 0;
      for (let {
          from: xh,
          to: Vh
        }
        of hh.eW) {
        if (bh <= Vh) {
          Bh += bh - xh;
          break
        }
        Bh += Vh - xh
      }
      return Bh / hh.total
    }
    const vV = {
      toDOM: hh => hh,
      fromDOM: hh => hh,
      scale: 1,
      eq(hh) {
        return hh == this
      }
    };

    function ZV(hh) {
      let bh = hh.facet(hB).filter((hh => "function" != typeof hh)),
        Bh = hh.facet(BB).filter((hh => "function" != typeof hh));
      return Bh.length && bh.push(xh.t.join(Bh)), bh
    }
    class RV {
      constructor(hh, bh, Bh) {
        let xh = 0,
          Vh = 0,
          kh = 0;
        this.viewports = Bh.map((Bh => {
          let {
            from: Vh,
            to: kh
          } = Bh, Oh = bh.lineAt(Vh, cx.ByPos, hh, 0, 0).top, vh = bh.lineAt(kh, cx.ByPos, hh, 0, 0).bottom;
          return xh += vh - Oh, {
            from: Vh,
            to: kh,
            top: Oh,
            bottom: vh,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - xh) / (bh.height - xh);
        for (let Oh of this.viewports) Oh.domTop = kh + (Oh.top - Vh) * this.scale, kh = Oh.domBottom = Oh.domTop + (Oh.bottom - Oh.top), Vh = Oh.bottom
      }
      toDOM(hh) {
        for (let bh = 0, Bh = 0, xh = 0;; bh++) {
          let Vh = bh < this.viewports.length ? this.viewports[bh] : null;
          if (!Vh || hh < Vh.top) return xh + (hh - Bh) * this.scale;
          if (hh <= Vh.bottom) return Vh.domTop + (hh - Vh.top);
          Bh = Vh.bottom, xh = Vh.domBottom
        }
      }
      fromDOM(hh) {
        for (let bh = 0, Bh = 0, xh = 0;; bh++) {
          let Vh = bh < this.viewports.length ? this.viewports[bh] : null;
          if (!Vh || hh < Vh.domTop) return Bh + (hh - xh) / this.scale;
          if (hh <= Vh.domBottom) return Vh.top + (hh - Vh.domTop);
          Bh = Vh.bottom, xh = Vh.domBottom
        }
      }
      eq(hh) {
        return hh instanceof RV && (this.scale == hh.scale && this.viewports.length == hh.viewports.length && this.viewports.every(((bh, Bh) => bh.from == hh.viewports[Bh].from && bh.to == hh.viewports[Bh].to)))
      }
    }

    function nV(hh, bh) {
      if (1 == bh.scale) return hh;
      let Bh = bh.toDOM(hh.top),
        xh = bh.toDOM(hh.bottom);
      return new zx(hh.from, hh.length, Bh, xh - Bh, Array.isArray(hh._content) ? hh._content.map((hh => nV(hh, bh))) : hh._content)
    }
    const oV = xh.m.define({
        combine: hh => hh.join(" ")
      }),
      WV = xh.m.define({
        combine: hh => hh.indexOf(!0) > -1
      }),
      TV = Vh.c.newName(),
      HV = Vh.c.newName(),
      tV = Vh.c.newName(),
      fV = {
        "&light": "." + HV,
        "&dark": "." + tV
      };

    function XV(hh, bh, Bh) {
      return new Vh.c(bh, {
        finish: bh => /&/.test(bh) ? bh.replace(/&\w*/, (bh => {
          if ("&" == bh) return hh;
          if (!Bh || !Bh[bh]) throw new RangeError(`Unsupported selector: ${bh}`);
          return Bh[bh]
        })) : hh + " " + bh
      })
    }
    const KV = XV("." + TV, {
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
      }, fV),
      mV = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      wV = ih.ie && ih.ie_version <= 11;
    class lV {
      constructor(hh) {
        this.view = hh, this.active = !1, this.editContext = null, this.selectionRange = new uh, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = hh.contentDOM, this.observer = new MutationObserver((bh => {
          for (let hh of bh) this.queue.push(hh);
          (ih.ie && ih.ie_version <= 11 || ih.ios && hh.composing) && bh.some((hh => "childList" == hh.type && hh.removedNodes.length || "characterData" == hh.type && hh.oldValue.length > hh.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !ih.android || !1 === hh.constructor.EDIT_CONTEXT || ih.chrome && ih.chrome_version < 126 || (this.editContext = new YV(hh), hh.state.facet(Pb) && (hh.contentDOM.editContext = this.editContext.editContext)), wV && (this.onCharData = hh => {
          this.queue.push({
            target: hh.target,
            type: "characterData",
            oldValue: hh.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.mw = this.mw.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var hh;
          (null === (hh = this.view.docView) || void 0 === hh ? void 0 : hh.lastUpdate) < Date.now() - 75 && this.mw()
        })), this.resizeScroll.observe(hh.scrollDOM)), this.addWindowListeners(this.win = hh.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((hh => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), hh.length > 0 && hh[hh.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((hh => {
          hh.length > 0 && hh[hh.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(hh) {
        this.view.inputState.runHandlers("scroll", hh), this.intersecting && this.view.measure()
      }
      onScroll(hh) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(hh)
      }
      mw() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(hh) {
        ("change" != hh.type && hh.type || hh.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(hh) {
        if (this.gapIntersection && (hh.length != this.gaps.length || this.gaps.some(((bh, Bh) => bh != hh[Bh])))) {
          this.gapIntersection.disconnect();
          for (let bh of hh) this.gapIntersection.observe(bh);
          this.gaps = hh
        }
      }
      onSelectionChange(hh) {
        let bh = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: Bh
        } = this, xh = this.selectionRange;
        if (Bh.state.facet(Pb) ? Bh.root.activeElement != this.dom : !Dh(this.dom, xh)) return;
        let Vh = xh.anchorNode && Bh.docView.tile.nearest(xh.anchorNode);
        Vh && Vh.isWidget() && Vh.widget.ignoreEvent(hh) ? bh || (this.selectionChanged = !1) : (ih.ie && ih.ie_version <= 11 || ih.android && ih.chrome) && !Bh.state.selection.main.empty && xh.focusNode && eh(xh.focusNode, xh.focusOffset, xh.anchorNode, xh.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: hh
        } = this, bh = zh(hh.root);
        if (!bh) return !1;
        let Bh = ih.safari && 11 == hh.root.nodeType && hh.root.activeElement == this.dom && function(hh, bh) {
          if (bh.getComposedRanges) {
            let Bh = bh.getComposedRanges(hh.root)[0];
            if (Bh) return iV(hh, Bh)
          }
          let Bh = null;

          function xh(hh) {
            hh.preventDefault(), hh.stopImmediatePropagation(), Bh = hh.getTargetRanges()[0]
          }
          return hh.contentDOM.addEventListener("beforeinput", xh, !0), hh.dom.ownerDocument.execCommand("indent"), hh.contentDOM.removeEventListener("beforeinput", xh, !0), Bh ? iV(hh, Bh) : null
        }(this.view, bh) || bh;
        if (!Bh || this.selectionRange.eq(Bh)) return !1;
        let xh = Dh(this.dom, Bh);
        return xh && !this.selectionChanged && hh.inputState.lastFocusTime > Date.now() - 200 && hh.inputState.lastTouchTime < Date.now() - 300 && function(hh, bh) {
          let Bh = bh.focusNode,
            xh = bh.focusOffset;
          if (!Bh || bh.anchorNode != Bh || bh.anchorOffset != xh) return !1;
          for (xh = Math.min(xh, rh(Bh));;)
            if (xh) {
              if (1 != Bh.nodeType) return !1;
              let hh = Bh.childNodes[xh - 1];
              "false" == hh.contentEditable ? xh-- : (Bh = hh, xh = rh(Bh))
            } else {
              if (Bh == hh) return !0;
              xh = Gh(Bh), Bh = Bh.parentNode
            }
        }(this.dom, Bh) ? (this.view.inputState.lastFocusTime = 0, hh.docView.updateSelection(), !1) : (this.selectionRange.setRange(Bh), xh && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(hh, bh) {
        this.selectionRange.set(hh.node, hh.offset, bh.node, bh.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let hh = 0,
          bh = null;
        for (let Bh = this.dom; Bh;)
          if (1 == Bh.nodeType) !bh && hh < this.scrollTargets.length && this.scrollTargets[hh] == Bh ? hh++ : bh || (bh = this.scrollTargets.slice(0, hh)), bh && bh.push(Bh), Bh = Bh.assignedSlot || Bh.parentNode;
          else {
            if (11 != Bh.nodeType) break;
            Bh = Bh.host
          } if (hh < this.scrollTargets.length && !bh && (bh = this.scrollTargets.slice(0, hh)), bh) {
          for (let hh of this.scrollTargets) hh.removeEventListener("scroll", this.onScroll);
          for (let hh of this.scrollTargets = bh) hh.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(hh) {
        if (!this.active) return hh();
        try {
          return this.stop(), hh()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, mV), wV && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), wV && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(hh, bh) {
        var Bh;
        if (!this.delayedAndroidKey) {
          let hh = () => {
            let hh = this.delayedAndroidKey;
            if (hh) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = hh.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && hh.force && Vb(this.dom, hh.key, hh.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(hh)
        }
        this.delayedAndroidKey && "Enter" != hh || (this.delayedAndroidKey = {
          key: hh,
          keyCode: bh,
          force: this.lastChange < Date.now() - 50 || !!(null === (Bh = this.delayedAndroidKey) || void 0 === Bh ? void 0 : Bh.force)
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
        for (let hh of this.observer.takeRecords()) this.queue.push(hh);
        return this.queue
      }
      processRecords() {
        let hh = this.pendingRecords();
        hh.length && (this.queue = []);
        let bh = -1,
          Bh = -1,
          xh = !1;
        for (let Vh of hh) {
          let hh = this.readMutation(Vh);
          hh && (hh.typeOver && (xh = !0), -1 == bh ? ({
            from: bh,
            to: Bh
          } = hh) : (bh = Math.min(hh.from, bh), Bh = Math.max(hh.to, Bh)))
        }
        return {
          from: bh,
          to: Bh,
          typeOver: xh
        }
      }
      readChange() {
        let {
          from: hh,
          to: bh,
          typeOver: Bh
        } = this.processRecords(), xh = this.selectionChanged && Dh(this.dom, this.selectionRange);
        if (hh < 0 && !xh) return null;
        hh > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let Vh = new Bx(this.view, hh, bh, Bh);
        return this.view.docView.domChanged = {
          newSel: Vh.newSel ? Vh.newSel.main : null
        }, Vh
      }
      flush() {
        let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        hh && this.readSelectionRange();
        let bh = this.readChange();
        if (!bh) return this.view.requestMeasure(), !1;
        let Bh = this.view.state,
          xh = Vx(this.view, bh);
        return this.view.state == Bh && (bh.domChanged || bh.newSel && !vx(this.view.state.selection, bh.newSel.main)) && this.view.update([]), xh
      }
      readMutation(hh) {
        let bh = this.view.docView.tile.nearest(hh.target);
        if (!bh || bh.isWidget()) return null;
        if (bh.markDirty("attributes" == hh.type), "childList" == hh.type) {
          let Bh = CV(bh, hh.previousSibling || hh.target.previousSibling, -1),
            xh = CV(bh, hh.nextSibling || hh.target.nextSibling, 1);
          return {
            from: Bh ? bh.posAfter(Bh) : bh.posAtStart,
            to: xh ? bh.posBefore(xh) : bh.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == hh.type ? {
          from: bh.posAtStart,
          to: bh.posAtEnd,
          typeOver: hh.target.nodeValue == hh.oldValue
        } : null
      }
      setWindow(hh) {
        hh != this.win && (this.removeWindowListeners(this.win), this.win = hh, this.addWindowListeners(this.win))
      }
      addWindowListeners(hh) {
        hh.addEventListener("resize", this.mw), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : hh.addEventListener("beforeprint", this.onPrint), hh.addEventListener("scroll", this.onScroll), hh.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(hh) {
        hh.removeEventListener("scroll", this.onScroll), hh.removeEventListener("resize", this.mw), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : hh.removeEventListener("beforeprint", this.onPrint), hh.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(hh) {
        this.editContext && (this.editContext.update(hh), hh.startState.facet(Pb) != hh.state.facet(Pb) && (hh.view.contentDOM.editContext = hh.state.facet(Pb) ? this.editContext.editContext : null))
      }
      destroy() {
        var hh, bh, Bh;
        this.stop(), null === (hh = this.intersection) || void 0 === hh || hh.disconnect(), null === (bh = this.gapIntersection) || void 0 === bh || bh.disconnect(), null === (Bh = this.resizeScroll) || void 0 === Bh || Bh.disconnect();
        for (let xh of this.scrollTargets) xh.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function CV(hh, bh, Bh) {
      for (; bh;) {
        let xh = WB.get(bh);
        if (xh && xh.parent == hh) return xh;
        let Vh = bh.parentNode;
        bh = Vh != hh.dom ? Vh : Bh > 0 ? bh.nextSibling : bh.previousSibling
      }
      return null
    }

    function iV(hh, bh) {
      let Bh = bh.startContainer,
        xh = bh.startOffset,
        Vh = bh.endContainer,
        kh = bh.endOffset,
        Oh = hh.docView.domAtPos(hh.state.selection.main.anchor, 1);
      return eh(Oh.node, Oh.offset, Vh, kh) && ([Bh, xh, Vh, kh] = [Vh, kh, Bh, xh]), {
        anchorNode: Bh,
        anchorOffset: xh,
        focusNode: Vh,
        focusOffset: kh
      }
    }
    class YV {
      constructor(hh) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(hh.state);
        let bh = this.editContext = new window.EditContext({
          text: hh.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, hh.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(hh.state.selection.main.head)
        });
        this.handlers.textupdate = Bh => {
          let Vh = hh.state.selection.main,
            {
              anchor: kh,
              head: Oh
            } = Vh,
            vh = this.toEditorPos(Bh.updateRangeStart),
            Zh = this.toEditorPos(Bh.updateRangeEnd);
          hh.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: Bh.updateRangeStart,
            editorBase: vh,
            drifted: !1
          });
          let Rh = Zh - vh > Bh.text.length;
          vh == this.from && kh < this.from ? vh = kh : Zh == this.to && kh > this.to && (Zh = kh);
          let nh = Ox(hh.state.sliceDoc(vh, Zh), Bh.text, (Rh ? Vh.from : Vh.to) - vh, Rh ? "end" : null);
          if (!nh) {
            let bh = xh.j.single(this.toEditorPos(Bh.selectionStart), this.toEditorPos(Bh.selectionEnd));
            return void(vx(bh, Vh) || hh.dispatch({
              selection: bh,
              userEvent: "select"
            }))
          }
          let oh = {
            from: nh.from + vh,
            to: nh.toA + vh,
            insert: xh.C.of(Bh.text.slice(nh.from, nh.toB).split("\n"))
          };
          if ((ih.mac || ih.android) && oh.from == Oh - 1 && /^\. ?$/.test(Bh.text) && "off" == hh.contentDOM.getAttribute("autocorrect") && (oh = {
              from: vh,
              to: Zh,
              insert: xh.C.of([Bh.text.replace(".", " ")])
            }), this.pendingContextChange = oh, !hh.state.readOnly) {
            let bh = this.to - this.from + (oh.to - oh.from + oh.insert.length);
            kx(hh, oh, xh.j.single(this.toEditorPos(Bh.selectionStart, bh), this.toEditorPos(Bh.selectionEnd, bh)))
          }
          this.pendingContextChange && (this.revertPending(hh.state), this.setSelection(hh.state)), oh.from < oh.to && !oh.insert.length && hh.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(bh.text.slice(Math.max(0, Bh.updateRangeStart - 1), Math.min(bh.text.length, Bh.updateRangeStart + 1))) && this.handlers.compositionend(Bh)
        }, this.handlers.characterboundsupdate = Bh => {
          let xh = [],
            Vh = null;
          for (let bh = this.toEditorPos(Bh.rangeStart), kh = this.toEditorPos(Bh.rangeEnd); bh < kh; bh++) {
            let Bh = hh.coordsForChar(bh);
            Vh = Bh && new DOMRect(Bh.left, Bh.top, Bh.right - Bh.left, Bh.bottom - Bh.top) || Vh || new DOMRect, xh.push(Vh)
          }
          bh.updateCharacterBounds(Bh.rangeStart, xh)
        }, this.handlers.textformatupdate = bh => {
          let Bh = [];
          for (let hh of bh.getTextFormats()) {
            let bh = hh.underlineStyle,
              xh = hh.underlineThickness;
            if (!/none/i.test(bh) && !/none/i.test(xh)) {
              let Vh = this.toEditorPos(hh.rangeStart),
                kh = this.toEditorPos(hh.rangeEnd);
              if (Vh < kh) {
                let hh = `text-decoration: underline ${/^[a-z]/.test(bh)?bh+" ":"Dashed"==bh?"dashed ":"Squiggle"==bh?"wavy ":""}${/thin/i.test(xh)?1:2}px`;
                Bh.push(Sh.mark({
                  attributes: {
                    style: hh
                  }
                }).range(Vh, kh))
              }
            }
          }
          hh.dispatch({
            effects: Gb.of(Sh.set(Bh))
          })
        }, this.handlers.compositionstart = () => {
          hh.inputState.composing < 0 && (hh.inputState.composing = 0, hh.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (hh.inputState.composing = -1, hh.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: bh
            } = this.composing;
            this.composing = null, bh && this.reset(hh.state)
          }
        };
        for (let Bh in this.handlers) bh.addEventListener(Bh, this.handlers[Bh]);
        this.measureReq = {
          read: hh => {
            this.editContext.updateControlBounds(hh.contentDOM.getBoundingClientRect());
            let bh = zh(hh.root);
            bh && bh.rangeCount && this.editContext.updateSelectionBounds(bh.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(hh) {
        let bh = 0,
          Bh = !1,
          xh = this.pendingContextChange;
        return hh.changes.iterChanges(((Vh, kh, Oh, vh, Zh) => {
          if (Bh) return;
          let Rh = Zh.length - (kh - Vh);
          if (xh && kh >= xh.to) {
            if (xh.from == Vh && xh.to == kh && xh.insert.eq(Zh)) return xh = this.pendingContextChange = null, bh += Rh, void(this.to += Rh);
            xh = null, this.revertPending(hh.state)
          }
          if (Vh += bh, (kh += bh) <= this.from) this.from += Rh, this.to += Rh;
          else if (Vh < this.to) {
            if (Vh < this.from || kh > this.to || this.to - this.from + Zh.length > 3e4) return void(Bh = !0);
            this.editContext.updateText(this.toContextPos(Vh), this.toContextPos(kh), Zh.toString()), this.to += Rh
          }
          bh += Rh
        })), xh && !Bh && this.revertPending(hh.state), !Bh
      }
      update(hh) {
        let bh = this.pendingContextChange,
          Bh = hh.startState.selection.main;
        this.composing && (this.composing.drifted || !hh.changes.touchesRange(Bh.from, Bh.to) && hh.transactions.some((hh => !hh.isUserEvent("input.type") && hh.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = hh.changes.mapPos(this.composing.editorBase)) : this.applyEdits(hh) && this.rangeIsValid(hh.state) ? (hh.docChanged || hh.selectionSet || bh) && this.setSelection(hh.state) : (this.pendingContextChange = null, this.reset(hh.state)), (hh.geometryChanged || hh.docChanged || hh.selectionSet) && hh.view.requestMeasure(this.measureReq)
      }
      resetRange(hh) {
        let {
          head: bh
        } = hh.selection.main;
        this.from = Math.max(0, bh - 1e4), this.to = Math.min(hh.doc.length, bh + 1e4)
      }
      reset(hh) {
        this.resetRange(hh), this.editContext.updateText(0, this.editContext.text.length, hh.doc.sliceString(this.from, this.to)), this.setSelection(hh)
      }
      revertPending(hh) {
        let bh = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(bh.from), this.toContextPos(bh.from + bh.insert.length), hh.doc.sliceString(bh.from, bh.to))
      }
      setSelection(hh) {
        let {
          main: bh
        } = hh.selection, Bh = this.toContextPos(Math.max(this.from, Math.min(this.to, bh.anchor))), xh = this.toContextPos(bh.head);
        this.editContext.selectionStart == Bh && this.editContext.selectionEnd == xh || this.editContext.updateSelection(Bh, xh)
      }
      rangeIsValid(hh) {
        let {
          head: bh
        } = hh.selection.main;
        return !(this.from > 0 && bh - this.from < 500 || this.to < hh.doc.length && this.to - bh < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        hh = Math.min(hh, bh);
        let Bh = this.composing;
        return Bh && Bh.drifted ? Bh.editorBase + (hh - Bh.contextBase) : hh + this.from
      }
      toContextPos(hh) {
        let bh = this.composing;
        return bh && bh.drifted ? bh.contextBase + (hh - bh.editorBase) : hh - this.from
      }
      destroy() {
        for (let hh in this.handlers) this.editContext.removeEventListener(hh, this.handlers[hh])
      }
    }
    class QV {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get HBh() {
        return this.viewState.HBh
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
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var bh;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), hh.parent && hh.parent.appendChild(this.dom);
        let {
          dispatch: Bh
        } = hh;
        this.dispatchTransactions = hh.dispatchTransactions || Bh && (hh => hh.forEach((hh => Bh(hh, this)))) || (hh => this.update(hh)), this.dispatch = this.dispatch.bind(this), this._root = hh.root || function(hh) {
          for (; hh;) {
            if (hh && (9 == hh.nodeType || 11 == hh.nodeType && hh.host)) return hh;
            hh = hh.assignedSlot || hh.parentNode
          }
          return null
        }(hh.parent) || document, this.viewState = new xV(this, hh.state || xh.k.create(hh)), hh.scrollTo && hh.scrollTo.is(eb) && (this.viewState.scrollTarget = hh.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Ub).map((hh => new Mb(hh)));
        for (let xh of this.plugins) xh.update(this);
        this.observer = new lV(this), this.inputState = new Zx(this), this.inputState.ensureHandlers(this.plugins), this.docView = new FB(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (bh = document.fonts) || void 0 === bh ? void 0 : bh.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        let Vh = 1 == bh.length && bh[0] instanceof xh.F ? bh : 1 == bh.length && Array.isArray(bh[0]) ? bh[0] : [this.state.update(...bh)];
        this.dispatchTransactions(Vh, this)
      }
      update(hh) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let bh, Bh = !1,
          Vh = !1,
          kh = this.state;
        for (let xh of hh) {
          if (xh.startState != kh) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          kh = xh.state
        }
        if (this.destroyed) return void(this.viewState.state = kh);
        let Oh = this.hasFocus,
          vh = 0,
          Zh = null;
        hh.some((hh => hh.annotation(Ix))) ? (this.inputState.notifiedFocused = Oh, vh = 1) : Oh != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Oh, Zh = Jx(kh, Oh), Zh || (vh = 1));
        let Rh = this.observer.delayedAndroidKey,
          nh = null;
        if (Rh ? (this.observer.clearDelayedAndroidKey(), nh = this.observer.readChange(), (nh && !this.state.doc.eq(kh.doc) || !this.state.selection.eq(kh.selection)) && (nh = null)) : this.observer.clear(), kh.facet(xh.k.phrases) != this.state.facet(xh.k.phrases)) return this.setState(kh);
        bh = nB.create(this, kh, hh), bh.flags |= vh;
        let oh = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let bh of hh) {
            if (oh && (oh = oh.map(bh.changes)), bh.scrollIntoView) {
              let {
                main: hh
              } = bh.state.selection, {
                x: Bh,
                y: Vh
              } = this.state.facet(QV.cursorScrollMargin);
              oh = new jb(hh.empty ? hh : xh.j.cursor(hh.head, hh.head > hh.anchor ? -1 : 1), "nearest", "nearest", Vh, Bh)
            }
            for (let hh of bh.effects) hh.is(eb) && (oh = hh.value.clip(this.state))
          }
          this.viewState.update(bh, oh), this.bidiCache = dV.update(this.bidiCache, bh.changes), bh.empty || (this.updatePlugins(bh), this.inputState.update(bh)), Bh = this.docView.update(bh), this.state.facet(ZB) != this.styleModules && this.mountStyles(), Vh = this.updateAttrs(), this.showAnnouncements(hh), this.docView.updateSelection(Bh, hh.some((hh => hh.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (bh.startState.facet(oV) != bh.state.facet(oV) && (this.viewState.mustMeasureContent = !0), (Bh || Vh || oh || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Bh && this.docViewUpdate(), !bh.empty)
          for (let xh of this.state.facet(Nb)) try {
            xh(bh)
          } catch (Wh) {
            yb(this.state, Wh, "update listener")
          }(Zh || nh) && Promise.resolve().then((() => {
            Zh && this.state == Zh.startState && this.dispatch(Zh), nh && !Vx(this, nh) && Rh.force && Vb(this.contentDOM, Rh.key, Rh.keyCode)
          }))
      }
      setState(hh) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = hh);
        this.updateState = 2;
        let bh = this.hasFocus;
        try {
          for (let hh of this.plugins) hh.destroy(this);
          this.viewState = new xV(this, hh), this.plugins = hh.facet(Ub).map((hh => new Mb(hh))), this.pluginMap.clear();
          for (let hh of this.plugins) hh.update(this);
          this.docView.destroy(), this.docView = new FB(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        bh && this.focus(), this.requestMeasure()
      }
      updatePlugins(hh) {
        let bh = hh.startState.facet(Ub),
          Bh = hh.state.facet(Ub);
        if (bh != Bh) {
          let xh = [];
          for (let Vh of Bh) {
            let Bh = bh.indexOf(Vh);
            if (Bh < 0) xh.push(new Mb(Vh));
            else {
              let bh = this.plugins[Bh];
              bh.mustUpdate = hh, xh.push(bh)
            }
          }
          for (let bh of this.plugins) bh.mustUpdate != hh && bh.destroy(this);
          this.plugins = xh, this.pluginMap.clear()
        } else
          for (let xh of this.plugins) xh.mustUpdate = hh;
        for (let xh = 0; xh < this.plugins.length; xh++) this.plugins[xh].update(this);
        bh != Bh && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let bh of this.plugins) {
          let Bh = bh.value;
          if (Bh && Bh.docViewUpdate) try {
            Bh.docViewUpdate(this)
          } catch (hh) {
            yb(this.state, hh, "doc view update listener")
          }
        }
      }
      measure() {
        let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, hh && this.observer.forceFlush();
        let bh = null,
          Bh = this.viewState.scrollParent,
          xh = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: Vh,
            scrollAnchorHeight: kh
          } = this.viewState;
        Math.abs(xh - this.viewState.scrollOffset) > 1 && (kh = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let hh = 0;; hh++) {
            if (kh < 0)
              if (kb(Bh || this.win)) Vh = -1, kh = this.viewState.heightMap.height;
              else {
                let hh = this.viewState.scrollAnchorAt(xh);
                Vh = hh.from, kh = hh.top
              } this.updateState = 1;
            let vh = this.viewState.measure();
            if (!vh && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (hh > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let Zh = [];
            4 & vh || ([this.measureRequests, Zh] = [Zh, this.measureRequests]);
            let Rh = Zh.map((hh => {
                try {
                  return hh.read(this)
                } catch (bh) {
                  return yb(this.state, bh), pV
                }
              })),
              nh = nB.create(this, this.state, []),
              oh = !1;
            nh.flags |= vh, bh ? bh.flags |= vh : bh = nh, this.updateState = 2, nh.empty || (this.updatePlugins(nh), this.inputState.update(nh), this.updateAttrs(), oh = this.docView.update(nh), oh && this.docViewUpdate());
            for (let hh = 0; hh < Zh.length; hh++)
              if (Rh[hh] != pV) try {
                let bh = Zh[hh];
                bh.write && bh.write(Rh[hh], this)
              } catch (Oh) {
                yb(this.state, Oh)
              }
            if (oh && this.docView.updateSelection(!0), !nh.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, kh = -1;
                  continue
                } {
                  let hh = ((Vh < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(Vh).top) - kh) / this.scaleY;
                  if ((hh > 1 || hh < -1) && (Bh == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    xh += hh, Bh ? Bh.scrollTop += hh : this.win.scrollBy(0, hh), kh = -1;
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
        if (bh && !bh.empty)
          for (let vh of this.state.facet(Nb)) vh(bh)
      }
      get themeClasses() {
        return TV + " " + (this.state.facet(WV) ? tV : HV) + " " + this.state.facet(oV)
      }
      updateAttrs() {
        let hh = IV(this, Eb, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          bh = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(Pb) ? "true" : "false",
            class: "cm-content",
            style: `${ih.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (bh["aria-readonly"] = "true"), IV(this, ub, bh);
        let Bh = this.observer.ignore((() => {
          let Bh = ph(this.contentDOM, this.contentAttrs, bh),
            xh = ph(this.dom, this.editorAttrs, hh);
          return Bh || xh
        }));
        return this.editorAttrs = hh, this.contentAttrs = bh, Bh
      }
      showAnnouncements(hh) {
        let bh = !0;
        for (let Bh of hh)
          for (let hh of Bh.effects)
            if (hh.is(QV.announce)) {
              bh && (this.announceDOM.textContent = ""), bh = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = hh.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(ZB);
        let hh = this.state.facet(QV.cspNonce);
        Vh.c.mount(this.root, this.styleModules.concat(KV).reverse(), hh ? {
          nonce: hh
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(hh) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), hh) {
          if (this.measureRequests.indexOf(hh) > -1) return;
          if (null != hh.key)
            for (let bh = 0; bh < this.measureRequests.length; bh++)
              if (this.measureRequests[bh].key === hh.key) return void(this.measureRequests[bh] = hh);
          this.measureRequests.push(hh)
        }
      }
      plugin(hh) {
        let bh = this.pluginMap.get(hh);
        return (void 0 === bh || bh && bh.plugin != hh) && this.pluginMap.set(hh, bh = this.plugins.find((bh => bh.plugin == hh)) || null), bh && bh.update(this).value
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
      elementAtHeight(hh) {
        return this.readMeasured(), this.viewState.elementAtHeight(hh)
      }
      lineBlockAtHeight(hh) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(hh)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(hh) {
        return this.viewState.lineBlockAt(hh)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(hh, bh, Bh) {
        return PB(this, hh, eB(this, hh, bh, Bh))
      }
      moveByGroup(hh, bh) {
        return PB(this, hh, eB(this, hh, bh, (bh => function(hh, bh, Bh) {
          let Vh = hh.state.charCategorizer(bh),
            kh = Vh(Bh);
          return hh => {
            let bh = Vh(hh);
            return kh == xh.g.Space && (kh = bh), kh == bh
          }
        }(this, hh.head, bh))))
      }
      visualLineSide(hh, bh) {
        let Bh = this.bidiSpans(hh),
          Vh = this.textDirectionAt(hh.from),
          kh = Bh[bh ? Bh.length - 1 : 0];
        return xh.j.cursor(kh.side(bh, Vh) + hh.from, kh.forward(!bh, Vh) ? 1 : -1)
      }
      moveToLineBoundary(hh, bh) {
        return function(hh, bh, Bh, Vh) {
          let kh = jB(hh, bh.head, bh.assoc || -1),
            Oh = Vh && kh.type == Jh.Text && (hh.lineWrapping || kh.widgetLineBreaks) ? hh.coordsAtPos(bh.assoc < 0 && bh.head > kh.from ? bh.head - 1 : bh.head) : null;
          if (Oh) {
            let bh = hh.dom.getBoundingClientRect(),
              Vh = hh.textDirectionAt(kh.from),
              vh = hh.posAtCoords({
                x: Bh == (Vh == Rb.LTR) ? bh.right - 1 : bh.left + 1,
                y: (Oh.top + Oh.bottom) / 2
              });
            if (null != vh) return xh.j.cursor(vh, Bh ? -1 : 1)
          }
          return xh.j.cursor(Bh ? kh.to : kh.from, Bh ? -1 : 1)
        }(this, hh, bh, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(hh, bh, Bh) {
        return PB(this, hh, function(hh, bh, Bh, Vh) {
          let kh = bh.head,
            Oh = Bh ? 1 : -1;
          if (kh == (Bh ? hh.state.doc.length : 0)) return xh.j.cursor(kh, bh.assoc);
          let vh, Zh = bh.goalColumn,
            Rh = hh.contentDOM.getBoundingClientRect(),
            nh = hh.coordsAtPos(kh, bh.assoc || ((bh.empty ? Bh : bh.head == bh.from) ? 1 : -1)),
            oh = hh.documentTop;
          if (nh) null == Zh && (Zh = nh.left - Rh.left), vh = Oh < 0 ? nh.top : nh.bottom;
          else {
            let bh = hh.viewState.lineBlockAt(kh);
            null == Zh && (Zh = Math.min(Rh.right - Rh.left, hh.defaultCharacterWidth * (kh - bh.from))), vh = (Oh < 0 ? bh.top : bh.bottom) + oh
          }
          let Wh = Rh.left + Zh,
            Th = hh.viewState.heightOracle.textHeight >> 1,
            Hh = null !== Vh && void 0 !== Vh ? Vh : Th;
          for (let th = 0;; th += Th) {
            let bh = vh + (Hh + th) * Oh,
              Vh = UB(hh, {
                x: Wh,
                y: bh
              }, !1, Oh);
            if (Bh ? bh > Rh.bottom : bh < Rh.top) return xh.j.cursor(Vh.pos, Vh.assoc);
            let kh = hh.coordsAtPos(Vh.pos, Vh.assoc),
              nh = kh ? (kh.top + kh.bottom) / 2 : 0;
            if (!kh || (Bh ? nh > vh : nh < vh)) return xh.j.cursor(Vh.pos, Vh.assoc, void 0, Zh)
          }
        }(this, hh, bh, Bh))
      }
      domAtPos(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(hh, bh)
      }
      posAtDOM(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(hh, bh)
      }
      posAtCoords(hh) {
        let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let Bh = UB(this, hh, bh);
        return Bh && Bh.pos
      }
      posAndSideAtCoords(hh) {
        let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), UB(this, hh, bh)
      }
      coordsAtPos(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let Bh = this.docView.coordsAt(hh, bh);
        if (!Bh || Bh.left == Bh.right) return Bh;
        let xh = this.state.doc.lineAt(hh),
          Vh = this.bidiSpans(xh);
        return Uh(Bh, Vh[mb.find(Vh, hh - xh.from, -1, bh)].dir == Rb.LTR == bh > 0)
      }
      coordsForChar(hh) {
        return this.readMeasured(), this.docView.coordsForChar(hh)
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
      textDirectionAt(hh) {
        return !this.state.facet(zb) || hh < this.viewport.from || hh > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(hh))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(hh) {
        if (hh.length > LV) return Qb(hh.length);
        let bh, Bh = this.textDirectionAt(hh.from);
        for (let Vh of this.bidiCache)
          if (Vh.from == hh.from && Vh.dir == Bh && (Vh.fresh || wb(Vh.isolates, bh = kB(this, hh)))) return Vh.order;
        bh || (bh = kB(this, hh));
        let xh = Yb(hh.text, Bh, bh);
        return this.bidiCache.push(new dV(hh.from, hh.to, Bh, bh, !0, xh)), xh
      }
      get hasFocus() {
        var hh;
        return (this.dom.ownerDocument.hasFocus() || ih.safari && (null === (hh = this.inputState) || void 0 === hh ? void 0 : hh.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Bb(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(hh) {
        this._root != hh && (this._root = hh, this.observer.setWindow((9 == hh.nodeType ? hh : hh.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let hh of this.plugins) hh.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Bh, Vh, kh, Oh;
        return eb.of(new jb("number" == typeof hh ? xh.j.cursor(hh) : hh, null !== (Bh = bh.y) && void 0 !== Bh ? Bh : "nearest", null !== (Vh = bh.x) && void 0 !== Vh ? Vh : "nearest", null !== (kh = bh.yMargin) && void 0 !== kh ? kh : 5, null !== (Oh = bh.xMargin) && void 0 !== Oh ? Oh : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: hh,
          scrollLeft: bh
        } = this.scrollDOM, Bh = this.viewState.scrollAnchorAt(hh);
        return eb.of(new jb(xh.j.cursor(Bh.from), "start", "start", Bh.top - hh, bh, !0))
      }
      setTabFocusMode(hh) {
        null == hh ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof hh ? this.inputState.tabFocusMode = hh ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + hh)
      }
      static domEventHandlers(hh) {
        return Ab.define((() => ({})), {
          eventHandlers: hh
        })
      }
      static domEventObservers(hh) {
        return Ab.define((() => ({})), {
          eventObservers: hh
        })
      }
      static theme(hh, bh) {
        let Bh = Vh.c.newName(),
          xh = [oV.of(Bh), ZB.of(XV(`.${Bh}`, hh))];
        return bh && bh.dark && xh.push(WV.of(!0)), xh
      }
      static baseTheme(hh) {
        return xh.q.lowest(ZB.of(XV("." + TV, hh, fV)))
      }
      static findFromDOM(hh) {
        var bh;
        let Bh = hh.querySelector(".cm-content"),
          xh = Bh && WB.get(Bh) || WB.get(hh);
        return (null === (bh = null === xh || void 0 === xh ? void 0 : xh.root) || void 0 === bh ? void 0 : bh.view) || null
      }
    }
    QV.styleModule = ZB, QV.inputHandler = gb, QV.clipboardInputFilter = sb, QV.clipboardOutputFilter = qb, QV.scrollHandler = Db, QV.focusChangeEffect = Fb, QV.perLineTextDirection = zb, QV.exceptionSink = ab, QV.updateListener = Nb, QV.editable = Pb, QV.mouseSelectionStyle = Sb, QV.dragMovesSelection = Jb, QV.clickAddsSelectionRange = Ib, QV.Cb = hB, QV.blockWrappers = bB, QV.outerDecorations = BB, QV.atomicRanges = xB, QV.bidiIsolatedRanges = VB, QV.cursorScrollMargin = xh.m.define({
      combine: hh => {
        let bh = 5,
          Bh = 5;
        for (let xh of hh) "number" == typeof xh ? bh = Bh = xh : ({
          x: bh,
          y: Bh
        } = xh);
        return {
          x: bh,
          y: Bh
        }
      }
    }), QV.scrollMargins = OB, QV.darkTheme = WV, QV.cspNonce = xh.m.define({
      combine: hh => hh.length ? hh[0] : ""
    }), QV.contentAttributes = ub, QV.editorAttributes = Eb, QV.lineWrapping = QV.contentAttributes.of({
      class: "cm-lineWrapping"
    }), QV.announce = xh.z.define();
    const LV = 4096,
      pV = {};
    class dV {
      constructor(hh, bh, Bh, xh, Vh, kh) {
        this.from = hh, this.to = bh, this.dir = Bh, this.isolates = xh, this.fresh = Vh, this.order = kh
      }
      static update(hh, bh) {
        if (bh.empty && !hh.some((hh => hh.fresh))) return hh;
        let Bh = [],
          xh = hh.length ? hh[hh.length - 1].dir : Rb.LTR;
        for (let Vh = Math.max(0, hh.length - 10); Vh < hh.length; Vh++) {
          let kh = hh[Vh];
          kh.dir != xh || bh.touchesRange(kh.from, kh.to) || Bh.push(new dV(bh.mapPos(kh.from, 1), bh.mapPos(kh.to, -1), kh.dir, kh.isolates, !1, kh.order))
        }
        return Bh
      }
    }

    function IV(hh, bh, Bh) {
      for (let xh = hh.state.facet(bh), Vh = xh.length - 1; Vh >= 0; Vh--) {
        let bh = xh[Vh],
          kh = "function" == typeof bh ? bh(hh) : bh;
        kh && Yh(kh, Bh)
      }
      return Bh
    }
    const JV = ih.mac ? "mac" : ih.windows ? "win" : ih.linux ? "linux" : "key";

    function SV(hh, bh, Bh) {
      return bh.altKey && (hh = "Alt-" + hh), bh.ctrlKey && (hh = "Ctrl-" + hh), bh.metaKey && (hh = "Meta-" + hh), !1 !== Bh && bh.shiftKey && (hh = "Shift-" + hh), hh
    }
    const aV = xh.q.default(QV.domEventHandlers({
        keydown: (hh, bh) => DV(FV(bh.state), hh, bh, "editor")
      })),
      NV = xh.m.define({
        enables: aV
      }),
      gV = new WeakMap;

    function FV(hh) {
      let bh = hh.facet(NV),
        Bh = gV.get(bh);
      return Bh || gV.set(bh, Bh = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JV,
          Bh = Object.create(null),
          xh = Object.create(null),
          Vh = (hh, bh) => {
            let Bh = xh[hh];
            if (null == Bh) xh[hh] = bh;
            else if (Bh != bh) throw new Error("Key binding " + hh + " is used both as a regular binding and as a multi-stroke prefix")
          },
          kh = (hh, xh, kh, Oh, vh) => {
            var Zh, Rh;
            let nh = Bh[hh] || (Bh[hh] = Object.create(null)),
              oh = xh.split(/ (?!$)/).map((hh => function(hh, bh) {
                const Bh = hh.split(/-(?!$)/);
                let xh, Vh, kh, Oh, vh = Bh[Bh.length - 1];
                "Space" == vh && (vh = " ");
                for (let Zh = 0; Zh < Bh.length - 1; ++Zh) {
                  const hh = Bh[Zh];
                  if (/^(cmd|meta|m)$/i.test(hh)) Oh = !0;
                  else if (/^a(lt)?$/i.test(hh)) xh = !0;
                  else if (/^(c|ctrl|control)$/i.test(hh)) Vh = !0;
                  else if (/^s(hift)?$/i.test(hh)) kh = !0;
                  else {
                    if (!/^mod$/i.test(hh)) throw new Error("Unrecognized modifier name: " + hh);
                    "mac" == bh ? Oh = !0 : Vh = !0
                  }
                }
                return xh && (vh = "Alt-" + vh), Vh && (vh = "Ctrl-" + vh), Oh && (vh = "Meta-" + vh), kh && (vh = "Shift-" + vh), vh
              }(hh, bh)));
            for (let bh = 1; bh < oh.length; bh++) {
              let Bh = oh.slice(0, bh).join(" ");
              Vh(Bh, !0), nh[Bh] || (nh[Bh] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [bh => {
                  let xh = qV = {
                    view: bh,
                    prefix: Bh,
                    scope: hh
                  };
                  return setTimeout((() => {
                    qV == xh && (qV = null)
                  }), zV), !0
                }]
              })
            }
            let Wh = oh.join(" ");
            Vh(Wh, !1);
            let Th = nh[Wh] || (nh[Wh] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (Rh = null === (Zh = nh._any) || void 0 === Zh ? void 0 : Zh.run) || void 0 === Rh ? void 0 : Rh.slice()) || []
            });
            kh && Th.run.push(kh), Oh && (Th.preventDefault = !0), vh && (Th.stopPropagation = !0)
          };
        for (let Oh of hh) {
          let hh = Oh.scope ? Oh.scope.split(" ") : ["editor"];
          if (Oh.any)
            for (let bh of hh) {
              let hh = Bh[bh] || (Bh[bh] = Object.create(null));
              hh._any || (hh._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: xh
              } = Oh;
              for (let bh in hh) hh[bh].run.push((hh => xh(hh, cV)))
            }
          let xh = Oh[bh] || Oh.key;
          if (xh)
            for (let bh of hh) kh(bh, xh, Oh.run, Oh.preventDefault, Oh.stopPropagation), Oh.shift && kh(bh, "Shift-" + xh, Oh.shift, Oh.preventDefault, Oh.stopPropagation)
        }
        return Bh
      }(bh.reduce(((hh, bh) => hh.concat(bh)), []))), Bh
    }

    function sV(hh, bh, Bh) {
      return DV(FV(hh.state), bh, hh, Bh)
    }
    let qV = null;
    const zV = 4e3;
    let cV = null;

    function DV(hh, bh, Bh, Vh) {
      cV = bh;
      let Rh = function(hh) {
          var bh = !(vh && hh.metaKey && hh.shiftKey && !hh.ctrlKey && !hh.altKey || Zh && hh.shiftKey && hh.key && 1 == hh.key.length || "Unidentified" == hh.key) && hh.key || (hh.shiftKey ? Oh : kh)[hh.keyCode] || hh.key || "Unidentified";
          return "Esc" == bh && (bh = "Escape"), "Del" == bh && (bh = "Delete"), "Left" == bh && (bh = "ArrowLeft"), "Up" == bh && (bh = "ArrowUp"), "Right" == bh && (bh = "ArrowRight"), "Down" == bh && (bh = "ArrowDown"), bh
        }(bh),
        nh = (0, xh.H)(Rh, 0),
        oh = (0, xh.K)(nh) == Rh.length && " " != Rh,
        Wh = "",
        Th = !1,
        Hh = !1,
        th = !1;
      qV && qV.view == Bh && qV.scope == Vh && (Wh = qV.prefix + " ", Tx.indexOf(bh.keyCode) < 0 && (Hh = !0, qV = null));
      let fh, Xh, Kh = new Set,
        mh = hh => {
          if (hh) {
            for (let bh of hh.run)
              if (!Kh.has(bh) && (Kh.add(bh), bh(Bh))) return hh.stopPropagation && (th = !0), !0;
            hh.preventDefault && (hh.stopPropagation && (th = !0), Hh = !0)
          }
          return !1
        },
        wh = hh[Vh];
      return wh && (mh(wh[Wh + SV(Rh, bh, !oh)]) ? Th = !0 : !oh || !(bh.altKey || bh.metaKey || bh.ctrlKey) || ih.windows && bh.ctrlKey && bh.altKey || ih.mac && bh.altKey && !bh.ctrlKey && !bh.metaKey || !(fh = kh[bh.keyCode]) || fh == Rh ? oh && bh.shiftKey && mh(wh[Wh + SV(Rh, bh, !0)]) && (Th = !0) : (mh(wh[Wh + SV(fh, bh, !0)]) || bh.shiftKey && (Xh = Oh[bh.keyCode]) != Rh && Xh != fh && mh(wh[Wh + SV(Xh, bh, !1)])) && (Th = !0), !Th && mh(wh._any) && (Th = !0)), Hh && (Th = !0), Th && th && bh.stopPropagation(), cV = null, Th
    }
    class jV {
      constructor(hh, bh, Bh, xh, Vh) {
        this.className = hh, this.left = bh, this.top = Bh, this.width = xh, this.height = Vh
      }
      draw() {
        let hh = document.createElement("div");
        return hh.className = this.className, this.adjust(hh), hh
      }
      update(hh, bh) {
        return bh.className == this.className && (this.adjust(hh), !0)
      }
      adjust(hh) {
        hh.style.left = this.left + "px", hh.style.top = this.top + "px", null != this.width && (hh.style.width = this.width + "px"), hh.style.height = this.height + "px"
      }
      eq(hh) {
        return this.left == hh.left && this.top == hh.top && this.width == hh.width && this.height == hh.height && this.className == hh.className
      }
      static forRange(hh, bh, Bh) {
        if (Bh.empty) {
          let xh = hh.coordsAtPos(Bh.head, Bh.assoc || 1);
          if (!xh) return [];
          let Vh = eV(hh);
          return [new jV(bh, xh.left - Vh.left, xh.top - Vh.top, null, xh.bottom - xh.top)]
        }
        return function(hh, bh, Bh) {
          if (Bh.to <= hh.viewport.from || Bh.from >= hh.viewport.to) return [];
          let xh = Math.max(Bh.from, hh.viewport.from),
            Vh = Math.min(Bh.to, hh.viewport.to),
            kh = hh.textDirection == Rb.LTR,
            Oh = hh.contentDOM,
            vh = Oh.getBoundingClientRect(),
            Zh = eV(hh),
            Rh = Oh.querySelector(".cm-line"),
            nh = Rh && window.getComputedStyle(Rh),
            oh = vh.left + (nh ? parseInt(nh.paddingLeft) + Math.min(0, parseInt(nh.textIndent)) : 0),
            Wh = vh.right - (nh ? parseInt(nh.paddingRight) : 0),
            Th = jB(hh, xh, 1),
            Hh = jB(hh, Vh, -1),
            th = Th.type == Jh.Text ? Th : null,
            fh = Hh.type == Jh.Text ? Hh : null;
          th && (hh.lineWrapping || Th.widgetLineBreaks) && (th = GV(hh, xh, 1, th));
          fh && (hh.lineWrapping || Hh.widgetLineBreaks) && (fh = GV(hh, Vh, -1, fh));
          if (th && fh && th.from == fh.from && th.to == fh.to) return Kh(mh(Bh.from, Bh.to, th));
          {
            let bh = th ? mh(Bh.from, null, th) : wh(Th, !1),
              xh = fh ? mh(null, Bh.to, fh) : wh(Hh, !0),
              Vh = [];
            return (th || Th).to < (fh || Hh).from - (th && fh ? 1 : 0) || Th.widgetLineBreaks > 1 && bh.bottom + hh.defaultLineHeight / 2 < xh.top ? Vh.push(Xh(oh, bh.bottom, Wh, xh.top)) : bh.bottom < xh.top && hh.elementAtHeight((bh.bottom + xh.top) / 2).type == Jh.Text && (bh.bottom = xh.top = (bh.bottom + xh.top) / 2), Kh(bh).concat(Vh).concat(Kh(xh))
          }

          function Xh(hh, Bh, xh, Vh) {
            return new jV(bh, hh - Zh.left, Bh - Zh.top, Math.max(0, xh - hh), Vh - Bh)
          }

          function Kh(hh) {
            let {
              top: bh,
              bottom: Bh,
              horizontal: xh
            } = hh, Vh = [];
            for (let kh = 0; kh < xh.length; kh += 2) Vh.push(Xh(xh[kh], bh, xh[kh + 1], Bh));
            return Vh
          }

          function mh(bh, Bh, xh) {
            let Vh = 1e9,
              Oh = -1e9,
              vh = [];

            function Zh(bh, Bh, Zh, Rh, nh) {
              let Th = hh.coordsAtPos(bh, bh == xh.to ? -2 : 2),
                Hh = hh.coordsAtPos(Zh, Zh == xh.from ? 2 : -2);
              Th && Hh && (Vh = Math.min(Th.top, Hh.top, Vh), Oh = Math.max(Th.bottom, Hh.bottom, Oh), nh == Rb.LTR ? vh.push(kh && Bh ? oh : Th.left, kh && Rh ? Wh : Hh.right) : vh.push(!kh && Rh ? oh : Hh.left, !kh && Bh ? Wh : Th.right))
            }
            let Rh = null !== bh && void 0 !== bh ? bh : xh.from,
              nh = null !== Bh && void 0 !== Bh ? Bh : xh.to;
            for (let kh of hh.HBh)
              if (kh.to > Rh && kh.from < nh)
                for (let xh = Math.max(kh.from, Rh), Vh = Math.min(kh.to, nh);;) {
                  let kh = hh.state.doc.lineAt(xh);
                  for (let Oh of hh.bidiSpans(kh)) {
                    let hh = Oh.from + kh.from,
                      vh = Oh.to + kh.from;
                    if (hh >= Vh) break;
                    vh > xh && Zh(Math.max(hh, xh), null == bh && hh <= Rh, Math.min(vh, Vh), null == Bh && vh >= nh, Oh.dir)
                  }
                  if (xh = kh.to + 1, xh >= Vh) break
                }
            return 0 == vh.length && Zh(Rh, null == bh, nh, null == Bh, hh.textDirection), {
              top: Vh,
              bottom: Oh,
              horizontal: vh
            }
          }

          function wh(hh, bh) {
            let Bh = vh.top + (bh ? hh.top : hh.bottom);
            return {
              top: Bh,
              bottom: Bh,
              horizontal: []
            }
          }
        }(hh, bh, Bh)
      }
    }

    function eV(hh) {
      let bh = hh.scrollDOM.getBoundingClientRect();
      return {
        left: (hh.textDirection == Rb.LTR ? bh.left : bh.right - hh.scrollDOM.clientWidth * hh.scaleX) - hh.scrollDOM.scrollLeft * hh.scaleX,
        top: bh.top - hh.scrollDOM.scrollTop * hh.scaleY
      }
    }

    function GV(hh, bh, Bh, xh) {
      let Vh = hh.coordsAtPos(bh, 2 * Bh);
      if (!Vh) return xh;
      let kh = hh.dom.getBoundingClientRect(),
        Oh = (Vh.top + Vh.bottom) / 2,
        vh = hh.posAtCoords({
          x: kh.left + 1,
          y: Oh
        }),
        Zh = hh.posAtCoords({
          x: kh.right - 1,
          y: Oh
        });
      return null == vh || null == Zh ? xh : {
        from: Math.max(xh.from, Math.min(vh, Zh)),
        to: Math.min(xh.to, Math.max(vh, Zh))
      }
    }
    class yV {
      constructor(hh, bh) {
        this.view = hh, this.layer = bh, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = hh.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), bh.above && this.dom.classList.add("cm-layer-above"), bh.class && this.dom.classList.add(bh.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(hh.state), hh.requestMeasure(this.measureReq), bh.mount && bh.mount(this.dom, hh)
      }
      update(hh) {
        hh.startState.facet(PV) != hh.state.facet(PV) && this.setOrder(hh.state), (this.layer.update(hh, this.dom) || hh.geometryChanged) && (this.scale(), hh.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(hh) {
        !1 !== this.layer.updateOnDocViewUpdate && hh.requestMeasure(this.measureReq)
      }
      setOrder(hh) {
        let bh = 0,
          Bh = hh.facet(PV);
        for (; bh < Bh.length && Bh[bh] != this.layer;) bh++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - bh)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: hh,
          scaleY: bh
        } = this.view;
        hh == this.scaleX && bh == this.scaleY || (this.scaleX = hh, this.scaleY = bh, this.dom.style.transform = `scale(${1/hh}, ${1/bh})`)
      }
      draw(hh) {
        if (hh.length != this.drawn.length || hh.some(((hh, bh) => {
            return Bh = hh, xh = this.drawn[bh], !(Bh.constructor == xh.constructor && Bh.eq(xh));
            var Bh, xh
          }))) {
          let bh = this.dom.firstChild,
            Bh = 0;
          for (let xh of hh) xh.update && bh && xh.constructor && this.drawn[Bh].constructor && xh.update(bh, this.drawn[Bh]) ? (bh = bh.nextSibling, Bh++) : this.dom.insertBefore(xh.draw(), bh);
          for (; bh;) {
            let hh = bh.nextSibling;
            bh.remove(), bh = hh
          }
          this.drawn = hh, ih.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const PV = xh.m.define();

    function rV(hh) {
      return [Ab.define((bh => new yV(bh, hh))), PV.of(hh)]
    }
    const UV = xh.m.define({
      combine: hh => (0, xh.N)(hh, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (hh, bh) => Math.min(hh, bh),
        drawRangeCursor: (hh, bh) => hh || bh
      })
    });

    function AV() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [UV.of(hh), EV, hk, bk, cb.of(!0)]
    }

    function MV(hh) {
      return hh.startState.facet(UV) != hh.state.facet(UV)
    }
    const EV = rV({
      above: !0,
      markers(hh) {
        let {
          state: bh
        } = hh, Bh = bh.facet(UV), Vh = [];
        for (let kh of bh.selection.eW) {
          let Oh = kh == bh.selection.main;
          if (kh.empty || Bh.drawRangeCursor && !(Oh && ih.ios && Bh.iosSelectionHandles)) {
            let bh = Oh ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              Bh = kh.empty ? kh : xh.j.cursor(kh.head, kh.assoc);
            for (let xh of jV.forRange(hh, bh, Bh)) Vh.push(xh)
          }
        }
        return Vh
      },
      update(hh, bh) {
        hh.transactions.some((hh => hh.selection)) && (bh.style.animationName = "cm-blink" == bh.style.animationName ? "cm-blink2" : "cm-blink");
        let Bh = MV(hh);
        return Bh && uV(hh.state, bh), hh.docChanged || hh.selectionSet || Bh
      },
      mount(hh, bh) {
        uV(bh.state, hh)
      },
      class: "cm-cursorLayer"
    });

    function uV(hh, bh) {
      bh.style.animationDuration = hh.facet(UV).cursorBlinkRate + "ms"
    }
    const hk = rV({
        above: !1,
        markers(hh) {
          let bh = [],
            {
              main: Bh,
              eW: Vh
            } = hh.state.selection;
          for (let xh of Vh)
            if (!xh.empty)
              for (let Bh of jV.forRange(hh, "cm-selectionBackground", xh)) bh.push(Bh);
          if (ih.ios && !Bh.empty && hh.state.facet(UV).iosSelectionHandles) {
            for (let Vh of jV.forRange(hh, "cm-selectionHandle cm-selectionHandle-start", xh.j.cursor(Bh.from, 1))) bh.push(Vh);
            for (let Vh of jV.forRange(hh, "cm-selectionHandle cm-selectionHandle-end", xh.j.cursor(Bh.to, 1))) bh.push(Vh)
          }
          return bh
        },
        update: (hh, bh) => hh.docChanged || hh.selectionSet || hh.viewportChanged || MV(hh),
        class: "cm-selectionLayer"
      }),
      bk = xh.q.highest(QV.theme({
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
      Bk = xh.z.define({
        map: (hh, bh) => null == hh ? null : bh.mapPos(hh)
      }),
      xk = xh.B.define({
        create: () => null,
        update: (hh, bh) => (null != hh && (hh = bh.changes.mapPos(hh)), bh.effects.reduce(((hh, bh) => bh.is(Bk) ? bh.value : hh), hh))
      }),
      Vk = Ab.fromClass(class {
        constructor(hh) {
          this.view = hh, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(hh) {
          var bh;
          let Bh = hh.state.field(xk);
          null == Bh ? null != this.cursor && (null === (bh = this.cursor) || void 0 === bh || bh.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (hh.startState.field(xk) != Bh || hh.docChanged || hh.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: hh
          } = this, bh = hh.state.field(xk), Bh = null != bh && hh.coordsAtPos(bh);
          if (!Bh) return null;
          let xh = hh.scrollDOM.getBoundingClientRect();
          return {
            left: Bh.left - xh.left + hh.scrollDOM.scrollLeft * hh.scaleX,
            top: Bh.top - xh.top + hh.scrollDOM.scrollTop * hh.scaleY,
            height: Bh.bottom - Bh.top
          }
        }
        drawCursor(hh) {
          if (this.cursor) {
            let {
              scaleX: bh,
              scaleY: Bh
            } = this.view;
            hh ? (this.cursor.style.left = hh.left / bh + "px", this.cursor.style.top = hh.top / Bh + "px", this.cursor.style.height = hh.height / Bh + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(hh) {
          this.view.state.field(xk) != hh && this.view.dispatch({
            effects: Bk.of(hh)
          })
        }
      }, {
        eventObservers: {
          dragover(hh) {
            this.setDropPos(this.view.posAtCoords({
              x: hh.clientX,
              y: hh.clientY
            }))
          },
          dragleave(hh) {
            hh.target != this.view.contentDOM && this.view.contentDOM.contains(hh.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function kk() {
      return [xk, Vk]
    }

    function Ok(hh, bh, Bh, xh, Vh) {
      bh.lastIndex = 0;
      for (let kh, Oh = hh.iterRange(Bh, xh), vh = Bh; !Oh.next().done; vh += Oh.value.length)
        if (!Oh.lineBreak)
          for (; kh = bh.exec(Oh.value);) Vh(vh + kh.index, kh)
    }
    class vk {
      constructor(hh) {
        const {
          regexp: bh,
          decoration: Bh,
          decorate: xh,
          boundary: Vh,
          maxLength: kh = 1e3
        } = hh;
        if (!bh.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = bh, xh) this.addMatch = (hh, bh, Bh, Vh) => xh(Vh, Bh, Bh + hh[0].length, hh, bh);
        else if ("function" == typeof Bh) this.addMatch = (hh, bh, xh, Vh) => {
          let kh = Bh(hh, bh, xh);
          kh && Vh(xh, xh + hh[0].length, kh)
        };
        else {
          if (!Bh) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (hh, bh, xh, Vh) => Vh(xh, xh + hh[0].length, Bh)
        }
        this.boundary = Vh, this.maxLength = kh
      }
      createDeco(hh) {
        let bh = new xh.s,
          Bh = bh.add.bind(bh);
        for (let {
            from: xh,
            to: Vh
          }
          of
          function(hh, bh) {
            let Bh = hh.HBh;
            if (1 == Bh.length && Bh[0].from == hh.viewport.from && Bh[0].to == hh.viewport.to) return Bh;
            let xh = [];
            for (let {
                from: Vh,
                to: kh
              }
              of Bh) Vh = Math.max(hh.state.doc.lineAt(Vh).from, Vh - bh), kh = Math.min(hh.state.doc.lineAt(kh).to, kh + bh), xh.length && xh[xh.length - 1].to >= Vh ? xh[xh.length - 1].to = kh : xh.push({
              from: Vh,
              to: kh
            });
            return xh
          }(hh, this.maxLength)) Ok(hh.state.doc, this.regexp, xh, Vh, ((bh, xh) => this.addMatch(xh, hh, bh, Bh)));
        return bh.finish()
      }
      updateDeco(hh, bh) {
        let Bh = 1e9,
          xh = -1;
        return hh.docChanged && hh.changes.iterChanges(((bh, Vh, kh, Oh) => {
          Oh >= hh.view.viewport.from && kh <= hh.view.viewport.to && (Bh = Math.min(kh, Bh), xh = Math.max(Oh, xh))
        })), hh.viewportMoved || xh - Bh > 1e3 ? this.createDeco(hh.view) : xh > -1 ? this.updateRange(hh.view, bh.map(hh.changes), Bh, xh) : bh
      }
      updateRange(hh, bh, Bh, xh) {
        for (let Vh of hh.HBh) {
          let kh = Math.max(Vh.from, Bh),
            Oh = Math.min(Vh.to, xh);
          if (Oh >= kh) {
            let Bh = hh.state.doc.lineAt(kh),
              xh = Bh.to < Oh ? hh.state.doc.lineAt(Oh) : Bh,
              vh = Math.max(Vh.from, Bh.from),
              Zh = Math.min(Vh.to, xh.to);
            if (this.boundary) {
              for (; kh > Bh.from; kh--)
                if (this.boundary.test(Bh.text[kh - 1 - Bh.from])) {
                  vh = kh;
                  break
                } for (; Oh < xh.to; Oh++)
                if (this.boundary.test(xh.text[Oh - xh.from])) {
                  Zh = Oh;
                  break
                }
            }
            let Rh, nh = [],
              oh = (hh, bh, Bh) => nh.push(Bh.range(hh, bh));
            if (Bh == xh)
              for (this.regexp.lastIndex = vh - Bh.from;
                (Rh = this.regexp.exec(Bh.text)) && Rh.index < Zh - Bh.from;) this.addMatch(Rh, hh, Rh.index + Bh.from, oh);
            else Ok(hh.state.doc, this.regexp, vh, Zh, ((bh, Bh) => this.addMatch(Bh, hh, bh, oh)));
            bh = bh.update({
              filterFrom: vh,
              filterTo: Zh,
              filter: (hh, bh) => hh < vh || bh > Zh,
              add: nh
            })
          }
        }
        return bh
      }
    }
    const Zk = null != /x/.unicode ? "gu" : "g",
      Rk = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Zk),
      nk = {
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
    let Wk = null;
    const Tk = xh.m.define({
      combine(hh) {
        let bh = (0, xh.N)(hh, {
          render: null,
          specialChars: Rk,
          addSpecialChars: null
        });
        return (bh.replaceTabs = ! function() {
          var hh;
          if (null == Wk && "undefined" != typeof document && document.body) {
            let bh = document.body.style;
            Wk = null != (null !== (hh = bh.tabSize) && void 0 !== hh ? hh : bh.MozTabSize)
          }
          return Wk || !1
        }()) && (bh.specialChars = new RegExp("\t|" + bh.specialChars.source, Zk)), bh.addSpecialChars && (bh.specialChars = new RegExp(bh.specialChars.source + "|" + bh.addSpecialChars.source, Zk)), bh
      }
    });

    function Hk() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Tk.of(hh), tk || (tk = Ab.fromClass(class {
        constructor(hh) {
          this.view = hh, this.Cb = Sh.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(hh.state.facet(Tk)), this.Cb = this.decorator.createDeco(hh)
        }
        makeDecorator(hh) {
          return new vk({
            regexp: hh.specialChars,
            decoration: (bh, Bh, Vh) => {
              let {
                doc: kh
              } = Bh.state, Oh = (0, xh.H)(bh[0], 0);
              if (9 == Oh) {
                let hh = kh.lineAt(Vh),
                  bh = Bh.state.tabSize,
                  Oh = (0, xh.Q)(hh.text, bh, Vh - hh.from);
                return Sh.replace({
                  widget: new Xk((bh - Oh % bh) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[Oh] || (this.decorationCache[Oh] = Sh.replace({
                widget: new fk(hh, Oh)
              }))
            },
            boundary: hh.replaceTabs ? void 0 : /[^]/
          })
        }
        update(hh) {
          let bh = hh.state.facet(Tk);
          hh.startState.facet(Tk) != bh ? (this.decorator = this.makeDecorator(bh), this.Cb = this.decorator.createDeco(hh.view)) : this.Cb = this.decorator.updateDeco(hh, this.Cb)
        }
      }, {
        Cb: hh => hh.Cb
      }))]
    }
    let tk = null;
    class fk extends Ih {
      constructor(hh, bh) {
        super(), this.options = hh, this.code = bh
      }
      eq(hh) {
        return hh.code == this.code
      }
      toDOM(hh) {
        let bh = function(hh) {
            return hh >= 32 ? "\u2022" : 10 == hh ? "\u2424" : String.fromCharCode(9216 + hh)
          }(this.code),
          Bh = hh.state.phrase("Control character") + " " + (nk[this.code] || "0x" + this.code.toString(16)),
          xh = this.options.render && this.options.render(this.code, Bh, bh);
        if (xh) return xh;
        let Vh = document.createElement("span");
        return Vh.textContent = bh, Vh.title = Bh, Vh.setAttribute("aria-label", Bh), Vh.className = "cm-specialChar", Vh
      }
      ignoreEvent() {
        return !1
      }
    }
    class Xk extends Ih {
      constructor(hh) {
        super(), this.width = hh
      }
      eq(hh) {
        return hh.width == this.width
      }
      toDOM() {
        let hh = document.createElement("span");
        return hh.textContent = "\t", hh.className = "cm-tab", hh.style.width = this.width + "px", hh
      }
      ignoreEvent() {
        return !1
      }
    }

    function Kk() {
      return wk
    }
    const mk = Sh.line({
        class: "cm-activeLine"
      }),
      wk = Ab.fromClass(class {
        constructor(hh) {
          this.Cb = this.getDeco(hh)
        }
        update(hh) {
          (hh.docChanged || hh.selectionSet) && (this.Cb = this.getDeco(hh.view))
        }
        getDeco(hh) {
          let bh = -1,
            Bh = [];
          for (let xh of hh.state.selection.eW) {
            let Vh = hh.lineBlockAt(xh.head);
            Vh.from > bh && (Bh.push(mk.range(Vh.from)), bh = Vh.from)
          }
          return Sh.set(Bh)
        }
      }, {
        Cb: hh => hh.Cb
      });
    class lk extends Ih {
      constructor(hh) {
        super(), this.content = hh
      }
      toDOM(hh) {
        let bh = document.createElement("span");
        return bh.className = "cm-placeholder", bh.style.pointerEvents = "none", bh.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(hh) : this.content.cloneNode(!0)), bh.setAttribute("aria-hidden", "true"), bh
      }
      coordsAt(hh) {
        let bh = hh.firstChild ? jh(hh.firstChild) : [];
        if (!bh.length) return null;
        let Bh = window.getComputedStyle(hh.parentNode),
          xh = Uh(bh[0], "rtl" != Bh.direction),
          Vh = parseInt(Bh.lineHeight);
        return xh.bottom - xh.top > 1.5 * Vh ? {
          left: xh.left,
          right: xh.right,
          top: xh.top,
          bottom: xh.top + Vh
        } : xh
      }
      ignoreEvent() {
        return !1
      }
    }

    function Ck(hh) {
      let bh = Ab.fromClass(class {
        constructor(bh) {
          this.view = bh, this.placeholder = hh ? Sh.set([Sh.widget({
            widget: new lk(hh),
            side: 1
          }).range(0)]) : Sh.none
        }
        get Cb() {
          return this.view.state.doc.length ? Sh.none : this.placeholder
        }
      }, {
        Cb: hh => hh.Cb
      });
      return "string" == typeof hh ? [bh, QV.contentAttributes.of({
        "aria-placeholder": hh
      })] : bh
    }
    const ik = 2e3;

    function Yk(hh, bh) {
      let Bh = hh.posAtCoords({
          x: bh.clientX,
          y: bh.clientY
        }, !1),
        Vh = hh.state.doc.lineAt(Bh),
        kh = Bh - Vh.from,
        Oh = kh > ik ? -1 : kh == Vh.length ? function(hh, bh) {
          let Bh = hh.coordsAtPos(hh.viewport.from);
          return Bh ? Math.round(Math.abs((Bh.left - bh) / hh.defaultCharacterWidth)) : -1
        }(hh, bh.clientX) : (0, xh.Q)(Vh.text, hh.state.tabSize, Bh - Vh.from);
      return {
        line: Vh.number,
        col: Oh,
        off: kh
      }
    }

    function Qk(hh, bh) {
      let Bh = Yk(hh, bh),
        Vh = hh.state.selection;
      return Bh ? {
        update(hh) {
          if (hh.docChanged) {
            let bh = hh.changes.mapPos(hh.startState.doc.line(Bh.line).from),
              xh = hh.state.doc.lineAt(bh);
            Bh = {
              line: xh.number,
              col: Bh.col,
              off: Math.min(Bh.off, xh.length)
            }, Vh = Vh.map(hh.changes)
          }
        },
        get(bh, kh, Oh) {
          let vh = Yk(hh, bh);
          if (!vh) return Vh;
          let Zh = function(hh, bh, Bh) {
            let Vh = Math.min(bh.line, Bh.line),
              kh = Math.max(bh.line, Bh.line),
              Oh = [];
            if (bh.off > ik || Bh.off > ik || bh.col < 0 || Bh.col < 0) {
              let vh = Math.min(bh.off, Bh.off),
                Zh = Math.max(bh.off, Bh.off);
              for (let bh = Vh; bh <= kh; bh++) {
                let Bh = hh.doc.line(bh);
                Bh.length <= Zh && Oh.push(xh.j.range(Bh.from + vh, Bh.to + Zh))
              }
            } else {
              let vh = Math.min(bh.col, Bh.col),
                Zh = Math.max(bh.col, Bh.col);
              for (let bh = Vh; bh <= kh; bh++) {
                let Bh = hh.doc.line(bh),
                  Vh = (0, xh.W)(Bh.text, vh, hh.tabSize, !0);
                if (Vh < 0) Oh.push(xh.j.cursor(Bh.to));
                else {
                  let bh = (0, xh.W)(Bh.text, Zh, hh.tabSize);
                  Oh.push(xh.j.range(Bh.from + Vh, Bh.from + bh))
                }
              }
            }
            return Oh
          }(hh.state, Bh, vh);
          return Zh.length ? Oh ? xh.j.create(Zh.concat(Vh.eW)) : xh.j.create(Zh) : Vh
        }
      } : null
    }

    function Lk(hh) {
      let bh = (null === hh || void 0 === hh ? void 0 : hh.eventFilter) || (hh => hh.altKey && 0 == hh.button);
      return QV.mouseSelectionStyle.of(((hh, Bh) => bh(Bh) ? Qk(hh, Bh) : null))
    }
    const pk = {
        Alt: [18, hh => !!hh.altKey],
        Control: [17, hh => !!hh.ctrlKey],
        Shift: [16, hh => !!hh.shiftKey],
        Meta: [91, hh => !!hh.metaKey]
      },
      dk = {
        style: "cursor: crosshair"
      };

    function Ik() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [bh, Bh] = pk[hh.key || "Alt"],
        xh = Ab.fromClass(class {
          constructor(hh) {
            this.view = hh, this.isDown = !1
          }
          set(hh) {
            this.isDown != hh && (this.isDown = hh, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(hh) {
              this.set(hh.keyCode == bh || Bh(hh))
            },
            keyup(hh) {
              hh.keyCode != bh && Bh(hh) || this.set(!1)
            },
            mousemove(hh) {
              this.set(Bh(hh))
            }
          }
        });
      return [xh, QV.contentAttributes.of((hh => {
        var bh;
        return (null === (bh = hh.plugin(xh)) || void 0 === bh ? void 0 : bh.isDown) ? dk : null
      }))]
    }
    const Jk = "-10000px";
    class Sk {
      constructor(hh, bh, Bh, xh) {
        this.facet = bh, this.createTooltipView = Bh, this.removeTooltipView = xh, this.input = hh.state.facet(bh), this.tooltips = this.input.filter((hh => hh));
        let Vh = null;
        this.tooltipViews = this.tooltips.map((hh => Vh = Bh(hh, Vh)))
      }
      update(hh, bh) {
        var Bh;
        let xh = hh.state.facet(this.facet),
          Vh = xh.filter((hh => hh));
        if (xh === this.input) {
          for (let bh of this.tooltipViews) bh.update && bh.update(hh);
          return !1
        }
        let kh = [],
          Oh = bh ? [] : null;
        for (let vh = 0; vh < Vh.length; vh++) {
          let Bh = Vh[vh],
            xh = -1;
          if (Bh) {
            for (let hh = 0; hh < this.tooltips.length; hh++) {
              let bh = this.tooltips[hh];
              bh && bh.create == Bh.create && (xh = hh)
            }
            if (xh < 0) kh[vh] = this.createTooltipView(Bh, vh ? kh[vh - 1] : null), Oh && (Oh[vh] = !!Bh.above);
            else {
              let Bh = kh[vh] = this.tooltipViews[xh];
              Oh && (Oh[vh] = bh[xh]), Bh.update && Bh.update(hh)
            }
          }
        }
        for (let vh of this.tooltipViews) kh.indexOf(vh) < 0 && (this.removeTooltipView(vh), null === (Bh = vh.destroy) || void 0 === Bh || Bh.call(vh));
        return bh && (Oh.forEach(((hh, Bh) => bh[Bh] = hh)), bh.length = Oh.length), this.input = xh, this.tooltips = Vh, this.tooltipViews = kh, !0
      }
    }

    function ak(hh) {
      let bh = hh.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: bh.clientHeight,
        right: bh.clientWidth
      }
    }
    const Nk = xh.m.define({
        combine: hh => {
          var bh, Bh, xh;
          return {
            position: ih.ios ? "absolute" : (null === (bh = hh.find((hh => hh.position))) || void 0 === bh ? void 0 : bh.position) || "fixed",
            parent: (null === (Bh = hh.find((hh => hh.parent))) || void 0 === Bh ? void 0 : Bh.parent) || null,
            tooltipSpace: (null === (xh = hh.find((hh => hh.tooltipSpace))) || void 0 === xh ? void 0 : xh.tooltipSpace) || ak
          }
        }
      }),
      gk = new WeakMap,
      Fk = Ab.fromClass(class {
        constructor(hh) {
          this.view = hh, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let bh = hh.state.facet(Nk);
          this.position = bh.position, this.parent = bh.parent, this.classes = hh.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Sk(hh, ck, ((hh, bh) => this.createTooltip(hh, bh)), (hh => {
            this.resizeObserver && this.resizeObserver.unobserve(hh.dom), hh.dom.remove()
          })), this.above = this.manager.tooltips.map((hh => !!hh.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((hh => {
            Date.now() > this.lastTransaction - 50 && hh.length > 0 && hh[hh.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), hh.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let hh of this.manager.tooltipViews) this.intersectionObserver.observe(hh.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(hh) {
          hh.transactions.length && (this.lastTransaction = Date.now());
          let bh = this.manager.update(hh, this.above);
          bh && this.observeIntersection();
          let Bh = bh || hh.geometryChanged,
            xh = hh.state.facet(Nk);
          if (xh.position != this.position && !this.madeAbsolute) {
            this.position = xh.position;
            for (let hh of this.manager.tooltipViews) hh.dom.style.position = this.position;
            Bh = !0
          }
          if (xh.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = xh.parent, this.createContainer();
            for (let hh of this.manager.tooltipViews) this.container.appendChild(hh.dom);
            Bh = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          Bh && this.maybeMeasure()
        }
        createTooltip(hh, bh) {
          let Bh = hh.create(this.view),
            xh = bh ? bh.dom : null;
          if (Bh.dom.classList.add("cm-tooltip"), hh.arrow && !Bh.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let hh = document.createElement("div");
            hh.className = "cm-tooltip-arrow", Bh.dom.appendChild(hh)
          }
          return Bh.dom.style.position = this.position, Bh.dom.style.top = Jk, Bh.dom.style.left = "0px", this.container.insertBefore(Bh.dom, xh), Bh.mount && Bh.mount(this.view), this.resizeObserver && this.resizeObserver.observe(Bh.dom), Bh
        }
        destroy() {
          var hh, bh, Bh;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let xh of this.manager.tooltipViews) xh.dom.remove(), null === (hh = xh.destroy) || void 0 === hh || hh.call(xh);
          this.parent && this.container.remove(), null === (bh = this.resizeObserver) || void 0 === bh || bh.disconnect(), null === (Bh = this.intersectionObserver) || void 0 === Bh || Bh.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let hh = 1,
            bh = 1,
            Bh = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: hh
            } = this.manager.tooltipViews[0];
            if (ih.safari) {
              let bh = hh.getBoundingClientRect();
              Bh = Math.abs(bh.top + 1e4) > 1 || Math.abs(bh.left) > 1
            } else Bh = !!hh.offsetParent && hh.offsetParent != this.container.ownerDocument.body
          }
          if (Bh || "absolute" == this.position)
            if (this.parent) {
              let Bh = this.parent.getBoundingClientRect();
              Bh.width && Bh.height && (hh = Bh.width / this.parent.offsetWidth, bh = Bh.height / this.parent.offsetHeight)
            } else({
              scaleX: hh,
              scaleY: bh
            } = this.view.viewState);
          let xh = this.view.scrollDOM.getBoundingClientRect(),
            Vh = vB(this.view);
          return {
            visible: {
              left: xh.left + Vh.left,
              top: xh.top + Vh.top,
              right: xh.right - Vh.right,
              bottom: xh.bottom - Vh.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((hh, bh) => {
              let Bh = this.manager.tooltipViews[bh];
              return Bh.getCoords ? Bh.getCoords(hh.pos) : this.view.coordsAtPos(hh.pos)
            })),
            size: this.manager.tooltipViews.map((hh => {
              let {
                dom: bh
              } = hh;
              return bh.getBoundingClientRect()
            })),
            space: this.view.state.facet(Nk).tooltipSpace(this.view),
            scaleX: hh,
            scaleY: bh,
            makeAbsolute: Bh
          }
        }
        writeMeasure(hh) {
          var bh;
          if (hh.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let hh of this.manager.tooltipViews) hh.dom.style.position = "absolute"
          }
          let {
            visible: Bh,
            space: xh,
            scaleX: Vh,
            scaleY: kh
          } = hh, Oh = [];
          for (let vh = 0; vh < this.manager.tooltips.length; vh++) {
            let Zh = this.manager.tooltips[vh],
              Rh = this.manager.tooltipViews[vh],
              {
                dom: nh
              } = Rh,
              oh = hh.pos[vh],
              Wh = hh.size[vh];
            if (!oh || !1 !== Zh.clip && (oh.bottom <= Math.max(Bh.top, xh.top) || oh.top >= Math.min(Bh.bottom, xh.bottom) || oh.right < Math.max(Bh.left, xh.left) - .1 || oh.left > Math.min(Bh.right, xh.right) + .1)) {
              nh.style.top = Jk;
              continue
            }
            let Th = Zh.arrow ? Rh.dom.querySelector(".cm-tooltip-arrow") : null,
              Hh = Th ? 7 : 0,
              th = Wh.right - Wh.left,
              fh = null !== (bh = gk.get(Rh)) && void 0 !== bh ? bh : Wh.bottom - Wh.top,
              Xh = Rh.offset || zk,
              Kh = this.view.textDirection == Rb.LTR,
              mh = Wh.width > xh.right - xh.left ? Kh ? xh.left : xh.right - Wh.width : Kh ? Math.max(xh.left, Math.min(oh.left - (Th ? 14 : 0) + Xh.x, xh.right - th)) : Math.min(Math.max(xh.left, oh.left - th + (Th ? 14 : 0) - Xh.x), xh.right - th),
              wh = this.above[vh];
            !Zh.strictSide && (wh ? oh.top - fh - Hh - Xh.y < xh.top : oh.bottom + fh + Hh + Xh.y > xh.bottom) && wh == xh.bottom - oh.bottom > oh.top - xh.top && (wh = this.above[vh] = !wh);
            let lh = (wh ? oh.top - xh.top : xh.bottom - oh.bottom) - Hh;
            if (lh < fh && !1 !== Rh.resize) {
              if (lh < this.view.defaultLineHeight) {
                nh.style.top = Jk;
                continue
              }
              gk.set(Rh, fh), nh.style.height = (fh = lh) / kh + "px"
            } else nh.style.height && (nh.style.height = "");
            let Ch = wh ? oh.top - fh - Hh - Xh.y : oh.bottom + Hh + Xh.y,
              ih = mh + th;
            if (!0 !== Rh.overlap)
              for (let hh of Oh) hh.left < ih && hh.right > mh && hh.top < Ch + fh && hh.bottom > Ch && (Ch = wh ? hh.top - fh - 2 - Hh : hh.bottom + Hh + 2);
            if ("absolute" == this.position ? (nh.style.top = (Ch - hh.parent.top) / kh + "px", sk(nh, (mh - hh.parent.left) / Vh)) : (nh.style.top = Ch / kh + "px", sk(nh, mh / Vh)), Th) {
              let hh = oh.left + (Kh ? Xh.x : -Xh.x) - (mh + 14 - 7);
              Th.style.left = hh / Vh + "px"
            }!0 !== Rh.overlap && Oh.push({
              left: mh,
              top: Ch,
              right: ih,
              bottom: Ch + fh
            }), nh.classList.toggle("cm-tooltip-above", wh), nh.classList.toggle("cm-tooltip-below", !wh), Rh.positioned && Rh.positioned(hh.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let hh of this.manager.tooltipViews) hh.dom.style.top = Jk
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function sk(hh, bh) {
      let Bh = parseInt(hh.style.left, 10);
      (isNaN(Bh) || Math.abs(bh - Bh) > 1) && (hh.style.left = bh + "px")
    }
    const qk = QV.baseTheme({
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
      zk = {
        x: 0,
        y: 0
      },
      ck = xh.m.define({
        enables: [Fk, qk]
      }),
      Dk = xh.m.define({
        combine: hh => hh.reduce(((hh, bh) => hh.concat(bh)), [])
      });
    class jk {
      static create(hh) {
        return new jk(hh)
      }
      constructor(hh) {
        this.view = hh, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Sk(hh, Dk, ((hh, bh) => this.createHostedView(hh, bh)), (hh => hh.dom.remove()))
      }
      createHostedView(hh, bh) {
        let Bh = hh.create(this.view);
        return Bh.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Bh.dom, bh ? bh.dom.nextSibling : this.dom.firstChild), this.mounted && Bh.mount && Bh.mount(this.view), Bh
      }
      mount(hh) {
        for (let bh of this.manager.tooltipViews) bh.mount && bh.mount(hh);
        this.mounted = !0
      }
      positioned(hh) {
        for (let bh of this.manager.tooltipViews) bh.positioned && bh.positioned(hh)
      }
      update(hh) {
        this.manager.update(hh)
      }
      destroy() {
        var hh;
        for (let bh of this.manager.tooltipViews) null === (hh = bh.destroy) || void 0 === hh || hh.call(bh)
      }
      passProp(hh) {
        let bh;
        for (let Bh of this.manager.tooltipViews) {
          let xh = Bh[hh];
          if (void 0 !== xh)
            if (void 0 === bh) bh = xh;
            else if (bh !== xh) return
        }
        return bh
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
    const ek = ck.compute([Dk], (hh => {
      let bh = hh.facet(Dk);
      return 0 === bh.length ? null : {
        pos: Math.min(...bh.map((hh => hh.pos))),
        end: Math.max(...bh.map((hh => {
          var bh;
          return null !== (bh = hh.end) && void 0 !== bh ? bh : hh.pos
        }))),
        create: jk.create,
        above: bh[0].above,
        arrow: bh.some((hh => hh.arrow))
      }
    }));
    class Gk {
      constructor(hh, bh, Bh, xh, Vh) {
        this.view = hh, this.source = bh, this.field = Bh, this.setHover = xh, this.hoverTime = Vh, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: hh.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), hh.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), hh.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let hh = Date.now() - this.lastMove.time;
        hh < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - hh) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: hh,
          lastMove: bh
        } = this, Bh = hh.docView.tile.nearest(bh.target);
        if (!Bh) return;
        let xh, Vh = 1;
        if (Bh.isWidget()) xh = Bh.posAtStart;
        else {
          if (xh = hh.posAtCoords(bh), null == xh) return;
          let Bh = hh.coordsAtPos(xh);
          if (!Bh || bh.y < Bh.top || bh.y > Bh.bottom || bh.x < Bh.left - hh.defaultCharacterWidth || bh.x > Bh.right + hh.defaultCharacterWidth) return;
          let kh = hh.bidiSpans(hh.state.doc.lineAt(xh)).find((hh => hh.from <= xh && hh.to >= xh)),
            Oh = kh && kh.dir == Rb.RTL ? -1 : 1;
          Vh = bh.x < Bh.left ? -Oh : Oh
        }
        let kh = this.source(hh, xh, Vh);
        if (null === kh || void 0 === kh ? void 0 : kh.then) {
          let bh = this.pending = {
            pos: xh
          };
          kh.then((Bh => {
            this.pending == bh && (this.pending = null, !Bh || Array.isArray(Bh) && !Bh.length || hh.dispatch({
              effects: this.setHover.of(Array.isArray(Bh) ? Bh : [Bh])
            }))
          }), (bh => yb(hh.state, bh, "hover tooltip")))
        } else !kh || Array.isArray(kh) && !kh.length || hh.dispatch({
          effects: this.setHover.of(Array.isArray(kh) ? kh : [kh])
        })
      }
      get tooltip() {
        let hh = this.view.plugin(Fk),
          bh = hh ? hh.manager.tooltips.findIndex((hh => hh.create == jk.create)) : -1;
        return bh > -1 ? hh.manager.tooltipViews[bh] : null
      }
      mousemove(hh) {
        var bh, Bh;
        this.lastMove = {
          x: hh.clientX,
          y: hh.clientY,
          target: hh.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: xh,
          tooltip: Vh
        } = this;
        if (xh.length && Vh && ! function(hh, bh) {
            let Bh, {
              left: xh,
              right: Vh,
              top: kh,
              bottom: Oh
            } = hh.getBoundingClientRect();
            if (Bh = hh.querySelector(".cm-tooltip-arrow")) {
              let hh = Bh.getBoundingClientRect();
              kh = Math.min(hh.top, kh), Oh = Math.max(hh.bottom, Oh)
            }
            return bh.clientX >= xh - yk && bh.clientX <= Vh + yk && bh.clientY >= kh - yk && bh.clientY <= Oh + yk
          }(Vh.dom, hh) || this.pending) {
          let {
            pos: Vh
          } = xh[0] || this.pending, kh = null !== (Bh = null === (bh = xh[0]) || void 0 === bh ? void 0 : bh.end) && void 0 !== Bh ? Bh : Vh;
          (Vh == kh ? this.view.posAtCoords(this.lastMove) == Vh : function(hh, bh, Bh, xh, Vh) {
            let kh = hh.scrollDOM.getBoundingClientRect(),
              Oh = hh.documentTop + hh.documentPadding.top + hh.contentHeight;
            if (kh.left > xh || kh.right < xh || kh.top > Vh || Math.min(kh.bottom, Oh) < Vh) return !1;
            let vh = hh.posAtCoords({
              x: xh,
              y: Vh
            }, !1);
            return vh >= bh && vh <= Bh
          }(this.view, Vh, kh, hh.clientX, hh.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(hh) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: bh
        } = this;
        if (bh.length) {
          let {
            tooltip: bh
          } = this;
          bh && bh.dom.contains(hh.relatedTarget) ? this.watchTooltipLeave(bh.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(hh) {
        let bh = Bh => {
          hh.removeEventListener("mouseleave", bh), this.active.length && !this.view.dom.contains(Bh.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        hh.addEventListener("mouseleave", bh)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const yk = 4;

    function Pk(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Bh = xh.z.define(),
        Vh = xh.B.define({
          create: () => [],
          update(hh, Vh) {
            if (hh.length && (bh.hideOnChange && (Vh.docChanged || Vh.selection) ? hh = [] : bh.hideOn && (hh = hh.filter((hh => !bh.hideOn(Vh, hh)))), Vh.docChanged)) {
              let bh = [];
              for (let Bh of hh) {
                let hh = Vh.changes.mapPos(Bh.pos, -1, xh.p.TrackDel);
                if (null != hh) {
                  let xh = Object.assign(Object.create(null), Bh);
                  xh.pos = hh, null != xh.end && (xh.end = Vh.changes.mapPos(xh.end)), bh.push(xh)
                }
              }
              hh = bh
            }
            for (let bh of Vh.effects) bh.is(Bh) && (hh = bh.value), bh.is(Uk) && (hh = []);
            return hh
          },
          provide: hh => Dk.from(hh)
        });
      return {
        active: Vh,
        extension: [Vh, Ab.define((xh => new Gk(xh, hh, Vh, Bh, bh.hoverTime || 300))), ek]
      }
    }

    function rk(hh, bh) {
      let Bh = hh.plugin(Fk);
      if (!Bh) return null;
      let xh = Bh.manager.tooltips.indexOf(bh);
      return xh < 0 ? null : Bh.manager.tooltipViews[xh]
    }
    const Uk = xh.z.define();
    const Ak = xh.m.define({
      combine(hh) {
        let bh, Bh;
        for (let xh of hh) bh = bh || xh.topContainer, Bh = Bh || xh.bottomContainer;
        return {
          topContainer: bh,
          bottomContainer: Bh
        }
      }
    });

    function Mk(hh, bh) {
      let Bh = hh.plugin(Ek),
        xh = Bh ? Bh.specs.indexOf(bh) : -1;
      return xh > -1 ? Bh.panels[xh] : null
    }
    const Ek = Ab.fromClass(class {
      constructor(hh) {
        this.input = hh.state.facet(bO), this.specs = this.input.filter((hh => hh)), this.panels = this.specs.map((bh => bh(hh)));
        let bh = hh.state.facet(Ak);
        this.top = new uk(hh, !0, bh.topContainer), this.bottom = new uk(hh, !1, bh.bottomContainer), this.top.sync(this.panels.filter((hh => hh.top))), this.bottom.sync(this.panels.filter((hh => !hh.top)));
        for (let Bh of this.panels) Bh.dom.classList.add("cm-panel"), Bh.mount && Bh.mount()
      }
      update(hh) {
        let bh = hh.state.facet(Ak);
        this.top.container != bh.topContainer && (this.top.sync([]), this.top = new uk(hh.view, !0, bh.topContainer)), this.bottom.container != bh.bottomContainer && (this.bottom.sync([]), this.bottom = new uk(hh.view, !1, bh.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let Bh = hh.state.facet(bO);
        if (Bh != this.input) {
          let bh = Bh.filter((hh => hh)),
            xh = [],
            Vh = [],
            kh = [],
            Oh = [];
          for (let Bh of bh) {
            let bh, vh = this.specs.indexOf(Bh);
            vh < 0 ? (bh = Bh(hh.view), Oh.push(bh)) : (bh = this.panels[vh], bh.update && bh.update(hh)), xh.push(bh), (bh.top ? Vh : kh).push(bh)
          }
          this.specs = bh, this.panels = xh, this.top.sync(Vh), this.bottom.sync(kh);
          for (let hh of Oh) hh.dom.classList.add("cm-panel"), hh.mount && hh.mount()
        } else
          for (let xh of this.panels) xh.update && xh.update(hh)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: hh => QV.scrollMargins.of((bh => {
        let Bh = bh.plugin(hh);
        return Bh && {
          top: Bh.top.scrollMargin(),
          bottom: Bh.bottom.scrollMargin()
        }
      }))
    });
    class uk {
      constructor(hh, bh, Bh) {
        this.view = hh, this.top = bh, this.container = Bh, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(hh) {
        for (let bh of this.panels) bh.destroy && hh.indexOf(bh) < 0 && bh.destroy();
        this.panels = hh, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let hh = this.container || this.view.dom;
          hh.insertBefore(this.dom, this.top ? hh.firstChild : null)
        }
        let hh = this.dom.firstChild;
        for (let bh of this.panels)
          if (bh.dom.parentNode == this.dom) {
            for (; hh != bh.dom;) hh = hO(hh);
            hh = hh.nextSibling
          } else this.dom.insertBefore(bh.dom, hh);
        for (; hh;) hh = hO(hh)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let hh of this.classes.split(" ")) hh && this.container.classList.remove(hh);
          for (let hh of (this.classes = this.view.themeClasses).split(" ")) hh && this.container.classList.add(hh)
        }
      }
    }

    function hO(hh) {
      let bh = hh.nextSibling;
      return hh.remove(), bh
    }
    const bO = xh.m.define({
      enables: Ek
    });

    function BO(hh, bh) {
      let Bh, Vh = new Promise((hh => Bh = hh)),
        kh = hh => function(hh, bh, Bh) {
          let xh = bh.content ? bh.content(hh, (() => Oh(null))) : null;
          if (!xh) {
            if (xh = (0, oh.b)("form"), bh.input) {
              let hh = (0, oh.b)("input", bh.input);
              /^(text|password|number|email|tel|url)$/.test(hh.type) && hh.classList.add("cm-textfield"), hh.name || (hh.name = "input"), xh.appendChild((0, oh.b)("label", (bh.label || "") + ": ", hh))
            } else xh.appendChild(document.createTextNode(bh.label || ""));
            xh.appendChild(document.createTextNode(" ")), xh.appendChild((0, oh.b)("button", {
              class: "cm-button",
              type: "submit"
            }, bh.submitLabel || "OK"))
          }
          let Vh = "FORM" == xh.nodeName ? [xh] : xh.querySelectorAll("form");
          for (let vh = 0; vh < Vh.length; vh++) {
            let hh = Vh[vh];
            hh.addEventListener("keydown", (bh => {
              27 == bh.keyCode ? (bh.preventDefault(), Oh(null)) : 13 == bh.keyCode && (bh.preventDefault(), Oh(hh))
            })), hh.addEventListener("submit", (bh => {
              bh.preventDefault(), Oh(hh)
            }))
          }
          let kh = (0, oh.b)("div", xh, (0, oh.b)("button", {
            onclick: () => Oh(null),
            "aria-label": hh.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          bh.class && (kh.className = bh.class);

          function Oh(bh) {
            kh.contains(kh.ownerDocument.activeElement) && hh.focus(), Bh(bh)
          }
          return kh.classList.add("cm-dialog"), {
            dom: kh,
            top: bh.top,
            mount: () => {
              if (bh.focus) {
                let hh;
                hh = "string" == typeof bh.focus ? xh.querySelector(bh.focus) : xh.querySelector("input") || xh.querySelector("button"), hh && "select" in hh ? hh.select() : hh && "focus" in hh && hh.focus()
              }
            }
          }
        }(hh, bh, Bh);
      hh.state.field(xO, !1) ? hh.dispatch({
        effects: VO.of(kh)
      }) : hh.dispatch({
        effects: xh.z.appendConfig.of(xO.init((() => [kh])))
      });
      let Oh = kO.of(kh);
      return {
        close: Oh,
        result: Vh.then((bh => ((hh.win.queueMicrotask || (bh => hh.win.setTimeout(bh, 10)))((() => {
          hh.state.field(xO).indexOf(kh) > -1 && hh.dispatch({
            effects: Oh
          })
        })), bh)))
      }
    }
    const xO = xh.B.define({
        create: () => [],
        update(hh, bh) {
          for (let Bh of bh.effects) Bh.is(VO) ? hh = [Bh.value].concat(hh) : Bh.is(kO) && (hh = hh.filter((hh => hh != Bh.value)));
          return hh
        },
        provide: hh => bO.computeN([hh], (bh => bh.field(hh)))
      }),
      VO = xh.z.define(),
      kO = xh.z.define();
    class OO extends xh.v {
      compare(hh) {
        return this == hh || this.constructor == hh.constructor && this.eq(hh)
      }
      eq(hh) {
        return !1
      }
      destroy(hh) {}
    }
    OO.prototype.elementClass = "", OO.prototype.toDOM = void 0, OO.prototype.mapMode = xh.p.TrackBefore, OO.prototype.startSide = OO.prototype.endSide = -1, OO.prototype.point = !0;
    const vO = xh.m.define(),
      ZO = xh.m.define(),
      RO = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => xh.t.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      nO = xh.m.define();

    function oO(hh) {
      return [TO(), nO.of({
        ...RO,
        ...hh
      })]
    }
    const WO = xh.m.define({
      combine: hh => hh.some((hh => hh))
    });

    function TO(hh) {
      let bh = [HO];
      return hh && !1 === hh.fixed && bh.push(WO.of(!0)), bh
    }
    const HO = Ab.fromClass(class {
      constructor(hh) {
        this.view = hh, this.domAfter = null, this.prevViewport = hh.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = hh.state.facet(nO).map((bh => new KO(hh, bh))), this.fixed = !hh.state.facet(WO);
        for (let bh of this.gutters) "after" == bh.config.side ? this.getDOMAfter().appendChild(bh.dom) : this.dom.appendChild(bh.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), hh.scrollDOM.insertBefore(this.dom, hh.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(hh) {
        if (this.updateGutters(hh)) {
          let bh = this.prevViewport,
            Bh = hh.view.viewport,
            xh = Math.min(bh.to, Bh.to) - Math.max(bh.from, Bh.from);
          this.syncGutters(xh < .8 * (Bh.to - Bh.from))
        }
        if (hh.geometryChanged) {
          let hh = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = hh, this.domAfter && (this.domAfter.style.minHeight = hh)
        }
        this.view.state.facet(WO) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = hh.view.viewport
      }
      syncGutters(hh) {
        let bh = this.dom.nextSibling;
        hh && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let Bh = xh.t.iter(this.view.state.facet(vO), this.view.viewport.from),
          Vh = [],
          kh = this.gutters.map((hh => new XO(hh, this.view.viewport, -this.view.documentPadding.top)));
        for (let xh of this.view.viewportLineBlocks)
          if (Vh.length && (Vh = []), Array.isArray(xh.type)) {
            let hh = !0;
            for (let bh of xh.type)
              if (bh.type == Jh.Text && hh) {
                fO(Bh, Vh, bh.from);
                for (let hh of kh) hh.line(this.view, bh, Vh);
                hh = !1
              } else if (bh.widget)
              for (let hh of kh) hh.widget(this.view, bh)
          } else if (xh.type == Jh.Text) {
          fO(Bh, Vh, xh.from);
          for (let hh of kh) hh.line(this.view, xh, Vh)
        } else if (xh.widget)
          for (let hh of kh) hh.widget(this.view, xh);
        for (let xh of kh) xh.finish();
        hh && (this.view.scrollDOM.insertBefore(this.dom, bh), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(hh) {
        let bh = hh.startState.facet(nO),
          Bh = hh.state.facet(nO),
          Vh = hh.docChanged || hh.heightChanged || hh.viewportChanged || !xh.t.eq(hh.startState.facet(vO), hh.state.facet(vO), hh.view.viewport.from, hh.view.viewport.to);
        if (bh == Bh)
          for (let xh of this.gutters) xh.update(hh) && (Vh = !0);
        else {
          Vh = !0;
          let xh = [];
          for (let Vh of Bh) {
            let Bh = bh.indexOf(Vh);
            Bh < 0 ? xh.push(new KO(this.view, Vh)) : (this.gutters[Bh].update(hh), xh.push(this.gutters[Bh]))
          }
          for (let hh of this.gutters) hh.dom.remove(), xh.indexOf(hh) < 0 && hh.destroy();
          for (let hh of xh) "after" == hh.config.side ? this.getDOMAfter().appendChild(hh.dom) : this.dom.appendChild(hh.dom);
          this.gutters = xh
        }
        return Vh
      }
      destroy() {
        for (let hh of this.gutters) hh.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: hh => QV.scrollMargins.of((bh => {
        let Bh = bh.plugin(hh);
        if (!Bh || 0 == Bh.gutters.length || !Bh.fixed) return null;
        let xh = Bh.dom.offsetWidth * bh.scaleX,
          Vh = Bh.domAfter ? Bh.domAfter.offsetWidth * bh.scaleX : 0;
        return bh.textDirection == Rb.LTR ? {
          left: xh,
          right: Vh
        } : {
          right: xh,
          left: Vh
        }
      }))
    });

    function tO(hh) {
      return Array.isArray(hh) ? hh : [hh]
    }

    function fO(hh, bh, Bh) {
      for (; hh.value && hh.from <= Bh;) hh.from == Bh && bh.push(hh.value), hh.next()
    }
    class XO {
      constructor(hh, bh, Bh) {
        this.gutter = hh, this.height = Bh, this.i = 0, this.cursor = xh.t.iter(hh.markers, bh.from)
      }
      addElement(hh, bh, Bh) {
        let {
          gutter: xh
        } = this, Vh = (bh.top - this.height) / hh.scaleY, kh = bh.height / hh.scaleY;
        if (this.i == xh.elements.length) {
          let bh = new mO(hh, kh, Vh, Bh);
          xh.elements.push(bh), xh.dom.appendChild(bh.dom)
        } else xh.elements[this.i].update(hh, kh, Vh, Bh);
        this.height = bh.bottom, this.i++
      }
      line(hh, bh, Bh) {
        let xh = [];
        fO(this.cursor, xh, bh.from), Bh.length && (xh = xh.concat(Bh));
        let Vh = this.gutter.config.lineMarker(hh, bh, xh);
        Vh && xh.unshift(Vh);
        let kh = this.gutter;
        (0 != xh.length || kh.config.renderEmptyElements) && this.addElement(hh, bh, xh)
      }
      widget(hh, bh) {
        let Bh = this.gutter.config.widgetMarker(hh, bh.widget, bh),
          xh = Bh ? [Bh] : null;
        for (let Vh of hh.state.facet(ZO)) {
          let Bh = Vh(hh, bh.widget, bh);
          Bh && (xh || (xh = [])).push(Bh)
        }
        xh && this.addElement(hh, bh, xh)
      }
      finish() {
        let hh = this.gutter;
        for (; hh.elements.length > this.i;) {
          let bh = hh.elements.pop();
          hh.dom.removeChild(bh.dom), bh.destroy()
        }
      }
    }
    class KO {
      constructor(hh, bh) {
        this.view = hh, this.config = bh, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let Bh in bh.domEventHandlers) this.dom.addEventListener(Bh, (xh => {
          let Vh, kh = xh.target;
          if (kh != this.dom && this.dom.contains(kh)) {
            for (; kh.parentNode != this.dom;) kh = kh.parentNode;
            let hh = kh.getBoundingClientRect();
            Vh = (hh.top + hh.bottom) / 2
          } else Vh = xh.clientY;
          let Oh = hh.lineBlockAtHeight(Vh - hh.documentTop);
          bh.domEventHandlers[Bh](hh, Oh, xh) && xh.preventDefault()
        }));
        this.markers = tO(bh.markers(hh)), bh.initialSpacer && (this.spacer = new mO(hh, 0, 0, [bh.initialSpacer(hh)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(hh) {
        let bh = this.markers;
        if (this.markers = tO(this.config.markers(hh.view)), this.spacer && this.config.updateSpacer) {
          let bh = this.config.updateSpacer(this.spacer.markers[0], hh);
          bh != this.spacer.markers[0] && this.spacer.update(hh.view, 0, 0, [bh])
        }
        let Bh = hh.view.viewport;
        return !xh.t.eq(this.markers, bh, Bh.from, Bh.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(hh)
      }
      destroy() {
        for (let hh of this.elements) hh.destroy()
      }
    }
    class mO {
      constructor(hh, bh, Bh, xh) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(hh, bh, Bh, xh)
      }
      update(hh, bh, Bh, xh) {
        this.height != bh && (this.height = bh, this.dom.style.height = bh + "px"), this.above != Bh && (this.dom.style.marginTop = (this.above = Bh) ? Bh + "px" : ""),
          function(hh, bh) {
            if (hh.length != bh.length) return !1;
            for (let Bh = 0; Bh < hh.length; Bh++)
              if (!hh[Bh].compare(bh[Bh])) return !1;
            return !0
          }(this.markers, xh) || this.setMarkers(hh, xh)
      }
      setMarkers(hh, bh) {
        let Bh = "cm-gutterElement",
          xh = this.dom.firstChild;
        for (let Vh = 0, kh = 0;;) {
          let Oh = kh,
            vh = Vh < bh.length ? bh[Vh++] : null,
            Zh = !1;
          if (vh) {
            let hh = vh.elementClass;
            hh && (Bh += " " + hh);
            for (let bh = kh; bh < this.markers.length; bh++)
              if (this.markers[bh].compare(vh)) {
                Oh = bh, Zh = !0;
                break
              }
          } else Oh = this.markers.length;
          for (; kh < Oh;) {
            let hh = this.markers[kh++];
            if (hh.toDOM) {
              hh.destroy(xh);
              let bh = xh.nextSibling;
              xh.remove(), xh = bh
            }
          }
          if (!vh) break;
          vh.toDOM && (Zh ? xh = xh.nextSibling : this.dom.insertBefore(vh.toDOM(hh), xh)), Zh && kh++
        }
        this.dom.className = Bh, this.markers = bh
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const wO = xh.m.define(),
      lO = xh.m.define(),
      CO = xh.m.define({
        combine: hh => (0, xh.N)(hh, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(hh, bh) {
            let Bh = Object.assign({}, hh);
            for (let xh in bh) {
              let hh = Bh[xh],
                Vh = bh[xh];
              Bh[xh] = hh ? (bh, Bh, xh) => hh(bh, Bh, xh) || Vh(bh, Bh, xh) : Vh
            }
            return Bh
          }
        })
      });
    class iO extends OO {
      constructor(hh) {
        super(), this.number = hh
      }
      eq(hh) {
        return this.number == hh.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function YO(hh, bh) {
      return hh.state.facet(CO).formatNumber(bh, hh.state)
    }
    const QO = nO.compute([CO], (hh => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: hh => hh.state.facet(wO),
      lineMarker: (hh, bh, Bh) => Bh.some((hh => hh.toDOM)) ? null : new iO(YO(hh, hh.state.doc.lineAt(bh.from).number)),
      widgetMarker: (hh, bh, Bh) => {
        for (let xh of hh.state.facet(lO)) {
          let Vh = xh(hh, bh, Bh);
          if (Vh) return Vh
        }
        return null
      },
      lineMarkerChange: hh => hh.startState.facet(CO) != hh.state.facet(CO),
      initialSpacer: hh => new iO(YO(hh, pO(hh.state.doc.lines))),
      updateSpacer(hh, bh) {
        let Bh = YO(bh.view, pO(bh.view.state.doc.lines));
        return Bh == hh.number ? hh : new iO(Bh)
      },
      domEventHandlers: hh.facet(CO).domEventHandlers,
      side: "before"
    })));

    function LO() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [CO.of(hh), TO(), QO]
    }

    function pO(hh) {
      let bh = 9;
      for (; bh < hh;) bh = 10 * bh + 9;
      return bh
    }
    const dO = new class extends OO {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      IO = vO.compute(["selection"], (hh => {
        let bh = [],
          Bh = -1;
        for (let xh of hh.selection.eW) {
          let Vh = hh.doc.lineAt(xh.head).from;
          Vh > Bh && (Bh = Vh, bh.push(dO.range(Vh)))
        }
        return xh.t.of(bh)
      }));

    function JO() {
      return IO
    }
  },
  55280: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      d: () => Th,
      e: () => Oh,
      i: () => nh,
      m: () => Rh,
      o: () => ah,
      r: () => gh,
      t: () => Nh,
      v: () => Hh
    });
    const xh = 1024;
    let Vh = 0;
    class kh {
      constructor(hh, bh) {
        this.from = hh, this.to = bh
      }
    }
    class Oh {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = Vh++, this.perNode = !!hh.perNode, this.deserialize = hh.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = hh.combine || null
      }
      add(hh) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof hh && (hh = Rh.match(hh)), bh => {
          let Bh = hh(bh);
          return void 0 === Bh ? null : [this, Bh]
        }
      }
    }
    Oh.closedBy = new Oh({
      deserialize: hh => hh.split(" ")
    }), Oh.openedBy = new Oh({
      deserialize: hh => hh.split(" ")
    }), Oh.group = new Oh({
      deserialize: hh => hh.split(" ")
    }), Oh.isolate = new Oh({
      deserialize: hh => {
        if (hh && "rtl" != hh && "ltr" != hh && "auto" != hh) throw new RangeError("Invalid value for isolate: " + hh);
        return hh || "auto"
      }
    }), Oh.contextHash = new Oh({
      perNode: !0
    }), Oh.lookAhead = new Oh({
      perNode: !0
    }), Oh.mounted = new Oh({
      perNode: !0
    });
    class vh {
      constructor(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = hh, this.overlay = bh, this.parser = Bh, this.bracketed = xh
      }
      static get(hh) {
        return hh && hh.props && hh.props[Oh.mounted.id]
      }
    }
    const Zh = Object.create(null);
    class Rh {
      constructor(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = hh, this.props = bh, this.id = Bh, this.flags = xh
      }
      static define(hh) {
        let bh = hh.props && hh.props.length ? Object.create(null) : Zh,
          Bh = (hh.top ? 1 : 0) | (hh.skipped ? 2 : 0) | (hh.error ? 4 : 0) | (null == hh.name ? 8 : 0),
          xh = new Rh(hh.name || "", bh, hh.id, Bh);
        if (hh.props)
          for (let Vh of hh.props)
            if (Array.isArray(Vh) || (Vh = Vh(xh)), Vh) {
              if (Vh[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              bh[Vh[0].id] = Vh[1]
            } return xh
      }
      prop(hh) {
        return this.props[hh.id]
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
      is(hh) {
        if ("string" == typeof hh) {
          if (this.name == hh) return !0;
          let bh = this.prop(Oh.group);
          return !!bh && bh.indexOf(hh) > -1
        }
        return this.id == hh
      }
      static match(hh) {
        let bh = Object.create(null);
        for (let Bh in hh)
          for (let xh of Bh.split(" ")) bh[xh] = hh[Bh];
        return hh => {
          for (let Bh = hh.prop(Oh.group), xh = -1; xh < (Bh ? Bh.length : 0); xh++) {
            let Vh = bh[xh < 0 ? hh.name : Bh[xh]];
            if (Vh) return Vh
          }
        }
      }
    }
    Rh.none = new Rh("", Object.create(null), 0, 8);
    class nh {
      constructor(hh) {
        this.types = hh;
        for (let bh = 0; bh < hh.length; bh++)
          if (hh[bh].id != bh) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let hh = [];
        for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        for (let Vh of this.types) {
          let bh = null;
          for (let hh of Bh) {
            let Bh = hh(Vh);
            if (Bh) {
              bh || (bh = Object.assign({}, Vh.props));
              let hh = Bh[1],
                xh = Bh[0];
              xh.combine && xh.id in bh && (hh = xh.combine(bh[xh.id], hh)), bh[xh.id] = hh
            }
          }
          hh.push(bh ? new Rh(Vh.name, bh, Vh.id, Vh.flags) : Vh)
        }
        return new nh(hh)
      }
    }
    const oh = new WeakMap,
      Wh = new WeakMap;
    var Th;
    ! function(hh) {
      hh[hh.ExcludeBuffers = 1] = "ExcludeBuffers", hh[hh.IncludeAnonymous = 2] = "IncludeAnonymous", hh[hh.IgnoreMounts = 4] = "IgnoreMounts", hh[hh.IgnoreOverlays = 8] = "IgnoreOverlays", hh[hh.EnterBracketed = 16] = "EnterBracketed"
    }(Th || (Th = {}));
    class Hh {
      constructor(hh, bh, Bh, xh, Vh) {
        if (this.type = hh, this.children = bh, this.positions = Bh, this.length = xh, this.props = null, Vh && Vh.length) {
          this.props = Object.create(null);
          for (let [hh, bh] of Vh) this.props["number" == typeof hh ? hh : hh.id] = bh
        }
      }
      toString() {
        let hh = vh.get(this);
        if (hh && !hh.overlay) return hh.tree.toString();
        let bh = "";
        for (let Bh of this.children) {
          let hh = Bh.toString();
          hh && (bh && (bh += ","), bh += hh)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (bh.length ? "(" + bh + ")" : "") : bh
      }
      cursor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new ph(this.topNode, hh)
      }
      cursorAt(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bh = oh.get(this) || this.topNode,
          xh = new ph(Bh);
        return xh.moveTo(hh, bh), oh.set(this, xh._tree), xh
      }
      get topNode() {
        return new wh(this, 0, 0, null)
      }
      resolve(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bh = Kh(oh.get(this) || this.topNode, hh, bh, !1);
        return oh.set(this, Bh), Bh
      }
      resolveInner(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Bh = Kh(Wh.get(this) || this.topNode, hh, bh, !0);
        return Wh.set(this, Bh), Bh
      }
      resolveStack(hh) {
        return function(hh, bh, Bh) {
          let xh = hh.resolveInner(bh, Bh),
            Vh = null;
          for (let kh = xh instanceof wh ? xh : xh.context.parent; kh; kh = kh.parent)
            if (kh.index < 0) {
              let hh = kh.parent;
              (Vh || (Vh = [xh])).push(hh.resolve(bh, Bh)), kh = hh
            } else {
              let hh = vh.get(kh.tree);
              if (hh && hh.overlay && hh.overlay[0].from <= bh && hh.overlay[hh.overlay.length - 1].to >= bh) {
                let Oh = new wh(hh.tree, hh.overlay[0].from + kh.from, -1, kh);
                (Vh || (Vh = [xh])).push(Kh(Oh, bh, Bh, !1))
              }
            } return Vh ? Qh(Vh) : xh
        }(this, hh, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(hh) {
        let {
          enter: bh,
          leave: Bh,
          from: xh = 0,
          to: Vh = this.length
        } = hh, kh = hh.mode || 0, Oh = (kh & Th.IncludeAnonymous) > 0;
        for (let vh = this.cursor(kh | Th.IncludeAnonymous);;) {
          let hh = !1;
          if (vh.from <= Vh && vh.to >= xh && (!Oh && vh.type.isAnonymous || !1 !== bh(vh))) {
            if (vh.firstChild()) continue;
            hh = !0
          }
          for (; hh && Bh && (Oh || !vh.type.isAnonymous) && Bh(vh), !vh.nextSibling();) {
            if (!vh.parent()) return;
            hh = !0
          }
        }
      }
      prop(hh) {
        return hh.perNode ? this.props ? this.props[hh.id] : void 0 : this.type.prop(hh)
      }
      get propValues() {
        let hh = [];
        if (this.props)
          for (let bh in this.props) hh.push([+bh, this.props[bh]]);
        return hh
      }
      balance() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : Sh(Rh.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((hh, bh, Bh) => new Hh(this.type, hh, bh, Bh, this.propValues)), hh.makeTree || ((hh, bh, Bh) => new Hh(Rh.none, hh, bh, Bh)))
      }
      static build(hh) {
        return function(hh) {
          var bh;
          let {
            buffer: Bh,
            nodeSet: Vh,
            maxBufferLength: kh = xh,
            reused: vh = [],
            minRepeatType: Zh = Vh.types.length
          } = hh, Rh = Array.isArray(Bh) ? new th(Bh, Bh.length) : Bh, nh = Vh.types, oh = 0, Wh = 0;

          function Th(hh, bh, Bh, xh, Oh, Hh) {
            let {
              id: th,
              start: ih,
              end: Yh,
              size: Qh
            } = Rh, Lh = Wh, ph = oh;
            if (Qh < 0) {
              if (Rh.next(), -1 == Qh) {
                let bh = vh[th];
                return Bh.push(bh), void xh.push(ih - hh)
              }
              if (-3 == Qh) return void(oh = th);
              if (-4 == Qh) return void(Wh = th);
              throw new RangeError(`Unrecognized record size: ${Qh}`)
            }
            let dh, Ih, Jh = nh[th],
              ah = ih - hh;
            if (Yh - ih <= kh && (Ih = lh(Rh.pos - bh, Oh))) {
              let bh = new Uint16Array(Ih.size - Ih.skip),
                Bh = Rh.pos - Ih.size,
                xh = bh.length;
              for (; Rh.pos > Bh;) xh = Ch(Ih.start, bh, xh);
              dh = new fh(bh, Yh - Ih.start, Vh), ah = Ih.start - hh
            } else {
              let hh = Rh.pos - Qh;
              Rh.next();
              let bh = [],
                Bh = [],
                xh = th >= Zh ? th : -1,
                Vh = 0,
                Oh = Yh;
              for (; Rh.pos > hh;) xh >= 0 && Rh.id == xh && Rh.size >= 0 ? (Rh.end <= Oh - kh && (mh(bh, Bh, ih, Vh, Rh.end, Oh, xh, Lh, ph), Vh = bh.length, Oh = Rh.end), Rh.next()) : Hh > 2500 ? Xh(ih, hh, bh, Bh) : Th(ih, hh, bh, Bh, xh, Hh + 1);
              if (xh >= 0 && Vh > 0 && Vh < bh.length && mh(bh, Bh, ih, Vh, ih, Oh, xh, Lh, ph), bh.reverse(), Bh.reverse(), xh > -1 && Vh > 0) {
                let hh = Kh(Jh, ph);
                dh = Sh(Jh, bh, Bh, 0, bh.length, 0, Yh - ih, hh, hh)
              } else dh = wh(Jh, bh, Bh, Yh - ih, Lh - Yh, ph)
            }
            Bh.push(dh), xh.push(ah)
          }

          function Xh(hh, bh, Bh, xh) {
            let Oh = [],
              vh = 0,
              Zh = -1;
            for (; Rh.pos > bh;) {
              let {
                id: hh,
                start: bh,
                end: Bh,
                size: xh
              } = Rh;
              if (xh > 4) Rh.next();
              else {
                if (Zh > -1 && bh < Zh) break;
                Zh < 0 && (Zh = Bh - kh), Oh.push(hh, bh, Bh), vh++, Rh.next()
              }
            }
            if (vh) {
              let bh = new Uint16Array(4 * vh),
                kh = Oh[Oh.length - 2];
              for (let hh = Oh.length - 3, Bh = 0; hh >= 0; hh -= 3) bh[Bh++] = Oh[hh], bh[Bh++] = Oh[hh + 1] - kh, bh[Bh++] = Oh[hh + 2] - kh, bh[Bh++] = Bh;
              Bh.push(new fh(bh, Oh[2] - kh, Vh)), xh.push(kh - hh)
            }
          }

          function Kh(hh, bh) {
            return (Bh, xh, Vh) => {
              let kh, vh, Zh = 0,
                Rh = Bh.length - 1;
              if (Rh >= 0 && (kh = Bh[Rh]) instanceof Hh) {
                if (!Rh && kh.type == hh && kh.length == Vh) return kh;
                (vh = kh.prop(Oh.lookAhead)) && (Zh = xh[Rh] + kh.length + vh)
              }
              return wh(hh, Bh, xh, Vh, Zh, bh)
            }
          }

          function mh(hh, bh, Bh, xh, kh, Oh, vh, Zh, Rh) {
            let nh = [],
              oh = [];
            for (; hh.length > xh;) nh.push(hh.pop()), oh.push(bh.pop() + Bh - kh);
            hh.push(wh(Vh.types[vh], nh, oh, Oh - kh, Zh - Oh, Rh)), bh.push(kh - Bh)
          }

          function wh(hh, bh, Bh, xh, Vh, kh, vh) {
            if (kh) {
              let hh = [Oh.contextHash, kh];
              vh = vh ? [hh].concat(vh) : [hh]
            }
            if (Vh > 25) {
              let hh = [Oh.lookAhead, Vh];
              vh = vh ? [hh].concat(vh) : [hh]
            }
            return new Hh(hh, bh, Bh, xh, vh)
          }

          function lh(hh, bh) {
            let Bh = Rh.fork(),
              xh = 0,
              Vh = 0,
              Oh = 0,
              vh = Bh.end - kh,
              nh = {
                size: 0,
                start: 0,
                skip: 0
              };
            hh: for (let kh = Bh.pos - hh; Bh.pos > kh;) {
              let hh = Bh.size;
              if (Bh.id == bh && hh >= 0) {
                nh.size = xh, nh.start = Vh, nh.skip = Oh, Oh += 4, xh += 4, Bh.next();
                continue
              }
              let Rh = Bh.pos - hh;
              if (hh < 0 || Rh < kh || Bh.start < vh) break;
              let oh = Bh.id >= Zh ? 4 : 0,
                Wh = Bh.start;
              for (Bh.next(); Bh.pos > Rh;) {
                if (Bh.size < 0) {
                  if (-3 != Bh.size && -4 != Bh.size) break hh;
                  oh += 4
                } else Bh.id >= Zh && (oh += 4);
                Bh.next()
              }
              Vh = Wh, xh += hh, Oh += oh
            }
            return (bh < 0 || xh == hh) && (nh.size = xh, nh.start = Vh, nh.skip = Oh), nh.size > 4 ? nh : void 0
          }

          function Ch(hh, bh, Bh) {
            let {
              id: xh,
              start: Vh,
              end: kh,
              size: Oh
            } = Rh;
            if (Rh.next(), Oh >= 0 && xh < Zh) {
              let vh = Bh;
              if (Oh > 4) {
                let xh = Rh.pos - (Oh - 4);
                for (; Rh.pos > xh;) Bh = Ch(hh, bh, Bh)
              }
              bh[--Bh] = vh, bh[--Bh] = kh - hh, bh[--Bh] = Vh - hh, bh[--Bh] = xh
            } else - 3 == Oh ? oh = xh : -4 == Oh && (Wh = xh);
            return Bh
          }
          let ih = [],
            Yh = [];
          for (; Rh.pos > 0;) Th(hh.start || 0, hh.bufferStart || 0, ih, Yh, -1, 0);
          let Qh = null !== (bh = hh.length) && void 0 !== bh ? bh : ih.length ? Yh[0] + ih[0].length : 0;
          return new Hh(nh[hh.topID], ih.reverse(), Yh.reverse(), Qh)
        }(hh)
      }
    }
    Hh.empty = new Hh(Rh.none, [], [], 0);
    class th {
      constructor(hh, bh) {
        this.buffer = hh, this.index = bh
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
        return new th(this.buffer, this.index)
      }
    }
    class fh {
      constructor(hh, bh, Bh) {
        this.buffer = hh, this.length = bh, this.set = Bh
      }
      get type() {
        return Rh.none
      }
      toString() {
        let hh = [];
        for (let bh = 0; bh < this.buffer.length;) hh.push(this.childString(bh)), bh = this.buffer[bh + 3];
        return hh.join(",")
      }
      childString(hh) {
        let bh = this.buffer[hh],
          Bh = this.buffer[hh + 3],
          xh = this.set.types[bh],
          Vh = xh.name;
        if (/\W/.test(Vh) && !xh.isError && (Vh = JSON.stringify(Vh)), Bh == (hh += 4)) return Vh;
        let kh = [];
        for (; hh < Bh;) kh.push(this.childString(hh)), hh = this.buffer[hh + 3];
        return Vh + "(" + kh.join(",") + ")"
      }
      findChild(hh, bh, Bh, xh, Vh) {
        let {
          buffer: kh
        } = this, Oh = -1;
        for (let vh = hh; vh != bh && !(Xh(Vh, xh, kh[vh + 1], kh[vh + 2]) && (Oh = vh, Bh > 0)); vh = kh[vh + 3]);
        return Oh
      }
      slice(hh, bh, Bh) {
        let xh = this.buffer,
          Vh = new Uint16Array(bh - hh),
          kh = 0;
        for (let Oh = hh, vh = 0; Oh < bh;) {
          Vh[vh++] = xh[Oh++], Vh[vh++] = xh[Oh++] - Bh;
          let bh = Vh[vh++] = xh[Oh++] - Bh;
          Vh[vh++] = xh[Oh++] - hh, kh = Math.max(kh, bh)
        }
        return new fh(Vh, kh, this.set)
      }
    }

    function Xh(hh, bh, Bh, xh) {
      switch (hh) {
        case -2:
          return Bh < bh;
        case -1:
          return xh >= bh && Bh < bh;
        case 0:
          return Bh < bh && xh > bh;
        case 1:
          return Bh <= bh && xh > bh;
        case 2:
          return xh > bh;
        case 4:
          return !0
      }
    }

    function Kh(hh, bh, Bh, xh) {
      for (var Vh; hh.from == hh.to || (Bh < 1 ? hh.from >= bh : hh.from > bh) || (Bh > -1 ? hh.to <= bh : hh.to < bh);) {
        let bh = !xh && hh instanceof wh && hh.index < 0 ? null : hh.parent;
        if (!bh) return hh;
        hh = bh
      }
      let kh = xh ? 0 : Th.IgnoreOverlays;
      if (xh)
        for (let Oh = hh, vh = Oh.parent; vh; Oh = vh, vh = Oh.parent) Oh instanceof wh && Oh.index < 0 && (null === (Vh = vh.enter(bh, Bh, kh)) || void 0 === Vh ? void 0 : Vh.from) != Oh.from && (hh = vh);
      for (;;) {
        let xh = hh.enter(bh, Bh, kh);
        if (!xh) return hh;
        hh = xh
      }
    }
    class mh {
      cursor() {
        return new ph(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(hh) {
        let bh = lh(this, hh, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return bh.length ? bh[0] : null
      }
      getChildren(hh) {
        return lh(this, hh, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(hh) {
        return Kh(this, hh, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(hh) {
        return Kh(this, hh, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(hh) {
        return Ch(this.parent, hh)
      }
      enterUnfinishedNodesBefore(hh) {
        let bh = this.childBefore(hh),
          Bh = this;
        for (; bh;) {
          let hh = bh.lastChild;
          if (!hh || hh.to != bh.to) break;
          hh.type.isError && hh.from == hh.to ? (Bh = bh, bh = hh.prevSibling) : bh = hh
        }
        return Bh
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class wh extends mh {
      constructor(hh, bh, Bh, xh) {
        super(), this._tree = hh, this.from = bh, this.index = Bh, this._parent = xh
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
      nextChild(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let kh = this;;) {
          for (let {
              children: Oh,
              positions: Zh
            } = kh._tree, Rh = bh > 0 ? Oh.length : -1; hh != Rh; hh += bh) {
            let Rh, nh = Oh[hh],
              oh = Zh[hh] + kh.from;
            if (Vh & Th.EnterBracketed && nh instanceof Hh && (Rh = vh.get(nh)) && !Rh.overlay && Rh.bracketed && Bh >= oh && Bh <= oh + nh.length || Xh(xh, Bh, oh, oh + nh.length))
              if (nh instanceof fh) {
                if (Vh & Th.ExcludeBuffers) continue;
                let Oh = nh.findChild(0, nh.buffer.length, bh, Bh - oh, xh);
                if (Oh > -1) return new Yh(new ih(kh, nh, hh, oh), null, Oh)
              } else if (Vh & Th.IncludeAnonymous || !nh.type.isAnonymous || dh(nh)) {
              let Oh;
              if (!(Vh & Th.IgnoreMounts) && (Oh = vh.get(nh)) && !Oh.overlay) return new wh(Oh.tree, oh, hh, kh);
              let Zh = new wh(nh, oh, hh, kh);
              return Vh & Th.IncludeAnonymous || !Zh.type.isAnonymous ? Zh : Zh.nextChild(bh < 0 ? nh.children.length - 1 : 0, bh, Bh, xh, Vh)
            }
          }
          if (Vh & Th.IncludeAnonymous || !kh.type.isAnonymous) return null;
          if (hh = kh.index >= 0 ? kh.index + bh : bh < 0 ? -1 : kh._parent._tree.children.length, kh = kh._parent, !kh) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(hh) {
        return this.nextChild(0, 1, hh, 2)
      }
      childBefore(hh) {
        return this.nextChild(this._tree.children.length - 1, -1, hh, -2)
      }
      prop(hh) {
        return this._tree.prop(hh)
      }
      enter(hh, bh) {
        let Bh, xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(xh & Th.IgnoreOverlays) && (Bh = vh.get(this._tree)) && Bh.overlay) {
          let Vh = hh - this.from,
            kh = xh & Th.EnterBracketed && Bh.bracketed;
          for (let {
              from: hh,
              to: xh
            }
            of Bh.overlay)
            if ((bh > 0 || kh ? hh <= Vh : hh < Vh) && (bh < 0 || kh ? xh >= Vh : xh > Vh)) return new wh(Bh.tree, Bh.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, hh, bh, xh)
      }
      nextSignificantParent() {
        let hh = this;
        for (; hh.type.isAnonymous && hh._parent;) hh = hh._parent;
        return hh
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

    function lh(hh, bh, Bh, xh) {
      let Vh = hh.cursor(),
        kh = [];
      if (!Vh.firstChild()) return kh;
      if (null != Bh)
        for (let Oh = !1; !Oh;)
          if (Oh = Vh.type.is(Bh), !Vh.nextSibling()) return kh;
      for (;;) {
        if (null != xh && Vh.type.is(xh)) return kh;
        if (Vh.type.is(bh) && kh.push(Vh.node), !Vh.nextSibling()) return null == xh ? kh : []
      }
    }

    function Ch(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh.length - 1;
      for (let xh = hh; Bh >= 0; xh = xh.parent) {
        if (!xh) return !1;
        if (!xh.type.isAnonymous) {
          if (bh[Bh] && bh[Bh] != xh.name) return !1;
          Bh--
        }
      }
      return !0
    }
    class ih {
      constructor(hh, bh, Bh, xh) {
        this.parent = hh, this.buffer = bh, this.index = Bh, this.start = xh
      }
    }
    class Yh extends mh {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(hh, bh, Bh) {
        super(), this.context = hh, this._parent = bh, this.index = Bh, this.type = hh.buffer.set.types[hh.buffer.buffer[Bh]]
      }
      child(hh, bh, Bh) {
        let {
          buffer: xh
        } = this.context, Vh = xh.findChild(this.index + 4, xh.buffer[this.index + 3], hh, bh - this.context.start, Bh);
        return Vh < 0 ? null : new Yh(this.context, this, Vh)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(hh) {
        return this.child(1, hh, 2)
      }
      childBefore(hh) {
        return this.child(-1, hh, -2)
      }
      prop(hh) {
        return this.type.prop(hh)
      }
      enter(hh, bh) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & Th.ExcludeBuffers) return null;
        let {
          buffer: Bh
        } = this.context, xh = Bh.findChild(this.index + 4, Bh.buffer[this.index + 3], bh > 0 ? 1 : -1, hh - this.context.start, bh);
        return xh < 0 ? null : new Yh(this.context, this, xh)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(hh) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + hh, hh, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: hh
        } = this.context, bh = hh.buffer[this.index + 3];
        return bh < (this._parent ? hh.buffer[this._parent.index + 3] : hh.buffer.length) ? new Yh(this.context, this._parent, bh) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: hh
        } = this.context, bh = this._parent ? this._parent.index + 4 : 0;
        return this.index == bh ? this.externalSibling(-1) : new Yh(this.context, this._parent, hh.findChild(bh, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let hh = [],
          bh = [],
          {
            buffer: Bh
          } = this.context,
          xh = this.index + 4,
          Vh = Bh.buffer[this.index + 3];
        if (Vh > xh) {
          let kh = Bh.buffer[this.index + 1];
          hh.push(Bh.slice(xh, Vh, kh)), bh.push(0)
        }
        return new Hh(this.type, hh, bh, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function Qh(hh) {
      if (!hh.length) return null;
      let bh = 0,
        Bh = hh[0];
      for (let kh = 1; kh < hh.length; kh++) {
        let xh = hh[kh];
        (xh.from > Bh.from || xh.to < Bh.to) && (Bh = xh, bh = kh)
      }
      let xh = Bh instanceof wh && Bh.index < 0 ? null : Bh.parent,
        Vh = hh.slice();
      return xh ? Vh[bh] = xh : Vh.splice(bh, 1), new Lh(Vh, Bh)
    }
    class Lh {
      constructor(hh, bh) {
        this.heads = hh, this.node = bh
      }
      get next() {
        return Qh(this.heads)
      }
    }
    class ph {
      get name() {
        return this.type.name
      }
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = bh & ~Th.EnterBracketed, hh instanceof wh) this.yieldNode(hh);
        else {
          this._tree = hh.context.parent, this.buffer = hh.context;
          for (let bh = hh._parent; bh; bh = bh._parent) this.stack.unshift(bh.index);
          this.bufferNode = hh, this.yieldBuf(hh.index)
        }
      }
      yieldNode(hh) {
        return !!hh && (this._tree = hh, this.type = hh.type, this.from = hh.from, this.to = hh.to, !0)
      }
      yieldBuf(hh, bh) {
        this.index = hh;
        let {
          start: Bh,
          buffer: xh
        } = this.buffer;
        return this.type = bh || xh.set.types[xh.buffer[hh]], this.from = Bh + xh.buffer[hh + 1], this.to = Bh + xh.buffer[hh + 2], !0
      }
      yield(hh) {
        return !!hh && (hh instanceof wh ? (this.buffer = null, this.yieldNode(hh)) : (this.buffer = hh.context, this.yieldBuf(hh.index, hh.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(hh, bh, Bh) {
        if (!this.buffer) return this.yield(this._tree.nextChild(hh < 0 ? this._tree._tree.children.length - 1 : 0, hh, bh, Bh, this.mode));
        let {
          buffer: xh
        } = this.buffer, Vh = xh.findChild(this.index + 4, xh.buffer[this.index + 3], hh, bh - this.buffer.start, Bh);
        return !(Vh < 0) && (this.stack.push(this.index), this.yieldBuf(Vh))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(hh) {
        return this.enterChild(1, hh, 2)
      }
      childBefore(hh) {
        return this.enterChild(-1, hh, -2)
      }
      enter(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(Bh & Th.ExcludeBuffers) && this.enterChild(1, hh, bh) : this.yield(this._tree.enter(hh, bh, Bh))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & Th.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let hh = this.mode & Th.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(hh)
      }
      sibling(hh) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + hh, hh, 0, 4, this.mode));
        let {
          buffer: bh
        } = this.buffer, Bh = this.stack.length - 1;
        if (hh < 0) {
          let hh = Bh < 0 ? 0 : this.stack[Bh] + 4;
          if (this.index != hh) return this.yieldBuf(bh.findChild(hh, this.index, -1, 0, 4))
        } else {
          let hh = bh.buffer[this.index + 3];
          if (hh < (Bh < 0 ? bh.buffer.length : bh.buffer[this.stack[Bh] + 3])) return this.yieldBuf(hh)
        }
        return Bh < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + hh, hh, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(hh) {
        let bh, Bh, {
          buffer: xh
        } = this;
        if (xh) {
          if (hh > 0) {
            if (this.index < xh.buffer.buffer.length) return !1
          } else
            for (let hh = 0; hh < this.index; hh++)
              if (xh.buffer.buffer[hh + 3] < this.index) return !1;
          ({
            index: bh,
            parent: Bh
          } = xh)
        } else({
          index: bh,
          _parent: Bh
        } = this._tree);
        for (; Bh;
          ({
            index: bh,
            _parent: Bh
          } = Bh))
          if (bh > -1)
            for (let xh = bh + hh, Vh = hh < 0 ? -1 : Bh._tree.children.length; xh != Vh; xh += hh) {
              let hh = Bh._tree.children[xh];
              if (this.mode & Th.IncludeAnonymous || hh instanceof fh || !hh.type.isAnonymous || dh(hh)) return !1
            }
        return !0
      }
      move(hh, bh) {
        if (bh && this.enterChild(hh, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(hh)) return !0;
          if (this.atLastNode(hh) || !this.parent()) return !1
        }
      }
      next() {
        let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, hh)
      }
      prev() {
        let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, hh)
      }
      moveTo(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (bh < 1 ? this.from >= hh : this.from > hh) || (bh > -1 ? this.to <= hh : this.to < hh)) && this.parent(););
        for (; this.enterChild(1, hh, bh););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let hh = this.bufferNode,
          bh = null,
          Bh = 0;
        if (hh && hh.context == this.buffer) hh: for (let xh = this.index, Vh = this.stack.length; Vh >= 0;) {
          for (let kh = hh; kh; kh = kh._parent)
            if (kh.index == xh) {
              if (xh == this.index) return kh;
              bh = kh, Bh = Vh + 1;
              break hh
            } xh = this.stack[--Vh]
        }
        for (let xh = Bh; xh < this.stack.length; xh++) bh = new Yh(this.buffer, bh, this.stack[xh]);
        return this.bufferNode = new Yh(this.buffer, bh, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(hh, bh) {
        for (let Bh = 0;;) {
          let xh = !1;
          if (this.type.isAnonymous || !1 !== hh(this)) {
            if (this.firstChild()) {
              Bh++;
              continue
            }
            this.type.isAnonymous || (xh = !0)
          }
          for (;;) {
            if (xh && bh && bh(this), xh = this.type.isAnonymous, !Bh) return;
            if (this.nextSibling()) break;
            this.parent(), Bh--, xh = !0
          }
        }
      }
      matchContext(hh) {
        if (!this.buffer) return Ch(this.node.parent, hh);
        let {
          buffer: bh
        } = this.buffer, {
          types: Bh
        } = bh.set;
        for (let xh = hh.length - 1, Vh = this.stack.length - 1; xh >= 0; Vh--) {
          if (Vh < 0) return Ch(this._tree, hh, xh);
          let kh = Bh[bh.buffer[this.stack[Vh]]];
          if (!kh.isAnonymous) {
            if (hh[xh] && hh[xh] != kh.name) return !1;
            xh--
          }
        }
        return !0
      }
    }

    function dh(hh) {
      return hh.children.some((hh => hh instanceof fh || !hh.type.isAnonymous || dh(hh)))
    }
    const Ih = new WeakMap;

    function Jh(hh, bh) {
      if (!hh.isAnonymous || bh instanceof fh || bh.type != hh) return 1;
      let Bh = Ih.get(bh);
      if (null == Bh) {
        Bh = 1;
        for (let xh of bh.children) {
          if (xh.type != hh || !(xh instanceof Hh)) {
            Bh = 1;
            break
          }
          Bh += Jh(hh, xh)
        }
        Ih.set(bh, Bh)
      }
      return Bh
    }

    function Sh(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
      let Rh = 0;
      for (let Th = xh; Th < Vh; Th++) Rh += Jh(hh, bh[Th]);
      let nh = Math.ceil(1.5 * Rh / 8),
        oh = [],
        Wh = [];
      return function bh(Bh, xh, Vh, Oh, vh) {
        for (let Rh = Vh; Rh < Oh;) {
          let Vh = Rh,
            Th = xh[Rh],
            Hh = Jh(hh, Bh[Rh]);
          for (Rh++; Rh < Oh; Rh++) {
            let bh = Jh(hh, Bh[Rh]);
            if (Hh + bh >= nh) break;
            Hh += bh
          }
          if (Rh == Vh + 1) {
            if (Hh > nh) {
              let hh = Bh[Vh];
              bh(hh.children, hh.positions, 0, hh.children.length, xh[Vh] + vh);
              continue
            }
            oh.push(Bh[Vh])
          } else {
            let bh = xh[Rh - 1] + Bh[Rh - 1].length - Th;
            oh.push(Sh(hh, Bh, xh, Vh, Rh, Th, bh, null, Zh))
          }
          Wh.push(Th + vh - kh)
        }
      }(bh, Bh, xh, Vh, 0), (vh || Zh)(oh, Wh, Oh)
    }
    class ah {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(hh, bh, Bh) {
        let xh = this.map.get(hh);
        xh || this.map.set(hh, xh = new Map), xh.set(bh, Bh)
      }
      getBuffer(hh, bh) {
        let Bh = this.map.get(hh);
        return Bh && Bh.get(bh)
      }
      set(hh, bh) {
        hh instanceof Yh ? this.setBuffer(hh.context.buffer, hh.index, bh) : hh instanceof wh && this.map.set(hh.tree, bh)
      }
      get(hh) {
        return hh instanceof Yh ? this.getBuffer(hh.context.buffer, hh.index) : hh instanceof wh ? this.map.get(hh.tree) : void 0
      }
      cursorSet(hh, bh) {
        hh.buffer ? this.setBuffer(hh.buffer.buffer, hh.index, bh) : this.map.set(hh.tree, bh)
      }
      cursorGet(hh) {
        return hh.buffer ? this.getBuffer(hh.buffer.buffer, hh.index) : this.map.get(hh.tree)
      }
    }
    class Nh {
      constructor(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          kh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = hh, this.to = bh, this.tree = Bh, this.offset = xh, this.open = (Vh ? 1 : 0) | (kh ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          xh = [new Nh(0, hh.length, hh, 0, !1, Bh)];
        for (let Vh of bh) Vh.to > hh.length && xh.push(Vh);
        return xh
      }
      static applyChanges(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!bh.length) return hh;
        let xh = [],
          Vh = 1,
          kh = hh.length ? hh[0] : null;
        for (let Oh = 0, vh = 0, Zh = 0;; Oh++) {
          let Rh = Oh < bh.length ? bh[Oh] : null,
            nh = Rh ? Rh.fromA : 1e9;
          if (nh - vh >= Bh)
            for (; kh && kh.from < nh;) {
              let bh = kh;
              if (vh >= bh.from || nh <= bh.to || Zh) {
                let hh = Math.max(bh.from, vh) - Zh,
                  Bh = Math.min(bh.to, nh) - Zh;
                bh = hh >= Bh ? null : new Nh(hh, Bh, bh.tree, bh.offset + Zh, Oh > 0, !!Rh)
              }
              if (bh && xh.push(bh), kh.to > nh) break;
              kh = Vh < hh.length ? hh[Vh++] : null
            }
          if (!Rh) break;
          vh = Rh.toA, Zh = Rh.toA - Rh.toB
        }
        return xh
      }
    }
    class gh {
      startParse(hh, bh, Bh) {
        return "string" == typeof hh && (hh = new Fh(hh)), Bh = Bh ? Bh.length ? Bh.map((hh => new kh(hh.from, hh.to))) : [new kh(0, 0)] : [new kh(0, hh.length)], this.createParse(hh, bh || [], Bh)
      }
      parse(hh, bh, Bh) {
        let xh = this.startParse(hh, bh, Bh);
        for (;;) {
          let hh = xh.advance();
          if (hh) return hh
        }
      }
    }
    class Fh {
      constructor(hh) {
        this.string = hh
      }
      get length() {
        return this.string.length
      }
      chunk(hh) {
        return this.string.slice(hh)
      }
      get lineChunks() {
        return !1
      }
      read(hh, bh) {
        return this.string.slice(hh, bh)
      }
    }
    new Oh({
      perNode: !0
    })
  },
  55284: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Wh,
      e: () => Zh,
      h: () => oh,
      k: () => Ih
    });
    var xh = Bh(55280);
    let Vh = 0;
    class kh {
      constructor(hh, bh, Bh, xh) {
        this.name = hh, this.set = bh, this.base = Bh, this.modified = xh, this.id = Vh++
      }
      toString() {
        let {
          name: hh
        } = this;
        for (let bh of this.modified) bh.name && (hh = `${bh.name}(${hh})`);
        return hh
      }
      static define(hh, bh) {
        let Bh = "string" == typeof hh ? hh : "?";
        if (hh instanceof kh && (bh = hh), null === bh || void 0 === bh ? void 0 : bh.base) throw new Error("Can not derive from a modified tag");
        let xh = new kh(Bh, [], null, []);
        if (xh.set.push(xh), bh)
          for (let Vh of bh.set) xh.set.push(Vh);
        return xh
      }
      static defineModifier(hh) {
        let bh = new vh(hh);
        return hh => hh.modified.indexOf(bh) > -1 ? hh : vh.get(hh.base || hh, hh.modified.concat(bh).sort(((hh, bh) => hh.id - bh.id)))
      }
    }
    let Oh = 0;
    class vh {
      constructor(hh) {
        this.name = hh, this.instances = [], this.id = Oh++
      }
      static get(hh, bh) {
        if (!bh.length) return hh;
        let Bh = bh[0].instances.find((Bh => {
          return Bh.base == hh && (xh = bh, Vh = Bh.modified, xh.length == Vh.length && xh.every(((hh, bh) => hh == Vh[bh])));
          var xh, Vh
        }));
        if (Bh) return Bh;
        let xh = [],
          Vh = new kh(hh.name, xh, hh, bh);
        for (let kh of bh) kh.instances.push(Vh);
        let Oh = function(hh) {
          let bh = [
            []
          ];
          for (let Bh = 0; Bh < hh.length; Bh++)
            for (let xh = 0, Vh = bh.length; xh < Vh; xh++) bh.push(bh[xh].concat(hh[Bh]));
          return bh.sort(((hh, bh) => bh.length - hh.length))
        }(bh);
        for (let kh of hh.set)
          if (!kh.modified.length)
            for (let hh of Oh) xh.push(vh.get(kh, hh));
        return Vh
      }
    }

    function Zh(hh) {
      let bh = Object.create(null);
      for (let Bh in hh) {
        let xh = hh[Bh];
        Array.isArray(xh) || (xh = [xh]);
        for (let hh of Bh.split(" "))
          if (hh) {
            let Bh = [],
              Vh = 2,
              kh = hh;
            for (let bh = 0;;) {
              if ("..." == kh && bh > 0 && bh + 3 == hh.length) {
                Vh = 1;
                break
              }
              let xh = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(kh);
              if (!xh) throw new RangeError("Invalid path: " + hh);
              if (Bh.push("*" == xh[0] ? "" : '"' == xh[0][0] ? JSON.parse(xh[0]) : xh[0]), bh += xh[0].length, bh == hh.length) break;
              let Oh = hh[bh++];
              if (bh == hh.length && "!" == Oh) {
                Vh = 0;
                break
              }
              if ("/" != Oh) throw new RangeError("Invalid path: " + hh);
              kh = hh.slice(bh)
            }
            let Oh = Bh.length - 1,
              vh = Bh[Oh];
            if (!vh) throw new RangeError("Invalid path: " + hh);
            let Zh = new nh(xh, Vh, Oh > 0 ? Bh.slice(0, Oh) : null);
            bh[vh] = Zh.sort(bh[vh])
          }
      }
      return Rh.add(bh)
    }
    const Rh = new xh.e({
      combine(hh, bh) {
        let Bh, xh, Vh;
        for (; hh || bh;) {
          if (!hh || bh && hh.depth >= bh.depth ? (Vh = bh, bh = bh.next) : (Vh = hh, hh = hh.next), Bh && Bh.mode == Vh.mode && !Vh.context && !Bh.context) continue;
          let kh = new nh(Vh.tags, Vh.mode, Vh.context);
          Bh ? Bh.next = kh : xh = kh, Bh = kh
        }
        return xh
      }
    });
    class nh {
      constructor(hh, bh, Bh, xh) {
        this.tags = hh, this.mode = bh, this.context = Bh, this.next = xh
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(hh) {
        return !hh || hh.depth < this.depth ? (this.next = hh, this) : (hh.next = this.sort(hh.next), hh)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function oh(hh, bh) {
      let Bh = Object.create(null);
      for (let kh of hh)
        if (Array.isArray(kh.tag))
          for (let hh of kh.tag) Bh[hh.id] = kh.class;
        else Bh[kh.tag.id] = kh.class;
      let {
        scope: xh,
        all: Vh = null
      } = bh || {};
      return {
        style: hh => {
          let bh = Vh;
          for (let xh of hh)
            for (let hh of xh.set) {
              let xh = Bh[hh.id];
              if (xh) {
                bh = bh ? bh + " " + xh : xh;
                break
              }
            }
          return bh
        },
        scope: xh
      }
    }

    function Wh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : hh.length,
        kh = new Th(xh, Array.isArray(bh) ? bh : [bh], Bh);
      kh.highlightRange(hh.cursor(), xh, Vh, "", kh.highlighters), kh.flush(Vh)
    }
    nh.empty = new nh([], 2, null);
    class Th {
      constructor(hh, bh, Bh) {
        this.at = hh, this.highlighters = bh, this.span = Bh, this.class = ""
      }
      startSpan(hh, bh) {
        bh != this.class && (this.flush(hh), hh > this.at && (this.at = hh), this.class = bh)
      }
      flush(hh) {
        hh > this.at && this.class && this.span(this.at, hh, this.class)
      }
      highlightRange(hh, bh, Bh, Vh, kh) {
        let {
          type: Oh,
          from: vh,
          to: Zh
        } = hh;
        if (vh >= Bh || Zh <= bh) return;
        Oh.isTop && (kh = this.highlighters.filter((hh => !hh.scope || hh.scope(Oh))));
        let oh = Vh,
          Wh = function(hh) {
            let bh = hh.type.prop(Rh);
            for (; bh && bh.context && !hh.matchContext(bh.context);) bh = bh.next;
            return bh || null
          }(hh) || nh.empty,
          Th = function(hh, bh) {
            let Bh = null;
            for (let xh of hh) {
              let hh = xh.style(bh);
              hh && (Bh = Bh ? Bh + " " + hh : hh)
            }
            return Bh
          }(kh, Wh.tags);
        if (Th && (oh && (oh += " "), oh += Th, 1 == Wh.mode && (Vh += (Vh ? " " : "") + Th)), this.startSpan(Math.max(bh, vh), oh), Wh.opaque) return;
        let Hh = hh.tree && hh.tree.prop(xh.e.mounted);
        if (Hh && Hh.overlay) {
          let xh = hh.node.enter(Hh.overlay[0].from + vh, 1),
            Oh = this.highlighters.filter((hh => !hh.scope || hh.scope(Hh.tree.type))),
            Rh = hh.firstChild();
          for (let nh = 0, Wh = vh;; nh++) {
            let Th = nh < Hh.overlay.length ? Hh.overlay[nh] : null,
              th = Th ? Th.from + vh : Zh,
              fh = Math.max(bh, Wh),
              Xh = Math.min(Bh, th);
            if (fh < Xh && Rh)
              for (; hh.from < Xh && (this.highlightRange(hh, fh, Xh, Vh, kh), this.startSpan(Math.min(Xh, hh.to), oh), !(hh.to >= th) && hh.nextSibling()););
            if (!Th || th > Bh) break;
            Wh = Th.to + vh, Wh > bh && (this.highlightRange(xh.cursor(), Math.max(bh, Th.from + vh), Math.min(Bh, Wh), "", Oh), this.startSpan(Math.min(Bh, Wh), oh))
          }
          Rh && hh.parent()
        } else if (hh.firstChild()) {
          Hh && (Vh = "");
          do {
            if (!(hh.to <= bh)) {
              if (hh.from >= Bh) break;
              this.highlightRange(hh, bh, Bh, Vh, kh), this.startSpan(Math.min(Bh, hh.to), oh)
            }
          } while (hh.nextSibling());
          hh.parent()
        }
      }
    }
    const Hh = kh.define,
      th = Hh(),
      fh = Hh(),
      Xh = Hh(fh),
      Kh = Hh(fh),
      mh = Hh(),
      wh = Hh(mh),
      lh = Hh(mh),
      Ch = Hh(),
      ih = Hh(Ch),
      Yh = Hh(),
      Qh = Hh(),
      Lh = Hh(),
      ph = Hh(Lh),
      dh = Hh(),
      Ih = {
        comment: th,
        lineComment: Hh(th),
        blockComment: Hh(th),
        docComment: Hh(th),
        name: fh,
        variableName: Hh(fh),
        typeName: Xh,
        tagName: Hh(Xh),
        propertyName: Kh,
        attributeName: Hh(Kh),
        className: Hh(fh),
        labelName: Hh(fh),
        namespace: Hh(fh),
        macroName: Hh(fh),
        literal: mh,
        string: wh,
        docString: Hh(wh),
        character: Hh(wh),
        attributeValue: Hh(wh),
        number: lh,
        integer: Hh(lh),
        float: Hh(lh),
        bool: Hh(mh),
        regexp: Hh(mh),
        escape: Hh(mh),
        color: Hh(mh),
        url: Hh(mh),
        keyword: Yh,
        self: Hh(Yh),
        null: Hh(Yh),
        atom: Hh(Yh),
        unit: Hh(Yh),
        modifier: Hh(Yh),
        operatorKeyword: Hh(Yh),
        controlKeyword: Hh(Yh),
        definitionKeyword: Hh(Yh),
        moduleKeyword: Hh(Yh),
        operator: Qh,
        derefOperator: Hh(Qh),
        arithmeticOperator: Hh(Qh),
        logicOperator: Hh(Qh),
        bitwiseOperator: Hh(Qh),
        compareOperator: Hh(Qh),
        updateOperator: Hh(Qh),
        definitionOperator: Hh(Qh),
        typeOperator: Hh(Qh),
        controlOperator: Hh(Qh),
        punctuation: Lh,
        separator: Hh(Lh),
        bracket: ph,
        angleBracket: Hh(ph),
        squareBracket: Hh(ph),
        paren: Hh(ph),
        brace: Hh(ph),
        content: Ch,
        heading: ih,
        heading1: Hh(ih),
        heading2: Hh(ih),
        heading3: Hh(ih),
        heading4: Hh(ih),
        heading5: Hh(ih),
        heading6: Hh(ih),
        contentSeparator: Hh(Ch),
        list: Hh(Ch),
        quote: Hh(Ch),
        emphasis: Hh(Ch),
        strong: Hh(Ch),
        link: Hh(Ch),
        monospace: Hh(Ch),
        strikethrough: Hh(Ch),
        inserted: Hh(),
        deleted: Hh(),
        changed: Hh(),
        invalid: Hh(),
        meta: dh,
        documentMeta: Hh(dh),
        annotation: Hh(dh),
        processingInstruction: Hh(dh),
        definition: kh.defineModifier("definition"),
        constant: kh.defineModifier("constant"),
        function: kh.defineModifier("function"),
        standard: kh.defineModifier("standard"),
        local: kh.defineModifier("local"),
        special: kh.defineModifier("special")
      };
    for (let Jh in Ih) {
      let hh = Ih[Jh];
      hh instanceof kh && (hh.name = Jh)
    }
    oh([{
      tag: Ih.link,
      class: "tok-link"
    }, {
      tag: Ih.heading,
      class: "tok-heading"
    }, {
      tag: Ih.emphasis,
      class: "tok-emphasis"
    }, {
      tag: Ih.strong,
      class: "tok-strong"
    }, {
      tag: Ih.keyword,
      class: "tok-keyword"
    }, {
      tag: Ih.atom,
      class: "tok-atom"
    }, {
      tag: Ih.bool,
      class: "tok-bool"
    }, {
      tag: Ih.url,
      class: "tok-url"
    }, {
      tag: Ih.labelName,
      class: "tok-labelName"
    }, {
      tag: Ih.inserted,
      class: "tok-inserted"
    }, {
      tag: Ih.deleted,
      class: "tok-deleted"
    }, {
      tag: Ih.literal,
      class: "tok-literal"
    }, {
      tag: Ih.string,
      class: "tok-string"
    }, {
      tag: Ih.number,
      class: "tok-number"
    }, {
      tag: [Ih.regexp, Ih.escape, Ih.special(Ih.string)],
      class: "tok-string2"
    }, {
      tag: Ih.variableName,
      class: "tok-variableName"
    }, {
      tag: Ih.local(Ih.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: Ih.definition(Ih.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: Ih.special(Ih.variableName),
      class: "tok-variableName2"
    }, {
      tag: Ih.definition(Ih.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: Ih.typeName,
      class: "tok-typeName"
    }, {
      tag: Ih.namespace,
      class: "tok-namespace"
    }, {
      tag: Ih.className,
      class: "tok-className"
    }, {
      tag: Ih.macroName,
      class: "tok-macroName"
    }, {
      tag: Ih.propertyName,
      class: "tok-propertyName"
    }, {
      tag: Ih.operator,
      class: "tok-operator"
    }, {
      tag: Ih.comment,
      class: "tok-comment"
    }, {
      tag: Ih.meta,
      class: "tok-meta"
    }, {
      tag: Ih.invalid,
      class: "tok-invalid"
    }, {
      tag: Ih.punctuation,
      class: "tok-punctuation"
    }])
  },
  55290: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh.j,
      h: () => Oh.q,
      k: () => Oh.z,
      n: () => Oh.B,
      r: () => vh.r,
      u: () => iB,
      v: () => vh.S,
      z: () => vh.ob
    });
    var xh = Bh(1831),
      Vh = Bh(1826),
      kh = Bh(52),
      Oh = Bh(55245),
      vh = Bh(55253),
      Zh = Bh(55272),
      Rh = Bh(55280);

    function nh(hh, bh) {
      return Bh => {
        let {
          state: xh,
          dispatch: Vh
        } = Bh;
        if (xh.readOnly) return !1;
        let kh = hh(bh, xh);
        return !!kh && (Vh(xh.update(kh)), !0)
      }
    }
    const oh = nh(Xh, 0),
      Wh = nh(fh, 0),
      Th = nh(((hh, bh) => fh(hh, bh, function(hh) {
        let bh = [];
        for (let Bh of hh.selection.eW) {
          let xh = hh.doc.lineAt(Bh.from),
            Vh = Bh.to <= xh.to ? xh : hh.doc.lineAt(Bh.to);
          Vh.from > xh.from && Vh.from == Bh.to && (Vh = Bh.to == xh.to + 1 ? xh : hh.doc.lineAt(Bh.to - 1));
          let kh = bh.length - 1;
          kh >= 0 && bh[kh].to > xh.from ? bh[kh].to = Vh.to : bh.push({
            from: xh.from + /^\s*/.exec(xh.text)[0].length,
            to: Vh.to
          })
        }
        return bh
      }(bh))), 0);

    function Hh(hh, bh) {
      let Bh = hh.languageDataAt("commentTokens", bh, 1);
      return Bh.length ? Bh[0] : {}
    }
    const th = 50;

    function fh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh.selection.eW,
        xh = Bh.map((hh => Hh(bh, hh.from).block));
      if (!xh.every((hh => hh))) return null;
      let Vh = Bh.map(((hh, Bh) => function(hh, bh, Bh, xh) {
        let Vh, kh, {
            open: Oh,
            close: vh
          } = bh,
          Zh = hh.sliceDoc(Bh - th, Bh),
          Rh = hh.sliceDoc(xh, xh + th),
          nh = /\s*$/.exec(Zh)[0].length,
          oh = /^\s*/.exec(Rh)[0].length,
          Wh = Zh.length - nh;
        if (Zh.slice(Wh - Oh.length, Wh) == Oh && Rh.slice(oh, oh + vh.length) == vh) return {
          open: {
            pos: Bh - nh,
            margin: nh && 1
          },
          close: {
            pos: xh + oh,
            margin: oh && 1
          }
        };
        xh - Bh <= 2 * th ? Vh = kh = hh.sliceDoc(Bh, xh) : (Vh = hh.sliceDoc(Bh, Bh + th), kh = hh.sliceDoc(xh - th, xh));
        let Th = /^\s*/.exec(Vh)[0].length,
          Hh = /\s*$/.exec(kh)[0].length,
          fh = kh.length - Hh - vh.length;
        return Vh.slice(Th, Th + Oh.length) == Oh && kh.slice(fh, fh + vh.length) == vh ? {
          open: {
            pos: Bh + Th + Oh.length,
            margin: /\s/.test(Vh.charAt(Th + Oh.length)) ? 1 : 0
          },
          close: {
            pos: xh - Hh - vh.length,
            margin: /\s/.test(kh.charAt(fh - 1)) ? 1 : 0
          }
        } : null
      }(bh, xh[Bh], hh.from, hh.to)));
      if (2 != hh && !Vh.every((hh => hh))) return {
        changes: bh.changes(Bh.map(((hh, bh) => Vh[bh] ? [] : [{
          from: hh.from,
          insert: xh[bh].open + " "
        }, {
          from: hh.to,
          insert: " " + xh[bh].close
        }])))
      };
      if (1 != hh && Vh.some((hh => hh))) {
        let hh = [];
        for (let bh, Bh = 0; Bh < Vh.length; Bh++)
          if (bh = Vh[Bh]) {
            let Vh = xh[Bh],
              {
                open: kh,
                close: Oh
              } = bh;
            hh.push({
              from: kh.pos - Vh.open.length,
              to: kh.pos + kh.margin
            }, {
              from: Oh.pos - Oh.margin,
              to: Oh.pos + Vh.close.length
            })
          } return {
          changes: hh
        }
      }
      return null
    }

    function Xh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh.selection.eW,
        xh = [],
        Vh = -1;
      hh: for (let {
          from: kh,
          to: Oh
        }
        of Bh) {
        let hh, Bh = xh.length,
          vh = 1e9;
        for (let Zh = kh; Zh <= Oh;) {
          let Bh = bh.doc.lineAt(Zh);
          if (void 0 == hh && (hh = Hh(bh, Bh.from).line, !hh)) continue hh;
          if (Bh.from > Vh && (kh == Oh || Oh > Bh.from)) {
            Vh = Bh.from;
            let bh = /^\s*/.exec(Bh.text)[0].length,
              kh = bh == Bh.length,
              Oh = Bh.text.slice(bh, bh + hh.length) == hh ? bh : -1;
            bh < Bh.text.length && bh < vh && (vh = bh), xh.push({
              line: Bh,
              comment: Oh,
              token: hh,
              indent: bh,
              empty: kh,
              single: !1
            })
          }
          Zh = Bh.to + 1
        }
        if (vh < 1e9)
          for (let bh = Bh; bh < xh.length; bh++) xh[bh].indent < xh[bh].line.text.length && (xh[bh].indent = vh);
        xh.length == Bh + 1 && (xh[Bh].single = !0)
      }
      if (2 != hh && xh.some((hh => hh.comment < 0 && (!hh.empty || hh.single)))) {
        let hh = [];
        for (let {
            line: bh,
            token: Vh,
            indent: kh,
            empty: Oh,
            single: vh
          }
          of xh) !vh && Oh || hh.push({
          from: bh.from + kh,
          insert: Vh + " "
        });
        let Bh = bh.changes(hh);
        return {
          changes: Bh,
          selection: bh.selection.map(Bh, 1)
        }
      }
      if (1 != hh && xh.some((hh => hh.comment >= 0))) {
        let hh = [];
        for (let {
            line: bh,
            comment: Bh,
            token: Vh
          }
          of xh)
          if (Bh >= 0) {
            let xh = bh.from + Bh,
              kh = xh + Vh.length;
            " " == bh.text[kh - bh.from] && kh++, hh.push({
              from: xh,
              to: kh
            })
          } return {
          changes: hh
        }
      }
      return null
    }
    const Kh = Oh.e.define(),
      mh = Oh.e.define(),
      wh = Oh.m.define(),
      lh = Oh.m.define({
        combine: hh => (0, Oh.N)(hh, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (hh, bh) => bh
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (hh, bh) => (Bh, xh) => hh(Bh, xh) || bh(Bh, xh)
        })
      }),
      Ch = Oh.B.define({
        create: () => zh.empty,
        update(hh, bh) {
          let Bh = bh.state.facet(lh),
            xh = bh.annotation(Kh);
          if (xh) {
            let Vh = dh.fromTransaction(bh, xh.selection),
              kh = xh.side,
              Oh = 0 == kh ? hh.undone : hh.done;
            return Oh = Vh ? Ih(Oh, Oh.length, Bh.minDepth, Vh) : Nh(Oh, bh.startState.selection), new zh(0 == kh ? xh.rest : Oh, 0 == kh ? Oh : xh.rest)
          }
          let Vh = bh.annotation(mh);
          if ("full" != Vh && "before" != Vh || (hh = hh.isolate()), !1 === bh.annotation(Oh.F.addToHistory)) return bh.changes.empty ? hh : hh.addMapping(bh.changes.desc);
          let kh = dh.fromTransaction(bh),
            vh = bh.annotation(Oh.F.time),
            Zh = bh.annotation(Oh.F.userEvent);
          return kh ? hh = hh.addChanges(kh, vh, Zh, Bh, bh) : bh.selection && (hh = hh.addSelection(bh.startState.selection, vh, Zh, Bh.newGroupDelay)), "full" != Vh && "after" != Vh || (hh = hh.isolate()), hh
        },
        toJSON: hh => ({
          done: hh.done.map((hh => hh.toJSON())),
          undone: hh.undone.map((hh => hh.toJSON()))
        }),
        fromJSON: hh => new zh(hh.done.map(dh.fromJSON), hh.undone.map(dh.fromJSON))
      });

    function ih(hh, bh) {
      return function(Bh) {
        let {
          state: xh,
          dispatch: Vh
        } = Bh;
        if (!bh && xh.readOnly) return !1;
        let kh = xh.field(Ch, !1);
        if (!kh) return !1;
        let Oh = kh.pop(hh, xh, bh);
        return !!Oh && (Vh(Oh), !0)
      }
    }
    const Yh = ih(0, !1),
      Qh = ih(1, !1),
      Lh = ih(0, !0),
      ph = ih(1, !0);
    class dh {
      constructor(hh, bh, Bh, xh, Vh) {
        this.changes = hh, this.effects = bh, this.mapped = Bh, this.startSelection = xh, this.selectionsAfter = Vh
      }
      setSelAfter(hh) {
        return new dh(this.changes, this.effects, this.mapped, this.startSelection, hh)
      }
      toJSON() {
        var hh, bh, Bh;
        return {
          changes: null === (hh = this.changes) || void 0 === hh ? void 0 : hh.toJSON(),
          mapped: null === (bh = this.mapped) || void 0 === bh ? void 0 : bh.toJSON(),
          startSelection: null === (Bh = this.startSelection) || void 0 === Bh ? void 0 : Bh.toJSON(),
          selectionsAfter: this.selectionsAfter.map((hh => hh.toJSON()))
        }
      }
      static fromJSON(hh) {
        return new dh(hh.changes && Oh.ChangeSet.fromJSON(hh.changes), [], hh.mapped && Oh.f.fromJSON(hh.mapped), hh.startSelection && Oh.j.fromJSON(hh.startSelection), hh.selectionsAfter.map(Oh.j.fromJSON))
      }
      static fromTransaction(hh, bh) {
        let Bh = Sh;
        for (let xh of hh.startState.facet(wh)) {
          let bh = xh(hh);
          bh.length && (Bh = Bh.concat(bh))
        }
        return !Bh.length && hh.changes.empty ? null : new dh(hh.changes.invert(hh.startState.doc), Bh, void 0, bh || hh.startState.selection, Sh)
      }
      static selection(hh) {
        return new dh(void 0, Sh, void 0, void 0, hh)
      }
    }

    function Ih(hh, bh, Bh, xh) {
      let Vh = bh + 1 > Bh + 20 ? bh - Bh - 1 : 0,
        kh = hh.slice(Vh, bh);
      return kh.push(xh), kh
    }

    function Jh(hh, bh) {
      return hh.length ? bh.length ? hh.concat(bh) : hh : bh
    }
    const Sh = [],
      ah = 200;

    function Nh(hh, bh) {
      if (hh.length) {
        let Bh = hh[hh.length - 1],
          xh = Bh.selectionsAfter.slice(Math.max(0, Bh.selectionsAfter.length - ah));
        return xh.length && xh[xh.length - 1].eq(bh) ? hh : (xh.push(bh), Ih(hh, hh.length - 1, 1e9, Bh.setSelAfter(xh)))
      }
      return [dh.selection([bh])]
    }

    function gh(hh) {
      let bh = hh[hh.length - 1],
        Bh = hh.slice();
      return Bh[hh.length - 1] = bh.setSelAfter(bh.selectionsAfter.slice(0, bh.selectionsAfter.length - 1)), Bh
    }

    function Fh(hh, bh) {
      if (!hh.length) return hh;
      let Bh = hh.length,
        xh = Sh;
      for (; Bh;) {
        let Vh = sh(hh[Bh - 1], bh, xh);
        if (Vh.changes && !Vh.changes.empty || Vh.effects.length) {
          let bh = hh.slice(0, Bh);
          return bh[Bh - 1] = Vh, bh
        }
        bh = Vh.mapped, Bh--, xh = Vh.selectionsAfter
      }
      return xh.length ? [dh.selection(xh)] : Sh
    }

    function sh(hh, bh, Bh) {
      let xh = Jh(hh.selectionsAfter.length ? hh.selectionsAfter.map((hh => hh.map(bh))) : Sh, Bh);
      if (!hh.changes) return dh.selection(xh);
      let Vh = hh.changes.map(bh),
        kh = bh.mapDesc(hh.changes, !0),
        vh = hh.mapped ? hh.mapped.composeDesc(kh) : kh;
      return new dh(Vh, Oh.z.mapEffects(hh.effects, bh), vh, hh.startSelection.map(kh), xh)
    }
    const qh = /^(input\.type|delete)($|\.)/;
    class zh {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = hh, this.undone = bh, this.prevTime = Bh, this.prevUserEvent = xh
      }
      isolate() {
        return this.prevTime ? new zh(this.done, this.undone) : this
      }
      addChanges(hh, bh, Bh, xh, Vh) {
        let kh = this.done,
          vh = kh[kh.length - 1];
        return kh = vh && vh.changes && !vh.changes.empty && hh.changes && (!Bh || qh.test(Bh)) && (!vh.selectionsAfter.length && bh - this.prevTime < xh.newGroupDelay && xh.joinToEvent(Vh, function(hh, bh) {
          let Bh = [],
            xh = !1;
          return hh.iterChangedRanges(((hh, bh) => Bh.push(hh, bh))), bh.iterChangedRanges(((hh, bh, Vh, kh) => {
            for (let Oh = 0; Oh < Bh.length;) {
              let hh = Bh[Oh++],
                bh = Bh[Oh++];
              kh >= hh && Vh <= bh && (xh = !0)
            }
          })), xh
        }(vh.changes, hh.changes)) || "input.type.compose" == Bh) ? Ih(kh, kh.length - 1, xh.minDepth, new dh(hh.changes.compose(vh.changes), Jh(Oh.z.mapEffects(hh.effects, vh.changes), vh.effects), vh.mapped, vh.startSelection, Sh)) : Ih(kh, kh.length, xh.minDepth, hh), new zh(kh, Sh, bh, Bh)
      }
      addSelection(hh, bh, Bh, xh) {
        let Vh = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Sh;
        return Vh.length > 0 && bh - this.prevTime < xh && Bh == this.prevUserEvent && Bh && /^select($|\.)/.test(Bh) && (kh = Vh[Vh.length - 1], Oh = hh, kh.eW.length == Oh.eW.length && 0 === kh.eW.filter(((hh, bh) => hh.empty != Oh.eW[bh].empty)).length) ? this : new zh(Nh(this.done, hh), this.undone, bh, Bh);
        var kh, Oh
      }
      addMapping(hh) {
        return new zh(Fh(this.done, hh), Fh(this.undone, hh), this.prevTime, this.prevUserEvent)
      }
      pop(hh, bh, Bh) {
        let xh = 0 == hh ? this.done : this.undone;
        if (0 == xh.length) return null;
        let Vh = xh[xh.length - 1],
          kh = Vh.selectionsAfter[0] || (Vh.startSelection ? Vh.startSelection.map(Vh.changes.invertedDesc, 1) : bh.selection);
        if (Bh && Vh.selectionsAfter.length) return bh.update({
          selection: Vh.selectionsAfter[Vh.selectionsAfter.length - 1],
          annotations: Kh.of({
            side: hh,
            rest: gh(xh),
            selection: kh
          }),
          userEvent: 0 == hh ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (Vh.changes) {
          let Bh = 1 == xh.length ? Sh : xh.slice(0, xh.length - 1);
          return Vh.mapped && (Bh = Fh(Bh, Vh.mapped)), bh.update({
            changes: Vh.changes,
            selection: Vh.startSelection,
            effects: Vh.effects,
            annotations: Kh.of({
              side: hh,
              rest: Bh,
              selection: kh
            }),
            filter: !1,
            userEvent: 0 == hh ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    zh.empty = new zh(Sh, Sh);
    const ch = [{
      key: "Mod-z",
      run: Yh,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: Qh,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: Qh,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: Lh,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: ph,
      preventDefault: !0
    }];

    function Dh(hh, bh) {
      return Oh.j.create(hh.eW.map(bh), hh.mainIndex)
    }

    function jh(hh, bh) {
      return hh.update({
        selection: bh,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function eh(hh, bh) {
      let {
        state: Bh,
        dispatch: xh
      } = hh, Vh = Dh(Bh.selection, bh);
      return !Vh.eq(Bh.selection, !0) && (xh(jh(Bh, Vh)), !0)
    }

    function Gh(hh, bh) {
      return Oh.j.cursor(bh ? hh.to : hh.from)
    }

    function yh(hh, bh) {
      return eh(hh, (Bh => Bh.empty ? hh.moveByChar(Bh, bh) : Gh(Bh, bh)))
    }

    function Ph(hh) {
      return hh.textDirectionAt(hh.state.selection.main.head) == vh.h.LTR
    }
    const rh = hh => yh(hh, !Ph(hh)),
      Uh = hh => yh(hh, Ph(hh));

    function Ah(hh, bh) {
      return eh(hh, (Bh => Bh.empty ? hh.moveByGroup(Bh, bh) : Gh(Bh, bh)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function Mh(hh, bh, Bh) {
      if (bh.type.prop(Bh)) return !0;
      let xh = bh.to - bh.from;
      return xh && (xh > 2 || /[^\s,.;:]/.test(hh.sliceDoc(bh.from, bh.to))) || bh.firstChild
    }

    function Eh(hh, bh, Bh) {
      let xh, Vh, kh = (0, Zh.qb)(hh).resolveInner(bh.head),
        vh = Bh ? Rh.e.closedBy : Rh.e.openedBy;
      for (let Oh = bh.head;;) {
        let bh = Bh ? kh.childAfter(Oh) : kh.childBefore(Oh);
        if (!bh) break;
        Mh(hh, bh, vh) ? kh = bh : Oh = Bh ? bh.to : bh.from
      }
      return Vh = kh.type.prop(vh) && (xh = Bh ? (0, Zh.bb)(hh, kh.from, 1) : (0, Zh.bb)(hh, kh.to, -1)) && xh.matched ? Bh ? xh.end.to : xh.end.from : Bh ? kh.to : kh.from, Oh.j.cursor(Vh, Bh ? -1 : 1)
    }

    function uh(hh, bh) {
      return eh(hh, (Bh => {
        if (!Bh.empty) return Gh(Bh, bh);
        let xh = hh.moveVertically(Bh, bh);
        return xh.head != Bh.head ? xh : hh.moveToLineBoundary(Bh, bh)
      }))
    }
    const hb = hh => uh(hh, !1),
      bb = hh => uh(hh, !0);

    function Bb(hh) {
      let bh, Bh = hh.scrollDOM.clientHeight < hh.scrollDOM.scrollHeight - 2,
        xh = 0,
        Vh = 0;
      if (Bh) {
        for (let bh of hh.state.facet(vh.j.scrollMargins)) {
          let Bh = bh(hh);
          (null === Bh || void 0 === Bh ? void 0 : Bh.top) && (xh = Math.max(null === Bh || void 0 === Bh ? void 0 : Bh.top, xh)), (null === Bh || void 0 === Bh ? void 0 : Bh.bottom) && (Vh = Math.max(null === Bh || void 0 === Bh ? void 0 : Bh.bottom, Vh))
        }
        bh = hh.scrollDOM.clientHeight - xh - Vh
      } else bh = (hh.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: xh,
        marginBottom: Vh,
        selfScroll: Bh,
        height: Math.max(hh.defaultLineHeight, bh - 5)
      }
    }

    function xb(hh, bh) {
      let Bh, xh = Bb(hh),
        {
          state: Vh
        } = hh,
        kh = Dh(Vh.selection, (Bh => Bh.empty ? hh.moveVertically(Bh, bh, xh.height) : Gh(Bh, bh)));
      if (kh.eq(Vh.selection)) return !1;
      if (xh.selfScroll) {
        let bh = hh.coordsAtPos(Vh.selection.main.head),
          Oh = hh.scrollDOM.getBoundingClientRect(),
          Zh = Oh.top + xh.marginTop,
          Rh = Oh.bottom - xh.marginBottom;
        bh && bh.top > Zh && bh.bottom < Rh && (Bh = vh.j.scrollIntoView(kh.main.head, {
          y: "start",
          yMargin: bh.top - Zh
        }))
      }
      return hh.dispatch(jh(Vh, kh), {
        effects: Bh
      }), !0
    }
    const Vb = hh => xb(hh, !1),
      kb = hh => xb(hh, !0);

    function Ob(hh, bh, Bh) {
      let xh = hh.lineBlockAt(bh.head),
        Vh = hh.moveToLineBoundary(bh, Bh);
      if (Vh.head == bh.head && Vh.head != (Bh ? xh.to : xh.from) && (Vh = hh.moveToLineBoundary(bh, Bh, !1)), !Bh && Vh.head == xh.from && xh.length) {
        let Bh = /^\s*/.exec(hh.state.sliceDoc(xh.from, Math.min(xh.from + 100, xh.to)))[0].length;
        Bh && bh.head != xh.from + Bh && (Vh = Oh.j.cursor(xh.from + Bh))
      }
      return Vh
    }

    function vb(hh, bh, Bh) {
      let xh = !1,
        Vh = Dh(hh.selection, (bh => {
          let Vh = (0, Zh.bb)(hh, bh.head, -1) || (0, Zh.bb)(hh, bh.head, 1) || bh.head > 0 && (0, Zh.bb)(hh, bh.head - 1, 1) || bh.head < hh.doc.length && (0, Zh.bb)(hh, bh.head + 1, -1);
          if (!Vh || !Vh.end) return bh;
          xh = !0;
          let kh = Vh.start.from == bh.head ? Vh.end.to : Vh.end.from;
          return Bh ? Oh.j.range(bh.anchor, kh) : Oh.j.cursor(kh)
        }));
      return !!xh && (bh(jh(hh, Vh)), !0)
    }

    function Zb(hh, bh) {
      let Bh = Dh(hh.state.selection, (hh => {
        let Bh = bh(hh);
        return Oh.j.range(hh.anchor, Bh.head, Bh.goalColumn, Bh.bidiLevel || void 0, Bh.assoc)
      }));
      return !Bh.eq(hh.state.selection) && (hh.dispatch(jh(hh.state, Bh)), !0)
    }

    function Rb(hh, bh) {
      return Zb(hh, (Bh => hh.moveByChar(Bh, bh)))
    }
    const nb = hh => Rb(hh, !Ph(hh)),
      ob = hh => Rb(hh, Ph(hh));

    function Wb(hh, bh) {
      return Zb(hh, (Bh => hh.moveByGroup(Bh, bh)))
    }

    function Tb(hh, bh) {
      return Zb(hh, (Bh => hh.moveVertically(Bh, bh)))
    }
    const Hb = hh => Tb(hh, !1),
      tb = hh => Tb(hh, !0);

    function fb(hh, bh) {
      return Zb(hh, (Bh => hh.moveVertically(Bh, bh, Bb(hh).height)))
    }
    const Xb = hh => fb(hh, !1),
      Kb = hh => fb(hh, !0),
      mb = hh => {
        let {
          state: bh,
          dispatch: Bh
        } = hh;
        return Bh(jh(bh, {
          anchor: 0
        })), !0
      },
      wb = hh => {
        let {
          state: bh,
          dispatch: Bh
        } = hh;
        return Bh(jh(bh, {
          anchor: bh.doc.length
        })), !0
      },
      lb = hh => {
        let {
          state: bh,
          dispatch: Bh
        } = hh;
        return Bh(jh(bh, {
          anchor: bh.selection.main.anchor,
          head: 0
        })), !0
      },
      Cb = hh => {
        let {
          state: bh,
          dispatch: Bh
        } = hh;
        return Bh(jh(bh, {
          anchor: bh.selection.main.anchor,
          head: bh.doc.length
        })), !0
      };

    function ib(hh, bh) {
      let {
        state: Bh
      } = hh, xh = Bh.selection, Vh = Bh.selection.eW.slice();
      for (let kh of Bh.selection.eW) {
        let xh = Bh.doc.lineAt(kh.head);
        if (bh ? xh.to < hh.state.doc.length : xh.from > 0)
          for (let Bh = kh;;) {
            let kh = hh.moveVertically(Bh, bh);
            if (kh.head < xh.from || kh.head > xh.to) {
              Vh.some((hh => hh.head == kh.head)) || Vh.push(kh);
              break
            }
            if (kh.head == Bh.head) break;
            Bh = kh
          }
      }
      return Vh.length != xh.eW.length && (hh.dispatch(jh(Bh, Oh.j.create(Vh, Vh.length - 1))), !0)
    }

    function Yb(hh, bh) {
      if (hh.state.readOnly) return !1;
      let Bh = "delete.selection",
        {
          state: xh
        } = hh,
        Vh = xh.changeByRange((xh => {
          let {
            from: Vh,
            to: kh
          } = xh;
          if (Vh == kh) {
            let Oh = bh(xh);
            Oh < Vh ? (Bh = "delete.backward", Oh = Qb(hh, Oh, !1)) : Oh > Vh && (Bh = "delete.forward", Oh = Qb(hh, Oh, !0)), Vh = Math.min(Vh, Oh), kh = Math.max(kh, Oh)
          } else Vh = Qb(hh, Vh, !1), kh = Qb(hh, kh, !0);
          return Vh == kh ? {
            range: xh
          } : {
            changes: {
              from: Vh,
              to: kh
            },
            range: Oh.j.cursor(Vh, Vh < xh.head ? -1 : 1)
          }
        }));
      return !Vh.changes.empty && (hh.dispatch(xh.update(Vh, {
        scrollIntoView: !0,
        userEvent: Bh,
        effects: "delete.selection" == Bh ? vh.j.announce.of(xh.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function Qb(hh, bh, Bh) {
      if (hh instanceof vh.j)
        for (let xh of hh.state.facet(vh.j.atomicRanges).map((bh => bh(hh)))) xh.between(bh, bh, ((hh, xh) => {
          hh < bh && xh > bh && (bh = Bh ? xh : hh)
        }));
      return bh
    }
    const Lb = (hh, bh, Bh) => Yb(hh, (xh => {
        let Vh, kh, vh = xh.from,
          {
            state: Rh
          } = hh,
          nh = Rh.doc.lineAt(vh);
        if (Bh && !bh && vh > nh.from && vh < nh.from + 200 && !/[^ \t]/.test(Vh = nh.text.slice(0, vh - nh.from))) {
          if ("\t" == Vh[Vh.length - 1]) return vh - 1;
          let hh = (0, Oh.Q)(Vh, Rh.tabSize) % (0, Zh.P)(Rh) || (0, Zh.P)(Rh);
          for (let bh = 0; bh < hh && " " == Vh[Vh.length - 1 - bh]; bh++) vh--;
          kh = vh
        } else kh = (0, Oh.T)(nh.text, vh - nh.from, bh, bh) + nh.from, kh == vh && nh.number != (bh ? Rh.doc.lines : 1) ? kh += bh ? 1 : -1 : !bh && /[\ufe00-\ufe0f]/.test(nh.text.slice(kh - nh.from, vh - nh.from)) && (kh = (0, Oh.T)(nh.text, kh - nh.from, !1, !1) + nh.from);
        return kh
      })),
      pb = hh => Lb(hh, !1, !0),
      db = hh => Lb(hh, !0, !1),
      Ib = (hh, bh) => Yb(hh, (Bh => {
        let xh = Bh.head,
          {
            state: Vh
          } = hh,
          kh = Vh.doc.lineAt(xh),
          vh = Vh.charCategorizer(xh);
        for (let hh = null;;) {
          if (xh == (bh ? kh.to : kh.from)) {
            xh == Bh.head && kh.number != (bh ? Vh.doc.lines : 1) && (xh += bh ? 1 : -1);
            break
          }
          let Zh = (0, Oh.T)(kh.text, xh - kh.from, bh) + kh.from,
            Rh = kh.text.slice(Math.min(xh, Zh) - kh.from, Math.max(xh, Zh) - kh.from),
            nh = vh(Rh);
          if (null != hh && nh != hh) break;
          " " == Rh && xh == Bh.head || (hh = nh), xh = Zh
        }
        return xh
      })),
      Jb = hh => Ib(hh, !1);

    function Sb(hh) {
      let bh = [],
        Bh = -1;
      for (let xh of hh.selection.eW) {
        let Vh = hh.doc.lineAt(xh.from),
          kh = hh.doc.lineAt(xh.to);
        if (xh.empty || xh.to != kh.from || (kh = hh.doc.lineAt(xh.to - 1)), Bh >= Vh.number) {
          let hh = bh[bh.length - 1];
          hh.to = kh.to, hh.eW.push(xh)
        } else bh.push({
          from: Vh.from,
          to: kh.to,
          eW: [xh]
        });
        Bh = kh.number + 1
      }
      return bh
    }

    function ab(hh, bh, Bh) {
      if (hh.readOnly) return !1;
      let xh = [],
        Vh = [];
      for (let kh of Sb(hh)) {
        if (Bh ? kh.to == hh.doc.length : 0 == kh.from) continue;
        let bh = hh.doc.lineAt(Bh ? kh.to + 1 : kh.from - 1),
          vh = bh.length + 1;
        if (Bh) {
          xh.push({
            from: kh.to,
            to: bh.to
          }, {
            from: kh.from,
            insert: bh.text + hh.lineBreak
          });
          for (let bh of kh.eW) Vh.push(Oh.j.range(Math.min(hh.doc.length, bh.anchor + vh), Math.min(hh.doc.length, bh.head + vh)))
        } else {
          xh.push({
            from: bh.from,
            to: kh.from
          }, {
            from: kh.to,
            insert: hh.lineBreak + bh.text
          });
          for (let hh of kh.eW) Vh.push(Oh.j.range(hh.anchor - vh, hh.head - vh))
        }
      }
      return !!xh.length && (bh(hh.update({
        changes: xh,
        scrollIntoView: !0,
        selection: Oh.j.create(Vh, hh.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function Nb(hh, bh, Bh) {
      if (hh.readOnly) return !1;
      let xh = [];
      for (let kh of Sb(hh)) Bh ? xh.push({
        from: kh.from,
        insert: hh.doc.slice(kh.from, kh.to) + hh.lineBreak
      }) : xh.push({
        from: kh.to,
        insert: hh.lineBreak + hh.doc.slice(kh.from, kh.to)
      });
      let Vh = hh.changes(xh);
      return bh(hh.update({
        changes: Vh,
        selection: hh.selection.map(Vh, Bh ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const gb = Fb(!1);

    function Fb(hh) {
      return bh => {
        let {
          state: Bh,
          dispatch: xh
        } = bh;
        if (Bh.readOnly) return !1;
        let Vh = Bh.changeByRange((bh => {
          let {
            from: xh,
            to: Vh
          } = bh, kh = Bh.doc.lineAt(xh), vh = !hh && xh == Vh && function(hh, bh) {
            if (/\(\)|\[\]|\{\}/.test(hh.sliceDoc(bh - 1, bh + 1))) return {
              from: bh,
              to: bh
            };
            let Bh, xh = (0, Zh.qb)(hh).resolveInner(bh),
              Vh = xh.childBefore(bh),
              kh = xh.childAfter(bh);
            return Vh && kh && Vh.to <= bh && kh.from >= bh && (Bh = Vh.type.prop(Rh.e.closedBy)) && Bh.indexOf(kh.name) > -1 && hh.doc.lineAt(Vh.to).from == hh.doc.lineAt(kh.from).from && !/\S/.test(hh.sliceDoc(Vh.to, kh.from)) ? {
              from: Vh.to,
              to: kh.from
            } : null
          }(Bh, xh);
          hh && (xh = Vh = (Vh <= kh.to ? kh : Bh.doc.lineAt(Vh)).to);
          let nh = new Zh.i(Bh, {
              simulateBreak: xh,
              simulateDoubleBreak: !!vh
            }),
            oh = (0, Zh.S)(nh, xh);
          for (null == oh && (oh = (0, Oh.Q)(/^\s*/.exec(Bh.doc.lineAt(xh).text)[0], Bh.tabSize)); Vh < kh.to && /\s/.test(kh.text[Vh - kh.from]);) Vh++;
          vh ? ({
            from: xh,
            to: Vh
          } = vh) : xh > kh.from && xh < kh.from + 100 && !/\S/.test(kh.text.slice(0, xh)) && (xh = kh.from);
          let Wh = ["", (0, Zh.$)(Bh, oh)];
          return vh && Wh.push((0, Zh.$)(Bh, nh.lineIndent(kh.from, -1))), {
            changes: {
              from: xh,
              to: Vh,
              insert: Oh.C.of(Wh)
            },
            range: Oh.j.cursor(xh + 1 + Wh[1].length)
          }
        }));
        return xh(Bh.update(Vh, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function sb(hh, bh) {
      let Bh = -1;
      return hh.changeByRange((xh => {
        let Vh = [];
        for (let Oh = xh.from; Oh <= xh.to;) {
          let kh = hh.doc.lineAt(Oh);
          kh.number > Bh && (xh.empty || xh.to > kh.from) && (bh(kh, Vh, xh), Bh = kh.number), Oh = kh.to + 1
        }
        let kh = hh.changes(Vh);
        return {
          changes: Vh,
          range: Oh.j.range(kh.mapPos(xh.anchor, 1), kh.mapPos(xh.head, 1))
        }
      }))
    }
    const qb = hh => {
        let {
          state: bh,
          dispatch: Bh
        } = hh;
        return !bh.readOnly && (Bh(bh.update(sb(bh, ((hh, Bh) => {
          Bh.push({
            from: hh.from,
            insert: bh.facet(Zh.ab)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      zb = hh => {
        let {
          state: bh,
          dispatch: Bh
        } = hh;
        return !bh.readOnly && (Bh(bh.update(sb(bh, ((hh, Bh) => {
          let xh = /^\s*/.exec(hh.text)[0];
          if (!xh) return;
          let Vh = (0, Oh.Q)(xh, bh.tabSize),
            kh = 0,
            vh = (0, Zh.$)(bh, Math.max(0, Vh - (0, Zh.P)(bh)));
          for (; kh < xh.length && kh < vh.length && xh.charCodeAt(kh) == vh.charCodeAt(kh);) kh++;
          Bh.push({
            from: hh.from + kh,
            to: hh.from + xh.length,
            insert: vh.slice(kh)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      cb = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: hh => eh(hh, (bh => Eh(hh.state, bh, !Ph(hh)))),
        shift: hh => Zb(hh, (bh => Eh(hh.state, bh, !Ph(hh))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: hh => eh(hh, (bh => Eh(hh.state, bh, Ph(hh)))),
        shift: hh => Zb(hh, (bh => Eh(hh.state, bh, Ph(hh))))
      }, {
        key: "Alt-ArrowUp",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh;
          return ab(bh, Bh, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh;
          return Nb(bh, Bh, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh;
          return ab(bh, Bh, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh;
          return Nb(bh, Bh, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: hh => ib(hh, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: hh => ib(hh, !0)
      }, {
        key: "Escape",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh, xh = bh.selection, Vh = null;
          return xh.eW.length > 1 ? Vh = Oh.j.create([xh.main]) : xh.main.empty || (Vh = Oh.j.create([Oh.j.cursor(xh.main.head)])), !!Vh && (Bh(jh(bh, Vh)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Fb(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh, xh = Sb(bh).map((hh => {
            let {
              from: Bh,
              to: xh
            } = hh;
            return Oh.j.range(Bh, Math.min(xh + 1, bh.doc.length))
          }));
          return Bh(bh.update({
            selection: Oh.j.create(xh),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh, xh = Dh(bh.selection, (hh => {
            let Bh = (0, Zh.qb)(bh),
              xh = Bh.resolveStack(hh.from, 1);
            if (hh.empty) {
              let bh = Bh.resolveStack(hh.from, -1);
              bh.node.from >= xh.node.from && bh.node.to <= xh.node.to && (xh = bh)
            }
            for (let bh = xh; bh; bh = bh.next) {
              let {
                node: Bh
              } = bh;
              if ((Bh.from < hh.from && Bh.to >= hh.to || Bh.to > hh.to && Bh.from <= hh.from) && bh.next) return Oh.j.range(Bh.to, Bh.from)
            }
            return hh
          }));
          return !xh.eq(bh.selection) && (Bh(jh(bh, xh)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: zb
      }, {
        key: "Mod-]",
        run: qb
      }, {
        key: "Mod-Alt-\\",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh;
          if (bh.readOnly) return !1;
          let xh = Object.create(null),
            Vh = new Zh.i(bh, {
              overrideIndentation: hh => {
                let bh = xh[hh];
                return null == bh ? -1 : bh
              }
            }),
            kh = sb(bh, ((hh, Bh, kh) => {
              let Oh = (0, Zh.S)(Vh, hh.from);
              if (null == Oh) return;
              /\S/.test(hh.text) || (Oh = 0);
              let vh = /^\s*/.exec(hh.text)[0],
                Rh = (0, Zh.$)(bh, Oh);
              (vh != Rh || kh.from < hh.from + vh.length) && (xh[hh.from] = Oh, Bh.push({
                from: hh.from,
                to: hh.from + vh.length,
                insert: Rh
              }))
            }));
          return kh.changes.empty || Bh(bh.update(kh, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: hh => {
          if (hh.state.readOnly) return !1;
          let {
            state: bh
          } = hh, Bh = bh.changes(Sb(bh).map((hh => {
            let {
              from: Bh,
              to: xh
            } = hh;
            return Bh > 0 ? Bh-- : xh < bh.doc.length && xh++, {
              from: Bh,
              to: xh
            }
          }))), xh = Dh(bh.selection, (bh => {
            let Bh;
            if (hh.lineWrapping) {
              let xh = hh.lineBlockAt(bh.head),
                Vh = hh.coordsAtPos(bh.head, bh.assoc || 1);
              Vh && (Bh = xh.bottom + hh.documentTop - Vh.bottom + hh.defaultLineHeight / 2)
            }
            return hh.moveVertically(bh, !0, Bh)
          })).map(Bh);
          return hh.dispatch({
            changes: Bh,
            selection: xh,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh;
          return vb(bh, Bh, !1)
        }
      }, {
        key: "Mod-/",
        run: hh => {
          let {
            state: bh
          } = hh, Bh = bh.doc.lineAt(bh.selection.main.from), xh = Hh(hh.state, Bh.from);
          return xh.line ? oh(hh) : !!xh.block && Th(hh)
        }
      }, {
        key: "Alt-A",
        run: Wh
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: hh => (hh.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: rh,
        shift: nb,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: hh => Ah(hh, !Ph(hh)),
        shift: hh => Wb(hh, !Ph(hh)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: hh => eh(hh, (bh => Ob(hh, bh, !Ph(hh)))),
        shift: hh => Zb(hh, (bh => Ob(hh, bh, !Ph(hh)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: Uh,
        shift: ob,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: hh => Ah(hh, Ph(hh)),
        shift: hh => Wb(hh, Ph(hh)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: hh => eh(hh, (bh => Ob(hh, bh, Ph(hh)))),
        shift: hh => Zb(hh, (bh => Ob(hh, bh, Ph(hh)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: hb,
        shift: Hb,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: mb,
        shift: lb
      }, {
        mac: "Ctrl-ArrowUp",
        run: Vb,
        shift: Xb
      }, {
        key: "ArrowDown",
        run: bb,
        shift: tb,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: wb,
        shift: Cb
      }, {
        mac: "Ctrl-ArrowDown",
        run: kb,
        shift: Kb
      }, {
        key: "PageUp",
        run: Vb,
        shift: Xb
      }, {
        key: "PageDown",
        run: kb,
        shift: Kb
      }, {
        key: "Home",
        run: hh => eh(hh, (bh => Ob(hh, bh, !1))),
        shift: hh => Zb(hh, (bh => Ob(hh, bh, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: mb,
        shift: lb
      }, {
        key: "End",
        run: hh => eh(hh, (bh => Ob(hh, bh, !0))),
        shift: hh => Zb(hh, (bh => Ob(hh, bh, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: wb,
        shift: Cb
      }, {
        key: "Enter",
        run: gb,
        shift: gb
      }, {
        key: "Mod-a",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh;
          return Bh(bh.update({
            selection: {
              anchor: 0,
              head: bh.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: pb,
        shift: pb,
        preventDefault: !0
      }, {
        key: "Delete",
        run: db,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: Jb,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: hh => Ib(hh, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: hh => Yb(hh, (bh => {
          let Bh = hh.moveToLineBoundary(bh, !1).head;
          return bh.head > Bh ? Bh : Math.max(0, bh.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: hh => Yb(hh, (bh => {
          let Bh = hh.moveToLineBoundary(bh, !0).head;
          return bh.head < Bh ? Bh : Math.min(hh.state.doc.length, bh.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: rh,
        shift: nb,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: Uh,
        shift: ob
      }, {
        key: "Ctrl-p",
        run: hb,
        shift: Hb
      }, {
        key: "Ctrl-n",
        run: bb,
        shift: tb
      }, {
        key: "Ctrl-a",
        run: hh => eh(hh, (bh => Oh.j.cursor(hh.lineBlockAt(bh.head).from, 1))),
        shift: hh => Zb(hh, (bh => Oh.j.cursor(hh.lineBlockAt(bh.head).from)))
      }, {
        key: "Ctrl-e",
        run: hh => eh(hh, (bh => Oh.j.cursor(hh.lineBlockAt(bh.head).to, -1))),
        shift: hh => Zb(hh, (bh => Oh.j.cursor(hh.lineBlockAt(bh.head).to)))
      }, {
        key: "Ctrl-d",
        run: db
      }, {
        key: "Ctrl-h",
        run: pb
      }, {
        key: "Ctrl-k",
        run: hh => Yb(hh, (bh => {
          let Bh = hh.lineBlockAt(bh.head).to;
          return bh.head < Bh ? Bh : Math.min(hh.state.doc.length, bh.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: Jb
      }, {
        key: "Ctrl-o",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh;
          if (bh.readOnly) return !1;
          let xh = bh.changeByRange((hh => ({
            changes: {
              from: hh.from,
              to: hh.to,
              insert: Oh.C.of(["", ""])
            },
            range: Oh.j.cursor(hh.from)
          })));
          return Bh(bh.update(xh, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: hh => {
          let {
            state: bh,
            dispatch: Bh
          } = hh;
          if (bh.readOnly) return !1;
          let xh = bh.changeByRange((hh => {
            if (!hh.empty || 0 == hh.from || hh.from == bh.doc.length) return {
              range: hh
            };
            let Bh = hh.from,
              xh = bh.doc.lineAt(Bh),
              Vh = Bh == xh.from ? Bh - 1 : (0, Oh.T)(xh.text, Bh - xh.from, !1) + xh.from,
              kh = Bh == xh.to ? Bh + 1 : (0, Oh.T)(xh.text, Bh - xh.from, !0) + xh.from;
            return {
              changes: {
                from: Vh,
                to: kh,
                insert: bh.doc.slice(Bh, kh).append(bh.doc.slice(Vh, Bh))
              },
              range: Oh.j.cursor(kh)
            }
          }));
          return !xh.changes.empty && (Bh(bh.update(xh, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: kb
      }].map((hh => ({
        mac: hh.key,
        run: hh.run,
        shift: hh.shift
      }))))),
      Db = {
        key: "Tab",
        run: qb,
        shift: zb
      };
    var jb = Bh(55293),
      eb = Bh(55242),
      Gb = Bh(55297),
      yb = function(hh) {
        void 0 === hh && (hh = {});
        var {
          crosshairCursor: bh = !1
        } = hh, Bh = [];
        !1 !== hh.closeBracketsKeymap && (Bh = Bh.concat(eb.c)), !1 !== hh.defaultKeymap && (Bh = Bh.concat(cb)), !1 !== hh.searchKeymap && (Bh = Bh.concat(jb.h)), !1 !== hh.historyKeymap && (Bh = Bh.concat(ch)), !1 !== hh.foldKeymap && (Bh = Bh.concat(Zh.I)), !1 !== hh.completionKeymap && (Bh = Bh.concat(eb.k)), !1 !== hh.lintKeymap && (Bh = Bh.concat(Gb.c));
        var xh = [];
        return !1 !== hh.lineNumbers && xh.push((0, vh.W)()), !1 !== hh.highlightActiveLineGutter && xh.push((0, vh.K)()), !1 !== hh.highlightSpecialChars && xh.push((0, vh.R)()), !1 !== hh.history && xh.push(function() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [Ch, lh.of(hh), vh.j.domEventHandlers({
            beforeinput(hh, bh) {
              let Bh = "historyUndo" == hh.inputType ? Yh : "historyRedo" == hh.inputType ? Qh : null;
              return !!Bh && (hh.preventDefault(), Bh(bh))
            }
          })]
        }()), !1 !== hh.foldGutter && xh.push((0, Zh.A)()), !1 !== hh.drawSelection && xh.push((0, vh.y)()), !1 !== hh.dropCursor && xh.push((0, vh.A)()), !1 !== hh.allowMultipleSelections && xh.push(Oh.k.allowMultipleSelections.of(!0)), !1 !== hh.indentOnInput && xh.push((0, Zh.X)()), !1 !== hh.syntaxHighlighting && xh.push((0, Zh.ib)(Zh.r, {
          fallback: !0
        })), !1 !== hh.bracketMatching && xh.push((0, Zh.o)()), !1 !== hh.closeBrackets && xh.push((0, eb.e)()), !1 !== hh.autocompletion && xh.push((0, eb.b)()), !1 !== hh.rectangularSelection && xh.push((0, vh.bb)()), !1 !== bh && xh.push((0, vh.v)()), !1 !== hh.highlightActiveLine && xh.push((0, vh.O)()), !1 !== hh.highlightSelectionMatches && xh.push((0, jb.f)()), hh.tabSize && "number" === typeof hh.tabSize && xh.push(Zh.ab.of(" ".repeat(hh.tabSize))), xh.concat([vh.U.of(Bh.flat())]).filter(Boolean)
      },
      Pb = Bh(55284);
    const rb = "#e5c07b",
      Ub = "#e06c75",
      Ab = "#56b6c2",
      Mb = "#ffffff",
      Eb = "#abb2bf",
      ub = "#7d8799",
      hB = "#61afef",
      bB = "#98c379",
      BB = "#d19a66",
      xB = "#c678dd",
      VB = "#21252b",
      kB = "#2c313a",
      OB = "#282c34",
      vB = "#353a42",
      ZB = "#3E4451",
      RB = "#528bff",
      nB = vh.j.theme({
        "&": {
          color: Eb,
          backgroundColor: OB
        },
        ".cm-content": {
          caretColor: RB
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: RB
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: ZB
        },
        ".cm-panels": {
          backgroundColor: VB,
          color: Eb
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
          backgroundColor: OB,
          color: ub,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: kB
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: vB
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: vB,
          borderBottomColor: vB
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: kB,
            color: Eb
          }
        }
      }, {
        dark: !0
      }),
      oB = Zh.e.define([{
        tag: Pb.k.keyword,
        color: xB
      }, {
        tag: [Pb.k.name, Pb.k.deleted, Pb.k.character, Pb.k.propertyName, Pb.k.macroName],
        color: Ub
      }, {
        tag: [Pb.k.function(Pb.k.variableName), Pb.k.labelName],
        color: hB
      }, {
        tag: [Pb.k.color, Pb.k.constant(Pb.k.name), Pb.k.standard(Pb.k.name)],
        color: BB
      }, {
        tag: [Pb.k.definition(Pb.k.name), Pb.k.separator],
        color: Eb
      }, {
        tag: [Pb.k.typeName, Pb.k.className, Pb.k.number, Pb.k.changed, Pb.k.annotation, Pb.k.modifier, Pb.k.self, Pb.k.namespace],
        color: rb
      }, {
        tag: [Pb.k.operator, Pb.k.operatorKeyword, Pb.k.url, Pb.k.escape, Pb.k.regexp, Pb.k.link, Pb.k.special(Pb.k.string)],
        color: Ab
      }, {
        tag: [Pb.k.meta, Pb.k.comment],
        color: ub
      }, {
        tag: Pb.k.strong,
        fontWeight: "bold"
      }, {
        tag: Pb.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: Pb.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Pb.k.link,
        color: ub,
        textDecoration: "underline"
      }, {
        tag: Pb.k.heading,
        fontWeight: "bold",
        color: Ub
      }, {
        tag: [Pb.k.atom, Pb.k.bool, Pb.k.special(Pb.k.variableName)],
        color: BB
      }, {
        tag: [Pb.k.processingInstruction, Pb.k.string, Pb.k.inserted],
        color: bB
      }, {
        tag: Pb.k.invalid,
        color: Mb
      }]),
      WB = [nB, (0, Zh.ib)(oB)];
    var TB = vh.j.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class HB {
      constructor(hh, bh) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = bh, this.timeoutMS = bh, this.callbacks.push(hh)
      }
      pW() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var hh = this.callbacks.slice();
          this.callbacks.length = 0, hh.forEach((hh => {
            try {
              hh()
            } catch (bh) {
              console.error("TimeoutLatch callback error:", bh)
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
    class tB {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(hh) {
        this.latches.add(hh), this.start()
      }
      remove(hh) {
        this.latches.delete(hh), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((hh => {
            hh.pW(), hh.isDone && this.remove(hh)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var fB = null,
      XB = Oh.e.define(),
      KB = [];

    function mB(hh) {
      var {
        value: bh,
        selection: Bh,
        onChange: xh,
        onStatistics: Vh,
        onCreateEditor: Zh,
        onUpdate: Rh,
        extensions: nh = KB,
        autoFocus: oh,
        theme: Wh = "light",
        height: Th = null,
        minHeight: Hh = null,
        maxHeight: th = null,
        width: fh = null,
        minWidth: Xh = null,
        maxWidth: Kh = null,
        placeholder: mh = "",
        editable: wh = !0,
        readOnly: lh = !1,
        indentWithTab: Ch = !0,
        basicSetup: ih = !0,
        root: Yh,
        initialState: Qh
      } = hh, [Lh, ph] = (0, kh.useState)(), [dh, Ih] = (0, kh.useState)(), [Jh, Sh] = (0, kh.useState)(), ah = (0, kh.useState)((() => ({
        current: null
      })))[0], Nh = (0, kh.useState)((() => ({
        current: null
      })))[0], gh = vh.j.theme({
        "&": {
          height: Th,
          minHeight: Hh,
          maxHeight: th,
          width: fh,
          minWidth: Xh,
          maxWidth: Kh
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), Fh = vh.j.updateListener.of((hh => {
        if (hh.docChanged && "function" === typeof xh && !hh.transactions.some((hh => hh.annotation(XB)))) {
          ah.current ? ah.current.reset() : (ah.current = new HB((() => {
            if (Nh.current) {
              var hh = Nh.current;
              Nh.current = null, hh()
            }
            ah.current = null
          }), 200), ("undefined" === typeof window ? new tB : (fB || (fB = new tB), fB)).add(ah.current));
          var bh = hh.state.doc.toString();
          xh(bh, hh)
        }
        Vh && Vh((hh => ({
          line: hh.state.doc.lineAt(hh.state.selection.main.from),
          lineCount: hh.state.doc.lines,
          lineBreak: hh.state.lineBreak,
          length: hh.state.doc.length,
          readOnly: hh.state.readOnly,
          tabSize: hh.state.tabSize,
          selection: hh.state.selection,
          selectionAsSingle: hh.state.selection.asSingle().main,
          eW: hh.state.selection.eW,
          selectionCode: hh.state.sliceDoc(hh.state.selection.main.from, hh.state.selection.main.to),
          selections: hh.state.selection.eW.map((bh => hh.state.sliceDoc(bh.from, bh.to))),
          selectedText: hh.state.selection.eW.some((hh => !hh.empty))
        }))(hh))
      })), sh = function(hh) {
        void 0 === hh && (hh = {});
        var {
          indentWithTab: bh = !0,
          editable: Bh = !0,
          readOnly: xh = !1,
          theme: Vh = "light",
          placeholder: kh = "",
          basicSetup: Zh = !0
        } = hh, Rh = [];
        switch (bh && Rh.unshift(vh.U.of([Db])), Zh && ("boolean" === typeof Zh ? Rh.unshift(yb()) : Rh.unshift(yb(Zh))), kh && Rh.unshift((0, vh.$)(kh)), Vh) {
          case "light":
            Rh.push(TB);
            break;
          case "dark":
            Rh.push(WB);
            break;
          case "none":
            break;
          default:
            Rh.push(Vh)
        }
        return !1 === Bh && Rh.push(vh.j.editable.of(!1)), xh && Rh.push(Oh.k.readOnly.of(!0)), [...Rh]
      }({
        theme: Wh,
        editable: wh,
        readOnly: lh,
        placeholder: mh,
        indentWithTab: Ch,
        basicSetup: ih
      }), qh = [Fh, gh, ...sh];
      return Rh && "function" === typeof Rh && qh.push(vh.j.updateListener.of(Rh)), qh = qh.concat(nh), (0, kh.useLayoutEffect)((() => {
        if (Lh && !Jh) {
          var hh = {
              doc: bh,
              selection: Bh,
              extensions: qh
            },
            xh = Qh ? Oh.k.fromJSON(Qh.json, hh, Qh.fields) : Oh.k.create(hh);
          if (Sh(xh), !dh) {
            var Vh = new vh.j({
              state: xh,
              parent: Lh,
              root: Yh
            });
            Ih(Vh), Zh && Zh(Vh, xh)
          }
        }
        return () => {
          dh && (Sh(void 0), Ih(void 0))
        }
      }), [Lh, Jh]), (0, kh.useEffect)((() => {
        hh.container && ph(hh.container)
      }), [hh.container]), (0, kh.useEffect)((() => () => {
        dh && (dh.destroy(), Ih(void 0)), ah.current && (ah.current.cancel(), ah.current = null)
      }), [dh]), (0, kh.useEffect)((() => {
        oh && dh && dh.focus()
      }), [oh, dh]), (0, kh.useEffect)((() => {
        dh && dh.dispatch({
          effects: Oh.z.reconfigure.of(qh)
        })
      }), [Wh, nh, Th, Hh, th, fh, Xh, Kh, mh, wh, lh, Ch, ih, xh, Rh]), (0, kh.useEffect)((() => {
        if (void 0 !== bh) {
          var hh = dh ? dh.state.doc.toString() : "";
          if (dh && bh !== hh) {
            var Bh = () => {
              dh && bh !== dh.state.doc.toString() && dh.dispatch({
                changes: {
                  from: 0,
                  to: dh.state.doc.toString().length,
                  insert: bh || ""
                },
                annotations: [XB.of(!0)]
              })
            };
            ah.current && !ah.current.isDone ? Nh.current = Bh : Bh()
          }
        }
      }), [bh, dh]), {
        state: Jh,
        setState: Sh,
        view: dh,
        setView: Ih,
        container: Lh,
        setContainer: ph
      }
    }
    var wB = Bh(1364),
      lB = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      CB = (0, kh.forwardRef)(((hh, bh) => {
        var {
          className: Bh,
          value: Oh = "",
          selection: vh,
          extensions: Zh = [],
          onChange: Rh,
          onStatistics: nh,
          onCreateEditor: oh,
          onUpdate: Wh,
          autoFocus: Th,
          theme: Hh = "light",
          height: th,
          minHeight: fh,
          maxHeight: Xh,
          width: Kh,
          minWidth: mh,
          maxWidth: wh,
          basicSetup: lh,
          placeholder: Ch,
          indentWithTab: ih,
          editable: Yh,
          readOnly: Qh,
          root: Lh,
          initialState: ph
        } = hh, dh = (0, Vh.d)(hh, lB), Ih = (0, kh.useRef)(null), {
          state: Jh,
          view: Sh,
          container: ah,
          setContainer: Nh
        } = mB({
          root: Lh,
          value: Oh,
          autoFocus: Th,
          theme: Hh,
          height: th,
          minHeight: fh,
          maxHeight: Xh,
          width: Kh,
          minWidth: mh,
          maxWidth: wh,
          basicSetup: lh,
          placeholder: Ch,
          indentWithTab: ih,
          editable: Yh,
          readOnly: Qh,
          selection: vh,
          onChange: Rh,
          onStatistics: nh,
          onCreateEditor: oh,
          onUpdate: Wh,
          extensions: Zh,
          initialState: ph
        });
        (0, kh.useImperativeHandle)(bh, (() => ({
          editor: Ih.current,
          state: Jh,
          view: Sh
        })), [Ih, ah, Jh, Sh]);
        var gh = (0, kh.useCallback)((hh => {
          Ih.current = hh, Nh(hh)
        }), [Nh]);
        if ("string" !== typeof Oh) throw new Error("value must be typeof string but got " + typeof Oh);
        var Fh = "string" === typeof Hh ? "cm-theme-" + Hh : "cm-theme";
        return (0, wB.jsx)("div", (0, xh.c)({
          ref: gh,
          className: Fh + (Bh ? " " + Bh : "")
        }, dh))
      }));
    CB.displayName = "CodeMirror";
    const iB = CB
  },
  55266: (hh, bh, Bh) => {
    function xh() {
      var hh = arguments[0];
      "string" == typeof hh && (hh = document.createElement(hh));
      var bh = 1,
        Bh = arguments[1];
      if (Bh && "object" == typeof Bh && null == Bh.nodeType && !Array.isArray(Bh)) {
        for (var xh in Bh)
          if (Object.prototype.hasOwnProperty.call(Bh, xh)) {
            var kh = Bh[xh];
            "string" == typeof kh ? hh.setAttribute(xh, kh) : null != kh && (hh[xh] = kh)
          } bh++
      }
      for (; bh < arguments.length; bh++) Vh(hh, arguments[bh]);
      return hh
    }

    function Vh(hh, bh) {
      if ("string" == typeof bh) hh.appendChild(document.createTextNode(bh));
      else if (null == bh);
      else if (null != bh.nodeType) hh.appendChild(bh);
      else {
        if (!Array.isArray(bh)) throw new RangeError("Unsupported child node: " + bh);
        for (var Bh = 0; Bh < bh.length; Bh++) Vh(hh, bh[Bh])
      }
    }
    Bh.d(bh, {
      b: () => xh
    })
  },
  55261: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    const xh = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      Vh = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      kh = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class Oh {
      constructor(hh, bh) {
        this.rules = [];
        let {
          finish: Bh
        } = bh || {};

        function xh(hh) {
          return /^@/.test(hh) ? [hh] : hh.split(/,\s*/)
        }

        function Vh(hh, bh, kh, Oh) {
          let vh = [],
            Zh = /^@(\w+)\b/.exec(hh[0]),
            Rh = Zh && "keyframes" == Zh[1];
          if (Zh && null == bh) return kh.push(hh[0] + ";");
          for (let Bh in bh) {
            let Oh = bh[Bh];
            if (/&/.test(Bh)) Vh(Bh.split(/,\s*/).map((bh => hh.map((hh => bh.replace(/&/, hh))))).reduce(((hh, bh) => hh.concat(bh))), Oh, kh);
            else if (Oh && "object" == typeof Oh) {
              if (!Zh) throw new RangeError("The value of a property (" + Bh + ") should be a primitive value.");
              Vh(xh(Bh), Oh, vh, Rh)
            } else null != Oh && vh.push(Bh.replace(/_.*/, "").replace(/[A-Z]/g, (hh => "-" + hh.toLowerCase())) + ": " + Oh + ";")
          }(vh.length || Rh) && kh.push((!Bh || Zh || Oh ? hh : hh.map(Bh)).join(", ") + " {" + vh.join(" ") + "}")
        }
        for (let kh in hh) Vh(xh(kh), hh[kh], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let hh = kh[xh] || 1;
        return kh[xh] = hh + 1, "\u037c" + hh.toString(36)
      }
      static mount(hh, bh, Bh) {
        let xh = hh[Vh],
          kh = Bh && Bh.nonce;
        xh ? kh && xh.setNonce(kh) : xh = new Zh(hh, kh), xh.mount(Array.isArray(bh) ? bh : [bh], hh)
      }
    }
    let vh = new Map;
    class Zh {
      constructor(hh, bh) {
        let Bh = hh.ownerDocument || hh,
          xh = Bh.defaultView;
        if (!hh.head && hh.adoptedStyleSheets && xh.CSSStyleSheet) {
          let bh = vh.get(Bh);
          if (bh) return hh[Vh] = bh;
          this.sheet = new xh.CSSStyleSheet, vh.set(Bh, this)
        } else this.styleTag = Bh.createElement("style"), bh && this.styleTag.setAttribute("nonce", bh);
        this.modules = [], hh[Vh] = this
      }
      mount(hh, bh) {
        let Bh = this.sheet,
          xh = 0,
          Vh = 0;
        for (let kh = 0; kh < hh.length; kh++) {
          let bh = hh[kh],
            Oh = this.modules.indexOf(bh);
          if (Oh < Vh && Oh > -1 && (this.modules.splice(Oh, 1), Vh--, Oh = -1), -1 == Oh) {
            if (this.modules.splice(Vh++, 0, bh), Bh)
              for (let hh = 0; hh < bh.rules.length; hh++) Bh.insertRule(bh.rules[hh], xh++)
          } else {
            for (; Vh < Oh;) xh += this.modules[Vh++].rules.length;
            xh += bh.rules.length, Vh++
          }
        }
        if (Bh) bh.adoptedStyleSheets.indexOf(this.sheet) < 0 && (bh.adoptedStyleSheets = [this.sheet, ...bh.adoptedStyleSheets]);
        else {
          let hh = "";
          for (let bh = 0; bh < this.modules.length; bh++) hh += this.modules[bh].getRules() + "\n";
          this.styleTag.textContent = hh;
          let Bh = bh.head || bh;
          this.styleTag.parentNode != Bh && Bh.insertBefore(this.styleTag, Bh.firstChild)
        }
      }
      setNonce(hh) {
        this.styleTag && this.styleTag.getAttribute("nonce") != hh && this.styleTag.setAttribute("nonce", hh)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);